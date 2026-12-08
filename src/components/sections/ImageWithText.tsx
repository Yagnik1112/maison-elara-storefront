"use client";

import React from "react";
import Link from "next/link";
import {
  type MediaInput,
  resolveMediaAlt,
  resolveMediaUrl,
  resolveSafeHref,
} from "@/lib/media";

export interface ImageWithTextProps {
  label?: string;
  heading?: string;
  description?: string;
  image?: MediaInput;
  buttonLabel?: string;
  buttonUrl?: string;
  imagePosition?: "Left" | "Right";
  textAlignment?: "Left" | "Center";
  backgroundColor?: string;
  textColor?: string;
}

const DEFAULT_EDITORIAL_IMAGE =
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85";

export function ImageWithText({
  label = "ATELIER CRAFTSMANSHIP",
  heading = "Designed for Every Moment",
  description = "From dawn meetings to late-evening gallery openings, Maison Elara garments are cut from breathable Italian silks and double-faced wools that move effortlessly with you.",
  image = DEFAULT_EDITORIAL_IMAGE,
  buttonLabel = "Discover Our Story",
  buttonUrl = "#shop-by-collection",
  imagePosition = "Left",
  textAlignment = "Left",
  backgroundColor = "#f4efe8",
  textColor = "#181716",
}: ImageWithTextProps) {
  const imageSrc = resolveMediaUrl(image, DEFAULT_EDITORIAL_IMAGE);
  const imageAlt = resolveMediaAlt(image, "Maison Elara editorial atelier look");

  const isImageRight = imagePosition === "Right";
  const alignClass =
    textAlignment === "Center"
      ? "items-center text-center"
      : "items-start text-left";

  return (
    <section
      className="w-full border-t border-[#dfd8ce] py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Image Column */}
        <div
          className={`lg:col-span-6 ${isImageRight ? "lg:order-2" : "lg:order-1"}`}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#dfd8ce] bg-[#e7dfd4]">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* Text Column */}
        <div
          className={`flex flex-col gap-5 lg:col-span-6 ${isImageRight ? "lg:order-1" : "lg:order-2"} ${alignClass}`}
        >
          {label ? (
            <span className="text-[11px] font-medium tracking-[0.24em] uppercase opacity-70">
              {label}
            </span>
          ) : null}

          <h2 className="font-editorial max-w-lg text-3xl leading-tight font-normal sm:text-4xl lg:text-5xl">
            {heading}
          </h2>

          {description ? (
            <p className="max-w-lg text-sm leading-relaxed opacity-80 sm:text-base">
              {description}
            </p>
          ) : null}

          {buttonLabel ? (
            <Link
              href={resolveSafeHref(buttonUrl, "#shop-by-collection")}
              className="mt-2 inline-flex items-center justify-center border border-[#181716] bg-[#181716] px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#faf8f5] uppercase transition-colors hover:bg-transparent hover:text-[#181716]"
            >
              {buttonLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
