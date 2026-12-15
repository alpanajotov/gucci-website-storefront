import type { NextRequest } from "next/server";
import { getProductsBySlugs } from "@/db/queries";

/** Current details for the products in a shopper's bag: `?ids=slug,slug`. */
export async function GET(request: NextRequest) {
  const ids = (request.nextUrl.searchParams.get("ids") ?? "").split(",").filter(Boolean);
  if (ids.length > 50 || ids.some((id) => !/^[a-z0-9-]{1,80}$/.test(id))) {
    return Response.json({ error: "Invalid ids" }, { status: 400 });
  }
  return Response.json(await getProductsBySlugs(ids));
}
