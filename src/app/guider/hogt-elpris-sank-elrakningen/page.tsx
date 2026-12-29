import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("hogt-elpris-sank-elrakningen");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>Ett högt elpris betyder att varje kilowattimme du använder under de dyra timmarna kostar flera gånger
        mer än vanligt</strong> – men inte att hela dygnet är dyrt. I början av december 2026 steg spotpriset i södra
        Sverige till de högsta nivåerna sedan 2022. Den goda nyheten är att mycket av det du kan göra går fort och
        kostar ingenting. Här är det som ger mest i en villa, ungefär i den ordning det lönar sig.
      </p>

      <h2>Varför är elpriset så högt nu?</h2>
      <p>
        Spotpriset sätts dagen före på elbörsen Nord Pool, per kvart och per elområde. När det blåser lite i
        Nordeuropa och gaspriset är högt blir elen dyr på kontinenten, och södra Sverige är tätt kopplat dit.
        Elområde 3 och 4 får då betala nästan samma pris som Tyskland och Danmark, medan norra Sverige ofta klarar
        sig bättre eftersom ledningarna söderut inte räcker till för all el. Läs mer om{" "}
        <Link href="/guider/elomraden-se1-se4">varför elpriset skiljer sig mellan SE1 och SE4</Link>.
      </p>
      <p>
        Två saker är viktiga att förstå. Priserna för morgondagen publiceras vid lunchtid dagen före, så du kan
        planera. Och även en dyr dag har billigare kvartar, oftast på natten och mitt på dagen. Se{" "}
        <Link href="/elpris">dagens och morgondagens elpris</Link> för ditt elområde.
      </p>

      <h2>1. Sänk inomhustemperaturen en grad</h2>
      <p>
        Uppvärmningen är det största i de flesta villor. Enligt Energimyndigheten minskar energin för uppvärmning med
        ungefär fem procent för varje grad du sänker. Börja i rum som inte används: gästrum, förråd och tvättstuga.{" "}
        <Link href="/guider/smarta-elementtermostater">Smarta elementtermostater</Link> gör det automatiskt.
      </p>

      <h2>2. Stäng inte av värmepumpen – ställ in den rätt</h2>
      <p>
        En värmepump ger flera kilowattimmar värme för varje kilowattimme el, så den är billigare än elelement och
        elpatron även när elen är dyr. Det som kostar är när den tillsatsvärmen (elpatronen) slår på i onödan. Se över{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">värmekurvan</Link> och läs{" "}
        <Link href="/guider/luft-luft-varmepump-pa-vintern">rätt inställningar för luft-luft-värmepumpen på vintern</Link>.
      </p>

      <h2>3. Flytta det som kan vänta till billiga timmar</h2>
      <p>
        Har du kvartspris eller timpris betalar du priset just när du använder elen. Disk, tvätt, torktumlare,
        elbilsladdning och varmvattenberedaren kan nästan alltid vänta några timmar. På en dag med stora prisskillnader
        är det här det som ger mest.{" "}
        <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Så flyttar du elförbrukningen</Link>.
      </p>
      <Callout title="Räkneexempel: elbilsladdning en dyr dag" tone="butter">
        <p>
          Antag att bilen behöver 20 kWh och att spotpriset på kvällen är 4 kr/kWh, men 1 kr/kWh på natten. Laddar
          du direkt när du kommer hem blir elpriset 20 × 4 = 80 kr. Laddar du på natten blir det 20 × 1 = 20 kr.
          Skillnaden, 60 kr, gäller bara spotpriset. Påslag, elnät och energiskatt är desamma oavsett när du laddar.
          Kolla de verkliga priserna för morgondagen på <Link href="/elpris">elprissidan</Link>.
        </p>
      </Callout>

      <h2>4. Låt varmvattenberedaren vila under topparna</h2>
      <p>
        En vanlig beredare på 300 liter håller varmt vatten i många timmar. Ett relä eller en kontaktor kan spärra den
        under de dyraste timmarna och värma när elen är billig.{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-shelly">Styr beredaren med Shelly</Link> eller{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-kontaktor">med en kontaktor</Link>. Det ska kopplas in av ett
        registrerat elinstallationsföretag.
      </p>

      <h2>5. Duscha kortare och tvätta svalare</h2>
      <p>
        Varmvattnet är ofta den näst största posten efter uppvärmningen. Kortare duschar och tvätt i 30–40 grader i
        stället för 60 märks direkt på förbrukningen.
      </p>

      <h2>6. Pausa bastu, spabad och elpatron i ackumulatortanken</h2>
      <p>
        Det som drar många kilowatt på en gång är dyrast att köra under en pristopp. Ett spabad kan hålla temperaturen
        med locket på och värma när elen är billig.{" "}
        <Link href="/guider/spabad-elkostnad">Så sänker du spabadets elkostnad</Link>. Räkna också på{" "}
        <Link href="/guider/bastu-elkostnad">vad bastun kostar i el</Link>.
      </p>

      <h2>7. Använd braskaminen om du har en</h2>
      <p>
        Med egen eller billigt köpt ved kan kaminen ta en del av värmen de dyraste dygnen.{" "}
        <Link href="/guider/vedeldning-vad-kostar-det">Räkna på vad vedvärmen kostar per kWh</Link>.
      </p>

      <h2>8. Ta reda på vad som drar mest</h2>
      <p>
        Det går inte att spara på det du inte ser. Titta på timförbrukningen hos ditt nätbolag eller i elhandlarens
        app, eller sätt en mätare på elmätarens HAN-port.{" "}
        <Link href="/guider/mat-din-elforbrukning">Så hittar du det som drar mest el</Link>.
      </p>

      <h2>9. Kolla ditt elavtal</h2>
      <p>
        Har du ett anvisat avtal, alltså ett avtal du fått utan att välja själv, betalar du ofta mer än nödvändigt.
        Funderar du på att binda priset just nu – läs först{" "}
        <Link href="/guider/fast-eller-rorligt-elpris">fast eller rörligt elpris</Link>, eftersom fasta priser som
        erbjuds mitt i en pristopp brukar vara höga. <Link href="/elavtal">Jämför elavtalen här</Link>.
      </p>

      <h2>10. Ta reda på om du får elstöd</h2>
      <p>
        Regeringens högkostnadsskydd betalar tillbaka en del av elpriset när månadens medelpris i ett elområde går
        över 1,50 kr/kWh. Det är aktiverat för oktober i elområde 4 och för november i elområde 3 och 4.{" "}
        <Link href="/guider/hogkostnadsskydd-el">Så fungerar högkostnadsskyddet</Link>.
      </p>

      <h2>Det som inte lönar sig</h2>
      <ul>
        <li>
          <strong>Att stänga av värmen helt i hela huset.</strong> Att värma upp ett utkylt hus kräver mycket energi,
          och fukt kan ge skador. Sänk hellre några grader.
        </li>
        <li>
          <strong>Att jaga standby i första hand.</strong> Det är bra att stänga av, men det är småsummor jämfört
          med värme, varmvatten och elbil. Se{" "}
          <Link href="/guider/standby-forbrukning">vad standby kostar per år</Link>.
        </li>
        <li>
          <strong>Elelement i stället för värmepump.</strong> Elelement ger en kilowattimme värme per kilowattimme el,
          värmepumpen flera.
        </li>
      </ul>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten: <a href="https://www.energimyndigheten.se/energieffektivisering/">Energieffektivisering</a>
        </li>
        <li>
          Svenska kraftnät: <a href="https://www.svk.se/om-kraftsystemet/om-elmarknaden/elomraden/">Elområden</a>
        </li>
        <li>
          Regeringen:{" "}
          <a href="https://www.regeringen.se/regeringens-politik/energi/fragor-och-svar-om-hogkostnadsskyddet-for-el/">
            Frågor och svar om högkostnadsskyddet för el
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "När kommer elpriset för i morgon?",
            a: "Nord Pool publicerar morgondagens priser per kvart vid lunchtid, och de flesta elprisappar och vår elprissida visar dem strax efter.",
          },
          {
            q: "Vad gör mest skillnad när elpriset är högt?",
            a: "Uppvärmningen. Sänk temperaturen där ingen är, låt värmepumpen göra jobbet i stället för elpatronen och flytta elbilsladdning och varmvatten till billiga timmar.",
          },
          {
            q: "Ska jag byta till fast pris nu?",
            a: "Tänk efter först. De fasta priser som erbjuds mitt i en pristopp speglar att marknaden väntar sig höga priser, så du kan låsa in en hög nivå. Jämför och läs villkoren om brytavgift.",
          },
        ]}
      />
    </ArticlePage>
  );
}
