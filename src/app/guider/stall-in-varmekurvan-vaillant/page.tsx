import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-vaillant");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

const VAILLANT = "https://www.vaillant.se";

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Värmekurvan är den inställning som bestämmer hur varmt vatten din Vaillant-värmepump skickar ut i element
          eller golvvärme vid olika utetemperaturer.
        </strong>{" "}
        Ligger den för högt får du varmare vatten än huset behöver, och då arbetar pumpen mindre effektivt. Vaillant
        skriver att värmepumpar går särskilt bra med en framledning på ungefär 35–40 °C.
      </p>
      <p>
        Guiden gäller främst aroTHERM plus med reglerenheten sensoCOMFORT (VRC 720), den lilla panelen som ofta sitter
        på väggen inomhus. Har du ett nyare system med iQconnect finns ett eget avsnitt längre ner.
      </p>

      <h2>Vad betyder siffran på värmekurvan?</h2>
      <p>
        På sensoCOMFORT är kurvan en enda siffra mellan 0,1 och 4,0. Ju högre siffra, desto varmare vatten när det blir
        kallt ute. Från fabrik står den på 0,60 för värmepumpar. Så här varmt blir vattnet när det är 0 °C ute, enligt
        Vaillants snabbguide:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Värmekurva</th>
              <th>Framledning vid 0 °C ute</th>
              <th>Snabbguidens riktvärde</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>0,3</td>
              <td>30 °C</td>
              <td>Golvvärme</td>
            </tr>
            <tr>
              <td>0,4</td>
              <td>32 °C</td>
              <td>Golvvärme</td>
            </tr>
            <tr>
              <td>0,6</td>
              <td>38 °C</td>
              <td>Golvvärme eller element</td>
            </tr>
            <tr>
              <td>0,8</td>
              <td>42 °C</td>
              <td>Element</td>
            </tr>
            <tr>
              <td>1,0</td>
              <td>46 °C</td>
              <td>Element</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Det är startvärden, inte ett facit. Vaillant är inte helt samstämmigt heller: på sin webbplats föreslår de
        0,6–0,9 för element i ett stycke och högre siffror i ett annat, medan den nyare bruksanvisningen för iQconnect
        siktar på under 0,4 för golvvärme och under 0,7 för element. Börja lågt och höj bara om du fryser.
      </p>

      <h2>Här hittar du värmekurvan</h2>
      <ul>
        <li>
          <strong>I appen myVAILLANT.</strong> Vaillant hänvisar husägare hit för att själva ställa in kurvan. Systemet
          måste vara anslutet till internet.
        </li>
        <li>
          <strong>På sensoCOMFORT:</strong> Meny › Inställningar › Installatörsnivå › Anläggningskonfiguration › Krets ›
          Värmekurva. Menyn öppnas med två tryck på menyknappen.
        </li>
      </ul>
      <p>
        Installatörsnivån skyddas av en kod och innehåller inställningar som kan ställa till problem om de blir fel. Når
        du inte kurvan i appen är det bäst att be installatören justera den, eller visa dig hur du gör.
      </p>

      <h2>Önskad temperatur flyttar också kurvan</h2>
      <p>
        Du behöver inte alltid röra siffran. När du ändrar önskad rumstemperatur flyttas hela kurvan uppåt eller nedåt.
        Vaillants eget exempel: med kurva 0,4 och 20 °C inne blir framledningen 40 °C när det är −15 °C ute. Höjer du
        till 21 °C inne blir den 45 °C.
      </p>
      <p>
        En enda grad på panelen kan alltså ge klart varmare vatten. Därför lönar det sig att först välja en rimlig
        rumstemperatur och sedan anpassa kurvan efter huset.
      </p>

      <h2>Ställ in kurvan steg för steg</h2>
      <ol>
        <li>
          <strong>Skriv upp dagens värden</strong>, både kurvan och önskad temperatur.
        </li>
        <li>
          <strong>Vänta på kyla.</strong> Vaillant rekommenderar att du börjar när det stadigt är under 5 °C ute. Notera
          ute- och innetemperaturen i husets kallaste rum under flera dagar.
        </li>
        <li>
          <strong>Öppna termostaterna</strong> i rummet där panelen sitter. Det står uttryckligen i manualen.
        </li>
        <li>
          <strong>Kallt inne bara när det är riktigt kallt ute?</strong> Höj kurvan ett litet steg, till exempel från
          0,6 till 0,7. Blir det för varmt i kylan sänker du den i stället.
        </li>
        <li>
          <strong>Lika fel i alla väder?</strong> Ändra önskad temperatur, inte kurvan.
        </li>
        <li>
          <strong>Följ temperaturen några dagar</strong> innan du ändrar igen. Särskilt golvvärme reagerar långsamt.
        </li>
      </ol>
      <Callout title="Räkneexempel: vad kostar en extra grad?">
        <p>
          I bruksanvisningen för iQconnect anger Vaillant att varje grad över 20 °C ökar energianvändningen med cirka
          6 % per år. Antag att pumpen använder 7 000 kWh el om året till uppvärmning vid 20 °C och att elen kostar
          2 kr/kWh allt inräknat. Båda siffrorna är antaganden. Med 21 °C inne blir det då ungefär 420 kWh mer, alltså
          runt 840 kr om året. Räkna på ditt eget hus i <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Tre inställningar som påverkar kurvan</h2>
      <ul>
        <li>
          <strong>Max. börtemp. framledning</strong> är ett tak för hur varmt vattnet får bli, från fabrik 55 °C med
          värmepump. Har du golvvärme ska taket aldrig ligga högre än golvtillverkaren tillåter.
        </li>
        <li>
          <strong>Adaptiv värmekurva</strong> finjusterar kurvan automatiskt. Den är avstängd från fabrik och kräver att
          rumsaktivering står på Utvidgad, att panelen är kopplad till rätt zon och att grundkurvan redan passar huset.
        </li>
        <li>
          <strong>Sänkläge</strong> avgör vad som händer utanför tiderna i veckoplaneraren. I läget Eco, som är
          förvalt, stängs värmen av helt så länge det är mildare än 4 °C ute. Är huset kallt på morgonen kan det alltså
          bero på schemat och inte på kurvan. Läs mer om{" "}
          <Link href="/guider/nattsankning-lonar-det-sig">när nattsänkning lönar sig</Link>.
        </li>
      </ul>
      <p>
        Alla tre ligger på installatörsnivån. Går tillsatsvärmen ofta kan det finnas andra orsaker än kurvan, se{" "}
        <Link href="/guider/elpatron-gar-hela-tiden">varför elpatronen går hela tiden</Link>.
      </p>

      <h2>Vaillant med iQconnect</h2>
      <p>
        Nyare system med iQconnect har en pekskärm i stället för sensoCOMFORT. Bruksanvisningen beskriver hur du ändrar
        önskad temperatur och tidsscheman, men inte någon meny där du själv ändrar kurvan. Vaillants råd är att låta en
        installatör ställa in systemet efter dina behov. Är det för varmt i alla rum kan du sänka önskad temperatur på
        skärmen eller i appen.
      </p>
      <p>
        Har du en annan pump? Se guiderna för <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-bosch-compress">Bosch Compress</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-samsung-ehs">Samsung EHS</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-daikin-altherma">Daikin Altherma</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Vaillant:{" "}
          <a href={`${VAILLANT}/api/download/document/sv/1506112.pdf`}>
            Bruks- och installationsanvisning sensoCOMFORT VRC 720/3
          </a>{" "}
          (2026, svenska från sidan 59)
        </li>
        <li>
          Vaillant:{" "}
          <a href={`${VAILLANT}/api/download/document/sv/1514819.pdf`}>
            Bruksanvisning värmepumpsystem med iQconnect
          </a>{" "}
          (2026)
        </li>
        <li>
          Vaillant:{" "}
          <a href="https://jseducation.se/files/pages/vaillant-arotherm-plus-snabbguide.pdf">
            Snabbguide aroTHERM plus
          </a>{" "}
          (2020, via JS Education)
        </li>
        <li>
          Vaillant: <a href={`${VAILLANT}/rad/hjaelpcenter/vaermekurva/`}>Uppvärmningskurva</a> och{" "}
          <a href={`${VAILLANT}/rad/hjaelpcenter/floedestemperatur/`}>framledningstemperatur</a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vilken värmekurva ska jag ha på en Vaillant aroTHERM plus?",
            a: "Vaillants snabbguide anger 0,3–0,6 för golvvärme och 0,6–1,0 för element. Från fabrik står den på 0,60. Välj den lägsta siffra som håller huset varmt när det är kallt ute.",
          },
          {
            q: "Kan jag ändra värmekurvan själv?",
            a: "Ja, Vaillant hänvisar husägare till appen myVAILLANT. På panelen sensoCOMFORT ligger kurvan på installatörsnivån, så ta hjälp av installatören om du är osäker.",
          },
          {
            q: "Ska jag ändra kurvan eller önskad temperatur?",
            a: "Är temperaturen lika fel i alla väder ändrar du önskad temperatur. Stämmer det i milt väder men inte när det är kallt ute ändrar du kurvan.",
          },
        ]}
      />
    </ArticlePage>
  );
}
