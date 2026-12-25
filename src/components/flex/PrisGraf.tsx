import { manadNamn, tal, type SvkManad } from "@/lib/flex";

type Serie = { key: keyof Omit<SvkManad, "month">; namn: string; farg: string; streck?: string };

// Enkel linjegraf i SVG utan beroenden. Luckor (månader utan upphandling) bryter linjen.
export default function PrisGraf({ manader, serier, titel }: { manader: SvkManad[]; serier: Serie[]; titel: string }) {
  const W = 720;
  const H = 300;
  const p = { l: 44, r: 12, t: 16, b: 34 };
  const varden = manader.flatMap((m) => serier.map((s) => m[s.key])).filter((x): x is number => x !== null);
  const max = Math.max(10, Math.ceil(Math.max(...varden) / 10) * 10);
  const x = (i: number) => p.l + (i * (W - p.l - p.r)) / Math.max(1, manader.length - 1);
  const y = (v: number) => p.t + (H - p.t - p.b) * (1 - v / max);
  const steg = max <= 50 ? 10 : max <= 100 ? 20 : 50;
  const ticks = Array.from({ length: Math.floor(max / steg) + 1 }, (_, i) => i * steg);

  const linje = (s: Serie) => {
    let d = "";
    let pen = false;
    manader.forEach((m, i) => {
      const v = m[s.key];
      if (v === null) {
        pen = false;
        return;
      }
      d += `${pen ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)} `;
      pen = true;
    });
    return d;
  };

  return (
    <figure className="not-prose my-8">
      <div className="rounded-3xl border-2 border-ink bg-white p-3 sm:p-5">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={titel} className="w-full h-auto">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={p.l} x2={W - p.r} y1={y(t)} y2={y(t)} stroke="#dedcd4" strokeWidth="1" />
              <text x={p.l - 6} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#16213a" opacity="0.6">
                {t}
              </text>
            </g>
          ))}
          {manader.map((m, i) =>
            m.month.endsWith("-01") || i === manader.length - 1 ? (
              <text key={m.month} x={x(i)} y={H - 12} textAnchor={i === manader.length - 1 ? "end" : i === 0 ? "start" : "middle"} fontSize="11" fill="#16213a" opacity="0.6">
                {manadNamn(m.month)}
              </text>
            ) : null
          )}
          {serier.map((s) => (
            <path key={s.key} d={linje(s)} fill="none" stroke={s.farg} strokeWidth="2.5" strokeDasharray={s.streck} strokeLinejoin="round" />
          ))}
        </svg>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/80">
          {serier.map((s) => (
            <li key={s.key} className="flex items-center gap-2">
              <svg width="22" height="6" aria-hidden="true">
                <line x1="0" x2="22" y1="3" y2="3" stroke={s.farg} strokeWidth="3" strokeDasharray={s.streck} />
              </svg>
              {s.namn}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-2 text-sm text-ink/60">
        {titel}. Euro per MW och timme, månadsmedel. Senaste månaden: {manadNamn(manader.at(-1)!.month)},{" "}
        {serier.map((s) => `${s.namn} ${tal(manader.at(-1)![s.key])}`).join(", ")}.
      </figcaption>
    </figure>
  );
}
