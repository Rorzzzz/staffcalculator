import { nhsPay, NHS_BANDS } from '../../lib/calc/sector.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, SelectField, Field, Fields, Check, Result, Steps } from './ui.jsx';
import { RegionSeg, TaxOptions } from './taxbits.jsx';

const STEP_NAMES = ['Entry', 'Intermediate', 'Top'];

export default function NhsPay({ band = '5' }) {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ band, step: '0', area: 'none', hours: '37.5', sat: '', sun: '', extra: '', pension: true, region: 'ruk', code: '', cat: 'A', plan: '', pgl: false });
  const out = nhsPay({
    band: s.band, step: Number(s.step), area: s.area, hours: n(s.hours, { allowZero: false }) || 0,
    unsocialSat: adv ? n(s.sat) || 0 : 0, unsocialSun: adv ? n(s.sun) || 0 : 0, extraHours: adv ? n(s.extra) || 0 : 0,
    pension: s.pension, region: adv ? s.region : 'ruk', code: adv ? s.code : '', plan: adv ? s.plan || null : null, pgl: adv && s.pgl,
  });
  const ok = out.status === 'ok';
  const steps = ok ? out.steps : 1;
  const inputs = (
    <>
      <SelectField label="Agenda for Change band" value={s.band} onChange={(v) => set({ band: v, step: '0' })} options={NHS_BANDS.map((b) => [`Band ${b}`, b])} />
      {steps > 1 && <Seg label="Pay step" options={STEP_NAMES.slice(0, steps).map((x, i) => [i === steps - 1 ? 'Top' : x, String(i)])} value={s.step} onChange={(v) => set({ step: v })} small />}
      <SelectField label="Where you work" value={s.area} onChange={(v) => set({ area: v })} options={[['Outside London', 'none'], ['London fringe', 'fringe'], ['Outer London', 'outer'], ['Inner London', 'inner']]} />
      <Field label="Contracted hours a week" sub="Full time is 37.5" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="60px" />
      {adv && (
        <>
          <Fields>
            <Field label="Unsocial hours: nights + Saturdays" sub="Average a week" value={s.sat} onInput={(v) => set({ sat: v })} placeholder="0" suffix="hours" width="55px" />
            <Field label="Sundays + bank holidays" sub="Average a week" value={s.sun} onInput={(v) => set({ sun: v })} placeholder="0" suffix="hours" width="55px" />
          </Fields>
          <Field label="Extra hours a week" sub="Plain time up to 37.5, then overtime" value={s.extra} onInput={(v) => set({ extra: v })} placeholder="0" suffix="hours" width="55px" />
          <Check label="In the NHS Pension Scheme" checked={s.pension} onChange={(v) => set({ pension: v })} />
          <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />
          <TaxOptions s={s} set={set} />
        </>
      )}
    </>
  );
  const result = (
    <Result label="Take-home pay a month" example={!s._touched} value={ok ? money(out.monthly) : null} long
      summary={ok ? `Band ${out.band}${steps > 1 ? ` (${(out.step === steps - 1 ? 'top' : STEP_NAMES[out.step].toLowerCase())} step)` : ''}: ${money(out.gross)} a year before tax, ${money(out.year)} after tax, NI and pension.` : 'Enter your hours.'}>
      {ok && !out.otEligible && out.overtime > 0 && <div class="r-warn">Bands 8 and 9 aren’t entitled to overtime rates, so extra hours are shown at plain time.</div>}
      {ok && (
        <Steps rows={[
          ['Basic pay', `${money(out.ft)} full time${out.fte < 1 ? ` × ${Math.round(out.fte * 1000) / 10}% = ${money(out.basic)}` : ''}`],
          out.hcas > 0 && ['High cost area supplement', money(out.hcas)],
          out.unsocial > 0 && ['Unsocial hours', money(out.unsocial)],
          out.plainPay > 0 && ['Extra hours at plain time', money(out.plainPay)],
          out.overtime > 0 && [out.otEligible ? 'Overtime at time and a half' : 'Extra hours (plain time)', money(out.overtime)],
          ['Gross pay', money(out.gross)],
          out.pensionRate > 0 && [`NHS pension (${Math.round(out.pensionRate * 1000) / 10}% tier)`, `− ${money(out.pension)}`],
          ['Income tax', `− ${money(out.takeHome.year.tax)}`],
          ['National Insurance', `− ${money(out.takeHome.year.ni)}`],
          out.takeHome.year.studentLoan + out.takeHome.year.pgl > 0 && ['Student loan', `− ${money(out.takeHome.year.studentLoan + out.takeHome.year.pgl)}`],
          ['Take-home a year', money(out.year)],
          ['Hourly rate (basic)', money(out.hourly)],
        ]} />
      )}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
