import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("vehicle-to-home-elbil");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Vehicle-to-home (V2H) är när elbilens batteri matar el till huset, via en laddbox som kan skicka strömmen åt båda
          hållen.
        </strong>{" "}
        Du laddar bilen när elen är billig och låter huset använda den när elen är dyr. Tekniken fungerar, men i Sverige är
        utbudet litet och utrustningen ofta dyr. För de flesta är vanlig smart laddning fortfarande det bästa första steget.
      </p>

      <h2>V2H, V2G och V2L: vad är skillnaden?</h2>
      <ul>
        <li>
          <strong>V2H, till huset.</strong> Bilen täcker en del av husets förbrukning. Ingen el behöver gå ut på elnätet.
        </li>
        <li>
          <strong>V2G, till elnätet.</strong> Bilen säljer el eller hjälper till att balansera elnätet, nästan alltid genom ett
          företag som samlar många bilar.
        </li>
        <li>
          <strong>V2L, till en apparat.</strong> Du kopplar in till exempel en vattenkokare direkt i bilen. Det räcker
          inte för att driva huset.
        </li>
      </ul>
      <p>
        Lockelsen är storleken. Ett elbilsbatteri rymmer enligt Ellevio 50–100 kWh, mot runt 10 kWh för ett solcellsbatteri. Men bilen måste stå hemma när elen är dyr, och du vill ha el kvar till morgondagens resa.
      </p>

      <h2>Vilka elbilar klarar V2H i Sverige?</h2>
      <p>
        Att bilen är ”förberedd” räcker inte. Bil, laddbox och styrning måste vara godkända för varandra, och funktionen ska
        vara påslagen i Sverige. Så här säger två tillverkare:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Volvo</th>
              <th>Volkswagen</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bilar</td>
              <td>EX60, EX90 och ES90</td>
              <td>ID.-modeller med mjukvara 6, eller från 3.5 med minst 77 kWh batteri</td>
            </tr>
            <tr>
              <td>Laddbox</td>
              <td>Volvo Wallbox Plus</td>
              <td>Särskild likströmsbox som Volkswagen har godkänt</td>
            </tr>
            <tr>
              <td>Gräns för urladdning</td>
              <td>3 000 kWh per år (anges för EX60)</td>
              <td>10 000 kWh eller 4 000 timmar totalt med mjukvara under 6. Ingen gräns för nya bilar med mjukvara 6</td>
            </tr>
            <tr>
              <td>Läget i Sverige</td>
              <td>Boxen säljs, men funktionen införs i etapper</td>
              <td>Säljstart av box aviserad till hösten 2026</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Volvo tar 9 900 kronor för boxen efter grönt avdrag, med lastbalanserare och standardinstallation, när du köper någon av
        de tre bilarna. Läs villkoren för erbjudandet om fri hemladdning noga: där står att Volvo bestämmer när bilen
        laddas ur till huset eller elnätet, och att funktionen kanske inte är i drift från början.
      </p>
      <p>
        Volkswagen Group Sverige meddelade i juni att en box från MOON skulle säljas från hösten. Vi har inte hittat någon
        bekräftelse på att försäljningen har börjat eller något svenskt pris, så fråga återförsäljaren.
      </p>

      <h2>Vad kostar en dubbelriktad laddbox?</h2>
      <p>
        Forskningsinstitutet RISE uppskattar i en rapport till Energimyndigheten 2026 att en dubbelriktad likströmsbox för
        hemmet kostar 40 000–80 000 kronor. För växelström är uppskattningen 15 000–30 000 kronor, och för en vanlig
        laddbox 7 000–15 000 kronor utan installation. Siffrorna är grova, eftersom få produkter går att beställa.
      </p>
      <p>
        Grönt avdrag gäller även här. Högsta förvaltningsdomstolen slog i juni 2025 fast att avdraget inte får begränsas för att
        laddboxen också kan ladda ur bilen. Avdraget är 50 procent av arbete och material, högst 50 000 kronor per person och
        år tillsammans med annan grön teknik.
      </p>

      <h2>Lönar sig V2H?</h2>
      <Callout title="Räkneexempel: bilen driver huset på kvällen" tone="butter">
        <p>
          Anta att elen kostar 1,50 kr per kWh på natten och 2,50 kr på kvällen, med nätavgift och skatt inräknade. Huset
          får 8 kWh från bilen 150 kvällar om året. Vi antar också att en femtedel av elen försvinner när bilen laddas och laddas ur.
        </p>
        <ul>
          <li>Du laddar 10 kWh på natten: 10 × 1,50 = 15 kr</li>
          <li>Du slipper köpa 8 kWh på kvällen: 8 × 2,50 = 20 kr</li>
          <li>Vinst: 5 kr per kväll, alltså 750 kr per år</li>
        </ul>
        <p>
          En box för 40 000 kr kostar 20 000 kr efter avdrag. En vanlig för 10 000 kr kostar 5 000 kr. Skillnaden på 15 000 kr
          tar då 20 år att tjäna in.
        </p>
      </Callout>
      <p>
        Siffrorna är antaganden, så byt ut dem mot dina egna. Större prisskillnader, egen solel eller en billigare box
        förbättrar kalkylen. Är prisskillnaden liten äter förlusterna upp vinsten.
      </p>
      <p>
        Jämför också med det enklare alternativet. RISE beskriver en studie av en villa och en bostadsrättsförening där{" "}
        <Link href="/guider/lastbalansering-och-effektvakt">smart laddning och effektvakt</Link> räckte för att klara
        effektbehovet, utan V2H. Att <Link href="/guider/smart-laddning-elbil-tibber">ladda bilen på billiga timmar</Link>{" "}
        ger dessutom vinst utan förluster från urladdning.
      </p>

      <h2>Fungerar elbilen som reservkraft vid strömavbrott?</h2>
      <p>
        Inte automatiskt. Vanlig V2H förutsätter ett elnät som fungerar. För att driva huset vid
        avbrott krävs en omkopplare som skiljer det från elnätet, och en laddbox som kan hålla spänning och frekvens
        själv. Det kostar extra och kan behöva nätbolagets godkännande. Är reservkraft ditt skäl att köpa, få
        funktionen skriftligt i offerten.
      </p>
      <p>
        Vill du bara ha ström till lampor, router och kyl under ett avbrott finns enklare lösningar. Beredskapshyllan
        går igenom dem i guiden om{" "}
        <a href="https://www.beredskapshyllan.se/guider/valj-portabel-kraftstation">portabel kraftstation som reservkraft</a>.
      </p>

      <h2>Sliter det på bilens batteri?</h2>
      <p>
        Forskningen är inte enig om hur mycket. Volvo skriver att batteriets livslängd påverkas minimalt och att
        batterigarantin inte påverkas, men kan införa begränsningar efter fem år om batteriet behöver skyddas. Volkswagen
        räknar i mjukvara 6 om urladdad el till en ”virtuell körsträcka”. För bilar med batteri under 56 kWh räknas den in i
        garantins mil, enligt bolagets tyska sida. Kontrollera vad som gäller för din bil i Sverige.
      </p>

      <h2>Så gör du om du vill vara redo</h2>
      <ol>
        <li>Fråga bilhandlaren om V2H är påslaget i Sverige i dag för just din modell, och med vilken laddbox.</li>
        <li>Fråga vem som styr urladdningen och om du själv kan välja hur mycket som ska vara kvar i batteriet.</li>
        <li>
          Fråga nätbolaget vad som behöver anmälas. Enligt Ellevio kräver V2H inget extra abonnemang, till skillnad från V2G.
        </li>
        <li>
          Anlita ett registrerat elinstallationsföretag. Elsäkerhetsverket varnar för att anläggningen kan överbelastas om den
          inte är gjord för el åt båda hållen.
        </li>
      </ol>
      <p>
        Behöver du en laddbox nu är det sällan värt att vänta. Börja med{" "}
        <Link href="/guider/valj-laddbox">guiden om att välja laddbox</Link>. Vill du lagra solel även när bilen är borta är ett{" "}
        <Link href="/guider/smart-styrning-hembatteri">hembatteri</Link> enklare. I{" "}
        <Link href="/kalkylator">kalkylatorn</Link> kan du räkna på resten av huset.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten och RISE:{" "}
          <a href="https://www.energimyndigheten.se/49f1e1/globalassets/klimat/laddinfrastruktur/nulagesanalys-v2x.pdf">
            Nulägesanalys V2X (pdf, 2026)
          </a>
        </li>
        <li>
          Elsäkerhetsverket:{" "}
          <a href="https://www.elsakerhetsverket.se/privatpersoner/din-elanlaggning/bygga-och-renovera/installation-av-elbilsladdare/planera-din-laddningspunkt/">
            Planera din laddningspunkt
          </a>
        </li>
        <li>
          Högsta förvaltningsdomstolen:{" "}
          <a href="https://www.domstol.se/globalassets/filer/domstol/hogstaforvaltningsdomstolen/2025/domar-och-beslut/1414-25.pdf">
            mål 1414-25 (pdf)
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www4.skatteverket.se/rattsligvagledning/edition/2026.14/420580.html">
            rättslig vägledning om grön teknik
          </a>
        </li>
        <li>
          Volvo Cars:{" "}
          <a href="https://www.volvocars.com/se/support/car/ex60/article/47d2c97fd33effd3c0a8cc3718c999b7-5571c831d6d70a2dc0a856171a81a790-8664b2fa77a7e089c0a8296870d1a409/">
            Leverera energi till ditt hushåll och elnätet
          </a>
          , <a href="https://www.volvocars.com/se/l/fri-hemladdning/">fri hemladdning</a> och{" "}
          <a href="https://azure-eu-assets.contentstack.com/v3/assets/blt84e01a6904dbd2e8/blt451c47f9968fd07c/6a32660a99f41ca4cfa7627d/Kundvillkor_fri_hemladdning_juni_2026.pdf">
            villkoren (pdf)
          </a>
        </li>
        <li>
          Volkswagen:{" "}
          <a href="https://www.volkswagen.de/de/elektromobilitaet/laden/laden-zuhause/bidirektionales-laden.html">
            Bidirektionales Laden
          </a>{" "}
          (på tyska) och{" "}
          <a href="https://www.vwgroup.se/nyheter--media/pressmeddelanden/2026/06/elbilen-som-kraftkalla-volkswagen-group-sverige-lanserar-laddbox-for-dubbelriktad-laddning">
            pressmeddelande om laddboxen från MOON
          </a>
        </li>
        <li>
          Ellevio:{" "}
          <a href="https://www.ellevio.se/nyheter/elbil-laddning/alla-pratar-om-v2x-v2h-v2g--men-vad-betyder-det/">
            V2X, V2H och V2G – vad betyder det?
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Kan jag använda min vanliga laddbox för V2H?",
            a: "Normalt inte. Både bilen och laddboxen måste klara dubbelriktad laddning och fungera ihop, och elinstallationen ska vara gjord för det. Fråga tillverkarna av bilen och boxen innan du köper något.",
          },
          {
            q: "Får jag grönt avdrag för en dubbelriktad laddbox?",
            a: "Ja, om laddningspunkten uppfyller de vanliga kraven. Högsta förvaltningsdomstolen har slagit fast att den dubbelriktade funktionen inte begränsar avdraget. Det är 50 procent av arbete och material, med ett tak på 50 000 kronor per person och år för all grön teknik.",
          },
          {
            q: "Kan elbilen ersätta ett hembatteri?",
            a: "Delvis, om bilen ofta står hemma och hela systemet stöder V2H. Batteriet är mycket större än ett vanligt hembatteri, men det hjälper inte huset när bilen är ute och kör.",
          },
        ]}
      />
    </ArticlePage>
  );
}
