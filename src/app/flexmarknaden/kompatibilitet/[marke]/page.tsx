import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import KompatibilitetsKoll from "@/components/flex/KompatibilitetsKoll";
import KompMatris from "@/components/flex/KompMatris";
import { FlexBreadcrumb, FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { KOMP_CHECKED, LEVERANTORER, MARKEN, STATUS_NAMN, kompatibilitet, marke } from "@/lib/flex";

export const dynamicParams = false;
export function generateStaticParams() {
  return MARKEN.filter((m) => m.sida).map((m) => ({ marke: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ marke: string }> }) {
  const m = marke((await params).marke);
  if (!m) return {};
  return pageMetadata(
    `${m.namn}: vilka aggregatorer fungerar?`,
    `Vilka tjänster för stödtjänster fungerar med ${m.namn}-växelriktare och batterier? Status per modell hos CheckWatt, Flower, Greenely, Svea Solar och fler.`,
    `/flexmarknaden/kompatibilitet/${m.slug}`
  );
}

export default async function MarkePage({ params }: { params: Promise<{ marke: string }> }) {
  const m = marke((await params).marke);
  if (!m || !m.sida) notFound();

  // Sammanfattning per leverantör: bästa status bland märkets växelriktare och system.
  const rang = { bekraftad: 3, villkor: 2, "ej-verifierad": 1, ej: 0 } as const;
  const sammanfattning = LEVERANTORER.filter((l) => l.enheter.batteri === "ja").map((l) => {
    const svar = m.modeller
      .filter((x) => x.typ !== "batteri")
      .map((x) => ({ x, k: kompatibilitet(l.slug, { marke: m.slug, modell: x.id })! }));
    const bast = svar.reduce((a, b) => (rang[b.k.status] > rang[a.k.status] ? b : a), svar[0]);
    const ok = svar.filter((s) => s.k.status === "bekraftad" || s.k.status === "villkor").map((s) => s.x.namn);
    return { l, status: bast.k.status, ok };
  });
  const ja = sammanfattning.filter((s) => s.ok.length);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb
        steg={[
          { name: "Kompatibilitet", path: "/flexmarknaden/kompatibilitet" },
          { name: m.namn, path: `/flexmarknaden/kompatibilitet/${m.slug}` },
        ]}
      />
      <PageIntro eyebrow="Kompatibilitet" title={`${m.namn} och stödtjänster`} logga={m.slug}>
        Vilka aggregatorer och elhandlare tar emot ett {m.namn}-system? Status per modell, enligt leverantörernas egna listor.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/kompatibilitet" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <section className="article max-w-3xl">
          <p>
            <strong>
              {ja.length} av {sammanfattning.length} leverantörer för hembatterier har publicerat att de tar emot minst en{" "}
              {m.namn}-modell.
            </strong>{" "}
            Villkoren skiljer sig: vissa kräver en särskild dongel eller mjukvara, och några är pilotprojekt.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Leverantör</th>
                  <th>Bästa status</th>
                  <th>Modeller som fungerar</th>
                </tr>
              </thead>
              <tbody>
                {sammanfattning.map((s) => (
                  <tr key={s.l.slug}>
                    <td>
                      <Link href={`/flexmarknaden/aggregatorer/${s.l.slug}`}>{s.l.namn}</Link>
                    </td>
                    <td>{STATUS_NAMN[s.status]}</td>
                    <td>{s.ok.length ? s.ok.join(", ") : "–"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <h2 className="mt-12 mb-4 text-2xl sm:text-3xl font-extrabold text-ink">Per modell</h2>
        <KompMatris marken={[m]} />
        <p className="mt-3 text-sm text-ink/70">Kontrollerat senast {datum(KOMP_CHECKED)}. Håll muspekaren över en cell för villkoret.</p>

        <h2 className="mt-12 mb-4 text-2xl sm:text-3xl font-extrabold text-ink">Kontrollera din modell</h2>
        <KompatibilitetsKoll startMarke={m.slug} />

        <section className="article max-w-3xl mt-12">
          <h2>Innan du anmäler dig</h2>
          <ul>
            <li>Kontrollera att elhandelsbolaget godkänns. Hos flera leverantörer måste du byta elavtal.</li>
            <li>Ha växelriktarens mjukvara uppdaterad och fråga om den behöver en annan dongel.</li>
            <li>
              Ett batteri kan bara styras av en tjänst åt gången. Har du redan smart styrning, se{" "}
              <Link href="/guider/smart-styrning-hembatteri">smart styrning av hembatteri</Link>.
            </li>
          </ul>
          <p>
            Jämför avgifter och villkor i <Link href="/flexmarknaden">flexmarknaden</Link>, eller se alla märken i{" "}
            <Link href="/flexmarknaden/kompatibilitet">kompatibilitetskollen</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
