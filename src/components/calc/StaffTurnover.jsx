import { staffTurnover } from '../../lib/calc/hr.js';
import { num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, Result, Steps } from './ui.jsx';

export default function StaffTurnover() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ leavers: '12', start: '95', end: '105', months: '12', vol: '', first: '', stayed: '', ago: '' });
  const out = staffTurnover({ leavers: n(s.leavers), start: n(s.start, { allowZero: false }), end: n(s.end), months: adv ? n(s.months, { allowZero: false }) || 12 : 12,
    voluntary: adv ? n(s.vol) : null, firstYearLeavers: adv ? n(s.first) : null, stayedYear: adv ? n(s.stayed) : null, headcountYearAgo: adv ? n(s.ago, { allowZero: false }) : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Leavers in the period" value={s.leavers} onInput={(v) => set({ leavers: v })} suffix="people" width="60px" />
      <Fields>
        <Field label="Headcount at the start" value={s.start} onInput={(v) => set({ start: v })} suffix="people" width="60px" />
        <Field label="Headcount at the end" value={s.end} onInput={(v) => set({ end: v })} suffix="people" width="60px" />
      </Fields>
      {adv && (
        <>
          <Field label="Length of the period" sub="To turn it into a yearly rate" value={s.months} onInput={(v) => set({ months: v })} suffix="months" width="50px" />
          <Fields>
            <Field label="Leavers who resigned" sub="Voluntary leavers" value={s.vol} onInput={(v) => set({ vol: v })} suffix="people" width="60px" />
            <Field label="Leavers with under a year’s service" value={s.first} onInput={(v) => set({ first: v })} suffix="people" width="60px" />
          </Fields>
          <Fields>
            <Field label="Staff a year ago" sub="For the stability index" value={s.ago} onInput={(v) => set({ ago: v })} suffix="people" width="60px" />
            <Field label="Of those, still here" value={s.stayed} onInput={(v) => set({ stayed: v })} suffix="people" width="60px" />
          </Fields>
        </>
      )}
    </>
  );
  const result = (
    <Result label="Staff turnover rate" example={!s._touched} value={ok ? num(out.rate, 1) + '%' : null} long
      summary={ok ? `${num(n(s.leavers), 0)} leavers ÷ an average of ${num(out.average, 1)} staff.${adv && out.months !== 12 ? ` About ${num(out.annualised, 1)}% over a full year.` : ''}` : 'Enter leavers and headcount.'}>
      {ok && out.voluntaryRate != null && <div class="r-accent">Voluntary turnover {num(out.voluntaryRate, 1)}%, involuntary {num(out.involuntaryRate, 1)}%.</div>}
      {ok && out.firstYearShare != null && <div class="r-accent">{num(out.firstYearShare, 1)}% of leavers left in their first year.</div>}
      {ok && out.stability != null && <div class="r-accent">Stability index: {num(out.stability, 1)}% of last year’s staff are still here.</div>}
      {ok && <Steps rows={[['Average headcount', `(${num(n(s.start), 0)} + ${num(n(s.end) ?? n(s.start), 0)}) ÷ 2 = ${num(out.average, 1)}`], ['Turnover', `${num(n(s.leavers), 0)} ÷ ${num(out.average, 1)} × 100 = ${num(out.rate, 1)}%`], adv && out.months !== 12 && ['Annualised', `${num(out.rate, 1)}% × 12 ÷ ${num(out.months, 0)} = ${num(out.annualised, 1)}%`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
