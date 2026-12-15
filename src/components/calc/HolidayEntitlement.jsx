import { fullYearEntitlement } from '../../lib/calc/holiday.js';
import { formatAmount, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps, Bars } from './ui.jsx';

export default function HolidayEntitlement() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ days: 5, partDays: '', unit: 'days', hours: '37.5', extra: '' });
  const d = (adv ? n(s.partDays, { allowZero: false }) : null) ?? s.days;
  const h = n(s.hours, { allowZero: false });
  const out = fullYearEntitlement({ daysPerWeek: d, hoursPerWeek: s.unit === 'hours' ? h : null });
  const extra = adv ? n(s.extra) || 0 : 0;
  let value = null, unit = '', summary = '', steps = [];
  const badDays = adv && s.partDays && !(d > 0 && d <= 7);
  if (badDays) summary = 'Enter days per week between 0.5 and 7.';
  else if (s.unit === 'hours' && !h) summary = 'Enter the hours they work each week.';
  else if (out.status === 'ok') {
    const hoursPerDay = s.unit === 'hours' ? h / d : null;
    const stat = s.unit === 'hours' ? out.hours : out.days;
    const total = stat + (s.unit === 'hours' ? extra * hoursPerDay : extra);
    value = formatAmount(Math.round(total * 100) / 100);
    unit = s.unit === 'hours' ? 'hours' : (total === 1 ? 'day' : 'days');
    summary = `${num(d)} day${d === 1 ? '' : 's'} a week${s.unit === 'hours' ? `, ${num(h)} hours a week` : ''}, for a full leave year.`;
    steps = [
      ['Statutory (5.6 weeks)', `${num(stat)} ${s.unit}`],
      extra ? ['Extra contractual leave', `${num(s.unit === 'hours' ? extra * hoursPerDay : extra)} ${s.unit}`] : null,
      ['Weeks of their working week', `${num(out.weeks)} weeks`],
      s.unit === 'hours' ? ['Equivalent in days', `${num(out.days)} days`] : ['Equivalent in weeks', `${num(out.days / d)} weeks`],
    ];
  }
  const inputs = (
    <>
      <Seg label="Days worked per week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + (x === 1 ? ' day' : ' days')])} value={adv && s.partDays ? null : s.days} onChange={(v) => set({ days: v, partDays: '' })} />
      {adv && <Field label="Or part days" sub="e.g. 2.5 or 4.5 days" value={s.partDays} onInput={(v) => set({ partDays: v })} placeholder="–" suffix="days" width="70px" error={badDays ? 'Between 0.5 and 7 days.' : ''} />}
      <Seg label="Show holiday in" options={[['Days', 'days'], ['Hours', 'hours']]} value={s.unit} onChange={(v) => set({ unit: v })} />
      <Fields>
        {s.unit === 'hours' && <Field label="Hours worked per week" value={s.hours} onInput={(v) => set({ hours: v })} placeholder="e.g. 37.5" suffix="hrs" width="80px" />}
        {adv && <Field label="Extra days in the contract" sub="On top of statutory leave (optional)" value={s.extra} onInput={(v) => set({ extra: v })} placeholder="0" suffix="days" width="60px" />}
      </Fields>
      <div class="hint" style={{ marginTop: '-12px' }}>For regular hours. Starting or leaving part-way? Use the <a href="/pro-rata-holiday-calculator">pro rata holiday calculator</a>. Zero-hours? Use the <a href="/irregular-hours-holiday-calculator">12.07% calculator</a>.</div>
    </>
  );
  const result = (
    <Result label="Holiday entitlement a year" example={!s._touched} value={value} unit={unit} summary={summary}>
      {out.status === 'ok' && out.capped && !badDays && <div class="r-warn">Capped at the 28-day statutory maximum.</div>}
      {value && s.unit === 'days' && <Bars rows={[{ label: 'Them', value: out.days, text: num(out.days) }, { label: 'Full-time', value: 28, text: '28' }]} />}
      {value && <div class="r-accent">Bank holidays can be included in this total or given on top – check the contract.</div>}
      {value && <Steps rows={steps} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
