"use client";

import React, { useState } from "react";

export interface NewsletterSectionProps {
  label?: string;
  heading?: string;
  description?: string;
  emailPlaceholder?: string;
  buttonLabel?: string;
  backgroundColor?: string;
  textColor?: string;
}

export function NewsletterSection({
  label = "PRIVATE INVITATIONS",
  heading = "Join the Atelier List",
  description = "Receive early access to seasonal lookbooks, private trunk shows, and limited small-batch releases.",
  emailPlaceholder = "Enter your email address",
  buttonLabel = "Subscribe",
  backgroundColor = "#faf8f5",
  textColor = "#181716",
}: NewsletterSectionProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section
      id="newsletter"
      className="w-full border-t border-[#dfd8ce] py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        {label ? (
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase opacity-70">
            {label}
          </p>
        ) : null}

        <h2 className="font-editorial mt-2 text-3xl font-normal sm:text-4xl">
          {heading}
        </h2>

        {description ? (
          <p className="mt-3 text-sm leading-relaxed opacity-75">
            {description}
          </p>
        ) : null}

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={emailPlaceholder}
            aria-label="Email address"
            className="w-full flex-1 border border-[#dfd8ce] bg-white px-4 py-3.5 text-sm text-[#181716] placeholder-[#6e675f] focus:border-[#181716] focus:outline-none"
          />
          <button
            type="submit"
            className="border border-[#181716] bg-[#181716] px-8 py-3.5 text-xs font-medium tracking-[0.16em] text-[#faf8f5] uppercase transition-colors hover:bg-transparent hover:text-[#181716]"
          >
            {buttonLabel}
          </button>
        </form>

        {submitted ? (
          <p className="mt-3 text-xs text-[#2c2926]">
            Demo notice: This storefront form is in POC demonstration mode; no
            live email marketing provider is connected yet.
          </p>
        ) : (
          <p className="mt-3 text-[11px] opacity-60">
            Demo form — connect Klaviyo or Shopify Customer Marketing for live
            subscriptions.
          </p>
        )}
      </div>
    </section>
  );
}
