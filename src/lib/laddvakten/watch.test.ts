import { beforeEach, describe, expect, it } from "vitest";
import { DEFAULTS, type Settings } from "./calc";
import type { Mail } from "./mailer";
import type { Fetcher } from "./prices";
import { memoryStore, type Store } from "./store";
import { fromLocal, local, MINUTE } from "./time";
import { confirmWatch, createWatch, getWatch, MAX_PER_EMAIL, runCheck, stopWatch, type Deps } from "./watch";

/** Elprisetjustnu-svar för ett dygn: kvartspriser i öre exkl. moms enligt `price(lokal timme)`. */
function apiDay(date: string, price: (hour: number) => number) {
  const out = [];
  const start = fromLocal(date, 0, 0);
  const end = fromLocal(date, 24, 0);
  for (let t = start; t < end; t += 15 * MINUTE) {
    out.push({
      SEK_per_kWh: price(local(t).hour) / 100,
      time_start: new Date(t).toISOString(),
      time_end: new Date(t + 15 * MINUTE).toISOString(),
    });
  }
  return out;
}

type Prices = Record<string, ((hour: number) => number) | 404 | 500>;

function fakeFetcher(prices: Prices): Fetcher {
  return async (url) => {
    const m = url.match(/(\d{4})\/(\d{2}-\d{2})_SE\d\.json$/)!;
    const p = prices[`${m[1]}-${m[2]}`] ?? 404;
    if (typeof p === "number") return { status: p, json: async () => ({}) };
    return { status: 200, json: async () => apiDay(`${m[1]}-${m[2]}`, p) };
  };
}

// Billigt mellan 00 och 06, annars dyrt. 4 h laddning à 0 öre spot = 71 öre × 1,25 × 20 kWh = 17,75 kr.
const cheapNight = (h: number) => (h < 6 ? 0 : 100);
const expensive = () => 100;

const NOW = fromLocal("2026-12-09", 13, 30);
const SETTINGS: Settings = { ...DEFAULTS, area: "SE3", distanceMil: 10, budgetKr: 20 };

let store: Store;
let sent: Mail[];
let clockMs: number;
let failSend: boolean;

function deps(prices: Prices): Deps {
  return {
    store,
    mailer: async (m) => {
      if (failSend) return false;
      sent.push(m);
      return true;
    },
    fetcher: fakeFetcher(prices),
    siteUrl: "https://smartstyra.se",
    now: () => clockMs,
  };
}

const idFrom = (mail: Mail) => mail.text.match(/bekrafta\?id=([\w-]+)/)![1];

async function activeWatch(prices: Prices, email = "test@example.com") {
  const d = deps(prices);
  const r = await createWatch(d, email, SETTINGS);
  expect(r.ok).toBe(true);
  const id = idFrom(sent.at(-1)!);
  await confirmWatch(d, id);
  return { d, id };
}

beforeEach(() => {
  clockMs = NOW;
  store = memoryStore(undefined, () => clockMs);
  sent = [];
  failSend = false;
});

describe("anmälan och bekräftelse", () => {
  it("sparar bevakningen obekräftad och skickar en bekräftelselänk", async () => {
    const d = deps({});
    const r = await createWatch(d, " Test@Example.com ", SETTINGS);
    expect(r.ok).toBe(true);
    expect(sent).toHaveLength(1);
    expect(sent[0].to).toBe("test@example.com");
    expect(sent[0].subject).toBe("Bekräfta din bevakning i Laddvakten");
    expect(sent[0].text).toContain("SE3 · 10 mil · högst 20 kr · klar före 07.00");
    const id = idFrom(sent[0]);
    expect((await getWatch(store, id))?.status).toBe("pending");

    // Ingen bevakning körs innan den är bekräftad.
    expect((await runCheck(deps({ "2026-12-09": cheapNight, "2026-12-10": cheapNight }))).watches).toBe(0);
  });

  it("avvisar ogiltig e-post och för många bevakningar", async () => {
    expect(await createWatch(deps({}), "inte-en-adress", SETTINGS)).toMatchObject({ ok: false, status: 400 });
    for (let i = 0; i < MAX_PER_EMAIL; i++) await createWatch(deps({}), "a@b.se", SETTINGS);
    expect(await createWatch(deps({}), "a@b.se", SETTINGS)).toMatchObject({ ok: false, status: 429 });
  });

  it("sparar inget om bekräftelsemejlet inte går iväg", async () => {
    failSend = true;
    expect(await createWatch(deps({}), "a@b.se", SETTINGS)).toMatchObject({ ok: false, status: 502 });
    failSend = false;
    for (let i = 0; i < MAX_PER_EMAIL; i++) expect((await createWatch(deps({}), "a@b.se", SETTINGS)).ok).toBe(true);
  });

  it("obekräftade bevakningar går ut efter en vecka", async () => {
    await createWatch(deps({}), "a@b.se", SETTINGS);
    const id = idFrom(sent[0]);
    clockMs += 8 * 24 * 3600 * 1000;
    expect(await confirmWatch(deps({}), id)).toBeNull();
  });

  it("ogiltig länk ger null", async () => {
    expect(await confirmWatch(deps({}), "../../etc")).toBeNull();
    expect(await confirmWatch(deps({}), "a".repeat(24))).toBeNull();
  });
});

describe("kontroll och mejl", () => {
  const prices: Prices = { "2026-12-09": cheapNight, "2026-12-10": cheapNight };

  it("bekräfta → träff → mejl med rätt innehåll", async () => {
    const { d } = await activeWatch(prices);
    const report = await runCheck(d);
    expect(report).toMatchObject({ watches: 1, sent: 1 });
    const mail = sent.at(-1)!;
    expect(mail.subject).toBe("I natt kan du ladda 10 mil för cirka 18 kr");
    expect(mail.text).toContain("Din laddning ryms inom din budget på 20 kr.");
    expect(mail.text).toContain("Ställ in laddningen på 00.00–04.00 natten till torsdag.");
    expect(mail.text).toContain("Visa beräkningen på Smartstyra: https://smartstyra.se/laddvakten?omrade=SE3&mil=10&kr=20");
    expect(mail.text).toContain("Avsluta bevakningen: https://smartstyra.se/laddvakten/avsluta?id=");
    expect(mail.headers?.["List-Unsubscribe"]).toMatch(/^<https:\/\/smartstyra\.se\/api\/laddvakten\/avsluta\?id=/);
    expect(mail.headers?.["List-Unsubscribe-Post"]).toBe("List-Unsubscribe=One-Click");
    // Länken till beräkningen innehåller aldrig e-postadressen.
    expect(mail.text.match(/laddvakten\?[^\s]*/)![0]).not.toContain("example");
  });

  it("skickar inget dubbelt när kontrollen körs två gånger samma natt", async () => {
    const { d } = await activeWatch(prices);
    await runCheck(d);
    const before = sent.length;
    clockMs += 90 * MINUTE;
    expect(await runCheck(d)).toMatchObject({ sent: 0, alreadySent: 1 });
    expect(sent).toHaveLength(before);
  });

  it("två samtidiga körningar skickar bara ett mejl", async () => {
    const { d } = await activeWatch(prices);
    const before = sent.length;
    await Promise.all([runCheck(d), runCheck(d)]);
    expect(sent.length - before).toBe(1);
  });

  it("mejlar igen nästa natt", async () => {
    const { d } = await activeWatch({ ...prices, "2026-12-11": cheapNight });
    await runCheck(d);
    clockMs += 24 * 3600 * 1000;
    expect(await runCheck(d)).toMatchObject({ sent: 1 });
    expect(sent.at(-1)!.text).toContain("natten till fredag");
  });

  it("väntar när morgondagens priser saknas och mejlar när de har kommit", async () => {
    const { d } = await activeWatch({ "2026-12-09": cheapNight, "2026-12-10": 404 });
    const before = sent.length;
    expect(await runCheck(d)).toMatchObject({ sent: 0, incomplete: 1 });
    expect(sent).toHaveLength(before);
    clockMs += 60 * MINUTE;
    expect(await runCheck({ ...d, fetcher: fakeFetcher(prices) })).toMatchObject({ sent: 1 });
  });

  it("räknar ett serverfel som ofullständigt, inte som ett besked", async () => {
    const { d } = await activeWatch({ "2026-12-09": cheapNight, "2026-12-10": 500 });
    expect(await runCheck(d)).toMatchObject({ sent: 0, incomplete: 1 });
  });

  it("mejlar inte när laddningen kostar mer än budgeten", async () => {
    const { d } = await activeWatch({ "2026-12-09": expensive, "2026-12-10": expensive });
    const before = sent.length;
    expect(await runCheck(d)).toMatchObject({ sent: 0, overBudget: 1 });
    expect(sent).toHaveLength(before);
  });

  it("försöker igen nästa körning om utskicket misslyckas", async () => {
    const { d } = await activeWatch(prices);
    failSend = true;
    expect(await runCheck(d)).toMatchObject({ sent: 0, failed: 1 });
    failSend = false;
    expect(await runCheck(d)).toMatchObject({ sent: 1 });
  });
});

describe("avslut", () => {
  it("bekräfta → träff → avsluta: inga fler mejl och uppgifterna raderas", async () => {
    const prices: Prices = { "2026-12-09": cheapNight, "2026-12-10": cheapNight, "2026-12-11": cheapNight };
    const { d, id } = await activeWatch(prices);
    await runCheck(d);
    expect(await stopWatch(d, id)).toBe(true);
    expect(await getWatch(store, id)).toBeNull();
    clockMs += 24 * 3600 * 1000;
    const before = sent.length;
    expect(await runCheck(d)).toMatchObject({ watches: 0, sent: 0 });
    expect(sent).toHaveLength(before);
    // Platsen för e-postadressen frigörs.
    for (let i = 0; i < MAX_PER_EMAIL; i++) expect((await createWatch(d, "test@example.com", SETTINGS)).ok).toBe(true);
  });

  it("avslut med ogiltigt id avvisas, upprepat avslut går bra", async () => {
    const { d, id } = await activeWatch({});
    expect(await stopWatch(d, "x")).toBe(false);
    expect(await stopWatch(d, id)).toBe(true);
    expect(await stopWatch(d, id)).toBe(true);
  });
});
