import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ToolJsonLd from "@/components/ToolJsonLd";
import PageIntro from "@/components/PageIntro";
import KvartsKalkyl from "@/components/KvartsKalkyl";
import Faq from "@/components/Faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Lönar sig kvartspris för dig? Räkna med riktiga elpriser",
  "Ange din förbrukning eller ladda upp timförbrukningen från nätbolaget och se vad kvartspris hade kostat jämfört med rörligt månadspris.",
  "/lonar-sig-kvartspris"
);

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Räkna på det" title="Lönar sig kvartspris för dig?">
        Vi räknar på riktiga elpriser för den månad du väljer – och visar vad det hade gett att flytta elbilen och
        varmvattnet till de billigaste timmarna.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <KvartsKalkyl />

        <section className="article max-w-3xl mt-16">
          <h2>Så räknar verktyget</h2>
          <p>
            Med <strong>rörligt månadspris</strong> betalar du månadens snittpris för all el, oavsett när du använder den.
            Med <strong>kvartspris</strong> betalar du priset för den kvart du använder elen. Verktyget hämtar elbörsens
            faktiska priser för varje kvart i den period du valt och räknar ut vad din förbrukning hade kostat på båda
            sätten.
          </p>
          <ul>
            <li>
              <strong>Ange förbrukning för en månad:</strong> din förbrukning fördelas över dygnet enligt den typprofil
              du väljer. Det ger en bra uppskattning, men inte ett exakt svar.
            </li>
            <li>
              <strong>Ladda upp timförbrukning:</strong> exportera förbrukning per timme från nätbolagets Mina sidor, så
              räknar verktyget på exakt när du har använt el. Filen läses bara i din webbläsare.
            </li>
            <li>
              <strong>Smart styrning:</strong> elbilsladdning och varmvatten flyttas till dygnets billigaste timmar, med
              högst den laddeffekt som en vanlig laddbox klarar.
            </li>
          </ul>
          <p>
            Det som skiljer är bara elpriset från elbörsen. Påslag, månadsavgift, elnät och energiskatt är desamma, så de
            ingår inte i jämförelsen. Har du räknat klart? <Link href="/elavtal">Jämför elbolagen med kvartspris</Link>{" "}
            eller läs <Link href="/guider/kvartspris">guiden om kvartspris</Link>.
          </p>

          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Var hittar jag min timförbrukning?",
                a: "Hos nätbolaget, inte elhandlaren. Logga in på nätbolagets Mina sidor, gå till förbrukning och välj per timme. Ladda ner som CSV, eller spara Excel-filen som CSV. Filen behöver datum, tid och kWh på varje rad.",
              },
              {
                q: "Varför skiljer sig resultatet mellan månader?",
                a: "Prisskillnaden mellan dyra och billiga timmar varierar mycket. En blåsig vintermånad med stora svängningar ger mer att vinna på kvartspris än en jämn sommarmånad. Räkna gärna på flera månader.",
              },
              {
                q: "Vad är skillnaden mellan kvartspris och timpris?",
                a: "Sedan oktober 2025 sätts elpriset per kvart. Med timpris betalar du snittet för varje timme. Verktyget räknar med snittpriset per timme, vilket ger nästan samma resultat för en villa.",
              },
              {
                q: "Är det säkert att ladda upp min förbrukning?",
                a: "Filen lämnar aldrig din dator. Den läses i webbläsaren, och vi sparar eller skickar ingenting.",
              },
            ]}
          />
        </section>
      </main>
      <ToolJsonLd name="Lönar sig kvartspris? Kalkylator med riktiga elpriser" description="Jämför vad kvartspris hade kostat mot rörligt månadspris, med din egen förbrukning eller uppladdad timförbrukning från nätbolaget." path="/lonar-sig-kvartspris" />
      <Footer />
    </div>
  );
}
