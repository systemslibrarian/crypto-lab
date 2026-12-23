# Unpublished Challenge-review commits (handed over 2026-12-23, 23:15 UTC)

One file per lab: `git format-patch --stdout origin/main..HEAD` from the paused session's clone. Apply with `git am <lab>.patch` on
the base commit listed (rebase if main has moved). These change Python Challenge code, kits and tests, so each needs the
independent verification (../tools/gptship-workflow.js: no test or gate weakened, no vector changed, fixes correct) and the
lab's full repair gate (every workflow step, the whole browser suite) before it is pushed, not the page gate.

Verification status when paused:
- covert-channel-studio, shadow-vault: verified by an independent agent (no problem found). covert-channel-studio's full gate
  failed only on an axe scan that timed out at 43 s under load; shadow-vault's only on the tracked WASM that `npm run wasm`
  rebuilds differently (see the Shadow Vault WASM decision).
- corrupted-oracle: verification started and committed its fixes ("Verification fixes for the Python Challenge review");
  the full gate has not run.
- all others: reviewed and repaired, not yet independently verified.

Not handed over (no commits, only uncommitted changes from interrupted agents, not checked): lwe-hints (an unfinished
Challenge build, stopped by a safety filter; owner decision), oram-vault and ot-gate (an unfinished page-layout pass; their
review fixes are already live), and the uncommitted part of dedup-vault (an interrupted verification).

lab | base | commits | subjects | notes
--- | --- | --- | --- | ---
corrupted-oracle | 15f0c19 | 2 | Verification fixes for the Python Challenge review; Review fixes for the Python Challenge | -
covert-channel-studio | 8d40a2b | 2 | Challenge intro: 88 gaps, not the gaps between 88 packets; Review fixes for the Python Challenge | -
dedup-vault | 3ef0e8e | 1 | Review fixes for the Python Challenge | uncommitted changes from an interrupted verification are NOT included (3 files)
dkg-gate | 7d6013c | 1 | Review fixes for the Python Challenge | -
drbg-arena | f695072 | 1 | Review fixes for the Python Challenge | -
drift-key | f88a623 | 1 | Review fixes for the Python Challenge | -
enigma-forge | 8ff20c5 | 1 | Review fixes for the Python Challenge | -
entropy-collapse | c61cdfd | 1 | Review fixes for the Python Challenge | -
export-grade | 8392414 | 1 | Review fixes for the Python Challenge | -
hidden-bit | f52d1c1 | 1 | Review fixes for the Python Challenge | -
shadow-vault | b4044a2 | 1 | Review fixes for the Python Challenge | -
