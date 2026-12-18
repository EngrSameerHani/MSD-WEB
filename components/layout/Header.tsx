"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Search, Phone, ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { navigation } from "@/content/navigation";
import { siteConfig } from "@/content/site";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled]                     = useState(false);
  const [mobileOpen, setMobileOpen]                 = useState(false);
  const [openDropdown, setOpenDropdown]             = useState<string | null>(null);
  const [openMobileAccordion, setOpenMobileAccordion] = useState<string | null>(null);
  const pathname  = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); setOpenDropdown(null); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[#0B1F3F] shadow-[0_2px_20px_rgba(0,0,0,0.3)]"
            : "bg-[#0B1F3F]"
        )}
        role="banner"
      >
        <div className="container-msd">
          <div className="flex items-center justify-between h-[64px]">

            {/* ── LOGO ── */}
            <Logo variant="light" height={40} />

            {/* ── DESKTOP NAV ── */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
              {navigation.map((item) =>
                item.children ? (
                  <div key={item.label} className="relative">
                    <button
                      className={cn(
                        "flex items-center gap-1 px-3 py-2 text-[13px] font-medium rounded transition-colors duration-150",
                        "text-white/85 hover:text-[#C9A24B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]",
                        isActive(item.href) && "text-[#C9A24B]"
                      )}
                      aria-expanded={openDropdown === item.label}
                      aria-haspopup="menu"
                      onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                      onKeyDown={(e) => { if (e.key === "Escape") setOpenDropdown(null); }}
                    >
                      {item.label}
                      <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", openDropdown === item.label && "rotate-180")} aria-hidden="true" />
                    </button>

                    {openDropdown === item.label && (
                      <div
                        role="menu"
                        className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-[0_8px_32px_rgba(11,31,63,0.18)] border border-gray-100 py-1.5 z-50"
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className={cn(
                              "block px-4 py-2.5 text-[13px] text-[#1F2937] hover:bg-[#FAF7F0] hover:text-[#0B1F3F] transition-colors duration-150 focus-visible:outline-none focus-visible:bg-[#FAF7F0]",
                              isActive(child.href) && "text-[#C9A24B] font-medium"
                            )}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      "px-3 py-2 text-[13px] font-medium rounded transition-colors duration-150",
                      "text-white/85 hover:text-[#C9A24B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]",
                      isActive(item.href) && "text-[#C9A24B]"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>

            {/* ── DESKTOP RIGHT ── */}
            <div className="hidden lg:flex items-center gap-2.5">
              <button aria-label="Search" className="p-1.5 text-white/70 hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded">
                <Search className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                href="/book-a-consultation"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[12.5px] font-semibold text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:from-[#C9A24B] hover:to-[#B58F3C] shadow-[0_2px_12px_rgba(201,162,75,0.4)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
              >
                Book a Consultation
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>

            {/* ── MOBILE RIGHT ── */}
            <div className="flex lg:hidden items-center gap-2">
              <a href={siteConfig.contact.phoneHref} aria-label={`Call ${siteConfig.contact.phone}`} className="p-2 text-white/70 hover:text-[#C9A24B] transition-colors">
                <Phone className="w-4.5 h-4.5" aria-hidden="true" />
              </a>
              <button
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 text-white/70 hover:text-[#C9A24B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] rounded"
              >
                {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── MOBILE MENU ── */}
      <div
        id="mobile-menu"
        className={cn("fixed inset-0 z-40 lg:hidden transition-all duration-300", mobileOpen ? "pointer-events-auto" : "pointer-events-none")}
        aria-hidden={!mobileOpen}
      >
        <div className={cn("absolute inset-0 bg-black/50 transition-opacity duration-300", mobileOpen ? "opacity-100" : "opacity-0")} onClick={() => setMobileOpen(false)} />

        <nav
          className={cn("absolute top-0 right-0 h-full w-[300px] max-w-full bg-[#0B1F3F] flex flex-col transition-transform duration-300", mobileOpen ? "translate-x-0" : "translate-x-full")}
          aria-label="Mobile navigation"
        >
          {/* Top */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
            <Logo variant="light" height={36} />
            <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-1.5 text-white/70 hover:text-white rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]">
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Nav links */}
          <div className="flex-1 overflow-y-auto py-3">
            {navigation.map((item) => (
              <div key={item.label}>
                {item.children ? (
                  <>
                    <button
                      className="flex items-center justify-between w-full px-5 py-3 text-[13px] font-medium text-white/85 hover:text-[#C9A24B] hover:bg-white/5 transition-colors"
                      onClick={() => setOpenMobileAccordion(openMobileAccordion === item.label ? null : item.label)}
                      aria-expanded={openMobileAccordion === item.label}
                    >
                      {item.label}
                      <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", openMobileAccordion === item.label && "rotate-180")} aria-hidden="true" />
                    </button>
                    {openMobileAccordion === item.label && (
                      <div className="bg-white/5 border-l-2 border-[#C9A24B] ml-5">
                        {item.children.map((child) => (
                          <Link key={child.href} href={child.href} onClick={() => setMobileOpen(false)}
                            className={cn("block px-5 py-2.5 text-[12.5px] text-white/65 hover:text-[#C9A24B] transition-colors", isActive(child.href) && "text-[#C9A24B] font-medium")}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link href={item.href} onClick={() => setMobileOpen(false)}
                    className={cn("block px-5 py-3 text-[13px] font-medium text-white/85 hover:text-[#C9A24B] hover:bg-white/5 transition-colors", isActive(item.href) && "text-[#C9A24B]")}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="p-5 border-t border-white/10 space-y-3">
            <a href={siteConfig.contact.phoneHref} className="flex items-center gap-2.5 text-white/70 hover:text-[#C9A24B] transition-colors text-[13px]">
              <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.contact.phone}
            </a>
            <Link href="/book-a-consultation" onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-full text-[13px] font-semibold text-[#0B1F3F] bg-gradient-to-r from-[#E6C77A] to-[#C9A24B] hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
            >
              Book a Consultation <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
