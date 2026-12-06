import { NextResponse } from "next/server";
import { getSlots } from "@/lib/cal";

// Свободное время на 14 дней вперёд в часовом поясе клиента. Кэш 60 с.
export async function GET(req: Request) {
  const u = new URL(req.url);
  const tz = u.searchParams.get("tz") || "Europe/Moscow";
  const valid = (() => { try { new Intl.DateTimeFormat("ru", { timeZone: tz }); return true; } catch { return false; } })();
  const start = new Date(), end = new Date(Date.now() + 14 * 864e5);
  const day = (d: Date) => d.toISOString().slice(0, 10);
  const slots = await getSlots(day(start), day(end), valid ? tz : "Europe/Moscow");
  if (!slots) return NextResponse.json({ ok: false }, { status: 502 });
  return NextResponse.json({ ok: true, slots }, { headers: { "cache-control": "public, max-age=60" } });
}
