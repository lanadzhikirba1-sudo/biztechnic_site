/*
  Иллюстрации неисправностей для блока «Что у вас сломалось?».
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
  <Frame title="Засор в трубе: задачи скапливаются в очереди">
    <Pipe d="M0 90 H320" />
    <Flange x={40} y={90} /><Flange x={290} y={90} />
    {[64, 80, 96, 112, 128].map((x) => <rect key={x} x={x} y={86} width={9} height={9} fill={C.pipe} opacity={0.75} />)}
    <path d="M150 83 q8 -4 16 1 t20 -1 v14 q-10 4 -18 -1 t-18 1z" fill={C.loss} />
    {[220, 262].map((x) => <rect key={x} x={x} y={86} width={9} height={9} fill={C.pipe} opacity={0.75} />)}
    <Leader d="M168 80 L168 40 H60" /><Label x={60} y={34}>согласование · очередь · переделки</Label>
  </Frame>
);

export const FaultBreak = () => (
  <Frame title="Две трубы не соединены, данные переносят вёдрами">
    <Pipe d="M0 60 H118" flow={false} /><Pipe d="M202 110 H320" flow={false} />
    <Flange x={118} y={60} /><Flange x={202} y={110} />
    <Label x={36} y={36}>CRM</Label><Label x={250} y={140}>EXCEL</Label>
    <path d="M147 98 l5 26 h16 l5 -26z" fill={C.paper} stroke={C.pipe} strokeWidth={2} />
    <path d="M147 98 q13 -16 26 0" stroke={C.pipe} strokeWidth={1.5} fill="none" />
    <path d="M126 66 q22 6 24 26" stroke={C.loss} strokeWidth={2} strokeDasharray="4 4" fill="none" />
    <path d="M176 112 q12 0 18 -2" stroke={C.loss} strokeWidth={2} strokeDasharray="4 4" fill="none" />
    <path d="M188 104 l7 6 -8 4" stroke={C.loss} strokeWidth={2} fill="none" />
    <Label x={160} y={30} tone="loss" anchor="middle">вручную</Label>
  </Frame>
);

export const FaultRoutine = () => (
  <Frame title="Вентиль, который приходится крутить вручную сотни раз в день">
    <Pipe d="M0 100 H320" />
    <path d="M136 86 l24 14 -24 14z M184 86 l-24 14 24 14z" fill={C.paper} stroke={C.pipe} strokeWidth={2} />
    <path d="M160 100 V58" stroke={C.pipe} strokeWidth={3} />
    <g className="spin">
      <circle cx={160} cy={46} r={18} fill="none" stroke={C.pipe} strokeWidth={3} />
      <path d="M160 28 V64 M142 46 H178" stroke={C.pipe} strokeWidth={2} />
    </g>
    <path d="M190 30 a32 32 0 0 1 4 34" stroke={C.loss} strokeWidth={2} fill="none" />
    <path d="M188 58 l6 7 5 -8" stroke={C.loss} strokeWidth={2} fill="none" />
    <Label x={210} y={50} tone="loss" size={14}>× 120</Label><Label x={210} y={66}>раз в день</Label>
  </Frame>
);

export const FaultNoMeter = () => (
  <Frame title="Место для счётчика есть, а счётчика нет">
    <Pipe d="M0 110 H320" />
    <Pipe d="M160 110 V70" flow={false} />
    <Flange x={160} y={72} vertical />
    <circle cx={160} cy={42} r={24} fill={C.paper} stroke={C.ink2} strokeWidth={1.5} strokeDasharray="4 4" />
    <text x={160} y={50} textAnchor="middle" fontFamily={C.mono} fontSize={22} fill={C.ink2}>?</text>
    <Leader d="M186 42 H220 L236 26 H310" /><Label x={240} y={20}>счётчика нет</Label>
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
    {/* кран, одна капля */}
    <rect x={250} y={80} width={20} height={8} fill={C.pipe} />
    <Drop x={260} y={102} s={0.8} className="drip" />
    <Label x={290} y={24} anchor="middle">отзыв</Label>
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} transform={`translate(${264 + i * 13} 38)`} d="M0 -6 L1.8 -1.9 6 -1.9 2.6 0.8 3.8 5 0 2.5 -3.8 5 -2.6 0.8 -6 -1.9 -1.8 -1.9Z"
        fill={i < 2 ? C.loss : C.paper} stroke={C.loss} strokeWidth={1.2} strokeLinejoin="round" />
    ))}
    <Label x={232} y={146} tone="loss" anchor="middle">к конкуренту →</Label>
  </Frame>
);
