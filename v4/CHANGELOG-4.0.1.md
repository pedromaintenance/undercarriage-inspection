# 4.0.1-dev.1 — 2026-12-07
Stable preview source: f1d85fea7c05a9a52dffe18dc157f7c1b63f3304, CI 47765476872 (31/31). Published by main commit 1443c4ba7d2927ef260ba459df42d75dbee79a9d, deployment run 47766433059, public release marker verified. The legacy root was checked byte-for-byte.
Development branch: v4.0.1-next. Stable checkpoint branch is not changed.
- Defend against malformed completed-lesson, score and last-slide localStorage values. Preserve valid records, filter out-of-range IDs, clamp stale slide positions. Do not clear browser storage.
- Add unit tests, browser recovery test and nested /preview/ service-worker scope test.
- Version metadata synchronized, dependency graph unchanged.
- New exact-head CI pending. Physical-device, independent technical and language validation still pending. This is not an operational inspection tool or certification.

## 4.0.1-dev.2 — 2026-12-07
Official 4.0.0 Pages deployment confirmed: run 47771319163. Dev.1 passed 33/33 (run 47766703973).
- Resume last visited lesson and remembered slide, synchronize lesson query on selection. One new optional localStorage key; existing keys unchanged.
- Learning-only JSON export/import, schema 1. Conservative merge: union completions, identical score/history records idempotent, divergent overlapping score/history records reject entire import, local slide positions and last lesson take priority. No attempt summation or overwrite. Validation before assignments, localStorage persistence is not transactional; no cloud sync or multi-tab conflict resolution. Local write failures surface a warning. Field database is separate.
- Unit and browser tests for validation, resume/reload and backup conflict/export. No change to technical content, assessment criteria, field schema or dependency graph.
- Public 4.0.0 remains pinned; new exact-head CI pending.

## 4.0.1-dev.3 — 2026-12-07
Dev.2 CI 47772813567 passed 35/35 browser tests. Added local technical search over 340 entries per locale with token-AND matching, title ranking, filters, result excerpts and precise navigation. Glossary is trilingual; other content matches current locale. Excludes quiz bank, hidden slide/case answers, labs, sequential cases and 3D model internals; no semantic/fuzzy search. Added unit coverage on all localized content and two browser scenarios for deep links, reload, offline search, glossary/atlas filtering and mobile width. Exact-head CI pending. Public 4.0.0 and learning/field storage schemas unchanged; no new dependencies.

## 4.0.1-dev.4 — mobile-first correction
Dev.3 CI passed 37/37 (47774179490). Owner reported real Android portrait/landscape usability issues: horizontally hidden navigation, long curriculum before content and small scaled slides. Reordered roadmap to prioritize mobile: compact header, expandable all-destination menu, grouped native lesson selector, portrait reading default (manual override per lesson), automatic orientation change until manual override, full-width reading and compact landscape fullscreen controls. Existing desktop curriculum and presentation retained. Added four portrait widths and landscape/rotation checks; adapted old mobile tests to new controls while keeping all 20 lessons in three locales. Exact-head CI pending. No changes to technical content, field or learning schemas, or production.

## 4.0.1-dev.5 — immersive presentation
Dev.4 CI passed 42/42 (47839632988). Owner clarified fullscreen must show only the slide, left/right overlay navigation and corner exit, with automatic landscape on entry. Fullscreen now forces presentation mode even from portrait reading; hides both toolbars, occupies full viewport with zero Reveal margin, adds exactly three overlay controls, requests native fullscreen and landscape orientation lock, unlocks on exit and restores responsive or manually selected reading mode. Browser denial falls back to a fixed viewport presentation; rotation then depends on device/browser. No guarantee of native orientation lock across browsers. Existing fullscreen layout tests adapted to arrow navigation; added two cases for mocked orientation API and denied native APIs. No content or production changes. Exact-head CI pending.

Dev.5 CI 47840717818: validation passed; build blocked by missing configure() method in the local Reveal declaration. Added the declaration for the existing runtime API. Owner requested public preview for physical-device testing; production 4.0.0 remains pinned.

Dev.5 follow-up: corrected Reveal events overwriting the authoritative saved slide on layout while hidden (42/44 passed, run 47841107340). App navigation owns slide index, hidden-stage layout skipped, touch navigation disabled in favour of explicit controls. Owner requested main URL publication. This rollout uses immediate service-worker activation and update checks on focus; existing tabs may need a normal refresh after activation. No storage reset. Full CI required before publishing. Preserve prior hashed assets and 4.0.0 checkpoint for rollback.
