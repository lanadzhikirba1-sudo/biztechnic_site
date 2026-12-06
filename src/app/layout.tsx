import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TrackVisit } from "@/components/TrackVisit";
import { Metrica } from "@/components/Metrica";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  openGraph: { siteName: site.name, locale: "ru_RU", type: "website" },
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:p-3">К содержимому</a>
        <TrackVisit />
        <Metrica />
        <Header />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
