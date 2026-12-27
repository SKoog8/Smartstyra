// Datamodell och logik för flexmarknaden (/flexmarknaden). All data ligger i data/flex/*.json,
// och den här filen läser, typar och räknar på den. Presentationen ligger i sidorna och komponenterna.
import leverantorData from "../../data/flex/leverantorer.json";
import kompData from "../../data/flex/kompatibilitet.json";
import lokalaData from "../../data/flex/lokala-marknader.json";
import elhandelData from "../../data/flex/elhandel.json";
import svkData from "../../data/flex/svk-priser.json";
import lankData from "../../data/flex/kommersiella-lankar.json";

export type Ja = "ja" | "nej" | "delvis" | "planerat" | "saknas";
export type Funktion = { varde: Ja | string; text: string | null };
export type Historik = {
  period: string;
  belopp: string;
  slag: "kundersattning" | "kundsnitt" | "exempel" | "uppskattning" | string;
  text: string;
  kalla: string;
};
export type Leverantor = {
  slug: string;
  namn: string;
  status: string;
  typ: "aggregator" | "elhandlare" | "batteritillverkare" | "partner" | string;
  tjanst: string;
  kortText: string;
  /** Egen titel och beskrivning i sökresultaten, när standardtiteln eller kortText är för lång. */
  seoTitel?: string;
  seoText?: string;
  url: string;
  enheter: { batteri: string; elbil: string; varmepump: string };
  laddboxar: string | null;
  elavtal: { krav: string; bolagLista: boolean; egetAvtal: boolean; bolag?: string[]; brp?: string };
  ersattning: { modell: "fast" | "rorlig" | string; text: string };
  avgifter: { manad: string | null; provision: string | null; start: string | null; hardvara: string | null };
  bindningstid: string | null;
  uppsagningstid: string | null;
  elomraden: string[] | null;
  stodtjanster: string[] | null;
  funktioner: Record<"arbitrage" | "effekttopp" | "solel" | "lokalFlex" | "egenStyrning", Funktion>;
  begransningar: string[];
  historik: Historik[];
  kallor: { titel: string; url: string }[];
  verifierad: string;
  fastNiva: { krPerKw: number; period: string; kalla: string } | null;
};

// Bara publicerade poster visas. Utkast i datafilen syns aldrig på sajten.
export const LEVERANTORER = (leverantorData.leverantorer as Leverantor[]).filter((l) => l.status === "publicerad");
export const KONTROLLERADE_UTAN_ERBJUDANDE = leverantorData.kontrolleradeUtanErbjudande;
export const FLEX_CHECKED = leverantorData.checkedAt;
export const leverantor = (slug: string) => LEVERANTORER.find((l) => l.slug === slug);

export const TYP_NAMN: Record<string, string> = {
  aggregator: "Aggregator",
  elhandlare: "Elhandlare med eget virtuellt kraftverk",
  batteritillverkare: "Batteritillverkare",
  partner: "Energistyrning (partner)",
};

export const SAKNAS = "Uppgift saknas";
export const val = (v: string | null | undefined) => (v && v.trim() ? v : SAKNAS);

export const JA_NAMN: Record<string, string> = {
  ja: "Ja",
  nej: "Nej",
  delvis: "Delvis",
  planerat: "Planerat",
  saknas: SAKNAS,
};

export const STODTJANSTER = ["FCR-N", "FCR-D upp", "FCR-D ned", "FFR", "aFRR", "mFRR"];
export const ELOMRADEN = ["SE1", "SE2", "SE3", "SE4"];

// Kommersiella länkar: ett centralt register. Rangordningen läser aldrig härifrån.
const LANKAR = lankData.lankar as Record<string, { url: string; markning?: string }>;
export function lank(l: Leverantor) {
  const k = LANKAR[l.slug];
  return k ? { url: k.url, annons: true, markning: k.markning ?? "Annonslänk" } : { url: l.url, annons: false, markning: "" };
}

/* ---------- Kompatibilitet ---------- */

export type Status = "bekraftad" | "villkor" | "ej" | "ej-verifierad";
export const STATUS_NAMN: Record<Status, string> = {
  bekraftad: "Bekräftat kompatibel",
  villkor: "Kompatibel under särskilda förutsättningar",
  ej: "Ej kompatibel",
  "ej-verifierad": "Ej verifierad",
};
export const STATUS_KLASS: Record<Status, string> = {
  bekraftad: "bg-ink text-sand",
  villkor: "bg-butter text-ink",
  ej: "bg-clay text-ink",
  "ej-verifierad": "bg-sand-dark/60 text-ink/80",
};
const STATUS_RANG: Record<Status, number> = { bekraftad: 3, villkor: 2, "ej-verifierad": 1, ej: 0 };

export type Modell = { id: string; namn: string; typ: "vaxelriktare" | "batteri" | "system" };
export type Marke = { slug: string; namn: string; sida: boolean; modeller: Modell[] };
type Post = { lev: string; id?: string; marke?: string; status: Status; text?: string };
type LevKomp = { komplettLista: boolean; listarBatterier: boolean; kalla: string; notis: string };

export const MARKEN = kompData.marken as Marke[];
export const KOMP_CHECKED = kompData.checkedAt;
const POSTER = kompData.poster as Post[];
export const LEV_KOMP = kompData.leverantorer as Record<string, LevKomp>;
export const marke = (slug: string) => MARKEN.find((m) => m.slug === slug);
export const modell = (id: string) => {
  for (const m of MARKEN) {
    const hit = m.modeller.find((x) => x.id === id);
    if (hit) return { marke: m, modell: hit };
  }
  return undefined;
};

export type KompSvar = { status: Status; text: string };

function enskild(lev: string, markeSlug: string, modellId?: string, batteriVal = false): KompSvar {
  const info = LEV_KOMP[lev];
  const post =
    (modellId && POSTER.find((p) => p.lev === lev && p.id === modellId)) ||
    POSTER.find((p) => p.lev === lev && p.marke === markeSlug);
  if (post) return { status: post.status, text: post.text ?? "" };
  // Valt bara märket: finns någon modell av märket hos leverantören räknas det som villkor (beror på modell).
  if (!modellId) {
    const m = marke(markeSlug);
    const traffar = POSTER.filter((p) => p.lev === lev && m?.modeller.some((x) => x.id === p.id && (x.typ === "batteri") === batteriVal));
    if (traffar.length) {
      const namn = traffar.map((p) => m!.modeller.find((x) => x.id === p.id)!.namn).join(", ");
      return { status: "villkor", text: `Beror på modell. Med i listan: ${namn}.` };
    }
  }
  if (!info) return { status: "ej-verifierad", text: "" };
  return info.komplettLista
    ? { status: "ej", text: "Finns inte med i leverantörens publicerade lista." }
    : { status: "ej-verifierad", text: info.notis };
}

/**
 * Kompatibilitet för en leverantör med vald växelriktare/system och valfritt batteri.
 * Det sämsta av de två svaren gäller. Batteriet kontrolleras bara hos leverantörer som listar batterier.
 */
export function kompatibilitet(
  lev: string,
  system?: { marke: string; modell?: string },
  batteri?: { marke: string; modell?: string }
): KompSvar | null {
  if (!system && !batteri) return null;
  const info = LEV_KOMP[lev];
  const svar: KompSvar[] = [];
  if (system) svar.push(enskild(lev, system.marke, system.modell));
  if (batteri) {
    if (info?.listarBatterier) svar.push(enskild(lev, batteri.marke, batteri.modell, true));
    else if (!system) svar.push({ status: "ej-verifierad", text: info?.notis ?? "" });
  }
  svar.sort((a, b) => STATUS_RANG[a.status] - STATUS_RANG[b.status]);
  const samlat = svar[0];
  const texter = [...new Set(svar.map((s) => s.text).filter(Boolean))];
  return { status: samlat.status, text: texter.join(" ") };
}

/* ---------- Elhandel ---------- */

export type Elhandel = { namn: string; brp: string | null; checkwatt: string[]; notis?: string };
export const ELHANDEL = elhandelData.bolag as Elhandel[];
export const ELHANDEL_KALLA = elhandelData.kalla;

const normal = (s: string) => s.toLowerCase().replace(/\s+(ab|sverige ab)$/g, "").trim();

/** Behöver du byta elhandelsbolag? "nej", "ja" eller "oklart" med en förklaring. */
export function bytaElhandel(l: Leverantor, bolagNamn?: string, omrade?: string): { svar: "ja" | "nej" | "oklart"; text: string } {
  if (!bolagNamn) return { svar: "oklart", text: l.elavtal.krav };
  const bolag = ELHANDEL.find((b) => b.namn === bolagNamn);
  if (l.elavtal.egetAvtal && l.elavtal.bolag) {
    const match = l.elavtal.bolag.some((n) => normal(bolagNamn).startsWith(normal(n)));
    return match ? { svar: "nej", text: "Du har redan rätt elhandelsbolag." } : { svar: "ja", text: l.elavtal.krav };
  }
  if (l.elavtal.bolagLista && l.slug === "checkwatt") {
    if (!bolag || bolag.checkwatt.length === 0) return { svar: "ja", text: "Bolaget finns inte på CheckWatts lista." };
    if (bolag.notis && bolag.namn === "Vattenfall AB") return { svar: "ja", text: bolag.notis };
    if (omrade && !bolag.checkwatt.includes(omrade))
      return { svar: "ja", text: `Bolaget fungerar med CheckWatt i ${bolag.checkwatt.join(", ")}, inte i ${omrade}.` };
    return {
      svar: "nej",
      text: `Med på CheckWatts lista${omrade ? "" : ` för ${bolag.checkwatt.join(", ")}`}.${bolag.notis ? ` ${bolag.notis}` : ""}`,
    };
  }
  if (l.elavtal.brp) {
    if (!bolag || !bolag.brp) return { svar: "oklart", text: l.elavtal.krav };
    return bolag.brp.startsWith(l.elavtal.brp)
      ? { svar: "nej", text: `Bolaget har ${bolag.brp} som balansansvarig enligt CheckWatts lista.` }
      : { svar: "ja", text: l.elavtal.krav };
  }
  return { svar: "oklart", text: l.elavtal.krav };
}

/* ---------- Lokala flexmarknader ---------- */

export type LokalMarknad = (typeof lokalaData.marknader)[number];
export const LOKALA = lokalaData.marknader as LokalMarknad[];
export const LOKALA_CHECKED = lokalaData.checkedAt;
export const ELNATSBOLAG = [...new Set(LOKALA.flatMap((m) => m.kopare))].sort();

export function lokalaFor(l: Leverantor, elnat?: string) {
  if (!elnat) return [];
  return LOKALA.filter((m) => m.kopare.includes(elnat) && m.aggregatorer.some((a) => a.startsWith(l.namn.split(" ")[0])));
}

/* ---------- Svenska kraftnäts priser ---------- */

export type SvkManad = {
  month: string;
  fcrN: number | null;
  fcrDUpp: number | null;
  fcrDNed: number | null;
  afrrUpp: number | null;
  afrrNed: number | null;
  mfrrUpp: number | null;
  mfrrNed: number | null;
};
export const SVK = svkData as { source: string; unit: string; note: string; fetched: string; months: SvkManad[] };
export const SVK_SERIER: { key: keyof Omit<SvkManad, "month">; namn: string }[] = [
  { key: "fcrN", namn: "FCR-N" },
  { key: "fcrDUpp", namn: "FCR-D upp" },
  { key: "fcrDNed", namn: "FCR-D ned" },
  { key: "afrrUpp", namn: "aFRR upp (SE3)" },
  { key: "afrrNed", namn: "aFRR ned (SE3)" },
  { key: "mfrrUpp", namn: "mFRR upp (SE3)" },
  { key: "mfrrNed", namn: "mFRR ned (SE3)" },
];

const MANAD = ["jan", "feb", "mar", "apr", "maj", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
export const manadNamn = (m: string) => {
  const [y, mm] = m.split("-");
  return `${MANAD[Number(mm) - 1]} ${y}`;
};
export const tal = (n: number | null | undefined, d = 1) =>
  n === null || n === undefined ? "–" : n.toLocaleString("sv-SE", { minimumFractionDigits: d, maximumFractionDigits: d });

/* ---------- Rangordning ---------- */

/**
 * Hur listan sorteras, i ordning. Ingenting här beror på provision eller kommersiella avtal.
 * 1. Uppfyller alla dina val. 2. Bäst kompatibilitet med ditt system. 3. Du slipper byta elhandel.
 * 4. Flest offentliga uppgifter om avgifter och villkor. 5. Bokstavsordning.
 */
export const RANGORDNING = [
  "Leverantörer som uppfyller alla dina val kommer först.",
  "Därefter sorteras de efter hur säker kompatibiliteten med ditt system är: bekräftad, med villkor, ej verifierad.",
  "Sedan kommer de där du slipper byta elhandelsbolag.",
  "Sedan de som har offentliggjort flest uppgifter om avgifter, bindningstid och uppsägning.",
  "Är allt lika sorteras de i bokstavsordning.",
];

export function transparens(l: Leverantor) {
  const falt = [l.avgifter.manad, l.avgifter.provision, l.avgifter.start, l.avgifter.hardvara, l.bindningstid, l.uppsagningstid, l.elomraden, l.stodtjanster];
  return falt.filter((f) => f !== null && f !== undefined).length;
}

export { STATUS_RANG };

/** Alla publicerade kompatibilitetsposter för en leverantör, med märkes- och modellnamn. */
export function posterFor(lev: string) {
  return POSTER.filter((p) => p.lev === lev).map((p) => {
    const hit = p.id ? modell(p.id) : undefined;
    const m = hit?.marke ?? marke(p.marke ?? "");
    return {
      status: p.status,
      text: p.text ?? "",
      marke: m?.namn ?? p.marke ?? "",
      markeSlug: m?.slug ?? "",
      modell: hit ? hit.modell.namn : "Alla modeller",
      typ: hit?.modell.typ ?? "system",
    };
  });
}

/** Leverantörer som är kvalificerade på lokala marknader enligt elnätsbolagen. */
export function lokalaMarknaderFor(l: Leverantor) {
  return LOKALA.filter((m) => m.aggregatorer.some((a) => a.startsWith(l.namn.split(" ")[0])));
}
