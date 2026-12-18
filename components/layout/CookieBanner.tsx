"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const COOKIE_KEY = "msd_cookie_consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_KEY);
    if (!stored) {
      // Small delay so it doesn't flash on first render
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_KEY, "accepted");
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem(COOKIE_KEY, "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
      className={cn(
        "fixed bottom-4 left-4 z-50 max-w-sm w-[calc(100vw-2rem)]",
        "bg-white rounded-2xl shadow-[0_8px_32px_rgba(11,31,63,0.18)] border border-gray-100",
        "p-5",
        // Keep clear of WhatsApp button on mobile
        "mb-16 md:mb-0"
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-sm font-semibold text-navy">🍪 Cookie Preferences</p>
        <button
          onClick={handleReject}
          aria-label="Dismiss cookie banner"
          className="text-muted-text hover:text-navy transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
      <p className="text-xs text-muted-text leading-relaxed mb-4">
        We use cookies to improve your experience. See our{" "}
        <Link href="/cookie-policy" className="underline hover:text-gold transition-colors duration-150">
          Cookie Policy
        </Link>{" "}
        for details.
      </p>
      <div className="flex gap-2">
        <button
          onClick={handleAccept}
          className="flex-1 py-2 px-3 text-xs font-semibold rounded-full bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] text-navy hover:opacity-90 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Accept All
        </button>
        <button
          onClick={handleReject}
          className="flex-1 py-2 px-3 text-xs font-semibold rounded-full border border-gray-200 text-body-text hover:border-gold hover:text-gold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Reject
        </button>
        <Link
          href="/cookie-policy"
          className="flex-1 py-2 px-3 text-xs font-semibold rounded-full border border-gray-200 text-body-text hover:border-gold hover:text-gold transition-all duration-150 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          Manage
        </Link>
      </div>
    </div>
  );
}
