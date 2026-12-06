import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("vilket-elelement-drar-minst-el");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Alla elelement som värmer med el – oljefyllda, konvektorer, keramiska, infravärmare och värmefläktar –
        gör om i princip all el de drar till värme.</strong> Ett element på 1 000 watt som går en timme ger alltså en
        kilowattimme värme, oavsett sort. Inget element ”drar mindre el” för samma mängd värme. Det som skiljer är hur
        värmen känns, hur jämnt den regleras och hur säkert elementet är.
      </p>

      <h2>Varför ”sparelement” inte finns</h2>
      <p>
        El som går in i ett element kan inte försvinna – den blir värme i rummet. Därför har ett direktverkande elelement
        i praktiken samma verkningsgrad oavsett om det är fyllt med olja, har en keramisk kärna eller strålar infrarött.
        Påståenden om att ett visst element sparar 30 eller 50 procent bygger nästan alltid på att man jämför med ett
        dåligt reglerat element, eller på att du sänker temperaturen samtidigt.
      </p>
      <p>
        Det enda sättet att få mer värme per kilowattimme el är en värmepump, som flyttar värme från luften eller marken.
        En luft-luft-värmepump kan ge flera kilowattimmar värme per kilowattimme el.{" "}
        <Link href="/guider/luft-luft-varmepump-pa-vintern">Så får du ut mest av luftvärmepumpen i vinter</Link>.
      </p>

      <h2>Vad skiljer dem åt då?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Typ</th>
              <th>Så känns värmen</th>
              <th>Passar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Oljefyllt element</td>
              <td>Jämn, behåller värmen en stund efter att det slagit av</td>
              <td>Rum som ska hållas varma länge</td>
            </tr>
            <tr>
              <td>Konvektor / panelelement</td>
              <td>Snabb, värmer luften</td>
              <td>Fast installation med bra termostat</td>
            </tr>
            <tr>
              <td>Värmefläkt</td>
              <td>Mycket snabb, kan vara bullrig</td>
              <td>Kort tid i ett litet utrymme</td>
            </tr>
            <tr>
              <td>Infravärmare</td>
              <td>Värmer ytor och personer direkt</td>
              <td>Punktvärme, t.ex. en arbetsplats eller altan</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Det som faktiskt sänker elförbrukningen</h2>
      <ul>
        <li>
          <strong>En bra termostat.</strong> En elektronisk termostat som håller temperaturen exakt slösar mindre än en
          gammal bimetalltermostat som pendlar flera grader.{" "}
          <Link href="/guider/smarta-elementtermostater">Smarta termostater</Link> kan dessutom sänka när ingen är hemma.
        </li>
        <li>
          <strong>Lägre temperatur.</strong> Varje grad lägre inne sparar ungefär fem procent av energin till uppvärmning
          enligt Energimyndigheten.
        </li>
        <li>
          <strong>Rätt tid.</strong> Med kvartspris kan uppkopplade element vila under de dyraste timmarna.{" "}
          <Link href="/guider/adax-wifi-element">Läs om Adax WiFi-element</Link>.
        </li>
      </ul>
      <Callout title="Räkneexempel: vad kostar ett element?" tone="butter">
        <p>
          Ett element på 1 000 watt som går för fullt i 10 timmar drar 1 000 W × 10 h = 10 kWh. Med ett elpris på
          2,50 kr/kWh allt inräknat kostar det 25 kr. Det är samma kostnad för ett oljefyllt element och en värmefläkt på
          1 000 watt. Elpriset är ett antagande – använd ditt eget.
        </p>
      </Callout>

      <Products ids={["adax-neo-wifi"]} />

      <h2>Säkerheten med lösa element och fläktar</h2>
      <p>
        Lösa värmare drar mycket ström under lång tid. Följ tillverkarens anvisningar om avstånd till möbler, gardiner och
        väggar. Elsäkerhetsverket påpekar för infravärmare att fel montering kan ge överhettning som kan leda till brand,
        att uttaget bör skyddas av en jordfelsbrytare och att utomhusmodeller behöver en lämplig IP-klass. Använd så få
        elprodukter som möjligt när ingen har uppsikt över dem, och se upp med grenuttag. Se också upp för
        ”energisparboxar” som säljs som tillbehör – Elsäkerhetsverket skriver att de inte påverkar elförbrukningen i ett
        hem.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://www.elsakerhetsverket.se/privatpersoner/dina-elprodukter/produkter-a-o/infravarmare">
            Infravärmare
          </a>
          ,{" "}
          <a href="https://www.elsakerhetsverket.se/privatpersoner/dina-elprodukter/produkter-a-o/energisparboxar">
            Energisparboxar
          </a>{" "}
          och{" "}
          <a href="https://www.elsakerhetsverket.se/privatpersoner/dina-elprodukter/anvanda-elprodukter">
            Använda elprodukter
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Drar ett oljefyllt element mindre el?",
            a: "Nej. Ett oljefyllt element på 1 000 watt drar lika mycket el som ett annat element på 1 000 watt när det är igång. Skillnaden är att värmen känns jämnare.",
          },
          {
            q: "Vad är billigast att värma med el?",
            a: "En värmepump, eftersom den ger flera kilowattimmar värme per kilowattimme el. Bland vanliga elelement är skillnaden i förbrukning försumbar – termostaten avgör mer.",
          },
          {
            q: "Vad kostar en värmefläkt per timme?",
            a: "Multiplicera effekten i kilowatt med elpriset. En fläkt på 2 000 watt drar 2 kWh i timmen när den går för fullt, alltså 5 kr vid 2,50 kr/kWh.",
          },
        ]}
      />
    </ArticlePage>
  );
}
