import Link from "next/link";
import { cn } from "./cn";

type Props = {
  number?: string;
  title: string;
  children?: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  className?: string;
};

/** Карточка-«лист» с номером позиции, как в спецификации чертежа. */
export function Card({ number, title, children, href, icon, meta, className }: Props) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-4">
        {number && <span className="font-mono text-sm text-ink-2">№ {number}</span>}
        {icon && <span className="text-pipe shrink-0">{icon}</span>}
      </div>
      <h3 className="mt-6 text-xl font-bold leading-tight text-pipe">{title}</h3>
      {children && <div className="mt-3 text-ink-2 text-base">{children}</div>}
      {meta && <div className="mt-auto pt-6">{meta}</div>}
    </>
  );
  const cls = cn(
    "corner-ticks flex flex-col border border-line bg-paper p-6 h-full",
    href && "group transition-colors hover:bg-mint hover:border-pipe",
    className,
  );
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
