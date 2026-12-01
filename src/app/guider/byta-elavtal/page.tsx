import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("byta-elavtal");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att byta elavtal betyder att du byter elhandlare eller avtalsform för den el du köper – elnätet och nätbolaget
          behåller du alltid.
        </strong>{" "}
        Det är gratis, tar några minuter och sköts nästan helt av den nya elhandlaren. När elpriset är högt kan rätt avtal
        och ett lägre påslag göra hundratals kronor i skillnad per månad. Så här gör du, och det här ska du se upp med.
      </p>

      <h2>Byta elavtal steg för steg</h2>
      <ol>
        <li>
          <strong>Ta fram din senaste elfaktura.</strong> Där står din förbrukning, ditt elområde, ditt anläggnings-id och
          vilket avtal du har nu.
        </li>
        <li>
          <strong>Kontrollera bindnings- och uppsägningstid.</strong> Har du ett fastprisavtal som inte har gått ut kan
          det kosta att bryta det (se nedan). Rörliga avtal har oftast 14 dagar till tre månaders uppsägningstid.
        </li>
        <li>
          <strong>Bestäm avtalsform.</strong> Fast pris, månadspris eller kvartspris?{" "}
          <Link href="/guider/fast-eller-rorligt-elpris">Så väljer du mellan fast och rörligt</Link>.
        </li>
        <li>
          <strong>Jämför elbolagen.</strong> Titta på påslag per kWh, månadsavgift och vad appen kan göra.
          Energimarknadsinspektionens <a href="https://elpriskollen.se/">Elpriskollen</a> är oberoende och visar alla
          elhandlare. För kvartspris finns vår <Link href="/elavtal">jämförelse av elavtal</Link>.
        </li>
        <li>
          <strong>Teckna det nya avtalet.</strong> Den nya elhandlaren anmäler bytet till nätbolaget och säger normalt
          upp det gamla avtalet åt dig. Kontrollera i avtalsbekräftelsen vilket datum det nya avtalet börjar gälla.
        </li>
        <li>
          <strong>Kolla första fakturan.</strong> Se att priset, påslaget och startdatumet stämmer, och att den gamla
          elhandlaren skickar en slutfaktura.
        </li>
      </ol>

      <h2>Vad kostar det att byta?</h2>
      <p>
        Själva bytet är gratis. Det enda som kan kosta är att bryta ett tidsbestämt avtal i förtid, oftast ett
        fastprisavtal. Då kan elhandlaren ta ut en <strong>lösenavgift</strong>, ibland kallad brytavgift. Den ska framgå
        av avtalet och får inte vara högre än elhandlarens faktiska förlust. Rörliga avtal utan bindningstid kan du säga
        upp utan avgift, med den uppsägningstid som står i villkoren.
      </p>
      <Callout title="Lönar det sig att bryta ett fastprisavtal?" tone="butter">
        <p>
          Om ditt fasta pris är lägre än dagens marknadspris lönar det sig sällan att bryta – du har ett bra avtal. Är det
          tvärtom, och lösenavgiften är låg, kan det löna sig. Räkna så här: (ditt fasta pris – nytt pris) × din
          förbrukning för resten av avtalstiden, minus lösenavgiften. Fråga elhandlaren om exakt avgift innan du
          bestämmer dig.
        </p>
      </Callout>

      <h2>Hur lång tid tar det?</h2>
      <p>
        Själva tekniska bytet hos nätbolaget går snabbt, men räkna med att det kan dröja några veckor innan det nya
        avtalet börjar gälla, beroende på uppsägningstiden i ditt gamla avtal och när den nya elhandlaren anmäler bytet.
        Du har el hela tiden – det är bara fakturan som byter avsändare.
      </p>

      <h2>Ångerrätt och telefonförsäljning</h2>
      <p>
        Tecknar du ett elavtal som privatperson via webben, telefon eller hemförsäljning har du 14 dagars ångerrätt. Vid
        telefonförsäljning ska elhandlaren också bekräfta erbjudandet skriftligt innan avtalet blir bindande för dig. Säg
        aldrig ja i telefon till något du inte har sett i skrift. Har du fått ett avtal du inte bett om kan du vända dig
        till{" "}
        <a href="https://www.energimarknadsbyran.se/">Konsumenternas energimarknadsbyrå</a>, som ger gratis råd.
      </p>

      <h2>Vad ska du jämföra?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Vad</th>
              <th>Varför det spelar roll</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Påslag (öre/kWh)</td>
              <td>Läggs på varje kWh. 5 öre på 20 000 kWh är 1 000 kronor om året, plus moms</td>
            </tr>
            <tr>
              <td>Månadsavgift</td>
              <td>Fast kostnad oavsett förbrukning. Skiljer mycket mellan elbolagen</td>
            </tr>
            <tr>
              <td>Avtalsform</td>
              <td>Bara kvartspris låter dig sänka kostnaden genom att flytta förbrukning</td>
            </tr>
            <tr>
              <td>Bindningstid</td>
              <td>Kort bindning gör att du kan byta igen om marknaden ändras</td>
            </tr>
            <tr>
              <td>App och styrning</td>
              <td>Vissa elbolag kan styra elbil, värmepump och batteri efter priset</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Se upp med rabatter som bara gäller de första månaderna. Räkna på vad avtalet kostar efter kampanjen. Elnätet,
        energiskatten och nätbolagets avgifter är desamma oavsett vilken elhandlare du väljer.{" "}
        <Link href="/guider/elrakningen-forklarad">Så är elräkningen uppbyggd</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/om-oss/nyheter/2026/2026-09-18-sa-kan-du-paverka-din-elkostnad">
            Så kan du påverka din elkostnad
          </a>{" "}
          (uppsägningstider och ångerrätt)
        </li>
        <li>
          Energimarknadsinspektionen: <a href="https://elpriskollen.se/">Elpriskollen</a>
        </li>
        <li>
          Konsumenternas energimarknadsbyrå:{" "}
          <a href="https://www.energimarknadsbyran.se/">Råd om elavtal och byte av elhandlare</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kan jag byta elnätsbolag?",
            a: "Nej. Nätbolaget äger ledningarna där du bor, och det kan du inte välja. Det är bara elhandlaren och elavtalet du kan byta.",
          },
          {
            q: "Blir det strömavbrott när jag byter?",
            a: "Nej. Elen kommer genom samma ledningar som förut. Det enda som ändras är vem som skickar fakturan för elhandeln.",
          },
          {
            q: "Behöver jag säga upp mitt gamla avtal själv?",
            a: "Oftast inte. Den nya elhandlaren säger normalt upp det gamla avtalet åt dig när du tecknar. Kontrollera det i avtalsbekräftelsen, och håll koll på uppsägningstiden.",
          },
        ]}
      />
    </ArticlePage>
  );
}
