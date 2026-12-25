import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import prisskillnad from "../../../../data/prisskillnad.json";

const meta = guide("smart-elstyrning-villa");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

// Antagandena i scripts/prisskillnad.mjs: elbilen laddar 7,4 kWh per dygn, varmvattnet tar 9 kWh per dygn.
const EV_KWH = 7.4 * 365;
const WATER_KWH = 9 * 365;
const AREAS = ["SE1", "SE2", "SE3", "SE4"] as const;
const kr = (ore: number, kwh: number) => Math.round((ore * kwh) / 100 / 10) * 10;
const fmt = (n: number) => n.toLocaleString("sv-SE");
const range = (r: number[], kwh: number) => `${fmt(kr(r[0], kwh))}–${fmt(kr(r[1], kwh))} kr`;
const month = (d: string) => new Date(d).toLocaleDateString("sv-SE", { month: "long", year: "numeric" });

export default function Page() {
  const a = prisskillnad.areas;
  const se3 = a.SE3;
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Smart elstyrning är när utrustningen i huset själv använder el de timmar eller kvartar då elen är billig, och
          drar ner när den är dyr – utan att du behöver tänka på det.
        </strong>{" "}
        Det fungerar bara om du har ett elavtal med kvarts- eller timpris. Med rörligt månadspris betalar du samma pris
        hela månaden, och då spelar det ingen roll när du använder elen.
      </p>

      <Callout title="Det korta svaret">
        <ul>
          <li>
            Mest att vinna finns hos det som drar mycket och kan vänta: elbilen, varmvattenberedaren, värmepumpen och
            hembatteriet.
          </li>
          <li>
            I SE3 var elen {se3.ev[0]}–{se3.ev[1]} öre/kWh billigare de timmar en elbil hann ladda än snittet eller en
            laddning direkt efter jobbet, enligt våra beräkningar på spotpriserna {month(prisskillnad.from)} till{" "}
            {month(prisskillnad.to)}.
          </li>
          <li>
            Nätavgift och energiskatt är desamma oavsett tid, så det är bara elpriset du sparar på. Har nätbolaget
            effektavgift gäller det också att inte lägga allt i samma timme.
          </li>
          <li>Att använda mindre slår ofta att flytta: en grad lägre inne ger ungefär fem procent mindre värmekostnad.</li>
        </ul>
      </Callout>

      <h2>Hur mycket kan du spara på att flytta förbrukningen?</h2>
      <p>
        Vi har räknat på dygnets spotpriser i alla fyra elområden under tolv månader. Tabellen visar hur mycket billigare
        elen var för elbil och varmvatten när de fick gå på dygnets billigaste timmar. Det lägre värdet jämför med
        dygnets snittpris, det högre med att ladda bilen från klockan 17 och värma vattnet morgon och kväll, som många
        gör utan styrning.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Elområde</th>
              <th>Snittpris</th>
              <th>Elbil, billigare per kWh</th>
              <th>Elbil per år</th>
              <th>Varmvatten per år</th>
            </tr>
          </thead>
          <tbody>
            {AREAS.map((k) => (
              <tr key={k}>
                <td>{k}</td>
                <td>{a[k].avg} öre</td>
                <td>
                  {a[k].ev[0]}–{a[k].ev[1]} öre
                </td>
                <td>{range(a[k].ev, EV_KWH)}</td>
                <td>{range(a[k].water, WATER_KWH)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Priserna är spotpris inklusive moms. Antagandena är våra: elbilen laddar 7,4 kWh per dygn med 3,7 kW, och varmvattenberedaren använder 9 kWh per dygn med 3 kW. Drar ditt hus mindre blir vinsten
        mindre. Räkna på din egen förbrukning i <Link href="/kalkylator">kalkylatorn</Link> eller få en plan för hela
        huset i <Link href="/ditt-hus">Elplan för ditt hus</Link>.
      </p>

      <h2>Vad lönar sig mest att styra?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Utrustning</th>
              <th>Varför den passar</th>
              <th>Tänk på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <Link href="/guider/ladda-elbilen-smart-utan-tibber">Elbil</Link>
              </td>
              <td>Stor förbrukning, står still på natten</td>
              <td>Laddboxen bör ha lastbalansering mot huvudsäkringen</td>
            </tr>
            <tr>
              <td>
                <Link href="/guider/styr-varmvattenberedaren-med-shelly">Varmvattenberedare</Link>
              </td>
              <td>Tanken håller värmen i många timmar</td>
              <td>Beredaren ska hålla minst 60 grader mot legionella</td>
            </tr>
            <tr>
              <td>
                <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">Värmepump</Link>
              </td>
              <td>Huset är trögt och klarar en paus under dyra timmar</td>
              <td>Låt bara ett system styra pumpen, och ställ in värmekurvan först</td>
            </tr>
            <tr>
              <td>
                <Link href="/guider/smart-styrning-hembatteri">Hembatteri</Link>
              </td>
              <td>Kan laddas billigt och laddas ur när elen är dyr</td>
              <td>Förluster i varje laddning, så skillnaden måste vara stor nog</td>
            </tr>
            <tr>
              <td>
                <Link href="/guider/spabad-elkostnad">Spabad</Link>,{" "}
                <Link href="/guider/poolpump-poolvarme-elpris">pool</Link> och{" "}
                <Link href="/guider/ackumulatortank-elpatron-elpris">ackumulatortank</Link>
              </td>
              <td>Vatten lagrar värme bra</td>
              <td>Elpatron och värmare ska kopplas av ett registrerat elinstallationsföretag</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Det som drar lite per gång, som disk och tvätt, går också att flytta. Men vinsten blir liten i kronor, och det
        räcker oftast att starta maskinen på kvällen. Läs mer om att{" "}
        <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">flytta elförbrukningen till billiga timmar</Link>.
      </p>

      <h2>Vilket system ska du välja?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Fördelar</th>
              <th>Nackdelar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tillverkarens egen app, till exempel NIBE:s Smart Price Adaption</td>
              <td>Ingen extra utrustning, tillverkaren känner sin produkt</td>
              <td>En app per pryl, och funktionerna skiljer sig mycket</td>
            </tr>
            <tr>
              <td>
                Elhandlarens app, till exempel <Link href="/guider/sa-fungerar-tibber">Tibber</Link>
              </td>
              <td>Samlar bil, värmepump och batteri i en app med elpriset inbyggt</td>
              <td>Fungerar bara med de märken appen stöder, och kräver deras elavtal</td>
            </tr>
            <tr>
              <td>
                <Link href="/guider/shelly-elpris-utan-home-assistant">Shelly med elprisskript</Link>
              </td>
              <td>Billigt, fungerar utan server</td>
              <td>Styr bara på och av, kräver ofta en kontaktor och elektriker</td>
            </tr>
            <tr>
              <td>
                <Link href="/guider/home-assistant-for-elstyrning">Home Assistant</Link>
              </td>
              <td>Styr nästan allt, efter dina egna regler</td>
              <td>Tar tid att lära sig och kräver en dator som alltid är på</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Kom igång i fem steg</h2>
      <ol>
        <li>
          <strong>Mät.</strong> Se när och var elen går åt. <Link href="/guider/aktivera-han-porten">Aktivera
          HAN-porten</Link> och läs av förbrukningen i realtid, eller börja med elhandlarens app.
        </li>
        <li>
          <strong>Räkna på kvartspris.</strong> Se om det lönar sig för just din förbrukning i{" "}
          <Link href="/lonar-sig-kvartspris">kvartsprisräknaren</Link>, som använder riktiga elpriser.
        </li>
        <li>
          <strong>Börja med den största förbrukaren som kan vänta.</strong> Oftast elbilen eller varmvattnet.
        </li>
        <li>
          <strong>Låt den styras automatiskt.</strong> Styrning som kräver att du kommer ihåg något håller sällan.
        </li>
        <li>
          <strong>Följ upp efter en månad</strong> och jämför med samma månad året innan.
        </li>
      </ol>

      <h2>Begränsningar</h2>
      <p>
        Har ditt nätbolag <Link href="/guider/effektavgift">effektavgift</Link> kan det bli dyrt om elbil, varmvatten
        och värmepump startar samma billiga timme. Sprid ut dem, eller använd en effektvakt. Prisskillnaderna varierar
        också mycket mellan år och årstider, och i SE1 och SE2 är de mindre än i söder. Arbete i elcentralen, som att
        koppla in en kontaktor eller en laddbox, ska alltid göras av ett registrerat elinstallationsföretag.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Spotpriser per timme från <a href="https://www.elprisetjustnu.se/">elprisetjustnu.se</a>, {prisskillnad.from}{" "}
          till {prisskillnad.to}, sammanställda av Smartstyra
        </li>
        <li>
          Energimarknadsinspektionen:{" "}
          <a href="https://ei.se/konsument/anvand-el-smartare/elhandelsavtal-med-kvartspris">Elhandelsavtal med kvartspris</a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          NIBE:{" "}
          <a href="https://professional.nibe.eu/en-se/products/software-solutions/s-series/smart-price-adaption">
            Smart Price Adaption
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Lönar sig smart elstyrning med månadspris?",
            a: "Nej, inte för att flytta förbrukningen. Med rörligt månadspris betalar du samma pris hela månaden. Du behöver kvarts- eller timpris för att tjäna på billiga timmar.",
          },
          {
            q: "Hur mycket kan man spara med smart elstyrning?",
            a: `Det beror på elområdet och vad du kan flytta. Med våra antaganden gav en elbil ${range(se3.ev, EV_KWH)} om året i SE3 och mindre i norr. Använder du mindre el, till exempel en grad lägre inne, sparar du utöver det.`,
          },
          {
            q: "Vad ska man börja styra först?",
            a: "Den största förbrukaren som kan vänta, oftast elbilen eller varmvattenberedaren. Värmepumpen ger också mycket, men ställ in värmekurvan rätt innan du börjar prisstyra den.",
          },
        ]}
      />
    </ArticlePage>
  );
}
