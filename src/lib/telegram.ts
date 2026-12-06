import type { Lead } from "./lead";

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

const when = (iso: string, tz?: string) => new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Moscow" }).format(new Date(iso)) + " МСК" + (tz && tz !== "Europe/Moscow" ? ` (у клиента: ${tz})` : "");

export function formatLead(l: Lead, booked?: boolean): string {
  const lines = [
    "<b>🔧 Новая заявка на диагностику</b>",
    `<b>Имя:</b> ${esc(l.name)}`,
    `<b>Контакт:</b> ${esc(l.contact)} (${esc(l.channel)})`,
    l.slot && `<b>Созвон:</b> ${esc(when(l.slot, l.timeZone))} — ${booked ? "✅ в календаре Cal.com" : "⚠️ не записан в календарь, подтвердите время вручную"}`,
    l.email && `<b>Email:</b> ${esc(l.email)}`,
    l.company && `<b>Компания:</b> ${esc(l.company)}`,
    l.website && `<b>Сайт:</b> ${esc(l.website)}`,
    `<b>Беспокоит:</b> ${esc(l.category)}`,
    l.description && `<b>Описание:</b>\n${esc(l.description)}`,
    l.meta?.page && `<b>Страница:</b> ${esc(l.meta.page)}`,
    l.meta?.utm && Object.keys(l.meta.utm).length > 0 && `<b>UTM:</b> ${esc(Object.entries(l.meta.utm).map(([k, v]) => `${k}=${v}`).join(", "))}`,
    l.meta?.referrer && `<b>Источник:</b> ${esc(l.meta.referrer)}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export const telegramConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

/** Отправка владельцу. Токен — только на сервере, в лог не пишем. */
export async function sendToTelegram(text: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return false;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  return Boolean(res?.ok);
}
