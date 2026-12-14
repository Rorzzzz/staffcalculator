import { shiftPattern, SHIFT_PATTERNS } from '../../lib/calc/time.js';
import { weekday, addDays, formatDate } from '../../lib/calc/dates.js';
import { num } from '../../lib/calc/format.js';
import { useForm, n, Calc, Field, Fields, SelectField, Result, Steps } from './ui.jsx';

export default function ShiftPattern() {
  const [s, set] = useForm({ pattern: '4on4off', on: '4', off: '4', start: '2027-01-04', hours: '12' });
  const cycle = s.pattern === 'custom'
    ? [...Array(Math.min(n(s.on) || 0, 28)).fill(1), ...Array(Math.min(n(s.off) || 0, 28)).fill(0)]
    : SHIFT_PATTERNS[s.pattern].cycle;
  // Calendar from the Monday on/before the start date, 4 weeks.
  const from = s.start ? addDays(s.start, -((weekday(s.start) + 6) % 7)) : null;
  const out = shiftPattern({ cycle, start: s.start, shiftHours: n(s.hours, { allowZero: false }), from, days: 28 });
  const ok = out.status === 'ok';
  const msg = { cycle: 'Enter at least one day on.', start: 'Enter the first day of the pattern.', shiftHours: 'Enter the shift length in hours.' };
  const inputs = (
    <>
      <SelectField label="Shift pattern" value={s.pattern} onChange={(v) => set({ pattern: v })} options={[...Object.entries(SHIFT_PATTERNS).map(([k, p]) => [p.label, k]), ['Custom: days on, days off', 'custom']]} />
      {s.pattern === 'custom' && (
        <Fields>
          <Field label="Days on" value={s.on} onInput={(v) => set({ on: v })} mode="numeric" width="60px" />
          <Field label="Days off" value={s.off} onInput={(v) => set({ off: v })} mode="numeric" width="60px" />
        </Fields>
      )}
      <Fields>
        <Field label="First day on of the pattern" type="date" value={s.start} onInput={(v) => set({ start: v })} />
        <Field label="Shift length" sub="Paid hours per shift" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hrs" width="60px" />
      </Fields>
    </>
  );
  const result = (
    <Result label="Average hours a week" example={!s._touched} value={ok ? num(out.hoursPerWeek) : null} unit="hours"
      summary={ok ? `${num(out.shiftsPerWeek)} shifts a week on average (${out.onDays} on in every ${out.cycleDays} days).` : msg[out.missing]}>
      {ok && out.over48 && <div class="r-warn">Over the 48-hour average – they’d need to opt out.</div>}
      {ok && (
        <div class="cal" aria-label="Four-week calendar of shifts">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div class="dow" key={i} aria-hidden="true">{d}</div>)}
          {out.calendar.map((c) => <div key={c.date} class={'d' + (c.on ? ' on' : '')} title={formatDate(c.date, { weekday: true }) + (c.on ? ' – on' : ' – off')}>{Number(c.date.slice(8))}</div>)}
        </div>
      )}
      {ok && <Steps rows={[['Shifts a year', num(out.shiftsPerYear, 0)], ['Hours a year', num(out.hoursPerYear, 0)], ['Holiday (5.6 weeks)', `${num(out.holidayShifts)} shifts / ${num(out.holidayHours)} hrs`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
