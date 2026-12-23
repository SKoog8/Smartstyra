import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("poolpump-poolvarme-elpris");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Poolstyrning efter elpriset är att låta poolens värme, och ibland cirkulationspumpen, gå när elen är billig eller
          när solcellerna producerar.
        </strong>{" "}
        En pool passar bra för det. Vattnet lagrar mycket värme, så det märks knappt om värmepumpen vilar några dyra timmar.
        Men det finns två fällor: pumpen tjänar ofta mer på att gå långsamt än på att gå sällan, och en luftvärmepump för
        pool jobbar sämre på natten.
      </p>

      <h2>Börja med täckningen</h2>
      <p>
        Enligt Pahlén försvinner ungefär 60–70 procent av poolens värme genom vattenytan. Tillverkaren anger att ett
        heltäckande, isolerande poolskydd kan sänka uppvärmningskostnaden med upp till 60 procent. Amerikanska Energy Star
        anger 50–70 procent som mest. Täck poolen så fort ingen badar, framför allt på natten. Utan täckning försvinner en stor
        del av värmen du köpte billigt.
      </p>

      <h2>Hur mycket el drar en poolpump?</h2>
      <p>
        Det beror på effekten och hur många timmar pumpen går. Här är tre sätt att köra en pump under en säsong på 120 dagar.
        Effekterna är antaganden, och elen är räknad till 2 kronor per kWh med nätavgift, skatt och moms.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Räkneexempel</th>
              <th>El per säsong</th>
              <th>Kostnad</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>500 W dygnet runt</td>
              <td>1 440 kWh</td>
              <td>2 880 kr</td>
            </tr>
            <tr>
              <td>500 W i 12 timmar per dygn</td>
              <td>720 kWh</td>
              <td>1 440 kr</td>
            </tr>
            <tr>
              <td>Varvtalsstyrd, 100 W dygnet runt</td>
              <td>288 kWh</td>
              <td>576 kr</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Att lågt varvtal sparar så mycket är ren fysik. Halva varvtalet kräver enligt Energy Star bara en åttondel så mycket
        energi. Räknar du med att pumpen då behöver gå dubbelt så länge för att flytta samma mängd vatten blir det i teorin en
        fjärdedel av elen. Vad just din pump drar beror på filter och rör, så mät den gärna.
      </p>

      <h2>Hur länge ska poolpumpen gå per dygn?</h2>
      <p>
        Folkpool skriver att reningsverket måste kunna omsätta poolens volym minst tre gånger per dygn. För en pool på 35
        kubikmeter blir det 105 kubikmeter, eller ungefär 4,4 kubikmeter i timmen om pumpen går dygnet runt.
      </p>
      <ul>
        <li>
          <strong>Pump med fast varvtal:</strong> här är timer det som sparar. Lägg timmarna när elen är billig eller solen
          skiner, men gå inte under det som reningen kräver. Prova dig fram och håll koll på vattnet.
        </li>
        <li>
          <strong>Varvtalsstyrd pump:</strong> låt den gå långsamt dygnet runt. Folkpool avråder från timer med olika
          effektlägen för sin pump InverEco, om målet är låg förbrukning. Den lägre
          effekten ger oftast mer än att jaga billiga timmar.
        </li>
      </ul>

      <h2>Värm poolen på billiga timmar – eller när det är varmt ute?</h2>
      <p>
        Det är värmen som är värd att flytta. Att värma en kubikmeter vatten en grad kräver ungefär 1,16 kWh värme. Med en
        värmepump köper du bara en del av den som el, men hur stor del beror på luften. Pahléns produktblad för Calidi PP 18
        visar det tydligt: med 26-gradigt vatten ger den på högsta autoeffekt 5,9 gånger elen vid 15 grader ute, men 4,4
        gånger vid 7 grader.
      </p>
      <Callout title="Räkneexempel: höj 40 kubikmeter en grad" tone="butter">
        <p>Värmebehovet är 40 × 1,16 ≈ 46 kWh, utan förluster. Med 2 kronor per kWh kostar det:</p>
        <ul>
          <li>Med elpatron: 46 kWh el, cirka 93 kr</li>
          <li>Med värmepumpen vid 7 grader ute: drygt 10 kWh el, cirka 21 kr</li>
          <li>Med värmepumpen vid 15 grader ute: knappt 8 kWh el, cirka 16 kr</li>
        </ul>
        <p>
          I exemplet drar värmepumpen ungefär en fjärdedel mindre el på den varma dagen. En kall natt måste alltså ditt
          totala elpris, med nätavgift och skatt, vara minst en fjärdedel lägre för att vinna.
        </p>
      </Callout>
      <p>
        På sommaren pekar det ofta mot dagtid, särskilt om du har solceller. Titta på{" "}
        <Link href="/elpris">dagens elpris</Link> och jämför med temperaturen. Värmer du med elpatron spelar
        utetemperaturen mindre roll, och då är det bara priset som avgör.
      </p>

      <h2>Så styr du poolvärmen</h2>
      <ol>
        <li>
          <strong>Använd det som finns inbyggt.</strong> Många poolvärmepumpar har timer. Calidi PP har det i skärmen och
          appen, och driften kan enligt Pahlén anpassas efter effekten från solcellerna.
        </li>
        <li>
          <strong>Styr med ett relä.</strong> En del modeller har en ingång för start och stopp. Pahléns manual för Calidi VP
          beskriver två plintar där ett externt relä slår av och på värmepumpen. Då kan ett smart relä följa elpriset, som i{" "}
          <Link href="/guider/shelly-elpris-utan-home-assistant">guiden om Shelly</Link>. Fråga tillverkaren vad som gäller
          för din modell, och bryt inte bara strömmen till den.
        </li>
        <li>
          <strong>Låt husets värmepump göra det.</strong> Värms poolen av husets värmepump kan styrningen finnas där. I NIBE
          VVM 310 går det att ställa in hur mycket elpriset ska påverka pooltemperaturen, i menyn för Smart Price Adaption.
          Pooltillbehör krävs.
        </li>
      </ol>
      <p>
        Tänk på ordningen: cirkulationspumpen ska alltid gå innan värmepumpen startar. Utan vattenflöde stoppar värmepumpen
        och visar fel. Styr du pumpen med timer måste värmen följa samma tider. En automatisk klordosering eller
        saltklorinator kan också behöva flödet.
      </p>
      <p>
        All fast inkoppling av pump, värmepump och relä ska göras av ett registrerat elinstallationsföretag. El nära vatten är
        inget att chansa med.
      </p>

      <h2>Har du solceller?</h2>
      <p>
        Då är poolen en bra plats för överskottet, eftersom behovet och solen kommer samtidigt. Låt värmen gå mitt på dagen
        och höj gärna måltemperaturen en grad när solen räcker till. Mer om varför det lönar sig finns i{" "}
        <Link href="/guider/anvand-solelen-sjalv">använd solelen själv</Link>.
      </p>

      <h2>Undvik effekttoppar</h2>
      <p>
        Har ditt nätbolag <Link href="/guider/effektavgift">effektavgift</Link> bör poolvärmen inte gå samtidigt som elbilen
        laddar och bastun är på. En elpatron på flera kilowatt märks mest. Vill du se vad poolen betyder för hela huset kan du
        räkna i <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Ska du köpa ny utrustning?</h2>
      <p>
        Välj en varvtalsstyrd pump och jämför värmepumpar vid 15 eller 7 grader, inte vid 27 grader där siffrorna är
        som finast. Calidi PP 18 marknadsförs med värmefaktorn 25, men det gäller på lägsta effekt vid 27 grader ute.
        Fråga också efter köldmediet. Enligt Pahlén måste R32 bytas ut i poolvärmepumpar senast den 1 januari 2027. Lagervaror
        får fortsätta säljas, och du får använda den pump du redan har.
      </p>
      <p>
        Glöm inte säkerheten. När en fast pool byggs ska den ha skydd som hindrar barn under sex år från att ta sig till
        vattnet, enligt Boverket. Det kan vara staket, låsbart pooltak eller skyddstäckning. Ett vanligt värmetäcke är inte nödvändigtvis ett sådant
        skydd.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Pahlén:{" "}
          <a href="https://vattenbutiken.se/dokument/pahlen/Calidi-PP-produktblad.pdf">Produktblad för Calidi PP</a>,{" "}
          <a href="https://osterlenspoolcenter.se/wp-content/uploads/2026/02/Manual-Pahlen-Calidi-VP10.pdf">
            manual för Calidi VP
          </a>{" "}
          (båda via återförsäljare) och <a href="https://www.pahlen.se/produkter/poolskydd/">Poolskydd</a>
        </li>
        <li>
          Folkpool: <a href="https://www.folkpool.se/support/poolsupport/cirkulationssystem">Cirkulationssystem</a> och{" "}
          <a href="https://www.folkpool.se/webshop/poolpump-invereco-vs-varvtalsstyrd-500w">
            varvtalsstyrd poolpump InverEco
          </a>
        </li>
        <li>
          Energy Star (USA): <a href="https://www.energystar.gov/products/pool_pumps">Pool Pumps</a>
        </li>
        <li>
          NIBE:{" "}
          <a href="https://assetstore.nibe.se/hcms/v2.3/entity/document/849742/storage/ODQ5NzQyLzAvbWFzdGVy">
            Användarhandbok VVM 310 (engelska)
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/tomter/fasta-bassanger/">
            Fasta bassänger och pooler
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Ska poolpumpen gå dygnet runt?",
            a: "En varvtalsstyrd pump kan med fördel göra det på lågt varvtal, och Folkpool rekommenderar det för sin InverEco. En pump med fast varvtal drar mycket mer och kan oftast gå på timer, så länge vattnet renas tillräckligt.",
          },
          {
            q: "Är det billigast att värma poolen på natten?",
            a: "Inte alltid. En luftvärmepump drar mer el när det är kallt ute, så nattpriset måste vara tydligt lägre för att det ska löna sig. Har du solceller är mitt på dagen oftast bäst. Med elpatron är det däremot elpriset som avgör.",
          },
          {
            q: "Vad kostar det att värma poolen en grad?",
            a: "En pool på 40 kubikmeter behöver ungefär 46 kWh värme per grad. Med en värmepump som ger 5,9 gånger elen blir det knappt 8 kWh, alltså runt 16 kronor om elen kostar 2 kronor per kWh. Värmeförluster tillkommer.",
          },
        ]}
      />
    </ArticlePage>
  );
}
