// Headings are styled with a closing full stop ("Redundancy calculator."). Keep the dot visible but take it out of
// the heading text that search engines read: strip it and draw it with CSS (.hdot::after) instead.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function* html(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* html(p); else if (p.endsWith('.html')) yield p;
  }
}
export default function headingDots() {
  return {
    name: 'heading-dots',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        const re = /<(h[12])((?:\s[^>]*)?)>((?:(?!<\/?h[12]).)*?)\.<\/\1>/gs;
        for await (const f of html(root)) {
          const s = await readFile(f, 'utf8');
          const t = s.replace(re, (m, tag, attrs, inner) => {
            const a = /class="/.test(attrs) ? attrs.replace(/class="/, 'class="hdot ') : attrs + ' class="hdot"';
            return `<${tag}${a}>${inner}</${tag}>`;
          });
          if (t !== s) await writeFile(f, t);
        }
      },
    },
  };
}
