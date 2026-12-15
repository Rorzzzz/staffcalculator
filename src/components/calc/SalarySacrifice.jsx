import { salarySacrifice } from '../../lib/calc/payroll.js';
import { rateOn } from '../../data/rates.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, SelectField, Result, Steps } from './ui.jsx';
import { RegionSeg, LOAN_OPTS } from './taxbits.jsx';

export default function SalarySacrifice() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ salary: '40000', how: 'percent', pct: '5', amt: '', region: 'ruk', plan: '', hours: '' });
  const nmw = rateOn('nmw').bands['21+'];
  const out = salarySacrifice({ salary: n(s.salary, { allowZero: false }), percent: s.how === 'percent' ? n(s.pct, { allowZero: false }) : null, amount: s.how === 'amount' ? n(s.amt, { allowZero: false }) : null,
    region: s.region, plan: adv ? s.plan || null : null, nmwCheck: adv && n(s.hours) > 0 ? { hours: n(s.hours), rate: nmw } : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Salary a year" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <Seg label="Sacrifice" options={[['A percentage', 'percent'], ['An amount a year', 'amount']]} value={s.how} onChange={(v) => set({ how: v })} />
      {s.how === 'percent' ? <Field label="Salary sacrificed" value={s.pct} onInput={(v) => set({ pct: v })} suffix="%" width="50px" /> : <Field label="Amount sacrificed a year" prefix="£" value={s.amt} onInput={(v) => set({ amt: v })} width="90px" />}
      <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />
      {adv && <SelectField label="Student loan" value={s.plan} onChange={(v) => set({ plan: v })} options={LOAN_OPTS} />}
      {adv && <Field label="Hours a week" sub="Checks the new pay against the minimum wage" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="50px" />}
    </>
  );
  const result = (
    <Result label="Cost to your take-home pay" example={!s._touched} value={ok ? money(out.costToYou) : null} unit="a year" long
      summary={ok ? `${money(out.sacrifice)} goes into the scheme but take-home only falls by ${money(out.costToYou)} – you save ${money(out.taxSaved)} tax and ${money(out.niSaved)} NI.` : 'Enter salary and the amount sacrificed.'}>
      {ok && <div class="r-accent">Compared with a normal pension contribution of the same amount, that’s {money(out.extraVsNormal)} a year better off. The employer saves {money(out.employerNiSaved)} in NI.</div>}
      {ok && out.belowNmw && <div class="r-warn">The reduced pay would be below the minimum wage – salary sacrifice can’t take pay below it.</div>}
      {ok && <Steps rows={[['New salary', money(out.newSalary)], ['Tax saved', money(out.taxSaved)], ['NI saved', money(out.niSaved)], out.loanSaved > 0 && ['Student loan saved', money(out.loanSaved)], ['Take-home before', money(out.netBefore)], ['Take-home after', money(out.netAfter)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
