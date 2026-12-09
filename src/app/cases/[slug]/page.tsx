import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { getCase, publishedCases } from "@/content/cases";

export const dynamicParams = false;
export const generateStaticParams = () => publishedCases().map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCase((await params).slug);
  return c ? { title: c.title, description: c.lead, alternates: { canonical: `/cases/${c.slug}` } } : {};
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  const sections = c.sections.map((s) => ({ id: s.id, title: s.title, body: s.text.length > 1 && s.id !== "measurement" && s.id !== "solution"
    ? <ul>{s.text.map((t) => <li key={t}>{t}</li>)}</ul> : <>{s.text.map((t) => <p key={t}>{t}</p>)}</> }));
  if (c.price) sections.push({ id: "price", title: "Стоимость", body: <p>{c.price}. Точная цена зависит от задачи — называем её после диагностики.</p> });
  if (c.links?.length) sections.push({ id: "links", title: "Ссылки", body: <ul>{c.links.map((l) => <li key={l.href}><a href={l.href} className="text-data-ink underline" target="_blank" rel="noopener">{l.label}</a></li>)}</ul> });
  return (
    <ArticleLayout kind="case" no={c.no} slug={c.slug} category={`${c.client} · ${c.industry} · ${c.year}`} title={c.title} lead={c.lead} sections={sections}
      cta={c.cta ?? { title: "Платите за сервис больше, чем он приносит?", text: "Разберём ваш процесс и посчитаем, что выгоднее: готовое решение или своё." }} />
  );
}
