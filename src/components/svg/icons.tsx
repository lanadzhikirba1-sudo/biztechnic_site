/*
  Инженерные пиктограммы. Контур currentColor, толщина 1.75 — в духе
  технического руководства. Акцентные детали (капля, стрелка) — через
  className вызывающей стороны или фиксированные токены.
*/
type P = { size?: number; className?: string; title?: string };

function Svg({ size = 48, className, title, children }: P & { children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.75}
      strokeLinecap="round" strokeLinejoin="round" className={className}
      role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {children}
    </svg>
  );
}

/** Капля — потеря ресурса */
export const DropIcon = (p: P) => (
  <Svg {...p}>
    <path d="M24 6c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21Z" />
    <path d="M18.5 29a5.5 5.5 0 0 0 4 5" />
  </Svg>
);

/** Труба-колено с фланцами */
export const PipeIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4 18h16a10 10 0 0 1 10 10v16" />
    <path d="M4 30h10a4 4 0 0 1 4 4v10" />
    <path d="M8 15v18M27 40h14" />
  </Svg>
);

/** Засор — труба с пробкой */
export const ClogIcon = (p: P) => (
  <Svg {...p}>
    <path d="M3 17h42M3 31h42" />
    <path d="M7 14v20M41 14v20" />
    <path d="M19 17c3 3-3 4 0 7s-3 4 0 7M25 17c3 3-3 4 0 7s-3 4 0 7" />
  </Svg>
);

/** Разрыв — несоединённые системы */
export const BreakIcon = (p: P) => (
  <Svg {...p}>
    <path d="M3 17h15l-2 4 3 3-3 4 2 3H3" />
    <path d="M45 17H30l2 4-3 3 3 4-2 3h15" />
    <path d="M7 14v20M41 14v20" />
  </Svg>
);

/** Вентиль с маховиком — ручное управление, рутина */
export const ValveIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="24" cy="10" r="6" />
    <path d="M24 4v12M18 10h12M24 16v8" />
    <path d="M4 26h12l4 4h8l4-4h12M4 38h12l4-4h8l4 4h12" />
    <path d="M4 26v12M44 26v12" />
  </Svg>
);

/** Счётчик с цифрами — измерение */
export const MeterIcon = (p: P) => (
  <Svg {...p}>
    <circle cx="24" cy="24" r="16" />
    <rect x="15" y="18" width="18" height="7" rx="1" />
    <path d="M21 18v7M27 18v7M24 31l5-3" />
    <path d="M3 24h5M40 24h5" />
  </Svg>
);

/** Манометр. value 0..1 — положение стрелки, ≥0.8 уходит в красную зону */
export const GaugeIcon = ({ value = 0.85, ...p }: P & { value?: number }) => {
  const a = Math.PI * (1.25 - 1.5 * Math.min(1, Math.max(0, value)));
  const x = 24 + 11 * Math.cos(a);
  const y = 26 - 11 * Math.sin(a);
  return (
    <Svg {...p}>
      <circle cx="24" cy="26" r="17" />
      <path d="M36 14a17 17 0 0 1 4.5 7.5" stroke="var(--color-loss)" strokeWidth={3} />
      <path d="M12 38l2-2M10 26h3M14 15l2 2M24 11v3M34 15l-2 2" />
      <path d={`M24 26L${x.toFixed(1)} ${y.toFixed(1)}`} strokeWidth={2.25} />
      <circle cx="24" cy="26" r="2" fill="currentColor" />
      <path d="M20 43v3h8v-3" />
    </Svg>
  );
};

export const ArrowIcon = (p: P) => (
  <Svg size={20} {...p}>
    <path d="M6 24h34M30 14l10 10-10 10" strokeWidth={3} />
  </Svg>
);

/** Тройник — прокладка коммуникаций */
export const TeeIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4 18h40M4 30h12v14M32 44V30h12" />
    <path d="M8 15v18M40 15v18M13 40h22" />
  </Svg>
);

/** Датчик на трубе — «умная» обработка без роботов */
export const SensorIcon = (p: P) => (
  <Svg {...p}>
    <path d="M4 32h40M4 42h40" />
    <rect x="16" y="10" width="16" height="14" rx="1" />
    <path d="M24 24v8M20 15h3v4h5" />
    <path d="M10 8a20 20 0 0 1 0 18M38 8a20 20 0 0 0 0 18" />
  </Svg>
);

/** Гаечный ключ — обслуживание */
export const WrenchIcon = (p: P) => (
  <Svg {...p}>
    <path d="M30 6a10 10 0 0 0-9 14L6 35a4 4 0 0 0 6 6l15-15A10 10 0 0 0 41 17l-6 6-7-2-2-7 6-6a10 10 0 0 0-2-2Z" />
  </Svg>
);
