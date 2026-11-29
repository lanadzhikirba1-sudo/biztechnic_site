export const site = {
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
} as const;
