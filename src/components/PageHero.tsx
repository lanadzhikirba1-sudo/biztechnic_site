import { Breadcrumbs, type Crumb } from "./seo/Breadcrumbs";
import { Eyebrow } from "./ui/Eyebrow";

export function PageHero({ crumbs, eyebrow, index, title, lead, children, aside }: {
  crumbs: Crumb[]; eyebrow?: string; index?: string; title: string; lead?: string; children?: React.ReactNode; aside?: React.ReactNode;
}) {
  return (
    <section className="bg-blueprint border-b-2 border-pipe">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16">
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "mt-10 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]" : "mt-10"}>
          <div>
            {eyebrow && <Eyebrow index={index}>{eyebrow}</Eyebrow>}
            <h1 className="mt-4 max-w-4xl hyphens-auto break-words text-4xl font-extrabold leading-[1.02] tracking-tight text-pipe sm:text-6xl">{title}</h1>
            {lead && <p className="mt-6 max-w-2xl text-lg text-ink">{lead}</p>}
            {children}
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}
