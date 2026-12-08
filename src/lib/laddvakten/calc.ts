// Laddvaktens beräkning: billigaste sammanhängande laddfönstret för en hel laddning.
// Samma kod används av kalkylatorn i webbläsaren och av mejlbevakningen på servern, och den testas separat
// (src/lib/laddvakten/calc.test.ts). Inga beroenden till React, Next eller nätverket.

import { addDays, fromLocal, HOUR, local, MINUTE, parseClock } from "./time";

export const AREAS = ["SE1", "SE2", "SE3", "SE4"] as const;
export type Area = (typeof AREAS)[number];

export const VAT = 0.25;

export interface Settings {
  area: Area;
  /** Hur långt bilen ska kunna köra, i mil */
  distanceMil: number;
  /** Vad hela laddningen får kosta, i kronor inklusive moms */
  budgetKr: number;
  /** Bilens förbrukning, kWh per mil */
  kwhPerMil: number;
  /** Laddförlust i procent av energin från elnätet */
  lossPct: number;
  /** Laddeffekt i kW */
  powerKw: number;
  /** Tidigast laddstart, "18:00" */
  from: string;
  /** Klar senast, "07:00" (dagen efter om den är tidigare än starten) */
  until: string;
  /** Elavtalets prisupplösning: 60 = timpris, 15 = kvartspris */
  resolution: 15 | 60;
  /** Rörlig elnätsavgift, öre/kWh exklusive moms */
  gridOre: number;
  /** Energiskatt, öre/kWh exklusive moms */
  taxOre: number;
  /** Elhandlarens påslag, öre/kWh exklusive moms */
  markupOre: number;
}

/** Exempelvärden. Allt utom elområde, sträcka och budget är uppskattningar som besökaren kan ändra. */
export const DEFAULTS: Settings = {
  area: "SE3",
  distanceMil: 10,
  budgetKr: 20,
  kwhPerMil: 1.8,
  lossPct: 10,
  powerKw: 5,
  from: "18:00",
  until: "07:00",
  resolution: 60,
  gridOre: 30,
  taxOre: 36,
  markupOre: 5,
};

const LIMITS: Record<keyof Omit<Settings, "area" | "from" | "until" | "resolution">, [number, number]> = {
  distanceMil: [0.5, 100],
  budgetKr: [0, 10_000],
  kwhPerMil: [0.5, 6],
  lossPct: [0, 50],
  powerKw: [1, 50],
  gridOre: [0, 300],
  taxOre: [0, 100],
  markupOre: [-50, 200],
};

/** Tar emot vad som helst (formulär, länk, sparade inställningar, API-anrop) och ger giltiga inställningar. */
export function sanitize(input: Partial<Record<keyof Settings, unknown>>): Settings {
  const s: Settings = { ...DEFAULTS };
  const area = String(input.area ?? "").toUpperCase();
  if ((AREAS as readonly string[]).includes(area)) s.area = area as Area;
  for (const k of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    const raw = input[k];
    if (raw === undefined || raw === null || raw === "") continue;
    const v = typeof raw === "number" ? raw : Number(String(raw).replace(",", "."));
    if (Number.isFinite(v)) s[k] = Math.min(LIMITS[k][1], Math.max(LIMITS[k][0], v));
  }
  for (const k of ["from", "until"] as const) {
    const c = parseClock(String(input[k] ?? ""));
    if (c) s[k] = `${String(c.hour).padStart(2, "0")}:${String(c.minute).padStart(2, "0")}`;
  }
  if (Number(input.resolution) === 15) s.resolution = 15;
  if (Number(input.resolution) === 60) s.resolution = 60;
  return s;
}

/** Ett prisintervall: [start, end) i UTC-millisekunder, spotpris i öre/kWh exklusive moms. */
export interface PriceInterval {
  start: number;
  end: number;
  spotOre: number;
}

export interface Energy {
  /** Energi som ska in i bilens batteri */
  carKwh: number;
  /** Energi som laddboxen tar från elnätet */
  gridKwh: number;
  hours: number;
  durationMs: number;
}

export function energy(s: Settings): Energy {
  const carKwh = s.distanceMil * s.kwhPerMil;
  const gridKwh = carKwh / (1 - s.lossPct / 100);
  const hours = gridKwh / s.powerKw;
  return { carKwh, gridKwh, hours, durationMs: hours * HOUR };
}

/** Pris per kWh i öre inklusive moms för ett visst spotpris. */
export const orePerKwh = (spotOre: number, s: Settings) => (spotOre + s.gridOre + s.taxOre + s.markupOre) * (1 + VAT);

export interface Night {
  /** Datum då laddfönstret börjar (svensk tid) */
  date: string;
  /** Datum då laddningen ska vara klar */
  endDate: string;
  windowStart: number;
  deadline: number;
  /** Tidigaste möjliga start: fönstrets början, eller nu om natten redan har börjat */
  earliest: number;
  /** Datum vars priser behövs */
  priceDates: string[];
}

/** Den natt (laddfönster) som gäller vid en viss tidpunkt: den första vars sluttid ännu inte har passerat. */
export function nightFor(now: number, s: Settings): Night {
  const from = parseClock(s.from)!;
  const until = parseClock(s.until)!;
  const overMidnight = until.hour * 60 + until.minute <= from.hour * 60 + from.minute;
  const today = local(now).date;
  for (const date of [addDays(today, -1), today, addDays(today, 1)]) {
    const endDate = overMidnight ? addDays(date, 1) : date;
    const windowStart = fromLocal(date, from.hour, from.minute);
    const deadline = fromLocal(endDate, until.hour, until.minute);
    if (deadline > now) {
      const earliest = Math.max(windowStart, Math.ceil(now / MINUTE) * MINUTE);
      return { date, endDate, windowStart, deadline, earliest, priceDates: date === endDate ? [date] : [date, endDate] };
    }
  }
  throw new Error("Hittade inget laddfönster");
}

/**
 * Prisintervall i den upplösning avtalet använder. Timpris räknas som medelvärdet av timmens fyra kvartar.
 * En timme där någon kvart saknas tas bort – då saknas priset för den timmen. Returnerar null om avtalet kräver
 * kvartspris men bara timpriser finns.
 */
export function toResolution(intervals: PriceInterval[], resolution: 15 | 60): PriceInterval[] | null {
  const sorted = [...intervals].sort((a, b) => a.start - b.start);
  if (resolution === 15) {
    return sorted.every((p) => p.end - p.start <= 15 * MINUTE) ? sorted : null;
  }
  const hours = new Map<number, PriceInterval[]>();
  for (const p of sorted) {
    const h = Math.floor(p.start / HOUR) * HOUR;
    hours.set(h, [...(hours.get(h) ?? []), p]);
  }
  const out: PriceInterval[] = [];
  for (const [h, ps] of hours) {
    const covered = ps.reduce((a, p) => a + (p.end - p.start), 0);
    if (covered !== HOUR) continue;
    const spot = ps.reduce((a, p) => a + p.spotOre * (p.end - p.start), 0) / HOUR;
    out.push({ start: h, end: h + HOUR, spotOre: spot });
  }
  return out;
}

export interface UsedInterval {
  start: number;
  end: number;
  /** Den del av intervallet som laddningen använder */
  from: number;
  to: number;
  kwh: number;
  spotOre: number;
  /** Totalpris per kWh inklusive moms */
  priceOre: number;
  costKr: number;
}

export interface Window {
  start: number;
  end: number;
  costKr: number;
  /** Andelen av kostnaden som är spotpris inklusive moms */
  spotKr: number;
  used: UsedInterval[];
}

export type Result =
  | {
      status: "ok";
      night: Night;
      energy: Energy;
      best: Window;
      withinBudget: boolean;
      /** Priserna täcker hela natten */
      complete: true;
    }
  | {
      /** Priserna täcker bara en del av natten. `best` är billigaste fönstret bland de priser som finns. */
      status: "partial";
      night: Night;
      energy: Energy;
      best: Window | null;
      withinBudget: boolean;
      complete: false;
      /** Hit räcker de publicerade priserna */
      pricedUntil: number;
    }
  | { status: "not_published"; night: Night; energy: Energy }
  | { status: "too_short"; night: Night; energy: Energy; maxMil: number }
  | { status: "wrong_resolution"; night: Night; energy: Energy };

/** Kostnaden för att ladda med full effekt från `start` i `durationMs`. Intervallen måste täcka hela tiden. */
export function costFrom(start: number, durationMs: number, intervals: PriceInterval[], s: Settings): Window {
  const end = start + durationMs;
  const used: UsedInterval[] = [];
  let costKr = 0;
  let spotKr = 0;
  for (const p of intervals) {
    const from = Math.max(p.start, start);
    const to = Math.min(p.end, end);
    if (to <= from) continue;
    const kwh = ((to - from) / HOUR) * s.powerKw;
    const priceOre = orePerKwh(p.spotOre, s);
    const c = (kwh * priceOre) / 100;
    costKr += c;
    spotKr += (kwh * p.spotOre * (1 + VAT)) / 100;
    used.push({ start: p.start, end: p.end, from, to, kwh, spotOre: p.spotOre, priceOre, costKr: c });
  }
  return { start, end, costKr, spotKr, used };
}

/** Hur långt priserna räcker utan lucka, räknat från `from`. */
function coveredUntil(from: number, intervals: PriceInterval[]): number | null {
  let t = from;
  let any = false;
  for (const p of intervals) {
    if (p.end <= t) continue;
    if (p.start > t) break;
    t = p.end;
    any = true;
  }
  return any ? t : null;
}

const EPS = 1e-9;

/**
 * Billigaste sammanhängande laddfönstret inom natten. Med konstant pris per intervall ligger det billigaste
 * fönstret alltid med start eller slut på en intervallgräns (eller vid nattens gränser), så det räcker att
 * pröva de tiderna. Lika dyra fönster: det tidigaste vinner.
 */
export function findCheapest(rawIntervals: PriceInterval[], s: Settings, now: number): Result {
  const night = nightFor(now, s);
  const e = energy(s);
  const available = night.deadline - night.earliest;
  if (e.durationMs > available + EPS) {
    const maxGridKwh = (Math.max(0, available) / HOUR) * s.powerKw;
    const maxMil = Math.floor(((maxGridKwh * (1 - s.lossPct / 100)) / s.kwhPerMil) * 10) / 10;
    return { status: "too_short", night, energy: e, maxMil };
  }

  const intervals = toResolution(rawIntervals, s.resolution);
  if (!intervals) return { status: "wrong_resolution", night, energy: e };
  const relevant = intervals.filter((p) => p.end > night.earliest && p.start < night.deadline);
  const until = coveredUntil(night.earliest, relevant);
  if (until === null) return { status: "not_published", night, energy: e };

  const complete = until >= night.deadline;
  const lastEnd = Math.min(until, night.deadline);
  const latestStart = lastEnd - e.durationMs;

  let best: Window | null = null;
  if (latestStart >= night.earliest - EPS) {
    const candidates = new Set<number>([night.earliest, Math.max(night.earliest, latestStart)]);
    for (const p of relevant) {
      for (const t of [p.start, p.end, p.start - e.durationMs, p.end - e.durationMs]) {
        if (t >= night.earliest - EPS && t <= latestStart + EPS) candidates.add(Math.min(Math.max(t, night.earliest), latestStart));
      }
    }
    for (const start of [...candidates].sort((a, b) => a - b)) {
      const w = costFrom(start, e.durationMs, relevant, s);
      if (!best || w.costKr < best.costKr - EPS) best = w;
    }
  }

  const withinBudget = best !== null && best.costKr <= s.budgetKr + EPS;
  if (complete) return { status: "ok", night, energy: e, best: best!, withinBudget, complete: true };
  return { status: "partial", night, energy: e, best, withinBudget, complete: false, pricedUntil: until };
}

/** Elprisetjustnu.se:s svar för ett dygn → prisintervall. */
export function parseApiDay(raw: unknown): PriceInterval[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((p: { SEK_per_kWh?: unknown; time_start?: unknown; time_end?: unknown }) => ({
      start: Date.parse(String(p.time_start)),
      end: Date.parse(String(p.time_end)),
      spotOre: Number(p.SEK_per_kWh) * 100,
    }))
    .filter((p) => Number.isFinite(p.start) && Number.isFinite(p.end) && Number.isFinite(p.spotOre) && p.end > p.start);
}
