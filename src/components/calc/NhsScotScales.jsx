import { nhsScotPay, NHS_BANDS } from '../../lib/calc/sector.js';
import { rateOn } from '../../data/rates.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Check, Result } from './ui.jsx';

// NHS Scotland Agenda for Change pay table (PCS(AFC)2026/1): every band and point, yearly / monthly / hourly / take-home.
export default function NhsScotScales() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ show: 'year', hours: '36', pension: true });
  const r = rateOn('nhsScotland');
  const hours = adv ? n(s.hours, { allowZero: false }) || r.fullTime : r.fullTime;
  const fte = Math.min(hours, r.fullTime) / r.fullTime;
  const rows = [];
  for (const b of NHS_BANDS) {
    const band = r.bands[b];
    const last = band.annual.length - 1;
    band.annual.forEach((ft, i) => {
      let val;
      if (s.show === 'year') val = ft * fte;
      else if (s.show === 'month') val = (ft * fte) / 12;
      else if (s.show === 'hour') val = band.hourly[i];
      else val = nhsScotPay({ band: b, step: i, hours, pension: s.pension }).monthly;
      const name = last === 0 ? '' : i === last ? 'Top' : i === 0 ? 'Entry' : 'Intermediate';
      rows.push({ b, name, val, first: i === 0, years: i > 0 ? r.stepYears[b][i - 1] : null });
    });
  }
  const label = { year: 'a year', month: 'a month', hour: 'an hour', net: 'take-home a month' }[s.show];
  const inputs = (
    <>
      <Seg label="Show" options={[['Yearly', 'year'], ['Monthly', 'month'], ['Hourly', 'hour'], ['Take-home', 'net', 'Take-home a month']]} value={s.show} onChange={(v) => set({ show: v })} small />
      {adv && <Field label="Hours a week" sub="Full time is 36" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="55px" />}
      {adv && s.show === 'net' && <Check label="In the NHS Pension Scheme (Scotland)" checked={s.pension} onChange={(v) => set({ pension: v })} />}
      <div class="hint">Take-home uses Scottish income tax, NI and the NHS Scotland pension tier for that pay, with a standard tax code.</div>
    </>
  );
  const result = (
    <Result label={`NHS Scotland pay ${label}`} example={!s._touched} value={money(rows.find((x) => x.b === '5').val)} long
      summary={`Band 5 entry point${fte < 1 ? `, ${hours} hours a week` : ''}. Every band and point from 1 April 2026 (Scotland):`}>
      <table class="r-table">
        <thead><tr><th scope="col">Band</th><th scope="col">Point</th><th scope="col">Pay</th></tr></thead>
        <tbody>
          {rows.map((x) => (
            <tr><td>{x.first ? `Band ${x.b.toUpperCase()}` : ''}</td><td>{x.name}{x.years ? <small style={{ color: '#A1A1A6' }}> (+{x.years} yrs)</small> : ''}</td><td>{money(x.val)}</td></tr>
          ))}
        </tbody>
      </table>
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
