# Wear NXT Mode

Premium e-commerce frontend for a luxury women's fashion brand, built with Next.js 14 (App Router), Tailwind CSS, Framer Motion, and Lucide React.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/
  layout.tsx        Root layout, fonts, providers
  page.tsx           Landing page composition
  globals.css        Design tokens & signature "gold thread" motif
context/
  EcomContext.tsx    Cart, wishlist, and drawer state
components/
  Navbar.tsx
  Hero.tsx
  Marquee.tsx
  ProductSection.tsx
  ProductCard.tsx
  PromoBanner.tsx
  CartDrawer.tsx
  Categories.tsx
  Footer.tsx
data/
  products.ts         Mock product & category data
types/
  index.ts            Shared TypeScript types
```

## Design system

- **Palette**: cream `#FAFAF8`, obsidian `#15130F`, sand `#ECE6D8`, gold `#C6A15B`, rose `#A9645A`.
- **Type**: Fraunces (display/italic accent) + Inter (body/UI).
- **Signature motif**: a hand-stitched gold thread underline that draws itself on hover/scroll, echoing tailoring and couture seams — used on the nav logo and category cards.
