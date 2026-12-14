import { toil } from '../../lib/calc/holiday.js';
import { num, hm } from '../../lib/calc/format.js';
import { useForm, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function Toil() {
  const [s, set] = useForm({ hours: '6', mult: 1.5, taken: '4', day: '7.5' });
  const out = toil({ overtimeHours: n(s.hours), multiplier: s.mult, takenHours: n(s.taken) || 0, hoursPerDay: n(s.day, { allowZero: false }) });
  const ok = out.status === 'ok' && n(s.hours) !== null;
  const inputs = (
    <>
      <Field label="Extra hours worked" value={s.hours} onInput={(v) => set({ hours: v })} placeholder="e.g. 6" suffix="hrs" width="70px" />
      <Seg label="TOIL rate" options={[['Hour for hour', 1], ['× 1.5', 1.5], ['× 2', 2]]} value={s.mult} onChange={(v) => set({ mult: v })} />
      <Fields>
        <Field label="TOIL already taken" value={s.taken} onInput={(v) => set({ taken: v })} suffix="hrs" width="70px" />
        <Field label="Hours in a normal day" sub="To show the balance in days" value={s.day} onInput={(v) => set({ day: v })} suffix="hrs" width="70px" />
      </Fields>
    </>
  );
  const result = (
    <Result label="TOIL balance" example={!s._touched} value={ok ? num(out.balance) : null} unit="hours"
      summary={ok ? `${num(n(s.hours))} extra hours × ${s.mult} = ${num(out.earned)} hours earned, minus ${num(n(s.taken) || 0)} taken.` : 'Enter the extra hours worked.'}>
      {ok && out.days !== null && <div class="r-accent">That’s {num(out.days)} days ({hm(out.balance)}).</div>}
      {ok && out.balance < 0 && <div class="r-warn">More TOIL has been taken than earned.</div>}
      {ok && <Steps rows={[['Earned', `${num(out.earned)} hrs`], ['Taken', `${num(n(s.taken) || 0)} hrs`], ['Balance', `${num(out.balance)} hrs`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
