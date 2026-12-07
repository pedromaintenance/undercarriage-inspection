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
