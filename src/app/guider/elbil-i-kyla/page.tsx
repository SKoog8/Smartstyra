import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import ElavtalBox from "@/components/ElavtalBox";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elbil-i-kyla");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>I sträng kyla kan en elbil tappa en stor del av räckvidden.</strong> Batteriet trivs sämre när det är
        kallt, och värmen i kupén tar energi som annars hade drivit bilen framåt. Samtidigt är elen som dyrast när det är
        som kallast. Här är vad tester visar, och hur du förvärmer och laddar smart.
      </p>

      <h2>Hur mycket räckvidd tappar elbilen i kyla?</h2>
      <p>
        Norska bilägarförbundet NAF testade 24 elbilar i vinterns El Prix 2026, vid temperaturer mellan −7 och −32 °C. I
        snitt tappade bilarna 38 procent av räckvidden jämfört med den uppgivna WLTP-räckvidden. Bäst klarade sig Hyundai
        Inster och MG IM6, med ett tapp på 29 procent. Störst avvikelse hade Lucid Air, med 46 procent. I testet året
        innan, vid −6 till +8 °C, var tappet i snitt 18 procent.
      </p>
      <p>
        NAF:s testchef sammanfattade det med att man för en rad populära familjebilar får räkna med halverad räckvidd när
        vinterkylan slår till. Hur mycket du själv tappar beror på bil, temperatur, hastighet och hur långa resorna är.
      </p>

      <h2>Förvärm medan bilen är inkopplad</h2>
      <p>
        Att värma kupén tar mest energi i början av resan. Förvärmer du medan bilen sitter i laddaren tar många bilar
        den energin från elnätet i stället för från batteriet, och du startar med fullt batteri och varm kupé. Kontrollera
        i bilens manual hur just din bil gör.
      </p>
      <ul>
        <li>
          <strong>Schemalägg förvärmningen</strong> i bilens app till strax innan du åker, inte en timme innan.
        </li>
        <li>
          <strong>Värm sätet och ratten</strong> i stället för att höja kupétemperaturen, om bilen har det.
        </li>
        <li>
          <strong>Snöa av hela bilen</strong> – is och snö gör bilen tyngre och sämre aerodynamisk.
        </li>
      </ul>

      <h2>Förvärm batteriet innan snabbladdning</h2>
      <p>
        Ett kallt batteri tar emot laddning långsammare. I NAF:s laddtest vid omkring −10 °C startade man
        batteriförvärmningen två timmar före laddningen, och 14 av 24 bilar laddade 10–80 procent på ungefär den tid
        tillverkaren anger. NAF konstaterar att batteriet behöver vara lagom varmt för att ta emot ström bäst. Många bilar
        kan förvärma batteriet, ofta när du väljer snabbladdaren som mål i bilens navigation – se manualen för din bil.
        NAF påpekar att några modeller fortfarande saknar funktionen.
      </p>

      <h2>Ladda när elen är billigast</h2>
      <p>
        En elbil som laddas hemma kan ofta vänta till de billigaste timmarna, oftast på natten. Med smart laddning sköter
        laddboxen eller bilen det automatiskt.{" "}
        <Link href="/guider/ladda-elbilen-smart-utan-tibber">Så laddar du smart utan Tibber</Link> och{" "}
        <Link href="/guider/smart-laddning-elbil-tibber">så fungerar smart laddning med Tibber</Link>. Har du
        effektavgift lönar det sig dessutom att inte ladda samtidigt som andra stora förbrukare är igång.{" "}
        <Link href="/guider/effektavgift">Läs om effektavgift</Link>.
      </p>
      <p>
        Står bilen parkerad länge i kyla råder NAF dig att om möjligt ha den inkopplad, men att ställa in laddgränsen
        till det tillverkaren rekommenderar.
      </p>
      <Callout title="Räkneexempel med antaganden" tone="butter">
        <p>
          Antag att bilen drar 2,0 kWh per mil på vintern och att du kör 10 mil i veckan. Då behöver du 20 kWh i veckan.
          Laddar du när elen kostar 1,50 kr/kWh allt inräknat i stället för 3,50 kr/kWh blir det 30 kr i stället för
          70 kr, alltså 40 kr i veckan. Förbrukningen och priserna är antaganden – kolla din bils statistik och dina
          egna timpriser.
        </p>
      </Callout>

      <ElavtalBox />

      <h2>Ladda inte i motorvärmaruttaget</h2>
      <p>
        Det kan vara frestande att använda motorvärmaruttaget, särskilt om du nyss bytt från en bensinbil. Men
        Brandskyddsföreningen skriver att vanliga vägguttag och motorvärmaruttag inte är dimensionerade för att belastas
        med hög effekt under så många timmar som det tar att ladda en elbil. Ett vanligt uttag ska ses som ett reservhjul,
        för nödfall och kortare laddning. Undvik skarvsladdar. Låt ett registrerat elinstallationsföretag installera en
        laddbox med egen matning från elcentralen och separat jordfelsbrytare.{" "}
        <Link href="/guider/valj-laddbox">Så väljer du laddbox</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          NAF:{" "}
          <a href="https://www.naf.no/elbil/elprix-nytt/elprix-vinter-2026-rekkeviddetest">
            El Prix vinter 2026 – räckviddstest
          </a>
          ,{" "}
          <a href="https://www.naf.no/elbil/elprix-nytt/elprix-vinter-2026-ladetest">laddtest</a> och{" "}
          <a href="https://www.naf.no/elbil">råd om elbil</a> (på norska)
        </li>
        <li>
          Brandskyddsföreningen:{" "}
          <a href="https://www.brandskyddsforeningen.se/globalassets/artikelsidor/sakra-hemmet/goda-rad-blad/goda-rad-blad-pdf/goda_rad_elbilar-revidering-20260603.pdf">
            Ladda din elbil säkert
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket räckvidd tappar en elbil i kyla?",
            a: "I NAF:s vintertest 2026, vid −7 till −32 °C, tappade bilarna i snitt 38 procent jämfört med WLTP. Vid −6 till +8 °C året innan var tappet i snitt 18 procent.",
          },
          {
            q: "Ska man förvärma elbilen när den är inkopplad?",
            a: "Ja. Då tar många bilar värmen från elnätet i stället för batteriet, och du startar med full räckvidd och varm kupé.",
          },
          {
            q: "Kan jag ladda elbilen i motorvärmaruttaget?",
            a: "Det avråds. Brandskyddsföreningen skriver att vanliga vägguttag och motorvärmaruttag inte är dimensionerade för så lång laddning med hög effekt. Använd en laddbox.",
          },
        ]}
      />
    </ArticlePage>
  );
}
