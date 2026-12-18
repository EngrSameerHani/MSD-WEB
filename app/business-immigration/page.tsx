import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Users, Lightbulb, Globe, MessageSquare } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { businessImmigrationCards } from "@/content/services";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Business Immigration",
  description:
    "Expert business immigration advice for UK employers — sponsor licences, skilled worker visas, and more. MSD Solicitors.",
  alternates: { canonical: `${siteConfig.url}/business-immigration` },
};

const cardIcons: Record<string, React.ElementType> = {
  "sponsor-licence":             Building2,
  "skilled-worker-visa":         Users,
  "innovator-founder-visa":      Lightbulb,
  "global-business-mobility":    Globe,
  "business-immigration-advice": MessageSquare,
};

const cardImages: Record<string, string> = {
  "sponsor-licence":             "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  "skilled-worker-visa":         "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
  "innovator-founder-visa":      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80",
  "global-business-mobility":    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  "business-immigration-advice": "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
};

export default function BusinessImmigrationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: "Business Immigration", item: `${siteConfig.url}/business-immigration` }] }) }} />

      {/* ── HERO ── */}
      <section className="relative h-[320px] md:h-[400px] flex items-end pb-10 overflow-hidden">
        <Image src="/images/hero-business.png" alt="Business Immigration — MSD Solicitors" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#0B1F3F]/50" />
        <div className="relative z-10 container-msd w-full pt-24">
          <Breadcrumbs items={[{ label: "Business Immigration" }]} />
          <h1 className="font-serif font-bold text-white text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight mt-3">Business Immigration</h1>
          <p className="text-white/75 text-[14px] md:text-base mt-2">Supporting businesses with skilled talent.</p>
          <div className="mt-4 h-[3px] w-12 bg-[#C9A24B] rounded-full" />
        </div>
      </section>

      {/* ── INTRO ── */}
      <section className="py-10 md:py-14 bg-white">
        <div className="container-msd max-w-2xl text-center">
          <p className="text-[#1F2937] text-[14.5px] md:text-base leading-relaxed">
            We help employers and skilled professionals navigate the UK business immigration system efficiently and with confidence. From obtaining a sponsor licence to supporting individual visa applications, MSD Solicitors provides expert guidance your business needs to grow.
          </p>
        </div>
      </section>

      {/* ── CARDS — 2 rows: 3+2 matching concept ── */}
      <section className="pb-14 md:pb-20 bg-white" aria-label="Business immigration services">
        <div className="container-msd">
          {/* Row 1 — 3 cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {businessImmigrationCards.slice(0, 3).map((card) => {
              const Icon = cardIcons[card.slug] ?? Building2;
              return (
                <article key={card.slug} className="group bg-white rounded-xl border border-gray-100 overflow-hidden shadow-[0_2px_16px_rgba(11,31,63,0.08)] hover:shadow-[0_8px_32px_rgba(11,31,63,0.16)] hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-[160px] overflow-hidden bg-[#0B1F3F]">
                    <Image src={cardImages[card.slug] ?? card.heroImage} alt={card.heroAlt} fill sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3F]/50 to-transparent" />
                    {/* Icon badge */}
                    <div className="absolute bottom-3 left-3 w-9 h-9 rounded-lg bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#0B1F3F]" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.05rem] mb-1.5 leading-snug">{card.title}</h2>
                    <p className="text-[#6B7280] text-[12.5px] leading-relaxed mb-4">{card.shortDesc}</p>
                    <Link href={`/business-immigration/${card.slug}`} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#C9A24B] hover:text-[#B58F3C] transition-colors group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                      Learn More <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          {/* Row 2 — 2 cards, centred */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:max-w-[66.67%]">
            {businessImmigrationCards.slice(3).map((card) => {
              const Icon = cardIcons[card.slug] ?? Building2;
              return (
                <article key={card.slug} className="group bg-white rounded-xl border border-gray-100 overflow-hidden shadow-[0_2px_16px_rgba(11,31,63,0.08)] hover:shadow-[0_8px_32px_rgba(11,31,63,0.16)] hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-[160px] overflow-hidden bg-[#0B1F3F]">
                    <Image src={cardImages[card.slug] ?? card.heroImage} alt={card.heroAlt} fill sizes="(max-width:640px) 100vw,50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3F]/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 w-9 h-9 rounded-lg bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#0B1F3F]" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-5">
                    <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.05rem] mb-1.5 leading-snug">{card.title}</h2>
                    <p className="text-[#6B7280] text-[12.5px] leading-relaxed mb-4">{card.shortDesc}</p>
                    <Link href={`/business-immigration/${card.slug}`} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#C9A24B] hover:text-[#B58F3C] transition-colors group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                      Learn More <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BAND with city skyline ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3F] to-[#102A56] py-12 md:py-16">
        {/* faint background skyline */}
        <div className="absolute inset-0 opacity-10">
          <Image src="/images/hero-business.png" alt="" fill sizes="100vw" className="object-cover object-bottom" aria-hidden="true" />
        </div>
        <div className="relative z-10 container-msd">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6 text-[#C9A24B]" aria-hidden="true" />
              </div>
              <div>
                <p className="font-serif font-bold text-white text-[1.1rem] md:text-[1.3rem] leading-tight">Grow your business in the UK.</p>
                <p className="text-white/60 text-[13px] mt-0.5">Get expert immigration support for your organisation.</p>
              </div>
            </div>
            <Link href="/book-a-consultation" className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_4px_16px_rgba(201,162,75,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]">
              Book a Consultation <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
