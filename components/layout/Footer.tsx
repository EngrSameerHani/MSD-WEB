import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { siteConfig } from "@/content/site";

const quickLinks = [
  { label: "About Us",             href: "/about" },
  { label: "Immigration",          href: "/immigration" },
  { label: "Family Law",           href: "/family-law" },
  { label: "Business",             href: "/business-immigration" },
  { label: "Contact",              href: "/contact" },
];

const socials = [
  { href: siteConfig.social.facebook,  icon: Facebook,  label: "Facebook" },
  { href: siteConfig.social.instagram, icon: Instagram, label: "Instagram" },
  { href: siteConfig.social.linkedin,  icon: Linkedin,  label: "LinkedIn" },
  { href: siteConfig.social.twitter,   icon: Twitter,   label: "X (Twitter)" },
];

const legalLinks = [
  { label: "Privacy Policy",   href: "/privacy-policy" },
  { label: "Cookie Policy",    href: "/cookie-policy" },
  { label: "Terms",            href: "/terms" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3F] text-white/70" role="contentinfo">

      {/* ── MAIN FOOTER ── */}
      <div className="container-msd py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* ── Col 1: Logo + tagline + social ── */}
          <div>
            {/* Logo */}
            <div className="mb-4">
              <Logo variant="light" height={42} />
            </div>

            <p className="text-[13px] text-white/55 leading-relaxed mb-6 max-w-[220px]">
              Trusted immigration and family law solicitors based in London.
            </p>

            {/* Social circles */}
            <div className="flex items-center gap-2.5">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`MSD Solicitors on ${label}`}
                  className="w-8 h-8 rounded-full border border-[#C9A24B]/40 flex items-center justify-center text-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0B1F3F] hover:border-[#C9A24B] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Col 2: Quick Links ── */}
          <div>
            <h3 className="text-white font-semibold text-[11px] uppercase tracking-[0.2em] mb-5 font-sans">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[13px] text-white/60 hover:text-[#C9A24B] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24B] rounded"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Col 3: Contact Us ── */}
          <div>
            <h3 className="text-white font-semibold text-[11px] uppercase tracking-[0.2em] mb-5 font-sans">
              Contact Us
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <Phone className="w-3.5 h-3.5 text-[#C9A24B] mt-0.5 shrink-0" aria-hidden="true" />
                {/* TODO: Replace with verified phone number */}
                <a href={siteConfig.contact.phoneHref} className="text-[13px] text-white/60 hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24B] rounded">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-3.5 h-3.5 text-[#C9A24B] mt-0.5 shrink-0" aria-hidden="true" />
                {/* TODO: Replace with verified email */}
                <a href={`mailto:${siteConfig.contact.email}`} className="text-[13px] text-white/60 hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24B] rounded break-all">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-3.5 h-3.5 text-[#C9A24B] mt-0.5 shrink-0" aria-hidden="true" />
                {/* TODO: Replace with verified address */}
                <span className="text-[13px] text-white/60 leading-relaxed">
                  {siteConfig.contact.address.street},<br />
                  {siteConfig.contact.address.city}, {siteConfig.contact.address.postcode}
                </span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div className="border-t border-white/10">
        <div className="container-msd py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11.5px] text-white/40 text-center sm:text-left">
            © {year} MSD Solicitors. All rights reserved.
            {/* TODO: Replace SRA number before launch */}
            <span className="hidden sm:inline"> · {siteConfig.sra.text}</span>
          </p>
          <div className="flex items-center gap-4">
            {legalLinks.map(({ label, href }) => (
              <Link key={href} href={href} className="text-[11.5px] text-white/40 hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A24B] rounded">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

    </footer>
  );
}
