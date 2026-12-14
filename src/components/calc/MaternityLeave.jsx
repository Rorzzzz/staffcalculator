import { maternityLeave } from '../../lib/calc/family.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, Calc, Field, Fields, Result, Steps } from './ui.jsx';

const f = (d) => formatDate(d, { weekday: true, short: true });

export default function MaternityLeave() {
  const [s, set] = useForm({ due: '2027-06-16', start: '' });
  const out = maternityLeave({ due: s.due, leaveStart: s.start || null });
  const ok = out.status === 'ok';
  const start = ok ? (out.leaveStart || null) : null;
  const inputs = (
    <>
      <Fields>
        <Field label="Baby’s due date" type="date" value={s.due} onInput={(v) => set({ due: v })} />
        <Field label="Leave starts" sub="Optional – to see end dates" type="date" value={s.start} onInput={(v) => set({ start: v })} />
      </Fields>
    </>
  );
  const result = (
    <Result label={start ? 'Back at work on' : 'Earliest leave can start'} example={!s._touched}
      value={ok ? formatDate(start ? out.returnDate : out.earliestLeave, { short: true }) : null} long
      summary={ok ? (start ? `After 52 weeks’ leave from ${formatDate(out.leaveStart)}.` : `11 weeks before the expected week of childbirth (${formatDate(out.ewc)}).`) : 'Enter the due date.'}
      copyText={ok ? `Maternity leave key dates (due ${formatDate(s.due)}): qualifying week ${formatDate(out.qwStart)} – ${formatDate(out.qwEnd)}; tell employer by ${formatDate(out.noticeBy)}; earliest start ${formatDate(out.earliestLeave)}${start ? `; pay ends ${formatDate(out.payEnd)}; return ${formatDate(out.returnDate)}` : ''}.` : ''}>
      {ok && out.tooEarly && <div class="r-warn">That start date is earlier than allowed – the earliest is {formatDate(out.earliestLeave)}.</div>}
      {ok && <Steps title="Key dates" rows={[
        ['Expected week of childbirth', f(out.ewc)],
        ['Qualifying week', `${f(out.qwStart)} – ${f(out.qwEnd)}`],
        ['Tell your employer by', f(out.noticeBy)],
        ['Earliest leave start', f(out.earliestLeave)],
        ['Auto-start if off sick from', f(out.autoStartFrom)],
        start && ['Ordinary leave ends', f(out.omlEnd)],
        start && ['Additional leave', `${f(out.amlStart)} – ${f(out.amlEnd)}`],
        start && ['Maternity pay ends (39 weeks)', f(out.payEnd)],
        start && ['Return to work', f(out.returnDate)],
      ]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
