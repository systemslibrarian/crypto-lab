# Hub check for the new Further reading section (refreshed 2026-12-24, not applied yet)

`hub-check.patch` brings `tools/challenge-check.js`, its tests, its manifest and `docs/challenge-check.md` into line with
the shared page layout. It is a patch and not a commit on main because the change is only complete with a fresh live
report: `docs/challenge-verification.json` is tied to the exact checker and manifest, and `node tools/teach-build.js check`
fails in CI when they differ. The report needs a real browser that can open the live labs, which the session that wrote
this did not have.

The patch covers all 61 labs that the check opens, each on the shared layout's reading section.

What was checked without a browser: `tests/challenge-check.test.cjs` (56 tests, all pass) and the page selectors of the
last 22 labs against their new pages (Covert Channel Studio's hero is now `.cl-hero`). The page files were hashed from a
clean build of each lab's main branch as it stood at 09:45 UTC on 2026-12-24.

Three things to know before the run:

- **Frost Threshold** has its new reading entry but its old page pins (ab1e507). Its live page is faf3d36. A build on a
  machine without GitHub's prebuilt tools comes out the same size but not byte-identical, so do not pin one. Pin the live
  files at faf3d36 instead, after checking that their names are the ones in the log of GitHub's own build of that commit
  (Actions run 51483380729): `index-CQaMZvid.css`, `index-BgZ_0sPO.js`, `runtime-B8mgvwFd.js`,
  `frost_threshold_wasm-Bokw7gmZ.js` and `frost_threshold_wasm_bg-OvZaX4NS.wasm`. The names carry a fingerprint of the
  contents. If GitHub has built a newer commit since, use that commit and its log.
- **Labs keep moving:** package updates merge by themselves overnight. Sixteen pinned labs moved between 23 and 24
  December. Compare every lab's main branch with its pin first, and rebuild and pin the ones that moved.
- **Challenge reviews still running:** 10 of the 61 labs are also in the last round of Challenge reviews (factor-forge,
  glass-box, good-randomness, hash-zoo, honey-encryption, hpke-envelope, hqc-timing, mac-race, salamander and
  vigenere-break). Their pins are today's versions. Rebuild and pin each at its final commit before the run.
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
