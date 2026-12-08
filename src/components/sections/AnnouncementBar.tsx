"use client";

import React from "react";
import Link from "next/link";
import { resolveSafeHref } from "@/lib/media";

export interface AnnouncementBarProps {
  text?: string;
  linkLabel?: string;
  linkUrl?: string;
  backgroundColor?: string;
  textColor?: string;
  visible?: boolean;
}

export function AnnouncementBar({
  text = "Complimentary express shipping on orders over \$250 — Autumn / Winter Atelier",
  linkLabel = "Explore New Arrivals",
  linkUrl = "#featured-pieces",
  backgroundColor = "#181716",
  textColor = "#faf8f5",
  visible = true,
}: AnnouncementBarProps) {
  if (!visible) return null;

  const safeHref = resolveSafeHref(linkUrl, "#featured-pieces");

  return (
    <div
      className="w-full border-b border-white/10 px-4 py-2.5 text-center text-xs tracking-[0.14em] uppercase"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span className="font-normal">{text}</span>
        {linkLabel ? (
          <Link
            href={safeHref}
            className="underline underline-offset-4 transition-opacity hover:opacity-75"
          >
            {linkLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
