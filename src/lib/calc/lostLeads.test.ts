import { describe, expect, it } from "vitest";
import { calcLostLeads, validateLostLeads } from "./lostLeads";

describe("lostLeads", () => {
  it("пример из статьи №001: 300 × 15% × 30% × 80 = 1080 / 12960 в год", () => {
    const r = calcLostLeads({ leads: 300, lossShare: 15, conversion: 30, avgCheck: 80 });
    expect(r.lostLeads).toBe(45);
    expect(r.lostSales).toBeCloseTo(13.5);
    expect(r.lostRevenue).toBeCloseTo(1080);
    expect(r.yearlyRevenue).toBeCloseTo(12960);
    expect(r.lostProfit).toBeUndefined();
    expect(r.netMonthly).toBeUndefined();
  });
  it("маржинальность и расходы", () => {
    const r = calcLostLeads({ leads: 300, lossShare: 15, conversion: 30, avgCheck: 80, margin: 40, extraCosts: 200 });
    expect(r.lostProfit).toBeCloseTo(432);
    expect(r.netMonthly).toBeCloseTo(232);
  });
  it("расходы без маржинальности вычитаются из выручки", () => {
    expect(calcLostLeads({ leads: 100, lossShare: 10, conversion: 50, avgCheck: 100, extraCosts: 100 }).netMonthly).toBe(400);
  });
  it("нули не ломают расчёт", () => {
    expect(calcLostLeads({ leads: 0, lossShare: 0, conversion: 0, avgCheck: 0 }).lostRevenue).toBe(0);
  });
  it("валидация", () => {
    expect(validateLostLeads({})).toMatchObject({ leads: "Заполните поле", avgCheck: "Заполните поле" });
    expect(validateLostLeads({ leads: 10, lossShare: 120, conversion: -1, avgCheck: 5, margin: 101 })).toEqual({
      lossShare: "От 0 до 100 %", conversion: "От 0 до 100 %", margin: "От 0 до 100 %",
    });
    expect(validateLostLeads({ leads: 10, lossShare: 10, conversion: 10, avgCheck: 5 })).toEqual({});
  });
});
