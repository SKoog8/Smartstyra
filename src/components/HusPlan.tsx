"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import NewsletterForm from "./NewsletterForm";
import {
  AGES,
  AREA_OPTIONS,
  CONTRACTS,
  EMPTY,
  EXTRAS,
  HEATING,
  LIMITS,
  SYSTEMS,
  buildPlan,
  defaultUsage,
  fromQuery,
  toQuery,
  type Answers,
  type Estimate,
  type Step,
} from "@/lib/husplan";

function Choice({
  label,
  selected,
  onClick,
  multi,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
  multi?: boolean;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={onClick}
      className={`rounded-2xl px-4 py-3 text-left font-semibold transition-colors ${
        selected ? "bg-forest text-white" : "bg-white text-ink hover:bg-mint"
      }`}
    >
      {multi && <span aria-hidden="true" className="mr-2">{selected ? "✓" : "+"}</span>}
      {label}
    </button>
  );
}

function Question({ n, title, hint, children, multi }: { n: number; title: string; hint?: string; children: React.ReactNode; multi?: boolean }) {
  return (
    <fieldset className="border-t border-sand-dark pt-6">
      <legend className="text-lg font-extrabold text-ink">
        <span className="text-leaf">{n}.</span> {title}
      </legend>
      {hint && <p className="mt-1 text-sm text-ink/60">{hint}</p>}
      <div role={multi ? "group" : "radiogroup"} aria-label={title} className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </fieldset>
  );
}

const THEME_STYLE: Record<string, string> = {
  Mät: "bg-sky",
  "Använd mindre": "bg-butter",
  "Flytta i tid": "bg-mint",
  "Styr automatiskt": "bg-clay",
};

const kr = (n: number) => `${n.toLocaleString("sv-SE")} kr`;
const range = (e: Estimate) =>
  e.low === e.high ? `omkring ${kr(e.high)} per år` : `${e.low.toLocaleString("sv-SE")}–${kr(e.high)} per år`;

function Slider({
  id,
  label,
  hint,
  shown,
  onChange,
  ...input
}: {
  id: string;
  label: string;
  hint?: string;
  shown: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-ink">
          {label}
        </label>
        <span className="whitespace-nowrap font-semibold tabular-nums text-ink">{shown}</span>
      </div>
      {hint && <p className="mt-0.5 text-sm text-ink/60">{hint}</p>}
      <input id={id} type="range" {...input} onChange={(e) => onChange(Number(e.target.value))} className="mt-3 w-full accent-leaf" />
    </div>
  );
}

/** Återbetalningstid utifrån besökarens egen offert. Vi anger inga priser själva, eftersom de varierar så mycket. */
function Payback({ id, estimate }: { id: string; estimate: Estimate }) {
  const [offer, setOffer] = useState(0);
  const years = (saving: number) => Math.max(1, Math.round(offer / saving));
  const [fast, slow] = [years(estimate.high), years(estimate.low)];
  return (
    <div className="mt-4 border-t border-sand-dark pt-4">
      <Slider
        id={`offert-${id}`}
        label="Har du fått en offert?"
        hint="Dra till priset efter avdrag, så ser du ungefär när den är intjänad."
        value={offer}
        min={0}
        max={300000}
        step={5000}
        shown={offer ? kr(offer) : "–"}
        onChange={setOffer}
      />
      {offer > 0 && (
        <p className="mt-2 text-[0.95rem] text-ink/80" aria-live="polite">
          Intjänad på ungefär <strong>{fast === slow ? `${fast} år` : `${fast}–${slow} år`}</strong>, om elpriset är detsamma och utan
          ränta.
        </p>
      )}
    </div>
  );
}

function StepCard({ s, n }: { s: Step; n: number }) {
  return (
    <li className="rounded-3xl border-2 border-ink bg-white p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">{n}</span>
        <span className={`rounded-[2px] px-2.5 py-0.5 text-xs font-semibold text-ink ${THEME_STYLE[s.theme]}`}>{s.theme}</span>
      </div>
      <h4 className="mt-3 text-xl font-extrabold text-ink">{s.title}</h4>
      {s.estimate && (
        <div className="mt-3 rounded-[2px] bg-mint px-4 py-3">
          <p className="font-extrabold tabular-nums text-ink">Kan ge {range(s.estimate)}</p>
          <p className="mt-0.5 text-sm text-ink/70">{s.estimate.basis}</p>
        </div>
      )}
      <p className="mt-3 text-ink/75 leading-relaxed">{s.why}</p>
      <ul className="mt-3 space-y-1.5 text-[0.95rem] text-ink/80">
        {s.todo.map((x) => (
          <li key={x} className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" aria-hidden="true" />
            {x}
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-2">
        {s.links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex items-center gap-2 rounded-[2px] bg-sand px-3 py-1.5 text-sm font-semibold text-ink hover:bg-mint">
              <span className="text-xs font-medium text-ink/60">{l.kind}</span>
              {l.label} →
            </Link>
          </li>
        ))}
      </ul>
      {s.investment && s.estimate && <Payback id={s.id} estimate={s.estimate} />}
    </li>
  );
}

export default function HusPlan() {
  const [a, setA] = useState<Answers>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setA(fromQuery(window.location.search));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const q = toQuery(a);
    window.history.replaceState(null, "", q ? `?${q}` : window.location.pathname);
  }, [a, loaded]);

  const toggle = <K extends "extras" | "systems">(key: K, id: Answers[K][number]) =>
    setA((s) => {
      const list = s[key] as string[];
      return { ...s, [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] };
    });

  const ready = a.age !== "" && a.heating !== "" && a.contract !== "";
  const plan = useMemo(() => (ready ? buildPlan(a) : []), [a, ready]);

  const now = plan.filter((s) => !s.investment);
  const later = plan.filter((s) => s.investment);
  const usage = a.usage ?? defaultUsage(a);

  // Öppnar besökarens eget mejlprogram, så att vi aldrig tar emot adressen eller svaren.
  const mail = () => {
    const lines = [...now, ...later].map((s, i) => `${i + 1}. ${s.title}${s.estimate ? ` (kan ge ${range(s.estimate)})` : ""}`);
    const body = `Min elplan från Smartstyra:\n\n${lines.join("\n")}\n\nSe hela planen:\n${window.location.href}`;
    window.location.href = `mailto:?subject=${encodeURIComponent("Min elplan från Smartstyra")}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] items-start">
      <div className="space-y-8">
        <Question n={1} title="När är huset byggt?">
          {AGES.map((x) => (
            <Choice key={x.id} label={x.label} selected={a.age === x.id} onClick={() => setA({ ...a, age: x.id })} />
          ))}
        </Question>
        <Question n={2} title="Hur värms huset främst?">
          {HEATING.map((x) => (
            <Choice key={x.id} label={x.label} selected={a.heating === x.id} onClick={() => setA({ ...a, heating: x.id })} />
          ))}
        </Question>
        <Question n={3} title="Vad mer finns i huset?" hint="Välj allt som stämmer." multi>
          {EXTRAS.map((x) => (
            <Choice key={x.id} multi label={x.label} selected={a.extras.includes(x.id)} onClick={() => toggle("extras", x.id)} />
          ))}
        </Question>
        <Question n={4} title="Vilket elavtal har du?">
          {CONTRACTS.map((x) => (
            <Choice key={x.id} label={x.label} selected={a.contract === x.id} onClick={() => setA({ ...a, contract: x.id })} />
          ))}
        </Question>
        <Question n={5} title="Använder du redan något av det här?" hint="Hoppa över om inget stämmer." multi>
          {SYSTEMS.map((x) => (
            <Choice key={x.id} multi label={x.label} selected={a.systems.includes(x.id)} onClick={() => toggle("systems", x.id)} />
          ))}
        </Question>
        <fieldset className="space-y-6 border-t border-sand-dark pt-6">
          <legend className="text-lg font-extrabold text-ink">
            <span className="text-leaf">6.</span> Husets siffror
          </legend>
          <p className="text-sm text-ink/60">Valfritt, men kronorna i planen blir bara så bra som siffrorna här.</p>
          <Slider
            id="kwh"
            label="Elförbrukning per år"
            hint={a.usage === null ? "Ett genomsnitt för hus som ditt. Din egen siffra står på elräkningen." : "Står på elräkningen eller i elhandlarens app."}
            value={usage}
            min={LIMITS.usage[0]}
            max={LIMITS.usage[1]}
            step={100}
            shown={`${usage.toLocaleString("sv-SE")} kWh`}
            onChange={(v) => setA({ ...a, usage: v })}
          />
          <Slider
            id="pris"
            label="Totalt elpris"
            hint="Elpris, elnät, energiskatt och moms per kWh. Dela fakturornas summa med antalet kWh."
            value={a.price}
            min={LIMITS.price[0]}
            max={LIMITS.price[1]}
            step={0.1}
            shown={`${a.price.toLocaleString("sv-SE", { minimumFractionDigits: 2 })} kr/kWh`}
            onChange={(v) => setA({ ...a, price: v })}
          />
          <div>
            <p className="font-semibold text-ink">Elområde</p>
            <div role="radiogroup" aria-label="Elområde" className="mt-3 grid gap-2 sm:grid-cols-2">
              {AREA_OPTIONS.map((x) => (
                <Choice key={x.id} label={x.label} selected={a.area === x.id} onClick={() => setA({ ...a, area: x.id })} />
              ))}
            </div>
          </div>
        </fieldset>
      </div>

      {/* Planen kan bli längre än skärmen, så den ska inte vara sticky – då går det inte att nå slutet. */}
      <section aria-labelledby="planen">
        <div className="rounded-3xl bg-forest p-6 sm:p-8 text-white">
          <h2 id="planen" className="text-2xl font-extrabold">
            Din plan
          </h2>
          {!ready ? (
            <p className="mt-3 text-white/75">
              Svara på fråga 1, 2 och 4 så tar vi fram en plan för ditt hus – de viktigaste åtgärderna först.
            </p>
          ) : (
            <>
              <p className="mt-3 text-white/75">
                {plan.length} steg för ditt hus: först det du kan börja med nu
                {later.length > 0 && ", sedan större åtgärder att räkna på"}. Summorna är uppskattningar, och en del av dem överlappar –
                lägg därför inte ihop dem.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={mail} className="btn-volt py-2 text-[0.95rem]">
                  Mejla planen till dig själv
                </button>
                <button type="button" onClick={copy} className="rounded-[2px] border-2 border-white/60 px-4 py-2 text-[0.95rem] font-semibold hover:border-white">
                  {copied ? "Länken är kopierad" : "Kopiera länk"}
                </button>
              </div>
            </>
          )}
        </div>

        {ready && (
          <>
            <h3 className="mt-8 text-xl font-extrabold text-ink">Börja med det här</h3>
            <ol className="mt-4 space-y-4">
              {now.map((s, i) => (
                <StepCard key={s.id} s={s} n={i + 1} />
              ))}
            </ol>
            {later.length > 0 && (
              <>
                <h3 className="mt-10 text-xl font-extrabold text-ink">Större åtgärder att räkna på</h3>
                <ol className="mt-4 space-y-4">
                  {later.map((s, i) => (
                    <StepCard key={s.id} s={s} n={now.length + i + 1} />
                  ))}
                </ol>
              </>
            )}
            <div className="mt-10 rounded-3xl bg-butter p-6">
              <h3 className="text-xl font-extrabold text-ink">Nya guider i inkorgen</h3>
              <p className="mb-4 mt-2 text-ink/75">Ett kort mejl när vi publicerar något nytt som kan hjälpa dig vidare med planen.</p>
              <NewsletterForm />
            </div>
          </>
        )}
      </section>
    </div>
  );
}
