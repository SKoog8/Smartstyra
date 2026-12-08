import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import { pageMetadata } from "@/lib/metadata";
import { AREAS, areaPath } from "@/lib/elpris";
import { allMonths, currentMonth, getMonth, monthName, monthPath, type MonthData } from "@/lib/elprisManad";

// Innevarande månad räknas om en gång i timmen; avslutade månader ändras inte.
export const revalidate = 3600;

export const metadata = pageMetadata(
  "Elpris per månad – historik för SE1–SE4 sedan 2023",
  "Elprisets snitt för varje månad sedan januari 2023 i SE1, SE2, SE3 och SE4, med årssnitt. Se hur elpriset har förändrats och jämför med samma månad i fjol.",
  "/elpris/historik"
);

const VAT = 1.25;
const ore = (v: number) => Math.round(v * VAT).toLocaleString("sv-SE");

export default async function HistoryPage() {
  const months = allMonths();
  const all = await Promise.all(months.map((m) => getMonth(m).then((r) => [m, r.data] as const)));
  const byMonth = new Map<string, MonthData>(all);
  const years = [...new Set(months.map((m) => m.slice(0, 4)))].sort().reverse();
  const now = currentMonth();

  // Årssnitt viktat efter antal dagar med priser.
  const yearAvg = (year: string, area: (typeof AREAS)[number]["id"]) => {
    let sum = 0;
    let n = 0;
    for (const [m, d] of all) {
      const a = d[area];
      if (m.startsWith(year) && a) {
        sum += a.avg * a.days;
        n += a.days;
      }
    }
    return n ? sum / n : null;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <PageIntro eyebrow="Elprishistorik" title="Elpris per månad sedan 2023">
        Snittet av spotpriset för varje månad och elområde, inklusive moms. Klicka på en månad för att se de dyraste och
        billigaste dagarna och vilka timmar som var billigast.
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <section className="article max-w-3xl">
          {years.map((y) => (
            <div key={y}>
              <h2>Elpris {y}</h2>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Månad</th>
                      {AREAS.map((a) => (
                        <th key={a.id} scope="col">
                          {a.id}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {months
                      .filter((m) => m.startsWith(y))
                      .reverse()
                      .map((m) => {
                        const d = byMonth.get(m)!;
                        return (
                          <tr key={m}>
                            <td>
                              <Link href={monthPath(m)}>{monthName(m).split(" ")[0]}</Link>
                              {m === now ? " (hittills)" : ""}
                            </td>
                            {AREAS.map((a) => (
                              <td key={a.id} className="tabular-nums">
                                {d[a.id] ? ore(d[a.id]!.avg) : "–"}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    <tr>
                      <td>
                        <strong>Snitt {y}{y === now.slice(0, 4) ? " hittills" : ""}</strong>
                      </td>
                      {AREAS.map((a) => {
                        const v = yearAvg(y, a.id);
                        return (
                          <td key={a.id} className="tabular-nums">
                            <strong>{v === null ? "–" : ore(v)}</strong>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <h2>Så räknar vi</h2>
          <p>
            Alla priser är i öre/kWh inklusive 25 procent moms. Snittet är ett vanligt medelvärde av spotpriset för alla
            timmar i månaden, inte viktat efter hur mycket el som används olika timmar. Priserna kommer från Elpriset
            just nu.se. Elhandlarens påslag, elnätsavgiften och{" "}
            <Link href="/guider/elskatt-2026-2027">energiskatten</Link> tillkommer.
          </p>
          <p>
            Dagens elpris timme för timme: <Link href="/elpris">alla elområden</Link> ·{" "}
            {AREAS.map((a, i) => (
              <span key={a.id}>
                {i > 0 && " · "}
                <Link href={areaPath(a.id)}>{a.id}</Link>
              </span>
            ))}
            . Varför priset skiljer sig: <Link href="/guider/elomraden-se1-se4">elområdena SE1–SE4</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
