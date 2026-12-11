# MAC Race rollout evidence

Accepted lab source: `8a0a070c7f580d2a9cd61dddff3dab2c9a8a63ba`; implementation commit `5ea1b5cf3297da92e350858290f0e0611bd38b14`. Shared Challenge release `2026.12.10.1`; Pyodide `314.0.8`.

GitHub Actions workflow [48716355468](https://github.com/systemslibrarian/crypto-lab-mac-race/actions/runs/48716355468) built and deployed that exact head. Its build, pin-policy, 220-unit-test, 69 focused browser-test, 25 full lecture browser-test, Python-kit, and four mutation-family gates passed. The production browser gates include Chromium, Firefox and WebKit plus zero axe violations at desktop and phone sizes; light and dark theme checks are both represented in the accessibility runs.

The full browser lecture cohort measured every known-good solution and sound control. Ordinary deterministic attacks succeeded 200/200 and their controls succeeded 0/200. A8 measured 172/600 in production Python, rate 0.2867 with Wilson interval [0.2519, 0.3241], against the independently derived target of success at least 1/4; its sound control was 0/600. The test-only JavaScript adapter measured 156/600, rate 0.2600 with interval [0.2265, 0.2965]. The native kit reproduced all deterministic weak/control outcomes, and A8 measured 152/600, rate 0.2533 with interval [0.2202, 0.2896].

The four mutation families—CRC/HMAC (8), CBC-MAC/CMAC (6), PMAC (10), and Challenge (10)—each changed the production bundle, failed its named owning assertion, restored the original source and hash, and returned the owning tests to green. Temporary mutants were never pushed or deployed.

The live Pages probe verified ten tabs with Challenge last; the exact below-hero callout; both legacy redirects; runner and Pyodide release markers; the standard control order; fresh run identifiers on deliberate unchanged reruns; no initial Pyodide transfer; five same-origin runtime files loaded only on first Run; the A4 and A8 corrected probability language; and the five-paper Further reading section visible outside `main`. All fifteen pinned deployed assets matched the reviewed build hashes in the fleet manifest.

Initial referenced assets decreased by 4,335 raw bytes and 910 gzip bytes relative to the recorded pre-rollout build. The deferred Python runtime is 13,437,831 raw bytes and 6,325,934 gzip bytes; it is absent from initial navigation and fetched only on Run. See [asset-measurements.json](asset-measurements.json).

The canonical full-scope result is [docs/challenge-verification.json](../../challenge-verification.json): two claimed-complete live labs, zero required failures, status PARTIAL. The remaining fleet states are intentionally reported there rather than hidden by this lab's acceptance.
