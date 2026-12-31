import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-lg-therma-v");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Seasonal Auto är LG:s namn på värmekurvan i Therma V: inställningen som bestämmer hur varmt vatten värmepumpen
          skickar ut i element eller golvvärme vid olika utetemperaturer.
        </strong>{" "}
        På displayen heter läget AI eller Auto. Ju lägre vattentemperatur huset klarar sig med, desto effektivare arbetar
        pumpen, så en kurva som ligger för högt kostar el hela vintern.
      </p>
      <p>
        Guiden bygger på LG:s manualer för luft/vatten-värmepumpen Therma V i serie 3 och 4. Serien är sista siffran i
        modellnamnet på monoblocken: ett namn som slutar på U34 eller U44 är serie 4. Har du en annan modell, till
        exempel en nyare, kan menyer och fabriksvärden skilja sig. Använd då manualen som hör till din pump.
      </p>

      <h2>Kolla först att pumpen står i AI</h2>
      <p>
        Det är bara i läget <strong>AI / Auto</strong> som temperaturen följer vädret. I läget för vanlig värme håller
        pumpen den temperatur du själv har ställt in, oavsett om det är milt eller kallt ute. Då spelar kurvan ingen
        roll.
      </p>

      <h2>Finjustera själv: skalan från −5 till +5</h2>
      <p>
        I AI-läget kan du flytta värmen upp eller ner i elva steg, från −5 till +5, med upp- och nerpilarna. Det kräver
        varken kod eller installatörsmeny. Börja här om huset är lite för varmt eller lite för kallt i alla väder.
      </p>
      <p>
        LG:s eget exempel visar att −3 sänker nivån med 3 grader, räknat på rumstemperaturen. Styr din pump på
        vattentemperaturen säger manualen inte rakt ut vad ett steg motsvarar. Ta därför ett steg i taget och läs av på
        en termometer inne.
      </p>

      <h2>Värdena som bestämmer värmekurvan</h2>
      <p>
        Själva kurvan är en rak linje mellan två punkter, en kall och en mild. Den finns i installatörsmenyn under{" "}
        <strong>Seasonal auto temp</strong>. Utanför punkterna är vattentemperaturen konstant.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Inställning</th>
              <th>Vad den styr</th>
              <th>Serie 3</th>
              <th>Serie 4, krets 1</th>
              <th>Serie 4, krets 2</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Outdoor1 (Out1)</td>
              <td>Utetemperatur, kall punkt</td>
              <td>−10 °C</td>
              <td>−10 °C</td>
              <td>−10 °C</td>
            </tr>
            <tr>
              <td>Outdoor2 (Out2)</td>
              <td>Utetemperatur, mild punkt</td>
              <td>16 °C</td>
              <td>18 °C</td>
              <td>18 °C</td>
            </tr>
            <tr>
              <td>Water1 (LW1)</td>
              <td>Vatten vid den kalla punkten</td>
              <td>35 °C</td>
              <td>50 °C</td>
              <td>35 °C</td>
            </tr>
            <tr>
              <td>Water2 (LW2)</td>
              <td>Vatten vid den milda punkten</td>
              <td>28 °C</td>
              <td>40 °C</td>
              <td>28 °C</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Siffrorna är fabriksvärden från LG:s installationsmanual, inte rekommendationer för ditt hus. Installatören kan
        ha ändrat dem. Styr pumpen på rumstemperaturen visas i stället Air1 och Air2.
      </p>
      <p>
        Skillnaden mellan serierna är värd att lägga märke till. Golvvärme klarar sig med lägre vattentemperatur än
        element, så 35 °C kan vara för lite i ett hus med element och 50 °C för mycket i ett hus med golvvärme. Vattnet
        får aldrig bli varmare än golvtillverkaren tillåter.
      </p>
      <Callout title="Räkneexempel: sänk den milda punkten">
        <p>
          Serie 4, krets 1, går från 50 °C vatten vid −10 °C ute till 40 °C vatten vid 18 °C ute. Det är 10 grader på 28
          graders skillnad ute. När det är 10 °C ute blir vattnet 50 − 20 × 10/28 ≈ 43 °C.
        </p>
        <p>
          Sänker du Water2 från 40 till 32 °C blir vattnet i stället 50 − 20 × 18/28 ≈ 37 °C vid 10 °C ute. Vid −10 °C är
          det fortfarande 50 °C. Du sänker alltså mest höst och vår, utan att röra värmen de kallaste dagarna.
        </p>
      </Callout>

      <h2>Så hittar du Seasonal auto temp</h2>
      <ol>
        <li>Öppna menyn och gå till inställningarna.</li>
        <li>Håll uppåtpilen intryckt i 3 sekunder, så visas rutan för lösenord.</li>
        <li>
          Skriv lösenordet. Hur du får fram det står i installationsmanualen under How to enter installer setting.
        </li>
        <li>Välj Seasonal auto temp och tryck OK. I serie 4 ligger den under Auto mode.</li>
      </ol>
      <Callout tone="clay" title="Läs det här innan du går in i installatörsmenyn">
        <p>
          LG skriver att inställningarna ska göras av en behörig installatör, och att garantin kan upphöra om någon annan
          ändrar dem. Är pumpen under garanti, be installatören ändra kurvan eller godkänna att du gör det. Fotografera
          alltid värdena först.
        </p>
      </Callout>

      <h2>Justera kurvan steg för steg</h2>
      <ol>
        <li>
          <strong>Öppna termostaterna</strong> i de rum du använder mest, så att de inte stryper värmen medan du testar.
        </li>
        <li>
          <strong>Lika fel i alla väder?</strong> Använd skalan −5 till +5, eller flytta Water1 och Water2 lika mycket.
        </li>
        <li>
          <strong>Fel bara när det är kallt?</strong> Ändra Water1 med 1–2 grader.
        </li>
        <li>
          <strong>För varmt höst och vår men lagom på vintern?</strong> Sänk Water2.
        </li>
        <li>
          <strong>Vänta ett par dygn</strong> innan du ändrar igen. Golvvärme i betong reagerar extra långsamt.
        </li>
        <li>
          <strong>Sänk tills det blir för svalt</strong> och gå sedan tillbaka ett steg.
        </li>
      </ol>

      <h2>Elpatronen: två inställningar att känna till</h2>
      <ul>
        <li>
          <strong>Heater on temperature.</strong> Från fabrik får elpatronen hjälpa till med värmen när det är kallare än
          −5 °C ute och vattnet eller rummet ligger långt under det inställda värdet.
        </li>
        <li>
          <strong>Heater priority.</strong> Står den på Boost heater only ON används elpatronen för huset aldrig, bara den
          i varmvattentanken.
        </li>
      </ul>
      <p>
        Ändra dem inte utan att prata med installatören, för elpatronen kan behövas när det är riktigt kallt. En högre
        kurva gör det svårare för pumpen att nå målet på egen hand. Läs mer om{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
      </p>
      <p>
        Vill du se vad en lägre förbrukning betyder i kronor kan du räkna på det i{" "}
        <Link href="/kalkylator">kalkylatorn</Link>. Funderar du på att sänka värmen på natten, läs först om{" "}
        <Link href="/guider/nattsankning-lonar-det-sig">nattsänkning lönar sig</Link>.
      </p>
      <p>
        Har du en annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-samsung-ehs">Samsung EHS</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-panasonic-aquarea">Panasonic Aquarea</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-daikin-altherma">Daikin Altherma</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          LG:{" "}
          <a href="https://renewableheatinghub.co.uk/wp-content/uploads/wpforo/attachments/6/1918-LG-Installation-Manual-Monobloc.pdf">
            Installation manual, Air-to-Water Heat Pump, MFL68026607
          </a>{" "}
          (engelska, 2021, sidorna 15–17, 128, 143–144, 164–165, 196–197 och 212–215, via Renewable Heating Hub)
        </li>
        <li>
          LG:{" "}
          <a href="https://renewableheatinghub.co.uk/wp-content/uploads/wpforo/attachments/2601/1919-thermavseries.pdf">
            Owner&apos;s manual, Air-to-Water Heat Pump, MFL68680905
          </a>{" "}
          (engelska, 2018, sidorna 19–20, via Renewable Heating Hub)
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
            q: "Vad betyder AI på LG Therma V?",
            a: "Det är läget där värmen följer utetemperaturen, alltså värmekurvan. Ju kallare det är ute, desto varmare vatten skickar pumpen ut. Gränserna ställs in under Seasonal auto temp i installatörsmenyn.",
          },
          {
            q: "Vilken värmekurva har LG Therma V från fabrik?",
            a: "I serie 4 är krets 1 inställd på 50 °C vatten vid −10 °C ute och 40 °C vid 18 °C ute. I serie 3 är det 35 °C vid −10 °C ute och 28 °C vid 16 °C ute. Installatören kan ha ändrat värdena.",
          },
          {
            q: "Kan jag ändra värmekurvan själv?",
            a: "Skalan från −5 till +5 i AI-läget är till för dig som användare. Seasonal auto temp ligger i installatörsmenyn, och LG varnar för att garantin kan upphöra om någon annan än en behörig installatör ändrar där.",
          },
        ]}
      />
    </ArticlePage>
  );
}
