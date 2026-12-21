import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("ackumulatortank-elpatron-elpris");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En ackumulatortank är en stor, välisolerad vattentank som lagrar värme till husets element och ofta också till
          varmvattnet.
        </strong>{" "}
        Den laddas av en vedpanna, en pelletspanna, solfångare eller en elpatron, och lämnar sedan ifrån sig värmen i
        lugn takt. Har tanken en elpatron är den i praktiken ett stort värmebatteri: du kan värma vattnet när elen är
        billig och låta huset leva på det lagrade när elen är dyr.
      </p>
      <p>
        Gör elpatronen i stället som den vill slår den på så fort tanken svalnar, ofta just på morgonen och kvällen när
        priset är som högst. Här går vi igenom hur mycket värme tanken rymmer, hur elpatronen styrs och vad du ska tänka
        på innan du flyttar den till billiga timmar.
      </p>

      <h2>Hur mycket värme ryms i en ackumulatortank?</h2>
      <p>
        Det går att räkna ut med fysik från skolan. Det krävs ungefär 1,16 wattimmar för att värma en liter vatten en
        grad. Hur mycket tanken kan lagra beror alltså på volymen och på hur stort temperaturspann du använder – från
        den högsta temperatur du laddar till, ner till den lägsta temperatur elementen behöver.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tankvolym</th>
              <th>Lagrad värme vid 30 graders spann</th>
              <th>Vid 20 graders spann</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>500 liter</td>
              <td>ca 17 kWh</td>
              <td>ca 12 kWh</td>
            </tr>
            <tr>
              <td>1 000 liter</td>
              <td>ca 35 kWh</td>
              <td>ca 23 kWh</td>
            </tr>
            <tr>
              <td>2 000 liter</td>
              <td>ca 70 kWh</td>
              <td>ca 47 kWh</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ett exempel: laddar du tanken till 80 grader och elementen klarar sig med 50 grader är spannet 30 grader. Hur
        många timmar det räcker beror på hur mycket värme huset behöver just den dagen. Kontrollera alltid vilken
        högsta temperatur din tank är gjord för – det står i tillverkarens handbok.
      </p>

      <h2>Så mycket kan elprisstyrningen vara värd</h2>
      <p>
        Vinsten kommer från skillnaden mellan dyra och billiga timmar. Den får du bara om ditt elavtal följer priset
        timme för timme eller kvart för kvart. Med ett vanligt rörligt avtal, där du betalar månadens snittpris, gör
        det ingen skillnad när elpatronen går. Läs mer om{" "}
        <Link href="/guider/kvartspris">kvartspris på el</Link> och{" "}
        <Link href="/guider/fast-eller-rorligt-elpris">fast eller rörligt elpris</Link>.
      </p>
      <Callout title="Räkneexempel" tone="butter">
        <p>
          Anta att du flyttar 30 kWh om dygnet från dyra till billiga timmar, och att skillnaden mellan dem är 1 krona
          per kWh. Då sparar du 30 kronor om dygnet, eller 900 kronor på en månad. Är prisskillnaden 30 öre blir det 9
          kronor om dygnet. Siffrorna är antaganden – titta på dina egna elpriser och din förbrukning, eller räkna i{" "}
          <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>
      <p>
        Observera att flytten inte minskar antalet kilowattimmar. Tanken förlorar dessutom lite mer värme när den hålls
        varmare, så en del av vinsten äts upp av förlusterna (mer om det längre ner).
      </p>

      <h2>Så styrs elpatronen</h2>
      <p>
        En elpatron i en ackumulatortank har normalt en egen termostat och ett överhettningsskydd. Termostaten bestämmer
        hur varmt vattnet får bli, överhettningsskyddet slår ifrån om något går fel. De ska alltid sitta kvar och
        fungera – elprisstyrningen läggs till ovanpå, den ersätter dem inte.
      </p>
      <p>
        Själva styrningen fungerar som för en{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-kontaktor">varmvattenberedare med kontaktor</Link>:
      </p>
      <ol>
        <li>En kontaktor monteras i elcentralen på elpatronens matning.</li>
        <li>Ett smart relä styr kontaktorn och bestämmer när elpatronen <em>får</em> gå.</li>
        <li>Elpatronens termostat bestämmer som vanligt när den <em>behöver</em> gå.</li>
      </ol>
      <p>
        Reläet kan köra ett fast schema, till exempel natt och mitt på dagen, eller styras av ett smart hem-system som
        läser in morgondagens elpriser och väljer de billigaste timmarna. Hur det går till i Home Assistant beskriver vi
        i <Link href="/guider/nord-pool-elpris-i-home-assistant">guiden om Nord Pool-priset i Home Assistant</Link>.
      </p>

      <Callout title="Det här är ett jobb för en elinstallatör" tone="clay">
        <p>
          Kontaktor, relä och all inkoppling i elcentralen ska göras av ett registrerat elinstallationsföretag. Be
          installatören dimensionera kontaktorn efter elpatronens effekt och antal faser, och gärna montera en manuell
          förbikoppling så att tanken går att värma som vanligt om styrningen krånglar.
        </p>
      </Callout>

      <h3>Tänk på huvudsäkringen</h3>
      <p>
        Elpatroner i ackumulatortankar är ofta på flera kilowatt – titta på märkskylten. En trefasig elpatron på till
        exempel 9 kW drar ungefär 13 ampere per fas. Om den slår på samtidigt som spisen, tvättmaskinen och elbilen
        kan huvudsäkringen gå. När du samlar elpatronens drift till ett fåtal billiga timmar blir det viktigare att ha
        koll på det. En <Link href="/guider/lastbalansering-och-effektvakt">effektvakt</Link> kan koppla bort
        elpatronen en stund när huset drar för mycket.
      </p>

      <h2>Elpatronen ska vara reserv, inte huvudvärme</h2>
      <p>
        Har du vedpanna eller värmepump kopplad till tanken är elpatronen oftast den dyraste värmekällan. En värmepump
        ger flera kilowattimmar värme per kilowattimme el, medan elpatronen ger en. Låt därför pannan eller
        värmepumpen göra jobbet först, och elpatronen ta resten när elen är billig. Går elpatronen mycket fast den inte
        borde, läs <Link href="/guider/elpatron-gar-hela-tiden">guiden om elpatronen som går hela tiden</Link>.
      </p>
      <p>
        Eldar du med ved är tanken en förutsättning för att pannan ska fungera bra. Energimyndigheten skriver att den
        som värmer villan med vedpanna också ska ha en ackumulatortank, eftersom du då sparar ved, minskar utsläppen och
        inte behöver elda lika ofta. Vad veden kostar per kilowattimme jämfört med el räknar vi på i{" "}
        <Link href="/guider/vedeldning-vad-kostar-det">guiden om vedeldning</Link>.
      </p>

      <h2>Glöm inte varmvattnet och legionellan</h2>
      <p>
        Många ackumulatortankar värmer också tappvarmvattnet, antingen genom en slinga i tanken eller en inbyggd
        beredare. Boverket rekommenderar att varmvatten som står stilla i beredare och ackumulatorer inte ska vara
        kallare än 60 grader. Legionellabakterier förökar sig mellan ungefär 20 och 45 grader, och kan växa i tankar där
        inte hela vattenvolymen blir varmare än 50 grader.
      </p>
      <p>
        Låt därför inte schemat vara så snålt att varmvattendelen aldrig blir ordentligt varm. Det är bättre att ge
        elpatronen några timmar mer än att spara de sista kronorna.
      </p>

      <h2>Värmeförlusterna: så mycket läcker tanken</h2>
      <p>
        En ackumulatortank förlorar hela tiden lite värme till rummet den står i. Tankar på högst 500 liter ska ha en
        energimärkning med klasserna A+ till F, och sedan 2017 finns EU-krav på hur stora varmhållningsförlusterna får
        vara för tankar upp till 2 000 liter.
      </p>
      <p>
        Som exempel har NIBE:s ackumulatortank EKS2 500 på 492 liter en värmeförlust på 111 watt och energiklass C,
        enligt EU:s produktdatabas EPREL. Det motsvarar ungefär 2,7 kWh per dygn, eller runt 970 kWh om året. Värdet är
        uppmätt under standardiserade förhållanden – en varmare tank och ett kallare rum ger större förlust.
      </p>
      <ul>
        <li>Står tanken i ett uppvärmt utrymme kommer en del av förlusten huset till godo på vintern, men inte på sommaren.</li>
        <li>Isolera rören närmast tanken, särskilt om de går genom ett kallt utrymme.</li>
        <li>Ladda inte tanken varmare än du behöver till nästa dyra period. Varje extra grad ökar förlusterna.</li>
        <li>Ska du köpa ny tank: jämför energiklass och värmeförlust i watt på etiketten.</li>
      </ul>

      <h2>Prylarna</h2>
      <p>
        Det här är exempel på smarta reläer och energimätare som används för den här typen av styrning. Kontaktorn
        väljer och köper elinstallatören.
      </p>
      <Products ids={["shelly-pro-1", "shelly-pro-3em"]} />

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/saljare-och-tillverkare-av-produkter/produktgrupper-a-o/produkter/ackumulatortankar/">
            Ackumulatortankar – ekodesign och energimärkning
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/varmepanna/">
            Värmepanna – elpanna, vedpanna och pelletspanna
          </a>
        </li>
        <li>
          Boverket: <a href="https://www.boverket.se/sv/byggande/halsa-och-inomhusmiljo/vatten-avlopp/om-legionella/">Om legionella</a>
        </li>
        <li>
          EPREL (EU:s produktdatabas för energimärkning):{" "}
          <a href="https://eprel.ec.europa.eu/screen/product/hotwaterstoragetanks/248668">NIBE EKS2 500</a>
        </li>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://elsakerhetsverket.se/privatpersoner/anlita-ett-elinstallationsforetag">Anlita ett elinstallationsföretag</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kan jag styra elpatronen med ett smart uttag?",
            a: "Nej. Elpatronen är fast ansluten och drar för mycket. Den styrs med en kontaktor i elcentralen, som ett registrerat elinstallationsföretag monterar.",
          },
          {
            q: "Lönar det sig om jag har rörligt elpris?",
            a: "Bara om avtalet följer priset per timme eller kvart. Betalar du månadens snittpris spelar det ingen roll när elpatronen går.",
          },
          {
            q: "Hur varmt kan jag ladda tanken?",
            a: "Det beror på tanken. Tillverkaren anger en högsta tillåten temperatur i handboken, och elpatronens termostat ska vara inställd under den.",
          },
        ]}
      />
    </ArticlePage>
  );
}
