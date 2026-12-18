/**
 * All service data for immigration, family law, and business immigration.
 * TODO: Have the legal team review all copy before launch.
 */

export interface ServiceCard {
  slug: string;
  title: string;
  shortDesc: string;
  heroImage: string;
  heroAlt: string;
  icon: string;
  category: "immigration" | "family-law" | "business-immigration";
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ServicePage {
  slug: string;
  category: "immigration" | "family-law" | "business-immigration";
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  overview: string;
  whoFor: string[];
  howWeHelp: string[];
  steps: { title: string; desc: string }[];
  faqs: FAQ[];
}

// ─── Immigration Cards ───────────────────────────────────────────────────────

export const immigrationCards: ServiceCard[] = [
  {
    slug: "visit-visa",
    title: "Visit Visa",
    shortDesc: "Apply for a UK visit visa for family, tourism or business.",
    heroImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    heroAlt: "Big Ben and Houses of Parliament, London",
    icon: "Plane",
    category: "immigration",
  },
  {
    slug: "spouse-partner-visa",
    title: "Spouse / Partner Visa",
    shortDesc: "Join your loved one in the UK.",
    heroImage: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=800&q=80",
    heroAlt: "Couple holding hands",
    icon: "Heart",
    category: "immigration",
  },
  {
    slug: "family-visa",
    title: "Family Visa",
    shortDesc: "Bring your family to the UK.",
    heroImage: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=800&q=80",
    heroAlt: "Happy family together",
    icon: "Users",
    category: "immigration",
  },
  {
    slug: "student-visa",
    title: "Student Visa",
    shortDesc: "Study in the UK with expert support.",
    heroImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    heroAlt: "University students studying",
    icon: "GraduationCap",
    category: "immigration",
  },
  {
    slug: "indefinite-leave-to-remain",
    title: "Indefinite Leave to Remain",
    shortDesc: "Secure your right to stay permanently.",
    heroImage: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=800&q=80",
    heroAlt: "London cityscape at dusk",
    icon: "Home",
    category: "immigration",
  },
  {
    slug: "british-citizenship",
    title: "British Citizenship",
    shortDesc: "Apply for British citizenship.",
    heroImage: "https://images.unsplash.com/photo-1529688499090-c5b7b2b93c46?w=800&q=80",
    heroAlt: "British passport",
    icon: "Flag",
    category: "immigration",
  },
];

// ─── Family Law Cards ────────────────────────────────────────────────────────

export const familyLawCards: ServiceCard[] = [
  {
    slug: "divorce-separation",
    title: "Divorce & Separation",
    shortDesc: "Fair and constructive support through difficult times.",
    heroImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
    heroAlt: "Legal documents on a desk",
    icon: "FileText",
    category: "family-law",
  },
  {
    slug: "financial-settlements",
    title: "Financial Settlements",
    shortDesc: "Protect your financial future.",
    heroImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    heroAlt: "Financial planning documents",
    icon: "PoundSterling",
    category: "family-law",
  },
  {
    slug: "child-arrangements",
    title: "Child Arrangements",
    shortDesc: "Build the right arrangements for your children.",
    heroImage: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=800&q=80",
    heroAlt: "Parent and child holding hands",
    icon: "Baby",
    category: "family-law",
  },
  {
    slug: "non-molestation-orders",
    title: "Non-Molestation Orders",
    shortDesc: "Stay safe and get the protection you need.",
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
    heroAlt: "Scales of justice",
    icon: "ShieldCheck",
    category: "family-law",
  },
  {
    slug: "child-custody",
    title: "Child Custody",
    shortDesc: "Secure the best future for your children.",
    heroImage: "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=800&q=80",
    heroAlt: "Children playing happily",
    icon: "Star",
    category: "family-law",
  },
  {
    slug: "family-mediation",
    title: "Family Mediation",
    shortDesc: "Resolve disputes amicably and constructively.",
    heroImage: "https://images.unsplash.com/photo-1573164574511-73c773193279?w=800&q=80",
    heroAlt: "Mediation meeting",
    icon: "Handshake",
    category: "family-law",
  },
];

// ─── Business Immigration Cards ──────────────────────────────────────────────

export const businessImmigrationCards: ServiceCard[] = [
  {
    slug: "sponsor-licence",
    title: "Sponsor Licence",
    shortDesc: "Hire skilled workers in the UK.",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    heroAlt: "Modern glass office building",
    icon: "Building2",
    category: "business-immigration",
  },
  {
    slug: "skilled-worker-visa",
    title: "Skilled Worker Visa",
    shortDesc: "Bring skilled workers to your business.",
    heroImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    heroAlt: "Professional team in office",
    icon: "Briefcase",
    category: "business-immigration",
  },
  {
    slug: "innovator-founder-visa",
    title: "Innovator Founder Visa",
    shortDesc: "Start or grow an innovative business in the UK.",
    heroImage: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
    heroAlt: "Startup team brainstorming",
    icon: "Lightbulb",
    category: "business-immigration",
  },
  {
    slug: "global-business-mobility",
    title: "Global Business Mobility",
    shortDesc: "Transfer key staff internationally.",
    heroImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    heroAlt: "Global business connections",
    icon: "Globe",
    category: "business-immigration",
  },
  {
    slug: "business-immigration-advice",
    title: "Business Immigration Advice",
    shortDesc: "Strategic immigration advice for your business.",
    heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    heroAlt: "Business meeting with advisors",
    icon: "MessageSquare",
    category: "business-immigration",
  },
];

// ─── Full Service Pages ───────────────────────────────────────────────────────
// TODO: Legal team must review all copy before launch.

export const servicePages: ServicePage[] = [
  // Immigration
  {
    slug: "visit-visa",
    category: "immigration",
    title: "Visit Visa",
    subtitle: "Expert guidance for your UK visit visa application.",
    heroImage: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1600&q=80",
    heroAlt: "Big Ben and Houses of Parliament at dusk",
    overview:
      "A UK Standard Visitor Visa allows you to visit the United Kingdom for tourism, business, or to see family and friends for up to six months. At MSD Solicitors, we guide you through every stage of the application process, maximising your chances of approval.",
    whoFor: [
      "Tourists wishing to explore the UK",
      "Business travellers attending meetings or conferences",
      "Family members visiting relatives in the UK",
      "Individuals seeking medical treatment",
    ],
    howWeHelp: [
      "Assessing your eligibility and visa category",
      "Preparing and reviewing your application",
      "Advising on supporting documentation",
      "Handling complex cases and previous refusals",
    ],
    steps: [
      { title: "Initial Assessment", desc: "We review your circumstances and advise on the best visa route." },
      { title: "Document Preparation", desc: "We help you gather and organise all required supporting documents." },
      { title: "Application Submission", desc: "We prepare and submit your application to the Home Office." },
      { title: "Ongoing Support", desc: "We keep you informed and handle any queries from the Home Office." },
    ],
    faqs: [
      { question: "How long can I stay in the UK on a Visit Visa?", answer: "TODO: Legal team to verify — typically up to 6 months per visit." },
      { question: "Can I extend my Visit Visa?", answer: "TODO: Legal team to verify — extensions are only permitted in exceptional circumstances." },
      { question: "What documents do I need?", answer: "TODO: Legal team to provide a full document checklist." },
      { question: "How long does the application take?", answer: "TODO: Legal team to verify current processing times with the Home Office." },
    ],
  },
  {
    slug: "spouse-partner-visa",
    category: "immigration",
    title: "Spouse / Partner Visa",
    subtitle: "Join your loved one in the UK.",
    heroImage: "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?w=1600&q=80",
    heroAlt: "Couple holding hands",
    overview:
      "If your spouse, civil partner, or unmarried partner is a British citizen or settled person in the UK, you may be eligible for a Spouse or Partner Visa. MSD Solicitors provides expert advice to help unite families.",
    whoFor: [
      "Spouses of British citizens or settled persons",
      "Civil partners seeking to join their partner",
      "Unmarried partners who have lived together for at least two years",
      "Fiancé(e)s intending to marry in the UK",
    ],
    howWeHelp: [
      "Advising on the financial requirement and how to meet it",
      "Preparing a comprehensive application",
      "Reviewing all supporting evidence",
      "Advising on switching visas and extensions",
    ],
    steps: [
      { title: "Eligibility Check", desc: "We confirm you meet all the requirements, including the financial threshold." },
      { title: "Document Checklist", desc: "We provide a tailored list of documents to support your application." },
      { title: "Application Preparation", desc: "We draft and review your application forms and supporting letter." },
      { title: "Submission & Follow-up", desc: "We submit your application and liaise with the Home Office as needed." },
    ],
    faqs: [
      { question: "What is the minimum income requirement?", answer: "TODO: Legal team to verify current financial threshold as set by the Home Office." },
      { question: "How long does the visa last?", answer: "TODO: Legal team to verify — initial entry clearance is typically granted for a limited period." },
      { question: "Can I work on a Spouse Visa?", answer: "TODO: Legal team to verify current work rights." },
      { question: "What happens after 2.5 years?", answer: "TODO: Legal team to explain the route to settlement." },
    ],
  },
  {
    slug: "family-visa",
    category: "immigration",
    title: "Family Visa",
    subtitle: "Bring your family together in the UK.",
    heroImage: "https://images.unsplash.com/photo-1511895426328-dc8714191011?w=1600&q=80",
    heroAlt: "Happy family together",
    overview:
      "The UK Family Visa route allows British citizens and settled persons to bring dependent family members to live in the UK. Our solicitors provide clear and practical advice on eligibility, requirements and the application process.",
    whoFor: [
      "Parents bringing dependent children to the UK",
      "Adult dependent relatives requiring care",
      "British citizens sponsoring family members",
      "Settled persons supporting family reunification",
    ],
    howWeHelp: [
      "Identifying the correct visa category for each family member",
      "Advising on dependency and eligibility requirements",
      "Preparing strong, well-evidenced applications",
      "Appealing refused applications",
    ],
    steps: [
      { title: "Family Assessment", desc: "We review each family member's circumstances and visa options." },
      { title: "Documentation", desc: "We provide a checklist of required documents for each applicant." },
      { title: "Application", desc: "We prepare and submit each application with comprehensive supporting evidence." },
      { title: "Resolution", desc: "We follow up on your applications and advise on next steps." },
    ],
    faqs: [
      { question: "Who can apply for a Family Visa?", answer: "TODO: Legal team to verify eligible family relationships." },
      { question: "Is there a financial requirement?", answer: "TODO: Legal team to verify current financial thresholds." },
      { question: "Can children apply?", answer: "TODO: Legal team to explain the child dependant visa route." },
      { question: "How long does the process take?", answer: "TODO: Legal team to verify current processing times." },
    ],
  },
  {
    slug: "student-visa",
    category: "immigration",
    title: "Student Visa",
    subtitle: "Study in the UK with expert immigration support.",
    heroImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1600&q=80",
    heroAlt: "University students in library",
    overview:
      "The UK Student Visa (formerly Tier 4) allows you to study at a licensed UK educational institution. MSD Solicitors helps students navigate the application process and comply with visa conditions.",
    whoFor: [
      "International students accepted at a UK university or college",
      "Students extending their studies in the UK",
      "Students switching to a different course or institution",
      "Students bringing dependants to the UK",
    ],
    howWeHelp: [
      "Verifying your Confirmation of Acceptance for Studies (CAS)",
      "Advising on English language requirements",
      "Preparing and submitting your application",
      "Advising on visa conditions and working rights",
    ],
    steps: [
      { title: "CAS Review", desc: "We check your CAS details and confirm your eligibility." },
      { title: "Requirements Check", desc: "We verify you meet English language and financial requirements." },
      { title: "Application", desc: "We prepare your application and supporting documents." },
      { title: "Arrival & Compliance", desc: "We advise on visa conditions and what to do on arrival." },
    ],
    faqs: [
      { question: "Do I need a CAS to apply?", answer: "TODO: Legal team to explain the CAS requirement." },
      { question: "Can I work on a Student Visa?", answer: "TODO: Legal team to verify current work hour limits." },
      { question: "Can I bring my family?", answer: "TODO: Legal team to explain dependant rules for student visas." },
      { question: "What happens after I graduate?", answer: "TODO: Legal team to explain the Graduate Visa route." },
    ],
  },
  {
    slug: "indefinite-leave-to-remain",
    category: "immigration",
    title: "Indefinite Leave to Remain",
    subtitle: "Secure your permanent right to live in the UK.",
    heroImage: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=1600&q=80",
    heroAlt: "London at dusk",
    overview:
      "Indefinite Leave to Remain (ILR) grants you the right to live and work in the UK permanently without any time restrictions. MSD Solicitors guides you through the qualifying criteria and application process.",
    whoFor: [
      "Skilled workers who have met the qualifying period",
      "Family members who have held a visa for the qualifying period",
      "Long-term UK residents",
      "Those on humanitarian protection",
    ],
    howWeHelp: [
      "Confirming you meet the qualifying period and residence requirements",
      "Advising on the Life in the UK Test",
      "Preparing a comprehensive ILR application",
      "Handling complex cases involving absences from the UK",
    ],
    steps: [
      { title: "Eligibility Review", desc: "We confirm you meet the qualifying period and other requirements." },
      { title: "Absence Calculation", desc: "We calculate your UK absences to ensure compliance." },
      { title: "Application Preparation", desc: "We prepare your ILR application with full supporting evidence." },
      { title: "Submission", desc: "We submit your application and advise on the biometrics appointment." },
    ],
    faqs: [
      { question: "How long do I need to have lived in the UK?", answer: "TODO: Legal team to verify qualifying periods for each visa category." },
      { question: "What is the Life in the UK Test?", answer: "TODO: Legal team to explain the test requirement and exemptions." },
      { question: "How many days can I have spent outside the UK?", answer: "TODO: Legal team to verify the absence limits for ILR." },
      { question: "What documents do I need?", answer: "TODO: Legal team to provide a full document checklist." },
    ],
  },
  {
    slug: "british-citizenship",
    category: "immigration",
    title: "British Citizenship",
    subtitle: "Complete your journey to becoming a British citizen.",
    heroImage: "https://images.unsplash.com/photo-1529688499090-c5b7b2b93c46?w=1600&q=80",
    heroAlt: "British passport",
    overview:
      "Applying for British citizenship (naturalisation or registration) is a significant milestone. MSD Solicitors provides expert guidance to help you meet all the requirements and submit a strong application.",
    whoFor: [
      "ILR holders who have met the qualifying period",
      "Spouses and civil partners of British citizens",
      "Children born outside the UK to British parent(s)",
      "Those eligible for registration as a British citizen",
    ],
    howWeHelp: [
      "Confirming your eligibility route for citizenship",
      "Advising on the good character requirement",
      "Preparing and reviewing your application",
      "Guidance on the citizenship ceremony",
    ],
    steps: [
      { title: "Eligibility Confirmation", desc: "We identify the correct citizenship route for your circumstances." },
      { title: "Good Character Review", desc: "We advise on what constitutes good character for the application." },
      { title: "Application Preparation", desc: "We prepare your application with all required supporting evidence." },
      { title: "Ceremony & Passport", desc: "We advise on the citizenship ceremony and British passport application." },
    ],
    faqs: [
      { question: "How long do I need ILR before applying?", answer: "TODO: Legal team to verify the qualifying period for naturalisation." },
      { question: "What is the good character requirement?", answer: "TODO: Legal team to explain what factors are considered." },
      { question: "Can my children get British citizenship?", answer: "TODO: Legal team to explain citizenship by descent and registration." },
      { question: "How long does the application take?", answer: "TODO: Legal team to verify current Home Office processing times." },
    ],
  },
  // Family Law
  {
    slug: "divorce-separation",
    category: "family-law",
    title: "Divorce & Separation",
    subtitle: "Compassionate support through one of life's most difficult transitions.",
    heroImage: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=80",
    heroAlt: "Legal documents and pen on desk",
    overview:
      "Divorce and separation can be emotionally and legally complex. Our experienced family law solicitors provide clear, practical guidance to help you navigate the process fairly and constructively, keeping your interests and wellbeing at the forefront.",
    whoFor: [
      "Married couples considering or going through divorce",
      "Civil partners seeking dissolution",
      "Couples separating after cohabitation",
      "Individuals seeking a judicial separation",
    ],
    howWeHelp: [
      "Advising on no-fault divorce under the Divorce, Dissolution and Separation Act 2020",
      "Guiding you through the divorce application process",
      "Advising on interim arrangements during proceedings",
      "Coordinating financial remedy and child arrangement applications",
    ],
    steps: [
      { title: "Initial Consultation", desc: "We listen to your circumstances and explain the divorce process." },
      { title: "Application", desc: "We prepare and submit the divorce application." },
      { title: "Conditional Order", desc: "We manage the conditional order stage of proceedings." },
      { title: "Final Order", desc: "We obtain the final order, concluding the marriage legally." },
    ],
    faqs: [
      { question: "How long does divorce take?", answer: "TODO: Legal team to verify — under no-fault divorce the minimum period is currently 26 weeks." },
      { question: "Do I need a solicitor to divorce?", answer: "TODO: Legal team to advise on the benefits of legal representation." },
      { question: "What is a no-fault divorce?", answer: "TODO: Legal team to explain the Divorce, Dissolution and Separation Act 2020." },
      { question: "How are finances dealt with on divorce?", answer: "TODO: Legal team to explain financial remedy proceedings." },
    ],
  },
  {
    slug: "financial-settlements",
    category: "family-law",
    title: "Financial Settlements",
    subtitle: "Protecting your financial future.",
    heroImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1600&q=80",
    heroAlt: "Financial planning",
    overview:
      "On separation or divorce, reaching a fair financial settlement is crucial. Our solicitors provide expert advice on dividing assets, pensions, property and other financial matters to protect your long-term interests.",
    whoFor: [
      "Divorcing couples with shared assets or property",
      "High-net-worth individuals requiring specialist advice",
      "Business owners going through separation",
      "Those seeking to vary an existing financial order",
    ],
    howWeHelp: [
      "Advising on the factors a court considers when dividing assets",
      "Negotiating on your behalf to reach a fair agreement",
      "Preparing consent orders to formalise settlements",
      "Advising on pension sharing and offsetting",
    ],
    steps: [
      { title: "Financial Disclosure", desc: "We guide you through the full financial disclosure process." },
      { title: "Negotiation", desc: "We negotiate on your behalf to reach a fair settlement." },
      { title: "Consent Order", desc: "We draft a consent order to make the financial settlement legally binding." },
      { title: "Court Approval", desc: "We submit the consent order to the court for approval." },
    ],
    faqs: [
      { question: "What assets are included in a financial settlement?", answer: "TODO: Legal team to explain what assets are considered matrimonial property." },
      { question: "How is the family home dealt with?", answer: "TODO: Legal team to explain the options for the matrimonial home." },
      { question: "What happens to pensions on divorce?", answer: "TODO: Legal team to explain pension sharing and earmarking orders." },
      { question: "Do I need a consent order?", answer: "TODO: Legal team to explain why a consent order is important." },
    ],
  },
  {
    slug: "child-arrangements",
    category: "family-law",
    title: "Child Arrangements",
    subtitle: "Putting your children's best interests first.",
    heroImage: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?w=1600&q=80",
    heroAlt: "Parent and child holding hands",
    overview:
      "When parents separate, agreeing on where children will live and how much time they spend with each parent is vital. Our solicitors help you reach arrangements that are in your children's best interests.",
    whoFor: [
      "Separating parents who cannot agree on arrangements",
      "Parents seeking to vary existing court orders",
      "Non-resident parents seeking contact",
      "Grandparents seeking contact with grandchildren",
    ],
    howWeHelp: [
      "Advising on what a child arrangements order covers",
      "Attempting resolution through mediation before court",
      "Preparing and issuing court applications if necessary",
      "Representing you at all court hearings",
    ],
    steps: [
      { title: "Mediation", desc: "We encourage and support mediation to reach an agreed arrangement." },
      { title: "Negotiation", desc: "We negotiate with the other party's solicitor where possible." },
      { title: "Court Application", desc: "If agreement cannot be reached, we apply to the court." },
      { title: "Order", desc: "We obtain a child arrangements order setting out the agreed terms." },
    ],
    faqs: [
      { question: "What is a child arrangements order?", answer: "TODO: Legal team to explain what a child arrangements order covers." },
      { question: "Do I have to go to court?", answer: "TODO: Legal team to explain alternatives to court proceedings." },
      { question: "What does the court consider?", answer: "TODO: Legal team to explain the welfare checklist." },
      { question: "How long do court proceedings take?", answer: "TODO: Legal team to verify typical timescales." },
    ],
  },
  {
    slug: "non-molestation-orders",
    category: "family-law",
    title: "Non-Molestation Orders",
    subtitle: "Protecting you and your family from harm.",
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80",
    heroAlt: "Scales of justice",
    overview:
      "If you are experiencing domestic abuse or harassment from a family member or partner, a non-molestation order can provide urgent legal protection. Our solicitors act quickly and sensitively to keep you safe.",
    whoFor: [
      "Victims of domestic abuse",
      "Those experiencing harassment from a former partner",
      "Parents protecting their children from an abusive ex-partner",
      "Individuals at risk from a family member",
    ],
    howWeHelp: [
      "Applying urgently for a non-molestation order",
      "Advising on occupation orders where relevant",
      "Applying without notice in emergency situations",
      "Advising on what to do if the order is breached",
    ],
    steps: [
      { title: "Emergency Assessment", desc: "We assess the urgency of your situation and advise on immediate steps." },
      { title: "Application", desc: "We prepare and issue the non-molestation order application." },
      { title: "Hearing", desc: "We represent you at the court hearing." },
      { title: "Order & Safety", desc: "We explain the order and what to do if it is breached." },
    ],
    faqs: [
      { question: "What does a non-molestation order do?", answer: "TODO: Legal team to explain what conduct a non-molestation order prohibits." },
      { question: "How quickly can I get an order?", answer: "TODO: Legal team to explain without-notice applications." },
      { question: "What happens if the order is breached?", answer: "TODO: Legal team to explain the consequences of breach." },
      { question: "How long does an order last?", answer: "TODO: Legal team to explain the duration and renewal of orders." },
    ],
  },
  {
    slug: "child-custody",
    category: "family-law",
    title: "Child Custody",
    subtitle: "Securing the best future for your children.",
    heroImage: "https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=1600&q=80",
    heroAlt: "Children playing",
    overview:
      "Child custody disputes can be among the most emotionally challenging legal matters. Our solicitors provide compassionate, expert guidance to help you achieve the best outcome for your children.",
    whoFor: [
      "Parents disagreeing about where children should live",
      "Parents seeking shared care arrangements",
      "Those facing international child relocation issues",
      "Grandparents and extended family seeking parental responsibility",
    ],
    howWeHelp: [
      "Explaining the legal concepts of residence and parental responsibility",
      "Advising on shared care and sole residence applications",
      "Dealing with international child abduction and relocation",
      "Representing you in contested custody hearings",
    ],
    steps: [
      { title: "Understanding Your Position", desc: "We explain your legal rights and what the courts consider." },
      { title: "Mediation & Negotiation", desc: "We attempt to reach agreement without court intervention." },
      { title: "Court Proceedings", desc: "If needed, we prepare and issue court proceedings." },
      { title: "Final Hearing", desc: "We represent you fully at the final hearing." },
    ],
    faqs: [
      { question: "What is parental responsibility?", answer: "TODO: Legal team to explain parental responsibility and who has it." },
      { question: "What does 'shared care' mean legally?", answer: "TODO: Legal team to explain shared care arrangements." },
      { question: "Can I take my child abroad?", answer: "TODO: Legal team to explain the rules around international travel and relocation." },
      { question: "What if my ex won't allow contact?", answer: "TODO: Legal team to advise on enforcement of child arrangements orders." },
    ],
  },
  {
    slug: "family-mediation",
    category: "family-law",
    title: "Family Mediation",
    subtitle: "Reaching fair agreements without the stress of court.",
    heroImage: "https://images.unsplash.com/photo-1573164574511-73c773193279?w=1600&q=80",
    heroAlt: "Mediation meeting around a table",
    overview:
      "Family mediation is a constructive alternative to court proceedings, helping separating couples reach agreements on finances, children and other matters. Our solicitors support you throughout the mediation process.",
    whoFor: [
      "Separating couples seeking to avoid court",
      "Parents needing to agree on child arrangements",
      "Couples with financial matters to resolve",
      "Those required to attend a Mediation Information and Assessment Meeting (MIAM)",
    ],
    howWeHelp: [
      "Preparing you for mediation sessions",
      "Advising on the legal implications of proposed agreements",
      "Reviewing mediation summaries before you sign",
      "Converting agreed outcomes into binding legal documents",
    ],
    steps: [
      { title: "MIAM", desc: "We arrange your Mediation Information and Assessment Meeting." },
      { title: "Preparation", desc: "We advise you on your legal position ahead of mediation sessions." },
      { title: "Mediation", desc: "You attend sessions with a qualified mediator to reach agreement." },
      { title: "Legal Documents", desc: "We convert any agreement into legally binding documents." },
    ],
    faqs: [
      { question: "Is mediation compulsory?", answer: "TODO: Legal team to explain the MIAM requirement before most court applications." },
      { question: "What can be mediated?", answer: "TODO: Legal team to explain what matters can be resolved through mediation." },
      { question: "Is a mediated agreement legally binding?", answer: "TODO: Legal team to explain how to make a mediated agreement binding." },
      { question: "What if mediation fails?", answer: "TODO: Legal team to explain what happens if mediation is unsuccessful." },
    ],
  },
  // Business Immigration
  {
    slug: "sponsor-licence",
    category: "business-immigration",
    title: "Sponsor Licence",
    subtitle: "Hire the skilled international talent your business needs.",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80",
    heroAlt: "Modern glass office tower",
    overview:
      "To employ workers from outside the UK, most businesses require a sponsor licence. MSD Solicitors helps employers obtain and maintain a sponsor licence, ensuring full compliance with Home Office requirements.",
    whoFor: [
      "UK businesses wanting to employ overseas workers",
      "Organisations with existing sponsor licences seeking compliance advice",
      "Businesses that have had a licence suspended or revoked",
      "Charities and educational institutions sponsoring workers",
    ],
    howWeHelp: [
      "Assessing your eligibility for a sponsor licence",
      "Preparing a comprehensive licence application",
      "Advising on sponsor duties and HR systems",
      "Responding to Home Office audits and compliance visits",
    ],
    steps: [
      { title: "Eligibility Assessment", desc: "We confirm you meet the requirements for a sponsor licence." },
      { title: "Systems & Processes", desc: "We advise on the HR systems and processes required." },
      { title: "Application", desc: "We prepare and submit your sponsor licence application." },
      { title: "Ongoing Compliance", desc: "We provide ongoing advice to keep your licence compliant." },
    ],
    faqs: [
      { question: "How long does a sponsor licence application take?", answer: "TODO: Legal team to verify current Home Office processing times." },
      { question: "What are sponsor duties?", answer: "TODO: Legal team to explain sponsor reporting and monitoring obligations." },
      { question: "What happens during a compliance visit?", answer: "TODO: Legal team to explain what UKVI compliance officers check." },
      { question: "Can a licence be revoked?", answer: "TODO: Legal team to explain the consequences and grounds for revocation." },
    ],
  },
  {
    slug: "skilled-worker-visa",
    category: "business-immigration",
    title: "Skilled Worker Visa",
    subtitle: "Bring the skilled talent your business needs to the UK.",
    heroImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80",
    heroAlt: "Professional team in modern office",
    overview:
      "The Skilled Worker Visa allows UK employers with a valid sponsor licence to recruit skilled workers from overseas. MSD Solicitors assists both employers and workers throughout the application process.",
    whoFor: [
      "Licensed sponsors recruiting skilled overseas workers",
      "Overseas workers with a job offer in the UK",
      "Skilled workers seeking to extend or vary their visa",
      "Workers on the route to settlement",
    ],
    howWeHelp: [
      "Advising on the salary and skill level requirements",
      "Issuing Certificates of Sponsorship",
      "Preparing worker applications and supporting documents",
      "Advising on the route to ILR for skilled workers",
    ],
    steps: [
      { title: "Job Offer & CoS", desc: "The employer issues a Certificate of Sponsorship." },
      { title: "Points Check", desc: "We confirm the application meets all points requirements." },
      { title: "Application", desc: "We prepare and submit the worker's visa application." },
      { title: "Entry & Settlement", desc: "We advise on visa conditions and the path to ILR." },
    ],
    faqs: [
      { question: "What is the minimum salary for a Skilled Worker Visa?", answer: "TODO: Legal team to verify current salary thresholds." },
      { question: "What is a Certificate of Sponsorship?", answer: "TODO: Legal team to explain what a CoS is and how it works." },
      { question: "Can family members come too?", answer: "TODO: Legal team to explain dependant rules for Skilled Worker Visa holders." },
      { question: "How do I get ILR as a Skilled Worker?", answer: "TODO: Legal team to explain the qualifying period for ILR." },
    ],
  },
  {
    slug: "innovator-founder-visa",
    category: "business-immigration",
    title: "Innovator Founder Visa",
    subtitle: "Start or scale an innovative business in the UK.",
    heroImage: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1600&q=80",
    heroAlt: "Startup team brainstorming ideas",
    overview:
      "The Innovator Founder Visa is for experienced businesspeople seeking to establish an innovative, viable and scalable business in the UK. MSD Solicitors advises on endorsement and the full application process.",
    whoFor: [
      "Entrepreneurs with an innovative business idea",
      "Business founders seeking to establish a UK company",
      "Investors with a viable, scalable business plan",
      "Those seeking to switch from another visa route",
    ],
    howWeHelp: [
      "Advising on endorsing body requirements",
      "Assisting with business plan preparation",
      "Preparing and submitting your visa application",
      "Advising on the route to ILR",
    ],
    steps: [
      { title: "Business Plan", desc: "We advise on the innovation, viability and scalability criteria." },
      { title: "Endorsement", desc: "We assist with your application to an approved endorsing body." },
      { title: "Visa Application", desc: "We prepare and submit your Innovator Founder Visa application." },
      { title: "Settlement", desc: "We advise on the route to ILR once your business is established." },
    ],
    faqs: [
      { question: "What is an endorsing body?", answer: "TODO: Legal team to explain the role of endorsing bodies." },
      { question: "Do I need to invest money?", answer: "TODO: Legal team to verify current investment requirements." },
      { question: "What makes a business 'innovative'?", answer: "TODO: Legal team to explain what endorsing bodies look for." },
      { question: "Can I bring my family?", answer: "TODO: Legal team to explain dependant visa rules." },
    ],
  },
  {
    slug: "global-business-mobility",
    category: "business-immigration",
    title: "Global Business Mobility",
    subtitle: "Transfer key personnel across your global operations.",
    heroImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80",
    heroAlt: "Global business connections map",
    overview:
      "The Global Business Mobility routes allow multinational companies to transfer key staff, senior managers and specialists to the UK. MSD Solicitors advises on all five sub-routes under Global Business Mobility.",
    whoFor: [
      "Multinational businesses seconding staff to a UK entity",
      "Senior managers and specialists being transferred to the UK",
      "Businesses expanding to or investing in the UK",
      "Service suppliers fulfilling UK contracts",
    ],
    howWeHelp: [
      "Identifying the correct GBM sub-route for your circumstances",
      "Advising on sponsor licence requirements for GBM",
      "Preparing worker applications",
      "Advising on compliance obligations",
    ],
    steps: [
      { title: "Route Selection", desc: "We identify which GBM sub-route applies to your transfer." },
      { title: "Sponsorship", desc: "We advise on sponsor licence requirements for GBM routes." },
      { title: "Application", desc: "We prepare and submit the worker's application." },
      { title: "Compliance", desc: "We provide ongoing compliance advice." },
    ],
    faqs: [
      { question: "What are the five GBM sub-routes?", answer: "TODO: Legal team to explain all five Global Business Mobility sub-routes." },
      { question: "Do I need a sponsor licence for GBM?", answer: "TODO: Legal team to clarify sponsor licence requirements." },
      { question: "How long can a transferred worker stay?", answer: "TODO: Legal team to verify permitted stay under each sub-route." },
      { question: "Can workers bring dependants?", answer: "TODO: Legal team to explain dependant rules for GBM visa holders." },
    ],
  },
  {
    slug: "business-immigration-advice",
    category: "business-immigration",
    title: "Business Immigration Advice",
    subtitle: "Strategic immigration advice to support your business growth.",
    heroImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80",
    heroAlt: "Business advisors in a meeting",
    overview:
      "Navigating UK business immigration requires specialist knowledge of a complex and constantly evolving legal landscape. MSD Solicitors provides strategic advice tailored to your business's specific needs and goals.",
    whoFor: [
      "SMEs and large corporations with international workforces",
      "HR teams managing business immigration compliance",
      "Businesses considering UK expansion",
      "Organisations facing Home Office investigations",
    ],
    howWeHelp: [
      "Auditing your existing immigration processes",
      "Providing bespoke immigration policies and procedures",
      "Advising on workforce planning and immigration strategy",
      "Training HR teams on sponsor compliance",
    ],
    steps: [
      { title: "Immigration Audit", desc: "We review your current immigration processes and identify gaps." },
      { title: "Strategy", desc: "We develop an immigration strategy aligned with your business goals." },
      { title: "Implementation", desc: "We help implement compliant processes and policies." },
      { title: "Ongoing Support", desc: "We provide a retained service for all ongoing immigration matters." },
    ],
    faqs: [
      { question: "What is a right to work check?", answer: "TODO: Legal team to explain the employer's right to work checking obligation." },
      { question: "What are the penalties for illegal working?", answer: "TODO: Legal team to explain civil penalty and criminal sanctions." },
      { question: "How often should we audit our immigration compliance?", answer: "TODO: Legal team to recommend audit frequency." },
      { question: "Can you train our HR team?", answer: "TODO: Legal team to describe the training service offered." },
    ],
  },
];
