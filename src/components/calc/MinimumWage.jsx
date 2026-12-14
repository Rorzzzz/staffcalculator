import { minimumWage } from '../../lib/calc/pay.js';
import { rateHistory, todayISO } from '../../data/rates.js';
import { money } from '../../lib/calc/format.js';
import { useForm, n, Calc, Seg, Field, Fields, Check, Result, Steps } from './ui.jsx';

const BAND_NAMES = { '21+': '21 and over (National Living Wage)', '18-20': '18 to 20', 'under-18': 'Under 18', apprentice: 'Apprentice' };

export default function MinimumWage() {
  const periods = rateHistory('nmw').filter((r) => r.from >= '2026-04-01');
  const current = periods.filter((r) => r.from <= todayISO()).pop() || periods[0];
  const [s, set] = useForm({ from: current.from, age: '19', apprentice: false, firstYear: true, hours: '100', pay: '1000' });
  const out = minimumWage({ age: n(s.age), apprentice: s.apprentice, firstYear: s.firstYear, date: s.from, hours: n(s.hours, { allowZero: false }), pay: n(s.pay) });
  const ok = out.status === 'ok';
  const short = ok && out.shortfall > 0;
  const inputs = (
    <>
      <Seg label="Rates for" options={periods.map((p) => [p.label.replace('April 2026 to March 2027', 'Apr 2026 – Mar 2027'), p.from])} value={s.from} onChange={(v) => set({ from: v })} />
      <Field label="Worker’s age" value={s.age} onInput={(v) => set({ age: v })} mode="numeric" suffix="years" width="60px" />
      <div>
        <Check label="They’re an apprentice" checked={s.apprentice} onChange={(v) => set({ apprentice: v })} />
        {s.apprentice && <Check label="In the first year of the apprenticeship" checked={s.firstYear} onChange={(v) => set({ firstYear: v })} />}
      </div>
      <Fields>
        <Field label="Hours worked in the pay period" sub="Optional – to check their pay" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hrs" width="70px" />
        <Field label="Pay for those hours" sub="Before tax" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} width="90px" />
      </Fields>
    </>
  );
  const result = (
    <Result label={short ? 'Underpaid by' : 'Minimum hourly rate'} example={!s._touched}
      value={ok ? (short ? money(out.shortfall) : money(out.minRate)) : null} unit={ok && !short ? 'an hour' : ''}
      summary={ok ? `${BAND_NAMES[out.band]} rate, ${out.period.replace(/^April/, 'April')}: ${money(out.minRate)} an hour.` : 'Enter the worker’s age (15 or over).'}>
      {ok && out.minPay !== undefined && out.average !== undefined && (out.ok
        ? <div class="r-accent">Pay of {money(n(s.pay))} for {n(s.hours)} hours is {money(out.average)} an hour – at or above the minimum.</div>
        : <div class="r-warn">They’re paid {money(out.average)} an hour. The minimum for {n(s.hours)} hours is {money(out.minPay)}.</div>)}
      {ok && <Steps title={'All rates, ' + out.period} rows={Object.entries(rateHistory('nmw').find((r) => r.from === s.from).bands).map(([b, r]) => [BAND_NAMES[b], money(r)])} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
