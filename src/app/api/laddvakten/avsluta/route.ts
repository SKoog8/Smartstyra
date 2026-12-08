import { NextRequest, NextResponse } from "next/server";
import { siteStore } from "@/lib/laddvakten/store";
import { stopWatch } from "@/lib/laddvakten/watch";

// Avslutar en bevakning. Tar emot både knappen på /laddvakten/avsluta (JSON med id) och e-postprogrammens
// avregistrering med ett klick (List-Unsubscribe-Post), där id:t står i adressen.
export async function POST(req: NextRequest) {
  const store = siteStore();
  if (!store) return NextResponse.json({ error: "Det gick inte att avsluta just nu." }, { status: 503 });
  let id = req.nextUrl.searchParams.get("id") ?? "";
  if (!id && req.headers.get("content-type")?.includes("application/json")) {
    id = String((await req.json().catch(() => null))?.id ?? "");
  }
  if (!(await stopWatch({ store }, id))) return NextResponse.json({ error: "Ogiltig länk." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
