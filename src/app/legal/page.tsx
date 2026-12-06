import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, pending } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Юридическая информация", alternates: { canonical: "/legal" } };

export default function Legal() {
  const o = site.owner;
  const rows: [string, string][] = [
    ["Исполнитель", `Индивидуальный предприниматель ${o.name}`],
    ["ИНН", o.inn || pending],
    ["ОГРНИП", o.ogrnip || pending],
    ["Email", o.email || pending],
  ];
  return (
    <LegalPage href="/legal" title="Юридическая информация" updated="06.12.2026">
      <h2>Реквизиты</h2>
      <dl className="grid gap-3 sm:grid-cols-[160px_1fr]">
        {rows.map(([k, v]) => <div key={k} className="contents"><dt className="font-mono text-sm text-ink-2">{k}</dt><dd className={v === pending ? "text-loss-ink" : ""}>{v}</dd></div>)}
      </dl>
      <h2>Информация на сайте</h2>
      <p>Материалы сайта носят информационный характер и не являются публичной офертой. Условия работы, стоимость и сроки согласуются индивидуально.</p>
      <p>Расчёты калькуляторов — модельные оценки на основе введённых вами данных. Они не являются гарантией экономии, прибыли или иного результата.</p>
      <p>Модельные примеры в статьях отмечены как модельные и не являются описанием реальных проектов.</p>
      <h2>Персональные данные</h2>
      <p>Порядок обработки персональных данных описан в <Link href="/privacy" className="text-data-ink underline">политике конфиденциальности</Link>.</p>
    </LegalPage>
  );
}
