# Hidden Bit accepted evidence — December 10, 2026

This directory preserves actual ordinary-CI and live observations for commit `b70969fc88ded0ca8c983a9d1874f720072fbbd8`, shared release `2026.12.10.1`, Pyodide `314.0.8`. It certifies one lab, not the 269-entry fleet. See the rollout checkpoint and canonical `docs/challenge-verification.json` for separate track states.

- `ci-summary.json`, `ci-jobs.json` and `ci-build.log`: successful ordinary workflow 48689944738, 332 unit and 144 production browser/accessibility checks.
- `artifact-provenance.json`, `mutation-artifact-provenance.json`, `local-artifact-comparison.json`: actual downloaded CI archive identities/digests, extraction and exact equality. Archives are retained by GitHub Actions and are not duplicated here.
- `ci-verdict-mutations.json`, `ci-challenger-mutations.json`, `mutation-receipt-check.json`: all 82 final-CI mutations and independent postvalidation. `mutation-receipt-check-attempt-1.json` preserves the root parser's initial overly narrow assertion-heading interpretation; its reported failures were parser findings, not failed CI tests. The repaired parser accepts genuine Playwright expectation headings and retains crash/closure rejection.
- `live-proof.json`: 19 actual live observation groups and 48 served-file hash matches. `verify-live.mjs` and `live-profile.json` retain the probe and inspected profile. Supply explicit checkout/checker/artifact/CI-run/output/profile paths when rerunning; historical default scratch paths in these scripts are nonportable.
- `challenge-check.log`: successful original full-map command, exit 0 as collected from its execution session, with PARTIAL fleet status and zero required failures. A duplicate recovery invocation was stopped after confirming this original success and is not counted.
- `asset-measurements.json`, `page-observations.json`: unchanged baseline comparison, measured initial/deferred asset sizes, 380-pixel reflow and 108 contrast measurements. Gzip figures are level-9 estimates, not claimed network transfer measurements.
- `browser-proxy-ca.json`, `checker-unit-tests.log`: supplied public CA provenance and 46 passing focused transport/checker tests. TLS validation remained enabled; no proxy credentials are retained.
- `hidden-census-root-check.json`, `hidden-content-date.json`: reviewed source anchors and the actual existing content-date selection rule. The latter selects an evidence-containing JSON commit in December under that rule; it is not mislabeled as the last application-code edit.

The earlier local 62-case sweep at 2798812 and 20-case sweep at 9683e0f remain in the lab's own `docs/evidence` with their original identities. The cancelled predecessor workflow and incomplete earlier mutation attempt are not upgraded into successful observations.

## Final integration checks

`hidden-accepted-map-check.log` is the latest successful canonical full-map run at 21:35:26 EST, bound to map `c9abc5b8f1b0b363ae25f48f8ee0ee77d4c4ccf2`. The first and second reports are retained as historical reports with their own fingerprints. The canonical report remains `docs/challenge-verification.json`.

The final generator/check logs preserve eleven passing generated-file checks, 84 checker/discovery/CI-partition unit tests, 111 catalog teaching-scope tests, six browser discovery/accessibility-name checks, and 35 teaching pages measured at two widths. These are hub checks; the browser discovery fixtures do not certify additional deployed labs. The corpus logs preserve zero drift, the validator result, 26 tests and 27 mutation controls. `counsel-publication-state.json` identifies the published commit and equal local/API trees; live verification is recorded after deployment.
