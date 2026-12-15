import { netToGross } from '../../lib/calc/tax.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Result, Steps } from './ui.jsx';
import { RegionSeg, TaxOptions, PensionFields, pensionArg, TAX_DEFAULTS } from './taxbits.jsx';

export default function NetToGross() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ ...TAX_DEFAULTS, net: '2500', period: 'month' });
  const out = netToGross({ net: n(s.net, { allowZero: false }), period: s.period, region: s.region, code: adv ? s.code : '', niCategory: adv ? s.cat : 'A', plan: s.plan || null, pgl: adv && s.pgl, pension: adv ? pensionArg(s) : null });
  const ok = out.status === 'ok';
  const r = ok ? out.result : null;
  const inputs = (
    <>
      <Seg label="Take-home pay you want" options={[['A month', 'month'], ['A week', 'week'], ['A year', 'year']]} value={s.period} onChange={(v) => set({ period: v })} small />
      <Field label="Take-home amount" sub="After tax and NI" prefix="£" value={s.net} onInput={(v) => set({ net: v })} width="90px" />
      <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />
      {!adv && <Seg label="Student loan" options={[['None', ''], ['Plan 1', 'plan1'], ['Plan 2', 'plan2'], ['Plan 4', 'plan4'], ['Plan 5', 'plan5']]} value={s.plan} onChange={(v) => set({ plan: v })} small />}
      {adv && <TaxOptions s={s} set={set} />}
      {adv && <PensionFields s={s} set={set} />}
    </>
  );
  const result = (
    <Result label="Gross salary needed" example={!s._touched} value={ok ? money(out.salary) : null} unit="a year" long
      summary={ok ? `That’s ${money(r.per.gross * (s.period === 'week' ? 12 / 52 : s.period === 'year' ? 12 : 1))} ${s.period === 'week' ? 'a week' : s.period === 'year' ? 'a year' : 'a month'} before tax, for ${money(n(s.net))} take-home.` : 'Enter the take-home pay you want.'}>
      {ok && <Steps rows={[['Gross a year', money(out.salary)], ['Income tax', money(r.year.tax)], ['National Insurance', money(r.year.ni)], r.year.studentLoan > 0 && ['Student loan', money(r.year.studentLoan)], r.year.pensionEmployee > 0 && ['Pension', money(r.year.pensionEmployee)], ['Take-home a year', money(r.year.net)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
