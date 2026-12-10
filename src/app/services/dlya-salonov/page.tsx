import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBand } from "@/components/CtaBand";
import { SalonPains, SalonCaseNote } from "@/components/SalonBlock";
import { TrustList } from "@/components/TrustBlock";
import { MessengerLinks } from "@/components/Messengers";

const title = "Автоматизация для салонов, студий и детских игровых";
const lead = "Бизнес, где клиент приходит к мастеру: запись без потерь, напоминания и расчёт зарплаты мастерам без Excel.";

export const metadata: Metadata = {
  title, description: lead,
  alternates: { canonical: "/services/dlya-salonov" },
  openGraph: { title, description: lead, url: "/services/dlya-salonov" },
};

export default function SalonPage() {
  return (
    <main>
      <PageHero crumbs={[{ href: "/services", label: "Услуги" }, { href: "/services/dlya-salonov", label: "Для салонов и студий" }]}
        eyebrow="Салоны · студии · детские игровые" title="Салон, студия, детская игровая" lead={lead}>
        <MessengerLinks className="mt-8" />
      </PageHero>
      <Section eyebrow="Где обычно течёт" title="Три места, где теряются клиенты и деньги">
        <SalonPains />
        <SalonCaseNote />
      </Section>
      <Section eyebrow="Без риска" title="Как работаю, чтобы вы не рисковали" tone="alt">
        <TrustList />
      </Section>
      <CtaBand title="Расскажите, как у вас устроена запись" text="30 минут бесплатной диагностики: найдём, где теряются клиенты, и скажем, что можно исправить." />
    </main>
  );
}
