# BILDIT Platform Research & Workspace Findings

Inspected live workspace: `org-bildit-urbanavenuepo-b9349a680460` (`https://admin.bildit.co`).

## 1. Account Plan & Multi-Website Capacity

| Attribute | Observed Value |
| :--- | :--- |
| Organization ID | `org-bildit-urbanavenuepo-b9349a680460` |
| Plan Tier | `Growth` (`planId: "trial"`, `planStatus: "trial"`, 23 days remaining) |
| Included Channels | **1** (`maxChannels: 1`) |
| Existing Website | `bildit-urbanavenuepo` (`org-bildit-urbanavenuepo-b9349a680460-web`, v1.0, `Development`) |
| Mobile Apps | 0 |
| API Quota | 1M API calls / 100 GB traffic |

**Conclusion**: Because `maxChannels: 1` is already occupied by `org-bildit-urbanavenuepo-b9349a680460-web`, creating a second independent website requires upgrading to **Multi-channel ($599/mo, 2 channels)** or **Enterprise**, or receiving a second sandbox from BILDIT. Per project rules, the existing website configuration was **not** modified or deleted.

## 2. Platform Modules Observed

- **Admin (`Admin` menu)**: `Apps & Websites`, `Users`, `Preview Channels`, `AppCheck`, `Replications`.
- **Scheduled Content (`/banners/all`)**: Slot-targeted banners with start/end dates and **LIVE EDITOR** launch. Currently contains 2 active records (`home-hero`, `local-hero-test`).
- **Pages (`/pages/all`)**: Multi-slot page builder (currently 0 pages).
- **Specifications (`/screens`)**: Screen/slot metadata definitions (currently 0 screens).
- **Components (`/components`)**: Registered reusable component definitions (currently 0 components).
- **Templates (`/templates`)**: Houses `Library` (11 unlocked Summer Collection templates: `summer-hero`, `comfort-hero`, `new-arrivals`, `category-grid`, `five-categories`, `style-showcase`, `editorial-columns`, `countdown-banner`, `video-hero`, etc.) and `Custom Library` (`Custom Dynamic Hero Banner`, `Next.js Local Hero`).
- **Media (`/media`) & Assets (`/contents`)**: Uploaded images/videos and reusable assets.
- **E-Commerce (`/categories`, `/products`)**: Catalog sync/management.
- **Configuration (`/configuration/consumer`)**: Includes `API Keys`, `URL Management`, `Live Editor`, `NextJS Config`, `Webhooks`, `SSO Config`, `Activity Logs`.

## 3. Documentation vs. Installed SDK Comparison

- **Docs vs. `@bildit-platform/nextjs@0.7.6`**:
  - `urban-avenue-storefront` imported `@bildit-platform/nextjs/middleware`, which does **not** exist in `@bildit-platform/nextjs@0.7.6` (`package.json` `exports` only exposes `"."`).
  - In `@bildit-platform/nextjs@0.7.6`, `enhanceMiddlewareWithBildit` and `createBilditMiddleware` are exported from the root `"@bildit-platform/nextjs"` entry.
- **Free Trial Production Behavior**: Per BILDIT docs, on a trial plan the public production endpoint returns empty banner arrays while the Live Editor uses a `postMessage` preview channel — making `SlotPlaceholder` fallbacks essential.
