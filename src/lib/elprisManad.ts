// Månadssnitt för elpriset per elområde. Avslutade månader kommer från data/elpris-manader.json (fylls på med
// scripts/elpris-manader.mjs). Månader som saknas där – och innevarande månad – räknas fram live från samma API
// som elprissidan, med lång cache för dagar som redan har passerat (de priserna ändras aldrig).
import { AREAS, fetchDay, swedishDate, type AreaId, type Day } from "./elpris";
import stored from "../../data/elpris-manader.json";

export interface MonthArea {
  /** Snitt av timpriserna i öre/kWh exklusive moms */
  avg: number;
  days: number;
  min: { date: string; avg: number };
  max: { date: string; avg: number };
  /** Snittpris per timme på dygnet (00–23), öre exkl. moms */
  hours: number[];
}

export type MonthData = Record<AreaId, MonthArea | null>;

export const FIRST_MONTH = "2023-01";

const MONTH_NAMES = [
  "januari",
  "februari",
  "mars",
  "april",
  "maj",
  "juni",
  "juli",
  "augusti",
  "september",
  "oktober",
  "november",
  "december",
];

export const currentMonth = () => swedishDate(0).slice(0, 7);

export const daysIn = (month: string) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
};

export const addMonths = (month: string, n: number) => {
  const [y, m] = month.split("-").map(Number);
  const t = y * 12 + (m - 1) + n;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
};

/** "2026-12" → "december 2026" */
export const monthName = (month: string) => `${MONTH_NAMES[Number(month.slice(5)) - 1]} ${month.slice(0, 4)}`;

/** "2026-12" → "december-2026" (adressen) */
export const monthSlug = (month: string) => monthName(month).replace(" ", "-");

/** "december-2026" → "2026-12", eller null om det inte är en månad vi har priser för. */
export function parseMonthSlug(slug: string): string | null {
  const m = /^([a-z]+)-(\d{4})$/.exec(slug);
  if (!m) return null;
  const i = MONTH_NAMES.indexOf(m[1]);
  if (i < 0) return null;
  const month = `${m[2]}-${String(i + 1).padStart(2, "0")}`;
  return month >= FIRST_MONTH && month <= currentMonth() ? month : null;
}

/** Alla månader vi har priser för, äldst först, inklusive innevarande månad. */
export function allMonths(): string[] {
  const out: string[] = [];
  for (let m = FIRST_MONTH; m <= currentMonth(); m = addMonths(m, 1)) out.push(m);
  return out;
}

export const monthPath = (month: string) => `/elpris/historik/${monthSlug(month)}`;

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Samma uträkning som scripts/elpris-manader.mjs. */
function summarize(days: (Day | null)[]): MonthArea | null {
  const ok = days.filter((d): d is Day => d !== null);
  if (ok.length === 0) return null;
  const hours = Array.from({ length: 24 }, (_, h) => {
    const v = ok.map((d) => d.hours[h]).filter((x): x is number => x !== null);
    return r1(v.reduce((a, b) => a + b, 0) / v.length);
  });
  const min = ok.reduce((a, b) => (b.avg < a.avg ? b : a));
  const max = ok.reduce((a, b) => (b.avg > a.avg ? b : a));
  return {
    avg: r1(ok.reduce((a, d) => a + d.avg, 0) / ok.length),
    days: ok.length,
    min: { date: min.date, avg: r1(min.avg) },
    max: { date: max.date, avg: r1(max.avg) },
    hours,
  };
}

const storedMonths = (stored as { months: Record<string, MonthData> }).months;

async function liveArea(area: AreaId, month: string): Promise<MonthArea | null> {
  const today = swedishDate(0);
  const dates = Array.from({ length: daysIn(month) }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`).filter(
    (d) => d <= today
  );
  // Passerade dagar ändras aldrig och kan cachas en månad; dagens pris byggs om var 15:e minut.
  const days = await Promise.all(dates.map((d) => fetchDay(area, d, d === today ? 900 : 2_592_000)));
  return summarize(days);
}

/** Månadens snitt per elområde. `partial` är sant för innevarande månad. */
export async function getMonth(month: string): Promise<{ data: MonthData; partial: boolean }> {
  const partial = month === currentMonth();
  const s = storedMonths[month];
  if (s && !partial) return { data: s, partial };
  const areas = await Promise.all(AREAS.map((a) => liveArea(a.id, month)));
  return { data: Object.fromEntries(AREAS.map((a, i) => [a.id, areas[i]])) as MonthData, partial };
}

/** De `n` billigaste (eller dyraste) timmarna i snitt, i tidsordning. */
export function extremeHours(hours: number[], n: number, dearest = false): number[] {
  return hours
    .map((p, h) => [p, h] as const)
    .sort((a, b) => (dearest ? b[0] - a[0] : a[0] - b[0]))
    .slice(0, n)
    .map(([, h]) => h)
    .sort((a, b) => a - b);
}
