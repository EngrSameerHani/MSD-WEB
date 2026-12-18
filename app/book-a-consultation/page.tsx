import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConsultationForm from "@/components/forms/ConsultationForm";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a consultation with our expert immigration and family law solicitors. Flexible appointments, personalised advice.",
  alternates: { canonical: `${siteConfig.url}/book-a-consultation` },
};

const benefits = [
  "Expert Legal Advice",
  "Personalised Support",
  "Flexible Appointments",
  "Trusted by Clients",
];

export default function BookConsultationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: "Book a Consultation", item: `${siteConfig.url}/book-a-consultation` }] }) }} />

      {/* ── HERO ── */}
      <section className="relative h-[320px] md:h-[380px] flex items-end pb-10 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=1600&q=80"
          alt="Westminster skyline — Book a Consultation"
          fill priority sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#0B1F3F]/50" />
        <div className="relative z-10 container-msd w-full pt-24">
          <Breadcrumbs items={[{ label: "Book a Consultation" }]} />
          <h1 className="font-serif font-bold text-white text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight mt-3">Book a Consultation</h1>
          <p className="text-white/75 text-[14px] md:text-base mt-2">Take the first step towards expert legal advice.</p>
          <div className="mt-4 h-[3px] w-12 bg-[#C9A24B] rounded-full" />
        </div>
      </section>

      {/* ── MAIN — two columns ── */}
      <section className="py-14 md:py-20 bg-white" aria-label="Book a consultation">
        <div className="container-msd">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* ── LEFT: Consultation Form card ── */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_24px_rgba(11,31,63,0.1)] p-7 md:p-9">
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">BOOK NOW</p>
              <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.5rem] md:text-[1.75rem] leading-tight mb-3">Consultation Form</h2>
              <div className="h-[3px] w-10 bg-[#C9A24B] rounded-full mb-7" />
              <ConsultationForm />
            </div>

            {/* ── RIGHT: Why Book With Us + skyline image ── */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">WHY CHOOSE US</p>
              <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.5rem] md:text-[1.75rem] leading-tight mb-3">Why Book With Us?</h2>
              <div className="h-[3px] w-10 bg-[#C9A24B] rounded-full mb-7" />

              {/* Gold-tick benefits */}
              <ul className="space-y-4 mb-8">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-4 h-4 text-[#C9A24B]" aria-hidden="true" />
                    </div>
                    <span className="text-[#1F2937] text-[13.5px] font-medium">{b}</span>
                  </li>
                ))}
              </ul>

              {/* Westminster skyline image */}
              <div className="relative h-[200px] rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(11,31,63,0.14)]">
                <Image
                  src="https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=800&q=80"
                  alt="Westminster Bridge and Houses of Parliament"
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3F]/60 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="font-serif font-bold text-white text-base leading-snug">
                    Expert Legal Advice in London
                  </p>
                  <p className="text-white/65 text-[12px] mt-0.5">Immigration &amp; Family Law Specialists</p>
                </div>
              </div>

              {/* Contact nudge */}
              <div className="mt-6 bg-[#FAF7F0] rounded-xl p-5 border border-[#C9A24B]/20">
                <p className="text-[13px] text-[#1F2937] leading-relaxed">
                  Prefer to speak with us directly? Call{" "}
                  <a href={siteConfig.contact.phoneHref} className="text-[#C9A24B] font-semibold hover:text-[#B58F3C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                    {siteConfig.contact.phone}
                  </a>{" "}
                  or email{" "}
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-[#C9A24B] font-semibold hover:text-[#B58F3C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p className="text-[12px] text-[#6B7280] mt-1">{siteConfig.contact.hours}</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
