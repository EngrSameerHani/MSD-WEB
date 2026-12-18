"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Scale, Users, Building2 } from "lucide-react";
import { useState } from "react";

const services = [
  {
    title: "Immigration Law",
    description: "Expert advice for all your immigration needs. From visitor visas to British citizenship, we guide you every step of the way.",
    href: "/immigration",
    image: "/images/card-immigration.png",
    imageAlt: "UK passport — Immigration Law",
    icon: Scale,
  },
  {
    title: "Family Law",
    description: "Compassionate support for life's important decisions. We handle divorce, child arrangements and family matters with care.",
    href: "/family-law",
    image: "/images/card-family-law.png",
    imageAlt: "Family silhouette — Family Law",
    icon: Users,
  },
  {
    title: "Business Immigration",
    description: "Supporting businesses with skilled talent. We help UK employers navigate sponsor licences and work visas efficiently.",
    href: "/business-immigration",
    image: "/images/card-business-immigration.png",
    imageAlt: "Glass office towers — Business Immigration",
    icon: Building2,
  },
];

function CardImage({ src, alt }: { src: string; alt: string }) {
  const [err, setErr] = useState(false);
  return (
    <div className="relative h-[160px] w-full overflow-hidden bg-[#0B1F3F]">
      {!err && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setErr(true)}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3F]/50 to-transparent" />
    </div>
  );
}

export default function ServicesSection() {
  return (
    /*
     * -mt-16 pulls cards up to overlap the hero bottom
     * bg-[#0B1F3F] on the section so the navy "shelf" behind the cards
     * matches the concept board exactly
     */
    <section
      id="services"
      className="relative z-10 bg-[#0B1F3F] pb-10"
      aria-label="Our services"
    >
      <div className="container-msd">
        {/* Cards row — pulled up into hero with negative top margin */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 -mt-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group bg-white rounded-xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.35)] hover:-translate-y-1 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative">
                  <CardImage src={service.image} alt={service.imageAlt} />
                  {/* Gold icon badge */}
                  <div className="absolute bottom-3 left-3 w-9 h-9 rounded-lg bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center shadow-md">
                    <Icon className="w-4 h-4 text-[#0B1F3F]" aria-hidden="true" />
                  </div>
                </div>

                {/* Text */}
                <div className="p-4">
                  <h3 className="font-serif font-bold text-[1rem] text-[#0B1F3F] mb-1.5 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-[#6B7280] text-[12.5px] leading-relaxed mb-3">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#C9A24B] hover:text-[#B58F3C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    Learn More
                    <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
