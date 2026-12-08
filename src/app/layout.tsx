import React from "react";
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import {
  type BannerType,
  SlotPlaceholder,
  StylePlaceholder,
} from "@bildit-platform/nextjs";
import BilditDependenciesProvider from "@/components/bildit/BilditDependenciesProvider";
import { AnnouncementBar, Footer, Header } from "@/components";
import { getBanners } from "@/services/bildit";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maison Elara | Editorial Fashion & Headless Commerce",
  description:
    "Maison Elara storefront powered by Next.js, Shopify Storefront API, and BILDIT Visual Experience Engine.",
};

// Required for per-request pathname matching & BILDIT preview date headers.
export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const banners: BannerType[] = await getBanners();

  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#faf8f5] text-[#181716] antialiased">
        <BilditDependenciesProvider banners={banners}>
          <StylePlaceholder slotId="global-styles" target="head" />

          <SlotPlaceholder
            slotId="announcement-bar"
            fallback={<AnnouncementBar />}
          />

          <SlotPlaceholder
            slotId="layout-header"
            fallback={<Header />}
          />

          {children}

          <SlotPlaceholder slotId="layout-footer" fallback={<Footer />} />
        </BilditDependenciesProvider>
      </body>
    </html>
  );
}
