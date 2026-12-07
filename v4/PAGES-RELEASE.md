# Pages release procedure (candidate, not deployed)
Current production deploy workflow copies only root index.html. Do not merge or run production deployment until owner approval and acceptance.
## Build and rehearse
From v4: npm install; npm run validate; npm run build; npm run prepare:pages; npm test (Chromium installed).
pages-candidate contains dist plus .nojekyll, including legacy.html, sw.js and manifest. The separate CI artifact tracklab-v4-pages-candidate is a deployable directory, not a live site.
The test server mounts it at /undercarriage-inspection/ and returns 404 outside this path; tests cover deep hash routes, language, offline, SW scope, manifest start URL and legacy navigation.
## Production change (future, explicit approval)
1. Verify exact candidate commit and green CI; review technical/visual and device acceptance. Back up field JSON; note origin-scoped storage and preserve prior main SHA b3be1446f63781a446b4d70d5afc3dd9e4991901. Do not assume data moves across origins.
2. Use reviewed deployment commit on main: build v4 from the accepted source and copy pages-candidate contents (including hidden files) into the Pages artifact, replacing the current copy-index-only step. Keep legacy.html reachable. Do not force-push or delete legacy sources.
3. After deployment, open HTTPS project URL, test routes, locale, legacy, offline after first online load, update prompt and field backup/restore with fictional data. Check no missing assets, console errors or blank view.
4. If regression blocks use, revert the deployment commit via a new commit to main, run previous Pages workflow and verify the legacy page. Existing installed SW clients may still have cached v4 until online update or site-specific SW unregister; export data before clearing anything. Rollback does not guarantee deletion or restoration of browser-local data.
No production change in RC2. Local staging approximates path behavior, not GitHub CDN/TLS.
