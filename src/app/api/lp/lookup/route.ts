import { kv } from "@/lib/kv";
import { NextRequest, NextResponse } from "next/server";

// Simple lookup endpoint for middleware (no auth required)
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");

  if (!slug) {
    return NextResponse.json({ error: "Missing slug" }, { status: 400 });
  }

  const url = await kv.get<string>(`lp:${slug}`);

  if (!url) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ slug, url });
}
