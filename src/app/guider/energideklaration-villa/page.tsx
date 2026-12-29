import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("energideklaration-villa");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En energideklaration är ett dokument som visar hur mycket energi ett hus använder för uppvärmning,
          varmvatten och drift, vilken energiklass huset har och vad som kan göras för att minska förbrukningen.
        </strong>{" "}
        Den görs av en certifierad energiexpert och registreras hos Boverket. För dig som bor i huset är den mer än ett
        papper som krävs vid försäljning: den ger en oberoende bild av hur huset står sig och en lista med åtgärder
        som energiexperten bedömer som lönsamma. Här går vi igenom vad som står i den, hur du jämför den med din
        elräkning och när du måste ha en.
      </p>

      <h2>När måste en villa ha en energideklaration?</h2>
      <p>
        För ett vanligt egnahem gäller kravet framför allt i tre lägen, enligt Boverket:
      </p>
      <ul>
        <li>
          <strong>När huset säljs.</strong> Säljaren ska se till att det finns en energideklaration som inte är äldre än
          tio år. Det går inte att avtala bort.
        </li>
        <li>
          <strong>När huset hyrs ut.</strong> Ett egnahem eller fritidshus som hyrs ut ska ha en energideklaration.
        </li>
        <li>
          <strong>När huset är nybyggt.</strong> Den som bygger ett en- eller tvåfamiljshus ska energideklarera det inom
          två år efter att det tagits i bruk.
        </li>
      </ul>
      <p>
        Bor du kvar i huset behöver du alltså inte förnya deklarationen var tionde år. Den gäller i tio år från att den
        upprättades, och kan användas även om huset säljs flera gånger under den tiden. Hus som används mindre än fyra
        månader om året och byggnader under 50 kvadratmeter är bland undantagen.
      </p>

      <h2>Vad står i energideklarationen?</h2>
      <p>De uppgifter som är mest intressanta för dig som husägare:</p>
      <ul>
        <li>
          <strong>Energiklass</strong> på en skala från A till G, där A är bäst. Sedan maj 2026 finns också klass A0
          för nollutsläppsbyggnader.
        </li>
        <li>
          <strong>Energiprestandatal</strong> – husets energibehov per kvadratmeter och år vid normal användning,
          räknat enligt Boverkets regler.
        </li>
        <li>
          <strong>Energianvändning</strong> uppdelad på uppvärmning, varmvatten, eventuell komfortkyla och övrig
          energi som fläktar i ventilationen.
        </li>
        <li>
          <strong>Atemp</strong> – den uppvärmda arean, alltså golvytan i de delar av huset som värms till mer än 10
          grader.
        </li>
        <li>
          <strong>Värmesystem</strong>, och om radonmätning och obligatorisk ventilationskontroll (OVK) har gjorts.
        </li>
        <li>
          <strong>Åtgärdsförslag</strong> med en uppskattad energibesparing, om energiexperten har hittat
          kostnadseffektiva åtgärder.
        </li>
      </ul>
      <p>
        Hushållselen – spisen, kylen, tvättmaskinen, tv:n och lamporna i bostaden – ingår inte i husets
        energianvändning. Det är viktigt att komma ihåg när du jämför med elräkningen.
      </p>

      <h2>Så läser du energiklassen</h2>
      <p>
        Energiklassen jämför husets energiprestanda med vad som krävs av ett nybyggt hus av samma slag. Ett hus som
        klarar dagens krav för nybyggnad får enligt Boverket normalt klass B från den 1 oktober 2026. Före det
        motsvarade nybyggnadskraven klass C. Gränserna beror bland annat på byggnadens typ, storlek och var i landet
        den ligger, så en äldre villa med klass E eller F är inte ovanlig och betyder inte att något är fel – men
        att det finns mer att hämta.
      </p>
      <p>
        Var försiktig när du jämför en gammal deklaration med en ny. Äldre deklarationer använder andra begrepp och
        beräkningssätt, till exempel specifik energianvändning eller primärenergital. Boverket skriver att
        energiklasser i äldre deklarationer därför inte alltid går att jämföra direkt med klasser enligt dagens
        regler.
      </p>

      <h2>Jämför deklarationen med din elräkning</h2>
      <p>
        Deklarationen bygger normalt på uppmätt energi under en tolvmånadersperiod någon gång de senaste tre åren. Har
        du bytt uppvärmning, tilläggsisolerat eller fått fler i hushållet sedan dess kan bilden ha ändrats. Ett enkelt
        sätt att se om ditt hus drar mer än förväntat är att ställa din egen förbrukning bredvid deklarationens.
      </p>
      <Callout title="Räkneexempel (med antaganden)">
        <p>
          Vi antar ett hus med direktverkande el där deklarationen anger 14 000 kWh per år för uppvärmning och
          varmvatten. Elnätsbolagets årsbesked visar att hela huset drog 20 000 kWh det senaste året.
        </p>
        <ul>
          <li>Dra bort en uppskattad hushållsel, här 5 000 kWh: 20 000 − 5 000 = 15 000 kWh</li>
          <li>Jämför med deklarationen: 15 000 − 14 000 = 1 000 kWh mer, cirka 7 procent</li>
          <li>Vid ett totalt elpris på 2,50 kr/kWh motsvarar skillnaden ungefär 2 500 kr om året</li>
        </ul>
        <p>
          Hushållselen är det osäkraste antagandet. Mät gärna de stora apparaterna själv. En liten skillnad kan bero på
          ett kallare år eller högre inomhustemperatur. En stor skillnad är ett tecken på att något har ändrats – till
          exempel en elpatron som går mer än den borde.
        </p>
      </Callout>
      <p>
        Vill du veta mer om vad som är normalt, läs{" "}
        <Link href="/guider/normal-elforbrukning-villa">normal elförbrukning i villa</Link> och{" "}
        <Link href="/guider/varfor-ar-elrakningen-sa-hog">varför elräkningen kan bli hög</Link>. Hur du mäter enskilda
        apparater står i <Link href="/guider/mat-din-elforbrukning">guiden om att mäta elförbrukningen</Link>.
      </p>

      <h2>Använd åtgärdsförslagen</h2>
      <p>
        Åtgärdsförslagen är den del av deklarationen som är mest värd att läsa. Enligt reglerna ska de vara relevanta
        för just ditt hus, tekniskt genomförbara och kostnadseffektiva, och de ska ange en uppskattad energibesparing.
        De kan gälla klimatskärmen – tak, väggar, fönster och dörrar – eller installationerna som värme och
        ventilation, till exempel{" "}
        <Link href="/guider/ftx-ventilation-villa">FTX-ventilation</Link>.
      </p>
      <p>Så gör du något av dem:</p>
      <ul>
        <li>
          <strong>Börja med det billiga.</strong> Tätning av fönster och dörrar, injustering av värmesystemet och en
          sänkt värmekurva kostar lite. Se{" "}
          <Link href="/guider/tata-fonster-och-dorrar-mot-drag">guiden om att täta mot drag</Link>.
        </li>
        <li>
          <strong>Räkna själv på de stora.</strong> Besparingen i kWh gånger ditt elpris ger kronor per år. Jämför med
          vad åtgärden kostar, efter eventuellt avdrag. Se till exempel{" "}
          <Link href="/guider/byta-elpanna-mot-varmepump">byta elpanna mot värmepump</Link> och{" "}
          <Link href="/guider/byta-fonster-lonar-det-sig">byta fönster</Link>.
        </li>
        <li>
          <strong>Be om en energirenoveringsplan</strong> om du planerar flera åtgärder över tid. Det är ett nytt
          dokument som en energiexpert kan ta fram, med etapper, uppskattade kostnader och vilken energiklass huset kan
          nå efter varje steg.
        </li>
      </ul>
      <p>
        Arbete med elinstallationer, till exempel ny värmepump eller elpanna, ska alltid göras av ett registrerat
        elinstallationsföretag.
      </p>

      <h2>Hitta din energideklaration och beställa en ny</h2>
      <p>
        Alla energideklarationer finns i Boverkets register, och vem som helst kan söka i det via e-tjänsten Hämta
        energidokument. Som privatperson beställer du hela dokumentet som allmän handling – det går inte längre att
        logga in med bank-id och ladda ner det direkt. Har deklarationen gått ut kan du fortfarande få ut uppgifterna
        som ett registerutdrag.
      </p>
      <p>
        Behöver du en ny deklaration anlitar du en certifierad energiexpert, som du hittar i Boverkets e-tjänst Hitta
        energiexpert. Experten besiktar huset och registrerar deklarationen direkt hos Boverket. Priset sätter
        energiexperten själv, så be om offert från flera. En del banker ger lägre ränta på så kallade gröna bolån om
        huset når en viss energiklass. Vilken klass och vilken rabatt bestämmer banken.
      </p>
      <p>
        Har du gjort en avgränsad åtgärd, till exempel installerat solceller eller bytt värmepump, kan energiexperten
        göra en förenklad uppdatering av en giltig deklaration – men bara om den upprättades den 1 oktober 2026 eller
        senare. Uppdateringen förlänger inte giltighetstiden. För att se vad en åtgärd kan betyda för din elräkning
        kan du också testa <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energideklaration/energideklaration/">Ska din byggnad ha en energideklaration?</a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energideklaration/energideklaration/energideklarationens-innehall/">
            Energideklarationens innehåll
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energideklaration/sok-energideklaration/">Hämta energidokument</a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energideklaration/energideklaration/grona-bolan/">Gröna bolån</a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://behorighetsregister.boverket.se/energiexperter/">Hitta energiexpert</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur länge gäller en energideklaration?",
            a: "I tio år från att den upprättades. Ett egnahem behöver inte deklareras om förrän det ska säljas eller hyras ut efter att de tio åren har gått.",
          },
          {
            q: "Vad kostar en energideklaration?",
            a: "Det bestämmer energiexperten. Boverket lämnar inga uppgifter om pris, så be om offert från flera certifierade energiexperter.",
          },
          {
            q: "Varför stämmer inte deklarationen med min elräkning?",
            a: "Hushållselen ingår inte i husets energianvändning, och deklarationen bygger på ett tidigare år och normal användning. Dra bort hushållselen från din förbrukning innan du jämför.",
          },
        ]}
      />
    </ArticlePage>
  );
}
