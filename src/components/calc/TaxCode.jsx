import { taxCodeCheck } from '../../lib/calc/tax.js';
import { money } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Field, Result, Steps } from './ui.jsx';
import { RegionSeg } from './taxbits.jsx';

// What each part of a tax code means (GOV.UK 'Tax codes').
const LETTER = {
  L: 'L – you get the standard tax-free Personal Allowance.',
  M: 'M – Marriage Allowance: you’ve received 10% of your partner’s Personal Allowance.',
  N: 'N – Marriage Allowance: you’ve transferred 10% of your Personal Allowance to your partner.',
  T: 'T – your code includes other calculations to work out your Personal Allowance.',
  K: 'K – you have untaxed income or benefits bigger than your Personal Allowance, so the number is added to your taxable pay.',
  '0T': '0T – no tax-free pay from this job: your allowance is used up, or your employer doesn’t have your details yet.',
  BR: 'BR – everything from this job is taxed at the basic rate (usually a second job or pension).',
  D0: 'D0 – everything from this job is taxed at the higher rate (intermediate rate in Scotland).',
  D1: 'D1 – everything from this job is taxed at the additional rate (higher rate in Scotland).',
  D2: 'D2 – everything from this job is taxed at Scotland’s advanced rate.',
  D3: 'D3 – everything from this job is taxed at Scotland’s top rate.',
  NT: 'NT – no tax is taken from this income.',
};

export default function TaxCode() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ code: '1257L', salary: '30000', region: 'ruk' });
  const out = taxCodeCheck({ code: s.code, salary: n(s.salary, { allowZero: false }), region: adv ? s.region : 'ruk' });
  const ok = out.status === 'ok';
  const nation = ok && (out.prefix === 'S' ? 'S – taxed at Scottish rates.' : out.prefix === 'C' ? 'C – taxed at Welsh rates (currently the same as England’s).' : null);
  const value = !ok ? null : out.kind === 'NT' ? 'No tax' : out.kind === 'K' ? `+${money(-out.taxFree)}` : ['BR', 'D0', 'D1', 'D2', 'D3'].includes(out.kind) ? 'None' : money(out.taxFree);
  const lines = ok ? [nation, LETTER[out.letter], out.kind === 'L' && `${out.code.match(/\d+/)[0]} × 10 = ${money(out.taxFree)} tax-free pay a year from this job.`,
    out.emergency && 'W1, M1 or X at the end – an emergency code: each payday is taxed on its own, not on your pay so far this tax year.'].filter(Boolean) : [];
  const inputs = (
    <>
      <Field label="Your tax code" sub="From your payslip or HMRC" mode="text" value={s.code} onInput={(v) => set({ code: v.toUpperCase() })} placeholder="1257L" width="110px" error={!ok && s.code ? 'Check the code' : null} />
      <Field label="Salary from this job" sub="A year, before tax" prefix="£" value={s.salary} onInput={(v) => set({ salary: v })} width="100px" />
      {adv && <RegionSeg value={s.region} onChange={(v) => set({ region: v })} />}
      {adv && <div class="hint">Only used if your code has no S or C at the front.</div>}
    </>
  );
  const result = (
    <Result label={out.kind === 'K' ? 'Added to your taxable pay' : 'Tax-free pay a year from this job'} example={!s._touched} value={value} long
      summary={ok ? lines.join(' ') : 'Enter a tax code like 1257L, BR, 0T, K475 or S1257L.'}>
      {ok && out.tax != null && (
        <>
          <Steps rows={[['Income tax a year', money(out.tax)], ['Income tax a month', money(out.monthly)], ['With the standard code (1257L)', money(out.standardTax)],
            ['Difference a year', out.diff === 0 ? 'None' : (out.diff > 0 ? '+' : '−') + money(Math.abs(out.diff))]]} />
          {out.diff > 0 && out.kind !== 'BR' && out.kind !== 'D0' && out.kind !== 'D1' && <div class="r-accent">This code takes {money(out.diff)} more a year than 1257L. That’s right if you have benefits, untaxed income or tax to pay back – if not, check it with HMRC.</div>}
          {out.kCapped && <div class="hint">Capped: a K code can’t take more than half your pay before tax.</div>}
          {out.emergency && <div class="hint">Figures assume the same pay every month. On an emergency code you can pay too much if you started mid-year – it’s refunded once HMRC updates your code.</div>}
        </>
      )}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
