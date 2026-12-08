import { describe, expect, it } from "vitest";
import { DEFAULTS, energy, findCheapest, nightFor, sanitize, toResolution, type PriceInterval, type Settings } from "./calc";
import { loadPrices } from "./prices";
import { clock, fromLocal, HOUR, local, MINUTE } from "./time";

const S = (over: Partial<Settings> = {}): Settings => ({ ...DEFAULTS, ...over });

/** Kvartspriser från `startMs` i `hours` timmar; priset per kvart ges av `price(index, startMs)`. */
function quarters(startMs: number, hours: number, price: (i: number, t: number) => number): PriceInterval[] {
  return Array.from({ length: hours * 4 }, (_, i) => {
    const start = startMs + i * 15 * MINUTE;
    return { start, end: start + 15 * MINUTE, spotOre: price(i, start) };
  });
}

/** Lokal tid → UTC, kortare */
const at = (date: string, hm: string) => {
  const [h, m] = hm.split(":").map(Number);
  return fromLocal(date, h, m);
};

/** Priser för en hel natt 2026-12-08 kl. 12 till 2026-12-09 kl. 12 */
const NOON = at("2026-12-08", "12:00");
const flat = (ore: number) => quarters(NOON, 24, () => ore);

describe("energi och laddtid", () => {
  it("räknar det kända exemplet: 10 mil, 1,8 kWh/mil, 10 % förlust, 5 kW", () => {
    const e = energy(S());
    expect(e.carKwh).toBeCloseTo(18);
    expect(e.gridKwh).toBeCloseTo(20);
    expect(e.hours).toBeCloseTo(4);
  });

  it("räknar totalpriset med nätavgift, skatt, påslag och moms", () => {
    // (50 + 30 + 36 + 5) öre × 1,25 = 151,25 öre/kWh × 20 kWh = 30,25 kr
    const r = findCheapest(flat(50), S(), at("2026-12-08", "14:00"));
    expect(r.status).toBe("ok");
    if (r.status !== "ok") return;
    expect(r.best.costKr).toBeCloseTo(30.25, 6);
    expect(r.best.spotKr).toBeCloseTo(12.5, 6);
    expect(r.withinBudget).toBe(false);
    // Lika dyrt hela natten: det tidigaste fönstret vinner.
    expect(clock(r.best.start)).toBe("18.00");
    expect(clock(r.best.end)).toBe("22.00");
  });

  it("jämför med budgeten", () => {
    const r = findCheapest(flat(50), S({ budgetKr: 31 }), at("2026-12-08", "14:00"));
    expect(r.status === "ok" && r.withinBudget).toBe(true);
  });
});

describe("billigaste fönstret", () => {
  it("väljer inte den enskilt billigaste kvarten när den ligger utanför det billigaste fönstret", () => {
    const cheapQuarter = at("2026-12-08", "19:00");
    const block = [at("2026-12-09", "01:00"), at("2026-12-09", "05:00")];
    const prices = quarters(NOON, 24, (_, t) => (t === cheapQuarter ? -200 : t >= block[0] && t < block[1] ? 40 : 200));
    const r = findCheapest(prices, S({ resolution: 15 }), at("2026-12-08", "14:00"));
    expect(r.status).toBe("ok");
    if (r.status !== "ok") return;
    expect(clock(r.best.start)).toBe("01.00");
    expect(clock(r.best.end)).toBe("05.00");
    expect(r.best.used.some((u) => u.start === cheapQuarter)).toBe(false);
  });

  it("räknar bara den del av sista intervallet som används", () => {
    // 10 mil × 1,75 kWh/mil utan förlust = 17,5 kWh = 3,5 h med 5 kW
    const s = S({ kwhPerMil: 1.75, lossPct: 0, resolution: 60 });
    const r = findCheapest(flat(0), s, at("2026-12-08", "14:00"));
    expect(r.status).toBe("ok");
    if (r.status !== "ok") return;
    expect(clock(r.best.end)).toBe("21.30");
    const last = r.best.used[r.best.used.length - 1];
    expect(last.kwh).toBeCloseTo(2.5);
    expect(r.best.used.reduce((a, u) => a + u.kwh, 0)).toBeCloseTo(17.5);
  });

  it("kan starta och sluta mitt i en timme om det blir billigast", () => {
    // Billigt 01–05, men en dyr timme 01–02 och en billig 05–05.30 gör att 3,5 h-fönstret skjuts.
    const s = S({ kwhPerMil: 1.75, lossPct: 0, resolution: 15 });
    const prices = quarters(NOON, 24, (_, t) =>
      t >= at("2026-12-09", "01:30") && t < at("2026-12-09", "05:00") ? 10 : 100
    );
    const r = findCheapest(prices, s, at("2026-12-08", "14:00"));
    expect(r.status === "ok" && clock(r.best.start)).toBe("01.30");
  });

  it("väljer det tidigaste när flera fönster kostar lika mycket", () => {
    const prices = quarters(NOON, 24, (_, t) =>
      (t >= at("2026-12-08", "20:00") && t < at("2026-12-09", "00:00")) || (t >= at("2026-12-09", "02:00") && t < at("2026-12-09", "06:00"))
        ? 10
        : 100
    );
    const r = findCheapest(prices, S(), at("2026-12-08", "14:00"));
    expect(r.status === "ok" && clock(r.best.start)).toBe("20.00");
  });

  it("räknar bara framtida starttider när natten redan har börjat", () => {
    const now = at("2026-12-08", "23:07") + 20_000;
    const prices = quarters(NOON, 24, (_, t) => (t < at("2026-12-08", "23:00") ? 0 : 100));
    const r = findCheapest(prices, S(), now);
    expect(r.status).toBe("ok");
    if (r.status !== "ok") return;
    expect(r.best.start).toBeGreaterThanOrEqual(now);
    expect(clock(r.best.start)).toBe("23.08");
  });
});

describe("natten och midnatt", () => {
  it("laddfönstret går över midnatt och behöver två dygns priser", () => {
    const n = nightFor(at("2026-12-08", "14:00"), S());
    expect(n.date).toBe("2026-12-08");
    expect(n.endDate).toBe("2026-12-09");
    expect(n.priceDates).toEqual(["2026-12-08", "2026-12-09"]);
    expect((n.deadline - n.windowStart) / HOUR).toBe(13);
  });

  it("efter midnatt gäller natten som redan pågår", () => {
    const now = at("2026-12-09", "02:00");
    const n = nightFor(now, S());
    expect(n.date).toBe("2026-12-08");
    expect(n.earliest).toBe(now);
  });

  it("efter sluttiden gäller nästa natt", () => {
    expect(nightFor(at("2026-12-09", "07:00"), S()).date).toBe("2026-12-09");
  });

  it("klarar ett laddfönster som inte går över midnatt", () => {
    const n = nightFor(at("2026-12-08", "06:00"), S({ from: "09:00", until: "16:00" }));
    expect(n.date).toBe("2026-12-08");
    expect(n.priceDates).toEqual(["2026-12-08"]);
  });
});

describe("sommartid och vintertid", () => {
  it("natten när klockan ställs tillbaka är 14 timmar (18.00–07.00)", () => {
    const n = nightFor(at("2026-10-24", "15:00"), S());
    expect((n.deadline - n.windowStart) / HOUR).toBe(14);
  });

  it("natten när klockan ställs fram är 12 timmar (18.00–07.00)", () => {
    const n = nightFor(at("2026-03-28", "15:00"), S());
    expect((n.deadline - n.windowStart) / HOUR).toBe(12);
  });

  it("räknar rätt över omställningen till vintertid med kvartspriser från dygnet med 25 timmar", () => {
    const start = at("2026-10-24", "12:00");
    // 25 timmar mellan 12.00 och 12.00 dagen efter. Billigt bara 02.00–03.00 vintertid (den andra 02-timmen).
    const second2 = at("2026-10-25", "03:00") - HOUR;
    const prices = quarters(start, 25, (_, t) => (t >= second2 && t < second2 + HOUR ? 0 : 100));
    const r = findCheapest(prices, S({ distanceMil: 2.5, resolution: 60 }), at("2026-10-24", "15:00"));
    expect(r.status).toBe("ok");
    if (r.status !== "ok") return;
    expect(r.best.start).toBe(second2);
    expect(r.best.costKr).toBeCloseTo((5 * (0 + 71) * 1.25) / 100, 6);
  });

  it("timpris av ett dygn med 25 timmar ger 25 timpriser", () => {
    const start = fromLocal("2026-10-25", 0, 0);
    const hours = toResolution(quarters(start, 25, () => 50), 60)!;
    expect(hours).toHaveLength(25);
  });

  it("hanterar klockslag som saknas eller finns två gånger", () => {
    // 02.30 finns inte natten till 29 mars – hamnar en timme senare.
    expect(local(fromLocal("2026-03-29", 2, 30)).hour).toBe(3);
    // 02.30 finns två gånger natten till 25 oktober – första gången (sommartid) väljs.
    expect(new Date(fromLocal("2026-10-25", 2, 30)).toISOString()).toBe("2026-10-25T00:30:00.000Z");
  });
});

describe("ofullständiga priser och för kort tid", () => {
  it("säger att besked saknas när bara kvällens priser finns", () => {
    const evening = quarters(at("2026-12-08", "00:00"), 24, () => 50);
    const r = findCheapest(evening, S(), at("2026-12-08", "10:00"));
    expect(r.status).toBe("partial");
    if (r.status !== "partial") return;
    expect(clock(r.pricedUntil)).toBe("00.00");
    // 18–24 räcker för 4 timmar, så ett preliminärt fönster finns – men slutsatsen är inte klar.
    expect(r.best).not.toBeNull();
  });

  it("drar ingen slutsats om budgeten innan hela natten går att bedöma", () => {
    const evening = quarters(at("2026-12-08", "00:00"), 24, () => 500);
    const r = findCheapest(evening, S({ distanceMil: 20 }), at("2026-12-08", "10:00"));
    expect(r.status).toBe("partial");
    if (r.status !== "partial") return;
    expect(r.best).toBeNull();
    expect(r.withinBudget).toBe(false);
  });

  it("säger att priserna inte är publicerade när inga priser för natten finns", () => {
    const r = findCheapest([], S(), at("2026-12-08", "10:00"));
    expect(r.status).toBe("not_published");
  });

  it("räknar inte med priser efter en lucka", () => {
    const prices = flat(50).filter((p) => !(p.start >= at("2026-12-08", "21:00") && p.start < at("2026-12-08", "22:00")));
    const r = findCheapest(prices, S(), at("2026-12-08", "14:00"));
    expect(r.status).toBe("partial");
  });

  it("visar hur långt det går att ladda när tiden inte räcker", () => {
    // 01.00–03.00 = 2 h × 5 kW = 10 kWh från nätet, 9 kWh till bilen, 9 / 1,8 = 5 mil
    const r = findCheapest(flat(50), S({ from: "01:00", until: "03:00" }), at("2026-12-08", "14:00"));
    expect(r.status).toBe("too_short");
    if (r.status !== "too_short") return;
    expect(r.maxMil).toBe(5);
  });

  it("kräver kvartspriser för kvartsavtal", () => {
    const hourly = toResolution(flat(50), 60)!;
    const r = findCheapest(hourly, S({ resolution: 15 }), at("2026-12-08", "14:00"));
    expect(r.status).toBe("wrong_resolution");
  });
});

describe("inställningar och prisdata", () => {
  it("rättar ogiltiga värden och behåller giltiga", () => {
    const s = sanitize({ area: "se4", distanceMil: "12,5", lossPct: 400, from: "9.30", resolution: "15", powerKw: "x" });
    expect(s.area).toBe("SE4");
    expect(s.distanceMil).toBe(12.5);
    expect(s.lossPct).toBe(50);
    expect(s.from).toBe("09:30");
    expect(s.resolution).toBe(15);
    expect(s.powerKw).toBe(DEFAULTS.powerKw);
  });

  it("skiljer på ej publicerade priser och fel vid hämtning", async () => {
    const day = [{ SEK_per_kWh: 0.5, time_start: "2026-12-08T00:00:00+01:00", time_end: "2026-12-08T00:15:00+01:00" }];
    const load = await loadPrices("SE3", ["2026-12-08", "2026-12-09", "2026-12-10"], async (url) => {
      if (url.includes("12-08")) return { status: 200, json: async () => day };
      if (url.includes("12-09")) return { status: 404, json: async () => null };
      throw new Error("nätverk");
    });
    expect(load.intervals).toHaveLength(1);
    expect(load.intervals[0].spotOre).toBeCloseTo(50);
    expect(load.missing).toEqual(["2026-12-09"]);
    expect(load.failed).toBe(true);
  });
});
