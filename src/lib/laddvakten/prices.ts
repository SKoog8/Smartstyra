// Hämtar spotpriser per kvart från elprisetjustnu.se – samma öppna källa som elprissidan använder.
// Fetch-funktionen skickas in, så att servern kan använda Next:s cache och testerna egna priser.

import { parseApiDay, type Area, type PriceInterval } from "./calc";

export type Fetcher = (url: string) => Promise<{ status: number; json(): Promise<unknown> }>;

export interface PriceLoad {
  intervals: PriceInterval[];
  /** Datum som inte är publicerade än (404 från källan) */
  missing: string[];
  /** Något datum gick inte att hämta (nätverksfel eller serverfel) */
  failed: boolean;
}

export const priceUrl = (area: Area, date: string) => {
  const [y, m, d] = date.split("-");
  return `https://www.elprisetjustnu.se/api/v1/prices/${y}/${m}-${d}_${area}.json`;
};

export async function loadPrices(area: Area, dates: string[], fetcher: Fetcher): Promise<PriceLoad> {
  const out: PriceLoad = { intervals: [], missing: [], failed: false };
  await Promise.all(
    dates.map(async (date) => {
      try {
        const res = await fetcher(priceUrl(area, date));
        if (res.status === 404) {
          out.missing.push(date);
          return;
        }
        if (res.status !== 200) {
          out.failed = true;
          return;
        }
        const day = parseApiDay(await res.json());
        if (day.length === 0) out.missing.push(date);
        out.intervals.push(...day);
      } catch {
        out.failed = true;
      }
    })
  );
  out.intervals.sort((a, b) => a.start - b.start);
  out.missing.sort();
  return out;
}
