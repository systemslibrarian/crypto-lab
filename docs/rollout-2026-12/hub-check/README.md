# Hub check for Next Number, Predicate Gate and Circuit Gate (2026-12-24, not applied yet)

`hub-check.patch` brings the hub's records for three labs in line with what is live: their rows in
`docs/challenge-coverage.md` and `tools/challenge-manifest.json`, their sections in `docs/accuracy-findings.md`, and an
entry in `docs/challenge-progress.md`. The check itself does not change. It is a patch and not a commit on main because it
is only complete with a fresh live report: `docs/challenge-verification.json` is tied to the exact manifest and map, and
`node tools/teach-build.js check` fails in CI when they differ. The report needs a real browser that can open the live
labs, which the session that wrote this did not have.

With the patch the check opens 64 labs: the 61 of the last run (21be421) plus these three.

- **Next Number** (c2cfe4f) has a new Python Challenge on shared release 2026.12.10.1. Its old `#attack-challenge` link
  must land on `#challenge`.
- **Predicate Gate** (3ef5764) and **Circuit Gate** (2e4e407) are opened by the check for the first time.
- **DP Noise** (adaaf23) and **Dead Sea Cipher** (cddbce1) took package updates after the last run and are pinned again.

Checked without a browser: `tests/challenge-check.test.cjs` (56 tests, all pass), the check's own validation of the map,
manifest and findings (no errors), and every pin against its lab's main branch at 17:20 UTC on 2026-12-24. The pinned
files were hashed from clean builds. Frost Threshold's pins are the live files of the last run, unchanged; do not replace
them with a local build, which comes out the same size but not byte-identical.

Two things to know before the run:

- **Labs keep moving:** package updates merge by themselves. Compare every lab's main branch with its pin first, and
  rebuild and pin the ones that moved.
- **Proxy:** where outside traffic goes through an HTTPS proxy, set `CRYPTO_LAB_BROWSER_PROXY` to that proxy's address.
  Without it the check's browser cannot open the live labs.

To finish, from a full checkout of this repository on main:

1. `git am docs/rollout-2026-12/hub-check/hub-check.patch`
2. `node --test tests/challenge-check.test.cjs`
3. `node tools/challenge-check.js --json docs/challenge-verification.json` (needs Playwright's Chromium)
4. Report every lab it fails and why. Do not loosen a rule to make one pass. If a lab was published after the pins were
   taken, rebuild it at its new commit and pin that.
5. When it reports no failures, run `node tools/teach-build.js`, `node tools/findability.js`, `node tools/tools-sync.js`,
   then `node tools/knowledge-map-sync.js write`, and commit the report and generated pages together with the patch.
