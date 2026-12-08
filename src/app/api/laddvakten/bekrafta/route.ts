import { NextRequest, NextResponse } from "next/server";
import { watchDeps } from "@/lib/laddvakten/server";
import { confirmWatch } from "@/lib/laddvakten/watch";
import { summary } from "@/lib/laddvakten/message";

// Aktiverar en bevakning. Anropas från knappen på /laddvakten/bekrafta – inte direkt från mejlet, så att
// e-posttjänster som förhandsöppnar länkar inte kan starta bevakningen.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const deps = watchDeps();
  if (!deps) return NextResponse.json({ error: "Mejlbevakningen är inte igång just nu." }, { status: 503 });
  const w = await confirmWatch(deps, String(body?.id ?? ""));
  if (!w) {
    return NextResponse.json({ error: "Länken är ogiltig eller för gammal. Starta bevakningen igen från Laddvakten." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, summary: summary(w.settings) });
}
