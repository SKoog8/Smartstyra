"use client";

import { useState, FormEvent } from "react";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

const FIELD =
  "w-full rounded-xl border border-sand-dark bg-white px-3.5 py-2.5 text-ink outline-none focus:border-leaf focus:ring-1 focus:ring-leaf";

export default function CommentForm({ path }: { path: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/kommentarer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), path }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Kommentaren kunde inte skickas.");
      form.reset();
      setStatus({ state: "sent" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Kommentaren kunde inte skickas." });
    }
  };

  if (status.state === "sent") {
    return (
      <div className="bg-mint rounded-3xl px-6 py-5 text-ink font-semibold">
        Tack! Din kommentar visas här när den har granskats, oftast inom ett dygn.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-3xl border-2 border-ink p-6">
      <h3 className="text-lg font-bold text-ink">Skriv en kommentar</h3>
      <div>
        <label htmlFor="comment-name" className="block text-sm font-medium text-ink mb-1">
          Namn eller signatur <span className="text-ink/50 font-normal">(visas med kommentaren)</span>
        </label>
        <input id="comment-name" name="name" type="text" required minLength={2} maxLength={60} autoComplete="nickname" className={FIELD} />
      </div>
      <div>
        <label htmlFor="comment-body" className="block text-sm font-medium text-ink mb-1">
          Kommentar
        </label>
        <textarea id="comment-body" name="body" required minLength={10} maxLength={3000} rows={5} className={FIELD} />
      </div>
      {/* Fälla för botar: dold för människor, så ett ifyllt värde betyder spam. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="comment-website">Lämna tomt</label>
        <input id="comment-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {status.state === "error" && <p className="text-sm text-red-800">{status.message}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status.state === "sending"} className="btn-leaf disabled:opacity-60">
          {status.state === "sending" ? "Skickar..." : "Skicka kommentar"}
        </button>
        <span className="text-xs text-ink/60">
          Alla kommentarer granskas innan de publiceras. Skriv inte personuppgifter du inte vill visa. Se{" "}
          <a href="/integritet" className="underline">integritetspolicyn</a>.
        </span>
      </div>
    </form>
  );
}
