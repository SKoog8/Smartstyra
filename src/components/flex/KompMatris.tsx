import Link from "next/link";
import Logga from "@/components/Logga";
import { LEVERANTORER, LEV_KOMP, STATUS_KLASS, STATUS_NAMN, kompatibilitet, type Marke } from "@/lib/flex";

const KORT: Record<string, string> = {
  bekraftad: "Bekräftad",
  villkor: "Med villkor",
  ej: "Nej",
  "ej-verifierad": "Ej verifierad",
};

// Tabell med modeller som rader och leverantörer som kolumner. Renderas på servern så att den syns för sökmotorer.
export default function KompMatris({ marken }: { marken: Marke[] }) {
  const lev = LEVERANTORER.filter((l) => l.enheter.batteri === "ja");
  return (
    <div className="table-wrap rounded-3xl border-2 border-ink bg-white">
      <table className="w-full text-left text-sm min-w-[48rem]">
        <thead>
          <tr className="border-b-2 border-ink">
            <th className="sticky left-0 bg-white py-3 px-3 font-semibold text-ink/70 min-w-[11rem]">Modell</th>
            {lev.map((l) => (
              <th key={l.slug} className="py-3 px-2 font-semibold text-ink align-top">
                <div className="mb-1 flex h-7 items-center">
                  <Logga namn={l.slug} hojd={14} />
                </div>
                <Link href={`/flexmarknaden/aggregatorer/${l.slug}`} className="underline decoration-leaf/40 underline-offset-[3px]">
                  {l.namn.split(" ")[0]}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {marken.flatMap((m) => [
            <tr key={`marke-${m.slug}`} className="border-b border-sand-dark/60 bg-sand/60">
              <th scope="colgroup" colSpan={lev.length + 1} className="py-2.5 px-3 text-base font-extrabold text-ink">
                <span className="sticky left-3 inline-flex items-center">
                  <Logga namn={m.slug} hojd={18} alt={m.namn} reserv={m.namn} />
                </span>
              </th>
            </tr>,
            ...m.modeller.map((x) => (
              <tr key={x.id} className="border-b border-sand-dark/60 last:border-0 align-top">
                <th scope="row" className="sticky left-0 bg-white py-2 px-3 font-semibold text-ink">
                  {x.namn.startsWith(m.namn) ? x.namn : `${m.namn} ${x.namn}`}
                  <span className="block text-xs font-normal text-ink/70">
                    {x.typ === "batteri" ? "Batteri" : x.typ === "system" ? "System" : "Växelriktare"}
                  </span>
                </th>
                {lev.map((l) => {
                  if (x.typ === "batteri" && !LEV_KOMP[l.slug]?.listarBatterier)
                    return (
                      <td key={l.slug} className="py-2 px-2 text-xs text-ink/70">
                        Via växelriktaren
                      </td>
                    );
                  const k =
                    x.typ === "batteri"
                      ? kompatibilitet(l.slug, undefined, { marke: m.slug, modell: x.id })
                      : kompatibilitet(l.slug, { marke: m.slug, modell: x.id });
                  return (
                    <td key={l.slug} className="py-2 px-2" title={k ? `${STATUS_NAMN[k.status]}. ${k.text}` : undefined}>
                      {k && <span className={`inline-block rounded px-1.5 py-0.5 text-xs font-semibold whitespace-nowrap ${STATUS_KLASS[k.status]}`}>{KORT[k.status]}</span>}
                    </td>
                  );
                })}
              </tr>
            )),
          ])}
        </tbody>
      </table>
    </div>
  );
}
