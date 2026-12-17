// Shared calculator UI (Preact islands). Matches the v2 design handoff.
import { useState, useEffect, useLayoutEffect, useId, useRef } from 'preact/hooks';
import { parseNum } from '../../lib/calc/format.js';
import { MONTHS } from '../../lib/calc/dates.js';

/** Form state that remembers whether the user has changed anything (for the "Example" pill). */
export function useForm(defaults) {
  const [s, setS] = useState({ ...defaults, _touched: false });
  const set = (patch) => setS((p) => ({ ...p, ...patch, _touched: true }));
  return [s, set];
}
/** Number from a text input, or null. */
export const n = (v, opts) => parseNum(v, opts);

/** Basic / Advanced mode, remembered across calculators (localStorage). Basic is the default. */
export function useMode() {
  const [mode, setMode] = useState('basic');
  useEffect(() => { try { const v = localStorage.getItem('sc-mode'); if (v === 'advanced' || v === 'basic') setMode(v); } catch {} }, []);
  const set = (v) => { setMode(v); try { localStorage.setItem('sc-mode', v); } catch {} };
  return [mode, set];
}

export function ModeSwitch({ mode, onChange }) {
  return (
    <div class="mode-switch">
      <Seg small labelClass="sr-only" label="Calculator detail" options={[['Basic', 'basic', 'Basic: the main questions'], ['Advanced', 'advanced', 'Advanced: every option']]} value={mode} onChange={onChange} />
    </div>
  );
}

export function Calc({ example, inputs, result, label = 'Calculator', mode, onMode }) {
  return (
    <section class="calc" aria-label={label}>
      <div class="calc-inputs">
        {onMode && <ModeSwitch mode={mode} onChange={onMode} />}
        {example && <div class="example-note">This is an example. Change any answer to use your own.</div>}
        {inputs}
      </div>
      <div class="calc-result" aria-live="polite">{result}</div>
    </section>
  );
}

export function Seg({ label, options, value, onChange, small = false, labelClass = 'q' }) {
  const id = useId();
  const idx = options.findIndex((o) => o[1] === value);
  const count = options.length;
  const inset = small ? 2 : 3;
  return (
    <div>
      {label && <div id={id} class={labelClass}>{label}</div>}
      <div role="group" aria-labelledby={label ? id : undefined} class={'seg' + (small ? ' small' : '')} style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
        <div aria-hidden="true" class="seg-thumb" style={{ width: `calc((100% - ${inset * 2}px) / ${count})`, transform: `translateX(${Math.max(0, idx) * 100}%)`, display: idx < 0 ? 'none' : undefined }} />
        {options.map(([l, v, aria]) => (
          <button type="button" key={String(v)} aria-pressed={v === value ? 'true' : 'false'} aria-label={aria} onClick={() => onChange(v)}>{l}</button>
        ))}
      </div>
    </div>
  );
}

export function Field({ label, sub, value, onInput, suffix, prefix, placeholder, type = 'text', mode = 'decimal', width, error, min, max }) {
  const id = useId();
  return (
    <div>
      <label class={'field' + (error ? ' bad' : '')} for={id}>
        <span class="field-label">{label}{(sub || type === 'date') && <small>{[sub, type === 'date' && 'Day, month, year (dd/mm/yyyy)'].filter(Boolean).join(' · ')}</small>}</span>
        <span class="field-input">
          {prefix && <span aria-hidden="true">{prefix}</span>}
          <input id={id} type={type} inputMode={type === 'text' ? mode : undefined} value={value} placeholder={placeholder} min={min} max={max}
            autoComplete="off" style={width ? { width } : undefined} aria-invalid={error ? 'true' : undefined}
            onInput={(e) => onInput(e.currentTarget.value)} />
          {suffix && <span>{suffix}</span>}
        </span>
      </label>
      {error && <div class="field-error" role="alert">{error}</div>}
    </div>
  );
}

export function SelectField({ label, value, onChange, options }) {
  const id = useId();
  return (
    <label class="field" for={id}>
      <span class="field-label">{label}</span>
      <select id={id} value={value} onChange={(e) => onChange(e.currentTarget.value)}>
        {options.map(([l, v]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

export const Fields = ({ children }) => <div class="fields">{children}</div>;

export function Check({ label, checked, onChange }) {
  return (
    <label class="check"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.currentTarget.checked)} />{label}</label>
  );
}

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** Multi-select of weekdays, Monday first. value = array of 0–6. */
export function Weekdays({ label, value, onChange }) {
  const id = useId();
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <div>
      <div id={id} class="q">{label}</div>
      <div role="group" aria-labelledby={id} class="chips">
        {order.map((d) => {
          const on = value.includes(d);
          return <button type="button" key={d} class="chip" aria-pressed={on ? 'true' : 'false'} onClick={() => onChange(on ? value.filter((x) => x !== d) : [...value, d].sort())}>{DOW[d]}</button>;
        })}
      </div>
    </div>
  );
}

/** Month picker: 12-button grid on wider screens, native select on phones. value = '' or '0'..'11'. */
export function MonthPicker({ label, value, onChange, start = 0 }) {
  const id = useId();
  const order = MONTHS.map((m, i) => [m, i]).slice(start).concat(MONTHS.map((m, i) => [m, i]).slice(0, start));
  return (
    <div>
      <div id={id} class="q">{label}</div>
      <div role="group" aria-labelledby={id} class="month-grid">
        {order.map(([m, i]) => (
          <button type="button" key={m} class="month-btn" aria-label={m} aria-pressed={String(i) === value ? 'true' : 'false'} onClick={() => onChange(String(i))}>{m.slice(0, 3)}</button>
        ))}
      </div>
      <div class="month-select">
        <SelectField label="Month" value={value} onChange={onChange} options={[['Choose…', ''], ...order.map(([m, i]) => [m, String(i)])]} />
      </div>
    </div>
  );
}

// ---------- Count-up number ----------
// Animates the number inside a result like "£8,032.56", "13" or "4.5" from the previous value.
// Skipped on first render (server HTML), for values with more than one number (dates), and when
// reduced motion is on. Screen readers get the final value only.
const NUM_RE = /^([^\d]*?)(\d[\d,]*(?:\.\d+)?)([^\d]*)$/;
function parseShown(v) {
  const m = NUM_RE.exec(String(v));
  if (!m) return null;
  const raw = m[2];
  const dec = raw.includes('.') ? raw.split('.')[1].length : 0;
  return { pre: m[1], n: Number(raw.replace(/,/g, '')), post: m[3], dec, commas: raw.includes(',') };
}
const fmtShown = (p, x) => p.pre + x.toLocaleString('en-GB', { minimumFractionDigits: p.dec, maximumFractionDigits: p.dec, useGrouping: p.commas }) + p.post;

export function CountUp({ value }) {
  const [shown, setShown] = useState(value);
  const prev = useRef(value);
  useLayoutEffect(() => {
    const from = parseShown(prev.current), to = parseShown(value);
    prev.current = value;
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !from || !to || from.n === to.n || from.pre !== to.pre) { setShown(value); return; }
    let raf, t0;
    const dur = 450;
    const tick = (t) => {
      if (t0 === undefined) t0 = t;
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      if (k < 1) { setShown(fmtShown(to, from.n + (to.n - from.n) * e)); raf = requestAnimationFrame(tick); }
      else setShown(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  if (shown === value) return <>{value}</>;
  return <><span aria-hidden="true">{shown}</span><span class="sr-only">{value}</span></>;
}

// ---------- Result panel ----------
export function Result({ label, example, value, unit, summary, long, copyText, children }) {
  const has = value !== null && value !== undefined && value !== '–';
  return (
    <>
      <div class="r-top"><span class="r-label">{label}</span>{example && <span class="pill-example">Example</span>}</div>
      <div class="r-big"><span class={'r-num' + (long || String(value).length > 7 ? ' long' : '')}>{has ? <CountUp value={value} /> : '–'}</span>{has && unit && <span class="r-unit">{unit}</span>}</div>
      {summary && <div class="r-summary">{summary}</div>}
      {children}
      <Actions copyText={has ? copyText || `${label}: ${value}${unit ? ' ' + unit : ''}${summary ? '. ' + summary : ''}` : ''} />
    </>
  );
}

export function Steps({ rows, title = 'How we got this', open = true }) {
  const list = rows.filter(Boolean);
  if (!list.length) return null;
  return (
    <details class="steps" open={open}>
      <summary>{title}<svg class="chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></summary>
      {list.map(([k, v]) => <div class="step" key={k}><span>{k}</span><span>{v}</span></div>)}
    </details>
  );
}

export function Bars({ rows }) {
  const max = Math.max(...rows.map((r) => r.value || 0), 0.0001);
  return (
    <div class="bars">
      {rows.map((r, i) => (
        <div class="bar-row" key={r.label}>
          <span style={i ? { color: '#A1A1A6' } : undefined}>{r.label}</span>
          <span class="bar-track"><span class={'bar-fill' + (i ? ' grey' : '')} style={{ width: Math.min(100, Math.round((r.value || 0) / max * 100)) + '%' }} /></span>
          <span class="v" style={i ? { color: '#A1A1A6' } : undefined}>{r.text}</span>
        </div>
      ))}
    </div>
  );
}

export function Actions({ copyText }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => { setCanShare(!!navigator.share && matchMedia('(max-width: 760px)').matches); }, []);
  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 1800); return () => clearTimeout(t); }, [copied]);
  const copy = async () => {
    if (!copyText) return;
    const text = copyText + '\n' + location.href.split('#')[0];
    try { await navigator.clipboard.writeText(text); } catch {
      const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    }
    setCopied(true);
  };
  return (
    <div class="r-actions">
      <button type="button" class="btn btn-accent" onClick={copy} disabled={!copyText} aria-live="polite">
        {copied && <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>}
        {copied ? 'Copied' : 'Copy result'}
      </button>
      {canShare
        ? <button type="button" class="btn btn-ghost" onClick={() => navigator.share({ title: document.title, text: copyText, url: location.href }).catch(() => {})}>Share</button>
        : <button type="button" class="btn btn-ghost" onClick={() => window.print()}>Print or save PDF</button>}
    </div>
  );
}

/** Small helpers for copy text and summaries. */
export const s = (count, one, many) => (count === 1 ? one : many || one + 's');
