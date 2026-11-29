import { cn } from "./cn";
import { Eyebrow } from "./Eyebrow";

export function Section({
  index, eyebrow, title, lead, children, className, tone = "paper", id,
}: {
  index?: string; eyebrow?: string; title?: string; lead?: string; children?: React.ReactNode;
  className?: string; tone?: "paper" | "alt" | "blueprint" | "dark"; id?: string;
}) {
  const bg = { paper: "bg-paper", alt: "bg-paper-2", blueprint: "bg-blueprint", dark: "bg-pipe text-paper" }[tone];
  return (
    <section id={id} className={cn(bg, "py-16 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
        {title && (
          <h2 className={cn("mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.05] max-w-3xl", tone === "dark" ? "text-paper" : "text-pipe")}>
            {title}
          </h2>
        )}
        {lead && <p className={cn("mt-5 max-w-2xl text-lg", tone === "dark" ? "text-mint" : "text-ink-2")}>{lead}</p>}
        {children && <div className={title || eyebrow ? "mt-10 sm:mt-14" : ""}>{children}</div>}
      </div>
    </section>
  );
}
