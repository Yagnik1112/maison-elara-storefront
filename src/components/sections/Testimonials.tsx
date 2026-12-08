"use client";

import React from "react";
import { Star } from "lucide-react";
import { type MediaInput, resolveMediaUrl } from "@/lib/media";

export interface TestimonialItem {
  quote: string;
  customerName: string;
  rating: number;
  image?: MediaInput;
}

export interface TestimonialsProps {
  sectionLabel?: string;
  heading?: string;
  cardCount?: number;
  backgroundColor?: string;
  items?: TestimonialItem[];
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Demo Review — The drape of the silk slip dress feels custom-tailored. It transitions seamlessly from daytime gallery visits to evening dinner.",
    customerName: "Camille Laurent (Sample Client)",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "Demo Review — Exceptional attention to seam finishing and fabric weight. The structured wool coat has become my daily autumn staple.",
    customerName: "Elena Vance (Sample Client)",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
  },
  {
    quote:
      "Demo Review — Minimalist, timeless, and remarkably comfortable. Every piece pairs effortlessly with the rest of my capsule wardrobe.",
    customerName: "Sora Takahashi (Sample Client)",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80",
  },
];

export function Testimonials({
  sectionLabel = "CLIENT NOTES (DEMO CONTENT)",
  heading = "Worn & Loved",
  cardCount = 3,
  backgroundColor = "#faf8f5",
  items = DEFAULT_TESTIMONIALS,
}: TestimonialsProps) {
  const count = Math.min(Math.max(Number(cardCount) || 3, 1), items.length);
  const visibleItems = items.slice(0, count);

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
            const avatarUrl = resolveMediaUrl(
              item.image,
              DEFAULT_TESTIMONIALS[index % DEFAULT_TESTIMONIALS.length].image as string,
            );
            const stars = Math.min(Math.max(Math.round(item.rating || 5), 1), 5);

            return (
              <figure
                key={`${item.customerName}-${index}`}
                className="flex flex-col justify-between border border-[#dfd8ce] bg-[#f4efe8]/60 p-7"
              >
                <div>
                  <div
                    className="mb-4 flex items-center gap-1 text-[#181716]"
                    aria-label={`${stars} out of 5 stars`}
                  >
                    {Array.from({ length: stars }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#181716] stroke-[#181716]"
                      />
                    ))}
                  </div>
                  <blockquote className="font-editorial text-lg leading-relaxed text-[#2c2926]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-[#dfd8ce] pt-4">
                  <img
                    src={avatarUrl}
                    alt={item.customerName}
                    className="h-10 w-10 rounded-full border border-[#dfd8ce] object-cover"
                  />
                  <div>
                    <p className="text-xs font-medium tracking-[0.08em] text-[#181716] uppercase">
                      {item.customerName}
                    </p>
                    <p className="text-[11px] text-[#6e675f]">
                      Demonstration Review
                    </p>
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
