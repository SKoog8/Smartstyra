"use client";

import { useEffect, useState } from "react";
import FlexDetaljJamfor from "./FlexDetaljJamfor";
import { LEVERANTORER } from "@/lib/flex";

// Välj vilka leverantörer som ska stå sida vid sida. Utan ?val= visas de fyra första.
export default function JamforSida() {
  const [valda, setValda] = useState<string[]>(LEVERANTORER.slice(0, 4).map((l) => l.slug));

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("val");
    if (q) {
      const s = q.split(",").filter((x) => LEVERANTORER.some((l) => l.slug === x)).slice(0, 4);
      if (s.length >= 2) setValda(s);
    }
  }, []);

  const vaxla = (slug: string) =>
    setValda((v) => {
      const ny = v.includes(slug) ? v.filter((s) => s !== slug) : v.length < 4 ? [...v, slug] : v;
      window.history.replaceState(null, "", `?val=${ny.join(",")}`);
      return ny;
    });

  return (
    <div>
      <fieldset className="rounded-3xl border-2 border-ink bg-sand p-5">
        <legend className="px-1 font-semibold text-ink">Välj två till fyra</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {LEVERANTORER.map((l) => (
            <label key={l.slug} className="flex items-center gap-2 font-medium text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={valda.includes(l.slug)}
                disabled={!valda.includes(l.slug) && valda.length >= 4}
                onChange={() => vaxla(l.slug)}
                className="h-4 w-4 accent-leaf"
              />
              {l.namn}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-6">
        {valda.length >= 2 ? (
          <FlexDetaljJamfor valda={valda.map((s) => LEVERANTORER.find((l) => l.slug === s)!)} />
        ) : (
          <p className="text-ink/70">Välj minst två leverantörer.</p>
        )}
      </div>
    </div>
  );
}
