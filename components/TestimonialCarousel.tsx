// components/TestimonialCarousel.tsx
"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SALON_CONFIG } from "@/lib/salon-config";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function TestimonialCarousel() {
  const items = SALON_CONFIG.sampleTestimonials;
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  const current = items[index];

  return (
    <div className="bg-surface border border-champagne p-8 sm:p-12 shadow-editorial max-w-3xl mx-auto">
      <div className="flex items-center justify-between gap-4 mb-6">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold-ink">
          <Quote className="w-4 h-4" /> Sample Review Placeholder
        </span>
        <span className="text-xs text-taupe">
          {index + 1} / {items.length}
        </span>
      </div>

      <div className="min-h-[120px] flex items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
          >
            <p className="font-serif italic text-2xl sm:text-3xl text-espresso leading-snug">
              {current.quotePlaceholder}
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-taupe">
              {current.authorPlaceholder} • {current.serviceTag}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-8 pt-6 border-t border-champagne/70 flex items-center justify-between">
        <p className="text-xs text-taupe">
          Clearly marked sample placeholder — no fabricated reviews displayed.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous sample review"
            className="p-2.5 border border-champagne hover:border-gold text-espresso transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next sample review"
            className="p-2.5 border border-champagne hover:border-gold text-espresso transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}