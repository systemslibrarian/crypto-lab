# Crypto Lab audit corpus — HASHING & KDFS

Generated 2026-12-29T22:27:46.771Z from 19 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Phantom Vault

- **slug**: `crypto-lab-phantom-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-phantom-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-phantom-vault/
- **commit_sha**: `fb167c1f073c0e455e93b9e00d4dfe5bcfe4f3ef` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: advanced  ·  **--accent**: #3d8ef8
- **MISSING FIELDS**: verification

**Name (H1)**: Phantom Vault  — _read from src/main.ts_

**Subtitle**: Stateless password derivation · PBKDF2 → HMAC-DRBG → rejection sampling  — _read from src/main.ts_

**Description**: Regenerate a site-specific password on demand from a master passphrase plus context, watching PBKDF2 key-stretch, HMAC-DRBG, and rejection sampling build it step by step without saving a password vault.  — _read from src/main.ts_

**Why it matters**: No stored vault means no vault database to breach or sync — the risk moves to your master passphrase and the device deriving from it. Bump the version to request a rotation and verify the observed output; finite password spaces can collide. Service context domain-separates the derivation inputs but cannot make collisions impossible.  — _read from src/main.ts_

**Card copy**: Generate classroom passwords from a passphrase with PBKDF2 and HMAC-DRBG instead of storing them. No vault database is needed, but the passphrase and the device still need protection.

**Chips**: PBKDF2-SHA-256 · HMAC-DRBG · Rejection Sampling

**Implements**: HMAC `src/crypto/hmac-drbg.ts:36`, HMAC-DRBG `src/crypto/hmac-drbg.ts:53`, PBKDF2 `src/crypto/pbkdf2.ts:32`, SHA-256 `src/crypto/hmac-drbg.ts:42`

**Attacks shown**: Brute force `src/main.ts:144`, Dictionary attack `README.md:32`

**References**: Argon2, CTR-DRBG, HKDF, SHA-1, bcrypt, scrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/SP.2012.49` — first seen README.md:129 (2×)
- `10.1109/TDSC.2018.2878697` — first seen README.md:130 (2×)
- `10.1145/1060745.1060815` — first seen README.md:123 (2×)
- `10.1145/1102120.1102168` — first seen README.md:128 (2×)
- `10.17487/RFC2104` — first seen README.md:126 (2×)
- `10.17487/RFC8018` — first seen README.md:124 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:127 (2×)
- `10.6028/NIST.SP.800-90Ar1` — first seen README.md:125 (2×)
- `doi.org/10.1109/SP.2012.49` — first seen README.md:129 (2×)
- `doi.org/10.1109/TDSC.2018.2878697` — first seen README.md:130 (2×)
- `doi.org/10.1145/1060745.1060815` — first seen README.md:123 (2×)
- `doi.org/10.1145/1102120.1102168` — first seen README.md:128 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:126 (2×)
- `doi.org/10.17487/RFC8018` — first seen README.md:124 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:127 (2×)
- `doi.org/10.6028/NIST.SP.800-132` — first seen README.md:112 (1×)
- `doi.org/10.6028/NIST.SP.800-90Ar1` — first seen README.md:111 (3×)
- `FIPS 180-4` — first seen README.md:127 (2×)
- `NIST SP 800-132` — first seen README.md:69 (2×)
- `NIST SP 800-90A` — first seen README.md:125 (2×)
- `NIST SP 800-90A Rev 1` — first seen src/crypto/hmac-drbg.ts:51 (3×)
- `NIST SP 800-90A Rev.1` — first seen README.md:70 (2×)
- `RFC 2104` — first seen README.md:126 (2×)
- `RFC 7914` — first seen README.md:92 (1×)
- `RFC 8018` — first seen README.md:68 (7×)
- `rfc8018` — first seen README.md:113 (1×)
- `SP 800-90A` — first seen README.md:127 (2×)
- `SP 800-90A Rev.1` — first seen README.md:5 (4×)

**README — What Can Go Wrong**:

```text
- Master passphrase compromise cascades globally: if an attacker learns the passphrase, every derived credential can be regenerated.
- Weak or low-entropy passphrase selection: deterministic generation cannot compensate for guessable input material.
- Reusing the same passphrase, context, and output settings reproduces the same password. Distinct inputs can also collide in the finite password space, so check the actual replacement when rotating an account password.
- Incorrect implementation of rejection sampling: modulo-biased mapping would skew distribution and reduce effective password strength.
- Operational misuse of versioning: failing to track version changes can lock users out after rotation.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:14
    - :14 `toHaveValue` expected `before, { timeout: 60_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:15
    - :15 `toHaveAttribute` expected `'data-state', 'done'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:17
    - :17 `toHaveLength` expected `20` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:32
    - :32 `toHaveValue` expected `''` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:39
    - :39 `toHaveValue` expected `'', { timeout: 60_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:40
    - :40 `toHaveAttribute` expected `'data-state', 'done'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:42
    - :42 `toHaveLength` expected `20` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
- `break-it panel recovers a weak passphrase and its pivot matches what the vault itself derives` — e2e/claims.spec.ts:51
    - :59 `toHaveValue` expected `''` _(literal)_
    - :60 `toContainText` expected `'Not the passphrase.'` _(literal)_
    - :67 `toContainText` expected _no expected value_ _(none)_
    - :70 `toHaveText` expected `'password123'` _(literal)_
    - :80 `expect` expected _no expected value_ _(none)_
    - :83 `expect` expected _no expected value_ _(none)_
    - :92 `expect` expected _no expected value_ _(none)_
    - :93 `expect` expected _no expected value_ _(none)_
    - :97 `expect` expected _no expected value_ _(none)_
    - :98 `toContainText` expected `'reachable-support upper bound'` _(literal)_
    - :99 `toContainText` expected `'cannot establish exact collision odds'` _(literal)_
    - :103 `toBe` expected `'github.com'` _(literal)_
    - :104 `toBe` expected `stolen` _(expression)_
    - :110 `toBe` expected `pivotPassword` _(expression)_
- `break-it panel genuinely fails outside the wordlist, and the same credential falls once the list contains it` — e2e/claims.spec.ts:113
    - :122 `toContainText` expected _no expected value_ _(none)_
    - :128 `toContainText` expected _no expected value_ _(none)_
    - :131 `toContainText` expected _no expected value_ _(none)_
    - :134 `toHaveCount` expected `0` _(literal)_
    - :135 `toHaveCount` expected `0` _(literal)_
    - :142 `toContainText` expected _no expected value_ _(none)_
    - :145 `toHaveText` expected `STRONG` _(expression)_
    - :146 `toHaveText` expected `stolen` _(expression)_
    - :147 `toContainText` expected `'was found after 1 guess.'` _(literal)_
    - :159 `toBe` expected `stolen` _(expression)_
    - :162 `toBe` expected `pivotPassword` _(expression)_
- `modulo-bias panel uses exact byte-domain counts and labels run data as observation` — e2e/claims.spec.ts:165
    - :173 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :174 `toContainText` expected `'Exact 256-value mapping'` _(literal)_
    - :175 `toContainText` expected `'Run observation (not a statistical proof)'` _(literal)_
    - :176 `toContainText` expected `'deviation'` _(literal)_
    - :179 `toContainText` expected `/receives \d+ of 256/` _(regex)_
    - :180 `toContainText` expected `/receives exactly \d+ of \d+ accepted values/` _(regex)_
- `the strength readout never certifies a passphrase the Break-it panel recovers` — e2e/claims.spec.ts:193
    - :200 `toHaveValue` expected `'password123'` _(literal)_
    - :201 `toHaveValue` expected `'64'` _(literal)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `expect` expected _no expected value_ _(none)_
    - :211 `toHaveAttribute` expected `'data-state', 'done', {` _(expression)_
    - :215 `toHaveText` expected `'56.9 bits'` _(literal)_
    - :216 `toHaveText` expected `'256.0 bits'` _(literal)_
    - :217 `toContainText` expected `'Actual entropy is not measured'` _(literal)_
    - :218 `toHaveCount` expected `0` _(literal)_
    - :222 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :223 `toHaveText` expected `'password123'` _(literal)_
- `no live panel keeps describing the passphrase after the field is cleared` — e2e/claims.spec.ts:235
    - :244 `toContainText` expected `'Printable-ASCII composition heuristic'` _(literal)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :247 `toBe` expected `''` _(literal)_
    - :250 `toHaveAttribute` expected `'data-state', 'done', {` _(expression)_
    - :255 `toHaveValue` expected `''` _(literal)_
    - :256 `toContainText` expected `'Type a master passphrase above'` _(literal)_
    - :257 `toContainText` expected `'composition ceiling'` _(literal)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :269 `toHaveText` expected `'n/a'` _(literal)_
- `editing a derivation input retires every result it produced` — e2e/claims.spec.ts:283
    - :288 `expect` expected _no expected value_ _(none)_
    - :289 `toBeVisible` expected _no expected value_ _(none)_
    - :294 `toHaveValue` expected `''` _(literal)_
    - :295 `toContainText` expected `'Inputs changed'` _(literal)_
    - :296 `toHaveText` expected `'n/a'` _(literal)_
    - :297 `toHaveCount` expected `0` _(literal)_
    - :298 `toHaveCount` expected `0` _(literal)_
    - :299 `toHaveAttribute` expected `'data-state', 'ready'` _(expression)_
    - :300 `toContainText` expected `'Inputs changed'` _(literal)_
    - :304 `toHaveLength` expected `20` _(literal)_
    - :305 `expect` expected _no expected value_ _(none)_
- `version bounds are shared and Unicode input does not receive an ASCII strength estimate` — e2e/claims.spec.ts:308
    - :313 `toHaveAttribute` expected `'min', '1'` _(expression)_
    - :314 `toHaveAttribute` expected `'max', '999'` _(expression)_
    - :315 `toContainText` expected `'1–999'` _(literal)_
    - :318 `toContainText` expected `'Passphrase estimate withheld'` _(literal)_
    - :319 `toContainText` expected `'outside the printable-ASCII'` _(literal)_
    - :324 `toHaveAttribute` expected `'data-state', 'done', {` _(expression)_
    - :328 `toContainText` expected `'not shown'` _(literal)_
    - :329 `toHaveText` expected `'129.4 bits'` _(literal)_
    - :330 `toContainText` expected `'outside the printable-ASCII'` _(literal)_
- `an in-flight attack is discarded when a new derivation re-arms the panel` — e2e/claims.spec.ts:342
    - :353 `toContainText` expected `'Guess'` _(literal)_
    - :357 `toContainText` expected `'gitlab.example'` _(literal)_
    - :361 `toContainText` expected `'Attack superseded', {` _(expression)_
    - :364 `toHaveCount` expected `0` _(literal)_
    - :369 `toContainText` expected _no expected value_ _(none)_
    - :372 `toHaveText` expected `'password123'` _(literal)_
- `the composition score cannot change the format and seed ceilings at ${width}px` — e2e/claims.spec.ts:376
    - :380 `toContainText` expected `'38 bits'` _(literal)_
    - :381 `toHaveText` expected `'129 bits'` _(literal)_
    - :384 `toContainText` expected `'48 bits'` _(literal)_
    - :385 `toHaveText` expected `'129 bits'` _(literal)_
    - :388 `toHaveText` expected `'414 bits'` _(literal)_
    - :389 `toHaveText` expected `'256 bits'` _(literal)_
    - :393 `toHaveAttribute` expected `'data-state', 'done'` _(expression)_
    - :394 `toHaveText` expected `'47.6 bits'` _(literal)_
    - :395 `toHaveText` expected `'256.0 bits'` _(literal)_
    - :396 `toContainText` expected `'Actual passphrase entropy is unknown'` _(literal)_
    - :402 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (22538 bytes)
- `scripts/challenge-mutations.mjs` (14318 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22464 bytes):

```markdown
## What It Is

Phantom Vault is a stateless password derivation demo that combines PBKDF2-SHA-256, the HMAC_DRBG state-transition algorithm from SP 800-90A Rev.1 §10.1.2, and rejection sampling to deterministically produce service-specific passwords. Its surrounding invocation is a teaching profile: PBKDF2 output is supplied as the seed-like input and deterministic public context bytes are supplied in the nonce position. Those choices do not claim conformance with NIST's entropy-input, nonce, salt, or deployment profiles. The model is symmetric and deterministic: whoever knows the same inputs can regenerate the same output. This is not asymmetric cryptography, zero-knowledge proof storage, or threshold key management, and it does not provide account recovery if the passphrase is lost.

In the Challenge, students write their own attack in Python. They search a small invented wordlist for the master passphrase behind a stolen site password, and they measure how often the attack works.
```

Full README: https://github.com/systemslibrarian/crypto-lab-phantom-vault/blob/HEAD/README.md

---

## Babel Hash

- **slug**: `crypto-lab-babel-hash`
- **repo**: https://github.com/systemslibrarian/crypto-lab-babel-hash
- **live**: https://systemslibrarian.github.io/crypto-lab-babel-hash/
- **commit_sha**: `00b4451f76a470f3fec48913dc652a89ead06b34` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #6ecfff
- **MISSING FIELDS**: verification

**Name (H1)**: babel-hash  — _read from demos/babel-hash/src/main.ts_

**Subtitle**: SHA-256 · SHA3-256 · BLAKE3 · HMAC  — _read from demos/babel-hash/src/main.ts_

**Description**: Flip one input bit to watch the avalanche effect scramble a digest, then run a length-extension attack against bare SHA-256(secret ∥ msg)  — _read from demos/babel-hash/src/main.ts_

**Why it matters**: Using the raw prefix construction H(secret ∥ message)  — _read from demos/babel-hash/src/main.ts_

**Card copy**: SHA-256, SHA3-256 and BLAKE3 side by side: watch one changed bit scramble each output, run a length-extension attack, and see how HMAC stops it.

**Chips**: SHA-256 · SHA3-256 · BLAKE3 · HMAC

**Implements**: BLAKE3 `demos/babel-hash/src/crypto/hash.ts:127`, HMAC `demos/babel-hash/src/crypto/hmac.ts:9`, SHA-256 `demos/babel-hash/src/crypto/length-extension.ts:61`, SHA-3 `demos/babel-hash/src/crypto/hash.ts:123`

**Attacks shown**: Brute force `demos/babel-hash/src/main.ts:827`, Length extension `demos/babel-hash/src/crypto/hmac.ts:7`, Timing side-channel `README.md:24`

**References**: Argon2, Double Ratchet, Grover's algorithm, HKDF, Keccak, MD5, Merkle tree, PBKDF2, SHA-1, SHA-512, SLH-DSA, SPHINCS+, Serpent, Shamir secret sharing, bcrypt, scrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44750-4_1` — first seen README.md:142 (2×)
- `10.1007/978-3-032-25333-0_4` — first seen README.md:142 (2×)
- `10.1007/978-3-642-01001-9_22` — first seen README.md:142 (3×)
- `10.1007/s00145-014-9185-x` — first seen README.md:142 (3×)
- `10.1145/1455526.1455530` — first seen README.md:142 (2×)
- `10.6028/nist.fips.180-4` — first seen README.md:142 (3×)
- `10.6028/nist.fips.202` — first seen README.md:142 (2×)
- `CRYPTO ’95` — first seen demos/babel-hash/index.html:153 (1×)
- `doi.org/10.1007/3-540-44750-4_1` — first seen README.md:142 (2×)
- `doi.org/10.1007/978-3-032-25333-0_4` — first seen README.md:142 (2×)
- `doi.org/10.1007/978-3-642-01001-9_22` — first seen README.md:142 (2×)
- `doi.org/10.1007/s00145-014-9185-x` — first seen README.md:142 (2×)
- `doi.org/10.1145/1455526.1455530` — first seen README.md:142 (2×)
- `doi.org/10.6028/nist.fips.180-4` — first seen README.md:142 (2×)
- `doi.org/10.6028/nist.fips.202` — first seen README.md:142 (2×)
- `ePrint 2026/1120` — first seen README.md:142 (1×)
- `eprint.iacr.org/2006/043` — first seen demos/babel-hash/src/main.ts:828 (1×)
- `eprint.iacr.org/2026/1120` — first seen README.md:117 (4×)
- `eprint.iacr.org/2026/232` — first seen README.md:117 (2×)
- `EUROCRYPT 2026` — first seen demos/babel-hash/index.html:157 (3×)
- `FIPS 180-4` — first seen README.md:59 (5×)
- `FIPS 202` — first seen README.md:32 (5×)
- `RFC 2104` — first seen demos/babel-hash/src/crypto/hmac.ts:4 (1×)
- `RFC 7518` — first seen README.md:31 (1×)
- `RFC 8446` — first seen README.md:31 (1×)
- `rfc2104` — first seen demos/babel-hash/src/crypto/hmac.ts:4 (1×)
- `rfc7518` — first seen README.md:31 (1×)
- `rfc8446` — first seen README.md:31 (1×)

**README — What Can Go Wrong**:

```text
- **Length-extension:** the raw prefix construction `SHA-256(secret || message)` lets an attacker continue from its visible digest without knowing the secret, so that construction is not a safe MAC. This is not a claim that every use of SHA-256 is forgeable.
- **Wrong tool for passwords:** plain hashes are deliberately fast; password storage needs a slow KDF such as bcrypt, scrypt, or Argon2id.
- **Timing leaks:** a secret-dependent early-exit comparison can leak information under a repeatable timing oracle. Delegating HMAC verification to WebCrypto avoids a hand-written string comparison, but the WebCrypto specification does not guarantee constant-time behavior.
- **Over-truncation:** shortening a digest below the needed security level weakens collision and preimage resistance.
- **Hash is not authentication:** compare a fresh digest of the data with an expected digest obtained separately from a trusted or authenticated source. A bare digest does not authenticate the sender. Use a MAC or digital signature when the source must be authenticated.
```

**Claims tested** (demos/babel-hash/e2e/claims.spec.ts, 23 test(s)):

- `(assertions outside a test block)` — demos/babel-hash/e2e/claims.spec.ts:67
    - :67 `toBe` expected `right.length` _(expression)_
- `(assertions outside a test block)` — demos/babel-hash/e2e/claims.spec.ts:87
    - :87 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — demos/babel-hash/e2e/claims.spec.ts:92
    - :92 `toHaveAttribute` expected `'aria-hidden', 'false'` _(expression)_
- `(assertions outside a test block)` — demos/babel-hash/e2e/claims.spec.ts:114
    - :114 `expect` expected _no expected value_ _(none)_
- `avalanche counter, percentage and bit grids all agree with the digests on screen` — demos/babel-hash/e2e/claims.spec.ts:160
    - :166 `toMatch` expected `HEX64` _(expression)_
    - :167 `toMatch` expected `HEX64` _(expression)_
    - :168 `toBe` expected `256` _(literal)_
    - :172 `toBe` expected `hammingDistance(view.originalDigest, view.modifiedDigest)` _(expression)_
    - :175 `toBe` expected `((view.changedBits / view.totalBits) * 100).toFixed(1)` _(expression)_
    - :180 `toBe` expected `sha256Hex(utf8(input))` _(expression)_
    - :181 `toBe` expected `sha256Hex(flipBit(input, 0))` _(expression)_
    - :186 `toHaveCount` expected `2` _(literal)_
    - :189 `toHaveCount` expected `256` _(literal)_
    - :190 `toHaveCount` expected `view.changedBits` _(expression)_
    - :191 `toHaveCount` expected `popcount(digest)` _(expression)_
    - :192 `toHaveCount` expected `256 - popcount(digest)` _(expression)_
- `the flip-position labels describe the bit the page actually flipped` — demos/babel-hash/e2e/claims.spec.ts:196
    - :202 `toHaveAttribute` expected `'max', String(inputBits - 1)` _(expression)_
    - :203 `toBe` expected _no expected value_ _(none)_
    - :208 `toContainText` expected `'Flip bit 11'` _(literal)_
    - :212 `toBe` expected `'Flip: 11 (byte 1, bit 4)'` _(literal)_
    - :213 `toBe` expected `sha256Hex(flipBit(input, 11))` _(expression)_
    - :214 `toBe` expected `hammingDistance(view.originalDigest, view.modifiedDigest)` _(expression)_
- `all three hash functions land near 50% diffusion, each consistent with its own digests` — demos/babel-hash/e2e/claims.spec.ts:217
    - :220 `toHaveCount` expected `3` _(literal)_
    - :229 `toMatch` expected `HEX64` _(expression)_
    - :230 `toMatch` expected `HEX64` _(expression)_
    - :231 `toBe` expected `hammingDistance(view.originalDigest, view.modifiedDigest)` _(expression)_
    - :232 `toBe` expected `((view.changedBits / 256) * 100).toFixed(1)` _(expression)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :236 `expect` expected _no expected value_ _(none)_
    - :241 `toEqual` expected `['SHA-256', 'SHA3-256', 'BLAKE3']` _(expression)_
    - :243 `toBe` expected `6` _(literal)_
    - :247 `toBe` expected `sha256Hex(utf8(input))` _(expression)_
- `the accepted forgery really verifies under the secret the attacker never saw` — demos/babel-hash/e2e/claims.spec.ts:254
    - :259 `toHaveText` expected _no expected value_ _(none)_
    - :262 `toHaveCount` expected `0` _(literal)_
    - :270 `toMatch` expected `HEX64` _(expression)_
    - :271 `toBe` expected `sha256Hex(utf8(DEFAULT_SECRET), utf8(DEFAULT_MESSAGE))` _(expression)_
    - :279 `toBe` expected `gluePaddingBytes` _(expression)_
    - :283 `toBe` expected _no expected value_ _(none)_
    - :290 `toBe` expected `0` _(literal)_
    - :294 `toMatch` expected `HEX64` _(expression)_
    - :295 `toBe` expected `sha256Hex(utf8(DEFAULT_SECRET), hexToBuffer(forgedPayload))` _(expression)_
    - :300 `expect` expected _no expected value_ _(none)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :302 `expect` expected _no expected value_ _(none)_
    - :303 `toBe` expected `utf8(DEFAULT_SECRET).length` _(expression)_
- `the demo computes SHA-256 two independent ways and they agree` — demos/babel-hash/e2e/claims.spec.ts:306
    - :320 `toContainText` expected _no expected value_ _(none)_
    - :325 `toBe` expected `serverMac` _(expression)_
- `a wrong secret-length guess reaches the rejected verdict and says why` — demos/babel-hash/e2e/claims.spec.ts:328
    - :333 `toHaveText` expected _no expected value_ _(none)_
    - :336 `toHaveCount` expected `0` _(literal)_
    - :342 `toBe` expected `sha256Hex(utf8(DEFAULT_SECRET), hexToBuffer(forgedPayload))` _(expression)_
    - :349 `toBe` expected `0` _(literal)_
    - :353 `toHaveText` expected _no expected value_ _(none)_
- `the length sweep finds exactly one accepted guess and names it correctly` — demos/babel-hash/e2e/claims.spec.ts:358
    - :364 `toHaveCount` expected `32` _(literal)_
    - :365 `toHaveCount` expected `1` _(literal)_
    - :366 `toHaveAttribute` expected _no expected value_ _(none)_
    - :372 `expect` expected _no expected value_ _(none)_
    - :379 `toBeVisible` expected _no expected value_ _(none)_
    - :381 `toBeVisible` expected _no expected value_ _(none)_
- `the sweep measures the secret in UTF-8 bytes, not UTF-16 characters` — demos/babel-hash/e2e/claims.spec.ts:384
    - :391 `toBe` expected `9` _(literal)_
    - :392 `toBe` expected `10` _(literal)_
    - :397 `toHaveCount` expected `1` _(literal)_
    - :398 `toHaveAttribute` expected `'data-sweep-guess', '10'` _(expression)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :402 `expect` expected _no expected value_ _(none)_
- `a secret outside the swept range fails the sweep and explains the miss` — demos/babel-hash/e2e/claims.spec.ts:407
    - :413 `toBe` expected `34` _(literal)_
    - :418 `toHaveCount` expected `32` _(literal)_
    - :419 `toHaveCount` expected `0` _(literal)_
    - :420 `expect` expected _no expected value_ _(none)_
    - :423 `toBeVisible` expected _no expected value_ _(none)_
- `an empty secret fails the sweep and says the secret is empty` — demos/babel-hash/e2e/claims.spec.ts:426
    - :433 `toHaveCount` expected `0` _(literal)_
    - :434 `expect` expected _no expected value_ _(none)_
- `HMAC rejects the same extension trick and shows a real HMAC tag` — demos/babel-hash/e2e/claims.spec.ts:443
    - :451 `toHaveText` expected _no expected value_ _(none)_
    - :454 `toHaveCount` expected `0` _(literal)_
    - :461 `toBe` expected `hmacHex(DEFAULT_SECRET, DEFAULT_MESSAGE)` _(expression)_
    - :465 `toBe` expected `lengthPanelForgedPayload` _(expression)_
    - :469 `toMatch` expected `HEX64` _(expression)_
    - :470 `toBe` expected `tag` _(expression)_
    - :471 `toBe` expected _no expected value_ _(none)_
    - :475 `toContainText` expected _no expected value_ _(none)_
    - :478 `toContainText` expected `'timing-safe routine'` _(literal)_
    - :479 `toContainText` expected `'raw prefix construction'` _(literal)_
- `the HMAC tab tracks the secret typed on the length-extension tab` — demos/babel-hash/e2e/claims.spec.ts:482
    - :488 `toHaveText` expected _no expected value_ _(none)_
    - :491 `toBeVisible` expected _no expected value_ _(none)_
- `an empty secret leaves the HMAC tab explained, not stuck computing` — demos/babel-hash/e2e/claims.spec.ts:494
    - :506 `toBeVisible` expected _no expected value_ _(none)_
    - :507 `toContainText` expected `'Computing HMAC view'` _(literal)_
    - :508 `toContainText` expected `'empty'` _(literal)_
    - :509 `toEqual` expected `[]` _(expression)_
    - :515 `toHaveText` expected _no expected value_ _(none)_
- `a shared link carrying an empty secret still explains the HMAC tab` — demos/babel-hash/e2e/claims.spec.ts:520
    - :526 `toBeVisible` expected _no expected value_ _(none)_
    - :527 `toContainText` expected `'Computing HMAC view'` _(literal)_
    - :528 `toContainText` expected `'2. Length extension'` _(literal)_
- `the 1 MiB benchmark reports throughput consistent with the time it measured` — demos/babel-hash/e2e/claims.spec.ts:535
    - :542 `toContainText` expected `'Benchmark complete', {` _(expression)_
    - :547 `toHaveCount` expected `3` _(literal)_
    - :556 `expect` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :563 `toMatch` expected `/^[0-9a-f]{16}…$/u` _(regex)_
    - :568 `toEqual` expected `['SHA-256', 'SHA3-256', 'BLAKE3']` _(expression)_
    - :574 `toEqual` expected `bySpeed.map((row) => row.label)` _(expression)_
    - :579 `toBe` expected `3` _(literal)_
- `a failed benchmark rerun clears stale data and preserves its failure status` — demos/babel-hash/e2e/claims.spec.ts:582
    - :585 `toContainText` expected `'Benchmark complete', {` _(expression)_
    - :595 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :597 `toContainText` expected _no expected value_ _(none)_
    - :601 `toHaveText` expected `'—'` _(literal)_
    - :602 `toHaveText` expected `'—'` _(literal)_
    - :603 `toHaveText` expected `'pending'` _(literal)_
- `the avalanche distribution is internally consistent and agrees with a single flip` — demos/babel-hash/e2e/claims.spec.ts:610
    - :618 `toContainText` expected `'of ${trials - 1}'` _(expression)_
    - :622 `toBe` expected _no expected value_ _(none)_
    - :630 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :632 `toBe` expected _no expected value_ _(none)_
    - :643 `toBe` expected `trials` _(expression)_
    - :648 `expect` expected _no expected value_ _(none)_
    - :655 `toBe` expected `0` _(literal)_
    - :656 `toBe` expected `256` _(literal)_
    - :658 `toBe` expected `ranges[index - 1].hi + 1` _(expression)_
    - :659 `toBe` expected `256` _(literal)_
    - :665 `toHaveAttribute` expected `'style', /--bar-height: 100\.0%/u` _(expression)_
    - :676 `expect` expected _no expected value_ _(none)_
    - :677 `toBe` expected `128` _(literal)_
    - :678 `expect` expected _no expected value_ _(none)_
    - :679 `expect` expected _no expected value_ _(none)_
    - :682 `expect` expected _no expected value_ _(none)_
    - :683 `expect` expected _no expected value_ _(none)_
    - :688 `expect` expected _no expected value_ _(none)_
    - :689 `expect` expected _no expected value_ _(none)_
    - :693 `expect` expected _no expected value_ _(none)_
    - :694 `expect` expected _no expected value_ _(none)_
    - :700 `toBe` expected _no expected value_ _(none)_
- `empty input has no avalanche measurement and typing resumes a real bit flip` — demos/babel-hash/e2e/claims.spec.ts:705
    - :711 `toBeDisabled` expected _no expected value_ _(none)_
    - :712 `toBeDisabled` expected _no expected value_ _(none)_
    - :713 `toHaveText` expected `'No input bit to flip'` _(literal)_
    - :714 `toHaveCount` expected `0` _(literal)_
    - :715 `toContainText` expected `'there are no bits to flip'` _(literal)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :719 `toHaveValue` expected `'abc'` _(literal)_
    - :720 `expect` expected _no expected value_ _(none)_
    - :721 `toBeEnabled` expected _no expected value_ _(none)_
    - :722 `toBeEnabled` expected _no expected value_ _(none)_
    - :723 `toHaveAttribute` expected `'max', '23'` _(expression)_
    - :725 `toBe` expected `sha256Hex(utf8('abc'))` _(expression)_
    - :726 `toBe` expected `sha256Hex(flipBit('abc', 0))` _(expression)_
    - :727 `toBe` expected `hammingDistance(view.originalDigest, view.modifiedDigest)` _(expression)_
    - :730 `toHaveAttribute` expected `'max', '15'` _(expression)_
    - :732 `toContainText` expected `'16 input bits'` _(literal)_
    - :734 `toHaveCount` expected `0` _(literal)_
- `digest targets meet the 24px minimum and preserve keyboard focus at ${width}px` — demos/babel-hash/e2e/claims.spec.ts:738
    - :742 `toHaveCount` expected `512` _(literal)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :753 `expect` expected _no expected value_ _(none)_
    - :754 `toContainText` expected `'flipped because'` _(literal)_
    - :755 `expect` expected _no expected value_ _(none)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (25945 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 10802 bytes):

```markdown
## What It Is

`crypto-lab-babel-hash` is the hash-functions entry in the `crypto-compare` portfolio. The browser demo lives in `demos/babel-hash/`.
```

Full README: https://github.com/systemslibrarian/crypto-lab-babel-hash/blob/HEAD/README.md

---

## MAC Race

- **slug**: `crypto-lab-mac-race`
- **repo**: https://github.com/systemslibrarian/crypto-lab-mac-race
- **live**: https://systemslibrarian.github.io/crypto-lab-mac-race/
- **commit_sha**: `ba13a5e90144b3427f40d30fe98b5f2123386255` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #19c37d
- **MISSING FIELDS**: verification

**Name (H1)**: MAC Race  — _read from src/ui.ts_

**Subtitle**: CRC-32 · HMAC · AES-CMAC · PMAC · Poly1305 · GHASH  — _read from src/ui.ts_

**Description**: Start with a checksum that catches noise but accepts a repaired forgery. Then build keyed tags and trigger the misuse modes — length extension, one-time-key reuse, and timing leakage — that change their verdicts. A raw GHASH toy shows the field algebra that GCM nonce-reuse attacks build on; it does not forge a real GCM tag.  — _read from src/ui.ts_

**Why it matters**: A valid checksum only says the bytes match their public check value. A MAC asks whether the sender knew a secret. Length extension, nonce reuse, and timing leakage show how misuse can still break that promise.  — _read from src/ui.ts_

**Card copy**: Compute HMAC, CMAC, PMAC, Poly1305 and GHASH, then exploit length extension, CBC-MAC splicing, one-time-key reuse and timing leaks. The Python Challenge measures fourteen literature-derived forgery games, including lower-bound—not exact—success for Dual Counter Mode.

**Chips**: HMAC · CMAC · PMAC · Poly1305

**Implements**: AES `src/cmac.ts:39`, AES-CBC `src/challenge/lecture/primitives.ts:46`, CMAC `src/challenge/lecture/primitives.ts:63`, CRC-32 `src/crc/crc32.ts:14`, GHASH `src/ghash.ts:97`, HMAC `src/challenge/lecture/primitives.ts:67`, PMAC `src/pmac/pmac.ts:178`, Poly1305 `src/poly1305.ts:110`, SHA-256 `src/challenge/lecture/primitives.ts:67`

**Attacks shown**: Brute force `src/poly1305.ts:142`, Key recovery `src/poly1305.ts:148`, Length extension `src/lengthext.ts:111`, Timing side-channel `src/timing.ts:127`

**Comment-only (named in code comments, not executed)**: AES-GCM `src/ghash.ts:140`

**References**: AES-GCM, BLAKE3, ChaCha20, ChaCha20-Poly1305, MD5, SHA-1, SHA-3, SHA-512, Simon, TLS 1.3

**Standards body**: IEEE, IETF, NIST

**Implementation**: WebCrypto AES / local TypeScript and Python CMAC, PMAC, Poly1305, GHASH, SHA-256, CRC and teaching attack implementations

**Spec citations, exactly as written**:

- `10.1006/jcss.1999.1694` — first seen README.md:223 (1×)
- `10.1007/3-540-44598-6_12` — first seen README.md:224 (1×)
- `10.1007/3-540-44987-6_32` — first seen README.md:229 (1×)
- `10.1007/3-540-68697-5_1` — first seen README.md:222 (1×)
- `10.1007/978-3-540-39887-5_11` — first seen README.md:225 (1×)
- `10.1007/978-3-540-85174-5_9` — first seen README.md:226 (1×)
- `10.1007/s00145-008-9026-x` — first seen README.md:228 (1×)
- `10.1109/sp.2013.42` — first seen README.md:227 (1×)
- `CRYPTO ’96` — first seen README.md:222 (1×)
- `CRYPTO 2000` — first seen README.md:224 (1×)
- `CRYPTO 2008` — first seen README.md:226 (1×)
- `doi.org/10.1006/jcss.1999.1694` — first seen README.md:223 (1×)
- `doi.org/10.1007/3-540-44598-6_12` — first seen README.md:224 (1×)
- `doi.org/10.1007/3-540-44987-6_32` — first seen README.md:229 (1×)
- `doi.org/10.1007/3-540-68697-5_1` — first seen README.md:222 (1×)
- `doi.org/10.1007/978-3-540-39887-5_11` — first seen README.md:225 (1×)
- `doi.org/10.1007/978-3-540-85174-5_9` — first seen README.md:226 (1×)
- `doi.org/10.1007/s00145-008-9026-x` — first seen README.md:228 (1×)
- `doi.org/10.1109/sp.2013.42` — first seen README.md:227 (1×)
- `doi.org/10.46586/tches.v2026.i3.1205-1227` — first seen README.md:81 (2×)
- `doi.org/10.46586/tosc.v2025.i3.261-288` — first seen README.md:82 (2×)
- `eprint.iacr.org/2020/656` — first seen README.md:90 (1×)
- `eprint.iacr.org/2026/2707` — first seen README.md:93 (2×)
- `EUROCRYPT 2001` — first seen README.md:229 (1×)
- `EUROCRYPT 2002` — first seen README.md:153 (1×)
- `FIPS 198-1` — first seen README.md:9 (2×)
- `NIST SP 800-38A` — first seen README.md:181 (1×)
- `NIST SP 800-38B` — first seen README.md:19 (4×)
- `NIST SP 800-38D` — first seen README.md:85 (4×)
- `RFC 4231` — first seen README.md:143 (1×)
- `RFC 4493` — first seen README.md:182 (2×)
- `RFC 8439` — first seen README.md:84 (9×)
- `rfc8439` — first seen README.md:84 (4×)
- `SP 800-38A` — first seen README.md:186 (1×)
- `SP 800-38B` — first seen README.md:184 (1×)

**README — What Can Go Wrong**:

```text
- Raw CBC-MAC accepts a spliced longer message when lengths are unrestricted. An agreed-length receiver must share that restriction with its sender. The length-prepended and CMAC controls also test the recipe against their own oracles; they use separate keys, because exposing raw CBC-MAC under a CMAC key creates a different cross-protocol attack.
- The CRC conclusion applies to bare, public CRC-32. A larger keyed nonlinear construction may contain a CRC register; any authentication claim belongs to the complete construction, not to the CRC component alone. Mundja is included only as historical design evidence, not as a production recommendation.
- HMAC's algorithmic security does not establish implementation leakage resistance. Lecomte et al. report 21% HMAC-SHA-256 key recovery with 1,250 traces in a profiled multiposition-EM experiment on an STM32F303. Their attack did not require control or knowledge of the input. Those device, profiling and trace conditions are essential; this browser performs no physical-side-channel or compiled-code constant-time evaluation. See [the primary paper](https://doi.org/10.46586/tches.v2026.i3.1205-1227).
- A secure HMAC still authenticates bytes, not an abstract request structure. Naive concatenation maps both `(00, 1, 1101)` and `(001, 11, 01)` to `0011101`; canonical injective encoding must preserve every field boundary, empty field and field order. See [Furuya and Minematsu](https://doi.org/10.46586/tosc.v2025.i3.261-288).
- Prefix-MAC length extension with bare SHA-256(secret || message): an attacker can forge a valid MAC for extended data without knowing the secret, which is demonstrated in the length-extension panel.
- Poly1305 one-time key reuse breaks message authenticity. The in-app demo narrows `r` to 16 bits for simple classroom brute force, not because full-size single-block reuse is intractable. For known single-block messages, reduction modulo 2^130−5 removes the large pre-reduction quotient, leaving a small number of tag-truncation carry candidates; an additional observation may be needed to distinguish them. Two tags do not universally identify one key, and arbitrary multi-block cases have different polynomial equations. The displayed forgery is checked by the real authenticator with the deliberately narrowed key. See [RFC 8439 §2.5](https://www.rfc-editor.org/rfc/rfc8439.html#section-2.5).
- Real GCM uses padded AAD/ciphertext, the mandatory length block and the nonce-derived mask `E_K(J0)` (NIST SP 800-38D algorithms 4/5). `H=E_K(0^128)` stays the same for a fixed key even across distinct nonces. With equal-length one-block ciphertexts, no AAD and full tags under one key/nonce, tag differences involve `H²`, not the toy's `H`. Local toy acceptance does not demonstrate a real GCM forgery.
- GHASH nonce reuse in GCM contexts: because GHASH is linear over GF(2^128), nonce reuse can expose relationships that permit forgery and broader AEAD failure.
- Non-constant-time MAC comparison: byte-by-byte early-exit checks leak timing information that helps attackers recover or validate tag bytes incrementally.
- CMAC implementation mistakes (subkey/padding/final-block handling): incorrect K1/K2 derivation or final block processing can produce incompatible or insecure tags.
- PMAC implementation mistakes can break interoperability or authenticity if the Gray-code offset recurrence, block position, 10* padding, or complete-final-block `L·x^-1` adjustment changes. This lab pins the 2002 construction rather than silently mixing in later PMAC refinements.
- For classical queries against the original PMAC family, security analysis tracks the number of queries `q`, maximum message length `ℓ` in blocks and total queried blocks `σ`; the bounds are message-length dependent. Length-independent results belong to named later variants and restrictions, and one two-powering-mask proof has an unresolved gap. The browser's dependency waves do not measure or prove any of those bounds. See [Chakraborty et 
```

**Claims tested** (e2e/claims.spec.ts, 34 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:27
    - :27 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:38
    - :38 `toBe` expected `digest` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toHaveText` expected `'HMAC'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:60
    - :60 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:70
    - :70 `toHaveLength` expected `y.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `toBe` expected `bitwiseCrc(after)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:97
    - :97 `toBe` expected `actual === sent` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toHaveText` expected `expected` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:104
    - :104 `toHaveClass` expected _no expected value_ _(none)_
- `HMAC: the tag is the last step of its own derivation, and the server accepts only that tag` — e2e/claims.spec.ts:113
    - :119 `toContainText` expected `'HMAC-SHA-256 tag'` _(literal)_
    - :129 `toBe` expected `outer` _(expression)_
    - :130 `toBe` expected `inner` _(expression)_
    - :131 `toBe` expected `tag256` _(expression)_
    - :134 `toHaveValue` expected `tag256` _(expression)_
- `HMAC avalanche: each bit-diff grid counts the cells it drew, and ~half the tag bits flip` — e2e/claims.spec.ts:152
    - :157 `toContainText` expected `'HMAC-SHA-256 tag'` _(literal)_
    - :167 `toBe` expected `total` _(expression)_
    - :168 `toBe` expected `flipped` _(expression)_
    - :169 `toBe` expected `256` _(literal)_
    - :170 `toBeCloseTo` expected `(flipped / total) * 100, 1` _(expression)_
    - :174 `expect` expected _no expected value_ _(none)_
    - :175 `expect` expected _no expected value_ _(none)_
- `HMAC empty-message avalanche uses the displayed empty input and labels its comparison honestly` — e2e/claims.spec.ts:179
    - :187 `toHaveValue` expected `displayed` _(expression)_
    - :188 `toContainText` expected _no expected value_ _(none)_
    - :191 `toHaveCount` expected `256` _(literal)_
- `editing an HMAC or CMAC verification input clears a stale accepted verdict` — e2e/claims.spec.ts:194
    - :201 `toHaveText` expected `'input changed — verify again'` _(literal)_
    - :202 `toHaveClass` expected `/verdict-idle/` _(regex)_
    - :209 `toHaveText` expected `'input changed — verify again'` _(literal)_
    - :210 `toHaveClass` expected `/verdict-idle/` _(regex)_
- `CMAC: the 10* padding and K1/K2 steps feed the tag the server accepts` — e2e/claims.spec.ts:217
    - :221 `toContainText` expected `'Final encrypt'` _(literal)_
    - :230 `toBe` expected `k2` _(expression)_
    - :235 `toBe` expected `'${messageHex}80'` _(expression)_
    - :236 `toBe` expected `xorHex(padded, k2)` _(expression)_
    - :238 `toHaveValue` expected `tag` _(expression)_
- `Poly1305: reusing the one-time key recovers r and the server accepts the forged tag` — e2e/claims.spec.ts:252
    - :259 `toHaveText` expected `'run the attack first'` _(literal)_
    - :260 `toHaveClass` expected `/verdict-idle/` _(regex)_
    - :265 `toHaveLength` expected `32` _(literal)_
    - :268 `toContainText` expected `'Solved r'` _(literal)_
    - :279 `toBe` expected `bits` _(expression)_
    - :280 `toBe` expected `16` _(literal)_
    - :281 `expect` expected _no expected value_ _(none)_
    - :285 `toBe` expected `tag2` _(expression)_
    - :286 `toBe` expected `tag1` _(expression)_
    - :287 `toBe` expected `tag2` _(expression)_
    - :290 `expect` expected _no expected value_ _(none)_
- `Raw GHASH toy: printed deltas match the XORs and the local product comparison verifies` — e2e/claims.spec.ts:299
    - :305 `toHaveText` expected `'run the attack first'` _(literal)_
    - :309 `toContainText` expected `'GHASH output'` _(literal)_
    - :313 `toBe` expected `y` _(expression)_
    - :317 `toContainText` expected `'Recovered H'` _(literal)_
    - :327 `toBe` expected `xorHex(c1[1], c2[1])` _(expression)_
    - :328 `toBe` expected `xorHex(c1[2], c2[2])` _(expression)_
    - :331 `expect` expected _no expected value_ _(none)_
    - :332 `expect` expected _no expected value_ _(none)_
    - :333 `toHaveLength` expected `32` _(literal)_
    - :338 `toHaveCount` expected `6` _(literal)_
    - :341 `toHaveCount` expected `128` _(literal)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :359 `toHaveText` expected `String(guess)` _(expression)_
    - :361 `toContainText` expected `'Guessed secret length: ${guess}'` _(expression)_
    - :363 `toHaveText` expected `'forged — submit it'` _(literal)_
    - :366 `toHaveText` expected `'forged — submit it'` _(literal)_
- `length extension: exactly one secret-length guess forges a tag the broken server accepts, and HMAC rejects them all` — e2e/claims.spec.ts:371
    - :378 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :381 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :384 `toBe` expected `hmacTag` _(expression)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :396 `toBe` expected `'REJECTED'` _(literal)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :401 `expect` expected _no expected value_ _(none)_
    - :403 `toBe` expected `'REJECTED'` _(literal)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :405 `expect` expected _no expected value_ _(none)_
    - :411 `toHaveLength` expected `1` _(literal)_
    - :418 `toBe` expected `rawTag` _(expression)_
    - :421 `toBeVisible` expected _no expected value_ _(none)_
    - :422 `toHaveText` expected `'comment=10&uid=7'` _(literal)_
    - :423 `toHaveText` expected `'&admin=true'` _(literal)_
    - :424 `toContainText` expected `'guessed secret = ${high}B'` _(expression)_
- `length extension regression: a new forgery drops the previous servers verdicts` — e2e/claims.spec.ts:427
    - :432 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :443 `toContainText` expected `'Guessed secret length: 9'` _(literal)_
    - :445 `expect` expected _no expected value_ _(none)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :449 `toHaveText` expected `'REJECTED'` _(literal)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :456 `expect` expected _no expected value_ _(none)_
- `timing table: the summary reports the spread of the rows printed above it` — e2e/claims.spec.ts:463
    - :467 `toHaveCount` expected `3` _(literal)_
    - :474 `toHaveLength` expected `3` _(literal)_
    - :475 `toMatch` expected `/Mismatch at/` _(regex)_
    - :486 `expect` expected _no expected value_ _(none)_
    - :487 `expect` expected _no expected value_ _(none)_
    - :491 `expect` expected _no expected value_ _(none)_
    - :496 `expect` expected _no expected value_ _(none)_
- `timing attack: byte-by-byte recovery matches the true tag using 256 oracle queries per byte` — e2e/claims.spec.ts:499
    - :507 `toContainText` expected `'True tag', { timeout: 60_000 }` _(expression)_
    - :517 `toHaveLength` expected `32` _(literal)_
    - :518 `toBe` expected `trueTag.slice(0, wanted * 2)` _(expression)_
    - :519 `toBe` expected `'.'.repeat(32 - wanted * 2)` _(expression)_
    - :522 `toBe` expected `wanted` _(expression)_
    - :523 `toBe` expected `'✅ YES'` _(literal)_
    - :526 `toBe` expected `256 * wanted` _(expression)_
    - :527 `toBe` expected `256 * wanted` _(expression)_
    - :529 `expect` expected _no expected value_ _(none)_
    - :531 `toHaveText` expected _no expected value_ _(none)_
    - :534 `toHaveAttribute` expected `'style', /width:\s*100%/` _(expression)_
- `timing attack: bytes 1-15 come from timing; byte 16 only from accept/reject` — e2e/claims.spec.ts:537
    - :543 `expect` expected _no expected value_ _(none)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :546 `expect` expected _no expected value_ _(none)_
    - :547 `expect` expected _no expected value_ _(none)_
    - :548 `expect` expected _no expected value_ _(none)_
    - :549 `expect` expected _no expected value_ _(none)_
    - :553 `toContainText` expected `'Total oracle queries', { timeout: 60_000 }` _(expression)_
    - :558 `toBe` expected `trueTag` _(expression)_
    - :559 `toEqual` expected `['16', '✅ YES']` _(expression)_
    - :563 `toBe` expected `15 * 256` _(expression)_
    - :568 `toBe` expected `trueTag.slice(30)` _(expression)_
    - :570 `toBe` expected `Number.parseInt(trueTag.slice(30), 16) + 1` _(expression)_
    - :573 `toBe` expected `15 * 256 + tries` _(expression)_
    - :574 `expect` expected _no expected value_ _(none)_
    - :575 `expect` expected _no expected value_ _(none)_
    - :577 `toHaveText` expected _no expected value_ _(none)_
    - :580 `toHaveAttribute` expected `'style', /width:\s*100%/` _(expression)_
- `CRC catches noise, then the same receiver accepts a repaired forgery and any forced target` — e2e/claims.spec.ts:587
    - :589 `toHaveText` expected `bitwiseCrc([...new TextEncoder().encode('PAY $0010 TO ALICE')]).toString(16).padStart(8, '0')` _(expression)_
    - :594 `toBe` expected `flips` _(expression)_
    - :595 `toBe` expected `flips` _(expression)_
    - :599 `toBe` expected `sent` _(expression)_
    - :600 `toHaveText` expected `'✗ CORRUPTION CAUGHT'` _(literal)_
    - :601 `toBeVisible` expected _no expected value_ _(none)_
    - :605 `toBeDisabled` expected _no expected value_ _(none)_
    - :606 `toBeVisible` expected _no expected value_ _(none)_
    - :609 `toBe` expected `burst.sent` _(expression)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :614 `toBe` expected `burstFlips` _(expression)_
    - :618 `toBe` expected `bitwiseCrc(naive.before)` _(expression)_
    - :619 `toBe` expected `naive.sent` _(expression)_
    - :620 `toHaveText` expected `'✗ REJECTED'` _(literal)_
    - :621 `toBeVisible` expected _no expected value_ _(none)_
    - :625 `toEqual` expected `naive.after` _(expression)_
    - :626 `toBe` expected `repaired.sent` _(expression)_
    - :627 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :631 `toBe` expected `repaired.actual` _(expression)_
    - :632 `toBe` expected `repaired.actual` _(expression)_
    - :633 `toBe` expected `repaired.actual` _(expression)_
    - :636 `toHaveText` expected `'⚠ CRC VALID — AND FORGED'` _(literal)_
    - :639 `toBe` expected `forced.before.length + 4` _(expression)_
    - :640 `toEqual` expected `forced.before` _(expression)_
    - :641 `toBe` expected `0xa1b2c3d4` _(expression)_
    - :642 `toBe` expected `0xa1b2c3d4` _(expression)_
    - :643 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :646 `toContainText` expected `'CRC-32 detects accidental corruption; it does not detect deliberate changes, because anyone can recompute it.'` _(literal)_
- `HMAC rejects the same forged bytes until the key-leak toggle is explicitly enabled` — e2e/claims.spec.ts:649
    - :651 `toBeChecked` expected _no expected value_ _(none)_
    - :652 `toBeDisabled` expected _no expected value_ _(none)_
    - :657 `toEqual` expected `crc.after` _(expression)_
    - :658 `toHaveText` expected `'✗ REJECTED'` _(literal)_
    - :659 `toHaveClass` expected `/verdict-reject/` _(regex)_
    - :660 `toContainText` expected `'Genuine original control: ACCEPTED'` _(literal)_
    - :661 `toBeVisible` expected _no expected value_ _(none)_
    - :663 `toBeEnabled` expected _no expected value_ _(none)_
    - :664 `toHaveText` expected `'⚠ CRC VALID — AND FORGED'` _(literal)_
    - :666 `toHaveText` expected `'✗ REJECTED'` _(literal)_
    - :668 `toBeDisabled` expected _no expected value_ _(none)_
    - :669 `toBeDisabled` expected _no expected value_ _(none)_
    - :670 `toHaveText` expected `'⚠ CRC VALID — AND FORGED'` _(literal)_
    - :671 `toContainText` expected `'With the leaked key'` _(literal)_
    - :673 `toHaveText` expected `'⚠ TAG VALID — AND FORGED'` _(literal)_
    - :674 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :675 `toContainText` expected `'HMAC requires a secret key and an implementation that protects key-dependent computations from leakage.'` _(literal)_
    - :677 `toBeChecked` expected _no expected value_ _(none)_
- `an in-flight HMAC result cannot restore a verdict after an edit or key rotation` — e2e/claims.spec.ts:680
    - :696 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :697 `expect` expected _no expected value_ _(none)_
    - :702 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :703 `expect` expected _no expected value_ _(none)_
- `checksum edits retire verdicts; identical input, invalid targets and length changes are handled` — e2e/claims.spec.ts:706
    - :710 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :712 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :714 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :716 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :717 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :720 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :723 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :726 `toContainText` expected `'equal byte lengths'` _(literal)_
    - :727 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :730 `toHaveText` expected `'Target CRC must be exactly 8 hex digits.'` _(literal)_
    - :732 `toHaveText` expected `'00000000'` _(literal)_
    - :734 `toContainText` expected `'Add message bytes'` _(literal)_
- `guided tour highlights the nine panels in pedagogical order` — e2e/claims.spec.ts:741
    - :749 `toHaveCount` expected `1` _(literal)_
    - :750 `toHaveAttribute` expected `'id', order[step]!` _(expression)_
    - :751 `toHaveText` expected `'Lesson ${step + 1} of ${order.length}'` _(expression)_
    - :752 `toHaveText` expected `new RegExp('^${step + 1}\\.')` _(expression)_
    - :753 `toHaveURL` expected `new RegExp('#${order[step]}$')` _(expression)_
    - :759 `toHaveCount` expected `0` _(literal)_
    - :760 `toHaveText` expected `'Tour complete — explore freely'` _(literal)_
    - :761 `toBeHidden` expected _no expected value_ _(none)_
- `guided tour steps write the lesson to the address; back, reload and links agree` — e2e/claims.spec.ts:764
    - :768 `toBeVisible` expected _no expected value_ _(none)_
    - :770 `toHaveURL` expected `/#p0$/` _(regex)_
    - :771 `toBeVisible` expected _no expected value_ _(none)_
    - :773 `toHaveURL` expected `/#p1$/` _(regex)_
    - :774 `toBeVisible` expected _no expected value_ _(none)_
    - :775 `toBeHidden` expected _no expected value_ _(none)_
    - :777 `toHaveURL` expected `/#p5$/` _(regex)_
    - :778 `toBeVisible` expected _no expected value_ _(none)_
    - :782 `toHaveURL` expected `/#p1$/` _(regex)_
    - :783 `toBeVisible` expected _no expected value_ _(none)_
    - :784 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :785 `toHaveText` expected `'Lesson 2 of 9'` _(literal)_
    - :786 `toHaveText` expected `/^2\. HMAC/` _(regex)_
    - :787 `toHaveAttribute` expected `'id', 'p1'` _(expression)_
    - :791 `toHaveURL` expected `/#p5$/` _(regex)_
    - :792 `toBeVisible` expected _no expected value_ _(none)_
    - :793 `toHaveText` expected `'Lesson 3 of 9'` _(literal)_
    - :798 `toHaveURL` expected `/#p2$/` _(regex)_
    - :799 `toHaveText` expected `'Lesson 5 of 9'` _(literal)_
    - :801 `toHaveURL` expected `/#p8$/` _(regex)_
    - :802 `toBeVisible` expected _no expected value_ _(none)_
    - :803 `toHaveText` expected `'Lesson 6 of 9'` _(literal)_
    - :808 `toHaveURL` expected `new RegExp('#${id}$')` _(expression)_
    - :809 `toBeVisible` expected _no expected value_ _(none)_
    - :811 `toHaveText` expected `'Lesson 1 of 9'` _(literal)_
    - :813 `toHaveURL` expected `/#challenge$/` _(regex)_
    - :814 `toBeVisible` expected _no expected value_ _(none)_
    - :815 `toHaveCount` expected `0` _(literal)_
    - :816 `toBeHidden` expected _no expected value_ _(none)_
    - :817 `toBeVisible` expected _no expected value_ _(none)_
    - :822 `toHaveURL` expected `/#p1$/` _(regex)_
    - :824 `toBeVisible` expected _no expected value_ _(none)_
    - :825 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :826 `toBeHidden` expected _no expected value_ _(none)_
    - :831 `toBeVisible` expected _no expected value_ _(none)_
    - :832 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :833 `toBeHidden` expected _no expected value_ _(none)_
- `nothing marked hidden is painted` — e2e/claims.spec.ts:848
    - :852 `expect` expected _no expected value_ _(none)_
    - :866 `toEqual` expected `[]` _(expression)_
    - :872 `toBeEnabled` expected _no expected value_ _(none)_
- `CBC-MAC one-query splice is derived from public bytes and accepted with alarm semantics` — e2e/claims.spec.ts:874
    - :876 `toHaveValue` expected `'16'` _(literal)_
    - :877 `toBeEnabled` expected _no expected value_ _(none)_
    - :878 `toHaveText` expected `'✓ honest tag verified'` _(literal)_
    - :880 `toHaveText` expected `'1'` _(literal)_
    - :881 `toBeVisible` expected _no expected value_ _(none)_
    - :883 `toHaveText` expected `expected` _(expression)_
    - :884 `toHaveText` expected `tag` _(expression)_
    - :885 `toHaveText` expected `tag` _(expression)_
    - :886 `toHaveText` expected `'✕ ACCEPTED — FORGED'` _(literal)_
    - :887 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :888 `toHaveText` expected `'Block alignment: PASS; tag equality: PASS.'` _(literal)_
    - :889 `toHaveText` expected `'TAG VALID — AND FORGED'` _(literal)_
    - :890 `toHaveText` expected `cbcNegative` _(expression)_
    - :891 `toBeVisible` expected _no expected value_ _(none)_
    - :893 `toHaveCount` expected `2` _(literal)_
    - :894 `toHaveText` expected `m` _(expression)_
    - :895 `toHaveText` expected `tag` _(expression)_
    - :896 `toHaveText` expected `m` _(expression)_
    - :897 `toHaveText` expected `tag` _(expression)_
    - :898 `toHaveText` expected `tag` _(expression)_
- `CBC-MAC fixes reject with the actual length or tag cause, including own-oracle recipes` — e2e/claims.spec.ts:901
    - :903 `toHaveText` expected `'✓ rejected — wrong length'` _(literal)_
    - :904 `toHaveClass` expected `/verdict-accept/` _(regex)_
    - :905 `toHaveText` expected `'00000000000000000000000000000020'` _(literal)_
    - :908 `toHaveText` expected `'✓ rejected — tag mismatch'` _(literal)_
    - :910 `toHaveText` expected `m + xorHex(m, ownTag)` _(expression)_
    - :911 `toHaveText` expected `ownTag` _(expression)_
    - :912 `toHaveText` expected `'✓ rejected — tag mismatch'` _(literal)_
    - :913 `toHaveClass` expected `/verdict-accept/` _(regex)_
    - :914 `toContainText` expected `'Honest tag verification: PASS'` _(literal)_
    - :917 `toHaveText` expected `'✕ ACCEPTED — FORGED'` _(literal)_
    - :918 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :919 `toContainText` expected `'Agreement must constrain both ends'` _(literal)_
- `CBC-MAC general two-tag splice supports one and multiple blocks and real converging chains` — e2e/claims.spec.ts:922
    - :928 `toHaveText` expected `'2'` _(literal)_
    - :929 `toHaveText` expected `a + xorHex(b.slice(0, 32), tag) + b.slice(32)` _(expression)_
    - :930 `toHaveText` expected `target` _(expression)_
    - :931 `toHaveText` expected `'✕ ACCEPTED — FORGED'` _(literal)_
    - :934 `toHaveText` expected `a + xorHex(b.slice(0, 32), ownTag) + b.slice(32)` _(expression)_
    - :935 `toHaveText` expected `'✓ rejected — tag mismatch'` _(literal)_
    - :938 `toHaveCount` expected `(m!.length + other!.length) / 16` _(expression)_
    - :940 `toBe` expected `await rows.nth(i).locator('[data-cbc="honest-value"]').innerText()` _(expression)_
    - :942 `toHaveText` expected `target` _(expression)_
- `CBC-MAC validation, no-op preservation and edits or rotation retire all claims` — e2e/claims.spec.ts:946
    - :949 `toBeVisible` expected _no expected value_ _(none)_
    - :950 `toBeHidden` expected _no expected value_ _(none)_
    - :951 `toBeDisabled` expected _no expected value_ _(none)_
    - :952 `toHaveText` expected `'inputs changed — run again'` _(literal)_
    - :953 `toBe` expected `firstTag` _(expression)_
    - :955 `toContainText` expected `'NOT_BLOCK_ALIGNED: Received 5 bytes; next valid length is 16'` _(literal)_
    - :956 `toBeHidden` expected _no expected value_ _(none)_
    - :958 `toContainText` expected `'EMPTY_MESSAGE'` _(literal)_
    - :960 `toHaveText` expected `/^c3a9/` _(regex)_
    - :961 `toBeHidden` expected _no expected value_ _(none)_
    - :963 `toBeHidden` expected _no expected value_ _(none)_
- `CBC-MAC late AES completions cannot restore retired verdicts` — e2e/claims.spec.ts:966
    - :983 `toContainText` expected `'retired'` _(literal)_
    - :984 `toHaveCount` expected `0` _(literal)_
    - :985 `toBeDisabled` expected _no expected value_ _(none)_
    - :986 `toBeVisible` expected _no expected value_ _(none)_
- `the RFC 8439 and Lucky 13 callouts quote their sources` — e2e/claims.spec.ts:992
    - :997 `expect` expected _no expected value_ _(none)_
    - :1000 `expect` expected _no expected value_ _(none)_
    - :1002 `expect` expected _no expected value_ _(none)_
    - :1003 `toMatch` expected `/Wireguard|WireGuard/` _(regex)_
    - :1007 `expect` expected _no expected value_ _(none)_
    - :1008 `expect` expected _no expected value_ _(none)_
    - :1009 `expect` expected _no expected value_ _(none)_
    - :1010 `expect` expected _no expected value_ _(none)_
    - :1011 `expect` expected _no expected value_ _(none)_

**Mutation records** (7 file(s)):

- `cbcmac-mutation-evidence.json` (9099 bytes)
- `docs/evidence/challenge-mutations.json` (25438 bytes)
- `scripts/challenge-mutations.json` (8346 bytes)
- `scripts/check-cbcmac-mutations.mjs` (4760 bytes)
- `scripts/check-challenge-mutations.mjs` (9734 bytes)
- `scripts/check-crc-mutations.mjs` (3893 bytes)
- `scripts/check-pmac-mutations.mjs` (8391 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 34401 bytes):

```markdown
Primitives: CRC-32/ISO-HDLC · HMAC-SHA-256 · HMAC-SHA-512 · Raw CBC-MAC · AES-CMAC · PMAC (Black–Rogaway 2002) · Poly1305 · GHASH
```

Full README: https://github.com/systemslibrarian/crypto-lab-mac-race/blob/HEAD/README.md

---

## KDF Chain

- **slug**: `crypto-lab-kdf-chain`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kdf-chain
- **live**: https://systemslibrarian.github.io/crypto-lab-kdf-chain/
- **commit_sha**: `436293df261af67fc82002b33f85eeea9e74f1dc` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #58a6ff
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: KDF Chain  — _read from src/ui.ts_

**Subtitle**: HKDF · PBKDF2 · scrypt · Argon2id  — _read from src/ui.ts_

**Description**: Derive keys with four KDFs side by side — stretch a low-entropy password, expand a high-entropy secret, and fan one root out into many keys, with live timing and RFC test vectors.  — _read from src/ui.ts_

**Why it matters**: The wrong KDF is why leaked password databases still get cracked. Salt, memory-hardness, and domain separation decide how ruinously expensive an attacker’s offline guessing becomes.  — _read from src/ui.ts_

**Card copy**: Turn passwords and secrets into keys with HKDF, PBKDF2, scrypt and Argon2id side by side. Tune the settings, time them for real, and use a decision tree to choose one.

**Chips**: HKDF · PBKDF2 · scrypt · Argon2id

**Implements**: Argon2 `src/argon2.ts:13`, HKDF `src/hkdf.ts:14`, HMAC `src/pbkdf2.ts:105`, PBKDF2 `src/pbkdf2.ts:20`, scrypt `src/scrypt.ts:43`, SHA-256 `src/pbkdf2.ts:41`, SHA-512 `src/pbkdf2.ts:48`

**Attacks shown**: Side-channel (unspecified) `src/decision.ts:59`

**References**: BLAKE2, ChaCha20, ChaCha20-Poly1305, Diffie-Hellman, Double Ratchet, MD5, Noise protocol, Poly1305, Salsa20, TLS 1.3, bcrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-56617-7_2` — first seen README.md:69 (2×)
- `10.1007/978-3-540-45146-4_36` — first seen README.md:67 (2×)
- `10.1007/978-3-642-14623-7_34` — first seen README.md:63 (2×)
- `10.1109/eurosp.2017.47` — first seen README.md:71 (2×)
- `10.1109/sp.2012.49` — first seen README.md:66 (2×)
- `10.17487/RFC5869` — first seen README.md:64 (2×)
- `10.17487/RFC7914` — first seen README.md:68 (2×)
- `10.17487/RFC8018` — first seen README.md:65 (2×)
- `10.17487/RFC9106` — first seen README.md:70 (2×)
- `CRYPTO 2003` — first seen README.md:67 (2×)
- `CRYPTO 2010` — first seen README.md:63 (2×)
- `doi.org/10.1007/978-3-319-56617-7_2` — first seen README.md:69 (2×)
- `doi.org/10.1007/978-3-540-45146-4_36` — first seen README.md:67 (2×)
- `doi.org/10.1007/978-3-642-14623-7_34` — first seen README.md:63 (2×)
- `doi.org/10.1109/eurosp.2017.47` — first seen README.md:71 (2×)
- `doi.org/10.1109/sp.2012.49` — first seen README.md:66 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:64 (2×)
- `doi.org/10.17487/RFC7914` — first seen README.md:68 (2×)
- `doi.org/10.17487/RFC8018` — first seen README.md:65 (2×)
- `doi.org/10.17487/RFC9106` — first seen README.md:70 (2×)
- `EUROCRYPT 2017` — first seen README.md:69 (2×)
- `RFC 5869` — first seen README.md:5 (26×)
- `RFC 7914` — first seen README.md:5 (13×)
- `RFC 8018` — first seen README.md:5 (7×)
- `RFC 9106` — first seen README.md:5 (14×)
- `rfc5869` — first seen README.md:29 (1×)
- `rfc9106` — first seen README.md:31 (3×)
- `SP 800-132` — first seen src/decision.ts:80 (1×)

**README — What Can Go Wrong**:

```text
- **Using HKDF for passwords** — HKDF assumes high-entropy input key material. Fed a low-entropy password, it provides no stretching, and an attacker can brute-force the output at near-hash speed.
- **Low PBKDF2 iteration count** — PBKDF2 is embarrassingly parallel; GPUs can test millions of passwords per second. Below 600,000 iterations (OWASP minimum for PBKDF2-HMAC-SHA-256), offline attacks become trivially cheap.
- **Password salts and HKDF salts serve different purposes.** Use a fresh random salt per password record and store it with the algorithm and work parameters. HKDF’s extract salt is optional, can be public and can be reused under the conditions described in [RFC 5869, §3.1](https://www.rfc-editor.org/rfc/rfc5869.html#section-3.1).
- **Under-provisioning scrypt memory (low N)** — scrypt's security depends on requiring large sequential memory reads. If N is too low, the memory-hardness guarantee disappears and GPU/ASIC attacks become practical.
- **Overstating Argon2id protection** — [RFC 9106 §§1 and 4](https://www.rfc-editor.org/rfc/rfc9106.html#section-1) specify a first half-pass with data-independent memory access followed by data-dependent access. This balances different attack considerations; it does not certify this browser code or all implementations against every side channel. [OWASP's t=2, m=19456 KiB (19 MiB), p=1](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) is a minimum configuration, not a guarantee that offline attack hardware becomes uneconomical. Select memory and time costs for the application and threat model.
- **Reusing HKDF info strings across contexts** — HKDF derives cryptographically independent keys only when the info string differs. Reusing the same info for encryption and MAC keys destroys domain separation and can enable key-reuse attacks.
```

**Claims tested** (e2e/claims.spec.ts, 25 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `expect` expected _no expected value_ _(none)_
- `every RFC known-answer row passes, and each verdict matches its own bytes` — e2e/claims.spec.ts:56
    - :62 `toHaveCount` expected `5` _(literal)_
    - :63 `toHaveCount` expected `0` _(literal)_
    - :75 `expect` expected _no expected value_ _(none)_
    - :78 `toBe` expected `expectedHex` _(expression)_
    - :79 `expect` expected _no expected value_ _(none)_
    - :84 `expect` expected _no expected value_ _(none)_
    - :85 `expect` expected _no expected value_ _(none)_
    - :86 `expect` expected _no expected value_ _(none)_
    - :102 `toBe` expected `refTc1` _(expression)_
- `HKDF: OKM is exactly the T(i) blocks concatenated and truncated` — e2e/claims.spec.ts:109
    - :114 `toHaveText` expected `'—'` _(literal)_
    - :120 `toMatch` expected `HEX` _(expression)_
    - :121 `toHaveLength` expected `64` _(literal)_
    - :122 `toHaveLength` expected `160` _(literal)_
    - :126 `toHaveLength` expected `3` _(literal)_
    - :127 `toMatch` expected `HEX` _(expression)_
    - :128 `toBe` expected `okm` _(expression)_
    - :132 `toHaveCount` expected `3` _(literal)_
    - :134 `toBe` expected `true` _(expression)_
    - :135 `expect` expected _no expected value_ _(none)_
    - :136 `toMatch` expected `/Derived in [\d.]+ ms/` _(regex)_
    - :166 `toBe` expected `ref.prk` _(expression)_
    - :167 `toBe` expected `ref.okm` _(expression)_
    - :168 `toEqual` expected `ref.blocks` _(expression)_
- `HKDF: the info string binds the context — change it and the key changes` — e2e/claims.spec.ts:171
    - :179 `toHaveText` expected `'—'` _(literal)_
    - :187 `toBe` expected `b.okm` _(expression)_
    - :188 `toBe` expected `a2.okm` _(expression)_
    - :190 `toBe` expected `b.prk` _(expression)_
- `PBKDF2: the derived keys are WebCrypto PBKDF2, and SHA-512 differs from SHA-256` — e2e/claims.spec.ts:197
    - :202 `toHaveText` expected `'—'` _(literal)_
    - :206 `toHaveLength` expected `64` _(literal)_
    - :207 `toHaveLength` expected `64` _(literal)_
    - :208 `toBe` expected `sha512` _(expression)_
    - :223 `toBe` expected `ref.s256` _(expression)_
    - :224 `toBe` expected `ref.s512` _(expression)_
    - :225 `toMatch` expected `/SHA-256: [\d.]+ ms \| SHA-512: [\d.]+ ms/` _(regex)_
- `PBKDF2 chain visual: every link is HMAC of its predecessor and the XOR sums to T1` — e2e/claims.spec.ts:228
    - :237 `toHaveCount` expected `c` _(expression)_
    - :250 `toBe` expected `'U1'` _(literal)_
    - :251 `toBe` expected `'HMAC(pw, salt ‖ INT(1))'` _(literal)_
    - :253 `toBe` expected `'U${j}'` _(expression)_
    - :254 `toBe` expected `'HMAC(pw, U${j - 1})'` _(expression)_
    - :262 `toBe` expected `folded` _(expression)_
    - :288 `toBe` expected `true` _(expression)_
    - :290 `toBe` expected `true` _(expression)_
- `PBKDF2 chain visual equals WebCrypto PBKDF2 block 1 at the same iteration count` — e2e/claims.spec.ts:294
    - :300 `toHaveCount` expected `c` _(expression)_
    - :302 `expect` expected _no expected value_ _(none)_
    - :307 `toHaveText` expected `'—'` _(literal)_
    - :309 `toBe` expected `true` _(expression)_
- `PBKDF2 attacker cost is exactly 22 GH/s ÷ (2 × iterations) and collapses to ASICs` — e2e/claims.spec.ts:312
    - :319 `toContainText` expected `'guesses/sec'` _(literal)_
    - :321 `toBe` expected `Math.round(22e9 / (2 * iter))` _(expression)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :323 `expect` expected _no expected value_ _(none)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :325 `expect` expected _no expected value_ _(none)_
- `scrypt: the printed memory estimate is exactly 128·N·r bytes` — e2e/claims.spec.ts:333
    - :342 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :344 `toHaveLength` expected `len * 2` _(expression)_
    - :347 `toBeCloseTo` expected `(128 * N * r) / (1024 * 1024), 2` _(expression)_
    - :351 `toBe` expected `Math.round(1e12 / (2 * 128 * r * N))` _(expression)_
    - :352 `expect` expected _no expected value_ _(none)_
    - :353 `expect` expected _no expected value_ _(none)_
- `scrypt: raising N raises both memory and time, in step` — e2e/claims.spec.ts:357
    - :361 `toHaveText` expected `'—', { timeout: 240_000 }` _(expression)_
    - :364 `toHaveLength` expected `3` _(literal)_
    - :368 `expect` expected _no expected value_ _(none)_
    - :371 `toEqual` expected `[14, 17, 20]` _(expression)_
    - :374 `toBeCloseTo` expected `(128 * 2 ** s.n * 8) / (1024 * 1024), 1` _(expression)_
    - :377 `expect` expected _no expected value_ _(none)_
    - :378 `expect` expected _no expected value_ _(none)_
- `Argon2id guidance cites its sources and scopes side-channel and parameter claims` — e2e/claims.spec.ts:385
    - :388 `toContainText` expected `'first half'` _(literal)_
    - :389 `toContainText` expected `'not a guarantee'` _(literal)_
    - :390 `toContainText` expected `'as a minimum'` _(literal)_
    - :391 `toHaveCount` expected `3` _(literal)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :394 `expect` expected _no expected value_ _(none)_
    - :397 `toContainText` expected `'as a minimum'` _(literal)_
- `Argon2id: tag length and memory readout follow the parameters given` — e2e/claims.spec.ts:400
    - :409 `toHaveText` expected `'—', { timeout: 90_000 }` _(expression)_
    - :411 `toHaveLength` expected `len * 2` _(expression)_
    - :413 `toBeCloseTo` expected `m / 1024, 1` _(expression)_
    - :416 `toBe` expected `Math.round(1e12 / (t * m * 1024))` _(expression)_
    - :417 `expect` expected _no expected value_ _(none)_
    - :418 `expect` expected _no expected value_ _(none)_
- `salt panel: every verdict matches the bytes printed above it` — e2e/claims.spec.ts:426
    - :432 `toContainText` expected `'Identical:', { timeout: 90_000 }` _(expression)_
    - :435 `toBe` expected `d2` _(expression)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :440 `toContainText` expected `'Identical:', { timeout: 90_000 }` _(expression)_
    - :444 `toHaveLength` expected `2` _(literal)_
    - :445 `toBe` expected `salts[1]` _(expression)_
    - :446 `toBe` expected `outs[1]` _(expression)_
    - :447 `expect` expected _no expected value_ _(none)_
    - :449 `expect` expected _no expected value_ _(none)_
    - :453 `toContainText` expected `'Identical:', { timeout: 90_000 }` _(expression)_
    - :456 `toHaveLength` expected `2` _(literal)_
    - :457 `toBe` expected `ctxKeys[1]` _(expression)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :462 `toContainText` expected `'Identical:', { timeout: 90_000 }` _(expression)_
    - :465 `toHaveLength` expected `2` _(literal)_
    - :466 `toBe` expected `domKeys[1]` _(expression)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :470 `toBe` expected `4` _(literal)_
- `KDF chain: every leaf is HKDF-Expand of the root it hangs from` — e2e/claims.spec.ts:477
    - :481 `toHaveCount` expected `5, { timeout: 120_000 }` _(expression)_
    - :494 `toHaveLength` expected `64` _(literal)_
    - :495 `toHaveLength` expected `3` _(literal)_
    - :496 `toBe` expected `3` _(literal)_
    - :501 `toEqual` expected `['encryption key', 'MAC key', 'vault storage key']` _(expression)_
    - :518 `toEqual` expected `ref` _(expression)_
    - :525 `expect` expected _no expected value_ _(none)_
    - :526 `expect` expected _no expected value_ _(none)_
    - :529 `expect` expected _no expected value_ _(none)_
- `KDF chain: same label, same key — duplicates are flagged, not counted as separate` — e2e/claims.spec.ts:532
    - :540 `toHaveCount` expected `5, { timeout: 120_000 }` _(expression)_
    - :552 `toHaveLength` expected `3` _(literal)_
    - :553 `toBe` expected `leaves[2].value` _(expression)_
    - :554 `toBe` expected `leaves[0].value` _(expression)_
    - :566 `toBe` expected `ref` _(expression)_
    - :569 `toEqual` expected `[true, false, true]` _(expression)_
    - :570 `expect` expected _no expected value_ _(none)_
    - :571 `expect` expected _no expected value_ _(none)_
    - :572 `toContainText` expected `'Same label, same key.'` _(literal)_
    - :573 `toContainText` expected `'Use distinct purpose labels to derive separate keys.'` _(literal)_
    - :575 `toContainText` expected `'(3 branches, 2 distinct keys from one password)'` _(literal)_
    - :576 `toContainText` expected `'only 2 distinct keys'` _(literal)_
    - :577 `toContainText` expected `'same label, same key', { ignoreCase: true }` _(expression)_
    - :583 `toHaveCount` expected `5, { timeout: 120_000 }` _(expression)_
    - :584 `toHaveCount` expected `0` _(literal)_
    - :585 `toHaveCount` expected `0` _(literal)_
    - :586 `toContainText` expected `'(3 keys from one password)'` _(literal)_
- `KDF chain: changing one info string changes only that key` — e2e/claims.spec.ts:589
    - :595 `toHaveCount` expected `5, { timeout: 120_000 }` _(expression)_
    - :605 `toBe` expected `before[1]` _(expression)_
    - :606 `toBe` expected `before[2]` _(expression)_
    - :607 `toBe` expected `before[3]` _(expression)_
    - :608 `toBe` expected `before[4]` _(expression)_
    - :614 `toHaveCount` expected `4, { timeout: 120_000 }` _(expression)_
    - :615 `toContainText` expected `'(2 keys from one password)'` _(literal)_
- `cost comparison: bar widths are consistent with the milliseconds they report` — e2e/claims.spec.ts:622
    - :626 `toHaveCount` expected `4, { timeout: 180_000 }` _(expression)_
    - :637 `toEqual` expected `[` _(expression)_
    - :646 `toHaveLength` expected `1` _(literal)_
    - :647 `toBe` expected `max` _(expression)_
    - :651 `expect` expected _no expected value_ _(none)_
    - :659 `expect` expected _no expected value_ _(none)_
    - :668 `toBe` expected `Math.round(22e9 / 200_000)` _(expression)_
    - :669 `toBe` expected `Math.round(22e9 / 1_200_000)` _(expression)_
    - :672 `expect` expected _no expected value_ _(none)_
    - :673 `expect` expected _no expected value_ _(none)_
    - :674 `expect` expected _no expected value_ _(none)_
    - :675 `expect` expected _no expected value_ _(none)_
    - :676 `expect` expected _no expected value_ _(none)_
    - :677 `expect` expected _no expected value_ _(none)_
- `decision tree: every branch reaches its documented recommendation and says why` — e2e/claims.spec.ts:684
    - :702 `expect` expected _no expected value_ _(none)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :704 `expect` expected _no expected value_ _(none)_
    - :705 `expect` expected _no expected value_ _(none)_
    - :711 `expect` expected _no expected value_ _(none)_
    - :712 `expect` expected _no expected value_ _(none)_
    - :713 `expect` expected _no expected value_ _(none)_
    - :714 `expect` expected _no expected value_ _(none)_
    - :719 `expect` expected _no expected value_ _(none)_
    - :720 `expect` expected _no expected value_ _(none)_
    - :721 `expect` expected _no expected value_ _(none)_
    - :722 `expect` expected _no expected value_ _(none)_
    - :726 `expect` expected _no expected value_ _(none)_
    - :727 `expect` expected _no expected value_ _(none)_
    - :728 `toBe` expected `multi.why` _(expression)_
- `comparison table renders real status chips, not serialised markup` — e2e/claims.spec.ts:731
    - :737 `toHaveCount` expected `4` _(literal)_
    - :742 `toEqual` expected `[` _(expression)_
    - :755 `toBe` expected `''` _(literal)_
    - :756 `expect` expected _no expected value_ _(none)_
    - :757 `expect` expected _no expected value_ _(none)_
    - :758 `expect` expected _no expected value_ _(none)_
    - :762 `toMatch` expected `/[<>]/` _(regex)_
- `memory grid: one cell per MiB, at every step of the slider, matching its own label` — e2e/claims.spec.ts:770
    - :775 `toBe` expected `4` _(literal)_
    - :782 `toHaveCount` expected `mib` _(expression)_
    - :789 `toHaveCount` expected `4, { timeout: 30_000 }` _(expression)_
    - :790 `toContainText` expected `'4 MiB'` _(literal)_
    - :791 `toContainText` expected `'Streaming 4 cells'` _(literal)_
    - :795 `toHaveCount` expected `48` _(literal)_
    - :796 `toHaveCount` expected `48` _(literal)_
- `README promises a reader can see: guided path, RFC citations, inline assumptions` — e2e/claims.spec.ts:799
    - :804 `toHaveCount` expected `6` _(literal)_
    - :811 `toBe` expected `true` _(expression)_
    - :812 `toEqual` expected `[` _(expression)_
    - :817 `toHaveCount` expected `10` _(literal)_
    - :820 `expect` expected _no expected value_ _(none)_
    - :826 `toHaveCount` expected `await page.locator('.attack-out').count()` _(expression)_
    - :827 `toHaveCount` expected `3` _(literal)_
    - :829 `expect` expected _no expected value_ _(none)_
    - :830 `expect` expected _no expected value_ _(none)_
    - :831 `expect` expected _no expected value_ _(none)_
    - :832 `expect` expected _no expected value_ _(none)_
    - :837 `toBe` expected `'Derive a key to estimate attacker cost.'` _(literal)_
- `HKDF validates the actual SHA-256 output range and retires stale bytes` — e2e/claims.spec.ts:841
    - :845 `toHaveAttribute` expected `'max', String(255 * 32)` _(expression)_
    - :849 `toHaveText` expected `/^[0-9a-f]{66}$/i` _(regex)_
    - :851 `toHaveText` expected `'—'` _(literal)_
    - :853 `toContainText` expected `'RFC 5869'` _(literal)_
    - :854 `toHaveText` expected `'—'` _(literal)_
    - :855 `toHaveCount` expected `0` _(literal)_
    - :859 `toHaveCount` expected `255` _(literal)_
    - :860 `toBe` expected `2 * 8160` _(expression)_
- `a completed WebCrypto call cannot restore a key after its context changed` — e2e/claims.spec.ts:863
    - :883 `toHaveText` expected `'—'` _(literal)_
    - :884 `toHaveCount` expected `0` _(literal)_
    - :886 `toHaveText` expected `/^[0-9a-f]{64}$/i` _(regex)_
- `all three Argon2 panels reject short UTF-8 salts and retire obsolete results` — e2e/claims.spec.ts:889
    - :899 `toHaveText` expected `/^[a-f0-9]{64}$/` _(regex)_
    - :900 `toBeVisible` expected _no expected value_ _(none)_
    - :903 `toHaveText` expected `'Enter a salt of at least 8 UTF-8 bytes.'` _(literal)_
    - :904 `toHaveText` expected `name === 'argon2' ? '—' : ''` _(expression)_
- `scrypt clears a prior key when an edited input is invalid and permits a retry` — e2e/claims.spec.ts:909
    - :913 `toContainText` expected `'ROMix table: 1.00 MiB'` _(literal)_
    - :915 `toHaveText` expected `'—'` _(literal)_
    - :917 `toHaveClass` expected `/timing-error/` _(regex)_
    - :918 `toHaveText` expected `'—'` _(literal)_
    - :921 `toContainText` expected `'ROMix table: 2.00 MiB'` _(literal)_
    - :922 `toHaveText` expected `/^[a-f0-9]{64}$/` _(regex)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 13171 bytes):

```markdown
## What It Is

crypto-lab-kdf-chain is an interactive browser demo of four key derivation functions: HKDF (RFC 5869), PBKDF2 (RFC 8018), scrypt (RFC 7914), and Argon2id (RFC 9106). It shows what security problem each KDF solves, how their parameters affect cost, and why choosing the wrong one leads to real-world compromise. All four operate under a symmetric security model — they transform shared secrets or passwords into derived key material on top of a keyed hash. HKDF and PBKDF2 use HMAC-SHA-256 directly; scrypt wraps PBKDF2-HMAC-SHA-256 around a Salsa20/8-based mixing core; Argon2id is built on BLAKE2b (RFC 9106 §1), not HMAC-SHA-256. The demo is entirely client-side: HKDF and PBKDF2 use the WebCrypto API; scrypt and Argon2id use @noble/hashes.
```

Full README: https://github.com/systemslibrarian/crypto-lab-kdf-chain/blob/HEAD/README.md

---

## Hash Zoo

- **slug**: `crypto-lab-hash-zoo`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hash-zoo
- **live**: https://systemslibrarian.github.io/crypto-lab-hash-zoo/
- **commit_sha**: `e2c34ff4b2d0f0f5e8350d6cd402be06e9cf056e` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: beginner  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: Hash Zoo  — _read from src/ui.ts_

**Subtitle**: SHA-256 · SHA3-256 · Keccak-256 · BLAKE3 · MD5 / SHA-1 (legacy)  — _read from src/ui.ts_

**Description**: Hashes the same message through Merkle-Damgard, sponge, and tree constructions side-by-side, then flips a single input bit so you can watch each design's avalanche scatter across the output.  — _read from src/ui.ts_

**Why it matters**: Hashes support file checks, signatures, and blockchains. Watch a one-bit input change spread across a digest, then try a length-extension attack. Avalanche illustrates diffusion; it does not prove collision resistance or authenticate a message.  — _read from src/ui.ts_

**Card copy**: Look inside SHA-256, SHA3-256 and BLAKE3: watch one changed bit scramble each output, compare how each is built, and time them.

**Chips**: SHA-256 · SHA3-256 · BLAKE3 · Merkle-Damgård

**Implements**: AES `src/blockcipher/dm.ts:21`, BLAKE3 `src/hasher.ts:175`, Davies-Meyer `src/blockcipher/dm.ts:22`, Keccak `src/hasher.ts:172`, MD5 `src/hasher.ts:145`, SHA-1 `src/hasher.ts:146`, SHA-256 `src/hasher.ts:265`, SHA-3 `src/hasher.ts:169`

**Attacks shown**: Brute force `README.md:55`, Length extension `src/hasher.ts:240`, Side-channel (unspecified) `README.md:58`, Timing side-channel `README.md:58`

**References**: Argon2, CMAC, DES, GHASH, HKDF, HMAC, KMAC, Merkle tree, PBKDF2, Poly1305, SHA-512, TLS 1.3, scrypt

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/0-387-34805-0_39` — first seen README.md:194 (2×)
- `10.1007/11426639_2` — first seen README.md:193 (2×)
- `10.1007/11426639_28` — first seen README.md:197 (2×)
- `10.1007/3-540-45708-9_21` — first seen README.md:195 (2×)
- `10.46586/tosc.v2026.i1.31-75` — first seen README.md:191 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:189 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:190 (2×)
- `CRYPTO ’89` — first seen README.md:194 (2×)
- `CRYPTO 2002` — first seen README.md:195 (2×)
- `doi.org/10.1007/0-387-34805-0_39` — first seen README.md:194 (2×)
- `doi.org/10.1007/11426639_2` — first seen README.md:193 (2×)
- `doi.org/10.1007/11426639_28` — first seen README.md:197 (2×)
- `doi.org/10.1007/3-540-45708-9_21` — first seen README.md:195 (2×)
- `doi.org/10.46586/tosc.v2026.i1.31-75` — first seen README.md:191 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:189 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:49 (5×)
- `eprint.iacr.org/2026/1120` — first seen README.md:179 (2×)
- `eprint.iacr.org/2026/232` — first seen README.md:179 (2×)
- `EUROCRYPT 2005` — first seen README.md:173 (6×)
- `EUROCRYPT 2026` — first seen src/ui.ts:468 (1×)
- `FIPS 180-4` — first seen README.md:22 (6×)
- `FIPS 202` — first seen README.md:22 (6×)
- `FIPS PUB 180-4` — first seen README.md:189 (2×)
- `FIPS PUB 202` — first seen README.md:190 (2×)
- `NIST SP 800-38A` — first seen README.md:139 (3×)
- `RFC 2104` — first seen src/ui.ts:230 (1×)
- `RFC 6151` — first seen README.md:53 (2×)
- `RFC 8446` — first seen README.md:71 (2×)
- `RFC 9846` — first seen README.md:71 (2×)
- `rfc2104` — first seen src/ui.ts:230 (1×)
- `rfc6151` — first seen README.md:53 (2×)
- `rfc9846` — first seen README.md:71 (2×)

**README — What Can Go Wrong**:

```text
- **A block cipher without feed-forward is invertible.** A free-start adversary can choose a chaining input by one AES decryption. With XOR, that shortcut is not a general inversion method; the all-zero input is an explicitly shown exception.
- **Ambiguous padding.** Correct AES calls and correct compression steps cannot rescue zero-fill padding: a non-aligned message and the same message followed by a zero byte have identical padded bytes. The length-delimited default separates this pair.

- **Length extension on bare SHA-256.** Merkle-Damgård hashes expose their internal state as the final digest, allowing an attacker to append data and compute a valid hash without knowing the original message. For message authentication, use a specified keyed construction such as HMAC-SHA256, KMAC, or BLAKE3 keyed mode, and verify the tag before acting on the message. Switching to a plain unkeyed SHA-3 or BLAKE3 digest does not authenticate a sender; resistance to this length-extension attack alone does not establish MAC security.
- **Confusing hash speed with password safety.** SHA-256, SHA3-256, Keccak-256, and BLAKE3 are all fast hashes — unsuitable for password storage because an attacker can brute-force billions of guesses per second.
- **Assuming SHA-256 and SHA3-256 are interchangeable.** Despite both producing 256-bit output, their constructions differ fundamentally. Code expecting Merkle-Damgård padding semantics will break if swapped to a sponge hash.
- **Ignoring BLAKE3's tree structure in streaming contexts.** BLAKE3 divides the byte stream into 1,024-byte chunks internally. Passing the same bytes in one update or several must give the same digest. A streaming implementation carries its partial chunk, chunk counter, and tree state across updates.
- **Timing side channels in comparison logic.** Comparing hash digests with early-exit equality checks can leak information about which bytes match; use constant-time comparison in security-critical code.
```

**Claims tested** (e2e/claims.spec.ts, 56 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:74
    - :74 `toHaveCount` expected `6` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:80
    - :80 `expect` expected _no expected value_ _(none)_
- `Section A: hash comparison` — e2e/claims.spec.ts:87
- `Keccak-256 matches independent UTF-8 and sponge-boundary fixtures on screen` — e2e/claims.spec.ts:88
    - :92 `toHaveText` expected `hex` _(expression)_
- `Keccak and SHA-3 stay distinct under their labels, copy controls and explanation` — e2e/claims.spec.ts:95
    - :100 `toHaveText` expected `nodeHash('sha3-256', 'abc')` _(expression)_
    - :101 `toHaveText` expected `'4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45'` _(literal)_
    - :103 `toBe` expected `'4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45'` _(literal)_
    - :105 `toContainText` expected `'not interchangeable names'` _(literal)_
    - :107 `toContainText` expected `'0x01'` _(literal)_
    - :108 `toContainText` expected `'0x06'` _(literal)_
    - :109 `toHaveAttribute` expected `'href', 'https://systemslibrarian.github.io/crypto-lab-collision-vault/'` _(expression)_
    - :110 `toContainText` expected `'MD5 and SHA-1'` _(literal)_
- `hash announcements count UTF-8 bytes and the bit strip identifies the original and changed bit` — e2e/claims.spec.ts:113
    - :118 `toContainText` expected _no expected value_ _(none)_
    - :121 `toBe` expected `nodeHash('sha256', message)` _(expression)_
    - :123 `toHaveText` expected `'The input is empty. There is no bit to flip.'` _(literal)_
    - :124 `toHaveCount` expected `0` _(literal)_
    - :127 `toContainText` expected `'Original input bits'` _(literal)_
    - :129 `toHaveText` expected `String(bit)` _(expression)_
    - :130 `toHaveAttribute` expected `'title', 'original bit = ${bit}, flipped bit = ${1 - bit}'` _(expression)_
- `prints all six digests with their actual output sizes` — e2e/claims.spec.ts:134
    - :138 `toBe` expected `nodeHash('sha256', DEFAULT_MESSAGE)` _(expression)_
    - :139 `toBe` expected `nodeHash('sha3-256', DEFAULT_MESSAGE)` _(expression)_
    - :140 `toBe` expected `nodeHash('md5', DEFAULT_MESSAGE)` _(expression)_
    - :141 `toBe` expected `nodeHash('sha1', DEFAULT_MESSAGE)` _(expression)_
    - :142 `toHaveLength` expected `32` _(literal)_
    - :143 `toHaveLength` expected `40` _(literal)_
    - :147 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :149 `toHaveText` expected `[` _(expression)_
    - :159 `toBe` expected `6` _(literal)_
- `matches published vectors for the empty message and "abc", including BLAKE3` — e2e/claims.spec.ts:162
    - :167 `toBe` expected `nodeHash('sha256', '')` _(expression)_
    - :168 `toBe` expected `nodeHash('sha3-256', '')` _(expression)_
    - :169 `toBe` expected `'c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470'` _(literal)_
    - :170 `toBe` expected `BLAKE3_EMPTY` _(expression)_
    - :171 `toBe` expected `'d41d8cd98f00b204e9800998ecf8427e'` _(literal)_
    - :172 `toBe` expected `'da39a3ee5e6b4b0d3255bfef95601890afd80709'` _(literal)_
    - :176 `toBe` expected `nodeHash('sha256', 'abc')` _(expression)_
    - :177 `toBe` expected `nodeHash('sha3-256', 'abc')` _(expression)_
    - :178 `toBe` expected `'4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45'` _(literal)_
    - :179 `toBe` expected `BLAKE3_ABC` _(expression)_
    - :180 `toBe` expected `'900150983cd24fb0d6963f7d28e17f72'` _(literal)_
    - :181 `toBe` expected `'a9993e364706816aba3e25717850c26c9cd0d89d'` _(literal)_
- `is deterministic and fixed-size: same input same output, any size in, the specified digest size out` — e2e/claims.spec.ts:184
    - :190 `toEqual` expected `first` _(expression)_
    - :191 `toHaveText` expected `'Same input -> same output.'` _(literal)_
    - :198 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :199 `toHaveLength` expected `[64, 64, 64, 64, 32, 40][i]` _(expression)_
    - :201 `toBe` expected `nodeHash('sha256', message)` _(expression)_
    - :202 `toBe` expected `nodeHash('sha3-256', message)` _(expression)_
    - :203 `toBe` expected `nodeHash('md5', message)` _(expression)_
    - :204 `toBe` expected `nodeHash('sha1', message)` _(expression)_
- `one edited character changes all six digests` — e2e/claims.spec.ts:208
    - :213 `toBe` expected `before[i]` _(expression)_
    - :214 `toBe` expected `nodeHash('sha256', 'hash zoO')` _(expression)_
- `timing is hidden behind the toggle and reports real per-iteration numbers` — e2e/claims.spec.ts:217
    - :224 `toBeHidden` expected _no expected value_ _(none)_
    - :226 `toBeVisible` expected _no expected value_ _(none)_
    - :229 `toHaveCount` expected `6` _(literal)_
    - :230 `toHaveText` expected `['SHA-256', 'SHA3-256', 'Keccak-256', 'BLAKE3', 'MD5 (legacy)', 'SHA-1 (legacy)']` _(expression)_
    - :233 `toBe` expected `true` _(expression)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :237 `expect` expected _no expected value_ _(none)_
    - :239 `toContainText` expected `'Indicative only'` _(literal)_
- `the copy button copies exactly the digest rendered beside it` — e2e/claims.spec.ts:242
    - :249 `toBe` expected `sha256` _(expression)_
    - :252 `toHaveText` expected `'Copied'` _(literal)_
    - :253 `toBe` expected `sha256` _(expression)_
    - :254 `toHaveText` expected `'Hash copied to clipboard'` _(literal)_
    - :255 `toHaveText` expected `'Copy', { timeout: 5000 }` _(expression)_
- `FAILURE PATH: a rejected clipboard write reports the failure` — e2e/claims.spec.ts:258
    - :267 `toHaveText` expected `'Failed'` _(literal)_
    - :268 `toHaveText` expected `'Copy failed'` _(literal)_
- `Intro: what is a hash` — e2e/claims.spec.ts:276
- `the live fingerprint is a real, abbreviated SHA-256 of the typed text` — e2e/claims.spec.ts:277
    - :282 `toHaveAttribute` expected `'title', full` _(expression)_
    - :284 `toHaveText` expected `'${full.slice(0, 12)}…${full.slice(-8)}'` _(expression)_
    - :302 `expect` expected _no expected value_ _(none)_
- `Section B: avalanche effect` — e2e/claims.spec.ts:311
- `every counter agrees with the grid, the heatmap and the meter it summarises` — e2e/claims.spec.ts:312
    - :317 `toHaveCount` expected `6` _(literal)_
    - :325 `toBe` expected `outputBits` _(expression)_
    - :326 `toHaveCount` expected `outputBits` _(expression)_
    - :328 `toHaveCount` expected `diffBits` _(expression)_
    - :329 `toHaveCount` expected `outputBits - diffBits` _(expression)_
    - :331 `toBeCloseTo` expected `(diffBits / outputBits) * 100, 1` _(expression)_
    - :337 `toHaveLength` expected `outputBits / 8` _(expression)_
    - :338 `toBe` expected `true` _(expression)_
    - :339 `toBe` expected `diffBits` _(expression)_
    - :342 `toHaveAttribute` expected _no expected value_ _(none)_
    - :351 `toBe` expected `'width:${percent.toFixed(1)}%'` _(expression)_
    - :354 `toHaveClass` expected `new RegExp('\\b${expected}\\b')` _(expression)_
    - :357 `toHaveAttribute` expected _no expected value_ _(none)_
- `the bit counts equal an independently computed avalanche` — e2e/claims.spec.ts:364
    - :385 `toBe` expected `expected[algo as keyof typeof expected]` _(expression)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
- `the announced result quotes the percentages actually rendered` — e2e/claims.spec.ts:393
    - :398 `toHaveText` expected _no expected value_ _(none)_
- `the input strip shows the message bits and highlights exactly the flipped one` — e2e/claims.spec.ts:403
    - :416 `toHaveCount` expected `bytes.length * 8` _(expression)_
    - :417 `toBe` expected `expectedBits` _(expression)_
    - :418 `toHaveAttribute` expected _no expected value_ _(none)_
    - :426 `toEqual` expected `[9]` _(expression)_
    - :430 `toHaveText` expected _no expected value_ _(none)_
    - :434 `toHaveText` expected `'bit 9 / ${bytes.length * 8 - 1}'` _(expression)_
- `moving the slider recomputes against the newly flipped bit` — e2e/claims.spec.ts:437
    - :443 `toHaveText` expected `'bit 123 / 343'` _(literal)_
    - :448 `toBe` expected `before.diffBits` _(expression)_
    - :449 `toHaveCount` expected `after.diffBits` _(expression)_
    - :450 `toBe` expected _no expected value_ _(none)_
- `counts UTF-8 bytes, not characters` — e2e/claims.spec.ts:458
    - :461 `toHaveText` expected `'bit 0 / 23'` _(literal)_
    - :462 `toHaveAttribute` expected _no expected value_ _(none)_
    - :466 `toHaveCount` expected `24` _(literal)_
- `a long message truncates the strip and names the window it is showing` — e2e/claims.spec.ts:469
    - :472 `toHaveCount` expected `512` _(literal)_
    - :474 `toHaveCount` expected `1` _(literal)_
    - :475 `toHaveAttribute` expected _no expected value_ _(none)_
- `the highlighted bit is the bit the label names, at every window position` — e2e/claims.spec.ts:497
    - :503 `toContainText` expected `'One bit is flipped (highlighted)'` _(literal)_
    - :507 `toHaveText` expected `'bit ${bit} / 799'` _(expression)_
    - :515 `toHaveLength` expected `1` _(literal)_
    - :524 `toBe` expected `bit` _(expression)_
    - :525 `toBe` expected `named` _(expression)_
    - :526 `expect` expected _no expected value_ _(none)_
    - :527 `expect` expected _no expected value_ _(none)_
    - :528 `toBe` expected `512` _(literal)_
- `FAILURE PATH: an empty message disables the flip controls and says why` — e2e/claims.spec.ts:532
    - :536 `toBeDisabled` expected _no expected value_ _(none)_
    - :537 `toHaveText` expected `'no message'` _(literal)_
    - :538 `toHaveText` expected `'Message: (empty)'` _(literal)_
    - :539 `toHaveText` expected _no expected value_ _(none)_
    - :542 `toHaveText` expected _no expected value_ _(none)_
    - :547 `toHaveText` expected _no expected value_ _(none)_
    - :550 `toHaveCount` expected `0` _(literal)_
- `Section B: every-bit sweep` — e2e/claims.spec.ts:558
- `rejects an unexpected algorithm value without treating DOM text as HTML` — e2e/claims.spec.ts:559
    - :561 `toBeVisible` expected _no expected value_ _(none)_
    - :569 `toHaveText` expected `'Choose a supported algorithm to run the sweep.'` _(literal)_
    - :570 `toHaveText` expected `'Choose a supported algorithm to run the sweep.'` _(literal)_
    - :571 `toHaveCount` expected `0` _(literal)_
    - :572 `expect` expected _no expected value_ _(none)_
- `the ${algo} sweep's buckets sum to the flips it reports` — e2e/claims.spec.ts:575
    - :583 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :588 `expect` expected _no expected value_ _(none)_
    - :592 `toBe` expected `utf8(message).length * 8` _(expression)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :597 `toHaveCount` expected `20` _(literal)_
    - :601 `toBe` expected `true` _(expression)_
    - :602 `toBe` expected `flips` _(expression)_
    - :605 `expect` expected _no expected value_ _(none)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :607 `expect` expected _no expected value_ _(none)_
    - :608 `expect` expected _no expected value_ _(none)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :617 `expect` expected _no expected value_ _(none)_
    - :618 `expect` expected _no expected value_ _(none)_
    - :625 `toEqual` expected `[10]` _(expression)_
    - :628 `toHaveAttribute` expected _no expected value_ _(none)_
    - :638 `toHaveText` expected _no expected value_ _(none)_
- `the sweep says which bits it flipped: ${label}` — e2e/claims.spec.ts:667
    - :673 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :684 `toBe` expected `flips` _(expression)_
    - :687 `expect` expected _no expected value_ _(none)_
    - :688 `expect` expected _no expected value_ _(none)_
    - :695 `expect` expected _no expected value_ _(none)_
    - :697 `toBe` expected `totalBits` _(expression)_
    - :698 `expect` expected _no expected value_ _(none)_
    - :699 `toBe` expected `Math.ceil(totalBits / step)` _(expression)_
    - :700 `expect` expected _no expected value_ _(none)_
    - :702 `toHaveAttribute` expected _no expected value_ _(none)_
    - :707 `toContainText` expected _no expected value_ _(none)_
- `editing the message retires the previous sweep instead of restating it` — e2e/claims.spec.ts:726
    - :731 `toBeVisible` expected _no expected value_ _(none)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :737 `toHaveCount` expected `0` _(literal)_
    - :738 `toHaveCount` expected `0` _(literal)_
    - :739 `toContainText` expected `'Run every-bit sweep'` _(literal)_
    - :743 `toContainText` expected `'Add a message above'` _(literal)_
    - :745 `toContainText` expected `'Add a message above'` _(literal)_
    - :746 `toHaveCount` expected `0` _(literal)_
    - :752 `toBeVisible` expected _no expected value_ _(none)_
    - :754 `toHaveCount` expected `0` _(literal)_
- `FAILURE PATH: sweeping an empty message refuses and says why (screen readers too)` — e2e/claims.spec.ts:757
    - :762 `toHaveText` expected `'Add a message above to run the sweep.'` _(literal)_
    - :763 `toHaveCount` expected `0` _(literal)_
    - :767 `toHaveText` expected _no expected value_ _(none)_
    - :787 `toHaveLength` expected `5` _(literal)_
- `Section C: length-extension forgery` — e2e/claims.spec.ts:798
- `the forged tag is a genuine SHA-256 of secret ‖ glue ‖ append` — e2e/claims.spec.ts:799
    - :806 `toBe` expected `nodeHash('sha256', secret)` _(expression)_
    - :807 `toBe` expected `utf8(secret).length` _(expression)_
    - :811 `toBe` expected `glue.toString('hex')` _(expression)_
    - :812 `toBe` expected `true` _(expression)_
    - :813 `toBe` expected `0` _(literal)_
    - :814 `toBe` expected _no expected value_ _(none)_
    - :819 `toBe` expected `append` _(expression)_
    - :824 `toBe` expected `f.verify` _(expression)_
    - :825 `toBe` expected `nodeHash('sha256', reconstructed)` _(expression)_
    - :828 `toBe` expected `f.publishedTag` _(expression)_
    - :829 `toBe` expected `nodeHash('sha256', secret + append)` _(expression)_
    - :831 `toContainText` expected `'✓ VERIFIED'` _(literal)_
    - :832 `toHaveCount` expected `0` _(literal)_
- `holds for secrets whose padding crosses a block boundary` — e2e/claims.spec.ts:835
- `secret of ${utf8(secret).length} bytes` — e2e/claims.spec.ts:837
    - :845 `toBe` expected `utf8(secret).length` _(expression)_
    - :846 `toBe` expected `glue.toString('hex')` _(expression)_
    - :852 `toBe` expected `nodeHash('sha256', reconstructed)` _(expression)_
    - :853 `toBe` expected `f.verify` _(expression)_
    - :854 `toContainText` expected `'✓ VERIFIED'` _(literal)_
    - :855 `toHaveText` expected _no expected value_ _(none)_
- `an empty append still forges a valid tag` — e2e/claims.spec.ts:862
    - :871 `toBe` expected `nodeHash('sha256', reconstructed)` _(expression)_
    - :872 `toBe` expected `f.verify` _(expression)_
- `FAILURE PATH: an empty secret refuses to forge and says why (screen readers too)` — e2e/claims.spec.ts:875
    - :880 `toHaveText` expected _no expected value_ _(none)_
    - :883 `toHaveCount` expected `0` _(literal)_
    - :887 `toHaveText` expected _no expected value_ _(none)_
- `editing the secret retires the previous forgery instead of misattributing it` — e2e/claims.spec.ts:905
    - :910 `toBe` expected `nodeHash('sha256', original)` _(expression)_
    - :914 `toHaveCount` expected `0` _(literal)_
    - :915 `toHaveCount` expected `0` _(literal)_
    - :916 `toContainText` expected `'Forge extended hash'` _(literal)_
    - :921 `toBe` expected `nodeHash('sha256', 'a much shorter key')` _(expression)_
    - :922 `toBe` expected `utf8('a much shorter key').length` _(expression)_
    - :926 `toHaveCount` expected `0` _(literal)_
    - :928 `toBe` expected `'&role=root'` _(literal)_
- `TAMPER PATH: attacker-controlled append is escaped, never executed` — e2e/claims.spec.ts:931
    - :937 `toBe` expected `payload` _(expression)_
    - :938 `toHaveCount` expected `0` _(literal)_
    - :939 `expect` expected _no expected value_ _(none)_
    - :948 `toBe` expected `nodeHash('sha256', reconstructed)` _(expression)_
- `Section C: construction claims` — e2e/claims.spec.ts:956
- `native parallel performance is distinguished from this single-threaded timing loop` — e2e/claims.spec.ts:957
    - :959 `toContainText` expected `'native parallel speed advantage'` _(literal)_
    - :960 `toContainText` expected `'single-threaded JavaScript'` _(literal)_
    - :961 `toContainText` expected `'native parallel speed advantage'` _(literal)_
    - :962 `toContainText` expected `'single-threaded'` _(literal)_
    - :964 `toContainText` expected `'not infer a universal speed ranking'` _(literal)_
    - :965 `toContainText` expected `'native parallel speed advantage'` _(literal)_
- `the sponge diagram divides its state in the ratio it prints` — e2e/claims.spec.ts:975
    - :992 `expect` expected _no expected value_ _(none)_
    - :993 `expect` expected _no expected value_ _(none)_
- `Padding info` — e2e/claims.spec.ts:1001
- `shows the real SHA-256 padded block and a 1600-bit sponge split` — e2e/claims.spec.ts:1002
    - :1007 `toBeVisible` expected _no expected value_ _(none)_
    - :1015 `toBe` expected `0` _(literal)_
    - :1016 `toBe` expected `true` _(expression)_
    - :1017 `toBe` expected `'80'` _(literal)_
    - :1018 `toBe` expected `(BigInt(bytes.length) * 8n).toString(16).padStart(16, '0')` _(expression)_
    - :1020 `toMatch` expected `/^0*$/` _(regex)_
    - :1026 `toBe` expected `1088` _(literal)_
    - :1027 `toBe` expected `512` _(literal)_
    - :1028 `toBe` expected `1600` _(literal)_
    - :1031 `toBeHidden` expected _no expected value_ _(none)_
- `the padded block of an empty message is one full 512-bit block` — e2e/claims.spec.ts:1034
    - :1039 `toBe` expected `'80'.padEnd(128, '0')` _(expression)_
    - :1040 `expect` expected _no expected value_ _(none)_
- `the block count in the heading is the number of blocks in the hex` — e2e/claims.spec.ts:1050
    - :1056 `toBe` expected `blocks` _(expression)_
    - :1057 `expect` expected _no expected value_ _(none)_
- `Info panel` — e2e/claims.spec.ts:1067
- `each tab reveals exactly its own panel, by click and by keyboard` — e2e/claims.spec.ts:1068
    - :1078 `toHaveCount` expected `1` _(literal)_
    - :1079 `toHaveAttribute` expected `'id', panel` _(expression)_
    - :1080 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :1081 `toHaveCount` expected `1` _(literal)_
    - :1086 `toHaveAttribute` expected `'id', 'panel-sponge'` _(expression)_
    - :1088 `toHaveAttribute` expected `'id', 'panel-choose'` _(expression)_
    - :1090 `toHaveAttribute` expected `'id', 'panel-md'` _(expression)_
    - :1092 `toHaveAttribute` expected `'id', 'panel-choose'` _(expression)_
- `the sponge panel states the rate/capacity split the padding modal computes` — e2e/claims.spec.ts:1095
    - :1100 `toContainText` expected `'1088'` _(literal)_
    - :1101 `toContainText` expected `'512'` _(literal)_
    - :1124 `toBe` expected `expected.padded` _(expression)_
    - :1125 `toBe` expected `expected.blocks[i][name]` _(expression)_
- `DM compression wires real AES through XOR and rejects malformed block inputs` — e2e/claims.spec.ts:1128
    - :1130 `toBe` expected `oracleAES(k,x)` _(expression)_
    - :1131 `toBe` expected `k` _(expression)_
    - :1132 `toContainText` expected `'received 18'` _(literal)_
    - :1133 `toContainText` expected `'position 3'` _(literal)_
- `DM free-start inverse attack recomputes both modes and the zero-input exception` — e2e/claims.spec.ts:1136
    - :1137 `toBeChecked` expected _no expected value_ _(none)_
    - :1141 `toBe` expected `oracleAES(k,target,true)` _(expression)_
    - :1143 `toContainText` expected `'BROKEN VARIANT'` _(literal)_
    - :1145 `toBe` expected `await dmValue(out,'target')` _(expression)_
    - :1146 `toBe` expected `'0'.repeat(32)` _(expression)_
- `DM fixed point is independently decrypted from zero and displayed neutrally` — e2e/claims.spec.ts:1149
    - :1151 `toBe` expected `oracleAES(k,'0'.repeat(32),true)` _(expression)_
- `DM padding chains every actual AES block and negative collision claim independently` — e2e/claims.spec.ts:1154
    - :1155 `toBeChecked` expected _no expected value_ _(none)_
    - :1159 `toBe` expected `a.digest` _(expression)_
    - :1161 `toEqual` expected `Array.from({length:16},(_,i)=>String(a.digest.slice(i*2,i*2+2)===b.digest.slice(i*2,i*2+2)))` _(expression)_
    - :1162 `toContainText` expected `'EVERY BLOCK CORRECT — AND COLLIDING'` _(literal)_
    - :1163 `toBe` expected `b.padded.slice(-32)` _(expression)_
    - :1164 `toContainText` expected `'block-aligned'` _(literal)_
- `DM chosen-IV repeated-block experiment independently verifies all six chains` — e2e/claims.spec.ts:1168
    - :1169 `toBe` expected `oracleAES(k,'0'.repeat(32),true)` _(expression)_
    - :1171 `toBe` expected `expected.digest` _(expression)_
    - :1172 `toBe` expected `padding==='zero-fill'?1:3` _(expression)_
- `DM empty and byte-budget refusals retire results and no-op input preserves them` — e2e/claims.spec.ts:1176
    - :1177 `toBe` expected `before` _(expression)_
    - :1178 `toHaveCount` expected `0` _(literal)_
    - :1179 `toContainText` expected `'Empty message'` _(literal)_
    - :1180 `toContainText` expected `'received 4098'` _(literal)_
- `legacy labels, clipboard and collision guidance stay attached to MD5 and SHA-1` — e2e/claims.spec.ts:1191
    - :1196 `toHaveText` expected `'Legacy · collision-broken'` _(literal)_
    - :1197 `toHaveText` expected `nodeHash(algo, 'abc')` _(expression)_
    - :1199 `toBe` expected `nodeHash(algo, 'abc')` _(expression)_
    - :1201 `toContainText` expected `'broken collision resistance'` _(literal)_
    - :1202 `toHaveAttribute` expected `'href', 'https://systemslibrarian.github.io/crypto-lab-collision-vault/'` _(expression)_
    - :1203 `toContainText` expected `'diffusion, not security'` _(literal)_
    - :1205 `toHaveCount` expected `2` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (7126 bytes)
- `mutation-evidence.json` (16107 bytes)
- `scripts/check-challenge-mutations.mjs` (10071 bytes)
- `scripts/check-dm-mutations.mjs` (4899 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 29058 bytes):

```markdown
## What It Is

Hash Zoo is an interactive side-by-side comparison of six hash functions: SHA-256 (Merkle-Damgård construction via `@noble/hashes/sha2`), SHA3-256 and original Keccak-256 (sponge constructions with different suffixes via `@noble/hashes/sha3`), BLAKE3 (binary tree hash via `@noble/hashes/blake3`), and legacy MD5 and SHA-1 (Merkle-Damgård via `@noble/hashes/legacy`). It opens with a plain-language "what is a hash?" on-ramp, then computes correctly sized digests (256 bits for the first four, 128 for MD5, 160 for SHA-1), visualizes the avalanche effect — how flipping a single input bit changes roughly half the output bits — showing the flipped input bit next to the output storm, and demonstrates the flagship structural difference between constructions by performing a **real, live SHA-256 length-extension forgery** in the browser. A same-message explanation distinguishes Keccak-256 from SHA3-256, including their suffix encodings and Ethereum compatibility, and links directly to Collision Vault for MD5/SHA-1 collisions. Timing across 100 iterations and SHA-256 padding / SHA-3 rate–capacity details are available as secondary, honestly-caveated views.

Section D adds an AES-128 Davies–Meyer teaching hash using `@noble/ciphers`, with free-start preimages, fixed points, and an ambiguous-padding collision. It preserves the existing full-round hash comparison and length-extension paths.

The **Challenge** turns Section D's missing-feed-forward weakness into a student-written Python experiment. Each game publishes a fresh AES-128 message block m and a target y = AES_m(x) for a fresh hidden non-zero input x, and allows exactly one `info()` call and exactly one `inverse(block)` call (one AES decryption under m). The program wins when it returns exactly x; the checker also encrypts the answer again to check that it reaches y, and checks that with Davies–Meyer's feed-forward XOR put back it does not. Python runs locally in an isolated browser worker; a downloadable kit plays the same games on your own computer, with the student's program in a separate Python process, where the hidden input is not present.

Every digest, forged tag, and avalanche count in Sections A–C is computed in-browser from the real `@noble/hashes` primitives — no hardcoded or faked output. The length-extension forgery is proven at runtime by recomputing SHA-256 over the reconstructed message from scratch and asserting equality.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hash-zoo/blob/HEAD/README.md

---

## World Hashes

- **slug**: `crypto-lab-world-hashes`
- **repo**: https://github.com/systemslibrarian/crypto-lab-world-hashes
- **live**: https://systemslibrarian.github.io/crypto-lab-world-hashes/
- **commit_sha**: `7e66b2f6bc88db626563f42e09089b909a3cfc4b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #6ecfff
- **MISSING FIELDS**: verification

**Name (H1)**: World Hashes  — _read from src/main.ts_

**Subtitle**: SM3 · Streebog · Kupyna · Bash · LSH · SHA-256 · SHA-3  — _read from src/main.ts_

**Description**: Hash the same input with five national standards and the SHA anchors side by side, and measure how many output bits change when you edit the input.  — _read from src/main.ts_

**Why it matters**: SHA-256 and SHA-3 dominate globally, yet China, Russia, Ukraine, Belarus, and South Korea mandate their own hashes for regulated systems. Knowing them is what lets you build, audit, or interoperate across sovereign compliance regimes.  — _read from src/main.ts_

**Card copy**: SM3, Streebog, Kupyna, Bash and LSH, national hash functions from five countries, beside SHA-256 and SHA-3. Hash with all seven at once, compare the avalanche, and see why countries keep their own.

**Chips**: SM3 · Streebog · Kupyna · SHA-256

**Implements**: HMAC `src/length-extension.ts:514`, Kupyna `src/main.ts:250`, SHA-256 `src/length-extension.ts:77`, SHA-3 `src/main.ts:246`, SHA-512 `src/main.ts:245`, SM3 `src/length-extension.ts:125`, Streebog `src/main.ts:248`

**Attacks shown**: Birthday bound `src/collision-search.ts:180`, Length extension `src/length-extension.ts:310`

**Comment-only (named in code comments, not executed)**: Argon2 `src/length-extension.ts:38`, BLAKE3 `src/length-extension.ts:37`, Pairing `src/bash.ts:84`, SHA-1 `src/length-extension.ts:38`

**References**: AES, BLAKE3, CMAC, Camellia, ECDSA, GHASH, Keccak, Kuznyechik, ML-DSA, ML-KEM, Merkle tree, P-256, Poly1305, SLH-DSA, SM2

**Standards body**: DSTU, IETF, ISO, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/0-387-34805-0_39` — first seen README.md:242 (2×)
- `10.1109/18.746787` — first seen README.md:243 (2×)
- `10.1145/191177.191231` — first seen README.md:245 (2×)
- `10.17487/RFC2104` — first seen README.md:244 (2×)
- `10.17487/RFC6986` — first seen README.md:238 (2×)
- `10.46586/tosc.v2019.i1.302-329` — first seen README.md:239 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:240 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:241 (2×)
- `CRYPTO ’89` — first seen README.md:242 (2×)
- `doi.org/10.1007/0-387-34805-0_39` — first seen README.md:242 (2×)
- `doi.org/10.1109/18.746787` — first seen README.md:243 (2×)
- `doi.org/10.1145/191177.191231` — first seen README.md:245 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:244 (2×)
- `doi.org/10.17487/RFC6986` — first seen README.md:238 (3×)
- `doi.org/10.46586/tosc.v2019.i1.302-329` — first seen README.md:239 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:240 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:241 (2×)
- `ePrint 2026/2266` — first seen README.md:125 (2×)
- `eprint.iacr.org/2026/2266` — first seen README.md:125 (2×)
- `FIPS 180-4` — first seen README.md:40 (19×)
- `FIPS 186-5` — first seen src/main.ts:1575 (1×)
- `FIPS 197` — first seen src/main.ts:1565 (1×)
- `FIPS 202` — first seen README.md:148 (11×)
- `ISO/IEC 10118-3` — first seen src/main.ts:765 (1×)
- `RFC 2104` — first seen README.md:244 (2×)
- `RFC 4270` — first seen README.md:86 (1×)
- `RFC 6986` — first seen README.md:170 (9×)
- `rfc4270` — first seen README.md:86 (1×)

**README — What Can Go Wrong**:

```text
- Using a narrow-pipe Merkle–Damgård hash (SM3, SHA-256) directly as a MAC is vulnerable to length-extension; wrap it in HMAC instead. Exhibit 5 runs that forgery live rather than describing it. The others avoid it for different reasons — Streebog through its length/checksum finalization, Kupyna and LSH through a wide state folded down before output, SHA-3 and Bash because a sponge never hands out its state at all — but HMAC remains the portable choice, and length-extension immunity is not on its own MAC security.
- Streebog and Kuznyechik share S-box transparency concerns, so deploying Streebog outside its compliance mandate inherits an unresolved design-trust question.
- Bash's risk today is ecosystem, not design: the npm implementation this lab started from fails 7 of the 11 vectors in the standard's own Annex A, and does so *silently* — it agrees with the standard on anything shorter than one sponge block. A conformance suite that only tests short messages will not catch it. Test against Annex A across a rate boundary before trusting any Bash implementation.
- LSH has the same shape of risk, one step further along: there is no JavaScript implementation of it at all (every npm package named `lsh` is locality-sensitive hashing, an unrelated technique), so this lab transcribes it from the specification. That makes *transcription* the failure mode rather than someone else's bug. [`src/lsh.ts`](src/lsh.ts) therefore separates its vectors by provenance and reports them as two numbers, not one: **independent** digests published by someone other than the implementation it was transcribed from (Korea's algorithm-validation vectors — read from [`RyuaNerin/go-krypto`](https://github.com/RyuaNerin/go-krypto) `lsh256/testcases_{224,256}_test.go` at commit `478a2e9a667e15f6fa42bc4457cf7e2e5798d6b7`, pinned by blob hash in [`src/lsh.ts`](src/lsh.ts) so the citation stays checkable after the repo moves — and the `"abc"` digest from Wikipedia), covering the empty message, exactly one block and past one block for both widths; and **cross-implementation** digests from Crypto++, whose own file header records that Crypto++ generated them. The second kind shows this lab and Crypto++ agree — not that either matches KS X 3262, which this lab has not read.
- Reaching for a national hash outside its regulatory requirement trades SHA-2/SHA-3 scrutiny and tooling for weaker ecosystem support with no security gain.
- Collision and second-preimage resistance are assumptions, not guarantees; truncating a digest or misusing it for password storage (no salt/KDF) undermines the intended security.
- Mismatched variants (e.g. confusing the 256-bit and 512-bit outputs, or differing byte/endianness conventions between standards) break interoperability between implementations.
```

**Claims tested** (e2e/claims.spec.ts, 9 test(s)):

- `Kupyna is presented as wide-pipe chaining and contrasted with the sponges` — e2e/claims.spec.ts:13
    - :20 `toContainText` expected `'wide-pipe Merkle–Damgård'` _(literal)_
    - :21 `toContainText` expected `'It is not a sponge'` _(literal)_
    - :22 `toContainText` expected `'SHA-3 and Bash are the sponges in this comparison'` _(literal)_
    - :23 `expect` expected _no expected value_ _(none)_
    - :29 `toContainText` expected `'SHA-3 and Bash are the two'` _(literal)_
    - :33 `toContainText` expected `'only sponge'` _(literal)_
- `Bash is hashed live, and its KAT row is sourced to the clause it comes from` — e2e/claims.spec.ts:36
    - :45 `toBe` expected `Number(total)` _(expression)_
    - :49 `toHaveCount` expected `Number(total)` _(expression)_
    - :50 `toHaveCount` expected `Number(passed)` _(expression)_
    - :51 `toHaveCount` expected `0` _(literal)_
    - :56 `toHaveCount` expected `1` _(literal)_
    - :57 `toContainText` expected `'STB 34.101.77 §A.3.1'` _(literal)_
    - :58 `toBeVisible` expected _no expected value_ _(none)_
    - :63 `toBeVisible` expected _no expected value_ _(none)_
    - :64 `toHaveCount` expected `0` _(literal)_
    - :67 `toBe` expected `Number(vectors)` _(expression)_
    - :69 `toBe` expected `12` _(literal)_
    - :74 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
- `LSH is hashed live, and its hand-rolled maths is pinned to two sources` — e2e/claims.spec.ts:77
    - :88 `toHaveCount` expected `1` _(literal)_
    - :89 `toContainText` expected `'Wikipedia "LSH (hash function)" reference digest'` _(literal)_
    - :90 `toContainText` expected `'KS X 3262 not consulted directly'` _(literal)_
    - :91 `toBeVisible` expected _no expected value_ _(none)_
    - :98 `toBeVisible` expected _no expected value_ _(none)_
    - :99 `toHaveCount` expected `0` _(literal)_
    - :103 `expect` expected _no expected value_ _(none)_
    - :104 `expect` expected _no expected value_ _(none)_
    - :106 `toMatch` expected `/\d+\/\d+ published LSH vectors/` _(regex)_
    - :111 `toContainText` expected `'no npm implementation at all'` _(literal)_
    - :112 `toContainText` expected `'they are not worth the same', { ignoreCase: true }` _(expression)_
    - :113 `toContainText` expected `'a document this lab has not read'` _(literal)_
    - :117 `toBeVisible` expected _no expected value_ _(none)_
    - :118 `toContainText` expected `'testcases_{224,256}_test.go'` _(literal)_
    - :119 `toContainText` expected `/\b[0-9a-f]{7,40}\b/` _(regex)_
    - :120 `toContainText` expected `'corroborate rather than repeat each other'` _(literal)_
    - :125 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
- `the Bash trust grade is for the algorithm, with the tooling defect kept on record` — e2e/claims.spec.ts:128
    - :137 `toBeVisible` expected _no expected value_ _(none)_
    - :141 `toBe` expected `'High'` _(literal)_
    - :148 `toHaveCount` expected `1` _(literal)_
    - :150 `toBe` expected `cellGrade` _(expression)_
    - :153 `toContainText` expected `'This grade is for the algorithm'` _(literal)_
    - :154 `toContainText` expected `'Tooling caveat, counted separately'` _(literal)_
    - :159 `toContainText` expected `'@li0ard/bash'` _(literal)_
    - :160 `toContainText` expected `'7 of the 11'` _(literal)_
    - :161 `toContainText` expected `'Annex A'` _(literal)_
    - :162 `toContainText` expected `'security level in bits with the digest length in bytes'` _(literal)_
    - :163 `toContainText` expected `'wrong rate'` _(literal)_
    - :164 `toContainText` expected `'XORs each block into the state where the standard overwrites'` _(literal)_
    - :165 `toContainText` expected `'src/bash.ts'` _(literal)_
    - :169 `toBeVisible` expected _no expected value_ _(none)_
    - :170 `toHaveCount` expected `0` _(literal)_
- `negative claim: Bash has no length-extension defence, and needs none` — e2e/claims.spec.ts:187
    - :192 `toHaveCount` expected `0` _(literal)_
    - :196 `toHaveAttribute` expected _no expected value_ _(none)_
    - :202 `toBeVisible` expected _no expected value_ _(none)_
    - :207 `toHaveCount` expected `6` _(literal)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :211 `toHaveCount` expected `0` _(literal)_
    - :212 `toHaveCount` expected `0` _(literal)_
    - :215 `toHaveAttribute` expected _no expected value_ _(none)_
    - :222 `toBeVisible` expected _no expected value_ _(none)_
    - :223 `toHaveAttribute` expected `'data-negative-claim', 'no-countermeasure'` _(expression)_
    - :224 `toContainText` expected `'no length-extension countermeasure at all'` _(literal)_
    - :225 `toContainText` expected `'what that absence does not buy is authentication', {` _(expression)_
    - :228 `toContainText` expected `'no entry point'` _(literal)_
    - :239 `toBe` expected `immuneState - 256` _(expression)_
    - :240 `toBe` expected `forgeableState - 256` _(expression)_
    - :243 `toBe` expected `0` _(literal)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :253 `toBe` expected `immuneWithheld` _(expression)_
    - :257 `toHaveAttribute` expected _no expected value_ _(none)_
- `the negative claim is retired when the inputs that produced it change` — e2e/claims.spec.ts:264
    - :268 `toBeVisible` expected _no expected value_ _(none)_
    - :272 `toHaveCount` expected `0` _(literal)_
    - :273 `toHaveCount` expected `0` _(literal)_
    - :277 `toBeVisible` expected _no expected value_ _(none)_
- `Unicode selections hash the displayed code point replacement and retain keyboard focus` — e2e/claims.spec.ts:280
    - :290 `toHaveCount` expected `3` _(literal)_
    - :298 `expect` expected _no expected value_ _(none)_
    - :299 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :300 `toHaveText` expected `text` _(expression)_
    - :301 `toHaveText` expected `digest` _(expression)_
    - :306 `toHaveText` expected `expected` _(expression)_
    - :309 `toHaveCount` expected `4` _(literal)_
    - :310 `expect` expected _no expected value_ _(none)_
    - :312 `toHaveText` expected `'👩‍#"'` _(literal)_
    - :314 `toHaveText` expected `'a'` _(literal)_
    - :315 `toContainText` expected `'empty text has no character to replace'` _(literal)_
- `hex comparison toggles a single bit for every leading nibble and labels the empty case` — e2e/claims.spec.ts:318
    - :329 `toBe` expected `0x10` _(expression)_
    - :332 `toHaveText` expected `'00'` _(literal)_
    - :333 `toContainText` expected `'adds one zero byte'` _(literal)_
- `automatic text comparisons replace a whole trailing code point across the other digest panels` — e2e/claims.spec.ts:336
    - :342 `toHaveText` expected `'Aa'` _(literal)_
    - :348 `toHaveText` expected `expected` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (12229 bytes)
- `scripts/challenge-mutations.mjs` (9361 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 30806 bytes):

```markdown
## What It Is

World Hashes demonstrates five national cryptographic hash standards — SM3 (China, OSCCA, 2010), Streebog (Russia, FSB, 2012), Kupyna (Ukraine, DSTU 7564:2014, effective 2015), Bash (Belarus, STB 34.101.77, 2016), and LSH (South Korea, developed in 2014, KS X 3262 issued in 2018) — alongside SHA-256 and SHA-3 as reference anchors. Each national hash was developed for cryptographic sovereignty: to reduce dependence on U.S.-designed primitives for government and regulated-industry use. The security model is collision-resistant one-way function: given a hash output, finding the input or a second input with the same hash must be computationally infeasible.

The page opens with a **ground-floor "what is a cryptographic hash?" panel** that defines the four properties — deterministic, fixed-length, one-way, collision-resistant — and demonstrates them live (type anything and watch the digest stay 256 bits while a single extra character scrambles it). Every construction term (Merkle–Damgård, sponge, wide-pipe, S-box, Miyaguchi–Preneel, Keccak-f[1600], length-extension) is glossed inline on hover/focus, and a "Constructions 101" note contrasts block-chaining (SM3, SHA-256, and the wide-pipe variants Streebog and Kupyna) against absorb-and-squeeze (SHA-3 and Bash) so a newcomer can follow the rest.

In the last tab, a **Challenge** asks you to write a birthday search yourself, in Python, in the page. The target is SM3 with its digest cut down to 24 bits, and you compare the number of hashes your search needed with the birthday expectation.

The [DSTU catalog](https://online.budstandart.com/ua/catalog/doc-page?id_doc=66229) records Kupyna's adoption on December 2, 2014 and its effective date of April 1, 2015. The [designers' specification, §3](https://okazymyrov.github.io/assets/attachments/articles/2015/58cb6bac0ab79a40bdf2ca16a5f6f8.pdf) permits byte-aligned outputs from 8 to 512 bits. This lesson implements 256 and 512 bits. [KISA](https://seed.kisa.or.kr/kisa/algorithm/EgovLSHInfo.do) dates LSH's development to 2014. TTA issued TTAK.KO-12.0276 in December 2015, and the [Korean national registry](https://www.kssn.net/search/stddetail.do?itemNo=K001010120989) records KS X 3262 in 2018 and its confirmation in 2023.
```

Full README: https://github.com/systemslibrarian/crypto-lab-world-hashes/blob/HEAD/README.md

---

## KDF Arena

- **slug**: `crypto-lab-kdf-arena`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kdf-arena
- **live**: https://systemslibrarian.github.io/crypto-lab-kdf-arena/
- **commit_sha**: `418ac62603bb9666dc6c26a9225389642ed82897` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #aa3bff
- **MISSING FIELDS**: verification

**Name (H1)**: KDF Arena  — _read from src/main.ts_

**Subtitle**: KDFs · compute- vs memory-hardness  — _read from src/main.ts_

**Description**: Races PBKDF2, scrypt, Argon2id, and HKDF on the same password so you can time each derivation and watch compute-hard, memory-hard, and extract-and-expand designs behave differently.  — _read from src/main.ts_

**Why it matters**: Password storage needs both a suitable KDF and a sound record design. Memory-hard scrypt and Argon2id make full evaluations costly, but a leaked password or cheap hash can let an attacker bypass that work. HKDF has no password slow-down knob.  — _read from src/main.ts_

**Card copy**: Compare how long HKDF, PBKDF2, scrypt and Argon2id take and how much memory they claim. A practice password-record exercise shows how a stored plaintext or cheap hash skips the expensive step.

**Chips**: HKDF · PBKDF2 · scrypt · Argon2id

**Implements**: Argon2 `src/bench.ts:133`, HKDF `src/bench.ts:86`, PBKDF2 `src/bench.ts:101`, scrypt `src/bench.ts:114`, SHA-256 `src/record-design.ts:73`

**Attacks shown**: Brute force `README.md:58`

**References**: ChaCha20, ChaCha20-Poly1305, HMAC, HMAC-DRBG, Poly1305, SHA-1, TLS 1.3, bcrypt

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-032-38708-0_3` — first seen README.md:188 (2×)
- `10.1007/978-3-319-56617-7_2` — first seen README.md:185 (2×)
- `10.1007/978-3-642-33167-1_41` — first seen README.md:183 (2×)
- `10.1007/978-3-662-48800-3_26` — first seen README.md:187 (2×)
- `10.17487/RFC5869` — first seen README.md:181 (2×)
- `10.17487/RFC7914` — first seen README.md:184 (2×)
- `10.17487/RFC8018` — first seen README.md:182 (2×)
- `10.17487/RFC9106` — first seen README.md:186 (2×)
- `ASIACRYPT 2015` — first seen README.md:187 (2×)
- `doi.org/10.1007/978-3-032-38708-0_3` — first seen README.md:188 (2×)
- `doi.org/10.1007/978-3-319-56617-7_2` — first seen README.md:185 (2×)
- `doi.org/10.1007/978-3-642-33167-1_41` — first seen README.md:183 (2×)
- `doi.org/10.1007/978-3-662-48800-3_26` — first seen README.md:187 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:181 (2×)
- `doi.org/10.17487/RFC7914` — first seen README.md:184 (3×)
- `doi.org/10.17487/RFC8018` — first seen README.md:182 (2×)
- `doi.org/10.17487/RFC9106` — first seen README.md:186 (3×)
- `ePrint 2026/018` — first seen README.md:40 (2×)
- `eprint.iacr.org/2026/018` — first seen README.md:40 (2×)
- `EUROCRYPT 2017` — first seen README.md:185 (2×)
- `NIST SP 800-132` — first seen README.md:59 (3×)
- `RFC 5869` — first seen README.md:63 (4×)
- `RFC 7914` — first seen README.md:68 (8×)
- `RFC 8018` — first seen README.md:182 (2×)
- `RFC 9106` — first seen README.md:61 (10×)
- `RFC 9846` — first seen README.md:70 (1×)

**Stated limitations (page)**:

- _(caveat, src/ui.ts)_ (defined, not measured)

**README — What Can Go Wrong**:

```text
- **PBKDF2 iteration count too low** — using fewer than 600,000 SHA-256 iterations (OWASP Password Storage Cheat Sheet; NIST SP 800-132 only sets a floor of 1,000) makes offline brute-force feasible on modern GPUs.
- **scrypt N parameter too small** — if `128 * N * r` fits comfortably in GPU memory, scrypt loses its memory-hardness advantage over PBKDF2.
- **Argon2id memory set too low** — reducing the `memory` parameter shrinks the cost asymmetry between defender and attacker. RFC 9106's second recommended option is 64 MiB; OWASP's stated minimum for interactive logins is 19 MiB (m=19456, t=2, p=1).
- **Using HKDF to hash passwords** — HKDF has no tunable password-guessing cost. The benchmark uses the same input for comparison. In a key schedule HKDF normally takes high-entropy key material.
- **Salt reuse across users** — generate a fresh random salt for each stored password record. HKDF uses an optional independent extractor salt, which may be public and reused. Its separate context label here is `crypto-lab-kdf-arena` (RFC 5869 §§3.1–3.2).
```

**Claims tested** (e2e/claims.spec.ts, 25 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:100
    - :100 `toBeVisible` expected `{ timeout }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:101
    - :101 `toHaveAttribute` expected `'aria-busy', 'false', { timeout }` _(expression)_
- `the arena benchmarks what it says it benchmarks` — e2e/claims.spec.ts:104
- `a default run reports four KDFs whose figures agree with their own parameters` — e2e/claims.spec.ts:107
    - :148 `toBe` expected `'true'` _(literal)_
    - :149 `expect` expected _no expected value_ _(none)_
    - :150 `toBe` expected `true` _(expression)_
    - :151 `toBe` expected `0` _(literal)_
    - :152 `toBe` expected `'false'` _(literal)_
    - :153 `toBe` expected `false` _(expression)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :158 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :159 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :160 `toBeEnabled` expected _no expected value_ _(none)_
    - :163 `toEqual` expected `[` _(expression)_
    - :172 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :173 `toBe` expected `32` _(literal)_
    - :174 `expect` expected _no expected value_ _(none)_
    - :177 `toBe` expected `4` _(literal)_
    - :182 `toBe` expected `1` _(literal)_
    - :183 `toBe` expected `1` _(literal)_
    - :184 `toBe` expected _no expected value_ _(none)_
    - :187 `toBe` expected `Number(argon2.params.memory)` _(expression)_
    - :191 `expect` expected _no expected value_ _(none)_
    - :192 `expect` expected _no expected value_ _(none)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :196 `expect` expected _no expected value_ _(none)_
- `each card's attacker estimate is the model applied to that card's own time and memory` — e2e/claims.spec.ts:199
    - :218 `expect` expected _no expected value_ _(none)_
    - :219 `expect` expected _no expected value_ _(none)_
    - :224 `toBe` expected _no expected value_ _(none)_
- `the RAM-bound label follows the memory wall, not the algorithm name` — e2e/claims.spec.ts:230
    - :235 `toHaveText` expected _no expected value_ _(none)_
    - :243 `toHaveText` expected _no expected value_ _(none)_
- `the timing chart bars are the times on the cards` — e2e/claims.spec.ts:248
    - :263 `toEqual` expected `cards.map((c) => c.kdf)` _(expression)_
    - :265 `toBeCloseTo` expected `cards[i].timeMs, 1` _(expression)_
    - :266 `toBeCloseTo` expected `maxTime, 1` _(expression)_
    - :268 `toBeCloseTo` expected _no expected value_ _(none)_
    - :273 `toBeCloseTo` expected `100, 0` _(expression)_
- `memory-hardness is drawn to a true linear scale` — e2e/claims.spec.ts:277
- `the grids at the shipped defaults fill in proportion to real memory` — e2e/claims.spec.ts:280
    - :295 `toEqual` expected `cards.map((c) => c.kdf)` _(expression)_
    - :298 `toBe` expected `144` _(literal)_
    - :301 `toBe` expected _no expected value_ _(none)_
    - :308 `toBe` expected `144` _(literal)_
    - :309 `toBe` expected `72` _(literal)_
    - :310 `toBe` expected `1` _(literal)_
    - :311 `toBe` expected `1` _(literal)_
    - :312 `expect` expected _no expected value_ _(none)_
    - :313 `expect` expected _no expected value_ _(none)_
- `the caption quotes the ratio this run produced, and names the hungriest KDF` — e2e/claims.spec.ts:316
    - :333 `toContainText` expected `'Argon2id, the hungriest KDF'` _(literal)_
    - :334 `toContainText` expected `expected` _(expression)_
    - :335 `toContainText` expected `'16 MiB'` _(literal)_
    - :337 `toHaveAttribute` expected `'data-ratio', expected` _(expression)_
- `the memory chart opens on linear and the log toggle recomputes every bar` — e2e/claims.spec.ts:340
    - :357 `toHaveAttribute` expected `'data-scale', 'linear'` _(expression)_
    - :358 `toHaveAttribute` expected _no expected value_ _(none)_
    - :363 `toContainText` expected `'Linear scale'` _(literal)_
    - :364 `toContainText` expected `String(ratio)` _(expression)_
    - :368 `toBeCloseTo` expected `(mem[i] / maxMem) * 100, 1` _(expression)_
    - :372 `toHaveAttribute` expected `'data-scale', 'log'` _(expression)_
    - :373 `toHaveAttribute` expected _no expected value_ _(none)_
    - :377 `toHaveAttribute` expected _no expected value_ _(none)_
    - :383 `toBeCloseTo` expected `(Math.log10(mem[i]) / maxLog) * 100, 1` _(expression)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :391 `toBeCloseTo` expected `100, 1` _(expression)_
    - :392 `toBeCloseTo` expected `100, 1` _(expression)_
    - :394 `toContainText` expected `'Log scale'` _(literal)_
    - :395 `toContainText` expected `'flattens'` _(literal)_
    - :396 `toContainText` expected `String(ratio)` _(expression)_
    - :399 `toEqual` expected `lin` _(expression)_
- `the RAM-wall rig is the attacker model, watched` — e2e/claims.spec.ts:403
- `lanes that fit plus lanes that idle equal the rig, at both branches` — e2e/claims.spec.ts:406
    - :421 `toContainText` expected `'RAM-bound'` _(literal)_
    - :422 `toContainText` expected `'only ${fit.toLocaleString('en-US')} of the rig’s'` _(expression)_
    - :423 `toContainText` expected _no expected value_ _(none)_
    - :432 `toBe` expected `fit` _(expression)_
    - :433 `toBe` expected `RIG_LANES` _(expression)_
    - :434 `toBe` expected `total` _(expression)_
    - :436 `toBe` expected _no expected value_ _(none)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :446 `toContainText` expected `'Compute-bound'` _(literal)_
    - :447 `toContainText` expected `'all ${RIG_LANES.toLocaleString('en-US')} cores run'` _(expression)_
    - :448 `toBe` expected `120` _(literal)_
    - :449 `toBe` expected `0` _(literal)_
- `the rig slider really re-parameterises the next benchmark` — e2e/claims.spec.ts:452
    - :461 `toHaveText` expected `'4,096'` _(literal)_
    - :462 `toHaveValue` expected `'4096'` _(literal)_
    - :466 `toBe` expected `4096` _(literal)_
    - :467 `toBe` expected `4096` _(literal)_
- `failure and tamper paths` — e2e/claims.spec.ts:471
- `an invalid scrypt N fails loudly, says why, and is recoverable` — e2e/claims.spec.ts:474
    - :480 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :481 `toHaveAttribute` expected `'role', 'alert'` _(expression)_
    - :483 `toContainText` expected `/power of 2/i` _(regex)_
    - :484 `toContainText` expected `'N'` _(literal)_
    - :486 `toHaveCount` expected `0` _(literal)_
    - :487 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :488 `toBeEnabled` expected _no expected value_ _(none)_
    - :493 `toHaveCount` expected `0` _(literal)_
    - :494 `toHaveCount` expected `4` _(literal)_
- `an empty password refuses to run and puts the cursor where the fix is` — e2e/claims.spec.ts:497
    - :501 `toBeVisible` expected _no expected value_ _(none)_
    - :502 `toHaveCount` expected `0` _(literal)_
    - :503 `toHaveAttribute` expected `'aria-busy', 'false'` _(expression)_
    - :504 `toBe` expected `'password-input'` _(literal)_
- `a blank cost field falls back to its default instead of deriving with zero cost` — e2e/claims.spec.ts:507
    - :519 `toBe` expected `600000` _(literal)_
    - :520 `toBe` expected `8` _(literal)_
    - :521 `toBe` expected _no expected value_ _(none)_
- `salt reuse reproduces identical keys and the callout explains the failure` — e2e/claims.spec.ts:526
    - :541 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :542 `toContainText` expected `'rainbow tables'` _(literal)_
    - :543 `toHaveCount` expected `0` _(literal)_
    - :547 `toBe` expected `firstSalt` _(expression)_
    - :548 `toBe` expected `first[i]` _(expression)_
    - :557 `toEqual` expected `pinned` _(expression)_
    - :558 `toBe` expected `pinnedSalt` _(expression)_
    - :561 `toBeVisible` expected _no expected value_ _(none)_
    - :562 `toContainText` expected `'Salt reuse is ON (insecure demo mode)'` _(literal)_
    - :563 `toContainText` expected `'rainbow tables'` _(literal)_
    - :564 `toContainText` expected `pinnedSalt` _(expression)_
    - :569 `toEqual` expected `pinned` _(expression)_
    - :570 `toHaveCount` expected `0` _(literal)_
- `the PBKDF2 weaken preset flips the knob and the attacker gets faster` — e2e/claims.spec.ts:573
    - :578 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :581 `toBe` expected `600000` _(literal)_
    - :584 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :585 `toHaveText` expected `'Restore strong default'` _(literal)_
    - :586 `toHaveValue` expected `'1000'` _(literal)_
    - :588 `toBe` expected `true` _(expression)_
    - :592 `toBe` expected `1000` _(literal)_
    - :595 `expect` expected _no expected value_ _(none)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :597 `toBe` expected `strong.keyHex` _(expression)_
    - :600 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :601 `toHaveText` expected `'Weaken: 1,000 iterations'` _(literal)_
    - :602 `toHaveValue` expected `'600000'` _(literal)_
- `the Argon2id weaken preset shrinks the RAM wall the page then reports` — e2e/claims.spec.ts:605
    - :610 `toBe` expected `65536` _(literal)_
    - :614 `toHaveValue` expected `'8192'` _(literal)_
    - :618 `toBe` expected `8192` _(literal)_
    - :619 `toBe` expected `8192` _(literal)_
    - :621 `toBe` expected `8` _(literal)_
    - :623 `toHaveText` expected `'8 MiB'` _(literal)_
- `the teaching content the README promises is on the page` — e2e/claims.spec.ts:627
- `the intro frames compute- vs memory-hardness and flags HKDF as the wrong tool` — e2e/claims.spec.ts:630
    - :635 `toContainText` expected `'key derivation function'` _(literal)_
    - :636 `toContainText` expected `'compute-hard'` _(literal)_
    - :637 `toContainText` expected `'memory-hard'` _(literal)_
    - :638 `toContainText` expected `'wrong tool'` _(literal)_
    - :640 `toHaveCount` expected `5` _(literal)_
    - :641 `toContainText` expected `'extract-and-expand'` _(literal)_
    - :642 `toContainText` expected `'KiB'` _(literal)_
- `each schematic draws the mechanism its KDF actually used` — e2e/claims.spec.ts:645
    - :652 `toHaveAttribute` expected `'data-count', '12345'` _(expression)_
    - :653 `toContainText` expected `'12,345'` _(literal)_
    - :654 `toContainText` expected _no expected value_ _(none)_
    - :657 `toContainText` expected `'Compute-hard'` _(literal)_
    - :660 `toContainText` expected `'extract'` _(literal)_
    - :661 `toContainText` expected `'expand'` _(literal)_
    - :662 `toContainText` expected `'no cost knob'` _(literal)_
    - :663 `toContainText` expected _no expected value_ _(none)_
    - :668 `toHaveCount` expected `2` _(literal)_
    - :669 `toContainText` expected `'Memory-hard'` _(literal)_
    - :670 `expect` expected _no expected value_ _(none)_
- `the memory figure is labelled defined-not-measured on every card` — e2e/claims.spec.ts:673
    - :677 `toHaveCount` expected `4` _(literal)_
    - :679 `expect` expected _no expected value_ _(none)_
    - :683 `expect` expected _no expected value_ _(none)_
    - :684 `expect` expected _no expected value_ _(none)_
    - :685 `toMatch` expected `/estimate/i` _(regex)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1917 bytes)
- `scripts/challenge-mutations.mjs` (1329 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24063 bytes):

```markdown
## What It Is

KDF Arena is a live, in-browser benchmarking tool that compares four key derivation functions side-by-side: HKDF-SHA256, PBKDF2-SHA256, scrypt, and Argon2id. All four run in pure JavaScript via [`@noble/hashes`](https://github.com/paulmillr/noble-hashes) — no WASM, no native bindings — and every one is pinned to its RFC known-answer vector in the test suite (see **Accessibility & Testing**). It measures wall-clock derivation time and reports each function's *nominal* (algorithm-defined, not measured) memory cost using identical input (password + random 16-byte salt). HKDF is included for educational contrast — it is an extract-and-expand KDF for already-strong key material, not a password-hashing function. The three password KDFs (PBKDF2, scrypt, Argon2id) are compared at their recommended default parameters to illustrate the trade-off between iteration hardness and memory hardness, and each parameter is adjustable in the UI's **Cost parameters** panel.

> **A note on the memory figure.** The "nominal memory" shown per KDF is *defined, not measured*: for scrypt it is the main ROMix table size, `128 * N * r` bytes. For Argon2id it is the requested memory cost, while for HKDF and PBKDF2 — which are compute-bound, not memory-hard — it is the small, roughly-constant scratch space they use. It is not a live RSS/heap measurement of the browser.

The live page opens with a plain-language framing of *what a KDF is* and *the compute-hard vs memory-hard tension* the arena teaches, so a first-time visitor gets the "why" without opening this README. Results are shown through a defender/attacker lens — alongside the wall-clock time, each KDF reports an order-of-magnitude **attacker guesses/sec** estimate (derived from that run's real time and the algorithm's defined memory cost) and whether it is compute- or RAM-bound. The memory-hardness axis is then made *visible*, not just tabulated: four same-size **memory-fill grids** sit in one row on a true linear scale, so PBKDF2/HKDF read as one lonely lit cell beside the memory-hard grids (at the shipped defaults scrypt's 128 MiB fills its grid and Argon2id's 64 MiB fills half of it); an interactive **RAM-wall** exhibit draws the attacker's fixed RAM pool and compute lanes and lets you drag Argon2id's memory parameter to watch idle cores get evicted in real time; and the per-guess-memory bar chart defaults to a **linear** scale (with a one-click switch to log) so the honest gap lands before it is compressed for legibility. Every ratio the captions quote is computed from the run on screen — at the shipped defaults it is ~130,000×, and it restates itself when you move a cost knob.
```

Full README: https://github.com/systemslibrarian/crypto-lab-kdf-arena/blob/HEAD/README.md

---

## Poly1305 MAC

- **slug**: `crypto-lab-poly1305-mac`
- **repo**: https://github.com/systemslibrarian/crypto-lab-poly1305-mac
- **live**: https://systemslibrarian.github.io/crypto-lab-poly1305-mac/
- **commit_sha**: `860b06d3d520027ed3319ca0c8b5bb9aaa8a0e1c` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: advanced  ·  **--accent**: #097090
- **MISSING FIELDS**: verification

**Name (H1)**: Poly1305  — _read from src/ui.ts_

**Subtitle**: One-Time MAC · GF(2^130-5)  — _read from src/ui.ts_

**Description**: Compute and verify a Poly1305 tag, watch the message evaluate as a polynomial over the field GF(2^130-5), and explore why message authentication loses its guarantee when the one-time key is reused.  — _read from src/ui.ts_

**Why it matters**: An authentication tag is often the only thing standing between a genuine message and a forged one. Poly1305 requires a one-time key. Reusing the same full key for different messages voids its authentication guarantee. The demonstration below uses short classroom messages and can report ambiguity.  — _read from src/ui.ts_

**Card copy**: Compute Poly1305 one-time authentication tags step by step, compare all 16 tag bytes, and see what goes wrong when a key is reused.

**Chips**: Poly1305 · GF(2¹³⁰−5) · Key-Reuse Attack · Polynomial Stepper

**Implements**: Poly1305 `src/poly-math.ts:43`

**Attacks shown**: Nonce reuse `README.md:29`, Side-channel (unspecified) `src/ui.ts:388`, Timing side-channel `src/ui.ts:388`

**References**: AES, AES-GCM, BLAKE3, CMAC, ChaCha20, ChaCha20-Poly1305, Double Ratchet, GHASH, HMAC, Noise protocol, One-time pad, SHA-256, Salsa20, TLS 1.3

**Standards body**: IETF

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/11502760_3` — first seen README.md:127 (2×)
- `10.1007/978-3-540-85174-5_9` — first seen README.md:131 (2×)
- `10.1016/0022-0000(79` — first seen README.md:129 (2×)
- `10.1016/0022-0000(81` — first seen README.md:130 (2×)
- `10.1109/sp54263.2024.00132` — first seen README.md:133 (2×)
- `10.1145/1455526.1455530` — first seen README.md:132 (2×)
- `10.17487/RFC2104` — first seen README.md:134 (2×)
- `10.17487/RFC8439` — first seen README.md:128 (2×)
- `CRYPTO 2008` — first seen README.md:131 (2×)
- `doi.org/10.1007/11502760_3` — first seen README.md:127 (3×)
- `doi.org/10.1007/978-3-540-85174-5_9` — first seen README.md:131 (2×)
- `doi.org/10.1016/0022-0000(79` — first seen README.md:129 (2×)
- `doi.org/10.1016/0022-0000(81` — first seen README.md:130 (2×)
- `doi.org/10.1109/sp54263.2024.00132` — first seen README.md:133 (2×)
- `doi.org/10.1145/1455526.1455530` — first seen README.md:132 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:134 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:128 (3×)
- `RFC 2104` — first seen README.md:134 (2×)
- `RFC 5116` — first seen README.md:74 (2×)
- `RFC 8439` — first seen README.md:23 (17×)
- `RFC 8446` — first seen README.md:79 (1×)
- `RFC 9001` — first seen README.md:83 (1×)
- `rfc5116` — first seen README.md:74 (2×)
- `rfc8439` — first seen README.md:74 (4×)
- `rfc8446` — first seen README.md:79 (1×)

**README — What Can Go Wrong**:

```text
- **Key reuse** — Poly1305 is a one-time MAC. Authenticating two different messages under the same complete 32-byte key voids its security guarantee. The outcome of the classroom example depends on its inputs.
- **Non-constant-time tag comparison** — Comparing tags with an early-exit `===` loop leaks how many leading bytes matched, giving an attacker a timing oracle to iteratively guess a valid tag.
- **Unclamped r value** — The first 16 bytes of the key must have 22 specific bits zeroed (clamping) before use, and omitting the mask is nonconforming and can change tags; when the input bits already satisfy the mask, clamping leaves that value unchanged. Note the direction of the tradeoff, which is easy to get backwards: clamping is a *performance* measure — it bounds `r` so the field multiplication can run in fast fixed-width limbs without carry overflow — and it *costs* security rather than adding it, shrinking `r`'s space from 2^128 to 2^106. That 2^106 is exactly the denominator in the 8·⌈L/16⌉ / 2^106 forgery bound.
- **Choosing between authentication and authenticated encryption** — Standalone Poly1305 provides authentication with a one-time key. When plaintext must also remain confidential, use an AEAD construction. For ChaCha20-Poly1305, allocate unique nonces per encryption key, verify the full tag before accepting plaintext, and have the surrounding protocol choose the associated data and enforce replay protection. A valid tag can also accompany a message already accepted by the recipient ([RFC 5116 §1.2](https://www.rfc-editor.org/rfc/rfc5116.html#section-1.2)). See [RFC 8439 §§2.6, 2.8 and 4](https://www.rfc-editor.org/rfc/rfc8439.html#section-2.8).
- **Nonce misuse in ChaCha20-Poly1305** — In the AEAD construction, repeating a nonce under the same encryption key re-derives the same Poly1305 sub-key, collapsing back to the key-reuse failure above.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toMatch` expected `/^[0-9A-F]*$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `toBe` expected `0` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:56
    - :56 `toHaveLength` expected `32` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:68
    - :68 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:87
    - :87 `toBe` expected `true` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:88
    - :88 `toBe` expected `true` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:90
    - :90 `toBe` expected `full` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:110
    - :110 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:114
    - :114 `toEqual` expected `[]` _(expression)_
- `the key, its clamped r, and the clamp comparison agree` — e2e/claims.spec.ts:117
    - :123 `toBe` expected `clampedHex` _(expression)_
    - :127 `toContainText` expected `'high four bits in bytes 3, 7, 11 and 15 (mask 0x0f)'` _(literal)_
    - :128 `toContainText` expected `'low two bits in bytes 4, 8 and 12 (mask 0xfc)'` _(literal)_
    - :129 `toContainText` expected `'highlighted boxes mark whole bytes'` _(literal)_
    - :130 `toContainText` expected `'outline marks bytes whose values actually changed'` _(literal)_
    - :133 `toHaveCount` expected `2` _(literal)_
    - :136 `toBe` expected `keyHex.slice(0, 32)` _(expression)_
    - :137 `toBe` expected `clampedHex` _(expression)_
    - :142 `toEqual` expected `[3, 4, 7, 8, 11, 12, 15]` _(expression)_
    - :148 `toEqual` expected `after.filter((b, i) => b !== before[i])` _(expression)_
    - :149 `toHaveLength` expected `reallyChanged.length` _(expression)_
- `computing a MAC fills the tag grid and hex with the same 16 bytes` — e2e/claims.spec.ts:153
    - :154 `toHaveText` expected `'Awaiting MAC'` _(literal)_
    - :155 `toBeDisabled` expected _no expected value_ _(none)_
    - :159 `toMatch` expected `/^[0-9A-F]{32}$/` _(regex)_
    - :160 `toBe` expected `'0'.repeat(32)` _(expression)_
    - :163 `toHaveLength` expected `16` _(literal)_
    - :164 `toBe` expected `tagHex` _(expression)_
    - :169 `toHaveAttribute` expected _no expected value_ _(none)_
- `scenario 1 verifies the untampered message as VALID` — e2e/claims.spec.ts:176
    - :180 `toHaveText` expected `'VALID'` _(literal)_
    - :181 `toHaveClass` expected `/scenario-status--valid/` _(regex)_
    - :183 `toHaveText` expected `'Ready to verify'` _(literal)_
    - :184 `toHaveText` expected `'Ready to verify'` _(literal)_
- `scenario 2 rejects the tampered message and shows the tamper` — e2e/claims.spec.ts:187
    - :194 `toBe` expected `'${message} '` _(expression)_
    - :197 `toHaveText` expected `'INVALID'` _(literal)_
    - :198 `toHaveClass` expected `/scenario-status--invalid/` _(regex)_
- `scenario 3 rejects a one-bit tag flip and shows exactly that bit` — e2e/claims.spec.ts:201
    - :206 `toHaveText` expected `'INVALID'` _(literal)_
    - :207 `toHaveClass` expected `/scenario-status--invalid/` _(regex)_
    - :210 `toHaveLength` expected `16` _(literal)_
    - :214 `toEqual` expected `[8]` _(expression)_
    - :215 `toBe` expected `1` _(literal)_
    - :218 `toBeVisible` expected _no expected value_ _(none)_
    - :219 `toHaveText` expected `'Byte 9: 0x${original[8]} → 0x${tampered[8]} (XOR 0x01).'` _(expression)_
    - :220 `expect` expected _no expected value_ _(none)_
    - :225 `toHaveCount` expected `1` _(literal)_
    - :226 `toHaveAttribute` expected `'aria-label', 'Byte 9 of 16: 0x${tampered[8]}, flipped by the tamper'` _(expression)_
    - :228 `expect` expected _no expected value_ _(none)_
- `editing the message retracts the tag and every verdict` — e2e/claims.spec.ts:231
    - :234 `toHaveText` expected `'VALID'` _(literal)_
    - :241 `toHaveText` expected `'Awaiting MAC'` _(literal)_
    - :243 `toHaveText` expected `'Awaiting MAC'` _(literal)_
    - :244 `toBeDisabled` expected _no expected value_ _(none)_
    - :245 `toBeDisabled` expected _no expected value_ _(none)_
    - :246 `toBeDisabled` expected _no expected value_ _(none)_
    - :247 `toBeDisabled` expected _no expected value_ _(none)_
    - :248 `toContainText` expected `'Generate a new key'` _(literal)_
    - :251 `toBeEnabled` expected _no expected value_ _(none)_
    - :253 `toHaveText` expected `firstTag` _(expression)_
    - :257 `toBeEnabled` expected _no expected value_ _(none)_
    - :260 `toHaveText` expected `expectedTagHex('Café 🔐', r, s)` _(expression)_
- `the polynomial stepper is arithmetically self-consistent and reproduces the tag` — e2e/claims.spec.ts:263
    - :272 `toHaveCount` expected `Math.min(4, Math.ceil(messageBytes.length / 16))` _(expression)_
    - :276 `toBe` expected `r` _(expression)_
    - :277 `toBe` expected `r` _(expression)_
    - :285 `toHaveLength` expected `7` _(literal)_
    - :288 `toBe` expected `String(i + 1)` _(expression)_
    - :292 `toEqual` expected `slice` _(expression)_
    - :293 `toBe` expected `littleEndian([...slice, 0x01])` _(expression)_
    - :296 `toBe` expected `expectedAccBefore` _(expression)_
    - :297 `toBe` expected `BigInt(accBefore) + BigInt(blockValue)` _(expression)_
    - :298 `toBe` expected `BigInt(sum) * r` _(expression)_
    - :299 `toBe` expected `BigInt(product) % PRIME` _(expression)_
    - :307 `toBe` expected `littleEndian(hexToBytes(tagHex))` _(expression)_
- `the stepper says so when a message has no blocks at all` — e2e/claims.spec.ts:310
    - :313 `toHaveText` expected `/no bytes.*no Poly1305 blocks/` _(regex)_
    - :314 `toHaveCount` expected `0` _(literal)_
- `key reuse forges a tag the real key accepts` — e2e/claims.spec.ts:317
    - :326 `toBe` expected `expectedTagHex(messageOne, r, s)` _(expression)_
    - :327 `toBe` expected `expectedTagHex(messageTwo, r, s)` _(expression)_
    - :332 `toEqual` expected _no expected value_ _(none)_
    - :335 `toHaveClass` expected `/reuse-length-note--over/` _(regex)_
    - :339 `toHaveText` expected `/^VALID/` _(regex)_
    - :340 `toHaveClass` expected `/scenario-status--valid/` _(regex)_
    - :341 `toBeVisible` expected _no expected value_ _(none)_
    - :342 `toContainText` expected `'Key broken'` _(literal)_
    - :347 `toHaveCount` expected `2` _(literal)_
    - :354 `toBe` expected `expectedTagHex(forged, r, s)` _(expression)_
    - :355 `toBe` expected `expectedTagHex(messageOne, r, s)` _(expression)_
    - :356 `toBe` expected `expectedTagHex(messageTwo, r, s)` _(expression)_
    - :357 `toBe` expected `forgedHex` _(expression)_
- `a forged message the user types stays forgeable (and clears the old verdict)` — e2e/claims.spec.ts:360
    - :364 `toBeVisible` expected _no expected value_ _(none)_
    - :370 `toHaveText` expected `'Awaiting result'` _(literal)_
    - :371 `toBeHidden` expected _no expected value_ _(none)_
    - :372 `toHaveText` expected `'Ready — click Forge Tag'` _(literal)_
    - :373 `toBeEnabled` expected _no expected value_ _(none)_
    - :376 `toHaveText` expected `/^VALID/` _(regex)_
    - :377 `toBe` expected `expectedTagHex('Pay Mallory $7', r, s)` _(expression)_
- `two identical messages cannot recover the key, and the page says why` — e2e/claims.spec.ts:380
    - :384 `toBe` expected `await text(page, '#reuse-tag-two')` _(expression)_
    - :387 `toHaveText` expected `'Need two different messages'` _(literal)_
    - :388 `toHaveClass` expected `/scenario-status--invalid/` _(regex)_
    - :389 `toContainText` expected `'same equation'` _(literal)_
    - :390 `toBeHidden` expected _no expected value_ _(none)_
    - :391 `toHaveText` expected `'Awaiting result'` _(literal)_
- `messages over one block are refused, naming which ones` — e2e/claims.spec.ts:394
    - :398 `toHaveClass` expected `/reuse-length-note--over/` _(regex)_
    - :399 `toContainText` expected `'Message 1 exceeds 16 bytes'` _(literal)_
    - :400 `toContainText` expected `'Message 2 '` _(literal)_
    - :401 `toBeDisabled` expected _no expected value_ _(none)_
    - :402 `toBeHidden` expected _no expected value_ _(none)_
    - :407 `toBeEnabled` expected _no expected value_ _(none)_
    - :409 `toContainText` expected `'The forged message exceeds 16 bytes'` _(literal)_
    - :410 `toBeDisabled` expected _no expected value_ _(none)_
    - :416 `toContainText` expected `'Message 1 and Message 2 exceed 16 bytes'` _(literal)_
- `an underdetermined pair is reported as ambiguous rather than forged from` — e2e/claims.spec.ts:419
    - :439 `toMatch` expected `/^Key not pinned down — \d+ candidates fit$/` _(regex)_
    - :440 `toHaveClass` expected `/scenario-status--invalid/` _(regex)_
    - :445 `expect` expected _no expected value_ _(none)_
    - :446 `toBe` expected `claimed` _(expression)_
    - :449 `toHaveText` expected `'Awaiting result'` _(literal)_
    - :450 `toBeHidden` expected _no expected value_ _(none)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (19106 bytes)
- `mutation-evidence.json` (8715 bytes)
- `scripts/challenge-mutations.mjs` (12538 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/claim-mutations.mjs` (6730 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19533 bytes):

```markdown
## What It Is

Poly1305 is a one-time message authentication code (MAC) designed by Daniel J. Bernstein. It takes a 32-byte key and a variable-length message and produces a 128-bit authentication tag by evaluating a polynomial over the prime field GF(2^130 − 5). For distinct messages of at most L bytes, [Bernstein §3, Theorem 3.3](https://cr.yp.to/mac/poly1305-20050329.pdf) bounds the probability of a fixed hash difference by 8·⌈L/16⌉ / 2^106 for a uniformly sampled clamped multiplier. An independent uniform one-time pad gives the corresponding changed-message bound for a single attempt after one observed tag. For one block the bound is 2^−103, while a blind uniform tag guess succeeds with probability 2^−128. The multi-attempt Poly1305-AES result and the security of a complete AEAD have separate assumptions and bounds. This demo uses the standalone `poly1305` export from `@noble/ciphers/_poly1305.js` to compute and verify tags entirely in the browser. In the [Challenge](#challenge-forge-a-poly1305-tag-in-python), students write the key-reuse forgery in Python and measure how often it works.
```

Full README: https://github.com/systemslibrarian/crypto-lab-poly1305-mac/blob/HEAD/README.md

---

## Merkle Vault

- **slug**: `crypto-lab-merkle-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-merkle-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-merkle-vault/
- **commit_sha**: `41367cdd0793bab72f3330bc8077bbe5dae4e91a` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #c99b45
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Merkle Vault  — _read from src/main.ts_

**Subtitle**: Binary hash tree · SHA-256 · O(log n) inclusion proofs  — _read from src/main.ts_

**Description**: Build a binary Merkle tree with real SHA-256, generate O(log n) inclusion proofs for any leaf, and watch tamper detection invalidate the root.  — _read from src/main.ts_

**Why it matters**: Merkle proofs let a client confirm one record belongs to a massive dataset by checking only a handful of hashes — the backbone of Git, Bitcoin, and Certificate Transparency. Domain separation is what stops the second-preimage forgery.  — _read from src/main.ts_

**Card copy**: Build a Merkle tree of up to 16 leaves with real SHA-256, climb one proof level by level, then try a second-preimage attack and an append-only consistency check on your own tree.

**Chips**: SHA-256 · Merkle Tree · Inclusion Proofs · Certificate Transparency

**Implements**: Merkle tree `src/consistency.ts:48`, SHA-256 `src/merkle.ts:93`

**Attacks shown**: Malleability (unspecified) `src/main.ts:36`

**Comment-only (named in code comments, not executed)**: Pairing `src/merkle.ts:33`

**References**: BLAKE3, Bloom filter, LMS, Pairing, SHA-1, SHA-3, SHA-512, SLH-DSA, SPHINCS+

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-48184-2_32` — first seen README.md:142 (2×)
- `10.1007/978-3-319-45741-3_8` — first seen README.md:145 (2×)
- `10.1145/3830454.3832730` — first seen README.md:146 (2×)
- `10.17487/RFC6962` — first seen README.md:143 (2×)
- `10.46586/tosc.v2018.i4.197-228` — first seen README.md:144 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:147 (2×)
- `doi.org/10.1007/3-540-48184-2_32` — first seen README.md:142 (2×)
- `doi.org/10.1007/978-3-319-45741-3_8` — first seen README.md:145 (2×)
- `doi.org/10.1145/3830454.3832730` — first seen README.md:146 (2×)
- `doi.org/10.17487/RFC6962` — first seen README.md:143 (3×)
- `doi.org/10.46586/tosc.v2018.i4.197-228` — first seen README.md:144 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:147 (2×)
- `FIPS 180-4` — first seen README.md:147 (2×)
- `RFC 6962` — first seen README.md:12 (76×)
- `RFC 9162` — first seen README.md:14 (6×)
- `rfc6962` — first seen scripts/challenge-mutations.mjs:31 (45×)

**Stated limitations (page)**:

- _(scope-note, src/main.ts)_ Where this sits: the Vault is about the structure — the drawn tree, one climb walked level by level with the nodes lighting up as the running hash rises, and the two roots asserted equal byte for byte at the top. If you want proof semantics instead — the trust model of who supplies the root, byte-level hash preimages, RFC 9162 index-based verification, and a real Certificate Transparency entry checked against Google's Argon log — that is crypto-lab-merkle-proofs. The two labs share a subject and deliberately answer different questions about it.

**README — What Can Go Wrong**:

```text
- Missing domain separation: without 0x00/0x01 prefixes, an internal node hash can be presented as a leaf hash, constructing a valid-looking proof for data not in the tree (second preimage attack on tree structure). **You can run this on the page** — flip the convention to "No domain separation" and the forged 64-byte payload is accepted by the real verifier; flip it back and the same payload is refused.
- Odd-leaf duplication leaks: duplicating the last leaf to even the tree can allow an attacker to forge proofs for the duplicated position - implementations should track which positions are real vs. duplicated. This demo lets you switch into that (Bitcoin) mode and see it: `[a,b,c]` and `[a,b,c,c]` collide on one root (CVE-2012-2459), and any proof step that is a self-copy is flagged. The RFC 6962 default (promote, not duplicate) removes the leak entirely.
- Root confusion across trees: a valid inclusion proof is only meaningful relative to a specific root. Without binding the root to a signed, timestamped commitment, an attacker can substitute a different tree with the same structure.
- Hash function weakness: the binding claim depends on the hash's collision and second-preimage resistance, while canonical parsing, correct path/size rules, and authenticated roots remain separate requirements. SHA-1-based Merkle trees (early Git) are weakened by SHAttered - Git is migrating to SHA-256.
- Path, size, and index confusion: ambiguous encodings or unbound tree size/index can let one proof be interpreted as a different position or tree shape. A fixed leaf hash and ordered sibling replay still computes one root; the danger is accepting the wrong interpretation or unauthenticated root.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (12991 bytes)
- `scripts/challenge-mutations.mjs` (9013 bytes)
- `scripts/check-challenge-mutations.mjs` (6707 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20784 bytes):

```markdown
[![crypto-lab portfolio](https://img.shields.io/badge/crypto--lab-portfolio-blue?style=flat-square)](https://systemslibrarian.github.io/crypto-lab/)
[![Deploy to GitHub Pages](https://github.com/systemslibrarian/crypto-lab-merkle-vault/actions/workflows/pages.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-merkle-vault/actions/workflows/pages.yml)
```

Full README: https://github.com/systemslibrarian/crypto-lab-merkle-vault/blob/HEAD/README.md

---

## Bcrypt Forge

- **slug**: `crypto-lab-bcrypt-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-bcrypt-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/
- **commit_sha**: `61d38bcc9407912cfb2bff94b3aa68de345aba7f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: var(--color-primary)
- **MISSING FIELDS**: verification

**Name (H1)**: bcrypt Forge  — _read from index.html_

**Subtitle**: Password Hashing · Adaptive Cost · Salted  — _read from index.html_

**Description**: Generate real bcrypt hashes in your browser, dissect their version/cost/salt/hash anatomy, benchmark how each cost step doubles the work, and see how salts and work factors affect password guessing after a database breach. The Verify panel compares two classroom loops to illustrate a separate timing concern.  — _read from index.html_

**Why it matters**: Leaked password databases are inevitable; what saves your users is how the passwords were stored. bcrypt's deliberate slowness and per-user salt turn an instant plaintext or MD5 catastrophe into a per-account grind the attacker pays for one guess at a time. Panel 6 runs that attack for real and prints the measured bill.  — _read from index.html_

**Card copy**: Take bcrypt, the workhorse password hash, apart: see its parts, benchmark cost factors, verify passwords and compare classroom timing examples, and walk through a simulated real-world breach.

**Chips**: bcrypt · Blowfish · Cost Factor · Timing-Safe

**Implements**: bcrypt `src/lib.ts:20`, MD5 `src/lib.ts:116`, PBKDF2 `src/crypto-client.ts:108`, SHA-256 `src/crypto-worker.ts:75`

**Attacks shown**: Brute force `src/exhibits.ts:539`, Dictionary attack `src/exhibits.ts:1189`, Timing side-channel `README.md:28`

**Comment-only (named in code comments, not executed)**: Blowfish `src/crypto-client.ts:114`, HMAC `src/crypto-client.ts:107`

**References**: AES, Argon2, Blowfish, ChaCha20, ChaCha20-Poly1305, Falcon, HKDF, HMAC, Poly1305, Rainbow chains, SHA-512, scrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-540-45146-4_36` — first seen README.md:139 (2×)
- `10.1145/1455526.1455530` — first seen README.md:136 (2×)
- `10.1145/359168.359172` — first seen README.md:138 (2×)
- `10.48550/arXiv.2101.10374` — first seen README.md:140 (3×)
- `CRYPTO 2003` — first seen README.md:139 (2×)
- `doi.org/10.1007/978-3-540-45146-4_36` — first seen README.md:139 (2×)
- `doi.org/10.1145/1455526.1455530` — first seen README.md:136 (2×)
- `doi.org/10.1145/359168.359172` — first seen README.md:138 (2×)
- `doi.org/10.48550/arXiv.2101.10374` — first seen README.md:140 (2×)
- `eprint.iacr.org/2015/139` — first seen README.md:135 (2×)
- `eprint.iacr.org/2015/265` — first seen README.md:134 (2×)
- `eprint.iacr.org/2016/104` — first seen README.md:137 (2×)
- `NIST SP 800-132` — first seen index.html:624 (1×)
- `NIST SP 800-63B` — first seen src/exhibits.ts:857 (2×)
- `SP 800-132` — first seen src/exhibits.ts:857 (1×)
- `sp800-63b` — first seen src/exhibits.ts:885 (1×)

**README — What Can Go Wrong**:

```text
- **72-byte input limit:** this lab uses bcryptjs 3.0.3, which processes the first 72 UTF-8 bytes. The ordinary generator rejects over-limit inputs before hashing so the accepted credential matches what the user supplied; the Anatomy exhibit deliberately demonstrates the library behavior. Historical bcrypt versions and other implementations have had different limits. [bcryptjs input limit](https://github.com/dcodeIO/bcrypt.js#security-considerations).
- **Null-byte truncation:** some bcrypt implementations truncate at the first NUL byte, silently weakening passwords that contain one.
- **Cost factor set too low:** a cost that was safe years ago becomes cheap to brute-force as hardware improves, so it must be raised over time.
- **Cost factor set too high:** an excessive cost can turn login into a denial-of-service vector under load.
- **Wrong primitive:** bcrypt is for passwords, not general-purpose encryption, API tokens, or session identifiers.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:56
    - :56 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:62
    - :62 `toBeVisible` expected _no expected value_ _(none)_
- `the anatomy display dissects a real bcrypt hash without losing a character` — e2e/claims.spec.ts:84
    - :90 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :93 `toMatch` expected `BCRYPT_RE` _(expression)_
    - :102 `toBe` expected `whole` _(expression)_
    - :105 `toHaveLength` expected `22` _(literal)_
    - :106 `toHaveLength` expected `31` _(literal)_
    - :107 `toContainText` expected `'Salt (22 chars)'` _(literal)_
    - :108 `toContainText` expected `'Hash (31 chars)'` _(literal)_
    - :110 `toEqual` expected `[]` _(expression)_
- `the generated hash carries the requested cost and the work bar matches it` — e2e/claims.spec.ts:117
    - :125 `toHaveText` expected `'6'` _(literal)_
    - :128 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :131 `toMatch` expected `BCRYPT_RE` _(expression)_
    - :135 `toBe` expected `6` _(literal)_
    - :138 `toContainText` expected `'1/16×'` _(literal)_
    - :141 `toMatch` expected `/^Computed in [\d.]+ ms$/u` _(regex)_
- `the ordinary generator rejects over-limit UTF-8 instead of silently truncating` — e2e/claims.spec.ts:144
    - :149 `toContainText` expected `'rejects passwords longer than 72 UTF-8 bytes'` _(literal)_
    - :150 `toHaveCount` expected `0` _(literal)_
    - :151 `expect` expected _no expected value_ _(none)_
- `a hash from Exhibit 2 verifies in Exhibit 4 — the two panels agree about one hash` — e2e/claims.spec.ts:154
    - :165 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :168 `toMatch` expected `BCRYPT_RE` _(expression)_
    - :177 `toContainText` expected `'✓ Match', {` _(expression)_
    - :183 `toContainText` expected _no expected value_ _(none)_
- `editing the generator inputs retires the hash they produced` — e2e/claims.spec.ts:189
    - :196 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :197 `toContainText` expected `'1/16×'` _(literal)_
    - :204 `toHaveCount` expected `0` _(literal)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `expect` expected _no expected value_ _(none)_
    - :210 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :212 `toHaveCount` expected `0` _(literal)_
    - :213 `expect` expected _no expected value_ _(none)_
- `the benchmark rows agree with their own timings, and the legend appears only after a run` — e2e/claims.spec.ts:220
    - :231 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :232 `toBeVisible` expected _no expected value_ _(none)_
    - :235 `toHaveText` expected `'Benchmark complete.', { timeout: 180_000 }` _(expression)_
    - :237 `toBeVisible` expected _no expected value_ _(none)_
    - :240 `toHaveCount` expected `7` _(literal)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :273 `toBe` expected `timeMs <= 250 ? 'within 250 ms local target' : 'above 250 ms local target'` _(expression)_
    - :274 `toHaveClass` expected _no expected value_ _(none)_
    - :279 `toHaveClass` expected _no expected value_ _(none)_
    - :284 `toEqual` expected `[8, 9, 10, 11, 12, 13, 14]` _(expression)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :293 `toBeCloseTo` expected `100, 1` _(expression)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :306 `toBe` expected `10_000` _(expression)_
    - :307 `toBe` expected `costs[0]` _(expression)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :312 `expect` expected _no expected value_ _(none)_
    - :318 `toEqual` expected `costs.map((cost) => 'Cost ${cost}')` _(expression)_
- `the example pairs reach opposite verdicts, each earned from a real compare` — e2e/claims.spec.ts:325
    - :337 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :341 `toMatch` expected `BCRYPT_RE` _(expression)_
    - :342 `toBe` expected `'correcthorsebatterystaple'` _(literal)_
    - :345 `toContainText` expected `'✓ Match', {` _(expression)_
    - :352 `toBe` expected `loadedHash` _(expression)_
    - :353 `toBe` expected `'wrongpassword'` _(literal)_
    - :356 `toContainText` expected `'✗ No match', {` _(expression)_
- `a verdict does not outlive the inputs it was computed from` — e2e/claims.spec.ts:361
    - :367 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :370 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :375 `toHaveCount` expected `0` _(literal)_
    - :376 `toContainText` expected `'Inputs changed'` _(literal)_
    - :381 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :386 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :388 `toHaveCount` expected `0` _(literal)_
    - :389 `toContainText` expected `'Inputs changed'` _(literal)_
    - :395 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :397 `toHaveCount` expected `0` _(literal)_
- `a malformed hash is refused before any compare is attempted` — e2e/claims.spec.ts:400
    - :407 `toContainText` expected `'Invalid bcrypt hash format'` _(literal)_
    - :412 `toContainText` expected _no expected value_ _(none)_
    - :415 `toHaveCount` expected `0` _(literal)_
- `every algorithm row expands, and its detail is hidden until it does` — e2e/claims.spec.ts:422
    - :427 `toHaveCount` expected `6` _(literal)_
    - :430 `toHaveCount` expected `6` _(literal)_
    - :432 `toBeVisible` expected _no expected value_ _(none)_
    - :433 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_
    - :439 `toHaveAttribute` expected `'aria-expanded', 'true'` _(expression)_
    - :440 `toBeVisible` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :444 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_
    - :445 `toBeVisible` expected _no expected value_ _(none)_
- `the plaintext breach reveals exactly the stored passwords` — e2e/claims.spec.ts:452
    - :457 `toHaveCount` expected `DEMO_USERS.length` _(expression)_
    - :459 `toBe` expected `'••••••••'` _(literal)_
    - :467 `toEqual` expected `DEMO_USERS.map((user) => user.password)` _(expression)_
    - :468 `toBeVisible` expected _no expected value_ _(none)_
    - :469 `toBeDisabled` expected _no expected value_ _(none)_
- `the precomputed-table button is never live before its table exists` — e2e/claims.spec.ts:472
    - :489 `expect` expected _no expected value_ _(none)_
    - :499 `toBe` expected `true` _(expression)_
    - :500 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :501 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :505 `toContainText` expected `'Precomputed', { timeout: 120_000 }` _(expression)_
- `the precomputed-table lookup is a real lookup, and its counter matches the cells` — e2e/claims.spec.ts:508
    - :516 `toHaveCount` expected `DEMO_USERS.length, { timeout: 60_000 }` _(expression)_
    - :519 `expect` expected _no expected value_ _(none)_
    - :527 `toMatch` expected `/^[0-9a-f]{32}$/u` _(regex)_
    - :528 `toBe` expected `digests[4]` _(expression)_
    - :529 `toBe` expected `DEMO_USERS.length - 1` _(expression)_
    - :532 `toContainText` expected `'1 hash(es) appear more than once'` _(literal)_
    - :534 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :536 `toContainText` expected `'Precomputed', { timeout: 120_000 }` _(expression)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :556 `toBe` expected `DEMO_USERS[index].password` _(expression)_
    - :562 `toEqual` expected `['ivan']` _(expression)_
    - :563 `toHaveLength` expected `DEMO_USERS.length - 1` _(expression)_
    - :567 `toBe` expected `hits.length` _(expression)_
    - :568 `toBe` expected `DEMO_USERS.length` _(expression)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :572 `toBe` expected _no expected value_ _(none)_
    - :575 `toBeVisible` expected _no expected value_ _(none)_
    - :578 `expect` expected _no expected value_ _(none)_
    - :579 `expect` expected _no expected value_ _(none)_
- `the bcrypt dictionary attack reports the accounts it actually cracked, and retires that report when the cost changes` — e2e/claims.spec.ts:583
    - :598 `toBeEnabled` expected `{ timeout: 240_000 }` _(expression)_
    - :600 `toHaveText` expected `'4'` _(literal)_
    - :601 `toBeEnabled` expected `{ timeout: 240_000 }` _(expression)_
    - :605 `toHaveLength` expected `DEMO_USERS.length` _(expression)_
    - :607 `toBe` expected `4` _(literal)_
    - :610 `toBe` expected `stored[4]` _(expression)_
    - :611 `toBe` expected `DEMO_USERS.length` _(expression)_
    - :614 `toContainText` expected `'Result at cost', { timeout: 240_000 }` _(expression)_
    - :626 `toMatch` expected `new RegExp('^${user.password.replace(/[$#]/gu, '\\$&')} \\(word #\\d+\\)$', 'u')` _(expression)_
    - :632 `toBe` expected `cracked.length` _(expression)_
    - :633 `toBe` expected `DEMO_USERS.length` _(expression)_
    - :634 `toBe` expected `survived.length` _(expression)_
    - :635 `toBe` expected `4` _(literal)_
    - :638 `expect` expected _no expected value_ _(none)_
    - :641 `expect` expected _no expected value_ _(none)_
    - :647 `toBe` expected `4` _(literal)_
    - :648 `toBe` expected `attempts` _(expression)_
    - :651 `toBe` expected `4` _(literal)_
    - :652 `toBe` expected `rate` _(expression)_
    - :653 `toBeVisible` expected _no expected value_ _(none)_
    - :660 `toHaveText` expected `'8'` _(literal)_
    - :662 `expect` expected _no expected value_ _(none)_
    - :663 `expect` expected _no expected value_ _(none)_
    - :664 `toBeVisible` expected _no expected value_ _(none)_
    - :665 `toBeVisible` expected _no expected value_ _(none)_
    - :666 `toBe` expected `'Run Real Dictionary Attack'` _(literal)_
    - :670 `toBeEnabled` expected `{ timeout: 240_000 }` _(expression)_
    - :672 `toBe` expected `'not attempted'` _(literal)_
    - :676 `toBe` expected `8` _(literal)_

**Mutation records** (2 file(s)):

- `docs/evidence/student-challenge-mutations.json` (32189 bytes)
- `mutation-evidence.json` (749 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15134 bytes):

```markdown
## What It Is

bcrypt is a password hashing function designed by Niels Provos and David Mazières (1999), built on the Blowfish cipher with a deliberately slow and adaptive cost factor. Its cost is an exponent: after one salted key expansion, Eksblowfish runs 2^cost rounds with two ExpandKey calls per round. Cost 6 runs 64 rounds and makes 129 expansion calls; cost 7 runs 128 rounds and makes 257 calls. [Original key schedule](https://www.usenix.org/legacy/events/usenix99/provos/provos_html/node4.html). It is a widely deployed password hashing scheme: Rails' `has_secure_password` depends on bcrypt, PHP's `PASSWORD_DEFAULT` currently aliases bcrypt, Node.js applications commonly use `bcrypt` or `bcryptjs`, and OpenBSD uses bcrypt as its default password hash. On Linux, bcrypt (`$2b$`) is supported through libxcrypt but is *not* the `/etc/shadow` default — most distributions use SHA-512-crypt (`$6$`), and Debian 11+, Ubuntu 22.04+, and Fedora 35+ default to yescrypt (`$y$`). Its adaptive cost factor allows security to be maintained as hardware improves without changing the stored hash format. The security model is one-way: hashes cannot be reversed, only verified.
```

Full README: https://github.com/systemslibrarian/crypto-lab-bcrypt-forge/blob/HEAD/README.md

---

## Bitcoin Wallet

- **slug**: `crypto-lab-bitcoin-wallet`
- **repo**: https://github.com/systemslibrarian/crypto-lab-bitcoin-wallet
- **live**: https://systemslibrarian.github.io/crypto-lab-bitcoin-wallet/
- **commit_sha**: `8b294136560baf19c333c1908600b75e6ba48182` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #000000
- **MISSING FIELDS**: verification

**Name (H1)**: Bitcoin Wallet  — _read from src/ui.ts_

**Subtitle**: secp256k1 · HASH160 · Base58Check · Bech32 · BIP-39 · BIP-32  — _read from src/ui.ts_

**Description**: Runs the real derivation chain in your browser — 32 random bytes → secp256k1 public key → HASH160 → P2PKH & P2WPKH addresses, plus a BIP-39 mnemonic decoded to a BIP-32 master key and walked down a derivation path.  — _read from src/ui.ts_

**Why it matters**: Those 12 words and 32 bytes ARE the money — anyone who sees them can spend your Bitcoin, and there is no reset. Knowing how the chain is built is how you tell a safe wallet from a trap, and why hardware keys exist.  — _read from src/ui.ts_

**Card copy**: How a Bitcoin wallet works in your browser: secp256k1 keys become P2PKH and P2WPKH addresses through HASH160, a BIP-39 recovery phrase becomes a seed through PBKDF2, and BIP-32 derives hardened child keys.

**Chips**: secp256k1 · BIP-32 · BIP-39 · Bech32

**Implements**: HMAC `src/engine.ts:251`, PBKDF2 `src/engine.ts:187`, secp256k1 `src/engine.ts:10`, SHA-256 `src/engine.ts:41`, SHA-512 `src/engine.ts:192`

**Attacks shown**: Nonce reuse `src/ui.ts:1288`

**Comment-only (named in code comments, not executed)**: BCH `src/qr.ts:326`, Reed-Solomon `src/qr.ts:41`

**References**: BIKE, BLAKE3, ECDH, ECDSA, FROST, Merkle tree, P-256, Pollard kangaroo, SHA-3, X25519

**Standards body**: IETF, NIST, SECG

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-319-39555-5_9` — first seen README.md:94 (2×)
- `10.1007/978-3-662-47854-7_31` — first seen README.md:92 (2×)
- `10.1145/3319535.3354236` — first seen README.md:90 (2×)
- `10.1145/3460120.3484807` — first seen README.md:91 (2×)
- `10.1145/3830454.3832700` — first seen README.md:96 (2×)
- `10.14722/ndss.2026.242854` — first seen README.md:97 (2×)
- `10.1515/tmmp-2016-0030` — first seen README.md:95 (2×)
- `doi.org/10.1007/978-3-319-39555-5_9` — first seen README.md:94 (2×)
- `doi.org/10.1007/978-3-662-47854-7_31` — first seen README.md:92 (2×)
- `doi.org/10.1145/3319535.3354236` — first seen README.md:90 (2×)
- `doi.org/10.1145/3460120.3484807` — first seen README.md:91 (2×)
- `doi.org/10.1145/3830454.3832700` — first seen README.md:96 (2×)
- `doi.org/10.14722/ndss.2026.242854` — first seen README.md:97 (2×)
- `doi.org/10.1515/tmmp-2016-0030` — first seen README.md:95 (2×)
- `eprint.iacr.org/2026/2300` — first seen README.md:93 (3×)
- `ISO/IEC 18004` — first seen src/qr.ts:1 (3×)

**README — What Can Go Wrong**:

```text
- **A browser is not a vault:** keys generated in a web tab can be exposed by malicious extensions, cross-site scripting, swap files, or clipboard sniffers — never put real funds behind a browser-generated key.
- **Weak entropy:** a seed is only as strong as its randomness; a broken or backdoored RNG produces guessable keys and predictable addresses.
- **Seed-phrase phishing:** anyone who learns your mnemonic controls the funds, and fake "validate your phrase" prompts are a common theft vector.
- **No passphrase = single factor:** a BIP-39 seed with no extra passphrase rests entirely on the secrecy of the words themselves. A wrong passphrase does not fail a checksum either — it silently derives a different, perfectly valid wallet.
- **Every layer below the words can spend:** entropy → words (+ passphrase) → 64-byte seed → BIP-32 master key → child keys. A leaked child private key spends that address's coins without revealing the words, and an `xprv` spends everything under it — "only the seed can spend" is not true, which is why the page prints a child private key and WIF where you can see it.
- **An xpub plus one normal child private key can expose its parent:** the xpub supplies the parent public key and chain code, so the public non-hardened offset can be subtracted from the child private key. Hardened derivation prevents this particular parent-recovery relation.
- **HD derivation is not multisignature or threshold signing:** BIP-32 makes many ordinary keys from one root. Distributing signing authority requires a separate protocol and introduces quorum-availability assumptions.
- **Address reuse leaks privacy:** reusing one address links transactions on a public ledger; HD wallets exist precisely so each receive can use a fresh address.
```

**Claims tested** (e2e/claims.spec.ts, 20 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:42
    - :42 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:146
    - :146 `toHaveLength` expected `5` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:148
    - :148 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:210
    - :210 `toHaveCount` expected `12` _(literal)_
- `every published BIP vector recomputes to a match, and each badge agrees with the values it printed` — e2e/claims.spec.ts:234
    - :240 `toHaveCount` expected `3` _(literal)_
    - :248 `toHaveText` expected `'✓ match'` _(literal)_
    - :249 `toHaveClass` expected `/scenario-status--valid/` _(regex)_
    - :252 `expect` expected _no expected value_ _(none)_
    - :253 `toBe` expected `m![2]` _(expression)_
    - :257 `toHaveCount` expected `0` _(literal)_
    - :266 `toHaveText` expected `katAddress` _(expression)_
- `both addresses provably commit to the HASH160 the page displayed, and a second Generate replaces every value` — e2e/claims.spec.ts:272
    - :278 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :279 `toMatch` expected _no expected value_ _(none)_
    - :282 `toMatch` expected `/^[0-9a-f]{40}$/` _(regex)_
    - :287 `expect` expected _no expected value_ _(none)_
    - :294 `toBe` expected `25` _(literal)_
    - :295 `toBe` expected `0` _(literal)_
    - :296 `toBe` expected `p.hash160` _(expression)_
    - :297 `toBe` expected _no expected value_ _(none)_
    - :303 `toBe` expected `'bc'` _(literal)_
    - :304 `toBe` expected `true` _(expression)_
    - :305 `toBe` expected `0` _(literal)_
    - :306 `toBe` expected `p.hash160` _(expression)_
    - :314 `toHaveText` expected `first.hash160` _(expression)_
    - :315 `toHaveText` expected `first.p2pkh` _(expression)_
    - :316 `toHaveText` expected `first.p2wpkh` _(expression)_
    - :320 `toHaveCount` expected `2` _(literal)_
    - :321 `toHaveText` expected `first.p2pkh` _(expression)_
    - :322 `toHaveText` expected `first.p2wpkh` _(expression)_
    - :323 `toHaveCount` expected `2` _(literal)_
    - :329 `toHaveText` expected _no expected value_ _(none)_
    - :334 `toBe` expected `first[k]` _(expression)_
    - :337 `toHaveText` expected `second.hash160` _(expression)_
    - :338 `toHaveText` expected `second.p2pkh` _(expression)_
- `the bit strip accounts for all 132 bits, each band indexes its own word, and the checksum badge matches an independent SHA-256` — e2e/claims.spec.ts:344
    - :349 `toHaveLength` expected `12` _(literal)_
    - :354 `toBe` expected `128` _(literal)_
    - :355 `toBe` expected `4` _(literal)_
    - :356 `toBe` expected _no expected value_ _(none)_
    - :359 `toBe` expected `132` _(literal)_
    - :360 `toHaveLength` expected `12` _(literal)_
    - :361 `toHaveLength` expected `11` _(literal)_
    - :362 `toBe` expected `true` _(expression)_
    - :365 `toHaveLength` expected `12` _(literal)_
    - :368 `toBe` expected _no expected value_ _(none)_
    - :371 `expect` expected _no expected value_ _(none)_
    - :372 `expect` expected _no expected value_ _(none)_
    - :373 `toBe` expected `String(i + 1).padStart(2, '0')` _(expression)_
    - :378 `toEqual` expected `phrase` _(expression)_
    - :380 `toEqual` expected `phrase` _(expression)_
    - :383 `toBe` expected `true` _(expression)_
    - :384 `expect` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :391 `toBe` expected `true` _(expression)_
- `mangling the last word reaches the broken-checksum state, names the cause, and is confirmed broken by an independent SHA-256` — e2e/claims.spec.ts:397
    - :404 `toHaveText` expected `'✗ checksum broken'` _(literal)_
    - :409 `toBe` expected `false` _(expression)_
    - :413 `expect` expected _no expected value_ _(none)_
    - :414 `expect` expected _no expected value_ _(none)_
    - :421 `toEqual` expected `[11]` _(expression)_
    - :425 `toHaveValue` expected `mangled.join(' ')` _(expression)_
    - :427 `toHaveText` expected `'invalid (bad word or checksum)'` _(literal)_
    - :428 `toHaveClass` expected `/scenario-status--invalid/` _(regex)_
    - :433 `toEqual` expected `phrase` _(expression)_
    - :436 `toContainText` expected `'checksum now fails'` _(literal)_
- `flipping one entropy bit re-indexes its band and the badge tracks the recomputed checksum either way` — e2e/claims.spec.ts:442
    - :452 `toHaveAttribute` expected `'aria-pressed', wasPressed === 'true' ? 'false' : 'true'` _(expression)_
    - :453 `toHaveText` expected `wasPressed === 'true' ? '0' : '1'` _(expression)_
    - :456 `toBe` expected `1 - before.bands[0][3]` _(expression)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :461 `toBe` expected `value` _(expression)_
    - :462 `toBe` expected `before.words[0].text` _(expression)_
    - :469 `expect` expected _no expected value_ _(none)_
    - :472 `toHaveCount` expected `4` _(literal)_
    - :473 `toHaveCount` expected `0` _(literal)_
- `all editable entropy bits have a 24 by 24 CSS pixel target` — e2e/claims.spec.ts:476
    - :480 `toHaveCount` expected `128` _(literal)_
    - :489 `toBe` expected `0` _(literal)_
- `the page can produce a one-word change the checksum misses, and both the badge and the validator call it valid` — e2e/claims.spec.ts:504
    - :519 `expect` expected _no expected value_ _(none)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :528 `expect` expected _no expected value_ _(none)_
    - :531 `toHaveValue` expected `changedWords.join(' ')` _(expression)_
    - :532 `toHaveText` expected `'checksum valid'` _(literal)_
    - :538 `expect` expected _no expected value_ _(none)_
    - :539 `expect` expected _no expected value_ _(none)_
    - :540 `expect` expected _no expected value_ _(none)_
    - :541 `expect` expected _no expected value_ _(none)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :546 `toContainText` expected `'still validates'` _(literal)_
- `the page never claims a wrong word always fails validation` — e2e/claims.spec.ts:549
    - :553 `expect` expected _no expected value_ _(none)_
    - :555 `expect` expected _no expected value_ _(none)_
    - :556 `toMatch` expected `/about 1 in 16/` _(regex)_
- `the address table names the purpose subtree it derives from, and the ones it does not` — e2e/claims.spec.ts:563
    - :568 `toHaveCount` expected `5` _(literal)_
    - :572 `expect` expected _no expected value_ _(none)_
    - :573 `expect` expected _no expected value_ _(none)_
    - :574 `expect` expected _no expected value_ _(none)_
    - :581 `toEqual` expected `["44'", "49'", "84'", "86'"]` _(expression)_
    - :582 `toBe` expected `"m/84'/0'/0'/0/i"` _(literal)_
    - :583 `toBe` expected `"m/86'/0'/0'/0/i"` _(literal)_
    - :584 `expect` expected _no expected value_ _(none)_
    - :587 `toHaveValue` expected `/^m\/44'/` _(regex)_
- `the xpub card does not claim only the seed can spend, while the page prints a child private key` — e2e/claims.spec.ts:594
    - :603 `toMatch` expected `/priv hex\s*[0-9a-f]{64}/` _(regex)_
    - :604 `toMatch` expected `/WIF\s*[KL5][1-9A-HJ-NP-Za-km-z]{50,}/` _(regex)_
    - :609 `expect` expected _no expected value_ _(none)_
    - :610 `expect` expected _no expected value_ _(none)_
    - :611 `expect` expected _no expected value_ _(none)_
- `the validator passes the official phrase, names its failures, and retires the verdict when the phrase is edited` — e2e/claims.spec.ts:617
    - :623 `toHaveText` expected `'awaiting input'` _(literal)_
    - :624 `toHaveClass` expected `/scenario-status--pending/` _(regex)_
    - :628 `toHaveText` expected `'checksum valid'` _(literal)_
    - :629 `toHaveClass` expected `/scenario-status--valid/` _(regex)_
    - :637 `toHaveText` expected _no expected value_ _(none)_
    - :640 `toHaveClass` expected `/scenario-status--pending/` _(regex)_
    - :641 `toContainText` expected `'no longer applies'` _(literal)_
    - :646 `toHaveText` expected `'invalid (bad word or checksum)'` _(literal)_
    - :647 `toHaveClass` expected `/scenario-status--invalid/` _(regex)_
    - :652 `toHaveText` expected `'invalid (bad word or checksum)'` _(literal)_
    - :657 `toHaveText` expected `'invalid (bad word or checksum)'` _(literal)_
    - :662 `toHaveText` expected `'awaiting input'` _(literal)_
    - :663 `toHaveClass` expected `/scenario-status--pending/` _(regex)_
- `malformed derivation paths and indices are refused by name instead of silently deriving a wrong address` — e2e/claims.spec.ts:669
    - :676 `toHaveText` expected `"Derived along m/44'/0'/0'/0/0"` _(literal)_
    - :677 `toHaveCount` expected `6` _(literal)_
    - :678 `toBeVisible` expected _no expected value_ _(none)_
    - :683 `toHaveText` expected `"Path must start with 'm', e.g. m/44'/0'/0'/0/0"` _(literal)_
    - :684 `toHaveCount` expected `0` _(literal)_
    - :685 `toHaveCount` expected `0` _(literal)_
    - :686 `toBeHidden` expected _no expected value_ _(none)_
    - :693 `toContainText` expected `'Path error'` _(literal)_
    - :694 `toContainText` expected `'"abc"'` _(literal)_
    - :695 `toHaveCount` expected `0` _(literal)_
    - :699 `toContainText` expected `'Path error'` _(literal)_
    - :700 `toContainText` expected `'out of range'` _(literal)_
    - :701 `toHaveCount` expected `0` _(literal)_
    - :705 `toContainText` expected `'Path error'` _(literal)_
    - :706 `toContainText` expected `'"1.5"'` _(literal)_
    - :712 `toHaveText` expected `"Derived along m/44'/0'/0'/0/0"` _(literal)_
    - :714 `toHaveText` expected `'Index must be a non-negative integer.'` _(literal)_
    - :715 `toHaveCount` expected `0` _(literal)_
    - :717 `toHaveText` expected `'Index must be a non-negative integer.'` _(literal)_
    - :721 `toHaveText` expected `"Derived along m/44'/0'/0'/0/0"` _(literal)_
    - :722 `toHaveCount` expected `6` _(literal)_
    - :723 `toHaveText` expected `good` _(expression)_
- `the receive index walks the same addresses the five-address table lists, and all five are distinct` — e2e/claims.spec.ts:729
    - :736 `toHaveCount` expected `5` _(literal)_
    - :741 `toBe` expected `String(i)` _(expression)_
    - :744 `toBe` expected `5` _(literal)_
    - :745 `toBe` expected `5` _(literal)_
    - :749 `toHaveText` expected `'Derived along m/44'/0'/0'/0/${i}'` _(expression)_
    - :751 `toBe` expected `table[i].p2pkh` _(expression)_
    - :752 `toBe` expected `table[i].p2wpkh` _(expression)_
    - :754 `toBe` expected `values[3]` _(expression)_
    - :755 `toBe` expected `values[3]` _(expression)_
    - :762 `toBe` expected `table[0].p2pkh` _(expression)_
- `the drill counts placed words consistently, names a wrong word, and can be restarted after completion` — e2e/claims.spec.ts:768
    - :776 `toHaveCount` expected `12` _(literal)_
    - :777 `toHaveCount` expected `12` _(literal)_
    - :778 `toHaveText` expected `'Drill started — click the words in order.'` _(literal)_
    - :783 `toHaveText` expected `'That word is out of order for slot 1. Try again.'` _(literal)_
    - :784 `toContainText` expected `'Expected ${phrase[0]}'` _(expression)_
    - :785 `toHaveCount` expected _no expected value_ _(none)_
    - :788 `toHaveText` expected `'—'` _(literal)_
    - :796 `toHaveText` expected `'Placed 1 of 12.'` _(literal)_
    - :798 `expect` expected _no expected value_ _(none)_
    - :802 `toHaveClass` expected `/memorize-slot--ok/` _(regex)_
    - :803 `toHaveCount` expected `0` _(literal)_
    - :809 `toHaveCount` expected `placed` _(expression)_
    - :810 `toHaveCount` expected `placed` _(expression)_
    - :812 `toHaveText` expected `'Placed ${placed} of 12.'` _(expression)_
    - :813 `toHaveCount` expected `12 - placed` _(expression)_
    - :815 `toHaveText` expected `'✓ Perfect — every word in order.'` _(literal)_
    - :816 `toContainText` expected `'Drill complete'` _(literal)_
    - :821 `toEqual` expected `phrase` _(expression)_
    - :825 `toHaveCount` expected `0` _(literal)_
    - :826 `toHaveCount` expected `0` _(literal)_
    - :828 `toHaveCount` expected `12` _(literal)_
    - :829 `toHaveText` expected `'Drill started — click the words in order.'` _(literal)_
- `no element carrying the hidden attribute is actually rendered` — e2e/claims.spec.ts:837
    - :856 `toEqual` expected `[]` _(expression)_
- `the full path and receive index identify the same exact child` — e2e/claims.spec.ts:859
    - :866 `toContainText` expected `'"garbage"'` _(literal)_
    - :867 `toHaveCount` expected `0` _(literal)_
    - :868 `toHaveCount` expected `0` _(literal)_
    - :870 `toHaveValue` expected `'17'` _(literal)_
    - :871 `toHaveText` expected `"Derived along m/17'"` _(literal)_
    - :873 `toHaveValue` expected `"m/18'"` _(literal)_
    - :874 `toHaveText` expected `"Derived along m/18'"` _(literal)_
    - :877 `toHaveText` expected `'Index must be a non-negative integer.'` _(literal)_
    - :878 `toHaveCount` expected `0` _(literal)_
    - :880 `toHaveText` expected `'Derived along m'` _(literal)_
    - :881 `toBeDisabled` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (3701 bytes)
- `scripts/check-challenge-mutation.mjs` (7474 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22692 bytes):

```markdown
## What It Is

A working model of **Bitcoin wallet mechanics** — the chain that turns 32 random bytes into a spendable address, and 12 words into a hierarchical-deterministic wallet — using **real cryptography in the browser**. The page composes the [`@noble/secp256k1`](https://github.com/paulmillr/noble-secp256k1) and [`@noble/hashes`](https://github.com/paulmillr/noble-hashes) libraries to walk the full pipeline: secp256k1 private key → compressed public key → HASH160 (SHA-256 → RIPEMD-160) → P2PKH `1...` (Base58Check, version byte `0x00` — the original Bitcoin address format, which predates the BIP process; BIP-13 is the `3...` pay-to-script-hash format) and P2WPKH `bc1...` (Bech32, BIP-173); BIP-39 entropy → 12-word mnemonic with checksum → PBKDF2-HMAC-SHA512 seed; BIP-32 master key → hardened/normal child derivation along a path like `m/44'/0'/0'/0/0`. Its **Challenge** lets students write Python that keeps the first eleven words of a fresh phrase and finds a different last word that the checksum still accepts, then measures how often their program wins. The derivation logic is validated at boot and in CI against the official **BIP-32 Test Vector 1** — the boot self-test derives the mixed hardened/normal path `m/0'/1/2'/2/1000000000` from seed `000102…0f` and compares the serialized `xprv`/`xpub` byte-for-byte to the published extended keys — the **BIP-39** test phrase (`abandon × 11, about` with passphrase `TREZOR` → seed prefix `c55257c360c07c72`), and the textbook privkey = 1 P2PKH address `1BgGZ9tcN4rm9KBzDn7KprQz87SZ26SAMH`. A Vitest suite (`npm test`) asserts all of these as known-answer tests, including both official BIP-39 Trezor vectors, the BIP-173 Bech32 example, and the BIP-32 CKDpriv edge-case contract — `deriveChild` takes an injectable HMAC solely so the test can force `parse256(IL) >= n` and `k_i = 0` and assert that derivation advances to the next index, since with the real HMAC those branches occur with probability about 2<sup>-127</sup>. The in-repo QR encoder has its own suite: the module bitmaps for fixed addresses are pinned to digests taken from an independent reference encoder, and a spec-side reader decodes each generated symbol back to the original string. This is mainnet-style derivation **for education only** — do not hold real funds on any key generated here.

The lockfile selects `@noble/secp256k1` 3.2.0 and `@noble/hashes` 2.4.0. The secp256k1 publisher [states that the current rewrite has not been independently audited](https://github.com/paulmillr/noble-secp256k1/blob/04c95fb63085e862a14616ce5b86549fea56191c/README.md#security); its v1 audit (Cure53, April 2021) does not establish an audit of this locked version. The hashes audit (Cure53, January 2022) was carried out at version 1.0.0, not at the locked 2.4.0.
```

Full README: https://github.com/systemslibrarian/crypto-lab-bitcoin-wallet/blob/HEAD/README.md

---

## Collision Vault

- **slug**: `crypto-lab-collision-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-collision-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-collision-vault/
- **commit_sha**: `e6923c4b149197db6c486d20cca6a64162881a03` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #d6455d
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: Collision Vault  — _read from demos/collision-vault/src/main.ts_

**Subtitle**: Hash collisions · MD5 / SHA-1 broken · SHA-256 / SHA-3 resist  — _read from demos/collision-vault/src/main.ts_

**Description**: Verify published MD5 and SHA-1 collision pairs live — two genuinely different files hashing to one digest — and watch SHA-256 / SHA-3 keep them apart, with the Merkle–Damgård chaining values traced as they re-converge.  — _read from demos/collision-vault/src/main.ts_

**Why it matters**: To check file integrity, compare a SHA-256 or SHA3-256 digest with an expected digest obtained from a trusted source, such as a signed release manifest. A collision shows that two different files share a digest. Finding a match for an independently fixed file is the separate second-preimage problem.  — _read from demos/collision-vault/src/main.ts_

**Card copy**: Check real published MD5 and SHA-1 collisions, then compare full-round SHA-256 and SHA-3. Separate panels check a published 36-step SHA-256 pair and a 2026 collision in Neulaser, an NGCC round-one hash candidate.

**Chips**: MD5 · SHA-1 · SHAttered · Chosen-Prefix Collision

**Implements**: MD5 `demos/collision-vault/src/hashing/md5.ts:18`, SHA-1 `demos/collision-vault/src/hashing/trace.ts:111`, SHA-256 `demos/collision-vault/src/hashing/index.ts:79`, SHA-3 `demos/collision-vault/src/hashing/sha3.ts:9`, SHA-512 `demos/collision-vault/src/hashing/index.ts:81`

**Attacks shown**: Brute force `demos/collision-vault/src/pairs/manifest.ts:64`, Collision attack `demos/collision-vault/src/hashing/index.ts:44`, Length extension `README.md:66`

**Comment-only (named in code comments, not executed)**: Argon2 `demos/collision-vault/src/hashing/md5.ts:8`, BLAKE3 `demos/collision-vault/src/hashing/md5.ts:8`, Keccak `demos/collision-vault/src/hashing/sha3.ts:1`

**References**: BLAKE3, CMAC, GHASH, HMAC, Keccak, Kupyna, Merkle tree, Poly1305, Streebog

**Standards body**: IETF, NIST

**Implementation**: WebCrypto / noble / local reduced-round SHA-256 and Neulaser

**Spec citations, exactly as written**:

- `10.1007/0-387-34805-0_39` — first seen README.md:169 (2×)
- `10.1007/11426639_2` — first seen README.md:171 (3×)
- `10.1007/978-3-032-25333-0_4` — first seen README.md:176 (2×)
- `10.1007/978-3-319-63688-7_19` — first seen README.md:174 (2×)
- `10.1007/978-3-540-72540-4_1` — first seen README.md:172 (2×)
- `10.17487/rfc1321` — first seen README.md:170 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:173 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:175 (2×)
- `CRYPTO 2017` — first seen README.md:174 (3×)
- `doi.org/10.1007/0-387-34805-0_39` — first seen README.md:169 (2×)
- `doi.org/10.1007/11426639_2` — first seen README.md:171 (2×)
- `doi.org/10.1007/978-3-032-25333-0_4` — first seen README.md:176 (2×)
- `doi.org/10.1007/978-3-319-63688-7_19` — first seen README.md:174 (2×)
- `doi.org/10.1007/978-3-540-72540-4_1` — first seen README.md:172 (2×)
- `doi.org/10.17487/rfc1321` — first seen README.md:170 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:173 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:175 (2×)
- `ePrint 2026/1120` — first seen README.md:124 (1×)
- `ePrint 2026/232` — first seen README.md:176 (2×)
- `ePrint 2026/3229` — first seen README.md:72 (2×)
- `eprint.iacr.org/2026/1120` — first seen README.md:119 (4×)
- `eprint.iacr.org/2026/2152` — first seen README.md:138 (1×)
- `eprint.iacr.org/2026/232` — first seen README.md:119 (2×)
- `EUROCRYPT 2005` — first seen README.md:10 (3×)
- `EUROCRYPT 2007` — first seen README.md:172 (2×)
- `EUROCRYPT 2026` — first seen README.md:176 (5×)
- `FIPS 180-4` — first seen README.md:6 (6×)
- `FIPS 202` — first seen README.md:7 (6×)
- `RFC 1321` — first seen README.md:6 (8×)
- `RFC 9530` — first seen README.md:20 (1×)
- `rfc9530` — first seen README.md:20 (1×)

**README — What Can Go Wrong**:

```text
- Using MD5 or SHA-1 for any adversarial integrity purpose: practical chosen-prefix collisions let an attacker craft two different files with the same digest, which is how a rogue CA certificate (2008) and the Flame malware (2012) were signed.
- Relying on a hash's collision strength for password storage: collision resistance is the wrong property, and a fast hash only speeds up brute force — use a password KDF instead.
- Length-extension on Merkle–Damgård hashes (MD5, SHA-1, SHA-256): building a MAC as `H(secret || message)` is forgeable; use HMAC.
- Confusing collision resistance with preimage resistance: practical collisions in MD5 and SHA-1 do not imply a practical way to invert a digest of the full padded hash. Do not use either hash where collision resistance is required.
- **Reduced MD5 is a different target.** [Tim Cotten, ePrint 2026/3229](https://opencryptology.org/2026/3229) (preprint revised 9 December 2026) reports a preimage result for the 31-step MD5 compression function with a fixed chaining value. It does not show inversion of a properly padded 31-step hash or of full 64-step MD5.
- Truncating a strong digest too aggressively drops collision security below the birthday bound and can reopen collision risk.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 19293 bytes):

```markdown
## What It Is

Collision Vault verifies **real, already-published hash collisions** for the broken hash
functions **MD5** (RFC 1321) and **SHA-1** (FIPS 180-4), and contrasts them with the
collision-resistant **SHA-256** (FIPS 180-4) and **SHA3-256** (FIPS 202). These are
cryptographic hash functions: unkeyed, public functions that map arbitrary input to a
fixed-size digest, whose core promise is *collision resistance* — it should be infeasible
to find two different inputs with the same digest. MD5 (Wang & Yu, EUROCRYPT 2005) and SHA-1
(SHAttered, 2017) no longer hold that promise, and this demo recomputes digests live in the
browser over bundled, genuinely different file pairs to prove it. It does **not** find new
collisions — that is a massive offline computation — it verifies real ones and shows the
broken hash failing while the modern hashes keep the files apart.
```

Full README: https://github.com/systemslibrarian/crypto-lab-collision-vault/blob/HEAD/README.md

---

## Merkle Proofs

- **slug**: `crypto-lab-merkle-proofs`
- **repo**: https://github.com/systemslibrarian/crypto-lab-merkle-proofs
- **live**: https://systemslibrarian.github.io/crypto-lab-merkle-proofs/
- **commit_sha**: `70d04d489951588ef4f3a2f64a9474b420220633` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #10b981
- **MISSING FIELDS**: verification

**Name (H1)**: Merkle Proofs  — _read from index.html_

**Subtitle**: Inclusion & Consistency · SHA-256 · RFC 6962  — _read from index.html_

**Description**: Build a Merkle tree, then generate and verify inclusion and consistency proofs against its root using RFC 6962 domain separation.  — _read from index.html_

**Why it matters**: One tiny root commits to millions of records, and a handful of hashes proves any one is in the set — without the whole set. This is how Bitcoin light clients, Git, and Certificate Transparency stay honest at scale.  — _read from index.html_

**Card copy**: What a Merkle inclusion proof does and does not establish: RFC 9162 index checks, a pinned real Certificate Transparency entry, and the RFC 6962 and CVE-2012-2459 attacks.

**Chips**: SHA-256 · Merkle Proof · RFC 6962 · CVE-2012-2459

**Implements**: Merkle tree `src/main.ts:10`, SHA-256 `src/merkle/hash.ts:21`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Argon2 `src/merkle/ct-fixture.ts:4`, ECDSA `src/merkle/ct-fixture.ts:17`

**References**: Argon2, ECDSA, SHA-512

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-48184-2_32` — first seen README.md:129 (2×)
- `10.1007/978-3-319-45741-3_8` — first seen README.md:132 (2×)
- `10.1145/3830454.3832730` — first seen README.md:133 (2×)
- `10.17487/RFC6962` — first seen README.md:130 (2×)
- `10.17487/RFC9162` — first seen README.md:131 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:134 (2×)
- `CRYPTO ’87` — first seen README.md:129 (2×)
- `doi.org/10.1007/3-540-48184-2_32` — first seen README.md:129 (2×)
- `doi.org/10.1007/978-3-319-45741-3_8` — first seen README.md:132 (2×)
- `doi.org/10.1145/3830454.3832730` — first seen README.md:133 (2×)
- `doi.org/10.17487/RFC6962` — first seen README.md:130 (3×)
- `doi.org/10.17487/RFC9162` — first seen README.md:131 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:134 (2×)
- `FIPS 180-4` — first seen README.md:134 (2×)
- `FIPS 203` — first seen README.md:117 (1×)
- `RFC 6962` — first seen README.md:5 (44×)
- `RFC 9162` — first seen README.md:26 (13×)
- `rfc6962` — first seen index.html:177 (3×)
- `rfc9162` — first seen index.html:459 (4×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Where this sits: this lab is about what a proof means — where the trusted root has to come from, the exact bytes hashed at every step, RFC 9162 index-based verification, the attacks a construction survives or does not, and a real Certificate Transparency entry checked against a production log. If you want the structure instead — the tree drawn with parent-to-child connectors, one climb walked level by level with the nodes lighting up as the running hash rises, and the recomputed and committed roots asserted equal byte for byte at the top — that is crypto-lab-merkle-vault. The two labs share a subject and deliberately answer different questions about it.

**Claims tested** (e2e/claims.spec.ts, 16 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:24
    - :24 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `toContainText` expected `'INCLUDED'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `expect` expected _no expected value_ _(none)_
- `explorer: the honest proof recomputes exactly the root the tree published` — e2e/claims.spec.ts:67
    - :76 `toBe` expected `6` _(literal)_
    - :77 `toBe` expected `leaves` _(expression)_
    - :78 `toBe` expected `Math.ceil(Math.log2(leaves))` _(expression)_
    - :84 `expect` expected _no expected value_ _(none)_
    - :85 `toBe` expected `steps` _(expression)_
    - :86 `toBe` expected `steps` _(expression)_
    - :89 `expect` expected _no expected value_ _(none)_
    - :93 `toBe` expected `root` _(expression)_
    - :94 `toBe` expected `trusted` _(expression)_
    - :95 `toContainText` expected _no expected value_ _(none)_
    - :98 `toHaveClass` expected `/mt-verdict--ok/` _(regex)_
    - :102 `toHaveLength` expected `steps + 1` _(expression)_
    - :103 `expect` expected _no expected value_ _(none)_
    - :104 `toHaveText` expected `'Step ${steps} of ${steps}'` _(expression)_
- `explorer tamper: changing the leaf or flipping a proof bit is rejected, and recoverable` — e2e/claims.spec.ts:107
    - :115 `toContainText` expected `'REJECTED'` _(literal)_
    - :116 `toHaveClass` expected `/mt-verdict--bad/` _(regex)_
    - :117 `toContainText` expected _no expected value_ _(none)_
    - :121 `toBe` expected `root` _(expression)_
    - :122 `toBe` expected `printed.trusted` _(expression)_
    - :123 `toHaveValue` expected `/!$/` _(regex)_
    - :127 `toContainText` expected `'INCLUDED'` _(literal)_
    - :129 `toBe` expected `root` _(expression)_
    - :133 `toContainText` expected `'REJECTED'` _(literal)_
    - :135 `toBe` expected `root` _(expression)_
    - :136 `toBe` expected `root` _(expression)_
    - :142 `toBe` expected `published` _(expression)_
    - :143 `toBe` expected `published.slice(2)` _(expression)_
    - :147 `toContainText` expected `'INCLUDED'` _(literal)_
    - :149 `toContainText` expected `'REJECTED'` _(literal)_
- `explorer step-through: the trace reveals one hash at a time and withholds the verdict until the top` — e2e/claims.spec.ts:152
    - :159 `expect` expected _no expected value_ _(none)_
    - :163 `toHaveText` expected `'Step 0 of ${total}'` _(expression)_
    - :167 `toHaveText` expected `'Step ${revealed} of ${total}'` _(expression)_
    - :169 `toHaveCount` expected `revealed + 1` _(expression)_
    - :172 `toContainText` expected _no expected value_ _(none)_
    - :175 `toContainText` expected `'INCLUDED'` _(literal)_
    - :176 `toContainText` expected `'REJECTED'` _(literal)_
    - :178 `toHaveCount` expected `0` _(literal)_
    - :181 `toContainText` expected `'INCLUDED'` _(literal)_
    - :183 `toBe` expected `trusted` _(expression)_
- `explorer builder: editing the leaf set moves the root and re-proves the selected leaf` — e2e/claims.spec.ts:186
    - :193 `toHaveText` expected `/^0 leaves · /` _(regex)_
    - :194 `toContainText` expected `'Add at least one leaf'` _(literal)_
    - :197 `toHaveText` expected `/^6 leaves · /` _(regex)_
    - :198 `toHaveText` expected `before` _(expression)_
    - :203 `toHaveText` expected `/^7 leaves · proof size ≤ 3 hashes$/` _(regex)_
    - :205 `toBe` expected `before` _(expression)_
    - :209 `toContainText` expected `'Proof for leaf 6'` _(literal)_
    - :210 `toHaveValue` expected `'grace'` _(literal)_
    - :211 `toContainText` expected `'INCLUDED'` _(literal)_
    - :213 `toBe` expected `after` _(expression)_
    - :214 `toBe` expected `after` _(expression)_
    - :216 `expect` expected _no expected value_ _(none)_
- `trust model: a self-supplied root verifies and the page says it proves nothing` — e2e/claims.spec.ts:223
    - :229 `toContainText` expected `'INCLUDED, AND IT MEANS SOMETHING'` _(literal)_
    - :230 `toHaveClass` expected `/mt-verdict--ok/` _(regex)_
    - :232 `expect` expected _no expected value_ _(none)_
    - :233 `expect` expected _no expected value_ _(none)_
    - :237 `toContainText` expected `'VERIFIES — AND PROVES NOTHING'` _(literal)_
    - :238 `toHaveClass` expected `/mt-verdict--bad/` _(regex)_
    - :240 `expect` expected _no expected value_ _(none)_
    - :241 `expect` expected _no expected value_ _(none)_
    - :242 `expect` expected _no expected value_ _(none)_
- `domain separation: the second-preimage forgery is blocked with 0x00/0x01 and succeeds without` — e2e/claims.spec.ts:249
    - :267 `toBeChecked` expected _no expected value_ _(none)_
    - :269 `toBe` expected `'RFC 6962 domain separation ON'` _(literal)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :271 `toBe` expected `'NO — attack blocked'` _(literal)_
    - :272 `toHaveClass` expected `/mt-verdict--ok/` _(regex)_
    - :275 `toHaveLength` expected `128` _(literal)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :281 `toContainText` expected `'FORGED LEAF ACCEPTED'` _(literal)_
    - :283 `toBe` expected `'domain separation OFF'` _(literal)_
    - :284 `toBe` expected `'YES — inclusion forged'` _(literal)_
    - :285 `toHaveClass` expected `/mt-verdict--bad/` _(regex)_
    - :286 `expect` expected _no expected value_ _(none)_
    - :287 `toHaveLength` expected `128` _(literal)_
    - :290 `toBe` expected `on.impersonated` _(expression)_
    - :294 `toContainText` expected `'FORGERY REJECTED'` _(literal)_
- `CVE-2012-2459: the collide/differ verdict matches the two roots it prints` — e2e/claims.spec.ts:297
    - :312 `toBe` expected `'Bitcoin duplication'` _(literal)_
    - :313 `toBe` expected `dup.rootB` _(expression)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `toHaveClass` expected `/mt-verdict--bad/` _(regex)_
    - :320 `toContainText` expected `'ROOTS DIFFER'` _(literal)_
    - :322 `toBe` expected `'RFC 6962 promotion'` _(literal)_
    - :323 `toBe` expected `promote.rootB` _(expression)_
    - :324 `toHaveClass` expected `/mt-verdict--ok/` _(regex)_
    - :327 `toBe` expected `dup.rootB` _(expression)_
    - :328 `toBe` expected `dup.rootA` _(expression)_
- `consistency: an honest append proves consistent with a logarithmic proof` — e2e/claims.spec.ts:335
    - :340 `toContainText` expected `'CONSISTENT'` _(literal)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :344 `toHaveClass` expected `/mt-verdict--ok/` _(regex)_
    - :349 `toBe` expected `newRoot` _(expression)_
    - :354 `toBe` expected `claimed` _(expression)_
    - :355 `expect` expected _no expected value_ _(none)_
    - :358 `toBe` expected `8` _(literal)_
    - :359 `toBe` expected `5` _(literal)_
    - :360 `toBe` expected `0` _(literal)_
    - :363 `expect` expected _no expected value_ _(none)_
- `consistency tampers: rewrite, delete and reorder are each caught and each recover` — e2e/claims.spec.ts:366
    - :372 `toContainText` expected `'CONSISTENT'` _(literal)_
    - :382 `toContainText` expected _no expected value_ _(none)_
    - :385 `toHaveClass` expected `/mt-verdict--bad/` _(regex)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :395 `toContainText` expected `marker` _(expression)_
    - :399 `toContainText` expected `'CONSISTENT'` _(literal)_
    - :400 `toBe` expected `0` _(literal)_
- `CT: the pinned real log entry verifies with 32 sibling hashes, and one flipped bit breaks it` — e2e/claims.spec.ts:408
    - :421 `toBe` expected `Math.ceil(Math.log2(treeSize))` _(expression)_
    - :422 `toBe` expected `pathLen * 32` _(expression)_
    - :425 `toContainText` expected `'INCLUDED', { timeout: 30_000 }` _(expression)_
    - :426 `toHaveClass` expected `/mt-verdict--ok/` _(regex)_
    - :428 `expect` expected _no expected value_ _(none)_
    - :429 `expect` expected _no expected value_ _(none)_
    - :430 `expect` expected _no expected value_ _(none)_
    - :434 `toBe` expected `pathLen` _(expression)_
    - :435 `toBe` expected `trustedRoot` _(expression)_
    - :440 `toContainText` expected `'REJECTED', { timeout: 30_000 }` _(expression)_
    - :441 `toHaveClass` expected `/mt-verdict--bad/` _(regex)_
    - :442 `expect` expected _no expected value_ _(none)_
    - :447 `toBe` expected `trustedRoot` _(expression)_
    - :451 `toContainText` expected `'INCLUDED', { timeout: 30_000 }` _(expression)_
- `efficiency: the headline numbers are the arithmetic of the size the slider names` — e2e/claims.spec.ts:458
    - :465 `toHaveText` expected `exp` _(expression)_
    - :482 `toBe` expected `2 ** Number(exp)` _(expression)_
    - :483 `toBe` expected `Number(exp)` _(expression)_
    - :484 `toBeCloseTo` expected `hashes * 32, 0` _(expression)_
    - :485 `toBeCloseTo` expected `1, 1` _(expression)_
    - :486 `toBe` expected `Math.round((n * 32) / (hashes * 32))` _(expression)_
    - :493 `toBe` expected `'100%'` _(literal)_
    - :494 `expect` expected _no expected value_ _(none)_
- `efficiency: a real 256-leaf tree verifies from 8 hashes` — e2e/claims.spec.ts:498
    - :502 `toContainText` expected `'Result', { timeout: 60_000 }` _(expression)_
    - :510 `toBe` expected `256` _(literal)_
    - :512 `toBe` expected `Math.log2(n)` _(expression)_
    - :513 `toBe` expected `hashes * 32` _(expression)_
    - :514 `toBe` expected `hashes` _(expression)_
    - :515 `toBe` expected `n` _(expression)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :517 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (11375 bytes)
- `scripts/challenge-mutations.mjs` (8481 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14011 bytes):

```markdown
## What It Is

This is an interactive demo of **Merkle trees** and **Merkle inclusion proofs**, built on **SHA-256** via the browser's WebCrypto API. A Merkle tree hashes a set of data blocks into a single root hash that commits to all of them at once; an inclusion proof is the short list of sibling hashes that lets anyone re-derive that root from a single leaf. The security model is purely **hash-based**: it relies on the collision and second-preimage resistance of SHA-256, with no keys or signatures involved. Hashing follows **RFC 6962** domain separation (`leaf = SHA-256(0x00 ∥ data)`, `node = SHA-256(0x01 ∥ left ∥ right)`), which is what makes the second-preimage defense in the demo real rather than decorative. It is a teaching tool, not a production library. In the **Challenge**, students write the odd-node attack themselves in Python and measure how often it works.
```

Full README: https://github.com/systemslibrarian/crypto-lab-merkle-proofs/blob/HEAD/README.md

---

## KMAC Gate

- **slug**: `crypto-lab-kmac-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kmac-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-kmac-gate/
- **commit_sha**: `b8de16674c45b730f2999bc4d951c8043d9c643f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: advanced  ·  **--accent**: #6e4cb8
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: KMAC Gate  — _read from src/ui/app.ts_

**Subtitle**: Keyed Keccak · SP 800-185 / FIPS 202  — _read from src/ui/app.ts_

**Description**: Runs SHA3-256, SHAKE, cSHAKE and KMAC on one hand-written Keccak-f[1600] permutation, so you can watch a hash, an extendable output, a domain-separated output and a keyed tag come out of the same machine.  — _read from src/ui/app.ts_

**Why it matters**: Keying a hash the obvious way — hashing the key in front of the message — is broken for SHA-256, and HMAC exists to work around it. Keccak needs no such wrapper, and seeing why turns a rule you memorise into a structure you can point at.  — _read from src/ui/app.ts_

**Card copy**: Step through the Keccak permutation shared by SHA3-256, SHAKE, cSHAKE and KMAC. Compute a shared-key tag, edit the message, and check whether the tag still matches.

**Chips**: Keccak-f[1600] · SHAKE128/256 · cSHAKE128/256 · KMAC128/256

**Implements**: Keccak `src/keccak/keccak-f1600.ts:127`, KMAC `src/demo/naive-mac.ts:70`, SHA-256 `src/demo/naive-mac.ts:22`, SHA-3 `src/demo/trace.ts:84`, SHAKE `src/demo/trace.ts:88`

**Attacks shown**: _none derived_

**References**: HMAC, ML-DSA, ML-KEM, Sum-check

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44750-4_1` — first seen README.md:168 (2×)
- `10.1007/978-3-540-78967-3_11` — first seen README.md:165 (2×)
- `10.1080/01611194.2013.856818` — first seen README.md:166 (2×)
- `10.1145/2768566.2768567` — first seen README.md:170 (2×)
- `10.17487/RFC2104` — first seen README.md:167 (2×)
- `10.46586/tosc.v2019.i2.94-124` — first seen README.md:169 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:163 (2×)
- `10.6028/NIST.SP.800-185` — first seen README.md:164 (2×)
- `CRYPTO ’95` — first seen README.md:168 (2×)
- `doi.org/10.1007/3-540-44750-4_1` — first seen README.md:168 (2×)
- `doi.org/10.1007/978-3-540-78967-3_11` — first seen README.md:165 (2×)
- `doi.org/10.1080/01611194.2013.856818` — first seen README.md:166 (2×)
- `doi.org/10.1145/2768566.2768567` — first seen README.md:170 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:167 (2×)
- `doi.org/10.46586/tosc.v2019.i2.94-124` — first seen README.md:169 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:163 (2×)
- `doi.org/10.6028/NIST.SP.800-108r1-upd1` — first seen README.md:86 (1×)
- `doi.org/10.6028/NIST.SP.800-185` — first seen README.md:164 (2×)
- `EUROCRYPT 2008` — first seen README.md:165 (2×)
- `FIPS 180-4` — first seen README.md:133 (2×)
- `FIPS 202` — first seen README.md:3 (26×)
- `FIPS 203` — first seen README.md:136 (2×)
- `FIPS 204` — first seen README.md:138 (2×)
- `fips202` — first seen README.md:215 (7×)
- `NIST SP 800-108 Rev. 1` — first seen README.md:86 (1×)
- `NIST SP 800-185` — first seen README.md:125 (3×)
- `RFC 2104` — first seen README.md:167 (2×)
- `SP 800-108` — first seen README.md:125 (2×)
- `SP 800-185` — first seen README.md:3 (35×)
- `SP 800-208` — first seen README.md:132 (1×)
- `sp800-185` — first seen README.md:216 (6×)

**README — What Can Go Wrong**:

```text
- **Keying a Merkle–Damgård hash by prefixing.** The append/length-extension forgery. It is the
  reason HMAC exists, and the reason KMAC does not need it. The attack itself is played out in
  [crypto-lab-mac-race](https://github.com/systemslibrarian/crypto-lab-mac-race) and
  [crypto-lab-babel-hash](https://github.com/systemslibrarian/crypto-lab-babel-hash).
- **Reusing one XOF across subsystems.** Without a customization string, output meant for one
  purpose is valid output for another, and values can be replayed across the boundary.
- **Assuming a longer KMAC tag contains the shorter one.** It does not: KMAC absorbs
  `right_encode(L)`, so the requested length changes the input. KMACXOF is the variant with the
  prefix property. Stage 4 computes both.
- **Reading an accepted tag as more than it is.** Verification compares the supplied tag with the tag recomputed
  over the current key, message bytes and parameters. An empty key gives a reproducible value
  anyone can compute. Authentication relies on a secret key. It says nothing about who
  computed it, when, or whether the message should be acted on — a replayed old message and tag
  verify perfectly.
- **Trusting a comparison that returns early.** A verifier that stops at the first mismatching
  byte leaks information through timing. The comparison here accumulates the XOR of every byte
  pair and tests once — the right shape, though JavaScript still makes no timing promise.
```

**Claims tested** (e2e/claims.spec.ts, 46 test(s)):

- `the SHA3-256 digest is the real digest of the message in the box` — e2e/claims.spec.ts:47
    - :52 `toBe` expected `expected` _(expression)_
- `the SHAKE output matches OpenSSL at the requested strength and length` — e2e/claims.spec.ts:56
    - :70 `toBe` expected `expected` _(expression)_
- `the cSHAKE output matches an independent implementation` — e2e/claims.spec.ts:74
    - :86 `toBe` expected _no expected value_ _(none)_
- `the held KMAC tag matches an independent implementation` — e2e/claims.spec.ts:92
    - :98 `toBe` expected `kmac128(Buffer.from(key, 'utf8'), Buffer.from(message, 'utf8'), 256, custom)` _(expression)_
- `KMAC256 at 512 bits also matches` — e2e/claims.spec.ts:101
    - :108 `toBe` expected `kmac256(Buffer.from(key, 'utf8'), Buffer.from(message, 'utf8'), 512, '')` _(expression)_
    - :111 `toContainText` expected `'at most 256 bits'` _(literal)_
    - :113 `toContainText` expected `'at most 128 bits'` _(literal)_
    - :115 `toContainText` expected `'at most 16 bits'` _(literal)_
- `the naive MAC panel shows a real SHA-256 of key ‖ message` — e2e/claims.spec.ts:118
    - :122 `toBe` expected _no expected value_ _(none)_
- `the permutation counts separate one operation from the page proof workload` — e2e/claims.spec.ts:133
    - :138 `toHaveLength` expected `4` _(literal)_
    - :143 `expect` expected _no expected value_ _(none)_
    - :146 `toBe` expected `operationSum` _(expression)_
    - :147 `toBe` expected `statedTotal` _(expression)_
    - :148 `toBe` expected `statedTotal` _(expression)_
    - :150 `expect` expected _no expected value_ _(none)_
- `a stage count is the cost of that stage alone, not the whole render` — e2e/claims.spec.ts:153
    - :157 `expect` expected _no expected value_ _(none)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :164 `toBe` expected `kmac` _(expression)_
- `the pipeline table shows the permutation row identical in all four modes` — e2e/claims.spec.ts:167
    - :172 `toHaveLength` expected `4` _(literal)_
    - :173 `toBe` expected `1` _(literal)_
    - :178 `toBe` expected `0` _(literal)_
- `a marked pipeline cell really does differ from the cell to its left` — e2e/claims.spec.ts:181
    - :200 `toEqual` expected `[]` _(expression)_
- `the padding marker points at the real suffix, not a matching message byte` — e2e/claims.spec.ts:203
    - :217 `expect` expected _no expected value_ _(none)_
    - :219 `toEqual` expected `['61', '62', '06', '63', '64', '06']` _(expression)_
    - :221 `expect` expected _no expected value_ _(none)_
    - :222 `toBe` expected `'06'` _(literal)_
    - :224 `toHaveLength` expected `1` _(literal)_
- `the cSHAKE branch shows exactly one active route, matching the inputs` — e2e/claims.spec.ts:227
    - :230 `toHaveCount` expected `1` _(literal)_
    - :231 `toHaveCount` expected `1` _(literal)_
    - :232 `toContainText` expected `'Route B'` _(literal)_
    - :235 `toHaveCount` expected `1` _(literal)_
    - :236 `toHaveCount` expected `1` _(literal)_
    - :237 `toContainText` expected `'Route A'` _(literal)_
    - :239 `toContainText` expected `'0x1F'` _(literal)_
- `RACE: a slow naive digest cannot be painted beside a newer key` — e2e/claims.spec.ts:242
    - :248 `toHaveAttribute` expected `'data-hex', /.+/` _(expression)_
    - :251 `toBe` expected _no expected value_ _(none)_
- `RACE: rapid key edits settle on a tag for the final key` — e2e/claims.spec.ts:258
- `the KMAC stage never calls a MAC a signature` — e2e/claims.spec.ts:272
    - :275 `toMatch` expected `/\bsign(ed|ing|s)?\b/i` _(regex)_
    - :276 `toMatch` expected `/Compute tag/` _(regex)_
    - :279 `expect` expected _no expected value_ _(none)_
    - :280 `expect` expected _no expected value_ _(none)_
- `the capacity is described as unrecoverable, never as untouched` — e2e/claims.spec.ts:283
    - :286 `toMatch` expected `/never written by input/i` _(regex)_
    - :287 `toMatch` expected `/no input or output ever touches/i` _(regex)_
    - :288 `toMatch` expected `/cannot see or touch/i` _(regex)_
    - :290 `toMatch` expected `/never emitted|never given out|never output/` _(regex)_
- `the trace shows capacity lanes changing, matching what the copy claims` — e2e/claims.spec.ts:293
    - :301 `expect` expected _no expected value_ _(none)_
- `the permutation count changes when the work changes` — e2e/claims.spec.ts:304
    - :308 `expect` expected _no expected value_ _(none)_
- `the reported block count matches the message length and the rate` — e2e/claims.spec.ts:311
    - :319 `toBe` expected `blocks` _(expression)_
    - :320 `toBe` expected `'${length} bytes'` _(expression)_
- `every "identical / different" verdict matches the bytes printed beside it` — e2e/claims.spec.ts:324
    - :344 `toEqual` expected `[]` _(expression)_
- `the SHAKE prefix claim is true of the bytes the page printed` — e2e/claims.spec.ts:347
    - :352 `toBe` expected `true` _(expression)_
    - :353 `expect` expected _no expected value_ _(none)_
- `the cSHAKE fallback panel proves equality with plain SHAKE` — e2e/claims.spec.ts:356
    - :362 `toBe` expected _no expected value_ _(none)_
    - :365 `toContainText` expected `'IS plain SHAKE'` _(literal)_
- `a customization string makes the output unrelated, and the page says so honestly` — e2e/claims.spec.ts:368
    - :373 `toBe` expected `plain` _(expression)_
    - :377 `expect` expected _no expected value_ _(none)_
- `the length-binding panel claims binding only when the bytes show it` — e2e/claims.spec.ts:380
    - :385 `toBe` expected `kmacLong` _(expression)_
    - :386 `toBe` expected `xofLong` _(expression)_
    - :393 `toBe` expected `kmac128(k, m, 256, '')` _(expression)_
    - :394 `toBe` expected `kmac128(k, m, 512, '').slice(0, 64)` _(expression)_
- `a tampered message is rejected, and the page names the message as the cause` — e2e/claims.spec.ts:401
    - :404 `toHaveCount` expected `1` _(literal)_
    - :410 `toHaveCount` expected `1` _(literal)_
    - :411 `toContainText` expected `'rejected'` _(literal)_
    - :412 `toContainText` expected `'the message bytes changed'` _(literal)_
    - :413 `toHaveCount` expected `0` _(literal)_
- `the rejection shows a recomputed tag that really differs from the held one` — e2e/claims.spec.ts:416
    - :422 `toBe` expected `held` _(expression)_
    - :426 `toBe` expected _no expected value_ _(none)_
- `a changed key is rejected and named` — e2e/claims.spec.ts:431
    - :435 `toContainText` expected `'the key changed'` _(literal)_
- `a changed output length is rejected and named` — e2e/claims.spec.ts:438
    - :442 `toContainText` expected `'KMAC binds L into the tag'` _(literal)_
- `KMACXOF rejects unequal tag lengths and shows the shared bytes in both directions` — e2e/claims.spec.ts:445
    - :454 `toBe` expected `recomputed.slice(0, 64)` _(expression)_
    - :456 `toContainText` expected `'The first 32 bytes match'` _(literal)_
    - :457 `toContainText` expected `'KMACXOF absorbs zero'` _(literal)_
    - :458 `toContainText` expected `'held tag is ${Number(heldLength) / 8} bytes'` _(expression)_
    - :459 `toContainText` expected `'recomputed tag is ${Number(nextLength) / 8} bytes'` _(expression)_
- `an empty key match gives no evidence of a secret key holder` — e2e/claims.spec.ts:463
    - :467 `toBe` expected `await hexOf(page, '#recomputed-tag')` _(expression)_
    - :468 `toContainText` expected `'Anyone can compute this value'` _(literal)_
- `an appended message is rejected — no length extension` — e2e/claims.spec.ts:471
    - :476 `toHaveCount` expected `1` _(literal)_
- `editing the message retires the verdict, says so, and names the control` — e2e/claims.spec.ts:483
    - :486 `toHaveCount` expected `1` _(literal)_
    - :490 `toHaveCount` expected `0` _(literal)_
    - :492 `toHaveCount` expected `1` _(literal)_
    - :493 `toContainText` expected `'retired'` _(literal)_
    - :494 `toContainText` expected `'the message'` _(literal)_
    - :495 `toContainText` expected `'Verify tag'` _(literal)_
- `a retired verdict is never silently blanked` — e2e/claims.spec.ts:498
    - :504 `toMatch` expected `/retired/i` _(regex)_
    - :505 `expect` expected _no expected value_ _(none)_
- `changing any KMAC input retires the verdict, each naming what moved` — e2e/claims.spec.ts:508
    - :522 `toHaveCount` expected `1` _(literal)_
    - :525 `toHaveCount` expected `1` _(literal)_
    - :526 `toMatch` expected `matcher` _(expression)_
- `NO-OP GUARD: re-selecting the same value does not retire a fresh verdict` — e2e/claims.spec.ts:530
    - :533 `toHaveCount` expected `1` _(literal)_
    - :542 `toHaveCount` expected `0` _(literal)_
    - :543 `toHaveCount` expected `1` _(literal)_
- `a round-trip edit that restores the original bytes does not retire` — e2e/claims.spec.ts:546
    - :551 `toHaveCount` expected `1` _(literal)_
    - :553 `toHaveCount` expected `0` _(literal)_
    - :554 `toHaveCount` expected `1` _(literal)_
- `re-tagging clears the old verdict rather than leaving it to endorse a new tag` — e2e/claims.spec.ts:557
    - :560 `toHaveCount` expected `1` _(literal)_
    - :563 `toHaveCount` expected `0` _(literal)_
    - :564 `toHaveCount` expected `0` _(literal)_
    - :565 `toContainText` expected `'Nothing verified yet'` _(literal)_
- `clearing the tag retires the verdict and moves focus to Compute tag` — e2e/claims.spec.ts:568
    - :575 `toHaveCount` expected `1` _(literal)_
    - :578 `expect` expected _no expected value_ _(none)_
    - :579 `toBeDisabled` expected _no expected value_ _(none)_
    - :580 `toBeDisabled` expected _no expected value_ _(none)_
    - :581 `toHaveCount` expected `0` _(literal)_
    - :582 `toContainText` expected `'Nothing verified yet'` _(literal)_
    - :584 `toHaveCount` expected `1` _(literal)_
- `the held tag survives tampering — it is what makes the rejection possible` — e2e/claims.spec.ts:587
    - :591 `toBe` expected `held` _(expression)_
    - :592 `toContainText` expected `'covers the earlier inputs'` _(literal)_
- `the accept verdict does not claim more than KMAC establishes` — e2e/claims.spec.ts:599
    - :604 `toMatch` expected `/does not identify who/i` _(regex)_
    - :605 `toMatch` expected `/does not say when|replayed/i` _(regex)_
    - :606 `toMatch` expected `/proves the sender|guarantees|authentic sender|came from/i` _(regex)_
- `the contrast panel states an append forgery, never key recovery` — e2e/claims.spec.ts:609
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `toMatch` expected `/key recovery|recovers the key|leaks the key/` _(regex)_
    - :613 `expect` expected _no expected value_ _(none)_
- `the page scopes itself honestly as a teaching implementation` — e2e/claims.spec.ts:616
    - :618 `toMatch` expected `/not production/i` _(regex)_
    - :619 `toMatch` expected `/not constant-time/i` _(regex)_
    - :620 `toMatch` expected `/TupleHash and ParallelHash/` _(regex)_
- `the standards note links the NIST draft without claiming streaming API conformance` — e2e/claims.spec.ts:623
    - :625 `toBeVisible` expected _no expected value_ _(none)_
    - :626 `expect` expected _no expected value_ _(none)_
    - :628 `toContainText` expected `'comments due December 7, 2026'` _(literal)_
    - :629 `toContainText` expected `'preserving the existing single-call outputs'` _(literal)_
    - :630 `toContainText` expected `'not a replacement final standard'` _(literal)_
    - :631 `toContainText` expected `'do not establish conformance'` _(literal)_
- `nothing carrying the hidden attribute is still painted` — e2e/claims.spec.ts:634
    - :640 `toEqual` expected `[]` _(expression)_
- `there is exactly one h1 and one banner landmark` — e2e/claims.spec.ts:643
    - :644 `toHaveCount` expected `1` _(literal)_
    - :645 `toHaveCount` expected `1` _(literal)_
- `the key hint follows the UTF-8 bytes and selected strength` — e2e/claims.spec.ts:648
    - :653 `toContainText` expected `'16 UTF-8 bytes'` _(literal)_
    - :654 `toContainText` expected `'Shorter than'` _(literal)_
    - :656 `toContainText` expected `'Shorter than the 32-byte target'` _(literal)_
    - :658 `toContainText` expected `'32 UTF-8 bytes'` _(literal)_
    - :659 `toContainText` expected `'Shorter than'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 20343 bytes):

```markdown
**Keyed Keccak · SP 800-185 / FIPS 202**

SHAKE, cSHAKE, and KMAC built on one Keccak-f[1600] sponge — the same permutation doing hash,
XOF, domain-separated XOF, and keyed MAC.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-kmac-gate/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-kmac-gate/blob/HEAD/README.md

---

## Drift Key

- **slug**: `crypto-lab-drift-key`
- **repo**: https://github.com/systemslibrarian/crypto-lab-drift-key
- **live**: https://systemslibrarian.github.io/crypto-lab-drift-key/
- **commit_sha**: `ef157917e0a70bbc82124c9e9bb27c03fcd0a6dc` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: advanced  ·  **--accent**: #a3e635
- **MISSING FIELDS**: verification

**Name (H1)**: Drift Key  — _read from index.html_

**Subtitle**: Fuzzy extractor &middot; code-offset sketch &middot; Dodis&ndash;Reyzin&ndash;Smith 2004  — _read from index.html_

**Description**: Same device, different bits, same key — then watch a weak source give that key away without a single check failing.  — _read from index.html_

**Why it matters**: Deriving a key from a physical source can avoid storing it as a digital value between power-ups. The helper data stays public; the source still needs protection.  — _read from index.html_

**Card copy**: Get the same key back from noisy readings, as long as they stay within the correction radius: a code-offset secure sketch over hand-built BCH codes, HKDF-SHA-256, and a bound on the secrecy the public helper data can cost.

**Chips**: Fuzzy Extractor · Code-Offset Sketch · BCH · HKDF-SHA-256

**Implements**: BCH `src/crypto/bch.ts:62`, Fuzzy extractor `src/crypto/sketch.ts:53`, HKDF `src/crypto/kdf.ts:34`, SHA-256 `src/crypto/kdf.ts:34`

**Attacks shown**: Brute force `src/ui/panels/context.ts:72`, Key recovery `src/ui/panels/guided.ts:630`

**Comment-only (named in code comments, not executed)**: Reed-Muller `src/crypto/bch.ts:92`, von Neumann extractor `src/model/source.ts:47`

**References**: Classic McEliece, HMAC, Repetition code

**Standards body**: IETF, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-90453-1_24` — first seen README.md:374 (2×)
- `10.1007/978-3-540-24676-3_31` — first seen README.md:369 (3×)
- `10.1007/978-3-662-48324-4_26` — first seen README.md:371 (2×)
- `10.1007/s00145-020-09367-8` — first seen README.md:373 (2×)
- `10.1109/tcad.2014.2370531` — first seen README.md:375 (2×)
- `10.1145/1030083.1030096` — first seen README.md:372 (2×)
- `10.1145/319709.319714` — first seen README.md:368 (2×)
- `10.17487/RFC5869` — first seen README.md:370 (3×)
- `CHES 2007` — first seen README.md:220 (1×)
- `CHES 2008` — first seen README.md:224 (1×)
- `CHES 2015` — first seen README.md:371 (2×)
- `doi.org/10.1007/978-3-030-90453-1_24` — first seen README.md:374 (2×)
- `doi.org/10.1007/978-3-540-24676-3_31` — first seen README.md:369 (2×)
- `doi.org/10.1007/978-3-662-48324-4_26` — first seen README.md:371 (2×)
- `doi.org/10.1007/s00145-020-09367-8` — first seen README.md:373 (2×)
- `doi.org/10.1109/tcad.2014.2370531` — first seen README.md:375 (2×)
- `doi.org/10.1145/1030083.1030096` — first seen README.md:372 (2×)
- `doi.org/10.1145/319709.319714` — first seen README.md:368 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:370 (2×)
- `eprint.iacr.org/2003/235` — first seen README.md:55 (2×)
- `EUROCRYPT 2004` — first seen src/crypto/sketch.ts:3 (2×)
- `RFC 5869` — first seen README.md:27 (8×)
- `rfc5869` — first seen README.md:347 (1×)

**README — What Can Go Wrong**:

```text
- **The source has less min-entropy than you assumed.** This is the failure that matters, and the
  construction cannot see it. Enrolment, decoding and reproduction behave identically whether the
  residual bound is 64 bits or 50 below zero. Characterising a real source means measuring per-cell
  behaviour across temperature, voltage and device lifetime — there is no substitute, and nothing
  in the pipeline does it for you.
- **The re-reading drifts past the code's radius.** The decoder can reject the reading or
  mis-correct toward a different codeword. The latter returns a key, but it is the wrong one.
- **Mis-correction.** Past the radius the decoder can land on a *different* codeword, correct
  towards it, and report success. The device derives a well-formed key that is not the right key —
  and a real device holds no copy of the enrolled reading to compare against, so it cannot tell
  this from a correct reproduction. Systems that need to know add a key confirmation value (a MAC
  or hash of the key, published alongside the helper data). That is an addition to this
  construction, not a property of it.
- **The random codeword is not uniform over the whole code.** Then the `n − k` bound does not
  apply, because that was its hypothesis. The Enrolling Twice panel ships this as a marked, broken
  variant: reproduction still works perfectly and the first helper costs 11 bits (15 − 4) instead
  of 8 (15 − 7).
- **Helper-data manipulation.** An attacker who can *modify* the published helper data is outside
  the model this page demonstrates. The code-offset sketch provides no integrity for it.
- **Repeated enrolment in a stronger model.** Boyen (CCS 2004) showed ordinary fuzzy-extractor
  security can fail under repeated use when an attacker can influence the perturbations between
  readings. Reusable fuzzy extractors are a separate notion for that reason. **This page does not
  demonstrate those attacks**, and the XOR exhibit in panel 5 is not evidence about them either way.
```

**Claims tested** (e2e/claims.spec.ts, 62 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:55
    - :55 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:56
    - :56 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:61
    - :61 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:62
    - :62 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:93
    - :93 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:97
    - :97 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:120
    - :120 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:152
    - :152 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:162
    - :162 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:177
    - :177 `toBe` expected `expected.result` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:178
    - :178 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:179
    - :179 `toHaveClass` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:182
    - :182 `toBe` expected `expected.check` _(expression)_
- `the construction` — e2e/claims.spec.ts:185
- `h = w XOR c, recomputed from the three values the page printed` — e2e/claims.spec.ts:186
    - :197 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :205 `toEqual` expected `hb` _(expression)_
    - :208 `toBe` expected `true` _(expression)_
    - :209 `toBe` expected `w` _(expression)_
- `the stepper ends with the same key, and both sides are printed in full` — e2e/claims.spec.ts:212
    - :216 `toBe` expected `'Step 0 / 6'` _(literal)_
    - :220 `toBe` expected `'Step ${i} / 6'` _(expression)_
    - :223 `toHaveCount` expected `7` _(literal)_
    - :227 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :228 `toBe` expected `atEnrolment` _(expression)_
    - :238 `toBe` expected `actual` _(expression)_
- `the helper carries exactly the syndrome, and a codeword carries none` — e2e/claims.spec.ts:241
    - :251 `expect` expected _no expected value_ _(none)_
    - :257 `toMatch` expected `/^[01]+$/` _(regex)_
    - :258 `toBe` expected `n - k` _(expression)_
    - :259 `toBe` expected `ofSource` _(expression)_
    - :260 `toBe` expected `'0'.repeat(n - k)` _(expression)_
- `every failure path, and the page naming the cause` — e2e/claims.spec.ts:265
- `past the radius the decoder fails and prints its own failure code` — e2e/claims.spec.ts:266
    - :272 `expect` expected _no expected value_ _(none)_
    - :279 `expect` expected _no expected value_ _(none)_
    - :280 `expect` expected _no expected value_ _(none)_
    - :285 `expect` expected _no expected value_ _(none)_
    - :292 `expect` expected _no expected value_ _(none)_
- `mis-correction is reachable, and reads as its own outcome` — e2e/claims.spec.ts:295
    - :308 `expect` expected _no expected value_ _(none)_
    - :309 `expect` expected _no expected value_ _(none)_
    - :313 `toBe` expected `true` _(expression)_
- `BER zero reproduces with nothing corrected, and the page says it is trivial` — e2e/claims.spec.ts:321
    - :325 `toBe` expected `'0'` _(literal)_
    - :326 `toBe` expected `'0%'` _(literal)_
- `the measured sweeps agree with the predictions` — e2e/claims.spec.ts:331
- `every reliability row sums to its trial count and matches a direct binomial` — e2e/claims.spec.ts:332
    - :337 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :340 `expect` expected _no expected value_ _(none)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :355 `toBe` expected `trials` _(expression)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :367 `expect` expected _no expected value_ _(none)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :372 `expect` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :386 `toMatch` expected `/^\d+ \/ \d+$/` _(regex)_
- `switching the code RETIRES the sweep, and re-selecting the same one does not` — e2e/claims.spec.ts:389
    - :394 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :402 `toBeVisible` expected _no expected value_ _(none)_
    - :409 `toHaveCount` expected `0` _(literal)_
    - :410 `toContainText` expected `'Press Run the sweep'` _(literal)_
    - :411 `toBeVisible` expected _no expected value_ _(none)_
- `the entropy accounting` — e2e/claims.spec.ts:415
- `residual = m - (n - k) at every bias, and the loss never moves` — e2e/claims.spec.ts:424
    - :432 `toHaveText` expected `Number(skew).toFixed(2)` _(expression)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :444 `toBeCloseTo` expected `a.m, 1` _(expression)_
    - :445 `toBeCloseTo` expected `a.loss, 1` _(expression)_
    - :446 `toBeCloseTo` expected `a.residual, 1` _(expression)_
    - :448 `toBe` expected `1` _(literal)_
- `a fair-coin source has m = n exactly, and the loss is n - k` — e2e/claims.spec.ts:451
    - :465 `toBeCloseTo` expected `n, 1` _(expression)_
    - :466 `toBe` expected `n - k` _(expression)_
    - :467 `toBeCloseTo` expected `n - (n - k), 1` _(expression)_
- `a negative residual is drawn below zero, never as a small positive` — e2e/claims.spec.ts:471
    - :477 `expect` expected _no expected value_ _(none)_
    - :480 `toHaveCount` expected `1` _(literal)_
    - :481 `toHaveCount` expected `0` _(literal)_
    - :482 `toContainText` expected `'below zero'` _(literal)_
    - :486 `toContainText` expected `'it does not say the helper leaks more'` _(literal)_
- `the measured attack` — e2e/claims.spec.ts:490
- `the win condition is the guess landing inside the radius, re-derived` — e2e/claims.spec.ts:491
    - :498 `toBeVisible` expected _no expected value_ _(none)_
    - :507 `toBe` expected `shouldWin ? 'alarm' : 'pass'` _(expression)_
    - :508 `expect` expected _no expected value_ _(none)_
- `against a fair-coin source the attack is at a chance level far below any decimal` — e2e/claims.spec.ts:512
    - :519 `expect` expected _no expected value_ _(none)_
    - :533 `expect` expected _no expected value_ _(none)_
- `the bias sweep table is internally consistent and matches the exact probability` — e2e/claims.spec.ts:536
    - :540 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :543 `expect` expected _no expected value_ _(none)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :557 `expect` expected _no expected value_ _(none)_
    - :563 `toBe` expected `true` _(expression)_
    - :564 `toBe` expected `true` _(expression)_
- `enrolling twice` — e2e/claims.spec.ts:568
- `the bits-learned counter is a ratio of two counts the page printed` — e2e/claims.spec.ts:569
    - :578 `toBeCloseTo` expected `Math.log2(before / after), 6` _(expression)_
    - :579 `toBe` expected `0` _(literal)_
    - :580 `toBe` expected `128` _(literal)_
    - :583 `toBe` expected `await readClaim(page, 'reuse-syn2')` _(expression)_
- `a noisy re-read exposes the flips and still adds no bits of the reading` — e2e/claims.spec.ts:586
    - :591 `toBe` expected `await readClaim(page, 'reuse-syn2')` _(expression)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :598 `toBeCloseTo` expected `Math.log2(before / after), 6` _(expression)_
    - :599 `toBe` expected `0` _(literal)_
- `THE COUNTER MOVES: a codeword from a 16-word subcode narrows the reading further` — e2e/claims.spec.ts:602
    - :608 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :614 `toBe` expected `16` _(literal)_
    - :616 `toContainText` expected `'11 bits'` _(literal)_
    - :619 `toBe` expected `0` _(literal)_
- `the page tells the truth about itself` — e2e/claims.spec.ts:623
- `the simulated-source banner is present and cannot be dismissed (I7)` — e2e/claims.spec.ts:624
    - :627 `toBeVisible` expected _no expected value_ _(none)_
    - :628 `toContainText` expected `'No physical device here'` _(literal)_
    - :629 `toContainText` expected `'Not production crypto'` _(literal)_
    - :632 `expect` expected _no expected value_ _(none)_
    - :637 `toContainText` expected `'No physical device here'` _(literal)_
    - :641 `toBeVisible` expected _no expected value_ _(none)_
- `nothing is hidden by a class rule while the code believes it is hidden` — e2e/claims.spec.ts:644
    - :654 `toEqual` expected `[]` _(expression)_
    - :657 `toHaveCount` expected `6` _(literal)_
- `the bit grids say in words what they draw` — e2e/claims.spec.ts:660
    - :670 `expect` expected _no expected value_ _(none)_
    - :671 `expect` expected _no expected value_ _(none)_
    - :673 `toHaveCount` expected `Number(label.match(/(\d+) cells,/)?.[1])` _(expression)_
    - :674 `toHaveCount` expected `set` _(expression)_
    - :675 `toHaveCount` expected `ringed` _(expression)_
- `§4.1d the negative claim` — e2e/claims.spec.ts:693
- `reproduced AND recovered, with every construction check green` — e2e/claims.spec.ts:694
    - :700 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :701 `toHaveAttribute` expected `'data-fixture', 'weak-source'` _(expression)_
    - :705 `expect` expected _no expected value_ _(none)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :734 `toEqual` expected `[]` _(expression)_
    - :740 `toBeVisible` expected _no expected value_ _(none)_
    - :741 `toHaveAttribute` expected `'hidden', /.*/` _(expression)_
    - :742 `toBe` expected `true` _(expression)_
    - :743 `toContainText` expected _no expected value_ _(none)_
    - :746 `toContainText` expected _no expected value_ _(none)_
    - :752 `toBe` expected `'NO_CODE_FOR_WEAK_SOURCE'` _(literal)_
    - :753 `toContainText` expected `'there is none'` _(literal)_
- `the experience` — e2e/claims.spec.ts:767
- `the first action is reachable without hunting for it` — e2e/claims.spec.ts:768
    - :772 `toBe` expected `true` _(expression)_
    - :780 `expect` expected _no expected value_ _(none)_
    - :781 `expect` expected _no expected value_ _(none)_
- `guided mode never offers more than one primary action at a time` — e2e/claims.spec.ts:784
    - :793 `toBe` expected `1` _(literal)_
    - :795 `toEqual` expected `[1, 1, 1, 1, 1]` _(expression)_
- `every guided action leaves its result in the viewport` — e2e/claims.spec.ts:798
    - :803 `toBeVisible` expected _no expected value_ _(none)_
    - :804 `toBeVisible` expected _no expected value_ _(none)_
    - :805 `toBeVisible` expected _no expected value_ _(none)_
    - :806 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :807 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :812 `expect` expected _no expected value_ _(none)_
- `the punchline lands in five primary actions, and says both things at once` — e2e/claims.spec.ts:820
    - :824 `toBe` expected `5` _(literal)_
    - :834 `toBe` expected `true` _(expression)_
    - :840 `expect` expected _no expected value_ _(none)_
    - :841 `expect` expected _no expected value_ _(none)_
- `colour tracks system integrity, not the raw return value` — e2e/claims.spec.ts:844
    - :858 `toBeVisible` expected _no expected value_ _(none)_
    - :860 `expect` expected _no expected value_ _(none)_
    - :861 `expect` expected _no expected value_ _(none)_
    - :864 `toBe` expected `'pass'` _(literal)_
    - :865 `toBe` expected `'alarm'` _(literal)_
    - :866 `toHaveClass` expected `/verdict-pass\b/` _(regex)_
    - :868 `toHaveClass` expected `/verdict-alarm\b/` _(regex)_
    - :869 `toHaveClass` expected `/verdict-pass\b/` _(regex)_
    - :873 `toBe` expected `'measurement'` _(literal)_
    - :874 `toBe` expected `'construction'` _(literal)_
- `the scenario bar names the shared state, and Reset restores it` — e2e/claims.spec.ts:877
    - :879 `toBe` expected `'Healthy source'` _(literal)_
    - :880 `toHaveCount` expected `0` _(literal)_
    - :882 `expect` expected _no expected value_ _(none)_
    - :889 `toBe` expected `'Weak source'` _(literal)_
    - :890 `toBeVisible` expected _no expected value_ _(none)_
    - :891 `expect` expected _no expected value_ _(none)_
    - :896 `toBe` expected `'Weak source'` _(literal)_
    - :897 `expect` expected _no expected value_ _(none)_
    - :900 `toHaveText` expected `'Healthy source'` _(literal)_
    - :901 `toHaveCount` expected `0` _(literal)_
    - :902 `expect` expected _no expected value_ _(none)_
    - :903 `expect` expected _no expected value_ _(none)_
- `the weak-source control says what it does, not what the test suite calls it` — e2e/claims.spec.ts:906
    - :910 `toBe` expected `'Break secrecy without breaking reproduction'` _(literal)_
    - :911 `expect` expected _no expected value_ _(none)_
    - :916 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :917 `expect` expected _no expected value_ _(none)_
- `student review regressions` — e2e/claims.spec.ts:926
- `small positive failure probabilities remain possible on the displayed lesson` — e2e/claims.spec.ts:927
    - :931 `toContainText` expected `'255, 131'` _(literal)_
    - :933 `toHaveText` expected `'< 0.01%'` _(literal)_
    - :935 `toHaveText` expected `'0%'` _(literal)_
- `guided keyboard steps preserve focus through redraws` — e2e/claims.spec.ts:938
    - :942 `expect` expected _no expected value_ _(none)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :946 `toBeVisible` expected _no expected value_ _(none)_
    - :948 `expect` expected _no expected value_ _(none)_
    - :952 `expect` expected _no expected value_ _(none)_
    - :953 `toContainText` expected `'1 /'` _(literal)_
    - :955 `expect` expected _no expected value_ _(none)_
    - :956 `toBeDisabled` expected _no expected value_ _(none)_
- `the guided helper step states the syndrome leakage` — e2e/claims.spec.ts:959
    - :964 `toBeVisible` expected _no expected value_ _(none)_
    - :967 `toContainText` expected `'reveals its 63-bit syndrome'` _(literal)_
    - :968 `toContainText` expected `'masks the reading completely'` _(literal)_
- `the skew setting is distinguished from the actual mean cell bias` — e2e/claims.spec.ts:971
    - :975 `toContainText` expected `'before per-cell spread and clipping'` _(literal)_
    - :977 `expect` expected _no expected value_ _(none)_
    - :978 `expect` expected _no expected value_ _(none)_
- `late measurement replies cannot relabel old-code results after a code change` — e2e/claims.spec.ts:981
    - :1005 `toContainText` expected `'15, 7'` _(literal)_
    - :1008 `toHaveCount` expected `0` _(literal)_
    - :1009 `toHaveCount` expected `0` _(literal)_
    - :1010 `toBeEnabled` expected _no expected value_ _(none)_
- `reset clears attack measurements from the previous device even when the code is unchanged` — e2e/claims.spec.ts:1013
    - :1017 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :1019 `toHaveCount` expected `0` _(literal)_
    - :1020 `toHaveCount` expected `0` _(literal)_
    - :1021 `toBeEnabled` expected _no expected value_ _(none)_
- `a worker startup failure is reported and a new sweep can be retried` — e2e/claims.spec.ts:1024
    - :1042 `toContainText` expected `'injected worker startup failure'` _(literal)_
    - :1043 `toBeEnabled` expected _no expected value_ _(none)_
    - :1045 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :1046 `toHaveCount` expected `0` _(literal)_
- `an empty attack sweep cannot support a conclusion about where secrecy ends` — e2e/claims.spec.ts:1049
    - :1063 `toContainText` expected `'Incomplete or invalid attack measurements'` _(literal)_
    - :1064 `toHaveCount` expected `0` _(literal)_
    - :1065 `toBeEnabled` expected _no expected value_ _(none)_
- `even one observed failure at zero noise fails the model-agreement check` — e2e/claims.spec.ts:1068
    - :1090 `toHaveAttribute` expected `'data-result', 'warn', { timeout: 90_000 }` _(expression)_
    - :1091 `toContainText` expected `'impossible under this model, at BER 0%'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (4363 bytes)
- `MUTATIONS.md` (1776 bytes)
- `scripts/check-challenge-mutations.mjs` (8286 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 32035 bytes):

```markdown
**Fuzzy extractors · code-offset secure sketch · BCH · HKDF-SHA-256**

Recover the same key from readings within the correction radius, and measure what public
helper data costs in secrecy.

**[Live demo →](https://systemslibrarian.github.io/crypto-lab-drift-key/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-drift-key/blob/HEAD/README.md

---

## Hash Hunt

- **slug**: `crypto-lab-hash-hunt`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hash-hunt
- **live**: https://systemslibrarian.github.io/crypto-lab-hash-hunt/
- **commit_sha**: `2949a0a7dac06ba71319f2b2d5e5b60cf1557887` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #f3ca72
- **MISSING FIELDS**: verification

**Name (H1)**: '+escape(title)+'  — _read from src/ui/ui.ts_

**Subtitle**: '+escape(subtitle)+'  — _read from src/ui/ui.ts_

**Description**: '+escape(intro)+'  — _read from src/ui/ui.ts_

**Why it matters**: '+escape(why)+'  — _read from src/ui/ui.ts_

**Card copy**: Find shortened-hash collisions, test an insecure hash-then-MAC composition, and measure chain and salt tradeoffs. Compare attacker-chosen public hash-table buckets with a secret keyed map.

**Chips**: Truncated SHA-256 · Floyd Cycle Finding · Hellman / Rainbow Chains · HMAC-SHA-256 · Hash-Table Flood

**Implements**: Floyd cycle finding `src/attack/floyd.ts:2`, Hellman chains `src/attack/tmto/tables.ts:8`, HMAC `src/mac/hashAndMac.ts:2`, Rainbow chains `src/attack/tmto/tables.ts:8`, SHA-256 `src/hash/truncate.ts:3`

**Attacks shown**: Birthday bound `brief-extension.md:61`, Collision attack `README.md:14`, Hash-flooding `src/main.ts:2`

**References**: Grover's algorithm, MD5, SHA-1, bcrypt

**Standards body**: IETF, NIST

**Implementation**: noble SHA-256 / WebCrypto HMAC / local attack engines

**Spec citations, exactly as written**:

- `10.1007/978-3-540-28628-8_19` — first seen README.md:170 (2×)
- `10.1007/978-3-540-45146-4_36` — first seen README.md:169 (2×)
- `10.1007/978-3-642-34931-7_28` — first seen README.md:171 (2×)
- `10.1007/pl00003816` — first seen README.md:166 (2×)
- `10.1080/0161-117991854025` — first seen README.md:167 (2×)
- `10.1109/tit.1980.1056220` — first seen README.md:168 (2×)
- `10.17487/RFC2104` — first seen README.md:165 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:164 (2×)
- `CRYPTO 2003` — first seen README.md:169 (2×)
- `CRYPTO 2004` — first seen README.md:92 (4×)
- `doi.org/10.1007/978-3-540-28628-8_19` — first seen README.md:92 (4×)
- `doi.org/10.1007/978-3-540-45146-4_36` — first seen README.md:169 (2×)
- `doi.org/10.1007/978-3-642-34931-7_28` — first seen README.md:171 (2×)
- `doi.org/10.1007/pl00003816` — first seen README.md:166 (2×)
- `doi.org/10.1080/0161-117991854025` — first seen README.md:92 (5×)
- `doi.org/10.1109/tit.1980.1056220` — first seen README.md:168 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:165 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:164 (2×)
- `FIPS 180-4` — first seen README.md:92 (4×)
- `RFC 2104` — first seen README.md:165 (3×)
- `RFC 4231` — first seen README.md:65 (5×)
- `rfc4231` — first seen README.md:92 (2×)

**Stated limitations (page)**:

- _(scope-note, src/ui/ui.ts)_ Teaching scope. Real computations in your browser. Not production cryptography. JavaScript BigInt is not constant-time. Nothing secret is persisted.

**README — What Can Go Wrong**:

```text
- A valid tag over a collision-prone digest does not establish which letter was approved.
- Two active Floyd registers exclude seeds, hash state, counters and diagnostics.
- Full lookup covers reachable digests, not all outputs. H(x) targets differ from uniform output targets.
- Hellman's roughly 0.63 model requires the stated parameter relation and heuristic independence. Rainbow's recurrence is a random-function model, not a measured success rate.
- Matching endpoints still require regeneration and verification. Diagnostic coverage/merge sets consume extra temporary memory.
- Salts prevent mapping reuse, not per-user guessing. At 12 bits, accidental valid table answers and multiple preimages are possible.
- Joux multicollisions are not second-preimage attacks. Kelsey–Schneier long-message second-preimage techniques remain out of scope, and no result on this page breaks real SHA-256.
- A public, unkeyed mapping lets an adversary search for colliding table buckets offline. Here the measured cost is the number of table slots inspected during insertion, not SHA-256 collision work. The keyed HMAC comparison is a toy countermeasure illustration, not a benchmark or proof that every server resists denial of service. The selected names, table size and probing algorithm are identical between runs; only the bucket mapping changes. See [Rust's current `HashMap` documentation](https://doc.rust-lang.org/std/collections/struct.HashMap.html) and [Aumasson and Bernstein's SipHash paper (2012)](https://www.aumasson.jp/siphash/siphash.pdf).
- Runtime caps may stop a search. Input changes retire old results; cancellation terminates the worker. Bounded fallback can occupy the main thread if workers cannot be created.
```

**Claims tested** (e2e/claims.spec.ts, 23 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:4
    - :4 `toBe` expected `b` _(expression)_
- `birthday probability and measured trial count agree independently` — e2e/claims.spec.ts:5
    - :6 `toBeVisible` expected _no expected value_ _(none)_
- `meaningful forgery is a cross-type collision with a real accepted HMAC` — e2e/claims.spec.ts:7
- `chained table preimages and full-table cost agree independently` — e2e/claims.spec.ts:8
- `salted recovered preimages verify independently and retain the negative claim` — e2e/claims.spec.ts:9
- `invalid controls refuse a result and tabs retire the old experiment` — e2e/claims.spec.ts:10
- `near miss verifier refuses equal first 8 bits at width 9` — e2e/claims.spec.ts:12
    - :21 `toContainText` expected `/Measured calibration|Calibration unavailable/` _(regex)_
    - :32 `toBe` expected `1` _(literal)_
- `multicollision forks chain from each verified next state` — e2e/claims.spec.ts:45
    - :47 `toHaveLength` expected `5` _(literal)_
    - :51 `toBe` expected `index+1` _(expression)_
    - :53 `toContainText` expected `'Swapping one choice'` _(literal)_
- `toy Merkle-Damgard display includes the encoded length block` — e2e/claims.spec.ts:56
    - :59 `toHaveAttribute` expected `'data-padding-block','PB:4'` _(expression)_
    - :60 `toBe` expected `toyMd(blocks,11,'h1')` _(expression)_
- `enumeration maps every mask to its displayed fork choices` — e2e/claims.spec.ts:63
    - :65 `toHaveAttribute` expected `'data-complete','true'` _(expression)_
    - :66 `toBe` expected `64` _(literal)_
    - :68 `toHaveCount` expected `64` _(literal)_
    - :69 `toEqual` expected `choices.map((choice,bit)=>((mask>>bit)&1)?choice.right:choice.left)` _(expression)_
- `flipping one displayed fork changes the message without moving H1` — e2e/claims.spec.ts:72
    - :75 `toBeVisible` expected _no expected value_ _(none)_
- `cascade pair independently collides under H1 and H2` — e2e/claims.spec.ts:78
    - :79 `toHaveAttribute` expected `'data-evidence-green','true'` _(expression)_
    - :80 `toEqual` expected `b` _(expression)_
    - :81 `toBe` expected `'pass'` _(literal)_
    - :82 `toContainText` expected `'2n-BIT DIGEST — b·2^(n/2) WORK'` _(literal)_
    - :83 `toContainText` expected `'does not double the collision work'` _(literal)_
    - :84 `toBeVisible` expected _no expected value_ _(none)_
- `whole-message H2 toggle still verifies the displayed concatenation collision` — e2e/claims.spec.ts:87
    - :89 `toBeVisible` expected _no expected value_ _(none)_
- `cascade compression-call parts sum and include every H2 evaluation` — e2e/claims.spec.ts:92
    - :95 `toBe` expected `candidates*11` _(expression)_
- `naive 2n-bit comparison uses the birthday exponent and measured rate` — e2e/claims.spec.ts:98
    - :100 `toHaveAttribute` expected `'data-naive-kind','extrapolated'` _(expression)_
    - :102 `toBeCloseTo` expected `Math.sqrt(Math.PI/2)*2**19,10` _(expression)_
- `multicollision evidence retires on a changed input but not a no-op` — e2e/claims.spec.ts:105
    - :106 `toBeVisible` expected _no expected value_ _(none)_
- `every selected fork stays inspectable and stage-first choices match the message blocks` — e2e/claims.spec.ts:109
    - :113 `toBeVisible` expected _no expected value_ _(none)_
    - :115 `toHaveAttribute` expected `'data-fork',String(fork)` _(expression)_
    - :117 `toEqual` expected `[fork]` _(expression)_
    - :120 `toBeVisible` expected _no expected value_ _(none)_
    - :124 `toHaveText` expected `expected` _(expression)_
- `same-type meaningful collision is rejected despite matching hashes` — e2e/claims.spec.ts:128
    - :129 `toBe` expected `b` _(expression)_
- `Floyd displays real same-type retries before the meaningful forgery` — e2e/claims.spec.ts:131
    - :133 `toBe` expected `1` _(literal)_
    - :134 `toBe` expected `4` _(literal)_
- `actual salt draws occur only after precomputation has completed` — e2e/claims.spec.ts:136
    - :138 `toBeVisible` expected _no expected value_ _(none)_
- `partial-byte mask tooltip and required related labs are present` — e2e/claims.spec.ts:140
    - :141 `toBe` expected `1` _(literal)_
    - :142 `expect` expected _no expected value_ _(none)_
- `chosen names crowd the public hash table, with measured keyed comparison` — e2e/claims.spec.ts:145
    - :150 `toContainText` expected `'Unkeyed slot visits'` _(literal)_
    - :151 `toContainText` expected `'Keyed slot visits'` _(literal)_
    - :152 `toContainText` expected `'300'` _(literal)_
    - :153 `toHaveCount` expected `8` _(literal)_
    - :159 `toHaveLength` expected `6` _(literal)_
    - :160 `toBe` expected `index + 1` _(expression)_
    - :162 `toBe` expected `publicStart` _(expression)_
    - :163 `toBe` expected `index + 1` _(expression)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :166 `toBe` expected `8` _(literal)_
    - :167 `expect` expected _no expected value_ _(none)_
- `rounded birthday probabilities preserve possibility and certainty` — e2e/claims.spec.ts:171
    - :181 `toHaveCount` expected `0` _(literal)_
    - :183 `expect` expected _no expected value_ _(none)_
    - :184 `toContainText` expected `model` _(expression)_
    - :185 `toContainText` expected `upper` _(expression)_

**Mutation records** (6 file(s)):

- `mutation-evidence-challenge.json` (16343 bytes)
- `scripts/challenge-mutations.mjs` (11253 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation-report.mjs` (3664 bytes)
- `scripts/mutations.json` (6825 bytes)
- `scripts/mutations.mjs` (2936 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22221 bytes):

```markdown
Generic hash attacks · birthday · Floyd · time–memory tradeoffs
```

Full README: https://github.com/systemslibrarian/crypto-lab-hash-hunt/blob/HEAD/README.md

---

## LtHash

- **slug**: `crypto-lab-lthash`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lthash
- **live**: https://systemslibrarian.github.io/crypto-lab-lthash/
- **commit_sha**: `0ed9f20360342207ea60de414e30c5daf75b8060` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: advanced  ·  **--accent**: #b5c24a
- **MISSING FIELDS**: verification

**Name (H1)**: LtHash  — _read from index.html_

**Subtitle**: Homomorphic set hashing · ternary SIS · power-of-two collisions  — _read from index.html_

**Description**: Add and remove items and watch the digest follow by word-wise addition, then cancel the modulus one bit at a time until a set of items hashes to all zeros — with every collision re-hashed from scratch by a checker that never sees the attack.  — _read from index.html_

**Why it matters**: A hash you can update by adding lets one checksum track a database that changes all day, which is why Meta uses Folly’s BLAKE2Xb version for configuration updates. Solana uses BLAKE3 with the same 1,024-word arithmetic. That same linearity is the attack: a 2026 paper cancels two modulus bits per step and reports about 281  — _read from index.html_

**Card copy**: LtHash, a set hash you can add to and remove from: watch the 2,048-byte digest follow word by word against Folly's own vector, then cancel the modulus bit by bit until a set hashes to all zeros.

**Chips**: LtHash · BLAKE2b · BLAKE2Xb · Ternary SIS · Homomorphic Hashing

**Implements**: BLAKE2 `src/hash/blake2b.ts:162`, SHA-256 `src/ui/deployedPanel.ts:41`

**Attacks shown**: Birthday bound `src/ui/deployedPanel.ts:332`, Collision attack `README.md:29`, Lattice reduction `README.md:88`

**Comment-only (named in code comments, not executed)**: BLAKE3 `src/lthash/lthash.ts:61`, SHAKE `src/lthash/lthash.ts:61`

**References**: BLAKE3, Merkle tree

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-45708-9_19` — first seen README.md:184 (2×)
- `10.1007/3-540-69053-0_13` — first seen README.md:29 (3×)
- `10.1007/978-3-031-07082-2_14` — first seen README.md:185 (2×)
- `10.17487/RFC7693` — first seen README.md:186 (2×)
- `CRYPTO 2002` — first seen README.md:184 (2×)
- `doi.org/10.1007/3-540-45708-9_19` — first seen README.md:184 (2×)
- `doi.org/10.1007/3-540-69053-0_13` — first seen README.md:29 (3×)
- `doi.org/10.1007/978-3-031-07082-2_14` — first seen README.md:185 (2×)
- `doi.org/10.17487/RFC7693` — first seen README.md:186 (3×)
- `ePrint 2019/227` — first seen README.md:72 (2×)
- `ePrint 2026/2083` — first seen README.md:74 (5×)
- `eprint.iacr.org/2019/227` — first seen README.md:30 (4×)
- `eprint.iacr.org/2026/2083` — first seen README.md:31 (1×)
- `EUROCRYPT ’97` — first seen README.md:182 (2×)
- `EUROCRYPT 1997` — first seen README.md:29 (1×)
- `EUROCRYPT 2022` — first seen README.md:31 (4×)
- `RFC 7693` — first seen README.md:19 (14×)
- `rfc7693` — first seen README.md:19 (1×)

**README — What Can Go Wrong**:

```text
- **A power-of-two modulus factors, and an attacker can peel the factors.** This is the root cause of everything in exhibits 3 to 5. Modulo 2^d, "even in every word" is a meaningful condition and dividing by two lands in the same kind of group one bit smaller. A prime modulus offers no such factor.
- **A claimed security level is not a measured one.** LtHash16 was estimated at **at least 200 bits** of collision security against generalized-birthday attacks. The 2026 paper reports about **2^81 hash queries** and under **2^101 scalar operations** over the two-element field, against its own estimates of about 2^180 operations for the one-bit recursion and 2^187.5 for the state-of-the-art generalized-birthday attack. The construction did not change; the best known algorithm did.
- **Digest length is an upper bound on security, never a measurement of it.** A 2,048-byte digest is 16,384 bits, and a birthday bound would suggest 2^8,192 work. The real cost is set by how hard it is to find a short relation in a structured group.
- **Correct updating is not collision resistance.** Exhibit 6 holds a state where every check a deployment could run reports success and two different sets still collide. There is no error code for it.
- **Wrap-around is silent.** Word arithmetic is modulo 2^d with no carry out, so a word that passes 2^d simply wraps. That is the construction working as specified, and it is also why nothing in the digest records how many items went into it.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `expect` expected _no expected value_ _(none)_
- `displayed claims` — e2e/claims.spec.ts:46
- `a user item can have the same name as the round-trip example` — e2e/claims.spec.ts:47
    - :50 `toContainText` expected `'BACK TO THE START'` _(literal)_
    - :51 `toBeVisible` expected _no expected value_ _(none)_
- `order and round-trip panels use the same signed multiset as the maintained digest` — e2e/claims.spec.ts:54
    - :64 `toHaveText` expected `maintained` _(expression)_
- `the item box arrives holding this lab’s own example item` — e2e/claims.spec.ts:68
    - :69 `toHaveValue` expected `'dates'` _(literal)_
- `the headline claim: the digest after an add is the digest before plus the item vector, recomputed here` — e2e/claims.spec.ts:72
    - :81 `toContainText` expected `'figs'` _(literal)_
    - :84 `toHaveCount` expected `3` _(literal)_
    - :91 `toBe` expected `after.length` _(expression)_
    - :92 `toBe` expected `after.length` _(expression)_
    - :93 `toEqual` expected `before.map((w, i) => (w + vector[i]) % modulus)` _(expression)_
    - :95 `toBe` expected `true` _(expression)_
    - :100 `toEqual` expected `after.map((w, i) => (w - vector[i] + modulus) % modulus)` _(expression)_
- `the word count claimed equals the number of word cells rendered` — e2e/claims.spec.ts:103
    - :107 `toBe` expected `Number(n)` _(expression)_
- `the query count claimed counts every call, including a repeat` — e2e/claims.spec.ts:112
- `the deployed digest SHA-256 claimed is the SHA-256 node computes over the same hex` — e2e/claims.spec.ts:124
    - :126 `toHaveAttribute` expected `'data-result', 'pending'` _(expression)_
    - :128 `toHaveLength` expected `4096` _(literal)_
- `the four reference steps re-derive each other: step 4 is step 3 minus the vector step 2 added` — e2e/claims.spec.ts:136
    - :145 `toHaveCount` expected `4` _(literal)_
    - :153 `toEqual` expected `s3.map((w, i) => (w - hb[i] + M) % M)` _(expression)_
- `the query count claimed equals (N + 1)^d recomputed from the N and d on screen` — e2e/claims.spec.ts:156
    - :164 `toBeEnabled` expected _no expected value_ _(none)_
- `the deployed query count is 1025^16 exactly, and its stated power of two agrees` — e2e/claims.spec.ts:171
    - :175 `toHaveLength` expected `49` _(literal)_
    - :182 `expect` expected _no expected value_ _(none)_
- `the colliding set sizes sum to the number of items the checker re-hashed` — e2e/claims.spec.ts:186
    - :193 `expect` expected _no expected value_ _(none)_
    - :194 `toBe` expected `setSize` _(expression)_
- `the two-bit run reports fewer queries than the one-bit formula, and the ratio agrees with both` — e2e/claims.spec.ts:199
    - :208 `toBe` expected `7n ** 6n` _(expression)_
    - :209 `expect` expected _no expected value_ _(none)_
- `the per-layer table rows equal the layer count the modulus demands` — e2e/claims.spec.ts:215
    - :220 `toHaveCount` expected `3` _(literal)_
    - :224 `toHaveCount` expected `2` _(literal)_
- `the deployed two-bit figures are the paper’s formulas evaluated, not quoted` — e2e/claims.spec.ts:227
    - :232 `expect` expected _no expected value_ _(none)_
    - :233 `expect` expected _no expected value_ _(none)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :240 `expect` expected _no expected value_ _(none)_
- `every failure path names its own cause` — e2e/claims.spec.ts:243
    - :246 `toContainText` expected `'already in the set'` _(literal)_
    - :249 `toContainText` expected `'empty string'` _(literal)_
    - :254 `toContainText` expected `'hex string'` _(literal)_
    - :257 `toContainText` expected `'got 2047'` _(literal)_
    - :261 `toContainText` expected `'exceeds this page'` _(literal)_
- `changing the instance retires a verdict, and re-selecting the same one does not` — e2e/claims.spec.ts:264
    - :267 `toHaveAttribute` expected `'data-result', 'alarm'` _(expression)_
    - :271 `toHaveAttribute` expected `'data-result', 'pending'` _(expression)_
    - :272 `toContainText` expected `'Nothing run yet'` _(literal)_
    - :276 `toHaveAttribute` expected `'data-result', 'alarm'` _(expression)_
    - :278 `toHaveAttribute` expected `'data-result', 'alarm'` _(expression)_
- `the recursion retires its collision verdict when the size changes` — e2e/claims.spec.ts:281
    - :285 `toHaveAttribute` expected `'data-result', 'alarm'` _(expression)_
    - :287 `toHaveCount` expected `0` _(literal)_
    - :288 `toHaveCount` expected `0` _(literal)_
- `a hidden panel is really hidden, not merely believed to be` — e2e/claims.spec.ts:291
    - :299 `toBe` expected `false` _(expression)_
- `the negative claim is on screen in the state where every check passes` — e2e/claims.spec.ts:303
    - :313 `toBe` expected `4` _(literal)_
    - :314 `toBe` expected `true` _(expression)_
    - :315 `toHaveAttribute` expected `'data-result', 'alarm'` _(expression)_
    - :320 `toBeVisible` expected _no expected value_ _(none)_
    - :321 `toHaveText` expected _no expected value_ _(none)_
    - :324 `toContainText` expected `'Reduced-size instance'` _(literal)_
    - :325 `toContainText` expected `'There is no failure code for this.'` _(literal)_
    - :330 `expect` expected _no expected value_ _(none)_
    - :331 `expect` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `e2e/verdict-mutations.json` (8150 bytes)
- `mutation-evidence-challenge.json` (11142 bytes)
- `scripts/challenge-mutations.mjs` (8427 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27338 bytes):

```markdown
**Homomorphic set hashing · ternary SIS · power-of-two collisions**

An interactive, browser-only lab for LtHash, the lattice-based set hash you can update by adding. Add and remove items and watch the digest follow word by word, run the deployed 16-bit instance against its reference vector, then cancel the modulus one bit at a time until a set of items hashes to all zeros — with every collision re-hashed from scratch by a checker that never sees the attack.

> **Not production cryptography — a teaching demo.** Everything runs in your browser; there is no backend and nothing is stored. The BLAKE2b and BLAKE2Xb code here is hand-rolled for transparency, not for constant-time safety. For real use, take the audited implementation in [Folly](https://github.com/facebook/folly/tree/main/folly/crypto).
```

Full README: https://github.com/systemslibrarian/crypto-lab-lthash/blob/HEAD/README.md

---

## How Strong Is a Password

- **slug**: `crypto-lab-password-strength`
- **repo**: https://github.com/systemslibrarian/crypto-lab-password-strength
- **live**: https://systemslibrarian.github.io/crypto-lab-password-strength/
- **commit_sha**: `6798f23c9af405a192f2840f04dd55a2e2122628` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS | RANDOMNESS  ·  **level**: beginner  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: name, subtitle, description, why_it_matters, verification

**Name (H1)**: _MISSING_

**Subtitle**: _MISSING_

**Description**: _MISSING_

**Why it matters**: _MISSING_

**Card copy**: Watch the page guess a PIN and a clever-looking password by really trying them in order. Then let dice pick your words, and see why it won’t search that one. There is nowhere to type your own.

**Chips**: Guessing Cost · Dice Passphrases · EFF Word List · No Password Box

**Implements**: SHA-256 `src/words/lists.ts:16`

**Attacks shown**: Brute force `src/guess/recipe.ts:53`

**References**: bcrypt

**Standards body**: NIST

**Implementation**: TypeScript search over an exact recipe; crypto.getRandomValues with rejection sampling; WebCrypto SHA-256 only to check the vendored word list

**Spec citations, exactly as written**:

- `10.1007/978-3-642-34638-5_1` — first seen README.md:116 (2×)
- `10.1109/SP.2012.38` — first seen README.md:113 (2×)
- `10.1109/SP.2012.49` — first seen README.md:112 (2×)
- `10.1145/2335356.2335366` — first seen README.md:117 (2×)
- `10.1145/3243734.3243769` — first seen README.md:114 (2×)
- `10.6028/NIST.SP.800-63B-4` — first seen README.md:118 (2×)
- `doi.org/10.1007/978-3-642-34638-5_1` — first seen README.md:116 (2×)
- `doi.org/10.1109/SP.2012.38` — first seen README.md:113 (2×)
- `doi.org/10.1109/SP.2012.49` — first seen README.md:112 (2×)
- `doi.org/10.1145/2335356.2335366` — first seen README.md:117 (2×)
- `doi.org/10.1145/3243734.3243769` — first seen README.md:114 (2×)
- `doi.org/10.6028/NIST.SP.800-63B-4` — first seen README.md:118 (2×)
- `NIST SP 800-63B` — first seen README.md:3 (5×)
- `sp800-63b` — first seen src/main.ts:311 (1×)

**README — What Can Go Wrong**:

```text
- **Choosing the words yourself.** The Step 3 count holds only when the dice choose every word.
- **Real attackers do better than counting up.** They use longer lists and try likely passwords first. This page tries them in
  order, so real life is worse than Steps 1 and 2 suggest.
- **Reading the speeds as measurements.** They are round numbers for comparing. Real speeds depend on how a site stores
  passwords and whether it limits tries.
- **Using a strong password twice.** One leak then opens both accounts.
- **A biased random choice.** Taking a random number modulo 6 favours some faces very slightly. The lab throws the uneven
  values away, and a test feeds it one to prove it.
```

**Claims tested** (e2e/claims.spec.ts, 10 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:11
    - :11 `toHaveAttribute` expected `'data-ready', 'yes'` _(expression)_
- `the PIN stays hidden until it is found, and the guess number is the PIN plus one` — e2e/claims.spec.ts:16
    - :20 `toHaveText` expected `'Your PIN: • • • •'` _(literal)_
    - :21 `toContainText` expected `': ${digits.join('')}'` _(expression)_
    - :24 `expect` expected _no expected value_ _(none)_
    - :25 `toBe` expected `Number(digits.join('')) + 1` _(expression)_
- `three random passwords are each found, and the page reports the one it made` — e2e/claims.spec.ts:29
    - :33 `toMatch` expected `/^[A-Z][a-z]+\d[!@#$%&*?+=]$/` _(regex)_
    - :36 `expect` expected _no expected value_ _(none)_
    - :37 `expect` expected _no expected value_ _(none)_
- `the running count really counts up while the search runs` — e2e/claims.spec.ts:41
    - :47 `expect` expected _no expected value_ _(none)_
    - :50 `expect` expected _no expected value_ _(none)_
    - :52 `toEqual` expected `[...seen].sort((a, b) => a - b)` _(expression)_
    - :53 `toHaveCount` expected `1, { timeout: 20_000 }` _(expression)_
    - :54 `toBeHidden` expected _no expected value_ _(none)_
- `negative claim: the complicated-looking password is found, and the page says it is only ten times a PIN` — e2e/claims.spec.ts:58
    - :61 `toHaveAttribute` expected `'data-result', 'alarm'` _(expression)_
    - :62 `toContainText` expected `'It is only ten times harder.'` _(literal)_
    - :64 `toBe` expected `10n * (await value('count-pin'))` _(expression)_
    - :65 `toBe` expected `true` _(expression)_
    - :66 `toBe` expected `true` _(expression)_
- `Step 3 never offers to search, and says why` — e2e/claims.spec.ts:69
    - :71 `toHaveText` expected `['Add a word', 'Start again']` _(expression)_
    - :72 `toContainText` expected `'This page won’t search these.'` _(literal)_
    - :73 `toContainText` expected `/strong!|very strong|unbreakable/i` _(regex)_
- `no input exists: there is nowhere to type a password` — e2e/claims.spec.ts:76
    - :78 `toHaveCount` expected `0` _(literal)_
- `fail closed: a damaged word list switches the dice off and says so` — e2e/claims.spec.ts:82
    - :88 `toContainText` expected `'the dice are switched off'` _(literal)_
    - :89 `toBeDisabled` expected _no expected value_ _(none)_
    - :90 `toBeEnabled` expected _no expected value_ _(none)_
- `fail closed: with no random source every generating button is off and the page says so` — e2e/claims.spec.ts:93
    - :96 `toContainText` expected `'can’t make fair random choices'` _(literal)_
    - :97 `toBeDisabled` expected _no expected value_ _(none)_
- `no request after load, and nothing is stored` — e2e/claims.spec.ts:100
    - :105 `toEqual` expected `[]` _(expression)_
    - :106 `toEqual` expected `['theme']` _(expression)_

**Mutation records** (2 file(s)):

- `e2e/verdict-mutations.json` (7430 bytes)
- `mutations/unit-mutations.json` (1679 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 10352 bytes):

```markdown
**Guessing cost · dice passphrases · NIST SP 800-63B-4.** The page finds two passwords by really searching for them, then
rolls one there are too many of to search.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-password-strength/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-password-strength/blob/HEAD/README.md

---

## Inside SHA-3

- **slug**: `crypto-lab-inside-sha3`
- **repo**: https://github.com/systemslibrarian/crypto-lab-inside-sha3
- **live**: https://systemslibrarian.github.io/crypto-lab-inside-sha3/
- **commit_sha**: `156f68a35f2527376d7b137f418f3b72d5dc7d2d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #4cc9f0
- **MISSING FIELDS**: verification

**Name (H1)**: Inside SHA-3  — _read from index.html_

**Subtitle**: SHA3-256 · Keccak-f[1600] · FIPS 202  — _read from index.html_

**Description**: Opens SHA3-256 as a 5 × 5 × 64 block of bits, flips one bit of the message, and follows the change until it has spread through the whole block.  — _read from index.html_

**Why it matters**: A tiny edit should not produce a tiny, traceable change in a hash. Looking inside the mixing steps shows why diffusion matters—and why a healthy-looking picture still does not prove security.  — _read from index.html_

**Card copy**: Open SHA3-256 as a 3D block of bits. Flip one bit, follow it through a round, then switch a step off and predict whether the result is really mixed before you turn the block.

**Chips**: SHA3-256 · Keccak-f[1600] · Avalanche · 3D State

**Implements**: Keccak `src/experiments.ts:4`, SHA-3 `src/keccak.ts:111`

**Attacks shown**: _none derived_

**References**: KMAC, SHAKE

**Standards body**: NIST

**Implementation**: hand-rolled TypeScript: Keccak-f[1600] on 64-bit BigInt lanes with each step switchable, SHA-3 padding and SHA3-256

**Spec citations, exactly as written**:

- `10.1007/978-3-642-38348-9_19` — first seen README.md:92 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:89 (2×)
- `doi.org/10.1007/978-3-642-38348-9_19` — first seen README.md:92 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:89 (2×)
- `EUROCRYPT 2013` — first seen README.md:92 (2×)
- `FIPS 202` — first seen README.md:3 (6×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Teaching model, not production crypto. The interface handles one-block messages; the engine is also tested on multiple blocks. SHAKE, cSHAKE, KMAC, multi-block editing, collision attacks, speed comparisons and a Python Challenge are deliberately outside this lab. For keyed and extendable-output sponge modes, visit KMAC Gate.

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `the primary path is a real orthographic WebGL instanced mesh, not a labelled fallback` — e2e/claims.spec.ts:56
    - :59 `toBe` expected `'webgl'` _(literal)_
    - :60 `toBe` expected `'orthographic'` _(literal)_
    - :61 `toBe` expected `1600` _(literal)_
    - :62 `expect` expected _no expected value_ _(none)_
    - :63 `toBe` expected `1600 * 12` _(expression)_
    - :64 `toHaveText` expected `'WebGL · 1,600 individual bits'` _(literal)_
- `the default flip shows the supplied six counts through round one` — e2e/claims.spec.ts:67
    - :70 `toHaveText` expected `'1'` _(literal)_
    - :71 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :74 `toContainText` expected `step` _(expression)_
    - :75 `toHaveText` expected `count` _(expression)_
    - :77 `toBeVisible` expected _no expected value_ _(none)_
    - :78 `toHaveText` expected `'Load: 1 → theta: 11 → rho: 11 → pi: 11 → chi: 23 → iota: 23'` _(literal)_
- `the two final digests and their 124-bit difference match the supplied known answers` — e2e/claims.spec.ts:81
    - :85 `toHaveText` expected `'a1caf7b9c87859bc8fe482ff62a38111f4d3239db6877efc558b6e41e19e96c3'` _(literal)_
    - :86 `toHaveText` expected `'c5bf7c0afd1b6b7da3cc63d2ae5744cb475abf1d5a497e1033e11168b71c0972'` _(literal)_
    - :87 `toHaveText` expected `'124 of 256 digest bits differ.'` _(literal)_
    - :88 `toHaveAttribute` expected `'data-state', 'success'` _(expression)_
- `an arbitrary flip can produce a non-printable byte and reports it in hex` — e2e/claims.spec.ts:91
    - :96 `toContainText` expected `'Flipped bit 6'` _(literal)_
    - :97 `toContainText` expected `'to 0x07'` _(literal)_
    - :98 `toHaveText` expected `'1'` _(literal)_
    - :100 `toHaveText` expected `'11'` _(literal)_
- `every switched-off final result is named Not SHA-3 and never earns a match badge` — e2e/claims.spec.ts:103
    - :110 `toBeHidden` expected _no expected value_ _(none)_
    - :112 `toHaveText` expected `'Not SHA-3: a step is switched off'` _(literal)_
    - :113 `toBeHidden` expected _no expected value_ _(none)_
    - :114 `toHaveText` expected `String(count)` _(expression)_
- `message, flipped-bit and switch edits retire old counts, answers and digests` — e2e/claims.spec.ts:119
    - :123 `toContainText` expected `'Recorded: yes'` _(literal)_
    - :126 `toHaveText` expected `'No answer recorded.'` _(literal)_
    - :127 `toBeHidden` expected _no expected value_ _(none)_
    - :128 `toHaveText` expected `'—'` _(literal)_
    - :132 `toBeVisible` expected _no expected value_ _(none)_
    - :134 `toBeHidden` expected _no expected value_ _(none)_
    - :135 `toHaveText` expected `'No steps taken yet.'` _(literal)_
    - :139 `toHaveText` expected `'—'` _(literal)_
    - :140 `toBeHidden` expected _no expected value_ _(none)_
    - :141 `toBeDisabled` expected _no expected value_ _(none)_
    - :142 `toBeDisabled` expected _no expected value_ _(none)_
    - :143 `toBeDisabled` expected _no expected value_ _(none)_
    - :144 `toBeDisabled` expected _no expected value_ _(none)_
    - :145 `toContainText` expected `'unapplied changes'` _(literal)_
- `the front projection aligns all depths and actual pixels reveal the rho-off slab only from the side` — e2e/claims.spec.ts:148
    - :151 `toBe` expected `0` _(literal)_
    - :154 `toBeCloseTo` expected `near.x, 8` _(expression)_
    - :155 `toBeCloseTo` expected `near.y, 8` _(expression)_
    - :159 `toHaveLength` expected `25` _(literal)_
    - :161 `toBe` expected `0` _(literal)_
    - :166 `toHaveLength` expected `5` _(literal)_
    - :167 `toBe` expected `true` _(expression)_
    - :168 `toBe` expected `false` _(expression)_
- `theta, chi, iota and pi experiments report their distinct honest outcomes` — e2e/claims.spec.ts:171
    - :174 `toHaveText` expected `'Theta off · changed bits after rounds 1–5: 2, 4, 8, 16, 31. The change crawls.'` _(literal)_
    - :176 `toContainText` expected `'1 pattern across 5 messages, all five identical'` _(literal)_
    - :178 `toContainText` expected `'Real SHA-3: 5 different patterns across 5 messages.'` _(literal)_
    - :180 `toContainText` expected `'Equal: rotating every lane by 7 before all 24 rounds'` _(literal)_
    - :182 `toContainText` expected `'Real SHA-3: not equal.'` _(literal)_
    - :184 `toContainText` expected `'766 changed bits. This view still spreads; it does not show a failure.'` _(literal)_
- `136 ASCII bytes and a shorter string with over 135 UTF-8 bytes are both refused; empty input is valid` — e2e/claims.spec.ts:187
    - :191 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :192 `toContainText` expected `'Refused: 136 UTF-8 bytes'` _(literal)_
    - :195 `toHaveText` expected `'200 of 135 UTF-8 bytes'` _(literal)_
    - :197 `toContainText` expected `'Refused: 200 UTF-8 bytes'` _(literal)_
    - :198 `toBe` expected `100` _(literal)_
    - :202 `toHaveText` expected `'Loaded 0 UTF-8 bytes.'` _(literal)_
    - :203 `toBeDisabled` expected _no expected value_ _(none)_
    - :204 `toBeDisabled` expected _no expected value_ _(none)_
    - :205 `toBeDisabled` expected _no expected value_ _(none)_
- `negative claims, scope, exact citations and all four related labs remain visible` — e2e/claims.spec.ts:208
    - :210 `toContainText` expected `'Half the bits changing does not prove a hash is secure.'` _(literal)_
    - :211 `toContainText` expected `'SHA-3 is a hash, not encryption: there is no key'` _(literal)_
    - :212 `toBeVisible` expected _no expected value_ _(none)_
    - :213 `toContainText` expected `'The capacity is not secret'` _(literal)_
    - :214 `toBeVisible` expected _no expected value_ _(none)_
    - :215 `toContainText` expected `'Teaching model, not production crypto.'` _(literal)_
    - :217 `toBeVisible` expected _no expected value_ _(none)_
    - :218 `toBe` expected `'MAIN'` _(literal)_
    - :219 `toHaveAttribute` expected `'href', 'https://doi.org/10.6028/NIST.FIPS.202'` _(expression)_
    - :220 `toHaveAttribute` expected `'href', 'https://doi.org/10.1007/978-3-642-38348-9_19'` _(expression)_
    - :221 `toHaveCount` expected `4` _(literal)_
- `theta shows four staged geometry guides and the axes follow the actual view` — e2e/claims.spec.ts:224
    - :228 `toBeVisible` expected _no expected value_ _(none)_
    - :229 `toContainText` expected `'1 existing flip + 5 changes'` _(literal)_
    - :230 `toContainText` expected `'= 11'` _(literal)_
    - :231 `toBe` expected `4` _(literal)_
    - :232 `expect` expected _no expected value_ _(none)_
    - :233 `toHaveValue` expected `'none'` _(literal)_
    - :235 `toHaveText` expected `'Front · x → · y ↓ · z comes toward you'` _(literal)_
    - :237 `toHaveText` expected `'Side · z ← · y ↓'` _(literal)_
- `the rho prediction hides every depth-count readout until an answer, then compares real SHA-3` — e2e/claims.spec.ts:240
    - :243 `toHaveText` expected `'25 / 25'` _(literal)_
    - :244 `toHaveText` expected `'? / 64'` _(literal)_
    - :245 `toContainText` expected `'depth count hidden until you answer'` _(literal)_
    - :246 `toContainText` expected `'depth slices hidden until you record an answer'` _(literal)_
    - :247 `toContainText` expected `'5 of 64'` _(literal)_
    - :249 `toBe` expected `0` _(literal)_
    - :250 `toBe` expected `'yes'` _(literal)_
    - :251 `toHaveText` expected `'5 / 64'` _(literal)_
    - :252 `toContainText` expected `'5 of 64 slices changed'` _(literal)_
    - :253 `toContainText` expected `'Real SHA-3: 64 of 64 slices. Rho off: 5 of 64.'` _(literal)_
    - :254 `toContainText` expected `'Recorded: yes'` _(literal)_
    - :255 `toBeVisible` expected _no expected value_ _(none)_
    - :256 `toContainText` expected `'You said it looks mixed. Now press Side'` _(literal)_
    - :258 `toContainText` expected `'stuck in 5 of 64 slices'` _(literal)_
    - :259 `toContainText` expected `'real SHA-3 it reaches 64'` _(literal)_
- `the rho depth count stays hidden on every step until an answer, not only at round 5` — e2e/claims.spec.ts:262
    - :266 `toHaveText` expected `'? / 64'` _(literal)_
    - :267 `toContainText` expected `'depth count hidden until you answer'` _(literal)_
    - :268 `toContainText` expected `'depth slices hidden until you record an answer'` _(literal)_
    - :270 `toContainText` expected `'of 64'` _(literal)_
    - :276 `toBeVisible` expected _no expected value_ _(none)_
    - :277 `toBeEnabled` expected _no expected value_ _(none)_
    - :281 `toBeHidden` expected _no expected value_ _(none)_
    - :282 `toContainText` expected `'Run to round 5'` _(literal)_
    - :292 `toHaveText` expected `'5 / 64'` _(literal)_
    - :294 `toHaveText` expected `'6 / 64'` _(literal)_
    - :295 `toContainText` expected `'Rho off: 6 of 64.'` _(literal)_
- `the front block, the question and both answers share the screen on tablets, narrow windows and phones` — e2e/claims.spec.ts:298
    - :324 `expect` expected _no expected value_ _(none)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :327 `expect` expected _no expected value_ _(none)_
    - :328 `toBe` expected `at.yes.top` _(expression)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :330 `toBe` expected `true` _(expression)_
    - :331 `toBe` expected `0` _(literal)_
- `the parity pair cancels theta and never presents its state experiment as a digest test` — e2e/claims.spec.ts:335
    - :338 `toBe` expected `'parity'` _(literal)_
    - :339 `toBe` expected `1` _(literal)_
    - :340 `toHaveText` expected `'2'` _(literal)_
    - :341 `toBeHidden` expected _no expected value_ _(none)_
    - :342 `toContainText` expected `'2, 42, 534, 822, 791'` _(literal)_
    - :344 `toHaveText` expected `'2'` _(literal)_
    - :348 `toHaveText` expected `'42'` _(literal)_
    - :350 `toBeHidden` expected _no expected value_ _(none)_
- `the chart draws three distinct series and exposes all 24 rows` — e2e/claims.spec.ts:353
    - :355 `toBeVisible` expected _no expected value_ _(none)_
    - :356 `toHaveCount` expected `3` _(literal)_
    - :357 `toHaveCount` expected `24` _(literal)_
    - :358 `toHaveText` expected `['1', '23', '2', '2']` _(expression)_
    - :359 `toHaveText` expected `['2', '367', '4', '42']` _(expression)_
    - :360 `toHaveText` expected `['3', '811', '8', '534']` _(expression)_
- `rho answers sit beside their question, phone pinning survives answering, and other experiments replace rho copy` — e2e/claims.spec.ts:363
    - :367 `toBeVisible` expected _no expected value_ _(none)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :377 `expect` expected _no expected value_ _(none)_
    - :378 `expect` expected _no expected value_ _(none)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :381 `toContainText` expected `'Answer recorded.'` _(literal)_
    - :384 `toContainText` expected `'Modified run: theta off.'` _(literal)_
    - :385 `toContainText` expected `'Set up rho off'` _(literal)_
    - :386 `toBeHidden` expected _no expected value_ _(none)_
    - :388 `toContainText` expected `'Two bits flipped in one column'` _(literal)_
    - :389 `toContainText` expected `'Set up rho off'` _(literal)_
    - :407 `toBe` expected `'sticky'` _(literal)_
    - :408 `toBeCloseTo` expected `64, 1` _(expression)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :410 `expect` expected _no expected value_ _(none)_
    - :411 `expect` expected _no expected value_ _(none)_
    - :412 `expect` expected _no expected value_ _(none)_
    - :418 `toBeCloseTo` expected `64, 1` _(expression)_
    - :419 `expect` expected _no expected value_ _(none)_
    - :420 `expect` expected _no expected value_ _(none)_
- `the workspace keeps controls near the block on a laptop and compacts Side on a phone` — e2e/claims.spec.ts:423
    - :437 `toBe` expected `'sticky'` _(literal)_
    - :438 `expect` expected _no expected value_ _(none)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :453 `toBe` expected `'sticky'` _(literal)_
    - :454 `toBe` expected `180` _(literal)_
    - :455 `toBe` expected `mobile.width` _(expression)_
- `a student arrives at the block with one clear action, and the result of that action is on screen` — e2e/claims.spec.ts:458
    - :474 `expect` expected _no expected value_ _(none)_
    - :475 `expect` expected _no expected value_ _(none)_
    - :476 `expect` expected _no expected value_ _(none)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :486 `toContainText` expected `'Done'` _(literal)_
    - :487 `toBeHidden` expected _no expected value_ _(none)_
    - :490 `expect` expected _no expected value_ _(none)_
- `nothing on the page gives away the rho answer before the student predicts` — e2e/claims.spec.ts:493
    - :499 `expect` expected _no expected value_ _(none)_
    - :501 `toBeVisible` expected _no expected value_ _(none)_
    - :502 `toBeHidden` expected _no expected value_ _(none)_
    - :505 `toBeHidden` expected _no expected value_ _(none)_
    - :506 `toBeVisible` expected _no expected value_ _(none)_
- `the color key names every color the current view uses` — e2e/claims.spec.ts:509
    - :512 `toHaveText` expected `['the message can reach these', 'it never touches these directly', 'solid = 1, outline = 0']` _(expression)_
    - :515 `toBe` expected `'rgb(76, 201, 240)'` _(literal)_
    - :516 `toBe` expected `'rgb(255, 184, 77)'` _(literal)_
    - :518 `toHaveText` expected `['differs between the two runs', 'same in both']` _(expression)_
    - :520 `toHaveText` expected `['differs', 'column theta reads', 'columns it changes']` _(expression)_
- `each step moves for about a second and can be replayed; reduced motion shows before and after instead` — e2e/claims.spec.ts:523
    - :530 `toBe` expected `false` _(expression)_
    - :532 `toBe` expected `true` _(expression)_
    - :533 `toHaveText` expected `'Before this step'` _(literal)_
    - :534 `toBeVisible` expected _no expected value_ _(none)_
    - :535 `toBeHidden` expected _no expected value_ _(none)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :541 `expect` expected _no expected value_ _(none)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :547 `expect` expected _no expected value_ _(none)_
- `every experiment card runs from its own button and brings the block and its result into view` — e2e/claims.spec.ts:550
    - :554 `toHaveCount` expected `6` _(literal)_
    - :556 `toHaveCount` expected `1` _(literal)_
    - :558 `toBeVisible` expected _no expected value_ _(none)_
    - :563 `expect` expected _no expected value_ _(none)_
    - :564 `expect` expected _no expected value_ _(none)_
    - :565 `expect` expected _no expected value_ _(none)_
    - :567 `toContainText` expected `'2, 4, 8, 16, 31'` _(literal)_
    - :569 `toBeVisible` expected _no expected value_ _(none)_
- `a model answer opens only after the student writes one` — e2e/claims.spec.ts:573
    - :575 `toBeHidden` expected _no expected value_ _(none)_
    - :576 `toBeDisabled` expected _no expected value_ _(none)_
    - :578 `toBeDisabled` expected _no expected value_ _(none)_
    - :581 `toContainText` expected `'changes the same cubes in every message'` _(literal)_

**Mutation records** (1 file(s)):

- `scripts/check-mutations.mjs` (5518 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 11252 bytes):

```markdown
**SHA3-256 · Keccak-f[1600] · FIPS 202**
```

Full README: https://github.com/systemslibrarian/crypto-lab-inside-sha3/blob/HEAD/README.md

---
