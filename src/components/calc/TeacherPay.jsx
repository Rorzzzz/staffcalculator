import { teacherPay, TEACHER_AREAS } from '../../lib/calc/sector.js';
import { rateOn } from '../../data/rates.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, SelectField, Field, Fields, Check, Result, Steps } from './ui.jsx';
import { RegionSeg, TaxOptions } from './taxbits.jsx';

export default function TeacherPay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ year: '2026-09-01', range: 'main', point: 'M1', area: '0', fte: '100', custom: '', tlr: '', sen: '', pension: true, region: 'ruk', code: '', cat: 'A', plan: '', pgl: false });
  const r = rateOn('teacher', s.year);
  const points = s.range === 'main' || s.range === 'upper' || s.range === 'unqualified' ? Object.keys(r[s.range]) : [];
  const point = points.includes(s.point) ? s.point : points[0];
  const out = teacherPay({
    range: s.range, point, area: Number(s.area), fte: (n(s.fte, { allowZero: false }) || 0) / 100, custom: n(s.custom), payDate: adv ? s.year : '2026-09-01',
    tlr: adv ? n(s.tlr) || 0 : 0, sen: adv ? n(s.sen) || 0 : 0, pension: s.pension, region: adv ? s.region : 'ruk', code: adv ? s.code : '', plan: adv ? s.plan || null : null, pgl: adv && s.pgl,
  });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Seg label="Pay range" options={[['Main', 'main'], ['Upper', 'upper'], ['Unqualified', 'unqualified'], ['Other', 'custom', 'Leadership or other salary']]} value={s.range} onChange={(v) => set({ range: v, point: v === 'upper' ? 'U1' : v === 'unqualified' ? 'U1' : 'M1' })} small />
      {points.length > 0 && <SelectField label="Pay point" value={point} onChange={(v) => set({ point: v })} options={points.map((p) => [p, p])} />}
      {s.range === 'custom' && <Field label="Full-time salary" prefix="£" value={s.custom} onInput={(v) => set({ custom: v })} width="100px" />}
      <SelectField label="Where you teach" value={s.area} onChange={(v) => set({ area: v })} options={TEACHER_AREAS.map(([l, v]) => [l, String(v)])} />
      <Field label="Contract" sub="100% = full time" value={s.fte} onInput={(v) => set({ fte: v })} suffix="%" width="55px" />
      {adv && (
        <>
          <Seg label="Pay year" options={[['From Sept 2026', '2026-09-01'], ['From Sept 2027', '2027-09-01']]} value={s.year} onChange={(v) => set({ year: v })} small />
          <Fields>
            <Field label="TLR a year" sub={`TLR2 ${money(r.tlr2[0])}–${money(r.tlr2[1])}`} prefix="£" value={s.tlr} onInput={(v) => set({ tlr: v })} placeholder="0" width="80px" />
            <Field label="SEN allowance" sub={`${money(r.sen[0])}–${money(r.sen[1])}`} prefix="£" value={s.sen} onInput={(v) => set({ sen: v })} placeholder="0" width="80px" />
          </Fields>
          <Check label="In the Teachers’ Pension Scheme" checked={s.pension} onChange={(v) => set({ pension: v })} />
          <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />
          <TaxOptions s={s} set={set} />
        </>
      )}
    </>
  );
  const result = (
    <Result label="Take-home pay a month" example={!s._touched} value={ok ? money(out.monthly) : null} long
      summary={ok ? `${s.range === 'custom' ? 'Salary' : point} (${out.label} scales): ${money(out.gross)} a year before tax, ${money(out.year)} after tax, NI and pension.` : 'Enter a salary.'}>
      {ok && adv && s.year === '2027-09-01' && <div class="r-accent">September 2027 pay is worked out with 2026/27 tax rates – the 2027/28 rates aren’t confirmed yet.</div>}
      {ok && (
        <Steps rows={[
          ['Full-time salary', money(out.ft)],
          out.salary !== out.ft && ['Your salary', money(out.salary)],
          out.allowances > 0 && ['Allowances (TLR / SEN)', money(out.allowances)],
          ['Gross pay', money(out.gross)],
          out.pensionRate > 0 && [`Teachers’ Pension (${Math.round(out.pensionRate * 1000) / 10}%)`, `− ${money(out.pension)}`],
          ['Income tax', `− ${money(out.takeHome.year.tax)}`],
          ['National Insurance', `− ${money(out.takeHome.year.ni)}`],
          out.takeHome.year.studentLoan + out.takeHome.year.pgl > 0 && ['Student loan', `− ${money(out.takeHome.year.studentLoan + out.takeHome.year.pgl)}`],
          ['Take-home a year', money(out.year)],
          adv && ['Supply day rate (÷ 195)', money(out.dayRate)],
        ]} />
      )}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
