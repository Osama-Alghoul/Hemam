import { NextResponse } from "next/server";

const BASE_URL = process.env.BASE_API_URL || "https://api.rowwadhimam.org";

// Proxies a public, read-only Laravel endpoint with caching.
//
// Without this, the `/api/:path*` rewrite in next.config.mjs forwards every
// visitor's request to Laravel from Vercel's servers. Laravel rate-limits per
// IP (60/min) and doesn't trust proxies, so all visitors share one bucket and
// the site starts getting 429s. Here Laravel is hit at most once per
// `revalidate` seconds; Next only caches 200 responses, so an error is never
// stored.
export async function cachedPublicGet(path: string, revalidate = 60) {
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate },
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "Upstream API error", status: response.status },
        {
          status: response.status === 429 ? 503 : 502,
          headers: { "Cache-Control": "no-store" },
        },
      );
    }

    const data = await response.json();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": `public, s-maxage=${revalidate}, stale-while-revalidate=${revalidate * 5}`,
      },
    });
  } catch (error) {
    console.error(`Error fetching ${path}:`, error);
    return NextResponse.json(
      { message: "Upstream API unreachable" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
