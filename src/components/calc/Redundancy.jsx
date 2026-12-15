import { redundancy } from '../../lib/calc/pay.js';
import { money, num } from '../../lib/calc/format.js';
import { todayISO, rateOn } from '../../data/rates.js';
import { useForm, useMode, n, Calc, Field, Fields, Check, Result, Steps } from './ui.jsx';

export default function Redundancy() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ age: '30', years: '10', pay: '500', date: '', mult: '', uncap: false, extra: '' });
  const date = (adv && s.date) || todayISO();
  const out = redundancy({ age: n(s.age), years: n(s.years), weeklyPay: n(s.pay, { allowZero: false }), date });
  const ok = out.status === 'ok';
  const msg = { age: 'Enter age at the redundancy date.', years: 'Enter full years of service.', weeklyPay: 'Enter weekly pay before tax.' };
  const inputs = (
    <>
      <Fields>
        <Field label="Age at redundancy date" value={s.age} onInput={(v) => set({ age: v })} mode="numeric" suffix="years" width="60px" />
        <Field label="Full years of service" sub="Only complete years count" value={s.years} onInput={(v) => set({ years: v })} mode="numeric" suffix="years" width="60px" />
        <Field label="Weekly pay before tax" sub="Average over the last 12 weeks" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} width="80px" />
      </Fields>
      {adv && <Fields><Field label="Redundancy date" sub="Optional – today if blank" type="date" value={s.date} onInput={(v) => set({ date: v })} /></Fields>}
      {adv && (
        <>
          <Fields>
            <Field label="Enhanced scheme: weeks multiplied by" sub="e.g. 2 for double statutory" value={s.mult} onInput={(v) => set({ mult: v })} placeholder="1" suffix="×" width="50px" />
            <Field label="Other termination payments" sub="Non-contractual, e.g. ex gratia" prefix="£" value={s.extra} onInput={(v) => set({ extra: v })} placeholder="0" width="80px" />
          </Fields>
          <Check label="Enhanced scheme uses actual weekly pay (no cap)" checked={s.uncap} onChange={(v) => set({ uncap: v })} />
        </>
      )}
      {ok && adv && s.date && s.date < '2026-04-06' && <div class="hint" style={{ marginTop: '-12px' }}>Before 6 April 2026 the weekly cap and maximum were lower – this uses the 2026/27 figures.</div>}
    </>
  );
  const b = ok && out.eligible ? out.breakdown : null;
  const mult = adv ? n(s.mult, { allowZero: false }) || 1 : 1;
  const enhanced = ok && out.eligible && adv && (mult !== 1 || s.uncap) ? Math.round(out.weeks * mult * (s.uncap ? n(s.pay) : out.weekUsed) * 100) / 100 : null;
  const pkg = ok && adv ? (enhanced ?? out.pay) + (n(s.extra) || 0) : null;
  const free = rateOn('tax', date).terminationFree;
  const result = (
    <Result label="Statutory redundancy pay" example={!s._touched} value={ok ? money(out.pay, { auto: true }) : null} long
      summary={ok ? (out.eligible ? `${num(out.weeks)} weeks’ pay × ${money(out.weekUsed, { auto: true })}.` : 'At least 2 full years’ service is needed for statutory redundancy pay.') : out.reason || msg[out.missing]}>
      {ok && out.capped && <div class="r-warn">Weekly pay is capped at £{out.rate.weekCap} for redundancies on or after 6 April 2026.</div>}
      {ok && out.eligible && n(s.years) > out.rate.maxYears && <div class="r-warn">Only the last 20 years count.</div>}
      {ok && out.pay >= out.rate.maxPay && <div class="r-accent">This is the statutory maximum of {money(out.rate.maxPay, { auto: true })}.</div>}
      {enhanced !== null && <div class="r-accent">Enhanced redundancy pay: {num(out.weeks)} weeks × {mult} × {money(s.uncap ? n(s.pay) : out.weekUsed, { auto: true })} = {money(enhanced, { auto: true })}.</div>}
      {pkg !== null && pkg > 0 && <div class={pkg > free ? 'r-warn' : 'r-accent'}>{pkg > free ? `The first ${money(free, { auto: true })} of redundancy and other non-contractual termination pay is tax-free; ${money(pkg - free, { auto: true })} is taxed (and employer NI applies above ${money(free, { auto: true })}).` : `All ${money(pkg, { auto: true })} is within the ${money(free, { auto: true })} tax-free limit for redundancy and non-contractual termination pay.`}</div>}
      {b && <Steps rows={[b[0.5] && ['Years under 22 (½ week)', `${b[0.5]} × 0.5 = ${num(b[0.5] * 0.5)}`], b[1] && ['Years 22–40 (1 week)', `${b[1]} × 1 = ${b[1]}`], b[1.5] && ['Years 41+ (1½ weeks)', `${b[1.5]} × 1.5 = ${num(b[1.5] * 1.5)}`], ['Total weeks', num(out.weeks)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
