"use client";
import { useState } from "react";
import { NumberField, Segmented } from "@/components/ui/Field";
import { Readout } from "@/components/ui/Readout";

// Демонстрация полей и показаний. Настоящий калькулятор — этап A2.
export function FieldsDemo() {
  const [cur, setCur] = useState<"RUB" | "EUR" | "USD">("RUB");
  const [hours, setHours] = useState<number | "">(3);
  const [rate, setRate] = useState<number | "">(-5);
  const sign = { RUB: "₽", EUR: "€", USD: "$" }[cur];
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="grid gap-5">
        <Segmented label="Валюта" value={cur} onChange={setCur}
          options={[{ value: "RUB", label: "₽" }, { value: "EUR", label: "€" }, { value: "USD", label: "$" }]} />
        <NumberField label="Часов ручной работы в день" value={hours} onChange={setHours} suffix="ч/день" hint="На одного сотрудника, в среднем" min={0} max={24} />
        <NumberField label="Стоимость часа сотрудника" value={rate} onChange={setRate} suffix={`${sign}/ч`}
          error={typeof rate === "number" && rate < 0 ? "Стоимость не может быть отрицательной" : undefined} />
        <NumberField label="Стоимость внедрения" value="" onChange={() => {}} suffix={sign} optional />
      </div>
      <div className="grid content-start gap-6 border border-line bg-paper-2 p-6">
        <Readout label="Ручная работа в месяц" value={`264 000 ${sign}`} size="lg" note="Пример показания: 5 чел. × 3 ч × 800 × 22 дня" />
        <Readout label="Потенциально высвобождаемо" value={`105 600 ${sign}`} tone="data" note="Это не гарантированная экономия" />
        <Readout label="Потенциальные потери" value={`1 080 ${sign}`} tone="loss" />
      </div>
    </div>
  );
}
