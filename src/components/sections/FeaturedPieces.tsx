"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { ShopifyProduct } from "@/services/shopify";
import { formatCurrency, resolveSafeHref } from "@/lib/media";

export interface FeaturedPiecesProps {
  sectionLabel?: string;
  heading?: string;
  description?: string;
  collectionHandle?: string;
  productCount?: number;
  columns?: "2" | "3" | "4";
  viewAllLabel?: string;
  viewAllUrl?: string;
  backgroundColor?: string;
  products?: ShopifyProduct[];
}

const GRID_COLUMNS: Record<string, string> = {
  "2": "grid-cols-1 sm:grid-cols-2",
  "3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

export function FeaturedPieces({
  sectionLabel = "LIVE SHOPIFY CATALOG",
  heading = "Featured Pieces",
  description = "Timeless silhouettes crafted in natural silk, cashmere, and structured virgin wool — synced directly from our Shopify Headless store.",
  collectionHandle = "all",
  productCount = 8,
  columns = "4",
  viewAllLabel = "View All Pieces",
  viewAllUrl = "/collections/all",
  backgroundColor = "#faf8f5",
  products: initialProducts = [],
}: FeaturedPiecesProps) {
  const [products, setProducts] = useState<ShopifyProduct[]>(initialProducts);
  const [loading, setLoading] = useState<boolean>(initialProducts.length === 0);

  const normalizedCount = Math.min(Math.max(Number(productCount) || 8, 1), 16);

  useEffect(() => {
    let cancelled = false;
    const handle = collectionHandle?.trim() || "all";

    // Skip client fetch only when we already received matching initialProducts for default "all".
    if (initialProducts.length > 0 && handle === "all") {
      setProducts(initialProducts.slice(0, normalizedCount));
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(
      `/api/shopify?type=products&collection=${encodeURIComponent(handle)}&limit=${normalizedCount}`,
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) {
          setProducts((data?.products ?? []).slice(0, normalizedCount));
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [collectionHandle, normalizedCount, initialProducts]);

  const gridClass = GRID_COLUMNS[columns] || GRID_COLUMNS["4"];

  return (
    <section
      id="featured-pieces"
      className="w-full border-t border-[#dfd8ce] py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            {sectionLabel ? (
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#6e675f] uppercase">
                {sectionLabel}
              </p>
            ) : null}
            <h2 className="font-editorial mt-1.5 text-3xl font-normal tracking-tight text-[#181716] sm:text-4xl">
              {heading}
            </h2>
            {description ? (
              <p className="mt-2.5 text-sm leading-relaxed text-[#6e675f]">
                {description}
              </p>
            ) : null}
          </div>

          {viewAllLabel ? (
            <Link
              href={resolveSafeHref(viewAllUrl, "#featured-pieces")}
              className="inline-flex w-fit items-center justify-center border border-[#181716] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#181716] uppercase transition-colors hover:bg-[#181716] hover:text-[#faf8f5]"
            >
              {viewAllLabel}
            </Link>
          ) : null}
        </div>

        {loading ? (
          <div className={`grid gap-6 ${gridClass}`}>
            {Array.from({ length: normalizedCount }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse border border-[#dfd8ce] bg-[#f4efe8]"
              >
                <div className="aspect-[3/4] w-full bg-[#e7dfd4]" />
                <div className="space-y-2 p-4">
                  <div className="h-3 w-1/3 bg-[#e7dfd4]" />
                  <div className="h-4 w-3/4 bg-[#e7dfd4]" />
                  <div className="h-3 w-1/4 bg-[#e7dfd4]" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="border border-dashed border-[#dfd8ce] bg-[#f4efe8] px-6 py-12 text-center">
            <p className="font-editorial text-xl text-[#181716]">
              No Shopify products available for collection &ldquo;{collectionHandle}&rdquo;
            </p>
            <p className="mt-2 text-xs text-[#6e675f]">
              Verify your <code>SHOPIFY_STORE_DOMAIN</code> and{" "}
              <code>SHOPIFY_STOREFRONT_ACCESS_TOKEN</code> in{" "}
              <code>.env.local</code> and ensure products are published to the
              Headless sales channel.
            </p>
          </div>
        ) : (
          <div className={`grid gap-x-5 gap-y-9 sm:gap-x-6 ${gridClass}`}>
            {products.map((product) => {
              const price = product.priceRange?.minVariantPrice;
              const compareAt = product.compareAtPriceRange?.minVariantPrice;
              const hasDiscount =
                compareAt &&
                Number.parseFloat(compareAt.amount) >
                  Number.parseFloat(price?.amount || "0");

              return (
                <article
                  key={product.id}
                  className="group flex flex-col"
                >
                  <Link
                    href={`/products/${product.handle}`}
                    className="relative aspect-[3/4] w-full overflow-hidden border border-[#dfd8ce] bg-[#f4efe8]"
                  >
                    {product.featuredImage?.url ? (
                      <img
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText || product.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs tracking-widest text-[#6e675f] uppercase">
                        No Image
                      </div>
                    )}

                    {!product.availableForSale ? (
                      <span className="absolute top-3 left-3 bg-[#181716]/85 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#faf8f5] uppercase">
                        Sold Out
                      </span>
                    ) : hasDiscount ? (
                      <span className="absolute top-3 left-3 bg-[#faf8f5]/95 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#181716] uppercase">
                        Sale
                      </span>
                    ) : null}
                  </Link>

                  <div className="mt-3.5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] text-[#6e675f] uppercase">
                      <span>{product.productType || product.vendor || "Atelier"}</span>
                      <span>
                        {product.availableForSale ? "In Stock" : "Unavailable"}
                      </span>
                    </div>

                    <Link
                      href={`/products/${product.handle}`}
                      className="font-editorial text-lg leading-snug text-[#181716] transition-opacity group-hover:opacity-75"
                    >
                      {product.title}
                    </Link>

                    <div className="mt-0.5 flex items-center gap-2 text-xs text-[#2c2926]">
                      <span className="font-medium">
                        {formatCurrency(price.amount, price.currencyCode)}
                      </span>
                      {hasDiscount ? (
                        <span className="text-[#6e675f] line-through">
                          {formatCurrency(
                            compareAt.amount,
                            compareAt.currencyCode,
                          )}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
