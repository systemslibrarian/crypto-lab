# Crypto Lab audit corpus — HISTORICAL

Generated 2026-12-28T06:35:08.424Z from 3 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Dead Sea Cipher

- **slug**: `crypto-lab-dead-sea-cipher`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dead-sea-cipher
- **live**: https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/
- **commit_sha**: `cddbce12e17b30c319d3fc3aceabf5dc2406e171` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HISTORICAL  ·  **level**: beginner  ·  **--accent**: #c4956a
- **MISSING FIELDS**: verification

**Name (H1)**: Dead Sea Cipher  — _read from demos/dead-sea-cipher/src/main.ts_

**Subtitle**: Atbash · Caesar · Vigenère · One-Time Pad · AES-256-GCM  — _read from demos/dead-sea-cipher/src/main.ts_

**Description**: Explore classical cipher weaknesses and what goes wrong when a one-time pad is reused. See how AES-GCM rejects modified data.  — _read from demos/dead-sea-cipher/src/main.ts_

**Why it matters**: Every confidentiality scheme fails for a structural reason: tiny key space, frequency leakage, key reuse, no integrity. Each generation patches the last one's fatal flaw — and seeing the break is how you learn to trust the fix.  — _read from demos/dead-sea-cipher/src/main.ts_

**Card copy**: Try classic ciphers from Atbash to Vigenère, then compare modern AES-256-GCM. Encrypt, decrypt, rank every affine key, and recover keys from a few known letter pairs.

**Chips**: Substitution · Affine Cipher · Vigenère · Atbash

**Implements**: AES `demos/dead-sea-cipher/src/ciphers/aes.ts:74`, AES-CTR `demos/dead-sea-cipher/src/ciphers/ghash.ts:118`, AES-GCM `demos/dead-sea-cipher/src/ciphers/aes.ts:80`, Affine cipher `demos/dead-sea-cipher/src/ciphers/affine.ts:16`, Caesar cipher `demos/dead-sea-cipher/src/analysis/caesar-crack.ts:15`, GHASH `demos/dead-sea-cipher/src/ciphers/ghash.ts:82`, One-time pad `demos/dead-sea-cipher/src/ciphers/otp.ts:8`, PBKDF2 `demos/dead-sea-cipher/src/ciphers/aes.ts:49`, Vigenere cipher `demos/dead-sea-cipher/src/ciphers/vigenere.ts:11`

**Attacks shown**: Brute force `demos/dead-sea-cipher/src/ciphers/caesar.ts:38`, Frequency analysis `demos/dead-sea-cipher/src/content/scripture.ts:69`, Key recovery `demos/dead-sea-cipher/src/analysis/affine-crack.ts:38`, Known-plaintext attack `demos/dead-sea-cipher/src/analysis/affine-crack.ts:38`

**Comment-only (named in code comments, not executed)**: SHA-256 `demos/dead-sea-cipher/src/ciphers/aes.ts:6`

**References**: DES, Enigma, Grover's algorithm, SHA-256, Serpent, Substitution cipher

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:55 (3×)
- `10.1080/0161-118691861001` — first seen README.md:56 (2×)
- `10.1080/01611190600803819` — first seen README.md:60 (2×)
- `10.1080/01611194.2011.583711` — first seen README.md:57 (2×)
- `10.1145/1180405.1180435` — first seen README.md:58 (2×)
- `10.48550/arXiv.1912.04519` — first seen README.md:59 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:61 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:62 (2×)
- `doi.org/10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:55 (2×)
- `doi.org/10.1080/0161-118691861001` — first seen README.md:56 (2×)
- `doi.org/10.1080/01611190600803819` — first seen README.md:60 (2×)
- `doi.org/10.1080/01611194.2011.583711` — first seen README.md:20 (3×)
- `doi.org/10.1145/1180405.1180435` — first seen README.md:58 (2×)
- `doi.org/10.48550/arXiv.1912.04519` — first seen README.md:59 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:61 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:62 (2×)
- `FIPS 197` — first seen README.md:5 (4×)
- `NIST SP 800-38D` — first seen README.md:5 (4×)
- `SP 800-38D` — first seen demos/dead-sea-cipher/src/ciphers/aes.ts:4 (2×)

**README — What Can Go Wrong**:

```text
- **Pad randomness depends on the runtime.** The pad generator requires Web Crypto. If it cannot obtain secure random bytes, the lab clears the displayed record and reports the failure. The ordinary encryption panel consumes a pad once, including when the next message has the same length.

- **Monoalphabetic substitution leaks structure.** Atbash, Caesar, and simple substitution preserve letter frequencies, so frequency analysis and brute force over a tiny key space recover the plaintext quickly.
- **Vigenère is broken by period detection.** Kasiski examination and the index of coincidence propose candidate periods; testing the resulting Caesar columns with frequency analysis can recover the key on suitable ciphertext.
- **One-time-pad key reuse is catastrophic.** Reusing a pad turns it into a two-time pad; XORing two ciphertexts cancels the key and exposes both messages to crib-dragging.
- **Confidentiality without integrity is not enough.** Classical ciphers provide no authentication, so a ciphertext can be altered undetected — the lesson that motivates authenticated encryption (AES-256-GCM) at the end of the timeline.
```

**Claims tested** (demos/dead-sea-cipher/e2e/claims.spec.ts, 53 test(s)):

- `(assertions outside a test block)` — demos/dead-sea-cipher/e2e/claims.spec.ts:44
    - :44 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — demos/dead-sea-cipher/e2e/claims.spec.ts:55
    - :55 `toHaveClass` expected `/active/` _(regex)_
- `(assertions outside a test block)` — demos/dead-sea-cipher/e2e/claims.spec.ts:56
    - :56 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `Atbash: the encoder is its own inverse and the leakage verdict matches the ICs beside it` — demos/dead-sea-cipher/e2e/claims.spec.ts:75
    - :83 `toHaveText` expected `'YZYVO'` _(literal)_
    - :88 `toBe` expected `plaintext` _(expression)_
    - :93 `toHaveText` expected `plaintext` _(expression)_
    - :100 `expect` expected _no expected value_ _(none)_
    - :101 `toBe` expected `icPlain` _(expression)_
    - :102 `toHaveText` expected `'IDENTICAL — leaks'` _(literal)_
    - :103 `toHaveClass` expected `/leak/` _(regex)_
    - :106 `expect` expected _no expected value_ _(none)_
    - :110 `toHaveText` expected `'—'` _(literal)_
    - :111 `toHaveText` expected `'—'` _(literal)_
    - :112 `toHaveText` expected `'—'` _(literal)_
    - :113 `toHaveClass` expected `/leak/` _(regex)_
- `Caesar: Break It recovers the shift in use and its winning row decrypts to the typed plaintext` — demos/dead-sea-cipher/e2e/claims.spec.ts:118
    - :127 `toHaveText` expected `'11'` _(literal)_
    - :130 `toBe` expected `plaintext` _(expression)_
    - :137 `toContainText` expected `'Winner: shift 11'` _(literal)_
    - :138 `toContainText` expected `'closest match to English'` _(literal)_
    - :141 `toHaveCount` expected `26` _(literal)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :160 `toHaveLength` expected `1` _(literal)_
    - :161 `toBe` expected `true` _(expression)_
    - :162 `toBe` expected `11` _(literal)_
    - :164 `toBe` expected `plaintext` _(expression)_
    - :166 `toBe` expected `26` _(literal)_
    - :169 `toHaveCount` expected `1` _(literal)_
    - :170 `toContainText` expected `'→E'` _(literal)_
- `Caesar: the break verdict is retired when the ciphertext it described changes` — demos/dead-sea-cipher/e2e/claims.spec.ts:173
    - :181 `toContainText` expected `'Winner: shift 3'` _(literal)_
    - :182 `toBeVisible` expected _no expected value_ _(none)_
    - :188 `toHaveText` expected `'17'` _(literal)_
    - :189 `toHaveText` expected `''` _(literal)_
    - :190 `toBeHidden` expected _no expected value_ _(none)_
    - :191 `toHaveCount` expected `0` _(literal)_
    - :195 `toContainText` expected `'Winner: shift 17'` _(literal)_
    - :197 `toHaveText` expected `''` _(literal)_
    - :199 `toContainText` expected `'Winner: shift 17'` _(literal)_
- `Vigenère: Kasiski ranks the used keyword and every bracketed gap supports the candidate length` — demos/dead-sea-cipher/e2e/claims.spec.ts:204
    - :218 `expect` expected _no expected value_ _(none)_
    - :221 `toBeVisible` expected _no expected value_ _(none)_
    - :225 `toBe` expected `keyword.length` _(expression)_
    - :232 `expect` expected _no expected value_ _(none)_
    - :234 `toBe` expected `0` _(literal)_
    - :240 `toBe` expected `gaps.length` _(expression)_
    - :242 `toBe` expected `keyLength` _(expression)_
    - :248 `toContainText` expected `'candidate key "${keyword}"'` _(expression)_
    - :251 `toBeVisible` expected _no expected value_ _(none)_
    - :252 `toContainText` expected `'CANDIDATE KEY: "${keyword}"'` _(expression)_
    - :253 `toContainText` expected `'PROBABLE KEY LENGTH: ${keyLength}'` _(expression)_
    - :254 `toContainText` expected `'COLUMN ANALYSIS (key length = ${keyLength})'` _(expression)_
    - :257 `toHaveLength` expected `keyLength` _(expression)_
    - :258 `toBe` expected `keyword` _(expression)_
    - :267 `expect` expected _no expected value_ _(none)_
    - :269 `toHaveLength` expected `gaps.length` _(expression)_
    - :274 `expect` expected _no expected value_ _(none)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :281 `expect` expected _no expected value_ _(none)_
- `Vigenère: too-short ciphertext and an invalid key both reach a failure state naming the cause` — demos/dead-sea-cipher/e2e/claims.spec.ts:284
    - :293 `toContainText` expected _no expected value_ _(none)_
    - :296 `toHaveCount` expected `0` _(literal)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :298 `expect` expected _no expected value_ _(none)_
    - :304 `toHaveText` expected `'(enter a valid key)'` _(literal)_
    - :306 `toHaveText` expected `'(enter a valid key)'` _(literal)_
    - :307 `toHaveText` expected `'—'` _(literal)_
    - :308 `toHaveText` expected `'—'` _(literal)_
    - :312 `toHaveText` expected `'(enter a valid key)'` _(literal)_
    - :313 `expect` expected _no expected value_ _(none)_
- `Vigenère: a completed Kasiski run is retired when its ciphertext changes` — demos/dead-sea-cipher/e2e/claims.spec.ts:316
    - :328 `toContainText` expected `'key length ='` _(literal)_
    - :334 `toBeHidden` expected _no expected value_ _(none)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :340 `toBeVisible` expected _no expected value_ _(none)_
    - :341 `toContainText` expected `'key length ='` _(literal)_
- `OTP: the key-reuse grid satisfies C1 ⊕ C2 = P1 ⊕ P2 in the hex it actually rendered` — demos/dead-sea-cipher/e2e/claims.spec.ts:346
    - :353 `toHaveCount` expected `5` _(literal)_
    - :362 `toEqual` expected _no expected value_ _(none)_
    - :367 `expect` expected _no expected value_ _(none)_
    - :369 `toHaveLength` expected `n` _(expression)_
    - :370 `toMatch` expected `/^[0-9a-f]{2}$/` _(regex)_
    - :381 `toBe` expected `c1[i] ^ c2[i]` _(expression)_
    - :383 `toBe` expected `xorC[i]` _(expression)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :389 `toBe` expected `byLabel['C2'].join('')` _(expression)_
    - :392 `toHaveClass` expected `/match/` _(regex)_
    - :393 `toHaveClass` expected `/nomatch/` _(regex)_
    - :394 `toContainText` expected `'identical in all ${n} bytes'` _(expression)_
- `OTP: crib dragging recovers Message 2 at the right offset and gibberish elsewhere` — demos/dead-sea-cipher/e2e/claims.spec.ts:397
    - :407 `toBeVisible` expected _no expected value_ _(none)_
    - :408 `toHaveText` expected `'ATTACK AT'` _(literal)_
    - :409 `toContainText` expected `'Looks like English'` _(literal)_
    - :414 `toHaveText` expected `'7'` _(literal)_
    - :416 `toBe` expected `'ATTACK AT'` _(literal)_
    - :417 `toContainText` expected `'Gibberish means the guess'` _(literal)_
    - :422 `toHaveText` expected `'ATTACK AT'` _(literal)_
    - :423 `toContainText` expected `'Gibberish means the guess'` _(literal)_
    - :427 `toHaveText` expected `'ATTACK AT'` _(literal)_
- `OTP: encryption round-trips, and a ciphertext is retired when its inputs change` — demos/dead-sea-cipher/e2e/claims.spec.ts:430
    - :441 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :442 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :443 `toBe` expected `plaintext.length * 2` _(expression)_
    - :444 `toHaveText` expected `plaintext` _(expression)_
    - :451 `toBe` expected `plaintext` _(expression)_
    - :457 `toHaveText` expected `'—'` _(literal)_
    - :458 `toHaveText` expected `'—'` _(literal)_
    - :461 `toHaveText` expected `'A COMPLETELY DIFFERENT MESSAGE'` _(literal)_
    - :466 `toHaveText` expected `'—'` _(literal)_
    - :467 `toHaveText` expected `'—'` _(literal)_
    - :469 `toBe` expected `keyHex` _(expression)_
- `OTP consumes a prepared pad once and clears the record if secure randomness fails` — demos/dead-sea-cipher/e2e/claims.spec.ts:472
    - :486 `toHaveText` expected `'0101'` _(literal)_
    - :488 `toHaveText` expected `'0101'` _(literal)_
    - :491 `toHaveText` expected `'0202'` _(literal)_
    - :492 `toHaveText` expected `'CD'` _(literal)_
    - :494 `toContainText` expected `'No pad was generated'` _(literal)_
    - :496 `toHaveText` expected `'—'` _(literal)_
    - :499 `toHaveText` expected `'0404'` _(literal)_
    - :500 `expect` expected _no expected value_ _(none)_
- `AES-256-GCM: encrypt/decrypt round-trips and every field the panel shows is well formed` — demos/dead-sea-cipher/e2e/claims.spec.ts:505
    - :514 `expect` expected _no expected value_ _(none)_
    - :521 `toMatch` expected `b64` _(expression)_
    - :523 `toBe` expected `12` _(literal)_
    - :524 `toBe` expected `16` _(literal)_
    - :525 `toBe` expected `16` _(literal)_
    - :527 `toBe` expected `plaintext.length` _(expression)_
    - :528 `toBeVisible` expected _no expected value_ _(none)_
    - :531 `toContainText` expected _no expected value_ _(none)_
    - :537 `toHaveText` expected `plaintext, { timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :542 `toHaveText` expected `ciphertext, { timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :543 `toBe` expected `iv` _(expression)_
    - :544 `toBe` expected `salt` _(expression)_
- `AES-256-GCM: a flipped bit is rejected and the rejection names tampering as the cause` — demos/dead-sea-cipher/e2e/claims.spec.ts:547
    - :555 `expect` expected _no expected value_ _(none)_
    - :557 `toHaveText` expected `'—', { timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :564 `toBe` expected `before` _(expression)_
    - :568 `toBe` expected `beforeBytes.length` _(expression)_
    - :570 `toHaveLength` expected `1` _(literal)_
    - :572 `toBe` expected `tagBefore` _(expression)_
    - :577 `toHaveText` expected `'—'` _(literal)_
    - :578 `toContainText` expected _no expected value_ _(none)_
    - :583 `toHaveClass` expected `/gcm-stale/, { timeout: 5_000 }` _(expression)_
    - :584 `toHaveClass` expected `/gcm-changed/` _(regex)_
    - :585 `toBeVisible` expected _no expected value_ _(none)_
    - :586 `toContainText` expected `'no longer matches'` _(literal)_
    - :591 `toContainText` expected `'Integrity check FAILED', { timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :592 `toContainText` expected `'tampered with'` _(literal)_
    - :593 `toHaveCount` expected `0` _(literal)_
    - :596 `toContainText` expected `'Decryption failed', {` _(expression)_
    - :599 `toContainText` expected `'tampered with'` _(literal)_
    - :604 `toHaveText` expected `'—', { timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :605 `toHaveClass` expected `/gcm-stale/` _(regex)_
    - :606 `toBeHidden` expected _no expected value_ _(none)_
    - :608 `toHaveText` expected `'—', { timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :610 `toBe` expected `''` _(literal)_
- `AES-256-GCM: a wrong passphrase is rejected and blamed on the passphrase, not on tampering` — demos/dead-sea-cipher/e2e/claims.spec.ts:613
    - :621 `expect` expected _no expected value_ _(none)_
    - :627 `toContainText` expected `'Integrity check FAILED', { timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :630 `toContainText` expected `'passphrase does not derive the key'` _(literal)_
    - :631 `toContainText` expected `'tampered with'` _(literal)_
    - :634 `toContainText` expected `'Decryption failed', {` _(expression)_
    - :637 `toContainText` expected `'passphrase'` _(literal)_
    - :638 `toContainText` expected `'tampered'` _(literal)_
- `AES-256-GCM: the page recomputes GHASH and lands on the tag Web Crypto sealed with` — demos/dead-sea-cipher/e2e/claims.spec.ts:641
    - :649 `toBeHidden` expected _no expected value_ _(none)_
    - :650 `toBeVisible` expected _no expected value_ _(none)_
    - :653 `toBeVisible` expected `{ timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :661 `toMatch` expected `hex32` _(expression)_
    - :665 `toEqual` expected `hexToBytes(computedTag)` _(expression)_
    - :671 `toEqual` expected `b64TagBytes` _(expression)_
    - :672 `toEqual` expected `b64TagBytes` _(expression)_
    - :674 `toContainText` expected `'all 128 bits agree'` _(literal)_
    - :677 `toContainText` expected _no expected value_ _(none)_
    - :683 `expect` expected _no expected value_ _(none)_
- `AES-256-GCM: a learner-chosen bit is the one that flips, and the moved tag bits are counted` — demos/dead-sea-cipher/e2e/claims.spec.ts:690
    - :698 `toBeVisible` expected `{ timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :704 `toHaveText` expected `'of ${ctLen} bytes (0–${ctLen - 1})'` _(expression)_
    - :705 `toBe` expected `String(ctLen - 1)` _(expression)_
    - :718 `toEqual` expected `[byteIndex]` _(expression)_
    - :719 `toBe` expected `1 << bitIndex` _(expression)_
    - :720 `toContainText` expected _no expected value_ _(none)_
    - :727 `toContainText` expected `'of 128', {` _(expression)_
    - :731 `toBe` expected `sealedTag` _(expression)_
    - :732 `toBe` expected `sealedTag` _(expression)_
    - :740 `toBe` expected `actual` _(expression)_
    - :741 `expect` expected _no expected value_ _(none)_
    - :745 `toContainText` expected _no expected value_ _(none)_
- `AES-256-GCM: editing an input retires the ciphertext, the tag and the GHASH verdict` — demos/dead-sea-cipher/e2e/claims.spec.ts:751
    - :759 `toBeVisible` expected `{ timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :761 `toContainText` expected _no expected value_ _(none)_
    - :770 `toBeHidden` expected _no expected value_ _(none)_
    - :771 `toBeHidden` expected _no expected value_ _(none)_
    - :772 `toBeVisible` expected _no expected value_ _(none)_
    - :773 `expect` expected _no expected value_ _(none)_
    - :774 `toHaveText` expected `'—'` _(literal)_
    - :775 `toHaveText` expected `'auth tag'` _(literal)_
    - :776 `toHaveText` expected `'encrypt first'` _(literal)_
    - :780 `toContainText` expected _no expected value_ _(none)_
    - :790 `toBeVisible` expected `{ timeout: CRYPTO_TIMEOUT }` _(expression)_
    - :792 `toHaveText` expected `'A different message entirely.', {` _(expression)_
    - :796 `toBeVisible` expected `{` _(expression)_
    - :802 `expect` expected _no expected value_ _(none)_
    - :803 `toHaveText` expected `'—'` _(literal)_
    - :804 `toBeVisible` expected _no expected value_ _(none)_
    - :805 `toBe` expected `sealedCt` _(expression)_
    - :806 `toBeVisible` expected _no expected value_ _(none)_
    - :810 `toContainText` expected _no expected value_ _(none)_
- `AES-256-GCM: the controls refuse to act before anything has been encrypted` — demos/dead-sea-cipher/e2e/claims.spec.ts:816
    - :823 `toContainText` expected _no expected value_ _(none)_
    - :827 `toContainText` expected _no expected value_ _(none)_
    - :831 `toHaveText` expected `'(encrypt something first)'` _(literal)_
    - :833 `toBeHidden` expected _no expected value_ _(none)_
- `every era tab reaches its panel and only one panel is ever shown` — demos/dead-sea-cipher/e2e/claims.spec.ts:838
    - :844 `toEqual` expected `['atbash', 'caesar', 'vigenere', 'otp', 'aes', 'full-arc', 'challenge']` _(expression)_
    - :848 `toHaveCount` expected `1` _(literal)_
    - :849 `toBeVisible` expected _no expected value_ _(none)_
    - :850 `toHaveCount` expected `1` _(literal)_
    - :856 `expect` expected _no expected value_ _(none)_
    - :857 `toBeVisible` expected _no expected value_ _(none)_
    - :859 `toBeVisible` expected _no expected value_ _(none)_
    - :861 `toBeVisible` expected _no expected value_ _(none)_
- `no element carrying the hidden attribute is actually rendered` — demos/dead-sea-cipher/e2e/claims.spec.ts:869
    - :881 `toEqual` expected `[]` _(expression)_
    - :889 `toBeVisible` expected _no expected value_ _(none)_
    - :890 `toHaveCount` expected `25` _(literal)_
    - :891 `toHaveCount` expected `26` _(literal)_
    - :926 `toHaveText` expected `expected` _(expression)_
    - :942 `toMatch` expected `/^[a-z]$/i` _(regex)_
    - :943 `toMatch` expected `/^[a-z]$/i` _(regex)_
    - :963 `toHaveAttribute` expected `'data-verdict', 'recovered'` _(expression)_
    - :964 `toHaveClass` expected `'affine-alarm'` _(literal)_
    - :966 `expect` expected _no expected value_ _(none)_
    - :969 `toBe` expected `1` _(literal)_
    - :971 `toBe` expected `y` _(expression)_
    - :976 `toContainText` expected _no expected value_ _(none)_
    - :979 `toHaveClass` expected `'affine-info'` _(literal)_
- `Affine default ciphertext is recomputed from the displayed plaintext and key` — demos/dead-sea-cipher/e2e/claims.spec.ts:982
- `Affine changed ciphertext preserves case for the displayed 11,20 key` — demos/dead-sea-cipher/e2e/claims.spec.ts:989
    - :995 `toHaveText` expected `'Eh vtm fmiehhehi'` _(literal)_
- `Affine displayed inverse equation checks the printed numbers` — demos/dead-sea-cipher/e2e/claims.spec.ts:998
    - :1007 `expect` expected _no expected value_ _(none)_
    - :1009 `toBe` expected `Number(await page.locator('#affine-a').inputValue())` _(expression)_
    - :1010 `toBe` expected `1` _(literal)_
    - :1011 `toBe` expected `(printedA * inverse) % 26` _(expression)_
- `Affine full ranking counts every independently admissible key` — demos/dead-sea-cipher/e2e/claims.spec.ts:1015
    - :1019 `toHaveCount` expected `affineKeyCount()` _(expression)_
    - :1020 `toHaveCount` expected `3` _(literal)_
    - :1022 `toBe` expected `true` _(expression)_
    - :1023 `toBe` expected `affineKeyCount()` _(expression)_
    - :1024 `toBe` expected `1` _(literal)_
- `Affine ranking recovery is an alarm matching the displayed key` — demos/dead-sea-cipher/e2e/claims.spec.ts:1027
    - :1032 `toHaveAttribute` expected `'data-verdict', 'recovered'` _(expression)_
    - :1033 `toHaveClass` expected `'affine-alarm'` _(literal)_
    - :1034 `toContainText` expected `'a = ${a}, b = ${b}'` _(expression)_
    - :1035 `toHaveAttribute` expected `'data-a', String(a)` _(expression)_
    - :1036 `toHaveAttribute` expected `'data-b', String(b)` _(expression)_
    - :1037 `toContainText` expected `plaintext` _(expression)_
- `Affine solver recovery satisfies every displayed pair` — demos/dead-sea-cipher/e2e/claims.spec.ts:1040
    - :1044 `toContainText` expected `'a = (y₁ − y₂)(x₁ − x₂)⁻¹ mod 26'` _(literal)_
- `Affine solver recovery confirmed by a third pair satisfies all three` — demos/dead-sea-cipher/e2e/claims.spec.ts:1047
    - :1056 `toContainText` expected `'also explains your third letter'` _(literal)_
- `Affine negative claim: valid checks and frequency recovery together` — demos/dead-sea-cipher/e2e/claims.spec.ts:1059
    - :1062 `toEqual` expected `[7, 3]` _(expression)_
    - :1063 `toBe` expected `60` _(literal)_
    - :1066 `toHaveCount` expected `3` _(literal)_
    - :1067 `expect` expected _no expected value_ _(none)_
    - :1071 `toHaveCount` expected `0` _(literal)_
    - :1073 `toBeVisible` expected _no expected value_ _(none)_
    - :1074 `toHaveAttribute` expected `'data-verdict', 'recovered'` _(expression)_
    - :1075 `toHaveClass` expected `'affine-alarm'` _(literal)_
    - :1076 `toContainText` expected `'VALID KEY — AND RECOVERED BY FREQUENCY'` _(literal)_
    - :1077 `toContainText` expected _no expected value_ _(none)_
- `Affine inadmissible multiplier refuses decryption and ranking` — demos/dead-sea-cipher/e2e/claims.spec.ts:1082
    - :1085 `toHaveCount` expected `0` _(literal)_
    - :1086 `toContainText` expected `'not decryptable'` _(literal)_
    - :1087 `toContainText` expected `'13 distinct outputs'` _(literal)_
    - :1089 `toContainText` expected `'Not decryptable'` _(literal)_
    - :1090 `toHaveCount` expected `0` _(literal)_
    - :1091 `toBeHidden` expected _no expected value_ _(none)_
    - :1092 `expect` expected _no expected value_ _(none)_
- `Affine repeated D→Y pairs report SeveralKeys with twelve matches` — demos/dead-sea-cipher/e2e/claims.spec.ts:1095
    - :1102 `toHaveAttribute` expected `'data-verdict', 'SeveralKeys'` _(expression)_
    - :1106 `toBe` expected `(await matchingAffineKeys(page)).length` _(expression)_
    - :1107 `toBe` expected `12` _(literal)_
    - :1108 `toContainText` expected _no expected value_ _(none)_
- `Affine A→D/N→Q report SeveralKeys with twelve matches` — demos/dead-sea-cipher/e2e/claims.spec.ts:1114
    - :1121 `toHaveAttribute` expected `'data-verdict', 'SeveralKeys'` _(expression)_
    - :1125 `toBe` expected `(await matchingAffineKeys(page)).length` _(expression)_
    - :1126 `toBe` expected `12` _(literal)_
- `Affine A→D/E→F recover 7,3 with the even-difference explanation` — demos/dead-sea-cipher/e2e/claims.spec.ts:1130
    - :1138 `toContainText` expected `'a = 7, b = 3'` _(literal)_
    - :1139 `toContainText` expected _no expected value_ _(none)_
- `Affine NoAffineKey for D→Y/E→A names no key` — demos/dead-sea-cipher/e2e/claims.spec.ts:1144
    - :1151 `toHaveAttribute` expected `'data-verdict', 'NoAffineKey'` _(expression)_
    - :1152 `toContainText` expected `'no affine key maps D→Y and E→A'` _(literal)_
    - :1154 `toHaveLength` expected `0` _(literal)_
- `Affine NoAffineKey for A→C/B→C names no key` — demos/dead-sea-cipher/e2e/claims.spec.ts:1157
    - :1164 `toHaveAttribute` expected `'data-verdict', 'NoAffineKey'` _(expression)_
    - :1165 `toContainText` expected `'no affine key maps A→C and B→C'` _(literal)_
    - :1167 `toHaveLength` expected `0` _(literal)_
- `Affine no letters has nothing to measure and no candidate rows` — demos/dead-sea-cipher/e2e/claims.spec.ts:1170
    - :1175 `toContainText` expected `'Nothing to measure'` _(literal)_
    - :1176 `toHaveCount` expected `0` _(literal)_
    - :1177 `expect` expected _no expected value_ _(none)_
    - :1178 `toBeHidden` expected _no expected value_ _(none)_
- `Affine short DEAD SEA SCROLLS stays an informational most likely candidate` — demos/dead-sea-cipher/e2e/claims.spec.ts:1181
    - :1189 `toHaveAttribute` expected `'data-verdict', 'candidate'` _(expression)_
    - :1190 `toHaveClass` expected `'affine-info'` _(literal)_
    - :1191 `toContainText` expected `'MOST LIKELY CANDIDATE'` _(literal)_
    - :1192 `toContainText` expected `/RECOVERED|VALID KEY/` _(regex)_
    - :1193 `toContainText` expected `'14 letters'` _(literal)_
    - :1194 `toContainText` expected `'Short texts mislead the statistics'` _(literal)_
    - :1195 `toHaveAttribute` expected `'data-a', String(a)` _(expression)_
    - :1196 `toHaveAttribute` expected `'data-b', String(b)` _(expression)_
- `Affine short LOVE ONE ANOTHER match is most likely, never recovered` — demos/dead-sea-cipher/e2e/claims.spec.ts:1199
    - :1206 `toHaveAttribute` expected `'data-verdict', 'most-likely'` _(expression)_
    - :1207 `toHaveClass` expected `'affine-alarm'` _(literal)_
    - :1208 `toContainText` expected _no expected value_ _(none)_
    - :1211 `toContainText` expected `/RECOVERED|VALID KEY/` _(regex)_
    - :1212 `toHaveAttribute` expected `'data-a', String(a)` _(expression)_
    - :1213 `toHaveAttribute` expected `'data-b', String(b)` _(expression)_
- `Affine third-pair mismatch reports no key fitting all three` — demos/dead-sea-cipher/e2e/claims.spec.ts:1216
    - :1224 `toHaveAttribute` expected `'data-verdict', 'NoAffineKey'` _(expression)_
    - :1225 `toContainText` expected _no expected value_ _(none)_
    - :1229 `toHaveLength` expected `0` _(literal)_
- `Affine third pair disambiguates a difference of thirteen` — demos/dead-sea-cipher/e2e/claims.spec.ts:1232
- `Affine ${id} change retires the ranking and solver and says so` — demos/dead-sea-cipher/e2e/claims.spec.ts:1248
    - :1254 `toBeHidden` expected _no expected value_ _(none)_
    - :1255 `toHaveCount` expected `0` _(literal)_
    - :1256 `expect` expected _no expected value_ _(none)_
    - :1257 `toHaveAttribute` expected `'data-verdict', /.+/` _(expression)_
    - :1258 `expect` expected _no expected value_ _(none)_
    - :1259 `toContainText` expected `'retired'` _(literal)_
- `Affine pair change retires the solver verdict and says so` — demos/dead-sea-cipher/e2e/claims.spec.ts:1263
    - :1268 `toHaveAttribute` expected `'data-verdict', /.+/` _(expression)_
    - :1269 `toHaveClass` expected `/affine-alarm/` _(regex)_
    - :1270 `toContainText` expected `/a = \d+, b = \d+/` _(regex)_
    - :1271 `toContainText` expected `'retired'` _(literal)_
- `Affine ${label} pair input is invalid and names no key` — demos/dead-sea-cipher/e2e/claims.spec.ts:1278
    - :1282 `toHaveAttribute` expected `'data-verdict', 'invalid'` _(expression)_
    - :1283 `toContainText` expected `'Each pair needs one Latin letter'` _(literal)_
- `Affine half-filled third pair is invalid and names no key` — demos/dead-sea-cipher/e2e/claims.spec.ts:1288
    - :1292 `toHaveAttribute` expected `'data-verdict', 'invalid'` _(expression)_
- `Affine same multiplier selection keeps a fresh ranking` — demos/dead-sea-cipher/e2e/claims.spec.ts:1296
    - :1303 `toBeVisible` expected _no expected value_ _(none)_
    - :1304 `toHaveText` expected `before` _(expression)_
    - :1305 `toHaveText` expected `notice` _(expression)_
    - :1306 `toHaveAttribute` expected `'data-verdict', 'recovered'` _(expression)_
    - :1307 `toHaveClass` expected `'affine-alarm'` _(literal)_
- `Affine edits before any result do not claim retirement` — demos/dead-sea-cipher/e2e/claims.spec.ts:1310
    - :1314 `expect` expected _no expected value_ _(none)_
    - :1315 `expect` expected _no expected value_ _(none)_
- `Affine ${preset} preset reports the computed match without a raw boolean` — demos/dead-sea-cipher/e2e/claims.spec.ts:1319
    - :1332 `toHaveAttribute` expected _no expected value_ _(none)_
    - :1336 `toContainText` expected _no expected value_ _(none)_
    - :1339 `toContainText` expected `/true|false/` _(regex)_
- `Affine count explains the identity and the unchanged Caesar convention` — demos/dead-sea-cipher/e2e/claims.spec.ts:1343
    - :1346 `toContainText` expected _no expected value_ _(none)_
- `Affine hidden regions paint no pixels before or after retirement` — demos/dead-sea-cipher/e2e/claims.spec.ts:1351
    - :1355 `expect` expected _no expected value_ _(none)_
- `Atbash measures zero coincidences and keeps Hebrew word boundaries through pointing` — demos/dead-sea-cipher/e2e/claims.spec.ts:1364
    - :1369 `toHaveText` expected `value` _(expression)_
    - :1370 `toHaveText` expected `value` _(expression)_
    - :1378 `toHaveText` expected `medial + marks + 'ש־' + final + marks` _(expression)_
    - :1381 `toHaveValue` expected `'BABEL'` _(literal)_
    - :1382 `toHaveValue` expected `'בבל'` _(literal)_
    - :1383 `toHaveText` expected `'ששך'` _(literal)_
- `coincidence displays distinguish an unavailable pair from a measured zero` — demos/dead-sea-cipher/e2e/claims.spec.ts:1386
    - :1390 `toHaveText` expected `'—'` _(literal)_
    - :1392 `toHaveText` expected `'0.0000'` _(literal)_
    - :1394 `toContainText` expected `'at least two letters'` _(literal)_
    - :1396 `toContainText` expected `'Plaintext IC 0.000000'` _(literal)_
    - :1400 `toHaveText` expected `'—'` _(literal)_
    - :1401 `toBeHidden` expected _no expected value_ _(none)_
    - :1403 `toHaveText` expected `'0.0000'` _(literal)_
    - :1404 `toBeVisible` expected _no expected value_ _(none)_
    - :1406 `toBeHidden` expected _no expected value_ _(none)_
- `ordinary OTP and AES-GCM preserve leading U+FEFF as message content` — demos/dead-sea-cipher/e2e/claims.spec.ts:1409
    - :1417 `toBe` expected `plaintext` _(expression)_
    - :1418 `expect` expected _no expected value_ _(none)_
    - :1424 `expect` expected _no expected value_ _(none)_
    - :1427 `expect` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `demos/dead-sea-cipher/mutation-evidence-challenge.json` (5001 bytes)
- `demos/dead-sea-cipher/scripts/check-challenge-mutation.mjs` (7959 bytes)
- `mutation-evidence-affine.json` (16082 bytes)
- `scripts/check-affine-mutations.mjs` (7061 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 8724 bytes):

```markdown
## What It Is

A browser-based cryptographic history demo that walks the full arc of cryptographic history — from Atbash (~600 BCE) through AES (FIPS 197, 2001 CE) in GCM mode (NIST SP 800-38D, 2007 CE). The Caesar panel also implements the affine cipher, including inverse checks, collisions, all 312 keys and known-letter recovery. The historical exercises show cipher weaknesses and the consequences of reusing a one-time pad. The final exercise shows authenticated decryption rejecting modified data. A Python Challenge lets students recover fresh affine keys and measure the exact-key success rate.
```

Full README: https://github.com/systemslibrarian/crypto-lab-dead-sea-cipher/blob/HEAD/README.md

---

## Enigma Forge

- **slug**: `crypto-lab-enigma-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-enigma-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-enigma-forge/
- **commit_sha**: `f09631ce0b5739b5a2381bc144a9ef5dca70195b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HISTORICAL | ATTACKS  ·  **level**: beginner  ·  **--accent**: #b5651d
- **MISSING FIELDS**: verification

**Name (H1)**: Enigma Forge  — _read from src/main.ts_

**Subtitle**: Enigma I · rotor · plugboard · reflector · crib + Bombe  — _read from src/main.ts_

**Description**: Trace a keystroke through the live rotor, plugboard, and reflector wiring, then test a crib against a bounded simulated-Bombe search for candidate settings.  — _read from src/main.ts_

**Why it matters**: Enigma’s theoretical keyspace did not remove exploitable structure or operator habits. Its fixed-point-free reflector made self-encryption impossible, giving crib searches a safe way to reject some wrong placements. A huge keyspace alone is not strength.  — _read from src/main.ts_

**Card copy**: A full mechanical Enigma with double-stepping rotors, plugboard and reflector, plus the Bombe's crib-based break, which exploits the flaw that no letter ever encrypts to itself.

**Chips**: Enigma · Rotors · Plugboard · Bombe

**Implements**: Enigma `src/break/bombe.ts:19`

**Attacks shown**: Differential cryptanalysis `README.md:74`, Frequency analysis `README.md:71`, Known-plaintext attack `src/ui/break-panel.ts:447`

**Comment-only (named in code comments, not executed)**: Pairing `src/enigma/machine.ts:256`

**References**: Vigenere cipher

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1080/0161-110291890731` — first seen README.md:129 (2×)
- `10.1080/0161-119591883773` — first seen README.md:136 (2×)
- `10.1080/0161-119791885779` — first seen README.md:130 (2×)
- `10.1080/0161-119991887793` — first seen README.md:134 (2×)
- `10.1080/01611194.2015.1028680` — first seen README.md:131 (3×)
- `10.1080/01611194.2016.1238423` — first seen README.md:135 (3×)
- `10.4064/am-16-4-543-559` — first seen README.md:132 (2×)
- `doi.org/10.1080/0161-110291890731` — first seen README.md:129 (2×)
- `doi.org/10.1080/0161-119591883773` — first seen README.md:136 (2×)
- `doi.org/10.1080/0161-119791885779` — first seen README.md:130 (2×)
- `doi.org/10.1080/0161-119991887793` — first seen README.md:134 (2×)
- `doi.org/10.1080/01611194.2015.1028680` — first seen README.md:131 (2×)
- `doi.org/10.1080/01611194.2016.1238423` — first seen README.md:135 (2×)
- `doi.org/10.4064/am-16-4-543-559` — first seen README.md:132 (2×)

**README — What Can Go Wrong**:

```text
- The reflector is fixed-point-free, so no letter ever encrypts to itself — a structural leak that crib placement exploits to reject impossible alignments.
- Predictable plaintext (stereotyped openings, weather reports) gives cribs that a Bombe-style search uses to eliminate rotor and plugboard settings.
- Operator procedure failures — reused message keys, lazy rotor choices, repeated indicators — historically shrank the effective keyspace far below its theoretical size.
- The large keyspace (~10²³) creates a false sense of security; exploitable structure, not brute force, is what broke it.
- It provides no authentication or integrity and no forward secrecy, so ciphertext can be altered undetectably.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `encrypts a typed message, and the same settings decrypt it (own inverse)` — e2e/claims.spec.ts:57
    - :63 `toHaveLength` expected `plain.length` _(expression)_
    - :64 `toBe` expected `plain` _(expression)_
    - :66 `toBe` expected `plain[i]` _(expression)_
    - :71 `toHaveText` expected `plain` _(expression)_
- `reproduces the published Enigma I vector, and the appendix agrees with the machine` — e2e/claims.spec.ts:74
    - :79 `toHaveText` expected `'BDZGO'` _(literal)_
    - :84 `toHaveText` expected `'BDZGO'` _(literal)_
    - :87 `toBe` expected `'BDZGO'` _(literal)_
    - :88 `toHaveLength` expected `5` _(literal)_
- `lampboard, rotor windows and signal path all describe the same keystroke` — e2e/claims.spec.ts:91
    - :98 `toHaveCount` expected `1` _(literal)_
    - :99 `toHaveText` expected `last` _(expression)_
    - :102 `toContainText` expected `'A → ${last}'` _(expression)_
    - :103 `toContainText` expected _no expected value_ _(none)_
    - :110 `expect` expected _no expected value_ _(none)_
    - :112 `toBe` expected `after![2]` _(expression)_
    - :115 `toContainText` expected `'⚙'` _(literal)_
- `the double-step demo reaches the documented ADU sequence` — e2e/claims.spec.ts:118
    - :124 `toHaveText` expected `'⚙ right advanced'` _(literal)_
    - :125 `toHaveText` expected `['V']` _(expression)_
    - :127 `toHaveText` expected `'⚙ turnover: middle and right advanced'` _(literal)_
    - :128 `toHaveText` expected `['E', 'W']` _(expression)_
    - :129 `toContainText` expected `'ADV → AEW'` _(literal)_
    - :131 `toHaveText` expected `'⚙ double-step! left, middle and right advanced'` _(literal)_
    - :132 `toHaveText` expected `['B', 'F', 'X']` _(expression)_
    - :133 `toHaveClass` expected `/alarm/` _(regex)_
    - :134 `toContainText` expected `'AEW → BFX'` _(literal)_
    - :135 `toContainText` expected `'double-step'` _(literal)_
    - :136 `toBe` expected `'BFX'` _(literal)_
    - :139 `toContainText` expected `'ADV → AEW → BFX → BFY'` _(literal)_
    - :141 `toHaveCount` expected `0` _(literal)_
    - :142 `expect` expected _no expected value_ _(none)_
- `an illegal machine setting is rejected and rolled back` — e2e/claims.spec.ts:145
    - :152 `toHaveText` expected `'Each rotor may be used only once (no duplicates).'` _(literal)_
    - :153 `toHaveValue` expected `before` _(expression)_
    - :157 `toHaveText` expected `''` _(literal)_
- `the empty-diagonal verdict matches the mapping the page actually rendered` — e2e/claims.spec.ts:164
    - :169 `toHaveLength` expected `26` _(literal)_
    - :178 `toHaveText` expected _no expected value_ _(none)_
    - :181 `toBe` expected `0` _(literal)_
    - :182 `toHaveClass` expected `/broken/` _(regex)_
    - :184 `toBe` expected `from` _(expression)_
    - :194 `toHaveText` expected `'1 pair(s): A↔M'` _(literal)_
- `crib placement: every surviving offset is exactly the self-map-free one` — e2e/claims.spec.ts:202
    - :220 `expect` expected _no expected value_ _(none)_
    - :221 `toBe` expected `expectedValid.length` _(expression)_
    - :222 `toBe` expected `total` _(expression)_
    - :224 `toHaveCount` expected `total` _(expression)_
    - :225 `toHaveCount` expected `expectedValid.length` _(expression)_
    - :226 `toHaveCount` expected `total - expectedValid.length` _(expression)_
    - :231 `toEqual` expected `expectedValid` _(expression)_
    - :237 `toBe` expected `rejected` _(expression)_
- `crib placement failure paths: empty, over-long, and fully eliminated` — e2e/claims.spec.ts:241
    - :246 `toHaveText` expected _no expected value_ _(none)_
    - :249 `toContainText` expected `'Select a surviving placement above'` _(literal)_
    - :250 `toBeDisabled` expected _no expected value_ _(none)_
    - :255 `toHaveText` expected _no expected value_ _(none)_
    - :258 `toBeDisabled` expected _no expected value_ _(none)_
    - :259 `toHaveCount` expected `0` _(literal)_
    - :264 `toContainText` expected `'0 of 2 offsets survive self-map rejection'` _(literal)_
    - :265 `toContainText` expected `'✗ all eliminated — the crib cannot occur here'` _(literal)_
    - :266 `toHaveCount` expected `0` _(literal)_
    - :267 `toHaveCount` expected `2` _(literal)_
    - :268 `toBeDisabled` expected _no expected value_ _(none)_
- `menu statistics are consistent with the menu edges the page drew` — e2e/claims.spec.ts:275
    - :282 `expect` expected _no expected value_ _(none)_
    - :287 `toHaveLength` expected `crib.length` _(expression)_
    - :288 `toBe` expected `crib` _(expression)_
    - :320 `toBe` expected `nodes.length` _(expression)_
    - :321 `toBe` expected `edges.length` _(expression)_
    - :322 `toBe` expected `loops` _(expression)_
    - :323 `toBe` expected `central` _(expression)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :330 `expect` expected _no expected value_ _(none)_
    - :331 `expect` expected _no expected value_ _(none)_
- `the menu coach grades a looped menu good and a loopless one bad` — e2e/claims.spec.ts:334
    - :338 `toHaveClass` expected `/good/` _(regex)_
    - :339 `toContainText` expected `'Strong menu'` _(literal)_
    - :340 `toContainText` expected `'${stats.get('loops')} loops'` _(expression)_
    - :346 `toBe` expected `0` _(literal)_
    - :347 `toHaveClass` expected `/bad/` _(regex)_
    - :348 `toContainText` expected `'Weak menu — no loops'` _(literal)_
    - :349 `toContainText` expected `'Expect many coincidental stops'` _(literal)_
- `the search-space estimate is the arithmetic it claims` — e2e/claims.spec.ts:356
    - :362 `toBe` expected `positions` _(expression)_
    - :363 `toHaveClass` expected `/warn/` _(regex)_
    - :366 `toBe` expected `60 * positions` _(expression)_
    - :367 `toHaveClass` expected `/warn/` _(regex)_
    - :368 `toContainText` expected `'consider the Cancel button'` _(literal)_
    - :372 `toBeVisible` expected _no expected value_ _(none)_
    - :374 `toBe` expected `positions * 26` _(expression)_
    - :375 `toContainText` expected `'searching rings multiplies the space fast'` _(literal)_
- `a successful Bombe run: counters partition the space and the stop verifies` — e2e/claims.spec.ts:378
    - :392 `toBe` expected `'AAA'` _(literal)_
    - :396 `expect` expected _no expected value_ _(none)_
    - :399 `toBe` expected `26 * 26 * 26` _(expression)_
    - :400 `expect` expected _no expected value_ _(none)_
    - :407 `toBe` expected `tested` _(expression)_
    - :408 `toBe` expected `stops` _(expression)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :412 `toHaveCount` expected `stops` _(expression)_
    - :414 `toHaveText` expected `'✓ verified'` _(literal)_
    - :415 `toHaveText` expected `'pos ${truth}'` _(expression)_
    - :423 `toHaveText` expected `cipher.slice(offset, offset + crib.length)` _(expression)_
    - :424 `toHaveText` expected `crib` _(expression)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :432 `expect` expected _no expected value_ _(none)_
- `a wrong placement reaches the no-stops failure state and says why` — e2e/claims.spec.ts:435
    - :443 `toHaveCount` expected `1` _(literal)_
    - :446 `toHaveClass` expected `/bad/` _(regex)_
    - :447 `expect` expected _no expected value_ _(none)_
    - :448 `toContainText` expected _no expected value_ _(none)_
    - :451 `toHaveCount` expected `0` _(literal)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :460 `toBe` expected `0` _(literal)_
- `a loopless menu surfaces many stops and admits it is under-constrained` — e2e/claims.spec.ts:463
    - :469 `toBe` expected `0` _(literal)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :482 `toBe` expected `stops` _(expression)_
    - :484 `toContainText` expected _no expected value_ _(none)_
    - :488 `toHaveCount` expected `24` _(literal)_
    - :489 `toHaveText` expected `'… and ${stops - 24} more.'` _(expression)_
- `a running search can be cancelled and the panel returns to a runnable state` — e2e/claims.spec.ts:492
    - :500 `toContainText` expected `'Searching 60 rotor order(s)'` _(literal)_
    - :501 `toBeVisible` expected _no expected value_ _(none)_
    - :502 `toBeDisabled` expected _no expected value_ _(none)_
    - :505 `toBeHidden` expected _no expected value_ _(none)_
    - :506 `toBeEnabled` expected _no expected value_ _(none)_
    - :507 `toHaveCount` expected `0` _(literal)_
- `loading a stop re-decrypts the crib, and the banner re-checks it against live output` — e2e/claims.spec.ts:514
    - :525 `toBeVisible` expected _no expected value_ _(none)_
    - :526 `toHaveClass` expected `/failed/` _(regex)_
    - :527 `toContainText` expected `'✓ Checked:'` _(literal)_
    - :528 `toContainText` expected `'re-decrypts offset 0 to “${crib}”'` _(expression)_
    - :529 `toContainText` expected `'start ${await currentStart(page)}'` _(expression)_
    - :531 `toContainText` expected `'${plugs} Stecker pair(s)'` _(expression)_
    - :535 `toBe` expected `crib` _(expression)_
    - :539 `toBe` expected `plaintext` _(expression)_
    - :540 `toContainText` expected `'letters outside the crib may read transposed'` _(literal)_
    - :545 `toHaveText` expected `plaintext` _(expression)_
    - :546 `toHaveClass` expected `/failed/` _(regex)_
- `the success verdict fails when the settings stop reproducing the crib` — e2e/claims.spec.ts:549
    - :558 `toContainText` expected `'✓ Checked:'` _(literal)_
    - :562 `toHaveClass` expected `/failed/` _(regex)_
    - :563 `toContainText` expected `'✗ Not verified:'` _(literal)_
    - :564 `toContainText` expected `'UKW-C'` _(literal)_
    - :565 `toContainText` expected _no expected value_ _(none)_
    - :570 `toBe` expected `crib` _(expression)_
    - :571 `toBe` expected `got` _(expression)_
    - :575 `toHaveClass` expected `/failed/` _(regex)_
    - :577 `toHaveClass` expected `/failed/` _(regex)_
    - :579 `toBe` expected `crib` _(expression)_
    - :580 `toBe` expected `got` _(expression)_
    - :586 `toBeHidden` expected _no expected value_ _(none)_
    - :590 `toHaveClass` expected `/failed/` _(regex)_
    - :591 `toHaveText` expected `'No pairs wired. Click a letter, then its partner.'` _(literal)_
    - :592 `toHaveText` expected `plaintext` _(expression)_
- `the guided step tracker only ticks steps that actually happened` — e2e/claims.spec.ts:599
    - :604 `toHaveCount` expected `6` _(literal)_
    - :605 `toHaveCount` expected `0` _(literal)_
    - :609 `toHaveCount` expected `4` _(literal)_
    - :610 `toHaveText` expected `'Run the Bombe'` _(literal)_
    - :613 `toHaveCount` expected `5` _(literal)_
    - :614 `toHaveText` expected `'Recover & check'` _(literal)_
    - :617 `toHaveCount` expected `6` _(literal)_
    - :620 `toHaveCount` expected `0` _(literal)_
    - :621 `toHaveText` expected `'—'` _(literal)_
    - :622 `toBeHidden` expected _no expected value_ _(none)_
- `a shared link reproduces the state it was copied from` — e2e/claims.spec.ts:625
    - :635 `expect` expected _no expected value_ _(none)_
    - :641 `toHaveText` expected `output` _(expression)_
    - :642 `toHaveText` expected `plugs` _(expression)_
    - :643 `toBe` expected `cipher` _(expression)_
- `an unparseable import is refused instead of silently loading` — e2e/claims.spec.ts:647
    - :656 `toHaveText` expected `'⚠ Not a valid scenario link or JSON.'` _(literal)_
    - :657 `toBeVisible` expected _no expected value_ _(none)_
    - :658 `toHaveText` expected `before` _(expression)_
- `the ciphertext handed to the break panel is the machine output verbatim` — e2e/claims.spec.ts:661
    - :666 `toBe` expected `output` _(expression)_
    - :668 `expect` expected _no expected value_ _(none)_
    - :669 `toContainText` expected `'offsets survive self-map rejection'` _(literal)_
- `nothing marked hidden is painted` — e2e/claims.spec.ts:682
    - :686 `expect` expected _no expected value_ _(none)_
    - :700 `toEqual` expected `[]` _(expression)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (4725 bytes)
- `scripts/check-challenge-mutations.mjs` (8538 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14423 bytes):

```markdown
## What It Is

Enigma Forge is a faithful, in-browser simulation of the **Wehrmacht Enigma I**
(3-rotor) cipher machine, paired with a classroom simulation of the British Bombe’s use of a **crib** (a proposed plaintext passage). The cipher is a symmetric, electromechanical polyalphabetic
substitution: a signal passes through the plugboard (Steckerbrett), three rotors
(chosen from I–V, with ring settings and start positions), a reflector (UKW-B or
UKW-C), back through the rotors, and out the plugboard — the right rotor advances before each letter is enciphered. The middle and left rotors advance at turnover. To decrypt, restore the original starting positions and use the same rotor order, rings, reflector and plugboard. It is **not**
secure by any modern standard: a structural flaw (no letter ever encrypts to
itself) helps rule out settings that contradict a crib.

The final **Challenge** asks students to write `recover(oracle) -> bytes` in Python: find the secret
start position of the three rotors from a ciphertext and an 18-letter crib, when every other setting is
public. See [Challenge: recover the rotor start position](#challenge-recover-the-rotor-start-position).
```

Full README: https://github.com/systemslibrarian/crypto-lab-enigma-forge/blob/HEAD/README.md

---

## Vigenère Break

- **slug**: `crypto-lab-vigenere-break`
- **repo**: https://github.com/systemslibrarian/crypto-lab-vigenere-break
- **live**: https://systemslibrarian.github.io/crypto-lab-vigenere-break/
- **commit_sha**: `955b0c0ea029a0ca05bca741e3071ba59fc8e21d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HISTORICAL | ATTACKS  ·  **level**: beginner  ·  **--accent**: #7e57c2
- **MISSING FIELDS**: verification

**Name (H1)**: Vigenère Break  — _read from src/main.ts_

**Subtitle**: Polyalphabetic cipher · Kasiski · Index of Coincidence  — _read from src/main.ts_

**Description**: Encrypt with a repeating key, then break a ciphertext live — Kasiski spacing recovers the key length, the index of coincidence confirms it, and per-column chi-squared frequency analysis pulls out each key letter.  — _read from src/main.ts_

**Why it matters**: A short repeating keyword gives different letters different shifts, yet each position in the cycle still follows the same shift. The lesson shows what that repetition reveals.  — _read from src/main.ts_

**Card copy**: Encrypt with repeating-key Vigenère, then use Kasiski, coincidence counts and letter-frequency scores to propose keys. Check a claimed break against the real answer; a high English score alone can be wrong.

**Chips**: Vigenère · Kasiski Examination · Index of Coincidence · Frequency Analysis

**Implements**: Vigenere cipher `src/samples/index.ts:6`

**Attacks shown**: Frequency analysis `src/main.ts:24`, Key recovery `src/student-challenge.ts:204`

**Comment-only (named in code comments, not executed)**: Caesar cipher `src/samples/index.ts:68`, One-time pad `src/vigenere/key-challenge.ts:21`

**References**: AES, AES-GCM, Caesar cipher, ChaCha20, ChaCha20-Poly1305, Enigma, One-time pad, Poly1305, SHA-256, Substitution cipher

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:63 (2×)
- `10.1080/0161-119491882928` — first seen README.md:62 (2×)
- `10.1080/01611190600803819` — first seen README.md:61 (2×)
- `10.1080/01611190802336097` — first seen README.md:66 (2×)
- `10.1080/01611194.2023.2275583` — first seen README.md:65 (2×)
- `10.17487/RFC4949` — first seen README.md:68 (2×)
- `10.17487/RFC8439` — first seen README.md:69 (2×)
- `10.3384/ecp2020171007` — first seen README.md:59 (2×)
- `doi.org/10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:25 (4×)
- `doi.org/10.1080/0161-119491882928` — first seen README.md:62 (2×)
- `doi.org/10.1080/01611190600803819` — first seen README.md:61 (3×)
- `doi.org/10.1080/01611190802336097` — first seen README.md:66 (2×)
- `doi.org/10.1080/01611194.2023.2275583` — first seen README.md:65 (3×)
- `doi.org/10.17487/RFC4949` — first seen README.md:68 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:69 (2×)
- `doi.org/10.3384/ecp2020171007` — first seen README.md:59 (2×)
- `RFC 4949` — first seen README.md:25 (4×)
- `RFC 8439` — first seen README.md:10 (3×)
- `rfc4949` — first seen README.md:25 (2×)
- `rfc8439` — first seen README.md:10 (1×)

**README — What Can Go Wrong**:

```text
- Too little ciphertext defeats the break: Kasiski needs repeated factors and the index of coincidence and per-column chi-squared analysis need enough letters per column to be statistically meaningful.
- A wrong candidate period can mix unrelated key positions, while a multiple of the true period can still leave language-shaped columns. Either case can make a simple first-threshold solver choose plausible-but-wrong shifts.
- Frequency analysis assumes a known plaintext language; text that is not standard English (or a different alphabet entirely) shifts the expected distribution and misleads the solver.
- Sparse columns can make this statistical solver inconclusive without making a ciphertext secure. The bundled long-key sample uses a predictable English phrase shorter than the message, so the key repeats. Key length and non-reuse alone do not imply a one-time pad or perfect secrecy; see the independent random-key conditions in [RFC 4949](https://www.rfc-editor.org/rfc/rfc4949#section-4) and [Shannon (1949)](https://doi.org/10.1002/j.1538-7305.1949.tb00928.x).
- A wrong key can produce an English-like candidate. For example, a long English passage encrypted under `LEMON` can still score about 0.686 on this demo's heuristic when decrypted under `MEMON`; the bundle's answer check prevents that from being called verified. For custom text, compare against independent evidence yourself.
- Reusing the same keyword across many messages multiplies the exposed material and makes recovery easier, the historical reason Vigenère eventually fell.
```

**Claims tested** (e2e/claims.spec.ts, 37 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:87
    - :87 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:115
    - :115 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:116
    - :116 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:121
    - :121 `toHaveURL` expected `new RegExp('s=${id}')` _(expression)_
- `Cipher panel` — e2e/claims.spec.ts:150
- `ciphertext equals an independent Vigenere encryption of the shown input and key` — e2e/claims.spec.ts:151
    - :158 `toBe` expected `encryptLetters(plain, key)` _(expression)_
    - :160 `toBe` expected `normalize(plain)` _(expression)_
    - :162 `toBe` expected `plain.length` _(expression)_
- `the alignment strip shows the key repeating under the message, position by position` — e2e/claims.spec.ts:165
    - :181 `toBe` expected `letters.length` _(expression)_
    - :184 `toBe` expected `letters[i]` _(expression)_
    - :186 `toBe` expected `normKey[i % normKey.length]` _(expression)_
    - :187 `toBe` expected `normKey.charCodeAt(i % normKey.length) - A` _(expression)_
    - :189 `toBe` expected `String.fromCharCode(A + ((cell.in.charCodeAt(0) - A + cell.shift) % 26))` _(expression)_
- `the character/letter counter matches the text actually in the box` — e2e/claims.spec.ts:193
    - :199 `toBe` expected `text.length` _(expression)_
    - :200 `toBe` expected `normalize(text).length` _(expression)_
- `counts and alignment follow the current 26-letter cipher input` — e2e/claims.spec.ts:203
    - :211 `toHaveText` expected `'Bß📚C'` _(literal)_
    - :212 `toHaveText` expected `'4 characters · 2 letters processed'` _(literal)_
    - :213 `toHaveCount` expected `2` _(literal)_
    - :215 `toHaveText` expected `'B'` _(literal)_
    - :218 `expect` expected _no expected value_ _(none)_
    - :219 `toHaveCount` expected `0` _(literal)_
    - :220 `toBe` expected `text` _(expression)_
    - :224 `toHaveText` expected `'1 character · 0 letters processed'` _(literal)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :226 `toHaveCount` expected `0` _(literal)_
- `decrypt direction inverts encrypt: ciphertext under the same key returns the plaintext` — e2e/claims.spec.ts:229
    - :237 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :241 `toBe` expected `normalize(plain)` _(expression)_
    - :242 `toBe` expected `decryptLetters(ct, key)` _(expression)_
- `a non-letter keyword is refused with a reason, and no output is faked` — e2e/claims.spec.ts:245
    - :249 `toHaveText` expected `/letters A.Z only/i` _(regex)_
    - :251 `toHaveCount` expected `0` _(literal)_
- `Break workbench: the exploit lands (Declaration / ideal case)` — e2e/claims.spec.ts:259
- `re-encrypting the recovered plaintext under the recovered key reproduces the ciphertext` — e2e/claims.spec.ts:260
    - :266 `toMatch` expected `/^[A-Z]+$/` _(regex)_
    - :269 `toBe` expected `normalize(ct)` _(expression)_
    - :270 `toBe` expected `normalize(plaintext)` _(expression)_
- `the recovered plaintext is real English, not just self-consistent` — e2e/claims.spec.ts:273
    - :277 `expect` expected _no expected value_ _(none)_
    - :280 `expect` expected _no expected value_ _(none)_
- `the recovered key length equals the index-of-coincidence peak the chart marks` — e2e/claims.spec.ts:283
    - :290 `toEqual` expected `[key.length]` _(expression)_
    - :292 `toBe` expected `key.length` _(expression)_
    - :293 `toBe` expected `true` _(expression)_
    - :295 `toContainText` expected _no expected value_ _(none)_
    - :299 `toContainText` expected `'(length ${key.length})'` _(expression)_
- `every IoC number on the chart is the real index of coincidence of that period` — e2e/claims.spec.ts:302
    - :306 `expect` expected _no expected value_ _(none)_
    - :308 `toBeCloseTo` expected `averageIocForPeriod(letters, row.period), 4` _(expression)_
- `the peak is a real spike: English-like at the key length, near-random at its neighbours` — e2e/claims.spec.ts:312
    - :318 `expect` expected _no expected value_ _(none)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :321 `expect` expected _no expected value_ _(none)_
- `each column key letter is the argmin of the chi-squared profile the page prints` — e2e/claims.spec.ts:325
    - :330 `toHaveCount` expected `key.length` _(expression)_
    - :344 `toHaveLength` expected `26` _(literal)_
    - :348 `toBeCloseTo` expected `chiSquaredForShift(column, shift), 0` _(expression)_
    - :352 `toBe` expected `String.fromCharCode(A + argmin)` _(expression)_
    - :353 `toBe` expected `String.fromCharCode(A + argmin)` _(expression)_
- `bundled answer verification agrees with the independent plaintext and key` — e2e/claims.spec.ts:357
    - :359 `toContainText` expected `/both the known key and plaintext/` _(regex)_
    - :362 `toBe` expected `'LEMON'` _(literal)_
    - :363 `toBe` expected `decryptLetters(normalize(await ciphertextOf(page)), 'LEMON')` _(expression)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :370 `expect` expected _no expected value_ _(none)_
    - :372 `toHaveCount` expected `4` _(literal)_
    - :373 `toHaveCount` expected `0` _(literal)_
- `revealing the true key confirms the recovery against the answer key` — e2e/claims.spec.ts:376
    - :381 `toContainText` expected `'True key: ${key}.'` _(expression)_
    - :382 `toContainText` expected `'Your candidate key and plaintext match the bundled answer.'` _(literal)_
- `the ciphertext counters describe the ciphertext actually in the box` — e2e/claims.spec.ts:385
    - :390 `toBe` expected `ct.length` _(expression)_
    - :391 `toBe` expected `normalize(ct).length` _(expression)_
    - :392 `toBe` expected `Math.max(0, ct.length - normalize(ct).length - (ct.match(/\s/g)?.length ?? 0))` _(expression)_
    - :394 `expect` expected _no expected value_ _(none)_
    - :395 `toHaveText` expected `''` _(literal)_
- `the solver transcript narrates its candidate without claiming verification` — e2e/claims.spec.ts:398
    - :403 `toContainText` expected `'plausible candidate only', { timeout: 20000 }` _(expression)_
    - :405 `expect` expected _no expected value_ _(none)_
    - :406 `expect` expected _no expected value_ _(none)_
    - :408 `expect` expected _no expected value_ _(none)_
- `Failure and honest-refusal paths` — e2e/claims.spec.ts:417
- `too-short ciphertext: refuses to fabricate a key and says how short it is` — e2e/claims.spec.ts:418
    - :423 `expect` expected _no expected value_ _(none)_
    - :425 `toHaveCount` expected `0` _(literal)_
    - :426 `toHaveCount` expected `0` _(literal)_
    - :428 `toContainText` expected _no expected value_ _(none)_
    - :431 `toContainText` expected `/below the ~50 needed/` _(regex)_
    - :433 `toHaveClass` expected `/fail/` _(regex)_
    - :434 `toHaveCount` expected `0` _(literal)_
- `long predictable key: no English-like period is flagged when the verdict says there is none` — e2e/claims.spec.ts:437
    - :442 `toBeVisible` expected _no expected value_ _(none)_
    - :446 `toEqual` expected `[]` _(expression)_
    - :447 `expect` expected _no expected value_ _(none)_
    - :451 `expect` expected _no expected value_ _(none)_
    - :452 `toContainText` expected `/inconclusive/` _(regex)_
    - :453 `toHaveCount` expected `0` _(literal)_
    - :454 `toContainText` expected `'predictable'` _(literal)_
    - :455 `toContainText` expected `'effectively unbreakable'` _(literal)_
- `non-English plaintext: bundled answer verifies even though English-quality fails` — e2e/claims.spec.ts:458
    - :466 `toBe` expected `normalize(ct)` _(expression)_
    - :469 `toContainText` expected _no expected value_ _(none)_
    - :472 `toHaveCount` expected `1` _(literal)_
    - :473 `toContainText` expected `/Verified against the bundled answer/` _(regex)_
    - :474 `toHaveClass` expected `/done/` _(regex)_
- `a wrong key-length hypothesis produces garbage and the page says so` — e2e/claims.spec.ts:477
    - :483 `toHaveText` expected `new RegExp('^[A-Z]{${wrongLength}}$')` _(expression)_
    - :484 `toHaveCount` expected `wrongLength` _(expression)_
    - :490 `toBe` expected `normalize(ct)` _(expression)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :493 `toHaveCount` expected `0` _(literal)_
    - :494 `toContainText` expected _no expected value_ _(none)_
    - :498 `toContainText` expected `'high'` _(literal)_
    - :501 `toContainText` expected _no expected value_ _(none)_
- `tampering with a single column shift breaks the key and is labelled as manual` — e2e/claims.spec.ts:506
    - :515 `toBe` expected `String.fromCharCode(A + wrongShift)` _(expression)_
    - :516 `toBe` expected `trueKey.slice(1)` _(expression)_
    - :518 `toHaveText` expected `/manual/` _(regex)_
    - :519 `toHaveClass` expected `/overridden/` _(regex)_
    - :522 `toBe` expected `normalize(await ciphertextOf(page))` _(expression)_
    - :523 `expect` expected _no expected value_ _(none)_
    - :525 `toContainText` expected `'Your candidate does not match the bundled answer yet'` _(literal)_
    - :529 `toHaveText` expected `trueKey` _(expression)_
    - :530 `toHaveCount` expected `0` _(literal)_
- `custom short ciphertext warns before it fails, with the real letter count` — e2e/claims.spec.ts:533
    - :536 `toHaveText` expected `'13 characters · 12 letters (analysed) · 0 other non-space characters'` _(literal)_
    - :537 `toHaveText` expected `/Only 12 letters/` _(regex)_
    - :538 `toHaveCount` expected `0` _(literal)_
    - :539 `toContainText` expected `'only 12 letters'` _(literal)_
- `mostly-punctuation input is called out rather than silently analysed` — e2e/claims.spec.ts:542
    - :546 `toHaveText` expected _no expected value_ _(none)_
    - :550 `toEqual` expected `[junk.length, 2]` _(expression)_
- `clearing the ciphertext leaves no recovered key behind` — e2e/claims.spec.ts:553
    - :556 `toHaveValue` expected `''` _(literal)_
    - :557 `toHaveCount` expected `0` _(literal)_
    - :558 `toHaveCount` expected `0` _(literal)_
- `Challenge mode` — e2e/claims.spec.ts:566
- `the key is hidden until submitted, and the counters track what you set` — e2e/claims.spec.ts:567
    - :572 `toHaveCount` expected `0` _(literal)_
    - :574 `toEqual` expected `new Array(keyLength).fill('?')` _(expression)_
    - :576 `toHaveText` expected _no expected value_ _(none)_
    - :579 `toContainText` expected `'Columns set: 0/${keyLength} · hints used: 0'` _(expression)_
    - :582 `toHaveText` expected `'?'` _(literal)_
    - :583 `toContainText` expected `'Columns set: 1/${keyLength} · hints used: 1'` _(expression)_
- `solving every column by hand with no hints scores a perfect 100` — e2e/claims.spec.ts:586
    - :595 `toContainText` expected `'Columns set: ${key.length}/${key.length} · hints used: 0'` _(expression)_
    - :598 `toHaveText` expected `key` _(expression)_
    - :600 `toContainText` expected `'Score 100/100 (A)'` _(literal)_
    - :601 `toContainText` expected `'${key.length} columns · 0 hint(s) · ${key.length} manual solve(s)'` _(expression)_
    - :602 `toContainText` expected `'Verified: key and plaintext match the bundled answer.'` _(literal)_
- `wrong manual key cannot pass challenge despite a plausible decryption` — e2e/claims.spec.ts:605
    - :612 `toHaveText` expected `'MEMON'` _(literal)_
    - :613 `toContainText` expected `'Score 0/100'` _(literal)_
    - :614 `toContainText` expected `'Not verified against the bundled answer'` _(literal)_
    - :615 `toHaveClass` expected `/active/` _(regex)_
- `hints are charged at 12 points each, exactly as the score claims` — e2e/claims.spec.ts:618
    - :635 `toContainText` expected `'Score ${expected}/100'` _(expression)_
    - :636 `toContainText` expected `'${hints} hint(s) · ${key.length - hints} manual solve(s)'` _(expression)_
    - :637 `toHaveText` expected `key` _(expression)_
- `the URL hash round-trips the ciphertext, hypothesis and overrides` — e2e/claims.spec.ts:645
    - :653 `expect` expected _no expected value_ _(none)_
    - :654 `expect` expected _no expected value_ _(none)_
    - :655 `expect` expected _no expected value_ _(none)_
    - :658 `toHaveText` expected `'A' + key.slice(1)` _(expression)_
    - :659 `toHaveText` expected `/manual/` _(regex)_
    - :660 `toHaveValue` expected `'holmes'` _(literal)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (21354 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15573 bytes):

```markdown
## What It Is

The **Vigenère cipher** is a polyalphabetic substitution cipher: each plaintext letter is shifted by the corresponding letter of a repeating keyword, i.e. `c_i = (p_i + k_(i mod L)) mod 26`. The keyword supplies `L` shift positions. Letters in the keyword can repeat: `MAMA` has four positions, two distinct shifts, and a repeating period of two. Only A–Z and a–z consume a shift in this exhibit, and processed letters appear uppercase in both directions. Other characters pass through unchanged. The workbench saves custom ciphertext and settings in the URL fragment, which may be included when you share the link. It is a **symmetric** scheme: the same short keyword both encrypts and decrypts, and it is **not** secure by modern standards. This demo implements the cipher *and* its classical break — **Kasiski examination**, the **index of coincidence**, and per-column **chi-squared frequency analysis** — to propose a key from ciphertext alone. The workbench verifies a candidate only when both its key and plaintext match a bundled known answer. A long predictable key is not a one-time pad: an OTP needs an independent, uniformly random, secret key of at least the message length, used only once.
```

Full README: https://github.com/systemslibrarian/crypto-lab-vigenere-break/blob/HEAD/README.md

---
