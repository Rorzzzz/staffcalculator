import { studentLoan } from '../../lib/calc/tax.js';
import { rateOn } from '../../data/rates.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Check, Result, Steps } from './ui.jsx';

export default function StudentLoan() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ salary: '35000', plan: 'plan2', pgl: false, period: 'month', bonus: '' });
  const t = rateOn('tax');
  const sal = n(s.salary, { allowZero: false });
  const per = adv ? s.period : 'month';
  const k = per === 'week' ? 52 : 12;
  const out = sal ? studentLoan({ pay: sal / k, period: per, plan: s.plan || null, pgl: adv && s.pgl }) : null;
  const bonusOut = out && adv && n(s.bonus) > 0 ? studentLoan({ pay: sal / k + n(s.bonus), period: per, plan: s.plan || null, pgl: adv && s.pgl }) : null;
  const inputs = (
    <>
      <Field label="Salary a year" sub="Before tax" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <Seg label="Repayment plan" options={[['Plan 1', 'plan1'], ['Plan 2', 'plan2'], ['Plan 4', 'plan4', 'Plan 4 (Scotland)'], ['Plan 5', 'plan5'], ['None', '', 'Postgraduate loan only']]} value={s.plan} onChange={(v) => set({ plan: v })} small />
      {adv && <Check label="Also repaying a postgraduate loan" checked={s.pgl} onChange={(v) => set({ pgl: v })} />}
      {adv && <Seg label="Paid" options={[['Monthly', 'month'], ['Weekly', 'week']]} value={s.period} onChange={(v) => set({ period: v })} small />}
      {adv && <Field label="One-off bonus this pay period" prefix="£" value={s.bonus} onInput={(v) => set({ bonus: v })} placeholder="0" width="90px" />}
    </>
  );
  const year = out ? out.total * k : 0;
  const result = (
    <Result label={`Student loan repayment ${per === 'week' ? 'a week' : 'a month'}`} example={!s._touched} value={out ? money(out.total) : null} long
      summary={out ? `About ${money(year)} a year. ${s.plan ? `9% of pay over the ${s.plan.replace('plan', 'Plan ')} threshold of ${money(t.studentLoan[s.plan])}.` : ''}` : 'Enter a salary.'}>
      {out && out.total === 0 && <div class="r-accent">Pay is under the threshold, so nothing is repaid this period.</div>}
      {bonusOut && <div class="r-warn">In the month with the bonus: {money(bonusOut.total)} – repayments are worked out on each payslip, not the year.</div>}
      {out && <Steps rows={[s.plan && ['Threshold', `${money(t.studentLoan[s.plan])} a year = ${money(t.studentLoan[s.plan] / k)} ${per === 'week' ? 'a week' : 'a month'}`], s.plan && ['Loan repayment', money(out.loan)], adv && s.pgl && ['Postgraduate loan (6% over £21,000)', money(out.pgl)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
