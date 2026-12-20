import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("inmatningsavgift-natbolag-2027");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Inmatningsavgiften är den avgift ditt elnätsföretag kan ta ut för att ta emot el som dina solceller matar ut på
          elnätet.
        </strong>{" "}
        Från 1 januari 2027 gäller inte längre undantaget i ellagen som har gjort inmatningen gratis för villaägare, som vi
        förklarar i <Link href="/guider/natavgift-solceller-2027">nätavgift för solceller 2027</Link>. Men om du faktiskt får
        betala avgörs av ditt nätbolag. Vi har läst prislistorna för 2027 hos Vattenfall Eldistribution, Ellevio och E.ON
        Energidistribution, som tillsammans har en stor del av Sveriges villakunder.
      </p>

      <h2>Kort svar: ingen avgift hos de tre största i dag</h2>
      <p>Så här ser det ut den 20 december 2026, enligt bolagens egna sidor:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nätbolag</th>
              <th>Avgift för inmatning 2027</th>
              <th>Ersättning för nätnytta 2027</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vattenfall Eldistribution</td>
              <td>Ingen avgift i prislistan</td>
              <td>10,5 öre/kWh på lågspänning, hela året</td>
            </tr>
            <tr>
              <td>Ellevio</td>
              <td>Ingen avgift för inmatning av överskottsel</td>
              <td>3,20–8,10 öre/kWh exkl. moms, beroende på område och tid</td>
            </tr>
            <tr>
              <td>E.ON Energidistribution</td>
              <td>Inga löpande abonnemangsavgifter upp till 43,5 kW och 63 A</td>
              <td>Räknas fram varje månad för din anläggning</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Nätnytta är ersättningen nätbolaget betalar för att din lokala el minskar förlusterna i nätet och behovet av att köpa
        transport från överliggande nät. Den påverkas inte av ändringen 2027, enligt Ei. Den kommer utöver det elhandlaren
        betalar för själva elen.
      </p>

      <h2>Vattenfall Eldistribution</h2>
      <p>
        Vattenfall publicerar en ersättning för egen elproduktion från 1 januari 2027 på 10,5 öre per kWh för
        lågspänningskunder, både under höglasttid och övrig tid. Prislistan för privatkunder innehåller ingen avgift för
        inmatningen.
      </p>

      <h2>Ellevio</h2>
      <p>
        Ellevio skriver på sin sida för mikroproduktion under 63 A att du som mikroproducent inte betalar någon avgift för
        inmatning av överskottsel. Du betalar bara den vanliga nätavgiften för det du använder. Ersättningen från 1 januari
        2027 varierar mellan nätprisområdena:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Område</th>
              <th>Höglasttid, öre/kWh exkl. moms</th>
              <th>Övrig tid, öre/kWh exkl. moms</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Dalarna, Södra Norrland, Edsbyn</td><td>4,10</td><td>3,20</td></tr>
            <tr><td>Stockholm</td><td>5,40</td><td>4,20</td></tr>
            <tr><td>Västra Svealand, Västergötland</td><td>6,90</td><td>5,90</td></tr>
            <tr><td>Västkusten</td><td>8,10</td><td>6,90</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Höglasttid är vardagar klockan 6–22 från november till mars. Eftersom solcellerna producerar mest på sommaren får de
        flesta mest av ersättningen för övrig tid. Ellevio har också ett villkor om att växelriktarens effekt inte får vara
        större än huvudsäkringen tillåter, upp till 25 A (17,3 kW), om du inte har en separat produktionssäkring.
      </p>

      <h2>E.ON Energidistribution</h2>
      <p>
        E.ON skriver att det inte utgår några löpande abonnemangsavgifter för mikroproducenter med högst 43,5 kW och 63 A.
        Nätnyttan räknas fram varje månad utifrån nätförlusterna i ditt område och E.ON:s kostnader för det överliggande
        nätet, och följer elbörsens kvartspris. Du ser beloppet på fakturan. Observera att E.ON:s sida senast uppdaterades i
        juni 2026, så håll koll på aviseringar inför 2027.
      </p>

      <h2>Så kontrollerar du ditt eget nätbolag</h2>
      <p>
        Du kan inte välja nätbolag själv, det beror på var du bor. Vet du inte vilket du har, står det på
        elnätsfakturan. Leta sedan efter en sida som heter något i stil med mikroproduktion, egen elproduktion eller sälja
        el. Titta efter tre saker:
      </p>
      <ul>
        <li>En fast avgift för inmatning, i kronor per år eller månad.</li>
        <li>En rörlig avgift i öre per inmatad kWh.</li>
        <li>Ersättningen för nätnytta, så att du kan se vad som blir kvar netto.</li>
      </ul>
      <Callout title="Räkna netto" tone="butter">
        <p>
          Netto per år = inmatade kWh × nätnytta − (fast avgift + inmatade kWh × rörlig avgift). Med Vattenfalls 10,5 öre
          och 4 000 kWh överskott blir nätnyttan 420 kronor om året, så länge ingen avgift dras.
        </p>
      </Callout>
      <p>
        Ett nätbolag som vill ta ut en ny avgift måste meddela det minst 15 dagar innan. Vad överskottet blir värt totalt
        visar vi i <Link href="/guider/salja-solel-2027">sälja solel 2027</Link>. Jämför gärna med vad nätbolaget tar för
        uttaget i <Link href="/guider/effektavgift-natbolag">effektavgifterna hos nätbolagen</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Vattenfall Eldistribution:{" "}
          <a href="https://www.vattenfalleldistribution.se/elnatsanslutning/anslut-elproduktion/ersattning-egen-el/">
            Ersättning för egenproducerad el
          </a>{" "}
          (läst 20 december 2026)
        </li>
        <li>
          Ellevio:{" "}
          <a href="https://www.ellevio.se/abonnemang/abonnemang-mikroproduktion/">Abonnemang för elproduktion</a> (läst 20
          december 2026)
        </li>
        <li>
          E.ON Energidistribution:{" "}
          <a href="https://www.eon.se/el/elnat/salja-el">Ersättning och avgifter för att producera egen el</a> (läst 20
          december 2026)
        </li>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/konsument/el/mikroproduktion-av-el/fragor-och-svar----natavgift-solcellsanlaggning">
            Frågor och svar – nätavgift solcellsanläggning
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Tar Vattenfall betalt för inmatning från solceller 2027?",
            a: "Nej, inte enligt prislistan som gäller från 1 januari 2027. Vattenfall Eldistribution betalar i stället 10,5 öre per kWh i ersättning för egen elproduktion på lågspänning.",
          },
          {
            q: "Tar Ellevio inmatningsavgift 2027?",
            a: "Nej. Ellevio skriver att du som mikroproducent under 63 A inte betalar någon avgift för inmatning av överskottsel. Du får en ersättning på 3,20–8,10 öre per kWh exklusive moms beroende på område och tid.",
          },
          {
            q: "Kan nätbolaget börja ta betalt senare under 2027?",
            a: "Ja. Undantaget i lagen finns inte längre, så ett nätbolag kan införa en avgift när som helst. Det måste då meddela prisändringen minst 15 dagar innan den börjar gälla.",
          },
        ]}
      />
    </ArticlePage>
  );
}
