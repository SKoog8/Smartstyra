import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("elomraden-se1-se4");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Ett elområde är ett område där elen handlas till samma pris på elbörsen. Sverige är indelat i fyra elområden –
          SE1, SE2, SE3 och SE4 – och gränserna går där elnätet har flaskhalsar.
        </strong>{" "}
        Det är därför en villa i Malmö kan betala flera gånger mer för elen än en villa i Luleå samma dag. I november låg
        snittpriset runt 1,85 kronor per kWh i SE3 och 2,64 kronor i SE4, enligt regeringen, medan norra Sverige låg
        under gränsen för elstöd.
      </p>

      <h2>De fyra elområdena</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Elområde</th>
              <th>Ungefär var</th>
              <th>Kännetecken</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>SE1 Luleå</td>
              <td>Norra Norrland</td>
              <td>Mycket vattenkraft, liten förbrukning. Oftast lägst pris</td>
            </tr>
            <tr>
              <td>SE2 Sundsvall</td>
              <td>Södra Norrland</td>
              <td>Vattenkraft och vindkraft. Oftast lågt pris</td>
            </tr>
            <tr>
              <td>SE3 Stockholm</td>
              <td>Svealand och norra Götaland</td>
              <td>Flest invånare, kärnkraften. Priset följer ofta söder när ledningarna är fulla</td>
            </tr>
            <tr>
              <td>SE4 Malmö</td>
              <td>Södra Götaland</td>
              <td>Mindre egen produktion, många kablar till kontinenten. Oftast högst pris</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Gränserna följer elnätet, inte läns- eller kommungränser. Vilket elområde du tillhör står ofta på elfakturan, och
        ditt nätbolag kan alltid svara. Dagens pris i ditt område ser du på sidan om{" "}
        <Link href="/elpris">elpriset i dag och i morgon</Link>.
      </p>

      <h2>Varför skiljer sig elpriset mellan norr och söder?</h2>
      <p>
        Svenska kraftnät förklarar det så här: det produceras mer el än vad som används i norr, medan södra Sverige
        använder mer än vad som produceras där. Elen förs söderut genom stamnätet, men ledningarna kan bara ta en viss
        mängd. När de är fullt utnyttjade går det inte att skicka mer, och då uppstår prisskillnader. Inom ett elområde är
        priset alltid detsamma.
      </p>
      <p>
        SE4 påverkas dessutom mer av priserna i Danmark, Tyskland och resten av kontinenten, där gaskraft ofta sätter
        priset. När gasen är dyr, som i vinter, slår det hårt mot södra Sverige. Läs mer om{" "}
        <Link href="/guider/varfor-ar-elpriset-hogt">varför elpriset är så högt i vinter</Link>.
      </p>

      <h2>Varför har Sverige elområden?</h2>
      <p>
        Sverige delades in i elområden 2011. Tidigare hanterade Svenska kraftnät trängseln genom att begränsa exporten,
        vilket bröt mot EU:s konkurrensregler. Elområdena gör det synligt var nätet begränsar överföringen. Enligt Svenska
        kraftnät är indelningen ett svenskt beslut, inte något EU har bestämt.
      </p>
      <p>
        Kan Sverige bli ett enda elområde? Svenska kraftnät bedömer att det i dag skulle bli ineffektivt och dyrt, bland
        annat eftersom det saknas tillräckligt med planerbar elproduktion i södra Sverige. En ny indelning skulle tidigast
        kunna vara på plats 2030.
      </p>

      <Callout title="Vad betyder elområdet för din elräkning?">
        <p>
          Bara spotpriset skiljer. Elhandlarens påslag, elnätsavgiften, energiskatten och momsen beror inte på elområdet.
          Med 2 000 kWh i en månad och en prisskillnad på 0,80 kronor per kWh mellan SE3 och SE4 blir skillnaden 2 000 ×
          0,80 = 1 600 kronor, plus 25 procent moms – 2 000 kronor den månaden.
        </p>
        <p>
          Elområdet avgör också om du får elstöd. Högkostnadsskyddet slår till per elområde när månadens snittpris går
          över 1,50 kronor. <Link href="/guider/elstod-hogkostnadsskydd">Så fungerar elstödet</Link>.
        </p>
      </Callout>

      <h2>Kan jag köpa el från ett billigare elområde?</h2>
      <p>
        Nej. Du betalar alltid priset i det elområde där din elmätare sitter, oavsett var elhandlaren har sitt kontor eller
        var elen produceras. Det du kan påverka är hur mycket el du använder och när. Skillnaden mellan dyra och billiga
        timmar är ofta störst i SE3 och SE4, så där ger det mest att{" "}
        <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">flytta förbrukningen till billiga timmar</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Svenska kraftnät:{" "}
          <a href="https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/fragor-och-svar-om-elomraden/">
            Frågor och svar om elområden
          </a>
        </li>
        <li>
          Svenska kraftnät:{" "}
          <a href="https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/">Elområden</a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/">
            Frågor och svar om högkostnadsskyddet för el
          </a>{" "}
          (snittpriser för november 2026)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vilket elområde bor jag i?",
            a: "Det står ofta på elfakturan och på nätbolagets Mina sidor. Gränserna följer elnätet, så om du bor nära en gräns är det säkrast att fråga nätbolaget.",
          },
          {
            q: "Varför är elen billigast i SE1?",
            a: "I norra Sverige produceras mycket mer el, främst vattenkraft, än vad som används. När ledningarna söderut är fulla blir elen kvar i norr, och priset blir lågt.",
          },
          {
            q: "Kommer elområdena att ändras?",
            a: "Svenska kraftnät utreder förutsättningarna, men bedömer att nya elområden tidigast kan vara på plats 2030, och då behöver beslut fattas under första halvan av 2028.",
          },
        ]}
      />
    </ArticlePage>
  );
}
