import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Booking } from "@/components/forms/Booking";

export const metadata: Metadata = {
  title: "Записаться на диагностику бизнес-процессов",
  description: "30 минут бесплатной диагностики бизнес-процессов: обсудим ваши процессы и возможные точки улучшения. Без технического задания и подготовки.",
  alternates: { canonical: "/diagnostics" },
};

export default function DiagnosticsPage() {
  return (
    <main>
      <PageHero crumbs={[{ href: "/diagnostics", label: "Запись на диагностику" }]} eyebrow="Вызов бизнес-техника" title="Не знаете, где течёт?"
        lead="30 минут бесплатной диагностики. Обсудим ваши процессы и возможные точки улучшения. Не нужно составлять техническое задание или заранее выбирать технологию." />
      <section className="bg-paper py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
          <Booking />
          <aside className="h-fit border border-line bg-paper-2 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-2">На первом созвоне · 30 минут</p>
            <ol className="mt-4 grid gap-3">
              {["Обсудим, какие бизнес-процессы есть в вашем бизнесе.", "Выясним, как они сейчас устроены и где больше всего проблем.", "Сформулируем гипотезы о причинах проблем.", "Обсудим, что и как можно исправить."].map((t, i) => (
                <li key={t} className="flex gap-3"><span className="font-mono text-pipe">{String(i + 1).padStart(2, "0")}</span>{t}</li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </main>
  );
}
