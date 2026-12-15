// Regler för husplanen på /ditt-hus: svaren väljer vilka steg som visas, och varje steg länkar till guider,
// tester och produkter som redan finns. Kronorna är intervall som räknas fram ur husets egna siffror och
// antagandena i ASSUME. Steg där vi saknar en källa att räkna på har ingen summa – hitta aldrig på en.
import prisskillnad from "../../data/prisskillnad.json";

export const AGES = [
  { id: "fore-1960", label: "Före 1960" },
  { id: "60", label: "60-tal" },
  { id: "70", label: "70-tal" },
  { id: "80", label: "80-tal" },
  { id: "90-00", label: "90- eller 00-tal" },
  { id: "nytt", label: "2010 eller senare" },
] as const;

export const HEATING = [
  { id: "direktel", label: "Elelement (direktverkande el)" },
  { id: "elpanna", label: "Elpanna med radiatorer eller golvvärme" },
  { id: "bergvarme", label: "Berg-, jord- eller sjövärme" },
  { id: "luftvatten", label: "Luft-vatten-värmepump" },
  { id: "franluft", label: "Frånluftsvärmepump" },
  { id: "fjarrvarme", label: "Fjärrvärme" },
  { id: "annat", label: "Annat, till exempel pellets eller ved" },
] as const;

export const EXTRAS = [
  { id: "luftluft", label: "Luft-luft-värmepump" },
  { id: "beredare", label: "Separat varmvattenberedare" },
  { id: "golvvarme", label: "Elektrisk golvvärme (badrum, hall)" },
  { id: "elbil", label: "Elbil eller laddhybrid" },
  { id: "spa", label: "Spabad eller pool" },
  { id: "solceller", label: "Solceller" },
  { id: "batteri", label: "Hembatteri" },
] as const;

export const CONTRACTS = [
  { id: "kvart", label: "Kvartspris eller timpris" },
  { id: "manad", label: "Rörligt månadspris" },
  { id: "fast", label: "Fast pris" },
  { id: "vetej", label: "Vet inte" },
] as const;

export const SYSTEMS = [
  { id: "tibber", label: "Tibber" },
  { id: "homeassistant", label: "Home Assistant" },
  { id: "plejd", label: "Plejd" },
] as const;

export const AREA_OPTIONS = [
  { id: "SE1", label: "SE1 Luleå" },
  { id: "SE2", label: "SE2 Sundsvall" },
  { id: "SE3", label: "SE3 Stockholm" },
  { id: "SE4", label: "SE4 Malmö" },
] as const;

/** Antagandena bakom kronorna. Samma siffror förklaras för läsaren på /ditt-hus. */
export const ASSUME = {
  /** Villa utan elvärme, kWh per år (Energimarknadsbyrån) */
  householdKwh: 5000,
  /** Villa med elvärme, kWh per år (Energimarknadsbyrån) */
  electricHeatKwh: 20000,
  /** Varmvatten i en villa, kWh per år (Energimyndighetens räkneexempel) */
  waterKwh: 3000,
  /** Elbil, 1 500 mil om året à 1,8 kWh per mil */
  evKwh: 2700,
  /** Spabad, kWh per år (nedre delen av Folkpools spann) */
  spaKwh: 2500,
  /** Energimyndighetens tumregel: fem procent mindre energi till uppvärmningen per grad */
  perDegree: 0.05,
  /** Värme per kWh el över året för en ny värmepump, varmvatten och tillsats inräknat: försiktigt och bra */
  heatPumpFactor: [2.5, 3.5],
  /** Andel av uppvärmningen en luft-luft-värmepump kan spara i ett hus med direktverkande el (CTC) */
  airAirShare: [0.3, 0.5],
  /** Varmvatten per kWh el för en värmepumpsberedare: försiktigt och bra */
  waterPumpFactor: [2, 3],
  /** Totalt elpris i kr/kWh. Energimarknadsbyråns snitt för 2025 var cirka 2,06 kr */
  price: 2,
} as const;

type Id<T extends readonly { id: string }[]> = T[number]["id"];

export interface Answers {
  age: Id<typeof AGES> | "";
  heating: Id<typeof HEATING> | "";
  extras: Id<typeof EXTRAS>[];
  contract: Id<typeof CONTRACTS> | "";
  systems: Id<typeof SYSTEMS>[];
  /** Köpt el per år. null = besökaren har inte ändrat, då används defaultUsage() */
  usage: number | null;
  area: Id<typeof AREA_OPTIONS>;
  /** Totalt elpris, kr/kWh */
  price: number;
}

export const EMPTY: Answers = {
  age: "",
  heating: "",
  extras: [],
  contract: "",
  systems: [],
  usage: null,
  area: "SE3",
  price: ASSUME.price,
};

export const LIMITS = { usage: [3000, 50000], price: [0.5, 5] } as const;

/** Uppskattad besparing i kr per år. low och high är lika när det bara finns ett rimligt svar. */
export interface Estimate {
  low: number;
  high: number;
  /** Kort förklaring av vad summan bygger på */
  basis: string;
}

export type LinkKind = "Guide" | "Test" | "Produkter" | "Verktyg";
export interface PlanLink {
  href: string;
  label: string;
  kind: LinkKind;
}

export interface Step {
  id: string;
  priority: number;
  theme: "Använd mindre" | "Flytta i tid" | "Styr automatiskt" | "Mät";
  title: string;
  why: string;
  todo: string[];
  links: PlanLink[];
  estimate?: Estimate;
  /** Större åtgärd som kräver offert. Visas för sig, efter det man kan börja med direkt. */
  investment?: boolean;
}

const isElectric = (h: Answers["heating"]) => ["direktel", "elpanna", "bergvarme", "luftvatten", "franluft"].includes(h);

/** Rimligt startvärde tills besökaren fyller i sin egen förbrukning. */
export function defaultUsage(a: Answers): number {
  if (isElectric(a.heating)) return ASSUME.electricHeatKwh;
  return ASSUME.householdKwh + (a.extras.includes("elbil") ? ASSUME.evKwh : 0) + (a.extras.includes("spa") ? ASSUME.spaKwh : 0);
}

const round = (n: number) => {
  const step = n >= 10000 ? 500 : n >= 1000 ? 100 : 50;
  return Math.round(n / step) * step;
};

/** Gör ett intervall, eller ingenting om summan är för liten för att säga något om. */
function estimate(low: number, high: number, basis: string): Estimate | undefined {
  const [l, h] = [round(low), round(high)];
  return h < 100 ? undefined : { low: Math.max(l, 50), high: h, basis };
}

const g = (slug: string, label: string): PlanLink => ({ href: `/guider/${slug}`, label, kind: "Guide" });
const t = (slug: string, label: string): PlanLink => ({ href: `/tester/${slug}`, label, kind: "Test" });
const p = (slug: string, label: string): PlanLink => ({ href: `/produkter/${slug}`, label, kind: "Produkter" });
const v = (href: string, label: string): PlanLink => ({ href, label, kind: "Verktyg" });

export function buildPlan(a: Answers): Step[] {
  const has = (x: Id<typeof EXTRAS>) => a.extras.includes(x);
  const uses = (x: Id<typeof SYSTEMS>) => a.systems.includes(x);
  const old = ["fore-1960", "60", "70"].includes(a.age);
  const waterPump = ["bergvarme", "luftvatten", "franluft"].includes(a.heating);
  const electricHeat = ["direktel", "elpanna"].includes(a.heating) || waterPump;
  const usage = a.usage ?? defaultUsage(a);
  // El till värme och varmvatten: det som blir kvar när hushållsel, elbil och spabad är borträknat.
  const heatAndWater = isElectric(a.heating)
    ? Math.max(0, usage - ASSUME.householdKwh - (has("elbil") ? ASSUME.evKwh : 0) - (has("spa") ? ASSUME.spaKwh : 0))
    : 0;
  const heat = Math.max(0, heatAndWater - ASSUME.waterKwh);
  const spread = prisskillnad.areas[a.area];
  const quarter = a.contract === "kvart";
  const fmt = (n: number) => Math.round(n).toLocaleString("sv-SE");

  const oneDegree = estimate(
    heat * ASSUME.perDegree * 0.5 * a.price,
    heat * ASSUME.perDegree * a.price,
    `En halv till en grad lägre i snitt, räknat på cirka ${fmt(heat)} kWh el till uppvärmningen.`
  );
  // Med månadspris betalar man redan snittet, så då är det bara skillnaden mot snittet som går att vinna.
  const shift = (kwh: number, [low, high]: number[], now: string) =>
    estimate(
      (kwh * low) / 100,
      (kwh * (quarter ? high : low)) / 100,
      `${fmt(kwh)} kWh om året på dygnets billigaste timmar i ${a.area}, ${
        quarter ? `jämfört med snittpriset respektive ${now}` : "jämfört med snittpriset. Kräver kvartspris eller timpris"
      }.`
    );

  const flexible = has("elbil") || has("beredare") || has("spa") || electricHeat;
  const steps: Step[] = [];

  steps.push({
    id: "mat",
    priority: 100,
    theme: "Mät",
    title: "Börja med att se vart elen tar vägen",
    why: "Innan du köper något är det värt att veta vad som drar mest. Elmätarens HAN-port visar husets förbrukning i realtid, och ett smart uttag visar vad en enskild apparat kostar.",
    todo: [
      "Läs av elmätaren en natt när inget stort går – det är husets grundlast.",
      "Aktivera HAN-porten hos ditt nätbolag och koppla in en HAN-läsare.",
      "Mät de apparater du misstänker med ett smart uttag med energimätning.",
    ],
    links: [
      g("mat-din-elforbrukning", "Så mäter du din elförbrukning"),
      g("tibber-pulse", "Tibber Pulse – realtidsmätning via HAN-porten"),
      p("energimatare", "Energimätare"),
      p("smarta-uttag", "Smarta uttag med energimätning"),
    ],
  });

  if (a.heating === "direktel") {
    steps.push({
      id: "direktel",
      priority: 90,
      theme: "Använd mindre",
      title: "Styr elementen rum för rum",
      why: "Med direktverkande el går den största delen av elräkningen till värme. Enligt Energimyndigheten ger varje grad lägre inomhustemperatur ungefär fem procent mindre energi till uppvärmningen.",
      todo: [
        "Sänk i sovrum och rum som sällan används, och använd nattsänkning.",
        "Byter du element – välj uppkopplade element som kan styras efter schema och elpris.",
        ...(has("luftluft") ? ["Låt luft-luft-värmepumpen ta grundvärmen och elementen bara topparna."] : []),
      ],
      estimate: oneDegree,
      links: [
        g("adax-wifi-element", "Adax WiFi-element"),
        t("adax-neo-wifi", "Testat hemma: Adax Neo WiFi"),
        g("nattsankning-lonar-det-sig", "Lönar sig nattsänkning?"),
      ],
    });
    if (!has("luftluft")) {
      steps.push({
        id: "skaffa-luftluft",
        priority: 45,
        investment: true,
        theme: "Använd mindre",
        title: "Komplettera elementen med en luft-luft-värmepump",
        why: "Energimyndigheten kallar luft-luft-värmepumpen ett av få enkla alternativ för hus med direktverkande el. Den tar grundvärmen och elementen hjälper till när det är som kallast. Varmvattnet påverkas inte, och i norra Sverige är den mindre effektiv.",
        todo: [
          "Planera för en innedel centralt i huset, så att värmen kan spridas.",
          "Jämför effektiviteten för nordiskt klimat på energimärkningen.",
          "Ta in flera offerter och fråga hur mycket pumpen beräknas ge i just ditt hus.",
        ],
        links: [g("luft-luft-varmepump-pa-vintern", "Luft-luft-värmepump på vintern"), p("varmepumpsstyrning", "Styrning för luft-luft-värmepumpen")],
        estimate: estimate(
          heat * ASSUME.airAirShare[0] * a.price,
          heat * ASSUME.airAirShare[1] * a.price,
          `30–50 procent av cirka ${fmt(heat)} kWh uppvärmning, enligt värmepumpstillverkaren CTC.`
        ),
      });
    }
  }

  if (a.heating === "elpanna") {
    steps.push({
      id: "byt-elpanna",
      priority: 48,
      investment: true,
      theme: "Använd mindre",
      title: "Byt elpannan mot en värmepump",
      why: "Det här är den åtgärd som kan sänka elräkningen mest i ett hus med elpanna. Pannan ger ungefär en kWh värme per kWh el, medan en värmepump hämtar det mesta av värmen ur berget, marken eller luften. Du har redan rören och elementen som behövs.",
      todo: [
        "Ta reda på hur mycket el pannan drar, gärna från en vintermånad och en sommarmånad.",
        "Ta in offerter på både bergvärme och luft-vatten, och fråga hur stor del av värmen pumpen klarar utan tillsats.",
        "Bergvärme ska anmälas till kommunen innan borrningen bokas.",
      ],
      links: [
        g("byta-elpanna-mot-varmepump", "Byta elpanna mot värmepump"),
        g("bergvarme-eller-luft-vatten", "Bergvärme eller luft-vatten?"),
      ],
      estimate: estimate(
        heatAndWater * (1 - 1 / ASSUME.heatPumpFactor[0]) * a.price,
        heatAndWater * (1 - 1 / ASSUME.heatPumpFactor[1]) * a.price,
        `Cirka ${fmt(heatAndWater)} kWh till värme och varmvatten, med en pump som ger 2,5–3,5 kWh värme per kWh el över året.`
      ),
    });
    steps.push({
      id: "elpanna",
      priority: 90,
      theme: "Använd mindre",
      title: "Sänk värmen där ingen är – och styr pannan",
      why: "En elpanna är husets största elförbrukare. Smarta elementtermostater sänker värmen i rum som står tomma, och pannan kan styras efter elpriset med ett relä och en kontaktor.",
      todo: [
        "Sätt smarta termostater på elementen i sovrum och rum som sällan används.",
        "Låt en elinstallatör montera ett smart relä som kan styra pannan.",
        "Höj värmen något före de dyra timmarna och sänk under dem – inte mer, då blir det kallt.",
      ],
      links: [
        g("smarta-elementtermostater", "Smarta elementtermostater"),
        p("elementtermostater", "Elementtermostater"),
        p("smarta-relaer", "Smarta reläer för elcentralen"),
      ],
      estimate: oneDegree,
    });
  }

  if (waterPump) {
    steps.push({
      id: "varmekurva",
      priority: 92,
      theme: "Använd mindre",
      title: "Ställ in värmekurvan rätt",
      why: "Värmekurvan bestämmer hur varmt vatten pumpen skickar ut när det blir kallare. Är den för hög blir huset varmare än det behöver. Enligt Energimyndigheten ger varje grad lägre inomhustemperatur ungefär fem procent mindre energi till uppvärmningen.",
      todo: [
        "Öppna termostaterna i de rum där du vill ha full värme.",
        "Ändra ett steg i taget och vänta minst ett dygn mellan ändringarna.",
        "Håll koll på hur ofta elpatronen går.",
      ],
      links:
        a.heating === "luftvatten"
          ? [
              g("stall-in-varmekurvan-daikin-altherma", "Värmekurvan på Daikin Altherma"),
              g("stall-in-varmekurvan-panasonic-aquarea", "Värmekurvan på Panasonic Aquarea"),
              g("stall-in-varmekurvan-nibe", "Värmekurvan på NIBE"),
              g("avfrostning-varmepump", "Avfrostning – vad är normalt?"),
            ]
          : a.heating === "franluft"
            ? [g("nibe-s735-f750-installningar", "Inställningar på NIBE S735 och F750"), g("elpatron-gar-hela-tiden", "Elpatronen går hela tiden")]
            : [
                g("stall-in-varmekurvan-nibe", "Värmekurvan på NIBE"),
                g("stall-in-varmekurvan-thermia", "Thermia"),
                g("stall-in-varmekurvan-ivt", "IVT"),
                g("stall-in-varmekurvan-ctc", "CTC"),
                g("elpatron-gar-hela-tiden", "Elpatronen går hela tiden"),
              ],
      estimate: oneDegree,
    });
    steps.push({
      id: "varmepump",
      priority: 90,
      theme: "Flytta i tid",
      title: "Låt värmepumpen följa elpriset",
      why: "Huset är ett värmelager som håller värmen i timmar. Värmepumpen kan värma lite extra när elen är billig och vila när den är dyr – via pumpens egen funktion, elbolaget eller en fristående styrning.",
      todo: [
        "Kontrollera om din pump har inbyggd prisstyrning, till exempel NIBE:s Smart Price Adaption.",
        "Ställ in värmekurvan först – prisstyrning rättar inte till en kurva som ger för mycket värme.",
        "Välj en styrning, inte två som motarbetar varandra.",
      ],
      links: [
        g("styr-bergvarmepumpen-efter-elpriset", "Styr värmepumpen efter elpriset"),
        g("smarta-elementtermostater", "Smarta elementtermostater för enskilda rum"),
      ],
    });
  }

  if (a.heating === "fjarrvarme") {
    steps.push({
      id: "fjarrvarme",
      priority: 60,
      theme: "Använd mindre",
      title: "Sänk värmen rum för rum",
      why: "Med fjärrvärme går värmen inte på elräkningen, men den kostar ändå. Smarta elementtermostater fungerar med fjärrvärme och sänker värmen i rum som står tomma.",
      todo: ["Börja med sovrum och rum som sällan används.", "Fokusera elbesparingen på varmvatten, elbil och andra stora förbrukare."],
      links: [g("smarta-elementtermostater", "Smarta elementtermostater"), p("elementtermostater", "Elementtermostater")],
    });
  }

  if (has("luftluft")) {
    steps.push({
      id: "luftluft",
      priority: 70,
      theme: "Styr automatiskt",
      title: "Gör luft-luft-värmepumpen smart",
      why: "En smart styrenhet låter dig styra värmepumpen från mobilen, efter schema eller via elbolagets app – så att den sköter grundvärmen jämnt och billigt.",
      todo: ["Kontrollera att din modell stöds.", "Låt pumpen gå jämnt – sänk ett par grader i stället för att stänga av helt."],
      links: [p("varmepumpsstyrning", "Styrning för luft-luft-värmepumpen"), t("sensibo-sky", "Testat hemma: Sensibo Sky")],
    });
  }

  if (a.contract !== "kvart" && flexible) {
    steps.push({
      id: "avtal",
      priority: 85,
      theme: "Flytta i tid",
      title: a.contract === "vetej" ? "Ta reda på vilket elavtal du har" : "Se över elavtalet",
      why: "Du har förbrukning som går att flytta till billiga timmar. Men det lönar sig bara med ett elavtal med kvartspris eller timpris – med rörligt månadspris eller fast pris spelar det ingen roll när elen används.",
      todo: [
        "Titta på din förbrukning per timme i elhandlarens app.",
        "Jämför vad kvartspris hade kostat med ditt nuvarande avtal.",
      ],
      links: [
        v("/lonar-sig-kvartspris", "Räkna ut om kvartspris lönar sig"),
        v("/elavtal", "Jämför elavtal med kvartspris"),
        g("kvartspris", "Kvartspris – när lönar det sig?"),
      ],
    });
  }

  if (has("beredare")) {
    steps.push({
      id: "beredare",
      priority: 80,
      theme: "Flytta i tid",
      title: "Styr varmvattenberedaren efter elpriset",
      why: "En full beredare håller värmen i många timmar och är en av husets största förbrukare. Med ett smart relä och en kontaktor kan den värma när elen är billig" + (has("solceller") ? " – eller när solen lyser." : "."),
      todo: [
        "Låt en elinstallatör montera relä och kontaktor i elcentralen.",
        "Ge beredaren tid att värma upp – vattnet i beredaren ska hålla minst 60 grader för att undvika legionella.",
      ],
      links: [
        g("styr-varmvattenberedaren-med-kontaktor", "Styr beredaren med kontaktor"),
        p("smarta-relaer", "Smarta reläer"),
        t("plejd-golvtermostat-och-rela", "Testat hemma: Plejd-relä på beredaren"),
      ],
      estimate: shift(ASSUME.waterKwh, spread.water, "att värma direkt efter morgon- och kvällsduscharna"),
    });
    // Med elpanna eller vattenburen värmepump ingår varmvattnet i stället i den åtgärden.
    if (!waterPump && a.heating !== "elpanna") {
      steps.push({
        id: "varmepumpsberedare",
        priority: 35,
        investment: true,
        theme: "Använd mindre",
        title: "Byt till en varmvattenberedare med värmepump",
        why: "En värmepumpsberedare hämtar en del av värmen ur luften i rummet där den står. Den lönar sig bäst när den gamla beredaren ändå ska bytas och det finns ett utrymme som inte behöver vara varmt.",
        todo: ["Kontrollera att rummet är stort nog och håller den temperatur tillverkaren kräver.", "Räkna av värmen om den tas från ett uppvärmt rum."],
        links: [g("varmepumpsberedare-lonar-det-sig", "Värmepumpsberedare – lönar det sig?")],
        estimate: estimate(
          ASSUME.waterKwh * (1 - 1 / ASSUME.waterPumpFactor[0]) * a.price,
          ASSUME.waterKwh * (1 - 1 / ASSUME.waterPumpFactor[1]) * a.price,
          "3 000 kWh varmvatten om året och 2–3 kWh värme per kWh el. Lägre om luften tas från ett uppvärmt rum."
        ),
      });
    }
  }

  if (has("elbil")) {
    steps.push({
      id: "elbil",
      priority: 80,
      theme: "Flytta i tid",
      title: "Ladda elbilen när elen är billigast",
      why: "Elbilen är ofta den största förbrukningen som är lätt att flytta. Smart laddning väljer de billigaste timmarna automatiskt, och effektstyrning ser till att huvudsäkringen inte går.",
      todo: [
        "Se till att laddboxen eller bilen går att styra från en app.",
        "Ladda med lägre effekt under fler timmar om ditt nätbolag har effektavgift.",
      ],
      links: [
        uses("tibber")
          ? g("smart-laddning-elbil-tibber", "Smart laddning med Tibber")
          : g("ladda-elbilen-smart-utan-tibber", "Smart laddning utan Tibber"),
        g("valj-laddbox", "Välj rätt laddbox"),
        g("lastbalansering-och-effektvakt", "Lastbalansering"),
        v("/elpris", "Billigaste laddtiden i dag och i morgon"),
        g("effektavgift", "Har ditt nätbolag effektavgift?"),
        ...(uses("tibber") ? [g("tibber-grid-rewards", "Tibber Grid Rewards")] : []),
      ],
      estimate: shift(ASSUME.evKwh, spread.ev, "att börja ladda klockan 17"),
    });
  }

  if (has("spa")) {
    steps.push({
      id: "spa",
      priority: 75,
      theme: "Flytta i tid",
      title: "Sänk spabadets elkostnad",
      why: "Ett spabad som står varmt året runt drar mycket el. Med schemalagd värme och lägre temperatur under dyra timmar går det att få ner kostnaden utan att badet blir kallt när du vill bada.",
      todo: ["Sänk temperaturen när badet inte används.", "Värm under billiga timmar – eller med solel på sommaren."],
      links: [g("spabad-elkostnad", "Så mycket el drar ett spabad"), g("controlmyspa-spabad", "Styr spabadet med ControlMySpa"), t("controlmyspa", "Testat hemma: ControlMySpa")],
    });
  }

  if (has("golvvarme")) {
    steps.push({
      id: "golvvarme",
      priority: 65,
      theme: "Använd mindre",
      title: "Sluta värma badrumsgolvet i onödan",
      why: "Elektrisk golvvärme står ofta på dygnet runt, året om. En uppkopplad termostat sänker på natten och när ingen är hemma.",
      todo: ["Bytet av termostat görs av ett registrerat elinstallationsföretag.", "Sänk inte för mycket i badrummet på vintern."],
      links: [
        g("uppkopplade-golvtermostater", "Uppkopplade golvtermostater"),
        p("golvtermostater", "Golvtermostater"),
        ...(uses("plejd") ? [t("plejd-golvtermostat-och-rela", "Testat hemma: Plejd TRM-01")] : []),
      ],
    });
  }

  if (has("solceller") || has("batteri")) {
    steps.push({
      id: "sol",
      priority: 60,
      theme: "Flytta i tid",
      title: has("batteri") ? "Låt batteriet och solcellerna jobba smart" : "Använd mer av solelen själv",
      why: "Skattereduktionen för såld el är borta sedan 2026, så solelen är mest värd när du använder den själv. Lägg elbil, varmvatten och disk på soliga timmar.",
      todo: has("batteri")
        ? ["Låt batteriet ladda när elen är billig och användas när den är dyr.", "Kontrollera att styrningen tar hänsyn till eventuell effektavgift."]
        : ["Flytta förbrukning till mitt på dagen när solen lyser.", "Räkna försiktigt innan du köper batteri."],
      links: [
        g("solceller-och-batteri", "Solceller och batteri 2026"),
        ...(has("batteri") ? [g("smart-styrning-hembatteri", "Smart styrning av hembatteriet")] : []),
      ],
    });
  }

  if (old) {
    steps.push({
      id: "aldre-hus",
      priority: 40,
      investment: true,
      theme: "Använd mindre",
      title: "Täta och isolera det äldre huset",
      why: "Hus från 70-talet och tidigare är byggda före de skärpta energikraven efter oljekrisen och har ofta mindre isolering än dagens hus. Ju mindre värme som läcker ut, desto mindre behöver du köpa. Vad det ger beror på hur huset ser ut i dag, så här visar vi ingen summa.",
      todo: [
        "Börja med att täta drag runt fönster och dörrar – det är billigt och märks direkt.",
        "Be kommunens energi- och klimatrådgivare om hjälp att välja åtgärd.",
        "Räkna på fönster när de ändå behöver bytas eller renoveras.",
      ],
      links: [
        g("tata-fonster-och-dorrar-mot-drag", "Täta fönster och dörrar"),
        g("byta-fonster-lonar-det-sig", "Byta fönster – lönar det sig?"),
      ],
    });
  }

  const smartCount = [has("elbil"), has("beredare"), has("spa"), has("luftluft"), has("golvvarme"), has("batteri")].filter(Boolean).length;
  if (smartCount >= 2) {
    const links: PlanLink[] = [];
    if (uses("homeassistant")) links.push(t("home-assistant", "Testat hemma: Home Assistant"));
    if (uses("tibber")) links.push(g("sa-fungerar-tibber", "Det här kan du koppla till Tibber"));
    if (uses("plejd")) links.push(g("plejd-smart-belysning", "Plejd för hela huset"));
    if (links.length === 0) {
      links.push(g("sa-fungerar-tibber", "Tibber – styrning direkt i elbolagets app"), t("home-assistant", "Testat hemma: Home Assistant"));
    }
    links.push(g("flytta-elforbrukningen-till-billiga-timmar", "Flytta elförbrukningen till billiga timmar"));
    steps.push({
      id: "system",
      priority: 50,
      theme: "Styr automatiskt",
      title: a.systems.length ? "Samla styrningen på ett ställe" : "Låt ett system sköta styrningen",
      why: "Du har flera saker som kan styras efter elpriset. Det blir enklast om de styrs från samma ställe – antingen elbolagets app eller ett smart hem-system som Home Assistant.",
      todo: [
        "Välj ett system som stödjer det du redan har.",
        "Låt automatiken köra en vecka eller två innan du justerar.",
      ],
      links,
    });
  }

  return steps.sort((x, y) => y.priority - x.priority);
}

// Svaren sparas i adressen så att planen går att dela och spara som bokmärke.
export function toQuery(a: Answers): string {
  const q = new URLSearchParams();
  if (a.age) q.set("bygg", a.age);
  if (a.heating) q.set("varme", a.heating);
  if (a.extras.length) q.set("har", a.extras.join(","));
  if (a.contract) q.set("avtal", a.contract);
  if (a.systems.length) q.set("system", a.systems.join(","));
  if (a.usage !== null) q.set("kwh", String(a.usage));
  if (a.area !== EMPTY.area) q.set("omr", a.area);
  if (a.price !== EMPTY.price) q.set("pris", String(a.price));
  return q.toString();
}

export function fromQuery(search: string): Answers {
  const q = new URLSearchParams(search);
  const pick = <T extends readonly { id: string }[]>(list: T, v: string | null) =>
    (list.some((x) => x.id === v) ? v : "") as Id<T> | "";
  const many = <T extends readonly { id: string }[]>(list: T, v: string | null) =>
    (v ?? "").split(",").filter((x) => list.some((y) => y.id === x)) as Id<T>[];
  const number = (v: string | null, [min, max]: readonly [number, number]) => {
    const n = v ? Number(v) : NaN;
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : null;
  };
  return {
    age: pick(AGES, q.get("bygg")),
    heating: pick(HEATING, q.get("varme")),
    extras: many(EXTRAS, q.get("har")),
    contract: pick(CONTRACTS, q.get("avtal")),
    systems: many(SYSTEMS, q.get("system")),
    usage: number(q.get("kwh"), LIMITS.usage),
    area: pick(AREA_OPTIONS, q.get("omr")) || EMPTY.area,
    price: number(q.get("pris"), LIMITS.price) ?? EMPTY.price,
  };
}

/** Länk till planen med några svar redan ifyllda. */
export const planHref = (a: Partial<Answers>) => {
  const q = toQuery({ ...EMPTY, ...a });
  return q ? `/ditt-hus?${q}` : "/ditt-hus";
};
