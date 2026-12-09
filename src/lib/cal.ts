/*
  Cal.com API v2: свободные слоты и создание брони для публичного типа встречи.
  Ключ не нужен для публичного события; если задан CAL_API_KEY — передаём его (только на сервере).
*/
const API = "https://api.cal.com/v2";
export const calUser = process.env.CAL_USERNAME ?? "lana-dzhikirba-nzorvl";
export const calEvent = process.env.CAL_EVENT_SLUG ?? "30-min-diagnostic-meeting";

const headers = (version: string) => ({
  "cal-api-version": version, "content-type": "application/json",
  ...(process.env.CAL_API_KEY ? { authorization: `Bearer ${process.env.CAL_API_KEY}` } : {}),
});

export type Slots = Record<string, string[]>; // "2026-12-08" → ["2026-12-08T11:00:00.000+03:00", …]

export async function getSlots(start: string, end: string, timeZone: string): Promise<Slots | null> {
  const q = new URLSearchParams({ username: calUser, eventTypeSlug: calEvent, start, end, timeZone });
  const res = await fetch(`${API}/slots?${q}`, { headers: headers("2024-09-04"), signal: AbortSignal.timeout(8000) }).catch(() => null);
  if (!res?.ok) return null;
  const json = (await res.json().catch(() => null)) as { data?: Record<string, { start: string }[]> } | null;
  if (!json?.data) return null;
  return Object.fromEntries(Object.entries(json.data).map(([d, list]) => [d, list.map((s) => s.start)]));
}

export type BookingResult = { ok: boolean; meetingUrl?: string };

/** Бронь в Cal.com. Ссылку на созвон (Cal Video) берём из ответа: meetingUrl, запасной — location. */
export async function createBooking(b: { start: string; name: string; email: string; timeZone: string; notes?: string; phone?: string }): Promise<BookingResult> {
  const res = await fetch(`${API}/bookings`, {
    method: "POST", headers: headers("2024-08-13"), signal: AbortSignal.timeout(10000),
    body: JSON.stringify({
      start: new Date(b.start).toISOString(), username: calUser, eventTypeSlug: calEvent,
      attendee: { name: b.name, email: b.email, timeZone: b.timeZone, language: "ru", ...(b.phone ? { phoneNumber: b.phone } : {}) },
      bookingFieldsResponses: b.notes ? { notes: b.notes } : undefined,
    }),
  }).catch(() => null);
  if (!res?.ok) return { ok: false };
  const json = (await res.json().catch(() => null)) as { data?: { meetingUrl?: string; location?: string } } | null;
  const url = [json?.data?.meetingUrl, json?.data?.location].find((u) => typeof u === "string" && /^https?:\/\//.test(u));
  return { ok: true, meetingUrl: url };
}
