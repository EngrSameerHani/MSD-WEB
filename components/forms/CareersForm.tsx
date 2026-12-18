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
  phone: z.string().min(7, "Please enter a valid phone number").max(20),
  role: z.string().max(100).optional(),
  message: z.string().min(10, "Please tell us about yourself").max(2000),
  _hp: z.string().max(0),
});

type FormData = z.infer<typeof schema>;

export default function CareersForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    if (data._hp) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.fullName,
          email: data.email,
          message: `CAREERS ENQUIRY\nPhone: ${data.phone}\nRole interested in: ${data.role ?? "General"}\n\n${data.message}`,
          _hp: "",
        }),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-8">
        <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
        <h3 className="font-serif font-bold text-navy text-xl mb-2">CV Sent!</h3>
        <p className="text-muted-text text-sm">We&apos;ll be in touch if a suitable role arises.</p>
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
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" {...register("_hp")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="career-name" className="block text-sm font-medium text-navy mb-1.5">Full Name *</label>
          <input id="career-name" type="text" className={inputClass(!!errors.fullName)} placeholder="Jane Smith" {...register("fullName")} />
          {errors.fullName && <p role="alert" className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="career-email" className="block text-sm font-medium text-navy mb-1.5">Email *</label>
          <input id="career-email" type="email" className={inputClass(!!errors.email)} placeholder="jane@example.com" {...register("email")} />
          {errors.email && <p role="alert" className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="career-phone" className="block text-sm font-medium text-navy mb-1.5">Phone *</label>
          <input id="career-phone" type="tel" className={inputClass(!!errors.phone)} placeholder="+44 7700 900 000" {...register("phone")} />
          {errors.phone && <p role="alert" className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="career-role" className="block text-sm font-medium text-navy mb-1.5">Role Interested In <span className="font-normal text-muted-text">(optional)</span></label>
          <input id="career-role" type="text" className={inputClass(false)} placeholder="e.g. Immigration Solicitor" {...register("role")} />
        </div>
      </div>

      <div>
        <label htmlFor="career-message" className="block text-sm font-medium text-navy mb-1.5">About You *</label>
        <textarea id="career-message" rows={5} className={cn(inputClass(!!errors.message), "resize-none")} placeholder="Tell us about your experience and why you'd like to join MSD Solicitors..." {...register("message")} />
        {errors.message && <p role="alert" className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
      </div>

      {status === "error" && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <p className="text-sm text-red-700">Something went wrong. Please try again.</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-navy bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] hover:opacity-90 transition-opacity duration-200 shadow-gold disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        {status === "submitting" ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : "Send CV Enquiry →"}
      </button>
    </form>
  );
}
