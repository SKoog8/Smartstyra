import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("franluftsvarmepump-drar-mycket-el");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En frånluftsvärmepump är en värmepump som hämtar värme ur husets ventilationsluft och ger värme och varmvatten.
        </strong>{" "}
        Drar den mycket el beror det oftast på att elpatronen gör en för stor del av jobbet. Elpatronen ger en kilowattimme
        värme per kilowattimme el, medan kompressorn ger flera. Här är orsakerna, i den ordning du kan kontrollera dem.
      </p>

      <h2>Varför räcker inte pumpen till när det är kallt?</h2>
      <p>
        Frånluften har samma temperatur året om, men mängden är begränsad. Energimyndigheten skriver att det inte är säkert
        att luften räcker till hela behovet av värme och varmvatten. En bergvärmepump har inte den begränsningen på samma
        sätt.
      </p>
      <Callout title="Räkneexempel: värmen i ventilationsluften" tone="butter">
        <p>
          Antag att ventilationen suger ut 150 kubikmeter luft i timmen och att pumpen kyler den från 21 till 4 grader. En
          kubikmeter luft ger ungefär 0,33 Wh per grad. Det blir 150 × 17 × 0,33 ≈ 850 watt, plus lite till från fukten i
          luften och elen till kompressorn.
        </p>
        <p>
          Behöver huset 5 000 watt en kall dag måste resten komma någon annanstans ifrån, oftast från elpatronen. Pumpar som
          kyler luften mer får ut mer värme.
        </p>
      </Callout>
      <p>
        En hög förbrukning under en köldknäpp kan alltså vara normal. Är den hög även vid några plusgrader är det värt att
        leta fel.
      </p>

      <h2>7 orsaker till hög förbrukning</h2>
      <ol>
        <li>
          <strong>Värmekurvan är för hög.</strong> Ju varmare vatten pumpen ska leverera, desto oftare behövs elpatronen.
          Sänk ett steg och vänta ett dygn innan du ändrar igen, så som NIBE råder.
        </li>
        <li>
          <strong>Termostaterna är strypta.</strong> NIBE skriver att stängda eller delvis stängda termostater bromsar
          flödet, så att pumpen måste jobba med högre temperatur. Ha dem öppna medan du ställer in kurvan.
        </li>
        <li>
          <strong>Filtret är smutsigt.</strong> Det försämrar verkningsgraden enligt NIBE och är en vanlig orsak till svag
          ventilation.
        </li>
        <li>
          <strong>Extra varmvatten är påslaget.</strong> Funktioner som ”Mer varmvatten” tar ofta hjälp av elpatronen. Stäng
          av dem när gästerna har åkt.
        </li>
        <li>
          <strong>Fel driftläge eller ett larm.</strong> I läget ”Endast tillsats” och i reservläget är kompressorn inte
          med. Kontrollera displayen.
        </li>
        <li>
          <strong>Frånluften är för kall.</strong> På NIBE S735 blockeras kompressorn och elpatronen tillåts gå in om
          frånluften går under 10 grader. Det kan hända om huset är mycket utkylt eller kanalerna går oisolerade över en
          kall vind.
        </li>
        <li>
          <strong>Ventilationen är fel inställd.</strong> NIBE skriver att fel flöden kan skada huset och öka
          energiförbrukningen. Flödet ska mätas och justeras av en fackman, inte ställas på känn.
        </li>
      </ol>
      <p>
        Var menyerna finns på två vanliga pumpar står i{" "}
        <Link href="/guider/nibe-s735-f750-installningar">inställningar för NIBE S735 och F750</Link>.
      </p>

      <h2>Så ser du om elpatronen är boven</h2>
      <p>
        Leta upp driftstatistiken i displayen eller appen och skriv av siffran för tillsatsen två dagar i rad. Skillnaden är
        vad elpatronen har gjort på ett dygn.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Elpatron på 3 kW går</th><th>El per dygn</th><th>Med 2,50 kr/kWh</th></tr>
          </thead>
          <tbody>
            <tr><td>1 timme</td><td>3 kWh</td><td>7,50 kr</td></tr>
            <tr><td>5 timmar</td><td>15 kWh</td><td>Cirka 38 kr</td></tr>
            <tr><td>10 timmar</td><td>30 kWh</td><td>75 kr</td></tr>
            <tr><td>20 timmar</td><td>60 kWh</td><td>150 kr</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Effekten 3 kW är ett antagande. Din patron kan gå på ett lägre eller högre steg. Går den många timmar trots milt
        väder, läs vidare i <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
      </p>

      <h2>Hur mycket kan du spara?</h2>
      <p>
        Energimyndighetens tumregel är att en grad lägre inomhus ger ungefär fem procent mindre energi till värmen. Drar
        pumpen 7 000 kWh om året till uppvärmning blir det runt 350 kWh, eller 875 kronor med 2,50 kr/kWh. Slipper du
        elpatronen de sista timmarna blir vinsten större, eftersom det är den dyraste värmen som försvinner först. Räkna på
        din egen pump i <Link href="/kalkylator#franluftsvarmepump">besparingskalkylatorn</Link>.
      </p>

      <h2>Det här ska du låta bli</h2>
      <ul>
        <li>
          <strong>Dra inte ner ventilationen för att spara.</strong> Luften är pumpens värmekälla, och huset behöver
          ventileras.
        </li>
        <li>
          <strong>Stäng inte av elpatronen helt på vintern.</strong> Då kan det bli kallt och ont om varmvatten.
        </li>
        <li>
          <strong>Gör inga stora nattsänkningar.</strong> Pumpens effekt är begränsad, och elpatronen får ofta hjälpa till att komma ikapp. Mer om
          det i <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning – lönar det sig?</Link>
        </li>
      </ul>
      <p>
        Hjälper inget av det här, be en servicetekniker kontrollera köldmediekretsen och flödena. Arbete på köldmedium
        kräver certifikat, och elinstallationsarbete ska göras av ett registrerat elinstallationsföretag.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/">
            Välj rätt värmepump
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
        <li>
          NIBE:{" "}
          <a href="https://img.polarpumpen.se/pfiles/BRUKS_6254000V,03V,04V__6c3ff88b-5972-457b-ba98-22afc24c4a2e.pdf">
            Användarhandbok NIBE S735
          </a>
        </li>
        <li>
          NIBE:{" "}
          <a href="https://img.polarpumpen.se/pfiles/MAN_6254000V,03V__6cd96fa6-13ed-48e4-9c81-90ee05e00c12.pdf">
            Installatörshandbok NIBE S735
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Varför drar min frånluftsvärmepump så mycket el?",
            a: "Oftast för att elpatronen går mycket. Vanliga orsaker är för hög värmekurva, strypta termostater, smutsigt filter, extra varmvatten påslaget eller fel driftläge. Under en köldknäpp kan det vara normalt.",
          },
          {
            q: "Hur ser jag om elpatronen går?",
            a: "Titta på driftstatistiken i displayen eller appen. Skriv av tillsatsens siffra två dagar i rad. Skillnaden visar hur mycket den har gått på ett dygn.",
          },
          {
            q: "Sparar det el att sänka ventilationen?",
            a: "Oftast inte. Frånluften är pumpens värmekälla, och mindre luft ger mindre värme. Då får elpatronen göra mer. Flödet ska vara det som injusterats.",
          },
        ]}
      />
    </ArticlePage>
  );
}
