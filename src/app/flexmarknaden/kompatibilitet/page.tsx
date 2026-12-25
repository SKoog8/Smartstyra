import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Faq from "@/components/Faq";
import ToolJsonLd from "@/components/ToolJsonLd";
import KompatibilitetsKoll from "@/components/flex/KompatibilitetsKoll";
import KompMatris from "@/components/flex/KompMatris";
import { FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { KOMP_CHECKED, LEVERANTORER, LEV_KOMP, MARKEN, STATUS_KLASS, STATUS_NAMN, type Status } from "@/lib/flex";

const DESCRIPTION =
  "Fungerar ditt hembatteri med CheckWatt, Flower, Greenely, Svea Solar eller Vattenfall? Välj växelriktare och batteri och se status enligt leverantörernas listor.";

export const metadata = pageMetadata("Kompatibilitet: hembatteri och aggregatorer", DESCRIPTION, "/flexmarknaden/kompatibilitet");

const FORKLARING: Record<Status, string> = {
  bekraftad: "Modellen står med i leverantörens egen lista utan särskilda villkor.",
  villkor: "Modellen står med, men det krävs något mer: en dongel, en viss mjukvara, ett pilotprojekt eller ett visst elområde.",
  ej: "Leverantören har en fullständig lista, och modellen eller märket står inte med.",
  "ej-verifierad": "Leverantören har inte publicerat en lista som vi har kunnat kontrollera. Fråga leverantören.",
};

export default function KompatibilitetPage() {
  const sidor = MARKEN.filter((m) => m.sida);
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Flexmarknaden" title="Fungerar ditt batteri?">
        Välj växelriktare eller system, och gärna batteri, så ser du vad varje leverantör har publicerat om just din modell.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/kompatibilitet" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <KompatibilitetsKoll />

        <section className="article max-w-3xl mt-14">
          <h2>Så läser du statusen</h2>
          <ul>
            {(Object.keys(FORKLARING) as Status[]).map((s) => (
              <li key={s}>
                <span className={`inline-block rounded-lg px-2 py-0.5 text-sm font-semibold ${STATUS_KLASS[s]}`}>{STATUS_NAMN[s]}</span>{" "}
                {FORKLARING[s]}
              </li>
            ))}
          </ul>
          <p>
            Hos de flesta aggregatorer är det växelriktaren som avgör, eftersom batteriet styrs genom den. Flower listar också
            vilka batterier som fungerar med varje växelriktare. Elbilar och laddboxar ingår inte i kollen: Tibber tar emot
            laddboxar som går att koppla till appen, och Greenely tar emot Zaptec och Easee.
          </p>
          <p>
            Kompatibelt betyder inte att du kommer med direkt. Elhandelsbolaget måste ofta godkännas, och vissa elområden har kö.
            Kontrollera elavtalet i <Link href="/flexmarknaden">jämförelsen</Link>.
          </p>
        </section>

        <h2 className="mt-14 mb-4 text-2xl sm:text-3xl font-extrabold text-ink">Alla modeller och leverantörer</h2>
        <KompMatris marken={MARKEN} />
        <p className="mt-3 text-sm text-ink/60 max-w-3xl">
          Kontrollerat senast {datum(KOMP_CHECKED)}. Märken med egen sida:{" "}
          {sidor.map((m, i) => (
            <span key={m.slug}>
              {i > 0 && ", "}
              <Link href={`/flexmarknaden/kompatibilitet/${m.slug}`} className="underline">
                {m.namn}
              </Link>
            </span>
          ))}
          .
        </p>

        <section className="article max-w-3xl mt-14">
          <h2>Källor</h2>
          <ul>
            {LEVERANTORER.filter((l) => LEV_KOMP[l.slug]).map((l) => (
              <li key={l.slug}>
                <a href={LEV_KOMP[l.slug].kalla}>{l.namn}</a>: {LEV_KOMP[l.slug].notis}
              </li>
            ))}
          </ul>
          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Vilka växelriktare fungerar med CheckWatt?",
                a: "CheckWatts lista omfattar bland annat Huawei SUN2000, Sungrow SH-RT, GoodWe ET och BT, SolaX, Sigenergy, SAJ, Fronius GEN24, FoxESS, Deye, Growatt och Pixii Home. SolarEdge och FoxESS H3-Smart är i pilotfas, och vissa modeller kräver en särskild dongel.",
              },
              {
                q: "Fungerar Flower Hub med mitt batteri?",
                a: "Flower stöder i dag Huawei SUN2000 KTL-M1 och MB0 med LUNA2000, SAJ H2 och HS2 med B2, samt Sungrow SH-RT och SH-T med Sungrow SBR, SBH eller BYD HVS. Växelriktaren behöver rätt wifi-dongel och mjukvara.",
              },
              {
                q: "Varför står det ej verifierad?",
                a: "Tibber, Vattenfall och ENEQUI har inte publicerat en lista som vi kan läsa. Tibber visar den i appen och Vattenfall i beställningsformuläret. Då skriver vi hellre ej verifierad än gissar.",
              },
            ]}
          />
        </section>
      </main>
      <ToolJsonLd
        name="Kompatibilitetskoll för hembatterier"
        description={DESCRIPTION}
        path="/flexmarknaden/kompatibilitet"
        crumbs={[
          { name: "Flexmarknaden", path: "/flexmarknaden" },
          { name: "Kompatibilitet", path: "/flexmarknaden/kompatibilitet" },
        ]}
      />
      <Footer />
    </div>
  );
}
