import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Faq from "@/components/Faq";
import ToolJsonLd from "@/components/ToolJsonLd";
import FlexJamfor from "@/components/flex/FlexJamfor";
import { FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { FLEX_CHECKED, KONTROLLERADE_UTAN_ERBJUDANDE, LEVERANTORER, SVK, TYP_NAMN, manadNamn, tal } from "@/lib/flex";

const TITLE = "Flexmarknaden – jämför stödtjänster och aggregatorer";
const DESCRIPTION =
  "Jämför CheckWatt, Flower, Tibber, Greenely, Vattenfall och fler: kompatibilitet med ditt batteri, avgifter, krav på elavtal och ersättning, med källor.";

export const metadata = pageMetadata(TITLE, DESCRIPTION, "/flexmarknaden");

export default function FlexmarknadenPage() {
  const sista = SVK.months.at(-1)!;
  const typer = [...new Set(LEVERANTORER.map((l) => l.typ))];
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Flexmarknaden" title="Jämför stödtjänster och aggregatorer – hitta rätt tjänst för ditt hem">
        Ange ditt batteri, din växelriktare och ditt elavtal, så ser du vilka tjänster som kan sälja flexibilitet åt dig och
        vad de kostar. Allt kommer från leverantörernas egna sidor.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <p className="mb-8 text-sm text-ink/70 max-w-3xl">
          {LEVERANTORER.length} leverantörer, kontrollerade senast {datum(FLEX_CHECKED)}. Ingen leverantör har betalat för att
          vara med. Saknas en uppgift står det &quot;Uppgift saknas&quot;, och vi gissar aldrig.
          Loggorna tillhör respektive företag och betyder inte att vi samarbetar.
        </p>

        <FlexJamfor />

        <section className="article max-w-3xl mt-16">
          <h2>Vad är flexmarknaden?</h2>
          <p>
            <strong>
              Flexmarknaden är de marknader där elnätet köper flexibilitet, alltså att någon snabbt ökar eller minskar sin
              elanvändning när det behövs.
            </strong>{" "}
            Svenska kraftnät köper stödtjänster för att hålla frekvensen på 50 hertz, och vissa elnätsbolag köper lokal
            flexibilitet när nätet i staden är fullt. Ett hembatteri är för litet för att delta själv. Därför samlar en
            aggregator ihop många batterier, laddboxar eller värmepumpar och säljer dem som ett virtuellt kraftverk.
          </p>
          <p>
            Grunderna förklaras i guiden <Link href="/guider/stodtjanster-hushall">stödtjänster för hushåll</Link>, och Tibbers
            variant för elbilen i <Link href="/guider/tibber-grid-rewards">Tibber Grid Rewards</Link>.
            Avgifter och villkor för varje bolag finns bland <Link href="/flexmarknaden/aggregatorer">leverantörerna</Link>.
          </p>

          <h2>Fyra sorters aktörer</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Typ</th>
                  <th>Så fungerar det</th>
                  <th>I jämförelsen</th>
                </tr>
              </thead>
              <tbody>
                {typer.map((t) => (
                  <tr key={t}>
                    <td>{TYP_NAMN[t]}</td>
                    <td>
                      {t === "aggregator" && "Säljer flexibiliteten och delar intäkterna med dig. Du behåller oftast ditt elavtal om bolaget är godkänt."}
                      {t === "elhandlare" && "Flexibiliteten ingår i eller kopplas till elavtalet. Ersättningen dras av på elräkningen."}
                      {t === "batteritillverkare" && "Tillverkarens eget program, bara för tillverkarens batterier."}
                      {t === "partner" && "Styr huset och kopplar dig vidare till stödtjänster via en balansansvarig."}
                    </td>
                    <td>
                      {LEVERANTORER.filter((l) => l.typ === t)
                        .map((l) => l.namn)
                        .join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Vad marknaden betalar just nu</h2>
          <p>
            Svenska kraftnäts snittpris i {manadNamn(sista.month)} var {tal(sista.fcrN)} euro per MW och timme för FCR-N,{" "}
            {tal(sista.fcrDUpp)} för FCR-D upp och {tal(sista.fcrDNed)} för FCR-D ned. Det är vad aggregatorerna får, före deras
            avgifter, och inte vad du får. Kurvorna sedan 2024 finns under{" "}
            <Link href="/flexmarknaden/prishistorik">prishistorik</Link>, och i{" "}
            <Link href="/flexmarknaden/kalkylator">kalkylatorn</Link> kan du räkna på ditt eget batteri.
          </p>

          <h2>Kontrollerade men inte med</h2>
          <p>Vi tar bara med aktörer som själva erbjuder en tjänst till privatpersoner.</p>
          <ul>
            {KONTROLLERADE_UTAN_ERBJUDANDE.map((k) => (
              <li key={k.namn}>
                <strong>{k.namn}:</strong> {k.text}
              </li>
            ))}
          </ul>
          <p>
            Saknar du en leverantör, eller har något ändrats? <Link href="/kontakt">Hör av dig</Link>, så kontrollerar vi och
            uppdaterar.
          </p>

          <h2>Källor</h2>
          <ul>
            {LEVERANTORER.map((l) => (
              <li key={l.slug}>
                {l.namn}:{" "}
                {l.kallor.map((k, i) => (
                  <span key={k.url}>
                    {i > 0 && ", "}
                    <a href={k.url}>{k.titel.replace(/^[^:]+: /, "")}</a>
                  </span>
                ))}
              </li>
            ))}
            <li>
              Svenska kraftnät: <a href="https://mimer.svk.se/">Mimer, priser för FCR, aFRR och mFRR</a>
            </li>
          </ul>

          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Vilken aggregator är bäst för mitt hembatteri?",
                a: "Det beror mest på vilken växelriktare du har och om du kan tänka dig att byta elavtal. CheckWatt fungerar med flest växelriktare men kräver ett godkänt elhandelsbolag. Flower betalar fast per kW men stöder bara Huawei, SAJ och Sungrow. Elhandlare som Tibber, Greenely, Svea Solar och Vattenfall kräver deras eget elavtal.",
              },
              {
                q: "Måste jag byta elavtal för att sälja stödtjänster?",
                a: "Ofta. Tibber, Greenely, Svea Solar och Vattenfall kräver sitt eget elavtal, och Flower kräver avtalet Rebel Flex. CheckWatt fungerar med ett hundratal elhandelsbolag. Välj ditt bolag i jämförelsen så ser du vad som gäller.",
              },
              {
                q: "Hur mycket kan man tjäna på stödtjänster med ett hembatteri?",
                a: "Det går inte att lova något, eftersom priserna har sjunkit kraftigt sedan 2024. Flower betalade 88 kronor per kW i november 2026. Räkna på ditt eget batteri i kalkylatorn, som visar tre scenarier och alla antaganden.",
              },
            ]}
          />
        </section>
      </main>
      <ToolJsonLd name="Flexmarknaden" description={DESCRIPTION} path="/flexmarknaden" />
      <Footer />
    </div>
  );
}
