/*
  Калькулятор стоимости ручной работы (ТЗ §9.1).
  Стоимость ручной работы = сотрудники × часы/день × ставка × рабочие дни.
  Потенциально высвобождаемые ресурсы = стоимость × доля автоматизации.
  Это НЕ гарантированная экономия: высвобожденное время ≠ сокращение расходов.
*/
export type ManualWorkInput = {
  employees: number;
  hoursPerDay: number;
  hourlyRate: number;
  workDays: number;
  automationShare: number; // 0..100, %
  implementationCost?: number; // разово, необязательно
  monthlyMaintenance?: number; // в месяц, необязательно
};

export type FieldErrors = Partial<Record<keyof ManualWorkInput, string>>;

export type ManualWorkResult = {
  monthlyCost: number;
  monthlyHours: number;
  freedHours: number;
  freedValue: number;
  netMonthly: number; // высвобождаемое − обслуживание
  yearlyNet: number; // 12 × netMonthly − внедрение
  /** месяцев до окупаемости; null — не окупается; undefined — стоимость внедрения не указана */
  paybackMonths: number | null | undefined;
};

export function validate(i: Partial<ManualWorkInput>): FieldErrors {
  const e: FieldErrors = {};
  const need = (k: keyof ManualWorkInput, min: number, max: number, msg: string) => {
    const v = i[k];
    if (v === undefined || Number.isNaN(v)) e[k] = "Заполните поле";
    else if (v < min || v > max) e[k] = msg;
  };
  need("employees", 0, 100000, "От 0 до 100 000");
  need("hoursPerDay", 0, 24, "От 0 до 24 часов");
  need("hourlyRate", 0, 1e9, "Не может быть отрицательной");
  need("workDays", 1, 31, "От 1 до 31 дня");
  need("automationShare", 0, 100, "От 0 до 100 %");
  for (const k of ["implementationCost", "monthlyMaintenance"] as const) {
    const v = i[k];
    if (v !== undefined && (Number.isNaN(v) || v < 0)) e[k] = "Не может быть отрицательной";
  }
  return e;
}

export function calcManualWork(i: ManualWorkInput): ManualWorkResult {
  const monthlyHours = i.employees * i.hoursPerDay * i.workDays;
  const monthlyCost = monthlyHours * i.hourlyRate;
  const share = i.automationShare / 100;
  const freedHours = monthlyHours * share;
  const freedValue = monthlyCost * share;
  const netMonthly = freedValue - (i.monthlyMaintenance ?? 0);
  const impl = i.implementationCost ?? 0;
  const yearlyNet = 12 * netMonthly - impl;
  let paybackMonths: number | null | undefined;
  if (i.implementationCost === undefined) paybackMonths = undefined;
  else if (netMonthly <= 0) paybackMonths = null;
  else paybackMonths = impl === 0 ? 0 : impl / netMonthly;
  return { monthlyCost, monthlyHours, freedHours, freedValue, netMonthly, yearlyNet, paybackMonths };
}
