import type { Metadata } from "next";
import { ArticleLayout, type ArticleSection } from "@/components/article/ArticleLayout";
import { BpmnPipe } from "@/components/BpmnPipe";
import { LostLeadsCalc } from "@/components/calc/LostLeadsCalc";
import { asisLanes, asisNodes, asisFlows, tobeLanes, tobeNodes, tobeFlows } from "@/content/schemes/leadHandling";

// Образец шаблона статьи. Не индексируется и не попадает в sitemap — текст статей пишется после Wordstat.
export const metadata: Metadata = { title: "Шаблон статьи", robots: { index: false, follow: false } };

const ph = (t: string) => <p className="border-l-4 border-data pl-4 text-ink-2">{t}</p>;

const sections: ArticleSection[] = [
  { id: "situation", title: "Знакомая ситуация", body: ph("Короткая сцена из жизни бизнеса, в которой читатель узнаёт себя.") },
  { id: "symptoms", title: "Симптомы", body: <ul><li>Признак, который видит владелец</li><li>Ещё один признак</li><li>Цифра, которая «не сходится»</li></ul> },
  { id: "as-is", title: "Как устроено сейчас (AS-IS)", body: <><BpmnPipe title="Обработка заявок" lanes={asisLanes} nodes={asisNodes} flows={asisFlows} />{ph("Нажмите на капли — это места протечек.")}</> },
  { id: "causes", title: "Первопричины", body: ph("Почему так происходит: процесс, роли, инструменты, данные.") },
  { id: "self-check", title: "Самостоятельная диагностика", body: ph("3–5 вопросов, которые владелец может проверить сам за 15 минут.") },
  { id: "economics", title: "Экономика протечки", body: <>{ph("Модельный расчёт с явными допущениями. Не путать с реальным кейсом.")}<LostLeadsCalc /></> },
  { id: "to-be", title: "Как может быть (TO-BE)", body: <BpmnPipe variant="tobe" title="Обработка заявок" lanes={tobeLanes} nodes={tobeNodes} flows={tobeFlows} /> },
  { id: "alternatives", title: "Альтернативы", body: ph("Варианты решения от простого к сложному, с плюсами и минусами.") },
  { id: "when", title: "Когда нужен процесс, автоматизация или AI", body: ph("Если хватает изменения процесса — не продаём автоматизацию. Если хватает автоматизации — не продаём AI.") },
  { id: "risks", title: "Риски", body: ph("Что может пойти не так при внедрении.") },
  { id: "metrics", title: "Метрики", body: ph("Что измерять до и после: время ответа, доля потерянных заявок, конверсия.") },
  { id: "checklist", title: "Чек-лист", body: (
    <ul className="!list-none grid gap-2">{["Пункт проверки 1", "Пункт проверки 2", "Пункт проверки 3"].map((t) => (
      <li key={t} className="!pl-0 before:!hidden"><label className="flex items-center gap-3"><input type="checkbox" className="size-5 accent-pipe" />{t}</label></li>))}</ul>) },
  { id: "related", title: "Связанные материалы", body: ph("Ссылки на статьи, услуги и калькуляторы по теме.") },
];

export default function ArticleTemplate() {
  return (
    <ArticleLayout no="000" slug="shablon" category="Шаблон" model title="Заголовок статьи о конкретной протечке"
      lead="Лид: одно-два предложения о проблеме и о том, что читатель узнает из статьи." sections={sections}
      cta={{ title: "Не знаете, сколько клиентов теряет ваш бизнес?", text: "Разберём процесс обработки заявок на 30-минутном созвоне.", button: "Разобрать мой бизнес-процесс" }} />
  );
}
