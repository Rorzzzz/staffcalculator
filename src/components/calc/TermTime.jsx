import { termTime } from '../../lib/calc/leave2.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function TermTime() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ salary: '25000', ft: '37', hours: '30', weeks: '39', hol: '', yw: 52.143 });
  const out = termTime({ weeksWorked: n(s.weeks, { allowZero: false }), hoursPerWeek: n(s.hours, { allowZero: false }), ftHours: n(s.ft, { allowZero: false }), ftSalary: n(s.salary, { allowZero: false }), holidayWeeks: adv && s.hol !== '' ? n(s.hol) : null, yearWeeks: adv ? s.yw : 52.143 });
  const ok = out.status === 'ok';
  const sal = ok ? out.salary : null;
  const inputs = (
    <>
      <Field label="Full-time salary for the job" sub="Full-year, full-time rate" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <Fields>
        <Field label="Full-time hours" value={s.ft} onInput={(v) => set({ ft: v })} suffix="h/week" width="60px" />
        <Field label="Their hours" value={s.hours} onInput={(v) => set({ hours: v })} suffix="h/week" width="60px" />
      </Fields>
      <Field label="Weeks worked a year" sub="Term weeks plus any INSET or extra days" value={s.weeks} onInput={(v) => set({ weeks: v })} suffix="weeks" width="60px" />
      {adv && <Field label="Paid holiday weeks" sub="Leave blank to use the statutory minimum" value={s.hol} onInput={(v) => set({ hol: v })} placeholder={ok ? num(out.statWeeks, 2) : ''} suffix="weeks" width="70px" />}
      {adv && <Seg label="Weeks in a year" options={[['52.143', 52.143, '52.143 weeks (365 days)'], ['52', 52, '52 weeks']]} value={s.yw} onChange={(v) => set({ yw: v })} />}
    </>
  );
  const result = (
    <Result label="Term time only salary" example={!s._touched} value={sal ? money(sal.annual) : null} unit="a year" long
      summary={sal ? `${money(sal.monthly)} a month if paid in 12 equal instalments. Pay factor ${num(sal.factor * 100, 2)}%.` : 'Enter the salary, hours and weeks.'}>
      {ok && <div class="r-accent">Statutory holiday: {num(out.statWeeks, 2)} weeks ({num(out.statHours, 2)} hours) – 12.07% of hours worked.</div>}
      {ok && out.belowStat && <div class="r-warn">{num(n(s.hol), 2)} weeks is below the statutory minimum of {num(out.statWeeks, 2)} weeks.</div>}
      {sal && <Steps rows={[['Paid weeks', `${num(n(s.weeks), 2)} worked + ${num(out.holWeeks, 2)} holiday = ${num(out.paidWeeks, 2)}`], ['Weeks factor', `${num(out.paidWeeks, 2)} ÷ ${adv ? s.yw : 52.143} = ${num(sal.weeksFactor * 100, 2)}%`], ['Hours factor', `${num(n(s.hours), 2)} ÷ ${num(n(s.ft), 2)} = ${num(sal.hoursFactor * 100, 2)}%`], ['Salary', `${money(n(s.salary))} × ${num(sal.factor * 100, 2)}% = ${money(sal.annual)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
