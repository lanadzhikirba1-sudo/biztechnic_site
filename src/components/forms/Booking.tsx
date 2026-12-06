"use client";
import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { LeadForm, type LeadResult } from "./LeadForm";
import { track } from "@/lib/analytics";

/*
  Шаг 1 — анкета (уходит владельцу в Telegram).
  Шаг 2 — календарь Cal.com с подставленными данными.
  Если ссылка Cal.com не задана — после анкеты показываем подтверждение без календаря.
*/
const calLink = process.env.NEXT_PUBLIC_CALCOM_LINK || "lana-dzhikirba-nzorvl/30-min-diagnostic-meeting";

export function Booking() {
  const [lead, setLead] = useState<LeadResult | null>(null);

  useEffect(() => {
    if (!lead || !calLink) return;
    track("booking_started");
    getCalApi().then((cal) => { cal("on", { action: "bookingSuccessful", callback: () => track("booking_completed") }); cal("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#263D32" }, dark: { "cal-brand": "#263D32" } }, hideEventTypeDetails: false, layout: "month_view" }); }).catch(() => {});
  }, [lead]);

  if (!lead) {
    return (
      <div>
        <Steps step={1} />
        <div className="mt-6"><LeadForm onSuccess={(l) => { setLead(l); scrollTo({ top: 0, behavior: "smooth" }); }} /></div>
      </div>
    );
  }

  const email = /\S+@\S+\.\S+/.test(lead.contact) ? lead.contact : undefined;
  return (
    <div>
      <Steps step={2} />
      <p className="mt-6 border-l-4 border-pipe pl-4 text-lg">
        <b>{lead.name}, заявка получена.</b> {calLink ? "Выберите удобное время для 30-минутного созвона." : "Свяжусь с вами по указанному контакту, чтобы договориться о времени."}
      </p>
      {calLink && (
        <div className="mt-6 min-h-[640px] border-2 border-pipe bg-paper">
          <Cal calLink={calLink} style={{ width: "100%", height: "100%", minHeight: 640, overflow: "auto" }}
            config={{ name: lead.name, ...(email ? { email } : {}), notes: [lead.category, lead.description].filter(Boolean).join(". "), layout: "month_view", theme: "light" }} />
        </div>
      )}
    </div>
  );
}

function Steps({ step }: { step: 1 | 2 }) {
  return (
    <ol className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider" aria-label="Шаги записи">
      {["Анкета", "Время созвона"].map((t, i) => (
        <li key={t} className="flex items-center gap-3" aria-current={step === i + 1 ? "step" : undefined}>
          {i > 0 && <span aria-hidden className="h-1 w-8 bg-pipe" />}
          <span className={step === i + 1 ? "bg-pipe px-2 py-1 text-paper" : step > i + 1 ? "text-pipe" : "text-ink-2"}>
            {String(i + 1).padStart(2, "0")} · {t}{step > i + 1 && " ✓"}
          </span>
        </li>
      ))}
    </ol>
  );
}
