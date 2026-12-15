import { bereavement } from '../../lib/calc/leave2.js';
import { money, num } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function ParentalBereavement() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ awe: '450', weeks: 2, service: true, death: '', dpw: 5 });
  const out = bereavement({ awe: n(s.awe, { allowZero: false }), weeks: s.weeks, serviceOk: s.service, death: adv ? s.death || null : null, daysPerWeek: s.dpw });
  const ok = out.status === 'ok';
  const p = ok ? out.pay : null;
  const inputs = (
    <>
      <Field label="Average weekly earnings" sub="Before tax, usually over 8 weeks" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} width="90px" />
      <Seg label="Leave to take" options={[['2 weeks', 2], ['1 week', 1]]} value={s.weeks} onChange={(v) => set({ weeks: v })} />
      <Seg label="Worked for the employer 26 weeks or more?" options={[['Yes', true], ['No', false]]} value={s.service} onChange={(v) => set({ service: v })} />
      <div class="hint" style={{ marginTop: '-18px' }}>Only needed for pay. The leave is a right from the first day.</div>
      {adv && (
        <Fields>
          <Field label="Date of death" sub="Leave must be taken within 56 weeks" type="date" value={s.death} onInput={(v) => set({ death: v })} />
        </Fields>
      )}
      {adv && <Seg label="Days worked a week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + ' days'])} value={s.dpw} onChange={(v) => set({ dpw: v })} />}
    </>
  );
  const result = (
    <Result label="Statutory Parental Bereavement Pay" example={!s._touched} value={p ? money(p.total) : ok ? '–' : null} long
      summary={ok ? `${out.weeks} ${out.weeks === 1 ? 'week' : 'weeks'} of parental bereavement leave (${num(out.days, 0)} working days).` : 'Enter average weekly earnings.'}>
      {p && p.qualifies && <div class="r-accent">{money(p.weekly)} a week{p.capped ? ` – the £${p.rate.standard} rate, as it’s lower than 90% of earnings` : ' – 90% of earnings'}.</div>}
      {p && !p.qualifies && <div class="r-warn">{p.reason === 'service' ? 'No statutory pay: it needs 26 weeks’ service by the end of the week before the death. The leave still applies.' : `No statutory pay: earnings are below £${p.rate.lel} a week. The leave still applies.`}</div>}
      {p && p.rate.proposed && <div class="hint">Uses the proposed 2027/28 rate.</div>}
      {ok && out.deadline && <div class="r-accent">Leave must be taken by {formatDate(out.deadline)} (56 weeks after the death).</div>}
      {p && p.qualifies && <Steps rows={[['90% of earnings', money(p.ninety)], ['Weekly pay', `lower of £${p.rate.standard} or ${money(p.ninety)} = ${money(p.weekly)}`], ['Total', `${money(p.weekly)} × ${out.weeks} = ${money(p.total)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
