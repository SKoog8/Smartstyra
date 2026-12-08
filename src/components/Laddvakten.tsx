"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AREAS,
  DEFAULTS,
  findCheapest,
  sanitize,
  type Area,
  type PriceInterval,
  type Result,
  type Settings,
} from "@/lib/laddvakten/calc";
import { exampleIntervals } from "@/lib/laddvakten/example";
import { at, duration, headline, kr, kwh, mil, ore, summary } from "@/lib/laddvakten/message";
import { clock } from "@/lib/laddvakten/time";
import { fromParams, sharePath } from "@/lib/laddvakten/share";

const STORAGE_KEY = "smartstyra-laddvakten";
const AREA_KEY = "smartstyra-elomrade";
const CITY: Record<Area, string> = { SE1: "Luleå", SE2: "Sundsvall", SE3: "Stockholm", SE4: "Malmö" };

type Form = Record<keyof Settings, string>;

const toForm = (s: Settings): Form =>
  Object.fromEntries(Object.entries(s).map(([k, v]) => [k, String(v).replace(".", ",")])) as Form;

const shareUrl = (s: Settings) => `${window.location.origin}${sharePath(s)}`;

type Outcome =
  | { kind: "result"; result: Result; settings: Settings; example: boolean; at: number }
  | { kind: "error"; settings: Settings }
  | null;

const inputCls = "mt-2 w-full rounded-[2px] border-2 border-ink bg-white px-3 py-2.5 text-ink tabular-nums";

function Estimate() {
  return <span className="ml-2 rounded-[2px] bg-butter px-1.5 py-0.5 text-xs font-semibold text-ink/70">uppskattning</span>;
}

function Field(props: {
  id: keyof Settings;
  label: string;
  unit: string;
  hint?: string;
  estimate?: boolean;
  form: Form;
  set: (k: keyof Settings, v: string) => void;
}) {
  return (
    <div>
      <label htmlFor={`lv-${props.id}`} className="font-semibold text-ink">
        {props.label}
        {props.estimate && <Estimate />}
      </label>
      {props.hint && <p className="text-sm text-ink/60">{props.hint}</p>}
      <div className="relative">
        <input
          id={`lv-${props.id}`}
          type="text"
          inputMode="decimal"
          value={props.form[props.id]}
          onChange={(e) => props.set(props.id, e.target.value)}
          className={`${inputCls} pr-24`}
        />
        <span className="pointer-events-none absolute right-3 top-1/2 mt-1 -translate-y-1/2 text-sm text-ink/60">{props.unit}</span>
      </div>
    </div>
  );
}

export default function Laddvakten() {
  const [form, setForm] = useState<Form>(toForm(DEFAULTS));
  const [loading, setLoading] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>(null);
  const [copied, setCopied] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // Startvärden: delningslänk före sparade inställningar före tidigare valt elområde.
  useEffect(() => {
    const fromUrl = fromParams(new URLSearchParams(window.location.search));
    let saved: Partial<Settings> = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
      const area = localStorage.getItem(AREA_KEY);
      if (!saved.area && area) saved.area = area as Area;
    } catch {}
    if (Object.keys(saved).length > 1) setHasSaved(true);
    if (Object.keys(fromUrl).length || Object.keys(saved).length) setForm(toForm(sanitize({ ...saved, ...fromUrl })));
  }, []);

  const set = (k: keyof Settings, v: string) => setForm((f) => ({ ...f, [k]: v }));
  const settings = useMemo(() => sanitize(form), [form]);

  const show = (o: Outcome) => {
    setOutcome(o);
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  async function calculate(example = false) {
    const s = sanitize(form);
    setForm(toForm(s));
    const now = Date.now();
    if (example) {
      const dates = findCheapest([], s, now).night.priceDates;
      show({ kind: "result", result: findCheapest(exampleIntervals(dates), s, now), settings: s, example: true, at: now });
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
      localStorage.setItem(AREA_KEY, s.area);
    } catch {}
    setLoading(true);
    try {
      const dates = findCheapest([], s, now).night.priceDates;
      const res = await fetch(`/api/laddvakten/priser?area=${s.area}&dates=${dates.join(",")}`);
      if (!res.ok) throw new Error();
      const load = (await res.json()) as { intervals: PriceInterval[]; missing: string[]; failed: boolean };
      const result = findCheapest(load.intervals, s, Date.now());
      // Ett fel vid hämtningen ska inte tolkas som att priserna saknas.
      if (load.failed && (result.status === "not_published" || result.status === "partial")) {
        show({ kind: "error", settings: s });
      } else {
        show({ kind: "result", result, settings: s, example: false, at: now });
      }
    } catch {
      show({ kind: "error", settings: s });
    } finally {
      setLoading(false);
    }
  }

  async function copyLink() {
    const url = shareUrl(settings);
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Kopiera länken", url);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-start">
      <form
        className="rounded-3xl border-2 border-ink bg-white p-5 sm:p-7 space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          calculate();
        }}
      >
        <fieldset>
          <legend className="font-semibold text-ink">Elområde</legend>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
            {AREAS.map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={settings.area === a}
                onClick={() => set("area", a)}
                className={`rounded-[2px] border-2 px-3 py-2.5 text-left font-semibold transition-colors ${
                  settings.area === a ? "border-ink bg-ink text-white" : "border-ink/20 bg-white text-ink hover:border-ink"
                }`}
              >
                {a} <span className={`font-normal ${settings.area === a ? "text-white/70" : "text-ink/60"}`}>{CITY[a]}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <Field id="distanceMil" label="Hur långt vill du kunna köra?" unit="mil" form={form} set={set} />
        <Field id="budgetKr" label="Vad får laddningen kosta?" unit="kr inkl. moms" form={form} set={set} />

        <button type="submit" disabled={loading} className="btn-volt w-full text-lg disabled:opacity-60">
          {loading ? "Räknar …" : hasSaved ? "Räkna igen" : "Hitta billigaste laddtiden"}
        </button>

        <details className="group border-t-2 border-ink/10 pt-4">
          <summary className="cursor-pointer list-none font-semibold text-ink flex items-center justify-between">
            Anpassa bil och elpris
            <span aria-hidden="true" className="text-leaf transition-transform group-open:rotate-45 text-xl leading-none">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm text-ink/60">
            Fälten är ifyllda med uppskattningar. Ändra till det som gäller din bil och ditt elavtal – inställningarna
            sparas i din webbläsare.
          </p>
          <div className="mt-5 space-y-5">
            <Field id="kwhPerMil" label="Bilens förbrukning" unit="kWh/mil" estimate form={form} set={set} hint="Vintertid drar de flesta elbilar mer än på sommaren." />
            <Field id="lossPct" label="Laddförlust" unit="%" estimate form={form} set={set} hint="Den del av elen som blir värme i laddare och batteri." />
            <Field id="powerKw" label="Laddeffekt" unit="kW" estimate form={form} set={set} hint="Laddboxens effekt, eller vad bilen klarar om det är lägre." />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="lv-from" className="font-semibold text-ink">
                  Tidigast start
                </label>
                <input id="lv-from" type="time" step={900} value={form.from} onChange={(e) => set("from", e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="lv-until" className="font-semibold text-ink">
                  Klar senast
                </label>
                <input id="lv-until" type="time" step={900} value={form.until} onChange={(e) => set("until", e.target.value)} className={inputCls} />
              </div>
            </div>
            <fieldset>
              <legend className="font-semibold text-ink">Elavtal</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {([
                  ["60", "Timpris"],
                  ["15", "Kvartspris"],
                ] as const).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={form.resolution === v}
                    onClick={() => set("resolution", v)}
                    className={`rounded-[2px] border-2 px-3 py-2.5 font-semibold ${
                      form.resolution === v ? "border-ink bg-ink text-white" : "border-ink/20 bg-white text-ink hover:border-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-sm text-ink/60">Med timpris räknar vi med timmens snitt av de fyra kvartspriserna.</p>
            </fieldset>
            <p className="text-sm font-semibold text-ink">Rörliga kostnader per kWh, utan moms – vi lägger på 25 % moms.</p>
            <Field id="gridOre" label="Rörlig elnätsavgift" unit="öre/kWh exkl. moms" estimate form={form} set={set} hint="Överföringsavgiften på elnätsfakturan. Varierar mellan nätbolag." />
            <Field id="taxOre" label="Energiskatt" unit="öre/kWh exkl. moms" estimate form={form} set={set} hint="36 öre 2026. Lägre i vissa kommuner i norra Sverige." />
            <Field id="markupOre" label="Elhandelspåslag" unit="öre/kWh exkl. moms" estimate form={form} set={set} hint="Påslaget på spotpriset i ditt elavtal." />
            <button type="button" onClick={() => setForm(toForm({ ...DEFAULTS, area: settings.area, distanceMil: settings.distanceMil, budgetKr: settings.budgetKr }))} className="text-sm font-semibold text-leaf underline">
              Återställ uppskattningarna
            </button>
          </div>
        </details>
      </form>

      <div ref={resultRef} className="scroll-mt-6 space-y-6">
        {outcome ? (
          <ResultView outcome={outcome} />
        ) : (
          <div className="rounded-3xl bg-mint p-6 sm:p-8">
            <p className="text-lg text-ink">
              Laddvakten letar upp den billigaste sammanhängande tiden att ladda hela laddningen, och räknar ut vad den
              kostar i kronor med elnät, skatt och moms.
            </p>
            <button type="button" onClick={() => calculate(true)} className="mt-5 font-semibold text-leaf underline">
              Prova ett exempel med påhittade priser
            </button>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <button type="button" onClick={copyLink} className="btn-leaf py-2.5 text-[0.95rem]">
            {copied ? "Länken är kopierad" : "Kopiera länk"}
          </button>
          <p className="text-sm text-ink/60">Länken innehåller {settings.area}, {mil(settings.distanceMil)} och dina övriga val – inget personligt.</p>
        </div>
        {outcome && !(outcome.kind === "result" && outcome.example) && <WatchForm settings={outcome.settings} />}
        {outcome?.kind === "result" && outcome.example && (
          <button type="button" onClick={() => calculate()} className="btn-volt">
            Räkna med riktiga priser
          </button>
        )}
      </div>
    </div>
  );
}

function ResultView({ outcome }: { outcome: NonNullable<Outcome> }) {
  const s = outcome.settings;
  const h = outcome.kind === "error" ? headline({ status: "error" }, s) : headline(outcome.result, s);
  const bg = { good: "bg-forest text-white", over: "bg-butter text-ink", info: "bg-sky text-ink", error: "bg-clay text-ink" }[h.tone];
  const r = outcome.kind === "result" ? outcome.result : null;
  const best = r && (r.status === "ok" || r.status === "partial") ? r.best : null;

  return (
    <section aria-live="polite" className="space-y-4">
      <div className={`rounded-3xl p-6 sm:p-8 ${bg}`}>
        {outcome.kind === "result" && outcome.example && (
          <p className="mb-3 inline-flex rounded-[2px] bg-volt px-3 py-1 text-sm font-semibold text-ink">
            Exempel med påhittade priser – inte riktiga elpriser
          </p>
        )}
        <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">{h.title}</h2>
        {h.lines.map((l) => (
          <p key={l} className={`mt-3 text-lg ${h.tone === "good" ? "text-white/85" : "text-ink/80"}`}>
            {l}
          </p>
        ))}
        {r && r.status === "ok" && best && (
          <dl className={`mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4 ${h.tone === "good" ? "text-white/80" : "text-ink/70"}`}>
            <div>
              <dt>Start</dt>
              <dd className="font-semibold text-base">{at(best.start)}</dd>
            </div>
            <div>
              <dt>Klar</dt>
              <dd className="font-semibold text-base">{at(best.end)}</dd>
            </div>
            <div>
              <dt>Laddtid</dt>
              <dd className="font-semibold text-base">{duration(r.energy.hours)}</dd>
            </div>
            <div>
              <dt>Energi</dt>
              <dd className="font-semibold text-base">{kwh(r.energy.gridKwh)}</dd>
            </div>
          </dl>
        )}
        <p className={`mt-5 text-sm ${h.tone === "good" ? "text-white/60" : "text-ink/60"}`}>
          Uppskattat pris för spotpris, rörlig elnätsavgift, energiskatt och påslag med moms. Fasta avgifter och
          eventuell effektavgift ingår inte.
        </p>
      </div>
      {r && <Basis result={r} settings={s} example={outcome.kind === "result" && outcome.example} />}
    </section>
  );
}

function Basis({ result: r, settings: s, example }: { result: Result; settings: Settings; example: boolean }) {
  const best = r.status === "ok" || r.status === "partial" ? r.best : null;
  const perKwhFees = (s.gridOre + s.taxOre + s.markupOre) * 1.25;
  return (
    <details className="rounded-3xl border-2 border-ink bg-white p-5 sm:p-7">
      <summary className="cursor-pointer font-semibold text-ink">Så räknade vi</summary>
      <div className="article mt-4 text-[0.95rem]">
        <h3>Laddningen</h3>
        <ul>
          <li>
            Energi till bilen: {mil(s.distanceMil)} × {s.kwhPerMil.toLocaleString("sv-SE")} kWh/mil = {kwh(r.energy.carKwh)}
          </li>
          <li>
            Energi från elnätet: {kwh(r.energy.carKwh)} ÷ (1 − {s.lossPct.toLocaleString("sv-SE")} %) = {kwh(r.energy.gridKwh)}
          </li>
          <li>
            Laddtid: {kwh(r.energy.gridKwh)} ÷ {s.powerKw.toLocaleString("sv-SE")} kW = {duration(r.energy.hours)}
          </li>
          <li>
            Laddfönster: {at(r.night.windowStart)} – {at(r.night.deadline)}
            {r.night.earliest > r.night.windowStart && `, tidigast ${clock(r.night.earliest)} eftersom natten redan har börjat`}
          </li>
        </ul>
        <h3>Priset per kWh</h3>
        <p>
          Spotpris + rörlig elnätsavgift {ore(s.gridOre)} + energiskatt {ore(s.taxOre)} + påslag {ore(s.markupOre)}, allt
          gånger 1,25 för moms. Utöver spotpriset blir det {ore(perKwhFees)}/kWh inklusive moms. Elnätsavgiften är ett
          fast värde per kWh – har ditt nätbolag olika pris på dag och natt ingår inte det.
        </p>
        {best && (
          <>
            <h3>Prisunderlag för laddningen</h3>
            <p>
              {s.resolution === 15 ? "Kvartspriser" : "Timpriser (snitt av kvartarna)"} för {s.area}
              {example ? " – påhittade exempelpriser." : " från elbörsen, via elprisetjustnu.se."} Spotpriset visas
              utan moms; totalen är med allt ovan och moms.
            </p>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Tid</th>
                    <th scope="col">kWh</th>
                    <th scope="col">Spot exkl. moms</th>
                    <th scope="col">Totalt inkl. moms</th>
                    <th scope="col">Kostnad</th>
                  </tr>
                </thead>
                <tbody>
                  {best.used.map((u) => (
                    <tr key={u.start}>
                      <td className="tabular-nums whitespace-nowrap">
                        {clock(u.from)}–{clock(u.to)}
                      </td>
                      <td className="tabular-nums">{u.kwh.toLocaleString("sv-SE", { maximumFractionDigits: 2 })}</td>
                      <td className="tabular-nums">{u.spotOre.toLocaleString("sv-SE", { maximumFractionDigits: 1 })} öre</td>
                      <td className="tabular-nums">{u.priceOre.toLocaleString("sv-SE", { maximumFractionDigits: 1 })} öre</td>
                      <td className="tabular-nums">{u.costKr.toLocaleString("sv-SE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kr</td>
                    </tr>
                  ))}
                  <tr>
                    <td>
                      <strong>Summa</strong>
                    </td>
                    <td className="tabular-nums">
                      <strong>{best.used.reduce((a, u) => a + u.kwh, 0).toLocaleString("sv-SE", { maximumFractionDigits: 1 })}</strong>
                    </td>
                    <td />
                    <td />
                    <td className="tabular-nums">
                      <strong>{best.costKr.toLocaleString("sv-SE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kr</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Varav spotpris inklusive moms: {kr(best.spotKr)}. Din budget: {kr(s.budgetKr)}.
            </p>
          </>
        )}
        <h3>Dina inställningar</h3>
        <p>{summary(s)}</p>
        <ul>
          <li>Förbrukning {s.kwhPerMil.toLocaleString("sv-SE")} kWh/mil{s.kwhPerMil === DEFAULTS.kwhPerMil ? " (uppskattning)" : ""}</li>
          <li>Laddförlust {s.lossPct.toLocaleString("sv-SE")} %{s.lossPct === DEFAULTS.lossPct ? " (uppskattning)" : ""}</li>
          <li>Laddeffekt {s.powerKw.toLocaleString("sv-SE")} kW{s.powerKw === DEFAULTS.powerKw ? " (uppskattning)" : ""}</li>
          <li>
            Laddning tidigast {s.from.replace(":", ".")}, klar senast {s.until.replace(":", ".")}
          </li>
          <li>{s.resolution === 15 ? "Kvartspris" : "Timpris"}</li>
          <li>
            Elnät {ore(s.gridOre)}, energiskatt {ore(s.taxOre)}, påslag {ore(s.markupOre)} per kWh exkl. moms
            {s.gridOre === DEFAULTS.gridOre || s.markupOre === DEFAULTS.markupOre ? " (förifyllda värden är uppskattningar)" : ""}
          </li>
        </ul>
        <p>Fasta avgifter (elnätets och elhandlarens månadsavgift) och eventuell effektavgift ligger utanför kalkylen.</p>
      </div>
    </details>
  );
}

function WatchForm({ settings: s }: { settings: Settings }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<{ s: "idle" | "sending" | "done" | "error"; msg?: string }>({ s: "idle" });

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="btn-leaf w-full sm:w-auto">
        Mejla mig när laddningen ryms inom min budget
      </button>
    );
  }
  if (state.s === "done") {
    return (
      <div className="rounded-3xl bg-mint p-6">
        <p className="font-semibold text-ink">Kolla din inkorg.</p>
        <p className="mt-2 text-ink/80">
          Vi har skickat ett mejl med en länk. Bevakningen startar först när du har klickat på den.
        </p>
      </div>
    );
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ s: "sending" });
    const website = (new FormData(e.currentTarget).get("website") as string) ?? "";
    try {
      const res = await fetch("/api/laddvakten/bevaka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, settings: s, website }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Det gick inte att starta bevakningen. Försök igen om en stund.");
      setState({ s: "done" });
    } catch (err) {
      setState({ s: "error", msg: (err as Error).message });
    }
  }

  return (
    <form onSubmit={submit} className="rounded-3xl border-2 border-ink bg-white p-5 sm:p-7 space-y-4">
      <p className="font-semibold text-ink">Bevaka kommande nätter</p>
      <p className="rounded-[2px] bg-mint px-3 py-2 font-mono text-sm text-ink">{summary(s)}</p>
      <p className="text-sm text-ink/70">
        Vi kollar varje eftermiddag när morgondagens priser har kommit och mejlar dig de nätter då hela laddningen ryms
        inom budgeten – högst ett mejl per natt. Du kan avsluta med en länk i varje mejl.
      </p>
      <div>
        <label htmlFor="lv-email" className="font-semibold text-ink">
          Din e-post
        </label>
        <input
          id="lv-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
        />
      </div>
      {/* Dolt för människor – fylls det i är det en bot. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button type="submit" disabled={state.s === "sending"} className="btn-volt w-full disabled:opacity-60">
        {state.s === "sending" ? "Skickar …" : "Starta bevakningen"}
      </button>
      {state.s === "error" && <p className="text-leaf">{state.msg}</p>}
      <p className="text-xs text-ink/60">
        Vi använder adressen bara för Laddvaktens mejl och sparar den tills du avslutar bevakningen. Läs mer i{" "}
        <a href="/integritet" className="underline">
          integritetspolicyn
        </a>
        .
      </p>
    </form>
  );
}
