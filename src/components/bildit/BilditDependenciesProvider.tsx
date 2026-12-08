"use client";

import React, { Suspense } from "react";
import jsxRuntime from "react/jsx-runtime";
import NextImage from "next/image";
import NextLink from "next/link";
import * as NextScript from "next/script";
import * as DateFns from "date-fns";
import * as LucideReact from "lucide-react";
import * as Components from "@/components";
import {
  type BannerType,
  BilditProvider,
  type ExtraDependencyConfig,
} from "@bildit-platform/nextjs";

/**
 * Registers every module that BILDIT scheduled templates may import at runtime.
 */
const extraDependenciesConfig: Record<string, ExtraDependencyConfig> = {
  react: { module: React },
  "react/jsx-runtime": { module: jsxRuntime },
  "next/image": { module: { default: NextImage, __esModule: true } },
  "next/link": { module: { default: NextLink, __esModule: true } },
  "next/script": { module: NextScript },
  "date-fns": { module: DateFns },
  "lucide-react": { module: LucideReact },
  "@/components": { module: Components },
};

interface BilditDependenciesProviderProps {
  banners: BannerType[];
  children: React.ReactNode;
}

export default function BilditDependenciesProvider({
  banners,
  children,
}: BilditDependenciesProviderProps) {
  return (
    <Suspense>
      <BilditProvider
        banners={banners}
        extraDependenciesConfig={extraDependenciesConfig}
      >
        {children}
      </BilditProvider>
    </Suspense>
  );
}
