"use client";
import { useState } from "react";
import Link from "next/link";
import { C, Pipe, Flange, Person, StageGlyph, type StageIcon } from "../svg/pipe";
import { track } from "@/lib/analytics";

/*
  Схема первого экрана — три типа бизнеса по устройству потока (не по отраслям).
  Каждая показывает «как сейчас»: каналы идут отдельными трубами к одному человеку,
  дальше этапы с протечками. Подсказки — по нажатию, наведению и клавиатуре.
*/
type Kind = "drop" | "valve" | "meter";
type Leak = { x: number; y: number; kind: Kind; text: string; href?: string; link?: string };
type Stage = { y?: number; icon: StageIcon; label: string };
type Scheme = {
  id: string; tab: string; title: string; person: string;
  sources: { label: string; sub?: string }[];
  first: Stage;                    // этап на горизонтальном участке
  stages: Stage[];                 // этапы на вертикальном участке
  fork?: { left: Stage; right: Stage };
  results: [string, string];
  leaks: Leak[];
};

const schemes: Scheme[] = [
  {
    id: "leads", tab: "Заявки и услуги", title: "заявки и услуги", person: "Менеджер",
    sources: [{ label: "Сайт" }, { label: "Instagram" }, { label: "WhatsApp" }, { label: "Telegram" }, { label: "Звонки" }, { label: "Рекомендации" }],
    first: { icon: "table", label: "Таблица / CRM" },
    stages: [{ y: 255, icon: "deal", label: "Сделка" }, { y: 325, icon: "pay", label: "Оплата" }],
    results: ["Прибыль", "Клиенты довольны"],
    leaks: [
      { x: 184, y: 222, kind: "drop", text: "Заявки идут из шести каналов, каждый по своей трубе. Менеджер теряется в потоке, часть сообщений остаётся без ответа." },
      { x: 262, y: 108, kind: "drop", text: "К кому из клиентов вернулись? Кому стоит написать повторно? Ответа нет — клиенты остаются без внимания." },
      { x: 330, y: 200, kind: "valve", text: "Решение ждёт согласования — клиент уходит к конкуренту." },
      { x: 330, y: 378, kind: "meter", text: "Не видно, сколько заявок пришло, сколько дошло до оплаты и из какого канала." },
    ],
  },
  {
    id: "orders", tab: "Заказы и товар", title: "заказы и товар", person: "Оператор",
    sources: [{ label: "Сайт" }, { label: "Маркетплейсы" }, { label: "Instagram" }, { label: "Точка продаж" }, { label: "Вопросы", sub: "«где мой заказ?»" }],
    first: { icon: "shelf", label: "Склад" },
    stages: [{ y: 255, icon: "box", label: "Упаковка" }, { y: 325, icon: "truck", label: "Доставка" }],
    results: ["Клиент получил заказ", "Прибыль"],
    leaks: [
      { x: 130, y: 40, kind: "drop", text: "Нет корзины или путь до оплаты длинный — покупатель уходит туда, где можно заказать сразу." },
      { x: 184, y: 222, kind: "drop", text: "Новые заказы и вопросы по текущим приходят одному человеку из разных каналов — ответы задерживаются, заказы передают на склад вручную." },
      { x: 262, y: 108, kind: "drop", text: "Остатки не совпадают — продали то, чего нет." },
      { x: 330, y: 378, kind: "meter", text: "Не видно, какой канал приносит маржу, а какой — только работу." },
    ],
  },
  {
    id: "visits", tab: "Запись и визиты", title: "запись и визиты", person: "Администратор",
    sources: [{ label: "Сайт" }, { label: "Instagram" }, { label: "WhatsApp" }, { label: "Звонки" }, { label: "Агрегаторы", sub: "записи" }],
    first: { icon: "calendar", label: "Расписание" },
    stages: [{ y: 345, icon: "pay", label: "Оплата" }],
    fork: { left: { icon: "home", label: "Визит к нам" }, right: { icon: "truck", label: "Выезд" } },
    results: ["Клиент пришёл снова", "Прибыль"],
    leaks: [
      { x: 184, y: 222, kind: "drop", text: "Записи приходят из пяти каналов — накладки и двойные записи в расписании." },
      { x: 262, y: 108, kind: "drop", text: "Нет напоминаний — клиенты забывают и не приходят, мастер простаивает. На выездах теряется время в дороге." },
      { x: 374, y: 345, kind: "drop", text: "Кто давно не приходил? Кому предложить повторный визит? Ответа нет — постоянные клиенты уходят.", href: "/cases/crm-detskie-igrovye", link: "Кейс: CRM для детских игровых" },
      { x: 330, y: 392, kind: "meter", text: "Не видно загрузку мастеров и какой канал приводит клиентов, которые возвращаются." },
    ],
  },
];

const W = 400, H = 440, MY = 150, VX = 330, END = 412;

export function HeroScheme() {
  const [si, setSi] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const s = schemes[si];
  const toggle = (i: number) => setOpen(open === i ? null : i);
  const pick = (i: number) => { setSi(i); setOpen(null); track("scheme_switched", { scheme: schemes[i].id }); };
  const n = s.sources.length;
  const sy = (i: number) => 40 + (i * 220) / (n - 1);
  const leak = open !== null ? s.leaks[open] : null;

  return (
    <figure className="relative border-2 border-pipe bg-paper p-3 sm:p-5">
      <figcaption className="flex items-center justify-between border-b border-line pb-2 font-mono text-[11px] uppercase tracking-widest text-ink-2">
        <span><span className="hidden sm:inline">Схема 0{si + 1} · </span>{s.title}</span>
        <span className="text-loss-ink">4 протечки</span>
      </figcaption>
      <p className="mt-3 font-mono text-[11px] text-ink-2">Какой у вас бизнес?</p>
      <div role="tablist" aria-label="Тип бизнеса" className="mt-1 flex flex-wrap gap-1.5">
        {schemes.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={si === i} onClick={() => pick(i)}
            className={`border-2 px-2.5 py-1 font-mono text-xs transition-colors ${si === i ? "border-pipe bg-pipe text-paper" : "border-line bg-paper text-pipe hover:border-pipe"}`}>
            {x.tab}
          </button>
        ))}
      </div>
      <div className="relative mt-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img"
          aria-label={`Схема «${s.tab}»: каналы ${s.sources.map((x) => x.label).join(", ")} идут отдельными трубами к одному человеку (${s.person}), дальше ${[s.first, ...(s.fork ? [s.fork.left, s.fork.right] : []), ...s.stages].map((x) => x.label).join(", ")}; результат — ${s.results.join(" и ")}. Протечки: ${s.leaks.map((l) => l.text).join(" ")}`}>
          {/* Каналы: каждый своей трубой, сходятся на человеке */}
          {s.sources.map((src, i) => {
            const y = sy(i), off = (i - (n - 1) / 2) * 5;
            return (
              <g key={src.label}>
                <text x={4} y={y + (src.sub ? 0 : 4)} fontSize={11} fontWeight={700} fill="var(--color-ink)">{src.label}</text>
                {src.sub && <text x={4} y={y + 12} fontFamily={C.mono} fontSize={8.5} fill={C.ink2}>{src.sub}</text>}
                <Pipe d={`M108 ${y} H126 C152 ${y} 140 ${MY + off} 166 ${MY + off}`} size={9} slow />
                <Flange x={108} y={y} size={9} />
              </g>
            );
          })}

          {/* Основная труба */}
          <Pipe d={`M196 ${MY} H${VX} V${s.fork ? 215 : END}`} size={14} />
          {s.fork && <>
            <Pipe d={`M${VX} 214 C${VX} 236 286 228 286 252 V284 C286 306 ${VX} 298 ${VX} 318 V${END}`} size={12} />
            <Pipe d={`M${VX} 214 C${VX} 236 374 228 374 252 V284 C374 306 ${VX} 298 ${VX} 318`} size={12} />
            <StageGlyph x={286} y={268} icon={s.fork.left.icon} />
            <StageGlyph x={374} y={268} icon={s.fork.right.icon} />
            <text x={264} y={272} textAnchor="end" fontFamily={C.mono} fontSize={10} fill={C.ink2}>{s.fork.left.label}</text>
            <text x={308} y={272} fontFamily={C.mono} fontSize={10} fill={C.ink2}>{s.fork.right.label}</text>
          </>}
          <Flange x={VX} y={END} size={14} vertical />

          {/* Человек, на котором сходятся все каналы */}
          <Person x={184} y={164} s={1.2} busy />
          <text x={192} y={190} textAnchor="middle" fontFamily={C.mono} fontSize={9} fill={C.ink2}>{s.person}</text>

          <StageGlyph x={262} y={MY} icon={s.first.icon} />
          <text x={262} y={MY + 34} textAnchor="middle" fontFamily={C.mono} fontSize={10} fill={C.ink2}>{s.first.label}</text>
          {s.stages.map((st) => (
            <g key={st.label}>
              <StageGlyph x={VX} y={st.y!} icon={st.icon} />
              <text x={VX - 24} y={st.y! + 4} textAnchor="end" fontFamily={C.mono} fontSize={10} fill={C.ink2}>{st.label}</text>
            </g>
          ))}

          {/* Результат */}
          <text x={VX - 22} y={402} textAnchor="end" fontFamily={C.mono} fontSize={10} fill={C.ink2}>РЕЗУЛЬТАТ →</text>
          <text x={VX - 22} y={420} textAnchor="end" fontSize={13} fontWeight={700} fill="var(--color-pipe)">{s.results[0]}</text>
          <text x={VX - 22} y={435} textAnchor="end" fontSize={11} fill={C.ink2}>{s.results[1]}</text>

          {s.leaks.map((l, i) => (
            <g key={`${s.id}${i}`} role="button" tabIndex={0} aria-expanded={open === i} aria-label={`Протечка ${i + 1}: ${l.text}`}
              className="cursor-pointer outline-none [&:focus-visible>circle]:stroke-[var(--color-data-ink)]"
              onClick={() => toggle(i)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(i); } }}>
              <circle cx={l.x} cy={l.y} r={15} fill={open === i ? "var(--color-paper-2)" : C.paper} stroke={C.loss}
                strokeWidth={2.5} strokeDasharray={l.kind === "meter" ? "4 3" : undefined} />
              {l.kind === "drop" && <path d={`M${l.x} ${l.y - 8}c3 4 5.5 6.5 5.5 9a5.5 5.5 0 0 1-11 0c0-2.5 2.5-5 5.5-9Z`} fill={C.loss} />}
              {l.kind === "valve" && <path d={`M${l.x - 8} ${l.y - 5} L${l.x + 8} ${l.y + 5} V${l.y - 5} L${l.x - 8} ${l.y + 5}Z`} fill={C.loss} />}
              {l.kind === "meter" && <text x={l.x} y={l.y + 5} textAnchor="middle" fontFamily={C.mono} fontSize={14} fontWeight={600} fill={C.lossInk}>?</text>}
              <text x={l.x + 13} y={l.y - 12} fontFamily={C.mono} fontSize={10} fontWeight={600} fill={C.lossInk}>{i + 1}</text>
            </g>
          ))}
        </svg>
        {leak && (
          <div role="status" className="absolute z-10 w-60 border-2 border-loss bg-paper p-3 text-sm shadow-[4px_4px_0_var(--color-line)]"
            style={{ left: `clamp(0px, calc(${(leak.x / W) * 100}% - 7.5rem), calc(100% - 15rem))`, top: `calc(${(leak.y / H) * 100}% + 20px)` }}>
            <p className="font-mono text-xs uppercase text-loss-ink">Протечка {open! + 1}</p>
            <p className="mt-1 font-semibold text-ink">{leak.text}</p>
            {leak.href && <Link href={leak.href} className="mt-2 block font-mono text-xs text-data-ink underline">{leak.link}</Link>}
            <button type="button" className="mt-2 font-mono text-xs text-pipe underline" onClick={() => setOpen(null)}>Закрыть</button>
          </div>
        )}
      </div>
      <p className="mt-2 font-mono text-[11px] text-ink-2">Нажмите на отметку, чтобы увидеть, где течёт.</p>
    </figure>
  );
}
