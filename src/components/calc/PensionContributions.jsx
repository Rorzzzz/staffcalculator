import { pensionContributions } from '../../lib/calc/payroll.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, SelectField, Result, Steps } from './ui.jsx';
import { RegionSeg } from './taxbits.jsx';

export default function PensionContributions() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ salary: '30000', emp: '5', er: '3', basis: 'qualifying', method: 'net', region: 'ruk' });
  const out = pensionContributions({ salary: n(s.salary, { allowZero: false }), employeePercent: n(s.emp) ?? 0, employerPercent: n(s.er) ?? 0, basis: adv ? s.basis : 'qualifying', method: adv ? s.method : 'net', region: s.region });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Salary a year" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <Fields>
        <Field label="You pay" value={s.emp} onInput={(v) => set({ emp: v })} suffix="%" width="50px" />
        <Field label="Employer pays" value={s.er} onInput={(v) => set({ er: v })} suffix="%" width="50px" />
      </Fields>
      {adv && (
        <>
          <SelectField label="Worked out on" value={s.basis} onChange={(v) => set({ basis: v })} options={[['Qualifying earnings (£6,240–£50,270)', 'qualifying'], ['All pay', 'total']]} />
          <SelectField label="How tax relief is given" value={s.method} onChange={(v) => set({ method: v })} options={[['Net pay arrangement', 'net'], ['Relief at source', 'ras'], ['Salary sacrifice', 'sacrifice']]} />
          <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />
        </>
      )}
    </>
  );
  const result = (
    <Result label="Going into your pension each month" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? `You ${money(out.employee)} + employer ${money(out.employer)}. It costs your take-home ${money(out.costToYou)} after tax relief.` : 'Enter a salary.'}>
      {ok && out.minOk === false && <div class="r-warn">Below the auto-enrolment minimum: employer 3% and 8% in total on qualifying earnings.</div>}
      {ok && !out.autoEnrol && <div class="hint">Under £10,000 a year, so not automatically enrolled – they can still ask to join.</div>}
      {ok && <Steps rows={[['Pensionable pay a month', money(out.base)], ['You pay', money(out.employee)], ['Tax relief and NI saved', money(out.relief)], ['Employer pays', money(out.employer)], ['A year in total', money(out.year.total)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
