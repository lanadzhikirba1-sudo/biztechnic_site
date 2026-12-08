export const num = (v: number, d = 0) => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: d }).format(v);
