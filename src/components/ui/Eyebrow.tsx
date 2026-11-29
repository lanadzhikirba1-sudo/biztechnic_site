import { cn } from "./cn";

/** Надзаголовок в стиле штампа чертежа: «01 — РАЗДЕЛ». */
export function Eyebrow({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-ink-2 flex items-center gap-3", className)}>
      {index && <span className="text-pipe font-medium">{index}</span>}
      {index && <span aria-hidden className="h-px w-8 bg-pipe" />}
      <span>{children}</span>
    </p>
  );
}
