/*
  Калькулятор потерянных заявок (ТЗ §9.2).
  Недополученная выручка = заявки × доля потерь × конверсия × средний чек.
  Допущение: потерянные заявки конвертировались бы так же, как обработанные.
  Это НЕ прибыль и не подтверждённые потери.
*/
export type LostLeadsInput = {
  leads: number; // заявок в месяц
  lossShare: number; // % необработанных / потерянных
  conversion: number; // % конверсии в покупку
  avgCheck: number;
  margin?: number; // % маржинальности, необязательно
  extraCosts?: number; // расходы на решение в месяц, необязательно
};
export type LostLeadsErrors = Partial<Record<keyof LostLeadsInput, string>>;
export type LostLeadsResult = {
  lostLeads: number;
  lostSales: number;
  lostRevenue: number;
  yearlyRevenue: number;
  lostProfit?: number; // если указана маржинальность
  netMonthly?: number; // (прибыль или выручка) − расходы, если указаны расходы
};

export function validateLostLeads(i: Partial<LostLeadsInput>): LostLeadsErrors {
  const e: LostLeadsErrors = {};
  const need = (k: keyof LostLeadsInput, max: number, msg: string, optional = false) => {
    const v = i[k];
    if (v === undefined) { if (!optional) e[k] = "Заполните поле"; return; }
    if (Number.isNaN(v) || v < 0 || v > max) e[k] = msg;
  };
  need("leads", 1e7, "От 0 до 10 000 000");
  need("lossShare", 100, "От 0 до 100 %");
  need("conversion", 100, "От 0 до 100 %");
  need("avgCheck", 1e10, "Не может быть отрицательным");
  need("margin", 100, "От 0 до 100 %", true);
  need("extraCosts", 1e10, "Не может быть отрицательным", true);
  return e;
}

export function calcLostLeads(i: LostLeadsInput): LostLeadsResult {
  const lostLeads = i.leads * (i.lossShare / 100);
  const lostSales = lostLeads * (i.conversion / 100);
  const lostRevenue = lostSales * i.avgCheck;
  const lostProfit = i.margin === undefined ? undefined : lostRevenue * (i.margin / 100);
  const base = lostProfit ?? lostRevenue;
  const netMonthly = i.extraCosts === undefined ? undefined : base - i.extraCosts;
  return { lostLeads, lostSales, lostRevenue, yearlyRevenue: lostRevenue * 12, lostProfit, netMonthly };
}
