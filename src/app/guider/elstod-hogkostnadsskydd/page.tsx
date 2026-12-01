import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elstod-hogkostnadsskydd");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Högkostnadsskyddet för el är ett statligt elstöd som betalas ut när elpriset i ett elområde i snitt har varit
          högre än 1,50 kronor per kWh under en kalendermånad.
        </strong>{" "}
        I höst har gränsen passerats: i oktober i elområde 4 och i november i både elområde 3 och 4. Stödet betalas ut
        av Försäkringskassan under vårvintern 2027, och du behöver inte ansöka. Här går vi igenom vad som gäller, hur
        mycket du kan få och hur du räknar ut beloppet själv.
      </p>

      <h2>Vilka får elstöd för hösten 2026?</h2>
      <p>
        Stödet gäller alla privatpersoner som har ett avtal med ett elnätsföretag och bor i ett elområde där månadens
        snittpris har gått över 1,50 kronor. Enligt regeringen har det hittills blivit så här:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Månad</th>
              <th>Elområde</th>
              <th>Snittpris</th>
              <th>Stöd per kWh</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Oktober 2026</td>
              <td>SE4</td>
              <td>ca 1,57 kr/kWh</td>
              <td>7 öre</td>
            </tr>
            <tr>
              <td>November 2026</td>
              <td>SE3</td>
              <td>ca 1,85 kr/kWh</td>
              <td>35 öre</td>
            </tr>
            <tr>
              <td>November 2026</td>
              <td>SE4</td>
              <td>ca 2,64 kr/kWh</td>
              <td>1,14 kr</td>
            </tr>
            <tr>
              <td>December 2026</td>
              <td>Alla</td>
              <td>Avgörs när månaden är slut</td>
              <td>Mellanskillnaden över 1,50 kr</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        Källa: regeringens frågor och svar om högkostnadsskyddet, publicerade i november 2026. SE1 och SE2 har inte gått
        över gränsen under oktober eller november.
      </p>
      <p>
        Stödet räknas på förbrukningen i din uttagspunkt och elområdets snittpris – inte på vilket elavtal du har. Du får
        alltså samma stöd per kWh oavsett om du har fast pris, månadspris eller kvartspris. Har du både villa och
        fritidshus i ett elområde med stöd får du stöd för båda.
      </p>

      <h2>Så räknas elstödet ut</h2>
      <p>Enligt regeringens utkast till förordning gäller tre regler:</p>
      <ul>
        <li>Stödet per kWh är skillnaden mellan månadens snittpris i elområdet och 1,50 kronor (för oktober 7 öre).</li>
        <li>Stödet ges för 90 procent av den el du använde under månaden.</li>
        <li>Förbrukning över 5 000 kWh per månad och uttagspunkt ger inget stöd.</li>
      </ul>
      <p>Momsen ingår inte i stödet.</p>
      <Callout title="Räkneexempel: villa i elområde 3 och 4">
        <p>
          Anta att villan använde 2 500 kWh i november. Det ser du på nätbolagets Mina sidor eller på fakturan.
        </p>
        <p>
          <strong>Elområde 3:</strong> 2 500 × 0,9 × 0,35 kr = <strong>cirka 790 kronor</strong>.
          <br />
          <strong>Elområde 4:</strong> 2 500 × 0,9 × 1,14 kr = <strong>cirka 2 565 kronor</strong>, plus stödet för
          oktober. Med 1 800 kWh i oktober blir det 1 800 × 0,9 × 0,07 kr = cirka 113 kronor till.
        </p>
        <p>
          Använder du mer än 5 000 kWh i en månad räknas bara de första 5 000 kWh. Då blir det högsta beloppet för
          november 5 000 × 0,9 × 1,14 = 5 130 kronor i elområde 4.
        </p>
      </Callout>

      <h2>När betalas pengarna ut?</h2>
      <p>
        Försäkringskassan betalar ut stödet för oktober, november och december i en samlad utbetalning under vårvintern
        2027. Har du anmält ditt bankkonto till Försäkringskassan vid något tidigare elstöd behöver du inte göra något.
        Har du inte det bör du anmäla ett konto när Försäkringskassan meddelar att det går. Pengarna betalas ut ändå,
        men det tar längre tid.
      </p>
      <p>
        Var uppmärksam på sms och mejl som säger att du måste ansöka eller logga in via en länk för att få elstödet. Du
        ansöker inte om stödet, och kontouppgifter anmäler du direkt hos Försäkringskassan.
      </p>

      <h2>Blir det elstöd för december och 2027?</h2>
      <p>
        Om snittpriset i december går över 1,50 kronor i något elområde blir det stöd för december också, enligt samma
        regler. Det avgörs när månaden är slut. För 2027 finns enligt regeringen inget beslut om något högkostnadsskydd.
      </p>

      <h2>Stödet täcker bara en liten del – sänk kostnaden också</h2>
      <p>
        Elstödet tar bara bort toppen över 1,50 kronor i snittpris. Påslag, elnät, energiskatt och moms betalar du
        fortfarande fullt ut, och i elområde 3 i november täckte stödet mindre än en femtedel av spotpriset. Det som
        sänker räkningen mest är att använda mindre el och att flytta det som går till billigare timmar:
      </p>
      <ul>
        <li>
          <Link href="/guider/spara-el-i-villan">20 sätt att spara el i villan i vinter</Link>
        </li>
        <li>
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Flytta elförbrukningen till billiga timmar</Link>
        </li>
        <li>
          <Link href="/guider/varfor-ar-elpriset-hogt">Varför elpriset är så högt i vinter</Link>
        </li>
      </ul>
      <p>
        Vill du se vad det kan ge i just ditt hus kan du använda <Link href="/kalkylator">kalkylatorn</Link>.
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
          <a href="https://www.regeringen.se/rattsliga-dokument/departementsserien-och-promemorior/2026/11/elstod-till-konsumenter-for-oktoberdecember-2026/">
            Elstöd till konsumenter för oktober–december 2026
          </a>{" "}
          (promemoria och utkast till förordning, 23 november 2026)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Måste jag ansöka om elstödet?",
            a: "Nej. Försäkringskassan får uppgifterna om din förbrukning från nätbolaget och betalar ut stödet automatiskt. Anmäl gärna ett bankkonto till Försäkringskassan om du inte har gjort det, så går utbetalningen snabbare.",
          },
          {
            q: "Får jag elstöd om jag har fast elpris?",
            a: "Ja. Stödet räknas på hur mycket el du har använt och på snittpriset i ditt elområde, inte på vilket elavtal du har.",
          },
          {
            q: "Hur vet jag vilket elområde jag bor i?",
            a: "Det står ofta på elfakturan, och nätbolaget kan svara. Grovt räknat är SE4 södra Götaland, SE3 Svealand och norra Götaland, och SE1 och SE2 norra Sverige. Läs mer i guiden om elområden.",
          },
        ]}
      />
    </ArticlePage>
  );
}
