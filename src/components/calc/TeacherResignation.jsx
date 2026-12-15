import { teacherResignation } from '../../lib/calc/sector.js';
import { todayISO } from '../../data/rates.js';
import { formatDate } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Seg, Field, Result, Steps } from './ui.jsx';

const TERM = { autumn: 'end of the autumn term', spring: 'end of the spring term', summer: 'end of the summer term' };

export default function TeacherResignation() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ date: todayISO(), role: 'teacher', months: '' });
  const out = teacherResignation({ date: s.date, role: s.role, months: adv ? n(s.months) : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Date you’ll hand in your notice" type="date" value={s.date} onInput={(v) => set({ date: v })} />
      <Seg label="Your role" options={[['Teacher', 'teacher'], ['Headteacher', 'head']]} value={s.role} onChange={(v) => set({ role: v })} />
      {adv && <Field label="Notice in your contract, if different" sub="Academies and independent schools" value={s.months} onInput={(v) => set({ months: v })} placeholder="0" suffix="months" width="55px" />}
    </>
  );
  const result = (
    <Result label="You can leave on" example={!s._touched} value={ok ? formatDate(out.next.leave) : null} long
      summary={ok ? `Resign by ${formatDate(out.next.deadline)} (${out.next.daysLeft} days away) to leave at the ${TERM[out.next.term]}.` : 'Pick a date.'}>
      {ok && (
        <Steps title="Next resignation dates" rows={out.upcoming.map((x) => [`Resign by ${formatDate(x.deadline)}`, `leave ${formatDate(x.leave)}`])} />
      )}
      {ok && out.contract && <div class="r-accent">With {n(s.months)} months’ notice from {formatDate(s.date)}, the earliest leaving date is {formatDate(out.contract)} – check whether your contract also ties leaving to the end of a term.</div>}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
