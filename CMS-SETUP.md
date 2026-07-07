# Connecting Products to Sanity (one-time setup)

The storefront now supports pulling products from a free Sanity CMS project
instead of the hardcoded `data/products.ts` file. Do this setup once; after
that, your client manages products themselves with zero code involved.

## What already changed in the Next.js project

- `lib/sanity/client.ts` — Sanity API client (reads project ID from env vars)
- `lib/sanity/image.ts` — turns Sanity image references into real URLs
- `lib/products.ts` — `getProducts()`: fetches from Sanity if configured,
  otherwise falls back to `data/products.ts` (so nothing breaks if the
  Sanity project isn't set up yet)
- `components/ProductSection.tsx` — now a server component that calls
  `getProducts()` and revalidates every 60 seconds (new products/prices
  appear on the live site within a minute of the client publishing — no
  redeploy needed)
- `components/ProductGrid.tsx` — the animated grid, unchanged visually,
  just now receives products as a prop instead of importing the static file

`data/products.ts` is left in place untouched, both as a working fallback
and as a reference for the shape of a "product."

## Step 1 — Create the Sanity project (you, ~10 minutes)

The actual content-editing dashboard (Sanity Studio) lives in its own small
project, separate from the storefront. This is the standard Sanity setup —
it keeps the storefront's dependencies (React 18, Framer Motion) from
clashing with Studio's own requirements.

```bash
npm create sanity@latest -- --project-name "wear-nxt-mode-studio" --dataset production --template clean --typescript
```

This will prompt you to log in / create a free Sanity account and will
create a new folder with a working Studio project. Once it's done:

1. Delete the generated `schemaTypes` folder it created and copy in the one
   from this zip: `sanity-studio-setup/schemaTypes/`
2. Replace the generated `sanity.config.ts` with
   `sanity-studio-setup/sanity.config.ts`, and fill in the real `projectId`
   it gave you during `sanity init` (also visible at
   https://www.sanity.io/manage)
3. Inside that new Studio folder, run:
   ```bash
   npm run dev
   ```
   This opens the editing dashboard at `http://localhost:3333` — add your
   first product here to confirm it works.
4. Deploy the Studio so your client can reach it from anywhere, no local
   setup required:
   ```bash
   npx sanity deploy
   ```
   It'll ask for a studio hostname (e.g. `wear-nxt-mode`) and give you a
   permanent link like `https://wear-nxt-mode.sanity.studio` — **this is
   the link you give your client.**

## Step 2 — Connect the storefront to that project (you, ~2 minutes)

In the main storefront project (this one):

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and fill in the same project ID from Step 1:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
```

Add the same two variables to your hosting provider's environment variable
settings (Vercel/Netlify/etc.) so the live deployed site picks them up too,
then redeploy once. That's the last redeploy you'll need for product
changes — from here on, everything happens through Sanity.

## Step 3 — Give the client access (you, ~2 minutes)

In https://www.sanity.io/manage → your project → Members, invite the
client's email as an **Editor**. They'll get an email invite to set a
password.

## What the client does from now on (no code, ever)

1. Go to the Studio link from Step 1 (e.g. `https://wear-nxt-mode.sanity.studio`)
2. Log in
3. Click **Product** → **+ Create new**
4. Fill in name, price, category, upload a photo, optionally a badge/rating
5. Click **Publish**

The new product (or price change) shows up on the live site within about a
minute — no email to you, no redeploy, no code.
