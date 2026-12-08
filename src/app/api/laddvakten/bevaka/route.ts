import { NextRequest, NextResponse } from "next/server";
import { watchDeps } from "@/lib/laddvakten/server";
import { createWatch } from "@/lib/laddvakten/watch";

// Startar en bevakning: sparar den obekräftad och skickar ett mejl med en bekräftelselänk.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  // Fältet "website" är dolt för människor. Fylls det i är det en bot – låtsas att allt gick bra.
  if (body?.website) return NextResponse.json({ ok: true });

  const deps = watchDeps();
  if (!deps) {
    return NextResponse.json({ error: "Mejlbevakningen är inte igång ännu. Försök igen senare." }, { status: 503 });
  }
  try {
    const r = await createWatch(deps, body?.email, body?.settings);
    return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: r.error }, { status: r.status });
  } catch (err) {
    console.error("Laddvakten bevaka:", err);
    return NextResponse.json({ error: "Det gick inte att starta bevakningen. Försök igen om en stund." }, { status: 500 });
  }
}
