import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { immigrationCards } from "@/content/services";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Personal Immigration",
  description:
    "Expert guidance for all areas of UK immigration law. From visitor visas to British citizenship, MSD Solicitors is here to help.",
  alternates: { canonical: `${siteConfig.url}/immigration` },
};

// Individual card images — Unsplash URLs used until local images are available
const cardImages: Record<string, string> = {
  "visit-visa":                 "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80",
  "spouse-partner-visa":        "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=600&q=80",
  "family-visa":                "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=600&q=80",
  "student-visa":               "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
  "indefinite-leave-to-remain": "https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=600&q=80",
  "british-citizenship":        "https://images.unsplash.com/photo-1529688499090-c5b7b2b93c46?w=600&q=80",
};

export default function ImmigrationPage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home",        item: siteConfig.url },
              { "@type": "ListItem", position: 2, name: "Immigration", item: `${siteConfig.url}/immigration` },
            ],
          }),
        }}
      />

      {/* ══════════════════════════════════════════════
          HERO BANNER
      ══════════════════════════════════════════════ */}
      <section className="relative h-[320px] md:h-[400px] flex items-end pb-10 overflow-hidden" aria-label="Personal Immigration hero">
        {/* Background image */}
        <Image
          src="/images/hero-immigration.png"
          alt="London skyline — Personal Immigration"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Navy overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#0B1F3F]/50" />

        {/* Content */}
        <div className="relative z-10 container-msd w-full pt-24">
          <Breadcrumbs items={[{ label: "Immigration" }]} />
          <h1 className="font-serif font-bold text-white text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight mt-3">
            Personal Immigration
          </h1>
          <p className="text-white/75 text-[14px] md:text-base mt-2">
            Expert guidance for your immigration journey.
          </p>
          <div className="mt-4 h-[3px] w-12 bg-[#C9A24B] rounded-full" />
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          INTRO TEXT — centred, matches concept
      ══════════════════════════════════════════════ */}
      <section className="py-10 md:py-14 bg-white" aria-label="Introduction">
        <div className="container-msd max-w-2xl text-center">
          <p className="text-[#1F2937] text-[14.5px] md:text-base leading-relaxed">
            At MSD Solicitors, we provide clear, practical advice on all areas of immigration law, helping you
            achieve your goals in the UK with confidence.
          </p>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          SERVICE CARDS — 3×2 grid
      ══════════════════════════════════════════════ */}
      <section className="pb-14 md:pb-20 bg-white" aria-label="Immigration services">
        <div className="container-msd">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {immigrationCards.map((card) => (
              <article
                key={card.slug}
                className="group bg-white rounded-xl border border-gray-100 overflow-hidden shadow-[0_2px_16px_rgba(11,31,63,0.08)] hover:shadow-[0_8px_32px_rgba(11,31,63,0.16)] hover:-translate-y-1 transition-all duration-300"
              >
                {/* Card image */}
                <div className="relative h-[170px] overflow-hidden bg-[#0B1F3F]">
                  <Image
                    src={cardImages[card.slug] ?? card.heroImage}
                    alt={card.heroAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3F]/40 to-transparent" />
                </div>

                {/* Card body */}
                <div className="p-5">
                  <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.05rem] mb-1.5 leading-snug">
                    {card.title}
                  </h2>
                  <p className="text-[#6B7280] text-[12.5px] leading-relaxed mb-4">
                    {card.shortDesc}
                  </p>
                  <Link
                    href={`/immigration/${card.slug}`}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#C9A24B] hover:text-[#B58F3C] transition-colors duration-150 group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded"
                    aria-label={`Learn more about ${card.title}`}
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          CTA BAND — matches concept exactly
      ══════════════════════════════════════════════ */}
      <section className="bg-gradient-to-br from-[#0B1F3F] to-[#102A56] py-12 md:py-16" aria-label="Call to action">
        <div className="container-msd">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left text */}
            <div className="flex items-center gap-4">
              {/* Scales icon */}
              <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-[#C9A24B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v1m0 0l-3 7m3-7l3 7m-9 0h12M5 21h14M9 17v4m6-4v4M3 10l9-7 9 7" />
                </svg>
              </div>
              <div>
                <p className="font-serif font-bold text-white text-[1.1rem] md:text-[1.3rem] leading-tight">
                  Need immigration advice?
                </p>
                <p className="text-white/60 text-[13px] mt-0.5">
                  Speak to our experts today for personalised advice.
                </p>
              </div>
            </div>

            {/* CTA button */}
            <Link
              href="/book-a-consultation"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_4px_16px_rgba(201,162,75,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
