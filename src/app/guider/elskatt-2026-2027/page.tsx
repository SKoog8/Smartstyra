import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elskatt-2026-2027");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Elskatten – egentligen energiskatt på el – är 36,0 öre per kilowattimme 2026 och blir 36,2 öre per
        kilowattimme den 1 januari 2027. Regeringen föreslår att den sänks tillbaka till 36,0 öre den 1 februari.</strong> Beloppen är utan moms. Med 25 procent moms blir det 45,0 respektive 45,25 öre. Den 26 december 2026 hade
        riksdagen inte beslutat om förslaget. Skatten tas ut på varje kilowattimme du använder, oavsett vad elen kostar.
      </p>

      <h2>Elskatten år för år</h2>
      <p>Så här har energiskatten på el förändrats enligt Skatteverket, och vad som är beslutat för 2027:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>År</th>
              <th>Öre/kWh utan moms</th>
              <th>Öre/kWh med moms</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>2020</td><td>35,3</td><td>44,1</td></tr>
            <tr><td>2021</td><td>35,6</td><td>44,5</td></tr>
            <tr><td>2022</td><td>36,0</td><td>45,0</td></tr>
            <tr><td>2023</td><td>39,2</td><td>49,0</td></tr>
            <tr><td>2024</td><td>42,8</td><td>53,5</td></tr>
            <tr><td>2025</td><td>43,9</td><td>54,9</td></tr>
            <tr><td>2026</td><td>36,0</td><td>45,0</td></tr>
            <tr><td>2027 (från 1 januari)</td><td>36,2</td><td>45,25</td></tr>
            <tr><td>2027 (från 1 februari, förslag)</td><td>36,0</td><td>45,0</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Beloppen med moms är uträknade av oss (skatten × 1,25). Den 1 januari 2026 sänktes skatten från 43,9 till 36,0
        öre, en sänkning med 7,9 öre per kWh utan moms – knappt 10 öre med moms.
      </p>

      <h2>Höjs elskatten 2027?</h2>
      <p>
        Energiskatten räknas om varje år efter inflationen. Regeringen har genom en förordning från november 2026
        fastställt det omräknade beloppet för 2027 till 36,2 öre per kWh. Det är det som gäller från den 1 januari.
      </p>
      <p>
        Den 21 december 2026 lämnade regeringen en extra ändringsbudget till riksdagen, där skatten sänks till 36,0 öre från
        den 1 februari 2027. Säger riksdagen ja gäller det högre beloppet alltså bara i januari. Vi uppdaterar guiden när
        beslutet finns.
      </p>

      <h2>Vad betyder det för dig?</h2>
      <p>
        Skillnaden mellan 36,0 och 36,2 öre är 0,25 öre per kWh med moms. För en villa med elvärme som använder 20 000 kWh
        om året blir det 50 kronor mer om det högre beloppet gäller hela 2027. Går förslaget igenom blir det bara några
        kronor: använder huset 2 500 kWh i januari kostar höjningen drygt 6 kronor. Det märks knappt jämfört med hur elpriset svänger.
      </p>
      <Callout title="Räkneexempel: elskatten för en villa" tone="butter">
        <p>
          Antag att huset använder 20 000 kWh om året. Med 36,2 öre hela året blir energiskatten 20 000 × 0,362 kr = 7 240 kr utan
          moms, eller 9 050 kr med moms. Med 36,0 öre blir den 9 000 kr med moms. Med 2025 års skatt hade samma förbrukning kostat 20 000 × 0,439 × 1,25 = 10 975 kr.
          Förbrukningen är ett antagande – byt mot din egen från elnätsfakturan.
        </p>
      </Callout>

      <h2>Var syns skatten på fakturan?</h2>
      <p>
        Energiskatten tas oftast ut av elnätsföretaget och står på elnätsfakturan, inte på fakturan från elhandlaren. Har
        du samlad faktura står den bland nätavgifterna. Moms läggs sedan på allt, även på skatten.{" "}
        <Link href="/guider/hur-mycket-av-elrakningen-ar-skatt">Så stor del av elräkningen är skatt</Link> och{" "}
        <Link href="/guider/varfor-ar-elrakningen-sa-hog">så läser du elräkningen</Link>.
      </p>
      <p>
        Bor du i vissa kommuner i norra Sverige är skatten 9,6 öre lägre per kWh.{" "}
        <Link href="/guider/sankt-elskatt-norra-sverige">Här är kommunerna som får avdraget</Link>.
      </p>

      <h2>Sänk skatten genom att använda mindre el</h2>
      <p>
        Skatten är densamma för varje kilowattimme, så det enda sättet att betala mindre skatt är att använda mindre el.
        Att flytta förbrukningen till billiga timmar sänker elpriset men inte skatten. Börja med det som drar mest:{" "}
        <Link href="/guider/hogt-elpris-sank-elrakningen">10 sätt att sänka elräkningen</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/foretag/skatterochavdrag/punktskatter/energiskatter/skattpael">Skatt på el</a>
        </li>
        <li>
          Svensk författningssamling:{" "}
          <a href="https://svenskforfattningssamling.se/sites/default/files/sfs/2026-11/SFS2026-1859.pdf">
            SFS 2026:1859 – energiskatt på elektrisk kraft för år 2027
          </a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/pressmeddelanden/2026/12/regeringen-foreslar-aterstalld-elskatt-fran-och-med-februari-2027/">
            Regeringen föreslår återställd elskatt från och med februari 2027
          </a>{" "}
          (21 december 2026)
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/rattsliga-dokument/proposition/2026/12/prop.-20262734">
            Prop. 2026/27:34 – återställd energiskatt på elektrisk kraft för 2027
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket är elskatten 2027?",
            a: "36,2 öre per kWh utan moms från den 1 januari, eller 45,25 öre med moms. Regeringen har föreslagit att den sänks till 36,0 öre, 45 öre med moms, från den 1 februari 2027.",
          },
          {
            q: "Hur mycket är elskatten 2026?",
            a: "36,0 öre per kWh utan moms, eller 45 öre med moms. Den sänktes från 43,9 öre den 1 januari 2026.",
          },
          {
            q: "Betalar man moms på elskatten?",
            a: "Ja. Momsen, 25 procent, räknas på hela elkostnaden inklusive energiskatt och nätavgifter.",
          },
        ]}
      />
    </ArticlePage>
  );
}
