"use client";

import React, { useEffect, useState } from "react";

// group { Content }
const sectionLabel = $(sectionLabel:String="LIVE SHOPIFY CATALOG");
const heading = $(heading:String="Featured Pieces");
const description = $(description:String="Timeless silhouettes crafted in natural silk, cashmere, and structured virgin wool — synced directly from our Shopify Headless store.");
const viewAllLabel = $(viewAllLabel:String="View All Pieces");
const viewAllUrl = $(viewAllUrl:String="#featured-pieces");
// endgroup

// group { Shopify Collection }
const collectionHandle = $(collectionHandle:String="all");
const productCount = $(productCount:Number=8);
// endgroup

// group { Layout & Styling }
const columns = $(columns:String="4");
const backgroundColor = $(backgroundColor:Color="#faf8f5");
// endgroup

export default function FeaturedPiecesTemplate() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const count = Math.min(Math.max(Number(productCount) || 8, 1), 16);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const handle = (collectionHandle || "all").trim();
    fetch(`/api/shopify?type=products&collection=${encodeURIComponent(handle)}&limit=${count}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled) {
          setProducts((data?.products || []).slice(0, count));
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [collectionHandle, count]);

  const gridClass =
    columns === "2"
      ? "grid-cols-1 sm:grid-cols-2"
      : columns === "3"
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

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
            <a
              href={viewAllUrl || "#featured-pieces"}
              className="inline-flex w-fit items-center justify-center border border-[#181716] px-6 py-3 text-xs font-medium tracking-[0.16em] text-[#181716] uppercase transition-colors hover:bg-[#181716] hover:text-[#faf8f5]"
            >
              {viewAllLabel}
            </a>
          ) : null}
        </div>

        {loading ? (
          <div className={`grid gap-6 ${gridClass}`}>
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className="animate-pulse border border-[#dfd8ce] bg-[#f4efe8]">
                <div className="aspect-[3/4] w-full bg-[#e7dfd4]" />
                <div className="space-y-2 p-4">
                  <div className="h-3 w-1/3 bg-[#e7dfd4]" />
                  <div className="h-4 w-3/4 bg-[#e7dfd4]" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={`grid gap-x-5 gap-y-9 sm:gap-x-6 ${gridClass}`}>
            {products.map((product) => {
              const price = product.priceRange?.minVariantPrice;
              const formattedPrice = price
                ? `$${Number.parseFloat(price.amount).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                : "";
              return (
                <article key={product.id} className="group flex flex-col">
                  <a
                    href={`/products/${product.handle}`}
                    className="relative aspect-[3/4] w-full overflow-hidden border border-[#dfd8ce] bg-[#f4efe8]"
                  >
                    {product.featuredImage?.url ? (
                      <img
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText || product.title}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    ) : null}
                  </a>
                  <div className="mt-3.5 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] text-[#6e675f] uppercase">
                      <span>{product.productType || product.vendor || "Atelier"}</span>
                      <span>{product.availableForSale ? "In Stock" : "Unavailable"}</span>
                    </div>
                    <a
                      href={`/products/${product.handle}`}
                      className="font-editorial text-lg leading-snug text-[#181716] transition-opacity group-hover:opacity-75"
                    >
                      {product.title}
                    </a>
                    <div className="mt-0.5 text-xs font-medium text-[#2c2926]">
                      {formattedPrice}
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
