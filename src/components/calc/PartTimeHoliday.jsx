import { partTimeHoliday } from '../../lib/calc/holiday.js';
import { num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps, Bars } from './ui.jsx';

export default function PartTimeHoliday() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ ftDays: 5, ftEnt: '33', ptDays: '3', ptHours: '' });
  const out = partTimeHoliday({ ftDays: s.ftDays, ftEntitlement: n(s.ftEnt, { allowZero: false }), ptDays: n(s.ptDays, { allowZero: false }), ptHours: adv ? n(s.ptHours, { allowZero: false }) : null });
  const ok = out.status === 'ok';
  const msg = { ftEntitlement: 'Enter the full-time holiday allowance.', ptDays: 'Enter the days the part-timer works (up to 7).' };
  const inputs = (
    <>
      <Seg label="Full-timers work" options={[4, 5, 6].map((x) => [x + ' days', x])} value={s.ftDays} onChange={(v) => set({ ftDays: v })} />
      <Field label="Full-time holiday allowance" sub="Include bank holidays if full-timers get them" value={s.ftEnt} onInput={(v) => set({ ftEnt: v })} suffix="days" width="60px" />
      <Fields>
        <Field label="Part-timer’s days per week" sub="Part days allowed, e.g. 2.5" value={s.ptDays} onInput={(v) => set({ ptDays: v })} suffix="days" width="60px" />
        {adv && <Field label="Part-timer’s hours per week" sub="Optional – to show hours" value={s.ptHours} onInput={(v) => set({ ptHours: v })} placeholder="–" suffix="hrs" width="60px" />}
      </Fields>
    </>
  );
  const result = (
    <Result label="Part-time holiday a year" example={!s._touched} value={ok ? num(out.days) : null} unit="days"
      summary={ok ? `${num(n(s.ptDays))} of ${s.ftDays} days, pro rata of ${num(n(s.ftEnt))} days.` : msg[out.missing]}>
      {ok && out.hours !== null && <div class="r-accent">That’s {num(out.hours)} hours a year.</div>}
      {ok && out.topUpToStatutory && <div class="r-warn">The pro rata share ({num(out.proRata)} days) is below the legal minimum, so we’ve used 5.6 weeks: {num(out.statutory)} days.</div>}
      {ok && <Bars rows={[{ label: 'Part-time', value: out.days, text: num(out.days) }, { label: 'Full-time', value: n(s.ftEnt), text: num(n(s.ftEnt)) }]} />}
      {ok && <Steps rows={[['Pro rata share', `${num(out.proRata)} days`], ['Legal minimum (5.6 weeks)', `${num(out.statutory)} days`], ['Weeks of their working week', `${num(out.weeks)} weeks`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
