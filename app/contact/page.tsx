import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with MSD Solicitors. Contact our immigration and family law team by phone, email or our online form.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.url}/contact` }] }) }} />

      {/* ── HERO ── */}
      <section className="relative h-[320px] md:h-[380px] flex items-end pb-10 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1600&q=80"
          alt="London at dusk — Contact MSD Solicitors"
          fill priority sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3F]/95 via-[#0B1F3F]/80 to-[#0B1F3F]/50" />
        <div className="relative z-10 container-msd w-full pt-24">
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <h1 className="font-serif font-bold text-white text-[2rem] md:text-[2.8rem] lg:text-[3.2rem] leading-tight mt-3">Contact Us</h1>
          <p className="text-white/75 text-[14px] md:text-base mt-2">Get in touch with our team.</p>
          <div className="mt-4 h-[3px] w-12 bg-[#C9A24B] rounded-full" />
        </div>
      </section>

      {/* ── MAIN — two columns ── */}
      <section className="py-14 md:py-20 bg-white" aria-label="Contact information and form">
        <div className="container-msd">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* ── LEFT: Our Office ── */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">OUR OFFICE</p>
              <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.5rem] md:text-[1.9rem] leading-tight mb-3">Our Office</h2>
              <div className="h-[3px] w-10 bg-[#C9A24B] rounded-full mb-8" />

              <ul className="space-y-5 mb-8">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    content: (
                      /* TODO: Replace with verified address before launch */
                      <span className="text-[#1F2937] text-[13.5px] leading-relaxed">
                        {siteConfig.contact.address.street},<br />
                        {siteConfig.contact.address.city}, {siteConfig.contact.address.postcode}
                      </span>
                    ),
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    content: (
                      /* TODO: Replace with verified phone number before launch */
                      <a href={siteConfig.contact.phoneHref} className="text-[#1F2937] text-[13.5px] hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                        {siteConfig.contact.phone}
                      </a>
                    ),
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    content: (
                      /* TODO: Replace with verified email before launch */
                      <a href={`mailto:${siteConfig.contact.email}`} className="text-[#1F2937] text-[13.5px] hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                        {siteConfig.contact.email}
                      </a>
                    ),
                  },
                  {
                    icon: Clock,
                    label: "Opening Hours",
                    content: (
                      <span className="text-[#1F2937] text-[13.5px]">{siteConfig.contact.hours}</span>
                    ),
                  },
                ].map(({ icon: Icon, label, content }) => (
                  <li key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#C9A24B]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5 text-[#C9A24B]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-widest text-[#6B7280] mb-0.5">{label}</p>
                      {content}
                    </div>
                  </li>
                ))}
              </ul>

              {/* ── MAP ── */}
              <div className="rounded-xl overflow-hidden border border-gray-100 shadow-[0_2px_16px_rgba(11,31,63,0.08)]" style={{ height: 260 }}>
                {/* TODO: Replace src with actual Google Maps embed for verified address */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.542960939498!2d-0.12775848422952953!3d51.50735!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604ce3941eb1f%3A0x1a5342fdf089c627!2sWestminster%2C%20London!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="MSD Solicitors office location"
                  aria-label="Map showing MSD Solicitors office location in London"
                />
              </div>
            </div>

            {/* ── RIGHT: Send a Message ── */}
            <div>
              <p className="text-[10px] font-semibold tracking-[0.28em] uppercase text-[#C9A24B] mb-3 font-sans">GET IN TOUCH</p>
              <h2 className="font-serif font-bold text-[#0B1F3F] text-[1.5rem] md:text-[1.9rem] leading-tight mb-3">Send Us a Message</h2>
              <div className="h-[3px] w-10 bg-[#C9A24B] rounded-full mb-8" />
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
