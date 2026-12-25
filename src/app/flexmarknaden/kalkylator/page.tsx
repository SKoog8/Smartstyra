import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Faq from "@/components/Faq";
import ToolJsonLd from "@/components/ToolJsonLd";
import FlexKalkylator from "@/components/flex/FlexKalkylator";
import { FlexBreadcrumb, FlexNav } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";

const DESCRIPTION =
  "Räkna på vad ett hembatteri kan ge i stödtjänster: tre scenarier från Svenska kraftnäts priser, med avgifter och alla antaganden synliga. Ingen garanti.";

export const metadata = pageMetadata("Kalkylator för stödtjänster med hembatteri", DESCRIPTION, "/flexmarknaden/kalkylator");

export default function KalkylatorPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb steg={[{ name: "Kalkylator", path: "/flexmarknaden/kalkylator" }]} utanJsonLd />
      <PageIntro eyebrow="Flexmarknaden" title="Vad kan batteriet tjäna på stödtjänster?">
        En räkning från Svenska kraftnäts faktiska priser, i tre scenarier. Ändra effekt och avgifter till det som gäller dig.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/kalkylator" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <FlexKalkylator />
        <section className="article max-w-3xl mt-10">
          <h2>Fler sätt att räkna</h2>
          <p>
            Stödtjänster är bara en del av vad ett batteri ger. Att använda egen solel och ladda när elen är billig räknar du på i{" "}
            <Link href="/guider/smart-styrning-hembatteri">smart styrning av hembatteri</Link>. Priskurvorna bakom kalkylen finns i{" "}
            <Link href="/flexmarknaden/prishistorik">prishistoriken</Link>.
          </p>
          <h2>Källor</h2>
          <ul>
            <li>
              Svenska kraftnät: <a href="https://mimer.svk.se/PrimaryRegulation/PrimaryRegulationIndex">Mimer, primärreglering (FCR)</a>
            </li>
            <li>
              CheckWatt: <a href="https://checkwatt.com/sv/faq-vanliga-fragor/">Vanliga frågor</a> (avgifter, balansansvarigs andel, tak för FCR-D)
            </li>
            <li>
              Flower: <a href="https://www.flower.se/hub/faq/">Vanliga frågor om Flower Hub</a> (fast ersättning per kW)
            </li>
            <li>
              Skatteverket:{" "}
              <a href="https://www.skatteverket.se/privat/fastigheterochbostad/inkomsterfranbostad/ersattningforfrekvensreglering.4.17b07b1e194a69bf2769d7.html">
                Ersättning för frekvensreglering
              </a>
            </li>
          </ul>
          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Varför skiljer sig kalkylen från vad leverantörerna lovar?",
                a: "Kalkylen bygger bara på Svenska kraftnäts kapacitetspriser och en antagen andel av effekten. Leverantörerna räknar ofta in besparing på elräkningen, lokal flex och ersättning för aktiverad energi, och de har sina egna avgifter.",
              },
              {
                q: "Varför har ersättningen sjunkit?",
                a: "Fler batterier och andra resurser säljer samma tjänster, så priserna har pressats. FCR-D upp låg på 15,6 euro per MW och timme i januari 2024 och på 2,8 euro i november 2026.",
              },
              {
                q: "Ska jag skatta för ersättningen?",
                a: "Ja, ersättningen är skattepliktig. För ett batteri som hör till ett småhus finns ett schablonavdrag, se Skatteverkets sida om ersättning för frekvensreglering.",
              },
            ]}
          />
        </section>
      </main>
      <ToolJsonLd
        name="Kalkylator för stödtjänster"
        description={DESCRIPTION}
        path="/flexmarknaden/kalkylator"
        crumbs={[
          { name: "Flexmarknaden", path: "/flexmarknaden" },
          { name: "Kalkylator", path: "/flexmarknaden/kalkylator" },
        ]}
      />
      <Footer />
    </div>
  );
}
