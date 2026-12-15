import { backdatedPay } from '../../lib/calc/hr.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function BackdatedPay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ pay: 'annual', how: 'percent', old: '30000', nw: '', rise: '4', months: '3', hours: '480', ot: '', mult: '1.5' });
  const hourly = adv && s.pay === 'hourly';
  const out = backdatedPay({ mode: hourly ? 'hourly' : 'annual', oldPay: n(s.old, { allowZero: false }), newPay: s.how === 'new' ? n(s.nw, { allowZero: false }) : null, risePercent: s.how === 'percent' ? n(s.rise) : null,
    months: n(s.months, { allowZero: false }), hours: n(s.hours), overtimeHours: hourly ? n(s.ot) || 0 : 0, overtimeMultiplier: n(s.mult, { allowZero: false }) || 1.5 });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      {adv && <Seg label="Pay type" options={[['Salary', 'annual'], ['Hourly', 'hourly']]} value={s.pay} onChange={(v) => set({ pay: v, old: v === 'hourly' ? '12.71' : '30000' })} />}
      <Field label={hourly ? 'Old hourly rate' : 'Old annual salary'} prefix="£" value={s.old} onInput={(v) => set({ old: v })} width="90px" />
      <Seg label="The rise" options={[['A percentage', 'percent'], ['New pay', 'new']]} value={s.how} onChange={(v) => set({ how: v })} />
      {s.how === 'percent'
        ? <Field label="Pay rise" value={s.rise} onInput={(v) => set({ rise: v })} suffix="%" width="60px" />
        : <Field label={hourly ? 'New hourly rate' : 'New annual salary'} prefix="£" value={s.nw} onInput={(v) => set({ nw: v })} width="90px" />}
      {hourly ? (
        <Fields>
          <Field label="Hours worked since the rise" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="70px" />
          <Field label="Of which overtime" value={s.ot} onInput={(v) => set({ ot: v })} placeholder="0" suffix="hours" width="60px" />
        </Fields>
      ) : <Field label="Months to backdate" sub="From the date the rise applies to the first payday at the new rate" value={s.months} onInput={(v) => set({ months: v })} suffix="months" width="60px" />}
      {hourly && <Field label="Overtime rate" value={s.mult} onInput={(v) => set({ mult: v })} suffix="× normal" width="50px" />}
    </>
  );
  const result = (
    <Result label="Backdated pay owed" example={!s._touched} value={ok ? money(out.arrears) : null} unit="before tax" long
      summary={ok ? `New pay ${money(out.newPay)}${hourly ? ' an hour' : ' a year'} – a rise of ${money(out.diff)} (${num(out.risePercent, 2)}%).` : 'Enter the old pay and the rise.'}>
      {ok && <div class="hint">Backdated pay is taxed in the pay period it’s paid in, so more tax may come off that payslip.</div>}
      {ok && <Steps rows={hourly
        ? [['Rise per hour', money(out.diff)], ['Normal hours', `${money(out.diff)} × ${num(n(s.hours) || 0, 2)}`], (n(s.ot) || 0) > 0 && ['Overtime', `${money(out.diff)} × ${num(n(s.ot), 2)} × ${num(n(s.mult) || 1.5, 2)}`], ['Total', money(out.arrears)]]
        : [['Rise a year', money(out.diff)], ['Rise a month', money(out.diff / 12)], ['Backdated', `${money(out.diff / 12)} × ${num(n(s.months) || 0, 2)} = ${money(out.arrears)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
