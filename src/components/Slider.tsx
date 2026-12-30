"use client";

export const num = (n: number, digits = 0) =>
  n.toLocaleString("sv-SE", { minimumFractionDigits: digits, maximumFractionDigits: digits });

interface SliderProps {
  id: string;
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string | ((v: number) => string);
  digits?: number;
  onChange: (v: number) => void;
}

export default function Slider({ id, label, hint, value, min, max, step, unit, digits = 0, onChange }: SliderProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-ink">
          {label}
        </label>
        <span className="tabular-nums font-semibold text-ink whitespace-nowrap">
          {num(value, digits)} {typeof unit === "string" ? unit : unit(value)}
        </span>
      </div>
      {hint && <p className="text-sm text-ink/70 mt-0.5">{hint}</p>}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-leaf"
      />
    </div>
  );
}
