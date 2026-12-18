import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { servicePages } from "@/content/services";
import { siteConfig } from "@/content/site";
import { CheckCircle } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicePages
    .filter((p) => p.category === "immigration")
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages.find((p) => p.slug === slug && p.category === "immigration");
  if (!page) return {};
  return {
    title: page.title,
    description: page.overview.slice(0, 155),
    alternates: { canonical: `${siteConfig.url}/immigration/${slug}` },
  };
}

export default async function ImmigrationServicePage({ params }: Props) {
  const { slug } = await params;
  const page = servicePages.find((p) => p.slug === slug && p.category === "immigration");
  if (!page) notFound();

  return (
    <>
      {/* JSON-LD: BreadcrumbList + FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
                { "@type": "ListItem", position: 2, name: "Immigration", item: `${siteConfig.url}/immigration` },
                { "@type": "ListItem", position: 3, name: page.title, item: `${siteConfig.url}/immigration/${slug}` },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: page.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            },
          ]),
        }}
      />

      <PageHero
        title={page.title}
        subtitle={page.subtitle}
        image={page.heroImage}
        imageAlt={page.heroAlt}
        breadcrumbs={[{ label: "Immigration", href: "/immigration" }, { label: page.title }]}
      />

      {/* Overview */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-msd max-w-3xl">
          <SectionHeading eyebrow="OVERVIEW" title={page.title} align="left" />
          <p className="mt-7 text-body-text leading-relaxed text-base md:text-lg">{page.overview}</p>
        </div>
      </section>

      {/* Who it's for + How we help */}
      <section className="py-14 md:py-20 bg-ivory">
        <div className="container-msd">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Who it's for */}
            <div className="bg-white rounded-2xl p-8 shadow-card">
              <h2 className="font-serif font-bold text-navy text-xl mb-6">Who Is This For?</h2>
              <ul className="space-y-3">
                {page.whoFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-body-text">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* How we help */}
            <div className="bg-white rounded-2xl p-8 shadow-card">
              <h2 className="font-serif font-bold text-navy text-xl mb-6">How We Can Help</h2>
              <ul className="space-y-3">
                {page.howWeHelp.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-body-text">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process steps */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container-msd">
          <SectionHeading eyebrow="OUR PROCESS" title="How We Work" align="center" />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {page.steps.map((step, index) => (
              <div key={step.title} className="text-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-light to-gold flex items-center justify-center mx-auto mb-4 shadow-gold">
                  <span className="font-serif font-bold text-navy text-lg">{index + 1}</span>
                </div>
                <h3 className="font-serif font-bold text-navy mb-2">{step.title}</h3>
                <p className="text-sm text-muted-text leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 md:py-20 bg-ivory">
        <div className="container-msd max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" align="center" />
          <div className="mt-10">
            <FAQAccordion faqs={page.faqs} />
          </div>
          <p className="mt-6 text-xs text-muted-text text-center italic">
            {/* TODO: Legal team to verify all FAQ answers before launch */}
            Answers are for general guidance only and may change. Please consult a solicitor for advice specific to your circumstances.
          </p>
        </div>
      </section>

      <CTABand
        title={`Need Advice on ${page.title}?`}
        subtitle="Speak to one of our experienced immigration solicitors today."
        primaryLabel="Book a Consultation"
        primaryHref="/book-a-consultation"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
