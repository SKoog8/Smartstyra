// Tid i Europe/Stockholm utan externa bibliotek. All beräkning sker i millisekunder (UTC), och den här filen
// översätter mellan svenska klockslag och UTC – även de dagar då klockan ställs om.

export const TZ = "Europe/Stockholm";
export const MINUTE = 60_000;
export const HOUR = 3_600_000;

const partsFmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Svensk lokal tid för ett UTC-ögonblick. */
export function local(ms: number): { date: string; hour: number; minute: number } {
  const p = Object.fromEntries(partsFmt.formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: Number(p.hour), minute: Number(p.minute) };
}

/** Skillnaden mellan svensk tid och UTC i millisekunder vid ett visst ögonblick (+1 h vintertid, +2 h sommartid). */
export function offsetMs(ms: number): number {
  const l = local(ms);
  const [y, m, d] = l.date.split("-").map(Number);
  const asUtc = Date.UTC(y, m - 1, d, l.hour, l.minute);
  return asUtc - Math.floor(ms / MINUTE) * MINUTE;
}

/**
 * UTC-ögonblicket för ett svenskt klockslag ett visst datum. Ett klockslag som inte finns (02.30 när klockan
 * ställs fram) hamnar en timme senare; ett som finns två gånger (02.30 när klockan ställs tillbaka) blir det första.
 */
export function fromLocal(date: string, hour: number, minute = 0): number {
  const [y, m, d] = date.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d, hour, minute);
  // Prova med förskjutningen före och efter en eventuell omställning samma dygn.
  const before = guess - offsetMs(guess - 12 * HOUR);
  const after = guess - offsetMs(guess + 12 * HOUR);
  const ok = [before, after].filter((t) => {
    const l = local(t);
    return l.date === date && l.hour === hour && l.minute === minute;
  });
  return ok.length ? Math.min(...ok) : before;
}

/** "2026-12-08" + n dagar */
export function addDays(date: string, n: number): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** "18:00" → { hour: 18, minute: 0 }. Ogiltigt värde ger null. */
export function parseClock(s: string): { hour: number; minute: number } | null {
  const m = /^(\d{1,2})[:.](\d{2})$/.exec(s.trim());
  if (!m) return null;
  const hour = Number(m[1]);
  const minute = Number(m[2]);
  return hour < 24 && minute < 60 ? { hour, minute } : null;
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Klockslag i svensk tid, avrundat till närmaste minut: "01.15". */
export function clock(ms: number): string {
  const l = local(Math.round(ms / MINUTE) * MINUTE);
  return `${pad(l.hour)}.${pad(l.minute)}`;
}

const WEEKDAYS = ["söndag", "måndag", "tisdag", "onsdag", "torsdag", "fredag", "lördag"];
const MONTHS = ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"];

export const weekday = (date: string) => WEEKDAYS[new Date(`${date}T12:00:00Z`).getUTCDay()];

/** "onsdag 9 december" */
export function longDate(date: string): string {
  const [, m, d] = date.split("-").map(Number);
  return `${weekday(date)} ${d} ${MONTHS[m - 1]}`;
}
