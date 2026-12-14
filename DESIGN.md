# StaffCalculator — design system (v1, 14 Dec 2026)

Mockup canvas: https://claude.ai/artifact/XdKBMkFycUiNLi3YBrzpeU (desktop calculator page, mobile page, homepage).

## Positioning
Look like a modern fintech/HR product, not a calculator directory: calm, precise, trustworthy.
- vs employerscalculator.co.uk (dated WordPress look, ad-heavy) → win on cleanliness, speed and trust cues.
- vs timetally.uk (polished SaaS, mint, illustrations, sales CTAs) → match polish, but tool-first: no sales clutter, no stock illustration, faster pages.

## Principles
1. Tool first: H1 + calculator above the fold on every device; result visible without scrolling on desktop.
2. Live results: no "Calculate" button; results update as inputs change (fewer taps, feels instant).
3. Trust on the surface: "Updated for 2026/27", "Rates checked {date}", GOV.UK source links beside figures, formula shown.
4. One accent colour, lots of white space, type does the work. No gradients, emoji, stock photos, or left-border cards.
5. NO ADS at launch (owner, 14 Dec 2026): grow traffic first, add ads later. When ads come: never above the calculator, max 3 per page, labelled, fixed-height slots (no layout shift).
6. Mobile-first (375px): chip buttons ≥44px, native selects/date inputs, 16px input text (stops iOS zoom).

## Tokens
Colour
- ink #0F172A (text, result panel) · body #334155 · muted #64748B (≥4.5:1 on white) · border #E2E8F0 · ground #F8FAFC · card #FFFFFF
- primary #1D4ED8 (buttons, links, selected chips) · primary-dark #1E3A8A (hover) · primary-soft #EFF4FF (tints, examples)
- success text #065F46 on #ECFDF5 / border #A7F3D0 ("Updated for 2026/27")
- result panel: ink background, white number, #CBD5E1 secondary, #93C5FD label
- Dark mode: v2 (invert ground/card, keep primary at #3B82F6)

Type (next/font, self-hosted)
- Headings: Plus Jakarta Sans 700/800, tight tracking (-0.02 to -0.04em)
- Body/UI: Inter 400/500/600
- Scale: H1 44/30 (desktop/mobile) · H2 28/22 · body 16–18 · small 13–14 · result number 64/52

Shape & depth
- Radius: chips/buttons 10px, cards 14–16px, calculator 20px, pills 999px
- Shadow: calculator only — 0 1px 2px rgba(15,23,42,.04), 0 12px 32px rgba(15,23,42,.06)
- Spacing: 4px base; section gap 32px; card padding 20–28px
- Max content width 1200px; desktop = main column + 280px sidebar (sources, related, sidebar ad)

## Components
- Header: logo mark + wordmark "Staff**Calculator**", 4 category links, search ("Find a calculator…"). Mobile: logo + menu button.
- Breadcrumb (also BreadcrumbList schema).
- Trust chips row.
- Calculator card: inputs left (chip groups, selects, toggles) | dark result panel right (big number, summary sentence, breakdown rows, Copy / Print). Stacks on mobile.
- Formula block, Worked example (primary-soft), FAQ accordion (details/summary + FAQPage schema), Sources & checks box, Related calculators list, Footer with disclaimer "Guidance only – not legal advice".
- Homepage: centred hero + big search + popular chips → category sections with 4-up card grid → trust band (ink).

## Performance & accessibility targets
Lighthouse ≥95 mobile; LCP <2s; CLS <0.05 (fixed ad slots); JS per calculator page <60KB gz.
Real buttons/labels, aria-pressed on chips, visible focus rings, 4.5:1 contrast, results announced via aria-live.
