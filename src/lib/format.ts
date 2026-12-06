export type Cur = "RUB" | "EUR" | "USD";
export const curSign: Record<Cur, string> = { RUB: "₽", EUR: "€", USD: "$" };
export const curOptions = [{ value: "RUB" as Cur, label: "₽" }, { value: "EUR" as Cur, label: "€" }, { value: "USD" as Cur, label: "$" }];
export const num = (v: number, d = 0) => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: d }).format(v);
