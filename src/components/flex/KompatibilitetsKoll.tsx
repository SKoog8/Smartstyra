"use client";

import { useState } from "react";
import Logga from "@/components/Logga";
import Link from "next/link";
import { LEVERANTORER, LEV_KOMP, MARKEN, STATUS_KLASS, STATUS_NAMN, STATUS_RANG, kompatibilitet } from "@/lib/flex";

const SYS_MARKEN = MARKEN.filter((m) => m.modeller.some((x) => x.typ !== "batteri"));
const BAT_MARKEN = MARKEN.filter((m) => m.modeller.some((x) => x.typ === "batteri"));
const falt = "w-full rounded-lg border-2 border-ink bg-white px-2 py-1.5 text-ink";

// Välj växelriktare eller system (och gärna batteri) och se status hos varje leverantör.
export default function KompatibilitetsKoll({ startMarke = "" }: { startMarke?: string }) {
  const [sysMarke, setSysMarke] = useState(startMarke);
  const [sysModell, setSysModell] = useState("");
  const [batMarke, setBatMarke] = useState("");
  const [batModell, setBatModell] = useState("");

  const sysModeller = MARKEN.find((m) => m.slug === sysMarke)?.modeller.filter((x) => x.typ !== "batteri") ?? [];
  const batModeller = MARKEN.find((m) => m.slug === batMarke)?.modeller.filter((x) => x.typ === "batteri") ?? [];

  const svar = LEVERANTORER.filter((l) => l.enheter.batteri === "ja")
    .map((l) => ({
      l,
      k: kompatibilitet(
        l.slug,
        sysMarke ? { marke: sysMarke, modell: sysModell || undefined } : undefined,
        batMarke ? { marke: batMarke, modell: batModell || undefined } : undefined
      ),
    }))
    .sort((a, b) => (b.k ? STATUS_RANG[b.k.status] : 0) - (a.k ? STATUS_RANG[a.k.status] : 0) || a.l.namn.localeCompare(b.l.namn, "sv"));

  return (
    <div>
      <div className="rounded-3xl border-2 border-ink bg-sand p-5 sm:p-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="k-sys" className="block text-sm font-semibold text-ink mb-1">
            Växelriktare eller system
          </label>
          <select
            id="k-sys"
            value={sysMarke}
            onChange={(e) => {
              setSysMarke(e.target.value);
              setSysModell("");
            }}
            className={falt}
          >
            <option value="">Välj märke</option>
            {SYS_MARKEN.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.namn}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="k-sysm" className="block text-sm font-semibold text-ink mb-1">
            Modell
          </label>
          <select id="k-sysm" value={sysModell} onChange={(e) => setSysModell(e.target.value)} disabled={!sysModeller.length} className={falt}>
            <option value="">Vet inte</option>
            {sysModeller.map((m) => (
              <option key={m.id} value={m.id}>
                {m.namn}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="k-bat" className="block text-sm font-semibold text-ink mb-1">
            Batteri
          </label>
          <select
            id="k-bat"
            value={batMarke}
            onChange={(e) => {
              setBatMarke(e.target.value);
              setBatModell("");
            }}
            className={falt}
          >
            <option value="">Samma som systemet / vet inte</option>
            {BAT_MARKEN.map((m) => (
              <option key={m.slug} value={m.slug}>
                {m.namn}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="k-batm" className="block text-sm font-semibold text-ink mb-1">
            Batterimodell
          </label>
          <select id="k-batm" value={batModell} onChange={(e) => setBatModell(e.target.value)} disabled={!batModeller.length} className={falt}>
            <option value="">Vet inte</option>
            {batModeller.map((m) => (
              <option key={m.id} value={m.id}>
                {m.namn}
              </option>
            ))}
          </select>
        </div>
      </div>

      {!sysMarke && !batMarke ? (
        <p className="mt-6 text-ink/70">Välj märke ovan, gärna med modell, så visas vad varje leverantör har publicerat.</p>
      ) : (
        <div className="table-wrap mt-6 rounded-3xl border-2 border-ink bg-white p-2 sm:p-4" aria-live="polite">
          <table className="w-full text-left text-[0.95rem]">
            <thead>
              <tr className="border-b border-sand-dark text-ink/70">
                <th className="py-2 px-3 font-semibold">Leverantör</th>
                <th className="py-2 px-3 font-semibold">Status</th>
                <th className="py-2 px-3 font-semibold">Villkor och kommentar</th>
              </tr>
            </thead>
            <tbody>
              {svar.map(({ l, k }) => (
                <tr key={l.slug} className="border-b border-sand-dark/60 align-top last:border-0">
                  <td className="py-3 px-3 min-w-[9rem]">
                    <Logga namn={l.slug} hojd={16} className="mb-1.5 !block" />
                    <Link href={`/flexmarknaden/aggregatorer/${l.slug}`} className="font-bold text-ink underline decoration-leaf/40 underline-offset-[3px]">
                      {l.namn}
                    </Link>
                  </td>
                  <td className="py-3 px-3 min-w-[11rem]">
                    {k && <span className={`inline-block rounded-lg px-2 py-1 text-sm font-semibold ${STATUS_KLASS[k.status]}`}>{STATUS_NAMN[k.status]}</span>}
                  </td>
                  <td className="py-3 px-3 text-ink/80 text-sm">
                    {k?.text}{" "}
                    <a href={LEV_KOMP[l.slug]?.kalla} target="_blank" rel="noopener" className="underline underline-offset-[3px] text-ink/70">
                      Källa
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
