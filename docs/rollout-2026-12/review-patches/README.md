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

## Added 2026-12-23, 23:25 UTC: nine labs with finished layouts and review work

These hold the lab's "Add research and attack papers to Further reading" and "Bring the page to the shared layout" commits
(checked by a second agent), any checker repair, and, where present, the "Review fixes for the Python Challenge" commit. A patch
that contains a review commit changes Challenge code, so it needs the independent verification and the full repair gate; the
others need the page gate. Apply with `git am` on the base listed (rebase where main has moved).

lab | base | commits | subjects (oldest first) | notes
--- | --- | --- | --- | ---
feistel-forge | 0d0079b | 3 | Add research and attack papers to Further reading; Bring the page to the shared layout; Review fixes for the Python Challenge | -
format-ward | aa4a461 | 4 | Add research and attack papers to Further reading; Bring the page to the shared layout; Correct the Further reading note on the 2009 FPE paper; Review fixes for the Python Challenge | -
frost-threshold | ab1e507 | 4 | Add research and attack papers to Further reading; Bring the page to the shared layout; Restore the exhibit-anchor check in the reading unit test; Review fixes for the Python Challenge | -
garbled-gate | 99a3b58 | 4 | Add research and attack papers to Further reading; Bring the page to the shared layout; Relabel the reusable garbled circuits reading entry; Review fixes for the Python Challenge | -
ggh-trapdoor | b563491 | 3 | Add research and attack papers to Further reading; Bring the page to the shared layout; Review fixes for the Python Challenge | main has moved since (origin/main 78f559a): rebase
ghost-commit | 3b5655c | 4 | Add research and attack papers to Further reading; Bring the page to the shared layout; Correct three Further reading notes and one citation title; Review fixes for the Python Challenge | -
glass-box | bcf8d84 | 2 | Add research and attack papers to Further reading; Bring the page to the shared layout | -
good-randomness | b00c65f | 2 | Add research and attack papers to Further reading; Bring the page to the shared layout | -
hash-zoo | fe849ef | 3 | Add research and attack papers to Further reading; Bring the page to the shared layout; Check the new Further reading notes against their abstracts | -

## Uncommitted work (uncommitted/<lab>.diff)

`git diff --binary HEAD` of the working tree, untracked files included, made through a temporary index (the clones were not
changed). Apply with `git apply --index uncommitted/<lab>.diff` on top of the lab's patch above (the "on top of" commit is the
local HEAD the diff was taken against). None of this was finished or checked:
- glass-box, good-randomness, hash-zoo: a Python Challenge review that was in progress when the agents were stopped (kit,
  game, tests and page changes). Treat as a draft to finish or redo.
- dedup-vault, format-ward: an interrupted independent verification of the review commit (dedup-vault: page, kit README and
  Challenge spec; format-ward: the mutation check). Treat as a draft.
- oram-vault, ot-gate: an unfinished page-layout and reading-format pass taken against an older main (oram-vault main has since
  moved to 97e95d7, ot-gate's by one commit); their review fixes are already on main. Probably superseded by the new layout work;
  keep only if useful.

lab | on top of | files
--- | --- | ---
glass-box | c8814b6 | 18 files
good-randomness | 288cfc3 | 20 files
hash-zoo | c5a0eab | 15 files
dedup-vault | daf88e2 | 3 files
format-ward | 0b71c60 | 1 files
oram-vault | 926b2ba | 13 files
ot-gate | 8f961e6 | 7 files
