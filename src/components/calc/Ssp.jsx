import { ssp } from '../../lib/calc/sick.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function Ssp() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ awe: '500', qd: 5, days: '7', prior: '', normal: '', pct: '100' });
  const out = ssp({ awe: n(s.awe, { allowZero: false }), qualifyingDays: s.qd, sickDays: n(s.days) ?? 0, priorWeeksPaid: adv ? n(s.prior) || 0 : 0 });
  const ok = out.status === 'ok' && n(s.days) !== null;
  const normal = adv ? n(s.normal, { allowZero: false }) : null;
  const company = ok && normal ? Math.round((normal / s.qd) * ((n(s.pct) ?? 100) / 100) * (n(s.days) || 0) * 100) / 100 : null;
  const topUp = company !== null ? Math.max(0, Math.round((company - out.total) * 100) / 100) : null;
  const inputs = (
    <>
      <Field label="Average weekly earnings" sub="Before tax, usually over 8 weeks" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} width="90px" />
      <div class="hint" style={{ marginTop: '-18px' }}>Not sure? Use the <a href="/average-weekly-earnings-calculator">average weekly earnings calculator</a>.</div>
      <Seg label="Qualifying days a week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + ' days'])} value={s.qd} onChange={(v) => set({ qd: v })} />
      <div class="hint" style={{ marginTop: '-18px' }}>The days they normally work.</div>
      <Field label="Working days off sick" sub="Full days they’d normally have worked" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
      {adv && <Field label="SSP weeks already paid" sub="In linked spells (8 weeks or less apart)" value={s.prior} onInput={(v) => set({ prior: v })} placeholder="0" suffix="weeks" width="60px" />}
      {adv && (
        <Fields>
          <Field label="Normal weekly pay" sub="For company sick pay" prefix="£" value={s.normal} onInput={(v) => set({ normal: v })} placeholder="–" width="80px" />
          <Field label="Company sick pay" sub="% of normal pay" value={s.pct} onInput={(v) => set({ pct: v })} suffix="%" width="55px" />
        </Fields>
      )}
    </>
  );
  const result = (
    <Result label="Statutory sick pay" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? `${out.paidDays} qualifying day${out.paidDays === 1 ? '' : 's'} at ${money(out.daily)} a day (${money(out.weekly)} a week ÷ ${s.qd}).` : 'Enter average weekly earnings and days off sick.'}>
      {ok && out.rate.proposed && <div class="r-accent">Uses the proposed 2027/28 rate, due to be confirmed by Parliament.</div>}
      {ok && <div class="r-accent">{out.capByRate ? `80% of earnings is ${money(out.eighty)}, so the £${out.rate.weekly} weekly rate applies.` : `80% of earnings (${money(out.eighty)}) is lower than £${out.rate.weekly}, so they get 80%.`}</div>}
      {ok && out.unpaidDays > 0 && <div class="r-warn">{out.unpaidDays} day{out.unpaidDays === 1 ? '' : 's'} fall after the 28-week maximum and aren’t paid SSP.</div>}
      {ok && <Steps rows={[['Weekly SSP', money(out.weekly)], ['Daily rate', `${money(out.weekly)} ÷ ${s.qd} = ${money(out.daily)}`], ['Days paid', `${out.paidDays}`], ['Weeks of the 28 used', num(out.weeksPaid + (adv ? n(s.prior) || 0 : 0))], company !== null && ['Company sick pay for those days', money(company)], topUp !== null && ['Employer top-up on top of SSP', money(topUp)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
