import type { Lead } from "./lead";
import { digits, isTgUsername } from "./contact";

const esc = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

const when = (iso: string, tz?: string) => new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Moscow" }).format(new Date(iso)) + " МСК" + (tz && tz !== "Europe/Moscow" ? ` (у клиента: ${tz})` : "");

/** Время для клиента: в его поясе; «МСК», если он в Москве. */
const clientWhen = (iso: string, tz?: string) => {
  const zone = tz || "Europe/Moscow";
  const d = new Date(iso);
  const day = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", timeZone: zone }).format(d);
  const time = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: zone }).format(d);
  return `${day} в ${time} ${zone === "Europe/Moscow" ? "МСК" : "по вашему времени"}`;
};

/** Готовое сообщение клиенту со ссылкой на встречу (текст утверждён Ланой 09.12.2026). */
export function clientMessage(l: Lead, meetingUrl: string): string {
  const first = l.name.trim().split(/\s+/)[0];
  const when = l.slot ? ` ${clientWhen(l.slot, l.timeZone)}` : "";
  return `${first}, здравствуйте! Это Лана. Вы записались на диагностику${when}. Ссылка на встречу: ${meetingUrl}`;
}

/** Ссылка «написать клиенту»: WhatsApp с готовым текстом или чат Telegram. Для Email — нет (письмо шлёт Cal.com). */
export function contactUrl(l: Lead, text?: string): string | undefined {
  const c = l.contact.trim();
  if (l.channel === "Telegram") return isTgUsername(c) ? `https://t.me/${c.replace(/^@/, "")}` : `https://t.me/+${digits(c)}`;
  if (l.channel === "WhatsApp" || l.channel === "Телефон") return `https://wa.me/${digits(c)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
  return undefined;
}

export type Button = { text: string; url: string };
export function contactButton(l: Lead, meetingUrl?: string): Button | undefined {
  const url = contactUrl(l, meetingUrl ? clientMessage(l, meetingUrl) : undefined);
  return url ? { text: l.channel === "Telegram" ? "Написать клиенту в Telegram" : "Написать клиенту в WhatsApp", url } : undefined;
}

export function formatLead(l: Lead, booked?: boolean, meetingUrl?: string): string {
  const lines = [
    "<b>🔧 Новая заявка на диагностику</b>",
    `<b>Имя:</b> ${esc(l.name)}`,
    `<b>Контакт:</b> ${esc(l.contact)} (${esc(l.channel)})`,
    l.slot && `<b>Созвон:</b> ${esc(when(l.slot, l.timeZone))} — ${booked ? "✅ в календаре Cal.com" : "⚠️ не записан в календарь, подтвердите время вручную"}`,
    meetingUrl && `<b>Ссылка на встречу:</b> ${esc(meetingUrl)}`,
    l.email && `<b>Email:</b> ${esc(l.email)}`,
    l.company && `<b>Компания:</b> ${esc(l.company)}`,
    l.website && `<b>Сайт:</b> ${esc(l.website)}`,
    `<b>Беспокоит:</b> ${esc(l.category)}`,
    l.description && `<b>Описание:</b>\n${esc(l.description)}`,
    l.meta?.page && `<b>Страница:</b> ${esc(l.meta.page)}`,
    l.meta?.utm && Object.keys(l.meta.utm).length > 0 && `<b>UTM:</b> ${esc(Object.entries(l.meta.utm).map(([k, v]) => `${k}=${v}`).join(", "))}`,
    l.meta?.referrer && `<b>Источник:</b> ${esc(l.meta.referrer)}`,
    meetingUrl && l.channel !== "Email" && `\n<b>Текст клиенту</b> (нажмите, чтобы скопировать):\n<code>${esc(clientMessage(l, meetingUrl))}</code>`,
    meetingUrl && l.channel === "Email" && "\n📧 Приглашение со ссылкой Cal.com отправил клиенту на почту.",
  ];
  return lines.filter(Boolean).join("\n");
}

export const telegramConfigured = () => Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);

/** Отправка владельцу. Токен — только на сервере, в лог не пишем. */
export async function sendToTelegram(text: string, button?: Button): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return false;
  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true,
      ...(button ? { reply_markup: { inline_keyboard: [[button]] } } : {}) }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  return Boolean(res?.ok);
}
