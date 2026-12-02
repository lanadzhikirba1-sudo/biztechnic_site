import { NextResponse } from "next/server";
import { leadSchema, tooFast } from "@/lib/lead";
import { rateLimit } from "@/lib/rateLimit";
import { formatLead, sendToTelegram, telegramConfigured } from "@/lib/telegram";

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

  if (!telegramConfigured()) {
    if (process.env.NODE_ENV !== "production") return NextResponse.json({ ok: true, dev: "Telegram не настроен — заявка не отправлена" });
    return NextResponse.json({ ok: false, error: "Не получилось отправить заявку. Напишите, пожалуйста, напрямую." }, { status: 503 });
  }
  const sent = await sendToTelegram(formatLead(lead));
  if (!sent) return NextResponse.json({ ok: false, error: "Не получилось отправить заявку. Попробуйте ещё раз через минуту." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
