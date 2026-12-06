import Link from "next/link";

/** Знак: колено трубы с каплей + словесный знак */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  const fg = inverted ? "var(--color-paper)" : "var(--color-pipe)";
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Ваш бизнес-техник — на главную">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden>
        <path d="M2 9h14a9 9 0 0 1 9 9v14" stroke={fg} strokeWidth="6" />
        <path d="M2 9h14a9 9 0 0 1 9 9v14" stroke={inverted ? "var(--color-pipe)" : "var(--color-paper)"} strokeWidth="2.5" />
        <path d="M30 22c1.5 2.5 3 4 3 5.5a3 3 0 0 1-6 0c0-1.5 1.5-3 3-5.5Z" fill="var(--color-loss)" />
      </svg>
      <span className="whitespace-nowrap leading-none">
        <span className={`block text-[17px] font-extrabold tracking-tight ${inverted ? "text-paper" : "text-pipe"}`}>бизнес-техник</span>
        <span className={`block font-mono text-[10px] uppercase tracking-[0.12em] ${inverted ? "text-mint" : "text-ink-2"}`}>Business Process Technician</span>
      </span>
    </Link>
  );
}
