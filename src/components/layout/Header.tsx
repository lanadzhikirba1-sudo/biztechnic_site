"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { ButtonLink } from "../ui/Button";
import { cn } from "../ui/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const links = site.nav.slice(1); // первый пункт — логотип
  return (
    <header className="sticky top-0 z-40 border-b-2 border-pipe bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Основное меню" className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[15px] font-medium">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={cn("hover:text-pipe hover:underline underline-offset-4", path.startsWith(l.href) ? "text-pipe underline" : "text-ink-2")}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={`https://t.me/${site.owner.telegram}`} target="_blank" rel="noopener" aria-label="Написать в Telegram"
            className="grid h-11 w-11 place-items-center border-2 border-pipe text-pipe hover:bg-mint sm:hidden">
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="currentColor"><path d="M21.4 3.6 2.9 10.7c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5ZM9.6 13.4l8.6-5.4c.4-.3.8-.1.5.2l-7.1 6.4-.3 3.2-1.7-4.4Z"/></svg>
          </a>
          <span className="hidden sm:block"><ButtonLink href={site.cta.href} className="min-h-10 px-4 text-sm">{site.cta.label}</ButtonLink></span>
          <button type="button" className="grid h-11 w-11 place-items-center border-2 border-pipe text-pipe lg:hidden"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Закрыть меню" : "Открыть меню"} onClick={() => setOpen(!open)}>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden stroke="currentColor" strokeWidth="2.5">
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 5h16M2 10h16M2 15h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Меню" hidden={!open} className="border-t border-line bg-paper lg:hidden">
        <ul className="mx-auto max-w-6xl px-4 py-2">
          {links.map((l, i) => (
            <li key={l.href} className="border-b border-line last:border-0">
              <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 text-lg font-semibold text-pipe">
                {l.label}<span className="font-mono text-xs text-ink-2">{String(i + 1).padStart(2, "0")}</span>
              </Link>
            </li>
          ))}
          <li className="py-4"><ButtonLink href={site.cta.href} className="w-full" onClick={() => setOpen(false)}>{site.cta.label}</ButtonLink></li>
        </ul>
      </nav>
    </header>
  );
}
