"use client";
import { useEffect, useState } from "react";
import { C, Pipe, Flange, Drop } from "../svg/pipe";
import { channels, nodes, bizTypes, type Channel, type Entity } from "@/content/pipes";

/*
  Первый экран: трубы-каналы по краям, системы в середине.
  Цикл: разобрано → за 2 с системы выстраиваются в проводку конкретного типа бизнеса → держится → за 2 с разбирается → следующий тип.
  У каждой трубы и системы — точка с текстом «как должно быть / что может быть не так»; боли типа бизнеса видны под схемой.
*/
const W = 440, H = 480, BW = 76, BH = 30, STUB = 62, MOVE = 2000;
const COLS = [125, 220, 315];
/** В собранной схеме колонки чуть сдвинуты к центру — по краям остаются «коридоры» для труб от каналов */
const ACOLS = [130, 220, 310];

/** Разобранное состояние: 6 рядов по 3, с небольшим разбросом */
const jitter = [[-3, 5], [3, -6], [-2, 7], [3, 5], [-3, -5], [2, -7]];
const scattered = new Map(nodes.map((n, i) => {
  const [jx, jy] = jitter[i % jitter.length];
  return [n.id, [COLS[i % 3] + jx, 75 + Math.floor(i / 3) * 70 + jy] as [number, number]];
}));
/** Собранное состояние: цепочка «змейкой» по 3 в ряд — соседние системы соединены прямыми трубами */
function assembled(chain: string[]) {
  const rows = Math.ceil(chain.length / 3), y0 = H / 2 - ((rows - 1) * 84) / 2;
  return new Map(chain.map((id, i) => {
    const r = Math.floor(i / 3), c = r % 2 ? 2 - (i % 3) : i % 3;
    return [id, [ACOLS[c], y0 + r * 84] as [number, number]];
  }));
}

function end(c: Channel): [number, number] {
  return c.side === "left" ? [STUB + 4, c.at] : [W - STUB - 4, c.at];
}
/**
  Трубы от каналов без пересечений: каждая идёт по своему вертикальному коридору у края и входит в бок системы.
  Если система не у этого края — труба идёт поверх верхнего ряда и входит сверху.
  Чем дальше канал от системы, тем ближе к схеме его коридор — так трубы не перекрещиваются.
*/
function channelRoutes(ids: string[], target: (id: string) => string, pos: (id: string) => [number, number]) {
  const out: { id: string; d: string }[] = [];
  const top = Math.min(...[...new Set(ids.map(target))].map((t) => pos(t)[1])) - 45;
  for (const side of ["left", "right"] as const) {
    const sideCh = ids.map((id) => channels.find((c) => c.id === id)!).filter((c) => c.side === side);
    const s = side === "left" ? 1 : -1, edge = side === "left" ? 0 : W;
    // по целям: в бок — если цель в крайней колонке со стороны канала
    const groups = new Map<string, Channel[]>();
    sideCh.forEach((c) => groups.set(target(c.id), [...(groups.get(target(c.id)) ?? []), c]));
    let lane = 0;
    for (const [t, list] of groups) {
      const [tx, ty] = pos(t);
      const sideEntry = side === "left" ? tx === ACOLS[0] : tx === ACOLS[2];
      const byAt = [...list].sort((a, b) => a.at - b.at);
      const byDist = [...list].sort((a, b) => Math.abs(a.at - ty) - Math.abs(b.at - ty));
      for (const c of list) {
        const x0 = edge + s * (STUB + 4);
        const cx = edge + s * (72 + 7 * (lane + byDist.indexOf(c)));
        if (sideEntry) {
          const ey = ty + (byAt.indexOf(c) - (list.length - 1) / 2) * 8;
          out.push({ id: c.id, d: `M${x0} ${c.at} H${cx} V${ey} H${tx - s * (BW / 2)}` });
        } else {
          out.push({ id: c.id, d: `M${x0} ${c.at} H${cx} V${top} H${tx} V${ty - BH / 2}` });
        }
      }
      lane += list.length;
    }
  }
  return out;
}
function curve([ax, ay]: [number, number], [bx, by]: [number, number]) {
  if (Math.abs(bx - ax) >= Math.abs(by - ay)) { const m = (ax + bx) / 2; return `M${ax} ${ay} C${m} ${ay} ${m} ${by} ${bx} ${by}`; }
  const m = (ay + by) / 2; return `M${ax} ${ay} C${ax} ${m} ${bx} ${m} ${bx} ${by}`;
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
  const target = assembled(biz.chain);
  const pos = (id: string) => (placed && target.get(id)) || scattered.get(id)!;
  const inChain = new Set(biz.chain), linked = new Set(biz.channels);
  const edges = phase === "together" ? biz.chain.slice(1).map((id, i) => [biz.chain[i], id]) : [];
  const all: Entity[] = [...channels, ...nodes];
  const info = open ? all.find((e) => e.id === open)! : null;
  const dotAt = (e: Entity): [number, number] => {
    const c = channels.find((x) => x.id === e.id);
    if (c) return [c.side === "left" ? STUB / 2 : W - STUB / 2, c.at];
    const [x, y] = pos(e.id); return [x + BW / 2, y - BH / 2];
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
          aria-label={placed ? `Проводка для типа «${biz.title}»: ${biz.chain.map((id) => nodes.find((n) => n.id === id)!.title).join(" → ")}.`
            : `Каналы ${channels.map((c) => c.title).join(", ")} и системы ${nodes.map((n) => n.title).join(", ")} не соединены.`}>
          {/* Трубы между системами и от каналов */}
          {edges.map(([a, b]) => <g key={t + a + b} className="scheme-in"><Pipe d={curve(pos(a), pos(b))} size={9} slow /></g>)}
          {phase === "together" && channelRoutes(biz.channels, (id) => biz.links?.[id] ?? biz.chain[0], pos).map((r) => (
            <g key={t + r.id} className="scheme-in"><Pipe d={r.d} size={6} slow /></g>
          ))}

          {channels.map((c) => {
            const on = phase === "together" && linked.has(c.id), [ex, ey] = end(c);
            return (
              <g key={c.id}>
                <Pipe d={c.side === "left" ? `M0 ${c.at} H${STUB}` : `M${W} ${c.at} H${W - STUB}`} size={11} flow={on} />
                <Flange x={c.side === "left" ? STUB : W - STUB} y={c.at} size={11} />
                {!on && <Drop x={ex} y={ey + 8} s={0.5} className="drip" />}
                <text x={c.side === "left" ? 4 : W - 4} y={c.at - 11} textAnchor={c.side === "left" ? "start" : "end"} fontSize={11} fontWeight={700} fill="var(--color-ink)">{c.title}</text>
              </g>
            );
          })}

          {nodes.map((n) => {
            const [x, y] = pos(n.id), dim = placed && !inChain.has(n.id);
            return (
              <g key={n.id} className="wiring-node" style={{ transform: `translate(${x}px, ${y}px)`, opacity: dim ? 0 : 1 }}>
                <rect x={-BW / 2} y={-BH / 2} width={BW} height={BH} fill={C.paper} stroke={C.pipe} strokeWidth={2.5} />
                <text y={n.sub ? -1 : 4} textAnchor="middle" fontSize={n.sub || n.title.length > 10 ? 10 : 11} fontWeight={700} fill="var(--color-pipe)">{n.title}</text>
                {n.sub && <text y={10} textAnchor="middle" fontSize={9} fill={C.ink2}>{n.sub}</text>}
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
