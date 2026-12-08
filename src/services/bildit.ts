"use server";

import { headers } from "next/headers";
import {
  type BannerType,
  getPreviewDateFromHeaders,
} from "@bildit-platform/nextjs";
import { RemoteConnector } from "@bildit-platform/nextjs-api";

function createConnector() {
  const key = process.env.BILDIT_API_KEY?.trim() ?? "";
  const baseURL = process.env.BILDIT_API_URL?.trim().replace(/\/+$/, "") ?? "";

  if (!key || !baseURL || key === "your_bildit_api_key_here") {
    return null;
  }

  return new RemoteConnector({ key, baseURL });
}

/**
 * Fetch published BILDIT web banners for the current request pathname.
 * Honors `x-bildit-preview-date` forwarded by `enhanceMiddlewareWithBildit`.
 */
export async function getBanners(): Promise<BannerType[]> {
  const connector = createConnector();
  if (!connector) {
    return [];
  }

  try {
    const headersList = await headers();
    const pathname = headersList.get("x-pathname") || "/";
    const previewDate = getPreviewDateFromHeaders(headersList);

    const result = await connector.getWebBanners({
      location: pathname,
      date: previewDate,
      mode: "csr",
      tomorrow: true,
      source: "live",
    });

    return (result?.data ?? []) as unknown as BannerType[];
  } catch (error) {
    console.error("[BILDIT] Failed to load scheduled content:", error);
    return [];
  }
}

export async function getRemoteBaseCodeLib() {
  const connector = createConnector();
  if (!connector) return null;

  try {
    return await connector.getRemoteBaseCodelib();
  } catch (error) {
    console.error("[BILDIT] Failed to load remote base code lib:", error);
    return null;
  }
}

export async function getRemoteCss() {
  const connector = createConnector();
  if (!connector) return null;

  try {
    return await connector.getRemoteCss();
  } catch (error) {
    console.error("[BILDIT] Failed to load remote CSS:", error);
    return null;
  }
}
