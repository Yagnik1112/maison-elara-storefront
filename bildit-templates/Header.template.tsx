"use client";

import React, { useState } from "react";

// group { Branding & Region }
const brandName = $(brandName:String="MAISON ELARA");
const regionLabel = $(regionLabel:String="UNITED STATES — USD $");
const showRegionSelector = $(showRegionSelector:Boolean=true);
// endgroup

// group { Utility Icons }
const showWishlist = $(showWishlist:Boolean=true);
const showAccount = $(showAccount:Boolean=true);
const bagCount = $(bagCount:Number=0);
// endgroup

// group { Navigation Links }
const nav1Label = $(nav1Label:String="Home");
const nav1Url = $(nav1Url:String="/");
const nav2Label = $(nav2Label:String="New Arrivals");
const nav2Url = $(nav2Url:String="#featured-pieces");
const nav3Label = $(nav3Label:String="Dresses");
const nav3Url = $(nav3Url:String="#shop-by-collection");
const nav4Label = $(nav4Label:String="Collections");
const nav4Url = $(nav4Url:String="#shop-by-collection");
const nav5Label = $(nav5Label:String="Shop All");
const nav5Url = $(nav5Url:String="#featured-pieces");
const nav6Label = $(nav6Label:String="The Atelier");
const nav6Url = $(nav6Url:String="#faq");
const nav7Label = $(nav7Label:String="Appointments");
const nav7Url = $(nav7Url:String="#newsletter");
// endgroup

// group { Styling }
const backgroundColor = $(backgroundColor:Color="#faf8f5");
const textColor = $(textColor:Color="#181716");
const accentColor = $(accentColor:Color="#a38452");
// endgroup

export default function HeaderTemplate() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { label: nav1Label, href: nav1Url, active: true, accent: false },
    { label: nav2Label, href: nav2Url, active: false, accent: true },
    { label: nav3Label, href: nav3Url, active: false, accent: false },
    { label: nav4Label, href: nav4Url, active: false, accent: false },
    { label: nav5Label, href: nav5Url, active: false, accent: false },
    { label: nav6Label, href: nav6Url, active: false, accent: false },
    { label: nav7Label, href: nav7Url, active: false, accent: false },
  ].filter((item) => item.label && item.label.trim().length > 0);

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-[#dfd8ce] backdrop-blur-md"
      style={{ backgroundColor, color: textColor }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="relative flex h-16 items-center justify-between lg:h-20">
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex items-center justify-center p-1.5 lg:hidden"
            >
              <span className="text-sm font-medium">{mobileOpen ? "✕" : "☰"}</span>
            </button>

            {showRegionSelector ? (
              <div className="hidden items-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase lg:inline-flex">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>{regionLabel}</span>
                <span className="text-[9px]">▾</span>
              </div>
            ) : null}
          </div>

          <a
            href="/"
            className="group absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-1"
          >
            <svg width="40" height="40" viewBox="0 0 44 44" fill="none" aria-hidden="true" className="text-[#7c7872]">
              <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="22" cy="22" r="16.5" stroke="currentColor" strokeWidth="0.9" />
              <path d="M22 5.5V38.5M5.5 22H38.5" stroke="currentColor" strokeWidth="1.1" />
              <path d="M22 9.5C15.1 9.5 9.5 15.1 9.5 22C9.5 28.9 15.1 34.5 22 34.5C28.9 34.5 34.5 28.9 34.5 22C34.5 15.1 28.9 9.5 22 9.5Z" stroke="currentColor" strokeWidth="1.1" />
              <path d="M13 13C17.5 16.5 26.5 16.5 31 13M13 31C17.5 27.5 26.5 27.5 31 31" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span className="text-[10px] font-medium tracking-[0.28em] text-[#6e675f] uppercase">
              {brandName}
            </span>
          </a>

          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search"
              className="inline-flex items-center justify-center transition-opacity hover:opacity-65"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            {showWishlist ? (
              <a href="#featured-pieces" aria-label="Wishlist" className="hidden items-center justify-center transition-opacity hover:opacity-65 sm:inline-flex">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </a>
            ) : null}

            {showAccount ? (
              <a href="#newsletter" aria-label="Account" className="hidden items-center justify-center transition-opacity hover:opacity-65 sm:inline-flex">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </a>
            ) : null}

            <a href="#featured-pieces" aria-label="Shopping bag" className="relative inline-flex items-center justify-center transition-opacity hover:opacity-65">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span
                className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-semibold text-[#faf8f5]"
                style={{ backgroundColor: accentColor }}
              >
                {Number(bagCount) || 0}
              </span>
            </a>
          </div>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center gap-8 pb-3.5 pt-0.5 lg:flex xl:gap-10"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href || "#"}
              className={`relative pb-1.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-65 ${
                item.active ? "border-b border-current" : ""
              }`}
            >
              <span>{item.label}</span>
              {item.accent ? (
                <svg
                  viewBox="0 0 60 8"
                  fill="none"
                  aria-hidden="true"
                  className="absolute right-0 -bottom-0.5 left-0 mx-auto h-2 w-12"
                  style={{ color: accentColor }}
                >
                  <path d="M2 5.5C14 2.5 28 2 58 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              ) : null}
            </a>
          ))}
        </nav>
      </div>

      {searchOpen ? (
        <div className="border-t border-[#dfd8ce] bg-[#f4efe8] px-4 py-3 sm:px-6 lg:px-10">
          <form action="#featured-pieces" className="mx-auto flex max-w-2xl items-center gap-3">
            <input
              type="search"
              placeholder="Search silhouettes, dresses, outerwear..."
              className="w-full bg-transparent text-sm text-[#181716] placeholder-[#6e675f] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="text-xs tracking-[0.12em] text-[#6e675f] uppercase hover:text-[#181716]"
            >
              Close
            </button>
          </form>
        </div>
      ) : null}

      {mobileOpen ? (
        <nav aria-label="Mobile navigation" className="border-t border-[#dfd8ce] bg-[#faf8f5] px-6 py-5 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href || "#"}
                  onClick={() => setMobileOpen(false)}
                  className="block text-xs font-medium tracking-[0.16em] uppercase"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
