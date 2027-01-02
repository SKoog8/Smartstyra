import Link from "next/link";
import Logga from "@/components/Logga";
import { JA_NAMN, SAKNAS, TYP_NAMN, val, type Leverantor } from "@/lib/flex";

const datum = (d: string) => new Date(d).toLocaleDateString("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" });

const funk = (l: Leverantor, k: keyof Leverantor["funktioner"]) => {
  const f = l.funktioner[k];
  const namn = JA_NAMN[f.varde] ?? f.varde;
  return f.text ? `${namn}. ${f.text}` : namn;
};

const enheter = (l: Leverantor) => {
  const delar = [
    l.enheter.batteri === "ja" && "Hembatteri",
    l.enheter.elbil === "ja" && "Elbil/laddbox",
    l.enheter.varmepump === "ja" && "Värmepump",
    l.enheter.varmepump === "planerat" && "Värmepump (planerat)",
  ].filter(Boolean);
  return delar.join(", ");
};

const RADER: [string, (l: Leverantor) => React.ReactNode][] = [
  ["Typ av aktör", (l) => TYP_NAMN[l.typ] ?? l.typ],
  ["Tjänst", (l) => l.tjanst],
  ["Enheter", enheter],
  ["Laddboxar och bilar", (l) => val(l.laddboxar ?? (l.enheter.elbil === "ja" ? null : "Ingår inte"))],
  ["Krav på elavtal", (l) => l.elavtal.krav],
  ["Ersättningsmodell", (l) => `${l.ersattning.modell === "fast" ? "Fast per kW" : "Rörlig, följer marknaden"}. ${l.ersattning.text}`],
  ["Månadsavgift", (l) => val(l.avgifter.manad)],
  ["Provision", (l) => val(l.avgifter.provision)],
  ["Startkostnad", (l) => val(l.avgifter.start)],
  ["Hårdvara", (l) => val(l.avgifter.hardvara)],
  ["Bindningstid", (l) => val(l.bindningstid)],
  ["Uppsägningstid", (l) => val(l.uppsagningstid)],
  ["Elområden", (l) => (l.elomraden ? l.elomraden.join(", ") : SAKNAS)],
  ["Stödtjänster", (l) => (l.stodtjanster ? l.stodtjanster.join(", ") : "Ej offentliggjort per tjänst")],
  ["Elprisarbitrage", (l) => funk(l, "arbitrage")],
  ["Effekttoppskapning", (l) => funk(l, "effekttopp")],
  ["Lagra egen solel", (l) => funk(l, "solel")],
  ["Lokal flexibilitet", (l) => funk(l, "lokalFlex")],
  ["Styra batteriet själv", (l) => funk(l, "egenStyrning")],
  [
    "Publicerad ersättning",
    (l) =>
      l.historik.length ? (
        <ul className="list-disc pl-4 space-y-1">
          {l.historik.map((h) => (
            <li key={h.period + h.belopp}>
              <strong>{h.belopp}</strong> ({h.period}). {h.text}
            </li>
          ))}
        </ul>
      ) : (
        "Ej offentliggjort"
      ),
  ],
  [
    "Begränsningar",
    (l) =>
      l.begransningar.length ? (
        <ul className="list-disc pl-4 space-y-1">
          {l.begransningar.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      ) : (
        SAKNAS
      ),
  ],
  ["Senast kontrollerad", (l) => datum(l.verifierad)],
];

// Detaljerad jämförelse sida vid sida för två till fyra leverantörer. Första kolumnen ligger kvar vid sidled scroll på mobil.
export default function FlexDetaljJamfor({ valda }: { valda: Leverantor[] }) {
  if (valda.length < 2) return null;
  return (
    <div className="table-wrap rounded-3xl border-2 border-ink bg-white">
      <table className="w-full text-left text-[0.92rem] min-w-[40rem]">
        <thead>
          <tr className="border-b-2 border-ink">
            <th className="sticky left-0 bg-white py-3 px-3 w-40 font-semibold text-ink/70">Jämför</th>
            {valda.map((l) => (
              <th key={l.slug} className="py-3 px-3 align-top">
                <div className="mb-1 flex h-9 items-center">
                  <Logga namn={l.slug} hojd={18} />
                </div>
                <Link href={`/flexmarknaden/aggregatorer/${l.slug}`} className="font-bold text-ink underline decoration-leaf/40 underline-offset-[3px]">
                  {l.namn}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {RADER.map(([rubrik, cell]) => (
            <tr key={rubrik} className="border-b border-sand-dark/60 align-top last:border-0">
              <th scope="row" className="sticky left-0 bg-white py-3 px-3 font-semibold text-ink/70">
                {rubrik}
              </th>
              {valda.map((l) => (
                <td key={l.slug} className="py-3 px-3 text-ink/80">
                  {cell(l)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
