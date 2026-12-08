import { NextRequest, NextResponse } from "next/server";
import { watchDeps } from "@/lib/laddvakten/server";
import { runCheck } from "@/lib/laddvakten/watch";

// Schemalagd kontroll (Vercel Cron, se vercel.json). Körs några gånger på eftermiddagen efter att
// morgondagens priser har publicerats; körningar efter den första som mejlat gör ingenting.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const local = process.env.NODE_ENV !== "production";
  if (!(secret ? req.headers.get("authorization") === `Bearer ${secret}` : local)) {
    return NextResponse.json({ error: "Obehörig" }, { status: 401 });
  }
  const deps = watchDeps();
  if (!deps) return NextResponse.json({ error: "Lagring eller utskick är inte inställt" }, { status: 503 });
  const report = await runCheck(deps);
  console.log("Laddvakten kontroll:", JSON.stringify(report));
  return NextResponse.json(report);
}
