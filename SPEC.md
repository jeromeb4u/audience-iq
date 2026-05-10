# AudienceIQ — Specification

## 1. Concept & Vision

AudienceIQ is an audience analytics platform for YouTube and TikTok creators. Most creators have no idea who actually watches their content — AudienceIQ changes that. Connect your channel and get deep demographic insights: who watches (age, gender, country), when they watch, what content drives retention, and actionable recommendations to grow. Data-forward, confident, dashboard-focused.

## 2. Design Language

**Aesthetic:** Data-forward SaaS — dark dashboard UI with rich data visualization accents. Clean, authoritative, confident.

**Color Palette:**
- Background: `#0f172a` (slate-900)
- Surface: `#1e293b` (slate-800)
- Border: `#334155` (slate-700)
- Primary: `#8b5cf6` (violet-500 — insight)
- Secondary: `#06b6d4` (cyan-500)
- Success: `#10b981` (emerald-500)
- Text: `#f8fafc` (slate-50)
- Muted: `#94a3b8` (slate-400)

**Typography:** Inter (Google Fonts)

**Motion:** Subtle entrance animations on scroll, hover lifts on cards, smooth nav transitions.

## 3. Layout & Structure

- **NavBar:** Logo | Features | Pricing | For Creators | Login | CTA Button
- **Hero:** Full-width, centered headline + subheadline + CTA
- **Analytics Preview:** Mock dashboard with pie chart, heatmap, content cards
- **Features Grid:** 6 feature cards in a 3×2 grid
- **How It Works:** 3 numbered steps with icons
- **Stats Bar:** Key metrics in a horizontal strip
- **Testimonials:** 3 creator cards with subscriber growth
- **Pricing:** 3-tier pricing cards (Free / Starter $15 / Growth $39)
- **CTA:** Final conversion section
- **Footer:** Links, logo, copyright

## 4. Features & Interactions

- **Sticky NavBar:** Transparent on hero, solid on scroll
- **Smooth scroll** to sections on nav link click
- **Pricing toggle:** None (monthly shown)
- **CTA buttons:** Login (outline) / Try Free (filled violet)
- **Hover states:** Card lift with shadow, button color shifts

## 5. Component Inventory

- **NavBar:** Logo, nav links, auth buttons
- **Hero:** H1, subtitle, dual CTA
- **Analytics Preview:** Dashboard mockup cards
- **Feature Cards:** Icon + title + description
- **Step Cards:** Number + icon + title + description
- **Stat Items:** Icon + number + label
- **Testimonial Cards:** Avatar + name + handle + quote + growth stat
- **Pricing Cards:** Tier name + price + features + CTA
- **Footer:** Multi-column links + logo + copyright

## 6. Technical Approach

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"` + `@theme {}`)
- **Icons:** Lucide React
- **Font:** Inter via `next/font/google`
- **Deployment:** Vercel CLI (`npx vercel --yes`)
- **Repo:** jeromeb4u/audience-iq (public)
