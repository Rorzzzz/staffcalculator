import { apprenticeshipLevy } from '../../lib/calc/payroll.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Result, Steps } from './ui.jsx';

export default function ApprenticeshipLevy() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ bill: '5000000', share: '' });
  const out = apprenticeshipLevy({ payBill: n(s.bill, { allowZero: false }), allowanceShare: adv && s.share !== '' ? n(s.share) : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Annual pay bill" sub="Pay that has employer Class 1 NI, for all employees" prefix="£" value={s.bill} onInput={(v) => set({ bill: v })} width="110px" />
      {adv && <Field label="Your share of the £15,000 allowance" sub="If connected companies split it" prefix="£" value={s.share} onInput={(v) => set({ share: v })} placeholder="15000" width="90px" />}
    </>
  );
  const result = (
    <Result label="Apprenticeship Levy a year" example={!s._touched} value={ok ? money(out.levy) : null} long
      summary={ok ? (out.pays ? `${money(out.monthly)} a month, paid through PAYE.` : `Nothing to pay – the pay bill is under ${money(out.threshold)}.`) : 'Enter the pay bill.'}>
      {ok && <Steps rows={[['0.5% of the pay bill', money(out.gross)], ['Less allowance', '−' + money(out.allowance)], ['Levy', money(out.levy)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
