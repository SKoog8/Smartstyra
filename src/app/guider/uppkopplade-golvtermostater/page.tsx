import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import TestLink from "@/components/TestLink";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("uppkopplade-golvtermostater");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        Golvvärmen i badrummet är skön en kall morgon. Men i många hus går den dygnet runt, året om – även på natten,
        när ingen är hemma och mitt i juli. En uppkopplad golvtermostat ger dig varmt golv när du vill ha det och ett
        svalare golv resten av tiden.
      </p>
      <TestLink slug="plejd-golvtermostat-och-rela" />


      <h2>Elektrisk eller vattenburen golvvärme?</h2>
      <p>
        Den här guiden handlar om <strong>elektrisk golvvärme</strong>, med värmekabel eller värmematta i golvet och en
        termostat på väggen. Det är vanligast i badrum, hallar och mindre rum. Vill du veta vad golvet kostar i dag?
        Räkna på{" "}
        <Link href="/guider/golvvarme-badrum-kostnad">vad golvvärmen i badrummet kostar</Link>.
      </p>
      <p>
        Har du <strong>vattenburen golvvärme</strong>, med rör som värms av värmepumpen eller fjärrvärmen, styrs den
        oftast från en reglercentral och kräver andra produkter. Och har du vanliga element med termostatventiler passar{" "}
        <Link href="/guider/smarta-elementtermostater">smarta elementtermostater</Link> bättre.
      </p>

      <h2>Var finns besparingen?</h2>
      <p>
        Golvvärme är uppvärmning som allt annat, och Energimyndighetens tumregel gäller: varje grad lägre ger ungefär
        fem procent mindre energi till uppvärmningen. Med en uppkopplad termostat kan du sänka när ingen märker det.
      </p>
      <ul>
        <li>
          <strong>Nattsänkning.</strong> Ingen står på badrumsgolvet klockan tre på natten.
        </li>
        <li>
          <strong>Sänkning dagtid.</strong> Står huset tomt på dagarna kan golvet vara svalare tills någon kommer hem.
        </li>
        <li>
          <strong>Sommarläge.</strong> När det är varmt ute behövs sällan golvvärme – stäng av den eller sänk rejält.
        </li>
        <li>
          <strong>Billiga timmar.</strong> Ett varmt golv håller värmen en stund. Med rätt system kan värmen hamna på de
          billigaste timmarna före morgonen.
        </li>
      </ul>
      <Callout title="Sänk inte för mycket i badrummet" tone="clay">
        <p>
          Golvvärmen hjälper till att torka upp badrummet efter duschen. Stäng inte av den helt under årets kalla
          månader – en sänkning på några grader räcker oftast.
        </p>
      </Callout>

      <h2>Tre vägar till en uppkopplad golvtermostat</h2>
      <h3>Med Tibber: Ebeco</h3>
      <p>
        Ebeco EB-Therm 500 med WiFi-modulen EB Connect kan kopplas till{" "}
        <Link href="/guider/sa-fungerar-tibber">Tibber-appen</Link>, som då styr golvvärmen efter elpriset. Enklast om
        du redan är Tibber-kund.
      </p>
      <h3>Med Plejd: TRM-01</h3>
      <p>
        Har du eller planerar du <Link href="/guider/plejd-smart-belysning">Plejd-belysning</Link> passar Plejds
        termostat TRM-01. Den styrs i samma app som belysningen och har dag- och nattsänkning. Semesterläge och
        fjärrstyrning kräver Plejd Gateway.
      </p>
      <h3>Med Apple Hem, Google Home eller Home Assistant: Aqara W500</h3>
      <p>
        Aqara Floor Heating Thermostat W500 är en prisvärd termostat för elektrisk golvvärme som mäter förbrukningen.
        Via Matter över Thread kan du styra den från Apple Hem, Google Home och andra Matter-system. För scheman och
        de mer avancerade funktionerna behövs en Aqara-hubb. Styr du huset med Home Assistant kan du bygga egna regler,
        till exempel att golvet bara värms under de billigaste timmarna före morgonduschen.
      </p>

      <h2>Installation</h2>
      <p>
        Att byta golvvärmetermostat är elinstallationsarbete och ska göras av ett registrerat elinstallationsföretag.
        Det är ett snabbt jobb: den gamla termostaten skruvas ur väggdosan och den nya kopplas in på samma plats,
        tillsammans med golvgivaren.
      </p>
      <ul>
        <li>Kontrollera att termostaten klarar golvvärmens effekt.</li>
        <li>Behåll golvgivaren – den skyddar golvet mot överhettning, särskilt under trägolv och mattor.</li>
        <li>Fråga om termostaten passar i din ramserie, så att den ser ut som de andra brytarna.</li>
      </ul>

      <h2>Termostaterna vi rekommenderar</h2>
      <Products ids={["ebeco-eb-therm-500", "plejd-trm-01", "aqara-w500"]} />

      <h2>Källor</h2>
      <ul>
        <li>
          Aqara: <a href="https://www.aqara.com/en/product/floor-heating-thermostat-w500/">Floor Heating Thermostat W500</a>
        </li>
        <li>
          Plejd: <a href="https://www.plejd.com/sv-se/produkter/trm-01">TRM-01</a>
        </li>
        <li>
          Elsäkerhetsverket: <a href="https://elsakerhetsverket.se/privatpersoner/anlita-ett-elinstallationsforetag">Anlita ett elinstallationsföretag</a>
        </li>
        <li>
          Energimyndigheten: <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">Spara energi – enkla tips</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket el drar golvvärmen i ett badrum?",
            a: "Det beror på golvets yta, effekt och temperatur, men en golvvärme som står på året runt kan dra från några hundra till över tusen kWh om året.",
          },
          {
            q: "Kan jag byta termostaten själv?",
            a: "Nej. Termostaten är fast ansluten och bytet ska göras av ett registrerat elinstallationsföretag.",
          },
          {
            q: "Vilken Aqara-termostat ska jag välja?",
            a: "För elektrisk golvvärme är det Aqara Floor Heating Thermostat W500, som ersätter termostaten i väggen. Aqara Radiator Thermostat E1 är i stället gjord för vattenburna element med termostatventil.",
          },
        ]}
      />
    </ArticlePage>
  );
}
