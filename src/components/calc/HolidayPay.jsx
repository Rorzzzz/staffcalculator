import { holidayPay } from '../../lib/calc/holiday.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

/** Add regular extras (overtime, commission) to a week's pay. They're due for the 4 weeks of EU-derived leave (20 days for a 5-day week). */
function withExtra(o, extra, days) {
  const weekPay = Math.round((o.weekPay + extra) * 100) / 100;
  const dayPay = Math.round((weekPay / days) * 100) / 100;
  const total = o.total !== null ? Math.round(dayPay * (o.total / o.dayPay) * 100) / 100 : null;
  return { ...o, weekPay, dayPay, total, annualHolidayPay: Math.round((o.annualHolidayPay + (extra / days) * Math.min(o.annualDays, 4 * days)) * 100) / 100 };
}

export default function HolidayPay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ method: 'salary', salary: '26000', weekly: '', rate: '', hours: '', total: '', weeks: '52', days: 5, taken: '3', extra: '' });
  const method = !adv && s.method === 'average' ? 'salary' : s.method;
  const extra = adv && method !== 'average' ? n(s.extra) || 0 : 0;
  const base = holidayPay({
    method, annualSalary: n(s.salary, { allowZero: false }), weeklyPay: n(s.weekly, { allowZero: false }),
    hourlyRate: n(s.rate, { allowZero: false }), hoursPerWeek: n(s.hours, { allowZero: false }),
    totalPay: n(s.total, { allowZero: false }), paidWeeks: n(s.weeks, { allowZero: false }), daysPerWeek: s.days, daysTaken: n(s.taken, { allowZero: false }),
  });
  const out = base.status === 'ok' && extra > 0 ? withExtra(base, extra, s.days) : base;
  const ok = out.status === 'ok';
  const msg = { annualSalary: 'Enter the annual salary.', weeklyPay: 'Enter their weekly pay.', hourlyRate: 'Enter the hourly rate.', hoursPerWeek: 'Enter their weekly hours.', totalPay: 'Enter total pay for the paid weeks.', paidWeeks: 'Enter the number of paid weeks (up to 52).' };
  const how = { salary: 'Annual salary ÷ 52', weekly: 'Their fixed weekly pay', hourly: 'Hourly rate × weekly hours', average: 'Total pay ÷ paid weeks' }[method];
  const inputs = (
    <>
      <Seg label="How are they paid?" options={[['Salary', 'salary'], ['Weekly', 'weekly'], ['Hourly', 'hourly'], ...(adv ? [['Varies', 'average']] : [])]} value={method} onChange={(v) => set({ method: v })} />
      <Fields>
        {method === 'salary' && <Field label="Annual salary" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />}
        {method === 'weekly' && <Field label="Weekly pay" prefix="£" value={s.weekly} onInput={(v) => set({ weekly: v })} placeholder="e.g. 450" width="100px" />}
        {method === 'hourly' && <><Field label="Hourly rate" prefix="£" value={s.rate} onInput={(v) => set({ rate: v })} placeholder="e.g. 13.50" width="90px" /><Field label="Fixed hours per week" value={s.hours} onInput={(v) => set({ hours: v })} placeholder="e.g. 30" suffix="hrs" width="70px" /></>}
        {method === 'average' && <><Field label="Total pay in the paid weeks" sub="Include regular overtime and commission" prefix="£" value={s.total} onInput={(v) => set({ total: v })} placeholder="e.g. 20800" width="100px" /><Field label="Number of paid weeks" sub="Up to 52, ignoring unpaid weeks" value={s.weeks} onInput={(v) => set({ weeks: v })} suffix="weeks" width="60px" /></>}
      </Fields>
      {adv && method !== 'average' && <Field label="Regular overtime, commission or bonus" sub="Average a week – counts for the first 4 weeks’ leave" prefix="£" value={s.extra} onInput={(v) => set({ extra: v })} placeholder="0" width="80px" />}
      <Seg label="Days worked per week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + ' days'])} value={s.days} onChange={(v) => set({ days: v })} />
      <Field label="Days of holiday taken" value={s.taken} onInput={(v) => set({ taken: v })} placeholder="e.g. 5" suffix="days" width="60px" />
    </>
  );
  const big = ok ? (out.total !== null ? money(out.total) : money(out.dayPay)) : null;
  const result = (
    <Result label={ok && out.total !== null ? `Holiday pay for ${num(n(s.taken))} days` : 'A day’s holiday pay'} example={!s._touched} value={big} long
      summary={ok ? `A week’s pay of ${money(out.weekPay)} over ${s.days} working day${s.days > 1 ? 's' : ''} = ${money(out.dayPay)} a day.` : msg[out.missing]}>
      {ok && <div class="r-accent">A full year’s statutory leave ({num(out.annualDays)} days) is worth {money(out.annualHolidayPay)}.</div>}
      {ok && <Steps rows={[['A week’s pay', `${money(out.weekPay)} (${how}${extra > 0 ? ` + ${money(extra)} regular extras` : ''})`], ['A day’s holiday pay', money(out.dayPay)], out.total !== null && ['Days taken', num(n(s.taken))]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
