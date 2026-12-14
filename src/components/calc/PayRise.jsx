import { payRise } from '../../lib/calc/pay.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, n, Calc, Seg, Field, Result, Steps, Bars } from './ui.jsx';

export default function PayRise() {
  const [s, set] = useForm({ current: '30000', mode: 'percent', value: '4' });
  const out = payRise({ current: n(s.current, { allowZero: false }), mode: s.mode, value: n(s.value) });
  const ok = out.status === 'ok';
  const label = { percent: 'Pay rise', new: 'New salary', amount: 'Rise amount' }[s.mode];
  const inputs = (
    <>
      <Field label="Current salary" prefix="£" value={s.current} onInput={(v) => set({ current: v })} width="110px" />
      <Seg label="I know the" options={[['Percentage', 'percent'], ['New salary', 'new'], ['£ amount', 'amount']]} value={s.mode} onChange={(v) => set({ mode: v })} />
      <Field label={label} prefix={s.mode === 'percent' ? undefined : '£'} suffix={s.mode === 'percent' ? '%' : undefined} value={s.value} onInput={(v) => set({ value: v })} width="100px" />
    </>
  );
  const big = ok ? (s.mode === 'percent' ? money(out.next, { auto: true }) : num(out.percent) + '%') : null;
  const result = (
    <Result label={s.mode === 'percent' ? 'New salary' : 'Pay rise'} example={!s._touched} value={big} long
      summary={ok ? `${money(out.diff, { auto: true })} more a year – ${money(out.perMonth)} a month, ${money(out.perWeek)} a week, before tax.` : 'Enter your current salary.'}>
      {ok && out.diff < 0 && <div class="r-warn">That’s a pay cut.</div>}
      {ok && <Bars rows={[{ label: 'New', value: out.next, text: num(out.next / 1000, 1) + 'k' }, { label: 'Current', value: n(s.current), text: num(n(s.current) / 1000, 1) + 'k' }]} />}
      {ok && <Steps rows={[['Current salary', money(n(s.current))], ['New salary', money(out.next)], ['Increase', `${money(out.diff)} (${num(out.percent)}%)`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
