# Nabd Pro (نَبْض برو) — High-Converting Single Product Landing Page

A commercial, RTL-first, mobile-first single product landing page built with **Next.js (App Router)**, **TypeScript (Strict)**, and **Tailwind CSS v4**. Designed specifically for the Egyptian e-commerce market to turn social media traffic into structured WhatsApp orders in under 60 seconds.

> **Live Demo:** https://nabd-pro-demo.vercel.app *(replace with your deployed Vercel URL)*  
> **Note:** Reviews, pricing, policies, and WhatsApp numbers in this repository are configurable demo placeholders designed for easy replacement before commercial launch.

---

## Key Features

- **Hybrid Studio UI/UX (RTL):** Midnight Navy (`#0B1120`) hero and showcase sections paired with a clean light conversion flow (`#F8FAFC` / `#FFFFFF`) and `IBM Plex Sans Arabic` typography (`tabular-nums` for prices and timers).
- **Interactive Color & Package Selector:** Switching between **Black**, **Silver**, and **Navy Blue** updates the product image smoothly across the hero, selector, order summary, and WhatsApp messages. Selecting **Single (1 pc)** or **Duo (2 pcs)** dynamically recalculates pricing, discount percentage, savings, and quantity.
- **Real ISO Countdown Timer:** Driven by a fixed ISO timestamp (`offerEndsAtIso`) rather than resetting on every page visit, with hydration-safe rendering and an automatic expired state.
- **Fast Order Form & Egyptian Phone Validation:** Validates full name, all 27 Egyptian governorates, detailed address, and Egyptian mobile numbers (`010 / 011 / 012 / 015`), including normalization for Eastern Arabic digits (`٠-٩`) and `+20` / `0020` prefixes.
- **WhatsApp Order Integration:** Decoupled URL/message builders generate structured Arabic WhatsApp messages for orders, direct product inquiries, and developer/portfolio inquiries from a single central config.
- **Conversion & Mobile UX:** Includes a scroll-aware sticky mobile order bar (auto-hidden when the order form is visible), a floating WhatsApp CTA positioned safely above it, a 3-step order flow, and an accessible FAQ accordion (`aria-expanded` / `aria-controls`).
- **Analytics Ready (Optional):** Type-safe hooks for **Meta Pixel** and **Google Analytics 4** (`ViewContent`, `SelectVariant`, `InitiateCheckout`, `Lead`) that activate only when IDs are supplied in `src/config/site.ts`.
- **SEO & Performance:** Arabic Open Graph metadata, Twitter cards, custom SVG favicon, `priority` hero image loading, and fixed aspect-ratio containers for zero layout shift (`CLS = 0`).

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (Strict Mode — zero `any`)
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Fonts:** `IBM Plex Sans Arabic` via `next/font/google`
- **Deployment:** Vercel

---

## Architecture (Config-Driven)

```text
nabd-pro-landing/
├── public/images/
│   ├── product-black.jpg
│   ├── product-silver.jpg
│   ├── product-navy.jpg
│   ├── showcase-case.jpg
│   ├── showcase-fit.jpg
│   ├── showcase-lifestyle.jpg
│   └── og-image.jpg
└── src/
    ├── app/
    │   ├── layout.tsx          # RTL, Google Font, SEO/OG, optional Analytics
    │   ├── globals.css         # Tailwind v4 theme tokens & smooth transitions
    │   ├── page.tsx            # Server Component entry
    │   └── icon.svg            # Brand favicon
    ├── types/
    │   └── product.ts          # Shared TypeScript interfaces
    ├── config/
    │   ├── site.ts             # Brand, WhatsApp numbers, deadline, Analytics IDs
    │   ├── product.ts          # Colors, packages, benefits, showcase, reviews, FAQs
    │   └── governorates.ts     # All 27 Egyptian governorates
    ├── lib/
    │   ├── pricing.ts          # Discount calculation & price formatting
    │   ├── validation.ts       # Form validation & Egyptian phone normalization
    │   ├── whatsapp.ts         # Structured WhatsApp URL builders
    │   ├── countdown.ts        # Fixed-timestamp countdown logic
    │   └── analytics.ts        # Type-safe Meta Pixel & GA4 event wrappers
    └── components/
        ├── ui/                 # BrandLogo, CountdownTimer, SectionHeading
        ├── layout/             # OfferBar, Header, Footer, StickyMobileBar, WhatsAppFloat
        ├── sections/           # Hero, TrustBar, ProductSelector, Benefits, Showcase, HowToOrder, Reviews, Faq, OrderForm
        └── LandingPageClient.tsx