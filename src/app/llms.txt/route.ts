import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { TESTS } from "@/lib/tests";
import { TOPICS } from "@/lib/topics";

// Sammanfattning av sajten för AI-tjänster. Byggs från guidelistan, så nya guider kommer med automatiskt.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Smartstyra",
    "",
    "> Smartstyra är en oberoende svensk sajt för villaägare som vill sänka elräkningen med smart elstyrning: att använda mindre el, flytta förbrukningen till billiga kvartar och ställa in värmepump, laddbox och batteri rätt. Guiderna skrivs utifrån tillverkarnas manualer, myndigheter och nätbolagens prislistor, och några produkter testas hemma av Martin, som är elektriker.",
    "",
    "Sajten säljer ingen el och är inte knuten till något elbolag. Produktlänkar kan ge provision, vilket redovisas på sidan Om oss. Uppgifter om elinstallationer gäller svenska regler: fast installation görs av ett registrerat elinstallationsföretag.",
    "",
    "## Om sajten",
    "",
    `- [Om Smartstyra](${SITE_URL}/om): vilka vi är, hur vi väljer produkter och hur sajten finansieras.`,
    `- [Martin, elektriker](${SITE_URL}/om/martin): skribent och faktagranskare.`,
    `- [Kontakt](${SITE_URL}/kontakt)`,
    "",
    "## Verktyg",
    "",
    `- [Lönar sig kvartspris?](${SITE_URL}/lonar-sig-kvartspris): räkna med riktiga elpriser vad kvartspris hade kostat jämfört med månadspris, med egen förbrukning eller uppladdad timförbrukning.`,
    `- [Elplan för ditt hus](${SITE_URL}/ditt-hus): fem frågor om huset ger en plan med åtgärder, ungefärlig besparing i kronor, guider och produkter.`,
    `- [Kalkylator](${SITE_URL}/kalkylator): uppskatta besparingen av lägre temperatur, flyttad förbrukning och mindre standby.`,
    `- [Elpris i dag och i morgon](${SITE_URL}/elpris): elpriset per timme i SE1–SE4, billigaste laddfönstret och veckans prognos.`,
    `- [Jämför elavtal med kvartspris](${SITE_URL}/elavtal): månadsavgift, påslag och smarta funktioner hos elbolag med kvartspris.`,
    `- [Jämför solceller, batteri och laddbox](${SITE_URL}/solceller-batteri-laddbox): solpaneler, hembatterier och laddboxar sida vid sida med uppgifter från tillverkarna.`,
    `- [Flexmarknaden](${SITE_URL}/flexmarknaden): jämför aggregatorer och virtuella kraftverk för hembatteri, elbil och värmepump (CheckWatt, Flower, Tibber, Greenely, Svea Solar, Vattenfall, ENEQUI, Emaldo) efter kompatibilitet, avgifter och krav på elavtal.`,
    `- [Kompatibilitetskoll](${SITE_URL}/flexmarknaden/kompatibilitet): vilka växelriktare och batterier varje aggregator har publicerat att de tar emot.`,
    `- [Kalkylator för stödtjänster](${SITE_URL}/flexmarknaden/kalkylator): tre scenarier från Svenska kraftnäts priser, med avgifter och antaganden.`,
    `- [Prishistorik för stödtjänster](${SITE_URL}/flexmarknaden/prishistorik): Svenska kraftnäts månadspriser för FCR-N, FCR-D, aFRR och mFRR sedan 2024.`,
    `- [Lokala flexmarknader](${SITE_URL}/flexmarknaden/lokala-flexmarknader): Effekthandel Väst och sthlmflex, sök på elnätsbolag eller postnummer.`,
    `- [Produkter](${SITE_URL}/produkter): smarta uttag, elementtermostater, golvtermostater, värmepumpsstyrning, smarta reläer, energimätare, vattenmätare och läckagelarm, temperaturgivare, elelement med wifi och hubbar för smarta hem.`,
    "",
    "## Ämnen",
    "",
    ...TOPICS.map((t) => `- [${t.title}](${SITE_URL}/amnen/${t.slug}): ${t.description}`),
    "",
    "## Testat hemma",
    "",
    ...TESTS.map((t) => `- [${t.title}](${SITE_URL}/tester/${t.slug}): ${t.description}`),
    "",
    "## Guider",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guider/${g.slug}): ${g.description} (uppdaterad ${g.updated})`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
