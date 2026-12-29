import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import TestLink from "@/components/TestLink";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("home-assistant-for-elstyrning");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Home Assistant är en gratis programvara med öppen källkod som samlar husets smarta prylar i en app och låter
          dem styras av automationer – till exempel efter elpriset.
        </strong>{" "}
        Den körs på en liten dator hemma hos dig, inte i någon molntjänst. För elräkningen betyder det att
        varmvattenberedaren, elpatronen eller laddboxen kan vänta in de billiga kvartarna, och att du ser vad som
        faktiskt drar el. Den här guiden visar vad du behöver och i vilken ordning det är smart att bygga upp det.
      </p>

      <h2>Vad du behöver</h2>
      <p>
        Du behöver en dator som Home Assistant kan köras på, en nätverkskabel till routern och sedan de prylar du vill
        styra. Home Assistant rekommenderar sitt eget operativsystem, Home Assistant OS, för de flesta. Det sköter
        uppdateringar och säkerhetskopior och kan installera tillägg. Det finns tre vanliga vägar:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Alternativ</th>
              <th>Passar dig som</th>
              <th>Att tänka på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Home Assistant Green</td>
              <td>vill komma igång utan att bygga något själv</td>
              <td>Levereras med Home Assistant OS installerat. Kräver nätverkskabel. Saknar egen Zigbee-radio</td>
            </tr>
            <tr>
              <td>Raspberry Pi 4 eller 5</td>
              <td>redan har en eller gillar att bygga</td>
              <td>Minst 2 GB minne, microSD-kort och nätagg. Du skriver själv in Home Assistant OS på kortet</td>
            </tr>
            <tr>
              <td>Container eller virtuell maskin</td>
              <td>redan har en server eller NAS och kan Docker</td>
              <td>Container-varianten saknar tillägg, och uppdateringar sköter du själv</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Martin kör Home Assistant på en Home Assistant Green och beskriver i testet{" "}
        <TestLink slug="home-assistant" /> hur han kom igång och vad han styr.
      </p>
      <Products ids={["home-assistant-green"]} />
      <p>
        Behöver du Zigbee eller Thread också? Se <Link href="/produkter/hubbar-for-smarta-hem">hubbar och adaptrar</Link>.
      </p>

      <Callout title="Räkneexempel: vad drar själva Home Assistant?" tone="butter">
        <p>
          Enligt tillverkaren drar Home Assistant Green ungefär 1,7 watt i vila och runt 3 watt under belastning. Står
          den i vila dygnet runt blir det 1,7 W × 24 h × 365 dagar ≈ 15 kWh per år. Med ett antaget totalpris på 2 kronor
          per kWh, inklusive nät, skatt och moms, blir det ungefär 30 kronor om året. Räkna med ditt eget pris – men
          driften av boxen är i alla fall inget som äter upp vinsten av att styra beredaren eller laddboxen.
        </p>
      </Callout>

      <h2>Första starten</h2>
      <ol>
        <li>Koppla in ström och nätverkskabel. Första starten kräver internet.</li>
        <li>
          Öppna <code>http://homeassistant.local/</code> i webbläsaren, eller <code>http://homeassistant.local:8123/</code>{" "}
          om den första adressen inte fungerar. Home Assistant hämtar då sin senaste version, vilket kan ta 20 minuter
          eller mer.
        </li>
        <li>
          Skapa ägarkontot. Spara användarnamn och lösenord på ett säkert ställe – det går inte att återställa
          ägarkontot om du glömmer dem.
        </li>
        <li>Ange var huset ligger. Platsen används bland annat för att veta när du är hemma.</li>
        <li>Välj om du vill dela anonym statistik. Det är avstängt från början.</li>
      </ol>
      <p>
        Sist visar Home Assistant de prylar den redan har hittat på nätverket. Mobilappen finns för iPhone och Android
        och fungerar som fjärrkontroll till samma system.
      </p>

      <h2>Steg 1: lägg in elpriset</h2>
      <p>
        Allt som ska styras efter priset behöver först veta priset. Nord Pool-integrationen är inbyggd och hämtar
        spotpriset per kvart för ditt elområde utan konto. Hur du lägger in den och bygger en sensor för totalpriset
        visar guiden <Link href="/guider/nord-pool-elpris-i-home-assistant">Elpriset från Nord Pool i Home Assistant</Link>.
        Är du Tibber-kund kan du i stället använda Tibbers integration, som också ger förbrukningen om du har en Pulse –
        se <Link href="/guider/tibber-pulse-i-home-assistant">Tibber Pulse i Home Assistant</Link>.
      </p>

      <h2>Steg 2: mät förbrukningen</h2>
      <p>
        Home Assistant har en inbyggd energipanel som visar hur mycket el huset köper över dagen, veckan och månaden – och vad
        det kostar om du väljer en prissensor. Du lägger till den under Inställningar, Instrumentpaneler, Energi, där du
        väljer en sensor som räknar hur många kWh som har gått in från elnätet. Den sensorn kan komma från:
      </p>
      <ul>
        <li>
          <strong>Elmätarens HAN-port</strong> via en läsare som Tibber Pulse. Porten måste aktiveras av nätbolaget, se{" "}
          <Link href="/guider/tibber-pulse">guiden om Tibber Pulse</Link>.
        </li>
        <li>
          <strong>En energimätare i elcentralen</strong>, till exempel en Shelly Pro 3EM med strömtänger. Den ska
          installeras av ett registrerat elinstallationsföretag.
        </li>
        <li>
          <strong>Smarta uttag med energimätning</strong> för enskilda apparater. De ger inte hela husets förbrukning,
          men visar vad till exempel frysen eller tvättmaskinen drar.
        </li>
      </ul>
      <p>
        Att mäta först är ofta det som ger mest. Du ser vilka apparater som går när elen är dyr, och vet därmed vad
        som är värt att styra. Läs mer i guiden <Link href="/guider/mat-din-elforbrukning">Mät först</Link>.
      </p>

      <h2>Steg 3: styr det som går att flytta</h2>
      <p>
        Börja med en enda apparat som kan vänta några timmar utan att någon märker det. Varmvattenberedaren är
        klassikern, följd av elpatronen i ackumulatortanken och elbilens laddning. Shelly-reläer hittas automatiskt av
        Home Assistant när de är anslutna till samma nätverk, och styrs lokalt utan molntjänst.
      </p>
      <p>
        En enkel första automation är att låta beredaren gå när priset ligger under dygnets medelpris – exemplet finns
        i Nord Pool-guiden ovan. Hur själva inkopplingen går till beskriver{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-shelly">guiden om att styra beredaren med Shelly</Link>. Allt
        som kopplas in i elcentralen, som reläer och kontaktorer, ska göras av ett registrerat elinstallationsföretag.
        Vill du veta vad flytten kan vara värd för just dig kan du räkna på det i{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <Callout title="Bygg in en reserv" tone="mint">
        <p>
          Elpriset hämtas över internet. Går uppkopplingen ner slutar priset att uppdateras, och en automation kan
          fastna i fel läge. Se till att beredaren alltid får värma en stund varje natt oavsett pris, och ta
          säkerhetskopior regelbundet – Home Assistant OS har inbyggda säkerhetskopior under Inställningar, System.
        </p>
      </Callout>

      <h2>Vanliga misstag i början</h2>
      <ul>
        <li>
          <strong>Att koppla in allt på en gång.</strong> Det blir svårt att veta vilken automation som gör vad. Lägg
          till en sak i taget och låt den gå några dagar.
        </li>
        <li>
          <strong>Att styra på fast pristak.</strong> En regel som bara tillåter värme under en viss kronsumma kan ge
          dagar då beredaren aldrig slår på. Jämför hellre med dygnets snitt eller välj de billigaste timmarna.
        </li>
        <li>
          <strong>Att börja med HACS.</strong> HACS är en butik för integrationer som användare har skrivit. Den
          behövs för en del produkter, men börja med de inbyggda integrationerna så länge de räcker.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Home Assistant: <a href="https://www.home-assistant.io/installation/">Installation</a>
        </li>
        <li>
          Home Assistant: <a href="https://www.home-assistant.io/getting-started/onboarding/">Första starten (onboarding)</a>
        </li>
        <li>
          Home Assistant: <a href="https://www.home-assistant.io/green/">Home Assistant Green, specifikationer</a>
        </li>
        <li>
          Home Assistant:{" "}
          <a href="https://www.home-assistant.io/docs/energy/electricity-grid/">Elnätet i energipanelen</a>
        </li>
        <li>
          Home Assistant: <a href="https://www.home-assistant.io/integrations/nordpool/">Nord Pool-integrationen</a>
        </li>
        <li>
          Home Assistant: <a href="https://www.home-assistant.io/integrations/shelly/">Shelly-integrationen</a>
        </li>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://elsakerhetsverket.se/privatpersoner/anlita-ett-elinstallationsforetag">
            Anlita ett elinstallationsföretag
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kostar Home Assistant något?",
            a: "Programvaran är gratis. Du betalar för datorn den körs på och för prylarna du vill styra. Home Assistant Cloud, som bland annat ger enkel fjärråtkomst och röststyrning, är ett frivilligt abonnemang.",
          },
          {
            q: "Fungerar Home Assistant om internet går ner?",
            a: "Ja, styrningen sker lokalt och prylar som Shelly fungerar ändå. Men elpriset hämtas över internet och uppdateras inte förrän uppkopplingen är tillbaka, så bygg in en reserv i automationerna.",
          },
          {
            q: "Behöver jag kunna programmera?",
            a: "Nej. Installationen och de flesta automationer görs i webbgränssnittet. Mer avancerade saker, som en sensor för totalpris, kräver lite mallkod som går att kopiera och anpassa.",
          },
        ]}
      />
    </ArticlePage>
  );
}
