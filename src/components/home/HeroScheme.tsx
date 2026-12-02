"use client";
import { useState } from "react";
import { C, Pipe, Flange, Drop } from "../svg/pipe";

/*
  Схема первого экрана: ресурсы → трубопровод процессов с протечками → результат.
  Подсказки открываются по нажатию (телефон), наведению и клавиатуре (Enter/Пробел).
*/
type Kind = "drop" | "valve" | "meter";
const leaks: { x: number; y: number; kind: Kind; text: string }[] = [
  { x: 132, y: 230, kind: "drop", text: "Здесь теряются входящие заявки." },
  { x: 132, y: 310, kind: "drop", text: "Здесь сотрудники вручную переносят данные." },
  { x: 200, y: 190, kind: "valve", text: "Здесь решение ждёт согласования." },
  { x: 272, y: 110, kind: "meter", text: "Здесь компания не измеряет результат." },
];
const inputs = [["Деньги", 70], ["Время", 150], ["Клиенты", 230], ["Информация", 310]] as const;
const outputs = [["Прибыль", "", 110], ["Задачи", "выполнены", 190], ["Клиенты", "довольны", 270]] as const;
const W = 400, H = 380;

export function HeroScheme() {
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (i: number) => setOpen(open === i ? null : i);
  return (
    <figure className="relative border-2 border-pipe bg-paper p-3 sm:p-5">
      <figcaption className="flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-2">
        <span><span className="hidden sm:inline">Схема 01 · </span>бизнес как трубопровод</span>
        <span className="text-loss-ink">4 протечки</span>
      </figcaption>
      <div className="relative mt-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img"
          aria-label="Ресурсы — деньги, время, клиенты, информация — проходят через процессы с протечками и превращаются в прибыль, выполненные задачи и довольных клиентов">
          {inputs.map(([label, y]) => (
            <g key={label}>
              <text x={4} y={y - 16} fontFamily={C.mono} fontSize={10} fill={C.ink2}>ВХОД</text>
              <text x={4} y={y + 5} fontSize={13} fontWeight={700} fill="var(--color-ink)">{label}</text>
              <Pipe d={`M100 ${y} H160`} size={18} />
            </g>
          ))}
          <Pipe d="M160 70 V310" size={18} />
          <Pipe d="M160 190 H240" size={18} />
          <Pipe d="M240 110 V270" size={18} />
          {outputs.map(([label, sub, y]) => (
            <g key={label + y}>
              <Pipe d={`M240 ${y} H300`} size={18} />
              <Flange x={300} y={y} size={18} />
              <text x={310} y={sub ? y - 1 : y + 5} fontSize={14} fontWeight={700} fill="var(--color-pipe)">{label}</text>
              {sub && <text x={310} y={y + 14} fontFamily={C.mono} fontSize={10} fill={C.ink2}>{sub}</text>}
            </g>
          ))}
          {inputs.map(([l, y]) => <Flange key={l} x={100} y={y} size={18} />)}
          <Drop x={132} y={258} s={0.7} className="drip" />
          <Drop x={132} y={338} s={0.7} className="drip" />
          <text x={W - 4} y={H - 6} textAnchor="end" fontFamily={C.mono} fontSize={10} fill={C.ink2}>РЕЗУЛЬТАТ →</text>

          {leaks.map((l, i) => (
            <g key={i} role="button" tabIndex={0} aria-expanded={open === i} aria-label={`Протечка ${i + 1}: ${l.text}`}
              className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-[var(--color-data-ink)]"
              onClick={() => toggle(i)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(i); } }}>
              <circle cx={l.x} cy={l.y} r={17} fill={open === i ? "var(--color-paper-2)" : C.paper} stroke={C.loss}
                strokeWidth={2.5} strokeDasharray={l.kind === "meter" ? "4 3" : undefined} />
              {l.kind === "drop" && <path d={`M${l.x} ${l.y - 9}c3 4 6 7 6 9.5a6 6 0 0 1-12 0c0-2.5 3-5.5 6-9.5Z`} fill={C.loss} />}
              {l.kind === "valve" && <path d={`M${l.x - 9} ${l.y - 6} L${l.x + 9} ${l.y + 6} V${l.y - 6} L${l.x - 9} ${l.y + 6}Z`} fill={C.loss} />}
              {l.kind === "meter" && <text x={l.x} y={l.y + 5} textAnchor="middle" fontFamily={C.mono} fontSize={15} fontWeight={600} fill={C.lossInk}>?</text>}
              <text x={l.x + 14} y={l.y - 14} fontFamily={C.mono} fontSize={10} fontWeight={600} fill={C.lossInk}>{i + 1}</text>
            </g>
          ))}
        </svg>
        {open !== null && (
          <div role="status" className="absolute z-10 w-56 border-2 border-loss bg-paper p-3 text-sm shadow-[4px_4px_0_var(--color-line)]"
            style={{ left: `clamp(0px, calc(${(leaks[open].x / W) * 100}% - 7rem), calc(100% - 14rem))`, top: `calc(${(leaks[open].y / H) * 100}% + 22px)` }}>
            <p className="font-mono text-xs uppercase text-loss-ink">Протечка {open + 1}</p>
            <p className="mt-1 font-semibold text-ink">{leaks[open].text}</p>
            <button type="button" className="mt-2 font-mono text-xs text-pipe underline" onClick={() => setOpen(null)}>Закрыть</button>
          </div>
        )}
      </div>
      <p className="mt-2 font-mono text-[11px] text-ink-2">Нажмите на отметку, чтобы увидеть, где течёт.</p>
    </figure>
  );
}
