# Hub check for the new Further reading section (prepared 2026-12-23, not applied yet)

`hub-check.patch` brings `tools/challenge-check.js`, its tests, its manifest and `docs/challenge-check.md` into line with
the shared page layout. It is a patch and not a commit on main because the change is only complete with a fresh live
report: `docs/challenge-verification.json` is tied to the exact checker and manifest, and `node tools/teach-build.js check`
fails in CI when they differ. The report needs a real browser that can open the live labs, which the session that wrote
this did not have.

What was checked without a browser: the checker's own tests (77 pass, 4 of them new), the whole manifest against the map
and all 48 earlier manifests (no errors), and the new reading rule run on the built `index.html` of the 39 labs that use
the new section. 27 pass as built; the other 12 draw `<main>` or the section with scripts, so only the live run can tell.
The page files were hashed from a clean build of each lab's main branch. Rebuilding 8 labs at commits that were already
pinned gave the pinned hashes, except `shadow_vault_crypto_bg.wasm` in Shadow Vault. That pin is left as it was, and the
handover says the live site serves the rebuilt file, so expect that lab to fail until the owner's WASM decision is made.
Frost Threshold was not rebuilt (it needs its WASM build) and is still at its pinned commit.

To finish, from a full checkout of this repository on main:

1. `git am docs/rollout-2026-12/hub-check/hub-check.patch`
2. `node --test tests/challenge-check.test.cjs`
3. `node tools/challenge-check.js --json docs/challenge-verification.json` (needs Playwright's Chromium)
4. Report every lab it fails and why. Do not loosen a rule to make one pass. If a lab was published after the pins were
   taken, rebuild it at its new commit and pin that.
5. When it reports no failures, run `node tools/teach-build.js`, `node tools/findability.js`, `node tools/tools-sync.js`,
   then `node tools/knowledge-map-sync.js write`, and commit the report and generated pages together with the patch.
