import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elstod-december-2026");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Elstödet för december 2026 är 39 öre per kWh och går bara till hushåll i elområde 4, enligt regeringen.
        </strong>{" "}
        Det gäller 90 procent av det du använde i december. Elområde 1, 2 och 3 får inget stöd för månaden. Pengarna
        betalas ut under vårvintern 2027, och du behöver inte ansöka.
      </p>

      <h2>Vilka elområden får elstöd för december?</h2>
      <p>
        Stödet betalas ut när månadens medelpris i elområdet är högre än 1,50 kronor per kWh. I elområde 4 blev det cirka
        1,89 kronor i december, skriver regeringen. Mellanskillnaden på 39 öre är stödet. Elområde 1, 2 och 3 finns inte
        med bland områdena som får stöd för december.
      </p>
      <p>
        Elområde 4 är södra Sverige. Är du osäker på vilket område du bor i, se{" "}
        <Link href="/guider/elomraden-se1-se4">guiden om elområden</Link>.
      </p>

      <h2>Hur mycket elstöd får du för december?</h2>
      <p>
        Räkna så här: din förbrukning i december × 0,9 × 0,39 kr. För förbrukning över 5 000 kWh i en och samma
        uttagspunkt, i praktiken din elmätare, lämnas inget stöd.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Förbrukning i december</th>
              <th>Elstöd i elområde 4</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>500 kWh</td><td>Cirka 176 kr</td></tr>
            <tr><td>1 000 kWh</td><td>Cirka 351 kr</td></tr>
            <tr><td>2 000 kWh</td><td>Cirka 702 kr</td></tr>
            <tr><td>3 000 kWh</td><td>Cirka 1 053 kr</td></tr>
            <tr><td>5 000 kWh eller mer</td><td>Cirka 1 755 kr</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Tabellen är vår uträkning. Försäkringskassan räknar ut ditt belopp efter uppgifter från elnätsföretaget. Din
        förbrukning för december står på elnätsfakturan eller i elnätsföretagets app.
      </p>

      <h2>Elstöd för oktober, november och december tillsammans</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Månad</th>
              <th>Elområde 3</th>
              <th>Elområde 4</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Oktober 2026</td><td>Inget stöd</td><td>7 öre per kWh</td></tr>
            <tr><td>November 2026</td><td>35 öre per kWh</td><td>1,14 kr per kWh</td></tr>
            <tr><td>December 2026</td><td>Inget stöd</td><td>39 öre per kWh</td></tr>
          </tbody>
        </table>
      </div>
      <p>Elområde 1 och 2 får inget stöd för någon av månaderna.</p>
      <Callout title="Räkneexempel: 2 000 kWh varje månad" tone="butter">
        <p>Stödet räknas på 90 procent, alltså 1 800 kWh per månad.</p>
        <ul>
          <li>Elområde 3: 1 800 × 0,35 kr = 630 kr för hela perioden</li>
          <li>Elområde 4: 1 800 × (0,07 + 1,14 + 0,39) kr = 2 880 kr för hela perioden</li>
        </ul>
        <p>Förbrukningen är ett antagande. Byt mot dina egna siffror för varje månad.</p>
      </Callout>

      <h2>När betalas elstödet för december ut?</h2>
      <p>
        Under vårvintern 2027, i samma utbetalning som stödet för oktober och november. Försäkringskassan har inte bestämt
        någon exakt dag. Du får ett beslutsbrev med posten eller i din digitala brevlåda, och det kan komma före pengarna.
      </p>

      <h2>Vad behöver du göra?</h2>
      <p>
        Du behöver inte ansöka. Du får stödet om du hade ett avtal med elnätsföretaget den 31 december 2026 och använde el
        i bostaden under månaden. Vilket elavtal du har spelar ingen roll, så även du med fast pris får stöd.
      </p>
      <p>
        Pengarna sätts in på kontot du har anmält till{" "}
        <a href="https://www.swedbank.se/privat/betala-och-overfora/konton/anmal-konto-till-swedbanks-kontoregister.html">
          Swedbanks kontoregister
        </a>
        , även om du har en annan bank. Finns inget konto där letar Försäkringskassan efter ett konto hos sig själva eller
        Pensionsmyndigheten. Annars får du en utbetalningsavi.
      </p>
      <Callout title="Se upp för bedragare" tone="clay">
        <p>
          Försäkringskassan varnar för falska mejl, sms och samtal. Klicka aldrig på en länk som ber dig fylla i
          bankuppgifter. Skriv själv in adressen till Försäkringskassan eller Swedbank.
        </p>
      </Callout>

      <h2>Blir det elstöd i januari 2027?</h2>
      <p>
        Det är inte klart. Riksdagen har skjutit till två miljarder kronor så att regeringen ska kunna aktivera ett
        fortsatt stöd under första halvåret 2027, men vi har inte hittat något beslut om belopp. Läs mer i{" "}
        <Link href="/guider/elstod-2027">guiden om elstöd 2027</Link>. Hur reglerna fungerar i detalj står i{" "}
        <Link href="/guider/hogkostnadsskydd-el">guiden om högkostnadsskyddet</Link>.
      </p>
      <p>
        Tills dess är det säkraste att använda mindre el. Räkna i{" "}
        <Link href="/kalkylator">besparingskalkylatorn</Link> eller se{" "}
        <Link href="/guider/hogt-elpris-sank-elrakningen">tio sätt att sänka elräkningen</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/">
            Frågor och svar om elstödet (högkostnadsskyddet)
          </a>{" "}
          (läst 30 december 2026)
        </li>
        <li>
          Svensk författningssamling:{" "}
          <a href="https://svenskforfattningssamling.se/sites/default/files/sfs/2026-12/SFS2026-2236.pdf">
            Förordning (2026:2236) om elstöd till konsumenter för oktober–december 2026
          </a>
        </li>
        <li>
          Försäkringskassan:{" "}
          <a href="https://www.forsakringskassan.se/privatperson/utbetalning-av-elstod-2027">Utbetalning av elstöd 2027</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Får elområde 3 elstöd för december 2026?",
            a: "Nej. Enligt regeringen går stödet för december bara till elområde 4. Elområde 3 får stöd för november, 35 öre per kWh.",
          },
          {
            q: "Hur mycket är elstödet för december 2026?",
            a: "39 öre per kWh för 90 procent av förbrukningen i elområde 4. Den som använde 2 000 kWh får cirka 702 kronor.",
          },
          {
            q: "Måste jag ansöka om elstödet för december?",
            a: "Nej. Försäkringskassan får uppgifterna från elnätsföretaget och betalar ut automatiskt under vårvintern 2027.",
          },
        ]}
      />
    </ArticlePage>
  );
}
