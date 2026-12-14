// Embed code generator: pick a calculator and theme, copy the snippet. The snippet always includes a plain
// HTML link to the calculator page, and a small script that resizes the iframe to fit.
import { useState, useEffect, useRef } from 'preact/hooks';
import { SelectField, Seg } from '../calc/ui.jsx';

const THEMES = [['Match visitor', 'auto'], ['Light', 'light'], ['Dark', 'dark']];

export default function EmbedBuilder({ calcs, site }) {
  const [slug, setSlug] = useState(calcs[0].slug);
  const [theme, setTheme] = useState('auto');
  const [copied, setCopied] = useState(false);
  const c = calcs.find((x) => x.slug === slug) || calcs[0];
  const q = theme === 'auto' ? '' : '?theme=' + theme;
  const src = `${site}/embed/${c.slug}${q}`;
  const code = `<iframe src="${src}" title="${c.name}" width="100%" height="${c.height}" style="border:0;max-width:100%" loading="lazy"></iframe>
<p style="font-size:14px"><a href="${site}/${c.slug}">${c.name}</a> by StaffCalculator</p>
<script>window.addEventListener("message",function(e){if(e.origin!=="${site}"||!e.data||e.data.type!=="staffcalc:height")return;document.querySelectorAll("iframe").forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.height+"px"})});</script>`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch (e) { setCopied(false); }
  };
  // The embedded page posts its height (same message the published snippet listens for).
  const frame = useRef(null);
  useEffect(() => {
    const on = (e) => { if (e.data && e.data.type === 'staffcalc:height' && frame.current && e.source === frame.current.contentWindow) frame.current.style.height = e.data.height + 'px'; };
    window.addEventListener('message', on);
    if (frame.current && frame.current.contentWindow) frame.current.contentWindow.postMessage({ type: 'staffcalc:ping' }, '*');
    return () => window.removeEventListener('message', on);
  }, []);

  return (
    <div class="tpl">
      <div class="tpl-controls calc-inputs">
        <SelectField label="Calculator" value={slug} onChange={setSlug} options={calcs.map((x) => [x.name, x.slug])} />
        <Seg label="Colours" options={THEMES} value={theme} onChange={setTheme} />
        <label class="field embed-code-field">
          <span class="field-label">Embed code <small>Paste into your page’s HTML</small></span>
          <textarea class="embed-code" readOnly rows={7} value={code} onFocus={(e) => e.currentTarget.select()} />
        </label>
        <div class="tpl-buttons">
          <button type="button" class="btn btn-accent" onClick={copy}>{copied ? 'Copied' : 'Copy embed code'}</button>
          <a class="btn tpl-btn-2" href={'/' + c.slug} target="_blank" rel="noopener">Open full page</a>
        </div>
      </div>
      <div class="embed-preview">
        <div class="q">Preview</div>
        <iframe key={c.slug + theme} src={`/embed/${c.slug}${q}`} title={`Preview: ${c.name}`} ref={frame} onLoad={(e) => e.currentTarget.contentWindow.postMessage({ type: 'staffcalc:ping' }, '*')} />
      </div>
    </div>
  );
}
