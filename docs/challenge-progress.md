# Challenge rollout recovery checkpoint

**IN PROGRESS — no lab is certified complete.** Updated 2026-12-10 (America/New_York).

## Authorization and queue

The [full instruction](challenge-rollout-instruction.md) governs this rollout. Commit directly to main, no branches/PRs; one implementing agent makes sequential repository mutations, parallel reviewers are read-only. Do not disable automations. The owner explicitly prioritized Hidden Bit then MAC Race, and additionally requested MAC Race tabs like Hidden Bit to reduce page length. Preserve deep links, keep Challenge last and Further reading visible outside main.

The owner explicitly approved correcting the pinned H15/A8 DCM probability claims and owning tests from an independent derivation: alignment is exactly one quarter; attack success is a lower bound. Preserve cryptographic implementations and published vectors. The owner also separately approved correcting MAC Race A4’s exact-success claim and owning tests to the independently derived lower bound 1 − 2^-128, preserving AES, the attack and published vectors. The owner separately approved replacing stochastic 95%-interval-containment acceptance gates with independently checked interval arithmetic and predefined, statistically justified attack-correctness checks; document the derivation and retain known attacks, negative controls and vectors.

Baseline: 269 unique map rows, catalog entries and card-reader records (268 visible grid cards plus Lattice Builder). Original hub main `d2c02457f7a4507e15823d83ae75c75ce64c9d5b`; original map blob `36685b2ce79bc4cbbf2612a72ee19de314af96b5`. Proposed kinds: 26 distinguish, 118 search, 22 construct, 45 scenario, 58 none. Ownership remains under review: 65 overlap notes do not establish 65 links.

Queue: Hidden Bit, MAC Race, AES Modes, Nonce Collision, Format Ward, Salamander; then OTP Vault, Vigenère Break, Enclave Breach, ECDSA Forge, Commit Gate, Next Number; then reconciled map order in the required batches. The 19 recorded implementations remain unverified in this rollout; no acceptance is inferred from historical notes. PR547 is already closed unmerged and its map is on main.

## Completed durable stage

Master Template sections 2.1 and 2.2 were committed before panel migration in `378b84846f571e1946db8891bd97713b9410d37e`, template blob `c13373fef4b138d591baad6aea50bc04b6436c06`. Applicable AGENTS, complete CLAUDE/template and kickoff read. audits/brief-authoring.md is absent.

## Active lab: Hidden Bit

- Baseline/current remote main: `ea0a377450152d970bb4e7237d289b0d699e54c2`.
- Local path: `/workspace/scratch/a249087fa514/crypto-lab-hidden-bit`.
- Challenge in-progress; Further reading completed-pending-recheck; Accuracy in-progress.
- npm ci succeeded. Baseline unit run: 307 passed and one stochastic starter check failed. After local implementation: 322/322 unit tests passed across 28 files, with unchanged coverage thresholds; all 10 Python test groups passed, including 12 independently sourced fixture cases. A later reading-sync assertion and runtime refinements still require the final full rerun.
- Working-tree changes implement the shared standard panel, immutable run identity/snapshot, actual-change retirement, synchronous Python oracle bridge, lazy own-origin runtime, externally enforced startup/trial deadlines, clean retry, and shared reading data/rendering. H15 wording/tests use the authorized lower bound; cryptographic implementations and published parity vectors are unchanged.
- Real Chromium production smoke confirmed no Pyodide requests before Run; all five runtime files subsequently came from the correct lab base. Python H1 completed, no page errors, and legacy anchor opened Challenge. Seven new browser checks passed across targeted runs: standard/no-op preservation, duplicate/rerun identity, stale-result suppression, student errors, loop timeout/retry, caught-oracle-error termination, and stalled-download deadline/retry. These are diagnostic runs, not full acceptance.
- Additional observed checks: all24 migrated student/reading browser tests passed, then all7 Python-runtime/sharing browser tests passed. These include actual input-error accounting, failure recovery, retained JavaScript compatibility in a test-only fixture, network isolation and no automatic share execution. A separate mock proof confirms immediate cold-start retry and per-host cancellation ownership; latest cleanup also aborts sibling downloads after one fails.
- The approved statistical repair now has a predefined exact-binomial plan. H15 uses three fixed1,000-trial browser batches and a single one-sided aggregate decision; every displayed95% interval is recalculated independently. Unit and offline-kit sampling gates are being aligned with the documented family error budget. No production randomness is replaced.
- Independent review found additional offline-kit failure-latch defects and pending-call/local-encoding failures in the legacy asynchronous Python bridge. Minimal harness repairs and actual-game fixtures are in progress; this remains a release blocker.
- Final full browser/accessibility suite, finalized statistical gates, local clean commit, source mutations/restoration, publication, deployment and live checks remain pending. No lab changes have been committed or published; no mutated source exists. The mutation drivers now also require observed changed production-bundle hashes and restored hashes/passing assertions; all original74 mutation anchors remain, with six new lifecycle/DCM source faults registered for the forthcoming sweep.
- Next: finish conversion of browser editor tests to Python while retaining direct JavaScript runtime coverage, document independent statistical acceptance, complete all original gates and new lifecycle checks, then clean commit/mutations/publication/live verification before MAC Race implementation.

## Runtime and source investigation

Existing distribution is Hidden Bit's root npm package, pinned by full immutable Git SHA. Pyodide exact version `314.0.8`. MAC Race pins `5e4c197cf13d8850582e452347d2b7e61b08a0f8`.

A real-browser prototype proved synchronous Python via ffi.run_sync receives actual asynchronous WebCrypto AES results. NIST SP800-38A F.5.1 four-block ciphertext matched; an infinite loop was terminated externally and a fresh run succeeded. Chromium158.0.8127.0 used ordinary security protections. This is prototype evidence, not production acceptance.

The four originally confirmed runtime defects have local fixes; independent review additionally found caught-oracle-error worker leakage and host ownership races, also locally corrected. Final regression evidence remains pending. Assets total 13,411,533 raw bytes, 6,372,953 gzip bytes as compression estimate. An intermediate build reduced the initial main bundle and separated a deferred runtime chunk; final asset hashes and transfer deltas still need measurement.

Required catalog tabs, first twenty candidates and prior findings read for both labs. Retain nine distinct existing DOI-pinned papers; Crossref checked December10. See accuracy-findings.md. No full-paper credit or catalog writes made.

## MAC Race preparation

Baseline main `4007cb2acdf951bfba677b649f1ef6d48cad4886`; clean local clone at `/workspace/scratch/a249087fa514/crypto-lab-mac-race`. Tabs are now authorized; group current exhibits, Challenge last, preserved deep links and always-visible reading. Implement after Hidden Bit acceptance unless a recorded isolated blocker permits independent work.

## Evidence and resumption

Temporary files are under `/workspace/scratch/a249087fa514/investigation/`: reference_runner/review.md and sync-browser-evidence.json; catalog/SOURCE-REPORT.md, verified-citation-data.json and screen-and-search-evidence.json; reference_other_labs census and four-reference review. Scratch evidence may not survive a session boundary. No copyrighted full papers are committed.

The checked baseline census is saved in challenge-baseline-inventory.json: 269 main/default-main repositories, 257 root packages, 11 nested package layouts and one without package.json, 18 exact-SHA consumers plus the runner source. These observations are not compliance certificates. No challenge-check, discovery badge/filter, teaching index, corpus update, final ownership or fleet deployment gate is complete. Required build, browser/accessibility, Python fixtures, source mutation, corpus-sync, deploy-sync and live checks remain outstanding. Shell git reads work, shell push lacks credentials; authorized publication uses GitHub connector atomic commits with expected-head checks and no force.

On resume read this instruction/checkpoint/map/findings, inspect actual remote/local/deployment state, and continue the next unfinished step. Do not repeat completed writes or claim automatic continuation after the session ends.
