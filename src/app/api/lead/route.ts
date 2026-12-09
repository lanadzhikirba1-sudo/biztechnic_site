import { NextResponse } from "next/server";
import { leadSchema, tooFast } from "@/lib/lead";
import { rateLimit } from "@/lib/rateLimit";
import { contactButton, formatLead, sendToTelegram, telegramConfigured } from "@/lib/telegram";
import { createBooking } from "@/lib/cal";
import { site } from "@/lib/site";

export async function POST(req: Request) {
  const ip = req.headers.get("fly-client-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!rateLimit(ip)) return NextResponse.json({ ok: false, error: "Слишком много заявок. Попробуйте позже." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((i) => [String(i.path[0]), i.message]));
    return NextResponse.json({ ok: false, error: "Проверьте поля формы", fields }, { status: 400 });
  }
  const lead = parsed.data;
  // бот: заполнил скрытое поле или отправил мгновенно — делаем вид, что всё ок
  if (lead.hp || tooFast(lead.startedAt)) return NextResponse.json({ ok: true });

  // Бронь в Cal.com. Email для приглашения: контакт (если канал Email), отдельное поле или — запасной — email владельца.
  let booked = false, meetingUrl: string | undefined;
  // Реальные брони — только при CAL_BOOKINGS=on (продакшен), чтобы тесты не занимали время в календаре.
  if (lead.slot && process.env.CAL_BOOKINGS === "on") {
    const email = lead.channel === "Email" ? lead.contact : lead.email ?? site.owner.email;
    ({ ok: booked, meetingUrl } = await createBooking({
      start: lead.slot, name: lead.name, email, timeZone: lead.timeZone || "Europe/Moscow",
      phone: /^\+/.test(lead.contact) ? lead.contact : undefined,
      notes: [`Связь: ${lead.channel} ${lead.contact}`, lead.category, lead.description].filter(Boolean).join(". "),
    }));
  }

  if (!telegramConfigured()) {
    if (process.env.NODE_ENV !== "production") return NextResponse.json({ ok: true, booked, dev: "Telegram не настроен — заявка не отправлена" });
    return NextResponse.json({ ok: false, error: `Не получилось отправить заявку. Напишите, пожалуйста, напрямую: Telegram @${site.owner.telegram} или ${site.owner.email}.` }, { status: 503 });
  }
  const sent = await sendToTelegram(formatLead(lead, booked, meetingUrl), contactButton(lead, meetingUrl));
  if (!sent && !booked) return NextResponse.json({ ok: false, error: "Не получилось отправить заявку. Попробуйте ещё раз через минуту." }, { status: 502 });
  return NextResponse.json({ ok: true, booked, meetingUrl });
}
