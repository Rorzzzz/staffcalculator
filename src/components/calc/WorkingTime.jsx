import { workingTimeAverage } from '../../lib/calc/time.js';
import { num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps, Bars } from './ui.jsx';

export default function WorkingTime() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ mode: 'total', weeks: '17', total: '850', makeUp: '', weekly: Array(17).fill('') });
  const entry = adv ? s.mode : 'total';
  const weeks = entry === 'total' ? (adv ? n(s.weeks, { allowZero: false }) : 17) : 17;
  const hours = entry === 'total' ? n(s.total) : s.weekly.reduce((a, b) => a + (n(b) || 0), 0);
  const out = workingTimeAverage({ hours, makeUp: adv ? n(s.makeUp) || 0 : 0, weeks });
  const ok = out.status === 'ok' && (entry === 'weeks' || n(s.total) !== null);
  const setWeek = (i, v) => { const w = s.weekly.slice(); w[i] = v; set({ weekly: w }); };
  const inputs = (
    <>
      {adv && <Seg label="Enter hours as" options={[['A total', 'total'], ['Week by week', 'weeks']]} value={s.mode} onChange={(v) => set({ mode: v })} />}
      {entry === 'total' ? (
        <Fields>
          {adv && <Field label="Weeks in the reference period" sub="Normally 17, up to 52 by agreement" value={s.weeks} onInput={(v) => set({ weeks: v })} mode="numeric" suffix="weeks" width="60px" />}
          <Field label={adv ? 'Hours worked in that period' : 'Hours worked in the last 17 weeks'} value={s.total} onInput={(v) => set({ total: v })} suffix="hrs" width="70px" />
        </Fields>
      ) : (
        <div class="fields" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))' }}>
          {s.weekly.map((w, i) => <Field key={i} label={'Wk ' + (i + 1)} value={w} onInput={(v) => setWeek(i, v)} placeholder="0" width="56px" />)}
        </div>
      )}
      {adv && <Field label="Make-up hours" sub="Hours worked after the period to replace holiday or sick days" value={s.makeUp} onInput={(v) => set({ makeUp: v })} placeholder="0" suffix="hrs" width="60px" />}
    </>
  );
  const result = (
    <Result label="Average weekly hours" example={!s._touched} value={ok ? num(out.average) : null} unit="hours"
      summary={ok ? `(${num(hours)} + ${num(n(s.makeUp) || 0)}) ÷ ${weeks} weeks.` : 'Enter the hours worked.'}>
      {ok && (out.over
        ? <div class="r-warn">Over the 48-hour average. That’s only allowed if they’ve opted out in writing (or an exception applies).</div>
        : <div class="r-accent">Within the 48-hour limit – {num(out.headroom)} hours to spare over the period.</div>)}
      {ok && <Bars rows={[{ label: 'Average', value: out.average, text: num(out.average, 1) }, { label: 'Limit', value: 48, text: '48' }]} />}
      {ok && <Steps rows={[['A: hours in period', num(hours)], ['B: make-up hours', num(n(s.makeUp) || 0)], ['C: weeks', String(weeks)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
