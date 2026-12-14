import { calculateHoliday, formatAmount } from '../../lib/calc/holidayCalc.js';
import { MONTHS } from '../../lib/calc/dates.js';
import { useForm, n, Calc, Seg, Field, SelectField, MonthPicker, Result, Steps, Bars } from './ui.jsx';

const plural = (x, base) => base + (x === 1 || (base === 'day' && x < 1) ? '' : 's');

export default function ProRataHoliday() {
  const [s, set] = useForm({ pattern: 'regular', unit: 'days', days: 3, hours: '', period: 'join', month: '3', bankOnTop: false, taken: '', irr: '', ly: '0', lyOpen: false });
  const ly = Number(s.ly);
  const lyEnd = MONTHS[(ly + 11) % 12];
  const lyText = `${MONTHS[ly].slice(0, 3)}–${lyEnd.slice(0, 3)}`;
  const regular = s.pattern === 'regular';
  const hoursMode = s.unit === 'hours';
  const out = calculateHoliday({
    pattern: s.pattern, unit: s.unit, daysPerWeek: s.days, hoursPerWeek: n(s.hours, { allowZero: false }),
    period: s.period, leaveYearStart: ly, monthIndex: s.month === '' ? undefined : Number(s.month),
    alreadyTaken: n(s.taken) ?? undefined, irregularHours: n(s.irr, { allowZero: false }),
  });
  const ok = out.status === 'ok';
  const m = Number(s.month);
  const prompts = { irregularHours: 'Enter the hours they worked this pay period.', monthIndex: s.period === 'join' ? 'Choose the month they start.' : 'Choose the month they leave.', hoursPerWeek: 'Enter the hours they work each week.' };
  const periodText = s.period === 'full' ? 'for a full leave year' : s.period === 'join' ? `from 1 ${MONTHS[m]} to the end of ${lyEnd}` : `from 1 ${MONTHS[ly]} to the end of ${MONTHS[m]}`;

  let summary = '', context = '', steps = [], unitLabel = '', takenLine = '';
  if (!ok) summary = prompts[out.missing] || '';
  else if (!regular) {
    unitLabel = plural(out.value, 'hour');
    summary = `12.07% of ${n(s.irr)} hours worked this pay period.`;
    context = 'Add this to their running holiday balance.';
  } else {
    unitLabel = plural(out.value, out.unit === 'hours' ? 'hour' : 'day');
    const u = out.unit;
    summary = hoursMode ? `${n(s.hours)} hours a week over ${s.days} day${s.days > 1 ? 's' : ''}, ${periodText}.` : `${s.days} day${s.days > 1 ? 's' : ''} a week, ${periodText}.`;
    context = `That’s ${out.weeksOfWork} weeks of their normal working week.`;
    steps = [
      ['Full-year entitlement', `${Math.round(out.fullYear * 10) / 10} ${u}`],
      ['Months in leave year', `${out.months} of 12 (${lyText})`],
      ['Before rounding', `${Math.round(out.beforeRounding * 100) / 100} ${u}`],
      ['Rounded', `Up to nearest ½ ${u === 'hours' ? 'hour' : 'day'}`],
    ];
    if (out.remaining !== null) {
      takenLine = out.remaining >= 0
        ? `${formatAmount(out.remaining)} ${plural(out.remaining, u === 'hours' ? 'hour' : 'day')} still to take or be paid for.`
        : `They’ve taken ${formatAmount(-out.remaining)} ${plural(-out.remaining, u === 'hours' ? 'hour' : 'day')} more than they’ve built up.`;
    }
  }
  const value = ok ? formatAmount(out.value) : null;
  const label = regular ? 'Holiday entitlement' : 'Holiday built up';

  const inputs = (
    <>
      <Seg label="Working pattern" options={[['Regular hours', 'regular'], ['Irregular hours', 'irregular']]} value={s.pattern} onChange={(v) => set({ pattern: v })} />
      {regular ? (
        <>
          <div class="row2">
            <div style={{ flex: '3 1 240px' }}><Seg label="Days worked per week" options={[1, 2, 3, 4, 5, 6].map((d) => [d, d, d + (d === 1 ? ' day' : ' days')])} value={s.days} onChange={(v) => set({ days: v })} /></div>
            <div style={{ flex: '2 1 150px' }}><Seg label="Show holiday in" options={[['Days', 'days'], ['Hours', 'hours']]} value={s.unit} onChange={(v) => set({ unit: v })} /></div>
          </div>
          {hoursMode && <Field label="Hours worked per week" value={s.hours} onInput={(v) => set({ hours: v })} placeholder="e.g. 22.5" suffix="hrs" width="90px" />}
          <Seg label="Which part of the leave year?" options={[['Full year', 'full'], ['Joining', 'join'], ['Leaving', 'leave']]} value={s.period} onChange={(v) => set({ period: v })} />
          {s.period !== 'full' && <MonthPicker label={s.period === 'join' ? 'Which month do they start? (on the 1st)' : 'Which month do they leave? (at the end)'} value={s.month} onChange={(v) => set({ month: v })} start={ly} />}
          {s.period === 'leave' && <Field label="Holiday already taken this year" value={s.taken} onInput={(v) => set({ taken: v })} placeholder="0" suffix={hoursMode ? 'hours' : 'days'} width="70px" />}
          <div>
            <Seg label="Bank holidays" small options={[['Included', false], ['On top', true]]} value={s.bankOnTop} onChange={(v) => set({ bankOnTop: v })} />
            <div class="hint">{s.bankOnTop ? 'Plus any bank holidays the contract gives on top. ' : 'Bank holidays come out of this total. '}Leave year: {lyText}. <button type="button" class="linkbtn" aria-expanded={s.lyOpen ? 'true' : 'false'} onClick={() => set({ lyOpen: !s.lyOpen })}>Change leave year</button></div>
            {s.lyOpen && (
              <div style={{ marginTop: '12px', maxWidth: '260px' }}>
                <SelectField label="Leave year starts on the 1st of" value={s.ly} onChange={(v) => set({ ly: v })} options={MONTHS.map((mm, i) => [mm, String(i)])} />
                <div class="hint">Check the contract – April and January are most common. For exact start and end dates, use the <a href="/holiday-accrual-calculator">holiday accrual calculator</a>.</div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Field label="Hours worked this pay period" value={s.irr} onInput={(v) => set({ irr: v })} placeholder="e.g. 33" suffix="hrs" width="80px" />
          <div class="hint" style={{ marginTop: 0, fontSize: '14px' }}>For irregular-hours and part-year workers in leave years starting from 1 April 2024. Holiday builds up at 12.07% of the hours worked each pay period.</div>
        </div>
      )}
    </>
  );

  const ftValue = ok && regular && !hoursMode ? out.fullTimeComparison : null;
  const result = (
    <Result label={label} example={!s._touched} value={value} unit={unitLabel} summary={summary}
      copyText={ok ? `${label}: ${value} ${unitLabel}. ${summary}` : ''}>
      {ok && regular && out.capped && <div class="r-warn">Capped at the 28-day statutory maximum.</div>}
      {ok && !regular && out.exact !== out.value && <div class="r-exact">Exact figure: {out.exact} hours. GOV.UK says to round up to the nearest hour when the part-hour is 0.5 or more.</div>}
      {ftValue !== null && <Bars rows={[{ label: 'Them', value: out.value, text: value }, { label: 'Full-time', value: ftValue, text: formatAmount(ftValue) }]} />}
      {context && <div class="r-accent">{context}</div>}
      {takenLine && <div class="r-box">{takenLine}</div>}
      {ok && regular && <Steps rows={steps} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
