import Link from "next/link";

// Временная заглушка: главная — этап A2.
export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24">
      <p className="font-mono text-sm uppercase tracking-widest text-ink-2">В работе · этап A2</p>
      <h1 className="mt-4 text-4xl font-extrabold text-pipe">У каждого бизнеса где-то течёт.</h1>
      <p className="mt-6">
        <Link className="underline text-data-ink" href="/design">Дизайн-система →</Link>
      </p>
    </main>
  );
}
