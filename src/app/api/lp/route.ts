import { kv } from "@/lib/kv";
import { NextRequest, NextResponse } from "next/server";

// Verify admin token
function isAuthorized(req: NextRequest): boolean {
  // In demo mode, allow all requests
  if (kv.isDemoMode) return true;

  // Allow localhost requests for development (admin panel)
  const host = req.headers.get("host") || "";
  if (host.startsWith("localhost:") || host === "localhost") {
    return true;
  }

  const authHeader = req.headers.get("authorization");
  const token = authHeader?.replace("Bearer ", "");
  return token === process.env.LP_ADMIN_TOKEN;
}

// GET /api/lp - List all registered landing pages
export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const keys = await kv.keys("lp:*");
    const pages = await Promise.all(
      keys.map(async (key) => {
        const url = await kv.get<string>(key);
        return {
          slug: key.replace("lp:", ""),
          url,
        };
      })
    );

    return NextResponse.json({
      pages,
      demoMode: kv.isDemoMode,
    });
  } catch (error) {
    console.error("Error listing pages:", error);
    return NextResponse.json({ error: "Failed to list pages" }, { status: 500 });
  }
}

// POST /api/lp - Register a new landing page
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug, url } = await req.json();

    if (!slug || !url) {
      return NextResponse.json(
        { error: "Missing slug or url" },
        { status: 400 }
      );
    }

    // Validate slug format
    if (!/^[a-z0-9-]+$/.test(slug)) {
      return NextResponse.json(
        { error: "Invalid slug format. Use lowercase letters, numbers, and hyphens only." },
        { status: 400 }
      );
    }

    // Validate URL format
    try {
      new URL(url);
    } catch {
      return NextResponse.json(
        { error: "Invalid URL format" },
        { status: 400 }
      );
    }

    await kv.set(`lp:${slug}`, url);

    return NextResponse.json({
      ok: true,
      slug,
      url,
      demoMode: kv.isDemoMode,
    });
  } catch (error) {
    console.error("Error registering page:", error);
    return NextResponse.json({ error: "Failed to register page" }, { status: 500 });
  }
}

// DELETE /api/lp - Delete a landing page mapping
export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug } = await req.json();

    if (!slug) {
      return NextResponse.json({ error: "Missing slug" }, { status: 400 });
    }

    await kv.del(`lp:${slug}`);

    return NextResponse.json({ ok: true, slug });
  } catch (error) {
    console.error("Error deleting page:", error);
    return NextResponse.json({ error: "Failed to delete page" }, { status: 500 });
  }
}
