import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { FaultCards, FaultTable } from "@/components/Faults";
import { BpmnPipe, type BNode, type BFlow } from "@/components/BpmnPipe";
import { DropIcon, PipeIcon, ClogIcon, BreakIcon, ValveIcon, MeterIcon, GaugeIcon, ArrowIcon } from "@/components/svg/icons";
import { FieldsDemo } from "./FieldsDemo";

export const metadata: Metadata = {
  title: "Дизайн-система",
  robots: { index: false, follow: false },
};

const colors = [
  { name: "paper", hex: "#F4F2E9", use: "Основной фон" },
  { name: "paper-2", hex: "#E7E7DB", use: "Альтернативный фон" },
  { name: "pipe", hex: "#263D32", use: "Основной зелёный, заголовки, кнопки", c: "10.4" },
  { name: "pipe-2", hex: "#4C6253", use: "Вторичный зелёный", c: "5.9" },
  { name: "mint", hex: "#DCE6DC", use: "Подсветка, hover" },
  { name: "ink", hex: "#202820", use: "Основной текст", c: "13.5" },
  { name: "ink-2", hex: "#424840", use: "Вторичный текст", c: "8.4" },
  { name: "line", hex: "#D1CFC6", use: "Границы, сетка" },
  { name: "loss", hex: "#C16B50", use: "Потери — только графика", c: "3.4" },
  { name: "loss-ink", hex: "#9A4E36", use: "Потери — текст (добавлен)", c: "5.3" },
  { name: "data", hex: "#649CC6", use: "Данные — только графика", c: "2.6" },
  { name: "data-ink", hex: "#35668C", use: "Данные — текст, ссылки (добавлен)", c: "5.5" },
];

const icons = [
  ["Капля", DropIcon], ["Колено", PipeIcon], ["Засор", ClogIcon], ["Разрыв", BreakIcon],
  ["Вентиль", ValveIcon], ["Счётчик", MeterIcon], ["Манометр", GaugeIcon],
] as const;

const asisLanes = ["Клиент", "Администратор"];
const asisNodes: BNode[] = [
  { id: "s", type: "start", label: "Пишет в мессенджер", lane: 0, col: 0 },
  { id: "t1", type: "task", label: "Найти сообщение в трёх каналах", lane: 1, col: 1 },
  { id: "g", type: "gateway", label: "Ответил вовремя?", lane: 1, col: 2 },
  { id: "lost", type: "end", label: "Ушёл к конкуренту", lane: 0, col: 3, lost: true },
  { id: "t2", type: "task", label: "Записать вручную в блокнот", lane: 1, col: 3 },
  { id: "t3", type: "task", label: "Прийти и оплатить", lane: 0, col: 4 },
  { id: "e", type: "end", label: "Продажа", lane: 0, col: 5 },
];
const asisFlows: BFlow[] = [
  { from: "s", to: "t1", leak: { title: "Заявка без ответа", text: "Сообщения теряются между Instagram, WhatsApp и Telegram." } },
  { from: "t1", to: "g" },
  { from: "g", to: "lost", label: "нет", leak: { title: "Поздний ответ", text: "Клиент не дождался и купил у другого." } },
  { from: "g", to: "t2", label: "да" },
  { from: "t2", to: "t3", leak: { title: "Нет повторного контакта", text: "К диалогам забывают возвращаться, напоминаний нет." } },
  { from: "t3", to: "e", leak: { title: "Нет счётчика", text: "Владелец не знает фактическую конверсию заявок в оплату." } },
];
const tobeLanes = ["Клиент", "Система", "Администратор"];
const tobeNodes: BNode[] = [
  { id: "s", type: "start", label: "Заявка из любого канала", lane: 0, col: 0 },
  { id: "t1", type: "task", label: "Единая система заявок", lane: 1, col: 1 },
  { id: "g", type: "gateway", label: "Типовой вопрос?", lane: 1, col: 2 },
  { id: "t2", type: "task", label: "Ответ по шаблону", lane: 1, col: 3 },
  { id: "t3", type: "task", label: "Ответ и запись", lane: 2, col: 3 },
  { id: "t4", type: "task", label: "Запись и оплата", lane: 0, col: 4 },
  { id: "t5", type: "task", label: "Аналитика", lane: 1, col: 5 },
  { id: "e", type: "end", label: "Продажа учтена", lane: 1, col: 6 },
];
const tobeFlows: BFlow[] = [
  { from: "s", to: "t1" }, { from: "t1", to: "g" },
  { from: "g", to: "t2", label: "да" }, { from: "g", to: "t3", label: "нет" },
  { from: "t2", to: "t4" }, { from: "t3", to: "t4" }, { from: "t4", to: "t5" }, { from: "t5", to: "e" },
];

export default function DesignPage() {
  return (
    <main>
      <header className="bg-blueprint border-b-2 border-pipe">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <Eyebrow index="ЛИСТ 00">Дизайн-система · на согласовании</Eyebrow>
          <h1 className="mt-5 text-4xl sm:text-7xl font-extrabold tracking-tight leading-[0.98] text-pipe max-w-4xl">
            Ваш бизнес-сантехник
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-ink-2">
            Инженерное бюро, которое с юмором объясняет устройство бизнеса. Винтажный технический чертёж
            плюс швейцарская типографика.
          </p>
          <dl className="mt-10 grid max-w-xl grid-cols-2 border-2 border-pipe font-mono text-xs sm:text-sm">
            {[["Проект", "Business Plumber"], ["Лист", "00 / Компоненты"], ["Шрифты", "Golos Text · Plex Mono"], ["Дата", "29.11.2026"]].map(([k, v]) => (
              <div key={k} className="border-pipe p-3 odd:border-r [&:nth-child(-n+2)]:border-b">
                <dt className="uppercase text-ink-2">{k}</dt>
                <dd className="mt-1 text-pipe font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <Section index="01" eyebrow="Цвета" title="Палитра и контраст"
        lead="Цифра справа — контраст на основном фоне. Норма WCAG AA для текста — 4.5. Терракотовый и голубой из ТЗ оставлены для графики, для текста добавлены затемнённые оттенки.">
        <div className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
          {colors.map((c) => (
            <div key={c.name} className="bg-paper p-4">
              <div className="h-16 border border-line" style={{ background: c.hex }} />
              <div className="mt-3 flex items-baseline justify-between gap-2 font-mono text-xs">
                <span className="text-ink">{c.hex}</span>
                {c.c && <span className={Number(c.c) >= 4.5 ? "text-pipe" : "text-loss-ink"}>{c.c}</span>}
              </div>
              <p className="mt-1 text-sm text-ink-2 leading-snug">{c.use}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section index="02" eyebrow="Типографика" title="Шрифты" tone="alt">
        <div className="grid gap-10">
          <div>
            <p className="font-mono text-xs text-ink-2">H1 · Golos Text 800 · 72/64/40</p>
            <p className="mt-2 text-4xl sm:text-7xl font-extrabold tracking-tight leading-[0.98] text-pipe">У каждого бизнеса где-то течёт.</p>
          </div>
          <div>
            <p className="font-mono text-xs text-ink-2">H2 · Golos Text 800 · 48/30</p>
            <p className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-pipe">Что у вас сломалось?</p>
          </div>
          <div>
            <p className="font-mono text-xs text-ink-2">H3 · Golos Text 700 · 20</p>
            <p className="mt-2 text-xl font-bold text-pipe">Засорились процессы</p>
          </div>
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-ink-2">Текст · Golos Text 400 · 17/1.6</p>
            <p className="mt-2">Деньги, время, клиенты, информация. Иногда бизнес годами теряет ресурсы просто потому, что никто не разбирался, как устроены его процессы.</p>
          </div>
          <div>
            <p className="font-mono text-xs text-ink-2">Цифры и метки · IBM Plex Mono</p>
            <p className="mt-2 font-mono text-2xl text-pipe tabular-nums">300 × 0,15 × 0,30 × 80 = 1 080</p>
          </div>
        </div>
      </Section>

      <Section index="03" eyebrow="Элементы" title="Кнопки и метки">
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="/diagnostics">Вызвать сантехника на диагностику</ButtonLink>
          <ButtonLink href="/leaks" variant="secondary">Посмотреть типичные протечки</ButtonLink>
          <ButtonLink href="/leaks" variant="ghost">Читать разбор <ArrowIcon /></ButtonLink>
          <Button disabled>Недоступно</Button>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Tag>Продажи</Tag>
          <Tag tone="loss">Модельный пример</Tag>
          <Tag tone="data">Реальный кейс</Tag>
          <Tag tone="pipe">Протечка № 001</Tag>
        </div>
      </Section>

      <Section index="04" eyebrow="Пиктограммы" title="Детали трубопровода" tone="alt">
        <div className="grid grid-cols-3 gap-px border border-line bg-line sm:grid-cols-4 lg:grid-cols-7">
          {icons.map(([name, Icon]) => (
            <div key={name} className="grid place-items-center gap-3 bg-paper p-6 text-pipe">
              <Icon size={56} />
              <span className="font-mono text-xs text-ink-2">{name}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section index="05" eyebrow="Вариант А · карточки-неисправности" title="Что у вас сломалось?"
        lead="Каждая поломка — своя инженерная иллюстрация, код неисправности и ресурс, который теряется. На компьютере иллюстрация оживает при наведении.">
        <FaultCards />
      </Section>

      <Section index="05Б" eyebrow="Вариант Б · таблица неисправностей" title="Что у вас сломалось?" tone="alt"
        lead="Как раздел «Поиск неисправностей» в техническом руководстве: симптом → причина → какая услуга чинит.">
        <FaultTable />
      </Section>

      <Section index="06" eyebrow="Схемы" title="BPMN, проложенный трубами" tone="blueprint"
        lead="Нотация BPMN: дорожки участников, события, задачи и развилки, а потоки — трубы. Пример из статьи № 001. На телефоне схема разворачивается сверху вниз.">
        <div className="grid gap-6">
          <BpmnPipe title="Обработка заявок" lanes={asisLanes} nodes={asisNodes} flows={asisFlows} />
          <BpmnPipe variant="tobe" title="Обработка заявок" lanes={tobeLanes} nodes={tobeNodes} flows={tobeFlows} />
        </div>
      </Section>

      <Section index="07" eyebrow="Калькуляторы" title="Поля и показания" tone="alt"
        lead="Подписи, единицы, подсказки и ошибки ввода. Цифры справа — статичный пример.">
        <FieldsDemo />
      </Section>
    </main>
  );
}
