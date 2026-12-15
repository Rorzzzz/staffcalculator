import { sharedParental } from '../../lib/calc/family.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, Result, Steps, Bars } from './ui.jsx';
import { ReclaimSeg, reclaimRows } from './MaternityPay.jsx';

export default function SharedParental() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ mat: '22', awe: '', partner: '', size: 'std' });
  const mat = n(s.mat, { allowZero: false });
  const out = sharedParental({ matWeeks: mat, awe: adv ? n(s.awe, { allowZero: false }) : null, partnerWeeks: adv ? n(s.partner) : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Weeks of maternity or adoption leave taken" sub="At least 2 for the birth mother" value={s.mat} onInput={(v) => set({ mat: v })} suffix="weeks" width="60px" error={s.mat && !ok ? 'Between 2 and 52 weeks.' : ''} />
      {adv && <Fields>
        <Field label="Partner’s average weekly earnings" sub="Optional – to work out their ShPP" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} placeholder="–" width="90px" />
        <Field label="Weeks the partner will take" sub="Optional" value={s.partner} onInput={(v) => set({ partner: v })} placeholder="–" suffix="weeks" width="60px" />
      </Fields>}
      {adv && n(s.awe) > 0 && <ReclaimSeg value={s.size} onChange={(v) => set({ size: v })} />}
    </>
  );
  const result = (
    <Result label="Shared Parental Leave left" example={!s._touched} value={ok ? out.splWeeks : null} unit="weeks"
      summary={ok ? `52 − ${mat} weeks of leave. ${out.shppWeeks} of those weeks can be paid (39 − ${Math.min(mat, 39)}).` : 'Enter the weeks of maternity or adoption leave.'}>
      {ok && out.proposed && <div class="r-accent">Uses the proposed 2027/28 rate, due to be confirmed by Parliament.</div>}
      {ok && <Bars rows={[{ label: 'Paid', value: out.shppWeeks, text: String(out.shppWeeks) }, { label: 'Leave', value: out.splWeeks, text: String(out.splWeeks) }]} />}
      {ok && out.weekly !== null && <div class="r-box">Partner’s Shared Parental Pay: <b>{money(out.weekly)}</b> a week{out.paidWeeks ? `, ${money(out.total)} for ${out.paidWeeks} paid week${out.paidWeeks === 1 ? '' : 's'}` : ''}.{out.eligible === false ? ' Their earnings are below £129 a week, so they may not qualify for ShPP.' : ''}</div>}
      {ok && <Steps rows={[['Leave to share', `${out.splWeeks} weeks`], ['Paid weeks to share', `${out.shppWeeks} weeks`], ['Unpaid weeks', `${out.splWeeks - out.shppWeeks} weeks`], ...(adv && out.total ? reclaimRows(out.total, s.size) : [])]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
