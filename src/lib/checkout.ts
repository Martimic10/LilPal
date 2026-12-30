export const STRIPE_CHECKOUT_ENDPOINT = "/api/checkout";
export const LILPAL_PRODUCT_NAME = "LilPal";
export const LILPAL_PRODUCT_DESCRIPTION =
  "A native macOS desktop companion. One-time purchase.";
export const LILPAL_PRICE_CENTS = 499;
export const LILPAL_CURRENCY = "usd";

export function getSiteUrl(request: Request) {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured) return configured;

  const origin = request.headers.get("origin");
  if (origin) return origin.replace(/\/$/, "");

  const host = request.headers.get("host");
  if (host) {
    const proto = request.headers.get("x-forwarded-proto") ?? "http";
    return `${proto}://${host}`;
  }

  return "http://127.0.0.1:3000";
}
