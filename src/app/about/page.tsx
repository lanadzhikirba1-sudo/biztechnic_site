import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Обо мне — бизнес-аналитик",
  description: "Бизнес-аналитик с опытом в финтехе, операционном управлении, SaaS и автоматизации бизнес-процессов.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["Сначала задача", "Не начинаю с выбора AI-инструмента. Начинаю с понимания задачи."],
  ["Самое простое решение", "Если проблему можно решить изменением процесса, не продаю автоматизацию. Если достаточно автоматизации — не продаю AI."],
  ["Только проверенные цифры", "Не обещаю результатов, которые нельзя измерить, и не публикую неподтверждённые кейсы."],
];
const domains = ["Финтех", "Инвестиции", "Прямые продажи", "Операционное управление", "SaaS", "FMCG", "Автоматизация процессов"];

export default function AboutPage() {
  return (
    <main>
      <PageHero crumbs={[{ href: "/about", label: "Обо мне" }]} eyebrow="Кто чинит" title="Бизнес-аналитик, который ищет протечки"
        lead="Профессиональный бизнес-аналитик с опытом работы в финтехе, операционном управлении, SaaS и автоматизации бизнес-процессов."
        aside={<div className="corner-ticks mx-auto grid aspect-[4/5] w-full max-w-xs place-items-center border-2 border-dashed border-line bg-paper-2 font-mono text-xs uppercase tracking-widest text-ink-2">Место для фото</div>} />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="max-w-2xl text-lg">
            <p>Умею разбираться в сложных системах, находить первопричины проблем, проектировать решения и переводить потребности бизнеса на язык технологий.</p>
            <div className="mt-8 border-2 border-dashed border-line bg-paper-2 p-6 text-base text-ink-2">
              <p className="font-mono text-xs uppercase tracking-widest">Готовится</p>
              <p className="mt-2">Биография, ключевые проекты и ссылка на LinkedIn появятся после согласования.</p>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ink-2">Области опыта</p>
            <ul className="mt-4 flex flex-wrap gap-2">{domains.map((d) => <li key={d} className="border border-pipe px-3 py-1 text-sm text-pipe">{d}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="bg-paper-2 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          {principles.map(([t, d], i) => (
            <div key={t} className="corner-ticks border border-line bg-paper p-6">
              <p className="font-mono text-sm text-ink-2">Принцип {String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 text-xl font-bold text-pipe">{t}</h2>
              <p className="mt-3 text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Не уверены, нужен ли AI?" text="Начнём с задачи, а не с технологии." />
    </main>
  );
}
