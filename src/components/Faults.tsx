import Link from "next/link";
import { Tag } from "./ui/Tag";
import { ButtonLink } from "./ui/Button";
import { ArrowIcon } from "./svg/icons";
import { ShowMore } from "./ShowMore";
import { FaultMoney, FaultClog, FaultBreak, FaultRoutine, FaultNoMeter, FaultPressure, FaultSlow, FaultCheckout, FaultSteps } from "./svg/faults";

export type Fault = {
  code: string; resource: string; title: string; text: string;
  symptom: string; cause: string; service: string; href: string; Art: () => React.ReactNode;
  /** подпись ссылки (по умолчанию «Где течёт») */
  cta?: string;
};

export const faults: Fault[] = [
  { code: "L-01", resource: "Деньги", title: "Утекают заявки", text: "Вы заплатили за клики в рекламе, а заявки теряются в мессенджерах. Клиенту забыли перезвонить, не вернулись напомнить о себе, не задали нужный вопрос — и заявка потеряна.",
    symptom: "Реклама приводит заявки, а продаж мало", cause: "Заявки теряются между каналами, никто не отвечает за их обработку", service: "Интеграция систем", href: "/services/prokladka-kommunikaciy", Art: FaultMoney },
  { code: "L-02", resource: "Время", title: "Засорились процессы", text: "Задачи теряются, и непонятно, кто за какую отвечает. Работа застревает между сотрудниками и отделами, сроки срываются.",
    symptom: "Задачи теряются, непонятно, кто за что отвечает", cause: "У процесса нет владельца и правил передачи задач", service: "Систематизация бизнеса", href: "/services/kapitalnyy-remont", Art: FaultClog },
  { code: "L-03", resource: "Данные", title: "Не соединены системы", text: "CRM, Instagram, WhatsApp и MAX живут отдельно. Сотрудники вручную переносят сообщения и данные клиентов между ними.",
    symptom: "Данные копируют из одной системы в другую", cause: "Сервисы не интегрированы", service: "Интеграция систем", href: "/services/prokladka-kommunikaciy", Art: FaultBreak },
  { code: "L-04", resource: "Люди", title: "Рутина сжигает всё время", text: "По несколько часов механической работы в день вместо активного поиска клиентов, улучшения качества, развития.",
    symptom: "Одни и те же действия каждый день", cause: "Повторяемые операции не автоматизированы", service: "Автоматизация рутины", href: "/tools/stoimost-ruchnoy-raboty", cta: "Посчитать стоимость рутины", Art: FaultRoutine },
  { code: "L-05", resource: "Аналитика", title: "Нет счётчиков",
    text: "Вы не знаете, сколько было заявок, сколько дошли до покупки, сколько отвалилось и из каких каналов пришли. Не знаете, с какой скоростью работают процессы и сколько они стоят. Не знаете точную себестоимость.",
    symptom: "Непонятно, сколько заявок, продаж и потерь", cause: "Нет системы сбора данных и регулярной отчётности", service: "Аналитика и отчётность", href: "/services/ustanovka-schetchikov", Art: FaultNoMeter },
  { code: "L-06", resource: "Нагрузка", title: "Слишком высокое давление", text: "Бизнес растёт, сотрудники перегружены, а существующие процессы не справляются.",
    symptom: "Люди перегружены, ошибок всё больше", cause: "Процессы не рассчитаны на рост", service: "Систематизация бизнеса", href: "/services/kapitalnyy-remont", Art: FaultPressure },
  { code: "L-07", resource: "Клиенты", title: "Слабый напор",
    text: "Клиенту отвечают через несколько часов. Новый за это время уходит к конкуренту, постоянный остаётся недоволен и не оставит хороший отзыв.",
    symptom: "Клиенту отвечают через несколько часов", cause: "Нет правил и ответственного за первый ответ, обращения разбросаны по каналам", service: "Интеграция систем", href: "/services/prokladka-kommunikaciy", Art: FaultSlow },
  { code: "L-08", resource: "Заказы", title: "Нельзя собрать корзину",
    text: "Клиент готов купить, но на сайте нет формы оплаты: корзину не собрать и сразу не оплатить — нужно писать, звонить, ждать счёт. Он уходит туда, где заказ оформляется в пару кликов.",
    symptom: "Посетители есть, а заказов мало", cause: "На сайте нет корзины и онлайн-оплаты", service: "Оптимизация пути до оплаты", href: "/services/remont-voronki", Art: FaultCheckout },
  { code: "L-09", resource: "Конверсия", title: "Много шагов до оплаты",
    text: "Клиент проходит много шагов, прежде чем нажмёт финальную кнопку, которая отдаст ему товар или услугу. На каждом этапе он может передумать.",
    symptom: "Клиенты начинают оформлять заказ и бросают", cause: "Слишком длинный путь до оплаты", service: "Оптимизация пути до оплаты", href: "/services/remont-voronki", Art: FaultSteps },
];

/** Порядок карточек на главной: сетка 3×3. */
const cardOrder = ["L-01", "L-02", "L-03", "L-04", "L-07", "L-06", "L-05", "L-08", "L-09"];
/** На телефоне сразу видно столько карточек, остальные — под «Показать ещё». */
const MOBILE_VISIBLE = 5;
const ordered = () => cardOrder.map((c) => faults.find((f) => f.code === c)!);

/** Вариант А — карточки-неисправности с иллюстрацией */
export function FaultCards() {
  return (
    <ShowMore hidden={faults.length - MOBILE_VISIBLE} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {ordered().map(({ code, resource, title, text, href, Art, cta }, i) => (
        <div key={code} className={`anim-on-hover corner-ticks flex-col ${i >= MOBILE_VISIBLE ? "max-sm:hidden max-sm:group-data-[open=true]:flex" : ""} flex border border-line bg-paper transition-colors hover:border-pipe`}>
          <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs uppercase tracking-wider">
            <span className="text-ink-2">Неисправность <span className="text-pipe font-medium">{code}</span></span>
            <Tag tone="loss">{resource}</Tag>
          </div>
          <div className="bg-blueprint-sm border-b border-line px-2 py-3">
            <Art />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-xl font-bold leading-tight text-pipe">{title}</h3>
            <p className="mt-2 text-base text-ink-2">{text}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
              <Link href={href} className="group inline-flex items-center gap-2 font-semibold text-pipe underline decoration-2 underline-offset-4 hover:decoration-loss">
                {cta ?? "Как исправить"} <ArrowIcon />
              </Link>
              <ButtonLink href="/diagnostics" className="min-h-10! px-4! text-sm!">Заказать диагностику</ButtonLink>
            </div>
          </div>
        </div>
      ))}
    </ShowMore>
  );
}

/** Вариант Б — таблица неисправностей, как в техническом руководстве */
export function FaultTable() {
  return (
    <div className="border-2 border-pipe bg-paper">
      <div className="hidden md:grid grid-cols-[5rem_1fr_1fr_14rem] border-b-2 border-pipe bg-pipe font-mono text-xs uppercase tracking-wider text-paper">
        {["Код", "Симптом", "Вероятная причина", "Что делать"].map((h) => <div key={h} className="px-4 py-3">{h}</div>)}
      </div>
      {faults.map(({ code, symptom, cause, service, href }) => (
        <Link key={code} href={href} className="group grid gap-1 border-b border-line px-4 py-4 last:border-b-0 hover:bg-mint md:grid-cols-[5rem_1fr_1fr_14rem] md:gap-0 md:px-0 md:py-0">
          <div className="font-mono text-sm text-loss-ink md:px-4 md:py-4">{code}</div>
          <div className="font-semibold text-ink md:px-4 md:py-4">{symptom}</div>
          <div className="text-ink-2 md:border-l md:border-line md:px-4 md:py-4"><span className="md:hidden font-mono text-xs uppercase text-ink-2">Причина: </span>{cause}</div>
          <div className="mt-1 flex items-center gap-2 font-semibold text-pipe md:mt-0 md:border-l md:border-line md:px-4 md:py-4">
            {service} <ArrowIcon className="shrink-0 transition-transform group-hover:translate-x-1" />
          </div>
        </Link>
      ))}
    </div>
  );
}
