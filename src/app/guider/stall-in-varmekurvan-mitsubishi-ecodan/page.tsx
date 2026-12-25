import Link from "next/link";
import ArticlePage from "@/components/ArticlePage";
import Callout from "@/components/Callout";
import Faq from "@/components/Faq";
import { guide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const meta = guide("stall-in-varmekurvan-mitsubishi-ecodan");
const path = `/guider/${meta.slug}`;

export const metadata = pageMetadata(meta.seoTitle ?? meta.title, meta.description, path, true, meta);

export default function Page() {
  return (
    <ArticlePage title={meta.title} subtitle={meta.description} path={path} guide={meta}>
      <p>
        <strong>
          Värmekurvan på Mitsubishi Ecodan är den inställning som bestämmer hur varmt vatten värmepumpen skickar ut i
          element eller golvvärme beroende på utetemperaturen.
        </strong>{" "}
        Mitsubishi kallar den kompensationskurva. Står den för högt producerar pumpen varmare vatten än huset behöver,
        och det kostar el. Den här guiden utgår från Ecodan med huvudkontrollen på inomhusdelen (FTC-styrningen) och
        Mitsubishis egna manualer.
      </p>

      <h2>Tre sätt att styra värmen</h2>
      <p>Ecodan kan styra rumsvärmen på tre sätt, och läget väljs per zon:</p>
      <ul>
        <li>
          <strong>Rumstemperatur (automatisk anpassning).</strong> Pumpen styr efter en rumsgivare och räknar själv ut
          framledningen. I Mitsubishis snabbguide står att det nästan alltid är effektivast att köra i det här läget.
        </li>
        <li>
          <strong>Framledningstemperatur.</strong> Vattnet håller en fast temperatur som installatören har valt.
        </li>
        <li>
          <strong>Värmekurva.</strong> Framledningen följer utetemperaturen via en utegivare. Det är det här läget den
          här guiden handlar om.
        </li>
      </ul>
      <p>
        Saknar huset en rumsgivare på ett bra ställe är värmekurvan det vanliga valet. Läget syns som en ikon på
        huvudskärmen, och du byter det under <strong>Meny › Värme/Kyla</strong>, där du väljer zon 1 eller zon 2.
      </p>

      <h2>Kurvans punkter och fabriksvärden</h2>
      <p>
        Kurvan på Ecodan är en rak linje mellan två punkter, och den kan böjas i en tredje. Installationsmanualen anger
        följande inställningsområden och fabriksvärden för zon 1:
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Punkt</th>
              <th>Utetemperatur</th>
              <th>Framledning</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Hög framledning (kallaste läget)</td>
              <td>−15 °C (område −30 till +33 °C)</td>
              <td>50 °C (område 20–60 °C)</td>
            </tr>
            <tr>
              <td>Låg framledning (mildaste läget)</td>
              <td>35 °C (område −28 till +35 °C)</td>
              <td>25 °C (område 20–60 °C)</td>
            </tr>
            <tr>
              <td>Justeringspunkt</td>
              <td>Valfri, mellan punkterna</td>
              <td>Valfri, 20–60 °C</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Med fabriksvärdena ger pumpen alltså 50 °C när det är −15 °C ute och sänker framledningen linjärt mot 25 °C.
        Zon 2, om den finns, har egna punkter och är från fabrik satt till 40 °C vid −15 °C. Justeringspunkten använder
        du om huset känns kallt eller varmt vid en viss utetemperatur, till exempel runt noll, utan att ändra hela
        kurvan. Din installatör har ofta ändrat värdena vid driftsättningen, så läs av vad som gäller hos dig.
      </p>

      <h2>Parallellförskjut kurvan från huvudskärmen</h2>
      <p>
        När zonen går i läget värmekurva visar knapparna <strong>+</strong> och <strong>−</strong> på huvudskärmen inte
        en rumstemperatur utan en förskjutning av hela kurvan. Enligt manualen kan den ställas mellan −9 och +9 °C,
        med 0 som fabriksvärde. Det är det enklaste sättet att ändra värmen utan att gå in i kurvans parametrar.
      </p>
      <p>
        Själva punkterna ändrar du under <strong>Meny › Värme/Kyla › Värmekurva</strong>, där du ser en förhandsvisning
        av kurvan och kan redigera parametrarna och justeringspunkten. Mitsubishi skriver att installatören bestämmer
        kurvan efter huset och värmesystemet, och att du bör kontakta installatören om värmen inte räcker eller blir för
        hög efter en tid.
      </p>

      <h2>Ställ in kurvan steg för steg</h2>
      <ol>
        <li>
          <strong>Skriv upp nuvarande värden</strong> för båda punkterna och förskjutningen, så kan du gå tillbaka.
        </li>
        <li>
          <strong>Öppna termostaterna</strong> på element och golvslingor. Mitsubishi påpekar i snabbguiden att högt
          ställda termostatventiler ger varmare rum och högre elräkning.
        </li>
        <li>
          <strong>Ändra förskjutningen ett steg i taget</strong> med − om det är för varmt överallt, och med + om det
          är för kallt.
        </li>
        <li>
          <strong>Vänta innan nästa ändring.</strong> Mitsubishi skriver att ett system med låg framledning reagerar
          långsammare än en panna, och att du ska vänta tillräckligt länge innan du ändrar igen. Ett dygn är en rimlig
          tumregel.
        </li>
        <li>
          Stämmer det en mild dag men inte en kall, eller tvärtom, är det kurvans lutning som är fel. Då ändrar du
          punkten för kallt respektive milt väder, eller ber installatören göra det.
        </li>
      </ol>
      <Callout title="Räkneexempel: vad är en grad värd?">
        <p>
          Energimyndigheten brukar räkna med ungefär fem procent lägre uppvärmningskostnad per grad lägre
          inomhustemperatur. Antag att Ecodan använder 7 000 kWh el om året till värme och att elen kostar 2 kr/kWh
          allt inräknat. Båda siffrorna är antaganden. En grad lägre ger då runt 350 kWh, ungefär 700 kr om året. Räkna
          på ditt eget hus i <Link href="/kalkylator">kalkylatorn</Link>.
        </p>
      </Callout>

      <h2>Golvvärme och två zoner</h2>
      <p>
        Golvvärme klarar sig med lägre framledning än element. Därför är zon 2 lägre från fabrik. Har du golvvärme på
        en egen zon ska den zonens högsta framledning aldrig sättas över det som golvtillverkaren tillåter.
      </p>

      <h2>Varmvatten och legionella</h2>
      <p>
        Kurvan styr bara rumsvärmen. Varmvattnet har egna inställningar: fabriksvärdet för varmvatten är 50 °C, och
        legionellaskyddet värmer tanken till 65 °C var 15:e dag klockan 03.00. Rumsvärmen står still medan tanken
        värms, så det kan bli lite svalare inne under tiden.
      </p>
      <p>
        Vill du också flytta värmen till billiga timmar finns mer i guiden om att{" "}
        <Link href="/guider/styr-bergvarmepumpen-efter-elpriset">styra värmepumpen efter elpriset</Link>. Har du ett
        annat märke? Se guiderna för{" "}
        <Link href="/guider/stall-in-varmekurvan-daikin-altherma">Daikin Altherma</Link>,{" "}
        <Link href="/guider/stall-in-varmekurvan-panasonic-aquarea">Panasonic Aquarea</Link> och{" "}
        <Link href="/guider/stall-in-varmekurvan-nibe">NIBE</Link>.
      </p>

      <h2>Källor</h2>
      <ul>
        <li>
          Mitsubishi Electric:{" "}
          <a href="https://hetluften.se/wp-content/uploads/2024/01/ecodan-manual.pdf">
            Användarmanual cylindertank och hydrobox (svenska)
          </a>{" "}
          (uppvärmningslägen, förklaring till värmekurvan)
        </li>
        <li>
          Mitsubishi Electric:{" "}
          <a href="https://www.csmtrade.eu/storage/624/IM_EHST30D_ENG.pdf">Installation manual, cylinder unit</a>{" "}
          (kompensationskurvans punkter och fabriksvärden, legionellaskydd)
        </li>
        <li>
          Mitsubishi Electric:{" "}
          <a href="https://www.vicohomes.co.uk/media/5mpbthtd/mitsubishi-electric-ecodan-system-quick-start-guide.pdf">
            Ecodan Homeowner Quick Start Guide
          </a>
        </li>
        <li>
          Energimyndigheten:{" "}
          <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
            Spara energi – enkla tips
          </a>
        </li>
      </ul>

      <Faq
        title="Vanliga frågor"
        items={[
          {
            q: "Vad betyder siffran bredvid kurvikonen på Ecodan?",
            a: "När zonen går i läget värmekurva är det en förskjutning av hela kurvan, mellan −9 och +9 °C. Fabriksvärdet är 0.",
          },
          {
            q: "Ska jag köra värmekurva eller rumstemperatur?",
            a: "Mitsubishi skriver att automatisk anpassning efter rumstemperatur nästan alltid är effektivast. Det kräver en rumsgivare på ett representativt ställe. Annars är värmekurvan det vanliga valet.",
          },
          {
            q: "Vilka är fabriksvärdena för kurvan?",
            a: "För zon 1 är det 50 °C framledning vid −15 °C ute och 25 °C vid +35 °C ute. Installatören har ofta ändrat dem vid driftsättningen.",
          },
        ]}
      />
    </ArticlePage>
  );
}
