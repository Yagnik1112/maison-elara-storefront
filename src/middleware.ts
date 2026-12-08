/**
 * BILDIT Middleware (Edge-safe)
 *
 * NOTE: `@bildit-platform/nextjs@0.7.6` exports `enhanceMiddlewareWithBildit`
 * from its root barrel, which pulls `react-dom/client` into the Next.js Edge
 * Runtime and throws `TypeError: Cannot read properties of undefined (reading 'S')`.
 *
 * This middleware implements the exact same behavior Edge-safely:
 * - Sets `x-pathname` so scheduled content matches the active route.
 * - Reads `bildit_preview_date` from the request URL and forwards it as
 *   `x-bildit-preview-date` for `getPreviewDateFromHeaders(headers)`.
 */

import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  const previewDateParam = request.nextUrl.searchParams.get(
    "bildit_preview_date",
  );
  if (previewDateParam) {
    const parsed = Number(previewDateParam);
    const epochMs = Number.isNaN(parsed)
      ? Date.parse(previewDateParam)
      : parsed;
    if (!Number.isNaN(epochMs)) {
      requestHeaders.set("x-bildit-preview-date", String(epochMs));
    }
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
