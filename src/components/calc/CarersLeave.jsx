import { carersLeave } from '../../lib/calc/leave2.js';
import { num, hm, plural } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function CarersLeave() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ dpw: 5, hpw: '', used: '', irregular: false, h12: '', weeks: '', req: '', start: '' });
  const irr = adv && s.irregular;
  const out = carersLeave({
    irregular: irr, daysPerWeek: s.dpw, hoursPerWeek: n(s.hpw, { allowZero: false }), hours12m: n(s.h12, { allowZero: false }), weeksEmployed: n(s.weeks, { allowZero: false }),
    usedDays: irr ? 0 : n(s.used) || 0, usedHours: irr ? n(s.used) || 0 : 0, requestDays: adv ? n(s.req, { allowZero: false }) : null, start: adv ? s.start || null : null,
  });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      {adv && <Seg label="Working pattern" options={[['Regular', false], ['Irregular hours', true]]} value={s.irregular} onChange={(v) => set({ irregular: v })} />}
      {irr ? (
        <Fields>
          <Field label="Hours worked in the last 12 months" value={s.h12} onInput={(v) => set({ h12: v })} suffix="hours" width="80px" />
          <Field label="Weeks employed" sub="Only if under a year" value={s.weeks} onInput={(v) => set({ weeks: v })} placeholder="52" suffix="weeks" width="60px" />
        </Fields>
      ) : (
        <>
          <Seg label="Days worked a week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + ' days'])} value={s.dpw} onChange={(v) => set({ dpw: v })} />
          <Field label="Hours worked a week" sub="Optional – to show it in hours" value={s.hpw} onInput={(v) => set({ hpw: v })} suffix="hours" width="60px" />
        </>
      )}
      <Field label={irr ? 'Hours already taken' : 'Days already taken'} sub="In the last 12 months" value={s.used} onInput={(v) => set({ used: v })} placeholder="0" suffix={irr ? 'hours' : 'days'} width="60px" />
      {adv && (
        <Fields>
          <Field label="Leave requested" sub="For the notice period" value={s.req} onInput={(v) => set({ req: v })} suffix="days" width="60px" />
          <Field label="Leave starts" type="date" value={s.start} onInput={(v) => set({ start: v })} />
        </Fields>
      )}
    </>
  );
  const value = !ok ? null : irr ? hm(out.leftHours) : num(out.leftDays, 2);
  const result = (
    <Result label="Carer’s leave left" example={!s._touched} value={value} unit={ok && !irr ? plural(out.leftDays, 'day') : ''} long
      summary={ok ? (irr ? `A week’s leave is ${hm(out.hours)}: ${num(n(s.h12), 0)} hours ÷ ${num(Math.min(52, n(s.weeks, { allowZero: false }) || 52), 0)} weeks.` : `A week’s carer’s leave is ${num(out.days, 0)} ${plural(out.days, 'day')}${out.hours ? ` (${hm(out.hours)})` : ''} every 12 months. It’s unpaid unless the contract says otherwise.`) : 'Enter how much they work.'}>
      {ok && out.noticeDays && <div class="r-accent">Notice needed: {out.noticeDays} days{out.requestBy ? ` – ask by ${formatDate(out.requestBy)}` : ''}.</div>}
      {ok && <div class="hint">Can be taken in half days, whole days or up to a week at once.</div>}
      {ok && <Steps rows={[irr ? ['A week of leave', hm(out.hours)] : ['A week of leave', `${num(out.days, 0)} days`], ['Left', irr ? `${hm(out.hours)} − ${num(n(s.used) || 0, 2)}h = ${hm(out.leftHours)}` : `${num(out.days, 0)} − ${num(n(s.used) || 0, 2)} = ${num(out.leftDays, 2)}`], out.noticeDays && ['Notice', (n(s.req) || 0) <= 1 ? 'Half a day or 1 day: 3 days' : `2 × ${num(n(s.req), 2)} days, rounded up = ${out.noticeDays} days`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
