# Pages release and rollback procedure
Status: proposed workflow on v4-next, not deployed. RC2 and release preparation accepted by automated CI only; source version 4.0.0 pending exact-head CI and human acceptance. Previous main SHA: b3be1446f63781a446b4d70d5afc3dd9e4991901.
## Before release
- Record qualified technical and language acceptance, physical-device testing, and approval in the release PR; do not represent automated tests as OEM approval.
- Export any existing field JSON and retain the old portal data. Storage is origin-scoped, not automatically migrated. Never clear site data as part of normal deployment.
- Verify the 4.0.0 source version and exact new head CI.
- Merge reviewed PR to main. The proposed workflow does not deploy on merge; dispatch Deploy TrackLab to GitHub Pages on main with target=v4.
## Workflow
For v4: install via npm ci, validate, build, install Chromium, run complete browser suite (including preparation and project-subpath checks), upload the exact tested pages-candidate directory, then deploy using Pages environment. For legacy: stage original root index.html and legacy.html with .nojekyll. No v4 validation is required to restore legacy. Main-only guard applies to both modes. No force-push. Production uses npm ci and requires a tracked package-lock.json; build and tests execute in the same run as upload. The approved 4.0.0 lock is being recovered via checksum-verified CI bootstrap for tracking before release. The v4 dispatch checks version 4.0.0 before building.
## Post-deployment
Open the actual HTTPS Pages URL on desktop and a physical phone. Verify home, languages, lessons, labs, atlas, practice, field backup/restore with fictional data, legacy, offline after first online load and update prompt. Record exact deployed SHA and run URL. No certification or machine operating authorization.
## Rollback
If blocking regression: manually dispatch same workflow on main with target=legacy, verify root and legacy.html. Existing v4 service workers can continue serving cached files until online update; if needed, back up field JSON and unregister only the service worker for this site via browser DevTools (Application > Service Workers > Unregister), then reload online. Do not clear IndexedDB or localStorage. Legacy rollback does not migrate records. If the workflow itself is defective, revert it via a new commit and use the previous known-good workflow; verify actual publication. 

The approved 4.0.0 package-lock.json is tracked; temporary bootstrap removed. Both workflows use npm ci directly.
