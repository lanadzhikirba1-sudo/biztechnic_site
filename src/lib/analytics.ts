/*
  События аналитики (ТЗ §13) → цели Яндекс Метрики.
  Без счётчика (NEXT_PUBLIC_YM_ID не задан) — ничего не отправляем. PII не передаём.
*/
export type AnalyticsEvent =
  | "article_view" | "article_read_50" | "article_read_90" | "related_article_click"
  | "calculator_started" | "calculator_completed" | "calculator_result_viewed"
  | "service_viewed" | "case_viewed" | "cta_clicked" | "scheme_switched"
  | "diagnostics_form_started" | "diagnostics_form_submitted" | "booking_started" | "booking_completed";

export const YM_ID = process.env.NEXT_PUBLIC_YM_ID;

type Ym = (id: number, method: string, ...args: unknown[]) => void;

export function track(event: AnalyticsEvent, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined" || !YM_ID) return;
  const ym = (window as unknown as { ym?: Ym }).ym;
  ym?.(Number(YM_ID), "reachGoal", event, params);
}

export function hit(url: string) {
  if (typeof window === "undefined" || !YM_ID) return;
  (window as unknown as { ym?: Ym }).ym?.(Number(YM_ID), "hit", url);
}
