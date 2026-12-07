# TrackLab 4.0 RC 1 — qualification record
Date: 2026-12-07. Base: 3948ccebe88e9ef1286a1f57310459d6651dfe88. Main baseline: b3be1446f63781a446b4d70d5afc3dd9e4991901.
## Beta 2 evidence
https://github.com/pedromaintenance/undercarriage-inspection/actions/runs/47756263982
Validation and build passed. Browser: 24/25 passed, including three complete deck layout traversals and backup import/reimport/conflict rollback. One failure: offline test awaited ready but no controlling service worker within 5 seconds. The previous field offline reload test passed. This is not proof of a general offline failure.
## RC1 corrections
- Workbox clientsClaim enabled while retaining prompt update strategy; readiness UI only claims readiness when controller exists; offline browser test still requires a controller, now with 30-second polling and status assertion. This is a proposed correction until CI passes.
- Conceptual conventional track joint: outer link eyes now seat around pin; inner link eyes around bushing. Pin and outer links oscillate together relative to bushing and inner links. Removed artificial pin tab. Raycast checks all ancestor visibility for nested part grouping. No actual fits/tolerances or OEM drawings.
- All six geometry generators inspected at source level. Sprocket rotates a static arc, roller is a cutaway, recoil is conventional not 6030 hydraulic, bogie is qualitative, pad is static. Added six-assembly bounds and motion regression; no claim of physical validation.
- Locale validation rejects inherited object property names. Removed PubMed link not independently verifiable (browser challenge); retained NIST and public OEM references.
- Added mobile reading cover/end test for all 20 lessons in three languages, screenshots for 20 PT-BR lessons. Existing 750 localized desktop slide geometry checks retained. Screenshot generation is not manual image inspection.
## Curriculum review
Parsed all three complete course JSON files again: 250 slides and 236 MCQs each; 50 critical MCQs per language; slide row shapes consistent (two columns). Read all 50 PT-BR critical prompts, keyed responses and feedback; sampled numerical examples for pitch, ground pressure, Archard and uncertainty; reviewed the six model descriptions. No independent review of every distractor or all translations. In presentation mode rows are the concise version; full body can be read in reading mode. No extra lessons or OEM limits added.
Sources: https://www.cat.com/en_CA/articles/for-owners/small-dozers/small-dozer-track-pins-and-bushings.html ; https://www.cat.com/en_CA/blog/mining/articles/a-look-at-cat-hydraulic-mining-shovel-undercarriages.html ; https://www.cat.com/en_AU/products/new/equipment/hydraulic-mining-shovels/hydraulic-mining-shovels/102960.html ; https://www.cat.com/en_GB/products/new/equipment/hydraulic-mining-shovels/hydraulic-mining-shovels/102960.html ; https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-6-expanded-uncertainty .
Public 6030 pages differ in accumulator description; use serial-specific authorized documentation. k=2 is not a universal guaranteed coverage.
## Remaining release gates
- RC1 CI at exact head must pass.
- Manual visual review, qualified independent technical and linguistic review, real-device touch/performance and accessibility, actual Pages subpath and update tests.
- Confirm owner approval and rollback plan before changing main.
No production deployment, DB schema or learning storage change. No certification or operating authorization.
