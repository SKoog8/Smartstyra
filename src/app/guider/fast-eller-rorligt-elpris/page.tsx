import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("fast-eller-rorligt-elpris");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Fast elpris betyder att du betalar samma pris per kWh under hela avtalstiden, oftast ett till tre år. Rörligt
          elpris betyder att priset följer elbörsen – antingen som ett snitt per månad (månadspris) eller per kvart
          (kvartspris).
        </strong>{" "}
        När elpriset är högt funderar många på att låsa priset. Det kan vara rätt för dig, men det är också precis när
        fastpriserna är som dyrast. Här är skillnaderna och hur du väljer.
      </p>

      <h2>Tre avtalsformer i korthet</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th />
              <th>Kvartspris</th>
              <th>Månadspris</th>
              <th>Fast pris</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Priset ändras</td>
              <td>Varje kvart, sätts dagen innan</td>
              <td>Varje månad, sätts i efterhand</td>
              <td>Inte under avtalstiden</td>
            </tr>
            <tr>
              <td>Sänka kostnaden genom att flytta förbrukning</td>
              <td>Ja</td>
              <td>Nej</td>
              <td>Nej</td>
            </tr>
            <tr>
              <td>Uppsägningstid</td>
              <td>Oftast 14 dagar till en månad</td>
              <td>Högst tre månader</td>
              <td>Bundet, oftast 1–3 år</td>
            </tr>
            <tr>
              <td>Byta med kort varsel</td>
              <td>Ja</td>
              <td>Ja</td>
              <td>Nej, lösenavgift kan tas ut</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-sm">Källa: Energimarknadsinspektionen, Så kan du påverka din elkostnad (september 2026).</p>

      <h2>Fördelar och nackdelar med fast elpris</h2>
      <p>
        Det fasta priset ger förutsägbarhet. Du vet vad varje kWh kostar, och en kall januari med pristoppar påverkar inte
        priset. Det passar dig som har en tight budget eller inte kan eller vill styra förbrukningen.
      </p>
      <p>
        Nackdelen är att du betalar för tryggheten. Energimarknadsinspektionen skriver att fast pris ofta blir dyrare över
        tid, eftersom elhandlaren måste ta höjd för att inköpen kan bli dyrare än det pris ni har kommit överens om. Och
        tecknar du när priserna är höga låser du in en del av den höga nivån i flera år, även om priset sedan sjunker.
      </p>

      <h2>Fördelar och nackdelar med rörligt elpris</h2>
      <p>
        Med <strong>månadspris</strong> följer du marknaden utan att behöva tänka på när du använder el. Priset är ett
        snitt av alla timmar, viktat efter hur elbolagets kunder använder el. Du kan inte påverka det genom att flytta
        förbrukningen.
      </p>
      <p>
        Med <strong>kvartspris</strong> betalar du det pris som gällde just när du använde elen. Det är det enda avtalet
        där du kan sänka kostnaden genom att ladda elbilen, värma varmvattnet och köra tvätten på billiga timmar. Men
        använder du mycket el på de dyra morgon- och kvällstimmarna kan det bli dyrare än månadspris.{" "}
        <Link href="/guider/kvartspris">Läs mer om kvartspris</Link>.
      </p>

      <h2>Vilket passar en villa?</h2>
      <ul>
        <li>
          <strong>Du har värmepump, elbil eller varmvattenberedare som kan styras:</strong> kvartspris ger dig störst
          möjlighet att påverka. Räkna på din egen förbrukning i{" "}
          <Link href="/lonar-sig-kvartspris">kvartspriskalkylatorn</Link>.
        </li>
        <li>
          <strong>Du vill inte tänka på elen alls:</strong> månadspris följer marknaden utan att du behöver planera.
        </li>
        <li>
          <strong>Du behöver veta exakt vad elen kostar:</strong> fast pris, men jämför priset noga och välj inte längre
          bindningstid än du är bekväm med.
        </li>
      </ul>
      <p>Vill du ha trygghet utan att binda dig länge är ett fastprisavtal på ett år ett mellanting.</p>

      <Callout title="Räkna på skillnaden" tone="butter">
        <p>
          Jämför det fasta priset per kWh med vad du har betalat i snitt med rörligt pris de senaste tolv månaderna – inte
          bara de senaste dyra månaderna. Anta att du använder 20 000 kWh om året och att det fasta priset är 30 öre
          högre per kWh än ditt rörliga snitt. Då kostar tryggheten 20 000 × 0,30 = 6 000 kronor om året. Är det fasta
          priset i stället lägre än ditt snitt blir det tvärtom.
        </p>
      </Callout>

      <h2>Tänk på det här innan du tecknar</h2>
      <ul>
        <li>
          <strong>Jämför hela priset.</strong> Påslag och månadsavgift skiljer mellan elbolagen. Energimarknadsinspektionens
          oberoende jämförelsesajt <a href="https://elpriskollen.se/">Elpriskollen</a> visar avtal från alla elhandlare.
          För kvartspris kan du också använda vår <Link href="/elavtal">jämförelse av elavtal</Link>.
        </li>
        <li>
          <strong>Elnätet påverkas inte.</strong> Avtalet gäller bara elhandeln. Nätavgiften, energiskatten och en
          eventuell effektavgift är desamma oavsett.{" "}
          <Link href="/guider/elrakningen-forklarad">Så är elräkningen uppbyggd</Link>.
        </li>
        <li>
          <strong>Ångerrätt.</strong> Tecknar du via webb, telefon eller hemförsäljning har du 14 dagars ångerrätt som
          privatperson.
        </li>
        <li>
          <strong>När fastprisavtalet tar slut</strong> ska elhandlaren påminna dig tidigast 90 och senast 60 dagar innan.
          Väljer du inget nytt avtal får du det som står i villkoren, som kanske inte passar dig.
        </li>
        <li>
          <strong>Elstödet påverkas inte.</strong> Högkostnadsskyddet räknas på ditt elområdes snittpris, inte på ditt
          avtal. <Link href="/guider/elstod-hogkostnadsskydd">Så fungerar elstödet</Link>.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/om-oss/nyheter/2026/2026-09-18-sa-kan-du-paverka-din-elkostnad">
            Så kan du påverka din elkostnad
          </a>{" "}
          (september 2026)
        </li>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/konsument/aktuellt-for-energikunder/aktuellt-pa-energimarknaderna/2024-02-12-vad-hander-nar-mitt-tidsbestamda-elavtal-loper-ut">
            Vad händer när mitt tidsbestämda elavtal löper ut?
          </a>
        </li>
        <li>
          Energimarknadsinspektionen: <a href="https://elpriskollen.se/">Elpriskollen</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Är det smart att binda elpriset nu?",
            a: "Det beror på dig. Fast pris ger trygghet, men när marknaden är dyr är också fastpriserna höga, och du låser in nivån i flera år. Jämför med vad du har betalat i snitt över ett helt år, och välj hellre kort bindningstid.",
          },
          {
            q: "Kan jag bryta ett fastprisavtal?",
            a: "Ja, men elhandlaren kan ta ut en lösenavgift. Den ska stå i avtalet och får inte vara högre än elhandlarens faktiska förlust. Fråga elhandlaren vad det skulle kosta innan du byter.",
          },
          {
            q: "Vad är skillnaden mellan månadspris och kvartspris?",
            a: "Med månadspris betalar du samma snittpris för all el under månaden. Med kvartspris betalar du elbörsens pris för varje kvart, så du kan sänka kostnaden genom att använda el när den är billig.",
          },
        ]}
      />
    </ArticlePage>
  );
}
