import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("sanka-temperaturen-i-spabadet");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Att sänka temperaturen i spabadet betyder att vattnet får stå svalare när ingen badar, så att mindre värme
          läcker ut.
        </strong>{" "}
        För ett bad som drar 2 500 kWh om året sparar varje grad ungefär 1,3 kWh per vecka, enligt vår uträkning. Några
        timmars sänkning ger nästan ingenting. En vecka eller mer med tio grader lägre märks.
      </p>

      <h2>Hur mycket sparar du per grad?</h2>
      <p>
        Värmeförlusten följer skillnaden mellan vattnet och luften. RISE mätte spabadet Fjorden med 38-gradigt vatten i 7
        grader, alltså 31 graders skillnad. Varje grad du sänker tar då bort ungefär en trettioendel av det som går åt för
        att hålla vattnet varmt.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Så gör du</th><th>Mindre el per år</th><th>Med 2 kr/kWh</th></tr>
          </thead>
          <tbody>
            <tr><td>1 grad lägre hela året</td><td>Cirka 70 kWh</td><td>Cirka 140 kr</td></tr>
            <tr><td>3 grader lägre fyra dagar i veckan</td><td>Cirka 120 kWh</td><td>Cirka 240 kr</td></tr>
            <tr><td>3 grader lägre hela året</td><td>Cirka 210 kWh</td><td>Cirka 410 kr</td></tr>
            <tr><td>10 grader lägre under fyra veckors frånvaro</td><td>Cirka 50 kWh</td><td>Cirka 110 kr</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Vi har räknat med att 85 procent av badets 2 500 kWh håller vattnet varmt och att resten är själva baden och
        vattenbyten. Tiden det tar för vattnet att svalna är inte med, så verkligheten blir något lägre. Prova med ditt
        eget bad i <Link href="/kalkylator#spabad">besparingskalkylatorn</Link>.
      </p>

      <h2>Lönar det sig att sänka mellan baden?</h2>
      <p>
        Tillverkarna säger lite olika. Folkpool råder dig att sänka när du vet att badet inte ska användas på ett tag.
        Svenska Bad skriver att du inte sparar någon energi på att höja och sänka om du badar med jämna mellanrum.
      </p>
      <p>
        Räknar man på det förstår man båda. Ett välisolerat bad svalnar långsamt, och så länge vattnet knappt har svalnat
        läcker det nästan lika mycket värme som förut.
      </p>
      <Callout title="Räkneexempel: så snabbt svalnar vattnet" tone="butter">
        <p>
          Fjorden rymmer 1 365 liter och drog 6,42 kWh på ett dygn utan bad. Att ändra temperaturen en grad motsvarar
          1 365 × 1,16 Wh ≈ 1,6 kWh. Utan värme tappar badet alltså högst runt 4 grader på ett dygn i 7 graders kyla.
        </p>
        <p>
          Sänker du 3 grader på kvällen har vattnet knappt hunnit ner till morgonen. Att värma tillbaka 3 grader tar
          sedan ungefär 4,8 kWh, eller drygt en timme med en värmare på 3,6 kW.
        </p>
      </Callout>
      <ul>
        <li><strong>Badar ni varannan dag eller oftare:</strong> låt temperaturen vara. Vinsten är några kronor i veckan.</li>
        <li><strong>Badar ni bara på helgen:</strong> sänk några grader på söndagen och höj i god tid före nästa bad.</li>
        <li><strong>Är ni borta en vecka eller mer:</strong> sänk så långt som tillverkaren tillåter.</li>
      </ul>

      <h2>Hur långt ner kan du gå?</h2>
      <p>
        Folkpool skriver att många modeller kan ställas ner mot 15 eller 26 grader. Svenska Bad anger 15 grader för bad som
        inte ska användas, tillsammans med 4–6 timmars cirkulation per dygn. Läs vad som gäller för just din modell.
      </p>
      <p>
        Vattnet måste skötas även när det är svalare. Svenska Bad påpekar att pH, alkalinitet, filter och desinfektion ska
        hållas efter hela tiden, även när badet står oanvänt.
      </p>
      <Callout title="Stäng inte av badet på vintern" tone="clay">
        <p>
          Svenska Bad avråder från vinterstängning, eftersom badet eller delar i det kan frysa sönder. Ju svalare vattnet
          är, desto kortare tid har du på dig vid ett strömavbrott. Be någon titta till badet om ni är borta länge.
        </p>
      </Callout>

      <h2>Höj temperaturen när elen är billig</h2>
      <p>
        Du väljer själv när vattnet ska värmas tillbaka. Har du kvartspris eller timpris kan du lägga höjningen på natten
        eller mitt på dagen i stället för på kvällen. Räkna ut hur lång tid den tar: liter × grader × 1,16 / värmarens
        effekt i watt ger antalet timmar. Lägg till marginal på vintern.
      </p>
      <p>
        Går badet att styra från mobilen kan du höja på väg hem. Hur det fungerar med Balboas system står i{" "}
        <Link href="/guider/controlmyspa-spabad">guiden om ControlMySpa</Link>.
      </p>

      <h2>Locket betyder mer än graderna</h2>
      <p>
        Ett lock som är tungt av vatten eller inte sluter tätt släpper ut värme dygnet runt, oavsett vad du ställer in.
        Kontrollera det först. Fler sätt att sänka kostnaden och RISE-mätningarna finns i{" "}
        <Link href="/guider/spabad-elkostnad">guiden om vad ett spabad kostar i el</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          RISE, på uppdrag av Svenska Bad:{" "}
          <a href="https://svenskabad.se/wp-content/uploads/2024/04/Energimatning-pa-Spabad-Fjorden.pdf">
            Energimätning på spabad Fjorden (2022)
          </a>
        </li>
        <li>
          Folkpool:{" "}
          <a href="https://www.folkpool.se/spabad/artiklar/energiforbrukning-och-spabad">
            Minska energiförbrukningen på ditt spabad
          </a>
        </li>
        <li>
          Svenska Bad:{" "}
          <a href="https://svenskabad.se/wp-content/uploads/2024/04/Sa-sparar-du-energi.pdf">
            Vad kan jag göra för att spara energi?
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Hur mycket sparar man på att sänka spabadet en grad?",
            a: "Ungefär 70 kWh om året för ett bad som drar 2 500 kWh, enligt vår uträkning. Med 2 kr per kWh blir det cirka 140 kronor.",
          },
          {
            q: "Ska man sänka temperaturen i spabadet på natten?",
            a: "Det ger nästan ingenting. Ett välisolerat bad hinner bara svalna någon eller ett par grader på en natt. Sänk i stället när badet ska stå oanvänt i flera dagar.",
          },
          {
            q: "Vilken temperatur ska spabadet ha när vi är bortresta?",
            a: "Så låg som tillverkaren tillåter för din modell. Många bad kan ställas ner mot 15 eller 26 grader enligt Folkpool. Stäng inte av badet på vintern, eftersom det kan frysa.",
          },
        ]}
      />
    </ArticlePage>
  );
}
