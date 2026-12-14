// Calculator search (header dialog + homepage hero). Pure client-side over the 33-item registry.
import { useState, useMemo, useRef, useEffect, useId } from 'preact/hooks';

const norm = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9£% ]+/g, ' ');
const SYNONYMS = { ssp: 'sick', smp: 'maternity', spp: 'paternity', shpp: 'shared parental', sap: 'adoption', nmw: 'minimum wage', nlw: 'minimum wage living wage', awe: 'average weekly earnings', wtd: 'working time', toil: 'time off in lieu', '12.07': 'irregular', 'zero hours': 'irregular', salary: 'hourly pro rata pay', leave: 'holiday', break: 'rest' };

function score(item, q) {
  const words = norm(q).split(' ').filter(Boolean);
  if (!words.length) return 0;
  const hay = norm(item.name + ' ' + item.keyword + ' ' + item.desc + ' ' + (item.extra || ''));
  let total = 0;
  for (const w of words) {
    const alt = SYNONYMS[w] ? norm(SYNONYMS[w]).split(' ') : [];
    if (norm(item.name).startsWith(w)) total += 5;
    else if (hay.includes(w)) total += 3;
    else if (alt.some((a) => hay.includes(a))) total += 2;
    else return 0;
  }
  return total;
}

export default function Search({ items, variant = 'dialog', placeholder = 'Find a calculator…' }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const listId = useId();
  const results = useMemo(() => items.map((it) => ({ it, s: score(it, q) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 8).map((x) => x.it), [q, items]);
  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    if (variant !== 'dialog') return;
    const dlg = input.current && input.current.closest('dialog');
    if (!dlg) return;
    const onOpen = () => setTimeout(() => input.current && input.current.focus(), 30);
    dlg.addEventListener('sc-open', onOpen);
    return () => dlg.removeEventListener('sc-open', onOpen);
  }, []);
  const go = (i) => { const r = results[i]; if (r) window.location.href = r.href; };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); go(sel); }
  };
  const show = q.trim().length > 0;
  return (
    <div class={variant === 'inline' ? 'search-wrap' : ''}>
      <label class="search-box">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <span class="sr-only">Search calculators</span>
        <input ref={input} type="search" value={q} placeholder={placeholder} onInput={(e) => setQ(e.currentTarget.value)} onKeyDown={onKey}
          role="combobox" aria-expanded={show ? 'true' : 'false'} aria-controls={listId} aria-autocomplete="list"
          aria-activedescendant={show && results[sel] ? listId + '-' + sel : undefined} autoComplete="off" />
      </label>
      {show && (
        <ul class="search-results" id={listId} role="listbox" aria-label="Matching calculators">
          {results.length ? results.map((r, i) => (
            <li key={r.href} role="presentation">
              <a id={listId + '-' + i} role="option" aria-selected={i === sel ? 'true' : 'false'} href={r.href} onMouseEnter={() => setSel(i)}>
                <span class="r-name">{r.name}</span><span class="r-desc">{r.desc}</span>
              </a>
            </li>
          )) : (
            <li class="search-empty" role="presentation">No calculators match “{q}”. Try “holiday”, “sick pay” or “hours”, or <a href="/#all">browse all 33</a>.</li>
          )}
        </ul>
      )}
      {variant === 'dialog' && !show && (
        <ul class="search-results" aria-label="Popular calculators">
          {items.filter((i) => i.popular).map((r) => (
            <li key={r.href}><a href={r.href}><span class="r-name">{r.name}</span><span class="r-desc">{r.desc}</span></a></li>
          ))}
        </ul>
      )}
    </div>
  );
}
