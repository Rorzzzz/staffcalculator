import { nhsWalesPay, NHS_BANDS } from '../../lib/calc/sector.js';
import { rateOn } from '../../data/rates.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, Calc, Seg, Check, Result } from './ui.jsx';

// NHS Wales Agenda for Change pay table (Pay Letter AfC(W) 02/2026): every band and step, yearly / monthly / take-home.
export default function NhsWalesScales() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ show: 'year', pension: true });
  const r = rateOn('nhsWales');
  const rows = [];
  for (const b of NHS_BANDS.filter((x) => x !== '1')) {
    const a = r.bands[b];
    const last = a.length - 1;
    a.forEach((ft, i) => {
      const val = s.show === 'year' ? ft : s.show === 'month' ? ft / 12 : nhsWalesPay({ band: b, step: i, pension: adv ? s.pension : true }).monthly;
      const name = last === 0 ? '' : i === last ? 'Top' : i === 0 ? 'Entry' : 'Intermediate';
      rows.push({ b, name, val, first: i === 0, years: i > 0 ? r.stepYears[b][i - 1] : null });
    });
  }
  const label = { year: 'a year', month: 'a month', net: 'take-home a month' }[s.show];
  const inputs = (
    <>
      <Seg label="Show" options={[['Yearly', 'year'], ['Monthly', 'month'], ['Take-home', 'net', 'Take-home a month']]} value={s.show} onChange={(v) => set({ show: v })} small />
      {adv && s.show === 'net' && <Check label="In the NHS Pension Scheme" checked={s.pension} onChange={(v) => set({ pension: v })} />}
      <div class="hint">Full-time pay. Take-home is after NHS pension, income tax and NI with a standard tax code. Part-time pay is pro rata to your hours.</div>
    </>
  );
  const result = (
    <Result label={`NHS Wales pay ${label}`} example={!s._touched} value={money(rows.find((x) => x.b === '5').val)} long
      summary="Band 5 entry step. Every band and step from 1 April 2026 (Wales):">
      <table class="r-table">
        <thead><tr><th scope="col">Band</th><th scope="col">Step</th><th scope="col">Pay</th></tr></thead>
        <tbody>
          {rows.map((x) => (
            <tr><td>{x.first ? `Band ${x.b}` : ''}</td><td>{x.name}{x.years ? <small style={{ color: '#A1A1A6' }}> (+{x.years} yrs)</small> : ''}</td><td>{money(x.val)}</td></tr>
          ))}
        </tbody>
      </table>
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
