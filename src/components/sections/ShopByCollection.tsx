"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ShopifyCollection } from "@/services/shopify";
import { type MediaInput, resolveMediaUrl, resolveSafeHref } from "@/lib/media";

export interface CollectionCardOverride {
  label?: string;
  title?: string;
  description?: string;
  image?: MediaInput;
  url?: string;
}

export interface ShopByCollectionProps {
  sectionLabel?: string;
  heading?: string;
  collections?: ShopifyCollection[];
  primaryCard?: CollectionCardOverride;
  secondaryTopCard?: CollectionCardOverride;
  secondaryBottomCard?: CollectionCardOverride;
  overlayColor?: string;
  textAlignment?: "Left" | "Center";
  backgroundColor?: string;
}

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1000&q=85",
];

function buildCardData(
  shopifyCol: ShopifyCollection | undefined,
  override: CollectionCardOverride | undefined,
  fallbackIndex: number,
  defaultLabel: string,
  defaultTitle: string,
) {
  const imageSrc = resolveMediaUrl(
    override?.image,
    shopifyCol?.image?.url || FALLBACK_IMAGES[fallbackIndex],
  );
  const title = override?.title?.trim() || shopifyCol?.title || defaultTitle;
  const label = override?.label?.trim() || defaultLabel;
  const description =
    override?.description?.trim() || shopifyCol?.description || "";
  const url = resolveSafeHref(
    override?.url,
    shopifyCol ? `/collections/${shopifyCol.handle}` : "#featured-pieces",
  );

  return { imageSrc, title, label, description, url };
}

export function ShopByCollection({
  sectionLabel = "CURATED EDITS",
  heading = "Shop by Collection",
  collections: initialCollections = [],
  primaryCard,
  secondaryTopCard,
  secondaryBottomCard,
  overlayColor = "#181716",
  textAlignment = "Left",
  backgroundColor = "#faf8f5",
}: ShopByCollectionProps) {
  const [collections, setCollections] =
    useState<ShopifyCollection[]>(initialCollections);

  // When rendered dynamically inside BILDIT Live Editor without server props,
  // hydrate live Shopify collections via our server-side proxy route.
  useEffect(() => {
    if (initialCollections.length > 0) {
      setCollections(initialCollections);
      return;
    }

    let cancelled = false;
    fetch("/api/shopify?type=collections&limit=3")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.collections?.length) {
          setCollections(data.collections);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [initialCollections]);

  const card1 = buildCardData(
    collections[0],
    primaryCard,
    0,
    "01 / SIGNATURE",
    "Evening & Silk Dresses",
  );
  const card2 = buildCardData(
    collections[1],
    secondaryTopCard,
    1,
    "02 / OUTERWEAR",
    "Structured Tailoring",
  );
  const card3 = buildCardData(
    collections[2],
    secondaryBottomCard,
    2,
    "03 / ESSENTIALS",
    "Knitwear & Separates",
  );

  const alignClass =
    textAlignment === "Center"
      ? "items-center text-center"
      : "items-start text-left";

  return (
    <section
      id="shop-by-collection"
      className="w-full py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#6e675f] uppercase">
              {sectionLabel}
            </p>
            <h2 className="font-editorial mt-1.5 text-3xl font-normal tracking-tight text-[#181716] sm:text-4xl">
              {heading}
            </h2>
          </div>
          <Link
            href="#featured-pieces"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-[#181716] uppercase underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            View All Pieces
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Asymmetric 1 Large Left + 2 Stacked Right Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Large Primary Card */}
          <Link
            href={card1.url}
            className="group relative flex min-h-[420px] items-end overflow-hidden border border-[#dfd8ce] bg-[#e7dfd4] sm:min-h-[520px] lg:col-span-7 lg:min-h-[620px]"
          >
            <img
              src={card1.imageSrc}
              alt={card1.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-45"
              style={{ backgroundColor: overlayColor }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

            <div
              className={`relative z-10 flex w-full flex-col gap-2 p-7 text-[#faf8f5] sm:p-9 ${alignClass}`}
            >
              <span className="text-[10px] tracking-[0.24em] uppercase opacity-85">
                {card1.label}
              </span>
              <h3 className="font-editorial text-3xl font-normal sm:text-4xl">
                {card1.title}
              </h3>
              {card1.description ? (
                <p className="line-clamp-2 max-w-md text-xs leading-relaxed opacity-85 sm:text-sm">
                  {card1.description}
                </p>
              ) : null}
              <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase underline underline-offset-4">
                Explore Edit <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          {/* Two Stacked Secondary Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
            {[card2, card3].map((card) => (
              <Link
                key={card.label}
                href={card.url}
                className="group relative flex min-h-[290px] items-end overflow-hidden border border-[#dfd8ce] bg-[#e7dfd4] lg:min-h-[298px]"
              >
                <img
                  src={card.imageSrc}
                  alt={card.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-45"
                  style={{ backgroundColor: overlayColor }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                <div
                  className={`relative z-10 flex w-full flex-col gap-1.5 p-6 text-[#faf8f5] sm:p-7 ${alignClass}`}
                >
                  <span className="text-[10px] tracking-[0.24em] uppercase opacity-85">
                    {card.label}
                  </span>
                  <h3 className="font-editorial text-2xl font-normal sm:text-3xl">
                    {card.title}
                  </h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] tracking-[0.16em] uppercase underline underline-offset-4">
                    Shop Collection <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
