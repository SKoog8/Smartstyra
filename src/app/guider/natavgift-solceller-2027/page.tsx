import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("natavgift-solceller-2027");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Nätavgiften för inmatning, eller inmatningstariffen, är det elnätsföretaget tar betalt för att ta emot den el
          dina solceller skickar ut på elnätet.
        </strong>{" "}
        Sedan länge har villaägare med solceller sluppit den avgiften helt, tack vare ett undantag i ellagen. Den 1 januari
        2027 försvinner undantaget. Det betyder inte att alla får en ny avgift på nyår, men det betyder att nätbolaget får
        börja ta betalt. Här går vi igenom vad som ändras, vem som berörs och vad du kan göra.
      </p>

      <h2>Vad ändras 1 januari 2027?</h2>
      <p>
        Den 1 januari 2027 ersätts ellagen av en ny elmarknadslag (SFS 2026:1281). Enligt Energimarknadsinspektionen (Ei)
        förs flera regler om elnätsavgifter inte över till den nya lagen. En av dem är regeln om avgifter för småskalig
        elproduktion. Det är tre bestämmelser som försvinner:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Regel i ellagen</th>
              <th>Vad den säger</th>
              <th>Från 1 januari 2027</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>4 kap. 38 §</td>
              <td>Har du högst 63 A säkring och kan mata in högst 43,5 kW betalar du ingen avgift för inmatningen</td>
              <td>Upphör</td>
            </tr>
            <tr>
              <td>4 kap. 11 §</td>
              <td>Samma villaägare betalar ingen avgift för att ansluta solcellerna</td>
              <td>Upphör</td>
            </tr>
            <tr>
              <td>4 kap. 37 §</td>
              <td>Anläggningar upp till 1 500 kW betalar bara för mätning och rapportering</td>
              <td>Upphör</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        I stället gäller EU:s elmarknadsförordning, som säger att avgifterna ska spegla de faktiska kostnaderna. Ei har
        sedan 2023 bedömt att det svenska undantaget strider mot förordningen. När Ei skrev om lagbytet i november 2026 sa
        myndigheten att nätbolagen får fortsätta räkna som förut i det mesta, utom just för småskalig elproduktion.
      </p>

      <h2>Vem berörs?</h2>
      <p>
        I praktiken nästan alla villaägare med solceller. Det gäller också den som skaffade solcellerna för länge sedan:
        Ei skriver att elmarknadsförordningen gäller för alla nättariffer, oavsett när anläggningen byggdes.
      </p>
      <ul>
        <li>
          <strong>Säljer du överskott</strong> kan nätbolaget ta betalt för inmatningen. Ei nämner kostnader för mätning,
          rapportering, administration och för att föra elen vidare till överliggande nät.
        </li>
        <li>
          <strong>Använder du all el själv</strong> uppstår ingen kostnad för inmatning. Har du ett avtal för inmatning kan
          det ändå finnas en fast avgift, eftersom nätbolaget håller kapacitet åt dig.
        </li>
        <li>
          <strong>Hembatterier och laddboxar</strong> räknas inte som produktionsanläggningar och påverkas inte av
          ändringen.
        </li>
        <li>
          <strong>Ska du skaffa solceller</strong> kan det tillkomma en anslutningsavgift, men bara om nätet behöver
          förstärkas för just din anläggning.
        </li>
      </ul>

      <h2>Hur mycket kan det kosta?</h2>
      <p>
        Det finns ingen gemensam siffra, eftersom varje nätbolag ska räkna fram sina egna kostnader. Ei bedömer att det för
        en vanlig villaanläggning, med samma säkring för inmatning som för uttag, kan handla om några hundralappar om året.
        Ei säger samtidigt att myndigheten inte kan ange någon summa.
      </p>
      <p>
        Dyrare kan det bli om du har en separat produktionssäkring som är större än huvudsäkringen. Då använder du mer
        nätkapacitet för inmatningen än för uttaget, och enligt Ei kommer nätbolag som inte tagit betalt för det att behöva
        göra större påslag.
      </p>
      <Callout title="Så räknar du om en avgift kommer">
        <p>
          En avgift kan vara fast (kronor per år), rörlig (öre per inmatad kWh) eller båda. Ta ditt överskott från förra
          året, som står på elnätsfakturan eller i appen, och räkna så här:
        </p>
        <p>
          <strong>Årskostnad = fast avgift + inmatade kWh × rörlig avgift.</strong> Med ett påhittat exempel på 3 öre per
          kWh och 4 000 kWh överskott blir det 120 kronor per år. Siffran visar bara hur du räknar, ditt nätbolag sätter
          sin egen avgift.
        </p>
      </Callout>

      <h2>Vad tar de stora nätbolagen 2027?</h2>
      <p>
        Vi har läst prislistorna för 2027 hos de tre största nätbolagen. Ingen av dem tar i dag ut någon inmatningsavgift
        av mikroproducenter. Vattenfall och Ellevio betalar i stället en ersättning för nätnytta per inmatad kWh. Detaljerna
        finns i <Link href="/guider/inmatningsavgift-natbolag-2027">inmatningsavgiften hos Vattenfall, Ellevio och E.ON</Link>
        . Ändrar ett nätbolag sina priser ska det meddela det minst 15 dagar innan, till exempel i ett brev, på sin
        webbplats eller i den lokala dagstidningen.
      </p>

      <h2>Blandas ofta ihop med 60-öringen</h2>
      <p>
        Det här är inte samma sak som skattereduktionen på 60 öre per såld kWh. Den försvann redan 1 januari 2026, enligt
        Skatteverket. Ändringen 2027 gäller nätbolagets avgift, inte skatten och inte vad elhandlaren betalar för din el.
        Hur de tre delarna hänger ihop beskriver vi i <Link href="/guider/salja-solel-2027">sälja solel 2027</Link>.
      </p>

      <h2>Vad du kan göra</h2>
      <ol>
        <li>Läs posten från nätbolaget under vintern. En ny avgift måste aviseras innan den börjar gälla.</li>
        <li>Kontrollera vilken säkring din inmatning har, och om du har en separat produktionssäkring.</li>
        <li>
          <Link href="/guider/anvand-solelen-sjalv">Använd mer av solelen själv.</Link> Varje kWh du inte matar in slipper
          en eventuell avgift, och den är värd mer för dig än det du får när du säljer den.
        </li>
      </ol>
      <p>
        Ska något ändras i elanläggningen, till exempel säkringen eller ett batteri som kopplas in, ska det göras av ett
        registrerat elinstallationsföretag.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/om-oss/nyheter/2026/2026-11-06-vissa-regler-om-elnatsavgifter-upphor-att-galla-den-1-januari-2027">
            Vissa regler om elnätsavgifter upphör att gälla den 1 januari 2027
          </a>
          ,{" "}
          <a href="https://ei.se/bransch/tariffer-nattariffer/fragor-och-svar-om-slopad-reduktion-av-natavgifter-for-smaskaliga-produktionsanlaggningar">
            Frågor och svar om slopad reduktion av nätavgifter
          </a>{" "}
          och{" "}
          <a href="https://ei.se/konsument/el/mikroproduktion-av-el/fragor-och-svar----natavgift-solcellsanlaggning">
            Frågor och svar – nätavgift solcellsanläggning
          </a>
        </li>
        <li>
          Riksdagen:{" "}
          <a href="https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/elmarknadslag-20261281_sfs-2026-1281/">
            Elmarknadslag (2026:1281)
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html">
            Mikroproduktion av förnybar el – privatbostad
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Måste jag betala för att sälja solel från 2027?",
            a: "Inte automatiskt. Från 1 januari 2027 får nätbolaget ta ut en avgift för inmatningen, men det är upp till varje bolag att räkna fram och meddela den. Vattenfall, Ellevio och E.ON tar ingen sådan avgift i sina prislistor för 2027.",
          },
          {
            q: "Gäller det även solceller som jag redan har?",
            a: "Ja. Enligt Ei gäller elmarknadsförordningen för alla nättariffer, oavsett när anläggningen installerades.",
          },
          {
            q: "Hur mycket blir inmatningsavgiften?",
            a: "Det varierar mellan nätbolagen. Ei bedömer att det för en vanlig villaanläggning med samma säkring för inmatning och uttag kan handla om några hundralappar om året, men kan inte ange någon exakt summa.",
          },
        ]}
      />
    </ArticlePage>
  );
}
