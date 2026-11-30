// app/services/page.tsx
"use client";

import React, { useState } from "react";
import { SALON_CONFIG } from "@/lib/salon-config";
import { PageShell, ScrollReveal } from "@/components/MotionPrimitives";
import { ServiceCard } from "@/components/ServiceCard";

export default function ServicesPage() {
  const activeCategories = SALON_CONFIG.serviceCategories.filter((c) => c.enabled);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? activeCategories
      : activeCategories.filter((c) => c.id === selectedCategory);

  return (
    <PageShell className="pt-28 pb-24 max-w-7xl mx-auto px-5 sm:px-8">
      <ScrollReveal className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Service Catalogue</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-espresso">
          Our Hair & Beauty Services
        </h1>
        <p className="mt-4 text-sm sm:text-base text-espresso/80 leading-relaxed">
          All services, starting price placeholders, and duration estimates are managed in{" "}
          <code className="text-xs bg-champagne/60 px-1.5 py-0.5">lib/salon-config.ts</code>.
          Final pricing may depend on hair length, condition, and styling requirements where
          applicable.
        </p>
      </ScrollReveal>

      <div className="mt-10 flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
            selectedCategory === "all"
              ? "bg-espresso text-surface border-espresso"
              : "bg-surface text-espresso border-champagne hover:border-gold"
          }`}
        >
          All Categories
        </button>
        {activeCategories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
              selectedCategory === cat.id
                ? "bg-espresso text-surface border-espresso"
                : "bg-surface text-espresso border-champagne hover:border-gold"
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <div className="mt-14 space-y-16">
        {visibleCategories.map((category) => (
          <section key={category.id}>
            <h2 className="font-serif text-3xl sm:text-4xl text-espresso pb-3 border-b border-champagne mb-8">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {category.services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}