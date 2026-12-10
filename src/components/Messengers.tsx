import { site } from "@/lib/site";
import { cn } from "./ui/cn";

/** Лёгкий канал связи: написать в мессенджер вместо записи на созвон. */
export const tgHref = `https://t.me/${site.owner.telegram}`;
export const waHref = `https://wa.me/${site.owner.whatsapp}`;

export function MessengerLinks({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const link = tone === "dark"
    ? "border-2 border-paper text-paper hover:bg-pipe-2"
    : "border-2 border-pipe text-pipe hover:bg-mint";
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex flex-wrap gap-2">
        <a href={tgHref} target="_blank" rel="noopener" className={cn("inline-flex min-h-11 items-center justify-center rounded-sm px-4 font-semibold", link)}>Написать в Telegram</a>
        <a href={waHref} target="_blank" rel="noopener" className={cn("inline-flex min-h-11 items-center justify-center rounded-sm px-4 font-semibold", link)}>WhatsApp</a>
      </div>
      <p className={cn("font-mono text-sm", tone === "dark" ? "text-mint" : "text-ink-2")}>Можно голосовым: опишите, что не так, — отвечу, чем могу помочь.</p>
    </div>
  );
}
