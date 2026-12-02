"use client";
import { useState } from "react";
import { C, Pipe } from "./svg/pipe";
import { cn } from "./ui/cn";

/*
  BPMN-схема, нарисованная трубопроводом.
  Нотация BPMN: дорожки участников, стартовое событие (вход), задачи, шлюз-развилка
  (тройник с задвижкой), конечное событие (выход). Потоки — трубы.
  Десктоп: процесс слева направо, дорожки — горизонтальные полосы.
  Мобильный: та же схема транспонирована — сверху вниз, дорожки — колонки.
*/

export type BNode = { id: string; type: "start" | "task" | "gateway" | "end"; label: string; lane: number; col: number; lost?: boolean };
export type BFlow = { from: string; to: string; label?: string; leak?: { title: string; text: string } };

type Geo = { along: number; across: number; head: number; taskW: number; taskH: number; font: number; chars: number };
const H: Geo = { along: 150, across: 120, head: 44, taskW: 118, taskH: 58, font: 13, chars: 14 };
const V: Geo = { along: 112, across: 118, head: 34, taskW: 104, taskH: 56, font: 13, chars: 12 };

function wrap(s: string, n: number) {
  const out: string[] = []; let cur = "";
  for (const w of s.split(" ")) {
    if ((cur + " " + w).trim().length > n && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
}

function Diagram({ lanes, nodes, flows, vertical, tobe, open, setOpen, uid }: {
  lanes: string[]; nodes: BNode[]; flows: BFlow[]; vertical: boolean; tobe: boolean;
  open: number | null; setOpen: (i: number | null) => void; uid: string;
}) {
  const g = vertical ? V : H;
  const cols = Math.max(...nodes.map((n) => n.col)) + 1;
  // along = направление процесса, across = дорожки
  const pos = (n: BNode) => {
    const a = g.head + n.col * g.along + g.along / 2;
    const c = n.lane * g.across + g.across / 2;
    return vertical ? { x: c, y: a } : { x: a, y: c };
  };
  const W = vertical ? lanes.length * g.across : g.head + cols * g.along;
  const Ht = vertical ? g.head + cols * g.along : lanes.length * g.across;
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  type R = { d: string; leak: { x: number; y: number }; label: { x: number; y: number; anchor: "start" | "middle" | "end" } };
  const route = (f: BFlow): R => {
    const a = pos(byId[f.from]), b = pos(byId[f.to]);
    const gw = byId[f.from].type === "gateway";
    if (!vertical) {
      if (a.y === b.y) return { d: `M${a.x} ${a.y} H${b.x}`, leak: { x: (a.x + b.x) / 2, y: a.y }, label: { x: a.x + 30, y: a.y - 14, anchor: "start" } };
      const xm = gw ? a.x : (a.x + b.x) / 2;
      const off = byId[f.to].type === "task" ? g.taskW / 2 + 10 : 26;
      return { d: `M${a.x} ${a.y} H${xm} V${b.y} H${b.x}`, leak: { x: xm, y: (a.y + b.y) / 2 },
        label: { x: b.x - off, y: b.y - 14, anchor: "end" } };
    }
    if (a.x === b.x) return { d: `M${a.x} ${a.y} V${b.y}`, leak: { x: a.x, y: (a.y + b.y) / 2 }, label: { x: a.x + 14, y: a.y + 44, anchor: "start" } };
    const ym = gw ? a.y : (a.y + b.y) / 2;
    return { d: `M${a.x} ${a.y} V${ym} H${b.x} V${b.y}`, leak: { x: (a.x + b.x) / 2, y: ym },
      label: { x: b.x + 12, y: b.y - (byId[f.to].type === "task" ? g.taskH / 2 + 10 : 26), anchor: "start" } };
  };
  const routes = flows.map(route);

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${Ht}`} className="h-auto w-full" role="img"
        aria-label={`Схема процесса: ${nodes.map((n) => n.label).join(" → ")}`}>
        {/* Дорожки */}
        {lanes.map((l, i) => vertical ? (
          <g key={l}>
            {i > 0 && <path d={`M${i * g.across} 0 V${Ht}`} stroke="var(--color-line)" strokeWidth={1.5} />}
            <text x={i * g.across + g.across / 2} y={20} textAnchor="middle" fontFamily={C.mono} fontSize={11} fill={C.ink2}>{l.toUpperCase()}</text>
          </g>
        ) : (
          <g key={l}>
            {i > 0 && <path d={`M0 ${i * g.across} H${W}`} stroke="var(--color-line)" strokeWidth={1.5} />}
            <text transform={`translate(22 ${i * g.across + g.across / 2}) rotate(-90)`} textAnchor="middle" fontFamily={C.mono} fontSize={11} fill={C.ink2}>{l.toUpperCase()}</text>
          </g>
        ))}
        {vertical ? <path d={`M0 ${g.head - 8} H${W}`} stroke="var(--color-pipe)" strokeWidth={1.5} />
          : <path d={`M${g.head - 8} 0 V${Ht}`} stroke="var(--color-pipe)" strokeWidth={1.5} />}

        {/* Трубы */}
        {routes.map((r, i) => <Pipe key={i} d={r.d} size={16} tone={tobe ? "data" : "pipe"} />)}
        {flows.map((f, i) => f.label && (
          <text key={`l${i}`} x={routes[i].label.x} y={routes[i].label.y}
            textAnchor={routes[i].label.anchor} fontFamily={C.mono} fontSize={11} fill={C.pipe}>{f.label}</text>
        ))}

        {/* Узлы */}
        {nodes.map((n) => {
          const { x, y } = pos(n);
          if (n.type === "task") {
            const lines = wrap(n.label, g.chars);
            return (
              <g key={n.id}>
                <rect x={x - g.taskW / 2} y={y - g.taskH / 2} width={g.taskW} height={g.taskH} rx={8} fill={C.paper} stroke={C.pipe} strokeWidth={2.5} />
                {/* фланцы на входе и выходе */}
                {vertical
                  ? <><rect x={x - 14} y={y - g.taskH / 2 - 4} width={28} height={6} fill={C.pipe} /><rect x={x - 14} y={y + g.taskH / 2 - 2} width={28} height={6} fill={C.pipe} /></>
                  : <><rect x={x - g.taskW / 2 - 4} y={y - 14} width={6} height={28} fill={C.pipe} /><rect x={x + g.taskW / 2 - 2} y={y - 14} width={6} height={28} fill={C.pipe} /></>}
                {lines.map((t, k) => (
                  <text key={k} x={x} y={y + (k - (lines.length - 1) / 2) * (g.font + 3) + 4} textAnchor="middle" fontSize={g.font} fontWeight={600} fill="var(--color-ink)">{t}</text>
                ))}
              </g>
            );
          }
          if (n.type === "gateway") return (
            <g key={n.id}>
              <path d={`M${x} ${y - 24} L${x + 24} ${y} L${x} ${y + 24} L${x - 24} ${y}Z`} fill={C.paper} stroke={C.pipe} strokeWidth={2.5} />
              <path d={`M${x - 8} ${y - 8} L${x + 8} ${y + 8} M${x + 8} ${y - 8} L${x - 8} ${y + 8}`} stroke={C.pipe} strokeWidth={2.5} />
              {(() => {
                const left = !vertical || n.lane === lanes.length - 1;
                const tx = left ? x - 28 : x + 28;
                return (
                  <text x={tx} y={y - 32} textAnchor={left ? "end" : "start"} fontSize={12} fontWeight={600} fill="var(--color-ink)">
                    {wrap(n.label, 12).map((t, k) => <tspan key={k} x={tx} dy={k ? 14 : 0}>{t}</tspan>)}
                  </text>
                );
              })()}
            </g>
          );
          const end = n.type === "end";
          const color = n.lost ? C.loss : C.pipe;
          return (
            <g key={n.id}>
              <circle cx={x} cy={y} r={17} fill={C.paper} stroke={color} strokeWidth={end ? 5 : 2} />
              {!end && <circle cx={x} cy={y} r={11} fill="none" stroke={color} strokeWidth={1.5} />}
              {n.lost && <path d={`M${x} ${y - 7}c2 3 4 5 4 7a4 4 0 0 1-8 0c0-2 2-4 4-7Z`} fill={C.loss} />}
              {(() => {
                // на мобильном у старта труба уходит вниз → подпись сбоку; у финиша трубы снизу нет → подпись под кружком
                const side = vertical && !end;
                const left = side && n.lane === lanes.length - 1 && lanes.length > 1;
                const tx = side ? (left ? x - 24 : x + 24) : x;
                const lines = wrap(n.label, side ? 11 : 16);
                return (
                  <text x={tx} y={side ? y + 4 - (lines.length - 1) * 7 : y + 34} textAnchor={side ? (left ? "end" : "start") : "middle"}
                    fontSize={12} fontWeight={600} fill={n.lost ? C.lossInk : "var(--color-ink)"}>
                    {lines.map((t, k) => <tspan key={k} x={tx} dy={k ? 14 : 0}>{t}</tspan>)}
                  </text>
                );
              })()}
            </g>
          );
        })}

        {/* Протечки */}
        {flows.map((f, i) => f.leak && (
          <g key={`k${i}`} role="button" tabIndex={0} aria-expanded={open === i} aria-label={`Протечка: ${f.leak.title}`}
            className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-[var(--color-data-ink)]"
            onClick={() => setOpen(open === i ? null : i)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(open === i ? null : i); } }}>
            <circle cx={routes[i].leak.x} cy={routes[i].leak.y} r={15} fill={open === i ? "var(--color-paper-2)" : C.paper} stroke={C.loss} strokeWidth={2.5} />
            <path className="drip" d={`M${routes[i].leak.x} ${routes[i].leak.y - 8}c3 4 5 6 5 8.5a5 5 0 0 1-10 0c0-2.5 2-4.5 5-8.5Z`} fill={C.loss} />
          </g>
        ))}
      </svg>

      {open !== null && flows[open]?.leak && (
        <div id={`${uid}-pop`} role="status"
          className="absolute z-10 w-60 border-2 border-loss bg-paper p-3 text-sm shadow-[4px_4px_0_var(--color-line)]"
          style={{
            left: `clamp(0px, calc(${(routes[open].leak.x / W) * 100}% - 7.5rem), calc(100% - 15rem))`,
            top: `calc(${(routes[open].leak.y / Ht) * 100}% + 22px)`,
          }}>
          <p className="font-semibold text-loss-ink">{flows[open].leak!.title}</p>
          <p className="mt-1 text-ink-2">{flows[open].leak!.text}</p>
          <button type="button" className="mt-2 font-mono text-xs text-pipe underline" onClick={() => setOpen(null)}>Закрыть</button>
        </div>
      )}
    </div>
  );
}

export function BpmnPipe({ title, lanes, nodes, flows, variant = "asis" }: {
  title: string; lanes: string[]; nodes: BNode[]; flows: BFlow[]; variant?: "asis" | "tobe";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const tobe = variant === "tobe";
  const uid = `${variant}-${title}`.replace(/\s+/g, "-");
  const props = { lanes, nodes, flows, tobe, open, setOpen, uid };
  return (
    <figure className="border border-line bg-paper p-3 sm:p-6">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className={cn("font-mono text-xs uppercase tracking-widest", tobe ? "text-data-ink" : "text-loss-ink")}>
          {tobe ? "TO-BE · как должно быть" : "AS-IS · как сейчас"}
        </span>
        <span className="font-semibold text-pipe">{title}</span>
      </figcaption>
      <div className="mt-4 md:hidden"><Diagram {...props} vertical /></div>
      <div className="mt-6 hidden md:block"><Diagram {...props} vertical={false} /></div>
      {flows.some((f) => f.leak) && <p className="mt-4 font-mono text-xs text-ink-2">Нажмите на каплю, чтобы увидеть, где течёт.</p>}
    </figure>
  );
}
