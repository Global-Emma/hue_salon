// components/BookingForm.tsx
"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Phone, MessageCircle, AlertCircle } from "lucide-react";
import { SALON_CONFIG } from "@/lib/salon-config";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  preferredService: z.string().min(1, "Please select a preferred service."),
  preferredStylist: z.string().optional(),
  preferredDate: z.string().min(1, "Please select a preferred date."),
  preferredTime: z.string().min(1, "Please select a preferred time."),
  notes: z.string().max(600, "Notes must be under 600 characters.").optional(),
});

type BookingValues = z.infer<typeof bookingSchema>;

export function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const [submittedData, setSubmittedData] = useState<BookingValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const allServices = SALON_CONFIG.serviceCategories
    .filter((c) => c.enabled)
    .flatMap((c) => c.services.map((s) => `${c.title} — ${s.name}`));

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<BookingValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredService: defaultService || allServices[0] || "",
      preferredStylist: SALON_CONFIG.booking.stylistOptionsPlaceholder[0],
      preferredDate: "",
      preferredTime: "",
      notes: "",
    },
  });

  const selectedTime = watch("preferredTime");

  const onSubmit = async (values: BookingValues) => {
    try {
      setSubmitError(null);
      // Clean integration hook point for backend booking API or CRM webhook.
      await new Promise((r) => setTimeout(r, 450));
      setSubmittedData(values);
    } catch {
      setSubmitError("Unable to submit your request right now. Please try again.");
    }
  };

  if (submittedData) {
    return (
      <div className="bg-surface border border-gold/50 p-8 sm:p-10 shadow-editorial">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-gold-ink shrink-0 mt-0.5" />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-ink">
              Booking Request Received (Pending Confirmation)
            </p>
            <h2 className="mt-2 font-serif text-3xl text-espresso">
              Thank You, {submittedData.fullName}
            </h2>
            <p className="mt-2 text-sm text-espresso/80 leading-relaxed">
              {SALON_CONFIG.booking.disclaimer}
            </p>
          </div>
        </div>

        <dl className="mt-6 pt-6 border-t border-champagne grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-xs uppercase tracking-wider text-taupe">Preferred Service</dt>
            <dd className="mt-1 font-medium text-espresso">{submittedData.preferredService}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-taupe">Preferred Stylist</dt>
            <dd className="mt-1 font-medium text-espresso">
              {submittedData.preferredStylist || "No Preference"}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-taupe">Date & Time</dt>
            <dd className="mt-1 font-medium text-espresso">
              {submittedData.preferredDate} at {submittedData.preferredTime}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wider text-taupe">Contact</dt>
            <dd className="mt-1 font-medium text-espresso">
              {submittedData.email} • {submittedData.phone}
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => setSubmittedData(null)}
          className="mt-8 px-6 py-3 border border-espresso text-xs uppercase tracking-[0.2em] hover:bg-espresso hover:text-surface transition-colors cursor-pointer"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-champagne p-6 sm:p-10 shadow-editorial">
      <p className="text-xs text-taupe bg-ivory border border-champagne px-4 py-3 mb-6">
        {SALON_CONFIG.booking.disclaimer}
      </p>

      {submitError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-900 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
              Full Name *
            </label>
            <input
              type="text"
              {...register("fullName")}
              className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold-ink"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-700">{errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
              Email Address *
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold-ink"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-700">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              {...register("phone")}
              className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold-ink"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
              Preferred Stylist (Optional)
            </label>
            <select
              {...register("preferredStylist")}
              className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold-ink"
            >
              {SALON_CONFIG.booking.stylistOptionsPlaceholder.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
            Preferred Service *
          </label>
          <select
            {...register("preferredService")}
            className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold-ink"
          >
            {allServices.map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
          {errors.preferredService && (
            <p className="mt-1 text-xs text-red-700">{errors.preferredService.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
              Preferred Appointment Date *
            </label>
            <input
              type="date"
              {...register("preferredDate")}
              className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold"
            />
            {errors.preferredDate && (
              <p className="mt-1 text-xs text-red-700">{errors.preferredDate.message}</p>
            )}
          </div>

          <div>
            <span className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
              Preferred Time Slot *
            </span>
            <div className="grid grid-cols-3 gap-2">
              {SALON_CONFIG.booking.availableSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setValue("preferredTime", slot, { shouldValidate: true })}
                  className={`py-2 text-xs border transition-colors cursor-pointer ${
                    selectedTime === slot
                      ? "bg-espresso text-surface border-espresso"
                      : "bg-ivory text-espresso border-champagne hover:border-gold-ink"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
            {errors.preferredTime && (
              <p className="mt-1 text-xs text-red-700">{errors.preferredTime.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-espresso mb-2">
            Additional Notes
          </label>
          <textarea
            rows={3}
            {...register("notes")}
            placeholder="Hair length, current colour/condition, or questions..."
            className="w-full px-4 py-3 bg-ivory border border-champagne text-sm focus:outline-none focus:border-gold-ink"
          />
          {errors.notes && (
            <p className="mt-1 text-xs text-red-700">{errors.notes.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-espresso text-surface text-xs uppercase tracking-[0.22em] font-semibold hover:bg-gold hover:text-espresso transition-colors disabled:opacity-50 cursor-pointer"
        >
          {isSubmitting ? "Sending Request..." : "Request Appointment"}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-champagne flex flex-wrap gap-3">
        <a
          href={`https://wa.me/${SALON_CONFIG.contact.whatsappNumberPlaceholder}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-champagne text-xs uppercase tracking-[0.16em] hover:border-gold"
        >
          <MessageCircle className="w-4 h-4 text-gold-ink" /> WhatsApp Booking (Editable)
        </a>
        <a
          href={SALON_CONFIG.contact.phoneHrefPlaceholder}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-champagne text-xs uppercase tracking-[0.16em] hover:border-gold"
        >
          <Phone className="w-4 h-4 text-gold-ink" /> Call Salon (Editable)
        </a>
      </div>
    </div>
  );
}