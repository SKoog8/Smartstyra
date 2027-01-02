"use client";

import { useEffect, useState } from "react";
import Logga from "@/components/Logga";
import Link from "next/link";
import data from "../../data/sol-batteri-laddbox.json";

type Item = {
  id: string;
  name: string;
  model: string;
  source: string;
  values: Record<string, string>;
  flags: Record<string, boolean>;
  num?: Record<string, number>;
  bestFor: string;
};
type Category = {
  id: string;
  name: string;
  intro: string;
  guide: { href: string; label: string };
  columns: string[][];
  filters: string[][];
  sorts: string[][];
  items: Item[];
  note: string;
};

const CATEGORIES = data.categories as Category[];

export default function SolBatteriLaddboxJamfor() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const [filters, setFilters] = useState<string[]>([]);
  const [sort, setSort] = useState("");

  // Länkar som /solceller-batteri-laddbox#laddboxar öppnar rätt flik.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (CATEGORIES.some((c) => c.id === hash)) setActive(hash);
  }, []);

  const cat = CATEGORIES.find((c) => c.id === active)!;

  function choose(id: string) {
    setActive(id);
    setFilters([]);
    setSort("");
    window.history.replaceState(null, "", `#${id}`);
  }

  const toggle = (key: string) =>
    setFilters((f) => (f.includes(key) ? f.filter((k) => k !== key) : [...f, key]));

  let items = cat.items.filter((it) => filters.every((f) => it.flags[f]));
  if (sort) items = [...items].sort((a, b) => (b.num?.[sort] ?? 0) - (a.num?.[sort] ?? 0));

  return (
    <div>
      <div role="tablist" aria-label="Välj vad du vill jämföra" className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={c.id === active}
            onClick={() => choose(c.id)}
            className={`rounded-full border-2 border-ink px-5 py-2 font-semibold transition-colors ${
              c.id === active ? "bg-ink text-sand" : "bg-white text-ink hover:bg-mint"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <section role="tabpanel" className="mt-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink">{cat.name}</h2>
        <p className="mt-2 text-ink/70 max-w-3xl">
          {cat.intro} <Link href={cat.guide.href} className="font-semibold underline decoration-leaf/40 underline-offset-[3px]">{cat.guide.label}</Link>
        </p>

        {(cat.filters.length > 0 || cat.sorts.length > 0) && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            {cat.filters.map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 font-medium text-ink cursor-pointer">
                <input type="checkbox" checked={filters.includes(key)} onChange={() => toggle(key)} className="h-4 w-4 accent-leaf" />
                {label}
              </label>
            ))}
            {cat.sorts.length > 0 && (
              <label className="flex items-center gap-2 font-medium text-ink">
                Sortera
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border-2 border-ink bg-white px-2 py-1">
                  <option value="">Som listan</option>
                  {cat.sorts.map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}

        <div className="table-wrap mt-6 rounded-3xl border-2 border-ink bg-white p-2 sm:p-4">
          <table className="w-full text-left text-[0.95rem]">
            <thead>
              <tr className="border-b border-sand-dark text-ink/70">
                <th className="py-2 px-3 font-semibold">Modell</th>
                {cat.columns.map(([key, label]) => (
                  <th key={key} className="py-2 px-3 font-semibold">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.id} className="border-b border-sand-dark/60 align-top last:border-0">
                  <td className="py-3 px-3 min-w-[12rem]">
                    <Logga namn={it.name} hojd={17} className="mb-2 !block" />
                    <a href={it.source} target="_blank" rel="noopener" className="font-bold text-ink underline decoration-leaf/40 underline-offset-[3px]">
                      {it.name}
                    </a>
                    {it.model && <p className="text-xs text-ink/70">{it.model}</p>}
                    <p className="mt-1 text-sm text-ink/70">{it.bestFor}</p>
                  </td>
                  {cat.columns.map(([key]) => {
                    const v = it.values[key];
                    return (
                      <td key={key} className="py-3 px-3 text-ink/80">
                        {v && v !== "–" ? v : <span className="text-ink/30" aria-label="Inte angivet">–</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={cat.columns.length + 1} className="py-6 px-3 text-ink/70">
                    Ingen modell uppfyller alla val. Ta bort ett filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-ink/70 max-w-3xl">
          {cat.note} Modellnamnet länkar till tillverkarens produktsida eller datablad.
        </p>
      </section>
    </div>
  );
}
