// Laddvaktens mejlbevakning: anmälan med bekräftelse, kontroll när priserna har kommit och avslut.
// All logik tar lagring, utskick och prishämtning som argument, så att flödet kan testas utan nätverk.

import { createHash, randomBytes } from "node:crypto";
import { findCheapest, sanitize, type Settings } from "./calc";
import { alertMail, kr, summary } from "./message";
import { loadPrices, type Fetcher, type PriceLoad } from "./prices";
import { sharePath } from "./share";
import type { Store } from "./store";
import type { Mail, Mailer } from "./mailer";

export interface Deps {
  store: Store;
  mailer: Mailer;
  fetcher: Fetcher;
  siteUrl: string;
  now: () => number;
}

export interface Watch {
  id: string;
  email: string;
  settings: Settings;
  status: "pending" | "active";
  createdAt: string;
  confirmedAt?: string;
}

export const MAX_PER_EMAIL = 5;
const PENDING_TTL = 7 * 24 * 3600; // obekräftade bevakningar försvinner efter en vecka
const SENT_TTL = 4 * 24 * 3600;

const key = {
  watch: (id: string) => `lv:watch:${id}`,
  email: (email: string) => `lv:email:${createHash("sha256").update(email).digest("hex").slice(0, 32)}`,
  active: "lv:active",
  sent: (id: string, night: string) => `lv:sent:${id}:${night}`,
};

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ID = /^[A-Za-z0-9_-]{20,40}$/;

const newId = () => randomBytes(18).toString("base64url");

export async function getWatch(store: Store, id: string): Promise<Watch | null> {
  if (!ID.test(id)) return null;
  const raw = await store.get(key.watch(id));
  return raw ? (JSON.parse(raw) as Watch) : null;
}

const links = (d: Deps, w: Watch) => ({
  confirm: `${d.siteUrl}/laddvakten/bekrafta?id=${w.id}`,
  stop: `${d.siteUrl}/laddvakten/avsluta?id=${w.id}`,
  oneClick: `${d.siteUrl}/api/laddvakten/avsluta?id=${w.id}`,
  calc: `${d.siteUrl}${sharePath(w.settings)}`,
});

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function html(paragraphs: string[], buttons: [string, string][], footer: [string, string][]): string {
  const p = paragraphs.map((t) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.5">${esc(t)}</p>`).join("");
  const b = buttons
    .map(
      ([label, href]) =>
        `<p style="margin:22px 0"><a href="${esc(href)}" style="display:inline-block;background:#ff5a1f;color:#16213a;font-weight:700;padding:12px 20px;text-decoration:none;border-radius:2px">${esc(label)}</a></p>`
    )
    .join("");
  const f = footer.map(([label, href]) => `<a href="${esc(href)}" style="color:#16213a">${esc(label)}</a>`).join(" · ");
  return `<div style="font-family:Arial,sans-serif;color:#16213a;max-width:560px">${p}${b}<p style="margin-top:28px;font-size:13px;color:#555">${f}</p></div>`;
}

export function confirmMail(d: Deps, w: Watch): Mail {
  const l = links(d, w);
  return {
    to: w.email,
    subject: "Bekräfta din bevakning i Laddvakten",
    text: [
      "Hej!",
      `Du (eller någon som angav din adress) vill få mejl från Laddvakten på Smartstyra när laddningen ryms inom budgeten: ${summary(w.settings)}.`,
      `Bekräfta bevakningen här: ${l.confirm}`,
      "Om du inte bekräftar startar ingen bevakning, och uppgifterna tas bort efter en vecka.",
    ].join("\n\n"),
    html: html(
      [
        "Hej!",
        `Du (eller någon som angav din adress) vill få mejl från Laddvakten på Smartstyra när laddningen ryms inom budgeten: ${summary(w.settings)}.`,
        "Om du inte bekräftar startar ingen bevakning, och uppgifterna tas bort efter en vecka.",
      ],
      [["Bekräfta bevakningen", l.confirm]],
      [["Smartstyra", d.siteUrl]]
    ),
  };
}

export type CreateResult = { ok: true; id: string } | { ok: false; status: number; error: string };

/** Sparar en obekräftad bevakning och skickar bekräftelsemejlet. */
export async function createWatch(d: Deps, emailInput: string, settingsInput: unknown): Promise<CreateResult> {
  const email = String(emailInput ?? "").trim().toLowerCase().slice(0, 200);
  if (!EMAIL.test(email)) return { ok: false, status: 400, error: "Ange en giltig e-postadress." };
  const settings = sanitize((settingsInput ?? {}) as Record<string, unknown>);

  const ids = await d.store.smembers(key.email(email));
  const existing = (await Promise.all(ids.map((id) => getWatch(d.store, id)))).filter((w): w is Watch => !!w);
  // Rensa id:n vars obekräftade bevakning har gått ut.
  for (const id of ids) if (!existing.some((w) => w.id === id)) await d.store.srem(key.email(email), id);
  if (existing.length >= MAX_PER_EMAIL) {
    return { ok: false, status: 429, error: `Du har redan ${MAX_PER_EMAIL} bevakningar. Avsluta någon av dem först.` };
  }

  const w: Watch = { id: newId(), email, settings, status: "pending", createdAt: new Date(d.now()).toISOString() };
  await d.store.set(key.watch(w.id), JSON.stringify(w), { ex: PENDING_TTL });
  await d.store.sadd(key.email(email), w.id);
  if (!(await d.mailer(confirmMail(d, w)))) {
    await d.store.del(key.watch(w.id));
    await d.store.srem(key.email(email), w.id);
    return { ok: false, status: 502, error: "Det gick inte att skicka bekräftelsemejlet. Försök igen om en stund." };
  }
  return { ok: true, id: w.id };
}

/** Aktiverar en bevakning. Svarar med bevakningen, eller null om länken är ogiltig eller gammal. */
export async function confirmWatch(d: Deps, id: string): Promise<Watch | null> {
  const w = await getWatch(d.store, id);
  if (!w) return null;
  if (w.status === "active") return w;
  const active: Watch = { ...w, status: "active", confirmedAt: new Date(d.now()).toISOString() };
  await d.store.set(key.watch(id), JSON.stringify(active));
  await d.store.sadd(key.active, id);
  return active;
}

/** Avslutar och raderar en bevakning. Svarar true även om den redan var borta. */
export async function stopWatch(d: Pick<Deps, "store">, id: string): Promise<boolean> {
  if (!ID.test(id)) return false;
  const w = await getWatch(d.store, id);
  await d.store.del(key.watch(id));
  await d.store.srem(key.active, id);
  if (w) await d.store.srem(key.email(w.email), id);
  return true;
}

export function alertFor(d: Deps, w: Watch, r: Extract<ReturnType<typeof findCheapest>, { status: "ok" }>): Mail {
  const l = links(d, w);
  const m = alertMail(r.best, r, w.settings);
  return {
    to: w.email,
    subject: m.subject,
    text: [
      m.intro,
      m.action,
      m.details,
      `Kostnad cirka ${kr(r.best.costKr)} med elnät, energiskatt och moms. Fasta avgifter och effektavgift ingår inte.`,
      `Visa beräkningen på Smartstyra: ${l.calc}`,
      `Avsluta bevakningen: ${l.stop}`,
    ].join("\n\n"),
    html: html(
      [m.intro, m.action, m.details, "Kostnaden är uppskattad med elnät, energiskatt och moms. Fasta avgifter och effektavgift ingår inte."],
      [["Visa beräkningen på Smartstyra", l.calc]],
      [["Avsluta bevakningen", l.stop], ["Ändra inställningar", l.calc]]
    ),
    headers: {
      "List-Unsubscribe": `<${l.oneClick}>`,
      "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
    },
  };
}

export interface CheckReport {
  watches: number;
  sent: number;
  alreadySent: number;
  overBudget: number;
  incomplete: number;
  failed: number;
}

/**
 * Går igenom alla aktiva bevakningar och mejlar dem vars laddning ryms i budgeten den kommande natten.
 * Körs flera gånger per eftermiddag. Varje bevakning får högst ett mejl per natt: en nyckel per bevakning och
 * natt sätts innan mejlet skickas och tas bort igen om utskicket misslyckas, så att nästa körning försöker igen.
 */
export async function runCheck(d: Deps): Promise<CheckReport> {
  const report: CheckReport = { watches: 0, sent: 0, alreadySent: 0, overBudget: 0, incomplete: 0, failed: 0 };
  const now = d.now();
  const priceCache = new Map<string, Promise<PriceLoad>>();

  for (const id of await d.store.smembers(key.active)) {
    const w = await getWatch(d.store, id);
    if (!w || w.status !== "active") {
      await d.store.srem(key.active, id);
      continue;
    }
    report.watches++;
    const night = findCheapest([], w.settings, now).night;
    const sentKey = key.sent(id, night.date);
    if (await d.store.get(sentKey)) {
      report.alreadySent++;
      continue;
    }
    const cacheKey = `${w.settings.area}:${night.priceDates.join(",")}`;
    if (!priceCache.has(cacheKey)) priceCache.set(cacheKey, loadPrices(w.settings.area, night.priceDates, d.fetcher));
    const load = await priceCache.get(cacheKey)!;
    const r = findCheapest(load.intervals, w.settings, now);

    if (r.status !== "ok") {
      // Ofullständiga priser: nästa körning försöker igen. För kort fönster eller fel upplösning: inget mejl.
      if (r.status === "partial" || r.status === "not_published") report.incomplete++;
      continue;
    }
    if (!r.withinBudget) {
      report.overBudget++;
      continue;
    }
    if (!(await d.store.set(sentKey, now.toString(), { nx: true, ex: SENT_TTL }))) {
      report.alreadySent++;
      continue;
    }
    if (await d.mailer(alertFor(d, w, r))) {
      report.sent++;
    } else {
      await d.store.del(sentKey);
      report.failed++;
    }
  }
  return report;
}
