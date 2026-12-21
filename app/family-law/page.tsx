import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { familyLawCards } from "@/content/services";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Family Law",
  description:
    "Compassionate family law support for divorce, child arrangements, financial settlements and more. MSD Solicitors, London.",
  alternates: { canonical: `${siteConfig.url}/family-law` },
};

const cardImages: Record<string, string> = {
  "divorce-separation":     "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
  "financial-settlements":  "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80",
  "child-arrangements":     "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=600&q=80",
  "non-molestation-orders": "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80",
  "child-custody":          "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=600&q=80",
  "family-mediation":       "https://images.unsplash.com/photo-1573164574511-73c773193279?w=600&q=80",
};

export default function FamilyLawPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: "Family Law", item: `${siteConfig.url}/family-law` }] }) }} />

      {/* ── HERO ── */}
      <section className="relative h-[320px] md:h-[400px] flex items-end pb-10 overflow-hidden">
        <Image src="/images/hero-family-law.png" alt="Family Law — MSD Solicitors" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#0B1F3F]/50" />
        <div className="relative z-10 container-msd w-full pt-24">
          <Breadcrumbs items={[{ label: "Family Law" }]} />
          <h1 className="font-serif font-bold text-white text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight mt-3">Family Law</h1>
          <p className="text-white/75 text-[14px] md:text-base mt-2">Compassionate support for life&apos;s important decisions.</p>
          <div className="mt-4 h-[3px] w-12 bg-[#C9A24B] rounded-full" />
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-10 md:py-14 bg-white">
        <div className="container-msd max-w-2xl text-center">
          <p className="text-[#1F2937] text-[14.5px] md:text-base leading-relaxed">
            We understand that family matters can be challenging. Our experienced family law solicitors are here to provide clear advice and practical solutions, handling every case with the sensitivity and professionalism it deserves.
          </p>
        </div>
      </section>

      {/* ── 3×2 CARDS ── */}
      <section className="pb-14 md:pb-20 bg-white" aria-label="Family law services">
        <div className="container-msd">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {familyLawCards.map((card) => (
              <article key={card.slug} className="group bg-white rounded-xl border border-gray-100 overflow-hidden shadow-[0_2px_16px_rgba(11,31,63,0.08)] hover:shadow-[0_8px_32px_rgba(11,31,63,0.16)] hover:-translate-y-1 transition-all duration-300">
                <div className="relative h-[170px] overflow-hidden bg-[#0B1F3F]">
                  <Image src={cardImages[card.slug] ?? card.heroImage} alt={card.heroAlt} fill sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3F]/40 to-transparent" />
                </div>
                <div className="p-5">
                  <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.05rem] mb-1.5 leading-snug">{card.title}</h2>
                  <p className="text-[#6B7280] text-[12.5px] leading-relaxed mb-4">{card.shortDesc}</p>
                  <Link href={`/family-law/${card.slug}`} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#C9A24B] hover:text-[#B58F3C] transition-colors group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded" aria-label={`Learn more about ${card.title}`}>
                    Learn More <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND with parent+child image ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3F] to-[#102A56] py-12 md:py-16">
        <div className="container-msd">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Left */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-[#C9A24B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div>
                <p className="font-serif font-bold text-white text-[1.1rem] md:text-[1.3rem] leading-tight">Talk to our Family Law experts.</p>
                <p className="text-white/60 text-[13px] mt-0.5">Get professional and compassionate advice.</p>
              </div>
            </div>
            {/* Button */}
            <Link href="/book-a-consultation" className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_4px_16px_rgba(201,162,75,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]">
              Book a Consultation <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
