// Räknar ut hur mycket billigare det varit att ladda elbilen och värma varmvattnet på dygnets billigaste timmar,
// per elområde, under de tolv senaste hela månaderna. Resultatet används i planen på /ditt-hus.
// Källa: spotpriser från elprisetjustnu.se. Kör: node scripts/prisskillnad.mjs (gärna någon gång per kvartal).
import { writeFileSync } from "node:fs";

const TZ = "Europe/Stockholm";
const VAT = 1.25;
const hourOf = (iso) =>
  Number(new Intl.DateTimeFormat("sv-SE", { timeZone: TZ, hour: "2-digit", hourCycle: "h23" }).format(new Date(iso)));

const now = new Date();
const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 12, 1));
const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0));
const dates = [];
for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) dates.push(d.toISOString().slice(0, 10));

async function day(area, date) {
  const [y, m, d] = date.split("-");
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(`https://www.elprisetjustnu.se/api/v1/prices/${y}/${m}-${d}_${area}.json`);
      if (!res.ok) throw new Error(String(res.status));
      const sum = Array(24).fill(0);
      const n = Array(24).fill(0);
      for (const p of await res.json()) {
        const h = hourOf(p.time_start);
        sum[h] += p.SEK_per_kWh * 100;
        n[h]++;
      }
      return sum.map((s, h) => (n[h] ? s / n[h] : null));
    } catch {
      await new Promise((r) => setTimeout(r, 500 * (i + 1)));
    }
  }
  return null;
}

/** Snittpris när `kwh` läggs i timmarna `order`, med högst `power` kW per timme. */
function priceOf(p, order, kwh, power) {
  let left = kwh;
  let cost = 0;
  for (const h of order) {
    if (left <= 0) break;
    if (p[h] === null) continue;
    const take = Math.min(power, left);
    cost += take * p[h];
    left -= take;
  }
  return cost / (kwh - left);
}

const areas = {};
for (const area of ["SE1", "SE2", "SE3", "SE4"]) {
  const days = [];
  for (let i = 0; i < dates.length; i += 10)
    days.push(...(await Promise.all(dates.slice(i, i + 10).map((d) => day(area, d)))).filter(Boolean));
  const mean = (f) => (days.reduce((s, p) => s + f(p), 0) / days.length) * VAT;
  const cheap = (p) => p.map((v, h) => [v, h]).filter((x) => x[0] !== null).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const avg = (p) => p.filter((v) => v !== null).reduce((a, b) => a + b, 0) / p.filter((v) => v !== null).length;
  // Elbil: 7,4 kWh per dygn med 3,7 kW. Jämförs med snittpriset och med laddning direkt från klockan 17.
  const ev = mean((p) => priceOf(p, cheap(p), 7.4, 3.7));
  // Varmvatten: 9 kWh per dygn med 3 kW. Jämförs med snittpriset och med uppvärmning efter morgon och kväll.
  const water = mean((p) => priceOf(p, cheap(p), 9, 3));
  const r = (x) => Math.round(x);
  areas[area] = {
    days: days.length,
    avg: r(mean(avg)),
    ev: [r(mean(avg) - ev), r(mean((p) => priceOf(p, [17, 18, 19], 7.4, 3.7)) - ev)].sort((a, b) => a - b),
    water: [r(mean(avg) - water), r(mean((p) => (priceOf(p, [6, 7], 4.5, 3) + priceOf(p, [18, 19], 4.5, 3)) / 2) - water)].sort((a, b) => a - b),
  };
}

const out = { source: "elprisetjustnu.se", unit: "öre/kWh inklusive moms", from: dates[0], to: dates.at(-1), areas };
writeFileSync("data/prisskillnad.json", JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(out, null, 1));
