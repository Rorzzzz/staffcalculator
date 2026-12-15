import { fte } from '../../lib/calc/hr.js';
import { num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Result, Steps } from './ui.jsx';

export default function Fte() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ hours: '22.5', ft: '37.5', list: '37.5\n37.5\n30\n22.5\n16\n7.5' });
  const list = adv ? s.list.split(/[\s,;]+/).map((x) => parseFloat(x)).filter((x) => x >= 0) : null;
  const out = fte({ hours: n(s.hours), ftHours: n(s.ft, { allowZero: false }), list: adv ? list : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Full-time hours a week" sub="Your organisation’s standard week" value={s.ft} onInput={(v) => set({ ft: v })} suffix="hours" width="60px" />
      {adv ? (
        <div>
          <label class="q" for="fte-list">Each person’s weekly hours</label>
          <div class="hint" style={{ margin: '2px 0 8px' }}>One per line, or separated by commas – paste a column from a spreadsheet</div>
          <textarea id="fte-list" class="pastebox" value={s.list} onInput={(e) => set({ list: e.currentTarget.value })} />
        </div>
      ) : <Field label="Their hours a week" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="60px" />}
    </>
  );
  const result = adv ? (
    <Result label="Total FTE" example={!s._touched} value={ok ? num(out.fte, 2) : null} unit="FTE" long
      summary={ok ? `${out.headcount} people (headcount) = ${num(out.fte, 2)} full-time equivalents. Average ${num(out.average, 2)} FTE each.` : 'Enter the full-time hours.'}>
      {ok && <Steps rows={[['Each person', 'hours ÷ ' + num(n(s.ft), 2)], ['Total', `${out.each.slice(0, 12).map((x) => num(x, 2)).join(' + ')}${out.each.length > 12 ? ' + …' : ''} = ${num(out.fte, 2)}`]]} />}
    </Result>
  ) : (
    <Result label="Full-time equivalent" example={!s._touched} value={ok ? num(out.fte, 2) : null} unit="FTE" long
      summary={ok ? `${num(n(s.hours), 2)} hours is ${num(out.percent, 1)}% of a ${num(n(s.ft), 2)}-hour week.` : 'Enter the hours.'}>
      {ok && <Steps rows={[['FTE', `${num(n(s.hours), 2)} ÷ ${num(n(s.ft), 2)} = ${num(out.fte, 4)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
