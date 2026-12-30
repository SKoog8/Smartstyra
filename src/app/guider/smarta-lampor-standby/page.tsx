import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("smarta-lampor-standby");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Smarta lampor är LED-lampor som styrs trådlöst, och därför drar de lite el även när de är släckta.
        </strong>{" "}
        EU tillåter högst 0,5 watt i vänteläge. En smart lampa på 8 watt sparar el först när den är släckt minst en och en
        halv timme mer per dygn än en vanlig LED-lampa hade varit. Annars drar den mer.
      </p>

      <h2>Hur mycket drar en smart lampa i standby?</h2>
      <p>
        Philips anger 0,5 watt i vänteläge för en Hue Essential på 8 watt och 806 lumen. Det är precis på EU-gränsen. En
        halv watt dygnet runt blir 4,4 kWh om året, eller 11 kronor med 2,50 kr/kWh.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Antal lampor</th><th>Standby per år (0,5 W)</th><th>Med 2,50 kr/kWh</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>4,4 kWh</td><td>11 kr</td></tr>
            <tr><td>10</td><td>44 kWh</td><td>Cirka 110 kr</td></tr>
            <tr><td>20</td><td>88 kWh</td><td>Cirka 220 kr</td></tr>
            <tr><td>40</td><td>175 kWh</td><td>Cirka 440 kr</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Vi har räknat med vänteläge dygnet runt. Några timmar om dagen är lampan tänd, så den verkliga siffran är något
        lägre. Behöver lamporna en brygga eller hubb drar även den el hela tiden.
      </p>

      <h2>Sparar smarta lampor el jämfört med vanlig LED?</h2>
      <p>
        Bara om de är släckta mer. Här är tio lampor på 8 watt, jämfört med tio vanliga LED-lampor på samma effekt:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Släckta så här mycket mer per dygn</th><th>Skillnad per år</th><th>Med 2,50 kr/kWh</th></tr>
          </thead>
          <tbody>
            <tr><td>Ingen skillnad</td><td>44 kWh mer</td><td>Cirka 110 kr dyrare</td></tr>
            <tr><td>1 timme</td><td>15 kWh mer</td><td>Cirka 40 kr dyrare</td></tr>
            <tr><td>1,5 timmar</td><td>Går jämnt ut</td><td>0 kr</td></tr>
            <tr><td>2 timmar</td><td>15 kWh mindre</td><td>Cirka 40 kr billigare</td></tr>
            <tr><td>4 timmar</td><td>73 kWh mindre</td><td>Cirka 180 kr billigare</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Byt mot dina egna siffror i <Link href="/kalkylator#lampor">besparingskalkylatorn</Link>. Räkna också med att en
        smart lampa kostar mer att köpa.
      </p>
      <Callout title="Räkna ut din egen gräns" tone="butter">
        <p>
          Ta standby i watt × 24 och dela med lampans effekt. För 0,5 watt och 8 watt blir det 12 / 8 = 1,5 timmar. Ju
          starkare lampa, desto snabbare lönar sig styrningen.
        </p>
      </Callout>

      <h2>Störst vinst: byt gamla lampor till LED</h2>
      <p>
        Har du kvar glödlampor eller halogen är det bytet till LED som märks, inte styrningen. En lampa på 60 watt som lyser
        fyra timmar om dagen drar 88 kWh om året. En LED-lampa på 8 watt drar 12 kWh. Skillnaden är 76 kWh, eller 190 kronor
        per lampa och år med 2,50 kr/kWh.
      </p>

      <h2>Så får du styrning utan mycket standby</h2>
      <ul>
        <li>
          <strong>Styr gruppen, inte lampan.</strong> En smart dimmer eller strömbrytare för tio spotlights har sitt
          vänteläge en gång i stället för tio. Hur det fungerar beskriver vi i{" "}
          <Link href="/guider/plejd-smart-belysning">guiden om Plejd</Link>.
        </li>
        <li>
          <strong>Använd närvarostyrning där lampor glöms.</strong> Tvättstuga, förråd, garage och trapp är typiska ställen.
          Där räcker ofta en enkel rörelsesensor utan app.
        </li>
        <li>
          <strong>Styr utebelysningen med ljus och tid.</strong> Den lyser många timmar på vintern, så där kan varje avstängd
          timme göra skillnad.
        </li>
        <li>
          <strong>Dimra.</strong> En dimrad LED-lampa drar mindre än en som lyser fullt.
        </li>
        <li>
          <strong>Välj vanlig LED där du aldrig styr.</strong> Garderoben behöver ingen lampa med wifi.
        </li>
      </ul>
      <p>
        Fast monterade dimrar, strömbrytare och sensorer ska installeras av ett registrerat elinstallationsföretag. Lampor
        med vanlig sockel byter du själv.
      </p>

      <h2>Kan man bryta strömmen med väggknappen?</h2>
      <p>
        Ja, då försvinner standbyn helt. Men lampan går inte att styra från appen eller med schema förrän knappen är
        påslagen igen. Används ett rum sällan är det ändå ett bra sätt, till exempel i ett gästrum.
      </p>

      <h2>Hur viktigt är det för elräkningen?</h2>
      <p>
        Inte särskilt. Tio smarta lampor i vänteläge kostar ungefär en tia i månaden. Köp dem för bekvämligheten, och leta
        efter de stora besparingarna i värme och varmvatten. Fler apparater som drar i det tysta finns i{" "}
        <Link href="/guider/standby-forbrukning">guiden om standby</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          EU:{" "}
          <a href="https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX%3A32019R2020">
            Kommissionens förordning (EU) 2019/2020 om ekodesignkrav för ljuskällor
          </a>
        </li>
        <li>
          Philips Hue:{" "}
          <a href="https://www.philips-hue.com/sv-se/p/hue-white-and-color-ambiance-essential-a60-e27-smart-ljuskalla-806-lm-8w-3-pack/8721103055255">
            Hue Essential A60 E27, 806 lm, 8 W
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Drar smarta lampor el när de är släckta?",
            a: "Ja. EU tillåter högst 0,5 watt i vänteläge. Det blir högst 4,4 kWh om året per lampa, ungefär 11 kronor med 2,50 kr per kWh.",
          },
          {
            q: "Sparar man el på smarta lampor?",
            a: "Bara om de är släckta mer än vanliga lampor hade varit. För en lampa på 8 watt går gränsen vid ungefär en och en halv timme per dygn.",
          },
          {
            q: "Vad drar minst: smarta lampor eller smart strömbrytare?",
            a: "Styr du flera lampor samtidigt drar en smart dimmer eller strömbrytare oftast minst, eftersom bara en enhet står i vänteläge i stället för varje lampa.",
          },
        ]}
      />
    </ArticlePage>
  );
}
