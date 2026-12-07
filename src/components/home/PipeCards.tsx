import { Pipe, Flange, Drop } from "../svg/pipe";
import { pipes } from "@/content/pipes";

/* Отдельные трубы бизнеса: что это, как должно быть, что может быть не так. Открытый конец трубы — капает. */
export function PipeCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {pipes.map((p) => (
        <li key={p.id} className="anim-on-hover flex flex-col border-2 border-pipe bg-paper p-4">
          <svg viewBox="0 0 160 44" className="h-9 w-full" aria-hidden>
            <Pipe d="M6 18 H148" size={14} />
            <Flange x={8} y={18} size={14} />
            <Drop x={150} y={36} s={0.55} className="drip" />
          </svg>
          <h3 className="mt-2 text-lg font-bold leading-tight text-pipe">{p.title}</h3>
          <p className="mt-1 font-mono text-[11px] leading-snug text-ink-2">{p.what}</p>
          <p className="mt-3 text-sm"><span className="font-mono text-[11px] uppercase text-data-ink">Как должно быть</span><br />{p.good}</p>
          <p className="mt-2 text-sm"><span className="font-mono text-[11px] uppercase text-loss-ink">Что может быть не так</span><br />{p.bad}</p>
        </li>
      ))}
    </ul>
  );
}
