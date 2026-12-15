import { takeHome } from '../../lib/calc/tax.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Result, Steps } from './ui.jsx';
import { RegionSeg, TaxOptions, PensionFields, pensionArg, TAX_DEFAULTS, PERIOD_OPTS } from './taxbits.jsx';

export default function TakeHomePay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ ...TAX_DEFAULTS, salary: '35000', show: 'month', pen: '5', ben: '' });
  const out = takeHome({ salary: n(s.salary, { allowZero: false }), period: 'month', region: s.region, code: adv ? s.code : '', niCategory: adv ? s.cat : 'A',
    plan: s.plan || null, pgl: adv && s.pgl, pension: pensionArg(adv ? s : { ...s, pmethod: 'net', pbasis: 'qualifying' }), benefits: adv ? n(s.ben) || 0 : 0 });
  const ok = out.status === 'ok';
  const k = s.show === 'year' ? 12 : s.show === 'week' ? 12 / 52 : 1;
  const v = (x) => money(x * k);
  const p = ok ? out.per : null;
  const label = s.show === 'year' ? 'a year' : s.show === 'week' ? 'a week' : 'a month';
  const inputs = (
    <>
      <Field label="Salary a year" sub="Before tax" prefix="£" value={s.salary} onInput={(v2) => set({ salary: v2 })} width="100px" />
      <RegionSeg value={s.region} onChange={(v2) => set({ region: v2 })} />
      <Field label="Pension you pay" sub="% of qualifying earnings, before tax" value={s.pen} onInput={(v2) => set({ pen: v2 })} placeholder="0" suffix="%" width="50px" />
      {!adv && <Seg label="Student loan" options={[['None', ''], ['Plan 1', 'plan1'], ['Plan 2', 'plan2'], ['Plan 4', 'plan4'], ['Plan 5', 'plan5']]} value={s.plan} onChange={(v2) => set({ plan: v2 })} small />}
      {adv && <TaxOptions s={s} set={set} />}
      {adv && n(s.pen) > 0 && <PensionFields s={s} set={set} />}
      {adv && <Field label="Taxable benefits" sub="e.g. company car value from your P11D" prefix="£" value={s.ben} onInput={(v2) => set({ ben: v2 })} placeholder="0" width="90px" />}
      <Seg label="Show" options={PERIOD_OPTS} value={s.show} onChange={(v2) => set({ show: v2 })} small />
    </>
  );
  const result = (
    <Result label={`Take-home pay ${label}`} example={!s._touched} value={ok ? v(p.net) : null} long
      summary={ok ? `From ${money(out.year.gross)} a year: ${money(out.year.net)} after deductions. ${out.tax.region === 'scot' ? 'Scottish' : 'England, Wales and NI'} rates ${out.rate.label}.` : 'Enter a salary.'}>
      {ok && out.tax.tapered && <div class="r-warn">Income over £100,000: the personal allowance drops to {money(out.tax.allowance)}.</div>}
      {ok && <Steps title={`Breakdown ${label}`} rows={[
        ['Gross pay', v(p.gross)],
        p.sacrifice > 0 && ['Salary sacrifice', '−' + v(p.sacrifice)],
        p.pensionEmployee > 0 && ['Pension', '−' + v(p.pensionEmployee)],
        ['Income tax', '−' + v(p.tax)],
        ['National Insurance', '−' + v(p.ni)],
        p.studentLoan > 0 && ['Student loan', '−' + v(p.studentLoan)],
        p.pgl > 0 && ['Postgraduate loan', '−' + v(p.pgl)],
        ['Take-home', v(p.net)],
        ['Tax + NI as % of pay', num(out.effective, 1) + '%'],
      ]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
