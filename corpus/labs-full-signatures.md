# Crypto Lab audit corpus — SIGNATURES

Generated 2026-12-28T21:25:03.834Z from 25 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Subliminal Channels

- **slug**: `crypto-lab-subliminal-channels`
- **repo**: https://github.com/systemslibrarian/crypto-lab-subliminal-channels
- **live**: https://systemslibrarian.github.io/crypto-lab-subliminal-channels/
- **commit_sha**: `a93effd267ad7266af75bd7943bd755960db451d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | STEGANOGRAPHY  ·  **level**: advanced  ·  **--accent**: #C8A6FB
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Subliminal Channels  — _read from index.html_

**Subtitle**: ECDSA P-256 · RFC 6979  — _read from index.html_

**Description**: Sign the same document in different valid ways and read the additional symbol carried in a signature.  — _read from index.html_

**Why it matters**: A normal ECDSA verifier checks mathematical validity, not whether a signer chose one valid signature from many to encode an extra bit. Deterministic signing closes this particular choice channel, not every covert channel.  — _read from index.html_

**Card copy**: Hide one extra bit in a valid P-256 ECDSA signature by choosing which signature to send. Check it independently with WebCrypto, then compare deterministic signatures and message tampering.

**Chips**: ECDSA · P-256 · RFC 6979 · Subliminal Signaling

**Implements**: ECDSA `src/ecdsa/channel.ts:14`, P-256 `src/ecdsa/channel.ts:3`, SHA-256 `src/ecdsa/channel.ts:14`

**Attacks shown**: _none derived_

**References**: Schnorr

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/11496618_14` — first seen README.md:71 (2×)
- `10.1007/3-540-39799-x_5` — first seen README.md:65 (2×)
- `10.1007/3-540-48285-7_18` — first seen README.md:66 (3×)
- `10.1007/978-1-4684-4730-9_5` — first seen README.md:64 (2×)
- `10.1007/s102070100002` — first seen README.md:67 (2×)
- `10.1145/2810103.2813635` — first seen README.md:70 (2×)
- `10.17487/RFC6979` — first seen README.md:69 (3×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:68 (3×)
- `CRYPTO ’85` — first seen README.md:65 (2×)
- `doi.org/10.1007/11496618_14` — first seen README.md:71 (2×)
- `doi.org/10.1007/3-540-39799-x_5` — first seen README.md:65 (2×)
- `doi.org/10.1007/3-540-48285-7_18` — first seen README.md:66 (2×)
- `doi.org/10.1007/978-1-4684-4730-9_5` — first seen README.md:64 (2×)
- `doi.org/10.1007/s102070100002` — first seen README.md:67 (2×)
- `doi.org/10.1145/2810103.2813635` — first seen README.md:70 (2×)
- `doi.org/10.17487/RFC6979` — first seen README.md:69 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:68 (2×)
- `EUROCRYPT ’93` — first seen README.md:66 (2×)
- `FIPS 186-5` — first seen README.md:44 (4×)
- `RFC 6979` — first seen README.md:7 (41×)
- `rfc6979` — first seen src/main.ts:8 (4×)

**README — What Can Go Wrong**:

```text
This is an overtly documented, one-bit selection channel for teaching, **not encryption** and not a production covert-messaging design. Knowledge of the encoding rule reveals the symbol. Deterministic signing removes this particular random-signature choice, not all potential communication channels.
```

**Claims tested** (e2e/claims.spec.ts, 3 test(s)):

- `real P256 signature conveys a chosen bit with both independent signature checks` — e2e/claims.spec.ts:2
    - :4 `toContainText` expected `'BOTH VERIFIERS'` _(literal)_
    - :5 `toHaveText` expected `'ACCEPT'` _(literal)_
    - :6 `toHaveText` expected `'ACCEPT'` _(literal)_
    - :7 `toContainText` expected `'1 — read from r'` _(literal)_
    - :8 `toContainText` expected `'ADDITIONAL SIGNAL PRESENT'` _(literal)_
    - :9 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :10 `toContainText` expected `'altered message rejected'` _(literal)_
    - :11 `toContainText` expected `'Not verified'` _(literal)_
    - :12 `toContainText` expected `'DETERMINISTIC OUTPUT'` _(literal)_
    - :13 `toContainText` expected `'fixed property of this illustrative RFC 6979 signature'` _(literal)_
    - :14 `toHaveAttribute` expected `'data-tone','safe'` _(expression)_
    - :16 `toContainText` expected `'Previous verdict retired'` _(literal)_
    - :17 `toHaveText` expected `'Not verified'` _(literal)_
    - :18 `toHaveText` expected `'Not verified'` _(literal)_
    - :19 `toHaveText` expected `'—'` _(literal)_
    - :20 `toBeDisabled` expected _no expected value_ _(none)_
- `superseded signing cannot restore evidence after document or key changes` — e2e/claims.spec.ts:23
    - :31 `toBeEnabled` expected `{timeout:30_000}` _(expression)_
    - :32 `toContainText` expected `'Previous verdict retired'` _(literal)_
    - :33 `toHaveText` expected `'Not verified'` _(literal)_
    - :34 `toHaveText` expected `'Not verified'` _(literal)_
    - :35 `toHaveText` expected `'—'` _(literal)_
    - :41 `toBeEnabled` expected `{timeout:30_000}` _(expression)_
    - :42 `toContainText` expected `'Fresh synthetic signing key'` _(literal)_
    - :43 `toHaveText` expected `'Not verified'` _(literal)_
    - :44 `toHaveText` expected `'Not verified'` _(literal)_
- `editing a verified document retires the previous comparison explanation` — e2e/claims.spec.ts:47
    - :50 `toContainText` expected `'byte-identical'` _(literal)_
    - :52 `toHaveText` expected `'Not verified'` _(literal)_
    - :53 `toHaveText` expected `'The current settings have no verification result.'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 13237 bytes):

```markdown
**Status:** working interactive teaching implementation with automated checks. Passing CI or successful publication is not a formal security audit. GitHub Pages publication includes an explicit source-SHA check against served bytes.
```

Full README: https://github.com/systemslibrarian/crypto-lab-subliminal-channels/blob/HEAD/README.md

---

## SM2 Forge

- **slug**: `crypto-lab-sm2-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-sm2-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-sm2-forge/
- **commit_sha**: `bc0a010cbbe81f1449d27702d9ae21027eba31ff` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: verification

**Name (H1)**: SM2 Forge  — _read from src/ui/app.ts_

**Subtitle**: GB/T 32918 · GM/T 0003 · RFC 8998  — _read from src/ui/app.ts_

**Description**: Run real SM2 signatures and encryption, inspect the identity prefix, and decode both ciphertext byte orders.  — _read from src/ui/app.ts_

**Why it matters**: SM2 incorporates the configured signer ID into the signature digest. Verifying who signed requires a trusted verification key. Interoperability also requires agreement on the ciphertext byte order.  — _read from src/ui/app.ts_

**Card copy**: Sign and encrypt with China's SM2 standard, see the identity hash placed before every signature, compare the two ciphertext layouts in use, then recover a private key from a reused nonce.

**Chips**: SM2 · SM3 · Nonce Reuse · RFC 8998

**Implements**: SM2 `src/sm2/sm2.ts:113`, SM3 `src/sm2/sm2.ts:1`

**Attacks shown**: Key recovery `README.md:5`, Nonce reuse `src/attack/nonce-reuse.ts:4`, Side-channel (unspecified) `README.md:51`

**References**: EC point arithmetic, ECDSA, P-256, P-384, Schnorr, TLS 1.3

**Standards body**: ISO

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-030-32101-7_1` — first seen README.md:158 (2×)
- `10.1007/978-3-031-17433-9_25` — first seen README.md:160 (2×)
- `10.1007/s00145-002-0021-3` — first seen README.md:157 (2×)
- `10.1145/3274694.3274725` — first seen README.md:159 (2×)
- `10.17487/RFC8998` — first seen README.md:156 (2×)
- `doi.org/10.1007/978-3-030-32101-7_1` — first seen README.md:158 (2×)
- `doi.org/10.1007/978-3-031-17433-9_25` — first seen README.md:160 (2×)
- `doi.org/10.1007/s00145-002-0021-3` — first seen README.md:157 (2×)
- `doi.org/10.1145/3274694.3274725` — first seen README.md:159 (2×)
- `doi.org/10.17487/RFC8998` — first seen README.md:156 (3×)
- `draft-shen-sm2-ecdsa-02` — first seen README.md:22 (5×)
- `RFC 8998` — first seen README.md:3 (10×)

**README — What Can Go Wrong**:

```text
- **Identity mismatch** — a signer and verifier that use different IDs compute different Z_A values and verification fails.
- **Serialization mismatch** — for the demonstrated nonempty payload, `C1C3C2` bytes fed to a `C1C2C3` decoder fail the SM3 integrity check even though both layouts are valid conventions. The workbench also allows a zero-length KDF output as a classroom case. With zero C2 bytes the two orders serialize to the same 97 bytes and both workbench decoders accept them. Use a nonempty payload for the standard encryption example. GB/T 32918.4-2016 §6.1 step A5 and §7.1 step B4 require restarting or rejecting when the KDF produces an all-zero bit string.
- **Nonce reuse** — two signatures over different messages under one `k` expose `d`; the recovered scalar re-derives the victim public key exactly.
- **Malformed C1** — decryption rejects a point that is not on curveSM2 before deriving a shared point.
- **Invalid private key** — SM2 excludes `d = n - 1` because `(1 + d)` would not be invertible modulo `n`.
```

**Claims tested** (e2e/claims.spec.ts, 20 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:8
    - :8 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:9
    - :9 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:16
    - :16 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `the displayed ENTL equals the displayed UTF-8 identity bit length` — e2e/claims.spec.ts:20
    - :24 `expect` expected _no expected value_ _(none)_
    - :31 `toBe` expected `independentlyCountedBits` _(expression)_
    - :32 `toHaveText` expected _no expected value_ _(none)_
    - :37 `toHaveText` expected `digest` _(expression)_
- `one signature accepts only when the verifier rebuilds the same Z_A` — e2e/claims.spec.ts:40
    - :47 `expect` expected _no expected value_ _(none)_
    - :50 `toContainText` expected `'published Annex A test key', { timeout: 3000 }` _(expression)_
    - :51 `toContainText` expected `'A separate trust check must link the verification key to the person or organization.'` _(literal)_
    - :53 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :54 `toHaveText` expected `signerDigest` _(expression)_
    - :56 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :57 `toContainText` expected `'different Z_A'` _(literal)_
    - :58 `toContainText` expected `'different Z_A'` _(literal)_
    - :68 `toHaveText` expected `alternateDigest` _(expression)_
    - :69 `toBe` expected `signerDigest` _(expression)_
    - :72 `toEqual` expected `[]` _(expression)_
    - :75 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :76 `toHaveText` expected `signerDigest` _(expression)_
    - :77 `toBeVisible` expected _no expected value_ _(none)_
    - :81 `toBeHidden` expected _no expected value_ _(none)_
    - :82 `toBeHidden` expected _no expected value_ _(none)_
    - :83 `toContainText` expected `'retired'` _(literal)_
    - :86 `toBe` expected `signerDigest` _(expression)_
    - :87 `toHaveText` expected `defaultDigest` _(expression)_
    - :88 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `empty and multiline signing messages display their exact UTF-8 input` — e2e/claims.spec.ts:91
    - :95 `expect` expected _no expected value_ _(none)_
    - :100 `toHaveText` expected `digest` _(expression)_
    - :101 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :106 `toHaveText` expected `'0 bytes'` _(literal)_
    - :110 `toBeHidden` expected _no expected value_ _(none)_
    - :111 `toContainText` expected `'retired'` _(literal)_
    - :114 `toHaveText` expected `bytes` _(expression)_
    - :119 `toEqual` expected `[]` _(expression)_
- `re-selecting the same values does not retire a fresh signature` — e2e/claims.spec.ts:122
    - :128 `toBeVisible` expected _no expected value_ _(none)_
    - :129 `toBeHidden` expected _no expected value_ _(none)_
    - :130 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `both ciphertext layouts succeed, but a cross-order decoder names the mismatch` — e2e/claims.spec.ts:133
    - :136 `toContainText` expected `'C3 = SM3(x₂ || M || y₂)'` _(literal)_
    - :137 `toContainText` expected `'the coordinates of the shared curve point'` _(literal)_
    - :138 `toContainText` expected `'Anyone with the recipient’s public key can create a ciphertext that passes this check.'` _(literal)_
    - :139 `toHaveAttribute` expected `'href', 'https://datatracker.ietf.org/doc/html/draft-shen-sm2-ecdsa-02#section-7.2.1'` _(expression)_
    - :142 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :143 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :146 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :147 `toContainText` expected `'ORDER MISMATCH'` _(literal)_
    - :150 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :151 `toBeVisible` expected _no expected value_ _(none)_
    - :152 `toContainText` expected _no expected value_ _(none)_
- `the plaintext comparison preserves a leading UTF-8 byte-order mark` — e2e/claims.spec.ts:157
    - :161 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :162 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :163 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `multiline plaintext keeps its line feed in both ciphertext orders` — e2e/claims.spec.ts:166
    - :171 `toHaveValue` expected `message` _(expression)_
    - :175 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :176 `toHaveLength` expected `Buffer.byteLength(message, 'utf8')` _(expression)_
    - :177 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :178 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :179 `toContainText` expected `'matches byte-for-byte'` _(literal)_
    - :182 `toBeHidden` expected _no expected value_ _(none)_
    - :183 `toContainText` expected `'retired'` _(literal)_
    - :186 `toEqual` expected `[]` _(expression)_
- `an empty C2 has identical wire bytes in both classroom layouts` — e2e/claims.spec.ts:189
    - :194 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :195 `toContainText` expected `'identical wire bytes'` _(literal)_
    - :196 `toHaveText` expected `'0 bytes'` _(literal)_
    - :197 `toContainText` expected `'classroom case'` _(literal)_
    - :198 `toContainText` expected `'Use nonempty plaintext for the standard encryption example'` _(literal)_
    - :200 `toEqual` expected `[]` _(expression)_
- `nonce-reuse fixture has two accepted signatures and an exposed key` — e2e/claims.spec.ts:203
    - :207 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :208 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :209 `toHaveAttribute` expected `'data-state', 'alarm'` _(expression)_
    - :210 `toContainText` expected `'re-derives the victim public key byte-for-byte'` _(literal)_
    - :211 `toBeVisible` expected _no expected value_ _(none)_
    - :212 `toContainText` expected _no expected value_ _(none)_
- `identical messages do not pretend to provide two recovery equations` — e2e/claims.spec.ts:217
    - :223 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :224 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :225 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :226 `toContainText` expected `'Identical signatures'` _(literal)_
- `hidden panes remain hidden and the page has one banner landmark` — e2e/claims.spec.ts:229
    - :231 `toHaveCount` expected `1` _(literal)_
    - :232 `toBeHidden` expected _no expected value_ _(none)_
    - :233 `toBeHidden` expected _no expected value_ _(none)_
- `Continue brings the destination heading into view at ${vp.name}` — e2e/claims.spec.ts:249
    - :253 `expect` expected _no expected value_ _(none)_
    - :254 `expect` expected _no expected value_ _(none)_
    - :257 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :260 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :270 `expect` expected _no expected value_ _(none)_
- `a new ciphertext clears the previous order failure` — e2e/claims.spec.ts:274
    - :284 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :285 `toBeVisible` expected _no expected value_ _(none)_
    - :287 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :288 `toBeVisible` expected _no expected value_ _(none)_
    - :291 `toBeHidden` expected _no expected value_ _(none)_
    - :294 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :295 `toContainText` expected `'identical wire bytes'` _(literal)_
    - :296 `toBeHidden` expected _no expected value_ _(none)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :300 `toEqual` expected `[]` _(expression)_
- `the opening reference check scopes what the two displayed results establish` — e2e/claims.spec.ts:303
    - :307 `toBeVisible` expected _no expected value_ _(none)_
    - :308 `toContainText` expected `'Verifying who signed requires a trusted verification key.'` _(literal)_
    - :309 `toContainText` expected `'reproduce the reference signature and ciphertext components'` _(literal)_
    - :310 `toContainText` expected `'does not certify SM2 conformance, wire interoperability, or resistance to side channels'` _(literal)_
    - :312 `toBeDisabled` expected _no expected value_ _(none)_
    - :314 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :315 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :316 `toBeEnabled` expected _no expected value_ _(none)_
    - :319 `toEqual` expected `[]` _(expression)_
- `an interrupted reference rerun retires both passes and locks later panes` — e2e/claims.spec.ts:322
    - :331 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :332 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :335 `toBeEnabled` expected _no expected value_ _(none)_
    - :349 `toHaveAttribute` expected `'data-state', 'idle'` _(expression)_
    - :350 `toContainText` expected `'could not finish'` _(literal)_
    - :352 `toBeDisabled` expected _no expected value_ _(none)_
    - :353 `toBeDisabled` expected _no expected value_ _(none)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :357 `toEqual` expected `[]` _(expression)_
    - :360 `toBeEnabled` expected _no expected value_ _(none)_
    - :361 `toBeDisabled` expected _no expected value_ _(none)_
    - :363 `toBeHidden` expected _no expected value_ _(none)_
- `an interrupted ordinary signing attempt clears the old verdict and allows retry` — e2e/claims.spec.ts:366
    - :372 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :382 `toHaveAttribute` expected `'data-audit-random-failed', 'true'` _(expression)_
    - :383 `toBeHidden` expected _no expected value_ _(none)_
    - :384 `toHaveText` expected _no expected value_ _(none)_
    - :387 `expect` expected _no expected value_ _(none)_
    - :390 `toEqual` expected `[]` _(expression)_
    - :393 `toBeVisible` expected _no expected value_ _(none)_
    - :394 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :395 `toBeHidden` expected _no expected value_ _(none)_
- `an interrupted ordinary encryption attempt clears the old verdict and allows retry` — e2e/claims.spec.ts:398
    - :405 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :415 `toBeHidden` expected _no expected value_ _(none)_
    - :416 `toHaveText` expected `'Encryption could not finish. No new ciphertext was issued. Try encrypting again.'` _(literal)_
    - :417 `toBeVisible` expected _no expected value_ _(none)_
    - :418 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :419 `expect` expected _no expected value_ _(none)_
    - :422 `toEqual` expected `[]` _(expression)_
    - :425 `toBeVisible` expected _no expected value_ _(none)_
    - :426 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :427 `toBeHidden` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15478 bytes)
- `scripts/challenge-mutations.mjs` (10591 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18870 bytes):

```markdown
**GB/T 32918 · GM/T 0003 · RFC 8998**

A browser-only lab for SM2 signatures and public-key encryption. It builds the required curve, exposes the identity digest that precedes every signature, compares both deployed ciphertext byte orders, and demonstrates private-key recovery when a signer reuses one nonce.

> **Not production cryptography — a teaching demo.** Secret values are deliberately inspectable, JavaScript does not promise constant-time execution, and nothing is persisted or sent to a backend.
```

Full README: https://github.com/systemslibrarian/crypto-lab-sm2-forge/blob/HEAD/README.md

---

## FROST Threshold

- **slug**: `crypto-lab-frost-threshold`
- **repo**: https://github.com/systemslibrarian/crypto-lab-frost-threshold
- **live**: https://systemslibrarian.github.io/crypto-lab-frost-threshold/
- **commit_sha**: `8b57425e20ae5839d0246b84cb8efcb5cc69b430` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #06b6d4
- **MISSING FIELDS**: verification

**Name (H1)**: FROST  — _read from src/main.ts_

**Subtitle**: t-of-n Threshold Schnorr &middot; Ed25519 &middot; RFC 9591  — _read from src/main.ts_

**Description**: Run FROST live in your browser: generate one shared group key, pick any threshold-or-larger subset, and watch its members jointly produce a single ordinary Ed25519 Schnorr signature over two rounds.  — _read from src/main.ts_

**Why it matters**: FROST lets a quorum sign without assembling the group private key. With a threshold greater than one and independently held shares, a single share is insufficient. This browser runs the dealer and holds all shares. The output uses standard Ed25519 verification.  — _read from src/main.ts_

**Card copy**: Run threshold Ed25519 signing, compare accountable threshold BLS, and recover one signer's share in a Python Challenge when that signer reuses its complete FROST nonce pair across three sessions.

**Chips**: FROST (RFC 9591) · Ed25519 · Nonce Commitments · VSS Commitments

**Implements**: BLS signatures `src/ats/bls-ats.ts:224`, BLS12-381 `src/ats/bls-ats.ts:20`, Ed25519 `src/challenge/frost-share-recovery.ts:24`, FROST `crate/src/round2.rs:54`, Hash-to-curve `src/ats/bls-ats.ts:163`, Pairing `src/ats/bls-ats.ts:205`, SHA-512 `src/exhibits/attacks.ts:75`, Shamir secret sharing `src/exhibits/attacks.ts:105`, Sum-check `src/exhibits/aggregate-flow.ts:157`

**Attacks shown**: Key recovery `src/exhibits/attacks-view.ts:81`, Nonce reuse `src/exhibits/attacks-view.ts:2`, Side-channel (unspecified) `THREAT_MODEL.md:47`

**Comment-only (named in code comments, not executed)**: Schnorr `src/ui/state.ts:200`

**References**: ECDSA, Feldman VSS, ML-DSA, Pedersen commitment, SHA-256, Schnorr, Schnorr identification, X25519, secp256k1

**Standards body**: IETF, NIST

**Implementation**: Rust FROST crate / WASM

**Spec citations, exactly as written**:

- `10.1007/978-3-540-72540-4_13` — first seen README.md:106 (2×)
- `10.1007/BF00196725` — first seen README.md:105 (2×)
- `10.1109/sp.2019.00050` — first seen README.md:108 (2×)
- `10.1145/3372297.3417236` — first seen README.md:107 (2×)
- `10.1145/359168.359176` — first seen README.md:102 (2×)
- `10.17487/RFC9591` — first seen README.md:103 (2×)
- `CRYPTO 2025` — first seen src/exhibits/adaptive-research.ts:7 (1×)
- `doi.org/10.1007/978-3-540-72540-4_13` — first seen README.md:106 (2×)
- `doi.org/10.1007/BF00196725` — first seen README.md:105 (2×)
- `doi.org/10.1109/sp.2019.00050` — first seen README.md:108 (2×)
- `doi.org/10.1145/3372297.3417236` — first seen README.md:107 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:102 (2×)
- `doi.org/10.17487/RFC9591` — first seen README.md:103 (2×)
- `draft-irtf-cfrg-bls-signature-07` — first seen README.md:43 (3×)
- `ePrint 2026/563` — first seen README.md:39 (2×)
- `eprint.iacr.org/2020/852` — first seen README.md:104 (2×)
- `eprint.iacr.org/2025/1061` — first seen README.md:156 (2×)
- `eprint.iacr.org/2026/2126` — first seen README.md:156 (2×)
- `eprint.iacr.org/2026/2203` — first seen README.md:156 (2×)
- `eprint.iacr.org/2026/2554` — first seen README.md:156 (2×)
- `eprint.iacr.org/2026/563` — first seen README.md:109 (2×)
- `EUROCRYPT 2007` — first seen README.md:106 (2×)
- `RFC 6979` — first seen README.md:107 (2×)
- `RFC 9380` — first seen README.md:43 (2×)
- `RFC 9591` — first seen README.md:4 (22×)
- `rfc9380` — first seen README.md:43 (1×)
- `rfc9591` — first seen README.md:48 (2×)

**README — What Can Go Wrong**:

```text
The "Nonce attack and binding consistency" section contains a live nonce-reuse attack and a separate binding-equation experiment on a small 2-of-3 group. Both use actual `@noble/curves` Ed25519 verification; that verifies the signature equation rather than every internal protocol or security property.

- **Complete Round-1 nonce-pair reuse across signing attempts.** *Live:* reuse each signer's complete hiding/binding nonce pair across three sessions and the exhibit solves a 3×3 linear system per signer, recovers the exact group secret, forges an arbitrary message, and the real Ed25519 verifier accepts it. With a fresh pair per session (the control) the forgery is rejected. Reusing only one component, or amortizing presignatures across messages, is a different analysis. The current 2 November 2026 ePrint 2026/563 record marks its proposed (k+1)-for-k message-capacity construction forgeable and says a fix is planned; this lab implements neither that proposal nor its attack.
- **Binding-term consistency.** The separate TypeScript experiment signs with the RFC 9591 binding transcript, retains the exact honest response sum `z`, and replaces only the group commitment `R` with an unweighted commitment sum. The original signature verifies and the mismatched equation fails. A separate, consistently defined `ρ = 1` honest-signing control still verifies. This is **not a concurrent Drijvers/ROS forgery demonstration**, and honest acceptance does not establish that unbound protocol's security. Published Appendix E.1 tests check the binding inputs, factors, response shares and final signature; Ed25519 acceptance alone does not prove transcript conformance. The main Rust/WASM signing path remains separate.
- **Trusted-dealer key generation is a single point of trust.** This demo uses a trusted dealer; a real deployment usually wants a distributed key generation so no one party ever sees the full key.
- **A signer bitmap identifies keys, not necessarily their human holders.** The accountable BLS fixture verifies and traces `{2, 4, 5}`, yet the trusted dealer can produce those shares itself because it generated and retained every α_i. The panel therefore reports `VERIFIED AND TRACED — AND FRAMED BY THE DEALER` rather than treating tracing as proof of human participation.
- **Same-message BLS aggregation needs a rogue-key defence.** The accountable construction uses the proof-of-possession ciphersuite from [`draft-irtf-cfrg-bls-signature-07` §§3.3 and 4.2.3](https://datatracker.ietf.org/doc/draft-irtf-cfrg-bls-signature/07/) and rejects any key whose `PopVerify` fails. Its deliberately broken no-PoP control shows a cancellation key making the raw aggregate pairing pass while naming honest keys. The BLS signature scheme source is an IRTF Internet-Draft, not an RFC; [RFC 9380](https://www.rfc-editor.org/rfc/rfc9380) specifies only hash-to-curve.
- **Wrong threshold or insufficient shares.** Supplying fewer than t shares cannot produce a valid signature; mismatched participant sets or indices yield aggregation that fails verification.
- **Weak randomness for nonces.** Predictable Round 1 nonces undermine the whole scheme, since Schnorr security rests on unique, unpredictable nonces.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:18
    - :18 `toHaveAttribute` expected `'data-result', 'pass', {` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:26
    - :26 `toHaveCount` expected `5, { timeout: 20_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:31
    - :31 `toHaveCount` expected `3, { timeout: 20_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toHaveCount` expected `4, { timeout: 20_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `toBeVisible` expected `{ timeout: 20_000 }` _(expression)_
- `accountable signature verifies only against keys named by J` — e2e/claims.spec.ts:43
    - :54 `toEqual` expected `quorum` _(expression)_
    - :55 `toHaveLength` expected `threshold` _(expression)_
    - :56 `toContainText` expected `setText(decoded)` _(expression)_
    - :61 `toEqual` expected `quorum` _(expression)_
    - :62 `toContainText` expected `'page state only'` _(literal)_
    - :63 `toContainText` expected `'Signer set inside signature'` _(literal)_
    - :64 `toContainText` expected `'none — it cannot be recovered'` _(literal)_
    - :67 `toMatch` expected `/^[0-9a-f]{128}$/` _(regex)_
    - :73 `toBe` expected `true` _(expression)_
    - :76 `toBe` expected `n` _(expression)_
    - :77 `toBe` expected `n` _(expression)_
    - :79 `toBe` expected `threshold` _(expression)_
    - :80 `toBe` expected `threshold` _(expression)_
    - :83 `toHaveCount` expected `threshold` _(expression)_
    - :86 `toMatch` expected `/pk \(96 B\)/` _(regex)_
    - :87 `toMatch` expected `/PoP \(48 B\) — verified/` _(regex)_
    - :88 `toMatch` expected `/σ\d+ \(48 B\) — verified/` _(regex)_
    - :95 `toBe` expected `frostBytes` _(expression)_
    - :96 `toBe` expected `sigmaBytes` _(expression)_
    - :97 `toBe` expected `bitmapBytes` _(expression)_
    - :98 `toBe` expected `sigmaBytes + bitmapBytes` _(expression)_
    - :99 `toBe` expected `threshold * frostBytes` _(expression)_
    - :102 `toContainText` expected `'drand quicknet is private threshold BLS'` _(literal)_
    - :103 `toContainText` expected `'not an ATS example'` _(literal)_
    - :104 `toHaveAttribute` expected `'href', /draft-irtf-cfrg-bls-signature\/07/` _(expression)_
    - :105 `toContainText` expected `'A bank may need accountability'` _(literal)_
    - :106 `toContainText` expected `'certificate authority may prefer privacy'` _(literal)_
- `threshold policy rejects a valid t-minus-one BLS sum` — e2e/claims.spec.ts:109
    - :113 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :114 `toContainText` expected `'WRONG'` _(literal)_
    - :115 `toContainText` expected `'valid 2-key BLS sum rejected'` _(literal)_
- `combiner blames exactly the corrupted share` — e2e/claims.spec.ts:118
    - :122 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :126 `expect` expected _no expected value_ _(none)_
    - :127 `toBe` expected `corrupted` _(expression)_
- `tracer decodes edited J rather than page quorum` — e2e/claims.spec.ts:130
    - :135 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :139 `toBe` expected `pageQuorum` _(expression)_
    - :140 `toHaveText` expected `setText(decoded)` _(expression)_
    - :141 `toBe` expected _no expected value_ _(none)_
- `bitmap labels are one-based and match encoded bits` — e2e/claims.spec.ts:146
    - :152 `toHaveCount` expected `n` _(expression)_
    - :155 `toBe` expected `index + 1` _(expression)_
    - :156 `toBe` expected `decoded.includes(index + 1) ? '1' : '0'` _(expression)_
- `all three ordinary framing strategies reject` — e2e/claims.spec.ts:160
    - :165 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :166 `toContainText` expected `'REJECTED'` _(literal)_
- `proof of possession rejects rogue cancellation key` — e2e/claims.spec.ts:170
    - :172 `toContainText` expected `'BROKEN NO-PoP CONTROL ACCEPTED'` _(literal)_
    - :174 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :175 `toContainText` expected `'PoP REGISTRATION REJECTED THE ROGUE KEY'` _(literal)_
    - :176 `toContainText` expected `'frame honest signers into a quorum they never joined'` _(literal)_
- `ATS evidence retires on a changed threshold but not a no-op` — e2e/claims.spec.ts:179
    - :186 `toHaveText` expected `signature` _(expression)_
    - :187 `toHaveCount` expected `0` _(literal)_
    - :191 `toHaveCount` expected `0` _(literal)_
    - :192 `toContainText` expected `'threshold changed'` _(literal)_
    - :199 `toEqual` expected `[]` _(expression)_
- `dealer framing fixture is green and still disproves holder attribution` — e2e/claims.spec.ts:202
    - :205 `toBeVisible` expected `{ timeout: 20_000 }` _(expression)_
    - :207 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :209 `toHaveText` expected _no expected value_ _(none)_
    - :212 `toContainText` expected _no expected value_ _(none)_
    - :215 `toContainText` expected _no expected value_ _(none)_
- `accountable signing follows a changed selected quorum after private signing` — e2e/claims.spec.ts:220
    - :223 `toHaveAttribute` expected `'data-signers','1,2,3'` _(expression)_
    - :226 `toBeVisible` expected _no expected value_ _(none)_
    - :228 `toHaveAttribute` expected `'data-signers','1,2,4'` _(expression)_
    - :230 `toHaveAttribute` expected `'data-signers','1,2,3'` _(expression)_

**Mutation records** (5 file(s)):

- `e2e/verdict-mutations.json` (3729 bytes)
- `mutation-evidence-challenge.json` (7464 bytes)
- `scripts/check-challenge-mutations.mjs` (10159 bytes)
- `scripts/mutation-report.mjs` (3664 bytes)
- `scripts/run-mutations.mjs` (6238 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25512 bytes):

```markdown
## What It Is
This demo implements FROST RFC 9591 threshold signing over Ed25519 with Schnorr-style signature shares, using Rust compiled to WASM in the browser. It walks through trusted-dealer key generation, Round 1 nonce commitments, Round 2 signature shares, and final aggregation into a standard Ed25519 signature. During normal signing and aggregation, a threshold of shareholders produces a signature without reconstructing the group private key. The trusted dealer used in this lab handles the full secret during setup. A threshold of cooperating shareholders could reconstruct it outside the signing protocol. Beside that signer-set-private FROST result, Exhibit 7 implements [Boneh–Shoup accountable threshold BLS](https://toc.cryptobook.us/book.pdf): a proof-of-possession-registered signer bitmap and one BLS12-381 aggregate signature let the verifier recover and check the exact signing-key set. The final Challenge lets students write Python that recovers one signing share from three sessions in which that signer repeats its complete nonce pair. This is an asymmetric threshold-signature security model.
```

Full README: https://github.com/systemslibrarian/crypto-lab-frost-threshold/blob/HEAD/README.md

---

## SPHINCS+ Ledger

- **slug**: `crypto-lab-sphincs-ledger`
- **repo**: https://github.com/systemslibrarian/crypto-lab-sphincs-ledger
- **live**: https://systemslibrarian.github.io/crypto-lab-sphincs-ledger/
- **commit_sha**: `a7587f85938845f7004dca140bf28827face6dc9` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | HASHING & KDFS  ·  **level**: advanced  ·  **--accent**: var(--primary-hover)
- **MISSING FIELDS**: verification

**Name (H1)**: SLH-DSA / SPHINCS+  — _read from demos/sphincs-ledger/index.html_

**Subtitle**: Hash-based signatures · NIST FIPS 205  — _read from demos/sphincs-ledger/index.html_

**Description**: Generate a stateless post-quantum keypair, sign a message, and explore the WOTS+ chains, FORS forests, and XMSS hypertree behind the signature. The SHA2-128s/f sets in this lab use SHA-256 for internal tree-node hashes. The SHA2-256s/f sets use SHA-512 for those hashes.  — _read from demos/sphincs-ledger/index.html_

**Why it matters**: Quantum computers exist today. Fault tolerance helps control errors. Q-Day for a signature scheme is when a sufficiently capable quantum computer can forge signatures for real keys in a practical amount of time. RSA and elliptic-curve signatures face this risk. SLH-DSA uses hash functions for signatures such as firmware and code signing. Its security depends on how the scheme uses those hashes, including pseudorandomness and protections against finding alternatives to selected inputs. The Security Basis tab explains the assumptions and NIST security categories.  — _read from demos/sphincs-ledger/index.html_

**Card copy**: Sign with SLH-DSA (SPHINCS+), the stateless post-quantum signature that relies only on hash functions. See its assumptions, and why implementations must still guard against leaking secrets.

**Chips**: SLH-DSA · FIPS 205 · SPHINCS+ · SHA-256 · WOTS+

**Implements**: Merkle tree `demos/sphincs-ledger/src/crypto/merkle.ts:15`, SHA-256 `demos/sphincs-ledger/src/crypto/fors.ts:58`, SLH-DSA `demos/sphincs-ledger/src/crypto/params.ts:17`, SPHINCS+ `demos/sphincs-ledger/src/crypto/params.ts:18`, Winternitz `demos/sphincs-ledger/src/crypto/params.ts:65`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: SHA-512 `demos/sphincs-ledger/src/crypto/fors.ts:55`, SHAKE `demos/sphincs-ledger/src/crypto/params.ts:36`, XMSS `demos/sphincs-ledger/src/crypto/merkle.ts:3`

**References**: Dilithium, ECDSA, Ed25519, Falcon, Grover's algorithm, HAETAE, LMS, LWE, ML-DSA, ML-KEM, NTRU, RSA, SHA-3, SHA-512, SHAKE, Shor's algorithm, X3DH, XMSS

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-48184-2_32` — first seen README.md:76 (2×)
- `10.1007/978-3-031-17234-2_23` — first seen README.md:78 (2×)
- `10.1007/978-3-319-72565-9_15` — first seen README.md:77 (2×)
- `10.1145/3319535.3363229` — first seen README.md:73 (2×)
- `10.46586/tches.v2023.i2.80-114` — first seen README.md:79 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:74 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:75 (2×)
- `10.6028/NIST.FIPS.205` — first seen README.md:72 (2×)
- `CRYPTO ’87` — first seen README.md:76 (2×)
- `Crypto 2022` — first seen README.md:78 (2×)
- `doi.org/10.1007/3-540-48184-2_32` — first seen README.md:76 (2×)
- `doi.org/10.1007/978-3-031-17234-2_23` — first seen README.md:78 (2×)
- `doi.org/10.1007/978-3-319-72565-9_15` — first seen README.md:77 (2×)
- `doi.org/10.1145/3319535.3363229` — first seen README.md:73 (2×)
- `doi.org/10.46586/tches.v2023.i2.80-114` — first seen README.md:79 (2×)
- `doi.org/10.48550/arXiv.quant-ph/9605043` — first seen demos/sphincs-ledger/src/main.ts:1488 (1×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:74 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:75 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen demos/sphincs-ledger/src/main.ts:1552 (1×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen README.md:27 (7×)
- `ePrint 2026/2584` — first seen README.md:29 (1×)
- `ePrint 2026/2753` — first seen README.md:30 (1×)
- `eprint.iacr.org/2026/2584` — first seen README.md:29 (2×)
- `eprint.iacr.org/2026/2753` — first seen README.md:30 (2×)
- `FIPS 180-4` — first seen README.md:74 (3×)
- `FIPS 202` — first seen README.md:75 (2×)
- `FIPS 204` — first seen demos/sphincs-ledger/src/main.ts:1552 (1×)
- `FIPS 205` — first seen README.md:5 (51×)
- `NIST SP 800-230` — first seen demos/sphincs-ledger/index.html:557 (1×)
- `RFC 8017` — first seen demos/sphincs-ledger/src/main.ts:1551 (2×)
- `rfc8017` — first seen demos/sphincs-ledger/src/main.ts:1551 (1×)
- `SP 800-230` — first seen README.md:27 (2×)

**README — What Can Go Wrong**:

```text
- **Very large signatures** — SLH-DSA signatures are far larger than RSA, Ed25519, or ML-DSA; dropping them into bandwidth- or latency-sensitive protocols can break those protocols.
- **Slow signing** — the conservative hash-based construction makes signature generation comparatively expensive, a poor fit for high-throughput signing.
- **Parameter-set tradeoffs** — the "fast" vs "small" SLH-DSA variants trade signature size against speed; choosing the wrong profile for the workload hurts either bandwidth or latency.
- **Embedded verification depends on the hash driver.** In [Valerii Matkivskyi’s 8 December 2026 preprint](https://opencryptology.org/2026/3265), SLH-DSA-SHA2-128s verification on an ESP32-C3 took 45.7 ms with the study’s baseline and 12.0 ms with lower overhead access to the device’s SHA-256 accelerator using documented behavior. The many short hash calls make per-call overhead matter. This measures embedded verification, separate from the lab’s browser signing timings; it does not change FIPS 205 or establish a ranking across devices.
- **Security strength depends on the parameter set.** [FIPS 205 §11 and Table 2](https://doi.org/10.6028/NIST.FIPS.205) assign categories 1, 3 and 5 to the 128, 192 and 256 families, respectively. This lesson offers SHA-2 sets from categories 1 and 5. FIPS 205 scopes the category claim to signature unforgeability when a key pair signs at most 2⁶⁴ messages. The limited-use 2²⁴ lifetime cap belongs to the separate SP 800-230 draft sets. A generic hash-preimage query estimate describes a different problem.
- **Mathematical assumptions are hash-based** — SLH-DSA has no number-theoretic assumption, but its implementation must also protect secret values against leakage. Use the standardized parameter sets and a reviewed implementation.
- **Power leakage can bypass mathematical hardness** — [*SHAKEing SLH-DSA with Non-profiled SCAs*, ePrint 2026/2584](https://eprint.iacr.org/2026/2584), received 21 October and approved 24 October 2026, is a **preprint; attack-model-conditional**. The authors report non-profiled correlation power analysis recovering a full secret seed in SLH-DSA-SHAKE experiments on a 32-bit microcontroller, enabling forgery. This requires physical power measurements; it is not a mathematical break of SLH-DSA or SHAKE. This browser demo implements SHA-2 variants only, does not reproduce the power experiment, and is not shown vulnerable by that result. The visible **Security Basis** tab explains this distinction.
- **SHA-2 power leakage — revised 20 November 2026.** [Chang et al., *Correlation Power Analysis on SHA-2-Based SLH-DSA*, ePrint 2026/2753](https://eprint.iacr.org/2026/2753) is a preprint reporting physical measurements on an STM32F303 Cortex-M4. The paper reports two distinct results: the baseline measures conditional stage-wise recovery with preceding secrets supplied correctly; the revision also chains recovered values to recover the full seed in all nine WOTS+ compression-round seed–signature cases per parameter set (three seeds with three signatures each). These measurements use individual PRF calls, not continuous signing traces; call identification and segmentation in a full signing trace remain unvalidated. This is not a mathematical break or evidence that the browser demo is vulnerable. Find the visible note in **Security Basis — Implementation leakage**.
- **Misreading the educational tabs** — the Merkle-tree and WOTS+ views are simplified pedagogical primitives, not the full SLH-DSA hypertree; only the SLH-DSA path is the real signing scheme.
```

**Claims tested** (demos/sphincs-ledger/e2e/claims.spec.ts, 7 test(s)):

- `security tab scopes the SLH-DSA power-analysis result to its implementation model` — demos/sphincs-ledger/e2e/claims.spec.ts:3
    - :7 `toBeVisible` expected _no expected value_ _(none)_
    - :8 `toContainText` expected `'preprint; attack-model-conditional'` _(literal)_
    - :9 `toContainText` expected `'24 October 2026'` _(literal)_
    - :10 `toContainText` expected `'SLH-DSA-SHAKE'` _(literal)_
    - :11 `toContainText` expected `'physical power measurements'` _(literal)_
    - :12 `toContainText` expected `'This demo uses SHA-2 variants only'` _(literal)_
    - :13 `toContainText` expected `'does not establish that the browser engine is vulnerable'` _(literal)_
    - :14 `toBeVisible` expected _no expected value_ _(none)_
    - :15 `toContainText` expected `'all six SHA-2 parameter'` _(literal)_
    - :16 `toContainText` expected `'conditional stage results'` _(literal)_
    - :18 `toContainText` expected `text` _(expression)_
    - :20 `toContainText` expected `'physical power measurements'` _(literal)_
    - :21 `toBeVisible` expected _no expected value_ _(none)_
- `schematics and checksum-free chain demo state their actual evidence boundary` — demos/sphincs-ledger/e2e/claims.spec.ts:24
    - :26 `toContainText` expected `'illustrative leaf-to-root path'` _(literal)_
    - :30 `toContainText` expected `'not a complete WOTS+ signature forgery'` _(literal)_
    - :31 `toHaveAttribute` expected `'max', '15'` _(expression)_
    - :37 `toContainText` expected `'CANNOT FORGE'` _(literal)_
    - :38 `toContainText` expected `'VALID FORGERY'` _(literal)_
- `complete WOTS+ states its reduced scale next to the forgery it offers` — demos/sphincs-ledger/e2e/claims.spec.ts:41
    - :46 `toContainText` expected `'deliberately shrunk WOTS+'` _(literal)_
    - :47 `toContainText` expected `'24-bit digest'` _(literal)_
    - :48 `toContainText` expected `'128-bit'` _(literal)_
    - :50 `toHaveText` expected `'8'` _(literal)_
    - :51 `toHaveText` expected `'35'` _(literal)_
    - :52 `toHaveText` expected `'6'` _(literal)_
    - :53 `toHaveText` expected `'2'` _(literal)_
- `one signature: the forgery search genuinely FAILS and names the checksum` — demos/sphincs-ledger/e2e/claims.spec.ts:56
    - :66 `toContainText` expected `'Honest signature verifies:'` _(literal)_
    - :67 `toContainText` expected `'VALID'` _(literal)_
    - :69 `toBeHidden` expected _no expected value_ _(none)_
    - :75 `toContainText` expected `'FORGERY FAILED', { timeout: 60_000 }` _(expression)_
    - :76 `toContainText` expected `'FORGERY SUCCEEDED'` _(literal)_
    - :77 `toContainText` expected `'20,000 candidate messages'` _(literal)_
    - :78 `toContainText` expected `'Chains still out of reach'` _(literal)_
    - :79 `toContainText` expected `'Where the checksum did the work'` _(literal)_
    - :88 `expect` expected _no expected value_ _(none)_
    - :91 `toBe` expected `20000` _(literal)_
    - :94 `expect` expected _no expected value_ _(none)_
    - :97 `expect` expected _no expected value_ _(none)_
    - :98 `toBe` expected `clearedN` _(expression)_
    - :101 `toBe` expected `clearedN` _(expression)_
    - :106 `expect` expected _no expected value_ _(none)_
    - :111 `toHaveLength` expected `8` _(literal)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :118 `expect` expected _no expected value_ _(none)_
    - :119 `toBe` expected `floorDigits[Number(idx)]` _(expression)_
- `two signatures on one key: the forgery SUCCEEDS and the page runs the verifier` — demos/sphincs-ledger/e2e/claims.spec.ts:123
    - :132 `toContainText` expected `'observed under this key: 1'` _(literal)_
    - :137 `toContainText` expected `'observed under this key: 2'` _(literal)_
    - :138 `toBeVisible` expected _no expected value_ _(none)_
    - :139 `toContainText` expected `'KEY REUSE'` _(literal)_
    - :145 `toContainText` expected `'FORGERY SUCCEEDED', { timeout: 60_000 }` _(expression)_
    - :146 `toContainText` expected `'wotsPlusVerify() against the honest public key returned: true'` _(literal)_
    - :147 `toContainText` expected `'Signer ever approved it: no'` _(literal)_
    - :148 `toContainText` expected `'checksum was genuinely satisfied'` _(literal)_
    - :150 `toContainText` expected `'DIGEST COLLISION'` _(literal)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :162 `toHaveLength` expected `8` _(literal)_
    - :163 `toHaveLength` expected `8` _(literal)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :167 `expect` expected _no expected value_ _(none)_
- `tamper explanations match the real verifier for ${paramSet}` — demos/sphincs-ledger/e2e/claims.spec.ts:174
    - :179 `toContainText` expected `'VERIFIED'` _(literal)_
    - :183 `toHaveText` expected `'REJECTED'` _(literal)_
    - :184 `toContainText` expected `'first byte of the signature randomizer R'` _(literal)_
    - :185 `toContainText` expected `'recomputes H_msg with ${mgf1}'` _(expression)_
    - :186 `toContainText` expected `'rebuilt hypertree root differs'` _(literal)_
    - :189 `toHaveText` expected `'REJECTED'` _(literal)_
    - :190 `toContainText` expected `'changed message gives a different H_msg (using ${mgf1})'` _(expression)_
    - :191 `toContainText` expected `'rebuilt hypertree root differs'` _(literal)_
- `ledger tampering reports the real verifier result` — demos/sphincs-ledger/e2e/claims.spec.ts:195
    - :199 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :202 `toContainText` expected `'ran SPHINCS+ verify()'` _(literal)_
    - :203 `toContainText` expected `'returned false'` _(literal)_
    - :204 `toHaveText` expected `'INVALID MESSAGE SIGNATURE'` _(literal)_

**Mutation records** (3 file(s)):

- `demos/sphincs-ledger/mutation-evidence-challenge.json` (11363 bytes)
- `demos/sphincs-ledger/scripts/challenge-mutations.mjs` (7502 bytes)
- `demos/sphincs-ledger/scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 12912 bytes):

```markdown
## What It Is

This project is a browser demo of SLH-DSA (SPHINCS+), with supporting SHA-256 Merkle tree and WOTS+ visualizations that make the signing flow easier to inspect. SLH-DSA solves the digital-signature problem: a signer produces a public verifiable proof that a message came from the holder of the private key and was not modified. The scheme is an asymmetric, hash-based, post-quantum signature system standardized in NIST FIPS 205. In this demo, the security story is presented honestly: the production signing path is SLH-DSA, while the Merkle tree and WOTS+ tabs are educational views of the primitives beneath it.
```

Full README: https://github.com/systemslibrarian/crypto-lab-sphincs-ledger/blob/HEAD/README.md

---

## Ed25519 Forge

- **slug**: `crypto-lab-ed25519-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ed25519-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-ed25519-forge/
- **commit_sha**: `1e3a887398b0ac5848d558432898ff2dcacbeabf` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES  ·  **level**: beginner  ·  **--accent**: #ae3f22
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Ed25519 Forge  — _read from index.html_

**Subtitle**: EdDSA · edwards25519 · RFC 8032  — _read from index.html_

**Description**: Make a pair of keys, sign a note, then change one character and watch the check fail — then go deeper, into signing that is identical every time and the edge cases a verifier has to screen for.  — _read from index.html_

**Why it matters**: A signature binds a message to a public key. You must also know whose key it is. Ed25519 derives its signing nonce from secret material and the message, avoiding dependence on fresh per-signature randomness in correct execution. Keys still need secure generation, and implementations still need fault and side-channel defenses.  — _read from index.html_

**Card copy**: Make an Ed25519 key, then sign and verify. See why its nonces are deterministic, how tampering is caught, the ZIP215 verification pitfall, and why signatures are only 64 bytes.

**Chips**: Ed25519 · EdDSA · Deterministic Nonces · ZIP215 · Cofactor

**Implements**: EC point arithmetic `src/forge.ts:63`, ECDSA `src/ecdsa-ui.ts:53`, Ed25519 `src/ecdsa.ts:193`, P-256 `src/ecdsa.ts:26`, SHA-256 `src/ecdsa.ts:53`

**Attacks shown**: Discrete log `README.md:5`, Fault injection `index.html:307`, Nonce reuse `src/ecdsa-ui.ts:7`

**Comment-only (named in code comments, not executed)**: SHA-512 `src/forge.ts:51`

**References**: BLS signatures, Diffie-Hellman, Ed448, EdDSA, FROST, RSA, SHA-512, TLS 1.3, X25519, X3DH, secp256k1

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-64357-7_4` — first seen README.md:121 (2×)
- `10.1007/978-3-319-89339-6_17` — first seen README.md:123 (2×)
- `10.1007/s13389-012-0027-1` — first seen README.md:119 (2×)
- `10.1109/SP40001.2021.00042` — first seen README.md:122 (2×)
- `10.1137/S0097539795293172` — first seen README.md:124 (2×)
- `10.17487/RFC7748` — first seen README.md:125 (2×)
- `10.17487/RFC8032` — first seen README.md:120 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:127 (2×)
- `doi.org/10.1007/978-3-030-64357-7_4` — first seen README.md:121 (3×)
- `doi.org/10.1007/978-3-319-89339-6_17` — first seen README.md:123 (4×)
- `doi.org/10.1007/s13389-012-0027-1` — first seen README.md:119 (2×)
- `doi.org/10.1109/SP40001.2021.00042` — first seen README.md:122 (2×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:124 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:125 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:120 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:127 (2×)
- `eprint.iacr.org/2020/1244` — first seen README.md:32 (2×)
- `eprint.iacr.org/2020/823` — first seen README.md:32 (2×)
- `eprint.iacr.org/2021/471` — first seen index.html:333 (1×)
- `FIPS 180-4` — first seen README.md:127 (2×)
- `FIPS 186-5` — first seen README.md:32 (9×)
- `RFC 6979` — first seen src/ecdsa.ts:50 (1×)
- `RFC 7748` — first seen README.md:125 (2×)
- `RFC 8032` — first seen README.md:13 (19×)
- `RFC 9846` — first seen README.md:84 (1×)
- `rfc7748` — first seen index.html:411 (1×)
- `rfc8032` — first seen README.md:13 (3×)
- `SP 800-186` — first seen README.md:34 (3×)

**README — What Can Go Wrong**:

```text
- **Cross-library verification disagreement** — Implementations can return conflicting valid/invalid results for the same bytes because of different cofactor, encoding, scalar and point-order checks. Monero was affected by this ambiguity. ZIP215 fixes one consensus profile for systems that adopt it; it does not retroactively make every Ed25519 implementation agree.
- **Malicious-small-order-key message-binding failure** — The Ed25519 group has cofactor 8, so eight low-order ("torsion") points sit alongside the prime-order subgroup honest keys live in. Note which way the causality runs, because it is commonly stated backwards: *cofactored* verification, which checks `[8]·(R + [k]·A − [S]·B) == 0`, is the **permissive** one — the factor of 8 annihilates a small-order `A`, so it can accept bytes that no normal secret-key signing execution produced. That cofactored equation is the primary check in RFC 8032 §5.1.7 and FIPS 186-5 §7.7 (both also allow the cofactorless `[S]·B = R + [k]·A`), and ZIP 215 makes it mandatory; none of the three screens small-order public keys inside signature verification. What **rejects** in the exhibit is `@noble/curves`' strict mode (`{ zip215: false }`), which adds its own small-order check on `A` ahead of the equation. NIST rejects such keys as a separate step: SP 800-186 Appendix D.1.3.2 full public key validation rejects any Edwards point `Q` with `[n]Q ≠ (0,1)`. Cofactor-aware verification does not prevent this; it is why the bytes are accepted. The live exhibit runs both library modes on identical bytes and shows the split verdict.
- **What this is not** — this divergence is not an EUF-CMA forgery against an honestly generated Ed25519 key. It needs a maliciously chosen small-order *public key*; against a normal prime-order key the same construction fails, and the demo includes that control. The damage is message binding, consensus and identity: implementations can disagree about whether the same bytes are valid, and a small-order-key owner can make one `R = [S]·B` value verify for different messages under a permissive profile.
- **Clamping errors in custom implementations** — Ed25519 private key processing requires specific bit manipulation (clearing low bits, setting a high bit) of the SHA-512 hash of the seed. Incorrect clamping produces keys that may work locally but fail interoperability or leak information about the scalar.
- **Confusing Ed25519 seed vs. expanded private key** — The 32-byte seed is hashed to produce the 64-byte expanded key; using the raw seed where the expanded key is expected (or vice versa) is a common implementation bug that produces invalid signatures silently.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (5 file(s)):

- `audits/mutation-observations.json` (3423 bytes)
- `mutation-evidence-challenge.json` (14093 bytes)
- `scripts/challenge-mutations.mjs` (9604 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)
- `tools/mutations.mjs` (6454 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22974 bytes):

```markdown
## What It Is

Ed25519 Forge is an interactive browser demo of Ed25519 keypair generation, message signing, and signature verification using the `@noble/curves` library. Ed25519 is an Edwards-curve Digital Signature Algorithm with a roughly 128-bit classical security target under its assumptions, operating on edwards25519 over a ~255-bit prime field. X25519 is a separate Diffie-Hellman function on the related Montgomery curve; neither scheme is post-quantum. Ed25519 produces compact, deterministic signatures: in a correct, fault-free execution, the nonce is derived from secret key material and the message instead of a fresh random draw, preventing the ordinary weak-RNG and accidental-reuse failures that affect randomized signing. Signing an identical message with the same key intentionally repeats the nonce and signature; this does not give the distinct-message equations needed for the reuse attack. Determinism is not a defense against active faults or side-channel leakage. The security model assumes the hardness of the elliptic curve discrete logarithm problem and the required properties of the hash function.

In the Challenge at the end of the page, students write a small Python program that makes a signature for a small-order public key, run it in the browser, and measure how often it wins.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ed25519-forge/blob/HEAD/README.md

---

## LMS Ledger

- **slug**: `crypto-lab-lms-ledger`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lms-ledger
- **live**: https://systemslibrarian.github.io/crypto-lab-lms-ledger/
- **commit_sha**: `a5a0c8e988ecfa766597f9792543706f66d9575d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #3ddc84
- **MISSING FIELDS**: verification

**Name (H1)**: LMS Ledger  — _read from src/main.ts_

**Subtitle**: LMS/HSS &middot; NIST SP 800-208 &middot; RFC 8554  — _read from src/main.ts_

**Description**: Build an LMS Merkle tree of one-time LM-OTS keys and sign message by message, watching the nextIndex state advance so each leaf is spent exactly once.  — _read from src/main.ts_

**Why it matters**: Quantum computers already exist. Even a fault-tolerant one may be too small or slow for Q-Day, when it could forge signatures for deployed keys such as RSA. Stateful hash-based signatures aim to resist such forgeries. Their security hinges on never reusing a leaf. Lose the state and reuse one key, and an attacker recovers hidden hash-chain values to forge signatures on messages you never signed.  — _read from src/main.ts_

**Card copy**: Stateful hash-based signatures (LMS/HSS, NIST SP 800-208): watch one-time keys get used up, forge a real signature when one is reused, and see why CNSA 2.0 uses them for firmware.

**Chips**: LMS · HSS · LM-OTS · NIST SP 800-208

**Implements**: LMS `src/lms.ts:297`, SHA-256 `src/lms.ts:72`, Winternitz `src/lms.ts:258`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Merkle tree `src/lms.ts:4`

**References**: Dilithium, Ed25519, Falcon, Lamport, ML-DSA, Merkle tree, NTRU, SHAKE, SLH-DSA, SPHINCS+, XMSS

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/0-387-34805-0_21` — first seen README.md:150 (2×)
- `10.1007/978-3-031-40003-2_24` — first seen README.md:153 (2×)
- `10.1007/978-3-319-49100-4_11` — first seen README.md:157 (2×)
- `10.1007/978-3-319-72565-9_15` — first seen README.md:152 (2×)
- `10.17487/RFC8391` — first seen README.md:154 (2×)
- `10.17487/RFC8554` — first seen README.md:151 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:155 (2×)
- `10.6028/NIST.SP.800-208` — first seen README.md:156 (2×)
- `Crypto 2023` — first seen README.md:153 (2×)
- `doi.org/10.1007/0-387-34805-0_21` — first seen README.md:150 (2×)
- `doi.org/10.1007/978-3-031-40003-2_24` — first seen README.md:153 (2×)
- `doi.org/10.1007/978-3-319-49100-4_11` — first seen README.md:157 (2×)
- `doi.org/10.1007/978-3-319-72565-9_15` — first seen README.md:152 (2×)
- `doi.org/10.17487/RFC8391` — first seen README.md:154 (2×)
- `doi.org/10.17487/RFC8554` — first seen README.md:151 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:155 (2×)
- `doi.org/10.6028/NIST.SP.800-208` — first seen README.md:156 (3×)
- `ePrint 2026/2624` — first seen README.md:139 (1×)
- `ePrint 2026/2635` — first seen README.md:140 (1×)
- `eprint.iacr.org/2026/2624` — first seen README.md:139 (2×)
- `eprint.iacr.org/2026/2635` — first seen README.md:140 (2×)
- `FIPS 180-4` — first seen README.md:155 (2×)
- `FIPS 205` — first seen README.md:38 (4×)
- `NIST SP 800-208` — first seen README.md:5 (14×)
- `RFC 8032` — first seen src/main.ts:237 (1×)
- `RFC 8391` — first seen README.md:154 (2×)
- `RFC 8554` — first seen README.md:5 (55×)
- `RFC 8708` — first seen README.md:60 (1×)
- `rfc8554` — first seen README.md:7 (5×)
- `SP 800-208` — first seen README.md:60 (6×)

**README — What Can Go Wrong**:

```text
- **State rollback:** restoring a backup overwrites `nextIndex` with a smaller value, causing leaf reuse. Hardware counters that cannot be decremented are the correct mitigation.
- **Concurrent signing:** two processes reading the same `nextIndex` simultaneously use the same leaf. State must be updated atomically — database transactions or file locks are required.
- **Tree exhaustion:** an LMS tree permits at most `2^h` leaf reservations. HSS extends capacity by authenticating child trees. Preparing a child in advance can reduce rollover latency. Each child needs independent key material and durable allocation state.
- **Leaf reuse enabling forgery:** reusing any leaf leaks LM-OTS chain values at multiple depths and compromises the tree. The number of reuses needed to forge an *arbitrary* message depends on the Winternitz parameter (a few reuses at w=8; roughly eight at the demo's w=4); a real deployment must reuse a leaf *zero* times, so a single rollback or clone already breaks the guarantee.
- **Parameter set confusion:** mixing LMS and LMOTS parameter identifiers produces signatures that appear valid but are computed incorrectly. Always serialize parameter identifiers with signatures per RFC 8554.
```

**Claims tested** (e2e/claims.spec.ts, 4 test(s)):

- `signature-size claims are derived from the material the verifier consumes` — e2e/claims.spec.ts:3
    - :6 `toContainText` expected _no expected value_ _(none)_
    - :9 `toContainText` expected _no expected value_ _(none)_
    - :15 `toContainText` expected `'2336 bytes'` _(literal)_
    - :16 `toContainText` expected `'32-byte C randomizer + 67×32 OTS + 5×32 auth path'` _(literal)_
- `cited standards and parameter sets match the documents they name` — e2e/claims.spec.ts:19
    - :24 `toContainText` expected _no expected value_ _(none)_
    - :29 `toBeVisible` expected _no expected value_ _(none)_
    - :32 `toContainText` expected _no expected value_ _(none)_
    - :40 `toContainText` expected `'Ver. 2.2, October 2026'` _(literal)_
    - :41 `toContainText` expected _no expected value_ _(none)_
    - :44 `toContainText` expected `'only approved post-quantum signature schemes'` _(literal)_
    - :50 `toContainText` expected `'PP-22-1338, Ver. 1.0, September 2022'` _(literal)_
    - :51 `toContainText` expected _no expected value_ _(none)_
    - :54 `toContainText` expected `'depending on system classification'` _(literal)_
    - :57 `toContainText` expected _no expected value_ _(none)_
    - :60 `toContainText` expected _no expected value_ _(none)_
    - :63 `toContainText` expected `'By December 31, 2031, CNSA 2.0 algorithms are mandated for use'` _(literal)_
    - :64 `toContainText` expected `'specific deadlines are dependent on equipment type'` _(literal)_
- `a changed message is rejected, and a new signature starts unverified` — e2e/claims.spec.ts:67
    - :74 `toContainText` expected `'VALID \u2014 signature verified against public key (root)'` _(literal)_
    - :78 `toContainText` expected `'INVALID \u2014 this signature was made for a different message'` _(literal)_
    - :79 `toHaveCount` expected `0` _(literal)_
    - :81 `toContainText` expected `'Checked: \u201cX${[...signed].slice(1, 60).join('')}'` _(expression)_
    - :85 `toBeVisible` expected _no expected value_ _(none)_
    - :89 `toContainText` expected `'SIGNATURE PRODUCED'` _(literal)_
    - :90 `toBeHidden` expected _no expected value_ _(none)_
    - :91 `toContainText` expected `'1'` _(literal)_
    - :92 `toBeHidden` expected _no expected value_ _(none)_
- `the signed page fits a ${width}px screen and shows all 16 chain positions` — e2e/claims.spec.ts:96
    - :103 `toBeVisible` expected _no expected value_ _(none)_
    - :104 `expect` expected _no expected value_ _(none)_
    - :106 `toHaveCount` expected `16` _(literal)_
    - :108 `expect` expected _no expected value_ _(none)_
    - :111 `toContainText` expected `'Checked: \u201cXf86d08'` _(literal)_
    - :112 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (14717 bytes)
- `scripts/challenge-mutations.mjs` (10124 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20845 bytes):

```markdown
## What It Is

crypto-lab-lms-ledger teaches the Leighton-Micali Signature scheme (LMS) and its hierarchical variant (HSS), documented in NIST SP 800-208 and RFC 8554, using real hash-chain and Merkle operations with the HSS adaptations described below. LMS is a stateful hash-based signature scheme built on LM-OTS (Winternitz) one-time signatures organized into a Merkle tree. Each leaf in the tree is a one-time keypair — reusing a leaf leaks chain values at multiple depths, and after enough reuses an attacker can forge signatures under the same public key. The state (which leaf to use next) must be maintained persistently and protected against rollback. LMS avoids number-theoretic hardness assumptions and is designed for post-quantum use. RFC 8554 §4.5 and §7.1 explain the role of the per-signature randomizer `C`; this does not make second-preimage resistance alone a complete concrete security argument for every hash construction, message distribution or aggregate-use budget. See the research qualifications below.

The LMS/HSS here is a real implementation, not a mock: signing and verification run the RFC 8554 hash-chain, Winternitz checksum, Merkle node numbering, and per-signature randomizer `C`. The LM-OTS core is validated byte-for-byte against **RFC 8554 Appendix F Test Case 1** (`test/rfc8554-vectors.test.ts`; that vector is the W8 parameter set, `LMOTS_SHA256_N32_W8` with p=34, not the W4 set the interactive page signs with), and the HSS demo computes two-level signing and actual child-tree rollover — each signature is checked against the lab's own custom transcript. That is not a full RFC/NIST conformance or interoperability result.

A Python **Challenge** at the end of the page lets students write the reuse forgery themselves: a signer used one leaf for 12 messages, and their program must sign a new message that the lab's own verifier accepts. A second exercise runs the same program against the lab's stateful signer, where it must fail.

Implementation: Vite + TypeScript, vanilla CSS, no runtime npm packages (crypto via `crypto.subtle`). Interactive parameters: LMS-SHA256-M32-H5 + LMOTS-SHA256-N32-W4 (n=32 bytes, h=5 tree height, w=4 Winternitz, p=67 chain elements). The interactive HSS demo (Section D) runs a live two-level instance sized h1=3, h2=3 (8 × 8 = 64 signatures) so roll-over and exhaustion are observable in seconds; production deployments size h1/h2 for the device lifetime (see below).
```

Full README: https://github.com/systemslibrarian/crypto-lab-lms-ledger/blob/HEAD/README.md

---

## Pairing Gate

- **slug**: `crypto-lab-pairing-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pairing-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-pairing-gate/
- **commit_sha**: `69c86aaff34d3c0b766fa34f9190b114e6c2a6eb` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES  ·  **level**: advanced  ·  **--accent**: #f59e0b
- **MISSING FIELDS**: verification

**Name (H1)**: Pairing Gate  — _read from src/main.ts_

**Subtitle**: BLS Signatures · BLS12-381  — _read from src/main.ts_

**Description**: Generate keypairs, sign and verify with real pairing arithmetic, then watch n signatures aggregate into one whose final equation has two pairing terms after linear-time point addition.  — _read from src/main.ts_

**Why it matters**: Aggregate BLS signatures compress many validator votes into one constant-size signature. The final same-message equation has two pairing terms, while collecting and adding n keys and signatures still costs O(n). That same bilinearity enables the rogue-key attack and its proof-of-possession defense.  — _read from src/main.ts_

**Card copy**: Sign and verify BLS signatures on the BLS12-381 pairing curve, aggregate up to 100 signatures into one, and run a rogue-key attack. The same curve underpins Ethereum and Zcash. December 2026 context distinguishes the BN254 warning from BLS12-381, which is NOT NAMED in that warning.

**Chips**: BLS12-381 · BLS Signatures · Signature Aggregation · Rogue Key Attack

**Implements**: BLS signatures `src/main.ts:23`, BLS12-381 `src/main.ts:23`, Pairing `src/main.ts:127`

**Attacks shown**: Discrete log `src/main.ts:267`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/main.ts:1143`

**References**: Boneh-Franklin IBE, Diffie-Hellman, EC point arithmetic, ECDSA, Ed25519, EdDSA, FROST, Groth16, Grover's algorithm, Hash-to-curve, P-256, SHA-256, Schnorr, Shor's algorithm

**Standards body**: IETF

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-39200-9_26` — first seen README.md:133 (1×)
- `10.1007/3-540-44647-8_13` — first seen README.md:138 (1×)
- `10.1007/3-540-45682-1_30` — first seen README.md:131 (1×)
- `10.1007/978-3-030-03329-3_15` — first seen README.md:135 (1×)
- `10.1007/978-3-540-72540-4_13` — first seen README.md:134 (1×)
- `10.1007/s00145-018-9280-5` — first seen README.md:137 (1×)
- `10.1145/103418.103434` — first seen README.md:136 (1×)
- `10.17487/RFC9380` — first seen README.md:132 (1×)
- `ASIACRYPT 2001` — first seen README.md:131 (1×)
- `ASIACRYPT 2018` — first seen README.md:135 (1×)
- `CRYPTO 2001` — first seen README.md:138 (1×)
- `doi.org/10.1007/3-540-39200-9_26` — first seen README.md:133 (2×)
- `doi.org/10.1007/3-540-44647-8_13` — first seen README.md:138 (1×)
- `doi.org/10.1007/3-540-45682-1_30` — first seen README.md:131 (1×)
- `doi.org/10.1007/978-3-030-03329-3_15` — first seen README.md:135 (1×)
- `doi.org/10.1007/978-3-540-72540-4_13` — first seen README.md:134 (1×)
- `doi.org/10.1007/s00145-018-9280-5` — first seen README.md:137 (1×)
- `doi.org/10.1145/103418.103434` — first seen README.md:136 (1×)
- `doi.org/10.17487/RFC9380` — first seen README.md:132 (1×)
- `draft-irtf-cfrg-bls-signature-07` — first seen README.md:91 (1×)
- `EUROCRYPT 2003` — first seen README.md:133 (1×)
- `EUROCRYPT 2007` — first seen README.md:134 (1×)
- `RFC 9380` — first seen README.md:60 (6×)
- `rfc9380` — first seen README.md:88 (1×)

**README — What Can Go Wrong**:

```text
- **Rogue key attack:** without Proof of Possession, an attacker who registers a maliciously computed public key can forge an aggregate signature that passes verification using only their own private key.
- **Subgroup membership checks:** points presented as G1 or G2 elements must be checked for subgroup membership before use — skipping this check can allow small-subgroup attacks.
- **Domain separation and mixed messages:** protocols must use the ciphersuite's exact domain-separation tags. Same-message aggregation has a two-term final equation after O(n) additions; distinct-message aggregate verification requires a term per message.
- **Implementation bugs in hash-to-curve:** RFC 9380 specifies the hash-to-curve procedure; non-compliant implementations produce points that may not match across libraries.
- **Post-quantum exposure:** BLS12-381 has no quantum resistance. Once a CRQC exists, any deployed key becomes forgeable and previously recorded signatures lose non-repudiation; migrating to a post-quantum signature scheme is the only mitigation.
```

**Claims tested** (e2e/claims.spec.ts, 6 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:17
    - :17 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:20
    - :20 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:22
    - :22 `toBeVisible` expected _no expected value_ _(none)_
- `tampering shows the altered signature, not the original` — e2e/claims.spec.ts:26
    - :28 `toBeVisible` expected _no expected value_ _(none)_
    - :30 `toBeEnabled` expected _no expected value_ _(none)_
    - :34 `toBeVisible` expected _no expected value_ _(none)_
    - :36 `expect` expected _no expected value_ _(none)_
    - :41 `toBe` expected `before` _(expression)_
    - :42 `toContainText` expected `'ALTERED'` _(literal)_
    - :44 `toHaveAttribute` expected `'data-copy', after` _(expression)_
    - :45 `toBeDisabled` expected _no expected value_ _(none)_
    - :47 `toHaveAttribute` expected `'data-copy', before` _(expression)_
    - :48 `toBeEnabled` expected _no expected value_ _(none)_
- `a failed verification actually highlights where the G_T values differ` — e2e/claims.spec.ts:51
    - :55 `toBeVisible` expected _no expected value_ _(none)_
    - :58 `toBeVisible` expected _no expected value_ _(none)_
    - :59 `toContainText` expected `'different G_T element'` _(literal)_
    - :64 `toHaveCount` expected `1` _(literal)_
    - :65 `toHaveCount` expected `1` _(literal)_
    - :70 `toBe` expected `''` _(literal)_
    - :71 `toBe` expected `r` _(expression)_
    - :77 `toBe` expected `rightText` _(expression)_
- `an untampered signature still verifies and claims no difference` — e2e/claims.spec.ts:80
    - :82 `toBeVisible` expected _no expected value_ _(none)_
    - :84 `toBeEnabled` expected _no expected value_ _(none)_
    - :88 `toBeVisible` expected _no expected value_ _(none)_
    - :89 `toContainText` expected `'same'` _(literal)_
    - :90 `toHaveCount` expected `0` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (16579 bytes)
- `mutation-evidence.json` (14765 bytes)
- `scripts/challenge-mutations.mjs` (13534 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/claim-mutations.mjs` (8419 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20933 bytes):

```markdown
## Curve status · Dec 2026

Reviewed **12 December 2026**. These entries record policy and advisory status. They do not disclose an attack.

### OFFICIAL ACTION

- **NSA · 2 December:** National Security Systems must accelerate their move to post-quantum cryptography. The advisory's inventory step flags elliptic curves other than **P-384 and P-521** for ECDH or ECDSA, and separately flags EdDSA and pairing-based cryptography. Those two exceptions apply to that inventory wording; they are not post-quantum protection. **RSA-3072 or P-384** are named as interim classical roots. [NSA press release][nsa] · [advisory, §§1–3][nsa-pdf]
- **Chrome · 3 December, clarified 11 December:** From **15 March 2027**, Chrome intends to reject chains to a **Chrome Root Store** root if **any CA key**, including an intermediate, uses **ECDSA P-256 (secp256r1)**. Affected sites will show a full-page certificate warning. Replacement chains must have no P-256 CA key; CNSA 1.0 compliance is preferred. **Leaf P-256 keys are encouraged to migrate but are not blocked by this rule. Locally trusted private PKIs are excluded.** Chrome recommends hybrid **X25519MLKEM768** and plans Merkle Tree Certificate support in early 2027. It identifies no specific finding behind this policy. [Chrome announcement][chrome] · [Root Program scope][chrome-scope]
- **Ethereum Foundation · 6 December:** “BN254 should now be treated as insecure, including against classical, non-quantum attackers.” The warning publishes no attack, cost, or security level. It states that Ethereum L1 and ordinary wallets are unaffected. [EF warning][ef]

### REPORTED

The **New York Times** reported on 7 December that an unnamed source described a weakness in a weaker form of elliptic-curve cryptography. The curve was not named. Neither AI lab has confirmed that detail. [Original report][nyt] · [NYT reporting republished by the Inquirer, 8 December][nyt-copy]

### NOT NAMED

**Anthropic and OpenAI's 5 December joint statement** says tests of unreleased models found weaknesses in some internet cryptography. It names no affected curve or algorithm. **secp256k1 and BLS12-381 are not named as affected curves in that statement or the EF warning.** “Not named” is not a security guarantee. [Joint statement][joint]
```

Full README: https://github.com/systemslibrarian/crypto-lab-pairing-gate/blob/HEAD/README.md

---

## Blind Sign

- **slug**: `crypto-lab-blind-sign`
- **repo**: https://github.com/systemslibrarian/crypto-lab-blind-sign
- **live**: https://systemslibrarian.github.io/crypto-lab-blind-sign/
- **commit_sha**: `34c18b482ea1e420d53343f05ba3f90fb3cd1f18` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PRIVACY  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: Blind Signatures  — _read from index.html_

**Subtitle**: Chaum blinding · RFC 9474 blind RSA · Schnorr blind  — _read from index.html_

**Description**: Blind, sign, unblind, and verify across RSA and elliptic-curve schemes to obtain a valid signature the signer never sees in the clear.  — _read from index.html_

**Why it matters**: Blinding helps keep issuance unlinkable to later use, while signature checks reject altered tokens. Those checks alone do not prove security against every forgery attack. The signer authorizes what it cannot read.  — _read from index.html_

**Card copy**: Get a message signed without the signer seeing it: Chaum's RSA blind signatures and Schnorr blind signatures, with anonymous e-cash, private voting and proofs of unlinkability.

**Chips**: Chaum RSA · Schnorr EC · e-Cash · Unlinkability

**Implements**: Ed25519 `src/ecblind.ts:1`, RSA `src/blind.ts:39`, RSA-PSS `src/rfc9474.ts:83`, Schnorr `src/main.ts:1188`, SHA-256 `src/blind.ts:265`, SHA-384 `src/rfc9474.ts:53`, SHA-512 `src/ecblind.ts:117`

**Attacks shown**: Discrete log `src/main.ts:451`, Signature malleability `src/main.ts:261`

**References**: BLS signatures, EC point arithmetic, EdDSA, Pairing, Privacy Pass, RSA-OAEP, ristretto255

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-45600-7_1` — first seen README.md:118 (2×)
- `10.1007/3-540-46088-8_25` — first seen README.md:116 (2×)
- `10.1007/978-1-4757-0602-4_18` — first seen README.md:115 (2×)
- `10.1007/978-3-031-31368-4_10` — first seen README.md:117 (2×)
- `10.1007/s00145-022-09436-0` — first seen README.md:119 (2×)
- `10.17487/RFC8017` — first seen README.md:114 (2×)
- `10.17487/RFC9474` — first seen README.md:113 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:120 (2×)
- `CRYPTO 82` — first seen README.md:115 (2×)
- `doi.org/10.1007/3-540-45600-7_1` — first seen README.md:118 (2×)
- `doi.org/10.1007/3-540-46088-8_25` — first seen README.md:116 (2×)
- `doi.org/10.1007/978-1-4757-0602-4_18` — first seen README.md:115 (3×)
- `doi.org/10.1007/978-3-031-31368-4_10` — first seen README.md:117 (2×)
- `doi.org/10.1007/s00145-022-09436-0` — first seen README.md:119 (2×)
- `doi.org/10.17487/RFC8017` — first seen README.md:114 (2×)
- `doi.org/10.17487/RFC9474` — first seen README.md:113 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:120 (2×)
- `ePrint 2026/2131` — first seen README.md:51 (3×)
- `ePrint 2026/2276` — first seen README.md:61 (2×)
- `eprint.iacr.org/2020/945` — first seen src/main.ts:425 (2×)
- `eprint.iacr.org/2026/2131` — first seen README.md:51 (3×)
- `eprint.iacr.org/2026/2276` — first seen README.md:61 (2×)
- `EUROCRYPT 2021` — first seen README.md:119 (4×)
- `FIPS 180-4` — first seen README.md:120 (2×)
- `RFC 8017` — first seen README.md:114 (6×)
- `RFC 9474` — first seen README.md:4 (39×)
- `RFC8032` — first seen src/ecblind-vector.ts:2 (2×)
- `rfc9474` — first seen README.md:76 (42×)

**README — What Can Go Wrong**:

```text
- Blinding factor reuse: reusing the same `r` across requests can create correlation across blinded messages and erode unlinkability.
- Invalid blinding factor math: if `gcd(r, n) != 1`, unblinding fails and careless recovery logic can leak protocol state or cause signature rejection loops.
- Weak challenge binding in Schnorr blind signatures: if the challenge hash is not bound to commitment, public key, and message together, signature malleability or forgery avenues appear.
- Unsafely signing arbitrary blinded payloads: issuers that do not enforce issuance policy can become signature or token laundering oracles.
- Temporary raw-RSA oracle access: even a policy-compliant blind-RSA issuer signs blinded inputs that can be used for the 2026 delayed-target forgery attack; PSS on the final message does not eliminate this separate attack model.
- Broken double-spend controls in e-cash deployments: if serial uniqueness tracking is missing or inconsistent, the same blind-signed coin can be redeemed multiple times.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:39
    - :39 `expect` expected _no expected value_ _(none)_
- `toy mode: every printed integer is re-derivable from the published toy key, and the two ways of computing s agree` — e2e/claims.spec.ts:54
    - :61 `toBeEnabled` expected _no expected value_ _(none)_
    - :64 `expect` expected _no expected value_ _(none)_
    - :67 `toBeEnabled` expected _no expected value_ _(none)_
    - :69 `toBeEnabled` expected _no expected value_ _(none)_
    - :71 `toHaveText` expected `'VALID'` _(literal)_
    - :78 `expect` expected _no expected value_ _(none)_
    - :82 `toBe` expected `61n * 53n` _(expression)_
    - :84 `toBe` expected `1n` _(expression)_
    - :100 `expect` expected _no expected value_ _(none)_
    - :101 `expect` expected _no expected value_ _(none)_
    - :102 `expect` expected _no expected value_ _(none)_
    - :103 `expect` expected _no expected value_ _(none)_
    - :104 `toBe` expected `1n` _(expression)_
    - :107 `toBe` expected `modPow(r, e, n)` _(expression)_
    - :108 `toBe` expected `(m * re_) % n` _(expression)_
    - :109 `toBe` expected `1n` _(expression)_
    - :110 `expect` expected _no expected value_ _(none)_
    - :111 `expect` expected _no expected value_ _(none)_
    - :112 `toBe` expected `modPow(blinded, d, n)` _(expression)_
    - :113 `toBe` expected `(sPrime * rInv) % n` _(expression)_
    - :114 `toBe` expected `modPow(s, e, n)` _(expression)_
    - :115 `toBe` expected `m` _(expression)_
    - :119 `toBe` expected `modPow(m, d, n)` _(expression)_
    - :120 `toBe` expected `direct` _(expression)_
    - :121 `expect` expected _no expected value_ _(none)_
    - :122 `toMatch` expected `/equals m \(\d+\)\?\s+→\s+true/` _(regex)_
    - :123 `toBe` expected `m.toString()` _(expression)_
    - :127 `toBe` expected `blinded` _(expression)_
    - :128 `toBe` expected `n` _(expression)_
    - :130 `toEqual` expected `new Set([blinded.toString()])` _(expression)_
    - :133 `toEqual` expected _no expected value_ _(none)_
    - :137 `toHaveText` expected `'Verify complete — signature is valid.'` _(literal)_
- `toy mode: tampering adds one to s, the verifier lands somewhere else, and the verdict is REJECTED` — e2e/claims.spec.ts:140
    - :146 `toBeEnabled` expected _no expected value_ _(none)_
    - :150 `toHaveText` expected `'VALID'` _(literal)_
    - :153 `toHaveText` expected `'REJECTED'` _(literal)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :167 `toBe` expected `(s + 1n) % n` _(expression)_
    - :168 `toBe` expected `modPow(forged, e, n)` _(expression)_
    - :170 `toBe` expected `m` _(expression)_
    - :171 `toBe` expected `m` _(expression)_
    - :172 `toMatch` expected `/verify: \(s\+1\)\^e mod n[^\n]*→\s+false/` _(regex)_
    - :173 `toHaveText` expected _no expected value_ _(none)_
- `real mode: the signer only ever holds blinded values, and the recovered signature verifies` — e2e/claims.spec.ts:182
    - :187 `toBeChecked` expected _no expected value_ _(none)_
    - :190 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
    - :196 `toBe` expected `3` _(literal)_
    - :201 `toBe` expected _no expected value_ _(none)_
    - :204 `expect` expected _no expected value_ _(none)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :208 `toBeEnabled` expected _no expected value_ _(none)_
    - :215 `toBe` expected `mPrimeDisp` _(expression)_
    - :216 `expect` expected _no expected value_ _(none)_
    - :217 `expect` expected _no expected value_ _(none)_
    - :220 `toBeEnabled` expected _no expected value_ _(none)_
    - :224 `toBe` expected `sPrimeDisp` _(expression)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :229 `toHaveText` expected `'VALID'` _(literal)_
    - :231 `toMatch` expected `/verify: s\^e mod n == m\s+→\s+true/` _(regex)_
    - :232 `toHaveText` expected `'Verify complete — signature is valid.'` _(literal)_
    - :236 `toHaveText` expected `'REJECTED'` _(literal)_
    - :243 `toBe` expected `sDisp.slice(0, 14)` _(expression)_
    - :244 `toBe` expected `BigInt('0x${sDisp.slice(-12)}') + 1n` _(expression)_
    - :245 `toMatch` expected `/verify: \(s\+1\)\^e mod n == m\s+→\s+false/` _(regex)_
    - :246 `toHaveText` expected _no expected value_ _(none)_
- `the envelope walks idle → wrapped → stamped → unwrapped, and the step buttons unlock in order` — e2e/claims.spec.ts:251
    - :263 `toHaveText` expected `'m·rᵉ'` _(literal)_
    - :264 `toHaveText` expected `'m·rⁿ'` _(literal)_
    - :266 `toHaveAttribute` expected `'data-stage', 'idle'` _(expression)_
    - :268 `toBeDisabled` expected _no expected value_ _(none)_
    - :272 `toBeEnabled` expected _no expected value_ _(none)_
    - :274 `toBeDisabled` expected _no expected value_ _(none)_
    - :277 `toBeEnabled` expected _no expected value_ _(none)_
    - :279 `toBeDisabled` expected _no expected value_ _(none)_
    - :282 `toBeEnabled` expected _no expected value_ _(none)_
    - :284 `toBeDisabled` expected _no expected value_ _(none)_
    - :287 `toBeEnabled` expected _no expected value_ _(none)_
    - :288 `toEqual` expected `['wrapped', 'stamped', 'unwrapped']` _(expression)_
    - :292 `toHaveAttribute` expected `'data-stage', 'idle'` _(expression)_
    - :293 `toHaveText` expected `''` _(literal)_
    - :294 `toHaveText` expected `'Click 1 · Blind to start.'` _(literal)_
    - :295 `toHaveText` expected `'Signer has not received a blinded request yet.'` _(literal)_
    - :297 `toBeDisabled` expected _no expected value_ _(none)_
    - :307 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
    - :309 `toBeEnabled` expected _no expected value_ _(none)_
    - :311 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
- `security boundary: blind RSA explains the 2026 raw-oracle attack in the RFC and comparison exhibits` — e2e/claims.spec.ts:314
    - :318 `toBeVisible` expected _no expected value_ _(none)_
    - :319 `toContainText` expected `'1024-bit'` _(literal)_
    - :320 `toContainText` expected `'extrapolations, not demonstrated forgeries'` _(literal)_
    - :321 `toBeVisible` expected _no expected value_ _(none)_
    - :325 `toContainText` expected `'delayed-target attack'` _(literal)_
    - :326 `toHaveText` expected `/^Yes/` _(regex)_
- `RFC 9474 randomized: the browser natively accepts the finalized signature, and the issuer saw none of the padding` — e2e/claims.spec.ts:329
    - :337 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
    - :340 `expect` expected _no expected value_ _(none)_
    - :343 `toBeEnabled` expected _no expected value_ _(none)_
    - :345 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
    - :347 `toHaveText` expected `'VALID'` _(literal)_
    - :348 `toHaveText` expected `'Finalized — natively verified valid.'` _(literal)_
    - :353 `toBe` expected `'RSABSSA-SHA384-PSS-Randomized'` _(literal)_
    - :356 `toBe` expected `'48'` _(literal)_
    - :368 `toMatch` expected `/native crypto\.subtle\.verify \(RSA-PSS\) → true/` _(regex)_
    - :371 `toBe` expected _no expected value_ _(none)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :388 `toBe` expected `blindSig` _(expression)_
- `RFC 9474: the tamper flips exactly one bit of the real signature and the native verifier rejects it` — e2e/claims.spec.ts:391
    - :398 `toHaveText` expected `'VALID'` _(literal)_
    - :407 `toHaveText` expected `'REJECTED', { timeout: 30000 }` _(expression)_
    - :416 `toBe` expected `finalSig.slice(0, -1)` _(expression)_
    - :417 `toBe` expected `parseInt(finalSig.slice(-1), 16) ^ 1` _(expression)_
    - :418 `toMatch` expected `/native crypto\.subtle\.verify → false/` _(regex)_
    - :419 `expect` expected _no expected value_ _(none)_
    - :420 `toHaveText` expected `'Tampered signature rejected by the native verifier.'` _(literal)_
- `RFC 9474 deterministic: no prefix, zero-length salt, still natively valid — and switching variant resets the run` — e2e/claims.spec.ts:423
    - :430 `toHaveText` expected `'VALID'` _(literal)_
    - :434 `toHaveText` expected `''` _(literal)_
    - :435 `toHaveText` expected _no expected value_ _(none)_
    - :439 `toBeDisabled` expected _no expected value_ _(none)_
    - :443 `toHaveText` expected `'VALID'` _(literal)_
    - :445 `toBe` expected `'RSABSSA-SHA384-PSSZERO-Deterministic'` _(literal)_
    - :446 `toMatch` expected `/^prefix\s+= \(none — deterministic\)/m` _(regex)_
    - :447 `toBe` expected `'0'` _(literal)_
    - :448 `toMatch` expected `/^salt \(0-byte\)\s+= \(empty\)/m` _(regex)_
    - :449 `toMatch` expected `/native crypto\.subtle\.verify \(RSA-PSS\) → true/` _(regex)_
- `e-cash: the merchant runs two independent checks — a double spend fails on freshness while the signature is still valid` — e2e/claims.spec.ts:456
    - :464 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
    - :469 `toHaveText` expected _no expected value_ _(none)_
    - :472 `toHaveText` expected `''` _(literal)_
    - :475 `toHaveText` expected `'ACCEPTED'` _(literal)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :478 `toMatch` expected `/signature valid\?\s+true\s+\(bank's key authorizes it\)/` _(regex)_
    - :479 `toMatch` expected `/serial unseen\?\s+true\s+\(no double spend\)/` _(regex)_
    - :480 `toHaveText` expected `'Merchant accepted the coin.'` _(literal)_
    - :483 `toHaveText` expected `'DOUBLE SPEND'` _(literal)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :487 `toMatch` expected `/signature valid\?\s+true\s+\(still a genuine coin!\)/` _(regex)_
    - :488 `toMatch` expected `/serial unseen\?\s+false\s+\(already in the spent registry\)/` _(regex)_
    - :489 `toHaveText` expected _no expected value_ _(none)_
    - :495 `toHaveText` expected `'REJECTED'` _(literal)_
    - :498 `toBe` expected `serial` _(expression)_
    - :499 `toMatch` expected `/signature valid\?\s+false\s+\(no bank key → cannot forge\)/` _(regex)_
    - :500 `expect` expected _no expected value_ _(none)_
    - :501 `toHaveText` expected `'Forged coin rejected — signature does not verify.'` _(literal)_
    - :507 `toContainText` expected `serial, { timeout: 60000 }` _(expression)_
    - :509 `toBe` expected `serial` _(expression)_
    - :510 `toHaveText` expected `''` _(literal)_
    - :512 `toHaveText` expected `'ACCEPTED'` _(literal)_
    - :514 `expect` expected _no expected value_ _(none)_
    - :515 `toMatch` expected `/signature valid\?\s+true\s+\(bank's key authorizes it\)/` _(regex)_
    - :516 `toMatch` expected `/serial unseen\?\s+true\s+\(no double spend\)/` _(regex)_
- `voting: the chosen option is what gets counted, one token votes once, and a forged token is rejected` — e2e/claims.spec.ts:523
    - :531 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
    - :536 `toHaveText` expected `'COUNTED'` _(literal)_
    - :538 `toHaveText` expected `'Anonymous vote for Option B accepted.'` _(literal)_
    - :540 `expect` expected _no expected value_ _(none)_
    - :541 `toMatch` expected `/token signature valid\?\s+true\s+\(eligible voter\)/` _(regex)_
    - :542 `toMatch` expected `/token unused\?\s+true\s+\(one person, one vote\)/` _(regex)_
    - :546 `toHaveText` expected `'ALREADY VOTED'` _(literal)_
    - :547 `toHaveText` expected `'Vote rejected: token already used.'` _(literal)_
    - :550 `toMatch` expected `/token signature valid\?\s+true/` _(regex)_
    - :551 `toMatch` expected `/token unused\?\s+false/` _(regex)_
    - :554 `toHaveText` expected `'REJECTED'` _(literal)_
    - :557 `toBe` expected `token` _(expression)_
    - :558 `toMatch` expected `/token signature valid\?\s+false\s+\(no authority key → cannot forge\)/` _(regex)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :560 `toHaveText` expected _no expected value_ _(none)_
- `credentials: the same signature that validates over18 fails on over21 — the signature is bound to the exact claim` — e2e/claims.spec.ts:569
    - :577 `toBeEnabled` expected `{ timeout: 60000 }` _(expression)_
    - :580 `toHaveText` expected `'VALID'` _(literal)_
    - :582 `expect` expected _no expected value_ _(none)_
    - :583 `toMatch` expected `/issuer signature valid\?\s+true/` _(regex)_
    - :584 `toHaveText` expected `'Signature valid. Age and holder identity remain unverified.'` _(literal)_
    - :587 `toHaveText` expected `'REJECTED'` _(literal)_
    - :591 `expect` expected _no expected value_ _(none)_
    - :592 `toMatch` expected `/issuer signature valid\?\s+false\s+\(signature is bound to the signed claim\)/` _(regex)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :594 `toHaveText` expected _no expected value_ _(none)_
- `blind Schnorr: the curve equation verifies, and adding one to the scalar breaks it` — e2e/claims.spec.ts:603
    - :608 `toHaveText` expected `'VALID', { timeout: 30000 }` _(expression)_
    - :609 `toHaveText` expected _no expected value_ _(none)_
    - :615 `expect` expected _no expected value_ _(none)_
    - :617 `toMatch` expected `/verify: s·G == R' \+ c·P\s+→\s+true/` _(regex)_
    - :628 `toBe` expected `beta` _(expression)_
    - :629 `toBe` expected `r0` _(expression)_
    - :630 `toBe` expected `c` _(expression)_
    - :631 `toBe` expected `s0` _(expression)_
    - :632 `expect` expected _no expected value_ _(none)_
    - :635 `toHaveText` expected `'REJECTED'` _(literal)_
    - :640 `toBe` expected `s.slice(0, 12)` _(expression)_
    - :641 `toBe` expected `BigInt('0x${s.slice(-12)}') + 1n` _(expression)_
    - :642 `toMatch` expected `/verify: \(s\+1\)·G == R' \+ c·P\s+→\s+false/` _(regex)_
    - :643 `expect` expected _no expected value_ _(none)_
    - :644 `toHaveText` expected `'Tampered Schnorr signature rejected.'` _(literal)_
- `comparison: both engines really run, the table cells agree with the log, and the timings are measured` — e2e/claims.spec.ts:651
    - :658 `toHaveText` expected `'—'` _(literal)_
    - :659 `toHaveText` expected `'—'` _(literal)_
    - :662 `toHaveText` expected `'valid', { timeout: 60000 }` _(expression)_
    - :663 `toHaveText` expected `'valid'` _(literal)_
    - :668 `toMatch` expected `/^\d+\.\d{2} ms$/` _(regex)_
    - :669 `toMatch` expected `/^\d+\.\d{2} ms$/` _(regex)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :671 `expect` expected _no expected value_ _(none)_
    - :676 `toBe` expected `'true'` _(literal)_
    - :677 `toBe` expected `'true'` _(literal)_
- `all seven exhibits and the Challenge are reachable, exactly one at a time, by click and by arrow key` — e2e/claims.spec.ts:684
    - :687 `toHaveCount` expected `8` _(literal)_
    - :690 `toEqual` expected `['protocol', 'rfc9474', 'cash', 'voting', 'credentials', 'schnorr', 'compare', 'challenge']` _(expression)_
    - :694 `toHaveClass` expected `/\bactive\b/` _(regex)_
    - :696 `toBe` expected `1` _(literal)_
    - :697 `toBe` expected `1` _(literal)_
    - :698 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :700 `toBe` expected `1` _(literal)_
    - :705 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :707 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :709 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :711 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `changing the number mode or RFC variant retires a pending request` — e2e/claims.spec.ts:714
    - :737 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :738 `toBeDisabled` expected _no expected value_ _(none)_
- `RFC finalization describes an unsuccessful native check consistently` — e2e/claims.spec.ts:742
    - :749 `toHaveText` expected `'INVALID'` _(literal)_
    - :750 `toContainText` expected `'The browser rejected this RSASSA-PSS signature.'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1913 bytes)
- `scripts/challenge-mutations.mjs` (1498 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19922 bytes):

```markdown
## What It Is
This browser lab demonstrates blind signature workflows across three engines: a textbook RSA blind signature (`BigInt` modular arithmetic for blinding/unblinding), the **RFC 9474 blind RSA** construction specified by the IRTF Crypto Forum Research Group (full EMSA-PSS encoding with SHA-384, finalized signatures verified by the browser's native `crypto.subtle.verify`), and a Schnorr blind signature flow over `Ed25519`. The demo walks the full blind, sign, unblind, and verify lifecycle one real step at a time, with concrete transcripts for requester and signer views, an explicit "why blinding works" derivation, an optional small-numbers mode that runs the same primitives over a readable toy RSA key so learners can watch the blinding factor cancel, and an envelope animation of the blind/stamp/unblind mechanism. It also includes applied exhibits for Chaum-style e-cash, anonymous voting tokens, and self-asserted blind-signed bearer claims in which the merchant, ballot box, and verifier each perform a genuine signature check against the issuer's persistent public key. Blind signatures solve the problem of obtaining a valid signature on a message without revealing the message to the signer at issuance time. The code shows issuance unlinkability and concrete signature-verification checks; rejecting the demonstrated tampering does not establish security against every forgery attack.

The e-cash exhibit has one mint, one signing key and an in-memory set of spent serials. Reloading the page starts a fresh mint. Deployed payment systems need persistent redemption state and their own issuance, settlement and privacy rules.

The RFC 9474 engine is checked **byte-for-byte against the official Appendix A test vectors** for both the `RSABSSA-SHA384-PSS-Randomized` and `RSABSSA-SHA384-PSSZERO-Deterministic` variants. (Note: RFC 9474 §4.2 writes `EMSA-PSS-ENCODE(msg, bit_len(n))`, but the official vectors and the `RSASSA-PSS-VERIFY` it invokes require `emBits = bit_len(n) - 1`, which is what this implementation uses.)
```

Full README: https://github.com/systemslibrarian/crypto-lab-blind-sign/blob/HEAD/README.md

---

## PKI Chain

- **slug**: `crypto-lab-pki-chain`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pki-chain
- **live**: https://systemslibrarian.github.io/crypto-lab-pki-chain/
- **commit_sha**: `7e552cc6c53fe09d1c80f7f3bf4a2ad94ed81257` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #df8b2f
- **MISSING FIELDS**: verification

**Name (H1)**: PKI Chain  — _read from src/main.ts_

**Subtitle**: Certificate Chain Trust &middot; X.509 / RFC 5280 semantics  — _read from src/main.ts_

**Description**: Walk a Root → Intermediate → Leaf chain link-by-link, tampering, revoking, and compromising CAs while live crypto.subtle  — _read from src/main.ts_

**Why it matters**: Publicly trusted HTTPS depends on correct certificate issuance as well as strong cryptography. A stolen CA key or hijacked domain-validation path can put a valid certificate in an attacker&rsquo;s hands. See the real-world example  — _read from src/main.ts_

**Card copy**: Model how certificate chains are trusted, and what happens with a compromised CA, signed revocation evidence or stale OCSP responses under fail-open versus strict policy. Check Certificate Transparency proofs and compare reference ML-DSA sizes. Includes Chrome’s December 2026 distinction between CA keys and leaf keys; the teaching validator does not enforce Chrome policy.

**Chips**: X.509 · Certificate Transparency · CA Compromise · ML-DSA Sizes Only

**Implements**: ECDSA `src/ct.ts:339`, Merkle tree `src/ct.ts:171`, P-256 `src/ct.ts:374`, SHA-256 `src/ct.ts:110`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: ML-DSA `src/main.ts:181`

**References**: Dilithium, Kerberos, ML-DSA, P-384, RSA, Shor's algorithm, TLS 1.3

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/sp.2013.41` — first seen README.md:185 (2×)
- `10.1109/sp.2014.15` — first seen README.md:180 (2×)
- `10.1109/sp.2017.17` — first seen README.md:183 (2×)
- `10.17487/RFC5280` — first seen README.md:178 (2×)
- `10.17487/RFC6960` — first seen README.md:182 (2×)
- `10.17487/RFC6962` — first seen README.md:181 (2×)
- `10.17487/RFC8555` — first seen README.md:184 (2×)
- `10.17487/RFC9525` — first seen README.md:179 (2×)
- `doi.org/10.1109/sp.2013.41` — first seen README.md:185 (2×)
- `doi.org/10.1109/sp.2014.15` — first seen README.md:180 (2×)
- `doi.org/10.1109/sp.2017.17` — first seen README.md:183 (3×)
- `doi.org/10.17487/RFC5280` — first seen README.md:178 (2×)
- `doi.org/10.17487/RFC6960` — first seen README.md:182 (3×)
- `doi.org/10.17487/RFC6962` — first seen README.md:181 (2×)
- `doi.org/10.17487/RFC8555` — first seen README.md:184 (2×)
- `doi.org/10.17487/RFC9525` — first seen README.md:179 (2×)
- `draft-ietf-acme-dns-account-label-06` — first seen README.md:118 (2×)
- `eprint.iacr.org/2021/1447` — first seen README.md:168 (3×)
- `FIPS 204` — first seen README.md:54 (6×)
- `RFC 5280` — first seen README.md:62 (12×)
- `RFC 6960` — first seen README.md:58 (10×)
- `RFC 6962` — first seen README.md:53 (22×)
- `RFC 8446` — first seen README.md:109 (3×)
- `RFC 8555` — first seen README.md:117 (3×)
- `RFC 9525` — first seen README.md:109 (3×)
- `RFC 9846` — first seen README.md:95 (4×)
- `rfc5280` — first seen README.md:145 (1×)
- `rfc6960` — first seen README.md:111 (2×)
- `rfc6962` — first seen src/main.ts:903 (1×)
- `rfc8446` — first seen README.md:170 (1×)
- `rfc8555` — first seen README.md:117 (1×)
- `rfc9525` — first seen README.md:109 (1×)
- `rfc9846` — first seen README.md:95 (3×)

**README — What Can Go Wrong**:

```text
- **Trust anchor mismatch** — different operating systems and browsers ship different root CA bundles; a certificate trusted by Chrome may be rejected by an embedded application that pins its own trust store.
- **CA compromise blast radius** — key theft does not invalidate existing signatures or reveal descendant private keys. Policy can distrust an issuer’s subtree, but an unconstrained still-trusted issuer can also mint accepted impersonations of names served by a sibling. Signed name constraints must be enforced by the client. This lab implements a DNS-only subset, not complete X.509 path validation.
- **CRL and OCSP freshness** — signed status is only useful when it is current and from an authorized source. A valid signature on an old status does not establish current status. This lab demonstrates the difference with a directly issuer-signed JSON OCSP toy; it does not parse or authenticate CRL files.
- **CT log split-view attack** — a misbehaving log can show different views to different monitors, and verifying proofs does not catch it: inside each view nothing was rewritten, so every inclusion and consistency proof it hands out verifies. Detection comes from comparing signed tree heads across observers; two conflicting heads for one log are the proof of misbehaviour (RFC 6962 §5, §7.3). This lab generates and verifies proofs against one view, so it shows the limit rather than the detection.
- **Signature algorithm selection** — this lab configures ECDSA with P-256 and SHA-256. [RFC 9846 §4.2.3](https://www.rfc-editor.org/rfc/rfc9846.html#section-4.2.3) defines that pairing as the TLS scheme `ecdsa_secp256r1_sha256`. The ECDSA API specifies the curve and hash separately.
```

**Claims tested** (e2e/claims.spec.ts, 26 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:55
    - :55 `toBeVisible` expected _no expected value_ _(none)_
- `keyboard keeps its place after certificate selection and validation` — e2e/claims.spec.ts:58
    - :63 `toBeVisible` expected _no expected value_ _(none)_
    - :64 `expect` expected _no expected value_ _(none)_
    - :71 `expect` expected _no expected value_ _(none)_
    - :73 `expect` expected _no expected value_ _(none)_
- `keyboard focus stays on the revocation policy after validation updates` — e2e/claims.spec.ts:76
    - :81 `toHaveValue` expected `'allow-unknown'` _(literal)_
    - :83 `toContainText` expected `'Overall: FAIL'` _(literal)_
    - :84 `toHaveValue` expected `'require-current-good'` _(literal)_
    - :85 `expect` expected _no expected value_ _(none)_
    - :88 `toContainText` expected `'ACCEPTED under fail-open policy'` _(literal)_
    - :89 `toHaveValue` expected `'allow-unknown'` _(literal)_
    - :90 `expect` expected _no expected value_ _(none)_
- `keyboard focus stays on OCSP evidence through current and stale verdicts` — e2e/claims.spec.ts:93
    - :98 `toContainText` expected `'Overall: FAIL'` _(literal)_
    - :101 `toContainText` expected `'ACCEPTED under strict policy'` _(literal)_
    - :102 `toHaveValue` expected `'current-good'` _(literal)_
    - :103 `expect` expected _no expected value_ _(none)_
    - :106 `toContainText` expected `'Overall: FAIL'` _(literal)_
    - :107 `toContainText` expected `'Leaf=stale'` _(literal)_
    - :108 `expect` expected _no expected value_ _(none)_
    - :110 `expect` expected _no expected value_ _(none)_
    - :116 `toEqual` expected `[]` _(expression)_
- `keyboard focus stays on the simulated CRL and OCSP revocation checkboxes` — e2e/claims.spec.ts:119
    - :126 `toContainText` expected `'Overall: FAIL'` _(literal)_
    - :127 `toBeChecked` expected _no expected value_ _(none)_
    - :128 `expect` expected _no expected value_ _(none)_
    - :131 `toContainText` expected `'ACCEPTED under fail-open policy'` _(literal)_
    - :132 `toBeChecked` expected _no expected value_ _(none)_
    - :133 `expect` expected _no expected value_ _(none)_
- `the normal chain visibly checks intermediate dates along with root and leaf` — e2e/claims.spec.ts:137
    - :141 `toBe` expected `true` _(expression)_
    - :166 `expect` expected _no expected value_ _(none)_
    - :174 `expect` expected _no expected value_ _(none)_
    - :175 `expect` expected _no expected value_ _(none)_
    - :176 `toHaveClass` expected `/\bunknown\b/` _(regex)_
    - :178 `toBe` expected `'Overall: PASS — all ${rendered.length} checks passed.'` _(expression)_
    - :179 `toHaveClass` expected `/\bpass\b/` _(regex)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :183 `toHaveClass` expected `/\bfail\b/` _(regex)_
    - :184 `toBe` expected `rendered.length` _(expression)_
    - :214 `toHaveLength` expected `3` _(literal)_
    - :217 `expect` expected _no expected value_ _(none)_
    - :219 `expect` expected _no expected value_ _(none)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :237 `toHaveText` expected _no expected value_ _(none)_
- `the well-formed chain distinguishes valid signatures from absent revocation evidence` — e2e/claims.spec.ts:244
    - :249 `toBe` expected `true` _(expression)_
    - :251 `toBe` expected `'missing'` _(literal)_
    - :252 `toHaveClass` expected `/\bunknown\b/` _(regex)_
    - :265 `expect` expected _no expected value_ _(none)_
    - :267 `toHaveClass` expected `/trust-flow-on/` _(regex)_
- `tampering the ${node} certificate genuinely fails its signature, by name` — e2e/claims.spec.ts:287
    - :298 `expect` expected _no expected value_ _(none)_
    - :299 `toEqual` expected `TAMPER_CASCADE[node].slice().sort()` _(expression)_
    - :302 `expect` expected _no expected value_ _(none)_
    - :309 `expect` expected _no expected value_ _(none)_
    - :311 `toHaveClass` expected `/fail/` _(regex)_
    - :312 `toHaveClass` expected `/flipped/` _(regex)_
    - :316 `toBeVisible` expected _no expected value_ _(none)_
    - :317 `toHaveClass` expected `/fail/` _(regex)_
    - :318 `toContainText` expected `'flipped to FAIL'` _(literal)_
    - :319 `toHaveAttribute` expected `'href', '#step-${node}'` _(expression)_
    - :320 `toHaveText` expected `SIG_STEP[node]` _(expression)_
    - :322 `toHaveCount` expected `1` _(literal)_
    - :330 `toBe` expected `true` _(expression)_
    - :331 `toHaveCount` expected `0` _(literal)_
- `CRL revocation genuinely fails the chain and names the revocation check` — e2e/claims.spec.ts:335
    - :343 `toEqual` expected `['CRL revocation check']` _(expression)_
    - :347 `toBe` expected `true` _(expression)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :353 `toBe` expected `true` _(expression)_
- `OCSP revocation genuinely fails the chain and names the revocation check` — e2e/claims.spec.ts:356
    - :363 `toEqual` expected `['OCSP revocation check']` _(expression)_
    - :364 `toContainText` expected `'revoked'` _(literal)_
    - :368 `toBe` expected `true` _(expression)_
- `signed OCSP evidence stays distinct from the fail-open or strict policy choice` — e2e/claims.spec.ts:371
    - :375 `toBe` expected `'missing'` _(literal)_
    - :376 `toEqual` expected `['Revocation evidence policy']` _(expression)_
    - :380 `toBe` expected `true` _(expression)_
    - :381 `toBe` expected `'good'` _(literal)_
    - :382 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :386 `toBe` expected `'stale'` _(literal)_
    - :387 `toEqual` expected `['Revocation evidence policy']` _(expression)_
    - :388 `toContainText` expected `'Leaf=stale'` _(literal)_
    - :392 `toBe` expected `'unauthorized'` _(literal)_
    - :393 `toEqual` expected `['OCSP revocation check', 'Revocation evidence policy']` _(expression)_
    - :397 `toBe` expected `false` _(expression)_
    - :398 `toBe` expected `'unauthorized'` _(literal)_
    - :399 `toContainText` expected `'FAIL'` _(literal)_
    - :403 `toBe` expected `true` _(expression)_
    - :404 `toBe` expected `'stale'` _(literal)_
    - :405 `toContainText` expected `'fail-open policy'` _(literal)_
    - :406 `toContainText` expected `'RFC 6960'` _(literal)_
- `an unknown trust anchor rejects an otherwise perfect chain` — e2e/claims.spec.ts:409
    - :414 `toEqual` expected `['Trust anchor check']` _(expression)_
    - :417 `toBe` expected `true` _(expression)_
    - :424 `toBe` expected `true` _(expression)_
- `revocation and tamper stack without either verdict swallowing the other` — e2e/claims.spec.ts:428
    - :438 `toEqual` expected `['CRL revocation check', 'Leaf signature', 'Trust anchor check'].sort()` _(expression)_
    - :441 `expect` expected _no expected value_ _(none)_
- `CA compromise drops trust down the subtree while the signatures stay valid` — e2e/claims.spec.ts:448
    - :455 `toEqual` expected `[false, true, true]` _(expression)_
    - :457 `toBe` expected `true` _(expression)_
    - :458 `toContainText` expected `'signature still verifies'` _(literal)_
    - :463 `toEqual` expected `[true, true, true]` _(expression)_
    - :464 `toBe` expected `true` _(expression)_
    - :468 `toBe` expected `true` _(expression)_
- `the marked subtree stays separate from the selected trust store` — e2e/claims.spec.ts:471
    - :474 `toHaveText` expected `'Rejected'` _(literal)_
    - :475 `toHaveText` expected `['None']` _(expression)_
    - :477 `toBe` expected `true` _(expression)_
    - :478 `toContainText` expected `'all links are trusted'` _(literal)_
    - :480 `toHaveCount` expected `2` _(literal)_
    - :481 `toHaveText` expected `'Rejected'` _(literal)_
- `regression: Exhibit 4 must not claim a tampered signature verifies` — e2e/claims.spec.ts:484
    - :494 `toBe` expected `false` _(expression)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :504 `expect` expected _no expected value_ _(none)_
    - :505 `expect` expected _no expected value_ _(none)_
    - :506 `expect` expected _no expected value_ _(none)_
    - :507 `expect` expected _no expected value_ _(none)_
- `Exhibit 4 reads honestly in all four tamper x compromise states` — e2e/claims.spec.ts:517
    - :532 `toMatch` expected _no expected value_ _(none)_
    - :536 `toMatch` expected _no expected value_ _(none)_
    - :544 `toBe` expected _no expected value_ _(none)_
    - :547 `toContainText` expected `'All three signatures verify. No CA is marked as compromised'` _(literal)_
    - :548 `toHaveClass` expected `/is-compromise/` _(regex)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :555 `toBe` expected _no expected value_ _(none)_
    - :558 `toContainText` expected `'No CA is marked as compromised'` _(literal)_
    - :559 `toContainText` expected `'signature fails'` _(literal)_
    - :565 `expect` expected _no expected value_ _(none)_
    - :566 `toEqual` expected `[false, true, true]` _(expression)_
    - :567 `toContainText` expected `'Both failure modes are running at once'` _(literal)_
    - :573 `toBe` expected `true` _(expression)_
    - :574 `toEqual` expected `[false, true, true]` _(expression)_
    - :575 `toContainText` expected `'every signature still verifies'` _(literal)_
    - :576 `toHaveClass` expected `/is-compromise/` _(regex)_
- `regression: no tamper x compromise combination lets the panels contradict` — e2e/claims.spec.ts:586
    - :596 `expect` expected _no expected value_ _(none)_
    - :605 `expect` expected _no expected value_ _(none)_
    - :615 `toBe` expected `true` _(expression)_
- `regression: Reset lab is reachable after any change, and restores everything` — e2e/claims.spec.ts:620
    - :628 `toBeDisabled` expected _no expected value_ _(none)_
    - :631 `toBeEnabled` expected _no expected value_ _(none)_
    - :633 `toContainText` expected `'Log size: 0'` _(literal)_
    - :634 `toBeDisabled` expected _no expected value_ _(none)_
    - :637 `toBeEnabled` expected _no expected value_ _(none)_
    - :639 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :642 `toBeEnabled` expected _no expected value_ _(none)_
    - :644 `toHaveAttribute` expected _no expected value_ _(none)_
    - :659 `toBeEnabled` expected _no expected value_ _(none)_
    - :662 `toBe` expected `true` _(expression)_
    - :663 `toContainText` expected `'Log size: 0'` _(literal)_
    - :664 `toBeChecked` expected _no expected value_ _(none)_
    - :665 `toBeChecked` expected _no expected value_ _(none)_
    - :666 `toHaveValue` expected `'none'` _(literal)_
    - :667 `toHaveValue` expected `'allow-unknown'` _(literal)_
    - :668 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :669 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :670 `toContainText` expected `'No monitor check run'` _(literal)_
    - :671 `toHaveClass` expected `/unknown/` _(regex)_
    - :672 `toBeDisabled` expected _no expected value_ _(none)_
- `inclusion proofs are O(log n) and rebuild exactly the stored root` — e2e/claims.spec.ts:677
    - :680 `toContainText` expected `'Log size: 4'` _(literal)_
    - :683 `toHaveCount` expected `4` _(literal)_
    - :690 `toHaveCount` expected `1` _(literal)_
    - :691 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :693 `toBe` expected `2` _(literal)_
    - :696 `toContainText` expected `'(${siblings} total)'` _(expression)_
    - :700 `toHaveLength` expected `2` _(literal)_
    - :701 `toBe` expected `hashes[1]` _(expression)_
    - :702 `toHaveText` expected `'='` _(literal)_
    - :703 `toHaveClass` expected `/pass/` _(regex)_
    - :704 `toContainText` expected _no expected value_ _(none)_
    - :707 `toContainText` expected `'leaf ${i} is provably in the log'` _(expression)_
    - :712 `expect` expected _no expected value_ _(none)_
- `consistency proofs verify, and misissuance retires them` — e2e/claims.spec.ts:715
    - :721 `toContainText` expected `'old=2 → new=3'` _(literal)_
    - :722 `toContainText` expected `'verify=true'` _(literal)_
    - :723 `toHaveText` expected `'true'` _(literal)_
    - :729 `toContainText` expected `'Log size: 4'` _(literal)_
    - :730 `toHaveText` expected `'Consistency proof: Not generated.'` _(literal)_
    - :731 `toHaveCount` expected `0` _(literal)_
    - :735 `toHaveClass` expected `/fail/` _(regex)_
    - :736 `toContainText` expected `'CN=Compromised DigiNotar CA'` _(literal)_
- `CT controls unlock as the log grows rather than staying dead` — e2e/claims.spec.ts:739
    - :741 `toBeDisabled` expected _no expected value_ _(none)_
    - :742 `toBeDisabled` expected _no expected value_ _(none)_
    - :745 `toBeEnabled` expected _no expected value_ _(none)_
    - :746 `toBeDisabled` expected _no expected value_ _(none)_
    - :749 `toBeEnabled` expected _no expected value_ _(none)_
    - :753 `toBeDisabled` expected _no expected value_ _(none)_
    - :754 `toBeDisabled` expected _no expected value_ _(none)_
- `the PQ bars are drawn to the scale they claim, from the live signature` — e2e/claims.spec.ts:759
    - :776 `toHaveLength` expected `3` _(literal)_
    - :780 `expect` expected _no expected value_ _(none)_
    - :782 `toBe` expected _no expected value_ _(none)_
    - :787 `toBe` expected _no expected value_ _(none)_
    - :794 `toBe` expected _no expected value_ _(none)_
    - :798 `toBe` expected `100` _(literal)_
    - :802 `toHaveText` expected `'ML-DSA-44'` _(literal)_
    - :803 `toContainText` expected `'FIPS 204 reference'` _(literal)_
    - :805 `toHaveText` expected `'ECDSA P-256'` _(literal)_
    - :806 `toContainText` expected `'measured live'` _(literal)_
- `no element carrying the hidden attribute is actually rendered` — e2e/claims.spec.ts:811
    - :831 `toEqual` expected `[]` _(expression)_
- `sibling key integrity differs from identity impersonation` — e2e/claims.spec.ts:835
    - :840 `toContainText` expected `'Root-signed name constraint: REJECTS'` _(literal)_
    - :841 `toContainText` expected `'Forged leaf signature: VERIFIED'` _(literal)_
    - :842 `toContainText` expected `'B’s legitimate identity: ACCEPTED'` _(literal)_
    - :844 `toContainText` expected `'Previous results retired'` _(literal)_
    - :845 `toHaveCount` expected `0` _(literal)_
    - :847 `toContainText` expected `'Attacker identity: ACCEPTED — IMPERSONATION'` _(literal)_
    - :848 `toContainText` expected `'Chain checks: PASS'` _(literal)_
    - :849 `toHaveCount` expected `1` _(literal)_
    - :850 `toContainText` expected `'An intact sibling key does not prevent impersonation'` _(literal)_
    - :852 `toHaveText` expected `'Not run.'` _(literal)_
    - :853 `toHaveValue` expected `'constrained'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1887 bytes)
- `scripts/challenge-mutations.mjs` (1589 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 29246 bytes):

```markdown
## What It Is

This browser-native lab demonstrates Public Key Infrastructure (PKI) certificate chain trust using real WebCrypto ECDSA P-256 signatures. A Root CA signs an Intermediate CA certificate, which in turn signs a Leaf certificate; every signature is verified in-browser using `crypto.subtle`. The demo also covers Certificate Transparency (CT) — an append-only Merkle log where certificates are submitted and inclusion proofs are generated and verified using SHA-256. Authentication depends on the CA signatures and the client’s trust policy; a successful signature check alone cannot establish that issuance was legitimate.
```

Full README: https://github.com/systemslibrarian/crypto-lab-pki-chain/blob/HEAD/README.md

---

## Ring Sign

- **slug**: `crypto-lab-ring-sign`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ring-sign
- **live**: https://systemslibrarian.github.io/crypto-lab-ring-sign/
- **commit_sha**: `6ca8ebda0410958e36bd338c7696359fcc9f2c6a` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PRIVACY  ·  **level**: intermediate  ·  **--accent**: #5ce0b6
- **MISSING FIELDS**: mutations

**Name (H1)**: Ring Signatures  — _read from src/main.ts_

**Subtitle**: LSAG · key-image linkable · vs. group signatures  — _read from src/main.ts_

**Description**: Sign a message as one of several ring members and watch the verifier confirm the signature while signer ambiguity remains computational under the stated LSAG model — then reuse a key to expose the linkable key image and compare it with a manager-issued credential that uses a stable pseudonym.  — _read from src/main.ts_

**Why it matters**: Ring signatures give Monero-style spend privacy: membership is provable, the signer stays hidden. Key images stop double-spends without breaking anonymity, and the separate credential model shows who can link repeat signatures and who can look up the enrolled name.  — _read from src/main.ts_

**Card copy**: Sign as one member of a group without revealing which one: LSAG ring signatures with key images that catch double-spends, group signatures a manager can open, and how Monero keeps transactions private.

**Chips**: LSAG · Key Image · Group Signatures · Monero

**Implements**: ECDSA `src/group.ts:52`, Ed25519 `src/ring.ts:436`, Hash-to-curve `src/ring.ts:170`, P-256 `src/group.ts:89`, SHA-256 `src/group.ts:53`, SHA-512 `src/ring.ts:146`

**Attacks shown**: _none derived_

**References**: BLS signatures, Bulletproofs, Direct Anonymous Attestation, EC point arithmetic, EdDSA, FROST, Pairing, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-45682-1_32` — first seen README.md:80 (2×)
- `10.1007/3-540-46416-6_22` — first seen README.md:84 (2×)
- `10.1007/978-3-540-27800-9_28` — first seen README.md:79 (3×)
- `10.1109/csf.2019.00014` — first seen README.md:83 (2×)
- `10.1515/popets-2018-0025` — first seen README.md:82 (2×)
- `10.17487/rfc9380` — first seen README.md:81 (3×)
- `doi.org/10.1007/3-540-45682-1_32` — first seen README.md:80 (2×)
- `doi.org/10.1007/3-540-46416-6_22` — first seen README.md:84 (2×)
- `doi.org/10.1007/978-3-540-27800-9_28` — first seen README.md:79 (2×)
- `doi.org/10.1109/csf.2019.00014` — first seen README.md:83 (2×)
- `doi.org/10.1515/popets-2018-0025` — first seen README.md:82 (2×)
- `doi.org/10.17487/rfc9380` — first seen README.md:81 (2×)
- `ePrint 2004/027` — first seen src/main.ts:960 (1×)
- `ePrint 2019/654` — first seen README.md:51 (1×)
- `eprint.iacr.org/2019/654` — first seen README.md:51 (1×)
- `RFC 8032` — first seen README.md:22 (1×)
- `RFC 9380` — first seen README.md:22 (7×)

**Stated limitations (page)**:

- _(caveat, src/main.ts)_ Teaching honesty: this exhibit sends each member's P-256 public key in the clear inside every signature, so two signatures from the same member are trivially linkable and only the credential-to-identity mapping is hidden. The manager verifies both signatures before looking up the credential in its registry. The repeated public key makes signatures from the same credential linkable to every verifier.
- _(caveat, src/main.ts)_ Careful with the word "unconditional". LSAG's signer ambiguity is computational, not information-theoretic: the proof reduces to the DDH assumption on the curve in the random-oracle model. An adversary with unbounded computing power, or a break in DDH on edwards25519, could identify the signer. Some ring signatures really are unconditional — the original Rivest-Shamir-Tauman construction is unconditionally signer-ambiguous. LSAG trades that away to buy linkability: the key image is a deterministic function of the signer's secret, so signer ambiguity can only be computational. "No opener exists" and "anonymity holds against any adversary" are different claims; only the first is true here.

**README — What Can Go Wrong**:

```text
- Reused signer secret in multiple ring spends: the key image repeats, which breaks unlinkability for that signer and exposes a double-spend attempt.
- Invalid challenge-chain arithmetic: if any challenge or response is computed against the wrong ring member ordering, verification fails because the chain no longer closes at `c0`.
- Weak or malformed curve points: accepting small-order or non-torsion-free points can break security assumptions for Edwards-curve signature verification.
- Mis-bound group credentials: if the verifier does not ensure the presented member public key matches the manager-issued credential, a forged identity binding can slip through.
- Oversold anonymity set: a large nominal ring does not guarantee strong privacy if decoy selection is poor or the application leaks metadata outside the signature itself.
- Hash-to-curve profile confusion: the pinned RFC 9380 `hashToCurve()` already clears the cofactor. This teaching implementation deliberately retains one additional `clearCofactor()` multiplication for compatibility with its earlier explicit subgroup step, so it does not claim byte-for-byte RFC suite output. Signer and verifier consistently use the same documented profile.
```

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:73
    - :73 `toBeVisible` expected `{ timeout: 20_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:84
    - :84 `toBeEnabled` expected `{ timeout: 20_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:89
    - :89 `toHaveCount` expected `size` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:131
    - :131 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:132
    - :132 `toHaveCount` expected `0` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:136
    - :136 `toEqual` expected `[]` _(expression)_
- `a fresh signature closes its own chain, and the badge follows the chain` — e2e/claims.spec.ts:139
    - :140 `toHaveText` expected `'Verification: no signature yet'` _(literal)_
    - :141 `toHaveCount` expected `0` _(literal)_
    - :149 `expect` expected _no expected value_ _(none)_
    - :150 `toMatch` expected `CHAIN_VALUE` _(expression)_
    - :151 `toBe` expected `chain[0]` _(expression)_
    - :153 `toHaveText` expected `/chain closed: c.* == c0/` _(regex)_
    - :154 `toHaveClass` expected `/chain-badge-ok/` _(regex)_
    - :155 `toHaveText` expected `'Verification: valid ring signature'` _(literal)_
    - :159 `toHaveCount` expected `1` _(literal)_
    - :160 `toHaveClass` expected `/ring-edge-closed/` _(regex)_
    - :161 `toHaveClass` expected `/ring-edge-broken/` _(regex)_
    - :164 `toMatch` expected `KEY_IMAGE` _(expression)_
- `every ring-size counter agrees with every other, at three sizes` — e2e/claims.spec.ts:167
    - :174 `toHaveCount` expected `size` _(expression)_
    - :175 `toHaveCount` expected `size` _(expression)_
    - :176 `toHaveCount` expected `size` _(expression)_
    - :177 `toHaveCount` expected `size` _(expression)_
    - :178 `toHaveCount` expected `size` _(expression)_
    - :179 `toHaveLength` expected `size + 1` _(expression)_
    - :183 `toHaveText` expected `String(size)` _(expression)_
    - :184 `toHaveAttribute` expected `'aria-valuenow', String(size)` _(expression)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :191 `toEqual` expected _no expected value_ _(none)_
- `the verifier sees a valid signature that names no signer` — e2e/claims.spec.ts:197
    - :201 `toHaveText` expected `'Verification: valid ring signature'` _(literal)_
    - :204 `toBe` expected `-1` _(literal)_
    - :205 `toBe` expected `-1` _(literal)_
    - :206 `toHaveCount` expected `0` _(literal)_
    - :207 `toHaveText` expected _no expected value_ _(none)_
    - :215 `toHaveLength` expected `5` _(literal)_
    - :217 `toMatch` expected `/^s\d+$/` _(regex)_
    - :218 `toMatch` expected `RESPONSE_VALUE` _(expression)_
    - :219 `toBe` expected `false` _(expression)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :229 `toEqual` expected `['ring', 'c0Hex', 'responsesHex', 'keyImageHex', 'message']` _(expression)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :235 `toBe` expected `3` _(literal)_
    - :236 `toBe` expected `3` _(literal)_
    - :237 `toHaveCount` expected `1` _(literal)_
    - :238 `toHaveCount` expected `1` _(literal)_
    - :239 `toContainText` expected `'The secret closed s3'` _(literal)_
- `the verifier's view withholds every disclosure, not just the ring highlight` — e2e/claims.spec.ts:242
    - :248 `toBe` expected `2` _(literal)_
    - :251 `toHaveText` expected _no expected value_ _(none)_
    - :254 `toHaveCount` expected `0` _(literal)_
    - :255 `toContainText` expected `'omitted from the verifier view'` _(literal)_
    - :261 `toBe` expected `-1` _(literal)_
    - :262 `toBe` expected `-1` _(literal)_
    - :263 `toHaveCount` expected `0` _(literal)_
    - :264 `toContainText` expected `'s2'` _(literal)_
    - :265 `expect` expected _no expected value_ _(none)_
    - :268 `toBeDisabled` expected _no expected value_ _(none)_
    - :269 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :270 `toContainText` expected `'A verifier holds no such control'` _(literal)_
    - :274 `toBeEnabled` expected _no expected value_ _(none)_
    - :275 `toBe` expected `2` _(literal)_
    - :276 `toBe` expected `2` _(literal)_
- `the literature boundaries scope signer ambiguity and the hash-to-curve profile` — e2e/claims.spec.ts:279
    - :281 `toHaveText` expected `'Computational signer ambiguity'` _(literal)_
    - :282 `toContainText` expected `'Matching field shape is not an anonymity proof'` _(literal)_
    - :283 `toContainText` expected `'DDH in the random-oracle model'` _(literal)_
    - :286 `toContainText` expected `'hashToCurve() call already returns a subgroup-cleared point'` _(literal)_
    - :287 `toContainText` expected `'not claimed to be byte-for-byte RFC suite output'` _(literal)_
- `the revealed slot follows the signature on screen, not the signer dropdown` — e2e/claims.spec.ts:290
    - :296 `toBe` expected `3` _(literal)_
    - :303 `toBe` expected `3` _(literal)_
    - :304 `toBe` expected `node` _(expression)_
    - :305 `toHaveCount` expected `1` _(literal)_
    - :306 `toHaveCount` expected `1` _(literal)_
    - :307 `toContainText` expected `'The secret closed s3'` _(literal)_
- `flipping one response byte breaks the chain and the page names the cause` — e2e/claims.spec.ts:310
    - :317 `toBeVisible` expected _no expected value_ _(none)_
    - :320 `toHaveLength` expected `clean.length` _(expression)_
    - :323 `toBe` expected `clean[0]` _(expression)_
    - :324 `toBe` expected `false` _(expression)_
    - :325 `toBe` expected `broken[0]` _(expression)_
    - :328 `toHaveText` expected `/chain broken: c.* ≠ c0/` _(regex)_
    - :329 `toHaveClass` expected `/chain-badge-fail/` _(regex)_
    - :330 `toHaveClass` expected `/ring-edge-broken/` _(regex)_
    - :331 `toHaveClass` expected `/ring-edge-closed/` _(regex)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :338 `expect` expected _no expected value_ _(none)_
    - :339 `expect` expected _no expected value_ _(none)_
- `verifying against a modified message is rejected, and the page names the cause` — e2e/claims.spec.ts:342
    - :349 `toBeVisible` expected _no expected value_ _(none)_
    - :354 `toBe` expected `clean[0]` _(expression)_
    - :355 `toBe` expected `false` _(expression)_
    - :356 `toBe` expected `broken[0]` _(expression)_
    - :358 `toHaveText` expected `/chain broken: c.* ≠ c0/` _(regex)_
    - :359 `toHaveClass` expected `/chain-badge-fail/` _(regex)_
    - :360 `toHaveClass` expected `/ring-edge-broken/` _(regex)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
- `changing the ring retracts the verdict` — e2e/claims.spec.ts:369
    - :372 `toBeVisible` expected _no expected value_ _(none)_
    - :377 `toHaveText` expected `'Verification: no signature yet'` _(literal)_
    - :378 `toHaveCount` expected `0` _(literal)_
    - :379 `toHaveCount` expected `0` _(literal)_
    - :380 `toHaveCount` expected `0` _(literal)_
    - :381 `toHaveCount` expected `0` _(literal)_
    - :382 `toHaveCount` expected `0` _(literal)_
    - :383 `expect` expected _no expected value_ _(none)_
- `editing the message retracts the verdict` — e2e/claims.spec.ts:386
    - :389 `toHaveCount` expected `1` _(literal)_
    - :395 `toHaveText` expected `'Verification: no signature yet'` _(literal)_
    - :396 `toHaveCount` expected `0` _(literal)_
    - :397 `toHaveCount` expected `0` _(literal)_
    - :398 `toHaveCount` expected `0` _(literal)_
    - :399 `toHaveCount` expected `0` _(literal)_
    - :400 `expect` expected _no expected value_ _(none)_
    - :405 `toBe` expected `chain[0]` _(expression)_
    - :406 `toHaveText` expected `'Verification: valid ring signature'` _(literal)_
- `editing during the challenge walk cancels every late continuation` — e2e/claims.spec.ts:409
    - :411 `toBeDisabled` expected _no expected value_ _(none)_
    - :415 `toHaveCount` expected `6` _(literal)_
    - :418 `toBeEnabled` expected _no expected value_ _(none)_
    - :419 `toHaveText` expected `'Verification: no signature yet'` _(literal)_
    - :422 `toHaveText` expected `'Verification: no signature yet'` _(literal)_
    - :423 `toHaveCount` expected `0` _(literal)_
    - :424 `toHaveCount` expected `0` _(literal)_
    - :425 `toHaveCount` expected `0` _(literal)_
- `the ledger rejects the repeat key image and accepts distinct ones` — e2e/claims.spec.ts:428
    - :431 `toHaveCount` expected `2` _(literal)_
    - :434 `toHaveLength` expected `2` _(literal)_
    - :435 `toMatch` expected `KEY_IMAGE` _(expression)_
    - :440 `toBe` expected `true` _(expression)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :444 `toHaveClass` expected `/ledger-ok/` _(regex)_
    - :445 `toContainText` expected `'accepted (new key image)'` _(literal)_
    - :446 `toHaveClass` expected `/ledger-reject/` _(regex)_
    - :447 `toContainText` expected `'REJECTED double-spend (image already spent)'` _(literal)_
    - :448 `toContainText` expected `'The rejected line proves'` _(literal)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :459 `toHaveCount` expected `0` _(literal)_
    - :460 `toBeDisabled` expected _no expected value_ _(none)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :462 `expect` expected _no expected value_ _(none)_
    - :469 `toHaveCount` expected `2` _(literal)_
    - :472 `toBe` expected `distinct[1].trim()` _(expression)_
    - :473 `expect` expected _no expected value_ _(none)_
    - :474 `toHaveCount` expected `0` _(literal)_
    - :475 `toHaveCount` expected `2` _(literal)_
    - :476 `toContainText` expected `'Every submission was accepted'` _(literal)_
- `ledger messages are inert text, and a new ring retires the old ledger` — e2e/claims.spec.ts:479
    - :483 `toHaveCount` expected `2` _(literal)_
    - :485 `toHaveText` expected `payload` _(expression)_
    - :486 `toHaveCount` expected `0` _(literal)_
    - :487 `toHaveAttribute` expected `'data-xss', 'executed'` _(expression)_
    - :490 `toHaveCount` expected `0` _(literal)_
    - :491 `toBeDisabled` expected _no expected value_ _(none)_
    - :492 `toHaveText` expected `'Key image A: pending'` _(literal)_
- `the timing sweep charts exactly the samples it claims to have fitted` — e2e/claims.spec.ts:495
    - :496 `toHaveCount` expected `0` _(literal)_
    - :499 `toHaveCount` expected `10, { timeout: 120_000 }` _(expression)_
    - :500 `toBeEnabled` expected _no expected value_ _(none)_
    - :501 `toBeVisible` expected _no expected value_ _(none)_
    - :505 `toBe` expected `10` _(literal)_
    - :508 `toHaveCount` expected `samples` _(expression)_
    - :509 `toHaveCount` expected `samples` _(expression)_
    - :512 `toHaveLength` expected `samples` _(expression)_
    - :517 `toBe` expected `'2'` _(literal)_
    - :518 `toBe` expected `'11'` _(literal)_
    - :530 `toBe` expected `signR2 >= 0.9 && verifyR2 >= 0.9` _(expression)_
    - :532 `expect` expected _no expected value_ _(none)_
    - :538 `expect` expected _no expected value_ _(none)_
    - :539 `expect` expected _no expected value_ _(none)_
    - :540 `expect` expected _no expected value_ _(none)_
- `the group readout counts the signatures it was actually given, and only the manager names the signer` — e2e/claims.spec.ts:543
    - :546 `toBeDisabled` expected _no expected value_ _(none)_
    - :547 `toHaveText` expected `'Verifier result: no signature yet'` _(literal)_
    - :548 `toHaveText` expected `'Manager open result: not opened yet'` _(literal)_
    - :553 `expect` expected _no expected value_ _(none)_
    - :563 `toHaveText` expected _no expected value_ _(none)_
    - :566 `toEqual` expected `{ total: 1, distinct: 1, linked: 1 }` _(expression)_
    - :570 `toEqual` expected `{ total: 2, distinct: 1, linked: 2 }` _(expression)_
    - :571 `toContainText` expected _no expected value_ _(none)_
    - :579 `toEqual` expected `{ total: 3, distinct: 2, linked: 1 }` _(expression)_
    - :582 `expect` expected _no expected value_ _(none)_
    - :583 `toHaveText` expected `'Manager open result: not opened yet'` _(literal)_
    - :588 `toHaveText` expected `'Manager open result: ${members[2]}'` _(expression)_
- `changing a group-signature subject retires the current evidence but preserves history` — e2e/claims.spec.ts:591
    - :595 `toHaveText` expected _no expected value_ _(none)_
    - :599 `toHaveText` expected `'Manager open result: not opened yet'` _(literal)_
    - :602 `toHaveText` expected `'Verifier result: no signature yet'` _(literal)_
    - :603 `toHaveText` expected `'Signer identity to verifier: no signature yet'` _(literal)_
    - :604 `toHaveText` expected `'Manager open result: not opened yet'` _(literal)_
    - :605 `toBeDisabled` expected _no expected value_ _(none)_
    - :608 `toContainText` expected `'Verified signatures in this session: 2'` _(literal)_
    - :610 `toHaveText` expected `'Verifier result: no signature yet'` _(literal)_
    - :611 `toHaveText` expected `'Signer identity to verifier: no signature yet'` _(literal)_
    - :612 `toBeDisabled` expected _no expected value_ _(none)_
- `a quoted message cannot break out of the input it is rendered back into` — e2e/claims.spec.ts:615
    - :633 `toHaveCount` expected `0` _(literal)_
    - :635 `toHaveCount` expected `0` _(literal)_
    - :636 `toHaveAttribute` expected `'data-xss', 'executed'` _(expression)_
    - :639 `toHaveValue` expected `payload` _(expression)_
- `rejected credential and member checks withhold attribution and leave verified history intact` — e2e/claims.spec.ts:643
    - :648 `toBeEnabled` expected _no expected value_ _(none)_
    - :649 `toContainText` expected `'Verified signatures in this session: 1'` _(literal)_
    - :661 `toContainText` expected `'rejected'` _(literal)_
    - :662 `toContainText` expected `'attribution withheld'` _(literal)_
    - :663 `toBeDisabled` expected _no expected value_ _(none)_
    - :666 `toContainText` expected `'Verified signatures in this session: 2'` _(literal)_
    - :668 `toContainText` expected `'Member Alpha'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**verification/ manifest** (1 file(s)):

- `verification/manifest.yaml` (3454 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14309 bytes):

```markdown
## What It Is
This demo compares LSAG-style ring signatures with a separate model of manager-issued pseudonymous credentials. In the code, ring members are built from WebCrypto Ed25519 keys and verified with real Ed25519 curve arithmetic, while the group-signature exhibit uses P-256 ECDSA credentials issued by a manager. The problem being illustrated is how to prove membership in a set without publicly revealing which specific member acted. LSAG signer ambiguity is a conditional computational claim under the paper's DDH/random-oracle model; linkability comes from per-key images. The credential model instead exposes a stable member pseudonym, and its manager verifies both signatures before looking up the enrolled name. The final Challenge runs student-written Python against fresh verified LSAG transcripts and measures the difference between one-transcript ambiguity and cross-signature linkability.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ring-sign/blob/HEAD/README.md

---

## ECDSA Forge

- **slug**: `crypto-lab-ecdsa-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ecdsa-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/
- **commit_sha**: `38079c3f175237a655a3f43e6823e1474d02bdce` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | ATTACKS  ·  **level**: intermediate  ·  **--accent**: var(--pub)
- **MISSING FIELDS**: verification

**Name (H1)**: ECDSA Forge  — _read from src/main.ts_

**Subtitle**: Elliptic-Curve Signatures · secp256k1 / P-256 · RFC 6979  — _read from src/main.ts_

**Description**: Generate keys, sign a message, and watch a reused nonce k across two signatures algebraically recover the private key — then swap in RFC 6979 deterministic nonces as the fix.  — _read from src/main.ts_

**Why it matters**: ECDSA can authenticate TLS certificates, Bitcoin and Ethereum transactions, SSH sessions, and passkey assertions. A single repeated nonce — from a weak RNG or a bug — has drained real wallets and cracked consoles. Correct deterministic nonce derivation avoids dependence on fresh randomness for each signature. Bugs, faults, and side channels still matter.  — _read from src/main.ts_

**Card copy**: Sign and verify ECDSA on secp256k1 and P-256, see deterministic nonces (RFC 6979), and recover a private key from signatures that reused a nonce.

**Chips**: ECDSA · secp256k1 · RFC 6979 · Nonce Reuse

**Implements**: EC point arithmetic `src/ecdsa.ts:229`, ECDSA `src/attack.ts:13`, HMAC `src/rfc6979.ts:88`, P-256 `src/ecdsa.ts:2`, secp256k1 `src/ecdsa.ts:1`, SHA-256 `src/rfc6979.ts:83`

**Attacks shown**: Discrete log `src/content.ts:40`, Key recovery `src/content.ts:137`, Lattice reduction `README.md:47`, Nonce reuse `src/attack.ts:36`, Side-channel (unspecified) `src/main.ts:294`, Signature malleability `src/main.ts:508`

**Comment-only (named in code comments, not executed)**: HMAC-DRBG `src/rfc6979.ts:101`

**References**: Ed25519, HMAC-DRBG, RSA, RSA-PSS, Schnorr, TLS 1.3, WebAuthn

**Standards body**: IETF, NIST, SECG

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/s102070100002` — first seen README.md:115 (2×)
- `10.1109/eurosp.2018.00031` — first seen README.md:121 (2×)
- `10.1109/icbc67748.2026.11575555` — first seen README.md:119 (2×)
- `10.17487/rfc6979` — first seen README.md:117 (2×)
- `10.48550/arXiv.2611.18449` — first seen README.md:120 (2×)
- `10.6028/nist.fips.186-5` — first seen README.md:116 (2×)
- `arXiv:2611.18449v1` — first seen README.md:120 (3×)
- `doi.org/10.1007/s102070100002` — first seen README.md:115 (2×)
- `doi.org/10.1109/eurosp.2018.00031` — first seen README.md:121 (2×)
- `doi.org/10.1109/icbc67748.2026.11575555` — first seen README.md:119 (2×)
- `doi.org/10.17487/rfc6979` — first seen README.md:117 (2×)
- `doi.org/10.48550/arXiv.2611.18449` — first seen README.md:120 (2×)
- `doi.org/10.6028/nist.fips.186-5` — first seen README.md:116 (4×)
- `ePrint 2025/705` — first seen README.md:36 (4×)
- `eprint.iacr.org/2025/705` — first seen README.md:36 (5×)
- `FIPS 186-5` — first seen README.md:19 (9×)
- `FIPS PUB 186-5` — first seen README.md:116 (2×)
- `fips186-5` — first seen src/content.ts:85 (4×)
- `RFC 6979` — first seen README.md:5 (66×)
- `RFC 8032` — first seen README.md:98 (2×)
- `rfc6979` — first seen README.md:62 (26×)
- `rfc8032` — first seen README.md:98 (2×)

**README — What Can Go Wrong**:

```text
- This demo uses @noble/curves for scalar multiplication and curve arithmetic. Production systems also need comprehensive side-channel controls and hardened key management.
- The nonce reuse attack here is real. Under one key, reusing nonce k for distinct message hashes permits private key recovery when the required differences are invertible. Identical deterministic signatures do not provide those distinct equations.
- Distinct nonce values are not sufficient by themselves: if `k2 = a*k1 + b (mod n)` for attacker-known or feasibly guessed coefficients and the recovery denominator is invertible, two signatures can also reveal the key. The interactive derivation remains intentionally limited to exact reuse; see [ePrint 2025/705](https://eprint.iacr.org/2025/705).
- The deterministic signer follows RFC 6979's continued HMAC_DRBG sequence and [verified erratum EID 3812](https://www.rfc-editor.org/errata/eid3812) when `r = 0` or `s = 0`. FIPS 186-5 §6.4.1 instead makes deterministic ECDSA output failure in that vanishingly rare case; this lab does not claim the FIPS-specific failure behavior.
- Browser JavaScript timing is noisy and can leak execution patterns; timing and fault attacks are out of scope but relevant in real signing oracles.
- Ed25519 also derives its signing nonce deterministically. If an implementation bug or fault forces the same secret nonce under one key across distinct challenges, the signing scalar can still be recovered. Determinism is not immunity to actual nonce reuse.
- ECDSA signatures are malleable: both (r, s) and (r, n-s) can verify unless low-S normalization is enforced by protocol rules.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:170
    - :170 `toHaveClass` expected `/exposed/` _(regex)_
- `Exhibit 1: a signature verifies, a tampered message does not` — e2e/claims.spec.ts:197
    - :201 `toHaveText` expected `'Generate a keypair to begin.'` _(literal)_
    - :202 `toHaveText` expected `'not generated'` _(literal)_
    - :203 `toHaveText` expected `'none'` _(literal)_
    - :207 `toHaveText` expected `'Sign something first.'` _(literal)_
    - :208 `toHaveClass` expected `/bad/` _(regex)_
    - :212 `toHaveText` expected `'Generate a keypair first.'` _(literal)_
    - :213 `toHaveClass` expected `/bad/` _(regex)_
    - :215 `toHaveText` expected `'Generate a keypair first.'` _(literal)_
    - :218 `toHaveText` expected `'Keypair generated on secp256k1.'` _(literal)_
    - :220 `toHaveText` expected `/^[0-9a-f]{12}\.\.\.[0-9a-f]{12} \(33 bytes\)$/` _(regex)_
    - :223 `toHaveText` expected _no expected value_ _(none)_
    - :226 `toHaveText` expected `'Signature generated with random nonce.'` _(literal)_
    - :229 `toHaveText` expected `'✓ VALID signature'` _(literal)_
    - :230 `toHaveClass` expected `/ok/` _(regex)_
    - :234 `toHaveText` expected `'Message changed. Reverify the displayed signature or sign the new message.'` _(literal)_
    - :235 `toHaveClass` expected `/warn/` _(regex)_
    - :237 `toHaveText` expected `'✗ INVALID signature'` _(literal)_
    - :238 `toHaveClass` expected `/bad/` _(regex)_
    - :244 `toHaveText` expected `'✓ VALID signature'` _(literal)_
- `Exhibit 1: RFC 6979 signing is reproducible, and switching curve resets state` — e2e/claims.spec.ts:247
    - :256 `toHaveText` expected `'Signature generated with RFC 6979 deterministic nonce.'` _(literal)_
    - :259 `toHaveText` expected `'✓ VALID signature'` _(literal)_
    - :263 `toHaveText` expected `first!` _(expression)_
    - :268 `toHaveText` expected `first!` _(expression)_
    - :270 `toHaveText` expected `'✓ VALID signature'` _(literal)_
    - :274 `toHaveText` expected `'Curve switched to p256. Generate a fresh keypair.'` _(literal)_
    - :275 `toHaveText` expected `'not generated'` _(literal)_
    - :276 `toHaveText` expected `'none'` _(literal)_
    - :278 `toHaveText` expected `'Sign something first.'` _(literal)_
    - :282 `toHaveText` expected `/\(33 bytes\)$/` _(regex)_
    - :285 `toHaveText` expected `'✓ VALID signature'` _(literal)_
- `Exhibit 2: 18 plotted points + the point at infinity = the claimed order 19` — e2e/claims.spec.ts:292
    - :298 `toHaveCount` expected `18` _(literal)_
    - :299 `toContainText` expected `'The 18 dots are the affine points'` _(literal)_
    - :300 `toContainText` expected `'n = 19'` _(literal)_
    - :308 `expect` expected _no expected value_ _(none)_
    - :309 `toBe` expected `k` _(expression)_
    - :312 `toBe` expected `'${m![2]},${m![3]}'` _(expression)_
    - :314 `toHaveCount` expected `1` _(literal)_
    - :319 `toBe` expected `18` _(literal)_
    - :330 `expect` expected _no expected value_ _(none)_
    - :332 `toBe` expected `18` _(literal)_
    - :333 `toBe` expected `18` _(literal)_
    - :334 `toBe` expected `19` _(literal)_
    - :337 `toEqual` expected `{ x: 5, y: 16 }` _(expression)_
    - :338 `toBe` expected `P_TOY` _(expression)_
- `Exhibit 2: the real-curve panel reports the point it draws, for chords and tangents` — e2e/claims.spec.ts:341
    - :345 `toContainText` expected `'P + Q = (');` _(expression)_
    - :349 `toContainText` expected `'Doubling: 2P = (');` _(expression)_
    - :351 `toBe` expected `chord` _(expression)_
    - :352 `toHaveAttribute` expected `'aria-label', /Doubling P/` _(expression)_
    - :356 `toHaveText` expected `tangent` _(expression)_
    - :358 `toHaveAttribute` expected `'aria-label', /Adding P and Q/` _(expression)_
- `Exhibit 3: nonce reuse recovers the victim key on ${curve}` — e2e/claims.spec.ts:366
    - :368 `toHaveClass` expected `/censored/` _(regex)_
    - :369 `toHaveText` expected `'Waiting...'` _(literal)_
    - :373 `toBe` expected `n` _(expression)_
    - :377 `toBe` expected `run.dVictim` _(expression)_
    - :378 `expect` expected _no expected value_ _(none)_
    - :379 `toContainText` expected `"This equals Alice's real private key."` _(literal)_
    - :385 `toBe` expected `run.k` _(expression)_
    - :386 `toBe` expected `run.dVictim` _(expression)_
    - :389 `toBe` expected `run.r` _(expression)_
    - :393 `toHaveLength` expected `66` _(literal)_
    - :394 `toBe` expected `'${pub.slice(0, 18)}...${pub.slice(-18)}'` _(expression)_
    - :398 `toBe` expected `true` _(expression)_
    - :399 `toBe` expected `true` _(expression)_
    - :401 `toBe` expected `false` _(expression)_
    - :404 `toBe` expected `await hashToScalar('Transfer $10 to Bob', n)` _(expression)_
    - :405 `toBe` expected `await hashToScalar('Transfer $20 to Charlie', n)` _(expression)_
    - :406 `toBe` expected `run.e2` _(expression)_
    - :409 `toBe` expected `run.dRecovered.toString(16).padStart(64, '0')` _(expression)_
    - :412 `toContainText` expected `'share the same r = ${shortHex(run.r)}'` _(expression)_
    - :413 `toContainText` expected `'r=${shortHex(run.r)}'` _(expression)_
    - :414 `toContainText` expected `'s1=${shortHex(run.s1)}'` _(expression)_
    - :415 `toContainText` expected `'s2=${shortHex(run.s2)}'` _(expression)_
    - :416 `toContainText` expected `shortHex(run.k, 16)` _(expression)_
    - :417 `toContainText` expected `shortHex(run.dRecovered, 16)` _(expression)_
    - :420 `toContainText` expected `'TRUE — forgery accepted.'` _(literal)_
    - :421 `toContainText` expected `'Transfer $1,000,000 to Eve'` _(literal)_
- `Exhibit 3: two runs use fresh victims — the demo is not replaying one canned key` — e2e/claims.spec.ts:425
    - :431 `toBe` expected `first.dVictim` _(expression)_
    - :432 `toBe` expected `first.r` _(expression)_
    - :434 `toBe` expected `first.e1` _(expression)_
    - :435 `toBe` expected `second.dVictim` _(expression)_
- `Toy attack: every displayed integer is correct, and the recovered key is the real key` — e2e/claims.spec.ts:474
    - :488 `toHaveCount` expected `1` _(literal)_
    - :493 `toBe` expected `d` _(expression)_
    - :494 `toEqual` expected `tmul(d)` _(expression)_
    - :499 `toBe` expected `r` _(expression)_
    - :500 `toBe` expected `r` _(expression)_
    - :501 `toBe` expected `tmod(kInv * tmod(e1 + r * d, N_TOY), N_TOY)` _(expression)_
    - :502 `toBe` expected `tmod(kInv * tmod(e2 + r * d, N_TOY), N_TOY)` _(expression)_
    - :503 `toContainText` expected `'same r! nonce reused'` _(literal)_
    - :506 `toBe` expected `true` _(expression)_
    - :507 `toBe` expected `true` _(expression)_
    - :508 `toBe` expected `true` _(expression)_
    - :509 `toBe` expected `true` _(expression)_
    - :514 `toBe` expected `kRec` _(expression)_
    - :515 `toBe` expected `k` _(expression)_
    - :516 `toBe` expected `dRec` _(expression)_
    - :517 `toBe` expected `d` _(expression)_
    - :518 `expect` expected _no expected value_ _(none)_
    - :522 `toBe` expected `d` _(expression)_
    - :523 `toBe` expected `k` _(expression)_
    - :524 `toBe` expected `tmod(e1 + e2 + 3, N_TOY)` _(expression)_
    - :525 `toBe` expected `true` _(expression)_
    - :526 `toBe` expected `true` _(expression)_
    - :528 `toBe` expected `false` _(expression)_
- `Toy attack: every failure path is reachable and says why` — e2e/claims.spec.ts:532
    - :538 `toHaveText` expected _no expected value_ _(none)_
    - :541 `toHaveCount` expected `0` _(literal)_
    - :544 `toBe` expected `0` _(literal)_
    - :546 `toHaveText` expected _no expected value_ _(none)_
    - :552 `toBe` expected `0` _(literal)_
    - :554 `toHaveText` expected _no expected value_ _(none)_
    - :557 `toHaveCount` expected `0` _(literal)_
    - :561 `toContainText` expected `'The secret is fully exposed.'` _(literal)_
    - :562 `toHaveCount` expected `0` _(literal)_
- `Exhibit 4: deterministic nonces reproduce one message and differ for the sampled second message` — e2e/claims.spec.ts:569
    - :577 `toHaveCount` expected `1` _(literal)_
    - :579 `toHaveCount` expected `0` _(literal)_
    - :580 `toHaveCount` expected `0` _(literal)_
    - :581 `toHaveText` expected `'No test run yet.'` _(literal)_
    - :591 `toHaveCount` expected `1` _(literal)_
    - :593 `toHaveCount` expected `2` _(literal)_
    - :595 `toBe` expected `det[1]` _(expression)_
    - :596 `toMatch` expected `/^k=[0-9a-f]{12}\.\.\.[0-9a-f]{12}, r=/` _(regex)_
    - :602 `toHaveCount` expected `3` _(literal)_
    - :604 `toBe` expected `rOf(detAfter[1])` _(expression)_
    - :608 `toHaveCount` expected `1` _(literal)_
    - :610 `toHaveCount` expected `2` _(literal)_
    - :612 `toBe` expected `rOf(rnd[1])` _(expression)_
    - :617 `toBe` expected `totalClicks` _(expression)_
    - :618 `toBe` expected `3` _(literal)_
    - :619 `toBe` expected `2` _(literal)_
    - :623 `toHaveCount` expected `0` _(literal)_
    - :624 `toHaveCount` expected `0` _(literal)_
- `Exhibit 4: the nonce-reuse attack fails against RFC 6979 and says why` — e2e/claims.spec.ts:627
    - :630 `toHaveText` expected `'No test run yet.'` _(literal)_
    - :633 `toContainText` expected `'Recovery refused in this run'` _(literal)_
    - :634 `toContainText` expected `'the two deterministic signatures have r1 ≠ r2'` _(literal)_
    - :635 `toContainText` expected `'there is no shared nonce for this attack to exploit'` _(literal)_
    - :636 `toHaveClass` expected `/ok/` _(regex)_
    - :638 `toContainText` expected `'Unexpected result'` _(literal)_
    - :641 `toContainText` expected `'n=${shortHex(orderOf('secp256k1'), 14)}'` _(expression)_
    - :646 `toContainText` expected `'Recovery refused in this run'` _(literal)_
    - :647 `toContainText` expected `'n=${shortHex(orderOf('p256'), 14)}'` _(expression)_
    - :648 `toHaveClass` expected `/ok/` _(regex)_
- `Evidence notes distinguish affine nonce relations and RFC 6979 assumptions` — e2e/claims.spec.ts:651
    - :655 `toContainText` expected `'k₂ = a·k₁ + b (mod n)'` _(literal)_
    - :656 `toContainText` expected `'recovery denominator is invertible'` _(literal)_
    - :657 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2025/705'` _(expression)_
    - :660 `toContainText` expected `'verified erratum EID 3812'` _(literal)_
    - :661 `toContainText` expected `'FIPS 186-5 §6.4.1'` _(literal)_
    - :662 `toContainText` expected `'instead specifies failure'` _(literal)_
    - :663 `toContainText` expected `'additional transcript-security assumption'` _(literal)_
    - :664 `toContainText` expected `'no attack on actual HMAC_DRBG'` _(literal)_
    - :669 `toHaveAttribute` expected `'href', 'https://doi.org/10.48550/arXiv.2611.18449'` _(expression)_
- `Exhibit 5: the deployment cards scope ECDSA instead of claiming every chain and every spend` — e2e/claims.spec.ts:676
    - :688 `toContainText` expected `'many others are RSA end to end'` _(literal)_
    - :689 `toContainText` expected `'Every HTTPS certificate chain'` _(literal)_
    - :693 `toContainText` expected `'Schnorr (BIP-340)'` _(literal)_
    - :694 `toContainText` expected `'Every spend authorization'` _(literal)_
    - :696 `toContainText` expected `'externally owned account authorizes a transaction'` _(literal)_
    - :697 `toContainText` expected `'not separately signed operations'` _(literal)_
    - :698 `toContainText` expected `'Each transaction and contract operation'` _(literal)_
    - :700 `toContainText` expected `'user presence or local verification'` _(literal)_
    - :701 `toContainText` expected `'biometric is not the signature'` _(literal)_
    - :702 `toContainText` expected `'Biometric unlock signs'` _(literal)_
    - :705 `toContainText` expected `'Implementation- and platform-dependent'` _(literal)_
    - :706 `toContainText` expected `'Faster'` _(literal)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (30452 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 17423 bytes):

```markdown
## What It Is

Browser-based ECDSA (Elliptic Curve Digital Signature Algorithm) demo with full protocol implementation on secp256k1 (Bitcoin, Ethereum) and P-256 (NIST, TLS). Uses @noble/curves for the field arithmetic — pinned `^2.4.0`, while the library's latest independent audit is "at version 2.3.0, in Aug 2026, by [Trail of Bits]", so the shipped version is one release past it; all ECDSA protocol logic is implemented from scratch in this repository. Demonstrates the critical nonce reuse vulnerability that compromised the Sony PS3, Android Bitcoin wallets, and numerous other systems by performing real private key recovery from two signatures sharing a nonce. Shows RFC 6979 deterministic nonces as mitigation, verified against RFC 6979 Appendix A.2.5 and a digest-level secp256k1 `h >= n` vector. The final **Challenge** lets students write that recovery in Python and measure it against reused, related, and RFC 6979 nonces.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ecdsa-forge/blob/HEAD/README.md

---

## Schnorr Forge

- **slug**: `crypto-lab-schnorr-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-schnorr-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-schnorr-forge/
- **commit_sha**: `92bd78f8f2e8a83c4905dba7e88b6dc037e19e5f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #e0993b
- **MISSING FIELDS**: verification

**Name (H1)**: Schnorr Forge  — _read from index.html_

**Subtitle**: Schnorr Signatures · BIP-340  — _read from index.html_

**Description**: Generate a key, sign a message, and verify it with real BIP-340 arithmetic — then step through the equation s = k + e·x  — _read from index.html_

**Why it matters**: Schnorr is the signature ECDSA wishes it were: one clean, linear equation. That linearity is exactly what lets many signers combine into one signature — and the exact reason a single reused nonce hands the private key to anyone with two signatures.  — _read from index.html_

**Card copy**: Real BIP-340 Schnorr signatures on secp256k1: sign, verify, step through the signing equation, recover a key from a reused nonce, and see the linearity that makes multisig and threshold signing possible.

**Chips**: BIP-340 · secp256k1 · Nonce Reuse · Aggregation

**Implements**: Schnorr `src/ui/attackPanel.ts:2`, secp256k1 `src/schnorr/field.ts:12`, SHA-256 `src/schnorr/bip340.ts:46`

**Attacks shown**: Key recovery `src/ui/attackPanel.ts:100`, Nonce reuse `src/ui/attackPanel.ts:100`, Signature malleability `README.md:54`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/schnorr/field.ts:4`, FROST `src/schnorr/aggregate.ts:19`, Shamir secret sharing `src/schnorr/aggregate.ts:20`

**References**: EC point arithmetic, ECDSA, FROST, Schnorr identification, Shamir secret sharing

**Standards body**: NIST, SECG

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-030-45721-1_23` — first seen README.md:160 (2×)
- `10.1007/BF00196725` — first seen README.md:158 (2×)
- `10.1109/SP.2019.00050` — first seen README.md:161 (2×)
- `10.1145/3372297.3417236` — first seen README.md:162 (2×)
- `10.48550/arXiv.2612.18307` — first seen README.md:159 (2×)
- `doi.org/10.1007/978-3-030-45721-1_23` — first seen README.md:160 (2×)
- `doi.org/10.1007/BF00196725` — first seen README.md:158 (3×)
- `doi.org/10.1109/SP.2019.00050` — first seen README.md:161 (2×)
- `doi.org/10.1145/3372297.3417236` — first seen README.md:162 (2×)
- `doi.org/10.48550/arXiv.2612.18307` — first seen README.md:159 (2×)
- `EUROCRYPT 2020` — first seen README.md:160 (2×)
- `RFC 9591` — first seen src/schnorr/aggregate.ts:20 (2×)

**README — What Can Go Wrong**:

```text
- **Nonce reuse** — two signatures under one key with the same `k` leak the private key by subtraction (Exhibit 4). The same root cause sank the Sony PlayStation 3 signing key (2010) and has drained Bitcoin wallets — those were ECDSA, where the recovery algebra differs in detail, but the fatal ingredient is identical: one `k` used twice.
- **Predictable / low-entropy nonces** — a nonce an attacker can guess or bias is as fatal as reuse; BIP-340 derives it deterministically from the message and key for this reason.
- **Malleability / malformed inputs** — BIP-340 fixes strict encodings; the verifier rejects non-canonical `R`/`s`, off-curve points, and out-of-range scalars (Exhibit 5).
- **Naive key aggregation** — simply adding public keys and nonces (Exhibit 6's teaser) is insecure against rogue-key and Wagner attacks; MuSig2 and FROST exist to fix that.
```

**Claims tested** (e2e/claims.spec.ts, 8 test(s)):

- `displayed claims` — e2e/claims.spec.ts:20
- `the arrival verdict says the signature is VALID` — e2e/claims.spec.ts:21
    - :25 `toContainText` expected `'VALID'` _(literal)_
- `the message box arrives holding this lab\` — e2e/claims.spec.ts:28
    - :30 `toHaveValue` expected _no expected value_ _(none)_
- `the pressed input-mode segment is labelled UTF-8 text` — e2e/claims.spec.ts:35
    - :40 `expect` expected _no expected value_ _(none)_
- `signing canonicalizes the visible key and input edits retire its evidence` — e2e/claims.spec.ts:45
    - :48 `toContainText` expected `'VALID'` _(literal)_
    - :51 `toContainText` expected `'Inputs changed'` _(literal)_
    - :52 `toHaveCount` expected `0` _(literal)_
    - :57 `toBeVisible` expected _no expected value_ _(none)_
    - :59 `toHaveCount` expected `0` _(literal)_
    - :60 `toHaveValue` expected _no expected value_ _(none)_
    - :63 `toContainText` expected `'VALID'` _(literal)_
- `the Verify Workbench retires a verdict as soon as an artifact changes` — e2e/claims.spec.ts:66
    - :70 `toContainText` expected `'VALID'` _(literal)_
    - :73 `toContainText` expected `'inputs changed'` _(literal)_
    - :74 `toHaveCount` expected `0` _(literal)_
- `nonce-reuse and aggregation evidence retires with its message` — e2e/claims.spec.ts:77
    - :82 `toContainText` expected `'EQUALS'` _(literal)_
    - :84 `toContainText` expected `'Messages changed'` _(literal)_
    - :85 `toHaveCount` expected `0` _(literal)_
    - :89 `toContainText` expected `'accepts'` _(literal)_
    - :91 `toContainText` expected `'message changed'` _(literal)_
    - :92 `toHaveCount` expected `0` _(literal)_
- `the linearity quick check keeps MuSig2 and FROST apart` — e2e/claims.spec.ts:95
    - :109 `toContainText` expected `'MuSig2 (BIP-327)'` _(literal)_
    - :110 `toContainText` expected `'key-aggregation coefficient'` _(literal)_
    - :111 `toContainText` expected `'FROST (RFC 9591)'` _(literal)_
    - :112 `toContainText` expected `'Shamir-shared'` _(literal)_
    - :113 `toContainText` expected `'binding factor'` _(literal)_
    - :114 `toContainText` expected `/MuSig2 and FROST add key-aggregation coefficients/` _(regex)_
    - :115 `toContainText` expected `/two-round nonce commitment/` _(regex)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (12670 bytes)
- `scripts/challenge-mutations.mjs` (8607 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20532 bytes):

```markdown
**Schnorr Signatures · BIP-340 · secp256k1**

An interactive, browser-only lab for BIP-340 Schnorr signatures. Generate a key, sign a message, and verify it with real elliptic-curve arithmetic — then step through the signing equation, reuse a nonce to watch the private key fall out by algebra, and see how two signatures add into one.

> **Not production cryptography — a teaching demo.** Keys are generated per-session in memory and never stored or transmitted. There is no backend. For real signing, use the [`@noble/curves`](https://github.com/paulmillr/noble-curves) `schnorr` implementation — which this demo cross-checks against byte-for-byte. Check its version against its audit record before you rely on it: its latest independent audit is "at version 2.3.0, in Aug 2026, by [Trail of Bits]", and this lab pins `^2.4.0`.
```

Full README: https://github.com/systemslibrarian/crypto-lab-schnorr-forge/blob/HEAD/README.md

---

## LMS/XMSS

- **slug**: `crypto-lab-lms-xmss`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lms-xmss
- **live**: https://systemslibrarian.github.io/crypto-lab-lms-xmss/
- **commit_sha**: `7b79ba5b2a77326c70e8f3ea66c8a81f845a2213` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: var(--cyan)
- **MISSING FIELDS**: verification

**Name (H1)**: LMS + HSS Vault  — _read from src/main.ts_

**Subtitle**: Stateful Hash-Based Signatures · RFC 8554  — _read from src/main.ts_

**Description**: Generate an LMS Merkle key, sign a classroom message, then examine why a signer must use each LM-OTS index only once.  — _read from src/main.ts_

**Why it matters**: Each LM-OTS key is allocated to a single signing operation. Reusing its index violates that requirement and may allow forgery. Firmware signers must keep allocation state across restarts.  — _read from src/main.ts_

**Card copy**: Hash-based signatures that must keep track of state: one-time keys, Merkle trees and layered trees, showing where LMS, HSS and XMSS fit in practice.

**Chips**: LMS · LM-OTS · HSS · NIST SP 800-208

**Implements**: LMS `src/forge.ts:51`, SHA-256 `src/lmots.ts:22`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Merkle tree `src/forge.ts:68`, Winternitz `src/forge.ts:10`

**References**: Dilithium, ECDSA, Falcon, ML-DSA, Merkle tree, NTRU, P-384, SHAKE, SLH-DSA, SPHINCS+, Winternitz, XMSS

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/0-387-34805-0_21` — first seen README.md:183 (2×)
- `10.1007/978-3-031-40003-2_24` — first seen README.md:186 (2×)
- `10.1007/978-3-319-49100-4_11` — first seen README.md:185 (2×)
- `10.1007/978-3-319-72565-9_15` — first seen README.md:184 (2×)
- `10.17487/RFC8391` — first seen README.md:187 (2×)
- `10.17487/RFC8554` — first seen README.md:182 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:188 (2×)
- `10.6028/NIST.SP.800-208` — first seen README.md:189 (2×)
- `CRYPTO ’89` — first seen README.md:183 (2×)
- `Crypto 2023` — first seen README.md:186 (2×)
- `doi.org/10.1007/0-387-34805-0_21` — first seen README.md:183 (2×)
- `doi.org/10.1007/978-3-031-40003-2_24` — first seen README.md:186 (2×)
- `doi.org/10.1007/978-3-319-49100-4_11` — first seen README.md:185 (2×)
- `doi.org/10.1007/978-3-319-72565-9_15` — first seen README.md:184 (2×)
- `doi.org/10.17487/RFC8391` — first seen README.md:187 (2×)
- `doi.org/10.17487/RFC8554` — first seen README.md:182 (5×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:188 (2×)
- `doi.org/10.6028/NIST.SP.800-208` — first seen README.md:189 (2×)
- `ePrint 2026/2624` — first seen README.md:171 (1×)
- `ePrint 2026/2635` — first seen README.md:172 (1×)
- `eprint.iacr.org/2026/2624` — first seen README.md:171 (2×)
- `eprint.iacr.org/2026/2635` — first seen README.md:172 (2×)
- `FIPS 180-4` — first seen README.md:188 (2×)
- `NIST SP 800-208` — first seen README.md:5 (16×)
- `RFC 8391` — first seen README.md:187 (2×)
- `RFC 8554` — first seen README.md:5 (52×)
- `rfc8554` — first seen README.md:22 (11×)
- `SP 800-208` — first seen README.md:74 (3×)

**README — What Can Go Wrong**:

```text
- Reserve a fresh LMS/LM-OTS index for every signing operation, including when the message is unchanged. Reusing an index violates the single-use requirement and can enable forgery.
- Key exhaustion is real: `H=10` gives exactly 1,024 one-time slots. Failed signing attempts can consume slots, reducing the number of successful signatures.
- HSS delays exhaustion, it does not remove it: eventually root-tree slots run out too.
- The classroom's unsafe private-state export is intentionally outside NIST SP 800-208. Section 8.1 prohibits conforming signing modules from exporting private keying material, including encrypted exports.
- LMS reserves the selected leaf in memory before signing and records used indexes in localStorage after the signing attempt. HSS holds its selection and allocation state in browser memory. Its remaining capacity counts the active child’s unused message leaves plus the message capacity of children the root can still certify. A failed message-signing attempt can consume one reserved leaf. A failed child certification that consumes a root leaf can cost the capacity of a whole child, which is 1,024 message slots in this exhibit. Neither implements durable signing state. The unsafe manual override deliberately violates the single-use rule. [NIST SP 800-208 §8.1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf#page=37) requires conforming signing modules to store the incremented index in nonvolatile storage before exporting a signature or accepting another signing request. Keep a reserved leaf unavailable if the signing request subsequently fails.
- **Physical faults are a separate implementation risk.** For exposed hardware,
  verify freshly generated signatures before release and retain durable, atomic
  leaf reservation. Secure-boot verifiers need protection inside the chain
  calculations and result handling as well as at the final decision. See
  [Wagner et al., §§5–6](https://opencryptology.org/2023/1572). The browser has
  no evidence of resistance to physical faults.
- **LM-OTS randomizer C.** RFC 8554 §§4.5 and 7.1 require unpredictable
  generation. The browser uses Web Crypto during ordinary signing. The
  signature carries C so the verifier can recompute the message hash. In
  production the approved random source belongs inside the protected signer.
- Key generation cost is non-trivial in pure TypeScript/Web Crypto for large trees.
```

**Claims tested** (e2e/claims.spec.ts, 2 test(s)):

- `invalid q overrides preserve state and rollback burns a visible live leaf` — e2e/claims.spec.ts:3
    - :7 `toHaveText` expected `'Ready', { timeout: 60_000 }` _(expression)_
    - :10 `toContainText` expected `'0'` _(literal)_
    - :13 `toContainText` expected `'State was not changed'` _(literal)_
    - :14 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :15 `toContainText` expected `'0'` _(literal)_
    - :18 `toContainText` expected _no expected value_ _(none)_
    - :24 `toHaveAttribute` expected `'aria-label', '0: leaf 0, used'` _(expression)_
    - :25 `toContainText` expected `'1'` _(literal)_
    - :26 `toContainText` expected _no expected value_ _(none)_
    - :30 `toContainText` expected `'not a sampled message'` _(literal)_
- `the CNSA 2.0 line names ML-DSA, as the FAQ table does` — e2e/claims.spec.ts:33
    - :53 `expect` expected _no expected value_ _(none)_
    - :54 `expect` expected _no expected value_ _(none)_
    - :55 `expect` expected _no expected value_ _(none)_
    - :56 `expect` expected _no expected value_ _(none)_
    - :57 `expect` expected _no expected value_ _(none)_
    - :59 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (17120 bytes)
- `scripts/challenge-mutations.mjs` (11226 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23128 bytes):

```markdown
## What It Is

Browser-based educational demo of Leighton-Micali Signatures (LMS) and the Hierarchical Signature System (HSS), using the RFC 8554 algorithms and SHA-256. XMSS is included for comparison only. The browser signer keeps its counter in memory and does not claim NIST SP 800-208 signing-module conformance.

This project demonstrates stateful hash-based signatures in the browser:

- LM-OTS (Winternitz one-time signatures), parameter set `LMOTS_SHA256_N32_W8`
- LMS Merkle signatures, parameter set `LMS_SHA256_M32_H10` (1,024 one-time signing slots per tree)
- Two-level HSS hierarchy (root `H=5`, leaf `H=10`) with up to 32,768 successful message signatures

All hashing uses Web Crypto `subtle.digest('SHA-256', ...)`.

The seven exhibits explain why stateful LMS signing requires a fresh index for each signature. Exhibit 5 reports the outcome of a configured classroom trial with multiple signatures from one index. The outcome is specific to its sample count and search budget. A trial with no accepted result gives no assurance that reuse is safe.

The Challenge after the exhibits lets students write that attack themselves in Python, in the page: they collect signatures from copies of a signer restored from one old state, forge a signature on a fixed target message, and measure how often it works. A second exercise runs the same program against a signer that keeps its counter.

The exhibits build the picture bottom-up so the forgery lands as understanding, not spectacle:

1. **Merkle Tree of OTS Keys** — generate `LMS_SHA256_M32_H10` (1024 leaves) and inspect each leaf's state. Use the arrow keys to move between leaf indexes, Home or End to jump to an endpoint, and Enter to inspect the focused leaf.
2. **Signing Consumes State** — sign a message and watch the in-memory signer reserve a leaf before signing. The meter tracks the next index, which can advance even when signing fails. The browser records used indexes for the lesson. A production signer needs durable, atomic allocation state. The result gives the full length and a 110-byte hex preview. Open **Inspect the LMS signature fields** to see the actual index and typecodes with byte offsets. The supported LMS signature is 1,452 bytes: 4 for the index, 1,124 for the LM-OTS signature, 4 for the LMS typecode and 320 for the authentication path ([RFC 8554 §5.4.1](https://www.rfc-editor.org/rfc/rfc8554.html#section-5.4.1)).
3. **Inside One OTS — the Winternitz Chain** — compare randomized digest and checksum depths for two UTF-8 messages, including line breaks represented as LF, without producing signatures or consuming a signing index. Each run samples a fresh C for each input, so identical text can give different depths. Open the exact comparison inputs to recompute the SHA-256 digests and the two-byte checksums. A shallower depth cannot be reached by hashing forward from a deeper one.
4. **Authentication Path Walk** — a stored-hash slice of the Merkle tree and ten ordered sibling steps that show how verification climbs from the signed leaf to the root `T[1]`.
5. **Index Reuse → Live Forgery** — observe a classroom trial with a chosen number of signatures from one reused index and interpret the verifier verdict within its search budget.
6. **HSS Hierarchy** — up to 32 certified child trees, each with 1,024 message-signing slots. The root certifies each child once. Later signatures under that child carry the saved certificate and each use a fresh child leaf. [NIST SP 800-208 §8.1, note 9](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-208.pdf#page=37) distinguishes storing a certificate from signing the child again. Predict the 2,804-byte signature from four encoded fields in [RFC 8554 §6.2](https://www.rfc-editor.org/rfc/rfc8554.html#section-6.2). The four-byte signed-key count, 1,292-byte root signature, 56-byte child public key and 1,452-byte message signature appear in that order. The result gives the full length and a 110-byte hex preview.
7. **When S

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-lms-xmss/blob/HEAD/README.md

---

## Jevil

- **slug**: `crypto-lab-jevil`
- **repo**: https://github.com/systemslibrarian/crypto-lab-jevil
- **live**: https://systemslibrarian.github.io/crypto-lab-jevil/
- **commit_sha**: `6a5ebe1f1a3efc01c756414cb050ad2903c53212` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #e8413a
- **MISSING FIELDS**: verification

**Name (H1)**: Jevil  — _read from src/main.ts_

**Subtitle**: Few-time signatures · polynomial evaluation · Goldilocks field  — _read from src/main.ts_

**Description**: This geometry demo shows how distinct evaluations determine a polynomial of degree at most D. The paper's complete signature scheme adds degree binding and proofs that this lesson omits.  — _read from src/main.ts_

**Why it matters**: The original paper (a preprint) claims about 124-bit classical security through n*  — _read from src/main.ts_

**Card copy**: Explore the polynomial geometry behind Jevil, a proposed few-time signature. The paper works over a degree-four extension of the Goldilocks field; the demo also offers a base-field mode.

**Chips**: Jevil · Hash-Based · Goldilocks Field · Lagrange Interpolation

**Implements**: SHAKE `src/hash.ts:34`

**Attacks shown**: Brute force `KNOWN-GAPS.md:18`

**Comment-only (named in code comments, not executed)**: SLH-DSA `src/compare.ts:4`

**References**: Dilithium, Kyber, LMS, ML-DSA, ML-KEM, Merkle tree, Poseidon, RSA, RSA-OAEP, RSA-PSS, SHA-3, SLH-DSA, SPHINCS+, STARK, Shamir secret sharing, Winternitz, XMSS

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-45450-0_11` — first seen README.md:252 (1×)
- `10.1007/978-3-540-24654-1_7` — first seen README.md:254 (1×)
- `10.1007/s10623-022-01008-4` — first seen README.md:255 (1×)
- `10.1145/3319535.3363229` — first seen README.md:256 (1×)
- `10.1145/359168.359176` — first seen README.md:253 (1×)
- `10.6028/NIST.FIPS.205` — first seen README.md:257 (1×)
- `doi.org/10.1007/3-540-45450-0_11` — first seen README.md:252 (1×)
- `doi.org/10.1007/978-3-540-24654-1_7` — first seen README.md:254 (1×)
- `doi.org/10.1007/s10623-022-01008-4` — first seen README.md:255 (1×)
- `doi.org/10.1016/j.iot.2025.101694` — first seen README.md:193 (2×)
- `doi.org/10.1145/3319535.3363229` — first seen README.md:256 (1×)
- `doi.org/10.1145/359168.359176` — first seen README.md:253 (1×)
- `doi.org/10.6028/NIST.FIPS.205` — first seen README.md:22 (3×)
- `ePrint 2026/1103` — first seen src/jevil.ts:3 (1×)
- `eprint.iacr.org/2026/1103` — first seen src/student-challenge.ts:59 (1×)
- `FIPS 205` — first seen README.md:22 (4×)
- `RFC 8391` — first seen src/main.ts:352 (1×)
- `RFC 8554` — first seen src/main.ts:353 (1×)
- `rfc8391` — first seen src/main.ts:352 (1×)
- `rfc8554` — first seen src/main.ts:353 (1×)

**Stated limitations (page)**:

- _(scope-note, src/main.ts)_ &#9432; Scope. &ldquo;Underdetermined&rdquo; is a statement about the evaluation equations. The demo also publishes a coefficient fingerprint and derives coefficients deterministically from a seed. The count is for the equations alone. An adversary with unbounded computing power who also uses the published coefficient fingerprint can enumerate the seed space and test each candidate against it, so the count is not a claim about what the whole public key reveals. The fingerprint is a consistency check on a reconstructed coefficient vector. The paper uses a separate polynomial commitment and proof layer to enforce the degree bound.

**README — What Can Go Wrong**:

```text
- **The threshold counts distinct evaluations.** Going beyond `n*` leaves the paper’s signing allowance. In this model the polynomial becomes unique at `D+1` distinct points, so repeated coordinates can leave the threshold unmet after the budget has been passed. Full Jevil’s extractor also recovers commitment state under the paper’s assumptions.
- **The geometry is a threshold.** Below it, multiple polynomials fit the evaluation equations. The number of candidates alone gives no security guarantee for the full scheme.
- **Misconfigured `K` and `D` blow the cap early.** The larger `K` is relative to `D`, the fewer signatures it takes to accumulate `D+1` distinct points, so a bad parameter choice exhausts the budget faster than expected.
- **Without the commitment binding, the cliff can be moved.** A malicious signer using an uncommitted higher-degree key escapes recovery at the advertised `D+1` points. The key is not safe: it has one more coefficient, so `D+2` distinct points expose it, and the page checks for that. This repo shows that geometry but does not implement the full zk-WHIR commitment that prevents it (see `KNOWN-GAPS.md`).
- **"Few" must actually be enforced.** Reusing one key across contexts, or losing track of the count, can quietly cross the threshold and leak the key.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:31
    - :31 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:64
    - :64 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:77
    - :77 `toHaveClass` expected `/hidden/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:81
    - :81 `toHaveClass` expected `/hidden/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:115
    - :115 `toMatch` expected `/^jevil-transcript-jv-[0-9a-f]+\.json$/` _(regex)_
- `the cliff caption separates the advertised degree bound from the active key` — e2e/claims.spec.ts:124
    - :128 `toContainText` expected `'The honest demo key follows this degree bound.'` _(literal)_
    - :129 `toHaveText` expected `'1 / 4'` _(literal)_
    - :131 `toContainText` expected `'The honest demo key follows this degree bound.'` _(literal)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :135 `toContainText` expected `'5 coefficient slots'` _(literal)_
    - :136 `toContainText` expected `'The advertised degree bound does not describe this key'` _(literal)_
    - :137 `toHaveText` expected `'1 / 4'` _(literal)_
    - :140 `toEqual` expected `[]` _(expression)_
- `three points leave one free coefficient in the selected field` — e2e/claims.spec.ts:143
    - :146 `toContainText` expected `'must still stop at the cap'` _(literal)_
    - :147 `toHaveText` expected `'2 — visualization only'` _(literal)_
    - :148 `toHaveText` expected `'3 — visualization only'` _(literal)_
    - :149 `toContainText` expected `'without an accepted Jevil signature'` _(literal)_
    - :155 `toHaveCount` expected `repeat + 1` _(expression)_
    - :156 `toHaveText` expected `'3 / 4'` _(literal)_
    - :157 `toContainText` expected _no expected value_ _(none)_
    - :160 `toContainText` expected `'${q}^${exponent}'` _(expression)_
- `the number of polynomials still fitting is |F|^(D+1-m), recomputed` — e2e/claims.spec.ts:172
    - :181 `expect` expected _no expected value_ _(none)_
    - :182 `toBe` expected `p.D` _(expression)_
    - :187 `toBe` expected `1` _(literal)_
    - :189 `toBe` expected `expectedCount(1)` _(expression)_
    - :193 `toHaveText` expected `'1 / ${fresh.needed}'` _(expression)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :198 `toBe` expected `expectedCount(mid.distinct)` _(expression)_
    - :199 `expect` expected _no expected value_ _(none)_
    - :203 `toMatch` expected `/Exactly \d+\^/` _(regex)_
    - :204 `toMatch` expected `/Secret recovered/i` _(regex)_
- `the cliff fires at n*+1 and recovers exactly the published number of coefficients` — e2e/claims.spec.ts:207
    - :213 `toBe` expected `(p.nStar + 1) * p.K` _(expression)_
    - :214 `toBe` expected `p.M - 1` _(expression)_
    - :215 `toBe` expected `2 * p.M` _(expression)_
    - :216 `toBe` expected `p.nStar + 1` _(expression)_
    - :219 `toBe` expected `p.D + 1` _(expression)_
    - :220 `toBe` expected `1` _(literal)_
    - :221 `toMatch` expected `/Algebraically underdetermined/i` _(regex)_
    - :222 `toHaveClass` expected `/hidden/` _(regex)_
    - :225 `toBe` expected `p.nCliff` _(expression)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :229 `toBe` expected `1 + p.K * signatures` _(expression)_
    - :233 `expect` expected _no expected value_ _(none)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :235 `toBe` expected `p.M` _(expression)_
    - :236 `toBe` expected `0` _(literal)_
    - :239 `toBe` expected _no expected value_ _(none)_
    - :242 `toBe` expected `String(hit.needed)` _(expression)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :259 `toBe` expected `(await meter(page)).distinct` _(expression)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :268 `toBe` expected `'ADVERTISED RECOVERY FAILED — but the real key is public now.'` _(literal)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :274 `toBe` expected `'SIGNER ESCAPED THE ADVERTISED CLIFF — for now.'` _(literal)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
- `a malicious signer moves the cliff, and the page says why with its own numbers` — e2e/claims.spec.ts:282
    - :292 `toEqual` expected `{ needed: p.D + 2, shown: 1 + p.K * p.nCliff }` _(expression)_
    - :293 `expect` expected _no expected value_ _(none)_
    - :294 `toHaveText` expected `'Signer escaped the advertised cliff'` _(literal)_
    - :295 `toBe` expected `0` _(literal)_
    - :298 `expect` expected _no expected value_ _(none)_
    - :299 `expect` expected _no expected value_ _(none)_
    - :300 `expect` expected _no expected value_ _(none)_
    - :303 `expect` expected _no expected value_ _(none)_
    - :304 `expect` expected _no expected value_ _(none)_
    - :305 `expect` expected _no expected value_ _(none)_
    - :309 `expect` expected _no expected value_ _(none)_
    - :310 `toMatch` expected `/Not verified/i` _(regex)_
- `with exactly D+1 points the malicious key is still hidden, and one more point exposes it` — e2e/claims.spec.ts:313
    - :324 `toBe` expected `true` _(expression)_
    - :325 `toEqual` expected `{ needed: 5, shown: 4 }` _(expression)_
    - :330 `expect` expected _no expected value_ _(none)_
- `export below the cliff reports an incomplete check, quoting the shortfall` — e2e/claims.spec.ts:333
    - :339 `expect` expected _no expected value_ _(none)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :344 `expect` expected _no expected value_ _(none)_
- `the export verdict retires when the ledger advances past it` — e2e/claims.spec.ts:349
    - :355 `expect` expected _no expected value_ _(none)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
    - :367 `expect` expected _no expected value_ _(none)_
    - :372 `expect` expected _no expected value_ _(none)_
    - :373 `expect` expected _no expected value_ _(none)_
    - :380 `expect` expected _no expected value_ _(none)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :385 `toBe` expected `''` _(literal)_
- `changing a selector without pressing Generate is flagged, not silently ignored` — e2e/claims.spec.ts:390
    - :395 `expect` expected _no expected value_ _(none)_
    - :404 `toHaveClass` expected `/hidden/` _(regex)_
    - :407 `expect` expected _no expected value_ _(none)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :410 `expect` expected _no expected value_ _(none)_
    - :411 `expect` expected _no expected value_ _(none)_
    - :412 `expect` expected _no expected value_ _(none)_
    - :415 `toEqual` expected `applied` _(expression)_
    - :428 `toHaveClass` expected `/hidden/` _(regex)_
    - :434 `toBe` expected `7` _(literal)_
    - :435 `toBe` expected `4` _(literal)_
    - :436 `toBe` expected `8 * 4` _(expression)_
    - :437 `toHaveClass` expected `/hidden/` _(regex)_
    - :438 `toMatch` expected `/Algebraically underdetermined/i` _(regex)_
- `the grind stops at the cliff but nothing is left permanently dead` — e2e/claims.spec.ts:443
    - :449 `expect` expected _no expected value_ _(none)_
    - :451 `expect` expected _no expected value_ _(none)_
    - :452 `toContainText` expected `'over budget'` _(literal)_
    - :453 `toContainText` expected `'over budget'` _(literal)_
    - :456 `toBeDisabled` expected _no expected value_ _(none)_
    - :457 `toBe` expected `'true'` _(literal)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :465 `toContainText` expected `/^signature #3 .* · over budget$/` _(regex)_
    - :466 `toMatch` expected `/\+\d+ distinct/` _(regex)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :468 `expect` expected _no expected value_ _(none)_
    - :470 `toBe` expected `atCliff.needed` _(expression)_
    - :474 `toBeEnabled` expected _no expected value_ _(none)_
    - :475 `toBe` expected `1` _(literal)_
    - :476 `toBeEnabled` expected _no expected value_ _(none)_
    - :477 `toBeEnabled` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (13871 bytes)
- `scripts/challenge-mutations.mjs` (9315 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20483 bytes):

```markdown
## What It Is

This repository is a polynomial geometry demo for **Jevil**. The paper proposes
a *few-time signature* (FTS) scheme with a signing budget of `n*` per key.
[Definition 2](https://opencryptology.org/2026/1103.pdf#page=7) caps signing
queries at that budget and defines a forgery on a previously unqueried message. Its cliff target is the
coefficient vector of a random polynomial `f` of degree at most `D` over a
degree-four extension of the Goldilocks field. The browser also offers a
64-bit base-field mode. Each signature reveals `K` hash-derived evaluations of `f`
(the HORS "hash to obtain a random subset" idea), and the public key ships one
free out-of-domain evaluation. The paper makes a hard signing budget carry an
observable consequence. Once `D+1` distinct evaluations are known, they
uniquely determine the polynomial. The comparison chart shows gradual
reuse exposure under repeated use of one HORS key. The curve bounds the chance
that one fresh hash output selects only positions already revealed, using
independent uniform positions. HORS also relies on one-wayness for unrevealed
values ([Reyzin and Reyzin §3](https://www.cs.bu.edu/~reyzin/papers/one-time-sigs.pdf#page=5)).
SLH-DSA uses part of the
message digest to select a FORS key, so the chart does not estimate SLH-DSA
security across signatures ([FIPS 205 §9](https://doi.org/10.6028/NIST.FIPS.205)). The paper gives an `O(D²)` interpolation
bound. The demo uses a cubic-time implementation that expands each basis
polynomial separately.
In the full paper, `f` alone is not yet a signing key: Corollary 1 also invokes
the zk-WHIR knowledge extractor to recover the commitment randomness needed to
rebuild signing state. This repo omits that proof system and demonstrates the
polynomial cliff only.
The proposal targets **post-quantum** security and is **transparent** (no
trusted setup). [Section 6.4 of the Jevil preprint](https://opencryptology.org/2026/1103.pdf#page=25)
analyzes the quantum commitment and query assumptions separately from the
classical estimate. Its 128-bit quantum target uses different parameters and
depends on conjectural quantum soundness for zk-WHIR. The browser illustrates the
cliff geometry using its own point sets and encoding (see [`KNOWN-GAPS.md`](./KNOWN-GAPS.md)).

In the **Challenge**, students write the attack themselves in Python. They collect points from a
demo signer that signs one message too many, calculate its polynomial, and sign a new message.
```

Full README: https://github.com/systemslibrarian/crypto-lab-jevil/blob/HEAD/README.md

---

## Web of Trust

- **slug**: `crypto-lab-web-of-trust`
- **repo**: https://github.com/systemslibrarian/crypto-lab-web-of-trust
- **live**: https://systemslibrarian.github.io/crypto-lab-web-of-trust/
- **commit_sha**: `1ee1a10b3e53ea806e46a584c0e8b5f00c500432` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | KEY EXCHANGE | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #0b7fab
- **MISSING FIELDS**: verification

**Name (H1)**: Web of Trust  — _read from src/ui.ts_

**Subtitle**: PGP/OpenPGP · GnuPG trust model · Ed25519/ECDSA  — _read from src/ui.ts_

**Description**: Build a keyring of ${signingAlgoName()}  — _read from src/ui.ts_

**Why it matters**: Authentication with no central CA that could mint a certificate for any name — validity is a graph you build. That resilience is also its risk: one over-trusted introducer, or a signature flood, can reshape whom you believe.  — _read from src/ui.ts_

**Card copy**: Trust without a central authority: verify real certifications, set how far you trust each owner, deliver a signed revocation separately to two observers, reject a forged record, and compare stale and updated verdicts.

**Chips**: PGP · OpenPGP · GnuPG · Key Signing · Trust Graph

**Implements**: ECDSA `src/engine.ts:33`, Ed25519 `src/engine.ts:24`, P-256 `src/engine.ts:33`, SHA-256 `src/engine.ts:34`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: SHA-1 `src/engine.ts:113`

**References**: Merkle tree, SHA-1

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-24174-6_22` — first seen README.md:92 (2×)
- `10.1007/978-3-642-23822-2_27` — first seen README.md:91 (2×)
- `10.1186/s13174-018-0082-7` — first seen README.md:93 (2×)
- `10.17487/RFC7638` — first seen README.md:95 (2×)
- `10.17487/RFC8032` — first seen README.md:94 (2×)
- `10.17487/RFC8037` — first seen README.md:96 (2×)
- `10.17487/RFC9580` — first seen README.md:90 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:97 (2×)
- `doi.org/10.1007/978-3-319-24174-6_22` — first seen README.md:92 (2×)
- `doi.org/10.1007/978-3-642-23822-2_27` — first seen README.md:91 (3×)
- `doi.org/10.1186/s13174-018-0082-7` — first seen README.md:93 (2×)
- `doi.org/10.17487/RFC7638` — first seen README.md:95 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:94 (2×)
- `doi.org/10.17487/RFC8037` — first seen README.md:96 (2×)
- `doi.org/10.17487/RFC9580` — first seen README.md:90 (3×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:97 (2×)
- `FIPS 186-5` — first seen README.md:97 (2×)
- `RFC 4880` — first seen README.md:5 (12×)
- `RFC 7638` — first seen README.md:5 (6×)
- `RFC 8032` — first seen README.md:94 (2×)
- `RFC 8037` — first seen README.md:5 (5×)
- `RFC 9580` — first seen README.md:90 (6×)
- `rfc4880` — first seen src/ui.ts:164 (1×)
- `rfc7638` — first seen README.md:5 (2×)
- `rfc8037` — first seen README.md:5 (2×)
- `rfc9580` — first seen src/observer-ui.ts:24 (2×)

**README — What Can Go Wrong**:

```text
- A single over-trusted introducer becomes a chokepoint: marking the wrong identity "fully trusted" can validate every key it has signed, including malicious ones.
- The bootstrap problem: a brand-new key nobody has certified has no path to validity, which is why key-signing parties and trusted introducers matter.
- Web of Trust does not scale to trusting strangers — the model breaks down at web scale, which is precisely why TLS adopted hierarchical PKI instead.
- Forged certifications are caught only because signatures are verified cryptographically; trust policy alone never makes a bad signature valid.
- Keyserver and distribution risks are real: the SKS keyserver certificate-flooding incident showed how unauthenticated certification attachment can be abused; revocation and key hygiene remain hard in practice.
- Comparing a truncated key identifier is not comparing a key: RFC 4880 §12.2 defines a V4 fingerprint as the full 160-bit (20-byte) SHA-1 of the public-key packet and the Key ID as merely its low-order 64 bits, while noting that Key IDs can collide. The Evil 32 project demonstrated this at scale in 2014, finding a colliding 32-bit key ID for every key in the Web of Trust strong set. The identifiers this demo displays are deliberately truncated to 8 bytes and labelled as such in the UI, so the shortcut is visible rather than implied; the signature payloads never use those display IDs and bind the full 32-byte JWK thumbprint instead.
```

**Claims tested** (e2e/claims.spec.ts, 23 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:186
    - :186 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:239
    - :239 `toHaveText` expected `want` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:244
    - :244 `toContainText` expected `'why is ${name}'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:250
    - :250 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:256
    - :256 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:264
    - :264 `toContainText` expected `/Generated \d+ keypairs/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:265
    - :265 `toBeVisible` expected _no expected value_ _(none)_
- `baseline verdicts match a trust walk re-derived from the page inputs` — e2e/claims.spec.ts:268
    - :274 `toEqual` expected `[` _(expression)_
    - :285 `toHaveCount` expected `7` _(literal)_
    - :286 `toHaveCount` expected `2` _(literal)_
    - :289 `toEqual` expected `{ marginals: 3, maxDepth: 5 }` _(expression)_
    - :293 `expect` expected _no expected value_ _(none)_
    - :294 `expect` expected _no expected value_ _(none)_
- `the marginal quorum in Frank's verdict matches the certifications on file` — e2e/claims.spec.ts:299
    - :312 `toEqual` expected `['Bob', 'Carol', 'Dave']` _(expression)_
    - :316 `toBe` expected `marginalSigners.length` _(expression)_
    - :317 `toBe` expected `s.policy.marginals` _(expression)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :320 `toBe` expected `'2'` _(literal)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :325 `toBe` expected `s.policy.marginals` _(expression)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :330 `toHaveCount` expected `marginalSigners.length * 2` _(expression)_
    - :332 `toHaveCount` expected `0` _(literal)_
- `keyring, graph and status counters all report the same network` — e2e/claims.spec.ts:335
    - :337 `toBe` expected `s.names.length` _(expression)_
    - :338 `expect` expected _no expected value_ _(none)_
    - :339 `expect` expected _no expected value_ _(none)_
    - :342 `toBe` expected `s.names.length` _(expression)_
    - :343 `toBe` expected `s.certs.length` _(expression)_
    - :344 `toBe` expected `9` _(literal)_
    - :352 `expect` expected _no expected value_ _(none)_
    - :354 `toBe` expected _no expected value_ _(none)_
    - :357 `toBe` expected _no expected value_ _(none)_
- `breaking the quorum invalidates Frank, and lowering it brings him back` — e2e/claims.spec.ts:364
    - :372 `expect` expected _no expected value_ _(none)_
    - :373 `toMatch` expected `/Carol → Frank: counts 1 toward the marginal quorum of 3/` _(regex)_
    - :374 `toMatch` expected `/Dave → Frank: counts 1 toward the marginal quorum of 3/` _(regex)_
    - :381 `toContainText` expected `'need 2'` _(literal)_
    - :385 `toBe` expected _no expected value_ _(none)_
- `a forged certification never validates its subject, whatever the trust settings say` — e2e/claims.spec.ts:390
    - :394 `toBe` expected `'full'` _(literal)_
    - :397 `toContainText` expected `'Forged certification rejected'` _(literal)_
    - :398 `toContainText` expected `'signature failed to verify'` _(literal)_
    - :399 `toHaveCount` expected `1` _(literal)_
    - :408 `expect` expected _no expected value_ _(none)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :415 `toContainText` expected `'Signature did not verify'` _(literal)_
- `the orphan key has no path at all, and the page says so` — e2e/claims.spec.ts:419
    - :421 `toContainText` expected _no expected value_ _(none)_
    - :427 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
- `the inspector shows the exact bytes that were signed` — e2e/claims.spec.ts:431
    - :445 `toBeVisible` expected _no expected value_ _(none)_
    - :446 `toContainText` expected `'Signature verified'` _(literal)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :457 `toBe` expected `subject` _(expression)_
    - :460 `toMatch` expected `/^[0-9a-f]{16}$/` _(regex)_
    - :461 `toBe` expected `fingerprints[subject]` _(expression)_
    - :462 `toBe` expected `fingerprints[subject]` _(expression)_
    - :463 `expect` expected _no expected value_ _(none)_
    - :467 `toBe` expected `new TextEncoder().encode(expectedPayload).length` _(expression)_
    - :476 `toBe` expected `expectedHex` _(expression)_
    - :477 `toBe` expected `payloadLen * 2` _(expression)_
    - :481 `toBe` expected `64` _(literal)_
    - :486 `toBe` expected `sigLen * 2` _(expression)_
- `the inspector reports the verifier response for an ordinary certification` — e2e/claims.spec.ts:490
    - :495 `toContainText` expected `'Signature did not verify'` _(literal)_
- `an older asynchronous computation cannot overwrite the latest policy` — e2e/claims.spec.ts:498
    - :576 `toHaveValue` expected `'1'` _(literal)_
- `over-trusting one introducer validates the key only they signed` — e2e/claims.spec.ts:582
    - :585 `toBe` expected `'none'` _(literal)_
    - :586 `expect` expected _no expected value_ _(none)_
    - :589 `toContainText` expected `'Eve is now fully trusted'` _(literal)_
    - :591 `toContainText` expected `'Signed by fully-trusted Eve'` _(literal)_
    - :595 `toBe` expected `'full'` _(literal)_
    - :597 `toBe` expected `Number(rowByName(after, 'Eve').depth) + 1` _(expression)_
- `cutting maxDepth to 1 drops exactly the keys further than one hop away` — e2e/claims.spec.ts:601
    - :606 `toEqual` expected `['Eve', 'Frank']` _(expression)_
    - :609 `toContainText` expected `'maxDepth = 1'` _(literal)_
    - :610 `toHaveValue` expected `'1'` _(literal)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :620 `toContainText` expected `name` _(expression)_
    - :626 `toMatch` expected `/would need depth 2 — beyond your maxDepth of 1/` _(regex)_
- `revoking one certification drops that edge and nothing else` — e2e/claims.spec.ts:629
    - :632 `expect` expected _no expected value_ _(none)_
    - :635 `toContainText` expected `'retracted their certification of Eve'` _(literal)_
    - :636 `toHaveCount` expected `1` _(literal)_
    - :644 `expect` expected _no expected value_ _(none)_
    - :645 `expect` expected _no expected value_ _(none)_
- `revoking a key retires it and stops its signatures counting` — e2e/claims.spec.ts:648
    - :653 `toContainText` expected `'Bob self-revoked their key'` _(literal)_
    - :654 `toHaveCount` expected `1` _(literal)_
    - :658 `toContainText` expected `'a revoked key is not to be used'` _(literal)_
    - :666 `expect` expected _no expected value_ _(none)_
    - :667 `expect` expected _no expected value_ _(none)_
    - :675 `expect` expected _no expected value_ _(none)_
    - :676 `expect` expected _no expected value_ _(none)_
    - :677 `expect` expected _no expected value_ _(none)_
- `an SKS-style flood of real signatures changes no verdict` — e2e/claims.spec.ts:680
    - :685 `toHaveCount` expected `before.names.length + 50, {` _(expression)_
    - :688 `toContainText` expected `'STAYS INVALID'` _(literal)_
    - :692 `toBe` expected `50` _(literal)_
    - :695 `toBe` expected `flooders.length` _(expression)_
    - :696 `toBe` expected `true` _(expression)_
    - :698 `toBe` expected `false` _(expression)_
    - :699 `toBe` expected _no expected value_ _(none)_
    - :704 `toEqual` expected `verdictsBefore` _(expression)_
    - :708 `toHaveCount` expected `1` _(literal)_
    - :709 `expect` expected _no expected value_ _(none)_
    - :710 `toContainText` expected _no expected value_ _(none)_
    - :715 `toBe` expected `flooders.length` _(expression)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :717 `expect` expected _no expected value_ _(none)_
- `the custom certification control is live: signing a stranger validates them` — e2e/claims.spec.ts:720
    - :729 `toHaveText` expected `"You signed Stranger's key."` _(literal)_
    - :732 `toContainText` expected `'Signed by fully-trusted You'` _(literal)_
    - :736 `toBe` expected `before.certs.length + 1` _(expression)_
    - :737 `toBe` expected `before.graphLinks + 1` _(expression)_
    - :738 `toBe` expected `'1'` _(literal)_
- `reset restores the baseline network after a scenario has mutated it` — e2e/claims.spec.ts:741
    - :746 `toContainText` expected `'Baseline restored'` _(literal)_
    - :747 `toHaveCount` expected `7` _(literal)_
    - :750 `toBe` expected `'none'` _(literal)_
    - :751 `toEqual` expected `{ marginals: 3, maxDepth: 5 }` _(expression)_
    - :752 `toBe` expected `9` _(literal)_
    - :753 `toBe` expected `false` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1894 bytes)
- `scripts/challenge-mutations.mjs` (1467 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14459 bytes):

```markdown
## What It Is

An interactive model of the PGP/OpenPGP **Web of Trust** using real signatures via the Web Crypto API. Identities sign each other's keys (certifications) with Ed25519 — and the engine automatically falls back to ECDSA P-256 on runtimes that lack Ed25519 — and then the GnuPG-style trust computation decides which keys are VALID from your point of view, based on owner-trust (full / marginal / none), a marginals-needed quorum, and a maximum trust depth. Only certifications whose signatures actually verify cryptographically are counted, and each signed payload binds the subject's name to the full SHA-256 JWK thumbprint defined by [RFC 7638](https://www.rfc-editor.org/rfc/rfc7638.html) (using the Ed25519 OKP members defined by [RFC 8037 §2](https://www.rfc-editor.org/rfc/rfc8037.html#section-2)). The point is to make a decentralized trust model concrete: deciding which public keys are real **without** a central authority, by walking a graph of signatures through people you have chosen to trust. Every primitive — keypair generation, signing, signature verification, and the trust walk — is real TypeScript running in the browser. What is deliberately **not** modelled is the OpenPGP packet / armor format: certifications here are plain JSON, not RFC 4880 binary packets. This is a faithful model of the trust logic, not a re-implementation of GnuPG's wire format.
```

Full README: https://github.com/systemslibrarian/crypto-lab-web-of-trust/blob/HEAD/README.md

---

## Bitcoin Script

- **slug**: `crypto-lab-bitcoin-script`
- **repo**: https://github.com/systemslibrarian/crypto-lab-bitcoin-script
- **live**: https://systemslibrarian.github.io/crypto-lab-bitcoin-script/
- **commit_sha**: `4742bf7e6a228b76aa4c0ca2f9ec6fb42f0c62aa` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES  ·  **level**: intermediate  ·  **--accent**: #f7931a
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Bitcoin Script  — _read from src/ui.ts_

**Subtitle**: Stack machine · P2PKH · secp256k1/ECDSA  — _read from src/ui.ts_

**Description**: Build a real P2PKH lock, sign a transaction, then step OP_DUP · OP_HASH160 · OP_EQUALVERIFY · OP_CHECKSIG on one shared stack to watch the script decide whether a spend is authorized.  — _read from src/ui.ts_

**Why it matters**: Every bitcoin is guarded by this tiny program — it is the actual mechanism that releases coins. Seeing how the wrong key, a forged signature, or a tampered transaction gets rejected is what connects ECDSA math to real on-chain security.  — _read from src/ui.ts_

**Card copy**: Step a real Bitcoin P2PKH payment through the Script stack machine: valid, wrong-key, forged-signature and tampered cases, with real secp256k1 and HASH160. No backend.

**Chips**: secp256k1 · P2PKH · ECDSA · Stack Machine

**Implements**: ECDSA `src/engine.ts:301`, HMAC `src/engine.ts:21`, secp256k1 `src/engine.ts:301`, SHA-256 `src/engine.ts:59`

**Attacks shown**: Signature malleability `src/scenario.ts:239`

**References**: EC point arithmetic, Ed25519, Merkle tree, Schnorr

**Standards body**: IETF, NIST, SECG

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-60865-6_44` — first seen README.md:66 (2×)
- `10.1007/978-3-030-32101-7_1` — first seen README.md:61 (2×)
- `10.1007/978-3-319-11212-1_18` — first seen README.md:64 (2×)
- `10.1007/978-3-319-89722-6_9` — first seen README.md:68 (2×)
- `10.17487/RFC6979` — first seen README.md:60 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:62 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:67 (2×)
- `doi.org/10.1007/3-540-60865-6_44` — first seen README.md:66 (2×)
- `doi.org/10.1007/978-3-030-32101-7_1` — first seen README.md:61 (2×)
- `doi.org/10.1007/978-3-319-11212-1_18` — first seen README.md:64 (2×)
- `doi.org/10.1007/978-3-319-89722-6_9` — first seen README.md:68 (2×)
- `doi.org/10.17487/RFC6979` — first seen README.md:60 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:62 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:67 (2×)
- `FIPS 180-4` — first seen README.md:62 (2×)
- `FIPS 186-5` — first seen README.md:67 (2×)
- `RFC 6979` — first seen README.md:60 (2×)

**README — What Can Go Wrong**:

```text
- **A browser is not a vault:** keys generated in a web tab can be exposed by malicious extensions, cross-site scripting, or clipboard sniffers — never put real funds behind a browser-generated key.
- **Script reveals the public key on spend:** P2PKH hides the key behind a hash until spending, but once spent the key is public; reusing addresses erodes privacy. Quantum computers exist today. Fault tolerance controls errors. Q-Day for signatures would mean a quantum computer could forge signatures under real public keys in a practical time.
- **Signatures only commit to what the sighash covers:** the "tampered transaction" scenario shows that changing a signed field breaks the signature — but the flip side is that *un*signed fields (e.g. legacy malleability of the scriptSig) historically caused real bugs.
- **Historical foot-guns are real:** `OP_CHECKMULTISIG`'s off-by-one stack pop and an early value-overflow bug are reminders that even a deliberately small language is not bug-free.
- **This is not consensus-complete:** a real node enforces dozens of additional rules (script size limits, standardness, low-S/strict-DER policy, sequence/locktime semantics) that this teaching model does not.
- **Low-S is a policy boundary here:** the interpreter enables Bitcoin Core's `SCRIPT_VERIFY_LOW_S` standard-relay rule. A high-S legacy P2PKH signature is mathematically valid and may remain consensus-valid, but is non-standard and normally will not be relayed. The closed BIP-146 proposal is not treated as a deployed consensus rule.
```

**Claims tested** (e2e/claims.spec.ts, 41 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:71
    - :71 `toBe` expected `0x30` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:72
    - :72 `toBe` expected `b.length - 2` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:74
    - :74 `toBe` expected `0x02` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:78
    - :78 `toBe` expected `0x02` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:81
    - :81 `toBe` expected `b.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:95
    - :95 `toHaveCount` expected `SCENARIOS.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:104
    - :104 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:245
    - :245 `toBeVisible` expected _no expected value_ _(none)_
- `verdicts` — e2e/claims.spec.ts:256
- `"${title}" ends where it says it will` — e2e/claims.spec.ts:258
    - :265 `toMatch` expected `/should (ACCEPT|REJECT)/` _(regex)_
    - :271 `toMatch` expected `/Script (ACCEPTED — spend is authorized|REJECTED — spend refused)/` _(regex)_
    - :274 `toBe` expected _no expected value_ _(none)_
    - :277 `toBe` expected `title === 'Valid spend'` _(expression)_
    - :281 `toHaveClass` expected `/verdict-accept/` _(regex)_
    - :284 `toEqual` expected `['TRUE']` _(expression)_
    - :286 `toHaveClass` expected `/verdict-reject/` _(regex)_
    - :288 `toContainText` expected `'This rejection is the system working correctly'` _(literal)_
    - :290 `toMatch` expected _no expected value_ _(none)_
    - :295 `expect` expected _no expected value_ _(none)_
- `no verdict is shown until execution actually finishes` — e2e/claims.spec.ts:299
    - :302 `expect` expected _no expected value_ _(none)_
    - :305 `expect` expected _no expected value_ _(none)_
    - :308 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :312 `expect` expected _no expected value_ _(none)_
- `comparison matrix` — e2e/claims.spec.ts:320
- `every row agrees with the run it summarizes` — e2e/claims.spec.ts:321
    - :324 `toEqual` expected `[...SCENARIOS]` _(expression)_
    - :332 `toBe` expected _no expected value_ _(none)_
    - :339 `toBe` expected `true` _(expression)_
    - :340 `toBe` expected `'verify-pass'` _(literal)_
    - :342 `toBe` expected `false` _(expression)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :354 `toBe` expected _no expected value_ _(none)_
    - :359 `toBe` expected `row.scenario === 'Valid spend' ? '✓' : '✗'` _(expression)_
- `only the wrong key is attributed to the attacker` — e2e/claims.spec.ts:363
    - :367 `toBe` expected `row.scenario === 'Wrong public key' ? "attacker's" : "owner's"` _(expression)_
    - :368 `expect` expected _no expected value_ _(none)_
- `stack machine` — e2e/claims.spec.ts:377
- `the popped/pushed diff accounts for every change in stack height` — e2e/claims.spec.ts:378
    - :383 `expect` expected _no expected value_ _(none)_
    - :389 `toBe` expected `i` _(expression)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :396 `toBe` expected _no expected value_ _(none)_
- `P2PKH executes the opcodes in the documented order` — e2e/claims.spec.ts:405
    - :408 `toHaveText` expected `[` _(expression)_
    - :418 `toHaveCount` expected `1` _(literal)_
    - :423 `toBe` expected `2` _(literal)_
    - :437 `toBe` expected `step.token` _(expression)_
    - :438 `toEqual` expected `step.stack` _(expression)_
- `the wrong key never reaches the signature check` — e2e/claims.spec.ts:442
    - :447 `toHaveCount` expected `7` _(literal)_
    - :448 `toBe` expected `6` _(literal)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :456 `toBe` expected `'OP_EQUALVERIFY'` _(literal)_
    - :458 `toBe` expected `'abort'` _(literal)_
    - :459 `expect` expected _no expected value_ _(none)_
    - :460 `toBeDisabled` expected _no expected value_ _(none)_
- `the token rail tracks the cursor and can drive it` — e2e/claims.spec.ts:463
    - :466 `toHaveCount` expected `0` _(literal)_
    - :467 `toHaveCount` expected `0` _(literal)_
    - :471 `toHaveCount` expected `i` _(expression)_
    - :472 `toHaveCount` expected `1` _(literal)_
    - :473 `toBe` expected `(await stepView(page)).token` _(expression)_
    - :478 `toBe` expected `'4'` _(literal)_
    - :479 `toBe` expected `'OP_HASH160'` _(literal)_
    - :480 `toHaveCount` expected `4` _(literal)_
- `the controls bound the cursor at both ends` — e2e/claims.spec.ts:483
    - :486 `toBeDisabled` expected _no expected value_ _(none)_
    - :487 `toBeEnabled` expected _no expected value_ _(none)_
    - :490 `toBeDisabled` expected _no expected value_ _(none)_
    - :491 `toBeEnabled` expected _no expected value_ _(none)_
    - :494 `toBe` expected `String(total - 1)` _(expression)_
    - :495 `toBeEnabled` expected _no expected value_ _(none)_
    - :498 `toBe` expected `'0'` _(literal)_
    - :499 `toBeDisabled` expected _no expected value_ _(none)_
    - :500 `toHaveText` expected `'stack is empty — press Step ▶'` _(literal)_
    - :501 `expect` expected _no expected value_ _(none)_
- `auto-run walks to the verdict on its own and then stops` — e2e/claims.spec.ts:504
    - :509 `toBeVisible` expected _no expected value_ _(none)_
    - :510 `toContainText` expected `'ACCEPTED', { timeout: 15_000 }` _(expression)_
    - :512 `toBeVisible` expected _no expected value_ _(none)_
    - :513 `toBe` expected `String(await stepCount(page))` _(expression)_
- `HASH160 pipeline` — e2e/claims.spec.ts:521
- `the pubKeyHash is the same 20 bytes everywhere the page prints it` — e2e/claims.spec.ts:522
    - :528 `toMatch` expected `/^[0-9a-f]{40}$/` _(regex)_
    - :533 `toBe` expected `pubKeyHash` _(expression)_
    - :536 `toEqual` expected `[pubKeyHash, pubKeyHash]` _(expression)_
    - :537 `toContainText` expected _no expected value_ _(none)_
    - :544 `toBe` expected `'76a914${pubKeyHash}88ac'` _(expression)_
    - :548 `toBe` expected `'76a914${pubKeyHash}88ac'` _(expression)_
- `the address is Base58Check(0x00 || pubKeyHash), verified independently` — e2e/claims.spec.ts:551
    - :554 `toBe` expected `base58check('00' + keys['pubKeyHash'])` _(expression)_
    - :555 `toBe` expected `true` _(expression)_
- `privkey = 1 reproduces the textbook key, hash and address` — e2e/claims.spec.ts:558
    - :567 `toBe` expected `G_HASH160` _(expression)_
    - :568 `toBe` expected `G_ADDRESS` _(expression)_
    - :569 `toBe` expected `base58check('00' + G_HASH160)` _(expression)_
    - :571 `toBe` expected `true` _(expression)_
    - :572 `toBe` expected `true` _(expression)_
    - :576 `toContainText` expected `'ACCEPTED'` _(literal)_
- `the swapped unlock hashes the signature, and says so` — e2e/claims.spec.ts:579
    - :585 `expect` expected _no expected value_ _(none)_
    - :594 `toHaveText` expected `'<pubKey>'` _(literal)_
    - :595 `toHaveText` expected `'<sig>'` _(literal)_
    - :601 `toMatch` expected `/^signature on top of stack \(\d+ bytes\)$/` _(regex)_
    - :603 `toBe` expected `bytes` _(expression)_
    - :606 `toBe` expected `compare[1]` _(expression)_
    - :607 `toContainText` expected _no expected value_ _(none)_
- `sighash inspector` — e2e/claims.spec.ts:617
- `keyboard navigation retains focus and keeps the current transaction inspector open` — e2e/claims.spec.ts:618
    - :622 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :630 `toHaveValue` expected `'12345'` _(literal)_
    - :634 `expect` expected _no expected value_ _(none)_
    - :637 `expect` expected _no expected value_ _(none)_
    - :638 `toEqual` expected `before` _(expression)_
    - :642 `expect` expected _no expected value_ _(none)_
    - :643 `expect` expected _no expected value_ _(none)_
    - :644 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :648 `expect` expected _no expected value_ _(none)_
    - :649 `toHaveCount` expected `0` _(literal)_
- `the preimage is the fields concatenated and the sighash is its double SHA-256` — e2e/claims.spec.ts:652
    - :657 `toEqual` expected `[` _(expression)_
    - :666 `toBe` expected `segs.map((s) => s.bytes).join('')` _(expression)_
    - :668 `toBe` expected `sha256dHex(preimage)` _(expression)_
    - :671 `toBe` expected `'01000000'` _(literal)_
    - :672 `toBe` expected `1n` _(expression)_
    - :673 `toBe` expected `0xffffffffn` _(expression)_
    - :674 `toBe` expected `0n` _(expression)_
    - :679 `toBe` expected `segs.find((s) => s.label === 'subscript')!.bytes.length / 2` _(expression)_
    - :680 `toBe` expected _no expected value_ _(none)_
    - :685 `toHaveCount` expected `0` _(literal)_
- `the output value segment matches the amount the tx panel shows` — e2e/claims.spec.ts:688
    - :696 `toBe` expected `sats` _(expression)_
    - :699 `toBe` expected `(Number(sats) / 1e8).toLocaleString('en-US', { maximumFractionDigits: 8 })` _(expression)_
- `tampering changes exactly one field, and exactly one sighash` — e2e/claims.spec.ts:702
    - :711 `expect` expected _no expected value_ _(none)_
    - :720 `toHaveLength` expected `1` _(literal)_
    - :721 `toBe` expected `'output value'` _(literal)_
    - :722 `expect` expected _no expected value_ _(none)_
    - :723 `toBe` expected `100_000_000n` _(expression)_
    - :724 `toBe` expected `50_000n` _(expression)_
    - :728 `toBe` expected `segs.map((s) => s.bytes).join('')` _(expression)_
    - :729 `toBe` expected `sha256dHex(fields['preimage (verifier)'])` _(expression)_
    - :731 `toBe` expected `originalSighash` _(expression)_
    - :734 `expect` expected _no expected value_ _(none)_
    - :735 `expect` expected _no expected value_ _(none)_
    - :736 `expect` expected _no expected value_ _(none)_
    - :739 `toContainText` expected `'⚠ edited after signing'` _(literal)_
- `signature decoder` — e2e/claims.spec.ts:747
- `the decoded r and s really are the DER it displays` — e2e/claims.spec.ts:748
    - :759 `toBe` expected `true` _(expression)_
    - :760 `toBe` expected `true` _(expression)_
    - :761 `toBe` expected `true` _(expression)_
    - :762 `toBe` expected `true` _(expression)_
    - :765 `toBe` expected `true` _(expression)_
    - :766 `toHaveText` expected `'✓ low-S (relay policy)'` _(literal)_
    - :767 `toHaveText` expected `'✓ SIGHASH_ALL'` _(literal)_
    - :768 `toHaveText` expected `'✓ verifies under policy'` _(literal)_
    - :769 `toHaveCount` expected `0` _(literal)_
- `the high-S signature is the same signature with s replaced by n − s` — e2e/claims.spec.ts:772
    - :788 `toBe` expected `low.r` _(expression)_
    - :789 `toBe` expected `CURVE_N` _(expression)_
    - :790 `toBe` expected `true` _(expression)_
    - :792 `toHaveText` expected _no expected value_ _(none)_
    - :795 `toHaveText` expected `'✗ rejected by policy'` _(literal)_
    - :797 `toContainText` expected _no expected value_ _(none)_
    - :801 `toContainText` expected `'REJECTED'` _(literal)_
- `malformed DER fails closed, with a parse error instead of an exception` — e2e/claims.spec.ts:804
    - :813 `expect` expected _no expected value_ _(none)_
    - :814 `toContainText` expected `'BIP-66 strict DER'` _(literal)_
    - :815 `toHaveText` expected `'✗ OP_CHECKSIG → FALSE'` _(literal)_
    - :817 `expect` expected _no expected value_ _(none)_
    - :818 `expect` expected _no expected value_ _(none)_
    - :821 `toContainText` expected `'REJECTED'` _(literal)_
    - :822 `toEqual` expected `[]` _(expression)_
- `the decoder agrees with OP_CHECKSIG on every scenario` — e2e/claims.spec.ts:825
    - :839 `toBe` expected `accepted` _(expression)_
    - :841 `toBe` expected `false` _(expression)_
- `advanced inputs` — e2e/claims.spec.ts:852
- `bad inputs are refused with a reason, and nothing changes` — e2e/claims.spec.ts:853
    - :871 `toHaveText` expected `message` _(expression)_
    - :873 `toEqual` expected `before` _(expression)_
    - :881 `toHaveText` expected `''` _(literal)_
    - :882 `toBe` expected `before['pubKeyHash']` _(expression)_
- `a custom output value flows through the tx, the sighash and the verdict` — e2e/claims.spec.ts:885
    - :896 `toContainText` expected `'123,456 sat (0.00123456 BTC)'` _(literal)_
    - :899 `toBe` expected `123_456n` _(expression)_
    - :902 `toBe` expected `segs.map((s) => s.bytes).join('')` _(expression)_
    - :903 `toBe` expected `sha256dHex(fields['preimage (verifier)'])` _(expression)_
    - :904 `toBe` expected `originalSighash` _(expression)_
    - :908 `toContainText` expected `'ACCEPTED'` _(literal)_
- `new keys really are new, and the spend still verifies` — e2e/claims.spec.ts:911
    - :917 `toBe` expected `before['private key']` _(expression)_
    - :918 `toBe` expected `before['public key']` _(expression)_
    - :919 `toBe` expected `before['pubKeyHash']` _(expression)_
    - :920 `toBe` expected `base58check('00' + after['pubKeyHash'])` _(expression)_
    - :923 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :926 `toBe` expected `'76a914${after['pubKeyHash']}88ac'` _(expression)_
- `the boot self-test runs and passes, with no page errors` — e2e/claims.spec.ts:934
    - :947 `expect` expected _no expected value_ _(none)_
    - :950 `expect` expected _no expected value_ _(none)_
    - :951 `toBe` expected `found[2]` _(expression)_
    - :952 `toBe` expected `G_HASH160` _(expression)_
    - :953 `expect` expected _no expected value_ _(none)_
    - :954 `toEqual` expected `[]` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 12656 bytes):

```markdown
## What It Is

An interactive model of **Bitcoin Script** — the tiny, stack-based language that defines who is allowed to spend each bitcoin — using **real cryptography in the browser**. The page composes [`@noble/secp256k1`](https://github.com/paulmillr/noble-secp256k1) and [`@noble/hashes`](https://github.com/paulmillr/noble-hashes) libraries to build a genuine **Pay-to-Public-Key-Hash (P2PKH)** spend end to end: a secp256k1 key pair, a HASH160 (SHA-256 → RIPEMD-160) commitment in the locking script, a real **legacy SIGHASH_ALL** preimage over a concrete one-input/one-output transaction, an **ECDSA** signature (low-S, DER-encoded) in the unlocking script, and a hand-rolled stack interpreter that executes `OP_DUP · OP_HASH160 · OP_EQUALVERIFY · OP_CHECKSIG` one step at a time. Nothing is faked: the signature math, the hashes, and the sighash are all the real thing, validated at boot against the textbook privkey = 1 key whose HASH160 is `751e76e8199196d454941c45d1b3a323f1433bd6` (address `1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH`). Keys are generated per session in memory and never persisted — this is **for education only**.

The lockfile selects `@noble/secp256k1` 3.2.0 and `@noble/hashes` 2.4.0. The secp256k1 publisher [states that the current rewrite has not been independently audited](https://github.com/paulmillr/noble-secp256k1/blob/04c95fb63085e862a14616ce5b86549fea56191c/README.md#security); its v1 audit does not establish an audit of this locked version. Signing and verification use `prehash: false` because the lab already computes the Bitcoin double-SHA256 digest. Compact 64-byte SDK signatures pass through the existing Bitcoin DER wrapper and SIGHASH_ALL byte. Regression tests independently verify those signatures with Node/OpenSSL and reject the extra-hash case.
```

Full README: https://github.com/systemslibrarian/crypto-lab-bitcoin-script/blob/HEAD/README.md

---

## Chain of Trust

- **slug**: `crypto-lab-chain-of-trust`
- **repo**: https://github.com/systemslibrarian/crypto-lab-chain-of-trust
- **live**: https://systemslibrarian.github.io/crypto-lab-chain-of-trust/
- **commit_sha**: `c23b7fd8965443c83e76281c129495fd763ba19b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #15803d
- **MISSING FIELDS**: verification

**Name (H1)**: Chain of Trust  — _read from index.html_

**Subtitle**: X.509 path building & validation · RFC 5280  — _read from index.html_

**Description**: Builds a real ECDSA P-256 certificate hierarchy in your browser and puts you in the validator's seat: assemble chains, run the RFC 5280 checklist, and watch valid signatures get rejected.  — _read from index.html_

**Why it matters**: A valid signature is only one part of certificate trust. Authority, names, dates, and browser policy matter too. Chrome's announced P-256 CA-key change shows why the key used by a certificate authority and the key used by a website need separate checks.  — _read from index.html_

**Card copy**: Build and validate chains on a real cross-signed ECDSA teaching hierarchy. Compare RFC 5280 checks with Chrome’s December 2026 CA-key policy, including intermediates, leaf-key scope and local teaching roots.

**Chips**: X.509 · RFC 5280 · ECDSA P-256 · nameConstraints

**Implements**: ECDSA `src/pki/certgen.ts:77`, P-256 `src/pki/certgen.ts:20`, SHA-256 `src/pki/certgen.ts:77`

**Attacks shown**: _none derived_

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1109/sp.2014.15` — first seen README.md:286 (2×)
- `10.1109/sp.2017.46` — first seen README.md:288 (2×)
- `10.1145/3372297.3423345` — first seen README.md:290 (2×)
- `10.17487/RFC4158` — first seen README.md:289 (2×)
- `10.17487/RFC5280` — first seen README.md:285 (2×)
- `10.17487/RFC9525` — first seen README.md:287 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:293 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:291 (2×)
- `10.6028/NIST.SP.800-186` — first seen README.md:292 (2×)
- `doi.org/10.1109/sp.2014.15` — first seen README.md:286 (2×)
- `doi.org/10.1109/sp.2017.46` — first seen README.md:288 (2×)
- `doi.org/10.1145/3372297.3423345` — first seen README.md:290 (2×)
- `doi.org/10.17487/RFC4158` — first seen README.md:177 (4×)
- `doi.org/10.17487/RFC5280` — first seen README.md:179 (4×)
- `doi.org/10.17487/RFC9525` — first seen README.md:287 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:293 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:291 (2×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:292 (2×)
- `FIPS 180-4` — first seen README.md:241 (3×)
- `FIPS 186-4` — first seen README.md:64 (1×)
- `FIPS 186-5` — first seen README.md:40 (4×)
- `NIST SP 800-186` — first seen README.md:292 (2×)
- `RFC 4158` — first seen README.md:83 (7×)
- `RFC 5280` — first seen README.md:1 (57×)
- `RFC 6125` — first seen README.md:37 (10×)
- `RFC 6979` — first seen README.md:241 (1×)
- `RFC 9525` — first seen README.md:37 (10×)
- `rfc5280` — first seen README.md:234 (2×)
- `SP 800-186` — first seen README.md:40 (2×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Honest scope — what's real here, what isn't Real: every certificate is real DER, generated fresh in your browser each session, signed with real ECDSA P-256 (WebCrypto) via @peculiar/x509. Every signature verdict shown is a real WebCrypto verification. The RFC 5280 §6 checks (basicConstraints, pathLen, keyUsage, nameConstraints, EKU, validity, trust anchoring) and RFC 6125/9525 hostname matching are implemented in inspectable TypeScript in this repo. Fixture: revocation statuses are local, hard-coded inputs. This lab performs no CRL or OCSP network fetch — the teaching point is that revocation is an input to validation, not a property of the signature. Not proven: this is a teaching subset of RFC 5280 §6, not a production validator — no policy mapping, no IP/email name constraints, no ASN.1 hardening. Keys live in memory for this session only. Not production crypto — a teaching demo. Browser policy: these are local teaching roots, not roots in the Chrome Root Store. The lab's ACCEPT verdict is its RFC 5280 teaching result; it does not claim that Chrome trusts the chain or implement Chrome's announced CA-key rule.
- _(scope-note, index.html)_ CA key or leaf key, what to replace, and sources CA key versus leaf key: a CA signs certificates for other keys. A leaf key belongs to the website. A P-256 leaf alone does not trigger this rule, although Chrome encourages its replacement. Forging an unconstrained trusted CA's signature could create a trusted certificate for any site. This explains the priority given to CA keys; other validation requirements still apply.

**README — What Can Go Wrong**:

```text
Each is a stage in the puzzle; each shipped somewhere as a real bug:

- **Skipping basicConstraints** — any website's key becomes a CA (iOS CVE-2011-0228 class).
- **Not backtracking during path building** — "no valid chain" for leaves with valid chains
  (OpenSSL 1.0.2 / DST Root X3, September 2021).
- **CN fallback** — accepting a certificate for a host its SAN never named.
- **Ignoring nameConstraints, pathLen, or keyUsage** — delegated authority silently escapes the
  territory or depth it was granted.
- **Failing open on revocation** — accepting certificates their issuer has disowned.
- **Trusting the presented "root"** — a self-signed certificate is real cryptography and empty
  authority.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:17
    - :17 `toContainText` expected `'ready', { timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:18
    - :18 `toBeVisible` expected _no expected value_ _(none)_
- `the Chrome policy card starts closed after its dated rule and keeps the rest of its text` — e2e/claims.spec.ts:56
    - :60 `toHaveCount` expected `1` _(literal)_
    - :61 `toHaveAttribute` expected `'open', /.*/` _(expression)_
    - :64 `toBeVisible` expected _no expected value_ _(none)_
    - :66 `toBeVisible` expected _no expected value_ _(none)_
    - :67 `toContainText` expected `'Locally trusted private PKIs are outside this change'` _(literal)_
    - :71 `toBeHidden` expected _no expected value_ _(none)_
    - :73 `toBeVisible` expected _no expected value_ _(none)_
    - :74 `toBeVisible` expected _no expected value_ _(none)_
    - :75 `toContainText` expected `'non-P-256 issuing CA'` _(literal)_
    - :76 `toContainText` expected `'It cannot predict Q-Day'` _(literal)_
    - :77 `toContainText` expected `'Merkle Tree Certificates'` _(literal)_
    - :78 `toHaveCount` expected `2` _(literal)_
- `keyboard focus follows the path from the first candidate to the ruling` — e2e/claims.spec.ts:81
    - :85 `toHaveCount` expected `2` _(literal)_
    - :87 `expect` expected _no expected value_ _(none)_
    - :89 `expect` expected _no expected value_ _(none)_
    - :91 `toBeVisible` expected _no expected value_ _(none)_
- `the naive builder fails a leaf that has a valid path, and says why` — e2e/claims.spec.ts:99
    - :102 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :107 `expect` expected _no expected value_ _(none)_
    - :108 `expect` expected _no expected value_ _(none)_
    - :109 `expect` expected _no expected value_ _(none)_
    - :110 `expect` expected _no expected value_ _(none)_
    - :111 `toHaveLength` expected `1` _(literal)_
    - :117 `expect` expected _no expected value_ _(none)_
    - :118 `expect` expected _no expected value_ _(none)_
    - :122 `expect` expected _no expected value_ _(none)_
    - :123 `expect` expected _no expected value_ _(none)_
    - :124 `expect` expected _no expected value_ _(none)_
    - :127 `expect` expected _no expected value_ _(none)_
    - :128 `expect` expected _no expected value_ _(none)_
    - :129 `expect` expected _no expected value_ _(none)_
    - :130 `expect` expected _no expected value_ _(none)_
    - :134 `toEqual` expected `{` _(expression)_
    - :141 `toHaveCount` expected `2` _(literal)_
    - :142 `toHaveCount` expected `0` _(literal)_
- `the backtracking builder recovers, and its counter matches its own log` — e2e/claims.spec.ts:145
    - :148 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :152 `expect` expected _no expected value_ _(none)_
    - :153 `expect` expected _no expected value_ _(none)_
    - :154 `expect` expected _no expected value_ _(none)_
    - :155 `expect` expected _no expected value_ _(none)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :160 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :167 `toBe` expected `tags.filter((t) => t === 'VALIDATE').length` _(expression)_
    - :168 `toBe` expected `2` _(literal)_
    - :170 `toEqual` expected `{` _(expression)_
- `both builders see identical cryptography — only the search differs` — e2e/claims.spec.ts:179
    - :182 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :186 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :192 `toEqual` expected `naive.slice(0, naive.length - 1)` _(expression)_
    - :193 `expect` expected _no expected value_ _(none)_
    - :198 `toHaveText` expected `'Verdict: REJECT ✗'` _(literal)_
    - :199 `toContainText` expected `'Fails: nameConstraints (territory).'` _(literal)_
- `the same bytes get four different verdicts from four trust stores, with the signature facts frozen` — e2e/claims.spec.ts:204
    - :216 `toBeVisible` expected _no expected value_ _(none)_
    - :217 `toContainText` expected `'Fails: nameConstraints (territory).'` _(literal)_
    - :218 `toHaveText` expected `'Verdict: ACCEPT ✓'` _(literal)_
    - :219 `toContainText` expected `'Every check passes under this store.'` _(literal)_
    - :220 `toHaveText` expected `FACT` _(expression)_
    - :221 `toHaveText` expected `FACT` _(expression)_
    - :225 `toContainText` expected `'Trust anchor'` _(literal)_
    - :226 `toBeVisible` expected _no expected value_ _(none)_
    - :227 `toBeVisible` expected _no expected value_ _(none)_
    - :228 `toHaveText` expected `FACT` _(expression)_
    - :233 `toHaveText` expected `'Verdict: REJECT ✗'` _(literal)_
    - :234 `toContainText` expected `'Trust anchor'` _(literal)_
    - :235 `toHaveText` expected `FACT` _(expression)_
    - :239 `toBeVisible` expected _no expected value_ _(none)_
    - :240 `toBeVisible` expected _no expected value_ _(none)_
    - :241 `toContainText` expected `'Trust anchor'` _(literal)_
    - :242 `toContainText` expected `'Trust anchor'` _(literal)_
    - :243 `toHaveText` expected `FACT` _(expression)_
    - :244 `toHaveText` expected `FACT` _(expression)_
    - :249 `toHaveText` expected `'Verdict: ACCEPT ✓'` _(literal)_
- `all ten stages: the intended path is graded correct, and every REJECT has flawless signatures` — e2e/claims.spec.ts:285
    - :289 `toHaveCount` expected `10` _(literal)_
    - :295 `toHaveCount` expected `0` _(literal)_
    - :306 `toContainText` expected `'✓ Correct.'` _(literal)_
    - :307 `toContainText` expected `'Signature: valid ✓'` _(literal)_
    - :308 `expect` expected _no expected value_ _(none)_
    - :317 `toContainText` expected `'the cryptography is flawless'` _(literal)_
    - :321 `toEqual` expected `stage.fails` _(expression)_
    - :323 `toBe` expected `stage.verdict === 'REJECT'` _(expression)_
    - :326 `toContainText` expected `'Lesson:'` _(literal)_
    - :327 `toHaveClass` expected `/stage-solved/` _(regex)_
    - :328 `toHaveText` expected _no expected value_ _(none)_
    - :333 `toHaveCount` expected `stage.n < 10 ? 1 : 0` _(expression)_
    - :336 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :342 `toHaveCount` expected `10` _(literal)_
    - :343 `toHaveText` expected `'Solved 10 of 10 stages.'` _(literal)_
    - :347 `toHaveText` expected `'Solved 0 of 10 stages.'` _(literal)_
    - :348 `toHaveCount` expected `0` _(literal)_
- `accepting a chain the validator rejects raises the alarm and names exactly the failed checks` — e2e/claims.spec.ts:351
    - :359 `toContainText` expected `'You accepted a chain the RFC 5280 validator rejects'` _(literal)_
    - :361 `toContainText` expected `'every signature in your chain is genuinely valid'` _(literal)_
    - :362 `toContainText` expected `'Signature: valid ✓'` _(literal)_
    - :363 `toHaveText` expected `'Verdict: REJECT ✗'` _(literal)_
    - :368 `toEqual` expected `await failedChecks(box)` _(expression)_
    - :369 `toEqual` expected `['basicConstraints (CA authority)', 'keyUsage (keyCertSign)']` _(expression)_
    - :372 `toHaveText` expected `'Solved 0 of 10 stages.'` _(literal)_
    - :373 `toHaveCount` expected `0` _(literal)_
    - :374 `toHaveCount` expected `0` _(literal)_
- `right verdict for the wrong reason is not a pass` — e2e/claims.spec.ts:377
    - :386 `toContainText` expected `'Right verdict, wrong reason:'` _(literal)_
    - :387 `toContainText` expected `'you blamed "Hostname (SAN does not match the host)"'` _(literal)_
    - :388 `toContainText` expected `'what actually fails is: basicConstraints (CA authority); keyUsage (keyCertSign)'` _(literal)_
    - :389 `toHaveText` expected `'Solved 0 of 10 stages.'` _(literal)_
    - :394 `toContainText` expected `'pick the failing check from the list'` _(literal)_
    - :395 `toHaveText` expected `'Solved 0 of 10 stages.'` _(literal)_
    - :400 `toContainText` expected `'✓ Correct.'` _(literal)_
    - :401 `toHaveText` expected `'Solved 1 of 10 stages.'` _(literal)_
- `rejecting a valid chain is graded as too strict, not as correct` — e2e/claims.spec.ts:404
    - :412 `toContainText` expected `'Too strict:'` _(literal)_
    - :413 `toContainText` expected `'the validator accepts this path — every check passes'` _(literal)_
    - :414 `toHaveText` expected `'Verdict: ACCEPT ✓'` _(literal)_
    - :415 `toEqual` expected `[]` _(expression)_
    - :416 `toHaveText` expected `'Solved 0 of 10 stages.'` _(literal)_
- `an incomplete path is graded as built, and does not credit the stage` — e2e/claims.spec.ts:419
    - :428 `toContainText` expected `'You were graded on the path exactly as you built it'` _(literal)_
    - :430 `expect` expected _no expected value_ _(none)_
    - :431 `toHaveText` expected `'Solved 0 of 10 stages.'` _(literal)_
- `every failed check links to the certificate field that decided it` — e2e/claims.spec.ts:434
    - :443 `toHaveText` expected _no expected value_ _(none)_
    - :447 `toHaveCount` expected `1` _(literal)_
    - :448 `toContainText` expected `'basicConstraints'` _(literal)_
    - :449 `toContainText` expected `'CA:FALSE'` _(literal)_
    - :457 `toContainText` expected `'subjectAltName'` _(literal)_
    - :458 `toContainText` expected `'www.example.test'` _(literal)_
- `the inspector holds all 19 certificates and decodes the fields the stages turn on` — e2e/claims.spec.ts:463
    - :466 `toHaveCount` expected `19` _(literal)_
    - :473 `toHaveText` expected `name` _(expression)_
    - :478 `expect` expected _no expected value_ _(none)_
    - :481 `expect` expected _no expected value_ _(none)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :488 `expect` expected _no expected value_ _(none)_
    - :491 `toBe` expected `'shop.example.test'` _(literal)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :496 `expect` expected _no expected value_ _(none)_
- `cross-signing is visible in the bytes: one key, two certificates` — e2e/claims.spec.ts:499
    - :503 `toHaveText` expected `'www.example.test (leaf)'` _(literal)_
    - :512 `toHaveLength` expected `2` _(literal)_
    - :513 `expect` expected _no expected value_ _(none)_
    - :514 `expect` expected _no expected value_ _(none)_
    - :515 `expect` expected _no expected value_ _(none)_
- `the DER dump contains exactly as many bytes as its header claims` — e2e/claims.spec.ts:518
    - :523 `toHaveText` expected `name` _(expression)_
    - :527 `toHaveLength` expected `claimed` _(expression)_
    - :528 `toMatch` expected `/^[0-9a-f]{2}( [0-9a-f]{2})*$/` _(regex)_
    - :530 `toBe` expected `'30'` _(literal)_
- `imported chains fail closed on unparseable input` — e2e/claims.spec.ts:536
    - :541 `toContainText` expected `'Input rejected (fail closed)'` _(literal)_
    - :542 `toContainText` expected `'no "-----BEGIN CERTIFICATE-----" blocks found'` _(literal)_
    - :543 `toHaveCount` expected `0` _(literal)_
    - :550 `toContainText` expected `'Input rejected (fail closed)'` _(literal)_
- `the lab's own chain imports to UNKNOWN — never a clean ACCEPT` — e2e/claims.spec.ts:553
    - :558 `toHaveLength` expected `2` _(literal)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :562 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :565 `toContainText` expected `'Signature: valid ✓'` _(literal)_
    - :566 `toHaveText` expected `'Verdict: UNKNOWN — revocation not evaluated'` _(literal)_
    - :567 `toHaveCount` expected `0` _(literal)_
    - :570 `toEqual` expected `[]` _(expression)_
    - :571 `toHaveCount` expected `1` _(literal)_
    - :572 `toHaveCount` expected `1` _(literal)_
    - :573 `toContainText` expected `'no CRL/OCSP fetch'` _(literal)_
- `flipping one base64 character breaks the signature check, exactly as the README promises` — e2e/claims.spec.ts:576
    - :587 `toBe` expected `pem` _(expression)_
    - :591 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :596 `toHaveText` expected `'Signature: INVALID ✗ (a link fails real ECDSA verification)'` _(literal)_
    - :597 `toHaveText` expected `'Verdict: REJECT ✗'` _(literal)_
    - :599 `toBe` expected `true` _(expression)_
    - :600 `toContainText` expected `'does NOT verify'` _(literal)_
    - :602 `toContainText` expected `'No valid path found'` _(literal)_
- `an imported chain is judged for the host and purpose you name, not the one it was made for` — e2e/claims.spec.ts:605
    - :615 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :616 `toContainText` expected `'Signature: valid ✓'` _(literal)_
    - :617 `toHaveText` expected `'Verdict: REJECT ✗'` _(literal)_
    - :618 `toContainText` expected `'No valid path found'` _(literal)_
    - :619 `toEqual` expected `[` _(expression)_
    - :628 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :629 `toContainText` expected `'Signature: valid ✓'` _(literal)_
    - :630 `toEqual` expected `['Trust anchor', 'extendedKeyUsage (clientAuth)']` _(expression)_
    - :635 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :636 `toBeVisible` expected _no expected value_ _(none)_
    - :637 `toEqual` expected `[]` _(expression)_
- `editing any chain input retires the previous verification` — e2e/claims.spec.ts:641
    - :649 `toBeVisible` expected _no expected value_ _(none)_
    - :652 `toHaveCount` expected `0` _(literal)_
    - :653 `toContainText` expected `'Inputs changed'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (23111 bytes)
- `scripts/challenge-mutations.mjs` (18511 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25353 bytes):

```markdown
A real X.509 hierarchy the learner must validate by hand, showing that **finding a chain and
validating a chain are two different problems — and only one of them is about signatures**.
```

Full README: https://github.com/systemslibrarian/crypto-lab-chain-of-trust/blob/HEAD/README.md

---

## Signed Bytes

- **slug**: `crypto-lab-signed-bytes`
- **repo**: https://github.com/systemslibrarian/crypto-lab-signed-bytes
- **live**: https://systemslibrarian.github.io/crypto-lab-signed-bytes/
- **commit_sha**: `1079c1a2d486f46ea88fb5b8d18b261211273cc0` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #c2410c
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Signed Bytes  — _read from index.html_

**Subtitle**: Canonicalization · JCS RFC 8785 · Ed25519 RFC 8032  — _read from index.html_

**Description**: Runs real Ed25519 signatures over JSON byte strings so you can watch two documents that mean the same thing verify differently — and one validly-signed document mean two different things.  — _read from index.html_

**Why it matters**: Every signed API request, webhook, and software manifest is a byte string that some parser turns back into meaning. Real systems have been broken not by forged signatures but by the gap between the bytes that were signed and the meaning a downstream parser recovered.  — _read from index.html_

**Card copy**: A signature covers exact bytes, never what they mean. Sign JSON with real Ed25519, break it with key order, Unicode and duplicate keys, then watch JCS canonicalization fix some cases and refuse others.

**Chips**: Ed25519 · JCS RFC 8785 · Parser Differential · Unicode NFC

**Implements**: Ed25519 `src/crypto/ed25519.ts:16`, SHA-256 `src/core/hash.ts:6`, SHA-512 `src/crypto/ed25519.ts:17`

**Attacks shown**: Signature malleability `README.md:67`

**References**: WebAuthn

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/s13389-012-0027-1` — first seen README.md:144 (2×)
- `10.1145/3319535.3339812` — first seen README.md:147 (2×)
- `10.1504/IJESDF.2010.032333` — first seen README.md:146 (2×)
- `10.17487/RFC8032` — first seen README.md:145 (2×)
- `10.17487/RFC8785` — first seen README.md:143 (2×)
- `10.48550/arXiv.2611.04461` — first seen README.md:148 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:149 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:150 (2×)
- `doi.org/10.1007/s13389-012-0027-1` — first seen README.md:144 (2×)
- `doi.org/10.1145/3319535.3339812` — first seen README.md:147 (2×)
- `doi.org/10.1504/IJESDF.2010.032333` — first seen README.md:146 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:145 (2×)
- `doi.org/10.17487/RFC8785` — first seen README.md:143 (4×)
- `doi.org/10.48550/arXiv.2611.04461` — first seen README.md:148 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:149 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:150 (2×)
- `FIPS 180-4` — first seen README.md:149 (2×)
- `FIPS 186-5` — first seen README.md:150 (3×)
- `RFC 7493` — first seen README.md:72 (9×)
- `RFC 7515` — first seen README.md:92 (1×)
- `RFC 8032` — first seen README.md:5 (14×)
- `RFC 8259` — first seen README.md:5 (10×)
- `RFC 8785` — first seen README.md:5 (35×)
- `RFC 8949` — first seen README.md:70 (4×)
- `rfc8785` — first seen README.md:119 (1×)

**README — What Can Go Wrong**:

```text
- **Fail-closed friction (Stages 1, 2, 4)** — any re-encoding between signing and verifying breaks verification: not an integrity failure, but an availability/interop failure that pushes teams toward dangerous "fixes."
- **Normalization after signing (Stage 2)** — a transport layer that "cleans up" Unicode is indistinguishable from tampering to the verifier. Normalization is only safe as an explicit contract applied on both sides *before* the signature.
- **Parser differentials (Stage 3)** — the signature can be perfectly valid while the verifier and the application recover different meanings. No cryptographic check catches this; only a parser policy (reject duplicates, parse once) does.
- **Semantic loss in numbers (Stage 4)** — `1.0000000000000001` and `1` are different JSON texts but the *same* float64; distinctions your protocol cares about can be destroyed before any signature is involved. JCS gives each distinct finite binary64 value its own canonical spelling, with one exception: both negative and positive zero serialize to `0` (RFC 8785 Appendix B).
- **Boundary complacency (Stage 5)** — signing a canonical form means whitespace, key order, and number spelling become unauthenticated byte surfaces. Harmless to a JSON application, but any consumer that assigns meaning to raw bytes (content hashes, audit logs, dedup) now disagrees with your verifier.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (14031 bytes)
- `scripts/challenge-mutations.mjs` (9068 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20336 bytes):

```markdown
## What It Is

**Signed Bytes** is an interactive browser demo of Ed25519 signatures (RFC 8032, via `@noble/ed25519` with strict `zip215: false` verification) over JSON documents, built to teach one idea: **you cannot sign an object — you sign a representation.** Every layer that re-encodes a message between signing and verifying (key reordering, Unicode normalization, number re-serialization, duplicate-key parsing) is an opportunity for the bytes to change while the meaning doesn't, or for the meaning to change while the bytes don't. The demo pairs the signature with the JSON Canonicalization Scheme (JCS, RFC 8785) — implemented by hand so every rule is inspectable — plus a hand-rolled strict RFC 8259 parser with a configurable duplicate-key policy, the browser's real UTS #15 NFC/NFD normalizer, and SHA-256 digests for the byte-diff views.

The UI's core contract is **verdict separation**: the raw cryptographic result ("Signature: valid/invalid") and the security verdict ("OK / FAIL-CLOSED / ALARM") are separate, independently computed indicators. Color tracks system integrity, never the boolean — the centerpiece stage shows a *genuinely valid* signature next to a *red ALARM*, because two conforming parsers recover two different meanings from the same signed bytes.

In the **Challenge**, students write Python programs that build such documents themselves: one with other bytes and the same meaning, and one with a valid signature and two meanings. They measure how often their programs win against fresh keys and documents.

Everything cryptographic is real and runs in the browser; keys are generated per page load and never persisted. **This is a teaching demo, not production crypto.** It does not prove anything about key management, transport security, or the security of Ed25519 itself.
```

Full README: https://github.com/systemslibrarian/crypto-lab-signed-bytes/blob/HEAD/README.md

---

## Credential Veil

- **slug**: `crypto-lab-credential-veil`
- **repo**: https://github.com/systemslibrarian/crypto-lab-credential-veil
- **live**: https://systemslibrarian.github.io/crypto-lab-credential-veil/
- **commit_sha**: `d20c77716247c8e84492bfc0813d73fd82d1b9ec` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PRIVACY | ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: #7e22ce
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Credential Veil  — _read from index.html_

**Subtitle**: Anonymous credentials · BBS selective disclosure  — _read from index.html_

**Description**: Signs one six-field credential with BBS over BLS12-381, then lets you reveal any subset of fields — or just prove you're at least 18 — while the verifier checks a proof that never contains the signature or the hidden fields.  — _read from index.html_

**Why it matters**: Hand over a whole signed document and the verifier receives every field. Showing the same signature again can link those presentations. BBS lets an issuer sign once and lets the holder make a fresh proof while revealing only the fields they choose.  — _read from index.html_

**Card copy**: BBS selective disclosure over BLS12-381, checked against draft-14 vectors. Reveal chosen fields, compare presentation linkability, and explore a 15-bit birth-date range proof for the age-18 threshold.

**Chips**: BBS · Selective Disclosure · Unlinkability · Range Proof

**Implements**: BBS signatures `src/bbs/bbs.ts:151`, BLS12-381 `src/bbs/ciphersuite.ts:152`, Ed25519 `src/baseline/ed25519.ts:29`, Hash-to-curve `src/bbs/generators.ts:18`, Pairing `src/bbs/ciphersuite.ts:152`, Pedersen commitment `src/predicate/ageProof.ts:127`, SHA-256 `src/bbs/ciphersuite.ts:91`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/bbs/ciphersuite.ts:120`, Fiat-Shamir `src/predicate/ageProof.ts:6`, Sigma protocol `src/predicate/ageProof.ts:11`

**References**: BBS+, Bulletproofs, EC point arithmetic, Private information retrieval, RSA, SHAKE, Schnorr, Schnorr identification, Shamir secret sharing, Sigma protocol

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-46766-1_9` — first seen README.md:142 (2×)
- `10.1007/978-3-031-30589-4_24` — first seen README.md:137 (2×)
- `10.1007/978-3-032-19567-8_1` — first seen README.md:144 (2×)
- `10.1007/978-3-642-00468-1_27` — first seen README.md:143 (2×)
- `10.1007/978-981-95-5119-4_13` — first seen README.md:138 (2×)
- `10.17487/RFC8032` — first seen README.md:135 (2×)
- `10.17487/RFC9380` — first seen README.md:139 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:141 (2×)
- `ASIACRYPT 2025` — first seen README.md:123 (4×)
- `CRYPTO ’91` — first seen README.md:142 (2×)
- `doi.org/10.1007/3-540-46766-1_9` — first seen README.md:142 (2×)
- `doi.org/10.1007/978-3-031-30589-4_24` — first seen README.md:137 (2×)
- `doi.org/10.1007/978-3-032-19567-8_1` — first seen README.md:144 (2×)
- `doi.org/10.1007/978-3-642-00468-1_27` — first seen README.md:143 (2×)
- `doi.org/10.1007/978-981-95-5119-4_13` — first seen README.md:138 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:135 (2×)
- `doi.org/10.17487/RFC9380` — first seen README.md:139 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:141 (2×)
- `draft-14-sha256-20` — first seen README.md:127 (1×)
- `draft-irtf-cfrg-bbs-signatures-12` — first seen src/bbs/ciphersuite.ts:2 (1×)
- `draft-irtf-cfrg-bbs-signatures-13` — first seen src/bbs/bbs.ts:2 (1×)
- `draft-irtf-cfrg-bbs-signatures-14` — first seen README.md:7 (10×)
- `draft-irtf-cfrg-bbs-signatures-16` — first seen README.md:20 (6×)
- `eprint.iacr.org/2025/1093` — first seen README.md:123 (2×)
- `eprint.iacr.org/2025/1973` — first seen README.md:123 (2×)
- `EUROCRYPT 2023` — first seen README.md:137 (2×)
- `EUROCRYPT 2026` — first seen README.md:123 (2×)
- `FIPS 180-4` — first seen README.md:141 (2×)
- `RFC 8032` — first seen README.md:135 (2×)
- `RFC 9380` — first seen README.md:139 (2×)
- `rfc9901` — first seen README.md:7 (2×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Honest scope: this is a teaching demo, not production crypto. The BBS signatures, proofs, pairings, Ed25519 baseline and the custom age range-proof on this page are all real and run in your browser. The BBS core is checked against publisher fixtures; the custom age proof has separate teaching tests. The credential data, issuer, and wallet are stage props: keys live only in this tab's memory. What this page does not prove: that a real deployment is private. Identifying disclosures, distinctive headers or issuer keys, revocation handles, and network metadata can still enable tracking, including by colluding issuers and verifiers.
- _(scope-note, index.html)_ The tradeoff, stated plainly: showing the verifier your index (#17) at every presentation restores exactly the correlation handle the BBS proof removed. Cryptographic accumulators can prove "my bit is 0" in zero knowledge, repairing this — that machinery is out of scope here and the tension is not solved by the status list you just used.
- _(scope-note, index.html)_ On the name: this lab implements the scheme in draft-irtf-cfrg-bbs-signatures, which the draft calls plain BBS — its signature is the pair (A, e). BBS+ is a distinct scheme: the Au–Susilo–Mu variant (Constant-Size Dynamic k-TAA, SCN 2006), whose signature carries an extra blinding scalar, (A, e, s). The two are often conflated; this page means the former throughout.

**README — What Can Go Wrong**:

```text
- **Reveal something identifying and unlinkability is gone** — cryptographic unlinkability cannot survive revealing your name at two verifiers.
- **The header/presentation-header carry context** — a unique presentation header chosen by a verifier is itself a tag; the draft discusses this tradeoff.
- **Revocation checks can re-link presentations** — any stable checkable handle (status-list index) is a correlation handle. ZK accumulator membership repairs this at real cost.
- **Collusion using identifying context** — standard BBS proof values remain protected against colluding issuers and verifiers. But those parties can match revealed identifiers, distinctive headers or per-holder issuer keys against issuance records. Protecting the proof value does not hide those accompanying values.
- **Bad randomness in proof generation** — BBS proof security leans on fresh uniform scalars per presentation; a repeated blinding scalar can leak hidden messages.
```

**Claims tested** (e2e/claims.spec.ts, 7 test(s)):

- `the current BBS baseline and its limits are visible with immutable source links` — e2e/claims.spec.ts:5
    - :8 `toBeVisible` expected _no expected value_ _(none)_
    - :9 `toContainText` expected `'BBS SHA-256 baseline'` _(literal)_
    - :10 `toContainText` expected `'work in progress'` _(literal)_
    - :11 `toContainText` expected `'do not validate this lab’s custom age proof'` _(literal)_
    - :12 `toHaveAttribute` expected `'href', provenance.reference.url` _(expression)_
    - :13 `toHaveAttribute` expected `'href',` _(expression)_
    - :15 `toBe` expected `false` _(expression)_
    - :17 `toBeVisible` expected _no expected value_ _(none)_
    - :18 `toContainText` expected `'zero signed messages'` _(literal)_
    - :19 `toContainText` expected `'still binds the issuer key and header'` _(literal)_
    - :20 `toContainText` expected `'not a final standard'` _(literal)_
    - :21 `toHaveAttribute` expected `'href', 'https://datatracker.ietf.org/doc/draft-irtf-cfrg-bbs-signatures/14/'` _(expression)_
    - :118 `toBeVisible` expected `{` _(expression)_
    - :126 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :127 `toContainText` expected `'Ready.'` _(literal)_
    - :134 `expect` expected _no expected value_ _(none)_
- `exhibit 1 hands over every field and a reusable signature, and says so` — e2e/claims.spec.ts:148
    - :152 `toHaveAttribute` expected `'href', /rfc9901/` _(expression)_
    - :153 `toHaveAttribute` expected `'href', /MobileDLGuidelines/` _(expression)_
    - :154 `toContainText` expected `'proves knowledge of that issuer signature'` _(literal)_
    - :155 `toBeVisible` expected _no expected value_ _(none)_
    - :158 `toHaveCount` expected `FIELD_COUNT` _(expression)_
    - :159 `toHaveCount` expected `FIELD_COUNT` _(expression)_
    - :162 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :166 `toHaveLength` expected `FIELD_COUNT` _(expression)_
    - :168 `expect` expected _no expected value_ _(none)_
    - :172 `toMatch` expected `/^[0-9a-f]{128}$/` _(regex)_
    - :173 `toHaveAttribute` expected _no expected value_ _(none)_
    - :179 `toContainText` expected _no expected value_ _(none)_
    - :183 `toHaveClass` expected `/indicator-alarm/` _(regex)_
    - :184 `toContainText` expected `'PRIVACY BROKEN'` _(literal)_
    - :185 `toContainText` expected `'all six fields plus a reusable signature'` _(literal)_
    - :186 `toContainText` expected `'this whole-document presentation'` _(literal)_
    - :187 `toContainText` expected _no expected value_ _(none)_
- `exhibit 2 reveals exactly what was checked, and never the signature` — e2e/claims.spec.ts:194
    - :205 `toHaveLength` expected `keys.length` _(expression)_
    - :207 `expect` expected _no expected value_ _(none)_
    - :214 `toBe` expected `FIELD_COUNT - keys.length` _(expression)_
    - :218 `toBe` expected `keys.length` _(expression)_
    - :219 `expect` expected _no expected value_ _(none)_
    - :225 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :226 `toBe` expected `declared` _(expression)_
    - :229 `expect` expected _no expected value_ _(none)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :231 `expect` expected _no expected value_ _(none)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :242 `toContainText` expected `'BBS proof verifies: true'` _(literal)_
    - :243 `toHaveClass` expected `/indicator-ok/` _(regex)_
    - :244 `toContainText` expected `'ACCEPT'` _(literal)_
    - :248 `toBeChecked` expected _no expected value_ _(none)_
    - :259 `toContainText` expected _no expected value_ _(none)_
    - :262 `toHaveCount` expected `0` _(literal)_
    - :263 `toContainText` expected `'The other ${FIELD_COUNT} fields: absent'` _(expression)_
    - :264 `toHaveClass` expected `/indicator-ok/` _(regex)_
    - :266 `toBeDisabled` expected _no expected value_ _(none)_
    - :267 `toHaveText` expected `'Nothing revealed — no disclosed value to lie about'` _(literal)_
- `exhibit 2 steps through the real artifacts, then rejects a tampered value` — e2e/claims.spec.ts:270
    - :280 `toHaveCount` expected `i + 1, { timeout: 120_000 }` _(expression)_
    - :282 `toBe` expected `'Next step (${i + 2} of 4)'` _(expression)_
    - :283 `toBe` expected `'Step through the mechanism (again)'` _(literal)_
    - :286 `toHaveCount` expected `1` _(literal)_
    - :293 `expect` expected _no expected value_ _(none)_
    - :295 `expect` expected _no expected value_ _(none)_
    - :296 `toBe` expected `true` _(expression)_
    - :299 `expect` expected _no expected value_ _(none)_
    - :300 `toBe` expected `FIELD_COUNT - 1` _(expression)_
    - :301 `toBe` expected `1` _(literal)_
    - :305 `expect` expected _no expected value_ _(none)_
    - :306 `toBe` expected `true` _(expression)_
    - :307 `toBe` expected `step3?.[1]` _(expression)_
    - :308 `expect` expected _no expected value_ _(none)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :315 `toBeVisible` expected _no expected value_ _(none)_
    - :318 `toBeEnabled` expected _no expected value_ _(none)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :321 `toBe` expected `CRED_VALUES.class` _(expression)_
    - :325 `toContainText` expected _no expected value_ _(none)_
    - :329 `toHaveClass` expected `/indicator-ok/` _(regex)_
    - :330 `toContainText` expected `'REJECT'` _(literal)_
    - :331 `toContainText` expected `'you changed a revealed value (class) after proving'` _(literal)_
    - :332 `toContainText` expected `'FORGERY ACCEPTED'` _(literal)_
    - :336 `toContainText` expected `'BBS proof verifies: true.'` _(literal)_
    - :337 `toContainText` expected _no expected value_ _(none)_
- `exhibit 3 measures the overlap it claims, both ways round` — e2e/claims.spec.ts:344
    - :351 `toHaveLength` expected `3` _(literal)_
    - :353 `toBe` expected `3` _(literal)_
    - :354 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :357 `expect` expected _no expected value_ _(none)_
    - :361 `toBe` expected `sharedWindowTotal(bbsHexes)` _(expression)_
    - :362 `toBe` expected `0` _(literal)_
    - :364 `toHaveCount` expected `0` _(literal)_
    - :368 `toBe` expected `1` _(literal)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :371 `toHaveClass` expected `/indicator-warn/` _(regex)_
    - :372 `toContainText` expected `'NO SHARED 8-BYTE RUNS OBSERVED'` _(literal)_
    - :373 `toContainText` expected `'does not prove or disprove unlinkability'` _(literal)_
    - :374 `toContainText` expected `'Class = ${CRED_VALUES.class}'` _(expression)_
    - :375 `toContainText` expected _no expected value_ _(none)_
    - :381 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :386 `toHaveLength` expected `3` _(literal)_
    - :387 `toBe` expected `1` _(literal)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :392 `toBe` expected `sharedWindowTotal(edHexes)` _(expression)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :394 `expect` expected _no expected value_ _(none)_
    - :396 `toBe` expected `100` _(literal)_
    - :397 `toHaveCount` expected `3` _(literal)_
    - :400 `toHaveClass` expected `/indicator-alarm/` _(regex)_
    - :401 `toContainText` expected `'LINKABLE'` _(literal)_
    - :403 `toBe` expected _no expected value_ _(none)_
- `exhibit 4 proves the predicate, refuses to lie, and rejects the forgery` — e2e/claims.spec.ts:410
    - :417 `toContainText` expected _no expected value_ _(none)_
    - :421 `toHaveClass` expected `/indicator-ok/` _(regex)_
    - :422 `toContainText` expected `'keeps the exact birth date hidden'` _(literal)_
    - :429 `expect` expected _no expected value_ _(none)_
    - :430 `toBe` expected `32767` _(literal)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :432 `toBe` expected `stated` _(expression)_
    - :433 `toBe` expected `new Date().getUTCFullYear() - 18` _(expression)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :442 `expect` expected _no expected value_ _(none)_
    - :445 `toMatch` expected `/^[0-9a-f]{96}$/` _(regex)_
    - :447 `expect` expected _no expected value_ _(none)_
    - :451 `toContainText` expected `'RangeError', { timeout: 300_000 }` _(expression)_
    - :452 `toContainText` expected _no expected value_ _(none)_
    - :456 `toHaveClass` expected `/indicator-ok/` _(regex)_
    - :457 `toContainText` expected `'NO PROOF EXISTS'` _(literal)_
    - :458 `toContainText` expected `'The prover should have refused'` _(literal)_
    - :462 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :466 `toContainText` expected _no expected value_ _(none)_
    - :469 `toContainText` expected _no expected value_ _(none)_
    - :473 `toHaveClass` expected `/indicator-ok/` _(regex)_
    - :474 `toContainText` expected `'REJECT'` _(literal)_
    - :475 `toContainText` expected `'FORGERY ACCEPTED'` _(literal)_
    - :478 `expect` expected _no expected value_ _(none)_
- `exhibit 5 binds the status index and reads its verdict off the published bit` — e2e/claims.spec.ts:483
    - :496 `toBeVisible` expected _no expected value_ _(none)_
    - :501 `toHaveLength` expected `STATUS_LIST_SIZE` _(expression)_
    - :502 `toHaveLength` expected `1` _(literal)_
    - :503 `toHaveLength` expected `STATUS_LIST_SIZE - 1` _(expression)_
    - :504 `toBe` expected `'1'` _(literal)_
    - :505 `toHaveCount` expected `1` _(literal)_
    - :506 `toHaveClass` expected `/bit-revoked/` _(regex)_
    - :507 `toHaveAttribute` expected _no expected value_ _(none)_
    - :511 `toContainText` expected _no expected value_ _(none)_
    - :514 `toHaveText` expected `'Reinstate credential #${CRED_INDEX}'` _(expression)_
    - :521 `expect` expected _no expected value_ _(none)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :524 `toBe` expected `CRED_INDEX` _(expression)_
    - :525 `expect` expected _no expected value_ _(none)_
    - :527 `expect` expected _no expected value_ _(none)_
    - :528 `toHaveClass` expected `/bit-checked/` _(regex)_
    - :529 `toHaveCount` expected `1` _(literal)_
    - :532 `toHaveClass` expected `/indicator-alarm/` _(regex)_
    - :533 `toContainText` expected `'REJECT — proof valid, credential revoked'` _(literal)_
    - :534 `toContainText` expected `'The verdict came from bit #${CRED_INDEX}'` _(expression)_
    - :538 `toContainText` expected _no expected value_ _(none)_
    - :541 `toHaveText` expected `'Revoke credential #${CRED_INDEX}'` _(expression)_
    - :546 `toHaveLength` expected `0` _(literal)_
    - :547 `toBe` expected `'0'` _(literal)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :554 `toHaveClass` expected `/indicator-warn/` _(regex)_
    - :555 `toContainText` expected `'ACCEPT, at a price'` _(literal)_
    - :556 `toContainText` expected `'the verifier now holds your stable index'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 19484 bytes):

```markdown
Explore **BBS selective disclosure** over BLS12-381 in the browser. The age exercise checks a predicate over the hidden birth date without revealing it or the issuer signature. Fresh proof values support unlinkability at the proof layer. Revealed fields and context can still link presentations.
```

Full README: https://github.com/systemslibrarian/crypto-lab-credential-veil/blob/HEAD/README.md

---

## MuSig Gate

- **slug**: `crypto-lab-musig-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-musig-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-musig-gate/
- **commit_sha**: `70034ed0f867e3618566e45a8054028358fee64d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PROTOCOLS | MPC & THRESHOLD  ·  **level**: intermediate  ·  **--accent**: #d67a4a
- **MISSING FIELDS**: claims, verification

**Name (H1)**: MuSig Gate  — _read from index.html_

**Subtitle**: MuSig2 · BIP-327  — _read from index.html_

**Description**: Step through the real two-round MuSig2 protocol — n public keys collapsing into one, n nonce pairs into one nonce, n partial signatures into one — then watch a plain BIP-340 verifier accept the result, and try to break both the key and nonce aggregation yourself.  — _read from index.html_

**Why it matters**: A multisig wallet normally announces itself: more keys, more signatures, more fees, and a public record of exactly how your group is organised. MuSig2 makes an n-of-n group indistinguishable from one person. The two things that make it safe — key-aggregation coefficients and a second nonce — are each the fix for an attack that broke a real, plausible-looking predecessor.  — _read from index.html_

**Card copy**: Several signers merge their public keys and nonces into one, producing a single Schnorr signature that looks like a lone signer's, plus three live forgeries that BIP-327 defeats.

**Chips**: MuSig2 · BIP-327 · secp256k1 · Wagner & ROS

**Implements**: EC point arithmetic `src/musig/toycurve.ts:53`, Schnorr `src/musig/bip340.ts:14`, secp256k1 `src/musig/field.ts:18`, SHA-256 `src/musig/field.ts:178`

**Attacks shown**: Discrete log `src/ui/roguePanel.ts:65`, Key recovery `README.md:104`, Nonce reuse `README.md:104`, Side-channel (unspecified) `src/ui/sessionPanel.ts:983`, Timing side-channel `src/ui/vectorsPanel.ts:131`

**Comment-only (named in code comments, not executed)**: FROST `src/musig/session.ts:344`, Pairing `src/musig/sign.ts:311`

**References**: BLS signatures, FROST, Pairing

**Standards body**: NIST, SECG

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-45708-9_19` — first seen README.md:146 (2×)
- `10.1007/978-3-030-84242-0_8` — first seen README.md:143 (2×)
- `10.1007/978-3-540-72540-4_13` — first seen README.md:142 (2×)
- `10.1007/bf00196725` — first seen README.md:140 (2×)
- `10.1007/s00145-022-09436-0` — first seen README.md:147 (2×)
- `10.1007/s10623-019-00608-x` — first seen README.md:141 (2×)
- `10.1109/sp.2019.00050` — first seen README.md:145 (2×)
- `10.1145/3372297.3417236` — first seen README.md:144 (2×)
- `CRYPTO 2002` — first seen README.md:146 (2×)
- `CRYPTO 2021` — first seen README.md:143 (2×)
- `doi.org/10.1007/3-540-45708-9_19` — first seen README.md:146 (2×)
- `doi.org/10.1007/978-3-030-84242-0_8` — first seen README.md:143 (3×)
- `doi.org/10.1007/978-3-540-72540-4_13` — first seen README.md:142 (2×)
- `doi.org/10.1007/bf00196725` — first seen README.md:140 (2×)
- `doi.org/10.1007/s00145-022-09436-0` — first seen README.md:147 (2×)
- `doi.org/10.1007/s10623-019-00608-x` — first seen README.md:141 (3×)
- `doi.org/10.1109/sp.2019.00050` — first seen README.md:145 (2×)
- `doi.org/10.1145/3372297.3417236` — first seen README.md:144 (2×)
- `eprint.iacr.org/2018/417` — first seen README.md:118 (1×)
- `eprint.iacr.org/2020/945` — first seen README.md:118 (1×)
- `EUROCRYPT 2007` — first seen README.md:142 (2×)
- `RFC 6979` — first seen README.md:144 (2×)

**README — What Can Go Wrong**:

```text
- **Rogue keys.** Aggregating by plain summation lets the last signer to publish own the group key outright. Demonstrated end to end in exhibit 3; prevented by the key-aggregation coefficients.
- **A single nonce per signer.** Makes the aggregate nonce, and therefore the challenge, a value the last signer chooses — and that is enough to forge. Exhibit 4 runs both known routes for real: **Wagner's generalised-birthday algorithm** ([Drijvers et al., IEEE S&P 2019](https://eprint.iacr.org/2018/417)) over four sessions at reduced challenge width, and the polynomial-time **ROS attack** ([Benhamouda et al., 2020](https://eprint.iacr.org/2020/945)) over 256 sessions at the real 256-bit width with no reduction whatsoever. Each is then re-run against two nonces and fails.
- **Nonce reuse.** Signing two different messages with the same secret nonce reveals the private key. `sign()` here zeroes the secret nonce as it consumes it, so a second call fails loudly instead of leaking. The key-recovery algebra itself is demonstrated in [crypto-lab-schnorr-forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/).
- **Key-list order.** `KeyAgg` is order-dependent — the same keys in a different order give a different aggregate key, and a group that disagrees on order derives different keys and cannot sign. BIP-327 defines `KeySort` for exactly this; the toggle in exhibit 1 makes the difference visible.
- **Malformed contributions.** Keys off the curve, keys with `x ≥ p`, nonces with a bad prefix byte, partial signatures `≥ n`, aggregate nonces that are not points. All fail closed, and all name the offending party — the spec insists a bad contribution be attributable, not merely fatal.
- **Legitimate degenerate cases.** An aggregate nonce half can cancel to the point at infinity (serialized as 33 zero bytes), and `R_1 + b·R_2` can itself be infinity, which the spec handles with a defined `R = G` fallback. Both are implemented and covered by vectors rather than crashed on.
- **A missing signer.** n-of-n means the absent signer's `e·a_i·d_i` term is simply not in `Σ s_i`, so verification fails. This is a property, not a bug — but it is a real operational risk if you wanted a quorum.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (13848 bytes)
- `scripts/challenge-mutations.mjs` (9142 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 44513 bytes):

```markdown
**MuSig2 · BIP-327** — n signers aggregate their public keys into one key and their nonces into one nonce, producing a single Schnorr signature indistinguishable from a lone signer's.
```

Full README: https://github.com/systemslibrarian/crypto-lab-musig-gate/blob/HEAD/README.md

---

## Token Tell

- **slug**: `crypto-lab-token-tell`
- **repo**: https://github.com/systemslibrarian/crypto-lab-token-tell
- **live**: https://systemslibrarian.github.io/crypto-lab-token-tell/
- **commit_sha**: `290794a84ad92b01fa20a9aa837d77eb57f061b9` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | STEGANOGRAPHY  ·  **level**: intermediate  ·  **--accent**: #b6a4ff

**Name (H1)**: Token Tell  — _read from index.html_

**Subtitle**: SynthID-Text · C2PA · watermark vs. signature  — _read from index.html_

**Description**: Runs the real keyed g-value detector over watermarked text, then signs the same words with ECDSA P-256, so you can watch one kind of evidence vanish when the key changes and the other stay binary when a byte does.  — _read from index.html_

**Why it matters**: Schools, courts and newsrooms are being sold "AI detectors" that promise to tell them what a machine wrote. A watermark detector answers a much narrower question, and knowing which question was answered is the difference between evidence and an accusation.  — _read from index.html_

**Card copy**: Run the real SynthID-Text keyed watermark detector on watermarked text, then sign the same words with ECDSA P-256. Change only the key and the statistical evidence vanishes; change one byte and the signature fails outright.

**Chips**: SynthID-Text · Tournament Sampling · ECDSA P-256 · C2PA Manifest

**Implements**: ECDSA `src/c2pa/sign.ts:25`, P-256 `src/c2pa/sign.ts:25`, SHA-256 `src/c2pa/manifest.ts:97`

**Attacks shown**: Brute force `verification/claims.mjs:867`

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1038/s41586-024-08025-4` — first seen README.md:389 (3×)
- `10.1109/trustcom66490.2025.00109` — first seen README.md:393 (2×)
- `10.48550/arXiv.2306.04634` — first seen README.md:392 (3×)
- `10.48550/arXiv.2402.19361` — first seen README.md:394 (2×)
- `10.48550/arXiv.2603.03410` — first seen README.md:390 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:396 (2×)
- `doi.org/10.1038/s41586-024-08025-4` — first seen README.md:389 (2×)
- `doi.org/10.1080/01621459.1927.10502953` — first seen verification/claims.mjs:143 (1×)
- `doi.org/10.1093/oxfordjournals.aje.a112510` — first seen verification/claims.mjs:153 (1×)
- `doi.org/10.1109/trustcom66490.2025.00109` — first seen README.md:393 (2×)
- `doi.org/10.48550/arXiv.2306.04634` — first seen README.md:392 (2×)
- `doi.org/10.48550/arXiv.2402.19361` — first seen README.md:394 (2×)
- `doi.org/10.48550/arXiv.2603.03410` — first seen README.md:390 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:396 (2×)
- `eprint.iacr.org/2023/763` — first seen README.md:391 (2×)
- `eprint.iacr.org/2026/804` — first seen README.md:395 (2×)
- `FIPS 186-5` — first seen README.md:396 (2×)

**Stated limitations (page)**:

- _(caveat, tools/make-social-image.mjs)_ A watermark is not a signature. This is evidence about one watermark key. It does not establish authorship and does not prove that text is AI-generated.

**README — What Can Go Wrong**:

```text
- **Reading a score as an accusation.** A positive score is evidence about a watermark
  configuration. It says nothing about who wrote the text, whether it is true, or whether
  some other model produced it.
- **Reading a negative as exoneration.** Unmarked text, another vendor's mark, and a
  thoroughly rewritten marked text all look the same to this detector.
- **Assuming a configuration is a key.** Two published implementations of this scheme,
  given the same keys and text, do not read each other's marks. The lab measures it.
- **Trusting a threshold from elsewhere.** Every threshold here was measured on this
  configuration, this model and a corpus of 48 texts per class. None generalises.
- **Taking a signature for a fact-check.** Act VI signs a false statement with a real key,
  and it verifies.
- **Mistaking the short route for the whole argument.** Demo is a presentation order over
  the same evidence, not a lighter claim. The panels it hides are where the numbers are
  checked, and the demo says so on the page and offers the way through.
```

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `the Hero scores the committed sample to the reference value` — e2e/claims.spec.ts:87
    - :91 `toBeCloseTo` expected `REFERENCE.watermarkedScore, 4` _(expression)_
    - :101 `toBe` expected `REFERENCE.watermarkedGSum` _(expression)_
    - :102 `toBeCloseTo` expected `Number(score), 4` _(expression)_
- `the position counts sum to the whole` — e2e/claims.spec.ts:105
    - :120 `toBe` expected `candidates` _(expression)_
    - :121 `toBe` expected `tokens - 4` _(expression)_
    - :122 `toBe` expected `scored * depth` _(expression)_
    - :124 `toBe` expected `REFERENCE.watermarkedCandidates` _(expression)_
    - :125 `toBe` expected `REFERENCE.watermarkedScored` _(expression)_
    - :126 `toBe` expected `REFERENCE.depth` _(expression)_
- `the same bytes under a wrong key lose the evidence, and the control never had it` — e2e/claims.spec.ts:129
    - :140 `toBeCloseTo` expected `REFERENCE.watermarkedScore, 4` _(expression)_
    - :141 `toBeCloseTo` expected `REFERENCE.controlScore, 4` _(expression)_
    - :143 `expect` expected _no expected value_ _(none)_
    - :145 `expect` expected _no expected value_ _(none)_
    - :151 `toContainText` expected `'Evidence for this key'` _(literal)_
    - :152 `toContainText` expected `'No evidence for this key'` _(literal)_
    - :153 `toContainText` expected `'No evidence for this key'` _(literal)_
    - :154 `expect` expected _no expected value_ _(none)_
- `the three Hero inputs hash as the page says they do` — e2e/claims.spec.ts:158
    - :161 `toHaveCount` expected `3` _(literal)_
    - :165 `toBe` expected `values[1]` _(expression)_
    - :166 `toBe` expected `values[2]` _(expression)_
    - :167 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :172 `expect` expected _no expected value_ _(none)_
    - :174 `expect` expected _no expected value_ _(none)_
- `the summary cards kept the whole calculation trail rather than dropping it` — e2e/claims.spec.ts:178
    - :184 `toHaveCount` expected `0` _(literal)_
    - :188 `toHaveCount` expected `1` _(literal)_
    - :190 `expect` expected _no expected value_ _(none)_
    - :194 `toContainText` expected `'Threshold source:'` _(literal)_
    - :195 `toContainText` expected `'unwatermarked texts'` _(literal)_
    - :202 `toHaveCount` expected `1` _(literal)_
    - :204 `toEqual` expected `CALCULATION_TERMS` _(expression)_
- `the detector retires a verdict when the text changes, and a no-op does not` — e2e/claims.spec.ts:207
    - :212 `toBeVisible` expected _no expected value_ _(none)_
    - :217 `toHaveCount` expected `0` _(literal)_
    - :218 `toBeVisible` expected _no expected value_ _(none)_
    - :222 `toHaveCount` expected `1` _(literal)_
    - :223 `toContainText` expected `'retired'` _(literal)_
    - :224 `toHaveCount` expected `0` _(literal)_
    - :228 `toHaveCount` expected `0` _(literal)_
    - :229 `toBeVisible` expected _no expected value_ _(none)_
- `a tied calibration cutoff and a single scored position are identified` — e2e/claims.spec.ts:232
    - :237 `toBe` expected `'100'` _(literal)_
    - :238 `toBe` expected `'1'` _(literal)_
    - :239 `toContainText` expected `'Above cutoff, limited evidence'` _(literal)_
    - :240 `toContainText` expected `'p = 0.428'` _(literal)_
    - :241 `toContainText` expected `'2 of 48 unwatermarked texts at 100 tokens met or exceeded this cutoff (4.2%)'` _(literal)_
- `a short text is refused a score rather than given a meaningless one` — e2e/claims.spec.ts:244
    - :249 `toContainText` expected `'No score'` _(literal)_
    - :250 `toBe` expected `'n/a'` _(literal)_
- `the two constructions disagree on the same bytes and the same keys` — e2e/claims.spec.ts:253
    - :259 `toBeVisible` expected _no expected value_ _(none)_
    - :260 `toHaveCount` expected `1` _(literal)_
    - :261 `toBe` expected `'identical bytes in both rows'` _(literal)_
    - :262 `toBe` expected `'identical in both rows'` _(literal)_
    - :268 `toBe` expected `2` _(literal)_
    - :270 `toBeCloseTo` expected `REFERENCE.watermarkedScore, 3` _(expression)_
    - :271 `expect` expected _no expected value_ _(none)_
- `the cross-implementation panel is hidden by the short route, not deleted from it` — e2e/claims.spec.ts:274
    - :282 `toHaveCount` expected `1` _(literal)_
    - :283 `toBeHidden` expected _no expected value_ _(none)_
    - :284 `toBe` expected `'identical bytes in both rows'` _(literal)_
    - :285 `toHaveCount` expected `0` _(literal)_
    - :286 `toHaveCount` expected `0` _(literal)_
- `the attack sweep reports every run, including any that survive` — e2e/claims.spec.ts:289
    - :293 `toContainText` expected `'Sweep complete', {` _(expression)_
    - :298 `toBeCloseTo` expected `REFERENCE.watermarkedScore, 3` _(expression)_
    - :307 `toHaveCount` expected `5 * (1 + 5 + 5)` _(expression)_
    - :312 `toBeCloseTo` expected `Number(cells[5]) - baseline, 3` _(expression)_
- `the pinned paraphrase result is reported as measured, not as expected` — e2e/claims.spec.ts:315
    - :324 `toHaveCount` expected `7` _(literal)_
    - :331 `toBeCloseTo` expected `after - before, 3` _(expression)_
    - :335 `toBe` expected `after >= threshold ? 'above threshold' : 'below threshold'` _(expression)_
- `signing, tampering and stripping report three different outcomes` — e2e/claims.spec.ts:338
    - :344 `toContainText` expected `'Verification passed'` _(literal)_
    - :346 `toBe` expected `'yes'` _(literal)_
    - :347 `toBe` expected `'yes'` _(literal)_
    - :351 `toContainText` expected `'Verification failed'` _(literal)_
    - :353 `toBe` expected `'yes'` _(literal)_
    - :354 `toBe` expected `'no'` _(literal)_
    - :358 `toContainText` expected `'No manifest'` _(literal)_
    - :359 `toBe` expected `'no'` _(literal)_
    - :383 `toHaveText` expected `expected` _(expression)_
- `a plainly false statement verifies, and the page says what that means` — e2e/claims.spec.ts:386
    - :390 `toContainText` expected `'Verification passed'` _(literal)_
    - :392 `toContainText` expected `'does not prove that the claim'` _(literal)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :398 `toHaveText` expected _no expected value_ _(none)_
- `the comparison table carries all eleven rows and marks the load-bearing one` — e2e/claims.spec.ts:404
    - :408 `toHaveCount` expected `11` _(literal)_
    - :413 `toHaveText` expected `'WHO CAN VERIFY?'` _(literal)_
    - :414 `toHaveCount` expected `1` _(literal)_
    - :415 `expect` expected _no expected value_ _(none)_
- `the compact comparison agrees, row for row, with the eleven-row table it summarises` — e2e/claims.spec.ts:419
    - :450 `toBe` expected `4` _(literal)_
    - :451 `toBe` expected `11` _(literal)_
    - :455 `toBe` expected `'WHO CAN VERIFY?'` _(literal)_
    - :456 `toBe` expected `true` _(expression)_
    - :460 `expect` expected _no expected value_ _(none)_
    - :461 `toBe` expected `3` _(literal)_
    - :462 `toBe` expected `3` _(literal)_
    - :463 `expect` expected _no expected value_ _(none)_
    - :472 `toContainText` expected `'This is the row the rest of the table follows from.'` _(literal)_
    - :473 `expect` expected _no expected value_ _(none)_
- `stripping and regeneration are shown as different failures` — e2e/claims.spec.ts:477
    - :488 `toBeVisible` expected _no expected value_ _(none)_
    - :489 `toBeVisible` expected _no expected value_ _(none)_
    - :492 `toContainText` expected `'Asset digest before and after'` _(literal)_
    - :493 `toBeVisible` expected _no expected value_ _(none)_
    - :497 `toBeCloseTo` expected `REFERENCE.watermarkedScore, 3` _(expression)_
    - :501 `toContainText` expected _no expected value_ _(none)_
    - :504 `toHaveText` expected _no expected value_ _(none)_
- `the population estimate is what its own printed inputs imply` — e2e/claims.spec.ts:518
    - :522 `toContainText` expected `'Done.'` _(literal)_
    - :542 `toBeCloseTo` expected `rate, 1` _(expression)_
    - :552 `expect` expected _no expected value_ _(none)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :561 `expect` expected _no expected value_ _(none)_
    - :570 `toBe` expected `documents` _(expression)_
    - :571 `toBe` expected `flagged` _(expression)_
    - :572 `toBe` expected `Math.round((held / 100) * documents)` _(expression)_
    - :573 `expect` expected _no expected value_ _(none)_
    - :580 `expect` expected _no expected value_ _(none)_
    - :583 `expect` expected _no expected value_ _(none)_
    - :586 `toBe` expected `documents` _(expression)_
    - :587 `toBe` expected `flagged` _(expression)_
    - :593 `toContainText` expected `'50.0%'` _(literal)_
    - :595 `expect` expected _no expected value_ _(none)_
- `a reset offers itself only when there is something to reset` — e2e/claims.spec.ts:611
    - :624 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :630 `toContainText` expected `'first'` _(literal)_
    - :633 `toContainText` expected `'Done.', { timeout: 60_000 }` _(expression)_
    - :634 `expect` expected _no expected value_ _(none)_
    - :638 `expect` expected _no expected value_ _(none)_
    - :645 `expect` expected _no expected value_ _(none)_
- `the social preview prints the three scores this page computes` — e2e/claims.spec.ts:650
    - :660 `toBe` expected `3` _(literal)_
    - :661 `expect` expected _no expected value_ _(none)_
    - :662 `expect` expected _no expected value_ _(none)_
- `a deep link opens the exact scenario it advertises` — e2e/claims.spec.ts:666
    - :671 `expect` expected _no expected value_ _(none)_
    - :673 `toBeHidden` expected _no expected value_ _(none)_
    - :674 `toContainText` expected `'Verification passed'` _(literal)_
    - :679 `toContainText` expected `'Verification failed'` _(literal)_
    - :680 `toBe` expected `'no'` _(literal)_
    - :681 `expect` expected _no expected value_ _(none)_
    - :686 `toHaveValue` expected `'mid_entropy'` _(literal)_
    - :692 `toHaveValue` expected `'high_entropy'` _(literal)_
    - :693 `expect` expected _no expected value_ _(none)_
- `a link that names an act the short route hides opens the full lab at that act` — e2e/claims.spec.ts:697
    - :701 `expect` expected _no expected value_ _(none)_
    - :703 `toBeVisible` expected _no expected value_ _(none)_
    - :704 `toHaveURL` expected `/\?mode=lab#act-3$/` _(regex)_
- `a deep link to a sample loads that sample, and a link to nothing is dropped` — e2e/claims.spec.ts:708
    - :714 `toHaveValue` expected `'back-translation'` _(literal)_
    - :716 `toBe` expected `shipped` _(expression)_
    - :717 `expect` expected _no expected value_ _(none)_
    - :719 `toHaveCount` expected `1` _(literal)_
    - :725 `toHaveValue` expected `''` _(literal)_
    - :726 `toBe` expected `shipped` _(expression)_
    - :727 `expect` expected _no expected value_ _(none)_
- `no element is hidden by the cascade while the code believes it is hidden` — e2e/claims.spec.ts:750
    - :763 `toHaveCount` expected `0` _(literal)_
    - :764 `toEqual` expected `[]` _(expression)_
    - :767 `toHaveCount` expected `0` _(literal)_
    - :768 `toEqual` expected `[]` _(expression)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (20944 bytes)

**verification/ manifest** (14 file(s)):

- `verification/claims.mjs` (67213 bytes)
- `verification/manifest.yaml` (75144 bytes)
- `verification/README.md` (4600 bytes)
- `verification/schema.json` (13409 bytes)
- `verification/tools/build-manifest.mjs` (9150 bytes)
- `verification/tools/check-computations.mjs` (6754 bytes)
- `verification/tools/validate-manifest.mjs` (16839 bytes)
- `verification/vectors/canonicalization.json` (1300 bytes)
- `verification/vectors/README.md` (520 bytes)
- `verification/verifier/c2pa.mjs` (4065 bytes)
- `verification/verifier/int64.mjs` (3391 bytes)
- `verification/verifier/tokenizer.mjs` (4346 bytes)
- `verification/verifier/verify.mjs` (19079 bytes)
- `verification/verifier/watermark.mjs` (5537 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 42302 bytes):

```markdown
**A watermark is not a signature. SynthID-Text does not detect AI text — it detects text
generated by a model carrying your key.**

More precisely: the detector runs a statistical test for evidence associated with a
particular watermark configuration and key. It does not establish authorship and does not
prove that text is AI-generated.
```

Full README: https://github.com/systemslibrarian/crypto-lab-token-tell/blob/HEAD/README.md

---

## SM9 Forge

- **slug**: `crypto-lab-sm9-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-sm9-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-sm9-forge/
- **commit_sha**: `0efdc5f9f734fbefd72986996116a9b5f8b72837` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: verification

**Name (H1)**: SM9 Forge  — _read from index.html_

**Subtitle**: GM/T 0044.5-2016 vectors · GM/T 0044-2025 · GB/T 38635 · ISO SM9  — _read from index.html_

**Description**: Extracts an identity key by inverting in the exponent, then runs SM9's signature, key exchange and encryption against the historical 2016 worked examples.  — _read from index.html_

**Why it matters**: When your name is your public key, somebody has to mint the private one. SM9 gives that authority two master keys rather than one, so it can both read your mail and sign in your name — and the arithmetic that makes this convenient also means a passing signature check proves the two sides agreed, not that either followed the standard.  — _read from index.html_

**Card copy**: China's identity-based SM9: extract a key from an identity, run its signature, key exchange and encryption against the standard's own worked examples, and see why two implementations agreeing doesn't prove either followed the spec.

**Chips**: SM9 · Identity-Based · R-ate Pairing · BN256 · Key Escrow · Nonce Reuse

**Implements**: EC point arithmetic `src/attack/nonce-reuse.ts:92`, Pairing `src/sm9/encrypt.ts:223`, SM9 `src/sm9/pairing.ts:57`

**Attacks shown**: Key recovery `src/attack/nonce-reuse.ts:110`, Nonce reuse `src/ui/pane5-break.ts:44`

**Comment-only (named in code comments, not executed)**: One-time pad `src/sm9/encrypt.ts:86`

**References**: BLS signatures, Boneh-Franklin IBE, DSA, ECDSA, Hash-to-curve, MD5, One-time pad, SHA-256, SM4

**Standards body**: ISO

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-44647-8_13` — first seen README.md:412 (2×)
- `10.1007/978-3-319-61273-7_5` — first seen README.md:416 (2×)
- `10.1007/s00145-018-9280-5` — first seen README.md:417 (2×)
- `10.1016/j.future.2019.08.034` — first seen README.md:414 (2×)
- `10.1049/ip-ifs:20055070` — first seen README.md:413 (2×)
- `10.1155/2018/9701756` — first seen README.md:415 (2×)
- `CRYPTO 2001` — first seen README.md:412 (2×)
- `doi.org/10.1007/3-540-44647-8_13` — first seen README.md:412 (2×)
- `doi.org/10.1007/978-3-319-61273-7_5` — first seen README.md:416 (2×)
- `doi.org/10.1007/s00145-018-9280-5` — first seen README.md:417 (2×)
- `doi.org/10.1016/j.future.2019.08.034` — first seen README.md:414 (2×)
- `doi.org/10.1049/ip-ifs:20055070` — first seen README.md:413 (2×)
- `doi.org/10.1155/2018/9701756` — first seen README.md:415 (2×)
- `ePrint 2016/1102` — first seen README.md:383 (2×)
- `ePrint 2017/334` — first seen README.md:385 (2×)
- `eprint.iacr.org/2016/1102` — first seen README.md:383 (1×)
- `eprint.iacr.org/2017/334` — first seen README.md:385 (1×)
- `ISO/IEC 14888-3` — first seen README.md:257 (3×)
- `ISO/IEC 18033-5` — first seen README.md:258 (1×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Not production cryptography — a teaching demo. Everything runs in your browser; nothing is stored and nothing leaves the page.

**README — What Can Go Wrong**:

```text
**A passing check does not pin which identity-to-scalar map produced the key.**
This is the lab's headline finding, and it needs stating precisely because the loose
version of it is false. SM9 verification *does* check the identity binding:
`h1 = H1(ID‖hid, N)` feeds `P = [h1]P2 + Ppub-s`, and a key for another identity, a
key extracted at a different `hid`, or a key extracted under a non-standard H1 are all
refused at `HASH-MISMATCH`.

What the equation does not pin is *which* map both sides used. Extraction sets
`t1 = H1 + ks` and `t2 = ks · t1⁻¹`, so `t1 · t2 = ks` for any H1 whatsoever, and
verification computes `u = e(S, P) = e(P1, P2)^(l·ks)` — **H1 cancels, provided both
sides use the same one.** So a KGC and a verifier that agree on a non-standard
identity hash interoperate perfectly, and their green check says nothing about
conformance to SM9. Pane 3 runs exactly that: the same identity and the same `hid`,
with one extra domain byte in front of H1 on *both* sides, and the page's own
unmodified verifier accepts — while the row beneath shows SM9's real verifier refusing
the same key.

**Conformance is not self-certifying, and the fleet has a real instance of it.** The
same structure runs through key exchange, where `g1`, `g2` and `g3` are
`hid`-independent because `t3` cancels inside `e(R_A, de_B)`, so `hid` reaches the
session key only through the KDF input. That is not a hypothetical: GmSSL and the
standard's own Annex B disagree about `hid` for key exchange, each is internally
consistent, and each produces passing checks against itself. Pane 5 runs both.

**The KEM has no integrity check, and public key encryption does.** GM/T 0044.4
clause 6.2.1 is: check `C` is in G1, pair, KDF, output — with an error only if `K' = 0`.
Decapsulating with a different user key therefore yields a *different key silently*,
not a failure. Encryption fails closed at the MAC, clause 7.2.1 step B4. The page shows
the two outcomes side by side because the difference is the lesson.

**One reused nonce is fatal, and what it costs is a point.** Two signatures over
different messages under one `r` give `S1 − S2 = [h2 − h1]ds_A`, so
`ds_A = [(h2 − h1)⁻¹](S1 − S2)`. The `r` cancels — an attacker never needs it. What
comes back is the private key **point** in G1 and no scalar at all, because an SM9
private key *is* a group element. [SM2 Forge](https://systemslibrarian.github.io/crypto-lab-sm2-forge/)
makes the same mistake and recovers a scalar `d`; the difference is not the attack, it
is what a private key is.

**`hid = 0x02` and `hid = 0x03` do not interoperate.** GM/T 0044.5 Annex B declares
`0x03` and reaches `SK = 68b20d30…`; GmSSL, `emmansun/gmsm` and Bouncy
Castle use `0x02` for key exchange and reach `SK = c5c13a8f…`. Both are internally
consistent. The normative text pins no value at all — clause 5.3 says only that the
KGC "selects a one-byte identifier hid and makes it public".

**Two lines of the pinned Annex B example disagree with its computed values.**
Inside an otherwise-`0x03` example, two lines print the `hid` byte as `02`. The
inconsistency has three checks: the H1 digest printed beside each is byte-identical to
the `0x03` digest printed in key extraction; `H1("Bob"‖0x02)` appears nowhere in the
document; and taking the bytes literally makes the two sides **disagree**, while the
annex itself prints `SK_A == SK_B`. Transcribing those lines literally will not
reproduce `R_A`. **This does not establish why GmSSL chose `0x02`** — that is an
inference nobody has confirmed, and GmSSL documents no reason. The two editions have
not been compared here, so the computations do not establish whether this discrepancy
originated in the Chinese source or its translation.
```

**Claims tested** (e2e/claims.spec.ts, 70 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:68
    - :68 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:90
    - :90 `toHaveClass` expected `new RegExp('\\bstatus-${kind}\\b')` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:91
    - :91 `toHaveText` expected `GLYPH[kind]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:94
    - :94 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:95
    - :95 `toMatch` expected `word` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:102
    - :102 `toHaveClass` expected `new RegExp('\\bverdict-${kind}\\b')` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toHaveText` expected `GLYPH[kind]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:105
    - :105 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:106
    - :106 `toMatch` expected `textMatch` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:132
    - :132 `toBe` expected `true` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:133
    - :133 `toBe` expected `computed === published` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:151
    - :151 `toHaveCount` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:164
    - :164 `toHaveClass` expected `/is-filled/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:172
    - :172 `toHaveAttribute` expected `'open', ''` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:178
    - :178 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:188
    - :188 `expect` expected _no expected value_ _(none)_
- `pane 1 — the BN256 parameters` — e2e/claims.spec.ts:196
- `q, N and the trace re-derive from the rendered t by the formulas printed beside them` — e2e/claims.spec.ts:197
    - :211 `toBe` expected `36n * t4 + 36n * t3 + 24n * t2 + 6n * t + 1n` _(expression)_
    - :212 `toBe` expected `36n * t4 + 36n * t3 + 18n * t2 + 6n * t + 1n` _(expression)_
    - :213 `toBe` expected `6n * t2 + 1n` _(expression)_
    - :219 `toBe` expected `1n` _(expression)_
    - :220 `toBe` expected `q + 1n - trace` _(expression)_
- `P1 satisfies the curve equation the page prints, and every coordinate is in F_q` — e2e/claims.spec.ts:223
    - :234 `toBe` expected `mod(x * x * x + b, q)` _(expression)_
    - :244 `toHaveLength` expected `6` _(literal)_
    - :246 `toBe` expected `true` _(expression)_
    - :272 `toBe` expected `true` _(expression)_
    - :297 `toHaveCount` expected `1` _(literal)_
    - :300 `toBe` expected `1` _(literal)_
    - :301 `toBe` expected `false` _(expression)_
- `pane 1 — the SM3 layer` — e2e/claims.spec.ts:309
- `the headline counts are the table\` — e2e/claims.spec.ts:310
    - :313 `expect` expected _no expected value_ _(none)_
    - :320 `toBe` expected `rows.length` _(expression)_
    - :321 `toBe` expected `rows.filter((row) => row.passed).length` _(expression)_
    - :322 `toBe` expected `rows.filter((row) => !row.passed).length` _(expression)_
    - :323 `toBe` expected `total` _(expression)_
    - :336 `toBe` expected `generatedRows.length` _(expression)_
    - :337 `toBe` expected `publishedRows.length` _(expression)_
    - :338 `toBe` expected `generatedRows.filter((row) => row.passed).length` _(expression)_
    - :339 `toBe` expected `publishedRows.filter((row) => row.passed).length` _(expression)_
    - :340 `toBe` expected `total` _(expression)_
    - :341 `toBe` expected `passed` _(expression)_
    - :345 `toMatch` expected `/GM\/T 0044\.5 Annex [A-D]/` _(regex)_
    - :348 `toBe` expected `'0 pairings'` _(literal)_
- `each row\` — e2e/claims.spec.ts:351
    - :362 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
- `the prose about the untested multi-block path matches the table it describes` — e2e/claims.spec.ts:371
    - :384 `toBe` expected `Math.min(...annexH1.map((row) => row.zBytes))` _(expression)_
    - :385 `toBe` expected `Math.max(...annexH1.map((row) => row.zBytes))` _(expression)_
    - :389 `toBe` expected `annexH1.length` _(expression)_
    - :390 `toBe` expected `annexH1.filter((row) => row.blocks === 1).length` _(expression)_
    - :394 `toBe` expected `generatedH1.length` _(expression)_
    - :395 `toBe` expected `generatedH1.filter((row) => row.blocks > 1).length` _(expression)_
    - :399 `toBe` expected `annexTotal` _(expression)_
    - :400 `expect` expected _no expected value_ _(none)_
- `pane 2 — extraction and the inversion` — e2e/claims.spec.ts:408
- `the headline identity t1 · t2 = ks is re-derived from the values on screen` — e2e/claims.spec.ts:409
    - :422 `toBe` expected `mod(h1 + master, n)` _(expression)_
    - :423 `toBe` expected `1n` _(expression)_
    - :424 `toBe` expected `mod(master * t1Inverse, n)` _(expression)_
    - :428 `toBe` expected `mod(master, n)` _(expression)_
- `every annex badge agrees with the two values printed beside it` — e2e/claims.spec.ts:436
    - :440 `expect` expected _no expected value_ _(none)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :454 `toBe` expected `await text(page, 'p2-step-h1')` _(expression)_
    - :455 `toMatch` expected `/GM\/T 0044\.5 Annex A/` _(regex)_
- `the t1 = 0 branch is reachable, names its outcome, and issues nothing` — e2e/claims.spec.ts:458
    - :462 `toHaveCount` expected `1` _(literal)_
    - :472 `toBe` expected `0n` _(expression)_
    - :473 `toBe` expected `0n` _(expression)_
    - :476 `toMatch` expected `/null — there is no inverse/` _(regex)_
    - :477 `toBe` expected `await text(page, 'p2-rekey-t1')` _(expression)_
    - :480 `toBe` expected `'MASTER-KEY-REGENERATION-REQUIRED'` _(literal)_
    - :484 `toBeVisible` expected _no expected value_ _(none)_
    - :485 `toMatch` expected `/REGENERATE the master/` _(regex)_
- `retirement of stale verdicts` — e2e/claims.spec.ts:493
- `changing the identity retires every verdict about the old one` — e2e/claims.spec.ts:494
    - :499 `toHaveCount` expected `1` _(literal)_
    - :508 `toHaveCount` expected `0` _(literal)_
    - :509 `toContainText` expected `'pending'` _(literal)_
    - :515 `toHaveCount` expected `0` _(literal)_
    - :516 `toHaveCount` expected `0` _(literal)_
    - :517 `toHaveCount` expected `0` _(literal)_
    - :518 `toHaveCount` expected `0` _(literal)_
    - :522 `toBeVisible` expected _no expected value_ _(none)_
    - :523 `toMatch` expected `/Nothing pinned to compare against/` _(regex)_
    - :524 `toContainText` expected `'no published comparison for these inputs'` _(literal)_
    - :529 `toMatch` expected `/^416c696365/` _(regex)_
- `returning to the same identity restores its evidence after editing` — e2e/claims.spec.ts:532
    - :547 `toHaveCount` expected `0` _(literal)_
    - :548 `toContainText` expected `'pending'` _(literal)_
    - :552 `toHaveCount` expected `1` _(literal)_
    - :553 `toBe` expected `headline` _(expression)_
    - :554 `toBe` expected `forcedMaster` _(expression)_
    - :555 `toHaveCount` expected `1` _(literal)_
    - :556 `toHaveCount` expected `0` _(literal)_
    - :565 `toHaveCount` expected `0` _(literal)_
    - :566 `toBeVisible` expected _no expected value_ _(none)_
- `pane 3 (a) — sign and verify` — e2e/claims.spec.ts:574
- `Annex A reproduces, and l = (r − h) mod N re-derives from the rendered values` — e2e/claims.spec.ts:575
    - :578 `toHaveCount` expected `1` _(literal)_
    - :586 `toBe` expected `mod(r - h, n)` _(expression)_
    - :587 `toBe` expected `0n` _(expression)_
    - :588 `toBe` expected `true` _(expression)_
    - :593 `toBe` expected `'04'` _(literal)_
    - :594 `toHaveLength` expected `2 + 64 + 64` _(expression)_
    - :595 `toHaveLength` expected `64` _(literal)_
- `a fresh signature verifies and its component comparisons match the displayed bytes` — e2e/claims.spec.ts:605
    - :608 `toHaveCount` expected `1` _(literal)_
    - :615 `toHaveCount` expected `1` _(literal)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :623 `toBe` expected `pinnedH` _(expression)_
    - :624 `toBe` expected `pinnedS` _(expression)_
    - :627 `toEqual` expected `[pinnedH, pinnedS]` _(expression)_
    - :638 `toBe` expected `pinnedH` _(expression)_
- `a fresh draw equal to the published nonce reports matching components` — e2e/claims.spec.ts:641
    - :656 `toBe` expected `await text(page, 'p3a-pinned-${part}')` _(expression)_
- `self-verification does not complete Annex A when the displayed signature differs` — e2e/claims.spec.ts:661
    - :686 `toBe` expected `BigInt('0x' + pinnedR) + 1n` _(expression)_
    - :690 `toHaveAttribute` expected `'data-state', 'done'` _(expression)_
    - :691 `toContainText` expected `'reproduced byte for byte'` _(literal)_
- `an interrupted Annex A calculation cannot complete a reset step` — e2e/claims.spec.ts:694
    - :714 `toContainText` expected `'computing'` _(literal)_
    - :717 `toContainText` expected `'pending'` _(literal)_
    - :718 `toHaveAttribute` expected `'data-state', 'locked'` _(expression)_
    - :720 `toHaveCount` expected `0` _(literal)_
    - :721 `toHaveAttribute` expected `'data-state', 'locked'` _(expression)_
    - :722 `toContainText` expected `'reproduced byte for byte'` _(literal)_
- `every must-reject case names its failure code and clause step, and the prose count matches the table` — e2e/claims.spec.ts:725
    - :729 `toHaveCount` expected `1` _(literal)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :742 `expect` expected _no expected value_ _(none)_
    - :743 `toMatch` expected `/^S[1-6] — /` _(regex)_
    - :744 `toBe` expected `true` _(expression)_
    - :745 `toMatch` expected `/refused/` _(regex)_
    - :751 `toBe` expected `seen` _(expression)_
    - :755 `toBe` expected `rows.length` _(expression)_
    - :763 `expect` expected _no expected value_ _(none)_
    - :770 `toBe` expected `rows.length` _(expression)_
    - :771 `toBe` expected `steps.filter((step) => step.startsWith('S6')).length` _(expression)_
    - :775 `toMatch` expected `/\(S2\)/` _(regex)_
    - :776 `toMatch` expected `/\(S1\)/` _(regex)_
    - :777 `toHaveLength` expected `1` _(literal)_
    - :778 `toHaveLength` expected `1` _(literal)_
    - :779 `toBe` expected `rows.length` _(expression)_
- `pane 3 (a) — the wrong-H1 negative-claim fixture` — e2e/claims.spec.ts:787
- `the round trip is green under a hash that is not SM9\` — e2e/claims.spec.ts:788
    - :793 `toHaveCount` expected `0` _(literal)_
    - :796 `toHaveCount` expected `1` _(literal)_
    - :800 `toBe` expected `await text(page, 'p3a-wrongh1-h1-real')` _(expression)_
    - :801 `toBe` expected `await text(page, 'p3a-wrongh1-honest-dsa')` _(expression)_
    - :809 `toMatch` expected `/verify\(\) returned accepted: true/` _(regex)_
    - :832 `toEqual` expected `['p3a-wrongh1-keys-differ', 'p3a-wrongh1-realverifier']` _(expression)_
    - :841 `toBeVisible` expected _no expected value_ _(none)_
    - :842 `toHaveCount` expected `1` _(literal)_
    - :843 `toHaveClass` expected `/note-alarm/` _(regex)_
    - :846 `toMatch` expected `/does NOT prove that H1, the identity encoding, or hid is/` _(regex)_
    - :847 `toMatch` expected `/H1 CANCELS/` _(regex)_
    - :848 `toMatch` expected `/provided BOTH sides use the same one/` _(regex)_
    - :853 `toMatch` expected `/does NOT mean identity goes unchecked/i` _(regex)_
    - :854 `toMatch` expected `/refused at HASH-MISMATCH/` _(regex)_
    - :855 `toMatch` expected `/a key for another identity and a key extracted at a different hid/` _(regex)_
    - :859 `toMatch` expected `/Only a value somebody else printed/` _(regex)_
- `pane 3 (b) — key exchange` — e2e/claims.spec.ts:867
- `both sides reach one session key, and every annex badge agrees with its cells` — e2e/claims.spec.ts:868
    - :872 `toHaveCount` expected `1` _(literal)_
    - :879 `toBe` expected `skB` _(expression)_
    - :880 `toHaveLength` expected `32` _(literal)_
    - :890 `toBe` expected `await text(page, 'p3b-g1-a-formula')` _(expression)_
    - :891 `toBe` expected `await text(page, 'p3b-g2-a-formula')` _(expression)_
    - :901 `toHaveLength` expected `tag83.length` _(expression)_
    - :902 `toBe` expected `tag83` _(expression)_
    - :903 `toMatch` expected `/0x82 for B's tag and 0x83 for A's/` _(regex)_
- `pane 3 (c) — KEM and public key encryption` — e2e/claims.spec.ts:914
- `the ciphertext is exactly C1 ‖ C3 ‖ C2, and the plaintext is the message the page printed` — e2e/claims.spec.ts:915
    - :919 `toHaveCount` expected `1` _(literal)_
    - :926 `expect` expected _no expected value_ _(none)_
    - :936 `toBe` expected `whole` _(expression)_
    - :937 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :940 `toBe` expected `messageAscii` _(expression)_
    - :941 `toBe` expected `Number(messageBits)` _(expression)_
    - :942 `toBe` expected `messageAscii` _(expression)_
    - :945 `expect` expected _no expected value_ _(none)_
    - :954 `toBe` expected `(await text(page, 'p3c-a-plaintext')).length` _(expression)_
    - :956 `toBe` expected `true` _(expression)_
    - :957 `toBe` expected `0` _(literal)_
    - :958 `toBe` expected `padded.length` _(expression)_
- `the KEM diverges silently where public key encryption names a cause` — e2e/claims.spec.ts:961
    - :965 `toHaveCount` expected `1` _(literal)_
    - :967 `toHaveCount` expected `1` _(literal)_
    - :975 `toBe` expected `k` _(expression)_
    - :981 `toBe` expected `k` _(expression)_
    - :982 `toHaveLength` expected `k.length` _(expression)_
    - :984 `toMatch` expected `/refused/` _(regex)_
    - :987 `toMatch` expected `/produced a DIFFERENT key/` _(regex)_
    - :997 `expect` expected _no expected value_ _(none)_
    - :998 `toBe` expected `'B4'` _(literal)_
    - :999 `toBe` expected `'MAC_MISMATCH'` _(literal)_
    - :1008 `toBe` expected `true` _(expression)_
    - :1009 `toHaveLength` expected `2` _(literal)_
    - :1010 `toBe` expected `kemOutcome` _(expression)_
    - :1011 `toMatch` expected `/tamper with a KEM ciphertext and you get a key/` _(regex)_
    - :1012 `toMatch` expected `/no integrity check of any kind/` _(regex)_
- `pane 4 — the KGC\` — e2e/claims.spec.ts:1020
- `the recovered plaintext is re-derived from the message field, not echoed from it` — e2e/claims.spec.ts:1021
    - :1030 `toHaveCount` expected `1` _(literal)_
    - :1036 `toBe` expected `expected` _(expression)_
    - :1037 `toBe` expected `message` _(expression)_
    - :1043 `expect` expected _no expected value_ _(none)_
    - :1044 `expect` expected _no expected value_ _(none)_
    - :1053 `toBe` expected `true` _(expression)_
    - :1054 `toBe` expected `true` _(expression)_
    - :1057 `toMatch` expected `/came out of/` _(regex)_
- `the KGC signs as another identity, and that is rendered as an ALARM and not a success` — e2e/claims.spec.ts:1060
    - :1063 `toHaveCount` expected `1` _(literal)_
    - :1069 `toBe` expected `h` _(expression)_
    - :1071 `toMatch` expected `/^04[0-9a-f]{128}$/` _(regex)_
    - :1072 `toBe` expected `await at(page, 'p4-identity').inputValue()` _(expression)_
    - :1080 `toHaveCount` expected `0` _(literal)_
    - :1081 `toHaveCount` expected `0` _(literal)_
    - :1085 `toMatch` expected `/Nothing here is a forgery in the cryptographic sense/` _(regex)_
    - :1086 `toMatch` expected `/The signature is genuine/` _(regex)_
    - :1087 `toMatch` expected `/no verifier anywhere can tell the difference/` _(regex)_
- `retirement of editable exhibit evidence` — e2e/claims.spec.ts:1095
- `changing either KGC input retires both powers and the completed step` — e2e/claims.spec.ts:1096
    - :1104 `toHaveCount` expected `1` _(literal)_
    - :1106 `toHaveCount` expected `1` _(literal)_
    - :1113 `toHaveCount` expected `0` _(literal)_
    - :1114 `toHaveCount` expected `0` _(literal)_
    - :1117 `toHaveAttribute` expected `'data-state', 'locked'` _(expression)_
- `changing any nonce-reuse message retires the recovery and forgery` — e2e/claims.spec.ts:1122
    - :1131 `toHaveCount` expected `1` _(literal)_
    - :1138 `toHaveCount` expected `0` _(literal)_
    - :1139 `expect` expected _no expected value_ _(none)_
    - :1140 `expect` expected _no expected value_ _(none)_
- `pane 5 (a) — the reused nonce` — e2e/claims.spec.ts:1150
- `the forged signature is accepted, and the acceptance is rendered as an ALARM` — e2e/claims.spec.ts:1151
    - :1154 `toHaveCount` expected `1` _(literal)_
    - :1161 `toBe` expected `h2` _(expression)_
    - :1167 `toBe` expected `'two-signatures-reused-nonce'` _(literal)_
    - :1169 `toBe` expected `h1` _(expression)_
    - :1170 `toBe` expected `h2` _(expression)_
    - :1171 `toMatch` expected `/^04[0-9a-f]{128}$/` _(regex)_
    - :1180 `toBe` expected `true` _(expression)_
    - :1181 `toMatch` expected `/there is none\. The result type has no field for one/` _(regex)_
    - :1188 `toHaveCount` expected `0` _(literal)_
- `the singular system is refused by name, and nothing key-shaped comes back` — e2e/claims.spec.ts:1191
    - :1194 `toHaveCount` expected `1` _(literal)_
    - :1199 `toBe` expected `h2` _(expression)_
    - :1204 `toBe` expected `'IDENTICAL-HASHES-NO-SECOND-EQUATION'` _(literal)_
    - :1205 `toMatch` expected `/has no inverse mod N/` _(regex)_
    - :1210 `toHaveCount` expected `0` _(literal)_
    - :1211 `toHaveCount` expected `0` _(literal)_
- `pane 5 (b) — the hid divergence` — e2e/claims.spec.ts:1219
- `both session keys are rendered, they DIFFER, each is labelled by source, and neither is an error` — e2e/claims.spec.ts:1220
    - :1224 `toHaveCount` expected `1` _(literal)_
    - :1229 `toBe` expected `sk02` _(expression)_
    - :1230 `toHaveLength` expected `sk02.length` _(expression)_
    - :1237 `expect` expected _no expected value_ _(none)_
    - :1238 `expect` expected _no expected value_ _(none)_
    - :1239 `toBe` expected `source02` _(expression)_
    - :1240 `toMatch` expected `/^yes/` _(regex)_
    - :1241 `toMatch` expected `/^no/` _(regex)_
    - :1252 `toHaveCount` expected `0` _(literal)_
    - :1253 `toHaveCount` expected `0` _(literal)_
    - :1254 `toHaveCount` expected `0` _(literal)_
    - :1256 `toMatch` expected `/Neither of those is wrong, and neither is rendered red/` _(regex)_
    - :1259 `toMatch` expected `/does not claim the misprint caused/` _(regex)_
- `the group elements are byte-identical across the two hid values, and only R_A moves` — e2e/claims.spec.ts:1262
    - :1266 `toHaveCount` expected `1` _(literal)_
    - :1272 `toBe` expected `g102` _(expression)_
    - :1273 `expect` expected _no expected value_ _(none)_
    - :1281 `toBe` expected `ra02` _(expression)_
    - :1283 `toMatch` expected `/t3 is gone/` _(regex)_
- `the misprint diagnosis is settled against the annex\` — e2e/claims.spec.ts:1286
    - :1290 `toHaveCount` expected `1` _(literal)_
    - :1293 `expect` expected _no expected value_ _(none)_
    - :1294 `toBe` expected `0` _(literal)_
    - :1308 `toHaveLength` expected `correctedBytes.length` _(expression)_
    - :1309 `toBe` expected `correctedBytes.slice(0, -2)` _(expression)_
    - :1310 `toBe` expected `correctedBytes.slice(-2)` _(expression)_
    - :1314 `toBe` expected `h1OfCorrected` _(expression)_
- `the literal reading does not complete, and that is rendered INFO rather than a failure` — e2e/claims.spec.ts:1323
    - :1327 `toHaveCount` expected `1` _(literal)_
    - :1333 `toBe` expected `literalB` _(expression)_
    - :1338 `toBe` expected `literalA` _(expression)_
    - :1339 `toBe` expected `literalB` _(expression)_
    - :1343 `toBe` expected `published` _(expression)_
    - :1348 `toHaveCount` expected `0` _(literal)_
    - :1349 `toContainText` expected `'has not compared the Chinese and English editions'` _(literal)_
    - :1350 `toContainText` expected `'do not establish whether the discrepancy originated'` _(literal)_
- `the security figures retain their family and parameter scopes` — e2e/claims.spec.ts:1358
    - :1363 `toBe` expected `bd` _(expression)_
    - :1368 `expect` expected _no expected value_ _(none)_
    - :1374 `expect` expected _no expected value_ _(none)_
    - :1375 `expect` expected _no expected value_ _(none)_
    - :1376 `expect` expected _no expected value_ _(none)_
    - :1377 `toMatch` expected `/Do not read these as an SM9 range/` _(regex)_
    - :1378 `expect` expected _no expected value_ _(none)_
    - :1379 `toMatch` expected `/does not\s+transfer to BN256/` _(regex)_
    - :1383 `toMatch` expected `/SM9's BN256 curve is not BN254/` _(regex)_
    - :1384 `expect` expected _no expected value_ _(none)_
    - :1385 `expect` expected _no expected value_ _(none)_
    - :1386 `expect` expected _no expected value_ _(none)_
    - :1387 `toHaveAttribute` expected `'href', 'https://blog.ethereum.org/2026/12/06/bn254-security-warning'` _(expression)_
- `the protocol gate, extraction citations, and historical vector edition stay explicit` — e2e/claims.spec.ts:1390
    - :1392 `toContainText` expected `"rather than consuming the learner's just-issued key"` _(literal)_
    - :1394 `toContainText` expected `'GM/T 0044.4 clause 5.3 (encryption/KEM)'` _(literal)_
    - :1395 `toContainText` expected `'historical GM/T 0044.5-2016 Annex A–D fixture'` _(literal)_
    - :1396 `toContainText` expected `'GM/T 0044.5-2016 vectors'` _(literal)_
- `every SM3 vector badge agrees with the two values printed beside it` — e2e/claims.spec.ts:1410
    - :1413 `toBeVisible` expected _no expected value_ _(none)_
    - :1416 `expect` expected _no expected value_ _(none)_
    - :1430 `toBe` expected _no expected value_ _(none)_
    - :1433 `toMatch` expected `/status-ok/` _(regex)_
    - :1438 `expect` expected _no expected value_ _(none)_
    - :1448 `toBe` expected `agreeing` _(expression)_
- `pane 1 runs a deliberately wrong vector and reports it as a mismatch` — e2e/claims.spec.ts:1458
    - :1462 `toBeVisible` expected _no expected value_ _(none)_
    - :1463 `toHaveClass` expected `/status-ok/` _(regex)_
    - :1464 `toContainText` expected `/correctly reported as a mismatch/i` _(regex)_
    - :1469 `toBe` expected `total` _(expression)_
- `the guided lab` — e2e/claims.spec.ts:1476
- `nothing is computed before the reader causes it, and the symbolic path is still on screen` — e2e/claims.spec.ts:1477
    - :1483 `toContainText` expected `'pending'` _(literal)_
    - :1484 `toHaveCount` expected `1` _(literal)_
    - :1485 `toHaveCount` expected `0` _(literal)_
    - :1486 `toHaveCount` expected `0` _(literal)_
    - :1487 `toHaveCount` expected `0` _(literal)_
    - :1492 `toBe` expected `'—'` _(literal)_
    - :1498 `toHaveCount` expected `1` _(literal)_
    - :1500 `toMatch` expected `/INVERT MOD N|invert mod N/i` _(regex)_
- `step 2 unlocks on step 1 succeeding, not on its button being pressed, and the unlock is announced` — e2e/claims.spec.ts:1503
    - :1507 `toBeVisible` expected _no expected value_ _(none)_
    - :1508 `toBeVisible` expected _no expected value_ _(none)_
    - :1511 `toBeVisible` expected _no expected value_ _(none)_
    - :1515 `toHaveText` expected `/^0 failed$/` _(regex)_
    - :1519 `toContainText` expected `/Step 2, extract an identity key/` _(regex)_
    - :1526 `expect` expected _no expected value_ _(none)_
    - :1527 `toBeVisible` expected _no expected value_ _(none)_
- `resetting a step clears it and relocks every step after it` — e2e/claims.spec.ts:1530
    - :1533 `toBeVisible` expected _no expected value_ _(none)_
    - :1543 `toBeVisible` expected _no expected value_ _(none)_
    - :1549 `toContainText` expected `'pending'` _(literal)_
    - :1550 `toHaveCount` expected `0` _(literal)_
    - :1553 `toHaveCount` expected `0` _(literal)_
    - :1554 `toHaveCount` expected `0` _(literal)_
    - :1555 `toBe` expected `'—'` _(literal)_
- `Full evidence unlocks every step, and the rail stops saying locked` — e2e/claims.spec.ts:1558
    - :1560 `toBeVisible` expected _no expected value_ _(none)_
    - :1565 `toBeVisible` expected _no expected value_ _(none)_
    - :1568 `toMatch` expected `/locked/` _(regex)_
    - :1570 `toBeVisible` expected _no expected value_ _(none)_
    - :1571 `toBeVisible` expected _no expected value_ _(none)_
- `the run transcript is read off the rendered page, and agrees with it` — e2e/claims.spec.ts:1574
    - :1577 `toHaveCount` expected `1` _(literal)_
    - :1590 `expect` expected _no expected value_ _(none)_
    - :1596 `toBe` expected `await text(page, 'p2-step-t2')` _(expression)_
    - :1599 `toBe` expected `'ok'` _(literal)_
    - :1600 `toBe` expected `await expectVerdict(page, 'p2-extract-verdict', 'ok')` _(expression)_
    - :1602 `toBe` expected `'Alice'` _(literal)_
    - :1604 `expect` expected _no expected value_ _(none)_
- `the decisive experiment changes exactly three of its five answers, and names which` — e2e/claims.spec.ts:1608
    - :1635 `toBe` expected `alteredT2` _(expression)_
- `the evidence limits are in the page, not only in the README` — e2e/claims.spec.ts:1639
    - :1643 `toMatch` expected `/Fp12 pairing values rest on one engine/` _(regex)_
    - :1644 `toMatch` expected `/No constant-time property is claimed or tested/` _(regex)_
    - :1645 `toMatch` expected `/GB\/T 41389-2022 has not been read/` _(regex)_
    - :1646 `toMatch` expected `/paywalled/` _(regex)_
    - :1649 `toMatch` expected `/SM9EncMasterPrivateKeyParameters\.java/` _(regex)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (17349 bytes)
- `scripts/challenge-mutations.mjs` (11721 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 30913 bytes):

```markdown
**GM/T 0044.5-2016 vectors · GM/T 0044-2025 · GB/T 38635 · ISO SM9**

SM9 identity-based key extraction, digital signature, key exchange and public key
encryption, run in the browser against the historical worked examples printed in
GM/T 0044.5-2016.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-sm9-forge/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-sm9-forge/blob/HEAD/README.md

---

## Adaptor Gate

- **slug**: `crypto-lab-adaptor-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-adaptor-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-adaptor-gate/
- **commit_sha**: `2e925410540b910c65bb1eb2ec83ea53e6b427cf` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #ff6b7f
- **MISSING FIELDS**: verification

**Name (H1)**: Adaptor Gate  — _read from index.html_

**Subtitle**: BIP-340 Schnorr adaptor signatures · secp256k1  — _read from index.html_

**Description**: Use a secret to complete a pre-signature the real BIP-340 verifier rejects, then subtract the two signatures to recover that secret.  — _read from index.html_

**Why it matters**: Cross-chain swaps and Lightning's PTLCs both rest on that leak being unavoidable. So a pre-signature pointing at the wrong secret costs real money, and nothing but checking it will tell you.  — _read from index.html_

**Card copy**: One click turns a pre-signature the real BIP-340 verifier rejects into a valid signature; subtracting the two reads the secret back out. Atomic swaps and PTLC routing are both built on that fact.

**Chips**: BIP-340 · secp256k1 · Atomic Swap · PTLC

**Implements**: Schnorr `src/crypto/attacks.ts:8`, secp256k1 `src/crypto/adaptor.ts:156`, SHA-256 `src/crypto/vectors.ts:23`

**Attacks shown**: Discrete log `src/ui/honesty.ts:109`, Key recovery `src/ui/honesty.ts:50`, Nonce reuse `src/crypto/attacks.ts:65`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/crypto/secp.ts:81`

**References**: EC point arithmetic, ECDSA, FROST

**Standards body**: NIST, SECG

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_12` — first seen README.md:358 (2×)
- `10.1007/978-3-030-92075-3_22` — first seen README.md:357 (2×)
- `10.1007/978-3-031-22912-1_3` — first seen src/ui/honesty.ts:222 (1×)
- `10.1007/BF00196725` — first seen README.md:355 (2×)
- `10.1109/sp46214.2022.9833731` — first seen README.md:359 (2×)
- `10.1145/3372297.3417236` — first seen README.md:361 (2×)
- `10.14722/ndss.2019.23330` — first seen README.md:360 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:356 (2×)
- `ASIACRYPT 2021` — first seen README.md:41 (4×)
- `CRYPTO ’86` — first seen README.md:358 (2×)
- `doi.org/10.1007/3-540-47721-7_12` — first seen README.md:358 (2×)
- `doi.org/10.1007/978-3-030-92075-3_22` — first seen README.md:357 (3×)
- `doi.org/10.1007/BF00196725` — first seen README.md:355 (2×)
- `doi.org/10.1109/sp46214.2022.9833731` — first seen README.md:359 (2×)
- `doi.org/10.1145/3372297.3417236` — first seen README.md:361 (2×)
- `doi.org/10.14722/ndss.2019.23330` — first seen README.md:360 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:356 (2×)
- `ePrint 2020/476` — first seen src/ui/honesty.ts:211 (1×)
- `ePrint 2024/1809` — first seen src/ui/honesty.ts:228 (1×)
- `EUROCRYPT 2024` — first seen README.md:43 (3×)
- `FIPS 180-4` — first seen README.md:356 (2×)
- `RFC 6979` — first seen README.md:361 (2×)

**README — What it does NOT prove**:

```text
- A pre-signature does not reveal `t`. What it *does* do is pin **which** `t` would
  complete it — a commitment to the secret, not a leak of it.
- **A correct extraction does not mean a swap was safe.** Extraction can return exactly
  the right secret while the counterparty's pre-signature committed to a different point,
  and no check on the page raises a failure code for that — there is no code to raise. The
  absence of one *is* the exhibit. Only pre-verifying against the `T` the payment names
  detects it. Exhibit 2 drives that state and shows every check passing while the funds
  are gone.
- Per-hop decorrelation is an algebraic property of the identifiers only. It does not make
  a routed payment private: amounts, timing and topology all still correlate and none are
  modeled.
- Passing this lab's fixtures establishes no conformance. There are no official adaptor
  vectors to conform to.
```

**README — What Can Go Wrong**:

```text
- **The parity of `R + T` fixes a sign, and getting it wrong is the classic adaptor bug.**
  `s = ŝ + t` when `R + T` has even y and `s = ŝ − t` when it has odd y. Both branches are
  exercised by pinned fixtures; a lab that only ever hits the even branch fails its claims.
- **`R` and `T` both travel x-only**, so both denote the even-y point and both the nonce
  scalar and the adaptor scalar must be normalised to match. Skipping the normalisation on
  `R` produces a pre-signature that pre-verifies against the negation of the point it was
  built from — caught here by a test during the build.
- **A nonce that does not bind `T`** lets two pre-signatures on one message share `R`, and
  the key falls out in this fixed-message experiment. The two-equation attack needs
  a nonzero challenge difference (or sum when the parities differ). With the same message
  and `T`, the equations are identical and that subtraction recovers nothing. The naive
  H(m) nonce has another flaw: it is publicly computable, so one pre-signature already
  reveals `d = (ŝ − k_adj) / e mod n` when `e` is nonzero. A failed two-equation attack
  therefore does not establish key secrecy. With other messages, even the same `T` can
  have different challenges.
- **Recovery is two equations, not one.** When both `R + T` parities agree the nonce
  cancels in the difference; when they differ it cancels in the **sum**. A recovery
  implementing only the difference branch silently fails on half its inputs.
- **A wrong-`T` pre-signature is not malformed.** It pre-verifies perfectly against the
  point it was actually built for. Nothing detects it except pre-verifying against the `T`
  the payment names.
- **A right answer reached by a wrong causal chain is still wrong.** The PTLC exhibit
  originally computed every hop secret up front and settled each hop with its own
  precomputed value while displaying the extracted one beside it. Every number matched, the
  screen said settlement propagates backward, and a test proved the derivation *could* work
  — but the state transition took a shortcut, so corrupting a downstream signature would not
  have stopped an upstream hop. It is fixed structurally rather than by comment: settlement
  has access to exactly one secret and can complete a hop with nothing else. The tests that
  distinguish the two are the wrong-blinding cases, because only a fault that makes the
  derived value differ from the precomputed one can tell them apart.
- **The library has a fail-open precondition at the identity point.** `Point.ZERO.toBytes()`
  throws, but `Point.ZERO.x` returns `0n` and `hasEvenY()` returns `true`, both silently.
  A layer that reads `x(R+T)` or its parity straight off the library would compute a
  well-formed-looking challenge over `x = 0` for the degenerate case. This lab puts one
  chokepoint in front of the library that refuses the identity, and a test asserts the raw
  calls giving those wrong answers beside the chokepoint refusing them.
```

**Claims tested** (e2e/claims.spec.ts, 57 test(s)):

- `student review regression controls` — e2e/claims.spec.ts:29
- `blank and out-of-range completion secrets are refused` — e2e/claims.spec.ts:30
    - :34 `toContainText` expected `'Enter the adaptor secret t'` _(literal)_
    - :38 `toContainText` expected `'[1, n-1]'` _(literal)_
    - :39 `toHaveCount` expected `0` _(literal)_
- `the opposite point never receives a successful extraction verdict` — e2e/claims.spec.ts:42
    - :47 `toContainText` expected `'Extraction reported failure'` _(literal)_
    - :48 `toContainText` expected `'recovered t·G == T'` _(literal)_
    - :51 `toHaveText` expected `'=equals'` _(literal)_
    - :52 `toHaveText` expected `'not the secret behind T'` _(literal)_
- `the displayed operation matches independently subtracted scalars in both parity branches` — e2e/claims.spec.ts:55
    - :71 `toBe` expected `expected` _(expression)_
    - :72 `toHaveText` expected `parity === 'even' ? 's − ŝ' : 'ŝ − s'` _(expression)_
    - :73 `toContainText` expected `'Subtract t and it becomes a signature'` _(literal)_
    - :75 `toEqual` expected `['even', 'odd']` _(expression)_
- `a wrong fixture passing cannot cancel a correct fixture failing` — e2e/claims.spec.ts:78
    - :90 `toBe` expected `1` _(literal)_
    - :91 `toBe` expected `1` _(literal)_
    - :99 `toBe` expected `true` _(expression)_
    - :100 `toContainText` expected `'Fixture evidence does not match the expected outcomes'` _(literal)_
    - :101 `toContainText` expected `'5 correct rows pass'` _(literal)_
    - :108 `toBeVisible` expected _no expected value_ _(none)_
    - :151 `toBe` expected `''` _(literal)_
    - :155 `toBe` expected `true` _(expression)_
    - :156 `toBe` expected `true` _(expression)_
    - :158 `toBe` expected `full` _(expression)_
- `The Relation — the headline claim` — e2e/claims.spec.ts:195
- `the difference printed on screen really is s minus s-hat, re-derived independently` — e2e/claims.spec.ts:196
    - :201 `toHaveCount` expected `1` _(literal)_
    - :215 `toBe` expected `trueT` _(expression)_
    - :226 `toBe` expected `trueT` _(expression)_
    - :234 `toBe` expected `trueT` _(expression)_
- `the completed signature verifies, and the page says so by computation` — e2e/claims.spec.ts:240
    - :244 `toHaveCount` expected `1` _(literal)_
    - :246 `toHaveCount` expected `1` _(literal)_
- `a wrong t turns the headline claim red and the signature is refused` — e2e/claims.spec.ts:252
    - :256 `toHaveCount` expected `1` _(literal)_
    - :257 `toHaveCount` expected `0` _(literal)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :265 `expect` expected _no expected value_ _(none)_
- `RETIREMENT: changing an input clears the completed signature entirely` — e2e/claims.spec.ts:270
    - :273 `toHaveCount` expected `1` _(literal)_
    - :278 `toHaveCount` expected `0` _(literal)_
    - :279 `toHaveCount` expected `1` _(literal)_
    - :282 `toHaveCount` expected `2` _(literal)_
    - :283 `toContainText` expected `'Subtract, and the secret falls out'` _(literal)_
- `NO-OP GUARD: re-locking with the same inputs does not destroy a fresh verdict` — e2e/claims.spec.ts:286
    - :292 `toHaveCount` expected `1` _(literal)_
    - :297 `toBe` expected `before` _(expression)_
    - :298 `toHaveCount` expected `0` _(literal)_
    - :301 `toHaveCount` expected `2` _(literal)_
- `Vectors and fixtures — counts must agree with the rows` — e2e/claims.spec.ts:305
- `the summary counter agrees with the rows it counts` — e2e/claims.spec.ts:306
    - :313 `toBe` expected `rowCount` _(expression)_
    - :332 `toBe` expected `rowCount` _(expression)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :339 `toBe` expected `!same` _(expression)_
    - :343 `toBe` expected `rowCount` _(expression)_
    - :345 `toBe` expected `agree` _(expression)_
- `PARTS SUM TO WHOLE: the three vector classes account for every row` — e2e/claims.spec.ts:350
    - :362 `toBe` expected `total` _(expression)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
    - :367 `expect` expected _no expected value_ _(none)_
    - :368 `expect` expected _no expected value_ _(none)_
- `exactly one row reaches a fourth challenge-hash block, and it is the 100-byte one` — e2e/claims.spec.ts:374
    - :390 `toBe` expected `Math.ceil((128 + d.msgBytes + 9) / 64)` _(expression)_
    - :393 `toBe` expected `1` _(literal)_
    - :394 `toBe` expected `100` _(literal)_
    - :395 `toBe` expected `3` _(literal)_
- `the deliberately wrong fixture row is rendered and reported as FAILING` — e2e/claims.spec.ts:398
    - :403 `toHaveCount` expected `1` _(literal)_
    - :404 `toHaveCount` expected `1` _(literal)_
    - :405 `toContainText` expected `'MISMATCH'` _(literal)_
    - :414 `toBe` expected `firstRowCols` _(expression)_
- `BOTH values are printed on every row, not only where they differ` — e2e/claims.spec.ts:420
    - :425 `expect` expected _no expected value_ _(none)_
    - :429 `expect` expected _no expected value_ _(none)_
    - :430 `expect` expected _no expected value_ _(none)_
    - :435 `toBe` expected `wrongComputed` _(expression)_
- `PARTS SUM TO WHOLE: passing plus deliberately-failing equals all fixture rows` — e2e/claims.spec.ts:438
    - :451 `toBe` expected `total` _(expression)_
- `Swap — atomicity and the wrong-T loss` — e2e/claims.spec.ts:455
- `the honest run pays both sides and the order is visible` — e2e/claims.spec.ts:456
    - :461 `toHaveCount` expected `1` _(literal)_
    - :463 `toHaveCount` expected `1` _(literal)_
    - :464 `toHaveCount` expected `0` _(literal)_
    - :469 `expect` expected _no expected value_ _(none)_
    - :470 `expect` expected _no expected value_ _(none)_
- `Bob's claim is not computable before Alice publishes` — e2e/claims.spec.ts:473
    - :477 `expect` expected _no expected value_ _(none)_
- `NEGATIVE CLAIM: every check passes and Bob still loses the funds` — e2e/claims.spec.ts:484
    - :496 `expect` expected _no expected value_ _(none)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :502 `expect` expected _no expected value_ _(none)_
    - :507 `expect` expected _no expected value_ _(none)_
    - :514 `toBeVisible` expected _no expected value_ _(none)_
    - :515 `toContainText` expected `'What this does NOT prove'` _(literal)_
    - :516 `toContainText` expected `'Extraction working does not mean the swap is safe'` _(literal)_
    - :517 `toContainText` expected `'there is no failure code for that'` _(literal)_
    - :519 `toBe` expected `false` _(expression)_
- `SCOPED: skipping the check alone is NOT the loss` — e2e/claims.spec.ts:525
    - :532 `toHaveCount` expected `0` _(literal)_
    - :533 `expect` expected _no expected value_ _(none)_
- `SCOPED: cheating alone is caught and nobody pays` — e2e/claims.spec.ts:538
    - :543 `expect` expected _no expected value_ _(none)_
    - :546 `toHaveCount` expected `0` _(literal)_
- `PTLC — decorrelation is measured, not drawn` — e2e/claims.spec.ts:550
- `the counters agree with the rendered strips` — e2e/claims.spec.ts:551
    - :556 `toBe` expected `3` _(literal)_
    - :557 `toBe` expected `3` _(literal)_
    - :563 `toBe` expected `3` _(literal)_
    - :564 `toBe` expected `1` _(literal)_
    - :565 `expect` expected _no expected value_ _(none)_
    - :573 `toHaveCount` expected `1` _(literal)_
    - :575 `toContainText` expected `'can still link the two hops'` _(literal)_
    - :576 `toContainText` expected `'at all'` _(literal)_
- `settlement runs backward and every hop extraction matches` — e2e/claims.spec.ts:581
    - :587 `expect` expected _no expected value_ _(none)_
    - :588 `expect` expected _no expected value_ _(none)_
    - :590 `toHaveCount` expected `0` _(literal)_
- `Break It — the attack is real and the default is safe` — e2e/claims.spec.ts:596
- `the shipped default does NOT reuse a nonce` — e2e/claims.spec.ts:597
    - :600 `toBeChecked` expected _no expected value_ _(none)_
    - :604 `toBe` expected `r2` _(expression)_
    - :605 `toHaveCount` expected `1` _(literal)_
    - :606 `expect` expected _no expected value_ _(none)_
- `the naive nonce really does share R, and the key is recovered` — e2e/claims.spec.ts:614
    - :620 `toBe` expected `r2` _(expression)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :624 `expect` expected _no expected value_ _(none)_
    - :628 `toContainText` expected `'transfer everything to the attacker'` _(literal)_
- `SCOPED: a reused nonce under ONE T is still not recoverable` — e2e/claims.spec.ts:631
    - :640 `toBe` expected `r2` _(expression)_
    - :641 `toHaveCount` expected `1` _(literal)_
    - :643 `expect` expected _no expected value_ _(none)_
    - :646 `toHaveCount` expected `0` _(literal)_
- `a wrong-T pre-signature is well-formed and still rejected against the real T` — e2e/claims.spec.ts:649
    - :657 `toBe` expected `fake` _(expression)_
    - :658 `expect` expected _no expected value_ _(none)_
    - :661 `expect` expected _no expected value_ _(none)_
- `Honesty — the scoping the page claims is present and specific` — e2e/claims.spec.ts:667
- `real / modeled / not built are all populated` — e2e/claims.spec.ts:668
    - :672 `expect` expected _no expected value_ _(none)_
    - :677 `toContainText` expected `/not production/i` _(regex)_
    - :678 `toContainText` expected `/teaching demo/i` _(regex)_
- `the negative claims are scoped to this construction, not to the field` — e2e/claims.spec.ts:681
    - :684 `toContainText` expected `'pin WHICH t would complete it'` _(literal)_
    - :685 `toContainText` expected _no expected value_ _(none)_
    - :688 `toContainText` expected _no expected value_ _(none)_
- `the fixtures are never called official` — e2e/claims.spec.ts:693
    - :696 `toContainText` expected `'NOT official test vectors'` _(literal)_
    - :702 `toMatch` expected `/these (are|fixtures are) (the )?official/i` _(regex)_
    - :703 `toMatch` expected `/official (adaptor )?(test )?vectors (are|for) (this|these|adaptor)/i` _(regex)_
    - :704 `toMatch` expected `/no standards body publishes/i` _(regex)_
    - :706 `toContainText` expected `'BIP-340 official test vectors'` _(literal)_
- `Page-level honesty checks` — e2e/claims.spec.ts:710
- `exactly one h1, one banner, and the scripture footer verbatim` — e2e/claims.spec.ts:711
    - :713 `toHaveCount` expected `1` _(literal)_
    - :714 `toHaveCount` expected `1` _(literal)_
    - :715 `toContainText` expected _no expected value_ _(none)_
- `the hero three roles say three different things` — e2e/claims.spec.ts:720
    - :725 `toBe` expected `desc` _(expression)_
    - :726 `toBe` expected `why` _(expression)_
    - :727 `expect` expected _no expected value_ _(none)_
    - :728 `expect` expected _no expected value_ _(none)_
    - :729 `expect` expected _no expected value_ _(none)_
    - :734 `expect` expected _no expected value_ _(none)_
- `the [hidden] probe: hidden panels are really not rendered` — e2e/claims.spec.ts:737
    - :746 `toBe` expected `false` _(expression)_
- `the assigned --accent is on :root, and the fallback still paints without it` — e2e/claims.spec.ts:750
    - :761 `toBe` expected `'#ff6b7f'` _(literal)_
    - :771 `toBe` expected `'rgba(0, 0, 0, 0)'` _(literal)_
    - :772 `toBe` expected `''` _(literal)_
    - :776 `toBe` expected `'rgba(0, 0, 0, 0)'` _(literal)_
    - :777 `toBe` expected `''` _(literal)_
- `the independent in-page secp256k1 agrees with the bundle on T = t*G` — e2e/claims.spec.ts:780
    - :801 `toBe` expected `'identity'` _(literal)_
    - :803 `toBe` expected `TxFull` _(expression)_
    - :805 `toBe` expected `true` _(expression)_
- `the independent secp256k1 re-derives the whole pre-signature equation` — e2e/claims.spec.ts:808
    - :842 `toBe` expected `true` _(expression)_
    - :843 `toBe` expected `false` _(expression)_
- `PTLC — causality is on screen, not just in prose` — e2e/claims.spec.ts:847
- `settlement starts at the LAST hop and cannot advance until it succeeds` — e2e/claims.spec.ts:848
    - :852 `toHaveCount` expected `0` _(literal)_
    - :856 `toHaveCount` expected `1` _(literal)_
    - :857 `toContainText` expected `'hop 3'` _(literal)_
- `corrupting a hop BLOCKS every hop upstream and none downstream` — e2e/claims.spec.ts:860
    - :872 `toMatch` expected `/settled/` _(regex)_
    - :874 `toMatch` expected `/BLOCKED/` _(regex)_
    - :875 `toMatch` expected `/BLOCKED/` _(regex)_
    - :876 `toContainText` expected `'chain is broken'` _(literal)_
    - :878 `toContainText` expected `'no usable secret arrived from downstream'` _(literal)_
- `a WRONG BLINDING stalls upstream even though signature and extraction are correct` — e2e/claims.spec.ts:881
    - :896 `toContainText` expected `'settled'` _(literal)_
    - :897 `toHaveCount` expected `1` _(literal)_
    - :899 `toContainText` expected `'BLOCKED'` _(literal)_
    - :900 `toContainText` expected `'BLOCKED'` _(literal)_
    - :901 `toContainText` expected `'chain is broken'` _(literal)_
    - :903 `toContainText` expected `'not valid under this hop payer key'` _(literal)_
- `corrupting the FIRST hop stalls nothing else — the break is directional` — e2e/claims.spec.ts:906
    - :912 `toHaveCount` expected `1` _(literal)_
- `Time to the insight` — e2e/claims.spec.ts:916
- `one action reaches s - s-hat = t` — e2e/claims.spec.ts:917
    - :919 `toHaveCount` expected `0` _(literal)_
    - :921 `toHaveCount` expected `1` _(literal)_
    - :922 `expect` expected _no expected value_ _(none)_
- `the primary action is inside the first 1280x900 viewport` — e2e/claims.spec.ts:927
    - :934 `expect` expected _no expected value_ _(none)_
    - :936 `toBe` expected `0` _(literal)_
- `on a 390x844 phone the exhibit strip is in the first screen, and one tap shows the primary action` — e2e/claims.spec.ts:939
    - :948 `toBe` expected `0` _(literal)_
    - :952 `expect` expected _no expected value_ _(none)_
    - :954 `expect` expected _no expected value_ _(none)_
- `raw hex is optional detail, not the opening experience` — e2e/claims.spec.ts:957
    - :961 `toMatch` expected `/[0-9a-f]{64}/` _(regex)_
    - :963 `toHaveCount` expected `0` _(literal)_
    - :964 `toBeVisible` expected _no expected value_ _(none)_
- `URL state survives refresh and Back` — e2e/claims.spec.ts:968
- `the active exhibit and its failure mode are linkable` — e2e/claims.spec.ts:969
    - :975 `expect` expected _no expected value_ _(none)_
    - :976 `expect` expected _no expected value_ _(none)_
    - :977 `expect` expected _no expected value_ _(none)_
    - :981 `toBeVisible` expected _no expected value_ _(none)_
    - :982 `toBeChecked` expected _no expected value_ _(none)_
    - :983 `toBeChecked` expected _no expected value_ _(none)_
    - :987 `toBeVisible` expected _no expected value_ _(none)_
- `Back returns to the previous exhibit` — e2e/claims.spec.ts:990
    - :993 `toBeVisible` expected _no expected value_ _(none)_
    - :995 `toBeVisible` expected _no expected value_ _(none)_
- `Reset all returns the page to its documented safe state` — e2e/claims.spec.ts:998
    - :1002 `toBeVisible` expected _no expected value_ _(none)_
    - :1004 `toBeVisible` expected _no expected value_ _(none)_
    - :1005 `toBe` expected `'#e=relation'` _(literal)_
    - :1008 `toBeChecked` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (21229 bytes)
- `scripts/challenge-mutations.mjs` (14100 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 30303 bytes):

```markdown
**BIP-340 Schnorr adaptor signatures · secp256k1**

A pre-signature that becomes a real Schnorr signature when its holder supplies the secret — and
completing it hands that secret to whoever held the pre-signature.

**[Live demo](https://systemslibrarian.github.io/crypto-lab-adaptor-gate/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-adaptor-gate/blob/HEAD/README.md

---

## Vector Gate

- **slug**: `crypto-lab-vector-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-vector-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-vector-gate/
- **commit_sha**: `7147bb9c6a8520e59ab49a37fa0bd39171ac87f2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #b5c6ff
- **MISSING FIELDS**: why_it_matters, verification

**Name (H1)**: Vector Gate  — _read from src/main.ts_

**Subtitle**: Ed25519 · RFC 8032 §5.1.7 · Wycheproof  — _read from src/main.ts_

**Description**: Turn off one required check and watch this verifier accept a signature nobody ever signed — then build the family of ${MAX_K} altered signatures yourself, and find out why the five named test vectors never noticed.  — _read from src/main.ts_

**Why it matters**: _MISSING_

**Card copy**: Drop Ed25519's scalar-range check and altered signatures for an already signed message are accepted, while five named RFC test vectors still pass. Restore the check and examine what that evidence actually proves.

**Chips**: Ed25519 · RFC 8032 · Wycheproof Case · Evidence Scope

**Implements**: Ed25519 `src/crypto/ed25519.ts:81`, SHA-256 `src/bench/primitives.ts:21`, SHA-512 `src/crypto/ed25519.ts:92`

**Attacks shown**: Signature malleability `src/main.ts:56`

**Comment-only (named in code comments, not executed)**: Fujisaki-Okamoto transform `src/bench/cases.ts:129`

**References**: AEGIS-256, ECDSA, Fujisaki-Okamoto transform, Kyber, ML-KEM

**Standards body**: IETF, NIST

**Implementation**: TypeScript BigInt / WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-64357-7_4` — first seen README.md:91 (2×)
- `10.1007/978-3-319-11212-1_18` — first seen README.md:94 (2×)
- `10.1007/s13389-012-0027-1` — first seen README.md:92 (2×)
- `10.1109/SP40001.2021.00042` — first seen README.md:93 (2×)
- `10.1109/TR.2018.2847247` — first seen README.md:96 (2×)
- `10.14722/ndss.2019.23430` — first seen README.md:95 (2×)
- `10.17487/RFC8032` — first seen README.md:90 (2×)
- `doi.org/10.1007/978-3-030-64357-7_4` — first seen README.md:91 (3×)
- `doi.org/10.1007/978-3-319-11212-1_18` — first seen README.md:94 (2×)
- `doi.org/10.1007/s13389-012-0027-1` — first seen README.md:92 (2×)
- `doi.org/10.1109/SP40001.2021.00042` — first seen README.md:93 (2×)
- `doi.org/10.1109/TR.2018.2847247` — first seen README.md:96 (2×)
- `doi.org/10.14722/ndss.2019.23430` — first seen README.md:95 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:90 (3×)
- `ePrint 2026/2266` — first seen README.md:167 (2×)
- `eprint.iacr.org/2011/368` — first seen README.md:92 (2×)
- `eprint.iacr.org/2017/891` — first seen README.md:96 (2×)
- `eprint.iacr.org/2020/1244` — first seen README.md:91 (2×)
- `eprint.iacr.org/2020/823` — first seen README.md:93 (2×)
- `eprint.iacr.org/2026/2266` — first seen README.md:167 (2×)
- `FIPS 140-3` — first seen README.md:71 (6×)
- `RFC 8032` — first seen README.md:7 (27×)
- `rfc8032` — first seen README.md:90 (7×)

**Stated limitations (page)**:

- _(limitation, src/main.ts)_ This educational exhibit is not ACVTS or an accredited NVLAP laboratory. It issues no NIST algorithm validation or CAVP certificate, and no CMVP or FIPS 140-3 module certificate. It is not production crypto.

**README — What Can Go Wrong**:

```text
Omitting S < L preserves the group equation for this S + L case. Matching positive vectors does not exercise that rejection rule. Wrong-message and decode errors remain separate causes; the range diagnostic is not claimed tested when parsing failed. No constant-time or complete-verifier assurance is claimed.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:4
    - :4 `toHaveAttribute` expected `'data-range','omitted'` _(expression)_
- `green vectors coexist with hostile acceptance and the visible negative claim` — e2e/claims.spec.ts:6
    - :9 `toHaveAttribute` expected `'data-matched',String(count)` _(expression)_
    - :10 `toHaveText` expected `Array(count).fill('✓ RFC vector matched')` _(expression)_
    - :12 `toHaveText` expected `'PASS'` _(literal)_
    - :13 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :14 `toContainText` expected `'NOT ENFORCED'` _(literal)_
    - :15 `toBeVisible` expected _no expected value_ _(none)_
    - :16 `toContainText` expected `'does not establish rejection of noncanonical signatures'` _(literal)_
- `single-predicate repair changes the computed decision, preserves identical hostile bytes and both controls` — e2e/claims.spec.ts:18
    - :21 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :22 `toHaveText` expected `'Group equation mismatch'` _(literal)_
    - :23 `toHaveAttribute` expected `'data-range','enforced'` _(expression)_
    - :25 `toHaveAttribute` expected `'data-outcome','REJECT'` _(expression)_
    - :26 `toHaveText` expected `'S >= L'` _(literal)_
    - :27 `toHaveText` expected `'PASS'` _(literal)_
    - :28 `toBe` expected `before` _(expression)_
    - :32 `toHaveCount` expected `0` _(literal)_
    - :35 `toEqual` expected `['ACCEPT','REJECT','REJECT']` _(expression)_
    - :43 `toEqual` expected `['pass','pass','pass']` _(expression)_
    - :45 `toHaveAttribute` expected `'data-range','omitted'` _(expression)_
    - :46 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :49 `toEqual` expected `['pass','pass','alarm']` _(expression)_
- `on-screen scalars and equation sides independently support the mechanism` — e2e/claims.spec.ts:52
    - :60 `toBe` expected `2n**252n+27742317777372353535851937790883648493n` _(expression)_
    - :61 `toBe` expected `delta` _(expression)_
    - :62 `toBe` expected `delta.toString()` _(expression)_
    - :63 `toBe` expected `hostile.slice(0,64)` _(expression)_
    - :64 `toBe` expected `await page.locator('#left-hostile-live').innerText()` _(expression)_
    - :65 `toBe` expected `await page.locator('#right-hostile-live').innerText()` _(expression)_
    - :68 `toBe` expected `true` _(expression)_
    - :69 `toBe` expected `false` _(expression)_
- `evidence cards remain parallel, scoped and separate from validation certificates` — e2e/claims.spec.ts:71
    - :72 `toHaveCount` expected `5` _(literal)_
    - :73 `toHaveText` expected `['OBJECT','WHO / WHAT DEFINES IT','WHAT THIS EVIDENCE ESTABLISHES','WHAT IT DOES NOT ESTABLISH']` _(expression)_
    - :74 `toContainText` expected `'issues no NIST algorithm validation or CAVP certificate'` _(literal)_
    - :75 `toContainText` expected `/Implementation secure|NIST compliant|Fully validated|Wycheproof.clean|Wycheproof certified/` _(regex)_
- `theme is pinned before paint and running the experiment has no external requests` — e2e/claims.spec.ts:77
    - :80 `toHaveAttribute` expected `'data-theme','dark'` _(expression)_
    - :81 `toHaveCount` expected `0` _(literal)_
- `changing the predicate retires all earlier computed verdicts until the new computation finishes` — e2e/claims.spec.ts:83
    - :94 `toHaveAttribute` expected `'aria-busy','true'` _(expression)_
    - :95 `toContainText` expected `'Previous results retired'` _(literal)_
    - :97 `toHaveCount` expected `0` _(literal)_
    - :98 `toHaveText` expected `'Waiting for computation'` _(literal)_
    - :99 `toHaveText` expected `'Waiting for computation'` _(literal)_
    - :101 `toHaveText` expected `'…'` _(literal)_
    - :103 `toHaveAttribute` expected `'data-range','enforced'` _(expression)_
    - :104 `toHaveAttribute` expected `'aria-busy','false'` _(expression)_
    - :105 `toHaveAttribute` expected `'data-outcome','REJECT'` _(expression)_
- `reselecting broken mode preserves fresh evidence without rerunning the verifier` — e2e/claims.spec.ts:107
    - :119 `toBeHidden` expected _no expected value_ _(none)_
    - :121 `toBe` expected `0` _(literal)_
    - :122 `toHaveAttribute` expected `'data-ready','true'` _(expression)_
    - :123 `toHaveAttribute` expected `'data-matched','5'` _(expression)_
- `the forge stepper produces a family of forgeries, counted from the bytes not stated` — e2e/claims.spec.ts:126
    - :136 `toHaveAttribute` expected `'data-max-k',expected.toString()` _(expression)_
    - :137 `toContainText` expected `'${expected} values of k above zero'` _(expression)_
    - :141 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :145 `toHaveAttribute` expected `'data-range','enforced'` _(expression)_
    - :146 `toHaveAttribute` expected `'data-outcome','REJECT'` _(expression)_
    - :147 `toHaveText` expected `'S >= L'` _(literal)_
- `byte surgery names which rule rejected, and the causes stay distinct` — e2e/claims.spec.ts:150
    - :161 `toHaveAttribute` expected `'data-rule',rule` _(expression)_
    - :165 `toBe` expected `cases.length` _(expression)_
- `the Exhibit 01 prediction is returned to and scored once the hostile case is accepted` — e2e/claims.spec.ts:168
    - :172 `toBeHidden` expected _no expected value_ _(none)_
    - :174 `toHaveAttribute` expected `'data-range','omitted'` _(expression)_
    - :175 `toBeVisible` expected _no expected value_ _(none)_
    - :176 `toHaveAttribute` expected `'data-correct','false'` _(expression)_
    - :177 `toContainText` expected `'Not supported by this evidence'` _(literal)_
    - :178 `toContainText` expected `'only'` _(literal)_
- `the prediction verdict renders its chosen label as text, not as markup` — e2e/claims.spec.ts:181
    - :199 `toBeVisible` expected _no expected value_ _(none)_
    - :200 `toHaveCount` expected `0` _(literal)_
    - :201 `toHaveCount` expected `0` _(literal)_
    - :202 `toContainText` expected `'onerror'` _(literal)_
    - :203 `toHaveTitle` expected `/^(?!xss$).*/` _(regex)_
    - :205 `toHaveText` expected `'Your prediction, now that the evidence is in'` _(literal)_
    - :206 `toContainText` expected `'Not supported by this evidence'` _(literal)_
- `the scope exercise scores the learner against the reference answer` — e2e/claims.spec.ts:209
    - :211 `toBeHidden` expected _no expected value_ _(none)_
    - :216 `toHaveAttribute` expected `'data-score','2'` _(expression)_
    - :217 `toHaveAttribute` expected `'data-correct','true'` _(expression)_
    - :218 `toHaveAttribute` expected `'data-correct','false'` _(expression)_
    - :219 `toBeVisible` expected _no expected value_ _(none)_
    - :221 `toHaveAttribute` expected `'data-score','1'` _(expression)_
    - :222 `toHaveAttribute` expected `'data-correct','false'` _(expression)_
    - :224 `toHaveAttribute` expected `'data-score','2'` _(expression)_
    - :225 `toHaveAttribute` expected `'data-correct','true'` _(expression)_
- `byte surgery refuses empty, fractional and out-of-range inputs without a verifier verdict` — e2e/claims.spec.ts:228
    - :236 `toHaveCount` expected `1` _(literal)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :239 `toContainText` expected `'No signature was checked'` _(literal)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :247 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :248 `toContainText` expected `'unmodified canonical signature'` _(literal)_
- `changing a forge scalar retires the old result and ignores an older delayed completion` — e2e/claims.spec.ts:270
    - :274 `expect` expected _no expected value_ _(none)_
    - :275 `toContainText` expected `'Previous result retired'` _(literal)_
    - :276 `toHaveText` expected `'…'` _(literal)_
    - :278 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :280 `toHaveValue` expected `'0'` _(literal)_
    - :281 `toHaveText` expected `'0'` _(literal)_
    - :282 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :283 `toContainText` expected `'k = 0 is the canonical signature'` _(literal)_
- `changing a surgery byte retires the old result and ignores an older delayed completion` — e2e/claims.spec.ts:286
    - :289 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :293 `toContainText` expected `'Previous result retired'` _(literal)_
    - :295 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :297 `toHaveAttribute` expected `'data-outcome','ACCEPT'` _(expression)_
    - :298 `toContainText` expected `'unmodified canonical signature'` _(literal)_
- `an unexpected rejection of the genuine fixture is reported as a mismatch` — e2e/claims.spec.ts:301
    - :311 `toHaveAttribute` expected `'data-outcome','REJECT'` _(expression)_
    - :312 `toHaveClass` expected `/alarm/` _(regex)_
    - :313 `toContainText` expected `'expected to be accepted'` _(literal)_
    - :314 `toContainText` expected `'did not match'` _(literal)_
    - :315 `toContainText` expected `'This genuine signature was accepted'` _(literal)_

**Mutation records** (5 file(s)):

- `audits/mutation-observations.json` (128181 bytes)
- `mutation-evidence-challenge.json` (18371 bytes)
- `scripts/challenge-mutations.mjs` (11680 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `tools/mutations.mjs` (9691 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 26981 bytes):

```markdown
## What It Is

Vector Gate is a browser-only Ed25519 lab about **a verifier that accepts a signature nobody signed.**

After decoding its inputs, Ed25519 verification checks the equation and checks that the scalar `S` is smaller than the group order `L` (RFC 8032 §5.1.7). Leave the range rule out and the verifier still satisfies the five named RFC §7.1 vectors — and still accepts a pinned Wycheproof signature altered by adding `L` to a genuine signature's `S`. This is signature malleability for an already signed message; it does not create a signature on a new message or identify the person who holds a signing key. You switch that check off yourself, watch the forgery go through, build the whole family of them, and switch it back on to watch the same bytes be rejected.

The closing exhibit is the question that follows: the five RFC vectors passed the whole time, so what did passing them establish? That is where conformance cases, adversarial cases, CAVP algorithm validation and CMVP module validation are separated — as parallel claims about different objects, not a ladder.

In the Challenge at the end of the page, students write a short Python program that changes the signature of a signed message, run it in the browser, and measure how often the verifier with the range rule off accepts it.

The equation and hash are real: an inspectable TypeScript verifier performs extended-coordinate Edwards arithmetic and WebCrypto SHA-512. Fixtures are public and pinned. This is variable-time educational code, not production crypto. The page is not a NIST service or accredited laboratory and issues no algorithm/module validation certificate.
```

Full README: https://github.com/systemslibrarian/crypto-lab-vector-gate/blob/HEAD/README.md

---

## Signature Gate

- **slug**: `crypto-lab-confirmer-signatures`
- **repo**: https://github.com/systemslibrarian/crypto-lab-confirmer-signatures
- **live**: https://systemslibrarian.github.io/crypto-lab-confirmer-signatures/
- **commit_sha**: `986098a10f99c53163079f4c59a04e1c6db3afb1` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: SIGNATURES | ZERO-KNOWLEDGE | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #83c5f7
- **MISSING FIELDS**: claims, verification, limitations

**Name (H1)**: Signature Gate  — _read from research/real-pairing/index.html_

**Subtitle**: Ordinary P-256 ECDSA · WebCrypto · SHA-256  — _read from prototype/index.html_

**Description**: Try the problem first: Alice signs a fictional agreement. Bob checks it. Then he forwards the same evidence to Dave, who can check it too. Change the agreement and see both reject it.  — _read from prototype/index.html_

**Why it matters**: A designated confirmer signature can be checked only with help from the signer or the confirmer, so everything rests on the proof exchange. A recording whose equations all pass can still be fabricated: the order of events is part of the proof.  — _read from research/real-pairing/index.html_

**Card copy**: Challenge real BLS12-381 confirmation proofs, then compare a one-message designated-verifier proof that either the branch witness or its verifier can make with a public equation check. The lesson remains a research preview, not a security proof of the complete confirmer scheme.

**Chips**: BLS12-381 · Designated-Verifier Proof · Challenge Timing · Research Preview

**Implements**: BLS signatures `research/real-pairing/core.mjs:136`, BLS12-381 `research/real-pairing/core.mjs:106`, ECDSA `prototype/crypto.mjs:9`, Hash-to-curve `research/real-pairing/core.mjs:81`, P-256 `prototype/crypto.mjs:10`, Pairing `research/real-pairing/core.mjs:89`, SHA-256 `research/real-pairing/core.mjs:74`

**Attacks shown**: _none derived_

**References**: EC point arithmetic, ElGamal, Pedersen commitment, Schnorr, Schnorr identification, Shamir secret sharing, Sigma protocol, Sign-then-Encrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto / @noble/curves / local research protocols

**Spec citations, exactly as written**:

- `10.1007/3-540-45682-1_30` — first seen README.md:57 (2×)
- `10.1007/3-540-48658-5_19` — first seen README.md:58 (2×)
- `10.1007/3-540-68339-9_13` — first seen README.md:59 (3×)
- `10.1007/978-3-319-22174-8_14` — first seen README.md:62 (2×)
- `10.1007/978-3-642-25516-8_28` — first seen README.md:56 (2×)
- `10.1007/bfb0053427` — first seen README.md:55 (2×)
- `10.1016/j.tcs.2015.12.025` — first seen README.md:60 (2×)
- `10.1145/1966913.1966948` — first seen README.md:61 (2×)
- `ASIACRYPT 2001` — first seen README.md:57 (2×)
- `CRYPTO ’94` — first seen README.md:58 (2×)
- `doi.org/10.1007/3-540-45682-1_30` — first seen README.md:57 (2×)
- `doi.org/10.1007/3-540-48658-5_19` — first seen README.md:58 (2×)
- `doi.org/10.1007/3-540-68339-9_13` — first seen README.md:15 (3×)
- `doi.org/10.1007/978-3-319-22174-8_14` — first seen README.md:62 (2×)
- `doi.org/10.1007/978-3-642-25516-8_28` — first seen README.md:56 (2×)
- `doi.org/10.1007/bfb0053427` — first seen README.md:55 (2×)
- `doi.org/10.1016/j.tcs.2015.12.025` — first seen README.md:60 (3×)
- `doi.org/10.1145/1966913.1966948` — first seen README.md:61 (2×)
- `eprint.iacr.org/2011/182` — first seen research/real-pairing/index.html:96 (2×)
- `EUROCRYPT ’94` — first seen README.md:55 (2×)
- `EUROCRYPT ’96` — first seen README.md:59 (2×)
- `EUROCRYPT 1996` — first seen README.md:59 (2×)
- `RFC 6979` — first seen prototype/index.html:100 (2×)
- `RFC 9380` — first seen research/real-pairing/core.mjs:5 (1×)
- `rfc6979` — first seen prototype/index.html:100 (1×)

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (1 file(s)):

- `scripts/dv-mutations.mjs` (9014 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20375 bytes):

```markdown
**Current research status (2026-10-18):** The [real BLS12-381 workbench](https://systemslibrarian.github.io/crypto-lab-confirmer-signatures/real/) computes issuance, signer/confirmer confirmation, and a candidate affirmative inequality proof. The [candidate correction argument](research/real-pairing/DISAVOWAL-PROOF.md) now gives completeness, two-special-soundness and special honest-verifier zero knowledge for the specified prime-order protocol, supported by executable witness extraction. These are local research results, not an independently verified correction of the complete published DCS scheme. Full DCS security remains unestablished. The owner authorized a separate **Advanced · Research Preview** catalog card on 2026-10-18; that listing does not certify the complete scheme.

**Catalog entry:** **Signature Gate** is an Advanced research-preview demo under Public-Key & Signatures. The [project entry URL](https://systemslibrarian.github.io/crypto-lab-confirmer-signatures/) opens the real-pairing workbench; the earlier [ordinary-signature comparison](https://systemslibrarian.github.io/crypto-lab-confirmer-signatures/ordinary.html) and symbolic model remain available.

**The visitor now becomes Bob:** The real-pairing workbench has a four-step guided story, explicit commitment → challenge → answer controls, an altered-claim experiment, and Eve’s passing recording beside its rejection under a different challenge. Explore mode opens all experiments; the evidence view provides public transcript downloads and the [review packet](research/real-pairing/REVIEW-PACKET.md).

**Reproducible verification:** A [separate Python/py_ecc verifier](research/real-pairing/reference/) checks the same public transcripts using a different cryptographic library. CI reproduces fixed vectors, checks polynomial identities and 100,972 small-field extraction cases, tests tampering and verifies actual browser exports. This is not independent expert review or a machine-checked full security proof.

**Kernel-checked mathematics:** The [Lean 4 proof project](research/real-pairing/formal/) proves completeness, explicit witness extraction and OR two-special-soundness in a field model, including the crucial nonzero denominator. It also proves the exact joint honest-branch sampling distribution. Fourteen declarations pass a restricted axiom gate; Pages publication now requires that proof check on the same commit. Concrete BLS12-381/code refinement, the full OR distribution and full DCS security games remain outside the formalization.

**Security repair:** Proof work exposed a vacuous subgroup check: reducing the group-order exponent to zero let an order-two element support a false denial of a valid signature for even challenges. The verifier now uses raw subgroup exponentiation and validates group membership. The new regression reproduces that attack and requires rejection. This is why passing honest examples alone was insufficient.

**Designated-verifier proofs (A-D-09):** The real-pairing workbench now has a fifth chapter implementing the non-interactive designated-verifier proof of [Jakobsson, Sako and Impagliazzo, EUROCRYPT '96, LNCS 1070, pp. 143–154](https://doi.org/10.1007/3-540-68339-9_13), §5. The same verifier accepts a proof made by the signer or confirmer with the branch witness **and** a proof the visitor forges with the secret behind their own verifier key. From the transcript alone, an outsider therefore cannot establish statement truth or proof origin; the visitor can even produce an accepting proof of a statement Alice never signed. A separate publicly verifiable Fiat–Shamir proof of the same relation supplies the transferability contrast, and neither verifier accepts the other's proofs. Any reader can recompute that public proof's equations, but this lab supplies no proof-of-knowledge or soundness theorem for it. The two designated-proof origins are shown to be **exactly** interchangeable on a true statement through the bijection that maps pro

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-confirmer-signatures/blob/HEAD/README.md

---
