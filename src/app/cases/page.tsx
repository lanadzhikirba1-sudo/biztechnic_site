import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Card } from "@/components/ui/Card";
import { CtaBand } from "@/components/CtaBand";
import { publishedCases } from "@/content/cases";

export const metadata: Metadata = {
  title: "Кейсы: как чинили бизнес-процессы",
  description: "Реальные проекты по оптимизации и автоматизации бизнес-процессов: проблема, решение, результат и метод измерения.",
  alternates: { canonical: "/cases" },
};

export default function CasesPage() {
  const cases = publishedCases();
  return (
    <main>
      <PageHero crumbs={[{ href: "/cases", label: "Кейсы" }]} eyebrow="Журнал ремонтов" title="Уже починили"
        lead="Здесь будут только проверенные кейсы: с исходной проблемой, решением, результатом и способом, которым этот результат измерили." />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {cases.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cases.map((c) => <Card key={c.slug} number={c.no} title={c.title} href={`/cases/${c.slug}`} meta={<span className="font-mono text-sm text-ink-2">{c.client} · {c.industry} · {c.year}{c.price && <><br />{c.price}</>}</span>}>{c.result}</Card>)}
            </div>
          ) : (
            <div className="corner-ticks max-w-3xl border-2 border-dashed border-line bg-paper-2 p-8">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-2">Журнал заполняется</p>
              <p className="mt-4 text-lg">Кейсы проходят проверку: сверяем метрики, роль в проекте и что можно рассказывать публично. Публикуем только то, что подтверждено.</p>
              <p className="mt-4 text-ink-2">Опыт — финтех, инвестиции, прямые продажи, SaaS для FMCG. Подробнее о проектах можно спросить на диагностике.</p>
            </div>
          )}
        </div>
      </section>
      <CtaBand title="Хотите такой же ремонт?" text="Расскажите, что не так в процессе — разберём на 30-минутном созвоне." />
    </main>
  );
}
