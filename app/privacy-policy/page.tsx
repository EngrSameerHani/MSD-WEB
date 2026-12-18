import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "MSD Solicitors Privacy Policy — how we collect, use and protect your personal data.",
  alternates: { canonical: `${siteConfig.url}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  // TODO: Have the legal/compliance team review and replace this policy before launch
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="How we handle your personal data."
        image="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80"
        imageAlt="Scales of justice"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container-msd max-w-3xl">
          <div className="prose prose-slate max-w-none">
            <p className="text-xs text-muted-text italic mb-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
              TODO: This is a placeholder privacy policy. It must be reviewed and replaced by a qualified legal practitioner before the website goes live. MSD Solicitors must ensure this policy complies with the UK GDPR and the Data Protection Act 2018.
            </p>

            <h2>1. Who We Are</h2>
            <p>MSD Solicitors (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is a law firm regulated by the Solicitors Regulation Authority. We are the data controller for the personal data we collect through this website.</p>
            <p><strong>Contact:</strong> {siteConfig.contact.address.full} | {siteConfig.contact.email} | {siteConfig.contact.phone}</p>

            <h2>2. What Data We Collect</h2>
            <p>We may collect the following personal data when you use our website or contact us:</p>
            <ul>
              <li>Name, email address, phone number</li>
              <li>Details of your legal matter as provided in contact forms</li>
              <li>Technical data (IP address, browser type, pages visited) via analytics tools</li>
              <li>Cookie data as described in our Cookie Policy</li>
            </ul>

            <h2>3. How We Use Your Data</h2>
            <p>We use your personal data to:</p>
            <ul>
              <li>Respond to your enquiries and provide legal services</li>
              <li>Manage and administer our legal services</li>
              <li>Comply with our legal and regulatory obligations</li>
              <li>Improve our website and services</li>
            </ul>

            <h2>4. Legal Basis for Processing</h2>
            <p>We process your data on the following legal bases: performance of a contract (or steps taken at your request prior to entering a contract), our legitimate interests, compliance with a legal obligation, or your consent where applicable.</p>

            <h2>5. How Long We Keep Your Data</h2>
            <p>TODO: Legal team to specify retention periods in accordance with regulatory requirements and the SRA Code of Conduct.</p>

            <h2>6. Your Rights</h2>
            <p>Under UK GDPR, you have the right to: access your data, rectify inaccurate data, erasure in certain circumstances, restrict processing, data portability, and to object to processing. To exercise these rights, contact us at {siteConfig.contact.email}.</p>

            <h2>7. Contact and Complaints</h2>
            <p>If you have concerns about how we handle your data, please contact us in the first instance. You also have the right to lodge a complaint with the Information Commissioner&apos;s Office (ICO) at <a href="https://ico.org.uk">ico.org.uk</a>.</p>

            <p className="text-muted-text text-sm">Last updated: [TODO: Insert date before launch]</p>
          </div>
        </div>
      </section>
    </>
  );
}
