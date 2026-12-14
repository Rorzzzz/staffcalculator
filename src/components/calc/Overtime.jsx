import { overtime, minimumWage } from '../../lib/calc/pay.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function Overtime() {
  const [s, set] = useForm({ rate: '14', basic: '40', h1: '5', m1: 1.5, h2: '2', m2: 2 });
  const out = overtime({ rate: n(s.rate, { allowZero: false }), basicHours: n(s.basic) || 0, bands: [{ hours: n(s.h1) || 0, multiplier: s.m1 }, { hours: n(s.h2) || 0, multiplier: s.m2 }] });
  const ok = out.status === 'ok';
  const nmw = minimumWage({ age: 21 });
  const mults = [['× 1.25', 1.25], ['× 1.5', 1.5], ['× 2', 2]];
  const inputs = (
    <>
      <Fields>
        <Field label="Basic hourly rate" prefix="£" value={s.rate} onInput={(v) => set({ rate: v })} width="80px" />
        <Field label="Basic hours" value={s.basic} onInput={(v) => set({ basic: v })} suffix="hrs" width="60px" />
      </Fields>
      <Field label="Overtime hours (band 1)" value={s.h1} onInput={(v) => set({ h1: v })} suffix="hrs" width="60px" />
      <Seg small options={mults} value={s.m1} onChange={(v) => set({ m1: v })} />
      <Field label="Overtime hours (band 2)" sub="Optional" value={s.h2} onInput={(v) => set({ h2: v })} placeholder="0" suffix="hrs" width="60px" />
      <Seg small options={mults} value={s.m2} onChange={(v) => set({ m2: v })} />
    </>
  );
  const result = (
    <Result label="Total pay" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? `${money(out.basicPay)} basic + ${money(out.overtimePay)} overtime, before tax.` : 'Enter the basic hourly rate.'}>
      {ok && out.averageHourly !== null && <div class="r-accent">Average {money(out.averageHourly)} an hour over {num(out.totalHours)} hours.</div>}
      {ok && out.averageHourly !== null && out.averageHourly < nmw.minRate && <div class="r-warn">Average pay is below the £{nmw.minRate.toFixed(2)} National Living Wage (21+).</div>}
      {ok && <Steps rows={[['Basic', `${num(n(s.basic) || 0)} × ${money(n(s.rate))} = ${money(out.basicPay)}`], ...out.lines.map((l, i) => [`Overtime ${i + 1} (× ${l.multiplier})`, `${num(l.hours)} × ${money(l.rateEach)} = ${money(l.pay)}`])]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
