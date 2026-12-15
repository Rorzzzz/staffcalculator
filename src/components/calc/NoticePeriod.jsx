import { noticePeriod } from '../../lib/calc/pay.js';
import { formatDate } from '../../lib/calc/dates.js';
import { money } from '../../lib/calc/format.js';
import { todayISO } from '../../data/rates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function NoticePeriod() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ by: 'employer', start: '2025-10-07', notice: '2026-09-21', contract: '', pay: '' });
  const out = noticePeriod({ start: s.start, noticeDate: s.notice || todayISO(), by: s.by, contractWeeks: adv ? n(s.contract, { allowZero: false }) : null });
  const ok = out.status === 'ok';
  const msg = { start: 'Enter the start date.', noticeDate: 'Enter the date notice is given.' };
  const service = ok ? (out.years ? `${out.years} full year${out.years === 1 ? '' : 's'}` : `${out.months} full month${out.months === 1 ? '' : 's'}`) : '';
  const weekly = adv ? n(s.pay, { allowZero: false }) : null;
  const inputs = (
    <>
      <Seg label="Who is giving notice?" options={[['Employer', 'employer'], ['Employee', 'employee']]} value={s.by} onChange={(v) => set({ by: v })} />
      <Fields>
        <Field label="Employment started" type="date" value={s.start} onInput={(v) => set({ start: v })} />
        <Field label="Notice given on" sub="Leave blank for today" type="date" value={s.notice} onInput={(v) => set({ notice: v })} />
      </Fields>
      {adv && <Fields>
        <Field label="Notice in the contract" sub="Optional" value={s.contract} onInput={(v) => set({ contract: v })} placeholder="–" suffix="weeks" width="60px" />
        <Field label="Weekly pay" sub="Optional – for pay in lieu" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} placeholder="–" width="80px" />
      </Fields>}
    </>
  );
  const result = (
    <Result label="Notice period" example={!s._touched} value={ok ? out.weeks : null} unit={ok ? (out.weeks === 1 ? 'week' : 'weeks') : ''}
      summary={ok ? (out.weeks ? `Employment ends on ${formatDate(out.endDate, { weekday: true })}.` : 'No statutory notice is needed in the first month.') : out.reason || msg[out.missing]}>
      {ok && <div class="r-accent">{service} of service. Statutory minimum: {out.statutory} week{out.statutory === 1 ? '' : 's'}{out.contractLonger ? '; the contract gives more, so that applies' : ''}.</div>}
      {ok && weekly && out.weeks > 0 && <div class="r-box">Pay for the notice period (or pay in lieu): <b>{money(weekly * out.weeks)}</b> before tax.</div>}
      {ok && <Steps rows={[['Service when notice given', service], ['Statutory minimum', `${out.statutory} week${out.statutory === 1 ? '' : 's'}`], out.contractLonger && ['Contract notice', `${n(s.contract)} weeks`], out.endDate && ['Notice runs from', formatDate(s.notice || todayISO()) + ' (the next day)']]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
