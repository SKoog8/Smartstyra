import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ToolJsonLd from "@/components/ToolJsonLd";
import PageIntro from "@/components/PageIntro";
import HusPlan from "@/components/HusPlan";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/lib/metadata";
import { ASSUME } from "@/lib/husplan";
import prisskillnad from "../../../data/prisskillnad.json";

const n = (x: number) => x.toLocaleString("sv-SE");
const date = (d: string) => new Date(d).toLocaleDateString("sv-SE", { month: "long", year: "numeric", timeZone: "UTC" });

export const metadata = pageMetadata(
  "Elplan för ditt hus – så sänker du elräkningen",
  "Svara på fem frågor om huset och få en plan för hur du sänker elräkningen – med ungefärlig besparing i kronor för varje åtgärd.",
  "/ditt-hus"
);

export default function DittHusPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Ditt hus" title="Gör en elplan för ditt hus">
        Fem frågor om huset, och du får en plan med det som gör mest skillnad för just dig – med ungefärlig besparing i
        kronor, guider, tester och produkter som passar.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <HusPlan />

        <section className="article max-w-3xl mt-16">
          <h2>Så tas planen fram</h2>
          <p>
            Planen bygger på samma tre vägar som resten av Smartstyra: <strong>använd mindre</strong>,{" "}
            <strong>flytta förbrukningen i tid</strong> och <strong>låt smarta prylar sköta det</strong>. Uppvärmningen
            kommer oftast först, eftersom den är den största delen av elräkningen i de flesta villor. Därefter kommer
            stora förbrukare som går att flytta, som varmvattenberedaren, elbilen och spabadet.
          </p>
          <h2>Så räknar vi fram kronorna</h2>
          <p>
            Summorna är intervall som bygger på din förbrukning, ditt elpris och ditt elområde. De är uppskattningar, inte
            löften. Har vi ingen källa att räkna på visar vi ingen summa.
          </p>
          <ul>
            <li>
              <strong>Värme och varmvatten:</strong> din årsförbrukning minus {n(ASSUME.householdKwh)} kWh hushållsel, vilket är{" "}
              <a href="https://www.energimarknadsbyran.se">Energimarknadsbyråns</a> riktvärde för en villa utan elvärme. Har du
              elbil räknar vi bort {n(ASSUME.evKwh)} kWh, och för spabad {n(ASSUME.spaKwh)} kWh. Varmvattnet antas vara{" "}
              {n(ASSUME.waterKwh)} kWh.
            </li>
            <li>
              <strong>Sänkt temperatur:</strong>{" "}
              <a href="https://www.energimyndigheten.se/effektiv-energianvandning/hushall/spara-energi-enkla-tips/">
                Energimyndighetens tumregel
              </a>{" "}
              på fem procent mindre energi till uppvärmningen per grad.
            </li>
            <li>
              <strong>Värmepump i stället för elpanna:</strong> vi antar 2,5–3,5 kWh värme per kWh el över året, med varmvatten
              och tillsats inräknat. <Link href="/guider/byta-elpanna-mot-varmepump">Så räknar du på bytet</Link>.
            </li>
            <li>
              <strong>Luft-luft-värmepump:</strong> 30–50 procent av uppvärmningen, enligt{" "}
              <a href="https://ctc.se/blogg/varmepump/sa-mycket-sparar-du-med-varmepump">CTC</a>. Det är en tillverkares uppgift, så
              räkna hellre lågt.
            </li>
            <li>
              <strong>Flyttad förbrukning:</strong> elbörsens faktiska priser i ditt elområde från {date(prisskillnad.from)} till{" "}
              {date(prisskillnad.to)}, hämtade från <a href="https://www.elprisetjustnu.se">Elpriset just nu.se</a>. Vi jämför
              dygnets billigaste timmar med snittpriset och med vanliga tider, inklusive moms.
            </li>
          </ul>
          <p>
            Vi anger inga priser på installationer, eftersom de skiljer mycket mellan hus. Dra i stället in din egen offert vid
            de större åtgärderna. Vill du räkna på fler saker finns <Link href="/kalkylator">kalkylatorn</Link>, och{" "}
            <Link href="/elpris">elpriset i ditt elområde</Link> uppdateras varje dag.
          </p>
          <Faq
            title="Vanliga frågor om planen"
            items={[
              {
                q: "Sparas mina svar?",
                a: "Nej, inte hos oss. Svaren ligger bara i adressen till sidan, så att du kan spara planen som bokmärke eller skicka länken till någon. Mejlar du planen till dig själv görs det i ditt eget mejlprogram, så vi ser inte adressen.",
              },
              {
                q: "Varför ska jag mäta först?",
                a: "För att veta var vinsten finns. Två hus med samma uppvärmning kan använda elen helt olika, och en mätning visar vad som faktiskt drar mest hos dig.",
              },
              {
                q: "Behöver jag en elinstallatör?",
                a: "För allt som sitter i elcentralen eller den fasta installationen, som reläer, kontaktorer och golvtermostater, ja. Smarta uttag, elementtermostater och styrenheter för luft-luft-värmepumpar kan du oftast sätta upp själv.",
              },
              {
                q: "Mitt hus passar inte in i alternativen – vad gör jag?",
                a: "Välj det som ligger närmast. Hör gärna av dig via kontaktsidan om något saknas, så bygger vi ut planen.",
              },
            ]}
          />
        </section>
      </main>
      <ToolJsonLd name="Elplan för ditt hus" description="Svara på fem frågor om huset och få en plan för hur du sänker elräkningen, med ungefärlig besparing i kronor för varje åtgärd." path="/ditt-hus" />
      <Footer />
    </div>
  );
}
