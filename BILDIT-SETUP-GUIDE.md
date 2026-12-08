# BILDIT Setup & Hosting Guide

## 1. Environment Distinction

- **Local Development (`http://localhost:3001`)**: Runs Next.js locally with `.env.local`. BILDIT's cloud Live Editor (`https://admin.bildit.co`) **cannot** load `http://localhost:3001` inside its iframe without a tunnel or public HTTPS deployment.
- **Public HTTPS Hosting (Recommended: Vercel)**: Deploy `maison-elara-storefront` to Vercel (`https://your-project.vercel.app`) with `BILDIT_API_KEY`, `BILDIT_API_URL`, `SHOPIFY_STORE_DOMAIN`, and `SHOPIFY_STOREFRONT_ACCESS_TOKEN` set in Vercel Project Settings. No Cloudflare Tunnel required.
- **BILDIT Live Editor**: Embeds your public HTTPS URL in an iframe (allowed via `Content-Security-Policy: frame-ancestors 'self' https://admin.bildit.co https://*.bildit.co;` in `next.config.ts`).
- **Shopify API Access**: Runs server-side inside Next.js (`src/services/shopify.ts`) and `/api/shopify`.

## 2. Website Channel Options (1-Channel Growth Trial)

The current BILDIT workspace (`org-bildit-urbanavenuepo-b9349a680460`) is on the **Growth Trial** (`maxChannels: 1`), already used by `org-bildit-urbanavenuepo-b9349a680460-web`.

Before connecting Maison Elara to BILDIT Admin, choose one approved path:
1. **Option A (No Upgrade)**: Point `org-bildit-urbanavenuepo-b9349a680460-web` Live Editor URL to the deployed Maison Elara HTTPS URL and assign the new `bildit-templates/*.template.tsx` templates to the `homepage-*` slots.
2. **Option B (Sandbox Request)**: Request a second Developer Sandbox org from Josh Downey (`josh@bildit.co`) so Urban Avenue remains untouched.
3. **Option C (Plan Upgrade)**: Upgrade to **Multi-channel ($599/mo)** to unlock 2 channels.

## 3. Registering Custom Templates in BILDIT

1. Open **Templates -> Custom Library** in BILDIT Admin.
2. Create a new template (do **not** overwrite Library templates), e.g., `Maison Elara Hero`.
3. Paste the contents of `bildit-templates/HeroBanner.template.tsx`.
4. Save and assign it in **Scheduled Content** to slot `homepage-hero` for route `/`.
5. Open **LIVE EDITOR**, edit fields, save, and verify preview/scheduling.
