import { PageHero } from "./PageHero";
import { site } from "@/lib/site";

export const pending = "уточняется";
export const ownerComplete = () => Boolean(site.owner.inn && site.owner.ogrnip && site.owner.email);

export function LegalPage({ href, title, updated, children }: { href: string; title: string; updated: string; children: React.ReactNode }) {
  return (
    <main>
      <PageHero crumbs={[{ href, label: title }]} eyebrow="Документ" title={title} lead={`Редакция от ${updated}`} />
      <section className="bg-paper py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {!ownerComplete() && (
            <p role="note" className="mb-10 border-l-4 border-loss bg-paper-2 p-4 text-loss-ink">Черновик: часть реквизитов уточняется.</p>
          )}
          <div className="prose-bp [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-pipe">{children}</div>
        </div>
      </section>
    </main>
  );
}
