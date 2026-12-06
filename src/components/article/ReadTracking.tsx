"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** article_view при открытии, article_read_50 / _90 по прокрутке статьи. */
export function ReadTracking({ id, slug, cluster }: { id: string; slug: string; cluster?: string }) {
  useEffect(() => {
    const p = { article_id: id, slug, cluster };
    track("article_view", p);
    const done = new Set<number>();
    const el = document.getElementById("article");
    const onScroll = () => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const read = (innerHeight - r.top) / r.height;
      for (const m of [50, 90]) if (read >= m / 100 && !done.has(m)) { done.add(m); track(m === 50 ? "article_read_50" : "article_read_90", p); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [id, slug, cluster]);
  return null;
}
