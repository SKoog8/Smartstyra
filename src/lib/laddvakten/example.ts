// Påhittade men typiska vinterpriser för "Prova ett exempel". De är INTE riktiga priser och märks som exempel
// på sidan. Dyrt på kvällen, billigast mitt i natten, dyrt igen på morgonen.

import type { PriceInterval } from "./calc";
import { fromLocal, local, MINUTE } from "./time";

// Öre/kWh exklusive moms per timme, 00–23
const SHAPE = [62, 48, 39, 31, 28, 34, 71, 128, 156, 141, 118, 104, 96, 92, 101, 124, 158, 182, 171, 149, 126, 104, 88, 74];
// Liten variation mellan kvartarna inom en timme
const QUARTER = [3, 1, -1, -3];

export function exampleIntervals(dates: string[]): PriceInterval[] {
  const out: PriceInterval[] = [];
  for (const date of dates) {
    for (let h = 0; h < 24; h++) {
      const hourStart = fromLocal(date, h, 0);
      // Timmen som saknas när klockan ställs fram hoppas över.
      if (local(hourStart).hour !== h) continue;
      for (let q = 0; q < 4; q++) {
        const start = hourStart + q * 15 * MINUTE;
        out.push({ start, end: start + 15 * MINUTE, spotOre: SHAPE[h] + QUARTER[q] });
      }
    }
  }
  return out;
}
