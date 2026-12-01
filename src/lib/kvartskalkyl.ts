// Beräkningar för verktyget "Lönar sig kvartspris för dig?" (/lonar-sig-kvartspris).
// Allt räknas i webbläsaren med riktiga spotpriser från elprisetjustnu.se. Påslag, elnät och skatt ingår inte,
// eftersom de är desamma oavsett om du har månadspris eller kvartspris.

export type AreaId = "SE1" | "SE2" | "SE3" | "SE4";

/** Spotpris per dag och timme i öre/kWh exklusive moms. Index: [dag][timme], null om timmen saknas. */
export type PriceMonth = { dates: string[]; hours: (number | null)[][] };

const TZ = "Europe/Stockholm";
const hourOf = (iso: string) =>
  Number(new Intl.DateTimeFormat("sv-SE", { timeZone: TZ, hour: "2-digit", hourCycle: "h23" }).format(new Date(iso)));

const cache = new Map<string, (number | null)[] | null>();

export async function fetchDay(area: AreaId, date: string): Promise<(number | null)[] | null> {
  const key = `${area}-${date}`;
  if (cache.has(key)) return cache.get(key)!;
  const [y, m, d] = date.split("-");
  try {
    const res = await fetch(`https://www.elprisetjustnu.se/api/v1/prices/${y}/${m}-${d}_${area}.json`);
    if (!res.ok) throw new Error();
    const raw = (await res.json()) as { SEK_per_kWh: number; time_start: string }[];
    const sum = Array(24).fill(0);
    const n = Array(24).fill(0);
    for (const p of raw) {
      const h = hourOf(p.time_start);
      sum[h] += p.SEK_per_kWh * 100;
      n[h] += 1;
    }
    const hours = sum.map((s, h) => (n[h] ? s / n[h] : null));
    cache.set(key, hours);
    return hours;
  } catch {
    cache.set(key, null);
    return null;
  }
}

export function daysOfMonth(ym: string): string[] {
  const [y, m] = ym.split("-").map(Number);
  const last = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: last }, (_, i) => `${ym}-${String(i + 1).padStart(2, "0")}`);
}

export async function fetchDays(area: AreaId, dates: string[]): Promise<PriceMonth> {
  const hours: (number | null)[][] = [];
  const ok: string[] = [];
  // Hämta i omgångar så att vi inte skickar trettio anrop samtidigt.
  for (let i = 0; i < dates.length; i += 8) {
    const batch = dates.slice(i, i + 8);
    const res = await Promise.all(batch.map((d) => fetchDay(area, d)));
    res.forEach((r, j) => {
      if (r) {
        hours.push(r);
        ok.push(batch[j]);
      }
    });
  }
  return { dates: ok, hours };
}

/** Typprofiler: hur husets förbrukning (utom elbil och beredare) brukar fördela sig över dygnet. Uppskattningar. */
export const PROFILES = {
  elvarme: {
    label: "Villa med elvärme eller värmepump",
    hint: "Jämn grundlast med toppar morgon och kväll.",
    w: [0.8, 0.75, 0.75, 0.75, 0.8, 0.9, 1.15, 1.3, 1.2, 1.0, 0.95, 0.95, 0.95, 0.9, 0.9, 0.95, 1.1, 1.3, 1.4, 1.35, 1.25, 1.1, 0.95, 0.85],
  },
  jobbar: {
    label: "Borta på dagarna",
    hint: "Låg förbrukning dagtid, mycket på morgonen och kvällen.",
    w: [0.7, 0.65, 0.65, 0.65, 0.7, 0.85, 1.3, 1.45, 1.0, 0.75, 0.7, 0.7, 0.75, 0.7, 0.75, 0.9, 1.2, 1.55, 1.65, 1.55, 1.4, 1.2, 0.95, 0.8],
  },
  hemma: {
    label: "Hemma dagtid",
    hint: "Förbrukningen är jämnare och mer utspridd över dagen.",
    w: [0.75, 0.7, 0.7, 0.7, 0.75, 0.85, 1.0, 1.1, 1.15, 1.15, 1.15, 1.2, 1.2, 1.15, 1.1, 1.1, 1.15, 1.25, 1.3, 1.25, 1.15, 1.0, 0.9, 0.8],
  },
} as const;
export type ProfileId = keyof typeof PROFILES;

export interface Flex {
  /** kWh per dygn för elbilen */
  evKwh: number;
  evPower: number;
  /** När bilen laddas i dag, om den inte styrs */
  evNow: "kvall" | "natt";
  /** kWh per dygn för varmvattenberedaren */
  waterKwh: number;
}

export interface Result {
  days: number;
  totalKwh: number;
  /** Månadsmedel av spotpriset, öre/kWh exkl. moms */
  monthAvg: number;
  /** Kostnad för spotpriset i kr inkl. moms */
  costMonthly: number;
  costQuarter: number;
  costSmart: number;
  /** Ditt snittpris med kvartspris, öre/kWh exkl. moms */
  avgQuarter: number;
  avgSmart: number;
  /** Billigaste och dyraste timmen i snitt */
  cheapHour: number;
  dearHour: number;
}

const VAT = 1.25;

/** Lägg `kwh` i de billigaste timmarna under dygnet, med högst `power` kW per timme. */
function placeCheapest(prices: (number | null)[], kwh: number, power: number): number[] {
  const out = Array(24).fill(0);
  const order = prices
    .map((p, h) => [p, h] as const)
    .filter((x): x is readonly [number, number] => x[0] !== null)
    .sort((a, b) => a[0] - b[0]);
  let left = kwh;
  for (const [, h] of order) {
    if (left <= 0) break;
    const take = Math.min(power, left);
    out[h] += take;
    left -= take;
  }
  return out;
}

/** Lägg `kwh` i följd från `start`, med högst `power` kW per timme. */
function placeFrom(start: number, kwh: number, power: number): number[] {
  const out = Array(24).fill(0);
  let left = kwh;
  for (let i = 0; i < 24 && left > 0; i++) {
    const take = Math.min(power, left);
    out[(start + i) % 24] += take;
    left -= take;
  }
  return out;
}

const cost = (prices: (number | null)[], load: number[]) =>
  load.reduce((sum, kwh, h) => sum + kwh * (prices[h] ?? 0), 0);

/**
 * Jämför månadspris, kvartspris och kvartspris med smart styrning.
 * `load` är antingen en profil (kWh per månad fördelas på dygnets timmar) eller exakt förbrukning per dag och timme.
 */
export function compare(
  prices: PriceMonth,
  load: { profile: ProfileId; monthKwh: number } | { exact: number[][] },
  flex: Flex
): Result {
  const days = prices.hours.length;
  const all = prices.hours.flat().filter((x): x is number => x !== null);
  const monthAvg = all.reduce((a, b) => a + b, 0) / all.length;

  let total = 0;
  let qOre = 0;
  let sOre = 0;
  const hourSum = Array(24).fill(0);
  const hourN = Array(24).fill(0);

  const flexDay = flex.evKwh + flex.waterKwh;
  prices.hours.forEach((p, d) => {
    p.forEach((v, h) => {
      if (v !== null) {
        hourSum[h] += v;
        hourN[h] += 1;
      }
    });

    // Husets förbrukning utom det som går att flytta.
    let base: number[];
    if ("exact" in load) {
      const day = load.exact[d] ?? Array(24).fill(0);
      const dayTotal = day.reduce((a, b) => a + b, 0);
      const share = dayTotal > 0 ? Math.max(0, dayTotal - flexDay) / dayTotal : 0;
      base = day.map((k) => k * share);
    } else {
      const w = PROFILES[load.profile].w;
      const ws = w.reduce((a, b) => a + b, 0);
      const baseDay = Math.max(0, load.monthKwh / days - flexDay);
      base = w.map((x) => (baseDay * x) / ws);
    }

    // Så laddas bilen och värms vattnet i dag, utan styrning.
    const evNow = placeFrom(flex.evNow === "kvall" ? 17 : 22, flex.evKwh, flex.evPower);
    const waterNow = placeFrom(6, flex.waterKwh / 2, 3).map((x, h) => x + placeFrom(18, flex.waterKwh / 2, 3)[h]);
    // Med smart styrning: de billigaste timmarna samma dygn.
    const evSmart = placeCheapest(p, flex.evKwh, flex.evPower);
    const waterSmart = placeCheapest(p, flex.waterKwh, 3);

    // Med uppladdad förbrukning vet vi exakt hur det ser ut i dag. Det flyttbara tas då från resten av dygnet.
    const nowLoad = "exact" in load ? (load.exact[d] ?? Array(24).fill(0)) : base.map((b, h) => b + evNow[h] + waterNow[h]);
    const smartLoad = base.map((b, h) => b + evSmart[h] + waterSmart[h]);
    total += nowLoad.reduce((a, b) => a + b, 0);
    qOre += cost(p, nowLoad);
    sOre += cost(p, smartLoad);
  });

  const hourAvg = hourSum.map((s, h) => (hourN[h] ? s / hourN[h] : Infinity));
  const cheapHour = hourAvg.indexOf(Math.min(...hourAvg));
  const dearHour = hourAvg.indexOf(Math.max(...hourAvg.map((x) => (x === Infinity ? -Infinity : x))));

  return {
    days,
    totalKwh: total,
    monthAvg,
    costMonthly: (total * monthAvg * VAT) / 100,
    costQuarter: (qOre * VAT) / 100,
    costSmart: (sOre * VAT) / 100,
    avgQuarter: total ? qOre / total : 0,
    avgSmart: total ? sOre / total : 0,
    cheapHour,
    dearHour,
  };
}

/**
 * Läser en export av timförbrukning från nätbolaget (CSV eller text). Varje rad behöver ett datum (ÅÅÅÅ-MM-DD),
 * en tid (TT:MM) och en förbrukning i kWh. Värden per kvart summeras till timmar.
 */
export function parseUsage(text: string): Map<string, number[]> {
  const days = new Map<string, number[]>();
  for (const line of text.split(/\r?\n/)) {
    const date = line.match(/(20\d\d)-(\d\d)-(\d\d)/);
    if (!date) continue;
    const rest = line.slice((date.index ?? 0) + date[0].length);
    const time = rest.match(/(\d{1,2})[:.](\d\d)/);
    const hour = time ? Number(time[1]) : 0;
    const afterTime = time ? rest.slice((time.index ?? 0) + time[0].length) : rest;
    const nums = afterTime.match(/-?\d+(?:[.,]\d+)?/g);
    if (!nums || hour > 23) continue;
    const kwh = Number(nums[nums.length - 1].replace(",", "."));
    if (!Number.isFinite(kwh) || kwh < 0 || kwh > 100) continue;
    const key = date[0];
    if (!days.has(key)) days.set(key, Array(24).fill(0));
    days.get(key)![hour] += kwh;
  }
  return days;
}
