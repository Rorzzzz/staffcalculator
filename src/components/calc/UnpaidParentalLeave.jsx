import { unpaidParental } from '../../lib/calc/leave2.js';
import { num, plural } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function UnpaidParentalLeave() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ dpw: 5, used: '', year: '', irregular: false, dpy: '', dob: '', start: '' });
  const out = unpaidParental({
    daysPerWeek: s.dpw, daysPerYear: adv && s.irregular ? n(s.dpy, { allowZero: false }) : null,
    usedWeeks: n(s.used) || 0, takenThisYear: n(s.year) || 0, childDob: adv ? s.dob || null : null, start: adv ? s.start || null : null,
  });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      {adv && <Seg label="Working pattern" options={[['Regular days', false], ['Irregular', true]]} value={s.irregular} onChange={(v) => set({ irregular: v })} />}
      {adv && s.irregular
        ? <Field label="Days worked in a year" sub="Total days in the last 12 months" value={s.dpy} onInput={(v) => set({ dpy: v })} suffix="days" width="70px" />
        : <Seg label="Days worked a week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + ' days'])} value={s.dpw} onChange={(v) => set({ dpw: v })} />}
      <Fields>
        <Field label="Weeks already used for this child" sub="With any employer (out of 18)" value={s.used} onInput={(v) => set({ used: v })} placeholder="0" suffix="weeks" width="60px" />
        <Field label="Weeks taken this year" sub="For this child, out of 4" value={s.year} onInput={(v) => set({ year: v })} placeholder="0" suffix="weeks" width="60px" />
      </Fields>
      {adv && (
        <Fields>
          <Field label="Child’s date of birth" sub="Leave ends at their 18th birthday" type="date" value={s.dob} onInput={(v) => set({ dob: v })} />
          <Field label="Leave would start" sub="For the 21-day notice date" type="date" value={s.start} onInput={(v) => set({ start: v })} />
        </Fields>
      )}
    </>
  );
  const result = (
    <Result label="Unpaid parental leave left" example={!s._touched} value={ok ? num(out.remaining, 0) : null} unit={ok ? plural(out.remaining, 'week') : ''} long
      summary={ok ? `${num(out.remaining, 0)} of 18 weeks left for this child – ${num(out.remainingDays, 1)} working days at ${num(out.weekDays, 2)} days a week.` : out.reason || 'Enter how many days a week they work.'}>
      {ok && <div class="r-accent">{out.expired ? 'The child is 18 or over, so no parental leave can be taken for them.' : `They can take up to ${num(out.canTakeNow, 0)} ${plural(out.canTakeNow, 'week')} (${num(out.canTakeNowDays, 1)} days) this year – the limit is 4 weeks a year per child.`}</div>}
      {ok && out.turns18 && !out.expired && <div class="hint">Leave for this child must be used before {formatDate(out.turns18)}.</div>}
      {ok && out.noticeBy && <div class="r-accent">Give notice by {formatDate(out.noticeBy)} (21 days before the start).</div>}
      {ok && <Steps rows={[['A week of leave', `${num(out.weekDays, 2)} working days`], ['18 weeks − weeks used', `18 − ${num(n(s.used) || 0, 0)} = ${num(out.remaining, 0)}`], ['This year', `lower of ${num(out.remaining, 0)} or 4 − ${num(n(s.year) || 0, 0)} = ${num(out.canTakeNow, 0)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
