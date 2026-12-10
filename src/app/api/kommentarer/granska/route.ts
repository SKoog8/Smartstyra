import { NextRequest, NextResponse } from "next/server";
import { UUID, approveComment, deleteComment, validSignature } from "@/lib/comments";

// Anropas från granskningssidan. Länken i mejlet öppnar bara sidan; inget ändras förrän ägaren klickar,
// så att e-postprogram som förhandsgranskar länkar inte råkar godkänna något.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const id = String(body?.id ?? "");
  const sig = String(body?.sig ?? "");
  const action = body?.action;
  const reply = String(body?.reply ?? "").trim().slice(0, 3000);

  if (!UUID.test(id) || !validSignature(id, sig)) {
    return NextResponse.json({ error: "Länken är ogiltig." }, { status: 403 });
  }
  try {
    const c = action === "approve" ? await approveComment(id, reply || undefined) : action === "delete" ? await deleteComment(id) : undefined;
    if (c === undefined) return NextResponse.json({ error: "Okänd åtgärd." }, { status: 400 });
    if (!c) return NextResponse.json({ error: "Kommentaren finns inte längre." }, { status: 404 });
    return NextResponse.json({ ok: true, path: c.path });
  } catch (err) {
    console.error("Kunde inte granska kommentar:", err);
    return NextResponse.json({ error: "Något gick fel. Försök igen." }, { status: 502 });
  }
}
