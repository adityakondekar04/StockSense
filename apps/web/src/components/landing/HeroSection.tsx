// apps/web/src/components/landing/HeroSection.tsx
// Professional centered Hero section with full-bleed 3D Stock Depletion & Replenishment background

import React from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Hero3DBackground } from "./Hero3DBackground";

export const HeroSection: React.FC = () => {
  const handleScrollToWorkflow = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#how-it-works");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[600px] lg:min-h-[680px] flex items-center justify-center py-24 lg:py-32 border-b border-[#ebebeb] dark:border-[#262626] overflow-hidden">
      {/* Interactive 3D Isometric Stock Depletion & EOQ Replenishment Background */}
      <Hero3DBackground />

      {/* Centered Foreground Content */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-7">
          {/* Centered Tagline / Headline */}
          <h1 className="font-heading text-[40px] sm:text-[56px] lg:text-[66px] font-semibold tracking-[-0.035em] text-[#171717] dark:text-[#f5f5f5] leading-[1.06]">
            Know what to restock.{" "}
            <span className="text-[#737373] dark:text-[#a3a3a3] block mt-1.5">
              Before stock runs out.
            </span>
          </h1>

          {/* Centered Supporting Copy */}
          <p className="text-[15px] sm:text-[17px] text-[#525252] dark:text-[#a3a3a3] leading-relaxed max-w-xl font-normal">
            StockSense detects unusual sales spikes, refines baseline demand without distortion,
            and triggers deterministic replenishment orders the moment stock crosses your Reorder Point.
          </p>

          {/* Centered Primary & Secondary Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 w-full sm:w-auto">
            <a
              href="#how-it-works"
              onClick={handleScrollToWorkflow}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#2b2b2b] text-white dark:bg-[#f5f5f5] dark:hover:bg-white dark:text-[#0a0a0a] text-sm font-medium px-6 py-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#171717] dark:focus:ring-[#f5f5f5] focus:ring-offset-2"
            >
              <span>Explore StockSense</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <Link
              to="/recommendations"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-white/90 dark:bg-[#141414]/90 backdrop-blur-md hover:bg-[#f5f5f5] dark:hover:bg-[#1c1c1c] text-[#171717] dark:text-[#f5f5f5] text-sm font-medium px-6 py-3 rounded-full border border-[#ebebeb] dark:border-[#262626] transition-colors focus:outline-none focus:ring-1 focus:ring-[#171717]"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="w-4 h-4 text-[#737373]" />
            </Link>
          </div>

          {/* Lightweight Hairline Trust Strip */}
          <div className="pt-8 w-full max-w-lg">
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#ebebeb]/90 dark:border-[#262626]/90">
              <div className="text-center">
                <div className="text-sm font-mono font-semibold text-[#171717] dark:text-[#f5f5f5] tabular-nums">
                  0%
                </div>
                <div className="text-xs text-[#737373] dark:text-[#a3a3a3] leading-tight mt-1">
                  Blind Guesswork
                </div>
              </div>
              <div className="text-center border-x border-[#ebebeb]/90 dark:border-[#262626]/90 px-3">
                <div className="text-sm font-mono font-semibold text-[#171717] dark:text-[#f5f5f5] tabular-nums">
                  100%
                </div>
                <div className="text-xs text-[#737373] dark:text-[#a3a3a3] leading-tight mt-1">
                  Deterministic Core
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm font-mono font-semibold text-[#171717] dark:text-[#f5f5f5]">
                  Zod-Clamped
                </div>
                <div className="text-xs text-[#737373] dark:text-[#a3a3a3] leading-tight mt-1">
                  Bounded AI Output
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
