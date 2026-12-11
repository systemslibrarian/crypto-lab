# Nonce Collision rollout evidence

Accepted lab source: `f3c52d45c2c3f6f3dc7d83287ef9072044ccc8dc`; implementation commit `32f34e9`; mutation-evidence commit `f3c52d45c2c3f6f3dc7d83287ef9072044ccc8dc`. Shared Challenge release `2026.12.10.1`; Pyodide `314.0.8`.

GitHub Actions workflow [48733133991](https://github.com/systemslibrarian/crypto-lab-nonce-collision/actions/runs/48733133991) built and deployed the exact final head. Its pin-policy, TypeScript, 104-Vitest, production-build, 86-browser/accessibility-check and 12-mutation gates passed. Chromium, Firefox and WebKit were exercised; axe reported zero violations for desktop and 380-pixel layouts in both palettes. CodeQL workflow [48733132833](https://github.com/systemslibrarian/crypto-lab-nonce-collision/actions/runs/48733132833) also passed.

The native vulnerable-construction solution measured 20/20, rate 1.0000, Wilson interval [0.8389, 1.0000], normalized advantage +1.0000. The same solution against the distinct-nonce control measured 10/20, rate 0.5000, Wilson interval [0.2993, 0.7007], advantage 0.0000. The isolated Python tests passed 4/4.

All twelve source mutations changed the production entry bundle, failed a named owning assertion, restored the exact original source and hash, and returned the owner to green. The clean and restored mutation entry is `index-BAyXg6n7.js`, SHA-256 `c6531f0d09f1c52066ee13f1d7a520c6b98d7a71f7afa8bdd4196de937480938`. The machine receipt is committed in the lab at `evidence/student-challenge-mutations.json`; temporary mutants were never pushed or deployed.

The live Pages probe verified the exact below-hero callout; Challenge as the last main section; both legacy redirects; runner/Pyodide markers; Python selected by default; a real Python worked solution completing 10/10 twice under distinct run identifiers; no initial runtime request; same-origin base-path loading on first Run; the download kit; and all nine Further reading entries initially visible outside `main`. Seven DOI links had matching visible `doi:` text. The final live HTML has SHA-256 `738187186b668d3c48c4693cdfc0dd91d88dc9ffb858c94abbc1759984e90a73`; every manifest-pinned asset matches the reviewed build.

Initial referenced HTML, JavaScript and CSS increased by 33,034 raw bytes and 10,368 gzip bytes relative to the immutable baseline. The deferred runner plus Pyodide is 13,437,874 raw bytes and 6,308,452 gzip bytes; it is absent from initial navigation and fetched only on Run. See [asset-measurements.json](asset-measurements.json).

The Accuracy pass checked all nine selected sources and completed with 0 fixed, 0 blocked and 9 no-change findings. The six prior Master Catalog Review Findings were already reflected in the baseline and were rechecked against the selected sources.

The canonical full-scope result is [docs/challenge-verification.json](../../challenge-verification.json). It retains PARTIAL until the remaining fleet tracks are accepted or explicitly blocked.
