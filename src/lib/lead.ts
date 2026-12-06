import { z } from "zod";
import { channels, isEmail, validContact } from "./contact";
export { channels };

// Категории и каналы — ТЗ §12/§16
export const problemCategories = [
  "Слишком много ручной работы", "Теряем клиентов", "Клиентам долго отвечают", "Сотрудники постоянно ошибаются",
  "Всё держится на мне", "Системы не интегрированы", "Не хватает аналитики", "Хочу внедрить AI", "Не знаю, где проблема", "Другое",
] as const;

const opt = (max: number) => z.string().trim().max(max).optional().transform((v) => v || undefined);

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Как к вам обращаться?").max(80, "Слишком длинное имя"),
  contact: z.string().trim().min(3, "Укажите контакт").max(120, "Слишком длинный контакт"),
  channel: z.enum(channels, { message: "Выберите способ связи" }),
  email: opt(120).refine((v) => !v || isEmail(v), "Проверьте email"),
  // выбранное время созвона (ISO) и часовой пояс клиента
  slot: z.string().datetime({ offset: true }).optional(),
  timeZone: z.string().max(60).optional(),
  company: opt(120),
  website: opt(200),
  category: z.enum(problemCategories, { message: "Выберите, что беспокоит" }),
  description: opt(2000),
  consent: z.literal(true, { message: "Нужно согласие на обработку данных" }),
  // служебное: откуда пришёл человек (без персональных данных)
  meta: z.object({
    page: z.string().max(300).optional(),
    utm: z.record(z.string(), z.string().max(200)).optional(),
    referrer: z.string().max(300).optional(),
  }).optional(),
  // антиспам: скрытое поле и время заполнения
  hp: z.string().max(0).optional(),
  startedAt: z.number().optional(),
}).superRefine((l, ctx) => {
  if (!validContact(l.channel, l.contact)) ctx.addIssue({ code: "custom", path: ["contact"], message:
    l.channel === "Email" ? "Проверьте email" : l.channel === "Telegram" ? "Укажите @ник или номер телефона" : "Проверьте номер телефона" });
});

export type Lead = z.infer<typeof leadSchema>;

/** Слишком быстрое заполнение формы — признак бота */
export const tooFast = (startedAt: number | undefined, now = Date.now()) => startedAt !== undefined && now - startedAt < 3000;
