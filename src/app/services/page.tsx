import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { ServiceGrid } from "@/components/ServiceGrid";
import { FaultTable } from "@/components/Faults";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Услуги: аудит, оптимизация и автоматизация бизнес-процессов",
  description: "Диагностика протечек, ремонт процессов, интеграции, автоматизация, AI и аналитика. Сначала ищем проблему, потом решаем, нужна ли технология.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero crumbs={[{ href: "/services", label: "Услуги" }]} eyebrow="Каталог работ" title="Что можно починить"
        lead="Если проблему можно решить изменением процесса, не будем продавать автоматизацию. Если достаточно автоматизации, не будем продавать AI." />
      <Section>
        <ServiceGrid />
      </Section>
      <Section tone="alt" index="01" eyebrow="Поиск неисправностей" title="Не знаете, какая услуга нужна?"
        lead="Найдите симптом — в последней колонке будет, с чего начать ремонт.">
        <FaultTable />
      </Section>
      <CtaBand title="Не нашли свою поломку?" text="Расскажите, что происходит в бизнесе, — разберёмся вместе, где течёт." button="Вызвать бизнес-техника на диагностику" />
    </main>
  );
}
