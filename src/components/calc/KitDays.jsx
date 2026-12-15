import { kitDays } from '../../lib/calc/leave2.js';
import { money, num, plural } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function KitDays() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ leave: 'maternity', days: '3', pay: '120', used: '', method: 'top', stat: '194.32', perWeek: '' });
  const method = adv ? s.method : 'top';
  const out = kitDays({ days: n(s.days), dayPay: n(s.pay), leave: s.leave, usedDays: n(s.used) || 0, method, statPayWeekly: n(s.stat, { allowZero: false }), kitDaysThatWeek: n(s.perWeek, { allowZero: false }) });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Seg label="Type of leave" options={[['Maternity / adoption', 'maternity', 'Maternity or adoption leave'], ['Shared parental', 'shared', 'Shared parental leave']]} value={s.leave} onChange={(v) => set({ leave: v })} />
      <Fields>
        <Field label="Days worked" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
        <Field label="Normal pay for a day" sub="Before tax" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} width="80px" />
      </Fields>
      <Field label="Days already used" sub={`Out of ${s.leave === 'shared' ? 20 : 10}`} value={s.used} onInput={(v) => set({ used: v })} placeholder="0" suffix="days" width="60px" />
      {adv && <Seg label="How the employer pays" options={[['On top of statutory pay', 'top'], ['Statutory pay counts', 'offset', 'Statutory pay for the week counts towards it']]} value={s.method} onChange={(v) => set({ method: v })} />}
      {adv && method === 'offset' && (
        <Fields>
          <Field label="Statutory pay that week" prefix="£" value={s.stat} onInput={(v) => set({ stat: v })} width="80px" />
          <Field label="KIT days in one week" sub="If spread over several weeks" value={s.perWeek} onInput={(v) => set({ perWeek: v })} placeholder={s.days} suffix="days" width="60px" />
        </Fields>
      )}
    </>
  );
  const result = (
    <Result label="Extra pay for KIT days" example={!s._touched} value={ok ? money(out.extra) : null} long
      summary={ok ? `${num(out.counted, 0)} ${plural(out.counted, 'day')} × ${money(n(s.pay))}${method === 'offset' ? ', less the statutory pay already paid for those weeks' : ' on top of statutory pay'}.` : 'Enter the days and a day’s pay.'}>
      {ok && out.over > 0 && <div class="r-warn">{num(out.over, 0)} {plural(out.over, 'day')} go over the {out.limit}-day limit. Work beyond the limit can mean losing a week of statutory pay for each week it happens in.</div>}
      {ok && <div class="hint">{num(out.allowed - out.counted, 0)} of {out.limit} days left after this. A part day counts as a full KIT day.</div>}
      {ok && <Steps rows={[['Days counted', `${num(out.counted, 0)} of ${num(out.allowed, 0)} left`], ['Gross for the days', money(out.gross)], method === 'offset' && ['Less statutory pay', `${money(out.gross)} − statutory pay = ${money(out.extra)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
