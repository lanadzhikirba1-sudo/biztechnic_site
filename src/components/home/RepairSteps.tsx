import { GaugeIcon } from "../svg/icons";

const steps = [
  ["Диагностика", "Изучаем, как сейчас устроен бизнес-процесс."],
  ["Поиск протечек", "Определяем, где теряются деньги, время, клиенты и информация."],
  ["Смета ремонта", "Предлагаем варианты решения, оцениваем стоимость и экономический эффект."],
  ["Ремонт", "Перестраиваем процессы, внедряем интеграции и автоматизацию."],
  ["Проверка под давлением", "Тестируем решение и сравниваем показатели до и после."],
] as const;

/** Пять этапов как станции на одной магистрали. Мобильный — стояк, десктоп — горизонталь. */
export function RepairSteps() {
  return (
    <ol className="relative grid gap-0 lg:grid-cols-5">
      <span aria-hidden className="absolute left-[19px] top-5 bottom-5 w-3 bg-pipe lg:left-5 lg:right-5 lg:top-[19px] lg:bottom-auto lg:h-3 lg:w-auto" />
      <span aria-hidden className="flow-bar absolute left-[23px] top-5 bottom-5 w-1 lg:left-5 lg:right-5 lg:top-[23px] lg:bottom-auto lg:h-1 lg:w-auto" />
      {steps.map(([t, d], i) => (
        <li key={t} className="relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0 lg:pr-6">
          <span className="relative z-10 grid h-[50px] w-[50px] shrink-0 place-items-center border-[3px] border-pipe bg-paper font-mono text-lg font-medium text-pipe">
            {i === steps.length - 1 ? <GaugeIcon size={34} value={0.35} /> : String(i + 1).padStart(2, "0")}
          </span>
          <div className="lg:mt-6">
            <h3 className="text-lg font-bold leading-tight text-pipe">{t}</h3>
            <p className="mt-2 text-base text-ink-2">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
