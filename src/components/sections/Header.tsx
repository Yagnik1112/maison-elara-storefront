"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Globe,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  accent?: boolean;
}

export interface HeaderProps {
  brandName?: string;
  navItems?: NavItem[];
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", active: true },
  { label: "New Arrivals", href: "#featured-pieces", accent: true },
  { label: "Dresses", href: "#shop-by-collection" },
  { label: "Collections", href: "#shop-by-collection" },
  { label: "Shop All", href: "#featured-pieces" },
  { label: "The Atelier", href: "#faq" },
  { label: "Appointments", href: "#newsletter" },
];

const REGIONS = [
  "UNITED STATES (USD $)",
  "UNITED KINGDOM (GBP £)",
  "EUROPE (EUR €)",
  "CANADA (CAD $)",
];

function AtelierCrest() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="text-[#7c7872] transition-colors group-hover:text-[#181716]"
    >
      <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="22" cy="22" r="16.5" stroke="currentColor" strokeWidth="0.9" />
      <path
        d="M22 5.5V38.5M5.5 22H38.5"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M22 9.5C15.1 9.5 9.5 15.1 9.5 22C9.5 28.9 15.1 34.5 22 34.5C28.9 34.5 34.5 28.9 34.5 22C34.5 15.1 28.9 9.5 22 9.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M13 13C17.5 16.5 26.5 16.5 31 13M13 31C17.5 27.5 26.5 27.5 31 31"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function Header({
  brandName = "MAISON ELARA",
  navItems = DEFAULT_NAV_ITEMS,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [regionOpen, setRegionOpen] = useState(false);
  const [region, setRegion] = useState(REGIONS[0]);
  const [bagCount] = useState(0);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#dfd8ce] bg-[#faf8f5]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Utility & Crest Row */}
        <div className="relative flex h-16 items-center justify-between lg:h-20">
          {/* Left: Mobile Menu Button OR Desktop Region/Currency Selector */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex items-center justify-center p-1.5 text-[#181716] transition-opacity hover:opacity-70 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 stroke-[1.5]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.5]" />
              )}
            </button>

            <div className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setRegionOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.14em] text-[#181716] uppercase transition-opacity hover:opacity-70"
              >
                <Globe className="h-3.5 w-3.5 stroke-[1.5]" />
                <span>{region}</span>
                <ChevronDown className="h-3 w-3 stroke-[1.5]" />
              </button>

              {regionOpen ? (
                <div className="absolute left-0 mt-2 w-56 border border-[#dfd8ce] bg-[#faf8f5] py-1.5 shadow-sm">
                  {REGIONS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setRegion(item);
                        setRegionOpen(false);
                      }}
                      className={`block w-full px-4 py-2 text-left text-[10px] tracking-[0.14em] uppercase transition-colors hover:bg-[#f4efe8] ${
                        region === item
                          ? "font-semibold text-[#181716]"
                          : "text-[#6e675f]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Center: Ornamental Crest + Wordmark */}
          <Link
            href="/"
            className="group absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-1"
          >
            <AtelierCrest />
            <span className="text-[10px] font-medium tracking-[0.28em] text-[#6e675f] uppercase transition-colors group-hover:text-[#181716]">
              {brandName}
            </span>
          </Link>

          {/* Right: Search, Wishlist, Account, Bag with Bronze Badge */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              className="inline-flex items-center justify-center text-[#181716] transition-opacity hover:opacity-65"
            >
              <Search className="h-[17px] w-[17px] stroke-[1.4]" />
            </button>

            <Link
              href="#featured-pieces"
              aria-label="Wishlist"
              className="hidden items-center justify-center text-[#181716] transition-opacity hover:opacity-65 sm:inline-flex"
            >
              <Heart className="h-[17px] w-[17px] stroke-[1.4]" />
            </Link>

            <Link
              href="#newsletter"
              aria-label="Account"
              className="hidden items-center justify-center text-[#181716] transition-opacity hover:opacity-65 sm:inline-flex"
            >
              <User className="h-[17px] w-[17px] stroke-[1.4]" />
            </Link>

            <Link
              href="#featured-pieces"
              aria-label="Shopping bag"
              className="relative inline-flex items-center justify-center text-[#181716] transition-opacity hover:opacity-65"
            >
              <ShoppingBag className="h-[17px] w-[17px] stroke-[1.4]" />
              <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#a38452] px-1 text-[9px] font-semibold text-[#faf8f5]">
                {bagCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom Centered Navigation Row (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center gap-8 pb-3.5 pt-0.5 lg:flex xl:gap-10"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative pb-1.5 text-[11px] font-medium tracking-[0.18em] text-[#181716] uppercase transition-opacity hover:opacity-65 ${
                item.active ? "border-b border-[#181716]" : ""
              }`}
            >
              <span>{item.label}</span>
              {item.accent ? (
                <svg
                  viewBox="0 0 60 8"
                  fill="none"
                  aria-hidden="true"
                  className="absolute right-0 -bottom-0.5 left-0 mx-auto h-2 w-12 text-[#a38452]"
                >
                  <path
                    d="M2 5.5C14 2.5 28 2 58 4.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              ) : null}
            </Link>
          ))}
        </nav>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen ? (
        <div className="border-t border-[#dfd8ce] bg-[#f4efe8] px-4 py-3 sm:px-6 lg:px-10">
          <form
            action="#featured-pieces"
            className="mx-auto flex max-w-2xl items-center gap-3"
          >
            <Search className="h-4 w-4 text-[#6e675f]" />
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

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#dfd8ce] bg-[#faf8f5] px-6 py-5 lg:hidden"
        >
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-xs font-medium tracking-[0.16em] text-[#181716] uppercase"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
