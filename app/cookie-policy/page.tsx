import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "MSD Solicitors Cookie Policy — information about how we use cookies on our website.",
  alternates: { canonical: `${siteConfig.url}/cookie-policy` },
};

export default function CookiePolicyPage() {
  // TODO: Review and replace with compliant policy before launch
  return (
    <>
      <PageHero
        title="Cookie Policy"
        subtitle="How we use cookies on our website."
        image="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80"
        imageAlt="Scales of justice"
        breadcrumbs={[{ label: "Cookie Policy" }]}
      />
      <section className="py-16 md:py-24 bg-white">
        <div className="container-msd max-w-3xl">
          <div className="prose prose-slate max-w-none">
            <p className="text-xs text-muted-text italic mb-8 bg-amber-50 border border-amber-200 rounded-xl p-4">
              TODO: This is a placeholder cookie policy. It must be reviewed and completed before the website goes live.
            </p>

            <h2>1. What Are Cookies?</h2>
            <p>Cookies are small text files that are stored on your device when you visit a website. They help the website remember information about your visit.</p>

            <h2>2. How We Use Cookies</h2>
            <p>We use the following types of cookies:</p>
            <ul>
              <li><strong>Strictly necessary cookies:</strong> Required for the website to function. These cannot be disabled.</li>
              <li><strong>Preference cookies:</strong> Remember your choices (such as cookie consent preferences).</li>
              <li><strong>Analytics cookies:</strong> Help us understand how visitors interact with our website (TODO: specify analytics provider before launch).</li>
            </ul>

            <h2>3. Managing Cookies</h2>
            <p>You can control cookies through your browser settings. Note that disabling certain cookies may affect the functionality of this website.</p>

            <h2>4. Third-Party Cookies</h2>
            <p>TODO: List any third-party services that set cookies (analytics, maps, etc.) before launch.</p>

            <p className="text-muted-text text-sm">Last updated: [TODO: Insert date before launch]</p>
          </div>
        </div>
      </section>
    </>
  );
}
