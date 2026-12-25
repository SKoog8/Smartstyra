"use client";

import { useState } from "react";
import { SVK, leverantor, manadNamn, tal, type SvkManad } from "@/lib/flex";

type Marknad = "fcrd" | "fcrn";
const TIMMAR = 730; // timmar per månad i snitt (8 760 / 12)

const senaste = (n: number) => SVK.months.slice(-n);
const medel = (rader: SvkManad[], f: (m: SvkManad) => number) => rader.reduce((s, m) => s + f(m), 0) / rader.length;
const pris = (m: SvkManad, mk: Marknad) => (mk === "fcrd" ? (m.fcrDUpp ?? 0) + (m.fcrDNed ?? 0) : m.fcrN ?? 0);

const ar12 = senaste(12);
const ar24 = senaste(24);

const SCENARIER = [
  {
    id: "forsiktigt",
    namn: "Försiktigt",
    prisText: "Lägsta månadsmedlet de senaste 12 månaderna",
    pris: (mk: Marknad) => Math.min(...ar12.map((m) => pris(m, mk))),
    andel: 50,
    brp: 10,
  },
  {
    id: "normalt",
    namn: "Normalt",
    prisText: "Medel de senaste 12 månaderna",
    pris: (mk: Marknad) => medel(ar12, (m) => pris(m, mk)),
    andel: 70,
    brp: 7.5,
  },
  {
    id: "optimistiskt",
    namn: "Optimistiskt",
    prisText: "Medel de senaste 24 månaderna",
    pris: (mk: Marknad) => medel(ar24, (m) => pris(m, mk)),
    andel: 83,
    brp: 5,
  },
];

const kr = (n: number) => `${Math.round(n).toLocaleString("sv-SE")} kr`;
const num = (s: string, d: number) => {
  const v = Number(s.replace(",", "."));
  return Number.isFinite(v) && s.trim() !== "" ? v : d;
};
const falt = "w-full rounded-lg border-2 border-ink bg-white px-2 py-1.5 text-ink";

export default function FlexKalkylator() {
  const [kw, setKw] = useState("10");
  const [marknad, setMarknad] = useState<Marknad>("fcrd");
  const [kurs, setKurs] = useState("11");
  const [manadsavgift, setManadsavgift] = useState("60");
  const [provision, setProvision] = useState("20");

  const effekt = num(kw, 10);
  const eur = num(kurs, 11);
  const fast = num(manadsavgift, 0);
  const prov = num(provision, 0);
  const flower = leverantor("flower")?.fastNiva;

  const rader = SCENARIER.map((s) => {
    const p = s.pris(marknad);
    const brutto = (effekt / 1000) * TIMMAR * p * eur * (s.andel / 100);
    const avgProc = brutto * ((prov + s.brp) / 100);
    const netto = brutto - avgProc - fast;
    return { ...s, p, brutto, avgProc, netto };
  });

  return (
    <div>
      <div className="rounded-3xl border-2 border-ink bg-sand p-5 sm:p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="c-kw" className="block text-sm font-semibold text-ink mb-1">
            Batteriets effekt (kW)
          </label>
          <input id="c-kw" inputMode="decimal" value={kw} onChange={(e) => setKw(e.target.value)} className={falt} />
        </div>
        <div>
          <label htmlFor="c-mk" className="block text-sm font-semibold text-ink mb-1">
            Marknad
          </label>
          <select id="c-mk" value={marknad} onChange={(e) => setMarknad(e.target.value as Marknad)} className={falt}>
            <option value="fcrd">FCR-D upp och ned</option>
            <option value="fcrn">FCR-N</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-eur" className="block text-sm font-semibold text-ink mb-1">
            Kronor per euro
          </label>
          <input id="c-eur" inputMode="decimal" value={kurs} onChange={(e) => setKurs(e.target.value)} className={falt} />
        </div>
        <div>
          <label htmlFor="c-fast" className="block text-sm font-semibold text-ink mb-1">
            Månadsavgift (kr)
          </label>
          <input id="c-fast" inputMode="decimal" value={manadsavgift} onChange={(e) => setManadsavgift(e.target.value)} className={falt} />
        </div>
        <div>
          <label htmlFor="c-prov" className="block text-sm font-semibold text-ink mb-1">
            Provision (%)
          </label>
          <input id="c-prov" inputMode="decimal" value={provision} onChange={(e) => setProvision(e.target.value)} className={falt} />
        </div>
      </div>
      <p className="mt-2 text-sm text-ink/60">
        Förvalda avgifter är CheckWatts: 60 kr i månaden och 20 procent. Ändra dem till leverantören du funderar på.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-3" aria-live="polite">
        {rader.map((r) => (
          <div key={r.id} className={`rounded-3xl border-2 border-ink p-5 ${r.id === "normalt" ? "bg-forest text-white" : "bg-white text-ink"}`}>
            <p className={`text-sm font-semibold ${r.id === "normalt" ? "text-volt" : "text-ink/60"}`}>{r.namn}</p>
            <p className="mt-1 text-3xl font-extrabold">{kr(r.netto)}</p>
            <p className={`text-sm ${r.id === "normalt" ? "text-white/70" : "text-ink/60"}`}>per månad, cirka {kr(r.netto * 12)} per år</p>
            <dl className={`mt-4 grid grid-cols-[1fr,auto] gap-x-3 gap-y-1 text-sm ${r.id === "normalt" ? "text-white/85" : "text-ink/80"}`}>
              <dt>Pris ({r.prisText.toLowerCase()})</dt>
              <dd className="text-right">{tal(r.p)} €/MW/h</dd>
              <dt>Andel av effekten som säljs</dt>
              <dd className="text-right">{r.andel} %</dd>
              <dt>Före avgifter</dt>
              <dd className="text-right">{kr(r.brutto)}</dd>
              <dt>Provision + balansansvarig ({tal(prov + r.brp, 1)} %)</dt>
              <dd className="text-right">−{kr(r.avgProc)}</dd>
              <dt>Månadsavgift</dt>
              <dd className="text-right">−{kr(fast)}</dd>
            </dl>
          </div>
        ))}
      </div>

      {flower && (
        <p className="mt-6 rounded-2xl bg-butter px-4 py-3 text-ink">
          Som jämförelse betalar Flower en fast ersättning per kW. Med nivån i {flower.period}, {flower.krPerKw} kr per kW, blir{" "}
          {effekt.toLocaleString("sv-SE")} kW <strong>{kr(flower.krPerKw * effekt)}</strong> den månaden. Det är Flowers egen siffra,
          inte en beräkning från Svenska kraftnäts priser.
        </p>
      )}

      <section className="article max-w-3xl mt-10">
        <h2>Antaganden</h2>
        <ul>
          <li>
            Priserna är Svenska kraftnäts månadsmedel från Mimer, {manadNamn(SVK.months[0].month)}–{manadNamn(SVK.months.at(-1)!.month)}.
            Det är vad aggregatorn får för kapaciteten, inte vad du får.
          </li>
          <li>
            För FCR-D antas batteriet kunna erbjuda samma effekt i både uppreglering och nedreglering samtidigt. Det
            optimistiska scenariot använder 83 procent, som är CheckWatts tak för FCR-D-bud.
          </li>
          <li>
            Balansansvarig tar enligt CheckWatt i regel 5–10 procent. Försiktigt räknar med 10, normalt med 7,5 och
            optimistiskt med 5 procent, ovanpå provisionen du anger.
          </li>
          <li>En månad räknas som 730 timmar. Ersättning för aktiverad energi, lokal flex och besparing på elräkningen ingår inte.</li>
          <li>Växelkursen är ett antagande som du kan ändra.</li>
          <li>Ersättningen är skattepliktig. Se Skatteverket om ersättning för frekvensreglering.</li>
        </ul>
        <p>
          <strong>Ingen ersättning är garanterad.</strong> Priserna har sjunkit kraftigt sedan 2024, och de kan fortsätta ändras
          när fler batterier ansluts. Använd siffrorna för att jämföra avgiftsmodeller, inte som en prognos.
        </p>
      </section>
    </div>
  );
}
