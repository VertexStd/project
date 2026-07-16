# LUMIÈRE — Luxury Beauty Platform

A world-class, production-ready luxury beauty experience built with the Next.js
App Router. LUMIÈRE pairs an editorial, motion-rich interface with genuinely
useful intelligent features: an AI beauty concierge, an on-device AI shade
finder, a virtual try-on studio, and a personalized beauty quiz.

> Crafted with precision by [Vertex Studio](https://vertexstudio.site).

---

## Highlights

- **AI Beauty Assistant** — a floating concierge with an on-device advisor
  engine for shade matching, routines, ingredient explainers, gifting, and FAQs,
  complete with inline product recommendations and quick replies.
- **AI Shade Finder** — a step-by-step experience that performs **real** skin-tone
  and undertone analysis from an uploaded selfie or live camera frame, entirely
  in the browser (no image ever leaves the device), returning a matched shade
  with a confidence score and before/after preview.
- **Virtual Try-On** — a live, AR-ready studio that tints lips, foundation,
  blush, eyeshadow, and eyeliner on a stylized face with intensity control and
  curated preset looks.
- **Smart Beauty Quiz** — a ten-step consultation that scores the full catalog
  against the user's profile to generate personalized recommendations.
- **Premium product page** — large gallery with hover-zoom, fullscreen lightbox,
  360° viewer, video mode, shade selector, texture preview, clinical results,
  an interactive before/after slider, reviews with breakdown + video, Q&A,
  frequently-bought-together, recommended + recently-viewed rails, a sticky
  add-to-cart bar, live inventory, delivery estimates, and trust badges.
- **Full shopping flow** — smart search with autocomplete, wishlist, compare,
  quick view, cart drawer with a free-shipping progress bar and gift wrap,
  promo/gift codes, and a distraction-free luxury checkout with express payment
  options, shipping tiers, and live tax/total calculation.
- **Customer dashboard** — orders with live tracking, wishlist, addresses,
  rewards, beauty profile, saved routines, subscriptions, recently viewed, and
  settings.
- **Rewards program** — Bronze → Silver → Gold → Diamond tiers with points,
  ways to earn/redeem, and live progress.
- **Motion design** — Framer Motion + GSAP-friendly patterns, Lenis smooth
  scroll, mouse parallax, text/image reveals, page transitions, a loading
  screen, and a subtle custom cursor — all reduced-motion aware.
- **SEO & performance** — dynamic metadata, Open Graph + Twitter cards,
  canonical URLs, JSON-LD (Organization, Website, Product, Breadcrumb, FAQ),
  a dynamic OG image, `sitemap.xml`, and `robots.txt`. Fully statically
  prerendered with a lean JS budget.
- **Accessibility** — semantic HTML, ARIA labelling, keyboard navigation,
  visible focus states, skip link, and honored reduced-motion preferences.

## Tech stack

- [Next.js 15](https://nextjs.org) (App Router, React 19, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) + [Lenis](https://lenis.darkroom.engineering/) + [GSAP](https://gsap.com)
- [lucide-react](https://lucide.dev) icons
- ESLint + Prettier

## Design system

No remote imagery is used. Every product still is rendered from a deterministic,
self-contained **editorial art system** (layered warm-duotone gradients, light
bloom, film grain, and minimal product silhouettes). This guarantees a flawless,
fast, fully-offline premium look and a perfect performance budget.

Typography pairs **Cormorant Garamond** (display) with **Jost** (body) via
`next/font` for zero layout shift.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

### Scripts

| Command          | Description                        |
| ---------------- | ---------------------------------- |
| `npm run dev`    | Start the development server       |
| `npm run build`  | Production build                   |
| `npm run start`  | Serve the production build         |
| `npm run lint`   | Lint with ESLint                   |
| `npm run format` | Format with Prettier               |

## Project structure

```
src/
├─ app/                 # Routes, metadata, sitemap, robots, OG image
│  ├─ product/[slug]/   # Dynamic product pages (SSG)
│  ├─ shop, shade-finder, virtual-try-on, quiz, rewards, account, checkout …
├─ components/
│  ├─ layout/           # Header, Footer, AppShell
│  ├─ providers/        # Store, UI, SmoothScroll, Cursor, LoadingScreen
│  ├─ commerce/         # ProductCard, cart, search, wishlist, compare …
│  ├─ product/          # Gallery, reviews, Q&A, results, bundles
│  ├─ assistant/        # AI Beauty Assistant
│  ├─ shade/, tryon/, quiz/, account/, rewards/, checkout/, contact/
│  └─ ui/               # Button, Reveal, Accordion, Rating, EditorialMedia …
├─ animations/          # Framer Motion variants
├─ hooks/               # useLocalStorage
├─ lib/                 # products, advisor, tone, seo, site, account, utils
├─ types/               # Domain types
└─ app/globals.css      # Tailwind v4 theme + design tokens
```

## Notes

Commerce state (cart, wishlist, compare, recently viewed, rewards points) is
persisted client-side via `localStorage` and synchronized across tabs. Product
data and the advisor engine are local and deterministic — ready to be swapped
for a real commerce/API backend without changing the UI layer.
