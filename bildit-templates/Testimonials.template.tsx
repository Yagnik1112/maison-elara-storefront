"use client";

import React from "react";

// group { Section }
const sectionLabel = $(sectionLabel:String="CLIENT NOTES — DEMO CONTENT");
const heading = $(heading:String="Worn & Loved");
const cardCount = $(cardCount:Number=3);
const backgroundColor = $(backgroundColor:Color="#faf8f5");
// endgroup

// group { Testimonial 1 }
const firstQuote = $(firstQuote:String="Demo Review — The drape of the silk slip dress feels custom-tailored. It transitions seamlessly from daytime gallery visits to evening dinner.");
const firstName = $(firstName:String="Camille Laurent — Sample Client");
const firstRating = $(firstRating:Number=5);
const firstImage = $(firstImage:Image={ url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", alt: "Camille Laurent" });
// endgroup

// group { Testimonial 2 }
const secondQuote = $(secondQuote:String="Demo Review — Exceptional attention to seam finishing and fabric weight. The structured wool coat has become my daily autumn staple.");
const secondName = $(secondName:String="Elena Vance — Sample Client");
const secondRating = $(secondRating:Number=5);
const secondImage = $(secondImage:Image={ url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80", alt: "Elena Vance" });
// endgroup

// group { Testimonial 3 }
const thirdQuote = $(thirdQuote:String="Demo Review — Minimalist, timeless, and remarkably comfortable. Every piece pairs effortlessly with the rest of my capsule wardrobe.");
const thirdName = $(thirdName:String="Sora Takahashi — Sample Client");
const thirdRating = $(thirdRating:Number=5);
const thirdImage = $(thirdImage:Image={ url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80", alt: "Sora Takahashi" });
// endgroup

export default function TestimonialsTemplate() {
  const allItems = [
    { quote: firstQuote, customerName: firstName, rating: firstRating, image: firstImage },
    { quote: secondQuote, customerName: secondName, rating: secondRating, image: secondImage },
    { quote: thirdQuote, customerName: thirdName, rating: thirdRating, image: thirdImage },
  ];
  const count = Math.min(Math.max(Number(cardCount) || 3, 1), allItems.length);
  const visibleItems = allItems.slice(0, count);

  return (
    <section
      className="w-full border-t border-[#dfd8ce] py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-12 text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#6e675f] uppercase">
            {sectionLabel}
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-normal text-[#181716] sm:text-4xl">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item, index) => {
            const avatarUrl = (typeof item.image === "string" ? item.image : item.image?.url) || "";
            const stars = Math.min(Math.max(Math.round(Number(item.rating) || 5), 1), 5);
            return (
              <figure
                key={`${item.customerName}-${index}`}
                className="flex flex-col justify-between border border-[#dfd8ce] bg-[#f4efe8]/60 p-7"
              >
                <div>
                  <div className="mb-4 text-xs tracking-widest text-[#181716]">
                    {"★".repeat(stars)}
                  </div>
                  <blockquote className="font-editorial text-lg leading-relaxed text-[#2c2926]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-[#dfd8ce] pt-4">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt={item.customerName}
                      className="h-10 w-10 rounded-full border border-[#dfd8ce] object-cover"
                    />
                  ) : null}
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] text-[#181716] uppercase">
                      {item.customerName}
                    </p>
                    <p className="text-[11px] text-[#6e675f]">Demonstration Review</p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
