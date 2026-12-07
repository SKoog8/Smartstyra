import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("varmepumpsberedare-lonar-det-sig");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En värmepumpsberedare är en varmvattenberedare med en inbyggd liten värmepump, som värmer vattnet med värme
          från luften i stället för bara med en elpatron.
        </strong>{" "}
        Boverket beskriver att den kan hämta värmen från uteluften, från luften i rummet där den står eller från
        frånluften som lämnar huset genom ventilationen. Har du direktverkande el eller luft-luft-värmepump värms
        varmvattnet i dag troligen helt med el, och då kan en värmepumpsberedare ta bort en stor del av den
        förbrukningen. Men det finns hus där den gör liten nytta. Här är hur du ser skillnaden.
      </p>

      <h2>Så mycket el går till varmvattnet</h2>
      <p>
        I ett av Energimyndighetens räkneexempel för villor går drygt 3 000 kWh per år till varmvatten, och då är beredarens
        egna värmeförluster inte medräknade. Ditt hus kan ligga både över och under det – det beror mest på hur många ni
        är och hur länge ni duschar. Har du en vanlig elberedare blir i stort sett varje kilowattimme värme i tanken en
        kilowattimme på elräkningen. Det är den delen en värmepumpsberedare kan krympa. Vill du veta hur stor del av
        din förbrukning det handlar om, läs guiden om <Link href="/guider/normal-elforbrukning-villa">normal
        elförbrukning i villa</Link>.
      </p>

      <h2>Vad betyder COP på en värmepumpsberedare?</h2>
      <p>
        COP anger hur många kilowattimmar värme beredaren ger per kilowattimme el. NIBE anger till exempel COP 3,57
        och 3,69 för sin MT-WH21, och Stiebel Eltron anger COP 2,92 för WWK 222, mätt enligt standarden EN 16147 med 20
        grader varm luft. Siffrorna gäller vid provningens förhållanden. Med kallare luft blir det mindre värme:
        Stiebel Eltron anger att samma beredare ger i snitt 1,6 kW vid 15 grader men 1,2 kW vid 7 grader. Kolla också
        energimärkningen, som visar energiklass och vilken tappprofil (M, L, XL) beredaren klarar.
      </p>

      <h2>När lönar sig en värmepumpsberedare?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Ditt hus</th>
              <th>Passar en värmepumpsberedare?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Direktverkande el eller luft-luft-värmepump och vanlig elberedare</td>
              <td>Ofta. Det är här besparingen kan bli störst.</td>
            </tr>
            <tr>
              <td>Bergvärme, luft-vatten- eller frånluftsvärmepump som redan gör varmvattnet</td>
              <td>Sällan. Varmvattnet görs redan med värmepump.</td>
            </tr>
            <tr>
              <td>Fjärrvärme</td>
              <td>Sällan. Varmvattnet kommer redan från fjärrvärmen.</td>
            </tr>
            <tr>
              <td>Få personer och liten varmvattenförbrukning</td>
              <td>Räkna noga. Ju mindre varmvatten, desto längre återbetalningstid.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Var den står avgör mycket</h2>
      <p>
        Värmen som beredaren tar ur luften kommer någonstans ifrån. Står den i en uppvärmd tvättstuga hämtar den värme
        som husets uppvärmning har betalat för, och rummet blir svalare. Med direktverkande el i det rummet blir en del
        av besparingen då bara flyttad till elementen. En plats där det finns spillvärme, till exempel ett pannrum, ett
        garage som hålls frostfritt eller anslutning till frånluften, är bättre.
      </p>
      <p>
        Rummet får inte heller vara för kallt. I NIBE:s installationsanvisning för MT-WH 2029 står att den ska stå
        frostfritt i ett rum med 5–35 grader, och Stiebel Eltron anger att WWK 222 arbetar med luft mellan −5 och +42
        grader. Beredaren har en kompressor och en fläkt som hörs: Stiebel Eltron anger 45 dB(A) på en meters avstånd
        för WWK 222. Ställ den inte vägg i vägg med sovrummet.
      </p>

      <h2>Elpatronen finns kvar</h2>
      <p>
        De flesta värmepumpsberedare har också en elpatron. I NIBE:s anvisning för MT-WH 2029 används den när
        värmepumpen inte räcker till, när luften är kallare än en inställd gräns och för legionellafunktionen, som kan ställas
        in att värma vattnet till 65 grader en gång i veckan. Kontrollera att elpatronen inte står på mer än den behöver, annars
        försvinner besparingen.
      </p>

      <Callout title="Räkneexempel – byt ut siffrorna mot dina egna" tone="butter">
        <p>
          Antag att varmvattnet och beredarens förluster i dag kräver 3 500 kWh el per år i en vanlig elberedare. Antag
          vidare att värmepumpsberedaren i ditt hus når en COP på 2,5 över året, lägre än labbvärdet eftersom elpatronen
          och kallare luft drar ner. Då behövs 3 500 / 2,5 = 1 400 kWh, en minskning med 2 100 kWh. Med ett totalt
          elpris på 2 kr/kWh blir det 4 200 kronor per år – före avdrag för värme som tas från uppvärmda rum. Dela sedan
          merkostnaden jämfört med en vanlig elberedare med den årliga besparingen, så ser du hur många år det tar att
          tjäna in den.
        </p>
      </Callout>
      <p>
        Räkna gärna på resten av huset i <Link href="/kalkylator">kalkylatorn</Link>.
      </p>

      <h2>Bidrag och rotavdrag</h2>
      <p>
        En styrbar varmvattenberedare med inbyggd värmepump är en av åtgärderna i Boverkets bidrag för
        energieffektivisering i småhus. Bidraget är högst 30 procent av materialkostnaden och högst 60 000 kronor per
        hus. Det gäller hus med värdeår före 1990 som inte har fjärrvärme, och produkten måste ligga i någon av de två
        högsta energiklasserna som är vanliga för produktgruppen enligt EU:s databas EPREL. Bidraget betalas inte ut om
        det blir mindre än 10 000 kronor, alltså behövs materialkostnader på minst 33 334 kronor. En beredare ensam
        räcker inte alltid dit, men den kan kombineras med andra åtgärder. Arbetet kan i stället ge rotavdrag på 30
        procent av arbetskostnaden. Läs villkoren hos Boverket och Skatteverket innan du beställer.
      </p>

      <h2>Styr den efter elpriset</h2>
      <p>
        En värmepumpsberedare värmer långsammare än en vanlig elberedare, eftersom värmepumpen ger
        mindre effekt – Stiebel Eltrons WWK 222 ger till exempel 1,2–1,6 kW värme. Den behöver därför fler timmar på sig. Att den är styrbar gör att den kan värma när elen är billig, men
        ge den tillräckligt många timmar per dygn. Hur du styr en vanlig beredare beskriver vi i guiderna om att{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-shelly">styra varmvattenberedaren med Shelly</Link> och{" "}
        <Link href="/guider/styr-varmvattenberedaren-med-kontaktor">med en kontaktor</Link>. Har du luft-luft-värmepump
        till rummen, se också <Link href="/guider/luft-luft-varmepump-pa-vintern">rätt inställningar på
        vintern</Link>.
      </p>
      <Callout title="Installation" tone="clay">
        <p>
          Röranslutningen görs av en VVS-installatör och elanslutningen av ett registrerat elinstallationsföretag.
          Kanalanslutning till frånluft eller uteluft påverkar ventilationen och ska planeras av en fackman.
        </p>
      </Callout>

      <h2>Källor</h2>
      <ul>
        <li>
          Boverket:{" "}
          <a href="https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/">
            Bidrag för energieffektivisering i småhus
          </a>{" "}
          och{" "}
          <a href="https://www.boverket.se/sv/bidrag--garantier/bidrag-for-energieffektivisering-i-smahus/mojliga-energieffektiviseringsatgarder/">
            Möjliga energieffektiviseringsåtgärder
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/sa-mycket-kan-du-spara-pa-att-energieffektivisera-ditt-hus/">
            Så mycket kan du spara på att effektivisera ditt hus
          </a>{" "}
          och{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/minska-behovet-av-varme-och-varmvatten/varmvatten/">
            Varmvatten
          </a>
        </li>
        <li>
          Skatteverket:{" "}
          <a href="https://www.skatteverket.se/privat/fastigheterochbostad/rotarbeteochrutarbete/safungerarrotavdraget.4.5947400c11f47f7f9dd80004014.html">
            Så fungerar rotavdraget
          </a>
        </li>
        <li>
          NIBE: <a href="https://www.nibe.com/products/water-heaters-and-accumulator-tanks/mt-wh21">MT-WH21</a> och{" "}
          <a href="https://professional.nibe.eu/document/Installer%20manual%20(IHB)/0714255999%20EN.pdf">
            installationsanvisning MT-WH 2029
          </a>
        </li>
        <li>
          Stiebel Eltron:{" "}
          <a href="https://www.stiebel-eltron.com/en/home/products-solutions/dhw/dhw_heat_pumps/wwk-222-302--h-/wwk-222.html">
            WWK 222 – tekniska data
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Lönar sig en värmepumpsberedare om jag har bergvärme?",
            a: "Sällan. Bergvärmepumpen gör redan varmvattnet med värmepump, så det finns lite el kvar att spara.",
          },
          {
            q: "Kan jag få bidrag för en värmepumpsberedare?",
            a: "Ja, om den är styrbar, har hög energiklass och huset har värdeår före 1990 och inte har fjärrvärme. Bidraget är 30 procent av materialkostnaden och betalas bara ut om det blir minst 10 000 kronor.",
          },
          {
            q: "Blir rummet kallt av en värmepumpsberedare?",
            a: "Den tar värme ur luften i rummet, så det blir svalare. Därför passar den bäst där det finns spillvärme, eller ansluten till frånluften.",
          },
        ]}
      />
    </ArticlePage>
  );
}
