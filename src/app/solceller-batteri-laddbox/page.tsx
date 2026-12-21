import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import SolBatteriLaddboxJamfor from "@/components/SolBatteriLaddboxJamfor";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/lib/metadata";
import data from "../../../data/sol-batteri-laddbox.json";

export const metadata = pageMetadata(
  "Solceller, batteri och laddbox – jämför",
  "Jämför solpaneler, hembatterier och laddboxar sida vid sida: verkningsgrad, kapacitet, garanti, lastbalansering och MID-mätare enligt tillverkarna.",
  "/solceller-batteri-laddbox"
);

const checked = new Date(data.checkedAt).toLocaleDateString("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" });

export default function SolBatteriLaddboxPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Jämför" title="Solceller, batteri och laddbox">
        Paneler på taket, ett batteri som sparar solelen till kvällen och en laddbox som laddar bilen när elen är
        billig. Jämför de vanligaste modellerna sida vid sida.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <p className="mb-8 text-sm text-ink/60">
          Uppgifterna kommer från tillverkarnas datablad och produktsidor, kontrollerade senast {checked}. Vi har inte
          testat produkterna själva, och ingen tillverkare har betalat för att vara med.
        </p>
        <SolBatteriLaddboxJamfor />

        <section className="article max-w-3xl mt-16">
          <h2>Så hänger de ihop</h2>
          <p>
            Solceller, batteri och laddbox fungerar var för sig, men tjänar mest tillsammans. Sedan skattereduktionen för
            såld el försvann 2026 är en kilowattimme du använder själv värd ungefär dubbelt så mycket som en du säljer,
            se <Link href="/guider/salja-solel-2027">sälja solel 2027</Link>. Batteriet och laddboxen är två sätt att
            använda mer av solelen hemma.
          </p>
          <ul>
            <li>
              <strong>Solpaneler:</strong> verkningsgraden avgör hur mycket effekt du får på en given takyta. Har du gott
              om tak betyder garantin och priset per watt mer. Glas-glas-paneler är tyngre men tåligare.
            </li>
            <li>
              <strong>Hembatteri:</strong> välj systemet, inte bara batteriet. Batteriet kopplas till en hybridväxelriktare
              från samma tillverkare, och det är styrningen som avgör om batteriet också kan ladda billigt på natten och{" "}
              <Link href="/guider/sank-effektavgiften-tibber-hembatteri">kapa effekttopparna</Link>.
            </li>
            <li>
              <strong>Laddbox:</strong> alla fem i jämförelsen kan styras efter elpriset. Skillnaderna ligger i
              lastbalansering, jordfelsskydd och om boxen har en MID-mätare. Se{" "}
              <Link href="/guider/valj-laddbox">välj laddbox</Link>.
            </li>
          </ul>

          <h2>Grönt avdrag</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Del</th>
                  <th>Grönt avdrag</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Solceller</td>
                  <td>15 procent av arbete och material</td>
                </tr>
                <tr>
                  <td>Hembatteri</td>
                  <td>50 procent av arbete och material, kräver egna solceller</td>
                </tr>
                <tr>
                  <td>Laddbox</td>
                  <td>50 procent av arbete och material</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Avdraget är högst 50 000 kronor per person och år enligt Skatteverket, och installatören drar av det direkt på
            fakturan. Allt ska installeras av ett registrerat elinstallationsföretag. Be om offerter där samma paneler,
            växelriktare, batteri och tillbehör ingår, så att du jämför lika med lika.
          </p>

          <h2>Fler guider</h2>
          <ul>
            <li>
              <Link href="/guider/solceller-och-batteri-jamforelse">Huawei, Sungrow, Ferroamp, SolarEdge och Tesla jämförda</Link>
            </li>
            <li>
              <Link href="/guider/basta-laddboxen-jamforelse">Bästa laddboxen – fem modeller jämförda</Link>
            </li>
            <li>
              <Link href="/guider/smart-styrning-hembatteri">Smart styrning av hembatteri</Link>
            </li>
            <li>
              <Link href="/guider/natavgift-solceller-2027">Nätavgift för solceller 2027</Link>
            </li>
            <li>
              <Link href="/guider/anvand-solelen-sjalv">Använd solelen själv</Link>
            </li>
          </ul>

          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Vilka solpaneler har högst verkningsgrad?",
                a: "Av panelerna i jämförelsen har AIKO Neostar 54 högst verkningsgrad, 25,3 procent, följd av LONGi Hi-MO X10 med 24,0 procent. Båda har celler med bakre kontakt. Verkningsgraden spelar störst roll om takytan är liten.",
              },
              {
                q: "Kan jag blanda batteri och växelriktare från olika tillverkare?",
                a: "Oftast inte. Hembatterierna i jämförelsen är byggda för växelriktare från samma tillverkare. Välj därför system från början, och fråga installatören om batteriet kan byggas ut senare.",
              },
              {
                q: "Vilken laddbox behöver jag om jag har förmånsbil?",
                a: "Välj en box med MID-certifierad mätare, som Zaptec Go 2 eller Charge Amps Dawn, eller GARO Entity Pro med MID-mätare som tillval. Fråga arbetsgivaren vilket underlag de behöver.",
              },
            ]}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
