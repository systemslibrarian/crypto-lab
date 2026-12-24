# Hub check for the new Further reading section (refreshed 2026-12-24, not applied yet)

`hub-check.patch` brings `tools/challenge-check.js`, its tests, its manifest and `docs/challenge-check.md` into line with
the shared page layout. It is a patch and not a commit on main because the change is only complete with a fresh live
report: `docs/challenge-verification.json` is tied to the exact checker and manifest, and `node tools/teach-build.js check`
fails in CI when they differ. The report needs a real browser that can open the live labs, which the session that wrote
this did not have.

The patch now covers every lab on the new layout: the 39 of the first round and 20 of the 22 of the second. Two are still
on their old reading section, at the pins of their live pages: Garbled Gate and Feistel Forge. Their new pages wait for the
owner's yes. When they are published, rebuild them, pin the new commits and move their `reading` entry to
`page-standard`, as in the other labs.

What was checked without a browser: `tests/challenge-check.test.cjs` (56 tests, all pass) and the page selectors of each
lab against its new page (Covert Channel Studio's hero is now `.cl-hero`). The page files were hashed from a clean build
of each lab's main branch, and each of those commits is live.

Two things to know before the run:

- **Frost Threshold** has its new reading entry but its old pins. Its build needs `wasm-pack`, which the machine that made
  this patch does not have. Its live page is at faf3d36: build that commit with `npm run wasm` first, compare the files
  with the live ones, and pin them.
- **Proxy:** where outside traffic goes through an HTTPS proxy, set `CRYPTO_LAB_BROWSER_PROXY` to that proxy's address.
  Without it the check's browser cannot open the live labs.

Shadow Vault's WASM file is settled: the lab's main branch holds the file that the live page serves (9d53278).

To finish, from a full checkout of this repository on main:

1. `git am docs/rollout-2026-12/hub-check/hub-check.patch`
2. `node --test tests/challenge-check.test.cjs`
3. `node tools/challenge-check.js --json docs/challenge-verification.json` (needs Playwright's Chromium)
4. Report every lab it fails and why. Do not loosen a rule to make one pass. If a lab was published after the pins were
   taken, rebuild it at its new commit and pin that.
5. When it reports no failures, run `node tools/teach-build.js`, `node tools/findability.js`, `node tools/tools-sync.js`,
   then `node tools/knowledge-map-sync.js write`, and commit the report and generated pages together with the patch.
