# Format Ward rollout evidence

Accepted lab source: `60595e32cc966cd274e2f239008a0eb2bca15701`; implementation commit `3114a7c`; mutation-evidence commit `60595e32cc966cd274e2f239008a0eb2bca15701`. Shared Challenge release `2026.12.10.1`; Pyodide `314.0.8`.

GitHub Actions workflow [48742472610](https://github.com/systemslibrarian/crypto-lab-format-ward/actions/runs/48742472610) built and deployed the exact final head. Its pin-policy, TypeScript, 66-Vitest, native-Python, production-build, 67-browser/accessibility-check and 18-mutation gates passed. Both defined palettes were exercised at desktop and 380 pixels; axe reported zero violations. CodeQL workflow [48742472264](https://github.com/systemslibrarian/crypto-lab-format-ward/actions/runs/48742472264) also passed.

The FF3-1 worked recovery program has predicted success about 0.951 against the valid-guess baseline 1/3. The native run measured 10/10, rate 1.0000, Wilson interval [0.7225, 1.0000], unnormalized advantage +0.6667. The live Python run and its deliberate unchanged rerun each measured 10/10 under distinct run identifiers. The ideal-permutation and 108-round swap-or-not controls have predicted success about 1/3; the exact negative control returning the known message wins zero.

All eighteen source mutations changed the production entry bundle, failed a named owning assertion, restored the exact original source and hash, and returned the owner to green. The clean and restored mutation entry is `index-BbhnAvXs.js`, SHA-256 `630f0ccd3ca36200dc17ba2c0733588c6d470e0ccbe2e3d9df23604677bfe7a6`. The machine receipt is committed in the lab at `docs/evidence/student-challenge-mutations.json`; temporary mutants were never pushed or deployed.

The live Pages probe verified the exact below-hero callout; Challenge as the last main section; both legacy redirects; runner/Pyodide markers; Python selected by default; a real Python FF3-1 solution completing 10/10 twice under distinct run identifiers; no initial runtime request; same-origin base-path loading on first Run; the download kit; and all eight Further reading entries initially visible outside `main`. Seven DOI links had matching visible `doi:` text. The final live HTML has SHA-256 `2b9ab6f89513650c42c381bf09f208253aa3b34dfd13617c982d803fa55864ae`; every manifest-pinned asset matches the reviewed build byte for byte.

Initial referenced HTML, JavaScript and CSS increased by 44,349 raw bytes and 13,561 gzip bytes relative to the immutable baseline. The deferred runner plus Pyodide is 13,437,870 raw bytes and 6,325,963 gzip bytes; it is absent from initial navigation and fetched only on Run. See [asset-measurements.json](asset-measurements.json).

The Accuracy pass checked all eight selected sources and completed with 0 fixed, 0 blocked and 8 no-change findings. The five prior Master Catalog Review Findings were already reflected in the baseline and were rechecked against the selected sources.

The canonical full-scope result is [docs/challenge-verification.json](../../challenge-verification.json). It retains PARTIAL until the remaining fleet tracks are accepted or explicitly blocked.
