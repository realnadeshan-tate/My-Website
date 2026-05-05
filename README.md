<<<<<<< HEAD
# Portfoy — Next.js Portfolio

Sophie Carter's portfolio, converted from HTML/CSS/JS to **Next.js 14 + Tailwind CSS + Framer Motion**.
=======
# My Website — Next.js Portfolio

Venura Nadeshan's portfolio, converted from HTML/CSS/JS to **Next.js 14 + Tailwind CSS + Framer Motion**.
>>>>>>> bb6907feb3dd836912712d8696c9abb41d8d5a92

## Tech Stack

| Tool | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework + routing |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations & transitions |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles + Tailwind directives
│   ├── layout.tsx           # Root layout (fonts, metadata)
│   ├── page.tsx             # Home page
│   ├── projects/page.tsx    # Projects page
│   └── contact/page.tsx     # Contact page
│
├── components/
│   ├── Navbar.tsx           # Sticky nav with mobile menu
│   ├── Footer.tsx           # Footer
│   ├── FadeUp.tsx           # Reusable scroll-triggered animation wrapper
│   ├── CTASection.tsx       # Shared CTA section (used on all pages)
│   ├── HeroSection.tsx      # Hero with marquee
│   ├── ProjectsSection.tsx  # Projects grid (home preview)
│   ├── ServicesSection.tsx  # Services 2×2 grid
│   ├── AboutSection.tsx     # About + experience
│   ├── ComparisonSection.tsx # Me vs Others + tags marquee
│   ├── ProcessSection.tsx   # 4-step process
│   ├── FAQSection.tsx       # Accordion FAQ
│   └── TestimonialsSection.tsx # Testimonials + counter
│
└── lib/
    ├── data.ts              # ⭐ All site content — edit this file
    └── animations.ts        # Framer Motion variants
```

---

## Customizing Content

**All text, images, and data live in one place:**

```
src/lib/data.ts
```

Edit the `SITE` object to change your name, bio, email, images, and social links. Every other constant (`PROJECTS`, `SERVICES`, `FAQS`, etc.) is clearly labeled.

---

## Adding a New Page

1. Create `src/app/your-page/page.tsx`
2. Import `Navbar`, `Footer`, and any section components you need
3. Link to it in `src/lib/data.ts` → `NAV_LINKS`

---

## Deployment

```bash
npm run build    # Build for production
npm run start    # Preview production build locally
```

Deploy to **Vercel** by connecting your repo — zero config needed for Next.js.

---

## Animations

All scroll-triggered animations use the `<FadeUp>` component, which wraps Framer Motion's `useInView`. To add animation to any block:

```tsx
import FadeUp from "@/components/FadeUp";

<FadeUp delay={0.1}>
  <YourContent />
</FadeUp>
```
