import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("byta-elpanna-mot-varmepump");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att byta elpanna eller oljepanna mot värmepump är att låta en värmepump värma husets vattenburna element och
          varmvattnet, i stället för att göra värmen direkt av el eller olja.
        </strong>{" "}
        En elpanna ger ungefär en kilowattimme värme per kilowattimme el. En värmepump hämtar det mesta av värmen ur
        berget, marken eller luften och använder el bara för att flytta den. Därför är det en av de åtgärder som kan
        sänka elräkningen mest i ett hus med panna. Här är hur du räknar på ditt eget hus och vad du ska tänka på innan
        du skriver på en offert.
      </p>

      <h2>Hur mycket mindre el drar en värmepump än en elpanna?</h2>
      <p>
        Energimyndigheten skriver att en elpanna är mellan fyra och fem gånger mindre effektiv än en bergvärmepump, och
        att elpannor hamnar i klass D på energimärkningen för rumsuppvärmning. Bergvärmepumpar ligger enligt samma källa
        oftast i klass A++ eller A+++, och luft-vattenvärmepumpar i A+ till A+++.
      </p>
      <p>
        I ett räkneexempel som Chalmers Industriteknik gjort åt Energimyndigheten används en luft-vattenvärmepump med
        SCOP 3,2. SCOP betyder ungefär hur många kilowattimmar värme pumpen ger per kilowattimme el i snitt över ett år.
        Varmvattnet är inte med i det talet, och det görs vid högre temperatur och därmed med lite sämre
        verkningsgrad. Räkna därför inte med labbvärdet rakt av.
      </p>

      <h2>Vilken värmepump passar huset?</h2>
      <p>
        Står valet mellan två typer jämför vi dem i guiden{" "}
        <Link href="/guider/bergvarme-eller-luft-vatten">bergvärme eller luft/vatten</Link>.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Typ</th>
              <th>Passar när</th>
              <th>Tänk på</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bergvärme</td>
              <td>Huset har element med rör och det går att borra på tomten. Fungerar i hela landet.</td>
              <td>Borrhålet ska anmälas till kommunen.</td>
            </tr>
            <tr>
              <td>Markvärme</td>
              <td>Tomten är stor och det inte går att borra.</td>
              <td>Slangen grävs ner i ytjorden över en stor yta.</td>
            </tr>
            <tr>
              <td>Luft-vatten</td>
              <td>Små och stora hus i södra Sverige.</td>
              <td>Mindre effektiv i norra Sverige. Utedelen låter och avfrostningsvattnet måste ledas bort.</td>
            </tr>
            <tr>
              <td>Frånluft</td>
              <td>Huset har mekanisk ventilation.</td>
              <td>Bäst på varmvatten. Ofta inbyggd med en elpanna som tar över när det är kallt.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Tabellen bygger på Energimyndighetens beskrivning av värmepumpstyperna. En luft-luftvärmepump finns inte med,
        eftersom den inte kan värma husets vatten. Den kan däremot vara ett billigt komplement som avlastar pannan, se{" "}
        <Link href="/guider/luft-luft-varmepump-pa-vintern">luft-luft-värmepump på vintern</Link>.
      </p>

      <h2>Räkna på ditt eget hus</h2>
      <p>
        Utgå från hur mycket el pannan drar i dag. Har du en separat mätare eller kan se förbrukningen per timme, jämför
        en vintermånad med en sommarmånad. Skillnaden är ungefär uppvärmningen. Läs mer i guiden om att{" "}
        <Link href="/guider/mat-din-elforbrukning">mäta din elförbrukning</Link>.
      </p>
      <Callout title="Räkneexempel med elpanna – byt ut siffrorna mot dina egna" tone="butter">
        <p>
          Antag att elpannan drar 20 000 kWh per år för värme och varmvatten. Antag vidare att värmepumpen i ditt hus
          når 3 kWh värme per kWh el över året, med varmvatten och tillsatsel inräknat. Då behövs 20 000 / 3 = cirka
          6 700 kWh el, en minskning med cirka 13 300 kWh. Med ett totalt elpris på 2 kr/kWh, inklusive nätavgift per
          kWh, skatt och moms, blir det cirka 26 600 kronor per år. Dela investeringen i offerten med den summan, så får
          du en ungefärlig återbetalningstid.
        </p>
      </Callout>
      <Callout title="Räkneexempel med oljepanna" tone="mint">
        <p>
          En liter eldningsolja 1 innehåller ungefär 9,95 kWh enligt Drivkraft Sveriges beräkningsfaktorer. Antag att
          du eldar 2 000 liter per år och att pannan tar tillvara 80 procent av energin. Det ger ungefär 2 000 × 9,95 ×
          0,8 = 15 900 kWh värme. Med samma antagande om 3 kWh värme per kWh el behöver värmepumpen cirka 5 300 kWh el.
          Jämför då din oljekostnad per år med 5 300 kWh gånger ditt totala elpris. Pannans verkliga verkningsgrad
          varierar, så be gärna installatören uppskatta den.
        </p>
      </Callout>
      <p>
        Energimyndighetens exempelhus med elpanna, ett 1940-talshus på 160 kvadratmeter i Linköping, använder 35 000
        kWh per år för värme och varmvatten. När huset både isoleras om och får luft-vattenvärmepump sjunker det till
        drygt 5 000 kWh. Isoleringen står för en stor del av det, så minska gärna behovet av värme samtidigt. Testa
        dina egna siffror i <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Effekten och tillsatsen</h2>
      <p>
        Värmepumpen klarar inte alltid de kallaste dagarna själv, och då hjälper en inbyggd elpatron till. En pump som
        är för liten för huset låter elpatronen gå ofta, och då krymper besparingen. Be därför installatören visa hur
        stor del av årets värme pumpen beräknas klara utan tillsats. Läs också{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>. När pumpen väl är på plats
        är värmekurvan nästa sak att ställa in, se till exempel{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">värmekurvan på NIBE</Link> och{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">att styra bergvärmepumpen efter elpriset</Link>.
      </p>

      <h2>Anmälan, rotavdrag och offerter</h2>
      <p>
        En värmepump som tar värme ur mark, berg, ytvatten eller grundvatten får inte installeras utan anmälan till
        kommunen, enligt förordningen om miljöfarlig verksamhet och hälsoskydd. Kommunen kan också kräva tillstånd i
        vissa områden. Kolla handläggningstid och avgift hos din kommun innan borrningen bokas.
      </p>
      <p>
        Installationen kan ge rotavdrag. Skatteverket nämner en värmepumpinstallation som exempel på rotarbete.
        Avdraget är 30 procent av arbetskostnaden, inte materialet, och högst 50 000 kronor per person och år.
      </p>
      <p>
        Energimyndigheten råder dig att ta in offerter från flera leverantörer och jämföra mer än priset. Fråga efter
        SCOP och energiklass för just ditt klimat, hur stor del av värmen pumpen beräknas klara själv, och vad som ingår.
        Kommunens energi- och klimatrådgivare kan hjälpa dig att jämföra.
      </p>
      <Callout title="Installation" tone="clay">
        <p>
          Elanslutningen ska göras av ett registrerat elinstallationsföretag. Rör och köldmedia hanteras av en
          certifierad installatör.
        </p>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/varmepanna/">
            Värmepanna
          </a>
          ,{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/">
            Välj rätt värmepump
          </a>{" "}
          och{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/sa-mycket-kan-du-spara-pa-att-energieffektivisera-ditt-hus/">
            Så mycket kan du spara på att effektivisera ditt hus
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/rotarbeteochrutarbete/safungerarrotavdraget.4.5947400c11f47f7f9dd80004014.html">
            Så fungerar rotavdraget
          </a>
        </li>
        <li>
          Riksdagen:{" "}
          <a href="https://data.riksdagen.se/dokument/sfs-1998-899.html">
            Förordning (1998:899) om miljöfarlig verksamhet och hälsoskydd
          </a>
          , 17 §
        </li>
        <li>
          Drivkraft Sverige:{" "}
          <a href="https://drivkraftsverige.se/wp-content/uploads/2026/07/Berakningsfaktorer-2026_V1.pdf">
            Beräkningsfaktorer 2026
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket el sparar jag på att byta elpanna mot bergvärme?",
            a: "Energimyndigheten anger att en elpanna är fyra till fem gånger mindre effektiv än en bergvärmepump. Hur mycket det blir i kronor beror på din förbrukning, pumpens verkliga årsvärmefaktor och hur ofta tillsatsen går.",
          },
          {
            q: "Får jag rotavdrag för värmepump?",
            a: "Ja, för arbetskostnaden. Avdraget är 30 procent av arbetet och högst 50 000 kronor per person och år. Materialet ger inget avdrag.",
          },
          {
            q: "Behöver jag anmäla bergvärme till kommunen?",
            a: "Ja. En värmepump som tar värme ur berg, mark eller vatten ska anmälas till kommunen innan den installeras, och i vissa områden krävs tillstånd.",
          },
        ]}
      />
    </ArticlePage>
  );
}
