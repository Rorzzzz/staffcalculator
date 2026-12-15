import { employerCost } from '../../lib/calc/payroll.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, SelectField, Check, Result, Steps } from './ui.jsx';

export default function EmployerNi() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ salary: '30000', er: '3', cat: 'A', basis: 'qualifying', ea: false, eaLeft: '10500', levy: false, ben: '' });
  const out = employerCost({ salary: n(s.salary, { allowZero: false }), category: adv ? s.cat : 'A', employerPensionPercent: n(s.er) ?? 3, basis: adv ? s.basis : 'qualifying',
    employmentAllowance: adv && s.ea ? n(s.eaLeft) || 0 : 0, levy: adv && s.levy, benefits: adv ? n(s.ben) || 0 : 0 });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Salary a year" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <Field label="Employer pension" sub="Minimum 3% of qualifying earnings" value={s.er} onInput={(v) => set({ er: v })} suffix="%" width="50px" />
      {adv && (
        <>
          <SelectField label="Employee" value={s.cat} onChange={(v) => set({ cat: v })} options={[['Standard', 'A'], ['Under 21', 'M'], ['Apprentice under 25', 'H'], ['Armed forces veteran (first year)', 'V']]} />
          <SelectField label="Pension worked out on" value={s.basis} onChange={(v) => set({ basis: v })} options={[['Qualifying earnings', 'qualifying'], ['All pay', 'total']]} />
          <Field label="Taxable benefits" sub="Class 1A NI at 15%" prefix="£" value={s.ben} onInput={(v) => set({ ben: v })} placeholder="0" width="90px" />
          <Check label="Claim Employment Allowance against this employee" checked={s.ea} onChange={(v) => set({ ea: v })} />
          {s.ea && <Field label="Allowance left to use" sub="Up to £10,500 a year per employer" prefix="£" value={s.eaLeft} onInput={(v) => set({ eaLeft: v })} width="90px" />}
          <Check label="Pay bill over £3 million (Apprenticeship Levy)" checked={s.levy} onChange={(v) => set({ levy: v })} />
        </>
      )}
    </>
  );
  const result = (
    <Result label="Employer National Insurance" example={!s._touched} value={ok ? money(out.ni) : null} unit="a year" long
      summary={ok ? `Total cost of employing them: ${money(out.total)} a year (${money(out.monthly)} a month) – ${num(out.onCostPct, 1)}% on top of salary.` : 'Enter a salary.'}>
      {ok && out.ni === 0 && adv && s.cat !== 'A' && <div class="r-accent">No employer NI up to £50,270 for this employee.</div>}
      {ok && <Steps rows={[['Salary', money(out.salary)], ['Employer NI', `15% × (${money(out.salary)} − £5,000) = ${money(out.ni)}`], out.niBenefits > 0 && ['Class 1A on benefits', money(out.niBenefits)], out.ea > 0 && ['Employment Allowance', '−' + money(out.ea)], ['Employer pension', `${num(n(s.er) ?? 3, 1)}% × ${money(out.pensionBase)} = ${money(out.pension)}`], out.levy > 0 && ['Apprenticeship Levy share', money(out.levy)], ['Total cost', money(out.total)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
