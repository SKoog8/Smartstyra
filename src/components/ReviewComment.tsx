"use client";

import { useState } from "react";
import type { Comment } from "@/lib/comments";

type Status = { state: "idle" | "sending" } | { state: "done"; message: string } | { state: "error"; message: string };

const FIELD =
  "w-full rounded-xl border border-sand-dark bg-white px-3.5 py-2.5 text-ink outline-none focus:border-leaf focus:ring-1 focus:ring-leaf";

export default function ReviewComment({ id, sig, comment }: { id: string; sig: string; comment: Comment }) {
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const act = async (action: "approve" | "delete") => {
    if (action === "delete" && !confirm("Ta bort kommentaren för gott?")) return;
    setStatus({ state: "sending" });
    const res = await fetch("/api/kommentarer/granska", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, sig, action, reply }),
    }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    if (!res?.ok) return setStatus({ state: "error", message: data?.error ?? "Något gick fel. Försök igen." });
    setStatus({
      state: "done",
      message: action === "approve" ? (reply ? "Godkänd, och ditt svar är publicerat." : "Godkänd och publicerad.") : "Borttagen.",
    });
  };

  if (status.state === "done") {
    return (
      <div className="not-prose bg-mint rounded-3xl px-6 py-5 text-ink font-semibold my-6">
        {status.message}{" "}
        <a href={`${comment.path}#kommentarer`} className="underline">
          Gå till sidan
        </a>
      </div>
    );
  }

  return (
    <div className="not-prose space-y-4 my-6">
      <p className="text-sm text-ink/60">
        På <a href={comment.path} className="underline">{comment.path}</a> ·{" "}
        {comment.status === "approved" ? "Redan publicerad" : "Väntar på granskning"}
      </p>
      <div className="bg-white rounded-3xl border-2 border-ink p-6">
        <p className="font-semibold text-ink">{comment.name}</p>
        <p className="mt-2 whitespace-pre-line text-ink/80">{comment.body}</p>
      </div>
      <div>
        <label htmlFor="review-reply" className="block text-sm font-medium text-ink mb-1">
          Ditt svar <span className="text-ink/50 font-normal">(valfritt, publiceras under kommentaren)</span>
        </label>
        <textarea id="review-reply" value={reply} onChange={(e) => setReply(e.target.value)} rows={4} maxLength={3000} className={FIELD} />
      </div>
      {status.state === "error" && <p className="text-sm text-red-800">{status.message}</p>}
      <div className="flex flex-wrap gap-3">
        <button onClick={() => act("approve")} disabled={status.state === "sending"} className="btn-leaf disabled:opacity-60">
          {reply ? "Godkänn och svara" : "Godkänn"}
        </button>
        <button
          onClick={() => act("delete")}
          disabled={status.state === "sending"}
          className="rounded-full border-2 border-ink px-5 py-2.5 font-semibold text-ink disabled:opacity-60"
        >
          Ta bort
        </button>
      </div>
    </div>
  );
}
