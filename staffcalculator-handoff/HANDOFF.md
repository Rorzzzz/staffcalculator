# StaffCalculator – design handoff

Free UK staff calculators (holiday, pay, sick pay, working time), checked against GOV.UK.
This kit is the approved **v2 design**: Apple-inspired, own teal brand, light + dark.

## What's in this folder

| Path | What it is |
|---|---|
| `design/V2Main.dc.html` | Pro rata holiday calculator – desktop (fluid, works down to phone width) |
| `design/V2Mobile.dc.html` | Pro rata holiday calculator – mobile (390px) |
| `design/V2MobileDark.dc.html` | Wrapper showing the mobile page in dark mode |
| `design/V2Home.dc.html` | Homepage – desktop |
| `design/V2HomeMobile.dc.html` | Homepage – mobile (390px) |
| `design/canvas.json` | Canvas layout index (ignore for the build) |
| `src/holidayCalc.js` | **Source of truth for the maths.** Pure functions, tested |
| `tests/holidayCalc.test.js` | 10 test cases (`npm test`) |

### Reading the `.dc.html` design files
They are design-tool components, not production code:
- Markup between `<x-dc>` and `</x-dc>` is the layout. Inline styles are the exact spacing, sizes and radii.
- `{{name}}` is a value computed in the `<script type="text/x-dc">` class at the bottom (`renderVals()`).
- `<sc-for list=… as=…>` = loop, `<sc-if value=…>` = conditional.
- `t.*` = theme token (see palettes below). Rebuild as real components; don't ship these files.

## Pages

1. **Calculator page** (`/holiday/pro-rata-holiday-calculator`)
   - Hero: eyebrow (category), H1 "Pro rata holiday calculator.", one-line sub, "Updated for 2026/27 · Checked against GOV.UK on [date]".
   - Calculator card: inputs + dark result panel. Desktop: two columns. Mobile: **result on top**, inputs below, so the answer is always on screen.
   - Sections: How it's worked out (formula card + worked example), Common questions (4, `<details>`), Sources + Report an error, Related calculators, footer.
2. **Homepage** (`/`)
   - Hero with H1, search, popular links, and a **live mini calculator** ("Try it now": days per week → full-year entitlement) linking to the pro rata page.
   - "Most used" feature tiles (Holiday entitlement = teal, Statutory sick pay = dark).
   - "All calculators": 4 category cards with list rows (desktop); category tabs + one list (mobile).
   - Trust strip (Checked against GOV.UK · Tested on real examples · Free, no sign-up), footer.

## Calculator behaviour

Inputs (in order):
1. **Working pattern**: Regular hours | Irregular hours (segmented).
2. Regular:
   - Days worked per week: 1–6 (segmented, sliding thumb).
   - Show holiday in: Days | Hours. Hours → "Hours worked per week" field (`inputmode="decimal"`).
   - Which part of the leave year?: Full year | Joining | Leaving.
   - Joining/Leaving → month picker (desktop: 12-button grid; mobile: native `<select>`). Joining = starts on the 1st; Leaving = leaves at month end.
   - Leaving → "Holiday already taken" field → result shows remaining ("X days still to take or be paid for" / "They've taken X more than they've built up").
   - Bank holidays: Included | On top (changes the explanatory line only; the statutory figure doesn't change).
3. Irregular: "Hours worked this pay period" → 12.07% of hours.

Result panel:
- Label, big number (thin weight, tabular numbers), unit, one-line summary.
- **"Example" pill** + "This is an example. Change any answer…" note until the user changes anything (NN/g: avoid misleading defaults).
- Missing input → show "–" and a prompt ("Choose the month they leave."), never a number.
- Cap note when 5.6 × days > 28: "Capped at the 28-day statutory maximum."
- Context: "That's N weeks of their normal working week." + bar comparing them with full-time for the same period (days mode).
- "How we got this" breakdown: full-year entitlement, months, before rounding, rounding rule.
- Buttons: Copy result (shows "✓ Copied" for 1.8s), Share (mobile) / Print or save PDF (desktop).
- Result region is `aria-live="polite"`.

**Use `src/holidayCalc.js` for every number.** Rounding: up to nearest ½ day / ½ hour, never down.

## Design tokens

Font: system stack only – `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`. No web fonts.

| Token | Light | Dark |
|---|---|---|
| bg | #F5F5F7 | #000000 |
| surface (cards) | #FFFFFF | #1C1C1E |
| ink (text) | #1D1D1F | #F5F5F7 |
| sub (secondary text) | #6E6E73 | #A1A1A6 |
| body (long text) | #424245 | #D2D2D7 |
| fill (input rows) | #F2F2F4 | #2C2C2E |
| seg (segmented track) | #E9E9EC | #2C2C2E |
| thumb (segmented thumb) | #FFFFFF | #636366 |
| hair (dividers) | #E3E3E8 | #38383A |
| accent (brand teal) | #0B7A6F | #2CC4B0 |
| onAccent | #FFFFFF | #00201C |
| link | #0B7A6F | #4FD6C3 |
| panel (result / dark tiles) | #1D1D1F | #2C2C2E |
| tint / tintInk (worked example) | #E5F3F1 / #0B5E55 | #0E2B28 / #7FE3D4 |
| header (frosted) | rgba(251,251,253,0.8) + blur(20px) saturate(180%) | rgba(22,22,23,0.8) |
| result accent text | #5FD9C8 | #5FD9C8 |
| example / cap highlight | #FFD58A | #FFD58A |

Type scale: H1 56/64px desktop (34–38px mobile), weight 600, letter-spacing −0.035em · H2 40px (28px mobile) · body 15–17px · result number 104px desktop / 80px mobile, weight 300, letter-spacing −0.05em.
Radii: page cards 24–28px · result panel 20–22px · inputs/segments 12–14px · pills 999px.
Shadow (light only): `0 2px 4px rgba(0,0,0,0.02), 0 16px 40px rgba(0,0,0,0.06)`.
Motion: 0.3s `cubic-bezier(0.3,0.7,0.2,1)` for segment thumbs and bars. Respect `prefers-reduced-motion`.

## Components to build
SiteHeader (frosted, sticky, logo → home, dark-mode toggle) · SegmentedControl (n options, sliding thumb, `aria-pressed` buttons, 44px min height) · MonthGrid / MonthSelect · NumberField · ResultPanel · CompareBars · Disclosure (FAQ / "How we got this") · FeatureTile · CategoryCard · TrustStrip · Footer.

## Requirements
- **Accessibility**: WCAG 2.2 AA. Targets ≥ 44px. Visible `:focus-visible` outline (3px #0E8A7D). Real `<button>`, `<label>`, `<input>`. Contrast checked in both themes.
- **Dark mode**: follow `prefers-color-scheme` by default, with the header toggle as an override (remember it).
- **Performance**: Core Web Vitals "good" – LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1. Static pages, minimal JS (calculator island only).
- **SEO**: "calculator" in titles; one H1 per page; FAQ structured data.
- **No** sign-up, pop-ups or email gates. If ads ever come, reserve their space in the layout (no layout shift).
- Content facts must link to GOV.UK sources (see the Sources block in the design).

## Not designed yet (to-do)
- Mobile menu (hamburger) screen; search results (typing, matches, no results).
- The other 32 calculators (reuse the calculator page template).
- Animated result number (count-up, skipped when reduced motion is on).
- Share sheet / real Copy (navigator.clipboard) / print stylesheet.
- "Change leave year" (currently assumes January–December).
