import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("tillaggsisolera-vinden");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att tilläggsisolera vinden är att lägga mer isolering ovanpå vindsbjälklaget, alltså golvet på den kalla vinden
          ovanför bostaden, så att mindre värme läcker ut genom taket.
        </strong>{" "}
        Varm luft stiger uppåt, och enligt Energimyndigheten försvinner ungefär 15 procent av värmen i en äldre villa
        genom vinden och taket. Åtgärden räknas som en av de enklare och mer lönsamma, men den sparar olika mycket
        beroende på hur tjock isoleringen är i dag och hur du värmer huset. Den kan också ge fuktproblem om den görs fel.
        Här går vi igenom hur du tar reda på om det lönar sig hos dig.
      </p>

      <h2>Hur mycket isolering har du i dag?</h2>
      <p>
        Börja med att mäta. Energimyndigheten skriver att många äldre vindsisoleringar bara är 5–10 centimeter, och att
        tilläggsisolering är särskilt lönsam om isoleringen är tunnare än 20 centimeter. Ofta går det att få plats med upp
        till 50 centimeter.
      </p>
      <ul>
        <li>Stick ner en tumstock i isoleringen tills den tar stopp mot bjälklaget och läs av.</li>
        <li>Är det skivor, mät vid en takstol eller i en skarv.</li>
        <li>Mät på flera ställen. Isoleringen ska ligga jämnt över hela ytan, utan glipor och nedtrampade partier.</li>
        <li>Mät vindens yta, så vet du ungefär hur mycket material som behövs.</li>
      </ul>
      <p>
        Har du en <Link href="/guider/energideklaration-villa">energideklaration</Link> kan den innehålla ett
        åtgärdsförslag om vinden. En termografering med värmekamera är ett annat sätt att se var huset läcker värme, och
        enligt Energimyndigheten också ett bra sätt att kontrollera arbetet efteråt.
      </p>

      <h2>Så räknar du på besparingen</h2>
      <p>
        Värmen som går ut genom vindsbjälklaget är ungefär U-värdet gånger ytan gånger hur mycket kallare det är ute än
        inne under eldningssäsongen, räknat i gradtimmar. Ett lägre U-värde betyder bättre isolering. Hur många gradtimmar
        ditt hus har beror på var du bor och hur varmt du har inne.
      </p>
      <Callout title="Räkneexempel (med antaganden)">
        <p>
          Energimyndigheten räknar i ett exempel med ett 1940-talshus där vindens U-värde sänks från 0,48 till 0,13 W/m²K.
          Antag att vindsbjälklaget är 80 m² och att huset har 100 000 gradtimmar per år. Förbättringen blir 0,35 × 80 =
          28 watt per grad. 28 W × 100 000 gradtimmar = 2 800 000 Wh, alltså ungefär <strong>2 800 kWh värme per år</strong>.
        </p>
        <p>
          Hur mycket el det motsvarar beror på uppvärmningen. Med direktverkande el eller elpanna sparar du ungefär lika
          många kWh el. Med en värmepump som i snitt ger 3 kWh värme per kWh el blir det runt 930 kWh el.
        </p>
        <p>
          Med ett antaget totalpris på 2 kr/kWh inklusive nät och skatt blir det ungefär 5 600 kr per år med direktverkande
          el och 1 900 kr per år med värmepumpen. Dela kostnaden för isoleringen, efter avdrag och bidrag, med den årliga
          besparingen så får du ungefär hur många år det tar att tjäna in.
        </p>
      </Callout>
      <p>
        Siffran stämmer med Energimyndighetens eget exempel: går du från 10 till 25 centimeter isolering minskar
        värmebehovet med cirka 2 800 kWh per år. Har du redan en tjock isolering blir vinsten mycket mindre. I
        Energimyndighetens exempel med ett 1970-talshus sänks U-värdet bara från 0,28 till 0,20. Med samma antaganden som
        ovan blir det runt 640 kWh värme per år.
      </p>
      <p>
        Vet du inte hur mycket av elen som går till värme, börja med{" "}
        <Link href="/guider/normal-elforbrukning-villa">normal elförbrukning i villa</Link> eller{" "}
        <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Lösull eller skivor?</h2>
      <p>
        Det vanliga är att blåsa ut lösull över den befintliga isoleringen eller att rulla ut mattor eller skivor på
        bjälklaget. Enligt Energimyndigheten består kostnaden till största delen av arbete och till en mindre del av
        material. Boverket påpekar att ett material med lägre lambdavärde isolerar mer per centimeter, vilket spelar roll
        om det är trångt. Anlitar du någon för lösull rekommenderar Energimyndigheten en certifierad utförare, till exempel
        enligt Behörig lösull.
      </p>

      <h2>Fukten: det du måste tänka på</h2>
      <p>
        När du isolerar mellan bostaden och vinden blir vinden kallare, och kallare luft blir oftast fuktigare. Både
        Boverket och Energimyndigheten lägger stor vikt vid det här:
      </p>
      <ul>
        <li>
          <strong>Kontrollera skicket först.</strong> Finns mögel eller röta i bjälklaget eller på undertaket ska orsaken
          åtgärdas innan du isolerar.
        </li>
        <li>
          <strong>Stoppa varm inomhusluft.</strong> Täta vindsluckan och genomföringar för rör, ventilation och kablar, så
          att fuktig luft inte tar sig upp. Hus byggda före 1980-talet saknar enligt Energimyndigheten oftast tätskikt,
          vilket ger större risk.
        </li>
        <li>
          <strong>Blockera inte ventilationen.</strong> Luftspalterna vid takfoten och ventilerna på gaveln ska vara fria.
        </li>
        <li>
          <strong>Tänk på det som hamnar kallare.</strong> Rör kan frysa och ventilationskanaler kan behöva isoleras.
          Kondens på murstocken är ett varningstecken.
        </li>
        <li>
          <strong>Elen på vinden.</strong> Behöver kablar eller kopplingsdosor flyttas eller göras om ska det göras av ett
          registrerat elinstallationsföretag.
        </li>
      </ul>
      <p>
        Energimyndigheten rekommenderar att du tar hjälp av en fuktsakkunnig om du är osäker. Kommunens energi- och
        klimatrådgivning är gratis och opartisk. Kontrollera vinden under den första vintern efteråt: dålig lukt eller
        synligt mögel är tecken på att något är fel.
      </p>

      <h2>Rotavdrag och bidrag</h2>
      <ul>
        <li>
          <strong>Rotavdrag:</strong> Skatteverket anger att arbete med tilläggsisolering ger rätt till rotavdrag. Avdraget
          är 30 procent av arbetskostnaden, högst 50 000 kr per person och år. Eftersom vindsisolering mest är arbete är
          det här ofta det viktigaste stödet.
        </li>
        <li>
          <strong>Bidrag för energieffektivisering i småhus:</strong> tilläggsisolering av klimatskärmen, där taket ingår,
          kan ge bidrag med högst 30 procent av materialkostnaden. Huset ska ha värdeår före 1990 och inte ha fjärrvärme,
          och bidraget måste bli minst 10 000 kr, alltså minst 33 334 kr i material. Med bara vinden räcker
          materialkostnaden inte alltid till, men gränsen gäller ansökan, så flera åtgärder kan räknas ihop. Ansök inom
          sex månader från att arbetet påbörjades, och räkna inte med pengarna förrän du har fått beslut.
        </li>
      </ul>
      <p>
        Be om en offert där material och arbete står var för sig. Det behövs för både rotavdraget och bidraget.
      </p>

      <h2>Sänk värmen efteråt</h2>
      <p>
        En bättre isolerad vind gör huset varmare med samma värme. Pengarna sparar du först när du sänker värmekurvan eller
        termostaterna, se <Link href="/guider/stall-in-varmekurvan-nibe">ställ in värmekurvan</Link>. Har du dessutom
        drag från fönster och dörrar är det billigt att åtgärda samtidigt, se{" "}
        <Link href="/guider/tata-fonster-och-dorrar-mot-drag">täta fönster och dörrar mot drag</Link>. Funderar du på
        större åtgärder, läs <Link href="/guider/byta-fonster-lonar-det-sig">när det lönar sig att byta fönster</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/tillaggsisolering/vindsisolering/">
            Husguiden – Vindsisolering
          </a>{" "}
          och{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/sa-mycket-kan-du-spara-pa-att-energieffektivisera-ditt-hus/">
            Så mycket kan du spara på att effektivisera ditt hus
          </a>
        </li>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/energiguiden/energirenovera-smahus/5.valja_atgarder/vind/">
            Tilläggsisolera vinden
          </a>{" "}
          och{" "}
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
            q: "Lönar det sig att tilläggsisolera vinden?",
            a: "Oftast, om isoleringen i dag är tunnare än 20 centimeter. Energimyndigheten räknar med cirka 2 800 kWh mindre värmebehov per år när 10 centimeter isolering kompletteras till 25. Med värmepump blir besparingen i el mindre.",
          },
          {
            q: "Hur tjock ska isoleringen på vinden vara?",
            a: "Det finns ingen enda rätt siffra, men Energimyndigheten skriver att det i många fall går att få plats med upp till 50 centimeter. Ju tunnare isoleringen är i dag, desto mer ger varje ny centimeter.",
          },
          {
            q: "Får man rotavdrag för tilläggsisolering?",
            a: "Ja. Skatteverket anger att arbete med tilläggsisolering ger rätt till rotavdrag, 30 procent av arbetskostnaden. Materialet kan i stället ge bidrag för energieffektivisering i småhus om villkoren är uppfyllda.",
          },
        ]}
      />
    </ArticlePage>
  );
}
