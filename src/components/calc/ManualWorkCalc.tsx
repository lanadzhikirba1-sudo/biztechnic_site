"use client";
import { useMemo, useState } from "react";
import { NumberField, Segmented } from "../ui/Field";
import { Readout } from "../ui/Readout";
import { ButtonLink } from "../ui/Button";
import { useCalcTracking } from "./useCalcTracking";
import { calcManualWork, validate, type ManualWorkInput } from "@/lib/calc/manualWork";

type Cur = "RUB" | "EUR" | "USD";
const sign: Record<Cur, string> = { RUB: "₽", EUR: "€", USD: "$" };
const num = (v: number, d = 0) => new Intl.NumberFormat("ru-RU", { maximumFractionDigits: d }).format(v);
type V = number | "";
const val = (v: V) => (v === "" ? undefined : v);

export function ManualWorkCalc() {
  const [cur, setCur] = useState<Cur>("RUB");
  const [employees, setEmployees] = useState<V>(3);
  const [hours, setHours] = useState<V>(2);
  const [rate, setRate] = useState<V>(600);
  const [days, setDays] = useState<V>(21);
  const [share, setShare] = useState<V>(30);
  const [impl, setImpl] = useState<V>("");
  const [maint, setMaint] = useState<V>("");
  const s = sign[cur];

  const input: Partial<ManualWorkInput> = {
    employees: val(employees), hoursPerDay: val(hours), hourlyRate: val(rate), workDays: val(days),
    automationShare: val(share), implementationCost: val(impl), monthlyMaintenance: val(maint),
  };
  const errors = validate(input);
  const ok = Object.keys(errors).length === 0;
  const r = useMemo(() => (ok ? calcManualWork(input as ManualWorkInput) : null), [ok, JSON.stringify(input)]); // eslint-disable-line react-hooks/exhaustive-deps

  useCalcTracking("manual_work", JSON.stringify(input), ok);

  const payback = !r || r.paybackMonths === undefined ? null
    : r.paybackMonths === null ? "Не окупается при этих параметрах"
    : r.paybackMonths === 0 ? "Сразу" : `≈ ${num(r.paybackMonths, 1)} мес.`;

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Параметры расчёта">
        <div className="sm:col-span-2">
          <Segmented label="Валюта" value={cur} onChange={setCur}
            options={[{ value: "RUB", label: "₽" }, { value: "EUR", label: "€" }, { value: "USD", label: "$" }]} />
        </div>
        <NumberField label="Сотрудников с ручной работой" value={employees} onChange={setEmployees} suffix="чел." min={0} error={errors.employees} />
        <NumberField label="Часов ручной работы в день" value={hours} onChange={setHours} suffix="ч" min={0} max={24} step={0.5} hint="На одного сотрудника" error={errors.hoursPerDay} />
        <NumberField label="Стоимость часа сотрудника" value={rate} onChange={setRate} suffix={`${s}/ч`} min={0} hint="С налогами и взносами" error={errors.hourlyRate} />
        <NumberField label="Рабочих дней в месяце" value={days} onChange={setDays} suffix="дн." min={1} max={31} error={errors.workDays} />
        <NumberField label="Какую долю можно автоматизировать" value={share} onChange={setShare} suffix="%" min={0} max={100} hint="Ваша оценка" error={errors.automationShare} />
        <div aria-hidden className="hidden sm:block" />
        <NumberField label="Стоимость внедрения" value={impl} onChange={setImpl} suffix={s} min={0} optional error={errors.implementationCost} />
        <NumberField label="Обслуживание в месяц" value={maint} onChange={setMaint} suffix={s} min={0} optional error={errors.monthlyMaintenance} />
      </form>

      <div className="border-2 border-pipe bg-paper p-5 sm:p-6" aria-live="polite">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-2">Показания · в месяц</p>
        {r ? (
          <div className="mt-5 grid gap-6">
            <Readout size="lg" tone="loss" label="Стоимость ручной работы" value={`${num(r.monthlyCost)} ${s}`} note={`${num(r.monthlyHours)} ч работы в месяц`} />
            <div className="grid grid-cols-2 gap-6">
              <Readout tone="data" label="Можно высвободить" value={`${num(r.freedHours)} ч`} />
              <Readout tone="data" label="Стоимость этого времени" value={`${num(r.freedValue)} ${s}`} />
            </div>
            {payback && (
              <div className="grid grid-cols-2 gap-6">
                <Readout label="Условная окупаемость" value={payback} />
                <Readout label="Эффект за год" value={`${num(r.yearlyNet)} ${s}`} note="12 мес. минус внедрение" />
              </div>
            )}
          </div>
        ) : (
          <p className="mt-5 text-loss-ink" role="alert">Проверьте поля с ошибками — расчёт появится автоматически.</p>
        )}
        <p className="mt-6 border-t border-line pt-4 text-sm text-ink-2">
          Это оценка, а не гарантированная экономия. Высвобожденное время превращается в деньги, только если его используют на другие задачи или сокращают затраты.
        </p>
        <div className="mt-5 border-t-2 border-pipe pt-5">
          <p className="font-semibold text-pipe">Хотите понять, какие из этих операций действительно можно автоматизировать? Обсудим ваш процесс.</p>
          <ButtonLink href="/diagnostics" className="mt-4 w-full sm:w-auto">Обсудить автоматизацию</ButtonLink>
        </div>
      </div>
    </div>
  );
}
