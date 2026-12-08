"use client";

import React from "react";
import Link from "next/link";
import {
  type MediaInput,
  resolveMediaAlt,
  resolveMediaUrl,
  resolveSafeHref,
} from "@/lib/media";

export type HeroContentAlignment = "Left" | "Center" | "Right";
export type HeroSectionHeight = "Compact" | "Standard" | "Tall";

export interface HeroBannerProps {
  promotionalLabel?: string;
  heading?: string;
  description?: string;
  desktopImage?: MediaInput;
  mobileImage?: MediaInput;
  primaryButtonLabel?: string;
  primaryButtonUrl?: string;
  secondaryButtonLabel?: string;
  secondaryButtonUrl?: string;
  overlayColor?: string;
  overlayOpacity?: number;
  textColor?: string;
  contentAlignment?: HeroContentAlignment;
  sectionHeight?: HeroSectionHeight;
  visible?: boolean;
}

const DEFAULT_DESKTOP_IMAGE =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=85";
const DEFAULT_MOBILE_IMAGE =
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=960&q=85";

const HEIGHT_CLASSES: Record<HeroSectionHeight, string> = {
  Compact: "min-h-[460px] md:min-h-[520px]",
  Standard: "min-h-[560px] md:min-h-[660px] lg:min-h-[720px]",
  Tall: "min-h-[640px] md:min-h-[760px] lg:min-h-[840px]",
};

const ALIGNMENT_CLASSES: Record<
  HeroContentAlignment,
  { wrapper: string; stack: string; actions: string }
> = {
  Left: {
    wrapper: "justify-start text-left",
    stack: "items-start",
    actions: "justify-start",
  },
  Center: {
    wrapper: "justify-center text-center",
    stack: "items-center mx-auto",
    actions: "justify-center",
  },
  Right: {
    wrapper: "justify-end text-right",
    stack: "items-end ml-auto",
    actions: "justify-end",
  },
};

export function HeroBanner({
  promotionalLabel = "AUTUMN / WINTER ATELIER",
  heading = "Effortless Tailoring for Quietly Confident Days",
  description = "Discover fluid silk dresses, sculpted wool coats, and refined wardrobe essentials crafted in small-batch ateliers.",
  desktopImage = DEFAULT_DESKTOP_IMAGE,
  mobileImage = DEFAULT_MOBILE_IMAGE,
  primaryButtonLabel = "Shop the Collection",
  primaryButtonUrl = "#featured-pieces",
  secondaryButtonLabel = "Explore Lookbook",
  secondaryButtonUrl = "#shop-by-collection",
  overlayColor = "#181716",
  overlayOpacity = 0.42,
  textColor = "#faf8f5",
  contentAlignment = "Left",
  sectionHeight = "Standard",
  visible = true,
}: HeroBannerProps) {
  if (!visible) return null;

  const desktopSrc = resolveMediaUrl(desktopImage, DEFAULT_DESKTOP_IMAGE);
  const mobileSrc = resolveMediaUrl(mobileImage, desktopSrc || DEFAULT_MOBILE_IMAGE);
  const altText = resolveMediaAlt(
    desktopImage,
    "Maison Elara Autumn Winter editorial campaign",
  );

  const clampedOpacity = Math.min(Math.max(Number(overlayOpacity) || 0, 0), 0.9);
  const heightClass = HEIGHT_CLASSES[sectionHeight] || HEIGHT_CLASSES.Standard;
  const align =
    ALIGNMENT_CLASSES[contentAlignment] || ALIGNMENT_CLASSES.Left;

  return (
    <section
      className={`relative flex w-full items-end overflow-hidden bg-[#181716] ${heightClass}`}
    >
      {/* Desktop Photography */}
      <img
        src={desktopSrc}
        alt={altText}
        className="absolute inset-0 hidden h-full w-full object-cover object-center md:block"
      />
      {/* Mobile Photography */}
      <img
        src={mobileSrc}
        alt={altText}
        className="absolute inset-0 block h-full w-full object-cover object-center md:hidden"
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: overlayColor,
          opacity: clampedOpacity,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

      {/* Editorial Copy */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-7xl px-6 py-16 sm:px-10 md:py-24 lg:px-12 ${align.wrapper}`}
      >
        <div
          className={`flex max-w-2xl flex-col gap-5 ${align.stack}`}
          style={{ color: textColor }}
        >
          {promotionalLabel ? (
            <span className="text-[11px] font-medium tracking-[0.26em] uppercase opacity-90">
              {promotionalLabel}
            </span>
          ) : null}

          <h1 className="font-editorial text-4xl leading-[1.06] font-normal tracking-tight sm:text-5xl md:text-6xl lg:text-[64px]">
            {heading}
          </h1>

          {description ? (
            <p className="max-w-xl text-sm leading-relaxed font-light opacity-90 sm:text-base">
              {description}
            </p>
          ) : null}

          <div className={`mt-2 flex flex-wrap gap-3.5 ${align.actions}`}>
            {primaryButtonLabel ? (
              <Link
                href={resolveSafeHref(primaryButtonUrl, "#featured-pieces")}
                className="inline-flex items-center justify-center border border-[#faf8f5] bg-[#faf8f5] px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#181716] uppercase transition-colors hover:bg-transparent hover:text-[#faf8f5]"
              >
                {primaryButtonLabel}
              </Link>
            ) : null}

            {secondaryButtonLabel ? (
              <Link
                href={resolveSafeHref(secondaryButtonUrl, "#shop-by-collection")}
                className="inline-flex items-center justify-center border border-white/60 bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#faf8f5] uppercase transition-colors hover:border-[#faf8f5] hover:bg-white/10"
              >
                {secondaryButtonLabel}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
