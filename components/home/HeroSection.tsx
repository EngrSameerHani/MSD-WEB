import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="relative h-[88vh] min-h-[600px] max-h-[820px] flex items-center overflow-hidden bg-navy"
      aria-label="Hero — Legal Expertise. Human Understanding."
    >
      {/* ── Background image ── */}
      <Image
        src="/images/hero-london.png"
        alt="Big Ben and Houses of Parliament at dusk, London"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* ── Overlay: strong left-to-right gradient so text is readable
           but right side shows the building clearly (matches concept) ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/90 via-[#0B1F3F]/60 to-[#0B1F3F]/20" />

      {/* ── Bottom fade so service cards blend into navy ── */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#0B1F3F] to-transparent" />

      {/* ── Content ── */}
      <div className="relative z-10 container-msd w-full pb-24">
        <div className="max-w-[580px]">

          {/* Eyebrow */}
          <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-[#C9A24B] mb-5 font-sans">
            TRUST &bull; EXPERTISE &bull; SOLUTIONS
          </p>

          {/* H1 */}
          <h1 className="font-serif font-bold text-white leading-[1.1]">
            <span className="block text-[2.4rem] sm:text-[3rem] md:text-[3.4rem] lg:text-[3.8rem]">
              Legal Expertise.
            </span>
            <span className="block text-[2.4rem] sm:text-[3rem] md:text-[3.4rem] lg:text-[3.8rem]">
              Human Understanding.
            </span>
            <span className="block text-[2.4rem] sm:text-[3rem] md:text-[3.4rem] lg:text-[3.8rem] text-[#C9A24B]">
              A World of Possibilities.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-[13.5px] md:text-[15px] text-white/75 leading-relaxed max-w-[420px]">
            Providing trusted immigration and family law guidance through expertise,
            innovation, and a commitment to you.
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/book-a-consultation"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_4px_16px_rgba(201,162,75,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
            >
              Book a Consultation
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-sm text-white border border-white/50 hover:border-white hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Explore Our Services
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
