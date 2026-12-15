import { employeeNI, PERIODS } from '../../lib/calc/tax.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, SelectField, Result, Steps } from './ui.jsx';
import { NI_OPTS } from './taxbits.jsx';

export default function NationalInsurance() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ pay: '2500', period: 'month', cat: 'A' });
  const pay = n(s.pay);
  const out = pay != null ? employeeNI({ pay, period: s.period, category: adv ? s.cat : 'A' }) : null;
  const per = { month: 'a month', week: 'a week', '2week': 'every 2 weeks', '4week': 'every 4 weeks', year: 'a year' }[s.period];
  const yearly = out ? out.ni * (s.period === 'year' ? 1 : PERIODS[s.period]) : 0;
  const inputs = (
    <>
      <Seg label="Paid" options={adv ? [['Monthly', 'month'], ['Weekly', 'week'], ['2-weekly', '2week'], ['4-weekly', '4week']] : [['Monthly', 'month'], ['Weekly', 'week']]} value={s.period} onChange={(v) => set({ period: v })} small />
      <Field label={`Pay ${per}`} sub="Before tax, after any salary sacrifice" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} width="90px" />
      {adv && <SelectField label="NI category letter" value={s.cat} onChange={(v) => set({ cat: v })} options={NI_OPTS} />}
    </>
  );
  const result = (
    <Result label={`National Insurance ${per}`} example={!s._touched} value={out ? money(out.ni) : null} long
      summary={out ? `About ${money(yearly)} a year if pay stays the same. Class 1, category ${adv ? s.cat : 'A'}.` : 'Enter pay.'}>
      {out && s.cat === 'C' && adv && <div class="r-accent">No employee NI over State Pension age. The employer still pays.</div>}
      {out && pay < out.th.lel && <div class="r-warn">Below the lower earnings limit ({money(out.th.lel)}), so this period doesn’t count towards State Pension.</div>}
      {out && pay >= out.th.lel && pay <= out.th.pt && <div class="r-accent">Between {money(out.th.lel)} and {money(out.th.pt)}: no NI to pay, but it still counts towards State Pension.</div>}
      {out && <Steps rows={[['Primary threshold', money(out.th.pt) + ' ' + per], ['Upper earnings limit', money(out.th.uel) + ' ' + per], out.band1 > 0 && [`${num((out.main || 0) * 100, 2)}% on`, `${money(out.band1)} = ${money(out.band1 * (out.main || 0))}`], out.band2 > 0 && ['2% on', `${money(out.band2)} = ${money(out.band2 * 0.02)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
