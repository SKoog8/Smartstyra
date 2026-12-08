import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-panasonic-aquarea");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          En Panasonic Aquarea är en luft/vatten-värmepump: den värmer vattnet i radiatorerna eller golvvärmen. Hur varmt
          vattnet blir bestäms av en kurva som följer utetemperaturen.
        </strong>{" "}
        Ligger kurvan högre än huset behöver får du varmare vatten än nödvändigt, sämre verkningsgrad och oftare hjälp av
        elpatronen. Här går vi igenom var kurvan finns och hur du sänker den utan att frysa.
      </p>

      <Callout tone="butter" title="Gäller den här manualen">
        Menynamnen och fabriksvärdena nedan kommer från Panasonics svenska bruksanvisning för Aquarea hydromodul med tank
        (bland annat inomhusenhet WH-ADC0509L3E5 och utomhusenhet WH-WDG05LE5). Andra Aquarea-modeller och äldre
        fjärrkontroller kan ha andra namn och gränser – jämför med manualen för din modell.
      </Callout>

      <h2>Kompenseringskurvan – fyra siffror</h2>
      <p>
        Panasonic kallar värmekurvan <strong>kompenseringskurva</strong>. Den bestäms av två punkter: en vattentemperatur
        vid en kall utetemperatur och en vattentemperatur vid en mild utetemperatur. Mellan punkterna räknar pumpen fram en
        rak linje. Fabriksvärdena i manualen är:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Punkt</th>
              <th>Utetemperatur (X-axel)</th>
              <th>Vattentemperatur (Y-axel)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Kall punkt</td><td>−5 °C</td><td>55 °C</td></tr>
            <tr><td>Mild punkt</td><td>15 °C</td><td>35 °C</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Utetemperaturerna kan ställas mellan −20 och 15 °C. Vattentemperaturerna kan ställas mellan 20 och 75 °C för
        WH-WDG-modellen, men pumpen har dessutom egna gränser för vilken vattentemperatur den klarar.
      </p>
      <p>
        <strong>Räkneexempel med fabriksvärdena:</strong> mellan −5 och 15 °C ute sjunker vattentemperaturen 20 grader på
        20 graders skillnad, alltså 1 grad per grad. Vid 5 °C ute blir vattnet då 45 °C. Kallare än −5 °C planar kurvan ut
        på 55 °C, och varmare än 15 °C ligger den kvar på 35 °C.
      </p>
      <p>
        Fabrikskurvan är ett startvärde och inte anpassad efter ditt hus. 55 °C vid −5 °C är högt för golvvärme. Med
        golvvärme eller stora radiatorer räcker ofta en lägre kurva. Vilken som passar beror på huset, så sänk i små steg
        enligt nästa avsnitt.
      </p>

      <h2>Var hittar jag inställningen?</h2>
      <p>
        I manualen ligger kurvan under <strong>Meny → 6 Installatörsinst. → Driftinställningar → 6.1 Värme →
        Vattentemp. för värme PÅ</strong>. Där väljer du mellan <em>Kompenseringskurva</em> och <em>Direkt</em>. Med
        Direkt håller pumpen en fast vattentemperatur oavsett väder (i manualens exempel 35 °C), vilket sällan är
        det mest energisnåla i ett hus som behöver mer värme när det är kallt.
      </p>
      <p>
        Har du två värmezoner, till exempel golvvärme nere och radiatorer uppe, ställs kurvan in för varje zon.
      </p>
      <Callout tone="clay" title="Det är installatörsmenyn">
        Menyn heter installatörsinställningar av en anledning. Fotografera eller skriv upp alla värden innan du ändrar,
        så kan du alltid gå tillbaka. Ändra bara de inställningar som beskrivs här. Är du osäker, be installatören göra
        det vid nästa service.
      </Callout>

      <h2>Så sänker du kurvan steg för steg</h2>
      <ol>
        <li>
          <strong>Öppna termostaterna.</strong> Stängda termostater på element eller golvvärme gör att pumpen måste
          leverera varmare vatten för att värmen ska räcka i resten av huset. Ha dem helt öppna i rummen du vill ha
          varmast när du ställer in kurvan.
        </li>
        <li>
          <strong>Sänk den kalla punktens vattentemperatur 1–2 grader.</strong> Det påverkar mest när det är kallt ute.
        </li>
        <li>
          <strong>Vänta ett till två dygn.</strong> Huset reagerar långsamt, särskilt med golvvärme i betong. Ändrar du
          igen innan det har stabiliserat sig vet du inte vilken ändring som gjorde vad.
        </li>
        <li>
          <strong>Fortsätt tills det blir för svalt, och gå sedan tillbaka ett steg.</strong> Det är den lägsta kurva som
          håller den temperatur du vill ha.
        </li>
        <li>
          <strong>Justera den milda punkten på samma sätt</strong> om det är för varmt eller för kallt just när det är
          plusgrader ute.
        </li>
      </ol>
      <p>
        En tumregel som många använder för alla värmepumpar: blir det för kallt bara när det är riktigt kallt ute, höj den
        kalla punkten. Blir det för varmt eller för kallt oavsett väder, flytta båda punkterna lika mycket.
      </p>

      <h2>Två inställningar till som påverkar elräkningen</h2>
      <h3>Utomhustemperatur för värme AV</h3>
      <p>
        Över den här utetemperaturen stänger pumpen av värmen. Fabriksvärdet i manualen är <strong>24 °C</strong>. Det
        betyder att pumpen får värma huset även en riktigt mild vårdag. Vill du att värmen ska stå still tidigare kan du
        sänka värdet. Hur lågt det kan gå utan att det blir kallt inomhus beror på huset.
      </p>
      <h3>Värmare PÅ/AV – när elpatronen får hjälpa till</h3>
      <p>
        Aquarean har en elektrisk reservvärmare. Fabriksvärdena i manualen är att den får slå till först när det är
        <strong> 0 °C eller kallare ute</strong>, efter en <strong>fördröjning på 30 minuter</strong>, och när vattnet är{" "}
        <strong>4 grader under</strong> inställd temperatur. Den slår av när vattnet är 2 grader under. Ett lågt
        börvärde på kurvan gör att pumpen oftare når målet på egen hand. Läs mer i{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
      </p>
      <p>
        Manualen nämner också att kompressorn stoppar och reservvärmaren slår till om vattnet som kommer in i pumpen är
        kallare än 10 °C. Det kan hända om systemet har fått svalna mycket, till exempel efter ett längre stopp.
      </p>

      <h2>Andra saker som hjälper</h2>
      <ul>
        <li>
          <strong>Håll utedelen fri.</strong> Panasonic skriver att systemet kan få svårt att värma om luftintaget eller
          avtappningen blockeras, till exempel av en snöhög. Se{" "}
          <Link href="/guider/avfrostning-varmepump">avfrostning och is på utedelen</Link>.
        </li>
        <li>
          <strong>Sänk inte för mycket på natten.</strong> En kurva som sänks och höjs kraftigt kan kosta mer än den
          sparar. Se <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning – lönar det sig?</Link>
        </li>
        <li>
          <strong>Använd semestertimern</strong> när du är bortrest. Den sänker temperaturen under perioden och återgår
          sedan av sig själv.
        </li>
        <li>
          <strong>Rengör vattenfiltret.</strong> Panasonic skriver i manualen att det ska rengöras minst en gång per år.
        </li>
      </ul>
      <p>
        Har du en annan värmepump? Se guiderna för{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-ivt">IVT</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-thermia">Thermia</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-ctc">CTC</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-daikin-altherma">Daikin Altherma</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Panasonic:{" "}
          <a href="https://www.vvsobadrum.se/pub_docs/files/WEB-ACXF55-36210-SV.pdf">
            Bruksanvisning Luft-till-vatten hydromodul + Tank (svenska)
          </a>{" "}
          – kompenseringskurva, fabriksvärden, värmare PÅ/AV, problemlösning och skötsel
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad är kompenseringskurva på Panasonic Aquarea?",
            a: "Det är Panasonics namn på värmekurvan. Du anger en vattentemperatur vid en kall och en vid en mild utetemperatur, och pumpen räknar fram vattentemperaturen däremellan. Fabriksvärdena i manualen är 55 °C vid −5 °C och 35 °C vid 15 °C.",
          },
          {
            q: "Var ställer jag in värmekurvan på Aquarea?",
            a: "Enligt den svenska manualen under Meny → 6 Installatörsinst. → Driftinställningar → 6.1 Värme → Vattentemp. för värme PÅ. Skriv upp de gamla värdena innan du ändrar.",
          },
          {
            q: "Hur mycket ska jag sänka åt gången?",
            a: "1–2 grader på vattentemperaturen, och vänta sedan ett till två dygn innan nästa ändring. Golvvärme i betong reagerar extra långsamt.",
          },
          {
            q: "Är kompenseringskurva eller direkt bäst?",
            a: "I ett vanligt hus som behöver mer värme när det är kallt är kompenseringskurvan oftast mest energisnål, eftersom vattnet inte blir varmare än vädret kräver.",
          },
        ]}
      />
    </ArticlePage>
  );
}
