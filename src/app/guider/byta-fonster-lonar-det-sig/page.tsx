import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("byta-fonster-lonar-det-sig");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att byta fönster lönar sig för elräkningen när de gamla fönstren både isolerar dåligt och ändå behöver bytas
          eller renoveras snart.
        </strong>{" "}
        Enligt Energimyndigheten kan upp till en tredjedel av värmen försvinna genom fönstren i en villa med äldre
        tvåglasfönster. Men nya fönster är en stor investering, och värmen du sparar kostar olika mycket beroende på hur du
        värmer huset. Här går vi igenom hur du jämför byte med billigare alternativ, hur du räknar på besparingen och
        vilka bidrag och avdrag som finns just nu.
      </p>

      <h2>U-värdet avgör hur mycket värme som läcker ut</h2>
      <p>
        Ett fönsters U-värde anger hur mycket värme som går igenom det. Ju lägre siffra, desto bättre. Energimyndigheten
        anger ungefär de här nivåerna:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Fönster</th>
              <th>U-värde, ungefär</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tvåglasfönster</td>
              <td>3,0</td>
            </tr>
            <tr>
              <td>Vanligt treglasfönster</td>
              <td>2,0</td>
            </tr>
            <tr>
              <td>Energieffektivt fönster</td>
              <td>1,0 eller lägre</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Ett fönster med U-värde 1,0 släpper alltså igenom ungefär en tredjedel så mycket värme som ett gammalt tvåglas.
        Boverket har också en tumregel för komforten: är U-värdet lägre än 1,0 uppstår inget kallras, alltså den kalla
        luft som faller ner från rutan och känns som golvdrag. Jämför U-värdet för hela fönstret, med glas, båge och
        karm, inte bara glaset. Samtidigt påpekar Boverket att även de bästa fönstren bara isolerar ungefär som 5 cm vanlig
        isolering, så fönstren förblir husets svaga punkt.
      </p>

      <h2>Byta eller komplettera?</h2>
      <p>Både Energimyndigheten och Boverket ger samma grundråd: utgå från fönstrens skick.</p>
      <ul>
        <li>
          <strong>Karm och båge i gott skick:</strong> behåll fönstret och komplettera med ett extra energiglas eller en
          energiglaskassett på insidan. Enligt Energimyndigheten kan det halvera förlusterna. Boverket skriver att det
          ofta ger en lägre besparing än nya fönster, men kostar mindre och därför kan ge en bättre totalkalkyl.
        </li>
        <li>
          <strong>Fönster i dåligt skick:</strong> då är ett byte oftare lönsamt, eftersom du ändå skulle få lägga pengar
          på att renovera. Boverket nämner särskilt treglasfönster från 1970-talet där glaskassetten slutat fungera och
          monteringen läcker värme.
        </li>
        <li>
          <strong>Bara drag?</strong> Börja med tätningslisterna. Det är billigast och går fort, se guiden{" "}
          <Link href="/guider/tata-fonster-och-dorrar-mot-drag">täta fönster och dörrar mot drag</Link>.
        </li>
      </ul>
      <p>
        Boverket skriver också att ett fönsterbyte kan behöva göras samtidigt som andra renoveringar för att lönsamheten
        ska bli bra. Om fasaden ändå ska renoveras är det alltså ett bra tillfälle.
      </p>

      <h2>Så räknar du på besparingen</h2>
      <p>
        Värmen som går genom ett fönster är ungefär U-värdet gånger fönstrets yta gånger hur mycket kallare det är ute än
        inne, under hela eldningssäsongen. Det sista brukar anges i gradtimmar. Hur många gradtimmar ditt hus har beror på
        var du bor och hur varmt du har inne – fler i norr, färre i söder.
      </p>
      <Callout title="Räkneexempel (med antaganden)">
        <p>
          Antag 15 m² fönster som byts från U-värde 3,0 till 1,0, och 100 000 gradtimmar per år. Förbättringen blir 2,0 ×
          15 = 30 watt per grad. 30 W × 100 000 gradtimmar = 3 000 000 Wh, alltså ungefär <strong>3 000 kWh värme per
          år</strong>.
        </p>
        <p>
          Hur mycket el det motsvarar beror på uppvärmningen. Med direktverkande el eller elpanna sparar du ungefär lika
          många kWh el. Med en värmepump som i snitt ger 3 kWh värme per kWh el sparar du ungefär 1 000 kWh el.
        </p>
        <p>
          Med ett antaget totalpris på 2 kr/kWh inklusive nät och skatt blir det runt 6 000 kr per år med direktverkande el,
          och runt 2 000 kr per år med värmepumpen. Dela din kostnad för fönstren, efter bidrag och avdrag, med den
          årliga besparingen så får du ungefär hur många år det tar att tjäna in bytet.
        </p>
      </Callout>
      <p>
        Exemplet visar varför svaret skiljer sig så mycket mellan hus: har du redan en värmepump blir varje sparad
        kilowattimme värme billigare, och då tar det längre tid att tjäna in nya fönster. Har du direktverkande el är
        fönstren mer värda. Vet du inte hur mycket el huset drar till värme kan du börja med{" "}
        <Link href="/guider/normal-elforbrukning-villa">normal elförbrukning i villa</Link> eller{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Bidrag och rotavdrag 2026</h2>
      <p>
        Just nu finns två stöd som kan kombineras, eftersom de gäller olika delar av kostnaden:
      </p>
      <ul>
        <li>
          <strong>Bidrag för energieffektivisering i småhus</strong> (Boverket, handläggs av länsstyrelsen): täcker högst
          30 procent av <em>materialkostnaden</em>, högst 60 000 kr per hus. Byte av fönster och dörrar ingår, liksom
          tilläggsglas på befintliga fönster. Huset ska ha värdeår före 1990, inte vara anslutet till fjärrvärme, och du ska
          äga och bo i det permanent. Bidraget måste bli minst 10 000 kr, alltså krävs materialkostnader på minst 33 334
          kr. Ansökan ska komma in inom sex månader från att arbetet påbörjades.
        </li>
        <li>
          <strong>Rotavdrag</strong> (Skatteverket): 30 procent av <em>arbetskostnaden</em>, högst 50 000 kr per person
          och år. Skatteverket anger att byte och reparation av fönster i småhus ger rätt till avdrag. I en bostadsrätt
          gäller avdraget bara arbete på insidan av fönstren.
        </li>
      </ul>
      <p>
        Regeringen har avsatt 300 miljoner kronor per år till bidraget, och ansökningarna behandlas i turordning, så räkna inte med
        bidraget innan du har fått beslut. Läs villkoren på Boverkets sida innan du beställer, och be om en offert där
        material och arbete står var för sig – det behövs för både bidraget och rotavdraget.
      </p>

      <h2>Bygglov, montering och efteråt</h2>
      <ul>
        <li>
          <strong>Bygglov:</strong> att byta fönster i befintliga öppningar kräver ofta inget bygglov, men detaljplanen kan
          ha regler om fönstrens utformning, och kulturhistoriskt värdefulla hus kräver extra varsamhet. Fråga
          byggnadsnämnden i din kommun innan du beställer.
        </li>
        <li>
          <strong>Montering:</strong> Energimyndigheten rekommenderar att du anlitar en fönsterinstallatör, eftersom
          monteringen avgör hur tätt det blir runt karmen.
        </li>
        <li>
          <strong>Ventilation:</strong> har huset självdrag kan gamla otäta fönster ha stått för en del av tilluften.
          Kontrollera att ventilationen fungerar efter bytet.
        </li>
        <li>
          <strong>Sänk värmen:</strong> nya fönster gör huset varmare med samma värme. Du sparar först när du sänker
          värmekurvan eller termostaterna, se{" "}
          <Link href="/guider/stall-in-varmekurvan-nibe">ställ in värmekurvan</Link> och{" "}
          <Link href="/guider/termostat-element-siffror">siffrorna på elementets termostat</Link>.
        </li>
      </ul>
      <p>
        Boverket påpekar också att välisolerade fönster kan få imma på utsidan, eftersom ytterrutan blir kallare. Det är
        något att räkna med på morgnar när det är kallt och fuktigt ute. Solavskärmning mot söder och väster kan
        dessutom behövas, eftersom bättre isolerade fönster gör att det lättare blir för varmt inne.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/fonster-dorrar/">
            Husguiden – Fönster och dörrar
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/fonster_dorrar/">
            Energirenovera eller byta fönster och dörrar
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/">
            Bidrag för energieffektivisering i småhus
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/rotarbeteochrutarbete/gerarbetetratttillrotavdrag">
            Ger arbetet rätt till rotavdrag?
          </a>{" "}
          och{" "}
          <a href="https://skatteverket.se/4.353fa3f313ec5f91b956b.html">Så fungerar rotavdraget</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Lönar det sig att byta fönster?",
            a: "Oftast om fönstren är i dåligt skick och har högt U-värde. Är karm och båge i gott skick är ett extra energiglas på insidan ofta billigare och kan enligt Energimyndigheten halvera förlusterna.",
          },
          {
            q: "Kan jag få bidrag för nya fönster?",
            a: "Ja, Boverkets bidrag för energieffektivisering i småhus täcker högst 30 procent av materialkostnaden, högst 60 000 kr per hus, för hus med värdeår före 1990 som inte har fjärrvärme. Arbetet kan ge rotavdrag.",
          },
          {
            q: "Vilket U-värde ska nya fönster ha?",
            a: "Energieffektiva fönster har U-värde 1,0 eller lägre enligt Energimyndigheten. Under 1,0 uppstår enligt Boverket inget kallras. Jämför U-värdet för hela fönstret, inte bara glaset.",
          },
        ]}
      />
    </ArticlePage>
  );
}
