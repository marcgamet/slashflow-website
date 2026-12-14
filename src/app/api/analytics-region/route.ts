import { NextRequest, NextResponse } from "next/server";

const EUROPE = new Set([
  "AT", "BE", "BG", "HR", "CY", "CZ",
  "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU",
  "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "IS", "LI", "NO",
  "GB", "CH"
]);

const OPT_OUT_COUNTRIES = new Set(
  (process.env.ANALYTICS_OPT_OUT_COUNTRIES || "")
    .split(",")
    .map(country => country.trim().toUpperCase())
    .filter(Boolean)
);

export async function GET(request: NextRequest) {
  const country =
    request.headers.get("x-vercel-ip-country")
      ?.toUpperCase() || "UNKNOWN";

  const requiresConsent =
    country === "UNKNOWN" ||
    EUROPE.has(country) ||
    !OPT_OUT_COUNTRIES.has(country);

  return NextResponse.json(
    { country, requiresConsent },
    {
      headers: {
        "Cache-Control": "private, no-store, max-age=0"
      }
    }
  );
}
