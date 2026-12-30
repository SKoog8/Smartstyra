import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("hogkostnadsskydd-el");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Högkostnadsskyddet för el är ett statligt elstöd som betalas ut när månadens genomsnittliga elpris i
        ett elområde blir högre än 1,50 kronor per kilowattimme.</strong> Det gäller oktober–december 2026, och du
        behöver inte söka. Så här fungerar det, vilka månader som är aktiverade och hur du räknar ut ungefär vad du
        får.
      </p>

      <h2>Vem får stödet?</h2>
      <p>
        Enligt regeringen omfattas alla hushåll i Sverige som har ett avtal med ett elnätsföretag. Det spelar ingen
        roll vilket elavtal du har – fast pris, månadspris eller kvartspris. Det som avgör är vilket elområde bostaden
        ligger i och vad medelpriset blev där under månaden. Har du flera bostäder, till exempel ett fritidshus, kan du
        få stöd för var och en om de ligger i ett elområde där stöd betalas ut.
      </p>

      <h2>Vilka månader är aktiverade?</h2>
      <p>Så här såg det ut enligt regeringens frågor och svar i slutet av december 2026:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Månad</th>
              <th>Elområde</th>
              <th>Medelpris enligt regeringen</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Oktober 2026</td>
              <td>SE4</td>
              <td>cirka 1,57 kr/kWh</td>
              <td>Aktiverat</td>
            </tr>
            <tr>
              <td>November 2026</td>
              <td>SE3</td>
              <td>cirka 1,85 kr/kWh</td>
              <td>Aktiverat</td>
            </tr>
            <tr>
              <td>November 2026</td>
              <td>SE4</td>
              <td>cirka 2,64 kr/kWh</td>
              <td>Aktiverat</td>
            </tr>
            <tr>
              <td>December 2026</td>
              <td>SE4</td>
              <td>cirka 1,89 kr/kWh</td>
              <td>Aktiverat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Elområde 1 och 2 får alltså inget stöd för någon av månaderna, och elområde 3 bara för november. Vad stödet blir i
        kronor för december ser du i{" "}
        <Link href="/guider/elstod-december-2026">guiden om elstödet för december 2026</Link>. Följ priset framåt på{" "}
        <Link href="/elpris">elprissidan</Link>.
      </p>

      <h2>Hur räknas stödet ut?</h2>
      <p>Regeringen beskriver det så här:</p>
      <ul>
        <li>Stöd ges för den del av elpriset som överstiger 1,50 kronor per kWh.</li>
        <li>Stöd ges för 90 procent av de kilowattimmar du har använt.</li>
        <li>Stödet räknas utan moms.</li>
        <li>Förbrukning över 5 000 kWh per månad i samma uttagspunkt ger inget stöd.</li>
      </ul>
      <p>
        Det är alltså månadens <strong>medelpris i elområdet</strong> som räknas, inte vad just du har betalat. Har du
        flyttat förbrukningen till billiga timmar får du samma stöd per kilowattimme som grannen, men en lägre
        elräkning.
      </p>
      <Callout title="Räkneexempel: villa i elområde 3, november" tone="butter">
        <p>
          Antag att huset använde 2 000 kWh i november. Medelpriset var cirka 1,85 kr/kWh, alltså 0,35 kr över
          gränsen. 90 procent av 2 000 kWh är 1 800 kWh. Stödet blir ungefär 1 800 × 0,35 = 630 kr.
        </p>
        <p>
          Det är ett exempel på hur man räknar, inte ett besked. Försäkringskassan räknar ut beloppet efter
          uppgifter från ditt elnätsföretag.
        </p>
      </Callout>

      <h2>När och hur betalas det ut?</h2>
      <p>
        Försäkringskassan betalar ut stödet. Regeringen planerar en samlad utbetalning för oktober, november och
        december 2026 under vårvintern 2027. Någon exakt dag är inte bestämd. Du behöver inte ansöka.
        Pengarna sätts in på det konto du har anmält till{" "}
        <a href="https://www.swedbank.se/privat/betala-och-overfora/konton/anmal-konto-till-swedbanks-kontoregister.html">Swedbanks kontoregister</a>, även om du har en annan bank. Har du inget konto anmält
        där går det snabbast om du gör det nu.
      </p>
      <Callout title="Se upp för bedragare" tone="clay">
        <p>
          Stödet söks inte och du behöver aldrig lämna kortuppgifter eller logga in via en länk i ett sms eller mejl.
          Gå alltid direkt till Försäkringskassans webbplats.
        </p>
      </Callout>

      <h2>Gäller det 2027 också?</h2>
      <p>
        Det finns pengar, men inga färdiga regler. Riksdagen beslutade den 16 december 2026 att skjuta till två miljarder
        kronor, så att regeringen ska kunna aktivera ett fortsatt elstöd under första halvåret 2027. Vi har inte hittat
        något beslut om prisgräns eller belopp. Räkna alltså inte med en viss summa för januari och framåt än. Läs mer i{" "}
        <Link href="/guider/elstod-2027">guiden om elstöd 2027</Link>.
      </p>

      <h2>Stödet är bra – men det du gör själv ger mer</h2>
      <p>
        Stödet täcker bara en del av priset över 1,50 kr, och elnät, energiskatt och påslag tillkommer ändå. Det som
        verkligen sänker elräkningen är att använda mindre under de dyra timmarna. Börja med{" "}
        <Link href="/guider/hogt-elpris-sank-elrakningen">tio sätt att sänka elräkningen när elpriset är högt</Link>{" "}
        och <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">flytta det som kan vänta</Link>.
      </p>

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
          <a href="https://www.regeringen.se/pressmeddelanden/2026/10/hogkostnadsskyddet-aktiveras-for-elomrade-4/">
            Högkostnadsskyddet aktiveras för elområde 4
          </a>{" "}
          (30 oktober 2026)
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
            q: "Måste jag ansöka om elstödet?",
            a: "Nej. Försäkringskassan betalar ut stödet automatiskt. Pengarna sätts in på kontot du har anmält till Swedbanks kontoregister. Har du inget anmält konto går det snabbast om du anmäler ett där.",
          },
          {
            q: "Får jag stöd om jag har fast elpris?",
            a: "Ja. Enligt regeringen omfattas alla hushåll med ett elnätsavtal, och stödet räknas på medelpriset i elområdet, inte på ditt eget avtal.",
          },
          {
            q: "När betalas stödet för november ut?",
            a: "Regeringen planerar en samlad utbetalning för oktober–december 2026 under vårvintern 2027.",
          },
        ]}
      />
    </ArticlePage>
  );
}
