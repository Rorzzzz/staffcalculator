import { companyCar } from '../../lib/calc/payroll.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, SelectField, Check, Result, Steps } from './ui.jsx';
import { RegionSeg } from './taxbits.jsx';

export default function CompanyCarTax() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ price: '40000', fuel: 'electric', co2: '0', range: '', salary: '45000', region: 'ruk', acc: '', cap: '', priv: '', away: '', freeFuel: false });
  const ev = s.fuel === 'electric';
  const out = companyCar({ listPrice: n(s.price, { allowZero: false }), co2: ev ? 0 : n(s.co2), range: n(s.range), fuel: s.fuel, salary: n(s.salary, { allowZero: false }), region: s.region,
    accessories: adv ? n(s.acc) || 0 : 0, capitalContribution: adv ? n(s.cap) || 0 : 0, privateUsePayments: adv ? n(s.priv) || 0 : 0, daysUnavailable: adv ? n(s.away) || 0 : 0, freeFuel: !ev && s.freeFuel });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="List price" sub="P11D value when new, incl. VAT" prefix="£" value={s.price} onInput={(v) => set({ price: v })} width="100px" />
      <SelectField label="Fuel" value={s.fuel} onChange={(v) => set({ fuel: v, co2: v === 'electric' ? '0' : s.co2 === '0' ? '120' : s.co2 })} options={[['Electric', 'electric'], ['Petrol or hybrid', 'petrol'], ['Diesel (RDE2 / Euro 6d)', 'rde2'], ['Other diesel', 'diesel']]} />
      {!ev && (
        <Fields>
          <Field label="CO2 emissions" value={s.co2} onInput={(v) => set({ co2: v })} suffix="g/km" width="60px" />
          {n(s.co2) > 0 && n(s.co2) <= 50 && <Field label="Electric range" value={s.range} onInput={(v) => set({ range: v })} suffix="miles" width="60px" />}
        </Fields>
      )}
      {!ev && <Check label="Employer pays for fuel for private journeys" checked={s.freeFuel} onChange={(v) => set({ freeFuel: v })} />}
      <Field label="Salary a year" sub="For the tax rate" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />
      {adv && (
        <>
          <Fields>
            <Field label="Optional accessories" prefix="£" value={s.acc} onInput={(v) => set({ acc: v })} placeholder="0" width="80px" />
            <Field label="You paid towards the car" sub="Up to £5,000 counts" prefix="£" value={s.cap} onInput={(v) => set({ cap: v })} placeholder="0" width="80px" />
          </Fields>
          <Fields>
            <Field label="You pay for private use" sub="A year" prefix="£" value={s.priv} onInput={(v) => set({ priv: v })} placeholder="0" width="80px" />
            <Field label="Days not available" sub="30 days or more in a row" value={s.away} onInput={(v) => set({ away: v })} placeholder="0" suffix="days" width="60px" />
          </Fields>
        </>
      )}
    </>
  );
  const result = (
    <Result label="Company car tax a year" example={!s._touched} value={ok ? money(out.tax) : null} long
      summary={ok ? `${money(out.monthly)} a month. Benefit in kind: ${money(out.price)} × ${out.pct}% = ${money(out.benefit)}${out.fuelBenefit ? ` plus fuel benefit £29,200 × ${out.pct}% = ${money(out.fuelBenefit)}` : ''}, taxed at ${num(out.rate * 100, 0)}%. 2026/27 rates.` : 'Enter the list price and CO2.'}>
      {ok && s.fuel === 'diesel' && <div class="hint">Includes the 4% supplement for diesels that don’t meet RDE2.</div>}
      {ok && out.fuelBenefit > 0 && <div class="hint">The fuel benefit is a fixed charge – it doesn’t depend on how much fuel you use. It only drops to nil if you repay all private fuel.</div>}
      {ok && <div class="r-accent">The employer pays Class 1A NI of {money(out.class1A)} (15% of the benefit).</div>}
      {ok && <Steps rows={[['Appropriate percentage', out.pct + '%'], ['Car value', money(out.price)], out.days < 365 && ['Days available', `${out.days} of 365`], ['Car benefit', money(out.benefit)], out.fuelBenefit > 0 && ['Fuel benefit', money(out.fuelBenefit)], out.fuelBenefit > 0 && ['Tax on the fuel benefit', money(out.fuelTax)], ['Tax', money(out.tax)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
