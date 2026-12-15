import { adoption } from '../../lib/calc/family.js';
import { money } from '../../lib/calc/format.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Field, Fields, Result, Steps } from './ui.jsx';
import { StatPayTable, RateNotes, ReclaimSeg, reclaimRows } from './MaternityPay.jsx';

export default function AdoptionPay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ awe: '600', placement: '', start: '', size: 'std' });
  const out = adoption({ awe: n(s.awe, { allowZero: false }), placement: adv ? s.placement || null : null, leaveStart: adv ? s.start || null : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Average weekly earnings" sub="Before tax" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} width="90px" />
      {adv && <ReclaimSeg value={s.size} onChange={(v) => set({ size: v })} />}
      {adv && <Fields>
        <Field label="Child starts living with you" sub="Optional – UK adoption placement date" type="date" value={s.placement} onInput={(v) => set({ placement: v })} />
        <Field label="Adoption leave starts" sub="Optional – for pay dates" type="date" value={s.start} onInput={(v) => set({ start: v })} />
      </Fields>}
    </>
  );
  const result = (
    <Result label="Statutory Adoption Pay" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? 'Over 39 weeks, before tax and National Insurance.' : 'Enter average weekly earnings.'}>
      {ok && out.eligible === null && <div class="r-warn">The earnings limit changes in April: £{out.lelRange[0]} or £{out.lelRange[1]}, depending on whether the matching week ends before or after 6 April.</div>}
      {ok && out.eligible === false && <div class="r-warn">Earnings are below £{out.lel} a week, so they don’t qualify for Statutory Adoption Pay.</div>}
      {ok && <StatPayTable out={out} />}
      {ok && <RateNotes out={out} />}
      {ok && out.earliestStart && <div class="r-accent">Leave can start from {formatDate(out.earliestStart)} (14 days before placement).</div>}
      {ok && out.tooEarly && <div class="r-warn">That start date is more than 14 days before placement.</div>}
      {ok && adv && out.eligible && <Steps title="Reclaiming from HMRC" rows={reclaimRows(out.total, s.size)} />}
      {ok && out.dates && <Steps title="Key dates" rows={[['Pay ends', formatDate(out.dates.payEnd)], ['Leave ends (52 weeks)', formatDate(out.dates.leaveEnd)], ['Return to work', formatDate(out.dates.returnDate)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
