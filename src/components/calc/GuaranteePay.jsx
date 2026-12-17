import { guaranteePay } from '../../lib/calc/hr.js';
import { money, num, plural } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function GuaranteePay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ day: '96', days: '5', dpw: 5, used: '', region: 'gb' });
  const out = guaranteePay({ dayPay: n(s.day, { allowZero: false }), worklessDays: n(s.days), daysPerWeek: adv ? s.dpw : 5, usedDays: adv ? n(s.used) || 0 : 0, region: s.region });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Normal pay for a day" sub="Before tax" prefix="£" value={s.day} onInput={(v) => set({ day: v })} width="80px" />
      <Seg label="Where you work" options={[['Great Britain', 'gb'], ['Northern Ireland', 'ni']]} value={s.region} onChange={(v) => set({ region: v })} small />
      <Field label="Workless days" sub="Days laid off with no work, in this 3-month period" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
      {adv && <Seg label="Days normally worked a week" options={[1, 2, 3, 4, 5, 6, 7].map((x) => [x, x, x + ' days'])} value={s.dpw} onChange={(v) => set({ dpw: v })} />}
      {adv && <Field label="Guarantee days already paid" sub="In the same 3 months" value={s.used} onInput={(v) => set({ used: v })} placeholder="0" suffix="days" width="60px" />}
    </>
  );
  const result = (
    <Result label="Statutory guarantee pay" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? `${out.paidDays} ${plural(out.paidDays, 'day')} at ${money(out.perDay)} a day. The most for any 3 months is ${out.maxDays} days.` : 'Enter a day’s pay and the workless days.'}>
      {ok && out.capped && <div class="r-accent">A day’s pay is over the {money(out.rate.guaranteeDay)} daily limit, so the limit applies.</div>}
      {ok && out.unpaidDays > 0 && <div class="r-warn">{num(out.unpaidDays, 0)} {plural(out.unpaidDays, 'day')} go over the limit for this 3-month period and get no statutory guarantee pay.</div>}
      {ok && <div class="hint">Needs 1 month’s service. Lost if they turn down suitable other work or the lay-off is due to industrial action.</div>}
      {ok && <Steps rows={[['Daily rate', `lower of ${money(n(s.day))} or ${money(out.rate.guaranteeDay)} = ${money(out.perDay)}`], ['Days paid', `${num(out.paidDays, 0)} of ${out.maxDays}`], ['Total', `${money(out.perDay)} × ${num(out.paidDays, 0)} = ${money(out.total)}`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
