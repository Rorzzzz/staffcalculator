import { paternity } from '../../lib/calc/family.js';
import { money } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';
import { ReclaimSeg, reclaimRows } from './MaternityPay.jsx';

const f = (d) => formatDate(d, { weekday: true, short: true });

export default function Paternity() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ awe: '400', weeks: 2, days: 5, due: '', size: 'std' });
  const out = paternity({ awe: n(s.awe, { allowZero: false }), weeks: s.weeks, daysPerWeek: s.days, due: adv ? s.due || null : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Average weekly earnings" sub="Before tax" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} width="90px" />
      <Seg label="Weeks of paternity leave" options={[['1 week', 1], ['2 weeks', 2]]} value={s.weeks} onChange={(v) => set({ weeks: v })} />
      <Seg label="Days worked per week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + ' days'])} value={s.days} onChange={(v) => set({ days: v })} />
      {adv && <ReclaimSeg value={s.size} onChange={(v) => set({ size: v })} />}
      {adv && <Fields><Field label="Baby’s due date" sub="Optional – for key dates" type="date" value={s.due} onInput={(v) => set({ due: v })} /></Fields>}
    </>
  );
  const result = (
    <Result label="Statutory Paternity Pay" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? `${s.weeks} week${s.weeks > 1 ? 's' : ''} at ${money(out.weekly)} a week, before tax. ${out.leaveDays} working days off.` : 'Enter average weekly earnings.'}>
      {ok && out.proposed && <div class="r-accent">Uses the proposed 2027/28 rate, due to be confirmed by Parliament.</div>}
      {ok && !out.eligible && <div class="r-warn">Earnings are below £{out.lel} a week, so no Statutory Paternity Pay – but paternity leave still applies.</div>}
      {ok && <div class="r-accent">{out.lowerIsNinety ? '90% of earnings is below £194.32, so they get 90%.' : 'They get the standard rate of £194.32 a week.'}</div>}
      {ok && adv && out.eligible && <Steps title="Reclaiming from HMRC" rows={reclaimRows(out.total, s.size)} />}
      {ok && out.qwStart && <Steps title="Key dates" rows={[['Qualifying week', `${f(out.qwStart)} – ${f(out.qwEnd)}`], ['Tell the employer by', f(out.noticeBy)], ['Leave must end by (if born on the due date)', f(out.latestEnd)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
