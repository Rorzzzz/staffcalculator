import { nhsPay, NHS_BANDS, hcas } from '../../lib/calc/sector.js';
import { rateOn } from '../../data/rates.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, SelectField, Field, Check, Result } from './ui.jsx';

const STEP = ['Entry', 'Intermediate', 'Top'];

export default function NhsScales() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ area: 'none', show: 'year', hours: '37.5', pension: true });
  const r = rateOn('nhs');
  const hours = adv ? n(s.hours, { allowZero: false }) || 37.5 : 37.5;
  const fte = Math.min(hours, r.fullTime) / r.fullTime;
  const rows = [];
  for (const b of NHS_BANDS.filter((x) => x !== '1')) {
    const band = r.bands[b];
    band.annual.forEach((ft, i) => {
      const gross = (ft + hcas(ft, s.area, r)) * fte;
      let val;
      if (s.show === 'year') val = gross;
      else if (s.show === 'month') val = gross / 12;
      else if (s.show === 'hour') val = band.hourly[i];
      else val = nhsPay({ band: b, step: i, area: s.area, hours, pension: s.pension }).monthly;
      const name = band.annual.length === 1 ? '' : i === band.annual.length - 1 ? 'Top' : STEP[i];
      rows.push({ b, name, val, first: i === 0, years: i > 0 ? r.stepYears[b][i - 1] : null });
    });
  }
  const label = { year: 'a year', month: 'a month', hour: 'an hour', net: 'take-home a month' }[s.show];
  const inputs = (
    <>
      <Seg label="Show" options={[['Yearly', 'year'], ['Monthly', 'month'], ['Hourly', 'hour'], ['Take-home', 'net', 'Take-home a month']]} value={s.show} onChange={(v) => set({ show: v })} small />
      <SelectField label="Where you work" value={s.area} onChange={(v) => set({ area: v })} options={[['Outside London', 'none'], ['London fringe', 'fringe'], ['Outer London', 'outer'], ['Inner London', 'inner']]} />
      {adv && <Field label="Hours a week" sub="Full time is 37.5" value={s.hours} onInput={(v) => set({ hours: v })} suffix="hours" width="55px" />}
      {adv && s.show === 'net' && <Check label="In the NHS Pension Scheme" checked={s.pension} onChange={(v) => set({ pension: v })} />}
      <div class="hint">Hourly rates are basic pay, before any London weighting. Pick a band in the table to open its salary page.</div>
    </>
  );
  const result = (
    <Result label={`Agenda for Change pay ${label}`} example={!s._touched} value={money(rows.find((x) => x.b === '5').val)} long
      summary={`Band 5 entry step${s.area !== 'none' ? ' with London weighting' : ''}${fte < 1 ? `, ${hours} hours a week` : ''}. Every band and step from 1 April 2026 (England):`}>
      <table class="r-table">
        <thead><tr><th scope="col">Band</th><th scope="col">Step</th><th scope="col">Pay</th></tr></thead>
        <tbody>
          {rows.map((x) => (
            <tr><td>{x.first ? <a href={`/nhs-band-${x.b}-salary`}>Band {x.b}</a> : ''}</td><td>{x.name}{x.years ? <small style={{ color: '#A1A1A6' }}> (+{x.years} yrs)</small> : ''}</td><td>{money(x.val)}</td></tr>
          ))}
        </tbody>
      </table>
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
