import { irregularHoliday } from '../../lib/calc/holiday.js';
import { money, num, formatAmount } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, Result, Steps } from './ui.jsx';

export default function IrregularHoliday() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ hours: '30', pay: '' });
  const out = irregularHoliday({ hours: n(s.hours, { allowZero: false }), pay: adv ? n(s.pay, { allowZero: false }) : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Fields>
        <Field label="Hours worked this pay period" sub="Including overtime" value={s.hours} onInput={(v) => set({ hours: v })} placeholder="e.g. 30" suffix="hrs" width="70px" />
        {adv && <Field label="Pay for the period" sub="Optional – for rolled-up holiday pay" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} placeholder="–" width="90px" />}
      </Fields>
      <div class="hint" style={{ marginTop: '-12px', fontSize: '14px' }}>For irregular-hours and part-year workers in leave years starting from 1 April 2024. Holiday builds up at 12.07% of the hours worked each pay period and can be taken from the next pay period.</div>
    </>
  );
  const result = (
    <Result label="Holiday built up" example={!s._touched} value={ok ? formatAmount(out.rounded) : null} unit={ok ? (out.rounded === 1 ? 'hour' : 'hours') : ''}
      summary={ok ? `12.07% of ${num(n(s.hours))} hours worked this pay period.` : 'Enter the hours they worked this pay period.'}>
      {ok && <div class="r-exact">Exact figure: {num(out.exact)} hours. {out.rounded !== out.exact ? 'GOV.UK says to round up to the nearest hour when the part-hour is 0.5 or more.' : 'The part-hour is under 0.5, so it isn’t rounded.'}</div>}
      {ok && out.rolledUp !== null && <div class="r-box">Rolled-up holiday pay: <b>{money(out.rolledUp)}</b> (12.07% of {money(n(s.pay))}), shown separately on the payslip.</div>}
      {ok && <div class="r-accent">Add this to their running holiday balance.</div>}
      {ok && <Steps rows={[['Hours worked', `${num(n(s.hours))} hrs`], ['× 12.07%', `${num(out.raw, 3)} hrs`], ['Rounded (GOV.UK)', `${num(out.rounded)} hrs`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
