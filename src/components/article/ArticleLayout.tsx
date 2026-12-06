import { Breadcrumbs } from "../seo/Breadcrumbs";
import { Tag } from "../ui/Tag";
import { CtaBand } from "../CtaBand";
import { ReadTracking } from "./ReadTracking";

export type ArticleSection = { id: string; title: string; body: React.ReactNode };

/** Шаблон статьи «Бизнес-протечки» (ТЗ §6): шапка с номером, оглавление, разделы, CTA. */
export function ArticleLayout({ kind = "leak", no, slug, category, title, lead, model, sections, cta }: {
  kind?: "leak" | "case"; no: string; slug: string; category: string; title: string; lead: string; model?: boolean;
  sections: ArticleSection[]; cta: { title: string; text?: string; button?: string };
}) {
  return (
    <main>
      {kind === "leak" && <ReadTracking id={no} slug={slug} cluster={category} />}
      <header className="bg-blueprint border-b-2 border-pipe">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16">
          <Breadcrumbs items={kind === "leak" ? [{ href: "/leaks", label: "Бизнес-протечки" }, { href: `/leaks/${slug}`, label: `№ ${no}` }]
            : [{ href: "/cases", label: "Кейсы" }, { href: `/cases/${slug}`, label: category }]} />
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-ink-2">{kind === "leak" ? "Протечка" : "Ремонт"} № {no}</span>
            <Tag>{category}</Tag>
            {model && <Tag tone="data">Модельный пример</Tag>}
          </div>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight text-pipe sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg">{lead}</p>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[220px_1fr] lg:py-16">
        <nav aria-label="Оглавление" className="lg:sticky lg:top-24 lg:h-fit">
          <details open className="border border-line bg-paper-2 p-4 lg:border-0 lg:bg-transparent lg:p-0">
            <summary className="cursor-pointer font-mono text-xs uppercase tracking-widest text-ink-2">Оглавление</summary>
            <ol className="mt-3 grid gap-2 text-sm">
              {sections.map((s, i) => (
                <li key={s.id} className="flex gap-2"><span className="font-mono text-ink-2">{String(i + 1).padStart(2, "0")}</span>
                  <a href={`#${s.id}`} className="text-pipe hover:underline">{s.title}</a></li>
              ))}
            </ol>
          </details>
        </nav>
        <article id="article" className="min-w-0">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 border-t-2 border-pipe pb-12 pt-6 first:border-t-0 first:pt-0">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-2">{String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-pipe sm:text-3xl">{s.title}</h2>
              <div className="prose-bp mt-5 max-w-3xl">{s.body}</div>
            </section>
          ))}
        </article>
      </div>
      <CtaBand title={cta.title} text={cta.text} button={cta.button} />
    </main>
  );
}
