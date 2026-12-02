import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-pipe text-mint">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-sm text-sm">
            Если проблему можно решить изменением процесса, не будем продавать автоматизацию. Если достаточно автоматизации, не будем продавать AI.
          </p>
        </div>
        <nav aria-label="Разделы">
          <ul className="grid gap-2 text-sm">
            {site.nav.slice(1).map((l) => <li key={l.href}><Link className="hover:text-paper hover:underline" href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>
        <ul className="grid content-start gap-2 text-sm">
          <li><Link className="hover:text-paper hover:underline" href={site.cta.href}>{site.cta.label}</Link></li>
          <li><Link className="hover:text-paper hover:underline" href="/privacy">Политика конфиденциальности</Link></li>
          <li><Link className="hover:text-paper hover:underline" href="/legal">Юридическая информация</Link></li>
        </ul>
      </div>
      <div className="border-t border-pipe-2">
        <p className="mx-auto max-w-6xl px-4 py-5 font-mono text-xs sm:px-6">© 2026 · {site.name}</p>
      </div>
    </footer>
  );
}
