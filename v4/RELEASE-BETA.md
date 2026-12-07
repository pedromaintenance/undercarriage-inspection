# TrackLab 4.0 RC 2 — release checklist

Status: development candidate on v4-next, not yet deployed to main.
Scope: independent undercarriage training (steel tracks) in PT-BR, EN-CA, FR-CA.
- 20 lessons, 250 slides, 300 assessment items (236 MCQ, 52 numerical, 6 matching, 6 ordering).
- 24 worked + 6 sequential cases, 12 labs, 6 3D models, 3 motion illustrations, 12 qualitative FMEA rows.
- Original schematic geometry and hypothetical examples; no OEM thresholds or repair instructions.
- Confirm serial and arrangement-specific procedures in authorized documentation. Public references: https://www.cat.com/en_US/articles/for-owners/dozer-undercarriage-maintenance.html ; https://www.cat.com/en_US/articles/for-owners/how-to-check-dozer-track-tension.html ; https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty ; https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty .
- Beta 1 CI passed at f941be0. Beta 2 adds curriculum parity checks, numerical input/output guards, backup conflict and offline-route browser tests. See AUDIT-BETA2.md. Not an independent audit of all content.

## Preview and deployment
1. Check latest v4-next CI and download tracklab-v4-preview and browser evidence artifacts.
2. Serve built dist from HTTP localhost (do not open index.html via file://); offline service worker requires localhost or HTTPS.
3. Review screenshots and manually sample all 20 lessons, all 6 models, French accents, contrast and mobile layout. Review technical content with qualified personnel.
4. Back up existing field records as JSON; older portal progress is not automatically migrated to v4.
5. Obtain owner approval before changing Pages production. Keep previous main commit and published files for rollback. Use a separate deployment commit; never force-push main.
6. Test actual Pages subpath, language URLs, offline update, and storage separation in deployed environment.

## Known limitations
Local records only, no accounts or server synchronization; browser storage may be erased. Student history is not certification. No calibrated RPN, machine-specific wear limits, or physical validation of models. Full-screen/keyboard tests are automated samples, not a complete manual visual/accessibility audit. Release gate: successful latest CI, manual technical and visual acceptance, owner approval.

The Three.js viewport skips rendering while offscreen or in a hidden document; pausing retains the current illustrative pose, reset restores it. Slide arrow keys are handled once by the deck when it has focus. Verify user acceptance with keyboard, mouse and touch.

RC 1: Beta 2 build and 24/25 browser checks passed; initial offline controller check failed. See AUDIT-RC1.md. RC designation is a candidate only; no deployment or independent approval.

RC1 CI passed 29/29; RC2 includes staged Pages tests and artifact packaging. See AUDIT-RC2.md and PAGES-RELEASE.md. Production workflow remains unchanged until approval.

Final preparation: RC2 CI passed 31/31. See FINAL-ACCEPTANCE.md for remaining gates. The proposed deployment workflow is manual-only and not executed on v4-next.

4.0.0 source version is now prepared; acceptance and production deployment remain pending. See FINAL-ACCEPTANCE.md for current status rather than historical RC checklist headings.
