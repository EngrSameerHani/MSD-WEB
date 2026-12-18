import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  breadcrumbs?: BreadcrumbItem[];
}

export default function PageHero({ title, subtitle, image, imageAlt, breadcrumbs }: PageHeroProps) {
  return (
    <section
      className="relative h-[320px] md:h-[400px] flex items-end pb-10 overflow-hidden"
      aria-label={`${title} hero`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Navy gradient — strong left so text readable, fades right to show image */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#0B1F3F]/50" />

      <div className="relative z-10 container-msd w-full pt-24">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs items={breadcrumbs} className="mb-3" />
        )}
        <h1 className="font-serif font-bold text-white text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/75 text-[14px] md:text-base mt-2 max-w-lg">
            {subtitle}
          </p>
        )}
        <div className="mt-4 h-[3px] w-12 bg-[#C9A24B] rounded-full" />
      </div>
    </section>
  );
}
