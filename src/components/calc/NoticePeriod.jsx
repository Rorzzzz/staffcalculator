import { noticePeriod } from '../../lib/calc/pay.js';
import { formatDate } from '../../lib/calc/dates.js';
import { money } from '../../lib/calc/format.js';
import { todayISO } from '../../data/rates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function NoticePeriod() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ by: 'employer', start: '2025-10-07', notice: '2026-09-21', contract: '', unit: 'months', pay: '' });
  const out = noticePeriod({ start: s.start, noticeDate: s.notice || todayISO(), by: s.by, contractWeeks: s.unit === 'weeks' ? n(s.contract, { allowZero: false }) : null, contractMonths: s.unit === 'months' ? n(s.contract, { allowZero: false }) : null });
  const ok = out.status === 'ok';
  const msg = { start: 'Enter the start date.', noticeDate: 'Enter the date notice is given.' };
  const service = ok ? (out.years ? `${out.years} full year${out.years === 1 ? '' : 's'}` : `${out.months} full month${out.months === 1 ? '' : 's'}`) : '';
  const payIn = adv ? n(s.pay, { allowZero: false }) : null;
  const monthly = s.unit === 'months';
  const plural = (x, w) => `${x} ${w}${x === 1 ? '' : 's'}`;
  const length = ok ? (out.contractLonger ? (out.contract.months ? plural(out.contract.months, 'month') : plural(out.contract.weeks, 'week')) : plural(out.statutory, 'week')) : '';
  // Pay for the notice: monthly pay × months, or weekly pay × weeks (monthly pay × 12 ÷ 52 for a statutory notice in weeks).
  const noticePay = ok && payIn && out.endDate ? (out.contractLonger && out.contract.months ? payIn * out.contract.months : (monthly ? payIn * 12 / 52 : payIn) * (out.contractLonger ? out.contract.weeks : out.statutory)) : null;
  const inputs = (
    <>
      <Seg label="Who is giving notice?" options={[['Employer', 'employer'], ['Employee', 'employee']]} value={s.by} onChange={(v) => set({ by: v })} />
      <Fields>
        <Field label="Employment started" type="date" value={s.start} onInput={(v) => set({ start: v })} />
        <Field label="Notice given on" sub="Leave blank for today" type="date" value={s.notice} onInput={(v) => set({ notice: v })} />
      </Fields>
      <Fields>
        <Field label="Notice in the contract" sub="Optional – e.g. 1 month" value={s.contract} onInput={(v) => set({ contract: v })} placeholder="–" suffix={s.unit} width="60px" />
      </Fields>
      <Seg label="Contract notice is in" options={[['Months', 'months'], ['Weeks', 'weeks']]} value={s.unit} onChange={(v) => set({ unit: v })} small />
      {adv && <Fields>
        <Field label={monthly ? 'Monthly pay' : 'Weekly pay'} sub="Optional – for pay in lieu" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} placeholder="–" width="80px" />
      </Fields>}
    </>
  );
  const result = (
    <Result label="Notice period" example={!s._touched} value={ok ? length.split(' ')[0] : null} unit={ok ? length.split(' ')[1] : ''}
      summary={ok ? (out.endDate ? `Employment ends on ${formatDate(out.endDate, { weekday: true })}.` : 'No statutory notice is needed in the first month.') : out.reason || msg[out.missing]}>
      {ok && <div class="r-accent">{service} of service. Statutory minimum: {out.statutory} week{out.statutory === 1 ? '' : 's'}{out.contractLonger ? `; the contract’s ${length} is longer, so that applies` : out.contract ? '; that’s longer than the contract, so the statutory notice applies' : ''}.</div>}
      {noticePay !== null && <div class="r-box">Pay for the notice period (or pay in lieu): <b>{money(noticePay)}</b> before tax.</div>}
      {ok && <Steps rows={[['Service when notice given', service], ['Statutory minimum', `${out.statutory} week${out.statutory === 1 ? '' : 's'}`], out.contract && ['Contract notice', out.contract.months ? plural(out.contract.months, 'month') : plural(out.contract.weeks, 'week')], out.endDate && ['Notice runs from', formatDate(s.notice || todayISO()) + ' (the next day)'], out.endDate && ['Last day', formatDate(out.endDate, { weekday: true }) + ` (${out.days} days)`]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
