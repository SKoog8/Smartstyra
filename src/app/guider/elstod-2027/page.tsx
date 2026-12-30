import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elstod-2027");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Elstödet för oktober, november och december 2026 betalas ut under vårvintern 2027.</strong>{" "}
        Något exakt datum är inte bestämt, enligt Försäkringskassan. Du behöver inte ansöka. I elområde 3 är stödet 35 öre
        per kWh för november, och i elområde 4 är det 7 öre för oktober, 1,14 kr för november och 39 öre för december.
      </p>
      <p>
        För elpriserna under själva 2027 har riksdagen avsatt två miljarder kronor, så att regeringen ska kunna aktivera ett
        fortsatt elstöd under första halvåret. Hur det stödet ska se ut är inte klart.
      </p>

      <h2>Vad är beslutat?</h2>
      <ul>
        <li>
          <strong>Högkostnadsskyddet 2026:</strong> om månadens medelpris i ett elområde överstiger 1,50 kr per kWh får
          hushållen där stöd för den delen av priset, för 90 procent av sin förbrukning.
        </li>
        <li>
          <strong>Aktiverade månader:</strong> oktober i elområde 4, november i elområde 3 och 4, och december i elområde 4, enligt regeringen.
        </li>
        <li>
          <strong>December 2026:</strong> medelpriset i elområde 4 blev cirka 1,89 kr per kWh, så stödet är 39 öre. Läs mer
          om <Link href="/guider/elstod-december-2026">elstödet för december</Link>.
        </li>
        <li>
          <strong>Tak:</strong> förbrukning över 5 000 kWh per månad i samma uttagspunkt ger inget stöd, enligt
          förordningen.
        </li>
        <li>
          <strong>Januari–juni 2027:</strong> riksdagen beslutade den 16 december 2026 att skjuta till två miljarder
          kronor. Syftet är att regeringen ska kunna aktivera ett fortsatt elstöd under första halvåret. Vi har inte hittat
          något beslut om prisgräns, belopp eller utbetalning.
        </li>
      </ul>
      <p>
        Hur stödet räknas ut och vad du kan räkna med för din förbrukning går vi igenom i{" "}
        <Link href="/guider/hogkostnadsskydd-el">guiden om högkostnadsskyddet</Link>.
      </p>

      <h2>Hur mycket elstöd får du i elområde 3 och 4?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Månad</th>
              <th>Elområde</th>
              <th>Stöd per kWh (för 90 % av förbrukningen)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Oktober 2026</td><td>SE4</td><td>7 öre</td></tr>
            <tr><td>November 2026</td><td>SE3</td><td>35 öre</td></tr>
            <tr><td>November 2026</td><td>SE4</td><td>1,14 kr</td></tr>
            <tr><td>December 2026</td><td>SE4</td><td>39 öre</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Siffrorna kommer från regeringens frågor och svar. Elområde 1 och 2 får inget stöd för någon av månaderna, och elområde 3 bara för november.
      </p>
      <Callout title="Räkneexempel: november i elområde 3" tone="butter">
        <p>
          Antag att du använde 2 500 kWh i november. Stödet blir 2 500 × 0,9 × 0,35 kr = cirka 790 kr. Samma förbrukning
          i elområde 4 ger 2 500 × 0,9 × 1,14 kr = cirka 2 565 kr. Förbrukningen är ett antagande – din står på
          elnätsfakturan.
        </p>
      </Callout>

      <h2>När betalas elstödet ut 2027?</h2>
      <p>
        Försäkringskassan betalar ut stödet för oktober, november och december 2026 samlat under vårvintern
        2027. Exakt dag är inte bestämd. Du får ett beslutsbrev med posten eller i din digitala brevlåda, och brevet kan
        komma före pengarna.
      </p>

      <h2>Vad behöver du göra?</h2>
      <p>
        Du behöver inte ansöka. Försäkringskassan får uppgifter om din förbrukning från elnätsföretaget. Pengarna sätts in
        på det konto du har anmält till <a href="https://www.swedbank.se/privat/betala-och-overfora/konton/anmal-konto-till-swedbanks-kontoregister.html">Swedbanks
        kontoregister</a>, även om du har en annan bank. Har du inte anmält något konto, eller vill byta, är det där du gör
        det. Finns inget konto där letar Försäkringskassan efter ett konto hos sig själva eller Pensionsmyndigheten. Annars
        får du en utbetalningsavi.
      </p>
      <p>
        Har du flera bostäder, till exempel ett fritidshus, får du stöd för båda om de ligger i ett elområde som får stöd.
      </p>
      <Callout title="Se upp för bedragare" tone="clay">
        <p>
          Försäkringskassan varnar för falska mejl, sms och samtal. Klicka aldrig på en länk som ber dig fylla i
          bankuppgifter. Skriv själv in adressen till Försäkringskassan eller Swedbank.
        </p>
      </Callout>

      <h2>Räkna inte med stöd i januari än</h2>
      <p>
        Det finns pengar avsatta för första halvåret 2027, men inget beslut som talar om vad du får. Räkna därför med att
        betala hela elpriset tills regeringen har gett besked. Det som skyddar dig oavsett politiska beslut är att använda
        mindre el och flytta det som går till billiga timmar.
      </p>
      <ul>
        <li>
          <Link href="/guider/hogt-elpris-sank-elrakningen">10 sätt att sänka elräkningen när elpriset är högt</Link>
        </li>
        <li>
          <Link href="/guider/fast-eller-rorligt-elpris">Fast eller rörligt elpris i vinter?</Link>
        </li>
        <li>
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Flytta förbrukningen till billiga timmar</Link>
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/">
            Frågor och svar om högkostnadsskyddet för el
          </a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/pressmeddelanden/2026/12/regeringen-har-beslutat-om-utbetalningarna-av-elstodet/">
            Regeringen har beslutat om utbetalningarna av elstödet
          </a>{" "}
          (17 december 2026)
        </li>
        <li>
          Svensk författningssamling:{" "}
          <a href="https://svenskforfattningssamling.se/sites/default/files/sfs/2026-12/SFS2026-2236.pdf">
            Förordning (2026:2236) om elstöd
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
            q: "När betalas elstödet ut 2027?",
            a: "Under vårvintern 2027, enligt Försäkringskassan. Någon exakt dag är inte bestämd. Stödet för oktober, november och december 2026 betalas ut samlat.",
          },
          {
            q: "Blir det elstöd för 2027?",
            a: "Riksdagen har avsatt två miljarder kronor så att regeringen ska kunna aktivera ett fortsatt elstöd under första halvåret 2027. Hur stort det blir och vad som krävs är inte klart.",
          },
          {
            q: "Får man elstöd om man har fast pris?",
            a: "Ja. Alla hushåll med avtal hos ett elnätsföretag omfattas, och stödet räknas på medelpriset i elområdet, inte på ditt eget elavtal.",
          },
          {
            q: "Får jag elstöd för december?",
            a: "Ja, om du bor i elområde 4. Där är stödet 39 öre per kWh för 90 procent av förbrukningen. Elområde 1, 2 och 3 får inget stöd för december.",
          },
        ]}
      />
    </ArticlePage>
  );
}
