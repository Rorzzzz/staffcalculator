import { compressedHours } from '../../lib/calc/leave2.js';
import { num, hm } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function CompressedHours() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ hours: '37.5', days: 4, fortnight: false, fdays: '9', contract: '', ftDay: '', bh: '' });
  const fort = adv && s.fortnight;
  const out = compressedHours({ weeklyHours: n(s.hours, { allowZero: false }), days: fort ? n(s.fdays, { allowZero: false }) : s.days, fortnight: fort,
    contractDays: adv ? n(s.contract, { allowZero: false }) : null, ftDayHours: adv ? n(s.ftDay, { allowZero: false }) : null, bankHolidaysOnWorkDays: adv ? n(s.bh) : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Hours a week" sub="Total contracted hours" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="60px" />
      {adv && <Seg label="Pattern" options={[['Weekly', false], ['Over a fortnight', true, 'Over a fortnight, e.g. 9-day fortnight']]} value={s.fortnight} onChange={(v) => set({ fortnight: v })} />}
      {fort
        ? <Field label="Days worked in the fortnight" sub="9 for a 9-day fortnight" value={s.fdays} onInput={(v) => set({ fdays: v })} suffix="days" width="60px" />
        : <Seg label="Days worked a week" options={[2, 3, 4, 5].map((x) => [x, x, x + ' days'])} value={s.days} onChange={(v) => set({ days: v })} />}
      {adv && (
        <>
          <Fields>
            <Field label="Contract holiday" sub="Days, for a 5-day week, incl. bank holidays" value={s.contract} onInput={(v) => set({ contract: v })} suffix="days" width="60px" />
            <Field label="A standard day" sub="Optional, e.g. 7.5" value={s.ftDay} onInput={(v) => set({ ftDay: v })} suffix="hours" width="60px" />
          </Fields>
          <Field label="Bank holidays on their work days" sub="This leave year" value={s.bh} onInput={(v) => set({ bh: v })} suffix="days" width="60px" />
        </>
      )}
    </>
  );
  const result = (
    <Result label="Hours per working day" example={!s._touched} value={ok ? hm(out.dayHours) : null} long
      summary={ok ? `Statutory holiday: ${hm(out.statHours)} a year (5.6 × ${num(n(s.hours), 2)} hours) – ${num(out.statDays, 2)} of their longer days.` : 'Enter the weekly hours.'}>
      {ok && out.contractHours != null && <div class="r-accent">Holiday allowance: {hm(out.allowance)} – {num(out.allowanceDays, 2)} of their days.</div>}
      {ok && out.belowStat && <div class="r-warn">The contract figure is below the statutory 5.6 weeks, so the statutory minimum applies.</div>}
      {ok && out.bhHours != null && <div class="r-accent">Bank holidays use {hm(out.bhHours)}, leaving {hm(out.leftAfterBh)} to book.</div>}
      {ok && out.longDayBreak && <div class="hint">Days over 6 hours need a 20-minute rest break, which isn’t counted as working time unless the contract says so.</div>}
      {ok && <Steps rows={[['Day length', `${num(n(s.hours), 2)} ÷ ${fort ? num(n(s.fdays) / 2, 2) : s.days} days = ${hm(out.dayHours)}`], ['Statutory holiday', `5.6 × ${num(n(s.hours), 2)}h = ${hm(out.statHours)}`], out.contractHours != null && ['Contract holiday in hours', hm(out.contractHours)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
