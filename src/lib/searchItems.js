import { CALCULATORS } from '../data/calculators.js';
import { RESOURCES } from '../data/resources.js';

/** Small, serialisable list for the search island: calculators, then free resources. */
export const searchItems = [
  ...CALCULATORS.map((c) => ({ name: c.name, desc: c.desc, keyword: c.keyword, href: '/' + c.slug, popular: !!c.popular })),
  ...RESOURCES.map((r) => ({ name: r.name, desc: r.desc, keyword: r.keyword, href: '/' + r.slug, popular: false })),
];
