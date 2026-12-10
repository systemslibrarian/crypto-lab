# Challenge rollout recovery checkpoint

**IN PROGRESS — no lab is certified complete.** Updated 2026-12-10 (America/New_York).

## Authorization and queue

The [full instruction](challenge-rollout-instruction.md) governs this rollout. Commit directly to main, no branches/PRs; one implementing agent makes sequential repository mutations, parallel reviewers are read-only. Do not disable automations. The owner explicitly prioritized Hidden Bit then MAC Race, and additionally requested MAC Race tabs like Hidden Bit to reduce page length. Preserve deep links, keep Challenge last and Further reading visible outside main.

The owner explicitly approved correcting the pinned H15/A8 DCM probability claims and owning tests from an independent derivation: alignment is exactly one quarter; attack success is a lower bound. Preserve cryptographic implementations and published vectors.

Baseline: 269 unique map rows, catalog entries and card-reader records (268 visible grid cards plus Lattice Builder). Original hub main `d2c02457f7a4507e15823d83ae75c75ce64c9d5b`; original map blob `36685b2ce79bc4cbbf2612a72ee19de314af96b5`. Proposed kinds: 26 distinguish, 118 search, 22 construct, 45 scenario, 58 none. Ownership remains under review: 65 overlap notes do not establish 65 links.

Queue: Hidden Bit, MAC Race, AES Modes, Nonce Collision, Format Ward, Salamander; then OTP Vault, Vigenère Break, Enclave Breach, ECDSA Forge, Commit Gate, Next Number; then reconciled map order in the required batches. The 19 recorded implementations remain unverified in this rollout; no acceptance is inferred from historical notes. PR547 is already closed unmerged and its map is on main.

## Completed durable stage

Master Template sections 2.1 and 2.2 were committed before panel migration in `378b84846f571e1946db8891bd97713b9410d37e`, template blob `c13373fef4b138d591baad6aea50bc04b6436c06`. Applicable AGENTS, complete CLAUDE/template and kickoff read. audits/brief-authoring.md is absent.

## Active lab: Hidden Bit

- Baseline/current remote main: `ea0a377450152d970bb4e7237d289b0d699e54c2`.
- Local path: `/workspace/scratch/a249087fa514/crypto-lab-hidden-bit`.
- Challenge in-progress; Further reading completed-pending-recheck; Accuracy in-progress.
- npm ci succeeded. First unit run: 307 passed, 1 failed, 308 total across 27 files. lecture.test.ts random starter for ror-dcm-v2 produced absolute advantage 0.25 against a strict <0.25 gate. Chained build did not run. Investigate sampling without weakening the gate's intent.
- No lab source edits, new lab commits, deployment, live acceptance or mutations yet. No mutated code exists.
- Next: repair shared result lifecycle, bounded/lazy Python startup, synchronous oracle bridge, standard panel and shared reading; add independent fixtures and authorized accuracy corrections. Complete tests, clean commit, source mutations/restoration, publication and live verification before MAC Race implementation.

## Runtime and source investigation

Existing distribution is Hidden Bit's root npm package, pinned by full immutable Git SHA. Pyodide exact version `314.0.8`. MAC Race pins `5e4c197cf13d8850582e452347d2b7e61b08a0f8`.

A real-browser prototype proved synchronous Python via ffi.run_sync receives actual asynchronous WebCrypto AES results. NIST SP800-38A F.5.1 four-block ciphertext matched; an infinite loop was terminated externally and a fresh run succeeded. Chromium158.0.8127.0 used ordinary security protections. This is prototype evidence, not production acceptance.

Confirmed defects: unchanged input events retire results; no immutable UI run snapshot/id; unbounded Python asset download before boot timer; post-boot fatal errors can become timeouts. Assets total 13,411,533 raw bytes, 6,372,953 gzip bytes as compression estimate. Initial production transfer delta is not measured yet.

Required catalog tabs, first twenty candidates and prior findings read for both labs. Retain nine distinct existing DOI-pinned papers; Crossref checked December10. See accuracy-findings.md. No full-paper credit or catalog writes made.

## MAC Race preparation

Baseline main `4007cb2acdf951bfba677b649f1ef6d48cad4886`; clean local clone at `/workspace/scratch/a249087fa514/crypto-lab-mac-race`. Tabs are now authorized; group current exhibits, Challenge last, preserved deep links and always-visible reading. Implement after Hidden Bit acceptance unless a recorded isolated blocker permits independent work.

## Evidence and resumption

Temporary files are under `/workspace/scratch/a249087fa514/investigation/`: reference_runner/review.md and sync-browser-evidence.json; catalog/SOURCE-REPORT.md, verified-citation-data.json and screen-and-search-evidence.json; reference_other_labs census and four-reference review. Scratch evidence may not survive a session boundary. No copyrighted full papers are committed.

No challenge-check, discovery badge/filter, teaching index, corpus update, final ownership or fleet deployment gate is complete. Required build, browser/accessibility, Python fixtures, source mutation, corpus-sync, deploy-sync and live checks remain outstanding. Shell git reads work, shell push lacks credentials; authorized publication uses GitHub connector atomic commits with expected-head checks and no force.

On resume read this instruction/checkpoint/map/findings, inspect actual remote/local/deployment state, and continue the next unfinished step. Do not repeat completed writes or claim automatic continuation after the session ends.
