"use client";

import Link from "next/link";
import { useState } from "react";
import Slider, { num } from "./Slider";
import { AREAS, DEVICES, defaults, kronor, spread, type Area } from "@/lib/besparing";

const tens = (n: number) => num(Math.round(n / 10) * 10);

export default function DeviceCalculator() {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(DEVICES.map((d) => [d.id, d.on])));
  const [values, setValues] = useState(() => Object.fromEntries(DEVICES.map((d) => [d.id, defaults(d)])));
  const [price, setPrice] = useState(1.8);
  const [area, setArea] = useState<Area>("SE3");
  const [hourly, setHourly] = useState(true);

  const rows = DEVICES.filter((d) => on[d.id]).map((d) => {
    const r = d.calc(values[d.id]);
    return { d, ...r, kr: kronor(d, r, price, area, hourly) };
  });
  const saved = rows.reduce((s, r) => s + r.saved, 0);
  const shifted = rows.reduce((s, r) => s + r.shifted, 0);
  const kr = rows.reduce((s, r) => s + r.kr, 0);

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-[1fr_24rem] items-start">
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border-2 border-ink p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-extrabold text-ink">Ditt elpris</h3>
            <Slider
              id="d-price"
              label="Totalt elpris"
              hint="Elpris, elnät, energiskatt och moms per kWh."
              value={price}
              min={0.5}
              max={4}
              step={0.05}
              unit="kr/kWh"
              digits={2}
              onChange={setPrice}
            />
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <label className="flex items-center gap-3 font-semibold text-ink">
                Elområde
                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value as Area)}
                  className="rounded-lg border-2 border-ink bg-white px-3 py-2"
                >
                  {AREAS.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
              </label>
              <label className="flex items-center gap-3 font-semibold text-ink">
                <input type="checkbox" checked={hourly} onChange={(e) => setHourly(e.target.checked)} className="h-5 w-5 accent-leaf" />
                Jag har kvarts- eller timpris
              </label>
            </div>
          </div>

          {DEVICES.map((d) => {
            const r = d.calc(values[d.id]);
            return (
              <div key={d.id} id={d.id} className="bg-white rounded-3xl border-2 border-ink p-6 sm:px-8 scroll-mt-6">
                <label className="flex items-start gap-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={on[d.id]}
                    onChange={(e) => setOn({ ...on, [d.id]: e.target.checked })}
                    className="mt-1 h-5 w-5 shrink-0 accent-leaf"
                  />
                  <span className="flex-1">
                    <span className="block text-lg font-extrabold text-ink">{d.name}</span>
                    <span className="block text-sm text-ink/70">{d.how}.</span>
                  </span>
                  {on[d.id] && (
                    <span className="text-right tabular-nums whitespace-nowrap font-semibold text-ink">
                      {num(r.saved)} kWh
                      <span className="block text-sm font-normal text-ink/70">mindre per år</span>
                    </span>
                  )}
                </label>
                {on[d.id] && (
                  <div className="mt-6 space-y-6">
                    {d.fields.map((f) => (
                      <Slider
                        key={f.key}
                        id={`${d.id}-${f.key}`}
                        label={f.label}
                        hint={f.hint}
                        value={values[d.id][f.key]}
                        min={f.min}
                        max={f.max}
                        step={f.step}
                        unit={f.unit}
                        digits={Number.isInteger(values[d.id][f.key]) ? 0 : 1}
                        onChange={(n) => setValues({ ...values, [d.id]: { ...values[d.id], [f.key]: n } })}
                      />
                    ))}
                    <Link href={d.guide} className="inline-block font-semibold text-leaf-dark hover:underline">
                      {d.guideText} →
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-forest text-white rounded-3xl p-6 sm:p-8 lg:sticky lg:top-6" aria-live="polite">
          <p className="text-white/70 font-medium">Du använder ungefär</p>
          <p className="mt-1 text-5xl font-extrabold tracking-tight text-volt tabular-nums">{tens(saved)} kWh</p>
          <p className="text-white/70">mindre el per år</p>
          <dl className="mt-6 space-y-2 border-t border-white/15 pt-5">
            <div className="flex justify-between gap-4">
              <dt>Flyttat till billiga timmar</dt>
              <dd className="tabular-nums font-semibold whitespace-nowrap">{tens(shifted)} kWh</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Värt tillsammans</dt>
              <dd className="tabular-nums font-semibold whitespace-nowrap">{tens(kr)} kr/år</dd>
            </div>
          </dl>
          <ul className="mt-6 space-y-3 border-t border-white/15 pt-5 text-[0.95rem]">
            {rows.map((r) => (
              <li key={r.d.id} className="flex justify-between gap-4">
                <span>{r.d.name}</span>
                <span className="tabular-nums font-semibold whitespace-nowrap">{tens(r.kr)} kr</span>
              </li>
            ))}
            {rows.length === 0 && <li>Kryssa i det du har hemma.</li>}
          </ul>
          <p className="mt-6 text-sm text-white/60 leading-relaxed">
            En uppskattning, inte ett löfte. Flyttad el sparar inga kWh. Den räknas bara till prisskillnaden i {area},{" "}
            {spread(area, "water")}–{spread(area, "ev")} öre per kWh, och kräver kvarts- eller timpris.
          </p>
        </div>
      </div>

      <div className="lg:hidden sticky mt-4 bottom-3 z-10 flex items-center justify-between rounded-[2px] bg-forest px-5 py-3 text-white shadow-lg">
        <span className="text-sm text-white/75">Mindre el per år</span>
        <span className="text-xl font-extrabold text-volt tabular-nums">{tens(saved)} kWh</span>
      </div>
    </div>
  );
}
