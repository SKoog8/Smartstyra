import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-ivt");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Värmekurvan är den inställning som bestämmer hur varmt vatten IVT-värmepumpen skickar ut i element eller
          golvvärme vid olika utetemperaturer.
        </strong>{" "}
        Är den för hög betalar du för värme du inte behöver. Enligt IVT sparar du ungefär fem procent av elen till
        uppvärmningen för varje grad du sänker inomhus på vintern. Den här guiden utgår från IVT:s nyare pumpar med
        pekskärm, som Geo 600 och AirX.
      </p>

      <h2>Baspunkt, ändpunkt och komfortpunkt</h2>
      <p>IVT beskriver kurvan med punkter i stället för en siffra:</p>
      <ul>
        <li>
          <strong>Baspunkten</strong> styr framledningen när det är mildare ute. Justera den när det är plusgrader: höj
          om det är för kallt inne, sänk om det är för varmt.
        </li>
        <li>
          <strong>Ändpunkten</strong> är framledningstemperaturen vid den lägsta utetemperaturen, och den bestämmer
          därför kurvans lutning. Justera den när det är minusgrader.
        </li>
        <li>
          <strong>Komfortpunkten</strong> finns bara om kurvan är inställd för det. Med den kan du böja kurvan i en
          enskild punkt, till exempel runt noll grader, där många hus känns kalla.
        </li>
      </ul>
      <p>
        Vilken kurvtyp pumpen använder – bara ändpunkter eller med extra komfortpunkt – väljs i installatörsmenyn. IVT
        skriver också att värmekurvan i vissa pumpar bara går att nå i installatörsmenyn.
      </p>

      <h2>Var hittar du kurvan?</h2>
      <p>
        På Geo 600 finns den under <strong>Meny › Värmekrets 1 › Värmekurva VK1</strong>. Där justerar du bas-,
        komfort- och ändpunkt i en graf, och i läget med bara ändpunkter även högsta framledningstemperatur. Har du fler
        värmekretsar, till exempel golvvärme på en egen shunt, har varje krets en egen kurva. Äldre IVT-pumpar med
        andra styrningar har andra menyer – kontrollera i manualen för din modell.
      </p>

      <h2>Ställ in kurvan steg för steg</h2>
      <ol>
        <li>
          <strong>Öppna termostaterna.</strong> IVT råder dig att låta termostaterna på element och golvslingor stå
          fullt öppna. Stängda termostater bromsar flödet, och pumpen kompenserar med högre temperatur.
        </li>
        <li>
          <strong>Är det för kallt eller varmt när det är minusgrader ute?</strong> Ändra ändpunkten lite.
        </li>
        <li>
          <strong>Är det för kallt eller varmt när det är plusgrader?</strong> Ändra baspunkten lite.
        </li>
        <li>
          <strong>Vänta ett till två dygn</strong> innan nästa ändring. Enligt IVT tar det tid för huset att anpassa sig.
        </li>
        <li>Upprepa tills det stämmer både en kall och en mild dag. Det kan ta några veckor.</li>
      </ol>
      <Callout title="Rådet från IVT" tone="butter">
        <p>
          IVT avråder från att ändra kurvan utan tekniska kunskaper och föreslår att du pratar med din installatör om
          du är osäker. Skriv upp de ursprungliga värdena innan du ändrar något, så kan du alltid gå tillbaka.
        </p>
      </Callout>
      <Callout title="Räkneexempel: vad är en grad värd?">
        <p>
          Antag att värmepumpen använder 8 000 kWh el om året till uppvärmning och att elen kostar 2 kr/kWh allt
          inräknat. Båda siffrorna är antaganden. En grad lägre ger ungefär 5 % = 400 kWh mindre per år, runt 800 kr.
          Räkna på ditt eget hus i <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Golvvärme</h2>
      <p>
        Golvvärme behöver en lägre kurva än radiatorer, och små radiatorer en högre. Ställ aldrig in en högre
        framledning än golvtillverkaren rekommenderar.
      </p>

      <h2>Elprisstyrning med SmartGrid</h2>
      <p>
        I appen IVT Anywhere II finns funktionen SmartGrid. Den delar in dygnet i hög-, neutral- och lågprisperioder
        och sänker eller höjer temperaturen runt den nivå du väljer. Enligt IVT kräver det ett elavtal med kvarts- eller
        timpris och en uppkopplad pump. Hur många grader den får flytta beror på pumpens kommunikationsmodul. IVT
        rekommenderar den inte för frånluftsvärmepumpar.
      </p>
      <p>
        Ställ in kurvan först. Prisstyrning flyttar värmen till billiga timmar, men den rättar inte till en kurva som
        ger för mycket värme. Läs mer om att{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra bergvärmepumpen efter elpriset</Link>. Har du
        en annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-thermia">Thermia</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-ctc">CTC</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          IVT:{" "}
          <a href="https://vvs.teamwahlin.se/wp-content/uploads/2022/10/Agarmanual-IVT-Geo-600-C.pdf">
            Användarhandledning Geo 600C
          </a>{" "}
          (2022, värmekurva VK1 och värmeinställningar)
        </li>
        <li>
          IVT: <a href="https://www.ivt.se/energispararen/vad-betyder-varmekurvan/">Vad betyder värmekurvan och kan jag ändra den?</a>
        </li>
        <li>
          IVT: <a href="https://www.ivt.se/energispararen/smartare-varmepump-med-smartgrid/">Smartare värmepump med SmartGrid</a>
        </li>
        <li>
          IVT: <a href="https://www.ivt.se/support/faq/">Vanliga frågor</a> och{" "}
          <a href="https://www.ivt.se/support/manualer/">manualer</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad är skillnaden mellan baspunkt och ändpunkt?",
            a: "Baspunkten styr framledningen när det är milt ute, ändpunkten när det är som kallast och därmed kurvans lutning. Justera baspunkten vid plusgrader och ändpunkten vid minusgrader.",
          },
          {
            q: "Varför hittar jag inte värmekurvan i min IVT?",
            a: "I vissa IVT-pumpar finns värmekurvan bara i installatörsmenyn. Kontrollera manualen eller fråga din installatör.",
          },
          {
            q: "Hur länge ska jag vänta mellan ändringarna?",
            a: "Ett till två dygn enligt IVT, eftersom huset behöver tid att anpassa sig till den nya inställningen.",
          },
        ]}
      />
    </ArticlePage>
  );
}
