// Homepage "Try it now" mini calculator (days per week → full-year entitlement).
import { useState } from 'preact/hooks';
import { fullYearEntitlement } from '../../lib/calc/holiday.js';
import { num } from '../../lib/calc/format.js';
import { Seg, CountUp } from './ui.jsx';

export default function TryIt() {
  const [d, setD] = useState(5);
  const out = fullYearEntitlement({ daysPerWeek: d });
  return (
    <section aria-label="Try the holiday calculator" class="try">
      <div class="try-top">
        <div class="try-k">Try it now</div>
        <div class="try-q">How much holiday do they get?</div>
        <Seg label="Days worked per week" labelClass="try-label" options={[1, 2, 3, 4, 5, 6].map((x) => [x, x, x + (x === 1 ? ' day' : ' days')])} value={d} onChange={setD} />
      </div>
      <div class="try-result" aria-live="polite">
        <div class="r-label" style={{ fontSize: '14px' }}>Full-year entitlement</div>
        <div class="r-big"><span class="r-num"><CountUp value={num(out.days)} /></span><span class="r-unit" style={{ fontSize: '20px' }}>days</span></div>
        <div class="r-summary" style={{ fontSize: '14px' }}>{out.capped ? 'Capped at the 28-day statutory maximum.' : `5.6 weeks × ${d} day${d > 1 ? 's' : ''} a week, for a full leave year.`}</div>
        <a class="btn btn-accent" style={{ marginTop: '10px' }} href="/pro-rata-holiday-calculator">Starting part-way through the year?
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></a>
      </div>
    </section>
  );
}
