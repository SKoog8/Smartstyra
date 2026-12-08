// Spotpriser per kvart för Laddvaktens kalkylator. Hämtas från elprisetjustnu.se via Next:s cache (15 minuter),
// så att många besökare inte ger många anrop till källan. Bara gårdagen, i dag och i morgon kan efterfrågas.
import { NextRequest, NextResponse } from "next/server";
import { AREAS, type Area } from "@/lib/laddvakten/calc";
import { serverFetcher } from "@/lib/laddvakten/server";
import { loadPrices } from "@/lib/laddvakten/prices";
import { addDays, local } from "@/lib/laddvakten/time";

export async function GET(req: NextRequest) {
  const area = (req.nextUrl.searchParams.get("area") ?? "").toUpperCase();
  if (!(AREAS as readonly string[]).includes(area)) {
    return NextResponse.json({ error: "Okänt elområde" }, { status: 400 });
  }
  const today = local(Date.now()).date;
  const allowed = new Set([addDays(today, -1), today, addDays(today, 1), addDays(today, 2)]);
  const dates = (req.nextUrl.searchParams.get("dates") ?? "").split(",").filter((d) => allowed.has(d));
  if (dates.length === 0 || dates.length > 3) {
    return NextResponse.json({ error: "Ogiltiga datum" }, { status: 400 });
  }
  const load = await loadPrices(area as Area, [...new Set(dates)], serverFetcher);
  return NextResponse.json(load, { headers: { "Cache-Control": "public, max-age=60, s-maxage=300" } });
}
