import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FaultCards } from "@/components/Faults";
import { WiringScheme } from "@/components/home/WiringScheme";
import { RepairSteps } from "@/components/home/RepairSteps";
import { ManualWorkCalc } from "@/components/calc/ManualWorkCalc";
import { ServiceGrid } from "@/components/ServiceGrid";
import { publishedCases } from "@/content/cases";
import { site } from "@/lib/site";
import { MessengerLinks } from "@/components/Messengers";
import { SalonPains, SalonCaseNote } from "@/components/SalonBlock";
import { TrustList } from "@/components/TrustBlock";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — бизнес-анализ, автоматизация и AI` },
  description: site.description,
};


export default function Home() {
  const cases = publishedCases();
  return (
    <main>
      {/* 1. Первый экран */}
      <section className="bg-blueprint border-b-2 border-pipe">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div>
            <Eyebrow>Анализ и разработка бизнес-процессов</Eyebrow>
            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[0.98] tracking-tight text-pipe sm:text-7xl">
              У каждого бизнеса где-то течёт.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink">
              Время, клиенты, информация — и как итог деньги.
            </p>
            <p className="mt-4 max-w-xl text-lg text-ink-2">
              Находим, где бизнес теряет ресурсы, ремонтируем процессы, соединяем системы и автоматизируем рутину.
            </p>
            {/* На телефоне главная кнопка — справа, под большим пальцем; пояснение — сразу под ней */}
            <div className="mt-8 flex flex-col items-end gap-2 sm:items-start">
              <ButtonLink href="/diagnostics">Вызвать бизнес-техника на диагностику</ButtonLink>
              <p className="max-w-sm text-right font-mono text-sm text-ink-2 sm:text-left">30 минут бесплатной диагностики. Обсудим ваши процессы и возможные точки улучшения.</p>
              <MessengerLinks className="mt-3 items-end sm:items-start [&>p]:text-right sm:[&>p]:text-left" />
              <ButtonLink href="#gde-techet" variant="ghost" className="mt-1">Посмотреть типичные протечки</ButtonLink>
            </div>
          </div>
          <WiringScheme />
        </div>
      </section>

      {/* 1а. Отраслевой вход: клиент приходит к мастеру */}
      <Section eyebrow="Салоны · студии · детские игровые" title="Клиент приходит к мастеру? Обычно течёт здесь" tone="alt">
        <SalonPains />
        <SalonCaseNote />
        <div className="mt-6"><ButtonLink href="/services/dlya-salonov" variant="secondary">Подробнее для салонов и студий</ButtonLink></div>
      </Section>

      {/* 2. Что у вас сломалось? */}
      <Section id="gde-techet" index="01" eyebrow="Неисправности" title="Проверьте, где у вас течёт">
        <FaultCards />
      </Section>

      {/* 4. Калькулятор */}
      <Section index="02" eyebrow="Калькулятор ручной работы" title="Сколько денег утекает из вашего бизнеса?" tone="blueprint"
        lead="Посчитайте, во что обходится ручная работа и сколько ресурсов может высвободить автоматизация. Без регистрации.">
        <ManualWorkCalc />
      </Section>

      {/* 5. Услуги */}
      <Section index="03" eyebrow="Услуги" title="С чем поможем">
        <ServiceGrid />
      </Section>

      {/* 6. Кейсы — только подтверждённые */}
      {cases.length > 0 && (
        <Section index="04" eyebrow="Кейсы" title="Уже починили" tone="alt">
          <div className="grid gap-4 md:grid-cols-2">
            {cases.map((c) => (
              <Card key={c.slug} number={c.no} title={c.title} href={`/cases/${c.slug}`} meta={<span className="font-mono text-sm text-ink-2">{c.client} · {c.industry}</span>}>
                <p><b>Проблема:</b> {c.problem}</p><p className="mt-2 font-semibold text-pipe">{c.result}</p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {/* 7. Как происходит ремонт */}
      <Section index={cases.length ? "05" : "04"} eyebrow="Порядок работ" title="Как происходит ремонт" tone={cases.length ? "paper" : "alt"}>
        <RepairSteps />
      </Section>

      {/* 8. Об эксперте */}
      <Section index={cases.length ? "06" : "05"} eyebrow="Об эксперте" title="Кто чинит">
        <div className="grid gap-8 md:grid-cols-[280px_1fr] md:gap-12">
          <figure className="corner-ticks h-fit border-2 border-pipe bg-paper p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/lana.jpg" alt="Лана Джикирба" width={600} height={600} loading="lazy" className="aspect-square w-full object-cover" />
            <figcaption className="px-1 pt-2"><b className="text-pipe">Лана Джикирба</b><br /><span className="text-sm text-ink-2">бизнес-аналитик и продуктовый инженер</span></figcaption>
          </figure>
          <div className="max-w-2xl text-lg">
            <p>Более 7 лет в аналитике и развитии цифровых продуктов в финтехе, ритейле и FMCG: Т-Банк · Инвестиции, PwC, SBDA Group.</p>
            <p className="mt-4 text-ink-2">Умеем разбираться в сложных системах, находить первопричины проблем, проектировать решения и переводить потребности бизнеса на язык технологий.</p>
            <p className="mt-6 border-l-4 border-loss pl-5 text-2xl font-bold leading-snug text-pipe">Не начинаем с выбора AI-инструмента. Начинаем с понимания задачи.</p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="secondary">Подробнее о нас</ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 8а. Снятие риска */}
      <Section eyebrow="Без риска" title="Как работаю, чтобы вы не рисковали">
        <TrustList />
      </Section>

      {/* 9. Финальный CTA */}
      <Section tone="dark" eyebrow="Диагностика" className="[&_p:first-child]:text-mint">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-paper sm:text-6xl">Не знаете, где течёт?</h2>
            <p className="mt-6 text-lg text-mint">
              Не нужно заранее знать, какой AI-инструмент вам нужен, составлять техническое задание или разбираться в автоматизации.
              Достаточно рассказать, как работает ваш бизнес и что в его работе вас не устраивает.
            </p>
          </div>
          <div>
            <p className="text-xl font-bold text-paper">30 минут бесплатной диагностики. Обсудим ваши процессы и возможные точки улучшения.</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-mint">На первом созвоне</p>
            <ol className="mt-4 grid gap-3">
              {["Обсудим, какие бизнес-процессы есть в вашем бизнесе.", "Выясним, как они сейчас устроены и где больше всего проблем.", "Сформулируем гипотезы о причинах проблем.", "Обсудим, что и как можно исправить."].map((t, i) => (
                <li key={t} className="flex gap-4 border-b border-pipe-2 pb-3 text-lg text-paper">
                  <span className="font-mono text-mint">{String(i + 1).padStart(2, "0")}</span>{t}
                </li>
              ))}
            </ol>
            <a href="/diagnostics" className="mt-8 inline-flex min-h-12 items-center justify-center bg-paper px-6 font-semibold text-pipe hover:bg-mint">
              Вызвать бизнес-техника на диагностику
            </a>
            <MessengerLinks className="mt-6" tone="dark" />
          </div>
        </div>
      </Section>
    </main>
  );
}
