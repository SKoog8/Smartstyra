// Delningslänkar till Laddvakten. Länken bär bara inställningar – aldrig e-post eller annat personligt.

import { DEFAULTS, sanitize, type Settings } from "./calc";

export const PARAMS: [keyof Settings, string][] = [
  ["area", "omrade"],
  ["distanceMil", "mil"],
  ["budgetKr", "kr"],
  ["kwhPerMil", "kwhmil"],
  ["lossPct", "forlust"],
  ["powerKw", "kw"],
  ["from", "fran"],
  ["until", "klar"],
  ["resolution", "pris"],
  ["gridOre", "nat"],
  ["taxOre", "skatt"],
  ["markupOre", "paslag"],
];

/** Sökvägen med inställningarna, t.ex. "/laddvakten?omrade=SE3&mil=10&kr=20". Standardvärden utelämnas. */
export function sharePath(s: Settings): string {
  const q = new URLSearchParams();
  for (const [k, p] of PARAMS) {
    if (k === "area" || k === "distanceMil" || k === "budgetKr" || s[k] !== DEFAULTS[k]) q.set(p, String(s[k]));
  }
  return `/laddvakten?${q}`;
}

/** De inställningar som finns i en länk, utan standardvärden ifyllda. */
export function fromParams(q: URLSearchParams): Partial<Record<keyof Settings, string>> {
  const out: Partial<Record<keyof Settings, string>> = {};
  for (const [k, p] of PARAMS) {
    const v = q.get(p);
    if (v !== null) out[k] = v;
  }
  return out;
}

export const settingsFromParams = (q: URLSearchParams) => sanitize(fromParams(q));
