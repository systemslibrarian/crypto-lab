# Crypto Lab audit corpus — POST-QUANTUM

Generated 2026-12-29T22:27:46.771Z from 50 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Quantum Vault KpqC

- **slug**: `crypto-lab-quantum-vault-kpqc`
- **repo**: https://github.com/systemslibrarian/crypto-lab-quantum-vault-kpqc
- **live**: https://systemslibrarian.github.io/crypto-lab-quantum-vault-kpqc/
- **commit_sha**: `96403d2a00cd8e1396ead2dea6ec4b7d2b5a8c68` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #003478
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: Quantum Vault  — _read from web-demo/index.html_

**Subtitle**: 2-of-3 Shamir · AES-256-GCM · SMAUG-T · HAETAE  — _read from web-demo/index.html_

**Description**: Seals a secret under an AES-256-GCM key that is split 2-of-3 with Shamir, wraps each share with the SMAUG-T post-quantum KEM, and signs the container with HAETAE — so you can watch several primitives compose into one seal/open pipeline.  — _read from web-demo/index.html_

**Why it matters**: Two valid shares can open the vault, so it can tolerate one unavailable share. SMAUG-T is designed to protect the key-encapsulation step against quantum attacks. Keeping the message private also depends on AES-GCM, safe share handling, password protection of the keyholders' keys, and the implementation. HAETAE provides the container signature for checking integrity under the verification key.  — _read from web-demo/index.html_

**Card copy**: Protect a short secret with threshold secret sharing and Korean post-quantum cryptography, running directly in your browser.

**Chips**: AES-256-GCM · Shamir SSS · SMAUG-T · HAETAE

**Implements**: AES `web-demo/src/crypto/aes.ts:9`, AES-GCM `web-demo/src/crypto/aes.ts:10`, HAETAE `wasm/src/haetae_exports.c:2`, HKDF `crates/qv-core/src/encrypt.rs:20`, PBKDF2 `web-demo/src/crypto/keywrap.ts:49`, SHA-256 `web-demo/src/crypto/keywrap.ts:49`, Shamir secret sharing `web-demo/src/crypto/pipeline.ts:16`, SMAUG-T `wasm/src/smaug_exports.c:2`

**Attacks shown**: _none derived_

**References**: AES-CBC, AES-CCM, AES-ECB, Argon2, CTR-DRBG, ChaCha20, Diffie-Hellman, ECDH, Ed25519, Fiat-Shamir, Fujisaki-Okamoto transform, Grover's algorithm, HMAC, Kyber, LWE, MD5, ML-DSA, ML-KEM, Pairing, Poly1305, RSA, RSA-PSS, Schnorr, Shor's algorithm, TLS 1.3, XChaCha20-Poly1305

**Standards body**: IETF, NIST

**Implementation**: Rust/C wrappers and WASM

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_20` — first seen README.md:68 (2×)
- `10.1007/978-981-97-1238-0_14` — first seen README.md:64 (2×)
- `10.1109/ACCESS.2024.3361316` — first seen README.md:65 (2×)
- `10.1109/ACCESS.2024.3511346` — first seen README.md:62 (2×)
- `10.1145/359168.359176` — first seen README.md:67 (2×)
- `10.17487/RFC8018` — first seen README.md:69 (2×)
- `10.46586/tches.v2024.i3.25-75` — first seen README.md:63 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:66 (2×)
- `CRYPTO ’86` — first seen README.md:68 (2×)
- `doi.org/10.1007/3-540-47721-7_20` — first seen README.md:68 (2×)
- `doi.org/10.1007/978-981-97-1238-0_14` — first seen README.md:64 (2×)
- `doi.org/10.1109/ACCESS.2024.3361316` — first seen README.md:65 (2×)
- `doi.org/10.1109/ACCESS.2024.3511346` — first seen README.md:62 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:67 (2×)
- `doi.org/10.17487/RFC8018` — first seen README.md:69 (2×)
- `doi.org/10.46586/tches.v2024.i3.25-75` — first seen README.md:63 (2×)
- `doi.org/10.6028/NIST.SP.800-227` — first seen README.md:4 (1×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:66 (2×)
- `NIST SP 800-227` — first seen README.md:4 (1×)
- `NIST SP 800-38D` — first seen README.md:66 (2×)
- `RFC 8018` — first seen README.md:4 (3×)
- `rfc8018` — first seen README.md:4 (1×)

**Stated limitations (page)**:

- _(disclaimer, web-demo/index.html)_ ⚠️ Disclaimers Educational only — do not use for production data protection. No independent production attestation — competition analysis and this repository review are not a formal audit of the deployed composition. Browser WASM has not been established as constant-time. Side-channel resistance is not guaranteed.

**README — What Can Go Wrong**:

```text
- **Too few shares means permanent loss.** Shamir reconstruction needs at least the threshold number of valid shares; lose more than `n − t` and the secret is gone for good, with no fallback because nothing else holds the key.
- **AES-GCM nonce reuse is catastrophic.** Reusing a (key, nonce) pair under AES-256-GCM leaks relationships between plaintexts and enables practical forgeries, breaking both confidentiality and integrity.
- **Plain Shamir does not detect bad shares.** Basic secret sharing has no built-in cheater detection, so a corrupted or maliciously altered share can silently produce a wrong reconstruction unless a verifiable scheme is layered on top.
- **Threshold choice is a security/availability tradeoff.** A low threshold makes recovery easy but also makes compromise easy (fewer shares to steal); a high threshold resists compromise but raises the risk of being unable to reassemble enough shares.
- **KpqC competition selection is not publication as a standard.** SMAUG-T and HAETAE are final KpqC competition algorithms, but the [April 2026 status notice](https://kpqc.or.kr/contents/03_exhibit/board.html?board_id=board_competition&mode=view&no=12) says SMAUG-T was proposed for Korean-standard development while HAETAE remained under review. Neither selection alone is a published Korean Standard, and parameters or encodings can still change during standardization.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 14558 bytes):

```markdown
## What It Is
Quantum Vault is a browser demo that combines AES-256-GCM, Shamir SSS / GF(2⁸), SMAUG-T (스마우그-T) KEM, and HAETAE (해태) signature in one sealing/opening pipeline. It is built to show how a secret can be encrypted once, split into threshold shares, and opened only when enough valid shares are recovered. SMAUG-T handles post-quantum key encapsulation for per-share wrapping, and HAETAE checks the signature under the container’s included, unpinned key before decryption; that does not authenticate the original sender. SMAUG-T supplies the intended post-quantum protection for the KEM step. Message confidentiality also depends on AES-GCM, the threshold share handling, password protection of the KEM private keys, and the implementation. HAETAE supplies container signatures for integrity verification. See [NIST SP 800-227](https://doi.org/10.6028/NIST.SP.800-227) for KEM security and use and [RFC 8018 §5.2](https://www.rfc-editor.org/rfc/rfc8018.html#section-5.2) for password-based key derivation. A plain-language **"How this box works"** walkthrough tells the four-primitive envelope story in order, per-step narration lights up as each pipeline stage runs, and a Shamir key-strip visualization shows the real 32-byte AES key splitting into 3 shares and re-forming from any 2 (or producing an unauthenticated candidate from just 1). On open, real recovered share strips combine into the reconstructed key. There is no independent original-key reference or per-byte comparison: copying the reconstruction would not supply evidence. The strip is confirmed only by successful AES-GCM authenticated decryption; two recovered shares alone cannot establish successful opening. Failed authentication leaves it unconfirmed, and one share is below threshold. An "inside step 3" mini-diagram separates the password-protected secret-key path from KEM encapsulation/decapsulation and explains that defeating either route can expose a share; their strengths are not additive. A small 2-D lattice sketch introduces the assumptions motivating the post-quantum design without presenting them as proof. Inline glossary tooltips introduce KEM, Shamir/GF(2⁸), "lattice-based", and sign-vs-verify for newcomers; a classical-vs-post-quantum toggle and a one-click tamper demo make the "harvest now, decrypt later" motivation and the confidentiality-vs-integrity failure distinction concrete; expert-facing "when to use each primitive" reference cards are gated behind a **Go deeper** reveal so the first-scroll path stays focused on the interactive core.
```

Full README: https://github.com/systemslibrarian/crypto-lab-quantum-vault-kpqc/blob/HEAD/README.md

---

## KpqC Pair

- **slug**: `crypto-lab-kpqc-pair`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kpqc-pair
- **live**: https://systemslibrarian.github.io/crypto-lab-kpqc-pair/
- **commit_sha**: `11c0003538bd8e1e3088be770ea47f8fc7c19136` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: KpqC Pair  — _read from index.html_

**Subtitle**: AIMer &middot; NTRU+ &middot; KpqC  — _read from index.html_

**Description**: Runs AIMer sign and verify plus NTRU+ encapsulate and decapsulate, completing the four-algorithm KpqC set alongside Quantum Vault.  — _read from index.html_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day also requires the scale and speed to break real public-key systems. Post-quantum schemes run on ordinary computers and aim to stay secure even then. Here, an NTRU-family lattice KEM sits beside a signature built from a symmetric one-way function and MPC-in-the-Head.  — _read from index.html_

**Card copy**: Korean post-quantum pair: historical AIMer signing, with a reported forgery that needs only the public key (ePrint 2026/2235, September 28, 2026), beside NTRU+ from the older NTRU family. A signature that verifies does not show the scheme is secure.

**Chips**: AIMer · NTRU+ · KpqC · Lattice

**Implements**: AIMer `src/aimer/reference.ts:12`, NTRU+ `src/ntruplus/reference.ts:22`, SHA-256 `src/ui/aimerPane.ts:1`, SHAKE `src/aimer/aim.ts:130`

**Attacks shown**: Key recovery `src/ui/setPane.ts:33`, Lattice reduction `src/ui/ntruplusPane.ts:48`

**Comment-only (named in code comments, not executed)**: Fiat-Shamir `src/aimer/aim.ts:204`, NTRU `src/kat/fixtures.ts:22`

**References**: Fiat-Shamir, HAETAE, NTRU, NTT, SHA-3, SMAUG-T, Shamir secret sharing

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_12` — first seen README.md:306 (2×)
- `10.1007/978-3-032-25333-0_3` — first seen README.md:301 (2×)
- `10.1109/ACCESS.2026.3745946` — first seen README.md:307 (2×)
- `10.1109/TIFS.2023.3299172` — first seen README.md:302 (2×)
- `10.1109/TIFS.2024.3471074` — first seen README.md:303 (2×)
- `10.1145/1250790.1250794` — first seen README.md:305 (2×)
- `10.1145/3576915.3616579` — first seen README.md:300 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:304 (2×)
- `CRYPTO ’86` — first seen README.md:306 (2×)
- `doi.org/10.1007/3-540-47721-7_12` — first seen README.md:306 (2×)
- `doi.org/10.1007/978-3-032-25333-0_3` — first seen README.md:301 (2×)
- `doi.org/10.1109/ACCESS.2026.3745946` — first seen README.md:307 (2×)
- `doi.org/10.1109/TIFS.2023.3299172` — first seen README.md:302 (2×)
- `doi.org/10.1109/TIFS.2024.3471074` — first seen README.md:303 (2×)
- `doi.org/10.1145/1250790.1250794` — first seen README.md:305 (2×)
- `doi.org/10.1145/3576915.3616579` — first seen README.md:300 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:304 (2×)
- `ePrint 2026/2235` — first seen README.md:57 (3×)
- `ePrint 2026/2527` — first seen README.md:93 (2×)
- `ePrint 2026/903` — first seen README.md:79 (5×)
- `eprint.iacr.org/2026/2235` — first seen README.md:57 (2×)
- `eprint.iacr.org/2026/2527` — first seen README.md:93 (3×)
- `eprint.iacr.org/2026/903` — first seen README.md:79 (2×)
- `EUROCRYPT 2026` — first seen README.md:80 (4×)
- `FIPS 202` — first seen README.md:304 (2×)

**Stated limitations (page)**:

- _(honesty, src/ui/aimerPane.ts)_ Historical AIM2 — reported forgery vulnerability. ePrint 2026/2235 (September 28, 2026) reports public-key-only forgeries against AIMer v2.0 accepted by unmodified reference verifiers. This is a demonstrated result reported in a preprint; it has not yet been independently reproduced against this lab's shipped WASM. Honest KATs and one-bit tamper rejection do not establish signature security. AIM3-based v3.0 excludes this zero-branch attack, without a comprehensive security assessment here.
- _(caveat, src/ui/aimerPane.ts)_ Which AIMer implementation does this lab run? The browser loads AIMer-128f from the npm package @killd21/kpqc@0.2.0. Its WebAssembly binary is 127,927 bytes. Its SHA-256 digest is ${AIMER_128F_WASM_SHA256}.
- _(caveat, src/ui/aimerPane.ts)_ Each cell is one repetition's real proof block, sliced at the offset defined by the pinned reference source. Which party is hidden in a repetition is not decoded here — the verifier derives that index from its Fiat-Shamir expansion of h2. This is a view of the signature layout, not a reconstruction of every MPC view. The button tests a one-bit edit in repetition 17; the reference tests also exercise other blocks.
- _(honesty, src/ui/aimerPane.ts)_ Acceptance does not prove security. Even when the real verifier accepts a signature, acceptance does not establish knowledge of a valid preimage in this historical relation. A successful check is not a proof that AIM2 is one-way. See the reported public-key-only forgery vulnerability above. The browser WASM is not guaranteed constant-time and is not production crypto.
- _(honesty, src/ui/ntruplusPane.ts)_ Research update — October 19, 2026. de Perthuis and Trenkić, How Secure are NTRU+ Keys? (ePrint 2026/2527) is a preprint received October 18 and published October 19. Its simulation-based estimates find the best module attack saves 4–10 BKZ block sizes, at most three bits in the Core-SVP cost model. The analyzed NTRU+ parameterizations remain safe within the authors' analysis.
- _(honesty, src/ui/ntruplusPane.ts)_ Agreement does not prove security. A matching round trip does not prove the NTRU problem is hard. The one-bit check tests this ciphertext edit; it is not a test of every malformed input. This reference WASM is newer and less cross-implementation-scrutinized than the NIST FIPS selections, is not guaranteed constant-time, and is not production crypto.

**README — What Can Go Wrong**:

```text
- **A tampered signature or ciphertext that still verifies.** This is the alarm
  state for the specific one-bit edits exercised here, and the e2e suite fails if
  those edits paint an alarm verdict. This is not a universal forgery-rejection
  guarantee; see the reported AIMer relation flaw above.
- **Transcribing the AIM affine layer wrong.** The affine layer is the easy
  transcription error in AIM, and a wrong one still produces plausible-looking hex.
  It is caught because the computed image has to equal the reference's public-key
  image; perturbing the triangular masks, the matrix order, the SHAKE seed, the pi
  constants, the reduction polynomial or the feed-forward XOR each break that
  equality.
- **Reducing the NTRU+ ring with the wrong sign.** `X^768 = X^384 - 1` has a minus
  sign that is easy to lose; both reduction terms are mutation-tested.
- **Reading the MPCitH view as more than it is.** The reduced transcript view shows
  33 repetitions of a 16-party simulation. It does **not** decode which party is
  hidden per repetition, and it does not imply the full soundness of the parameter
  set — see below.
- **WASM failing to load or a check being interrupted.** Both panes name the engine
  error. An interrupted check says `NOT CHECKED`; it cannot claim the signature or
  ciphertext was rejected. Editing a message while signing retires that pending
  result, and a new run clears the preceding run's displayed artifacts.
```

**Claims tested** (e2e/claims.spec.ts, 18 test(s)):

- `AIMer signs and verifies, and the computed AIM2 image equals the public key image` — e2e/claims.spec.ts:63
    - :67 `toContainText` expected `'VERIFIED'` _(literal)_
    - :68 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :76 `toBe` expected `published` _(expression)_
    - :78 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :82 `toHaveCount` expected `33` _(literal)_
    - :83 `toHaveText` expected `'33'` _(literal)_
    - :84 `toHaveText` expected `'16'` _(literal)_
    - :85 `toHaveText` expected `'176 B'` _(literal)_
- `the transcript view disclaims the hidden-party index it does not decode` — e2e/claims.spec.ts:91
    - :93 `toContainText` expected `'VERIFIED'` _(literal)_
    - :96 `toBeVisible` expected _no expected value_ _(none)_
    - :97 `toContainText` expected `'not decoded here'` _(literal)_
    - :102 `toHaveAttribute` expected `'title', /proof bytes/` _(expression)_
    - :103 `toHaveAttribute` expected `'title', /remains hidden/` _(expression)_
- `a tampered AIMer signature is rejected by the real verifier` — e2e/claims.spec.ts:108
    - :110 `toContainText` expected `'VERIFIED'` _(literal)_
    - :113 `toContainText` expected `'REJECTED'` _(literal)_
    - :114 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :116 `toContainText` expected `'repetition'` _(literal)_
    - :118 `toHaveCount` expected `0` _(literal)_
- `a tampered NTRU+ ciphertext fails decapsulation, fail-closed` — e2e/claims.spec.ts:121
    - :124 `toContainText` expected `'MATCH'` _(literal)_
    - :129 `toContainText` expected `'REJECTED'` _(literal)_
    - :130 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :131 `toHaveCount` expected `0` _(literal)_
    - :132 `toHaveText` expected `originalCiphertext` _(expression)_
    - :133 `toHaveText` expected `'No shared secret returned'` _(literal)_
    - :134 `toHaveText` expected `originalSecret` _(expression)_
- `NTRU+ encapsulation and decapsulation agree on the shared secret` — e2e/claims.spec.ts:139
    - :142 `toContainText` expected `'MATCH'` _(literal)_
    - :143 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :147 `toBe` expected `sender` _(expression)_
    - :150 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
- `the ring view applies the real NTRU+768 trinomial relation` — e2e/claims.spec.ts:153
    - :156 `toContainText` expected `'X^768'` _(literal)_
    - :157 `toContainText` expected `'-1 + X^384'` _(literal)_
    - :164 `toContainText` expected `'X^1200'` _(literal)_
    - :165 `toContainText` expected `'-X^48'` _(literal)_
    - :166 `toContainText` expected `'mod 3457'` _(literal)_
- `editing the message retires a stale proof instead of leaving it on screen` — e2e/claims.spec.ts:171
    - :175 `toContainText` expected `'VERIFIED'` _(literal)_
    - :176 `toBeVisible` expected _no expected value_ _(none)_
    - :179 `toBeHidden` expected _no expected value_ _(none)_
    - :180 `toContainText` expected `'retired'` _(literal)_
    - :182 `toBeDisabled` expected _no expected value_ _(none)_
- `rewriting the message to the same value is a no-op, not a retirement` — e2e/claims.spec.ts:185
    - :187 `toContainText` expected `'VERIFIED'` _(literal)_
    - :193 `toBeVisible` expected _no expected value_ _(none)_
    - :194 `toContainText` expected `'VERIFIED'` _(literal)_
    - :195 `toBeEnabled` expected _no expected value_ _(none)_
    - :197 `toBe` expected `computedBefore` _(expression)_
- `editing a message while first signing retires the pending result` — e2e/claims.spec.ts:200
    - :216 `toContainText` expected `'retired'` _(literal)_
    - :217 `toHaveAttribute` expected `'data-verdict', 'neutral'` _(expression)_
    - :218 `toBeHidden` expected _no expected value_ _(none)_
    - :219 `toBeDisabled` expected _no expected value_ _(none)_
    - :220 `toBeEnabled` expected _no expected value_ _(none)_
    - :223 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
- `same-value input while signing preserves the pending proof` — e2e/claims.spec.ts:226
    - :240 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :241 `toBeVisible` expected _no expected value_ _(none)_
- `${scheme} engine interruption is NOT CHECKED and can be retried` — e2e/claims.spec.ts:245
    - :249 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :252 `toContainText` expected `'NOT CHECKED'` _(literal)_
    - :253 `toContainText` expected `'REJECTED'` _(literal)_
    - :254 `toContainText` expected `'isolated engine interruption'` _(literal)_
    - :255 `toHaveText` expected `'Not checked'` _(literal)_
    - :258 `toContainText` expected `'REJECTED'` _(literal)_
- `AIMer ${fault} keeps the comparison and explanatory verdict honest` — e2e/claims.spec.ts:263
    - :267 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :268 `toHaveText` expected `comparison!` _(expression)_
    - :269 `toContainText` expected `'accepts this honest signature'` _(literal)_
    - :270 `toContainText` expected `'Even when'` _(literal)_
- `exactly one panel is reachable and hidden panels never paint` — e2e/claims.spec.ts:276
    - :281 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :282 `toHaveCount` expected `1` _(literal)_
    - :289 `toEqual` expected `[]` _(expression)_
    - :297 `toBe` expected `0` _(literal)_
- `the AIMer success keeps its no-hardness-proof caveat on screen` — e2e/claims.spec.ts:309
    - :311 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :314 `toBeVisible` expected _no expected value_ _(none)_
    - :315 `toContainText` expected `'public-key-only forgeries'` _(literal)_
    - :316 `toContainText` expected `'not yet been independently reproduced'` _(literal)_
    - :317 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/2235'` _(expression)_
    - :318 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/903'` _(expression)_
    - :319 `toContainText` expected `'not a practical break of a single honestly generated AIMer-128f key'` _(literal)_
    - :321 `toBeVisible` expected _no expected value_ _(none)_
    - :322 `toContainText` expected `'not a proof that AIM2 is one-way'` _(literal)_
    - :323 `toContainText` expected `'not production crypto'` _(literal)_
    - :324 `toContainText` expected `'does not establish knowledge of a valid preimage'` _(literal)_
    - :326 `toHaveCount` expected `0` _(literal)_
- `the NTRU+ success keeps its no-hardness-proof caveat on screen` — e2e/claims.spec.ts:329
    - :332 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :334 `toHaveText` expected `'2336'` _(literal)_
    - :335 `toContainText` expected `'two 1,152-byte polynomials followed by a 32-byte hash'` _(literal)_
    - :337 `toBeVisible` expected _no expected value_ _(none)_
    - :338 `toContainText` expected `'does not prove the NTRU problem is hard'` _(literal)_
    - :339 `toContainText` expected `'less cross-implementation-scrutinized'` _(literal)_
    - :340 `toHaveCount` expected `0` _(literal)_
- `the family tree carries the scrutiny caveat beside all four algorithms` — e2e/claims.spec.ts:343
    - :345 `toHaveCount` expected `4` _(literal)_
    - :348 `toBeVisible` expected _no expected value_ _(none)_
    - :349 `toContainText` expected `'less cross-implementation scrutiny than NIST'` _(literal)_
    - :350 `toContainText` expected `'do not establish the underlying hardness assumptions'` _(literal)_
- `both panes advertise the pinned KAT record the unit suite reproduces` — e2e/claims.spec.ts:355
    - :356 `toContainText` expected `'KAT #0 pinned'` _(literal)_
    - :358 `toContainText` expected `'KAT #0 pinned'` _(literal)_
- `research note is visible and preserves the attack-model limits` — e2e/claims.spec.ts:361
    - :365 `toBeVisible` expected _no expected value_ _(none)_
    - :366 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/2527'` _(expression)_
    - :367 `toContainText` expected `'preprint'` _(literal)_
    - :368 `toContainText` expected `'Core-SVP'` _(literal)_
    - :369 `toContainText` expected `'not demonstrated production-key recovery'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 26292 bytes):

```markdown
**AIMer · NTRU+ · KpqC** — the two Korean KpqC algorithms the Quantum Vault lab left
out: a signature whose intended hardness rests on a symmetric one-way function, and a KEM from
the older NTRU line. Together with
[Quantum Vault KpqC](https://systemslibrarian.github.io/crypto-lab-quantum-vault-kpqc/)
this completes the set of four.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-kpqc-pair/blob/HEAD/README.md

---

## TC26 Pair

- **slug**: `crypto-lab-tc26-pair`
- **repo**: https://github.com/systemslibrarian/crypto-lab-tc26-pair
- **live**: https://systemslibrarian.github.io/crypto-lab-tc26-pair/
- **commit_sha**: `8adda77dc9be08fd695ac17507c079615e72eaac` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: TC26 Pair  — _read from src/main.ts_

**Subtitle**: Shipovnik &middot; Hypericum &middot; Streebog  — _read from src/main.ts_

**Description**: Run the QApp reference verifiers, open one Stern proof round, and trace Streebog through a Hypericum-style hash tree.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant one may be too small or slow for Q-Day, when it could forge signatures for deployed keys such as RSA. These signatures run on ordinary computers and aim to resist such forgeries. This pair puts a national hash inside a familiar stateless tree and turns a code-based proof into a signature.  — _read from src/main.ts_

**Card copy**: Two Russian (TC26) post-quantum signature proposals side by side: code-based Shipovnik and stateless hash-based Hypericum, both built on the Streebog hash.

**Chips**: Shipovnik · Hypericum · Streebog · Hash-Based

**Implements**: Fiat-Shamir `src/shipovnik/stern.ts:167`, Hypericum `native/hypericum_wrapper.c:41`, SHA-256 `src/fixtures.ts:65`, Shipovnik `native/shipovnik_wrapper.c:68`, Streebog `src/hypericum/streebog.ts:9`

**Attacks shown**: _none derived_

**References**: Merkle tree, SLH-DSA, SPHINCS+, Winternitz, XMSS

**Standards body**: ISO, NIST

**Implementation**: C wrappers / WASM

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_12` — first seen README.md:186 (2×)
- `10.1007/3-540-48329-2_2` — first seen README.md:185 (2×)
- `10.1007/978-3-031-17234-2_23` — first seen README.md:192 (2×)
- `10.1007/978-3-642-29011-4_31` — first seen README.md:187 (2×)
- `10.1007/s11416-024-00520-6` — first seen README.md:188 (2×)
- `10.17487/RFC6986` — first seen README.md:189 (2×)
- `10.46586/tosc.v2022.i2.63-91` — first seen README.md:190 (2×)
- `10.6028/NIST.FIPS.205` — first seen README.md:191 (2×)
- `CRYPTO ’86` — first seen README.md:186 (2×)
- `CRYPTO 1993` — first seen src/main.ts:282 (1×)
- `Crypto 2022` — first seen README.md:192 (2×)
- `doi.org/10.1007/3-540-47721-7_12` — first seen README.md:186 (2×)
- `doi.org/10.1007/3-540-48329-2_2` — first seen README.md:185 (2×)
- `doi.org/10.1007/978-3-031-17234-2_23` — first seen README.md:192 (2×)
- `doi.org/10.1007/978-3-642-29011-4_31` — first seen README.md:187 (2×)
- `doi.org/10.1007/s11416-024-00520-6` — first seen README.md:23 (4×)
- `doi.org/10.17487/RFC6986` — first seen README.md:189 (2×)
- `doi.org/10.46586/tosc.v2022.i2.63-91` — first seen README.md:190 (2×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen README.md:191 (2×)
- `EUROCRYPT 2012` — first seen README.md:187 (2×)
- `FIPS 205` — first seen README.md:191 (3×)
- `RFC 6986` — first seen README.md:189 (3×)
- `rfc6986` — first seen src/main.ts:279 (1×)

**Stated limitations (page)**:

- _(scope-note, src/main.ts)_ In a protocol run the prover answers one challenge per set of commitments. Here you can inspect the alternatives. Teaching round: n = 12, weight 3. QApp reference: n = 2,896, weight 318, repeated 219 times.
- _(scope-note, src/main.ts)_ This signer uses a published fixture key and fresh randomness. Anyone with the fixture can sign under the same key.
- _(scope-note, src/main.ts)_ Fireblocks reported practical signature forgery in both published Shipovnik reference implementations on September 28, 2026. A passing sample shows that this verifier accepts that sample. Use this exhibit to study the protocol. Shipovnik security summary
- _(scope-note, src/main.ts)_ The four leaves use labeled message hashes to illustrate tree wiring. The slice does not generate a FORS root or a WOTS+C key. The full m_128_20 signer below runs QApp's 20-level, two-layer construction.

**README — What Can Go Wrong**:

```text
- **Large signatures** — the deterministic Shipovnik fixture is 805,868 bytes;
  its API reserves a 1,072,662-byte maximum. Correct verification does not make
  that bandwidth cost disappear.
- **Shipovnik reference security** — Fireblocks reported practical signature
  forgery in both published Shipovnik reference implementations on September
  28, 2026. A passing sample shows that the verifier accepts that sample. The
  repeated-round probability applies only to the teaching model with two
  answerable branches and independent uniform challenges. See the
  [Shipovnik security summary](https://quantumalliance.foundation/registry/algorithms/shipovnik/).
- **Slow portable signing** — measured cold/warm Hypericum `m_128_20` WASM
  fixture runs took 11–83 seconds on the development machine. Signing runs in a
  worker and never substitutes a fake signature while waiting.
- **Hash assumptions remain hash assumptions** — Hypericum's green verifier
  does not provide security beyond its hash functions, parameters, and complete
  construction.
- **Endianness drift** — Streebog-256 and Streebog-512 byte order is pinned by
  GOST vectors, the QApp fixture digests, and cross-lab package consistency.
- **Reduced-model confusion** — the visible Merkle slice and one Stern round
  execute real operations but deliberately use small dimensions for inspection.
```

**Claims tested** (e2e/claims.spec.ts, 3 test(s)):

- `rendered cryptographic claims agree with independent inputs and failure paths` — e2e/claims.spec.ts:32
    - :35 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 30_000 }` _(expression)_
    - :36 `toBeHidden` expected _no expected value_ _(none)_
    - :37 `toBe` expected `'none'` _(literal)_
    - :38 `toBeHidden` expected _no expected value_ _(none)_
    - :39 `toContainText` expected `'805,868 bytes'` _(literal)_
    - :40 `toBeVisible` expected _no expected value_ _(none)_
    - :41 `toContainText` expected `'1,072,662 bytes'` _(literal)_
    - :43 `toBeVisible` expected _no expected value_ _(none)_
    - :44 `toContainText` expected `'practical signature forgery in both published Shipovnik reference implementations'` _(literal)_
    - :48 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :55 `toEqual` expected `{ opened: 2, caught: 1 }` _(expression)_
    - :56 `toHaveText` expected `'${caught}/3 = ${((caught / 3) * 100).toFixed(1)}%'` _(expression)_
    - :57 `toContainText` expected `((opened / 3) ** 219).toExponential(2)` _(expression)_
    - :58 `toContainText` expected `'Teaching model only'` _(literal)_
    - :61 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :62 `toContainText` expected `'Changed signature rejected'` _(literal)_
    - :65 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 30_000 }` _(expression)_
    - :68 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :70 `toHaveAttribute` expected `'data-tone', 'idle'` _(expression)_
    - :71 `toContainText` expected `'Previous verdict retired'` _(literal)_
    - :81 `toHaveAttribute` expected `'data-tone', 'idle'` _(expression)_
    - :82 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :83 `toContainText` expected `'Previous verdict retired'` _(literal)_
    - :84 `toBeDisabled` expected _no expected value_ _(none)_
    - :87 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :89 `toHaveAttribute` expected `'data-tone', 'idle'` _(expression)_
    - :90 `toContainText` expected `'Previous Fiat-Shamir verdict retired'` _(literal)_
    - :93 `toContainText` expected `'compresses addresses and uses its own parameter sets'` _(literal)_
    - :94 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 120_000 }` _(expression)_
    - :96 `toHaveAttribute` expected `'data-tone', 'idle'` _(expression)_
    - :97 `toContainText` expected `'Current message unsigned'` _(literal)_
    - :98 `toContainText` expected `'Example of Hypericum signature for parameter set m_128_20'` _(literal)_
    - :99 `toContainText` expected `'0x00'` _(literal)_
    - :100 `expect` expected _no expected value_ _(none)_
    - :101 `toHaveText` expected `expectedTeachingRoot(message)` _(expression)_
    - :102 `toBeVisible` expected _no expected value_ _(none)_
    - :104 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :105 `toContainText` expected `'Changed signature rejected'` _(literal)_
    - :106 `toContainText` expected `'published fixture signature'` _(literal)_
    - :109 `toBeVisible` expected _no expected value_ _(none)_
    - :110 `toBeVisible` expected _no expected value_ _(none)_
    - :111 `toBeVisible` expected _no expected value_ _(none)_
    - :112 `toBeVisible` expected _no expected value_ _(none)_
    - :116 `toBeCloseTo` expected `100 * Math.log(bytes / 1024) / Math.log(1_072_662 / 1024), 8` _(expression)_
    - :119 `toHaveAttribute` expected `'href', 'https://doi.org/10.1007/s11416-024-00520-6'` _(expression)_
    - :121 `toHaveAttribute` expected `'href', './THIRD_PARTY_NOTICES.txt'` _(expression)_
    - :123 `toBe` expected `true` _(expression)_
    - :124 `expect` expected _no expected value_ _(none)_
- `an unavailable Hypericum example leaves the signing controls disabled` — e2e/claims.spec.ts:127
    - :131 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :132 `toContainText` expected `'Reference path unavailable'` _(literal)_
    - :133 `toBeDisabled` expected _no expected value_ _(none)_
    - :134 `toBeDisabled` expected _no expected value_ _(none)_
    - :135 `toContainText` expected `'The fixture verifies'` _(literal)_
- `keyboard signing keeps focus and ignores a repeated activation while busy` — e2e/claims.spec.ts:138
    - :153 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 120_000 }` _(expression)_
    - :164 `toEqual` expected `{ focused: true, busy: 'true' }` _(expression)_
    - :165 `toContainText` expected `'Signature accepted', { timeout: 120_000 }` _(expression)_
    - :166 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :167 `expect` expected _no expected value_ _(none)_
    - :168 `toHaveAttribute` expected `'data-sign-requests', expectedRequests` _(expression)_
    - :170 `expect` expected _no expected value_ _(none)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 14079 bytes):

```markdown
**Shipovnik · Hypericum · Streebog**

An interactive browser lab for two TC26 post-quantum signature proposals: the
code-based Shipovnik scheme and the stateless hash-based Hypericum scheme.

> **Not production cryptography.** This is a teaching demo. The full signers and
> verifiers are pinned QApp C reference implementations compiled to WebAssembly;
> the visible one-round Stern protocol and four-leaf Merkle tree are reduced,
> explicitly labeled teaching models. Both signers use published fixture keys and
> fresh browser randomness. Anyone with a copy can sign under those keys.
```

Full README: https://github.com/systemslibrarian/crypto-lab-tc26-pair/blob/HEAD/README.md

---

## BB84

- **slug**: `crypto-lab-bb84`
- **repo**: https://github.com/systemslibrarian/crypto-lab-bb84
- **live**: https://systemslibrarian.github.io/crypto-lab-bb84/
- **commit_sha**: `e9726b2d10da287783cb5382c42239a7ead56789` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: BB84  — _read from index.html_

**Subtitle**: Quantum Key Distribution · Bennett–Brassard 1984  — _read from index.html_

**Description**: Simulate preparation, measurement and sifting, then compare sampled error rates with and without an intercept-resend Eve; full interception gives about 25% QBER on an ideal noiseless channel.  — _read from index.html_

**Why it matters**: Under a specified device model, an authenticated classical channel and appropriate post-processing, QKD can bound an eavesdropper's knowledge without computational hardness assumptions. A finite error sample does not guarantee detection of every eavesdropper.  — _read from index.html_

**Card copy**: A classical teaching simulation of BB84 quantum key distribution: compare bases, measure the error rate, and derive an illustrative AES-GCM key. An optional extraction exercise shows public leakage under an assumed entropy budget; it does not prove QKD security.

**Chips**: Photon Polarization · Basis Sifting · QBER · SHA-256 Key Derivation

**Implements**: AES `src/encrypt.ts:37`, AES-GCM `src/encrypt.ts:37`, BB84 `src/bb84.ts:204`, SHA-256 `src/bb84.ts:193`, Toeplitz extractor `src/teaching.ts:76`

**Attacks shown**: Brute force `index.html:350`, Discrete log `index.html:349`, Factoring `index.html:348`, Side-channel (unspecified) `README.md:46`

**References**: E91, ECDH, ECDSA, Grover's algorithm, Kyber, ML-DSA, ML-KEM, P-256, RSA, Shor's algorithm

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1016/j.tcs.2014.05.025` — first seen README.md:118 (2×)
- `10.1088/1367-2630/4/1/344` — first seen README.md:124 (2×)
- `10.1103/PhysRevA.71.062301` — first seen README.md:119 (2×)
- `10.1103/PhysRevLett.67.661` — first seen README.md:120 (2×)
- `10.1103/PhysRevLett.68.3121` — first seen README.md:121 (2×)
- `10.1103/PhysRevLett.85.441` — first seen README.md:122 (2×)
- `10.1109/18.476316` — first seen README.md:123 (2×)
- `10.1364/OE.18.027938` — first seen README.md:125 (2×)
- `doi.org/10.1016/j.tcs.2014.05.025` — first seen README.md:118 (3×)
- `doi.org/10.1017/9781009026208` — first seen README.md:46 (2×)
- `doi.org/10.1088/1367-2630/4/1/344` — first seen README.md:124 (2×)
- `doi.org/10.1103/PhysRevA.71.062301` — first seen README.md:119 (3×)
- `doi.org/10.1103/PhysRevA.72.012326` — first seen README.md:13 (1×)
- `doi.org/10.1103/PhysRevLett.67.661` — first seen README.md:120 (2×)
- `doi.org/10.1103/PhysRevLett.68.3121` — first seen README.md:121 (2×)
- `doi.org/10.1103/PhysRevLett.85.441` — first seen README.md:122 (2×)
- `doi.org/10.1109/18.476316` — first seen README.md:123 (2×)
- `doi.org/10.1145/1008908.1008920` — first seen README.md:5 (1×)
- `doi.org/10.1364/OE.18.027938` — first seen README.md:125 (2×)

**Stated limitations (page)**:

- _(caveat, index.html)_ Starts at zero because this simulation cannot infer Eve's conditional knowledge from QBER. Enter a hypothetical bound between zero and the retained length. A zero-bit result is valid; extracted bits are not used as an AES-256 key here.

**README — What Can Go Wrong**:

```text
- **Unauthenticated classical channel:** BB84 needs an authenticated public channel for basis reconciliation; without authentication an active attacker can mount a man-in-the-middle on the sifting step.
- **Channel noise vs. eavesdropping:** real QBER mixes natural noise with any eavesdropping, so the detection threshold trades false alarms against missed detection.
- **Hardware side channels:** real photon sources leak — multi-photon pulses enable photon-number-splitting attacks, and detector-blinding attacks have broken deployed QKD links.
- **Classical post-processing still matters:** error correction and privacy amplification must be done correctly, or the final key is not secret even when the QBER looks fine. The main run hashes unreconciled bits and has no finite-key privacy-amplification proof. The optional small-code exercise assumes its entropy bound instead of estimating one, and its extracted bits are never used for the AES message. Retained-bit disagreement in the main run can leave Alice and Bob with different AES keys.
- **Early basis announcement:** if the protocol lets an attacker delay quantum delivery until after Alice reveals her bases, a quantum-memory Eve in this model learns the sifted bits without inducing QBER. The optional timeline compares that flaw with receipt-first ordering; authentication and timing assumptions still matter.
- **This is a classical simulation:** it models the protocol with a CSPRNG, not real quantum states, so it cannot provide the physical security guarantees of true QKD hardware.
```

**Claims tested** (e2e/claims.spec.ts, 16 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:21
    - :21 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:50
    - :50 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:64
    - :64 `expect` expected _no expected value_ _(none)_
- `a clean run headline is the QBER the page itself computed` — e2e/claims.spec.ts:70
    - :75 `toBeVisible` expected _no expected value_ _(none)_
    - :76 `toHaveClass` expected `/\bclean\b/` _(regex)_
    - :77 `toHaveClass` expected `/\bdetected\b/` _(regex)_
    - :81 `expect` expected _no expected value_ _(none)_
    - :86 `expect` expected _no expected value_ _(none)_
    - :90 `toBeCloseTo` expected _no expected value_ _(none)_
    - :97 `expect` expected _no expected value_ _(none)_
    - :98 `expect` expected _no expected value_ _(none)_
    - :100 `toBe` expected `pct.toFixed(2)` _(expression)_
    - :101 `expect` expected _no expected value_ _(none)_
    - :102 `expect` expected _no expected value_ _(none)_
    - :104 `expect` expected _no expected value_ _(none)_
    - :107 `toBe` expected `'${pct.toFixed(1)}%'` _(expression)_
    - :108 `toBe` expected `errors` _(expression)_
    - :109 `toBe` expected `pct.toFixed(1) + '%'` _(expression)_
    - :111 `expect` expected _no expected value_ _(none)_
    - :112 `toHaveClass` expected `/\bdone\b/` _(regex)_
    - :113 `toHaveClass` expected `/error-step/` _(regex)_
    - :116 `toBe` expected `0` _(literal)_
    - :117 `toBe` expected `0` _(literal)_
- `a clean channel really round-trips the message the user typed` — e2e/claims.spec.ts:120
    - :126 `toHaveClass` expected `/\bdone\b/` _(regex)_
    - :127 `toHaveClass` expected `/error-step/` _(regex)_
    - :132 `expect` expected _no expected value_ _(none)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :140 `expect` expected _no expected value_ _(none)_
    - :141 `expect` expected _no expected value_ _(none)_
    - :142 `toBe` expected `bob![1]` _(expression)_
    - :147 `toBe` expected `0` _(literal)_
    - :150 `toBe` expected `retained` _(expression)_
    - :153 `toBe` expected _no expected value_ _(none)_
    - :160 `toBe` expected `2` _(literal)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :163 `expect` expected _no expected value_ _(none)_
    - :164 `expect` expected _no expected value_ _(none)_
- `an eavesdropper run reaches the detected state and names the cause` — e2e/claims.spec.ts:169
    - :174 `toBeVisible` expected _no expected value_ _(none)_
    - :175 `toHaveClass` expected `/\bdetected\b/` _(regex)_
    - :176 `toHaveClass` expected `/\bclean\b/` _(regex)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :194 `expect` expected _no expected value_ _(none)_
    - :200 `expect` expected _no expected value_ _(none)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :202 `expect` expected _no expected value_ _(none)_
    - :203 `toHaveClass` expected `/error-step/` _(regex)_
    - :204 `toHaveClass` expected `/\bdone\b/` _(regex)_
    - :210 `toBe` expected `pct.toFixed(2)` _(expression)_
    - :213 `toBe` expected `'${pct.toFixed(1)}%'` _(expression)_
    - :214 `toBe` expected `pct.toFixed(1) + '%'` _(expression)_
    - :216 `expect` expected _no expected value_ _(none)_
    - :217 `expect` expected _no expected value_ _(none)_
    - :218 `expect` expected _no expected value_ _(none)_
    - :223 `toBe` expected `''` _(literal)_
    - :224 `toBe` expected `red` _(expression)_
    - :228 `toBe` expected `'0'` _(literal)_
    - :229 `toBeDisabled` expected _no expected value_ _(none)_
    - :230 `toBe` expected `''` _(literal)_
    - :231 `toBe` expected `''` _(literal)_
    - :234 `toBeEnabled` expected _no expected value_ _(none)_
    - :235 `toBeEnabled` expected _no expected value_ _(none)_
    - :236 `toBeEnabled` expected _no expected value_ _(none)_
- `a noisy channel ends at the AES-GCM tag check and names the missing step` — e2e/claims.spec.ts:239
    - :251 `toBe` expected `''` _(literal)_
    - :254 `toHaveClass` expected `/error-step/` _(regex)_
    - :255 `toHaveClass` expected `/\bdone\b/` _(regex)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :265 `expect` expected _no expected value_ _(none)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :271 `toBe` expected `bob` _(expression)_
    - :275 `toHaveClass` expected `/\bclean\b/` _(regex)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `toHaveClass` expected `/\bdone\b/` _(regex)_
- `a noise-only abort reports disturbance without blaming an eavesdropper` — e2e/claims.spec.ts:280
    - :291 `toBe` expected `true` _(expression)_
    - :298 `expect` expected _no expected value_ _(none)_
    - :299 `expect` expected _no expected value_ _(none)_
    - :300 `expect` expected _no expected value_ _(none)_
    - :302 `expect` expected _no expected value_ _(none)_
    - :303 `expect` expected _no expected value_ _(none)_
    - :306 `toBe` expected `'0'` _(literal)_
    - :307 `toBeDisabled` expected _no expected value_ _(none)_
    - :308 `toBe` expected `''` _(literal)_
- `the minimap partitions every photon and reconciles with the counters` — e2e/claims.spec.ts:313
    - :320 `toBe` expected `128` _(literal)_
    - :321 `expect` expected _no expected value_ _(none)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :323 `toBe` expected `Math.round((sifted / sent) * 100)` _(expression)_
    - :332 `toBe` expected `sent` _(expression)_
    - :333 `toBe` expected `ticks` _(expression)_
    - :334 `toBe` expected `0` _(literal)_
    - :336 `toBe` expected `sifted` _(expression)_
    - :337 `toBe` expected `sent - sifted` _(expression)_
    - :342 `toBe` expected `ticks` _(expression)_
    - :343 `toBe` expected `kept` _(expression)_
    - :344 `toBe` expected `discarded` _(expression)_
    - :345 `toBe` expected `errored` _(expression)_
    - :346 `toBe` expected `'All ${sent} photons at a glance'` _(expression)_
    - :349 `toBe` expected `Number(await textOf(page, '#cnt-errors'))` _(expression)_
- `every KEEP/DROP in the sifting table follows from the two bases beside it` — e2e/claims.spec.ts:352
    - :368 `expect` expected _no expected value_ _(none)_
    - :370 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :378 `expect` expected _no expected value_ _(none)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :380 `expect` expected _no expected value_ _(none)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :387 `expect` expected _no expected value_ _(none)_
    - :391 `toBe` expected `rows.outcome.length` _(expression)_
    - :392 `toBe` expected `Number(await textOf(page, '#cnt-sent'))` _(expression)_
    - :393 `toBeHidden` expected _no expected value_ _(none)_
- `Eve is annotated in flight and the inspector decodes the photon it names` — e2e/claims.spec.ts:398
    - :408 `toBeDisabled` expected _no expected value_ _(none)_
    - :419 `expect` expected _no expected value_ _(none)_
    - :421 `toBe` expected `basis === 'rectilinear' ? (bit === 0 ? 0 : 90) : bit === 0 ? 45 : 135` _(expression)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :427 `toMatch` expected `/Bob measured in [⊕⊗] — bases (match, KEEP|differ, DISCARD)\./` _(regex)_
    - :429 `toBe` expected `5` _(literal)_
    - :433 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :434 `toMatch` expected `/^Eve guessed [⊕⊗], Alice used [⊕⊗] → rotated$/` _(regex)_
    - :442 `expect` expected _no expected value_ _(none)_
    - :451 `expect` expected _no expected value_ _(none)_
    - :452 `expect` expected _no expected value_ _(none)_
    - :453 `expect` expected _no expected value_ _(none)_
- `a new run replaces the previous verdict instead of outliving it` — e2e/claims.spec.ts:458
    - :461 `toHaveClass` expected `/\bdetected\b/` _(regex)_
    - :465 `toHaveClass` expected `/\bclean\b/` _(regex)_
    - :466 `toHaveClass` expected `/\bdetected\b/` _(regex)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :468 `expect` expected _no expected value_ _(none)_
    - :469 `toHaveClass` expected `/error-step/` _(regex)_
    - :470 `expect` expected _no expected value_ _(none)_
- `Reset clears the run and leaves every control live` — e2e/claims.spec.ts:473
    - :476 `toBeVisible` expected _no expected value_ _(none)_
    - :480 `toBeHidden` expected _no expected value_ _(none)_
    - :482 `toBe` expected `'0'` _(literal)_
    - :484 `toBe` expected `'Unobserved'` _(literal)_
    - :485 `toBeDisabled` expected _no expected value_ _(none)_
    - :486 `toBeVisible` expected _no expected value_ _(none)_
    - :487 `toBe` expected `0` _(literal)_
    - :488 `toBe` expected `1` _(literal)_
    - :490 `toBe` expected `''` _(literal)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :493 `toBe` expected `''` _(literal)_
    - :494 `toBeHidden` expected _no expected value_ _(none)_
    - :498 `toHaveClass` expected `/\bclean\b/` _(regex)_
    - :499 `toHaveClass` expected `/\bdone\b/` _(regex)_
    - :500 `toBeEnabled` expected _no expected value_ _(none)_
- `Encrypt re-runs the round trip on demand after a completed run` — e2e/claims.spec.ts:503
    - :506 `toBeEnabled` expected _no expected value_ _(none)_
    - :510 `toContainText` expected `'second message', { timeout: 15_000 }` _(expression)_
    - :513 `expect` expected _no expected value_ _(none)_
    - :514 `expect` expected _no expected value_ _(none)_
    - :515 `toHaveClass` expected `/\bdone\b/` _(regex)_
- `the measured sample controls the error verdict, accessible rate and needle` — e2e/claims.spec.ts:519
    - :551 `toContainText` expected `'zero bits'` _(literal)_
    - :552 `expect` expected _no expected value_ _(none)_
    - :553 `toHaveText` expected `'unobserved'` _(literal)_
    - :554 `toBeDisabled` expected _no expected value_ _(none)_
    - :557 `toContainText` expected `'ABORT'` _(literal)_
    - :558 `toHaveText` expected `pct + '%'` _(expression)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :561 `toHaveAttribute` expected `'stroke', red` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1826 bytes)
- `scripts/challenge-mutations.mjs` (1377 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18736 bytes):

```markdown
## What It Is

Browser-based simulation of the BB84 Quantum Key Distribution protocol (Bennett & Brassard, 1984). BB84 is the first quantum key distribution protocol — Wiesner's [*Conjugate coding*](https://doi.org/10.1145/1008908.1008920) (ACM SIGACT News 15(1), 1983), which proposed unforgeable quantum banknotes rather than key exchange, is earlier quantum cryptography — and one of a family of QKD key-exchange methods (E91, B92 and others followed) whose security proofs use quantum physics rather than computational hardness assumptions, under specified device and authenticated-channel models. The main demo simulates six steps classically: photon preparation, measurement, basis sifting, QBER error estimation, SHA-256 key derivation (an illustrative stand-in for privacy amplification), and AES-256-GCM encryption. Its full intercept-resend Eve produces about 25% QBER on an ideal noiseless channel; that number is not a universal eavesdropping signature.

The main run deliberately leaves out **information reconciliation** (error correction) and shows the result. Alice and Bob each derive their own key from their own bits, and step 6 encrypts under Alice's key and decrypts under Bob's — so whenever noise or an undetected Eve flipped a retained bit, the two keys differ and AES-GCM's tag check refuses the message. At the default 256 photons and 1% noise that happens in roughly half of runs (measured over 300 simulated runs); set noise to 0% and run without Eve and the keys agree every time. That failure is the lesson: sifting plus illustrative hashing alone does not give you a shared key over a real channel. The optional post-processing experiment below lets you explore an explicitly limited repair after the main run.
```

Full README: https://github.com/systemslibrarian/crypto-lab-bb84/blob/HEAD/README.md

---

## Shor

- **slug**: `crypto-lab-shor`
- **repo**: https://github.com/systemslibrarian/crypto-lab-shor
- **live**: https://systemslibrarian.github.io/crypto-lab-shor/
- **commit_sha**: `ce730d8d3575a16823176792464e438ca797cf1d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: var(--quantum)
- **MISSING FIELDS**: verification

**Name (H1)**: Shor's Algorithm  — _read from index.html_

**Subtitle**: Quantum period-finding · QFT · continued fractions  — _read from index.html_

**Description**: Factor an integer N by turning it into quantum order-finding: extract the period of a mod N via the QFT and continued fractions, then recover the factors with gcd(a^(r/2)±1, N).  — _read from index.html_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors as a calculation runs. Q-Day also requires enough capacity and speed to compromise a deployed public-key system in practice. No public demonstration has reached Q-Day for deployed RSA, ECC or Diffie-Hellman. A large enough fault-tolerant quantum computer would undermine their key establishment and signatures using Shor's algorithms. Symmetric encryption and hashing need a separate attack analysis.  — _read from index.html_

**Card copy**: See how Shor's algorithm factors numbers: find a period with the quantum Fourier transform, then recover the factors. Shows why RSA, elliptic-curve and Diffie-Hellman keys must move to post-quantum alternatives.

**Chips**: Shor's Algorithm · Period Finding · QFT · RSA Factorization

**Implements**: Shor's algorithm `src/shor.ts:82`

**Attacks shown**: Discrete log `README.md:5`, Factoring `src/main.ts:423`

**Comment-only (named in code comments, not executed)**: RSA `src/main.ts:593`

**References**: AES, BB84, Diffie-Hellman, ECDH, ECDSA, Grover's algorithm, Kyber, ML-DSA, ML-KEM, P-256, RSA, SHA-3, SLH-DSA

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1137/S0097539795293172` — first seen README.md:192 (2×)
- `10.22331/q-2021-04-15-433` — first seen README.md:194 (2×)
- `10.3390/appliedmath2030023` — first seen README.md:193 (2×)
- `10.48550/arxiv.2505.15917` — first seen README.md:195 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:196 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:197 (2×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:192 (3×)
- `doi.org/10.22331/q-2021-04-15-433` — first seen README.md:194 (2×)
- `doi.org/10.3390/appliedmath2030023` — first seen README.md:193 (2×)
- `doi.org/10.48550/arxiv.2505.15917` — first seen README.md:195 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:196 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:197 (2×)
- `ePrint 2026/106` — first seen README.md:175 (2×)
- `ePrint 2026/2665` — first seen README.md:169 (1×)
- `eprint.iacr.org/2026/106` — first seen README.md:175 (2×)
- `eprint.iacr.org/2026/2665` — first seen README.md:169 (3×)
- `FIPS 203` — first seen README.md:94 (5×)
- `FIPS 204` — first seen README.md:158 (2×)
- `FIPS 205` — first seen README.md:158 (2×)
- `NIST SP 800-57` — first seen README.md:155 (2×)

**README — What Can Go Wrong**:

```text
- Period finding fails when the recovered period `r` is odd or yields a^(r/2) ≡ -1 (mod N) — those cases produce only trivial factors and force a restart with a new base. A random base `a` that happens to share a factor with N is the opposite: gcd(a, N) is already a non-trivial factor, so the run succeeds there and then with no quantum step at all (the step log calls it "Lucky GCD").
- The QFT measurement is probabilistic: a run can land on a peak that does not reveal the true period, so several runs may be needed.
- Continued-fraction convergents can return a divisor of the period rather than the period itself, which is why the a^r ≡ 1 (mod N) check is required before trusting a result.
- The simulation never holds a quantum state at all: it finds the period by direct classical search and then samples the bounded closed-form QFT peak model described above, which is why it only reaches small N (the demo caps at N < 10,000) — it is not a quantum computer.
- Misreading the threat scope: on a large fault-tolerant quantum computer, Shor would solve factoring and discrete log (RSA, ECC, classical DH). Grover is a separate algorithm; its ideal key-search or preimage query count is not a practical attack runtime, and collision search requires its own analysis.
```

**Claims tested** (e2e/claims.spec.ts, 34 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:36
    - :36 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:40
    - :40 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:76
    - :76 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:118
    - :118 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:121
    - :121 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:122
    - :122 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:153
    - :153 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:171
    - :171 `toMatch` expected `/Time: \d+ms/` _(regex)_
- `a successful run: the banner, the explainer and the gcd step all name one factorisation` — e2e/claims.spec.ts:199
    - :205 `toBe` expected `143n` _(expression)_
    - :206 `toBe` expected `banner.n` _(expression)_
    - :207 `expect` expected _no expected value_ _(none)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :209 `expect` expected _no expected value_ _(none)_
    - :213 `toHaveAttribute` expected `'data-empty', 'false'` _(expression)_
    - :214 `toBe` expected `0n` _(expression)_
    - :215 `toBe` expected `1n` _(expression)_
    - :216 `toBe` expected `aha.half` _(expression)_
    - :217 `toBe` expected `1n` _(expression)_
    - :218 `toBe` expected `banner.n - 1n` _(expression)_
    - :219 `toBe` expected `aha.p` _(expression)_
    - :220 `toBe` expected `aha.q` _(expression)_
    - :222 `toBe` expected `banner.n` _(expression)_
    - :223 `toEqual` expected `[...banner.factors].sort()` _(expression)_
    - :228 `toHaveCount` expected `1` _(literal)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :234 `toBe` expected `product` _(expression)_
    - :235 `toBe` expected `banner.n` _(expression)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :249 `toBe` expected `2 ** (2 * L)` _(expression)_
    - :250 `toBe` expected `2 * L + 3` _(expression)_
    - :251 `expect` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
- `period chart: the bars really are a^x mod N, and really repeat with the stated period` — e2e/claims.spec.ts:268
    - :276 `expect` expected _no expected value_ _(none)_
    - :284 `toBe` expected `N` _(expression)_
    - :288 `toHaveCount` expected `1` _(literal)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :298 `toHaveLength` expected `last + 1` _(expression)_
    - :299 `toHaveLength` expected `Math.min(r * 2 + 1, 200)` _(expression)_
    - :301 `toBe` expected `'x=${x}  f(x)=${capture(t, /f\(x\)=(\d+)/, 'f(x)')}'` _(expression)_
    - :304 `toBe` expected `modPow(a, BigInt(x), N)` _(expression)_
    - :307 `toBe` expected `1n` _(expression)_
    - :308 `toBe` expected `1n` _(expression)_
    - :309 `toBe` expected `fx[x]!` _(expression)_
    - :311 `toBe` expected `1n` _(expression)_
    - :317 `toEqual` expected `fx.map((v, x) => (v === 1n && x > 0 ? x : -1)).filter((x) => x >= 0)` _(expression)_
    - :318 `toBe` expected `true` _(expression)_
- `qft chart: the peaks sit at k·Q/r, and exactly one bar is the measurement` — e2e/claims.spec.ts:322
    - :329 `expect` expected _no expected value_ _(none)_
    - :334 `expect` expected _no expected value_ _(none)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :340 `toHaveCount` expected `1` _(literal)_
    - :342 `toBe` expected `Math.round(Q / r)` _(expression)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :359 `expect` expected _no expected value_ _(none)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :364 `toHaveLength` expected `1` _(literal)_
    - :365 `toBe` expected `measured` _(expression)_
    - :370 `expect` expected _no expected value_ _(none)_
    - :371 `expect` expected _no expected value_ _(none)_
    - :374 `toBe` expected `m` _(expression)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :377 `toBe` expected _no expected value_ _(none)_
    - :391 `expect` expected _no expected value_ _(none)_
- `phasors: the hands add at an on-peak frequency and cancel off it` — e2e/claims.spec.ts:396
    - :400 `toBeVisible` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :404 `toMatch` expected `/on-peak\s+m = \d+ = \d+·Q\/r/` _(regex)_
    - :405 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :408 `expect` expected _no expected value_ _(none)_
    - :415 `toBe` expected `mag` _(expression)_
    - :416 `toBe` expected `hands` _(expression)_
    - :418 `expect` expected _no expected value_ _(none)_
    - :424 `toBe` expected `true` _(expression)_
    - :425 `toBeCloseTo` expected `hands, 1` _(expression)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :430 `toHaveCount` expected `1` _(literal)_
    - :432 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :433 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :436 `toBe` expected `false` _(expression)_
    - :437 `expect` expected _no expected value_ _(none)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :440 `expect` expected _no expected value_ _(none)_
- `continued fractions: the crowned convergent is the first denominator that passes a^r ≡ 1` — e2e/claims.spec.ts:443
    - :451 `expect` expected _no expected value_ _(none)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :462 `expect` expected _no expected value_ _(none)_
    - :480 `expect` expected _no expected value_ _(none)_
    - :490 `toBe` expected `false` _(expression)_
    - :491 `toBe` expected `true` _(expression)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :493 `expect` expected _no expected value_ _(none)_
    - :496 `toBe` expected `false` _(expression)_
    - :500 `toBe` expected `modPow(a, den, N)` _(expression)_
    - :507 `toBe` expected `true` _(expression)_
    - :509 `toBe` expected `a` _(expression)_
    - :511 `toBe` expected `aha.r` _(expression)_
- `retries get their own charts, each under a heading that describes it` — e2e/claims.spec.ts:516
    - :525 `expect` expected _no expected value_ _(none)_
    - :528 `toHaveCount` expected `attempts` _(expression)_
    - :529 `toHaveCount` expected `attempts` _(expression)_
    - :530 `toHaveCount` expected `attempts` _(expression)_
    - :531 `toHaveCount` expected `3 * attempts` _(expression)_
    - :534 `toHaveCount` expected `1` _(literal)_
    - :535 `toHaveCount` expected `1` _(literal)_
    - :536 `toHaveCount` expected `1` _(literal)_
    - :537 `toHaveCount` expected `1` _(literal)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :550 `toBe` expected `Number(r)` _(expression)_
    - :552 `toBe` expected `Math.round(Q / qftR)` _(expression)_
    - :557 `expect` expected _no expected value_ _(none)_
    - :559 `toMatch` expected _no expected value_ _(none)_
    - :571 `toContainText` expected `'[FAIL]'` _(literal)_
    - :584 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :585 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `classical short circuits: even, perfect power and prime N never reach the quantum step` — e2e/claims.spec.ts:588
    - :592 `toHaveCount` expected `0` _(literal)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :601 `toEqual` expected `[2n, 50n]` _(expression)_
    - :602 `toBe` expected `100n` _(expression)_
    - :603 `toBe` expected `0` _(literal)_
    - :604 `expect` expected _no expected value_ _(none)_
    - :610 `toBe` expected `27n` _(expression)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :619 `toHaveClass` expected `/result-banner--info/` _(regex)_
    - :621 `toBe` expected `'━━━ N = 97 is prime — there is nothing to factor. ━━━'` _(literal)_
    - :622 `expect` expected _no expected value_ _(none)_
    - :624 `expect` expected _no expected value_ _(none)_
    - :625 `expect` expected _no expected value_ _(none)_
    - :628 `toHaveAttribute` expected `'data-empty', 'true'` _(expression)_
- `input validation: out-of-range N is refused, named, and never runs` — e2e/claims.spec.ts:635
    - :643 `toBeVisible` expected _no expected value_ _(none)_
    - :644 `toBe` expected `message` _(expression)_
    - :645 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :647 `toHaveCount` expected `0` _(literal)_
    - :648 `toBeVisible` expected _no expected value_ _(none)_
    - :649 `toHaveCount` expected `0` _(literal)_
    - :654 `toBeHidden` expected _no expected value_ _(none)_
    - :655 `toHaveAttribute` expected `'aria-invalid', 'false'` _(expression)_
- `reset clears the log, the charts and the live explainer` — e2e/claims.spec.ts:658
    - :660 `toBeVisible` expected _no expected value_ _(none)_
    - :661 `toHaveAttribute` expected `'data-empty', 'false'` _(expression)_
    - :665 `toHaveCount` expected `0` _(literal)_
    - :666 `toHaveCount` expected `0` _(literal)_
    - :667 `toBeVisible` expected _no expected value_ _(none)_
    - :668 `toBe` expected _no expected value_ _(none)_
    - :671 `toHaveAttribute` expected `'data-empty', 'true'` _(expression)_
    - :672 `expect` expected _no expected value_ _(none)_
    - :675 `toBeEnabled` expected _no expected value_ _(none)_
    - :676 `toHaveCount` expected `0` _(literal)_
    - :702 `toBeVisible` expected _no expected value_ _(none)_
- `a failed order-finding attempt does not claim it recovered the period` — e2e/claims.spec.ts:705
    - :714 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :715 `expect` expected _no expected value_ _(none)_
    - :723 `expect` expected _no expected value_ _(none)_
    - :724 `expect` expected _no expected value_ _(none)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :737 `toBe` expected `true` _(expression)_
    - :738 `toBe` expected `true` _(expression)_
    - :743 `toHaveCount` expected `0` _(literal)_
    - :745 `expect` expected _no expected value_ _(none)_
    - :746 `expect` expected _no expected value_ _(none)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :752 `toBe` expected `1n` _(expression)_
- `the live call-out never outlives the run that produced it` — e2e/claims.spec.ts:762
    - :765 `expect` expected _no expected value_ _(none)_
    - :769 `expect` expected _no expected value_ _(none)_
    - :777 `expect` expected _no expected value_ _(none)_
    - :778 `expect` expected _no expected value_ _(none)_
    - :779 `expect` expected _no expected value_ _(none)_
    - :785 `expect` expected _no expected value_ _(none)_
    - :788 `expect` expected _no expected value_ _(none)_
    - :789 `expect` expected _no expected value_ _(none)_
    - :790 `expect` expected _no expected value_ _(none)_
    - :791 `expect` expected _no expected value_ _(none)_
- `first paint ships the documented defaults, and every panel says nothing has run` — e2e/claims.spec.ts:798
    - :801 `toHaveValue` expected `'15'` _(literal)_
    - :802 `toHaveCount` expected `0` _(literal)_
    - :803 `toBeHidden` expected _no expected value_ _(none)_
    - :804 `toBeEnabled` expected _no expected value_ _(none)_
    - :807 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :808 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :809 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :812 `toHaveCount` expected `0` _(literal)_
    - :813 `toHaveCount` expected `0` _(literal)_
    - :814 `toBeVisible` expected _no expected value_ _(none)_
    - :815 `toBe` expected _no expected value_ _(none)_
    - :818 `toHaveAttribute` expected `'data-empty', 'true'` _(expression)_
    - :819 `expect` expected _no expected value_ _(none)_
    - :828 `toEqual` expected `['100%', '26.5%']` _(expression)_
    - :829 `toBe` expected `26.5` _(literal)_
- `changing N retires the previous factorisation and rejects a fraction that rounds to an integer` — e2e/claims.spec.ts:832
    - :836 `toContainText` expected `'using a classical factor check'` _(literal)_
    - :838 `toContainText` expected `'14 = 2 × 7'` _(literal)_
    - :840 `toHaveCount` expected `0` _(literal)_
    - :841 `toContainText` expected `'factored N'` _(literal)_
    - :843 `toBeVisible` expected _no expected value_ _(none)_
    - :845 `toContainText` expected `'is prime'` _(literal)_
- `a non-integer N is refused, not silently truncated to a different number` — e2e/claims.spec.ts:848
    - :853 `toBeVisible` expected _no expected value_ _(none)_
    - :854 `toBe` expected _no expected value_ _(none)_
    - :857 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :858 `toHaveValue` expected `'15.5'` _(literal)_
    - :860 `toHaveCount` expected `0` _(literal)_
    - :861 `toBeVisible` expected _no expected value_ _(none)_
    - :862 `expect` expected _no expected value_ _(none)_
- `Enter in the input runs the algorithm, and it runs the number in the field` — e2e/claims.spec.ts:865
    - :870 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :872 `toBe` expected `4n` _(expression)_
    - :873 `toEqual` expected `[2n, 2n]` _(expression)_
    - :874 `expect` expected _no expected value_ _(none)_
- `presets run the number on the button they were clicked with` — e2e/claims.spec.ts:877
    - :881 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :882 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :884 `toHaveValue` expected `n` _(expression)_
    - :885 `toHaveClass` expected `/active/` _(regex)_
    - :886 `toHaveCount` expected `1` _(literal)_
    - :887 `expect` expected _no expected value_ _(none)_
    - :889 `toBe` expected `BigInt(n)` _(expression)_
    - :890 `toBe` expected `BigInt(n)` _(expression)_
- `ECDLP resource estimates (ePrint 2026/106)` — e2e/claims.spec.ts:931
- `(a) source ID and official link` — e2e/claims.spec.ts:932
    - :934 `expect` expected _no expected value_ _(none)_
    - :935 `expect` expected _no expected value_ _(none)_
    - :937 `toBe` expected `EC_EPRINT` _(expression)_
    - :938 `toMatch` expected `/opencryptology|utm_/` _(regex)_
- `(b) date, revision and classification` — e2e/claims.spec.ts:941
    - :943 `expect` expected _no expected value_ _(none)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :945 `expect` expected _no expected value_ _(none)_
- `(c) Table 5 rows, separated from RSA, with the toy-scope caveat and cross-link` — e2e/claims.spec.ts:948
    - :952 `toEqual` expected `TABLE5_P224` _(expression)_
    - :954 `expect` expected _no expected value_ _(none)_
    - :956 `toHaveCount` expected `0` _(literal)_
    - :957 `toHaveCount` expected `3` _(literal)_
    - :959 `expect` expected _no expected value_ _(none)_
    - :962 `expect` expected _no expected value_ _(none)_
    - :964 `toHaveAttribute` expected `'href', 'https://systemslibrarian.github.io/crypto-lab-point-ledger/'` _(expression)_
- `(d) no break/insecure wording next to a standardized primitive, and no "Breaking" capability claim` — e2e/claims.spec.ts:967
    - :969 `toEqual` expected `[]` _(expression)_
    - :970 `toMatch` expected `/\bbreak(s|ing)?\b|\bbroken\b/i` _(regex)_
- `(e) lab outputs are unchanged apart from the new sub-block` — e2e/claims.spec.ts:973
    - :987 `expect` expected _no expected value_ _(none)_
    - :990 `toBe` expected `baseline.sha256` _(expression)_
    - :991 `toBe` expected `baseline.textContentSha256` _(expression)_
- `(f) README carries the ECDLP citation, label and Table 5 rows` — e2e/claims.spec.ts:995
    - :998 `expect` expected _no expected value_ _(none)_
    - :1000 `expect` expected _no expected value_ _(none)_
    - :1001 `expect` expected _no expected value_ _(none)_
    - :1002 `expect` expected _no expected value_ _(none)_
    - :1003 `expect` expected _no expected value_ _(none)_
    - :1004 `expect` expected _no expected value_ _(none)_
    - :1005 `expect` expected _no expected value_ _(none)_
    - :1006 `toMatch` expected `/\bbreak(s|ing)?\b|\bbroken\b/i` _(regex)_
    - :1007 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_
- `the whole page avoids unconditional break wording and states the condition` — e2e/claims.spec.ts:1020
    - :1022 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :1024 `expect` expected _no expected value_ _(none)_
    - :1026 `expect` expected _no expected value_ _(none)_
    - :1029 `expect` expected _no expected value_ _(none)_
    - :1037 `expect` expected _no expected value_ _(none)_
- `the README avoids unconditional break wording` — e2e/claims.spec.ts:1041
    - :1044 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (16279 bytes)
- `scripts/challenge-mutations.mjs` (11760 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22909 bytes):

```markdown
## What It Is

Quantum computers already exist. Fault tolerance keeps errors in check during a calculation. A fault-tolerant quantum computer can still be too small or too slow for Q-Day, when it could compromise a deployed public-key system in a practical amount of time. A hardware release date gives us no date for that milestone.

Shor's algorithm (Peter Shor, 1994) is a quantum algorithm that factors integers in polynomial time O((log N)³) with conventional arithmetic circuits; its discrete-log algorithm also threatens ECC and classical Diffie-Hellman on a sufficiently large fault-tolerant quantum computer. This demo models the complete teaching pipeline — classical pre-checks, modular exponentiation period finding, a windowed Quantum Fourier Transform probability shape, continued fraction extraction, and GCD-based factor recovery — entirely in the browser with no backends. The QFT sampler covers all `r` peak neighbourhoods but keeps only offsets within ±4 and treats those neighbourhoods as equally likely; it is an explicitly bounded classical approximation: the demo holds no quantum state at any point, full or partial. Shor targets factoring and discrete logarithms. Generic symmetric-key search and hash preimage search have a different quantum analysis, including Grover's ideal query speedup; hash collisions are another distinct task.

Beyond executing the steps, the demo is built to teach the two leaps that make Shor click: **why knowing the period `r` factors `N`** (an always-visible explainer walks `aʳ ≡ 1 → (a^(r/2)−1)(a^(r/2)+1) ≡ 0 → gcd(a^(r/2)±1, N)`, with the actual numbers from your run substituted in), and **why the QFT concentrates probability at multiples of `Q/r`** (animated *phasor wheels* draw the rotating phase of each comb entry so you can watch them constructively add at `k·Q/r` and cancel elsewhere — the real interference `|Σ eⁱᶲ|²`, not a pre-plotted curve). Every quantum step is labelled **(classically simulated)** so a browser demo can teach a quantum algorithm without ever implying real quantum speedup.

A **Challenge** at the end of the page lets students write the classical half of the algorithm in Python: read 12 simulated measurements with continued fractions, say which of them reveal the period `r`, and factor `N`. The page measures how often their program wins.
```

Full README: https://github.com/systemslibrarian/crypto-lab-shor/blob/HEAD/README.md

---

## Grover

- **slug**: `crypto-lab-grover`
- **repo**: https://github.com/systemslibrarian/crypto-lab-grover
- **live**: https://systemslibrarian.github.io/crypto-lab-grover/
- **commit_sha**: `e5214a7c386db56933b9248930b2b6293911eb94` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: Grover's Algorithm  — _read from src/main.ts_

**Subtitle**: Quantum search · amplitude amplification · O(&radic;N)  — _read from src/main.ts_

**Description**: Step through Grover's search as a rotation toward the target: watch the amplitude climb to a peak at k* iterations, then overshoot back down if you run too far.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Fault tolerance keeps errors in check during a calculation. Q-Day would require enough capacity and speed to break a deployed public-key system in practice. Grover speeds up unstructured search. In an idealized model, finding an AES key or a hash preimage  — _read from src/main.ts_

**Card copy**: See how Grover's quantum search speeds up guessing a secret key: watch the chance of the right answer rise and fall, and why that moves AES-128 users to AES-256.

**Chips**: Grover's Algorithm · Amplitude Amplification · Phase Kickback · AES Key Search

**Implements**: AES `src/aes-impact.ts:71`, Grover's algorithm `src/grover.ts:73`

**Attacks shown**: Birthday bound `src/main.ts:1462`, Brute force `src/main.ts:938`, Collision attack `docs/TEACHING.md:74`, Discrete log `src/main.ts:1149`, Factoring `src/main.ts:1149`

**References**: BB84, Diffie-Hellman, HMAC, MD5, ML-DSA, ML-KEM, RSA, SHA-1, SHA-256, SHA-3, SHA-384, SHA-512, Shor's algorithm

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-45724-2_10` — first seen README.md:135 (2×)
- `10.1007/978-3-319-29360-8_3` — first seen README.md:134 (2×)
- `10.1103/PhysRevA.60.2746` — first seen README.md:131 (2×)
- `10.1137/S0097539796300933` — first seen README.md:130 (2×)
- `10.1145/237814.237866` — first seen README.md:129 (2×)
- `10.1145/261342.261346` — first seen README.md:132 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:136 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:137 (2×)
- `Crypto 2016` — first seen README.md:108 (4×)
- `doi.org/10.1007/978-3-030-45724-2_10` — first seen README.md:135 (2×)
- `doi.org/10.1007/978-3-319-29360-8_3` — first seen README.md:134 (2×)
- `doi.org/10.1103/PhysRevA.60.2746` — first seen README.md:131 (3×)
- `doi.org/10.1137/S0097539796300933` — first seen README.md:130 (2×)
- `doi.org/10.1145/237814.237866` — first seen README.md:129 (3×)
- `doi.org/10.1145/261342.261346` — first seen README.md:132 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:136 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:137 (2×)
- `eprint.iacr.org/2019/854` — first seen README.md:121 (3×)
- `EUROCRYPT 2020` — first seen README.md:135 (2×)
- `FIPS 197` — first seen README.md:136 (2×)
- `FIPS 202` — first seen README.md:137 (2×)
- `RFC 6151` — first seen src/main.ts:1480 (1×)
- `rfc6151` — first seen src/main.ts:1480 (1×)

**Stated limitations (page)**:

- _(caveat, src/main.ts)_ Historical logical-circuit estimate (Grassl et al. 2016), not a wall-clock prediction. The headline “2^${iterExp}” counts iterations; the real work is iterations × cost-per-iteration. Depth counts sequential circuit layers; width counts logical qubits. Qubit-cycles measure space-time volume and require a width schedule. Physical error-correction overhead and wall-clock timing are not included. This construction estimate is not a universal lower bound. Resource accounting and later constructions.

**README — What Can Go Wrong**:

```text
- **Reading the key-halving as literal feasibility** — "AES-128 → 2^64" is an idealized query count; the per-iteration oracle is a full AES circuit and Grover is inherently sequential, so the real cost is far higher and AES-128 is not practically broken by it.
- **Assuming Grover parallelizes the depth away** — with S parallel coherent oracles searching equal partitions, the query depth scales as √(N/S). Four oracles roughly halve the depth; four classical workers can quarter the time for a full scan. [Zalka’s optimality result](https://arxiv.org/abs/quant-ph/9711070) gives the parallel query bound.
- **Running too many iterations** — past k* = π/4·√N the state rotates past the target and success probability falls (overshoot); more iterations is not better.
- **Applying it to the wrong primitive** — Grover models generic key or preimage search. Shor is the relevant comparison for RSA, ECC and finite-field Diffie-Hellman.
- **Treating O(√N) as beatable** — the BBBV lower bound applies to unstructured black-box search. Structure in a particular problem can support a different algorithm.
```

**Claims tested** (e2e/claims.spec.ts, 20 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:28
    - :28 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:72
    - :72 `toContainText` expected `'k = ${k}'` _(expression)_
- `the amplitudes stay unit-norm at every step, and the mean is their mean` — e2e/claims.spec.ts:79
    - :85 `toBe` expected `kStarFor(4)` _(expression)_
    - :93 `toBeCloseTo` expected `1, 3` _(expression)_
    - :96 `toBeCloseTo` expected _no expected value_ _(none)_
    - :103 `toBeCloseTo` expected `a.target ** 2, 3` _(expression)_
    - :104 `toBeCloseTo` expected `prob(4, k), 3` _(expression)_
- `the optimal banner quotes the probability the rest of the page computed` — e2e/claims.spec.ts:108
    - :115 `toBeHidden` expected _no expected value_ _(none)_
    - :119 `toBeVisible` expected _no expected value_ _(none)_
    - :120 `toHaveClass` expected `/(^|\s)optimal(\s|$)/` _(regex)_
    - :127 `toBeCloseTo` expected `amps.probability, 2` _(expression)_
    - :128 `toBeCloseTo` expected `math.probability, 2` _(expression)_
    - :129 `toBeCloseTo` expected `prob(6, kStar), 4` _(expression)_
    - :132 `expect` expected _no expected value_ _(none)_
    - :133 `expect` expected _no expected value_ _(none)_
- `running past k* really does reduce the success probability it warns about` — e2e/claims.spec.ts:136
    - :147 `toBeVisible` expected _no expected value_ _(none)_
    - :148 `toHaveClass` expected `/(^|\s)overshoot(\s|$)/` _(regex)_
    - :149 `toContainText` expected `'rotated beyond the target axis'` _(literal)_
    - :150 `toContainText` expected `'probability is now decreasing'` _(literal)_
    - :153 `expect` expected _no expected value_ _(none)_
    - :154 `toBeCloseTo` expected `prob(6, kStar + 1), 4` _(expression)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :167 `toBe` expected `2 * kStar` _(expression)_
- `the math layer’s equations agree with the numbers they claim to produce` — e2e/claims.spec.ts:170
    - :176 `toBe` expected `256` _(literal)_
    - :177 `toBe` expected `kStarFor(8)` _(expression)_
    - :178 `toBeCloseTo` expected `(theta(8) * 180) / Math.PI, 2` _(expression)_
    - :182 `toBeCloseTo` expected `11 * math.thetaDeg, 1` _(expression)_
    - :183 `toBeCloseTo` expected `Math.sin((math.angleDeg * Math.PI) / 180) ** 2, 3` _(expression)_
    - :184 `toBeCloseTo` expected `prob(8, 5), 3` _(expression)_
    - :188 `toBeCloseTo` expected `math.angleDeg, 0` _(expression)_
    - :189 `toBeCloseTo` expected `2 * math.thetaDeg, 0` _(expression)_
    - :190 `toBe` expected `math.kStar` _(expression)_
- `the oracle flips only the target’s sign and diffusion lands on the next closed form` — e2e/claims.spec.ts:197
    - :200 `toBeChecked` expected _no expected value_ _(none)_
    - :203 `toContainText` expected `'State'` _(literal)_
    - :207 `toContainText` expected `'Oracle'` _(literal)_
    - :208 `toContainText` expected `'flip the target'` _(literal)_
    - :210 `toBeCloseTo` expected `-before.target, 4` _(expression)_
    - :211 `toBeCloseTo` expected `before.other, 4` _(expression)_
    - :213 `toBeCloseTo` expected `before.probability, 2` _(expression)_
    - :215 `expect` expected _no expected value_ _(none)_
    - :218 `toHaveClass` expected `/(^|\s)neg(\s|$)/` _(regex)_
    - :222 `toContainText` expected `'Diffusion'` _(literal)_
    - :224 `toBeCloseTo` expected `Math.sin(3 * theta(4)), 4` _(expression)_
    - :225 `toBeCloseTo` expected `Math.cos(3 * theta(4)) / Math.sqrt(15), 4` _(expression)_
    - :226 `toBeCloseTo` expected `prob(4, 1), 3` _(expression)_
    - :227 `toBe` expected `1` _(literal)_
    - :228 `toHaveClass` expected `/(^|\s)pos(\s|$)/` _(regex)_
    - :231 `expect` expected _no expected value_ _(none)_
    - :232 `expect` expected _no expected value_ _(none)_
    - :236 `toBeCloseTo` expected `diffusion.target, 3` _(expression)_
    - :237 `toBeCloseTo` expected `diffusion.other, 3` _(expression)_
    - :238 `toBeCloseTo` expected `diffusion.mean, 3` _(expression)_
- `the lesson distinguishes the exact four-item peak from a near-certain peak` — e2e/claims.spec.ts:245
    - :247 `toContainText` expected `'exactly 100%'` _(literal)_
    - :248 `toContainText` expected `'Target: 100/100'` _(literal)_
    - :249 `toHaveCount` expected `0` _(literal)_
    - :254 `expect` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `toContainText` expected `'can miss'` _(literal)_
- `measurement outcomes partition the 100 shots and quote the state’s own probability` — e2e/claims.spec.ts:259
    - :275 `toBe` expected `100` _(literal)_
    - :276 `toBe` expected `hits` _(expression)_
    - :277 `toHaveCount` expected `100` _(literal)_
    - :278 `toBe` expected `hits` _(expression)_
    - :279 `toBe` expected `misses` _(expression)_
    - :282 `toBeCloseTo` expected `expected, 1` _(expression)_
    - :283 `toBeCloseTo` expected `prob(4, kStarFor(4)), 3` _(expression)_
    - :287 `toHaveCount` expected `0` _(literal)_
    - :288 `toContainText` expected `'Press "Measure ×100" to sample'` _(literal)_
- `prediction mode scores the guess against the probability change it then shows` — e2e/claims.spec.ts:295
    - :304 `toContainText` expected `'will the target’s success probability go up'` _(literal)_
    - :308 `expect` expected _no expected value_ _(none)_
    - :309 `expect` expected _no expected value_ _(none)_
    - :310 `toHaveClass` expected `/(^|\s)wrong(\s|$)/` _(regex)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `toBeCloseTo` expected `(await readAmplitudes(page)).probability, 1` _(expression)_
    - :322 `toContainText` expected `'You’re at or past k*'` _(literal)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :327 `expect` expected _no expected value_ _(none)_
    - :328 `toHaveClass` expected `/(^|\s)right(\s|$)/` _(regex)_
    - :329 `expect` expected _no expected value_ _(none)_
- `resizing the search space rescales N, k* and the race in step` — e2e/claims.spec.ts:336
    - :349 `toHaveText` expected `'N = 2^${n} = ${N.toLocaleString()}'` _(expression)_
    - :350 `toBe` expected `kStarFor(n)` _(expression)_
    - :351 `toBe` expected `N` _(expression)_
    - :358 `toBe` expected `(N + 1) / 2` _(expression)_
    - :361 `toBe` expected `kStarFor(n)` _(expression)_
    - :362 `toBe` expected `2 * kStar` _(expression)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :368 `expect` expected _no expected value_ _(none)_
    - :369 `expect` expected _no expected value_ _(none)_
- `the target selector picks a valid index and its binary label matches` — e2e/claims.spec.ts:373
    - :381 `expect` expected _no expected value_ _(none)_
    - :382 `expect` expected _no expected value_ _(none)_
    - :383 `toHaveLength` expected `4` _(literal)_
    - :384 `toBe` expected `index` _(expression)_
    - :390 `toBe` expected `0` _(literal)_
    - :391 `toBeCloseTo` expected `prob(4, 0), 3` _(expression)_
- `every AES key size is halved, and the budget multiplies back to its own total` — e2e/claims.spec.ts:398
    - :407 `toBe` expected `bits` _(expression)_
    - :408 `toBe` expected `bits / 2` _(expression)_
    - :409 `toContainText` expected `'2^${bits} to ~2^${bits / 2}'` _(expression)_
    - :418 `toBe` expected `bits / 2` _(expression)_
    - :419 `toBe` expected `totalDepth` _(expression)_
    - :421 `expect` expected _no expected value_ _(none)_
    - :422 `toContainText` expected `'not'` _(literal)_
    - :423 `toContainText` expected `'The headline “2^${bits / 2}” counts'` _(expression)_
    - :428 `toHaveText` expected `'STRONG'` _(literal)_
    - :430 `toHaveText` expected `'WEAKENED'` _(literal)_
- `the hash table halves preimage bits and uses the cube root for collisions` — e2e/claims.spec.ts:433
    - :440 `expect` expected _no expected value_ _(none)_
    - :444 `toBe` expected `'2^${bits}'` _(expression)_
    - :445 `toBe` expected `'2^${bits / 2}'` _(expression)_
    - :446 `toBe` expected `'2^${Math.floor(bits / 3)}'` _(expression)_
    - :449 `toBe` expected `'COLLISION BROKEN'` _(literal)_
    - :450 `toBe` expected `'ASSESS BY USE'` _(literal)_
    - :455 `toBe` expected `'2^128'` _(literal)_
    - :456 `toBe` expected `'ASSESS BY USE'` _(literal)_
    - :458 `toBe` expected `'COLLISION BROKEN'` _(literal)_
- `challenge mode marks answers right or wrong and explains either way` — e2e/claims.spec.ts:461
    - :466 `expect` expected _no expected value_ _(none)_
    - :470 `expect` expected _no expected value_ _(none)_
    - :480 `toHaveClass` expected `/(^|\s)answered(\s|$)/` _(regex)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :490 `toHaveClass` expected `new RegExp('(^|\\s)${right ? 'correct' : 'incorrect'}(\\s|$)')` _(expression)_
    - :491 `toBe` expected `1` _(literal)_
    - :492 `toBe` expected `1` _(literal)_
    - :496 `expect` expected _no expected value_ _(none)_
    - :498 `toBe` expected `explanation` _(expression)_
    - :502 `toBe` expected `text` _(expression)_
    - :504 `toBe` expected `1` _(literal)_
- `deep links restore the exact state the README advertises` — e2e/claims.spec.ts:512
    - :517 `toEqual` expected `{ k: 3, kStar: kStarFor(4) }` _(expression)_
    - :518 `toHaveClass` expected `/(^|\s)optimal(\s|$)/` _(regex)_
    - :523 `toBeChecked` expected _no expected value_ _(none)_
    - :524 `toContainText` expected `'Oracle'` _(literal)_
    - :525 `expect` expected _no expected value_ _(none)_
    - :529 `toHaveText` expected `'N = 2^7 = 128'` _(literal)_
    - :530 `toHaveText` expected `'Target: index 99 (1100011)'` _(literal)_
    - :532 `toEqual` expected `{ k: 2, kStar: kStarFor(7) }` _(expression)_
    - :533 `toBeCloseTo` expected `prob(7, 2), 3` _(expression)_
    - :537 `toHaveText` expected `'N = 2^4 = 16'` _(literal)_
    - :538 `toBe` expected `0` _(literal)_
- `the guided lesson walks its stages and drives the simulator` — e2e/claims.spec.ts:541
    - :547 `toBeVisible` expected _no expected value_ _(none)_
    - :549 `toBe` expected `5` _(literal)_
    - :552 `toHaveText` expected `'Stage ${stage} of ${total}'` _(expression)_
    - :553 `toContainText` expected `String(stage)` _(expression)_
    - :558 `toBeCloseTo` expected `prob(n, k), 3` _(expression)_
    - :562 `toHaveText` expected `'Finish ✓'` _(literal)_
    - :564 `toBeHidden` expected _no expected value_ _(none)_
    - :599 `toHaveText` expected `'N = 2^${n} = ${(2 ** n).toLocaleString()}'` _(expression)_
- `the race bars honour the axis the caption claims, at every n` — e2e/claims.spec.ts:617
    - :622 `toContainText` expected `'chance of measuring the target in one run'` _(literal)_
    - :636 `toBeCloseTo` expected `1, 2` _(expression)_
    - :640 `expect` expected _no expected value_ _(none)_
    - :642 `toBeCloseTo` expected `MIN_VISIBLE, 3` _(expression)_
    - :644 `expect` expected _no expected value_ _(none)_
    - :646 `expect` expected _no expected value_ _(none)_
    - :652 `expect` expected _no expected value_ _(none)_
    - :654 `expect` expected _no expected value_ _(none)_
    - :659 `expect` expected _no expected value_ _(none)_
- `the race status quotes the oracle-query count, not the reflection count` — e2e/claims.spec.ts:664
    - :674 `toBe` expected `kStar` _(expression)_
    - :678 `toBeCloseTo` expected `expectedPercent, 1` _(expression)_
    - :680 `toBe` expected `kStar` _(expression)_
    - :682 `expect` expected _no expected value_ _(none)_
- `the speedup table states which quantities it compares` — e2e/claims.spec.ts:687
    - :692 `toMatch` expected `/N ÷ √N/` _(regex)_
    - :693 `toMatch` expected `/π\/2/` _(regex)_
    - :697 `toContainText` expected `'256'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1880 bytes)
- `scripts/challenge-mutations.mjs` (1522 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19237 bytes):

```markdown
## What It Is

Grover's algorithm (Lov Grover, 1996) is a quantum search algorithm that finds a marked item in an unstructured search space of N items using O(√N) queries — a quadratic speedup over classical brute force. This demo classically simulates the complete amplitude amplification process with exact mathematical formulas: oracle phase kickback, inversion-about-mean diffusion, and probability oscillation including overshoot past optimal iterations. The security model is symmetric cryptography — Grover is the quantum threat to AES, SHA, and HMAC that Shor's algorithm does not touch. In unstructured black-box search with one marked item, bounded-error quantum algorithms require Ω(√N) oracle queries. Grover matches that bound. Every run here has exactly one marked item. With M marked items, the rotation angle depends on M/N, and an unknown M needs a different stopping strategy.
```

Full README: https://github.com/systemslibrarian/crypto-lab-grover/blob/HEAD/README.md

---

## Dilithium Seal

- **slug**: `crypto-lab-dilithium-seal`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dilithium-seal
- **live**: https://systemslibrarian.github.io/crypto-lab-dilithium-seal/
- **commit_sha**: `e152a41a4fa8e948d3e23864d18f9c56e97514c0` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #9182f3
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Dilithium Seal  — _read from index.html_

**Subtitle**: ML-DSA — NIST FIPS 204 — standardized from the CRYSTALS-Dilithium submission  — _read from index.html_

**Description**: Generate lattice-based keypairs, sign and verify messages, seal documents, and watch a single flipped bit fail verification.  — _read from index.html_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day for signatures also requires the scale and speed to forge signatures for real keys. A sufficiently capable quantum computer running Shor's algorithm would break RSA and ECDSA signatures. ML-DSA is designed  — _read from index.html_

**Card copy**: Make post-quantum key pairs, sign documents and verify signatures with ML-DSA (formerly CRYSTALS-Dilithium), NIST's lattice-based signature standard.

**Chips**: ML-DSA · FIPS 204 · CRYSTALS-Dilithium · Lattice

**Implements**: Ed25519 `src/bench/runner.ts:111`, ML-DSA `src/crypto/mldsa.ts:47`, SHA-256 `src/crypto/seal.ts:49`

**Attacks shown**: Lattice reduction `src/data/sources.ts:125`, Timing side-channel `src/data/runtime.ts:90`

**Comment-only (named in code comments, not executed)**: NTT `src/data/parameters.ts:33`

**References**: AES, Dilithium, ECDSA, Falcon, Grover's algorithm, Kyber, LWE, ML-KEM, NTT, P-256, Pairing, RSA, RSA-PSS, SHAKE, SLH-DSA, SPHINCS+, Schnorr, Shor's algorithm

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-642-10366-7_35` — first seen README.md:133 (3×)
- `10.1007/s00145-026-09584-7` — first seen README.md:136 (3×)
- `10.46586/tches.v2018.i1.238-268` — first seen README.md:132 (3×)
- `10.46586/tches.v2025.i4.817-847` — first seen README.md:135 (3×)
- `10.46586/tches.v2026.i4.397-422` — first seen README.md:134 (4×)
- `10.6028/NIST.FIPS.203` — first seen README.md:137 (3×)
- `10.6028/NIST.FIPS.204` — first seen README.md:131 (4×)
- `10.6028/NIST.FIPS.205` — first seen README.md:138 (3×)
- `10.6028/NIST.IR.8240` — first seen src/data/sources.ts:246 (1×)
- `10.6028/NIST.IR.8547` — first seen src/data/sources.ts:230 (1×)
- `CHES 2026` — first seen README.md:81 (2×)
- `doi.org/10.1007/978-3-642-10366-7_35` — first seen README.md:133 (2×)
- `doi.org/10.1007/s00145-026-09584-7` — first seen README.md:136 (2×)
- `doi.org/10.46586/tches.v2018.i1.238-268` — first seen README.md:132 (2×)
- `doi.org/10.46586/tches.v2025.i4.817-847` — first seen README.md:135 (2×)
- `doi.org/10.46586/tches.v2026.i4.397-422` — first seen README.md:134 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:137 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:131 (4×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen README.md:138 (2×)
- `ePrint 2026/2091` — first seen README.md:570 (1×)
- `ePrint 2026/3113` — first seen README.md:89 (3×)
- `ePrint 2026/607` — first seen README.md:81 (2×)
- `eprint.iacr.org/2026/2091` — first seen README.md:570 (1×)
- `eprint.iacr.org/2026/3113` — first seen README.md:89 (2×)
- `eprint.iacr.org/2026/607` — first seen README.md:81 (2×)
- `FIPS 140` — first seen README.md:376 (3×)
- `FIPS 180-4` — first seen scripts/fetch-acvp-vectors.mjs:77 (1×)
- `FIPS 202` — first seen scripts/fetch-acvp-vectors.mjs:77 (1×)
- `FIPS 203` — first seen README.md:137 (6×)
- `FIPS 204` — first seen README.md:5 (89×)
- `FIPS 205` — first seen README.md:138 (6×)
- `fips140` — first seen src/data/runtime.ts:53 (1×)
- `fips203` — first seen src/data/sources.ts:170 (1×)
- `FIPS204` — first seen scripts/fetch-acvp-vectors.mjs:112 (21×)
- `fips205` — first seen src/data/sources.ts:180 (1×)
- `NIST IR 8240` — first seen README.md:39 (4×)
- `NIST IR 8547` — first seen README.md:107 (3×)
- `RFC 4180` — first seen src/bench/export.ts:130 (1×)
- `RFC 8702` — first seen scripts/fetch-acvp-vectors.mjs:90 (2×)

**Stated limitations (page)**:

- _(limitation, src/ui/implementation.ts)_ ${escapeHTML(l.title)} ${escapeHTML(l.body)}${l.claimId ? ` ${cite(l.claimId)}` : ''}

**README — What Can Go Wrong**:

```text
- **Variable-time signing leaks timing.** ML-DSA uses a rejection-sampling loop, so signing time varies; without hardening this can be a side-channel in adversarial environments.
- **Leakage-assisted signing attacks require an explicit leakage model.** [ElGhamrawy et al., ePrint 2026/2091 (September 22, 2026)](https://eprint.iacr.org/2026/2091) analyze ML-DSA signing information leakage via ILWE and report a lower signature count in a noise-free attack setting. This preprint does not establish key recovery from ordinary signatures without side-channel information; the browser demo neither captures traces nor reproduces its estimates.
- **Large keys and signatures.** ML-DSA public keys and signatures are far larger than Ed25519 or ECDSA, which can strain certificates, handshakes, and storage during migration.
- **Randomness and hedged signing.** Faulty randomness in the hedged variant, or fault injection during signing, can weaken security; deterministic and hedged modes carry different tradeoffs.
- **Implementation immaturity.** ML-DSA toolchains, libraries, and hardware support are still maturing relative to classical signatures, raising interoperability and side-channel risk.
- **Migration gaps.** Deploying ML-DSA alone (rather than a classical + PQC hybrid) assumes the new scheme has no undiscovered flaws; many deployments prefer composite signatures during transition.
```

**Claims tested** (e2e/claims.spec.ts, 31 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:79
    - :79 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:92
    - :92 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:93
    - :93 `toHaveLength` expected `3` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toEqual` expected `sets` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:134
    - :134 `toHaveAttribute` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:154
    - :154 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:156
    - :156 `toContainText` expected `'Signed in', { timeout: 30_000 }` _(expression)_
- `FIPS 204 sizes agree across the About table, the Compare table and the parameter pills` — e2e/claims.spec.ts:161
    - :174 `toBeVisible` expected _no expected value_ _(none)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :186 `toBe` expected `table1[variant].publicKey` _(expression)_
    - :187 `toBe` expected `table1[variant].signature` _(expression)_
    - :188 `toBe` expected `'Designed to resist'` _(literal)_
    - :192 `toBe` expected `'Vulnerable to Shor'` _(literal)_
    - :200 `toBe` expected `formatBytes(table1[variant].publicKey)` _(expression)_
    - :201 `toBe` expected `formatBytes(table1[variant].privateKey)` _(expression)_
    - :202 `toBe` expected `formatBytes(table1[variant].signature)` _(expression)_
    - :203 `toBe` expected `table1[variant].category` _(expression)_
- `${variant}: keygen and sign render the parameter set's own byte counts, and Verify passes` — e2e/claims.spec.ts:210
    - :221 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :225 `toBe` expected `table1[variant].publicKey` _(expression)_
    - :226 `toBe` expected `table1[variant].privateKey` _(expression)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :229 `expect` expected _no expected value_ _(none)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :233 `toContainText` expected `'Signed in', { timeout: 30_000 }` _(expression)_
    - :235 `toBe` expected `table1[variant].signature` _(expression)_
    - :236 `expect` expected _no expected value_ _(none)_
    - :241 `toMatch` expected _no expected value_ _(none)_
    - :247 `toMatch` expected `/^Use when/` _(regex)_
    - :248 `expect` expected _no expected value_ _(none)_
    - :252 `toHaveText` expected `/VERIFIED/` _(regex)_
    - :253 `toContainText` expected `'The ${variant} signature is valid'` _(expression)_
    - :254 `toContainText` expected `'FAILED'` _(literal)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `toEqual` expected `[]` _(expression)_
- `a fresh keypair retires the previous run\` — e2e/claims.spec.ts:261
    - :267 `toHaveText` expected `/VERIFIED/` _(regex)_
    - :274 `toContainText` expected `'Generated in', { timeout: 30_000 }` _(expression)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :279 `toBeDisabled` expected _no expected value_ _(none)_
    - :283 `toContainText` expected `'Signed in', { timeout: 30_000 }` _(expression)_
    - :285 `toHaveText` expected `/VERIFIED/` _(regex)_
    - :286 `toEqual` expected `[]` _(expression)_
- `${variant}: Verify reads the text in the editor and keeps the signature across edits` — e2e/claims.spec.ts:290
    - :299 `toBeVisible` expected _no expected value_ _(none)_
    - :303 `expect` expected _no expected value_ _(none)_
    - :305 `toBeVisible` expected _no expected value_ _(none)_
    - :307 `expect` expected _no expected value_ _(none)_
    - :309 `toBeVisible` expected _no expected value_ _(none)_
    - :316 `toBeVisible` expected _no expected value_ _(none)_
    - :319 `toBeVisible` expected _no expected value_ _(none)_
- `tampering with the message flips Verify to FAILED and names the cause` — e2e/claims.spec.ts:323
    - :334 `toBe` expected `before.length + 1` _(expression)_
    - :335 `toBe` expected `true` _(expression)_
    - :336 `toContainText` expected `'Message tampered'` _(literal)_
    - :340 `toHaveText` expected `/FAILED/` _(regex)_
    - :341 `toContainText` expected `'The message or signature has been tampered with'` _(literal)_
    - :342 `toContainText` expected `'VERIFIED'` _(literal)_
    - :346 `toContainText` expected `'Signed in', { timeout: 30_000 }` _(expression)_
    - :348 `toHaveText` expected `/VERIFIED/` _(regex)_
    - :349 `toEqual` expected `[]` _(expression)_
- `tampering with one signature byte flips Verify to FAILED, and re-signing restores it` — e2e/claims.spec.ts:352
    - :364 `toHaveText` expected `originalHex.slice(0, 20) + changedByte + originalHex.slice(22)` _(expression)_
    - :365 `toBeDisabled` expected _no expected value_ _(none)_
    - :366 `toContainText` expected `'1 byte flipped once'` _(literal)_
    - :370 `toHaveText` expected `/FAILED/` _(regex)_
    - :371 `toContainText` expected `'Signature verification failed'` _(literal)_
    - :374 `toContainText` expected `'Signed in', { timeout: 30_000 }` _(expression)_
    - :375 `toBeEnabled` expected _no expected value_ _(none)_
    - :377 `toHaveText` expected `/VERIFIED/` _(regex)_
    - :378 `toEqual` expected `[]` _(expression)_
- `switching the parameter set invalidates the keypair instead of crashing Sign` — e2e/claims.spec.ts:381
    - :393 `toContainText` expected `'SEALED & VERIFIED', { timeout: 30_000 }` _(expression)_
    - :407 `toBeDisabled` expected _no expected value_ _(none)_
    - :409 `toContainText` expected `'generate a new keypair'` _(literal)_
    - :410 `expect` expected _no expected value_ _(none)_
    - :411 `expect` expected _no expected value_ _(none)_
    - :412 `expect` expected _no expected value_ _(none)_
    - :417 `toBe` expected `table1['ML-DSA-44'].signature` _(expression)_
    - :419 `toHaveText` expected `/VERIFIED/` _(regex)_
    - :420 `toEqual` expected `[]` _(expression)_
- `sealing produces a package whose hash, key and signature sizes all check out` — e2e/claims.spec.ts:425
    - :435 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :440 `toContainText` expected `'SEALED & VERIFIED', { timeout: 30_000 }` _(expression)_
    - :441 `toHaveText` expected `/SEALED & VERIFIED/` _(regex)_
    - :442 `toContainText` expected `'Signer label and timestamp are unsigned/unverified'` _(literal)_
    - :443 `toContainText` expected `'Signed by'` _(literal)_
    - :444 `toContainText` expected `'not bound to a trusted identity'` _(literal)_
    - :445 `toContainText` expected `'ML-DSA-65 signature is valid'` _(literal)_
    - :449 `toBe` expected _no expected value_ _(none)_
    - :457 `toBe` expected `'sealed-document-ml-dsa-65.json'` _(literal)_
    - :462 `toBe` expected `docText` _(expression)_
    - :463 `toBe` expected `renderedHash` _(expression)_
    - :464 `toBe` expected `createHash('sha256').update(doc.content, 'utf8').digest('hex')` _(expression)_
    - :465 `toBe` expected `table1['ML-DSA-65'].signature` _(expression)_
    - :466 `toBe` expected `table1['ML-DSA-65'].publicKey` _(expression)_
    - :467 `toBe` expected `'ml-dsa-65'` _(literal)_
    - :468 `toBe` expected `signer` _(expression)_
    - :469 `toBe` expected `'dilithium-seal-v1'` _(literal)_
    - :470 `expect` expected _no expected value_ _(none)_
    - :471 `toEqual` expected `[]` _(expression)_
- `Tamper & Verify isolates the signature: the hash can be faked, the signature cannot` — e2e/claims.spec.ts:474
    - :481 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :483 `toContainText` expected `'SEALED & VERIFIED', { timeout: 30_000 }` _(expression)_
    - :487 `toContainText` expected `'Lesson 2', { timeout: 30_000 }` _(expression)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :493 `expect` expected _no expected value_ _(none)_
    - :494 `expect` expected _no expected value_ _(none)_
    - :497 `toHaveClass` expected `/badge-fail/` _(regex)_
    - :498 `toHaveText` expected `/TAMPER DETECTED BY SIGNATURE/` _(regex)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :502 `expect` expected _no expected value_ _(none)_
    - :503 `expect` expected _no expected value_ _(none)_
    - :504 `expect` expected _no expected value_ _(none)_
    - :505 `toEqual` expected `[]` _(expression)_
- `the seal verifier reaches every failure state it can report` — e2e/claims.spec.ts:508
    - :513 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :515 `toContainText` expected `'SEALED & VERIFIED', { timeout: 30_000 }` _(expression)_
    - :534 `toContainText` expected `'Please paste a sealed document JSON'` _(literal)_
    - :535 `toHaveCount` expected `0` _(literal)_
    - :539 `toContainText` expected `'Invalid JSON format'` _(literal)_
    - :540 `toHaveCount` expected `0` _(literal)_
    - :544 `toHaveText` expected `/VERIFIED/, { timeout: 30_000 }` _(expression)_
    - :545 `toContainText` expected `'Content intact: yes | Signature valid: yes'` _(literal)_
    - :549 `expect` expected _no expected value_ _(none)_
    - :571 `expect` expected _no expected value_ _(none)_
    - :575 `toHaveText` expected `/FAILED/, { timeout: 30_000 }` _(expression)_
    - :576 `toContainText` expected `'content hash mismatch AND signature verification failed'` _(literal)_
    - :577 `toContainText` expected `'Content intact: no | Signature valid: no'` _(literal)_
    - :588 `toHaveText` expected `/FAILED/, { timeout: 30_000 }` _(expression)_
    - :589 `toContainText` expected `'Signature verification failed'` _(literal)_
    - :590 `toContainText` expected `'Content intact: yes | Signature valid: no'` _(literal)_
    - :596 `toHaveText` expected `/FAILED/, { timeout: 30_000 }` _(expression)_
    - :597 `toContainText` expected `'Content intact: yes | Signature valid: no'` _(literal)_
    - :601 `toContainText` expected `'Generated in', { timeout: 30_000 }` _(expression)_
    - :603 `toContainText` expected `'SEALED & VERIFIED', { timeout: 30_000 }` _(expression)_
    - :609 `toBe` expected `good.publicKey` _(expression)_
    - :611 `toHaveText` expected `/FAILED/, { timeout: 30_000 }` _(expression)_
    - :612 `toContainText` expected `'Content intact: yes | Signature valid: no'` _(literal)_
    - :617 `toHaveText` expected `/FAILED/, { timeout: 30_000 }` _(expression)_
    - :618 `toContainText` expected `'missing required fields'` _(literal)_
    - :623 `toHaveText` expected `/FAILED/, { timeout: 30_000 }` _(expression)_
    - :624 `toContainText` expected `'Verification aborted'` _(literal)_
    - :625 `toEqual` expected `[]` _(expression)_
- `every seal verdict agrees with the two signals printed beneath it` — e2e/claims.spec.ts:628
    - :633 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :635 `toContainText` expected `'SEALED & VERIFIED', { timeout: 30_000 }` _(expression)_
    - :663 `toHaveCount` expected `1, { timeout: 30_000 }` _(expression)_
    - :674 `toBe` expected _no expected value_ _(none)_
    - :679 `expect` expected _no expected value_ _(none)_
    - :681 `expect` expected _no expected value_ _(none)_
    - :683 `expect` expected _no expected value_ _(none)_
    - :685 `expect` expected _no expected value_ _(none)_
    - :688 `toEqual` expected `[]` _(expression)_
- `the FIPS 204 parameter table is internally consistent with its own parameters` — e2e/claims.spec.ts:691
    - :699 `toContainText` expected `'q = 2²³ − 2¹³ + 1'` _(literal)_
    - :703 `toBe` expected `expectedQ` _(expression)_
    - :704 `toBe` expected `256` _(literal)_
    - :705 `toBe` expected `13` _(literal)_
    - :711 `toBe` expected _no expected value_ _(none)_
    - :716 `toBe` expected _no expected value_ _(none)_
    - :720 `toBe` expected _no expected value_ _(none)_
    - :724 `toBe` expected `row.tau * row.eta` _(expression)_
    - :725 `toBe` expected _no expected value_ _(none)_
    - :729 `toBe` expected _no expected value_ _(none)_
    - :735 `toMatch` expected `/^[\d.]+ \(errata: [\d.]+\)$/` _(regex)_
    - :745 `expect` expected _no expected value_ _(none)_
    - :753 `toBe` expected `128` _(literal)_
    - :754 `toBe` expected `192` _(literal)_
    - :755 `toBe` expected `256` _(literal)_
- `${variant}: the exported seal is bound to the selected parameter set` — e2e/claims.spec.ts:759
    - :768 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :770 `toContainText` expected `'SEALED & VERIFIED', {` _(expression)_
    - :773 `toContainText` expected `'${variant} signature is valid'` _(expression)_
    - :779 `toBe` expected `'sealed-document-${slug}.json'` _(expression)_
    - :784 `toBe` expected `slug` _(expression)_
    - :786 `toBe` expected `table1[variant].signature` _(expression)_
    - :787 `toBe` expected `table1[variant].publicKey` _(expression)_
    - :788 `toBe` expected `createHash('sha256').update(doc.content, 'utf8').digest('hex')` _(expression)_
    - :793 `toHaveText` expected `/VERIFIED/, {` _(expression)_
    - :796 `toContainText` expected _no expected value_ _(none)_
    - :799 `toEqual` expected `[]` _(expression)_
- `the size bar charts encode the same numbers as the comparison table` — e2e/claims.spec.ts:805
    - :809 `toBeVisible` expected _no expected value_ _(none)_
    - :824 `toBeVisible` expected _no expected value_ _(none)_
    - :832 `toHaveLength` expected `table.length` _(expression)_
    - :835 `expect` expected _no expected value_ _(none)_
    - :839 `toBe` expected `true` _(expression)_
    - :842 `toBe` expected `num(scheme.cells[column])` _(expression)_
    - :843 `toBe` expected `num(scheme.cells[column])` _(expression)_
    - :846 `toBeCloseTo` expected `expected, 3` _(expression)_
    - :850 `toHaveLength` expected `1` _(literal)_
    - :851 `toBe` expected `max` _(expression)_
- `every derived benchmark figure follows from the measurements printed beside it` — e2e/claims.spec.ts:855
    - :866 `toBeVisible` expected `{ timeout: 240_000 }` _(expression)_
    - :867 `toBeEnabled` expected `{ timeout: 240_000 }` _(expression)_
    - :882 `toBe` expected `9` _(literal)_
    - :887 `toContainText` expected `'No comparison'` _(literal)_
    - :888 `toBe` expected `0` _(literal)_
    - :889 `toEqual` expected `[]` _(expression)_
    - :898 `expect` expected _no expected value_ _(none)_
    - :910 `toEqual` expected `[...VARIANTS]` _(expression)_
    - :924 `toBe` expected `Math.round(sizes[row.set][0] / 32)` _(expression)_
    - :925 `toBe` expected `Math.round(sizes[row.set][2] / 64)` _(expression)_
    - :935 `toMatch` expected `/^>\s*\d+×$/` _(regex)_
    - :937 `toMatch` expected _no expected value_ _(none)_
    - :941 `expect` expected _no expected value_ _(none)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :950 `toEqual` expected `[]` _(expression)_
- `the Compare tab never states an unmeasured speed ratio` — e2e/claims.spec.ts:953
    - :963 `toContainText` expected `'measured Ed25519-to-ML-DSA comparison'` _(literal)_
    - :964 `toContainText` expected `'typically 10–50× faster'` _(literal)_
    - :965 `toContainText` expected `/\d+\s*[–-]\s*\d+×\s*faster/` _(regex)_
    - :1005 `toBe` expected `true` _(expression)_
    - :1018 `toBeVisible` expected _no expected value_ _(none)_
- `Exact-signer note (ePrint 2026/3113)` — e2e/claims.spec.ts:1022
- `(a) source ID and official link` — e2e/claims.spec.ts:1023
    - :1025 `expect` expected _no expected value_ _(none)_
    - :1026 `expect` expected _no expected value_ _(none)_
    - :1027 `toHaveAttribute` expected `'href', GARG_URL` _(expression)_
- `(b) date and classification` — e2e/claims.spec.ts:1030
    - :1032 `expect` expected _no expected value_ _(none)_
    - :1033 `expect` expected _no expected value_ _(none)_
- `(c) says standardized ML-DSA is exact and the gaps concern other designs` — e2e/claims.spec.ts:1036
    - :1039 `expect` expected _no expected value_ _(none)_
    - :1042 `toHaveCount` expected `1` _(literal)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:1045
    - :1046 `toEqual` expected `[]` _(expression)_
- `(e) lab outputs are unchanged apart from the note` — e2e/claims.spec.ts:1049
    - :1058 `toHaveText` expected `['01', '02', '03', '04', '05']` _(expression)_
    - :1060 `toHaveCount` expected `1` _(literal)_
    - :1071 `expect` expected _no expected value_ _(none)_
    - :1074 `toBe` expected `baseline.homeSha256` _(expression)_
    - :1075 `toBe` expected `baseline.signingStepSha256` _(expression)_
    - :1076 `toBe` expected `baseline.textContentSha256` _(expression)_
- `(f) README carries the same citation and label` — e2e/claims.spec.ts:1079
    - :1082 `expect` expected _no expected value_ _(none)_
    - :1084 `expect` expected _no expected value_ _(none)_
    - :1085 `expect` expected _no expected value_ _(none)_
    - :1086 `expect` expected _no expected value_ _(none)_
    - :1087 `expect` expected _no expected value_ _(none)_
    - :1088 `toEqual` expected `[]` _(expression)_
    - :1089 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 42769 bytes):

```markdown
## What It Is

This project is a browser demo for **ML-DSA**, including the ML-DSA-44, ML-DSA-65, and ML-DSA-87 parameter sets from NIST FIPS 204. ML-DSA is the standard; **CRYSTALS-Dilithium** is the competition submission it was standardized from, and the two are not interchangeable — see *Provenance and terminology* below. It demonstrates digital signature creation and verification, plus document sealing and tamper checks using the same primitive. The algorithm solves the problem of authenticating messages and proving integrity in a way intended to remain secure against quantum adversaries. ML-DSA is an asymmetric, post-quantum digital signature scheme based on lattice assumptions (Module-LWE and Module-SIS).

The "How It Works" tab now opens with a plain-language "prove you know a secret without revealing it" scaffold, then lets you drive the concepts yourself: an **interactive Fiat-Shamir-with-aborts animation** where pressing *Sign* runs the real reject-and-retry loop — rejecting oversized responses `z = y + c·s₁` that would leak the secret and showing the reject count — and an **interactive Module-LWE panel** with an error slider that flips the problem between trivially solvable (`e = 0`) and quantum-hard. These visualizations compute real modular lattice arithmetic in the browser at an illustrative small scale; the spec-accurate, KAT-backed signing/verification path is unchanged (`@noble/post-quantum`, FIPS 204). The seal demo's tamper flow now separates the two lessons explicitly — the ML-DSA signature alone catches an edit even when the SHA-256 hash is recomputed to agree — so learners see that authenticity comes from the signature, not the hash.
```

Full README: https://github.com/systemslibrarian/crypto-lab-dilithium-seal/blob/HEAD/README.md

---

## Kyber Vault

- **slug**: `crypto-lab-kyber-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kyber-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-kyber-vault/
- **commit_sha**: `4ede918cc63918d1f1af0895b866f950129a632d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #4de6b2
- **MISSING FIELDS**: verification

**Name (H1)**: ML-KEM  — _read from demos/kyber-vault/src/main.ts_

**Subtitle**: ML-KEM · Final FIPS 203 standard  — _read from demos/kyber-vault/src/main.ts_

**Description**: Steps through KeyGen, Encaps, and Decaps on real ML-KEM, then chains the shared secret into an AES-256-GCM hybrid while visualizing the Learning-With-Errors lattice and the NTT behind fast polynomial math.  — _read from demos/kyber-vault/src/main.ts_

**Why it matters**: Quantum computers exist today. A fault-tolerant machine can still be too small or slow for Q-Day, when it could compromise an exchange like X25519 at real key sizes. ML-KEM is NIST's standardized lattice-based replacement, chosen to keep shared secrets safe against quantum attackers.  — _read from demos/kyber-vault/src/main.ts_

**Card copy**: Agree on a shared key the post-quantum way with ML-KEM (formerly CRYSTALS-Kyber): encapsulate, decapsulate, and compare it with classical ECDH.

**Chips**: ML-KEM · FIPS 203 · CRYSTALS-Kyber · Lattice · AES-256-GCM

**Implements**: AES `demos/kyber-vault/src/crypto/hybrid.ts:47`, AES-GCM `demos/kyber-vault/src/crypto/hybrid.ts:63`, HKDF `demos/kyber-vault/src/crypto/hybrid.ts:55`, Kyber `demos/kyber-vault/src/benchmark.ts:49`, LWE `demos/kyber-vault/src/crypto/lwe.ts:141`, ML-KEM `demos/kyber-vault/src/crypto/hybrid.ts:101`, NTT `demos/kyber-vault/src/crypto/ntt.ts:53`, SHA-256 `demos/kyber-vault/src/crypto/hybrid.ts:43`, X25519 `demos/kyber-vault/src/benchmark.ts:103`

**Attacks shown**: Key recovery `demos/kyber-vault/src/crypto/lwe.ts:71`

**References**: Classic McEliece, ECDH, Fujisaki-Okamoto transform, HMAC, HQC, PQXDH, RSA, Ring-LWE, Serpent

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-92068-5_4` — first seen README.md:125 (2×)
- `10.1007/978-3-031-86602-9_12` — first seen README.md:128 (2×)
- `10.1007/978-3-319-70500-2_12` — first seen README.md:127 (2×)
- `10.1109/eurosp.2018.00032` — first seen README.md:121 (2×)
- `10.17487/RFC5869` — first seen README.md:123 (2×)
- `10.46586/tches.v2022.i1.296-322` — first seen README.md:129 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:122 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:120 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:124 (2×)
- `10.62056/a3n5qj888` — first seen README.md:126 (2×)
- `ASIACRYPT 2021` — first seen README.md:125 (3×)
- `Crypto 2025` — first seen README.md:128 (3×)
- `doi.org/10.1007/978-3-030-92068-5_4` — first seen README.md:125 (3×)
- `doi.org/10.1007/978-3-031-86602-9_12` — first seen README.md:128 (3×)
- `doi.org/10.1007/978-3-319-70500-2_12` — first seen README.md:127 (3×)
- `doi.org/10.1109/eurosp.2018.00032` — first seen README.md:121 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:123 (2×)
- `doi.org/10.46586/tches.v2022.i1.296-322` — first seen README.md:129 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:122 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:120 (6×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:124 (2×)
- `doi.org/10.62056/a3n5qj888` — first seen README.md:126 (3×)
- `draft-irtf-cfrg-ml-kem-security-considerations-00` — first seen README.md:5 (2×)
- `ePrint 2026/2137` — first seen demos/kyber-vault/src/main.ts:812 (1×)
- `ePrint 2026/2766` — first seen README.md:64 (2×)
- `eprint.iacr.org/2026/2137` — first seen demos/kyber-vault/src/main.ts:812 (1×)
- `eprint.iacr.org/2026/2766` — first seen README.md:64 (2×)
- `FIPS 202` — first seen README.md:122 (2×)
- `FIPS 203` — first seen README.md:5 (49×)
- `NIST SP 800-38D` — first seen README.md:124 (2×)
- `RFC 10024` — first seen demos/kyber-vault/src/main.ts:820 (1×)
- `RFC 5869` — first seen README.md:123 (4×)
- `rfc10024` — first seen demos/kyber-vault/src/main.ts:820 (1×)
- `SP 800-56A` — first seen demos/kyber-vault/src/main.ts:931 (1×)
- `SP 800-56B` — first seen demos/kyber-vault/src/main.ts:931 (1×)

**Stated limitations (page)**:

- _(honesty, demos/kyber-vault/src/main.ts)_ Boundary: FIPS 203 uses a specialized incomplete transform for the negacyclic ring Z3329[X]/(X256+1), with 128 coefficient pairs and base-case polynomial multiplication. This primer's full transform plus scalar pointwise products is not Algorithms 9–11 of FIPS 203.
- _(honesty, demos/kyber-vault/src/main.ts)_ What the match proves: this cyclic transform agrees with schoolbook multiplication in X${NTT_PRIMER_SIZE}−1. It does not validate ML-KEM's incomplete negacyclic NTT or its base-case multiplication.
- _(honesty, demos/kyber-vault/src/main.ts)_ Names are not interchangeable: final FIPS 203 ML-KEM changed details from the pre-standard CRYSTALS-Kyber lineage. Do not assume their keys, ciphertexts, or protocol encodings are byte-compatible.
- _(production-warning, demos/kyber-vault/src/main.ts)_ Educational use only: use a reviewed, supported, side-channel-hardened implementation and an authenticated protocol design for production systems.
- _(production-warning, demos/kyber-vault/src/main.ts)_ Physical key-generation research: Jahandideh, ePrint 2026/2137 (September 22, 2026) reports single-trace CBD/NTT power leakage in optimized pqm4 ML-KEM on ARM Cortex-M4 and a reduced estimated lattice-attack cost for ML-KEM-768. This browser demo does not measure power; passing FIPS 203 vectors does not demonstrate side-channel resistance.
- _(production-warning, demos/kyber-vault/src/main.ts)_ Key-generation fault research: Kumar et al., Keyber, ePrint 2026/2766 (November 4, 2026) is a preprint reporting full ML-KEM-512 key recovery on an ARM Cortex-M4 after one physical overclock fault during key generation and subsequent decapsulation queries. The faulty public key carries an induced error. This is conditional on access to a faultable device and a decapsulation oracle, not a public-key-only break of ML-KEM or an attack reproduced by this browser demo. Protect key generation as well as decapsulation.
- _(honesty, demos/kyber-vault/src/main.ts)_ Interpret carefully: ML-KEM runs here as portable JavaScript while X25519 runs in the browser's native Web Crypto backend. Compare operations within this session; do not generalize this chart to optimized native libraries or other devices.

**Claims tested** (demos/kyber-vault/e2e/claims.spec.ts, 4 test(s)):

- `LWE results use centered representatives and the displayed toy parameters` — demos/kyber-vault/e2e/claims.spec.ts:3
    - :15 `toContainText` expected `'Recovered s = ${shownSecret}'` _(expression)_
    - :16 `toContainText` expected `'residues converted to centered representatives'` _(literal)_
    - :17 `toContainText` expected `'Exactly the true secret'` _(literal)_
    - :21 `toContainText` expected `'n=4, q=17'` _(literal)_
    - :22 `toContainText` expected `'83,521 candidates'` _(literal)_
    - :23 `toContainText` expected `'neither number is an ML-KEM security estimate'` _(literal)_
    - :24 `toContainText` expected `'q=3329'` _(literal)_
- `tampering reports authentication only after decryption actually runs` — demos/kyber-vault/e2e/claims.spec.ts:27
    - :30 `toBeEnabled` expected _no expected value_ _(none)_
    - :33 `toContainText` expected `'Authentication has not run yet'` _(literal)_
    - :34 `expect` expected _no expected value_ _(none)_
    - :37 `toHaveText` expected `'Authentication failed'` _(literal)_
    - :38 `expect` expected _no expected value_ _(none)_
- `a draft edit retires the packet and its verdict, including an in-flight decryption` — demos/kyber-vault/e2e/claims.spec.ts:41
    - :50 `toHaveText` expected `'Decrypted plaintext: First draft'` _(literal)_
    - :67 `toHaveAttribute` expected `'data-decrypt-ready', 'true'` _(expression)_
    - :70 `expect` expected _no expected value_ _(none)_
    - :71 `toBeDisabled` expected _no expected value_ _(none)_
    - :72 `toBeDisabled` expected _no expected value_ _(none)_
    - :73 `expect` expected _no expected value_ _(none)_
    - :74 `toContainText` expected `'Draft changed'` _(literal)_
    - :79 `toHaveText` expected `'Authenticated empty message (0 bytes).'` _(literal)_
- `identifies the fingerprint and the two meanings of hybrid at their controls` — demos/kyber-vault/e2e/claims.spec.ts:82
    - :84 `toBeVisible` expected _no expected value_ _(none)_
    - :87 `toContainText` expected `/[0-9a-f]{16}/` _(regex)_
    - :88 `toContainText` expected `'for display only'` _(literal)_
    - :90 `toContainText` expected `'each contribute a shared secret'` _(literal)_
    - :91 `toContainText` expected `'Shared randomness failures'` _(literal)_

**Mutation records** (3 file(s)):

- `demos/kyber-vault/mutation-evidence-challenge.json` (17386 bytes)
- `demos/kyber-vault/scripts/challenge-mutations.mjs` (13304 bytes)
- `demos/kyber-vault/scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 13396 bytes):

```markdown
## Using ML-KEM in a protocol

[CFRG ML-KEM Security Considerations, draft-00](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-ml-kem-security-considerations-00), 16 November 2026, §§1–4, is work in progress, not a final standard. FIPS 203 remains the algorithm standard.

- Encapsulation needs the recipient’s public key first. A KEM cannot simply replace every DH operation, including Signal’s DH ratchet, implicit DH authentication or static-static DH.
- Protect the key-generation seed like the private key: it reconstructs the keypair. Delete secret intermediate values when no longer needed; public matrix data is different. This browser demo retains working keys and cannot guarantee secure memory erasure.
- The decapsulator recovers the encapsulator’s random input m. With a weak generator, that output may expose its state or other outputs; m is not disclosed to every eavesdropper. The demo uses crypto.getRandomValues.

See **Parameter sets → Using ML-KEM in a protocol** in the demo. This is production guidance, not an attack or a secure-erasure guarantee implemented by the page.
```

Full README: https://github.com/systemslibrarian/crypto-lab-kyber-vault/blob/HEAD/README.md

---

## Downgrade Wire

- **slug**: `crypto-lab-downgrade-wire`
- **repo**: https://github.com/systemslibrarian/crypto-lab-downgrade-wire
- **live**: https://systemslibrarian.github.io/crypto-lab-downgrade-wire/
- **commit_sha**: `1a102287d3f097c4aaecfabd82396e929b37538c` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #9f1239
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Downgrade Wire  — _read from index.html_

**Subtitle**: Negotiation stripping & transcript binding · RFC 9846  — _read from index.html_

**Description**: X25519MLKEM768 supplies a combined shared secret to the TLS 1.3 key schedule. Each peer checks the handshake transcript with Finished. The lab lets you disable that check for comparison.  — _read from index.html_

**Why it matters**: A valid Finished message can authenticate a negotiation that selected classical-only X25519. An endpoint that requires a hybrid group must also enforce that policy before accepting the connection.  — _read from index.html_

**Card copy**: Remove the post-quantum option from a TLS 1.3 hello and watch two post-quantum-capable sides fall back to classical X25519. Then turn on the Finished check and watch the handshake catch the same trick.

**Chips**: TLS 1.3 · Transcript Binding · X25519MLKEM768 · Downgrade

**Implements**: HKDF `src/negotiation/transcript.ts:18`, HMAC `src/negotiation/transcript.ts:19`, ML-KEM `src/kex/mlkem768.ts:21`, SHA-256 `src/negotiation/transcript.ts:60`, TLS 1.3 `src/negotiation/handshake.ts:62`, X25519 `src/kex/x25519.ts:27`

**Attacks shown**: Discrete log `src/negotiation/handshake.ts:142`, Downgrade attack `src/ui/panels.ts:449`, Man-in-the-middle `src/ui/panels.ts:520`

**Comment-only (named in code comments, not executed)**: ECDH `src/negotiation/groups.ts:6`, P-256 `src/negotiation/groups.ts:7`

**References**: ECDH, Ed25519, P-256, RSA

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-030-01704-0_27` — first seen README.md:268 (2×)
- `10.1109/eurosp.2016.18` — first seen README.md:263 (2×)
- `10.1109/sp.2015.39` — first seen README.md:266 (2×)
- `10.1109/sp.2016.37` — first seen README.md:264 (2×)
- `10.1145/2810103.2813707` — first seen README.md:267 (2×)
- `10.1145/3394497` — first seen README.md:269 (2×)
- `10.17487/rfc5246` — first seen README.md:265 (2×)
- `10.17487/RFC9846` — first seen README.md:262 (2×)
- `doi.org/10.1007/978-3-030-01704-0_27` — first seen README.md:268 (2×)
- `doi.org/10.1109/eurosp.2016.18` — first seen README.md:263 (2×)
- `doi.org/10.1109/sp.2015.39` — first seen README.md:266 (2×)
- `doi.org/10.1109/sp.2016.37` — first seen README.md:264 (2×)
- `doi.org/10.1145/2810103.2813707` — first seen README.md:267 (2×)
- `doi.org/10.1145/3394497` — first seen README.md:269 (2×)
- `doi.org/10.17487/rfc5246` — first seen README.md:265 (2×)
- `doi.org/10.17487/RFC9846` — first seen README.md:262 (3×)
- `FIPS 180-4` — first seen README.md:29 (2×)
- `FIPS 203` — first seen README.md:20 (4×)
- `RFC 10024` — first seen README.md:162 (3×)
- `RFC 4231` — first seen README.md:28 (2×)
- `RFC 5246` — first seen README.md:68 (7×)
- `RFC 5869` — first seen README.md:28 (6×)
- `RFC 7748` — first seen README.md:213 (5×)
- `RFC 8448` — first seen README.md:27 (6×)
- `RFC 9846` — first seen README.md:3 (30×)
- `RFC 9954` — first seen src/negotiation/handshake.ts:88 (1×)
- `rfc10024` — first seen README.md:162 (1×)

**README — What Can Go Wrong**:

```text
- **Silent downgrade (the alarm).** Without transcript binding, a stripped offer
  completes on the weaker suite and nobody is notified. This weakens the **key
  exchange** only: recorded traffic becomes exposed to future quantum decryption
  ("harvest now, decrypt later"). It does **not** compromise authentication or
  signing keys, and no attacker can read the traffic today.
- **Downgrade by denial of service.** Binding makes the strip fail closed, but if
  the client's reaction to failure is "retry with a smaller offer," an attacker who
  can break the connection twice still walks it back to classical-only.
- **Availability cost of "required."** "PQC required" prevents the silent downgrade
  but converts it into a hard failure — its own attack surface.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (14519 bytes)
- `scripts/challenge-mutations.mjs` (10230 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20952 bytes):

```markdown
**Negotiation stripping & transcript binding · RFC 9846**

An interactive, in-browser demo of a TLS 1.3 downgrade: two endpoints that both
support the post-quantum group `X25519MLKEM768` end up agreeing on bare `x25519`,
because an on-path attacker deleted one line from a list. Then it shows the fix —
and why the fix works — by turning the TLS 1.3 Finished MAC on and watching the
same strip fail.
```

Full README: https://github.com/systemslibrarian/crypto-lab-downgrade-wire/blob/HEAD/README.md

---

## McEliece Gate

- **slug**: `crypto-lab-mceliece-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-mceliece-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-mceliece-gate/
- **commit_sha**: `9a0864d8baa95a20432012f40995f4065bb8c70f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #00796b
- **MISSING FIELDS**: verification

**Name (H1)**: Classic McEliece  — _read from src/ui.ts_

**Subtitle**: Code-based KEM · Binary Goppa codes  — _read from src/ui.ts_

**Description**: Follow a classroom encapsulation and Patterson decoding over a small binary Goppa code, then compare the submitted Classic McEliece key sizes.  — _read from src/ui.ts_

**Why it matters**: Classic McEliece has no practical break at production parameters, but a 2026 preprint estimates a structural key-recovery attack below earlier generic-decoding estimates. Its huge public key is not the only tradeoff; see the research-status note below.  — _read from src/ui.ts_

**Card copy**: Run a toy McEliece code and decoder, then picture Classic McEliece's 261,120-byte public key with simulated bytes. Proposed for encryption in 1978; its later KEM was not selected when NIST chose HQC in 2025.

**Chips**: Toy Goppa Code · Simulated Key Sizes · Post-Quantum

**Implements**: AES `src/mceliece.ts:173`, AES-GCM `src/mceliece.ts:182`, SHA-256 `src/mceliece.ts:81`

**Attacks shown**: Brute force `src/toy/goppa-code.ts:347`

**References**: BIKE, Classic McEliece, Grover's algorithm, HQC, Information-set decoding, Isogeny walk, Kyber, LWE, ML-KEM, NTRU, RSA, Reed-Muller, Reed-Solomon

**Standards body**: NIST

**Implementation**: toy GF(16) Goppa/Patterson model, simulated published-size key bytes, WebCrypto AES-GCM

**Spec citations, exactly as written**:

- `10.1007/3-540-45961-8_25` — first seen README.md:181 (1×)
- `10.1007/978-3-032-35398-6_7` — first seen README.md:183 (1×)
- `10.1007/978-3-540-88403-3_3` — first seen README.md:182 (1×)
- `10.1109/tit.1978.1055873` — first seen README.md:180 (1×)
- `10.46586/tches.v2026.i4.838-862` — first seen README.md:184 (1×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:186 (1×)
- `10.6028/NIST.FIPS.202` — first seen README.md:185 (1×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:187 (1×)
- `Crypto 2008` — first seen README.md:182 (1×)
- `CRYPTO 2016` — first seen src/ui.ts:660 (1×)
- `CRYPTO 2026` — first seen README.md:15 (3×)
- `doi.org/10.1007/3-540-45961-8_25` — first seen README.md:181 (1×)
- `doi.org/10.1007/978-3-032-35398-6_7` — first seen README.md:15 (3×)
- `doi.org/10.1007/978-3-540-88403-3_3` — first seen README.md:182 (1×)
- `doi.org/10.1109/TIT.1962.1057777` — first seen src/student-challenge.ts:50 (1×)
- `doi.org/10.1109/tit.1978.1055873` — first seen README.md:180 (1×)
- `doi.org/10.1515/dma.1992.2.4.439` — first seen README.md:133 (2×)
- `doi.org/10.46586/tches.v2024.i2.403-425` — first seen README.md:40 (3×)
- `doi.org/10.46586/tches.v2026.i4.838-862` — first seen README.md:184 (1×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:186 (1×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:185 (1×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:187 (1×)
- `ePrint 2026/1630` — first seen README.md:13 (1×)
- `ePrint 2026/1984` — first seen README.md:13 (4×)
- `ePrint 2026/2993` — first seen README.md:11 (2×)
- `eprint.iacr.org/2026/1630` — first seen README.md:13 (1×)
- `eprint.iacr.org/2026/1984` — first seen README.md:13 (3×)
- `EUROCRYPT ’88` — first seen README.md:181 (1×)
- `EUROCRYPT 2017` — first seen src/ui.ts:660 (1×)
- `FIPS 197` — first seen README.md:186 (1×)
- `FIPS 202` — first seen README.md:185 (1×)
- `FIPS 203` — first seen README.md:27 (5×)
- `ISO/IEC 18033-2` — first seen README.md:7 (3×)
- `NIST IR 8545` — first seen README.md:7 (4×)
- `NIST SP 800-38D` — first seen README.md:187 (1×)
- `RFC 9794` — first seen README.md:26 (2×)
- `rfc9794` — first seen README.md:26 (2×)

**README — What Can Go Wrong**:

```text
- **Key reuse across encapsulations:** the KEM permits reuse of a public key, but many sessions under one key can lower the generic multi-instance decoding work factor (see [Syndrome Drain](https://systemslibrarian.github.io/crypto-lab-syndrome-drain/)). Each encapsulation must sample fresh randomness; reusing an error vector can undermine the KEM's security. Rotation limits the multi-instance effect but does not address structural key recovery.
- **Public key substitution (no binding to identity):** Classic McEliece KEMs do not authenticate the public key — an attacker who can substitute their own key performs a classic MitM. Key infrastructure (certificates, pre-shared fingerprints) must bind the public key to an identity.
- **Parameter set downgrade:** mceliece348864 was submitted at NIST Level 1 using the then-known attack estimates. Protocol negotiation that allows fallback to smaller (non-submitted) parameters further undermines security; the 2026 structural estimates also require separate consideration for the submitted sets.
- **Teaching model:** the interactive code runs a binary Goppa code with Patterson decoding at GF(2⁴) parameters (n=16, k=8, t=2). It exposes variable-time steps, has its own toy key derivation, and omits implicit rejection. Panel 2 labels the specified public-key size and shows a simulated excerpt. See [LIMITATIONS.md](LIMITATIONS.md).
- **Memory exposure of the private key:** 261,120 bytes (255 KiB or 261.12 kB) is the size of the mceliece348864 *public* key; its private key is 6,492 bytes ([Classic McEliece guide for implementors, 23 October 2022, Table 1](https://classic.mceliece.org/mceliece-impl-20221023.pdf)). The private key is small but long-lived; insecure memory handling (logging, serialization to localStorage, XHR transmission) exposes the trapdoor on any system that touches it.
```

**Claims tested** (e2e/claims.spec.ts, 12 test(s)):

- `the ordinary toy digest matches its exact input bytes and preview` — e2e/claims.spec.ts:5
    - :9 `toContainText` expected `'30,720 possible message-and-error pairs'` _(literal)_
    - :10 `toContainText` expected `'first 8 of 32 digest bytes'` _(literal)_
    - :11 `toBeDisabled` expected _no expected value_ _(none)_
    - :15 `toHaveCount` expected `16` _(literal)_
    - :22 `toContainText` expected `prefix` _(expression)_
    - :26 `toContainText` expected `'K_A == K_B'` _(literal)_
    - :27 `toContainText` expected `prefix` _(expression)_
    - :29 `toContainText` expected `'Zero values mark the flipped positions'` _(literal)_
    - :32 `toEqual` expected `[]` _(expression)_
    - :34 `toContainText` expected `'K_A == K_B'` _(literal)_
    - :35 `toBeDisabled` expected _no expected value_ _(none)_
- `key-size prose is derived from named fixed examples` — e2e/claims.spec.ts:38
    - :41 `toContainText` expected `'Submitted Level 1 set, excluded from the June 2026 ISO amendment'` _(literal)_
    - :43 `toContainText` expected `'Among the parameter sets in this table'` _(literal)_
    - :44 `toContainText` expected `'This submitted Level 1 set was excluded from the June 2026 ISO amendment'` _(literal)_
    - :46 `toBeVisible` expected _no expected value_ _(none)_
    - :47 `toBeVisible` expected _no expected value_ _(none)_
    - :49 `toContainText` expected `'~221'` _(literal)_
    - :50 `toContainText` expected `'~888'` _(literal)_
    - :51 `toContainText` expected `'2.6 times'` _(literal)_
    - :52 `toContainText` expected `'fixed 100 kB profile-photo example'` _(literal)_
    - :53 `toBeVisible` expected _no expected value_ _(none)_
    - :55 `expect` expected _no expected value_ _(none)_
    - :58 `expect` expected _no expected value_ _(none)_
    - :61 `expect` expected _no expected value_ _(none)_
    - :65 `expect` expected _no expected value_ _(none)_
    - :66 `toContainText` expected `'8,192 simulated bytes (8 KiB) out of 261,120 (255 KiB)'` _(literal)_
    - :68 `toHaveValue` expected `'Generating…'` _(literal)_
    - :70 `toBe` expected `true` _(expression)_
    - :71 `toHaveLength` expected `8192` _(literal)_
    - :72 `expect` expected _no expected value_ _(none)_
    - :75 `toEqual` expected `[]` _(expression)_
    - :77 `toContainText` expected `'average webpage'` _(literal)_
- `the intro does not claim impossibility that step 3 refutes on the same page` — e2e/claims.spec.ts:88
    - :91 `toContainText` expected `'An attacker cannot'` _(literal)_
    - :94 `toHaveCount` expected `0` _(literal)_
    - :96 `toContainText` expected `'K_A == K_B'` _(literal)_
    - :100 `toContainText` expected `'Brute force found'` _(literal)_
    - :103 `toContainText` expected _no expected value_ _(none)_
    - :112 `toContainText` expected `'This counts possible inputs.'` _(literal)_
    - :113 `toContainText` expected _no expected value_ _(none)_
- `key-size bars announce true proportions, not the minimum bar width` — e2e/claims.spec.ts:124
    - :128 `expect` expected _no expected value_ _(none)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :135 `toBe` expected `sub.length` _(expression)_
    - :136 `toMatch` expected `/^2% /` _(regex)_
- `tamper control guarantees an over-radius state after learner edits` — e2e/claims.spec.ts:139
    - :142 `toHaveCount` expected `0` _(literal)_
    - :146 `toHaveText` expected `'0'` _(literal)_
    - :149 `toHaveText` expected `'3'` _(literal)_
    - :150 `toBeVisible` expected _no expected value_ _(none)_
    - :151 `toContainText` expected `'weight 3 exceeds the correction radius t = 2'` _(literal)_
- `current BSI guidance qualifies prospective McEliece deployments` — e2e/claims.spec.ts:154
    - :157 `toContainText` expected `'October 1, 2026'` _(literal)_
    - :158 `toContainText` expected `'new developments'` _(literal)_
    - :159 `toContainText` expected `'no current practical attack'` _(literal)_
    - :160 `toContainText` expected `'not an ISO withdrawal'` _(literal)_
    - :161 `toContainText` expected `'McEliece: viable'` _(literal)_
    - :162 `toContainText` expected `'avoid for new applications (BSI)'` _(literal)_
- `editing the message retires its ciphertext and any pending decryption` — e2e/claims.spec.ts:165
    - :176 `toContainText` expected `'First classroom record'` _(literal)_
    - :178 `expect` expected _no expected value_ _(none)_
    - :179 `toBeDisabled` expected _no expected value_ _(none)_
    - :182 `toContainText` expected `'Second classroom record'` _(literal)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `toBeDisabled` expected _no expected value_ _(none)_
    - :207 `toContainText` expected `'Message edited'` _(literal)_
- `the message round trip compares exact Unicode text before reporting success` — e2e/claims.spec.ts:210
    - :221 `toContainText` expected `'round-trip complete'` _(literal)_
    - :222 `toBe` expected `text` _(expression)_
    - :231 `toHaveText` expected `'Text comparison failed.'` _(literal)_
    - :232 `toBe` expected `'x\uFFFDy'` _(literal)_
- `recovering the original codeword can still give a different secret` — e2e/claims.spec.ts:235
    - :239 `toHaveCount` expected `2` _(literal)_
    - :241 `toHaveText` expected `'0'` _(literal)_
    - :244 `toContainText` expected `'Zero syndrome: the received vector is already a codeword.'` _(literal)_
    - :245 `toContainText` expected `'The decoder skips inversion, square root and the Euclidean split.'` _(literal)_
    - :246 `toContainText` expected `'The decoder uses the constant locator σ(z) = 1 and flips no bits.'` _(literal)_
    - :247 `toHaveCount` expected `1` _(literal)_
    - :248 `toContainText` expected `'Original codeword recovered, but the error pattern changed'` _(literal)_
    - :249 `toContainText` expected `'Recovered message'` _(literal)_
    - :250 `toContainText` expected `'different codeword'` _(literal)_
    - :251 `toBeDisabled` expected _no expected value_ _(none)_
    - :254 `toEqual` expected `[]` _(expression)_
- `a different valid toy codeword is labelled as a candidate` — e2e/claims.spec.ts:257
    - :271 `toBeVisible` expected _no expected value_ _(none)_
    - :273 `toHaveText` expected `'0'` _(literal)_
    - :276 `toContainText` expected `'Zero syndrome: the received vector is already a codeword.'` _(literal)_
    - :277 `toContainText` expected `'Code membership alone cannot identify Alice’s original codeword.'` _(literal)_
    - :278 `toContainText` expected `'Decoded to a different codeword'` _(literal)_
    - :279 `toContainText` expected `'Message decoded from the different codeword'` _(literal)_
    - :280 `toContainText` expected `'Recovered message'` _(literal)_
    - :281 `toBeDisabled` expected _no expected value_ _(none)_
- `history dates name the construction or the submission used as their reference` — e2e/claims.spec.ts:284
    - :287 `toBeVisible` expected _no expected value_ _(none)_
    - :288 `toContainText` expected `'1978 McEliece PKE proposal'` _(literal)_
    - :289 `toContainText` expected `'2017 NIST submission'` _(literal)_
    - :290 `toContainText` expected `'current cryptanalytic evidence for the specific parameter set'` _(literal)_
    - :291 `toContainText` expected `'1978 McEliece construction was public-key encryption'` _(literal)_
    - :293 `toContainText` expected `'ISO/IEC 18033-2:2006/Amd 2:2026'` _(literal)_
    - :294 `toContainText` expected `'460896, 6688128, 6960119 and 8192128'` _(literal)_
    - :295 `toContainText` expected `'348864 set used for the size comparisons is outside its scope'` _(literal)_
    - :296 `expect` expected _no expected value_ _(none)_
    - :299 `toContainText` expected `'August 2026'` _(literal)_
    - :300 `toContainText` expected `'experiments use smaller parameters'` _(literal)_
    - :301 `toContainText` expected `'estimates the cost of distinguishing and does not recover private keys'` _(literal)_
    - :303 `toHaveAttribute` expected `'href', 'https://doi.org/10.1007/978-3-032-35398-6_7'` _(expression)_
    - :306 `toEqual` expected `[]` _(expression)_
- `the page has its own icon, so the browser does not ask for a missing one` — e2e/claims.spec.ts:309
    - :312 `toHaveCount` expected `1` _(literal)_
    - :320 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (17533 bytes)
- `scripts/challenge-mutations.mjs` (10893 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27295 bytes):

```markdown
`Classic McEliece` · `Binary Goppa` · `AES-256-GCM` · `Code-Based`
```

Full README: https://github.com/systemslibrarian/crypto-lab-mceliece-gate/blob/HEAD/README.md

---

## Frodo Vault

- **slug**: `crypto-lab-frodo-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-frodo-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-frodo-vault/
- **commit_sha**: `0fd67bd50db7c1239d83a602594382b4e8ed0890` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #4de6b2
- **MISSING FIELDS**: verification

**Name (H1)**: Frodo Vault  — _read from src/main.ts_

**Subtitle**: FrodoKEM · Plain (unstructured) LWE KEM  — _read from src/main.ts_

**Description**: Run real liboqs FrodoKEM in your browser and measure — in bytes and milliseconds — the exact cost of building a KEM on plain LWE with no ring or module structure.  — _read from src/main.ts_

**Why it matters**: Ring and module lattices give fast, compact keys but rest on extra algebraic structure an attacker might exploit. FrodoKEM drops that structure for a more conservative security bet — the price is far larger keys and slower operations.  — _read from src/main.ts_

**Card copy**: A cautious post-quantum key exchange built on plain learning-with-errors, without the extra structure ML-KEM uses. Learn LWE from first principles, compare it with ML-KEM, and see MAMBA-Frost replace sampled noise with public quantization.

**Chips**: FrodoKEM · LWE · Lattice · Post-Quantum

**Implements**: FrodoKEM `src/frodo-kem.ts:54`, LWE `src/math.ts:173`, ML-KEM `src/frodo-kem.ts:63`, SHA-256 `src/main.ts:244`

**Attacks shown**: Chosen-ciphertext attack `src/main.ts:164`

**References**: AES, BIKE, Classic McEliece, Dilithium, ECDH, Falcon, Fujisaki-Okamoto transform, Gaussian mechanism, HQC, Kyber, ML-DSA, NTT, Ring-LWE, SHAKE, SLH-DSA

**Standards body**: ISO, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-17259-6_19` — first seen README.md:133 (2×)
- `10.1007/978-3-030-56880-1_13` — first seen README.md:134 (2×)
- `10.1007/978-3-030-68890-5_10` — first seen README.md:132 (2×)
- `10.1007/978-3-031-87541-0_7` — first seen README.md:135 (3×)
- `10.1007/978-3-642-13190-5_1` — first seen src/main.ts:1249 (1×)
- `10.1145/1060590.1060603` — first seen src/main.ts:1244 (1×)
- `10.1145/2976749.2978425` — first seen README.md:130 (3×)
- `10.6028/NIST.FIPS.203` — first seen src/main.ts:1246 (1×)
- `10.62056/ayivom2hd` — first seen README.md:131 (2×)
- `CRYPTO 2020` — first seen README.md:134 (2×)
- `doi.org/10.1007/978-3-030-17259-6_19` — first seen README.md:133 (2×)
- `doi.org/10.1007/978-3-030-56880-1_13` — first seen README.md:134 (2×)
- `doi.org/10.1007/978-3-030-68890-5_10` — first seen README.md:132 (2×)
- `doi.org/10.1007/978-3-031-87541-0_7` — first seen README.md:135 (4×)
- `doi.org/10.1007/978-3-642-13190-5_1` — first seen src/main.ts:1249 (1×)
- `doi.org/10.1145/1060590.1060603` — first seen src/main.ts:1244 (1×)
- `doi.org/10.1145/2976749.2978425` — first seen README.md:130 (3×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen src/main.ts:1246 (1×)
- `doi.org/10.62056/ayivom2hd` — first seen README.md:131 (2×)
- `ePrint 2024/1306` — first seen src/main.ts:1126 (5×)
- `ePrint 2026/2136` — first seen README.md:10 (6×)
- `ePrint 2026/2232` — first seen src/frost/ui.ts:142 (1×)
- `ePrint 2026/2613` — first seen src/frost/ui.ts:136 (1×)
- `eprint.iacr.org/2024/1306` — first seen src/main.ts:1252 (1×)
- `eprint.iacr.org/2026/2136` — first seen README.md:127 (5×)
- `eprint.iacr.org/2026/2232` — first seen README.md:138 (4×)
- `eprint.iacr.org/2026/2613` — first seen README.md:140 (5×)
- `eprint.iacr.org/2026/3132` — first seen README.md:139 (4×)
- `EUROCRYPT 2010` — first seen src/main.ts:1249 (1×)
- `FIPS 202` — first seen README.md:98 (6×)
- `FIPS 203` — first seen README.md:5 (8×)
- `FIPS 204` — first seen src/main.ts:1167 (2×)
- `FIPS 205` — first seen src/main.ts:1167 (1×)
- `fips202` — first seen scripts/frost-mutations.mjs:87 (2×)
- `ISO/IEC 18033-2` — first seen README.md:5 (9×)
- `NIST IR 8545` — first seen src/main.ts:1053 (2×)

**Stated limitations (page)**:

- _(disclaimer, src/main.ts)_ Educational demo running real FrodoKEM. Exhibits 2\u20134 perform genuine FrodoKEM (and ML-KEM-768) operations via liboqs compiled to WebAssembly. It is a learning tool, not a key-management system: keys are ephemeral, in-memory, with at most 255 interactive ciphertexts per public key \u2014 don't use it to secure real data. Sources & references \u2192
- _(caveat, src/main.ts)_ ⚠ A published paper, not yet a standard. Published spec Scloud+ does have a published cryptographic specification: Wang et al., "Scloud+: a Lightweight LWE-based KEM without Ring/Module Structure", IACR ePrint 2024/1306, published at SSR 2024[9]. It gives three parameter sets, key and ciphertext sizes, core-SVP security estimates and a decryption-failure analysis; the sibling demo scloud-vault is built on it. Unknown What is not public is the standard: no Chinese national standard has been issued, and which design or parameters it will name is still open.

**README — What Can Go Wrong**:

```text
- **CCA security depends on the FO transform** — raw LWE encryption is only CPA-secure; FrodoKEM's implicit rejection (returning a pseudorandom shared secret on a bad ciphertext) is what blocks chosen-ciphertext, decryption-failure, and plaintext-checking oracle attacks. Skip it and those oracles reopen.
- **Decryption failures are inherent** — LWE KEMs have a small nonzero chance both sides derive different secrets; parameters are tuned to make this negligible, and the FO transform must handle it correctly.
- **Non-constant-time decapsulation** — secret-dependent timing in error sampling or decoding leaks the key, the same class of bug as the timing/cache demos in this suite.
- **Weak Gaussian sampling or RNG** — the error distribution must be sampled correctly from strong randomness; biased noise weakens the underlying LWE hardness.
- **Shrinking keys for bandwidth** — FrodoKEM's large keys tempt parameter shortcuts; dropping below spec trades away the conservative margin that is the entire reason to choose Frodo over ML-KEM.
```

**Claims tested** (e2e/claims.spec.ts, 28 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `toBeEnabled` expected `{ timeout }` _(expression)_
- `exhibit 1: every generated sample really satisfies b = <a,s> + e mod 97` — e2e/claims.spec.ts:97
    - :102 `toContainText` expected `'Generated 5 noisy samples'` _(literal)_
    - :105 `toHaveLength` expected `5` _(literal)_
    - :107 `toHaveLength` expected `3` _(literal)_
    - :108 `expect` expected _no expected value_ _(none)_
    - :109 `expect` expected _no expected value_ _(none)_
    - :111 `toBe` expected `b` _(expression)_
    - :113 `expect` expected _no expected value_ _(none)_
- `exhibit 1: noiseless elimination recovers exactly the secret the learner entered` — e2e/claims.spec.ts:117
    - :122 `expect` expected _no expected value_ _(none)_
    - :124 `toEqual` expected `secret` _(expression)_
- `exhibit 1: the noisy verdict matches the residuals it prints` — e2e/claims.spec.ts:127
    - :136 `expect` expected _no expected value_ _(none)_
    - :139 `toHaveLength` expected `3` _(literal)_
    - :140 `toHaveLength` expected `rows.length` _(expression)_
    - :143 `toBe` expected `residuals[i]` _(expression)_
    - :147 `toEqual` expected `[0, 0, 0]` _(expression)_
    - :148 `toBe` expected `true` _(expression)_
- `exhibit 1: the noise slider bounds the errors and labels its own regime` — e2e/claims.spec.ts:151
    - :162 `toContainText` expected `label` _(expression)_
    - :163 `toContainText` expected `'Error magnitude: ${mag}'` _(expression)_
    - :165 `toHaveLength` expected `5` _(literal)_
    - :166 `expect` expected _no expected value_ _(none)_
    - :167 `toBe` expected `0` _(literal)_
- `exhibit 1: guards fire once the samples are cleared` — e2e/claims.spec.ts:171
    - :174 `toContainText` expected `'Secret randomized to'` _(literal)_
    - :179 `toHaveText` expected `'Generate noisy samples first.'` _(literal)_
    - :181 `toHaveText` expected `'Generate samples first.'` _(literal)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :190 `toEqual` expected `s` _(expression)_
- `exhibit 1: the animated A·s + e = b really computes b` — e2e/claims.spec.ts:193
    - :200 `toContainText` expected `'Complete! All b values computed.', {` _(expression)_
    - :211 `toHaveLength` expected `9` _(literal)_
    - :212 `toEqual` expected `[4, 9, 61]` _(expression)_
    - :213 `toHaveLength` expected `3` _(literal)_
    - :216 `toBe` expected `frame.b[r]` _(expression)_
- `exhibit 2: the size calculator is arithmetically true for all three sets` — e2e/claims.spec.ts:224
    - :234 `toHaveLength` expected `3` _(literal)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :240 `toBe` expected `set.n` _(expression)_
    - :241 `toBe` expected `set.d` _(expression)_
    - :242 `toBe` expected `num(pk![3])` _(expression)_
    - :243 `toBe` expected `set.pk` _(expression)_
    - :244 `toBe` expected `'✓'` _(literal)_
    - :248 `expect` expected _no expected value_ _(none)_
    - :249 `toBe` expected `num(sk![5])` _(expression)_
    - :250 `toBe` expected `set.pk` _(expression)_
    - :251 `toBe` expected `set.sk` _(expression)_
    - :252 `toBe` expected `'✓'` _(literal)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `toBe` expected `num(ct![3])` _(expression)_
    - :258 `toBe` expected `(8 * set.n * set.d) / 8` _(expression)_
    - :259 `toBe` expected `(8 * 8 * set.d) / 8` _(expression)_
    - :260 `toBe` expected `set.ct` _(expression)_
    - :261 `toBe` expected `'✓'` _(literal)_
    - :265 `toContainText` expected `'${set.pk.toLocaleString('en-US')} bytes'` _(expression)_
    - :266 `toContainText` expected `'${set.sk.toLocaleString('en-US')} bytes'` _(expression)_
- `exhibit 2: real liboqs keygen returns the sizes the page advertises` — e2e/claims.spec.ts:270
    - :285 `expect` expected _no expected value_ _(none)_
    - :286 `toHaveLength` expected `128` _(literal)_
    - :287 `toBe` expected `set.pk` _(expression)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :298 `toBe` expected `set.pk` _(expression)_
    - :299 `toBeCloseTo` expected `set.pk / MLKEM768_PK, 1` _(expression)_
    - :302 `expect` expected _no expected value_ _(none)_
    - :303 `expect` expected _no expected value_ _(none)_
    - :305 `toBeCloseTo` expected `set.pk / MLKEM768_PK, 1` _(expression)_
- `exhibit 3: the KEM round-trip derives one identical secret on both sides` — e2e/claims.spec.ts:313
    - :320 `toContainText` expected _no expected value_ _(none)_
    - :325 `toContainText` expected _no expected value_ _(none)_
    - :330 `toHaveText` expected _no expected value_ _(none)_
    - :338 `expect` expected _no expected value_ _(none)_
    - :339 `toBe` expected `set.ct` _(expression)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :344 `expect` expected _no expected value_ _(none)_
    - :345 `toBe` expected `set.ss` _(expression)_
    - :346 `toBe` expected `set.ss` _(expression)_
    - :347 `toHaveLength` expected `set.ss * 2` _(expression)_
    - :349 `toBe` expected `bob![2]` _(expression)_
    - :350 `toMatch` expected `/^0+$/` _(regex)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :355 `expect` expected _no expected value_ _(none)_
    - :358 `toHaveText` expected `'✓ Secrets match'` _(literal)_
    - :359 `toHaveCount` expected `0` _(literal)_
    - :361 `toContainText` expected `'derives SSA ✓'` _(literal)_
    - :362 `toHaveCount` expected `0` _(literal)_
    - :366 `toContainText` expected _no expected value_ _(none)_
- `exhibit 3: a tampered ciphertext reaches implicit rejection and says why` — e2e/claims.spec.ts:371
    - :386 `toBe` expected `true` _(expression)_
    - :387 `expect` expected _no expected value_ _(none)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :390 `toHaveCount` expected `1` _(literal)_
    - :391 `toContainText` expected `'ct (tampered)'` _(literal)_
    - :392 `toHaveCount` expected `0` _(literal)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :394 `toContainText` expected `'ct (tampered)'` _(literal)_
    - :399 `toContainText` expected `'the secret does NOT match'` _(literal)_
    - :401 `toContainText` expected `'FrodoKEM detected the tampered ciphertext'` _(literal)_
    - :402 `toContainText` expected `'implicit-rejection secret'` _(literal)_
    - :407 `toBe` expected `set.ss` _(expression)_
    - :410 `toHaveLength` expected `set.ss * 2` _(expression)_
    - :411 `toBe` expected `bob[2]` _(expression)_
    - :412 `toBe` expected `goodAlice` _(expression)_
    - :413 `toMatch` expected `/^0+$/` _(regex)_
    - :414 `toHaveText` expected `'✗ Secrets mismatch'` _(literal)_
    - :415 `toHaveCount` expected `0` _(literal)_
    - :423 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :424 `toBe` expected `0` _(literal)_
    - :425 `toBe` expected `set.ct` _(expression)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :427 `expect` expected _no expected value_ _(none)_
    - :428 `toHaveCount` expected `1` _(literal)_
- `restoring the original ciphertext retires the previous result and permits a fresh match` — e2e/claims.spec.ts:431
    - :449 `expect` expected _no expected value_ _(none)_
    - :451 `toContainText` expected `'Restored'` _(literal)_
    - :452 `toHaveCount` expected `0` _(literal)_
    - :453 `toContainText` expected `'Alice shared secret: --'` _(literal)_
    - :454 `toContainText` expected `'Decapsulation time: --'` _(literal)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :458 `toHaveText` expected `'✓ Secrets match'` _(literal)_
- `exhibit 3: each step refuses to run out of order and says what is missing` — e2e/claims.spec.ts:461
    - :466 `toHaveText` expected `'Generate Alice keypair first.'` _(literal)_
    - :468 `toHaveText` expected `'Encapsulate first.'` _(literal)_
    - :470 `toHaveText` expected `'No ciphertext to tamper.'` _(literal)_
    - :471 `toHaveCount` expected `0` _(literal)_
    - :472 `toContainText` expected `'Secret comparison pending.'` _(literal)_
    - :473 `expect` expected _no expected value_ _(none)_
- `exhibit 3: FrodoKEM-1344 encapsulates at its own spec sizes` — e2e/claims.spec.ts:476
    - :485 `toContainText` expected `'Alice's real ${set.label} keypair is ready'` _(expression)_
    - :487 `toContainText` expected _no expected value_ _(none)_
    - :491 `toContainText` expected `'the KEM round-trip succeeded'` _(literal)_
    - :495 `toBe` expected `set.ct` _(expression)_
    - :497 `toBe` expected `set.ss` _(expression)_
    - :498 `toHaveText` expected `'✓ Secrets match'` _(literal)_
- `exhibit 4: the benchmark headline is the ratio of the medians in its own table` — e2e/claims.spec.ts:505
    - :512 `expect` expected _no expected value_ _(none)_
    - :523 `expect` expected _no expected value_ _(none)_
    - :532 `expect` expected _no expected value_ _(none)_
    - :533 `expect` expected _no expected value_ _(none)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :542 `toContainText` expected `'each operation runs many times in a batch that lasts at least 50 ms'` _(literal)_
    - :543 `toContainText` expected `'Then 7 timed batches per operation give the median time per operation'` _(literal)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :547 `expect` expected _no expected value_ _(none)_
    - :558 `expect` expected _no expected value_ _(none)_
    - :560 `toBe` expected `true` _(expression)_
    - :564 `expect` expected _no expected value_ _(none)_
    - :565 `expect` expected _no expected value_ _(none)_
    - :566 `expect` expected _no expected value_ _(none)_
    - :567 `toBe` expected `twoSig(ratio)` _(expression)_
    - :570 `expect` expected _no expected value_ _(none)_
    - :571 `toMatch` expected `/took about/` _(regex)_
- `exhibit 4: the hybrid secret really is SHA-256(SS_mlkem ∥ SS_frodo)` — e2e/claims.spec.ts:575
    - :583 `toHaveLength` expected `3` _(literal)_
    - :585 `toHaveLength` expected `64` _(literal)_
    - :586 `toHaveLength` expected `48` _(literal)_
    - :587 `toHaveLength` expected `64` _(literal)_
    - :588 `toBe` expected `frodo` _(expression)_
    - :594 `toBe` expected `expected` _(expression)_
    - :596 `toContainText` expected _no expected value_ _(none)_
    - :600 `toContainText` expected _no expected value_ _(none)_
    - :603 `toContainText` expected `'Security holds if either KEM survives'` _(literal)_
- `exhibit 5: the histogram bins account for all 1000 samples` — e2e/claims.spec.ts:610
    - :618 `toHaveCount` expected `0` _(literal)_
    - :620 `toHaveText` expected _no expected value_ _(none)_
    - :631 `toHaveLength` expected `2 * set.maxError + 1` _(expression)_
    - :632 `toBe` expected `-set.maxError` _(expression)_
    - :633 `toBe` expected `set.maxError` _(expression)_
    - :635 `toBe` expected `1000` _(literal)_
    - :636 `expect` expected _no expected value_ _(none)_
    - :637 `toContainText` expected `set.label` _(expression)_
- `exhibit 5: the toy decryption failure it reports is a real decode failure` — e2e/claims.spec.ts:641
    - :653 `expect` expected _no expected value_ _(none)_
    - :655 `expect` expected _no expected value_ _(none)_
    - :660 `expect` expected _no expected value_ _(none)_
    - :669 `toBe` expected `17` _(literal)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :671 `expect` expected _no expected value_ _(none)_
    - :673 `toBe` expected `mod(message * half + err, q)` _(expression)_
    - :677 `toBe` expected `d1 < d0 ? 1 : 0` _(expression)_
    - :679 `toBe` expected `message` _(expression)_
- `exhibit 5: the chart reports the exact finite toy decoding probabilities` — e2e/claims.spec.ts:682
    - :698 `toHaveLength` expected `8` _(literal)_
    - :699 `toEqual` expected `[1, 2, 3, 4, 5, 6, 7, 8]` _(expression)_
    - :700 `toEqual` expected `[0, 0, 0, 5.6, 22.7, 34.6, 43.3, 50]` _(expression)_
    - :701 `toContainText` expected `'do not estimate FrodoKEM decryption failure'` _(literal)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :704 `expect` expected _no expected value_ _(none)_
    - :707 `expect` expected _no expected value_ _(none)_
    - :711 `toBe` expected `0` _(literal)_
    - :713 `expect` expected _no expected value_ _(none)_
    - :714 `expect` expected _no expected value_ _(none)_
- `the eight exhibits are all reachable and deep-linkable` — e2e/claims.spec.ts:721
    - :724 `toHaveCount` expected `tabs.length` _(expression)_
    - :728 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :729 `toContainText` expected `'Goal'` _(literal)_
    - :730 `toContainText` expected `'You should now understand'` _(literal)_
    - :732 `toHaveCount` expected `1` _(literal)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :738 `toBeVisible` expected _no expected value_ _(none)_
    - :739 `toBeHidden` expected _no expected value_ _(none)_
    - :744 `toBeVisible` expected _no expected value_ _(none)_
- `prediction checkpoints grade the answer and explain either way` — e2e/claims.spec.ts:747
    - :760 `toContainText` expected `'Not quite'` _(literal)_
    - :761 `toContainText` expected `c.explains` _(expression)_
    - :762 `toHaveClass` expected `/off/` _(regex)_
    - :764 `toBeDisabled` expected _no expected value_ _(none)_
    - :773 `toContainText` expected `'✓ Correct.'` _(literal)_
    - :774 `toContainText` expected `c.explains` _(expression)_
    - :775 `toHaveClass` expected `/ok/` _(regex)_
- `the comparison and landscape tables print the figures their sources give` — e2e/claims.spec.ts:779
    - :787 `expect` expected _no expected value_ _(none)_
    - :790 `expect` expected _no expected value_ _(none)_
    - :800 `toContainText` expected `'4,514 B (HQC-3)'` _(literal)_
    - :801 `toContainText` expected `'~3KB'` _(literal)_
    - :806 `toContainText` expected `'not part of the ISO standard'` _(literal)_
    - :812 `toContainText` expected `'ISO/IEC standard, June 2026'` _(literal)_
    - :813 `toContainText` expected `'Round 3 alternate'` _(literal)_
    - :817 `toContainText` expected `'ISO/IEC standard, June 2026'` _(literal)_
    - :818 `toContainText` expected `'standardization ongoing'` _(literal)_
    - :819 `toContainText` expected `'BSI advises against it for new developments'` _(literal)_
    - :820 `expect` expected _no expected value_ _(none)_
    - :824 `expect` expected _no expected value_ _(none)_
- `the LWE checkpoints say what noise does and does not buy` — e2e/claims.spec.ts:829
    - :835 `toContainText` expected `'noise alone does not make LWE hard'` _(literal)_
    - :836 `toContainText` expected `'defeats ordinary exact solving'` _(literal)_
    - :837 `toContainText` expected `'Noise is the only thing that makes LWE hard'` _(literal)_
    - :838 `toContainText` expected `'exactly what hides s'` _(literal)_
- `exhibit 8 separates research focus from national selection and keeps its sources` — e2e/claims.spec.ts:841
    - :843 `toHaveText` expected `'08 Research & Standards'` _(literal)_
    - :846 `toHaveText` expected `'Research directions and standards context'` _(literal)_
    - :847 `toContainText` expected `'No Chinese national standard selected yet.'` _(literal)_
    - :848 `toContainText` expected `"so HQC's selection does not validate a particular Chinese candidate"` _(literal)_
    - :856 `toContainText` expected `removed` _(expression)_
    - :859 `expect` expected _no expected value_ _(none)_
- `the structureless-bet exhibit credits the published Scloud+ specification` — e2e/claims.spec.ts:863
    - :870 `toContainText` expected `'ePrint 2024/1306'` _(literal)_
    - :871 `toContainText` expected `'no published cryptographic specification'` _(literal)_
    - :875 `toContainText` expected `'B′ = S′·A + E′ and V = S′·B + E″'` _(literal)_
- `the two ciphertext columns reproduce the ephemeral and salted sizes` — e2e/claims.spec.ts:878
    - :882 `toBeVisible` expected _no expected value_ _(none)_
    - :885 `toHaveText` expected `['${ephemeral} bytes', '${salted} bytes']` _(expression)_
- `test_toy_success_does_not_provide_confidentiality [local negative-claim fixture]` — e2e/claims.spec.ts:890
    - :894 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :896 `toHaveCount` expected `1` _(literal)_
    - :897 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :898 `toHaveAttribute` expected `'data-claim', 'frost-pke-recovery'` _(expression)_
    - :899 `toBeVisible` expected _no expected value_ _(none)_
    - :900 `toBeVisible` expected _no expected value_ _(none)_
    - :901 `toContainText` expected `'does not provide confidentiality'` _(literal)_
    - :902 `toContainText` expected `'secret matrix'` _(literal)_

**Mutation records** (2 file(s)):

- `docs/frost-mutation-evidence.json` (19788 bytes)
- `scripts/frost-mutations.mjs` (13542 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27631 bytes):

```markdown
## What It Is

FrodoKEM is a post-quantum Key Encapsulation Mechanism (KEM) built on the plain Learning With Errors (LWE) problem — no ring or module structure. Unlike ML-KEM (FIPS 203), which gains speed from structured polynomial arithmetic, FrodoKEM relies only on the most conservative lattice hardness assumption: unstructured LWE, introduced by Regev (2005). This demo runs the **ephemeral FrodoKEM variant (eFrodoKEM)** — genuine key generation, encapsulation, and decapsulation from [liboqs](https://github.com/open-quantum-safe/liboqs) (the Open Quantum Safe project), compiled to WebAssembly via [`@oqs/liboqs-js`](https://www.npmjs.com/package/@oqs/liboqs-js) — for all three security levels (640, 976, 1344; ISO/IEC 18033-2:2006/Amd 2:2026 standardizes only the 976 and 1344 sets, so 640 is shown for comparison), plus real ML-KEM-768 for the hybrid walkthrough. For a changed ciphertext, implicit rejection returns an alternative shared secret. The exhibit compares it with Bob’s original secret and reports the result. The speed comparison is measured live in your browser. It is an educational tool: keys are ephemeral and in-memory — not a key-management system.

In the encapsulation exhibit, Bob’s secret belongs to the ciphertext he sent. Editing that ciphertext clears Alice’s previous result. Decapsulate the current bytes to compare the secrets again. Restoring the original ciphertext lets Alice recover the original shared secret.


The added **MAMBA-Frost** panel set compares sampled Frodo errors with public dithered quantization, follows a small matrix PKE calculation, and measures E8 decoding against coordinate rounding at the same message rate. Those panels are a **faithful toy model of a 2026 preprint — not conformance-tested**. The default source is ePrint 2026/2136, preserved PDF snapshot 2026-09-24 from Open Cryptology (ePrint submitted 2026-09-21). The separately identified NGCC submission specification has a 2026-06-30 cover date and different parameters. The toy code is an independent mathematical implementation, not the submitted reference code.

A separate **conformance panel** evaluates the NGCC submission’s own code (document B only). A TypeScript port of the submitted reference code reproduces all **100 official KAT records** (ten instances, the official SM3-pseudoXOF test build) and **200 deployment-build records** produced by the authors’ Native code with real SHAKE (ten instances, matrix A from AES-128 and from SHAKE128). The authors’ signed statements allow any interested party to “freely use such implementations for evaluation purpose”; that is the use made here, and no open-source licence is claimed. The ePrint parameters have no published code or vectors, so no ePrint KATs are claimed.
```

Full README: https://github.com/systemslibrarian/crypto-lab-frodo-vault/blob/HEAD/README.md

---

## BIKE Vault

- **slug**: `crypto-lab-bike-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-bike-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-bike-vault/
- **commit_sha**: `ce885994ca32d494c767bd53f359a2703f6f7bc9` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #60a5fa
- **MISSING FIELDS**: claims, verification

**Name (H1)**: BIKE  — _read from index.html_

**Subtitle**: Code-Based PQ KEM · QC-MDPC · NIST Round 4  — _read from index.html_

**Description**: Generate a QC-MDPC keypair, encapsulate a shared secret, and watch the Black-Gray-Flip decoder recover the error vector to turn error-correcting codes into a hard decoding problem.  — _read from index.html_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant machine can be too small or slow for Q-Day, when a quantum computer could break a system like RSA at real key sizes. Post-quantum key exchange aims to protect shared secrets even then. BIKE explores a different design from ML-KEM. Code-based cryptography has decades of cryptanalysis behind it (McEliece, 1978), but BIKE's QC-MDPC codes and bit-flipping decoder are younger — NIST IR 8545 judged BIKE's decoding-failure-rate analysis less mature than HQC's. A lattice break would not by itself break code-based schemes, but that is diversification, not a guarantee.  — _read from index.html_

**Card copy**: BIKE, a code-based post-quantum key exchange, with its bit-flipping decoder and a comparison with ML-KEM. It reached NIST's fourth round but was not selected (NIST IR 8545, March 2025).

**Chips**: BIKE · QC-MDPC · Post-Quantum · KEM

**Implements**: AES `src/bike.ts:779`, AES-GCM `src/bike.ts:795`, BIKE `src/bike.ts:252`, SHA-256 `src/bike.ts:244`

**Attacks shown**: Chosen-ciphertext attack `src/main.ts:246`, Factoring `src/keyviz.ts:67`

**Comment-only (named in code comments, not executed)**: Hamming code `src/qcmdpc.ts:5`

**References**: Classic McEliece, Dilithium, Fujisaki-Okamoto transform, HQC, Isogeny walk, Kyber, LWE, ML-DSA, ML-KEM, NTRU, RSA, SIKE, SLH-DSA, SPHINCS+

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-44223-1_3` — first seen README.md:106 (2×)
- `10.1007/978-3-031-38548-3_3` — first seen README.md:108 (2×)
- `10.1007/978-3-662-53887-6_29` — first seen README.md:107 (2×)
- `10.1109/isit.2013.6620590` — first seen README.md:105 (2×)
- `10.46586/tches.v2022.i3.223-263` — first seen README.md:109 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:111 (2×)
- `10.6028/nist.ir.8545` — first seen README.md:110 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:112 (2×)
- `doi.org/10.1007/978-3-030-44223-1_3` — first seen README.md:106 (3×)
- `doi.org/10.1007/978-3-031-38548-3_3` — first seen README.md:108 (2×)
- `doi.org/10.1007/978-3-662-53887-6_29` — first seen README.md:107 (2×)
- `doi.org/10.1109/isit.2013.6620590` — first seen README.md:105 (3×)
- `doi.org/10.46586/tches.v2022.i3.223-263` — first seen README.md:109 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:111 (2×)
- `doi.org/10.6028/nist.ir.8545` — first seen README.md:110 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:112 (2×)
- `ePrint 2019/1423` — first seen src/bike.ts:459 (1×)
- `ePrint 2026/2492` — first seen README.md:61 (2×)
- `eprint.iacr.org/2026/2492` — first seen README.md:61 (2×)
- `FIPS 197` — first seen README.md:111 (2×)
- `FIPS 203` — first seen index.html:390 (8×)
- `NIST IR 8545` — first seen README.md:110 (7×)
- `NIST SP 800-227` — first seen README.md:13 (1×)
- `NIST SP 800-38D` — first seen README.md:112 (2×)

**README — What Can Go Wrong**:

```text
- **Stale session state:** AES is available only after matching shared secrets in the current KEM attempt. New key generation, encapsulation and decapsulation invalidate prior AES keys and outputs; failed or outdated asynchronous results cannot report a current end-to-end success.
- **Decoding failures:** QC-MDPC decoders have a nonzero decoding-failure rate, and the bit-flipping decoder must be tuned to keep that rate negligibly small.
- **Reaction attacks:** leaking whether decapsulation succeeded or failed across many queries can reveal information about the secret key, so the IND-CCA transform and constant-time decoding matter.
- **Not a finalized standard:** BIKE was a NIST PQC round-4 candidate and was not selected for standardization, so it is less settled than ML-KEM.
- **Simulation, not hardened:** this browser demo illustrates the BIKE flow and is not a constant-time, validated implementation.
- **Symmetric-layer misuse:** the AES-256-GCM step still requires correct nonce handling; a KEM does not protect against misuse of the data-encryption stage.

- **Physical fault injection:** [Paiva et al., ePrint 2026/2492 (15 October 2026)](https://eprint.iacr.org/2026/2492) report HQC/BIKE key recovery using valid ciphertexts and faults in decapsulation outside the Fujisaki–Okamoto verification step, with laser fault-injection experiments on an STM32H7 microcontroller. This is a demonstrated hardware attack under physical fault-injection conditions, not a mathematical break of the code-based assumptions or a remote browser attack. Protecting the FO check alone does not cover the full fault surface; constant-time execution addresses timing leakage, not injected faults. This browser demo does not reproduce the hardware attack or establish fault resistance.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1930 bytes)
- `scripts/challenge-mutations.mjs` (1475 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15604 bytes):

```markdown
## What It Is

This project is an interactive demo of BIKE (Bit Flipping Key Encapsulation) built on QC-MDPC codes, with the derived shared secret used in AES-256-GCM. BIKE is a key encapsulation mechanism for establishing a shared secret over an untrusted channel without pre-shared keys. It addresses the key exchange problem under post-quantum assumptions by relying on code-based hardness rather than lattice assumptions. Security-wise, BIKE is an asymmetric post-quantum KEM, while AES-256-GCM is a symmetric authenticated-encryption primitive used after shared-secret agreement.

Rather than describe BIKE's mechanisms in prose alone, the demo lets you watch them run. A live circulant builder shows how one short row, cyclically shifted, defines a whole quasi-cyclic block; a sparse-vs-dense key visual makes the trapdoor (private = sparse and structured, public = dense and structureless) perceptual; and a step-by-step decoder animates the real Black-Gray-Flip algorithm — Black bits crossing the adaptive threshold and flipping, then the two masked correction passes BGF is named for (the Black pass un-flipping bits that still look wrong, the Gray pass reviewing the bits that were on the bubble), and the syndrome weight collapsing toward zero or stalling on a failure. An error-weight slider and a DFR lab let you push the error past what the code can correct and measure the decoding-failure rate climbing off the floor. Every visualization is driven by the demo's real in-browser QC-MDPC arithmetic, not scripted output.

A zero residual syndrome means the candidate satisfies the parity checks. The simulation also compares the recovered error positions with the planted ones, and uses a shared key for AES only if those checks pass and the secrets match. This classroom simulation illustrates the earlier BGF decoder. BIKE v5.2 specifies BIKE-Flip (Section 2.3) and checks a regenerated error vector during decapsulation (Table 3).

Parameters: the page runs the BIKE Level 1 *structure* at reduced parameters (r = 587, w = 14, t = 13) so everything completes instantly in a browser. Spec BIKE Level 1 is r = 12,323, w = 142, t = 134 with a design DFR below 2⁻¹²⁸; the reduced parameters here measure around 0.5% (≈ 2⁻⁷·⁶), and the page says so wherever it quotes either number.

The message panel demonstrates key establishment followed by authenticated encryption in one browser. It uses a reduced teaching model of BIKE. Peer identity and replay handling belong to the surrounding protocol. [NIST SP 800-227, Recommendations for Key-Encapsulation Mechanisms](https://csrc.nist.gov/pubs/sp/800/227/final).
```

Full README: https://github.com/systemslibrarian/crypto-lab-bike-vault/blob/HEAD/README.md

---

## HQC Vault

- **slug**: `crypto-lab-hqc-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hqc-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-hqc-vault/
- **commit_sha**: `b6ea63ebe62df908b39f2338f7c13f134c2c6bd3` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #0f6a55
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: HQC Vault  — _read from src/main.ts_

**Subtitle**: Code-Based PQ KEM · Quasi-Cyclic Syndrome Decoding · FO Transform  — _read from src/main.ts_

**Description**: Build an illustrative HQC-style keypair, then encapsulate and decapsulate through a small quasi-cyclic teaching model — Reed-Muller + Reed-Solomon decoding and an older FO check — and wrap a message with the derived AES-256-GCM key.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant machine can be too small or slow for Q-Day, when a quantum computer could break a system like RSA at real key sizes. NIST is standardizing HQC as a code-based backup to lattice schemes, so a single mathematical break can't compromise every deployed handshake at once.  — _read from src/main.ts_

**Card copy**: Explore an illustrative HQC-style key exchange, its error-correcting codes and AES-GCM messaging, and compare published 2026 HQC sizes with BIKE and ML-KEM. The small browser model keeps an older FO tag and is not current-spec HQC.

**Chips**: HQC · Reed-Muller · Reed-Solomon · Post-Quantum

**Implements**: AES `src/main.ts:735`, AES-GCM `src/hqc.ts:409`, HQC `src/budget.ts:8`, SHA-256 `src/hqc.ts:261`

**Attacks shown**: Chosen-ciphertext attack `src/glossary.ts:6`, Chosen-plaintext attack `src/glossary.ts:14`, Fault injection `src/main.ts:286`, Key recovery `src/main.ts:283`, Side-channel (unspecified) `src/glossary.ts:72`

**Comment-only (named in code comments, not executed)**: Fujisaki-Okamoto transform `src/hqc.ts:96`, Reed-Muller `src/codes.ts:1`, Reed-Solomon `src/codes.ts:1`

**References**: BIKE, Classic McEliece, Dilithium, Fujisaki-Okamoto transform, Kyber, LWE, ML-KEM, RSA, Reed-Muller, Reed-Solomon

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/isit62367.2026.11654110` — first seen README.md:63 (2×)
- `10.1109/tit.2018.2804444` — first seen README.md:61 (2×)
- `10.46586/tches.v2022.i3.223-263` — first seen README.md:64 (2×)
- `10.46586/tches.v2025.i4.254-289` — first seen README.md:65 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:69 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:67 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:66 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:68 (2×)
- `doi.org/10.1109/isit62367.2026.11654110` — first seen README.md:63 (2×)
- `doi.org/10.1109/tit.2018.2804444` — first seen README.md:61 (2×)
- `doi.org/10.46586/tches.v2022.i3.223-263` — first seen README.md:64 (2×)
- `doi.org/10.46586/tches.v2025.i4.254-289` — first seen README.md:65 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:69 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:67 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:66 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:68 (2×)
- `ePrint 2026/2492` — first seen README.md:34 (2×)
- `ePrint 2026/2509` — first seen README.md:36 (1×)
- `eprint.iacr.org/2026/2492` — first seen README.md:34 (2×)
- `eprint.iacr.org/2026/2509` — first seen README.md:36 (2×)
- `FIPS 180-4` — first seen README.md:69 (2×)
- `FIPS 197` — first seen README.md:67 (2×)
- `FIPS 203` — first seen README.md:66 (8×)
- `NIST IR 8545` — first seen src/main.ts:352 (1×)
- `NIST SP 800-38D` — first seen README.md:68 (2×)

**README — What Can Go Wrong**:

```text
- Side-channel leakage in sparse-vector arithmetic or decoding code. HQC implementations manipulate secret sparse supports and decoder-related state, so variable-time behavior can leak structure that should stay secret.
- Parameter-set mismatch between peers. HQC-128, HQC-192, and HQC-256 use different n, w, w_e, and w_r values, so mixing levels breaks decapsulation and shared-secret agreement.
- Protocol breakage from large artifacts. The published HQC public-key and ciphertext sizes shown in this demo are materially larger than ML-KEM reference sizes, which can stress handshake framing, MTU assumptions, or storage formats.
- Treating an educational helper path as if it were the specified scheme. This repository reduces dimensions in-browser and uses illustrative helper logic, so its correctness and security properties are not a substitute for a full HQC implementation.
- Assuming HQC is the default deployment choice today. The project itself positions HQC as a diversity-track alternative beside ML-KEM, so using it where policy or interoperability expects the current default KEM can create operational problems.

- **Physical fault injection:** [Paiva et al., ePrint 2026/2492 (15 October 2026)](https://eprint.iacr.org/2026/2492) report HQC/BIKE key recovery using valid ciphertexts and faults in decapsulation outside the Fujisaki–Okamoto verification step, with laser fault-injection experiments on an STM32H7 microcontroller. This is a demonstrated hardware attack under physical fault-injection conditions, not a mathematical break of the code-based assumptions or a remote browser attack. Protecting the FO check alone does not cover the full fault surface; constant-time execution addresses timing leakage, not injected faults. This browser demo does not reproduce the hardware attack or establish fault resistance.

- **Masked hardware can still leak:** [Buschkowski, Höher and Güneysu, *Sparse Secrets, Dense Problems*, ePrint 2026/2509 (17 October 2026; preprint)](https://eprint.iacr.org/2026/2509) report a profiled horizontal attack on a masked HQC FPGA multiplier. With 200 traces it locates secret nonzero positions within ±8 places, despite TVLA (test-vector leakage assessment) detecting no leakage after 10 million traces. This approximate position recovery does not establish complete key recovery or a mathematical break of HQC. The authors also add hiding countermeasures. Masking guarantees depend on the model, and a negative leakage test is not a security guarantee. This requires profiled hardware measurements; the browser timing toy does not reproduce the attack or establish hardware resistance. The visible source note is in “8. Side-channel timing toy.”
```

**Claims tested** (e2e/claims.spec.ts, 10 test(s)):

- `published HQC values follow the 12 October 2026 specification` — e2e/claims.spec.ts:3
    - :6 `toContainText` expected `'HQC spec 2026-10-12'` _(literal)_
    - :7 `toContainText` expected `'32 B (default compressed seed)'` _(literal)_
    - :8 `toHaveText` expected `'67'` _(literal)_
    - :9 `toHaveText` expected `'76'` _(literal)_
    - :10 `toContainText` expected `'DFR < 2^-127'` _(literal)_
    - :11 `toHaveCount` expected `1` _(literal)_
    - :14 `toHaveText` expected `'101'` _(literal)_
    - :15 `toHaveText` expected `'114'` _(literal)_
    - :17 `toHaveText` expected `'132'` _(literal)_
    - :18 `toHaveText` expected `'150'` _(literal)_
    - :19 `toContainText` expected `'32 B (default compressed seed)'` _(literal)_
    - :25 `toContainText` expected `'public h', { timeout: 20_000 }` _(expression)_
    - :27 `toContainText` expected `'MATCH', { timeout: 20_000 }` _(expression)_
- `zero flips is a clean control and 40 flips report actual codeword hits` — e2e/claims.spec.ts:30
    - :34 `toContainText` expected `'unchanged clean control'` _(literal)_
    - :35 `toContainText` expected `'FO acceptance is expected'` _(literal)_
    - :39 `toContainText` expected `'landed inside the 120-bit codeword region'` _(literal)_
    - :40 `toContainText` expected `'Placement was anywhere in v'` _(literal)_
    - :41 `toContainText` expected `'This run did change v'` _(literal)_
- `the page no longer quotes an offline error-budget table` — e2e/claims.spec.ts:44
    - :47 `expect` expected _no expected value_ _(none)_
    - :48 `toContainText` expected `'not measured yet'` _(literal)_
- `targeted flips reach a real decode failure, not just an FO rejection` — e2e/claims.spec.ts:59
    - :68 `toContainText` expected `'Of those, 40 landed inside the 120-bit codeword region'` _(literal)_
    - :69 `toContainText` expected `'Placement was codeword region only'` _(literal)_
    - :70 `toContainText` expected `'exceeded what the code could correct'` _(literal)_
    - :72 `toContainText` expected `'Seed pre-FO recovered exactly? NO'` _(literal)_
    - :73 `toContainText` expected `'FO check accepted? NO'` _(literal)_
    - :76 `toHaveLength` expected `2` _(literal)_
    - :77 `toBe` expected `seeds[1]` _(expression)_
- `error-budget sweep is measured live from the loaded keypair` — e2e/claims.spec.ts:86
    - :92 `toHaveText` expected `'Done.', { timeout: 100_000 }` _(expression)_
    - :95 `toHaveCount` expected `14` _(literal)_
    - :96 `toContainText` expected `'140 real decapsulations'` _(literal)_
    - :109 `expect` expected _no expected value_ _(none)_
    - :110 `expect` expected _no expected value_ _(none)_
    - :111 `expect` expected _no expected value_ _(none)_
    - :114 `toContainText` expected `'the FO check accepted 0 of them'` _(literal)_
    - :115 `toContainText` expected `'counted from the table above'` _(literal)_
- `verifier labels only mutated ciphertexts and derives its FO total` — e2e/claims.spec.ts:118
    - :123 `toHaveText` expected `'Done.', { timeout: 50_000 }` _(expression)_
    - :125 `toHaveCount` expected `0` _(literal)_
    - :126 `toHaveCount` expected `1` _(literal)_
    - :127 `toContainText` expected _no expected value_ _(none)_
- `side-channel rows measure planted positions, not accidental markers` — e2e/claims.spec.ts:132
    - :135 `toBeVisible` expected `{ timeout: 20_000 }` _(expression)_
    - :136 `toContainText` expected `'Measurement invalid'` _(literal)_
    - :137 `toHaveText` expected `[` _(expression)_
- `HQC equation and DFR disclosures remain corrected` — e2e/claims.spec.ts:147
    - :149 `toContainText` expected `'u = r1 + h·r2'` _(literal)_
    - :150 `toContainText` expected `'u = r1 + h·r2 + e'` _(literal)_
    - :153 `toHaveCount` expected `3` _(literal)_
    - :155 `toContainText` expected `'non-zero'` _(literal)_
- `toggling step-by-step off actually hides the steps` — e2e/claims.spec.ts:169
    - :180 `toBeVisible` expected _no expected value_ _(none)_
    - :181 `expect` expected _no expected value_ _(none)_
    - :184 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :186 `toBeHidden` expected _no expected value_ _(none)_
- `the message round trip preserves text and retires the old result on edit` — e2e/claims.spec.ts:189
    - :196 `expect` expected _no expected value_ _(none)_
    - :198 `expect` expected _no expected value_ _(none)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 14415 bytes):

```markdown
## What It Is

crypto-lab-hqc-vault is a browser-based educational demo centered on HQC, with Reed-Muller and Reed-Solomon shown as concatenated code layers and SHA-256 plus AES-256-GCM used in the illustrative KEM+DEM flow. HQC is an asymmetric post-quantum, code-based key-encapsulation mechanism whose job is to let two parties derive a shared secret over an untrusted channel without relying on a pre-shared symmetric key. The code explicitly presents an illustrative in-browser model with reduced dimensions and helper logic for clarity, so it explains the construction and message flow but is not a production HQC implementation. It also compares HQC against BIKE and ML-KEM to show where the code-based design sits in the broader PQ KEM landscape.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hqc-vault/blob/HEAD/README.md

---

## Falcon Seal

- **slug**: `crypto-lab-falcon-seal`
- **repo**: https://github.com/systemslibrarian/crypto-lab-falcon-seal
- **live**: https://systemslibrarian.github.io/crypto-lab-falcon-seal/
- **commit_sha**: `37788806281546778ca4ab3b0832b50b429d8474` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #006a52
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Falcon Seal  — _read from src/ui.ts_

**Subtitle**: FN-DSA · FIPS 206 (in development) · NTRU-lattice signatures  — _read from src/ui.ts_

**Description**: Explore the NTRU short-basis trapdoor, compare synthetic sampler timings, and sign and verify a message with Falcon-1024 in WebAssembly.  — _read from src/ui.ts_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day for signatures would mean a quantum computer could forge signatures under real public keys in a practical time. Falcon produces the most compact signatures of the algorithms NIST selected for post-quantum signatures, so it fits where certificates and firmware updates are tight — but it is not a published standard yet: FIPS 206 (FN-DSA) is still in development, while ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) are final. Falcon implementations must protect signing from side channels. What timing can reveal depends on the implementation and the measurements.  — _read from src/ui.ts_

**Card copy**: Falcon's compact lattice signatures, built on NTRU and fast Fourier sampling, compared with ML-DSA and SLH-DSA, with warnings about how implementations go wrong.

**Chips**: Falcon · FN-DSA · NTRU · FFT Sampling · Post-Quantum

**Implements**: Babai rounding `src/babai.ts:32`, Falcon `src/falcon.ts:187`, NTRU `src/trapdoor.ts:306`, NTT `src/ntt.ts:45`, SHA-256 `src/falcon.ts:141`

**Attacks shown**: Key recovery `src/ui.ts:401`, Side-channel (unspecified) `src/ui.ts:738`, Timing side-channel `src/ui.ts:493`

**Comment-only (named in code comments, not executed)**: Gaussian mechanism `src/trapdoor.ts:40`, ML-DSA `src/compare.ts:6`, SLH-DSA `src/compare.ts:7`

**References**: Dilithium, Gaussian mechanism, Hash-to-curve, Kyber, LWE, ML-DSA, SLH-DSA, SPHINCS+, UOV

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/11761679_17` — first seen README.md:119 (3×)
- `10.1007/11761679_17.` — first seen e2e/reading-check.ts:4 (1×)
- `10.1007/978-3-662-53140-2_16` — first seen README.md:120 (3×)
- `10.1007/978-3-662-53140-2_16.` — first seen e2e/reading-check.ts:4 (1×)
- `10.1109/dac18074.2021.9586131` — first seen README.md:121 (3×)
- `10.1109/dac18074.2021.9586131.` — first seen e2e/reading-check.ts:4 (1×)
- `10.1145/1374376.1374407` — first seen README.md:117 (3×)
- `10.1145/1374376.1374407.` — first seen e2e/reading-check.ts:4 (1×)
- `10.1145/2930889.2930923` — first seen README.md:118 (3×)
- `10.1145/2930889.2930923.` — first seen e2e/reading-check.ts:4 (1×)
- `10.6028/NIST.FIPS.204` — first seen README.md:122 (3×)
- `10.6028/NIST.FIPS.204.` — first seen e2e/reading-check.ts:4 (1×)
- `10.6028/NIST.FIPS.205` — first seen README.md:123 (3×)
- `10.6028/NIST.FIPS.205.` — first seen e2e/reading-check.ts:4 (1×)
- `CHES 2016` — first seen README.md:42 (6×)
- `CHES 2027` — first seen README.md:51 (2×)
- `doi.org/10.1007/11761679_17` — first seen README.md:119 (3×)
- `doi.org/10.1007/978-3-662-53140-2_16` — first seen README.md:120 (3×)
- `doi.org/10.1007/s00145-008-9031-0` — first seen README.md:19 (2×)
- `doi.org/10.1109/dac18074.2021.9586131` — first seen README.md:121 (3×)
- `doi.org/10.1145/1374376.1374407` — first seen README.md:117 (3×)
- `doi.org/10.1145/2930889.2930923` — first seen README.md:118 (3×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:122 (3×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen README.md:123 (3×)
- `ePrint 2016/300` — first seen src/ui.ts:838 (1×)
- `ePrint 2017/505` — first seen src/ui.ts:838 (1×)
- `ePrint 2024/1769` — first seen src/ui.ts:782 (1×)
- `ePrint 2025/2159` — first seen README.md:51 (2×)
- `ePrint 2026/2124` — first seen README.md:62 (2×)
- `ePrint 2026/2170` — first seen README.md:63 (1×)
- `ePrint 2026/2313` — first seen README.md:64 (2×)
- `ePrint 2026/2431` — first seen README.md:102 (2×)
- `ePrint 2026/2656` — first seen README.md:55 (2×)
- `ePrint 2026/2888` — first seen README.md:53 (2×)
- `ePrint 2026/3095` — first seen README.md:59 (2×)
- `ePrint 2026/3113` — first seen README.md:57 (2×)
- `eprint.iacr.org/2024/1769` — first seen README.md:107 (3×)
- `eprint.iacr.org/2025/2159` — first seen README.md:51 (2×)
- `eprint.iacr.org/2026/2124` — first seen README.md:62 (3×)
- `eprint.iacr.org/2026/2170` — first seen README.md:63 (1×)
- `eprint.iacr.org/2026/2313` — first seen README.md:64 (2×)
- `eprint.iacr.org/2026/2431` — first seen README.md:102 (3×)
- `eprint.iacr.org/2026/2656` — first seen README.md:55 (2×)
- `eprint.iacr.org/2026/2888` — first seen README.md:53 (2×)
- `eprint.iacr.org/2026/3095` — first seen README.md:59 (2×)
- `EUROCRYPT 2006` — first seen README.md:119 (3×)
- `FIPS 204` — first seen README.md:47 (10×)
- `FIPS 205` — first seen README.md:47 (7×)
- `FIPS 206` — first seen README.md:5 (13×)

**README — What Can Go Wrong**:

```text
- **Single-target-trace key-expansion leakage — revised 29 November 2026.** Li, Ma, Dou and Guo report complete key recovery from one *target* power trace on PQClean Falcon-512 `sign_dyn` on ARM Cortex-M4 at -O0, -Os and -O3. This is a profiled attack: first, a controlled clone with attacker-chosen keys and inputs supplies offline training traces; only the later target phase uses one trace from the unknown key. In their separate optimized assembly experiment, ten target traces recovered 53 of 100 test keys. The leakage occurs during secret-key expansion, before Gaussian sampling. These measured results require physical power observation of the evaluated implementations; they do not establish a mathematical break of Falcon or FN-DSA, or a vulnerability in this browser build. This lab does not reproduce the hardware attack. [Li et al., *One Fell Swoop*, ePrint 2025/2159](https://eprint.iacr.org/2025/2159), accepted to TCHES 2027. Demonstrated result under a specific profiled attack model. Visible in [Panel 5 — Single-trace key-expansion leakage](https://systemslibrarian.github.io/crypto-lab-falcon-seal/#single-trace-expansion).

- **One target trace still needs profiling — 13 November 2026.** [FALCON-PARE, ePrint 2026/2888](https://eprint.iacr.org/2026/2888) is a preprint reporting physical Falcon-512 recovery on STM32F407. Profiling on a controlled clone precedes the single target power trace: 40 profiling traces at -O0 and 120 at -O3 were the minimum tested budgets. The attack retains the full valid coefficient range; dropping rare valid coefficients can exclude the correct key. This differs from the other key-expansion and sampler studies, is not a mathematical break, and is not reproduced by the browser. See [Panel 5 — FALCON-PARE](https://systemslibrarian.github.io/crypto-lab-falcon-seal/#falcon-pare-research).

- **Combined sampler leakage — revised 29 November 2026.** Kim et al. combine several Gaussian-sampler power leaks in a profiled Falcon-512 (`n = 512`) attack. Their classifiers used five profiling keys, and the target traces used known GPIO markers around each `SamplerZ` call; extending the result to an uninstrumented binary would additionally require autonomous call segmentation. On c-fn-dsa, the reported 38-of-50 recovery within 200 signatures is the best of four explored post-processing configurations, despite a constant-time CLZ conversion instruction. Protecting one operation does not protect every leakage channel. This preprint requires physical power measurements and profiling; it does not establish a mathematical break of Falcon or vulnerability of this browser build. Panel 5 models timing and does not reproduce the hardware experiment. [Primary source: ePrint 2026/2656](https://eprint.iacr.org/2026/2656), received 27 October, approved 28 October 2026. Find the visible note in **Panel 5 — Side-Channels, Use Cases, and Warnings** ([direct link](https://systemslibrarian.github.io/crypto-lab-falcon-seal/#joint-sampler-leakage)).

- **Proof and implementation boundaries.** Ducas–Prest's Fast Fourier Orthogonalization paper supplies the structured algorithms and arithmetic-operation complexity, but explicitly uses a unit-cost real-arithmetic model and does not analyze floating-point approximation or numerical stability; it therefore does not by itself prove a precision budget, constant-time behavior, or side-channel resistance. Fouque et al.'s 2026 analysis says the original GPV-style proof does not carry over to legacy Falcon as claimed. Its random-oracle proof is for the conservatively modified **Falcon+** design incorporated into the forthcoming standard: UF-CMA reduces to multi-target R-ISIS and SUF-CMA also uses R-SPISIS, conditionally assuming these tailored problems are as hard as SIS. Under that assumption, the paper reports 113 bits for Falcon+-512 with at most 2^64 signing queries, 119 bits with 2^58 queries, and 256 bits for Falcon+-1024. These are conditional proof bounds, not measurements of this br
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toBeVisible` expected _no expected value_ _(none)_
- `Falcon Punch note (ePrint 2026/3095)` — e2e/claims.spec.ts:47
- `(a) source ID and official link` — e2e/claims.spec.ts:49
    - :51 `expect` expected _no expected value_ _(none)_
    - :52 `expect` expected _no expected value_ _(none)_
    - :53 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/3095'` _(expression)_
- `(b) date and classification` — e2e/claims.spec.ts:55
    - :57 `expect` expected _no expected value_ _(none)_
    - :58 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats` — e2e/claims.spec.ts:60
    - :63 `expect` expected _no expected value_ _(none)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:66
    - :67 `toEqual` expected `[]` _(expression)_
- `Exact-signer proof gap note (ePrint 2026/3113)` — e2e/claims.spec.ts:71
- `(a) source ID and paper PDF` — e2e/claims.spec.ts:73
    - :75 `expect` expected _no expected value_ _(none)_
    - :76 `expect` expected _no expected value_ _(none)_
    - :77 `toHaveAttribute` expected `'href', EXACT_SIGNER_PDF` _(expression)_
- `(b) date and classification` — e2e/claims.spec.ts:79
    - :81 `expect` expected _no expected value_ _(none)_
    - :82 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats and figures from Tables 1 and 4` — e2e/claims.spec.ts:84
    - :87 `expect` expected _no expected value_ _(none)_
    - :89 `toHaveText` expected `'64'` _(literal)_
    - :91 `toBe` expected `1` _(literal)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:93
    - :94 `toEqual` expected `[]` _(expression)_
- `(e) lesson text outside the research notes matches the reviewed baseline` — e2e/claims.spec.ts:98
    - :112 `expect` expected _no expected value_ _(none)_
    - :114 `expect` expected _no expected value_ _(none)_
    - :126 `toEqual` expected `{` _(expression)_
- `(f) README carries the same citations and labels` — e2e/claims.spec.ts:134
    - :136 `expect` expected _no expected value_ _(none)_
    - :137 `expect` expected _no expected value_ _(none)_
    - :138 `expect` expected _no expected value_ _(none)_
    - :139 `expect` expected _no expected value_ _(none)_
    - :140 `expect` expected _no expected value_ _(none)_
    - :141 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_
    - :143 `expect` expected _no expected value_ _(none)_
    - :144 `toEqual` expected `[]` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 28468 bytes):

```markdown
## What It Is

crypto-lab-falcon-seal is a browser-based teaching demo for Falcon-512 and Falcon-1024 (selected by NIST for standardization as **FN-DSA**, to be published as **FIPS 206 (in development)**), a post-quantum asymmetric digital signature family built on the NTRU Lattice and Fast Fourier Sampling. It walks through key generation, signing, verification, and comparison with ML-DSA and SLH-DSA. The problem it solves is authenticity and tamper detection: a real signature verifies a particular message under a public key. Identifying who signed it requires a trusted association between that key and the signer. The repository is explicit about scope, and the scope is not uniform — the lab has three distinct signing layers, and a claim true of one is usually false of another:

- **Layer A — illustrative, full-size (Panels 2-3).** Nominal Falcon-512/1024 dimensions and real NTRU public-key arithmetic, but the signer is intentionally forgeable and never reads the private trapdoor. Labelled **Illustrative - not production Falcon** wherever it appears.
- **Layer B — a real NTRU trapdoor at toy scale (Panel 7).** At `n = 8` it samples `(f, g)` from Falcon's own key distribution, **solves the NTRU equation `f·G − g·F = q`** exactly in BigInt arithmetic for the completion `(F, G)`, signs by Babai round-off against the full 2n-dimensional basis, and verifies Falcon's real equation `s₁ + s₂·h ≡ c (mod q)` together with the norm bound. It illustrates how the completed basis helps the toy signer find a short vector that passes both checks. This finite classroom model uses round-off in place of Falcon's fast-Fourier Gaussian sampler.
- **Layer C — real Falcon-1024 (Panel 6).** The reference implementation compiled to WebAssembly, for real key generation, signing, verification, sizes and timings.

Every statement below about what the demo "does not have" is scoped to Layer A unless it says otherwise.

### What "illustrative" means for the Layer A signing path specifically

Sharper than the label suggests: **the Panel 2-3 signing flow does not use the private key.** `signFalconIllustrative` samples `s` from a centred Gaussian and loops on `‖s‖²` alone. The challenge `c` is computed but is not an input to the sampler, and `privateKey.f` / `privateKey.g` are never read — the message is bound afterwards, by publishing the digest of `u = h·s − c`. So the scheme is trivially forgeable, and the **Forge like a pro** button in Panel 3 runs the identical sampling loop with no private key and is accepted by the verifier. `tests/falcon.test.ts` asserts that the forgery succeeds.

This is not a small unimplemented corner. Real Falcon signs by using the full trapdoor basis (f, g, F, G) to sample a short (s₁, s₂) satisfying the fixed equation s₁ + s₂·h = c. Reaching that at Falcon's own dimensions needs two substantial pieces Layer A does not have: its keygen stops at (f, g, h) and never computes or retains a completion (F, G) by solving the NTRU equation f·G − g·F = q; and fast-Fourier sampling additionally needs an LDL tree and sufficiently precise real-number arithmetic over R = Z[x]/(xⁿ+1), implemented with floating point in the reference software. Fixed-point alternatives exist; an integer NTT mod q alone supplies neither form of Fast Fourier Sampling.

Panel 7 supplies the first of those two pieces, by dropping the dimension until an exact solve is cheap: at n = 8 it does compute (F, G), and it does sign with the completed basis. It does not supply the second — round-off stands in for the randomized Gaussian sampler. [Nguyen and Regev, §§5.1.1–5.1.2](https://doi.org/10.1007/s00145-008-9031-0), report two results for unperturbed NTRUSign-251: 90,000 signatures without using NTRU lattice symmetries, and as few as 400 signatures when those symmetries were used. Both counts describe the studied NTRUSign settings. Layer A stops before the NTRU solve at n = 512 or 1024. Layer C delegates full Falcon-1024 key generation to the reference WebAssembly imp

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-falcon-seal/blob/HEAD/README.md

---

## Harvest Vault

- **slug**: `crypto-lab-harvest-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-harvest-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-harvest-vault/
- **commit_sha**: `076e94961533286febbd471bc9dd2b8ce1486a7d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | PRIVACY  ·  **level**: intermediate  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: Harvest Now, Decrypt Later  — _read from src/main.ts_

**Subtitle**: HNDL threat model · Mosca’s planning inequality (X + Y > Z)  — _read from src/main.ts_

**Description**: Model your own X + Y > Z risk with live sliders, watch the three-act harvest-wait-decrypt timeline, and read a sector risk matrix that shows when data outlives Q-Day.  — _read from src/main.ts_

**Why it matters**: A recording can outlast its encryption. If a future attacker can recover the session keys while the contents are still sensitive, that old recording could expose the data.  — _read from src/main.ts_

**Card copy**: Could a session recorded today still matter when a quantum computer can decrypt it? Compare how long it stays sensitive with how long migration takes. New sessions can gain protection when they use suitable post-quantum key establishment. A later upgrade cannot change an existing recording.

**Chips**: HNDL · Mosca's Theorem · Q-Day Timeline · PQC Migration

**Implements**: AES `src/transcript.ts:230`, AES-GCM `src/transcript.ts:230`, Diffie-Hellman `src/transcript.ts:64`, HKDF `src/transcript.ts:112`, Ring-LWE `src/lattice.ts:28`, SHA-256 `src/transcript.ts:98`

**Attacks shown**: Brute force `README.md:77`, Chosen-plaintext attack `src/main.ts:785`, Discrete log `src/content.ts:68`

**Comment-only (named in code comments, not executed)**: LWE `src/lattice.ts:2`

**References**: BB84, ChaCha20, ChaCha20-Poly1305, Dilithium, ECDH, ECDSA, Grover's algorithm, Kyber, LWE, ML-DSA, ML-KEM, P-256, Poly1305, RSA, SHA-384, SHA-512, SLH-DSA, Shor's algorithm, TLS 1.3, X25519, secp256k1

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/msp.2018.3761723` — first seen README.md:266 (2×)
- `10.1137/s0097539795293172` — first seen README.md:264 (2×)
- `10.1145/2535925` — first seen README.md:265 (2×)
- `10.17487/RFC5869` — first seen README.md:268 (2×)
- `10.48550/arxiv.2603.01091` — first seen README.md:263 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:270 (2×)
- `10.6028/NIST.IR.8547` — first seen README.md:267 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:269 (2×)
- `arXiv 2505.15917` — first seen src/content.ts:78 (2×)
- `arXiv 2603.28627` — first seen src/content.ts:78 (2×)
- `arXiv 2603.28846` — first seen src/content.ts:78 (2×)
- `doi.org/10.1109/msp.2018.3761723` — first seen README.md:266 (3×)
- `doi.org/10.1137/s0097539795293172` — first seen README.md:264 (3×)
- `doi.org/10.1145/2535925` — first seen README.md:265 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:268 (2×)
- `doi.org/10.48550/arxiv.2603.01091` — first seen README.md:263 (3×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:270 (2×)
- `doi.org/10.6028/NIST.IR.8547` — first seen README.md:267 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:269 (2×)
- `FIPS 197` — first seen README.md:270 (2×)
- `FIPS 203` — first seen README.md:105 (7×)
- `FIPS 204` — first seen src/content.ts:46 (2×)
- `FIPS 205` — first seen src/content.ts:46 (1×)
- `NIST IR 8547` — first seen README.md:119 (8×)
- `NIST SP 800-38D` — first seen README.md:269 (2×)
- `RFC 5869` — first seen README.md:268 (2×)
- `RFC 8446` — first seen src/content.ts:341 (1×)
- `RFC 8784` — first seen README.md:85 (2×)
- `RFC 9794` — first seen README.md:51 (1×)
- `rfc8446` — first seen README.md:21 (2×)
- `rfc8784` — first seen README.md:85 (1×)
- `rfc9794` — first seen README.md:51 (1×)

**README — What Can Go Wrong**:

```text
- **PQC migration does not protect already-harvested data.** Deploying
  ML-KEM tomorrow does not decrypt-protect communications from last year.
  Old captures need appropriate quantum-resistant key protection already present
  at collection: PQ/hybrid key establishment, or a sufficiently high-entropy
  pre-shared secret mixed into key derivation by an appropriate protocol.
  Ordinary classical PFS protects against later long-term-key compromise; it does
  not prevent solving a recorded ephemeral DH/ECDH public exchange with Shor.
  A later upgrade or re-encryption cannot rewrite an adversary's stored copy.
  [RFC 8784 §§1–2](https://www.rfc-editor.org/rfc/rfc8784.html#section-1)
  explains the recorded-exchange threat and the distinct role of a high-entropy
  key-derivation secret; an authentication-only PSK is not equivalent.
- **Q-Day planning scenarios.** The 2028, 2030, and 2035 presets are hypothetical.
  The [2025 Global Risk Institute and evolutionQ survey](https://globalriskinstitute.org/publication/quantum-threat-timeline-report-2025b/)
  asked 26 experts when a quantum computer might be built that could factor a
  2048-bit RSA modulus in under 24 hours. Averaging the ends of their answer ranges
  gives 28–49% within 10 years and 51–70% within 15 years (March 2026 report,
  §4.2.1 and Appendix A.4). The scenario uses your chosen Z. Hold X and Y fixed
  and vary Z to see when X + Y exceeds the available time.
- **Key establishment determines this exposure.** A recording is at risk if
  the attacker can recover the session keys. A signature compromise alone can
  enable forgery without revealing past session keys. For AES-256, roughly
  2¹²⁸ ideal quantum queries is a key-search estimate. It is not a physical
  resource estimate or a claim about hash collision resistance. See the
  [NIST PQC FAQ](https://csrc.nist.gov/Projects/post-quantum-cryptography/faqs).
- **The Prove it panel is toy-scale, and says so on the page.** 24-bit DH is
  brute-forceable in a browser; 2048-bit DH is not, which is the whole reason
  Shor's algorithm matters (it does not search — it finds the period). The
  Ring-LWE-style encapsulation uses an unreviewed IND-CPA-only teaching
  construction. FIPS 203 standardizes a distinct Module-LWE-based KEM.
  The browser illustrates that changing future protection leaves earlier
  captures unchanged. It provides no production-hybrid security assurance.
- **The storage counter is illustrative.** The assumed 23 TB/second illustrates
  accumulation in a classroom scenario. The lesson does not measure global
  traffic, an actor’s collection or storage prices. Pause holds the example
  total. Resume continues from that total, and reduced motion shows the rate
  without an updating total.
```

**Claims tested** (e2e/claims.spec.ts, 9 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toHaveCount` expected `1` _(literal)_
- `NIST / NSA guidance note (December 2026)` — e2e/claims.spec.ts:47
- `(a) cites both official sources` — e2e/claims.spec.ts:48
    - :50 `expect` expected _no expected value_ _(none)_
    - :51 `expect` expected _no expected value_ _(none)_
    - :53 `toEqual` expected `[NIST_URL, NSA_URL]` _(expression)_
    - :54 `toMatch` expected `/utm_|opencryptology/` _(regex)_
- `(b) carries the classification` — e2e/claims.spec.ts:57
    - :58 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats: no IR 8547 amendment, no new deadline, NSS kept separate` — e2e/claims.spec.ts:61
    - :64 `expect` expected _no expected value_ _(none)_
    - :66 `toMatch` expected `/amend(s|ed|ing)? IR 8547/i` _(regex)_
    - :69 `expect` expected _no expected value_ _(none)_
    - :71 `toMatch` expected `/advises an immediate|immediate (CNSA 2\.0 )?transition|National Security Systems only/i` _(regex)_
    - :74 `toBe` expected `false` _(expression)_
    - :77 `toHaveCount` expected `1` _(literal)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:80
    - :83 `toBe` expected `false` _(expression)_
- `extra: the note contains no date other than the two statement dates` — e2e/claims.spec.ts:87
    - :88 `toEqual` expected `[]` _(expression)_
- `(e) lab outputs are unchanged apart from the note` — e2e/claims.spec.ts:91
    - :99 `toBeVisible` expected _no expected value_ _(none)_
    - :100 `expect` expected _no expected value_ _(none)_
    - :101 `toHaveCount` expected `references.length` _(expression)_
    - :104 `toHaveAttribute` expected `'href', 'https://doi.org/${reference.doi}'` _(expression)_
    - :105 `toHaveText` expected `'doi:${reference.doi}'` _(expression)_
    - :106 `toBe` expected _no expected value_ _(none)_
    - :115 `toHaveCount` expected `1` _(literal)_
    - :129 `expect` expected _no expected value_ _(none)_
    - :131 `expect` expected _no expected value_ _(none)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :145 `toEqual` expected `{` _(expression)_
- `(f) README carries the same citations, label and caveats` — e2e/claims.spec.ts:153
    - :157 `expect` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :160 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :163 `expect` expected _no expected value_ _(none)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :167 `expect` expected _no expected value_ _(none)_
    - :169 `toMatch` expected `/advises an immediate|immediate (CNSA 2\.0 )?transition|National Security Systems only/i` _(regex)_
    - :170 `toEqual` expected `[]` _(expression)_
    - :171 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1875 bytes)
- `scripts/challenge-mutations.mjs` (1330 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25190 bytes):

```markdown
Fault tolerance keeps errors in check during a quantum calculation. Q-Day in this planner is when a quantum computer can compromise a deployed key exchange at real key sizes in a practical time. An announcement of a fault-tolerant computer alone cannot set that date.

The planner reports two dates. Subtract the migration duration from the assumed Q-Day to find the latest start that finishes deployment in time. Subtract the confidentiality lifetime as well if the last classically protected record must age out by Q-Day.
```

Full README: https://github.com/systemslibrarian/crypto-lab-harvest-vault/blob/HEAD/README.md

---

## Isogeny Gate

- **slug**: `crypto-lab-isogeny-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-isogeny-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-isogeny-gate/
- **commit_sha**: `ab913e2a0564e23550566d98a97a75a91522e6e4` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: verification

**Name (H1)**: Isogeny Gate  — _read from src/main.ts_

**Subtitle**: CSIDH · isogeny key exchange · GF(${PARAMS.p})  — _read from src/main.ts_

**Description**: Explore a restricted CSIDH-style group action and see how two walks reach the same curve class on a custom supersingular graph.  — _read from src/main.ts_

**Why it matters**: SIDH and CSIDH use isogenies but publish different information. The Castryck–Decru result shows why the extra information published by SIDH mattered. CSIDH still needs its own security analysis.  — _read from src/main.ts_

**Card copy**: Walk graphs of related elliptic curves with a toy CSIDH, see the Castryck-Decru break of SIDH, and follow ongoing SQIsign research, keeping mathematical assumptions apart from implementation leakage.

**Chips**: SIDH · CSIDH · SQIsign · Castryck-Decru

**Implements**: CSIDH `src/graph.ts:22`, EC point arithmetic `src/ec.ts:106`, Isogeny walk `src/csidh.ts:92`

**Attacks shown**: Brute force `src/csidh.ts:267`

**Comment-only (named in code comments, not executed)**: Tonelli–Shanks `src/ec.ts:58`

**References**: Classic McEliece, HQC, Kyber, ML-DSA, ML-KEM, SIKE, SLH-DSA, UOV

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-03332-3_15` — first seen README.md:246 (1×)
- `10.1007/978-3-030-45724-2_17` — first seen README.md:250 (1×)
- `10.1007/978-3-031-30589-4_15` — first seen README.md:248 (1×)
- `10.1007/978-3-031-33491-7_11` — first seen README.md:249 (1×)
- `10.1109/fdtc51366.2020.00015` — first seen README.md:251 (1×)
- `10.1515/jmc-2012-0015` — first seen README.md:247 (1×)
- `10.6028/NIST.FIPS.203` — first seen README.md:252 (1×)
- `ASIACRYPT 2018` — first seen README.md:246 (1×)
- `Crypto 2011` — first seen README.md:21 (1×)
- `doi.org/10.1007/978-3-030-03332-3_15` — first seen README.md:246 (2×)
- `doi.org/10.1007/978-3-030-45724-2_17` — first seen README.md:250 (1×)
- `doi.org/10.1007/978-3-030-64837-4_3` — first seen README.md:165 (2×)
- `doi.org/10.1007/978-3-031-30589-4_15` — first seen README.md:23 (4×)
- `doi.org/10.1007/978-3-031-33491-7_11` — first seen README.md:249 (1×)
- `doi.org/10.1109/fdtc51366.2020.00015` — first seen README.md:251 (1×)
- `doi.org/10.1515/jmc-2012-0015` — first seen README.md:155 (3×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:252 (1×)
- `doi.org/10.6028/NIST.IR.8545` — first seen src/main.ts:385 (1×)
- `ePrint 2026/2508` — first seen README.md:154 (1×)
- `ePrint 2026/2542` — first seen README.md:152 (1×)
- `eprint.iacr.org/2026/2508` — first seen README.md:154 (2×)
- `eprint.iacr.org/2026/2542` — first seen README.md:152 (2×)
- `EUROCRYPT 2020` — first seen README.md:250 (1×)
- `EUROCRYPT 2023` — first seen README.md:248 (1×)
- `FIPS 203` — first seen README.md:54 (2×)
- `NIST IR 8610` — first seen README.md:164 (2×)
- `NIST SP 800-227` — first seen README.md:56 (1×)

**Stated limitations (page)**:

- _(disclaimer, src/main.ts)_ Not for production. Parameters here (p = ${PARAMS.p}) are chosen for visibility and are trivially breakable. Use a vetted FIPS 203 ML-KEM implementation for key encapsulation within a protocol that authenticates the peers as required. ML-KEM establishes a shared secret; peer authentication is a separate protocol step.

**README — What Can Go Wrong**:

```text
- **Deterministic-CSIDH fault research — 20 October 2026.** Deterministic execution can make the same secret-dependent step easier to target repeatedly. Banegas, Dimitrova and Trimoska study fault attacks on deterministic CSIDH variants and OSIDH-LD. They recover full OSIDH-LD keys in software fault simulation and separately demonstrate a targeted instruction skip on ChipWhisperer-Lite hardware. This is not complete hardware key recovery or a public-key-only mathematical break of CSIDH. The result requires targeted fault injection and output observations; it is distinct from the SIDH/SIKE mathematical break. [Banegas, Dimitrova and Trimoska, *From if to Oops: Turning a conditional into a key-recovery oracle*, ePrint 2026/2542](https://eprint.iacr.org/2026/2542), received 19 October and approved 20 October 2026. **Preprint; attack-model-conditional.** This lab does not implement the attacked variants or reproduce the fault experiment.

- **Mathematical hardness does not prevent implementation leakage.** [Kim et al., *Power Analysis on SQIsign via Ideal Reconstruction from Quaternion Leakages* (ePrint 2026/2508)](https://eprint.iacr.org/2026/2508), received 16 October and published 17 October 2026, is a **preprint** reporting key recovery from leaked intermediate values in Round-3 SQIsign signing, including partial leakage. The result is **attack-model-conditional**: it does not establish a public-key-only mathematical break of SQIsign or a break of CSIDH. This lab does not implement SQIsign or reproduce the reported power analysis.
- **Auxiliary data can be the weakness.** The [original SIDH paper](https://doi.org/10.1515/jmc-2012-0015) acknowledged that the published torsion-point images exposed part of the secret isogeny's action. The authors conjectured that the leakage would not compromise the secret. Those images were central to the later Castryck–Decru result.
- **Long scrutiny is not proof of security.** SIDH survived eleven years of analysis (2011–2022), and SIKE [entered NIST Round 4](https://csrc.nist.gov/News/2022/pqc-candidates-to-be-standardized-and-round-4) in July 2022, before a fast *classical* break ended it.
- **Toy parameters offer no security.** This demo's `GF(419)` field and tiny key space are for visibility only and are exhaustively breakable.
- **CSIDH is subtle in its own right.** Concrete CSIDH security levels and constant-time implementations of the group action remain actively studied; "the SIDH attack does not apply" is not the same as "fast and safe at scale."
```

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `toBeVisible` expected _no expected value_ _(none)_
- `the graph self-check is complete, not merely present` — e2e/claims.spec.ts:76
    - :79 `toContainText` expected `'Walk = group action'` _(literal)_
    - :85 `toBe` expected `2` _(literal)_
    - :87 `toBe` expected `Number(total)` _(expression)_
    - :89 `expect` expected _no expected value_ _(none)_
    - :94 `expect` expected _no expected value_ _(none)_
    - :95 `expect` expected _no expected value_ _(none)_
    - :96 `expect` expected _no expected value_ _(none)_
- `both parties report their re-walk curve classes and agree` — e2e/claims.spec.ts:101
    - :107 `toMatch` expected `/Alice public\s*j = 180 \(vertex [^)]+\` _(expression)_
    - :108 `toMatch` expected `/Bob public\s*j = 62 \(vertex [^)]+\` _(expression)_
    - :111 `expect` expected _no expected value_ _(none)_
    - :112 `expect` expected _no expected value_ _(none)_
    - :113 `toBe` expected `alice?.[1]` _(expression)_
    - :115 `toContainText` expected `'both parties agree'` _(literal)_
    - :116 `toContainText` expected `'j = 98 (vertex ${alice?.[1]})'` _(expression)_
- `public endpoints are curve classes and the KEM guidance separates authentication` — e2e/claims.spec.ts:119
    - :127 `expect` expected _no expected value_ _(none)_
    - :128 `expect` expected _no expected value_ _(none)_
    - :129 `toBe` expected `bob?.[1]` _(expression)_
    - :130 `expect` expected _no expected value_ _(none)_
    - :131 `toContainText` expected `'No isogeny steps ran'` _(literal)_
    - :132 `toContainText` expected `'j = 0 (vertex ${alice?.[1]})'` _(expression)_
    - :135 `toContainText` expected `'peer authentication is a separate protocol step'` _(literal)_
    - :136 `expect` expected _no expected value_ _(none)_
    - :140 `toEqual` expected `[]` _(expression)_
- `typed exponents reach the real arithmetic — the fields are load-bearing` — e2e/claims.spec.ts:145
    - :155 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :164 `toBe` expected `jFirst` _(expression)_
    - :167 `expect` expected _no expected value_ _(none)_
    - :168 `toHaveText` expected `''` _(literal)_
- `the picker fields always name the exchange on screen` — e2e/claims.spec.ts:171
    - :181 `toEqual` expected `[atLoad[1], atLoad[2], atLoad[3], atLoad[4]]` _(expression)_
    - :188 `toEqual` expected `[` _(expression)_
- `randomise draws inside the bound it advertises` — e2e/claims.spec.ts:197
    - :204 `toBe` expected `true` _(expression)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `expect` expected _no expected value_ _(none)_
- `the advertised exponent bound is enforced, not decorative` — e2e/claims.spec.ts:211
    - :219 `toHaveText` expected `''` _(literal)_
    - :230 `toHaveText` expected `''` _(literal)_
    - :232 `toBe` expected `accepted` _(expression)_
    - :238 `toContainText` expected `"Bob's"` _(literal)_
    - :239 `toBe` expected `accepted` _(expression)_
    - :244 `toHaveText` expected `''` _(literal)_
    - :245 `expect` expected _no expected value_ _(none)_
- `exhibit 3 predicts the vector exhibit 4 recovers, for a learner-chosen secret` — e2e/claims.spec.ts:250
    - :260 `expect` expected _no expected value_ _(none)_
    - :268 `toContainText` expected `'toy broken', { timeout: 20000 }` _(expression)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :279 `expect` expected _no expected value_ _(none)_
    - :280 `expect` expected _no expected value_ _(none)_
- `the brute force counters are consistent with the key space it draws` — e2e/claims.spec.ts:283
    - :290 `toContainText` expected `'toy broken', { timeout: 20000 }` _(expression)_
    - :296 `toBe` expected `cells` _(expression)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :300 `expect` expected _no expected value_ _(none)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :306 `toMatch` expected `/Reproduces public curve class\?\s*✓ yes/` _(regex)_
- `a new exchange retires the attack it invalidates` — e2e/claims.spec.ts:309
    - :312 `toContainText` expected `'toy broken', { timeout: 20000 }` _(expression)_
    - :318 `toHaveText` expected `''` _(literal)_
    - :321 `toContainText` expected `'toy broken', { timeout: 20000 }` _(expression)_
    - :323 `expect` expected _no expected value_ _(none)_
- `no element carrying the hidden attribute is actually rendered` — e2e/claims.spec.ts:328
    - :350 `toEqual` expected `[]` _(expression)_
- `every button on the page is wired to something` — e2e/claims.spec.ts:355
    - :396 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (12713 bytes)
- `scripts/challenge-mutations.mjs` (8914 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23347 bytes):

```markdown
## What It Is

A browser demo of **isogeny-based cryptography**: a real (but tiny) commutative
isogeny key exchange, the supersingular isogeny graph it walks, and the story of
the scheme that fell. The browser computes the classroom curve arithmetic
exactly over `GF(419)` with BigInt. Historical timings come from the cited experiments.

Elliptic-curve isogenies are nonconstant algebraic maps that preserve the group
identity and addition. The identity map is a degree-one example. See
[Sutherland, Lecture 24, §24.1](https://math.mit.edu/classes/18.782/2023sp/LectureNotes24.pdf#page=1). They underpin a family of post-quantum proposals
whose security rests on the hardness of finding a path between two curves in a
supersingular isogeny graph.

This demo implements a **restricted CSIDH-style classroom action** with two
positive rational directions and a custom 0–7 exponent grid. It uses short
Weierstrass curves over GF(419). The [reference construction](https://research.tue.nl/files/115703333/2018_383.pdf)
uses signed exponents and Montgomery representatives (p. 26). The exhibit uses this model to
introduce the separate history of **SIDH**: proposed by Jao
and De Feo at PQCrypto 2011, submitted to NIST as **SIKE** for round 1 in
November 2017. The **Castryck–Decru attack** was announced in July 2022.
Their [published implementation](https://doi.org/10.1007/978-3-031-30589-4_15)
reports about ten minutes on one core for SIKEp434. The underlying scheme had stood for eleven years; its NIST candidacy lasted
under five.

After the exhibits, a **Challenge** asks you to write the key search yourself in
Python: find an exponent vector that walks from the base curve to Alice's public
curve, and measure how often your program finds one in fresh games.

### What is real here, and what is not

| Component | Status |
|---|---|
| Field & curve arithmetic over `GF(p)` (`ec.ts`) | **Real**, exact BigInt |
| Vélu ℓ-isogeny codomains | **Real** (classical Vélu formulas) |
| Vélu ℓ-isogeny point images `φ(P)` (`ec.ts`) | **Real** (Vélu image formula; the map animated in Exhibit 1) |
| Supersingularity / point counting | **Real** (`#E = p+1`) |
| CSIDH-style agreement (`csidh.ts`) | Exact toy group action with a runtime isomorphism check over GF(419) |
| Isogeny graph (`graph.ts`) | **Real**, built by walking actual isogenies |
| Brute-force key recovery | **Real** exhaustive search over the toy key space |
| Castryck–Decru attack itself | **Not implemented** — explained in prose (it needs higher-genus gluing via Kani's lemma; far beyond a toy) |

The parameters (`p = 419`, ℓ ∈ {5, 7}) are chosen for visibility and are
trivially breakable. **This is a teaching tool, not a cryptographic library.**
```

Full README: https://github.com/systemslibrarian/crypto-lab-isogeny-gate/blob/HEAD/README.md

---

## Lattice Fault

- **slug**: `crypto-lab-lattice-fault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lattice-fault
- **live**: https://systemslibrarian.github.io/crypto-lab-lattice-fault/
- **commit_sha**: `4b880ffbaba8d3604df89acf6b0eb44bbbf39c5b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #00ff66
- **MISSING FIELDS**: verification

**Name (H1)**: Lattice Fault Lab  — _read from src/main.ts_

**Subtitle**: Implementation attacks · ML-KEM · ML-DSA  — _read from src/main.ts_

**Description**: Uses classroom models of power leakage, timing and faults to explain implementation risks for ML-KEM and ML-DSA.  — _read from src/main.ts_

**Why it matters**: A scheme can be believed secure on paper while an implementation still leaks. Assess power, faults and observable response times for the device and build you deploy.  — _read from src/main.ts_

**Card copy**: Simulated attacks on lattice post-quantum code: power leakage, a fault that skips rejection sampling, KyberSlash timing, and a loop-abort fault recovering one secret polynomial in a signing model. Some arithmetic is real; full ML-KEM and ML-DSA are not.

**Chips**: Modelled ML-KEM decode · Modelled ML-DSA components · KyberSlash · Fault Injection

**Implements**: Keccak `src/shake256.ts:41`, NTT `src/loopabort.ts:116`, SHAKE `src/shake256.ts:88`

**Attacks shown**: Chosen-ciphertext attack `src/main.ts:194`, Fault injection `src/main.ts:40`, Key recovery `src/main.ts:268`, Lattice reduction `src/loopabort.ts:629`, Power analysis `src/main.ts:17`, Side-channel (unspecified) `src/main.ts:165`, Timing side-channel `src/main.ts:40`

**Comment-only (named in code comments, not executed)**: Dilithium `src/rejection.ts:6`, ML-KEM `src/ntt.ts:4`, Shamir secret sharing `src/loopabort.ts:5`

**References**: Dilithium, EC point arithmetic, Fujisaki-Okamoto transform, HQC, Kyber, ML-KEM, Shamir secret sharing

**Standards body**: NIST

**Implementation**: Hand-rolled Keccak/SHAKE256 and NTT; simulated physical attacks using ML-KEM decode and ML-DSA components

**Spec citations, exactly as written**:

- `10.1007/978-3-031-91820-9_9` — first seen README.md:196 (2×)
- `10.1007/978-3-319-66787-4_25` — first seen README.md:195 (2×)
- `10.1007/978-3-319-69453-5_8` — first seen README.md:150 (3×)
- `10.46586/tches.v2023.i4.367-392` — first seen README.md:199 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:197 (2×)
- `10.46586/tches.v2025.i4.817-847` — first seen README.md:181 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:202 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:200 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:201 (2×)
- `CHES 2017` — first seen README.md:61 (6×)
- `CHES 2025` — first seen README.md:148 (6×)
- `doi.org/10.1007/978-3-031-91820-9_9` — first seen README.md:196 (2×)
- `doi.org/10.1007/978-3-319-66787-4_25` — first seen README.md:195 (2×)
- `doi.org/10.1007/978-3-319-69453-5_8` — first seen README.md:150 (4×)
- `doi.org/10.46586/tches.v2023.i4.367-392` — first seen README.md:199 (2×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:148 (5×)
- `doi.org/10.46586/tches.v2025.i4.817-847` — first seen README.md:181 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:202 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:200 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:201 (3×)
- `ePrint 2016/449` — first seen README.md:149 (5×)
- `ePrint 2017/594` — first seen README.md:146 (3×)
- `ePrint 2025/195` — first seen README.md:61 (5×)
- `ePrint 2025/214` — first seen README.md:181 (2×)
- `ePrint 2026/2091` — first seen README.md:31 (1×)
- `ePrint 2026/2137` — first seen README.md:27 (2×)
- `ePrint 2026/2456` — first seen README.md:33 (2×)
- `ePrint 2026/2567` — first seen README.md:30 (3×)
- `ePrint 2026/2643` — first seen README.md:169 (1×)
- `ePrint 2026/2658` — first seen README.md:175 (2×)
- `ePrint 2026/2766` — first seen README.md:28 (2×)
- `ePrint 2026/2865` — first seen README.md:42 (2×)
- `eprint.iacr.org/2016/449` — first seen README.md:149 (3×)
- `eprint.iacr.org/2017/594` — first seen README.md:146 (3×)
- `eprint.iacr.org/2025/195` — first seen README.md:147 (4×)
- `eprint.iacr.org/2025/214` — first seen README.md:181 (2×)
- `eprint.iacr.org/2026/2091` — first seen README.md:31 (1×)
- `eprint.iacr.org/2026/2137` — first seen README.md:27 (2×)
- `eprint.iacr.org/2026/2456` — first seen README.md:33 (2×)
- `eprint.iacr.org/2026/2567` — first seen README.md:30 (3×)
- `eprint.iacr.org/2026/2643` — first seen README.md:169 (2×)
- `eprint.iacr.org/2026/2658` — first seen README.md:175 (2×)
- `eprint.iacr.org/2026/2766` — first seen README.md:28 (2×)
- `eprint.iacr.org/2026/2865` — first seen README.md:42 (3×)
- `FIPS 140-3` — first seen README.md:58 (1×)
- `FIPS 202` — first seen README.md:202 (4×)
- `FIPS 203` — first seen README.md:137 (8×)
- `FIPS 204` — first seen README.md:22 (37×)

**Stated limitations (page)**:

- _(sim-warning, src/main.ts)_ ⚠ SIMULATED — the browser models device behavior in software. Measuring power or injecting a physical fault can require access to the device. Timing can be measured from outside the device when its response-time differences remain observable. Each exhibit identifies the operations it computes and the effects it simulates. These are attacks on implementations.
- _(sim-warning, src/main.ts)_ Related but different: Jahandideh, ePrint 2026/2137 (September 22, 2026) reports a single power trace during optimized ML-KEM key generation on ARM Cortex-M4, combining CBD and NTT leakage with estimated lattice-attack costs. This exhibit simulates decapsulation leakage; it does not replay that trace or its estimates.
- _(sim-warning, src/main.ts)_ A different key-generation attack: Kumar et al., Keyber, ePrint 2026/2766 (November 4, 2026) is a preprint reporting full ML-KEM-512 key recovery on an ARM Cortex-M4. It requires one physical overclock fault during key generation, creating a faulty public key, then decapsulation queries. This is neither this simulated decapsulation power trace nor a public-key-only mathematical break. Harden key generation as well as decapsulation.
- _(sim-warning, src/main.ts)_ One attack trace still needs profiling — 11 November 2026 Nie et al., HIT: Single-Pass Inference for Single-Trace NTT Side-Channel Attacks, report physical ARM Cortex-M4 experiments in a preprint. Their inference combines leakage across NTT butterflies to recover secret input polynomials. The targets are the forward NTT during ML-KEM key generation and ML-DSA signing, not this exhibit's simulated decapsulation.
- _(honesty, src/main.ts)_ Honest caveat: this is multi-trace CPA intuition: it averages across 10–500 separately simulated executions. The cited paper's “single trace” contains the many time samples and modular operations from one complete inverse-NTT execution, then combines platform-specific templates, belief propagation and lattice decoding. This page uses an 8-value state, 12 butterflies and 36 synthetic samples; it uses no measured traces or trained templates and does not reproduce that pipeline. The paper’s experiments relied on profiling and measurements specific to the evaluated implementation.
- _(sim-warning, src/main.ts)_ ⚠ SIMULATED — the model changes the check in software. The cited study reports modified implementations and discusses physical faults separately.
- _(honesty, src/main.ts)_ Model disclosure: real ML-DSA signing has multiple rejection conditions; this exhibit models only the z bound. It uses the real ML-DSA-44 rejection bound (γ₁ − β, with γ₁ = 2¹⁷ and β = τ·η = 78 from FIPS 204 Table 1) and the real y range [−γ₁+1, γ₁], but it forms c·s₁ coefficient by coefficient with a fixed scale factor rather than as a product in Z_q[x]/(x²⁵⁶+1), reuses one challenge vector for all 8,000 samples and applies an artificial scale factor of 2560. It models neither the sparse challenge nor ring convolution. That keeps the statistical point — bypass the rejection check and the secret term survives the average — visible without the ring machinery. Attack 4 below does the real ring arithmetic.
- _(sim-warning, src/main.ts)_ ⚠ SIMULATED — the chart compares model steps, not processor cycles. The paper reports measuring decapsulation response times from a separate device over a serial link. Timing evidence depends on the build and measurement conditions.
- _(sim-warning, src/main.ts)_ Signing retries and attack cost: Kwiatkowski, ePrint 2026/2456 (preprint; received 12 October, approved 14 October 2026) gives about 4.36 iterations for ordinary ML-DSA-44 signing after accounting for all four rejection checks. NIST lists potential FIPS 204 updates, not a new final edition. This performance correction does not determine fault-injection cost or change the attack model below.
- _(sim-warning, src/main.ts)_ ⚠ SIMULATED FAULT — a software model with one polynomial. The reduction uses the ML-DSA-44 ring parameters when the browser actually runs it.
- _(honesty, src/main.ts)_ What is real here, and what is not Real computation. The ML-DSA-44 parameters (q = 8 380 417, γ₁ = 2¹⁷, τ = 39, β = 78, η = 2, ζ = 1753) are FIPS 204 Table 1. SHAKE256 is a genuine KECCAK-f[1600] sponge, and ExpandMask, BitUnpack, SampleInBall and the NTT are FIPS 204 Algorithms 34, 19, 29 and 41–42. The ring arithmetic in Z_q[x]/(x²⁵⁶+1) is exact, the rejection test ‖z‖∞ ≥ γ₁ − β is the standard's own line-23 check, and the recovery runs a real LLL over a real Kannan embedding — the s₁ printed above is what lattice reduction actually returned, not a replay of the planted secret. Simulated or reduced. The fault is injected in software; no glitcher is involved. This exhibit uses one polynomial. ML-DSA-44 uses ℓ = 4, and the cited paper did not evaluate a complete ML-DSA-44 signer. The challenge c is drawn by SampleInBall from a random seed rather than from a real commitment hash, because the page does not build A, w₁ or the hint; consequently the second validity check, ‖r₀‖∞ ≥ γ₂ − β, is not evaluated here. The in-browser LLL is capped at m = ${EXECUTABLE_ABORT_LIMIT} for responsiveness; the paper reports LLL succeeding to m ≈ 50–60 and BKZ to m ≈ 100. Past the cap this exhibit models the attack — it reports the dimension the reduction would need and says so — rather than executing it. Scope. ePrint 2016/449 attacks BLISS, GLP, TESLA, PASSSign and GPV; ML-DSA did not exist when it was written. This exhibit uses the shared signing relation z = y + c·s₁ to illustrate one fault m

**README — What Can Go Wrong**:

```text
- **NTT arithmetic can leak through power.** Primas, Pessl and Mangard report a single-trace result against their evaluated masked lattice-encryption implementation. Exhibit 1 illustrates correlation across separately generated synthetic traces. It neither runs ML-KEM decapsulation nor measures hardware power.
- **Power leakage during ML-KEM key generation** is a separate case: [Jahandideh, ePrint 2026/2137 (September 22, 2026)](https://eprint.iacr.org/2026/2137) reports a single power trace on optimized `pqm4`/ARM Cortex-M4, combining CBD sign and NTT magnitude leakage to reduce an *estimated* ML-KEM-768 lattice-attack cost. Exhibit 1 instead models power leakage during decapsulation and does not reproduce those measurements.
- **A key-generation fault can persist into decapsulation:** [Kumar et al., *Keyber*, ePrint 2026/2766 (November 4, 2026)](https://eprint.iacr.org/2026/2766) is a preprint reporting full ML-KEM-512 secret-key recovery on ARM Cortex-M4 after one physical overclock fault during key generation, followed by decapsulation queries against the faulty key. The paper also analyzes other parameter sets, but its end-to-end hardware demonstration is for ML-KEM-512. This requires physical fault access and an oracle, not a public-key-only mathematical break. Exhibit 1 models decapsulation power leakage; the browser does not inject or reproduce this fault. Harden key generation as well as decapsulation.
- **Faults in rejection sampling** during ML-DSA signing can leak signing-key information (Exhibit 2).
- **Fault countermeasures depend on the skipped check:** [Meng, ePrint 2026/2567](https://eprint.iacr.org/2026/2567) (preprint; received 20 October, published 21 October 2026) reports implementation experiments where sign-then-verify catches the z-bound-check bypass but misses a second-check skip in the reference implementation. Complementary internal checks and final verification cover the evaluated paths, not all possible faults. Exhibit 2 models the z bound coefficient by coefficient and compares the estimate with one toy s₁ polynomial. Starting a new normal run clears the prior faulted log and estimate. Only one signing or estimate action runs at a time. The real signing key and the evaluated protections have a wider scope. Overhead depends on the implementation; the table does not assign a universal percentage. This is not a mathematical break of ML-DSA.
- **Leakage-assisted ML-DSA cryptanalysis** also has a separate research line: [ElGhamrawy et al., ePrint 2026/2091 (September 22, 2026)](https://eprint.iacr.org/2026/2091) study ILWE with leaked signing information under a noise-free attack model. This is neither Exhibit 2's fault nor evidence of a break without leakage; its signature-count estimates are not the exhibit's simulated results.
- **Timing model and measurements.** Exhibit 3 plots modeled division steps. The fixed-step control assigns three operations to every operand, so its modeled count is flat by construction. Each run updates the histogram and the report compares the class means. These steps describe the model; the chart does not measure CPU cycles. Quoting the overhead of a compiled countermeasure requires measurements of both builds on a named device. [Worked classroom example](https://crypto-lab.systemslibrarian.dev/learn/student-corrections/#lattice-fault)
- **Ordinary signing retries are not fault-injection cost:** [Kwiatkowski, ePrint 2026/2456](https://eprint.iacr.org/2026/2456) (preprint; received 12 October, approved 14 October 2026) gives about **4.36** iterations for ordinary ML-DSA-44 signing, accounting for all four rejection checks. [NIST lists potential FIPS 204 updates](https://csrc.nist.gov/pubs/fips/204/final), not a new final edition. This corrects a performance estimate, not the scheme's security. It does not establish injections per usable faulty signature: fault success and the faulted signer's acceptance require separate analysis. Exhibit 4 checks only the z bound, not all 
```

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `toContainText` expected `'Traces generated'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:59
    - :59 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:84
    - :84 `toHaveValue` expected `value` _(expression)_
- `attack 1: CPA recovers the coefficient the page is holding, and its ranking is self-consistent` — e2e/claims.spec.ts:91
    - :104 `toBe` expected `2500` _(literal)_
    - :107 `toContainText` expected `'Best correlation', { timeout: 120_000 }` _(expression)_
    - :115 `toBe` expected `secret` _(expression)_
    - :117 `toBe` expected `secret` _(expression)_
    - :118 `expect` expected _no expected value_ _(none)_
    - :119 `expect` expected _no expected value_ _(none)_
    - :126 `toHaveLength` expected `5` _(literal)_
    - :127 `toBe` expected `Number(best[1])` _(expression)_
    - :128 `toBeCloseTo` expected `Number(best[2]), 3` _(expression)_
    - :130 `expect` expected _no expected value_ _(none)_
    - :135 `toBeCloseTo` expected `ranked[0]!.score - ranked[1]!.score, 2` _(expression)_
    - :138 `expect` expected _no expected value_ _(none)_
    - :139 `expect` expected _no expected value_ _(none)_
- `attack 1 failure path: too few traces at maximum noise fails, and says why` — e2e/claims.spec.ts:142
    - :150 `toContainText` expected `'Best correlation', { timeout: 120_000 }` _(expression)_
    - :157 `toBe` expected `secret` _(expression)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :160 `toBe` expected `String(secret)` _(expression)_
- `attack 1: a focused trace sample decomposes into the exact butterfly Hamming weight below it` — e2e/claims.spec.ts:163
    - :185 `toBeCloseTo` expected `signal + noise, 2` _(expression)_
    - :187 `toBe` expected `Math.floor(sample / 3)` _(expression)_
    - :191 `toHaveCount` expected `1` _(literal)_
    - :192 `toHaveAttribute` expected `'data-stage', String(Math.floor(sample / 3))` _(expression)_
    - :194 `toHaveCount` expected `1` _(literal)_
    - :195 `toHaveAttribute` expected `'data-sample', String(sample)` _(expression)_
    - :201 `toBeCloseTo` expected `signal, 2` _(expression)_
    - :204 `toBe` expected `['w·b', 'a + wb', 'a − wb'][sample % 3]` _(expression)_
- `attack 2: rejection sampling accepts only what is inside the bound; the fault releases what is not` — e2e/claims.spec.ts:211
    - :217 `toContainText` expected `'attempts accepted', { timeout: 60_000 }` _(expression)_
    - :223 `toBe` expected `300` _(literal)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :232 `expect` expected _no expected value_ _(none)_
    - :236 `expect` expected _no expected value_ _(none)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :245 `toContainText` expected `'released signatures', { timeout: 60_000 }` _(expression)_
    - :252 `toBe` expected `300` _(literal)_
    - :253 `expect` expected _no expected value_ _(none)_
    - :255 `toBe` expected `Math.round((leaked / released) * 100)` _(expression)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :265 `toBe` expected _no expected value_ _(none)_
    - :270 `expect` expected _no expected value_ _(none)_
- `attack 2: key recovery reports a rate that matches its own coefficient count and beats guessing` — e2e/claims.spec.ts:273
    - :279 `toContainText` expected `'Toy polynomial recovery rate', { timeout: 180_000 }` _(expression)_
    - :283 `toBeVisible` expected _no expected value_ _(none)_
    - :284 `toContainText` expected `/preprint/` _(regex)_
    - :285 `toContainText` expected `/second-check skip/` _(regex)_
    - :286 `toContainText` expected `/z-bound/` _(regex)_
    - :287 `toContainText` expected `/not every possible fault/` _(regex)_
    - :290 `toContainText` expected `'Implementation-dependent'` _(literal)_
    - :291 `toContainText` expected `'~10%'` _(literal)_
    - :299 `toBe` expected `256` _(literal)_
    - :300 `expect` expected _no expected value_ _(none)_
    - :302 `toBeCloseTo` expected `(correct / total) * 100, 1` _(expression)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :310 `toHaveLength` expected `8` _(literal)_
    - :313 `expect` expected _no expected value_ _(none)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `expect` expected _no expected value_ _(none)_
- `timing model compares the two planted dividend classes` — e2e/claims.spec.ts:323
    - :333 `toHaveText` expected `'No modeled step counts yet.'` _(literal)_
    - :334 `toHaveText` expected `'No model shown yet.'` _(literal)_
    - :336 `toContainText` expected _no expected value_ _(none)_
    - :339 `toContainText` expected `'Run both models'` _(literal)_
    - :340 `toHaveText` expected `'Showing: Variable-step divide.'` _(literal)_
    - :346 `toContainText` expected _no expected value_ _(none)_
    - :349 `toContainText` expected `'by construction'` _(literal)_
    - :350 `toHaveText` expected `'Showing: Fixed-step control.'` _(literal)_
    - :351 `toBeVisible` expected _no expected value_ _(none)_
    - :355 `toBe` expected `variablePlot` _(expression)_
    - :358 `toHaveText` expected `'Showing: Variable-step divide.'` _(literal)_
    - :359 `toContainText` expected `'Fixed-step control'` _(literal)_
    - :363 `toBe` expected `variablePlot` _(expression)_
    - :367 `toEqual` expected `[]` _(expression)_
- `attack 4: the abort readout accounts for all 256 coefficients and grades its own dimension` — e2e/claims.spec.ts:387
    - :395 `toHaveText` expected `m` _(expression)_
    - :399 `toBe` expected `Number(m)` _(expression)_
    - :400 `toBe` expected `256` _(literal)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :416 `toBe` expected `expectedReach` _(expression)_
    - :419 `toBe` expected `Number(m) > 16` _(expression)_
    - :424 `toBe` expected `256` _(literal)_
    - :425 `toBe` expected `0` _(literal)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
    - :429 `expect` expected _no expected value_ _(none)_
- `attack 4: an executable abort point runs a real LLL and recovers the planted key` — e2e/claims.spec.ts:432
    - :437 `toContainText` expected `'Recovered s₁', { timeout: 180_000 }` _(expression)_
    - :445 `toBe` expected `8` _(literal)_
    - :446 `toBe` expected `8` _(literal)_
    - :448 `toBe` expected `256` _(literal)_
    - :454 `toBe` expected `GAMMA1_MINUS_BETA` _(expression)_
    - :455 `toBe` expected _no expected value_ _(none)_
    - :460 `expect` expected _no expected value_ _(none)_
    - :465 `toBe` expected `8` _(literal)_
    - :476 `expect` expected _no expected value_ _(none)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :478 `expect` expected _no expected value_ _(none)_
    - :480 `toBe` expected `Math.ceil(256 / blockSize)` _(expression)_
    - :481 `toBe` expected `blocks` _(expression)_
    - :487 `toBe` expected `256` _(literal)_
    - :488 `toBeCloseTo` expected `(recovered / total) * 100, 1` _(expression)_
    - :490 `toBe` expected `recovered === total ? 'full simulated s₁ polynomial recovery ✓' : 'partial'` _(expression)_
    - :491 `expect` expected _no expected value_ _(none)_
    - :492 `toBe` expected `256` _(literal)_
    - :497 `toHaveLength` expected `12` _(literal)_
    - :498 `toBe` expected `vectors[2]` _(expression)_
    - :501 `expect` expected _no expected value_ _(none)_
- `attack 4 failure path: past the in-browser cap the lattice step is skipped and says exactly why` — e2e/claims.spec.ts:504
    - :511 `toContainText` expected `'Recovery not executed', {` _(expression)_
    - :522 `toBe` expected `40` _(literal)_
    - :523 `toBe` expected `256` _(literal)_
    - :531 `toBe` expected `40` _(literal)_
    - :532 `toBe` expected `16` _(literal)_
    - :533 `expect` expected _no expected value_ _(none)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :538 `expect` expected _no expected value_ _(none)_
    - :541 `expect` expected _no expected value_ _(none)_
    - :542 `expect` expected _no expected value_ _(none)_
- `countermeasure labels keep the zero-tail and processor scope visible` — e2e/claims.spec.ts:545
    - :549 `toContainText` expected `'Other processors and builds require their own evidence'` _(literal)_
    - :550 `toHaveText` expected `'No modeled step counts yet.'` _(literal)_
    - :553 `toBeVisible` expected _no expected value_ _(none)_
    - :554 `toContainText` expected `'addresses the simulated zero-tail fault'` _(literal)_
    - :555 `toContainText` expected `'needs a completion check and fault testing'` _(literal)_
    - :556 `toHaveText` expected `'No faulty signature collected yet.'` _(literal)_
    - :557 `toHaveCount` expected `1` _(literal)_
    - :560 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (16455 bytes)
- `scripts/challenge-mutations.mjs` (11040 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 28004 bytes):

```markdown
## What It Is

This browser demo explains implementation attacks against ML-KEM and ML-DSA, the post-quantum asymmetric primitives used for key encapsulation and digital signatures. It shows how power leakage, timing variation, rejection-sampling faults, and a loop-abort fault on nonce generation can expose secret-dependent behavior on hardware even when the underlying math remains secure. It opens with a collapsible **"Zero to lattice in 60 seconds"** on-ramp (what a lattice is, why the secret lives in a polynomial coefficient, and how the NTT breaks multiplication into 128 quadratic products for ML-KEM and 256 scalar products for ML-DSA) plus a 30-second "simplest possible leak" warm-up, so a newcomer has a mental model of the object under attack before the math starts. Each exhibit then opens with a plain-language primer for the load-bearing terms (NTT, butterfly, Hamming weight, side-channel) and an "attacker story", and the four attacks are laid out as an ordered tour (power → fault → timing → loop-abort fault) with progressive disclosure so complexity layers instead of dumping. In Attack 1 the power trace is drawn with the noise-free Hamming-weight signal overlaid, and hovering a sample lights up the exact butterfly card whose Hamming weight produced it. The overlay shows how the simulator builds its synthetic signal from the Hamming weight of each toy intermediate’s unsigned magnitude. It provides no hardware measurement of how power varies with those values. The demo is simulated and educational, and it does not claim a mathematical break of either standard.

After the four attacks, a **Challenge** panel lets students write the loop-abort attack themselves in Python: the program chooses where the fault stops ExpandMask, receives the faulty signature, and must return the secret polynomial s₁. The page measures how many fresh games the program wins.
```

Full README: https://github.com/systemslibrarian/crypto-lab-lattice-fault/blob/HEAD/README.md

---

## LLL Break

- **slug**: `crypto-lab-lll-break`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lll-break
- **live**: https://systemslibrarian.github.io/crypto-lab-lll-break/
- **commit_sha**: `9eb92e2d522f8aa55912eb4658f5d58eb094112a` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: var(--line-cyan)
- **MISSING FIELDS**: claims, verification

**Name (H1)**: LLL / BKZ  — _read from src/main.ts_

**Subtitle**: Lattice reduction · LWE reduce-and-recover  — _read from src/main.ts_

**Description**: Step through LLL and BKZ basis reduction, then watch them break a toy Learning With Errors instance by surfacing the short (-s, e, ±1) vector from a primal embedding.  — _read from src/main.ts_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day also requires the scale and speed to break real public-key systems. ML-KEM (derived from Kyber) and ML-DSA (derived from Dilithium) use module-lattice problems and aim to stay secure even then. The small ordinary lattices here illustrate the geometry. Their results do not measure the security of either standard.  — _read from src/main.ts_

**Card copy**: Watch lattice reduction (LLL and a toy BKZ) at work, then build, decrypt and break a toy Merkle–Hellman knapsack with Lagarias and Odlyzko's original lattice attack.

**Chips**: LLL · BKZ · Merkle–Hellman · Algorithm SV

**Implements**: Algorithm SV `src/knapsack.ts:689`, LWE `src/bkz.ts:222`, Merkle–Hellman `src/knapsack.ts:271`

**Attacks shown**: Brute force `src/bkz.ts:310`, Lattice reduction `src/bkz.ts:446`

**References**: Dilithium, ECDSA, Falcon, FrodoKEM, Kyber, ML-DSA, ML-KEM, NTRU, RSA

**Standards body**: _none_

**Implementation**: hand-rolled TypeScript LLL/BKZ, LWE, Merkle–Hellman and Lagarias–Odlyzko Algorithm SV teaching implementations

**Spec citations, exactly as written**:

- `10.1007/978-3-642-25385-0_1` — first seen README.md:205 (3×)
- `10.1007/BF01201999` — first seen README.md:228 (3×)
- `10.1007/BF01457454` — first seen README.md:200 (3×)
- `10.1109/TIT.1978.1055927` — first seen README.md:182 (3×)
- `10.1109/TIT.1984.1056964` — first seen README.md:323 (2×)
- `10.1145/2455.2461` — first seen README.md:189 (3×)
- `10.1515/jmc-2015-0016` — first seen README.md:320 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:321 (2×)
- `ASIACRYPT 2011` — first seen README.md:205 (1×)
- `doi.org/10.1007/978-3-642-25385-0_1` — first seen README.md:205 (3×)
- `doi.org/10.1007/BF01201999` — first seen README.md:228 (3×)
- `doi.org/10.1007/BF01457454` — first seen README.md:200 (3×)
- `doi.org/10.1109/TIT.1978.1055927` — first seen README.md:182 (4×)
- `doi.org/10.1109/TIT.1984.1056964` — first seen README.md:323 (2×)
- `doi.org/10.1145/2455.2461` — first seen README.md:189 (4×)
- `doi.org/10.1515/jmc-2015-0016` — first seen README.md:320 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:217 (3×)
- `eprint.iacr.org/2015/046` — first seen README.md:211 (1×)
- `FIPS 203` — first seen README.md:217 (9×)

**README — What Can Go Wrong**:

```text
- **Under-parameterized LWE** — a small dimension `n`, small modulus `q`, or low noise `sigma` lets LLL/BKZ recover the secret quickly. Security comes from the combination of parameters, not any single knob.
- **Mistaking LLL for the real attack** — LLL only guarantees an exponential approximation factor; real cryptanalysis uses BKZ with a large block size `beta`, and cost is measured with a lattice estimator, not one LLL run.
- **Too little noise** — if the error is tiny relative to `q`, the embedded unique-shortest-vector gap is large and even weak reduction finds the secret.
- **Treating a browser toy as an estimator** — production parameter choices need vetted tooling (the lattice estimator, sieving libraries), not a simplified in-browser reducer.
- **Assuming "post-quantum" means "unbreakable"** — lattice schemes are only as strong as their parameters; the lesson here is that bad parameters fall to ordinary classical reduction.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (16942 bytes)
- `scripts/challenge-mutations.mjs` (12257 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/knapsack-mutations.mjs` (16554 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27931 bytes):

```markdown
## What It Is

This demo shows LLL lattice reduction and toy BKZ reduction on Learning With Errors (LWE) embeddings in the browser. It focuses on the attacker workflow: reduce a basis, search for short vectors, and test whether secret recovery is possible at a chosen parameter set. The core problem illustrated is how SVP-approximation quality affects practical LWE attacks. This is a post-quantum cryptography educational model, not a production cryptanalytic tool and not evidence that LLL breaks real Kyber parameters. A sixth exhibit turns the same reducer on a historical target: a toy Merkle-Hellman trapdoor knapsack, where LLL recovers message bits from public data alone, and where the lesson is why NP-completeness never secured the scheme. In the **Challenge**, students write that knapsack attack themselves in Python: they build the lattice basis from a fresh toy key, reduce it with this lab's LLL, read the message bits out of a short row, and measure how often it works.
```

Full README: https://github.com/systemslibrarian/crypto-lab-lll-break/blob/HEAD/README.md

---

## MPCitH Sign

- **slug**: `crypto-lab-mpcith-sign`
- **repo**: https://github.com/systemslibrarian/crypto-lab-mpcith-sign
- **live**: https://systemslibrarian.github.io/crypto-lab-mpcith-sign/
- **commit_sha**: `0d28b0b91be4d987e461edb66032d9f932055530` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES | ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: var(--party-active)
- **MISSING FIELDS**: verification

**Name (H1)**: MPCitH  — _read from src/main.ts_

**Subtitle**: MPC-in-the-Head ZK signatures · Fiat-Shamir · toy PERK  — _read from src/main.ts_

**Description**: Simulates many parties inside one prover, commits to every party's view, then reveals all-but-one so you can watch a witness get proven — and Fiat-Shamir turn that proof into a signature.  — _read from src/main.ts_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day for signatures would mean a quantum computer could forge signatures under real public keys in a practical time. MPCitH builds a signature from a hash function plus one hard problem — syndrome decoding, permuted kernel, MQ — a post-quantum fallback whose assumptions differ from lattice schemes rather than being strictly weaker.  — _read from src/main.ts_

**Card copy**: Build post-quantum signatures by running a secure computation 'in the head': secret shares, SHA-256 commitments, Merkle proofs and Fiat-Shamir challenges, over a toy PERK-style problem.

**Chips**: MPC-in-the-Head · Fiat-Shamir · SHA-256 Commitments · Merkle Proofs

**Implements**: Fiat-Shamir `src/main.ts:447`, Merkle tree `src/sharing.ts:155`, SHA-256 `src/mpcith.ts:160`

**Attacks shown**: Power analysis `src/main.ts:1099`

**References**: AES, Dilithium, Falcon, ML-DSA, NTRU, SHAKE, SLH-DSA, SPHINCS+, UOV

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_12` — first seen README.md:189 (2×)
- `10.1007/3-540-48184-2_32` — first seen README.md:191 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:192 (2×)
- `10.1145/1250790.1250794` — first seen README.md:187 (2×)
- `10.1145/3133956.3133997` — first seen README.md:190 (2×)
- `10.46586/tches.v2021.i4.239-282` — first seen README.md:193 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:188 (2×)
- `CRYPTO ’86` — first seen README.md:189 (2×)
- `CRYPTO ’87` — first seen README.md:191 (2×)
- `doi.org/10.1007/3-540-47721-7_12` — first seen README.md:189 (2×)
- `doi.org/10.1007/3-540-48184-2_32` — first seen README.md:191 (2×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:192 (2×)
- `doi.org/10.1145/1250790.1250794` — first seen README.md:187 (3×)
- `doi.org/10.1145/3133956.3133997` — first seen README.md:190 (2×)
- `doi.org/10.46586/tches.v2021.i4.239-282` — first seen README.md:193 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:188 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen src/main.ts:1190 (1×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen src/main.ts:1192 (1×)
- `doi.org/10.6028/NIST.IR.8610` — first seen README.md:137 (3×)
- `ePrint 2026/2519` — first seen README.md:131 (2×)
- `eprint.iacr.org/2022/1645` — first seen src/student-challenge.ts:107 (1×)
- `eprint.iacr.org/2026/2519` — first seen README.md:131 (2×)
- `FIPS 180-4` — first seen README.md:188 (2×)
- `FIPS 204` — first seen src/main.ts:1190 (1×)
- `FIPS 205` — first seen src/main.ts:1192 (3×)
- `NIST IR 8610` — first seen README.md:137 (3×)

**README — What Can Go Wrong**:

```text
- Large signatures: MPCitH signatures carry per-execution commitment and seed-tree data, so they are far larger than lattice signatures — underestimating this breaks bandwidth budgets.
- Too few repetitions: soundness depends on the number of parallel executions and the challenge space; using too few leaves a forger a non-negligible cheating probability.
- Weak Fiat-Shamir: if the challenge hash does not bind all commitments and public inputs, an attacker can grind the transcript and forge signatures — the classic weak-Fiat-Shamir failure.
- Predictable or reused seeds: the all-but-one opening relies on the unopened view's randomness staying hidden; bad RNG or seed reuse can leak the witness.
- Toy parameters and no constant-time guarantees: this educational code uses small fields and is not side-channel hardened.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:25
    - :25 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:99
    - :99 `toContainText` expected `'Split complete'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:101
    - :101 `toContainText` expected `'MPC views committed'` _(literal)_
- `exhibit 1: the three printed shares XOR back to the printed secret` — e2e/claims.spec.ts:108
    - :127 `toBe` expected `first.secret` _(expression)_
    - :131 `toBe` expected `second.secret` _(expression)_
    - :132 `toBe` expected `first.secret` _(expression)_
    - :133 `toEqual` expected `first.shares` _(expression)_
    - :134 `expect` expected _no expected value_ _(none)_
- `exhibit 2: the shares add up to the typed witness and the outputs add up to b` — e2e/claims.spec.ts:141
    - :148 `toBe` expected `'2a7f'` _(literal)_
    - :150 `toEqual` expected `[0x2a % Q_DEFAULT, 0x7f % Q_DEFAULT]` _(expression)_
    - :151 `expect` expected _no expected value_ _(none)_
    - :154 `toHaveLength` expected `4` _(literal)_
    - :155 `toBe` expected `true` _(expression)_
    - :158 `toEqual` expected `state.witness` _(expression)_
    - :160 `toEqual` expected `state.b` _(expression)_
    - :162 `toContainText` expected `'each party holds one additive share of YOUR witness'` _(literal)_
- `exhibit 2: all-but-one opening accepts, and exactly one view stays sealed` — e2e/claims.spec.ts:165
    - :174 `toEqual` expected `[challenged - 1]` _(expression)_
    - :176 `expect` expected _no expected value_ _(none)_
    - :177 `expect` expected _no expected value_ _(none)_
    - :180 `toContainText` expected `'Verifier accepted'` _(literal)_
    - :184 `toBe` expected `cards.length - 1` _(expression)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :186 `expect` expected _no expected value_ _(none)_
    - :187 `expect` expected _no expected value_ _(none)_
- `exhibit 2 failure paths: each precondition is enforced and named` — e2e/claims.spec.ts:190
    - :195 `toHaveText` expected `'Split, run MPC, and challenge first.'` _(literal)_
    - :200 `toHaveText` expected `'Type a hex secret and Split first.'` _(literal)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :207 `toHaveText` expected `'Party count changed. Run MPC again.'` _(literal)_
    - :209 `toHaveLength` expected `6` _(literal)_
    - :210 `toBe` expected `true` _(expression)_
    - :215 `toHaveText` expected `'Field q changed. Run MPC again.'` _(literal)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :225 `toHaveText` expected `'Secret changed. Split and run MPC again.'` _(literal)_
    - :227 `toEqual` expected `[1, 2]` _(expression)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :230 `toBe` expected `true` _(expression)_
- `partial-view panel: fixed opened shares do not imply an accepted alternate transcript` — e2e/claims.spec.ts:233
    - :244 `toContainText` expected `'the missing one is pinned'` _(literal)_
    - :250 `toEqual` expected `published.map((value, i) => mod(value - sumRevealed[i]!, Q_DEFAULT))` _(expression)_
    - :254 `toHaveCount` expected `3` _(literal)_
    - :255 `toHaveCount` expected `1` _(literal)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :265 `toEqual` expected `required` _(expression)_
    - :280 `toEqual` expected `trueShare` _(expression)_
    - :281 `toEqual` expected `required` _(expression)_
    - :282 `toBe` expected `true` _(expression)_
    - :287 `toHaveText` expected `'Δ = 7'` _(literal)_
    - :289 `toBe` expected `mod(trueShare[0]! + 7, Q_DEFAULT)` _(expression)_
    - :290 `toEqual` expected `trueShare.slice(1)` _(expression)_
    - :291 `toEqual` expected `required` _(expression)_
    - :292 `toBe` expected `false` _(expression)_
    - :293 `toBe` expected `'unchanged'` _(literal)_
    - :295 `toBe` expected `openedBefore` _(expression)_
    - :296 `toEqual` expected `published` _(expression)_
    - :297 `toContainText` expected `'not regenerated'` _(literal)_
    - :298 `toContainText` expected `'not a zero-knowledge simulation proof'` _(literal)_
    - :299 `toContainText` expected `'identical transcript you already accepted'` _(literal)_
    - :319 `expect` expected _no expected value_ _(none)_
- `cheating prover: the tally adds up and the acceptance rate tracks (1/N)^tau` — e2e/claims.spec.ts:329
    - :338 `toContainText` expected `'forgery attempts', { timeout: 60_000 }` _(expression)_
    - :341 `toBe` expected `100` _(literal)_
    - :343 `toBe` expected `first.trials` _(expression)_
    - :344 `toBeCloseTo` expected `(first.slipped / first.trials) * 100, 1` _(expression)_
    - :345 `toBeCloseTo` expected `25, 4` _(expression)_
    - :347 `expect` expected _no expected value_ _(none)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :354 `toContainText` expected `'${101 + i} forgery attempts', {` _(expression)_
    - :361 `toBe` expected `''` _(literal)_
    - :362 `toMatch` expected `/round \d+/` _(regex)_
    - :366 `toHaveText` expected `''` _(literal)_
    - :371 `toHaveText` expected `'8'` _(literal)_
    - :373 `toContainText` expected `'forgery attempts', { timeout: 60_000 }` _(expression)_
    - :376 `toContainText` expected `'${i + 2} forgery attempts', {` _(expression)_
    - :382 `toBe` expected `10` _(literal)_
    - :383 `toBe` expected `hard.trials` _(expression)_
    - :384 `expect` expected _no expected value_ _(none)_
    - :385 `toBe` expected `0` _(literal)_
    - :386 `toBe` expected `hard.trials` _(expression)_
    - :387 `toBe` expected `0` _(literal)_
- `fiat-shamir: the challenge binds the message, and changing it moves the hidden parties` — e2e/claims.spec.ts:401
    - :407 `toContainText` expected `'Challenge = SHA-256(message ‖ commitments)'` _(literal)_
    - :410 `toHaveLength` expected `4` _(literal)_
    - :412 `expect` expected _no expected value_ _(none)_
    - :413 `expect` expected _no expected value_ _(none)_
    - :420 `expect` expected _no expected value_ _(none)_
    - :421 `toHaveLength` expected `firstHidden.length` _(expression)_
    - :422 `expect` expected _no expected value_ _(none)_
    - :425 `toContainText` expected `'Message changed'` _(literal)_
    - :429 `toBe` expected `'${messages[1]} *'` _(expression)_
    - :430 `toBe` expected `before` _(expression)_
    - :431 `toBe` expected `before` _(expression)_
    - :433 `expect` expected _no expected value_ _(none)_
    - :437 `toHaveLength` expected `firstHidden.length` _(expression)_
    - :441 `toBe` expected `round + 1` _(expression)_
    - :442 `toBe` expected `firstHidden[round]` _(expression)_
    - :443 `toBe` expected _no expected value_ _(none)_
    - :448 `toEqual` expected `firstHidden` _(expression)_
- `sign this round: the threaded signature carries Exhibit 2 exact statement` — e2e/claims.spec.ts:451
    - :458 `expect` expected _no expected value_ _(none)_
    - :461 `toBeVisible` expected _no expected value_ _(none)_
    - :465 `expect` expected _no expected value_ _(none)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `toBe` expected `published.secret` _(expression)_
    - :468 `toBe` expected `6` _(literal)_
    - :471 `toEqual` expected `published.b` _(expression)_
    - :472 `toEqual` expected `published.b` _(expression)_
    - :476 `toBe` expected `5` _(literal)_
    - :480 `toHaveLength` expected `tau` _(expression)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :486 `toEqual` expected `bannerParties` _(expression)_
- `toy PERK: pi is a real rearrangement of y into x, and the signature verifies` — e2e/claims.spec.ts:493
    - :501 `toContainText` expected `'Generate keypair and signature first.'` _(literal)_
    - :504 `toContainText` expected `'Keypair generated'` _(literal)_
    - :522 `toHaveLength` expected `8` _(literal)_
    - :523 `toHaveLength` expected `8` _(literal)_
    - :524 `toBe` expected `true` _(expression)_
    - :525 `expect` expected _no expected value_ _(none)_
    - :526 `toEqual` expected _no expected value_ _(none)_
    - :530 `toMatch` expected `/H·x = b lands on the public target \[[\d, ]+\] ✓/` _(regex)_
    - :536 `toBe` expected `true` _(expression)_
    - :537 `toEqual` expected `[0, 1, 2, 3, 4, 5, 6, 7]` _(expression)_
    - :539 `toBe` expected _no expected value_ _(none)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :546 `toContainText` expected `'VALID signature.'` _(literal)_
    - :547 `toContainText` expected `'INVALID'` _(literal)_
    - :549 `toContainText` expected `'VALID signature.'` _(literal)_
    - :557 `toBe` expected `total` _(expression)_
- `research note is visible and preserves the attack-model limits` — e2e/claims.spec.ts:560
    - :563 `toBeVisible` expected _no expected value_ _(none)_
    - :564 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/2519'` _(expression)_
    - :565 `toContainText` expected `'preprint'` _(literal)_
    - :566 `toContainText` expected `'power-leakage observations'` _(literal)_
    - :567 `toContainText` expected `'neither FAEST nor SDitH'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (17968 bytes)
- `scripts/challenge-mutations.mjs` (11579 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19247 bytes):

```markdown
## What It Is

This demo implements MPC-in-the-Head signatures using additive secret sharing,
SHA-256 commitments, Merkle proofs, and the Fiat-Shamir transform for
non-interactive signing. It demonstrates a toy linear relation proof for
knowledge of a witness x where A*x = b (mod q), plus a toy PERK-style
permutation witness flow. The secret you type is threaded through the whole
round: each byte becomes a coordinate of the witness x, a fresh public matrix A
is drawn, and b = A*x is published — so the party cards share *your* witness,
never a discarded one. The exhibit is honest about its simplification: an
expandable note names this as the **linear special case** (parties only apply
A*share and the outputs sum to b purely by linearity — no interaction, no
correlated randomness) and explains that real MPCitH earns its name on
*nonlinear* relations, where seed trees and correlated randomness enter. A
partial-view illustration shows that the sealed party's output is pinned by
b − Σ(revealed outputs). The slider edits a candidate hidden share while keeping
opened-share bytes fixed; arbitrary coordinate changes generally fail the same
public statement. Only kernel-direction edits preserve A*x=b, and even those do
not preserve the original committed share bytes automatically. Commitments and
the Merkle root are not regenerated, so this is not the same accepted transcript
or a zero-knowledge simulation proof. The public toy linear statement can itself
determine a witness. A **Sign this round** button carries the
exact secret, N, A and b into the Fiat-Shamir exhibit, so the same statement
is signed with fresh committed rounds alongside the interactive round. A cheating-prover
sandbox drives the soundness bound (1 - 1/N) and (1/N)^tau live, and PERK is
framed as the *same wrapper around a different hard problem* (permuted kernel),
shown as an actual rearrangement of y into x. The algorithm family is
post-quantum and zero-knowledge oriented, with signature security tied to hash
commitments and the hardness of the underlying statement relation. It is an
educational model, not a production cryptographic implementation.

In the **Challenge**, students write the cheating prover themselves in Python and measure how
often the verifier accepts a false claim.
```

Full README: https://github.com/systemslibrarian/crypto-lab-mpcith-sign/blob/HEAD/README.md

---

## Dilithium Reject

- **slug**: `crypto-lab-dilithium-reject`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dilithium-reject
- **live**: https://systemslibrarian.github.io/crypto-lab-dilithium-reject/
- **commit_sha**: `f65dabc5a0771708637a16b030aff7762e499aba` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: var(--cyan)
- **MISSING FIELDS**: verification

**Name (H1)**: ML-DSA Rejection Sampling  — _read from src/main.ts_

**Subtitle**: Fiat-Shamir with Aborts · FIPS 204 signing  — _read from src/main.ts_

**Description**: Watch ML-DSA-65 sign for real, iteration by iteration, as each candidate is accepted or rejected against the four norm-bound checks.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant one may be too small or slow for Q-Day, when it could forge signatures for deployed keys such as RSA. ML-DSA runs on ordinary computers and aims to resist such forgeries. Signing uses a private key and verification uses the public key. Rejection sampling removes secret-dependent bias from candidate responses before publication. Retries make signing time variable, but timing variation alone does not demonstrate private-key leakage. Implementations must protect intermediate computations as well as follow the signing rules.  — _read from src/main.ts_

**Card copy**: Watch ML-DSA throw away and retry signatures that would leak information about the key: live acceptance histograms, why each attempt was rejected, and the signing-time cost that keeps lattice signatures secure.

**Chips**: ML-DSA · Rejection Sampling · FIPS 204 · Timing Tradeoffs

**Implements**: ML-DSA `src/mldsa-primitives.ts:6`, NTT `src/real-sign.ts:164`, SHA-256 `src/mldsa-primitives.ts:74`, SHAKE `src/real-sign.ts:25`

**Attacks shown**: Factoring `src/main.ts:304`, Side-channel (unspecified) `src/main.ts:114`, Timing side-channel `src/main.ts:114`

**Comment-only (named in code comments, not executed)**: Dilithium `src/real-sign.ts:213`, Fiat-Shamir `src/real-timing.ts:6`, Message-Locked Encryption `src/main.ts:427`

**References**: Dilithium, ECDSA, Ed25519, Falcon, Fiat-Shamir, Kyber, LMS, ML-KEM, P-256, SHA-3, SLH-DSA, SPHINCS+

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/11761679_17` — first seen README.md:177 (1×)
- `10.1007/3-540-68697-5_9` — first seen README.md:178 (1×)
- `10.1007/978-3-642-10366-7_35` — first seen README.md:175 (1×)
- `10.46586/tches.v2025.i4.817-847` — first seen README.md:179 (1×)
- `10.6028/NIST.FIPS.202` — first seen README.md:180 (1×)
- `10.6028/NIST.FIPS.204` — first seen README.md:176 (1×)
- `ASIACRYPT 2009` — first seen README.md:72 (2×)
- `doi.org/10.1007/11761679_17` — first seen README.md:177 (1×)
- `doi.org/10.1007/3-540-68697-5_9` — first seen README.md:178 (1×)
- `doi.org/10.1007/978-3-642-10366-7_35` — first seen README.md:175 (3×)
- `doi.org/10.46586/tches.v2025.i4.817-847` — first seen README.md:179 (1×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen src/main.ts:246 (1×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:180 (1×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:176 (3×)
- `ePrint 2026/2456` — first seen README.md:109 (1×)
- `eprint.iacr.org/2026/2456` — first seen README.md:109 (3×)
- `FIPS 186-5` — first seen src/main.ts:246 (1×)
- `FIPS 202` — first seen README.md:180 (1×)
- `FIPS 204` — first seen README.md:7 (37×)
- `RFC 8032` — first seen src/main.ts:246 (1×)
- `rfc3279` — first seen src/main.ts:254 (1×)
- `rfc7518` — first seen src/main.ts:254 (1×)
- `rfc8032` — first seen src/main.ts:246 (1×)

**README — What Can Go Wrong**:

```text
- Variable signing time can become a side-channel if deployment hardening is weak.
- Worst-case retries matter operationally; FIPS 204 permits bounded loops with failure return.
- Rejection-loop timing is not the only leak source; arithmetic and memory access patterns also matter.
- Deterministic mode has reproducibility benefits but different timing-privacy tradeoffs.
- Different ML-DSA parameter sets shift acceptance distributions; the histogram preset selector illustrates this.
```

**Claims tested** (e2e/claims.spec.ts, 21 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:81
    - :81 `toContainText` expected `'Accepted on iteration', { timeout: HEAVY }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:84
    - :84 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `toContainText` expected `'Batch complete', { timeout: HEAVY }` _(expression)_
- `the summary’s accepted iteration equals the number of candidate cards it drew` — e2e/claims.spec.ts:104
    - :111 `toBe` expected `accepted - 1` _(expression)_
    - :113 `toHaveCount` expected `accepted, { timeout: HEAVY }` _(expression)_
    - :114 `toHaveClass` expected `/(^|\s)accepted(\s|$)/` _(regex)_
    - :115 `toHaveText` expected `'ACCEPTED'` _(literal)_
    - :117 `toHaveClass` expected `/(^|\s)rejected(\s|$)/` _(regex)_
    - :118 `toHaveText` expected `/^REJECTED · \S+/` _(regex)_
    - :122 `expect` expected _no expected value_ _(none)_
    - :128 `toHaveLength` expected `accepted` _(expression)_
    - :129 `expect` expected _no expected value_ _(none)_
- `every rejected candidate fails the specific check its stated reason names` — e2e/claims.spec.ts:132
    - :148 `toHaveCount` expected `accepted, { timeout: HEAVY }` _(expression)_
    - :151 `expect` expected _no expected value_ _(none)_
    - :169 `toHaveLength` expected `4` _(literal)_
    - :171 `toBe` expected `'PASS'` _(literal)_
    - :172 `expect` expected _no expected value_ _(none)_
    - :179 `expect` expected _no expected value_ _(none)_
    - :180 `toBe` expected `'REJECTED · ${reason}'` _(expression)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :186 `toBe` expected `'FAIL'` _(literal)_
    - :187 `expect` expected _no expected value_ _(none)_
    - :189 `expect` expected _no expected value_ _(none)_
    - :195 `expect` expected _no expected value_ _(none)_
- `stepping through a trace ends on the same accepted iteration the feed shows` — e2e/claims.spec.ts:200
    - :206 `toHaveCount` expected `1, { timeout: HEAVY }` _(expression)_
    - :211 `toContainText` expected _no expected value_ _(none)_
    - :215 `toHaveCount` expected `i + 2, { timeout: HEAVY }` _(expression)_
    - :220 `expect` expected _no expected value_ _(none)_
    - :222 `toBe` expected `total - 1` _(expression)_
    - :223 `toHaveCount` expected `total` _(expression)_
    - :224 `expect` expected _no expected value_ _(none)_
- `flipping one bit of a real signature makes untouched noble ML-DSA reject it` — e2e/claims.spec.ts:231
    - :237 `toBeVisible` expected _no expected value_ _(none)_
    - :238 `toHaveText` expected `'original signature verifies ✓'` _(literal)_
    - :239 `toHaveClass` expected `/(^|\s)ok(\s|$)/` _(regex)_
    - :248 `expect` expected _no expected value_ _(none)_
    - :249 `toBe` expected `'✗ no'` _(literal)_
    - :250 `toHaveClass` expected `/(^|\s)bad(\s|$)/` _(regex)_
    - :255 `toHaveText` expected `'original signature verifies ✓'` _(literal)_
    - :256 `toHaveClass` expected `/(^|\s)ok(\s|$)/` _(regex)_
    - :258 `expect` expected _no expected value_ _(none)_
- `the histogram stats are all reconstructible from the histogram itself` — e2e/claims.spec.ts:265
    - :275 `toBe` expected `100` _(literal)_
    - :276 `toBe` expected `totalRuns` _(expression)_
    - :280 `expect` expected _no expected value_ _(none)_
    - :281 `expect` expected _no expected value_ _(none)_
    - :282 `toBeCloseTo` expected `(100 * r.count) / totalRuns, 1` _(expression)_
    - :290 `toBeCloseTo` expected `mean, 2` _(expression)_
    - :291 `toBeCloseTo` expected `quantile(sample, 0.5), 2` _(expression)_
    - :292 `toBeCloseTo` expected `quantile(sample, 0.9), 2` _(expression)_
    - :293 `toBeCloseTo` expected `quantile(sample, 0.99), 2` _(expression)_
    - :294 `toBe` expected `Math.max(...sample)` _(expression)_
    - :300 `toBeCloseTo` expected `pHat, 3` _(expression)_
    - :301 `toBeCloseTo` expected `1 / pHat, 2` _(expression)_
    - :302 `toBe` expected `'real signing loop'` _(literal)_
    - :303 `toBe` expected `'ML-DSA-65'` _(literal)_
    - :308 `toBeCloseTo` expected `observedTail, 2` _(expression)_
    - :309 `toBeCloseTo` expected `100 * (1 - pHat) ** tailK, 2` _(expression)_
    - :313 `expect` expected _no expected value_ _(none)_
    - :314 `toBeCloseTo` expected `mean, 2` _(expression)_
    - :315 `toBeCloseTo` expected `quantile(sample, 0.5), 2` _(expression)_
    - :316 `toBe` expected `Math.max(...sample)` _(expression)_
    - :317 `toBeCloseTo` expected `pHat, 3` _(expression)_
    - :321 `toBeCloseTo` expected `1 / pHat, 1` _(expression)_
- `the rejection breakdown accounts for exactly the rejections the histogram implies` — e2e/claims.spec.ts:324
    - :334 `toBe` expected `impliedRejections` _(expression)_
    - :339 `toHaveLength` expected `4` _(literal)_
    - :341 `expect` expected _no expected value_ _(none)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :348 `toBeCloseTo` expected `100, 0` _(expression)_
    - :351 `expect` expected _no expected value_ _(none)_
- `clicking a histogram bar loads a trace of exactly that many iterations` — e2e/claims.spec.ts:354
    - :361 `toHaveCount` expected `target, { timeout: HEAVY }` _(expression)_
    - :366 `toMatch` expected _no expected value_ _(none)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :372 `toHaveClass` expected `/(^|\s)accepted(\s|$)/` _(regex)_
    - :373 `toHaveClass` expected `/(^|\s)rejected(\s|$)/` _(regex)_
- `the exploratory slider drives the geometric arithmetic the page displays` — e2e/claims.spec.ts:376
    - :384 `toHaveText` expected _no expected value_ _(none)_
    - :389 `toBe` expected `'simulation (custom p)'` _(literal)_
    - :390 `toBe` expected `0` _(literal)_
    - :391 `toBeCloseTo` expected `p, 2` _(expression)_
    - :392 `toBeCloseTo` expected `1 / p, 2` _(expression)_
    - :393 `toBeCloseTo` expected `100 * (1 - p) ** 8, 2` _(expression)_
    - :394 `toContainText` expected _no expected value_ _(none)_
- `switching preset discards the previous preset’s sample` — e2e/claims.spec.ts:400
    - :404 `toBe` expected `100` _(literal)_
    - :408 `toBe` expected `'ML-DSA-87'` _(literal)_
    - :409 `toBe` expected `0` _(literal)_
    - :410 `toBe` expected `''` _(literal)_
    - :414 `toBe` expected `100` _(literal)_
    - :415 `toBe` expected `'ML-DSA-87'` _(literal)_
- `the measured timing stats are ordered and the spread is max − min` — e2e/claims.spec.ts:422
    - :426 `toContainText` expected `'Done:', { timeout: HEAVY }` _(expression)_
    - :427 `toHaveText` expected `'Done: 2,000 real signatures timed.'` _(literal)_
    - :431 `toBe` expected `2000` _(literal)_
    - :432 `expect` expected _no expected value_ _(none)_
    - :433 `expect` expected _no expected value_ _(none)_
    - :434 `expect` expected _no expected value_ _(none)_
    - :435 `expect` expected _no expected value_ _(none)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :437 `expect` expected _no expected value_ _(none)_
    - :438 `toBeCloseTo` expected `v('Max') - v('Min'), 2` _(expression)_
    - :442 `expect` expected _no expected value_ _(none)_
    - :446 `toBe` expected `2000` _(literal)_
    - :447 `toBeCloseTo` expected `v('Mean'), 2` _(expression)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :462 `expect` expected _no expected value_ _(none)_
    - :463 `expect` expected _no expected value_ _(none)_
- `the KS verdict on real keys follows from the statistic and threshold beside it` — e2e/claims.spec.ts:471
    - :475 `toContainText` expected `'Result:', { timeout: HEAVY }` _(expression)_
    - :483 `toBe` expected `statistic > critical` _(expression)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :487 `expect` expected _no expected value_ _(none)_
    - :492 `toBeCloseTo` expected `statistic, 3` _(expression)_
    - :493 `toHaveText` expected `'KS = ${statistic.toFixed(3)}'` _(expression)_
    - :494 `toHaveCount` expected `1` _(literal)_
    - :495 `toHaveCount` expected `1` _(literal)_
- `the leaky positive control is detected, named, and scored against the guess` — e2e/claims.spec.ts:498
    - :503 `toBeVisible` expected `{ timeout: HEAVY }` _(expression)_
    - :507 `expect` expected _no expected value_ _(none)_
    - :508 `expect` expected _no expected value_ _(none)_
    - :514 `toBeVisible` expected _no expected value_ _(none)_
    - :517 `expect` expected _no expected value_ _(none)_
    - :521 `toBe` expected `true` _(expression)_
    - :522 `toHaveClass` expected `new RegExp('(^|\\s)${guessedRight ? 'ok' : 'bad'}(\\s|$)')` _(expression)_
    - :526 `expect` expected _no expected value_ _(none)_
    - :527 `expect` expected _no expected value_ _(none)_
    - :532 `toBe` expected `statistic > critical` _(expression)_
    - :533 `toBe` expected `true` _(expression)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :537 `toBeHidden` expected _no expected value_ _(none)_
- `a seeded run replays the identical real trace, and a different seed does not` — e2e/claims.spec.ts:544
    - :548 `toBeVisible` expected _no expected value_ _(none)_
    - :551 `toHaveCount` expected `first, { timeout: HEAVY }` _(expression)_
    - :553 `expect` expected _no expected value_ _(none)_
    - :559 `toHaveCount` expected `second, { timeout: HEAVY }` _(expression)_
    - :560 `toBe` expected `first` _(expression)_
    - :561 `toEqual` expected `traceA` _(expression)_
    - :567 `toHaveCount` expected `third, { timeout: HEAVY }` _(expression)_
    - :568 `toEqual` expected `traceA` _(expression)_
- `a shared link restores the state it encodes and replays the same trace` — e2e/claims.spec.ts:571
    - :575 `toHaveValue` expected `'shared-link-message'` _(literal)_
    - :576 `toBeChecked` expected _no expected value_ _(none)_
    - :577 `toHaveValue` expected `'7'` _(literal)_
    - :578 `toHaveValue` expected `'ML-DSA-87'` _(literal)_
    - :581 `expect` expected _no expected value_ _(none)_
    - :582 `expect` expected _no expected value_ _(none)_
    - :583 `toHaveCount` expected `accepted, { timeout: HEAVY }` _(expression)_
    - :589 `toHaveCount` expected `again, { timeout: HEAVY }` _(expression)_
    - :590 `toBe` expected `accepted` _(expression)_
    - :591 `toEqual` expected `trace` _(expression)_
- `each per-check example reports a freshly measured value from the real signing loop` — e2e/claims.spec.ts:594
    - :606 `toContainText` expected `'Fresh real ML-DSA-65 signature', { timeout: HEAVY }` _(expression)_
    - :616 `toBe` expected `passes ? 'PASS' : 'REJECT'` _(expression)_
- `replaying an empty message keeps its trace and refuses invalid seeds` — e2e/claims.spec.ts:620
    - :630 `toContainText` expected `'copied'` _(literal)_
    - :633 `toHaveValue` expected `''` _(literal)_
    - :635 `toEqual` expected `original` _(expression)_
    - :638 `toContainText` expected `'whole-number'` _(literal)_
    - :639 `toBeDisabled` expected _no expected value_ _(none)_
    - :640 `toBeDisabled` expected _no expected value_ _(none)_
    - :641 `toBeDisabled` expected _no expected value_ _(none)_
    - :642 `toBeHidden` expected _no expected value_ _(none)_
    - :645 `toBeEnabled` expected _no expected value_ _(none)_
    - :647 `toBeDisabled` expected _no expected value_ _(none)_
    - :648 `toBeEnabled` expected _no expected value_ _(none)_
    - :650 `toBeEnabled` expected _no expected value_ _(none)_
- `the signature comparison describes signing structure separately from timing leakage` — e2e/claims.spec.ts:653
    - :658 `toBeVisible` expected _no expected value_ _(none)_
    - :659 `toContainText` expected `'No ML-DSA-style rejection loop'` _(literal)_
    - :661 `toContainText` expected `'randomized signing retries'` _(literal)_
    - :662 `toContainText` expected `'deterministic signing reports failure'` _(literal)_
    - :663 `toBeVisible` expected _no expected value_ _(none)_
    - :664 `toBeVisible` expected _no expected value_ _(none)_
    - :665 `toContainText` expected `'7,856 B'` _(literal)_
    - :666 `toContainText` expected `'666 B padded; compressed length varies'` _(literal)_
    - :667 `toContainText` expected `'Runtime and timing leakage depend on the implementation.'` _(literal)_
    - :672 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15151 bytes)
- `scripts/challenge-mutations.mjs` (11759 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22062 bytes):

```markdown
[![CI](https://github.com/systemslibrarian/crypto-lab-dilithium-reject/actions/workflows/ci.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-dilithium-reject/actions/workflows/ci.yml)
```

Full README: https://github.com/systemslibrarian/crypto-lab-dilithium-reject/blob/HEAD/README.md

---

## Harvest Timeline

- **slug**: `crypto-lab-harvest-timeline`
- **repo**: https://github.com/systemslibrarian/crypto-lab-harvest-timeline
- **live**: https://systemslibrarian.github.io/crypto-lab-harvest-timeline/
- **commit_sha**: `a14f1892cd2591eb690de4f06da8d0fb1c0d7221` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | PRIVACY  ·  **level**: intermediate  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: HNDL Timeline  — _read from src/main.ts_

**Subtitle**: Mosca Inequality · X + Y > Z · Harvest-Now-Decrypt-Later  — _read from src/main.ts_

**Description**: Explore a data asset's shelf life, PQC migration time and an assumed CRQC arrival. The Mosca Inequality produces a timing-model result for the selected scenario, not an assessment of current algorithm security.  — _read from src/main.ts_

**Why it matters**: An adversary can record encrypted traffic now for a possible future quantum attack. Governments and browsers are also accelerating migration today. Use the timing model alongside current policy and advisories; its assumed dates do not set an official deadline.  — _read from src/main.ts_

**Card copy**: Explore assumed quantum timelines, data lifetimes and migration delays. Keep scenario calculations separate from current security assessments and the December 2026 policy and advisory sources.

**Chips**: Mosca Inequality · CRQC Scenarios · Cost of Delay · PQC Migration

**Implements**: AES `src/rekey.ts:197`, AES-GCM `src/rekey.ts:215`, RSA `src/rekey.ts:101`, SHA-256 `src/rekey.ts:198`

**Attacks shown**: Factoring `src/main.ts:1833`

**Comment-only (named in code comments, not executed)**: Floyd cycle finding `src/rekey.ts:134`

**References**: Argon2, Diffie-Hellman, Dilithium, Double Ratchet, ECDH, ECDSA, Ed25519, Grover's algorithm, Kyber, LMS, LWE, ML-DSA, ML-KEM, MLS, Miller–Rabin, P-256, P-384, PQXDH, Pairing, SHA-384, SLH-DSA, Shor's algorithm, TLS 1.3, X25519, XMSS

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/msp.2018.3761723` — first seen README.md:247 (2×)
- `10.1137/s0097539795293172` — first seen README.md:248 (2×)
- `10.1145/237814.237866` — first seen README.md:250 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:254 (2×)
- `10.48550/arxiv.2505.15917` — first seen README.md:249 (2×)
- `10.48550/arxiv.2603.01091` — first seen README.md:251 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:253 (2×)
- `10.6028/NIST.IR.8547` — first seen README.md:252 (2×)
- `doi.org/10.1109/msp.2018.3761723` — first seen README.md:247 (3×)
- `doi.org/10.1137/s0097539795293172` — first seen README.md:248 (2×)
- `doi.org/10.1145/237814.237866` — first seen README.md:250 (2×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:254 (2×)
- `doi.org/10.48550/arxiv.2505.15917` — first seen README.md:249 (2×)
- `doi.org/10.48550/arxiv.2603.01091` — first seen README.md:251 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:253 (2×)
- `doi.org/10.6028/NIST.IR.8547` — first seen README.md:252 (3×)
- `FIPS 203` — first seen README.md:11 (10×)
- `FIPS 204` — first seen README.md:11 (6×)
- `FIPS 205` — first seen README.md:176 (3×)
- `NIST IR 8547` — first seen README.md:11 (10×)
- `NIST SP 800-208` — first seen src/main.ts:2152 (1×)
- `RFC 8391` — first seen src/main.ts:2151 (2×)
- `rfc3207` — first seen src/main.ts:1630 (1×)
- `rfc8461` — first seen src/main.ts:1630 (1×)
- `SP 800-56C` — first seen README.md:235 (2×)

**README — What Can Go Wrong**:

```text
- **CRQC estimates are uncertain.** The 2024 GRI survey gives ranges (~19–34% at 10 years, not point estimates), and averaging coarse likelihood bands is itself a simplification the report warns about. The aggressive scenario assumes breakthroughs that might not happen. The pessimistic assumes engineering bottlenecks that might be solved.
- **Data sensitivity lifetimes vary.** "30 years for medical records" is typical but specific records may be shorter or longer. Regulatory minimums are floors, not averages.
- **Migration times are estimates.** Actual migration time depends heavily on organizational maturity, vendor support, and crypto-agility. 5 years for a small org could be 2 with good architecture or 10 with legacy constraints.
- **Mosca Inequality is a planning tool, not a proof.** Satisfying the inequality doesn't guarantee safety — implementation vulnerabilities (like KyberSlash) could still leak data even with quantum-safe algorithms.
- **Simplifications.** Real organizations have thousands of cryptographic dependencies, complex migration sequencing, and technical debt. This tool gives first-order estimates.
- **Regulatory changes.** CNSA 2.0, NIS2, and other frameworks may update their timelines. "By 2030" or "by 2035" dates are current as of 2025–2026 but subject to political change.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `HNDL choices and profiles show confidentiality risk, not signature decryption` — e2e/claims.spec.ts:3
    - :6 `toContainText` expected `'forge future signatures'` _(literal)_
    - :7 `toContainText` expected `'cannot decrypt stored data'` _(literal)_
    - :8 `toContainText` expected `'final report (27 October 2026)'` _(literal)_
    - :9 `toHaveAttribute` expected `'href', 'https://csrc.nist.gov/pubs/ir/8547/final'` _(expression)_
    - :12 `expect` expected _no expected value_ _(none)_
    - :14 `expect` expected _no expected value_ _(none)_
    - :18 `toContainText` expected `'potential decryption'` _(literal)_
    - :20 `toContainText` expected `'RISK: NONE'` _(literal)_
    - :21 `toContainText` expected `'NIST currently permits AES-128'` _(literal)_
    - :22 `toContainText` expected `'potential decryption'` _(literal)_
    - :24 `toContainText` expected `'not an AES decryption probability'` _(literal)_
    - :25 `toBeVisible` expected _no expected value_ _(none)_
    - :27 `toContainText` expected `'ECDSA-P256 + AES-256'` _(literal)_
    - :28 `toContainText` expected `'Ed25519 + AES-256'` _(literal)_
- `the cost-of-delay headline agrees with its own table` — e2e/claims.spec.ts:37
    - :51 `toBeVisible` expected _no expected value_ _(none)_
    - :74 `toBe` expected `true` _(expression)_
    - :75 `toBe` expected `true` _(expression)_
    - :78 `toBe` expected `true` _(expression)_
    - :81 `toBe` expected `true` _(expression)_
    - :82 `toBe` expected `true` _(expression)_
    - :85 `toBe` expected `true` _(expression)_
    - :86 `toBe` expected `false` _(expression)_
    - :96 `toBe` expected `1` _(literal)_
- `the messaging recommendation names protocols Signal has published, with their dates` — e2e/claims.spec.ts:116
    - :121 `expect` expected _no expected value_ _(none)_
    - :127 `expect` expected _no expected value_ _(none)_
    - :128 `expect` expected _no expected value_ _(none)_
    - :129 `expect` expected _no expected value_ _(none)_
    - :132 `expect` expected _no expected value_ _(none)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :142 `toHaveCount` expected `0` _(literal)_
- `the ML-KEM verdict says "practical" and does not promise no migration` — e2e/claims.spec.ts:156
    - :159 `toContainText` expected `'No known practical quantum attack'` _(literal)_
    - :160 `toContainText` expected `'crypto-agile'` _(literal)_
    - :161 `toContainText` expected `'No migration needed'` _(literal)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :167 `toContainText` expected `'not practical for the parameter sets of ML-KEM and ML-DSA'` _(literal)_
- `NIST / NSA guidance note (December 2026)` — e2e/claims.spec.ts:207
    - :211 `toHaveCount` expected `1` _(literal)_
- `(a) cites both official sources` — e2e/claims.spec.ts:215
    - :217 `expect` expected _no expected value_ _(none)_
    - :218 `expect` expected _no expected value_ _(none)_
    - :220 `toEqual` expected `[NIST_URL, NSA_URL]` _(expression)_
    - :221 `toMatch` expected `/utm_|opencryptology/` _(regex)_
- `(b) carries the classification` — e2e/claims.spec.ts:224
    - :225 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats: no IR 8547 amendment, no new deadline, NSS kept separate` — e2e/claims.spec.ts:228
    - :231 `expect` expected _no expected value_ _(none)_
    - :233 `toMatch` expected `/amend(s|ed|ing)? IR 8547/i` _(regex)_
    - :236 `expect` expected _no expected value_ _(none)_
    - :238 `toMatch` expected `/advises an immediate|immediate (CNSA 2\.0 )?transition|National Security Systems only/i` _(regex)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:241
    - :244 `toBe` expected `false` _(expression)_
- `extra: the note contains no date other than the two statement dates` — e2e/claims.spec.ts:248
    - :249 `toEqual` expected `[]` _(expression)_
- `(e) lab outputs are unchanged apart from the note` — e2e/claims.spec.ts:252
    - :261 `toBeVisible` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :263 `toHaveCount` expected `references.length` _(expression)_
    - :266 `toHaveAttribute` expected `'href', 'https://doi.org/${reference.doi}'` _(expression)_
    - :267 `toHaveText` expected `'doi:${reference.doi}'` _(expression)_
    - :268 `toBe` expected _no expected value_ _(none)_
    - :273 `toHaveText` expected `'Curve status sources'` _(literal)_
    - :278 `toBeVisible` expected _no expected value_ _(none)_
    - :288 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :297 `toBe` expected `baseline.sha256` _(expression)_
    - :304 `toBe` expected `baseline.textContentSha256` _(expression)_
- `(f) README carries the same citations, label and caveats` — e2e/claims.spec.ts:307
    - :310 `expect` expected _no expected value_ _(none)_
    - :312 `expect` expected _no expected value_ _(none)_
    - :313 `expect` expected _no expected value_ _(none)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `toEqual` expected `[]` _(expression)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :321 `toMatch` expected `/advises an immediate|immediate (CNSA 2\.0 )?transition|National Security Systems only/i` _(regex)_
- `the served calculator fallback describes a schedule shortfall and its exposure conditions` — e2e/claims.spec.ts:325
    - :327 `toBe` expected `true` _(expression)_
    - :330 `expect` expected _no expected value_ _(none)_
    - :331 `expect` expected _no expected value_ _(none)_
    - :332 `expect` expected _no expected value_ _(none)_
    - :333 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1961 bytes)
- `scripts/challenge-mutations.mjs` (1704 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 35029 bytes):

```markdown
[![Deploy](https://github.com/systemslibrarian/crypto-lab-harvest-timeline/actions/workflows/deploy.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-harvest-timeline/actions/workflows/deploy.yml)

Exhibit 5 follows an email through two relays. It distinguishes each hop’s negotiated transport protection, policy on TLS failure, and end-to-end encryption of the body.
```

Full README: https://github.com/systemslibrarian/crypto-lab-harvest-timeline/blob/HEAD/README.md

---

## HAWK

- **slug**: `crypto-lab-hawk`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hawk
- **live**: https://systemslibrarian.github.io/crypto-lab-hawk/
- **commit_sha**: `1db9f1762488cfb1fcf91e076f07d52e332c0134` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, claims, mutations, verification

**Name (H1)**: HAWK  — _read from src/main.ts_

**Subtitle**: Lattice-signature design case study · withdrawn from NIST PQ, July 2026  — _read from src/main.ts_

**Description**: Explore HAWK’s verification identity in a classroom model and compare its sampler design with Falcon and ML-DSA. Reference HAWK signing and verification use integer arithmetic. Reference key generation emulates binary64, and the original optimized AVX2 implementation uses floating point.  — _read from src/main.ts_

**Why it matters**: HAWK draws each signing coefficient with a fixed table scan. A whole signature can require another attempt if the norm check fails. The implementation choices and the mathematical assumption behind the scheme answer different security questions.  — _read from src/main.ts_

**Card copy**: A case study of the HAWK signature: integer reference signing and verification, discrete Gaussian sampling, and its July 2026 withdrawal from NIST's additional-signatures process.

**Chips**: HAWK · Lattice Signatures · Gaussian Sampling · Withdrawn July 2026

**Implements**: Babai rounding `src/main.ts:959`, Falcon `src/gaussian.ts:248`, Gaussian mechanism `src/gaussian.ts:108`, ML-DSA `src/hawk.ts:982`, SHA-256 `src/hawk.ts:139`

**Attacks shown**: Chosen-plaintext attack `README.md:85`, Discrete log `src/main.ts:229`, Factoring `src/main.ts:228`, Fault injection `src/main.ts:151`, Key recovery `src/main.ts:126`, Lattice reduction `src/lip-attack.ts:406`, Side-channel (unspecified) `src/main.ts:103`, Timing side-channel `src/main.ts:240`

**Comment-only (named in code comments, not executed)**: NTRU `src/gaussian.ts:19`, NTT `src/hawk.ts:1032`, SHAKE `src/hawk.ts:148`

**References**: AES, DES, Dilithium, Ed25519, Fiat-Shamir, LMS, LWE, ML-KEM, NTRU, NTT, SHAKE, SLH-DSA, SPHINCS+, UOV, XMSS

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-031-22972-5_3` — first seen README.md:223 (2×)
- `10.1007/s10623-023-01320-7` — first seen README.md:224 (2×)
- `10.1145/3830454.3846757` — first seen README.md:227 (2×)
- `10.17487/RFC8032` — first seen README.md:229 (2×)
- `10.46586/tches.v2024.i4.156-178` — first seen README.md:226 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:230 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:228 (2×)
- `10.6028/NIST.IR.8610` — first seen README.md:187 (1×)
- `10.62056/a3qjp2w9p` — first seen README.md:225 (2×)
- `ASIACRYPT 2022` — first seen README.md:160 (4×)
- `doi.org/10.1007/978-3-031-22972-5_3` — first seen README.md:223 (2×)
- `doi.org/10.1007/s10623-023-01320-7` — first seen README.md:224 (2×)
- `doi.org/10.1145/3830454.3846757` — first seen README.md:150 (4×)
- `doi.org/10.17487/RFC8032` — first seen README.md:229 (2×)
- `doi.org/10.46586/tches.v2024.i4.156-178` — first seen README.md:226 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:230 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:228 (3×)
- `doi.org/10.6028/NIST.IR.8610` — first seen README.md:187 (1×)
- `doi.org/10.62056/a3qjp2w9p` — first seen README.md:225 (2×)
- `ePrint 2026/2211` — first seen README.md:202 (1×)
- `ePrint 2026/2431` — first seen README.md:182 (1×)
- `eprint.iacr.org/2022/1155` — first seen README.md:15 (1×)
- `eprint.iacr.org/2026/2211` — first seen README.md:202 (2×)
- `eprint.iacr.org/2026/2431` — first seen README.md:182 (2×)
- `FIPS 180-4` — first seen README.md:230 (2×)
- `FIPS 204` — first seen README.md:135 (11×)
- `FIPS 205` — first seen src/main.ts:260 (1×)
- `FIPS 206` — first seen src/main.ts:110 (5×)
- `NIST IR 8528` — first seen README.md:5 (4×)
- `NIST IR 8610` — first seen README.md:5 (5×)
- `RFC 8032` — first seen README.md:229 (2×)

**Stated limitations (page)**:

- _(caveat, src/main.ts)_ ${ratio === null ? 'The browser timer resolved no elapsed time for the table sampler.' : `Box–Muller elapsed time / table elapsed time: ${formatRatio(ratio)} for these classroom samplers.`} Table sampler’s observed variance ${state.gaussian.variance.toFixed(4)}
- _(honesty, src/main.ts)_ Passing these two checks does not prove the signer held the secret. An earlier version of this page said it did. It is not true of this build. Both checks above are computed from the public key — and so is the signature, because this build’s signing path uses nothing from the private key that the public key does not already publish (the parity basis B mod 2, and the Gram matrix Q). Production HAWK closes that gap by never publishing B mod 2 and by sampling the coset with a Gaussian over the real short basis; this build does neither. The “Forge with only the public key” button below is not a simulation — it runs the same verifier you just watched pass, on a signature produced without any private key in scope. Of those two missing pieces only one is load-bearing, and the sampler gap bench under the forgery measures which: it adds a real discrete-Gaussian coset sampler to this build and reports that the forgery survives it.
- _(honesty, src/main.ts)_ This is a CDT sampler, shown standalone. Everything below is a real CDT: real draws from this build's table T1, a fixed number of threshold comparisons per draw, no early exit, no floating point. What it is not is HAWK's own table, or a trace of this build's default signing path. In the HAWK v1.1 specification T0 and T1 are both signing tables, one per parity coset (§3.5.1, equations (36) and (37); Algorithm 14 walks both every draw), and key generation uses neither — it draws f and g from a centred binomial and solves the NTRU equation for F and G (§3.4, Algorithm 12). This build carries two near-identical tables for one Gaussian over Z instead, draws f, g, F and G from the one it labels T0 during key generation, and substitutes a mod-2 linear solve for HAWK's Gaussian coset sampler when signing — so pressing "sign" in Exhibit 3 never calls this code. T1 runs here and in the Gaussian column of Exhibit 3's sampler-gap bench, which layers a real T1 draw onto every coordinate coefficient and then measures what that does and does not fix.

**README — What Can Go Wrong**:

```text
- HAWK is withdrawn. It is not a standard and will not become one on its current design. Nothing here is a deployment path; it is a case study.
- The July paper estimated at most 2¹⁰⁸ total gates for HAWK-512 in its cost model, compared with the specification’s 2¹⁵⁰. The sizes and parameters shown here describe the historical HAWK v1.1 specification.
- This code is educational, not byte-exact reference code. The parameter handling and verification structure are simplified to make the design legible in a browser demo.
- Cryptanalysis is ongoing and just proved the point. Security estimates, implementation guidance, and even parameter choices may still change again — the open question the attack's authors leave is whether the same rank-4 module structure admits a solver below dimension n/2.
- Fixed table traversal avoids early-exit timing differences. Power and electromagnetic leakage require separate evaluation and validated countermeasures on the target device.
  [Chi, Lee and Lee’s HAWK-1024 preprint](https://doi.org/10.1145/3830454.3846757)
  reports measurements on one fixed key and separate controlled tests with many generated keys.
  Its noisy-sign trials use simulated independent errors. Real measurement errors may be
  correlated or biased, so those trials do not measure physical robustness.
- Reference HAWK key generation attempts the NTRU equation. The browser instead checks invertibility of its sampled parity basis modulo 2. That check can require retries and does not establish that the integer basis is unimodular.
- [HAWK v1.1 Algorithm 15](https://hawk-sign.info/hawk-spec.pdf#page=28) retries when the candidate exceeds the norm bound or cannot be encoded. The classroom signer models only the norm check and shows zero restarts at its loose default bound. Lower the bound in Exhibit 3 to observe the classroom retry path. These runs do not estimate the reference signer's restart rate.
- The workload comparison in Exhibit 3 times the classroom parity-basis signing and verification path, three Falcon-style sampling passes, and an ML-DSA-style loop capped at 16 iterations per run. Exhibit 2 shows the coefficient sampler separately. The timed HAWK signing path does not call it.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 39711 bytes):

```markdown
## What It Is

Browser-based educational demo of HAWK, the post-quantum signature scheme by Léo Ducas, Eamonn W. Postlethwaite, Ludo N. Pulles, and Wessel van Woerden. HAWK was the last lattice-based scheme standing in NIST's Additional Digital Signatures process — advanced to Round 2 by NIST IR 8528 (October 2024) and to Round 3 by NIST IR 8610 (2026) — until its designers **withdrew it on 29 July 2026**, one day after a key-recovery result lowered its estimated security. The lab covers integer-only reference signing and verification and discrete Gaussian sampling through fixed lookup tables. The fixed table walk removes an accept/reject loop inside the coefficient sampler. Physical leakage requires separate evaluation.

> **HAWK is withdrawn.** On 28 July 2026 Straznickas and Weis published an unconditional reduction from HAWK-*n* key recovery to exact-SVP calls in dimension at most *n*/2 + 1. The gate model put the HAWK-512 total at or below 2¹⁰⁸ gates, versus the specification’s 2¹⁵⁰. Their measured recoveries used HAWK-256 challenge keys. On 29 July the HAWK team withdrew the scheme on the NIST pqc-forum, judging that doubling parameters or moving to higher-rank modules would leave it uncompetitive. NIST lists it as withdrawn. See [Security status](#security-status-the-july-2026-key-recovery-attack) and the small-dimensional model of the reduction below.

This is a Vite + TypeScript + vanilla CSS educational lab that compares Falcon, ML-DSA, and HAWK side by side. The simplified signing model uses dimensions 512 and 1024 and illustrates selected algebra from the HAWK v1.1 specification dated February 5, 2025. It is intentionally not a production implementation and does not claim byte-exact compatibility with the official reference code.

HAWK’s designers used concrete cryptanalysis and lattice-reduction experiments to estimate the security of the practical parameter sets. Direct recovery of an equivalent signing key from the public Gram matrix is an instance of search module-LIP. The specification separately reduces breaking strong unforgeability to the one-more approximate shortest vector problem (omSVP) under its stated assumptions. See [HAWK v1.1, introduction and §§5–6](https://csrc.nist.gov/csrc/media/Projects/pqc-dig-sig/documents/round-2/spec-files/hawk-spec-round2-web.pdf#page=2).

The emphasis is on HAWK's architectural differences from Falcon:

- The reference implementation signs and verifies with integer arithmetic. Its key generation emulates IEEE-754 binary64, and the authors’ optimized AVX2 implementation uses floating-point operations. [Implementation notes in the HAWK paper](https://eprint.iacr.org/2022/1155).
- No accept/reject loop inside the sampler, unlike ML-DSA's outer rejection loop and Falcon's internal SamplerZ rejection (Falcon's signing restarts outside the sampler too, in two places — Falcon spec, Algorithm 10). HAWK signing can still restart after the sampled vector fails the norm bound. See [HAWK v1.1, Algorithm 15](https://csrc.nist.gov/csrc/media/Projects/pqc-dig-sig/documents/round-2/spec-files/hawk-spec-round2-web.pdf#page=28).
- Integer-only discrete Gaussian sampling over Z with fixed tables
- A simplified public/private basis story tied to the Lattice Isomorphism Problem
- A browser-native exhibit showing why HAWK was positioned as Falcon's conceptual successor, and what the July 2026 key-recovery attack did to that story

The UI opens with an exhibit strip that jumps to each exhibit and then walks through six exhibits:

- The three lattice signatures at a glance, including a full side-by-side comparison matrix
- A short basis versus a bad basis of *one* lattice — the basis-reduction picture, which shows why a short basis is worth having: both bases are unimodular recombinations (determinant 4) that render the identical dot grid, and a draggable hash target animates coordinate rounding as basis-step arrows from the origin, showing how the choice of basis changes the rounded point even

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-hawk/blob/HEAD/README.md

---

## HQC Timing Break

- **slug**: `crypto-lab-hqc-timing-break`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hqc-timing-break
- **live**: https://systemslibrarian.github.io/crypto-lab-hqc-timing-break/
- **commit_sha**: `ea880068dc1edd3c592a84f9dbed02d7954af8aa` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #08607f
- **MISSING FIELDS**: verification

**Name (H1)**: HQC Cache-Timing Break  — _read from src/ui.ts_

**Subtitle**: HQC · Compiler-Induced Flush+Reload · IACR 2026/693  — _read from src/ui.ts_

**Description**: Compare majority and LLR-weighted repetition decoding on synthetic bits. The experiment was inspired by a compiler-introduced cache leak that Dong and Guo reported in an affected AVX2 build of HQC.  — _read from src/ui.ts_

**Why it matters**: Compiler optimization can introduce secret-dependent behavior. The paper’s cache-timing full-decryption-style oracle involved a co-located observer and shared library pages. Verify constant-time behavior on the shipped binary.  — _read from src/ui.ts_

**Card copy**: A cache-channel simulation inspired by HQC decryption-oracle attacks, using a repetition-code stand-in to compare majority and reliability-weighted bit recovery. No full HQC decoder or target-hardware timing measurements.

**Chips**: vs. HQC · Cache Timing · Reliability-Weighted Recovery · Repetition Stand-In

**Implements**: Repetition code `src/engine.ts:163`

**Attacks shown**: Cache timing `src/data.ts:7`, Key recovery `src/data.ts:87`, Side-channel (unspecified) `src/data.ts:7`, Timing side-channel `src/data.ts:66`

**Comment-only (named in code comments, not executed)**: HQC `src/data.ts:1`, Information-set decoding `src/engine.ts:10`

**References**: BCH, HQC, Information-set decoding, Kyber, ML-DSA, ML-KEM, Reed-Muller, STARK

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-032-35398-6_8` — first seen README.md:134 (2×)
- `10.1109/tit.2018.2804444` — first seen README.md:130 (2×)
- `10.1145/3708821.3733909` — first seen README.md:135 (2×)
- `10.3934/amc.2020126` — first seen README.md:131 (2×)
- `10.46586/tches.v2023.i3.136-163` — first seen README.md:133 (2×)
- `CHES 2023` — first seen src/data.ts:73 (2×)
- `CRYPTO 2026` — first seen README.md:134 (5×)
- `doi.org/10.1007/978-3-032-35398-6_8` — first seen README.md:5 (5×)
- `doi.org/10.1109/tit.2018.2804444` — first seen README.md:130 (2×)
- `doi.org/10.1145/3708821.3733909` — first seen README.md:135 (2×)
- `doi.org/10.3934/amc.2020126` — first seen README.md:131 (2×)
- `doi.org/10.46586/tches.v2023.i3.136-163` — first seen README.md:133 (3×)
- `ePrint 2013/448` — first seen README.md:132 (4×)
- `ePrint 2019/909` — first seen src/data.ts:67 (1×)
- `eprint.iacr.org/2013/448` — first seen README.md:132 (2×)
- `eprint.iacr.org/2019/909` — first seen src/data.ts:67 (1×)

**README — What Can Go Wrong**:

```text
- **Optimizer rewrites a branchless select into a branch** — the root cause here; the source is constant-time but the emitted binary is not.
- **Secret-dependent memory access** — even with flat wall-clock time, a data-dependent cache line is observable via Flush+Reload, Prime+Probe, or Evict+Time.
- **Trusting source-level review** — "this function is constant-time" describes the C, not the machine code a given compiler/flag combination produces.
- **Single-toolchain testing** — a different compiler or `-O` level can reintroduce the leak; constant-timeness is a property of each shipped binary.
- **Assuming PQC math implies PQC safety** — a hard code/lattice problem does nothing to stop a side channel that ignores the math entirely.
```

**Claims tested** (e2e/claims.spec.ts, 25 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:182
    - :182 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:213
    - :213 `toHaveCount` expected `1, { timeout: 20_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:240
    - :240 `toBeVisible` expected _no expected value_ _(none)_
- `the leak` — e2e/claims.spec.ts:246
- `a noiseless optimized run matches every bit from a mixed fixture` — e2e/claims.spec.ts:247
    - :260 `toBe` expected `'All toy bits matched'` _(literal)_
    - :261 `toBe` expected `'All toy bits matched (12/12 bits (100%)).'` _(literal)_
    - :262 `toBe` expected `12` _(literal)_
    - :263 `toBe` expected `12` _(literal)_
    - :264 `toBe` expected `12` _(literal)_
    - :265 `toBe` expected `100` _(literal)_
    - :266 `toBe` expected `100` _(literal)_
    - :267 `toBe` expected `12 * 5 * 8` _(expression)_
    - :268 `toHaveLength` expected `12 * 5` _(expression)_
    - :273 `toBe` expected `b.secretBit === 1 ? 100 : 0` _(expression)_
    - :274 `toBe` expected `b.secretBit` _(expression)_
    - :275 `toBe` expected `true` _(expression)_
    - :276 `toBe` expected `true` _(expression)_
    - :278 `toBeCloseTo` expected `Math.max(2, b.hitPct), 5` _(expression)_
    - :282 `toHaveLength` expected `12` _(literal)_
    - :283 `toEqual` expected `s.actualBits` _(expression)_
    - :285 `toBe` expected `s.actualBits[b.messageBit]` _(expression)_
    - :288 `expect` expected _no expected value_ _(none)_
- `recovery counters sum: weighted repetition count equals the bits that actually match, probes equal the budget` — e2e/claims.spec.ts:291
    - :306 `toBe` expected `matching` _(expression)_
    - :307 `toBe` expected `s.k` _(expression)_
    - :308 `toBe` expected `s.k` _(expression)_
    - :311 `toBe` expected `s.controls.bits * s.controls.repeats * s.controls.probeCount` _(expression)_
    - :312 `toBe` expected `s.controls.bits * s.controls.repeats` _(expression)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :323 `toBe` expected `s.bars.length` _(expression)_
    - :324 `toBe` expected `s.bars.filter((b) => !b.correct).length` _(expression)_
    - :326 `toBe` expected `b.readAs === b.secretBit` _(expression)_
    - :328 `toBe` expected `b.hitPct > 50 ? 1 : 0` _(expression)_
    - :334 `toBe` expected `s.controls.repeats` _(expression)_
- `the verdict and status chip follow the numbers the page printed beside them` — e2e/claims.spec.ts:340
    - :390 `toBe` expected `expectedVerdict` _(expression)_
    - :391 `toBe` expected `expectedChip` _(expression)_
    - :394 `toMatch` expected `/simulation settings|cutoff for a random guess|constant guess/i` _(regex)_
    - :396 `expect` expected _no expected value_ _(none)_
- `a uniform observation with a perfect tally remains a constant guess` — e2e/claims.spec.ts:401
    - :408 `toBe` expected `4` _(literal)_
    - :409 `toBe` expected `'No variation'` _(literal)_
    - :410 `expect` expected _no expected value_ _(none)_
- `changing a control retires the previous outcome until the next run` — e2e/claims.spec.ts:414
    - :417 `toHaveCount` expected `0` _(literal)_
    - :418 `toContainText` expected `'Settings changed.'` _(literal)_
    - :421 `toContainText` expected `'Every simulated observation was identical'` _(literal)_
- `the defense (constant-time binary)` — e2e/claims.spec.ts:424
- `flipping the binary to constant-time silences the channel and says why` — e2e/claims.spec.ts:425
    - :430 `toBe` expected `true` _(expression)_
    - :431 `toBe` expected `'Defended'` _(literal)_
    - :433 `toEqual` expected `new Set([100])` _(expression)_
    - :434 `toBe` expected `s.controls.bits * s.controls.repeats` _(expression)_
    - :437 `toBe` expected `1` _(literal)_
    - :438 `toBe` expected `b.secretBit === 1` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :442 `expect` expected _no expected value_ _(none)_
    - :443 `expect` expected _no expected value_ _(none)_
    - :444 `expect` expected _no expected value_ _(none)_
    - :445 `expect` expected _no expected value_ _(none)_
    - :448 `toBe` expected `0` _(literal)_
- `the recovery counters on a silent channel are the message weight, and both decoders agree` — e2e/claims.spec.ts:451
    - :464 `toBe` expected `true` _(expression)_
    - :465 `toBe` expected `s.hard` _(expression)_
    - :466 `toBe` expected `s.actualBits.filter((b) => b === 1).length` _(expression)_
    - :467 `toBe` expected `'Defended'` _(literal)_
- `REGRESSION: a silent channel is never reported as a broken defense, however high the tally` — e2e/claims.spec.ts:470
    - :487 `toBe` expected `'Defended'` _(literal)_
    - :488 `expect` expected _no expected value_ _(none)_
    - :489 `expect` expected _no expected value_ _(none)_
    - :490 `toEqual` expected `new Set([100])` _(expression)_
    - :494 `expect` expected _no expected value_ _(none)_
    - :498 `expect` expected _no expected value_ _(none)_
- `weighted repetition vs majority vote` — e2e/claims.spec.ts:502
- `the traced bit tallies are internally consistent with the rows above them` — e2e/claims.spec.ts:503
    - :512 `expect` expected _no expected value_ _(none)_
    - :516 `toBe` expected `s.controls.repeats` _(expression)_
    - :517 `toBe` expected `sv.rows.length` _(expression)_
    - :518 `toBe` expected `sv.rows.filter((r) => r.readAs === 1).length` _(expression)_
    - :519 `toBe` expected `sv.majority.ones * 2 > sv.rows.length ? 1 : 0` _(expression)_
    - :525 `toBeCloseTo` expected `Math.min(1, Math.abs(p - 0.5) * 2), 1` _(expression)_
    - :527 `toBeCloseTo` expected `Math.log(clamped / (1 - clamped)), 0` _(expression)_
    - :528 `toBe` expected `r.hitPct > 50 ? 1 : 0` _(expression)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :538 `toBe` expected `sv.softTally.sum > 0 ? 1 : 0` _(expression)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :545 `toBe` expected `sv.majority.bit === trueBit` _(expression)_
    - :546 `toBe` expected `sv.softTally.bit === trueBit` _(expression)_
    - :549 `toBe` expected `sv.rows.length` _(expression)_
    - :550 `toEqual` expected `new Set([trueBit])` _(expression)_
    - :551 `toEqual` expected `sv.rows.map((r) => r.hitPct).sort()` _(expression)_
    - :555 `expect` expected _no expected value_ _(none)_
    - :557 `expect` expected _no expected value_ _(none)_
- `the verdict claims a weighted repetition edge only when the two counters differ` — e2e/claims.spec.ts:562
    - :569 `expect` expected _no expected value_ _(none)_
    - :573 `expect` expected _no expected value_ _(none)_
- `bar-to-branch bridge` — e2e/claims.spec.ts:579
- `focusing a bar lights the matching branch line and narrates that position` — e2e/claims.spec.ts:580
    - :585 `expect` expected _no expected value_ _(none)_
    - :604 `toHaveCount` expected `1` _(literal)_
    - :606 `toHaveCount` expected `1` _(literal)_
    - :608 `toBe` expected `String(bar.secretBit)` _(expression)_
    - :610 `expect` expected _no expected value_ _(none)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :614 `expect` expected _no expected value_ _(none)_
    - :615 `expect` expected _no expected value_ _(none)_
    - :622 `toHaveCount` expected `1` _(literal)_
    - :624 `toHaveCount` expected `0` _(literal)_
    - :625 `expect` expected _no expected value_ _(none)_
- `reproducibility controls` — e2e/claims.spec.ts:629
- `a locked seed replays the identical run; unlocking draws a new one` — e2e/claims.spec.ts:630
    - :634 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :647 `toMatch` expected `/^0x[0-9a-f]{8}$/` _(regex)_
    - :650 `toEqual` expected `first` _(expression)_
    - :655 `toBe` expected `first.seed` _(expression)_
    - :656 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :660 `toBe` expected `rerolled.seed` _(expression)_
    - :664 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :666 `toBe` expected `rerolled.seed` _(expression)_
- `presets set the controls they advertise and mark themselves pressed` — e2e/claims.spec.ts:669
    - :680 `toBe` expected `want.noise` _(expression)_
    - :681 `toBe` expected `want.probes` _(expression)_
    - :682 `toBe` expected `want.spread` _(expression)_
    - :683 `toBe` expected `want.ct` _(expression)_
    - :685 `toEqual` expected `[` _(expression)_
    - :693 `toHaveAttribute` expected _no expected value_ _(none)_
    - :699 `toBe` expected `s.controls.bits * s.controls.repeats * want.probes` _(expression)_
- `static claims the README makes` — e2e/claims.spec.ts:704
- `the two-binaries panel shows a branchless source and the branchy compiled form` — e2e/claims.spec.ts:705
    - :708 `toHaveCount` expected `2` _(literal)_
    - :710 `toContainText` expected `'constant-time'` _(literal)_
    - :711 `toHaveText` expected `'no branch'` _(literal)_
    - :712 `toContainText` expected `'mask'` _(literal)_
    - :713 `toContainText` expected `'if (bit)'` _(literal)_
    - :716 `toContainText` expected `'Affected AVX2 build'` _(literal)_
    - :717 `toHaveText` expected `'leaks'` _(literal)_
    - :718 `toContainText` expected `'if (bit) out = a;'` _(literal)_
    - :719 `toContainText` expected `'else     out = b;'` _(literal)_
- `the leak timeline runs to the 2026 compiler-induced entry with its citation` — e2e/claims.spec.ts:722
    - :725 `toHaveCount` expected `4` _(literal)_
    - :726 `toHaveText` expected `['2020', '2023', '2024', '2026']` _(expression)_
    - :728 `toContainText` expected `'Compiler-induced cache leak'` _(literal)_
    - :729 `toHaveAttribute` expected `'href', 'https://doi.org/10.1007/978-3-032-35398-6_8'` _(expression)_
    - :738 `toContainText` expected `'vector sampling'` _(literal)_
    - :739 `toContainText` expected `'53,857'` _(literal)_
    - :740 `toContainText` expected `'plaintext-checking oracle'` _(literal)_
    - :741 `toContainText` expected `'decoding step'` _(literal)_
- `the four Flush+Reload steps and the do/don’t guide are present` — e2e/claims.spec.ts:744
    - :746 `toHaveCount` expected `4` _(literal)_
    - :747 `toHaveText` expected `['Flush', 'Decode', 'Reload', 'Interpret']` _(expression)_
    - :748 `toHaveCount` expected `3` _(literal)_
    - :749 `toHaveCount` expected `3` _(literal)_
    - :751 `toContainText` expected `/compiler version, target architecture and\s+optimization configuration/` _(regex)_
    - :752 `expect` expected _no expected value_ _(none)_
    - :754 `toContainText` expected `'flushes'` _(literal)_
    - :755 `toContainText` expected `'fast'` _(literal)_
    - :756 `toContainText` expected `'slow'` _(literal)_
    - :757 `toHaveCount` expected `3` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (13348 bytes)
- `scripts/challenge-mutations.mjs` (8982 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15050 bytes):

```markdown
## What It Is

A classroom model inspired by [Dong and Guo’s study of optimized HQC](https://doi.org/10.1007/978-3-032-35398-6_8). They identified secret-dependent control flow introduced by compiler optimization in an AVX2 build of HQC’s inner Reed–Muller decoder. Their cache-timing experiment used a co-located observer and shared library pages. The timing measurements exposed noisy clues about an internal decoder value. The paper’s Soft Information Set Decoding (Soft-ISD) used those clues in key recovery under a code constraint.

The browser compares simple majority with **LLR-weighted repetition decoding** on synthetic bits. Its chart shows a simplified direct-bit channel and its decoder only sums log odds across copies of each bit. The demonstration illustrates how unequal reliability can affect a vote. It uses neither the paper’s decoder-state predicate nor its Soft-ISD key recovery.

In the **Challenge**, students write the vote themselves in Python. Their program recovers 32 secret bits from simulated cache probes. They measure how often a majority vote and a weighted vote succeed on the same counts, and how the same program does on the constant-time binary.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hqc-timing-break/blob/HEAD/README.md

---

## Hybrid Sign

- **slug**: `crypto-lab-hybrid-sign`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hybrid-sign
- **live**: https://systemslibrarian.github.io/crypto-lab-hybrid-sign/
- **commit_sha**: `7473415df0965f2ad6eafb4737afd21dc3e1e74e` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, claims, verification

**Name (H1)**: Ed25519  — _read from src/main.ts_

**Subtitle**: PQ/T Composite · LAMPS draft-16 baseline · TLS assignment pending  — _read from src/main.ts_

**Description**: Generate a hybrid keypair, sign a message with both algorithms at once, then tamper with or break either half to watch the composite verifier accept only when Ed25519 and  — _read from src/main.ts_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day for signatures would mean a quantum computer could forge signatures under real public keys in a practical time. Combining classical and post-quantum signatures protects against signing a new message after one component is broken, provided the other remains secure and the prehash remains collision resistant.  — _read from src/main.ts_

**Card copy**: Sign with Ed25519 and ML-DSA-65 together using an older draft-16 combiner. RFC 10073 is now published; this demo does not claim to conform to it.

**Chips**: Ed25519 · ML-DSA-65 · Composite Signatures · IETF LAMPS

**Implements**: Ed25519 `src/composite.ts:182`, ML-DSA `src/composite.ts:172`, SHA-512 `src/primitives.ts:6`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Shor's algorithm `src/breaks.ts:83`

**References**: Diffie-Hellman, Dilithium, ECDH, Grover's algorithm, Kyber, LWE, ML-KEM, RSA, Shor's algorithm, TLS 1.3, X25519, X3DH

**Standards body**: IETF, NIST

**Implementation**: @noble/curves and @noble/post-quantum with a local LAMPS draft-16 composite combiner

**Spec citations, exactly as written**:

- `10.1007/978-3-032-25317-0_8` — first seen README.md:142 (2×)
- `10.1007/978-3-319-59879-6_22` — first seen README.md:136 (2×)
- `10.1103/j3xf-bw18` — first seen README.md:141 (2×)
- `10.1137/S0097539795293172` — first seen README.md:140 (2×)
- `10.17487/RFC10073` — first seen README.md:135 (2×)
- `10.17487/RFC8032` — first seen README.md:138 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:139 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:137 (2×)
- `Crypto 2017` — first seen README.md:136 (2×)
- `doi.org/10.1007/978-3-032-25317-0_8` — first seen README.md:142 (3×)
- `doi.org/10.1007/978-3-319-59879-6_22` — first seen README.md:136 (2×)
- `doi.org/10.1103/j3xf-bw18` — first seen README.md:141 (2×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:140 (2×)
- `doi.org/10.17487/RFC10073` — first seen README.md:135 (3×)
- `doi.org/10.17487/RFC8032` — first seen README.md:138 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:139 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:137 (2×)
- `draft-ietf-lamps-pq-composite-sigs-16` — first seen README.md:5 (7×)
- `draft-ietf-tls-composite-mldsa-00` — first seen README.md:17 (4×)
- `draft-josefsson-ssh-ed25519mldsa65-01` — first seen README.md:74 (2×)
- `EUROCRYPT 2026` — first seen README.md:142 (2×)
- `FIPS 180-4` — first seen README.md:139 (2×)
- `FIPS 204` — first seen README.md:7 (12×)
- `RFC 10073` — first seen README.md:11 (19×)
- `RFC 10082` — first seen README.md:15 (4×)
- `RFC 8032` — first seen README.md:138 (3×)
- `rfc10073` — first seen README.md:15 (9×)
- `rfc10082` — first seen README.md:15 (2×)

**README — What Can Go Wrong**:

```text
**Security scope:** The break scenarios test **new-message forgery** (EUF-CMA). Strong unforgeability (SUF-CMA) also forbids a different valid signature for a message already signed. These independently verified component signatures do not preserve that stronger guarantee when a component is compromised: an attacker can reuse the intact signature and replace the compromised component on the same message. This does not authorize a different message. See [RFC 10073 §9.2.2](https://www.rfc-editor.org/rfc/rfc10073.html#section-9.2.2) and the [CFRG chairs' discussion of 14 October 2026](https://mailarchive.ietf.org/arch/msg/cfrg/HaPTmTOFZSBSjw1vbhXCeya0tH8/). That discussion is not an adoption call or a final standard. Applications requiring SUF-CMA should not use Composite ML-DSA.


- Composite signatures protect against **single** algorithm breaks. A simultaneous break of both algorithms defeats the composite. The assumption is that independent algorithm families (discrete log vs lattice) don't fall at the same moment.
- 3,373-byte signatures are ~53× larger than Ed25519 alone. Protocols with tight size budgets (constrained IoT, blockchain transactions) may not tolerate this.
- Both components must be implemented correctly. A bug in either half weakens the composite to just the other algorithm's security.
- The composite label (`COMPSIG-MLDSA65-Ed25519-SHA512`) and prefix (`CompositeAlgorithmSignatures2025`) are domain separators — omitting them or using wrong values breaks interoperability even though local verification may still succeed.
- Ed25519 and ML-DSA-65 have different failure modes against side-channel attacks. Implementers must harden both components — composites don't auto-protect against timing attacks.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1915 bytes)
- `scripts/challenge-mutations.mjs` (1396 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24482 bytes):

```markdown
## What It Is

Browser-based PQ/T Composite Signature demo implementing the Ed25519 + ML-DSA-65 hybrid with IETF LAMPS `draft-ietf-lamps-pq-composite-sigs-16` (April 2026) as its construction baseline. Combines a classical Ed25519 signature with a post-quantum ML-DSA-65 signature such that **both must verify** for the composite to be valid. Uses `@noble/curves` for Ed25519 and `@noble/post-quantum` for ML-DSA-65. Demonstrates, by running them, the two break scenarios the scheme defends against: catastrophic ML-DSA cryptanalysis (classical) and quantum computer compromise of Ed25519. Fault tolerance controls errors. The quantum scenario assumes Q-Day for Ed25519, when a machine also has the capacity and speed to forge signatures for real keys. Shows the residual risk of simultaneous double breaks honestly — composites provide defense in depth, not invincibility.

A composite signature combines an Ed25519 signature (classical, 128-bit security) with an ML-DSA-65 signature (post-quantum, claimed NIST security strength category 3 under FIPS 204, which gives no single bit figure). Both must verify for the composite to be accepted. Forging a **new message** requires defeating both component signatures (assuming the message prehash remains collision resistant).

The demo opens with a plain-language hook (a composite signature is two signatures stapled together — one today's-crypto, one post-quantum and believed secure against known quantum algorithms — trusted only if **both** check out) and a live **two-lock AND-gate diagram**: message M feeds a classical Ed25519 lock and a post-quantum ML-DSA-65 lock, both feeding an AND gate whose ACCEPT/REJECT output lights green/red in real time as you Verify, tamper, or run a break scenario. The `M′` construction is glossed term-by-term (Prefix, Label, ctx, pre-hash), the 3,373-byte blob is drawn as two labelled halves whose bytes flip in place when a half is tampered, and a "why Shor breaks one but not the other" aside explains the quantum asymmetry (discrete log vs module lattices) that is the whole reason for the pairing.

Key sizes: private 4,064 bytes expanded (64 bytes in RFC 10073's seed form) · public 1,984 bytes · signature 3,373 bytes  
Algorithm identifier: `COMPSIG-MLDSA65-Ed25519-SHA512`  
TLS 1.3 proposal: `mldsa65_ed25519_sha512 (TBD7; no assigned codepoint)`

**X.509 and CMS standards status — reviewed 10 November 2026:** Composite ML-DSA is published in two separate documents, and one does not cover the other: [RFC 10073](https://www.rfc-editor.org/info/rfc10073/) (November 2026, Proposed Standard) specifies it for X.509, and the separate [RFC 10082](https://www.rfc-editor.org/info/rfc10082/) (November 2026) specifies it for CMS. This demo retains its older draft-16 construction; it has not been verified for RFC 10073 conformance, has not been verified for RFC 10082 conformance, and implements no X.509 encoding and no CMS encoding. Neither RFC publication assigns a TLS SignatureScheme value.

**TLS standards status — checked 24 October 2026:** This executable lab remains pinned to the older LAMPS draft-16 construction. The separate TLS working-group Internet-Draft [draft-ietf-tls-composite-mldsa-00](https://datatracker.ietf.org/doc/draft-ietf-tls-composite-mldsa/00/) is dated 20 October 2026 and was last updated 23 October. It proposes `mldsa65_ed25519_sha512` with placeholder `TBD7`; the [IANA TLS SignatureScheme registry](https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-signaturescheme) has not assigned it a value. The TLS draft is an active working-group Internet-Draft, not a final standard. It references LAMPS draft-19, so this lab does not claim conformance to that newer construction revision.

**Security-strength, SUF-CMA citation and deployment wording — reviewed 15 November 2026:** [FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf) §4 says ML-DSA-65 "is claimed to be in category 3" and that "security strength is not described by

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-hybrid-sign/blob/HEAD/README.md

---

## KyberSlash

- **slug**: `crypto-lab-kyberslash`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kyberslash
- **live**: https://systemslibrarian.github.io/crypto-lab-kyberslash/
- **commit_sha**: `475bdd7223b33948632b219a12de264c1be5f27f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: verification

**Name (H1)**: KyberSlash  — _read from src/main.ts_

**Subtitle**: ML-KEM (Kyber) · timing side-channel · FIPS 203  — _read from src/main.ts_

**Description**: Watch a secret-dependent division by q=3329 in Kyber's reference C leak its timing, then flip to the Barrett-reduction fix and run a browser simulation using a reduced 768-coefficient teaching secret modeled on ML-KEM-768.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Fault tolerance keeps errors in check during a calculation. Q-Day would require enough capacity and speed to break a deployed public-key system in practice. A published Kyber implementation leaked timing information on a Raspberry Pi, an ordinary computer. ML-KEM standardization specifies the algorithm. Each implementation still needs its own timing and platform review.  — _read from src/main.ts_

**Card copy**: KyberSlash timing attacks on ML-KEM: secret-dependent division, the vulnerable compression code, the Barrett-reduction fix, and a live attack simulation.

**Chips**: ML-KEM · KyberSlash · Timing Attack · Barrett Reduction

**Implements**: Kyber `src/timing-model.ts:200`

**Attacks shown**: Fault injection `src/main.ts:206`, Key recovery `src/main.ts:1552`, Padding oracle `src/main.ts:218`, Power analysis `README.md:32`, Side-channel (unspecified) `src/main.ts:944`, Timing side-channel `src/main.ts:211`

**Comment-only (named in code comments, not executed)**: ML-KEM `src/attack.ts:295`

**References**: Fujisaki-Okamoto transform, HQC, ML-DSA, ML-KEM, TLS 1.3

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-68697-5_9` — first seen README.md:133 (2×)
- `10.1109/EuroSP.2018.00032` — first seen README.md:132 (2×)
- `10.1109/jiot.2022.3179683` — first seen README.md:136 (2×)
- `10.1109/mm.2023.3274619` — first seen README.md:137 (2×)
- `10.46586/tches.v2020.i3.307-335` — first seen README.md:135 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:134 (2×)
- `ches 1216` — first seen src/timing-model.ts:87 (1×)
- `CHES 2025` — first seen README.md:70 (8×)
- `ches 3329` — first seen src/timing-model.ts:77 (1×)
- `ches 4096` — first seen src/timing-model.ts:77 (1×)
- `ches 8192` — first seen src/timing-model.ts:78 (1×)
- `CRYPTO ’96` — first seen README.md:133 (2×)
- `doi.org/10.1007/3-540-68697-5_9` — first seen README.md:133 (2×)
- `doi.org/10.1109/EuroSP.2018.00032` — first seen README.md:132 (2×)
- `doi.org/10.1109/jiot.2022.3179683` — first seen README.md:136 (2×)
- `doi.org/10.1109/mm.2023.3274619` — first seen README.md:137 (2×)
- `doi.org/10.46586/tches.v2020.i3.307-335` — first seen README.md:135 (2×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:134 (3×)
- `ePrint 2024/1049` — first seen README.md:70 (2×)
- `ePrint 2026/3259` — first seen README.md:63 (2×)
- `eprint.iacr.org/2024/1049` — first seen src/main.ts:1141 (3×)
- `FIPS 203` — first seen README.md:132 (6×)

**README — What Can Go Wrong**:

```text
- **This is a simulation.** Browsers do not expose stable instruction-level timing for CPU division, so the demo uses a deterministic step model rather than real cycle counts from your machine. The *steps* are the paper's: the Cortex-M4 numbers are Table 4's absolute measured `udiv` cycle counts, and the Cortex-A7 numbers are §5.1.1's measured +20/+2/+1 jumps sitting on an invented base cost — the paper never reports `__divsi3`'s absolute cost, so that base, the measurement jitter, and the patched path's fixed cost are illustrative and are labelled as such on screen.
- **The lab resolves three secret values, not five.** ML-KEM-768 samples its secret from CBD with η1 = 2, so real coefficients lie in −2…+2. This lab collapses them to {−1, 0, +1} because two adjacent probes distinguish exactly three values; the paper's real attack instead scales the secret by attacker-chosen multipliers `û` and separates the full range. The key here is a reduced teaching toy, not a standards-conformant ML-KEM-768 secret.
- **Patch status varies by implementation and backend.** The Kyber reference code and several downstream projects published fixes on different dates. For example, [CIRCL’s KyberSlash2 advisory](https://github.com/cloudflare/circl/security/advisories/GHSA-9763-4f94-gfch) names version 1.3.7 as the fix for versions through 1.3.6. The project’s August 2025 survey describes the libraries it inspected at that time. Verify the version and build in your deployment against its maintainer’s advisory.
- **Other side channels still exist.** Timing leakage is only one class of implementation failure; cache effects, EM leakage, power analysis, speculative execution, and fault injection are separate attack surfaces.
- **CPU frequency can leak even when cycle counts match.** KyberSlash exploits division instructions that take different numbers of cycles. Hertzbleed is a different effect: changes in CPU clock speed can turn differences in power consumption into differences in elapsed time. In an [8 December 2026 preprint (IACR ePrint 2026/3259)](https://opencryptology.org/2026/3259), Yu et al. report experimental key recovery against ML-KEM’s inner public-key decryption routine with standard ciphertext compression in place. The paper leaves extension through the re-encryption check in full ML-KEM decapsulation open. This lab does not measure CPU frequency leakage.
- **Compiler behavior matters.** Modern x86_64 often rewrites division by a constant into multiplication automatically, but some build configurations such as `-Os` can reintroduce actual division on certain targets.
- **Formal verification and constant-time guarantees are different properties.** A program can be functionally correct and still leak through timing if the implementation path is not side-channel-audited.
- **Release evidence has several parts.** Check functional outputs against vectors. Inspect the binary built for the supported compiler, target, optimization and LTO settings, and record its hash. For physical timing evidence, compare matched classes and include an A/A baseline and a known-leaking positive control. Record run exclusions and correctness checks. An inconclusive result leaves the constant-time claim open.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:16
    - :16 `expect` expected _no expected value_ _(none)_
- `exhibit 2 — the leak verdict is what the page’s own numbers imply` — e2e/claims.spec.ts:43
    - :46 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :58 `toBe` expected `0` _(literal)_
    - :59 `expect` expected _no expected value_ _(none)_
    - :68 `expect` expected _no expected value_ _(none)_
    - :70 `expect` expected _no expected value_ _(none)_
    - :72 `expect` expected _no expected value_ _(none)_
    - :74 `toHaveClass` expected `/verdict--leak/` _(regex)_
    - :75 `toBe` expected _no expected value_ _(none)_
- `exhibit 2 — the flip overlay’s spread-collapse figure is derived from its own spreads` — e2e/claims.spec.ts:80
    - :83 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :85 `toHaveAttribute` expected `'data-flip', 'vulnerable'` _(expression)_
    - :86 `toContainText` expected `'The vulnerable model varies with its assigned division costs.'` _(literal)_
    - :93 `expect` expected _no expected value_ _(none)_
    - :94 `toBe` expected `0` _(literal)_
    - :96 `toBeCloseTo` expected `(1 - patchedSpread / vulnSpread) * 100, 1` _(expression)_
    - :97 `expect` expected _no expected value_ _(none)_
    - :101 `toHaveAttribute` expected `'data-flip', 'patched'` _(expression)_
    - :102 `toContainText` expected `'The patched trace is flat by design in this model.'` _(literal)_
    - :103 `toBeVisible` expected _no expected value_ _(none)_
    - :105 `toBe` expected `vulnSpread` _(expression)_
    - :106 `toBe` expected `patchedSpread` _(expression)_
- `exhibit 2 — the distribution puts both modeled paths on shared cycle bins` — e2e/claims.spec.ts:109
    - :115 `toBeVisible` expected _no expected value_ _(none)_
    - :116 `toContainText` expected `'rounded whole-cycle values'` _(literal)_
    - :121 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :128 `expect` expected _no expected value_ _(none)_
    - :129 `toBe` expected `1` _(literal)_
    - :130 `toHaveCount` expected `10` _(literal)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :141 `toBe` expected `first + i * width` _(expression)_
    - :142 `toBe` expected `start + width - 1` _(expression)_
    - :145 `expect` expected _no expected value_ _(none)_
    - :148 `toBe` expected `18` _(literal)_
    - :149 `expect` expected _no expected value_ _(none)_
    - :150 `expect` expected _no expected value_ _(none)_
    - :154 `toBe` expected `18` _(literal)_
    - :155 `toBe` expected `18` _(literal)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :161 `toEqual` expected `[]` _(expression)_
- `exhibit 3 — every secret value produces its own timing pair, and the arithmetic checks out` — e2e/claims.spec.ts:173
    - :181 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :184 `toHaveCount` expected `2` _(literal)_
    - :187 `toEqual` expected `[row.low, row.high]` _(expression)_
    - :196 `expect` expected _no expected value_ _(none)_
    - :202 `expect` expected _no expected value_ _(none)_
    - :203 `toBe` expected `w` _(expression)_
    - :204 `toBe` expected `2 * w + 1664` _(expression)_
    - :206 `toBe` expected `Number(row.sign.replace('−', '-'))` _(expression)_
    - :207 `toBe` expected `secret` _(expression)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :216 `toHaveCount` expected `1` _(literal)_
    - :217 `toBe` expected `'s = ${row.sign}'` _(expression)_
    - :221 `toBe` expected `3` _(literal)_
- `exhibit 3 — the vulnerable run recovers all 768 coefficients and verifies them` — e2e/claims.spec.ts:226
    - :233 `toHaveAttribute` expected `'aria-busy', 'false', { timeout: 120_000 }` _(expression)_
    - :237 `toHaveClass` expected `/match-pill--total/` _(regex)_
    - :240 `toBe` expected `total` _(expression)_
    - :241 `toBe` expected `768` _(literal)_
    - :242 `expect` expected _no expected value_ _(none)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :246 `toBe` expected `total` _(expression)_
    - :250 `toHaveCount` expected `0` _(literal)_
    - :254 `toBe` expected `total` _(expression)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :266 `toBe` expected `Number(counts[2])` _(expression)_
    - :267 `toBe` expected `total` _(expression)_
    - :268 `expect` expected _no expected value_ _(none)_
    - :270 `toBe` expected `Math.round(total * Math.log2(3) * 100) / 100` _(expression)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :274 `toMatch` expected `/1,?536 bits/` _(regex)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :278 `expect` expected _no expected value_ _(none)_
    - :281 `toBe` expected `'Signal present in the model'` _(literal)_
    - :284 `toHaveCount` expected `0` _(literal)_
    - :285 `toContainText` expected `'key fully recovered'` _(literal)_
- `exhibit 3 — the patched run is the failure path: nothing leaks, and it says why` — e2e/claims.spec.ts:288
    - :293 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :296 `toHaveAttribute` expected `'aria-busy', 'false', { timeout: 120_000 }` _(expression)_
    - :299 `toHaveClass` expected `/match-pill--neutral/` _(regex)_
    - :300 `toBe` expected `'Patched model · zero coefficients recovered in this run'` _(literal)_
    - :301 `toBe` expected `0` _(literal)_
    - :302 `toHaveCount` expected `768` _(literal)_
    - :303 `toHaveCount` expected `0` _(literal)_
    - :304 `toHaveCount` expected `0` _(literal)_
    - :310 `toBe` expected `0` _(literal)_
    - :312 `toBe` expected `Number(queries[2])` _(expression)_
    - :315 `toBe` expected `'No signal detected in this modeled run'` _(literal)_
    - :316 `toContainText` expected `'no modeled signal detected'` _(literal)_
    - :317 `toHaveCount` expected `0` _(literal)_
- `exhibit 3 — a model signal always has samples behind its decision` — e2e/claims.spec.ts:321
    - :328 `toHaveText` expected `'Signal present in the model', { timeout: 30_000 }` _(expression)_
    - :330 `toMatch` expected `/Samples in this decision: [1-9]/` _(regex)_
    - :331 `toMatch` expected `/confidence =|estimated queries needed =/` _(regex)_
- `teaching scope — model controls separate samples from release assurance` — e2e/claims.spec.ts:334
    - :336 `toContainText` expected `'reduced 768-coefficient teaching secret'` _(literal)_
    - :338 `toContainText` expected `'KyberSlash1 on the 1st (public on the 15th)'` _(literal)_
    - :339 `toContainText` expected `'KyberSlash2 on the 30th (public the same day)'` _(literal)_
    - :340 `toHaveText` expected `'Waiting for model samples'` _(literal)_
    - :342 `toHaveText` expected `'Waiting for model samples'` _(literal)_
    - :343 `toContainText` expected `'no confidence level or query requirement for real hardware'` _(literal)_
    - :345 `toContainText` expected `'Release review must inspect and test the compiled implementation'` _(literal)_
    - :346 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :352 `toEqual` expected `[]` _(expression)_
- `exhibit 3 — the simulated clock names the rate it assumes, and applies it` — e2e/claims.spec.ts:355
    - :362 `toContainText` expected `'at an assumed 1,500 decapsulations per minute'` _(literal)_
    - :363 `toContainText` expected `'6,144 decapsulations in about four minutes'` _(literal)_
    - :364 `toContainText` expected `'\u00a76.2.1'` _(literal)_
    - :365 `toContainText` expected `'The same assumed rate applies to both modeled targets'` _(literal)_
    - :366 `toContainText` expected `'not a prediction of real attack time'` _(literal)_
    - :372 `toBe` expected `clockBefore` _(expression)_
    - :379 `toBeEnabled` expected _no expected value_ _(none)_
    - :381 `toHaveAttribute` expected `'aria-busy', 'false', { timeout: 120_000 }` _(expression)_
    - :387 `expect` expected _no expected value_ _(none)_
    - :391 `toBe` expected `Math.round((queries / 1500) * 10) / 10` _(expression)_
- `retargeting — ${target.device} shows its own mechanism, steps and probes` — e2e/claims.spec.ts:433
    - :436 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :438 `toBe` expected `'Mechanism · ${target.device}'` _(expression)_
    - :439 `toContainText` expected `'${target.op} on ${target.device}'` _(expression)_
    - :442 `toEqual` expected `[...target.steps]` _(expression)_
    - :446 `toBe` expected `Math.ceil((s.numerator - 1664) / 2)` _(expression)_
    - :448 `expect` expected _no expected value_ _(none)_
    - :449 `expect` expected _no expected value_ _(none)_
    - :455 `toEqual` expected `[...target.probes]` _(expression)_
    - :456 `toBe` expected `biggest.coefficient` _(expression)_
    - :457 `toContainText` expected `'+${biggest.jump}-cycle'` _(expression)_
    - :466 `toBe` expected `slow` _(expression)_
- `exhibit 1 — the vulnerable line and the upstream fix are both shown, with the real constants` — e2e/claims.spec.ts:473
    - :479 `toHaveClass` expected `/is-danger/` _(regex)_
    - :480 `toContainText` expected `'t = (((t << 1) + KYBER_Q/2) / KYBER_Q) & 1;'` _(literal)_
    - :483 `toHaveCount` expected `1` _(literal)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :487 `toHaveClass` expected `/is-safe/` _(regex)_
    - :489 `toContainText` expected `'80635'` _(literal)_
    - :490 `toContainText` expected `'/ KYBER_Q'` _(literal)_
    - :491 `toContainText` expected `'dda29cc'` _(literal)_
    - :495 `toBe` expected `1290168` _(literal)_
    - :496 `toContainText` expected _no expected value_ _(none)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :502 `toBe` expected `1` _(literal)_
- `exhibit 5 — the KyberSlash2 figures show the patch removing cycles` — e2e/claims.spec.ts:505
    - :509 `expect` expected _no expected value_ _(none)_
    - :510 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (17116 bytes)
- `scripts/challenge-mutations.mjs` (10827 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24211 bytes):

```markdown
## What It Is

Browser-based educational simulation of the KyberSlash timing attacks on ML-KEM (Kyber), based on the 2025 TCHES CHES Best Paper by Daniel J. Bernstein, Karthikeyan Bhargavan, Shivam Bhasin, Anupam Chattopadhyay, Tee Kiah Chia, Matthias J. Kannwischer, Franziskus Kiefer, Thales B. Paiva, Prasanna Ravi, and Goutam Tamvada. The demo shows how integer division by the Kyber modulus q = 3329 in the reference `poly_tomsg` and `poly_compress` functions leaks secret information through variable division timing on ARM Cortex-A7 and Cortex-M4 targets. Because JavaScript cannot measure real CPU division latency reliably, the browser uses a deterministic timing model built from the paper's own measurements instead of real clock measurements. The lab shows the vulnerable code, the upstream multiply-and-shift replacement verbatim from the pq-crystals fix commit, a live simulation that reveals a reduced teaching secret in the vulnerable model, and a patched-model control with a flat trace by design. In the **Challenge**, students write the attack themselves in Python: they recover 8 secret coefficients from simulated conversion times, and then run the same program on the patched path.

The one thing the lab refuses to hand-wave is *what actually performs the division*, because that is target-specific and it is the whole point of the paper. On the paper's headline target — a Raspberry Pi 2 (BCM2836, Cortex-A7) with gcc 8.3.0 `-Os` — **no `udiv` instruction executes at all**: gcc compiles for an ABI that does not guarantee a divide instruction, so the division becomes a call to the `__divsi3` software routine, whose cost jumps by **20 cycles at numerator 3,329**, a further **2 at 4,096** and a further **1 at 8,192** (§5.1.1). Since the numerator is `2t + 1664`, those land at coefficients **t = 833, 1216 and 3264** (§5.1.2). The Cortex-M4 (STM32F407VG) target is the one with a hardware `udiv`, whose latency is a step function of the numerator — 2 to 12 cycles, crossing over at 1, 2¹¹, 2¹⁵, 2¹⁹, 2²³, 2²⁷, 2³¹ for d = 3329 (Table 4) — and only the 2¹¹ = 2,048 crossover falls inside the 1,664–8,320 numerators this line can produce.

So the lab draws that causal chain on screen for whichever target is selected: a **division-cost band number line** where the target's real cost steps are colored bands, the unreachable ends of the number line are shaded out, and the current numerator lands in one band, so a learner sees the numerator's magnitude *pick* the cost; a **single-coefficient two-probe walkthrough** that hand-cranks the attack for one secret using the two probes straddling that target's biggest in-range step (`t=832`/`t=833` on Cortex-A7, `t=191`/`t=192` on Cortex-M4), the device adding the hidden `s ∈ {−1,0,+1}`, each numerator landing below or above the step, and the fast/slow truth table filling in to reveal the coefficient before the full 768-cell grid runs the same trick 768 times; and a **Barrett-reduction intuition panel** that puts the vulnerable `/ q` beside the patched `(x × 1,290,168) >> 32` and shows the same band graphic collapsing to one fixed cost, making "constant-time" mechanical rather than a slogan. Every band figure carries its own source line and states which of its numbers are illustrative. First-mention jargon (`__divsi3`, `udiv`, `poly_tomsg`, Barrett reduction) is glossed inline, and the raw `n/k/q/η/du/dv` parameters sit behind a disclosure so newcomers meet the story before the parameter dump.
```

Full README: https://github.com/systemslibrarian/crypto-lab-kyberslash/blob/HEAD/README.md

---

## NTRU Classic

- **slug**: `crypto-lab-ntru-classic`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ntru-classic
- **live**: https://systemslibrarian.github.io/crypto-lab-ntru-classic/
- **commit_sha**: `a9679175ace22a9c400a07d86d2566e0be960cf2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #00d4ff
- **MISSING FIELDS**: verification

**Name (H1)**: NTRU  — _read from src/main.ts_

**Subtitle**: 1996 · lattice public-key · ring Z[X]/(Xᴺ−1)  — _read from src/main.ts_

**Description**: Generate a real keypair, then encrypt with e = r·h + m and watch decryption exploit the f·e ≡ p·r·g + f·m identity to peel the message back out of the noisy polynomial ring.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant machine can be too small or slow for Q-Day, when a quantum computer could break a system like RSA at real key sizes. No efficient quantum algorithm is known for the lattice problems used by NTRU; this 1996 design helped establish lattice cryptography as a post-quantum direction.  — _read from src/main.ts_

**Card copy**: The original 1996 NTRU lattice cryptosystem, with its polynomial arithmetic built from scratch, and the historical path from classic NTRU to today's post-quantum designs.

**Chips**: NTRU · Polynomial Rings · Lattice · EESS#1

**Implements**: NTRU `src/main.ts:14`

**Attacks shown**: Lattice reduction `src/main.ts:216`

**Comment-only (named in code comments, not executed)**: RSA `src/polynomial.ts:16`

**References**: Dilithium, Falcon, FrodoKEM, Kyber, LWE, ML-KEM, NTT, RSA, Ring-LWE, Shor's algorithm

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-44598-6_2` — first seen README.md:202 (2×)
- `10.1007/3-540-69053-0_5` — first seen README.md:198 (2×)
- `10.1007/978-3-540-45146-4_14` — first seen README.md:201 (2×)
- `10.1007/978-3-540-74143-5_9` — first seen README.md:200 (2×)
- `10.1007/BF01457454` — first seen README.md:199 (2×)
- `10.1007/BFb0054868` — first seen README.md:197 (2×)
- `CRYPTO 2000` — first seen README.md:202 (2×)
- `CRYPTO 2003` — first seen README.md:201 (2×)
- `CRYPTO 2007` — first seen README.md:200 (2×)
- `doi.org/10.1007/3-540-44598-6_2` — first seen README.md:202 (2×)
- `doi.org/10.1007/3-540-69053-0_5` — first seen README.md:198 (2×)
- `doi.org/10.1007/978-3-540-45146-4_14` — first seen README.md:201 (2×)
- `doi.org/10.1007/978-3-540-74143-5_9` — first seen README.md:200 (2×)
- `doi.org/10.1007/BF01457454` — first seen README.md:199 (2×)
- `doi.org/10.1007/BFb0054868` — first seen README.md:197 (3×)
- `EUROCRYPT 1997` — first seen README.md:198 (2×)
- `FIPS 203` — first seen README.md:69 (6×)
- `NIST IR 8413` — first seen README.md:67 (4×)

**README — What Can Go Wrong**:

```text
- This raw profile can suffer decryption failure when a coefficient of `p·r·g + f·m` crosses the ±q/2 window. The demo has no derived failure bound; 100 passing trials are only a regression check.
- Key generation is probabilistic; some candidate `f` values are discarded.
- This TypeScript demo is not constant-time and can leak timing structure.
- The raw ciphertext has no authentication or standalone integrity check. The tamper exercise can report a difference only because the page retained the original plaintext.
- The hybrid profile does not carry over NTRU-443's security estimate because the construction, distributions, encoding, and validation behavior differ.
- Do not assign this code an IND-CPA or IND-CCA label without a proof for its exact construction. It intentionally omits the transforms and validation used by deployable schemes.
```

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:37
    - :37 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:46
    - :46 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:61
    - :61 `toContainText` expected `'Keypair ready', { timeout: 60_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:66
    - :66 `toContainText` expected `'Encoded', { timeout: 60_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:71
    - :71 `toContainText` expected `/Valid decryption|mismatch/, {` _(expression)_
- `keygen: the summary counts the attempts the log printed, and unlocks only h` — e2e/claims.spec.ts:80
    - :85 `toHaveText` expected `'No keypair generated yet.'` _(literal)_
    - :86 `toHaveText` expected `[` _(expression)_
    - :98 `expect` expected _no expected value_ _(none)_
    - :102 `expect` expected _no expected value_ _(none)_
    - :103 `expect` expected _no expected value_ _(none)_
    - :104 `expect` expected _no expected value_ _(none)_
    - :105 `expect` expected _no expected value_ _(none)_
    - :106 `expect` expected _no expected value_ _(none)_
    - :107 `expect` expected _no expected value_ _(none)_
    - :111 `expect` expected _no expected value_ _(none)_
    - :112 `toBe` expected `attempts` _(expression)_
    - :115 `expect` expected _no expected value_ _(none)_
    - :117 `expect` expected _no expected value_ _(none)_
    - :118 `expect` expected _no expected value_ _(none)_
    - :120 `expect` expected _no expected value_ _(none)_
    - :124 `toHaveText` expected `[` _(expression)_
- `publication boundary: the page does not transfer wire sizes or security claims` — e2e/claims.spec.ts:132
    - :137 `expect` expected _no expected value_ _(none)_
    - :140 `toContainText` expected _no expected value_ _(none)_
    - :143 `toContainText` expected _no expected value_ _(none)_
    - :146 `expect` expected _no expected value_ _(none)_
    - :149 `toContainText` expected _no expected value_ _(none)_
    - :152 `toContainText` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :160 `toContainText` expected _no expected value_ _(none)_
    - :165 `expect` expected _no expected value_ _(none)_
    - :166 `expect` expected _no expected value_ _(none)_
    - :167 `expect` expected _no expected value_ _(none)_
    - :168 `expect` expected _no expected value_ _(none)_
    - :169 `expect` expected _no expected value_ _(none)_
    - :170 `expect` expected _no expected value_ _(none)_
    - :171 `expect` expected _no expected value_ _(none)_
    - :172 `expect` expected _no expected value_ _(none)_
    - :174 `expect` expected _no expected value_ _(none)_
    - :175 `expect` expected _no expected value_ _(none)_
    - :176 `expect` expected _no expected value_ _(none)_
    - :177 `expect` expected _no expected value_ _(none)_
    - :178 `expect` expected _no expected value_ _(none)_
- `encode: the byte budget and the coefficient counts add up to N` — e2e/claims.spec.ts:185
    - :187 `toContainText` expected _no expected value_ _(none)_
    - :190 `toContainText` expected _no expected value_ _(none)_
    - :203 `toBe` expected `byteLength` _(expression)_
    - :204 `toBe` expected `MAX_BYTES` _(expression)_
    - :206 `toBe` expected `MAX_BYTES` _(expression)_
    - :216 `toBe` expected `Number(meta[2])` _(expression)_
    - :217 `toBe` expected `N` _(expression)_
    - :218 `toHaveAttribute` expected `'maxlength', meta[2]!` _(expression)_
    - :226 `toBe` expected `byteLength` _(expression)_
    - :229 `toBe` expected `byteLength * 6` _(expression)_
    - :230 `toBe` expected `N` _(expression)_
    - :233 `toBe` expected `N` _(expression)_
    - :236 `expect` expected _no expected value_ _(none)_
    - :237 `expect` expected _no expected value_ _(none)_
- `decrypt: the message round-trips and the walkthrough agrees with the pipeline` — e2e/claims.spec.ts:240
    - :251 `toHaveText` expected `[` _(expression)_
    - :261 `toHaveText` expected `'Valid decryption: m recovered exactly.'` _(literal)_
    - :262 `toHaveClass` expected `/status ok/` _(regex)_
    - :263 `toBe` expected `'Recovered text: ${message}'` _(expression)_
    - :265 `toHaveText` expected `[` _(expression)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :278 `expect` expected _no expected value_ _(none)_
    - :279 `expect` expected _no expected value_ _(none)_
    - :284 `toBe` expected `HALF_Q` _(expression)_
    - :286 `toBe` expected `HALF_Q` _(expression)_
    - :287 `expect` expected _no expected value_ _(none)_
    - :294 `toBe` expected `lift` _(expression)_
    - :295 `toBe` expected `margin` _(expression)_
    - :296 `toBe` expected `HALF_Q` _(expression)_
    - :300 `toEqual` expected `encoded` _(expression)_
    - :304 `toBe` expected `N` _(expression)_
    - :305 `expect` expected _no expected value_ _(none)_
    - :312 `toHaveText` expected _no expected value_ _(none)_
    - :315 `toHaveText` expected `'No result for the current message.'` _(literal)_
    - :316 `toBeDisabled` expected _no expected value_ _(none)_
    - :317 `toBeDisabled` expected _no expected value_ _(none)_
    - :318 `toHaveText` expected `''` _(literal)_
    - :319 `toHaveText` expected `[` _(expression)_
    - :325 `toHaveText` expected _no expected value_ _(none)_
    - :328 `toHaveText` expected `''` _(literal)_
    - :331 `toHaveText` expected `'Ciphertext ready. Click decrypt.'` _(literal)_
    - :332 `toHaveClass` expected `/status neutral/` _(regex)_
    - :333 `toHaveText` expected `[` _(expression)_
    - :339 `toHaveText` expected _no expected value_ _(none)_
    - :342 `toHaveText` expected `''` _(literal)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :347 `toHaveText` expected `'Recovered text: a different plaintext'` _(literal)_
- `tamper: a modified ciphertext breaks the congruence and is reported, and re-encrypting recovers` — e2e/claims.spec.ts:350
    - :365 `toContainText` expected `'Tampering demo'` _(literal)_
    - :366 `toHaveClass` expected `/status warn/` _(regex)_
    - :372 `toBe` expected `N` _(expression)_
    - :373 `expect` expected _no expected value_ _(none)_
    - :374 `expect` expected _no expected value_ _(none)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :378 `expect` expected _no expected value_ _(none)_
    - :381 `toHaveText` expected `[` _(expression)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :395 `toBe` expected `HALF_Q` _(expression)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :404 `toHaveText` expected `'Valid decryption: m recovered exactly.'` _(literal)_
    - :405 `toHaveText` expected `'Recovered text: Hé, NTRU 1996!'` _(literal)_
- `preconditions: each control refuses in order and says what is missing` — e2e/claims.spec.ts:408
    - :412 `toBeDisabled` expected _no expected value_ _(none)_
    - :413 `toBeDisabled` expected _no expected value_ _(none)_
    - :415 `toHaveText` expected `'Generate a keypair first.'` _(literal)_
    - :416 `toHaveClass` expected `/status warn/` _(regex)_
    - :427 `toHaveText` expected _no expected value_ _(none)_
    - :430 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :431 `toBeDisabled` expected _no expected value_ _(none)_
    - :435 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :437 `toBeEnabled` expected _no expected value_ _(none)_
    - :442 `toHaveText` expected _no expected value_ _(none)_
    - :445 `toBeDisabled` expected _no expected value_ _(none)_
    - :446 `toBeDisabled` expected _no expected value_ _(none)_
    - :448 `toHaveText` expected `[` _(expression)_
- `2D reduction: the determinant really is invariant and the basis really gets shorter` — e2e/claims.spec.ts:492
    - :498 `toBe` expected `0` _(literal)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :500 `expect` expected _no expected value_ _(none)_
    - :501 `toHaveText` expected `'Reduction in progress.'` _(literal)_
    - :504 `toBeCloseTo` expected `norm2d(start.b1), 2` _(expression)_
    - :505 `toBeCloseTo` expected `norm2d(start.b2), 2` _(expression)_
    - :506 `toBeCloseTo` expected `det2d(start.b1, start.b2), 0` _(expression)_
    - :513 `toBe` expected `current.step + 1` _(expression)_
    - :516 `toBeCloseTo` expected `norm2d(next.b1), 2` _(expression)_
    - :517 `toBeCloseTo` expected `norm2d(next.b2), 2` _(expression)_
    - :520 `toBe` expected `start.det` _(expression)_
    - :521 `toBeCloseTo` expected `det2d(next.b1, next.b2), 0` _(expression)_
    - :523 `toBeCloseTo` expected `Math.min(...next.norms), 3` _(expression)_
    - :525 `expect` expected _no expected value_ _(none)_
    - :529 `toEqual` expected `current.b2` _(expression)_
    - :530 `toEqual` expected `current.b1` _(expression)_
    - :531 `expect` expected _no expected value_ _(none)_
    - :536 `toEqual` expected `current.b1` _(expression)_
    - :537 `toBeCloseTo` expected `current.b2[0] - mu * current.b1[0], 6` _(expression)_
    - :538 `toBeCloseTo` expected `current.b2[1] - mu * current.b1[1], 6` _(expression)_
    - :546 `expect` expected _no expected value_ _(none)_
    - :548 `toBe` expected `0` _(literal)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :552 `toHaveText` expected `'Basis reduced: b₁ is a shortest lattice vector.'` _(literal)_
    - :553 `toBeDisabled` expected _no expected value_ _(none)_
    - :554 `toHaveText` expected `'Reduced'` _(literal)_
    - :559 `toBe` expected `0` _(literal)_
    - :560 `toBeEnabled` expected _no expected value_ _(none)_
    - :564 `toHaveText` expected _no expected value_ _(none)_
    - :569 `toBe` expected `done.total` _(expression)_
    - :570 `toBe` expected `fresh.det` _(expression)_
- `lattice attack: the recovered short vector really is (p·g ‖ f) as the page claims` — e2e/claims.spec.ts:583
    - :593 `toHaveLength` expected `smallN` _(expression)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :597 `expect` expected _no expected value_ _(none)_
    - :600 `toHaveText` expected _no expected value_ _(none)_
    - :603 `toHaveText` expected `'Reveal computed result'` _(literal)_
    - :604 `toContainText` expected _no expected value_ _(none)_
    - :609 `toContainText` expected _no expected value_ _(none)_
    - :619 `toHaveLength` expected `smallN` _(expression)_
    - :620 `toHaveLength` expected `smallN` _(expression)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :622 `expect` expected _no expected value_ _(none)_
    - :627 `toHaveLength` expected `smallN` _(expression)_
    - :628 `toHaveLength` expected `smallN` _(expression)_
    - :632 `expect` expected _no expected value_ _(none)_
    - :633 `expect` expected _no expected value_ _(none)_
    - :634 `toHaveText` expected _no expected value_ _(none)_
    - :641 `toHaveText` expected _no expected value_ _(none)_
    - :652 `toEqual` expected `expectedLeft` _(expression)_
    - :653 `toEqual` expected `expectedRight` _(expression)_
    - :655 `toEqual` expected `pg` _(expression)_
    - :656 `toEqual` expected `f` _(expression)_
    - :661 `toHaveText` expected _no expected value_ _(none)_
    - :664 `toContainText` expected _no expected value_ _(none)_
    - :667 `toHaveText` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (18897 bytes)
- `scripts/challenge-mutations.mjs` (14291 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19899 bytes):

```markdown
## What It Is

Browser-based educational demo of the original Hoffstein-Pipher-Silverman NTRU equations at `N = 443`, `p = 3`, `q = 2048`, and demo-selected weights `df = dg = dr = 143`. It is a raw teaching construction, not a published parameter set or a submitted/standardized NTRU PKE/KEM, and it claims no production security level.

The code uses `h = p · f⁻¹ · g (mod q)` with these fixed-weight distributions:

- N = 443
- p = 3
- q = 2048
- df = dg = dr = 143
- `f ∈ L(df, df − 1)`: 143 coefficients are +1 and 142 are −1
- `g ∈ L(dg, dg)` and `r ∈ L(dr, dr)`: 143 coefficients of each sign

The coefficient shapes come from the [original HPS paper](https://www.ntru.org/f/hps98.pdf), which defines `L_f = L(df, df − 1)`, `L_g = L(dg, dg)`, and the blinding space `L_φ = L(d, d)`. The demo itself chooses 143 for all three weights. Its `N = 443`, `p = 3`, `q = 2048` scale and the numeral 143 echo NTRU-443 in Table 1 of the official [first-round NTRUEncrypt supporting package](https://www.ntru.org/f/NTRUEncrypt.zip), but combining those values with the original equations is an educational hybrid—not the published NTRU-443 profile.

The original HPS convention defines `h_HPS = f⁻¹ · g (mod q)` and encrypts as `e = p · r · h_HPS + m`. This lab absorbs `p` into the public key, `h = p · h_HPS`, and therefore displays `e = r · h + m`. The two equations are algebraically equivalent; the lab now names the scaling convention explicitly.

The submitted scheme used `h = g/(p f + 1)`, padding, message masking, deterministic coins, and decrypt-and-verify rejection; this demo instead uses the raw equation above, a custom six-digit base-3 byte encoding with centered residue representatives, fresh random `r`, and no ciphertext validation. Its security and decryption-failure estimates therefore do not transfer.

Earlier revisions first mislabeled the profile as EESS#1 `ees443ep1`, then incorrectly moved the attribution to an earlier preprint. Neither is the source of this flat profile: `ees443ep1` is product-form, and Table 4 of the published [CT-RSA 2017 paper (author copy)](https://jmschanck.info/papers/20170110-ntruparams.pdf) gives the distinct product-form `N = 443` row `(d1, d2, d3, dg, dm) = (9, 8, 5, 148, 115)`. No security or decryption-failure estimate from either construction applies to this demo.

All polynomial arithmetic is implemented from scratch with `Int32Array` coefficients in the ring `Z[X]/(X^N - 1)`, including:

- cyclic convolution multiplication
- inversion modulo 3 via polynomial extended Euclidean algorithm
- inversion modulo 2048 via Hensel lifting from mod 2

The demo retains a key-generation retry fallback for a candidate `f` that is not invertible, although the current fixed-weight preset is unlikely to exercise it in an ordinary session. It then walks through encryption and decryption using:

`f · e ≡ p·r·g + f·m (mod q)`

In the **Challenge** at the end of the page, students write the lattice attack of Exhibit 3, Part B themselves in Python: they build the NTRU lattice of a fresh toy key (N = 9) from its public key h, reduce it with the lab's LLL and return a private key that must decrypt fresh ciphertexts.

It is built for two audiences at once. A newcomer gets a plain-language on-ramp, a message-encoding-first Exhibit 2 whose four equations unlock only when their objects exist, and an animated decryption pipeline that distinguishes centered-residue boundary distance from the unreduced integer witness. A professional gets the construction boundary stated explicitly and a computed small-instance lattice exercise: it builds a genuine tiny NTRU keypair, assembles its 2N-dimensional public lattice from `h` alone, computes a real LLL result, and reveals whether it recovers a useful private-key vector up to rotation and sign.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ntru-classic/blob/HEAD/README.md

---

## PQ Rotation

- **slug**: `crypto-lab-pq-rotation`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pq-rotation
- **live**: https://systemslibrarian.github.io/crypto-lab-pq-rotation/
- **commit_sha**: `f0cd606a3a86c81b5fb066e40ac17ce8a9deb035` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | PRIVACY  ·  **level**: intermediate  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, mutations, verification

**Name (H1)**: PQC Migration  — _read from src/main.ts_

**Subtitle**: Mosca's Inequality · Hybrid ECDSA-P256 + ML-DSA-65 · Fleet Rotation  — _read from src/main.ts_

**Description**: Score Mosca's inequality against your inventory, forge and tamper a hybrid dual-signature certificate to prove both signatures must verify, then run a canary-monitored fleet rotation with automatic rollback.  — _read from src/main.ts_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day requires the scale and speed to compromise a deployed public-key system. The year you choose is a planning assumption, independent of any hardware launch. An upgrade can take years, and traffic recorded before the switch may still be sensitive then.  — _read from src/main.ts_

**Card copy**: Plan a post-quantum migration that treats recorded-traffic secrecy and signing risk separately. Test hybrid certificate checks, deadlines, gradual canary rotation and rollback.

**Chips**: Hybrid X.509 · CNSA 2.0 · Key Rotation · Migration Planner

**Implements**: ML-DSA `src/hybrid-cert.ts:2`, P-256 `src/hybrid-cert.ts:1`, SHA-256 `src/hybrid-cert.ts:70`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: DSA `src/timeline-engine.ts:123`, ECDSA `src/timeline-engine.ts:125`, RSA `src/timeline-engine.ts:411`, SLH-DSA `src/timeline-engine.ts:123`

**References**: AES, DSA, Diffie-Hellman, Dilithium, ECDH, ECDSA, Ed25519, Kyber, ML-KEM, RSA, RSA-OAEP, TLS 1.3, X25519

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/msp.2018.3761723` — first seen README.md:96 (3×)
- `10.1109/msp.2018.3761723.` — first seen e2e/reading-check.ts:4 (1×)
- `10.1137/s0097539795293172` — first seen README.md:95 (3×)
- `10.1137/s0097539795293172.` — first seen e2e/reading-check.ts:4 (1×)
- `10.17487/RFC10073` — first seen README.md:101 (3×)
- `10.17487/RFC10073.` — first seen e2e/reading-check.ts:4 (1×)
- `10.17487/RFC5280` — first seen README.md:100 (3×)
- `10.17487/RFC5280.` — first seen e2e/reading-check.ts:4 (1×)
- `10.48550/arxiv.2607.20800` — first seen README.md:102 (3×)
- `10.48550/arxiv.2607.20800.` — first seen e2e/reading-check.ts:4 (1×)
- `10.48550/arxiv.2612.11354` — first seen README.md:97 (3×)
- `10.48550/arxiv.2612.11354.` — first seen e2e/reading-check.ts:4 (1×)
- `10.6028/NIST.FIPS.204` — first seen README.md:99 (3×)
- `10.6028/NIST.FIPS.204.` — first seen e2e/reading-check.ts:4 (1×)
- `10.6028/NIST.IR.8547` — first seen README.md:98 (3×)
- `10.6028/NIST.IR.8547.` — first seen e2e/reading-check.ts:4 (1×)
- `doi.org/10.1109/msp.2018.3761723` — first seen README.md:96 (2×)
- `doi.org/10.1137/s0097539795293172` — first seen README.md:95 (2×)
- `doi.org/10.17487/RFC10073` — first seen README.md:101 (2×)
- `doi.org/10.17487/RFC5280` — first seen README.md:100 (2×)
- `doi.org/10.48550/arxiv.2607.20800` — first seen README.md:102 (2×)
- `doi.org/10.48550/arxiv.2612.11354` — first seen README.md:97 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:99 (2×)
- `doi.org/10.6028/NIST.IR.8547` — first seen README.md:98 (2×)
- `ePrint 2026/2297` — first seen README.md:46 (1×)
- `eprint.iacr.org/2026/2297` — first seen README.md:46 (2×)
- `FIPS 204` — first seen README.md:99 (4×)
- `NIST IR 8547` — first seen README.md:50 (7×)
- `RFC 10073` — first seen README.md:69 (6×)
- `RFC 5280` — first seen README.md:46 (4×)
- `rfc10073` — first seen README.md:69 (2×)

**README — What Can Go Wrong**:

```text
- **Compatibility downgrade.** Adding an alternative PQ signature does not protect a client that still accepts a traditional-only replacement after a classical CA key is compromised. [Strenzke, ePrint 2026/2297 (approved October 4, 2026)](https://eprint.iacr.org/2026/2297) analyzes ITU-T Catalyst/MCA extensions and demonstrates this behavior in wolfSSL. This is an attack-model-conditional preprint, not a break of this lab's AND verifier. Relying-party policy must require the intended PQ protection throughout the accepted path; ordinary RFC 5280 validation remains necessary.
- **Timeline optimism.** Most enterprise migrations require multi-year sequencing. Delayed starts compress risk into profile-specific planning targets.
- **Skipping crypto-agility.** Without abstraction layers and policy-driven crypto selection, migration costs explode and rollback is unsafe.
- **Partial inventory.** Teams often miss firmware signing, CA hierarchy elements, or application signing paths and discover blockers late.
- **Confusing authentication and confidentiality.** A long-lived RSA root CA or firmware signing key requires PQ migration for future authenticity but does not, on its own, let an attacker decrypt previously recorded traffic. The inventory separately records example X25519 key exchange for TLS, ECDH-P256 for VPN, and RSA encryption for S/MIME. Listed signature algorithms cannot establish HNDL exposure by themselves. [NIST IR 8547 final report, §§3–3.1.3 (27 October 2026)](https://csrc.nist.gov/pubs/ir/8547/final) distinguishes code signing/authentication from confidentiality-bearing key establishment. The sample algorithms and CRQC/migration years are teaching assumptions; an actual migration assessment must inventory deployed key exchange and encryption choices.
- **Root CA drag.** Root trust anchors are long-lived and distributed across many trust stores; rotating them is a slow, high-coordination process.
- **Vendor asymmetry.** Some suppliers have clear PQ roadmaps; others do not. Migration is only as fast as the slowest dependency.
- **Capacity and size effects.** Hybrid and PQ artifacts are larger, affecting TLS handshake behavior, CT logging, and constrained network paths.
- **Weak observability.** If you cannot measure algorithm usage by traffic and endpoint class, governance reporting is unreliable.
```

**Claims tested** (e2e/claims.spec.ts, 37 test(s)):

- `certificate model states its construction and downgrade policy` — e2e/claims.spec.ts:53
    - :55 `toContainText` expected `'ITU-T Catalyst/MCA'` _(literal)_
    - :56 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/2297'` _(expression)_
    - :58 `toContainText` expected `'algorithm-diversity protection cheaply, not backward compatibility'` _(literal)_
    - :59 `toContainText` expected `'buy backward compatibility cheaply'` _(literal)_
- `the shared skip link targets and focuses the real main landmark` — e2e/claims.spec.ts:62
    - :64 `toHaveAttribute` expected `'href', '#main-content'` _(expression)_
    - :67 `expect` expected _no expected value_ _(none)_
    - :83 `expect` expected _no expected value_ _(none)_
    - :121 `toBe` expected `sigs[0]` _(expression)_
    - :122 `toBe` expected `sigs[1]` _(expression)_
    - :123 `toBe` expected `trusted ? 'VALID' : 'FORGED'` _(expression)_
    - :124 `toBe` expected `!trusted` _(expression)_
    - :126 `toBe` expected `chain[2] === 'VALID' && chain[3] === 'VALID'` _(expression)_
    - :127 `toBe` expected `trusted` _(expression)_
    - :128 `toBe` expected `!trusted` _(expression)_
    - :129 `toHaveText` expected _no expected value_ _(none)_
    - :152 `toBeEnabled` expected `{ timeout: 180_000 }` _(expression)_
    - :153 `toHaveText` expected `'Run Rotation'` _(literal)_
    - :169 `toBeVisible` expected _no expected value_ _(none)_
    - :173 `toEqual` expected `[]` _(expression)_
- `the inventory tiles are exactly the table and the verdict they summarise` — e2e/claims.spec.ts:180
    - :182 `expect` expected _no expected value_ _(none)_
    - :186 `toHaveLength` expected `3` _(literal)_
    - :189 `toBe` expected `tableTotal` _(expression)_
    - :194 `expect` expected _no expected value_ _(none)_
    - :195 `toBe` expected `num(/of the (\d+) catalogued systems/.exec(await text(page, '#timeline .planner-count'))![1])` _(expression)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :202 `toBe` expected `vulnerable` _(expression)_
    - :203 `expect` expected _no expected value_ _(none)_
    - :207 `toBe` expected `Math.round((exposed / catalogued) * 100)` _(expression)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :211 `toHaveClass` expected `exposed > 0 ? /bad/ : /good/` _(expression)_
- `the worked example is Mosca's inequality evaluated at the slider settings` — e2e/claims.spec.ts:214
    - :216 `toBe` expected `await page.locator('#crqc-slider').inputValue()` _(expression)_
    - :218 `toBe` expected `await page.locator('#migration-slider').inputValue()` _(expression)_
    - :222 `toBe` expected `Math.max(0, crqcYear - new Date().getUTCFullYear())` _(expression)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :231 `toBe` expected `migrationYears` _(expression)_
    - :232 `toBe` expected `z` _(expression)_
    - :233 `toBe` expected `x + y` _(expression)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :240 `expect` expected _no expected value_ _(none)_
    - :247 `expect` expected _no expected value_ _(none)_
- `each HNDL row states the exposure its own numbers imply` — e2e/claims.spec.ts:251
    - :256 `expect` expected _no expected value_ _(none)_
    - :259 `expect` expected _no expected value_ _(none)_
    - :262 `toBe` expected `Math.max(0, shelfLife - z)` _(expression)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :264 `toBe` expected `crqcYear` _(expression)_
- `moving the CRQC slider re-derives every dependent number, leaving none stale` — e2e/claims.spec.ts:268
    - :279 `toHaveText` expected `'2045'` _(literal)_
    - :281 `toBe` expected `2045 - new Date().getUTCFullYear()` _(expression)_
    - :286 `expect` expected _no expected value_ _(none)_
    - :287 `toBe` expected _no expected value_ _(none)_
    - :294 `toEqual` expected `before.rows` _(expression)_
    - :296 `expect` expected _no expected value_ _(none)_
    - :298 `toBe` expected `Number(parsed[1]) - z` _(expression)_
    - :300 `expect` expected _no expected value_ _(none)_
- `switching the inventory demo replaces every figure derived from it` — e2e/claims.spec.ts:303
    - :311 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :312 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :313 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :318 `toBe` expected `total` _(expression)_
    - :319 `toBe` expected `govTotal` _(expression)_
    - :323 `toBe` expected `govItems` _(expression)_
    - :324 `toBe` expected `govWorstCase` _(expression)_
    - :325 `toBe` expected `items` _(expression)_
    - :327 `toBe` expected `items` _(expression)_
- `every size bar totals its own segments, and all three share one byte scale` — e2e/claims.spec.ts:355
    - :357 `toHaveLength` expected `3` _(literal)_
    - :363 `toBe` expected `bar.total` _(expression)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :367 `expect` expected _no expected value_ _(none)_
    - :381 `toBe` expected `envelope` _(expression)_
    - :382 `toBe` expected `envelope` _(expression)_
    - :383 `toBe` expected `classical.total + pqPub + pqSig` _(expression)_
    - :384 `toBe` expected `hybrid.total - classicalPub - classicalSig` _(expression)_
    - :388 `toBe` expected `33` _(literal)_
    - :389 `toBe` expected `64` _(literal)_
    - :390 `toBe` expected `ML_DSA_65_PUBKEY_BYTES` _(expression)_
    - :391 `toBe` expected `ML_DSA_65_SIG_BYTES` _(expression)_
    - :399 `toBeCloseTo` expected `(seg.bytes / scaleMax) * 100, 2` _(expression)_
    - :403 `toBe` expected `'ML-DSA sig'` _(literal)_
    - :404 `expect` expected _no expected value_ _(none)_
- `the size prose quotes the ratios the measured bytes imply` — e2e/claims.spec.ts:407
    - :413 `expect` expected _no expected value_ _(none)_
    - :416 `expect` expected _no expected value_ _(none)_
    - :419 `expect` expected _no expected value_ _(none)_
    - :425 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
- `failed live key generation shows no fallback sizes or verification result` — e2e/claims.spec.ts:433
    - :444 `toBeVisible` expected _no expected value_ _(none)_
    - :445 `toContainText` expected `'No certificate sizes or verification result are shown'` _(literal)_
    - :446 `toHaveCount` expected `0` _(literal)_
    - :447 `toHaveCount` expected `0` _(literal)_
- `the certificate view buttons focus exactly one bar each` — e2e/claims.spec.ts:450
    - :453 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :454 `toHaveCount` expected `1` _(literal)_
    - :455 `toHaveClass` expected `/focus/` _(regex)_
    - :457 `toHaveCount` expected `1` _(literal)_
- `an untampered certificate is trusted, with the whole chain intact` — e2e/claims.spec.ts:465
    - :466 `toEqual` expected `['intact', 'matches', 'VALID', 'VALID', 'VERIFIED']` _(expression)_
    - :467 `toEqual` expected `[false, false, false, false, false]` _(expression)_
    - :468 `toEqual` expected `['VALID', 'VALID', 'VALID']` _(expression)_
    - :470 `toHaveText` expected `'Both signatures verified'` _(literal)_
    - :471 `toHaveText` expected `/No byte flipped/` _(regex)_
    - :472 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
- `forging the classical signature fails only that branch, and names the flipped bit` — e2e/claims.spec.ts:475
    - :477 `toHaveText` expected `'Rejected — classical signature forged'` _(literal)_
    - :481 `toEqual` expected `['intact', 'matches', 'FORGED', 'VALID', 'FORGED']` _(expression)_
    - :482 `toEqual` expected `[false, false, true, false, true]` _(expression)_
    - :483 `toEqual` expected `['FORGED', 'VALID', 'FORGED']` _(expression)_
    - :485 `toContainText` expected `'ML-DSA-65 still does'` _(literal)_
    - :488 `toHaveText` expected `'ECDSA-P256 signature, byte 0'` _(literal)_
    - :491 `toBe` expected `1` _(literal)_
- `forging the PQ signature fails only that branch, and names the flipped bit` — e2e/claims.spec.ts:494
    - :496 `toHaveText` expected `'Rejected — PQ signature forged'` _(literal)_
    - :498 `toEqual` expected `['intact', 'matches', 'VALID', 'FORGED', 'FORGED']` _(expression)_
    - :499 `toEqual` expected `[false, false, false, true, true]` _(expression)_
    - :500 `toEqual` expected `['VALID', 'FORGED', 'FORGED']` _(expression)_
    - :502 `toContainText` expected `'classical ECDSA still does'` _(literal)_
    - :504 `toHaveText` expected `'ML-DSA-65 signature, byte 0'` _(literal)_
    - :507 `toBe` expected `1` _(literal)_
- `altering the body breaks the hash and both signatures at once` — e2e/claims.spec.ts:510
    - :512 `toHaveText` expected `'Rejected — certificate contents altered'` _(literal)_
    - :516 `toEqual` expected `['ALTERED', 'MISMATCH', 'FORGED', 'FORGED', 'FORGED']` _(expression)_
    - :517 `toEqual` expected `[true, true, true, true, true]` _(expression)_
    - :518 `toEqual` expected `['FORGED', 'FORGED', 'FORGED']` _(expression)_
    - :520 `toContainText` expected `'SHA-256 hash no longer matches'` _(literal)_
    - :524 `toHaveText` expected `'certificate body → SHA-256 hash, byte 0'` _(literal)_
    - :527 `toBe` expected `before` _(expression)_
    - :528 `toMatch` expected `/^0x[0-9A-F]{2}$/` _(regex)_
- `reset re-issues a certificate and retracts every forged verdict` — e2e/claims.spec.ts:531
    - :533 `toHaveText` expected `/^Rejected/` _(regex)_
    - :540 `toHaveText` expected `'Both signatures verified'` _(literal)_
    - :541 `toEqual` expected `['intact', 'matches', 'VALID', 'VALID', 'VERIFIED']` _(expression)_
    - :542 `toEqual` expected `['VALID', 'VALID', 'VALID']` _(expression)_
    - :544 `toHaveText` expected `/No byte flipped/` _(regex)_
    - :545 `toHaveCount` expected `0` _(literal)_
    - :546 `toBe` expected `''` _(literal)_
    - :547 `toHaveCount` expected `1` _(literal)_
    - :548 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :553 `toHaveText` expected `'Rejected — classical signature forged'` _(literal)_
- `every phase bar agrees with its own count, percentage and glyph bar` — e2e/claims.spec.ts:560
    - :562 `toHaveCount` expected `5` _(literal)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :572 `toBe` expected `index + 1` _(expression)_
    - :575 `toBe` expected `items` _(expression)_
    - :576 `expect` expected _no expected value_ _(none)_
    - :577 `toBe` expected `((Number(done) / Number(total)) * 100).toFixed(1)` _(expression)_
    - :581 `toHaveLength` expected `16` _(literal)_
    - :582 `toHaveLength` expected _no expected value_ _(none)_
    - :588 `expect` expected _no expected value_ _(none)_
    - :590 `expect` expected _no expected value_ _(none)_
    - :594 `expect` expected _no expected value_ _(none)_
    - :595 `expect` expected _no expected value_ _(none)_
    - :605 `toHaveLength` expected `4` _(literal)_
    - :614 `expect` expected _no expected value_ _(none)_
    - :617 `toBe` expected `expectedFirstHybrid` _(expression)_
    - :618 `toBe` expected `expectedHalfCoverage` _(expression)_
    - :619 `toBeCloseTo` expected `expectedFullYears, 1` _(expression)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :630 `toBe` expected `expectedWarning` _(expression)_
- `the Doom Meter is derived from the milestone dates rendered above it` — e2e/claims.spec.ts:633
- `switching framework re-derives the milestones and the Doom Meter, leaving none stale` — e2e/claims.spec.ts:637
    - :640 `toContainText` expected `'EU NIS'` _(literal)_
    - :645 `toEqual` expected `euDates` _(expression)_
    - :646 `toBe` expected `euDoom` _(expression)_
    - :647 `toContainText` expected `'CNSA 2.0'` _(literal)_
    - :648 `toContainText` expected `'EU NIS'` _(literal)_
    - :654 `toEqual` expected `cnsaDates` _(expression)_
    - :657 `toContainText` expected `'Guidance'` _(literal)_
- `a clean rotation ends on hybrid, with a duration and step count the form implies` — e2e/claims.spec.ts:675
    - :679 `toEqual` expected `{` _(expression)_
    - :685 `toContainText` expected `'Fleet before rotation'` _(literal)_
    - :686 `toHaveText` expected `['No simulation run yet.']` _(expression)_
    - :693 `toBeCloseTo` expected `100, 1` _(expression)_
    - :694 `toBe` expected `100` _(literal)_
    - :695 `toBeCloseTo` expected `100, 1` _(expression)_
    - :707 `toBeCloseTo` expected `expectedDuration, 2` _(expression)_
    - :708 `toBe` expected `expectedSteps` _(expression)_
    - :710 `toBe` expected `pct(metrics.Hybrid)` _(expression)_
    - :711 `toHaveText` expected `'Rotation completed with phase gates satisfied.'` _(literal)_
    - :712 `toHaveClass` expected `/info/` _(regex)_
    - :717 `expect` expected _no expected value_ _(none)_
    - :721 `toEqual` expected `stageList.slice(-rolloutStages.length)` _(expression)_
    - :724 `toBe` expected `monitor * 2` _(expression)_
    - :730 `toHaveCount` expected `1` _(literal)_
    - :731 `toHaveCount` expected `0` _(literal)_
    - :732 `toHaveCount` expected `await dots.count()` _(expression)_
    - :733 `toHaveAttribute` expected `'aria-label', /, canary$/` _(expression)_
    - :734 `toContainText` expected `'After rotation: servers recoloured to hybrid'` _(literal)_
- `every injected failure rolls back, and the page names the gate that failed` — e2e/claims.spec.ts:737
    - :751 `toBe` expected `option` _(expression)_
    - :755 `toEqual` expected `{ 'Classical Only': 100, Hybrid: 0, 'Pure PQ': 0, 'Traffic on Hybrid or PQ': 0 }` _(expression)_
    - :756 `toHaveCount` expected `0` _(literal)_
    - :757 `toHaveCount` expected _no expected value_ _(none)_
    - :762 `toHaveText` expected `'Rotation failed a phase gate and rolled back safely.'` _(literal)_
    - :763 `toHaveClass` expected `/error/` _(regex)_
    - :764 `toHaveAttribute` expected `'role', 'alert'` _(expression)_
    - :765 `expect` expected _no expected value_ _(none)_
    - :770 `expect` expected _no expected value_ _(none)_
    - :772 `toBe` expected `expectedStage` _(expression)_
    - :773 `toMatch` expected `option.startsWith('rotate') ? /Injected .* failure/ : /Observed/` _(expression)_
    - :779 `expect` expected _no expected value_ _(none)_
    - :780 `expect` expected _no expected value_ _(none)_
    - :781 `expect` expected _no expected value_ _(none)_
- `the rotation form survives re-renders and the run honours what it says` — e2e/claims.spec.ts:785
    - :796 `toHaveText` expected `'Rejected — PQ signature forged'` _(literal)_
    - :797 `toEqual` expected `['2', '25,75,100', 'rotate_50']` _(expression)_
    - :800 `toHaveText` expected `'2040'` _(literal)_
    - :801 `toEqual` expected `['2', '25,75,100', 'rotate_50']` _(expression)_
    - :804 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :805 `toEqual` expected `['2', '25,75,100', 'rotate_50']` _(expression)_
    - :808 `toHaveText` expected `'Choose a failure point in the current rollout plan.'` _(literal)_
    - :809 `toHaveText` expected `'No simulation run yet.'` _(literal)_
    - :813 `toContainText` expected `'the 75% rollout stage failed its gate'` _(literal)_
    - :818 `toEqual` expected `['2', '25,75,100', 'none']` _(expression)_
    - :824 `toEqual` expected `[25, 75, 100]` _(expression)_
    - :828 `toBe` expected `true` _(expression)_
    - :832 `toBeCloseTo` expected `3.25 + 2 + 3 * (1 + 4), 2` _(expression)_
    - :833 `toBe` expected `4 + 3 * 2 + 1` _(expression)_
- `rotation form text cannot create markup when another control re-renders the dashboard` — e2e/claims.spec.ts:836
    - :842 `toHaveCount` expected `0` _(literal)_
    - :843 `toHaveValue` expected `payload` _(expression)_
- `each out-of-range rotation input is refused by name, and the button stays alive` — e2e/claims.spec.ts:846
    - :858 `toHaveText` expected `message` _(expression)_
    - :859 `toHaveAttribute` expected `'role', 'alert'` _(expression)_
    - :860 `toHaveText` expected `['No simulation run yet.']` _(expression)_
    - :862 `toBeEnabled` expected _no expected value_ _(none)_
    - :863 `toHaveText` expected `'Run Rotation'` _(literal)_
    - :865 `toBe` expected `value` _(expression)_
    - :876 `toHaveText` expected `'Rotation completed with phase gates satisfied.'` _(literal)_
    - :877 `toBe` expected `100` _(literal)_
- `the self-test suite runs every check and its headline matches the list` — e2e/claims.spec.ts:885
    - :888 `toHaveText` expected `/Run the suite/` _(regex)_
    - :890 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :894 `expect` expected _no expected value_ _(none)_
    - :899 `toHaveText` expected `'${passed}/${total} checks passed'` _(expression)_
    - :900 `toHaveLength` expected `total` _(expression)_
    - :902 `toEqual` expected `[]` _(expression)_
    - :903 `toBe` expected `total` _(expression)_
    - :907 `expect` expected _no expected value_ _(none)_
    - :911 `toBeEnabled` expected _no expected value_ _(none)_
    - :912 `toHaveText` expected `'Run verification suite'` _(literal)_
- `Canada model-date edits update planning while published milestones and scope remain intact` — e2e/claims.spec.ts:916
    - :918 `toContainText` expected `'non-classified'` _(literal)_
    - :920 `toContainText` expected `'annually'` _(literal)_
    - :922 `toHaveValue` expected `'2028-12-31'` _(literal)_
    - :925 `toContainText` expected `'stay in chronological order'` _(literal)_
    - :926 `toHaveValue` expected `'2028-12-31'` _(literal)_
    - :927 `expect` expected _no expected value_ _(none)_
    - :928 `toBe` expected `oldSchedule` _(expression)_
    - :929 `toContainText` expected `'not an official milestone'` _(literal)_
    - :931 `toHaveValue` expected `'2029-03-01'` _(literal)_
    - :932 `expect` expected _no expected value_ _(none)_
    - :933 `toHaveCount` expected `0` _(literal)_
    - :934 `toBe` expected `official` _(expression)_
- `a rotation input cannot break out of the attribute it is rendered into` — e2e/claims.spec.ts:938
    - :959 `toHaveValue` expected `payload` _(expression)_
    - :960 `expect` expected _no expected value_ _(none)_
    - :962 `toHaveCount` expected `0` _(literal)_
    - :963 `toBe` expected `false` _(expression)_
- `certificate model distinguishes the published RFC from its JSON teaching format` — e2e/claims.spec.ts:966
    - :969 `toBeVisible` expected _no expected value_ _(none)_
    - :970 `toContainText` expected `'RFC 10073'` _(literal)_
    - :971 `toContainText` expected `'November 2026, Proposed Standard'` _(literal)_
    - :972 `toContainText` expected `'signs a JSON body'` _(literal)_
    - :973 `toContainText` expected `'does not implement DER certificates'` _(literal)_
    - :974 `toContainText` expected `'does not claim RFC conformance'` _(literal)_
    - :975 `toHaveCount` expected `1` _(literal)_
- `the EU and CNSA profiles separate published dates from the classroom model` — e2e/claims.spec.ts:978
    - :981 `toContainText` expected `'End of 2026'` _(literal)_
    - :982 `toContainText` expected `'End of 2030'` _(literal)_
    - :983 `toContainText` expected `'By 2035'` _(literal)_
    - :984 `toHaveValue` expected `'2028-12-31'` _(literal)_
    - :986 `toContainText` expected `'December 31, 2031'` _(literal)_
    - :987 `toContainText` expected `'must use'` _(literal)_
- `NIST / NSA guidance note (December 2026)` — e2e/claims.spec.ts:1030
    - :1033 `toHaveCount` expected `1` _(literal)_
- `(a) cites both official sources` — e2e/claims.spec.ts:1037
    - :1039 `expect` expected _no expected value_ _(none)_
    - :1040 `expect` expected _no expected value_ _(none)_
    - :1042 `toEqual` expected `[NIST_URL, NSA_URL]` _(expression)_
    - :1043 `toMatch` expected `/utm_|opencryptology/` _(regex)_
- `(b) carries the classification` — e2e/claims.spec.ts:1046
    - :1047 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats: no IR 8547 amendment, no new deadline, NSS kept separate` — e2e/claims.spec.ts:1050
    - :1053 `expect` expected _no expected value_ _(none)_
    - :1055 `toMatch` expected `/amend(s|ed|ing)? IR 8547/i` _(regex)_
    - :1058 `expect` expected _no expected value_ _(none)_
    - :1060 `toMatch` expected `/advises an immediate|immediate (CNSA 2\.0 )?transition|National Security Systems only/i` _(regex)_
    - :1063 `toBe` expected `false` _(expression)_
    - :1066 `toHaveCount` expected `1` _(literal)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:1069
    - :1072 `toBe` expected `false` _(expression)_
- `extra: the note contains no date other than the two statement dates` — e2e/claims.spec.ts:1076
    - :1077 `toEqual` expected `[]` _(expression)_
- `(e) lab outputs are unchanged apart from the note` — e2e/claims.spec.ts:1080
    - :1089 `toBe` expected `expected` _(expression)_
    - :1104 `expect` expected _no expected value_ _(none)_
    - :1109 `expect` expected _no expected value_ _(none)_
- `(f) README carries the same citations, label and caveats` — e2e/claims.spec.ts:1122
    - :1125 `expect` expected _no expected value_ _(none)_
    - :1127 `expect` expected _no expected value_ _(none)_
    - :1128 `expect` expected _no expected value_ _(none)_
    - :1129 `expect` expected _no expected value_ _(none)_
    - :1130 `expect` expected _no expected value_ _(none)_
    - :1131 `expect` expected _no expected value_ _(none)_
    - :1132 `expect` expected _no expected value_ _(none)_
    - :1135 `expect` expected _no expected value_ _(none)_
    - :1137 `toMatch` expected `/advises an immediate|immediate (CNSA 2\.0 )?transition|National Security Systems only/i` _(regex)_
    - :1138 `toEqual` expected `[]` _(expression)_
    - :1139 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 19781 bytes):

```markdown
## What It Is

`crypto-lab-pq-rotation` is a browser-based interactive planner for post-quantum cryptography migration, focused on real deployment operations rather than algorithm theory. It models the end-to-end transition from cryptographic inventory through hybrid deployment to pure PQC in a five-phase program.

A numbered **exhibit strip** below the hero links to each exhibit in page order. The exhibit headings carry the causal spine — urgency justifies the hybrid fix, the fix has a size cost, deadlines sequence the work, and staged rotation ships it. Jargon (HNDL, composite signatures, canary) is glossed in one plain sentence on first use, in the same style as the Mosca card.

The demo includes:

- **Q-Day** is the assumed year when a quantum computer can compromise a deployed public-key system in practice. Fault tolerance controls errors, but a reliable machine can still be too small or slow. A vendor’s release date alone cannot set the CRQC year.
- An interactive **Mosca's-inequality** model (X + Y > Z) with adjustable CRQC year and migration time. Its worked example is selected only from inventory entries with an explicit classical key-establishment or public-key encryption algorithm. The HNDL planning score is a modeled threshold, not observed interception or actual decryption.
- Composite-style hybrid certificate models with classical + PQ signatures (ECDSA-P256 + ML-DSA-65) and **mandatory AND verification**. The signed body is JSON; the X.509 envelope size is modeled, while key and signature sizes are measured. This does not implement DER X.509 certificates, the IETF composite-signature wire format, or ITU-T Catalyst/MCA alternative-signature extensions. To-scale stacked bars show the envelope, public keys, and signatures.
- A **tamper lab** on the real certificate: forge the classical signature, the PQ signature, or the body and watch verification react live. A **certificate-structure diagram** (Body → SHA-256 hash → {classical sig, PQ sig} → combined signature result) turns the affected block red and shows the actual flipped hex byte before/after — showing that this model requires both signatures to verify. This is one step of certificate processing, separate from deciding whether to trust the issuing path or identity.
- A timeline engine that aligns migration actions with major scoped policy/guidance/planning profiles (CNSA 2.0, EU NIS, UK NCSC, Australia ASD, Germany BSI, Canada CCCS). Each phase bar is a **self-explaining count** (how many inventory items are due by today) with one concrete example action and its planned date; the Doom Meter numbers are traced back to separately labeled guidance or model-choice planning dates.
- A rolling key rotation simulator with canary deployment, monitoring windows, staged rollout, and automatic rollback, visualized as a **fleet dot grid** that recolours classical → hybrid as stages roll out, highlights the single canary, and reverts to classical on an injected-failure rollback.
- An **in-browser verification suite** that runs the lab's own cryptographic self-tests so you can confirm none of the results are faked.
- An **"About this demo"** fold at the bottom with a greenfield PQ-aware architecture example, accessibility notes, and links to companion labs.

It uses real cryptographic primitives:

- ECDSA-P256 from `@noble/curves`
- ML-DSA-65 from `@noble/post-quantum`

Primitive key and signature sizes are measured in the browser. Displayed certificate envelopes and combined certificate totals are modeled. A classical ECDSA-P256 leaf certificate is ~1.2 KB; the hybrid equivalent is ~6.5 KB (≈5.4× larger), and the cryptographic material alone — public key plus signature — grows roughly 55× once ML-DSA-65's 1,952-byte key and 3,309-byte signature are added. This makes the size and operational tradeoffs of hybrid deployment concrete rather than asserted.
```

Full README: https://github.com/systemslibrarian/crypto-lab-pq-rotation/blob/HEAD/README.md

---

## PQ TLS Handshake

- **slug**: `crypto-lab-pq-tls-handshake`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pq-tls-handshake
- **live**: https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/
- **commit_sha**: `a136cae65e0512c9c7a4027e6248779bea9d3e48` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, mutations, verification

**Name (H1)**: X25519MLKEM768  — _read from src/main.ts_

**Subtitle**: Hybrid PQ key exchange · TLS 1.3 · X25519 + ML-KEM-768  — _read from src/main.ts_

**Description**: A browser simulation of the hybrid key-exchange portion of TLS 1.3 — watch the client combine an X25519 and an ML-KEM-768 key share on the wire and feed the concatenated secret into the TLS 1.3 key schedule.  — _read from src/main.ts_

**Why it matters**: Recorded traffic may outlive the security of classical key exchange. Hybrid key exchange combines both secrets in one negotiated group. Its confidentiality goal depends on at least one secure component and correct combination and TLS integration.  — _read from src/main.ts_

**Card copy**: The hybrid post-quantum TLS key exchange X25519MLKEM768, with teaching Hello messages, TLS 1.3 handshake-secret derivation and a size comparison with classical X25519.

**Chips**: TLS 1.3 · X25519MLKEM768 · Key Schedule · Hybrid PQC

**Implements**: HKDF `src/primitives.ts:116`, HMAC `src/primitives.ts:71`, ML-KEM `src/primitives.ts:92`, SHA-256 `src/primitives.ts:66`, TLS 1.3 `src/handshake.ts:28`, X25519 `src/primitives.ts:77`

**Attacks shown**: Discrete log `src/main.ts:417`

**Comment-only (named in code comments, not executed)**: ECDH `src/handshake.ts:75`

**References**: AES, Diffie-Hellman, ECDH, Ed25519, Kyber, RSA, Shor's algorithm, Simon

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-031-30589-4_15` — first seen README.md:84 (2×)
- `10.1007/978-3-319-76578-5_7` — first seen README.md:83 (2×)
- `10.1137/S0097539795293172` — first seen README.md:82 (2×)
- `10.17487/RFC10024` — first seen README.md:81 (2×)
- `10.17487/RFC5869` — first seen README.md:88 (2×)
- `10.17487/RFC7748` — first seen README.md:86 (2×)
- `10.17487/RFC9846` — first seen README.md:87 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:85 (2×)
- `doi.org/10.1007/978-3-031-30589-4_15` — first seen README.md:84 (2×)
- `doi.org/10.1007/978-3-319-76578-5_7` — first seen README.md:83 (2×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:82 (2×)
- `doi.org/10.17487/RFC10024` — first seen README.md:81 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:88 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:86 (2×)
- `doi.org/10.17487/RFC9846` — first seen README.md:87 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:85 (2×)
- `eprint.iacr.org/2019/1447` — first seen README.md:142 (1×)
- `eprint.iacr.org/2021/1019` — first seen README.md:142 (3×)
- `eprint.iacr.org/2021/725` — first seen README.md:142 (1×)
- `EUROCRYPT 2023` — first seen README.md:84 (2×)
- `FIPS 203` — first seen README.md:85 (2×)
- `RFC 10024` — first seen README.md:5 (9×)
- `RFC 5869` — first seen README.md:88 (11×)
- `RFC 7748` — first seen README.md:86 (2×)
- `RFC 8448` — first seen README.md:119 (7×)
- `RFC 9846` — first seen README.md:21 (12×)
- `rfc10024` — first seen README.md:5 (3×)
- `rfc5869` — first seen scripts/phase-checks.ts:355 (7×)

**README — What Can Go Wrong**:

```text
- **Packetization**: a larger TLS record can span TCP segments. Actual payload size depends on path MTU, MSS and headers. IP fragmentation is distinct from TCP segmentation.
- **Implementation side-channels**: educational code in JavaScript/TypeScript is not constant-time and is not suitable for protecting long-term secrets.
- **Downgrade and interoperability pitfalls**: mismatched group support, extension handling, or middlebox tampering can force non-hybrid paths.
- **Future cryptanalytic surprises**: hybrid shared-secret confidentiality relies on at least one secure component and the combiner, implementation and integration assumptions.
- **Slow-link latency amplification**: larger hello messages can increase handshake latency more noticeably on constrained or high-loss networks.
```

**Claims tested** (e2e/claims.spec.ts, 7 test(s)):

- `the skip link targets and focuses the rendered main content` — e2e/claims.spec.ts:3
    - :6 `toHaveAttribute` expected `'href', '#main-content'` _(expression)_
    - :9 `expect` expected _no expected value_ _(none)_
- `the page scopes its claims to TLS key exchange` — e2e/claims.spec.ts:12
    - :15 `toContainText` expected `'hybrid key-exchange portion of TLS 1.3'` _(literal)_
    - :16 `toBeVisible` expected _no expected value_ _(none)_
    - :17 `toContainText` expected `'Full Handshake'` _(literal)_
    - :18 `toContainText` expected `'no protocol change'` _(literal)_
    - :19 `toContainText` expected `'key schedule itself needs no redesign'` _(literal)_
- `visible control text remains in every accessible name` — e2e/claims.spec.ts:22
    - :52 `expect` expected _no expected value_ _(none)_
    - :59 `toEqual` expected `[]` _(expression)_
    - :64 `expect` expected _no expected value_ _(none)_
- `the rendered hybrid order matches RFC 10024’s ML-KEM-first order` — e2e/claims.spec.ts:77
    - :81 `toBeVisible` expected _no expected value_ _(none)_
    - :84 `toContainText` expected `'ML-KEM_secret || X25519_secret'` _(literal)_
    - :85 `toContainText` expected `'X25519_secret || ML-KEM_secret'` _(literal)_
    - :90 `toContainText` expected `'32 ML-KEM + 32 X25519'` _(literal)_
    - :91 `toContainText` expected `'32 X25519 + 32 ML-KEM'` _(literal)_
    - :92 `toHaveAttribute` expected `'href', 'https://www.rfc-editor.org/rfc/rfc10024.html'` _(expression)_
    - :93 `toContainText` expected `'final IETF Standards Track'` _(literal)_
- `the displayed hybrid secret really begins with the ML-KEM component` — e2e/claims.spec.ts:96
    - :98 `toBeVisible` expected _no expected value_ _(none)_
    - :114 `toBe` expected `''` _(literal)_
    - :127 `expect` expected _no expected value_ _(none)_
    - :128 `toBe` expected `head(mlkem).slice(0, n)` _(expression)_
    - :130 `toBe` expected `head(x25519).slice(0, n)` _(expression)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :134 `toBe` expected `tail(x25519).slice(-t)` _(expression)_
- `a clock that cannot resolve the benchmark gives no percentage comparison` — e2e/claims.spec.ts:137
    - :141 `toHaveText` expected `'Below timer resolution'` _(literal)_
    - :142 `toHaveText` expected `'below timer resolution hybrid vs below timer resolution classical'` _(literal)_
    - :143 `toHaveText` expected `/^[+]\d+%$/` _(regex)_
- `the teaching fixture and reset preserve the scope and keyboard position` — e2e/claims.spec.ts:146
    - :148 `toContainText` expected `'signature_algorithms for certificate authentication'` _(literal)_
    - :149 `toContainText` expected `'pre_shared_key for a PSK exchange'` _(literal)_
    - :150 `toContainText` expected `'1460-byte TCP payload budget'` _(literal)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :160 `expect` expected _no expected value_ _(none)_
    - :161 `toContainText` expected `'1184 bytes'` _(literal)_
    - :163 `toContainText` expected `'match'` _(literal)_
    - :167 `toContainText` expected `'Step 1 of 3'` _(literal)_
    - :168 `toHaveCount` expected `0` _(literal)_
    - :169 `toHaveText` expected `beforeSecret!` _(expression)_
    - :170 `toHaveText` expected `beforeSalt!` _(expression)_
    - :171 `expect` expected _no expected value_ _(none)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 13878 bytes):

```markdown
## What It Is

Browser-based simulation of the TLS 1.3 key-exchange flow using the X25519MLKEM768 hybrid post-quantum key exchange specified in [RFC 10024](https://www.rfc-editor.org/rfc/rfc10024.html) (IETF Standards Track, August 2026; named group codepoint 0x11EC).

This project demonstrates both sides of the key-exchange portion of TLS 1.3 entirely in-browser (no backend server) using the hybrid key exchange `X25519MLKEM768`. It does not model certificate authentication, Finished messages, or application traffic:

- Client key share construction:
  - `ML-KEM-768_pub (1184)` + `X25519_pub (32)` = `1216` bytes
- Server key share construction:
  - `ML-KEM-768_ciphertext (1088)` + `X25519_pub (32)` = `1120` bytes
- Hybrid secret:
  - `ML-KEM_shared (32)` + `X25519_shared (32)` = `64` bytes

Note the ordering: for `X25519MLKEM768` the ML-KEM share comes **first**, which
reverses the usual hybrid naming convention. RFC 10024 calls this out explicitly
and keeps it for historical reasons, so a hybrid implementation that concatenates
in name order will not interoperate.

The hybrid shared secret is fed into the standard TLS 1.3 key schedule (RFC 9846 Section 7.1) via `HKDF-Extract` and `HKDF-Expand-Label` exactly as TLS expects for `(EC)DHE` input.

A **"Why does this exist?"** intro and a hoverable glossary front the page: a sufficiently capable quantum computer running Shor’s algorithm could break X25519. Fault tolerance controls errors. Q-Day for this exchange would also require enough capacity and speed to compromise real keys in practice. ML-KEM-768 is designed to resist quantum attacks. The hybrid confidentiality goal assumes one component remains secure, independent key shares, correct validation, and a secure combiner and TLS integration. Load-bearing jargon (key share, encapsulate/decapsulate, ephemeral, named group, HKDF-Extract, traffic secret, codepoint) is inline-defined on first use.
```

Full README: https://github.com/systemslibrarian/crypto-lab-pq-tls-handshake/blob/HEAD/README.md

---

## Scloud+ Vault

- **slug**: `crypto-lab-scloud-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-scloud-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-scloud-vault/
- **commit_sha**: `906db00cc0ff001fba6cb84859e968793abf4a13` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #58a6ff
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Scloud+  — _read from index.html_

**Subtitle**: Unstructured LWE · Scloud+ proposal and teaching implementation  — _read from index.html_

**Description**: Run KeyGen, Encaps and Decaps in a Scloud+-inspired teaching KEM. It computes a shared secret in your browser using unstructured LWE and an FO-style re-encryption check. Its matrix expansion, coding and wire format differ from the published proposal.  — _read from index.html_

**Why it matters**: A sufficiently capable quantum computer would threaten classical RSA and elliptic-curve key establishment. Scloud+ explores unstructured LWE and uses lattice coding to reduce sizes in its published comparison with FrodoKEM.  — _read from index.html_

**Card copy**: China's cautious LWE-based key exchange with small ternary secrets and BW32 lattice coding, in a faithful but simplified browser model of the ePrint 2024/1306 design.

**Chips**: Scloud+ · LWE KEM · BW32 Coding · Ternary Secrets

**Implements**: FrodoKEM `src/crypto/params.ts:198`, Keccak `src/crypto/keccak.ts:45`, LWE `src/crypto/kem.ts:422`, ML-KEM `src/crypto/params.ts:204`, SHA-3 `src/crypto/keccak.ts:152`, SHAKE `src/crypto/keccak.ts:140`

**Attacks shown**: Chosen-ciphertext attack `src/exhibits/exhibit6.ts:73`, Chosen-plaintext attack `src/exhibits/exhibit5.ts:18`, Key recovery `src/exhibits/references.ts:26`, Lattice reduction `src/exhibits/references.ts:46`, Power analysis `src/exhibits/references.ts:26`, Side-channel (unspecified) `src/exhibits/references.ts:26`

**Comment-only (named in code comments, not executed)**: AES `src/crypto/matrix.ts:9`, ECDH `src/crypto/params.ts:4`, Fujisaki-Okamoto transform `src/crypto/kem.ts:7`, Kyber `src/crypto/sampling.ts:12`, Reed-Muller `src/crypto/bw32.ts:12`

**References**: AES, Classic McEliece, Dilithium, ECDH, Falcon, Fujisaki-Okamoto transform, Garbled circuits, HQC, Kyber, NTRU, RSA, Reed-Muller, Ring-LWE, Shor's algorithm, TLS 1.3

**Standards body**: ISO, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-17259-6_19` — first seen README.md:105 (2×)
- `10.1007/978-3-030-56880-1_13` — first seen README.md:107 (2×)
- `10.1007/978-3-030-84245-1_24` — first seen README.md:106 (2×)
- `10.1007/978-3-031-87541-0_7` — first seen README.md:102 (2×)
- `10.1007/s00145-011-9114-1` — first seen README.md:104 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:108 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:109 (2×)
- `10.62056/ayivom2hd` — first seen README.md:103 (2×)
- `CRYPTO 2021` — first seen src/exhibits/exhibit2.ts:44 (1×)
- `doi.org/10.1007/978-3-030-17259-6_19` — first seen README.md:105 (2×)
- `doi.org/10.1007/978-3-030-56880-1_13` — first seen README.md:107 (2×)
- `doi.org/10.1007/978-3-030-84245-1_24` — first seen README.md:106 (2×)
- `doi.org/10.1007/978-3-031-87541-0_7` — first seen README.md:102 (2×)
- `doi.org/10.1007/s00145-011-9114-1` — first seen README.md:104 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:108 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:109 (2×)
- `doi.org/10.62056/ayivom2hd` — first seen README.md:103 (2×)
- `draft-wang-tls-hybrid-ecdh-scloud-02` — first seen README.md:37 (2×)
- `ePrint 2024/1306` — first seen README.md:5 (11×)
- `ePrint 2025/721` — first seen src/crypto/sampling.ts:18 (1×)
- `ePrint 2026/1060` — first seen src/exhibits/exhibit2.ts:44 (1×)
- `FIPS 202` — first seen README.md:108 (3×)
- `FIPS 203` — first seen README.md:39 (8×)

**README — What Can Go Wrong**:

```text
- **Confusing demo sizes with spec sizes** — the demo's full `n×32` matrices use simplified geometry and encoding, so their byte lengths are not official Scloud+ sizes; only the sourced spec sizes shown alongside reflect the proposal.
- **Treating the implementation as constant-time** — it is not; a real KEM must avoid secret-dependent timing in sampling, decoding, and the FO comparison to resist side-channel attacks. The confirmed NGCC round-1 finding kem-35-1 (secret-dependent timing in the submitted code's re-encryption sampler) is a live example.
- **Decryption failures** — LWE KEMs have a non-zero decryption-failure rate; parameters must bound it low enough that an attacker cannot exploit failures to recover the secret.
- **Skipping the FO transform** — the raw LWE PKE is only CPA-secure; the proposal uses an FO-style transform and analyzes IND-CCA security under its stated assumptions. The browser exercise illustrates the check.
- **Less public cryptanalysis than ML-KEM** — Scloud+ is a newer, less-scrutinized proposal; the conservative case for unstructured lattices is a bet on assumptions, not a proof that structured lattices are broken.
```

**Claims tested** (e2e/claims.spec.ts, 10 test(s)):

- `review evidence is presented as sourced facts, not invented percentage meters` — e2e/claims.spec.ts:3
    - :8 `toHaveCount` expected `6` _(literal)_
    - :9 `toHaveCount` expected `0` _(literal)_
    - :10 `toContainText` expected `'NIST PQC: 2016–2024'` _(literal)_
    - :11 `toContainText` expected `'published in 2024'` _(literal)_
- `the batch verdict describes where the measured rate actually sits` — e2e/claims.spec.ts:14
    - :31 `expect` expected _no expected value_ _(none)_
    - :35 `expect` expected _no expected value_ _(none)_
    - :36 `expect` expected _no expected value_ _(none)_
    - :38 `toBe` expected `1` _(literal)_
    - :39 `toBe` expected `0` _(literal)_
    - :40 `expect` expected _no expected value_ _(none)_
- `key generation identifies the live KEM as full matrix LWE` — e2e/claims.spec.ts:44
    - :50 `toContainText` expected `'600×32', { timeout: 30_000 }` _(expression)_
    - :51 `toContainText` expected `'matrix LWE—not a single-vector construction'` _(literal)_
    - :52 `toContainText` expected `'single-vector simplification'` _(literal)_
- `the BW₃₂ explainer gives the paper its own code rate and labels the demo coder` — e2e/claims.spec.ts:55
    - :65 `toContainText` expected `'64 message bits'` _(literal)_
    - :66 `toContainText` expected `'96 bits at Scloud+-192'` _(literal)_
    - :67 `toContainText` expected `"this demo's own"` _(literal)_
    - :68 `toContainText` expected `'It encodes 5 bits per 32 dimensions'` _(literal)_
    - :73 `toContainText` expected `'AES-128 in CTR'` _(literal)_
    - :74 `toContainText` expected `'demo'` _(literal)_
- `changing KEM parameters clears results from the previous set` — e2e/claims.spec.ts:77
    - :82 `toContainText` expected `'Scloud+-128', { timeout: 90_000 }` _(expression)_
    - :84 `expect` expected _no expected value_ _(none)_
    - :86 `toContainText` expected `'Scloud+-192', { timeout: 90_000 }` _(expression)_
- `teaching presets, published sizes and mathematical models stay separate` — e2e/claims.spec.ts:90
    - :92 `toContainText` expected `'Scloud+-inspired teaching KEM'` _(literal)_
    - :93 `toContainText` expected `'illustrates the check on teaching inputs'` _(literal)_
    - :94 `toContainText` expected `'ties the primal model at 128'` _(literal)_
    - :95 `toContainText` expected `'lowest quantum estimate for all three'` _(literal)_
    - :96 `toContainText` expected `'All three regenerate the public matrix'` _(literal)_
    - :97 `toContainText` expected `'seed and entry indices'` _(literal)_
    - :98 `toContainText` expected `'first posted December 2025'` _(literal)_
- `ordinary KEM actions keep keyboard focus and announce only the current result` — e2e/claims.spec.ts:101
    - :114 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :115 `expect` expected _no expected value_ _(none)_
    - :117 `expect` expected _no expected value_ _(none)_
    - :118 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :119 `expect` expected _no expected value_ _(none)_
    - :120 `toHaveText` expected `'Parameters changed. Start a new run.'` _(literal)_
    - :124 `toHaveText` expected `completion, { timeout: 30_000 }` _(expression)_
    - :125 `expect` expected _no expected value_ _(none)_
    - :127 `toContainText` expected `'43040 bytes'` _(literal)_
    - :128 `toContainText` expected `/11,?136/` _(regex)_
- `the structure panel draws the KEM’s own A and the negacyclic toy, with computed readouts` — e2e/claims.spec.ts:132
    - :148 `toContainText` expected `'Stylized view'` _(literal)_
    - :149 `toHaveText` expected `'No cell selected yet.'` _(literal)_
    - :159 `toContainText` expected `'Scloud+, row 1, column 1: ${A[0][0]}.'` _(expression)_
    - :162 `toContainText` expected `'row 4, column 6: ${A[3][5]}.'` _(expression)_
    - :163 `toContainText` expected `'No other cell comes from the same draw.'` _(literal)_
    - :174 `toContainText` expected `'Toy module, row 1, column 3: ${(q - a[n - 2]) % q}.'` _(expression)_
    - :175 `toContainText` expected `'Coefficient ${n - 2} of block (1, 1)'` _(expression)_
    - :176 `toContainText` expected `'sets ${n} cells'` _(expression)_
    - :177 `toContainText` expected `'negated'` _(literal)_
    - :181 `toContainText` expected `'row 3, column 3: ${a[0]}.'` _(expression)_
    - :182 `toContainText` expected `'negated'` _(literal)_
    - :188 `toHaveAttribute` expected `'data-seed', before!` _(expression)_
- `the printed structure counts match the published parameter sets` — e2e/claims.spec.ts:192
    - :195 `toContainText` expected `'600 × 600 = 360,000 random numbers'` _(literal)_
    - :196 `toContainText` expected `'576 entries from 72 random numbers'` _(literal)_
    - :197 `toContainText` expected _no expected value_ _(none)_
- `the NGCC status note scopes the timing finding to the sets it affects` — e2e/claims.spec.ts:202
    - :205 `toContainText` expected `'kem-35-1'` _(literal)_
    - :206 `toContainText` expected `'12,743 of 13,024 secret coefficients (97.8%)'` _(literal)_
    - :207 `toContainText` expected `'Full key recovery was not demonstrated'` _(literal)_
    - :208 `toContainText` expected `'the 128- and 192-bit sets do not'` _(literal)_
    - :209 `toContainText` expected `'differ from the SSR 2024 version this lab teaches'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 15505 bytes):

```markdown
## What It Is

Scloud+ Explorer is an interactive, **client-side** browser demo that teaches **Scloud+**, a post-quantum Key Encapsulation Mechanism (KEM) from China — ePrint 2024/1306 (Wang et al., Tsinghua / Huawei / PBC), presented at SSR 2024. The browser implements a teaching KEM inspired by that design.

Scloud+ is a lattice-based KEM built on the **unstructured** Learning With Errors (LWE) problem, featuring **ternary secrets** with fixed Hamming weight, **centered-binomial** error, **Barnes-Wall BW₃₂ lattice coding** for error correction, and a **Fujisaki-Okamoto-style transform** with implicit rejection. The authors analyze chosen-ciphertext security for their proposal under stated assumptions.

Every cryptographic primitive — SHA3-256/512, SHAKE-256, BW₃₂ encode/decode, ternary + binomial sampling, and the full KEM round-trip — is implemented in **pure TypeScript** with zero runtime dependencies, and runs entirely in your browser.

> **Learning tool, not a library.** The in-browser KEM uses full matrix LWE (`B` and `S` are `n×32`, not single vectors), but simplifies the official message geometry, BW₃₂ coding, and byte encoding. Its output is therefore not byte-compatible with the official parameter sets, whose published sizes are shown alongside. Not constant-time, not audited, not for production.
```

Full README: https://github.com/systemslibrarian/crypto-lab-scloud-vault/blob/HEAD/README.md

---

## Threshold ML-DSA

- **slug**: `crypto-lab-threshold-mldsa`
- **repo**: https://github.com/systemslibrarian/crypto-lab-threshold-mldsa
- **live**: https://systemslibrarian.github.io/crypto-lab-threshold-mldsa/
- **commit_sha**: `e1b980f089dddd22630bfdcaef8dc8773e3759af` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, claims, mutations, verification

**Name (H1)**: Threshold ML-DSA  — _read from src/main.ts_

**Subtitle**: FIPS 204 · Lattice threshold signing  — _read from src/main.ts_

**Description**: Split an ML-DSA-65 signing key across a server and a phone, then watch both parties jointly produce one signature that verifies under the standard FIPS 204 verifier.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant one may be too small or slow for Q-Day, when it could forge signatures for deployed keys such as RSA. ML-DSA runs on ordinary computers and aims to resist such forgeries. Sharing signing authority addresses a separate risk. But ML-DSA's Fiat–Shamir-with-aborts and non-linear rounding make it far harder to split than classical Schnorr or BLS.  — _read from src/main.ts_

**Card copy**: A two-party demo where two signers together produce a real FIPS 204 ML-DSA signature. That the key is never rebuilt is illustrated, not enforced.

**Chips**: Threshold ML-DSA · Distributed Signing · Two-Party · Post-Quantum

**Implements**: ML-DSA `src/threshold-sign.ts:114`, SHAKE `src/toy-threshold.ts:58`

**Attacks shown**: Timing side-channel `README.md:67`

**Comment-only (named in code comments, not executed)**: Garbled circuits `src/sharing.ts:68`, LWE `src/toy-threshold.ts:22`, NTT `src/toy-threshold.ts:127`, Shamir secret sharing `src/toy-threshold.ts:15`

**References**: BLS signatures, Dilithium, ECDSA, Ed25519, FROST, SHA-3, Schnorr, Shamir secret sharing

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-030-81652-0_2` — first seen README.md:186 (2×)
- `10.1007/978-3-032-38695-3_25` — first seen README.md:182 (2×)
- `10.1007/s00145-022-09425-3` — first seen README.md:181 (2×)
- `10.1007/s10791-024-09449-2.` — first seen src/main.ts:412 (1×)
- `10.46586/tches.v2018.i1.238-268` — first seen README.md:180 (2×)
- `10.46586/tches.v2018.i3.21-43` — first seen README.md:184 (2×)
- `10.46586/tches.v2025.i4.817-847` — first seen README.md:183 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:185 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:179 (2×)
- `doi.org/10.1007/978-3-030-81652-0_2` — first seen README.md:186 (2×)
- `doi.org/10.1007/978-3-032-38695-3_25` — first seen README.md:182 (2×)
- `doi.org/10.1007/s00145-022-09425-3` — first seen README.md:181 (2×)
- `doi.org/10.1007/s10791-024-09449-2` — first seen README.md:15 (1×)
- `doi.org/10.46586/tches.v2018.i1.238-268` — first seen README.md:180 (2×)
- `doi.org/10.46586/tches.v2018.i3.21-43` — first seen README.md:184 (2×)
- `doi.org/10.46586/tches.v2025.i4.817-847` — first seen README.md:183 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:185 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:179 (2×)
- `ePrint 2025/1163` — first seen README.md:14 (2×)
- `ePrint 2025/675` — first seen README.md:13 (2×)
- `ePrint 2025/849` — first seen README.md:17 (2×)
- `ePrint 2025/871` — first seen README.md:16 (3×)
- `ePrint 2026/2566` — first seen README.md:171 (2×)
- `ePrint 2026/419` — first seen README.md:16 (2×)
- `ePrint 2026/638` — first seen README.md:18 (1×)
- `eprint.iacr.org/2026/2566` — first seen README.md:171 (2×)
- `eprint.iacr.org/2026/419` — first seen README.md:16 (1×)
- `eprint.iacr.org/2026/638` — first seen README.md:18 (2×)
- `EUROCRYPT 2024` — first seen README.md:19 (1×)
- `FIPS 202` — first seen README.md:185 (2×)
- `FIPS 204` — first seen README.md:8 (44×)
- `NIST IR 8214` — first seen README.md:169 (2×)

**Stated limitations (page)**:

- _(caveat, src/main.ts)_ Honest caveat about this trace: to keep the numbers legible it abstracts two things a real ML-DSA round does. The commitment is modelled as w = y^S + y^P rather than w = A·y (the public matrix A is elided), and the challenge is applied as a single scalar c[0] instead of a full sparse polynomial. So the trace faithfully shows the structure — masked exchange, rounding, rejection — but not the full matrix/polynomial algebra. Everything else (the additive sharing and modular arithmetic) is computed for real.

**README — What Can Go Wrong**:

```text
Threshold ML-DSA remains an active research area, and several practical issues remain:

- **No NIST threshold standard yet.** Verifier compatibility exists in research papers, but the threshold protocols themselves are not standardized.
- **Rejection sampling compounds coordination cost.** If a signing attempt is rejected, all parties must regenerate fresh randomness.
- **Communication overhead matters.** Even efficient two-party designs exchange far more than standalone signing.
- **Malicious security is difficult.** Semi-honest approximations are not enough for real-world adversaries.
- **Non-linear gadgets are tricky.** HighBits, LowBits, MakeHint, and norm checks need careful MPC treatment.
- **Implementation pitfalls remain.** Timing leaks, replay handling, message binding, transcript consistency, and abort accountability all matter.
- **This demo simplifies MPC internals.** It is meant to teach the protocol shape and compatibility goal, not to serve as a hardened implementation.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 23322 bytes):

```markdown
## What It Is

This repository demonstrates the central threshold-signing question for post-quantum cryptography:

- Can multiple parties cooperate to produce a single valid ML-DSA signature?
- Can the verifier remain unchanged and still accept that signature under standard FIPS 204 verification?
- Why is this harder than threshold Schnorr or threshold BLS?

The demo answers them from two directions at once, because no single browser demo can have both halves. The **ML-DSA-65 path** keeps real FIPS 204 parameters and emits a signature the unmodified standard verifier accepts — and pays for it by combining the two additive key shares in one place, so it is split custody rather than threshold signing. The **never-combine path** gives up standard compatibility and real parameters and, in exchange, actually runs a two-party protocol in which the full secret is never assembled: a module-SIS Fiat–Shamir-with-aborts signature at toy dimensions (`n = 64`, `k = l = 2`) with its own verifier, real per-party rejection sampling, and real aborts. You can run it, and you can break it. Both paths are labelled for exactly what they are (see "What's Real and What's Simulated" below). The research direction it draws on:

- **Trilithium** — Dufka, Kravtšenko, Laud, Snetkov, ePrint 2025/675
- **Quorus** — Bienstock, de Castro, Escudero, Polychroniadou, Takahashi, ePrint 2025/1163
- **TOPCOAT** — Snetkov, Vakarjuk, Laud, 2024 two-party HighBits compression approach, targeting pre-standard CRYSTALS-Dilithium rather than FIPS 204 ML-DSA ([Discover Computing 27(1):18](https://doi.org/10.1007/s10791-024-09449-2))
- **Hermine: An Efficient Lattice-based FROST-like Threshold Signature** — Borin, Celi, del Pino, Espitau, Katsumata, Niot, Prest, Takemure, [ePrint 2026/419](https://eprint.iacr.org/2026/419) — supersedes the withdrawn ePrint 2025/871, extending it to two rounds with proactive refresh
- **Unmasking TRaccoon** — del Pino, Katsumata, Niot, Reichle, Takemure, ePrint 2025/849
- **THED** — Park, Passelègue, Stehlé, [ePrint 2026/638](https://eprint.iacr.org/2026/638). Authors claim verification interchangeability with Dilithium/ML-DSA; the NIST level-2 proof of concept reports produced signatures passing reference Dilithium verification (§5.3, p.12). Appendix A.5 (p.16) cites a Dilithium v3.1 base specification, but this does not pin the tested verifier revision. Final FIPS 204 interoperability across ML-DSA parameter sets and message/context handling is not established by those tests. This evidence limit does not establish incompatibility; the demo does not implement THED.
- **Threshold Raccoon** — del Pino, Katsumata, Maller, Mouhartem, Prest, Saarinen, EUROCRYPT 2024

A guided **"Start here — a 5-stop path"** strip sits at the top so a newcomer follows one intuition-building route (additive sharing → why it's hard → walk a round → watch the ideal → sign live) instead of landing on the dense research table first. The live UI includes five exhibits, plus three hands-on teaching widgets layered on top of the honesty framing:

1. Why threshold ML-DSA is harder than classical threshold signatures — with an interactive **"why aborts make it expensive"** micro-demo that runs rounds until one is accepted and counts the coordinated restarts.
2. An **animated step-by-step protocol walkthrough** with fixed SERVER / SHARED CHANNEL / PHONE lanes: as you advance a round, value chips physically travel from the party lanes into the channel — nonce shares into `w`, then `w₁` high bits, the Fiat–Shamir challenge `c`, and the z-shares summing into `z` — with a live infinity-norm accept/reject check. The tiny numbers are computed with genuine toy modular / additive-sharing math (illustrative choreography, real arithmetic), and an on-screen honest caveat notes the two abstractions (`w = y^S + y^P` not `A·y`; challenge applied as a single scalar). Includes an inline glossary of the lattice jargon.
3. Interactive two-party (split-custody) signing, with each step labe

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-threshold-mldsa/blob/HEAD/README.md

---

## Ciphertext Mirror

- **slug**: `crypto-lab-ciphertext-mirror`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ciphertext-mirror
- **live**: https://systemslibrarian.github.io/crypto-lab-ciphertext-mirror/
- **commit_sha**: `93d292798481989f90246a19c51ba3276546a6a5` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #2a9d8f
- **MISSING FIELDS**: verification

**Name (H1)**: Ciphertext Mirror  — _read from src/components/Hero.ts_

**Subtitle**: ML-KEM side channels · FIPS 203 · FO transform  — _read from src/components/Hero.ts_

**Description**: Explore three paper-inspired teaching models of the re-encryption check in ML-KEM decapsulation. The browser simulates the observations. Known-answer vectors check the deterministic internal operations separately.  — _read from src/components/Hero.ts_

**Why it matters**: ML-KEM is the NIST post-quantum standard now shipping in TLS and messaging. Its math is believed quantum-safe at its standardized parameter sets (no known practical  — _read from src/components/Hero.ts_

**Card copy**: An ML-KEM side-channel walkthrough: manipulate ciphertexts through the Fujisaki-Okamoto transform, see LDPC decoder behavior, and how NTT blinding defends against it.

**Chips**: ML-KEM · FO Transform · LDPC Decoder · NTT Blinding

**Implements**: Keccak `src/lib/mlkem/sha3.ts:69`, ML-KEM `src/lib/mlkem/fips203.ts:304`, NTT `src/lib/mlkem/fips203.ts:55`, SHA-3 `src/lib/mlkem/sha3.ts:172`, SHAKE `src/lib/mlkem/sha3.ts:180`

**Attacks shown**: Chosen-plaintext attack `src/cards/card-rnr-blinding/view.ts:152`, Ciphertext malleability `src/components/DecapPrimer.ts:30`, Fault injection `src/cards/card-rnr-blinding/view.ts:54`, Key recovery `src/cards/card-masked-comparison/reality.ts:15`, Power analysis `src/components/ConceptPrimer.ts:25`, Side-channel (unspecified) `src/cards/card-rnr-blinding/reality.ts:5`, Timing side-channel `README.md:77`

**Comment-only (named in code comments, not executed)**: Fujisaki-Okamoto transform `src/cards/card-rnr-blinding/sim.ts:63`, Kyber `src/components/DecapPrimer.ts:9`

**References**: Fujisaki-Okamoto transform, HPKE, HQC, Kyber, ML-DSA, X25519

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1145/3658644.3690339` — first seen README.md:144 (3×)
- `10.46586/tches.v2020.i3.307-335` — first seen README.md:143 (2×)
- `10.46586/tches.v2021.i2.37-60` — first seen README.md:148 (2×)
- `10.46586/tches.v2021.i3.334-359` — first seen README.md:149 (3×)
- `10.46586/tches.v2023.i1.89-112` — first seen README.md:146 (2×)
- `10.6028/nist.fips.203` — first seen README.md:142 (3×)
- `doi.org/10.1145/3658644.3690339` — first seen README.md:144 (2×)
- `doi.org/10.46586/tches.v2020.i3.307-335` — first seen README.md:143 (2×)
- `doi.org/10.46586/tches.v2021.i2.37-60` — first seen README.md:148 (2×)
- `doi.org/10.46586/tches.v2021.i3.334-359` — first seen README.md:149 (2×)
- `doi.org/10.46586/tches.v2023.i1.89-112` — first seen README.md:146 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:20 (3×)
- `ePrint 2024/060` — first seen src/main.ts:26 (1×)
- `ePrint 2025/181` — first seen src/main.ts:40 (1×)
- `ePrint 2026/070` — first seen src/main.ts:33 (1×)
- `ePrint 2026/1682` — first seen README.md:52 (2×)
- `ePrint 2026/2137` — first seen README.md:49 (1×)
- `ePrint 2026/2239` — first seen README.md:58 (2×)
- `eprint.iacr.org/2024/060` — first seen src/components/CardGrid.ts:27 (1×)
- `eprint.iacr.org/2025/181` — first seen README.md:147 (4×)
- `eprint.iacr.org/2026/070` — first seen src/components/CardGrid.ts:41 (1×)
- `eprint.iacr.org/2026/1682` — first seen README.md:52 (2×)
- `eprint.iacr.org/2026/2137` — first seen README.md:49 (1×)
- `eprint.iacr.org/2026/2239` — first seen README.md:58 (2×)
- `FIPS 202` — first seen README.md:91 (2×)
- `FIPS 203` — first seen README.md:5 (10×)
- `fips203` — first seen src/reading.ts:44 (3×)

**README — What Can Go Wrong**:

```text
- **Key-generation leakage outside these decapsulation replays:** [Jahandideh, ePrint 2026/2137 (September 22, 2026)](https://eprint.iacr.org/2026/2137) reports single-trace CBD/NTT power leakage on optimized `pqm4` ML-KEM key generation (ARM Cortex-M4), with a reduced estimated lattice-attack cost for ML-KEM-768. None of the three cards models this key-generation measurement or reproduces its recovery estimates; a decapsulation-only view does not cover the whole ML-KEM implementation attack surface.
- A non-constant-time ML-KEM decapsulation can leak through timing or power side channels; the FO re-encryption comparison and decoder steps are classic leakage points that simulated attacks like these target.
- A decapsulation that reveals whether re-encryption matched — a plaintext-checking oracle — can be queried to recover the secret key over many chosen ciphertexts; the FO transform's implicit rejection must not leak this distinction.
- An **incomplete FO comparison** can accept a changed ciphertext tail even without a timing or power leak. [Das, ePrint 2026/1682](https://eprint.iacr.org/2026/1682) (preprint, 15 August 2026) reports partial recovery of the 2048 secret coefficients of ML-KEM-1024 from affected wolfSSL binaries: Table 1 reports 98.0% at 400 ciphertexts for native x86-64 AVX2 and 98.5% at 600 for ARM64 NEON under QEMU; the compressed kyber-py reference model recovers all 2048 at about 1300 ciphertexts under idealized ±q/64 measurement noise. Those model counts are optimistic. The attack assumes a reused key and a constructed plaintext-checking oracle, and §6.2 requires all 10^5–10^6 decapsulation queries to target that same key; ciphertext counts are not query counts. The exported keypair scores recovery and is not attack input. The paper argues that long-lived HPKE static recipients and KEMTLS keys may make such queries reachable, less so with frequent rotation, but does not demonstrate a deployed protocol path. The pipeline primer links a separate eight-byte full-vs-truncated comparison illustration in KEM Trap; neither lab reproduces that recovery or implicates correctly implemented ML-KEM.
- Decoder behavior that depends on secret data (e.g., correction patterns) can give an attacker information; belief-propagation / LDPC-style decoders are sensitive to such leakage.
- Treating simulated, seeded results as physical-device evidence: the experiments model mechanisms, not measured trace budgets or real break costs.
- Reusing or mishandling randomness/NTT state outside a hardened implementation can break the security assumptions the FIPS 203 design relies on.
- Repeating a noisy observation helps only when the answers are informative and the assumed error model is justified. Majority-vote gains in the Challenge require independent flips; correlated physical traces need a different analysis.

**Research extension:** [Das, ePrint 2026/2239](https://eprint.iacr.org/2026/2239.pdf) (preprint, September 27, 2026) extends the earlier tail-comparison case: full key recovery is reported for ML-KEM-512/768/1024 with a single unverified ciphertext **v coordinate**, against deliberately faulty comparison simulations built on kyber-py. The identifiability theorem depends on a stated regularity assumption; recovery costs are empirical and key-dependent. An unchecked u coordinate is not covered by that single-v result. This lab does not reproduce the recovery or show a break of correctly implemented ML-KEM.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:21
    - :21 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:71
    - :71 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:72
    - :72 `toBeVisible` expected _no expected value_ _(none)_
- `the landing page offers three paper replays and each opens its own workspace` — e2e/claims.spec.ts:77
    - :80 `toHaveCount` expected `3` _(literal)_
    - :81 `toContainText` expected `'Generic Masking Leakage Toy'` _(literal)_
    - :82 `toContainText` expected `'Generic Parity-Decoder Toy'` _(literal)_
    - :83 `toContainText` expected `'Additive-Blinding Toy'` _(literal)_
    - :85 `toContainText` expected `'2024/060'` _(literal)_
    - :86 `toContainText` expected `'2026/070'` _(literal)_
    - :87 `toContainText` expected `'2025/181'` _(literal)_
    - :88 `toHaveCount` expected `0` _(literal)_
    - :91 `toHaveURL` expected `/\?card=imperfect-df-oracle/` _(regex)_
    - :93 `toBeVisible` expected _no expected value_ _(none)_
    - :95 `toContainText` expected `'Generic Parity-Decoder Toy'` _(literal)_
    - :96 `toHaveText` expected `'Guo, Nabokov, Johansson, ePrint 2026/070'` _(literal)_
    - :97 `toHaveCount` expected `1` _(literal)_
    - :98 `toHaveAttribute` expected `'data-card', 'imperfect-df-oracle'` _(expression)_
    - :101 `toHaveCount` expected `0` _(literal)_
    - :102 `toHaveURL` expected `/card=/` _(regex)_
    - :106 `toBeVisible` expected _no expected value_ _(none)_
    - :107 `toContainText` expected `'Generic Parity-Decoder Toy'` _(literal)_
- `the decapsulation primer pins each card to the stage it attacks or defends` — e2e/claims.spec.ts:110
    - :113 `toHaveCount` expected `5` _(literal)_
    - :115 `expect` expected _no expected value_ _(none)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :117 `expect` expected _no expected value_ _(none)_
    - :118 `expect` expected _no expected value_ _(none)_
    - :119 `expect` expected _no expected value_ _(none)_
    - :122 `toHaveCount` expected `2` _(literal)_
    - :123 `toHaveCount` expected `1` _(literal)_
    - :124 `toContainText` expected `'Attacked here'` _(literal)_
    - :125 `toContainText` expected `'Card 1 — Masking toy / comparison paper'` _(literal)_
    - :126 `toContainText` expected `'Attacked here'` _(literal)_
    - :127 `toContainText` expected `'Card 2 — Parity toy / DF-oracle paper'` _(literal)_
    - :128 `toContainText` expected `'Defended here'` _(literal)_
    - :129 `toContainText` expected `'Card 3 — Additive-blinding toy'` _(literal)_
- `Challenge majority recovery matches its independent prediction while a fixed vector loses` — e2e/claims.spec.ts:132
    - :137 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :143 `toHaveAttribute` expected `'data-state', 'complete', {` _(expression)_
    - :146 `expect` expected _no expected value_ _(none)_
    - :159 `toBeCloseTo` expected `0.000005801345058593751, 18` _(expression)_
    - :160 `toBeCloseTo` expected `0.9998143736503373, 15` _(expression)_
    - :166 `toHaveAttribute` expected `'data-state', 'complete', {` _(expression)_
    - :169 `toHaveText` expected `'0'` _(literal)_
- `card 1: the verdict summarizes the chart it sits above, exactly` — e2e/claims.spec.ts:174
    - :177 `toBeVisible` expected _no expected value_ _(none)_
    - :181 `toEqual` expected `['d=0', 'd=1', 'd=2', 'd=3']` _(expression)_
    - :187 `toHaveLength` expected `1` _(literal)_
    - :188 `toBe` expected `'d=${bestRows[0]!.label.slice(2)}'` _(expression)_
    - :189 `toBe` expected `'${bestRows[0]!.value} traces'` _(expression)_
    - :192 `toBe` expected `Math.min(...values)` _(expression)_
    - :197 `expect` expected _no expected value_ _(none)_
    - :198 `expect` expected _no expected value_ _(none)_
    - :201 `toContainText` expected `bestRows[0]!.value` _(expression)_
    - :203 `toBe` expected `'0.60'` _(literal)_
    - :207 `toEqual` expected `rows` _(expression)_
- `card 1: order costs more, but only noise makes the orders separate` — e2e/claims.spec.ts:210
    - :213 `toBeVisible` expected _no expected value_ _(none)_
    - :221 `expect` expected _no expected value_ _(none)_
    - :227 `expect` expected _no expected value_ _(none)_
    - :232 `expect` expected _no expected value_ _(none)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :238 `toBe` expected `'relative teaching-model estimate'` _(literal)_
    - :239 `toContainText` expected `'not real-world break costs'` _(literal)_
- `card 1: the mechanism strip is arithmetic, not decoration` — e2e/claims.spec.ts:242
    - :245 `toBeVisible` expected _no expected value_ _(none)_
    - :249 `toHaveCount` expected `6, { timeout: 60_000 }` _(expression)_
    - :266 `toHaveLength` expected `3` _(literal)_
    - :268 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :279 `expect` expected _no expected value_ _(none)_
    - :281 `toBeCloseTo` expected `0.5, 10` _(expression)_
    - :282 `toBe` expected `bit === 1` _(expression)_
    - :287 `toBe` expected `decisionBit` _(expression)_
    - :295 `expect` expected _no expected value_ _(none)_
    - :299 `toHaveCount` expected `6` _(literal)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :302 `expect` expected _no expected value_ _(none)_
- `card 1: synthetic fixture bits accumulate and agree with the mechanism strip` — e2e/claims.spec.ts:305
    - :308 `toBeVisible` expected _no expected value_ _(none)_
    - :309 `toContainText` expected `'No synthetic fixture bits resolved yet'` _(literal)_
    - :310 `toHaveCount` expected `0` _(literal)_
    - :329 `toHaveLength` expected `claimed` _(expression)_
    - :331 `toHaveLength` expected `claimed` _(expression)_
    - :337 `toBe` expected `bit` _(expression)_
    - :339 `expect` expected _no expected value_ _(none)_
    - :340 `toBe` expected `mechVal` _(expression)_
    - :341 `expect` expected _no expected value_ _(none)_
    - :345 `toBe` expected `recovered.size` _(expression)_
    - :346 `expect` expected _no expected value_ _(none)_
- `card 2: a clean oracle takes everything, a coin-flip oracle takes nothing` — e2e/claims.spec.ts:352
    - :355 `toBeVisible` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :365 `toContainText` expected `'Toy decoder inferred'` _(literal)_
    - :366 `toHaveText` expected `'Leakage detected'` _(literal)_
    - :367 `toBe` expected `'0.01 / 1.00'` _(literal)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :377 `expect` expected _no expected value_ _(none)_
    - :378 `toContainText` expected `'Replay stalled'` _(literal)_
    - :385 `expect` expected _no expected value_ _(none)_
- `card 2: the confidence strip and the curve agree with the verdict metrics` — e2e/claims.spec.ts:388
    - :391 `toBeVisible` expected _no expected value_ _(none)_
    - :400 `toContainText` expected `'${recovered.toFixed(1)}%'` _(expression)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :405 `expect` expected _no expected value_ _(none)_
    - :414 `toHaveLength` expected `Number(total)` _(expression)_
    - :415 `toHaveLength` expected `Number(strong)` _(expression)_
    - :419 `expect` expected _no expected value_ _(none)_
- `card 2: its fixed toy budget is not presented as an ML-KEM parameter-set result` — e2e/claims.spec.ts:422
    - :425 `toBeVisible` expected _no expected value_ _(none)_
    - :427 `toBe` expected `'180'` _(literal)_
    - :428 `toHaveCount` expected `0` _(literal)_
    - :429 `toContainText` expected `'2,950 queries'` _(literal)_
    - :430 `toContainText` expected `'synthetic 64-bit bitstring'` _(literal)_
- `card 2: the Tanner graph really repairs the wrong bit` — e2e/claims.spec.ts:433
    - :435 `toBeVisible` expected _no expected value_ _(none)_
    - :439 `toHaveCount` expected `1` _(literal)_
    - :440 `toHaveText` expected `'Start (channel readings only)'` _(literal)_
    - :441 `toContainText` expected `'v2 is read wrong'` _(literal)_
    - :442 `toHaveAttribute` expected `'aria-label', /v2=1 \(wrong\)/` _(expression)_
    - :443 `toBeDisabled` expected _no expected value_ _(none)_
    - :448 `toBeDisabled` expected _no expected value_ _(none)_
    - :451 `toHaveCount` expected `0` _(literal)_
    - :452 `toHaveCount` expected `6` _(literal)_
    - :453 `toContainText` expected `'v2 was repaired'` _(literal)_
    - :454 `toHaveAttribute` expected `'aria-label', /wrong/` _(expression)_
    - :458 `toContainText` expected `'BP iteration'` _(literal)_
- `card 3: the FNvR fixture separates an intentional leak without claiming proof` — e2e/claims.spec.ts:463
    - :466 `toContainText` expected `'Both classes'` _(literal)_
    - :467 `toContainText` expected `'reject'` _(literal)_
    - :468 `toContainText` expected `'atomic-reference model gives |t|=0.00'` _(literal)_
    - :469 `toContainText` expected `'intentionally leaky partial-comparison model gives |t|='` _(literal)_
    - :470 `toContainText` expected `'does not prove implementation security'` _(literal)_
- `card 3: blinding collapses the correlation, and the headline matches its own ratio` — e2e/claims.spec.ts:473
    - :476 `toBeVisible` expected _no expected value_ _(none)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :486 `expect` expected _no expected value_ _(none)_
    - :488 `expect` expected _no expected value_ _(none)_
    - :492 `toBe` expected `Math.round((1 - meanB / meanA) * 100)` _(expression)_
    - :493 `toHaveText` expected `'Defense holding'` _(literal)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :500 `expect` expected _no expected value_ _(none)_
    - :503 `toBe` expected `'OK'` _(literal)_
    - :504 `toBe` expected `'OK'` _(literal)_
    - :505 `toBe` expected `'0.60 / off'` _(literal)_
- `card 3: an injected fault is caught by the blinded path and missed by the unblinded one` — e2e/claims.spec.ts:508
    - :511 `toBeVisible` expected _no expected value_ _(none)_
    - :517 `toBe` expected `'TAMPERED'` _(literal)_
    - :518 `toBe` expected `'ABORT'` _(literal)_
    - :519 `toBe` expected `'0.60 / on'` _(literal)_
    - :520 `toHaveText` expected _no expected value_ _(none)_
    - :523 `toContainText` expected `'generic byte-array equality'` _(literal)_
    - :524 `toContainText` expected `'not CRT-RNR'` _(literal)_
    - :531 `toBe` expected `'OK'` _(literal)_
    - :532 `toBe` expected `'OK'` _(literal)_
    - :535 `toBe` expected `m['Mean |corr| Run A']` _(expression)_
    - :536 `toBe` expected `m['Mean |corr| Run B']` _(expression)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (7076 bytes)
- `scripts/check-challenge-mutations.mjs` (11659 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 21795 bytes):

```markdown
## What It Is

This demo is a browser-based educational replay centered on ML-KEM decapsulation behavior, including the K-PKE flow and the FO re-encryption comparison path. The cryptographic core implements the **deterministic internal ML-KEM algorithms in FIPS 203 §6** — Keccak/SHA-3, the matrix generation, the ML-KEM NTT, CBD sampling, compression, and the Fujisaki–Okamoto transform — written in inspectable TypeScript and **validated byte-for-byte against the official NIST known-answer vectors** for ML-KEM-512/768/1024. On top of that core, the three cards run _simulated_ side-channel leakage, oracle, and blinding experiments to illustrate how the cited attacks and defenses behave. It is intended for mechanism understanding; the core is written for teaching, not constant-time hardened or CAVP-certified, so it is not for real-world deployment or attack tooling.

The final **Challenge** asks students to write their own Python recovery program against a disclosed synthetic noisy threshold oracle. Every trial samples a fresh eight-coefficient secret and independent answer noise; only exact recovery wins. This scalar teaching game is intentionally simpler than the cited balanced nonbinary ML-KEM predicates and does not claim that correct ML-KEM exposes such an oracle.

To make the mechanisms visible rather than merely asserted, the lab opens with a labeled **decapsulation pipeline primer** (ciphertext → decrypt → re-encrypt → compare → select the real or fallback shared secret). Each card then labels the boundary between its synthetic teaching model and the cited paper. Card 1 animates a generic Boolean-share trace with Hamming-weight-plus-noise leakage and a product distinguisher; its fixture bits are not ML-KEM key material or the paper's Δbc target. Card 2 renders a toy Tanner graph over 64 synthetic bits; it is not the paper's balanced non-binary predicate construction. Card 3 compares generic additive masking with an unblinded low-byte leakage model and uses byte equality for one selected fault; it is not the paper's mixed-block NTT or CRT-RNR implementation.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ciphertext-mirror/blob/HEAD/README.md

---

## HQC Timing

- **slug**: `crypto-lab-hqc-timing`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hqc-timing
- **live**: https://systemslibrarian.github.io/crypto-lab-hqc-timing/
- **commit_sha**: `7ba743723b5101705fdd782ee75fcb2d44181ce9` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #08618a
- **MISSING FIELDS**: claims, verification

**Name (H1)**: HQC Timing Leak  — _read from src/ui.ts_

**Subtitle**: Code-based KEM · Timing side-channel  — _read from src/ui.ts_

**Description**: Explore how averaging can reveal a weight-dependent signal in synthetic decoder timings. Compare the model with the weight-dependent timing term removed.  — _read from src/ui.ts_

**Why it matters**: Quantum computers exist today. Fault tolerance controls errors. Q-Day here also requires enough capacity and speed to compromise a real key exchange. HQC aims to protect key exchange even then. An implementation can still leak through timing on an ordinary computer. A 2020 study demonstrated this in the historical HQC-128-1 implementation.  — _read from src/ui.ts_

**Card copy**: A synthetic timing model inspired by HQC's historical BCH decoder, whose run time depended on the error weight. Compare timing distributions with and without that weight-dependent term.

**Chips**: vs. HQC · Wafo-Tapa 2020 · Timing Oracle · Modelled Decode Time

**Implements**: N/A

**Attacks shown**: Cache timing `src/data.ts:47`, Chosen-ciphertext attack `src/data.ts:17`, Key recovery `src/data.ts:27`, Side-channel (unspecified) `src/main.ts:6`, Timing side-channel `src/data.ts:17`

**Comment-only (named in code comments, not executed)**: BCH `src/engine.ts:4`, BIKE `src/data.ts:11`, HQC `src/data.ts:1`

**References**: BCH, BIKE, Classic McEliece, Fujisaki-Okamoto transform, HMAC, HQC, Information-set decoding, ML-KEM, Montgomery multiplication, RSA, Reed-Muller, Reed-Solomon, STARK

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/978-3-030-38471-5_22` — first seen README.md:85 (2×)
- `10.1007/978-3-032-35398-6_8` — first seen README.md:90 (2×)
- `10.1109/tit.2018.2804444` — first seen README.md:84 (2×)
- `10.3934/amc.2020126` — first seen README.md:86 (3×)
- `10.46586/tches.v2022.i3.223-263` — first seen README.md:88 (2×)
- `CHES 2022` — first seen README.md:88 (3×)
- `CRYPTO 2026` — first seen README.md:58 (4×)
- `doi.org/10.1007/978-3-030-38471-5_22` — first seen README.md:85 (2×)
- `doi.org/10.1007/978-3-032-35398-6_8` — first seen README.md:58 (4×)
- `doi.org/10.1007/978-3-319-70500-2_12` — first seen README.md:67 (1×)
- `doi.org/10.1007/978-3-642-42033-7_25` — first seen README.md:33 (2×)
- `doi.org/10.1109/tit.2018.2804444` — first seen README.md:84 (2×)
- `doi.org/10.3934/amc.2020126` — first seen README.md:86 (3×)
- `doi.org/10.46586/tches.v2022.i3.223-263` — first seen README.md:88 (3×)
- `ePrint 2013/298` — first seen README.md:87 (2×)
- `eprint.iacr.org/2013/298` — first seen README.md:87 (3×)

**README — What Can Go Wrong**:

```text
- **Decoder runtime that scales with error weight** — the original 2020 attack exploited exactly this; the BCH decoder finished faster when fewer errors were present, leaking the secret support.
- **Leaks that survive a constant-time decoder** — the 2022 rejection-sampling attack showed that fixing the decoder is not enough if the re-encryption step still branches on secret data.
- **Variable-time CPU instructions** — the 2024 "Divide and Surrender" attack used a division instruction whose timing depended on its operands; the fix was manual Barrett reduction. The paper’s DIV-SMT experiment required co-location on the same physical core on the tested vulnerable platform.
- **Compiler-reintroduced leaks** — [Dong and Guo (CRYPTO 2026), §§4 and 7](https://doi.org/10.1007/978-3-032-35398-6_8) found secret-dependent control flow in specific Clang 14 and 15 builds of the August 2025 AVX2-optimized HQC decoder. The experiment used a co-located adversary with shared-library access. Later tested compiler versions removed that particular path and still emitted other secret-dependent branches. Recheck the compiled binary for each compiler, optimization configuration, and target you support.
- **"Fast enough" thinking** — sub-microsecond timing differences are measurable when an attacker can make thousands of queries, so approximate constant time is not constant time.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (4987 bytes)
- `scripts/check-challenge-mutations.mjs` (5099 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18702 bytes):

```markdown
## What It Is

An interactive demonstration of the timing side-channel that has repeatedly threatened HQC (Hamming Quasi-Cyclic), the code-based key-encapsulation mechanism NIST selected for standardisation in 2025. A post-quantum scheme can rest on a hard mathematical problem and still leak its secret key through *how long its decoder runs*. The browser uses a conceptual model inspired by the published correlation between decoder runtime and error weight. It uses synthetic timing and tiny parameters, without the real HQC ciphertext construction, BCH decoder or blockwise recovery. Constant-time mode removes the weight-dependent term while measurement noise can still vary the sampled bars.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hqc-timing/blob/HEAD/README.md

---

## PQ Families

- **slug**: `crypto-lab-pq-families`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pq-families
- **live**: https://systemslibrarian.github.io/crypto-lab-pq-families/
- **commit_sha**: `1c58e9180520aab208aafa65317ba5b1c5beb466` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #0b7fab
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: PQ Families  — _read from src/ui.ts_

**Subtitle**: Lattice \u00b7 Code \u00b7 Hash \u00b7 Multivariate \u00b7 Isogeny \u00b7 NIST PQC  — _read from src/ui.ts_

**Description**: Compare the five post-quantum families side by side \u2014 their hard problems, key and signature sizes, NIST status, and the tradeoffs that decided which won standardisation.  — _read from src/ui.ts_

**Why it matters**: Quantum computers already exist. Fault tolerance controls errors. Q-Day also requires enough capacity and speed to break a deployed public-key system at real key sizes. Shor\u2019s algorithm threatens RSA and elliptic-curve schemes such as ECDH and ECDSA on such a machine. NIST hedges with several post-quantum approaches. Rainbow and SIKE were broken, while other schemes in their families remain under study.  — _read from src/ui.ts_

**Card copy**: Five families of post-quantum math compared: their assumptions, representative sizes, and where each scheme stands. HQC is selected but not yet standardized; Rainbow and SIKE were broken, while other multivariate and isogeny schemes remain research.

**Chips**: Lattice · Code-Based · Hash-Based · Multivariate · Isogeny surveyed

**Implements**: Information-set decoding `src/crypto.ts:240`, Lamport `src/crypto.ts:55`, SHA-256 `src/crypto.ts:35`

**Attacks shown**: Lattice reduction `src/crypto.ts:359`

**Comment-only (named in code comments, not executed)**: BIKE `src/ui.ts:1620`, Classic McEliece `src/ui.ts:1620`, ML-DSA `src/ui.ts:1606`, ML-KEM `src/ui.ts:1606`, SLH-DSA `src/ui.ts:1606`, Winternitz `src/ui.ts:1710`

**References**: AES, ARIA, BIKE, Bulletproofs, CSIDH, Classic McEliece, Dilithium, ECDSA, Falcon, Fujisaki-Okamoto transform, Grover's algorithm, HQC, Isogeny walk, Kyber, LMS, LWE, ML-DSA, ML-KEM, Merkle tree, NTRU, P-256, Pairing, RSA, SHA-384, SHAKE, SIKE, SLH-DSA, SPHINCS+, Schnorr, Shamir secret sharing, Shor's algorithm, TLS 1.3, UOV, Winternitz, X25519, XMSS

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-031-15979-4_16` — first seen README.md:170 (2×)
- `10.1007/978-3-031-30589-4_15` — first seen README.md:171 (2×)
- `10.1007/978-3-319-72565-9_15` — first seen README.md:168 (2×)
- `10.1109/TIT.1962.1057777` — first seen README.md:169 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:19 (1×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:167 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:163 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:164 (2×)
- `10.6028/NIST.FIPS.205` — first seen README.md:165 (2×)
- `arXiv:1310.7789` — first seen README.md:20 (2×)
- `arXiv:2610.11490v1` — first seen src/proof-wrapper.ts:29 (1×)
- `Asiacrypt 2016` — first seen src/data.ts:821 (1×)
- `Asiacrypt 2017` — first seen src/data.ts:822 (1×)
- `Asiacrypt 2018` — first seen src/data.ts:890 (1×)
- `CHES 2025` — first seen README.md:19 (3×)
- `CHES 2026` — first seen README.md:65 (3×)
- `CHES 2027` — first seen README.md:84 (3×)
- `Crypto 1989` — first seen src/data.ts:522 (1×)
- `Crypto 2011` — first seen src/data.ts:884 (1×)
- `Crypto 2022` — first seen README.md:8 (5×)
- `doi.org/10.1007/978-3-031-15979-4_16` — first seen README.md:170 (2×)
- `doi.org/10.1007/978-3-031-30589-4_15` — first seen README.md:11 (3×)
- `doi.org/10.1007/978-3-319-72565-9_15` — first seen README.md:168 (2×)
- `doi.org/10.1109/TIT.1962.1057777` — first seen README.md:169 (2×)
- `doi.org/10.22331/q-2021-04-15-433` — first seen src/quantum-resources.ts:10 (1×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:19 (1×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:167 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:163 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:164 (2×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen README.md:165 (3×)
- `doi.org/10.6028/NIST.IR.8610` — first seen README.md:16 (4×)
- `ePrint 2013/506` — first seen README.md:20 (1×)
- `ePrint 2015/1256` — first seen README.md:13 (3×)
- `ePrint 2020/1343` — first seen README.md:8 (1×)
- `ePrint 2022/214` — first seen src/data.ts:644 (1×)
- `ePrint 2025/2159` — first seen README.md:84 (3×)
- `ePrint 2026/1630` — first seen src/data.ts:417 (1×)
- `ePrint 2026/1821` — first seen README.md:33 (4×)
- `ePrint 2026/1984` — first seen README.md:88 (6×)
- `ePrint 2026/2124` — first seen README.md:86 (3×)
- `ePrint 2026/2137` — first seen README.md:86 (1×)
- `ePrint 2026/2221` — first seen src/ui.ts:310 (1×)
- `ePrint 2026/2272` — first seen README.md:71 (3×)
- `ePrint 2026/2444` — first seen README.md:69 (3×)
- `ePrint 2026/2508` — first seen README.md:83 (3×)
- `ePrint 2026/2542` — first seen README.md:81 (3×)
- `ePrint 2026/2584` — first seen README.md:77 (3×)
- `ePrint 2026/2677` — first seen README.md:28 (3×)
- `ePrint 2026/2753` — first seen README.md:79 (3×)
- `ePrint 2026/2766` — first seen README.md:73 (2×)
- `ePrint 2026/3095` — first seen README.md:75 (2×)
- `ePrint 2026/607` — first seen README.md:65 (3×)
- `eprint.iacr.org/2015/1256` — first seen README.md:13 (2×)
- `eprint.iacr.org/2020/1343` — first seen README.md:8 (1×)
- `eprint.iacr.org/2022/214` — first seen README.md:8 (1×)
- `eprint.iacr.org/2025/2159` — first seen README.md:84 (2×)
- `eprint.iacr.org/2026/1630` — first seen src/data.ts:418 (1×)
- `eprint.iacr.org/2026/1821` — first seen README.md:35 (2×)
- `eprint.iacr.org/2026/1984` — first seen README.md:88 (3×)
- `eprint.iacr.org/2026/2124` — first seen README.md:86 (1×)
- `eprint.iacr.org/2026/2137` — first seen README.md:86 (1×)
- `eprint.iacr.org/2026/2272` — first seen README.md:71 (2×)
- `eprint.iacr.org/2026/2444` — first seen README.md:69 (2×)
- `eprint.iacr.org/2026/2508` — first seen README.md:83 (2×)
- `eprint.iacr.org/2026/2542` — first seen README.md:81 (2×)
- `eprint.iacr.org/2026/2584` — first seen README.md:77 (2×)
- `eprint.iacr.org/2026/2677` — first seen README.md:28 (2×)
- `eprint.iacr.org/2026/2753` — first seen README.md:79 (2×)
- `eprint.iacr.org/2026/2766` — first seen README.md:73 (2×)
- `eprint.iacr.org/2026/3095` — first seen README.md:75 (2×)
- `eprint.iacr.org/2026/607` — first seen README.md:65 (2×)
- `Eurocrypt 1999` — first seen src/data.ts:684 (1×)
- `Eurocrypt 2010` — first seen src/data.ts:241 (1×)
- `Eurocrypt 2021` — first seen README.md:8 (2×)
- `EUROCRYPT 2023` — first seen README.md:171 (5×)
- `FIPS 203` — first seen README.md:10 (23×)
- `FIPS 204` — first seen README.md:65 (7×)
- `FIPS 205` — first seen README.md:7 (11×)
- `FIPS 206` — first seen src/data.ts:129 (7×)
- `FIPS 207` — first seen src/data.ts:4 (1×)
- `ISO/IEC 18033-2` — first seen README.md:61 (2×)
- `NIST IR 8545` — first seen README.md:11 (1×)
- `NIST IR 8547` — first seen src/ui.ts:2548 (2×)
- `NIST IR 8610` — first seen README.md:16 (10×)
- `RFC 10024` — first seen README.md:53 (3×)
- `RFC 8391` — first seen README.md:55 (5×)
- `RFC 8554` — first seen README.md:125 (2×)
- `RFC 9846` — first seen README.md:53 (2×)
- `RFC 9954` — first seen README.md:97 (1×)
- `rfc10024` — first seen README.md:53 (3×)
- `rfc8391` — first seen README.md:55 (3×)
- `rfc8554` — first seen src/data.ts:553 (2×)
- `rfc9846` — first seen README.md:53 (2×)
- `rfc9954` — first seen README.md:97 (1×)
- `SP 800-208` — first seen README.md:17 (3×)

**README — What Can Go Wrong**:

```text
- **MAYO research update — 16 November 2026.** [Li and Tao, *Extending the Schur–Macaulay Framework for UOV Attacks via Truncated Polynomial Algebras*, ePrint 2026/2444](https://eprint.iacr.org/2026/2444), revised 16 November 2026, reports lower attack-cost estimates for selected additional Round-3 MAYO parameter sets. This is a **preprint; conditional extrapolation** based on conjectural Hilbert-series and structured-rank predictions, not demonstrated production-key recovery. It does not establish the security of historical Round-2 sets or tiny teaching keys. The demo does not execute this attack. See **Multivariate → Attacks**, with the paper under **Sources**.

- **UOV structural-attack estimates — 14 November 2026.** [Li and Tao, *Attacking UOV-based Signatures over divided power algebras*, ePrint 2026/2272](https://eprint.iacr.org/2026/2272), revised 14 November 2026, is a **preprint; conditional extrapolation**. Its estimates for selected Round-3 UOV parameters depend on conjectural Hilbert-series predictions supported by small-instance experiments, not demonstrated production-key recovery. Its parameters differ from this lab’s uov-Ip comparison row, which moved to the Round-3 parameter set on 2026-11-18; the word “older” was dropped rather than replaced with a claim that the sets now coincide, which would need the paper read. The estimates must not be transferred to that row or to tiny teaching keys either way. This lab does not execute the divided-power wedge attack. Open **Multivariate → Attacks**, then **Sources** for the paper.

- **Physical faults during ML-KEM key generation — November 4, 2026.** [Kumar et al., *Keyber*, ePrint 2026/2766](https://eprint.iacr.org/2026/2766) is a preprint reporting end-to-end ML-KEM-512 key recovery on an ARM Cortex-M4 using one overclock fault during key generation followed by decapsulation queries to the faulty key. The authors analyze all parameter sets, but the physical demonstration is for ML-KEM-512. This attack requires physical fault access and an oracle; it is not a public-key-only mathematical break of ML-KEM. The lattice family's **Attacks** and **Sources** views cite it. This comparison does not reproduce the hardware experiment, and FIPS 203 remains final.

- **Physical faults during FN-DSA signature verification — November 28, 2026 (preprint · demonstrated under a physical fault model).** [Billaud, Viandon and Cler, *Falcon Punch*, ePrint 2026/3095](https://eprint.iacr.org/2026/3095) report an electromagnetic fault-injection attack on FN-DSA signature verification: on an STM32F446 running the FN-DSA implementation from pqm4, faulting one overflow-guard branch got invalid signatures accepted. They report the same vulnerable pattern in other FN-DSA implementations and propose a countermeasure. This is a fault on verification, distinct from the signing-side Falcon leakage this lab already lists, and requires physical access to the device; it is not a mathematical break of FN-DSA, and the browser lab does not reproduce it.

- **Hash-based assumptions do not prevent power leakage — 24 October 2026.** [Carrera Rodriguez et al., *SHAKEing SLH-DSA with Non-profiled SCAs*, ePrint 2026/2584](https://eprint.iacr.org/2026/2584), received 21 October and approved 24 October 2026, is a **preprint; attack-model-conditional**. The authors report full secret-seed recovery using non-profiled correlation power analysis on SLH-DSA-SHAKE on a 32-bit microcontroller, enabling forgery. This requires physical power measurements; it is not a mathematical break of SLH-DSA or SHAKE and does not establish vulnerability of SHA-2 browser implementations. The hash-based family now distinguishes mathematical assumptions from implementation security, with the source in its **Attacks** and **Sources** views. This comparison does not reproduce the experiment; SLH-DSA retains its standardized status.

- **SHA-2 power leakage — revised 20 November 2026.** [Chang et al., *Correlation Power Analysis on SHA-2
```

**Claims tested** (e2e/claims.spec.ts, 7 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toHaveCount` expected `1` _(literal)_
- `(a) attack entry and reference cite ePrint 2026/3095 with the official link` — e2e/claims.spec.ts:37
    - :39 `expect` expected _no expected value_ _(none)_
    - :40 `expect` expected _no expected value_ _(none)_
    - :42 `toHaveCount` expected `1` _(literal)_
    - :43 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/3095'` _(expression)_
- `(b) carries the date and classification` — e2e/claims.spec.ts:46
    - :48 `expect` expected _no expected value_ _(none)_
    - :49 `expect` expected _no expected value_ _(none)_
- `(c) states the verification-side, physical-access scope` — e2e/claims.spec.ts:52
    - :55 `expect` expected _no expected value_ _(none)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:59
    - :60 `toEqual` expected `[]` _(expression)_
- `(e) lab outputs are unchanged apart from the new entry` — e2e/claims.spec.ts:63
    - :71 `toBe` expected `baseline.sha256` _(expression)_
    - :72 `toBe` expected `baseline.textContentSha256` _(expression)_
- `(f) README carries the same citation` — e2e/claims.spec.ts:75
    - :78 `expect` expected _no expected value_ _(none)_
    - :79 `expect` expected _no expected value_ _(none)_
    - :80 `expect` expected _no expected value_ _(none)_
    - :81 `toEqual` expected `[]` _(expression)_
    - :82 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 41142 bytes):

```markdown
## Corrections — 15 November 2026

Thirteen statements were checked against their primary sources and corrected.

- **Lamport is the ancestor of the hash-based family, not a part of SLH-DSA.** [FIPS 205](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.205.pdf) §3 builds SLH-DSA from FORS (few-time) and WOTS+ (one-time, at the XMSS leaves); the word "Lamport" does not appear in it. The live demo is still real Lamport, and still the right place to see why a leaf may be signed once.
- **Rainbow's weekend break is the "simple attack".** Beullens, [*Breaking Rainbow Takes a Weekend on a Laptop*](https://eprint.iacr.org/2022/214) (Crypto 2022), names its own result the simple attack (§3) and credits the *rectangular MinRank* attack to his earlier [ePrint 2020/1343](https://eprint.iacr.org/2020/1343) (Eurocrypt 2021). The 53-hour figure is the paper's own, for the second-round SL 1 parameters.
- **Prange succeeds on an error-free information set.** C(n−k, t) / C(n, t) is the probability that a random information set contains *none* of the t errors, not all of them.
- **ML-KEM uses Module Learning with Errors.** [FIPS 203](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf) §3.2 and Table 2 describe the noisy-equation assumption and set n = 256 and k ∈ {2, 3, 4}. The secret vector has k·256 scalar coefficients. The two-dimensional plot illustrates shortest vectors in a lattice.
- **SIKE was never a finalist.** [NIST IR 8545](https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8545.pdf) §2.1: of the four fourth-round KEMs, Classic McEliece was the third-round finalist and BIKE, HQC and SIKE were alternates. Rainbow was the multivariate third-round finalist. The [SIKE team’s 2022 NIST talk, slide 6](https://csrc.nist.gov/csrc/media/Presentations/2022/sike-update/images-media/session-4-jao-sike-pqc2022.pdf#page=6) reports roughly one hour for the early SIKEp434 implementation and about twenty hours for SIKEp751. The [peer-reviewed paper](https://doi.org/10.1007/978-3-031-30589-4_15) appeared in 2023.
- **The uov-Ip row shows Round-3 sizes, so it says so.** The row's (119, 45, 256) figures are the [UOV specification version 3.0](https://csrc.nist.gov/csrc/media/Projects/pqc-dig-sig/documents/UOV_Specification_R3.pdf) (30 August 2026, the Round-3 submission), Table 1: a 321,300 B expanded public key, a 278,087 B expanded secret key and a 135 B signature. The row carried the Round-2 figures — (112, 44, 256) with 278,432 / 237,896 / 128 B, from [version 2.0](https://csrc.nist.gov/csrc/media/Projects/pqc-dig-sig/documents/round-2/spec-files/uov-spec-round2-web.pdf) (February 2025) Table 1 — under a “Round 2” label until 2026-11-18, which was honest but a round behind. Both sizes are derived rather than copied: |epk| = m·n(n+1)/2 and |esk| = 32 + vm + m·v(v+1)/2 + m·vm with v = n − m reproduce 321,300 and 278,087 exactly, so a mistyped table cell cannot pass. The note still records the Round-2 values, because a reader meeting them elsewhere needs to be able to place them.
- **The multi-target analysis is PKC 2016, not 2020.** IACR CryptoDB lists Hülsing, Rijneveld and Song, *Mitigating Multi-target Attacks in Hash-Based Signatures*, in the PKC 2016 program; the preprint is [ePrint 2015/1256](https://eprint.iacr.org/2015/1256). `Attack` is documented to carry the first peer-reviewed venue year, and the entry now cites the venue alongside it.
- **SQIsign level-I sizes are 83 / 270 / 200 bytes.** [SQIsign specification version 3.0](https://sqisign.org/spec/sqisign-20260901.pdf) (1 September 2026, the Round-3 submission), Table 12: public key 83 B, secret key 270 B, signature 200 B. The row previously carried the Round-1 figures.
- **SQIsign's timings are the specification's own, on the platform it names.** The row printed "keygen ≈ 1B · sign ≈ 2B · verify ≈ 50M cycles (early ref impl, Skylake)" and "signing ≈ seconds", neither of which appears in any current specification. [Version 3.0](https://sqisign.org/spec/sqisign-20260901.pdf) Table 13

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-pq-families/blob/HEAD/README.md

---

## Hybrid Guide

- **slug**: `crypto-lab-hybrid-guide`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hybrid-guide
- **live**: https://systemslibrarian.github.io/crypto-lab-hybrid-guide/
- **commit_sha**: `6dd46d0da5af6d7dea90b11322f122e983285e25` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE  ·  **level**: intermediate  ·  **--accent**: #0b6f96
- **MISSING FIELDS**: verification

**Name (H1)**: Hybrid KEM  — _read from src/ui.ts_

**Subtitle**: Random component-secret model · custom combiner  — _read from src/ui.ts_

**Description**: Supply either simulated component secret and observe finite candidate decryption attempts. Compare transcript binding under an explicit equal-secret premise.  — _read from src/ui.ts_

**Why it matters**: Governments and browsers are accelerating the move to post-quantum cryptography. Chrome recommends X25519MLKEM768  — _read from src/ui.ts_

**Card copy**: Supply simulated component secrets, then explore a published X25519 public-input collision and compare secret-only key derivation with context binding. ML-KEM remains a model; hybrid protection is conditional on its component and combiner assumptions. Includes December 2026 guidance.

**Chips**: KEM Combiner · X25519 · Modelled ML-KEM · Public Context Binding

**Implements**: AES `src/engine.ts:99`, AES-GCM `src/engine.ts:115`, Diffie-Hellman `src/context.ts:23`, HKDF `src/context.ts:34`, SHA-256 `src/engine.ts:50`, X25519 `src/context.ts:25`

**Attacks shown**: Key recovery `src/engine.ts:170`

**Comment-only (named in code comments, not executed)**: HPKE `src/context.ts:3`, ML-KEM `src/engine.ts:5`, SHA-3 `src/engine.ts:8`

**References**: HPKE, Kyber, ML-KEM, PQXDH, SHA-3, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto X25519 / HKDF-SHA-256 / AES-GCM / simulated hybrid component secrets

**Spec citations, exactly as written**:

- `10.1007/978-3-319-76578-5_7` — first seen README.md:123 (2×)
- `10.1137/S0097539795293172` — first seen README.md:126 (2×)
- `10.1145/3658644.3670283` — first seen README.md:125 (2×)
- `10.17487/RFC7748` — first seen README.md:122 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:127 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:121 (2×)
- `10.6028/NIST.IR.8547` — first seen README.md:128 (2×)
- `10.62056/a3qj89n4e` — first seen README.md:124 (2×)
- `doi.org/10.1007/978-3-319-76578-5_7` — first seen README.md:123 (2×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:126 (2×)
- `doi.org/10.1145/3658644.3670283` — first seen README.md:125 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:122 (2×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:127 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:121 (2×)
- `doi.org/10.6028/NIST.IR.8547` — first seen README.md:128 (2×)
- `doi.org/10.62056/a3qj89n4e` — first seen README.md:124 (2×)
- `draft-connolly-cfrg-xwing-kem-11` — first seen README.md:7 (2×)
- `ePrint 2026/140` — first seen src/context.ts:1 (1×)
- `ePrint 2026/3182` — first seen README.md:32 (2×)
- `eprint.iacr.org/2026/140` — first seen README.md:95 (2×)
- `eprint.iacr.org/2026/3182` — first seen README.md:32 (2×)
- `FIPS 203` — first seen README.md:121 (4×)
- `NIST IR 8547` — first seen README.md:128 (2×)
- `RFC 10024` — first seen README.md:38 (4×)
- `RFC 7748` — first seen README.md:7 (6×)
- `rfc10024` — first seen README.md:38 (1×)
- `rfc7748` — first seen README.md:7 (2×)

**README — What Can Go Wrong**:

```text
- **Treating hybrid as mandatory** — an analyzed hybrid can preserve a classical hedge under its specific assumptions, but suitable pure-PQ TLS is also recommended by NCSC. Choose according to protocol, policy and interoperability; component security bits do not add together.
- **XOR-ing or truncating raw secrets** — naively mixing shared secrets can destroy the security proof; always run components through a sound KDF/combiner.
- **Using an unbound combiner** — the custom unbound hash ignores our public binding input. Production security requires an analyzed construction and its exact component-specific assumptions; adding a transcript hash alone is not a proof.
- **Implementation pitfalls in real combiners** — *research update, 8 December 2026 (preprint · empirical implementation study)*: [Li et al., ePrint 2026/3182](https://eprint.iacr.org/2026/3182) (received 3 December 2026) statically analyzed hybrid-KEM code in 28 open-source projects and report 19 security issues in 13 of them, some since confirmed and patched by the projects. One risk type is a combiner that leaves out context such as ciphertexts and public keys; most projects whose library combiner did so bind that context at the protocol level instead, for example through the TLS transcript hash. The study does not show that hybrid combiners in general fail, and the transcript-binding exhibit does not reproduce its findings.
- **Middlebox ossification** — larger post-quantum key shares can push the TLS ClientHello past one packet; Google's CECPQ2 experiment showed old network gear may drop or mishandle these connections.
- **Carrying the classical hedge forever** — reassess the need for the classical component as standards, policy and interoperability evolve. Removing a component can simplify deployment and also changes the assumptions protecting the connection.
```

**Claims tested** (e2e/claims.spec.ts, 8 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:45
    - :45 `toBeVisible` expected _no expected value_ _(none)_
- `Hybrid-KEM implementation study note (ePrint 2026/3182)` — e2e/claims.spec.ts:49
- `(a) source ID and official link` — e2e/claims.spec.ts:50
    - :52 `expect` expected _no expected value_ _(none)_
    - :53 `expect` expected _no expected value_ _(none)_
    - :54 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/3182'` _(expression)_
- `(b) date and classification` — e2e/claims.spec.ts:57
    - :59 `expect` expected _no expected value_ _(none)_
    - :60 `expect` expected _no expected value_ _(none)_
    - :61 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats, 2–4 sentences, inside the transcript-binding exhibit` — e2e/claims.spec.ts:64
    - :67 `expect` expected _no expected value_ _(none)_
    - :70 `toMatch` expected `/\b(7|10|seven|ten) (issues )?(have been |were )?(confirmed|patched)/i` _(regex)_
    - :73 `expect` expected _no expected value_ _(none)_
    - :74 `expect` expected _no expected value_ _(none)_
    - :75 `toHaveCount` expected `1` _(literal)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:78
    - :79 `toEqual` expected `[]` _(expression)_
- `(e) lab outputs and the exhibit results are unchanged apart from the note and the Challenge link` — e2e/claims.spec.ts:82
    - :90 `toBe` expected `baseline.sha256` _(expression)_
    - :91 `toBe` expected `baseline.textContentSha256` _(expression)_
    - :95 `toBeVisible` expected _no expected value_ _(none)_
    - :96 `toEqual` expected `baseline.contextCases[c].rows` _(expression)_
    - :97 `toBe` expected `baseline.contextCases[c].status` _(expression)_
- `(f) README carries the same citation` — e2e/claims.spec.ts:101
    - :104 `expect` expected _no expected value_ _(none)_
    - :105 `expect` expected _no expected value_ _(none)_
    - :106 `expect` expected _no expected value_ _(none)_
    - :107 `toEqual` expected `[]` _(expression)_
    - :108 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_

**Mutation records** (1 file(s)):

- `tools/check-context-mutations.mjs` (2619 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19563 bytes):

```markdown
## What It Is

An interactive guide to hybrid cryptography and the post-quantum transition. An analyzed hybrid combiner can preserve confidentiality if one component remains secure under its stated assumptions. This lab uses random simulated component secrets, real SHA-256 and AES-256-GCM, and candidate decryption attempts. A separate **transcript-binding experiment** deliberately supplies equal component secrets under different public bindings and compares outputs. It does not establish a realizable re-encapsulation or key-recovery attack against X25519, ML-KEM or X-Wing.

> **Scope and honesty note.** In the original playground, both component inputs are independent random 32-byte strings; neither X25519 nor ML-KEM runs in that playground. A separate real-X25519 context-binding exhibit is described below. Withholding both inputs means 64 input bytes, not 512 bits of session-key strength. Both hash constructions produce a 32-byte key: the key space is at most 2^256, an upper bound rather than a security guarantee. Real X25519 targets approximately 128-bit classical security ([RFC 7748](https://www.rfc-editor.org/rfc/rfc7748)). Finite failed candidate guesses do not measure security strength; the verdict reports only whether this run decrypted the record. The custom bound hash uses SHA-256 and a custom label/public binding, not interoperable X-Wing. [X-Wing draft-11 §§5.3/6](https://datatracker.ietf.org/doc/html/draft-connolly-cfrg-xwing-kem-11) specifies SHA3-256, exact X25519 ciphertext/public-key inputs, and component-specific proof assumptions; this demonstration does not supply that proof. Known-answer tests preserve the custom constructions.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hybrid-guide/blob/HEAD/README.md

---

## Multivariate UOV

- **slug**: `crypto-lab-multivariate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-multivariate
- **live**: https://systemslibrarian.github.io/crypto-lab-multivariate/
- **commit_sha**: `d438e03a88ae42584377df6405d1d90fba900123` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #0b6f96
- **MISSING FIELDS**: verification

**Name (H1)**: Oil &  — _read from src/ui.ts_

**Subtitle**: UOV · Multivariate PQC · GF(256)  — _read from src/ui.ts_

**Description**: ${dual( `Sign a message with a real Unbalanced Oil-and-Vinegar scheme in your browser and watch the secret oil×oil-zero trapdoor collapse the hard nonlinear system into a one-step linear solve.`, `Sign a message with real post-quantum math in your browser, then watch the secret shortcut deflate the puzzle into ordinary algebra.`, )}  — _read from src/ui.ts_

**Why it matters**: ${dual( `Multivariate schemes can offer short signatures, but their algebraic trapdoors need careful analysis. Rainbow's structural break shows why compact output alone is not evidence of security.`, `Short signatures can hide large public keys and weaknesses in the secret shortcut. Rainbow broke in 2022; understanding why helps you judge more than the signature size.`, )}  — _read from src/ui.ts_

**Card copy**: A real Unbalanced Oil-and-Vinegar signature over GF(256) signs and verifies in your browser: fixing the vinegar variables turns the hard equations into a linear solve. Plus the 2022 Beullens attack that broke Rainbow.

**Chips**: UOV · GF(256) · MQ Problem · Beullens Attack

**Implements**: UOV `src/attack.ts:46`

**Attacks shown**: Key recovery `src/data.ts:19`

**Comment-only (named in code comments, not executed)**: AES `src/gf256.ts:1`, Falcon `src/data.ts:84`, Shamir secret sharing `src/attack.ts:1`

**References**: AES, ARIA, Dilithium, Falcon, ML-DSA, ML-KEM, NTRU, SHA-256, SLH-DSA, SPHINCS+, Shamir secret sharing

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11496137_12` — first seen README.md:198 (2×)
- `10.1007/3-540-48910-X_15` — first seen README.md:196 (2×)
- `10.1007/978-3-030-77870-5_13` — first seen README.md:199 (2×)
- `10.1007/978-3-031-15979-4_16` — first seen README.md:200 (2×)
- `10.1007/BFb0055733` — first seen README.md:197 (3×)
- `10.46586/tches.v2022.i1.245-269` — first seen README.md:202 (2×)
- `10.46586/tches.v2023.i3.321-365` — first seen README.md:201 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:203 (2×)
- `CRYPTO 1998` — first seen README.md:197 (5×)
- `Crypto 2022` — first seen README.md:27 (6×)
- `doi.org/10.1007/11496137_12` — first seen README.md:198 (2×)
- `doi.org/10.1007/3-540-48910-X_15` — first seen README.md:196 (3×)
- `doi.org/10.1007/978-3-030-77870-5_13` — first seen README.md:199 (2×)
- `doi.org/10.1007/978-3-031-15979-4_16` — first seen README.md:200 (2×)
- `doi.org/10.1007/BFb0055733` — first seen README.md:197 (3×)
- `doi.org/10.46586/tches.v2022.i1.245-269` — first seen README.md:202 (3×)
- `doi.org/10.46586/tches.v2023.i3.321-365` — first seen README.md:201 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:203 (2×)
- `ePrint 2026/2181` — first seen README.md:82 (1×)
- `ePrint 2026/2272` — first seen README.md:75 (3×)
- `ePrint 2026/2390` — first seen README.md:80 (3×)
- `ePrint 2026/2444` — first seen README.md:73 (3×)
- `eprint.iacr.org/2020/1343` — first seen src/data.ts:219 (1×)
- `eprint.iacr.org/2022/214` — first seen src/data.ts:226 (1×)
- `eprint.iacr.org/2026/2181` — first seen README.md:82 (1×)
- `eprint.iacr.org/2026/2272` — first seen README.md:75 (3×)
- `eprint.iacr.org/2026/2390` — first seen README.md:80 (3×)
- `eprint.iacr.org/2026/2444` — first seen README.md:73 (3×)
- `EUROCRYPT 1999` — first seen README.md:196 (4×)
- `Eurocrypt 2021` — first seen README.md:27 (5×)
- `eurocrypt99` — first seen src/data.ts:212 (1×)
- `FIPS 180-4` — first seen README.md:203 (2×)
- `FIPS 197` — first seen README.md:132 (1×)
- `FIPS 203` — first seen src/data.ts:120 (1×)
- `FIPS 206` — first seen src/data.ts:117 (2×)
- `NIST IR 8413` — first seen src/precomputation.ts:30 (1×)
- `NIST IR 8610` — first seen README.md:87 (5×)

**Stated limitations (page)**:

- _(caveat, src/ui.ts)_ ${dual( 'Teaching hash: the message is mapped with a short non-cryptographic FNV-1a digest, not SHA-256. It only produces an o-byte target so the demo stays offline and synchronous — real UOV uses a standard collision-resistant hash.', 'Heads up: the "hash" here is a tiny toy (FNV-1a), not a real secure hash like SHA-256. It just turns your message into the right number of bytes for the demo.', )}

**README — What Can Go Wrong**:

```text
- **MAYO research update — 16 November 2026.** [Li and Tao, *Extending the Schur–Macaulay Framework for UOV Attacks via Truncated Polynomial Algebras*, ePrint 2026/2444](https://eprint.iacr.org/2026/2444), revised 16 November 2026, reports lower attack-cost estimates for selected additional Round-3 MAYO parameter sets. This is a **preprint; conditional extrapolation** based on conjectural Hilbert-series and structured-rank predictions, not demonstrated production-key recovery. It does not establish the security of historical Round-2 sets or tiny teaching keys. The demo does not execute this attack. See [research note below How Rainbow Fell](https://systemslibrarian.github.io/crypto-lab-multivariate/#mayo-schur-update).

- **UOV structural-attack estimates — 14 November 2026.** [Li and Tao, *Attacking UOV-based Signatures over divided power algebras*, ePrint 2026/2272](https://eprint.iacr.org/2026/2272), revised 14 November 2026, is a **preprint; conditional extrapolation**. Its estimates for selected Round-3 UOV parameters depend on conjectural Hilbert-series predictions supported by small-instance experiments, not demonstrated production-key recovery. Its parameters differ from this lab’s uov-Ip comparison row, which moved to the Round-3 parameter set on 2026-11-18; the word “older” was dropped from the panel copy rather than replaced with a claim that the sets now coincide, which would need the paper read. The estimates must not be transferred to that row or to tiny teaching keys either way. This lab does not execute the divided-power wedge attack. The visible note is below **How Rainbow Fell** ([direct link](https://systemslibrarian.github.io/crypto-lab-multivariate/#uov-research-note)). The executable attack remains the balanced Kipnis–Shamir example.

- **Balanced parameters (v = o)** — the original 1997 Oil-and-Vinegar scheme used equal oil and vinegar counts and was broken by Kipnis and Shamir within a year; the "unbalanced" v > o variant exists to defeat that attack. The **Break it yourself** exhibit runs that break live at toy scale, and runs it again against unbalanced parameters to watch it fail.
- **Extra structure invites attacks** — Rainbow's second Oil-and-Vinegar layer shrank signatures but created the algebraic relationships Beullens exploited to recover the oil subspace.
- **Underestimating the public key** — multivariate public keys run to hundreds of kilobytes, which can be prohibitive for constrained protocols even though signatures are tiny.
- **Leaving the hiding maps out** — a layered central map is easy to invert by design, and the secret maps around it are the only thing that keeps that inversion to the signer. Origami, a first-round candidate in China's NGCC competition, composed its layered map with a public permutation and no secret maps; [Louiso, Guo, Li, Pébereau, Tao and Ding, ePrint 2026/2390](https://eprint.iacr.org/2026/2390) (October 2026) forge signatures from the public key alone at about the cost of one verification. The **hiding maps** exhibit runs the same structural situation on a toy and is labelled as a model. As of November 2026, NGCC is in its first round; the ICCS proposal pages list Round 1 candidates only (checked 18 November 2026). The designers acknowledged the forgery on 24 September 2026 and promised an updated algorithm, so this describes the round-one submission only.
- **Reusing a weak central map** — the security depends entirely on the secret structure being hidden by the affine transforms; a leaked or structured transform exposes the trapdoor.
- **Treating "NP-hard in general" as "hard for this instance"** — MQ is NP-hard in the worst case, but the structured instances used in cryptography have repeatedly proven easier than hoped. [Merz and Ran, ePrint 2026/2181 (September 26, 2026)](https://eprint.iacr.org/2026/2181) present a different structural attack with complexity estimates for round-2 UOV-family parameter sets, including four alternate MAYO sets estimated below
```

**Claims tested** (e2e/claims.spec.ts, 7 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:19
    - :19 `toContainText` expected `'No keypair', { timeout: 30000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:21
    - :21 `toHaveCount` expected `0, { timeout: 30000 }` _(expression)_
- `the collapse captions report this run, not fixed prose` — e2e/claims.spec.ts:24
    - :41 `toMatch` expected `/Fix vinegar\. Polynomial #\d+ has \d+ nonzero blue V×V coefficients?/` _(regex)_
    - :42 `toMatch` expected `/collapse to the single constant 0x[0-9a-f]{2}/` _(regex)_
    - :44 `toMatch` expected `/folding into the \d+ linear coefficients \[[0-9a-f ]+\]/` _(regex)_
    - :46 `toMatch` expected _no expected value_ _(none)_
    - :49 `toMatch` expected `/The same block of the PUBLIC polynomial holds [1-9]\d* —/` _(regex)_
    - :51 `toMatch` expected `/Gaussian elimination returned oil = \[[0-9a-f ]+\]/` _(regex)_
    - :52 `expect` expected _no expected value_ _(none)_
    - :55 `expect` expected _no expected value_ _(none)_
    - :56 `expect` expected _no expected value_ _(none)_
    - :57 `expect` expected _no expected value_ _(none)_
    - :58 `expect` expected _no expected value_ _(none)_
- `the Kipnis–Shamir exhibit breaks balanced parameters and fails on unbalanced ones` — e2e/claims.spec.ts:61
    - :68 `toContainText` expected `'(v, o) = (74, 45)'` _(literal)_
    - :72 `toHaveCount` expected `2, { timeout: 120000 }` _(expression)_
    - :77 `toContainText` expected `'candidate oil subspace of dimension'` _(literal)_
    - :78 `toContainText` expected `'Every public polynomial vanishes on all'` _(literal)_
    - :79 `toContainText` expected `"the lab's own verifier ACCEPTED it"` _(literal)_
    - :80 `toHaveAttribute` expected _no expected value_ _(none)_
    - :84 `toContainText` expected `'BROKEN.'` _(literal)_
    - :86 `toBeVisible` expected _no expected value_ _(none)_
    - :91 `toHaveAttribute` expected _no expected value_ _(none)_
    - :95 `toContainText` expected `'HELD.'` _(literal)_
    - :96 `toContainText` expected `'produced no forgery'` _(literal)_
    - :97 `toHaveCount` expected `1` _(literal)_
    - :98 `toHaveCount` expected `0` _(literal)_
- `setting hidden actually hides, on every element the page hides` — e2e/claims.spec.ts:113
    - :131 `toEqual` expected `[]` _(expression)_
- `claim labels match the live tour, comparison, preset, and scoreboard` — e2e/claims.spec.ts:139
    - :141 `toContainText` expected `'32-sec demo'` _(literal)_
    - :142 `toContainText` expected `/fits in \d+ tweets/` _(regex)_
    - :143 `toContainText` expected `'keygen slows visibly'` _(literal)_
    - :145 `toHaveText` expected `'UOV research candidate'` _(literal)_
    - :146 `toContainText` expected `'Flip one byte'` _(literal)_
- `a message from a crafted link reaches the receipt card as text` — e2e/claims.spec.ts:158
    - :162 `toHaveValue` expected `payload` _(expression)_
    - :180 `toBeEnabled` expected _no expected value_ _(none)_
    - :182 `toBeVisible` expected _no expected value_ _(none)_
    - :185 `toBe` expected `0` _(literal)_
    - :186 `toHaveCount` expected `0` _(literal)_
    - :188 `toContainText` expected `payload` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (8790 bytes)
- `scripts/challenge-mutations.mjs` (6712 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 31097 bytes):

```markdown
## What It Is

A hands-on demonstration of multivariate cryptography, the post-quantum family whose security rests on the hardness of solving systems of multivariate quadratic equations (the MQ problem) over a finite field. The lab runs a real, working Unbalanced Oil-and-Vinegar (UOV) signature scheme over GF(256) entirely in the browser: it generates a keypair, signs a message by inverting a trapdoored central map, and verifies the result. The trapdoor is made visible — fixing the "vinegar" variables turns a hard nonlinear system into an easy linear one, which is exactly how the signer cheats. The demo then walks through how Rainbow, the layered version of this scheme and a NIST Round 3 finalist, was broken on a laptop in 2022, illustrating why NIST ultimately chose less-structured lattice assumptions for its primary standards.

In the **Challenge** at the end of the page, students write the Kipnis–Shamir attack themselves in Python: from the public key alone, their program forges a signature on a balanced toy key, and the same program then fails on an unbalanced key. The page measures how often each works.
```

Full README: https://github.com/systemslibrarian/crypto-lab-multivariate/blob/HEAD/README.md

---

## MAYO Seal

- **slug**: `crypto-lab-mayo-seal`
- **repo**: https://github.com/systemslibrarian/crypto-lab-mayo-seal
- **live**: https://systemslibrarian.github.io/crypto-lab-mayo-seal/
- **commit_sha**: `c93670e87daed1a0db6744c5a531c99a32d26e9c` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #b8c34a
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: MAYO Seal  — _read from index.html_

**Subtitle**: MAYO · NIST PQC On-Ramp  — _read from index.html_

**Description**: Runs real MAYO keygen, signing and verification over GF(16) so you can watch an oil space with far too few variables to hit a target become workable the moment k copies of the map are whipped together.  — _read from index.html_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant one may be too small or slow for Q-Day, when it could forge signatures for deployed keys such as RSA. Post-quantum signatures aim to resist such forgeries. Classic Oil-and-Vinegar asks for a public key in the tens of kilobytes. That is too big for a certificate chain — the bundle of public keys and signatures sent while setting up a secure connection, where every kilobyte costs latency. MAYO cuts that key by more than an order of magnitude without touching the signature's small size, which is why it sits on NIST's signature on-ramp.  — _read from index.html_

**Card copy**: Run real MAYO key generation, signing and verification over GF(16), and step through how an oil space too small to invert becomes solvable once several copies of the map are combined.

**Chips**: MAYO · GF(16) · Whipping · NIST On-Ramp

**Implements**: AES `src/mayo/prf.ts:27`, CTR-DRBG `src/mayo/nist-drbg.ts:11`, SHAKE `src/mayo/prf.ts:18`, UOV `src/mayo/uov.ts:167`

**Attacks shown**: Key recovery `README.md:32`, Side-channel (unspecified) `index.html:740`

**References**: Dilithium, Falcon, ML-DSA, SHA-3, SLH-DSA, SPHINCS+

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-030-99277-4_17` — first seen README.md:148 (2×)
- `10.1007/978-3-031-15979-4_16` — first seen README.md:149 (2×)
- `10.1007/978-3-031-41326-1_6` — first seen README.md:150 (2×)
- `10.46586/tches.v2024.i2.252-275` — first seen README.md:152 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:154 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:153 (2×)
- `10.62056/ab0ljbkrz` — first seen README.md:151 (2×)
- `CRYPTO 2022` — first seen README.md:149 (2×)
- `doi.org/10.1007/978-3-030-99277-4_17` — first seen README.md:148 (2×)
- `doi.org/10.1007/978-3-031-15979-4_16` — first seen README.md:149 (2×)
- `doi.org/10.1007/978-3-031-41326-1_6` — first seen README.md:150 (2×)
- `doi.org/10.46586/tches.v2024.i2.252-275` — first seen README.md:152 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:154 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:153 (2×)
- `doi.org/10.62056/ab0ljbkrz` — first seen README.md:151 (2×)
- `ePrint 2026/2181` — first seen README.md:61 (1×)
- `ePrint 2026/2247` — first seen README.md:39 (1×)
- `ePrint 2026/2444` — first seen README.md:83 (2×)
- `eprint.iacr.org/2026/2181` — first seen README.md:61 (2×)
- `eprint.iacr.org/2026/2247` — first seen README.md:39 (2×)
- `FIPS 197` — first seen README.md:154 (2×)
- `FIPS 202` — first seen README.md:153 (2×)
- `FIPS 204` — first seen README.md:69 (1×)
- `NIST IR 8610` — first seen README.md:69 (3×)

**README — What Can Go Wrong**:

```text
- **MAYO research update.** The [November 18 archived revision of Li and Tao, ePrint 2026/2444](https://opencryptology.org/2026/2444/versions/20261118T032820Z.pdf) covers QR-UOV and selected additional MAYO parameter sets. Its cost estimates use conjectural Hilbert-series and rank predictions. The browser checks the submission parameters implemented in this lab.

- **A too-small oil space with no whipping.** Exhibit 2 shows it directly: `m` equations in `o < m` unknowns is inconsistent with probability about `1 − 16^-(m-o)`. The suite checks that the shipped signing systems have at least as many columns as rows.
- **Emulsifier matrices that lose rank.** If some non-trivial combination of the `E` matrices were singular, whipped copies could cancel and the construction would collapse. MAYO avoids it by making the `E` powers of a field element: `f(z)` must be irreducible of degree `m`, and must not divide `det Z(k×k)`. Both conditions are re-verified here for all five parameter sets, including the toy one.
- **Rank-deficient signing systems.** `SampleSolution` returns ⊥ rather than a wrong answer when `rank(A) < m`; `Sign` re-draws the vinegar with the next `ctr` value. The retry probability depends on the parameter set and the signing system.
- **Reusing the randomizer, or dropping the salt.** The salt binds the target to a per-signature value; the page's tamper buttons show that one flipped salt bit moves every coordinate of `t`, and the malformed-input battery shows that a genuine salt from a *different* signature by the same key is just as fatal.
- **A corrupted oil space in the signer.** Exhibit 4 makes this concrete: a signer whose `O` is wrong by one nibble still solves its linear system and still emits a well-formed signature, and every one of them is rejected. A multivariate signer therefore cannot detect trapdoor corruption from the fact that signing "worked" — only verification catches it, which is a good argument for verifying after signing.
- **The multivariate family's track record.** Rainbow was broken by Beullens in 2022, and the rectangular MinRank attack shaped MAYO's round-2 parameter choice (`o ≤ n − m`). The later [Schur–Macaulay analysis (September 26, 2026)](https://eprint.iacr.org/2026/2181) estimates reduced security for four alternate round-2 MAYO sets; preliminary results also prompted the MAYO team to discard one proposed round-3 set and increase parameters. Those are preprint estimates about specified parameter choices, not a demonstrated break of the four round-3 sets implemented here. Nothing on this page argues that MAYO is secure — see [crypto-lab-multivariate](https://systemslibrarian.github.io/crypto-lab-multivariate/) for the Rainbow break.
```

**README — Honest Scoping**:

```text
- **Real:** hand-rolled GF(16) and all MAYO-specific math; SHAKE256 and AES-128-CTR from [@noble](https://github.com/paulmillr/noble-hashes) (synchronous — WebCrypto has no SHAKE and no synchronous AES; both are pinned `^2.4.0`, later than either library's audit — hashes "at version 1.0.0, in Jan 2022, independently, by [Cure53]", ciphers "at version 1.0.0, in Sep 2024, independently, by [cure53]"). Real parameter sets, real reference vectors.
- **Simulated:** nothing. The toy parameter set is a genuine, tiny instance of the same construction, labelled as insecure wherever it appears.
- **Not proven:** anything about MAYO's security. Exhibit 4 attempts forgeries and they fail, but that demonstrates the odds rather than any cryptanalysis: no key-recovery attack, and nothing with an advantage over guessing, is implemented or claimed. The honest control signs with the real oil space; a valid random guess could also verify. These controls do not rule out structural forgeries. Side-channel and fault attacks are out of scope, as are the other on-ramp multivariate candidates (QR-UOV, SNOVA) and classic UOV's internals.
- **No backend.** Everything runs in the browser; key material lives in memory for the length of a page view and is never persisted or transmitted.

---

*Part of the [Crypto Lab](https://crypto-lab.systemslibrarian.dev/) suite.*

*"So whether you eat or drink or whatever you do, do it all for the glory of God." — 1 Corinthians 10:31*
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 27155 bytes):

```markdown
**MAYO · NIST PQC On-Ramp** — signs and verifies with the MAYO multivariate signature scheme, whose "whipped" Oil-and-Vinegar map keeps UOV's small signatures while shrinking its notoriously large public key.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-mayo-seal/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-mayo-seal/blob/HEAD/README.md

---

## Hybrid PQC

- **slug**: `crypto-lab-hybrid-pqc`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hybrid-pqc
- **live**: https://systemslibrarian.github.io/crypto-lab-hybrid-pqc/
- **commit_sha**: `65d2b3449d2d2efb574a8d93cd2df439f6f78c77` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #9b7cf0
- **MISSING FIELDS**: claims, mutations, verification, limitations

**Name (H1)**: Hybrid PQC  — _read from src/ui/content.ts_

**Subtitle**: X25519 + ML-KEM-768 · Ed25519 + ML-DSA-65 · KEM combiner  — _read from src/ui/content.ts_

**Description**: Combine classical and post-quantum algorithms, disclose either component secret, then inspect the key-recovery and forgery attempts — with real X25519, ML-KEM-768, Ed25519, and ML-DSA-65 running in your browser.  — _read from src/ui/content.ts_

**Why it matters**: Quantum computers already exist. Fault tolerance controls errors. The Q-Day switch assumes the machine also has the scale and speed to break the classical component at real key sizes. A carefully constructed hybrid can hedge against failure of either component; protocol design and implementation still matter.  — _read from src/ui/content.ts_

**Card copy**: Compare classical, post-quantum and hybrid key exchange and signatures. Break one half to test whether session keys or new forged messages fall; same-message strong unforgeability is a separate limitation. Real X25519, ML-KEM-768, Ed25519 and ML-DSA-65. No backend.

**Chips**: X25519 · ML-KEM-768 · Ed25519 · ML-DSA-65

**Implements**: Diffie-Hellman `src/crypto/kem.ts:76`, Ed25519 `src/crypto/sign.ts:13`, HKDF `src/crypto/kem.ts:79`, ML-DSA `src/crypto/attack.ts:118`, ML-KEM `src/crypto/attack.ts:64`, SHA-256 `src/crypto/kem.ts:19`, X25519 `src/crypto/kem.ts:57`

**Attacks shown**: Key recovery `src/crypto/attack.ts:31`, Side-channel (unspecified) `src/data.ts:181`, Timing side-channel `src/data.ts:181`

**Comment-only (named in code comments, not executed)**: DHKEM `src/crypto/kem.ts:5`, HPKE `src/crypto/kem.ts:78`

**References**: DHKEM, Dilithium, ECDH, Kyber, LWE, P-256, PQXDH, SHA-512, SLH-DSA, SPHINCS+, Shor's algorithm, TLS 1.3, X3DH

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-031-30589-4_15` — first seen README.md:60 (2×)
- `10.1007/978-3-319-59879-6_22` — first seen README.md:58 (2×)
- `10.1007/978-3-319-76578-5_7` — first seen README.md:57 (2×)
- `10.1137/s0097539795293172` — first seen README.md:59 (2×)
- `10.17487/RFC5869` — first seen README.md:56 (2×)
- `10.17487/RFC7748` — first seen README.md:52 (2×)
- `10.17487/RFC8032` — first seen README.md:55 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:53 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:54 (2×)
- `Crypto 2017` — first seen README.md:58 (2×)
- `doi.org/10.1007/978-3-031-30589-4_15` — first seen README.md:60 (2×)
- `doi.org/10.1007/978-3-319-59879-6_22` — first seen README.md:58 (2×)
- `doi.org/10.1007/978-3-319-76578-5_7` — first seen README.md:57 (2×)
- `doi.org/10.1137/s0097539795293172` — first seen README.md:59 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:56 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:52 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:55 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:53 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:54 (2×)
- `draft-ietf-lamps-pq-composite-sigs-16` — first seen README.md:7 (1×)
- `EUROCRYPT 2023` — first seen README.md:60 (2×)
- `FIPS 203` — first seen README.md:5 (6×)
- `FIPS 204` — first seen README.md:5 (3×)
- `FIPS 205` — first seen src/data.ts:113 (1×)
- `NIST SP 800-227` — first seen src/data.ts:121 (1×)
- `RFC 10024` — first seen src/data.ts:51 (3×)
- `RFC 10073` — first seen README.md:7 (3×)
- `RFC 8032` — first seen src/crypto/sign.ts:4 (1×)
- `RFC 9180` — first seen src/crypto/kem.ts:5 (1×)
- `RFC 9846` — first seen src/data.ts:164 (1×)
- `RFC 9954` — first seen src/data.ts:137 (1×)
- `rfc10024` — first seen src/data.ts:131 (1×)
- `rfc10073` — first seen README.md:7 (2×)
- `rfc9954` — first seen src/data.ts:139 (1×)

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 10741 bytes):

```markdown
## 1. What It Is

An interactive lab for **hybrid post-quantum cryptography** — the practice of combining classical and post-quantum algorithms with the aim of preserving a specified security property when *at least one* component remains secure. That resilience depends on the combiner, protocol, and attacker model. It compares three approaches side by side, for both key exchange and signatures, using real primitives in the browser: **X25519** and **Ed25519** (classical), **ML-KEM-768** (FIPS 203) and **ML-DSA-65** (FIPS 204) (post-quantum), and hybrids that pair them — X25519 + ML-KEM-768 behind an **HKDF-SHA256 KEM combiner**, and an Ed25519 + ML-DSA-65 composite signature verified with AND. The security model is asymmetric-/post-quantum-asymmetric: the displayed hybrid session-key recovery and **new-message forgery** attempts succeed when both component secrets are disclosed. This does not promise strong unforgeability for already-signed messages. The primitives run in the browser; an algorithm compromise is modeled by disclosing its component secret, not by executing a cryptanalytic break. A break hands the attacker that family's genuine component secret and nothing else; everything they do with it is real code. A failed attempt is an observation about this attack, not a proof that every attack fails. The badges are what the attack returned: "key recovered" means the bytes the attacker derived through the real combiner equalled the session key, and "forgery accepted" means the honest verifier accepted a signature the attacker really built over a message the honest key never signed.

**Security scope:** The break scenarios illustrate a **new-message forgery** goal with modeled component disclosure. An EUF-CMA security claim requires analysis beyond these individual scenarios. Strong unforgeability (SUF-CMA) also forbids a different valid signature for a message already signed. These independently verified component signatures do not preserve that stronger guarantee when a component is compromised: an attacker can reuse the intact signature and replace the compromised component on the same message. This does not authorize a different message. See [RFC 10073 §9.2.2](https://www.rfc-editor.org/rfc/rfc10073.html#section-9.2.2) (Composite ML-DSA for X.509; November 2026, Proposed Standard, reviewed 15 November 2026 — formerly draft-ietf-lamps-pq-composite-sigs-16) and the [CFRG chairs' discussion of 14 October 2026](https://mailarchive.ietf.org/arch/msg/cfrg/HaPTmTOFZSBSjw1vbhXCeya0tH8/). That discussion is not an adoption call or a final standard. Applications requiring SUF-CMA should not use Composite ML-DSA. This lab’s hybrid signature is a plain Ed25519 ‖ ML-DSA-65 concatenation verified with AND, a teaching construction; it does not implement the RFC 10073 encoding and does not claim RFC conformance.

The key-share chart counts public component bytes. X25519 adds 32 bytes on each side; ML-KEM-768 contributes a 1,184-byte public key and a 1,088-byte ciphertext. That makes 1,216 bytes from the first party and 1,120 from the second, or 2,336 bytes total. TLS framing, certificates and transport overhead are outside that sum. The lab passes the X25519 secret followed by the ML-KEM secret to HKDF and includes both component ciphertexts in its context.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hybrid-pqc/blob/HEAD/README.md

---

## KEM Trap

- **slug**: `crypto-lab-kem-trap`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kem-trap
- **live**: https://systemslibrarian.github.io/crypto-lab-kem-trap/
- **commit_sha**: `9a93a57c3302d08e4ecb99483acfa7b3574ecd3b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #7c3aed
- **MISSING FIELDS**: verification

**Name (H1)**: KEM Trap  — _read from src/main.ts_

**Subtitle**: Decapsulation failure semantics · FIPS 203 · NIST SP 800-227  — _read from src/main.ts_

**Description**: Runs real ML-KEM-768 decapsulation on ciphertexts you tamper with, then shows a correctly-implemented KEM destroyed by the code that calls it.  — _read from src/main.ts_

**Why it matters**: Post-quantum KEMs are shipping into TLS, SSH, and messaging now. Decaps returns 32 bytes for any ciphertext of the right length, by design, so a single mishandled return value turns a primitive with no known attack into a silently broken system.  — _read from src/main.ts_

**Card copy**: Real ML-KEM-768 decapsulation never fails loudly. Flip one ciphertext bit and watch a program that ignores the return code or skips key confirmation turn implicit rejection into an oracle.

**Chips**: ML-KEM-768 · FIPS 203 · FO Transform · Implicit Rejection

**Implements**: HKDF `src/kem/callers.ts:33`, HMAC `src/kem/callers.ts:38`, ML-KEM `src/kem/acvp-vectors.ts:27`, NTT `src/kem/fo-transform.ts:82`, SHA-256 `src/kem/callers.ts:22`, SHA-3 `src/kem/kpke-encrypt.ts:46`, SHAKE `src/kem/fo-transform.ts:99`

**Attacks shown**: Chosen-ciphertext attack `src/ui/lab.ts:606`, Side-channel (unspecified) `README.md:94`

**References**: HPKE, Kyber, LWE, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-030-56880-1_13` — first seen README.md:173 (2×)
- `10.1109/EuroSP.2018.00032` — first seen README.md:169 (2×)
- `10.1145/3658644.3670283` — first seen README.md:175 (2×)
- `10.46586/tches.v2020.i3.307-335` — first seen README.md:172 (2×)
- `10.46586/tches.v2021.i3.334-359` — first seen README.md:174 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:176 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:170 (2×)
- `10.6028/NIST.SP.800-227` — first seen README.md:171 (2×)
- `doi.org/10.1007/978-3-030-56880-1_13` — first seen README.md:173 (2×)
- `doi.org/10.1109/EuroSP.2018.00032` — first seen README.md:169 (2×)
- `doi.org/10.1145/3658644.3670283` — first seen README.md:175 (2×)
- `doi.org/10.46586/tches.v2020.i3.307-335` — first seen README.md:172 (2×)
- `doi.org/10.46586/tches.v2021.i3.334-359` — first seen README.md:174 (2×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:176 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:20 (5×)
- `doi.org/10.6028/NIST.SP.800-227` — first seen README.md:21 (5×)
- `ePrint 2024/1049` — first seen src/ui/security-matrix.ts:69 (1×)
- `ePrint 2026/1682` — first seen README.md:104 (3×)
- `ePrint 2026/2239` — first seen README.md:111 (2×)
- `ePrint 2026/3152` — first seen README.md:103 (2×)
- `eprint.iacr.org/2024/1049` — first seen README.md:23 (2×)
- `eprint.iacr.org/2026/1682` — first seen README.md:22 (4×)
- `eprint.iacr.org/2026/2239` — first seen README.md:111 (2×)
- `eprint.iacr.org/2026/3152` — first seen README.md:103 (2×)
- `FIPS 203` — first seen README.md:20 (45×)
- `FIPS203` — first seen src/kem/acvp-vectors.ts:3 (3×)
- `NIST SP 800-227` — first seen src/main.ts:14 (2×)
- `SP 800-227` — first seen README.md:21 (6×)

**README — What Can Go Wrong**:

```text
- **Dropped return code:** `rc` is checked into a variable but never branched on; a malformed ciphertext leaves the output buffer untouched and the session proceeds on whatever was resident.
- **No confirmation step:** the caller equates "Decaps returned 32 bytes" with "we share the intended key." A bit-flipped ciphertext yields the implicit-rejection secret `K̄`; without an authenticated confirmation MAC, the caller cannot notice the peer holds a different value.
- **A distinguishable failure response:** a caller that reveals *why* decapsulation failed (error string, length, or timing) becomes a plaintext-checking / decapsulation oracle. **Precise consequence:** such an oracle enables published chosen-ciphertext attacks that recover the ML-KEM **decapsulation (private) key** — a *confidentiality* key. A KEM authenticates nobody, so there is no separate "authentication key" at risk here.
- **Physical side-channel plaintext-checking oracle (research update, December 8, 2026; preprint · demonstrated under a physical leakage and profiling model):** [Tran, Hermelink, Mårtensson, Petri, Zhang, Guo and Johansson, ePrint 2026/3152](https://eprint.iacr.org/2026/3152) (preprint, received December 1, 2026) obtain the oracle from measured device leakage during decapsulation, after profiling a device of the same type, rather than from a caller's error message. On STM32F415 boards running unmasked (pqm4) and masked (mkm4) ML-KEM in seven physical setups, they reduce the queries needed for key recovery (up to about 2.2× on devices); cross-device, the unmasked implementation was fully recovered after recalibration, while masked results were mixed and some full-key figures are extrapolated. This is not a remote attack and not a break of ML-KEM: it requires physical measurement and profiling. It is distinct from Panel 4's simulated caller feedback, and this lab measures no physical leakage and does not reproduce the result.
- **Incomplete FO comparison:** an eight-byte illustration in Panel 1 changes an ignored tail byte; the full comparator rejects it while the deliberately truncated comparator accepts it. [Das, ePrint 2026/1682](https://eprint.iacr.org/2026/1682) (preprint, 15 August 2026) reports partial recovery of the 2048 secret coefficients of ML-KEM-1024 from affected wolfSSL binaries — 98.0% at 400 ciphertexts on native x86-64 AVX2 and 98.5% at 600 on ARM64 NEON under QEMU (Table 1 and §5, pp. 5–6). Full recovery is reported only for a compressed kyber-py reference model with idealized ±q/64 measurement noise: 2047 of 2048 coefficients by 700 ciphertexts and all 2048 at about 1300; the paper marks those model counts optimistic (§5, p. 6). The attack assumes a reused key and a constructed plaintext-checking oracle, and the reported 10^5–10^6 decapsulation queries must target that same key; ciphertext counts are not query counts (§6.2, p. 7). The exported keypair is used to score recovery, not as attack input. The paper argues that long-lived HPKE static-recipient and KEMTLS keys are reachable, but explicitly labels that protocol reach argued rather than demonstrated (pp. 3, 7). This page does not show that any deployed protocol exposes the same oracle. This model does not reproduce that attack or imply a flaw in this lab's real ML-KEM-768 implementation.
- **Provenance confusion:** treating shared-secret bytes as proof of *who* you're talking to. The bytes carry no identity; binding the secret to the transcript (a confirmation MAC or a key-committing step) is what ties it to a party.
```

**Claims tested** (e2e/claims.spec.ts, 8 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toHaveCount` expected `1` _(literal)_
- `Side-channel PC-oracle note (ePrint 2026/3152)` — e2e/claims.spec.ts:47
- `(a) source ID and official link` — e2e/claims.spec.ts:48
    - :50 `expect` expected _no expected value_ _(none)_
    - :51 `expect` expected _no expected value_ _(none)_
    - :52 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/3152'` _(expression)_
- `(b) date and classification` — e2e/claims.spec.ts:55
    - :57 `expect` expected _no expected value_ _(none)_
    - :58 `expect` expected _no expected value_ _(none)_
    - :59 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats: physical, profiled, not remote, not a break, distinct from the simulated caller` — e2e/claims.spec.ts:62
    - :65 `expect` expected _no expected value_ _(none)_
    - :68 `toHaveCount` expected `1` _(literal)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:71
    - :72 `toEqual` expected `[]` _(expression)_
- `(e) lab outputs are unchanged apart from the note` — e2e/claims.spec.ts:75
    - :84 `toBeVisible` expected _no expected value_ _(none)_
    - :85 `expect` expected _no expected value_ _(none)_
    - :86 `toHaveCount` expected `references.length` _(expression)_
    - :89 `toHaveAttribute` expected `'href', 'https://doi.org/${reference.doi}'` _(expression)_
    - :90 `toHaveText` expected `'doi:${reference.doi}'` _(expression)_
    - :91 `toBe` expected _no expected value_ _(none)_
    - :100 `toBeVisible` expected _no expected value_ _(none)_
    - :101 `expect` expected _no expected value_ _(none)_
    - :102 `toHaveText` expected `'Related demos'` _(literal)_
    - :103 `toHaveText` expected `relatedLabs.map(lab => lab.title)` _(expression)_
    - :105 `toHaveAttribute` expected `'href', 'https://systemslibrarian.github.io/crypto-lab-${lab.id}/'` _(expression)_
    - :109 `toHaveCount` expected `2` _(literal)_
    - :110 `toHaveText` expected `'🎯 Challenge — write your own attack in Python and measure it →'` _(literal)_
    - :113 `toHaveCount` expected `1` _(literal)_
    - :115 `toHaveCount` expected `targets.length` _(expression)_
    - :118 `toHaveAttribute` expected `'href', '#${id}'` _(expression)_
    - :119 `toHaveText` expected `String(i + 1).padStart(2, '0')` _(expression)_
    - :120 `toHaveCount` expected `1` _(literal)_
    - :122 `toHaveAttribute` expected `'href', '#challenge'` _(expression)_
    - :131 `expect` expected _no expected value_ _(none)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :136 `expect` expected _no expected value_ _(none)_
    - :140 `toBe` expected `baseline.sha256` _(expression)_
- `(f) README carries the same citation` — e2e/claims.spec.ts:143
    - :146 `expect` expected _no expected value_ _(none)_
    - :147 `expect` expected _no expected value_ _(none)_
    - :148 `expect` expected _no expected value_ _(none)_
    - :149 `expect` expected _no expected value_ _(none)_
    - :150 `toEqual` expected `[]` _(expression)_
    - :151 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_
    - :153 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (21239 bytes)
- `scripts/challenge-mutations.mjs` (14726 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27267 bytes):

```markdown
**KEM Trap** — a browser demo of ML-KEM-768 decapsulation failure semantics: how caller behavior affects a KEM even when its output matches a published test vector.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-kem-trap/

The official NIST ACVP example used here is ML-KEM-768 encapsulation test case 26. The project also checks three deterministic examples against its library reference. Matching these bytes establishes the recorded test outcomes. Product validation requires a separate validation record.
```

Full README: https://github.com/systemslibrarian/crypto-lab-kem-trap/blob/HEAD/README.md

---

## Isogeny Atlas

- **slug**: `crypto-lab-isogeny-atlas`
- **repo**: https://github.com/systemslibrarian/crypto-lab-isogeny-atlas
- **live**: https://systemslibrarian.github.io/crypto-lab-isogeny-atlas/
- **commit_sha**: `3be39c7cb38ba28aa68b4a95ababe44c733bab86` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #c65cff
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: Isogeny Atlas  — _read from index.html_

**Subtitle**: Supersingular Isogeny Graph · eprint 2026/1431  — _read from index.html_

**Description**: Renders a real supersingular isogeny graph over GF(431²) — computed live in your browser from the modular polynomials — and walks the seven foremost open problems of isogeny-based cryptography as paths, cycles, and endomorphisms on that graph.  — _read from index.html_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant one may be too small or slow for Q-Day, when it could forge signatures for deployed keys such as RSA. SQIsign aims to resist such forgeries. Its underlying mathematical security assumptions involve hard isogeny problems, illustrated by this graph. Secure implementations must also protect secret computations against leakage.  — _read from index.html_

**Card copy**: A real supersingular isogeny graph over GF(431²), computed live from the modular polynomials, with the seven open problems of isogeny cryptography drawn as paths, cycles and endomorphisms.

**Chips**: Isogeny Graphs · Modular Polynomials · Endomorphism Rings · Toy CGL-inspired Walk

**Implements**: Isogeny walk `src/math/walk.ts:203`

**Attacks shown**: Brute force `src/main.ts:604`

**Comment-only (named in code comments, not executed)**: CSIDH `src/math/graph.ts:29`, EC point arithmetic `src/math/curve.ts:92`, Pairing `src/math/graph.ts:31`

**References**: CGL hash, CSIDH, SIKE

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-03332-3_15` — first seen README.md:166 (2×)
- `10.1007/978-3-031-30589-4_15` — first seen README.md:164 (2×)
- `10.1007/s00145-007-9002-x` — first seen README.md:161 (2×)
- `10.1007/s10623-014-0010-1` — first seen README.md:162 (2×)
- `10.1093/comjnl/bxae038` — first seen README.md:165 (2×)
- `10.1109/focs52979.2021.00109` — first seen README.md:163 (2×)
- `10.1137/s0097539703436345` — first seen README.md:167 (2×)
- `arXiv:1711.04062` — first seen README.md:103 (1×)
- `arXiv:1804.04063` — first seen README.md:109 (1×)
- `ASIACRYPT 2018` — first seen README.md:166 (2×)
- `doi.org/10.1007/978-3-030-03332-3_15` — first seen README.md:166 (2×)
- `doi.org/10.1007/978-3-031-30589-4_15` — first seen README.md:164 (2×)
- `doi.org/10.1007/s00145-007-9002-x` — first seen README.md:161 (2×)
- `doi.org/10.1007/s10623-014-0010-1` — first seen README.md:162 (2×)
- `doi.org/10.1093/comjnl/bxae038` — first seen README.md:165 (2×)
- `doi.org/10.1109/focs52979.2021.00109` — first seen README.md:163 (2×)
- `doi.org/10.1137/s0097539703436345` — first seen README.md:167 (2×)
- `ePrint 2017/962` — first seen README.md:109 (1×)
- `ePrint 2018/383` — first seen README.md:108 (1×)
- `ePrint 2022/518` — first seen README.md:107 (1×)
- `ePrint 2023/1399` — first seen README.md:105 (1×)
- `ePrint 2026/1431` — first seen README.md:25 (7×)
- `ePrint 2026/1821` — first seen README.md:11 (5×)
- `ePrint 2026/2508` — first seen README.md:119 (1×)
- `ePrint 2026/2542` — first seen README.md:117 (1×)
- `ePrint 2026/2677` — first seen src/ui/problems.ts:39 (2×)
- `eprint.iacr.org/2006/021` — first seen src/ui/problems.ts:43 (1×)
- `eprint.iacr.org/2017/962` — first seen src/ui/problems.ts:163 (1×)
- `eprint.iacr.org/2018/383` — first seen src/ui/problems.ts:141 (1×)
- `eprint.iacr.org/2022/1038` — first seen src/ui/problems.ts:107 (1×)
- `eprint.iacr.org/2022/518` — first seen src/ui/problems.ts:125 (1×)
- `eprint.iacr.org/2022/975` — first seen src/ui/problems.ts:103 (1×)
- `eprint.iacr.org/2023/1399` — first seen src/ui/problems.ts:85 (1×)
- `eprint.iacr.org/2026/1431` — first seen README.md:25 (4×)
- `eprint.iacr.org/2026/1486` — first seen src/ui/problems.ts:39 (2×)
- `eprint.iacr.org/2026/1821` — first seen README.md:13 (3×)
- `eprint.iacr.org/2026/2508` — first seen README.md:119 (2×)
- `eprint.iacr.org/2026/2542` — first seen README.md:117 (2×)
- `eprint.iacr.org/2026/2677` — first seen README.md:7 (3×)
- `EUROCRYPT 2023` — first seen README.md:164 (2×)
- `Eurocrypt 2024` — first seen README.md:105 (2×)
- `NIST IR 8610` — first seen README.md:136 (2×)

**README — What Can Go Wrong**:

```text
- **Deterministic-CSIDH fault research — 20 October 2026.** Deterministic execution can make the same secret-dependent step easier to target repeatedly. Banegas, Dimitrova and Trimoska study fault attacks on deterministic CSIDH variants and OSIDH-LD. They recover full OSIDH-LD keys in software fault simulation and separately demonstrate a targeted instruction skip on ChipWhisperer-Lite hardware. This is not complete hardware key recovery or a public-key-only mathematical break of CSIDH. The result requires targeted fault injection and output observations; it is distinct from the SIDH/SIKE mathematical break. [Banegas, Dimitrova and Trimoska, *From if to Oops: Turning a conditional into a key-recovery oracle*, ePrint 2026/2542](https://eprint.iacr.org/2026/2542), received 19 October and approved 20 October 2026. **Preprint; attack-model-conditional.** This lab does not implement the attacked variants or reproduce the fault experiment.

- **Mathematical hardness does not prevent implementation leakage.** [Kim et al., *Power Analysis on SQIsign via Ideal Reconstruction from Quaternion Leakages* (ePrint 2026/2508)](https://eprint.iacr.org/2026/2508), received 16 October and published 17 October 2026, is a **preprint** reporting key recovery from leaked intermediate values in Round-3 SQIsign signing, including partial leakage. The result is **attack-model-conditional**: it does not establish a public-key-only mathematical break of SQIsign or a break of CSIDH. This lab does not implement SQIsign or reproduce the reported power analysis.
- **Reading toy sizes as security estimates.** Every count on the page (37
  vertices, 33-curve floods, instant collisions) is honest for p = 431 and
  meaningless at p ≈ 2²⁵⁶ except through the stated scaling laws.
- **"Non-backtracking" subtleties.** At the two extra-automorphism vertices
  (j = 0, j ≡ 1728) and at multi-edges, the standard walk conventions are
  subtler than a toy can show; the page uses the usual teaching simplification
  (previous-vertex non-backtracking, parallel edges collapsed, self-loops
  skipped in walks) and renders a "Model note" beside Problems 4, 5, and 7
  saying exactly that. The corresponding semantics are pinned by unit tests.
- **Paraphrase drift.** The seven problem statements are paraphrases; the
  authoritative statements are the experts' write-ups in ePrint 2026/1431,
  linked in-page.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 18223 bytes):

```markdown
## Isogeny research update — 1 November 2026

Ouyang, Wei and Xu report smoothness bounds that remove the heuristic from Wesolowski’s asymptotic p^(1/3+o(1)) endomorphism-ring algorithm. This is a theoretical result in a preprint, not demonstrated production SQIsign key recovery. It does not remove the separate memory, overhead and parallelization assumptions in concrete cost estimates, or make this toy graph search a measurement of those costs.

Source: [Ouyang, Wei and Xu, *Smoothness of Shortest Isogenies to Frobenius Conjugates*](https://eprint.iacr.org/2026/2677), received 29 October, approved 31 October 2026. Find this note in **Exhibit 3 → Problem 1 or 3 → The precise problem & its stakes**.

### Concrete costs — separate assumptions

The 30 October 2026 revision of Maher Mamah’s preprint (ePrint 2026/1821) revises concrete cost estimates for the newer isogeny-path algorithm. In the practical memory ranges studied, its expected advantage is concentrated at NIST Level I; substantial parallelization can change that comparison. These are heuristic estimates conditional on memory and parallelization assumptions, not demonstrated production SQIsign key recovery. The small graph experiments here do not measure those attack costs.

Source: [Maher Mamah, *Complexity Analysis and Security Implications of the New Isogeny-Path Algorithm*](https://eprint.iacr.org/2026/1821), revised 30 October 2026. Preprint, not a standard or a demonstrated break of SQIsign.
```

Full README: https://github.com/systemslibrarian/crypto-lab-isogeny-atlas/blob/HEAD/README.md

---

## Lattice Gentle

- **slug**: `crypto-lab-lattice-gentle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lattice-gentle
- **live**: https://systemslibrarian.github.io/crypto-lab-lattice-gentle/
- **commit_sha**: `1b017cbf4be68b020e44fbc77476216f3fc10d55` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #35b0d6
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Lattice Gentle  — _read from index.html_

**Subtitle**: SVP · LWE · SIS · eprint 2026/1098  — _read from index.html_

**Description**: Drag a 2D lattice's basis, step a real LLL reduction, solve real LWE and SIS instances over Fq  — _read from index.html_

**Why it matters**: ML-KEM can help a TLS handshake establish a shared secret. Symmetric encryption protects the traffic. The designs Signal (PQXDH) and Apple (iMessage PQ3) published use its pre-standard ancestor Kyber; ML-DSA is the lattice signature standardized for uses such as software and certificate signing. Both use noisy equations over polynomial modules. The small geometric examples below build intuition for the lattice problems behind their security assumptions; they are not the encryption or signature algorithms themselves.  — _read from index.html_

**Card copy**: The lattice picture underneath ML-KEM and ML-DSA: drag basis vectors through SVP and CVP, step Gauss and LLL, then run toy Kyber and Dilithium end to end.

**Chips**: SVP & CVP · LLL · LWE & SIS · toy ML-KEM/ML-DSA

**Implements**: Babai rounding `src/lattice/vec2.ts:81`, Dilithium `src/ui/exhibitSchemes.ts:437`, Kyber `src/ui/exhibitSchemes.ts:118`, LWE `src/fq/lwe.ts:51`, SHA-256 `src/dilithium/toyDilithium.ts:81`

**Attacks shown**: Brute force `src/ui/exhibitSchemes.ts:426`, Lattice reduction `src/lattice/lll.ts:115`, Side-channel (unspecified) `README.md:70`

**References**: ECDSA, Fujisaki-Okamoto transform, ML-DSA, ML-KEM, PQXDH, RSA, SHA-3, SHAKE, Shamir secret sharing, X25519

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/11761679_17` — first seen README.md:149 (2×)
- `10.1007/978-3-030-17259-6_19` — first seen README.md:147 (2×)
- `10.1007/BF01457454` — first seen README.md:143 (2×)
- `10.1145/1568318.1568324` — first seen README.md:144 (2×)
- `10.1515/jmc-2015-0016` — first seen README.md:145 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:150 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:146 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:148 (2×)
- `doi.org/10.1007/11761679_17` — first seen README.md:149 (2×)
- `doi.org/10.1007/978-3-030-17259-6_19` — first seen README.md:147 (2×)
- `doi.org/10.1007/BF01457454` — first seen README.md:143 (2×)
- `doi.org/10.1145/1568318.1568324` — first seen README.md:144 (2×)
- `doi.org/10.1515/jmc-2015-0016` — first seen README.md:145 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:150 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:88 (6×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:148 (5×)
- `eprint 2026/1098` — first seen README.md:3 (5×)
- `eprint.iacr.org/2026/1098` — first seen README.md:3 (5×)
- `FIPS 202` — first seen README.md:150 (2×)
- `FIPS 203` — first seen README.md:9 (21×)
- `FIPS 204` — first seen README.md:27 (8×)

**README — What Can Go Wrong**:

```text
- **Kyber decryption failure**: the error polynomial eᵀr + e₂ − sᵀe₁ must stay under q/4 in every coefficient; the demo's noise slider lets you cross the ceiling and watch bits flip. Real ML-KEM chooses parameters so this probability is cryptographically negligible.
- **Decapsulation input checks.** FIPS 203 §7.3 requires external checks, including ciphertext length. For a ciphertext that passes those checks but fails the internal re-encryption comparison, Algorithm 18 selects a fallback derived from the secret and received ciphertext. The toy illustrates that internal selection. [FIPS 203](https://doi.org/10.6028/NIST.FIPS.203)
- **Dilithium leakage without aborts**: publishing z = y + c·s₁ when ‖z‖∞ is too large leaks s₁'s distribution; the rejection-sampling loop (visible in Exhibit 5) is the fix, not an optimization.
- **Trusting a basis**: Exhibit 1 shows the same lattice looking trivial or hopeless depending on the basis — "given a basis" is doing enormous work in every lattice hardness statement.
- **Toy-size intuition**: everything here is brute-forceable; hardness only emerges in dimensions in the hundreds.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (16748 bytes)
- `scripts/challenge-mutations.mjs` (11341 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20680 bytes):

```markdown
**SVP · LWE · SIS · A gentle walk to ML-KEM and ML-DSA** — a browser demo of the lattice foundations of post-quantum cryptography, built on Alfred Menezes' notes *"A gentle introduction to lattice-based cryptography"* ([eprint 2026/1098](https://eprint.iacr.org/2026/1098)) and the companion [cryptography101.ca](https://cryptography101.ca/kyber-dilithium/) Kyber/Dilithium course.
```

Full README: https://github.com/systemslibrarian/crypto-lab-lattice-gentle/blob/HEAD/README.md

---

## Simon's Period

- **slug**: `crypto-lab-simon-period`
- **repo**: https://github.com/systemslibrarian/crypto-lab-simon-period
- **live**: https://systemslibrarian.github.io/crypto-lab-simon-period/
- **commit_sha**: `00ee59ee4542937b65c39b45ef1605df09b6c605` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #a855f7
- **MISSING FIELDS**: verification

**Name (H1)**: Simon's Period  — _read from index.html_

**Subtitle**: Simon's algorithm · hidden period · quantum symmetric attacks  — _read from index.html_

**Description**: Press measure and watch half of every possible answer cancel itself out — then watch the surviving equations pin down a block cipher's key in a handful of queries instead of millions.  — _read from index.html_

**Why it matters**: The standard answer to quantum computing in symmetric crypto is "double the key length and you're fine" — that answer comes from Grover, and it is only half the story. Simon's algorithm gives an exponential  — _read from index.html_

**Card copy**: Simon's quantum algorithm, simulated exactly, finds a hidden XOR period in O(n) queries, then uses it to predict an Even-Mansour ciphertext and forge a CBC-MAC tag.

**Chips**: Simon's Algorithm · Period Finding · Even-Mansour · CBC-MAC Forgery

**Implements**: SHA-256 `src/crypto/prp.ts:36`, Simon `src/quantum/simon.ts:66`

**Attacks shown**: Birthday bound `src/classical/race.ts:166`, Brute force `src/crypto/targets.ts:123`, Key recovery `src/crypto/targets.ts:231`

**Comment-only (named in code comments, not executed)**: AES `src/crypto/prp.ts:7`

**References**: AES, Diffie-Hellman, Grover's algorithm, HMAC, PMAC, RSA, Shor's algorithm, TLS 1.3

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-34578-5_20` — first seen README.md:170 (2×)
- `10.1007/978-3-030-38471-5_20` — first seen README.md:169 (2×)
- `10.1007/978-3-662-53008-5_8` — first seen README.md:167 (2×)
- `10.1109/ISIT.2010.5513654` — first seen README.md:168 (2×)
- `10.1137/S0097539796298637` — first seen README.md:166 (2×)
- `10.17487/RFC2104` — first seen README.md:172 (2×)
- `10.17487/RFC9846` — first seen README.md:173 (2×)
- `10.46586/tches.v2022.i1.1-27` — first seen README.md:171 (2×)
- `ASIACRYPT 2019` — first seen README.md:170 (2×)
- `CRYPTO 2016` — first seen README.md:7 (7×)
- `doi.org/10.1007/978-3-030-34578-5_20` — first seen README.md:170 (2×)
- `doi.org/10.1007/978-3-030-38471-5_20` — first seen README.md:169 (2×)
- `doi.org/10.1007/978-3-662-53008-5_8` — first seen README.md:167 (3×)
- `doi.org/10.1109/ISIT.2010.5513654` — first seen README.md:168 (2×)
- `doi.org/10.1137/S0097539796298637` — first seen README.md:166 (3×)
- `doi.org/10.17487/RFC2104` — first seen README.md:172 (2×)
- `doi.org/10.17487/RFC9846` — first seen README.md:173 (2×)
- `doi.org/10.46586/tches.v2022.i1.1-27` — first seen README.md:171 (2×)
- `RFC 2104` — first seen README.md:172 (2×)
- `RFC 9846` — first seen README.md:99 (3×)

**Stated limitations (page)**:

- _(honesty, index.html)_ What this demo does not prove No quantum hardware is involved. Quantum computers already exist. Fault tolerance keeps errors in check. Q-Day is when a quantum computer can break a deployed public-key system in a practical time. Everything here is a full classical statevector simulation — real Hadamards, a real unitary oracle, 2n+m real amplitudes held in one Float64Array. There is no imaginary part, because every gate in Simon's circuit has real entries and nothing here ever populates one; the arithmetic in the panel above is literally the numbers in that array. The oracle itself is a shortcut a real attacker does not get: the browser evaluates f's complete 2n-entry truth table up front and implements U_f as a table lookup, where a real Q2 attack would need a reversible quantum circuit for the keyed primitive — that circuit's synthesis and gate cost are not modelled or counted here. Accurate does not mean scalable: the cost of this simulation doubles with every qubit, which is precisely why a real quantum computer would be needed at cryptographic sizes. The simulation is amplitude-level, and it is not a shortcut. For a function that satisfies Simon's promise exactly, the algorithm's output distribution is uniform over s⊥ and can be sampled classically in one line — so a "simulation" of the textbook case teaches nothing. This demo does not take that shortcut, because Even-Mansour's function usually collides by accident on top of its period, which skews the distribution, and on

**README — What Can Go Wrong**:

```text
Real failure modes — in the attack, and in the constructions that must resist it.

- **Reading Grover's bound as the whole quantum story.** "Symmetric crypto only loses half its bits" is true of exhaustive key search and false of structured constructions. Even-Mansour's classical 2^(n/2) proof is tight and correct; it simply does not survive superposition access, and no amount of key length repairs it.
- **Trusting the linear algebra without checking.** The system can name a candidate that is not a period — accidental collisions and unlucky draws both cause it. This demo verifies every candidate against `f` over the whole domain before reporting it, and shows a rejected candidate on screen rather than silently retrying. Simon's algorithm is Las Vegas; treating it as deterministic is how you publish a wrong key.
- **Assuming the textbook promise holds.** Even-Mansour's `f` is *not* exactly 2-to-1 — at n = 6 accidental collisions are near-certain, and the demo reports how many. The attack survives because every preimage class is still a union of `s`-cosets, so the cancellation is unaffected; what changes is that the surviving outcomes are no longer uniformly distributed, so you need a few more queries. Getting this wrong in either direction — assuming it breaks the attack, or assuming it does not matter — misstates the result.
- **Mistaking "no period found" for "the algorithm failed".** Rank `n` is a proof that no non-zero period exists. The control target on this page produces it every time, and the demo reports it as a positive result rather than a timeout.
- **Building a mode whose masks are XOR offsets.** That is the shape Simon eats. OCB's offsets, GCM's `Eₖ(0)` multiplier, CBC-MAC's chaining, Even-Mansour's whitening, a self-similar key schedule — each is a place where an attacker can construct a periodic function.
```

**Claims tested** (e2e/claims.spec.ts, 33 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:38
    - :38 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:42
    - :42 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:76
    - :76 `toHaveText` expected `name` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:77
    - :77 `toHaveAttribute` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:99
    - :99 `toHaveAttribute` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toContainText` expected `'/ ${await rankGoal(page, n)} needed'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:116
    - :116 `toContainText` expected `/BROKEN|Period recovered|NO PERIOD/, {` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:122
    - :122 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:123
    - :123 `toBeVisible` expected _no expected value_ _(none)_
- `even-mansour: the recovered key is the held key, and it reproduces the cipher` — e2e/claims.spec.ts:141
    - :147 `toBeHidden` expected _no expected value_ _(none)_
    - :149 `toBeVisible` expected _no expected value_ _(none)_
    - :151 `expect` expected _no expected value_ _(none)_
    - :158 `toHaveClass` expected `/is-broken/` _(regex)_
    - :160 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :165 `expect` expected _no expected value_ _(none)_
    - :166 `expect` expected _no expected value_ _(none)_
    - :173 `expect` expected _no expected value_ _(none)_
    - :174 `toHaveCount` expected `queries` _(expression)_
    - :177 `toBe` expected `'${s.length - 1} / ${s.length - 1} needed'` _(expression)_
    - :181 `expect` expected _no expected value_ _(none)_
    - :182 `toHaveCount` expected `1` _(literal)_
    - :183 `toHaveText` expected `s` _(expression)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :189 `toBe` expected `s` _(expression)_
    - :190 `toBe` expected `k1` _(expression)_
    - :191 `toBe` expected `k2` _(expression)_
    - :195 `toBe` expected `real` _(expression)_
    - :196 `expect` expected _no expected value_ _(none)_
    - :198 `expect` expected _no expected value_ _(none)_
- `cbc-mac: the forged tag is the tag the real MAC returns, for a message never queried` — e2e/claims.spec.ts:201
    - :207 `toHaveClass` expected `/is-broken/` _(regex)_
    - :209 `toMatch` expected `/BROKEN — period s = [01]+/` _(regex)_
    - :210 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :218 `toBe` expected `realTag` _(expression)_
    - :219 `toBe` expected `queried` _(expression)_
    - :220 `expect` expected _no expected value_ _(none)_
    - :221 `expect` expected _no expected value_ _(none)_
- `textbook target: the period is recovered, and the verdict is not dressed as a break` — e2e/claims.spec.ts:224
    - :233 `expect` expected _no expected value_ _(none)_
    - :234 `toHaveClass` expected `/is-broken/` _(regex)_
    - :237 `expect` expected _no expected value_ _(none)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :242 `expect` expected _no expected value_ _(none)_
    - :243 `toHaveClass` expected `/neutral/` _(regex)_
    - :246 `toBe` expected `s` _(expression)_
    - :247 `toBe` expected `s` _(expression)_
    - :248 `expect` expected _no expected value_ _(none)_
- `no-period control: the absence is proved exhaustively, not assumed from a timeout` — e2e/claims.spec.ts:251
    - :259 `toHaveClass` expected `/is-safe/` _(regex)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :267 `toBe` expected `'${n} / ${n} needed'` _(expression)_
    - :268 `expect` expected _no expected value_ _(none)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :270 `toBe` expected `'Rank ${n} of ${n} needed'` _(expression)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :275 `toBe` expected _no expected value_ _(none)_
    - :278 `toBe` expected `0` _(literal)_
    - :279 `expect` expected _no expected value_ _(none)_
    - :281 `toHaveClass` expected `/neutral/` _(regex)_
- `the control target is described as injective, not as a period the panels cannot see` — e2e/claims.spec.ts:305
    - :319 `toBeEnabled` expected _no expected value_ _(none)_
    - :322 `toContainText` expected `'1 input shares that value'` _(literal)_
    - :329 `toBe` expected `1` _(literal)_
    - :330 `toBe` expected `1` _(literal)_
    - :331 `toBe` expected `0` _(literal)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :343 `toHaveLength` expected `1` _(literal)_
    - :353 `expect` expected _no expected value_ _(none)_
    - :355 `expect` expected _no expected value_ _(none)_
    - :356 `expect` expected _no expected value_ _(none)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :362 `toBe` expected `rounds` _(expression)_
- `a periodic target still gets the interference prose written for it` — e2e/claims.spec.ts:372
    - :382 `toBeEnabled` expected _no expected value_ _(none)_
    - :385 `toContainText` expected `'share that value'` _(literal)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :395 `expect` expected _no expected value_ _(none)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :405 `expect` expected _no expected value_ _(none)_
- `interference: the grid cancels exactly the outcomes with y·s = 1, and the arithmetic adds up` — e2e/claims.spec.ts:412
    - :422 `toHaveLength` expected `1 << n` _(expression)_
    - :432 `toBe` expected `true` _(expression)_
    - :433 `toBe` expected `'0'` _(literal)_
    - :436 `toBe` expected `0` _(literal)_
    - :437 `expect` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :442 `toBe` expected `true` _(expression)_
    - :463 `expect` expected _no expected value_ _(none)_
    - :465 `toBe` expected _no expected value_ _(none)_
    - :469 `expect` expected _no expected value_ _(none)_
    - :474 `toBe` expected _no expected value_ _(none)_
    - :483 `toBe` expected `0` _(literal)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :486 `toBeVisible` expected _no expected value_ _(none)_
    - :487 `toHaveCount` expected `0` _(literal)_
    - :493 `toBe` expected `0` _(literal)_
    - :494 `toBe` expected `live.paths.length` _(expression)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :496 `expect` expected _no expected value_ _(none)_
    - :497 `toBeVisible` expected _no expected value_ _(none)_
    - :498 `toHaveCount` expected `0` _(literal)_
- `a before-grid click is explained as an input, never relabelled as an outcome` — e2e/claims.spec.ts:510
    - :514 `toHaveCount` expected `1` _(literal)_
    - :519 `expect` expected _no expected value_ _(none)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :521 `expect` expected _no expected value_ _(none)_
    - :522 `toHaveCount` expected `0` _(literal)_
    - :527 `expect` expected _no expected value_ _(none)_
    - :528 `expect` expected _no expected value_ _(none)_
    - :529 `expect` expected _no expected value_ _(none)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :535 `expect` expected _no expected value_ _(none)_
- `the linear system: every measured equation satisfies y·s = 0, and the rank only grows` — e2e/claims.spec.ts:538
    - :546 `expect` expected _no expected value_ _(none)_
    - :547 `toBe` expected `'0 / ${n - 1} needed'` _(expression)_
    - :548 `toHaveCount` expected `0` _(literal)_
    - :549 `expect` expected _no expected value_ _(none)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :561 `toHaveCount` expected `round` _(expression)_
    - :564 `expect` expected _no expected value_ _(none)_
    - :565 `expect` expected _no expected value_ _(none)_
    - :568 `toHaveLength` expected `round` _(expression)_
    - :573 `toBe` expected `previous + 1` _(expression)_
    - :574 `toBe` expected `previous` _(expression)_
    - :585 `toBe` expected `0` _(literal)_
    - :590 `expect` expected _no expected value_ _(none)_
    - :591 `toBe` expected `n - 1` _(expression)_
- `reset and width: a new setting starts from nothing rather than keeping a stale verdict` — e2e/claims.spec.ts:594
    - :600 `toHaveClass` expected `/is-broken/` _(regex)_
    - :601 `toHaveCount` expected `16` _(literal)_
    - :605 `expect` expected _no expected value_ _(none)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :607 `toBe` expected `'0 / 3 needed'` _(literal)_
    - :608 `toHaveCount` expected `0` _(literal)_
    - :610 `toBeHidden` expected _no expected value_ _(none)_
    - :614 `toHaveClass` expected `/is-broken/` _(regex)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :617 `toBe` expected `'0 / 5 needed'` _(literal)_
    - :618 `toHaveCount` expected `0` _(literal)_
    - :621 `toHaveCount` expected `64` _(literal)_
    - :623 `toHaveLength` expected `6` _(literal)_
- `the race is measured, and every headline ratio is the two numbers beside it` — e2e/claims.spec.ts:630
    - :634 `toHaveCount` expected `3, { timeout: 120_000 }` _(expression)_
    - :641 `expect` expected _no expected value_ _(none)_
    - :652 `toBeCloseTo` expected `classical / quantum, 1` _(expression)_
    - :656 `toBeCloseTo` expected `Math.sqrt(1 << n), 1` _(expression)_
    - :657 `toBeCloseTo` expected _no expected value_ _(none)_
    - :661 `expect` expected _no expected value_ _(none)_
    - :662 `expect` expected _no expected value_ _(none)_
    - :663 `expect` expected _no expected value_ _(none)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :674 `toBe` expected _no expected value_ _(none)_
    - :677 `toBeEnabled` expected _no expected value_ _(none)_
    - :679 `toHaveCount` expected `3, { timeout: 120_000 }` _(expression)_
    - :680 `toContainText` expected `'Done —', { timeout: 120_000 }` _(expression)_
    - :701 `expect` expected _no expected value_ _(none)_
    - :702 `expect` expected _no expected value_ _(none)_
    - :714 `toBe` expected `true` _(expression)_
    - :722 `expect` expected _no expected value_ _(none)_
    - :723 `expect` expected _no expected value_ _(none)_
- `against the control the classical attacker exhausts the domain, which is the mean it prints` — e2e/claims.spec.ts:747
    - :757 `toHaveCount` expected `3, { timeout: 120_000 }` _(expression)_
    - :758 `toContainText` expected `'Done —', { timeout: 120_000 }` _(expression)_
    - :759 `expect` expected _no expected value_ _(none)_
    - :762 `toBe` expected `1 << r.n` _(expression)_
    - :764 `expect` expected _no expected value_ _(none)_
    - :765 `expect` expected _no expected value_ _(none)_
- `no race row calls itself a birthday search unless a collision actually decided one` — e2e/claims.spec.ts:787
    - :792 `toHaveCount` expected `3, { timeout: 120_000 }` _(expression)_
    - :793 `toContainText` expected `'Done —', { timeout: 120_000 }` _(expression)_
    - :796 `toHaveLength` expected `3` _(literal)_
    - :802 `expect` expected _no expected value_ _(none)_
    - :805 `expect` expected _no expected value_ _(none)_
    - :808 `expect` expected _no expected value_ _(none)_
    - :809 `expect` expected _no expected value_ _(none)_
    - :810 `expect` expected _no expected value_ _(none)_
    - :811 `expect` expected _no expected value_ _(none)_
    - :812 `expect` expected _no expected value_ _(none)_
    - :815 `toBe` expected `1 << n` _(expression)_
    - :822 `toHaveCount` expected `3, { timeout: 120_000 }` _(expression)_
    - :823 `toContainText` expected `'against Even-Mansour', { timeout: 120_000 }` _(expression)_
    - :825 `toHaveLength` expected `3` _(literal)_
    - :829 `expect` expected _no expected value_ _(none)_
    - :830 `expect` expected _no expected value_ _(none)_
    - :831 `expect` expected _no expected value_ _(none)_
    - :832 `expect` expected _no expected value_ _(none)_
    - :836 `expect` expected _no expected value_ _(none)_
    - :837 `expect` expected _no expected value_ _(none)_
    - :839 `expect` expected _no expected value_ _(none)_
- `a target switch mid-race cannot retarget or relabel a run already under way` — e2e/claims.spec.ts:857
    - :864 `toHaveText` expected `'No period (control)'` _(literal)_
    - :865 `toHaveCount` expected `3, { timeout: 120_000 }` _(expression)_
    - :866 `toContainText` expected `'Done —', { timeout: 120_000 }` _(expression)_
    - :868 `expect` expected _no expected value_ _(none)_
    - :872 `expect` expected _no expected value_ _(none)_
- `the promise claim is computed per key, and nothing on the page overrides that row` — e2e/claims.spec.ts:893
    - :899 `toBeVisible` expected _no expected value_ _(none)_
    - :917 `expect` expected _no expected value_ _(none)_
    - :919 `expect` expected _no expected value_ _(none)_
    - :923 `expect` expected _no expected value_ _(none)_
    - :927 `toHaveText` expected `'Not started'` _(literal)_
    - :930 `expect` expected _no expected value_ _(none)_
    - :931 `expect` expected _no expected value_ _(none)_
- `the honesty panel describes the simulator the repo actually ships` — e2e/claims.spec.ts:941
    - :943 `expect` expected _no expected value_ _(none)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :945 `expect` expected _no expected value_ _(none)_
    - :981 `toBe` expected `goal` _(expression)_
    - :984 `expect` expected _no expected value_ _(none)_
    - :989 `toBe` expected `t.queries` _(expression)_
    - :993 `toBe` expected `t.queries` _(expression)_
    - :994 `toBe` expected `t.rank` _(expression)_
    - :995 `toBe` expected `t.wasted` _(expression)_
    - :996 `toBe` expected `t.queries` _(expression)_
    - :1002 `toHaveLength` expected `t.queries` _(expression)_
    - :1003 `toBe` expected `noInfo` _(expression)_
    - :1006 `expect` expected _no expected value_ _(none)_
    - :1010 `toBe` expected `t.rank` _(expression)_
    - :1011 `expect` expected _no expected value_ _(none)_
    - :1016 `expect` expected _no expected value_ _(none)_
    - :1022 `toBe` expected `'${expected} (everything)'` _(expression)_
    - :1023 `toBe` expected `'0 — none possible'` _(literal)_
    - :1024 `toBe` expected `expected` _(expression)_
- `the counters split the queries they report, at every stage of a run` — e2e/claims.spec.ts:1028
    - :1034 `toBe` expected `0` _(literal)_
    - :1035 `toBe` expected `0` _(literal)_
    - :1044 `toHaveCount` expected `round` _(expression)_
    - :1051 `toHaveClass` expected `/is-broken/` _(regex)_
    - :1053 `toBe` expected `n - 1` _(expression)_
    - :1054 `toBe` expected `1` _(literal)_
    - :1055 `expect` expected _no expected value_ _(none)_
- `a candidate f refuses is reported as rejected and named, not quietly retried` — e2e/claims.spec.ts:1060
    - :1072 `toHaveCount` expected `round` _(expression)_
    - :1075 `toBe` expected `true` _(expression)_
    - :1077 `toHaveClass` expected `/is-rejected/` _(regex)_
    - :1079 `expect` expected _no expected value_ _(none)_
    - :1082 `expect` expected _no expected value_ _(none)_
    - :1083 `expect` expected _no expected value_ _(none)_
    - :1088 `toHaveLength` expected `1` _(literal)_
    - :1089 `expect` expected _no expected value_ _(none)_
    - :1091 `toBeHidden` expected _no expected value_ _(none)_
    - :1094 `toBeEnabled` expected _no expected value_ _(none)_
    - :1095 `toBeEnabled` expected _no expected value_ _(none)_
    - :1099 `toHaveClass` expected `/is-safe/` _(regex)_
    - :1100 `toBe` expected _no expected value_ _(none)_
- `the interference grids account for every outcome, and the notes count what is drawn` — e2e/claims.spec.ts:1109
    - :1116 `toHaveCount` expected `1 << n` _(expression)_
    - :1117 `toHaveCount` expected `1 << n` _(expression)_
    - :1124 `toBe` expected _no expected value_ _(none)_
    - :1127 `expect` expected _no expected value_ _(none)_
    - :1128 `toBe` expected `0` _(literal)_
    - :1137 `toBe` expected `cancelled` _(expression)_
    - :1138 `toBe` expected `1 << n` _(expression)_
    - :1139 `expect` expected _no expected value_ _(none)_
    - :1140 `expect` expected _no expected value_ _(none)_
    - :1144 `toHaveCount` expected `1` _(literal)_
    - :1145 `toHaveCount` expected `0` _(literal)_
    - :1146 `expect` expected _no expected value_ _(none)_
- `no verdict outlives the input it was computed from` — e2e/claims.spec.ts:1152
    - :1155 `toHaveClass` expected `/is-broken/, { timeout: 60_000 }` _(expression)_
    - :1156 `toBeVisible` expected _no expected value_ _(none)_
    - :1158 `toContainText` expected `'This run is finished'` _(literal)_
    - :1162 `toBe` expected `'Not started'` _(literal)_
    - :1163 `toHaveClass` expected `/is-broken|is-safe|is-rejected/` _(regex)_
    - :1164 `toBeHidden` expected _no expected value_ _(none)_
    - :1165 `toHaveCount` expected `0` _(literal)_
    - :1166 `toHaveCount` expected `0` _(literal)_
    - :1167 `toHaveCount` expected `0` _(literal)_
    - :1168 `toBe` expected `'Run a measurement to populate this.'` _(literal)_
    - :1169 `toBe` expected `'Pick a cell in either grid.'` _(literal)_
    - :1170 `expect` expected _no expected value_ _(none)_
    - :1171 `toBeEnabled` expected _no expected value_ _(none)_
    - :1172 `toBeEnabled` expected _no expected value_ _(none)_
    - :1174 `toBe` expected `0` _(literal)_
    - :1175 `toBe` expected `0` _(literal)_
    - :1184 `toHaveText` expected `'Not started'` _(literal)_
    - :1185 `toBe` expected `before` _(expression)_
    - :1192 `expect` expected _no expected value_ _(none)_
- `no control is left dead by a completed run` — e2e/claims.spec.ts:1197
    - :1203 `toContainText` expected `'Reset the equations, or take a new secret'` _(literal)_
    - :1204 `toBeDisabled` expected _no expected value_ _(none)_
    - :1205 `toBeDisabled` expected _no expected value_ _(none)_
    - :1209 `toBeEnabled` expected _no expected value_ _(none)_
    - :1212 `toBeEnabled` expected _no expected value_ _(none)_
    - :1216 `toBeEnabled` expected _no expected value_ _(none)_
    - :1217 `toBeEnabled` expected _no expected value_ _(none)_
    - :1219 `toHaveCount` expected `1` _(literal)_
- `no element with the hidden attribute is actually rendered` — e2e/claims.spec.ts:1228
    - :1238 `toEqual` expected `[]` _(expression)_
    - :1241 `toBeHidden` expected _no expected value_ _(none)_
    - :1242 `toBeHidden` expected _no expected value_ _(none)_
    - :1244 `toBeVisible` expected _no expected value_ _(none)_
    - :1245 `toBe` expected `'true'` _(literal)_
    - :1247 `toBeHidden` expected _no expected value_ _(none)_
    - :1248 `toBe` expected `'false'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15495 bytes)
- `scripts/challenge-mutations.mjs` (11512 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27584 bytes):

```markdown
## What It Is

**Simon's algorithm** (Daniel Simon, FOCS 1994 / SICOMP 1997) finds the hidden period of a black-box function using exponentially fewer queries than any classical algorithm can. Given `f` with the promise that `f(x) = f(y)` exactly when `y = x` or `y = x ⊕ s` for a nonzero period `s`, it recovers the `n`-bit secret `s` in **O(n)** quantum queries where the best classical attack needs **Θ(2^(n/2))**. It was the first proven exponential quantum separation for a decision-style problem, and the direct inspiration for Shor's algorithm, presented at the same conference (Simon at FOCS 1994 pp. 116–123, Shor immediately after at pp. 124–134).

It is also, since 2010, a working attack on symmetric cryptography. **Kuwakado and Morii (ISITA 2012)** observed that the Even-Mansour cipher `E(x) = P(x ⊕ k₁) ⊕ k₂` — provably secure to 2^(n/2) classical queries — makes `f(x) = E(x) ⊕ P(x)` periodic with period `k₁`, so the whitening key *is* a hidden period. **Kaplan, Leurent, Leverrier and Naya-Plasencia (CRYPTO 2016)** turned the same observation into forgeries against CBC-MAC, PMAC, GMAC, OCB and GCM. This is the quantum threat to symmetric crypto that Grover does not describe — and one that key length cannot answer: Simon's cost is O(n), so doubling the width roughly doubles the queries instead of squaring them, and no key size restores exponential security.

This demo runs the algorithm as a **full amplitude-level statevector simulation**, accurate to floating-point precision: a real `H⊗ⁿ`, a real unitary XOR oracle, and 2^(n+m) *real* amplitudes in one `Float64Array` — no imaginary part, because no gate in Simon's circuit has one. It could have sampled from the algorithm's known output distribution in one line, and that would have been a lie for most Even-Mansour keys, which collide by accident on top of the period; only an amplitude-level simulation reproduces the skew that causes. Whether a *particular* key does is a fact about that key, so the page computes and prints it per instance rather than asserting it (a complete census over the fixed public permutation finds 2 of the 15 possible k₁ at n = 4 make f exactly 2-to-1). Two of the four targets are real constructions with real consequences: the recovered Even-Mansour key is used to predict a fresh ciphertext, and the recovered CBC-MAC period is used to forge a tag on a message that was never queried, both checked against the real construction.

A **Challenge** at the end of the page lets students write the classical half of the attack themselves in Python: their program asks the simulator for measurements, solves the GF(2) equations for the period of the lab's Even-Mansour function, and then uses the period of the toy CBC-MAC to forge a tag. The page measures how often the program wins over fresh games.

**This is not production cryptography.** A 4-to-6-bit block cipher is broken by definition — the whole codebook is on screen. The point is that the quantum cost grows like `n` while the classical cost grows like `2^(n/2)`, and that gap is real at every size.

The security model on display is the **Q2 model**: the attacker may query the *keyed* primitive in superposition. That is a strong assumption — no deployed system offers it — and the demo says so in-page rather than burying it.
```

Full README: https://github.com/systemslibrarian/crypto-lab-simon-period/blob/HEAD/README.md

---

## GGH Trapdoor

- **slug**: `crypto-lab-ggh-trapdoor`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ggh-trapdoor
- **live**: https://systemslibrarian.github.io/crypto-lab-ggh-trapdoor/
- **commit_sha**: `669c9ae74c84e1822e5a467c4666ee6e05c61d38` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: verification

**Name (H1)**: GGH Trapdoor  — _read from index.html_

**Subtitle**: Goldreich&ndash;Goldwasser&ndash;Halevi &middot; CRYPTO 1997 &middot; lattice trapdoor  — _read from index.html_

**Description**: Build one lattice with two bases. Predict when round-off will recover a message with each basis, then compare the predictions with the results. The lab also explores the historical attacks on GGH encryption and signatures.  — _read from index.html_

**Why it matters**: GGH was a serious proposal, and two papers exposed different weaknesses. Nguyen reduced decryption to an easier lattice problem and solved four of the five published encryption challenges. Nguyen and Regev showed that rounding in the secret basis makes GGH signatures reveal information about that basis. Falcon uses discrete Gaussian sampling over a shifted lattice. Its specification explains that the sampler needs sufficient width to limit this kind of basis leakage. ML-KEM&rsquo;s centered-binomial errors can have different residues, so the fixed-residue argument does not apply. Quantum computers already exist. Even a fault-tolerant machine can be too small or slow for Q-Day, when a quantum computer could break a system like RSA at real key sizes. ML-KEM runs on ordinary computers and aims to protect key exchange even then.  — _read from index.html_

**Card copy**: Build two bases for one lattice, compare round-off and the historical attacks, then write Python to recover a fresh binary plaintext from GGH's public residue modulo six.

**Chips**: GGH · Babai Round-Off · LLL · Nguyen-Regev

**Implements**: GGH `src/lattice/keygen.ts:72`

**Attacks shown**: Brute force `README.md:239`, Lattice reduction `src/attack/baseline.ts:87`

**Comment-only (named in code comments, not executed)**: Babai rounding `src/attack/baseline.ts:40`, Gaussian mechanism `src/sign/klein.ts:2`

**References**: Babai rounding, Falcon, Gaussian mechanism, MD5, ML-DSA, ML-KEM, NTRU

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11761679_17` — first seen README.md:309 (2×)
- `10.1007/3-540-48405-1_18` — first seen README.md:308 (2×)
- `10.1007/978-3-642-38980-1_14` — first seen README.md:313 (2×)
- `10.1007/bf01457454` — first seen README.md:307 (2×)
- `10.1007/bfb0052231` — first seen README.md:306 (2×)
- `10.1007/s00145-020-09366-9` — first seen README.md:312 (2×)
- `10.1145/1374376.1374407` — first seen README.md:311 (2×)
- `ASIACRYPT 2018` — first seen README.md:283 (2×)
- `CRYPTO ’97` — first seen README.md:306 (5×)
- `CRYPTO 1997` — first seen README.md:3 (3×)
- `CRYPTO 1999` — first seen README.md:13 (1×)
- `doi.org/10.1007/11761679_17` — first seen README.md:309 (2×)
- `doi.org/10.1007/3-540-48405-1_18` — first seen README.md:72 (5×)
- `doi.org/10.1007/978-3-030-03329-3_18` — first seen README.md:283 (2×)
- `doi.org/10.1007/978-3-642-38980-1_14` — first seen README.md:313 (2×)
- `doi.org/10.1007/bf01457454` — first seen README.md:307 (2×)
- `doi.org/10.1007/bfb0052231` — first seen README.md:306 (2×)
- `doi.org/10.1007/s00145-008-9031-0` — first seen README.md:146 (2×)
- `doi.org/10.1007/s00145-020-09366-9` — first seen README.md:312 (2×)
- `doi.org/10.1007/s11786-009-0018-5` — first seen README.md:56 (1×)
- `doi.org/10.1145/1374376.1374407` — first seen README.md:311 (2×)
- `ePrint 2006/387` — first seen README.md:310 (2×)
- `eprint.iacr.org/2006/387` — first seen README.md:310 (2×)
- `EUROCRYPT 2006` — first seen README.md:14 (3×)
- `FIPS 203` — first seen README.md:269 (3×)
- `FIPS 206` — first seen README.md:267 (3×)
- `fips206` — first seen README.md:267 (2×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ This teaching lab uses dimensions 8&ndash;60. Its examples show weaknesses of the original construction at toy scale and discuss the historical results separately.

**README — What Can Go Wrong**:

```text
- **Ordinary lattice reduction already breaks these keys.** This is the biggest caveat and it
  has its own exhibit. At n = 8–60, `LLL(B)` recovers a basis as good as `R` on every seeded
  key tested. Nothing on the page should be read as evidence that GGH is hard at these sizes;
  it is not, and the page says so where a reader will meet it.
- **A forging basis need not be the secret basis.** Break 2's forgeries prove the candidate is
  a good basis of the lattice, which is already fatal for a signature scheme. Proving it is
  `R` up to sign and order is a separate check, it needs the secret, and the page reports the
  two outcomes separately.
- **The classroom key filter.** Keygen resamples until the determinant is coprime to 6,
  so the public basis meets the congruence step's requirement of invertibility modulo
  both 2 and 3. In the recorded classroom runs at dimensions 8, 16, 32 and 60, about
  **13–18%** of candidate draws passed the filter. The mean ranged from 5.6 to 7.7 draws,
  including the accepted draw. The page reports the count for the current seed. These
  measurements describe this generator and sample.
- **Decryption fails even for the legitimate owner** if `k` is too small for `σ`. That is
  invariant I2, and the page displays both the per-ciphertext value and the upper bound for errors with every coordinate in
  [−3, 3]. A bound at or above 0.5 cannot establish success for all such errors.
  Act 2 grades each decryption by comparing against the sampled message. Its separate
  re-encryption check tests whether the candidate leaves a residual in the default
  ±3 distribution. A valid residual alone establishes compatibility with that rule.
- **A non-congruent error defeats Break 1 — but not the way it looks like it should.** The
  intuitive story is that the exact division by 6 comes out fractional. It does not: measured
  exact in **1120/1120** tampered trials, because `m₀` solves the congruence by construction.
  What breaks is that `m₀` is the *wrong residue* (~83% of coordinates wrong), so the residual
  problem has no short planted vector. The page says exactly this.
- **Break 2 can exceed its cap.** It then reports failure with the ladder it climbed. It never
  claims a success it did not verify against the real verifier, and a non-null candidate basis
  is explicitly *not* treated as success.
- **An in-sample score can overfit.** In a recorded Gaussian run at N=4000, the training score
  was 0.31 and the held-out score was near zero. The score is based on the fourth moment.
  The continuous Gaussian reference is 1/48 after rescaling its variance to 1/12, and finite
  discrete samples can differ. The result applies to the tested diagnostic and run.
- **Below n=8 the attack still works but is unreadable** — at n=4 it succeeds 5% of the time
  at 500 signatures and 60% at 2000, so the same code gives a different answer each run. The
  page says so rather than pretending the dimension is unsupported.
```

**Claims tested** (e2e/claims.spec.ts, 45 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:65
    - :65 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:73
    - :73 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:75
    - :75 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:84
    - :84 `toBeDisabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:85
    - :85 `expect` expected _no expected value_ _(none)_
- `C1: the same-lattice verdict agrees with the four checks it lists` — e2e/claims.spec.ts:90
    - :94 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :101 `toMatch` expected `/FAILS|^no$/i` _(regex)_
    - :109 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :113 `toBe` expected `true` _(expression)_
    - :114 `expect` expected _no expected value_ _(none)_
    - :119 `toBeCloseTo` expected `1, 1` _(expression)_
    - :121 `toEqual` expected `[]` _(expression)_
- `C1: the two orthogonality defects are consistent with their per-dimension values` — e2e/claims.spec.ts:124
    - :130 `toBe` expected `n` _(expression)_
    - :138 `toBeCloseTo` expected `defectR / n, 2` _(expression)_
    - :139 `toBeCloseTo` expected `defectB / n, 2` _(expression)_
    - :141 `expect` expected _no expected value_ _(none)_
- `C2: the decryption verdict is exactly what the printed bound predicts` — e2e/claims.spec.ts:146
    - :156 `expect` expected _no expected value_ _(none)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :164 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :165 `expect` expected _no expected value_ _(none)_
    - :166 `toBe` expected `'will decrypt'` _(literal)_
    - :169 `toBe` expected `predictedR` _(expression)_
    - :172 `toBe` expected `0.5` _(literal)_
    - :176 `toBeCloseTo` expected `0.5 / withR, 1` _(expression)_
    - :181 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :183 `toBe` expected `'will fail'` _(literal)_
    - :184 `toBe` expected `predictedB` _(expression)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :189 `toMatch` expected `/only the basis changed/i` _(regex)_
    - :190 `expect` expected _no expected value_ _(none)_
    - :191 `expect` expected _no expected value_ _(none)_
    - :196 `expect` expected _no expected value_ _(none)_
    - :197 `expect` expected _no expected value_ _(none)_
    - :198 `toBe` expected `'yes, within the stated error bound'` _(literal)_
    - :199 `toContainText` expected `'Each new basis has its own bound.'` _(literal)_
    - :203 `toEqual` expected `[]` _(expression)_
    - :206 `toContainText` expected `'clears the ciphertext and results'` _(literal)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :209 `expect` expected _no expected value_ _(none)_
    - :210 `toBeDisabled` expected _no expected value_ _(none)_
    - :212 `toBe` expected `worstR` _(expression)_
    - :214 `toEqual` expected `[]` _(expression)_
- `C3: Break 1 recovers the message and the page reports it as an alarm` — e2e/claims.spec.ts:219
    - :226 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :231 `toMatch` expected `/congruent/i` _(regex)_
    - :232 `toMatch` expected `/not because the error is small/i` _(regex)_
    - :237 `toHaveCount` expected `6` _(literal)_
    - :238 `toContainText` expected `'Verify by re-encryption'` _(literal)_
    - :239 `toHaveClass` expected `/step-ok/` _(regex)_
    - :247 `toBeCloseTo` expected `measured / expectedNorm, 2` _(expression)_
    - :249 `toBeCloseTo` expected `1, 2` _(expression)_
    - :254 `toBeCloseTo` expected `Math.sqrt(n + 1), 3` _(expression)_
    - :256 `toEqual` expected `[]` _(expression)_
- `C4: a non-congruent error defeats Break 1, and the page names the real cause` — e2e/claims.spec.ts:261
    - :270 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :277 `toMatch` expected `/division by 6 was still exact/i` _(regex)_
    - :278 `toMatch` expected `/wrong\s+residue/i` _(regex)_
    - :279 `toMatch` expected _no expected value_ _(none)_
    - :286 `toContainText` expected `'Divide out the known part'` _(literal)_
    - :287 `toHaveClass` expected _no expected value_ _(none)_
    - :296 `expect` expected _no expected value_ _(none)_
    - :297 `toMatch` expected `/No row matches the \{\+1,-1\} pattern/` _(regex)_
    - :299 `toEqual` expected `[]` _(expression)_
- `4.1d: in the fixture where every check reports success, the limitation is on screen` — e2e/claims.spec.ts:302
    - :309 `toHaveValue` expected `'pm3'` _(literal)_
    - :317 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :318 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :319 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :320 `toHaveClass` expected `/step-ok/` _(regex)_
    - :325 `toBeVisible` expected _no expected value_ _(none)_
    - :327 `toMatch` expected `/not evidence of confidentiality/i` _(regex)_
    - :328 `toMatch` expected `/public basis and the\s+ciphertext alone/i` _(regex)_
    - :330 `toMatch` expected `/GGH encryption at these\s+parameters/i` _(regex)_
    - :332 `toEqual` expected `[]` _(expression)_
- `4.1d: the limitation is absent when the fixture is not reached` — e2e/claims.spec.ts:335
    - :340 `expect` expected _no expected value_ _(none)_
    - :345 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :346 `expect` expected _no expected value_ _(none)_
- `C5/C5': Break 2 reports a measured signature count and never fakes success` — e2e/claims.spec.ts:354
    - :362 `toBe` expected `'0'` _(literal)_
    - :366 `toHaveAttribute` expected `'data-verdict', /^(alarm|fail)$/, { timeout: 8 * 60 * 1000 }` _(expression)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :382 `expect` expected _no expected value_ _(none)_
    - :383 `toMatch` expected `/basis directions found/i` _(regex)_
    - :392 `toMatch` expected `/up to sign and permutation/i` _(regex)_
    - :393 `toMatch` expected `/accepted by the real verifier/i` _(regex)_
    - :394 `toMatch` expected `/recovered R\b/` _(regex)_
    - :397 `expect` expected _no expected value_ _(none)_
    - :402 `toMatch` expected `/Forgery check \(attacker-observable\)/` _(regex)_
    - :403 `toMatch` expected `/Ground-truth recovery \(lab only\)/` _(regex)_
    - :411 `toBe` expected `training` _(expression)_
    - :412 `toBe` expected `2 * training` _(expression)_
    - :414 `expect` expected _no expected value_ _(none)_
    - :415 `toMatch` expected `/oracle signatures observed/i` _(regex)_
    - :418 `toMatch` expected `/cap was \d+/i` _(regex)_
    - :419 `toMatch` expected `/rather than claiming a success it did not verify/i` _(regex)_
    - :422 `toEqual` expected `[]` _(expression)_
- `C5': Gaussian signatures defeat the same attack, judged on held-out data` — e2e/claims.spec.ts:425
    - :433 `toHaveAttribute` expected `'data-verdict', /^(alarm|fail)$/, { timeout: 8 * 60 * 1000 }` _(expression)_
    - :436 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :438 `toMatch` expected `/NO RECOVERY IN THIS GAUSSIAN RUN/i` _(regex)_
    - :445 `expect` expected _no expected value_ _(none)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :453 `toBeCloseTo` expected `heldOut, 2` _(expression)_
- `Act 2: exactly one ciphertext caption survives any sequence of encryptions` — e2e/claims.spec.ts:461
    - :470 `toHaveCount` expected `1` _(literal)_
    - :472 `toMatch` expected `/Every entry is \+-3/` _(regex)_
    - :478 `toHaveCount` expected `1` _(literal)_
    - :480 `toMatch` expected `/coordinates are not \+-3/` _(regex)_
    - :481 `toMatch` expected `/Every entry is \+-3/` _(regex)_
    - :486 `toBe` expected `0` _(literal)_
- `Act 2: both decryptions of the same ciphertext stay visible together` — e2e/claims.spec.ts:489
    - :493 `toBeVisible` expected _no expected value_ _(none)_
    - :497 `toBeVisible` expected _no expected value_ _(none)_
    - :498 `toBeVisible` expected _no expected value_ _(none)_
    - :499 `toHaveAttribute` expected `'data-outcome', 'pass'` _(expression)_
    - :500 `toHaveAttribute` expected `'data-outcome', 'fail'` _(expression)_
    - :505 `toMatch` expected `/private basis R/` _(regex)_
    - :506 `toMatch` expected `/Deciding number [\d.]+/` _(regex)_
    - :507 `toMatch` expected `/Ground-truth comparison confirms all 16 message coordinates/` _(regex)_
    - :508 `toMatch` expected `/separate default re-encryption check accepts the residual/i` _(regex)_
    - :509 `toMatch` expected `/as the bound predicted/` _(regex)_
    - :510 `toMatch` expected `/public basis B/` _(regex)_
    - :511 `toMatch` expected `/Deciding number [\d.]+/` _(regex)_
    - :512 `toMatch` expected `/Re-encryption rejects/` _(regex)_
    - :516 `toMatch` expected `/[Oo]nly the basis changed/` _(regex)_
    - :518 `expect` expected _no expected value_ _(none)_
    - :519 `expect` expected _no expected value_ _(none)_
- `Act 2: alternative noise can decrypt even when the default residual policy rejects it` — e2e/claims.spec.ts:522
    - :531 `toHaveAttribute` expected `'data-outcome', 'pass'` _(expression)_
    - :532 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :534 `toMatch` expected `/DECRYPTED/` _(regex)_
    - :535 `toMatch` expected `/WRONG MESSAGE/` _(regex)_
    - :536 `toMatch` expected `/Ground-truth comparison confirms all/` _(regex)_
    - :537 `toMatch` expected `/default \+\/-3 re-encryption policy rejects/i` _(regex)_
    - :538 `toMatch` expected `/not a decryption failure/i` _(regex)_
- `Act 2: the reverse click order also leaves both results visible` — e2e/claims.spec.ts:541
    - :545 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :547 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :548 `toBeVisible` expected _no expected value_ _(none)_
    - :549 `toBeVisible` expected _no expected value_ _(none)_
- `Act 2: a new key retires both stale decryption results` — e2e/claims.spec.ts:552
    - :557 `toBeVisible` expected _no expected value_ _(none)_
    - :562 `toHaveCount` expected `0` _(literal)_
    - :563 `toHaveCount` expected `0` _(literal)_
    - :564 `expect` expected _no expected value_ _(none)_
- `Act 2: encrypting again requires two new decryption attempts` — e2e/claims.spec.ts:567
    - :578 `toBeVisible` expected _no expected value_ _(none)_
    - :581 `expect` expected _no expected value_ _(none)_
    - :582 `toBe` expected `initialCiphertext` _(expression)_
    - :583 `toHaveCount` expected `0` _(literal)_
    - :584 `toHaveCount` expected `0` _(literal)_
    - :587 `toHaveAttribute` expected `'data-outcome', 'fail'` _(expression)_
    - :588 `toHaveCount` expected `0` _(literal)_
    - :589 `toHaveCount` expected `0` _(literal)_
    - :590 `toContainText` expected `'with the private basis and compare'` _(literal)_
    - :593 `toHaveAttribute` expected `'data-outcome', 'pass'` _(expression)_
    - :594 `toBeVisible` expected _no expected value_ _(none)_
    - :597 `toEqual` expected `[]` _(expression)_
- `retirement: a new key clears every stale verdict` — e2e/claims.spec.ts:602
    - :606 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :607 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :614 `expect` expected _no expected value_ _(none)_
    - :615 `expect` expected _no expected value_ _(none)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :617 `expect` expected _no expected value_ _(none)_
    - :618 `toBeDisabled` expected _no expected value_ _(none)_
    - :621 `toBe` expected `''` _(literal)_
    - :622 `toMatch` expected `/Candidate \d+ was the first/` _(regex)_
- `retirement: changing the error mode clears the verdicts it invalidates` — e2e/claims.spec.ts:625
    - :629 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :632 `expect` expected _no expected value_ _(none)_
    - :633 `expect` expected _no expected value_ _(none)_
    - :634 `expect` expected _no expected value_ _(none)_
    - :635 `expect` expected _no expected value_ _(none)_
- `retirement is SCOPED: the error mode does not retire Act 4` — e2e/claims.spec.ts:638
    - :646 `toHaveAttribute` expected _no expected value_ _(none)_
    - :655 `expect` expected _no expected value_ _(none)_
    - :659 `toBe` expected `before` _(expression)_
    - :663 `expect` expected _no expected value_ _(none)_
- `no-op guard: re-selecting the SAME error mode does not retire a fresh verdict` — e2e/claims.spec.ts:666
    - :671 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :679 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :680 `toBe` expected `before` _(expression)_
- `baseline: LLL on the PUBLIC basis alone is shown, and scoped honestly` — e2e/claims.spec.ts:685
    - :693 `expect` expected _no expected value_ _(none)_
    - :695 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :700 `expect` expected _no expected value_ _(none)_
    - :701 `toBe` expected `tried` _(expression)_
    - :705 `expect` expected _no expected value_ _(none)_
    - :706 `toMatch` expected `/yes/i` _(regex)_
    - :710 `toMatch` expected `/\d+ \/ \d+/` _(regex)_
    - :716 `toMatch` expected `/BASIS QUALITY/i` _(regex)_
    - :717 `toMatch` expected `/not a statement about security/i` _(regex)_
    - :718 `toMatch` expected `/200 to 400/` _(regex)_
    - :720 `toEqual` expected `[]` _(expression)_
- `baseline: the raw public basis is described as a rate, not a law` — e2e/claims.spec.ts:723
    - :728 `toMatch` expected `/rate, not a law/i` _(regex)_
    - :729 `toMatch` expected `/never decrypts/i` _(regex)_
- `HNF: browser timings and the reference model are separate` — e2e/claims.spec.ts:734
    - :738 `toBe` expected `'1.1 ms (recorded reference)'` _(literal)_
    - :739 `toMatch` expected `/ ms$/` _(regex)_
    - :740 `expect` expected _no expected value_ _(none)_
    - :743 `toHaveText` expected `'15'` _(literal)_
    - :744 `toHaveCount` expected `0` _(literal)_
    - :747 `toBe` expected `'1.1 ms (scaled from dimension 60)'` _(literal)_
- `HNF: canonicity is demonstrated, not asserted` — e2e/claims.spec.ts:750
    - :759 `expect` expected _no expected value_ _(none)_
    - :760 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :762 `toMatch` expected `/identical/i` _(regex)_
    - :763 `toMatch` expected `/yes/i` _(regex)_
    - :764 `toMatch` expected `/both inclusions exact/i` _(regex)_
    - :765 `toMatch` expected `/exact/i` _(regex)_
    - :773 `toBeCloseTo` expected `basisBits / hnfBits, 2` _(expression)_
    - :774 `expect` expected _no expected value_ _(none)_
    - :776 `toMatch` expected `/asymptotic/i` _(regex)_
    - :777 `expect` expected _no expected value_ _(none)_
    - :778 `expect` expected _no expected value_ _(none)_
    - :781 `toContainText` expected `'The public HNF still describes the lattice'` _(literal)_
    - :782 `toContainText` expected `'The table counts bits in the current key under the classroom model.'` _(literal)_
    - :783 `toContainText` expected `'under the paper’s definitions and transformations'` _(literal)_
    - :786 `toEqual` expected `[]` _(expression)_
    - :790 `toBe` expected `'89'` _(literal)_
    - :792 `toEqual` expected `[]` _(expression)_
- `keyboard: the whole core path works with no pointer at all` — e2e/claims.spec.ts:812
    - :821 `expect` expected _no expected value_ _(none)_
    - :823 `expect` expected _no expected value_ _(none)_
    - :828 `expect` expected _no expected value_ _(none)_
    - :833 `toBeVisible` expected _no expected value_ _(none)_
    - :836 `toBeVisible` expected _no expected value_ _(none)_
    - :837 `toBeVisible` expected _no expected value_ _(none)_
    - :845 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :847 `toEqual` expected `[]` _(expression)_
- `keyboard: the error-mode select is operable and retires by keyboard` — e2e/claims.spec.ts:850
    - :854 `toBeVisible` expected _no expected value_ _(none)_
    - :864 `expect` expected _no expected value_ _(none)_
    - :866 `toHaveValue` expected `'uniform'` _(literal)_
    - :867 `toHaveCount` expected `0` _(literal)_
- `every disclosure is operable by keyboard and starts closed` — e2e/claims.spec.ts:870
    - :874 `expect` expected _no expected value_ _(none)_
    - :876 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :881 `toHaveAttribute` expected `'open', ''` _(expression)_
- `mobile: no horizontal scrolling at 320px, in the busiest state` — e2e/claims.spec.ts:892
    - :912 `expect` expected _no expected value_ _(none)_
- `mobile: every non-inline target meets the 24px floor` — e2e/claims.spec.ts:915
    - :940 `toEqual` expected `[]` _(expression)_
- `mobile: the canvas backing store matches the device pixel ratio` — e2e/claims.spec.ts:943
    - :954 `expect` expected _no expected value_ _(none)_
    - :955 `toBe` expected `Math.round(c.cssW * Math.min(c.dpr, 3))` _(expression)_
    - :957 `toBeVisible` expected _no expected value_ _(none)_
- `the [hidden] attribute actually hides, in the state the claims run in` — e2e/claims.spec.ts:962
- `Act 5 identifies the NTRUSign parameter set and observed sample count` — e2e/claims.spec.ts:971
    - :974 `toContainText` expected `'Their practical NTRUSign result concerns configurations without perturbation.'` _(literal)_
    - :976 `toContainText` expected `'as few as 400 signatures were sufficient in the tested setting'` _(literal)_
    - :977 `toHaveAttribute` expected `'href', 'https://doi.org/10.1007/s00145-008-9031-0'` _(expression)_
    - :978 `expect` expected _no expected value_ _(none)_
    - :980 `toContainText` expected `'standard deviation σ at least as large as'` _(literal)_
    - :981 `toContainText` expected `'variance 1/12 after rescaling'` _(literal)_
    - :982 `toContainText` expected `'sample of discrete toy signatures can differ'` _(literal)_
    - :985 `toEqual` expected `[]` _(expression)_
- `the opening teaches the rounding bound and the scope before any computation` — e2e/claims.spec.ts:988
    - :990 `toContainText` expected `'Predict when round-off will recover'` _(literal)_
    - :991 `toContainText` expected `'easier lattice problem'` _(literal)_
    - :993 `toContainText` expected `'rounding in the secret basis'` _(literal)_
    - :994 `toContainText` expected `'the sampler needs sufficient width to limit this kind of basis leakage'` _(literal)_
    - :995 `toContainText` expected `'deterministic signing invites'` _(literal)_
    - :998 `toBeVisible` expected _no expected value_ _(none)_
    - :999 `toContainText` expected `/dimensions 8.60/` _(regex)_
    - :1000 `toContainText` expected `'toy scale'` _(literal)_
    - :1004 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :1005 `toContainText` expected `'every transformed error coordinate is strictly within half'` _(literal)_
    - :1006 `toContainText` expected `'same Euclidean length'` _(literal)_
    - :1007 `toContainText` expected `'different sizes after changing basis'` _(literal)_
    - :1008 `toContainText` expected `'A skewed basis can still succeed for some ciphertexts.'` _(literal)_
    - :1010 `toContainText` expected `'candidate lattice point'` _(literal)_
    - :1011 `toContainText` expected `'in the public basis either way'` _(literal)_
    - :1012 `toContainText` expected `'exactly half a step depends on the rounding rule'` _(literal)_
    - :1016 `toEqual` expected `[]` _(expression)_
- `sampling fallback and advanced readings state their assumptions` — e2e/claims.spec.ts:1019
    - :1024 `toContainText` expected `'sufficiently wide, random hashed messages'` _(literal)_
    - :1025 `toContainText` expected `'approximately uniform in the full-dimensional parallelepiped'` _(literal)_
    - :1026 `toContainText` expected `'The projected dots can be denser in some areas than in others.'` _(literal)_
    - :1028 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :1030 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :1031 `toContainText` expected `'probabilities inside that region could still depend on the secret key'` _(literal)_
    - :1032 `toContainText` expected `'specific to the first submitted parameter set'` _(literal)_
    - :1033 `toHaveAttribute` expected `'href', /10\.1007\/978-3-030-03329-3_18$/` _(expression)_
    - :1039 `toContainText` expected `'approximately uniform in the full-dimensional parallelepiped'` _(literal)_
    - :1040 `toContainText` expected `'The projected dots can be denser in some areas than in others.'` _(literal)_
    - :1041 `toContainText` expected `'fourth moments of the full-dimensional samples'` _(literal)_
    - :1042 `expect` expected _no expected value_ _(none)_
    - :1045 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :1046 `toContainText` expected `'interactive offline precomputation'` _(literal)_
    - :1047 `toContainText` expected `'verifiable secret sharing'` _(literal)_
    - :1048 `toHaveAttribute` expected `'href', /threshtrap.pdf$/` _(expression)_
    - :1052 `toEqual` expected `[]` _(expression)_
- `the opening separates determinant precision and canonical-basis scope` — e2e/claims.spec.ts:1055
    - :1058 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :1059 `toContainText` expected `'Estimated log₁₀ |det B|'` _(literal)_
    - :1060 `toContainText` expected `'Floating-point range and exact integer precision are separate'` _(literal)_
    - :1061 `toContainText` expected `'The public form still reveals the lattice itself'` _(literal)_
    - :1062 `toContainText` expected `'Canonicity alone does not establish'` _(literal)_
    - :1065 `toEqual` expected `[]` _(expression)_
- `Act 1: the candidate count includes the accepted draw` — e2e/claims.spec.ts:1069
    - :1077 `toContainText` expected `'Candidate ${expected} was the first'` _(expression)_
    - :1078 `toContainText` expected `'About 13–18% of candidates passed it across four sampled dimensions.'` _(literal)_
    - :1079 `toBe` expected `expected` _(expression)_
- `Act 1: invalid classroom seeds preserve the current key and identify it` — e2e/claims.spec.ts:1083
    - :1097 `toEqual` expected `''` _(literal)_
    - :1110 `toEqual` expected `[]` _(expression)_
    - :1113 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :1114 `expect` expected _no expected value_ _(none)_
    - :1115 `toContainText` expected `'Seed 4294967295'` _(literal)_
    - :1116 `expect` expected _no expected value_ _(none)_
- `the Gaussian plot states what its classroom projection can establish` — e2e/claims.spec.ts:1119
    - :1123 `toBeVisible` expected _no expected value_ _(none)_
    - :1124 `toContainText` expected `'A two-dimensional projection can hide differences in a distribution'` _(literal)_
    - :1125 `toHaveAttribute` expected `'href', 'https://falcon-sign.info/falcon.pdf#page=14'` _(expression)_
    - :1126 `expect` expected _no expected value_ _(none)_
    - :1127 `toContainText` expected `'choice of sampling width'` _(literal)_
    - :1130 `toEqual` expected `[]` _(expression)_
- `Act 2 identifies when encrypting again reproduces the classroom fixture` — e2e/claims.spec.ts:1133
    - :1139 `toHaveText` expected `'Every entry ±3 (published challenges)'` _(literal)_
    - :1140 `expect` expected _no expected value_ _(none)_
    - :1142 `toContainText` expected `/round-off evaluation at dimensions 80–160/` _(regex)_
    - :1143 `toContainText` expected `/Internet challenges studied by.*used 200–400/` _(regex)_
    - :1144 `expect` expected _no expected value_ _(none)_
    - :1146 `toBeVisible` expected _no expected value_ _(none)_
    - :1149 `toHaveText` expected `first` _(expression)_
    - :1152 `toHaveCount` expected `0` _(literal)_
    - :1154 `toBeVisible` expected _no expected value_ _(none)_
    - :1155 `toEqual` expected `first` _(expression)_
    - :1158 `toEqual` expected `[]` _(expression)_
- `Act 2 describes the actual noise sample rather than assuming uniform draws differ` — e2e/claims.spec.ts:1161
    - :1168 `toContainText` expected `'Seed 3288359498, dimension 8'` _(literal)_
    - :1172 `expect` expected _no expected value_ _(none)_
    - :1174 `toContainText` expected `'In GGH’s original error model'` _(literal)_
    - :1178 `toEqual` expected `[3, -3, 3, -3, 3, -3, -3, -3]` _(expression)_
    - :1179 `toContainText` expected `'every entry is congruent to 3 mod 6'` _(literal)_
    - :1181 `expect` expected _no expected value_ _(none)_
    - :1184 `toHaveLength` expected `1` _(literal)_
    - :1185 `toContainText` expected `'1 of 8 coordinates are not +-3'` _(literal)_
    - :1188 `toEqual` expected `[]` _(expression)_
- `Act 2 keeps a near-half measurement on the correct side of the threshold` — e2e/claims.spec.ts:1191
    - :1198 `toContainText` expected `'Seed 1337811202, dimension 18'` _(literal)_
    - :1203 `toBe` expected `'> 0.5000'` _(literal)_
    - :1204 `toBe` expected `'will fail'` _(literal)_
    - :1206 `toHaveAttribute` expected `'data-outcome', 'fail'` _(expression)_
    - :1207 `toContainText` expected `'Deciding number > 0.5000'` _(literal)_
    - :1210 `toEqual` expected `[]` _(expression)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (6381 bytes)
- `scripts/check-challenge-mutations.mjs` (9180 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 36212 bytes):

```markdown
**Goldreich–Goldwasser–Halevi · CRYPTO 1997 · lattice trapdoor**

Explore how the choice of basis changes round-off on the same lattice, then read
about the historical attacks on GGH encryption and signatures.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-ggh-trapdoor/blob/HEAD/README.md

---

## Lattice Builder

- **slug**: `crypto-lab-lattice-builder`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lattice-builder
- **live**: https://systemslibrarian.github.io/crypto-lab-lattice-builder/
- **commit_sha**: `71541a4dfc41049ccc4121781b973a0e3a1f50ea` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: beginner  ·  **--accent**: #69e8d1
- **MISSING FIELDS**: claims, mutations, verification, limitations

**Name (H1)**: Lattice Builder  — _read from index.html_

**Subtitle**: Learn through play · Lattice bases · Shortest vectors · Module-LWE · ML-KEM  — _read from index.html_

**Description**: Move through two-dimensional lattices where changing the basis changes your jumps but never the dots, then search a toy Module-LWE secret and run the core ML-KEM algorithms of FIPS 203 in the browser.  — _read from index.html_

**Why it matters**: ML-KEM, the post-quantum key-encapsulation standard, rests on noisy equations over module lattices with hundreds of dimensions. Lattice reduction, which turns a long, skewed basis into a short one, is an important attack technique against such schemes. These games show what a basis is and why a short one helps; they are not an attack on ML-KEM.  — _read from index.html_

**Card copy**: Straighten a scrambled grid and find its shortest vector. Build geometric intuition through play, then explore small Module-LWE experiments and an ML-KEM exchange. The opening puzzle is a geometric analogy.

**Chips**: SVP · Module-LWE · ML-KEM (FIPS 203) · Babai Rounding

**Implements**: Babai rounding `src/basis.ts:78`, Keccak `src/keccak.ts:46`, ML-KEM `src/AdvancedMode.tsx:12`, NTT `src/mlkem-poly.ts:133`, SHA-3 `src/keccak.ts:227`, SHAKE `src/keccak.ts:235`

**Attacks shown**: Lattice reduction `src/App.tsx:769`

**Comment-only (named in code comments, not executed)**: Kyber `src/BeaconRun.tsx:107`, LWE `src/BeaconRun.tsx:107`

**References**: AES, LWE, SHA-256

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/BF01457454` — first seen README.md:217 (2×)
- `10.1007/BFb0052231` — first seen README.md:218 (2×)
- `10.1109/CCC.2010.26` — first seen README.md:219 (2×)
- `10.1515/jmc-2015-0016` — first seen README.md:220 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:223 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:222 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:221 (2×)
- `doi.org/10.1007/BF01457454` — first seen README.md:217 (2×)
- `doi.org/10.1007/BFb0052231` — first seen README.md:218 (2×)
- `doi.org/10.1109/CCC.2010.26` — first seen README.md:219 (2×)
- `doi.org/10.1515/jmc-2015-0016` — first seen README.md:220 (2×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:223 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:222 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:91 (8×)
- `FIPS 202` — first seen README.md:222 (2×)
- `FIPS 203` — first seen README.md:16 (28×)

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 25292 bytes):

```markdown
Start with **Beacon Run**, a short navigation puzzle where changing the basis changes your jumps. The original exhibit remains available with three more ways to play: a three-field signal puzzle, **Vector Flight** navigation missions, and **Basis Match**, a six-round map-identification game. Eight dots ring HOME, the red dot at the centre of a scrambled grid. Straighten the grid with two dials until the dots light up, then take the one nearest HOME.

The exhibit is intentionally honest about its limits: it is an analogy, not an implementation or simulation of ML-KEM. Real ML-KEM uses high-dimensional module-lattice arithmetic and the hardness of learning from noisy relationships.
```

Full README: https://github.com/systemslibrarian/crypto-lab-lattice-builder/blob/HEAD/README.md

---

## Point Ledger

- **slug**: `crypto-lab-point-ledger`
- **repo**: https://github.com/systemslibrarian/crypto-lab-point-ledger
- **live**: https://systemslibrarian.github.io/crypto-lab-point-ledger/
- **commit_sha**: `f986e692b26c24b56fb755fedbdac64d14bdb578` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: subtitle, description, why_it_matters, verification

**Name (H1)**: Point Ledger  — _read from src/main.tsx_

**Subtitle**: _MISSING_

**Description**: _MISSING_

**Why it matters**: _MISSING_

**Card copy**: Estimates of the quantum resources needed to attack secp256k1, a classical multiplication dialog, and where fuzz-test evidence stops supporting a Fiat-Shamir soundness claim.

**Chips**: vs. secp256k1 · Shor Estimates · Fiat-Shamir surveyed · Fuzz Evidence

**Implements**: SHA-256 `src/fuzz.ts:125`, SHAKE `src/fuzz.ts:2`

**Attacks shown**: Discrete log `src/sources.ts:76`

**References**: EC point arithmetic, ECDSA, Fiat-Shamir, Groth16, Pairing, SHA-3, STARK, Shor's algorithm, secp256k1

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-319-70697-9_9` — first seen README.md:50 (2×)
- `10.1103/j3xf-bw18` — first seen README.md:51 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:53 (2×)
- `10.1137/S0097539795293172` — first seen README.md:49 (2×)
- `10.48550/arxiv.2609.09582` — first seen README.md:52 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:54 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:55 (2×)
- `arXiv 2603.28846` — first seen README.md:51 (2×)
- `arXiv 2603.28846v2` — first seen src/main.tsx:29 (1×)
- `ASIACRYPT 2017` — first seen README.md:50 (2×)
- `doi.org/10.1007/978-3-319-70697-9_9` — first seen README.md:50 (2×)
- `doi.org/10.1103/j3xf-bw18` — first seen README.md:51 (2×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:53 (2×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:49 (2×)
- `doi.org/10.48550/arxiv.2609.09582` — first seen README.md:52 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:54 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:55 (2×)
- `FIPS 180-4` — first seen README.md:54 (2×)
- `FIPS 202` — first seen README.md:55 (2×)

**README — What Can Go Wrong**:

```text
- Resource figures with different gate accounting, interfaces or correctness assumptions are not directly interchangeable.
- A fixed iteration or register-width budget can fail on some inputs even when a sampled batch passes.
- Repeatedly choosing test seeds changes what a passing selected sample establishes. Test-selection evidence is distinct from an independent correctness proof.

The page's scope and source locators are maintained in `src/sources.ts`; executable mechanisms live in `src/dialog.ts` and `src/fuzz.ts`.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `a displayed number loses every separator, not the first of each` — e2e/claims.spec.ts:8
    - :12 `toBe` expected `1234567` _(literal)_
    - :13 `toBe` expected `12` _(literal)_
    - :14 `toBe` expected `99.9` _(literal)_
    - :15 `toBe` expected `1000000` _(literal)_
    - :16 `toBe` expected `42` _(literal)_
    - :21 `toBe` expected `99` _(literal)_
- `repository navigation stays visible and keyboard accessible after the icon upgrade` — e2e/claims.spec.ts:24
    - :29 `toBeVisible` expected _no expected value_ _(none)_
    - :30 `toHaveAttribute` expected `'href', 'https://github.com/systemslibrarian/crypto-lab-point-ledger'` _(expression)_
    - :31 `toHaveAttribute` expected `'target', '_blank'` _(expression)_
    - :32 `toHaveAttribute` expected `'rel', 'noreferrer'` _(expression)_
    - :33 `toContainText` expected `'GitHub'` _(literal)_
    - :34 `toHaveAttribute` expected `'width', '15'` _(expression)_
    - :35 `toHaveAttribute` expected `'height', '15'` _(expression)_
    - :36 `toHaveAttribute` expected `'aria-hidden', 'true'` _(expression)_
    - :39 `expect` expected _no expected value_ _(none)_
- `ledger: parts sum to A1; headline, A1 and Figure 6 paths remain distinct` — e2e/claims.spec.ts:44
    - :49 `toBe` expected `(perAddition + lookup) * count` _(expression)_
    - :50 `toBe` expected `await numberOnPage(page, 'arithmetic-total') + await numberOnPage(page, 'lookup-total')` _(expression)_
    - :51 `toBe` expected `64305024` _(literal)_
    - :52 `toHaveCount` expected `count` _(expression)_
    - :56 `toBeCloseTo` expected `total * 0.000015 / 60, 4` _(expression)_
    - :57 `toBe` expected `17.5` _(literal)_
    - :58 `toBe` expected `headline` _(expression)_
    - :59 `toBeCloseTo` expected `20.2763, 4` _(expression)_
    - :60 `toBe` expected `22.5` _(literal)_
    - :62 `toBe` expected `9` _(literal)_
    - :63 `toBeCloseTo` expected `Math.exp(-raceTime / 10), 4` _(expression)_
    - :65 `toBeCloseTo` expected `a1 / 2, 4` _(expression)_
    - :66 `toBeCloseTo` expected `0.4476, 4` _(expression)_
    - :67 `toHaveText` expected `'lab derivation'` _(literal)_
    - :69 `toBe` expected `9` _(literal)_
    - :71 `toBe` expected `81105024` _(literal)_
    - :72 `toBe` expected `1191` _(literal)_
    - :74 `toHaveCount` expected `11` _(literal)_
    - :75 `toHaveCount` expected `11` _(literal)_
- `dialog: independent arithmetic, fixed capacity, and original x restoration` — e2e/claims.spec.ts:78
    - :86 `toBe` expected `expectedOnPage` _(expression)_
    - :87 `toBe` expected `(input * multiplicand) % prime` _(expression)_
    - :88 `toBe` expected `input` _(expression)_
    - :89 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :93 `toBe` expected `capacity` _(expression)_
    - :94 `toHaveCount` expected `capacity` _(expression)_
    - :96 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :98 `toHaveCount` expected `0` _(literal)_
    - :99 `toContainText` expected `'Result retired'` _(literal)_
- `dialog: rejects zero and malformed input, flags reduction and budget exhaustion` — e2e/claims.spec.ts:102
    - :106 `toContainText` expected `'x = 0'` _(literal)_
    - :109 `toContainText` expected `'nonnegative decimal integer'` _(literal)_
    - :113 `toBeVisible` expected _no expected value_ _(none)_
    - :114 `toHaveText` expected `'7'` _(literal)_
    - :117 `toHaveAttribute` expected `'data-verdict', 'failure'` _(expression)_
    - :118 `toContainText` expected `'Iteration budget exhausted'` _(literal)_
    - :120 `toHaveText` expected `'0'` _(literal)_
- `ceiling: no point for unknown G; independent inversion checks known budgets` — e2e/claims.spec.ts:123
    - :125 `toBeVisible` expected _no expected value_ _(none)_
    - :126 `toHaveCount` expected `0` _(literal)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :134 `toBeCloseTo` expected `100 * (1 - ((1 - confidence) / drawBound) ** (1 / tests)), 4` _(expression)_
    - :137 `toHaveCount` expected `0` _(literal)_
    - :138 `toContainText` expected `'no single certified ceiling'` _(literal)_
- `ceiling: finite clean samples retain a positive upper limit in every readout` — e2e/claims.spec.ts:141
    - :147 `toHaveText` expected `'0.000011%'` _(literal)_
    - :148 `toHaveText` expected `'0.000011%'` _(literal)_
    - :149 `toHaveCount` expected `2` _(literal)_
- `ceiling: a draw count is an integer contract, not a fractional weight` — e2e/claims.spec.ts:152
    - :156 `toHaveCount` expected `0` _(literal)_
    - :157 `toContainText` expected `'positive integer'` _(literal)_
- `grind: selected checks pass while all-input correctness remains unproved` — e2e/claims.spec.ts:160
    - :164 `toHaveAttribute` expected `'data-verdict', 'lands'` _(expression)_
    - :165 `toBeVisible` expected _no expected value_ _(none)_
    - :166 `toContainText` expected `'does not establish all-input correctness'` _(literal)_
    - :169 `toHaveCount` expected `4` _(literal)_
    - :172 `toBe` expected `'pass'` _(literal)_
    - :173 `toBe` expected `cells[3]` _(expression)_
    - :175 `toBe` expected `BigInt('0x${cells[0]}') * BigInt('0x${cells[1]}') % prime` _(expression)_
    - :177 `toHaveText` expected `/^[a-f0-9]{64}$/` _(regex)_
    - :178 `expect` expected _no expected value_ _(none)_
    - :180 `toBeVisible` expected _no expected value_ _(none)_
    - :182 `toHaveCount` expected `0` _(literal)_
    - :183 `toContainText` expected `'Result retired'` _(literal)_
- `toy: guarded alias rejection and failed unchecked reverse, then valid reversal` — e2e/claims.spec.ts:186
    - :188 `toBeChecked` expected _no expected value_ _(none)_
    - :190 `toHaveAttribute` expected `'data-verdict', 'rejected'` _(expression)_
    - :192 `toHaveAttribute` expected `'data-verdict', 'rejected'` _(expression)_
    - :194 `toHaveCount` expected `0` _(literal)_
    - :195 `toContainText` expected `'Result retired'` _(literal)_
    - :198 `toHaveAttribute` expected `'data-verdict', 'irreversible'` _(expression)_
    - :200 `expect` expected _no expected value_ _(none)_
    - :205 `toHaveAttribute` expected `'data-verdict', 'reversible'` _(expression)_
    - :208 `toBe` expected `cells[2]` _(expression)_
- `scope: honest negative claims, theme-only persistence and real hidden panels` — e2e/claims.spec.ts:212
    - :213 `toContainText` expected `'not a quantum circuit'` _(literal)_
    - :214 `toContainText` expected `'not an attack'` _(literal)_
    - :215 `toContainText` expected `'not a submission tool'` _(literal)_
    - :216 `toContainText` expected `'Not production crypto'` _(literal)_
    - :217 `toContainText` expected `'This lab is a quantum circuit'` _(literal)_
    - :218 `toContainText` expected `'This lab is an attack'` _(literal)_
    - :219 `toContainText` expected `'This lab is a submission tool'` _(literal)_
    - :222 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :223 `toBe` expected `'none'` _(literal)_
    - :225 `toEqual` expected `['theme']` _(expression)_
    - :226 `toBe` expected `'dark'` _(literal)_
    - :229 `expect` expected _no expected value_ _(none)_
    - :230 `toBeVisible` expected _no expected value_ _(none)_
- `responsive: nonblank plots, no horizontal overflow, desktop and mobile screenshots` — e2e/claims.spec.ts:233
- `break-check helper: flags the old hero, passes the new one and the exempt strings` — e2e/claims.spec.ts:278
    - :279 `toHaveLength` expected `1` _(literal)_
    - :280 `toHaveLength` expected `1` _(literal)_
    - :281 `toEqual` expected `[]` _(expression)_
    - :282 `toBe` expected `true` _(expression)_
    - :283 `toEqual` expected `[]` _(expression)_
    - :284 `toEqual` expected `[]` _(expression)_
    - :285 `toHaveLength` expected `1` _(literal)_
- `hero, title, meta and README state the fault-tolerant condition when they speak of breaking the curve` — e2e/claims.spec.ts:288
    - :290 `toHaveText` expected `HERO_DESC` _(expression)_
    - :293 `toEqual` expected `[]` _(expression)_
    - :299 `toEqual` expected `[]` _(expression)_
    - :300 `toEqual` expected `[]` _(expression)_
- `no act shows unconditional break wording beyond the three exempt strings` — e2e/claims.spec.ts:303
    - :307 `toEqual` expected `[]` _(expression)_
    - :312 `toBeVisible` expected _no expected value_ _(none)_
    - :314 `toEqual` expected `[]` _(expression)_

**Mutation records** (2 file(s)):

- `mutation-evidence.json` (9384 bytes)
- `scripts/claim-mutations.mjs` (8953 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 6906 bytes):

```markdown
[![Build, test, and deploy to Pages](https://github.com/systemslibrarian/crypto-lab-point-ledger/actions/workflows/deploy.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-point-ledger/actions/workflows/deploy.yml)

An interactive lab for exploring secp256k1 quantum resource estimates, classical dialog multiplication, and the limits of Fiat-Shamir fuzz-test evidence.
```

Full README: https://github.com/systemslibrarian/crypto-lab-point-ledger/blob/HEAD/README.md

---

## PQ Chooser

- **slug**: `crypto-lab-pq-chooser`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pq-chooser
- **live**: https://systemslibrarian.github.io/crypto-lab-pq-chooser/
- **commit_sha**: `eff8165f3f7f5f305cd7774ee179a3365c261165` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: PQ Chooser  — _read from src/ui/static-sections.ts_

**Subtitle**: ML-KEM · ML-DSA · FN-DSA · SLH-DSA · FIPS 203/204/205  — _read from src/ui/static-sections.ts_

**Description**: Derives all nineteen post-quantum parameter sets by running the real algorithms in your browser, then shortlists up to three to investigate.  — _read from src/ui/static-sections.ts_

**Why it matters**: Quantum computers already exist. Fault tolerance keeps errors in check. Q-Day is when a quantum computer can break a deployed public-key system in a practical time. These measurements show what switching to post-quantum cryptography costs on an ordinary computer today.  — _read from src/ui/static-sections.ts_

**Card copy**: Set your constraints and get a shortlist of post-quantum schemes the browser can actually execute and measure; displayed sizes come from real runs. A separate note explains why the NIST-selected code-based KEM, HQC, is outside that measured shortlist.

**Chips**: Derived Sizes · FIPS 203/204/205 · Live Benchmark · Library Buffer Sizes

**Implements**: ECDSA `src/bench/runner.ts:282`, Falcon `src/derive/adapters.ts:30`, ML-DSA `src/derive/adapters.ts:16`, ML-KEM `src/derive/adapters.ts:15`, P-256 `src/bench/runner.ts:287`, RSA `src/bench/runner.ts:326`, SHA-256 `src/bench/runner.ts:288`, SLH-DSA `src/derive/adapters.ts:24`, X25519 `src/bench/runner.ts:232`

**Attacks shown**: Key recovery `src/data/risk.ts:43`, Power analysis `src/choose/rules.ts:187`, Side-channel (unspecified) `src/choose/rules.ts:63`, Timing side-channel `src/data/risk.ts:80`

**Comment-only (named in code comments, not executed)**: Dilithium `src/bench/environment.ts:4`, P-384 `src/derive/spec-sizes.ts:36`

**References**: Dilithium, ECDH, HQC, Kyber, NTRU, P-384, Pairing, SPHINCS+, TLS 1.3, UOV

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/dac18074.2021.9586131` — first seen README.md:139 (2×)
- `10.14722/ndss.2020.24203` — first seen README.md:141 (2×)
- `10.46586/tches.v2025.i2.209-234` — first seen README.md:140 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:135 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:136 (2×)
- `10.6028/NIST.FIPS.205` — first seen README.md:137 (2×)
- `10.6028/NIST.SP.800-186` — first seen README.md:138 (2×)
- `doi.org/10.1109/dac18074.2021.9586131` — first seen README.md:139 (2×)
- `doi.org/10.14722/ndss.2020.24203` — first seen README.md:141 (2×)
- `doi.org/10.46586/tches.v2025.i2.209-234` — first seen README.md:140 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:135 (3×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:136 (2×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen README.md:137 (2×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:138 (2×)
- `ePrint 2026/2124` — first seen src/data/risk.ts:43 (1×)
- `ePrint 2026/2431` — first seen README.md:110 (2×)
- `ePrint 2026/2753` — first seen README.md:109 (1×)
- `eprint.iacr.org/2026/2431` — first seen README.md:110 (2×)
- `eprint.iacr.org/2026/2753` — first seen README.md:109 (3×)
- `FIPS 203` — first seen README.md:11 (16×)
- `FIPS 204` — first seen README.md:12 (11×)
- `FIPS 205` — first seen README.md:13 (13×)
- `FIPS 206` — first seen README.md:14 (2×)
- `NIST SP 800-186` — first seen README.md:138 (2×)
- `RFC 7748` — first seen src/derive/spec-sizes.ts:32 (1×)
- `SP 800-230` — first seen README.md:222 (1×)

**Stated limitations (page)**:

- _(caveat, src/ui/chooser-panel.ts)_ Against it: ${escapeHTML(c.caveat)} ${c.evidence ? ` ${escapeHTML(c.evidence.label)}` : ''}

**README — What Can Go Wrong**:

```text
Failure paths are named on screen with the actual cause, never swallowed:

| Code | When | What the page does |
|---|---|---|
| `DERIVE_DEFERRED` | The three SLH-DSA `s` sets, before you ask for them | Says *not measured yet* and why, on the row. Never a spec value, never a blank. |
| `DERIVE_SKIPPED` | You started the slow sets and pressed **Stop** | Marks those rows *not measured, skipped by you*. A set already signing cannot be interrupted, and the page says which happened. |
| `DERIVE_FAILED` | A parameter set threw | Renders the library's own message on the row. |
| `WORKER_UNAVAILABLE` | The browser provides no Web Worker | Derives **nothing** and says why on all nineteen rows. Fail-closed: deriving on the main thread would freeze the tab for the whole run. |
| `CLAIM_MALFORMED` | The claim checker got something that is not a whole number of bytes | Says so, and checks nothing. |
| `CLAIM_NOT_DERIVED` | You aimed the claim checker at a set that was skipped or has not derived | **Refuses to answer.** The published figure would settle it instantly, and using it there would undo the only thing this page claims. |
| `CLAIM_CONTRADICTED` | The library does not produce the claimed length | Names what it did produce. |
| `WIRE_NOT_DERIVED` | One of the measured buffers cannot be produced | No total, and the reason. |
| `BENCH_NOT_MEASURED` | RSA-2048 key generation | Deliberately not timed — it is a randomised prime search, so timing it measures luck. The cell says so rather than being dropped. |
| `KEM_NO_FAILURE_CODE` | ML-KEM implicit rejection of a correctly sized ciphertext | Reports that there is **no code to report**. The absence is the exhibit. |

Three further traps this page is built around:

- **A figure that is not yet derived is not displayed.** The temptation to show the spec value "just until it resolves" is strongest exactly where it would do most damage, so the loading state, the skipped state and the no-worker state all hold a reason instead of a number.
- **A stale verdict is retired, not left.** Change the parameter set in the claim checker or the schemes in the handshake panel and the previous answer is replaced by an explicit *RETIRED* notice. Re-selecting the *same* value does not retire a fresh verdict.
- **A range over N samples is not the scheme's bounds.** The Falcon rows say how many signatures they measured and how many distinct lengths those took. Sixteen samples showed nine distinct lengths while this was being written, and wider samples find wider ranges — which is why the page reports what it measured rather than a quoted range.
- **The compressed Falcon encoding is not always the smaller one.** This page's own KAT asserted that a raw signature stays under the padded size, and it flaked about once in seven runs. Measured offline, over 20,000 signatures per scheme (@noble/post-quantum 0.7.1, 40 keys × 500) raw Falcon-512 ran 647–664 B against a padded 666 and never reached it (0 of 20,000), while raw Falcon-1024 ran 1,259–1,284 B against a padded 1,280 and EXCEEDED it in 20 of 20,000 (0.100%). So “compressed is smaller” holds at 512 and breaks at the tail at 1024. Those are **observed ranges, not bounds**: the extremes widened from 648–663 and 1,260–1,283 when the sample grew from 4,000 to 20,000, and they will widen again, so the figure is reported with the sample size that produced it. The test now asserts what was measured rather than what was assumed, and the shortlist uses the fixed-length padded Falcon encoding. The raw row remains available in the matrix. Separately, the page derives its own range live in your browser from `FALCON_SAMPLES` signatures per row — that number is this run, not the offline study. Whether a spec-conformant signer would reject an over-padded signature rather than emit it is a question about the library, and this page does not answer it.
```

**README — What this does NOT prove**:

```text
Stated on the page as well as here:

- **A device benchmark is not a security ranking.** The fastest row is not the safest.
- **Smaller is not safer.** The size columns are a deployment constraint, not a strength ordering — and the NIST categories do not line up across schemes anyway (ML-DSA-44 is category 2 while Falcon-512 and SLH-DSA-128s are category 1).
- **A derivation that succeeds says nothing about constant-time behaviour.** Nothing on this page could fail if the implementation leaked its key through timing or power draw.

That last one is the lab's **negative claim**, and it has a fixture rather than a disclaimer: corrupt one bit of one ML-KEM ciphertext byte and decapsulate it. The ciphertext derived, decapsulation completed, the shared secret is full length, and ML-KEM reported no error — because FIPS 203 specifies *implicit rejection* and there is no error to report. Every check the page performs passes. The key is wrong. The verdict reads **DECAPSULATED — AND WRONG**, and `e2e/claims.spec.ts` asserts all three of: the fixture is reachable through the UI, every rendered check reports success in that state, and the limitation is visible on screen and not behind a disclosure.
```

**Claims tested** (e2e/claims.spec.ts, 65 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:74
    - :74 `toHaveCount` expected `19` _(literal)_
- `a KEM-only requirement cannot filter the signature shortlist` — e2e/claims.spec.ts:78
    - :82 `toBeVisible` expected _no expected value_ _(none)_
    - :84 `toBeChecked` expected _no expected value_ _(none)_
- `a slow wire result cannot replace the retirement notice after an edit` — e2e/claims.spec.ts:87
    - :98 `toBeEnabled` expected _no expected value_ _(none)_
    - :99 `toBeVisible` expected _no expected value_ _(none)_
    - :100 `toHaveCount` expected `0` _(literal)_
- `a missing worker module ends pending requests and explains the missing figures` — e2e/claims.spec.ts:103
    - :106 `toHaveCount` expected `19` _(literal)_
    - :107 `toBeVisible` expected _no expected value_ _(none)_
    - :109 `toBeVisible` expected _no expected value_ _(none)_
    - :110 `toBeEnabled` expected _no expected value_ _(none)_
- `HQC status is visible in the key-exchange decision without a fabricated measured row` — e2e/claims.spec.ts:113
    - :116 `toBeVisible` expected _no expected value_ _(none)_
    - :118 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :119 `toContainText` expected `'Selected for standardization, not yet a final FIPS'` _(literal)_
    - :120 `toContainText` expected `'outside this shortlist'` _(literal)_
    - :121 `toHaveCount` expected `1` _(literal)_
    - :122 `toHaveCount` expected `1` _(literal)_
    - :123 `toHaveCount` expected `0` _(literal)_
    - :126 `toBeHidden` expected _no expected value_ _(none)_
    - :128 `toBeVisible` expected _no expected value_ _(none)_
- `the matrix reports what it derived` — e2e/claims.spec.ts:131
- `the status counter matches the rows it counts` — e2e/claims.spec.ts:132
    - :139 `expect` expected _no expected value_ _(none)_
    - :140 `toBe` expected `await page.locator('tr[data-state="derived"]').count()` _(expression)_
    - :141 `toBe` expected `await page.locator('tr[data-row]').count()` _(expression)_
- `core-ready and all-complete are reported as different claims` — e2e/claims.spec.ts:144
    - :151 `toMatch` expected `/Core comparison ready/` _(regex)_
    - :152 `toMatch` expected `/not measured yet/` _(regex)_
    - :154 `expect` expected _no expected value_ _(none)_
    - :155 `toBe` expected `await page.locator('tr[data-state="derived"]').count()` _(expression)_
    - :161 `toMatch` expected `/All sets complete/` _(regex)_
    - :162 `toMatch` expected `/Core comparison ready/` _(regex)_
- `Falcon renders a range, and its padded twin renders a point` — e2e/claims.spec.ts:165
    - :172 `toBe` expected `'range'` _(literal)_
    - :173 `toBe` expected `'fixed'` _(literal)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :183 `expect` expected _no expected value_ _(none)_
    - :184 `expect` expected _no expected value_ _(none)_
    - :185 `expect` expected _no expected value_ _(none)_
- `the NIST category column really is unaligned, as its caption says` — e2e/claims.spec.ts:188
    - :192 `toMatch` expected `/do not line up/` _(regex)_
    - :201 `toBe` expected `slh` _(expression)_
    - :202 `toBe` expected `falcon` _(expression)_
    - :203 `expect` expected _no expected value_ _(none)_
- `every hybrid row carries its post-quantum component plus a classical share` — e2e/claims.spec.ts:206
    - :216 `toBe` expected `hybridCt - baseCt` _(expression)_
    - :217 `expect` expected _no expected value_ _(none)_
- `the misquote panel is settled by the page’s own output` — e2e/claims.spec.ts:221
- `rows 1 and 2 quote what the matrix shows, and contradict the stale figure` — e2e/claims.spec.ts:222
    - :230 `toBe` expected `'contradicted'` _(literal)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :246 `toBe` expected `claimed` _(expression)_
- `row 3 reports the same Falcon range the matrix measured` — e2e/claims.spec.ts:250
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
- `row 4 reports the same figures all three ML-KEM rows show` — e2e/claims.spec.ts:260
    - :270 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `toBe` expected `sizes.ml_kem1024.pk` _(expression)_
    - :278 `expect` expected _no expected value_ _(none)_
- `row 5 says it was cited rather than measured` — e2e/claims.spec.ts:283
    - :287 `toBe` expected `'not-derivable'` _(literal)_
    - :289 `toContainText` expected `'Not derived here'` _(literal)_
    - :290 `toContainText` expected `'cited from crypto-lab-multivariate'` _(literal)_
- `no verdict is left pending once the evidence exists` — e2e/claims.spec.ts:293
    - :296 `toHaveCount` expected `0` _(literal)_
    - :297 `toHaveCount` expected `0` _(literal)_
- `the handshake total is a measurement, not a sum of constants` — e2e/claims.spec.ts:301
- `the parts sum to the printed total, and match the matrix rows` — e2e/claims.spec.ts:302
    - :306 `toBeVisible` expected _no expected value_ _(none)_
    - :311 `toBe` expected `sum` _(expression)_
    - :319 `toEqual` expected `[kemPk, kemCt, sigPk, sigBytes]` _(expression)_
- `the hybrid overhead percentage is what its own two byte counts imply` — e2e/claims.spec.ts:322
    - :325 `toBeVisible` expected _no expected value_ _(none)_
    - :331 `toBe` expected `hybrid - base` _(expression)_
    - :334 `toBeCloseTo` expected `((hybrid - base) / base) * 100, 2` _(expression)_
    - :340 `toBe` expected `matrixHybrid` _(expression)_
- `a variable-length signature is flagged, and the total moves between runs` — e2e/claims.spec.ts:343
    - :350 `toBeVisible` expected _no expected value_ _(none)_
    - :353 `toContainText` expected `'variable-length'` _(literal)_
    - :354 `expect` expected _no expected value_ _(none)_
- `every failure path is reachable and names its actual cause` — e2e/claims.spec.ts:358
- `CLAIM_CONTRADICTED names what the library produced instead` — e2e/claims.spec.ts:359
    - :364 `toBeVisible` expected _no expected value_ _(none)_
    - :365 `toContainText` expected `String(digits(await cell(page, 'ml_dsa65', 'payload')))` _(expression)_
    - :366 `toContainText` expected `'3293'` _(literal)_
- `CLAIM_MALFORMED says what was wrong with the input` — e2e/claims.spec.ts:369
    - :375 `toBeVisible` expected _no expected value_ _(none)_
    - :376 `toContainText` expected `'not a whole number of bytes'` _(literal)_
- `CLAIM_NOT_DERIVED refuses to answer from the published figure` — e2e/claims.spec.ts:379
    - :385 `toBeVisible` expected _no expected value_ _(none)_
    - :386 `toContainText` expected `'derived only when you ask for it'` _(literal)_
    - :387 `toContainText` expected `'published figure would answer this instantly'` _(literal)_
- `DERIVE_DEFERRED marks the unmeasured rows, with no number and no blank` — e2e/claims.spec.ts:390
    - :393 `toHaveCount` expected `3` _(literal)_
    - :396 `toContainText` expected `'not measured yet'` _(literal)_
    - :400 `toBe` expected `''` _(literal)_
    - :402 `toHaveCount` expected `1` _(literal)_
- `DERIVE_SKIPPED is reachable by stopping a run that started` — e2e/claims.spec.ts:406
    - :417 `expect` expected _no expected value_ _(none)_
    - :418 `toContainText` expected `'skipped by you'` _(literal)_
    - :419 `toContainText` expected `'All sets complete'` _(literal)_
    - :420 `toContainText` expected `'for all of them'` _(literal)_
- `WORKER_UNAVAILABLE explains itself on every row and in the status line` — e2e/claims.spec.ts:423
    - :426 `toHaveCount` expected `19` _(literal)_
    - :427 `toContainText` expected `'no Web Worker'` _(literal)_
    - :428 `toContainText` expected `'freeze the page'` _(literal)_
    - :429 `toBeVisible` expected _no expected value_ _(none)_
- `BENCH_NOT_MEASURED states the reason RSA keygen is not timed` — e2e/claims.spec.ts:432
    - :436 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :438 `expect` expected _no expected value_ _(none)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :441 `toMatch` expected `/\bms\b/` _(regex)_
- `the benchmark prints the sample count and the clock it ran against` — e2e/claims.spec.ts:444
    - :448 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :450 `toContainText` expected `'n='` _(literal)_
    - :451 `toContainText` expected `'Timer resolution'` _(literal)_
    - :452 `toContainText` expected `'Run took'` _(literal)_
    - :453 `toContainText` expected `'Library'` _(literal)_
- `a verdict is retired when its inputs change, and not otherwise` — e2e/claims.spec.ts:457
- `changing the parameter set retires the claim verdict, and says so` — e2e/claims.spec.ts:458
    - :462 `toBeVisible` expected _no expected value_ _(none)_
    - :466 `toHaveCount` expected `0` _(literal)_
    - :468 `toBeVisible` expected _no expected value_ _(none)_
    - :469 `toContainText` expected `'no longer describes'` _(literal)_
- `re-selecting the same value does NOT retire a fresh verdict` — e2e/claims.spec.ts:472
    - :476 `toBeVisible` expected _no expected value_ _(none)_
    - :479 `toHaveCount` expected `0` _(literal)_
    - :480 `toBeVisible` expected _no expected value_ _(none)_
- `changing the priced schemes retires the handshake` — e2e/claims.spec.ts:483
    - :487 `toBeVisible` expected _no expected value_ _(none)_
    - :489 `toHaveCount` expected `0` _(literal)_
    - :490 `toBeVisible` expected _no expected value_ _(none)_
- `what the page shows before it has derived anything` — e2e/claims.spec.ts:494
- `no published figure appears anywhere while the matrix is queued` — e2e/claims.spec.ts:495
    - :498 `toHaveCount` expected `19` _(literal)_
    - :507 `toBe` expected `19 * 3` _(expression)_
    - :510 `toBe` expected `''` _(literal)_
- `the [hidden] attribute is never outranked by a class rule` — e2e/claims.spec.ts:514
    - :526 `toEqual` expected `[]` _(expression)_
- `negative claim: what a page made of measurements cannot see` — e2e/claims.spec.ts:545
- `the fixture is reachable, everything is green, and the limit is on screen` — e2e/claims.spec.ts:546
    - :552 `toBeVisible` expected _no expected value_ _(none)_
    - :557 `toHaveCount` expected `4` _(literal)_
    - :558 `toHaveCount` expected `0` _(literal)_
    - :559 `toContainText` expected `'none'` _(literal)_
    - :562 `toBeVisible` expected _no expected value_ _(none)_
    - :565 `toBe` expected `honest` _(expression)_
    - :566 `toContainText` expected `'AND WRONG'` _(literal)_
    - :571 `toBeVisible` expected _no expected value_ _(none)_
    - :572 `toContainText` expected `'ML-KEM decapsulation rejects malformed inputs at the interface'` _(literal)_
    - :573 `toContainText` expected `'This correctly sized ciphertext failed the internal consistency check'` _(literal)_
    - :574 `expect` expected _no expected value_ _(none)_
- `it is the mechanism, not the byte: a different byte gives the same answer` — e2e/claims.spec.ts:580
    - :584 `toBeVisible` expected _no expected value_ _(none)_
    - :589 `toHaveCount` expected `4` _(literal)_
    - :590 `toBeVisible` expected _no expected value_ _(none)_
    - :595 `toBe` expected `first.split('\n')[0]` _(expression)_
    - :596 `toBe` expected `first` _(expression)_
- `the implementation-risk column says what the sizes cannot` — e2e/claims.spec.ts:599
    - :606 `expect` expected _no expected value_ _(none)_
    - :607 `toContainText` expected `'validates inputs before implicit rejection'` _(literal)_
    - :608 `toContainText` expected `'wrong type or length'` _(literal)_
    - :609 `toContainText` expected `'KyberSlash'` _(literal)_
    - :612 `toContainText` expected `'derivation log on this page timed'` _(literal)_
    - :615 `toBeVisible` expected _no expected value_ _(none)_
    - :625 `expect` expected _no expected value_ _(none)_
- `honest scoping is on the page, not only in the README` — e2e/claims.spec.ts:629
- `the page says what is real, what is not measured, and what it does not prove` — e2e/claims.spec.ts:630
    - :634 `toContainText` expected `'Not production cryptography'` _(literal)_
    - :635 `toContainText` expected `'not a security ranking'` _(literal)_
    - :636 `toContainText` expected `'Smaller is not safer'` _(literal)_
    - :637 `toContainText` expected `'says nothing about constant-time behaviour'` _(literal)_
    - :638 `toContainText` expected `'UOV is not among the nineteen sets this page derives'` _(literal)_
- `the expensive sets are deferred, not hidden, and say what they cost` — e2e/claims.spec.ts:641
    - :649 `toHaveAttribute` expected `'data-state', 'derived'` _(expression)_
    - :650 `toHaveAttribute` expected `'data-state', 'derived'` _(expression)_
    - :652 `toContainText` expected `'not measured yet'` _(literal)_
    - :653 `toContainText` expected `'derived only when you ask for it'` _(literal)_
    - :654 `toBeEnabled` expected _no expected value_ _(none)_
    - :660 `toContainText` expected `'measuring'` _(literal)_
    - :662 `toHaveCount` expected `19` _(literal)_
- `the shortlist says where every part of it came from` — e2e/claims.spec.ts:666
- `every candidate is a real parameter set in the chosen role, with reasons and a caveat` — e2e/claims.spec.ts:667
    - :672 `expect` expected _no expected value_ _(none)_
    - :673 `expect` expected _no expected value_ _(none)_
    - :678 `toHaveCount` expected `1` _(literal)_
    - :679 `expect` expected _no expected value_ _(none)_
    - :680 `toContainText` expected `'Against it'` _(literal)_
- `every byte a candidate cites is the byte its matrix row shows` — e2e/claims.spec.ts:684
    - :693 `expect` expected _no expected value_ _(none)_
    - :701 `toBe` expected `pk + payloadBytes` _(expression)_
- `the derivation strip counts the rows it is counting` — e2e/claims.spec.ts:706
    - :723 `toBe` expected _no expected value_ _(none)_
    - :726 `toBe` expected _no expected value_ _(none)_
    - :729 `toMatch` expected `/derived in this browser just now/` _(regex)_
    - :736 `toContainText` expected `'for all of them'` _(literal)_
    - :738 `toBe` expected _no expected value_ _(none)_
    - :741 `toMatch` expected _no expected value_ _(none)_
- `device speed is stated as absent rather than filled in` — e2e/claims.spec.ts:746
    - :749 `toContainText` expected `'The benchmark has yet to run.'` _(literal)_
    - :750 `toContainText` expected `'The ranking uses derived byte sizes'` _(literal)_
    - :751 `toContainText` expected `'No benchmark timing is available for this candidate'` _(literal)_
- `a deferred set is named as unranked, not quietly dropped` — e2e/claims.spec.ts:754
    - :762 `toBeVisible` expected _no expected value_ _(none)_
    - :763 `toContainText` expected `'not ranked from their published figures'` _(literal)_
    - :764 `toContainText` expected `'SLH-DSA-SHA2-256s'` _(literal)_
    - :768 `toContainText` expected `'Some sets passed the initial filters'` _(literal)_
    - :769 `toContainText` expected `'SLH-DSA-SHA2-256s'` _(literal)_
    - :771 `toContainText` expected `'byte ceiling'` _(literal)_
- `a constraint really removes a candidate, and the page says why` — e2e/claims.spec.ts:774
    - :783 `toBe` expected `true` _(expression)_
    - :789 `toBe` expected `false` _(expression)_
    - :792 `toContainText` expected `'Gaussian sampler'` _(literal)_
- `the two tracks are not presented as interchangeable` — e2e/claims.spec.ts:795
    - :798 `toContainText` expected `'pre-shared key'` _(literal)_
    - :802 `toHaveAttribute` expected `'tabindex', '0'` _(expression)_
    - :803 `toHaveAttribute` expected `'tabindex', '-1'` _(expression)_
    - :805 `expect` expected _no expected value_ _(none)_
    - :806 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :807 `toHaveAttribute` expected `'tabindex', '-1'` _(expression)_
    - :809 `toBe` expected `kemNote` _(expression)_
    - :810 `expect` expected _no expected value_ _(none)_
    - :812 `expect` expected _no expected value_ _(none)_
    - :813 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `the shortlist says what it cannot decide at all` — e2e/claims.spec.ts:816
    - :821 `toContainText` expected `'Ecosystem support'` _(literal)_
    - :822 `toContainText` expected `'Certification'` _(literal)_
    - :823 `toContainText` expected `'Implementation quality'` _(literal)_
- `the comparison tray carries provenance, and no score` — e2e/claims.spec.ts:827
- `a pinned row shows derived bytes marked as derived` — e2e/claims.spec.ts:828
    - :833 `toBeVisible` expected _no expected value_ _(none)_
    - :837 `toBe` expected `pk` _(expression)_
    - :838 `toContainText` expected `'derived here'` _(literal)_
- `an unmeasured cell says so rather than showing a number` — e2e/claims.spec.ts:841
    - :848 `toBe` expected `''` _(literal)_
    - :849 `expect` expected _no expected value_ _(none)_
- `there is no composite score anywhere in the tray` — e2e/claims.spec.ts:854
    - :864 `expect` expected _no expected value_ _(none)_
    - :866 `toMatch` expected _no expected value_ _(none)_
    - :870 `toContainText` expected `'no overall score'` _(literal)_
- `it holds at most three, and the third does not silently vanish` — e2e/claims.spec.ts:873
    - :881 `toHaveCount` expected `4` _(literal)_
    - :882 `toContainText` expected `'ML-DSA-44'` _(literal)_
- `a link reproduces the shortlist, and carries no figures` — e2e/claims.spec.ts:886
- `constraints and pins survive a reload through the URL` — e2e/claims.spec.ts:887
    - :894 `expect` expected _no expected value_ _(none)_
    - :895 `expect` expected _no expected value_ _(none)_
    - :896 `expect` expected _no expected value_ _(none)_
    - :898 `toMatch` expected `/\d{3,}/` _(regex)_
    - :903 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :904 `toHaveValue` expected `'5'` _(literal)_
    - :905 `toContainText` expected `'ML-DSA-87'` _(literal)_
- `benchmark ratios do not cross cryptographic roles` — e2e/claims.spec.ts:909
- `each row is compared with the classical primitive in its own role` — e2e/claims.spec.ts:910
    - :914 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :925 `toBe` expected `'ECDSA P-256'` _(literal)_
    - :926 `toBe` expected `'X25519 (ECDH)'` _(literal)_
- `the baseline row is named as the baseline rather than reading 1.0x` — e2e/claims.spec.ts:931
    - :935 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :936 `toContainText` expected `'the baseline for key agreement'` _(literal)_
    - :937 `toContainText` expected `'the baseline for signatures'` _(literal)_
    - :939 `toContainText` expected `'classical signature reference'` _(literal)_
- `the caption names both baselines, so a bare ratio is never ambiguous` — e2e/claims.spec.ts:942
    - :946 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :948 `expect` expected _no expected value_ _(none)_
    - :949 `expect` expected _no expected value_ _(none)_
    - :950 `toMatch` expected `/same role/i` _(regex)_
- `a rejected rerun retires previous benchmark timings from the UI and export` — e2e/claims.spec.ts:954
    - :973 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :974 `toBeEnabled` expected _no expected value_ _(none)_
    - :976 `toContainText` expected `'Correctness check failed'` _(literal)_
    - :977 `toHaveCount` expected `0` _(literal)_
    - :983 `toEqual` expected `[]` _(expression)_
    - :984 `expect` expected _no expected value_ _(none)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 34961 bytes):

```markdown
**ML-KEM · ML-DSA · FN-DSA/Falcon · SLH-DSA — the post-quantum selection table, with every figure derived in your browser.**
```

Full README: https://github.com/systemslibrarian/crypto-lab-pq-chooser/blob/HEAD/README.md

---

## What Is PQC

- **slug**: `crypto-lab-what-is-pqc`
- **repo**: https://github.com/systemslibrarian/crypto-lab-what-is-pqc
- **live**: https://systemslibrarian.github.io/crypto-lab-what-is-pqc/
- **commit_sha**: `70b84f3ad41b16a7fcd11567f6d795f8af2a05ad` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE  ·  **level**: beginner  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: verification

**Name (H1)**: What Is PQC  — _read from index.html_

**Subtitle**: Two ways to agree on a secret · why the move is speeding up  — _read from index.html_

**Description**: Compare two real ways to agree on a secret. See how many bytes each sends. Learn why governments and browsers are speeding up the move to post-quantum methods.  — _read from index.html_

**Why it matters**: The move is speeding up now. One curve used by some privacy tools has an official warning about attacks using ordinary computers. AI labs also say they found weaknesses but have not said where. A separate concern is how powerful quantum computers could become.  — _read from index.html_

**Card copy**: Compare real ML-KEM-768 and X25519 exchanges and their key-agreement message sizes. Plain-language December 2026 guidance explains why governments and browsers are speeding up migration and why Chrome recommends old and new methods together.

**Chips**: ML-KEM-768 · X25519 · FIPS 203 · Size, Not Strength

**Implements**: ML-KEM `src/exchange/mlkem.ts:39`, X25519 `src/exchange/x25519.ts:38`

**Attacks shown**: _none derived_

**References**: EC point arithmetic, Ed25519, Fujisaki-Okamoto transform, Kyber, LWE, NTT, PQXDH, Shor's algorithm, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/11745853_14` — first seen README.md:252 (2×)
- `10.1007/978-3-319-70697-9_9` — first seen README.md:254 (2×)
- `10.1007/BF00124891` — first seen README.md:255 (2×)
- `10.1038/nature23461` — first seen README.md:257 (2×)
- `10.1109/MSP.2018.3761723` — first seen README.md:256 (2×)
- `10.1109/SFCS.1994.365700` — first seen README.md:253 (2×)
- `10.17487/RFC7748` — first seen README.md:247 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:251 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:250 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:248 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:249 (2×)
- `ASIACRYPT 2017` — first seen README.md:254 (2×)
- `doi.org/10.1007/11745853_14` — first seen README.md:252 (2×)
- `doi.org/10.1007/978-3-319-70697-9_9` — first seen README.md:254 (2×)
- `doi.org/10.1007/BF00124891` — first seen README.md:255 (2×)
- `doi.org/10.1038/nature23461` — first seen README.md:257 (2×)
- `doi.org/10.1109/MSP.2018.3761723` — first seen README.md:256 (2×)
- `doi.org/10.1109/SFCS.1994.365700` — first seen README.md:253 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:247 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:251 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:250 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:248 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:249 (2×)
- `FIPS 180-4` — first seen README.md:72 (3×)
- `FIPS 197` — first seen README.md:72 (4×)
- `FIPS 203` — first seen README.md:27 (16×)
- `FIPS 204` — first seen README.md:72 (4×)
- `FIPS203` — first seen scripts/extract-acvp-subset.mjs:37 (2×)
- `RFC 7748` — first seen README.md:26 (8×)
- `RFC 9794` — first seen README.md:203 (2×)
- `rfc9794` — first seen README.md:203 (2×)

**Stated limitations (page)**:

- _(honesty, index.html)_ What is real here, and what this does not prove This is a teaching demo, not production cryptography. Everything runs in your browser; no key here leaves this tab or outlives it.
- _(honesty, index.html)_ Not shown. Nothing here breaks X25519, and nothing here runs a quantum algorithm. "A large enough machine could undo panel 1" is a statement about a known result, linked rather than demonstrated. Not proved. That ML-KEM is secure. No lab can show that. What is shown is that it establishes a shared secret with a different construction and message size. A successful exchange or a match to test vectors does not establish resistance to all attacks. Does a faster quantum algorithm break the exchange above? Ask two questions. How fast does the work grow as the problem gets bigger? How much work would it take at the size we actually use? An asymptotic result can answer the first question and leave the second open.
- _(honesty, index.html)_ Real. Every byte on this page comes from a published implementation of a published standard: ML-KEM-768 from FIPS 203, and X25519 from RFC 7748. Nothing is simulated, approximated or drawn to look right. Checked. The ML-KEM-768 figures are checked against NIST's published ACVP test vectors and the X25519 ones against RFC 7748's own worked example, with the difference between those two kinds of evidence written down in the repository rather than blurred together. Deliberately left out. How ML-KEM works inside. This page is the door, not the building, and the maths underneath is a lab of its own: Lattice Gentle builds up the lattice problem by hand, from nothing.

**README — What Can Go Wrong**:

```text
Three real failure modes, two of them visible on the page.

- **A changed ciphertext can still return a secret.** FIPS 203 §7.3 requires an ML-KEM-768
  ciphertext to be exactly 1,088 bytes. Truncating or extending it fails input validation.
  Changing a byte preserves its length. If the re-encryption check then fails, *implicit
  rejection* returns a secret derived from the received ciphertext and a per-key rejection value. The caller gets 32 perfectly
  well-formed bytes that are simply not the other side's 32 bytes. Software that treats "no
  exception" as "the exchange worked" is silently broken. **Exhibit 4.** NIST's own published
  vectors say so too: five of the ten ML-KEM-768 decapsulation test cases are marked
  `"modified ciphertext"` and every one of them has an expected shared secret rather than an
  expected failure.

- **A KEM proves nothing about who is on the other end.** Running ML-KEM establishes a shared
  secret with *whoever owns the key you were given*. Authentication is a separate problem solved
  by a separate primitive — something signs the key, or a transcript binds it to an identity.
  **Exhibit 5**, where every check passes and the peer is still unproven. A reader who leaves
  thinking "post-quantum" means "safe" has been taught wrongly.

- **The sizes break things that are not cryptography.** 1,184-byte keys and 1,088-byte
  ciphertexts do not fit where 32-byte ones did: single-packet handshakes, fixed-width database
  columns, QR codes, embedded buffers. A hybrid exchange adds more bytes, so it makes these
  deployment constraints more important. See
  [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/) and
  [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/).
```

**Claims tested** (e2e/claims.spec.ts, 46 test(s)):

- `the two exchanges` — e2e/claims.spec.ts:86
- `panel 1 concludes what the two secrets it printed actually show` — e2e/claims.spec.ts:87
    - :94 `toBe` expected `dev` _(expression)_
- `panel 2 concludes what the two secrets it printed actually show` — e2e/claims.spec.ts:103
    - :106 `toBe` expected `dev` _(expression)_
- `the two panels agree on the one thing that did not change` — e2e/claims.spec.ts:115
    - :123 `toBe` expected `sizeOf(pq)` _(expression)_
- `the size comparison` — e2e/claims.spec.ts:127
- `the growth factor is the quotient of the two totals on screen` — e2e/claims.spec.ts:128
    - :140 `toBe` expected `35.5` _(literal)_
- `the two bars are drawn to the scale of the numbers beside them` — e2e/claims.spec.ts:156
    - :170 `toHaveLength` expected `2` _(literal)_
    - :176 `expect` expected _no expected value_ _(none)_
- `the agreed secret is kept out of the transmitted-bytes comparison` — e2e/claims.spec.ts:190
    - :198 `toEqual` expected `['classical-Dev', 'classical-Rae', 'pq-Dev', 'pq-Rae']` _(expression)_
    - :199 `toHaveText` expected `'32 bytes'` _(literal)_
    - :203 `expect` expected _no expected value_ _(none)_
- `the four wire rows sum to the two totals beside them` — e2e/claims.spec.ts:206
    - :218 `toBe` expected _no expected value_ _(none)_
    - :221 `toBe` expected _no expected value_ _(none)_
- `every byte count in words matches the machine value beside it` — e2e/claims.spec.ts:226
    - :232 `toBe` expected `4` _(literal)_
    - :235 `toBe` expected `Number(attr)` _(expression)_
- `breaking one byte` — e2e/claims.spec.ts:240
- `the lesson distinguishes a one-byte change from a length error` — e2e/claims.spec.ts:241
    - :244 `toContainText` expected `'1,088 bytes'` _(literal)_
    - :245 `toContainText` expected `'32-byte fallback secret'` _(literal)_
    - :246 `toContainText` expected `'truncated or extended box fails'` _(literal)_
- `the untouched state says nothing has changed and the secrets match` — e2e/claims.spec.ts:249
    - :257 `toHaveText` expected `'Yes — all 32 bytes.'` _(literal)_
    - :258 `toHaveText` expected `'Nothing has been opened yet.'` _(literal)_
- `changing one byte leaves two different secrets and no reported failure` — e2e/claims.spec.ts:261
    - :272 `toBe` expected `1` _(literal)_
    - :273 `toBe` expected `1` _(literal)_
    - :274 `toBe` expected `dev[0]` _(expression)_
    - :279 `toHaveText` expected `'No — they differ.'` _(literal)_
    - :280 `toHaveText` expected _no expected value_ _(none)_
- `activating the control by keyboard leaves focus on it` — e2e/claims.spec.ts:291
    - :300 `toHaveAttribute` expected `'data-tone', 'trap'` _(expression)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :302 `toHaveAttribute` expected `'data-mode', 'restore'` _(expression)_
    - :305 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :307 `toHaveAttribute` expected `'data-mode', 'break'` _(expression)_
- `the verdict live region is the same element across every state` — e2e/claims.spec.ts:310
    - :330 `toBe` expected `true` _(expression)_
- `re-running panel 2 retires the broken result and says it was retired` — e2e/claims.spec.ts:333
    - :336 `toHaveAttribute` expected `'data-tone', 'trap'` _(expression)_
- `re-running panel 1 does NOT retire a fresh broken result` — e2e/claims.spec.ts:349
    - :358 `toHaveAttribute` expected `'data-run', '2'` _(expression)_
    - :363 `toBe` expected `before` _(expression)_
- `the negative claim — what ML-KEM does not buy (§4.1d)` — e2e/claims.spec.ts:367
- `the fixture is reachable, and in it every check the page makes reports success` — e2e/claims.spec.ts:371
    - :378 `toHaveAttribute` expected `'data-owner', 'mal'` _(expression)_
    - :386 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :396 `toHaveCount` expected `3` _(literal)_
    - :397 `toHaveClass` expected `/who-absent/` _(regex)_
    - :398 `toContainText` expected _no expected value_ _(none)_
    - :404 `toBe` expected `mal` _(expression)_
- `the limitation is on screen in that state, not in the README` — e2e/claims.spec.ts:407
    - :415 `toBeVisible` expected _no expected value_ _(none)_
    - :416 `toContainText` expected `NEGATIVE_CLAIM` _(expression)_
    - :417 `toContainText` expected `'an exchange is not an introduction'` _(literal)_
    - :418 `expect` expected _no expected value_ _(none)_
- `with the honest key the same exchange reaches the person it names` — e2e/claims.spec.ts:430
- `re-selecting the owner already chosen does not re-run the exchange` — e2e/claims.spec.ts:442
    - :450 `toHaveAttribute` expected _no expected value_ _(none)_
- `the brief's hard rules, as tests` — e2e/claims.spec.ts:457
- `no sentence on the page calls post-quantum cryptography stronger` — e2e/claims.spec.ts:458
    - :472 `toEqual` expected `[]` _(expression)_
    - :473 `expect` expected _no expected value_ _(none)_
    - :481 `toMatch` expected `/\bstrong/i` _(regex)_
- `the hidden maths words appear only in the one sentence pointing at Lattice Gentle` — e2e/claims.spec.ts:485
    - :497 `toBe` expected `false` _(expression)_
    - :503 `toBe` expected `1` _(literal)_
    - :504 `expect` expected _no expected value_ _(none)_
    - :507 `expect` expected _no expected value_ _(none)_
- `the page does not blame the size for why deployments run both exchanges` — e2e/claims.spec.ts:512
    - :523 `toContainText` expected `'if at least one exchange remains secure against the attacker'` _(literal)_
    - :524 `toContainText` expected `'the protocol combines the secrets in a way that preserves that protection'` _(literal)_
    - :525 `toContainText` expected `'X25519 alone cannot protect against a sufficiently capable quantum attacker'` _(literal)_
    - :526 `toContainText` expected `'Running both costs extra bytes'` _(literal)_
- `the harvest story records the encrypted bytes, not only the public values` — e2e/claims.spec.ts:529
    - :537 `toContainText` expected `'the encrypted bytes of everything you said'` _(literal)_
    - :538 `toContainText` expected `'use that secret to decrypt the conversation they already have'` _(literal)_
- `the page says PQC runs on ordinary computers` — e2e/claims.spec.ts:541
    - :547 `toContainText` expected `'PQC is post-quantum cryptography'` _(literal)_
    - :548 `toContainText` expected `'runs on ordinary computers'` _(literal)_
    - :549 `toContainText` expected `'not the machine it needs'` _(literal)_
- `the quantum claim is scoped to a machine large enough, not to all of them` — e2e/claims.spec.ts:552
    - :558 `expect` expected _no expected value_ _(none)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :561 `expect` expected _no expected value_ _(none)_
    - :562 `expect` expected _no expected value_ _(none)_
    - :563 `expect` expected _no expected value_ _(none)_
    - :564 `expect` expected _no expected value_ _(none)_
    - :565 `toMatch` expected `/computer that does not exist yet/i` _(regex)_
- `the page says what is real, what is not shown, and what it does not prove` — e2e/claims.spec.ts:568
    - :573 `toBeVisible` expected _no expected value_ _(none)_
    - :574 `toContainText` expected `'This is a teaching demo, not production cryptography'` _(literal)_
    - :579 `toContainText` expected `"NIST's\npublished ACVP test vectors"` _(literal)_
    - :580 `toContainText` expected `'RFC 7748'` _(literal)_
    - :581 `toContainText` expected `'Nothing here breaks X25519'` _(literal)_
    - :582 `toContainText` expected `'nothing here runs a quantum algorithm'` _(literal)_
- `the prediction prompts` — e2e/claims.spec.ts:586
- `both arrive with nothing guessed and nothing graded` — e2e/claims.spec.ts:587
    - :591 `toHaveCount` expected `0` _(literal)_
- `panel 3 grades against the facts it printed, not against an answer key` — e2e/claims.spec.ts:605
    - :624 `toBe` expected `'differ'` _(literal)_
- `panel 3 marks the two misconceptions wrong, and quotes what really happened` — e2e/claims.spec.ts:635
- `panel 4 marks "something will warn me" wrong, because nothing can` — e2e/claims.spec.ts:655
    - :662 `toContainText` expected _no expected value_ _(none)_
- `a changed guess re-grades against the same run` — e2e/claims.spec.ts:676
    - :683 `toHaveAttribute` expected _no expected value_ _(none)_
    - :689 `toHaveAttribute` expected _no expected value_ _(none)_
    - :695 `toBe` expected _no expected value_ _(none)_
- `the harvest strip` — e2e/claims.spec.ts:701
- `is labelled an illustration, and says no computation is running` — e2e/claims.spec.ts:702
    - :705 `toBeVisible` expected _no expected value_ _(none)_
    - :706 `toContainText` expected `'An illustration, not a computation'` _(literal)_
    - :707 `toContainText` expected `'no arrival date is being predicted'` _(literal)_
    - :711 `toMatch` expected `/\b20[2-9][0-9]\b/` _(regex)_
    - :714 `expect` expected _no expected value_ _(none)_
- `its one number is the measured one from panel 1` — e2e/claims.spec.ts:717
    - :722 `toHaveText` expected `total.trim()` _(expression)_
    - :725 `toHaveText` expected `after.trim()` _(expression)_
- `records both halves of what an observer needs` — e2e/claims.spec.ts:728
    - :733 `toContainText` expected `'the encrypted bytes of everything said afterwards'` _(literal)_
    - :734 `toContainText` expected `'Both halves matter'` _(literal)_
- `the disclosure boundary` — e2e/claims.spec.ts:738
- `the disclosures ship shut, and open through a real summary` — e2e/claims.spec.ts:739
    - :743 `expect` expected _no expected value_ _(none)_
    - :744 `toHaveCount` expected `0` _(literal)_
    - :748 `toHaveCount` expected `1` _(literal)_
- `nothing load-bearing is hidden behind a disclosure` — e2e/claims.spec.ts:751
    - :766 `toHaveCount` expected `1` _(literal)_
    - :767 `toBeVisible` expected _no expected value_ _(none)_
    - :768 `expect` expected _no expected value_ _(none)_
    - :774 `toContainText` expected `'Quantum computers exist'` _(literal)_
    - :775 `expect` expected _no expected value_ _(none)_
- `structural probes the a11y gate cannot answer` — e2e/claims.spec.ts:783
- `nothing paints while the code believes it is hidden` — e2e/claims.spec.ts:784
    - :802 `toEqual` expected `[]` _(expression)_
    - :803 `toHaveCount` expected `0` _(literal)_

**Mutation records** (1 file(s)):

- `e2e/verdict-mutations.json` (19964 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 30095 bytes):

```markdown
**[Live demo](https://systemslibrarian.github.io/crypto-lab-what-is-pqc/)** · the Crypto Lab
suite's way in to post-quantum cryptography, for someone who has never met any.
```

Full README: https://github.com/systemslibrarian/crypto-lab-what-is-pqc/blob/HEAD/README.md

---

## Rank Metric

- **slug**: `crypto-lab-rank-metric`
- **repo**: https://github.com/systemslibrarian/crypto-lab-rank-metric
- **live**: https://systemslibrarian.github.io/crypto-lab-rank-metric/
- **commit_sha**: `f60f0b31a1f1f49b283f7a6f89b848e5b2ed628e` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: var(--cyan)
- **MISSING FIELDS**: verification, limitations

**Name (H1)**: Rank Metric Lab  — _read from index.html_

**Subtitle**: Rank-metric codes · Gabidulin [4, 2, 3] · GF(16)  — _read from index.html_

**Description**: Turn extension-field symbols into a binary matrix, measure rank, and test the exact decoding boundary of a small Gabidulin code.  — _read from index.html_

**Why it matters**: Rank-metric codes can give post-quantum encryption smaller public keys, and Gabidulin codes sit inside GPT, Faure–Loidreau and RQC. A code's distance guarantee is not a security proof: published attacks recover Faure–Loidreau keys, and NIST IR 8309 records that RQC's Round-2 parameter sets were reduced below 128-bit security. Knowing exactly what the code promises, and where its decoder stops, is how you read those results.  — _read from index.html_

**Card copy**: Turn GF(16)⁴ vectors into binary matrices, compare Hamming and rank weight, exhaust a [4,2,3] Gabidulin code, then run radius-one correction, refusal, miscorrection and every rank-two error.

**Chips**: Rank Metric · Gabidulin Code · GF(16) · MRD Code

**Implements**: Gabidulin code `src/main.ts:15`

**Attacks shown**: _none derived_

**References**: Classic McEliece, HQC, SHA-256

**Standards body**: _none_

**Implementation**: local TypeScript GF(2^4), binary-matrix rank and exhaustive Gabidulin-code teaching implementation

**Spec citations, exactly as written**:

- `10.1007/3-540-46416-6_41` — first seen README.md:101 (2×)
- `10.1007/978-3-030-45727-3_3` — first seen README.md:104 (2×)
- `10.1007/s00145-007-9003-9` — first seen README.md:102 (2×)
- `10.1007/s10623-017-0402-0` — first seen README.md:103 (2×)
- `10.1016/0097-3165(78` — first seen README.md:100 (2×)
- `10.1561/0100000119` — first seen README.md:106 (2×)
- `10.6028/NIST.IR.8309` — first seen README.md:105 (2×)
- `arXiv:1606.07760` — first seen README.md:62 (4×)
- `doi.org/10.1007/3-540-46416-6_41` — first seen README.md:101 (2×)
- `doi.org/10.1007/978-3-030-45727-3_3` — first seen README.md:104 (2×)
- `doi.org/10.1007/978-3-030-71522-9_388` — first seen README.md:68 (2×)
- `doi.org/10.1007/s00145-007-9003-9` — first seen README.md:102 (2×)
- `doi.org/10.1007/s10623-017-0402-0` — first seen README.md:103 (2×)
- `doi.org/10.1016/0097-3165(78` — first seen README.md:100 (2×)
- `doi.org/10.1561/0100000119` — first seen README.md:106 (2×)
- `doi.org/10.6028/NIST.IR.8309` — first seen README.md:65 (4×)
- `EUROCRYPT 2020` — first seen README.md:104 (2×)
- `NIST IR 8309` — first seen README.md:65 (8×)

**Claims tested** (e2e/claims.spec.ts, 6 test(s)):

- `the page labels its exact construction and non-cryptosystem boundary` — e2e/claims.spec.ts:52
    - :53 `toHaveTitle` expected `"Rank Metric Lab · Crypto Lab"` _(literal)_
    - :54 `toHaveAttribute` expected `"data-theme", "dark"` _(expression)_
    - :55 `toBeVisible` expected _no expected value_ _(none)_
    - :56 `toBeVisible` expected _no expected value_ _(none)_
    - :57 `toHaveAttribute` expected `"data-evaluation-vector", "1,2,4,8"` _(expression)_
    - :58 `toBeVisible` expected _no expected value_ _(none)_
- `the metric panel recomputes the binary matrix and retires stale output` — e2e/claims.spec.ts:61
    - :62 `toBe` expected `1` _(literal)_
    - :63 `toHaveAttribute` expected `"data-value", "4"` _(expression)_
    - :64 `toHaveAttribute` expected `"data-value", "1"` _(expression)_
    - :65 `toEqual` expected `[` _(expression)_
    - :75 `toHaveAttribute` expected `"data-status", "stale"` _(expression)_
    - :76 `toBeVisible` expected _no expected value_ _(none)_
    - :77 `toBeHidden` expected _no expected value_ _(none)_
    - :78 `toBeHidden` expected _no expected value_ _(none)_
    - :80 `toHaveAttribute` expected `"data-status", "current"` _(expression)_
    - :81 `toHaveAttribute` expected `"data-value", "4"` _(expression)_
    - :82 `toHaveAttribute` expected `"data-value", "4"` _(expression)_
    - :83 `toBeVisible` expected _no expected value_ _(none)_
    - :84 `toBe` expected `4` _(literal)_
    - :85 `toEqual` expected `[` _(expression)_
- `the full code census and generator matrix agree with an independent encoder` — e2e/claims.spec.ts:93
    - :105 `toBe` expected `256` _(literal)_
    - :106 `toEqual` expected `{ 0: 1, 3: 225, 4: 30 }` _(expression)_
    - :115 `toEqual` expected `[encode([1, 0]), encode([0, 1])]` _(expression)_
    - :116 `toHaveAttribute` expected `"data-total", "256"` _(expression)_
    - :117 `toHaveAttribute` expected `"data-distinct", "256"` _(expression)_
    - :118 `toHaveAttribute` expected `"data-rank3", "225"` _(expression)_
    - :119 `toHaveAttribute` expected `"data-rank4", "30"` _(expression)_
    - :120 `toHaveAttribute` expected `"data-value", "3"` _(expression)_
    - :121 `toHaveAttribute` expected `"data-holds", "true"` _(expression)_
- `the three decoder outcomes come from the selected message and actual errors` — e2e/claims.spec.ts:124
    - :129 `toHaveAttribute` expected `"data-status", "stale"` _(expression)_
    - :134 `toEqual` expected `{ message: [5, 9], distance: 1 }` _(expression)_
    - :135 `toHaveAttribute` expected `"data-outcome", "correct"` _(expression)_
    - :136 `toHaveAttribute` expected _no expected value_ _(none)_
    - :140 `toHaveAttribute` expected _no expected value_ _(none)_
    - :144 `toHaveAttribute` expected `"data-raw", "5,9"` _(expression)_
    - :146 `toBeVisible` expected _no expected value_ _(none)_
    - :148 `toBeHidden` expected _no expected value_ _(none)_
    - :149 `toHaveAttribute` expected `"data-status", "stale"` _(expression)_
    - :151 `toBeVisible` expected _no expected value_ _(none)_
    - :152 `toHaveAttribute` expected `"data-distance", /.+/` _(expression)_
    - :154 `expect` expected _no expected value_ _(none)_
    - :155 `toHaveAttribute` expected `"data-outcome", "refused"` _(expression)_
    - :156 `toHaveAttribute` expected `"data-raw", /.+/` _(expression)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :163 `toEqual` expected `[5, 9]` _(expression)_
    - :164 `toHaveAttribute` expected `"data-outcome", "miscorrected"` _(expression)_
    - :165 `toHaveAttribute` expected _no expected value_ _(none)_
    - :169 `toBeVisible` expected _no expected value_ _(none)_
    - :170 `toContainText` expected _no expected value_ _(none)_
- `the complete rank-two browser census reports the finite result` — e2e/claims.spec.ts:175
    - :179 `toHaveAttribute` expected `"data-status", "complete", { timeout: 45_000 }` _(expression)_
    - :180 `toHaveAttribute` expected `"data-total", "7350"` _(expression)_
    - :181 `toHaveAttribute` expected `"data-refused", "1050"` _(expression)_
    - :182 `toHaveAttribute` expected `"data-miscorrected", "6300"` _(expression)_
    - :183 `toHaveAttribute` expected `"data-correct", "0"` _(expression)_
    - :184 `toContainText` expected `"not a cryptosystem failure rate"` _(literal)_
- `the family and source boundaries remain explicit` — e2e/claims.spec.ts:187
    - :189 `toContainText` expected `"No encryption, KEM, security reduction"` _(literal)_
    - :190 `toContainText` expected _no expected value_ _(none)_
    - :193 `toContainText` expected `"did not advance"` _(literal)_
    - :194 `toContainText` expected `"Hamming-metric constructions"` _(literal)_
    - :195 `toHaveAttribute` expected _no expected value_ _(none)_
    - :199 `toHaveAttribute` expected _no expected value_ _(none)_
    - :203 `toHaveAttribute` expected _no expected value_ _(none)_

**Mutation records** (1 file(s)):

- `scripts/claim-mutations.mjs` (7678 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 9457 bytes):

```markdown
## What It Is

Rank Metric Lab is an executable lesson about distance in extension-field vectors and one bounded
Gabidulin code. It expands `GF(16)^4` vectors into binary matrices so the same input can have
visibly different Hamming and rank weights. It constructs every word of a `[4,2,3]`
maximum-rank-distance code and decodes by an exhaustive radius-one search. It also runs correct,
refusal, and miscorrection cases so behavior beyond the guaranteed radius is not mistaken for
guaranteed detection. The implementation is code mathematics, not an encryption scheme, KEM,
approved parameter set, or deployable decoder.

**Live Demo:** <https://systemslibrarian.github.io/crypto-lab-rank-metric/>
```

Full README: https://github.com/systemslibrarian/crypto-lab-rank-metric/blob/HEAD/README.md

---

## Quantum Link

- **slug**: `crypto-lab-quantum-link`
- **repo**: https://github.com/systemslibrarian/crypto-lab-quantum-link
- **live**: https://systemslibrarian.github.io/crypto-lab-quantum-link/
- **commit_sha**: `823c309d1ff1352e426f306e88d8663ecefda338` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | KEY EXCHANGE  ·  **level**: intermediate  ·  **--accent**: #65e6c6
- **MISSING FIELDS**: verification

**Name (H1)**: Quantum Link  — _read from index.html_

**Subtitle**: BB84 · Eve · Finite keys  — _read from index.html_

**Description**: The error rate alone cannot tell ordinary noise from Eve. Compare identical-looking links, then see why Alice and Bob charge every error to Eve and shorten the key.  — _read from index.html_

**Why it matters**: Noise and intercept-resend can produce the same observations. The finite-key bound does not identify Eve; it conservatively limits what she can know while finite samples and public reconciliation spend information.  — _read from index.html_

**Card copy**: Follow simulated BB84 photons from measurement to a delivered message. Compare an eavesdropper with ordinary noise, correct the errors, and see how short the key must become before it is safe to use.

**Chips**: BB84 · Intercept-Resend · Cascade · Finite-Key Bound

**Implements**: BB84 `src/engine.ts:149`, One-time pad `engine.mjs:271`, Toeplitz extractor `engine.mjs:211`

**Attacks shown**: _none derived_

**References**: E91

**Standards body**: _none_

**Implementation**: local TypeScript and JavaScript classical simulation of BB84 with intercept-resend, Cascade, universal-hash confirmation, Toeplitz extraction, a finite-key bound and one-time-pad XOR; no quantum hardware and no real secrecy

**Spec citations, exactly as written**:

- `10.1038/ncomms1631` — first seen README.md:87 (3×)
- `10.1103/PhysRevApplied.20.064040` — first seen README.md:86 (2×)
- `10.1117/12.664114` — first seen README.md:88 (2×)
- `10.26421/qic15.5-6-6` — first seen README.md:85 (2×)
- `arXiv:1407.3257` — first seen src/engine.ts:164 (1×)
- `doi.org/10.1038/ncomms1631` — first seen README.md:87 (4×)
- `doi.org/10.1103/PhysRevApplied.20.064040` — first seen README.md:86 (2×)
- `doi.org/10.1117/12.664114` — first seen README.md:88 (2×)
- `doi.org/10.26421/qic15.5-6-6` — first seen README.md:85 (2×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Public replay seeds reproduce every simulated bit. This is a classical teaching model, not production cryptography or a source of secret keys.
- _(scope-note, index.html)_ Even if the model permits output, a public replay seed makes every teaching key reproducible. Successful checks here do not establish real secrecy.
- _(scope-note, index.html)_ Every click uses fresh system randomness and independent per-link streams, not the public experiment seed. Replay seeds enter the exported report only after the reveal.
- _(scope-note, index.html)_ Alice and Bob still charge every observed error to Eve. The model’s finite-key bound limits what she can know; it never claims that she knows nothing about the final key. A successful shortened key has already paid for that conservative allowance.
- _(scope-note, index.html)_ This XOR demonstration does not add message authentication. Its public-seed teaching pad is reproducible and provides no real confidentiality.

**README — What Can Go Wrong**:

```text
- **Missing basis observations:** output is refused if either precommitted quota is not reached. Zero test bits never become a zero-error estimate.
- **Excessive observed errors:** the X-test error fraction must pass the tolerance chosen before transmission. The tolerance is not replaced by the measured rate.
- **Reconciliation exceeds its cap:** no further parity is announced and no key is released.
- **Confirmation disagreement:** independent universal-hash tags must agree before extraction.
- **Zero numerical budget:** negative bounds are clipped to zero. There is no raw-key fallback.
- **Insufficient unused pad:** the message is refused atomically and consumes no bits.
- **Changed settings:** prior runs, output keys, and message results are retired. An unchanged input event preserves a current result.
- **Public seed:** even a successful run produces reproducible teaching material, not confidential key bits.
- **Unimplemented authentication:** the XOR exercise itself provides no message authentication; the protocol assumes authenticated public discussion. Flipping one ciphertext bit changes Bob’s plaintext without failing key-agreement, pad-length or decryption checks.

See [accuracy findings](docs/accuracy-findings.md) for the paper-to-code mapping and numerical corrections, and [the handoff](docs/HANDOFF.md) for the delivered scope and verification record.
```

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `the first screen exposes starting actions, manual choices and reviewed reading` — e2e/claims.spec.ts:13
    - :15 `toHaveText` expected `'Send one photon'` _(literal)_
    - :16 `toHaveText` expected `'Run planned block'` _(literal)_
    - :18 `toBeVisible` expected _no expected value_ _(none)_
    - :20 `toHaveText` expected `'No photon selected'` _(literal)_
    - :21 `toHaveText` expected `'No delivered message yet'` _(literal)_
    - :22 `toBe` expected `0` _(literal)_
    - :24 `toBeVisible` expected _no expected value_ _(none)_
    - :25 `toHaveText` expected `'Further reading'` _(literal)_
    - :26 `toBe` expected `true` _(expression)_
    - :30 `toEqual` expected `[` _(expression)_
- `the quick batch action starts a paused batch and selects its settings stage` — e2e/claims.spec.ts:38
    - :41 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :42 `toBeVisible` expected _no expected value_ _(none)_
    - :43 `toBeEnabled` expected _no expected value_ _(none)_
    - :44 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :45 `toContainText` expected `/Batch acquired|paused/i` _(regex)_
- `a manual photon replaces both bench and record without changing batch evidence` — e2e/claims.spec.ts:48
    - :51 `toContainText` expected `/Batch acquired/i` _(regex)_
    - :52 `toHaveText` expected `'1'` _(literal)_
    - :66 `toHaveText` expected `/Manual example/i` _(regex)_
    - :68 `toContainText` expected `'0'` _(literal)_
    - :69 `toContainText` expected `'Z'` _(literal)_
    - :70 `toContainText` expected `'X'` _(literal)_
    - :72 `toContainText` expected `/Batch pulse/i` _(regex)_
    - :73 `toEqual` expected `before` _(expression)_
- `batch completion advertises reconciliation readiness and names where confirmation happens` — e2e/claims.spec.ts:76
    - :81 `toContainText` expected `/ready/i` _(regex)_
    - :82 `toContainText` expected `/Complete a batch/i` _(regex)_
    - :83 `toBeEnabled` expected _no expected value_ _(none)_
    - :85 `toContainText` expected `/confirm/i` _(regex)_
    - :86 `toContainText` expected `/Distill teaching key/i` _(regex)_
    - :88 `toContainText` expected `/confirmation hash is performed when you select Distill teaching key/i` _(regex)_
- `the displayed finite budget matches an independent fixed-plan numerical fixture` — e2e/claims.spec.ts:91
    - :99 `toEqual` expected `{ n: 7372, k: 7372, leak: 2102 }` _(expression)_
    - :111 `toBeCloseTo` expected `0.06422429797390616, 13` _(expression)_
    - :112 `toBeCloseTo` expected `2135.880348247202, 9` _(expression)_
    - :113 `toBe` expected `Math.max(0, Math.floor(raw))` _(expression)_
    - :114 `toBe` expected `2135` _(literal)_
    - :118 `toBe` expected `0` _(literal)_
    - :119 `toBeDisabled` expected _no expected value_ _(none)_
    - :123 `toBe` expected `0` _(literal)_
- `a successful extraction still visibly disclaims secrecy of public-seed output` — e2e/claims.spec.ts:126
    - :128 `toBe` expected `2135` _(literal)_
    - :131 `toBe` expected `2135` _(literal)_
    - :135 `toHaveText` expected `'GOD IS LOVE'` _(literal)_
    - :148 `toBe` expected `2135` _(literal)_
    - :151 `toHaveText` expected `firstPreview` _(expression)_
    - :154 `toHaveText` expected `'GOD IS LOVE'` _(literal)_
    - :155 `toHaveText` expected `firstCiphertext` _(expression)_
    - :156 `toBe` expected `2047` _(literal)_
    - :160 `toEqual` expected `[]` _(expression)_
    - :164 `toBeVisible` expected _no expected value_ _(none)_
    - :165 `toContainText` expected `/public replay seed/i` _(regex)_
    - :166 `toContainText` expected `/do not establish real secrecy/i` _(regex)_
    - :168 `toContainText` expected `/provides no real confidentiality/i` _(regex)_
- `flipping one ciphertext bit delivers altered plaintext while every delivery check still passes` — e2e/claims.spec.ts:171
    - :174 `toHaveText` expected `'DELIVERED, UNALTERED'` _(literal)_
    - :175 `toHaveText` expected `'GOD IS LOVE'` _(literal)_
    - :178 `toHaveText` expected `passingChecks` _(expression)_
    - :179 `toBeEnabled` expected _no expected value_ _(none)_
    - :182 `toHaveText` expected `originalCiphertext` _(expression)_
    - :184 `toHaveText` expected `'FOD IS LOVE'` _(literal)_
    - :185 `toHaveText` expected `passingChecks` _(expression)_
    - :186 `toHaveText` expected `'DELIVERED, AND ALTERED'` _(literal)_
    - :187 `toBeVisible` expected _no expected value_ _(none)_
    - :188 `toContainText` expected `'This one-time pad does not detect changes.'` _(literal)_
    - :189 `toContainText` expected `'Every check it performs still passes because none checks integrity.'` _(literal)_
    - :190 `toBeDisabled` expected _no expected value_ _(none)_
- `unchanged controls preserve evidence while real changes retire it with an explanation` — e2e/claims.spec.ts:193
    - :203 `toBe` expected `before` _(expression)_
    - :204 `toHaveText` expected `'GOD IS LOVE'` _(literal)_
    - :209 `toBe` expected `0` _(literal)_
    - :210 `toContainText` expected `/(?:settings|inputs).*changed|changed.*(?:settings|inputs)/i` _(regex)_
    - :211 `toHaveText` expected `'GOD IS LOVE'` _(literal)_
    - :213 `toBeDisabled` expected _no expected value_ _(none)_
    - :215 `toBeDisabled` expected _no expected value_ _(none)_
- `understanding milestones require correct answers rather than running an experiment` — e2e/claims.spec.ts:218
    - :223 `toHaveAttribute` expected `'data-complete', 'false'` _(expression)_
    - :229 `toHaveAttribute` expected `'data-complete', 'false'` _(expression)_
    - :232 `toHaveAttribute` expected `'data-complete', 'true'` _(expression)_
    - :238 `toHaveAttribute` expected `'data-complete', 'false'` _(expression)_
    - :241 `toHaveAttribute` expected `'data-complete', 'true'` _(expression)_
    - :244 `toBeHidden` expected _no expected value_ _(none)_
    - :247 `toHaveAttribute` expected `'data-complete', 'false'` _(expression)_
    - :248 `toBeVisible` expected _no expected value_ _(none)_
    - :251 `toHaveAttribute` expected `'data-complete', 'true'` _(expression)_
    - :252 `toHaveAttribute` expected `'data-complete', 'false'` _(expression)_
- `all-stages view is opt-in and hidden panels return to being genuinely hidden` — e2e/claims.spec.ts:255
    - :258 `toHaveCount` expected `1` _(literal)_
    - :260 `toHaveCount` expected `8` _(literal)_
    - :262 `toHaveCount` expected `1` _(literal)_
    - :263 `toBeVisible` expected _no expected value_ _(none)_
    - :265 `toBeHidden` expected _no expected value_ _(none)_
    - :267 `toBeHidden` expected _no expected value_ _(none)_
- `with all stages shown, choosing a stage brings that stage into view` — e2e/claims.spec.ts:270
    - :274 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
- `the larger-block suggestion names the sizes it filled in, and brings that stage into view` — e2e/claims.spec.ts:280
    - :286 `toBeVisible` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :291 `toContainText` expected `'n = ${n.toLocaleString('en-US')}, k = ${k.toLocaleString('en-US')}.'` _(expression)_
    - :292 `expect` expected _no expected value_ _(none)_
- `sample count, mismatches, QBER and Wilson interval agree across UI and exported data` — e2e/claims.spec.ts:295
    - :305 `expect` expected _no expected value_ _(none)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :307 `expect` expected _no expected value_ _(none)_
    - :308 `toBe` expected `await numeric(page, '#count-sampled')` _(expression)_
    - :309 `toBe` expected `await numeric(page, '#count-mismatches')` _(expression)_
    - :311 `toBeCloseTo` expected `p, 12` _(expression)_
    - :323 `toHaveLength` expected `1` _(literal)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :326 `toHaveLength` expected `2` _(literal)_
    - :328 `expect` expected _no expected value_ _(none)_
- `a normal noisy run that exceeds Q names that cause rather than claiming missing statistics` — e2e/claims.spec.ts:332
    - :337 `toContainText` expected `'%'` _(literal)_
    - :338 `toContainText` expected `/exceed|abort|tolerance/i` _(regex)_
    - :339 `toContainText` expected `/insufficient statistics/i` _(regex)_
    - :341 `toBeDisabled` expected _no expected value_ _(none)_
    - :343 `toContainText` expected `/QBER|tolerance|test.*error/i` _(regex)_
    - :344 `toBeDisabled` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `tools/check-browser-mutations.mjs` (10916 bytes)
- `tools/check-challenge-mutations.mjs` (9171 bytes)
- `tools/check-eve-mutations.mjs` (8422 bytes)
- `tools/check-model-mutations.mjs` (4074 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18105 bytes):

```markdown
## What It Is

An inspectable BB84 teaching lab: prepare and measure a photon, collect separate key and test bases, reconcile actual strings, calculate a finite-block key budget, compare ordinary noise with intercept-resend eavesdropping, consume the resulting teaching pad to deliver a UTF-8 message, and write a Python intercept-resend attack in the Recover Challenge.

This is **not production cryptography**. Quantum measurements and channel behavior are classical simulations. Main-protocol public replay seeds make those bits reproducible; Challenge games instead use fresh cryptographic randomness for measurement practice. No output from either mode is secret. The XOR operations, independent decryption, parity queries, confirmation hashes, Toeplitz multiplication, and numerical budget are actually calculated.

The protocol specializes Tomamichel, Lim, Gisin, and Renner’s finite-key result to ideal single photons, trusted complementary bases, and an assumed authenticated classical channel. It precommits quotas, an abort tolerance, and a disclosure cap. A Wilson interval is displayed separately as descriptive sampling information. The model does not implement physical devices, classical-channel authentication, or a weak coherent source.
```

Full README: https://github.com/systemslibrarian/crypto-lab-quantum-link/blob/HEAD/README.md

---

## Structured vs Unstructured Lattices

- **slug**: `crypto-lab-structured-vs-unstructured-lattices`
- **repo**: https://github.com/systemslibrarian/crypto-lab-structured-vs-unstructured-lattices
- **live**: https://systemslibrarian.github.io/crypto-lab-structured-vs-unstructured-lattices/
- **commit_sha**: `8a9fcf02a79850d32fb29cc913e982d7eceb50eb` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM  ·  **level**: intermediate  ·  **--accent**: #6cdccf
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Structured vs. Unstructured Lattices  — _read from index.html_

**Subtitle**: Module-LWE (ML-KEM) · Plain LWE (FrodoKEM)  — _read from index.html_

**Description**: Turns two small 3D lattices by 120° to show that one lands back on itself and the other does not, then traces that extra symmetry through the polynomial arithmetic. Sources  — _read from index.html_

**Why it matters**: ML-KEM’s structure buys small keys and fast arithmetic. FrodoKEM gives those up so its security does not rest on that extra structure. Choosing between them is a real decision in post-quantum migration.  — _read from index.html_

**Card copy**: Turn two 3D lattices by 120° and see which one lands back on itself. That extra symmetry separates ML-KEM's structured lattices from FrodoKEM's unstructured ones.

**Chips**: 3D Lattices · Polynomial Rings (Toy) · vs. ML-KEM · vs. FrodoKEM

**Implements**: N/A

**Attacks shown**: _none derived_

**References**: AES, FrodoKEM, LWE, ML-KEM, NTRU, Ring-LWE, SHAKE

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/978-3-662-53018-4_6` — first seen README.md:112 (2×)
- `10.1007/s10623-014-9938-4` — first seen README.md:110 (2×)
- `10.1145/2535925` — first seen README.md:109 (2×)
- `10.1145/2976749.2978425` — first seen README.md:111 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:113 (2×)
- `CRYPTO 2016` — first seen README.md:112 (2×)
- `doi.org/10.1007/978-3-662-53018-4_6` — first seen README.md:112 (2×)
- `doi.org/10.1007/s10623-014-9938-4` — first seen README.md:110 (2×)
- `doi.org/10.1145/2535925` — first seen README.md:109 (2×)
- `doi.org/10.1145/2976749.2978425` — first seen README.md:111 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:113 (2×)
- `draft-longa-cfrg-frodokem-04` — first seen README.md:114 (2×)
- `FIPS 203` — first seen README.md:63 (9×)
- `ISO/IEC 18033-2` — first seen README.md:63 (5×)

**README — What Can Go Wrong**:

```text
- **Reading "structured" as "broken".** The extra symmetry is a fact about the lattice. It is not a known attack on ML-KEM.
- **Reading "unstructured" as "random points".** Both panels are full lattices. Only the extra ring pattern is missing from one of them.
- **Mixing up the three rings.** Step 1 uses `x³+1` because it can be drawn, Step 3 uses `x⁴+1` modulo 17, and ML-KEM uses `x^256+1` modulo 3329.
- **Confusing seeds with structure.** Both schemes can expand a matrix from a short seed. That is compression, not a polynomial relation between entries.
```

**Claims tested** (e2e/claims.spec.ts, 11 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:14
    - :14 `toHaveLength` expected `3` _(literal)_
- `the turn result equals a count made from the bases printed on the page` — e2e/claims.spec.ts:35
    - :40 `toBe` expected `26` _(literal)_
    - :41 `toBe` expected `26` _(literal)_
    - :43 `toHaveCount` expected `0` _(literal)_
    - :44 `toHaveText` expected `'Prediction not yet revealed'` _(literal)_
    - :46 `toHaveText` expected `'${countMatches(structured)} / 125 ghost matches'` _(expression)_
    - :47 `toHaveText` expected `'${countMatches(unstructured)} / 125 ghost matches'` _(expression)_
    - :48 `toContainText` expected `'Structured: ${countMatches(structured)}/125'` _(expression)_
    - :49 `toContainText` expected `'Unstructured: ${countMatches(unstructured)}/125'` _(expression)_
- `resetting the turn removes the old result everywhere` — e2e/claims.spec.ts:52
    - :55 `toBeVisible` expected _no expected value_ _(none)_
    - :57 `toHaveCount` expected `0` _(literal)_
    - :58 `toHaveText` expected `['Which lattice will land on itself?', 'Which lattice will land on itself?']` _(expression)_
    - :59 `toHaveText` expected `'Ghost turn reset. Make a new prediction.'` _(literal)_
- `the expanded matrix is the multiplication matrix of the polynomial shown` — e2e/claims.spec.ts:62
    - :68 `toHaveLength` expected `4` _(literal)_
    - :70 `toHaveLength` expected `16` _(literal)_
    - :79 `toEqual` expected `expected` _(expression)_
- `a new example changes the arithmetic and keeps it modulo 17` — e2e/claims.spec.ts:83
    - :90 `toEqual` expected `before` _(expression)_
    - :92 `expect` expected _no expected value_ _(none)_
    - :93 `expect` expected _no expected value_ _(none)_
- `the size table shows the published bytes, and structure is the smaller choice` — e2e/claims.spec.ts:97
    - :107 `toEqual` expected `[1184, 1088, 15632, 15792]` _(expression)_
    - :110 `toBe` expected `(3 * 256 * 12) / 8 + 32` _(expression)_
    - :111 `toBe` expected `(976 * 8 * 16) / 8 + 16` _(expression)_
- `the page says what the symmetry does not show` — e2e/claims.spec.ts:114
    - :116 `toContainText` expected `'Real cryptographic constructions use much higher dimensions'` _(literal)_
    - :118 `toContainText` expected `'not either drawn lattice basis'` _(literal)_
    - :120 `toContainText` expected `'ML-KEM uses x²⁵⁶ + 1'` _(literal)_
    - :122 `toContainText` expected `'This does not imply ML-KEM is broken'` _(literal)_
- `the strip, the step buttons and the count agree at both ends` — e2e/claims.spec.ts:125
    - :127 `toBeDisabled` expected _no expected value_ _(none)_
    - :130 `toHaveAttribute` expected `'data-step', String(step)` _(expression)_
    - :131 `toHaveText` expected `String(step)` _(expression)_
    - :133 `toBeDisabled` expected _no expected value_ _(none)_
- `More detail keeps keyboard focus inside and gives it back` — e2e/claims.spec.ts:136
    - :140 `expect` expected _no expected value_ _(none)_
    - :142 `toBe` expected `true` _(expression)_
    - :144 `toBeHidden` expected _no expected value_ _(none)_
    - :145 `expect` expected _no expected value_ _(none)_
- `the page ends with Further reading, Related demos and the verse, in that order and outside main` — e2e/claims.spec.ts:148
    - :156 `toEqual` expected `[...order.map((o) => o.top)].sort((a, b) => a - b)` _(expression)_
    - :157 `toBe` expected `false` _(expression)_
    - :158 `toHaveCount` expected `1` _(literal)_
    - :160 `toHaveCount` expected `5` _(literal)_
    - :163 `toHaveAttribute` expected `'href', 'https://doi.org/${text.replace(/^doi:/, '')}'` _(expression)_
    - :165 `toHaveCount` expected `5` _(literal)_
- `the Step 3 explanation still plays after the Step 1 turn` — e2e/claims.spec.ts:168
    - :171 `toBeVisible` expected _no expected value_ _(none)_
    - :175 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 11903 bytes):

```markdown
## What It Is

A browser lab on the difference between ML-KEM's Module-LWE and FrodoKEM's plain LWE. Two coordinated 3D views show that both are lattices, and that only the structured one lands back on itself when it is turned by 120°. That turn is multiplication by `−x`, and the later steps follow it into the arithmetic: a general scalar matrix beside a matrix of polynomials that expands into a repeating pattern.

The lab computes lattice membership with exact integer arithmetic and polynomial products in `Z17[x]/(x^4+1)`. It does not implement ML-KEM or FrodoKEM, and it does not attack either one.

**Not production crypto: a teaching model.** Every example is deliberately tiny. Step 4 quotes the real parameter sets' sizes from their specifications.
```

Full README: https://github.com/systemslibrarian/crypto-lab-structured-vs-unstructured-lattices/blob/HEAD/README.md

---

## Structure Lens

- **slug**: `crypto-lab-structure-lens`
- **repo**: https://github.com/systemslibrarian/crypto-lab-structure-lens
- **live**: https://systemslibrarian.github.io/crypto-lab-structure-lens/
- **commit_sha**: `cb5c1adb5e55bb5e69b3d0b515b3cf077964114b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: POST-QUANTUM | ATTACKS  ·  **level**: advanced  ·  **--accent**: #f59e0b
- **MISSING FIELDS**: verification

**Name (H1)**: Structure Lens  — _read from index.html_

**Subtitle**: Structured lattice assumptions · plain LWE, Ring-LWE, Module-LWE, NTRU  — _read from index.html_

**Description**: Build all four families' public matrices from one seed and count the independent numbers in each; then watch what the structure gives back to an attacker — one NTRU key becoming 2n keys of the same length, the norm map halving a problem's dimension, and the subfield attack recovering a toy overstretched key live, with a referee that proves what it found over the integers.  — _read from index.html_

**Why it matters**: Algebraic structure is why a post-quantum key is 800 bytes instead of 15,000. It is also the only thing cryptanalysis has found extra purchase on: every published break in this area exploits the ring, not the lattice. Knowing exactly which results apply, and under what conditions, is the difference between a reasoned parameter choice and a rumour.  — _read from index.html_

**Card copy**: Build LWE, Ring-LWE, Module-LWE and NTRU matrices from one seed and count what repeats. Then run a subfield attack that recovers a toy NTRU key, and see where it stops working.

**Chips**: Ring-LWE (Matrix) · Toy NTRU · Subfield Attack · Exact LLL

**Implements**: NTRU `src/structure/families.ts:79`, SHAKE `src/ring/rand.ts:29`

**Attacks shown**: Lattice reduction `src/attack/subfield.ts:67`

**Comment-only (named in code comments, not executed)**: Falcon `src/reading.ts:8`, LWE `src/structure/comparison.ts:8`, Miller–Rabin `src/attack/subfield.ts:72`, ML-DSA `src/ring/poly.ts:5`, NTT `src/structure/families.ts:20`, Ring-LWE `src/structure/comparison.ts:8`

**References**: Falcon, LWE, ML-DSA, ML-KEM, Miller–Rabin, NTT, Ring-LWE

**Standards body**: NIST

**Implementation**: hand-rolled TypeScript: negacyclic ring arithmetic, toy NTRU key generation and textbook encryption, exact integer LLL and the Albrecht–Bai–Ducas subfield attack; SHAKE128 seed expansion from @noble/hashes

**Spec citations, exactly as written**:

- `10.0000/falcon.spec` — first seen scripts/mutations.mjs:147 (1×)
- `10.1007/978-3-030-92068-5_1` — first seen README.md:181 (2×)
- `10.1007/978-3-319-56620-7_1` — first seen README.md:179 (2×)
- `10.1007/978-3-662-49896-5_20` — first seen README.md:183 (2×)
- `10.1007/978-3-662-53018-4_6` — first seen README.md:177 (2×)
- `10.1145/2535925` — first seen README.md:185 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:187 (2×)
- `ASIACRYPT 2021` — first seen README.md:180 (3×)
- `CRYPTO 2016` — first seen README.md:176 (4×)
- `doi.org/10.1007/978-3-030-92068-5_1` — first seen README.md:181 (1×)
- `doi.org/10.1007/978-3-319-56620-7_1` — first seen README.md:179 (1×)
- `doi.org/10.1007/978-3-662-49896-5_20` — first seen README.md:183 (1×)
- `doi.org/10.1007/978-3-662-53018-4_6` — first seen README.md:177 (1×)
- `doi.org/10.1145/2535925` — first seen README.md:185 (1×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:187 (1×)
- `ePrint 2016/127` — first seen src/attack/subfield.ts:2 (1×)
- `EUROCRYPT 2016` — first seen README.md:183 (2×)
- `EUROCRYPT 2017` — first seen README.md:178 (3×)
- `FIPS 203` — first seen README.md:100 (9×)
- `FIPS 206` — first seen README.md:101 (4×)
- `fips203` — first seen src/reading.ts:55 (5×)
- `ISO/IEC 18033-2` — first seen README.md:102 (4×)

**Stated limitations (page)**:

- _(honesty, src/main.ts)_ What this does and does not show. The key is a ` + `toy the page generated itself, at a degree and modulus chosen to be overstretched on purpose — the regime where ` + `the published attack works. What the referee recovers is a multiple of that toy key and of nothing else: it ` + `proves a·f = b·X and a·g = b·Y exactly over Z, with a small denominator b, before saying anything, and the ` + `message it decrypts is one the page itself encrypted. No deployed scheme runs parameters anywhere near this ` + `regime — Exhibit 4 puts them below the fatigue point.

**README — What it does NOT prove**:

```text
- **It does not show that structured lattices are broken.** Every exposure it names is quoted from a
  published paper and scoped to what that paper claims.
- **It does not establish hardness either.** Absence of ring structure is not a proof; plain LWE
  rests on lattice problems too.
- **It is not a cost model.** "Unusually short" compares a key against the Gaussian heuristic of its
  own lattice, which is a necessary condition for reduction to find it — not an estimate of what
  finding it would cost.
```

**README — What Can Go Wrong**:

```text
- **Reading an Ideal-SVP result as a Ring-LWE break.** The principal-ideal work recovers a short
  generator of a *principal ideal*; its own authors write that it does not appear to affect
  Ring-LWE's foundation. Exhibit 5 states this.
- **Dropping the condition on q.** The overstretched results hold above a threshold in q. Below it
  they say nothing, and the deployed NTRU signature sits below it at both degrees.
- **Reading an asymptotic result as a practical one.** The November 2026 algorithms are
  quasi-polynomial in the rank over Z and grow with the ring degree; the paper states they are not
  practical at ML-KEM and ML-DSA parameters, where some sampling instances have rank over Z above
  2^10400.
- **Mistaking a toy measurement for a result.** Degree 16 is not degree 512.
```

**Claims tested** (e2e/claims.spec.ts, 33 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:27
    - :27 `toBeVisible` expected _no expected value_ _(none)_
- `Exhibit 1 — the grids` — e2e/claims.spec.ts:30
- `the independent count times the reuse of one cell accounts for all 256 cells` — e2e/claims.spec.ts:31
    - :42 `toBe` expected `expected` _(expression)_
    - :48 `toBe` expected `256` _(literal)_
    - :49 `toBe` expected `256` _(literal)_
- `the structured grids really are negacyclic, derived from the rendered numbers alone` — e2e/claims.spec.ts:53
    - :72 `toBe` expected `expectedValue` _(expression)_
    - :84 `toBe` expected `modAt(i - 1, j - 1)` _(expression)_
    - :88 `toBe` expected `false` _(expression)_
- `the compression figure is the quotient of the two numbers beside it` — e2e/claims.spec.ts:91
    - :99 `expect` expected _no expected value_ _(none)_
- `a selected cell marks exactly the cells carrying its number, and says how many` — e2e/claims.spec.ts:103
    - :112 `toBe` expected `marked` _(expression)_
    - :114 `toBe` expected `16` _(literal)_
    - :119 `toBe` expected `columns.length` _(expression)_
- `plain LWE marks only the cell that was clicked` — e2e/claims.spec.ts:122
    - :127 `toBe` expected `1` _(literal)_
- `a fresh seed changes the matrices` — e2e/claims.spec.ts:130
    - :136 `toBe` expected `first` _(expression)_
    - :137 `toEqual` expected `firstCells` _(expression)_
- `Exhibit 2 — rotations` — e2e/claims.spec.ts:141
- `the two printed vectors agree, and they were computed by different routes` — e2e/claims.spec.ts:142
    - :145 `toBeVisible` expected _no expected value_ _(none)_
    - :148 `toBe` expected `rhs` _(expression)_
    - :151 `toHaveLength` expected `16` _(literal)_
- `every rotation has the length the page prints for the original` — e2e/claims.spec.ts:154
    - :157 `toBeVisible` expected _no expected value_ _(none)_
    - :160 `toBeCloseTo` expected `original, 4` _(expression)_
    - :162 `toBeVisible` expected _no expected value_ _(none)_
    - :163 `toBe` expected `32` _(literal)_
    - :164 `toBe` expected `32` _(literal)_
    - :165 `toBe` expected `1` _(literal)_
    - :166 `toBeCloseTo` expected `original, 4` _(expression)_
- `the key is below the Gaussian heuristic the page prints beside it` — e2e/claims.spec.ts:169
    - :172 `toBeVisible` expected _no expected value_ _(none)_
    - :175 `expect` expected _no expected value_ _(none)_
    - :179 `toBeCloseTo` expected `heuristic - key, 0` _(expression)_
- `changing the rotation retires the result and names it; reselecting the same value does not` — e2e/claims.spec.ts:182
    - :185 `toBeVisible` expected _no expected value_ _(none)_
    - :187 `toHaveCount` expected `0` _(literal)_
    - :188 `toBeVisible` expected _no expected value_ _(none)_
    - :190 `toBeVisible` expected _no expected value_ _(none)_
    - :191 `toContainText` expected `'The rotation changed'` _(literal)_
    - :192 `toHaveCount` expected `0` _(literal)_
- `Exhibit 3 — the norm ladder` — e2e/claims.spec.ts:196
- `each row halves the degree and lengthens the key` — e2e/claims.spec.ts:197
    - :200 `toBeVisible` expected _no expected value_ _(none)_
    - :204 `toHaveLength` expected `5` _(literal)_
    - :206 `toBe` expected `Number(rows[i - 1]![1]) / 2` _(expression)_
    - :207 `toBe` expected `Number(rows[i - 1]![2]) / 2` _(expression)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :212 `toBeCloseTo` expected `Number(rows[rows.length - 1]![3]) - Number(rows[0]![3]), 1` _(expression)_
- `the "unusually short" column follows the two numbers beside it` — e2e/claims.spec.ts:215
    - :218 `toBeVisible` expected _no expected value_ _(none)_
    - :225 `toBe` expected `key < heuristic ? '✓ yes' : '✕ no'` _(expression)_
- `too many steps for the degree is refused, and names the cause` — e2e/claims.spec.ts:229
    - :234 `toBeVisible` expected _no expected value_ _(none)_
    - :235 `toContainText` expected `'below 2'` _(literal)_
    - :236 `toHaveCount` expected `0` _(literal)_
- `Exhibit 4 — the fatigue point` — e2e/claims.spec.ts:240
- `the margin is the quotient of the two numbers printed above it` — e2e/claims.spec.ts:241
    - :246 `toBeVisible` expected _no expected value_ _(none)_
    - :250 `toBe` expected `12289` _(literal)_
    - :251 `toBeCloseTo` expected `point / q, 1` _(expression)_
    - :252 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :253 `toContainText` expected `'below the threshold'` _(literal)_
    - :254 `toHaveText` expected `/^[0-9.]+× below the threshold$/` _(regex)_
- `the overstretched instance takes the other branch, and says so` — e2e/claims.spec.ts:258
    - :264 `toBeVisible` expected _no expected value_ _(none)_
    - :265 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :266 `toContainText` expected `'overstretched'` _(literal)_
    - :267 `toHaveText` expected `'≈ 2^190'` _(literal)_
    - :268 `toContainText` expected `'above the threshold'` _(literal)_
    - :270 `toHaveText` expected `/^4\.2 × 10\^50 above the threshold$/` _(regex)_
    - :271 `toContainText` expected `'10^50'` _(literal)_
    - :272 `toContainText` expected `'the key really was recovered'` _(literal)_
    - :276 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
- `the curve rises with the degree and is evaluated, not tabulated` — e2e/claims.spec.ts:279
    - :282 `toBeVisible` expected _no expected value_ _(none)_
    - :286 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :292 `toBeCloseTo` expected `Math.pow(2, 2.484), 0` _(expression)_
- `Exhibit 5 — the quantum results` — e2e/claims.spec.ts:296
- `states what each result does NOT establish, for every family` — e2e/claims.spec.ts:297
    - :300 `toHaveLength` expected `4` _(literal)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :304 `expect` expected _no expected value_ _(none)_
    - :305 `expect` expected _no expected value_ _(none)_
    - :306 `expect` expected _no expected value_ _(none)_
- `the key-size ratio is the quotient of the two byte counts it prints` — e2e/claims.spec.ts:309
    - :312 `toBeVisible` expected _no expected value_ _(none)_
    - :316 `toBeCloseTo` expected `b! / a!, 1` _(expression)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :320 `expect` expected _no expected value_ _(none)_
- `ML-KEM is shown holding the degree fixed while the rank rises` — e2e/claims.spec.ts:323
    - :326 `toBeVisible` expected _no expected value_ _(none)_
    - :327 `toBe` expected `256` _(literal)_
    - :328 `toBe` expected `'2, 3, 4'` _(literal)_
    - :329 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
- `Exhibit 7 — the negative claim (template section 4.1d)` — e2e/claims.spec.ts:333
- `every verdict is reporting and the limitation is on screen in that state` — e2e/claims.spec.ts:345
    - :351 `toBeVisible` expected _no expected value_ _(none)_
    - :353 `toBeVisible` expected _no expected value_ _(none)_
    - :355 `toBeVisible` expected _no expected value_ _(none)_
    - :357 `toBeVisible` expected _no expected value_ _(none)_
    - :359 `toBeVisible` expected _no expected value_ _(none)_
    - :361 `toBeVisible` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
    - :367 `toEqual` expected `[]` _(expression)_
    - :368 `toBe` expected `0` _(literal)_
    - :369 `toBe` expected `6` _(literal)_
    - :374 `toBeVisible` expected _no expected value_ _(none)_
    - :375 `toContainText` expected `'measures structure, and it performs exactly one piece of cryptanalysis'` _(literal)_
    - :376 `toContainText` expected `'toy key the page generated itself'` _(literal)_
    - :377 `toContainText` expected `'a multiple of that toy key and of nothing else'` _(literal)_
    - :379 `toBe` expected `1` _(literal)_
    - :380 `toBe` expected `1` _(literal)_
    - :382 `toContainText` expected `'MEASURED — AND NOT BROKEN'` _(literal)_
    - :383 `toContainText` expected `'0 deployed schemes touched'` _(literal)_
- `the count of reporting verdicts comes from the page, not from a constant` — e2e/claims.spec.ts:386
    - :389 `toBeVisible` expected _no expected value_ _(none)_
    - :391 `toBe` expected `0` _(literal)_
    - :392 `toContainText` expected `'Run an exhibit above'` _(literal)_
    - :396 `toBeVisible` expected _no expected value_ _(none)_
    - :397 `toBe` expected `1` _(literal)_
- `Exhibit 6 — the subfield attack` — e2e/claims.spec.ts:401
- `recovers a key multiple at the overstretched modulus, and its numbers agree` — e2e/claims.spec.ts:409
    - :412 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :413 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :414 `toContainText` expected `'KEY MULTIPLE RECOVERED'` _(literal)_
    - :421 `expect` expected _no expected value_ _(none)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :432 `expect` expected _no expected value_ _(none)_
    - :434 `expect` expected _no expected value_ _(none)_
    - :435 `toHaveText` expected `/^[1-9][0-9]{0,4}$/` _(regex)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :437 `toHaveText` expected `/^[1-9][0-9]*$/` _(regex)_
    - :438 `toContainText` expected `'a·f = b·X and a·g = b·Y exactly'` _(literal)_
    - :441 `toHaveText` expected `'128 of 128 bits'` _(literal)_
    - :442 `toContainText` expected `'128 of 128'` _(literal)_
- `fails at a modulus too small for its depth, judges every candidate, and says why` — e2e/claims.spec.ts:445
    - :449 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :450 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :451 `toContainText` expected `'NO KEY MULTIPLE FOUND'` _(literal)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :458 `toBe` expected `16` _(literal)_
    - :459 `toContainText` expected `'rejected'` _(literal)_
    - :462 `toContainText` expected `'That is not because this q is safe'` _(literal)_
    - :463 `toContainText` expected `'fatigue point at n = 128 (about 686)'` _(literal)_
    - :464 `toHaveText` expected `'—'` _(literal)_
- `changing a parameter retires the result and names it; the verdict is withdrawn` — e2e/claims.spec.ts:467
    - :470 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :472 `toBeVisible` expected _no expected value_ _(none)_
    - :473 `toContainText` expected `'A parameter changed'` _(literal)_
    - :474 `toHaveCount` expected `0` _(literal)_
- `Level 2 reveals signed columns and isolates one changed entry` — e2e/claims.spec.ts:478
    - :483 `toHaveText` expected `'?'` _(literal)_
    - :486 `toHaveText` expected `String(j - 1 - n)` _(expression)_
    - :488 `toContainText` expected `'All ${n * n} entries'` _(expression)_
    - :490 `toHaveText` expected `'${1 - n}*'` _(expression)_
    - :491 `toContainText` expected `'${n * n - 1} of ${n * n}'` _(expression)_
    - :493 `toHaveText` expected `String(-n)` _(expression)_
    - :495 `toBeDisabled` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence.json` (5906 bytes)
- `scripts/mutations.mjs` (18718 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 13660 bytes):

```markdown
## What It Is

A browser lab about the one thing every lattice scheme trades: **algebraic structure**. It builds the
public matrix of all four lattice families from a single seed — plain LWE, Ring-LWE, Module-LWE and
NTRU — at the same size, and counts how many of the 256 visible entries are actually independent.
Then it measures the two structural facts that cryptanalysis has used: an NTRU key brings 2n rotations
of exactly the same length, and the relative norm `N(a) = a(x)·a(−x)` halves a problem's dimension
while lengthening the key.

Real arithmetic throughout: the negacyclic ring `Z[x]/(x^n + 1)`, the norm map, a Miller–Rabin prime
test, and toy NTRU keys with `h·f = g (mod q)` checked over the integers. Primitives named:
Ring-LWE and Module-LWE matrix shapes, NTRU key generation, the relative norm of a power-of-two
cyclotomic extension, and the Gaussian heuristic. Parameter figures for ML-KEM, Falcon and FrodoKEM
are quoted from the specifications and labelled as such.

**Security model: none.** This is not a cryptanalysis tool and not production crypto. The one piece of
cryptanalysis it performs — Exhibit 6's subfield attack — runs exact integer LLL on a toy
overstretched NTRU key the page generates itself, and what its referee recovers is a multiple of that
toy key and of nothing else. Its toy degrees (16 to 128) are far below the deployed 256 to 1024, and
nothing it computes bears on any real scheme's security. Exhibit 7 states that limitation on the page
and the claims suite asserts it is visible while every other verdict reports success.

### What it does NOT prove

- **It does not show that structured lattices are broken.** Every exposure it names is quoted from a
  published paper and scoped to what that paper claims.
- **It does not establish hardness either.** Absence of ring structure is not a proof; plain LWE
  rests on lattice problems too.
- **It is not a cost model.** "Unusually short" compares a key against the Gaussian heuristic of its
  own lattice, which is a necessary condition for reduction to find it — not an estimate of what
  finding it would cost.
```

Full README: https://github.com/systemslibrarian/crypto-lab-structure-lens/blob/HEAD/README.md

---
