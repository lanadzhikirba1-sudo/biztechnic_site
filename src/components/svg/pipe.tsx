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
