// Каталог услуг (ТЗ §5). Цены, сроки и гарантии не указываем.
export type ServiceIcon = "gauge" | "clog" | "tee" | "valve" | "sensor" | "meter" | "wrench" | "pipe";
export type Service = { slug: string; title: string; summary: string; icon: ServiceIcon };

export const services: Service[] = [
  { slug: "diagnostika-protechek", title: "Диагностика протечек", summary: "Аудит процессов: где теряются деньги, время, клиенты, и какие участки — узкие места.", icon: "gauge" },
  { slug: "remont-processov", title: "Ремонт процессов", summary: "Перепроектирование неэффективных операций: меньше согласований, очередей и переделок.", icon: "clog" },
  { slug: "prokladka-kommunikaciy", title: "Прокладка коммуникаций", summary: "Интеграция CRM, ERP, API и мессенджеров, чтобы данные не переносили руками.", icon: "tee" },
  { slug: "ustanovka-avtomatiki", title: "Установка автоматики", summary: "Автоматизация повторяющихся операций, которые сейчас делают люди.", icon: "valve" },
  { slug: "ustanovka-ai", title: "Установка AI", summary: "AI-агенты, ассистенты, интеллектуальная обработка данных — там, где это экономически оправдано.", icon: "sensor" },
  { slug: "ustanovka-schetchikov", title: "Установка счётчиков", summary: "Аналитика, дашборды, KPI и отчётность: видно, сколько стоит каждый процесс.", icon: "meter" },
  { slug: "tehobsluzhivanie", title: "Техническое обслуживание", summary: "Регулярный мониторинг и доработка процессов после ремонта.", icon: "wrench" },
  { slug: "kapitalnyy-remont", title: "Капитальный ремонт", summary: "Комплексная трансформация операционной модели под рост бизнеса.", icon: "pipe" },
];
