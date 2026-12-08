// Utskick av Laddvaktens mejl. I drift via Resend; lokalt utan RESEND_API_KEY skrivs mejlen till
// .data/laddvakten-utkorg.json och loggas, så att hela flödet kan provas utan att något skickas.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { API_KEY, sendTo } from "@/lib/resend";

export interface Mail {
  to: string;
  subject: string;
  text: string;
  html: string;
  headers?: Record<string, string>;
}

export type Mailer = (mail: Mail) => Promise<boolean>;

const OUTBOX = `${process.cwd()}/.data/laddvakten-utkorg.json`;

const fileMailer: Mailer = async (mail) => {
  mkdirSync(`${process.cwd()}/.data`, { recursive: true });
  const box = existsSync(OUTBOX) ? JSON.parse(readFileSync(OUTBOX, "utf8")) : [];
  box.push({ ...mail, sentAt: new Date().toISOString() });
  writeFileSync(OUTBOX, JSON.stringify(box, null, 2));
  console.log(`[laddvakten] mejl till ${mail.to}: ${mail.subject}`);
  return true;
};

/** Sajtens utskick, eller null om Resend inte är inställt i drift. */
export function siteMailer(): Mailer | null {
  if (API_KEY) return sendTo;
  if (process.env.NODE_ENV !== "production") return fileMailer;
  return null;
}
