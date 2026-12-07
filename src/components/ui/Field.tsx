"use client";
import { useId } from "react";
import { cn } from "./cn";

type NumberFieldProps = {
  label: string;
  value: number | "";
  onChange: (v: number | "") => void;
  suffix?: string;
  hint?: string;
  error?: string;
  min?: number;
  max?: number;
  step?: number;
  optional?: boolean;
};

/** Числовое поле калькулятора: подпись, единица измерения, подсказка, ошибка. */
export function NumberField({ label, value, onChange, suffix, hint, error, min, max, step, optional }: NumberFieldProps) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="flex min-h-[2.5em] items-end text-[13px] font-semibold leading-tight text-ink sm:text-sm">
        <span>{label}{optional && <span className="font-normal text-ink-2"> · необяз.</span>}</span>
      </label>
      <div className={cn("mt-1.5 flex items-stretch border-2 bg-paper rounded-sm focus-within:border-data-ink", error ? "border-loss-ink" : "border-line")}>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className="w-full min-w-0 bg-transparent px-2.5 py-2 font-mono text-base sm:text-lg text-ink outline-none"
          value={value}
          min={min}
          max={max}
          step={step}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        />
        {suffix && <span className="flex items-center border-l border-line px-2 font-mono text-xs sm:text-sm text-ink-2 whitespace-nowrap">{suffix}</span>}
      </div>
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-xs leading-tight text-ink-2">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1 text-xs leading-tight text-loss-ink" role="alert">{error}</p>}
    </div>
  );
}

/** Переключатель-сегменты (валюта и т. п.). */
export function Segmented<T extends string>({ label, options, value, onChange }: {
  label: string; options: { value: T; label: string }[]; value: T; onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">{label}</legend>
      <div className="mt-2 inline-flex border-2 border-pipe rounded-sm">
        {options.map((o) => (
          <label key={o.value} className={cn("cursor-pointer px-4 py-1.5 font-mono text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-data-ink", value === o.value ? "bg-pipe text-paper" : "text-pipe hover:bg-mint")}>
            <input type="radio" className="sr-only" name={label} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
