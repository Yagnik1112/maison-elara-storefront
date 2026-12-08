"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  sectionLabel?: string;
  title?: string;
  description?: string;
  defaultOpenIndex?: number;
  backgroundColor?: string;
  items?: FaqItem[];
}

const DEFAULT_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How is sizing determined across Maison Elara collections?",
    answer:
      "Sample Policy — Our silhouettes are tailored to a refined European fit. Detailed garment measurements and fit notes are provided on every product page.",
  },
  {
    question: "What are your shipping timelines and complimentary thresholds?",
    answer:
      "Sample Policy — Orders placed before 2:00 PM EST dispatch the same business day. Express complimentary shipping applies on orders over \$250.",
  },
  {
    question: "What is your return and exchange policy?",
    answer:
      "Sample Policy — Unworn garments with original atelier tags may be returned or exchanged within 21 days of delivery.",
  },
  {
    question: "How should I care for silk and virgin wool pieces?",
    answer:
      "Sample Policy — We recommend specialist dry cleaning or gentle cold hand-washing with pH-neutral silk detergent, laid flat to dry away from direct heat.",
  },
];

export function FaqSection({
  sectionLabel = "CLIENT CARE (SAMPLE POLICIES)",
  title = "Frequently Asked Questions",
  description = "Everything you need to know about atelier sizing, garment care, shipping, and returns. Policy copy shown here is demonstration content.",
  defaultOpenIndex = 0,
  backgroundColor = "#f4efe8",
  items = DEFAULT_FAQ_ITEMS,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    defaultOpenIndex >= 0 && defaultOpenIndex < items.length
      ? defaultOpenIndex
      : 0,
  );

  return (
    <section
      id="faq"
      className="w-full border-t border-[#dfd8ce] py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Left Intro */}
        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#6e675f] uppercase">
            {sectionLabel}
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-normal text-[#181716] sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6e675f]">
            {description}
          </p>
        </div>

        {/* Right Accordion */}
        <div className="divide-y divide-[#dfd8ce] border-y border-[#dfd8ce] lg:col-span-7">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={`${item.question}-${idx}`} className="py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-editorial text-xl text-[#181716]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#6e675f] transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#181716]" : ""
                    }`}
                  />
                </button>
                {isOpen ? (
                  <p className="mt-3 pr-8 text-sm leading-relaxed text-[#6e675f]">
                    {item.answer}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
