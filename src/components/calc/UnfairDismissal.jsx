import { unfairDismissal } from '../../lib/calc/hr.js';
import { money, num } from '../../lib/calc/format.js';
import { useForm, useMode, n, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

const pct = (v) => { const x = n(v); return x == null ? 0 : x / 100; };

export default function UnfairDismissal() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ age: '40', years: '6', gross: '650', net: '520', weeks: '26', newEarn: '', pension: '', other: '', polkey: '', acas: '', fault: '', basicRed: '', redPaid: '', date: '', region: 'gb' });
  const out = unfairDismissal({
    age: n(s.age), years: n(s.years), weeklyGross: n(s.gross, { allowZero: false }), weeklyNet: n(s.net, { allowZero: false }), weeksLost: n(s.weeks) || 0,
    newEarnings: n(s.newEarn) || 0, pensionLoss: adv ? n(s.pension) || 0 : 0, otherLoss: adv ? n(s.other) || 0 : 0,
    polkey: adv ? pct(s.polkey) : 0, acas: adv ? (n(s.acas, { allowNegative: true }) || 0) / 100 : 0, contributory: adv ? pct(s.fault) : 0,
    basicReduction: adv ? pct(s.basicRed) : 0, redundancyPaid: adv ? n(s.redPaid) || 0 : 0, dismissalDate: s.date || null, region: s.region,
  });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Fields>
        <Field label="Age when dismissed" value={s.age} onInput={(v) => set({ age: v })} suffix="years" width="50px" />
        <Field label="Complete years worked" value={s.years} onInput={(v) => set({ years: v })} suffix="years" width="50px" />
      </Fields>
      <Fields>
        <Field label="Weekly pay before tax" prefix="£" value={s.gross} onInput={(v) => set({ gross: v })} width="80px" />
        <Field label="Weekly pay after tax" sub="Take-home" prefix="£" value={s.net} onInput={(v) => set({ net: v })} width="80px" />
      </Fields>
      <Fields>
        <Field label="Weeks out of work" sub="So far, plus expected" value={s.weeks} onInput={(v) => set({ weeks: v })} suffix="weeks" width="60px" />
        <Field label="Earned since, in a new job" prefix="£" value={s.newEarn} onInput={(v) => set({ newEarn: v })} placeholder="0" width="80px" />
      </Fields>
      <Seg label="Where you work" options={[['Great Britain', 'gb'], ['Northern Ireland', 'ni']]} value={s.region} onChange={(v) => set({ region: v })} small />
      <Field label="Date of dismissal" sub={s.region === 'ni' ? 'Northern Ireland keeps its compensation cap' : 'The compensation cap ends for dismissals from 1 January 2027'} type="date" value={s.date} onInput={(v) => set({ date: v })} />
      {adv && (
        <>
          <Fields>
            <Field label="Pension loss" prefix="£" value={s.pension} onInput={(v) => set({ pension: v })} placeholder="0" width="80px" />
            <Field label="Other losses" sub="e.g. job-hunting costs, benefits" prefix="£" value={s.other} onInput={(v) => set({ other: v })} placeholder="0" width="80px" />
          </Fields>
          <Fields>
            <Field label="Polkey reduction" sub="Chance they’d have been dismissed anyway" value={s.polkey} onInput={(v) => set({ polkey: v })} placeholder="0" suffix="%" width="50px" />
            <Field label="Acas Code adjustment" sub="Up to +25% or −25%" value={s.acas} onInput={(v) => set({ acas: v })} placeholder="0" suffix="%" width="50px" />
          </Fields>
          <Fields>
            <Field label="Contributory fault" sub="Reduces the compensatory award" value={s.fault} onInput={(v) => set({ fault: v })} placeholder="0" suffix="%" width="50px" />
            <Field label="Conduct reduction to basic award" value={s.basicRed} onInput={(v) => set({ basicRed: v })} placeholder="0" suffix="%" width="50px" />
          </Fields>
          <Field label="Redundancy pay already received" sub="Comes off the basic award" prefix="£" value={s.redPaid} onInput={(v) => set({ redPaid: v })} placeholder="0" width="80px" />
        </>
      )}
    </>
  );
  const result = (
    <Result label="Estimated unfair dismissal compensation" example={!s._touched} value={ok ? money(out.total) : null} long
      summary={ok ? `Basic award ${money(out.basic)} + compensatory award ${money(out.comp)}. An estimate – a tribunal decides the real figure.` : out.reason || 'Enter age, years worked and weekly pay.'}>
      {ok && out.before && <div class="hint">We only hold the limits from {s.region === 'ni' ? '6 April 2025' : '6 April 2024'}; for an earlier dismissal the caps were lower.</div>}
      {ok && out.weekCapped && <div class="hint">Weekly pay for the basic award is capped at {money(out.rate.weekCap)}.</div>}
      {ok && out.capped && <div class="r-warn">The compensatory award is capped at {money(out.cap)} {out.rate.compWeeks ? <> (the lower of 52 weeks’ pay or {money(out.rate.compCap)})</> : ' (the Northern Ireland limit)'}.</div>}
      {ok && out.uncapped && <div class="r-accent">No cap on the compensatory award for dismissals from 1 January 2027.</div>}
      {ok && <Steps rows={[
        ['Basic award', `${num(out.basicWeeks, 1)} weeks × ${money(out.week)} = ${money(out.basic)}`],
        ['Financial loss', `${money(n(s.net) || 0)} × ${num(n(s.weeks) || 0, 0)} weeks${adv && (n(s.pension) || n(s.other)) ? ' + other losses' : ''} = ${money(out.loss)}`],
        (n(s.newEarn) || 0) > 0 && ['Less new earnings', money(out.afterMitigation)],
        adv && pct(s.polkey) > 0 && ['After Polkey', money(out.afterPolkey)],
        adv && (n(s.acas, { allowNegative: true }) || 0) !== 0 && ['After Acas adjustment', money(out.afterAcas)],
        adv && pct(s.fault) > 0 && ['After contributory fault', money(out.afterFault)],
        ['Compensatory award', money(out.comp)],
      ]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
