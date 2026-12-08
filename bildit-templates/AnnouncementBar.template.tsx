"use client";

import React from "react";

// group { Content }
const text = $(text:String="Complimentary express shipping on orders over $250 — Autumn / Winter Atelier");
const linkLabel = $(linkLabel:String="Explore New Arrivals");
const linkUrl = $(linkUrl:String="#featured-pieces");
// endgroup

// group { Appearance }
const backgroundColor = $(backgroundColor:Color="#181716");
const textColor = $(textColor:Color="#faf8f5");
const visible = $(visible:Boolean=true);
// endgroup

export default function AnnouncementBarTemplate() {
  if (!visible) return null;

  return (
    <div
      className="w-full border-b border-white/10 px-4 py-2.5 text-center text-xs tracking-[0.14em] uppercase"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span className="font-normal">{text}</span>
        {linkLabel ? (
          <a
            href={linkUrl || "#featured-pieces"}
            className="underline underline-offset-4 transition-opacity hover:opacity-75"
          >
            {linkLabel}
          </a>
        ) : null}
      </div>
    </div>
  );
}
