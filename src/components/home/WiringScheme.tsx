"use client";
import { useEffect, useState } from "react";
import { C, Pipe, Flange, Drop } from "../svg/pipe";
import { channels, nodes, bizTypes, type BizType, type Edge, type Entity } from "@/content/pipes";

/*
  Первый экран: системы бизнеса и трубы-каналы заявок справа (сторона клиента).
  Цикл без остановки: разобрано → схема типа 1 → типа 2 → … → снова разобрано; переход между состояниями — 2 с.
  Кнопка «Пауза» останавливает схему на текущем состоянии; также она стоит, пока открыта подсказка.
  Раскладка каждого типа — с доски Miro владелицы: поток слева направо, полосы (учётная система, аналитика) собирают данные.
*/
const W = 448, H = 400, BW = 72, BH = 30, STUB = 68, MOVE = 2000;
const COLS = [44, 132, 220, 308, 408], ROWS = [70, 145, 220, 295, 370];
const LANE = 362, BAR_L = COLS[0] - BW / 2, BAR_W = COLS[3] + BW / 2 - BAR_L;
type P = [number, number];

/** Разобранное состояние: 4 колонки, с небольшим разбросом */
const jitter = [[-3, 5], [3, -6], [-2, 7], [3, 5], [-3, -5], [2, -7]];
const scattered = new Map(nodes.map((n, i) => {
  const [jx, jy] = jitter[i % jitter.length];
  return [n.id, [COLS[i % 4] + jx, 45 + Math.floor(i / 4) * 72 + jy] as P];
}));

/** Несколько труб, сходящихся в коллектор: сначала все стенки, потом просветы — чтобы стыки были чистыми */
function PipeBundle({ paths, size }: { paths: { id: string; d: string }[]; size: number }) {
  return (
    <g fill="none" strokeLinejoin="round">
      {paths.map((p) => <path key={"w" + p.id} d={p.d} stroke={C.pipe} strokeWidth={size} />)}
      {paths.map((p) => <path key={"l" + p.id} d={p.d} stroke={C.paper} strokeWidth={size * 0.62} />)}
      {paths.map((p) => <path key={"f" + p.id} d={p.d} stroke={C.data} strokeWidth={2} className="flow" opacity={0.8} style={{ animationDuration: "6s" }} />)}
    </g>
  );
}

/** Геометрия собранной схемы конкретного типа */
function layout(biz: BizType) {
  const isBar = (id: string) => biz.bars[id] !== undefined;
  const at = (id: string): P => isBar(id) ? [BAR_L + BAR_W / 2, ROWS[biz.bars[id]]] : [COLS[biz.grid[id][0]], ROWS[biz.grid[id][1]]];
  const taken = (c: number, r: number) => Object.values(biz.grid).some(([cc, rr]) => cc === c && rr === r);
  const edge = ([a, b, col]: Edge): string => {
    const [ax, ay] = at(a), [bx, by] = at(b);
    if (isBar(a) && isBar(b)) { const x = COLS[col ?? 1], [t, u] = ay < by ? [ay, by] : [by, ay]; return `M${x} ${t + BH / 2} V${u - BH / 2}`; }
    if (isBar(a) || isBar(b)) {
      const [nx, ny, ry] = isBar(a) ? [bx, by, ay] : [ax, ay, by];
      return ry > ny ? `M${nx} ${ny + BH / 2} V${ry - BH / 2}` : `M${nx} ${ny - BH / 2} V${ry + BH / 2}`;
    }
    if (ay === by) {
      const [ca, cb] = [biz.grid[a][0], biz.grid[b][0]], [lo, hi] = ca < cb ? [ca, cb] : [cb, ca];
      const blocked = Array.from({ length: hi - lo - 1 }, (_, k) => lo + 1 + k).some((c) => taken(c, biz.grid[a][1]));
      if (blocked) { const top = ay - BH / 2; return `M${ax} ${top} V${top - 12} H${bx} V${top}`; }
      const [l, r] = ax < bx ? [ax, bx] : [bx, ax]; return `M${l + BW / 2} ${ay} H${r - BW / 2}`;
    }
    if (ax === bx) { const [t, u] = ay < by ? [ay, by] : [by, ay]; return `M${ax} ${t + BH / 2} V${u - BH / 2}`; }
    const s = bx > ax ? 1 : -1; return `M${ax + s * BW / 2} ${ay} H${bx} V${by + (by > ay ? -BH / 2 : BH / 2)}`;
  };
  // каналы: по целям; стабы стоят у своей системы, сходятся в коллектор и входят в её правый бок
  const groups = new Map<string, string[]>();
  Object.entries(biz.channels).forEach(([c, tg]) => groups.set(tg, [...(groups.get(tg) ?? []), c]));
  const chanY = new Map<string, number>(), chanPaths: { id: string; d: string }[] = [];
  for (const [tg, list] of groups) {
    const [tx, ty] = at(tg);
    list.forEach((c, k) => {
      const y = ty + (k - (list.length - 1) / 2) * 34;
      chanY.set(c, y);
      chanPaths.push({ id: c, d: `M${W - STUB} ${y} H${LANE} V${ty} H${tx + BW / 2}` });
    });
  }
  return { at, isBar, edge, chanY, chanPaths };
}

/** Сколько держится каждое состояние: разобранное короче, собранная схема — дольше */
const HOLD_APART = 1500, HOLD_TYPE = 3500;

export function WiringScheme() {
  // шаг 0 — разобрано, шаги 1…N — собранные схемы типов; после последнего — снова разобрано
  const [step, setStep] = useState(0);
  const [moving, setMoving] = useState(false);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    if (open || paused) return; // стоп: открыта подсказка или нажата пауза
    const ms = moving ? MOVE : step === 0 ? HOLD_APART : HOLD_TYPE;
    const id = setTimeout(() => {
      if (moving) setMoving(false);
      else { setStep((v) => (v + 1) % (bizTypes.length + 1)); setMoving(true); }
    }, ms);
    return () => clearTimeout(id);
  }, [step, moving, open, paused]);

  const t = Math.max(step - 1, 0), biz = bizTypes[t];
  const placed = step > 0, together = placed && !moving;
  const L = layout(biz);
  const order = [...Object.keys(biz.grid), ...Object.keys(biz.bars)];
  const inChain = new Set(order), linked = new Set(Object.keys(biz.channels));
  const pos = (id: string): P => (placed && inChain.has(id) ? L.at(id) : scattered.get(id)!);
  const width = (id: string) => (placed && L.isBar(id) ? BAR_W : BW);
  const chanAt = (id: string) => (placed && L.chanY.has(id) ? L.chanY.get(id)! : channels.find((c) => c.id === id)!.at);
  const edges = together ? biz.edges : [];
  const all: Entity[] = [...channels, ...nodes];
  const info = open ? all.find((e) => e.id === open)! : null;
  const dotAt = (e: Entity): [number, number] => {
    const c = channels.find((x) => x.id === e.id);
    if (c) return [W - STUB / 2, chanAt(c.id)];
    const [x, y] = pos(e.id); return [x + width(e.id) / 2 - 5, y - BH / 2];
  };
  const toggle = (id: string) => setOpen(open === id ? null : id);
  const [ix, iy] = info ? dotAt(info) : [0, 0];
  const state = !placed ? (moving ? "Разбираем" : "Не соединено") : moving ? "Собираем" : biz.title;

  return (
    <figure className="relative border-2 border-pipe bg-paper p-3 sm:p-5">
      <figcaption className="flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-2">
        <span>Проводка бизнеса</span>
        <span className="flex items-center gap-3">
          <span className={placed ? "text-data-ink" : "text-loss-ink"}>{state}</span>
          <button type="button" onClick={() => setPaused((v) => !v)} aria-pressed={paused}
            className="inline-flex min-h-8 items-center gap-1.5 border border-pipe px-2 font-mono text-[11px] uppercase tracking-widest text-pipe hover:bg-pipe hover:text-paper">
            <svg aria-hidden viewBox="0 0 10 10" className="h-2.5 w-2.5 fill-current">
              {paused ? <path d="M1 0 L9 5 L1 10Z" /> : <path d="M1 0 H4 V10 H1Z M6 0 H9 V10 H6Z" />}
            </svg>
            {paused ? "Дальше" : "Пауза"}
          </button>
        </span>
      </figcaption>
      <p className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-pipe">
        {placed ? <>Проводка: {biz.title.toLowerCase()} <span className="text-base font-semibold text-ink-2">· {biz.examples}</span></> : "Соединены ли ваши трубы?"}
      </p>
      <div className="relative mt-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img"
          aria-label={placed ? `Проводка для типа «${biz.title}»: ${order.map((id) => nodes.find((n) => n.id === id)!.title).join(", ")}.`
            : `Каналы ${channels.map((c) => c.title).join(", ")} и системы ${nodes.map((n) => n.title).join(", ")} не соединены.`}>
          {/* Трубы между системами и от каналов */}
          {edges.map((e) => <g key={t + e.join("-")} className="scheme-in"><Pipe d={L.edge(e)} size={9} slow /></g>)}
          {together && (
            <g key={"ch" + t} className="scheme-in"><PipeBundle size={6} paths={L.chanPaths} /></g>
          )}

          {channels.map((c) => {
            const on = together && linked.has(c.id), hide = placed && !linked.has(c.id);
            return (
              <g key={c.id} className="wiring-node" style={{ transform: `translateY(${chanAt(c.id)}px)`, opacity: hide ? 0 : 1 }}>
                <Pipe d={`M${W} 0 H${W - STUB}`} size={11} flow={on} />
                <Flange x={W - STUB} y={0} size={11} />
                {!on && <Drop x={W - STUB - 4} y={8} s={0.5} className="drip" />}
                <text x={W - STUB + 4} y={-11} fontSize={c.title.length > 9 ? 8.5 : 10} fontWeight={700} fill="var(--color-ink)">{c.title}</text>
              </g>
            );
          })}

          {nodes.map((n) => {
            const [x, y] = pos(n.id), dim = placed && !inChain.has(n.id), w = width(n.id), bar = placed && L.isBar(n.id);
            return (
              <g key={n.id} className="wiring-node" style={{ transform: `translate(${x}px, ${y}px)`, opacity: dim ? 0 : 1 }}>
                <rect x={0} y={-BH / 2} height={BH} fill={C.paper} stroke={C.pipe} strokeWidth={2.5}
                  style={{ width: w, transform: `translateX(${-w / 2}px)`, transition: "width 2s ease-in-out, transform 2s ease-in-out" }} />
                <text y={n.sub && (n.id !== "an" || bar) ? -1 : 4} textAnchor="middle" fontSize={n.title.length > 11 ? 9 : n.sub || n.title.length > 10 ? 10 : 11} fontWeight={700} fill="var(--color-pipe)">{n.title}</text>
                {n.sub && (n.id !== "an" || bar) && <text y={10} textAnchor="middle" fontSize={9} fill={C.ink2}>{n.sub}</text>}
              </g>
            );
          })}

          {all.map((e) => {
            const [x, y] = dotAt(e);
            const hidden = placed && (nodes.some((n) => n.id === e.id) ? !inChain.has(e.id) : !linked.has(e.id));
            if (hidden) return null;
            return (
              <g key={e.id} className="wiring-node" style={{ transform: `translate(${x}px, ${y}px)` }}
                role="button" tabIndex={0} aria-expanded={open === e.id} aria-label={`${e.title}: как должно быть и что может быть не так`}
                onClick={() => toggle(e.id)}
                onKeyDown={(k) => { if (k.key === "Enter" || k.key === " ") { k.preventDefault(); toggle(e.id); } }}>
                <circle r={15} fill="transparent" />
                <circle r={7} fill={open === e.id ? C.loss : C.paper} stroke={C.loss} strokeWidth={2} />
                <path d="M-3.5 0 H3.5 M0 -3.5 V3.5" stroke={open === e.id ? C.paper : C.loss} strokeWidth={1.8} />
              </g>
            );
          })}
        </svg>
        {info && (
          <div role="status" className="absolute z-10 w-64 border-2 border-pipe bg-paper p-3 text-sm shadow-[4px_4px_0_var(--color-line)]"
            style={{ left: `clamp(0px, calc(${(ix / W) * 100}% - 8rem), calc(100% - 16rem))`, top: `calc(${(iy / H) * 100}% + 14px)` }}>
            <p className="font-bold text-pipe">{info.title}{"sub" in info && info.sub ? ` ${info.sub}` : ""}</p>
            <p className="font-mono text-[11px] text-ink-2">{info.what}</p>
            <p className="mt-2"><span className="font-mono text-[11px] uppercase text-data-ink">Как должно быть</span><br />{info.good}</p>
            <p className="mt-2"><span className="font-mono text-[11px] uppercase text-loss-ink">Что может быть не так</span><br />{info.bad}</p>
            <button type="button" className="mt-2 font-mono text-xs text-pipe underline" onClick={() => setOpen(null)}>Закрыть</button>
          </div>
        )}
      </div>

      {/* Боли — на виду, без нажатий */}
      <div className="mt-2 border-t border-line pt-3" aria-live="polite">
        <p className="font-mono text-[11px] uppercase tracking-widest text-loss-ink">Где обычно течёт · {biz.title}</p>
        <ul key={biz.id} className="scheme-in mt-2 grid gap-1.5 text-sm text-ink">
          {biz.pains.map((p) => <li key={p} className="flex gap-2"><span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-loss" />{p}</li>)}
        </ul>
      </div>
      <p className="mt-3 text-sm text-ink-2">У каждого бизнеса своя проводка — под свои процессы. Схемы — примеры, а не готовые решения.</p>
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {bizTypes.map((b, k) => <span key={b.id} className={`h-1.5 flex-1 ${placed && k === t ? "bg-pipe" : "bg-line"}`} />)}
      </div>
    </figure>
  );
}
