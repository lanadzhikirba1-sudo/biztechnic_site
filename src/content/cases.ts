// Кейсы публикуются только после подтверждения (ТЗ §8). Пока опубликованных нет —
// блок «Уже починили» на главной скрыт.
export type CaseCard = { slug: string; industry: string; problem: string; approach: string; result: string; status: "draft" | "review" | "published" };
export const cases: CaseCard[] = [];
export const publishedCases = () => cases.filter((c) => c.status === "published");
