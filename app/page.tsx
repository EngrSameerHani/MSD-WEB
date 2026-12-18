import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import EligibilityTool from "@/components/home/EligibilityTool";
import HowWeWorkSection from "@/components/home/HowWeWorkSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import ClosingCTASection from "@/components/home/ClosingCTASection";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} | Immigration & Family Law Solicitors London`,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD: LegalService + LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LegalService", "LocalBusiness"],
            name: siteConfig.name,
            description: siteConfig.description,
            url: siteConfig.url,
            telephone: siteConfig.contact.phone,
            email: siteConfig.contact.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: siteConfig.contact.address.street,
              addressLocality: siteConfig.contact.address.city,
              postalCode: siteConfig.contact.address.postcode,
              addressCountry: "GB",
            },
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "09:00",
              closes: "18:00",
            },
            areaServed: { "@type": "Country", name: "United Kingdom" },
            knowsAbout: [
              "Immigration Law",
              "Family Law",
              "Business Immigration",
              "Visa Applications",
              "British Citizenship",
            ],
            sameAs: [
              siteConfig.social.facebook,
              siteConfig.social.instagram,
              siteConfig.social.linkedin,
              siteConfig.social.twitter,
            ],
          }),
        }}
      />

      <HeroSection />
      <ServicesSection />
      <EligibilityTool />
      <HowWeWorkSection />
      <WhyChooseSection />
      <ClosingCTASection />
    </>
  );
}
