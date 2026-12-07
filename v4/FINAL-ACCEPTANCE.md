# TrackLab 4.0.0 release acceptance — 2026-12-07

## Verified evidence
- RC2 baseline: a1a6524f1a1d96ffb00e06f481d82da565a3c1be; CI https://github.com/pedromaintenance/undercarriage-inspection/actions/runs/47760987615; 31/31 browser checks.
- Release-preparation baseline: febecbbd08e9daa0a03a9dabd29c66d8395a0fc0; CI https://github.com/pedromaintenance/undercarriage-inspection/actions/runs/47762106190; 31/31 browser checks, build and validation passed. Distribution 4,844,330 bytes, entry gzip 303,412 bytes.
- Candidate ZIP artifact 16033863126 downloaded, 83 entries, ZIP CRC integrity check passed. Local Chromium smoke test was blocked by environment policy (ERR_BLOCKED_BY_ADMINISTRATOR); not counted as a pass or product defect. npm registry access from local environment failed DNS resolution; no lockfile was fabricated.
- 49 visual samples reviewed in RC2 (see AUDIT-RC2.md); not exhaustive technical review.

## This cycle
Version promoted to 4.0.0 in source on v4-next only. Production remains unchanged. The version string identifies software, not certification or technical acceptance. Added explicit educational-use warning in all three languages and an exact-version guard to proposed v4 deployment. CI now retains generated npm lockfile as build evidence (not yet tracked or used via npm ci).

## Acceptance checklist — record in PR #1
| Gate | Status | Evidence / responsible |
|---|---|---|
| RC2 and preparation CI | PASS | Above runs |
| Sample visual inspection | PASS (sample) | AUDIT-RC2.md |
| 4.0.0 exact-head CI | Pending | New run |
| Technical review of course and calculations | Pending | Qualified reviewer: record scope, findings, date and disposition |
| PT-BR / EN-CA / FR-CA linguistic review | Pending | Reviewer: record scope and findings |
| Actual phone/tablet | Pending | Device/OS/browser, touch, slide reading, WebGL fallback, offline and backup |
| Owner release acceptance | Pending | Record decision explicitly; do not imply OEM endorsement |
| Merge and manual Pages deployment | Pending | Reviewed PR and run URL |
| Live HTTPS smoke test | Pending | Verify public URL, language, all main routes, offline and legacy access |

For device acceptance: use fictional asset data; save a record, export JSON, close and reopen, import the same JSON, confirm no duplicate, disconnect network after cache confirmation, open an unvisited lesson, restore network and verify update prompt when a new build is available. Test touch and portrait/landscape. Never clear local records as part of normal acceptance.

No curriculum expansion, new OEM limits, physical model certification or operational authorization. No production deployment in this cycle.

## Reproducibility follow-up
4.0.0 CI passed at 066b4bf (run 47764172085), 31/31 browser tests. Package ZIP verified; lock artifact 16035637542 contains a 236,225-byte npm v3 lock with 439 package entries, root version 4.0.0, registry.npmjs.org resolved URLs. SHA-256 7ac1453fe5a3dbbe0d8df55ab3a6c65e4e9d38181d74cbd58cdebdffd5105ba9. CI bootstrap recovers this exact lock with checksum verification, then runs npm ci. Production requires a tracked lock; do not dispatch until it is committed and CI passes. No claim of physical or independent technical acceptance.

Lockfile now committed byte-for-byte from the approved artifact (Git blob b9b8043f83f941e85b15a5f84ea5ddc33c4225fe). Removed temporary artifact recovery/log step; CI and proposed production use npm ci from tracked lock. Bootstrap npm ci and content validation succeeded before build; exact new head CI remains required. No production deployment.

## Owner release authorization
The owner tested the published preview and explicitly authorized publication on 2026-12-07. Exact source f1d85fea7c05a9a52dffe18dc157f7c1b63f3304 passed npm ci, validation, build and all 31 browser tests (run 47765476872); public preview deployment 47766433059 passed HTTPS verification. Owner acceptance applies to the educational software, not independent technical, linguistic, physical-device or OEM approval. Promote the identical tested artifact to the project root, retain legacy.html and preview/, and record deployment result separately. No 4.0.1 code included. Qualified technical and linguistic review and documented physical-device acceptance remain open.
