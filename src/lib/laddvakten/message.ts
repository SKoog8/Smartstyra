// Texterna i Laddvaktens besked – samma formuleringar på sidan och i mejlen.

import { type Result, type Settings, type Window } from "./calc";
import { clock, local, longDate, weekday } from "./time";

const nf1 = new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 1 });
const nf0 = new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 0 });

/** "10 mil", "12,5 mil" */
export const mil = (v: number) => `${nf1.format(v)} mil`;

/** Kronor: hela kronor från 10 kr, annars en decimal. */
export const kr = (v: number) => `${Math.abs(v) >= 10 ? nf0.format(v) : nf1.format(v)} kr`;

export const kwh = (v: number) => `${nf1.format(v)} kWh`;
export const ore = (v: number) => `${nf0.format(v)} öre`;

/** "4 h", "3 h 42 min" */
export function duration(hours: number): string {
  const total = Math.round(hours * 60);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m === 0 ? `${h} h` : h === 0 ? `${m} min` : `${h} h ${m} min`;
}

/** Hur mycket över budgeten, i text. */
export function overBudget(cost: number, budget: number): string {
  const diff = cost - budget;
  return diff < 1 ? "mindre än 1 kr" : kr(diff);
}

/** "I natt" om fönstret går över midnatt, annars "I dag". */
export function when(s: Settings): { cap: string; low: string } {
  const over = s.until <= s.from;
  return over ? { cap: "I natt", low: "i natt" } : { cap: "I dag", low: "i dag" };
}

/** Natten till torsdag / tisdag 8 december */
export function nightLabel(r: { night: { date: string; endDate: string } }): string {
  return r.night.date === r.night.endDate ? longDate(r.night.date) : `natten till ${weekday(r.night.endDate)}`;
}

/** Klockslag med datum: "onsdag 9 december 01.15" */
export const at = (ms: number) => `${longDate(local(ms).date)} ${clock(ms)}`;

export interface Headline {
  title: string;
  lines: string[];
  tone: "good" | "over" | "info" | "error";
}

/** Huvudbeskedet för ett resultat. `example` lägger till att det är exempeldata. */
export function headline(r: Result | { status: "error" }, s: Settings): Headline {
  const w = when(s);
  switch (r.status) {
    case "error":
      return {
        title: "Elpriserna kunde inte hämtas just nu",
        lines: ["Försök igen om en stund. Det kan vara ett tillfälligt fel hos prisleverantören."],
        tone: "error",
      };
    case "not_published":
      return {
        title: `Priserna för ${nightLabel(r)} har inte publicerats än`,
        lines: [
          "Elbörsen publicerar morgondagens priser strax efter lunch, oftast runt klockan 13. Räkna igen då – eller låt Laddvakten mejla dig.",
        ],
        tone: "info",
      };
    case "wrong_resolution":
      return {
        title: "Kvartspriser saknas för den här natten",
        lines: ["Välj timpris under Anpassa bil och elpris, eller försök igen senare."],
        tone: "error",
      };
    case "too_short": {
      const span = `${clock(r.night.earliest)} och ${clock(r.night.deadline)}`;
      return {
        title: "Laddningen hinner inte bli klar",
        lines: [
          `${mil(s.distanceMil)} tar ${duration(r.energy.hours)} att ladda med ${nf1.format(s.powerKw)} kW, men det finns bara ${duration(
            (r.night.deadline - r.night.earliest) / 3_600_000
          )} mellan ${span}.`,
          r.maxMil > 0 ? `Du hinner ladda för cirka ${mil(r.maxMil)} före ${clock(r.night.deadline)}.` : "Välj en tidigare starttid eller en senare sluttid.",
        ],
        tone: "error",
      };
    }
    case "partial":
      return {
        title: `Besked för hela ${r.night.date === r.night.endDate ? "dagen" : "natten"} saknas än`,
        lines: [
          `Priserna är publicerade fram till ${clock(r.pricedUntil)}. Morgondagens priser kommer oftast runt klockan 13 – räkna igen då, eller låt Laddvakten mejla dig.`,
          ...(r.best
            ? [
                `Bland de priser som finns är det billigast att starta ${clock(r.best.start)} för cirka ${kr(r.best.costKr)}. Det kan bli billigare när resten av natten är publicerad.`,
              ]
            : []),
        ],
        tone: "info",
      };
    case "ok":
      return r.withinBudget
        ? {
            title: `${w.cap} kan du ladda ${mil(s.distanceMil)} för cirka ${kr(r.best.costKr)}.`,
            lines: [`Starta ${clock(r.best.start)}. Laddningen är klar cirka ${clock(r.best.end)}.`],
            tone: "good",
          }
        : {
            title: `Billigaste laddningen ${w.low} kostar cirka ${kr(r.best.costKr)}.`,
            lines: [
              `Starta ${clock(r.best.start)}. Det är ${overBudget(r.best.costKr, s.budgetKr)} över din budget. Laddningen är klar cirka ${clock(
                r.best.end
              )}.`,
            ],
            tone: "over",
          };
  }
}

/** Kort sammanfattning av en bevakning: "SE3 · 10 mil · högst 20 kr · klar före 07.00" */
export const summary = (s: Settings) =>
  `${s.area} · ${mil(s.distanceMil)} · högst ${kr(s.budgetKr)} · klar före ${s.until.replace(":", ".")}`;

/** Ämnesrad och text för ett bevakningsmejl. */
export function alertMail(best: Window, r: Extract<Result, { status: "ok" }>, s: Settings) {
  const w = when(s);
  return {
    subject: `${w.cap} kan du ladda ${mil(s.distanceMil)} för cirka ${kr(best.costKr)}`,
    intro: `Din laddning ryms inom din budget på ${kr(s.budgetKr)}.`,
    action: `Ställ in laddningen på ${clock(best.start)}–${clock(best.end)} ${nightLabel(r)}.`,
    details: `${kwh(r.energy.gridKwh)} från elnätet · laddtid ${duration(r.energy.hours)} · ${s.area}`,
  };
}
