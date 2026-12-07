"use client";
import { useEffect, useState } from "react";
import { C, Pipe, Flange } from "../svg/pipe";
import { hookups, pipeById, extraStage, type PipeId } from "@/content/pipes";

/*
  Первый экран: как можно соединить трубы бизнеса — варианты по типу бизнеса сменяются сами.
  Входы (заявки, звонки) сливаются в один узел — это и есть результат соединения.
  Пауза при наведении и фокусе; при prefers-reduced-motion — без анимации появления.
*/
const W = 400, H = 400, CX = 140, SX = 322, BW = 116, BH = 36, END = 380;
const rowY = (k: number) => 120 + k * 70;
const label = (id: PipeId | "route" | "remind") => (id === "route" || id === "remind" ? extraStage[id] : pipeById[id].short);

function Node({ x, y, text, extra = false }: { x: number; y: number; text: string; extra?: boolean }) {
  return (
    <g>
      <rect x={x - BW / 2} y={y - BH / 2} width={BW} height={BH} fill={C.paper} stroke={extra ? C.data : C.pipe} strokeWidth={2.5} strokeDasharray={extra ? "5 3" : undefined} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--color-pipe)" fontFamily={extra ? C.mono : undefined}>{text}</text>
    </g>
  );
}

export function ConnectScheme() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % hookups.length), 6000);
    return () => clearInterval(t);
  }, [paused]);
  const h = hookups[i];
  const last = rowY(h.chain.length - 1);

  return (
    <figure className="relative border-2 border-pipe bg-paper p-3 sm:p-5"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <figcaption className="flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-2">
        <span>Как соединить трубы</span>
        <span className="text-data-ink">0{i + 1} / 0{hookups.length}</span>
      </figcaption>
      <div aria-live="polite">
        <p key={h.id} className="scheme-in mt-3 text-xl font-extrabold tracking-tight text-pipe">{h.title}</p>
        <svg viewBox={`0 0 ${W} ${H}`} className="mt-1 h-auto w-full" role="img"
          aria-label={`${h.title}: ${h.inputs.map((x) => pipeById[x].short).join(" и ")} сливаются в одну трубу, дальше ${h.chain.map((c) => label(c.id) + (c.side ? ` (связано с: ${pipeById[c.side].short})` : "")).join(" → ")}.`}>
          <g key={h.id} className="scheme-in">
            {/* Входы сливаются в первый узел */}
            {h.inputs.map((id, k) => {
              const x = k === 0 ? 62 : 218;
              return (
                <g key={id}>
                  <Pipe d={`M${x} 52 V70 C${x} 92 ${CX} 84 ${CX} ${rowY(0) - BH / 2}`} size={14} />
                  <Node x={x} y={34} text={pipeById[id].short} />
                </g>
              );
            })}
            {/* Цепочка */}
            <Pipe d={`M${CX} ${rowY(0)} V${END}`} size={14} />
            <Flange x={CX} y={END} size={14} vertical />
            {h.chain.map((c, k) => (
              <g key={c.id + k}>
                {c.side && <>
                  <Pipe d={`M${CX} ${rowY(k)} H${SX}`} size={12} />
                  <text x={(CX + BW / 2 + SX - BW / 2) / 2} y={rowY(k) - 12} textAnchor="middle" fontFamily={C.mono} fontSize={12} fill={C.ink2}>⇄</text>
                  <Node x={SX} y={rowY(k)} text={pipeById[c.side].short} />
                </>}
                <Node x={CX} y={rowY(k)} text={label(c.id)} extra={c.id === "route" || c.id === "remind"} />
              </g>
            ))}
            <text x={CX + 18} y={Math.max(last + 50, END - 4)} fontFamily={C.mono} fontSize={11} fill={C.ink2}>→ деньги не утекают</text>
          </g>
        </svg>
        <p key={h.id + "t"} className="scheme-in mt-1 text-sm text-ink-2">{h.text}</p>
      </div>
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {hookups.map((x, k) => <span key={x.id} className={`h-1.5 flex-1 ${k === i ? "bg-pipe" : "bg-line"}`} />)}
      </div>
    </figure>
  );
}
