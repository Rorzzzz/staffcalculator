import { averageWeeklyEarnings } from '../../lib/calc/pay.js';
import { money } from '../../lib/calc/format.js';
import { useForm, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

const COUNTS = { weekly: 8, fortnightly: 4, 'four-weekly': 2, monthly: 2 };
const NAMES = { weekly: 'Week', fortnightly: 'Fortnight', 'four-weekly': '4-week period', monthly: 'Month' };

export default function AverageWeeklyEarnings() {
  const [s, set] = useForm({ freq: 'monthly', pays: ['2000', '2000', '', '', '', '', '', ''] });
  const count = COUNTS[s.freq];
  const pays = s.pays.slice(0, count).map((p) => n(p));
  const out = averageWeeklyEarnings({ frequency: s.freq, payments: pays });
  const ok = out.status === 'ok';
  const setPay = (i, v) => { const p = s.pays.slice(); p[i] = v; set({ pays: p }); };
  const inputs = (
    <>
      <Seg label="How often are they paid?" options={[['Weekly', 'weekly'], ['2-weekly', 'fortnightly'], ['4-weekly', 'four-weekly'], ['Monthly', 'monthly']]} value={s.freq} onChange={(v) => set({ freq: v })} />
      <div>
        <div class="q">Gross pay received in the relevant period</div>
        <Fields>
          {Array.from({ length: count }, (_, i) => <Field key={s.freq + i} label={`${NAMES[s.freq]} ${i + 1}`} prefix="£" value={s.pays[i]} onInput={(v) => setPay(i, v)} placeholder="–" width="100px" />)}
        </Fields>
        <div class="hint">Usually the payments in the 8 weeks up to the last payday before the qualifying week (SMP) or the sickness (SSP). Include overtime, bonuses and commission.</div>
      </div>
    </>
  );
  const result = (
    <Result label="Average weekly earnings" example={!s._touched} value={ok ? money(out.awe) : null} unit="a week"
      summary={ok ? (s.freq === 'monthly' ? `(${money(out.total)} ÷ ${pays.filter((p) => p !== null).length} months) × 12 ÷ 52.` : `${money(out.total)} ÷ ${pays.filter((p) => p !== null).length * { weekly: 1, fortnightly: 2, 'four-weekly': 4 }[s.freq]} weeks.`) : 'Enter at least one payment.'}>
      {ok && (out.meetsLel
        ? <div class="r-accent">At or above the £{out.lel} threshold for SMP, SPP, SAP and ShPP.</div>
        : <div class="r-warn">Below the £{out.lel} threshold, so no SMP, SPP, SAP or ShPP (but SSP still applies).</div>)}
      {ok && <Steps title="What this means" rows={[['SSP a week', money(out.sspWeekly)], ['SMP weeks 1–6 (90%)', money(out.smpFirst6)], ['Total pay counted', money(out.total)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
