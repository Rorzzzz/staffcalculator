import { pilon, statutoryNoticeWeeks } from '../../lib/calc/hr.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function PayInLieuOfNotice() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ period: 'week', pay: '600', notice: '4', worked: '', years: '', bp: '2500', p: '30', d: '', t: '', sev: '', red: '' });
  const statWeeks = n(s.years) != null ? statutoryNoticeWeeks(n(s.years)) : null;
  const usePenp = adv && n(s.d) != null && n(s.d) > 0;
  const base = s.period === 'month' ? { noticeMonths: n(s.notice, { allowZero: false }), workedMonths: n(s.worked) || 0 } : { noticeWeeks: n(s.notice, { allowZero: false }), workedWeeks: n(s.worked) || 0 };
  const out = pilon({ basicPay: n(s.pay, { allowZero: false }), period: s.period, ...base,
    ...(usePenp ? { bp: n(s.bp, { allowZero: false }), p: n(s.p, { allowZero: false }), d: n(s.d), t: n(s.t) || 0 } : {}),
    severance: adv ? n(s.sev) || 0 : 0, statutoryRedundancy: adv ? n(s.red) || 0 : 0 });
  const ok = out.status === 'ok';
  const unit = s.period === 'month' ? 'month' : 'week';
  const inputs = (
    <>
      <Seg label="Paid" options={[['Weekly', 'week'], ['Monthly', 'month']]} value={s.period} onChange={(v) => set({ period: v })} />
      <Field label={`Basic pay a ${unit}`} sub="Before tax, without bonuses or overtime" prefix="£" value={s.pay} onInput={(v) => set({ pay: v })} width="90px" />
      <Fields>
        <Field label="Notice period" value={s.notice} onInput={(v) => set({ notice: v })} suffix={unit + 's'} width="50px" />
        <Field label="Notice already worked" value={s.worked} onInput={(v) => set({ worked: v })} placeholder="0" suffix={unit + 's'} width="50px" />
      </Fields>
      <Field label="Complete years worked" sub="Optional – checks the statutory minimum" value={s.years} onInput={(v) => set({ years: v })} suffix="years" width="50px" />
      {adv && (
        <>
          <div class="adv-note">HMRC’s post-employment notice pay (PENP) – fill in to use the exact formula.</div>
          <Fields>
            <Field label="Basic pay, last full pay period" prefix="£" value={s.bp} onInput={(v) => set({ bp: v })} width="80px" />
            <Field label="Days in that pay period" value={s.p} onInput={(v) => set({ p: v })} suffix="days" width="50px" />
          </Fields>
          <Fields>
            <Field label="Calendar days of notice not worked" value={s.d} onInput={(v) => set({ d: v })} suffix="days" width="50px" />
            <Field label="Already taxed as earnings" sub="e.g. a contractual PILON" prefix="£" value={s.t} onInput={(v) => set({ t: v })} placeholder="0" width="80px" />
          </Fields>
          <Fields>
            <Field label="Total severance payment" sub="Non-contractual lump sum" prefix="£" value={s.sev} onInput={(v) => set({ sev: v })} placeholder="0" width="90px" />
            <Field label="Statutory redundancy pay" prefix="£" value={s.red} onInput={(v) => set({ red: v })} placeholder="0" width="80px" />
          </Fields>
        </>
      )}
    </>
  );
  const result = (
    <Result label="Pay in lieu of notice" example={!s._touched} value={ok ? money(out.amount) : null} long
      summary={ok ? `${usePenp ? 'Post-employment notice pay (HMRC formula)' : 'Basic pay for the notice not worked'}. Taxed as earnings, with National Insurance.` : 'Enter basic pay and the notice period.'}>
      {statWeeks != null && ok && s.period === 'week' && (n(s.notice) || 0) < statWeeks && <div class="r-warn">The statutory minimum after {num(n(s.years), 0)} years is {statWeeks} weeks – longer than the notice entered.</div>}
      {statWeeks != null && ok && <div class="hint">Statutory minimum notice: {statWeeks} {statWeeks === 1 ? 'week' : 'weeks'}. A contract can give more.</div>}
      {ok && adv && out.exemptPool > 0 && <div class="r-accent">{money(out.taxFree)} of the rest of the termination payment can be tax-free{out.taxableOver30k > 0 ? `; ${money(out.taxableOver30k)} over £30,000 is taxed (no employee NI)` : ''}.</div>}
      {ok && <Steps rows={usePenp
        ? [['PENP', `(${money(n(s.bp))} × ${num(n(s.d), 0)} ÷ ${num(n(s.p), 0)}) − ${money(n(s.t) || 0)} = ${money(out.penp)}`], adv && out.exemptPool > 0 && ['Left for the £30,000 exemption', money(out.exemptPool)]]
        : [['Notice not worked', `${num((n(s.notice) || 0) - (n(s.worked) || 0), 2)} ${unit}s`], ['Pay', `${money(n(s.pay))} × ${num((n(s.notice) || 0) - (n(s.worked) || 0), 2)} = ${money(out.amount)}`], adv && out.exemptPool > 0 && ['Left for the £30,000 exemption', money(out.exemptPool)]]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
