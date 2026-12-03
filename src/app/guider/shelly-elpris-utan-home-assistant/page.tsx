import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("shelly-elpris-utan-home-assistant");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att styra en Shelly efter elpriset utan Home Assistant är att låta ett skript som körs inne i själva
          Shelly-enheten hämta dagens spotpriser och slå av och på strömmen efter dem – utan någon server eller dator
          i huset.
        </strong>{" "}
        Med rörligt pris per kvart eller timme kan skillnaden mellan dygnets dyraste och billigaste timmar vara stor,
        särskilt i södra Sverige. Allt som kan vänta några timmar – ett elelement i garaget, en avfuktare, en
        laddare – kan då gå när elen är billig. Den här guiden visar vilka Shelly-prylar som klarar det, hur du kommer
        igång och vad du ska akta dig för.
      </p>

      <h2>Kan Shelly-appen styra efter elpriset?</h2>
      <p>
        I Shelly-appen (Shelly Smart Control) kan du lägga scheman och scener, men Shellys egen support hänvisar till
        <strong> skript</strong> när det gäller att följa elpriset. Shellys enheter från Gen 2 och Gen 3 kan köra små
        program direkt i enheten, och sådana skript kan hämta det aktuella elpriset från internet
        och styra utgången efter det. Shelly gör alltså inte själva prisstyrningen, men enheterna är byggda för att
        någon annan ska kunna göra det.
      </p>
      <p>
        Det finns färdiga skript med öppen källkod. För svenska elområden är <strong>shelly-elpris-se</strong> det
        som är anpassat för SE1–SE4. Det är en svensk vidareutveckling av ett finskt skript och hämtar priserna via
        tjänsten elpris.eu.
      </p>

      <h2>Vilka Shelly fungerar?</h2>
      <p>
        Enligt utvecklaren av shelly-elpris-se är skriptet främst gjort för Gen 2-enheter som Plus 1, Plus 1PM, Pro 1
        och Plug S. Nyare enheter i Gen 3 och Gen 4 stöds också, men bara om <strong>Matter är avstängt</strong>. Det
        stämmer med Shellys egen produktsida för Shelly Plug S Gen3, där det står att skript bara fungerar när Matter
        inte är aktiverat. Vill du både ha Matter och elprisstyrning i samma uttag går det alltså inte med den här
        metoden.
      </p>
      <p>
        För saker med stickpropp är ett smart uttag det enklaste. Shelly Plug S Gen3 klarar enligt Shelly upp till
        12 A och 2 500 W, men den högre siffran gäller bara resistiv last som element. Det har energimätning, så du ser
        hur mycket apparaten faktiskt drar. För sådant som är fast anslutet, till exempel varmvattenberedaren, används
        ett relä i elcentralen som Shelly Pro 1.
      </p>
      <Products ids={["shelly-plug-s-gen3", "shelly-pro-1", "shelly-pro-1pm"]} />
      <Callout title="Fast installation" tone="clay">
        <p>
          Ett relä i elcentralen, och allt annat arbete med fast installerad el, ska göras av ett registrerat
          elinstallationsföretag. Hur det går till för en beredare beskriver vi i guiden om att{" "}
          <Link href="/guider/styr-varmvattenberedaren-med-shelly">styra varmvattenberedaren med Shelly</Link>.
        </p>
      </Callout>

      <h2>Så kommer du igång</h2>
      <p>Stegen nedan bygger på projektets egen beskrivning på GitHub.</p>
      <ol>
        <li>Anslut Shelly-enheten till wifi och kontrollera att du kommer åt dess webbgränssnitt via ip-adressen.</li>
        <li>Uppdatera till senaste stabila firmware (projektet anger 1.7.1 eller senare) och välj tidszonen Europe/Stockholm.</li>
        <li>Stäng av Matter om enheten har det.</li>
        <li>Öppna Scripts i webbgränssnittet, skapa ett nytt skript och klistra in den senaste versionen av koden.</li>
        <li>Spara och starta. Konsolen visar en lokal adress, till exempel http://192.168.1.50/script/1. Kopiera den till webbläsaren.</li>
        <li>Under Setup väljer du elområde och hur många billiga timmar apparaten ska få per dygn. Styrningen är avstängd från början, så du måste aktivera den och spara.</li>
      </ol>
      <p>
        I den senaste versionen kan du också ha olika inställningar beroende på veckodag. Det finns dessutom ett
        tillägg som läser temperaturen från en Shelly H&amp;T-givare och ger fler billiga timmar när det är kallt.
      </p>

      <h2>Kvartspris och timmar</h2>
      <p>
        Sedan oktober 2025 sätts elpriset per kvart. Skriptet räknar ändå i hela timmar: priset slås ihop till ett
        snitt per timme, eftersom Shelly-enheterna har lite minne. Utvecklaren beskriver det som en övergångslösning.
        För ett element eller en avfuktare som ändå ska gå i flera timmar spelar det liten roll. Vill du veta mer
        finns guiden om <Link href="/guider/kvartspris">kvartspris</Link>.
      </p>

      <h2>Vad passar – och vad passar inte?</h2>
      <p>
        Bra kandidater är apparater som tål att stängas av mitt i och som inte behöver gå exakt när du vill: ett
        elelement i ett förråd eller garage, en avfuktare eller en batteriladdare till verktyg.
      </p>
      <p>
        Var försiktig med kyl och frys, som inte ska stå strömlösa för länge, och med disk- och tvättmaskiner. Bryter
        du strömmen mitt i ett program är det inte säkert att maskinen fortsätter när strömmen kommer tillbaka.
        Kontrollera i manualen. Ett smart uttag ska heller inte sitta utomhus om det inte är gjort för det: Shelly Plug
        S Gen3 är enligt tillverkaren avsett för -20 till 40 grader och en luftfuktighet på högst 70 procent.
      </p>

      <h2>Vad kan det ge?</h2>
      <p>
        Det beror på hur mycket apparaten drar och hur stor prisskillnaden är där du bor. Räkna så här:
      </p>
      <Callout title="Räkneexempel" tone="butter">
        <p>
          Antag att ett element på 1 000 W i garaget går 6 timmar om dygnet, alltså 6 kWh. Om skriptet flyttar de
          timmarna från dygnets genomsnittspris till de 6 billigaste timmarna, och de i snitt är 30 öre billigare per
          kWh, blir besparingen 6 × 0,30 = 1,80 kronor om dygnet. Under 150 dagar per vinter blir det 270 kronor. Byt ut
          siffrorna mot dina egna: förbrukningen ser du i uttagets energimätning och priserna för ditt elområde hos din
          elhandlare.
        </p>
      </Callout>
      <p>
        Vill du räkna på fler apparater samtidigt kan du använda <Link href="/kalkylator">kalkylatorn</Link>. Guiden om
        att <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">flytta elförbrukningen till billigare
        timmar</Link> visar vad mer i huset som går att flytta.
      </p>

      <Callout title="Tänk på" tone="mint">
        <p>
          shelly-elpris-se är ett hobbyprojekt från en privatperson. Shelly står inte bakom det och det finns ingen
          support. Skriptet behöver internet och pristjänsten för att få nya priser. Kontrollera då och då att
          apparaten faktiskt går, särskilt efter en firmwareuppdatering.
        </p>
      </Callout>

      <h2>När är Home Assistant bättre?</h2>
      <p>
        Ett skript i varje Shelly fungerar bra för en eller ett par apparater. Har du många prylar från olika
        tillverkare, eller vill du styra efter fler saker än priset, blir det enklare att samla allt på ett ställe.
        Då är <Link href="/guider/home-assistant-for-elstyrning">Home Assistant för elstyrning</Link> nästa steg.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Shelly Support:{" "}
          <a href="https://support.shelly.cloud/en/support/solutions/articles/103000095757-how-can-i-control-the-load-based-on-the-price-of-electricity-">
            How can I control the load based on the price of electricity?
          </a>
        </li>
        <li>
          Shelly: <a href="https://kb.shelly.cloud/knowledge-base/shelly-plug-s-mtr-gen3">Shelly Plug S Gen3 – tekniska data</a>
        </li>
        <li>
          Shelly: <a href="https://kb.shelly.cloud/knowledge-base/shelly-pro-1-v1">Shelly Pro 1 – tekniska data</a>
        </li>
        <li>
          shelly-elpris-se: <a href="https://github.com/Soviet9773Red/shelly-elpris-se">projektets sida på GitHub</a>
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
            q: "Behöver jag Home Assistant för att styra Shelly efter elpriset?",
            a: "Nej. Gen 2- och Gen 3-enheter kan köra ett skript som shelly-elpris-se direkt i enheten. Home Assistant behövs först om du vill styra många prylar tillsammans.",
          },
          {
            q: "Fungerar det med Matter påslaget?",
            a: "Nej. På Shelly Plug S Gen3 och andra nyare enheter fungerar skript bara när Matter är avstängt.",
          },
          {
            q: "Vad händer om internet går ner?",
            a: "Skriptet kan inte hämta nya priser utan internet. Kontrollera vad skriptet gör i det läget i dess inställningar, och använd det inte till apparater som måste gå.",
          },
        ]}
      />
    </ArticlePage>
  );
}
