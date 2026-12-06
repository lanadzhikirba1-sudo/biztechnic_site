# Ваш бизнес-техник / Business Process Technician

Сайт бизнес-аналитика: экспертное медиа, услуги, диагностические калькуляторы, запись на созвон.

- ТЗ: [`docs/TZ.md`](docs/TZ.md)
- План и решения: [`docs/PLAN.md`](docs/PLAN.md)

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # проверка сборки
npm run lint     # проверка типов
```

Дизайн-система (витрина компонентов, закрыта от индексации): `/design`.

## Стек
Next.js 15 (App Router, статическая генерация) · TypeScript · Tailwind CSS 4 · шрифты Golos Text и IBM Plex Mono (@fontsource, без внешних запросов).
Токены цветов — `src/app/globals.css`, компоненты — `src/components`.
