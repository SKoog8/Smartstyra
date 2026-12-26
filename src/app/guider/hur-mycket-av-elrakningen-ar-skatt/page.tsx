import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("hur-mycket-av-elrakningen-ar-skatt");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>På elräkningen betalar du två skatter: energiskatt på varje kilowattimme och 25 procent moms på hela
        summan.</strong> Hur stor del av räkningen som går till skatt beror på elpriset. När elen är billig är skatten en
        stor del av räkningen. När elen är dyr blir andelen mindre – men kronorna i moms blir fler.
      </p>

      <h2>Två skatter på elen</h2>
      <ul>
        <li>
          <strong>Energiskatt:</strong> 36,0 öre per kWh utan moms 2026 och 36,2 öre från 1 januari
          2027. Regeringen föreslår 36,0 öre igen från 1 februari 2027. Den är lika stor oavsett
          elpris.{" "}
          <Link href="/guider/elskatt-2026-2027">Elskatten år för år</Link>.
        </li>
        <li>
          <strong>Moms:</strong> 25 procent på allt – elpriset, elhandlarens påslag, nätavgifterna och energiskatten.
          Regeringen skriver att momsen beräknas på den totala kostnaden för el, inklusive nätkostnader.
        </li>
      </ul>

      <h2>Så stor del är skatt vid olika elpris</h2>
      <p>
        I tabellen har vi räknat på en kilowattimme med olika spotpris. Elhandlarens påslag och nätets
        överföringsavgift har vi satt till 5 respektive 30 öre per kWh – det är antaganden, dina kan vara andra. Fasta
        avgifter (abonnemang) är inte med.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Spotpris</th>
              <th>Totalt per kWh med moms</th>
              <th>Varav energiskatt + moms</th>
              <th>Andel skatt</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>0,50 kr</td><td>1,51 kr</td><td>0,66 kr</td><td>44 %</td></tr>
            <tr><td>1,00 kr</td><td>2,14 kr</td><td>0,79 kr</td><td>37 %</td></tr>
            <tr><td>1,50 kr</td><td>2,76 kr</td><td>0,91 kr</td><td>33 %</td></tr>
            <tr><td>2,50 kr</td><td>4,01 kr</td><td>1,16 kr</td><td>29 %</td></tr>
          </tbody>
        </table>
      </div>
      <Callout title="Så räknade vi" tone="butter">
        <p>
          Exempel vid spotpris 1,50 kr: 1,50 + 0,05 påslag + 0,30 överföring + 0,36 energiskatt = 2,21 kr utan moms.
          Momsen är 25 procent av det, 0,55 kr. Totalt 2,76 kr, varav energiskatt och moms 0,36 + 0,55 = 0,91 kr, alltså
          ungefär en tredjedel. Påslag och överföringsavgift är antaganden – byt mot dina egna från fakturorna.
        </p>
      </Callout>
      <p>
        Lägger du till fasta avgifter, som elnätsabonnemanget, blir momsen i kronor lite större, eftersom moms tas ut på
        dem också.
      </p>

      <h2>Vad betyder det för dig?</h2>
      <ul>
        <li>
          <strong>Varje sparad kilowattimme sparar skatt.</strong> Använder du en kilowattimme mindre slipper du både
          energiskatten och momsen på den – i exemplet ovan 91 öre av 2,76 kr.
        </li>
        <li>
          <strong>Att flytta förbrukningen sparar bara på elpriset.</strong> Energiskatten är densamma natt som dag. Men
          momsen följer priset, så en billigare timme ger också lite mindre moms.{" "}
          <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Så flyttar du förbrukningen</Link>.
        </li>
        <li>
          <strong>Elstödet räknas utan moms.</strong> Högkostnadsskyddet ersätter delen av spotpriset över 1,50 kr, men
          moms ingår inte i ersättningen.{" "}
          <Link href="/guider/hogkostnadsskydd-el">Läs om högkostnadsskyddet</Link>.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael">Skatt på el</a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/">
            Frågor och svar om högkostnadsskyddet för el
          </a>{" "}
          (om moms på elkostnaden)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket av elräkningen är skatt?",
            a: "Det beror på elpriset. I vårt räkneexempel är energiskatt och moms drygt 40 procent av kostnaden per kWh vid ett spotpris på 0,50 kr och ungefär en tredjedel vid 1,50 kr.",
          },
          {
            q: "Är det moms på energiskatten?",
            a: "Ja. Moms på 25 procent tas ut på hela elkostnaden, inklusive energiskatt och nätavgifter.",
          },
          {
            q: "Hur betalar jag mindre skatt på el?",
            a: "Genom att använda mindre el. Energiskatten är lika stor för varje kilowattimme, oavsett när du använder den.",
          },
        ]}
      />
    </ArticlePage>
  );
}
