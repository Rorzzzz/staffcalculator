import { hoursWorked } from '../../lib/calc/time.js';
import { money, num, hm } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, Check, Result, Steps } from './ui.jsx';

export default function Hours() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ start: '09:00', end: '17:30', brk: '30', rate: '', young: false });
  const out = hoursWorked({ start: s.start, end: s.end, breakMins: n(s.brk) || 0, rate: adv ? n(s.rate, { allowZero: false }) : null, young: adv && s.young });
  const ok = out.status === 'ok';
  const msg = { start: 'Enter a start time.', end: 'Enter a finish time.' };
  const inputs = (
    <>
      <Fields>
        <Field label="Start time" type="time" value={s.start} onInput={(v) => set({ start: v })} />
        <Field label="Finish time" sub="Earlier than start = overnight" type="time" value={s.end} onInput={(v) => set({ end: v })} />
        <Field label="Unpaid break" value={s.brk} onInput={(v) => set({ brk: v })} mode="numeric" suffix="mins" width="60px" />
      </Fields>
      {adv && <Field label="Hourly rate" sub="Optional – to work out pay" prefix="£" value={s.rate} onInput={(v) => set({ rate: v })} placeholder="–" width="80px" />}
      {adv && <Check label="Worker is under 18" checked={s.young} onChange={(v) => set({ young: v })} />}
    </>
  );
  const result = (
    <Result label="Hours worked" example={!s._touched} value={ok ? hm(out.hours) : null} long
      summary={ok ? `${num(out.hours)} decimal hours${out.overnight ? ', overnight shift' : ''}.` : out.reason || msg[out.missing]}>
      {ok && out.pay !== null && <div class="r-box">Pay: <b>{money(out.pay)}</b> before tax.</div>}
      {ok && out.breakShort && <div class="r-warn">A shift this long needs at least a {out.breakDue}-minute uninterrupted break by law.</div>}
      {ok && !out.breakShort && out.breakDue > 0 && <div class="r-accent">Legal minimum break for this shift: {out.breakDue} minutes.</div>}
      {ok && <Steps rows={[['Shift length', hm(out.span / 60)], ['Break', `${out.breakMins} mins`], ['Worked', `${hm(out.hours)} (${num(out.hours)} hrs)`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
