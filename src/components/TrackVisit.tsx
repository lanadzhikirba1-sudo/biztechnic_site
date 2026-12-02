"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  Запоминает в sessionStorage, откуда пришёл человек (первое касание: UTM и внешний referrer)
  и последнюю страницу перед формой. Без персональных данных. Ошибки хранилища игнорируем.
*/
const KEY = "bp_visit";
export type Visit = { utm?: Record<string, string>; referrer?: string; lastPage?: string };

export function readVisit(): Visit {
  try { return JSON.parse(sessionStorage.getItem(KEY) ?? "{}"); } catch { return {}; }
}

export function TrackVisit() {
  const path = usePathname();
  useEffect(() => {
    try {
      const v = readVisit();
      if (!v.utm) {
        const q = new URLSearchParams(location.search);
        const utm = Object.fromEntries([...q].filter(([k]) => k.startsWith("utm_")).map(([k, val]) => [k, val.slice(0, 200)]));
        v.utm = utm;
        const ref = document.referrer;
        if (ref && !ref.startsWith(location.origin)) v.referrer = new URL(ref).hostname;
      }
      if (path !== "/diagnostics") v.lastPage = path;
      sessionStorage.setItem(KEY, JSON.stringify(v));
    } catch { /* приватный режим и т. п. */ }
  }, [path]);
  return null;
}
