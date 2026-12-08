/*
  Иллюстрации неисправностей для блока «Проверьте, где у вас течёт».
  viewBox 320×150, общая магистраль на y=90.
*/
import { C, Pipe, Flange, Drop, Label } from "./pipe";

const Frame = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <svg viewBox="0 0 320 150" className="h-auto w-full" role="img" aria-label={title}>{children}</svg>
);
const Leader = ({ d }: { d: string }) => <path d={d} stroke={C.ink2} strokeWidth={1} fill="none" />;

export const FaultMoney = () => (
  <Frame title="Трещина в трубе, деньги капают в поддон">
    <Pipe d="M0 70 H320" />
    <Flange x={70} y={70} /><Flange x={250} y={70} />
    <path d="M150 81 l5 5 l5 -5 l5 5 l5 -5" stroke={C.loss} strokeWidth={2.5} fill="none" />
    <Drop x={160} y={98} className="drip" /><Drop x={160} y={112} s={0.8} className="drip" />
    <path d="M128 120 v18 h64 v-18" stroke={C.pipe} strokeWidth={2} fill="none" />
    <rect x={130} y={130} width={60} height={7} fill={C.loss} opacity={0.5} />
    <Label x={200} y={137} tone="loss">₽ / мес</Label>
    <Leader d="M172 84 L222 40 H300" /><Label x={226} y={34}>① трещина</Label>
  </Frame>
);

export const FaultClog = () => (
  <Frame title="Засор в магистрали: после него поток слабый, часть утекает мимо труб">
    <Pipe d="M118 75 H140 V30 H320" size={12} slow />
    <Pipe d="M118 75 H320" size={12} slow />
    <Pipe d="M118 75 H140 V122 H320" size={12} slow />
    <Pipe d="M0 75 H122" />
    <Flange x={34} y={75} />
    <path d="M78 66 q8 -4 16 1 t14 -1 v18 q-8 4 -15 -1 t-15 1z" fill={C.loss} />
    {/* течь на стыках: вода идёт мимо труб */}
    <path d="M147 36 q6 10 2 20" stroke={C.loss} strokeWidth={2} strokeDasharray="3 3" fill="none" />
    <Drop x={150} y={62} s={0.7} className="drip" />
    <path d="M147 128 q4 6 2 12" stroke={C.loss} strokeWidth={2} strokeDasharray="3 3" fill="none" />
    <Drop x={149} y={146} s={0.6} className="drip" />
    <Drop x={236} y={92} s={0.6} className="drip" />
    <Label x={92} y={112} tone="loss" anchor="middle">засор</Label>
    <Label x={312} y={18} anchor="end">кто отвечает?</Label>
    <Label x={312} y={145} tone="loss" anchor="end">задачи теряются</Label>
  </Frame>
);

export const FaultBreak = () => (
  <Frame title="CRM в центре: Instagram, WhatsApp, сайт и MAX к ней не подключены, заявки переносят вручную">
    <Pipe d="M0 40 H84" flow={false} size={16} /><Flange x={84} y={40} size={16} />
    <Pipe d="M0 112 H84" flow={false} size={16} /><Flange x={84} y={112} size={16} />
    <Pipe d="M320 40 H236" flow={false} size={16} /><Flange x={236} y={40} size={16} />
    <Pipe d="M320 112 H236" flow={false} size={16} /><Flange x={236} y={112} size={16} />
    <Label x={6} y={22}>INSTAGRAM</Label><Label x={6} y={140}>WHATSAPP</Label>
    <Label x={314} y={22} anchor="end">САЙТ</Label><Label x={314} y={140} anchor="end">MAX</Label>
    {/* CRM — сюда должны стекаться все заявки */}
    <rect x={128} y={56} width={64} height={40} fill={C.paper} stroke={C.pipe} strokeWidth={3} />
    <text x={160} y={81} textAnchor="middle" fontFamily={C.mono} fontSize={14} fontWeight={700} fill={C.pipe}>CRM</text>
    <path d="M92 44 q24 4 34 18 M92 108 q24 -4 34 -18 M228 44 q-24 4 -34 18 M228 108 q-24 -4 -34 -18" stroke={C.loss} strokeWidth={2} strokeDasharray="4 4" fill="none" />
    <Drop x={88} y={54} s={0.5} className="drip" /><Drop x={232} y={126} s={0.5} className="drip" />
    <Label x={160} y={122} tone="loss" anchor="middle">вручную</Label>
  </Frame>
);

export const FaultRoutine = () => (
  <Frame title="Вентиль, который приходится крутить вручную: 3 часа в день уходят на рутину">
    <Pipe d="M0 124 H320" />
    <path d="M136 112 l24 12 -24 12z M184 112 l-24 12 24 12z" fill={C.paper} stroke={C.pipe} strokeWidth={2} />
    <path d="M160 124 V92" stroke={C.pipe} strokeWidth={3} />
    <g className="spin">
      <circle cx={160} cy={78} r={14} fill="none" stroke={C.pipe} strokeWidth={3} />
      <path d="M160 64 V92 M146 78 H174" stroke={C.pipe} strokeWidth={2} />
    </g>
    {/* 3 часа — над проблемой */}
    <circle cx={160} cy={30} r={22} fill={C.paper} stroke={C.loss} strokeWidth={2.5} />
    <text x={160} y={36} textAnchor="middle" fontFamily={C.mono} fontSize={15} fontWeight={700} fill={C.lossInk}>3 ч</text>
    <Label x={190} y={34}>в день</Label>
  </Frame>
);

export const FaultNoMeter = () => (
  <Frame title="Воронка заявок без делений: сколько пришло, купило и отвалилось — неизвестно">
    <Pipe d="M0 75 H74" />
    <Pipe d="M186 75 H320" size={14} />
    <path d="M72 30 L188 64 V86 L72 120 Z" fill={C.paper} stroke={C.pipe} strokeWidth={3} strokeLinejoin="round" />
    <Drop x={128} y={124} s={0.8} className="drip" /><Drop x={112} y={138} s={0.6} className="drip" />
    {[[34, "заявки"], [262, "покупки"]].map(([x, t]) => (
      <g key={t as string}>
        <circle cx={x as number} cy={22} r={14} fill={C.paper} stroke={C.ink2} strokeWidth={1.5} strokeDasharray="4 4" />
        <text x={x as number} y={28} textAnchor="middle" fontFamily={C.mono} fontSize={16} fill={C.ink2}>?</text>
        <Label x={x as number} y={52} anchor="middle">{t}</Label>
      </g>
    ))}
    <Label x={140} y={146} tone="loss">отвалилось — ?</Label>
  </Frame>
);

export const FaultPressure = () => (
  <Frame title="Труба раздулась от давления, манометр в красной зоне">
    <Pipe d="M0 100 H320" />
    <path d="M110 89 q40 -26 80 0 v22 q-40 26 -80 0z" fill={C.paper} stroke={C.pipe} strokeWidth={3} />
    <path d="M128 70 l-5 -8 M150 64 v-9 M172 70 l5 -8 M128 130 l-5 8 M172 130 l5 8" stroke={C.loss} strokeWidth={2} />
    <Pipe d="M260 100 V66" flow={false} size={14} />
    <circle cx={260} cy={42} r={22} fill={C.paper} stroke={C.pipe} strokeWidth={2.5} />
    <path d="M274 27 a22 22 0 0 1 8 13" stroke={C.loss} strokeWidth={4} fill="none" />
    <path d="M260 42 L276 32" stroke={C.pipe} strokeWidth={2.5} />
    <circle cx={260} cy={42} r={2.5} fill={C.pipe} />
  </Frame>
);

export const FaultSlow = () => (
  <Frame title="Слабый напор: ответ идёт часами, поток уходит к конкуренту">
    <Pipe d="M0 60 H260 V82" slow />
    <Pipe d="M160 60 V124 H320" />
    <Flange x={40} y={60} />
    {/* часы на отводе */}
    <Pipe d="M90 60 V44" flow={false} size={12} />
    <circle cx={90} cy={26} r={18} fill={C.paper} stroke={C.pipe} strokeWidth={2.5} />
    <path d="M90 26 V14 M90 26 L101 32" stroke={C.loss} strokeWidth={2.5} />
    <circle cx={90} cy={26} r={2} fill={C.pipe} />
    <Label x={114} y={30} tone="loss" size={14}>4 ч</Label>
    <Label x={114} y={46}>ожидание клиента</Label>
    {/* кран, одна капля */}
    <rect x={250} y={80} width={20} height={8} fill={C.pipe} />
    <Drop x={260} y={102} s={0.8} className="drip" />
    <Label x={290} y={24} anchor="middle">отзыв</Label>
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} transform={`translate(${264 + i * 13} 38)`} d="M0 -6 L1.8 -1.9 6 -1.9 2.6 0.8 3.8 5 0 2.5 -3.8 5 -2.6 0.8 -6 -1.9 -1.8 -1.9Z"
        fill={i < 2 ? C.loss : C.paper} stroke={C.loss} strokeWidth={1.2} strokeLinejoin="round" />
    ))}
    <Label x={232} y={146} tone="loss" anchor="middle">ушёл к конкуренту →</Label>
  </Frame>
);

export const FaultCheckout = () => (
  <Frame title="Кран перед кассой перекрыт: на сайте нет формы оплаты, клиенты уходят к конкуренту">
    <Pipe d="M150 100 V40 H320" />
    <Pipe d="M0 100 H190" />
    <Pipe d="M230 100 H262" flow={false} />
    <Flange x={36} y={100} />
    <path d="M190 88 l20 12 -20 12z M230 88 l-20 12 20 12z" fill={C.paper} stroke={C.pipe} strokeWidth={2} />
    <path d="M210 100 V74 M198 72 H222" stroke={C.loss} strokeWidth={3} />
    <rect x={262} y={80} width={46} height={40} fill={C.paper} stroke={C.pipe} strokeWidth={2} />
    <text x={285} y={106} textAnchor="middle" fontFamily={C.mono} fontSize={16} fill={C.pipe}>₽</text>
    <Label x={285} y={74} anchor="middle">оплата</Label>
    <Label x={312} y={24} tone="loss" anchor="end">ушёл к конкуренту →</Label>
    <Label x={6} y={138}>корзина</Label>
    <Label x={240} y={138} tone="loss" anchor="middle">нет формы оплаты</Label>
  </Frame>
);

/** 12 этапов до финальной кнопки; на этапах клиенты отваливаются */
export const FaultSteps = () => {
  const xs = Array.from({ length: 12 }, (_, i) => 14 + i * 21);
  return (
    <Frame title="Клиент проходит 12 этапов, прежде чем нажмёт кнопку оплаты; на каждом этапе часть клиентов уходит">
      <Pipe d="M0 70 H262" size={12} />
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={70} r={8} fill={C.paper} stroke={C.pipe} strokeWidth={2} />
          <text x={x} y={74} textAnchor="middle" fontFamily={C.mono} fontSize={9} fontWeight={700} fill={C.pipe}>{i + 1}</text>
          {i % 3 === 1 && <Drop x={x} y={92} s={0.5} className="drip" />}
        </g>
      ))}
      <rect x={264} y={56} width={52} height={28} rx={4} fill={C.pipe} />
      <text x={290} y={74} textAnchor="middle" fontFamily={C.mono} fontSize={10} fontWeight={700} fill={C.paper}>Оплатить</text>
      <Label x={6} y={36}>12 этапов до кнопки</Label>
      <Label x={6} y={130} tone="loss">на каждом этапе можно передумать</Label>
    </Frame>
  );
};
