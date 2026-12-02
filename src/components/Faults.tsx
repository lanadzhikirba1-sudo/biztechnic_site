import Link from "next/link";
import { Tag } from "./ui/Tag";
import { cn } from "./ui/cn";
import { ArrowIcon } from "./svg/icons";
import { FaultMoney, FaultClog, FaultBreak, FaultRoutine, FaultNoMeter, FaultPressure, FaultSlow } from "./svg/faults";

export type Fault = {
  code: string; resource: string; title: string; text: string;
  symptom: string; cause: string; service: string; href: string; Art: () => React.ReactNode;
  /** акцентная карточка на всю ширину */
  wide?: boolean;
};

export const faults: Fault[] = [
  { code: "L-01", resource: "Деньги", title: "Утекают деньги", text: "Неэффективные операции, ошибки, лишние расходы и недополученная выручка.",
    symptom: "Выручка растёт, а денег больше не становится", cause: "Потери не измеряются: ошибки, лишние расходы, упущенные продажи", service: "Диагностика протечек", href: "/leaks", Art: FaultMoney },
  { code: "L-02", resource: "Время", title: "Засорились процессы", text: "Задержки, согласования, очереди задач и постоянные переделки.",
    symptom: "Задачи неделями стоят в очередях", cause: "Лишние согласования, у процесса нет владельца", service: "Ремонт процессов", href: "/leaks", Art: FaultClog },
  { code: "L-03", resource: "Данные", title: "Не соединены системы", text: "Сотрудники вручную переносят информацию между сервисами.",
    symptom: "Данные копируют из одной системы в другую", cause: "Сервисы не интегрированы", service: "Прокладка коммуникаций", href: "/leaks", Art: FaultBreak },
  { code: "L-04", resource: "Люди", title: "Замучила рутина", text: "Люди выполняют повторяющиеся операции, которые могла бы выполнять система.",
    symptom: "Одни и те же действия каждый день", cause: "Повторяемые операции не автоматизированы", service: "Установка автоматики", href: "/leaks", Art: FaultRoutine },
  { code: "L-05", resource: "Метрики", title: "Нет счётчиков", text: "Вы не знаете, сколько стоят процессы и насколько эффективно они работают.",
    symptom: "Непонятно, что работает, а что нет", cause: "Нет метрик и регулярной отчётности", service: "Установка счётчиков", href: "/leaks", Art: FaultNoMeter },
  { code: "L-06", resource: "Нагрузка", title: "Слишком высокое давление", text: "Бизнес растёт, сотрудники перегружены, а существующие процессы не справляются.",
    symptom: "Люди перегружены, ошибок всё больше", cause: "Процессы не рассчитаны на рост", service: "Капитальный ремонт", href: "/leaks", Art: FaultPressure },
  { code: "L-07", resource: "Клиенты", title: "Слабый напор", wide: true,
    text: "Клиенту отвечают через несколько часов. Новый за это время уходит к конкуренту, постоянный остаётся недоволен и не оставит хороший отзыв.",
    symptom: "Клиенту отвечают через несколько часов", cause: "Нет правил и ответственного за первый ответ, обращения разбросаны по каналам", service: "Ремонт процессов", href: "/leaks", Art: FaultSlow },
];

/** Вариант А — карточки-неисправности с иллюстрацией */
export function FaultCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {faults.map(({ code, resource, title, text, href, Art, wide }) => (
        <Link key={code} href={href} className={cn("anim-on-hover group corner-ticks flex flex-col bg-paper transition-colors hover:border-pipe",
          wide ? "border-2 border-loss sm:col-span-2 lg:col-span-3" : "border border-line")}>
          <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs uppercase tracking-wider">
            <span className="text-ink-2">Неисправность <span className="text-pipe font-medium">{code}</span></span>
            <Tag tone="loss">{resource}</Tag>
          </div>
          <div className={cn(wide && "lg:flex lg:flex-1")}>
          <div className={cn("bg-blueprint-sm border-b border-line px-2 py-3", wide && "lg:w-1/2 lg:border-b-0 lg:border-r lg:flex lg:items-center")}>
            <Art />
          </div>
          <div className={cn("flex flex-1 flex-col p-5", wide && "lg:justify-center lg:p-10")}>
            <h3 className={cn("font-bold leading-tight text-pipe", wide ? "text-2xl lg:text-3xl" : "text-xl")}>{title}</h3>
            <p className="mt-2 text-base text-ink-2">{text}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-pipe underline decoration-2 underline-offset-4 group-hover:decoration-loss">
              Где течёт <ArrowIcon />
            </span>
          </div>
          </div>
        </Link>
      ))}
    </div>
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
