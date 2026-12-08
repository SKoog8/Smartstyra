import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import { AREAS, areaPath, longDate } from "@/lib/elpris";
import {
  addMonths,
  allMonths,
  extremeHours,
  FIRST_MONTH,
  getMonth,
  monthName,
  monthPath,
  monthSlug,
  parseMonthSlug,
} from "@/lib/elprisManad";

// Innevarande månad räknas om en gång i timmen; avslutade månader ändras inte.
export const revalidate = 3600;

export function generateStaticParams() {
  return allMonths().map((m) => ({ month: monthSlug(m) }));
}

const VAT = 1.25;
const ore = (v: number) => Math.round(v * VAT).toLocaleString("sv-SE");
const oreEx = (v: number) => Math.round(v).toLocaleString("sv-SE");
const pad = (h: number) => String(h % 24).padStart(2, "0");
const span = (h: number) => `${pad(h)}–${pad(h + 1)}`;
const dayName = (date: string) => longDate(date).replace(/^\S+ /, "");

function change(now: number, before: number) {
  const pct = Math.round(((now - before) / before) * 100);
  return pct === 0 ? "oförändrat" : pct > 0 ? `+${pct} %` : `−${Math.abs(pct)} %`;
}

export async function generateMetadata({ params }: { params: Promise<{ month: string }> }) {
  const month = parseMonthSlug((await params).month);
  if (!month) return {};
  const name = monthName(month);
  const prev = addMonths(month, -12);
  const hasPrev = prev >= FIRST_MONTH;
  const title = `Elpris ${name} – snittpris per elområde`;
  const description = `Elpriset i ${name}: snittpris i SE1, SE2, SE3 och SE4${
    hasPrev ? `, jämfört med ${monthName(prev)}` : ""
  }, dyraste och billigaste dagen och vilka timmar som var billigast.`;
  return pageMetadata(title, description, monthPath(month));
}

export default async function MonthPage({ params }: { params: Promise<{ month: string }> }) {
  const month = parseMonthSlug((await params).month);
  if (!month) notFound();
  const name = monthName(month);
  const prevYear = addMonths(month, -12);
  const hasPrev = prevYear >= FIRST_MONTH;
  const [{ data, partial }, before] = await Promise.all([
    getMonth(month),
    hasPrev ? getMonth(prevYear).then((r) => r.data) : Promise.resolve(null),
  ]);
  const se3 = data.SE3;
  const se3Before = before?.SE3;
  const older = addMonths(month, -1);
  const newer = addMonths(month, 1);
  const months = allMonths();
  const path = monthPath(month);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Elpris", item: `${SITE_URL}/elpris` },
            { "@type": "ListItem", position: 2, name: "Historik", item: `${SITE_URL}/elpris/historik` },
            { "@type": "ListItem", position: 3, name: `Elpris ${name}`, item: `${SITE_URL}${path}` },
          ],
        }}
      />
      <PageIntro eyebrow="Elprishistorik" title={`Elpris ${name}${partial ? " – hittills" : ""}`}>
        {se3 ? (
          <p>
            {partial ? `Hittills i ${name}` : `I ${name}`} {partial ? "är" : "var"} elpriset i snitt{" "}
            <strong>{ore(se3.avg)} öre/kWh i SE3</strong> inklusive moms
            {se3Before && (
              <>
                {" "}
                – {se3.avg >= se3Before.avg ? "högre" : "lägre"} än i {monthName(prevYear)}, då det var{" "}
                {ore(se3Before.avg)} öre ({change(se3.avg, se3Before.avg)})
              </>
            )}
            . Här är snittet i alla fyra elområden, de dyraste och billigaste dagarna och vilka timmar som brukade vara
            billigast.
          </p>
        ) : (
          "Priserna för månaden saknas just nu. Försök igen om en stund."
        )}
      </PageIntro>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6">
        <section className="article max-w-3xl">
          <h2>Snittpris per elområde i {name}</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Elområde</th>
                  <th scope="col">Snitt inkl. moms</th>
                  <th scope="col">Exkl. moms</th>
                  {before && <th scope="col">{monthName(prevYear)}</th>}
                  {before && <th scope="col">Förändring</th>}
                </tr>
              </thead>
              <tbody>
                {AREAS.map((a) => {
                  const d = data[a.id];
                  const b = before?.[a.id];
                  return (
                    <tr key={a.id}>
                      <td>
                        <Link href={areaPath(a.id)}>
                          {a.id} {a.city}
                        </Link>
                      </td>
                      <td className="tabular-nums">{d ? `${ore(d.avg)} öre` : "–"}</td>
                      <td className="tabular-nums">{d ? `${oreEx(d.avg)} öre` : "–"}</td>
                      {before && <td className="tabular-nums">{b ? `${ore(b.avg)} öre` : "–"}</td>}
                      {before && <td className="tabular-nums">{d && b ? change(d.avg, b.avg) : "–"}</td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {partial && se3 && (
            <p>
              Månaden pågår. Snittet gäller de {se3.days} första dagarna och uppdateras varje dag. Dagens pris timme
              för timme finns på <Link href="/elpris">elpriset idag</Link>.
            </p>
          )}

          <h2>Dyraste och billigaste dagen</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Elområde</th>
                  <th scope="col">Dyraste dagen</th>
                  <th scope="col">Billigaste dagen</th>
                </tr>
              </thead>
              <tbody>
                {AREAS.map((a) => {
                  const d = data[a.id];
                  return (
                    <tr key={a.id}>
                      <td>{a.id}</td>
                      <td className="tabular-nums">{d ? `${dayName(d.max.date)}: ${ore(d.max.avg)} öre` : "–"}</td>
                      <td className="tabular-nums">{d ? `${dayName(d.min.date)}: ${ore(d.min.avg)} öre` : "–"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <h2>Vilka timmar var billigast?</h2>
          <p>Snittpriset för varje timme på dygnet under månaden, inklusive moms:</p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Elområde</th>
                  <th scope="col">Billigaste timmarna</th>
                  <th scope="col">Dyraste timmarna</th>
                </tr>
              </thead>
              <tbody>
                {AREAS.map((a) => {
                  const d = data[a.id];
                  return (
                    <tr key={a.id}>
                      <td>{a.id}</td>
                      <td className="tabular-nums">
                        {d ? extremeHours(d.hours, 3).map((h) => `${span(h)} (${ore(d.hours[h])})`).join(", ") : "–"}
                      </td>
                      <td className="tabular-nums">
                        {d
                          ? extremeHours(d.hours, 3, true).map((h) => `${span(h)} (${ore(d.hours[h])})`).join(", ")
                          : "–"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p>
            Har du ett elavtal med <Link href="/guider/kvartspris">kvartspris</Link> eller timpris lönar det sig att
            lägga elbilens laddning, varmvattnet och tvätten på de billiga timmarna.{" "}
            <Link href="/guider/flytta-elforbrukningen-till-billiga-timmar">Så flyttar du förbrukningen</Link>.
          </p>

          <h2>Så räknar vi</h2>
          <p>
            Priserna är spotpriset från elbörsen per elområde, hämtade från Elpriset just nu.se. Snittet är ett vanligt
            medelvärde av alla timmar i månaden – det är inte viktat efter hur mycket el som används olika timmar. Det
            du själv betalade beror på när du använde elen och på ditt avtal. Elhandlarens påslag, elnätsavgiften,{" "}
            <Link href="/guider/elskatt-2026-2027">energiskatten</Link> och moms på allt detta tillkommer.
          </p>

          <p>
            {older >= FIRST_MONTH && (
              <>
                ← <Link href={monthPath(older)}>Elpris {monthName(older)}</Link>
              </>
            )}
            {older >= FIRST_MONTH && newer <= months[months.length - 1] && " · "}
            {newer <= months[months.length - 1] && (
              <>
                <Link href={monthPath(newer)}>Elpris {monthName(newer)}</Link> →
              </>
            )}
          </p>
          <p>
            <Link href="/elpris/historik">Alla månader sedan januari 2023</Link> ·{" "}
            <Link href="/elpris">Elpriset idag</Link>
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
