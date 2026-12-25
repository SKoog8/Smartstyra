// Hämtar Svenska kraftnäts kapacitetspriser för stödtjänster från Mimer (mimer.svk.se)
// och räknar fram månadssnitt. Skriver data/flex/svk-priser.json.
//
// Kör: node scripts/flex-prishistorik.mjs [från YYYY-MM] [till YYYY-MM]
// Standard: 2024-01 till senaste hela månaden.
//
// FCR-N, FCR-D upp och FCR-D ned: kolumnen "Pris (EUR/MW)" (ett pris för hela Sverige per timme).
// aFRR och mFRR: kapacitetsmarknadens pris för elområde SE3 (SN3), bara perioder där volym > 0.
// Priserna är vad Svenska kraftnät betalar till BSP:er (aggregatorer), inte vad hushåll får.

import { writeFileSync, mkdirSync } from "node:fs";

const BASE = "https://mimer.svk.se";

function monthRange(from, to) {
  const out = [];
  let [y, m] = from.split("-").map(Number);
  const [ty, tm] = to.split("-").map(Number);
  while (y < ty || (y === ty && m <= tm)) {
    out.push(`${y}-${String(m).padStart(2, "0")}`);
    m++;
    if (m > 12) {
      m = 1;
      y++;
    }
  }
  return out;
}

function mimerDate(y, m, d) {
  return encodeURIComponent(`${String(m).padStart(2, "0")}/${String(d).padStart(2, "0")}/${y} 00:00:00`);
}

// Mimer räknar slutdatumet som en hel dag, så perioden slutar på månadens sista dag.
function period(month) {
  const [y, m] = month.split("-").map(Number);
  const lastDay = new Date(y, m, 0).getDate();
  return `periodFrom=${mimerDate(y, m, 1)}&periodTo=${mimerDate(y, m, lastDay)}`;
}

const num = (s) => {
  if (s === undefined || s === "") return NaN;
  return Number(String(s).replace(",", "."));
};

async function fetchText(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "smartstyra-prishistorik" } });
      if (res.ok) return (await res.text()).replace(/^\uFEFF/, "");
    } catch {}
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Error(`Kunde inte hämta ${url}`);
}

function parse(text) {
  const lines = text.trim().split(/\r?\n/);
  const head = lines[0].split(";");
  return { head, rows: lines.slice(1).map((l) => l.split(";")).filter((r) => /^\d{4}-\d{2}-\d{2}/.test(r[0])) };
}

const mean = (arr) => {
  const v = arr.filter((x) => Number.isFinite(x));
  if (!v.length) return null;
  return Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10;
};

async function fcr(month) {
  const t = await fetchText(`${BASE}/PrimaryRegulation/DownloadText?${period(month)}&auctionTypeId=1&productTypeId=0`);
  const { head, rows } = parse(t);
  const col = (name) => head.findIndex((h) => h.trim() === name);
  const iN = col("FCR-N Pris (EUR/MW)");
  const iU = col("FCR-D upp Pris (EUR/MW)");
  const iD = col("FCR-D ned Pris (EUR/MW)");
  return {
    fcrN: iN < 0 ? null : mean(rows.map((r) => num(r[iN]))),
    fcrDUpp: iU < 0 ? null : mean(rows.map((r) => num(r[iU]))),
    fcrDNed: iD < 0 ? null : mean(rows.map((r) => num(r[iD]))),
    timmar: rows.length,
  };
}

async function frr(path, prefix, month) {
  const t = await fetchText(`${BASE}/${path}/DownloadText?${period(month)}&ConstraintAreaId=0`);
  const { head, rows } = parse(t);
  const col = (name) => head.findIndex((h) => h.trim() === name);
  const iA = col("Elområde");
  const iUp = col(`${prefix} Upp Pris (EUR/MW)`);
  const iUv = col(`${prefix} Upp Volym (MW)`);
  const iNp = col(`${prefix} Ned Pris (EUR/MW)`);
  const iNv = col(`${prefix} Ned Volym (MW)`);
  if (iA < 0 || iUp < 0) return { upp: null, ned: null };
  const se3 = rows.filter((r) => r[iA] === "SN3");
  return {
    upp: mean(se3.filter((r) => num(r[iUv]) > 0).map((r) => num(r[iUp]))),
    ned: mean(se3.filter((r) => num(r[iNv]) > 0).map((r) => num(r[iNp]))),
  };
}

const now = new Date();
const last = new Date(now.getFullYear(), now.getMonth() - 1, 1);
const from = process.argv[2] ?? "2024-01";
const to = process.argv[3] ?? `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, "0")}`;

const months = [];
for (const month of monthRange(from, to)) {
  const f = await fcr(month);
  const a = await frr("AutomaticFrequencyRestorationReserve", "aFRR", month);
  const m = await frr("ManualFrequencyRestorationReserveCM", "mFRR", month);
  const row = {
    month,
    fcrN: f.fcrN,
    fcrDUpp: f.fcrDUpp,
    fcrDNed: f.fcrDNed,
    afrrUpp: a.upp,
    afrrNed: a.ned,
    mfrrUpp: m.upp,
    mfrrNed: m.ned,
  };
  months.push(row);
  console.log(JSON.stringify(row));
}

mkdirSync("data/flex", { recursive: true });
writeFileSync(
  "data/flex/svk-priser.json",
  JSON.stringify(
    {
      source: "Svenska kraftnät, Mimer (mimer.svk.se): Primärreglering (FCR), aFRR och mFRR kapacitetsmarknad",
      unit: "EUR/MW per timme, månadsmedel",
      note: "FCR: pris för Sverige, upphandling Totalt. aFRR/mFRR: elområde SE3, perioder med upphandlad volym. FFR ingår inte.",
      fetched: now.toISOString().slice(0, 10),
      months,
    },
    null,
    2,
  ) + "\n",
);
console.log(`Skrev ${months.length} månader till data/flex/svk-priser.json`);
