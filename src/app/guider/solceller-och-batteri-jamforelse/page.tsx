import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import OffertBox from "@/components/OffertBox";
import QuickPicks from "@/components/QuickPicks";
import TibberInvite from "@/components/TibberInvite";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("solceller-och-batteri-jamforelse");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Ett solcellssystem med batteri består av solpaneler, en växelriktare som gör om solelen till växelström och
          ett batteri som lagrar el till senare.
        </strong>{" "}
        Panelerna är i dag ganska lika varandra. Det som skiljer systemen åt är växelriktaren och batteriet: hur stort
        batteriet kan bli, om huset kan få el vid strömavbrott, hur lång garantin är och vilka styrsystem som kan
        ladda batteriet efter elpriset. Här jämför vi fem tillverkare som är vanliga i svenska villor: Huawei,
        Sungrow, Ferroamp, SolarEdge och Tesla.
      </p>

      <QuickPicks
        picks={[
          {
            need: "Sänka effekttopparna",
            pick: "Ferroamp",
            why: "svenskt system som balanserar faserna och kan kapa effekttoppar.",
          },
          {
            need: "Brett utbud och direkt i Tibber",
            pick: "Huawei",
            why: "batteri på 5–21 kWh med LFP-celler och upp till 15 års batterigaranti enligt Huawei.",
          },
          {
            need: "Bygga ut batteriet i små steg",
            pick: "Sungrow",
            why: "moduler om 3,2 kWh, från 6,4 upp till 25,6 kWh.",
          },
          {
            need: "Skuggat tak eller tak åt flera håll",
            pick: "SolarEdge",
            why: "optimerare vid varje panel och övervakning per panel.",
          },
          {
            need: "Ett stort batteri i en enhet",
            pick: "Tesla Powerwall 3",
            why: "13,5 kWh med inbyggd växelriktare – men kontrollera att du får en trefasig variant.",
          },
        ]}
        note="Urvalet bygger på tillverkarnas uppgifter, inte på våra tester. Fråga alltid installatören exakt vilken modell och vilka villkor offerten gäller."
      />

      <Callout title="Så har vi jämfört" tone="mint">
        <p>
          Vi har inte testat systemen. Jämförelsen bygger på tillverkarnas egna produktsidor och garantivillkor, som
          vi länkar till under Källor. Där en uppgift inte gick att bekräfta hos tillverkaren skriver vi det. Fråga
          alltid installatören om exakt vilken modell och vilka villkor offerten gäller.
        </p>
      </Callout>

      <h2>Fem system sida vid sida</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>System</th>
              <th>Batteri</th>
              <th>Kemi</th>
              <th>Reservkraft</th>
              <th>Batterigaranti</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Huawei SUN2000-MAP0 + LUNA2000-S1</td>
              <td>5–21 kWh per växelriktare, moduler om 5 eller 7 kWh</td>
              <td>LFP</td>
              <td>Med tillbehöret SmartGuard</td>
              <td>Upp till 15 år enligt Huawei</td>
            </tr>
            <tr>
              <td>Sungrow SH-T + SBR</td>
              <td>6,4–25,6 kWh, moduler om 3,2 kWh</td>
              <td>LFP</td>
              <td>Inbyggd växling till ödrift</td>
              <td>Se Sungrows villkor</td>
            </tr>
            <tr>
              <td>Ferroamp EnergyHub + ESO</td>
              <td>10–30 kWh för villa</td>
              <td>LFP</td>
              <td>Separat reservkraftprodukt</td>
              <td>5–10 år enligt Ferroamp</td>
            </tr>
            <tr>
              <td>SolarEdge Home Hub + Home Battery 48V</td>
              <td>Moduler om cirka 4,6 kWh</td>
              <td>Se datablad</td>
              <td>Finns i Home Hub med backup</td>
              <td>10 år</td>
            </tr>
            <tr>
              <td>Tesla Powerwall 3</td>
              <td>13,5 kWh per enhet</td>
              <td>Se datablad</td>
              <td>Ja</td>
              <td>10 år</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        LFP står för litiumjärnfosfat, en batterikemi som anses termiskt stabil och tålig. Garantin gäller ofta på
        villkor – till exempel att batteriet är uppkopplat mot tillverkarens molntjänst – så läs villkoren, inte bara
        antalet år.
      </p>

      <h2>Huawei</h2>
      <p>
        Huawei är ett av de vanligaste valen i Sverige. Den nuvarande hybridväxelriktaren för villor, SUN2000-MAP0,
        finns från 5 till 12 kW, är trefasig och har en maxverkningsgrad på upp till 98,6 procent enligt Huawei.
        Batteriet LUNA2000-S1 byggs av moduler på 5 eller 7 kWh, från 5 upp till 21 kWh per växelriktare, med
        LFP-celler. Huawei anger upp till 15 års garanti på batteriet, med hänvisning till garantibrevet. Reservkraft
        vid strömavbrott kräver tillbehöret SmartGuard. Huawei kan kopplas direkt till Tibber och har inbyggd peak
        shaving, se <Link href="/guider/sank-effektavgiften-tibber-hembatteri">guiden om att sänka effekttopparna</Link>.
      </p>

      <h2>Sungrow</h2>
      <p>
        Sungrows trefasiga hybridväxelriktare SH-T finns från 5 till 12 kW, med upp till 98 procents
        verkningsgrad enligt Sungrow, och klarar dubbelt så mycket panelyta som växelriktarens effekt (200 procent
        DC/AC). Batteriet SBR byggs av moduler på 3,2 kWh, från 6,4 till 25,6 kWh, och går att bygga ut senare.
        Sungrow anger att hela kapaciteten går att använda. Växelriktaren kan gå över till ödrift vid strömavbrott.
        Garantin framgår inte av produktsidan – fråga installatören och läs Sungrows villkor. I Tibber finns Sungrow
        än så länge i beta.
      </p>

      <h2>Ferroamp</h2>
      <p>
        Ferroamp är ett svenskt företag med ett annorlunda upplägg. EnergyHub på 14 kW för villor kopplar ihop
        solceller och batteri på likströmssidan, med optimerare för solsträngarna (SSO) och för batteriet (ESO).
        EnergyHub balanserar dessutom aktivt belastningen mellan faserna och kan kapa effekttoppar, vilket kan
        sänka <Link href="/guider/effektavgift">effektavgiften</Link>.
        Batteriet för villor är 10–30 kWh med LFP-celler, och Ferroamp anger 5–10 års garanti beroende på batteri.
        För reservkraft har Ferroamp en separat produkt.
      </p>

      <h2>SolarEdge</h2>
      <p>
        SolarEdge bygger på optimerare vid varje panel, vilket ger övervakning per panel och enligt SolarEdge mer el
        när delar av taket skuggas. För trefasiga villor är det Home Hub-växelriktaren och Home Battery 48V som gäller, med
        moduler på cirka 4,6 kWh. SolarEdge lämnar 10 års garanti på batteriet, på villkor att det är anslutet till
        en godkänd SolarEdge-växelriktare och till SolarEdges övervakningsportal. Vi kunde inte läsa SolarEdges
        svenska datablad direkt, så kontrollera maxkapacitet och kemi i offerten. SolarEdge kan kopplas direkt till
        Tibber.
      </p>

      <h2>Tesla Powerwall 3</h2>
      <p>
        Powerwall 3 är ett batteri på 13,5 kWh med inbyggd växelriktare, och Tesla anger 10 års garanti på sin
        svenska sida. Garantins längd är kopplad till att batteriet är uppkopplat mot internet. Den första versionen
        är enfasig. En trefasig variant, Powerwall 3P, har börjat säljas i flera europeiska länder under 2026 – fråga
        Tesla eller en certifierad installatör om den finns i Sverige när du ska köpa. De flesta svenska villor har
        trefas, och ett enfasigt batteri kan inte jämna ut effekten på alla tre faserna.
      </p>

      <h2>Vilket system passar dig?</h2>
      <ul>
        <li>
          <strong>Vill du sänka effektavgiften eller huvudsäkringen:</strong> titta på system med peak shaving och
          fasbalansering, som Ferroamp och Huawei.
        </li>
        <li>
          <strong>Skuggat tak eller tak åt flera håll:</strong> optimerare per panel, som hos SolarEdge, kan ge mer
          el. Fråga installatören om det gör skillnad på just ditt tak.
        </li>
        <li>
          <strong>Vill du ha reservkraft:</strong> kontrollera vilka tillbehör som krävs och att de ingår i offerten.
        </li>
        <li>
          <strong>Vill du låta batteriet styras efter elpriset:</strong> kontrollera att systemet fungerar med den
          styrning du vill använda. Läs <Link href="/guider/smart-styrning-hembatteri">guiden om smart styrning av
          hembatteriet</Link>.
        </li>
      </ul>

      <Callout title="Räkneexempel: vad är en kWh lagring värd?" tone="butter">
        <p>
          Antag ett batteri på 10 kWh som på sommaren laddas med solel som annars skulle ha sålts för 30 öre per kWh
          och i stället används på kvällen, när köpt el med skatt och nätavgift kostar 1,50 kronor. Varje full cykel
          sparar då 10 × (1,50 − 0,30) = 12 kronor. Med 150 sådana dagar om året blir det 1 800 kronor. Byt ut
          siffrorna mot dina egna priser – och kom ihåg att batteriet står mer still på vintern om det inte styrs
          efter elpriset.
        </p>
      </Callout>

      <h2>Installation och grönt avdrag</h2>
      <p>
        Solceller och batteri ska installeras av ett registrerat elinstallationsföretag. Skattereduktionen för grön
        teknik är 15 procent av arbete och material för solceller och 50 procent för ett batteri som lagrar egen
        solel. Ett batteri utan egen elproduktion ger inte rätt till reduktionen. Läs mer i{" "}
        <Link href="/guider/solceller-och-batteri">guiden om solceller och batteri</Link> och kontrollera
        aktuella regler hos Skatteverket.
      </p>

      <TibberInvite />

      <OffertBox kind="solceller" />

      <h2>Källor</h2>
      <ul>
        <li>
          Huawei: <a href="https://solar.huawei.com/en/products/sun2000-5-12k-map0/specs/">SUN2000-5-12K-MAP0</a> och{" "}
          <a href="https://solar.huawei.com/en/products/luna2000-7-14-21-s1/">LUNA2000-S1</a>
        </li>
        <li>
          Sungrow:{" "}
          <a href="https://www.sungrowpower.com/en/products/residential-energy-storage-system/sht-5-6-8-10-12">SH5–12T</a>{" "}
          och{" "}
          <a href="https://www.sungrowpower.com/en/products/Residential-Energy-Storage-System/B-SBR064-096-128-160-192-224-256">SBR-batteriet</a>
        </li>
        <li>
          Ferroamp: <a href="https://ferroamp.com/produkter/energyhub/">EnergyHub</a> och{" "}
          <a href="https://ferroamp.com/produkter/batteri/">Batteri</a>
        </li>
        <li>
          SolarEdge:{" "}
          <a href="https://knowledge-center.solaredge.com/sites/kc/files/solarEdge-home-battery-48v-brochure_swe.pdf">Home Battery 48V (broschyr)</a>
        </li>
        <li>
          Tesla: <a href="https://www.tesla.com/sv_SE/powerwall/design">Powerwall</a>
        </li>
        <li>
          Tibber: <a href="https://tibber.com/se/solcellsbatteri">Solcellsbatteri</a>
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
            q: "Vilket solcellsbatteri är bäst i test?",
            a: "Vi har inte testat systemen själva. Utifrån tillverkarnas uppgifter skiljer de sig mest i batteristorlek, reservkraft, garantivillkor och vilka styrsystem de fungerar med – välj efter vad du vill att batteriet ska göra.",
          },
          {
            q: "Kan jag bygga ut batteriet senare?",
            a: "Ofta ja, eftersom de flesta batterier är modulära. Kontrollera hur stort batteriet kan bli med din växelriktare och om nya moduler kan blandas med äldre.",
          },
          {
            q: "Får jag el vid strömavbrott med solceller och batteri?",
            a: "Bara om systemet har reservkraft. Ofta krävs ett tillbehör eller en särskild version av växelriktaren, så fråga efter det i offerten.",
          },
        ]}
      />
    </ArticlePage>
  );
}
