export interface BilditMediaValue {
  url?: string;
  alt?: string;
}

export type MediaInput = string | BilditMediaValue | null | undefined;

export function resolveMediaUrl(input: MediaInput, fallback: string): string {
  if (!input) return fallback;
  const raw = typeof input === "string" ? input : input.url;
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return fallback;
}

export function resolveMediaAlt(input: MediaInput, fallback: string): string {
  if (!input || typeof input === "string") return fallback;
  const alt = input.alt?.trim();
  return alt || fallback;
}

export function resolveSafeHref(url: string | undefined, fallback = "#"): string {
  const trimmed = url?.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://")
  ) {
    return trimmed;
  }
  return fallback;
}

export function formatCurrency(
  amount: string | number,
  currencyCode = "USD",
): string {
  const num = typeof amount === "number" ? amount : Number.parseFloat(amount);
  if (Number.isNaN(num)) return String(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currencyCode || "USD",
  }).format(num);
}
