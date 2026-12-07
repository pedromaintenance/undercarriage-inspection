# RC2 acceptance record — 2026-12-07
Baseline f698423d6e4bd4100a0febbfaf5eda178f0ac2e1; RC1 CI https://github.com/pedromaintenance/undercarriage-inspection/actions/runs/47757237957 passed 29/29 browser tests, build and validation. Offline controller test passed. Baseline precache 82 entries, 4709.75 KiB; main JS 1566.73 kB / 303.35 kB gzip (Vite output); Three.js viewer 517.10 kB and chart chunk 547.68 kB. These are build sizes, not load-time measures.
## Visual evidence actually reviewed
Downloaded browser artifact 16033250324 and inspected contact sheets of all 29 PNGs: six exploded model views, three fullscreen end-of-lesson screens, twenty mobile PT-BR exercise screens. No obvious clipping in the sample; models remain conceptual, not OEM. White surround visible on fullscreen screenshots; corrected background CSS. Mobile screenshots only captured end exercises; added midpoint samples and geometry checks. Fullscreen screenshot now targets content rather than only final exercise. Not exhaustive visual or engineering acceptance of 750 slides.
## RC2 changes
- Staged Pages package including .nojekyll, test server using actual project path, two browser tests for routing, manifest, SW scope, offline, legacy, named progress and emulated touch. Production workflow untouched.
- Build budget: 7 MiB raw complete package, 400 KiB gzip main entry; guardrails chosen from RC1 measurements, not universal performance targets. No actual device timing claimed.
- Direct practice navigation and accessible progress names. Fullscreen dark surround and more representative screenshots.
## Release gate
RC2 CI at exact head, actual Pages HTTPS deployment smoke test (after owner approval), independent technical/linguistic signoff, real-device acceptance and update/rollback checks still required. See PAGES-RELEASE.md. Main remains unchanged. No new curriculum or database schema changes.
