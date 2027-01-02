import Link from "next/link";
import Logga from "@/components/Logga";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import { FlexBreadcrumb, FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { FLEX_CHECKED, LEVERANTORER, TYP_NAMN, val } from "@/lib/flex";

export const metadata = pageMetadata(
  "Aggregatorer och virtuella kraftverk i Sverige",
  "Alla tjänster där du kan sälja flexibilitet från hembatteri, elbil eller värmepump: aggregatorer, elhandlare och batteritillverkare med villkor och källor.",
  "/flexmarknaden/aggregatorer"
);

const ORDNING = ["aggregator", "elhandlare", "batteritillverkare", "partner"];

export default function AggregatorerPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb steg={[{ name: "Leverantörer", path: "/flexmarknaden/aggregatorer" }]} />
      <PageIntro eyebrow="Flexmarknaden" title="Aggregatorer och virtuella kraftverk">
        {LEVERANTORER.length} tjänster för privatpersoner, sorterade efter typ av aktör. Varje profil har avgifter, krav,
        kompatibilitet och källor.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/aggregatorer" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        {ORDNING.map((typ) => {
          const lista = LEVERANTORER.filter((l) => l.typ === typ);
          if (!lista.length) return null;
          return (
            <section key={typ} className="mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-4">{TYP_NAMN[typ]}</h2>
              <div className="grid gap-5 md:grid-cols-2">
                {lista.map((l) => (
                  <Link
                    key={l.slug}
                    href={`/flexmarknaden/aggregatorer/${l.slug}`}
                    className="group rounded-3xl border-2 border-ink bg-white p-5 hover:bg-mint transition-colors"
                  >
                    <div className="mb-3 flex h-9 items-center">
                      <Logga namn={l.slug} hojd={24} />
                    </div>
                    <h3 className="text-xl font-extrabold text-ink group-hover:text-leaf">{l.namn}</h3>
                    <p className="mt-2 text-ink/75">{l.kortText}</p>
                    <p className="mt-3 text-sm text-ink/70">
                      {l.ersattning.modell === "fast" ? "Fast ersättning" : "Rörlig ersättning"} · Månadsavgift: {val(l.avgifter.manad)}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        <p className="text-sm text-ink/70 max-w-3xl">Kontrollerade senast {datum(FLEX_CHECKED)}.</p>
      </main>
      <Footer />
    </div>
  );
}
