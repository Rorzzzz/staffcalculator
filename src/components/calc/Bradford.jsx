import { bradford, bradfordBand, BRADFORD_BANDS } from '../../lib/calc/sick.js';
import { useForm, n, Calc, Field, Fields, Result, Steps } from './ui.jsx';

export default function Bradford() {
  const [s, set] = useForm({ spells: '4', days: '6' });
  const out = bradford({ spells: n(s.spells), days: n(s.days) });
  const ok = out.status === 'ok' && n(s.spells) !== null && n(s.days) !== null;
  const band = ok ? bradfordBand(out.score) : null;
  const inputs = (
    <>
      <Fields>
        <Field label="Separate spells of absence" sub="Each period off counts once" value={s.spells} onInput={(v) => set({ spells: v })} mode="numeric" width="60px" />
        <Field label="Total days absent" value={s.days} onInput={(v) => set({ days: v })} suffix="days" width="60px" />
      </Fields>
      <div class="hint" style={{ marginTop: '-12px' }}>Usually over a rolling 52 weeks. Leave out disability-related, pregnancy-related and family leave absences.</div>
    </>
  );
  const result = (
    <Result label="Bradford factor" example={!s._touched} value={ok ? out.score.toLocaleString('en-GB') : null}
      summary={ok ? `${n(s.spells)} × ${n(s.spells)} × ${n(s.days)} = ${out.score.toLocaleString('en-GB')}.` : out.reason || 'Enter spells and days.'}>
      {ok && <div class="r-box"><b>{band.label}</b> at many employers. {band.note} Trigger points aren’t set in law – check your absence policy.</div>}
      {ok && <Steps title="Example trigger points" rows={BRADFORD_BANDS.map((b) => [b.min === 0 ? 'Under 51' : b.min + '+', b.label])} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} />;
}
