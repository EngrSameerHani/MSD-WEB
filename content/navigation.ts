export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { label: "About Us", href: "/about" },
  {
    label: "Immigration",
    href: "/immigration",
    children: [
      { label: "Personal Immigration", href: "/immigration" },
      { label: "Visit Visa", href: "/immigration/visit-visa" },
      { label: "Spouse / Partner Visa", href: "/immigration/spouse-partner-visa" },
      { label: "Family Visa", href: "/immigration/family-visa" },
      { label: "Student Visa", href: "/immigration/student-visa" },
      { label: "Indefinite Leave to Remain", href: "/immigration/indefinite-leave-to-remain" },
      { label: "British Citizenship", href: "/immigration/british-citizenship" },
    ],
  },
  {
    label: "Family Law",
    href: "/family-law",
    children: [
      { label: "Family Law Overview", href: "/family-law" },
      { label: "Divorce & Separation", href: "/family-law/divorce-separation" },
      { label: "Financial Settlements", href: "/family-law/financial-settlements" },
      { label: "Child Arrangements", href: "/family-law/child-arrangements" },
      { label: "Non-Molestation Orders", href: "/family-law/non-molestation-orders" },
      { label: "Child Custody", href: "/family-law/child-custody" },
      { label: "Family Mediation", href: "/family-law/family-mediation" },
    ],
  },
  {
    label: "Business",
    href: "/business-immigration",
    children: [
      { label: "Business Overview", href: "/business-immigration" },
      { label: "Sponsor Licence", href: "/business-immigration/sponsor-licence" },
      { label: "Skilled Worker Visa", href: "/business-immigration/skilled-worker-visa" },
      { label: "Innovator Founder Visa", href: "/business-immigration/innovator-founder-visa" },
      { label: "Global Business Mobility", href: "/business-immigration/global-business-mobility" },
      { label: "Business Immigration Advice", href: "/business-immigration/business-immigration-advice" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
