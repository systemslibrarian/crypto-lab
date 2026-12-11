# AES Modes rollout evidence

Accepted lab source: `835d4a2c2f5862e11b658c05b045597a417e9846`; implementation commit `34cc13e31dc08299dda949e1201c4fecdc1f5565`; restored mutation-evidence commit `e2b9a0a094e0ff40510f0cd4fcba969b7bfd0156`. Shared Challenge release `2026.12.10.1`; Pyodide `314.0.8`.

GitHub Actions workflow [48726605937](https://github.com/systemslibrarian/crypto-lab-aes-modes/actions/runs/48726605937) built and deployed the exact final head. Its pin-policy, TypeScript, 113-Vitest, 8-Node-test, production-build, 198-browser-check and 13-mutation gates passed. Chromium, Firefox and WebKit were exercised; axe reported zero violations for desktop and 380-pixel layouts in the dark production theme and retained light test palette. CodeQL workflow [48726605943](https://github.com/systemslibrarian/crypto-lab-aes-modes/actions/runs/48726605943) also passed.

The native Python solution measured 200/200, rate 1.0000, Wilson interval [0.9812, 1.0000], normalized advantage +1.0000. The starter/random control measured 103/200, rate 0.5150, Wilson interval [0.4461, 0.5833], advantage +0.0300. The isolated Python tests passed 3/3.

All thirteen source mutations changed the production entry bundle, failed a named owning assertion, restored the original source and hash, and returned the owner to green. The clean and restored entry is `assets/index-D3XxxQR_.js`, SHA-256 `07210307fac7d624f1ded66430d38869e6a8477554de0e262ee8030174a03bd8`. The machine receipt is committed in the lab at `docs/evidence/attack-challenger-mutations.json`; temporary mutants were never pushed or deployed.

The live Pages probe verified ten tabs with Challenge last and exact tab text; the below-hero callout; both legacy redirects; runner/Pyodide markers; standard panel order; a real Python solution completing 10/10 under a fresh run identifier; no initial runtime request; same-origin base-path loading on first Run; and all eight Further reading entries visible outside `main`. The final live HTML has SHA-256 `5b9235f64c6b072450e24a689b749337f45fb8fb940ef3ffc85f5d30e73a05d2`; every manifest-pinned asset matches the reviewed build.

Initial referenced HTML, JavaScript and CSS increased by 30,874 raw bytes and 9,733 gzip bytes relative to the immutable baseline. The deferred runner plus Pyodide is 13,437,868 raw bytes and 6,326,063 gzip bytes; it is absent from initial navigation and fetched only on Run. See [asset-measurements.json](asset-measurements.json).

The Accuracy pass remains blocked on one isolated literature finding: identical first-block GCM captures currently substitute an all-zero `H` where the equations provide insufficient information. The valid attack paths, vectors, Challenge and reading acceptance do not depend on that unresolved outcome.

The canonical full-scope result is [docs/challenge-verification.json](../../challenge-verification.json). It reports all 269 entries and retains PARTIAL until the remaining fleet tracks are accepted or explicitly blocked.
