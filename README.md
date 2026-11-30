# Hue Salon — Luxury Hair & Beauty Experience Website (Houston, TX)

A modern, responsive, editorial-style web application built for **Hue Salon** in Houston, Texas. Designed with a warm luxury aesthetic, smooth scroll and page transitions, centralized configuration, and conversion-focused appointment request flows.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/) & React 19
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@theme` design tokens)
- **Animations:** [Framer Motion](https://www.framer.com/motion/) (with `reducedMotion="user"` accessibility support)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) + `@hookform/resolvers`
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** Google Fonts (`Cormorant Garamond` serif headings + `Plus Jakarta Sans` sans-serif body)

---

## Brand Color Palette (`app/globals.css`)

All brand colors are configured as Tailwind CSS v4 theme variables inside `@theme`:

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-ivory` (`bg-ivory`, `text-ivory`) | `#F8F5F0` | Primary warm background & light hero body text |
| `--color-champagne` (`bg-champagne`, `border-champagne`) | `#E8DCCB` | Subtle borders, dividers, secondary surfaces & hover states |
| `--color-espresso` (`bg-espresso`, `text-espresso`) | `#211B19` | Primary typography, dark hero overlays, footer & primary dark buttons |
| `--color-taupe` (`text-taupe`) | `#A89A8C` | Muted metadata, captions & secondary labels |
| `--color-gold` (`bg-gold`, `text-gold`, `border-gold`) | `#C5A46D` | Luxury accents, primary CTAs, active indicators & icons |
| `--color-gold-light` (`text-gold-light`) | `#DFC698` | Highlighted gold accents on dark backgrounds |
| `--color-surface` (`bg-surface`, `text-surface`) | `#FFFFFF` | Cards, form containers & high-contrast hero headings |

---

## Project Structure

```text
hue-salon/
├── app/
│   ├── layout.tsx              # Root layout, Google Fonts, MotionConfig, JSON-LD HairSalon schema
│   ├── globals.css             # Tailwind v4 @import & @theme design tokens
│   ├── page.tsx                # Home Page (Hero, Welcome, Services Preview, Why Choose Us, Gallery, Offers)
│   ├── about/
│   │   └── page.tsx            # Brand Story, Mission & Vision, Editable Stylist Profiles
│   ├── services/
│   │   └── page.tsx            # Filterable Service Catalogue across 8 configurable categories
│   ├── gallery/
│   │   └── page.tsx            # Masonry Lookbook, Category Filtering & Keyboard Full-Screen Lightbox
│   ├── book/
│   │   └── page.tsx            # Appointment Request Page (supports ?service= query pre-fill)
│   ├── contact/
│   │   └── page.tsx            # Houston Location, Hours, Inquiry Form, FAQ Accordion & Policy Placeholders
│   ├── sitemap.ts              # Dynamic XML sitemap generator
│   └── robots.ts               # Search engine crawler rules
├── components/
│   ├── MotionPrimitives.tsx    # PageShell, ScrollReveal, ImageRevealMask, ParallaxHeroMedia
│   ├── Navbar.tsx              # Transparent-to-solid sticky navbar, scroll progress bar, mobile menu & ScrollToTop
│   ├── Footer.tsx              # Brand info, quick links, Houston contact details & newsletter placeholder
│   ├── ServiceCard.tsx         # Hover-animated service card with price/duration placeholders & direct booking link
│   ├── TestimonialCarousel.tsx # Interactive carousel for clearly labeled sample review placeholders
│   ├── FAQAccordion.tsx        # Animated accessible accordion for salon FAQs
│   └── BookingForm.tsx         # Zod-validated appointment request form with time slots, WhatsApp & Call options
├── lib/
│   └── salon-config.ts         # Centralized editable configuration for all salon data & placeholders
└── next.config.ts              # Next.js image remotePatterns configuration