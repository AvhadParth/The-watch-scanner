import { NextResponse } from "next/server";
import { getProduct, toSummary } from "@/lib/catalog";

/** One product: the full record, or with ?summary=1 the light card shape. */
export async function GET(req: Request, ctx: { params: Promise<{ handle: string }> }) {
  const { handle } = await ctx.params;
  const p = getProduct(handle);
  if (!p) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const summary = new URL(req.url).searchParams.has("summary");
  return NextResponse.json(summary ? toSummary(p) : p, { headers: { "Cache-Control": "public, max-age=300, stale-while-revalidate=3600" } });
}
