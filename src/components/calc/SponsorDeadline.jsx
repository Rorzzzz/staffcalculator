import { sponsorDeadline } from '../../lib/calc/sponsor.js';
import { formatDate, daysBetween } from '../../lib/calc/dates.js';
import { todayISO } from '../../data/rates.js';
import { useForm, useMode, Calc, Seg, SelectField, Field, Result, Steps } from './ui.jsx';
import { REGIONS } from './BankHoliday.jsx';

const EVENTS = [
  ['A change to a sponsored worker (pay cut, duties, location, stopping sponsorship)', 'worker'],
  ['Worker absent without permission', 'absence'],
  ['Worker hasn’t started within 28 days', 'nostart'],
  ['A change to your organisation', 'org'],
];
const DATE_LABEL = { worker: 'Date of the change', absence: 'First day of absence', nostart: 'Latest of: CoS start date, eVisa valid-from date, date permission was granted', org: 'Date you became aware of the change' };

export default function SponsorDeadline() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ event: 'worker', date: '2026-12-18', region: 'england-and-wales' });
  const region = adv ? s.region : 'england-and-wales';
  const out = sponsorDeadline({ event: s.event, date: s.date, region });
  const ok = out.status === 'ok';
  const left = ok ? daysBetween(todayISO(), out.reportBy) : null;
  const inputs = (
    <>
      <SelectField label="What happened" options={EVENTS} value={s.event} onChange={(v) => set({ event: v })} />
      <Field label={s.event === 'nostart' ? 'Start from' : DATE_LABEL[s.event]} sub={s.event === 'nostart' ? DATE_LABEL.nostart : undefined} type="date" value={s.date} onInput={(v) => set({ date: v })} />
      {adv && <Seg label="UK bank holidays for" options={REGIONS} value={s.region} onChange={(v) => set({ region: v })} />}
    </>
  );
  const result = (
    <Result label="Report by" example={!s._touched} value={ok ? formatDate(out.reportBy, { short: true }) : null} long
      summary={ok ? `${formatDate(out.reportBy, { weekday: true })}: ${out.days} working days after ${formatDate(out.trigger)}${s.event === 'absence' ? ', the 10th working day of absence' : s.event === 'nostart' ? ', the end of the 28-day period' : ''}. Report through the Sponsor Management System (SMS).` : 'Enter a date.'}>
      {ok && left !== null && left >= 0 && left <= 400 && <div class="r-accent">{left === 0 ? 'That’s today.' : `${left} calendar ${left === 1 ? 'day' : 'days'} from today.`}</div>}
      {ok && left !== null && left < 0 && <div class="r-warn">This deadline has passed. Report as soon as possible and keep a note of why it was late.</div>}
      {ok && s.event === 'absence' && <div class="hint">Only report if the worker is still away after {formatDate(out.tenthDay)}: the duty starts when the absence passes 10 consecutive working days. Report it even if you plan to keep sponsoring them.</div>}
      {ok && s.event === 'nostart' && <div class="hint">If they haven’t started by {formatDate(out.periodEnds)}, either report the new start date and the reason for the delay, or stop sponsoring them.</div>}
      {ok && <Steps rows={[
        s.event === 'absence' && ['10th working day of absence', formatDate(out.tenthDay)],
        s.event === 'nostart' && ['28-day period ends', formatDate(out.periodEnds)],
        ['Time limit', `${out.days} working days`],
        ['Working days skip', `Weekends and ${REGIONS.find((r) => r[1] === region)[0]} bank holidays`],
        ['Report by', formatDate(out.reportBy, { weekday: true })],
      ]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
