export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { tools } from "@/content/tools";
import { leakTeasers } from "@/content/leaks";
import { publishedCases } from "@/content/cases";

// Только опубликованные страницы. Шаблоны (/leaks/shablon, /cases/shablon) и /design — noindex, сюда не попадают.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", "/cases", "/tools", "/about", "/diagnostics", "/privacy", "/legal", "/services/dlya-salonov",
    ...services.map((s) => `/services/${s.slug}`),
    ...tools.map((t) => `/tools/${t.slug}`),
    ...leakTeasers.filter((a) => a.status === "published").map((a) => `/leaks/${a.no}`),
    ...publishedCases().map((c) => `/cases/${c.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly", priority: p === "/" ? 1 : 0.7 }));
}
