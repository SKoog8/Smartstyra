import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import TibberInvite from "@/components/TibberInvite";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stodtjanster-hushall");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Stödtjänster är reserver som Svenska kraftnät köper för att hålla elsystemet i balans, genom att någon snabbt ökar
          eller minskar sin elproduktion eller elanvändning.
        </strong>{" "}
        Ett hembatteri eller en elbil på laddning kan vara en del av den reserven, och då kan du få betalt. Det kan sänka
        elkostnaden, men priserna har fallit kraftigt. Räkna därför på dagens nivåer och inte på gamla exempel.
      </p>

      <h2>Så fungerar stödtjänster för hushåll</h2>
      <p>
        Du kan inte sälja direkt till Svenska kraftnät. Det minsta budet för störningsreserven FCR-D är 0,1 MW, alltså 100
        kW. Det motsvarar tio hembatterier på 10 kW. Därför samlar ett företag, en så kallad aggregator, ihop många hushåll och
        säljer kapaciteten som en enda.
      </p>
      <p>
        Det är också företaget som betalar dig, enligt sitt eget avtal. Svenska kraftnät ser inte vad du får och kan inte
        påverka det.
      </p>
      <Callout title="Svenska kraftnät ringer inte dig" tone="clay">
        <p>
          Myndigheten varnar för erbjudanden som påstås komma därifrån. Svenska kraftnät söker inte upp hushåll, vare sig
          direkt eller via underleverantörer, och betalar aldrig ut ersättning till privatpersoner.
        </p>
      </Callout>

      <h2>Vilka apparater kan bidra?</h2>
      <ul>
        <li>
          <strong>Hembatteri.</strong> Kan både ladda och ladda ur, och passar därför för flera av tjänsterna.
        </li>
        <li>
          <strong>Elbil och laddbox.</strong> Laddningen pausas eller startas. Bilen måste vara inkopplad för att räknas.
        </li>
        <li>
          <strong>Värmepump och elvärme.</strong> Energimarknadsinspektionen nämner dem som möjliga, men det gäller att hitta
          ett företag som betalar för det. Tibbers Grid Rewards tar till exempel emot elbilar och hembatterier, medan
          värmepumpar är något bolaget säger ska komma.
        </li>
      </ul>
      <p>
        Smart styrning är inte samma sak som stödtjänster. Många tjänster flyttar bara din förbrukning till billiga timmar.
        Det kan löna sig bra, men då får du ingen ersättning för flexibiliteten. Fråga alltid vilket det är.
      </p>

      <h2>Hur mycket kan man tjäna på stödtjänster?</h2>
      <p>
        Mindre än förr. Så här såg Svenska kraftnäts genomsnittspriser ut i november, i euro per MW och timme:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Stödtjänst</th>
              <th>November 2025</th>
              <th>November 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>FCR-N (små avvikelser)</td>
              <td>27,3</td>
              <td>15,6</td>
            </tr>
            <tr>
              <td>FCR-D upp (störningar, mer el behövs)</td>
              <td>8,5</td>
              <td>2,8</td>
            </tr>
            <tr>
              <td>FCR-D ned (störningar, mindre el behövs)</td>
              <td>2,8</td>
              <td>1,9</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Callout title="Räkneexempel: 10 kW batteri i FCR-D upp" tone="butter">
        <p>
          Anta att hela effekten säljs varje timme i november och att en euro kostar 11 kronor. 10 kW är 0,01 MW, och månaden
          har 720 timmar.
        </p>
        <ul>
          <li>Priset 2026: 0,01 × 720 × 2,8 ≈ 20 euro, cirka 220 kr</li>
          <li>Priset 2025: 0,01 × 720 × 8,5 ≈ 61 euro, cirka 670 kr</li>
        </ul>
        <p>
          Det är före företagets avgifter, och ett tak för just den tjänsten. I verkligheten säljs inte hela effekten
          hela tiden. Å andra sidan kombinerar företagen ofta flera tjänster.
        </p>
      </Callout>
      <p>
        Avgifterna spelar stor roll när priserna är låga. Hos CheckWatt dras till exempel 60 kronor i månaden och 20 procent av
        ersättningen, som delas mellan CheckWatt och företaget som sköter supporten. Elhandlarens balansansvariga tar enligt CheckWatt i regel
        ytterligare 5–10 procent av intäkterna från stödtjänster.
      </p>
      <p>
        För elbilen räknar Tibber med runt 1 000 kronor per år, men påpekar att det kan variera betydligt. Så här fungerar{" "}
        <Link href="/guider/tibber-grid-rewards">Tibber Grid Rewards</Link>.
      </p>

      <h2>Lokal flexibilitet: när elnätet i din stad är fullt</h2>
      <p>
        Vissa elnätsföretag köper också flexibilitet lokalt, oftast under de kallaste vinterdagarna. Vintern 2024/2025 deltog
        ungefär 500 av CheckWatts kunder i Göteborg och Mölndal på marknaden Effekthandel Väst. Det rör sig om få timmar per
        år och finns bara på en del platser. Fråga företaget vad som gäller där du bor.
      </p>

      <h2>Skatt på ersättningen</h2>
      <p>Skatteverket skiljer på vad det är som gör jobbet:</p>
      <ul>
        <li>
          <strong>Batteri som hör till huset:</strong> du får göra ett schablonavdrag på 40 000 kronor per småhus. Avdraget är
          gemensamt med andra inkomster från huset, till exempel om du hyr ut det. Bara det som blir över ska deklareras.
        </li>
        <li>
          <strong>Elbil och laddbox:</strong> inget schablonavdrag. Du får dra av kostnader som beror på frekvensregleringen och
          deklarerar överskottet som inkomst av kapital.
        </li>
      </ul>
      <p>
        Stödtjänster stoppar inte grönt avdrag för batteriet, så länge det helt eller delvis lagrar din egen el och bara till
        viss del används för annat. Utan egen elproduktion får du inget avdrag. Mer om det finns i{" "}
        <Link href="/guider/solceller-och-batteri">guiden om solceller och batteri</Link>.
      </p>

      <h2>Sju frågor att ställa innan du skriver på</h2>
      <ol>
        <li>Får jag betalt för flexibilitet, eller är det bara styrning efter elpriset?</li>
        <li>Vilka avgifter dras, både fasta och i procent?</li>
        <li>Fungerar det med min växelriktare, laddbox och mitt elavtal?</li>
        <li>Finns det bindningstid, och vad händer om jag flyttar?</li>
        <li>Hur ofta måste batteriet eller bilen vara tillgänglig?</li>
        <li>Hur påverkas batteriets garanti av fler laddcykler?</li>
        <li>Tar styrningen hänsyn till min huvudsäkring och effektavgift?</li>
      </ol>
      <p>
        Den sista frågan glöms lätt bort. Ett batteri som är upptaget av elnätets behov kan inte alltid kapa dina egna toppar.
        Läs mer om <Link href="/guider/sank-effektavgiften-tibber-hembatteri">effektavgift och hembatteri</Link>.
        Avgifter och villkor per bolag finns i <Link href="/flexmarknaden/aggregatorer">listan över leverantörer</Link>.
      </p>
      <p>
        Behövs ny utrustning, till exempel en laddbox, ett batteri eller en styrenhet i elcentralen, ska den fasta
        inkopplingen göras av ett registrerat elinstallationsföretag.
      </p>

      <h2>Är det värt det?</h2>
      <p>
        Har du redan ett batteri eller en elbil som passar, och tjänsten saknar bindningstid och extra kostnad, är det enkelt
        att prova. Köp däremot inte ett batteri bara för stödtjänsterna. Låt kalkylen bygga på egen solel och prisskillnader,
        och se resten som en bonus. Hur styrningen kan läggas upp beskriver vi i{" "}
        <Link href="/guider/smart-styrning-hembatteri">smart styrning av hembatteriet</Link>, och i{" "}
        <Link href="/kalkylator">kalkylatorn</Link> kan du räkna på resten av huset.
      </p>

      <TibberInvite />

      <p>
        Vill du jämföra alla tjänster? I <Link href="/flexmarknaden">flexmarknaden</Link> ser du vilka som fungerar med ditt
        batteri och elavtal, och vad de kostar.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Svenska kraftnät:{" "}
          <a href="https://www.svk.se/om-kraftsystemet/om-systemansvaret/verktyg-for-systemdrift/stodtjanster-och-avhjalpande-atgarder/sa-kan-du-som-privatperson-bidra-med-stodtjanster/">
            Så kan du som privatperson bidra med stödtjänster
          </a>
          ,{" "}
          <a href="https://www.svk.se/aktorsportalen/bidra-med-reserver/om-olika-reserver/fcr-d-ned/">FCR-D ned</a> och{" "}
          <a href="https://www.svk.se/aktorsportalen/bidra-med-reserver/handel-prissattning/marknadsanalys-balanstjanster/">
            månadsrapporter om balansmarknaderna
          </a>{" "}
          (november 2026)
        </li>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/konsument/anvand-el-smartare/styr-din-elanvandning/salj-din-flexibilitet">
            Sälj din flexibilitet
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/ersattningforfrekvensreglering.4.17b07b1e194a69bf2769d7.html">
            Ersättning för frekvensreglering
          </a>{" "}
          och{" "}
          <a href="https://www4.skatteverket.se/rattsligvagledning/edition/2026.14/420580.html">
            rättslig vägledning om grön teknik
          </a>
        </li>
        <li>
          CheckWatt: <a href="https://www.checkwatt.se/faq">Vanliga frågor</a>
        </li>
        <li>
          Tibber: <a href="https://tibber.com/se/grid-rewards">Grid Rewards</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kan jag sälja stödtjänster direkt till Svenska kraftnät?",
            a: "Nej. Privatpersoner behöver avtal med ett företag som är leverantör av balanstjänster, eller underleverantör till ett sådant. Företaget samlar många hushåll, lägger buden och betalar ut din ersättning.",
          },
          {
            q: "Måste jag ha ett hembatteri?",
            a: "Nej, en elbil kan räcka. Då pausas eller startas laddningen när elnätet behöver det. Värmepumpar och elvärme kan också fungera, men då måste du hitta ett företag som tar emot dem och betalar för det.",
          },
          {
            q: "Måste jag skatta för ersättningen?",
            a: "För ett batteri som hör till huset får du dra av 40 000 kronor per år tillsammans med andra inkomster från huset, så ofta blir det ingen skatt. För elbil och laddbox finns inget schablonavdrag, bara avdrag för faktiska kostnader.",
          },
        ]}
      />
    </ArticlePage>
  );
}
