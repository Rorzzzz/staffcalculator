// Right to work expiry tracker: one row per person, saved only in this browser (localStorage).
// Dates from src/lib/calc/sponsor.js (Employer's guide to right to work checks, Oct 2026).
import { useState, useEffect } from 'preact/hooks';
import { rtwTrackerRow } from '../../lib/calc/sponsor.js';
import { formatDate, addDays } from '../../lib/calc/dates.js';
import { todayISO } from '../../data/rates.js';

const KEY = 'sc-rtw-tracker';
const MAX = 200;
const STATUS = [
  ['limited', 'Time-limited permission'],
  ['pvn', 'Positive Verification Notice'],
  ['unlimited', 'No time limit (British, Irish, settled, EUSS)'],
  ['left', 'Has left'],
];
const DATE_LABEL = { limited: 'Permission ends', pvn: 'Date on PVN', left: 'Last day of work' };
const EXAMPLE = [
  { name: 'Example: A.B. (payroll 104)', status: 'limited', date: '2027-01-10', pending: false, checked: '2025-01-06' },
  { name: 'Example: C.D. (payroll 117)', status: 'pvn', date: '2026-08-03', pending: false, checked: '2026-08-03' },
  { name: 'Example: E.F. (payroll 120)', status: 'unlimited', date: '', pending: false, checked: '2024-05-20' },
];
const blank = () => ({ name: '', status: 'limited', date: '', pending: false, checked: '' });
const ORDER = { overdue: 0, soon: 1, upcoming: 2, ok: 3, none: 4 };
const BADGE = { overdue: 'Overdue', soon: 'Due within 30 days', upcoming: 'Due within 90 days', ok: 'OK', none: 'No re-check' };
const csvCell = (x) => (/[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x);
const icsDate = (iso) => iso.replace(/-/g, '');
const icsText = (s) => s.replace(/[\\;,]/g, (m) => '\\' + m).replace(/\n/g, '\\n');

export default function RtwTracker() {
  const [rows, setRows] = useState(EXAMPLE);
  const [loaded, setLoaded] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const today = todayISO();
  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (Array.isArray(v)) setRows(v.length ? v : [blank()]); } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) try { localStorage.setItem(KEY, JSON.stringify(rows)); } catch {} }, [rows, loaded]);

  const set = (i, patch) => setRows((rs) => rs.map((r, x) => (x === i ? { ...r, ...patch } : r)));
  const add = () => setRows((rs) => (rs.length >= MAX ? rs : [...rs, blank()]));
  const remove = (i) => setRows((rs) => (rs.length <= 1 ? [blank()] : rs.filter((_, x) => x !== i)));
  const clearAll = () => { if (!confirm) { setConfirm(true); setTimeout(() => setConfirm(false), 4000); return; } setRows([blank()]); setConfirm(false); };

  const calc = rows.map((r) => rtwTrackerRow({ status: r.status, date: r.date, pending: r.pending, today }));
  const order = rows.map((_, i) => i).sort((a, b) => {
    const ua = calc[a].status === 'ok' ? ORDER[calc[a].urgency] : 5, ub = calc[b].status === 'ok' ? ORDER[calc[b].urgency] : 5;
    return ua - ub || String(calc[a].due || '').localeCompare(String(calc[b].due || ''));
  });
  const counts = calc.reduce((a, c) => { if (c.status === 'ok') a[c.urgency] = (a[c.urgency] || 0) + 1; return a; }, {});
  const label = (r, i) => r.name.trim() || `Person ${i + 1}`;

  const download = (name, type, text) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
  };
  const csv = () => {
    const head = ['Name or reference', 'Status', 'Date', 'Application pending', 'Last check done', 'Re-check by', 'Keep records until', 'Status now'];
    const lines = [head, ...order.map((i) => { const r = rows[i], c = calc[i];
      return [label(r, i), STATUS.find((s) => s[0] === r.status)[1], r.date, r.pending ? 'Yes' : '', r.checked, c.due || '', c.keepUntil || '', c.status === 'ok' ? BADGE[c.urgency] : 'Date missing']; })];
    download(`right-to-work-tracker-${today}.csv`, 'text/csv;charset=utf-8', '﻿' + lines.map((l) => l.map((x) => csvCell(String(x))).join(',')).join('\r\n') + '\r\nFree tracker: staffcalculator.co.uk/right-to-work-checklist\r\n');
  };
  const ics = () => {
    const ev = [];
    const stamp = today.replace(/-/g, '') + 'T000000Z';
    rows.forEach((r, i) => { const c = calc[i]; if (c.status !== 'ok' || c.kind !== 'check') return;
      const who = label(r, i);
      const add1 = (d, title, desc) => ev.push(['BEGIN:VEVENT', `UID:rtw-${i}-${d}-${title.length}@staffcalculator.co.uk`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${icsDate(d)}`, `DTEND;VALUE=DATE:${icsDate(addDays(d, 1))}`, `SUMMARY:${icsText(title)}`, `DESCRIPTION:${icsText(desc)}`, 'END:VEVENT'].join('\r\n'));
      if (c.reminder && c.reminder >= today) add1(c.reminder, `Right to work re-check coming up: ${who}`, `Follow-up check due by ${formatDate(c.due)}.`);
      if (c.due >= today) add1(c.due, `Right to work re-check due: ${who}`, r.status === 'pvn' ? 'PVN protection ends tomorrow. Do a follow-up check today at the latest.' : 'Permission ends today. Do a follow-up check on or before today to keep your statutory excuse.');
    });
    download('right-to-work-reminders.ics', 'text/calendar;charset=utf-8', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//StaffCalculator//Right to work tracker//EN', ...ev, 'END:VCALENDAR'].join('\r\n') + '\r\n');
  };

  return (
    <div class="rtw">
      <div class="rtw-summary">
        <span class={'rtw-pill u-overdue' + (counts.overdue ? '' : ' zero')}>{counts.overdue || 0} overdue</span>
        <span class={'rtw-pill u-soon' + (counts.soon ? '' : ' zero')}>{counts.soon || 0} due within 30 days</span>
        <span class={'rtw-pill u-upcoming' + (counts.upcoming ? '' : ' zero')}>{counts.upcoming || 0} within 90 days</span>
      </div>
      <ul class="rtw-list">
        {order.map((i) => { const r = rows[i], c = calc[i];
          return (
            <li class={'rtw-row u-' + (c.status === 'ok' ? c.urgency : 'missing')} key={i}>
              <div class="rtw-fields">
                <label class="rtw-f rtw-name"><span>Name or reference</span><input type="text" value={r.name} placeholder="Initials or payroll number" onInput={(e) => set(i, { name: e.currentTarget.value })} /></label>
                <label class="rtw-f"><span>Right to work</span>
                  <select value={r.status} onChange={(e) => set(i, { status: e.currentTarget.value })}>{STATUS.map(([v, l]) => <option value={v} key={v}>{l}</option>)}</select></label>
                {r.status !== 'unlimited' && <label class="rtw-f"><span>{DATE_LABEL[r.status]}</span><input type="date" value={r.date} onInput={(e) => set(i, { date: e.currentTarget.value })} /></label>}
                <label class="rtw-f"><span>Last check done</span><input type="date" value={r.checked} onInput={(e) => set(i, { checked: e.currentTarget.value })} /></label>
                {r.status === 'limited' && <label class="check rtw-pending"><input type="checkbox" checked={r.pending} onChange={(e) => set(i, { pending: e.currentTarget.checked })} />Extension applied for in time</label>}
              </div>
              <div class="rtw-out">
                {c.status !== 'ok' ? <span class="rtw-badge">Add the date</span> : c.kind === 'check' ? (
                  <>
                    <span class="rtw-badge">{BADGE[c.urgency]}</span>
                    <strong>Re-check by {formatDate(c.due, { short: true })}</strong>
                    <small>{c.days < 0 ? `${-c.days} days ago` : c.days === 0 ? 'Today' : `In ${c.days} days`}{c.graceEnds ? ` · if still pending, get a PVN by ${formatDate(c.graceEnds, { short: true })}` : ''}</small>
                  </>
                ) : c.kind === 'keep' ? (
                  <>
                    <span class="rtw-badge">Left</span>
                    <strong>Keep check copies until {formatDate(c.keepUntil, { short: true })}</strong>
                    <small>{c.keepUntil < today ? 'You can now securely destroy them.' : 'Then securely destroy them.'}</small>
                  </>
                ) : (
                  <>
                    <span class="rtw-badge">No re-check</span>
                    <strong>No follow-up check needed</strong>
                    <small>Keep the first check for the employment and 2 years after.</small>
                  </>
                )}
                <button type="button" class="rota-x" aria-label={`Remove ${label(r, i)}`} onClick={() => remove(i)}>×</button>
              </div>
            </li>
          ); })}
      </ul>
      <div class="tpl-buttons rtw-buttons">
        <button type="button" class="btn btn-accent" onClick={add} disabled={rows.length >= MAX}>Add a person</button>
        <button type="button" class="btn tpl-btn-2" onClick={ics}>Add reminders to calendar</button>
        <button type="button" class="btn tpl-btn-2" onClick={csv}>Download for Excel</button>
        <button type="button" class="btn tpl-btn-2" onClick={() => window.print()}>Print</button>
        <button type="button" class="btn tpl-btn-2" onClick={clearAll}>{confirm ? 'Tap again to delete everyone' : 'Clear all'}</button>
      </div>
    </div>
  );
}
