import Link from "next/link";
import { ArrowIcon } from "./svg/icons";

/** Вход для бизнеса «клиент приходит к мастеру». Кейса про салон нет — ссылаемся на реальный кейс детских игровых. */
const pains: [string, string][] = [
  ["Записи теряются в WhatsApp и Instagram", "Собираем заявки из мессенджеров, Директа и сайта в одно окно — YCLIENTS или вашу CRM. Администратор видит всё в одном месте и ничего не пропускает."],
  ["Клиенты не приходят", "Автонапоминания за сутки и за 2 часа до визита, после визита — приглашение записаться снова."],
  ["Зарплату мастерам считают вручную", "Процент, смены и бонусы считаются сами из данных записи. Вместо вечера в Excel — готовая ведомость."],
];

export function SalonPains() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {pains.map(([t, d]) => (
        <div key={t} className="corner-ticks flex flex-col border border-line bg-paper p-6">
          <h3 className="text-xl font-bold leading-tight text-pipe">{t}</h3>
          <p className="mt-3 text-ink-2">{d}</p>
        </div>
      ))}
    </div>
  );
}

export function SalonCaseNote() {
  return (
    <p className="mt-8 max-w-3xl text-lg">
      <b>Пример из похожей сферы:</b> CRM для сети детских игровых комнат — смены сотрудников, приход и уход.
      ≈ 30 000 ₽ и около недели работы.{" "}
      <Link href="/cases/crm-detskie-igrovye" className="inline-flex items-center gap-1 font-semibold text-pipe underline decoration-2 underline-offset-4 hover:decoration-loss">
        Смотреть кейс <ArrowIcon />
      </Link>
    </p>
  );
}
