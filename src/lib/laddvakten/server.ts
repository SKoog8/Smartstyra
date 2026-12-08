// Serverdelar av Laddvakten som inte får hamna i webbläsaren.
import { SITE_URL } from "@/lib/site";
import { siteMailer } from "./mailer";
import type { Fetcher } from "./prices";
import { siteStore } from "./store";
import type { Deps } from "./watch";

/** Hämtar via Next:s datacache. Morgondagens priser publiceras en gång, så 15 minuter räcker gott. */
export const serverFetcher: Fetcher = (url) =>
  fetch(url, { next: { revalidate: 900 }, signal: AbortSignal.timeout(10_000) });

/** Hämtar alltid färskt – för den schemalagda kontrollen, så att ett tidigt "saknas" inte ligger kvar i cachen. */
const freshFetcher: Fetcher = (url) => fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10_000) });

/** Lagring, utskick och prishämtning för bevakningen – eller null om något saknas i drift. */
export function watchDeps(): Deps | null {
  const store = siteStore();
  const mailer = siteMailer();
  if (!store || !mailer) return null;
  return { store, mailer, fetcher: freshFetcher, siteUrl: SITE_URL, now: Date.now };
}
