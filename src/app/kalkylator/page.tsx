import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ToolJsonLd from "@/components/ToolJsonLd";
import PageIntro from "@/components/PageIntro";
import DeviceCalculator from "@/components/DeviceCalculator";
import SavingsCalculator from "@/components/SavingsCalculator";
import Faq from "@/components/Faq";
import { DEVICES, defaults } from "@/lib/besparing";
import { pageMetadata } from "@/lib/metadata";

const DESCRIPTION =
  "Räkna ut hur många kWh du sparar per år på att styra varmvattenberedare, golvvärme, spabad, värmepump, elbil och lampor smart. Byt till dina egna siffror.";

export const metadata = pageMetadata("Besparingskalkylator el: så många kWh sparar du", DESCRIPTION, "/kalkylator");

const kwh = (n: number) => (Math.round(n / 10) * 10).toLocaleString("sv-SE");

export default function CalculatorPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Besparingskalkylator" title="Så många kWh sparar du med smart styrning">
        Kryssa i det du har hemma och se hur mycket mindre el du använder per år. Siffrorna är exempel från början, så
        byt till dina egna.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <h2 className="mb-6 text-3xl font-extrabold text-ink">Räkna pryl för pryl</h2>
        <DeviceCalculator />

        <section className="article max-w-3xl mt-16">
          <h2>Så mycket sparar smart styrning per år</h2>
          <p>
            Tabellen visar resultatet med kalkylatorns startvärden. Sparad el är kWh du inte använder alls. Flyttad el
            använder du fortfarande, men på billigare timmar.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Det du styr</th>
                  <th>Sparad el</th>
                  <th>Flyttad el</th>
                  <th>Läs mer</th>
                </tr>
              </thead>
              <tbody>
                {DEVICES.map((d) => {
                  const r = d.calc(defaults(d));
                  return (
                    <tr key={d.id}>
                      <td>{d.name}</td>
                      <td>{kwh(r.saved)} kWh</td>
                      <td>{r.shifted > 0 ? `${kwh(r.shifted)} kWh` : "–"}</td>
                      <td>
                        <Link href={d.guide}>{d.guideText}</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <h3>Så har vi räknat</h3>
          <ul>
            <li>
              <strong>Varmvattenberedare:</strong> 9 kWh per dygn och 8 procent mindre med en beredare som lär sig era
              vanor, enligt NIBE:s testvärden för Compact SC. Ett relä som bara flyttar värmningen sparar pengar men inga
              kWh.
            </li>
            <li>
              <strong>Golvvärme:</strong> 500 W som värmer 8 timmar per dygn, 2 timmar mindre med schema och helt av i tre
              månader.
            </li>
            <li>
              <strong>Värmepumpar och element:</strong> Energimyndighetens tumregel, fem procent mindre energi till
              uppvärmningen per grad. Hur mycket el huset drar till värme är vårt antagande.
            </li>
            <li>
              <strong>Spabad:</strong> 2 500 kWh per år. Runt 85 procent går till att hålla vattnet varmt, räknat på
              mätningar från RISE. Vi antar att förlusten minskar i takt med skillnaden mot luften, från 38 grader i
              vattnet och 7 grader ute.
            </li>
            <li>
              <strong>Smarta lampor:</strong> tio LED-lampor på 8 W som är släckta två timmar mer per dygn, minus 0,5 W
              standby per lampa. Det är det högsta EU tillåter. Därför blir besparingen liten.
            </li>
            <li>
              <strong>Handdukstork, motorvärmare och poolpump:</strong> effekt gånger färre timmar. Effekterna är
              antaganden.
            </li>
            <li>
              <strong>Flyttad el:</strong> prisskillnaden är dygnets billigaste timmar jämfört med dygnets snittpris, från
              december 2025 till november 2026. Energiskatt och rörlig nätavgift per kWh räknar vi som oförändrade.
            </li>
          </ul>
          <p>
            Har du direktverkande el sparar golvvärme, handdukstork och lampor mindre på vintern, eftersom värmen från dem
            annars hjälper till att värma huset.
          </p>
        </section>

        <h2 className="mt-16 mb-3 text-3xl font-extrabold text-ink">Räkna på hela huset</h2>
        <p className="mb-6 max-w-2xl text-lg text-ink/70">
          Här utgår du från elräkningen i stället. Lägg inte ihop resultatet med det ovanför, eftersom samma el då räknas
          två gånger.
        </p>
        <SavingsCalculator />
        <div className="mt-10 grid gap-4 sm:grid-cols-3 text-ink/80">
          {[
            ["/guider/smarta-elementtermostater", "Sänk temperaturen", "Smarta elementtermostater rum för rum."],
            ["/guider/flytta-elforbrukningen-till-billiga-timmar", "Flytta förbrukningen", "Så tar du vara på billiga timmar."],
            ["/guider/mat-din-elforbrukning", "Hitta standbyförbrukningen", "Mät grundlasten och hitta tjuvarna."],
          ].map(([href, title, text]) => (
            <Link key={href} href={href} className="rounded-3xl border border-sand-dark px-6 py-5 hover:bg-white transition-colors">
              <span className="font-bold text-ink">{title} →</span>
              <span className="block mt-1 text-[0.95rem]">{text}</span>
            </Link>
          ))}
        </div>

        <section className="article max-w-3xl mt-16">
          <p>
            Funderar du på att byta till kvartspris?{" "}
            <Link href="/lonar-sig-kvartspris">Räkna på din egen förbrukning med riktiga elpriser</Link>.
          </p>
          <h2>Så räknar kalkylatorn för hela huset</h2>
          <p>
            Kalkylatorn räknar på tre åtgärder var för sig och lägger sedan ihop dem. Siffrorna är uppskattningar per
            år, avrundade till tiotal kronor. De bygger på dina egna uppgifter, så ju närmare din verkliga elräkning du
            kommer, desto bättre blir resultatet.
          </p>
          <h3>1. Sänkt inomhustemperatur</h3>
          <p>
            Vi utgår från{" "}
            <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">Energimyndighetens tumregel</a>{" "}
            att varje grad lägre inomhustemperatur ger ungefär fem procent mindre energi till uppvärmningen. Kalkylatorn
            tar din årsförbrukning gånger andelen som går till uppvärmning, gånger fem procent per grad, gånger ditt
            totala elpris. Sänkningen räknas som ett snitt över dygnet – två graders nattsänkning under åtta timmar
            motsvarar ungefär en dryg halv grad i snitt.
          </p>
          <h3>2. Flyttad förbrukning</h3>
          <p>
            Här räknar vi med hur många kilowattimmar per dygn du flyttar från dyra till billiga timmar, gånger
            prisskillnaden mellan dem, gånger årets dagar. Det kräver ett elavtal med timpris eller{" "}
            <Link href="/guider/kvartspris">kvartspris</Link> – med rörligt månadspris spelar det ingen roll när du
            använder elen. Prisskillnaden varierar mycket mellan elområden och årstider, så välj hellre en försiktig
            siffra.
          </p>
          <h3>3. Mindre standby</h3>
          <p>
            Standby är effekt som går dygnet runt. Kalkylatorn räknar watt gånger årets timmar, delat med tusen för att
            få kilowattimmar, gånger ditt elpris. Ta reda på din egen grundlast genom att läsa av elmätaren en natt när
            inget stort går – <Link href="/guider/mat-din-elforbrukning">så mäter du förbrukningen</Link>.
          </p>
          <h3>Det här räknar kalkylatorn inte med</h3>
          <ul>
            <li>
              <strong>Effektavgift.</strong> Har ditt nätbolag effektavgift kan du spara mer genom att sprida ut
              förbrukningen. <Link href="/guider/effektavgift">Läs om effektavgiften</Link>.
            </li>
            <li>
              <strong>Värmepump.</strong> Med värmepump ger varje sparad grad färre kilowattimmar än med direktverkande
              el, eftersom pumpen redan ger mer värme per kWh. Sätt andelen uppvärmning lägre om du har värmepump.
            </li>
            <li>
              <strong>Solel.</strong> El du använder från egna solceller kostar dig inte elpriset. Läs om{" "}
              <Link href="/guider/solceller-och-batteri">solceller och batteri</Link>.
            </li>
            <li>
              <strong>Kostnaden för prylarna.</strong> Jämför besparingen med vad termostater, reläer eller en
              elinstallatör kostar. Se <Link href="/produkter">våra produktjämförelser</Link>.
            </li>
          </ul>

          <Faq
            title="Vanliga frågor om kalkylatorn"
            items={[
              {
                q: "Hur många kWh kan man spara med smart styrning?",
                a: "Det beror på vad du har hemma. Med våra startvärden sparar golvvärmen i badrummet flera hundra kWh om året, medan elbilen inte sparar några kWh alls. Den laddar bara billigare.",
              },
              {
                q: "Varför sparar elbilen noll kWh?",
                a: "Bilen behöver lika mycket el oavsett när den laddar. Du sparar pengar genom att ladda på billiga timmar, men bara om du har kvarts- eller timpris.",
              },
              {
                q: "Var hittar jag mitt totala elpris per kWh?",
                a: "Lägg ihop elhandelsfakturan och elnätsfakturan för en månad och dela med antalet kilowattimmar. Då får du med elpris, påslag, elnätsavgift, energiskatt och moms. Gör gärna samma sak för en vintermånad och en sommarmånad och ta ett snitt.",
              },
              {
                q: "Hur mycket av min el går till uppvärmning?",
                a: "I ett hus med direktverkande el eller elpanna går ofta mer än hälften av elen till uppvärmning och varmvatten. Med värmepump är andelen lägre. Jämför förbrukningen en sommarmånad med en vintermånad för att få en uppfattning.",
              },
              {
                q: "Stämmer tumregeln om fem procent per grad?",
                a: "Den är en tumregel från Energimyndigheten och ett bra riktvärde. Hur mycket det blir i ditt hus beror på klimatet där du bor, hur välisolerat huset är och hur mycket av energin som går till varmvatten, som inte påverkas av inomhustemperaturen.",
              },
              {
                q: "Varför blir flyttad förbrukning så lite värd?",
                a: "Med små prisskillnader blir vinsten liten per kilowattimme. Det är först med större förbrukare som elbil, varmvattenberedare eller värmepump, och med stora skillnader mellan dyra och billiga timmar, som det blir hundralappar eller mer per år.",
              },
            ]}
          />
        </section>
      </main>
      <ToolJsonLd name="Besparingskalkylator för el" description={DESCRIPTION} path="/kalkylator" />
      <Footer />
    </div>
  );
}
