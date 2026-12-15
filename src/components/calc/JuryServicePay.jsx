import { juryPay } from '../../lib/calc/leave2.js';
import { money, num, plural } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function JuryServicePay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ days: '10', long: true, lost: '120', employer: '', hoursList: '' });
  // Advanced: hours at court for each day, separated by commas or spaces (e.g. "7 7 3.5 7").
  const list = adv && s.hoursList.trim() ? s.hoursList.split(/[\s,;]+/).map((x) => parseFloat(x)).filter((x) => x > 0).map((hours) => ({ hours })) : null;
  const out = juryPay({ days: n(s.days, { allowZero: false }), hoursAtCourt: s.long ? 7 : 4, lostPerDay: n(s.lost), employerPays: adv ? n(s.employer) || 0 : 0, daysList: list });
  const ok = out.status === 'ok';
  const r = ok ? out.rate : null;
  const inputs = (
    <>
      <Field label="Days on jury service" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
      <Seg label="Time at court each day" options={[['More than 4 hours', true], ['4 hours or less', false]]} value={s.long} onChange={(v) => set({ long: v })} />
      <Field label="Earnings lost each day" sub="What they’d have earned that day" prefix="£" value={s.lost} onInput={(v) => set({ lost: v })} width="80px" />
      {adv && (
        <Fields>
          <Field label="Employer still pays a day" sub="Reduces the loss you can claim" prefix="£" value={s.employer} onInput={(v) => set({ employer: v })} placeholder="0" width="80px" />
          <Field label="Hours at court, each day" sub="Optional, e.g. 7 7 3.5 7" mode="text" value={s.hoursList} onInput={(v) => set({ hoursList: v })} width="150px" />
        </Fields>
      )}
    </>
  );
  const result = (
    <Result label="Loss of earnings you can claim" example={!s._touched} value={ok ? money(out.claim) : null} long
      summary={ok ? `Over ${out.days} ${plural(out.days, 'day')}, plus up to ${money(out.food)} for food and drink. England and Wales rates.` : 'Enter the days and earnings lost.'}>
      {ok && out.shortfall > 0 && <div class="r-warn">{money(out.shortfall)} of lost earnings is over the daily limits and can’t be claimed.</div>}
      {ok && out.shortfall <= 0 && <div class="r-accent">All lost earnings are within the daily limits.</div>}
      {ok && out.days > 10 && <div class="hint">From day 11 the daily limit doubles to {money(r.after10Long)} (over 4 hours).</div>}
      {ok && <Steps rows={[['Days 1–10 limit', `${money(r.first10Long)} a day (over 4h) or ${money(r.first10Short)} (4h or less)`], out.days > 10 && ['Day 11 onwards', `${money(r.after10Long)} or ${money(r.after10Short)}`], ['Loss claimed', `lower of the loss or the limit, each day = ${money(out.claim)}`], ['Food and drink', `${money(r.foodUpTo10h)} a day up to 10 hours, ${money(r.foodOver10h)} over 10 hours`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
