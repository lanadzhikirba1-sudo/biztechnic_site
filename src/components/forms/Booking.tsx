"use client";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { problemCategories, type Lead } from "@/lib/lead";
import { channels, countries, formatPhone, fullPhone, isEmail, isTgUsername, phoneComplete, type Channel } from "@/lib/contact";
import { readVisit } from "../TrackVisit";
import { Button } from "../ui/Button";
import { cn } from "../ui/cn";

/*
  Запись на диагностику — одна анкета в три шага:
  1) дата и время (свободные слоты Cal.com через /api/slots, свой интерфейс);
  2) как связаться → поле контакта с маской под канал;
  3) о задаче + согласие → /api/lead (бронь в Cal.com + уведомление в Telegram).
*/
type Slots = Record<string, string[]>;
type Errors = Partial<Record<string, string>>;
const DEMO = Boolean(process.env.NEXT_PUBLIC_DEMO);

const inputCls = (err?: string) => cn("w-full border-2 bg-paper px-3 py-3 text-base text-ink outline-none focus:border-data-ink rounded-sm", err ? "border-loss-ink" : "border-line");
const chip = "cursor-pointer border-2 px-3 py-2 font-mono text-sm transition-colors";
const chipOn = "border-pipe bg-pipe text-paper";
const chipOff = "border-line bg-paper text-ink hover:border-pipe";

/** Демо-слоты: будни, 11:00–18:00 каждые 30 мин (только для статической демо-версии). */
function demoSlots(): Slots {
  const out: Slots = {};
  for (let i = 1; i <= 14; i++) {
    const d = new Date(Date.now() + i * 864e5);
    if (d.getDay() === 0 || d.getDay() === 6) continue;
    const key = d.toISOString().slice(0, 10);
    out[key] = [];
    for (let h = 11; h < 18; h++) for (const m of [0, 30]) {
      const s = new Date(d); s.setHours(h, m, 0, 0); out[key].push(s.toISOString());
    }
  }
  return out;
}

function Err({ id, children }: { id?: string; children?: string }) {
  return children ? <p id={id} className="mt-1.5 text-sm text-loss-ink" role="alert">{children}</p> : null;
}

export function Booking() {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const started = useRef<number | undefined>(undefined);
  const top = useRef<HTMLDivElement>(null);
  const tz = useMemo(() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return "Europe/Moscow"; } }, []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [slots, setSlots] = useState<Slots | null>(null);
  const [slotsError, setSlotsError] = useState(false);
  const [day, setDay] = useState<string>("");
  const [slot, setSlot] = useState<string>("");

  const [channel, setChannel] = useState<Channel | "">("");
  const [country, setCountry] = useState(countries[0].code);
  const [phone, setPhone] = useState("");
  const [tg, setTg] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");
  const [booked, setBooked] = useState(false);
  const [meetingUrl, setMeetingUrl] = useState<string | undefined>();

  useEffect(() => {
    if (DEMO) { const s = demoSlots(); setSlots(s); setDay(Object.keys(s)[0] ?? ""); return; }
    fetch(`/api/slots?tz=${encodeURIComponent(tz)}`).then((r) => r.json()).then((j) => {
      if (!j.ok) throw new Error();
      const s = Object.fromEntries(Object.entries(j.slots as Slots).filter(([, v]) => v.length));
      setSlots(s); setDay(Object.keys(s)[0] ?? "");
    }).catch(() => setSlotsError(true));
  }, [tz]);

  const c = countries.find((x) => x.code === country)!;
  const fmtDay = (d: string) => new Intl.DateTimeFormat("ru-RU", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${d}T12:00:00Z`));
  const fmtTime = (iso: string) => new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date(iso));
  const fmtFull = (iso: string) => new Intl.DateTimeFormat("ru-RU", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date(iso));

  const go = (s: 1 | 2 | 3 | 4) => { setStep(s); setErrors({}); top.current?.scrollIntoView({ behavior: "smooth", block: "start" }); };
  const begin = () => { if (started.current === undefined) { track("diagnostics_form_started"); started.current = Date.now(); } };

  const contactValue = (): string => {
    if (channel === "Email") return email.trim();
    if (channel === "Telegram") return isTgUsername(tg) ? (tg.trim().startsWith("@") ? tg.trim() : `@${tg.trim()}`) : tg.trim();
    return fullPhone(phone, c);
  };

  function next2() {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Как к вам обращаться?";
    if (!channel) e.channel = "Выберите, как с вами связаться";
    else if (channel === "Email" && !isEmail(email)) e.contact = "Проверьте email";
    else if (channel === "Telegram" && !isTgUsername(tg) && !/^\+?\d[\d\s()-]{6,}$/.test(tg.trim())) e.contact = "Укажите @ник (от 5 символов) или номер телефона";
    else if ((channel === "WhatsApp" || channel === "Телефон") && !phoneComplete(phone, c)) e.contact = "Введите номер полностью";
    setErrors(e);
    if (!Object.keys(e).length) go(3);
  }

  async function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const e: Errors = {};
    if (!get("category")) e.category = "Выберите вариант";
    if (get("email") && !isEmail(get("email"))) e.email = "Проверьте email";
    if (f.get("consent") !== "on") e.consent = "Нужно согласие на обработку данных";
    setErrors(e);
    if (Object.keys(e).length) return;
    const visit = readVisit();
    const payload = {
      name, contact: contactValue(), channel, email: get("email"), slot: slot || undefined, timeZone: tz,
      company: get("company"), website: get("website"), category: get("category"), description: get("description"),
      consent: true, hp: get("hp"), startedAt: started.current, meta: { page: visit.lastPage, utm: visit.utm, referrer: visit.referrer },
    };
    setStatus("sending");
    try {
      // Демо-версия (статический HTML без сервера): заявка никуда не отправляется
      const res = DEMO ? new Response(JSON.stringify({ ok: true, booked: true })) : await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrors(data.fields ?? {}); setStatus("error"); setMessage(data.error ?? "Не получилось отправить. Попробуйте ещё раз.");
        if (data.fields?.contact || data.fields?.name) go(2);
        return;
      }
      track("diagnostics_form_submitted", { category: payload.category });
      if (data.booked) track("booking_completed");
      setBooked(Boolean(data.booked)); setMeetingUrl(typeof data.meetingUrl === "string" ? data.meetingUrl : undefined); setStatus("idle"); go(4);
    } catch {
      setStatus("error"); setMessage("Нет соединения. Проверьте интернет и попробуйте ещё раз.");
    }
  }

  return (
    <div ref={top} className="min-w-0 scroll-mt-24" onFocusCapture={begin} onPointerDownCapture={begin}>
      <Steps step={step} />

      {step === 1 && (
        <section className="mt-6" aria-labelledby={id("h1")}>
          <h2 id={id("h1")} className="text-2xl font-extrabold text-pipe">Выберите дату и время</h2>
          <p className="mt-1 text-sm text-ink-2">30 минут, онлайн. Время показано в вашем часовом поясе: {tz.replace(/_/g, " ")}.</p>
          {!slots && !slotsError && <p className="mt-6 font-mono text-sm text-ink-2" role="status">Загружаем свободное время…</p>}
          {slotsError && (
            <div className="mt-6 border-2 border-loss bg-paper-2 p-4">
              <p>Не получилось загрузить календарь. Оставьте контакт — предложим удобное время сами.</p>
              <Button className="mt-4" onClick={() => { setSlot(""); go(2); }}>Дальше без выбора времени</Button>
            </div>
          )}
          {slots && Object.keys(slots).length === 0 && <p className="mt-6">Свободного времени на ближайшие две недели нет. Оставьте контакт — договоримся.</p>}
          {slots && Object.keys(slots).length > 0 && (
            <>
              <div className="mt-6 flex snap-x gap-2 overflow-x-auto pb-2" role="radiogroup" aria-label="Дата">
                {Object.keys(slots).map((d) => (
                  <button key={d} type="button" role="radio" aria-checked={day === d} onClick={() => { setDay(d); setSlot(""); }}
                    className={cn(chip, "shrink-0 snap-start capitalize", day === d ? chipOn : chipOff)}>{fmtDay(d)}</button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5" role="radiogroup" aria-label="Время">
                {(slots[day] ?? []).map((s) => (
                  <button key={s} type="button" role="radio" aria-checked={slot === s} onClick={() => setSlot(s)}
                    className={cn(chip, "text-center", slot === s ? chipOn : chipOff)}>{fmtTime(s)}</button>
                ))}
              </div>
            </>
          )}
          {slots && Object.keys(slots).length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Button disabled={!slot} onClick={() => go(2)}>Дальше</Button>
              {slot && <p className="text-sm text-pipe">Вы выбрали: <b>{fmtFull(slot)}</b></p>}
            </div>
          )}
          {slots && Object.keys(slots).length === 0 && <Button className="mt-4" onClick={() => go(2)}>Дальше</Button>}
        </section>
      )}

      {step === 2 && (
        <section className="mt-6 grid gap-5" aria-labelledby={id("h2")}>
          <h2 id={id("h2")} className="text-2xl font-extrabold text-pipe">Как с вами лучше связаться?</h2>
          <div role="radiogroup" aria-label="Канал связи" className="flex flex-wrap gap-2">
            {channels.map((ch) => (
              <button key={ch} type="button" role="radio" aria-checked={channel === ch} onClick={() => { setChannel(ch); setErrors({}); }}
                className={cn(chip, "px-4", channel === ch ? chipOn : chipOff)}>{ch}</button>
            ))}
          </div>
          <Err>{errors.channel}</Err>

          {(channel === "WhatsApp" || channel === "Телефон") && (
            <div>
              <label htmlFor={id("phone")} className="block text-sm font-semibold">Номер {channel === "WhatsApp" ? "WhatsApp" : "телефона"}</label>
              <div className="mt-2 flex gap-2">
                <select aria-label="Страна" value={country} onChange={(e) => { setCountry(e.target.value); setPhone(""); }} className={cn(inputCls(), "w-auto max-w-[45%]")}>
                  {countries.map((x) => <option key={x.code} value={x.code}>{x.dial ? `+${x.dial} ${x.name}` : x.name}</option>)}
                </select>
                <input id={id("phone")} type="tel" inputMode="tel" autoComplete="tel-national" value={phone} aria-invalid={!!errors.contact}
                  placeholder={c.mask ? c.mask.replace(/#/g, "0") : "+ код страны и номер"}
                  onChange={(e) => setPhone(formatPhone(e.target.value, c))} className={inputCls(errors.contact)} />
              </div>
              <Err>{errors.contact}</Err>
            </div>
          )}
          {channel === "Telegram" && (
            <div>
              <label htmlFor={id("tg")} className="block text-sm font-semibold">Ник в Telegram или номер</label>
              <input id={id("tg")} value={tg} onChange={(e) => setTg(e.target.value.replace(/\s/g, ""))} placeholder="@username" autoCapitalize="off" autoCorrect="off"
                aria-invalid={!!errors.contact} className={cn(inputCls(errors.contact), "mt-2")} />
              <Err>{errors.contact}</Err>
            </div>
          )}
          {channel === "Email" && (
            <div>
              <label htmlFor={id("em")} className="block text-sm font-semibold">Email</label>
              <input id={id("em")} type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.ru"
                aria-invalid={!!errors.contact} className={cn(inputCls(errors.contact), "mt-2")} />
              <Err>{errors.contact}</Err>
            </div>
          )}
          {channel && (
            <div>
              <label htmlFor={id("name")} className="block text-sm font-semibold">Как к вам обращаться</label>
              <input id={id("name")} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" aria-invalid={!!errors.name} className={cn(inputCls(errors.name), "mt-2")} />
              <Err>{errors.name}</Err>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => go(1)}>Назад</Button>
            <Button onClick={next2}>Дальше</Button>
          </div>
        </section>
      )}

      {step === 3 && (
        <form noValidate onSubmit={submit} className="mt-6 grid gap-5" aria-labelledby={id("h3")}>
          <h2 id={id("h3")} className="text-2xl font-extrabold text-pipe">Что беспокоит?</h2>
          {slot && <p className="text-sm text-ink-2">Созвон: <b className="text-pipe">{fmtFull(slot)}</b> · {channel}: {contactValue()}</p>}
          <div>
            <label htmlFor={id("category")} className="block text-sm font-semibold">Что беспокоит сейчас</label>
            <select id={id("category")} name="category" defaultValue="" aria-invalid={!!errors.category} className={cn(inputCls(errors.category), "mt-2")}>
              <option value="" disabled>Выберите вариант</option>
              {problemCategories.map((x) => <option key={x}>{x}</option>)}
            </select>
            <Err>{errors.category}</Err>
          </div>
          <div>
            <label htmlFor={id("description")} className="block text-sm font-semibold">Коротко о ситуации <span className="font-normal text-ink-2">— необязательно</span></label>
            <textarea id={id("description")} name="description" rows={4} maxLength={2000} placeholder="Например: заявки приходят в WhatsApp и Instagram, часть теряется" className={cn(inputCls(), "mt-2")} />
          </div>
          {channel !== "Email" && slot && (
            <div>
              <label htmlFor={id("email")} className="block text-sm font-semibold">Email для приглашения в календарь <span className="font-normal text-ink-2">— необязательно</span></label>
              <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" aria-invalid={!!errors.email} className={cn(inputCls(errors.email), "mt-2")} />
              <Err>{errors.email}</Err>
            </div>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={id("company")} className="block text-sm font-semibold">Компания <span className="font-normal text-ink-2">— необязательно</span></label>
              <input id={id("company")} name="company" autoComplete="organization" className={cn(inputCls(), "mt-2")} />
            </div>
            <div>
              <label htmlFor={id("website")} className="block text-sm font-semibold">Сайт компании <span className="font-normal text-ink-2">— необязательно</span></label>
              <input id={id("website")} name="website" inputMode="url" className={cn(inputCls(), "mt-2")} />
            </div>
          </div>
          {/* ловушка для ботов */}
          <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden"><label>Не заполняйте<input name="hp" tabIndex={-1} autoComplete="off" /></label></div>
          <div>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-pipe)]" aria-invalid={!!errors.consent} />
              <span>Даю согласие на обработку персональных данных, в том числе передачу сервисам записи и уведомлений, на условиях <Link href="/privacy" className="text-data-ink underline" target="_blank">политики конфиденциальности</Link>.</span>
            </label>
            <Err>{errors.consent}</Err>
          </div>
          {status === "error" && <p className="border-2 border-loss bg-paper p-3 text-loss-ink" role="alert">{message}</p>}
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => go(2)}>Назад</Button>
            <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "Записываем…" : "Записаться на диагностику"}</Button>
          </div>
        </form>
      )}

      {step === 4 && (
        <section className="mt-6 border-2 border-pipe bg-mint p-6" role="status">
          <h2 className="text-2xl font-extrabold text-pipe">{name}, вы записаны{slot ? "" : " — заявка получена"}.</h2>
          {slot && <p className="mt-3 text-lg">Диагностика: <b>{fmtFull(slot)}</b> ({tz.replace(/_/g, " ")}).</p>}
          {meetingUrl && <p className="mt-3 text-lg">Ссылка на встречу: <a className="font-bold text-pipe underline break-all" href={meetingUrl} target="_blank" rel="noopener noreferrer">{meetingUrl}</a></p>}
          <p className="mt-3">
            {meetingUrl ? "Её же продублируем" : slot && !booked ? "Подтвердим время и пришлём ссылку на созвон" : "Ссылку на созвон пришлём"} в {channel === "Email" ? "письме" : channel}: {contactValue()}.
          </p>
          {DEMO && <p className="mt-3 font-mono text-xs text-ink-2">Демо-версия: заявка никуда не отправлена.</p>}
        </section>
      )}
    </div>
  );
}

function Steps({ step }: { step: 1 | 2 | 3 | 4 }) {
  return (
    <ol className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider" aria-label="Шаги записи">
      {["Время", "Контакт", "Задача"].map((t, i) => {
        const n = i + 1;
        return (
          <li key={t} className="flex items-center gap-2" aria-current={step === n ? "step" : undefined}>
            {i > 0 && <span aria-hidden className="h-1 w-5 bg-pipe" />}
            <span className={step === n ? "bg-pipe px-2 py-1 text-paper" : step > n ? "text-pipe" : "text-ink-2"}>
              {String(n).padStart(2, "0")} · {t}{step > n && " ✓"}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export type { Lead };
