// apps/web/src/components/dashboard/SetupView.tsx
// Screen 1 & 1b: Minimal Import Data & CSV Ingestion with Live DB Sync

import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Upload,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Download,
  ArrowRight,
  FileText,
} from "lucide-react";
import { useInventory, type CsvImportResult } from "../../context/InventoryContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "../ui/table";

type CsvSchemaKey = "sales" | "products" | "promos" | "lead_times";

const SAMPLE_CSV_TEMPLATES: Record<
  CsvSchemaKey,
  { fileName: string; label: string; content: string }
> = {
  products: {
    fileName: "products.csv",
    label: "products.csv",
    content: [
      "sku,name,unit,unit_cost,order_cost,holding_rate,lead_time_mean,lead_time_sd,on_hand,pack_size,min_order_qty,mean_daily_demand,sd_demand",
      "AZI-07,Azithromycin 500mg Tablets,strips,110,220,0.2,6,1.2,95,20,40,28,6.5",
      "MET-08,Metformin 850mg Sustained Release,strips,38,140,0.2,8,1.5,410,50,100,42,8.0",
      "PCM-02,Paracetamol 500 mg (Strips),strips,50,200,0.2,10,2.0,265,50,100,52,10.5",
    ].join("\n"),
  },
  sales: {
    fileName: "sales_history.csv",
    label: "sales_history.csv",
    content: [
      "date,sku,units,on_hand",
      "2026-09-01,PCM-02,52,290",
      "2026-09-02,PCM-02,48,242",
      "2026-09-03,PCM-02,55,187",
      "2026-09-04,PCM-02,49,138",
      "2026-09-05,PCM-02,310,120",
      "2026-09-06,PCM-02,51,269",
      "2026-09-07,PCM-02,47,222",
      "2026-09-08,PCM-02,53,169",
      "2026-09-09,PCM-02,50,119",
      "2026-09-10,PCM-02,54,265",
      "2026-09-01,ORS-01,44,780",
      "2026-09-02,ORS-01,47,733",
      "2026-09-03,ORS-01,45,688",
      "2026-09-04,ORS-01,49,639",
      "2026-09-05,ORS-01,145,494",
      "2026-09-06,ORS-01,46,448",
    ].join("\n"),
  },
  promos: {
    fileName: "promotions.csv",
    label: "promotions.csv",
    content: [
      "sku,start_date,end_date,note",
      "ORS-01,2026-07-15,2026-07-19,Monsoon & Heatwave Hydration Drive",
      "PCM-02,2026-09-04,2026-09-06,Community Fever Screening Camp",
    ].join("\n"),
  },
  lead_times: {
    fileName: "lead_times.csv",
    label: "lead_times.csv",
    content: [
      "sku,order_date,received_date",
      "PCM-02,2026-07-01,2026-07-10",
      "PCM-02,2026-07-20,2026-08-01",
      "PCM-02,2026-08-10,2026-08-19",
      "ORS-01,2026-07-05,2026-07-12",
      "ORS-01,2026-08-01,2026-08-07",
      "INS-03,2026-08-05,2026-08-14",
    ].join("\n"),
  },
};

export const SetupView: React.FC = () => {
  const { products, addProduct, loadDemoData, ingestCsv, setSelectedProductId } = useInventory();

  const [activeTab, setActiveTab] = useState<"UPLOAD" | "PASTE" | "MANUAL">("UPLOAD");
  const [selectedSchema, setSelectedSchema] = useState<"auto" | CsvSchemaKey>("auto");
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [importResult, setImportResult] = useState<CsvImportResult | null>(null);
  const [rawCsvInput, setRawCsvInput] = useState<string>(SAMPLE_CSV_TEMPLATES.products.content);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState({
    sku: "",
    name: "",
    unit: "strips",
    unitCost: 50,
    orderCost: 150,
    holdingRate: 0.2,
    leadTimeMean: 7,
    leadTimeSd: 1.5,
    onHand: 100,
    onOrder: 0,
    packSize: 50,
    minOrderQty: 50,
    meanDailyDemand: 25,
    sdDemand: 5,
  });

  const handleReset = async () => {
    await loadDemoData();
    setImportResult(null);
    setStatusMessage("Reloaded 6 seeded demo products & 900 sales records (seed: 20261011).");
    setTimeout(() => setStatusMessage(null), 5000);
  };

  const processCsvFile = async (file: File, forcedType: "auto" | CsvSchemaKey = "auto") => {
    setIsProcessing(true);
    try {
      const text = await file.text();
      setRawCsvInput(text);
      const res = await ingestCsv(forcedType, text, file.name);
      setImportResult(res);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "auto" | CsvSchemaKey
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      void processCsvFile(file, type);
      e.target.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processCsvFile(file, selectedSchema);
    }
  };

  const handleIngestRawCsv = async (
    typeOverride?: "auto" | CsvSchemaKey,
    csvOverride?: string,
    fileLabel?: string
  ) => {
    const textToUse = csvOverride ?? rawCsvInput;
    if (!textToUse.trim()) return;
    setIsProcessing(true);
    try {
      const res = await ingestCsv(
        typeOverride ?? selectedSchema,
        textToUse,
        fileLabel || "pasted_data.csv"
      );
      setImportResult(res);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadSample = (type: CsvSchemaKey) => {
    const sample = SAMPLE_CSV_TEMPLATES[type];
    const blob = new Blob([sample.content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = sample.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSimulateBadCsv = async () => {
    const badCsv = [
      "date,sku,units",
      "2026-09-01,PCM-02,-5",
      "2026-02-30,ORS-01,45",
      "2026-09-03,,60",
      "2026-09-04,PCM-02,54",
    ].join("\n");
    setRawCsvInput(badCsv);
    await handleIngestRawCsv("sales", badCsv, "invalid_sample.csv");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.sku || !formData.name) return;

    const created = addProduct({
      sku: formData.sku.toUpperCase(),
      name: formData.name,
      unit: formData.unit,
      unitCost: Number(formData.unitCost),
      orderCost: Number(formData.orderCost),
      holdingRate: Number(formData.holdingRate),
      leadTimeMean: Number(formData.leadTimeMean),
      leadTimeSd: Number(formData.leadTimeSd),
      onHand: Number(formData.onHand),
      onOrder: Number(formData.onOrder),
      packSize: Number(formData.packSize),
      minOrderQty: Number(formData.minOrderQty),
      meanDailyDemand: Number(formData.meanDailyDemand),
      sdDemand: Number(formData.sdDemand),
    });

    setStatusMessage(`Added ${created.sku} (${created.name}) and computed ROP & EOQ.`);
    setFormData({
      sku: "",
      name: "",
      unit: "strips",
      unitCost: 50,
      orderCost: 150,
      holdingRate: 0.2,
      leadTimeMean: 7,
      leadTimeSd: 1.5,
      onHand: 100,
      onOrder: 0,
      packSize: 50,
      minOrderQty: 50,
      meanDailyDemand: 25,
      sdDemand: 5,
    });
    setTimeout(() => setStatusMessage(null), 5000);
  };

  return (
    <div className="space-y-8">
      {/* Minimal Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#ebebeb] dark:border-[#262626]">
        <div>
          <div className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#737373] dark:text-[#a3a3a3] mb-1.5">
            SYSTEM · DATA INGESTION
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-semibold text-[#171717] dark:text-[#f5f5f5] tracking-[-0.025em]">
            Import Data
          </h1>
          <p className="text-[13px] sm:text-sm text-[#525252] dark:text-[#a3a3a3] mt-1.5 max-w-xl">
            Upload CSV files or enter a SKU manually. Schemas are auto-detected and invalid rows
            report their exact row, field, and reason.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <Button variant="outline" size="sm" onClick={() => void handleReset()}>
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </Button>
          <Link to="/recommendations">
            <Button variant="primary" size="sm">
              <span>Recommendations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>

      {statusMessage && (
        <div className="rounded-lg bg-[#f0fdf4] dark:bg-[#0d2416] border border-[#dcfce7] dark:border-[#163d24] px-4 py-3 text-xs font-mono text-[#15803d] dark:text-[#86efac] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Clean 3-Mode Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-lg border border-[#ebebeb] dark:border-[#262626] bg-white dark:bg-[#141414] p-1">
          {(
            [
              { id: "UPLOAD", label: "Upload CSV" },
              { id: "PASTE", label: "Paste CSV" },
              { id: "MANUAL", label: "Manual Entry" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-[#171717] text-white dark:bg-[#f5f5f5] dark:text-[#0a0a0a]"
                  : "text-[#525252] dark:text-[#a3a3a3] hover:text-[#171717] dark:hover:text-[#f5f5f5]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== "MANUAL" && (
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-[#737373] dark:text-[#a3a3a3]">Schema</span>
            <select
              value={selectedSchema}
              onChange={(e) => setSelectedSchema(e.target.value as "auto" | CsvSchemaKey)}
              aria-label="Target CSV schema"
              className="h-8 rounded-md border border-[#ebebeb] dark:border-[#262626] bg-white dark:bg-[#141414] px-2.5 text-xs text-[#171717] dark:text-[#f5f5f5] focus:outline-none cursor-pointer"
            >
              <option value="auto">Auto-detect</option>
              <option value="products">products.csv</option>
              <option value="sales">sales_history.csv</option>
              <option value="promos">promotions.csv</option>
              <option value="lead_times">lead_times.csv</option>
            </select>
          </div>
        )}
      </div>

      {/* TAB 1: Minimal Drag & Drop CSV Upload */}
      {activeTab === "UPLOAD" && (
        <div className="space-y-6">
          <Card variant="default">
            <CardContent className="p-6 sm:p-8 space-y-6">
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                className="hidden"
                onChange={(e) => handleFileChange(e, selectedSchema)}
              />

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`cursor-pointer rounded-xl border border-dashed px-6 py-12 text-center transition-colors ${
                  isDragging
                    ? "border-[#171717] dark:border-[#f5f5f5] bg-[#f5f5f5] dark:bg-[#1a1a1a]"
                    : "border-[#d4d4d4] dark:border-[#333333] hover:border-[#737373] dark:hover:border-[#525252] bg-[#fafafa] dark:bg-[#0f0f0f]"
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#141414] border border-[#ebebeb] dark:border-[#262626] flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-4 h-4 text-[#171717] dark:text-[#f5f5f5]" />
                </div>
                <p className="font-heading text-base font-semibold text-[#171717] dark:text-[#f5f5f5]">
                  {isProcessing ? "Validating and importing CSV…" : "Drop a CSV file here, or click to browse"}
                </p>
                <p className="text-[13px] text-[#737373] dark:text-[#a3a3a3] mt-1.5">
                  Accepts <span className="font-mono text-xs">products.csv</span>,{" "}
                  <span className="font-mono text-xs">sales_history.csv</span>,{" "}
                  <span className="font-mono text-xs">promotions.csv</span>, or{" "}
                  <span className="font-mono text-xs">lead_times.csv</span>
                </p>
              </div>

              {/* Quiet Bottom Utility Strip: Templates + Sample Batch */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#f0f0f0] dark:border-[#1f1f1f]">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#737373] dark:text-[#a3a3a3]">
                    Templates
                  </span>
                  {(["products", "sales", "promos", "lead_times"] as const).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleDownloadSample(key)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#525252] dark:text-[#a3a3a3] hover:text-[#171717] dark:hover:text-[#f5f5f5] transition-colors"
                    >
                      <Download className="w-3 h-3" />
                      <span>{SAMPLE_CSV_TEMPLATES[key].label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isProcessing}
                    onClick={() =>
                      void handleIngestRawCsv(
                        "products",
                        SAMPLE_CSV_TEMPLATES.products.content,
                        "sample_products.csv"
                      )
                    }
                  >
                    Try Sample SKUs
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={isProcessing}
                    onClick={() => void handleSimulateBadCsv()}
                  >
                    Test Error Handling
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB 2: Paste Raw CSV */}
      {activeTab === "PASTE" && (
        <Card variant="default">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#737373]" />
                <span>Paste CSV Rows</span>
              </CardTitle>
              <CardDescription>
                Edit or paste CSV with headers. Invalid rows are rejected with row and field details.
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(["products", "sales", "promos", "lead_times"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setSelectedSchema(k);
                    setRawCsvInput(SAMPLE_CSV_TEMPLATES[k].content);
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono border transition-colors ${
                    selectedSchema === k
                      ? "bg-[#171717] text-white dark:bg-[#f5f5f5] dark:text-[#0a0a0a] border-[#171717] dark:border-[#f5f5f5]"
                      : "bg-[#fafafa] dark:bg-[#0f0f0f] text-[#525252] dark:text-[#a3a3a3] border-[#ebebeb] dark:border-[#262626] hover:text-[#171717] dark:hover:text-[#f5f5f5]"
                  }`}
                >
                  {k}.csv
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <textarea
              value={rawCsvInput}
              onChange={(e) => setRawCsvInput(e.target.value)}
              rows={8}
              className="w-full rounded-lg border border-[#ebebeb] dark:border-[#262626] bg-[#fafafa] dark:bg-[#0a0a0a] p-4 font-mono text-xs leading-relaxed text-[#171717] dark:text-[#f5f5f5] focus:outline-none focus:border-[#171717] dark:focus:border-[#f5f5f5]"
              placeholder="Paste CSV content with headers here..."
            />
            <div className="flex items-center justify-end gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isProcessing}
                onClick={() => void handleSimulateBadCsv()}
              >
                Test Invalid Rows
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={isProcessing}
                onClick={() => void handleIngestRawCsv()}
              >
                {isProcessing ? "Importing…" : "Import CSV"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* TAB 3: Manual Entry */}
      {activeTab === "MANUAL" && (
        <Card variant="default">
          <CardHeader>
            <CardTitle>Add Product Manually</CardTitle>
            <CardDescription>
              Enter product parameters to compute reorder point, safety stock, and EOQ immediately.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    SKU Code *
                  </label>
                  <Input
                    placeholder="e.g. AZI-07"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Product Name *
                  </label>
                  <Input
                    placeholder="e.g. Azithromycin 500mg"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Unit
                  </label>
                  <Input
                    placeholder="strips, vials, packs"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Stock on Hand (units)
                  </label>
                  <Input
                    type="number"
                    min="0"
                    value={formData.onHand}
                    onChange={(e) => setFormData({ ...formData, onHand: Number(e.target.value) })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Unit Cost (₹)
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.unitCost}
                    onChange={(e) => setFormData({ ...formData, unitCost: Number(e.target.value) })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Order Cost (₹)
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.orderCost}
                    onChange={(e) => setFormData({ ...formData, orderCost: Number(e.target.value) })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Lead Time Mean (days)
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.leadTimeMean}
                    onChange={(e) =>
                      setFormData({ ...formData, leadTimeMean: Number(e.target.value) })
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Lead Time Std Dev (days)
                  </label>
                  <Input
                    type="number"
                    min="0"
                    step="0.1"
                    value={formData.leadTimeSd}
                    onChange={(e) =>
                      setFormData({ ...formData, leadTimeSd: Number(e.target.value) })
                    }
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#171717] dark:text-[#f5f5f5]">
                    Mean Daily Demand (units/day)
                  </label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.meanDailyDemand}
                    onChange={(e) =>
                      setFormData({ ...formData, meanDailyDemand: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-4 border-t border-[#ebebeb] dark:border-[#262626]">
                <Button type="button" variant="outline" size="sm" onClick={() => setActiveTab("UPLOAD")}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save &amp; Calculate
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Import Result & Row-Level Validation Report (Rule 7) */}
      {importResult && (
        <Card variant="default" className="overflow-hidden">
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#ebebeb] dark:border-[#262626] pb-4">
            <div className="flex items-center gap-2.5">
              {importResult.importedCount > 0 ? (
                <CheckCircle2 className="w-4 h-4 text-[#15803d] dark:text-[#86efac] shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-[#e11d48] dark:text-[#fda4af] shrink-0" />
              )}
              <CardTitle>
                {importResult.fileName} · {importResult.detectedType}
              </CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="success" size="sm">
                {importResult.importedCount} imported
              </Badge>
              {importResult.rejectedCount > 0 && (
                <Badge variant="error" size="sm">
                  {importResult.rejectedCount} rejected
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="pt-5 space-y-5">
            {importResult.smartInsights.length > 0 && (
              <ul className="space-y-1.5 text-xs font-mono text-[#525252] dark:text-[#a3a3a3]">
                {importResult.smartInsights.map((insight, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#171717] dark:text-[#f5f5f5]">→</span>
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            )}

            {importResult.updatedSkus.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#f0f0f0] dark:border-[#1f1f1f]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-[#737373] dark:text-[#a3a3a3]">
                    Updated SKUs:
                  </span>
                  {importResult.updatedSkus.map((sku) => {
                    const prod = products.find((p) => p.sku === sku);
                    return (
                      <Link
                        key={sku}
                        to={`/products/${sku}`}
                        onClick={() => prod && setSelectedProductId(prod.id)}
                        className="px-2.5 py-1 rounded-md bg-[#f5f5f5] dark:bg-[#1f1f1f] text-[#171717] dark:text-[#f5f5f5] border border-[#ebebeb] dark:border-[#262626] font-mono text-xs font-medium hover:border-[#171717] dark:hover:border-[#f5f5f5] transition-colors inline-flex items-center gap-1"
                      >
                        <span>{sku}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    );
                  })}
                </div>
                <Link to="/recommendations">
                  <Button variant="primary" size="sm">
                    <span>Open Recommendations</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            )}

            {importResult.rejectedRows.length > 0 && (
              <div className="space-y-2.5 pt-4 border-t border-[#f0f0f0] dark:border-[#1f1f1f]">
                <div className="text-xs font-medium text-[#e11d48] dark:text-[#fda4af]">
                  {importResult.rejectedRows.length} row(s) rejected — fix and re-upload:
                </div>
                <div className="rounded-lg border border-[#ebebeb] dark:border-[#262626] overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Row</TableHead>
                        <TableHead>Field</TableHead>
                        <TableHead>Reason</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {importResult.rejectedRows.map((err, idx) => (
                        <TableRow key={idx}>
                          <TableCell className="font-mono font-semibold">{err.row}</TableCell>
                          <TableCell className="font-mono text-[#e11d48] dark:text-[#fda4af]">
                            {err.field}
                          </TableCell>
                          <TableCell className="text-[#525252] dark:text-[#a3a3a3]">
                            {err.reason}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};
