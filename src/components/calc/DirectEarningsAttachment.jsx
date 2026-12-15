import { directEarningsAttachment } from '../../lib/calc/payroll.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Result, Steps } from './ui.jsx';

export default function DirectEarningsAttachment() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ net: '1800', period: 'month', higher: false, other: '' });
  const out = directEarningsAttachment({ net: n(s.net), period: s.period, higher: adv && s.higher, otherOrders: adv ? n(s.other) || 0 : 0 });
  const ok = out.status === 'ok';
  const per = { month: 'a month', week: 'a week', '2week': 'every 2 weeks', '4week': 'every 4 weeks' }[s.period];
  const inputs = (
    <>
      <Seg label="Paid" options={[['Monthly', 'month'], ['Weekly', 'week'], ['2-weekly', '2week'], ['4-weekly', '4week']]} value={s.period} onChange={(v) => set({ period: v })} small />
      <Field label={`Earnings ${per}`} sub="After tax, NI and pension" prefix="£" value={s.net} onInput={(v) => set({ net: v })} width="90px" />
      {adv && <Seg label="DWP asked for" options={[['Standard rate', false], ['Higher rate', true]]} value={s.higher} onChange={(v) => set({ higher: v })} />}
      {adv && <Field label="Other priority deductions" sub="e.g. court orders taken first" prefix="£" value={s.other} onInput={(v) => set({ other: v })} placeholder="0" width="80px" />}
    </>
  );
  const result = (
    <Result label={`DEA deduction ${per}`} example={!s._touched} value={ok ? money(out.deduction) : null} long
      summary={ok ? `${num(out.pct * 100, 0)}% of ${money(n(s.net))}${s.period === '2week' || s.period === '4week' ? ' (worked out on the weekly figure)' : ''}. Leaves ${money(out.left)}.` : 'Enter earnings.'}>
      {ok && out.capped && <div class="r-warn">Reduced so total deductions don’t go over 40% of earnings.</div>}
      {ok && <Steps rows={[s.period !== 'month' && ['Weekly earnings', money(out.weekly)], ['Rate', `${num(out.pct * 100, 0)}% (${adv && s.higher ? 'higher' : 'standard'} table)`], ['Deduction', money(out.deduction)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
