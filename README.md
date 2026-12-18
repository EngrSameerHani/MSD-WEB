# MSD Solicitors Website

Production-quality website for MSD Solicitors, built with Next.js 15, TypeScript, Tailwind CSS.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy the env file and fill in your values
cp .env.example .env.local

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
app/                    # Next.js App Router pages
├── page.tsx            # Homepage
├── immigration/        # Immigration section + [slug] dynamic routes
├── family-law/         # Family Law section + [slug] dynamic routes
├── business-immigration/ # Business Immigration + [slug] dynamic routes
├── about/
├── contact/
├── book-a-consultation/
├── careers/
├── privacy-policy/
├── cookie-policy/
├── terms/
├── api/
│   ├── contact/        # POST handler for contact form
│   └── consultation/   # POST handler for consultation form
├── sitemap.ts          # Auto-generated sitemap
├── robots.ts           # robots.txt
└── layout.tsx          # Root layout with Header, Footer, WhatsApp, Cookies

components/
├── layout/             # Header, Footer, WhatsAppButton, CookieBanner
├── home/               # Homepage sections (Hero, Services, Eligibility, etc.)
├── ui/                 # Reusable UI: Button, Card, SectionHeading, etc.
└── forms/              # ContactForm, ConsultationForm, CareersForm

content/
├── site.ts             # ← EDIT FIRST: contact details, social links, SRA number
├── navigation.ts       # Navigation structure and dropdown menus
└── services.ts         # All service page copy, FAQs, images
```

---

## How to Edit Content

### Contact Details, Phone, Email, Address
Edit `content/site.ts`. All TODO comments mark values that must be replaced before launch.

### Service Page Copy and FAQs
Edit `content/services.ts`. Each service page has an entry with `overview`, `whoFor`, `howWeHelp`, `steps` and `faqs`. All FAQ answers are marked TODO for legal team review.

### Navigation
Edit `content/navigation.ts` to add, remove or reorder menu items and dropdowns.

### Testimonial
In `components/home/WhyChooseSection.tsx`, replace the placeholder `blockquote` with a real consented client testimonial.

---

## How to Swap the Logo

1. Place the real logo file at `public/logo.svg` (SVG recommended for crispness).
2. Edit `components/ui/Logo.tsx` and replace the fallback text block with:

```tsx
<Image src="/logo.svg" alt="MSD Solicitors" width={160} height={48} priority />
```

---

## How to Replace Images

Images currently use Unsplash placeholder URLs. To replace them:

1. Download licensed images and place them in `public/images/`.
2. Update the `src` and `alt` props in the relevant component or in `content/services.ts`.

> Always use `next/image` with explicit `width` and `height` for best performance.

---

## Email Setup

The contact and consultation forms post to `/api/contact` and `/api/consultation`.

1. Create a free [Resend](https://resend.com) account.
2. Verify your sending domain.
3. Add your API key to `.env.local`:

```
RESEND_API_KEY=re_your_key_here
EMAIL_FROM_DOMAIN=msdsolicitors.co.uk
CONTACT_EMAIL_TO=info@msdsolicitors.co.uk
```

Without `RESEND_API_KEY`, form submissions are logged to the console (useful for local dev).

---

## WhatsApp Button

Set your WhatsApp number in `.env.local`:

```
NEXT_PUBLIC_WHATSAPP_NUMBER=447700900000
```

Use the full international format without the `+` sign.

---

## Deployment to Vercel

```bash
npm run build   # Verify the build passes first
```

Then deploy via the [Vercel CLI](https://vercel.com/docs/cli) or by connecting the GitHub repository in the Vercel dashboard.

Add all environment variables from `.env.example` in the Vercel project settings under **Settings → Environment Variables**.

---

## ✅ Pre-Launch Checklist — Placeholders to Replace

The following items are marked with `TODO` comments in the codebase and **must** be replaced before the site goes live:

| # | Item | Location |
|---|------|----------|
| 1 | Phone number | `content/site.ts` |
| 2 | Email address | `content/site.ts` |
| 3 | Office address | `content/site.ts` |
| 4 | WhatsApp number | `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| 5 | SRA registration number | `content/site.ts` → `sra.number` |
| 6 | Logo | Replace fallback in `components/ui/Logo.tsx` |
| 7 | Client testimonial (with consent) | `components/home/WhyChooseSection.tsx` |
| 8 | All Unsplash images | Replace with licensed images in `content/services.ts` and component files |
| 9 | All FAQ answers | Reviewed and approved by legal team (`content/services.ts`) |
| 10 | All service page copy | Reviewed and approved by legal team (`content/services.ts`) |
| 11 | Privacy Policy | `app/privacy-policy/page.tsx` |
| 12 | Cookie Policy | `app/cookie-policy/page.tsx` |
| 13 | Terms & Conditions | `app/terms/page.tsx` |
| 14 | Google Maps embed | `app/contact/page.tsx` — update iframe `src` with real address |
| 15 | Analytics ID | `.env.local` → `NEXT_PUBLIC_GA_ID` |
| 16 | Email provider config | `.env.local` → `RESEND_API_KEY` |
| 17 | Open Graph default image | Replace `/public/images/og-default.jpg` |
