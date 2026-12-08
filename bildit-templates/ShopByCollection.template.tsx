"use client";

import React, { useEffect, useState } from "react";

// group { Section Header }
const sectionLabel = $(sectionLabel:String="CURATED EDITS");
const heading = $(heading:String="Shop by Collection");
// endgroup

// group { Primary Collection Card }
const primaryLabel = $(primaryLabel:String="01 / SIGNATURE");
const primaryTitle = $(primaryTitle:String="Evening & Silk Dresses");
const primaryDescription = $(primaryDescription:String="Fluid silhouettes cut from mulberry silk and satin.");
const primaryImage = $(primaryImage:Image={ url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85", alt: "Evening and Silk Dresses" });
const primaryUrl = $(primaryUrl:String="#featured-pieces");
// endgroup

// group { Secondary Top Card }
const secondaryTopLabel = $(secondaryTopLabel:String="02 / OUTERWEAR");
const secondaryTopTitle = $(secondaryTopTitle:String="Structured Tailoring");
const secondaryTopImage = $(secondaryTopImage:Image={ url: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=85", alt: "Structured Tailoring" });
const secondaryTopUrl = $(secondaryTopUrl:String="#featured-pieces");
// endgroup

// group { Secondary Bottom Card }
const secondaryBottomLabel = $(secondaryBottomLabel:String="03 / ESSENTIALS");
const secondaryBottomTitle = $(secondaryBottomTitle:String="Knitwear & Separates");
const secondaryBottomImage = $(secondaryBottomImage:Image={ url: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1000&q=85", alt: "Knitwear and Separates" });
const secondaryBottomUrl = $(secondaryBottomUrl:String="#featured-pieces");
// endgroup

// group { Styling }
const overlayColor = $(overlayColor:Color="#181716");
const textAlignment = $(textAlignment:String="Left");
const backgroundColor = $(backgroundColor:Color="#faf8f5");
// endgroup

export default function ShopByCollectionTemplate() {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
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
  }, []);

  const getUrl = (img, fallback) =>
    (typeof img === "string" ? img : img?.url) || fallback;

  const card1 = {
    label: primaryLabel,
    title: primaryTitle || collections[0]?.title || "Evening & Silk Dresses",
    description: primaryDescription || collections[0]?.description || "",
    image: getUrl(primaryImage, collections[0]?.image?.url || "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85"),
    url: primaryUrl || "#featured-pieces",
  };
  const card2 = {
    label: secondaryTopLabel,
    title: secondaryTopTitle || collections[1]?.title || "Structured Tailoring",
    image: getUrl(secondaryTopImage, collections[1]?.image?.url || "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1000&q=85"),
    url: secondaryTopUrl || "#featured-pieces",
  };
  const card3 = {
    label: secondaryBottomLabel,
    title: secondaryBottomTitle || collections[2]?.title || "Knitwear & Separates",
    image: getUrl(secondaryBottomImage, collections[2]?.image?.url || "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1000&q=85"),
    url: secondaryBottomUrl || "#featured-pieces",
  };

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
          <a
            href="#featured-pieces"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.16em] text-[#181716] uppercase underline underline-offset-4 transition-opacity hover:opacity-70"
          >
            View All Pieces →
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <a
            href={card1.url}
            className="group relative flex min-h-[420px] items-end overflow-hidden border border-[#dfd8ce] bg-[#e7dfd4] sm:min-h-[520px] lg:col-span-7 lg:min-h-[620px]"
          >
            <img
              src={card1.image}
              alt={card1.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-45"
              style={{ backgroundColor: overlayColor }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className={`relative z-10 flex w-full flex-col gap-2 p-7 text-[#faf8f5] sm:p-9 ${alignClass}`}>
              <span className="text-[10px] tracking-[0.24em] uppercase opacity-85">{card1.label}</span>
              <h3 className="font-editorial text-3xl font-normal sm:text-4xl">{card1.title}</h3>
              {card1.description ? (
                <p className="line-clamp-2 max-w-md text-xs leading-relaxed opacity-85 sm:text-sm">
                  {card1.description}
                </p>
              ) : null}
              <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase underline underline-offset-4">
                Explore Edit →
              </span>
            </div>
          </a>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
            {[card2, card3].map((card) => (
              <a
                key={card.label}
                href={card.url}
                className="group relative flex min-h-[290px] items-end overflow-hidden border border-[#dfd8ce] bg-[#e7dfd4] lg:min-h-[298px]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-45"
                  style={{ backgroundColor: overlayColor }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                <div className={`relative z-10 flex w-full flex-col gap-1.5 p-6 text-[#faf8f5] sm:p-7 ${alignClass}`}>
                  <span className="text-[10px] tracking-[0.24em] uppercase opacity-85">{card.label}</span>
                  <h3 className="font-editorial text-2xl font-normal sm:text-3xl">{card.title}</h3>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] tracking-[0.16em] uppercase underline underline-offset-4">
                    Shop Collection →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
