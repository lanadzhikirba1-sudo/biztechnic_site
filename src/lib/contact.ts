/*
  Контакт по выбранному каналу: маски и проверка.
  Телефон / WhatsApp — код страны + номер; Telegram — @ник или телефон; Email — адрес.
*/
export const channels = ["Telegram", "WhatsApp", "Телефон", "Email"] as const;
export type Channel = (typeof channels)[number];

export type Country = { code: string; dial: string; name: string; mask: string };
// mask: # — цифра. Для «Другая» — свободный ввод до 15 цифр.
export const countries: Country[] = [
  { code: "RU", dial: "7", name: "Россия", mask: "(###) ###-##-##" },
  { code: "KZ", dial: "7", name: "Казахстан", mask: "(###) ###-##-##" },
  { code: "AM", dial: "374", name: "Армения", mask: "## ###-###" },
  { code: "GE", dial: "995", name: "Грузия", mask: "### ##-##-##" },
  { code: "BY", dial: "375", name: "Беларусь", mask: "(##) ###-##-##" },
  { code: "UZ", dial: "998", name: "Узбекистан", mask: "## ###-##-##" },
  { code: "RS", dial: "381", name: "Сербия", mask: "## ###-####" },
  { code: "TR", dial: "90", name: "Турция", mask: "(###) ###-##-##" },
  { code: "AE", dial: "971", name: "ОАЭ", mask: "## ###-####" },
  { code: "DE", dial: "49", name: "Германия", mask: "### ########" },
  { code: "ES", dial: "34", name: "Испания", mask: "### ### ###" },
  { code: "PT", dial: "351", name: "Португалия", mask: "### ### ###" },
  { code: "US", dial: "1", name: "США / Канада", mask: "(###) ###-####" },
  { code: "XX", dial: "", name: "Другая страна", mask: "" },
];

export const digits = (s: string) => s.replace(/\D/g, "");

/** Форматирует введённые цифры по маске страны. */
export function formatPhone(input: string, c: Country): string {
  const d = digits(input).slice(0, c.mask ? (c.mask.match(/#/g) ?? []).length : 15);
  if (!c.mask) return d;
  let out = "", i = 0;
  for (const ch of c.mask) {
    if (i >= d.length) break;
    if (ch === "#") out += d[i++]; else out += ch;
  }
  return out;
}

export function phoneComplete(input: string, c: Country): boolean {
  const n = digits(input).length;
  return c.mask ? n === (c.mask.match(/#/g) ?? []).length : n >= 6 && n <= 15;
}

/** Полный номер в формате +код номер */
export const fullPhone = (input: string, c: Country) => `+${c.dial}${c.dial ? " " : ""}${input}`.replace(/^\+\s*/, "+");

export const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
export const isTgUsername = (s: string) => /^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(s.trim());

/** Проверка итогового значения контакта (сервер и клиент). */
export function validContact(channel: Channel, value: string): boolean {
  const v = value.trim();
  if (channel === "Email") return isEmail(v);
  const phoneOk = /^\+\d[\d\s()-]{5,20}$/.test(v) && digits(v).length >= 7 && digits(v).length <= 15;
  if (channel === "Telegram") return isTgUsername(v) || phoneOk;
  return phoneOk;
}
