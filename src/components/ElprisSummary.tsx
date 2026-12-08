// Elpriset som vanlig text och tabeller, renderat på servern – så att sökmotorer ser siffrorna och inte bara
// "Hämtar elpriserna …". Det interaktiva diagrammet i Elpris.tsx ligger ovanpå och hämtar själv vid byte av område.
import Link from "next/link";
import { AREAS, areaPath, type AreaId, type Day } from "@/lib/elpris";

const VAT = 1.25;
const pad = (h: number) => String(h % 24).padStart(2, "0");
const ore = (v: number) => Math.round(v * VAT).toLocaleString("sv-SE");
const oreEx = (v: number) => Math.round(v).toLocaleString("sv-SE");
const kr = (v: number) => ((v * VAT) / 100).toLocaleString("sv-SE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function stats(day: Day) {
  const pts = day.hours.map((p, h) => [p, h] as const).filter((x): x is readonly [number, number] => x[0] !== null);
  const min = pts.reduce((a, b) => (b[0] < a[0] ? b : a));
  const max = pts.reduce((a, b) => (b[0] > a[0] ? b : a));
  return { min: { price: min[0], hour: min[1] }, max: { price: max[0], hour: max[1] }, avg: day.avg };
}

/** Meningen överst: vad elen kostar just nu, dagens snitt och billigaste och dyraste timmen. */
export function NowSentence({ area, day, hour }: { area: AreaId; day: Day; hour: number }) {
  const s = stats(day);
  const now = day.hours[hour];
  return (
    <p className="text-lg sm:text-xl text-ink leading-relaxed">
      {now !== null && now !== undefined && (
        <>
          Just nu, kl. {pad(hour)}–{pad(hour + 1)}, kostar elen{" "}
          <strong>
            {ore(now)} öre/kWh ({kr(now)} kr)
          </strong>{" "}
          i {area} inklusive moms.{" "}
        </>
      )}
      Dagens snitt är <strong>{ore(s.avg)} öre</strong>. Billigast är kl. {pad(s.min.hour)}–{pad(s.min.hour + 1)} (
      {ore(s.min.price)} öre) och dyrast kl. {pad(s.max.hour)}–{pad(s.max.hour + 1)} ({ore(s.max.price)} öre).
    </p>
  );
}

/** Pris per timme för ett dygn, med och utan moms. */
export function HourTable({ day, caption }: { day: Day; caption: string }) {
  const s = stats(day);
  return (
    <div className="table-wrap">
      <table>
        <caption className="text-left font-semibold text-ink pb-2">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">Timme</th>
            <th scope="col">Öre/kWh inkl. moms</th>
            <th scope="col">Öre/kWh exkl. moms</th>
          </tr>
        </thead>
        <tbody>
          {day.hours.map((p, h) => (
            <tr key={h}>
              <td className="tabular-nums">
                {pad(h)}–{pad(h + 1)}
                {h === s.min.hour ? " · billigast" : h === s.max.hour ? " · dyrast" : ""}
              </td>
              <td className="tabular-nums">{p === null ? "–" : ore(p)}</td>
              <td className="tabular-nums">{p === null ? "–" : oreEx(p)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Alla fyra elområden i en tabell: just nu, snitt, lägst och högst i dag. */
export function AreaOverview({ days, hour }: { days: Record<AreaId, Day | null>; hour: number }) {
  return (
    <div className="table-wrap">
      <table>
        <caption className="text-left font-semibold text-ink pb-2">
          Spotpris i dag i öre/kWh inklusive moms
        </caption>
        <thead>
          <tr>
            <th scope="col">Elområde</th>
            <th scope="col">
              Just nu ({pad(hour)}–{pad(hour + 1)})
            </th>
            <th scope="col">Snitt i dag</th>
            <th scope="col">Lägst</th>
            <th scope="col">Högst</th>
          </tr>
        </thead>
        <tbody>
          {AREAS.map((a) => {
            const d = days[a.id];
            const s = d ? stats(d) : null;
            const now = d?.hours[hour];
            return (
              <tr key={a.id}>
                <td>
                  <Link href={areaPath(a.id)}>
                    {a.id} {a.city}
                  </Link>
                </td>
                <td className="tabular-nums">{now === null || now === undefined ? "–" : ore(now)}</td>
                <td className="tabular-nums">{s ? ore(s.avg) : "–"}</td>
                <td className="tabular-nums">{s ? `${ore(s.min.price)} (kl. ${pad(s.min.hour)})` : "–"}</td>
                <td className="tabular-nums">{s ? `${ore(s.max.price)} (kl. ${pad(s.max.hour)})` : "–"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
