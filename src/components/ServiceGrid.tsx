import { Card } from "./ui/Card";
import { services, type ServiceIcon } from "@/content/services";
import { GaugeIcon, ClogIcon, TeeIcon, ValveIcon, SensorIcon, MeterIcon, WrenchIcon, PipeIcon, ArrowIcon } from "./svg/icons";

export const serviceIcons: Record<ServiceIcon, React.ComponentType<{ size?: number }>> = {
  gauge: GaugeIcon, clog: ClogIcon, tee: TeeIcon, valve: ValveIcon, sensor: SensorIcon, meter: MeterIcon, wrench: WrenchIcon, pipe: PipeIcon,
};

export function ServiceGrid({ exclude }: { exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => {
        const Icon = serviceIcons[s.icon];
        const n = services.indexOf(s) + 1;
        return (
          <Card key={s.slug} number={String(n).padStart(2, "0")} title={s.title} icon={<Icon size={40} />} href={`/services/${s.slug}`}
            meta={<div className="flex flex-wrap items-center justify-between gap-2">{s.price && <span className="font-mono text-sm text-data-ink">{s.price}</span>}<span className="inline-flex items-center gap-2 text-sm font-semibold text-pipe">Подробнее <ArrowIcon /></span></div>}>
            {s.summary}
          </Card>
        );
      })}
    </div>
  );
}
