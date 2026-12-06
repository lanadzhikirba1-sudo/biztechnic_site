"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { YM_ID, hit, track } from "@/lib/analytics";

/** Яндекс Метрика: счётчик + хиты при SPA-переходах + cta_clicked для ссылок на /diagnostics. */
export function Metrica() {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    hit(location.href);
  }, [path]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a[href^='/diagnostics']");
      if (a) track("cta_clicked", { page: location.pathname, placement: a.getAttribute("data-cta") ?? a.textContent?.trim().slice(0, 40) });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!YM_ID) return null;
  return (
    <Script id="ym" strategy="afterInteractive">{`
(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();
for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");
ym(${Number(YM_ID)}, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false });
`}</Script>
  );
}
