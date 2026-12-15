import { bonusTax } from '../../lib/calc/tax.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Check, Result, Steps } from './ui.jsx';
import { RegionSeg, TaxOptions, pensionArg, TAX_DEFAULTS } from './taxbits.jsx';

export default function BonusTax() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ ...TAX_DEFAULTS, salary: '45000', bonus: '5000', pen: '', onBonus: false });
  const pension = adv ? pensionArg(s) : null;
  const out = bonusTax({ salary: n(s.salary, { allowZero: false }), bonus: n(s.bonus, { allowZero: false }), region: s.region, code: adv ? s.code : '', niCategory: adv ? s.cat : 'A',
    plan: s.plan || null, pgl: adv && s.pgl, pension: pension ? { ...pension, onBonus: s.onBonus } : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Salary a year" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <Field label="Bonus" sub="Before tax, paid in one month" prefix="£" value={s.bonus} onInput={(v) => set({ bonus: v })} width="90px" />
      <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />
      {!adv && <Seg label="Student loan" options={[['None', ''], ['Plan 1', 'plan1'], ['Plan 2', 'plan2'], ['Plan 4', 'plan4'], ['Plan 5', 'plan5']]} value={s.plan} onChange={(v) => set({ plan: v })} small />}
      {adv && <TaxOptions s={s} set={set} />}
      {adv && <Field label="Pension you pay" value={s.pen} onInput={(v) => set({ pen: v })} placeholder="0" suffix="%" width="50px" />}
      {adv && n(s.pen) > 0 && <Check label="Pension is also taken from the bonus" checked={s.onBonus} onChange={(v) => set({ onBonus: v })} />}
    </>
  );
  const result = (
    <Result label="Bonus after tax" example={!s._touched} value={ok ? money(out.keep) : null} long
      summary={ok ? `You keep ${num(out.keepPct, 1)}% of the ${money(out.bonus)} bonus. Take-home that month: ${money(out.monthNet)}.` : 'Enter salary and bonus.'}>
      {ok && out.crossesTaper && <div class="r-warn">The bonus takes income over £100,000, so part of the personal allowance is lost – an effective 60% rate on that slice (paying more into a pension can avoid it).</div>}
      {ok && <Steps rows={[['Bonus', money(out.bonus)], ['Income tax', '−' + money(out.tax)], ['National Insurance', '−' + money(out.ni)], out.loans > 0 && ['Student loan', '−' + money(out.loans)], out.pension > 0 && ['Pension', '−' + money(out.pension)], ['You keep', money(out.keep)], ['Top tax rate reached', num(out.marginal * 100, 0) + '%']]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
