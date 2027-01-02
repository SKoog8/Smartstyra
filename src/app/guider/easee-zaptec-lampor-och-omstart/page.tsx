import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("easee-zaptec-lampor-och-omstart");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Statuslampan på en laddbox är en färgkod som visar om boxen laddar, väntar eller har hittat ett fel
        </strong>
        . Den spelar roll för elräkningen också: en box som väntar på billiga timmar ser ut att ha stannat, och startar
        du laddningen för hand mitt i kvällstoppen går besparingen förlorad. Här är färgerna på Easee och Zaptec, och
        vad du kan göra själv.
      </p>

      <h2>Easee: vad betyder lamporna?</h2>
      <p>
        Easee har en ljusremsa på framsidan. Tabellen bygger på Easees svenska användarguider för Home, Charge, Charge
        Up och One.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ljus på Easee</th>
              <th>Betyder</th>
              <th>Gör så här</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vitt, fast, bara längst ner</td>
              <td>Standby</td>
              <td>Inget, boxen är redo</td>
            </tr>
            <tr>
              <td>Vitt, fast</td>
              <td>Bilen är ansluten</td>
              <td>Laddar den inte: kontrollera bilens inställningar och kontakterna</td>
            </tr>
            <tr>
              <td>Vitt, pulserande</td>
              <td>Laddning pågår</td>
              <td>Inget</td>
            </tr>
            <tr>
              <td>Vitt, blinkande</td>
              <td>Väntar på en RFID-bricka</td>
              <td>Håll brickan mot läsaren</td>
            </tr>
            <tr>
              <td>Vitt, blinkar längst ner</td>
              <td>Söker efter huvudenheten</td>
              <td>Kontrollera den andra laddboxen på samma krets</td>
            </tr>
            <tr>
              <td>Blått, fast</td>
              <td>Smartladdning är aktiverad</td>
              <td>Vänta, eller ändra i appen som styr laddningen</td>
            </tr>
            <tr>
              <td>Blått, pulserande</td>
              <td>Smartladdning pågår</td>
              <td>Inget</td>
            </tr>
            <tr>
              <td>Grönt, en eller flera dioder blinkar</td>
              <td>Programvaran uppdateras</td>
              <td>Vänta, det kan ta upp till 30 minuter</td>
            </tr>
            <tr>
              <td>Gult, blinkar längst ner</td>
              <td>Boxen är inte färdigkonfigurerad</td>
              <td>Kontakta elektrikern</td>
            </tr>
            <tr>
              <td>Rött</td>
              <td>Fel</td>
              <td>Se nästa avsnitt</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Easee lyser eller blinkar rött</h2>
      <p>På Easee avgör mönstret hur allvarligt det är:</p>
      <ul>
        <li>
          <strong>Fast rött:</strong> allmänt fel. Dra ur laddkabeln och sätt tillbaka den. Lyser det fortfarande rött
          står mer i Easee-appen.
        </li>
        <li>
          <strong>Pulserande rött:</strong> boxen har mätt upp en onormal temperatur och gått in i säkert läge. Ladda
          inte vidare förrän orsaken är utredd.
        </li>
        <li>
          <strong>Fast rött med varningsljud:</strong> ledningarna är fel anslutna. Kontakta en elektriker.
        </li>
        <li>
          <strong>Blinkande rött, med eller utan ljud:</strong> kritiskt fel. Boxen är spärrad, kan inte återställas och
          måste bytas ut. Hörs varningsljudet ska du stänga av strömmen och ta bort laddkabeln. Kontakta Easees
          kundsupport.
        </li>
      </ul>

      <h2>Zaptec Go: vad betyder färgerna?</h2>
      <p>Zaptec Go och Go 2 har en lampa som byter färg. Lägg märke till att blått och grönt betyder andra saker än på Easee.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ljus på Zaptec Go</th>
              <th>Betyder</th>
              <th>Gör så här</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Vitt</td>
              <td>Standby eller färdigladdat</td>
              <td>Inget</td>
            </tr>
            <tr>
              <td>Blått</td>
              <td>Laddar, eller är redo att ladda</td>
              <td>Laddar den inte: kontrollera bilens schema och laddgräns</td>
            </tr>
            <tr>
              <td>Grönt</td>
              <td>Pausad eller väntar på start</td>
              <td>Kontrollera schema, Eco Mode, Zaptec Sense och till exempel Tibber</td>
            </tr>
            <tr>
              <td>Gult</td>
              <td>Väntar på godkännande</td>
              <td>Godkänn i appen eller med RFID-nyckeln</td>
            </tr>
            <tr>
              <td>Orange</td>
              <td>Installationen är inte klar</td>
              <td>Kontakta installatören</td>
            </tr>
            <tr>
              <td>Rött</td>
              <td>Fel, till exempel överström eller nekat godkännande</td>
              <td>Dra ur kabeln, starta om och försök igen</td>
            </tr>
            <tr>
              <td>Blinkande lila</td>
              <td>Programvaran uppdateras</td>
              <td>Vänta, det tar vanligtvis tre minuter</td>
            </tr>
            <tr>
              <td>Inget ljus</td>
              <td>Ingen ström, fel eller mycket låg ljusstyrka</td>
              <td>Kontrollera säkringen och ljusstyrkan i appen</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Callout title="Grönt på Zaptec och blått på Easee är ofta bra tecken" tone="mint">
        <p>
          Då är det ofta smart laddning eller lastbalansering som håller igen. Kontrollera appen innan du felsöker mer.
          Behöver du bilen snart kan du starta laddningen direkt därifrån. Så fungerar{" "}
          <Link href="/guider/ladda-elbilen-smart-utan-tibber">laddboxarnas egen smarta laddning</Link> och{" "}
          <Link href="/guider/smart-laddning-elbil-tibber">smart laddning med Tibber</Link>.
        </p>
      </Callout>

      <h2>Starta om en Zaptec-laddbox</h2>
      <p>En omstart raderar inga inställningar, enligt Zaptec. Välj väg efter om boxen är uppkopplad:</p>
      <ol>
        <li>
          <strong>I appen:</strong> tryck på kugghjulet bredvid laddboxen och välj att starta om den.
        </li>
        <li>
          <strong>Med Bluetooth:</strong> är boxen offline men du står bredvid, tryck på de tre prickarna uppe till höger
          och gå till produktkonfigurationen. Där behöver du pinkoden, som står på förpackningen och i manualen.
        </li>
        <li>
          <strong>Med strömmen:</strong> avsluta laddningen, slå av laddboxens dvärgbrytare, vänta 10 sekunder och slå
          på den igen.
        </li>
      </ol>
      <p>
        När Zaptec Go är tillbaka lyser den vitt. Är den fortfarande röd eller offline efter några minuter är det dags
        att kontakta installatören.
      </p>

      <h2>Starta om en Easee-laddbox</h2>
      <p>
        Easees användarguide börjar med laddkabeln: dra ur den, sätt tillbaka den och läs felmeddelandet i appen. Någon
        vanlig omstart beskrivs inte i guiden. Behöver boxen göras strömlös använder du dess dvärgbrytare, efter att
        laddningen är avslutad. Följ stegen på <a href="https://support.easee.com">Easees supportsida</a>, där står också
        hur länge den ska vara avstängd. Har en säkring eller jordfelsbrytare löst ut av sig själv, och gör det igen, ska
        du låta den vara av och ringa en elektriker.
      </p>

      <h2>Ändra laddströmmen</h2>
      <p>
        Lägre ström ger långsammare laddning, men lämnar plats för värmepump och spis på samma huvudsäkring. Det kan
        också hjälpa om nätbolaget tar ut <Link href="/guider/effektavgift">effektavgift</Link>.
      </p>
      <ul>
        <li>
          <strong>Zaptec Go:</strong> välj laddboxen i appen och tryck på blixten för att öppna laddläget. Öppna
          inställningen för standardladdning, välj ström och spara. Bara ägaren kan ändra, och aldrig över gränsen som
          installatören har satt.
        </li>
        <li>
          <strong>Easee:</strong> den högsta ström som installationen klarar ställs in av installatören och kan inte
          ändras av dig som användare. Vill du ändra den gränsen behöver du ta hjälp av installatören.
          Vill du bara ladda långsammare än så, kontrollera vad som går att ställa in i Easee-appen för din modell.
        </li>
      </ul>
      <Callout title="Räkneexempel: 30 kWh med olika ström" tone="butter">
        <p>
          Antag trefasladdning med 230 volt per fas. 16 A ger cirka 11 kW, och 30 kWh tar då knappt 3 timmar. 10 A ger
          6,9 kW och drygt 4 timmar. 6 A ger 4,1 kW och drygt 7 timmar. Alla tre hinner klart över natten, men vid 6 A
          får du inte plats med hela laddningen under de allra billigaste timmarna.
        </p>
      </Callout>
      <p>
        Går huvudsäkringen ofta är{" "}
        <Link href="/guider/lastbalansering-och-effektvakt">lastbalansering</Link> en bättre lösning än en fast, låg
        ström. Då sänks laddningen bara när huset behöver effekten.
      </p>
      <Callout title="Öppna aldrig laddboxen själv" tone="clay">
        <p>
          Kabel, app och dvärgbrytare kan du sköta själv. Allt arbete med laddboxens anslutning och kablar ska göras av
          ett registrerat elinstallationsföretag.
        </p>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          Easee, användarguider:{" "}
          <a href="https://download.easee.com/m/6d3056b40f47b3/original/SV_Home_Charge_UG.pdf">Home och Charge</a>,{" "}
          <a href="https://download.easee.com/m/6b68df9619637a85/original/SV_ChargeUp_UserGuide.pdf">Charge Up</a> och{" "}
          <a href="https://download.easee.com/m/7da5b9dc16e8f8e4/original/SV_One_UserGuide.pdf">One</a>
        </li>
        <li>
          Easee:{" "}
          <a href="https://download.easee.com/m/523140189b5e7134/original/SV_ChargeUp_InstallationGuide.pdf">
            Installatörsguide Charge Up
          </a>{" "}
          – vem som får ändra den högsta laddströmmen
        </li>
        <li>
          Zaptec:{" "}
          <a href="https://help.zaptec.com/using-products/zaptec-go-status-light-what-the-colours-mean">
            Statuslampan på Zaptec Go
          </a>
          ,{" "}
          <a href="https://help.zaptec.com/charging/how-to-restart-a-zaptec-charging-station">
            Starta om laddstationen
          </a>{" "}
          och{" "}
          <a href="https://help.zaptec.com/using-products/how-to-adjust-the-charging-current-for-zaptec-go-in-the-zaptec-app">
            Ändra laddströmmen
          </a>{" "}
          (på engelska, lästa 2 januari 2027)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Varför blinkar min Easee vitt?",
            a: "Blinkar hela remsan väntar boxen på att du ska godkänna laddningen med en RFID-bricka. Blinkar det bara längst ner söker den efter huvudenheten. Ett mjukt pulserande vitt ljus betyder att bilen laddar.",
          },
          {
            q: "Varför lyser Zaptec Go grönt utan att ladda?",
            a: "Laddningen är pausad eller väntar på att starta. Ofta beror det på ett schema, Eco Mode, lastbalansering eller en tjänst som Tibber. Kontrollera apparna och bilens egna inställningar.",
          },
          {
            q: "Försvinner inställningarna om jag startar om laddboxen?",
            a: "Inte på Zaptec. Tillverkaren skriver att en omstart varken raderar inställningar eller tar bort laddboxen från ditt konto.",
          },
        ]}
      />
    </ArticlePage>
  );
}
