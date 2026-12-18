import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/content/site";

export default function ClosingCTASection() {
  const waHref = `https://wa.me/${siteConfig.contact.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation.`;

  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-[#0B1F3F]" aria-label="Ready to take the next step">
      {/* Faint skyline background */}
      <div className="absolute inset-0">
        <Image
          src="/images/cta-london-skyline.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-15"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#102A56]/90" />
      </div>

      <div className="relative z-10 container-msd text-center">
        <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-4 font-sans">
          TAKE THE NEXT STEP
        </p>
        <h2 className="font-serif font-bold text-white text-[1.75rem] md:text-[2.6rem] leading-tight mb-3 max-w-xl mx-auto">
          Ready to Take the Next Step?
        </h2>
        <div className="h-[3px] w-10 bg-[#C9A24B] rounded-full mx-auto mb-5" />
        <p className="text-white/60 text-[13.5px] md:text-[15px] leading-relaxed mb-9 max-w-sm mx-auto">
          Book a consultation with our expert solicitors today and get the guidance you deserve.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/book-a-consultation"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_4px_20px_rgba(201,162,75,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3F]"
          >
            Book a Consultation
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-[#25D366] border-2 border-[#25D366]/60 hover:border-[#25D366] hover:bg-[#25D366]/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3F]"
            aria-label="Message us on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
