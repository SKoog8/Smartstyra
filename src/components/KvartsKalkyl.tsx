"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  PROFILES,
  compare,
  daysOfMonth,
  fetchDays,
  parseUsage,
  type AreaId,
  type Flex,
  type PriceMonth,
  type ProfileId,
  type Result,
} from "@/lib/kvartskalkyl";

const AREAS: { id: AreaId; city: string }[] = [
  { id: "SE1", city: "Luleå" },
  { id: "SE2", city: "Sundsvall" },
  { id: "SE3", city: "Stockholm" },
  { id: "SE4", city: "Malmö" },
];

const kr = (n: number) => `${Math.round(n).toLocaleString("sv-SE")} kr`;
const ore = (n: number) => `${Math.round(n).toLocaleString("sv-SE")} öre`;
const pad = (h: number) => String(h).padStart(2, "0");

/** De tolv senaste hela månaderna, nyast först. */
function lastMonths(): { id: string; label: string }[] {
  const now = new Date();
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1 - i, 1));
    const id = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
    return { id, label: d.toLocaleDateString("sv-SE", { month: "long", year: "numeric", timeZone: "UTC" }) };
  });
}

function Slider(props: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  hint?: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="flex items-baseline justify-between font-semibold text-ink">
        {props.label}
        <span className="tabular-nums">
          {props.value.toLocaleString("sv-SE")} {props.unit}
        </span>
      </label>
      {props.hint && <p className="text-sm text-ink/60">{props.hint}</p>}
      <input
        id={props.id}
        type="range"
        min={props.min}
        max={props.max}
        step={props.step}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="mt-2 w-full accent-leaf"
      />
    </div>
  );
}

function Seg<T extends string>({ value, options, onChange, label }: { value: T; options: [T, string][]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={`rounded-[2px] border-2 border-ink px-3 py-1.5 text-sm font-semibold ${value === v ? "bg-ink text-white" : "bg-white text-ink hover:bg-mint"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function KvartsKalkyl() {
  const months = useMemo(lastMonths, []);
  const [mode, setMode] = useState<"manad" | "fil">("manad");
  const [area, setArea] = useState<AreaId>("SE3");
  const [month, setMonth] = useState(months[0].id);
  const [monthKwh, setMonthKwh] = useState(2000);
  const [paid, setPaid] = useState<number | "">("");
  const [profile, setProfile] = useState<ProfileId>("elvarme");
  const [flex, setFlex] = useState<Flex>({ evKwh: 0, evPower: 7, evNow: "kvall", waterKwh: 0 });
  const [usage, setUsage] = useState<Map<string, number[]> | null>(null);
  const [fileError, setFileError] = useState("");
  const [fileName, setFileName] = useState("");
  const [prices, setPrices] = useState<PriceMonth | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // Vilka dagar vi behöver priser för.
  const dates = useMemo(() => {
    if (mode === "fil" && usage) return [...usage.keys()].sort().slice(-62);
    return daysOfMonth(month);
  }, [mode, usage, month]);

  useEffect(() => {
    if (mode === "fil" && !usage) return;
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetchDays(area, dates)
      .then((p) => {
        if (cancelled) return;
        if (p.hours.length === 0) setError(true);
        setPrices(p);
      })
      .catch(() => !cancelled && setError(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [area, dates, mode, usage]);

  const result: Result | null = useMemo(() => {
    if (!prices || prices.hours.length === 0) return null;
    if (mode === "fil") {
      if (!usage) return null;
      const exact = prices.dates.map((d) => usage.get(d) ?? Array(24).fill(0));
      return compare(prices, { exact }, flex);
    }
    return compare(prices, { profile, monthKwh }, flex);
  }, [prices, mode, usage, profile, monthKwh, flex]);

  const onFile = async (f: File | undefined) => {
    setFileError("");
    if (!f) return;
    setFileName(f.name);
    const parsed = parseUsage(await f.text());
    if (parsed.size === 0) {
      setUsage(null);
      setFileError("Vi hittade ingen förbrukning per timme i filen. Den behöver ha datum (ÅÅÅÅ-MM-DD), tid och kWh på varje rad.");
      return;
    }
    setUsage(parsed);
  };

  const diff = result ? result.costMonthly - result.costQuarter : 0;
  const diffSmart = result ? result.costMonthly - result.costSmart : 0;
  const paidMarkup = result && paid !== "" ? Number(paid) - result.monthAvg * 1.25 : null;
  const usageDays = usage ? [...usage.keys()].sort() : [];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] items-start">
      <div className="space-y-7 rounded-3xl border-2 border-ink bg-white p-6 sm:p-7">
        <div>
          <p className="font-semibold text-ink">Hur vill du räkna?</p>
          <div className="mt-2">
            <Seg
              label="Hur vill du räkna?"
              value={mode}
              onChange={setMode}
              options={[
                ["manad", "Ange förbrukning för en månad"],
                ["fil", "Ladda upp timförbrukning"],
              ]}
            />
          </div>
        </div>

        <div>
          <p className="font-semibold text-ink">Elområde</p>
          <div className="mt-2">
            <Seg label="Elområde" value={area} onChange={setArea} options={AREAS.map((a) => [a.id, `${a.id} ${a.city}`])} />
          </div>
        </div>

        {mode === "manad" ? (
          <>
            <div>
              <label htmlFor="manad" className="font-semibold text-ink">
                Månad
              </label>
              <select
                id="manad"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="mt-2 w-full rounded-[2px] border-2 border-ink bg-white px-3 py-2.5 capitalize text-ink"
              >
                {months.map((m) => (
                  <option key={m.id} value={m.id} className="capitalize">
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
            <Slider
              id="kwh"
              label="Förbrukning den månaden"
              hint="Står på elräkningen eller i elhandlarens app."
              value={monthKwh}
              min={200}
              max={6000}
              step={50}
              unit="kWh"
              onChange={setMonthKwh}
            />
            <div>
              <p className="font-semibold text-ink">Hur ser din vardag ut?</p>
              <div className="mt-2">
                <Seg
                  label="Profil"
                  value={profile}
                  onChange={setProfile}
                  options={(Object.keys(PROFILES) as ProfileId[]).map((k) => [k, PROFILES[k].label])}
                />
              </div>
              <p className="mt-1 text-sm text-ink/60">{PROFILES[profile].hint} En uppskattning – ladda upp din förbrukning för ett exakt svar.</p>
            </div>
          </>
        ) : (
          <div>
            <label htmlFor="fil" className="font-semibold text-ink">
              Fil med din timförbrukning
            </label>
            <p className="text-sm text-ink/60">
              Ladda ner förbrukning per timme som CSV eller Excel-sparad CSV från nätbolagets Mina sidor. Filen läses bara i
              din webbläsare och skickas ingenstans. Vi räknar på de senaste 62 dagarna i filen.
            </p>
            <label className="mt-3 inline-flex cursor-pointer items-center gap-3">
              <span className="rounded-[2px] border-2 border-ink bg-white px-3 py-1.5 text-sm font-semibold hover:bg-mint">Välj fil</span>
              <span className="text-sm text-ink/70">{fileName || "Ingen fil vald"}</span>
              <input
                id="fil"
                type="file"
                accept=".csv,.txt,text/csv,text/plain"
                onChange={(e) => onFile(e.target.files?.[0])}
                className="sr-only"
              />
            </label>
            {fileError && <p className="mt-2 text-sm text-leaf-dark">{fileError}</p>}
            {usage && (
              <p className="mt-2 text-sm text-ink/70">
                Inläst: {usageDays.length} dagar, {usageDays[0]} – {usageDays[usageDays.length - 1]}.
              </p>
            )}
          </div>
        )}

        <div className="border-t-2 border-ink/10 pt-6 space-y-5">
          <p className="font-semibold text-ink">Det här kan du flytta i tid</p>
          <Slider
            id="ev"
            label="Elbilsladdning per dygn"
            hint="En elbil som körs 4 mil om dagen laddar ungefär 8 kWh."
            value={flex.evKwh}
            min={0}
            max={30}
            step={1}
            unit="kWh"
            onChange={(v) => setFlex({ ...flex, evKwh: v })}
          />
          {flex.evKwh > 0 && mode === "manad" && (
            <div>
              <p className="text-sm font-semibold text-ink">När laddar du i dag?</p>
              <div className="mt-2">
                <Seg
                  label="När laddar du i dag?"
                  value={flex.evNow}
                  onChange={(v) => setFlex({ ...flex, evNow: v })}
                  options={[
                    ["kvall", "När jag kommer hem"],
                    ["natt", "På natten"],
                  ]}
                />
              </div>
            </div>
          )}
          <Slider
            id="vatten"
            label="Varmvattenberedare per dygn"
            hint="En familj använder ofta 6–10 kWh om dagen till varmvatten."
            value={flex.waterKwh}
            min={0}
            max={15}
            step={1}
            unit="kWh"
            onChange={(v) => setFlex({ ...flex, waterKwh: v })}
          />
        </div>

        {mode === "manad" && (
          <div className="border-t-2 border-ink/10 pt-6">
            <label htmlFor="pris" className="font-semibold text-ink">
              Elpriset du betalade, öre/kWh (valfritt)
            </label>
            <p className="text-sm text-ink/60">
              Elhandelns pris inklusive moms, utan elnät och energiskatt. Står på elhandelsfakturan.
            </p>
            <input
              id="pris"
              type="number"
              inputMode="decimal"
              min={0}
              value={paid}
              onChange={(e) => setPaid(e.target.value === "" ? "" : Number(e.target.value))}
              className="mt-2 w-40 rounded-[2px] border-2 border-ink px-3 py-2 tabular-nums"
              placeholder="t.ex. 145"
            />
          </div>
        )}
      </div>

      <section aria-live="polite" className="lg:sticky lg:top-6 space-y-4">
        {loading && <p className="rounded-3xl border-2 border-ink bg-white p-6 text-ink/70">Hämtar elpriserna för perioden …</p>}
        {error && !loading && (
          <p className="rounded-3xl border-2 border-ink bg-clay p-6 text-ink">Priserna gick inte att hämta just nu. Försök igen om en stund.</p>
        )}
        {mode === "fil" && !usage && (
          <p className="rounded-3xl border-2 border-ink bg-white p-6 text-ink/70">Ladda upp en fil för att se resultatet.</p>
        )}
        {result && !loading && (
          <>
            <div className="rounded-3xl bg-forest p-6 sm:p-8 text-white">
              <p className="eyebrow !text-volt">Resultat</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight">
                {diff > 20
                  ? "Kvartspris hade lönat sig för dig"
                  : diffSmart > 20
                    ? "Kvartspris lönar sig – om du styr förbrukningen"
                    : diffSmart > -20
                      ? "Ungefär samma kostnad"
                      : "Månadspris hade varit billigare"}
              </h2>
              <p className="mt-3 text-white/75">
                {result.days} dagar, {Math.round(result.totalKwh).toLocaleString("sv-SE")} kWh. Bara elpriset från
                elbörsen, inklusive moms.
              </p>
              <ul className="mt-6 space-y-2 tabular-nums">
                <li className="flex justify-between gap-4 border-b border-white/15 pb-2">
                  <span>Rörligt månadspris</span>
                  <span className="font-semibold whitespace-nowrap">{kr(result.costMonthly)}</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-white/15 pb-2">
                  <span>Kvartspris, som du använder el i dag</span>
                  <span className="font-semibold whitespace-nowrap">{kr(result.costQuarter)}</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Kvartspris, med elbil och varmvatten på billigaste timmarna</span>
                  <span className="font-semibold whitespace-nowrap text-volt">{kr(result.costSmart)}</span>
                </li>
              </ul>
              <p className="mt-5 text-lg">
                {diffSmart > 0 ? (
                  <>
                    Med smart styrning sparar du ungefär <strong className="text-volt">{kr(diffSmart)}</strong> den här
                    perioden jämfört med månadspris
                    {result.days >= 28 && <> – runt {kr(diffSmart * (365 / result.days))} om året om alla månader är lika</>}.
                  </>
                ) : (
                  <>Kvartspris hade blivit ungefär {kr(-diffSmart)} dyrare den här perioden.</>
                )}
              </p>
            </div>

            <div className="rounded-3xl border-2 border-ink bg-white p-6 space-y-3 text-ink/80">
              <p>
                <strong className="text-ink">Ditt snittpris med kvartspris:</strong> {ore(result.avgQuarter * 1.25)}/kWh,
                jämfört med månadens snitt på {ore(result.monthAvg * 1.25)}/kWh (inkl. moms).{" "}
                {result.avgQuarter > result.monthAvg
                  ? "Du använder mer el än genomsnittet under dyra timmar."
                  : "Du använder mer el än genomsnittet under billiga timmar."}
              </p>
              <p>
                <strong className="text-ink">Billigast i snitt:</strong> kl. {pad(result.cheapHour)}–{pad((result.cheapHour + 1) % 24)}.{" "}
                <strong className="text-ink">Dyrast:</strong> kl. {pad(result.dearHour)}–{pad((result.dearHour + 1) % 24)}.
              </p>
              {paidMarkup !== null && paidMarkup < 0 && (
                <p>
                  <strong className="text-ink">Ditt pris:</strong> du betalade {ore(Number(paid))}/kWh, vilket är{" "}
                  {ore(-paidMarkup)} mindre än månadens spotpris. Då har du troligen fast pris som tecknades när elen var
                  billigare. Jämför med vad ett nytt fast pris kostar innan du byter.
                </p>
              )}
              {paidMarkup !== null && paidMarkup >= 0 && (
                <p>
                  <strong className="text-ink">Ditt påslag:</strong> du betalade {ore(Number(paid))}/kWh, vilket är{" "}
                  {ore(paidMarkup)} mer än månadens spotpris. Det
                  är elhandlarens påslag och avgifter – de har du oavsett avtal, men de skiljer sig mellan elbolagen.{" "}
                  <Link href="/elavtal">Jämför elbolagen med kvartspris</Link>.
                </p>
              )}
              <p className="text-sm text-ink/60">
                Påslag, månadsavgift, elnät och energiskatt ingår inte, eftersom de är desamma oavsett om du har
                månadspris eller kvartspris. Elhandlarens rörliga månadspris viktas ofta efter hur alla kunder använder el,
                vilket brukar ge ett något högre pris än det enkla månadssnittet vi räknar med – kvartspris blir alltså
                snarare lite bättre än vad som visas här.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
