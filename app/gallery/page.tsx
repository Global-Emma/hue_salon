// app/gallery/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Expand } from "lucide-react";
import { SALON_CONFIG, type GalleryItem } from "@/lib/salon-config";
import { PageShell, EDITORIAL_EASE } from "@/components/MotionPrimitives";

const CATEGORIES = [
  "All",
  "Haircuts",
  "Hair Colouring",
  "Braids",
  "Hair Transformations",
  "Styling",
  "Special Occasions",
] as const;

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredItems =
    activeFilter === "All"
      ? SALON_CONFIG.gallery
      : SALON_CONFIG.gallery.filter((item) => item.category === activeFilter);

  return (
    <PageShell className="pt-28 pb-24 max-w-7xl mx-auto px-5 sm:px-8">
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Portfolio</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-espresso">
          Lookbook & Transformations
        </h1>
        <p className="mt-4 text-sm sm:text-base text-espresso/80">
          Filter by specialty or select any image to open a full-screen view.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2.5">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveFilter(category)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
              activeFilter === category
                ? "bg-espresso text-surface border-espresso"
                : "bg-surface text-espresso border-champagne hover:border-gold"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="break-inside-avoid w-full text-left group relative overflow-hidden bg-surface border border-champagne shadow-editorial cursor-pointer block"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={900}
                  height={item.aspect === "tall" ? 1200 : 800}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 p-2 bg-espresso/75 text-surface opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </span>
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="font-serif text-xl text-espresso">{item.title}</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                  {item.category}
                </span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-espresso/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-surface p-4 sm:p-6 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-espresso text-surface hover:bg-gold hover:text-espresso transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative aspect-[4/3] w-full bg-champagne/20 overflow-hidden">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.alt}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl text-espresso">{lightboxItem.title}</h2>
                <span className="text-xs uppercase tracking-[0.2em] text-gold-ink">
                  {lightboxItem.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}