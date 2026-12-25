import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("aktivera-han-porten");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          HAN-porten är ett uttag på elmätaren som skickar ut din elanvändning i realtid till en läsare som du själv
          kopplar in.
        </strong>{" "}
        Nätbolagen kallar den ofta lokalt kundgränssnitt, P1-port eller anslutningsport. Porten är avstängd från början,
        men hos de tre stora nätbolagen slår du på den själv på några minuter. Därefter kan en realtidsmätare som Tibber
        Pulse eller en läsare i Home Assistant styra laddbox, värmepump och batteri efter vad huset drar just nu.
      </p>

      <h2>Så aktiverar du HAN-porten hos de stora nätbolagen</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nätbolag</th>
              <th>Var du aktiverar</th>
              <th>Uppgifter från bolaget</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ellevio</td>
              <td>Mina sidor för privatkunder, under din elanläggning</td>
              <td>Sagemcom-mätare och Kaifa MA304H4E följer den svenska branschstandarden</td>
            </tr>
            <tr>
              <td>Vattenfall Eldistribution</td>
              <td>Mina sidor › Inställningar › Anslutningsport, klicka Aktivera</td>
              <td>Aktiveringen kan ta upp till två dagar. Porten är en P1-port med RJ12-kontakt</td>
            </tr>
            <tr>
              <td>E.ON Energidistribution</td>
              <td>Mitt E.ON eller E.ON-appen, under elnätsavtalet</td>
              <td>RJ12-kontakt enligt branschrekommendationen, upp till 27 olika värden på trefasmätaren</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Ellevio</h2>
      <p>
        Ellevio skriver att du aktiverar det lokala kundgränssnittet själv på Mina sidor. Där finns också uppgifter om
        vilken mätare du har. Det spelar roll, eftersom Ellevios Sagemcom-mätare och Kaifa-modellen MA304H4E följer den
        svenska branschstandarden, medan Ellevios övriga Kaifa-mätare följer den norska. Kontrollera därför att läsaren
        du köper stöder din mätare innan du beställer.
      </p>

      <h2>Vattenfall Eldistribution</h2>
      <p>
        Hos Vattenfall heter porten anslutningsport. Logga in på Mina sidor och gå till Inställningar och
        Anslutningsport. Där finns en informationsruta, och du klickar på Aktivera. Vattenfall skriver att det kan ta
        upp till två dagar innan aktiveringen är genomförd i systemet, så vänta med att felsöka läsaren tills dess.
      </p>

      <h2>E.ON</h2>
      <p>I appen gör du så här:</p>
      <ol>
        <li>Logga in och tryck på Mer längst ner.</li>
        <li>Välj Avtal och sedan Elnätsavtal.</li>
        <li>Skrolla till rubriken HAN-port och slå på reglaget. När det är grönt är porten aktiverad.</li>
      </ol>
      <p>
        På webben loggar du in på Mitt E.ON, väljer Mina avtal och öppnar elnätsavtalet. Under Din anläggning finns
        HAN-port, där du väljer Aktivera HAN-port och sparar. E.ON beskriver också var porten sitter: på enfasmätaren
        bakom en lucka nere till höger, på trefasmätaren nere till vänster. Luckan öppnar du genom att trycka in den.
      </p>

      <h2>Andra nätbolag</h2>
      <p>
        Många kommunala nätbolag har egna rutiner. Leta efter HAN-port, lokalt
        kundgränssnitt eller kundport på bolagets Mina sidor. Hittar du inget där kan du kontakta kundtjänsten och be
        dem aktivera porten. Fråga samtidigt vilken mätare du har, så att du kan välja en läsare som fungerar med den.
      </p>
      <Callout title="Innan du köper en läsare" tone="butter">
        <p>
          Läsaren kopplas in i porten med en kabel och behöver ingen elinstallation. Öppna aldrig själva mätarskåpet
          eller plomberingen. Ska något i elcentralen ändras, till exempel för en laddbox eller ett batteri, gör det
          ett registrerat elinstallationsföretag.
        </p>
      </Callout>

      <h2>Läsaren får ingen data</h2>
      <p>Det vanligaste skälet är att aktiveringen inte är klar. Gå igenom det här i tur och ordning:</p>
      <ol>
        <li>Kontrollera på Mina sidor eller i appen att porten står som aktiverad.</li>
        <li>Ge det tid. Hos Vattenfall kan det dröja upp till två dagar.</li>
        <li>
          Kontrollera att läsaren stöder din mätare och den standard den följer. Hos Ellevio följer vissa
          Kaifa-mätare den norska standarden i stället för den svenska.
        </li>
        <li>Dra ur läsaren och sätt i den igen, och kontrollera att kabeln sitter i rätt uttag.</li>
      </ol>

      <h2>Vad du kan göra med porten</h2>
      <ul>
        <li>
          Se elanvändningen sekund för sekund i en app, och hitta det som drar mest. Läs mer om{" "}
          <Link href="/guider/tibber-pulse">Tibber Pulse</Link>.
        </li>
        <li>
          Läsa värdena i Home Assistant och styra laddboxen så att huvudsäkringen inte löser ut. Se{" "}
          <Link href="/guider/tibber-pulse-i-home-assistant">Tibber Pulse i Home Assistant</Link>.
        </li>
        <li>
          Följa förbrukningen per kvart, vilket spelar roll när elen prissätts per kvart. Se guiden om{" "}
          <Link href="/guider/kvartspris">kvartspris</Link>.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Ellevio:{" "}
          <a href="https://www.ellevio.se/elmatare/aktivera-lokalt-kundgranssnitt-han-port/">
            Aktivera lokalt kundgränssnitt (HAN-port)
          </a>{" "}
          (uppdaterad 20 april 2026)
        </li>
        <li>
          Vattenfall Eldistribution:{" "}
          <a href="https://www.vattenfalleldistribution.se/elnatsanslutning/smarta-elmatare/fragor-och-svar-om-matarbytet/">
            Frågor och svar om mätarbytet
          </a>
        </li>
        <li>
          E.ON: <a href="https://www.eon.se/el/elnat/sa-fungerar-din-smarta-elmatare">Så fungerar din smarta elmätare</a>
        </li>
        <li>
          Energiföretagen:{" "}
          <a href="https://www.energiforetagen.se/forlag/elnat/branschrekommendation-for-lokalt-kundgranssnitt-for-elmatare/">
            Branschrekommendation för lokalt kundgränssnitt för elmätare
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kostar det att aktivera HAN-porten?",
            a: "Hos Ellevio, Vattenfall och E.ON aktiverar du porten själv på Mina sidor eller i appen. Du betalar bara för läsaren du kopplar in.",
          },
          {
            q: "Hur lång tid tar aktiveringen?",
            a: "Vattenfall skriver upp till två dagar. Hos andra bolag kan det gå fortare eller ta längre tid, så vänta innan du felsöker läsaren.",
          },
          {
            q: "Är HAN-port och P1-port samma sak?",
            a: "Båda är namn på mätarens lokala kundgränssnitt. Den svenska branschstandarden bygger på IEC-standard och delvis på den nederländska P1-standarden, med RJ12-kontakt.",
          },
        ]}
      />
    </ArticlePage>
  );
}
