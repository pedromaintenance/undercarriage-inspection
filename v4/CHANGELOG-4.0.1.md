# 4.0.1-dev.1 — 2026-12-07
Stable preview source: f1d85fea7c05a9a52dffe18dc157f7c1b63f3304, CI 47765476872 (31/31). Published by main commit 1443c4ba7d2927ef260ba459df42d75dbee79a9d, deployment run 47766433059, public release marker verified. The legacy root was checked byte-for-byte.
Development branch: v4.0.1-next. Stable checkpoint branch is not changed.
- Defend against malformed completed-lesson, score and last-slide localStorage values. Preserve valid records, filter out-of-range IDs, clamp stale slide positions. Do not clear browser storage.
- Add unit tests, browser recovery test and nested /preview/ service-worker scope test.
- Version metadata synchronized, dependency graph unchanged.
- New exact-head CI pending. Physical-device, independent technical and language validation still pending. This is not an operational inspection tool or certification.
