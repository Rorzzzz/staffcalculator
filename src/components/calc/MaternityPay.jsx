import { smp } from '../../lib/calc/family.js';
import { money } from '../../lib/calc/format.js';
import { formatDate, addDays } from '../../lib/calc/dates.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';
import { rateOn } from '../../data/rates.js';

/** Shared by maternity and adoption pay pages. */
export function StatPayTable({ out }) {
  return (
    <table class="r-table">
      <thead><tr><th scope="col">Weeks</th><th scope="col">Weekly</th><th scope="col">Total</th></tr></thead>
      <tbody>
        <tr><td>1–6{out.dates && <><br /><small style={{ color: '#A1A1A6' }}>{formatDate(out.dates.start, { short: true })} – {formatDate(out.dates.week6End, { short: true })}</small></>}</td><td>{money(out.higher)}</td><td>{money(out.first6)}</td></tr>
        {out.rateChange ? (() => {
          const oldWeeks = 33 - out.rateChange.weeks, firstNew = 7 + oldWeeks;
          const oldTotal = Math.round(out.lower * oldWeeks * 100) / 100;
          return (<>
            <tr><td>7–{firstNew - 1}<br /><small style={{ color: '#A1A1A6' }}>{formatDate(out.dates.week7Start, { short: true })} – {formatDate(addDays(out.rateChange.from, -1), { short: true })}</small></td><td>{money(out.lower)}</td><td>{money(oldTotal)}</td></tr>
            <tr><td>{firstNew}–39<br /><small style={{ color: '#A1A1A6' }}>{formatDate(out.rateChange.from, { short: true })} – {formatDate(out.dates.payEnd, { short: true })}</small></td><td>{money(out.rateChange.weekly)}</td><td>{money(Math.round((out.next33 - oldTotal) * 100) / 100)}</td></tr>
          </>);
        })() : (
          <tr><td>7–39{out.dates && <><br /><small style={{ color: '#A1A1A6' }}>{formatDate(out.dates.week7Start, { short: true })} – {formatDate(out.dates.payEnd, { short: true })}</small></>}</td><td>{money(out.lower)}</td><td>{money(out.next33)}</td></tr>
        )}
      </tbody>
    </table>
  );
}

/** Employer reclaim from HMRC (SMP, SPP, ShPP, SAP): 92%, or 109% if Class 1 NI last tax year was £45,000 or less. */
export function ReclaimSeg({ value, onChange }) {
  return <Seg label="Employer’s total Class 1 NI last tax year" options={[['Over £45,000', 'std'], ['£45,000 or less', 'small']]} value={value} onChange={onChange} small />;
}
export function reclaimRows(total, size) {
  if (!(total > 0)) return [];
  const r = rateOn('tax').recovery;
  const pct = size === 'small' ? r.small : r.standard;
  const back = Math.round(total * pct * 100) / 100;
  return [[`Employer reclaims (${Math.round(pct * 100)}%)`, money(back)], ['Cost to the employer', back > total ? `${money(back - total)} gained` : money(Math.round((total - back) * 100) / 100)]];
}

/** Notes on April rate changes, shared by maternity and adoption pay. */
export function RateNotes({ out }) {
  return (<>
    {out.rateChange && <div class="r-accent">From {formatDate(out.rateChange.from)} the weekly rate goes up to £{out.rateChange.standard}{out.rateChange.proposed ? ' (the proposed 2027/28 rate, due to be confirmed by Parliament)' : ''}.</div>}
    {!out.rateChange && out.proposed && <div class="r-accent">Uses the proposed 2027/28 rate of £{out.standard}, due to be confirmed by Parliament.</div>}
    {out.crossesApril && <div class="r-warn">Some weeks fall after 5 April {out.crossesApril.slice(0, 4)}. The rate for that year isn’t published yet, so figures may change slightly.</div>}
  </>);
}

export default function MaternityPay() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ awe: '300', start: '', size: 'std' });
  const out = smp({ awe: n(s.awe, { allowZero: false }), startDate: s.start || null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Field label="Average weekly earnings" sub="Before tax, in the 8-week relevant period" prefix="£" value={s.awe} onInput={(v) => set({ awe: v })} width="90px" />
      <div class="hint" style={{ marginTop: '-18px' }}>Monthly paid? Use the <a href="/average-weekly-earnings-calculator">average weekly earnings calculator</a>.</div>
      <Fields>
        <Field label="Maternity pay starts" sub="Optional – to show pay dates" type="date" value={s.start} onInput={(v) => set({ start: v })} />
      </Fields>
      <div class="hint" style={{ marginTop: '-12px' }}>Don’t know the start date? Use the <a href="/maternity-leave-calculator">maternity leave calculator</a>.</div>
      {adv && <ReclaimSeg value={s.size} onChange={(v) => set({ size: v })} />}
    </>
  );
  const result = (
    <Result label="Statutory Maternity Pay" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? `Over 39 weeks, before tax and National Insurance.` : 'Enter average weekly earnings.'}>
      {ok && out.eligible === null && <div class="r-warn">The earnings limit changes in April: £{out.lelRange[0]} if the qualifying week (15 weeks before the due week) ends before 6 April, £{out.lelRange[1]} if it ends after. Check which applies.</div>}
      {ok && out.eligible === false && <div class="r-warn">Earnings are below £{out.lel} a week, so they don’t qualify for SMP. They may get <a href="/maternity-allowance-calculator">Maternity Allowance</a>.</div>}
      {ok && <StatPayTable out={out} />}
      {ok && out.dates && <div class="r-accent">Pay ends {formatDate(out.dates.payEnd)}. With 52 weeks’ leave, they return on {formatDate(out.dates.returnDate)}.</div>}
      {ok && <RateNotes out={out} />}
      {ok && <Steps rows={[['90% of earnings', money(out.higher)], ['Weeks 7–39', out.lowerIsNinety ? '90% (below the standard rate)' : `Standard rate £${out.standard}`], ...(adv && out.eligible ? reclaimRows(out.total, s.size) : [])]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
