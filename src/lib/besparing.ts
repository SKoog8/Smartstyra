import prisskillnad from "../../data/prisskillnad.json";

// Beräkningarna bakom besparingskalkylatorn per pryl på /kalkylator. Används både av kalkylatorn och av
// exempeltabellen på sidan, så att siffrorna alltid är desamma.

export const AREAS = ["SE1", "SE2", "SE3", "SE4"] as const;
export type Area = (typeof AREAS)[number];

/** Så mycket billigare de billigaste timmarna var än dygnets snittpris, i öre/kWh. Det försiktiga värdet i data/prisskillnad.json. */
export const spread = (area: Area, kind: "ev" | "water") => prisskillnad.areas[area][kind][0];

export interface Field {
  key: string;
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
}

export interface Result {
  /** kWh per år som inte används alls */
  saved: number;
  /** kWh per år som flyttas till billiga timmar men fortfarande används */
  shifted: number;
}

export interface Device {
  id: string;
  name: string;
  /** Förvald i kalkylatorn */
  on: boolean;
  how: string;
  guide: string;
  guideText: string;
  spread: "ev" | "water";
  fields: Field[];
  calc: (v: Record<string, number>) => Result;
}

const YEAR = 365;
// Energimyndighetens tumregel: en grad lägre inomhus ger ungefär fem procent mindre energi till uppvärmningen.
const PER_DEGREE = 0.05;
// RISE mätte spabadet i 7 grader med 38-gradigt vatten: 31 graders skillnad.
const SPA_DIFF = 31;
// Folkpools årssiffror är med två bad i veckan och tre vattenbyten. Resten, runt 85 procent, håller vattnet varmt.
const SPA_STANDBY = 0.85;
// Högsta tillåtna effekt för en uppkopplad ljuskälla i standby, EU 2019/2020.
const LAMP_STANDBY = 0.5;

const heating = (kwh: number): Field[] => [
  { key: "kwh", label: "El till uppvärmning per år", hint: "Vårt antagande. Byt mot din egen siffra.", value: kwh, min: 1000, max: 25000, step: 500, unit: "kWh" },
  { key: "deg", label: "Lägre temperatur i snitt", hint: "Över hela dygnet. Två grader lägre i åtta timmar är ungefär 0,7 grader i snitt.", value: 1, min: 0, max: 3, step: 0.5, unit: "°C" },
];
const heat = (v: Record<string, number>): Result => ({ saved: v.kwh * PER_DEGREE * v.deg, shifted: 0 });

const timer = (w: number, before: number, after: number, days: number, maxW: number, hint: string): Field[] => [
  { key: "w", label: "Effekt", hint, value: w, min: 20, max: maxW, step: 10, unit: "W" },
  { key: "before", label: "Timmar på per dygn i dag", value: before, min: 0, max: 24, step: 0.5, unit: "h" },
  { key: "after", label: "Timmar på med styrning", value: after, min: 0, max: 24, step: 0.5, unit: "h" },
  { key: "days", label: "Dygn per år", value: days, min: 10, max: 365, step: 5, unit: "dygn" },
];
const timed = (v: Record<string, number>): Result => ({
  saved: (v.w * Math.max(v.before - v.after, 0) * v.days) / 1000,
  shifted: 0,
});

export const DEVICES: Device[] = [
  {
    id: "varmvattenberedare",
    name: "Varmvattenberedare",
    on: true,
    how: "Värmer på billiga timmar och sänker temperaturen när ni inte behöver varmvatten",
    guide: "/guider/spara-el-varmvattenberedare",
    guideText: "Spara el på varmvattenberedaren",
    spread: "water",
    fields: [
      { key: "day", label: "El till varmvatten per dygn", hint: "Vårt antagande för en familj är 9 kWh.", value: 9, min: 2, max: 20, step: 1, unit: "kWh" },
      { key: "less", label: "Mindre el till varmvattnet", hint: "NIBE anger 8 procent för sin inlärande beredare i smart-läge. Ett relä som bara flyttar värmningen ger 0. Snålspolande kranar och munstycken kan ge mer.", value: 8, min: 0, max: 40, step: 1, unit: "%" },
      { key: "shift", label: "Andel som värms på billiga timmar", value: 100, min: 0, max: 100, step: 10, unit: "%" },
    ],
    calc: (v) => {
      const total = v.day * YEAR;
      const saved = (total * v.less) / 100;
      return { saved, shifted: ((total - saved) * v.shift) / 100 };
    },
  },
  {
    id: "golvvarme",
    name: "Elgolvvärme i badrummet",
    on: true,
    how: "Schema som sänker när ingen är där och stänger av på sommaren",
    guide: "/guider/golvvarme-badrum-kostnad",
    guideText: "Dra ner förbrukningen på golvvärmen",
    spread: "water",
    fields: [
      { key: "w", label: "Golvets effekt", hint: "Står på termostaten eller i installationspapperen.", value: 500, min: 100, max: 3000, step: 50, unit: "W" },
      { key: "base", label: "Timmar värmen går per dygn i dag", hint: "Så länge slingan faktiskt värmer. Många smarta termostater visar det.", value: 8, min: 1, max: 24, step: 1, unit: "h" },
      { key: "less", label: "Timmar mindre per dygn med schema", value: 2, min: 0, max: 12, step: 0.5, unit: "h" },
      { key: "off", label: "Månader helt avstängd", value: 3, min: 0, max: 8, step: 1, unit: "mån" },
    ],
    calc: (v) => {
      const month = YEAR / 12;
      const hours = v.base * month * v.off + Math.min(v.less, v.base) * month * (12 - v.off);
      return { saved: (v.w * hours) / 1000, shifted: 0 };
    },
  },
  {
    id: "elbil",
    name: "Elbilsladdning",
    on: true,
    how: "Laddar på dygnets billigaste timmar. Bilen behöver lika många kWh, men de blir billigare",
    guide: "/guider/ladda-elbilen-smart-utan-tibber",
    guideText: "Ladda elbilen smart",
    spread: "ev",
    fields: [
      { key: "kwh", label: "Laddning hemma per år", hint: "2 700 kWh motsvarar 7,4 kWh per dygn.", value: 2700, min: 500, max: 8000, step: 100, unit: "kWh" },
      { key: "shift", label: "Andel som laddas på billiga timmar", value: 100, min: 0, max: 100, step: 10, unit: "%" },
    ],
    calc: (v) => ({ saved: 0, shifted: (v.kwh * v.shift) / 100 }),
  },
  {
    id: "luftvarmepump",
    name: "Luftvärmepump",
    on: true,
    how: "Schema eller app som sänker när ni är borta eller sover",
    guide: "/guider/luft-luft-varmepump-pa-vintern",
    guideText: "Rätt inställningar på luftvärmepumpen",
    spread: "water",
    fields: heating(4000),
    calc: heat,
  },
  {
    id: "franluftsvarmepump",
    name: "Frånluftsvärmepump",
    on: false,
    how: "Rätt värmekurva och rumsgivare, så att pumpen inte värmer mer än huset behöver",
    guide: "/guider/franluftsvarmepump-drar-mycket-el",
    guideText: "Därför drar frånluftsvärmepumpen mycket el",
    spread: "water",
    fields: heating(7000),
    calc: heat,
  },
  {
    id: "vattenburen-golvvarme",
    name: "Vattenburen golvvärme",
    on: false,
    how: "Lägre framledning och svalare i rum som används lite. Välj inte till värmepumpen också om det är samma värme, då räknas den två gånger",
    guide: "/guider/vattenburen-golvvarme-sank-forbrukningen",
    guideText: "Dra ner golvvärmen rum för rum",
    spread: "water",
    fields: heating(7000),
    calc: heat,
  },
  {
    id: "spabad",
    name: "Spabad",
    on: false,
    how: "Lägre temperatur de dagar ingen badar och värmning på billiga timmar",
    guide: "/guider/sanka-temperaturen-i-spabadet",
    guideText: "När det lönar sig att sänka spabadet",
    spread: "water",
    fields: [
      { key: "kwh", label: "Spabadets förbrukning per år", hint: "Folkpool anger normalt 2 500–4 000 kWh.", value: 2500, min: 1000, max: 8000, step: 100, unit: "kWh" },
      { key: "deg", label: "Sänk temperaturen", value: 3, min: 0, max: 15, step: 1, unit: "°C" },
      { key: "days", label: "Dagar i veckan med sänkt temperatur", value: 4, min: 0, max: 7, step: 1, unit: "dagar" },
      { key: "shift", label: "Andel av värmningen på billiga timmar", value: 50, min: 0, max: 100, step: 10, unit: "%" },
    ],
    calc: (v) => {
      const standby = v.kwh * SPA_STANDBY;
      const saved = standby * (v.deg / SPA_DIFF) * (v.days / 7);
      return { saved, shifted: ((standby - saved) * v.shift) / 100 };
    },
  },
  {
    id: "element",
    name: "Elelement",
    on: false,
    how: "Smarta termostater som sänker rum för rum",
    guide: "/guider/smarta-elementtermostater",
    guideText: "Smarta elementtermostater",
    spread: "water",
    fields: heating(8000),
    calc: heat,
  },
  {
    id: "lampor",
    name: "Smarta lampor",
    on: true,
    how: "Släcker när ingen är i rummet. Lamporna drar lite el även släckta",
    guide: "/guider/smarta-lampor-standby",
    guideText: "Sparar smarta lampor el?",
    spread: "water",
    fields: [
      { key: "n", label: "Antal lampor", value: 10, min: 1, max: 60, step: 1, unit: "st" },
      { key: "w", label: "Effekt per lampa", hint: "En vanlig LED-lampa ligger ofta på 5–10 W.", value: 8, min: 2, max: 60, step: 1, unit: "W" },
      { key: "less", label: "Timmar mindre per dygn", value: 2, min: 0, max: 12, step: 0.5, unit: "h" },
      { key: "sb", label: "Standby per lampa", hint: "EU tillåter högst 0,5 W. Styr du flera lampor med en dimmer eller strömbrytare blir det mindre per lampa.", value: LAMP_STANDBY, min: 0, max: LAMP_STANDBY, step: 0.1, unit: "W" },
    ],
    // Räknat dygnet runt, eftersom vi inte vet hur många timmar lamporna är tända. Skillnaden är liten.
    calc: (v) => ({ saved: (v.n * (v.w * v.less - v.sb * 24) * YEAR) / 1000, shifted: 0 }),
  },
  {
    id: "handdukstork",
    name: "Handdukstork",
    on: false,
    how: "Går bara några timmar efter duschen",
    guide: "/guider/plejd-smart-belysning",
    guideText: "Styr handdukstorken med ett relä",
    spread: "water",
    fields: timer(60, 24, 6, 365, 500, "Vårt antagande. Står på torkens märkskylt."),
    calc: timed,
  },
  {
    id: "motorvarmare",
    name: "Motorvärmare",
    on: false,
    how: "Startar en till två timmar före avfärd i stället för att gå hela natten",
    guide: "/guider/motorvarmare-styr-smart",
    guideText: "Styr motorvärmaren smart",
    spread: "water",
    fields: timer(600, 10, 1.5, 100, 2100, "DEFA anger 400–1 200 W för motorvärmaren. Kupévärmare tillkommer."),
    calc: timed,
  },
  {
    id: "poolpump",
    name: "Poolpump",
    on: false,
    how: "Timer på en pump med fast varvtal, utan att gå under det som reningen kräver",
    guide: "/guider/poolpump-poolvarme-elpris",
    guideText: "Styr poolpumpen och poolvärmen",
    spread: "water",
    fields: timer(500, 24, 12, 120, 1500, "Vårt antagande. Står på pumpen."),
    calc: timed,
  },
];

export const defaults = (d: Device): Record<string, number> => Object.fromEntries(d.fields.map((f) => [f.key, f.value]));

/** Kronor per år: sparad el räknas till totalpriset, flyttad el bara till prisskillnaden. */
export const kronor = (d: Device, r: Result, price: number, area: Area, hourly: boolean) =>
  r.saved * price + (hourly ? (r.shifted * spread(area, d.spread)) / 100 : 0);
