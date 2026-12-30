import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-samsung-ehs");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Water Law är Samsungs namn på värmekurvan: inställningen som bestämmer hur varmt vatten värmepumpen skickar ut
          i element eller golvvärme vid olika utetemperaturer.
        </strong>{" "}
        Ju lägre vattentemperatur huset klarar sig med, desto effektivare arbetar pumpen. En kurva som ligger för högt
        kostar alltså el i onödan, hela vintern.
      </p>
      <p>
        Guiden gäller Samsungs luft/vatten-värmepumpar EHS, med antingen den knappstyrda kontrollpanelen MWR-WW10N eller
        den nyare pekskärmen AI Home. Koderna för kurvan är desamma, men du hittar dem på olika sätt.
      </p>

      <h2>Kolla först att pumpen står i läget Auto</h2>
      <p>
        Det här är lätt att missa. När pumpen styr på vattentemperaturen är det bara läget <strong>Auto</strong> som
        följer värmekurvan. I läget <strong>Heat</strong> väljer du själv en fast vattentemperatur, och då spelar det
        ingen roll hur kurvan är inställd. Styr pumpen i stället på inomhustemperaturen går Auto inte att välja.
      </p>

      <h2>Koderna som bestämmer värmekurvan</h2>
      <p>
        Kurvan är en rak linje mellan två punkter, en kall och en mild. Varje punkt har en utetemperatur och en
        vattentemperatur. Samsung kallar inställningarna för FSV, och de har fyrsiffriga koder:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Kod</th>
              <th>Vad den styr</th>
              <th>Från fabrik</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2011</td>
              <td>Utetemperatur, kall punkt</td>
              <td>−10 °C</td>
            </tr>
            <tr>
              <td>2012</td>
              <td>Utetemperatur, mild punkt</td>
              <td>15 °C</td>
            </tr>
            <tr>
              <td>2021 och 2022</td>
              <td>Kurva 1 (golvvärme): vatten i kall och mild punkt</td>
              <td>40 och 25 °C</td>
            </tr>
            <tr>
              <td>2031 och 2032</td>
              <td>Kurva 2 (element och fläktkonvektorer): vatten i kall och mild punkt</td>
              <td>50 och 35 °C</td>
            </tr>
            <tr>
              <td>2041</td>
              <td>Vilken kurva som används, 1 eller 2</td>
              <td>1</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Titta alltid på 2041 innan du ändrar något. Står den på 1 händer ingenting när du justerar 2031 och 2032. Har du
        två värmezoner eller en extern rumstermostat fungerar valet av kurva annorlunda, så fråga installatören då.
      </p>
      <p>
        Fabriksvärdena är hämtade från manualerna, och Samsung påpekar att tabellerna är exempel. Det som gäller för din
        pump står på FSV-etiketten som följde med den.
      </p>

      <h2>Vilka värden ska du börja med?</h2>
      <p>Samsungs svenska snabbguide för AI Home ger de här riktvärdena:</p>
      <ul>
        <li>
          <strong>Kall punkt ute (2011):</strong> mellan −12 och −20 °C, beroende på var i landet du bor.
        </li>
        <li>
          <strong>Högsta vattentemperatur (2021):</strong> 55 °C för element och 35–40 °C för golvvärme.
        </li>
        <li>
          <strong>Mild punkt (2012 och 2022):</strong> 15 °C ute och 25 °C vatten kan oftast vara kvar.
        </li>
      </ul>
      <p>
        Snabbguiden använder alltså kurva 1 även för element. Det går bra, så länge du vet vilken kurva som är vald. Se
        värdena som en startpunkt. Många hus klarar sig med lägre temperatur, och har du golvvärme får vattnet aldrig bli
        varmare än golvtillverkaren tillåter.
      </p>
      <Callout title="Räkneexempel: 5 grader lägre på den kalla punkten">
        <p>
          Antag att du har element och kurvan 55 °C vatten vid −15 °C ute och 25 °C vatten vid 15 °C ute. Vattnet ändras
          då 30 grader på 30 graders skillnad ute, alltså 1 grad per grad. Vid 0 °C blir vattnet 40 °C.
        </p>
        <p>
          Sänker du 2021 från 55 till 50 °C blir vattnet 37,5 °C vid 0 °C ute. Vid 15 °C ute är det fortfarande 25 °C. Den
          kalla punkten påverkar alltså mest när det är kallt.
        </p>
      </Callout>

      <h2>Här hittar du värmekurvan</h2>
      <h3>AI Home, pekskärmen</h3>
      <p>
        Tryck på kugghjulet, välj Värmepump och sedan Service information. Tryck snabbt 10–15 gånger på raden med
        kundkontakt, så öppnas serviceläget. Där väljer du alternativen för värmepumpen och bläddrar ner till
        Värmekurva.
      </p>
      <h3>MWR-WW10N, panelen med knappar</h3>
      <p>
        Serviceläget öppnas med två knappar som hålls inne samtidigt i mer än 3 sekunder, och sedan ett lösenord. Vilka
        knappar det är och lösenordet står i bruksanvisningen under Installations-/serviceläge. Välj sedan Field Setting
        Value och koderna som börjar på 20.
      </p>
      <Callout tone="clay" title="Det är installatörens meny">
        <p>
          I serviceläget finns inställningar som kan ställa till det om de blir fel. Fotografera alla värden innan du
          börjar, och ändra bara det du vet vad det gör. Är du osäker, be installatören göra det tillsammans med dig.
        </p>
      </Callout>

      <h2>Justera kurvan steg för steg</h2>
      <ol>
        <li>
          <strong>Öppna termostaterna</strong> i de rum du använder mest, så att de inte stryper värmen medan du testar.
        </li>
        <li>
          <strong>För varmt eller kallt bara när det är kallt ute?</strong> Ändra den kalla punkten, 2021 eller 2031, med
          1–2 grader.
        </li>
        <li>
          <strong>Stämmer det i kyla men inte i milt väder?</strong> Ändra den milda punkten, 2022 eller 2032.
        </li>
        <li>
          <strong>Lika fel i alla väder?</strong> Flytta båda vattentemperaturerna lika mycket.
        </li>
        <li>
          <strong>Vänta ett par dygn</strong> innan du ändrar igen. Golvvärme i betong reagerar extra långsamt.
        </li>
        <li>
          <strong>Sänk tills det blir för svalt</strong> och gå sedan tillbaka ett steg.
        </li>
      </ol>

      <h2>Två koder till som påverkar elräkningen</h2>
      <ul>
        <li>
          <strong>4013, när värmen stängs av.</strong> Från fabrik slutar pumpen värma huset först vid 35 eller 45 °C ute,
          beroende på modell. Samsungs snabbguide föreslår 17 eller 18 °C. Varmvattnet görs som vanligt ändå.
        </li>
        <li>
          <strong>4024, när elpatronen får hjälpa till.</strong> Är elpatronen aktiverad får den från fabrik gå när det är
          kallare än 0 °C ute. Sänk inte gränsen utan att prata med installatören, för elpatronen kan behövas som reserv
          när det är riktigt kallt. Går den ofta, läs{" "}
          <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
        </li>
      </ul>
      <p>
        Vill du se vad några procent lägre förbrukning betyder i kronor kan du räkna på det i{" "}
        <Link href="/kalkylator">kalkylatorn</Link>. Funderar du på att sänka värmen på natten, läs först om{" "}
        <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning lönar sig</Link>.
      </p>
      <p>
        Har du en annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-vaillant">Vaillant</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-panasonic-aquarea">Panasonic Aquarea</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-daikin-altherma">Daikin Altherma</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Samsung:{" "}
          <a href="https://www.samsung.com/se/support/model/MWR-WW10N/">Bruksanvisning för kontrollpanelen MWR-WW10N</a>{" "}
          (svenska, juni 2026, sidorna 6–8, 16 och 24–39)
        </li>
        <li>
          Samsung:{" "}
          <a href="https://essencompany.com/wp-content/uploads/2025/08/Samsung-EHS-AI-Home-Startup-Guide-SE.pdf">
            EHS AI Home, snabb uppstartsguide
          </a>{" "}
          (svenska, via Essen Company)
        </li>
        <li>
          Samsung:{" "}
          <a href="https://midsummerwholesale.co.uk/pdfs/db68-12922a-01-ib-24y-ehs-ae7000d-eu-en-240801-d06.pdf">
            User manual AE200DN / AE160DN / MIM-E03FN
          </a>{" "}
          (engelska, 2024, via Midsummer)
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/guider/husguiden-for-dig-som-vill-energieffektivisera-ditt-hus/se-over-husets-uppvarmningssystem/valj-ratt-varmepump/">
            Välj rätt värmepump
          </a>{" "}
          (om varför lägre vattentemperatur gör pumpen effektivare)
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad betyder Water Law på Samsung EHS?",
            a: "Det är Samsungs namn på värmekurvan. Ju kallare det är ute, desto varmare vatten skickar pumpen ut. När pumpen styr på vattentemperaturen används kurvan i läget Auto, inte i läget Heat.",
          },
          {
            q: "Vilken värmekurva ska jag ha på en Samsung EHS?",
            a: "Samsungs svenska snabbguide föreslår högst 55 °C för element och 35–40 °C för golvvärme på den kalla punkten, och 25 °C vid 15 °C ute. Börja där och sänk stegvis så länge huset håller värmen.",
          },
          {
            q: "Varför händer inget när jag ändrar kurvan?",
            a: "Kontrollera att pumpen står i Auto och att du ändrar rätt kurva. Kod 2041 visar vilken som används: 1 betyder 2021 och 2022, 2 betyder 2031 och 2032.",
          },
        ]}
      />
    </ArticlePage>
  );
}
