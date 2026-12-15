import { NextResponse, type NextRequest } from "next/server";

// Зеркала (www и *.fly.dev) отдают тот же сайт — Яндекс считает их дублями.
// Постоянный редирект на основной домен из NEXT_PUBLIC_SITE_URL.
const MAIN = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").split(":")[0].toLowerCase();
  const isMirror = host === `www.${MAIN.hostname}` || host.endsWith(".fly.dev");
  if (!isMirror) return NextResponse.next();
  const url = new URL(req.nextUrl.pathname + req.nextUrl.search, MAIN.origin);
  return NextResponse.redirect(url, 301);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
