"use client";
import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics";

/** calculator_started — при первом изменении полей; calculator_completed — через 2 с после последнего изменения с валидным результатом. */
export function useCalcTracking(type: string, key: string, ok: boolean) {
  const initial = useRef(key);
  const started = useRef(false);
  useEffect(() => {
    if (key === initial.current) return;
    if (!started.current) { started.current = true; track("calculator_started", { calculator: type }); }
    if (!ok) return;
    const t = setTimeout(() => track("calculator_completed", { calculator: type }), 2000);
    return () => clearTimeout(t);
  }, [key, ok, type]);
}
