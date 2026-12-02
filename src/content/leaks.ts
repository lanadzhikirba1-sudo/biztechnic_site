// Анонсы статей. status "soon" — статьи ещё нет, карточка не кликабельна.
// Финальный набор тем — после исследования Wordstat (см. docs/PLAN.md).
export type LeakTeaser = { no: string; title: string; category: string; status: "soon" | "published" };
export const leakTeasers: LeakTeaser[] = [
  { no: "001", title: "Вы платите за рекламу, а клиенты утекают через WhatsApp", category: "Продажи", status: "soon" },
  { no: "028", title: "Почему клиенты долго ждут ответа", category: "Поддержка", status: "soon" },
  { no: "002", title: "Почему бизнес не может работать без своего владельца", category: "Управление", status: "soon" },
  { no: "003", title: "Ваши сотрудники работают людьми-переходниками?", category: "Интеграции", status: "soon" },
  { no: "004", title: "Почему выручка растёт, а денег больше не становится", category: "Финансы", status: "soon" },
  { no: "005", title: "Когда внедрение AI — пустая трата денег", category: "AI", status: "soon" },
];
