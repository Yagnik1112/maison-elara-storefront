import React from "react";
import { SlotPlaceholder } from "@bildit-platform/nextjs";
import {
  getCollections,
  getProducts,
  type ShopifyCollection,
  type ShopifyProduct,
} from "@/services/shopify";
import {
  FaqSection,
  FeaturedPieces,
  HeroBanner,
  ImageWithText,
  NewsletterSection,
  ShopByCollection,
  Testimonials,
} from "@/components";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let collections: ShopifyCollection[] = [];
  let products: ShopifyProduct[] = [];

  try {
    const [collectionsData, productsData] = await Promise.all([
      getCollections(6, 8),
      getProducts(8),
    ]);
    collections = collectionsData;
    products = productsData;
  } catch (error) {
    console.warn("[Shopify] Failed to preload storefront data:", error);
  }

  return (
    <main className="flex w-full flex-col">
      {/* Section 3 — Full-Width Hero Banner */}
      <SlotPlaceholder
        slotId="homepage-hero"
        fallback={<HeroBanner />}
      />

      {/* Section 4 — Shop by Collection (Asymmetric 1 + 2 Grid) */}
      <SlotPlaceholder
        slotId="homepage-collections"
        fallback={<ShopByCollection collections={collections} />}
      />

      {/* Section 5 — Featured Pieces (8-Product Shopify Grid) */}
      <SlotPlaceholder
        slotId="homepage-featured-products"
        fallback={<FeaturedPieces products={products} />}
      />

      {/* Section 6 — Image with Text ("Designed for Every Moment") */}
      <SlotPlaceholder
        slotId="homepage-editorial"
        fallback={<ImageWithText />}
      />

      {/* Section 7 — Testimonials ("Worn & Loved") */}
      <SlotPlaceholder
        slotId="homepage-testimonials"
        fallback={<Testimonials />}
      />

      {/* Section 8 — Frequently Asked Questions */}
      <SlotPlaceholder
        slotId="homepage-faq"
        fallback={<FaqSection />}
      />

      {/* Section 9 — Newsletter ("Join the Atelier List") */}
      <SlotPlaceholder
        slotId="homepage-newsletter"
        fallback={<NewsletterSection />}
      />
    </main>
  );
}
