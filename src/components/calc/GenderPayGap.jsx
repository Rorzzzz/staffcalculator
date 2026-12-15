import { genderPayGap, parsePeople } from '../../lib/calc/hr.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, Result, Steps } from './ui.jsx';

const SAMPLE = 'F, 11.50\nF, 12.71\nF, 12.71, 300\nM, 12.71\nF, 14.10\nM, 15.20\nF, 16.50, 800\nM, 18.40, 1200\nM, 21.00\nF, 21.00, 2000\nM, 26.00, 3000\nM, 32.00, 4000';

export default function GenderPayGap() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ mm: '18.40', wm: '16.10', mmed: '16.80', wmed: '15.20', list: SAMPLE });
  const parsed = adv ? parsePeople(s.list) : null;
  const out = adv ? genderPayGap({ people: parsed.people }) : genderPayGap({ menMean: n(s.mm, { allowZero: false }), womenMean: n(s.wm, { allowZero: false }), menMedian: n(s.mmed, { allowZero: false }), womenMedian: n(s.wmed, { allowZero: false }) });
  const ok = out.status === 'ok';
  const inputs = adv ? (
    <>
      <div>
          <label class="q" for="gpg-list">Staff list: sex, hourly pay, bonus (optional)</label>
          <div class="hint" style={{ margin: '2px 0 8px' }}>One person per line, e.g. “F, 14.10, 800”. Paste from a spreadsheet. Stays in your browser.</div>
          <textarea id="gpg-list" class="pastebox" value={s.list} onInput={(e) => set({ list: e.currentTarget.value })} />
      </div>
      {parsed.bad.length > 0 && <div class="r-warn">Couldn’t read line{parsed.bad.length > 1 ? 's' : ''} {parsed.bad.slice(0, 8).join(', ')}.</div>}
    </>
  ) : (
    <>
      <Fields>
        <Field label="Men’s average hourly pay" sub="Mean" prefix="£" value={s.mm} onInput={(v) => set({ mm: v })} width="70px" />
        <Field label="Women’s average hourly pay" sub="Mean" prefix="£" value={s.wm} onInput={(v) => set({ wm: v })} width="70px" />
      </Fields>
      <Fields>
        <Field label="Men’s median hourly pay" sub="Optional" prefix="£" value={s.mmed} onInput={(v) => set({ mmed: v })} width="70px" />
        <Field label="Women’s median hourly pay" sub="Optional" prefix="£" value={s.wmed} onInput={(v) => set({ wmed: v })} width="70px" />
      </Fields>
    </>
  );
  const result = (
    <Result label="Mean gender pay gap" example={!s._touched} value={ok ? num(out.meanGap, 1) + '%' : null} long
      summary={ok ? (out.meanGap >= 0 ? `Women earn ${num(out.meanGap, 1)}% less than men on average per hour.` : `Women earn ${num(-out.meanGap, 1)}% more than men on average per hour.`) + (out.medianGap != null ? ` Median gap ${num(out.medianGap, 1)}%.` : '') : out.reason || 'Enter hourly pay for men and women.'}>
      {ok && out.mode === 'list' && <div class="r-accent">{out.men} men, {out.women} women. Mean £{num(out.menMean, 2)} vs £{num(out.womenMean, 2)}; median £{num(out.menMedian, 2)} vs £{num(out.womenMedian, 2)}.</div>}
      {ok && out.bonus && <div class="r-accent">Bonus: {num(out.bonus.menPct, 1)}% of men and {num(out.bonus.womenPct, 1)}% of women got one{out.bonus.meanGap != null ? `; mean bonus gap ${num(out.bonus.meanGap, 1)}%, median ${num(out.bonus.medianGap, 1)}%` : ''}.</div>}
      {ok && <Steps rows={[['Mean gap', out.mode === 'list' ? `(£${num(out.menMean, 2)} − £${num(out.womenMean, 2)}) ÷ £${num(out.menMean, 2)} × 100 = ${num(out.meanGap, 1)}%` : `(£${num(n(s.mm), 2)} − £${num(n(s.wm), 2)}) ÷ £${num(n(s.mm), 2)} × 100 = ${num(out.meanGap, 1)}%`], out.mode === 'summary' && out.pence != null && ['Per £1 men earn', `women earn ${num(out.pence, 0)}p`], ...(out.quarters || []).slice().reverse().map((q) => [`${q.label} quarter`, `${num(q.womenPct, 1)}% women, ${num(q.menPct, 1)}% men`])]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
