import { ButtonLink } from "@/components/ui/Button";
import { FaultBreak } from "@/components/svg/faults";

export default function NotFound() {
  return (
    <main className="bg-blueprint border-b-2 border-pipe">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-mono text-sm text-ink-2">Ошибка 404</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-pipe sm:text-6xl">Здесь труба обрывается</h1>
          <p className="mt-6 max-w-xl text-lg">Такой страницы нет — возможно, её переместили или ссылка с ошибкой.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">На главную</ButtonLink>
            <ButtonLink href="/leaks" variant="secondary">Бизнес-протечки</ButtonLink>
          </div>
        </div>
        <div className="border-2 border-pipe bg-paper p-4"><FaultBreak /></div>
      </div>
    </main>
  );
}
