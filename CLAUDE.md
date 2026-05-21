# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev       # Start dev server at http://localhost:3000
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
npm run lint:fix  # Run ESLint with auto-fix
```

No test suite is configured.

## Stack

- **Next.js 15** with App Router — see AGENTS.md warning about breaking changes
- **React 19**
- **Tailwind CSS v4** — configured via `@tailwindcss/postcss` (no `tailwind.config.js`); theme tokens defined in `app/globals.css` using `@theme inline`
- **TypeScript**
- **ESLint 9** flat config (`eslint.config.mjs`)

## Architecture

Feature-based structure under `features/`:

```
app/
  layout.tsx        # Root layout — registers Inter (--font-body) and Playfair Display (--font-title)
  page.tsx          # Home page — composes Header + ProductsPage
  globals.css       # Tailwind v4 import, CSS custom properties, dark mode via prefers-color-scheme

features/
  header/
    index.tsx       # Black header bar with logo and brand name
  products/
    components/
      index.tsx     # ProductsPage — maps DataCards array to CardsProducts
      cards.tsx     # CardsProducts — renders an <a> tag that opens a WhatsApp chat URL
    data/
      index.ts      # Static product catalog (DataCards array) — edit here to add/remove products
    interface/
      card.tsx      # ProductDetails and PropCards TypeScript interfaces

public/             # Static images for product logos (netflix1.png, disney.jpg, etc.)
```

Product data is static — all catalog changes are made in `features/products/data/index.ts`. There is no backend or database. The catalog sells streaming subscriptions (Netflix, Disney+, Max, etc.) and digital tools (ChatGPT Plus, Gemini AI, Canva Pro).

## Key Conventions

- Path alias `@/` maps to the project root.
- Fonts are consumed via CSS variables (`--font-body`, `--font-title`) set in `layout.tsx` and referenced in `globals.css`. All headings use `--font-title` (Playfair Display); body text uses `--font-body` (Inter).
- Dark mode is handled in `globals.css` via `@media (prefers-color-scheme: dark)` — no JS toggle.
- `CardsProducts` is a server component that renders an `<a>` tag linking to `https://wa.me/<WA_NUMBER>`. The WhatsApp number is the constant `WA_NUMBER = "573222738079"` in `features/products/components/cards.tsx`.
- Prices are in Colombian pesos (COP), displayed as integers (no decimals).
- The first 6 product cards receive `priority={true}` on their `<Image>` for LCP optimization; the rest lazy-load.
- Product images must be placed in `public/` and referenced by their filename in `DataCards[].image`.
