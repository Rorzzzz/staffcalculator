// Weekly staff rota: shifts per person, hours totals, and flags against the GOV.UK rest and 48-hour rules.
import { useState } from 'preact/hooks';
import { personWeek } from '../../lib/calc/rota.js';
import { hm } from '../../lib/calc/format.js';
import { addDays, formatDate } from '../../lib/calc/dates.js';
import { WORKING_TIME } from '../../data/rates.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const emptyWeek = () => DAYS.map(() => ({ s: '', e: '' }));
const START = [
  { name: 'Alex', cells: [{ s: '09:00', e: '17:30' }, { s: '09:00', e: '17:30' }, { s: '', e: '' }, { s: '14:00', e: '22:00' }, { s: '07:00', e: '15:00' }, { s: '', e: '' }, { s: '', e: '' }] },
  { name: 'Sam', cells: [{ s: '', e: '' }, { s: '12:00', e: '20:00' }, { s: '12:00', e: '20:00' }, { s: '12:00', e: '20:00' }, { s: '', e: '' }, { s: '10:00', e: '18:00' }, { s: '10:00', e: '16:00' }] },
  { name: '', cells: emptyWeek() },
];
const MAX_PEOPLE = 25;
const cellText = (c) => (c.s && c.e ? `${c.s}–${c.e}` : '');
const csvCell = (x) => (/[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x);

export default function StaffRota() {
  const [rows, setRows] = useState(START);
  const [week, setWeek] = useState('');
  const [brk, setBrk] = useState('30');
  const [blank, setBlank] = useState(false);
  const breakMins = Math.max(0, Math.min(240, parseInt(brk, 10) || 0));
  const calc = rows.map((r) => personWeek(r.cells, breakMins));
  const grand = calc.reduce((a, x) => a + x.total, 0);
  const perDay = DAYS.map((_, i) => rows.filter((r) => r.cells[i].s && r.cells[i].e).length);
  const dayLabel = (i) => DAYS[i] + (week ? ' ' + formatDate(addDays(week, i), { short: true }).replace(/ \d{4}$/, '') : '');

  const setCell = (ri, di, k, v) => setRows((rs) => rs.map((r, x) => (x !== ri ? r : { ...r, cells: r.cells.map((c, y) => (y !== di ? c : { ...c, [k]: v })) })));
  const setName = (ri, v) => setRows((rs) => rs.map((r, x) => (x !== ri ? r : { ...r, name: v })));
  const add = () => setRows((rs) => (rs.length >= MAX_PEOPLE ? rs : [...rs, { name: '', cells: emptyWeek() }]));
  const remove = (ri) => setRows((rs) => (rs.length <= 1 ? rs : rs.filter((_, x) => x !== ri)));
  const clear = () => setRows((rs) => rs.map((r) => ({ ...r, cells: emptyWeek() })));
  const print = (b) => { setBlank(b); setTimeout(() => window.print(), 50); };
  const download = () => {
    const head = ['Name', ...DAYS.map((_, i) => dayLabel(i)), 'Hours (after breaks)'];
    const lines = [head, ...rows.map((r, i) => [r.name || `Person ${i + 1}`, ...r.cells.map(cellText), calc[i].total.toFixed(2)])];
    lines.push(['Total', ...perDay.map((n) => `${n} on shift`), grand.toFixed(2)]);
    const csv = '﻿' + lines.map((l) => l.map((x) => csvCell(String(x))).join(',')).join('\r\n') + `\r\nBreak of ${breakMins} minutes taken off shifts over 6 hours. Free template: staffcalculator.co.uk/staff-rota-template\r\n`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    a.download = 'staff-rota' + (week ? '-' + week : '') + '.csv';
    document.body.appendChild(a); a.click(); a.remove();
  };

  return (
    <div class="tpl">
      <div class="tpl-controls calc-inputs">
        <div class="fields">
          <label class="field"><span class="field-label">Week starting <small>Optional, a Monday</small></span>
            <span class="field-input"><input type="date" value={week} onInput={(e) => setWeek(e.currentTarget.value)} /></span></label>
          <label class="field"><span class="field-label">Unpaid break <small>On shifts over 6 hours</small></span>
            <span class="field-input"><input type="text" inputMode="numeric" value={brk} style={{ width: '48px' }} onInput={(e) => setBrk(e.currentTarget.value)} /><span>mins</span></span></label>
        </div>
        {breakMins < WORKING_TIME.breakMins && <div class="r-warn">Anyone working more than 6 hours is entitled to a break of at least {WORKING_TIME.breakMins} minutes.</div>}

        <div class="table-scroll rota-scroll">
          <table class="rota">
            <caption class="sr-only">Weekly rota: start and finish time for each person and day</caption>
            <thead><tr><th scope="col">Name</th>{DAYS.map((_, i) => <th scope="col" key={i}>{dayLabel(i)}</th>)}<th scope="col">Hours</th><th scope="col"><span class="sr-only">Remove</span></th></tr></thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={ri}>
                  <th scope="row"><input class="rota-name" type="text" value={r.name} placeholder={`Person ${ri + 1}`} aria-label={`Name of person ${ri + 1}`} onInput={(e) => setName(ri, e.currentTarget.value)} /></th>
                  {r.cells.map((c, di) => (
                    <td key={di} class="rota-cell">
                      <input type="time" value={c.s} aria-label={`${r.name || 'Person ' + (ri + 1)} ${DAY_NAMES[di]} start`} onInput={(e) => setCell(ri, di, 's', e.currentTarget.value)} />
                      <input type="time" value={c.e} aria-label={`${r.name || 'Person ' + (ri + 1)} ${DAY_NAMES[di]} finish`} onInput={(e) => setCell(ri, di, 'e', e.currentTarget.value)} />
                    </td>
                  ))}
                  <td class="rota-total">{hm(calc[ri].total)}{calc[ri].flags.length > 0 && <span class="rota-flag" aria-label={`${calc[ri].flags.length} rule warnings`}>!</span>}</td>
                  <td><button type="button" class="rota-x" aria-label={`Remove ${r.name || 'person ' + (ri + 1)}`} onClick={() => remove(ri)} disabled={rows.length <= 1}>×</button></td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr><th scope="row">On shift</th>{perDay.map((n, i) => <td key={i}>{n}</td>)}<td class="rota-total">{hm(grand)}</td><td></td></tr></tfoot>
          </table>
        </div>
        <div class="tpl-buttons">
          <button type="button" class="btn tpl-btn-2" onClick={add} disabled={rows.length >= MAX_PEOPLE}>Add a person</button>
          <button type="button" class="btn tpl-btn-2" onClick={clear}>Clear shifts</button>
        </div>

        <div aria-live="polite">
          {calc.some((c) => c.flags.length || c.bad) ? (
            <ul class="rota-flags">
              {calc.map((c, i) => [
                ...c.flags.map((f) => <li key={i + f}><strong>{rows[i].name || `Person ${i + 1}`}:</strong> {f}.</li>),
                c.bad ? <li key={i + 'bad'}><strong>{rows[i].name || `Person ${i + 1}`}:</strong> a shift is missing its start or finish time.</li> : null,
              ])}
            </ul>
          ) : <p class="hint">No rest-break or 48-hour problems found in this week. Workers under 18 have stricter limits.</p>}
        </div>

        <div class="tpl-buttons">
          <button type="button" class="btn btn-accent" onClick={download}>Download for Excel (CSV)</button>
          <button type="button" class="btn tpl-btn-2" onClick={() => print(false)}>Print or save as PDF</button>
          <button type="button" class="btn tpl-btn-2" onClick={() => print(true)}>Print a blank rota</button>
        </div>
      </div>

      <article class="tpl-sheet tpl-print-only" aria-hidden="true">
        <h2 class="tpl-title">Staff rota{week && !blank ? ' – week starting ' + formatDate(week) : ''}</h2>
        <table class="rota-print">
          <thead><tr><th>Name</th>{DAYS.map((_, i) => <th key={i}>{blank ? DAYS[i] : dayLabel(i)}</th>)}<th>Hours</th></tr></thead>
          <tbody>
            {(blank ? Array.from({ length: 10 }, () => ({ name: '', cells: emptyWeek() })) : rows).map((r, ri) => (
              <tr key={ri}><td>{r.name}</td>{r.cells.map((c, di) => <td key={di}>{cellText(c)}</td>)}<td>{blank || !calc[ri] ? '' : hm(calc[ri].total)}</td></tr>
            ))}
          </tbody>
        </table>
        <p class="tpl-foot">{blank ? '' : `Hours after a ${breakMins}-minute unpaid break on shifts over 6 hours. `}Free template from staffcalculator.co.uk/staff-rota-template</p>
      </article>
    </div>
  );
}
