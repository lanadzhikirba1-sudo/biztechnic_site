"use client";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { problemCategories, channels, type Lead } from "@/lib/lead";
import { readVisit } from "../TrackVisit";
import { Button } from "../ui/Button";
import { cn } from "../ui/cn";

type Errors = Partial<Record<string, string>>;
export type LeadResult = Pick<Lead, "name" | "contact" | "category" | "description">;

const inputCls = (err?: string) => cn("mt-2 w-full border-2 bg-paper px-3 py-3 text-base text-ink outline-none focus:border-data-ink rounded-sm", err ? "border-loss-ink" : "border-line");

function Field({ label, optional, error, children, id }: { label: string; optional?: boolean; error?: string; children: React.ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">{label} {optional && <span className="font-normal text-ink-2">— необязательно</span>}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-sm text-loss-ink" role="alert">{error}</p>}
    </div>
  );
}

export function LeadForm({ onSuccess }: { onSuccess: (l: LeadResult) => void }) {
  const uid = useId();
  const started = useRef<number | undefined>(undefined);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");
  const id = (n: string) => `${uid}-${n}`;
  const a = (n: string) => ({ id: id(n), name: n, "aria-invalid": !!errors[n], "aria-describedby": errors[n] ? `${id(n)}-err` : undefined });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const visit = readVisit();
    const payload = {
      name: get("name"), contact: get("contact"), channel: get("channel"), company: get("company"), website: get("website"),
      category: get("category"), description: get("description"), consent: f.get("consent") === "on", hp: get("hp"),
      startedAt: started.current,
      meta: { page: visit.lastPage, utm: visit.utm, referrer: visit.referrer },
    };
    const local: Errors = {};
    if (payload.name.trim().length < 2) local.name = "Как к вам обращаться?";
    if (payload.contact.trim().length < 3) local.contact = "Укажите email, телефон или ник в Telegram";
    if (!payload.channel) local.channel = "Выберите способ связи";
    if (!payload.category) local.category = "Выберите, что беспокоит";
    if (!payload.consent) local.consent = "Нужно согласие на обработку данных";
    setErrors(local);
    if (Object.keys(local).length) return;

    setStatus("sending");
    try {
      // Демо-версия (статический HTML без сервера): заявка никуда не отправляется
      const res = process.env.NEXT_PUBLIC_DEMO ? new Response(JSON.stringify({ ok: true })) : await fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setErrors(data.fields ?? {}); setStatus("error"); setMessage(data.error ?? "Не получилось отправить. Попробуйте ещё раз.");
        return;
      }
      track("diagnostics_form_submitted", { category: payload.category });
      onSuccess({ name: payload.name, contact: payload.contact, category: payload.category as Lead["category"], description: payload.description || undefined });
    } catch {
      setStatus("error"); setMessage("Нет соединения. Проверьте интернет и попробуйте ещё раз.");
    }
  }

  return (
    <form noValidate onSubmit={submit} onFocus={() => { if (started.current === undefined) track("diagnostics_form_started"); started.current ??= Date.now(); }} className="grid gap-5" aria-label="Заявка на диагностику">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Имя" id={id("name")} error={errors.name}><input {...a("name")} autoComplete="name" className={inputCls(errors.name)} /></Field>
        <Field label="Email, телефон или Telegram" id={id("contact")} error={errors.contact}><input {...a("contact")} autoComplete="email" className={inputCls(errors.contact)} /></Field>
      </div>
      <fieldset>
        <legend className="text-sm font-semibold">Как удобнее связаться</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {channels.map((c) => (
            <label key={c} className="cursor-pointer border-2 border-line px-4 py-2 font-mono text-sm has-[:checked]:border-pipe has-[:checked]:bg-pipe has-[:checked]:text-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-data-ink">
              <input type="radio" name="channel" value={c} className="sr-only" />{c}
            </label>
          ))}
        </div>
        {errors.channel && <p className="mt-1.5 text-sm text-loss-ink" role="alert">{errors.channel}</p>}
      </fieldset>
      <Field label="Что беспокоит сейчас" id={id("category")} error={errors.category}>
        <select {...a("category")} defaultValue="" className={inputCls(errors.category)}>
          <option value="" disabled>Выберите вариант</option>
          {problemCategories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>
      <Field label="Коротко о ситуации" optional id={id("description")} error={errors.description}>
        <textarea {...a("description")} rows={4} maxLength={2000} placeholder="Например: заявки приходят в WhatsApp и Instagram, часть теряется" className={inputCls(errors.description)} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Компания" optional id={id("company")}><input {...a("company")} autoComplete="organization" className={inputCls()} /></Field>
        <Field label="Сайт компании" optional id={id("website")}><input {...a("website")} inputMode="url" className={inputCls()} /></Field>
      </div>
      {/* ловушка для ботов */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden"><label>Не заполняйте<input name="hp" tabIndex={-1} autoComplete="off" /></label></div>
      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-pipe)]" aria-invalid={!!errors.consent} />
          <span>Даю согласие на обработку персональных данных, в том числе передачу сервисам записи и уведомлений, на условиях <Link href="/privacy" className="underline text-data-ink" target="_blank">политики конфиденциальности</Link>.</span>
        </label>
        {errors.consent && <p className="mt-1.5 text-sm text-loss-ink" role="alert">{errors.consent}</p>}
      </div>
      {status === "error" && <p className="border-2 border-loss bg-paper p-3 text-loss-ink" role="alert">{message}</p>}
      <div>
        <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
          {status === "sending" ? "Отправляем…" : "Дальше: выбрать время"}
        </Button>
      </div>
    </form>
  );
}
