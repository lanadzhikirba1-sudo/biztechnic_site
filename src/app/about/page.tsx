import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Readout } from "@/components/ui/Readout";
import { site } from "@/lib/site";
import { TrustList } from "@/components/TrustBlock";

export const metadata: Metadata = {
  title: "Лана Джикирба — бизнес-аналитик и продуктовый инженер",
  description: "Более 7 лет в аналитике и развитии цифровых продуктов в финтехе, ритейле и FMCG: процессы, интеграции, сайты, Telegram Mini Apps, ИИ-инструменты и аналитика.",
  alternates: { canonical: "/about" },
};

const figures: [string, string, string][] = [
  ["7+ лет", "в аналитике цифровых продуктов", "финтех, ритейл, FMCG"],
  ["20 → 1–3 дня", "срок обработки возвратов", "финтех-компания"],
  ["неделя → день", "настройка бонусов, ошибок на 90 % меньше", "Т-Банк · Инвестиции"],
  ["7 → 1 день", "срок получения данных по прямым продажам", "Т-Банк · Инвестиции"],
  ["12 → 3 шага", "путь клиента до оплаты", "Algarve Quest"],
];

const career: [string, string, string, string][] = [
  ["2026 — н. в.", "Фриланс-проекты", "Business analyst and Product Engineer", "Цифровые решения для учёта, продаж, поддержки и аналитики."],
  ["2025–2026", "Финтех-компания", "Business analyst", "CRM и ML-бот, процессы поддержки от самообслуживания до бэк-офиса."],
  ["2024–2025", "SBDA Group", "Business analyst", "SaaS для управления продажами, запасами и прогнозирования спроса в FMCG."],
  ["2020–2023", "Т-Банк · Инвестиции", "Business Analyst", "Механики активации клиентов, прямые продажи, бонусные начисления."],
  ["2020", "РТ Доктис", "Business Analyst", "Телемедицинская платформа, партнёрские интеграции."],
  ["2019–2020", "PwC", "Business Analyst", "Трансформация крупной FMCG-компании."],
];

const tools: [string, string][] = [
  ["Анализ и проектирование", "BPMN, UML, бизнес- и системные требования, REST API, Swagger, Postman"],
  ["Аналитика", "SQL, продуктовые метрики, A/B-тесты, воронки, юнит-экономика"],
  ["Разработка и автоматизация", "Python, Node.js, React, TypeScript, Supabase, Make, Google Apps Script, GA4, Claude API, Whisper"],
];

const principles: [string, string][] = [
  ["Сначала задача", "Не начинаем с выбора AI-инструмента. Начинаем с понимания задачи."],
  ["Самое простое решение", "Если проблему можно решить изменением процесса, не продаём автоматизацию. Если достаточно автоматизации — не продаём AI."],
  ["Только проверенные цифры", "Не обещаем результатов, которые нельзя измерить, и не публикуем неподтверждённые кейсы."],
];

export default function AboutPage() {
  const o = site.owner;
  return (
    <main>
      <PageHero crumbs={[{ href: "/about", label: "О нас" }]} eyebrow="Кто чинит" title="Лана Джикирба"
        lead="Бизнес-аналитик и продуктовый инженер. Более 7 лет в аналитике и развитии цифровых продуктов в финтехе, ритейле и FMCG. Проектируем процессы и интеграции, разрабатываем сайты, Telegram Mini Apps и ИИ-инструменты, настраиваем аналитику для оценки результатов."
        aside={
          <figure className="corner-ticks mx-auto w-full max-w-xs border-2 border-pipe bg-paper p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/about/lana.jpg" alt="Лана Джикирба" width={600} height={600} className="aspect-square w-full object-cover" />
            <figcaption className="px-1 pt-2 font-mono text-xs text-ink-2">Лана Джикирба · Business Process Technician</figcaption>
          </figure>
        }>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
          <li><a className="text-data-ink underline" href={`mailto:${o.email}`}>{o.email}</a></li>
          <li><a className="text-data-ink underline" href={`https://t.me/${o.telegram}`} target="_blank" rel="noopener">Telegram @{o.telegram}</a></li>
          <li><a className="text-data-ink underline" href={`https://wa.me/${o.whatsapp}`} target="_blank" rel="noopener">WhatsApp</a></li>
          <li><a className="text-data-ink underline" href={`tel:${o.phone.replace(/[^\d+]/g, "")}`}>{o.phone}</a></li>
        </ul>
      </PageHero>

      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-2">Показания приборов</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {figures.map(([v, l, n]) => <Readout key={l} label={n} value={v} note={l} tone="data" />)}
          </div>
        </div>
      </section>

      <section className="bg-blueprint border-y-2 border-pipe py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-pipe sm:text-4xl">Опыт</h2>
          <ol className="relative mt-10 grid gap-8 border-l-[10px] border-pipe pl-6 sm:pl-8">
            {career.map(([y, co, role, t]) => (
              <li key={co} className="relative">
                <span aria-hidden className="absolute -left-[calc(1.5rem+17px)] top-1 h-5 w-5 rounded-full border-4 border-pipe bg-paper sm:-left-[calc(2rem+17px)]" />
                <p className="font-mono text-sm text-ink-2">{y}</p>
                <h3 className="mt-1 text-xl font-bold text-pipe">{co} <span className="font-mono text-sm font-normal text-data-ink">· {role}</span></h3>
                <p className="mt-1 text-ink-2">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-pipe">Инструменты</h2>
            <dl className="mt-6 grid gap-5">
              {tools.map(([k, v]) => <div key={k}><dt className="font-semibold">{k}</dt><dd className="mt-1 text-ink-2">{v}</dd></div>)}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-pipe">Образование</h2>
            <ul className="mt-6 grid gap-4">
              <li><b>МГУ им. М. В. Ломоносова</b><br /><span className="text-ink-2">Высшая школа бизнеса · Международный бизнес · 2020</span></li>
              <li><b>РАНХиГС</b><br /><span className="text-ink-2">Институт отраслевого менеджмента · Управление проектами · 2018</span></li>
            </ul>
            <h2 className="mt-10 text-xl font-bold text-pipe">Языки консультаций</h2>
            <p className="mt-2 text-ink-2">Русский, английский (B2)</p>
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          {principles.map(([t, d], i) => (
            <div key={t} className="corner-ticks border border-line bg-paper p-6">
              <p className="font-mono text-sm text-ink-2">Принцип {String(i + 1).padStart(2, "0")}</p>
              <h2 className="mt-4 text-xl font-bold text-pipe">{t}</h2>
              <p className="mt-3 text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-pipe">Как работаю, чтобы вы не рисковали</h2>
          <div className="mt-8"><TrustList /></div>
        </div>
      </section>
      <CtaBand title="Не уверены, нужен ли AI?" text="Начнём с задачи, а не с технологии. 30 минут бесплатной диагностики." />
    </main>
  );
}
