# BILDIT Template & Slot Architecture

## 1. Verified BILDIT Template Syntax (from Live Library Source Code)

BILDIT templates are React/TSX modules compiled by the BILDIT engine with a special `$(...)` variable declaration syntax and `// group { ... }` metadata comments:

```tsx
"use client";
import React from "react";
import { HeroBanner } from "@/components";

// group { Content }
const heading = $(heading:String="Default Heading");
// endgroup

// group { Media }
const desktopImage = $(desktopImage:Image={ url: "https://...", alt: "..." });
// endgroup
```

### Supported Field Types Observed in Live Templates

| Type | Default Value Syntax | Observed In |
| :--- | :--- | :--- |
| `String` | `'text'` or `"text"` | `video-hero`, `category-grid`, `Custom Dynamic Hero Banner` |
| `RichText` | `{ text: "...", color: "#..." }` | `summer-hero`, `video-hero`, `new-arrivals` |
| `Color` | `'#1e1e1e'` | `summer-hero`, `video-hero`, `countdown-banner` |
| `Image` | `{ url: "https://...", alt: "..." }` | `video-hero`, `category-grid`, `countdown-banner` |
| `ImageOrVideo` | `{ url: "https://...", alt: "..." }` | `video-hero` |
| `Boolean` | `true` / `false` | `countdown-banner` |
| `Number` | `3` | `new-arrivals` |
| `Dropdown[A\|B\|C]` | `"A"` | Custom Hero templates (`sectionHeight`, `contentAlignment`) |

> **Important Limitation**: BILDIT `$(...)` templates do **not** natively support dynamic repeatable arrays. Multi-item sections (such as `category-grid`, `new-arrivals`, `editorial-columns`, `Testimonials`, and `FaqSection`) use numbered variable groups (`first*`, `second*`, `third*`).

## 2. Homepage Slot Mapping

| Section | Slot ID | Local Component | BILDIT Template | Shopify Data |
| :--- | :--- | :--- | :--- | :--- |
| 1. Announcement Bar | `announcement-bar` | `AnnouncementBar` | `AnnouncementBar.template.tsx` | None |
| 2. Header & Nav | *(Layout)* | `Header` | Static/Props | Collection anchors |
| 3. Hero Banner | `homepage-hero` | `HeroBanner` | `HeroBanner.template.tsx` | None |
| 4. Shop by Collection | `homepage-collections` | `ShopByCollection` | `ShopByCollection.template.tsx` | `getCollections` / `/api/shopify` |
| 5. Featured Pieces | `homepage-featured-products` | `FeaturedPieces` | `FeaturedPieces.template.tsx` | `getProducts` / `/api/shopify` |
| 6. Image with Text | `homepage-editorial` | `ImageWithText` | `ImageWithText.template.tsx` | None |
| 7. Testimonials | `homepage-testimonials` | `Testimonials` | `Testimonials.template.tsx` | None (Demo) |
| 8. FAQ | `homepage-faq` | `FaqSection` | `FaqSection.template.tsx` | None (Demo) |
| 9. Newsletter | `homepage-newsletter` | `NewsletterSection` | `NewsletterSection.template.tsx` | None (Demo) |
| 10. Footer | `layout-footer` | `Footer` | `Footer.template.tsx` | Store domain |
| Global Styles | `global-styles` | `StylePlaceholder` | Optional CSS slot | None |
