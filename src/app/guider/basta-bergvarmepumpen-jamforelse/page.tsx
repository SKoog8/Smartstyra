import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import OffertBox from "@/components/OffertBox";
import QuickPicks from "@/components/QuickPicks";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("basta-bergvarmepumpen-jamforelse");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En bergvärmepump hämtar värme ur berggrunden via ett borrhål och värmer både husets radiatorer eller
          golvvärme och tappvarmvattnet.
        </strong>{" "}
        Den kostar mer än en luftvärmepump men täcker hela husets värme, även de kallaste dagarna. Många villaägare
        står inför valet när en 15–20 år gammal pump börjar ge upp. Här jämför vi de fyra svenska tillverkarnas
        aktuella inverterstyrda bergvärmepumpar för villor: NIBE S1256, Thermia Calibra E, IVT Geo 700 och CTC
        GeoPro One.
      </p>

      <QuickPicks
        picks={[
          {
            need: "Högst angiven verkningsgrad",
            pick: "NIBE S1256",
            why: "SCOP 6,22 för den största modellen i kallt klimat, och elprisstyrning med Smart Price Adaption.",
          },
          {
            need: "Byter pump och behåller borrhålet",
            pick: "Thermia Calibra E",
            why: "känner själv av hur mycket energi det gamla borrhålet klarar, utan att du behöver veta djupet.",
          },
          {
            need: "Vill veta priset i förväg",
            pick: "IVT Geo 700",
            why: "publicerar prisexempel från 151 000 kronor exklusive installation, och har köldmediet R290.",
          },
          {
            need: "Vill kunna kyla huset på sommaren",
            pick: "CTC GeoPro One",
            why: "finns med inbyggd frikyla från borrhålet i storlekarna 5–13 kW.",
          },
        ]}
        note="Urvalet bygger på tillverkarnas egna uppgifter, inte på våra tester. Rätt dimensionering och en bra installatör betyder mer än märket."
      />

      <Callout title="Så har vi jämfört" tone="mint">
        <p>
          Vi har inte testat pumparna själva. Uppgifterna kommer från tillverkarnas svenska produktsidor i december
          2026, som vi länkar till under Källor. Tillverkarna anger SCOP för olika storlekar, och SCOP är oftast högst
          för den största modellen i ett lågtempererat system. Jämför därför SCOP för den storlek och det
          värmesystem offerten gäller, inte bara tillverkarens bästa siffra.
        </p>
      </Callout>

      <h2>Fyra bergvärmepumpar sida vid sida</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Modell</th>
              <th>Effektstorlekar</th>
              <th>Högsta SCOP enligt tillverkaren</th>
              <th>Köldmedium</th>
              <th>Varmvatten</th>
              <th>Rekommenderat pris</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>NIBE S1256</td>
              <td>1,5–8, 3–13 och 4–18 kW</td>
              <td>6,22 (18 kW, kallt klimat, 35 °C)</td>
              <td>Nytt, mer klimatvänligt enligt NIBE</td>
              <td>Upp till cirka 300 liter</td>
              <td>Se NIBE:s prislista</td>
            </tr>
            <tr>
              <td>Thermia Calibra E</td>
              <td>2–8, 3–12 och 4–16 kW</td>
              <td>5,96 (16 kW, kallt klimat)</td>
              <td>R452B</td>
              <td>Rostfri beredare med TWS-teknik</td>
              <td>Via återförsäljare</td>
            </tr>
            <tr>
              <td>IVT Geo 700</td>
              <td>2–6, 2–8, 4–13 och 4–17 kW</td>
              <td>5,34 (6 kW, kallt klimat, lågtemperatur)</td>
              <td>R290 (propan)</td>
              <td>180 liter, cirka 290–300 liter vid 40 °C</td>
              <td>Från 151 000 kr</td>
            </tr>
            <tr>
              <td>CTC GeoPro One</td>
              <td>5, 9, 13 och 18 kW</td>
              <td>Anges inte på produktsidan</td>
              <td>R290 (propan)</td>
              <td>220 liter, över 300 liter tappvarmvatten</td>
              <td>143 500 kr (9 kW)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Priserna är tillverkarnas rekommenderade priser inklusive moms för själva pumpen. Borrning, installation
        och eventuella tillbehör tillkommer, så be alltid om ett totalpris. Alla fyra är inverterstyrda, vilket
        betyder att kompressorn varierar varvtalet efter värmebehovet i stället för att slå av och på.
      </p>

      <h2>NIBE S1256</h2>
      <p>
        S1256 är NIBE:s mest energieffektiva bergvärmepump enligt tillverkaren. Den största modellen har SCOP 6,22 i
        kallt klimat vid 35 °C framledning, och pumpen passar hus upp till cirka 400 kvadratmeter. Varmvattnet räcker
        till upp till cirka 300 liter. Wifi är inbyggt och pumpen kopplas till appen myUplink. Där finns{" "}
        <strong>Smart Price Adaption</strong>, som planerar driften efter elpriset på Nord Pool – NIBE uppger att den
        kan sänka den rörliga elkostnaden med 5–10 procent. Funktionen kräver ett elavtal med rörligt pris per kvart.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha högsta möjliga verkningsgrad och elprisstyrning direkt i pumpen.
        Läs mer i guiden om att <Link href="/guider/stall-in-varmekurvan-nibe">ställa in värmekurvan på NIBE</Link>.
      </p>

      <h2>Thermia Calibra E</h2>
      <p>
        Calibra E – samma pump som tidigare hette Calibra Eco – har SCOP 5,96 för 16 kW-modellen i kallt klimat. Det
        som utmärker den är funktionen <strong>Energy Source Control</strong>: pumpen känner av hur mycket energi den
        kan ta ut ur borrhålet utan att överbelasta det. Det gör den till ett bra val vid byte, eftersom gamla
        borrhål ibland är för korta för dagens effektivare pumpar. Thermia kallar den själv för utbytespumpen.
        Appen MyThermia ingår, och elprisstyrning går att lägga till med den kostnadsfria tjänsten Smart Price.
        Thermia lämnar en trygghetsförsäkring som är kostnadsfri de första sex åren och kan förlängas till totalt 18
        år, och tio års garanti på den rostfria varmvattenberedaren.
      </p>
      <p>
        <strong>Passar dig som</strong> byter ut en gammal pump och vill använda det borrhål du redan har. Se också{" "}
        <Link href="/guider/stall-in-varmekurvan-thermia">värmekurvan på Thermia</Link>.
      </p>

      <h2>IVT Geo 700</h2>
      <p>
        Geo 700 är IVT:s bergvärmepump med köldmediet R290, propan, som har ett GWP-värde på 3 – alltså
        mycket liten klimatpåverkan om det läcker ut. IVT anger SCOP för kallt klimat i både låg- och
        högtemperatursystem: 5,34 för den minsta modellen i ett lågtempererat system, och 3,80–4,13 i ett
        högtempererat. Det är ovanligt öppet redovisat och visar hur mycket värmesystemet påverkar. Wifi ingår och
        pumpen styrs med appen IVT Anywhere II. IVT lägger också ut prisexempel: från 151 000 kronor
        för den minsta modellen, exklusive installation.
      </p>
      <p>
        <strong>Passar dig som</strong> vill ha ett naturligt köldmedium och veta ungefär vad pumpen kostar innan du
        tar in offerter. Se <Link href="/guider/stall-in-varmekurvan-ivt">värmekurvan på IVT</Link>.
      </p>

      <h2>CTC GeoPro One</h2>
      <p>
        GeoPro One är CTC:s allt-i-ett-pump med köldmediet R290. Den har en inbyggd tank på 220 liter, ger
        enligt CTC över 300 liter tappvarmvatten och klarar framledning upp till 70 °C – bra för hus med gamla
        radiatorer som behöver hög temperatur. Storlekarna 5, 9 och 13 kW finns med inbyggd frikyla, som kyler huset
        på sommaren med det svala vattnet från borrhålet. Pumpen styrs med appen myUplink och är förberedd för
        smarta elnät. CTC lämnar tre års fabriksgaranti och tre års trygghetsförsäkring, som går att förlänga årsvis
        upp till 20 år. CTC anger inte SCOP på produktsidan – be om energimärkningen för den storlek du får offert på.
      </p>
      <p>
        <strong>Passar dig som</strong> vill kunna kyla huset sommartid eller har ett värmesystem som kräver hög
        temperatur. Se <Link href="/guider/stall-in-varmekurvan-ctc">värmekurvan på CTC</Link>.
      </p>

      <h2>Vilken ska du välja?</h2>
      <ul>
        <li>
          <strong>Byte med befintligt borrhål:</strong> fråga installatören om borrhålet räcker för den nya pumpen.
          En effektivare pump tar ut mer värme ur hålet. Thermias Energy Source Control är gjord för just det.
        </li>
        <li>
          <strong>Gamla radiatorer:</strong> jämför SCOP vid 55 °C, inte bara vid 35 °C. Skillnaden kan vara stor,
          som IVT:s siffror visar.
        </li>
        <li>
          <strong>Vill du styra efter elpriset:</strong> NIBE och Thermia har det i sina appar. Läs guiden om att{" "}
          <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra bergvärmepumpen efter elpriset</Link>.
        </li>
        <li>
          <strong>Service:</strong> välj ett märke som har en återförsäljare med service nära dig. En bergvärmepump
          ska hålla i 15–20 år.
        </li>
      </ul>

      <Callout title="Räkneexempel: lönar det sig att byta en gammal pump?" tone="butter">
        <p>
          Antag att huset behöver 20 000 kWh värme och varmvatten om året. Med en gammal pump som i praktiken ger 3 kWh
          värme per kWh el drar den 20 000 / 3 ≈ 6 700 kWh. En ny pump som ger 4,5 drar 20 000 / 4,5 ≈ 4 400 kWh.
          Skillnaden är cirka 2 300 kWh, eller 4 600 kronor om året med ett elpris på 2 kr/kWh. Verkningsgraderna och
          elpriset är antaganden – den gamla pumpens verkliga värde kan du räkna fram om du{" "}
          <Link href="/guider/mat-din-elforbrukning">mäter elförbrukningen</Link>. Prova med dina siffror i{" "}
          <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Installation och ROT-avdrag</h2>
      <p>
        Bergvärmepumpen ska installeras av en certifierad installatör, och elanslutningen av ett registrerat
        elinstallationsföretag. Borrning kräver i de flesta kommuner en anmälan eller ett tillstånd – fråga
        kommunen eller borrfirman innan. Du kan få ROT-avdrag för arbetskostnaden. Kontrollera aktuell procentsats
        och vad som räknas som arbete hos Skatteverket.
      </p>

      <OffertBox kind="varmepump" />

      <h2>Källor</h2>
      <ul>
        <li>
          NIBE: <a href="https://www.nibe.eu/sv-se/produkter/varmepumpar/bergvarmepumpar/s1256">NIBE S1256</a>
        </li>
        <li>
          Thermia:{" "}
          <a href="https://www.thermia.se/varmepumpar/bergvarmepumpar-jordvarmepumpar/calibra-e-bergvarmepump-jordvarmepump/">
            Calibra E
          </a>
        </li>
        <li>
          IVT:{" "}
          <a href="https://www.ivt.se/varmepumpar/berg-jord-sjovarmepumpar/ivt-geo-700/fakta--priser/">
            Geo 700 – fakta och priser
          </a>
        </li>
        <li>
          CTC: <a href="https://ctc.se/produkter/bergvarmepumpar/ctc-geopro-one">CTC GeoPro One</a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/rotochrutarbete.4.2e56d4ba1202f95012080002966.html">
            Rot- och rutarbete
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vilken bergvärmepump är bäst i test?",
            a: "Vi har inte testat pumparna själva. Enligt tillverkarnas uppgifter har NIBE S1256 högst angiven SCOP. Men siffrorna gäller olika storlekar, och dimensionering och installation påverkar resultatet mer än märket.",
          },
          {
            q: "Kan jag behålla mitt gamla borrhål?",
            a: "Ofta, men inte alltid. En ny, effektivare pump tar ut mer värme ur hålet, och ett för kort borrhål kan frysa. Låt installatören kontrollera djupet eller välj en pump som anpassar sig efter borrhålet.",
          },
          {
            q: "Vad betyder SCOP för en bergvärmepump?",
            a: "SCOP är årsverkningsgraden: hur många kWh värme pumpen ger per kWh el under ett år. Värdet är högre vid 35 °C framledning (golvvärme) än vid 55 °C (radiatorer).",
          },
        ]}
      />
    </ArticlePage>
  );
}
