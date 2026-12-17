import { skilledWorkerSalary } from '../../lib/calc/sponsor.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Fields, SelectField, Check, Result, Steps } from './ui.jsx';

const OPTIONS = [
  ['Standard', 'standard'],
  ['New entrant (under 26, trainee, recent student)', 'newEntrant'],
  ['Immigration Salary List job', 'isl'],
  ['PhD relevant to the job', 'phd'],
  ['PhD in a STEM subject relevant to the job', 'stemPhd'],
  ['Listed health or education job', 'healthEducation'],
];

export default function SkilledWorkerSalary() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ salary: '42000', hours: '37.5', going: '38000', option: 'standard', legacy: false });
  const option = adv ? s.option : 'standard';
  const legacy = adv ? s.legacy : false;
  const out = skilledWorkerSalary({ salary: n(s.salary, { allowZero: false }), hours: n(s.hours, { allowZero: false }), goingRate: n(s.going, { allowZero: false }), option, legacy });
  const ok = out.status === 'ok';
  const msg = { salary: 'Enter the yearly salary.', hours: 'Enter the weekly hours on the CoS.', goingRate: 'Enter the going rate for the occupation code.' };
  const pct = ok && out.pct < 1 ? `${Math.round(out.pct * 100)}% of ` : '';
  const inputs = (
    <>
      <Field label="Guaranteed basic salary" sub="A year, before tax. Leave out overtime, bonuses and allowances" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      <Fields>
        <Field label="Weekly hours" sub="As on the CoS" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="60px" />
        <Field label={option === 'healthEducation' ? 'Going rate for these hours' : 'Going rate'} sub={option === 'healthEducation' ? 'From Appendix Skilled Occupations, already set for their hours' : 'For the occupation code, from Appendix Skilled Occupations (37.5-hour week)'} prefix="£" value={s.going} onInput={(v) => set({ going: v })} width="100px" />
      </Fields>
      {adv && <SelectField label="Salary option" value={s.option} onChange={(v) => set({ option: v })} options={OPTIONS} />}
      {adv && <Check label="First sponsored before 4 April 2024 and continuously since, or a Health and Care ASHE salary job (lower thresholds)" checked={s.legacy} onChange={(v) => set({ legacy: v })} />}
    </>
  );
  const result = (
    <Result label="Salary requirement" example={!s._touched} value={ok ? (out.meets ? 'Meets it' : 'Below it') : null} long
      summary={ok ? (out.meets ? `${money(n(s.salary), { auto: true })} meets both the ${money(out.general, { auto: true })} general threshold and ${pct}the going rate for ${num(n(s.hours), 2)} hours a week.` : `To meet both rules at ${num(n(s.hours), 2)} hours a week, the salary needs to be at least ${money(out.needed, { auto: true })}: ${money(out.shortfall, { auto: true })} more.`) : msg[out.missing]}>
      {ok && !out.meets && <div class="r-warn">If this is a pay cut or a change of hours for someone you already sponsor, you must stop sponsoring them unless an exception applies, and report it through the SMS within 10 working days.</div>}
      {ok && out.capped && <div class="hint">Only the first 48 hours a week count towards the general threshold, but all {num(n(s.hours), 2)} hours count when checking the going rate.</div>}
      {ok && out.hourly < out.nmw && <div class="r-warn">{money(out.hourly)} an hour is below the National Living Wage ({money(out.nmw)} for 21 and over).</div>}
      {ok && <Steps rows={[
        ['Hourly rate', `${money(n(s.salary), { auto: true })} ÷ (${num(n(s.hours), 2)} × 52) = ${money(out.hourly)}`],
        ['General threshold', `${money(out.general, { auto: true })} a year${out.capped ? ` (salary counted for 48 hours: ${money(out.salaryForGeneral, { auto: true })})` : ''} ${out.meetsGeneral ? '✓' : '✗'}`],
        out.prorate && ['Going rate for their hours', `${money(n(s.going), { auto: true })} × ${num(n(s.hours), 2)} ÷ 37.5 = ${money(out.goingForHours, { auto: true })}`],
        out.pct < 1 && ['Going rate needed', `${Math.round(out.pct * 100)}% = ${money(out.goingNeeded, { auto: true })}`],
        ['Going rate test', `${money(out.goingNeeded, { auto: true })} ${out.meetsGoing ? '✓' : '✗'}`],
      ]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
