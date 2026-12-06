import Link from "next/link";

/** Контекстный CTA на тёмной плашке (ТЗ §12: разные формулировки под контекст). */
export function CtaBand({ title, text, button = "Вызвать бизнес-техника на диагностику", href = "/diagnostics" }: {
  title: string; text?: string; button?: string; href?: string;
}) {
  return (
    <section className="bg-pipe text-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_auto]">
        <div>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{title}</h2>
          {text && <p className="mt-4 max-w-2xl text-lg text-mint">{text}</p>}
        </div>
        <Link href={href} className="inline-flex min-h-12 items-center justify-center bg-paper px-6 text-center font-semibold text-pipe hover:bg-mint">{button}</Link>
      </div>
    </section>
  );
}
