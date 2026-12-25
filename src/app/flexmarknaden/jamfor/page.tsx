import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import JamforSida from "@/components/flex/JamforSida";
import { FlexBreadcrumb, FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { FLEX_CHECKED } from "@/lib/flex";

export const metadata = pageMetadata(
  "Jämför aggregatorer sida vid sida",
  "Ställ två till fyra tjänster för stödtjänster bredvid varandra: avgifter, provision, bindningstid, elavtal, elområden, funktioner och publicerad ersättning.",
  "/flexmarknaden/jamfor"
);

export default function JamforPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb steg={[{ name: "Jämför sida vid sida", path: "/flexmarknaden/jamfor" }]} />
      <PageIntro eyebrow="Flexmarknaden" title="Jämför sida vid sida">
        Välj två till fyra leverantörer och se alla villkor rad för rad. Länken i adressfältet går att dela.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/jamfor" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <JamforSida />
        <p className="mt-6 text-sm text-ink/60 max-w-3xl">
          Uppgifterna kommer från leverantörernas egna sidor och kontrollerades senast {datum(FLEX_CHECKED)}. Vill du först se
          vilka som fungerar med ditt batteri och elavtal, börja på <Link href="/flexmarknaden" className="underline">flexmarknaden</Link>.
          Den vanligaste jämförelsen har en egen sida: <Link href="/flexmarknaden/checkwatt-vs-flower" className="underline">CheckWatt eller Flower</Link>.
        </p>
      </main>
      <Footer />
    </div>
  );
}
