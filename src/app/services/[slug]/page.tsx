import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, getService } from "@/content/services";
import { faults } from "@/components/Faults";
import { serviceIcons, ServiceGrid } from "@/components/ServiceGrid";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowIcon, MeterIcon } from "@/components/svg/icons";
import { site } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return {
    title: `${s.seo} — ${s.title}`,
    description: s.intro,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${s.seo} — ${s.title}`, description: s.intro, url: `/services/${s.slug}` },
  };
}

const List = ({ items, marker = "—" }: { items: string[]; marker?: string }) => (
  <ul className="grid gap-3">
    {items.map((t) => (
      <li key={t} className="flex gap-3 text-ink"><span aria-hidden className="font-mono text-loss-ink">{marker}</span><span>{t}</span></li>
    ))}
  </ul>
);

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const Icon = serviceIcons[s.icon];
  const n = String(services.indexOf(s) + 1).padStart(2, "0");
  const related = faults.filter((f) => s.faults.includes(f.code));
  // На странице аудита блок «Примеры» убран по решению владелицы; нумерация секций сдвигается.
  const showExamples = s.slug !== "diagnostika-protechek";
  const num = (i: number) => String(showExamples ? i : i - 1).padStart(2, "0");

  return (
    <main>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: s.title, alternateName: s.seo, description: s.intro,
        serviceType: s.seo, url: `${site.url}/services/${s.slug}`, provider: { "@type": "Person", name: site.name },
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }} />

      <PageHero crumbs={[{ href: "/services", label: "Услуги" }, { href: `/services/${s.slug}`, label: s.title }]}
        index={`№ ${n}`} eyebrow={s.seo} title={s.title} lead={s.intro}
        aside={<div className="hidden justify-self-center text-pipe lg:block"><Icon size={220} /></div>}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/diagnostics">Разобрать мой бизнес-процесс</ButtonLink>
        </div>
        <p className="mt-4 font-mono text-sm text-ink-2">{s.price ? `Стоимость: ${s.price}. Точную цену называем после диагностики.` : "Стоимость называем после бесплатной диагностики."}</p>
      </PageHero>

      <Section index="01" eyebrow="Когда нужна" title="Какие проблемы решает">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-2">Проблемы</h3>
            <div className="mt-4"><List items={s.problems} /></div>
          </div>
          <div className="border-2 border-loss bg-paper p-5">
            <h3 className="font-mono text-xs uppercase tracking-widest text-loss-ink">Признаки, что пора вызывать</h3>
            <div className="mt-4"><List items={s.symptoms} marker="!" /></div>
          </div>
        </div>
        {related.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {related.map(({ code, title, text, Art }) => (
              <div key={code} className="flex flex-col border border-line bg-paper sm:flex-row">
                <div className="bg-blueprint-sm border-b border-line p-2 sm:w-1/2 sm:border-b-0 sm:border-r"><Art /></div>
                <div className="p-4 sm:w-1/2">
                  <Tag tone="loss">{code}</Tag>
                  <p className="mt-2 font-bold text-pipe">{title}</p>
                  <p className="mt-1 text-sm text-ink-2">{text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>

      {showExamples && (
        <Section index="02" eyebrow="Примеры" title="Какие процессы чиним" tone="alt">
          <ul className="flex flex-wrap gap-3">
            {s.examples.map((e) => <li key={e} className="border-2 border-pipe bg-paper px-4 py-2 font-semibold text-pipe">{e}</li>)}
          </ul>
        </Section>
      )}

      <Section index={num(3)} eyebrow="Состав работ" title="Что входит в работу">
        <ol className="relative grid gap-6">
          <span aria-hidden className="absolute bottom-4 left-[19px] top-4 w-2 bg-pipe" />
          {s.deliverables.map((d, i) => (
            <li key={d} className="relative flex items-start gap-5">
              <span className="relative z-10 grid h-10 w-[46px] shrink-0 place-items-center border-[3px] border-pipe bg-paper font-mono text-sm text-pipe">{String(i + 1).padStart(2, "0")}</span>
              <p className="pt-1.5 text-lg">{d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section index={num(4)} eyebrow="Результат" title="Что получает бизнес" tone="blueprint">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="border border-line bg-paper p-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-ink-2">Результат</h3>
            <div className="mt-4"><List items={s.results} marker="✓" /></div>
          </div>
          <div className="border border-line bg-paper p-6">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-widest text-ink-2">Как измеряем</h3>
              <span className="text-pipe"><MeterIcon size={36} /></span>
            </div>
            <ul className="mt-4 grid gap-2">
              {s.metrics.map((m) => <li key={m} className="border-b border-line pb-2 font-mono text-sm text-data-ink">{m}</li>)}
            </ul>
            <p className="mt-4 text-sm text-ink-2">Метрики фиксируем до начала работ, чтобы сравнить «до» и «после».</p>
          </div>
        </div>
      </Section>

      <Section index={num(5)} eyebrow="Вопросы" title="Частые вопросы">
        <div className="grid max-w-3xl gap-3">
          {s.faq.map((f) => (
            <details key={f.q} className="group border border-line bg-paper open:border-pipe">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold text-pipe">
                {f.q}<span aria-hidden className="font-mono text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="px-5 pb-5 text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaBand title="Узнали свой бизнес?" text="На диагностическом созвоне разберём один процесс, найдём, где течёт, и обсудим, какие решения экономически оправданы."
        button="Найти свои протечки" />

      <Section eyebrow="Другие услуги" title="Что ещё можно починить" tone="alt">
        <ServiceGrid exclude={s.slug} />
        <p className="mt-8"><Link href="/services" className="inline-flex items-center gap-2 font-semibold text-pipe underline underline-offset-4">Все услуги и таблица неисправностей <ArrowIcon /></Link></p>
      </Section>
    </main>
  );
}
