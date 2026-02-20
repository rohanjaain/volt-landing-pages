import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

// Check if Upstash Redis is configured (production)
// Support both Vercel KV naming (UPSTASH_KV_*) and direct Upstash naming (UPSTASH_REDIS_*)
const upstashUrl = process.env.UPSTASH_KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const upstashToken = process.env.UPSTASH_KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const hasUpstash = !!(upstashUrl && upstashToken);

// Upstash Redis client (HTTP-based, works in Edge Runtime)
const redis = hasUpstash
  ? new Redis({
      url: upstashUrl!,
      token: upstashToken!,
    })
  : null;

async function getDestinationUrl(slug: string, req: NextRequest): Promise<string | null> {
  // Production: use Upstash directly (HTTP-based, works in Edge)
  if (redis) {
    return redis.get<string>(`lp:${slug}`);
  }

  // Local dev: fetch from API route (which uses ioredis/local Redis)
  const origin = req.nextUrl.origin;
  const lookupUrl = `${origin}/api/lp/lookup?slug=${encodeURIComponent(slug)}`;

  try {
    const response = await fetch(lookupUrl);
    if (!response.ok) return null;
    const data = await response.json();
    return data.url || null;
  } catch (error) {
    console.error("Lookup fetch error:", error);
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const referer = req.headers.get("referer") || "";

  // Handle /lp/<slug> paths - main landing page requests
  if (pathname.startsWith("/lp/")) {
    const rest = pathname.slice("/lp/".length);
    const [slug, ...subParts] = rest.split("/");

    if (!slug) {
      return NextResponse.next();
    }

    try {
      const destBase = await getDestinationUrl(slug, req);

      if (!destBase) {
        return NextResponse.next();
      }

      // Preserve subpaths for assets (CSS, JS, images)
      const sub = subParts.length ? `/${subParts.join("/")}` : "";
      const dest = `${destBase.replace(/\/$/, "")}${sub}`;

      return NextResponse.rewrite(dest);
    } catch (error) {
      console.error("Middleware error:", error);
      return NextResponse.next();
    }
  }

  // Handle asset requests ONLY when the referer is from an /lp/ page
  // This ensures we don't intercept assets for the main site
  const isFromLpPage = referer.includes("/lp/");

  if (isFromLpPage) {
    // Extract the slug from the referer to look up the destination
    const refererUrl = new URL(referer);
    const refererPath = refererUrl.pathname;

    if (refererPath.startsWith("/lp/")) {
      const slug = refererPath.slice("/lp/".length).split("/")[0];

      if (slug) {
        try {
          const destBase = await getDestinationUrl(slug, req);

          if (destBase) {
            const dest = `${destBase.replace(/\/$/, "")}${pathname}${req.nextUrl.search}`;
            return NextResponse.rewrite(dest);
          }
        } catch (error) {
          console.error("Asset proxy error:", error);
        }
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/lp/:path*",
    "/_next/:path*",
    "/static/:path*",
    "/((?!api).*\\.(?:svg|png|jpg|jpeg|gif|ico|css|js|woff|woff2)$)",
  ],
};
