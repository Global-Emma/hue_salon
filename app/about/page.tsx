// app/about/page.tsx
import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SALON_CONFIG } from "@/lib/salon-config";
import { PageShell, ScrollReveal, ImageRevealMask } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Hue Salon's story, philosophy, mission, vision, and team in Houston, Texas.",
};

export default function AboutPage() {
  return (
    <PageShell className="pt-28 pb-20">
      <section className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <ScrollReveal className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Our Story</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-espresso leading-tight">
            About Hue Salon
          </h1>
          <p className="mt-5 text-base text-espresso/80 leading-relaxed">
            Founded with a focus on warmth, artistry, and attentive care in Houston,
            Texas, Hue Salon is designed as a refined space where personal style is
            celebrated without rush or pretension.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-5 bg-surface border border-champagne">
              <h2 className="font-serif text-2xl text-espresso">Mission</h2>
              <p className="mt-2 text-sm text-espresso/75 leading-relaxed">
                Deliver thoughtful hair and beauty care tailored to each guest’s natural
                texture, comfort, and goals.
              </p>
            </div>
            <div className="p-5 bg-surface border border-champagne">
              <h2 className="font-serif text-2xl text-espresso">Vision</h2>
              <p className="mt-2 text-sm text-espresso/75 leading-relaxed">
                Be a trusted Houston destination known for artistry, integrity, and an
                unhurried salon experience.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="lg:col-span-6">
          <ImageRevealMask className="aspect-[4/3] shadow-editorial">
            <Image
              src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80"
              alt="Hue Salon interior atmosphere and styling chairs"
              width={1200}
              height={900}
              className="w-full h-full object-cover"
            />
          </ImageRevealMask>
        </div>
      </section>

      <section className="mt-24 max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Editable Team Profiles</p>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-espresso">Meet the Team</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SALON_CONFIG.stylists.map((stylist) => (
            <article
              key={stylist.id}
              className="bg-surface border border-champagne shadow-editorial overflow-hidden"
            >
              <div className="relative aspect-[3/4] bg-champagne/25">
                <Image
                  src={stylist.image}
                  alt={stylist.namePlaceholder}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-espresso">{stylist.namePlaceholder}</h3>
                <p className="text-xs uppercase tracking-[0.18em] text-gold-ink mt-1">
                  {stylist.rolePlaceholder}
                </p>
                <p className="mt-3 text-xs text-taupe">{stylist.specialtyPlaceholder}</p>
                <p className="mt-3 text-sm text-espresso/80 leading-relaxed">
                  {stylist.bioPlaceholder}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/book"
            className="inline-block px-8 py-3.5 bg-espresso text-surface text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-espresso transition-colors"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </PageShell>
  );
}