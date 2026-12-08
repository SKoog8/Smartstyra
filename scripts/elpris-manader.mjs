// Räknar fram månadssnitt för elpriset per elområde och sparar dem i data/elpris-manader.json.
// Källa: elprisetjustnu.se (samma öppna API som elprissidan använder).
//
// Kör: node scripts/elpris-manader.mjs
// Skriptet hoppar över månader som redan finns i filen, så det räcker att köra det en gång i början av varje
// månad för att lägga till den månad som just tog slut. Månader som saknas i filen räknas fram live på sajten,
// så sidorna fungerar även om skriptet inte har körts – filen gör bara sajten snabbare och snällare mot API:et.

import { readFileSync, writeFileSync, existsSync } from "node:fs";

const FILE = new URL("../data/elpris-manader.json", import.meta.url);
const AREAS = ["SE1", "SE2", "SE3", "SE4"];
const FIRST = "2023-01";
const TZ = "Europe/Stockholm";

const hourOf = (iso) =>
  Number(new Intl.DateTimeFormat("sv-SE", { timeZone: TZ, hour: "2-digit", hourCycle: "h23" }).format(new Date(iso)));

const swedishToday = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

const daysIn = (month) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).getUTCDate();
};

const nextMonth = (month) => {
  const [y, m] = month.split("-").map(Number);
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
};

async function fetchDay(area, date) {
  const [y, m, d] = date.split("-");
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(`https://www.elprisetjustnu.se/api/v1/prices/${y}/${m}-${d}_${area}.json`);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.json();
      const sum = Array(24).fill(0);
      const n = Array(24).fill(0);
      for (const p of raw) {
        const h = hourOf(p.time_start);
        sum[h] += p.SEK_per_kWh * 100;
        n[h] += 1;
      }
      const hours = sum.map((s, h) => (n[h] ? s / n[h] : null));
      const vals = hours.filter((v) => v !== null);
      return { date, hours, avg: vals.reduce((a, b) => a + b, 0) / vals.length };
    } catch (e) {
      await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      if (attempt === 3) throw new Error(`${area} ${date}: ${e.message}`);
    }
  }
}

const r1 = (v) => Math.round(v * 10) / 10;

/** Samma uträkning som src/lib/elprisManad.ts gör live. */
function summarize(days) {
  const ok = days.filter(Boolean);
  if (ok.length === 0) return null;
  const hours = Array.from({ length: 24 }, (_, h) => {
    const v = ok.map((d) => d.hours[h]).filter((x) => x !== null);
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

const data = existsSync(FILE)
  ? JSON.parse(readFileSync(FILE, "utf8"))
  : { source: "https://www.elprisetjustnu.se", unit: "öre/kWh exklusive moms", months: {} };

const thisMonth = swedishToday().slice(0, 7);
for (let month = FIRST; month < thisMonth; month = nextMonth(month)) {
  const done = data.months[month] && AREAS.every((a) => data.months[month][a]?.days === daysIn(month));
  if (done) continue;
  const result = {};
  for (const area of AREAS) {
    const dates = Array.from({ length: daysIn(month) }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
    const days = [];
    // Några dagar åt gången, för att inte belasta API:et.
    for (let i = 0; i < dates.length; i += 6) days.push(...(await Promise.all(dates.slice(i, i + 6).map((d) => fetchDay(area, d)))));
    result[area] = summarize(days);
  }
  data.months[month] = result;
  console.log(month, AREAS.map((a) => `${a} ${result[a]?.avg}`).join("  "));
}

data.updated = swedishToday();
data.months = Object.fromEntries(Object.entries(data.months).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(FILE, JSON.stringify(data, null, 1) + "\n");
console.log("Sparat", Object.keys(data.months).length, "månader");
