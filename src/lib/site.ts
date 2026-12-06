// Домен не выбран — задаётся переменной окружения при деплое.
const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  url,
  name: "Ваш бизнес-сантехник",
  nameEn: "Business Plumber",
  description:
    "Бизнес-анализ, ремонт процессов, интеграции и автоматизация. Находим, где бизнес теряет деньги, время и клиентов.",
  locale: "ru",
  nav: [
    { href: "/", label: "Бизнес-сантехник" },
    { href: "/services", label: "Услуги" },
    { href: "/leaks", label: "Бизнес-протечки" },
    { href: "/cases", label: "Кейсы" },
    { href: "/tools", label: "Инструменты" },
    { href: "/about", label: "Обо мне" },
  ],
  cta: { href: "/diagnostics", label: "Вызвать сантехника" },
  /** Реквизиты ИП. Пустое поле = не подтверждено владельцем (страницы показывают «уточняется»). */
  owner: { name: "Джикирба Лана Рауфовна", inn: "772592342046" as string, ogrnip: "323774600835206" as string, email: "" as string },
} as const;
