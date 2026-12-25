import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Faq from "@/components/Faq";
import LokalaMarknaderSok from "@/components/flex/LokalaMarknaderSok";
import { FlexBreadcrumb, FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { LOKALA_CHECKED } from "@/lib/flex";

export const metadata = pageMetadata(
  "Lokala flexmarknader: sälj effekt till elnätet",
  "Var köper elnätsbolagen lokal flexibilitet från villor? Sök på elnätsbolag, ort eller postnummer och se säsong, timmar och vilka aggregatorer som är med.",
  "/flexmarknaden/lokala-flexmarknader"
);

export default function LokalaPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb steg={[{ name: "Lokala flexmarknader", path: "/flexmarknaden/lokala-flexmarknader" }]} />
      <PageIntro eyebrow="Flexmarknaden" title="Lokala flexmarknader">
        När elnätet i staden är fullt kan elnätsbolaget betala för att du tillfälligt använder mindre el. Se om det finns där
        du bor.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/lokala-flexmarknader" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <LokalaMarknaderSok />

        <section className="article max-w-3xl mt-14">
          <h2>Så fungerar lokal flex</h2>
          <p>
            <strong>
              En lokal flexmarknad är en marknadsplats där elnätsbolaget köper effekt under de timmar då det lokala nätet är
              hårdast belastat.
            </strong>{" "}
            Det handlar oftast om vardagar under vintern. Minsta bud är 0,1 MW på Effekthandel Väst, så ett hushåll deltar via
            en aggregator som samlar många batterier, laddboxar eller värmepumpar.
          </p>
          <p>
            Lokal flex kan kombineras med Svenska kraftnäts stödtjänster. CheckWatt uppger att knappt 1 000 kronor per vinter har
            varit möjligt för ett system på 10 kW och 10 kWh, och att ungefär tio procent av kunderna har tillgång till lokal flex.
            Fler villkor finns i <Link href="/flexmarknaden">jämförelsen av leverantörer</Link> och i guiden{" "}
            <Link href="/guider/stodtjanster-hushall">stödtjänster för hushåll</Link>.
          </p>
          <p className="text-sm text-ink/60">Kontrollerat senast {datum(LOKALA_CHECKED)}.</p>

          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Kan en villa delta på Effekthandel Väst?",
                a: "Ja, via en aggregator. Göteborg Energi listar CheckWatt, Ambidex, inCharge, Peak Energy, Kraftbalans och Laddboxbolaget som kvalificerade. Du behöver bo i Göteborg Energis eller Mölndal Energis elnät.",
              },
              {
                q: "När behövs flexibiliteten?",
                a: "På Effekthandel Väst oftast vardagar klockan 07–09 och 17–19 under november till mars. I Stockholm har behovet bedömts vara störst vardagar 07–11 och 15–21.",
              },
              {
                q: "Finns det lokal flex där jag bor?",
                a: "Vi känner till Effekthandel Väst i Göteborg och Mölndal och försöket sthlmflex i Stockholm. Fråga ditt elnätsbolag om de köper flexibilitet, och fråga aggregatorn om lokal flex ingår.",
              },
            ]}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
