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
        kilowattimme 2027.</strong> Båda beloppen är utan moms. Med 25 procent moms blir det 45,0 öre 2026 och 45,25 öre
        2027. Skatten tas ut på varje kilowattimme du använder, oavsett vad elen kostar.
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
            <tr><td>2027</td><td>36,2</td><td>45,25</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Beloppen med moms är uträknade av oss (skatten × 1,25). Den 1 januari 2026 sänktes skatten från 43,9 till 36,0
        öre, en sänkning med 7,9 öre per kWh utan moms – knappt 10 öre med moms.
      </p>

      <h2>Varför höjs elskatten 2027?</h2>
      <p>
        Energiskatten räknas om varje år efter inflationen. Regeringen har genom en förordning från november 2026
        fastställt det omräknade beloppet för 2027 till 36,2 öre per kWh. En promemoria från Finansdepartementet i mars
        2026 föreslog att indexeringen skulle slopas och skatten låsas på 36,0 öre 2027. Den sänkningen är inte det som
        gäller i dag – förordningen säger 36,2 öre. Ändras det dyker det upp hos Skatteverket.
      </p>

      <h2>Vad betyder det för dig?</h2>
      <p>
        Skillnaden mellan 2026 och 2027 är 0,2 öre utan moms, 0,25 öre med moms. För en villa med elvärme som använder
        20 000 kWh om året blir det 50 kronor mer under 2027. Det märks knappt jämfört med hur elpriset svänger.
      </p>
      <Callout title="Räkneexempel: elskatten för en villa" tone="butter">
        <p>
          Antag att huset använder 20 000 kWh om året. 2027 blir energiskatten 20 000 × 0,362 kr = 7 240 kr utan moms,
          eller 9 050 kr med moms. Med 2025 års skatt hade samma förbrukning kostat 20 000 × 0,439 × 1,25 = 10 975 kr.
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
          <a href="https://www.regeringen.se/rattsliga-dokument/departementsserien-och-promemorior/2026/03/slopad-indexering-av-energiskatten-pa-el/">
            Slopad indexering av energiskatten på el (promemoria)
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket är elskatten 2027?",
            a: "36,2 öre per kWh utan moms, eller 45,25 öre med moms, enligt förordningen SFS 2026:1859.",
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
