import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("vad-kostar-en-dusch-och-en-tvatt");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>En dusch på fem minuter drar 1,25–1,50 kWh, en tvätt på Eco-programmet 0,5–1 kWh och ett torkprogram
        1,5–3 kWh, enligt Energimyndigheten.</strong> Multiplicera med vad du betalar per kilowattimme så har du kostnaden.
        Här är tabellen för några olika elpriser.
      </p>

      <h2>Kostnad vid olika elpris</h2>
      <p>
        Elpriset är det totala priset per kWh med påslag, nätavgift, energiskatt och moms. Vi har räknat med mitten av
        Energimyndighetens intervall: 1,4 kWh per dusch, 0,75 kWh per tvätt, 2,25 kWh per torkprogram och 0,75 kWh per
        disk.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Elpris</th>
              <th>Dusch 5 min</th>
              <th>Tvätt (Eco)</th>
              <th>Torktumlare</th>
              <th>Diskmaskin (Eco)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1,50 kr/kWh</td><td>2,10 kr</td><td>1,13 kr</td><td>3,38 kr</td><td>1,13 kr</td></tr>
            <tr><td>2,50 kr/kWh</td><td>3,50 kr</td><td>1,88 kr</td><td>5,63 kr</td><td>1,88 kr</td></tr>
            <tr><td>4,00 kr/kWh</td><td>5,60 kr</td><td>3,00 kr</td><td>9,00 kr</td><td>3,00 kr</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Vattenavgiften till kommunen kommer till för duschen, tvätten och disken. Den varierar mellan kommuner och är inte
        med här.
      </p>

      <h2>Duschen är den stora posten</h2>
      <p>
        En dusch kostar ungefär lika mycket el som två tvättar. Energimyndighetens siffra gäller ett duschmunstycke med
        10 liter per minut. Halverar du duschtiden halverar du också el- och vattenförbrukningen. Energimyndigheten skriver
        också att du kan spara cirka 40 procent av varmvattnet genom att byta till effektiva kranar och duschmunstycken.
        Värms vattnet av en elberedare kan du läsa när{" "}
        <Link href="/guider/varmepumpsberedare-lonar-det-sig">en värmepumpsberedare lönar sig</Link>.
      </p>
      <Callout title="Räkneexempel: en familj på fyra" tone="butter">
        <p>
          Antag fyra duschar om dagen à 1,4 kWh och 2,50 kr/kWh. Det blir 4 × 1,4 × 2,50 = 14 kr om dagen, eller cirka
          5 100 kr om året. Kortar alla duschen från fem till fyra minuter sparar ni en femtedel – runt 1 000 kr om året.
          Antalet duschar och priset är antaganden.
        </p>
      </Callout>

      <h2>Torktumlaren kostar mer än tvätten</h2>
      <p>
        Enligt Energimyndigheten använder torktumlaren två till tre gånger mer energi än tvättmaskinen. Häng tvätten när det
        går. Välj inte högre tvättemperatur än nödvändigt, och tvätta full maskin. Ska du köpa ny jämför vi{" "}
        <Link href="/guider/torktumlare-varmepump-eller-kondens">torktumlare med värmepump eller kondens</Link>.
      </p>

      <h2>Kör maskinerna när elen är billig</h2>
      <p>
        Tvättmaskin, torktumlare och diskmaskin kan oftast startas med fördröjning. Med kvartspris kan det löna sig att låta
        dem gå på natten eller mitt på dagen när priset är lägre.{" "}
        <Link href="/guider/elpris-imorgon">Så ser du morgondagens elpris</Link> och{" "}
        <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">så flyttar du förbrukningen</Link>.
      </p>
      <p>
        Varmvattenberedaren kan också styras så att den värmer när elen är billig.{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-shelly">Styr varmvattenberedaren med Shelly</Link>. Energimyndigheten
        påpekar att vattnet i varmvattenberedaren bör vara över 60 °C för att undvika legionella – sänk alltså inte
        temperaturen under det för att spara.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/varmvatten/">
            Husguiden – Varmvatten
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket el drar en dusch?",
            a: "Enligt Energimyndigheten 1,25–1,50 kWh för en dusch på fem minuter, med ett duschmunstycke på 10 liter per minut.",
          },
          {
            q: "Vad kostar en tvätt i el?",
            a: "Ett Eco-program drar 0,5–1 kWh. Vid 2,50 kr/kWh blir det ungefär 1,25–2,50 kr per tvätt.",
          },
          {
            q: "Vad kostar det att köra torktumlaren?",
            a: "Ett torkprogram drar 1,5–3 kWh enligt Energimyndigheten. Vid 2,50 kr/kWh blir det ungefär 3,75–7,50 kr.",
          },
        ]}
      />
    </ArticlePage>
  );
}
