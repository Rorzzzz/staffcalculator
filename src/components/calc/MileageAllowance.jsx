import { mileageAllowance } from '../../lib/calc/payroll.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Result, Steps } from './ui.jsx';

export default function MileageAllowance() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ miles: '12000', vehicle: 'car', paid: '0.45', rate: 0.2 });
  const out = mileageAllowance({ miles: n(s.miles, { allowZero: false }), vehicle: s.vehicle, paidPerMile: n(s.paid) || 0, taxRate: s.rate });
  const ok = out.status === 'ok';
  const r = ok ? out.rates : null;
  const inputs = (
    <>
      <Field label="Business miles this tax year" value={s.miles} onInput={(v) => set({ miles: v })} suffix="miles" width="80px" />
      <Seg label="Vehicle" options={[['Car or van', 'car'], ['Motorcycle', 'motorcycle'], ['Bicycle', 'cycle']]} value={s.vehicle} onChange={(v) => set({ vehicle: v })} />
      <Field label="Employer pays per mile" sub="0 if nothing" prefix="£" value={s.paid} onInput={(v) => set({ paid: v })} width="60px" />
      {adv && <Seg label="Your tax rate" options={[['20%', 0.2], ['40%', 0.4], ['45%', 0.45]]} value={s.rate} onChange={(v) => set({ rate: v })} small />}
    </>
  );
  const result = (
    <Result label="Tax-free mileage allowance" example={!s._touched} value={ok ? money(out.approved) : null} unit="a year" long
      summary={ok ? (out.relief > 0 ? `The employer paid ${money(out.paid)}, so ${money(out.relief)} is left to claim as Mileage Allowance Relief${adv ? ` – worth ${money(out.reliefTax)} in tax` : ''}.` : out.taxable > 0 ? `${money(out.taxable)} paid over the approved rate is taxable.` : 'Paid at the approved rate, so nothing to tax or claim.') : 'Enter the business miles.'}>
      {ok && out.niable > 0 && <div class="r-warn">{money(out.niable)} is over the NI-free rate and has Class 1 NI.</div>}
      {ok && <Steps rows={s.vehicle === 'car' ? [['First 10,000 miles', `${num(Math.min(n(s.miles), 10000), 0)} × ${num(r.car * 100, 0)}p`], n(s.miles) > 10000 && ['Miles over 10,000', `${num(n(s.miles) - 10000, 0)} × ${num(r.carAfter * 100, 0)}p`], ['Approved amount', money(out.approved)], ['Employer paid', money(out.paid)]] : [['Approved amount', `${num(n(s.miles), 0)} × ${num((s.vehicle === 'motorcycle' ? r.motorcycle : r.cycle) * 100, 0)}p = ${money(out.approved)}`], ['Employer paid', money(out.paid)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
