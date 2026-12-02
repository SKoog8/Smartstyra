import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import TestLink from "@/components/TestLink";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("zigbee-z-wave-thread-matter");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Zigbee, Z-Wave och Thread är trådlösa nätverk för smarta prylar, medan Matter är ett gemensamt språk som gör
          att prylar från olika tillverkare kan styras av samma app eller hubb.
        </strong>{" "}
        För elräkningen spelar valet roll eftersom det är reläerna, uttagen och termostaterna som faktiskt flyttar
        förbrukningen till billiga kvartar. Fungerar de dåligt ihop, eller tappar kontakten, uteblir besparingen. Den
        här guiden förklarar skillnaderna och hur du väljer.
      </p>

      <h2>De fyra standarderna i korthet</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Standard</th>
              <th>Vad det är</th>
              <th>Radio</th>
              <th>Behöver</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Zigbee</td>
              <td>Trådlöst mesh-nät</td>
              <td>2,4 GHz</td>
              <td>En Zigbee-koordinator (hubb eller USB-adapter)</td>
            </tr>
            <tr>
              <td>Z-Wave</td>
              <td>Trådlöst mesh-nät</td>
              <td>Under 1 GHz, i Europa runt 868 MHz</td>
              <td>En Z-Wave-adapter och prylar gjorda för Europa</td>
            </tr>
            <tr>
              <td>Thread</td>
              <td>Trådlöst mesh-nät byggt på IPv6</td>
              <td>2,4 GHz</td>
              <td>En Thread-gränsrouter (border router)</td>
            </tr>
            <tr>
              <td>Matter</td>
              <td>Gemensamt språk ovanpå nätverket</td>
              <td>Wi-Fi, Thread eller nätverkskabel</td>
              <td>En Matter-kontroller, t.ex. Apple Hem, Google Home eller Home Assistant</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>Mesh</strong> betyder att prylarna skickar signalen vidare åt varandra. Ju fler nätdrivna prylar du
        har, desto bättre täckning. Batteridrivna sensorer brukar däremot inte skicka vidare, eftersom de sover för att
        spara batteri.
      </p>

      <h2>Zigbee: stort utbud, men trängsel på 2,4 GHz</h2>
      <p>
        Zigbee förvaltas av branschorganisationen Connectivity Standards Alliance (CSA) och finns i mängder av lampor,
        sensorer, uttag och elementtermostater. Nätet styrs av en koordinator, och de flesta nätdrivna Zigbee-prylar
        fungerar som repeterare. En pryl kan bara vara ansluten till en koordinator åt gången.
      </p>
      <p>
        Zigbee delar frekvensband med Wi-Fi och Bluetooth. Home Assistant råder därför att placera koordinatorn en bit
        från routern med en skärmad USB-förlängningskabel i en USB 2.0-port, och att byta Wi-Fi- eller Zigbee-kanal om
        det strular. Alla tillverkare följer inte heller standarden fullt ut, så en pryl kan sakna funktioner i en annan
        tillverkares hubb. Ett exempel är Aqaras elementtermostat E1, som kräver en Zigbee-hubb eller Home Assistant.
      </p>
      <Products ids={["aqara-e1"]} />

      <h2>Z-Wave: egen frekvens och certifierade prylar</h2>
      <p>
        Z-Wave går på lägre frekvenser än Wi-Fi, i Europa 868,4 och 869,85 MHz. Radiovågorna tar sig lättare genom
        tjocka väggar, och bandet är betydligt lugnare än 2,4 GHz där Wi-Fi, Bluetooth, Zigbee och Thread trängs.
        Standarden och certifieringen ägs av Z-Wave Alliance, och ett vanligt Z-Wave-nät rymmer upp till 232 enheter.
      </p>
      <p>
        Det viktiga att tänka på är regionen. Frekvensen skiljer sig mellan världsdelar, och själva prylarna kan inte
        byta frekvens. Köp alltså bara Z-Wave-prylar som är gjorda för Europa, och kontrollera frekvensen innan du
        handlar från en utländsk butik.
      </p>

      <h2>Thread: nätet som Matter-prylar ofta använder</h2>
      <p>
        Thread är ett energisnålt mesh-nät byggt på IPv6, samma adressering som internet använder. Varje pryl får en
        egen adress, och nätet kopplas till ditt vanliga hemnätverk via en gränsrouter. Utan gränsrouter går det inte att
        lägga till en Thread-pryl.
      </p>
      <p>
        Du kan redan ha en. Apple listar HomePod mini, HomePod (andra generationen), Apple TV 4K (andra generationen)
        och Apple TV 4K (tredje generationen, Wi-Fi + Ethernet) som sina Thread-kapabla hemenheter. Även Home
        Assistant kan bli gränsrouter med en Thread-adapter. En sak att känna till: i dag skapar varje tillverkare ofta
        sitt eget Thread-nät med egna inloggningsuppgifter, och prylarna kan inte flytta mellan dem.
      </p>
      <Products ids={["eve-energy"]} />

      <h2>Matter: språket som binder ihop allt</h2>
      <p>
        Matter 1.0 lanserades av CSA i oktober 2022. Det är inget eget radionät, utan ett gemensamt språk som går över
        Wi-Fi, Thread eller nätverkskabel. Bluetooth används bara när prylen läggs till. Matter stöds i Apple Hem,
        Google Home, Amazon Alexa, Samsung SmartThings och Home Assistant.
      </p>
      <p>
        Den stora fördelen är att en och samma pryl kan styras från flera system samtidigt. Ett smart uttag kan till
        exempel ligga i Apple Hem för familjen och i Home Assistant för automationerna som följer elpriset. Kommunikationen
        sker lokalt och krypterat. Wi-Fi-varianter av Matter-prylar använder ofta 2,4 GHz-bandet.
      </p>
      <p>
        Har du redan Zigbee-prylar kan vissa hubbar, som IKEA Dirigera, Philips Hue Bridge och Aqara Hub M2, visa dem
        som Matter-enheter. Home Assistant påpekar dock att det inte finns någon garanti för att alla prylar i ett sådant
        ekosystem fungerar fullt ut.
      </p>
      <Products ids={["shelly-plug-s-gen3"]} />

      <Callout title="Så väljer du" tone="mint">
        <ul>
          <li>
            <strong>Du börjar från noll och vill ha det enkelt:</strong> välj prylar med Matter. Då är du inte låst till
            en app, och du kan byta system senare.
          </li>
          <li>
            <strong>Du har Apple Hem eller Google Home:</strong> Matter över Thread fungerar bra om du har en
            gränsrouter, till exempel en HomePod mini.
          </li>
          <li>
            <strong>Du kör Home Assistant:</strong> Zigbee ger störst utbud av billiga sensorer och termostater. Z-Wave
            passar om du har tjocka väggar eller mycket trängsel på 2,4 GHz.
          </li>
          <li>
            <strong>Det ska styra elen i elcentralen:</strong> reläer som Shelly går över Wi-Fi och fungerar lokalt
            utan hubb. Installationen ska göras av ett registrerat elinstallationsföretag.
          </li>
        </ul>
      </Callout>

      <h2>Andra system du kan stöta på</h2>
      <p>
        Alla smarta hem-prylar använder inte någon av de fyra. Plejd bygger på Bluetooth-mesh och styrs i en egen app,
        se <Link href="/guider/plejd-smart-belysning">guiden om Plejd</Link> och Martins test av{" "}
        <TestLink slug="plejd-golvtermostat-och-rela" />. Många uttag och reläer går direkt på Wi-Fi och behöver
        ingen hubb alls.
      </p>
      <p>
        Oavsett system är det automationerna som sänker elräkningen. Börja med{" "}
        <Link href="/guider/home-assistant-for-elstyrning">Home Assistant för elstyrning</Link> eller{" "}
        <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">guiden om att flytta förbrukningen</Link>, och
        räkna på vad det kan ge i <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Connectivity Standards Alliance: <a href="https://csa-iot.org/all-solutions/matter/">Matter</a>
        </li>
        <li>
          Connectivity Standards Alliance:{" "}
          <a href="https://csa-iot.org/newsroom/matter-arrives/">Lanseringen av Matter 1.0 (oktober 2022)</a>
        </li>
        <li>
          Connectivity Standards Alliance: <a href="https://csa-iot.org/all-solutions/zigbee/">Zigbee</a>
        </li>
        <li>
          Thread Group: <a href="https://www.threadgroup.org/What-is-Thread/Overview">What is Thread</a>
        </li>
        <li>
          Z-Wave Alliance: <a href="https://z-wavealliance.org/what-is-z-wave/">What is Z-Wave</a>
        </li>
        <li>
          Apple:{" "}
          <a href="https://support.apple.com/102078">Om du ser meddelandet att en Thread-gränsrouter krävs</a>
        </li>
        <li>
          Home Assistant: integrationerna för <a href="https://www.home-assistant.io/integrations/matter/">Matter</a>,{" "}
          <a href="https://www.home-assistant.io/integrations/thread/">Thread</a>,{" "}
          <a href="https://www.home-assistant.io/integrations/zha/">Zigbee (ZHA)</a> och{" "}
          <a href="https://www.home-assistant.io/integrations/zwave_js/">Z-Wave</a>
        </li>
        <li>
          Home Assistant: <a href="https://www.home-assistant.io/connect/zwa-2/">Connect ZWA-2, frekvenser per region</a>
        </li>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://elsakerhetsverket.se/privatpersoner/anlita-ett-elinstallationsforetag">
            Anlita ett elinstallationsföretag
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Ersätter Matter Zigbee och Z-Wave?",
            a: "Inte direkt. Matter är ett språk som går över Wi-Fi, Thread eller nätverkskabel, inte över Zigbee eller Z-Wave. Befintliga Zigbee-prylar kan ofta nås via en hubb som översätter till Matter, men alla funktioner följer inte alltid med.",
          },
          {
            q: "Kan Zigbee- och Thread-prylar prata direkt med varandra?",
            a: "Nej. Båda går på 2,4 GHz, men de är olika nätverk. Home Assistants egen adapter Connect ZBT-2 kan till exempel köra antingen Zigbee eller Thread, inte båda samtidigt.",
          },
          {
            q: "Behöver jag en hubb?",
            a: "För Zigbee och Z-Wave ja, en koordinator eller adapter. Thread behöver en gränsrouter, som kan vara en HomePod mini eller Apple TV du redan har. Matter-prylar på Wi-Fi behöver en Matter-kontroller, till exempel Apple Hem, Google Home eller Home Assistant. Kontrollera vad ditt system kräver för automationer och fjärrstyrning.",
          },
        ]}
      />
    </ArticlePage>
  );
}
