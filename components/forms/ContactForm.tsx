"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name").max(100),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Please enter at least 10 characters").max(2000),
  // Honeypot — must be empty
  _hp: z.string().max(0, "Bot detected"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    if (data._hp) return; // Honeypot triggered
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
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
        <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-serif font-bold text-navy text-xl mb-2">Message Sent!</h3>
        <p className="text-body-text text-sm leading-relaxed mb-5">
          Thank you for getting in touch. A member of our team will respond to you shortly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm text-gold hover:text-gold-hover transition-colors duration-150 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form" className="space-y-5">
      {/* Honeypot — hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="_hp">Leave this empty</label>
        <input id="_hp" tabIndex={-1} autoComplete="off" {...register("_hp")} />
      </div>

      {/* Full Name */}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-navy mb-1.5">
          Full Name <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          aria-required="true"
          aria-describedby={errors.fullName ? "contact-name-error" : undefined}
          aria-invalid={!!errors.fullName}
          className={cn(
            "w-full px-4 py-3 rounded-xl border text-sm text-body-text bg-white transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent",
            "placeholder:text-muted-text",
            errors.fullName ? "border-red-400" : "border-gray-200 hover:border-gray-300"
          )}
          placeholder="Jane Smith"
          {...register("fullName")}
        />
        {errors.fullName && (
          <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-navy mb-1.5">
          Email Address <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          aria-required="true"
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          aria-invalid={!!errors.email}
          className={cn(
            "w-full px-4 py-3 rounded-xl border text-sm text-body-text bg-white transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent",
            "placeholder:text-muted-text",
            errors.email ? "border-red-400" : "border-gray-200 hover:border-gray-300"
          )}
          placeholder="jane@example.com"
          {...register("email")}
        />
        {errors.email && (
          <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-navy mb-1.5">
          Your Message <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          aria-required="true"
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          aria-invalid={!!errors.message}
          className={cn(
            "w-full px-4 py-3 rounded-xl border text-sm text-body-text bg-white transition-colors duration-150 resize-none",
            "focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent",
            "placeholder:text-muted-text",
            errors.message ? "border-red-400" : "border-gray-200 hover:border-gray-300"
          )}
          placeholder="Tell us how we can help you..."
          {...register("message")}
        />
        {errors.message && (
          <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Error state */}
      {status === "error" && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-red-700">
            Sorry, something went wrong. Please try again or call us directly on{" "}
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
            Sending...
          </>
        ) : (
          "Send Message →"
        )}
      </button>
    </form>
  );
}
