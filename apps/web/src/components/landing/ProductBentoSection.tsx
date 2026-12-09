// apps/web/src/components/landing/ProductBentoSection.tsx
// Stageshow-inspired ruled bento grid showcasing StockSense's core product moments
// Layout: 1 rounded container, 1px shared rules, alternating tile kinds (Hero UI + Stat / Diagram + Component)

import React, { useState } from "react";
import { AlertTriangle, Check, ArrowRight, Sliders } from "lucide-react";

export const ProductBentoSection: React.FC = () => {
  // Subtle interactive toggle on Tile 4 (Scenario Stress Test) so visitors can feel the before/after shift
  const [stressActive, setStressActive] = useState(true);

  return (
    <section
      id="product-showcase"
      className="py-20 lg:py-28 border-b border-[#ebebeb] dark:border-[#262626]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <div className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#737373] dark:text-[#a3a3a3] mb-2.5">
            INSIDE STOCKSENSE
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] text-[#171717] dark:text-[#f5f5f5] leading-tight">
            Built for storekeepers who need answers, not spreadsheets.
          </h2>
        </div>

        {/* Ruled Bento Container — 1px shared borders, no gaps */}
        <div className="rounded-2xl border border-[#ebebeb] dark:border-[#262626] bg-white dark:bg-[#111111] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* ============================================================
              TILE 1 (2/3 width) — HERO UI: The only window chrome in the grid
              ============================================================ */}
          <div className="lg:col-span-8 flex flex-col justify-between border-b border-[#ebebeb] dark:border-[#262626] lg:border-r overflow-hidden">
            {/* Run-in page copy */}
            <div className="p-7 sm:p-9 pb-6">
              <p className="text-[15px] sm:text-base leading-relaxed text-[#525252] dark:text-[#a3a3a3] max-w-lg">
                <strong className="font-semibold text-[#171717] dark:text-[#f5f5f5]">
                  Know when to reorder.
                </strong>{" "}
                Live stock positions are continuously checked against deterministic reorder points
                and economic order quantities.
              </p>
            </div>

            {/* Cropped Product Window — bleeds cleanly off right & bottom edges */}
            <div className="pl-7 sm:pl-9 pt-1">
              <div
                aria-hidden="true"
                className="rounded-tl-xl border-t border-l border-[#ebebeb] dark:border-[#262626] bg-[#fafafa] dark:bg-[#0a0a0a] overflow-hidden"
              >
                {/* Quiet Window Bar (fixed 36px, only chrome in bento) */}
                <div className="h-9 px-4 border-b border-[#ebebeb] dark:border-[#262626] bg-white dark:bg-[#141414] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e5] dark:bg-[#2a2a2a]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e5] dark:bg-[#2a2a2a]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#e5e5e5] dark:bg-[#2a2a2a]" />
                  </div>
                  <div className="px-3 py-0.5 rounded-full bg-[#f5f5f5] dark:bg-[#1c1c1c] text-[11px] font-mono text-[#737373] dark:text-[#a3a3a3]">
                    stocksense / recommendations
                  </div>
                  <div className="w-10" />
                </div>

                {/* Window Body: One focal SKU card + quiet placeholder rows */}
                <div className="p-5 sm:p-6 space-y-3">
                  {/* Focal Row: PCM-02 crossing ROP */}
                  <div className="rounded-lg border border-[#ebebeb] dark:border-[#262626] bg-white dark:bg-[#141414] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-[#f5f5f5] dark:bg-[#1f1f1f] text-[#171717] dark:text-[#f5f5f5] border border-[#ebebeb] dark:border-[#262626]">
                          PCM-02
                        </span>
                        <span className="font-heading text-sm font-semibold text-[#171717] dark:text-[#f5f5f5] truncate">
                          Paracetamol 500mg Strips
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded font-mono text-[11px] font-medium bg-[#fff1f2] dark:bg-[#2b1114] text-[#e11d48] dark:text-[#fda4af] border border-[#ffe4e6] dark:border-[#4c1d24]">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Order now</span>
                      </span>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#f0f0f0] dark:border-[#1f1f1f] flex flex-wrap items-end justify-between gap-4">
                      <div className="flex items-center gap-6 sm:gap-8">
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#737373] dark:text-[#a3a3a3]">
                            On Hand
                          </div>
                          <div className="font-mono text-lg font-semibold text-[#171717] dark:text-[#f5f5f5] tabular-nums mt-0.5">
                            300
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#737373] dark:text-[#a3a3a3]">
                            Reorder Point
                          </div>
                          <div className="font-mono text-lg font-semibold text-[#171717] dark:text-[#f5f5f5] tabular-nums mt-0.5">
                            681
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#737373] dark:text-[#a3a3a3]">
                            Order Qty
                          </div>
                          <div className="font-mono text-lg font-semibold text-[#171717] dark:text-[#f5f5f5] tabular-nums mt-0.5">
                            1,250
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-[#171717] dark:bg-[#f5f5f5] text-white dark:text-[#0a0a0a] text-xs font-medium">
                        <Check className="w-3.5 h-3.5" />
                        <span>Confirm +1,250</span>
                      </div>
                    </div>
                  </div>

                  {/* Quiet Filler Rows (Stageshow restraint: bars for supporting rows) */}
                  <div className="rounded-lg border border-[#ebebeb]/80 dark:border-[#262626]/80 bg-white/70 dark:bg-[#141414]/60 px-4 py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-12 rounded bg-[#ebebeb] dark:bg-[#242424]" />
                      <div className="h-3 w-36 rounded bg-[#f0f0f0] dark:bg-[#1e1e1e]" />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-14 rounded bg-[#f0f0f0] dark:bg-[#1e1e1e]" />
                      <div className="h-5 w-16 rounded bg-[#ebebeb]/80 dark:bg-[#242424]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ============================================================
              TILE 2 (1/3 width) — BIG STAT: Calm display type, zero chrome
              ============================================================ */}
          <div className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between border-b border-[#ebebeb] dark:border-[#262626] bg-[#fafafa]/50 dark:bg-[#0d0d0d]">
            <p className="text-[15px] sm:text-base leading-relaxed text-[#525252] dark:text-[#a3a3a3]">
              <strong className="font-semibold text-[#171717] dark:text-[#f5f5f5]">
                Math you can audit.
              </strong>{" "}
              Every buffer exposes its exact service level and z-factor.
            </p>

            <div className="pt-10 lg:pt-12">
              <div className="text-xs font-mono uppercase tracking-wider text-[#737373] dark:text-[#a3a3a3] mb-2">
                Expected fill rate
              </div>
              <div className="font-heading text-5xl sm:text-[56px] font-semibold tracking-[-0.04em] text-[#171717] dark:text-[#f5f5f5] leading-none whitespace-nowrap tabular-nums">
                99.8%
              </div>
              <div className="mt-4 pt-4 border-t border-[#ebebeb] dark:border-[#262626] flex items-center justify-between text-xs font-mono text-[#737373] dark:text-[#a3a3a3] tabular-nums">
                <span>Service level 95%</span>
                <span className="text-[#171717] dark:text-[#f5f5f5] font-medium">z = 1.645</span>
              </div>
            </div>
          </div>

          {/* ============================================================
              TILE 3 (1/3 width) — DIAGRAM: Anomaly spike clamped to baseline
              ============================================================ */}
          <div className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#ebebeb] dark:border-[#262626] bg-[#fafafa]/50 dark:bg-[#0d0d0d]">
            <p className="text-[15px] sm:text-base leading-relaxed text-[#525252] dark:text-[#a3a3a3]">
              <strong className="font-semibold text-[#171717] dark:text-[#f5f5f5]">
                Ignore one-off spikes.
              </strong>{" "}
              Unusual bulk surges are clamped before fitting your baseline.
            </p>

            {/* Minimal SVG Demand & Clamped Spike Diagram */}
            <div className="pt-8" aria-hidden="true">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#737373] dark:text-[#a3a3a3] mb-3">
                <span>Training window</span>
                <span className="inline-flex items-center gap-1.5 text-[#0070f3] font-medium">
                  <span className="w-2 h-2 rotate-45 bg-[#0070f3] inline-block" />
                  Promotion clamped
                </span>
              </div>

              <svg
                viewBox="0 0 280 120"
                className="w-full h-32 overflow-visible"
                fill="none"
              >
                {/* Subtle horizontal grid */}
                <line
                  x1="0"
                  y1="30"
                  x2="280"
                  y2="30"
                  className="stroke-[#ebebeb] dark:stroke-[#222222]"
                  strokeDasharray="3 3"
                />
                <line
                  x1="0"
                  y1="76"
                  x2="280"
                  y2="76"
                  className="stroke-[#ebebeb] dark:stroke-[#222222]"
                  strokeDasharray="3 3"
                />

                {/* Raw spike path (faint) */}
                <path
                  d="M 0 82 L 35 78 L 70 84 L 105 76 L 140 18 L 175 80 L 210 74 L 245 79 L 280 75"
                  className="stroke-[#d4d4d4] dark:stroke-[#383838]"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Clamped vertical guide */}
                <line
                  x1="140"
                  y1="24"
                  x2="140"
                  y2="72"
                  stroke="#0070f3"
                  strokeWidth="1.25"
                  strokeDasharray="2 2"
                />

                {/* Cleaned baseline demand path */}
                <path
                  d="M 0 82 L 35 78 L 70 84 L 105 76 L 140 74 L 175 80 L 210 74 L 245 79 L 280 75"
                  className="stroke-[#171717] dark:stroke-[#f5f5f5]"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Diamond marker on raw anomaly spike (matches ui-guidelines.md Promotion diamond) */}
                <rect
                  x="135"
                  y="13"
                  width="10"
                  height="10"
                  rx="1.5"
                  transform="rotate(45 140 18)"
                  fill="#0070f3"
                />

                {/* Clamped point on clean baseline */}
                <circle
                  cx="140"
                  cy="74"
                  r="4"
                  className="fill-white dark:fill-[#111111] stroke-[#171717] dark:stroke-[#f5f5f5]"
                  strokeWidth="2"
                />

                {/* Clean numeric annotation */}
                <text
                  x="154"
                  y="21"
                  className="fill-[#737373] dark:fill-[#a3a3a3] text-[10px] font-mono"
                >
                  +310 u
                </text>
              </svg>
            </div>
          </div>

          {/* ============================================================
              TILE 4 (2/3 width) — ONE COMPONENT: Scenario Lab Stress Control
              ============================================================ */}
          <div className="lg:col-span-8 flex flex-col justify-between overflow-hidden">
            <div className="p-7 sm:p-9 pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <p className="text-[15px] sm:text-base leading-relaxed text-[#525252] dark:text-[#a3a3a3] max-w-lg">
                <strong className="font-semibold text-[#171717] dark:text-[#f5f5f5]">
                  Stress-test before shortages hit.
                </strong>{" "}
                Simulate demand surges and supplier delays with seeded Monte Carlo trials.
              </p>

              {/* Interactive toggle for the component */}
              <button
                type="button"
                onClick={() => setStressActive((prev) => !prev)}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-[#ebebeb] dark:border-[#262626] bg-[#fafafa] dark:bg-[#161616] text-xs font-mono text-[#171717] dark:text-[#f5f5f5] hover:border-[#d4d4d4] dark:hover:border-[#404040] transition-colors shrink-0 self-start"
              >
                <Sliders className="w-3.5 h-3.5 text-[#737373]" />
                <span>{stressActive ? "Show Baseline" : "Apply Surge"}</span>
              </button>
            </div>

            {/* Single Cropped Component Panel (no window chrome, bleeds to bottom-right) */}
            <div className="pl-7 sm:pl-9 pt-1">
              <div className="rounded-tl-xl border-t border-l border-[#ebebeb] dark:border-[#262626] bg-[#fafafa] dark:bg-[#0a0a0a] p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                {/* Left: Parameter Sliders */}
                <div className="sm:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#525252] dark:text-[#a3a3a3]">Demand surge</span>
                      <span className="font-semibold text-[#171717] dark:text-[#f5f5f5] tabular-nums">
                        {stressActive ? "+40%" : "0%"}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#e5e5e5] dark:bg-[#262626] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0070f3] transition-all duration-300"
                        style={{ width: stressActive ? "70%" : "18%" }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#525252] dark:text-[#a3a3a3]">Supplier delay</span>
                      <span className="font-semibold text-[#171717] dark:text-[#f5f5f5] tabular-nums">
                        {stressActive ? "+3.0 days" : "0.0 days"}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#e5e5e5] dark:bg-[#262626] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#f5a623] transition-all duration-300"
                        style={{ width: stressActive ? "60%" : "12%" }}
                      />
                    </div>
                  </div>

                  <div className="text-[11px] font-mono text-[#737373] dark:text-[#a3a3a3]">
                    ORS-01 · Rules engine · Seed 42 (10,000 trials)
                  </div>
                </div>

                {/* Right: Resulting Reorder Point Shift */}
                <div className="sm:col-span-6 rounded-xl border border-[#ebebeb] dark:border-[#262626] bg-white dark:bg-[#141414] p-5 space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#737373] dark:text-[#a3a3a3]">
                    <span>REORDER POINT</span>
                    <span>{stressActive ? "STRESSED" : "BASELINE"}</span>
                  </div>

                  <div className="flex items-baseline gap-2.5 font-mono tabular-nums">
                    <span className="text-sm text-[#737373] dark:text-[#a3a3a3] line-through">
                      {stressActive ? "680" : ""}
                    </span>
                    {stressActive && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#737373] shrink-0" />
                    )}
                    <span className="text-3xl font-semibold text-[#171717] dark:text-[#f5f5f5]">
                      {stressActive ? "1,385" : "680"}
                    </span>
                    <span className="text-xs text-[#737373] dark:text-[#a3a3a3]">units</span>
                  </div>

                  <div className="pt-2.5 border-t border-[#f0f0f0] dark:border-[#1f1f1f] text-xs font-mono tabular-nums">
                    {stressActive ? (
                      <span className="text-[#e11d48] dark:text-[#fda4af]">
                        Old ROP stockout risk: 99.7%
                      </span>
                    ) : (
                      <span className="text-[#15803d] dark:text-[#86efac]">
                        Planned cycle stockout risk: 5.0%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductBentoSection;
