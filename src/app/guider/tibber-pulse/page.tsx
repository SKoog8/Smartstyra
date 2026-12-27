import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { Products } from "@/components/ProductCard";
import TibberInvite from "@/components/TibberInvite";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("tibber-pulse");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Tibber Pulse är en liten dosa som du kopplar till elmätaren och som visar husets elförbrukning i realtid i
        Tibber-appen.</strong> Du installerar den själv, utan elektriker, och den fungerar även utan elavtal hos Tibber.
        Störst nytta har du av den om du har elbil, solceller eller vill hitta det som drar el i onödan.
      </p>

      <h2>Vad gör Tibber Pulse?</h2>
      <ul>
        <li>
          <strong>Förbrukning i realtid.</strong> I stället för att se förbrukningen timme för timme dagen efter ser du
          den direkt. Sätt på ugnen och se kurvan stiga.
        </li>
        <li>
          <strong>Hittar eltjuvar.</strong> Med realtidsdata är det lätt att se grundlasten – det huset drar när ingen gör
          något – och hitta apparater som drar i onödan.{" "}
          <Link href="/guider/mat-din-elforbrukning">Så mäter du förbrukningen</Link>.
        </li>
        <li>
          <strong>Skyddar säkringen.</strong> Med lastbalansering sänker Tibber laddeffekten till elbilen när resten av
          huset drar mycket, så att huvudsäkringen inte går. Det kräver en laddbox som är kopplad till Tibber-appen.{" "}
          <Link href="/guider/smart-laddning-elbil-tibber">Så laddar du elbilen smart</Link>.
        </li>
        <li>
          <strong>Håller nere effekttoppar.</strong> Effektlarmet varnar när du närmar dig en gräns du har satt.
          Effektkontroll sänker eller pausar elbilens laddning automatiskt vid gränsen, men kräver elavtal hos Tibber.
        </li>
        <li>
          <strong>Solel.</strong> Har du solceller visar Pulse även när du skickar ut el på nätet.{" "}
          <Link href="/guider/solceller-och-batteri">Så får du ut mest av solelen</Link>.
        </li>
      </ul>

      <h2>Pulse P1 eller Pulse HAN – vilken ska du ha?</h2>
      <p>
        De två vanliga varianterna gör samma sak. Vilken du behöver beror på kontakten i din elmätare. Titta på porten – den sitter
        oftast bakom en lucka på mätaren:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Variant</th>
              <th>Kontakt</th>
              <th>Känns igen på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pulse P1</td>
              <td>RJ12</td>
              <td>En liten port, ungefär som ett gammalt telefonuttag</td>
            </tr>
            <tr>
              <td>Pulse HAN</td>
              <td>RJ45</td>
              <td>Samma storlek som en vanlig nätverkskabel</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Är du osäker kan ditt nätbolag berätta vilken mätare du har. Tibber har också Pulse KM, som är gjord för vissa
        Kamstrup-mätare (OMNIPOWER). Kontrollera din mätarmodell hos Tibber innan du beställer.
      </p>

      <h2>Installera Tibber Pulse steg för steg</h2>
      <ol>
        <li>
          <strong>Aktivera HAN-porten.</strong> Porten är avstängd från början. Be ditt nätbolag aktivera den – det är
          kostnadsfritt och går ofta att göra på deras Mina sidor.{" "}
          <Link href="/guider/aktivera-han-porten">Så aktiverar du HAN-porten</Link>.
        </li>
        <li>
          <strong>Börja i appen.</strong> Gå till Power-ups och välj Tibber Pulse. Ordningen skiljer sig mellan
          modellerna, så följ stegen som visas.
        </li>
        <li>
          <strong>Sätt i Pulse.</strong> Pulse får ström från mätaren. Med vissa äldre mätare behöver P1-modellen kopplas till en
          extern strömkälla med en micro-USB-kabel under installationen. Den kabeln följer inte med.
        </li>
        <li>
          <strong>Koppla till wifi</strong> i Tibber-appen. Pulse behöver ett nät på 2,4 GHz och fungerar inte på 5 GHz. Täckningen vid elmätaren behöver vara god – ligger mätaren i
          ett skåp utomhus kan det behövas en wifi-förstärkare.
        </li>
      </ol>

      <p>
        Lyser inte lampan? Kontrollera att porten är aktiverad och att kabeln sitter i. Hjälper inte det kan du prova med
        ström via USB, eftersom vissa mätare inte ger tillräckligt med ström.
      </p>

      <h2>Fungerar Tibber Pulse utan Tibber-avtal?</h2>
      <p>Ja, men du får inte alla funktioner. Så här skiljer det sig enligt Tibber:</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Funktion</th>
              <th>Utan elavtal</th>
              <th>Med elavtal</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Förbrukning i realtid</td><td>Ja</td><td>Ja</td></tr>
            <tr><td>Historik</td><td>Senaste 24 timmarna</td><td>All historik</td></tr>
            <tr><td>Effektlarm</td><td>Ja</td><td>Ja</td></tr>
            <tr><td>Effektkontroll för elbilen</td><td>Nej</td><td>Ja</td></tr>
            <tr><td>Smartladdning med sol</td><td>Nej</td><td>Ja</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        I Tibbers butik kostade Pulse P1 1 395 kronor utan elavtal och 995 kronor med, när vi kontrollerade den 27 december
        2026.
      </p>
      <p>
        Är du inte Tibber-kund och bara vill se förbrukningen i
        realtid finns andra HAN-läsare, bland annat sådana som fungerar direkt med Home Assistant och Homey. Har du redan en Pulse kan du också{" "}
        <Link href="/guider/tibber-pulse-i-home-assistant">koppla den till Home Assistant</Link>.
      </p>
      <Products ids={["tibber-pulse-p1"]} />

      <Callout title="Behöver du en?">
        <p>
          <strong>Ja, om</strong> du har elbil och vill ladda snabbt utan att säkringen går, eller vill hitta vad som
          drar el i huset – eller om ditt nätbolag har <Link href="/guider/effektavgift">effektavgift</Link>.{" "}
          <strong>Troligen inte, om</strong> du bara vill se din förbrukning ungefär – det räcker ofta
          med timvärdena i elhandlarens app.
        </p>
      </Callout>

      <TibberInvite />

      <h2>Källor</h2>
      <ul>
        <li>
          Tibber Store: <a href="https://tibber.com/se/store/produkt/pulse-p1">Tibber Pulse P1</a>
        </li>
        <li>
          Tibber Support:{" "}
          <a href="https://support.tibber.com/hc/sv/articles/48350449658641-Installera-Tibber-Pulse">Installera Tibber Pulse</a>
        </li>
        <li>
          Energimarknadsinspektionen: <a href="https://ei.se/bransch/matning-av-el/funktionskrav-elmatare">Funktionskrav elmätare</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kan jag installera Tibber Pulse själv?",
            a: "Ja. Du kopplar den till elmätarens port med kabeln som följer med och följer stegen i Tibber-appen. Du behöver ingen elektriker, men nätbolaget kan behöva aktivera porten först.",
          },
          {
            q: "Hur ofta uppdateras förbrukningen?",
            a: "Pulse läser av mätaren med några sekunders mellanrum, så förbrukningen i appen ligger mycket nära realtid.",
          },
          {
            q: "Kostar det att aktivera HAN-porten?",
            a: "Nej. Nätbolagen aktiverar porten kostnadsfritt när du ber om det.",
          },
          {
            q: "Fungerar Pulse med alla elmätare?",
            a: "Den fungerar med mätare som har en HAN-port, vilket de nya elmätarna i Sverige har. Välj Pulse P1 eller Pulse HAN beroende på vilken kontakt din mätare har.",
          },
        ]}
      />
    </ArticlePage>
  );
}
