import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { TESTS } from "@/lib/tests";

// Sammanfattning av sajten för AI-tjänster. Byggs från guidelistan, så nya guider kommer med automatiskt.
export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Smartstyra",
    "",
    "> Svenska guider för villaägare som vill sänka elförbrukningen och flytta den till billigare timmar, med rekommendationer på smarta prylar.",
    "",
    "## Guider",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guider/${g.slug}): ${g.description}`),
    "",
    "## Testat hemma",
    "",
    ...TESTS.map((t) => `- [${t.title}](${SITE_URL}/tester/${t.slug}): ${t.description}`),
    "",
    "## Verktyg och produkter",
    "",
    `- [Elpris](${SITE_URL}/elpris): elpriset timme för timme i SE1–SE4 i dag och i morgon, billigaste laddfönstret och hur veckan brukar se ut.`,
    `- [Elplan för ditt hus](${SITE_URL}/ditt-hus): fem frågor om huset ger en plan med guider, tester och produkter.`,
    `- [Jämför elavtal med kvartspris](${SITE_URL}/elavtal): månadsavgift, påslag och smarta funktioner hos elbolag med kvartspris.`,
    `- [Jämför solceller, batteri och laddbox](${SITE_URL}/solceller-batteri-laddbox): solpaneler, hembatterier och laddboxar sida vid sida med uppgifter från tillverkarna.`,
    `- [Lönar sig kvartspris?](${SITE_URL}/lonar-sig-kvartspris): räkna med riktiga elpriser vad kvartspris hade kostat jämfört med månadspris, med egen förbrukning eller uppladdad timförbrukning.`,
    `- [Kalkylator](${SITE_URL}/kalkylator): uppskatta besparingen av lägre temperatur, flyttad förbrukning och mindre standby.`,
    `- [Produkter](${SITE_URL}/produkter): smarta uttag, elementtermostater, golvtermostater, värmepumpsstyrning, smarta reläer och energimätare.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
