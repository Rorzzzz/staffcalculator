// Holiday request form: fill in online (working days counted for you) or print a blank copy.
import { useState } from 'preact/hooks';
import { workingDays } from '../../lib/calc/time.js';
import { formatDate, addDays } from '../../lib/calc/dates.js';
import { Field, Fields, SelectField, Weekdays, Check } from '../calc/ui.jsx';

const NATIONS = [['England and Wales', 'england-and-wales'], ['Scotland', 'scotland'], ['Northern Ireland', 'northern-ireland']];

function Line({ label, value, tall }) {
  return (
    <div class={'tpl-line' + (tall ? ' tall' : '')}>
      <span class="tpl-k">{label}</span>
      <span class="tpl-v">{value || ' '}</span>
    </div>
  );
}

export default function HolidayRequest() {
  const [s, setS] = useState({ name: '', role: '', manager: '', from: '', to: '', region: 'england-and-wales', days: [1, 2, 3, 4, 5], half: '', notes: '', bhInAllowance: false, blank: false });
  const set = (p) => setS((o) => ({ ...o, ...p }));
  const wd = s.from && s.to ? workingDays({ start: s.from, end: s.to, workDays: s.days, region: s.region, skipBankHolidays: !s.bhInAllowance }) : null;
  const ok = wd && wd.status === 'ok';
  const halfDays = Math.min(2, Math.max(0, Number(s.half) || 0));
  const total = ok ? Math.max(0, wd.count - halfDays * 0.5) : null;
  // GOV.UK booking-time-off rule: notice at least twice the leave, plus 1 day (unless the contract says otherwise).
  const noticeDays = total ? Math.ceil(total) * 2 + 1 : 0;
  const noticeBy = total ? addDays(s.from, -noticeDays) : null;
  const b = s.blank;
  const print = (blank) => { set({ blank }); setTimeout(() => { window.print(); }, 50); };

  return (
    <div class="tpl">
      <div class="tpl-controls calc-inputs">
        <Fields>
          <Field label="Employee name" type="text" mode="text" value={s.name} onInput={(v) => set({ name: v })} width="180px" />
          <Field label="Job title or team" type="text" mode="text" value={s.role} onInput={(v) => set({ role: v })} width="180px" />
          <Field label="Manager" type="text" mode="text" value={s.manager} onInput={(v) => set({ manager: v })} width="180px" />
        </Fields>
        <Fields>
          <Field label="First day off" type="date" value={s.from} onInput={(v) => set({ from: v })} />
          <Field label="Last day off" type="date" value={s.to} onInput={(v) => set({ to: v })} />
          <Field label="Half days" sub="0, 1 or 2" value={s.half} onInput={(v) => set({ half: v })} placeholder="0" width="40px" />
        </Fields>
        <Weekdays label="Days you normally work" value={s.days} onChange={(v) => set({ days: v })} />
        <SelectField label="Bank holidays for" value={s.region} onChange={(v) => set({ region: v })} options={NATIONS} />
        <Check label="Bank holidays come out of my holiday allowance" checked={s.bhInAllowance} onChange={(v) => set({ bhInAllowance: v })} />
        <Field label="Notes" sub="Optional" type="text" mode="text" value={s.notes} onInput={(v) => set({ notes: v })} width="220px" />
        {wd && wd.status === 'invalid' && <div class="r-warn">{wd.reason}</div>}
        {ok && wd.skipped.length > 0 && <div class="hint">Bank holidays skipped: {wd.skipped.map((x) => formatDate(x.date, { short: true })).join(', ')}.</div>}
        {total > 0 && <div class="hint">Legal minimum notice, unless the contract says otherwise: {noticeDays} days, so ask by <strong>{formatDate(noticeBy)}</strong>.</div>}
        <div class="tpl-buttons">
          <button type="button" class="btn btn-accent" onClick={() => print(false)}>Print or save as PDF</button>
          <button type="button" class="btn tpl-btn-2" onClick={() => print(true)}>Print a blank form</button>
        </div>
      </div>

      <article class="tpl-sheet" aria-label="Holiday request form preview">
        <h2 class="tpl-title">Holiday request form</h2>
        <div class="tpl-sec">Employee</div>
        <Line label="Name" value={b ? '' : s.name} />
        <Line label="Job title / team" value={b ? '' : s.role} />
        <Line label="Manager" value={b ? '' : s.manager} />
        <div class="tpl-sec">Holiday requested</div>
        <Line label="First day off" value={b || !s.from ? '' : formatDate(s.from)} />
        <Line label="Last day off" value={b || !s.to ? '' : formatDate(s.to)} />
        <Line label="Working days requested" value={b || total === null ? '' : String(total).replace('.5', '½') + (halfDays ? ` (including ${halfDays} half day${halfDays > 1 ? 's' : ''})` : '')} />
        <Line label="Notes" value={b ? '' : s.notes} tall />
        <Line label="Employee signature and date" value="" />
        <div class="tpl-sec">Manager’s decision</div>
        <div class="tpl-boxes"><span>☐ Approved</span><span>☐ Not approved</span></div>
        <Line label="Reason if not approved" value="" tall />
        <Line label="Holiday left after this request" value="" />
        <Line label="Manager signature and date" value="" />
        <p class="tpl-foot">Free template from staffcalculator.co.uk/holiday-request-form · Guidance only – not legal advice.</p>
      </article>
    </div>
  );
}
