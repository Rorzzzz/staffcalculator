import { taxWeek } from '../../lib/calc/payroll.js';
import { todayISO } from '../../data/rates.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, Calc, Field, Result, Steps } from './ui.jsx';

export default function TaxWeek() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ date: todayISO() });
  const out = taxWeek(s.date);
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Date" sub="A payday or any date" type="date" value={s.date} onInput={(v) => set({ date: v })} />
    </>
  );
  const result = (
    <Result label="Tax week" example={!s._touched} value={ok ? String(out.week) : null} long
      summary={ok ? `Tax month ${out.month} of the ${out.taxYear} tax year (${formatDate(out.yearStart)} to ${formatDate(out.yearEnd)}).` : 'Pick a date.'}>
      {ok && out.week53 && <div class="r-warn">Week 53 – only 5 April (or 4–5 April in a leap year). Weekly-paid staff paid on this day get week 53 treatment.</div>}
      {ok && <Steps rows={[['Tax week', `${out.week}: ${formatDate(out.weekStart)} – ${formatDate(out.weekEnd)}`], ['Tax month', `${out.month} (runs 6th to 5th)`], adv && ['2-weekly pay period', String(Math.ceil(out.week / 2))], adv && ['4-weekly pay period', String(Math.ceil(out.week / 4))], adv && ['Weeks left in the tax year', String(Math.max(0, 52 - out.week))]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
