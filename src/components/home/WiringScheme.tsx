"use client";
import { useEffect, useState } from "react";
import { C, Pipe, Flange, Drop } from "../svg/pipe";
import { channels, nodes, wirings, type Channel, type Entity } from "@/content/pipes";

/*
  Первый экран: трубы-каналы по краям и узлы-системы в середине.
  Сначала ничего не соединено (трубы капают), затем непрерывно собираются разные варианты проводки — у каждого бизнеса своя.
  У каждой трубы и узла есть точка: по нажатию — что это, как должно быть и что может быть не так.
*/
const W = 440, H = 440, BW = 84, BH = 26, STUB = 62;

/** Конец трубы-канала внутри схемы */
function end(c: Channel): [number, number] {
  if (c.side === "left") return [STUB + 4, c.at];
  if (c.side === "right") return [W - STUB - 4, c.at];
  if (c.side === "top") return [c.at, STUB - 6];
  return [c.at, H - STUB + 6];
}
function stub(c: Channel) {
  if (c.side === "left") return `M0 ${c.at} H${STUB}`;
  if (c.side === "right") return `M${W} ${c.at} H${W - STUB}`;
  if (c.side === "top") return `M${c.at} 0 V${STUB - 10}`;
  return `M${c.at} ${H} V${H - STUB + 10}`;
}
const pos = new Map<string, [number, number]>([...channels.map((c) => [c.id, end(c)] as [string, [number, number]]), ...nodes.map((n) => [n.id, [n.x, n.y]] as [string, [number, number]])]);
function link(a: string, b: string) {
  const [ax, ay] = pos.get(a)!, [bx, by] = pos.get(b)!;
  if (Math.abs(bx - ax) >= Math.abs(by - ay)) { const m = (ax + bx) / 2; return `M${ax} ${ay} C${m} ${ay} ${m} ${by} ${bx} ${by}`; }
  const m = (ay + by) / 2; return `M${ax} ${ay} C${ax} ${m} ${bx} ${m} ${bx} ${by}`;
}
/** Где стоит точка-подсказка */
function dot(e: Entity): [number, number] {
  const c = channels.find((x) => x.id === e.id);
  if (c) {
    if (c.side === "left") return [STUB / 2, c.at];
    if (c.side === "right") return [W - STUB / 2, c.at];
    if (c.side === "top") return [c.at, STUB / 2 - 4];
    return [c.at, H - STUB / 2 + 4];
  }
  const n = e as (typeof nodes)[number];
  return [n.x + BW / 2, n.y - BH / 2];
}
const all: Entity[] = [...channels, ...nodes];

export function WiringScheme() {
  // step 0 — ничего не соединено; дальше варианты проводки собираются по одной трубе (shown)
  const [{ step, shown, hold }, setS] = useState({ step: 0, shown: 0, hold: 0 });
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    if (open) return; // пауза только пока открыта подсказка
    const t = setInterval(() => setS(({ step, shown, hold }) => {
      const total = step ? wirings[step - 1].length : 0;
      if (shown < total) return { step, shown: shown + 1, hold: 0 };
      if (hold < (step ? 6 : 4)) return { step, shown, hold: hold + 1 };
      return { step: (step + 1) % (wirings.length + 1), shown: 0, hold: 0 };
    }), 450);
    return () => clearInterval(t);
  }, [open]);

  const edges = step ? wirings[step - 1].slice(0, shown) : [];
  const used = new Set(edges.flat());
  const info = open ? all.find((e) => e.id === open)! : null;
  const [ix, iy] = info ? dot(info) : [0, 0];

  return (
    <figure className="relative border-2 border-pipe bg-paper p-3 sm:p-5">
      <figcaption className="flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-2">
        <span>Проводка бизнеса</span>
        <span className={step ? "text-data-ink" : "text-loss-ink"}>{step ? `Вариант ${step} из ${wirings.length}` : "Не соединено"}</span>
      </figcaption>
      <p className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-pipe">
        {step ? (shown < wirings[step - 1].length ? "Соединяем трубы…" : "Так трубы могут быть соединены") : "Соединены ли ваши трубы?"}
      </p>
      <div className="relative mt-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img"
          aria-label={step
            ? `Вариант проводки: ${edges.map(([a, b]) => `${all.find((e) => e.id === a)!.title} → ${all.find((e) => e.id === b)!.title}`).join(", ")}.`
            : `Каналы ${channels.map((c) => c.title).join(", ")} и системы ${nodes.map((n) => n.title).join(", ")} не соединены между собой.`}>
          {/* Соединения варианта */}
          {edges.map(([a, b]) => <g key={step + a + b} className="scheme-in"><Pipe d={link(a, b)} size={8} slow /></g>)}

          {/* Трубы-каналы */}
          {channels.map((c) => {
            const [ex, ey] = end(c), on = used.has(c.id);
            const lx = c.side === "left" ? 4 : c.side === "right" ? W - 4 : c.at + 10;
            const ly = c.side === "top" ? 12 : c.side === "bottom" ? H - 4 : c.at - 11;
            return (
              <g key={c.id}>
                <Pipe d={stub(c)} size={11} flow={on} />
                <Flange x={c.side === "left" ? STUB : c.side === "right" ? W - STUB : c.at} y={c.side === "top" ? STUB - 10 : c.side === "bottom" ? H - STUB + 10 : c.at} size={11} vertical={c.side === "top" || c.side === "bottom"} />
                {!on && <Drop x={ex} y={ey + (c.side === "top" ? 10 : 8)} s={0.5} className="drip" />}
                <text x={lx} y={ly} textAnchor={c.side === "right" ? "end" : "start"} fontSize={11} fontWeight={700} fill="var(--color-ink)">{c.title}</text>
              </g>
            );
          })}

          {/* Узлы-системы */}
          {nodes.map((n) => (
            <g key={n.id} opacity={step && !used.has(n.id) ? 0.35 : 1} style={{ transition: "opacity .5s" }}>
              <rect x={n.x - BW / 2} y={n.y - BH / 2} width={BW} height={BH} fill={C.paper} stroke={C.pipe} strokeWidth={2.5} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill="var(--color-pipe)">{n.title}</text>
            </g>
          ))}

          {/* Точки-подсказки */}
          {all.map((e) => {
            const [x, y] = dot(e);
            return (
              <g key={e.id} role="button" tabIndex={0} aria-expanded={open === e.id} aria-label={`${e.title}: как должно быть и что может быть не так`}
                className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-[var(--color-data-ink)]"
                onClick={() => setOpen(open === e.id ? null : e.id)}
                onKeyDown={(k) => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); setOpen(open === e.id ? null : e.id); } }}>
                <circle cx={x} cy={y} r={14} fill="transparent" />
                <circle cx={x} cy={y} r={7} fill={open === e.id ? C.loss : C.paper} stroke={C.loss} strokeWidth={2} />
                <path d={`M${x - 3.5} ${y} H${x + 3.5} M${x} ${y - 3.5} V${y + 3.5}`} stroke={open === e.id ? C.paper : C.loss} strokeWidth={1.8} />
              </g>
            );
          })}
        </svg>
        {info && (
          <div role="status" className="absolute z-10 w-64 border-2 border-pipe bg-paper p-3 text-sm shadow-[4px_4px_0_var(--color-line)]"
            style={{ left: `clamp(0px, calc(${(ix / W) * 100}% - 8rem), calc(100% - 16rem))`, top: `calc(${(iy / H) * 100}% + 14px)` }}>
            <p className="font-bold text-pipe">{info.title}</p>
            <p className="font-mono text-[11px] text-ink-2">{info.what}</p>
            <p className="mt-2"><span className="font-mono text-[11px] uppercase text-data-ink">Как должно быть</span><br />{info.good}</p>
            <p className="mt-2"><span className="font-mono text-[11px] uppercase text-loss-ink">Что может быть не так</span><br />{info.bad}</p>
            <button type="button" className="mt-2 font-mono text-xs text-pipe underline" onClick={() => setOpen(null)}>Закрыть</button>
          </div>
        )}
      </div>
      <p className="mt-2 text-sm text-ink-2">У каждого бизнеса своя проводка — под свои процессы. Нажмите на точку, чтобы узнать, что может быть не так.</p>
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {[0, ...wirings.map((_, k) => k + 1)].map((k) => <span key={k} className={`h-1.5 flex-1 ${k === step ? (k ? "bg-pipe" : "bg-loss") : "bg-line"}`} />)}
      </div>
    </figure>
  );
}
