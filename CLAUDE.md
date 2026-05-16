# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with this repository.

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

- **Next.js 16.2.6** with App Router — see AGENTS.md warning about breaking changes
- **React 19.2.4**
- **Tailwind CSS v4** — configured via `@tailwindcss/postcss` (no `tailwind.config.js`); theme tokens defined in `app/globals.css` using `@theme inline`
- **TypeScript**
- **ESLint 9** flat config (`eslint.config.mjs`)

## Architecture

The app is organized around a feature-based structure under `features/`:

```
app/                        # Next.js App Router entry points
  layout.tsx                # Root layout — registers Inter (--font-body) and Playfair Display (--font-title)
  page.tsx                  # Home page — composes Header + ProductsPage
  globals.css               # Tailwind v4 import + CSS custom properties for colors and fonts

features/
  header/
    index.tsx               # Site header with logo and brand name
  products/
    components/
      index.tsx             # ProductsPage — maps DataCards to CardsProducts
      cards.tsx             # CardsProducts — clicking a card opens a WhatsApp chat (client component)
    data/
      index.ts              # Static product catalog (DataCards array)
    interface/
      card.tsx              # ProductDetails and PropCards TypeScript interfaces
```

Product data is static — all catalog changes are made directly in `features/products/data/index.ts`. There is no backend or database.

## Key Conventions

- Path alias `@/` maps to the project root.
- Fonts are consumed via CSS variables (`font-body`, `font-title`) applied in `layout.tsx` and referenced in `globals.css`.
- Cards are client components (`"use client"`) because they use `window.open` for WhatsApp contact. The WhatsApp number is hardcoded in `features/products/components/cards.tsx` as `+573222738079`.
- Prices are in Colombian pesos (COP).
