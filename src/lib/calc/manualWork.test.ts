import { describe, it, expect } from "vitest";
import { calcManualWork, validate } from "./manualWork";

const base = { employees: 5, hoursPerDay: 3, hourlyRate: 800, workDays: 22, automationShare: 40 };

describe("калькулятор ручной работы", () => {
  it("считает стоимость и высвобождаемые ресурсы по формуле ТЗ", () => {
    const r = calcManualWork(base);
    expect(r.monthlyHours).toBe(330);
    expect(r.monthlyCost).toBe(264000);
    expect(r.freedHours).toBeCloseTo(132);
    expect(r.freedValue).toBeCloseTo(105600);
    expect(r.paybackMonths).toBeUndefined();
  });
  it("окупаемость с учётом обслуживания", () => {
    const r = calcManualWork({ ...base, implementationCost: 300000, monthlyMaintenance: 5600 });
    expect(r.netMonthly).toBeCloseTo(100000);
    expect(r.paybackMonths).toBeCloseTo(3);
    expect(r.yearlyNet).toBeCloseTo(900000);
  });
  it("не показывает срок окупаемости при неположительном эффекте", () => {
    expect(calcManualWork({ ...base, implementationCost: 1, monthlyMaintenance: 200000 }).paybackMonths).toBeNull();
    expect(calcManualWork({ ...base, automationShare: 0, implementationCost: 1000 }).paybackMonths).toBeNull();
  });
  it("нулевые инвестиции — окупается сразу", () => {
    expect(calcManualWork({ ...base, implementationCost: 0 }).paybackMonths).toBe(0);
  });
  it("валидирует границы", () => {
    expect(validate({ ...base, hoursPerDay: 25 }).hoursPerDay).toBeTruthy();
    expect(validate({ ...base, hourlyRate: -1 }).hourlyRate).toBeTruthy();
    expect(validate({ ...base, automationShare: 120 }).automationShare).toBeTruthy();
    expect(validate({ ...base, workDays: 0 }).workDays).toBeTruthy();
    expect(validate({ ...base, implementationCost: -5 }).implementationCost).toBeTruthy();
    expect(validate(base)).toEqual({});
  });
});
