/* Полая труба: стенки + просвет + поток. Общий примитив для иллюстраций и схем. */
export const C = {
  pipe: "var(--color-pipe)", paper: "var(--color-paper)", loss: "var(--color-loss)",
  lossInk: "var(--color-loss-ink)", data: "var(--color-data)", ink2: "var(--color-ink-2)", mono: "var(--font-mono)",
};

export function Pipe({ d, size = 22, flow = true, tone = "pipe", slow = false }: { d: string; size?: number; flow?: boolean; tone?: "pipe" | "data"; slow?: boolean }) {
  return (
    <g fill="none">
      <path d={d} stroke={tone === "data" ? C.data : C.pipe} strokeWidth={size} strokeLinejoin="round" />
      <path d={d} stroke={C.paper} strokeWidth={size * 0.62} strokeLinejoin="round" />
      {flow && <path d={d} stroke={C.data} strokeWidth={2} className="flow" opacity={0.8} style={slow ? { animationDuration: "6s" } : undefined} />}
    </g>
  );
}

/** Фланец — поперечная планка на трубе */
export function Flange({ x, y, size = 22, vertical = false }: { x: number; y: number; size?: number; vertical?: boolean }) {
  const l = size + 10, t = 7;
  return vertical
    ? <rect x={x - l / 2} y={y - t / 2} width={l} height={t} fill={C.paper} stroke={C.pipe} strokeWidth={2} />
    : <rect x={x - t / 2} y={y - l / 2} width={t} height={l} fill={C.paper} stroke={C.pipe} strokeWidth={2} />;
}

export const Drop = ({ x, y, s = 1, className }: { x: number; y: number; s?: number; className?: string }) => (
  // transform на <g>: CSS-анимация .drip иначе перезапишет атрибут transform
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path className={className} d="M0 -9c3 5 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6 6-11Z" fill={C.loss} />
  </g>
);

export const Label = ({ x, y, children, tone = "ink", anchor = "start", size = 11 }: {
  x: number; y: number; children: React.ReactNode; tone?: "ink" | "loss"; anchor?: "start" | "middle" | "end"; size?: number;
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={C.mono} fontSize={size} fill={tone === "loss" ? C.lossInk : C.ink2}>{children}</text>
);

/** Фигурка человека (голова + плечи), центр — точка опоры на уровне пояса */
export const Person = ({ x, y, s = 1, busy = false }: { x: number; y: number; s?: number; busy?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={C.paper} stroke={C.pipe} strokeWidth={2.5}>
    <circle cx={0} cy={-24} r={7} />
    <path d="M-12 4v-10a12 12 0 0 1 24 0v10Z" />
    {busy && <>
      <path d="M-24 -30h12v8h-8l-4 4Z" strokeWidth={1.5} />
      <path d="M12 -36h12v8h-4l-4 4v-4h-4Z" strokeWidth={1.5} />
    </>}
  </g>
);

/** Иконки этапов: рисуются внутри круга r≈18 с центром (x, y) */
export type StageIcon = "table" | "deal" | "pay" | "shelf" | "box" | "truck" | "calendar" | "home";
export function StageGlyph({ x, y, icon }: { x: number; y: number; icon: StageIcon }) {
  const p = { fill: "none", stroke: C.pipe, strokeWidth: 1.8, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={18} fill={C.paper} stroke={C.pipe} strokeWidth={2.5} />
      {icon === "table" && <g {...p}><rect x={-9} y={-7} width={18} height={14} /><path d="M-9 -2h18M-9 3h18M-3 -7v14" /></g>}
      {icon === "deal" && <g {...p}><path d="M-6 -9h9l4 4v14h-13Z" /><path d="M-3 1l2 2 4-5" /></g>}
      {icon === "pay" && <text y={6} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.pipe}>₽</text>}
      {icon === "shelf" && <g {...p}><path d="M-10 -9v18M10 -9v18M-10 -1h20M-10 8h20" /><rect x={-7} y={-7} width={5} height={5} /><rect x={1} y={2} width={6} height={5} /></g>}
      {icon === "box" && <g {...p}><path d="M-9 -4l9 -5 9 5v9l-9 5-9 -5Z" /><path d="M-9 -4l9 5 9 -5M0 1v9" /></g>}
      {icon === "truck" && <g {...p}><path d="M-11 -6h12v10h-12ZM1 -2h6l4 4v2h-10" /><circle cx={-6} cy={6} r={2.2} /><circle cx={6} cy={6} r={2.2} /></g>}
      {icon === "calendar" && <g {...p}><rect x={-9} y={-7} width={18} height={15} /><path d="M-9 -2h18M-4 -10v5M4 -10v5" /><path d="M-5 3h3M2 3h3" /></g>}
      {icon === "home" && <g {...p}><path d="M-10 0l10 -9 10 9M-7 -2v11h14v-11" /><path d="M-2 9v-6h4v6" /></g>}
    </g>
  );
}
