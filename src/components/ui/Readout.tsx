import { cn } from "./cn";

/** Показание прибора: крупная цифра моноширинным + подпись. */
export function Readout({ label, value, note, tone = "pipe", size = "md" }: {
  label: string; value: string; note?: string; tone?: "pipe" | "loss" | "data"; size?: "md" | "lg";
}) {
  const color = { pipe: "text-pipe", loss: "text-loss-ink", data: "text-data-ink" }[tone];
  return (
    <div className="border-t-2 border-pipe pt-3">
      <p className="font-mono text-xs uppercase tracking-wider text-ink-2">{label}</p>
      <p className={cn("mt-1 font-mono font-medium tabular-nums leading-none", color, size === "lg" ? "text-4xl sm:text-5xl" : "text-2xl")}>{value}</p>
      {note && <p className="mt-2 text-sm text-ink-2">{note}</p>}
    </div>
  );
}
