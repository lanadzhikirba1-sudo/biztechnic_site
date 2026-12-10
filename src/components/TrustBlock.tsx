import { site } from "@/lib/site";

/** Снятие риска для тех, кто уже обжёгся на подрядчиках. Только подтверждённые владелицей условия (10.12.2026). */
export function TrustList() {
  const items: [string, string][] = [
    ["Договор с ИП", `${site.owner.name}, ИНН ${site.owner.inn}. Реквизиты — в разделе «Правовая информация».`],
    ["Кто делает", "Я, Лана, веду проект сама — от диагностики до запуска. Разработчиков из своей команды подключаю, когда задача этого требует, и отвечаю за результат."],
    ["Гарантия — месяц", "Если в течение месяца после сдачи что-то перестало работать, исправляю бесплатно."],
    ["Поддержка — по желанию", "Абонентской платы нет. Подключаюсь, когда появляется новая задача или ошибка."],
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map(([t, d], i) => (
        <div key={t} className="corner-ticks border border-line bg-paper p-6">
          <p className="font-mono text-sm text-ink-2">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 text-xl font-bold text-pipe">{t}</h3>
          <p className="mt-2 text-ink-2">{d}</p>
        </div>
      ))}
    </div>
  );
}
