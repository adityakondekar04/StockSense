// apps/web/src/components/landing/FinalCTA.tsx
// Section D: Final CTA — high-contrast monochrome section with clear actions

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";

export const FinalCTA: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 border-b border-[#ebebeb] dark:border-[#262626]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#ebebeb] dark:border-[#262626] bg-[#171717] dark:bg-[#141414] p-10 sm:p-14 lg:p-16 text-white relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-6">
            {/* Heading */}
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-[-0.03em] leading-tight">
              Make your next replenishment decision with greater confidence.
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-[#a3a3a3] leading-relaxed font-normal">
              Eliminate stockout surprises and buffer waste. Calculate empirical safety stocks,
              inspect cleaned sales anomalies, and trace every recommendation down to the underlying formula.
            </p>

            {/* Action buttons — 2 clear CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to="/recommendations"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#f5f5f5] text-[#171717] font-medium px-6 py-3 rounded-full text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#171717]"
              >
                <span>Open Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/methodology"
                className="inline-flex items-center justify-center gap-1.5 bg-transparent hover:bg-[#262626] text-[#d4d4d4] hover:text-white font-medium px-5 py-3 rounded-full text-sm border border-[#383838] transition-colors"
              >
                <span>Review Methodology</span>
                <ChevronRight className="w-4 h-4 text-[#a3a3a3]" />
              </Link>
            </div>

            {/* Footnote */}
            <div className="pt-6 border-t border-[#262626] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#a3a3a3]">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                Pure math in packages/core
              </span>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                Deterministic fallbacks
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
