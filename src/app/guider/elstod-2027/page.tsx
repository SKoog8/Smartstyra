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
        <strong>Kort svar: något elstöd för 2027 är inte beslutat.</strong> Regeringens högkostnadsskydd gäller bara
        2026. Stöd för oktober, november och eventuellt december 2026 betalas däremot ut under vårvintern 2027. Här är vad
        som gäller, och vad du kan göra medan du väntar.
      </p>

      <h2>Vad är beslutat?</h2>
      <ul>
        <li>
          <strong>Högkostnadsskyddet 2026:</strong> om månadens medelpris i ett elområde överstiger 1,50 kr per kWh får
          hushållen där stöd för den delen av priset, för 90 procent av sin förbrukning.
        </li>
        <li>
          <strong>Aktiverade månader:</strong> oktober i elområde 4, och november i elområde 3 och 4, enligt regeringen.
        </li>
        <li>
          <strong>December 2026:</strong> avgörs när månaden är slut. Överstiger medelpriset 1,50 kr i något elområde
          blir det stöd även för december.
        </li>
        <li>
          <strong>2027:</strong> regeringen skriver att ett högkostnadsskydd är beslutat för 2026 och att det saknas ett
          sådant beslut för 2027. Energimarknadsbyrån skriver att det därför är oklart om det kommer att finnas något
          motsvarande skydd om elpriserna blir höga efter årsskiftet.
        </li>
      </ul>
      <p>
        Hur stödet räknas ut och vad du kan räkna med för din förbrukning går vi igenom i{" "}
        <Link href="/guider/hogkostnadsskydd-el">guiden om högkostnadsskyddet</Link>.
      </p>

      <h2>Hur mycket blev stödet per kWh?</h2>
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
            <tr><td>December 2026</td><td>–</td><td>Avgörs efter månadsskiftet</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Siffrorna kommer från regeringens frågor och svar. För elområde 3 i november har vi räknat stödet från det
        medelpris regeringen anger, cirka 1,85 kr, minus gränsen 1,50 kr.
      </p>
      <Callout title="Räkneexempel: november i elområde 3" tone="butter">
        <p>
          Antag att du använde 2 500 kWh i november. Stödet blir 2 500 × 0,9 × 0,35 kr = cirka 790 kr. Samma förbrukning
          i elområde 4 ger 2 500 × 0,9 × 1,14 kr = cirka 2 565 kr. Förbrukningen är ett antagande – din står på
          elnätsfakturan.
        </p>
      </Callout>

      <h2>När och hur betalas elstödet ut?</h2>
      <p>
        Försäkringskassan betalar ut stödet. Stöd för oktober, november och december 2026 betalas ut samlat under
        vårvintern 2027. Har du anmält kontouppgifter till Försäkringskassan vid tidigare elstöd behöver du inte göra
        något. Annars bör du anmäla dem när Försäkringskassan meddelar att det går – stödet betalas ut ändå, men det tar
        längre tid. Har du flera bostäder, till exempel ett fritidshus, får du stöd för båda om de ligger i ett elområde
        som får stöd.
      </p>

      <h2>Räkna inte med stöd i januari</h2>
      <p>
        Eftersom inget skydd är beslutat för 2027 bör du räkna med att betala hela elpriset i januari och februari om
        priserna fortsätter vara höga. Det som skyddar dig oavsett politiska beslut är att använda mindre el och flytta
        det som går till billiga timmar.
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
          Energimarknadsbyrån:{" "}
          <a href="https://www.energimarknadsbyran.se/nyheter/nyhetsarkiv/2026/hogkostnadsskyddet-for-el-aktiveras-sa-fungerar-det/">
            Högkostnadsskyddet för el aktiveras – så fungerar det
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Blir det elstöd 2027?",
            a: "Inget är beslutat. Regeringens högkostnadsskydd gäller bara 2026, och för 2027 saknas ett sådant beslut.",
          },
          {
            q: "När betalas elstödet för november ut?",
            a: "Stödet för oktober, november och eventuellt december 2026 betalas ut samlat av Försäkringskassan under vårvintern 2027.",
          },
          {
            q: "Får jag elstöd för december?",
            a: "Det avgörs när månaden är slut. Om medelpriset i ditt elområde överstiger 1,50 kr per kWh i december blir det stöd.",
          },
        ]}
      />
    </ArticlePage>
  );
}
