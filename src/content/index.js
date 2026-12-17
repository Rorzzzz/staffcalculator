import holiday from './holiday.js';
import family from './family.js';
import pay from './pay.js';
import time from './time.js';
import gHoliday from './guides/holiday.js';
import gFamily from './guides/family.js';
import gPay from './guides/pay.js';
import gTime from './guides/time.js';
import xHoliday from './extra/holiday.js';
import xFamily from './extra/family.js';
import xPay from './extra/pay.js';
import xTime from './extra/time.js';
import moreLeave from './more-leave.js';
import morePayHr from './more-pay-hr.js';
import moreTax from './more-tax.js';
import moreSector from './more-sector.js';
import nhsBands from './nhs-bands.js';
import longtail from './longtail.js';
import sponsor from './sponsor.js';

// Base content (formula, example, rules, first FAQs) + guide content (search-style headings,
// one-line answer, situation guide, more FAQs) + extra sections (special cases, mistakes,
// disputes, worked examples – each its own H2). Guide fields override; FAQs are combined.
// more-*.js: calculators added 15 Dec 2026, each with all its content in one entry.
const base = { ...holiday, ...family, ...pay, ...time, ...moreLeave, ...morePayHr, ...moreTax, ...moreSector, ...nhsBands, ...sponsor };
const complete = new Set([...Object.keys(moreLeave), ...Object.keys(morePayHr), ...Object.keys(moreTax), ...Object.keys(moreSector), ...Object.keys(nhsBands), ...Object.keys(sponsor)]);
const guides = { ...gHoliday, ...gFamily, ...gPay, ...gTime };
const extras = { ...xHoliday, ...xFamily, ...xPay, ...xTime };

export const CONTENT = Object.fromEntries(Object.entries(base).map(([slug, b]) => {
  const g = guides[slug] || {};
  const x = extras[slug] || {};
  return [slug, { ...b, ...g, extra: x.extra || [], faqs: [...b.faqs, ...(g.faqs || []), ...(x.faqs || []), ...((longtail[slug] || {}).faqs || [])] }];
}));

// longtail.js: answers to real searches found in long-tail research (15 Dec 2026), appended as FAQs.
export const LONGTAIL_UNKNOWN = Object.keys(longtail).filter((s) => !base[s]);
export const MISSING_GUIDES = Object.keys(base).filter((s) => !guides[s] && !complete.has(s));
export const MISSING_EXTRAS = Object.keys(base).filter((s) => !extras[s] && !complete.has(s));
