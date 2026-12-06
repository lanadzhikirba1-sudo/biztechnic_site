import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { ManualWorkCalc } from "@/components/calc/ManualWorkCalc";
import { LostLeadsCalc } from "@/components/calc/LostLeadsCalc";
import { ButtonLink } from "@/components/ui/Button";
import { getTool, tools } from "@/content/tools";

export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = getTool((await params).slug);
  if (!t) return {};
  return { title: t.seo, description: t.description, alternates: { canonical: `/tools/${t.slug}` } };
}

const calcs: Record<string, React.ReactNode> = {
  "stoimost-ruchnoy-raboty": <ManualWorkCalc />,
  "poteryannye-zayavki": <LostLeadsCalc />,
};

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = getTool((await params).slug);
  if (!t) notFound();
  const other = tools.filter((x) => x.slug !== t.slug);
  return (
    <main>
      <PageHero crumbs={[{ href: "/tools", label: "Инструменты" }, { href: `/tools/${t.slug}`, label: t.title }]}
        eyebrow={t.question} index={t.no} title={t.title} lead={t.lead} />
      <section className="bg-blueprint py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">{calcs[t.slug]}</div>
      </section>
      {other.length > 0 && (
        <section className="bg-paper py-12">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 sm:px-6">
            <p className="font-semibold text-pipe">Другие приборы:</p>
            {other.map((o) => <ButtonLink key={o.slug} href={`/tools/${o.slug}`} variant="secondary">{o.title}</ButtonLink>)}
          </div>
        </section>
      )}
    </main>
  );
}
