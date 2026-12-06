import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import OffertBox from "@/components/OffertBox";
import QuickPicks from "@/components/QuickPicks";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("basta-laddboxen-jamforelse");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En laddbox är en fast installerad laddningspunkt för elbilen som kommunicerar med bilen och kan styras från
          en app.
        </strong>{" "}
        Söker du på ”bäst i test” hittar du många listor, men för en villa avgör tre saker mer än märket: om boxen
        kan hålla huset under huvudsäkringen, om den kan ladda på billiga kvartar och om den fungerar med det
        styrsystem du vill använda. Här jämför vi fem vanliga tillverkare i Sverige – Easee, Zaptec, GARO, Charge
        Amps och Wallbox – utifrån just det.
      </p>

      <QuickPicks
        picks={[
          {
            need: "Elvärme och liten huvudsäkring",
            pick: "Easee Charge Up",
            why: "kompakt med allt inbyggt, och lastbalansering via elmätarens P1-port med tillbehöret Equalizer.",
          },
          {
            need: "Förmånsbil eller framtidssäker",
            pick: "Zaptec Go 2",
            why: "MID-certifierad mätare och hårdvarustöd för ISO 15118.",
          },
          {
            need: "Jordfelsbrytare typ B inbyggd",
            pick: "Charge Amps Dawn",
            why: "har både typ B och MID-mätare, och lastbalanserar med strömtänger om P1-porten inte går att använda.",
          },
          {
            need: "Svagt wifi vid garaget",
            pick: "GARO Entity Pro",
            why: "har både 4G och nätverksuttag, och finns med uttag eller fast kabel.",
          },
          {
            need: "Fast kabel och minsta möjliga box",
            pick: "Wallbox Pulsar Max",
            why: "1,3 kilo, men kräver en extern jordfelsbrytare typ A i elcentralen.",
          },
        ]}
        note="Urvalet bygger på tillverkarnas produktblad, inte på våra tester. Hur lastbalanseringen löses i just din elcentral betyder mer än märket."
      />

      <Callout title="Så har vi jämfört" tone="mint">
        <p>
          Vi har inte testat de här laddboxarna hemma. Jämförelsen bygger på tillverkarnas egna produktblad och
          supportsidor, som vi länkar till under Källor. Uppgifterna gäller de modeller som tillverkarna marknadsför
          för hemmaladdning i december 2026. Kontrollera alltid aktuell specifikation innan du beställer.
        </p>
      </Callout>

      <h2>Fem laddboxar sida vid sida</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Modell</th>
              <th>Max effekt</th>
              <th>Kabel eller uttag</th>
              <th>Lastbalansering</th>
              <th>Garanti</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Easee Charge Up</td>
              <td>22 kW (3-fas), 7,4 kW (1-fas)</td>
              <td>Typ 2-uttag</td>
              <td>Tillbehöret Equalizer</td>
              <td>5 år</td>
            </tr>
            <tr>
              <td>Zaptec Go 2</td>
              <td>22 kW (3-fas), 7,4 kW (1-fas)</td>
              <td>Typ 2-uttag</td>
              <td>Tillbehöret Sense</td>
              <td>Se Zaptecs villkor</td>
            </tr>
            <tr>
              <td>GARO Entity Pro</td>
              <td>Upp till 32 A per fas</td>
              <td>Uttag eller fast kabel (5 eller 8 m)</td>
              <td>Inbyggd funktion, kräver mätning</td>
              <td>5 år</td>
            </tr>
            <tr>
              <td>Charge Amps Dawn</td>
              <td>22 kW</td>
              <td>Typ 2-uttag</td>
              <td>Tillbehöret Amp Guard</td>
              <td>5 år</td>
            </tr>
            <tr>
              <td>Wallbox Pulsar Max</td>
              <td>7,4, 11 eller 22 kW beroende på version</td>
              <td>Fast kabel (5 m, 7 m som tillval)</td>
              <td>Tillbehöret Power Boost (energimätare)</td>
              <td>5 år vid köp från oktober 2025</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Alla fem tillverkarna finns med bland Tibbers integrerade laddare för smart laddning. Effekten i tabellen är vad boxen klarar – bilen och din elanläggning sätter ofta en
        lägre gräns. Läs mer om hur mycket effekt du behöver i{" "}
        <Link href="/guider/valj-laddbox">guiden om att välja laddbox</Link>.
      </p>

      <h2>Easee Charge Up</h2>
      <p>
        Liten och lätt, 1,5 kilo, med wifi, Bluetooth och inbyggt mobilmodem (LTE Cat M1). Easee anger inbyggd
        jordfelsbrytare typ A och skydd mot likströmsfel (6 mA). Den stöder OCPP 1.6J via Easees moln. För lastbalansering och laddning med solelöverskott krävs Easee
        Equalizer, som läser av elmätaren. Easee lämnar fem års garanti.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha en kompakt box med allt inbyggt och kan tänka dig att köpa till
        Equalizer.
      </p>

      <h2>Zaptec Go 2</h2>
      <p>
        Ungefär lika liten som Easee, 1,6 kilo, med wifi, 4G och en liten skärm. Zaptec anger en MID-certifierad
        energimätare, skydd mot likströmsfel (6 mA) och hårdvarustöd för ISO 15118, standarden som behövs för
        framtida funktioner som Plug &amp; Charge och dubbelriktad laddning. Den kan köras över OCPP 1.6J och har
        öppet API. Lastbalansering görs med Zaptec Sense, som i Sverige läser elmätarens P1-port. Zaptec skriver att
        laddning med solelöverskott via Sense ännu bara finns i några länder utanför Sverige.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha en framtidssäkrad box med MID-mätare, till exempel för att kunna
        redovisa laddningen av en förmånsbil.
      </p>

      <h2>GARO Entity Pro</h2>
      <p>
        GARO är svenskt och Entity-serien är utvecklad i Sverige. Entity Pro finns både med uttag och med fast kabel
        och har wifi, inbyggt 4G och Ethernet-uttag – bra om wifi är svagt vid garaget. Den har inbyggd energimätare,
        med en synlig MID-mätare som tillval, OCPP och öppet API. Dynamisk lastbalansering är inbyggd men kräver
        mätning av husets förbrukning. GARO lämnar fem års garanti på Entity.
      </p>
      <p>
        <strong>Passar dig som</strong> vill välja mellan kabel och uttag, eller behöver en trådbunden
        nätverksanslutning.
      </p>

      <h2>Charge Amps Dawn</h2>
      <p>
        Dawn är tyngre, drygt 4 kilo, men har mycket inbyggt: jordfelsbrytare typ B, MID-certifierad mätare, wifi, 4G
        med medföljande SIM-kort och två nätverksuttag. Charge Amps anger hårdvarustöd för ISO 15118 och OCPP 1.6J.
        Lastbalansering och laddning med solel (Green Charging) görs med tillbehöret Amp Guard, som mäter med tre
        strömtänger i elcentralen i stället för via elmätaren. Charge Amps lämnar fem års garanti.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha jordfelsbrytare typ B inbyggd, eller saknar en elmätare med P1-port
        som går att använda.
      </p>

      <h2>Wallbox Pulsar Max</h2>
      <p>
        Den minsta i jämförelsen, 1,3 kilo, med fast kabel och wifi och Bluetooth. Den finns i versioner för 7,4,
        11 eller 22 kW. Funktionerna Power Boost (lastbalansering) och Eco-Smart (laddning med solel) kräver en
        separat energimätare från Wallbox. Notera att Wallbox anger att en <strong>extern jordfelsbrytare typ A</strong>{" "}
        krävs – boxen har bara skydd mot likströmsfel inbyggt. Garantin är fem år för boxar köpta från oktober 2025.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha fast kabel och en liten box, och har elinstallatören med på att
        jordfelsbrytaren ska sitta i centralen.
      </p>

      <h2>Vilken ska du välja?</h2>
      <p>Det finns ingen laddbox som är bäst för alla. Utgå från ditt hus:</p>
      <ul>
        <li>
          <strong>Elvärme eller värmepump och 16–20 A huvudsäkring:</strong> välj en box där lastbalanseringen är
          enkel att lösa i just din elcentral – via P1-porten (Easee, Zaptec) eller strömtänger (Charge Amps). Se{" "}
          <Link href="/guider/lastbalansering-och-effektvakt">guiden om lastbalansering</Link>.
        </li>
        <li>
          <strong>Solceller:</strong> kontrollera att laddning med solelöverskott faktiskt fungerar i Sverige med
          boxen och mätaren du väljer. Det skiljer sig mellan tillverkarna.
        </li>
        <li>
          <strong>Tibber eller annan styrning:</strong> alla fem finns hos Tibber, men har du annat elavtal är OCPP
          och tillverkarens egen elprisstyrning viktigare. Se{" "}
          <Link href="/guider/ladda-elbilen-smart-utan-tibber">guiden om smart laddning utan Tibber</Link>.
        </li>
        <li>
          <strong>Förmånsbil:</strong> välj en box med MID-certifierad mätare om arbetsgivaren behöver underlag.
        </li>
      </ul>

      <Callout title="Räkneexempel: vad smart laddning kan spara" tone="butter">
        <p>
          Antag att bilen laddar 2 700 kWh om året och att snittpriset under de billigaste nattkvartarna är 30 öre
          lägre än under kvällen när du kommer hem. Då blir skillnaden 2 700 × 0,30 = 810 kronor om året. Byt ut
          siffrorna mot din egen körning och prisskillnaden i ditt elområde – och prova{" "}
          <Link href="/kalkylator">kalkylatorn</Link>. Skillnaden mellan märkena är oftast mindre än skillnaden
          mellan att ladda smart och inte.
        </p>
      </Callout>

      <h2>Installation och grönt avdrag</h2>
      <p>
        Laddboxen ska installeras av ett registrerat elinstallationsföretag. Skatteverket ger skattereduktion för
        grön teknik med 50 procent av arbete och material för en laddningspunkt, högst 50 000 kronor per person och
        år. Be om offerter där samma box och samma tillbehör ingår, så att du jämför lika med lika – tillbehör för
        lastbalansering kan stå för en stor del av skillnaden.
      </p>

      <OffertBox kind="laddbox" />

      <h2>Källor</h2>
      <ul>
        <li>
          Easee: <a href="https://easee.com/en/products/ev-chargers/charge-up/">Charge Up</a>
        </li>
        <li>
          Zaptec:{" "}
          <a href="https://help.zaptec.com/objects/sa-migration-assets/aaffa4be-5f88-4e9a-9a9e-c16298de05c7/5f8bcbfdd98daba49d05067a675049ecfd3c196ebd2e533875bc898071d12596.pdf">
            Produktblad Zaptec Go 2
          </a>{" "}
          och <a href="https://www.zaptec.com/charging-solutions/zaptec-sense">Zaptec Sense</a>
        </li>
        <li>
          GARO: <a href="https://www.garo.se/en/products/wallbox/entity-pro">GARO Entity Pro</a> och{" "}
          <a href="https://www.garo.se/sv/losningar/elbilsladdning-villa/garanti-och-trygghetsforsakring">Garanti på GARO Entity</a>
        </li>
        <li>
          Charge Amps: <a href="https://www.chargeamps.com/product/charge-amps-dawn/">Charge Amps Dawn</a> och{" "}
          <a href="https://www.chargeamps.com/product/charge-amps-amp-guard/">Amp Guard</a>
        </li>
        <li>
          Wallbox:{" "}
          <a href="https://support.wallbox.com/wp-content/uploads/ht_kb/2023/05/EN_20230428_DS_PulsarMax.pdf">Datablad Pulsar Max</a>{" "}
          och <a href="https://support.wallbox.com/en/knowledge-base/pulsar-max-products-overview/">Pulsar Max – produktöversikt och garanti</a>
        </li>
        <li>
          Tibber: <a href="https://tibber.com/se/smartladdning">Smartladdning</a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/gronteknik.4.676f4884175c97df4192860.html">Grön teknik</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vilken laddbox är bäst i test?",
            a: "Det beror på huset. Vi har inte testat laddboxarna själva, men utifrån tillverkarnas uppgifter är skillnaderna störst i hur lastbalanseringen löses, om jordfelsbrytaren är inbyggd och om det finns MID-mätare.",
          },
          {
            q: "Behöver jag lastbalansering?",
            a: "Har du elvärme, värmepump eller en liten huvudsäkring är det ofta värt det. Utan lastbalansering kan säkringen lösa ut när bilen laddar samtidigt som huset drar mycket.",
          },
          {
            q: "Fast kabel eller uttag?",
            a: "Fast kabel är alltid på plats. Ett Typ 2-uttag låter dig använda olika kablar, till exempel om någon i familjen har en bil med annat kontaktdon.",
          },
        ]}
      />
    </ArticlePage>
  );
}
