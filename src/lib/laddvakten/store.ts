// Lagring för Laddvaktens bevakningar. I drift används Redis via Upstash REST (lägg till Upstash Redis i
// Vercel Marketplace – då sätts KV_REST_API_URL och KV_REST_API_TOKEN). Lokalt och i tester används en fil
// eller minnet. Gränssnittet är bara det lilla Laddvakten behöver.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export interface Store {
  get(key: string): Promise<string | null>;
  /** Sparar värdet. Med nx sparas det bara om nyckeln saknas; svaret säger om det sparades. ex = livslängd i sekunder. */
  set(key: string, value: string, opts?: { nx?: boolean; ex?: number }): Promise<boolean>;
  del(key: string): Promise<void>;
  sadd(key: string, member: string): Promise<void>;
  srem(key: string, member: string): Promise<void>;
  smembers(key: string): Promise<string[]>;
}

type Data = { kv: Record<string, { v: string; exp?: number }>; sets: Record<string, string[]> };

/** Minneslagring, för tester. Med `file` läses och skrivs allt till en JSON-fil, för lokal utveckling. */
export function memoryStore(file?: string, now: () => number = Date.now): Store {
  let data: Data = { kv: {}, sets: {} };
  const load = () => {
    if (file && existsSync(file)) data = JSON.parse(readFileSync(file, "utf8"));
  };
  const save = () => {
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(data, null, 2));
  };
  const live = (key: string) => {
    const e = data.kv[key];
    if (e?.exp && e.exp <= now()) delete data.kv[key];
    return data.kv[key];
  };
  return {
    async get(key) {
      load();
      return live(key)?.v ?? null;
    },
    async set(key, value, opts = {}) {
      load();
      if (opts.nx && live(key)) return false;
      data.kv[key] = { v: value, ...(opts.ex ? { exp: now() + opts.ex * 1000 } : {}) };
      save();
      return true;
    },
    async del(key) {
      load();
      delete data.kv[key];
      save();
    },
    async sadd(key, member) {
      load();
      const s = new Set(data.sets[key] ?? []);
      s.add(member);
      data.sets[key] = [...s];
      save();
    },
    async srem(key, member) {
      load();
      data.sets[key] = (data.sets[key] ?? []).filter((m) => m !== member);
      save();
    },
    async smembers(key) {
      load();
      return [...(data.sets[key] ?? [])];
    },
  };
}

/** Redis via Upstash REST-API. */
export function upstashStore(url: string, token: string): Store {
  async function cmd(...args: (string | number)[]): Promise<unknown> {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    const body = (await res.json().catch(() => ({}))) as { result?: unknown; error?: string };
    if (!res.ok || body.error) throw new Error(`Redis ${args[0]}: ${body.error ?? res.status}`);
    return body.result;
  }
  return {
    get: async (key) => (await cmd("GET", key)) as string | null,
    set: async (key, value, opts = {}) =>
      (await cmd("SET", key, value, ...(opts.nx ? ["NX"] : []), ...(opts.ex ? ["EX", opts.ex] : []))) === "OK",
    del: async (key) => void (await cmd("DEL", key)),
    sadd: async (key, member) => void (await cmd("SADD", key, member)),
    srem: async (key, member) => void (await cmd("SREM", key, member)),
    smembers: async (key) => ((await cmd("SMEMBERS", key)) as string[]) ?? [],
  };
}

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";

/** Sajtens lagring, eller null om ingen är inställd i drift. Lokalt används filen .data/laddvakten.json. */
export function siteStore(): Store | null {
  if (REDIS_URL && REDIS_TOKEN) return upstashStore(REDIS_URL, REDIS_TOKEN);
  if (process.env.NODE_ENV !== "production") return memoryStore(`${process.cwd()}/.data/laddvakten.json`);
  return null;
}
