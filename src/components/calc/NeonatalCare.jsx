import { neonatal } from '../../lib/calc/leave2.js';
import { money, num, plural } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function NeonatalCare() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ days: '30', awe: '500', service: true, birth: '', used: '' });
  const out = neonatal({ daysInCare: n(s.days), awe: n(s.awe, { allowZero: false }), serviceOk: s.service, birth: adv ? s.birth || null : null, usedWeeks: adv ? n(s.used) || 0 : 0 });
  const ok = out.status === 'ok';
  const p = ok ? out.pay : null;
  const inputs = (
    <>
      <Field label="Full days in neonatal care" sub="Continuous days, care starting within 28 days of birth" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
      <Field label="Average weekly earnings" sub="Before tax – for the pay" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} width="90px" />
      <Seg label="Worked for the employer 26 weeks or more?" options={[['Yes', true], ['No', false]]} value={s.service} onChange={(v) => set({ service: v })} />
      <div class="hint" style={{ marginTop: '-18px' }}>By the end of the week before the birth. Leave doesn’t need this – only pay.</div>
      {adv && (
        <Fields>
          <Field label="Date of birth" sub="Leave must end within 68 weeks" type="date" value={s.birth} onInput={(v) => set({ birth: v })} />
          <Field label="Weeks already taken" value={s.used} onInput={(v) => set({ used: v })} placeholder="0" suffix="weeks" width="60px" />
        </Fields>
      )}
    </>
  );
  const result = (
    <Result label="Neonatal care leave" example={!s._touched} value={ok ? num(out.weeks, 0) : null} unit={ok ? plural(out.weeks, 'week') : ''} long
      summary={ok ? (out.qualifiesLeave ? `${num(n(s.days), 0)} days in care gives ${num(out.earned, 0)} ${plural(out.earned, 'week')} of leave (1 week per 7 full days, up to 12).` : 'Neonatal care leave needs at least 7 full, continuous days in care.') : 'Enter the days in neonatal care.'}>
      {p && p.qualifies && <div class="r-accent">Neonatal care pay: {money(p.weekly)} a week × {num(out.weeks, 0)} = {money(p.total)}{p.capped ? ` (the £${p.rate.standard} rate is lower than 90% of earnings)` : ' (90% of earnings)'}.</div>}
      {p && !p.qualifies && <div class="r-warn">{p.reason === 'service' ? 'No statutory neonatal care pay: they need 26 weeks’ service. They still get the leave.' : `No statutory neonatal care pay: earnings are below £${p.rate.lel} a week. They still get the leave.`}</div>}
      {p && p.rate.proposed && <div class="hint">Uses the proposed 2027/28 rate.</div>}
      {ok && out.toNextWeek > 0 && out.toNextWeek < 7 && <div class="hint">{out.toNextWeek} more {plural(out.toNextWeek, 'day')} in care would add another week.</div>}
      {ok && out.deadline && <div class="r-accent">Must be taken by {formatDate(out.deadline)} (68 weeks after the birth).</div>}
      {ok && <Steps rows={[['Weeks earned', `${num(n(s.days), 0)} ÷ 7, rounded down, max 12 = ${num(out.earned, 0)}`], adv && (n(s.used) || 0) > 0 && ['Left after weeks taken', `${num(out.earned, 0)} − ${num(n(s.used), 0)} = ${num(out.weeks, 0)}`], p && p.qualifies && ['Weekly pay', `lower of £${p.rate.standard} or 90% of ${money(n(s.awe))} = ${money(p.weekly)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
