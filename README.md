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

## Где что лежит
- `docs/PLAN.md` — план, все решения и правки владельца (журнал решений).
- `docs/content/` — согласованные тексты «Обо мне» и черновики кейсов с источниками цифр.
- `src/content/` — тексты услуг, кейсов, анонсов статей, калькуляторов.
- `public/about/lana.jpg` — фото (из резюме, разрешено владельцем).

## Публикация (Fly.io)
GitHub Actions → `.github/workflows/fly-deploy.yml`, запускается пушем в `main` репозитория biztechnic_site или вручную.
Нужно в GitHub: секрет `FLY_API_TOKEN` (ключ организации Fly), переменная `FLY_ORG` (если организация не `personal`).
Нужно в Fly → Secrets: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (заявки в Telegram). Переменные сборки — `[build.args]` в `fly.toml`.

## Демо-версия (статический HTML)
`scripts/export-demo.sh` → папка `out/` (без сервера, форма в демо-режиме).

## Что НЕ хранится в репозитории (специально)
Секреты: ключ Fly, токен Telegram-бота, chat_id. Их нужно ввести заново в GitHub / Fly, см. выше.
