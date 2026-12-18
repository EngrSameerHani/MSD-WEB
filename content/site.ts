/**
 * Site-wide configuration.
 * TODO: Replace all placeholder values with verified details before launch.
 */

export const siteConfig = {
  name: "MSD Solicitors",
  tagline: "Trust. Expertise. Solutions.",
  description:
    "Providing trusted immigration and family law guidance through expertise, innovation, and a commitment to you.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://msdsolicitors.co.uk",

  // TODO: Replace with verified contact details
  contact: {
    phone: "020 7123 4567",
    phoneHref: "tel:+442071234567",
    email: "info@msdsolicitors.co.uk",
    address: {
      street: "120 Legal Street",
      city: "London",
      postcode: "SW1A 1AA",
      country: "United Kingdom",
      full: "120 Legal Street, London, SW1A 1AA",
    },
    hours: "Monday – Friday: 9:00 AM – 6:00 PM",
    // TODO: Replace with actual WhatsApp number
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "447700900000",
  },

  // TODO: Replace with actual social media URLs
  social: {
    facebook: "https://facebook.com/msdsolicitors",
    instagram: "https://instagram.com/msdsolicitors",
    linkedin: "https://linkedin.com/company/msdsolicitors",
    twitter: "https://x.com/msdsolicitors",
  },

  // TODO: Replace with actual SRA number
  sra: {
    number: "TODO_SRA_NUMBER",
    text: "MSD Solicitors is authorised and regulated by the Solicitors Regulation Authority. SRA ID: TODO_SRA_NUMBER.",
  },

  // Open Graph defaults
  og: {
    image: "/images/og-default.jpg",
    type: "website",
    locale: "en_GB",
  },
};
