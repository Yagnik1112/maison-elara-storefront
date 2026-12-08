# Client Requirements Analysis

Derived from the four BILDIT PDF documents:
1. `BILDIT_The Visual Experience Engine_One Pager.pdf`
2. `BILDIT_Partner_POC_One_Pager.pdf`
3. `BILDIT_Agency_Partner_One_Pager.pdf`
4. `BILDIT_Partner_Program_Guide_v2.pdf`

## 1. What BILDIT Is

BILDIT is a **Visual Experience Engine (VXE)** for modern headless eCommerce (Next.js, React, Shopify Hydrogen, React Native). It enables marketing and merchandising teams to **build visually, preview instantly, schedule campaigns, personalize by audience, and publish without developer tickets or code deployments**.

## 2. Mandatory POC Requirements (Phase 1–13)

- **Clean Next.js + React + TypeScript Integration**: Install `@bildit-platform/nextjs` and `@bildit-platform/nextjs-api`, configure `BilditProvider` with `extraDependenciesConfig`, `SlotPlaceholder`, `StylePlaceholder`, `RemoteConnector`, and `enhanceMiddlewareWithBildit`.
- **Visual Editing Without Code Redeploy**: Demonstrate at least one custom BILDIT template (Hero Banner) and one Shopify-powered section whose content, images, styling, and collection selection can be edited in the **BILDIT Live Editor**.
- **Preview & Scheduling**: Forward `x-pathname` and `x-bildit-preview-date` so scheduled content and preview dates work per request (`force-dynamic`).
- **Real Shopify Storefront Data**: Connect `urban-avenue-aloxjw90.myshopify.com` via Storefront API without exposing private tokens to client code.
- **Fallback Resilience**: Every `SlotPlaceholder` must provide a fallback component so the site never renders blank when CMS content is unavailable (especially important on Free Trial plans where the production API endpoint returns empty results).
- **Honest Technical Feedback**: Deliver a structured review + demo session (~30 minutes) with Josh Downey (`josh@bildit.co`) and BILDIT engineering.

## 3. Recommended Enhancements

- Dedicated `/api/shopify` proxy route so dynamic BILDIT templates can re-fetch live Shopify products when a merchant changes `collectionHandle` or `productCount` inside the Live Editor.
- Public HTTPS deployment (e.g., Vercel) for stable Live Editor iframe embedding instead of temporary local tunnels.
- Reusable barrel export (`@/components`) registering all 10 Maison Elara sections in `extraDependenciesConfig`.

## 4. Future Partnership Requirements (Post-POC)

Per `BILDIT_Partner_Program_Guide_v2.pdf`:
- **Affiliate Tier (Entry)**: Sign Partner Agreement, complete ~2-hour self-paced onboarding, 0 deal minimum, 15–20% base commission (+5% Year 1 launch uplift, $20K cap/deal), 100% implementation revenue retained.
- **Silver Tier**: 4–6 closed deals/quarter, at least 1 BILDIT-certified team member (~4-hour online certification), +10% renewal commissions.
- **Gold Tier**: 7+ closed deals/quarter, dedicated BILDIT practice lead, +15% renewal commissions, MDF funds, Partner Advisory Council.
- **Deal Registration**: Email `josh@bildit.co` with `{Company}-DEAL REFERRAL` before contract stage (6-month protection window).
