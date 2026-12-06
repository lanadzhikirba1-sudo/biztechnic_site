"use client";
import { useMemo, useState } from "react";
import { NumberField, Segmented } from "../ui/Field";
import { Readout } from "../ui/Readout";
import { ButtonLink } from "../ui/Button";
import { useCalcTracking } from "./useCalcTracking";
import { calcLostLeads, validateLostLeads, type LostLeadsInput } from "@/lib/calc/lostLeads";
import { curOptions, curSign, num, type Cur } from "@/lib/format";

type V = number | "";
const val = (v: V) => (v === "" ? undefined : v);

export function LostLeadsCalc() {
  const [cur, setCur] = useState<Cur>("RUB");
  const [leads, setLeads] = useState<V>(300);
  const [loss, setLoss] = useState<V>(15);
  const [conv, setConv] = useState<V>(30);
  const [check, setCheck] = useState<V>(8000);
  const [margin, setMargin] = useState<V>("");
  const [costs, setCosts] = useState<V>("");
  const s = curSign[cur];

  const input: Partial<LostLeadsInput> = {
    leads: val(leads), lossShare: val(loss), conversion: val(conv), avgCheck: val(check), margin: val(margin), extraCosts: val(costs),
  };
  const errors = validateLostLeads(input);
  const ok = Object.keys(errors).length === 0;
  const key = JSON.stringify(input);
  const r = useMemo(() => (ok ? calcLostLeads(input as LostLeadsInput) : null), [ok, key]); // eslint-disable-line react-hooks/exhaustive-deps
  useCalcTracking("lost_leads", key, ok);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()} aria-label="Параметры расчёта">
        <div className="sm:col-span-2"><Segmented label="Валюта" value={cur} onChange={setCur} options={curOptions} /></div>
        <NumberField label="Заявок в месяц" value={leads} onChange={setLeads} suffix="шт." min={0} hint="Все обращения: сайт, мессенджеры, звонки" error={errors.leads} />
        <NumberField label="Доля потерянных заявок" value={loss} onChange={setLoss} suffix="%" min={0} max={100} hint="Без ответа, с долгим ответом, забытые" error={errors.lossShare} />
        <NumberField label="Конверсия заявки в покупку" value={conv} onChange={setConv} suffix="%" min={0} max={100} error={errors.conversion} />
        <NumberField label="Средний чек" value={check} onChange={setCheck} suffix={s} min={0} error={errors.avgCheck} />
        <NumberField label="Маржинальность" value={margin} onChange={setMargin} suffix="%" min={0} max={100} optional error={errors.margin} />
        <NumberField label="Расходы на решение в месяц" value={costs} onChange={setCosts} suffix={s} min={0} optional error={errors.extraCosts} />
      </form>

      <div className="border-2 border-pipe bg-paper p-5 sm:p-6" aria-live="polite">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-2">Показания · в месяц</p>
        {r ? (
          <div className="mt-5 grid gap-6">
            <Readout size="lg" tone="loss" label="Потенциально недополученная выручка" value={`${num(r.lostRevenue)} ${s}`} note={`${num(r.yearlyRevenue)} ${s} в год`} />
            <div className="grid grid-cols-2 gap-6">
              <Readout tone="loss" label="Потерянных заявок" value={num(r.lostLeads, 1)} />
              <Readout tone="loss" label="Несостоявшихся продаж" value={num(r.lostSales, 1)} />
            </div>
            {(r.lostProfit !== undefined || r.netMonthly !== undefined) && (
              <div className="grid grid-cols-2 gap-6">
                {r.lostProfit !== undefined && <Readout tone="data" label="Недополученная прибыль" value={`${num(r.lostProfit)} ${s}`} />}
                {r.netMonthly !== undefined && <Readout label="Эффект за вычетом расходов" value={`${num(r.netMonthly)} ${s}`} note={r.lostProfit !== undefined ? "Прибыль минус расходы" : "Выручка минус расходы"} />}
              </div>
            )}
          </div>
        ) : (
          <p className="mt-5 text-loss-ink" role="alert">Проверьте поля с ошибками — расчёт появится автоматически.</p>
        )}
        <p className="mt-6 border-t border-line pt-4 text-sm text-ink-2">
          Модельный расчёт, а не подтверждённые потери и не прибыль. Допущение: потерянные заявки купили бы так же часто, как обработанные. Не учтены сезонность и стоимость привлечения.
        </p>
        <div className="mt-5 border-t-2 border-pipe pt-5">
          <p className="font-semibold text-pipe">Не знаете, сколько клиентов теряет ваш бизнес? Разберём процесс обработки заявок.</p>
          <ButtonLink href="/diagnostics" className="mt-4 w-full sm:w-auto">Проверить, где теряются деньги</ButtonLink>
        </div>
      </div>
    </div>
  );
}
