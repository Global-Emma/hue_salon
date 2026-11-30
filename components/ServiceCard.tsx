// components/ServiceCard.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/lib/salon-config";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className="group bg-surface border border-champagne/80 shadow-editorial overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[4/3] overflow-hidden bg-champagne/30">
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-2xl text-espresso">{service.name}</h3>
            <span className="text-xs font-medium tracking-wider uppercase text-gold-ink shrink-0">
              {service.startingPricePlaceholder}
            </span>
          </div>
          <p className="mt-3 text-sm text-espresso/75 leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3 border-t border-champagne/60 flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-taupe">
          <Clock className="w-3.5 h-3.5 text-gold-ink" />
          {service.durationPlaceholder}
        </span>
        <Link
          href={`/book?service=${encodeURIComponent(service.name)}`}
          className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.18em] font-medium text-espresso group-hover:text-gold-ink transition-colors"
        >
          Book <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}