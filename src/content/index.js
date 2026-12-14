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

// Base content (formula, example, rules, first FAQs) + guide content (search-style headings,
// one-line answer, situation guide, more FAQs) + extra sections (special cases, mistakes,
// disputes, worked examples – each its own H2). Guide fields override; FAQs are combined.
const base = { ...holiday, ...family, ...pay, ...time };
const guides = { ...gHoliday, ...gFamily, ...gPay, ...gTime };
const extras = { ...xHoliday, ...xFamily, ...xPay, ...xTime };

export const CONTENT = Object.fromEntries(Object.entries(base).map(([slug, b]) => {
  const g = guides[slug] || {};
  const x = extras[slug] || {};
  return [slug, { ...b, ...g, extra: x.extra || [], faqs: [...b.faqs, ...(g.faqs || []), ...(x.faqs || [])] }];
}));

export const MISSING_GUIDES = Object.keys(base).filter((s) => !guides[s]);
export const MISSING_EXTRAS = Object.keys(base).filter((s) => !extras[s]);
