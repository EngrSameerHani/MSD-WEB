import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

export default function WhatsAppButton() {
  const number = siteConfig.contact.whatsapp;
  const href = `https://wa.me/${number}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20legal%20services.`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className={[
        "fixed bottom-6 right-5 z-40",
        "flex items-center justify-center",
        "w-14 h-14 rounded-full",
        "bg-[#25D366] text-white",
        "shadow-[0_4px_20px_rgba(37,211,102,0.45)]",
        "hover:scale-110 hover:shadow-[0_6px_28px_rgba(37,211,102,0.55)]",
        "transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
        // Keep above cookie banner on mobile
        "md:bottom-6",
      ].join(" ")}
    >
      <MessageCircle className="w-7 h-7" aria-hidden="true" fill="currentColor" />
    </a>
  );
}
