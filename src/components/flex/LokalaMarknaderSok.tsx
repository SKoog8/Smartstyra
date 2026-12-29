"use client";

import { useState } from "react";
import { LOKALA } from "@/lib/flex";

const STATUS: Record<string, string> = { aktiv: "Aktiv marknad", forsok: "Försöksprojekt" };

// Sök på elnätsbolag, ort eller postnummer. Postnummer ger bara en fingervisning: elnätsbolaget avgör.
export default function LokalaMarknaderSok() {
  const [q, setQ] = useState("");
  const s = q.trim().toLowerCase().replace(/\s+/g, "");
  const traffar = s
    ? LOKALA.filter(
        (m) =>
          m.kopare.some((k) => k.toLowerCase().replace(/\s+/g, "").includes(s)) ||
          m.orter.some((o) => o.toLowerCase().includes(s)) ||
          (/^\d+$/.test(s) && m.postnummer.some((p) => s.startsWith(p)))
      )
    : LOKALA;

  return (
    <div>
      <label htmlFor="lok-sok" className="block font-semibold text-ink mb-1">
        Elnätsbolag, ort eller postnummer
      </label>
      <input
        id="lok-sok"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="t.ex. Göteborg Energi, Mölndal eller 431 30"
        className="w-full max-w-md rounded-lg border-2 border-ink bg-white px-3 py-2 text-ink"
      />
      <p className="mt-2 text-sm text-ink/70">
        Elnätsbolaget står på din elnätsfaktura. Postnummer ger bara en fingervisning, eftersom flera elnätsbolag kan finnas
        i samma område.
      </p>

      <h2 className="sr-only">Marknader</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2" aria-live="polite">
        {traffar.map((m) => (
          <article key={m.slug} className="rounded-3xl border-2 border-ink bg-white p-5">
            <p className="eyebrow !mb-1">{STATUS[m.status] ?? m.status}</p>
            <h3 className="text-xl font-extrabold text-ink">{m.namn}</h3>
            <dl className="mt-3 grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
              <dt className="font-semibold text-ink/70">Köpare</dt>
              <dd className="text-ink/85">{m.kopare.join(", ")}</dd>
              <dt className="font-semibold text-ink/70">Område</dt>
              <dd className="text-ink/85">{m.orter.join(", ")}</dd>
              <dt className="font-semibold text-ink/70">Säsong</dt>
              <dd className="text-ink/85">{m.sasong}</dd>
              <dt className="font-semibold text-ink/70">Timmar</dt>
              <dd className="text-ink/85">{m.timmar}</dd>
              <dt className="font-semibold text-ink/70">Minsta bud</dt>
              <dd className="text-ink/85">{m.minstaBud ?? "Uppgift saknas"}</dd>
              <dt className="font-semibold text-ink/70">Via</dt>
              <dd className="text-ink/85">{m.aggregatorer.join(", ")}</dd>
            </dl>
            <p className="mt-3 text-sm text-ink/75">{m.fakta}</p>
            <p className="mt-3 text-sm">
              {m.kallor.map((k, i) => (
                <span key={k.url}>
                  {i > 0 && " · "}
                  <a href={k.url} target="_blank" rel="noopener" className="underline underline-offset-[3px] text-ink/70">
                    {k.titel}
                  </a>
                </span>
              ))}
            </p>
          </article>
        ))}
        {traffar.length === 0 && (
          <p className="text-ink/70 md:col-span-2">
            Vi känner inte till någon lokal flexmarknad för det du sökte på. Det kan ändå finnas försök hos ditt elnätsbolag:
            fråga dem, eller fråga din aggregator om lokal flex ingår där du bor.
          </p>
        )}
      </div>
    </div>
  );
}
