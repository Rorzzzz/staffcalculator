import { unpaidAbsence, ABSENCE_TYPES } from '../../lib/calc/sponsor.js';
import { formatDate } from '../../lib/calc/dates.js';
import { num, plural } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, SelectField, Weekdays, Check, Seg, Result, Steps } from './ui.jsx';
import { REGIONS } from './BankHoliday.jsx';

const TYPES = Object.entries(ABSENCE_TYPES).map(([v, t]) => [t.label + (t.counts ? '' : ' (doesn’t count)'), v]);
const SLOTS = [1, 2, 3, 4];

export default function SponsorAbsence() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({
    perWeek: '5', taken: '12', add: '10', year: '2026', days: [1, 2, 3, 4, 5], skip: true, region: 'england-and-wales',
    s1: '2026-08-03', e1: '2026-08-14', t1: 'unpaid', s2: '2026-11-02', e2: '2026-11-06', t2: 'sick', s3: '2026-12-21', e3: '2026-12-31', t3: 'reduced', s4: '', e4: '', t4: 'unpaid',
  });
  const out = adv
    ? unpaidAbsence({ year: n(s.year), workDays: s.days, skipBankHolidays: s.skip, region: s.region, periods: SLOTS.map((i) => ({ start: s['s' + i], end: s['e' + i], type: s['t' + i] })) })
    : unpaidAbsence({ daysPerWeek: n(s.perWeek, { allowZero: false }), daysTaken: (n(s.taken) || 0) + (n(s.add) || 0) });
  const ok = out.status === 'ok';
  const msg = { daysPerWeek: adv ? 'Choose the days they normally work.' : 'Enter the days a week they normally work.', daysTaken: 'Enter the days taken.', periods: 'Enter at least one absence with a start and end date.', year: 'Enter the calendar year.' };
  const inputs = adv ? (
    <>
      <Field label="Calendar year" sub="The limit runs 1 January to 31 December" value={s.year} onInput={(v) => set({ year: v })} mode="numeric" width="70px" />
      <Weekdays label="Days they normally work" value={s.days} onChange={(v) => set({ days: v })} />
      {SLOTS.map((i) => (
        <div key={i}>
          <Fields>
            <Field label={`Absence ${i}: first day`} type="date" value={s['s' + i]} onInput={(v) => set({ ['s' + i]: v })} />
            <Field label="Last day" type="date" value={s['e' + i]} onInput={(v) => set({ ['e' + i]: v })} />
          </Fields>
          <SelectField label="Type" value={s['t' + i]} onChange={(v) => set({ ['t' + i]: v })} options={TYPES} />
        </div>
      ))}
      <Check label="They don’t normally work bank holidays" checked={s.skip} onChange={(v) => set({ skip: v })} />
      {s.skip && <Seg label="Bank holidays for" options={REGIONS} value={s.region} onChange={(v) => set({ region: v })} small />}
    </>
  ) : (
    <>
      <Field label="Days a week they normally work" value={s.perWeek} onInput={(v) => set({ perWeek: v })} suffix="days" width="60px" />
      <Fields>
        <Field label="Unpaid or reduced-pay days so far" sub="This calendar year. Leave out sick and family leave" value={s.taken} onInput={(v) => set({ taken: v })} suffix="days" width="60px" />
        <Field label="Days they’re asking for" value={s.add} onInput={(v) => set({ add: v })} placeholder="0" suffix="days" width="60px" />
      </Fields>
    </>
  );
  const status = !ok ? '' : out.over ? 'Over the 4-week limit' : out.left === 0 ? 'At the limit' : `${num(out.left, 2)} ${plural(out.left, 'day')} left`;
  const result = (
    <Result label="Unpaid or reduced-pay days" example={!s._touched} value={ok ? `${num(out.counted, 2)} of ${num(out.limit, 2)}` : null} long
      summary={ok ? `${status}. The limit is 4 weeks of their normal working pattern: ${num(out.perWeek, 2)} ${plural(out.perWeek, 'day')} a week × 4 = ${num(out.limit, 2)} days in the calendar year.` : msg[out.missing]}>
      {ok && out.over && <div class="r-warn">Over 4 weeks: you must either stop sponsoring them, or report the absence (reasons, length and any pay change) through the SMS if a permitted reason applies or you have compelling reasons to keep sponsoring them.{out.reportBy ? ` The limit was passed on ${formatDate(out.overDate)}, so report by ${formatDate(out.reportBy, { weekday: true })}.` : ''}</div>}
      {ok && !out.over && out.left <= out.perWeek && out.left > 0 && <div class="r-accent">Close to the limit. Another {num(out.left, 2)} {plural(out.left, 'day')} would reach it.</div>}
      {ok && out.excluded > 0 && <div class="hint">{num(out.excluded, 0)} {plural(out.excluded, 'day')} of sick or other permitted leave aren’t counted. Report permitted absence through the SMS too if, with it, they’re away on reduced or no pay for more than 4 weeks.</div>}
      {ok && adv && <Steps rows={[...out.rows.map((r, i) => [`${ABSENCE_TYPES[r.type].label}, ${formatDate(r.start, { short: true })} – ${formatDate(r.end, { short: true })}`, `${r.days} ${plural(r.days, 'day')}${r.counts ? '' : ' (not counted)'}`]), ['Counted towards the limit', `${num(out.counted, 0)} days`], ['Limit', `${num(out.limit, 2)} days`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
