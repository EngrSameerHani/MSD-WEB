"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(100),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number").max(20),
  service: z.string().min(1, "Please select a service"),
  preferredDateTime: z.string().optional(),
  message: z.string().min(10, "Please provide some details about your matter").max(2000),
  consent: z.boolean().refine((v) => v === true, "You must accept the privacy policy to continue"),
  _hp: z.string().max(0, "Bot detected"),
});

type FormData = z.infer<typeof schema>;

const services = [
  { value: "", label: "Select a service..." },
  { value: "personal-immigration", label: "Personal Immigration" },
  { value: "family-law", label: "Family Law" },
  { value: "business-immigration", label: "Business Immigration" },
  { value: "other", label: "Other" },
];

export default function ConsultationForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    if (data._hp) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
        <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-serif font-bold text-navy text-xl mb-3">Appointment Requested!</h3>
        <p className="text-body-text text-sm leading-relaxed mb-5 max-w-sm mx-auto">
          Thank you for requesting a consultation. A member of our team will be in touch shortly to
          confirm your appointment.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm text-gold hover:text-gold-hover transition-colors duration-150 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        >
          Submit another request
        </button>
      </div>
    );
  }

  const inputClass = (hasError: boolean) =>
    cn(
      "w-full px-4 py-3 rounded-xl border text-sm text-body-text bg-white transition-colors duration-150",
      "focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent placeholder:text-muted-text",
      hasError ? "border-red-400" : "border-gray-200 hover:border-gray-300"
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Book a consultation form" className="space-y-5">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <input id="_hp" tabIndex={-1} autoComplete="off" {...register("_hp")} />
      </div>

      {/* Full Name */}
      <div>
        <label htmlFor="cons-name" className="block text-sm font-medium text-navy mb-1.5">
          Full Name <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="cons-name"
          type="text"
          autoComplete="name"
          aria-required="true"
          className={inputClass(!!errors.fullName)}
          placeholder="Jane Smith"
          {...register("fullName")}
        />
        {errors.fullName && <FieldError id="cons-name-err" message={errors.fullName.message!} />}
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="cons-email" className="block text-sm font-medium text-navy mb-1.5">
            Email Address <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="cons-email"
            type="email"
            autoComplete="email"
            aria-required="true"
            className={inputClass(!!errors.email)}
            placeholder="jane@example.com"
            {...register("email")}
          />
          {errors.email && <FieldError id="cons-email-err" message={errors.email.message!} />}
        </div>
        <div>
          <label htmlFor="cons-phone" className="block text-sm font-medium text-navy mb-1.5">
            Phone Number <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="cons-phone"
            type="tel"
            autoComplete="tel"
            aria-required="true"
            className={inputClass(!!errors.phone)}
            placeholder="+44 7700 900 000"
            {...register("phone")}
          />
          {errors.phone && <FieldError id="cons-phone-err" message={errors.phone.message!} />}
        </div>
      </div>

      {/* Service */}
      <div>
        <label htmlFor="cons-service" className="block text-sm font-medium text-navy mb-1.5">
          Select Service <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <select
          id="cons-service"
          aria-required="true"
          className={inputClass(!!errors.service)}
          {...register("service")}
        >
          {services.map((s) => (
            <option key={s.value} value={s.value} disabled={s.value === ""}>
              {s.label}
            </option>
          ))}
        </select>
        {errors.service && <FieldError id="cons-service-err" message={errors.service.message!} />}
      </div>

      {/* Preferred date/time */}
      <div>
        <label htmlFor="cons-datetime" className="block text-sm font-medium text-navy mb-1.5">
          Preferred Date & Time <span className="text-muted-text font-normal">(optional)</span>
        </label>
        <input
          id="cons-datetime"
          type="datetime-local"
          className={inputClass(false)}
          {...register("preferredDateTime")}
        />
      </div>

      {/* Message */}
      <div>
        <label htmlFor="cons-message" className="block text-sm font-medium text-navy mb-1.5">
          Your Message <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="cons-message"
          rows={4}
          aria-required="true"
          className={cn(inputClass(!!errors.message), "resize-none")}
          placeholder="Please briefly describe your situation and how we can help..."
          {...register("message")}
        />
        {errors.message && <FieldError id="cons-message-err" message={errors.message.message!} />}
      </div>

      {/* Consent */}
      <div>
        <div className="flex items-start gap-3">
          <input
            id="cons-consent"
            type="checkbox"
            aria-required="true"
            className="mt-1 h-4 w-4 rounded border-gray-300 text-gold focus:ring-gold focus:ring-offset-0"
            {...register("consent")}
          />
          <label htmlFor="cons-consent" className="text-xs text-muted-text leading-relaxed">
            I consent to MSD Solicitors processing my personal data in accordance with the{" "}
            <Link href="/privacy-policy" className="text-gold underline hover:text-gold-hover transition-colors duration-150">
              Privacy Policy
            </Link>
            . <span aria-hidden="true" className="text-red-500">*</span>
          </label>
        </div>
        {errors.consent && <FieldError id="cons-consent-err" message={errors.consent.message!} />}
      </div>

      {/* Error state */}
      {status === "error" && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-red-700">
            Something went wrong. Please try again or call us on{" "}
            <a href="tel:+442071234567" className="underline">020 7123 4567</a>.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full",
          "font-semibold text-navy bg-gradient-to-br from-[#E6C77A] to-[#C9A24B]",
          "hover:from-[#C9A24B] hover:to-[#B58F3C] transition-all duration-200",
          "shadow-[0_4px_20px_rgba(201,162,75,0.35)] hover:shadow-[0_6px_28px_rgba(201,162,75,0.45)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
          "disabled:opacity-70 disabled:cursor-not-allowed"
        )}
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Submitting...
          </>
        ) : (
          "Book Appointment →"
        )}
      </button>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}
