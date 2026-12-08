# Testing Checklist

## Local Code & Build Verification

- [x] `npm install` completed cleanly (350 packages)
- [x] `npm run typecheck` (`tsc --noEmit`) passed with 0 errors
- [x] `npm run build` (`next build`) passed cleanly with 0 Edge Runtime warnings
- [x] Production server (`node node_modules/next/dist/bin/next start -p 3001`) returned `HTTP 200` with all 10 homepage sections rendered
- [ ] Responsive verification (Desktop, Tablet, Mobile)

## Shopify Headless Verification (Verified)

- [x] `SHOPIFY_STORE_DOMAIN` & `SHOPIFY_STOREFRONT_ACCESS_TOKEN` configured in `.env.local`
- [x] `/api/shopify?type=collections&limit=3` returns live Shopify collections (`Home page`, `Automated Collection`, `Hydrogen`)
- [x] `/api/shopify?type=products&collection=all&limit=8` returns 8 live Shopify products with prices & images

## BILDIT Live Editor Verification (Verified)

- [x] Custom `HeroBanner.template.tsx` & `FeaturedPieces.template.tsx` registered in BILDIT Custom Library (self-contained JSX)
- [x] Connected `https://jake-potential-holly-pushing.trycloudflare.com` — all 9 `SlotPlaceholder`s detected automatically
- [x] `Maison Elara Hero` inserted into `homepage-hero` with 0 compilation/runtime errors
- [x] Editing `Heading` to `"Atelier Autumn — Live Visual Edit"` updated the Live Editor preview immediately
- [x] `Maison Elara Featured Pieces` inserted into `homepage-featured-products` and rendered live Shopify products inside the Live Editor
- [x] All 9 Maison Elara custom templates updated to self-contained JSX, inserted into all 9 homepage/layout slots in Live Editor, and saved cleanly via **SAVE ALL** (0 compilation/runtime errors)
