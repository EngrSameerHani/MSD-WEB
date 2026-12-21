import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import CareersForm from "@/components/forms/CareersForm";
import { siteConfig } from "@/content/site";
import { Award, Heart, Lightbulb, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the MSD Solicitors team. View current vacancies and submit your CV enquiry.",
  alternates: { canonical: `${siteConfig.url}/careers` },
};

const values = [
  { icon: Award,     title: "Professional Growth",   description: "We invest in our team's development and support continuous learning." },
  { icon: Heart,     title: "Supportive Culture",    description: "A collaborative environment where everyone's contribution is valued." },
  { icon: Lightbulb, title: "Innovative Thinking", description: "We encourage fresh ideas and modern approaches to legal practice." },
  { icon: Users, title: "Client Focus", description: "Every team member plays a role in delivering outstanding client service." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Careers at MSD Solicitors"
        subtitle="Join a team that values expertise, integrity and people."
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80"
        imageAlt="Professional office team"
        breadcrumbs={[{ label: "Careers" }]}
      />

      {/* Intro */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container-msd max-w-3xl">
          <SectionHeading eyebrow="JOIN US" title="Work With Us" align="center" />
          <p className="mt-7 text-body-text leading-relaxed text-center">
            At MSD Solicitors, we believe that exceptional client service starts with an exceptional
            team. We are always looking for talented, passionate legal professionals who share our
            values of integrity, excellence and compassion.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-14 bg-ivory">
        <div className="container-msd">
          <SectionHeading eyebrow="OUR CULTURE" title="Why Work Here?" align="center" />
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white rounded-2xl p-6 text-center shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-gold" aria-hidden="true" />
                </div>
                <h3 className="font-serif font-bold text-navy mb-2">{title}</h3>
                <p className="text-muted-text text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-14 bg-white">
        <div className="container-msd max-w-3xl">
          <SectionHeading eyebrow="OPEN ROLES" title="Current Vacancies" align="center" />
          {/* TODO: Replace with actual job listings when available */}
          <div className="mt-10 bg-ivory rounded-2xl p-10 text-center border border-dashed border-gray-200">
            <p className="font-serif text-navy text-lg font-medium mb-2">No current vacancies</p>
            <p className="text-muted-text text-sm leading-relaxed">
              We don&apos;t have any open positions right now, but we&apos;re always keen to hear
              from talented professionals. Send us your CV using the form below.
            </p>
          </div>
        </div>
      </section>

      {/* CV form */}
      <section className="py-14 bg-ivory">
        <div className="container-msd max-w-2xl">
          <SectionHeading eyebrow="GET IN TOUCH" title="Send Us Your CV" align="center" />
          <p className="mt-4 text-muted-text text-sm text-center leading-relaxed mb-10">
            Interested in joining the team? We&apos;d love to hear from you.
          </p>
          <div className="bg-white rounded-2xl p-8 shadow-card">
            <CareersForm />
          </div>
        </div>
      </section>

      <CTABand
        title="Interested in Working With Us?"
        subtitle="Get in touch and let us know how you could contribute to the MSD Solicitors team."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
