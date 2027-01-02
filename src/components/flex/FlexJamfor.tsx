"use client";

import { useEffect, useMemo, useState } from "react";
import Logga from "@/components/Logga";
import Link from "next/link";
import FlexDetaljJamfor from "./FlexDetaljJamfor";
import {
  ELHANDEL,
  ELNATSBOLAG,
  ELOMRADEN,
  LEVERANTORER,
  MARKEN,
  RANGORDNING,
  STATUS_KLASS,
  STATUS_NAMN,
  STATUS_RANG,
  STODTJANSTER,
  TYP_NAMN,
  bytaElhandel,
  kompatibilitet,
  lank,
  lokalaFor,
  transparens,
  val,
  type Leverantor,
} from "@/lib/flex";

type Val = {
  batteri: boolean;
  elbil: boolean;
  varmepump: boolean;
  sysMarke: string;
  sysModell: string;
  batMarke: string;
  batModell: string;
  kwh: string;
  kw: string;
  omrade: string;
  elnat: string;
  elhandel: string;
  ingetByte: boolean;
  ersattning: string;
  stodtjanst: string;
};

const START: Val = {
  batteri: false,
  elbil: false,
  varmepump: false,
  sysMarke: "",
  sysModell: "",
  batMarke: "",
  batModell: "",
  kwh: "",
  kw: "",
  omrade: "",
  elnat: "",
  elhandel: "",
  ingetByte: false,
  ersattning: "",
  stodtjanst: "",
};

const SYS_MARKEN = MARKEN.filter((m) => m.modeller.some((x) => x.typ !== "batteri"));
const BAT_MARKEN = MARKEN.filter((m) => m.modeller.some((x) => x.typ === "batteri"));

const faltKlass = "w-full rounded-lg border-2 border-ink bg-white px-2 py-1.5 text-ink";
const etikett = "block text-sm font-semibold text-ink mb-1";

function Falt({ id, namn, children }: { id: string; namn: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={etikett}>
        {namn}
      </label>
      {children}
    </div>
  );
}

type Resultat = {
  l: Leverantor;
  komp: ReturnType<typeof kompatibilitet>;
  byte: ReturnType<typeof bytaElhandel>;
  stopp: string[];
  oklart: string[];
  lokala: ReturnType<typeof lokalaFor>;
};

function bedom(l: Leverantor, v: Val): Resultat {
  const stopp: string[] = [];
  const oklart: string[] = [];
  if (v.batteri && l.enheter.batteri !== "ja") stopp.push("Tar inte emot hembatterier.");
  if (v.elbil && l.enheter.elbil !== "ja") stopp.push("Styr inte elbil eller laddbox.");
  if (v.varmepump && l.enheter.varmepump !== "ja")
    stopp.push(l.enheter.varmepump === "planerat" ? "Värmepump är bara planerat." : "Styr inte värmepumpar.");

  const komp = kompatibilitet(
    l.slug,
    v.sysMarke ? { marke: v.sysMarke, modell: v.sysModell || undefined } : undefined,
    v.batMarke ? { marke: v.batMarke, modell: v.batModell || undefined } : undefined
  );
  if (komp?.status === "ej") stopp.push("Ditt system finns inte med bland de kompatibla.");
  if (komp?.status === "ej-verifierad") oklart.push("Kompatibiliteten har vi inte kunnat verifiera.");

  if (v.omrade) {
    if (!l.elomraden) oklart.push(`Om tjänsten finns i ${v.omrade} är inte offentliggjort.`);
    else if (!l.elomraden.includes(v.omrade)) stopp.push(`Finns inte i ${v.omrade}.`);
  }

  const byte = bytaElhandel(l, v.elhandel || undefined, v.omrade || undefined);
  if (v.ingetByte && byte.svar === "ja") stopp.push("Kräver att du byter elhandelsbolag.");
  if (v.ingetByte && byte.svar === "oklart") oklart.push("Om du måste byta elhandelsbolag går inte att avgöra utan fler uppgifter.");

  if (v.ersattning && l.ersattning.modell !== v.ersattning)
    stopp.push(v.ersattning === "fast" ? "Ersättningen är inte fast." : "Ersättningen är fast, inte rörlig.");

  if (v.stodtjanst) {
    if (!l.stodtjanster) oklart.push(`Om ${v.stodtjanst} ingår är inte offentliggjort.`);
    else if (!l.stodtjanster.includes(v.stodtjanst)) stopp.push(`Säljer inte ${v.stodtjanst}.`);
  }

  return { l, komp, byte, stopp, oklart, lokala: lokalaFor(l, v.elnat || undefined) };
}

function sortera(a: Resultat, b: Resultat) {
  if (!a.stopp.length !== !b.stopp.length) return a.stopp.length ? 1 : -1;
  const ka = a.komp ? STATUS_RANG[a.komp.status] : 0;
  const kb = b.komp ? STATUS_RANG[b.komp.status] : 0;
  if (ka !== kb) return kb - ka;
  const ba = a.byte.svar === "nej" ? 1 : 0;
  const bb = b.byte.svar === "nej" ? 1 : 0;
  if (ba !== bb) return bb - ba;
  const ta = transparens(a.l);
  const tb = transparens(b.l);
  if (ta !== tb) return tb - ta;
  return a.l.namn.localeCompare(b.l.namn, "sv");
}

function Kort({ r, v, vald, valbar, onVal }: { r: Resultat; v: Val; vald: boolean; valbar: boolean; onVal: () => void }) {
  const { l, komp, byte, stopp, oklart, lokala } = r;
  const extern = lank(l);
  const kw = Number(v.kw.replace(",", "."));
  return (
    <article className={`rounded-3xl border-2 border-ink bg-white p-5 flex flex-col ${stopp.length ? "opacity-70" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="mb-3 flex h-9 items-center">
            <Logga namn={l.slug} hojd={24} />
          </div>
          <p className="eyebrow !mb-1">{TYP_NAMN[l.typ] ?? l.typ}</p>
          <h3 className="text-xl font-extrabold text-ink">{l.namn}</h3>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold text-ink shrink-0 cursor-pointer">
          <input type="checkbox" checked={vald} disabled={!vald && !valbar} onChange={onVal} className="h-4 w-4 accent-leaf" />
          Jämför
        </label>
      </div>
      <p className="mt-2 text-ink/75">{l.kortText}</p>

      {komp && (
        <p className="mt-3">
          <span className={`inline-block rounded-lg px-2 py-1 text-sm font-semibold ${STATUS_KLASS[komp.status]}`}>{STATUS_NAMN[komp.status]}</span>
          {komp.text && <span className="block mt-1 text-sm text-ink/70">{komp.text}</span>}
        </p>
      )}

      <dl className="mt-3 grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
        <dt className="font-semibold text-ink/70">Ersättning</dt>
        <dd className="text-ink/85">{l.ersattning.modell === "fast" ? "Fast per kW och månad" : "Rörlig, följer marknaden"}</dd>
        <dt className="font-semibold text-ink/70">Månadsavgift</dt>
        <dd className="text-ink/85">{val(l.avgifter.manad)}</dd>
        <dt className="font-semibold text-ink/70">Provision</dt>
        <dd className="text-ink/85">{val(l.avgifter.provision)}</dd>
        <dt className="font-semibold text-ink/70">Bindningstid</dt>
        <dd className="text-ink/85">{val(l.bindningstid)}</dd>
        <dt className="font-semibold text-ink/70">Elhandel</dt>
        <dd className="text-ink/85">
          {byte.svar === "nej" ? "Du behöver inte byta. " : byte.svar === "ja" ? "Byte krävs. " : ""}
          {byte.text}
        </dd>
      </dl>

      {l.fastNiva && kw > 0 && (
        <p className="mt-3 rounded-xl bg-butter px-3 py-2 text-sm text-ink">
          Med Flowers nivå i {l.fastNiva.period}, {l.fastNiva.krPerKw} kr per kW, blir {kw.toLocaleString("sv-SE")} kW{" "}
          <strong>{Math.round(l.fastNiva.krPerKw * kw).toLocaleString("sv-SE")} kr</strong> för den månaden. Nivån ändras varje månad,
          och effekten är det lägsta av batteriets och växelriktarens.
        </p>
      )}

      {lokala.length > 0 && (
        <p className="mt-3 text-sm text-ink/80">
          <strong>Lokal flex där du bor:</strong> {lokala.map((m) => m.namn).join(", ")}.
        </p>
      )}

      {(stopp.length > 0 || oklart.length > 0) && (
        <ul className="mt-3 space-y-1 text-sm">
          {stopp.map((s) => (
            <li key={s} className="text-leaf-dark font-semibold">
              Passar inte: {s}
            </li>
          ))}
          {oklart.map((s) => (
            <li key={s} className="text-ink/70">
              Oklart: {s}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
        <Link href={`/flexmarknaden/aggregatorer/${l.slug}`} className="text-leaf underline underline-offset-[3px]">
          Hela profilen
        </Link>
        <a
          href={extern.url}
          target="_blank"
          rel={extern.annons ? "sponsored noopener" : "noopener"}
          className="text-ink underline decoration-leaf/40 underline-offset-[3px]"
        >
          Till {l.namn}{extern.annons ? ` (${extern.markning})` : ""}
        </a>
      </div>
    </article>
  );
}

export default function FlexJamfor({ forval = [] }: { forval?: string[] }) {
  const [v, setV] = useState<Val>(START);
  const [jamfor, setJamfor] = useState<string[]>(forval);

  // Länkar som /flexmarknaden/jamfor?val=checkwatt,flower öppnar jämförelsen direkt.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("val");
    if (q) setJamfor(q.split(",").filter((s) => LEVERANTORER.some((l) => l.slug === s)).slice(0, 4));
  }, []);

  const satt = <K extends keyof Val>(k: K, x: Val[K]) => setV((o) => ({ ...o, [k]: x }));

  const sysModeller = MARKEN.find((m) => m.slug === v.sysMarke)?.modeller.filter((x) => x.typ !== "batteri") ?? [];
  const batModeller = MARKEN.find((m) => m.slug === v.batMarke)?.modeller.filter((x) => x.typ === "batteri") ?? [];

  const resultat = useMemo(() => LEVERANTORER.map((l) => bedom(l, v)).sort(sortera), [v]);
  const passar = resultat.filter((r) => !r.stopp.length).length;
  const valda = jamfor.map((s) => LEVERANTORER.find((l) => l.slug === s)!).filter(Boolean);

  const vaxla = (slug: string) =>
    setJamfor((j) => {
      const ny = j.includes(slug) ? j.filter((s) => s !== slug) : j.length < 4 ? [...j, slug] : j;
      const url = ny.length ? `?val=${ny.join(",")}` : window.location.pathname;
      window.history.replaceState(null, "", url);
      return ny;
    });

  const antalVal = Object.entries(v).filter(([k, x]) => x !== START[k as keyof Val]).length;

  return (
    <div>
      <form className="rounded-3xl border-2 border-ink bg-sand p-5 sm:p-6" onSubmit={(e) => e.preventDefault()} aria-label="Filtrera leverantörer">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-extrabold text-ink">Ditt hem</h2>
          <p className="text-sm text-ink/70">Fyll i det du vet. Allt är frivilligt.</p>
        </div>

        <fieldset className="mt-4">
          <legend className={etikett}>Vad vill du ansluta?</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {(
              [
                ["batteri", "Hembatteri"],
                ["elbil", "Elbil eller laddbox"],
                ["varmepump", "Värmepump"],
              ] as const
            ).map(([k, namn]) => (
              <label key={k} className="flex items-center gap-2 font-medium text-ink cursor-pointer">
                <input type="checkbox" checked={v[k]} onChange={(e) => satt(k, e.target.checked)} className="h-4 w-4 accent-leaf" />
                {namn}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Falt id="sysMarke" namn="Växelriktare eller system">
            <select
              id="sysMarke"
              value={v.sysMarke}
              onChange={(e) => setV((o) => ({ ...o, sysMarke: e.target.value, sysModell: "" }))}
              className={faltKlass}
            >
              <option value="">Vet inte / inget</option>
              {SYS_MARKEN.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.namn}
                </option>
              ))}
            </select>
          </Falt>
          <Falt id="sysModell" namn="Modell">
            <select id="sysModell" value={v.sysModell} onChange={(e) => satt("sysModell", e.target.value)} className={faltKlass} disabled={!sysModeller.length}>
              <option value="">Vet inte</option>
              {sysModeller.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.namn}
                </option>
              ))}
            </select>
          </Falt>
          <Falt id="batMarke" namn="Batterifabrikat">
            <select
              id="batMarke"
              value={v.batMarke}
              onChange={(e) => setV((o) => ({ ...o, batMarke: e.target.value, batModell: "" }))}
              className={faltKlass}
            >
              <option value="">Samma som systemet / vet inte</option>
              {BAT_MARKEN.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.namn}
                </option>
              ))}
            </select>
          </Falt>
          <Falt id="batModell" namn="Batterimodell">
            <select id="batModell" value={v.batModell} onChange={(e) => satt("batModell", e.target.value)} className={faltKlass} disabled={!batModeller.length}>
              <option value="">Vet inte</option>
              {batModeller.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.namn}
                </option>
              ))}
            </select>
          </Falt>
          <Falt id="kwh" namn="Kapacitet (kWh)">
            <input id="kwh" inputMode="decimal" value={v.kwh} onChange={(e) => satt("kwh", e.target.value)} placeholder="t.ex. 10" className={faltKlass} />
          </Falt>
          <Falt id="kw" namn="Effekt (kW)">
            <input id="kw" inputMode="decimal" value={v.kw} onChange={(e) => satt("kw", e.target.value)} placeholder="t.ex. 5" className={faltKlass} />
          </Falt>
          <Falt id="omrade" namn="Elområde">
            <select id="omrade" value={v.omrade} onChange={(e) => satt("omrade", e.target.value)} className={faltKlass}>
              <option value="">Vet inte</option>
              {ELOMRADEN.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Falt>
          <Falt id="elnat" namn="Elnätsbolag">
            <select id="elnat" value={v.elnat} onChange={(e) => satt("elnat", e.target.value)} className={faltKlass}>
              <option value="">Annat / vet inte</option>
              {ELNATSBOLAG.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </Falt>
          <Falt id="elhandel" namn="Elhandelsbolag i dag">
            <select id="elhandel" value={v.elhandel} onChange={(e) => satt("elhandel", e.target.value)} className={faltKlass}>
              <option value="">Vet inte / annat</option>
              {ELHANDEL.map((b) => (
                <option key={b.namn}>{b.namn}</option>
              ))}
            </select>
          </Falt>
          <Falt id="ersattning" namn="Ersättning">
            <select id="ersattning" value={v.ersattning} onChange={(e) => satt("ersattning", e.target.value)} className={faltKlass}>
              <option value="">Spelar ingen roll</option>
              <option value="fast">Fast per kW</option>
              <option value="rorlig">Rörlig</option>
            </select>
          </Falt>
          <Falt id="stodtjanst" namn="Typ av stödtjänst">
            <select id="stodtjanst" value={v.stodtjanst} onChange={(e) => satt("stodtjanst", e.target.value)} className={faltKlass}>
              <option value="">Spelar ingen roll</option>
              {STODTJANSTER.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Falt>
          <div className="flex items-end">
            <label className="flex items-center gap-2 font-medium text-ink cursor-pointer pb-1.5">
              <input type="checkbox" checked={v.ingetByte} onChange={(e) => satt("ingetByte", e.target.checked)} className="h-4 w-4 accent-leaf" />
              Jag vill inte byta elhandel
            </label>
          </div>
        </div>
        {antalVal > 0 && (
          <button type="button" onClick={() => setV(START)} className="mt-4 text-sm font-semibold text-leaf underline underline-offset-[3px]">
            Rensa alla val
          </button>
        )}
      </form>

      <p className="mt-6 text-ink/70" aria-live="polite">
        {antalVal === 0
          ? `Alla ${LEVERANTORER.length} leverantörer visas. Fyll i dina uppgifter för att se vilka som passar.`
          : `${passar} av ${LEVERANTORER.length} passar dina val. De som inte passar visas längst ner med skälet.`}
      </p>

      {valda.length > 0 && (
        <div className="mt-4 rounded-2xl bg-butter px-4 py-3 text-sm text-ink flex flex-wrap items-center gap-x-4 gap-y-2">
          <span>
            Valda för jämförelse: <strong>{valda.map((l) => l.namn).join(", ")}</strong> ({valda.length} av högst 4)
          </span>
          {valda.length >= 2 && (
            <a href="#detaljjamforelse" className="font-semibold underline underline-offset-[3px]">
              Visa jämförelsen
            </a>
          )}
          {valda.length < 2 && <span className="text-ink/70">Välj minst två.</span>}
        </div>
      )}

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {resultat.map((r) => (
          <Kort key={r.l.slug} r={r} v={v} vald={jamfor.includes(r.l.slug)} valbar={jamfor.length < 4} onVal={() => vaxla(r.l.slug)} />
        ))}
      </div>

      {valda.length >= 2 && (
        <section id="detaljjamforelse" className="mt-12 scroll-mt-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">Detaljerad jämförelse</h2>
          <p className="mb-4 text-sm text-ink/70">
            Dela jämförelsen med länken{" "}
            <Link href={`/flexmarknaden/jamfor?val=${jamfor.join(",")}`} className="underline underline-offset-[3px]">
              /flexmarknaden/jamfor?val={jamfor.join(",")}
            </Link>
            .
          </p>
          <FlexDetaljJamfor valda={valda} />
        </section>
      )}

      <details className="mt-10 rounded-2xl border-2 border-ink bg-white px-5 py-4">
        <summary className="font-semibold text-ink cursor-pointer">Så sorteras listan</summary>
        <ol className="mt-3 list-decimal pl-5 space-y-1 text-ink/80">
          {RANGORDNING.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-ink/70">
          Ingen leverantör kan betala för att synas eller hamna högre. Smartstyra har en inbjudningslänk till Tibber i andra
          guider, men den används inte här. Skulle en länk i jämförelsen ge oss ersättning märks den med &quot;Annonslänk&quot;,
          och den påverkar inte ordningen.
        </p>
      </details>
    </div>
  );
}
