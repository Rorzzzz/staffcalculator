import { useId } from 'preact/hooks';
import { timesheet } from '../../lib/calc/time.js';
import { money, num, hm } from '../../lib/calc/format.js';
import { useForm, n, Calc, Field, Fields, Seg, Result, Steps } from './ui.jsx';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const blank = { start: '', end: '', brk: '' };
const std = { start: '08:00', end: '16:30', brk: '30' };

function Row({ day, r, onChange }) {
  const id = useId();
  return (
    <div class="field" role="group" aria-labelledby={id} style={{ flexWrap: 'wrap', gap: '4px 8px', padding: '4px 12px' }}>
      <span class="field-label" id={id} style={{ width: '40px' }}>{day}</span>
      <span class="field-input" style={{ flex: '1 1 auto', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '0 6px' }}>
        <input type="time" aria-label={day + ' start'} value={r.start} onInput={(e) => onChange({ start: e.currentTarget.value })} style={{ width: '88px' }} />
        <span aria-hidden="true">–</span>
        <input type="time" aria-label={day + ' finish'} value={r.end} onInput={(e) => onChange({ end: e.currentTarget.value })} style={{ width: '88px' }} />
        <input type="text" inputMode="numeric" aria-label={day + ' break in minutes'} placeholder="0" value={r.brk} onInput={(e) => onChange({ brk: e.currentTarget.value })} style={{ width: '34px' }} />
        <span>min</span>
      </span>
    </div>
  );
}

export default function Timesheet() {
  const [s, set] = useForm({ rows: [std, std, std, std, std, blank, blank], rate: '12', ot: '37.5', mult: 1.5 });
  const out = timesheet({ rows: s.rows.map((r) => ({ start: r.start, end: r.end, breakMins: n(r.brk) || 0 })), rate: n(s.rate, { allowZero: false }), overtimeAfter: n(s.ot, { allowZero: false }), overtimeMultiplier: s.mult });
  const ok = out.status === 'ok';
  const upd = (i, patch) => { const rows = s.rows.slice(); rows[i] = { ...rows[i], ...patch }; set({ rows }); };
  const inputs = (
    <>
      <div>
        <div class="q">Start, finish and unpaid break</div>
        <div class="fields">{DAYS.map((d, i) => <Row key={d} day={d} r={s.rows[i]} onChange={(p) => upd(i, p)} />)}</div>
        <div class="hint">Leave days off blank. A finish earlier than the start counts as overnight.</div>
      </div>
      <Fields>
        <Field label="Hourly rate" sub="Optional" prefix="£" value={s.rate} onInput={(v) => set({ rate: v })} placeholder="–" width="70px" />
        <Field label="Overtime after" sub="Optional" value={s.ot} onInput={(v) => set({ ot: v })} placeholder="–" suffix="hrs" width="60px" />
      </Fields>
      {n(s.ot) > 0 && <Seg label="Overtime rate" small options={[['× 1', 1], ['× 1.25', 1.25], ['× 1.5', 1.5], ['× 2', 2]]} value={s.mult} onChange={(v) => set({ mult: v })} />}
    </>
  );
  const result = (
    <Result label="Total this week" example={!s._touched} value={ok ? hm(out.hours) : null} long
      summary={ok ? `${num(out.hours)} decimal hours${out.otHours ? ` – ${num(out.basicHours)} basic + ${num(out.otHours)} overtime` : ''}.` : 'Enter at least one day.'}>
      {ok && out.pay !== null && <div class="r-box">Pay: <b>{money(out.pay)}</b> before tax.</div>}
      {ok && out.over48 && <div class="r-warn">Over 48 hours this week. That’s allowed if the 17-week average stays at 48 or less (or they’ve opted out).</div>}
      {ok && <Steps title="By day" rows={DAYS.map((d, i) => { const x = out.days[i]; return [d, !x ? '–' : x.status === 'ok' ? hm(x.worked / 60) : 'Check times']; })} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
