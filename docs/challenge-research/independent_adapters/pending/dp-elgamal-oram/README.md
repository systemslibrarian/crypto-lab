# DP Noise / ElGamal Plain / ORAM Vault supplement

Research preparation is complete. Implementation, native kits, actual Python game adapters, browser gates and publication remain uncompleted by this packet. The separate ten-lab checkpoint was preserved unchanged; its manifest SHA-256 is `009b512f291068798a503fae690bd38858ef2ce794b38955d6cbfd7b84b1f750`.

Start with [REPORT.md](REPORT.md) for conclusions and source/version limits, [DECISIONS.md](DECISIONS.md) for claim/ownership boundaries, and [contracts.json](contracts.json) for exact proposed public/private schemas.

The supplement contains 60 title/summary screenings, 17 reconciled prior findings, 12 scoped saved-source records plus four directly read official sources, and 187 immutable Git source-file identities. No paper text, raw catalog/provider responses or private file links/identifiers are included. No full-paper/book reading credit is claimed.

Completed fixed checks are seven DP release/rejection cases, 24 ElGamal transcript/ciphertext cases, two actual six-read Path ORAM workloads with real AES-GCM, and 34 proposed-Python translation cases using independently generated public fixtures. These checks are separate from security-model reasoning and from new adapter acceptance. Original published vectors and owners remain protected.

## Reproduce in a separate scratch copy

1. Use Python 3 and Node 24 with built-in `stripTypeScriptTypes` support. No npm packages are needed for these bounded checks.
2. Run `python rehydrate.py` to fetch the three exact public source snapshots into this copy, verifying both Git blob SHA-1 and SHA-256. No branch checkout, dependency installation or production source modification occurs.
3. Run `python derive-medium-evidence.py`. It imports no product module and writes the independent fixture JSON.
4. Run `node check-actual-modules.mjs`. It copies/transpiles 17 source modules locally, injects only test entropy, and compares real module outputs with the independent fixture. Real WebCrypto AES-GCM remains in use.
5. Run `python validate-proposed-python.py`. This checks the proposed classifier spellings against independent public responses. It is not the shared Pyodide bridge or a native cryptographic kit.

`MANIFEST.sha256.json` binds the supplement files before any optional rehydration/runtime output. Existing source snapshots and generated runtime files are intentionally not vendored. Each lab's manifest provides its exact commit and all immutable source hashes.
