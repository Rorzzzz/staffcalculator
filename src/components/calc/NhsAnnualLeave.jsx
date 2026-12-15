import { nhsLeave } from '../../lib/calc/sector.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Check, Result, Steps } from './ui.jsx';

const hrs = (x) => `${Math.round(x * 100) / 100} hours`;

export default function NhsAnnualLeave() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ years: '0', hours: '37.5', shift: '7.5', wales: false, yearStart: '2026-04-01', from: '', to: '' });
  const out = nhsLeave({
    years: Number(s.years), hours: n(s.hours, { allowZero: false }) || 0, shift: n(s.shift, { allowZero: false }) || 7.5, wales: s.wales,
    yearStart: adv && (s.from || s.to) ? s.yearStart : null, from: adv ? s.from || null : null, to: adv ? s.to || null : null,
  });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Seg label="NHS service" options={[['Under 5 years', '0'], ['5–10 years', '5'], ['10+ years', '10']]} value={s.years} onChange={(v) => set({ years: v })} small />
      <Fields>
        <Field label="Hours a week" sub="Full time is 37.5" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="55px" />
        <Field label="Usual shift length" value={s.shift} onInput={(v) => set({ shift: v })} suffix="hours" width="55px" />
      </Fields>
      {adv && (
        <>
          <Check label="NHS Wales (one extra day)" checked={s.wales} onChange={(v) => set({ wales: v })} />
          <Field label="Leave year starts" type="date" value={s.yearStart} onInput={(v) => set({ yearStart: v })} />
          <Fields>
            <Field label="Started (if this leave year)" type="date" value={s.from} onInput={(v) => set({ from: v })} />
            <Field label="Leaving (if this leave year)" type="date" value={s.to} onInput={(v) => set({ to: v })} />
          </Fields>
        </>
      )}
    </>
  );
  const result = (
    <Result label="Annual leave including bank holidays" example={!s._touched} value={ok ? hrs(out.totalHours) : null} long
      summary={ok ? `About ${out.totalDays} shifts of ${n(s.shift) || 7.5} hours: ${out.baseDays} days’ annual leave plus ${out.publicHolidays} bank holidays${out.fte < 1 ? ', pro rata' : ''}${out.part < 1 ? ', for part of the leave year' : ''}.` : 'Check the dates and hours.'}>
      {ok && (
        <Steps rows={[
          ['Annual leave', `${out.baseDays} days × 7.5 hours${out.fte < 1 ? ` × ${Math.round(out.fte * 1000) / 10}%` : ''}${out.part < 1 ? ' × part year' : ''} = ${hrs(out.leaveHours)}`],
          ['Bank holidays', `${out.publicHolidays} × 7.5 hours${out.fte < 1 ? ` × ${Math.round(out.fte * 1000) / 10}%` : ''}${out.part < 1 ? ' × part year' : ''} = ${hrs(out.phHours)}`],
          out.part < 1 && ['Part of the leave year', `${out.worked} of ${out.yearDays} days`],
          ['Total', `${hrs(out.totalHours)} (${out.totalDays} shifts)`],
        ]} />
      )}
      {ok && out.fte < 1 && <div class="r-accent">Part-time staff take bank holidays they would normally work as annual leave. The handbook says bank holiday entitlement is rounded up to the nearest half day.</div>}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
