"use client";

import React from "react";

// group { Branding }
const brandName = $(brandName:String="MAISON ELARA");
const brandDescription = $(brandDescription:String="Modern editorial womenswear powered by Shopify Headless Commerce and BILDIT Visual Experience Engine.");
// endgroup

// group { Styling }
const backgroundColor = $(backgroundColor:Color="#181716");
const textColor = $(textColor:Color="#faf8f5");
// endgroup

export default function FooterTemplate() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full border-t border-white/10 pt-16 pb-10"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-editorial text-2xl tracking-[0.22em]">
              {brandName}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed opacity-70">
              {brandDescription}
            </p>
            <p className="mt-4 text-[11px] tracking-[0.12em] uppercase opacity-55">
              Commerce Backend: urban-avenue-aloxjw90.myshopify.com
            </p>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-xs opacity-85">
              <li><a href="#featured-pieces" className="hover:opacity-65">New Arrivals</a></li>
              <li><a href="#shop-by-collection" className="hover:opacity-65">Collections</a></li>
              <li><a href="#featured-pieces" className="hover:opacity-65">Featured Pieces</a></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">Client Care</h3>
            <ul className="mt-4 space-y-2.5 text-xs opacity-85">
              <li><a href="#faq" className="hover:opacity-65">Frequently Asked Questions</a></li>
              <li><a href="#newsletter" className="hover:opacity-65">Atelier Invitations</a></li>
              <li><span className="opacity-60">Demo Storefront — BILDIT Partner POC</span></li>
            </ul>
          </div>
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase opacity-60">Connect &amp; Policies</h3>
            <ul className="mt-4 space-y-2.5 text-xs opacity-85">
              <li>
                <a
                  href="https://urban-avenue-aloxjw90.myshopify.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-65"
                >
                  Shopify Storefront
                </a>
              </li>
              <li><span className="opacity-60">Privacy &amp; Terms — Demo</span></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[11px] opacity-60 sm:flex-row sm:items-center">
          <p>© {year} {brandName}. Built for BILDIT VXE Partner POC.</p>
          <div className="flex items-center gap-3 tracking-[0.14em] uppercase">
            <span>Visa</span><span>·</span><span>Mastercard</span><span>·</span><span>Amex</span><span>·</span><span>Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
