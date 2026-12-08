# Shopify Headless Integration

- **Store Domain**: `urban-avenue-aloxjw90.myshopify.com`
- **Channel**: Shopify Headless Sales Channel (Storefront GraphQL API)
- **Security**: `SHOPIFY_STOREFRONT_ACCESS_TOKEN` is read exclusively in `src/services/shopify.ts` (server-only, throws if imported in browser) and exposed safely via `src/app/api/shopify/route.ts`.

## Approach A vs. Approach B Comparison

| Criteria | Approach A: Next.js Direct Storefront API | Approach B: BILDIT Native E-Commerce Connector |
| :--- | :--- | :--- |
| **Data Freshness** | Real-time prices, variants, inventory, and compare-at prices directly from Shopify | Depends on BILDIT catalog sync (`E-Commerce -> Products / Categories`) |
| **Setup Complexity** | Immediate via `SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Requires configuring BILDIT E-Commerce sync in workspace |
| **Live Editor Control** | Merchant edits `collectionHandle`, `productCount`, `columns`, and styling in BILDIT; component fetches live products via `/api/shopify` | Native product/category picker inside BILDIT (when configured) |
| **Recommendation** | **Recommended for this POC** — guarantees 100% live Shopify accuracy while keeping presentation & collection selection editable in BILDIT | Worth evaluating once BILDIT engineering enables/demos the native Shopify connector for this sandbox |
