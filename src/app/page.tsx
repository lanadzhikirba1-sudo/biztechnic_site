import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { FaultCards } from "@/components/Faults";
import { ConnectScheme } from "@/components/home/ConnectScheme";
import { PipeCards } from "@/components/home/PipeCards";
import { RepairSteps } from "@/components/home/RepairSteps";
import { ManualWorkCalc } from "@/components/calc/ManualWorkCalc";
import { ServiceGrid } from "@/components/ServiceGrid";
import { publishedCases } from "@/content/cases";
import { leakTeasers } from "@/content/leaks";
import { site } from "@/lib/site";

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
            <Eyebrow>Бизнес-анализ · Автоматизация · AI</Eyebrow>
            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[0.98] tracking-tight text-pipe sm:text-7xl">
              У каждого бизнеса где-то течёт.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink">
              Деньги, время, клиенты, информация. Иногда бизнес годами теряет ресурсы просто потому, что никто не разбирался, как устроены его процессы.
            </p>
            <p className="mt-4 max-w-xl text-lg text-ink-2">
              Нахожу, где бизнес теряет ресурсы, ремонтирую процессы, соединяю системы и автоматизирую рутину.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/diagnostics">Вызвать бизнес-техника на диагностику</ButtonLink>
              <ButtonLink href="/leaks" variant="secondary">Посмотреть типичные бизнес-протечки</ButtonLink>
            </div>
            <p className="mt-4 font-mono text-sm text-ink-2">30 минут бесплатной диагностики. Обсудим ваши процессы и возможные точки улучшения.</p>
          </div>
          <ConnectScheme />
        </div>
      </section>

      {/* 2. Трубы бизнеса */}
      <Section index="01" eyebrow="Трубы бизнеса" title="Соединены ли ваши трубы?" tone="alt"
        lead="Чтобы клиенты, заявки, информация и в итоге деньги не утекали.">
        <PipeCards />
      </Section>

      {/* 3. Что у вас сломалось? */}
      <Section index="02" eyebrow="Неисправности" title="Что у вас сломалось?">
        <FaultCards />
      </Section>

      {/* 3. Библиотека протечек */}
      <Section index="03" eyebrow="Библиотека бизнес-протечек" title="Возможно, ваш бизнес уже сталкивался с этим." tone="alt"
        lead="Разбираем реальные механизмы бизнес-проблем: от потерянных заявок до неэффективного управления запасами.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {leakTeasers.map((a) => (
            <Card key={a.no} number={a.no} title={a.title}
              meta={<div className="flex flex-wrap gap-2"><Tag>{a.category}</Tag>{a.status === "soon" && <Tag tone="data">Готовится</Tag>}</div>} />
          ))}
        </div>
      </Section>

      {/* 4. Калькулятор */}
      <Section index="04" eyebrow="Калькулятор ручной работы" title="Сколько денег утекает из вашего бизнеса?" tone="blueprint"
        lead="Посчитайте, во что обходится ручная работа и сколько ресурсов может высвободить автоматизация. Без регистрации.">
        <ManualWorkCalc />
      </Section>

      {/* 5. Услуги */}
      <Section index="05" eyebrow="Услуги" title="Что можно починить">
        <ServiceGrid />
      </Section>

      {/* 6. Кейсы — только подтверждённые */}
      {cases.length > 0 && (
        <Section index="06" eyebrow="Кейсы" title="Уже починили" tone="alt">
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
      <Section index={cases.length ? "07" : "06"} eyebrow="Порядок работ" title="Как происходит ремонт" tone={cases.length ? "paper" : "alt"}>
        <RepairSteps />
      </Section>

      {/* 8. Об эксперте */}
      <Section index={cases.length ? "08" : "07"} eyebrow="Об эксперте" title="Кто чинит">
        <div className="grid gap-8 md:grid-cols-[280px_1fr] md:gap-12">
          <figure className="corner-ticks h-fit border-2 border-pipe bg-paper p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/lana.jpg" alt="Лана Джикирба" width={600} height={600} loading="lazy" className="aspect-square w-full object-cover" />
            <figcaption className="px-1 pt-2"><b className="text-pipe">Лана Джикирба</b><br /><span className="text-sm text-ink-2">бизнес-аналитик и продуктовый инженер</span></figcaption>
          </figure>
          <div className="max-w-2xl text-lg">
            <p>Более 7 лет в аналитике и развитии цифровых продуктов в финтехе, ритейле и FMCG: Т-Банк · Инвестиции, PwC, SBDA Group, Salmon.</p>
            <p className="mt-4 text-ink-2">Умею разбираться в сложных системах, находить первопричины проблем, проектировать решения и переводить потребности бизнеса на язык технологий.</p>
            <p className="mt-6 border-l-4 border-loss pl-5 text-2xl font-bold leading-snug text-pipe">Не начинаю с выбора AI-инструмента. Начинаю с понимания задачи.</p>
            <div className="mt-8">
              <ButtonLink href="/about" variant="secondary">Подробнее обо мне</ButtonLink>
            </div>
          </div>
        </div>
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
              {["Разберём один из ваших бизнес-процессов.", "Сформулируем гипотезы о причинах потерь.", "Определим возможные варианты решения.", "Обсудим целесообразность автоматизации."].map((t, i) => (
                <li key={t} className="flex gap-4 border-b border-pipe-2 pb-3 text-lg text-paper">
                  <span className="font-mono text-mint">{String(i + 1).padStart(2, "0")}</span>{t}
                </li>
              ))}
            </ol>
            <a href="/diagnostics" className="mt-8 inline-flex min-h-12 items-center justify-center bg-paper px-6 font-semibold text-pipe hover:bg-mint">
              Вызвать бизнес-техника на диагностику
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}
