import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("salja-solel-2027");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att sälja solel är att låta den el dina solceller producerar men som du inte använder själv gå ut på elnätet, mot
          betalning från en elhandlare och en mindre ersättning från nätbolaget.
        </strong>{" "}
        För några år sedan var det en bra affär, med högt elpris och 60 öre extra per kWh i skattereduktion. Inför 2027 ser
        det annorlunda ut. Skattereduktionen är borta och nätbolaget får börja ta betalt för inmatningen. Här är vad
        överskottet faktiskt ger dig, och hur du räknar på din egen anläggning.
      </p>

      <h2>Tre saker avgör vad du får</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Del</th>
              <th>Vem betalar</th>
              <th>Läget 2027</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Betalning för elen</td>
              <td>Elhandlaren du säljer till</td>
              <td>Oftast elbörsens pris för stunden, villkoren varierar</td>
            </tr>
            <tr>
              <td>Nätnytta</td>
              <td>Nätbolaget</td>
              <td>Finns kvar, till exempel 10,5 öre/kWh hos Vattenfall</td>
            </tr>
            <tr>
              <td>Skattereduktion (60-öringen)</td>
              <td>Staten</td>
              <td>Borta sedan 1 januari 2026</td>
            </tr>
            <tr>
              <td>Inmatningsavgift</td>
              <td>Du, till nätbolaget</td>
              <td>Tillåten från 1 januari 2027, beror på nätbolaget</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Elhandlarens betalning</h2>
      <p>
        Det största beloppet kommer från elhandlaren som köper din överskottsel. Väljer du ingen själv blir det i regel den
        du köper el av. De flesta betalar elbörsens pris för den timme eller kvart elen matas in, ibland med ett avdrag.
        Problemet är att solcellerna producerar mest när alla andras solceller också gör det. Mitt på en solig sommardag är
        elpriset därför ofta mycket lågt, och vissa timmar nära noll eller under. Jämför villkoren för att sälja hos några
        elhandlare, eftersom avdrag och avgifter skiljer sig. Om priset per kvart läser du mer i{" "}
        <Link href="/guider/kvartspris">kvartspris</Link>.
      </p>

      <h2>Nätnyttan från nätbolaget</h2>
      <p>
        Nätbolaget betalar en mindre ersättning, nätnytta, för att din el produceras nära dem som använder den. Den påverkas
        inte av lagändringen. Hos Vattenfall är den 10,5 öre per kWh 2027, och hos Ellevio 3,20–8,10 öre exklusive moms
        beroende på område. Hos E.ON räknas den fram månad för månad.
      </p>

      <h2>Skattereduktionen är borta sedan 2026</h2>
      <p>
        Enligt Skatteverket får du ingen skattereduktion för el som matas in från och med 1 januari 2026. Den sista
        reduktionen, 60 öre per kWh upp till lika mycket som du köpte, gällde el som matades in under 2025. Det är den
        största enskilda förändringen för lönsamheten, och vi beskriver den mer i{" "}
        <Link href="/guider/solceller-och-batteri">solceller och batteri</Link>.
      </p>

      <h2>Den nya inmatningsavgiften</h2>
      <p>
        Från 2027 får nätbolaget ta betalt för inmatningen. Ei bedömer att det för en vanlig villa kan bli några hundralappar
        om året. De tre största nätbolagen tar ingen sådan avgift i prislistorna för 2027. Hela bakgrunden finns i{" "}
        <Link href="/guider/natavgift-solceller-2027">nätavgift för solceller 2027</Link>.
      </p>

      <h2>Räkneexempel: sälja eller använda själv?</h2>
      <Callout title="Räkneexempel (med antaganden)" tone="clay">
        <p>
          Antag att du säljer 4 000 kWh om året, att elhandlaren i snitt betalar 40 öre per kWh under soltimmarna och att
          du får Vattenfalls nätnytta på 10,5 öre. Det ger 4 000 × 0,505 = <strong>ungefär 2 000 kronor om året</strong>,
          så länge ingen inmatningsavgift dras.
        </p>
        <p>
          En kWh du använder själv sparar i stället allt du annars hade betalat för den: elpriset, nätbolagets
          överföringsavgift och energiskatten, som är 45,25 öre per kWh med moms 2027. Antag ett elpris på 50 öre och en
          överföringsavgift på 25 öre, båda med moms. Då är varje kWh du använder själv värd ungefär 1,20 kronor, mot drygt
          50 öre när du säljer den.
        </p>
        <p>
          Byt ut antagandena mot dina egna siffror från elräkningen och elhandlarens avräkning. Skillnaden brukar ändå bli
          stor.
        </p>
      </Callout>
      <p>
        Slutsatsen för 2027 är att överskottet fortfarande är värt något, men att det lönar sig bättre att använda mer av
        solelen själv. Vi visar fem sätt i <Link href="/guider/anvand-solelen-sjalv">använd solelen själv</Link>. Säljer du
        mycket ska du också veta att intäkten kan behöva tas upp i deklarationen. Skatteverket beskriver reglerna för
        mikroproduktion på sin webbplats.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/mikroproduktionavfornybarelprivatbostad.4.12815e4f14a62bc048f41a7.html">
            Mikroproduktion av förnybar el – privatbostad
          </a>
        </li>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/konsument/el/mikroproduktion-av-el/fragor-och-svar----natavgift-solcellsanlaggning">
            Frågor och svar – nätavgift solcellsanläggning
          </a>
        </li>
        <li>
          Vattenfall Eldistribution:{" "}
          <a href="https://www.vattenfalleldistribution.se/elnatsanslutning/anslut-elproduktion/ersattning-egen-el/">
            Ersättning för egenproducerad el
          </a>
          , Ellevio:{" "}
          <a href="https://www.ellevio.se/abonnemang/abonnemang-mikroproduktion/">Abonnemang för elproduktion</a> och E.ON:{" "}
          <a href="https://www.eon.se/el/elnat/salja-el">Ersättning och avgifter för att producera egen el</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Lönar det sig att sälja solel 2027?",
            a: "Du får fortfarande betalt, men mindre än förut. Skattereduktionen på 60 öre är borta sedan 2026 och elpriset är ofta lågt när solen skiner. En kWh du använder själv är i regel värd ungefär dubbelt så mycket som en du säljer.",
          },
          {
            q: "Vad får jag betalt för såld solel?",
            a: "Elhandlaren betalar oftast elbörsens pris för den timme eller kvart du matar in, ibland med ett avdrag. Nätbolaget lägger till en mindre ersättning för nätnytta, till exempel 10,5 öre per kWh hos Vattenfall 2027.",
          },
          {
            q: "Får jag fortfarande 60 öre i skattereduktion?",
            a: "Nej. Enligt Skatteverket ges ingen skattereduktion för el som matas in från och med 1 januari 2026. Den sista gällde el som matades in under 2025.",
          },
        ]}
      />
    </ArticlePage>
  );
}
