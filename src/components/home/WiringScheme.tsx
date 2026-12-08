"use client";
import { useEffect, useState } from "react";
import { C, Pipe, Flange, Drop } from "../svg/pipe";
import { channels, nodes, bizTypes, type Entity } from "@/content/pipes";

/*
  Первый экран: системы бизнеса и трубы-каналы заявок справа (сторона клиента).
  Цикл: разобрано → за 2 с системы встают на места проводки конкретного типа бизнеса → держится → за 2 с разбирается → следующий тип.
  Проводка читается слева направо: ресурсы → переработка → продукт/услуга → клиент; ниже — деньги и поддержка.
  Соединяются только соседние системы, каналы входят в правую колонку сбоку — трубы не пересекаются.
*/
const W = 440, H = 460, BW = 76, BH = 30, STUB = 68, MOVE = 2000;
const COLS = [44, 132, 220, 308], ROWS = [120, 205, 290];
const RIGHT = COLS[3] + BW / 2, LANES = [356, 365];
/** Аналитика в собранной схеме — полоса во всю ширину под всеми системами */
const BAR = { left: COLS[0] - BW / 2, y: 385 }, BAR_W = RIGHT - BAR.left;

/** Разобранное состояние: 4×4 с небольшим разбросом */
const jitter = [[-3, 5], [3, -6], [-2, 7], [3, 5], [-3, -5], [2, -7]];
const scattered = new Map(nodes.map((n, i) => {
  const [jx, jy] = jitter[i % jitter.length];
  return [n.id, [COLS[i % 4] + jx, 100 + Math.floor(i / 4) * 80 + jy] as [number, number]];
}));
const cellPos = ([c, r]: [number, number]): [number, number] => [COLS[c], ROWS[r]];

/** Труба между соседними системами: от края до края */
function edgePath([ax, ay]: [number, number], [bx, by]: [number, number]) {
  if (ay === by) { const [l, r] = ax < bx ? [ax, bx] : [bx, ax]; return `M${l + BW / 2} ${ay} H${r - BW / 2}`; }
  const [t, b] = ay < by ? [ay, by] : [by, ay]; return `M${ax} ${t + BH / 2} V${b - BH / 2}`;
}

/** Каналы: каждая группа (по системе-цели) — свой вертикальный коллектор у правого края, вход в бок системы */
function channelPaths(ids: string[], target: (id: string) => string, pos: (id: string) => [number, number]) {
  const targets = [...new Set(ids.map(target))];
  return ids.map((id) => {
    const c = channels.find((x) => x.id === id)!, [, ty] = pos(target(id)), lane = LANES[targets.indexOf(target(id))] ?? LANES[0];
    return { id, d: `M${W - STUB} ${c.at} H${lane} V${ty} H${RIGHT}` };
  });
}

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

type Phase = "apart" | "join" | "together" | "split";
const next: Record<Phase, [Phase, number]> = { apart: ["join", 1500], join: ["together", MOVE], together: ["split", 3500], split: ["apart", MOVE] };

export function WiringScheme() {
  const [t, setT] = useState(0);
  const [phase, setPhase] = useState<Phase>("apart");
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => {
    if (open) return; // пауза, пока открыта подсказка
    const [to, ms] = next[phase];
    const id = setTimeout(() => { setPhase(to); if (to === "apart") setT((v) => (v + 1) % bizTypes.length); }, ms);
    return () => clearTimeout(id);
  }, [phase, open]);

  const biz = bizTypes[t];
  const placed = phase === "join" || phase === "together";
  const order = Object.keys(biz.grid);
  const pos = (id: string): [number, number] =>
    placed && id === "an" ? [BAR.left + BAR_W / 2, BAR.y] : placed && biz.grid[id] ? cellPos(biz.grid[id]) : scattered.get(id)!;
  const inChain = new Set([...order, "an"]), linked = new Set(biz.channels);
  const edges = phase === "together" ? biz.edges : [];
  /** Из каждой колонки — труба вниз, в аналитику */
  const drops = phase === "together" ? COLS.flatMap((x, c) => {
    const rows = Object.values(biz.grid).filter(([cc]) => cc === c).map(([, r]) => r);
    return rows.length ? [`M${x} ${ROWS[Math.max(...rows)] + BH / 2} V${BAR.y - BH / 2}`] : [];
  }) : [];
  const all: Entity[] = [...channels, ...nodes];
  const info = open ? all.find((e) => e.id === open)! : null;
  const dotAt = (e: Entity): [number, number] => {
    const c = channels.find((x) => x.id === e.id);
    if (c) return [W - STUB / 2, c.at];
    const [x, y] = pos(e.id), w = placed && e.id === "an" ? BAR_W : BW; return [x + w / 2 - 5, y - BH / 2];
  };
  const toggle = (id: string) => setOpen(open === id ? null : id);
  const [ix, iy] = info ? dotAt(info) : [0, 0];
  const state = phase === "apart" ? "Не соединено" : phase === "split" ? "Разбираем" : `${biz.title}`;

  return (
    <figure className="relative border-2 border-pipe bg-paper p-3 sm:p-5">
      <figcaption className="flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-2">
        <span>Проводка бизнеса</span>
        <span className={placed ? "text-data-ink" : "text-loss-ink"}>{state}</span>
      </figcaption>
      <p className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-pipe">
        {placed ? <>Проводка: {biz.title.toLowerCase()} <span className="text-base font-semibold text-ink-2">· {biz.examples}</span></> : "Соединены ли ваши трубы?"}
      </p>
      <div className="relative mt-1">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img"
          aria-label={placed ? `Проводка для типа «${biz.title}»: ${[...order, "an"].map((id) => nodes.find((n) => n.id === id)!.title).join(", ")}.`
            : `Каналы ${channels.map((c) => c.title).join(", ")} и системы ${nodes.map((n) => n.title).join(", ")} не соединены.`}>
          {/* Трубы между системами и от каналов */}
          {edges.map(([a, b]) => <g key={t + a + b} className="scheme-in"><Pipe d={edgePath(pos(a), pos(b))} size={9} slow /></g>)}
          {drops.map((d) => <g key={t + d} className="scheme-in"><Pipe d={d} size={9} slow /></g>)}
          {phase === "together" && (
            <g key={"ch" + t} className="scheme-in">
              <PipeBundle size={6} paths={channelPaths(biz.channels, () => biz.hub ?? "crm", pos)} />
            </g>
          )}

          {channels.map((c) => {
            const on = phase === "together" && linked.has(c.id);
            return (
              <g key={c.id}>
                <Pipe d={`M${W} ${c.at} H${W - STUB}`} size={11} flow={on} />
                <Flange x={W - STUB} y={c.at} size={11} />
                {!on && <Drop x={W - STUB - 4} y={c.at + 8} s={0.5} className="drip" />}
                <text x={W - STUB + 4} y={c.at - 11} fontSize={c.title.length > 9 ? 8.5 : 10} fontWeight={700} fill="var(--color-ink)">{c.title}</text>
              </g>
            );
          })}

          {nodes.map((n) => {
            const [x, y] = pos(n.id), dim = placed && !inChain.has(n.id), w = placed && n.id === "an" ? BAR_W : BW;
            return (
              <g key={n.id} className="wiring-node" style={{ transform: `translate(${x}px, ${y}px)`, opacity: dim ? 0 : 1 }}>
                <rect x={0} y={-BH / 2} height={BH} fill={C.paper} stroke={C.pipe} strokeWidth={2.5}
                  style={{ width: w, transform: `translateX(${-w / 2}px)`, transition: "width 2s ease-in-out, transform 2s ease-in-out" }} />
                <text y={n.sub && (n.id !== "an" || placed) ? -1 : 4} textAnchor="middle" fontSize={n.title.length > 11 ? 9 : n.sub || n.title.length > 10 ? 10 : 11} fontWeight={700} fill="var(--color-pipe)">{n.title}</text>
                {n.sub && (n.id !== "an" || placed) && <text y={10} textAnchor="middle" fontSize={9} fill={C.ink2}>{n.sub}</text>}
              </g>
            );
          })}

          {all.map((e) => {
            const [x, y] = dotAt(e);
            const hidden = placed && nodes.some((n) => n.id === e.id) && !inChain.has(e.id);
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
        {bizTypes.map((b, k) => <span key={b.id} className={`h-1.5 flex-1 ${k === t ? "bg-pipe" : "bg-line"}`} />)}
      </div>
    </figure>
  );
}
