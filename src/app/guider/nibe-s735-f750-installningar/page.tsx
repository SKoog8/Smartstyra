import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("nibe-s735-f750-installningar");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          NIBE S735 och F750 är frånluftsvärmepumpar. De hämtar värmen ur ventilationsluften som lämnar huset och använder
          den till värme och varmvatten.
        </strong>{" "}
        Därför påverkas elräkningen inte bara av värmekurvan utan också av ventilationen och filtret. Här är de
        inställningar som spelar störst roll, med menynumren ur NIBE:s handböcker.
      </p>

      <h2>Menyerna på S735 och F750</h2>
      <p>
        S735 har pekskärm och F750 har den äldre displayen med ratt, så menynumren skiljer sig. Har du en F730 eller en
        annan modell, slå upp numren i handboken till just din pump.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Inställning</th>
              <th>S735</th>
              <th>F750</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Temperatur (kurvförskjutning)</td><td>1.1</td><td>1.1</td></tr>
            <tr><td>Värmekurva (lutning)</td><td>1.30.1</td><td>1.9.1.1</td></tr>
            <tr><td>Lägsta framledning</td><td>1.30.4</td><td>1.9.3</td></tr>
            <tr><td>Högsta framledning</td><td>1.30.6</td><td>5.1.2</td></tr>
            <tr><td>Fläkthastighet, tillfällig</td><td>1.2.1</td><td>1.2</td></tr>
            <tr><td>Fläkthastighet frånluft (installatör)</td><td>7.1.4.1</td><td>5.1.5</td></tr>
            <tr><td>Varmvattenbehov / komfortläge</td><td>2.2</td><td>2.2</td></tr>
            <tr><td>Mer varmvatten / tillfällig lyx</td><td>2.1</td><td>2.1</td></tr>
            <tr><td>Driftläge</td><td>4.1</td><td>4.2</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Vet du inte var felet sitter? Börja med{" "}
        <Link href="/guider/franluftsvarmepump-drar-mycket-el">sju orsaker till att frånluftsvärmepumpen drar mycket el</Link>.
      </p>

      <h2>1. Värmekurvan: förskjutning och lutning</h2>
      <p>
        Kurvan bestämmer hur varmt vattnet till radiatorerna eller golvvärmen blir vid olika utetemperaturer. Ju lägre
        kurva, desto mer energisnål drift – men för låg kurva ger kallt inne. Det finns två reglage:
      </p>
      <ul>
        <li>
          <strong>Temperatur (meny 1.1)</strong> flyttar hela kurvan uppåt eller nedåt (på S735 från −10 till +10). NIBE
          skriver att +2 steg höjer framledningstemperaturen med 5 °C vid alla utetemperaturer, och att ett steg
          vanligtvis ger ungefär en grads ändring inomhus.
        </li>
        <li>
          <strong>Värmekurva (S735: 1.30.1, F750: 1.9.1.1)</strong> är lutningen (på S735 från 0 till 15). En brantare kurva ger
          varmare vatten när det är kallt ute. NIBE anger att radiatorer brukar passa med en högre kurva, till exempel 9,
          och golvvärme med en lägre, till exempel 5. Kurva 0 betyder att en egen kurva används.
        </li>
      </ul>
      <p>NIBE:s tips för hur du vet vilken du ska ändra:</p>
      <ul>
        <li>Är det konstant för kallt eller för varmt inne? Ändra förskjutningen ett steg.</li>
        <li>Ändras inomhustemperaturen när det blir kallare eller varmare ute? Ändra lutningen ett steg.</li>
        <li>Vänta ett dygn mellan varje ändring, så att rumstemperaturen hinner stabilisera sig.</li>
      </ul>
      <p>
        Med golvvärme skriver NIBE att högsta framledningstemperatur normalt ska ställas mellan 35 och 45 °C. Mer om
        värmekurvor finns i <Link href="/guider/stall-in-varmekurvan-nibe">guiden till NIBE:s värmekurva</Link>.
      </p>

      <p>
        Hur mycket ger en grad lägre? Energimyndighetens tumregel är fem procent av energin till uppvärmningen. Drar pumpen
        7 000 kWh om året till värme blir det runt 350 kWh. Prova med din egen siffra i{" "}
        <Link href="/kalkylator#franluftsvarmepump">besparingskalkylatorn</Link>.
      </p>

      <h2>2. Öppna termostaterna</h2>
      <p>
        NIBE skriver i S735-handboken att stängda eller delvis stängda termostatventiler bromsar flödet, så att pumpen
        måste jobba med högre temperatur, vilket kan öka energiförbrukningen. Rådet är att ha termostaterna helt öppna
        under vintern medan värmen ställs in, och sedan bara dra ner dem i rum som ska vara svalare. Styr hellre
        temperaturen med pumpen än med termostaterna.
      </p>

      <h2>3. Sänk inte ventilationen för att spara</h2>
      <p>
        I ett hus med frånluftsvärmepump är ventilationsluften värmekällan. NIBE skriver att om frånluftstemperaturen
        sjunker under 10 °C blockeras kompressorn och eltillsatsen tillåts gå in – och då återvinns ingen energi ur
        frånluften. Fläkten i S735 går även när pumpen är avstängd.
      </p>
      <ul>
        <li>
          <strong>Normal fläkthastighet</strong> ställs in av installatören eller vid ventilationsinjusteringen (S735:
          7.1.4.1, fabriksinställt 75 %). Den ska inte ändras på känn.
        </li>
        <li>
          <strong>Tillfällig fläkthastighet (meny 1.2.1 på S735, 1.2 på F750)</strong> går tillbaka till normal efter en
          stund. Om rummen blir kalla eller ventilationen svag är ett av NIBE:s felsökningsråd att kontrollera att
          fläkten inte står i reducerat läge.
        </li>
        <li>
          <strong>Ventilationsinjustering.</strong> NIBE skriver att det är viktigt att låta göra en injustering kort
          efter att pumpen installerats. Har det aldrig gjorts kan det vara värt att beställa.
        </li>
      </ul>

      <h2>4. Byt filtret</h2>
      <p>
        Ett smutsigt filter försämrar verkningsgraden enligt NIBE. I S735 ska filtret bytas, inte rengöras, och minst en
        gång per år – även om det ser rent ut. Påminnelsen i displayen är fabriksinställd på var tredje månad. Igensatt
        filter är en av de vanligaste orsakerna i NIBE:s felsökning, både vid låg rumstemperatur och vid svag ventilation.
        Rengör också husets ventilationsdon med en liten borste, men ändra inte deras inställning och blanda inte ihop dem.
      </p>

      <h2>5. Varmvatten</h2>
      <p>
        Om du väljer <strong>”Litet”</strong> varmvattenbehov i meny 2.2 går det åt mindre energi, skriver NIBE. Med{" "}
        <strong>”Stort”</strong> prioriterar S735 varmvatten före värme. Funktionen ”Mer varmvatten” (S735) eller
        ”tillfällig lyx” (F750) i meny 2.1 är till för tillfälligt behov – stäng av den när den inte behövs, eftersom
        extra varmvatten ofta tar hjälp av elpatronen.
      </p>

      <h2>6. Kontrollera driftläget</h2>
      <p>
        Driftläget ska normalt stå på <strong>Auto</strong>. I läget <strong>Endast tillsats</strong> är kompressorn
        bortvald och NIBE skriver att du då får en högre driftkostnad. Lyser statuslampan på S735 gult är reservläget
        aktiverat, och rött betyder{" "}
        <Link href="/guider/nibe-larm-och-felkoder">larm</Link>. I hjälpdrift kan det vara eltillsatsen som gör all värme. Läs mer i{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
      </p>

      <Callout tone="mint" title="Schemalägg när du är borta">
        S735 har schemaläggning i meny 6, där du kan sänka valda delar av anläggningen när du är bortrest. Sänk lagom
        mycket – en stor sänkning som pumpen måste ta igen kan få eltillsatsen att gå. Se{" "}
        <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning – lönar det sig?</Link>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          NIBE:{" "}
          <a href="https://img.polarpumpen.se/pfiles/BRUKS_6254000V,03V,04V__6c3ff88b-5972-457b-ba98-22afc24c4a2e.pdf">
            Användarhandbok NIBE S735 (UHB SV 2446-4)
          </a>{" "}
          – filter, ventilationsdon, spartips, felsökning
        </li>
        <li>
          NIBE:{" "}
          <a href="https://img.polarpumpen.se/pfiles/MAN_6254000V,03V__6cd96fa6-13ed-48e4-9c81-90ee05e00c12.pdf">
            Installatörshandbok NIBE S735
          </a>{" "}
          – värmekurva, förskjutning, fläkthastighet, driftläge, frånluft under 10 °C
        </li>
        <li>
          NIBE:{" "}
          <a href="https://assetstore.nibe.se/hcms/v2.3/entity/document/330613/storage/MzMwNjEzLzAvbWFzdGVy">
            Installatörshandbok NIBE F750 (IHB SV 2218-3)
          </a>{" "}
          – menyöversikt och felsökning
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Var ställer jag in värmekurvan på NIBE S735?",
            a: "Lutningen ställs i meny 1.30.1 ”Kurva, värme” och förskjutningen i meny 1.1 ”Temperatur”. På F750 är lutningen meny 1.9.1.1 och förskjutningen meny 1.1.",
          },
          {
            q: "Kan jag spara el genom att sänka fläkten på min frånluftsvärmepump?",
            a: "Oftast inte. Frånluften är pumpens värmekälla. NIBE skriver att kompressorn blockeras och eltillsatsen tillåts gå in om frånluftstemperaturen sjunker under 10 °C. Låt normal fläkthastighet vara som den injusterats.",
          },
          {
            q: "Hur ofta ska filtret bytas i NIBE S735?",
            a: "Minst en gång per år enligt NIBE, oftare vid mycket partiklar i luften. Filtret ska bytas, inte rengöras. Påminnelsen är fabriksinställd på var tredje månad.",
          },
          {
            q: "Vilket driftläge ska NIBE S735 stå i?",
            a: "Normalt Auto. Läget ”Endast tillsats” stänger av kompressorn och ger enligt NIBE högre driftkostnad.",
          },
        ]}
      />
    </ArticlePage>
  );
}
