import { NextRequest, NextResponse } from "next/server";
import { addComment, commentsEnabled, signId } from "@/lib/comments";
import { API_KEY, TO, sendMail } from "@/lib/resend";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

const PATHS = new Set(GUIDES.map((g) => `/guider/${g.slug}`));

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const path = String(body?.path ?? "");
  const name = String(body?.name ?? "").trim().replace(/\s+/g, " ").slice(0, 60);
  const text = String(body?.body ?? "").trim().replace(/\n{3,}/g, "\n\n");

  // Fältet "website" är dolt för människor. Fylls det i är det en bot – låtsas att allt gick bra.
  if (body?.website) return NextResponse.json({ ok: true });

  if (!commentsEnabled || !API_KEY || !TO) {
    return NextResponse.json({ error: "Kommentarerna är inte igång just nu." }, { status: 503 });
  }
  if (!PATHS.has(path)) return NextResponse.json({ error: "Okänd sida." }, { status: 400 });
  if (name.length < 2) return NextResponse.json({ error: "Skriv ett namn eller signatur." }, { status: 400 });
  if (text.length < 10 || text.length > 3000) {
    return NextResponse.json({ error: "Kommentaren ska vara mellan 10 och 3 000 tecken." }, { status: 400 });
  }

  try {
    const c = await addComment({ path, name, body: text });
    const link = `${SITE_URL}/kommentarer/granska?id=${c.id}&sig=${signId(c.id)}`;
    await sendMail({
      subject: `Smartstyra: ny kommentar på ${path}`,
      text: `${name} skrev på ${SITE_URL}${path}:\n\n${text}\n\nGodkänn, svara eller ta bort:\n${link}`,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Kunde inte spara kommentar:", err);
    return NextResponse.json({ error: "Kommentaren kunde inte sparas. Försök igen om en stund." }, { status: 502 });
  }
}
