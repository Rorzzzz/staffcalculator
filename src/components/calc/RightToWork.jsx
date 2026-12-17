import { rightToWorkDates } from '../../lib/calc/sponsor.js';
import { formatDate, daysBetween } from '../../lib/calc/dates.js';
import { todayISO } from '../../data/rates.js';
import { useForm, useMode, Calc, Seg, Field, Check, Result, Steps } from './ui.jsx';

const STATUS = [
  ['Time-limited', 'limited', 'Visa or other permission with an end date'],
  ['PVN', 'pvn', 'Positive Verification Notice from the Employer Checking Service'],
  ['No time limit', 'unlimited', 'British or Irish, settled status, EU Settlement Scheme status'],
];

export default function RightToWork() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ status: 'limited', expiry: '2027-03-31', pvn: '2026-12-01', pending: false });
  const status = adv ? s.status : (s.status === 'pvn' ? 'limited' : s.status);
  const out = rightToWorkDates({ status, expiry: s.expiry, pvnDate: s.pvn, pending: adv && s.pending });
  const ok = out.status === 'ok';
  const due = ok && !out.none ? out.checkBy : null;
  const left = due ? daysBetween(todayISO(), due) : null;
  const inputs = (
    <>
      <Seg label="Their right to work" options={adv ? STATUS : STATUS.filter((x) => x[1] !== 'pvn')} value={status} onChange={(v) => set({ status: v })} />
      {status === 'limited' && <Field label="Permission ends" sub="The date on their online check result or document" type="date" value={s.expiry} onInput={(v) => set({ expiry: v })} />}
      {status === 'pvn' && <Field label="Date on the PVN" type="date" value={s.pvn} onInput={(v) => set({ pvn: v })} />}
      {adv && status === 'limited' && <Check label="They’ll have applied to extend before it ends (in-time application or appeal pending)" checked={s.pending} onChange={(v) => set({ pending: v })} />}
    </>
  );
  const result = out.none ? (
    <Result label="Follow-up check" example={!s._touched} value="Not needed" long
      summary="No follow-up check is needed if your first check showed British or Irish citizenship, settled status or EU Settlement Scheme status. Keep a copy of that check for as long as they work for you and 2 years after." />
  ) : (
    <Result label="Re-check right to work by" example={!s._touched} value={ok ? formatDate(out.checkBy, { short: true }) : null} long
      summary={ok ? (out.type === 'pvn' ? `The PVN protects you for 6 months, until ${formatDate(out.excuseEnds)}. Do a follow-up check before then.` : `Do a follow-up check on or before ${formatDate(out.checkBy, { weekday: true })}, the day their permission ends, if you want to keep employing them.`) : (status === 'pvn' ? 'Enter the date on the PVN.' : 'Enter the date their permission ends.')}>
      {ok && left !== null && left < 0 && <div class="r-warn">This date has passed. Without a follow-up check you no longer have protection from a civil penalty if they don’t have the right to work.</div>}
      {ok && left !== null && left >= 0 && left <= 1500 && <div class="r-accent">{left === 0 ? 'That’s today.' : `${left} calendar ${left === 1 ? 'day' : 'days'} from today.`}</div>}
      {ok && out.graceEnds && <div class="hint">If they’ve applied in time and the application is still pending when permission ends, your protection carries on until {formatDate(out.graceEnds)} (28 days). Use that time to get a Positive Verification Notice from the Employer Checking Service.</div>}
      {ok && <Steps rows={[
        out.type === 'limited' && ['Permission ends', formatDate(out.checkBy)],
        out.type === 'pvn' && ['PVN protection ends', formatDate(out.excuseEnds)],
        ['Suggested reminder', out.reminders.map((d) => formatDate(d, { short: true })).join(' and ')],
        out.graceEnds && ['28-day period ends', formatDate(out.graceEnds)],
      ]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
