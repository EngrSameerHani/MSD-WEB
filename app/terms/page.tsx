import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "MSD Solicitors Terms & Conditions — the terms governing use of our website and services.",
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  // TODO: Review and replace with legally reviewed terms before launch
  return (
    <>
      <PageHero
        title="Terms & Conditions"
        subtitle="Terms governing use of our website."
        image="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80"
        imageAlt="Scales of justice"
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container-msd max-w-3xl">
          <div className="prose prose-slate max-w-none">
            <p className="text-xs text-muted-text italic mb-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
              TODO: This is a placeholder. The terms and conditions must be reviewed and completed by a legal practitioner before the website goes live.
            </p>

            <h2>1. Use of This Website</h2>
            <p>By accessing and using this website, you agree to be bound by these terms and conditions. If you do not agree, please do not use this website.</p>

            <h2>2. Information on This Website</h2>
            <p>The content on this website is provided for general information purposes only. It does not constitute legal advice and should not be relied upon as such. Please contact us to obtain advice specific to your circumstances.</p>

            <h2>3. Intellectual Property</h2>
            <p>All content on this website, including text, images, logos and design, is owned by or licensed to MSD Solicitors and is protected by intellectual property laws. You may not reproduce any content without our express written permission.</p>

            <h2>4. Limitation of Liability</h2>
            <p>TODO: Legal team to draft appropriate limitation of liability clause.</p>

            <h2>5. Links to Other Websites</h2>
            <p>This website may contain links to third-party websites. We are not responsible for the content or practices of those sites.</p>

            <h2>6. Governing Law</h2>
            <p>These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.</p>

            <p className="text-muted-text text-sm">Last updated: [TODO: Insert date before launch]</p>
          </div>
        </div>
      </section>
    </>
  );
}
