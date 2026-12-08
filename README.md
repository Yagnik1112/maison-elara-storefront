# Maison Elara Storefront — BILDIT VXE + Shopify Headless POC

A clean, scalable Next.js App Router storefront built for the **BILDIT Partner Proof of Concept**, pairing a **Maison Elara** editorial fashion storefront with **Shopify Headless Storefront API** (`urban-avenue-aloxjw90.myshopify.com`) and **BILDIT Visual Experience Engine (VXE)**.

## Tech Stack

- **Framework**: Next.js 15 (`App Router`, `force-dynamic`)
- **UI**: React 19, TypeScript, Tailwind CSS v4, `lucide-react`
- **CMS / Visual Editor**: `@bildit-platform/nextjs` (`^0.7.2`), `@bildit-platform/nextjs-api` (`^0.5.2`)
- **Commerce**: Shopify Storefront GraphQL API (server-only client + `/api/shopify` proxy)

## Project Structure

```text
maison-elara-storefront/
├── bildit-templates/                 # BILDIT VXE template source files ($(...) syntax)
├── src/
│   ├── app/
│   │   ├── api/shopify/route.ts      # Server-side Shopify proxy for dynamic BILDIT sections
│   │   ├── globals.css               # Maison Elara ivory/cream/charcoal theme tokens
│   │   ├── layout.tsx                # RootLayout with BilditDependenciesProvider & global slots
│   │   └── page.tsx                  # Homepage with SlotPlaceholder + Shopify SSR data
│   ├── components/
│   │   ├── bildit/BilditDependenciesProvider.tsx
│   │   ├── sections/                 # All 10 Maison Elara homepage sections
│   │   └── index.tsx                 # Barrel export for @/components in BILDIT templates
│   ├── lib/media.ts                  # Media object ({ url, alt } | string) & href helpers
│   ├── middleware.ts                 # enhanceMiddlewareWithBildit + x-pathname
│   └── services/
│       ├── bildit.ts                 # RemoteConnector server-side fetcher
│       └── shopify.ts                # Server-only Shopify Storefront API client
└── .env.example                      # Placeholder environment variables
```

## Quick Start (PowerShell)

```powershell
cd C:\Users\dds20\OneDrive\Desktop\BILDIT-POC\maison-elara-storefront
Copy-Item .env.example .env.local
# Populate BILDIT_API_KEY and SHOPIFY_STOREFRONT_ACCESS_TOKEN in .env.local
npm install
npm run dev
```

The app runs on **`http://localhost:3001`** (avoiding port `3000` conflict with `urban-avenue-storefront`).

## Documentation Index

- [CLIENT-REQUIREMENTS.md](./CLIENT-REQUIREMENTS.md) — Analysis of the 4 BILDIT client/partner PDFs
- [BILDIT-RESEARCH.md](./BILDIT-RESEARCH.md) — Live BILDIT workspace, plan limits, modules, and SDK comparison
- [TEMPLATE-ARCHITECTURE.md](./TEMPLATE-ARCHITECTURE.md) — BILDIT `$(...)` syntax, field types, and slot mapping
- [SHOPIFY-INTEGRATION.md](./SHOPIFY-INTEGRATION.md) — Shopify Storefront API integration & Approach A vs B
- [BILDIT-SETUP-GUIDE.md](./BILDIT-SETUP-GUIDE.md) — Local dev, public HTTPS hosting, and BILDIT registration steps
- [ISSUE-LOG.md](./ISSUE-LOG.md) — Technical issues, root causes, and platform limitations
- [TESTING-CHECKLIST.md](./TESTING-CHECKLIST.md) — Verification results (build, responsive, Shopify, BILDIT)
- [CLIENT-FEEDBACK.md](./CLIENT-FEEDBACK.md) — POC readiness and developer experience feedback
- [CLIENT-QUESTIONS.md](./CLIENT-QUESTIONS.md) — Open technical questions for Josh & BILDIT engineering
