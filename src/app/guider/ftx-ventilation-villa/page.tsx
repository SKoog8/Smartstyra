import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("ftx-ventilation-villa");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          FTX är mekanisk från- och tilluftsventilation med värmeväxling: fläktar suger ut den varma, använda luften och
          blåser in ny uteluft, och på vägen passerar båda luftströmmarna en värmeväxlare så att den nya luften värms av
          den gamla.
        </strong>{" "}
        Ventilation behövs för att få bort fukt och dålig luft, men varje kubikmeter som går ut är luft du redan har
        betalat för att värma. Enligt Energimyndigheten kan värmeåtervinning ur frånluften, beroende på huset och var du
        bor, halvera den energi som går till värme och varmvatten. Men FTX är en stor installation, och den passar inte i
        alla hus. Här går vi igenom när det är värt att räkna på.
      </p>

      <h2>Självdrag, F, FT och FTX – vad är skillnaden?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Så fungerar det</th>
              <th>Värmeåtervinning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Självdrag (S)</td>
              <td>Varm luft stiger och går ut genom kanaler i taket, ny luft kommer in genom springor och ventiler.</td>
              <td>Nej</td>
            </tr>
            <tr>
              <td>Frånluft (F)</td>
              <td>En fläkt suger ut luften, ny luft kommer in genom ventiler i fönster eller väggar.</td>
              <td>Nej, men en frånluftsvärmepump kan ta vara på värmen</td>
            </tr>
            <tr>
              <td>Från- och tilluft (FT)</td>
              <td>Fläktar både suger ut och blåser in luft genom kanaler.</td>
              <td>Nej</td>
            </tr>
            <tr>
              <td>FTX</td>
              <td>Som FT, men med en värmeväxlare mellan luftströmmarna.</td>
              <td>Ja, till tilluften</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Skillnaden mot en frånluftsvärmepump är vart värmen tar vägen. FTX värmer den inkommande luften. En
        frånluftsvärmepump tar värmen ur frånluften och lämnar den till elementen och varmvattnet. Har du redan en sådan,
        läs <Link href="/guider/nibe-s735-f750-installningar">inställningarna för NIBE S735 och F750</Link> i stället.
      </p>

      <h2>Passar FTX i ditt hus?</h2>
      <p>
        Energimyndigheten är tydlig med en sak: huset måste vara tätt. Är det inte det kommer mycket luft in och ut genom
        springor, förbi värmeväxlaren, och då blir vinsten liten. Myndigheten skriver att FTX kan vara en bra idé om huset
        redan är tätt och har till- eller frånluftsdon. Det betyder i praktiken:
      </p>
      <ul>
        <li>
          <strong>Täta först.</strong> Drag kring fönster, dörrar, vindslucka och genomföringar är billigt att åtgärda och
          behövs ändå, se <Link href="/guider/tata-fonster-och-dorrar-mot-drag">täta fönster och dörrar mot drag</Link>.
        </li>
        <li>
          <strong>Plats för kanaler.</strong> FTX behöver ett kanalsystem till varje rum. Energimyndigheten påpekar att det
          kan vara invecklat och dyrt att dra i ett befintligt hus. En kall vind eller ett utrymme för aggregatet gör det
          enklare.
        </li>
        <li>
          <strong>Hur du värmer huset.</strong> Värmen som återvinns ersätter värme du annars hade köpt. Med direktverkande
          el eller elpanna ersätter den el kilowattimme för kilowattimme. Med en värmepump blir besparingen i el mindre.
        </li>
      </ul>

      <h2>Så räknar du på värmen som går ut med ventilationen</h2>
      <p>
        Boverkets byggregler säger att ventilationen i en bostad ska vara utformad för minst 0,35 liter uteluft per
        sekund och kvadratmeter golvyta. Varje liter luft per sekund tar med sig ungefär 1,2 watt för varje grad det är
        kallare ute än inne. Med det kan du räkna ungefär så här:
      </p>
      <Callout title="Räkneexempel (med antaganden)">
        <p>
          Antag ett hus på 150 m². 150 × 0,35 = 52,5 liter per sekund. 52,5 × 1,2 = 63 watt per grad. Antag 100 000
          gradtimmar per år, samma som i <Link href="/guider/tillaggsisolera-vinden">guiden om vindsisolering</Link>. 63 W
          × 100 000 = 6 300 000 Wh, alltså ungefär <strong>6 300 kWh värme per år</strong> som försvinner med
          ventilationsluften.
        </p>
        <p>
          Antag att värmeväxlaren tar tillbaka 75 procent av den värmen. Det blir runt 4 700 kWh värme per år. Med
          direktverkande el och ett antaget totalpris på 2 kr/kWh motsvarar det ungefär 9 400 kr. Med en värmepump som ger
          3 kWh värme per kWh el blir det runt 1 600 kWh el, eller 3 100 kr.
        </p>
        <p>
          Dra sedan av elen till fläktarna, som går dygnet runt. Hur mycket de drar står i aggregatets produktblad. Har du
          i dag självdrag ska hela fläktelen räknas som ny förbrukning, har du redan en frånluftsfläkt bara skillnaden.
        </p>
      </Callout>
      <p>
        Siffrorna gäller ett tätt hus där luften verkligen går genom aggregatet. Läcker huset blir återvinningen lägre.
        Värmeväxlarens verkningsgrad hittar du i tillverkarens produktblad, men räkna försiktigt: den uppmäts under
        provförhållanden. Vet du inte hur mycket av elen som går till värme, börja med{" "}
        <Link href="/guider/normal-elforbrukning-villa">normal elförbrukning i villa</Link> eller{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Mini-FTX: ett alternativ för enstaka rum</h2>
      <p>
        Mini-FTX är små väggaggregat som ventilerar ett rum och återvinner lite värme, utan kanalsystem. Energimyndigheten
        har provat tre typer och publicerade resultaten 2026. Slutsatsen: de ger viss värmeåtervinning, men klart sämre än ett centralt FTX-system. Den
        utlovade återvinningen var svår att nå, flera enheter blåste ut mer luft än de tog in, och alla påverkades
        kraftigt av tryckskillnader mellan inne och ute. Myndighetens råd är att de kan vara bättre än ingenting i rum som
        behöver ventileras hela tiden, till exempel en fuktig källare, men att centralt FTX är överlägset om målet är låg
        energianvändning.
      </p>

      <h2>Välj aggregat och sköt det</h2>
      <ul>
        <li>
          <strong>Energimärkningen.</strong> Ventilationsaggregat för bostäder har en energietikett från A+ till G, där A+
          är effektivast. Etiketten visar också ljudnivå och luftflöde. Ljudnivån är värd att jämföra om aggregatet ska
          sitta nära sovrummen.
        </li>
        <li>
          <strong>Filter.</strong> Boverket påpekar att igensatta filter gör att fläktarna drar mer el och att smuts kan
          ta sig in i värmeväxlaren och sänka återvinningen. Byt enligt tillverkarens anvisning, även om filtret ser rent
          ut. Ett filterbyte på hösten, efter pollensäsongen, håller längst.
        </li>
        <li>
          <strong>Styrning.</strong> Enligt Boverket kan styrning efter behov, som närvaro, fukt eller temperatur, minska
          både fläktel och värmeförluster. Även att sänka fläkthastigheten manuellt när huset står tomt hjälper, så länge
          fukten från duschen fortfarande vädras ut.
        </li>
        <li>
          <strong>El och installation.</strong> Aggregatet ska anslutas till elnätet. Det arbetet ska göras av ett
          registrerat elinstallationsföretag.
        </li>
      </ul>

      <h2>Bidrag och rotavdrag</h2>
      <ul>
        <li>
          <strong>Bidrag för energieffektivisering i småhus:</strong> installation av FTX finns med bland åtgärderna.
          Bidraget är högst 30 procent av materialkostnaden och högst 60 000 kr per hus. Huset ska ha värdeår före 1990
          och inte vara anslutet till fjärrvärme, och bidraget måste bli minst 10 000 kr. Produkterna ska ligga i de två
          högsta energiklasserna som är vanligt förekommande i produktgruppen. Ansök inom sex månader från att arbetet
          påbörjades, och räkna inte med pengarna förrän du har fått beslut från länsstyrelsen.
        </li>
        <li>
          <strong>Rotavdrag:</strong> Skatteverket anger att arbete med att installera ventilation ger rätt till rotavdrag.
          Eftersom bidraget bara gäller material kan du få rotavdrag för arbetet. Be om en offert där material och arbete
          står var för sig.
        </li>
      </ul>
      <p>
        Funderar du på flera åtgärder, se vad din{" "}
        <Link href="/guider/energideklaration-villa">energideklaration</Link> föreslår. Kommunens energi- och
        klimatrådgivning är gratis och opartisk och kan hjälpa dig att bedöma om FTX passar ditt hus.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/ventilation/">
            Husguiden – Ventilation
          </a>
          ,{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/tester/tester-a-o/provning-av-rumsventilatorer-med-varmeatervinning/">
            Provning av rumsventilatorer med värmeåtervinning
          </a>{" "}
          och{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/foretag/inkop-av-produkter/produkter-med-energimarkning/energimarkning-av-ventilationsaggregat/">
            Energimärkning av ventilationsaggregat
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/ventilation/">
            Underhåll ventilation och se över styrningen
          </a>
          ,{" "}
          <a href="https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/hygien-halsa-och-miljo/luft/utformning/">
            Utformning av ventilation
          </a>{" "}
          och{" "}
          <a href="https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/">
            Bidrag för energieffektivisering i småhus
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/rotarbeteochrutarbete/gerarbetetratttillrotavdrag">
            Ger arbetet rätt till rotavdrag?
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Lönar sig FTX i en äldre villa?",
            a: "Det beror på hur tätt huset är, hur svårt det är att dra kanaler och hur du värmer huset. Mest ger det i ett tätt hus med direktverkande el eller elpanna. Täta huset först och räkna på ventilationsförlusterna innan du begär offert.",
          },
          {
            q: "Vad är skillnaden mellan FTX och frånluftsvärmepump?",
            a: "Båda tar vara på värmen i frånluften. FTX använder den för att värma den nya luften som blåses in. En frånluftsvärmepump lämnar värmen till elementen och varmvattnet.",
          },
          {
            q: "Får man bidrag för FTX?",
            a: "Ja, installation av FTX ingår i bidraget för energieffektivisering i småhus: högst 30 procent av materialkostnaden, om huset har värdeår före 1990 och inte har fjärrvärme. Arbetet kan i stället ge rotavdrag.",
          },
        ]}
      />
    </ArticlePage>
  );
}
