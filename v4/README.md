# TrackLab 4.0 — alpha 2
Exclusively steel-track undercarriage engineering. Branch v4-next; no production deployment.
 
## Run
```sh
cd v4
npm install
npm run validate
npm run dev
npm run build
```
Vue 3 + TypeScript + Vite + Vue Router + Reveal.js + Lucide. Relative build base supports GitHub Pages. The original portal is preserved as public/legacy.html and remains available in main. JSON files contain the existing 121 slides, 104 questions, 12 component profiles, 6 cases and 34 glossary entries in each of three languages. Slides use Reveal's fixed 1280 × 720 stage with a measured body-fit region; mobile reading is separate. New local progress uses separate keys and does not import prior scores yet. Eight interactive engineering laboratories with ECharts and KaTeX are included; ten existing slides have structured mathematical notation. The original field worksheet, practical sign-off, consultation links and previous results remain accessible in the legacy portal. The browser CI must pass before a production switch; an artifact is uploaded after build, not deployed.

## Next milestones
- Verify build and browser layout in CI; capture visual references and expanded diagnosis/fullscreen tests.
- Preserve original full field functionality natively; migrate legacy progress with explicit versioned mapping.
- Expand to 20 lessons, 250 carefully designed slides, 300 reviewed questions, 30 cases and 12 labs; content expansion only after technical review.
- Add offline support and validated mechanical visualizations. ECharts and KaTeX are integrated in alpha 2. No unrelated courses.
- Freeze dependency lockfile after successful installation; use npm ci thereafter. Enable production deployment only after explicit acceptance.

## Alpha 2 engineering scope
Eight didactic labs: ground pressure, tangential force, pitch, wear forecast, change in wear rate, dimensional interval, planning margin and direct cost/hour. All use hypothetical inputs, not OEM limits. Pure calculation functions have unit tests and lab browser tests cover all three locales, invalid input and mobile width. The public main branch is unchanged. See official library docs: https://echarts.apache.org/handbook/en/concepts/chart-size/ and https://katex.org/docs/browser.
