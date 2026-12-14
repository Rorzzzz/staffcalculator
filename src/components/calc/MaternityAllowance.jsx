import { maternityAllowance } from '../../lib/calc/family.js';
import { money } from '../../lib/calc/format.js';
import { useForm, n, Calc, Seg, Field, Result, Steps } from './ui.jsx';

export default function MaternityAllowance() {
  const [s, set] = useForm({ route: 'employed', awe: '180', class2: '13' });
  const out = maternityAllowance({ route: s.route, awe: n(s.awe, { allowZero: false }), class2Weeks: n(s.class2) });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Seg label="Your situation" options={[['Employed', 'employed'], ['Self-employed', 'self'], ['Partner’s business', 'spouse']]} value={s.route} onChange={(v) => set({ route: v })} />
      {s.route === 'employed' && <Field label="Average weekly earnings" sub="Before tax, in the test period" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} width="90px" />}
      {s.route === 'self' && <Field label="Weeks of Class 2 NI paid" sub="In the 66 weeks before the due date" value={s.class2} onInput={(v) => set({ class2: v })} suffix="weeks" width="60px" />}
      {s.route === 'spouse' && <div class="hint" style={{ fontSize: '14px', marginTop: 0 }}>For unpaid work in your spouse or civil partner’s business for at least 26 weeks in the 66 weeks before the baby is due.</div>}
    </>
  );
  const result = (
    <Result label="Maternity Allowance" example={!s._touched} value={ok ? money(out.weekly) : null} unit="a week"
      summary={ok ? `For up to ${out.weeks} weeks – ${money(out.total)} in total. Not taxed.` : 'Enter your details.'}>
      {ok && out.rate && out.rate.proposed && <div class="r-accent">Uses the proposed 2027/28 rate, due to be confirmed by Parliament.</div>}
      {ok && s.route === 'employed' && !out.eligible && <div class="r-warn">You need to have earned at least £30 a week in at least 13 weeks to qualify.</div>}
      {ok && s.route === 'employed' && <div class="r-accent">{out.lowerIsNinety ? `90% of earnings is below ${money(out.rate.standard)}, so you get 90%.` : `You get the standard rate of ${money(out.rate.standard)} a week.`}</div>}
      {ok && s.route === 'self' && !out.full && <div class="r-box">Topping up {out.topUpWeeks} week{out.topUpWeeks === 1 ? '' : 's'} of Class 2 ({money(out.topUpCost)} at {money(out.rate.class2Weekly)} a week) would raise this to {money(out.rate.standard)} a week. HMRC tells you how many weeks you can pay after you apply.</div>}
      {ok && s.route === 'self' && <Steps rows={[['Weeks with Class 2 paid', `${out.paid} × ${money(out.rate.standard)}`], ['Weeks without', `${13 - out.paid} × ${money(out.rate.lower)}`], ['Averaged over 13 weeks', money(out.weekly)], ['For 39 weeks', money(out.total)]]} />}
      {ok && s.route !== 'self' && <Steps rows={[['Weekly amount', money(out.weekly)], ['Weeks', String(out.weeks)], ['Total', money(out.total)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
