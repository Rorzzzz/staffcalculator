import { dayRate } from '../../lib/calc/pay.js';
import { money } from '../../lib/calc/format.js';
import { useForm, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function DayRate() {
  const [s, set] = useForm({ mode: 'toSalary', rate: '400', salary: '60000', days: '5', weeks: '46', wdays: '' });
  const out = dayRate({ mode: s.mode, rate: n(s.rate, { allowZero: false }), salary: n(s.salary, { allowZero: false }), daysPerWeek: n(s.days, { allowZero: false }) || 5, weeksPerYear: n(s.weeks, { allowZero: false }) || 46, workingDaysPerYear: n(s.wdays, { allowZero: false }) });
  const ok = out.status === 'ok';
  const toSal = s.mode === 'toSalary';
  const inputs = (
    <>
      <Seg label="Convert" options={[['Day rate → salary', 'toSalary'], ['Salary → day rate', 'toDay']]} value={s.mode} onChange={(v) => set({ mode: v })} />
      {toSal ? (
        <>
          <Field label="Day rate" prefix="£" value={s.rate} onInput={(v) => set({ rate: v })} width="90px" />
          <Fields>
            <Field label="Days worked per week" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
            <Field label="Weeks worked per year" sub="46 allows ~6 weeks off" value={s.weeks} onInput={(v) => set({ weeks: v })} suffix="weeks" width="60px" />
          </Fields>
        </>
      ) : (
        <>
          <Field label="Annual salary" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
          <Fields>
            <Field label="Days worked per week" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
            <Field label="Working days a year" sub="Optional – default 52 × days per week" value={s.wdays} onInput={(v) => set({ wdays: v })} placeholder="260" suffix="days" width="60px" />
          </Fields>
        </>
      )}
    </>
  );
  const result = toSal ? (
    <Result label="Annual equivalent" example={!s._touched} value={ok ? money(out.year, { auto: true }) : null} long
      summary={ok ? `${money(n(s.rate), { auto: true })} × ${out.days} days a year, before tax.` : 'Enter a day rate.'}>
      {ok && <Steps rows={[['Per month', money(out.month)], ['Per working week', money(out.week)], ['Days a year', String(out.days)]]} />}
    </Result>
  ) : (
    <Result label="Day rate" example={!s._touched} value={ok ? money(out.day) : null} unit="a day"
      summary={ok ? `${money(n(s.salary), { auto: true })} ÷ ${out.days} working days.` : 'Enter a salary.'}>
      {ok && <div class="r-accent">A contractor needs more than this to match a job with paid holiday, sick pay and pension.</div>}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
