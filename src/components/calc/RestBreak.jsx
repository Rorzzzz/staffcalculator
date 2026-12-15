import { restBreaks } from '../../lib/calc/time.js';
import { minsToTime, hm, num } from '../../lib/calc/format.js';
import { useForm, useMode, Calc, Seg, Field, Fields, Result, Steps } from './ui.jsx';

export default function RestBreak() {
  const [mode, setMode] = useMode();
  const adv = mode === 'advanced';
  const [s, set] = useForm({ start: '09:00', end: '17:00', young: false, next: '' });
  const out = restBreaks({ start: s.start, end: s.end, young: s.young, nextStart: adv ? s.next || null : null });
  const ok = out.status === 'ok';
  const inputs = (
    <>
      <Seg label="Worker’s age" options={[['18 or over', false], ['Under 18', true]]} value={s.young} onChange={(v) => set({ young: v })} />
      <Fields>
        <Field label="Shift starts" type="time" value={s.start} onInput={(v) => set({ start: v })} />
        <Field label="Shift ends" type="time" value={s.end} onInput={(v) => set({ end: v })} />
        {adv && <Field label="Next shift starts" sub="Optional – to check daily rest" type="time" value={s.next} onInput={(v) => set({ next: v })} />}
      </Fields>
    </>
  );
  const result = (
    <Result label="Break entitlement" example={!s._touched} value={ok ? out.breakDue : null} unit={ok ? 'minutes' : ''}
      summary={ok ? (out.breakDue ? `For a shift of ${hm(out.hours)} – one uninterrupted break, which doesn’t have to be paid.` : `A ${hm(out.hours)} shift is not long enough for a legal break (over ${s.young ? '4.5' : '6'} hours).`) : 'Enter the shift times.'}>
      {ok && <div class="r-accent">Next shift no earlier than {minsToTime(out.earliestNextMins)}{out.nextDay ? ' the next day' : ''} ({out.dailyRest} hours’ daily rest).</div>}
      {ok && out.gapHours !== undefined && (out.restOk
        ? <div class="r-box">The gap to the next shift is {num(out.gapHours)} hours – enough daily rest.</div>
        : <div class="r-warn">Only {num(out.gapHours)} hours between shifts – less than the {out.dailyRest} hours’ daily rest.</div>)}
      {ok && out.overYoungDay && <div class="r-warn">Under-18s can’t work more than 8 hours a day.</div>}
      {ok && <Steps title="Their rest rights" rows={[['Break', s.young ? '30 mins over 4.5 hrs' : '20 mins over 6 hrs'], ['Daily rest', `${out.dailyRest} hours`], ['Weekly rest', s.young ? '48 hours' : '24 hrs a week or 48 a fortnight']]} />}
    </Result>
  );
  return <Calc example={!s._touched} inputs={inputs} result={result} mode={mode} onMode={setMode} />;
}
