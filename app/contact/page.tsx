// app/contact/page.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { SALON_CONFIG } from "@/lib/salon-config";
import { PageShell } from "@/components/MotionPrimitives";
import { FAQAccordion } from "@/components/FAQAccordion";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || !message.trim()) {
      setError("Please fill out your name, a valid email address, and your message.");
      return;
    }
    setError("");
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <PageShell className="pt-28 pb-24 max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">
          {SALON_CONFIG.brand.city}, {SALON_CONFIG.brand.region}
        </p>
        <h1 className="mt-2 font-serif text-4xl sm:text-6xl text-espresso">
          Contact {SALON_CONFIG.brand.name}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-espresso/80">
          Reach out for inquiries, consultations, or directions in Houston, Texas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-6 bg-surface border border-champagne p-7 shadow-editorial">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-taupe">Location</h2>
              <p className="mt-1 text-sm text-espresso">
                {SALON_CONFIG.contact.streetAddressPlaceholder}
                <br />
                {SALON_CONFIG.contact.cityStateZipPlaceholder}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-taupe">Phone</h2>
              <a
                href={SALON_CONFIG.contact.phoneHrefPlaceholder}
                className="mt-1 inline-block text-sm text-espresso hover:text-gold-ink"
              >
                {SALON_CONFIG.contact.phoneDisplayPlaceholder}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-taupe">Email</h2>
              <a
                href={`mailto:${SALON_CONFIG.contact.emailPlaceholder}`}
                className="mt-1 inline-block text-sm text-espresso hover:text-gold-ink break-all"
              >
                {SALON_CONFIG.contact.emailPlaceholder}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-gold-ink shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] text-taupe">Opening Hours</h2>
              <ul className="mt-1 space-y-1 text-sm text-espresso/85">
                {SALON_CONFIG.hours.map((row) => (
                  <li key={row.days}>
                    <strong className="font-medium">{row.days}:</strong> {row.hoursPlaceholder}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 bg-ivory border border-dashed border-taupe/60 text-xs text-taupe">
            Google Maps Embed Placeholder — insert Houston, TX map iframe or API widget here.
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={SALON_CONFIG.contact.directionsUrlPlaceholder}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-espresso text-xs uppercase tracking-[0.16em] hover:bg-espresso hover:text-surface transition-colors"
            >
              Directions <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/book"
              className="px-4 py-2.5 bg-gold text-espresso text-xs uppercase tracking-[0.16em] font-medium hover:bg-champagne transition-colors"
            >
              Book Appointment
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 bg-surface border border-champagne p-7 sm:p-10 shadow-editorial">
          <h2 className="font-serif text-3xl text-espresso mb-6">Send a Message</h2>
          {error && <p className="mb-4 text-xs text-red-700">{error}</p>}
          {sent && (
            <p className="mb-4 p-3 bg-ivory border border-gold text-xs text-espresso">
              Message validated for preview. Connect an email/form endpoint to receive messages.
            </p>
          )}
          <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] mb-2">Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] mb-2">Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] mb-2">Message *</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3.5 bg-espresso text-surface text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-espresso transition-colors cursor-pointer"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>

      {/* FAQ Section */}
      <section id="faq" className="pt-6">
        <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">Common Questions</p>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-espresso mb-8">
          Frequently Asked Questions
        </h2>
        <FAQAccordion items={SALON_CONFIG.faqs} />
      </section>

      {/* Policy Placeholders */}
      <section id="policies" className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div className="p-6 bg-surface border border-champagne">
          <h2 className="font-serif text-2xl text-espresso">Privacy Policy (Placeholder)</h2>
          <p className="mt-2 text-sm text-espresso/75 leading-relaxed">
            Replace this placeholder with Hue Salon’s official privacy notice explaining how
            inquiry and appointment request details are handled.
          </p>
        </div>
        <div className="p-6 bg-surface border border-champagne">
          <h2 className="font-serif text-2xl text-espresso">Terms and Conditions (Placeholder)</h2>
          <p className="mt-2 text-sm text-espresso/75 leading-relaxed">
            Replace this placeholder with Hue Salon’s official terms, cancellation/rescheduling
            notice, and pricing guidelines.
          </p>
        </div>
      </section>
    </PageShell>
  );
}