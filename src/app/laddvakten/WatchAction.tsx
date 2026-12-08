"use client";

import Link from "next/link";
import { useState } from "react";

// Knapp som bekräftar eller avslutar en bevakning. Ett knapptryck krävs så att e-posttjänster som
// förhandsöppnar länkar i mejl inte gör det åt användaren.
export default function WatchAction({ id, action }: { id: string; action: "bekrafta" | "avsluta" }) {
  const [state, setState] = useState<{ s: "idle" | "busy" | "done" | "error"; msg?: string }>({ s: "idle" });
  const confirm = action === "bekrafta";

  async function go() {
    setState({ s: "busy" });
    try {
      const res = await fetch(`/api/laddvakten/${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Något gick fel. Försök igen om en stund.");
      setState({ s: "done", msg: data.summary });
    } catch (err) {
      setState({ s: "error", msg: (err as Error).message });
    }
  }

  if (!id) {
    return <p className="text-lg text-ink/80">Länken saknar uppgifter. Öppna den igen från mejlet.</p>;
  }
  if (state.s === "done") {
    return (
      <div className="rounded-3xl bg-mint p-6 sm:p-8 max-w-xl">
        <p className="text-xl font-extrabold text-ink">{confirm ? "Bevakningen är igång." : "Bevakningen är avslutad."}</p>
        <p className="mt-3 text-ink/80">
          {confirm
            ? `${state.msg ? `${state.msg}. ` : ""}Du får ett mejl de nätter då laddningen ryms inom budgeten – högst ett per natt.`
            : "Du får inga fler mejl från den här bevakningen, och vi har raderat din e-post för den."}
        </p>
        <Link href="/laddvakten" className="mt-5 inline-block font-semibold text-leaf underline">
          Till Laddvakten
        </Link>
      </div>
    );
  }
  return (
    <div className="max-w-xl space-y-4">
      <button type="button" onClick={go} disabled={state.s === "busy"} className="btn-volt disabled:opacity-60">
        {state.s === "busy" ? "Ett ögonblick …" : confirm ? "Starta bevakningen" : "Avsluta bevakningen"}
      </button>
      {state.s === "error" && <p className="text-leaf">{state.msg}</p>}
    </div>
  );
}
