import { cn } from "./cn";

type Tone = "neutral" | "loss" | "data" | "pipe";
const tones: Record<Tone, string> = {
  neutral: "border-line text-ink-2 bg-paper",
  loss: "border-loss text-loss-ink bg-paper",
  data: "border-data text-data-ink bg-paper",
  pipe: "border-pipe bg-pipe text-paper",
};

export function Tag({ tone = "neutral", children, className }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-xs uppercase tracking-wider rounded-sm", tones[tone], className)}>
      {children}
    </span>
  );
}
