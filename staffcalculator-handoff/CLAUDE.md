# StaffCalculator – instructions for Claude Code

- Read `HANDOFF.md` first. It is the spec: pages, behaviour, tokens, requirements.
- `design/*.dc.html` are the approved visual designs (design-tool format, explained in HANDOFF.md). Match them closely; rebuild as real components.
- All calculation logic comes from `src/holidayCalc.js`. Don't re-derive the maths. Keep `npm test` passing and add tests when you add calculators.
- System fonts only. Light + dark themes from the token table. WCAG 2.2 AA, 44px targets, `prefers-reduced-motion` respected.
- No sign-up, pop-ups or tracking scripts unless asked.
- Before finishing a page: run the tests, check it at 390px and 1440px, and check both themes.
