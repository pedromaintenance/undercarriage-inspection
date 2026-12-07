# TrackLab 4.0 — alpha 7
Exclusively steel-track undercarriage engineering. Branch v4-next; no production deployment.
 
## Run
```sh
cd v4
npm install
npm run validate
npm run dev
npm run build
```
Vue 3 + TypeScript + Vite + Vue Router + Reveal.js + Lucide. Relative build base supports GitHub Pages. The original portal is preserved as public/legacy.html and remains available in main. JSON files contain the existing 177 slides, 152 questions, 12 component profiles, 14 cases and 34 glossary entries in each of three languages. Slides use Reveal's fixed 1280 × 720 stage with a measured body-fit region; mobile reading is separate. New local progress uses separate keys and does not import prior scores yet. Eight interactive engineering laboratories with ECharts and KaTeX are included; ten existing slides have structured mathematical notation. The original field worksheet, practical sign-off, consultation links and previous results remain accessible in the legacy portal. The browser CI must pass before a production switch; an artifact is uploaded after build, not deployed.

## Next milestones
- Verify build and browser layout in CI; capture visual references and expanded diagnosis/fullscreen tests.
- Preserve original full field functionality natively; migrate legacy progress with explicit versioned mapping.
- Expand to 20 lessons, 250 carefully designed slides, 300 reviewed questions, 30 cases and 12 labs; content expansion only after technical review.
- Add offline support and validated mechanical visualizations. ECharts and KaTeX are integrated in alpha 2. No unrelated courses.
- Freeze dependency lockfile after successful installation; use npm ci thereafter. Enable production deployment only after explicit acceptance.

## Alpha 2 engineering scope
Eight didactic labs: ground pressure, tangential force, pitch, wear forecast, change in wear rate, dimensional interval, planning margin and direct cost/hour. All use hypothetical inputs, not OEM limits. Pure calculation functions have unit tests and lab browser tests cover all three locales, invalid input and mobile width. The public main branch is unchanged. See official library docs: https://echarts.apache.org/handbook/en/concepts/chart-size/ and https://katex.org/docs/browser.

## Alpha 3 — Component engineering
Five additional trilingual lessons (35 slides, 30 questions and five fictional cases): chains and rails; pins, bushings and seals; shoes and fasteners; sprockets and engagement; rollers and idlers. Existing slides and questions retained; reused conceptual diagrams are illustrative, not OEM drawings. Original 24-question final kept; integrated exam samples 24 questions with at least one from each of 13 topics. New topic tests require 5/6 plus critical items. Previous v4 exam scores migrate from keys 8/9 to 100/101. Source guidance is public Caterpillar material linked in the technical library; exact limits and procedures remain serial-specific. Alpha 2 browser tests identified horizontal overflow at 390px; alpha 3 addresses intrinsic grid sizing and retains the mobile regression assertion. CI required before production deployment.

## Alpha 4 mechanical studio
Six original procedural Three.js assemblies: conventional pin/bushing, illustrative sprocket and arc, conceptual roller cutaway, mechanical recoil, two-roller bogie and cast track pad. Orbit/zoom, part selection, isolation, exploded views, qualitative motion (except cast pad) and one identification exercise per model. Colours encode functions, not metallurgy. No model depicts OEM geometry, fits, dimensions, torque, pressure or a service procedure. Three.js is loaded asynchronously when the atlas is opened; 2D/text fallback and explicit GPU resource disposal provided. CI uses Chromium software WebGL and tests model changes, fallback and mobile layout. Docs: https://threejs.org/docs/pages/OrbitControls.html and https://threejs.org/manual/pages/how-to-dispose-of-objects.html.

### Further component engineering
Three added lessons on adjustment/recoil, suspension and hydraulic mining shovel undercarriage (6030 focus), 21 slides, 18 questions, three cases. Now 16 lessons, 177 slides, 152 questions, 14 cases and 8 labs, each in three locales. The 24-question mock exam covers all 16 topics. Component lessons link to relevant 3D models. Technical public sources: Cat dozer track tension, hydraulic mining shovel undercarriages and 6030 public product page, linked in library. No confidential dimensions or adjustment instructions. The alpha 3 CI passed all tests; alpha 4 still requires its own CI pass.

Regression fix: reselecting the active model must not clear viewer readiness. Browser tests retain control-enabled assertions and capture model viewport PNGs for review; CI uploads the evidence whether tests pass or fail. No production switch.

## Alpha 5 — engineering laboratories
Four additional ECharts/KaTeX labs: ideal two-support reactions, simplified three-reading uncertainty, ideal linear elastic energy and replacement scenario costs including downtime. Twelve labs total. No OEM load rating, service limit, energy release or release authorization. Uncertainty example follows simplified independent components, with k=2 not a guaranteed coverage probability. Sources: https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-3-type-evaluation-standard-uncertainty and https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc521.htm. Unit tests include invalid and boundary inputs.

### Alpha 5 diagnosis studio
12 qualitative FMEA rows with search, triage filter, CSV export and conceptual SVG signatures. Six two-stage guided cases (12 additional decisions), separate from the 14 existing worked cases and 152 exam questions. Triage categories are teaching prompts, not calibrated severity/occurrence/detection or RPN; no operational approval. All three locales. CI validates content and decision navigation including incorrect answers. Sources: public Cat dozer maintenance and NIST TN 1297 linked in the library. Main unchanged.

## Alpha 6 — field inspection and condition monitoring
Native trilingual field module: inspection metadata, six observation checks, linked readings, location record map, printable report and CSV, local IndexedDB via Dexie, JSON backup/merge (conflicting IDs rejected transactionally), delete with confirmation. Raw dimensions or externally determined OEM percentages only. Series keys include asset, serial, arrangement, component, side, position, instance, measurand, method, reference and unit. Signed two-point rate per 100 h; no automatic service-life prediction or operational release. Duplicate hours and reversed dates suppress trend. Local-only storage, no accounts/sync, no confidential records; retain backups. PWA precaches built assets and legacy portal on first successful online visit; offline availability requires service-worker installation and browser storage. Print report is browser print/PDF, not certified report. Existing learner progress remains in localStorage. Docs: https://dexie.org/docs/Version/Version.stores%28%29 and https://vite-pwa-org.netlify.app/workbox/generate-sw. CI checks schema, comparability, CSV, browser persistence and offline reload. Main unchanged.

PWA uses the existing Pedro Maintenance SVG icon and explicit user-confirmed updates instead of automatic reloads. Connectivity/cache indicator is informational, not a guarantee of persistent offline availability. Save drafts before updating.

## Alpha 7 — advanced engineering
Four trilingual lessons (335 min proposed): materials and metallurgy, tribology, metrology, and reliability/economic intervention. 20 lessons, 213 slides, 176 multiple-choice questions, 18 worked cases plus six sequential cases. Examples are original and hypothetical; no assumed OEM metallurgy, wear coefficients or limits. Public Cat mining undercarriage guidance and NIST TN 1297 linked. Alpha 6 CI passed including offline field test. Main unchanged.

### Applied practice
24 trilingual exercises: 12 numeric answers (absolute tolerances, signed input, decimal comma or point, no grouping), six matching sets and six logical ordering sets. Separate from the 176 MCQs; session-only feedback, no effect on exam scores. Total 200 assessment items/sets plus separate cases and visual exercises. No service sequences or authorization. Browser tests exercise each format in every locale. General tribology references: https://www.doitpoms.ac.uk/tlplib/tribology/printall.php and https://pmc.ncbi.nlm.nih.gov/articles/PMC5398515/. Next milestone: increase assessment diversity, develop richer diagrams, reach remaining slide/case targets, and validate release candidate.

## Alpha 8 — visual and applied consolidation
20 original localized SVG diagrams, 11 worked reasoning/calculation slides and six new worked diagnostic cases embedded in the curriculum. 250 slides, 24 worked cases plus six sequential cases, 20 lessons. All new illustrations are conceptual and not OEM geometry. Reading mode now shows diagrams; duplicate exercise body removed. Public Cat maintenance guidance and NIST TN 1297 remain references. Alpha 7 passed CI; main unchanged.

Alpha 8 assessment expansion: 40 original multiple-choice questions (two per topic) and 24 additional numerical worked problems. 216 MCQs and 48 applied exercise sets = 264. Topic tests retain 10/6 question lengths and include available critical items, so previous denominators remain comparable in size, not necessarily in difficulty. Integrated mock prioritizes one critical item per topic where available. All data fictional.

Local item-level learning history (latest answer, attempts, number correct, timestamp) persists across sessions. Dashboard distinguishes coverage from accuracy on attempted items and shows lesson completion independently. Pre-Alpha 8 scores are preserved but cannot reconstruct per-item performance. No accounts, certification or remote telemetry. Storage can be cleared by the browser.

Three user-controlled motion illustrations embedded in five relevant lessons: rolling versus blocked rotation, fixed versus loose abrasive particles, and ideal static reaction redistribution. Start paused, support manual phase control, and stop on unmount. Qualitative rather than physics simulation. Browser tests exercise controls and mobile width. Remaining roadmap: 36 additional assessment items to target 300; Beta release requires full CI, visual review, and production deployment decision.

## Beta 1 — consolidation
300 assessment items: 236 MCQs and 64 applied exercise sets (52 numerical, six matching, six ordering). 20 new scenario MCQs, one per topic, plus 16 quantitative exercises including correlated uncertainty, elastic energy, weighted rates and planning sensitivity. 250 slides, 30 cases (24 worked + six sequential), 12 labs and six 3D assemblies unchanged. Earlier exam lengths and records retained. The educational content is not a service manual or a certification. Main unchanged.

Beta 1 release preparation: see [release checklist](RELEASE-BETA.md). Route-level lazy loading, localized control names, skip-to-content, fullscreen fallback, keyboard navigation, improved qualitative contact motion and screenshot regression samples. No new dependencies. No production deployment.

## RC 1 — qualification candidate
Beta 2 CI: 24/25 browser checks passed; offline controller initialization failed. RC 1 addresses first-activation control, conceptual joint kinematics and invalid locale handling, adds geometry and mobile reading regression tests. See [audit record](AUDIT-RC1.md). No production deployment.

## RC 2 — release packaging and acceptance
RC1 passed all 29 browser tests. RC2 adds a staged Pages package (no deployment), subpath and service-worker scope tests, build-size guardrails, named dashboard progress bars, direct practice navigation, dark fullscreen surround and more representative visual evidence. See [AUDIT-RC2.md](AUDIT-RC2.md) and [PAGES-RELEASE.md](PAGES-RELEASE.md).

## 4.0 — final release preparation
RC2 passed 31/31 browser checks and package budgets. The proposed main workflow is manual-only, validates/builds/tests before uploading the same package, and supports legacy rollback. The release candidate designation remains until acceptance. See [FINAL-ACCEPTANCE.md](FINAL-ACCEPTANCE.md). No production deployment.

## 4.0.0 — version promotion (not deployed)
Release-preparation CI passed 31/31. Source version promoted to 4.0.0; final deployment guard and educational disclaimer added. See FINAL-ACCEPTANCE.md for open acceptance gates. Generated npm lockfile retained as CI evidence. No production deployment or certification.

## 4.0.1 development cycle 1
Public preview is pinned to tested 4.0.0 checkpoint f1d85fe at https://pedromaintenance.github.io/undercarriage-inspection/preview/; no preview deployment from this maintenance branch. New schema validation for local learning progress preserves valid records and safely filters invalid ones; positions are clamped to existing slides. Nested preview scope and malformed storage regressions added. No curriculum, IndexedDB schema or storage key changes. The new CI must pass before promotion.

## 4.0.1-dev.2
Resume the last visited lesson, with its saved slide position and shareable lesson query. Learning-only backup supports conservative conflict-rejecting merge across browsers; field JSON remains separate. Storage is local and not transactional. See CHANGELOG-4.0.1.md. Public release unchanged.

## 4.0.1-dev.3
Technical search: 340 entries per locale (20 lessons, 250 slides, 12 atlas cards, 24 worked cases and 34 glossary terms), accent-insensitive keyword matching, category filters, local-only index, precise lesson/slide and library-item links. Glossary terms searchable in all three languages. Assessment answer keys and hidden case solutions excluded; no question bank or laboratory internals indexed. No technical content changes. See CHANGELOG-4.0.1.md.

## 4.0.1-dev.4
Mobile-first usability: expandable navigation, compact lesson picker, automatic portrait reading, full-width text and compact landscape fullscreen. User feedback from physical Android device motivated this change. Desktop layout remains available; see CHANGELOG-4.0.1.md. No new dependencies or production deployment.

## 4.0.1-dev.5
Immersive slide presentation: no toolbars, three overlay buttons, landscape lock request on supported browsers, manual rotation fallback, previous reading mode restored on exit. See CHANGELOG-4.0.1.md. Production unchanged.
