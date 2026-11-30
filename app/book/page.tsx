// app/book/page.tsx
import React from "react";
import type { Metadata } from "next";
import { SALON_CONFIG } from "@/lib/salon-config";
import { PageShell } from "@/components/MotionPrimitives";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Request an appointment with ${SALON_CONFIG.brand.name} in Houston, Texas.`,
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const resolved = await searchParams;

  return (
    <PageShell className="pt-28 pb-24 max-w-4xl mx-auto px-5 sm:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-gold-ink">
        {SALON_CONFIG.brand.city}, {SALON_CONFIG.brand.region}
      </p>
      <h1 className="mt-2 font-serif text-4xl sm:text-6xl text-espresso">
        Book an Appointment
      </h1>
      <p className="mt-3 text-sm sm:text-base text-espresso/80">
        Select your preferred service, date, and time window to submit a booking request.
      </p>

      <div className="mt-8">
        <BookingForm defaultService={resolved.service ?? ""} />
      </div>
    </PageShell>
  );
}