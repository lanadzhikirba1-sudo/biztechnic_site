import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { CtaBand } from "@/components/CtaBand";
import { leakTeasers } from "@/content/leaks";

export const metadata: Metadata = {
  title: "Бизнес-протечки: где бизнес теряет деньги, клиентов и время",
  description: "Разборы типичных проблем бизнес-процессов: потерянные заявки, ручная рутина, зависимость от владельца, разрозненные системы. Причины, расчёт потерь и решения.",
  alternates: { canonical: "/leaks" },
};

export default function LeaksPage() {
  const categories = [...new Set(leakTeasers.map((a) => a.category))];
  return (
    <main>
      <PageHero crumbs={[{ href: "/leaks", label: "Бизнес-протечки" }]} eyebrow="Библиотека" title="Бизнес-протечки"
        lead="Разбираем реальные механизмы бизнес-проблем: как устроен процесс, где именно течёт, сколько это стоит и что можно сделать — от простого к сложному.">
        <div className="mt-8 flex flex-wrap gap-2">{categories.map((c) => <Tag key={c}>{c}</Tag>)}</div>
      </PageHero>
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
          {leakTeasers.map((a) => (
            <Card key={a.no} number={a.no} title={a.title} href={a.status === "published" ? `/leaks/${a.no}` : undefined}
              meta={<div className="flex flex-wrap gap-2"><Tag>{a.category}</Tag>{a.status === "soon" && <Tag tone="data">Готовится</Tag>}</div>} />
          ))}
        </div>
      </section>
      <CtaBand title="Узнали свою протечку раньше, чем вышла статья?" text="Не ждите разбора — обсудим ваш процесс на диагностике." />
    </main>
  );
}
