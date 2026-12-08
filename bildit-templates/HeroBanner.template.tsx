"use client";

import React from "react";

// group { Content }
const promotionalLabel = $(promotionalLabel:String="AUTUMN / WINTER ATELIER");
const heading = $(heading:String="Effortless Tailoring for Quietly Confident Days");
const description = $(description:String="Discover fluid silk dresses, sculpted wool coats, and refined wardrobe essentials crafted in small-batch ateliers.");
// endgroup

// group { Media }
const desktopImage = $(desktopImage:Image={ url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=85", alt: "Maison Elara Autumn Winter editorial campaign" });
const mobileImage = $(mobileImage:Image={ url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=960&q=85", alt: "Maison Elara mobile editorial look" });
// endgroup

// group { Buttons }
const primaryButtonLabel = $(primaryButtonLabel:String="Shop the Collection");
const primaryButtonUrl = $(primaryButtonUrl:String="#featured-pieces");
const secondaryButtonLabel = $(secondaryButtonLabel:String="Explore Lookbook");
const secondaryButtonUrl = $(secondaryButtonUrl:String="#shop-by-collection");
// endgroup

// group { Appearance }
const overlayColor = $(overlayColor:Color="#181716");
const overlayOpacity = $(overlayOpacity:Number=0.42);
const textColor = $(textColor:Color="#faf8f5");
// endgroup

// group { Layout & Visibility }
const contentAlignment = $(contentAlignment:String="Left");
const sectionHeight = $(sectionHeight:String="Standard");
const visible = $(visible:Boolean=true);
// endgroup

export default function MaisonElaraHeroTemplate() {
  if (!visible) return null;

  const desktopSrc = (typeof desktopImage === "string" ? desktopImage : desktopImage?.url) || "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=85";
  const mobileSrc = (typeof mobileImage === "string" ? mobileImage : mobileImage?.url) || desktopSrc;
  const altText = (typeof desktopImage === "object" && desktopImage?.alt) || "Maison Elara Autumn Winter editorial campaign";

  const heightClass =
    sectionHeight === "Compact"
      ? "min-h-[460px] md:min-h-[520px]"
      : sectionHeight === "Tall"
        ? "min-h-[640px] md:min-h-[760px] lg:min-h-[840px]"
        : "min-h-[560px] md:min-h-[660px] lg:min-h-[720px]";

  const alignWrapper =
    contentAlignment === "Center"
      ? "justify-center text-center"
      : contentAlignment === "Right"
        ? "justify-end text-right"
        : "justify-start text-left";

  const alignStack =
    contentAlignment === "Center"
      ? "items-center mx-auto"
      : contentAlignment === "Right"
        ? "items-end ml-auto"
        : "items-start";

  const alignActions =
    contentAlignment === "Center"
      ? "justify-center"
      : contentAlignment === "Right"
        ? "justify-end"
        : "justify-start";

  const clampedOpacity = Math.min(Math.max(Number(overlayOpacity) || 0, 0), 0.9);

  return (
    <section className={`relative flex w-full items-end overflow-hidden bg-[#181716] ${heightClass}`}>
      <img
        src={desktopSrc}
        alt={altText}
        className="absolute inset-0 hidden h-full w-full object-cover object-center md:block"
      />
      <img
        src={mobileSrc}
        alt={altText}
        className="absolute inset-0 block h-full w-full object-cover object-center md:hidden"
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: overlayColor, opacity: clampedOpacity }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

      <div className={`relative z-10 mx-auto flex w-full max-w-7xl px-6 py-16 sm:px-10 md:py-24 lg:px-12 ${alignWrapper}`}>
        <div className={`flex max-w-2xl flex-col gap-5 ${alignStack}`} style={{ color: textColor }}>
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

          <div className={`mt-2 flex flex-wrap gap-3.5 ${alignActions}`}>
            {primaryButtonLabel ? (
              <a
                href={primaryButtonUrl || "#featured-pieces"}
                className="inline-flex items-center justify-center border border-[#faf8f5] bg-[#faf8f5] px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#181716] uppercase transition-colors hover:bg-transparent hover:text-[#faf8f5]"
              >
                {primaryButtonLabel}
              </a>
            ) : null}
            {secondaryButtonLabel ? (
              <a
                href={secondaryButtonUrl || "#shop-by-collection"}
                className="inline-flex items-center justify-center border border-white/60 bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#faf8f5] uppercase transition-colors hover:border-[#faf8f5] hover:bg-white/10"
              >
                {secondaryButtonLabel}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
