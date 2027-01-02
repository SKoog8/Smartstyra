import { hittaLogga } from "@/lib/loggor";

// Ett företags egen logga. Alla loggor får ungefär samma yta, så att breda och höga ser lika stora ut.
// Saknas loggan visas ingenting, eller `reserv` om den är angiven. Står namnet som text bredvid ska alt vara tomt.
export default function Logga({
  namn,
  hojd = 22,
  alt = "",
  className = "",
  reserv = null,
}: {
  namn: string;
  hojd?: number;
  alt?: string;
  className?: string;
  reserv?: React.ReactNode;
}) {
  const l = hittaLogga(namn);
  if (!l) return <>{reserv}</>;
  const h = Math.round(Math.min(1.6, Math.max(0.65, Math.sqrt(4 / l.kvot))) * hojd * (l.bakgrund ? 0.8 : 1));
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/loggor/${l.fil}`}
      alt={alt}
      width={Math.round(h * l.kvot)}
      height={h}
      loading="lazy"
      decoding="async"
      className={`inline-block max-w-none box-content ${l.bakgrund ? "bg-ink rounded-[4px] px-2 py-1.5" : ""} ${className}`}
      style={{ height: h, width: Math.round(h * l.kvot) }}
    />
  );
}
