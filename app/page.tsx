// app/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Sparkles, ArrowRight } from "lucide-react";
import { SALON_CONFIG } from "@/lib/salon-config";
import {
  PageShell,
  ScrollReveal,
  ImageRevealMask,
  ParallaxHeroMedia,
  EDITORIAL_EASE,
} from "@/components/MotionPrimitives";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";

const WHY_CHOOSE_ITEMS = [
  "Professional and experienced stylists",
  "Personalized beauty experiences",
  "Attention to detail",
  "Premium products and techniques",
  "Comfortable and welcoming environment",
  "Commitment to customer satisfaction",
];

export default function HomePage() {
  const previewServices = SALON_CONFIG.serviceCategories
    .filter((c) => c.enabled)
    .flatMap((c) => c.services)
    .filter((s) => s.featured)
    .slice(0, 4);

  return (
    <PageShell>
           {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-[#211B19] text-[#FFFFFF] overflow-hidden">
        <ParallaxHeroMedia className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=85"
            alt="Hue Salon luxury styling interior in Houston, Texas"
            fill
            priority
            unoptimized
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#211B19]/95 via-[#211B19]/80 to-[#211B19]/50"
          />
        </ParallaxHeroMedia>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#211B19]/90 border border-[#C5A46D]/70 text-xs uppercase tracking-[0.22em] text-[#F8F5F0] mb-6"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C5A46D]" />
            {SALON_CONFIG.brand.city}, {SALON_CONFIG.brand.region}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-3xl text-[#FFFFFF] [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]"
          >
            {SALON_CONFIG.brand.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EDITORIAL_EASE }}
            className="mt-6 text-base sm:text-lg text-[#F8F5F0] max-w-xl leading-relaxed [text-shadow:0_1px_10px_rgba(0,0,0,0.6)]"
          >
            Hue Salon brings editorial hair artistry, restorative care, and attentive
            hospitality together in Houston, Texas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44, ease: EDITORIAL_EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/book"
              className="px-7 py-3.5 bg-[#C5A46D] text-[#211B19] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#E8DCCB] transition-colors shadow-sm"
            >
              Book an Appointment
            </Link>
            <Link
              href="/services"
              className="px-7 py-3.5 bg-[#211B19]/85 border border-[#F8F5F0]/80 text-[#FFFFFF] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#FFFFFF] hover:text-[#211B19] transition-colors"
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>
      </section>


      {/* Welcome Section */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <ScrollReveal className="lg:col-span-6">
          <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Welcome to Hue Salon</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-espresso leading-tight">
            Crafted for Individuality in Houston
          </h2>
          <p className="mt-5 text-base text-espresso/80 leading-relaxed">
            Every appointment at Hue Salon begins with listening—understanding your hair
            texture, lifestyle, and aesthetic vision before a single comb or brush is lifted.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-espresso hover:text-gold-ink transition-colors"
          >
            Our Story & Philosophy <ArrowRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        <div className="lg:col-span-6">
          <ImageRevealMask className="aspect-[4/3] shadow-editorial">
            <Image
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80"
              alt="Hair styling artistry at Hue Salon"
              width={1200}
              height={900}
              className="w-full h-full object-cover"
            />
          </ImageRevealMask>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-champagne/35 border-y border-champagne">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Signature Menu</p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-espresso">
                Services Preview
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-espresso hover:text-gold-ink"
            >
              View Full Catalogue <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {previewServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Hue Salon & Our Experience */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <ScrollReveal className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Why Choose Hue Salon</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-espresso leading-tight">
            The Hue Experience
          </h2>
          <p className="mt-4 text-sm sm:text-base text-espresso/80 leading-relaxed">
            Our philosophy pairs technical precision with a calm, elevated setting so you
            leave feeling confident and cared for.
          </p>
        </ScrollReveal>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WHY_CHOOSE_ITEMS.map((point, idx) => (
            <ScrollReveal
              key={point}
              delay={idx * 0.05}
              className="p-6 bg-surface border border-champagne shadow-editorial flex items-start gap-3.5"
            >
              <Sparkles className="w-4 h-4 text-gold-ink shrink-0 mt-1" />
              <p className="font-serif text-xl text-espresso">{point}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-20 bg-surface border-y border-champagne">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Portfolio</p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-espresso">
                Featured Gallery
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-medium text-espresso hover:text-gold-ink"
            >
              Explore Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {SALON_CONFIG.gallery.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="break-inside-avoid group relative overflow-hidden bg-champagne/20"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={900}
                  height={item.aspect === "tall" ? 1200 : 800}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="p-4 bg-ivory border-t border-champagne/70 flex items-center justify-between">
                  <span className="font-serif text-lg text-espresso">{item.title}</span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-taupe">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & Special Offers */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        <div>
          <ScrollReveal className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Client Impressions</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-espresso">Testimonials</h2>
          </ScrollReveal>
          <TestimonialCarousel />
        </div>

        <ScrollReveal>
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Seasonal Promotions</p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-espresso">Special Offers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SALON_CONFIG.offers.map((offer) => (
              <div
                key={offer.id}
                className="p-8 bg-surface border border-gold/40 shadow-editorial flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-gold-ink font-medium">
                    {offer.badge}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl text-espresso">{offer.title}</h3>
                  <p className="mt-3 text-sm text-espresso/80 leading-relaxed">
                    {offer.description}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-champagne text-xs text-taupe">
                  {offer.validityNote}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-espresso text-surface text-center px-5">
        <ScrollReveal className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.24em] text-gold-light">
            {SALON_CONFIG.brand.city}, {SALON_CONFIG.brand.region}
          </p>
          <h2 className="mt-3 font-serif text-4xl sm:text-6xl">Ready for Your Next Look?</h2>
          <p className="mt-4 text-champagne/80 text-sm sm:text-base">
            Request your preferred service and time slot with Hue Salon.
          </p>
          <Link
            href="/book"
            className="mt-8 inline-block px-8 py-4 bg-gold text-espresso text-xs uppercase tracking-[0.22em] font-semibold hover:bg-champagne transition-colors"
          >
            Book an Appointment
          </Link>
        </ScrollReveal>
      </section>
    </PageShell>
  );
}