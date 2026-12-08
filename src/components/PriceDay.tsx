// Diagrammet på startsidan. Med `day` visas dagens riktiga spotpris (SE3) med länkar till elprissidorna.
// Utan – om priserna inte gick att hämta – visas ett påhittat men typiskt vinterdygn som exempel.
import Link from "next/link";
import { AREAS, areaPath, type Day } from "@/lib/elpris";

const EXAMPLE = [
  42, 38, 31, 27, 26, 30, 58, 112, 134, 96, 74, 66, 61, 63, 70, 88, 121, 146, 128, 97, 79, 64, 55, 47,
];
const pad = (h: number) => String(h % 24).padStart(2, "0");

export default function PriceDay({ day, hour }: { day?: Day | null; hour?: number }) {
  const prices = day ? day.hours.map((p) => p ?? 0) : EXAMPLE;
  const cheapest = new Set(
    prices
      .map((p, h) => [p, h])
      .sort((a, b) => a[0] - b[0])
      .slice(0, 5)
      .map(([, h]) => h)
  );
  const max = Math.max(...prices, 1);
  const now = day && hour !== undefined ? day.hours[hour] : null;

  return (
    <figure className="bg-forest-light/60 rounded-3xl p-5 sm:p-7 ring-1 ring-white/10">
      <figcaption className="flex items-baseline justify-between gap-4 text-sm">
        <span className="font-semibold text-white">{day ? "Elpriset idag i SE3" : "Elpris under ett vinterdygn"}</span>
        <span className="text-white/60">{day ? "Öre/kWh inkl. moms" : "Exempel"}</span>
      </figcaption>
      {day && now !== null && now !== undefined && hour !== undefined && (
        <p className="mt-3 text-white/85">
          Just nu, kl. {pad(hour)}–{pad(hour + 1)}:{" "}
          <strong className="text-volt">{Math.round(now * 1.25).toLocaleString("sv-SE")} öre/kWh</strong> · snitt i dag{" "}
          {Math.round(day.avg * 1.25).toLocaleString("sv-SE")} öre
        </p>
      )}
      <div className="mt-6 flex h-44 sm:h-52 items-end gap-[3px] sm:gap-1" aria-hidden="true">
        {prices.map((p, h) => (
          <div
            key={h}
            className={`flex-1 rounded-t-[3px] ${cheapest.has(h) ? "bg-volt" : "bg-white/25"} ${
              day && h === hour ? "ring-2 ring-white" : ""
            }`}
            style={{ height: `${Math.max((Math.max(p, 0) / max) * 100, 2)}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-white/50 tabular-nums" aria-hidden="true">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>24</span>
      </div>
      <p className="mt-5 flex items-center gap-2.5 text-sm text-white/80">
        <span className="h-2.5 w-2.5 rounded-sm bg-volt" aria-hidden="true" />
        Billigaste timmarna – här ska diskmaskinen, varmvattnet och elbilen gå.
      </p>
      {day && (
        <p className="mt-4 text-sm text-white/70">
          Elpriset idag i{" "}
          {AREAS.map((a, i) => (
            <span key={a.id}>
              {i > 0 && (i === AREAS.length - 1 ? " och " : ", ")}
              <Link href={areaPath(a.id)} className="underline text-white">
                {a.id}
              </Link>
            </span>
          ))}
        </p>
      )}
    </figure>
  );
}
