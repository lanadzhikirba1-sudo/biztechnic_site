"use client";
import { useState } from "react";
import { cn } from "./ui/cn";
import { DropIcon } from "./svg/icons";

export type SchemeStep = { label: string; sub?: string };
export type SchemeLeak = { after: number; title: string; text: string };

/**
  Схема процесса AS-IS / TO-BE в виде трубопровода.
  Мобильный: вертикальный стояк (читаемо на узком экране).
  ≥ md: горизонтальная магистраль.
  Протечки — кнопки на стыках; открываются по нажатию/фокусу, на десктопе и по наведению.
*/
export function ProcessScheme({ title, steps, leaks = [], variant = "asis" }: {
  title: string; steps: SchemeStep[]; leaks?: SchemeLeak[]; variant?: "asis" | "tobe";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const tobe = variant === "tobe";
  const leakAt = (i: number) => leaks.findIndex((l) => l.after === i);

  return (
    <figure className="border border-line bg-paper p-4 sm:p-6">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className={cn("font-mono text-xs uppercase tracking-widest", tobe ? "text-data-ink" : "text-loss-ink")}>
          {tobe ? "TO-BE · как должно быть" : "AS-IS · как сейчас"}
        </span>
        <span className="font-semibold text-pipe">{title}</span>
      </figcaption>

      <ol className="mt-6 flex flex-col md:flex-row md:items-stretch">
        {steps.map((s, i) => {
          const li = leakAt(i);
          const leak = li >= 0 ? leaks[li] : null;
          const last = i === steps.length - 1;
          return (
            <li key={i} className="flex flex-col md:flex-row md:flex-1 md:items-stretch">
              <div className={cn("relative z-10 border-2 bg-paper px-3 py-3 md:min-w-0 md:flex-1", tobe ? "border-pipe" : "border-pipe-2")}>
                <span className="font-mono text-[11px] text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-semibold leading-snug text-ink">{s.label}</p>
                {s.sub && <p className="text-sm text-ink-2">{s.sub}</p>}
              </div>

              {!last && (
                <div className="relative flex h-14 w-full items-center justify-start pl-6 md:h-auto md:w-14 md:shrink-0 md:justify-center md:pl-0">
                  {/* труба */}
                  <span aria-hidden className={cn("absolute", tobe ? "bg-data" : "bg-pipe", "left-[calc(1.5rem-4px)] top-0 h-full w-2 md:left-0 md:top-1/2 md:h-2 md:w-full md:-translate-y-1/2")} />
                  {leak && (
                    <div className="z-20 ml-6 md:ml-0" onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(li)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}>
                      <button type="button"
                        className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-loss bg-paper text-loss hover:bg-paper-2"
                        aria-expanded={open === li} aria-controls={`leak-${title}-${li}`}
                        aria-label={`Протечка: ${leak.title}`}
                        onClick={(e) => {
                          // мышь: подсказку уже открыло наведение, клик её не закрывает
                          const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                          setOpen(mouse ? li : open === li ? null : li);
                        }}>
                        <DropIcon size={24} className="drip" />
                      </button>
                      <div id={`leak-${title}-${li}`} role="region" hidden={open !== li}
                        className="absolute left-[5.25rem] right-0 top-1/2 z-30 -translate-y-1/2 border-2 border-loss bg-paper p-3 text-sm shadow-[4px_4px_0_var(--color-line)] md:left-1/2 md:right-auto md:top-[calc(50%+1.75rem)] md:w-64 md:-translate-x-1/2 md:translate-y-0">
                        <p className="font-semibold text-loss-ink">{leak.title}</p>
                        <p className="mt-1 text-ink-2">{leak.text}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {leaks.length > 0 && (
        <p className="mt-6 font-mono text-xs text-ink-2">Нажмите на каплю, чтобы увидеть, где течёт.</p>
      )}
    </figure>
  );
}
