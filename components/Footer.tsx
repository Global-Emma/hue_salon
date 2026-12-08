// components/Footer.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import { SALON_CONFIG } from "@/lib/salon-config";

export function Footer() {
  const [year, setYear] = useState<number>(2026);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-espresso text-ivory border-t border-gold/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <p className="font-serif text-3xl text-surface">{SALON_CONFIG.brand.name}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold-light">
            {SALON_CONFIG.brand.city}, {SALON_CONFIG.brand.region}
          </p>
          <p className="mt-4 text-sm text-champagne/80 leading-relaxed">
            A modern, welcoming hair and beauty salon in Houston, Texas focused on
            craftsmanship, personalized care, and timeless polish.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={SALON_CONFIG.contact.socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2 border border-champagne/40 text-champagne hover:border-gold-light hover:text-gold-light transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-gold-light font-medium mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm text-champagne/85">
            <li><Link href="/" className="hover:text-gold-light transition-colors">Home</Link></li>
            <li><Link href="/about" className="hover:text-gold-light transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-gold-light transition-colors">Services</Link></li>
            <li><Link href="/gallery" className="hover:text-gold-light transition-colors">Gallery</Link></li>
            <li><Link href="/book" className="hover:text-gold-light transition-colors">Book an Appointment</Link></li>
            <li><Link href="/contact" className="hover:text-gold-light transition-colors">Contact & FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-gold-light font-medium mb-4">
            Houston Location & Contact
          </h3>
          <ul className="space-y-3 text-sm text-champagne/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
              <span>
                {SALON_CONFIG.contact.streetAddressPlaceholder}
                <br />
                {SALON_CONFIG.contact.cityStateZipPlaceholder}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold-light shrink-0" />
              <a href={SALON_CONFIG.contact.phoneHrefPlaceholder} className="hover:text-gold-light">
                {SALON_CONFIG.contact.phoneDisplayPlaceholder}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold-light shrink-0" />
              <a
                href={`mailto:${SALON_CONFIG.contact.emailPlaceholder}`}
                className="hover:text-gold-light break-all"
              >
                {SALON_CONFIG.contact.emailPlaceholder}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-gold-light font-medium mb-4">
            Newsletter Updates
          </h3>
          <p className="text-sm text-champagne/80 mb-4">
            Receive seasonal salon updates and offers in Houston.
          </p>
          <form onSubmit={handleNewsletter} className="space-y-2.5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Newsletter email address"
              className="w-full px-3.5 py-2.5 bg-surface/5 border border-champagne/40 text-sm text-surface placeholder:text-champagne/70 focus:outline-none focus:border-gold-light"
            />
            <button
              type="submit"
              className="w-full py-2.5 bg-gold text-espresso text-xs uppercase tracking-[0.2em] font-medium hover:bg-champagne transition-colors cursor-pointer"
            >
              Subscribe (Placeholder)
            </button>
          </form>
          {subscribed && (
            <p className="mt-2 text-xs text-gold-light">
              Saved locally for preview. Connect an email marketing provider for live signups.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-champagne/25 py-5 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-champagne/70">
        <p>© {year} {SALON_CONFIG.brand.name}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <Link href="/contact#policies" className="hover:text-champagne">
            Privacy Policy
          </Link>
          <Link href="/contact#policies" className="hover:text-champagne">
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
