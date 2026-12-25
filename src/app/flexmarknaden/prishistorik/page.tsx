import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Faq from "@/components/Faq";
import PrisGraf from "@/components/flex/PrisGraf";
import { FlexBreadcrumb, FlexNav, datum } from "@/components/flex/FlexNav";
import { pageMetadata } from "@/lib/metadata";
import { LEVERANTORER, SVK, SVK_SERIER, manadNamn, tal } from "@/lib/flex";

export const metadata = pageMetadata(
  "Prishistorik för stödtjänster: FCR, aFRR och mFRR",
  "Svenska kraftnäts månadspriser för FCR-N, FCR-D upp och ned, aFRR och mFRR sedan 2024, och vad leverantörerna själva har publicerat om ersättning.",
  "/flexmarknaden/prishistorik"
);

const SLAG: Record<string, string> = {
  kundersattning: "Publicerad ersättningsnivå",
  kundsnitt: "Snitt för kunderna",
  exempel: "Exempelberäkning",
  uppskattning: "Uppskattning",
};

export default function PrishistorikPage() {
  const m = SVK.months;
  const forst = m[0];
  const sist = m.at(-1)!;
  const ar = m.slice(-12);
  const medel = (k: (typeof SVK_SERIER)[number]["key"]) => {
    const v = ar.map((x) => x[k]).filter((x): x is number => x !== null);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };
  const publicerat = LEVERANTORER.flatMap((l) => l.historik.map((h) => ({ l, h })));

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <FlexBreadcrumb steg={[{ name: "Prishistorik", path: "/flexmarknaden/prishistorik" }]} />
      <PageIntro eyebrow="Flexmarknaden" title="Prishistorik för stödtjänster">
        Vad Svenska kraftnät har betalat för reserver varje månad sedan {manadNamn(forst.month)}. Uppdateras med data från Mimer.
      </PageIntro>
      <FlexNav aktiv="/flexmarknaden/prishistorik" />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <section className="article max-w-3xl">
          <p>
            <strong>
              Priserna för FCR-D, den reserv som de flesta hembatterier säljer, har fallit med mer än 80 procent sedan början
              av 2024.
            </strong>{" "}
            FCR-D upp kostade {tal(forst.fcrDUpp)} euro per MW och timme i {manadNamn(forst.month)} och {tal(sist.fcrDUpp)} euro i{" "}
            {manadNamn(sist.month)}. Det här är priserna som aggregatorerna får av Svenska kraftnät. Vad du får som kund beror på
            leverantörens avgifter och hur mycket av batteriet som säljs.
          </p>
        </section>

        <PrisGraf
          titel="FCR-N och FCR-D, pris för Sverige"
          manader={m}
          serier={[
            { key: "fcrN", namn: "FCR-N", farg: "#16213a" },
            { key: "fcrDUpp", namn: "FCR-D upp", farg: "#c2410c" },
            { key: "fcrDNed", namn: "FCR-D ned", farg: "#f59e0b", streck: "6 4" },
          ]}
        />
        <PrisGraf
          titel="aFRR och mFRR kapacitet, elområde SE3"
          manader={m}
          serier={[
            { key: "afrrUpp", namn: "aFRR upp", farg: "#16213a" },
            { key: "afrrNed", namn: "aFRR ned", farg: "#16213a", streck: "6 4" },
            { key: "mfrrUpp", namn: "mFRR upp", farg: "#c2410c" },
            { key: "mfrrNed", namn: "mFRR ned", farg: "#c2410c", streck: "6 4" },
          ]}
        />

        <section className="article max-w-3xl">
          <h2>Medel de senaste tolv månaderna</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Reserv</th>
                  <th>
                    {manadNamn(ar[0].month)}–{manadNamn(sist.month)}
                  </th>
                  <th>{manadNamn(sist.month)}</th>
                </tr>
              </thead>
              <tbody>
                {SVK_SERIER.map((s) => (
                  <tr key={s.key}>
                    <td>{s.namn}</td>
                    <td>{tal(medel(s.key))}</td>
                    <td>{tal(sist[s.key])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Euro per MW och timme. Ett tomt värde betyder att Svenska kraftnät inte upphandlade något i SE3 den månaden. FFR
            ingår inte, eftersom den inte lönar sig för villabatterier enligt CheckWatt.
          </p>

          <h2>Vad leverantörerna har publicerat</h2>
          <p>
            Det här är leverantörernas egna siffror, inte Svenska kraftnäts priser. De är gjorda på olika sätt, och flera räknar
            in besparing på elräkningen. Jämför dem därför inte rakt av med varandra eller med kurvorna ovan.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Leverantör</th>
                  <th>Period</th>
                  <th>Belopp</th>
                  <th>Vad det är</th>
                </tr>
              </thead>
              <tbody>
                {publicerat.map(({ l, h }) => (
                  <tr key={l.slug + h.period}>
                    <td>
                      <Link href={`/flexmarknaden/aggregatorer/${l.slug}`}>{l.namn}</Link>
                    </td>
                    <td>{h.period}</td>
                    <td>{h.belopp}</td>
                    <td>
                      {SLAG[h.slag] ?? h.slag}. {h.text} <a href={h.kalla}>Källa</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Svea Solar, ENEQUI och Emaldo har inte publicerat några belopp som vi har hittat. Räkna själv i{" "}
            <Link href="/flexmarknaden/kalkylator">kalkylatorn</Link>.
          </p>

          <h2>Alla månader</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Månad</th>
                  {SVK_SERIER.map((s) => (
                    <th key={s.key}>{s.namn}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...m].reverse().map((x) => (
                  <tr key={x.month}>
                    <td>{manadNamn(x.month)}</td>
                    {SVK_SERIER.map((s) => (
                      <td key={s.key}>{tal(x[s.key])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2>Så har vi räknat</h2>
          <p>
            FCR-priserna är medel av Svenska kraftnäts timpris för hela Sverige, upphandling Totalt. aFRR och mFRR är medel av
            kapacitetsmarknadens pris i SE3 för de perioder då något upphandlades. Siffrorna stämmer med Svenska kraftnäts
            månadsrapporter, till exempel 15,6, 2,8 och 1,9 euro för FCR-N, FCR-D upp och FCR-D ned i november 2026. Datan hämtades{" "}
            {datum(SVK.fetched)}.
          </p>

          <h2>Källor</h2>
          <ul>
            <li>
              Svenska kraftnät, Mimer: <a href="https://mimer.svk.se/PrimaryRegulation/PrimaryRegulationIndex">primärreglering (FCR)</a>,{" "}
              <a href="https://mimer.svk.se/AutomaticFrequencyRestorationReserve">aFRR</a> och{" "}
              <a href="https://mimer.svk.se/ManualFrequencyRestorationReserveCM">mFRR kapacitetsmarknad</a>
            </li>
            <li>
              Svenska kraftnät:{" "}
              <a href="https://www.svk.se/aktorsportalen/bidra-med-reserver/handel-prissattning/marknadsanalys-balanstjanster/">
                månadsrapporter om balansmarknaderna
              </a>
            </li>
          </ul>

          <Faq
            title="Vanliga frågor"
            items={[
              {
                q: "Vad är skillnaden mellan FCR-N och FCR-D?",
                a: "FCR-N jämnar ut små avvikelser från 50 hertz hela tiden. FCR-D aktiveras vid större störningar, uppåt när frekvensen faller och nedåt när den stiger. De flesta hembatterier säljs i FCR-D.",
              },
              {
                q: "Får jag Svenska kraftnäts pris för mitt batteri?",
                a: "Nej. Svenska kraftnät betalar aggregatorn, som drar sina avgifter och delar resten med dig enligt sitt avtal. Batteriet säljs inte heller med hela sin effekt varje timme.",
              },
              {
                q: "Varför saknas aFRR upp vissa månader?",
                a: "Svenska kraftnät upphandlade ingen aFRR upp i elområde SE3 under de månaderna, så det finns inget pris att räkna medel på.",
              },
            ]}
          />
        </section>
      </main>
      <Footer />
    </div>
  );
}
