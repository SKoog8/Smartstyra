import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { AREAS, spread } from "@/lib/besparing";

const meta = guide("spara-el-varmvattenberedare");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

// Räkneexemplets förbrukning: 9 kWh varmvatten per dygn, samma antagande som i kalkylatorn.
const KWH = 9 * 365;
const kr = (n: number) => (Math.round(n / 10) * 10).toLocaleString("sv-SE");

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att stänga av varmvattenberedaren på natten sparar nästan ingen el, bara några få kilowattimmar om året. Du
          sparar el genom att använda mindre varmvatten, och pengar genom att låta beredaren värma när elen är billig.
        </strong>{" "}
        Här ser du hur många kWh varje åtgärd ger, med uträkningarna, så att du kan byta till dina egna siffror.
      </p>

      <h2>Så många kWh sparar varje åtgärd per år</h2>
      <p>
        Vi räknar på en familj som använder 9 kWh om dygnet till varmvatten, alltså {KWH.toLocaleString("sv-SE")} kWh om
        året. Det är ett antagande.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Åtgärd</th>
              <th>Mindre el per år</th>
              <th>Bygger på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Stänga av 8 timmar varje natt</td>
              <td>Runt 5 kWh</td>
              <td>Vår uträkning nedan</td>
            </tr>
            <tr>
              <td>Stänga av under två veckors resa</td>
              <td>Runt 15 kWh</td>
              <td>Vår uträkning nedan</td>
            </tr>
            <tr>
              <td>Beredare som lär sig era vanor</td>
              <td>Runt 260 kWh</td>
              <td>NIBE:s testvärden, 8 procent mindre</td>
            </tr>
            <tr>
              <td>Duscha 4 minuter i stället för 5, fyra duschar om dagen</td>
              <td>Runt 400 kWh</td>
              <td>1,4 kWh per dusch på 5 minuter</td>
            </tr>
            <tr>
              <td>Effektiva kranar och duschmunstycken</td>
              <td>Runt 700 kWh</td>
              <td>Energimyndighetens exempel med två vuxna och två barn</td>
            </tr>
            <tr>
              <td>Värma på billiga timmar</td>
              <td>0 kWh, men lägre kostnad</td>
              <td>Spotpriser, se längre ner</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Åtgärderna går inte att lägga ihop rakt av. Använder ni mindre varmvatten finns det mindre kvar att spara på.
        Räkna på din egen förbrukning i <Link href="/kalkylator#varmvattenberedare">besparingskalkylatorn</Link>.
      </p>

      <h2>Hur mycket el sparar man på att stänga av varmvattenberedaren på natten?</h2>
      <p>
        Nästan ingen, eftersom en modern beredare är välisolerad. NIBE:s modell Compact Steatit 300 drar 20,86 kWh per
        dygn i EU:s test, och 19,07 kWh av det är varmvattnet som tappas ut. Resten, ungefär 1,8 kWh per dygn, är
        förluster.
      </p>
      <p>
        De förlusterna försvinner inte när du bryter strömmen. Tanken fortsätter att läcka värme, och det som läckt ut
        värms upp igen när du slår på. Besparingen kommer bara av att vattnet är lite svalare under tiden.
      </p>
      <Callout title="Räkneexempel: 8 timmar avstängd" tone="butter">
        <p>
          Antag en tank på 261 liter som förlorar 1,8 kWh per dygn när vattnet är 60 grader och rummet 20 grader.
        </p>
        <ul>
          <li>Förlust på 8 timmar: 1,8 × 8 / 24 = 0,6 kWh</li>
          <li>Vattnet svalnar: 0,6 kWh / 0,30 kWh per grad = 2 grader</li>
          <li>Tanken är alltså i snitt 1 grad svalare, och läcker då ungefär 2,5 procent mindre under de timmarna</li>
          <li>Besparing: 0,6 × 0,025 = 0,015 kWh per natt, eller runt 5 kWh om året</li>
        </ul>
      </Callout>
      <p>
        En gammal eller dåligt isolerad beredare förlorar mer, men principen är densamma. Vid en längre resa hinner
        vattnet svalna ordentligt, och då blir det lite mer.
      </p>

      <h2>Varför sparar det pengar att värma på natten?</h2>
      <p>
        Med kvarts- eller timpris betalar du olika mycket beroende på när beredaren värmer. Den drar lika många kWh, men
        de blir billigare. Så mycket lägre var elpriset på dygnets billigaste timmar jämfört med dygnets snitt, mellan
        december 2025 och november 2026:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Elområde</th>
              <th>Billigare per kWh</th>
              <th>Per år med 9 kWh om dygnet</th>
            </tr>
          </thead>
          <tbody>
            {AREAS.map((a) => (
              <tr key={a}>
                <td>{a}</td>
                <td>{spread(a, "water")} öre</td>
                <td>{kr((KWH * spread(a, "water")) / 100)} kr</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Med fast pris eller rörligt månadspris blir vinsten noll. Styrningen görs ofta med ett relä och en kontaktor. Läs
        hur du <Link href="/guider/styr-varmvattenberedaren-med-shelly">styr varmvattenberedaren med Shelly</Link> eller{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-kontaktor">med en kontaktor</Link>. Inkopplingen ska göras av ett
        registrerat elinstallationsföretag.
      </p>

      <h2>Smart beredare: sparar den el på riktigt?</h2>
      <p>
        Ja, om den sänker temperaturen när ni inte behöver varmvatten. NIBE Compact SC har en termostat som lär sig
        veckans rutiner. I tillverkarens testvärden drog 300-litersmodellen 93,88 kWh i veckan med smart styrning och
        102,28 kWh utan, alltså 8 procent mindre. Testet följer ett fast mönster, så hemma hos dig kan det bli mer eller
        mindre.
      </p>
      <p>
        Behöver du ändå byta beredare kan en modell med värmepump spara betydligt mer. Se när en{" "}
        <Link href="/guider/varmepumpsberedare-lonar-det-sig">värmepumpsberedare lönar sig</Link>.
      </p>

      <h2>Sänk inte temperaturen under 60 grader</h2>
      <p>
        Energimyndigheten rekommenderar att vattnet i beredaren är över 60 grader, eftersom legionellabakterier kan växa
        i svalare vatten. Högre än så ger däremot onödiga förluster. Har beredaren varit avstängd länge, låt den bli
        riktigt varm innan ni duschar.
      </p>

      <h2>Börja här</h2>
      <ol>
        <li>Mät hur många kWh beredaren drar per dygn, till exempel med ett relä med energimätning.</li>
        <li>Byt till effektiva duschmunstycken och kranar, och korta duscharna.</li>
        <li>Har du kvarts- eller timpris: låt beredaren värma på de billigaste timmarna.</li>
        <li>Hoppa över att stänga av den på natten om elpriset är detsamma dygnet runt.</li>
      </ol>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/varmvatten/">
            Husguiden – Varmvatten
          </a>
          ,{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/sa-mycket-kan-du-spara-pa-att-energieffektivisera-ditt-hus/">
            Så mycket kan du spara
          </a>{" "}
          och{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          NIBE:{" "}
          <a href="https://assetstore.nibe.se/hcms/v2.3/entity/document/898113/storage/ODk4MTEzLzAvbWFzdGVy">
            Handbok Compact Steatit (pdf)
          </a>{" "}
          och{" "}
          <a href="https://assetstore.nibe.se/hcms/v2.3/entity/document/122832/storage/MTIyODMyLzAvbWFzdGVy">
            Handbok Compact SC (pdf)
          </a>
        </li>
        <li>
          EU:{" "}
          <a href="https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX%3A32013R0814">
            Förordning 814/2013, tapprofil XL
          </a>
        </li>
        <li>
          Spotpriser från <a href="https://www.elprisetjustnu.se/">elprisetjustnu.se</a>, sammanställda av Smartstyra
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Lönar det sig att stänga av varmvattenberedaren när man är bortrest?",
            a: "Lite. Med våra antaganden sparar två veckor ungefär 15 kWh. Låt vattnet bli minst 60 grader innan ni duschar igen.",
          },
          {
            q: "Hur mycket el drar en varmvattenberedare per dygn i standby?",
            a: "Ungefär 1,8 kWh per dygn för en modern beredare på knappt 300 liter, räknat på NIBE:s testvärden. Äldre beredare kan dra mer.",
          },
          {
            q: "Vad är bäst för att spara el på varmvatten?",
            a: "Effektiva kranar och duschmunstycken och kortare duschar. Energimyndighetens exempelfamilj sparade runt 700 kWh om året på att byta kranar och munstycken.",
          },
        ]}
      />
    </ArticlePage>
  );
}
