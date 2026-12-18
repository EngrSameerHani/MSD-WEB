import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, Shield, Award, Heart, Lightbulb } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "MSD Solicitors — a leading London law firm specialising in immigration and family law. Expert, client-focused legal advice with integrity.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

const values = [
  { icon: Shield,    title: "Integrity",    description: "We act with honesty and transparency in everything we do, keeping your best interests at heart." },
  { icon: Award,     title: "Excellence",   description: "We hold ourselves to the highest professional standards, delivering quality legal advice." },
  { icon: Heart,     title: "Compassion",   description: "We understand legal matters can be stressful and approach every case with empathy and care." },
  { icon: Lightbulb, title: "Innovation",   description: "We embrace modern approaches to deliver efficient, effective legal solutions for our clients." },
];

const strengths = [
  "Expert Legal Professionals",
  "Client-Focused Approach",
  "Transparent Communication",
  "Commitment to Excellence",
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: "About Us", item: `${siteConfig.url}/about` }] }) }} />

      {/* ── HERO ── */}
      <section className="relative h-[320px] md:h-[400px] flex items-end pb-10 overflow-hidden">
        <Image src="/images/about-team.png" alt="MSD Solicitors team" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#0B1F3F]/50" />
        <div className="relative z-10 container-msd w-full pt-24">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <h1 className="font-serif font-bold text-white text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight mt-3">About Us</h1>
          <p className="text-white/75 text-[14px] md:text-base mt-2">Your trusted legal partner.</p>
          <div className="mt-4 h-[3px] w-12 bg-[#C9A24B] rounded-full" />
        </div>
      </section>

      {/* ── OUR FIRM — two column: image left, text right ── */}
      <section className="py-14 md:py-20 bg-white" aria-label="Our firm">
        <div className="container-msd">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Image */}
            <div className="relative h-[340px] md:h-[420px] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(11,31,63,0.14)]">
              <Image
                src="/images/about-team.png"
                alt="MSD Solicitors solicitors in a professional meeting"
                fill
                sizes="(max-width:1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Text */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">OUR FIRM</p>
              <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.75rem] md:text-[2.2rem] leading-tight">
                Our Firm
              </h2>
              <div className="mt-3 h-[3px] w-10 bg-[#C9A24B] rounded-full mb-6" />
              {/* TODO: Replace with verified firm description before launch */}
              <p className="text-[#1F2937] text-[14.5px] leading-relaxed mb-4">
                MSD Solicitors is a leading law firm committed to providing expert immigration and family law advice with integrity, professionalism and care. Based in London, we serve clients across the United Kingdom and internationally.
              </p>
              <p className="text-[#6B7280] text-[14px] leading-relaxed mb-7">
                Our team of experienced solicitors combines deep legal knowledge with a genuinely client-focused approach — we listen carefully to your circumstances and provide clear, practical advice tailored specifically to you.
              </p>

              {/* Gold-tick strengths */}
              <ul className="space-y-3">
                {strengths.map((s) => (
                  <li key={s} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#C9A24B]/15 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-[#C9A24B]" aria-hidden="true" />
                    </div>
                    <span className="text-[#1F2937] text-[13.5px] font-medium">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR VALUES — 4 cards ── */}
      <section className="py-12 md:py-16 bg-[#FAF7F0]" aria-label="Our values">
        <div className="container-msd">
          {/* Heading */}
          <div className="text-center mb-10">
            <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">OUR VALUES</p>
            <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.75rem] md:text-[2.2rem] leading-tight">Our Values</h2>
            <div className="mt-3 h-[3px] w-10 bg-[#C9A24B] rounded-full mx-auto" />
          </div>

          {/* 4 value cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white rounded-xl p-6 text-center shadow-[0_2px_16px_rgba(11,31,63,0.08)] hover:shadow-[0_8px_32px_rgba(11,31,63,0.14)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-14 h-14 rounded-2xl bg-[#C9A24B]/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-7 h-7 text-[#C9A24B]" aria-hidden="true" />
                </div>
                <h3 className="font-serif font-bold text-[#0B1F3F] text-[1.05rem] mb-2">{title}</h3>
                <p className="text-[#6B7280] text-[12.5px] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ── */}
      <section className="bg-gradient-to-br from-[#0B1F3F] to-[#102A56] py-12 md:py-16">
        <div className="container-msd">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-serif font-bold text-white text-[1.1rem] md:text-[1.3rem] leading-tight">Work with a trusted legal partner.</p>
              <p className="text-white/60 text-[13px] mt-1">Get expert advice from a team that genuinely cares.</p>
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
