import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { CtaBand } from "@/components/CtaBand";
import { GaugeIcon, MeterIcon } from "@/components/svg/icons";
import { tools } from "@/content/tools";

export const metadata: Metadata = {
  title: "Калькуляторы для бизнеса: ручная работа и потерянные заявки",
  description: "Бесплатные калькуляторы без регистрации: стоимость ручной работы, эффект автоматизации, недополученная выручка из-за потерянных заявок.",
  alternates: { canonical: "/tools" },
};

const icons = [<GaugeIcon key="g" size={40} />, <MeterIcon key="m" size={40} />];

export default function ToolsPage() {
  return (
    <main>
      <PageHero crumbs={[{ href: "/tools", label: "Инструменты" }]} eyebrow="Инструменты" title="Измерительные приборы"
        lead="Прежде чем чинить, надо измерить. Калькуляторы помогают оценить масштаб протечки за пару минут — без регистрации и без отправки данных." />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          {tools.map((t, i) => (
            <Card key={t.slug} number={t.no} title={t.title} href={`/tools/${t.slug}`} icon={icons[i]}
              meta={<Tag tone="pipe">{t.question}</Tag>}>{t.description}</Card>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-4 text-ink-2 sm:px-6">Скоро: окупаемость автоматизации, стоимость ошибок, время согласований, зрелость процессов.</p>
      </section>
      <CtaBand title="Цифры получились тревожные?" text="Расчёт показывает масштаб, но не причину. На диагностике найдём, где именно течёт." />
    </main>
  );
}
