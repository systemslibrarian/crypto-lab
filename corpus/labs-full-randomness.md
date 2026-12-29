# Crypto Lab audit corpus — RANDOMNESS

Generated 2026-12-29T22:27:46.771Z from 11 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## DRBG Arena

- **slug**: `crypto-lab-drbg-arena`
- **repo**: https://github.com/systemslibrarian/crypto-lab-drbg-arena
- **live**: https://systemslibrarian.github.io/crypto-lab-drbg-arena/
- **commit_sha**: `75602b0b14727e492ce35ea379fb85ae7f9e6e2d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS  ·  **level**: advanced  ·  **--accent**: var(--green-clean)
- **MISSING FIELDS**: claims, verification

**Name (H1)**: DRBG Arena  — _read from src/main.ts_

**Subtitle**: HMAC · CTR · Hash_DRBG · NIST SP 800-90A  — _read from src/main.ts_

**Description**: Seed each of the three NIST-approved DRBGs and watch a high-entropy seed expand through the seed → state → output → reseed lifecycle into a deterministic pseudorandom stream.  — _read from src/main.ts_

**Why it matters**: Keys, nonces, and IVs are only as safe as the generator behind them. A state leak must not expose the output that came before it, and only a reseed from fresh entropy protects the output that comes after. Passing statistical tests proves nothing — Dual_EC looked random too.  — _read from src/main.ts_

**Card copy**: Look inside NIST's three random-bit generators (HMAC, CTR and Hash DRBG): their state and reseeding. Statistical tests can show output looks random; they cannot show the seed was fresh or carried the entropy claimed.

**Chips**: HMAC_DRBG · CTR_DRBG · Hash_DRBG · NIST SP 800-90A

**Implements**: AES `src/crypto/utils.ts:56`, AES-CBC `src/crypto/utils.ts:62`, CTR-DRBG `src/crypto/ctr-drbg.ts:25`, HMAC `src/crypto/hmac-drbg.ts:20`, HMAC-DRBG `src/crypto/hmac-drbg.ts:20`, SHA-256 `src/crypto/utils.ts:38`, SHA-512 `src/crypto/utils.ts:43`

**Attacks shown**: Discrete log `src/ui/exhibit5.ts:177`

**Comment-only (named in code comments, not executed)**: AES-CTR `src/crypto/ctr-no-update.ts:18`, SHA-384 `src/crypto/hash-drbg.ts:27`

**References**: Argon2, ECDSA, HKDF, PBKDF2, scrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1002/j.1538-7305.1948.tb01338.x` — first seen README.md:132 (2×)
- `10.1007/3-540-69710-1_12` — first seen README.md:125 (2×)
- `10.1007/978-3-030-17656-3_6.` — first seen README.md:127 (2×)
- `10.1109/sp40000.2020.00046` — first seen README.md:128 (2×)
- `10.1145/1609956.1609966` — first seen README.md:126 (2×)
- `10.6028/NIST.SP.800-90Ar1` — first seen README.md:129 (3×)
- `10.6028/NIST.SP.800-90B` — first seen README.md:130 (2×)
- `doi.org/10.1002/j.1538-7305.1948.tb01338.x` — first seen README.md:132 (2×)
- `doi.org/10.1007/3-540-69710-1_12` — first seen README.md:125 (2×)
- `doi.org/10.1109/sp40000.2020.00046` — first seen README.md:128 (2×)
- `doi.org/10.1145/1609956.1609966` — first seen README.md:126 (2×)
- `doi.org/10.6028/NIST.SP.800-90Ar1` — first seen README.md:129 (2×)
- `doi.org/10.6028/NIST.SP.800-90B` — first seen README.md:130 (2×)
- `ePrint 2018/349` — first seen README.md:5 (1×)
- `eprint.iacr.org/2017/336` — first seen README.md:131 (2×)
- `eprint.iacr.org/2018/349` — first seen README.md:9 (4×)
- `EUROCRYPT 2019` — first seen README.md:127 (2×)
- `FIPS 140-2` — first seen README.md:50 (1×)
- `NIST SP 800-22` — first seen README.md:31 (2×)
- `NIST SP 800-22 Rev. 1a` — first seen README.md:43 (1×)
- `NIST SP 800-90A` — first seen README.md:5 (10×)
- `NIST SP 800-90A Rev 1` — first seen src/crypto/ctr-drbg.ts:2 (4×)
- `NIST SP 800-90A Rev. 1` — first seen README.md:7 (2×)
- `RFC 6979` — first seen src/ui/exhibit2.ts:180 (1×)
- `SP 800-22` — first seen src/stats/nist-tests.ts:66 (3×)
- `SP 800-90A` — first seen README.md:14 (22×)
- `SP 800-90A Rev. 1` — first seen README.md:5 (5×)
- `SP 800-90A Rev.1` — first seen src/crypto/hash-drbg.ts:172 (1×)
- `SP 800-90B` — first seen README.md:31 (1×)
- `SP 800-90C` — first seen README.md:107 (7×)

**README — What Can Go Wrong**:

```text
- **Insufficient entropy at seeding.** A DRBG is only as strong as its seed; seeding from a low-entropy or predictable source makes all output predictable regardless of the algorithm.
- **No reseeding or prediction resistance.** Generating indefinitely from one seed without reseeding means a future state compromise can expose subsequent output; SP 800-90A defines reseed limits for a reason.
- **State compromise and backtracking.** If the internal state leaks, an implementation without proper backtracking resistance can let an attacker reconstruct previously generated values.
- **Choosing a non-CSPRNG.** Using `Math.random()` or other statistical (non-cryptographic) generators for keys, nonces, or IVs defeats the entire scheme.
- **Trusting statistical tests for security.** A fixed or public seed can produce statistically plausible output. Repeating it reproduces the stream and its test scores; these tests do not establish seed freshness, secrecy, unpredictability, or absence of a backdoor. [NIST SP 800-22 Rev. 1a (2010)](https://csrc.nist.gov/pubs/sp/800/22/r1/upd1/final) explicitly says statistical testing cannot replace cryptanalysis. Exhibit 5’s Dual_EC row remains an OS-randomness stand-in, not an implementation of Dual_EC.
- **Ignoring batching and side channels.** The state-theft exhibit and Challenge use separate 32-byte requests. Large-request batching and implementation leakage can create other state-exposure boundaries and need separate review.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (2 file(s)):

- `challenge-mutation-evidence.json` (7664 bytes)
- `scripts/challenge-mutations.mjs` (8578 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22530 bytes):

```markdown
## What It Is

DRBG Arena demonstrates the three NIST SP 800-90A approved Deterministic Random Bit Generators: HMAC_DRBG, CTR_DRBG, and Hash_DRBG. Each construction takes entropy from a true random source and produces a cryptographically secure pseudorandom output stream. This demo is the correct-case companion to [Corrupted Oracle](https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/), which shows what happens when a DRBG is intentionally backdoored (Dual_EC_DRBG). The security model is symmetric: all output is deterministically derived from the seed and computationally indistinguishable from true randomness. SP 800-90A Rev. 1 §8.8 states that "[a]ll DRBG mechanisms in this Recommendation have been designed to provide backtracking resistance". Prediction resistance is conditional. The same section states it "can be provided only by ensuring that a DRBG is effectively reseeded with fresh entropy between producing output for consecutive DRBG requests." So a state compromise does not let an attacker recover earlier output, while later output stays exposed until such a reseed happens. Woodage and Shumow (ePrint 2018/349, §7.1) show that HMAC_DRBG called without additional input does not meet the formal forward-security definition. A stolen post-request state confirms a guess for the request’s final full output block without recovering it. Supplying additional input removes this check. Exhibit 6 measures both modes. The Python Challenge lets students reproduce the next HMAC_DRBG output from copied state, then run the same program against a hidden fresh-entropy reseed.

**Standards reviewed 15 November 2026:** the paragraph above was checked against [NIST SP 800-90A Rev. 1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90Ar1.pdf), §8.8 "Prediction Resistance and Backtracking Resistance".

**Standards/research reviewed 18 November 2026:** [NIST SP 800-90A Rev. 1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-90Ar1.pdf), §10.1.2.2 and §10.1.2.5, and [Woodage and Shumow](https://eprint.iacr.org/2018/349), §7.1.
```

Full README: https://github.com/systemslibrarian/crypto-lab-drbg-arena/blob/HEAD/README.md

---

## VRF Gate

- **slug**: `crypto-lab-vrf-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-vrf-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-vrf-gate/
- **commit_sha**: `9cea0fa07b76d1185a26bfdd7c3afe7ecfb8255d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS  ·  **level**: advanced  ·  **--accent**: var(--cyan)
- **MISSING FIELDS**: verification

**Name (H1)**: VRF + VDF  — _read from src/main.ts_

**Subtitle**: ECVRF · RFC 9381 · Wesolowski VDF  — _read from src/main.ts_

**Description**: Compute and publicly verify a keyed VRF output, then see how withholding changes a toy beacon. Its VDF illustrates a delay construction. Its public factors leave both outcomes predictable before the reveal deadline.  — _read from src/main.ts_

**Why it matters**: Blockchains pick leaders and lotteries from public randomness, so any predictable or grindable bias is money on the table. VRFs make randomness verifiable and unique to one key; VDFs are meant to delay it past the point where an attacker can preview and rig the outcome.  — _read from src/main.ts_

**Card copy**: Make randomness anyone can verify: an ECVRF proof, a VDF built on repeated squaring, and a simulated beacon where the last participant can hold back. The toy VDF enforces no delay.

**Chips**: ECVRF P-256 · Wesolowski VDF · RANDAO · RFC 9381

**Implements**: EC point arithmetic `src/utils/p256.ts:63`, ECDH `src/ecvrf.ts:272`, HMAC `src/ecvrf.ts:92`, Miller–Rabin `src/vdf.ts:77`, P-256 `src/ecvrf.ts:272`, SHA-256 `src/beacon.ts:23`

**Attacks shown**: Factoring `src/main.ts:589`

**Comment-only (named in code comments, not executed)**: Fiat-Shamir `src/main.ts:62`, RSA `src/vdf.ts:26`

**References**: ECDSA, Hash-to-curve, RSA, Shamir secret sharing, Shor's algorithm

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/s00145-020-09364-x` — first seen README.md:128 (2×)
- `10.1109/sffcs.1999.814584` — first seen README.md:123 (2×)
- `10.1109/SP46215.2023.10179419` — first seen README.md:129 (2×)
- `10.1145/3719027.3744852` — first seen README.md:130 (2×)
- `10.17487/RFC6979` — first seen README.md:125 (2×)
- `10.17487/RFC9381` — first seen README.md:124 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:127 (2×)
- `10.6028/NIST.SP.800-186` — first seen README.md:126 (2×)
- `doi.org/10.1007/978-3-319-96884-1_25` — first seen src/student-challenge.ts:33 (1×)
- `doi.org/10.1007/s00145-020-09364-x` — first seen README.md:128 (2×)
- `doi.org/10.1109/sffcs.1999.814584` — first seen README.md:123 (2×)
- `doi.org/10.1109/SP46215.2023.10179419` — first seen README.md:129 (2×)
- `doi.org/10.1145/3719027.3744852` — first seen README.md:130 (2×)
- `doi.org/10.17487/RFC6979` — first seen README.md:125 (2×)
- `doi.org/10.17487/RFC9381` — first seen README.md:124 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:127 (2×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:126 (2×)
- `FIPS 180-4` — first seen README.md:127 (2×)
- `FIPS 186-4` — first seen src/main.ts:793 (3×)
- `NIST SP 800-186` — first seen README.md:126 (2×)
- `RFC 6979` — first seen README.md:7 (10×)
- `RFC 9381` — first seen README.md:7 (38×)
- `RFC6979` — first seen src/ecvrf.ts:170 (2×)
- `rfc9381` — first seen README.md:7 (4×)

**README — What Can Go Wrong**:

```text
- A VRF needs a unique, secret-derived nonce; a biased or reused nonce in the `s = k + c·x` response can leak the secret key, the same class of failure that breaks ECDSA.
- Hash-to-curve must be implemented carefully (try-and-increment, correct ciphersuite tag); a flawed mapping can bias outputs or break verifier interoperability.
- The toy Wesolowski VDF offers no delay guarantee whatsoever, and the reason is the factorisation rather than the size: `N` is the product of two famous published primes, so `λ(N)` is public and the whole sequential computation collapses to two short modular exponentiations. A production VDF needs a modulus whose order nobody knows — a 2048-bit RSA modulus from a trusted ceremony, or a class group.
- VDF security assumes inherently sequential computation; specialized or parallel hardware can shrink the intended delay below the protocol's assumptions.
- In commit-reveal beacons the last participant to reveal can choose to withhold and bias the result — the "last-revealer" problem. A sufficient delay can limit early prediction within the reveal window. The ability to withhold remains.
```

**Claims tested** (e2e/claims.spec.ts, 45 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:28
    - :28 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `toHaveText` expected `'—'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:36
    - :36 `toHaveText` expected `'loading...'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:37
    - :37 `toHaveText` expected `'—'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:38
    - :38 `toContainText` expected `'run 1:'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:78
    - :78 `toContainText` expected `'α = "${alpha}"'` _(expression)_
- `the proof, the beta and the "see the math" panel all describe one run` — e2e/claims.spec.ts:100
    - :116 `toBe` expected `beta` _(expression)_
    - :117 `toBe` expected `proof.gamma` _(expression)_
    - :118 `toBe` expected `proof.c` _(expression)_
    - :119 `toBe` expected `proof.s` _(expression)_
    - :122 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :123 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :124 `toMatch` expected `/^0[23][0-9a-f]{64}$/` _(regex)_
    - :125 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :128 `toMatch` expected `/valid point found at counter \d+/` _(regex)_
- `the verifier pane is handed exactly what the producer computed` — e2e/claims.spec.ts:131
    - :138 `toBe` expected `await value(page, '#vrf-alpha')` _(expression)_
    - :139 `toBe` expected `await text(page, '#vrf-beta')` _(expression)_
    - :140 `toBe` expected `await text(page, '#vrf-proof')` _(expression)_
- `the same alpha recomputes to byte-identical beta and proof` — e2e/claims.spec.ts:143
    - :153 `toBe` expected `first.beta` _(expression)_
    - :156 `toBe` expected `other` _(expression)_
    - :157 `toHaveText` expected `'—'` _(literal)_
- `the uniqueness card compares all 32 bytes and re-verifies each proof` — e2e/claims.spec.ts:160
    - :169 `toContainText` expected `'run 5:'` _(literal)_
    - :173 `toHaveLength` expected `5` _(literal)_
    - :175 `toEqual` expected `new Set([shortHex(beta)])` _(expression)_
    - :177 `expect` expected _no expected value_ _(none)_
    - :178 `expect` expected _no expected value_ _(none)_
    - :179 `expect` expected _no expected value_ _(none)_
    - :180 `expect` expected _no expected value_ _(none)_
- `the pseudorandomness card reports a byte difference the page can be held to` — e2e/claims.spec.ts:183
    - :192 `toBe` expected `alpha` _(expression)_
    - :197 `toHaveLength` expected `2` _(literal)_
    - :198 `toBe` expected `shortHex(betaForAlpha)` _(expression)_
    - :202 `toBe` expected `32` _(literal)_
    - :208 `toBe` expected `shortHex(betaForAlphaPrime)` _(expression)_
    - :209 `toBe` expected `claimed` _(expression)_
    - :212 `expect` expected _no expected value_ _(none)_
- `clearing the comparison selects the empty string and preserves it on later computations` — e2e/claims.spec.ts:215
    - :222 `toContainText` expected `'α′ = ""'` _(literal)_
    - :224 `toHaveLength` expected `2` _(literal)_
    - :226 `toContainText` expected `'α′ is identical to α'` _(literal)_
    - :227 `toBe` expected `prefixes[1][1]` _(expression)_
    - :229 `toHaveValue` expected `''` _(literal)_
    - :230 `toContainText` expected `'β bytes differ'` _(literal)_
    - :231 `toContainText` expected `'one comparison cannot establish'` _(literal)_
- `an alpha-prime identical to alpha is called determinism, not pseudorandomness` — e2e/claims.spec.ts:234
    - :244 `toContainText` expected `'α′ is identical to α'` _(literal)_
    - :248 `toBe` expected `shorts[1]` _(expression)_
    - :249 `toMatch` expected `/β bytes differ/` _(regex)_
- `a genuine proof verifies, and the verdict claims only what was checked` — e2e/claims.spec.ts:254
    - :261 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :263 `toHaveAttribute` expected `'data-tone', 'good'` _(expression)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :269 `toMatch` expected `/\brandom\b/i` _(regex)_
    - :270 `toMatch` expected `/unpredictab/i` _(regex)_
- `a tampered beta is rejected` — e2e/claims.spec.ts:273
    - :279 `toHaveAttribute` expected `'data-tone', 'bad'` _(expression)_
    - :280 `expect` expected _no expected value_ _(none)_
- `the right proof against the wrong input is rejected` — e2e/claims.spec.ts:283
    - :291 `toBe` expected `beta` _(expression)_
    - :292 `toBe` expected `proof` _(expression)_
    - :295 `toHaveAttribute` expected `'data-tone', 'bad'` _(expression)_
- `a tampered proof scalar is rejected` — e2e/claims.spec.ts:298
    - :312 `toHaveAttribute` expected `'data-tone', 'bad'` _(expression)_
    - :313 `expect` expected _no expected value_ _(none)_
- `a malformed proof is refused as unparseable, not as a failed verification` — e2e/claims.spec.ts:316
    - :325 `toHaveAttribute` expected `'data-tone', 'bad'` _(expression)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :332 `toHaveAttribute` expected `'data-tone', 'bad'` _(expression)_
    - :333 `expect` expected _no expected value_ _(none)_
- `tampering with beta retires the verdict instead of leaving it endorsing the tamper` — e2e/claims.spec.ts:338
    - :346 `toHaveAttribute` expected `'data-tone', 'good'` _(expression)_
    - :350 `toBe` expected `verified` _(expression)_
    - :353 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :354 `expect` expected _no expected value_ _(none)_
- `editing any verifier field retires a standing verdict` — e2e/claims.spec.ts:357
    - :364 `toHaveAttribute` expected `'data-tone', 'good'` _(expression)_
    - :367 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :368 `expect` expected _no expected value_ _(none)_
- `editing alpha retires the producer readouts it no longer describes` — e2e/claims.spec.ts:372
    - :379 `toContainText` expected `'run 5:'` _(literal)_
    - :383 `toHaveText` expected `'—'` _(literal)_
    - :384 `toHaveText` expected `'—'` _(literal)_
    - :385 `toHaveText` expected `'—'` _(literal)_
    - :386 `toHaveText` expected `'—'` _(literal)_
    - :387 `toContainText` expected `'run 1:'` _(literal)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :392 `toHaveText` expected `'—'` _(literal)_
    - :393 `expect` expected _no expected value_ _(none)_
- `an in-flight VRF computation cannot repaint results after alpha changes` — e2e/claims.spec.ts:396
    - :409 `toHaveText` expected `'—'` _(literal)_
    - :410 `toHaveText` expected `'—'` _(literal)_
    - :411 `expect` expected _no expected value_ _(none)_
- `an in-flight VRF verification cannot endorse fields edited during the check` — e2e/claims.spec.ts:414
    - :428 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :429 `expect` expected _no expected value_ _(none)_
- `recomputing for a new alpha retires a uniqueness verdict run over the old one` — e2e/claims.spec.ts:432
    - :439 `toContainText` expected `'run 5:'` _(literal)_
    - :444 `toBe` expected `staleRuns` _(expression)_
    - :445 `expect` expected _no expected value_ _(none)_
    - :449 `toContainText` expected `'run 5:'` _(literal)_
    - :450 `expect` expected _no expected value_ _(none)_
- `editing alpha-prime retires the comparison it was not part of` — e2e/claims.spec.ts:455
    - :458 `toMatch` expected `/β bytes differ|identical/` _(regex)_
    - :463 `toContainText` expected `'block-1848'` _(literal)_
- `evaluation runs exactly the number of squarings the slider advertises` — e2e/claims.spec.ts:468
    - :477 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :479 `toBe` expected `advertised` _(expression)_
    - :480 `toBe` expected `'100%'` _(literal)_
    - :481 `toHaveAttribute` expected `'aria-valuenow', '100'` _(expression)_
    - :482 `toBe` expected `'2^${Math.log2(advertised)}'` _(expression)_
    - :485 `toBe` expected `advertised` _(expression)_
- `the Wesolowski identity verifies, and the check names the T it was built for` — e2e/claims.spec.ts:488
    - :496 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :500 `toHaveAttribute` expected `'data-tone', 'good'` _(expression)_
    - :503 `expect` expected _no expected value_ _(none)_
    - :504 `expect` expected _no expected value_ _(none)_
    - :505 `toHaveText` expected `'Verify a proof to populate r.'` _(literal)_
    - :512 `toBeCloseTo` expected `chainMs / verifyMs, 0` _(expression)_
    - :514 `expect` expected _no expected value_ _(none)_
- `a check that ran slower than the chain is never called cheaper` — e2e/claims.spec.ts:517
    - :522 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :533 `toHaveAttribute` expected `'data-tone', 'good'` _(expression)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :538 `expect` expected _no expected value_ _(none)_
- `verifying before evaluating refuses instead of reporting a result` — e2e/claims.spec.ts:541
    - :548 `toHaveText` expected `'—'` _(literal)_
    - :550 `toHaveAttribute` expected `'data-tone', 'bad'` _(expression)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :552 `toHaveText` expected `'Verify a proof to populate r.'` _(literal)_
- `the lambda shortcut lands on the identical y the squaring chain produced` — e2e/claims.spec.ts:555
    - :563 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :568 `toContainText` expected `'Byte-identical', {` _(expression)_
    - :575 `toBe` expected `chainY` _(expression)_
    - :576 `expect` expected _no expected value_ _(none)_
    - :577 `toHaveText` expected _no expected value_ _(none)_
    - :582 `expect` expected _no expected value_ _(none)_
    - :583 `expect` expected _no expected value_ _(none)_
    - :584 `expect` expected _no expected value_ _(none)_
    - :588 `expect` expected _no expected value_ _(none)_
- `the shortcut states the equality whichever button is pressed first` — e2e/claims.spec.ts:591
    - :599 `toContainText` expected `'Press “Evaluate VDF”', {` _(expression)_
    - :607 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :610 `toContainText` expected `'Byte-identical'` _(literal)_
    - :611 `toBe` expected `skipY` _(expression)_
- `moving T retires the proof bundle built for the old T` — e2e/claims.spec.ts:614
    - :619 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :621 `toHaveAttribute` expected `'data-tone', 'good'` _(expression)_
    - :625 `toHaveText` expected `'—'` _(literal)_
    - :626 `toHaveText` expected `'—'` _(literal)_
    - :627 `toHaveText` expected `'—'` _(literal)_
    - :628 `toHaveText` expected `'Verify a proof to populate r.'` _(literal)_
    - :629 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :630 `expect` expected _no expected value_ _(none)_
    - :631 `expect` expected _no expected value_ _(none)_
    - :632 `toHaveText` expected _no expected value_ _(none)_
    - :639 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :640 `toBe` expected `8192` _(literal)_
    - :642 `toHaveAttribute` expected `'data-tone', 'good'` _(expression)_
    - :643 `expect` expected _no expected value_ _(none)_
- `changing VDF controls during evaluation cannot publish the retired result` — e2e/claims.spec.ts:646
    - :655 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :657 `toHaveText` expected `'—'` _(literal)_
    - :658 `toHaveText` expected `'—'` _(literal)_
    - :659 `toHaveAttribute` expected `'aria-valuenow', '0'` _(expression)_
    - :660 `expect` expected _no expected value_ _(none)_
- `changing x retires the proof bundle and the g it was derived from` — e2e/claims.spec.ts:663
    - :672 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :675 `toHaveText` expected `'—'` _(literal)_
    - :676 `toHaveText` expected `g` _(expression)_
    - :677 `toHaveText` expected `'—'` _(literal)_
- `a non-hex x takes down g rather than leaving the previous one under it` — e2e/claims.spec.ts:680
    - :688 `toBe` expected `'—'` _(literal)_
    - :691 `toHaveText` expected `'—'` _(literal)_
    - :692 `toHaveAttribute` expected `'data-tone', 'bad'` _(expression)_
    - :693 `expect` expected _no expected value_ _(none)_
    - :697 `toContainText` expected `'not valid hex'` _(literal)_
    - :698 `toHaveText` expected `'—'` _(literal)_
    - :702 `toHaveText` expected `'—'` _(literal)_
- `the real-world projection says whether its rate was measured or assumed` — e2e/claims.spec.ts:705
    - :713 `expect` expected _no expected value_ _(none)_
    - :716 `toHaveText` expected `'—', { timeout: 60_000 }` _(expression)_
    - :719 `expect` expected _no expected value_ _(none)_
    - :720 `expect` expected _no expected value_ _(none)_
    - :726 `toBe` expected `squarings` _(expression)_
    - :732 `expect` expected _no expected value_ _(none)_
    - :733 `expect` expected _no expected value_ _(none)_
- `a withholding round verifies only the proofs that were actually published` — e2e/claims.spec.ts:738
    - :746 `toBeChecked` expected _no expected value_ _(none)_
    - :749 `toContainText` expected `'Beacon verification', {` _(expression)_
    - :756 `toHaveLength` expected `validators` _(expression)_
    - :757 `toHaveLength` expected `1` _(literal)_
    - :758 `toBe` expected `'malicious'` _(literal)_
    - :763 `toBe` expected `validators` _(expression)_
    - :765 `toBe` expected `validators - 1` _(expression)_
    - :766 `toBe` expected `total` _(expression)_
    - :768 `expect` expected _no expected value_ _(none)_
    - :769 `expect` expected _no expected value_ _(none)_
    - :770 `expect` expected _no expected value_ _(none)_
    - :771 `expect` expected _no expected value_ _(none)_
    - :772 `expect` expected _no expected value_ _(none)_
    - :777 `expect` expected _no expected value_ _(none)_
    - :778 `expect` expected _no expected value_ _(none)_
    - :779 `toBe` expected `honest` _(expression)_
    - :782 `expect` expected _no expected value_ _(none)_
    - :783 `expect` expected _no expected value_ _(none)_
- `an honest round verifies every proof and says the delay was still zero` — e2e/claims.spec.ts:786
    - :796 `toContainText` expected `'Beacon verification', {` _(expression)_
    - :801 `toHaveLength` expected `6` _(literal)_
    - :802 `expect` expected _no expected value_ _(none)_
    - :803 `expect` expected _no expected value_ _(none)_
    - :804 `expect` expected _no expected value_ _(none)_
    - :805 `expect` expected _no expected value_ _(none)_
    - :806 `expect` expected _no expected value_ _(none)_
    - :809 `expect` expected _no expected value_ _(none)_
    - :810 `expect` expected _no expected value_ _(none)_
- `the beacon VDF runs the delay its own slider names` — e2e/claims.spec.ts:813
    - :818 `toBe` expected `'2^12 squarings'` _(literal)_
    - :820 `toContainText` expected `'Beacon verification', {` _(expression)_
    - :824 `toBe` expected `4096` _(literal)_
    - :825 `expect` expected _no expected value_ _(none)_
    - :826 `toHaveAttribute` expected `'aria-valuenow', '100'` _(expression)_
- `changing the beacon controls retires the round that was run under the old ones` — e2e/claims.spec.ts:829
    - :843 `toContainText` expected `'Beacon verification', {` _(expression)_
    - :846 `expect` expected _no expected value_ _(none)_
    - :851 `expect` expected _no expected value_ _(none)_
    - :852 `expect` expected _no expected value_ _(none)_
    - :853 `expect` expected _no expected value_ _(none)_
    - :854 `expect` expected _no expected value_ _(none)_
    - :855 `toHaveAttribute` expected `'aria-valuenow', '0'` _(expression)_
- `changing beacon controls during a round prevents stale completion from repainting` — e2e/claims.spec.ts:859
    - :912 `expect` expected _no expected value_ _(none)_
    - :913 `expect` expected _no expected value_ _(none)_
    - :914 `expect` expected _no expected value_ _(none)_
    - :915 `toHaveAttribute` expected `'aria-valuenow', '0'` _(expression)_
    - :916 `toBeEnabled` expected _no expected value_ _(none)_
- `nothing carrying the hidden attribute is still painted` — e2e/claims.spec.ts:921
    - :932 `toEqual` expected `[]` _(expression)_
- `text that prints symbols is not turned into capitals` — e2e/claims.spec.ts:935
    - :950 `toEqual` expected `[]` _(expression)_
- `the exhibits use their full cards and nothing is stretched or cut at ${width}px` — e2e/claims.spec.ts:954
    - :986 `expect` expected _no expected value_ _(none)_
    - :987 `toBe` expected `true` _(expression)_
    - :988 `expect` expected _no expected value_ _(none)_
    - :989 `toEqual` expected `[]` _(expression)_
    - :990 `expect` expected _no expected value_ _(none)_
    - :991 `toEqual` expected `[]` _(expression)_
    - :992 `expect` expected _no expected value_ _(none)_
- `the page never sells the toy VDF as providing a delay` — e2e/claims.spec.ts:996
    - :1000 `toContainText` expected _no expected value_ _(none)_
    - :1003 `toContainText` expected `'public factors leave both outcomes'` _(literal)_
    - :1004 `toContainText` expected `'No. A sufficient delay'` _(literal)_
    - :1005 `toContainText` expected `'public key, α and π'` _(literal)_
    - :1007 `expect` expected _no expected value_ _(none)_
    - :1008 `toMatch` expected `/proof JSON is a\s+teaching display/` _(regex)_
    - :1009 `expect` expected _no expected value_ _(none)_
    - :1010 `toMatch` expected `/identical output from\s+two short modular exponentiations/` _(regex)_
    - :1011 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (13371 bytes)
- `scripts/challenge-mutations.mjs` (11318 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 16698 bytes):

```markdown
## What It Is

This demo combines ECVRF-P256-SHA256 and a Wesolowski VDF over an RSA-style group to show how public randomness can be both verifiable and delayed. The VRF side solves the problem of proving that a deterministic pseudorandom output came from one specific public key and input without exposing the secret key. The VDF side illustrates sequential evaluation and cheaper verification. The toy’s public group order means it enforces no delay. The security model is asymmetric and publicly verifiable, uses WebCrypto plus exact BigInt arithmetic, and is not post-quantum secure.

The VRF is **byte-exact RFC 9381** (ciphersuite ECVRF-P256-SHA256-TAI): try-and-increment hash-to-curve, an RFC 6979 deterministic nonce, the `s = k + c·x` response, and SEC1 compressed points. A known-answer test (`npm run check:rfc9381`) checks H, k, U, V, encoded π and β for [RFC 9381 Appendix B.1, Example 10](https://www.rfc-editor.org/rfc/rfc9381.html#appendix-B.1), then verifies the case with the lab verifier. RFC 9381 §5.3 takes the public key, input and proof and returns β on success. The proof JSON shows the component fields for teaching. The RFC proof is their concatenated byte encoding (§5.1). The VDF is an intentionally broken "toy" Wesolowski construction, and the page says so where you run it. The construction is genuine, but its modulus is `N = p · n` — the NIST P-256 field prime times the P-256 curve order, both public constants. Wesolowski’s construction requires a suitable group of unknown order and a sequentiality assumption; here everybody does, so anyone can reduce the exponent mod `λ(N) = lcm(p − 1, n − 1)` and reproduce the output with **two** short modular exponentiations, for any T. The delay is not short, it is zero. This VDF construction needs a suitable group of unknown order — an RSA modulus from a ceremony where no participant learns the factors, or a class group. Each exhibit has a layered **"See the math"** panel that exposes these intermediate values live.

At the end of the page a **Python Challenge** puts you in the last validator's seat: your program decides whether to reveal or withhold its VRF value, and the page measures how often it gets the beacon it wants, first with the toy VDF and then with a VDF modulus whose factors nobody knows.
```

Full README: https://github.com/systemslibrarian/crypto-lab-vrf-gate/blob/HEAD/README.md

---

## VDF

- **slug**: `crypto-lab-vdf`
- **repo**: https://github.com/systemslibrarian/crypto-lab-vdf
- **live**: https://systemslibrarian.github.io/crypto-lab-vdf/
- **commit_sha**: `9adae608f44c539eebbe9b7353f5a29570b03888` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS  ·  **level**: advanced  ·  **--accent**: #a78bfa
- **MISSING FIELDS**: mutations, verification, limitations

**Name (H1)**: VDF  — _read from src/ui/app.ts_

**Subtitle**: Verifiable Delay Function · Wesolowski proof  — _read from src/ui/app.ts_

**Description**: Evaluate a VDF by repeated modular squaring, verify the short Wesolowski proof, and compare the three operation counts.  — _read from src/ui/app.ts_

**Why it matters**: Under the repeated-squaring assumption, the chosen group and input distribution impose a sequential delay. Faster hardware can still execute each step more quickly. Public verification is a building block for systems such as randomness beacons.  — _read from src/ui/app.ts_

**Card copy**: Compute a delay function by repeated squaring in an RSA group, simulate two ways to split the work across four workers, and check a Wesolowski proof. Compare the measured costs of computing, proving and verifying.

**Chips**: VDF · Wesolowski · Modular Squaring · Randomness Beacon

**Implements**: SHA-256 `src/vdf/wesolowski.ts:53`

**Attacks shown**: Factoring `src/ui/app.ts:172`

**Comment-only (named in code comments, not executed)**: Miller–Rabin `src/vdf/wesolowski.ts:27`, RSA `src/vdf/group.ts:1`, Shamir secret sharing `src/vdf/types.ts:7`

**References**: RSA, Shamir secret sharing

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-45727-3_6` — first seen README.md:94 (2×)
- `10.1007/978-3-030-56877-1_17` — first seen README.md:95 (2×)
- `10.1007/978-3-031-68382-4_14` — first seen README.md:96 (2×)
- `10.1007/978-3-319-96884-1_25` — first seen README.md:90 (2×)
- `10.1007/s00145-020-09364-x` — first seen README.md:91 (2×)
- `10.4230/LIPIcs.ITCS.2019.60` — first seen README.md:92 (2×)
- `10.62056/av7tudhdj` — first seen README.md:93 (2×)
- `CRYPTO 2018` — first seen README.md:90 (2×)
- `CRYPTO 2020` — first seen README.md:95 (2×)
- `CRYPTO 2024` — first seen README.md:96 (2×)
- `doi.org/10.1007/978-3-030-45727-3_6` — first seen README.md:94 (2×)
- `doi.org/10.1007/978-3-030-56877-1_17` — first seen README.md:95 (2×)
- `doi.org/10.1007/978-3-031-68382-4_14` — first seen README.md:96 (2×)
- `doi.org/10.1007/978-3-319-96884-1_25` — first seen README.md:90 (2×)
- `doi.org/10.1007/s00145-020-09364-x` — first seen README.md:21 (3×)
- `doi.org/10.4230/LIPIcs.ITCS.2019.60` — first seen README.md:92 (2×)
- `doi.org/10.62056/av7tudhdj` — first seen README.md:18 (3×)
- `EUROCRYPT 2019` — first seen src/vdf/wesolowski.ts:1 (1×)
- `EUROCRYPT 2020` — first seen README.md:94 (2×)
- `FIPS 203` — first seen README.md:81 (1×)

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:26
    - :26 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:32
    - :32 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:45
    - :45 `toHaveCount` expected `1, { timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:80
    - :80 `toContainText` expected `/Verified|Rejected/u, { timeout: 60_000 }` _(expression)_
- `an evaluation reports the same step count the difficulty control asked for` — e2e/claims.spec.ts:87
    - :91 `toHaveAttribute` expected _no expected value_ _(none)_
    - :96 `toContainText` expected `'Done — ${steps.toLocaleString()} sequential squarings'` _(expression)_
    - :97 `toHaveAttribute` expected `'aria-valuenow', '100'` _(expression)_
    - :103 `toBe` expected `true` _(expression)_
    - :105 `toBe` expected `'42'` _(literal)_
    - :106 `toBe` expected `true` _(expression)_
- `the proof caption states the measured prover cost, in both regimes` — e2e/claims.spec.ts:117
    - :124 `toHaveAttribute` expected `'data-prove-ops', '0'` _(expression)_
    - :125 `toContainText` expected `'cost no group operations'` _(literal)_
    - :126 `toBe` expected `'1'` _(literal)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :135 `toContainText` expected `'${proveOps.toLocaleString()} more mod-N operations'` _(expression)_
    - :136 `toContainText` expected `'computed once by the evaluator'` _(literal)_
- `the page distinguishes challenge width from security of the fixture` — e2e/claims.spec.ts:148
    - :155 `expect` expected _no expected value_ _(none)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :162 `toMatch` expected `new RegExp('${bits}-bit (security|soundness)(?! the prime)')` _(expression)_
- `the cost tiles state the direction their own two numbers show, at every difficulty` — e2e/claims.spec.ts:180
    - :190 `toContainText` expected `'Verified'` _(literal)_
    - :193 `toHaveCount` expected `3` _(literal)_
    - :198 `toBe` expected `steps` _(expression)_
    - :199 `toContainText` expected `evalOps.toLocaleString()` _(expression)_
    - :200 `expect` expected _no expected value_ _(none)_
    - :209 `toBe` expected `'equal mod-N counts at this T'` _(literal)_
    - :211 `toBe` expected `true` _(expression)_
    - :214 `expect` expected _no expected value_ _(none)_
    - :220 `expect` expected _no expected value_ _(none)_
    - :221 `expect` expected _no expected value_ _(none)_
    - :227 `expect` expected _no expected value_ _(none)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :234 `toBe` expected `5` _(literal)_
    - :237 `expect` expected _no expected value_ _(none)_
- `keyboard focus stays on Evaluate through proof generation` — e2e/claims.spec.ts:243
    - :248 `expect` expected _no expected value_ _(none)_
    - :249 `toHaveCount` expected `1` _(literal)_
    - :250 `toBeEnabled` expected _no expected value_ _(none)_
    - :251 `expect` expected _no expected value_ _(none)_
- `tampering with y is rejected, names the cause, and recovers on reset` — e2e/claims.spec.ts:254
    - :258 `toContainText` expected `'Verified'` _(literal)_
    - :263 `toContainText` expected `'Inputs changed'` _(literal)_
    - :264 `toContainText` expected `'Verified'` _(literal)_
    - :267 `toBe` expected `honestY` _(expression)_
    - :268 `expect` expected _no expected value_ _(none)_
    - :272 `toContainText` expected `'(tampered)'` _(literal)_
    - :276 `toContainText` expected `'Rejected'` _(literal)_
    - :277 `toContainText` expected `'identity π^ℓ · x^r ≡ y failed'` _(literal)_
    - :278 `toContainText` expected `'altered'` _(literal)_
    - :279 `toContainText` expected `'Verified'` _(literal)_
    - :283 `toContainText` expected `'Inputs changed'` _(literal)_
    - :284 `toBe` expected `honestY` _(expression)_
    - :286 `toContainText` expected `'Verified'` _(literal)_
- `tampering with the proof π is rejected and names the cause` — e2e/claims.spec.ts:289
    - :293 `expect` expected _no expected value_ _(none)_
    - :298 `toBe` expected `honestPi` _(expression)_
    - :299 `toContainText` expected `'(tampered)'` _(literal)_
    - :301 `toContainText` expected `'(tampered)'` _(literal)_
    - :304 `toContainText` expected `'Rejected'` _(literal)_
    - :305 `toContainText` expected `'identity π^ℓ · x^r ≡ y failed'` _(literal)_
- `a run rejected before the identity check prints no cost comparison` — e2e/claims.spec.ts:318
    - :321 `expect` expected _no expected value_ _(none)_
    - :325 `toBe` expected `'0'` _(literal)_
    - :329 `toContainText` expected `'Rejected'` _(literal)_
    - :330 `toContainText` expected `'non-canonical encoding'` _(literal)_
    - :333 `toBe` expected `0` _(literal)_
    - :334 `toContainText` expected `'no comparison'` _(literal)_
    - :335 `toContainText` expected `'cheaper'` _(literal)_
    - :336 `toContainText` expected `'Nothing was measured on this run'` _(literal)_
- `the parallel-workers exhibit computes its own conclusion` — e2e/claims.spec.ts:339
    - :360 `toBeVisible` expected _no expected value_ _(none)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :367 `toHaveLength` expected `4` _(literal)_
    - :368 `toBe` expected `steps` _(expression)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :370 `expect` expected _no expected value_ _(none)_
    - :373 `toBe` expected `honestY` _(expression)_
    - :378 `toMatch` expected `/^\d+$/u` _(regex)_
    - :379 `toBe` expected `honestY` _(expression)_
    - :380 `toContainText` expected `'a different number'` _(literal)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :388 `toContainText` expected `'no Web Worker was created and nothing was timed'` _(literal)_
    - :389 `toContainText` expected `'dependency-chain depth, not measured wall-clock time'` _(literal)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :394 `toContainText` expected `'wall clock each'` _(literal)_
    - :397 `toBe` expected `counterBefore` _(expression)_
    - :398 `toBe` expected `honestY` _(expression)_
- `the trapdoor headline states the speed its own two op counts show` — e2e/claims.spec.ts:413
    - :425 `toBe` expected `honestY` _(expression)_
    - :430 `toBe` expected `2 ** exponent` _(expression)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :433 `toContainText` expected `honestOps.toLocaleString()` _(expression)_
    - :434 `toContainText` expected `trapdoorOps.toLocaleString()` _(expression)_
    - :439 `toBe` expected `true` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :450 `expect` expected _no expected value_ _(none)_
- `regression: editing an input retires the result it was computed from` — e2e/claims.spec.ts:456
    - :460 `toContainText` expected `'Verified'` _(literal)_
    - :465 `toContainText` expected `'Input changed'` _(literal)_
    - :466 `toContainText` expected `'Verified'` _(literal)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :468 `toBeDisabled` expected _no expected value_ _(none)_
    - :469 `toContainText` expected `'Input changed'` _(literal)_
    - :474 `toBeEnabled` expected _no expected value_ _(none)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :486 `toBeDisabled` expected _no expected value_ _(none)_
    - :487 `expect` expected _no expected value_ _(none)_
    - :495 `toBe` expected `'43'` _(literal)_
    - :496 `toBeEnabled` expected _no expected value_ _(none)_
    - :498 `toContainText` expected `'Verified'` _(literal)_
- `regression: changing an input mid-evaluation retires the run that is still going` — e2e/claims.spec.ts:510
    - :522 `expect` expected _no expected value_ _(none)_
    - :532 `expect` expected _no expected value_ _(none)_
    - :533 `toBeDisabled` expected _no expected value_ _(none)_
    - :534 `toContainText` expected `'Input changed'` _(literal)_
    - :535 `toBe` expected `'43'` _(literal)_
    - :536 `toHaveCount` expected `0` _(literal)_
    - :540 `toBe` expected `'43'` _(literal)_
    - :542 `toContainText` expected `'Verified'` _(literal)_
- `regression: tampering while verification hashes retires the verdict and leaves Verify usable` — e2e/claims.spec.ts:545
    - :562 `toContainText` expected `'Inputs changed'` _(literal)_
    - :571 `toContainText` expected `'Inputs changed'` _(literal)_
    - :572 `toContainText` expected `'Verified'` _(literal)_
    - :573 `toBeEnabled` expected _no expected value_ _(none)_
    - :577 `toContainText` expected `/Rejected/, { timeout: 30_000 }` _(expression)_
    - :578 `toContainText` expected `'the output or proof was altered'` _(literal)_
- `regression: changing an input while verification hashes cannot resurrect an old verdict` — e2e/claims.spec.ts:581
    - :597 `toContainText` expected `'Input changed'` _(literal)_
    - :605 `toContainText` expected `'Input changed'` _(literal)_
    - :606 `toContainText` expected `'Verified'` _(literal)_
    - :607 `toBeDisabled` expected _no expected value_ _(none)_
    - :608 `expect` expected _no expected value_ _(none)_
- `regression: non-numeric input is refused with a visible, announced error` — e2e/claims.spec.ts:611
    - :618 `toBeHidden` expected _no expected value_ _(none)_
    - :622 `toBeVisible` expected _no expected value_ _(none)_
    - :623 `toContainText` expected `'Enter a whole number'` _(literal)_
    - :624 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :626 `expect` expected _no expected value_ _(none)_
    - :627 `toBeDisabled` expected _no expected value_ _(none)_
    - :632 `toBeHidden` expected _no expected value_ _(none)_
    - :633 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :634 `toBe` expected `'7'` _(literal)_
- `regression: no element carrying the hidden attribute is still rendered` — e2e/claims.spec.ts:637
    - :650 `toEqual` expected `[]` _(expression)_
- `the independent worker simulation never adds to the proof or verification counters` — e2e/claims.spec.ts:653
    - :666 `toContainText` expected `'the same y'` _(literal)_
    - :668 `toBeEnabled` expected _no expected value_ _(none)_
    - :670 `toHaveAttribute` expected `'data-prove-ops', prover!` _(expression)_
    - :671 `toHaveText` expected `verifier` _(expression)_
- `blank input has no result and the copy button reports the clipboard outcome` — e2e/claims.spec.ts:674
    - :687 `toHaveText` expected `outcome` _(expression)_
    - :688 `toHaveText` expected `'copy'` _(literal)_
    - :693 `toBeVisible` expected _no expected value_ _(none)_
    - :694 `toBeDisabled` expected _no expected value_ _(none)_
    - :695 `expect` expected _no expected value_ _(none)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 9817 bytes):

```markdown
## What It Is

This demo pairs **repeated modular squaring** to compute `y = x^(2^T) mod N` with the
**Wesolowski short proof**. Its ordinary evaluator takes T chained squarings. A deployment's
sequentiality claim depends on the repeated-squaring assumption for its group and input
distribution. This 512-bit classroom modulus has public factors. The ordinary evaluator and
verifier ignore them, and the fixture has no production security rating.

The page counts three kinds of mod-N work separately. The prover count measures raising
`x` to the integer quotient ⌊2^T/ℓ⌋. The verifier count measures the proof identity. The
challenge width bounds that identity's mod-N count, which can exceed evaluation at short
delays and fall below it at longer delays. The counts exclude transcript hashing,
probable-prime selection, modular arithmetic modulo ℓ and elapsed time.

The sample uses a 128-bit probable-prime challenge. Under the stated protocol and group
assumptions, [Boneh, Bünz and Fisch, §3.2](https://doi.org/10.62056/av7tudhdj) give an
upper bound of roughly 2^64 on attack work at that width. This estimate belongs to the
construction analyzed in the paper. For group setup and the proof, see
[Wesolowski, §§3–4](https://doi.org/10.1007/s00145-020-09364-x).
```

Full README: https://github.com/systemslibrarian/crypto-lab-vdf/blob/HEAD/README.md

---

## Entropy Collapse

- **slug**: `crypto-lab-entropy-collapse`
- **repo**: https://github.com/systemslibrarian/crypto-lab-entropy-collapse
- **live**: https://systemslibrarian.github.io/crypto-lab-entropy-collapse/
- **commit_sha**: `d47d03643adbd0b9ead030dc5b8db99716dc6019` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #a16207
- **MISSING FIELDS**: verification

**Name (H1)**: Entropy Collapse  — _read from src/ui/intro.ts_

**Subtitle**: Seed provenance & RNG state duplication · NIST SP 800-90B  — _read from src/ui/intro.ts_

**Description**: Snapshot one machine’s real HMAC_DRBG, restore it onto two, and watch both emit identical  — _read from src/ui/intro.ts_

**Why it matters**: A correct generator is a deterministic function of its seed. When a VM is cloned, a process  — _read from src/ui/intro.ts_

**Card copy**: Restore two copies of a VM snapshot and watch an honest, standards-conformant random generator (HMAC_DRBG) produce identical session keys in both. The seed, not the generator, decides everything.

**Chips**: HMAC_DRBG · Seed Provenance · VM Cloning · Nonce Reuse

**Implements**: HMAC `src/crypto/hmac.ts:6`, HMAC-DRBG `src/crypto/hmac_drbg.ts:29`, SHA-256 `src/crypto/hmac.ts:6`

**Attacks shown**: Brute force `src/ui/entropyPanel.ts:108`, Nonce reuse `src/ui/clonePanel.ts:302`

**References**: DSA, ECDSA, RSA

**Standards body**: IETF, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1109/sp.2014.42` — first seen README.md:195 (2×)
- `10.1145/1644893.1644896` — first seen README.md:199 (2×)
- `10.1145/2508859.2516653` — first seen README.md:198 (2×)
- `10.1145/2976749.2978369` — first seen README.md:194 (2×)
- `10.1145/3133956.3133974` — first seen README.md:193 (2×)
- `10.6028/NIST.SP.800-90Ar1` — first seen README.md:192 (3×)
- `10.6028/NIST.SP.800-90B` — first seen README.md:196 (3×)
- `doi.org/10.1109/sp.2014.42` — first seen README.md:195 (2×)
- `doi.org/10.1145/1644893.1644896` — first seen README.md:199 (2×)
- `doi.org/10.1145/2508859.2516653` — first seen README.md:198 (2×)
- `doi.org/10.1145/2976749.2978369` — first seen README.md:194 (2×)
- `doi.org/10.1145/3133956.3133974` — first seen README.md:193 (2×)
- `doi.org/10.6028/NIST.SP.800-90Ar1` — first seen README.md:192 (2×)
- `doi.org/10.6028/NIST.SP.800-90B` — first seen README.md:196 (2×)
- `FIPS 180-4` — first seen README.md:15 (4×)
- `FIPS 198-1` — first seen README.md:16 (2×)
- `NIST SP 800-90A` — first seen README.md:3 (3×)
- `NIST SP 800-90A Rev. 1` — first seen README.md:16 (2×)
- `NIST SP 800-90B` — first seen README.md:138 (2×)
- `RFC 2104` — first seen README.md:16 (2×)
- `RFC 4231` — first seen README.md:144 (2×)
- `SP 800-22` — first seen README.md:219 (3×)
- `SP 800-90A` — first seen README.md:19 (12×)
- `SP 800-90C` — first seen README.md:184 (2×)

**README — What Can Go Wrong**:

```text
The whole demo is a catalogue of what goes wrong when the seed is not unique or not
unpredictable: cloned VM images, forked processes without post-fork reseed, boot-time
entropy holes, and reseeds whose entropy source silently fails. In every case the DRBG is
correct and the system is broken — which is the entire lesson.
```

**Claims tested** (e2e/claims.spec.ts, 16 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:66
    - :66 `toBe` expected `b.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:74
    - :74 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:91
    - :91 `toBeVisible` expected _no expected value_ _(none)_
- `clone: both restored servers emit byte-identical output, and the verdict is that tally` — e2e/claims.spec.ts:96
    - :105 `toHaveText` expected `'Server A'` _(literal)_
    - :106 `toHaveText` expected `'Server B'` _(literal)_
    - :109 `toContainText` expected `'Internal state (K, V): IDENTICAL'` _(literal)_
    - :110 `toHaveText` expected `'≡ identical to A'` _(literal)_
    - :111 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :112 `toHaveCount` expected `0` _(literal)_
    - :115 `toHaveCount` expected `CLONE_SCRIPT.length, { timeout: 30_000 }` _(expression)_
    - :116 `toHaveCount` expected `CLONE_SCRIPT.length` _(expression)_
    - :123 `toBe` expected `spec.label` _(expression)_
    - :124 `toBe` expected `spec.label` _(expression)_
    - :125 `toBe` expected `spec.bytes * 2` _(expression)_
    - :126 `toBe` expected `spec.bytes * 2` _(expression)_
    - :129 `toBe` expected _no expected value_ _(none)_
    - :133 `toBe` expected `CLONE_SCRIPT.length` _(expression)_
    - :138 `toBe` expected `identical` _(expression)_
    - :139 `toBe` expected `rowsA.length` _(expression)_
    - :140 `toContainText` expected `'IDENTICAL'` _(literal)_
    - :141 `toContainText` expected `'the streams never diverge'` _(literal)_
    - :144 `toContainText` expected `'HMAC_DRBG operating correctly'` _(literal)_
    - :146 `toHaveAttribute` expected `'data-state', 'collapsed'` _(expression)_
    - :147 `toContainText` expected `'INTEGRITY COLLAPSED'` _(literal)_
    - :148 `toContainText` expected `'share every nonce and every key'` _(literal)_
    - :152 `toHaveCount` expected `1` _(literal)_
    - :153 `toContainText` expected `'confidentiality is already gone'` _(literal)_
    - :154 `toContainText` expected `'the ECDSA signing key falls out'` _(literal)_
    - :155 `toBeVisible` expected _no expected value_ _(none)_
    - :159 `toBe` expected `await kv(serverB)` _(expression)_
    - :160 `expect` expected _no expected value_ _(none)_
- `clone: fresh entropy on Server B diverges every field and flips the verdict` — e2e/claims.spec.ts:163
    - :173 `toContainText` expected `'Internal state now DIFFERS'` _(literal)_
    - :174 `toHaveText` expected `'≠ differs from A'` _(literal)_
    - :175 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :176 `toHaveCount` expected `CLONE_SCRIPT.length, { timeout: 30_000 }` _(expression)_
    - :182 `toBe` expected `0` _(literal)_
    - :186 `toBe` expected `matches` _(expression)_
    - :187 `toBe` expected `rowsA.length` _(expression)_
    - :188 `toContainText` expected `'DIVERGE'` _(literal)_
    - :191 `toHaveAttribute` expected `'data-state', 'intact'` _(expression)_
    - :192 `toContainText` expected `'INTEGRITY RESTORED'` _(literal)_
    - :194 `toHaveCount` expected `0` _(literal)_
- `clone: restoring after a finished run re-arms Step and Auto-run` — e2e/claims.spec.ts:197
    - :208 `toHaveCount` expected `CLONE_SCRIPT.length, { timeout: 30_000 }` _(expression)_
    - :209 `toBeDisabled` expected _no expected value_ _(none)_
    - :212 `toContainText` expected `'press Step'` _(literal)_
    - :213 `toBeEnabled` expected _no expected value_ _(none)_
    - :214 `toBeEnabled` expected _no expected value_ _(none)_
    - :215 `toHaveCount` expected `0` _(literal)_
    - :218 `toHaveCount` expected `1` _(literal)_
- `fork: the un-reseeded child reproduces the parent byte for byte, the reseeded child does not` — e2e/claims.spec.ts:223
    - :232 `toHaveText` expected `'Parent process'` _(literal)_
    - :233 `toHaveText` expected `'Child — no reseed'` _(literal)_
    - :234 `toHaveText` expected `'Child — reseeded'` _(literal)_
    - :237 `toHaveCount` expected `2, { timeout: 30_000 }` _(expression)_
    - :240 `toHaveText` expected `'≡ identical to parent'` _(literal)_
    - :241 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :242 `toHaveText` expected `'≠ differs'` _(literal)_
    - :243 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :248 `toEqual` expected `['Next nonce (public)', 'Next key (secret)']` _(expression)_
    - :249 `toEqual` expected `[16, 32]` _(expression)_
    - :257 `toHaveCount` expected `2` _(literal)_
    - :261 `toBe` expected `actual` _(expression)_
    - :262 `toBe` expected `rows[i].hex.length / 2` _(expression)_
    - :264 `toBe` expected `rowsP[i].hex` _(expression)_
    - :265 `toBe` expected `rows[i].hex.length / 2` _(expression)_
    - :266 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :267 `toContainText` expected `'the parent’s secret, byte for byte'` _(literal)_
    - :269 `toBe` expected `rowsP[i].hex` _(expression)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :272 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :278 `toContainText` expected `'Inherited child vs parent: IDENTICAL'` _(literal)_
    - :279 `toContainText` expected `'reseeded child vs parent: DIFFERENT'` _(literal)_
    - :281 `toHaveAttribute` expected `'data-state', 'collapsed'` _(expression)_
    - :282 `toContainText` expected `'CHILD SECRET PREDICTABLE'` _(literal)_
    - :283 `toContainText` expected `'DRBG correct in every process'` _(literal)_
- `fork: forking again after a finished run re-arms Step and Run fork` — e2e/claims.spec.ts:286
    - :296 `toHaveCount` expected `2, { timeout: 30_000 }` _(expression)_
    - :297 `toBeDisabled` expected _no expected value_ _(none)_
    - :300 `toContainText` expected `'Step to compare their output'` _(literal)_
    - :301 `toBeEnabled` expected _no expected value_ _(none)_
    - :302 `toBeEnabled` expected _no expected value_ _(none)_
    - :303 `toHaveCount` expected `0` _(literal)_
    - :306 `toHaveCount` expected `1` _(literal)_
    - :319 `toHaveCount` expected `2` _(literal)_
- `reseed: the explicit failed-source model keeps the attacker in lockstep while the counter reads healthy` — e2e/claims.spec.ts:343
    - :352 `toHaveLength` expected `4` _(literal)_
    - :353 `toHaveLength` expected `4` _(literal)_
    - :355 `toEqual` expected `run.serverCells.slice(0, 2)` _(expression)_
    - :357 `toEqual` expected `run.serverCells.slice(2)` _(expression)_
    - :362 `toBe` expected `actualHits` _(expression)_
    - :363 `toBe` expected `2 + run.postMatches` _(expression)_
    - :364 `toBe` expected `2` _(literal)_
    - :365 `toHaveCount` expected `4` _(literal)_
    - :366 `toHaveCount` expected `0` _(literal)_
    - :367 `toContainText` expected `'attacker predicted'` _(literal)_
    - :370 `toContainText` expected `'STILL MATCHES'` _(literal)_
    - :371 `toContainText` expected `'nothing unpredictable went in'` _(literal)_
    - :373 `toHaveAttribute` expected `'data-state', 'collapsed'` _(expression)_
    - :374 `toContainText` expected `'STILL PREDICTABLE'` _(literal)_
    - :375 `toContainText` expected `'Raw teaching path executed'` _(literal)_
    - :376 `toContainText` expected `'SP 800-90A accepts an empty reseed'` _(literal)_
    - :379 `toBe` expected `3` _(literal)_
    - :380 `toContainText` expected `'fresh / healthy'` _(literal)_
- `reseed: a proper reseed diverges the attacker — with an identical health counter` — e2e/claims.spec.ts:383
    - :397 `toEqual` expected `proper.serverCells.slice(0, 2)` _(expression)_
    - :399 `toBe` expected `proper.serverCells[2]` _(expression)_
    - :400 `toBe` expected `proper.serverCells[3]` _(expression)_
    - :401 `toBe` expected `0` _(literal)_
    - :402 `toBe` expected `2 + proper.postMatches` _(expression)_
    - :403 `toHaveCount` expected `2` _(literal)_
    - :404 `toHaveCount` expected `2` _(literal)_
    - :405 `toContainText` expected `'attacker lost track'` _(literal)_
    - :408 `toContainText` expected `'DIVERGES'` _(literal)_
    - :410 `toHaveAttribute` expected `'data-state', 'intact'` _(expression)_
    - :411 `toContainText` expected `'PREDICTION RESISTANCE RESTORED'` _(literal)_
    - :412 `toContainText` expected _no expected value_ _(none)_
    - :417 `toBe` expected `noop.counter` _(expression)_
    - :418 `toContainText` expected `'fresh / healthy'` _(literal)_
- `entropy: every slider stop is internally consistent and gates live enumeration at 2^16` — e2e/claims.spec.ts:423
    - :431 `toHaveAttribute` expected `'max', String(STOPS.length - 1)` _(expression)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :442 `toBe` expected `2 ** stop.bits` _(expression)_
    - :446 `toBe` expected `'width:${Math.max(2, Math.round((stop.bits / 256) * 100))}%'` _(expression)_
    - :449 `toBeEnabled` expected `{ enabled: enumerable }` _(expression)_
    - :452 `expect` expected _no expected value_ _(none)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :455 `toHaveCount` expected `0` _(literal)_
    - :456 `toContainText` expected `'crypto.getRandomValues'` _(literal)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :459 `toHaveCount` expected `1` _(literal)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :462 `toBe` expected `2 ** stop.bits` _(expression)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :465 `expect` expected _no expected value_ _(none)_
    - :470 `expect` expected _no expected value_ _(none)_
- `entropy: brute force recovers the real seed — SHA-256 of the material the page published` — e2e/claims.spec.ts:476
    - :487 `toHaveText` expected `'52:54:00:12:34:56'` _(literal)_
    - :495 `toBe` expected `MAC_HEX + u32be(bootSec) + u16be(pid)` _(expression)_
    - :496 `toHaveLength` expected `32` _(literal)_
    - :499 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :502 `toContainText` expected _no expected value_ _(none)_
    - :510 `toBe` expected `createHash('sha256').update(Buffer.from(material, 'hex')).digest('hex')` _(expression)_
    - :511 `toHaveLength` expected `64` _(literal)_
    - :512 `toBe` expected `seedHex` _(expression)_
    - :513 `toBe` expected `nonce` _(expression)_
    - :515 `toHaveCount` expected `0` _(literal)_
    - :521 `toBe` expected `secretIndex + 1` _(expression)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :523 `expect` expected _no expected value_ _(none)_
    - :527 `toBe` expected `guesses` _(expression)_
    - :528 `toBe` expected `2 ** 14` _(expression)_
    - :529 `toHaveAttribute` expected `'style', 'width: 100%;'` _(expression)_
    - :532 `toHaveAttribute` expected `'data-state', 'collapsed'` _(expression)_
    - :533 `toContainText` expected `'KEY RECOVERED'` _(literal)_
    - :534 `toContainText` expected `'DRBG reproduced bit-for-bit'` _(literal)_
- `entropy: a new victim machine is genuinely a new machine, and 2^31 stays un-run` — e2e/claims.spec.ts:537
    - :545 `toBeDisabled` expected _no expected value_ _(none)_
    - :555 `toBe` expected `4` _(literal)_
    - :556 `toBe` expected `MAC_HEX` _(expression)_
- `tour: the guided tour drives the real panels and lands its closing line` — e2e/claims.spec.ts:561
    - :565 `toBeHidden` expected _no expected value_ _(none)_
    - :568 `toBeVisible` expected _no expected value_ _(none)_
    - :569 `toHaveCount` expected `4` _(literal)_
    - :570 `toContainText` expected `'Chapter 1 — Clone'` _(literal)_
    - :572 `toHaveCount` expected `0, {` _(expression)_
    - :579 `toContainText` expected `chapter, { timeout: 30_000 }` _(expression)_
    - :582 `toContainText` expected _no expected value_ _(none)_
    - :586 `toBeHidden` expected _no expected value_ _(none)_
    - :589 `toBeHidden` expected _no expected value_ _(none)_
- `page: the five chapters the README promises are present and deep-linkable` — e2e/claims.spec.ts:592
    - :604 `toHaveText` expected `kicker` _(expression)_
    - :605 `toHaveCount` expected `1` _(literal)_
    - :608 `toHaveCount` expected `chapters.length` _(expression)_
    - :611 `toContainText` expected _no expected value_ _(none)_
    - :615 `toContainText` expected `'CVE-2008-0166'` _(literal)_
    - :616 `toContainText` expected `'32,768'` _(literal)_
    - :617 `toContainText` expected `'294,912 candidate keys per key size'` _(literal)_
    - :618 `toContainText` expected `'13 May 2008'` _(literal)_
    - :619 `toContainText` expected `'previously generated long-lived keys also had to be replaced'` _(literal)_
    - :620 `toContainText` expected `'0.75% of TLS certificates'` _(literal)_
    - :621 `toContainText` expected `'0.50% of TLS hosts'` _(literal)_
    - :622 `toContainText` expected `'0.03% of SSH hosts'` _(literal)_
    - :623 `toContainText` expected `'1.03% of SSH hosts'` _(literal)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (5477 bytes)
- `scripts/check-challenge-mutations.mjs` (9059 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19098 bytes):

```markdown
**Seed provenance & RNG state duplication · NIST SP 800-90A / 90B / 90C**

A browser demo about the failure mode where the cryptography is flawless and the system
is compromised anyway. It implements the real **HMAC_DRBG mechanism** from NIST SP
800-90A inside a teaching wrapper and never modifies its math. Everything alarming comes
from the *seed*: duplicate complete state and two machines can become one; starve the
input distribution and the output can become guessable.

> The generator did nothing wrong. Nobody attacked it.
```

Full README: https://github.com/systemslibrarian/crypto-lab-entropy-collapse/blob/HEAD/README.md

---

## Quantum Entropy

- **slug**: `crypto-lab-quantum-entropy`
- **repo**: https://github.com/systemslibrarian/crypto-lab-quantum-entropy
- **live**: https://systemslibrarian.github.io/crypto-lab-quantum-entropy/
- **commit_sha**: `16d70f44788fc301f51ebeeed14c4ddc6954d950` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS  ·  **level**: advanced  ·  **--accent**: #6154dc
- **MISSING FIELDS**: verification

**Name (H1)**: Quantum Entropy  — _read from index.html_

**Subtitle**: QRNG · min-entropy · randomness extraction  — _read from index.html_

**Description**: Use a modeled beam-splitter source to explore entropy measurements, von Neumann debiasing and Toeplitz extraction. The model supplies the assumptions behind the calculated bound on distance from uniform.  — _read from index.html_

**Why it matters**: Quantum measurements can supply randomness. A physical device can introduce bias, dependence or information leakage. A key-generation security claim depends on the source model, readout and what an adversary can observe. This simulation lets you vary the first two imperfections and see how they affect the entropy budget.  — _read from index.html_

**Card copy**: Model a beam-splitter quantum random-number generator, account for its min-entropy, extract with Toeplitz hashing and explore failing health tests. Compare conditional key-derivation bounds with explicit assumptions and corrected converse limits.

**Chips**: QRNG · Min-Entropy · Toeplitz Extractor · SP 800-90B

**Implements**: Toeplitz extractor `src/entropy/toeplitz.ts:21`, von Neumann extractor `src/entropy/vonneumann.ts:15`

**Attacks shown**: _none derived_

**References**: BB84, E91, HKDF, One-time pad, Pairing

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-642-55220-5_6` — first seen README.md:141 (2×)
- `10.1016/0022-0000(79` — first seen README.md:138 (2×)
- `10.1103/PhysRevX.6.011020` — first seen README.md:134 (2×)
- `10.1109/TIT.2011.2158473` — first seen README.md:139 (2×)
- `10.1145/3398726` — first seen README.md:135 (2×)
- `10.48550/arxiv.2508.21498` — first seen README.md:140 (2×)
- `10.6028/NIST.SP.800-90B` — first seen README.md:136 (2×)
- `10.6028/NIST.SP.800-90C` — first seen README.md:137 (2×)
- `arXiv:2508.21498` — first seen README.md:140 (2×)
- `doi.org/10.1007/978-3-642-55220-5_6` — first seen README.md:141 (2×)
- `doi.org/10.1016/0022-0000(79` — first seen README.md:138 (2×)
- `doi.org/10.1103/PhysRevX.6.011020` — first seen README.md:11 (3×)
- `doi.org/10.1109/TIT.2011.2158473` — first seen README.md:139 (2×)
- `doi.org/10.1145/3398726` — first seen README.md:135 (2×)
- `doi.org/10.48550/arxiv.2508.21498` — first seen README.md:140 (2×)
- `doi.org/10.6028/NIST.SP.800-90B` — first seen README.md:136 (3×)
- `doi.org/10.6028/NIST.SP.800-90C` — first seen README.md:137 (2×)
- `eprint.iacr.org/2013/708` — first seen README.md:122 (1×)
- `EUROCRYPT 2014` — first seen README.md:141 (2×)
- `NIST SP 800-90B` — first seen README.md:7 (8×)
- `NIST SP 800-90C` — first seen README.md:137 (3×)
- `SP 800-22` — first seen README.md:135 (3×)
- `SP 800-90B` — first seen README.md:23 (15×)
- `SP 800-90C` — first seen README.md:7 (4×)
- `SP800-90B` — first seen README.md:118 (1×)

**README — What Can Go Wrong**:

```text
- **Interpreting a bit count as guesswork.** For 256 independent bits with P(1) = 0.53, the Shannon entropy is about 255.3 bits. The block min-entropy is about 234.5 bits, so the most likely block has probability about 2⁻²³⁴·⁵. The average number of guesses requires the probabilities of all blocks and their guess order.
- **Debiasing a dependent source.** For a stationary binary source, the two unequal adjacent pairs have equal marginal probabilities. A particular finite sample can still be unbalanced and successive retained bits can remain dependent. A constant source emits no retained bits.
- **Measuring your own input and calling it a bound.** An empirical bias or an in-sample predictor score is a diagnostic, not a min-entropy guarantee for the input distribution. The extraction budget must come from a validated model or assessment — here, the exact most-likely-path bound of the configured model.
- **Extracting more than you have.** Exceeding the entropy budget rapidly weakens the Leftover Hash Lemma guarantee: under this lab's convention, ε = ½·√(2^(m−k)) is 0.5 at m = k, about 0.7071 at m = k + 1, and 1 at m = k + 2. The upper bound becomes mathematically vacuous at m ≥ k + 2; a bound below 1 can still miss a cryptographic target by an enormous margin. The lab's accept/warn thresholds are teaching policy, not the vacuity boundary. The theorem requires a uniform seed independent of the source; no output-facing test establishes those assumptions.
- **Claiming more entropy than the device has.** Health-test cutoffs derive from the claim; claim H = 1 for a 53/47 device and the APT false-alarms ~1,000× its nominal 2⁻²⁰ rate. Commissioning ties the claim to the model bound, and degradation below the claim is flagged instead of silently reinterpreted.
- **Confusing health tests with entropy estimation.** RCT/APT detect death and gross degradation. A manufacturer-keyed PRNG can pass both while remaining predictable to its manufacturer.
```

**Claims tested** (e2e/claims.spec.ts, 28 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:148
    - :148 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:194
    - :194 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:204
    - :204 `toBe` expected `total` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:228
    - :228 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:230
    - :230 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:234
    - :234 `toEqual` expected `[]` _(expression)_
- `the detector counts partition the emitted photons, and the diagram agrees` — e2e/claims.spec.ts:241
    - :251 `toBe` expected `STREAM_LEN` _(expression)_
    - :252 `toBe` expected `total` _(expression)_
    - :255 `toBe` expected `pct(ones / total)` _(expression)_
    - :256 `toBe` expected _no expected value_ _(none)_
    - :263 `toBeCloseTo` expected `100, 1` _(expression)_
    - :264 `toBe` expected `pct(ones / total)` _(expression)_
    - :270 `toMatch` expected `/^[01]{1024}$/` _(regex)_
    - :271 `toBe` expected `total` _(expression)_
- `re-emitting redraws the stream and every panel follows it` — e2e/claims.spec.ts:274
    - :281 `toBe` expected `before.total` _(expression)_
    - :283 `toBe` expected `beforeStream` _(expression)_
    - :287 `toBe` expected `pct(after.p)` _(expression)_
- `both entropy numbers are recomputed from the bias the page measured` — e2e/claims.spec.ts:294
    - :300 `toBe` expected `pct(p)` _(expression)_
    - :301 `toBe` expected `'${fmt(hSh)} bits/bit'` _(expression)_
    - :302 `toBe` expected `'${fmt(hMin)} bits/bit'` _(expression)_
    - :306 `toBe` expected `pct(Math.max(p, 1 - p))` _(expression)_
    - :307 `toBeCloseTo` expected `Math.max(p, 1 - p), 12` _(expression)_
    - :310 `expect` expected _no expected value_ _(none)_
    - :314 `toBe` expected `fmt(hSh)` _(expression)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :317 `toBe` expected `'${fmt(hSh)} bits/bit'` _(expression)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :321 `expect` expected _no expected value_ _(none)_
- `the headline tracks the live measurement after the bias changes` — e2e/claims.spec.ts:324
    - :331 `expect` expected _no expected value_ _(none)_
    - :336 `toBe` expected `fmt(hSh)` _(expression)_
    - :337 `toBe` expected `first` _(expression)_
    - :339 `toBe` expected `'${fmt(hSh)} bits/bit'` _(expression)_
    - :343 `toBe` expected `'2^−${fmt(k, 1)}'` _(expression)_
    - :344 `expect` expected _no expected value_ _(none)_
- `the chargeable figure is the model bound, and panels 2 and 4 quote the same k` — e2e/claims.spec.ts:347
    - :356 `toBe` expected `'2^−${fmt(k, 1)}'` _(expression)_
    - :357 `toBe` expected `'${fmt(k, 1)} bits'` _(expression)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
- `von Neumann conserves pairs: bits kept + discarded pairs = pairs read` — e2e/claims.spec.ts:371
    - :380 `toBe` expected `total / 2` _(expression)_
    - :383 `toBe` expected `pct(kept / total)` _(expression)_
    - :384 `toBe` expected `'model expected (1−q)p(1−p) = 24.9%'` _(literal)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :398 `toBe` expected `true` _(expression)_
    - :399 `toBe` expected `false` _(expression)_
    - :400 `toBe` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
- `the step animation and its running tally describe the same pairs` — e2e/claims.spec.ts:406
    - :408 `toHaveCount` expected `24` _(literal)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :427 `expect` expected _no expected value_ _(none)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :432 `toBe` expected `'✕'` _(literal)_
    - :435 `expect` expected _no expected value_ _(none)_
    - :436 `toBe` expected `b1 === '0' ? '0' : '1'` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :449 `toBe` expected `STEPS` _(expression)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :454 `toHaveCount` expected `0` _(literal)_
    - :455 `toHaveCount` expected `0` _(literal)_
- `a streaky source passes the bias check while the dependence verdict rejects` — e2e/claims.spec.ts:458
    - :466 `toBe` expected `'80'` _(literal)_
    - :467 `toBe` expected `'80%'` _(literal)_
    - :468 `toContainText` expected `'chance to copy the previous bit'` _(literal)_
    - :482 `toMatch` expected `/^✓ PASS — /` _(regex)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :484 `toMatch` expected `/^✕ dependence detected — predictor guesses [\d.]+% of output bits$/` _(regex)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :487 `expect` expected _no expected value_ _(none)_
    - :489 `expect` expected _no expected value_ _(none)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :497 `toBe` expected `5.0` _(literal)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :502 `toBe` expected `'0'` _(literal)_
    - :503 `toBe` expected `'0%'` _(literal)_
    - :505 `toMatch` expected `/^✓ no first-order dependence detected/` _(regex)_
    - :506 `expect` expected _no expected value_ _(none)_
- `the entropy budget, its bar and the LHL receipt are one consistent ledger` — e2e/claims.spec.ts:513
    - :521 `toBe` expected `String(m)` _(expression)_
    - :522 `toBe` expected `String(m)` _(expression)_
    - :523 `toBe` expected `'${fmt(k, 1)} bits'` _(expression)_
    - :526 `toBe` expected `'${fmt(k - m, 1)} bits'` _(expression)_
    - :527 `toBe` expected `sci(lhlEpsilon(k, m))` _(expression)_
    - :531 `expect` expected _no expected value_ _(none)_
    - :532 `expect` expected _no expected value_ _(none)_
    - :533 `expect` expected _no expected value_ _(none)_
    - :534 `expect` expected _no expected value_ _(none)_
- `the accept / warn / reject policy lines land on the right side of ε` — e2e/claims.spec.ts:538
    - :547 `expect` expected _no expected value_ _(none)_
    - :548 `toBe` expected `'✓ ε ≤ ${sci(eps)} — at or below this lab’s 2⁻³² accept line'` _(expression)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :551 `toBe` expected `'⚠ ε ≤ ${sci(eps)} — thin margin under this lab’s policy'` _(expression)_
    - :553 `expect` expected _no expected value_ _(none)_
    - :554 `toBe` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
- `overdrawing the budget is refused, and the overdraft is named` — e2e/claims.spec.ts:565
    - :571 `expect` expected _no expected value_ _(none)_
    - :572 `toBe` expected `'Vacuous (bound ≥ 1)'` _(literal)_
    - :573 `expect` expected _no expected value_ _(none)_
    - :576 `expect` expected _no expected value_ _(none)_
    - :581 `toBe` expected `'${m} bits output ✓'` _(expression)_
    - :582 `expect` expected _no expected value_ _(none)_
    - :583 `toBe` expected `'✕ REJECT — the bound is vacuous'` _(literal)_
    - :584 `expect` expected _no expected value_ _(none)_
- `extraction emits exactly m bits and row 0 reproduces the first of them` — e2e/claims.spec.ts:587
    - :595 `expect` expected _no expected value_ _(none)_
    - :596 `toHaveLength` expected `m / 4` _(expression)_
    - :597 `expect` expected _no expected value_ _(none)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :608 `toBe` expected `Number(parity)` _(expression)_
    - :609 `toBe` expected `bit` _(expression)_
    - :610 `toBe` expected `Number(bit)` _(expression)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :614 `toHaveCount` expected `Math.min(12, m) * 28` _(expression)_
- `changing extraction length clears the old output, matrix and result` — e2e/claims.spec.ts:618
    - :620 `toContainText` expected `'128 bits from 256 raw bits'` _(literal)_
    - :623 `toContainText` expected `'Output length changed'` _(literal)_
    - :624 `toHaveCount` expected `0` _(literal)_
    - :625 `expect` expected _no expected value_ _(none)_
    - :627 `expect` expected _no expected value_ _(none)_
    - :628 `toBe` expected `'✕ REJECT — the bound is vacuous'` _(literal)_
    - :631 `toContainText` expected `'256 bits from 256 raw bits'` _(literal)_
- `no retained bits produces no bias estimate or positive diagnostic` — e2e/claims.spec.ts:634
    - :641 `toHaveText` expected `'(no pairs survived)'` _(literal)_
    - :642 `toBe` expected `'—'` _(literal)_
    - :644 `toBe` expected `'— not enough retained bits to score'` _(literal)_
    - :645 `expect` expected _no expected value_ _(none)_
- `a new stream retracts the previous extraction instead of leaving it standing` — e2e/claims.spec.ts:649
    - :653 `expect` expected _no expected value_ _(none)_
    - :654 `toBe` expected `'128 bits output ✓'` _(literal)_
    - :660 `toBe` expected `'(stream changed — press “Draw fresh seed & extract”)'` _(literal)_
    - :661 `toBe` expected `''` _(literal)_
    - :662 `toHaveCount` expected `0` _(literal)_
    - :664 `toBe` expected `'—'` _(literal)_
    - :665 `expect` expected _no expected value_ _(none)_
- `the health cutoffs are the commissioned claim run through the SP 800-90B formulas` — e2e/claims.spec.ts:672
    - :683 `toBe` expected `Math.floor((k / BLOCK_LEN) * 1000) / 1000` _(expression)_
    - :684 `toBe` expected `Number(fmt(k / BLOCK_LEN, 3))` _(expression)_
    - :685 `expect` expected _no expected value_ _(none)_
    - :686 `expect` expected _no expected value_ _(none)_
    - :689 `toBe` expected `'C = ${rctCutoff(claimed)}'` _(expression)_
    - :690 `toBe` expected `'1 + ⌈20 / ${fmt(claimed, 3)}⌉'` _(expression)_
    - :691 `toBe` expected `'${APT_WINDOW} / ${aptCutoff(claimed)}'` _(expression)_
    - :695 `toHaveLength` expected `3` _(literal)_
    - :697 `expect` expected _no expected value_ _(none)_
    - :698 `expect` expected _no expected value_ _(none)_
    - :699 `toBe` expected `rctCutoff(claimed)` _(expression)_
    - :702 `expect` expected _no expected value_ _(none)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :704 `toBe` expected `aptCutoff(claimed)` _(expression)_
    - :707 `toBe` expected `STREAM_LEN` _(expression)_
    - :708 `toBe` expected `samples / APT_WINDOW` _(expression)_
    - :710 `expect` expected _no expected value_ _(none)_
    - :711 `expect` expected _no expected value_ _(none)_
- `monitor state accumulates across emissions rather than restarting` — e2e/claims.spec.ts:714
    - :719 `toBe` expected `STREAM_LEN` _(expression)_
    - :724 `toBe` expected `i * STREAM_LEN` _(expression)_
    - :725 `toBe` expected `(i * STREAM_LEN) / APT_WINDOW` _(expression)_
- `a stuck detector fails both tests, latches, and blocks the extractor` — e2e/claims.spec.ts:729
    - :740 `toBe` expected `0` _(literal)_
    - :741 `toBe` expected `STREAM_LEN` _(expression)_
    - :742 `toBe` expected `'100.0%'` _(literal)_
    - :743 `expect` expected _no expected value_ _(none)_
    - :744 `toBe` expected `'100% — stuck!'` _(literal)_
    - :745 `toBe` expected `'0% — silent'` _(literal)_
    - :748 `expect` expected _no expected value_ _(none)_
    - :753 `expect` expected _no expected value_ _(none)_
    - :754 `toBe` expected `rctCutoff(claimed)` _(expression)_
    - :755 `expect` expected _no expected value_ _(none)_
    - :756 `expect` expected _no expected value_ _(none)_
    - :757 `expect` expected _no expected value_ _(none)_
    - :760 `expect` expected _no expected value_ _(none)_
    - :761 `toBe` expected `aptCutoff(claimed)` _(expression)_
    - :762 `expect` expected _no expected value_ _(none)_
    - :763 `expect` expected _no expected value_ _(none)_
    - :767 `toBe` expected `'0.000 bit/sample'` _(literal)_
    - :768 `expect` expected _no expected value_ _(none)_
    - :771 `toBe` expected `'✕ ALARM LATCHED — extractor input blocked'` _(literal)_
    - :772 `toBeDisabled` expected _no expected value_ _(none)_
    - :773 `expect` expected _no expected value_ _(none)_
- `a dead source is charged zero entropy by every panel that reports on it` — e2e/claims.spec.ts:776
    - :781 `toBe` expected `'0.0000 bits/bit'` _(literal)_
    - :782 `toBe` expected `'0.0000 bits/bit'` _(literal)_
    - :783 `toBe` expected `'100.0%'` _(literal)_
    - :784 `toBe` expected `'100%'` _(literal)_
    - :791 `expect` expected _no expected value_ _(none)_
    - :792 `toBe` expected `'⚠ model rate 0.0000 bits/bit'` _(literal)_
    - :793 `expect` expected _no expected value_ _(none)_
    - :797 `toBe` expected `0` _(literal)_
    - :798 `toBe` expected `STREAM_LEN / 2` _(expression)_
    - :799 `toBe` expected `'(no pairs survived)'` _(literal)_
    - :801 `toBe` expected `'✕ no output — equal pairs only'` _(literal)_
    - :802 `toBe` expected `'✕ REJECT — source is dead'` _(literal)_
    - :803 `expect` expected _no expected value_ _(none)_
    - :804 `expect` expected _no expected value_ _(none)_
    - :808 `toBe` expected `'0.0 bits'` _(literal)_
    - :809 `toBe` expected `'Vacuous (bound ≥ 1)'` _(literal)_
    - :810 `toBe` expected `'✕ REJECT — the bound is vacuous'` _(literal)_
- `recommissioning a dead source is refused, and says why` — e2e/claims.spec.ts:813
    - :819 `toBe` expected _no expected value_ _(none)_
    - :824 `toBe` expected `pick(before, 'Claimed H').value` _(expression)_
    - :825 `toBe` expected `pick(before, 'RCT cutoff').value` _(expression)_
    - :826 `toBe` expected `pick(before, 'APT window').value` _(expression)_
    - :827 `toBe` expected _no expected value_ _(none)_
    - :830 `toBeDisabled` expected _no expected value_ _(none)_
- `the latch clears only after BOTH repair and recommissioning` — e2e/claims.spec.ts:833
    - :835 `toBeDisabled` expected _no expected value_ _(none)_
    - :841 `expect` expected _no expected value_ _(none)_
    - :842 `toBe` expected _no expected value_ _(none)_
    - :845 `toBeDisabled` expected _no expected value_ _(none)_
    - :846 `expect` expected _no expected value_ _(none)_
    - :853 `toHaveLength` expected `3` _(literal)_
    - :854 `toMatch` expected `/^✓ PASS/` _(regex)_
    - :855 `toMatch` expected `/^✓ PASS/` _(regex)_
    - :856 `toBe` expected `''` _(literal)_
    - :857 `toBe` expected `''` _(literal)_
    - :858 `toBeEnabled` expected _no expected value_ _(none)_
    - :860 `toBe` expected `STREAM_LEN` _(expression)_
    - :863 `expect` expected _no expected value_ _(none)_
- `the source panel toggle and the health panel both drive the one stuck flag` — e2e/claims.spec.ts:866
    - :870 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :871 `toHaveText` expected `'Stick detector B (failure)'` _(literal)_
    - :878 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :879 `toHaveText` expected `'Un-stick detector B'` _(literal)_
    - :883 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :884 `toHaveText` expected `'Stick detector B (failure)'` _(literal)_
    - :886 `expect` expected _no expected value_ _(none)_
    - :887 `expect` expected _no expected value_ _(none)_
    - :891 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :893 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :894 `toHaveText` expected `'Stick detector B (failure)'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1925 bytes)
- `scripts/challenge-mutations.mjs` (1567 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24788 bytes):

```markdown
**QRNG · min-entropy · randomness extraction.** A *modeled* biased beam-splitter QRNG — the bits come from the browser CSPRNG, not from photons — feeding real entropy accounting and a real extractor that turns a partially predictable stream into fewer bits with an explicit statistical-distance bound.
```

Full README: https://github.com/systemslibrarian/crypto-lab-quantum-entropy/blob/HEAD/README.md

---

## Noise to Numbers

- **slug**: `crypto-lab-noise-to-numbers`
- **repo**: https://github.com/systemslibrarian/crypto-lab-noise-to-numbers
- **live**: https://systemslibrarian.github.io/crypto-lab-noise-to-numbers/
- **commit_sha**: `091f6913bfc3b15803481222e22257aae6896ee1` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS  ·  **level**: advanced  ·  **--accent**: #ff7043
- **MISSING FIELDS**: verification

**Name (H1)**: Noise to Numbers  — _read from index.html_

**Subtitle**: NIST SP 800-90B · entropy assessment  — _read from index.html_

**Description**: Follow physical noise from the circuit to the cryptographic byte — step the modular-multiplication loop, measure a sample, read each min-entropy estimator and its assumptions, break the stream, and watch conditioning stretch bytes without ever adding entropy.  — _read from index.html_

**Why it matters**: Keys are only as unguessable as the noise behind them, and the industry has shipped guessable ones more than once. Debian’s 2008 OpenSSL patch (DSA-1571-1) left the generator seeded by little more than a process id, and the 2012 Mining Your Ps and Qs  — _read from index.html_

**Card copy**: Compare pinned entropy assessments and the limits of their source models, then compute exact XOR bias for correlated binary Markov chains. See why individually balanced bits need not give an unbiased parity.

**Chips**: SP 800-90B · Min-Entropy · Keccak-f[1600] · Modelled Noise Source

**Implements**: Keccak `src/entropy/keccak.ts:52`, SHA-256 `src/entropy/counter-hash.ts:85`, SHA-3 `src/entropy/keccak.ts:230`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: One-time pad `src/ui/padPanel.ts:2`, SHAKE `src/entropy/keccak.ts:8`

**References**: CTR-DRBG, DSA, HMAC-DRBG, MD5, One-time pad, Toeplitz extractor, von Neumann extractor

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1145/1644893.1644896` — first seen README.md:346 (2×)
- `10.46586/tosc.v2017.i3.151-168` — first seen README.md:345 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:350 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:349 (2×)
- `10.6028/NIST.SP.800-90B` — first seen README.md:344 (2×)
- `10.6028/NIST.SP.800-90C` — first seen README.md:348 (2×)
- `arXiv:2112.09376` — first seen src/entropy/estimator-notes.ts:7 (1×)
- `doi.org/10.1145/1644893.1644896` — first seen README.md:346 (2×)
- `doi.org/10.46586/tosc.v2017.i3.151-168` — first seen README.md:345 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:350 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:349 (2×)
- `doi.org/10.6028/NIST.SP.800-90B` — first seen README.md:344 (2×)
- `doi.org/10.6028/NIST.SP.800-90C` — first seen README.md:348 (2×)
- `ePrint 2026/2417` — first seen src/entropy/parity.ts:2 (1×)
- `eprint.iacr.org/2026/2417` — first seen README.md:235 (1×)
- `FIPS 140-3` — first seen README.md:178 (1×)
- `FIPS 180-4` — first seen README.md:350 (2×)
- `FIPS 202` — first seen README.md:46 (8×)
- `NIST SP 800-90B` — first seen README.md:3 (12×)
- `NIST SP 800-90C` — first seen README.md:348 (2×)
- `SP 800-90B` — first seen README.md:15 (24×)
- `SP 800-90C` — first seen README.md:309 (2×)
- `SP800-90B` — first seen README.md:54 (7×)

**Stated limitations (page)**:

- _(honesty, index.html)_ What this lab does not establish

**README — What Can Go Wrong**:

```text
Each of these is a reachable state in the lab, not a hypothetical.

- **A file below the sample minimum.** SP 800-90B §3.1.1 asks for 1,000,000
  samples. The tool *refuses* — exits non-zero and writes an error — and the lab
  shows that refusal rather than a smaller number. `exploratory-short` exists to
  make this visible.
- **Packed bits read as byte samples.** A 1,000,000-sample packed file is
  125,000 bytes. Hand it to the tool as byte samples and you assess 125,000
  samples, not 1,000,000 — one eighth as many, and below the minimum. The
  encoding block in every manifest entry records both forms, both checksums,
  and the exact conversion.
- **The wrong `bits_per_symbol`.** Re-read a fixture at the wrong width in Act 2
  and the lab withdraws its recorded figure, because the figure was measured for
  a different reading of those bytes.
- **An estimate on conditioned output.** It can look high even when its input
  is predictable. Act 5 shows the same model crossing the lab's "high" line
  after conditioning. That result alone establishes neither uniformity nor
  unpredictability. The ledger shows the driver's input allowance and a
  normalized per-cycle budget ceiling, capped at one bit per output bit;
  neither is a measured output entropy or an independence guarantee.
- **A fault that raises the number.** Act 4, measured. A rising figure is not
  evidence that nothing is wrong.
- **An all-zero file.** `all-zero` meets the sample minimum and is still
  refused, for a different reason than a short one: an alphabet of one symbol.
  The lab shows both refusals, because they are different findings.
- **An empty file, a cancelled run, a file over the cap.** Each has its own
  named state; none is silently treated as "zero entropy", which is a different
  claim from "no evidence".

---
```

**Claims tested** (e2e/claims.spec.ts, 31 test(s)):

- `two-tool evidence stays separate from the selected upload and exposes assumptions` — e2e/claims.spec.ts:8
    - :11 `toContainText` expected `'10/10 estimators agree'` _(literal)_
    - :14 `toContainText` expected `counter.overall[0].toFixed(9)` _(expression)_
    - :15 `toContainText` expected `counter.inputSha256` _(expression)_
    - :18 `toContainText` expected `'Not independent'` _(literal)_
    - :20 `expect` expected _no expected value_ _(none)_
    - :22 `toContainText` expected `'IID can be biased'` _(literal)_
    - :23 `toContainText` expected `'Joshua E. Hill'` _(literal)_
    - :120 `toHaveText` expected `'Noise to Numbers'` _(literal)_
    - :121 `toHaveCount` expected `0` _(literal)_
    - :126 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :132 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :133 `toBeHidden` expected _no expected value_ _(none)_
- `the manifest the page renders is the manifest on disk, and it validates` — e2e/claims.spec.ts:147
    - :154 `toHaveCount` expected `0` _(literal)_
    - :172 `toBeCloseTo` expected `expected, 9` _(expression)_
    - :173 `toBeCloseTo` expected `minLit, 9` _(expression)_
    - :175 `toBeCloseTo` expected _no expected value_ _(none)_
    - :181 `toBeCloseTo` expected `minBits, 9` _(expression)_
    - :189 `toBe` expected `true` _(expression)_
    - :190 `expect` expected _no expected value_ _(none)_
- `every displayed figure belongs to the file being viewed (invariant I1)` — e2e/claims.spec.ts:197
    - :203 `toBe` expected `f.encoding.convertedSha256` _(expression)_
    - :211 `toBe` expected _no expected value_ _(none)_
    - :220 `toHaveText` expected _no expected value_ _(none)_
    - :223 `toHaveText` expected _no expected value_ _(none)_
- `Act 3 prints the recorded figures, with units, and the estimator table agrees with them` — e2e/claims.spec.ts:232
    - :249 `toBeCloseTo` expected `o.hAssessed!, 6` _(expression)_
    - :250 `toBeCloseTo` expected `o.assessedBitsPerBit!, 6` _(expression)_
    - :253 `toBeCloseTo` expected `perSample / width, 6` _(expression)_
    - :254 `toContainText` expected _no expected value_ _(none)_
    - :257 `toContainText` expected _no expected value_ _(none)_
    - :265 `toBe` expected `10` _(literal)_
    - :266 `toBeCloseTo` expected `perSample, 6` _(expression)_
    - :269 `toHaveCount` expected `10` _(literal)_
    - :273 `toContainText` expected `'collision entropy, an upper bound on min-entropy'` _(literal)_
    - :274 `toContainText` expected `'minimum across all ten non-IID estimators'` _(literal)_
    - :276 `toHaveCount` expected `1` _(literal)_
    - :279 `toContainText` expected _no expected value_ _(none)_
- `the page never says bare "entropy" where it means min-entropy` — e2e/claims.spec.ts:284
    - :290 `toMatch` expected `/min-entropy/` _(regex)_
- `a below-minimum file shows the tool’s own refusal and NO figure (I6)` — e2e/claims.spec.ts:298
    - :306 `expect` expected _no expected value_ _(none)_
    - :307 `toBe` expected `0` _(literal)_
    - :319 `toHaveText` expected _no expected value_ _(none)_
    - :322 `toContainText` expected `'1,000,000'` _(literal)_
    - :326 `toHaveCount` expected `0` _(literal)_
    - :327 `toHaveCount` expected `0` _(literal)_
    - :328 `toHaveCount` expected `0` _(literal)_
- `a modified file retires the recorded figure and says so (I1)` — e2e/claims.spec.ts:331
    - :338 `toBeVisible` expected _no expected value_ _(none)_
    - :346 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :350 `toHaveCount` expected `0` _(literal)_
    - :357 `toBeVisible` expected _no expected value_ _(none)_
    - :363 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :365 `toHaveText` expected `before` _(expression)_
    - :366 `toHaveCount` expected `0` _(literal)_
- `partial coverage tracks the assessment’s own flag (I2)` — e2e/claims.spec.ts:369
    - :382 `toBe` expected `declined` _(expression)_
    - :387 `toBe` expected `false` _(expression)_
    - :388 `toHaveCount` expected `0` _(literal)_
    - :390 `toHaveCount` expected `0` _(literal)_
    - :398 `toHaveLength` expected `0` _(literal)_
- `the empty file is refused, and is not reported as zero entropy` — e2e/claims.spec.ts:401
    - :412 `toBeVisible` expected _no expected value_ _(none)_
    - :413 `toContainText` expected _no expected value_ _(none)_
    - :416 `toHaveCount` expected `0` _(literal)_
- `provenance is badged on every fixture, and never by colour alone (I3)` — e2e/claims.spec.ts:423
    - :439 `toContainText` expected `'Simulated'` _(literal)_
    - :440 `toHaveCount` expected `1` _(literal)_
    - :448 `toBeVisible` expected _no expected value_ _(none)_
    - :449 `toContainText` expected `'Deterministic'` _(literal)_
    - :451 `toHaveCount` expected `0` _(literal)_
    - :454 `toBe` expected `simulatedText` _(expression)_
- `public fixtures are marked never a secret (I4)` — e2e/claims.spec.ts:457
    - :461 `toBe` expected `true` _(expression)_
- `descriptive statistics are labelled as such and match an independent recomputation` — e2e/claims.spec.ts:476
    - :510 `toBeCloseTo` expected `balance, 5` _(expression)_
    - :522 `toBeCloseTo` expected `r1, 4` _(expression)_
    - :526 `expect` expected _no expected value_ _(none)_
- `the fault table’s movements are the arithmetic of its own two endpoints` — e2e/claims.spec.ts:533
    - :542 `expect` expected _no expected value_ _(none)_
    - :549 `expect` expected _no expected value_ _(none)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :552 `toHaveAttribute` expected `'data-direction', dir` _(expression)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :561 `expect` expected _no expected value_ _(none)_
    - :562 `toHaveText` expected _no expected value_ _(none)_
    - :565 `toHaveText` expected _no expected value_ _(none)_
    - :568 `toBeVisible` expected _no expected value_ _(none)_
- `the headline experiment reports the measured figures against the pinned threshold` — e2e/claims.spec.ts:581
    - :597 `toBeCloseTo` expected `ch, 6` _(expression)_
    - :598 `toBeCloseTo` expected `rn, 6` _(expression)_
    - :610 `expect` expected _no expected value_ _(none)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :616 `toContainText` expected `'FULLY PREDICTABLE'` _(literal)_
    - :617 `toContainText` expected `(shownCh / shownRn).toFixed(2)` _(expression)_
- `the published stream regenerates byte-for-byte in the browser` — e2e/claims.spec.ts:620
    - :624 `toBeVisible` expected _no expected value_ _(none)_
    - :639 `expect` expected _no expected value_ _(none)_
    - :640 `expect` expected _no expected value_ _(none)_
    - :643 `toBe` expected `block0` _(expression)_
    - :644 `toBe` expected `block1` _(expression)_
- `the conditioning ledger multiplies the bytes and never the entropy (I5)` — e2e/claims.spec.ts:647
    - :663 `toHaveText` expected `String(m)` _(expression)_
    - :678 `toBe` expected `a.out * 64` _(expression)_
    - :679 `toBe` expected `256` _(literal)_
    - :682 `toBeCloseTo` expected `a.ent, 1` _(expression)_
    - :685 `toBe` expected `1` _(literal)_
    - :686 `toBeCloseTo` expected `b.ent / b.out, 4` _(expression)_
    - :687 `toContainText` expected `'not a measured output entropy'` _(literal)_
    - :688 `expect` expected _no expected value_ _(none)_
- `conditioning raises the reported figure without changing the source` — e2e/claims.spec.ts:693
    - :700 `expect` expected _no expected value_ _(none)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :709 `expect` expected _no expected value_ _(none)_
    - :710 `expect` expected _no expected value_ _(none)_
    - :711 `expect` expected _no expected value_ _(none)_
    - :712 `toContainText` expected _no expected value_ _(none)_
- `the lab names the patched build rather than claiming NIST’s reference implementation` — e2e/claims.spec.ts:721
    - :729 `toHaveText` expected _no expected value_ _(none)_
    - :732 `toContainText` expected _no expected value_ _(none)_
    - :735 `toBe` expected `true` _(expression)_
- `negative claim: passing statistical tests does not prove unpredictability` — e2e/claims.spec.ts:751
    - :769 `expect` expected _no expected value_ _(none)_
    - :770 `expect` expected _no expected value_ _(none)_
    - :773 `expect` expected _no expected value_ _(none)_
    - :783 `expect` expected _no expected value_ _(none)_
    - :785 `toHaveCount` expected `0` _(literal)_
    - :786 `toHaveCount` expected `0` _(literal)_
    - :787 `toHaveCount` expected `0` _(literal)_
    - :794 `toContainText` expected _no expected value_ _(none)_
    - :797 `toContainText` expected _no expected value_ _(none)_
- `negative claim: every honesty line is on screen, scoped as written` — e2e/claims.spec.ts:810
    - :821 `toHaveCount` expected `expected.length` _(expression)_
    - :824 `toBeVisible` expected _no expected value_ _(none)_
    - :826 `expect` expected _no expected value_ _(none)_
    - :831 `toBeVisible` expected _no expected value_ _(none)_
    - :832 `toBe` expected _no expected value_ _(none)_
- `negative claim: conditioned output is not evidence about the source` — e2e/claims.spec.ts:837
    - :850 `expect` expected _no expected value_ _(none)_
    - :856 `expect` expected _no expected value_ _(none)_
    - :857 `toHaveCount` expected `0` _(literal)_
    - :861 `toBeVisible` expected _no expected value_ _(none)_
    - :862 `expect` expected _no expected value_ _(none)_
- `negative claim: a public pad gives zero secrecy` — e2e/claims.spec.ts:869
    - :876 `toContainText` expected `'DECRYPTED'` _(literal)_
    - :877 `toContainText` expected _no expected value_ _(none)_
    - :882 `toContainText` expected `'NO SECRET WAS USED'` _(literal)_
    - :883 `expect` expected _no expected value_ _(none)_
- `nothing the page believes is hidden is actually painting` — e2e/claims.spec.ts:892
    - :900 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :906 `toEqual` expected `[]` _(expression)_
- `every mutation in the ledger names a real anchor that occurs exactly once` — e2e/claims.spec.ts:909
    - :915 `expect` expected _no expected value_ _(none)_
    - :919 `toBe` expected `1` _(literal)_
    - :920 `toBe` expected _no expected value_ _(none)_
    - :926 `toBe` expected `MUTATIONS.length` _(expression)_
- `a failing or altered fixture retires its predecessor’s assessment` — e2e/claims.spec.ts:929
    - :933 `toContainText` expected `'0.372625'` _(literal)_
    - :939 `toBeVisible` expected _no expected value_ _(none)_
    - :940 `expect` expected _no expected value_ _(none)_
    - :942 `toContainText` expected `'Choose a sample'` _(literal)_
- `a delayed fixture cannot replace a later selection` — e2e/claims.spec.ts:946
    - :974 `toContainText` expected `'0.919220'` _(literal)_
- `short sample Pearson correlations use the actual lagged pairs` — e2e/claims.spec.ts:977
    - :982 `toHaveText` expected `expected` _(expression)_
- `counter regeneration refuses a substituted reference fixture` — e2e/claims.spec.ts:986
    - :993 `toBeVisible` expected _no expected value_ _(none)_
    - :994 `toHaveCount` expected `0` _(literal)_
- `cancelling retires the worker immediately and permits a fresh analysis` — e2e/claims.spec.ts:997
    - :1006 `toContainText` expected `'Analysis cancelled'` _(literal)_
    - :1007 `expect` expected _no expected value_ _(none)_
    - :1008 `toBeEnabled` expected _no expected value_ _(none)_
    - :1010 `toBeVisible` expected _no expected value_ _(none)_
- `public pad verdicts follow valid lengths, current messages and the UTF-8 overlap` — e2e/claims.spec.ts:1013
    - :1018 `toHaveText` expected `'café 🙏'` _(literal)_
    - :1020 `expect` expected _no expected value_ _(none)_
    - :1024 `toBeVisible` expected _no expected value_ _(none)_
    - :1025 `toHaveCount` expected `0` _(literal)_
    - :1030 `toContainText` expected `'3 overlapping UTF-8 bytes'` _(literal)_
    - :1032 `expect` expected _no expected value_ _(none)_
    - :1034 `toContainText` expected `'empty overlap'` _(literal)_
    - :1035 `toHaveCount` expected `0` _(literal)_
- `editing during public-pad hashing retires both pending demonstrations` — e2e/claims.spec.ts:1038
    - :1059 `expect` expected _no expected value_ _(none)_
    - :1060 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `e2e/mutations.ts` (8376 bytes)
- `scripts/check-parity-mutations.mjs` (2607 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27556 bytes):

```markdown
**NIST SP 800-90B · entropy assessment.** Follow physical noise from the circuit
to the cryptographic byte — and see what evidence does and does not support
trusting it.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-noise-to-numbers/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-noise-to-numbers/blob/HEAD/README.md

---

## Pulse Chain

- **slug**: `crypto-lab-pulse-chain`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pulse-chain
- **live**: https://systemslibrarian.github.io/crypto-lab-pulse-chain/
- **commit_sha**: `f5bfe0f5107ed75b290b1b1e50dca8ba76dc59c5` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #4fb3e8
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Pulse Chain  — _read from index.html_

**Subtitle**: NIST Beacon 2.0 · NISTIR 8213 · drand threshold BLS  — _read from index.html_

**Description**: Verify a real NIST beacon pulse until every check passes, then see the one thing those checks cannot prove — whether the operator knew the number first — and how drand’s threshold signatures change who you have to trust.  — _read from index.html_

**Why it matters**: Election audits, lotteries and blockchain committees lean on public randomness, and a beacon whose operator can peek or steer turns a fair draw into a chosen one. Knowing which guarantees are checkable, and which rest on trusting the operator, is the difference between using a beacon and believing one.  — _read from index.html_

**Card copy**: Recompute real NIST Beacon 2.0 random pulses byte by byte, walk their SHA-512 hash chain and skiplist, verify drand rounds with a BLS12-381 pairing, and see what no check proves: whether the operator knew first.

**Chips**: NIST Beacon 2.0 · drand · BLS12-381 · SHA-512

**Implements**: BLS signatures `src/drand/verify.ts:25`, BLS12-381 `src/drand/verify.ts:25`, Hash-to-curve `src/drand/verify.ts:85`, Pairing `src/drand/verify.ts:86`, RSA `src/core/der.ts:114`, SHA-256 `src/drand/verify.ts:48`, SHA-512 `src/nist/verify.ts:62`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Pedersen commitment `src/drand/verify.ts:11`

**References**: Pedersen commitment, Schnorr

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-45682-1_30` — first seen README.md:120 (2×)
- `10.1109/eurosp60621.2024.00020` — first seen README.md:124 (2×)
- `10.1145/3548606.3560656` — first seen README.md:122 (2×)
- `10.1145/3719027.3744852` — first seen README.md:123 (2×)
- `10.17487/RFC8017` — first seen README.md:119 (2×)
- `10.17487/RFC9380` — first seen README.md:121 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:118 (2×)
- `10.6028/NIST.IR.8213-draft` — first seen README.md:117 (2×)
- `ASIACRYPT 2001` — first seen README.md:120 (2×)
- `doi.org/10.1007/3-540-45682-1_30` — first seen README.md:120 (2×)
- `doi.org/10.1109/eurosp60621.2024.00020` — first seen README.md:124 (2×)
- `doi.org/10.1145/3548606.3560656` — first seen README.md:122 (2×)
- `doi.org/10.1145/3719027.3744852` — first seen README.md:123 (2×)
- `doi.org/10.17487/RFC8017` — first seen README.md:119 (2×)
- `doi.org/10.17487/RFC9380` — first seen README.md:121 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:118 (2×)
- `doi.org/10.6028/NIST.IR.8213-draft` — first seen README.md:117 (2×)
- `FIPS 180-4` — first seen README.md:96 (3×)
- `RFC 8017` — first seen README.md:119 (3×)
- `RFC 9380` — first seen README.md:96 (7×)
- `rfc9380` — first seen README.md:14 (7×)

**README — What Can Go Wrong**:

```text
- **Trusting the spec text over the deployment.** A verifier written from NISTIR 8213's prose (8-byte lengths, `uint64` external status, PEM-hashed `certificateId`) rejects every real pulse. This lab only found the deployed layout by testing variants against published values.
- **Hash chain mistaken for authenticity.** Anyone can extend or re-hash a chain. Use an independently trusted anchor for the history and a trusted verification key to establish origin. For example, and the signatures in the pinned post-rotation sample fail verification against the named certificate.
- **Skiplist without self-hashes.** Algorithm 6 checks only the links between entries. A path whose pulses do not each hash to their own `outputValue` proves nothing, so the lab checks both.
- **Operator foreknowledge.** NIST's engine holds each value before release. The precommitment stops it changing its mind after committing; it does not stop it choosing what to commit, or skipping a pulse.
- **Mixing drand schemes.** Using the wrong DST, group, or chained/unchained message format makes valid rounds fail, or makes a verifier accept a round under the wrong chain. Act 5 and the unit tests exercise each.
- **v2 drand responses omit `randomness`.** Deriving it as `SHA-256(signature)` is correct, but there is then nothing published to compare against. This lab keeps the v1 value for that comparison.
- **Threshold collusion.** If at least t drand members collude they can compute rounds early; the signature stays unique for the fixed key and exact message. A quorum can also withhold it, affecting liveness.
```

**Claims tested** (e2e/claims.spec.ts, 43 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:72
    - :72 `toHaveAttribute` expected `'data-ready', 'true'` _(expression)_
- `Act 1 — the recomputed outputValue` — e2e/claims.spec.ts:82
- `both printed values equal an independent SHA-512 of the newest pulse` — e2e/claims.spec.ts:83
    - :88 `toBe` expected `p.outputValue` _(expression)_
    - :89 `toBe` expected `p.outputValue` _(expression)_
    - :90 `toBe` expected `independent` _(expression)_
    - :91 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
- `the byte map’s offsets sum to the signed length an independent serializer produces` — e2e/claims.spec.ts:94
    - :99 `toHaveLength` expected `19` _(literal)_
    - :104 `expect` expected _no expected value_ _(none)_
    - :105 `toBe` expected `signedBytes(p).length` _(expression)_
    - :107 `toHaveLength` expected `8` _(literal)_
- `the 8-byte draft layout fails with OUTPUT_MISMATCH and widens every prefix` — e2e/claims.spec.ts:110
    - :112 `toHaveAttribute` expected `'data-code', 'OUTPUT_MISMATCH'` _(expression)_
    - :113 `toContainText` expected `'8-byte length prefixes'` _(literal)_
    - :117 `toHaveLength` expected `16` _(literal)_
    - :119 `toBe` expected `NIST.recent.at(-1).outputValue` _(expression)_
- `one flipped bit is named as the cause, and flipping back restores the match` — e2e/claims.spec.ts:122
    - :125 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :126 `toContainText` expected `'produces a different SHA-512 digest in this example'` _(literal)_
    - :129 `toBe` expected `nistOutput(p)` _(expression)_
    - :131 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
- `Act 2 — rewriting history` — e2e/claims.spec.ts:135
- `arrival: every row passes, independently re-derived` — e2e/claims.spec.ts:136
    - :137 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :140 `toBe` expected `run[i - 1].outputValue` _(expression)_
    - :141 `toBe` expected `run[i - 1].precommitmentValue` _(expression)_
    - :143 `toHaveCount` expected `run.length` _(expression)_
- `a rewrite is caught by exactly the three checks the page names` — e2e/claims.spec.ts:146
    - :150 `toContainText` expected `'REWRITE DETECTED'` _(literal)_
    - :151 `toContainText` expected `'3 independent checks'` _(literal)_
    - :153 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :154 `toHaveAttribute` expected `'data-code', 'SIG_INVALID'` _(expression)_
    - :155 `toHaveAttribute` expected `'data-code', 'PRECOMMIT_MISMATCH'` _(expression)_
    - :157 `toHaveAttribute` expected `'data-code', 'LINK_BROKEN'` _(expression)_
    - :162 `toBe` expected `false` _(expression)_
    - :163 `toBe` expected `true` _(expression)_
    - :165 `toHaveCount` expected `4` _(literal)_
- `retirement: a different target undoes the rewrite and says so` — e2e/claims.spec.ts:168
    - :170 `toContainText` expected `'REWRITE DETECTED'` _(literal)_
    - :172 `toContainText` expected `'INTACT'` _(literal)_
    - :173 `toContainText` expected `'previous rewrite was undone'` _(literal)_
- `no-op guard: re-selecting the same target keeps the rewrite` — e2e/claims.spec.ts:176
    - :179 `toContainText` expected `'REWRITE DETECTED'` _(literal)_
    - :181 `toContainText` expected `'REWRITE DETECTED'` _(literal)_
    - :182 `toContainText` expected `'undone'` _(literal)_
- `Act 3 — skiplist` — e2e/claims.spec.ts:186
- `the stat equals the rows, and every hop is independently carried by a link` — e2e/claims.spec.ts:187
    - :190 `toContainText` expected `String(n)` _(expression)_
    - :192 `toBe` expected `path.length` _(expression)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :197 `toContainText` expected _no expected value_ _(none)_
    - :200 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
- `dropping a pulse breaks the path at the hop it names` — e2e/claims.spec.ts:203
    - :206 `toHaveAttribute` expected `'data-code', 'SKIPLIST_BROKEN'` _(expression)_
    - :207 `toContainText` expected `'from #${path[9].pulseIndex} to #${path[11].pulseIndex}'` _(expression)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :210 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
- `Act 4 — the negative claim (§4.1d)` — e2e/claims.spec.ts:214
- `pulse #1925733: every check passes, and the page says what that does not show` — e2e/claims.spec.ts:215
    - :217 `toBeChecked` expected _no expected value_ _(none)_
    - :219 `toBeVisible` expected _no expected value_ _(none)_
    - :222 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :224 `toHaveCount` expected `0` _(literal)_
    - :228 `toBe` expected `p.certificateId` _(expression)_
    - :229 `toBe` expected `true` _(expression)_
    - :231 `toHaveText` expected `/VERIFIED — NIST ALREADY HELD THE LOCAL INPUT/` _(regex)_
    - :232 `toHaveAttribute` expected `'data-verdict', 'warn'` _(expression)_
    - :234 `toBeVisible` expected _no expected value_ _(none)_
    - :235 `toContainText` expected `'cannot tell us when the engine knew the complete outputValue'` _(literal)_
    - :238 `toBe` expected `prev.precommitmentValue` _(expression)_
    - :239 `toContainText` expected `'pulse #${prev.pulseIndex}'` _(expression)_
- `the newest pulse: hashes pass, origin fails with SIG_SIZE_MISMATCH, and no negative-claim fixture` — e2e/claims.spec.ts:242
    - :244 `toContainText` expected `'NAMED CERTIFICATE FAILS'` _(literal)_
    - :245 `toHaveAttribute` expected `'data-code', 'SIG_SIZE_MISMATCH'` _(expression)_
    - :246 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :247 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :248 `toHaveCount` expected `0` _(literal)_
    - :252 `toBe` expected `4096` _(literal)_
    - :253 `toBe` expected `2048` _(literal)_
    - :254 `toContainText` expected `'4096-bit signature'` _(literal)_
    - :255 `toContainText` expected `'2048-bit key'` _(literal)_
- `the rotation pulse names both status flags` — e2e/claims.spec.ts:258
    - :260 `toContainText` expected `'statusCode 6'` _(literal)_
    - :261 `toContainText` expected `'gap'` _(literal)_
    - :262 `toContainText` expected `'certificateId changed'` _(literal)_
- `Act 5 — drand` — e2e/claims.spec.ts:266
- `VALID ROUND agrees with an independent pairing check, and randomness with SHA-256` — e2e/claims.spec.ts:267
    - :269 `toContainText` expected `'Round ${r.round.toLocaleString('en-US')}'` _(expression)_
    - :274 `toBe` expected `true` _(expression)_
    - :275 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :276 `toBe` expected `r.v1Randomness` _(expression)_
    - :277 `toContainText` expected `r.v1Randomness` _(expression)_
    - :278 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
- `a wrong round and a wrong previous signature are each rejected with PAIRING_MISMATCH` — e2e/claims.spec.ts:281
    - :284 `toHaveAttribute` expected `'data-code', 'PAIRING_MISMATCH'` _(expression)_
    - :285 `toHaveCount` expected `0` _(literal)_
    - :286 `toHaveAttribute` expected `'data-verdict', 'warn'` _(expression)_
    - :288 `toContainText` expected `'LOCAL LINK MATCHES'` _(literal)_
    - :290 `toHaveAttribute` expected `'data-code', 'PAIRING_MISMATCH'` _(expression)_
    - :291 `toContainText` expected `'LINK UNVERIFIED'` _(literal)_
- `the first recent round verifies without evidence of a predecessor link` — e2e/claims.spec.ts:294
    - :296 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :297 `toHaveAttribute` expected `'data-verdict', 'warn'` _(expression)_
    - :298 `toContainText` expected `'PREDECESSOR MISSING'` _(literal)_
- `round 1 is anchored at the genesis seed the chain info publishes` — e2e/claims.spec.ts:301
    - :303 `toContainText` expected `'ANCHORED AT GENESIS'` _(literal)_
    - :304 `toBe` expected `DRAND.default.info.genesis_seed` _(expression)_
- `quicknet verifies unchained, and the chained-only control is disabled` — e2e/claims.spec.ts:307
    - :309 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :310 `toBeDisabled` expected _no expected value_ _(none)_
    - :311 `toHaveCount` expected `0` _(literal)_
- `Act 6 — threshold uniqueness` — e2e/claims.spec.ts:315
- `the page’s group signature verifies independently under the page’s group key` — e2e/claims.spec.ts:316
    - :317 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :323 `toBe` expected `true` _(expression)_
- `two different quorums print the same signature, and the summary counts one distinct value` — e2e/claims.spec.ts:326
    - :329 `toHaveCount` expected `3` _(literal)_
    - :331 `toContainText` expected `'signers {3, 4, 5}'` _(literal)_
    - :332 `toBe` expected `first` _(expression)_
    - :334 `toHaveLength` expected `2` _(literal)_
    - :335 `toBe` expected `1` _(literal)_
    - :337 `toHaveAttribute` expected `'data-distinct', '1'` _(expression)_
    - :338 `toHaveAttribute` expected `'data-valid', '2'` _(expression)_
    - :339 `toContainText` expected `'1 distinct value'` _(literal)_
- `below threshold is rejected and names the threshold` — e2e/claims.spec.ts:342
    - :345 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :346 `toContainText` expected `'below the threshold of 3'` _(literal)_
- `retirement: changing the signer set clears the old verdict and says so` — e2e/claims.spec.ts:349
    - :350 `toHaveCount` expected `1` _(literal)_
    - :352 `toHaveCount` expected `0` _(literal)_
    - :353 `toContainText` expected `'has been cleared'` _(literal)_
- `The four properties` — e2e/claims.spec.ts:357
- `the NIST verifiability cell reflects the Act 4 signature result, not prose` — e2e/claims.spec.ts:358
    - :360 `toHaveAttribute` expected `'data-level', 'partial'` _(expression)_
    - :363 `toContainText` expected `sigText` _(expression)_
- `the NIST liveness cell’s gap equals the fixture timestamps` — e2e/claims.spec.ts:366
    - :368 `toContainText` expected `'${gap} missing pulses'` _(expression)_
- `[hidden] probe: nothing marked hidden is painted` — e2e/claims.spec.ts:372
    - :374 `toBe` expected `0` _(literal)_
- `Guided experiment` — e2e/claims.spec.ts:377
    - :381 `toBeVisible` expected _no expected value_ _(none)_
- `ships unstarted, and step 1 verifies pulse #1925733 on all five checks` — e2e/claims.spec.ts:384
    - :385 `toHaveCount` expected `0` _(literal)_
    - :388 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :390 `toHaveText` expected `/VERIFIED/` _(regex)_
    - :393 `toContainText` expected `'#${p.pulseIndex}'` _(expression)_
    - :395 `toBe` expected `true` _(expression)_
- `step 2: one flipped bit fails exactly the three checks that cover it` — e2e/claims.spec.ts:398
    - :403 `toHaveAttribute` expected `'data-code', 'OUTPUT_MISMATCH'` _(expression)_
    - :404 `toHaveAttribute` expected `'data-code', 'PRECOMMIT_MISMATCH'` _(expression)_
    - :405 `toHaveAttribute` expected `'data-code', 'SIG_INVALID'` _(expression)_
    - :406 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :407 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :408 `toContainText` expected `'3 of 5 checks fail'` _(literal)_
    - :412 `toBe` expected `NIST.preRotation.at(-2).precommitmentValue` _(expression)_
- `step 3 (negative claim): everything passes, and the page says NIST knew first` — e2e/claims.spec.ts:415
    - :422 `toBeVisible` expected _no expected value_ _(none)_
    - :425 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :427 `toHaveCount` expected `0` _(literal)_
    - :428 `toHaveAttribute` expected `'data-verdict', 'warn'` _(expression)_
    - :430 `toContainText` expected `'NIST already held the local random input'` _(literal)_
    - :431 `toHaveText` expected `'Nothing failed. That is the lesson.'` _(literal)_
    - :434 `toContainText` expected `'${prev.timeStamp.slice(11, 16)} UTC'` _(expression)_
    - :435 `toContainText` expected `'${p.timeStamp.slice(11, 16)} UTC'` _(expression)_
    - :436 `toBe` expected `prev.precommitmentValue` _(expression)_
- `step 4: two quorums print one signature; two operators print none` — e2e/claims.spec.ts:439
    - :449 `toContainText` expected `'2 OF 3'` _(literal)_
    - :450 `toHaveCount` expected `0` _(literal)_
    - :456 `toHaveLength` expected `2` _(literal)_
    - :457 `toBe` expected `1` _(literal)_
    - :458 `toContainText` expected `'2 different quorums, one signature'` _(literal)_
    - :459 `toContainText` expected `'These checks cannot tell you when the operator knew the complete output.'` _(literal)_
- `Live deployment finding` — e2e/claims.spec.ts:463
- `every row but the signature passes, and the wording stays narrow` — e2e/claims.spec.ts:464
    - :467 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :469 `toHaveAttribute` expected `'data-code', 'SIG_SIZE_MISMATCH'` _(expression)_
    - :470 `toContainText` expected `'Observed: ${NIST.rotation.timeStamp.slice(0, 10)}'` _(expression)_
    - :471 `toContainText` expected `'Rechecked: ${NIST.fetchedAt.slice(0, 10)}'` _(expression)_
    - :474 `toContainText` expected `'signature is ${Buffer.from(p.signatureValue, 'hex').length * 8} bits'` _(expression)_
    - :475 `toContainText` expected `'${cert.publicKey.asymmetricKeyDetails?.modulusLength} bits'` _(expression)_
    - :477 `toContainText` expected `'Origin cannot be verified against the certificate the pulse names'` _(literal)_
    - :478 `toContainText` expected `'not a claim that the beacon is compromised'` _(literal)_
- `the tamper row closes the comparison with both beacons holding` — e2e/claims.spec.ts:481
    - :483 `toHaveAttribute` expected `'data-level', 'holds'` _(expression)_
    - :485 `toHaveAttribute` expected `'href', '#finding'` _(expression)_
- `failed RSA verification cannot leave an intact chain or a verified lesson` — e2e/claims.spec.ts:489
    - :492 `toHaveCount` expected `8` _(literal)_
    - :493 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :494 `toContainText` expected `'8 checks failed'` _(literal)_
    - :497 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :498 `toHaveCount` expected `0` _(literal)_
- `a skiplist with matching stored links still requires matching pulse hashes` — e2e/claims.spec.ts:501
    - :506 `toBe` expected `true` _(expression)_
    - :511 `toHaveCount` expected `0` _(literal)_
    - :512 `toHaveCount` expected `1` _(literal)_
    - :513 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 19349 bytes):

```markdown
**NIST Beacon 2.0 · NISTIR 8213 · drand threshold BLS**

Recompute real NIST Randomness Beacon pulses byte by byte, walk their SHA-512 hash chain and skiplist, verify real drand League of Entropy rounds with a BLS12-381 pairing, and find the one thing no check can tell you: whether the operator knew the number first.

> Not production crypto — a teaching demo. To consume a beacon, use the operator's maintained client and pin its keys.
```

Full README: https://github.com/systemslibrarian/crypto-lab-pulse-chain/blob/HEAD/README.md

---

## Good Randomness

- **slug**: `crypto-lab-good-randomness`
- **repo**: https://github.com/systemslibrarian/crypto-lab-good-randomness
- **live**: https://systemslibrarian.github.io/crypto-lab-good-randomness/
- **commit_sha**: `580c616c7c3cbdc2345291ddcad7b015f2931056` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS  ·  **level**: beginner  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: Good Randomness  — _read from index.html_

**Subtitle**: CSPRNG · seeds · why a guessable key is no key  — _read from index.html_

**Description**: See why looking random is not enough. Compare a key generated by the browser with one generated from a four-digit PIN. Both can pass the same four checks. Try all 10,000 PINs to recover the predictable key.  — _read from index.html_

**Why it matters**: Every secret you have rests on a number nobody can guess. Real TLS and SSH hosts have shipped keys that were guessable anyway, with nothing wrong in the cryptography and nothing visibly wrong in the keys.  — _read from index.html_

**Card copy**: Compare two 32-byte keys using four checks on their bytes. A browser-generated key can flag a pattern by chance. A key generated from a four-digit PIN can pass every check and still be guessed.

**Chips**: ChaCha20 · CSPRNG · Seed Recovery · WebCrypto

**Implements**: AES `src/crypto/cipher.ts:29`, AES-GCM `src/crypto/cipher.ts:38`, ChaCha20 `src/crypto/chacha20.ts:86`, SHA-256 `src/crypto/seeded.ts:66`

**Attacks shown**: _none derived_

**References**: MD5, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-69710-1_12` — first seen README.md:380 (2×)
- `10.1137/0213053` — first seen README.md:378 (2×)
- `10.1145/1644893.1644896` — first seen README.md:383 (2×)
- `10.17487/RFC8439` — first seen README.md:382 (4×)
- `10.46586/tosc.v2017.i1.506-544` — first seen README.md:379 (2×)
- `10.46586/tosc.v2020.i3.175-196` — first seen README.md:381 (4×)
- `doi.org/10.1007/3-540-69710-1_12` — first seen README.md:380 (2×)
- `doi.org/10.1137/0213053` — first seen README.md:378 (2×)
- `doi.org/10.1145/1644893.1644896` — first seen README.md:383 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:382 (2×)
- `doi.org/10.46586/tosc.v2017.i1.506-544` — first seen README.md:379 (2×)
- `doi.org/10.46586/tosc.v2020.i3.175-196` — first seen README.md:381 (2×)
- `RFC 8439` — first seen README.md:18 (15×)

**README — What it does NOT prove**:

```text
The lab declares one **negative claim**, and demonstrates it rather than disclaiming it:

> Passing those four checks establishes nothing about whether a generator can be predicted.
> ChaCha20's output looks like this whether its key came from the operating system or from a
> four-digit PIN, and this page has just rebuilt one of the two from a number a stranger can
> count to.

It is scoped to the construction on the page — these four checks, this generator — and not to the
field. "No test of output can detect a weak seed" would be a stronger claim than this page
demonstrates.

Step 3 shows that **Source B can pass all four checks and still have a guessable key**.
Source A's sample has its own four measured results. The reference-vector panel separately
reports whether this build agrees with the published ChaCha20 examples.

Three more things the lab is explicit about in-page:

- **A 256-bit key is not 256 bits of security.** Length is a ceiling on how many values are
  possible; it says nothing about how many the process could actually produce. Here: ten
  thousand.
- **Hashing a PIN adds no choices.** SHA-256 of the PIN supplies the ChaCha20 key.
  The first 32 bytes of the resulting stream form Source B's AES key. At a known nonce,
  10,000 PINs give at most 10,000 possible keys.
- **The checks are real and they do work.** A separate panel runs the same four over a counter
  and watches two of them catch it — which is what makes their silence beside Source B
  informative rather than merely unhelpful. It also shows that an obviously broken generator
  still *passed* two of the four.
```

**README — What Can Go Wrong**:

```text
- **Seeding from the clock.** The failure this lab models most directly. If an attacker can
  narrow the seed to a 24-hour window at millisecond resolution, there are 86,400,000 possible timestamps. A 256-bit output still comes from that same set of possible starting values.
- **Seeding from a PID, a counter, or a serial number.** Same shape, usually a smaller space.
- **Hashing the seed and calling it fixed.** Addressed in-page, because it is the most common
  objection: a hash spreads a value out, it does not create choices that were never there.
- **Falling back to `Math.random()` when WebCrypto is unavailable.** The exact defect this lab
  warns about, so `src/crypto/real.ts` throws rather than falling back, and the page reports the
  environment as unavailable instead of quietly carrying on.
- **Trusting a statistical test battery as evidence of a good seed.** It is evidence about
  output. A guessable seed is a property of the process.
- **A result that outlived its inputs.** Not a cryptographic failure, but the quiet way a demo
  starts lying: every verdict here records what it was computed from and is replaced by a
  retirement notice when that changes. One door the comparison cannot watch is a search still
  running while the keys are remade — a basis captured *after* the inputs moved is
  indistinguishable from one that never moved — so Step 2's button is held inert for the
  duration rather than the comparison being made cleverer.
- **A result reported for an experiment that never ran.** This page shipped with exactly that,
  and it is worth recording rather than quietly fixing. Recovering Source B set one flag, Step 2
  read that flag for *both* columns, and Source A was immediately stamped "ten thousand guesses
  found nothing here" with no Source A search having happened. A claims test even required that
  label — a test pinning the bug, which is the failure §4.1b names. Each column now carries its
  own result, a column with no result says `Not searched yet`, and `M8` restores the defect to
  keep the fix honest. In a lab whose whole argument is that a check which has not looked must
  not read like a check that looked and found nothing, it was the worst defect available.
- **Two machines with the same starting state.** Out of scope here and the subject of **Entropy
  Collapse**; this lab is the one that establishes why it matters.
```

**Claims tested** (e2e/claims.spec.ts, 54 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:143
    - :143 `toHaveAttribute` expected `'aria-valuenow', '10000'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:150
    - :150 `expect` expected _no expected value_ _(none)_
- `what the page says on arrival` — e2e/claims.spec.ts:154
- `the recipe box arrives holding a word, not an empty string` — e2e/claims.spec.ts:155
    - :161 `toHaveValue` expected `'monday'` _(literal)_
- `every number the prose quotes comes from the code, not from the sentence` — e2e/claims.spec.ts:164
    - :172 `expect` expected _no expected value_ _(none)_
    - :173 `toBe` expected `1` _(literal)_
    - :174 `toBe` expected `'10,000'` _(literal)_
    - :177 `toBe` expected `1` _(literal)_
    - :178 `toBe` expected `'4'` _(literal)_
    - :182 `toBe` expected `Number(spaces[0]!.replace(/,/g, ''))` _(expression)_
    - :186 `toHaveCount` expected `claimed` _(expression)_
- `the on-ramp says what is real and names the one thing that is deliberate` — e2e/claims.spec.ts:189
    - :197 `expect` expected _no expected value_ _(none)_
    - :198 `expect` expected _no expected value_ _(none)_
    - :199 `expect` expected _no expected value_ _(none)_
    - :201 `toMatch` expected `/four-digit PIN/` _(regex)_
    - :202 `toMatch` expected `/nonce is fixed at zero/` _(regex)_
    - :203 `expect` expected _no expected value_ _(none)_
    - :205 `expect` expected _no expected value_ _(none)_
- `nothing has been computed except the pinned cases` — e2e/claims.spec.ts:208
    - :211 `toBe` expected `'absent'` _(literal)_
    - :214 `toBeVisible` expected _no expected value_ _(none)_
- `Step 1: the dice, and what the second roll proves` — e2e/claims.spec.ts:218
- `the real dice are dice, and the bytes account for themselves` — e2e/claims.spec.ts:219
    - :223 `toBeVisible` expected _no expected value_ _(none)_
    - :226 `toHaveLength` expected `5` _(literal)_
    - :227 `expect` expected _no expected value_ _(none)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :236 `toBe` expected `faces.length` _(expression)_
    - :239 `expect` expected _no expected value_ _(none)_
- `the same recipe gives the same dice, and the page compares them for you` — e2e/claims.spec.ts:242
    - :248 `toBeVisible` expected _no expected value_ _(none)_
    - :250 `toHaveCount` expected `0` _(literal)_
    - :254 `toBeVisible` expected _no expected value_ _(none)_
    - :255 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :261 `toHaveLength` expected `5` _(literal)_
    - :262 `toEqual` expected `first` _(expression)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
- `a different recipe gives different dice` — e2e/claims.spec.ts:276
    - :286 `toEqual` expected `monday` _(expression)_
    - :288 `toContainText` expected `'tuesday'` _(literal)_
- `an empty recipe is refused, and the page names the cause` — e2e/claims.spec.ts:291
    - :297 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :298 `toHaveText` expected `'NOTHING TO START FROM'` _(literal)_
    - :301 `toContainText` expected `'nothing here to be deterministic about'` _(literal)_
    - :303 `toHaveCount` expected `0` _(literal)_
- `Step 2: two keys, and the panel that must not give the game away` — e2e/claims.spec.ts:307
- `both columns pass all four checks, and each count matches its own rows` — e2e/claims.spec.ts:308
    - :324 `toBe` expected `4` _(literal)_
    - :325 `toBe` expected `4` _(literal)_
    - :326 `toHaveText` expected `'${passed} of ${total} checks passed'` _(expression)_
    - :329 `toMatch` expected `/\d/` _(regex)_
    - :335 `toBe` expected `'BOTH PASSED ALL 4 CHECKS'` _(literal)_
    - :340 `toHaveLength` expected `2` _(literal)_
    - :341 `toHaveLength` expected `64` _(literal)_
    - :342 `toBe` expected `tight(keys[0]!)` _(expression)_
- `the two columns are IDENTICAL in everything but their labels` — e2e/claims.spec.ts:345
    - :360 `toEqual` expected `shape[0]!.rowClasses` _(expression)_
    - :361 `toEqual` expected `shape[0]!.states` _(expression)_
    - :362 `toBe` expected `shape[0]!.colClass` _(expression)_
    - :363 `toBe` expected `0` _(literal)_
    - :364 `toBe` expected `0` _(literal)_
- `the panel carries NO verdict tone until Step 3 resolves it` — e2e/claims.spec.ts:367
    - :374 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :375 `toHaveCount` expected `0` _(literal)_
    - :376 `toHaveCount` expected `0` _(literal)_
    - :377 `toHaveCount` expected `0` _(literal)_
    - :379 `toContainText` expected `'Looking random is not evidence of anything'` _(literal)_
    - :384 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :385 `toHaveCount` expected `2` _(literal)_
    - :389 `toContainText` expected `pin` _(expression)_
    - :391 `toContainText` expected `'put there by Step 3, not by the checks'` _(literal)_
- `Source A is never reported as searched until it has been` — e2e/claims.spec.ts:408
    - :415 `toHaveText` expected `'Not searched yet'` _(literal)_
    - :416 `toContainText` expected `'found nothing'` _(literal)_
    - :418 `toHaveCount` expected `0` _(literal)_
    - :420 `expect` expected _no expected value_ _(none)_
    - :421 `expect` expected _no expected value_ _(none)_
    - :426 `toContainText` expected `'10,000 guesses found nothing here'` _(literal)_
- `the other order is just as truthful: Source A first` — e2e/claims.spec.ts:429
    - :438 `toContainText` expected _no expected value_ _(none)_
    - :441 `toHaveText` expected _no expected value_ _(none)_
    - :446 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :447 `toContainText` expected `'SOURCE A HELD — AND THAT SETTLES NOTHING'` _(literal)_
    - :450 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :451 `toContainText` expected _no expected value_ _(none)_
- `both results are retired together when the keys change` — e2e/claims.spec.ts:456
    - :462 `toHaveCount` expected `2` _(literal)_
    - :467 `toHaveCount` expected `0` _(literal)_
    - :468 `toHaveAttribute` expected _no expected value_ _(none)_
- `the obviously bad generator is caught, and the page counts what it still passed` — e2e/claims.spec.ts:474
    - :481 `toBeVisible` expected _no expected value_ _(none)_
    - :484 `toHaveAttribute` expected `'data-tone', 'held'` _(expression)_
    - :494 `toBe` expected `4` _(literal)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :496 `toBe` expected `total` _(expression)_
    - :497 `toHaveText` expected _no expected value_ _(none)_
    - :500 `toContainText` expected `'still PASSED ${passing} of the ${total}'` _(expression)_
    - :515 `toHaveClass` expected `/check-row-bad/` _(regex)_
    - :516 `toHaveText` expected _no expected value_ _(none)_
    - :521 `toContainText` expected `'A check passing has never meant very much'` _(literal)_
- `the one-in-two guess names Source B either way, and refuses to congratulate` — e2e/claims.spec.ts:524
    - :532 `toHaveClass` expected `/pill-bad/` _(regex)_
    - :533 `toContainText` expected `'Source B is the seeded one'` _(literal)_
    - :534 `toContainText` expected `'Real keys arrive without headings'` _(literal)_
    - :537 `toHaveClass` expected `/pill-ok/` _(regex)_
    - :542 `toContainText` expected `'You read the label, not the bytes'` _(literal)_
    - :543 `toContainText` expected `'this was not a blind test'` _(literal)_
    - :544 `toContainText` expected `'one-in-two'` _(literal)_
- `Step 3: the recovery, checked by an independent route` — e2e/claims.spec.ts:548
- `the gate note names what is missing, and the controls are really inert` — e2e/claims.spec.ts:549
    - :556 `toContainText` expected `'Make the two keys in Step 2'` _(literal)_
    - :558 `toBeDisabled` expected _no expected value_ _(none)_
    - :561 `toBeHidden` expected _no expected value_ _(none)_
    - :563 `toBeEnabled` expected _no expected value_ _(none)_
- `exactly one of the four candidate PINs opens the message` — e2e/claims.spec.ts:567
    - :574 `toHaveLength` expected `4` _(literal)_
    - :581 `toBeVisible` expected _no expected value_ _(none)_
    - :587 `toHaveLength` expected `1` _(literal)_
    - :588 `toHaveLength` expected `3` _(literal)_
- `a wrong guess establishes NOTHING, and the page says so` — e2e/claims.spec.ts:591
    - :604 `toBeVisible` expected _no expected value_ _(none)_
    - :610 `expect` expected _no expected value_ _(none)_
    - :614 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :615 `toHaveText` expected `'REJECTED'` _(literal)_
    - :616 `toContainText` expected `'${missed} was not it'` _(expression)_
    - :617 `toContainText` expected `'not that the key is sound'` _(literal)_
    - :618 `toContainText` expected `'You have ruled out one number'` _(literal)_
    - :621 `toContainText` expected `'own integrity check'` _(literal)_
    - :622 `toContainText` expected `'Nothing compared it with the real key'` _(literal)_
    - :624 `toHaveCount` expected `0` _(literal)_
- `the recovered key is real: rebuilt and the message opened by OpenSSL` — e2e/claims.spec.ts:627
    - :634 `toMatch` expected `/^\d{4}$/` _(regex)_
    - :656 `toBe` expected `keyHex` _(expression)_
    - :660 `toBe` expected `plaintext` _(expression)_
    - :667 `toBe` expected `seededKeyOnScreen` _(expression)_
    - :670 `toHaveText` expected _no expected value_ _(none)_
    - :673 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
- `the recovery reports its cost honestly: the try it hit on AND the whole space` — e2e/claims.spec.ts:676
    - :690 `toBe` expected `Number(pin) + 1` _(expression)_
    - :695 `toHaveAttribute` expected `'aria-valuemax', '10000'` _(expression)_
    - :696 `toHaveAttribute` expected `'aria-valuenow', '10000'` _(expression)_
    - :697 `toHaveText` expected `'10,000 of 10,000 tried'` _(literal)_
    - :698 `expect` expected _no expected value_ _(none)_
    - :701 `expect` expected _no expected value_ _(none)_
    - :712 `expect` expected _no expected value_ _(none)_
    - :713 `expect` expected _no expected value_ _(none)_
    - :714 `expect` expected _no expected value_ _(none)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :717 `expect` expected _no expected value_ _(none)_
- `the same search against the real key finds nothing, and proves it did the work` — e2e/claims.spec.ts:720
    - :728 `toBeVisible` expected _no expected value_ _(none)_
    - :731 `toHaveAttribute` expected `'data-tone', 'held'` _(expression)_
    - :732 `toHaveText` expected `'NOTHING TO FIND'` _(literal)_
    - :737 `expect` expected _no expected value_ _(none)_
    - :738 `toHaveAttribute` expected `'aria-valuenow', '10000'` _(expression)_
    - :741 `expect` expected _no expected value_ _(none)_
    - :742 `expect` expected _no expected value_ _(none)_
    - :744 `toHaveCount` expected `0` _(literal)_
- `the negative claim: looking random establishes nothing` — e2e/claims.spec.ts:769
- `every check passes, and the key is recovered anyway` — e2e/claims.spec.ts:770
    - :778 `toBeVisible` expected _no expected value_ _(none)_
    - :784 `toHaveCount` expected `0` _(literal)_
    - :785 `toHaveCount` expected `0` _(literal)_
    - :802 `toHaveCount` expected `4` _(literal)_
    - :803 `toHaveCount` expected `4` _(literal)_
    - :804 `toHaveCount` expected `0` _(literal)_
    - :807 `toHaveCount` expected `4` _(literal)_
    - :809 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :812 `expect` expected _no expected value_ _(none)_
    - :817 `toBeVisible` expected _no expected value_ _(none)_
    - :818 `toContainText` expected `'establishes nothing about whether a generator can be predicted'` _(literal)_
    - :819 `toContainText` expected `'four-digit PIN'` _(literal)_
    - :820 `expect` expected _no expected value_ _(none)_
    - :829 `toContainText` expected `'no error code to show you here'` _(literal)_
    - :830 `toContainText` expected `'Nothing failed'` _(literal)_
- `the recap states the limit as a rule, not only as this one result` — e2e/claims.spec.ts:833
    - :839 `toHaveCount` expected `4` _(literal)_
    - :842 `toHaveLength` expected `3` _(literal)_
    - :843 `expect` expected _no expected value_ _(none)_
    - :846 `toContainText` expected `'The output looks random'` _(literal)_
    - :847 `toContainText` expected `'how many keys could have been produced'` _(literal)_
- `a result always describes inputs that are still on screen` — e2e/claims.spec.ts:851
- `making the keys again supersedes everything downstream` — e2e/claims.spec.ts:852
    - :860 `toBe` expected `'fresh'` _(literal)_
    - :861 `toBe` expected `'fresh'` _(literal)_
    - :868 `toBe` expected `'stale'` _(literal)_
    - :869 `toBe` expected `'stale'` _(literal)_
    - :870 `toContainText` expected `'OUT OF DATE'` _(literal)_
    - :872 `toContainText` expected `'Search again'` _(literal)_
    - :876 `toBe` expected `'fresh'` _(literal)_
- `changing the recipe retires the roll it was about` — e2e/claims.spec.ts:879
    - :883 `toBe` expected `'fresh'` _(literal)_
    - :886 `toBe` expected `'stale'` _(literal)_
    - :888 `toContainText` expected _no expected value_ _(none)_
- `re-entering the SAME recipe does not retire a fresh result` — e2e/claims.spec.ts:893
    - :897 `toBe` expected `'fresh'` _(literal)_
    - :901 `toBe` expected `'fresh'` _(literal)_
    - :908 `toBe` expected `'fresh'` _(literal)_
- `nothing can move the ground under a running search` — e2e/claims.spec.ts:911
    - :923 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :925 `toBeDisabled` expected _no expected value_ _(none)_
    - :932 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :934 `toBeEnabled` expected _no expected value_ _(none)_
- `the finish link waits for BOTH halves of Step 3` — e2e/claims.spec.ts:938
    - :945 `toHaveCount` expected `0` _(literal)_
    - :948 `toBeVisible` expected _no expected value_ _(none)_
- `a [hidden] element really is not rendered` — e2e/claims.spec.ts:951
    - :962 `toEqual` expected `[]` _(expression)_
- `what one attempt looks like` — e2e/claims.spec.ts:966
- `the attacker is shown what it was handed BEFORE it runs` — e2e/claims.spec.ts:967
    - :970 `toHaveCount` expected `0` _(literal)_
    - :975 `toBeVisible` expected _no expected value_ _(none)_
    - :977 `toBeVisible` expected _no expected value_ _(none)_
    - :978 `toContainText` expected `'no key, no PIN, no message'` _(literal)_
- `a rejected guess shows the key it really built` — e2e/claims.spec.ts:981
    - :992 `toBeVisible` expected _no expected value_ _(none)_
    - :998 `expect` expected _no expected value_ _(none)_
    - :1006 `toHaveLength` expected `64` _(literal)_
    - :1011 `toBe` expected `built` _(expression)_
    - :1017 `toBe` expected `real` _(expression)_
- `the comparison that is the remedy` — e2e/claims.spec.ts:1021
- `names the decision row, and scopes what the null result proves` — e2e/claims.spec.ts:1022
    - :1045 `toHaveCount` expected `5` _(literal)_
    - :1054 `toHaveLength` expected `2` _(literal)_
    - :1055 `toBe` expected `cells[1]` _(expression)_
    - :1060 `toHaveText` expected `'${passed} of 4 passed'` _(expression)_
    - :1062 `toHaveText` expected `'2 of 4 passed'` _(literal)_
    - :1064 `toBe` expected `started[1]` _(expression)_
    - :1066 `toContainText` expected `'keep the encryption, change where the key starts'` _(literal)_
    - :1071 `toContainText` expected `'Only one row describes a decision'` _(literal)_
    - :1072 `toContainText` expected `'One row differs'` _(literal)_
    - :1079 `toBe` expected `3` _(literal)_
    - :1083 `toContainText` expected _no expected value_ _(none)_
- `the comparison is not drawn before both halves exist` — e2e/claims.spec.ts:1088
    - :1097 `toHaveCount` expected `0` _(literal)_
- `the pinned cases, and what they are allowed to claim` — e2e/claims.spec.ts:1101
- `the headline counts its own rows, and separates published from derived` — e2e/claims.spec.ts:1102
    - :1116 `toBe` expected `rows` _(expression)_
    - :1117 `toBe` expected `ok` _(expression)_
    - :1118 `toBe` expected `Number(total)` _(expression)_
    - :1119 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :1125 `toBe` expected `rows` _(expression)_
    - :1126 `expect` expected _no expected value_ _(none)_
    - :1127 `toContainText` expected `'${published} of the ${rows} are published vectors'` _(expression)_
    - :1128 `toContainText` expected `'The other ${derived} are this lab’s own'` _(expression)_
- `the must-differ half exists, and says what it is for` — e2e/claims.spec.ts:1131
    - :1138 `expect` expected _no expected value_ _(none)_
    - :1139 `expect` expected _no expected value_ _(none)_
    - :1140 `toContainText` expected _no expected value_ _(none)_
- `the source is RFC 8439, and the page admits the transcription was checked` — e2e/claims.spec.ts:1145
    - :1150 `expect` expected _no expected value_ _(none)_
    - :1151 `toHaveAttribute` expected _no expected value_ _(none)_
    - :1158 `expect` expected _no expected value_ _(none)_
    - :1159 `expect` expected _no expected value_ _(none)_
- `the vocabulary this lab deliberately does not use` — e2e/claims.spec.ts:1171
- `counts tries, and never quotes entropy or a test battery` — e2e/claims.spec.ts:1172
    - :1195 `expect` expected _no expected value_ _(none)_
    - :1198 `expect` expected _no expected value_ _(none)_
    - :1199 `expect` expected _no expected value_ _(none)_
- `does not teach that determinism is the defect` — e2e/claims.spec.ts:1202
    - :1210 `expect` expected _no expected value_ _(none)_
    - :1211 `expect` expected _no expected value_ _(none)_
    - :1215 `toContainText` expected _no expected value_ _(none)_
- `never claims that hashing a guessable seed helps` — e2e/claims.spec.ts:1220
    - :1229 `expect` expected _no expected value_ _(none)_
    - :1232 `expect` expected _no expected value_ _(none)_
    - :1237 `expect` expected _no expected value_ _(none)_
    - :1238 `expect` expected _no expected value_ _(none)_
    - :1239 `expect` expected _no expected value_ _(none)_
    - :1244 `expect` expected _no expected value_ _(none)_
    - :1245 `expect` expected _no expected value_ _(none)_
    - :1248 `expect` expected _no expected value_ _(none)_
    - :1249 `expect` expected _no expected value_ _(none)_
- `passing claims are scoped to the four checks this page ran` — e2e/claims.spec.ts:1252
    - :1263 `expect` expected _no expected value_ _(none)_
    - :1264 `expect` expected _no expected value_ _(none)_
    - :1265 `expect` expected _no expected value_ _(none)_
    - :1266 `expect` expected _no expected value_ _(none)_
    - :1270 `expect` expected _no expected value_ _(none)_
    - :1271 `expect` expected _no expected value_ _(none)_
    - :1272 `expect` expected _no expected value_ _(none)_
    - :1275 `expect` expected _no expected value_ _(none)_
    - :1276 `expect` expected _no expected value_ _(none)_
    - :1281 `expect` expected _no expected value_ _(none)_
    - :1282 `expect` expected _no expected value_ _(none)_
    - :1284 `expect` expected _no expected value_ _(none)_
    - :1290 `expect` expected _no expected value_ _(none)_
    - :1291 `expect` expected _no expected value_ _(none)_
    - :1292 `expect` expected _no expected value_ _(none)_
    - :1293 `expect` expected _no expected value_ _(none)_
- `the real-world line is scoped to what really happened` — e2e/claims.spec.ts:1298
    - :1303 `expect` expected _no expected value_ _(none)_
    - :1304 `expect` expected _no expected value_ _(none)_
    - :1306 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (8462 bytes)
- `mutations/mutations.json` (21713 bytes)
- `scripts/check-challenge-mutations.mjs` (9932 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 33192 bytes):

```markdown
A key is only a secret because nobody can guess it. This lab draws one 32-byte key from the
browser's own CSPRNG (**`crypto.getRandomValues`**) and another from a real **ChaCha20** stream
started at a four-digit PIN, applies four checks to each sample,
and then recovers the second key by trying all 10,000 possible PINs. Its **Challenge** lets
students write that recovery in Python, run it against fresh games, and measure the result.

**Live demo:** <https://systemslibrarian.github.io/crypto-lab-good-randomness/>

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-good-randomness/blob/HEAD/README.md

---

## Prime Witness

- **slug**: `crypto-lab-prime-witness`
- **repo**: https://github.com/systemslibrarian/crypto-lab-prime-witness
- **live**: https://systemslibrarian.github.io/crypto-lab-prime-witness/
- **commit_sha**: `5e5583cd3e9a5de629a2f8f83ada1fb467e9fff2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #93dbb4
- **MISSING FIELDS**: verification

**Name (H1)**: '+escape(title)+'  — _read from src/ui/ui.ts_

**Subtitle**: '+escape(subtitle)+'  — _read from src/ui/ui.ts_

**Description**: '+escape(intro)+'  — _read from src/ui/ui.ts_

**Why it matters**: '+escape(why)+'  — _read from src/ui/ui.ts_

**Card copy**: Count Miller–Rabin lying bases, test fixed-base lists, and measure probable-prime generation. Then build and independently check a recursive proof for a small prime.

**Chips**: Miller–Rabin · Fermat Test · Prime Certificates · Prime Generation

**Implements**: Fermat primality test `src/primality/fermat.ts:2`, Miller–Rabin `src/primality/millerRabin.ts:11`

**Attacks shown**: _none derived_

**References**: RSA

**Standards body**: _none_

**Implementation**: local BigInt primality engines

**Spec citations, exactly as written**:

- `10.1016/0022-314x(80` — first seen README.md:143 (2×)
- `10.1090/mcom/3134` — first seen README.md:144 (2×)
- `10.1090/s0025-5718-1993-1189518-9` — first seen README.md:147 (2×)
- `10.1137/0204018` — first seen README.md:149 (2×)
- `10.1145/3243734.3243787` — first seen README.md:145 (2×)
- `10.1145/3372297.3417264` — first seen README.md:146 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:148 (2×)
- `doi.org/10.1016/0022-314x(80` — first seen README.md:143 (3×)
- `doi.org/10.1090/mcom/3134` — first seen README.md:144 (2×)
- `doi.org/10.1090/s0025-5718-1993-1189518-9` — first seen README.md:147 (2×)
- `doi.org/10.1137/0204018` — first seen README.md:149 (2×)
- `doi.org/10.1145/3243734.3243787` — first seen README.md:145 (2×)
- `doi.org/10.1145/3372297.3417264` — first seen README.md:146 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:148 (3×)
- `eprint.iacr.org/2018/749` — first seen README.md:89 (2×)
- `FIPS 186-5` — first seen README.md:20 (9×)
- `fips186` — first seen src/main.ts:5 (2×)
- `RFC 3526` — first seen README.md:125 (1×)

**Stated limitations (page)**:

- _(scope-note, src/ui/ui.ts)_ Teaching scope. Real computations in your browser. Not production cryptography. JavaScript BigInt is not constant-time. Nothing secret is persisted.

**README — What Can Go Wrong**:

```text
- A fixed list used beyond its proven strict bound accepts known composites. The list and bound are pinned together in tests.
- Fermat accepts every coprime base for a Carmichael number.
- An exhausted Miller–Rabin chain can prove compositeness without producing a factor.
- Random-candidate posterior error estimates in FIPS Table B.1 are **not** the adversarial fixed-composite 4^-t bound.
- A certificate can turn a small probable-prime claim into a proof, provided its factorization and recursive subproofs are actually checked. The generator's trial division is not used by the verifier. See Pratt's [original paper](https://boole.stanford.edu/pub/SucCert.pdf) and the [Archive of Formal Proofs entry (2013; revised 2024)](https://isa-afp.org/entries/Pratt_Certificate.html); this browser implementation is not formally verified.
- The stronger φ(n)/4 strong-liar bound excludes 9; the all-base quarter bound has a different denominator.
- BigInt is not constant-time. The browser RNG is not established as a FIPS-validated DRBG. No secrets are persisted.
- Workers are terminated on cancellation; changed inputs retire old verdicts. In degraded worker-unavailable mode, bounded computation can occupy the main thread.
```

**Claims tested** (e2e/claims.spec.ts, 12 test(s)):

- `the proof verdict follows the current certificate text` — e2e/claims.spec.ts:3
    - :11 `toHaveCount` expected `0` _(literal)_
    - :14 `toContainText` expected `'recursive certificate checks pass'` _(literal)_
    - :17 `toContainText` expected `'base case for 2'` _(literal)_
    - :19 `toHaveCount` expected `0` _(literal)_
    - :21 `toContainText` expected `'recursive certificate checks pass'` _(literal)_
    - :22 `toContainText` expected `'Top candidate: 97'` _(literal)_
- `editable certificate is independently checked and tampering retires proof` — e2e/claims.spec.ts:24
    - :27 `toContainText` expected `'PROVEN PRIME'` _(literal)_
    - :29 `toBe` expected `'97'` _(literal)_
    - :30 `toBe` expected `96n` _(expression)_
    - :33 `toHaveCount` expected `0` _(literal)_
    - :35 `toContainText` expected `'Input refused'` _(literal)_
    - :38 `toContainText` expected `'composite input'` _(literal)_
- `chain squares and recovered factor independently agree` — e2e/claims.spec.ts:40
- `exhausted chain stops after s values` — e2e/claims.spec.ts:41
- `Fermat negative claim and exact liar fractions` — e2e/claims.spec.ts:42
- `fixed list accepts a factored composite and states the limitation` — e2e/claims.spec.ts:43
- `density mean matches rows and estimate retains ln2` — e2e/claims.spec.ts:44
- `probable-prime verdict is hedged and FIPS profile is accurately scoped` — e2e/claims.spec.ts:45
- `input refusal, tabs and no-op retirement` — e2e/claims.spec.ts:46
- `direct primality decisions do not display an uncomputed square chain` — e2e/claims.spec.ts:48
    - :55 `toContainText` expected `verdict` _(expression)_
    - :56 `toContainText` expected `'No modular squaring was needed'` _(literal)_
    - :57 `toContainText` expected `'Odd d'` _(literal)_
    - :58 `toHaveCount` expected `0` _(literal)_
- `preset changes retire proof and square controls keep keyboard focus` — e2e/claims.spec.ts:62
    - :69 `expect` expected _no expected value_ _(none)_
    - :72 `expect` expected _no expected value_ _(none)_
    - :73 `toContainText` expected `'PROVEN PRIME'` _(literal)_
    - :75 `expect` expected _no expected value_ _(none)_
    - :76 `toHaveCount` expected `3` _(literal)_
    - :79 `toHaveCount` expected `0` _(literal)_
    - :80 `toContainText` expected `'Retired: inputs changed'` _(literal)_
- `an exact small-number check prevails over the generator’s probable result` — e2e/claims.spec.ts:83
    - :101 `toHaveClass` expected `/alarm/` _(regex)_
    - :102 `toContainText` expected `'COMPOSITE — independent trial division'` _(literal)_
    - :103 `toContainText` expected `'65535'` _(literal)_
    - :104 `toContainText` expected `'PROBABLY PRIME'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (9920 bytes)
- `scripts/challenge-mutations.mjs` (7283 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)
- `scripts/mutations.json` (1423 bytes)
- `scripts/mutations.mjs` (2275 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15699 bytes):

```markdown
Fermat · Miller–Rabin · Carmichael numbers
```

Full README: https://github.com/systemslibrarian/crypto-lab-prime-witness/blob/HEAD/README.md

---

## Pseudorandom Code

- **slug**: `crypto-lab-pseudorandom-code`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pseudorandom-code
- **live**: https://systemslibrarian.github.io/crypto-lab-pseudorandom-code/
- **commit_sha**: `36deba594aabe0968de85b218d072f43b5c06b1f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS | ATTACKS | STEGANOGRAPHY  ·  **level**: advanced  ·  **--accent**: #9ccc65
- **MISSING FIELDS**: verification

**Name (H1)**: Pseudorandom Code  — _read from index.html_

**Subtitle**: Zero-bit LDPC PRC · ePrint 2024/235 · Attack-II from ePrint 2025/2283  — _read from index.html_

**Description**: Build the real sparse parity-check key, watch P&middot;G = 0  — _read from index.html_

**Why it matters**: Undetectable and robust pull against each other: the detector needs many low-weight parity checks that codewords satisfy slightly more often than chance, and at sizes anyone can actually run, those checks leave fingerprints in the public key. A proof that holds asymptotically does not tell you whether the instance you shipped has the property.  — _read from index.html_

**Card copy**: A pseudorandom error-correcting code: Christ and Gunn's zero-bit LDPC construction beside its 2025 weak-key distinguisher, where the randomness tests pass and the public key alone still gives the codewords away.

**Chips**: LDPC Pseudorandom Code · Sparse Parity Checks · Zero-Bit Detection · Weak-Key Distinguisher

**Implements**: UNKNOWN

**Attacks shown**: Key recovery `src/ui/choosePanel.ts:138`

**Comment-only (named in code comments, not executed)**: Information-set decoding `src/prc/seams.ts:71`, One-time pad `src/prc/keygen.ts:46`

**References**: BIKE, Classic McEliece, Information-set decoding

**Standards body**: _none_

**Implementation**: UNKNOWN

**Spec citations, exactly as written**:

- `10.1007/978-3-031-68391-6_10` — first seen README.md:239 (3×)
- `10.1145/3717823.3718309` — first seen README.md:240 (2×)
- `10.1145/3798129.3800916` — first seen README.md:242 (2×)
- `10.48550/arxiv.2611.39688` — first seen README.md:243 (2×)
- `10.6028/NIST.SP.800-22r1a` — first seen README.md:244 (2×)
- `CRYPTO 2024` — first seen README.md:25 (1×)
- `doi.org/10.1007/978-3-031-68391-6_10` — first seen README.md:239 (2×)
- `doi.org/10.1145/3717823.3718309` — first seen README.md:240 (2×)
- `doi.org/10.1145/3798129.3800916` — first seen README.md:242 (2×)
- `doi.org/10.48550/arxiv.2611.39688` — first seen README.md:243 (2×)
- `doi.org/10.6028/NIST.SP.800-22r1a` — first seen README.md:244 (2×)
- `ePrint 2024/235` — first seen README.md:25 (5×)
- `ePrint 2025/2283` — first seen index.html:18 (5×)
- `eprint.iacr.org/2025/2283` — first seen README.md:241 (3×)
- `NIST SP 800-22 Rev 1a` — first seen README.md:76 (2×)
- `SP 800-22` — first seen src/prc/randomness.ts:50 (2×)

**README — What Can Go Wrong**:

```text
**Undetectable and robust pull against each other, and the squeeze is tightest exactly where you can
run it.** The detector needs many low-weight parity checks that codewords satisfy slightly more often
than chance. Low weight is what makes the checks informative — a weight-`t` check is unsatisfied with
probability `1/2 − (1−2η)^t/2`, which climbs toward `1/2` as `t` grows — and low weight is also what
makes the appended rows of `G` come from a small set. At `n = 4096, η = 0.05` the trade-off is
visible in one row of the exhibit-6 table: `t = 3` tolerates substitutions up to `δ ≈ 0.150` and is
weak with probability 1; `t = 8` is weak with probability 0.31 and tolerates `δ ≈ 0.033`. An
asymptotic guarantee does not tell you whether a concrete instance has the property.

**Acceptance is not a sharp step at the threshold.** This is a property of this key distribution at
small `n`, observed here rather than stated by either paper. Each of the `k` information positions
sits in about `r(t−1)/k` checks — roughly 198 at `n = 4096, t = 3` — so a single noise bit landing on
one flips about two hundred checks at once. The syndrome weight therefore moves in steps of that size
and has a long right tail: in a 300-codeword run at `η = 0.05` the mean is near 552 and the heaviest
syndrome observed was 1,222, where independent checks would have put the maximum within about 65 of
the mean. A codeword can be rejected at a noise rate where the average codeword is accepted
comfortably.

**Comparisons inside one group are not independent.** A group of `m` positions sharing a row of `G`
contributes `m − 1` comparisons, each against the group's first member — so they all turn on that one
position's noise bit, and when it is flipped the whole group disagrees at once. The independent unit
is the group. With hundreds of groups the full-key attack is unaffected, but a truncated handful of
comparisons is noisier than its count suggests, which is why the page refuses a verdict on a single
string below 30 comparisons. (Found here by a test that assumed independence and went red.)

**Passing statistical randomness tests means very little.** Pseudorandomness is a claim about every
efficient adversary. The frequency and runs tests are two particular adversaries that count ones and
count switches, and the codewords sail through both while a distinguisher with the public key tells
them apart.

---
```

**Claims tested** (e2e/claims.spec.ts, 18 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `expect` expected _no expected value_ _(none)_
- `displayed claims` — e2e/claims.spec.ts:149
- `the syndrome weight on screen is the one a dense recomputation gives` — e2e/claims.spec.ts:150
    - :157 `toBe` expected _no expected value_ _(none)_
    - :170 `toBe` expected `actual` _(expression)_
- `"accepted" appears exactly when the weight is below the threshold on screen` — e2e/claims.spec.ts:173
    - :182 `expect` expected _no expected value_ _(none)_
    - :195 `toBe` expected `inKeyBar` _(expression)_
    - :196 `toBe` expected `inKeyBar` _(expression)_
    - :200 `toBeCloseTo` expected `(0.5 - Math.pow(r, -0.25)) * r, 1` _(expression)_
- `the comparison count shown is the one grouping the rendered G gives` — e2e/claims.spec.ts:203
    - :208 `toBe` expected `derived.comparisons` _(expression)_
    - :209 `toBe` expected `derived.groups` _(expression)_
    - :210 `toBe` expected _no expected value_ _(none)_
    - :217 `toBe` expected `n` _(expression)_
- `the agreement fraction shown is the test’s own count, for both strings` — e2e/claims.spec.ts:220
    - :227 `toBe` expected _no expected value_ _(none)_
    - :231 `toBeCloseTo` expected `derived.agreement, 4` _(expression)_
- `the weak-key probability shown is the formula for the n and t on screen` — e2e/claims.spec.ts:235
    - :247 `toContainText` expected `'Key ready', { timeout: 120_000 }` _(expression)_
    - :249 `toContainText` expected `'Key ready', { timeout: 120_000 }` _(expression)_
    - :255 `toBeCloseTo` expected `weakKeyProbabilityDirect(k, r, t), 4` _(expression)_
    - :256 `toBeCloseTo` expected `expected, 4` _(expression)_
- `the "Choosing t" table is the same formula, row by row` — e2e/claims.spec.ts:260
    - :265 `toHaveCount` expected `6` _(literal)_
    - :270 `toBeCloseTo` expected `weakKeyProbabilityDirect(41, 4055, t), 4` _(expression)_
    - :273 `toHaveCount` expected `1` _(literal)_
    - :274 `toHaveText` expected `'3'` _(literal)_
- `a measured result is retired when the key changes, and the page says so` — e2e/claims.spec.ts:277
    - :281 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :282 `toBeVisible` expected _no expected value_ _(none)_
    - :285 `toContainText` expected `'Key ready', { timeout: 120_000 }` _(expression)_
    - :286 `toContainText` expected `'retired'` _(literal)_
    - :287 `toHaveCount` expected `0` _(literal)_
- `a measured result is retired when η changes, even though the key does not` — e2e/claims.spec.ts:290
    - :294 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :298 `toContainText` expected `'unchanged', { timeout: 120_000 }` _(expression)_
    - :301 `toContainText` expected `'η is an encoder parameter, not key material'` _(literal)_
    - :302 `toBeVisible` expected _no expected value_ _(none)_
- `the no-op guard: re-selecting the same value keeps a fresh result` — e2e/claims.spec.ts:305
    - :309 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :320 `toHaveCount` expected `0` _(literal)_
    - :321 `toBeVisible` expected _no expected value_ _(none)_
    - :322 `toBe` expected `before` _(expression)_
- `the [hidden] probe: a hidden panel really paints nothing` — e2e/claims.spec.ts:325
    - :336 `toEqual` expected `[]` _(expression)_
    - :338 `toHaveCount` expected `6` _(literal)_
- `the negative claim` — e2e/claims.spec.ts:357
- `every check reports success and the public key tells the strings apart anyway` — e2e/claims.spec.ts:358
    - :361 `toHaveValue` expected `'4096'` _(literal)_
    - :362 `toHaveValue` expected `'3'` _(literal)_
    - :363 `toHaveValue` expected `'5'` _(literal)_
    - :367 `toContainText` expected `'UNREMARKABLE'` _(literal)_
    - :371 `toHaveLength` expected `4` _(literal)_
    - :372 `toBe` expected `true` _(expression)_
    - :376 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :382 `toHaveCount` expected `4` _(literal)_
    - :383 `toContainText` expected `'unremarkable'` _(literal)_
    - :384 `toContainText` expected `'unremarkable'` _(literal)_
    - :385 `toContainText` expected `'accepted'` _(literal)_
    - :389 `toBeVisible` expected _no expected value_ _(none)_
    - :390 `toContainText` expected `'LOOKS RANDOM TO THE TESTS — AND THE PUBLIC KEY TELLS THEM APART'` _(literal)_
    - :391 `toContainText` expected `NEGATIVE_CLAIM` _(expression)_
    - :393 `toContainText` expected `'${comparisons.toLocaleString('en-US')} comparisons'` _(expression)_
    - :394 `expect` expected _no expected value_ _(none)_
- `the bite: a uniformly random string on the same key is NOT distinguished` — e2e/claims.spec.ts:397
    - :407 `expect` expected _no expected value_ _(none)_
    - :408 `expect` expected _no expected value_ _(none)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :411 `toContainText` expected _no expected value_ _(none)_
    - :414 `toHaveText` expected _no expected value_ _(none)_
- `the scoping notes and the not-built list are on the page, not only in the README` — e2e/claims.spec.ts:419
    - :422 `toContainText` expected _no expected value_ _(none)_
    - :428 `toHaveCount` expected `7` _(literal)_
    - :429 `toContainText` expected `'Attack-I'` _(literal)_
    - :430 `toContainText` expected `'Attack-III'` _(literal)_
    - :431 `toContainText` expected `'defences'` _(literal)_
    - :432 `toContainText` expected `'language model or image model'` _(literal)_
    - :433 `toContainText` expected `'Multi-bit messages and deletion robustness'` _(literal)_
    - :434 `toContainText` expected `'avoiding repeated rows makes an instance secure'` _(literal)_
    - :435 `toContainText` expected `'deployed watermark'` _(literal)_
- `classroom labels distinguish possible supports, strict rejection and mean estimates` — e2e/claims.spec.ts:439
    - :442 `toContainText` expected `'820 possible supports'` _(literal)_
    - :443 `toContainText` expected `'The row count exceeds the support count'` _(literal)_
    - :446 `toContainText` expected `'Key ready'` _(literal)_
    - :447 `toContainText` expected `'10,660 possible supports'` _(literal)_
    - :448 `toContainText` expected `'The counts alone do not force a repeated row.'` _(literal)_
    - :454 `toContainText` expected `'Correct'` _(literal)_
    - :458 `toContainText` expected `'from weight 1520 — rejected', { timeout: 20_000 }` _(expression)_
    - :463 `toContainText` expected _no expected value_ _(none)_
    - :469 `toEqual` expected `[]` _(expression)_
- `robustness reports finite detector outcomes with their exact denominator` — e2e/claims.spec.ts:473
    - :480 `toContainText` expected `/In this sample at δ = 0.00/` _(regex)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :485 `toBe` expected `300` _(literal)_
    - :486 `toBe` expected `total` _(expression)_
    - :487 `toContainText` expected `'${accepted} / ${total}'` _(expression)_
    - :490 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `audits/MUTATION-LEDGER.md` (16863 bytes)
- `scripts/mutation.mjs` (22286 bytes)
- `scripts/mutations.mjs` (21025 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27309 bytes):

```markdown
**A watermark that should look random · sparse parity checks · weak keys**

Browser-based pseudorandom error-correcting code — strings meant to look random to everyone yet be
recognised by the key holder after bit flips, built from sparse parity checks as its 2024 paper
defines it, then the 2025 observation that at practical sizes the public key itself contains
repeated rows that let anyone tell a codeword from noise.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-pseudorandom-code/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-pseudorandom-code/blob/HEAD/README.md

---

## Random Planes

- **slug**: `crypto-lab-random-planes`
- **repo**: https://github.com/systemslibrarian/crypto-lab-random-planes
- **live**: https://systemslibrarian.github.io/crypto-lab-random-planes/
- **commit_sha**: `ba8e29b7565487b73a4e6f29ffa97f4bd6265ce4` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: RANDOMNESS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #ff7a90
- **MISSING FIELDS**: verification

**Name (H1)**: Random Planes  — _read from index.html_

**Subtitle**: RANDU · java.util.Random · Web Crypto  — _read from index.html_

**Description**: Plots three number generators as 3D point clouds, turns RANDU until its points line up in 15 flat sheets, then predicts the next number.  — _read from index.html_

**Why it matters**: A key or one-time pad must be unpredictable, not merely balanced. A hidden rule can be invisible from one angle and obvious from another—and a cloud with no visible pattern can still be predictable.  — _read from index.html_

**Card copy**: Turn a cloud of RANDU's points until its hidden rule appears as 15 flat sheets, then predict the next number. Compare Java's generator and the browser's from the same angle.

**Chips**: RANDU · java.util.Random · Web Crypto · 15 Planes

**Implements**: N/A

**Attacks shown**: _none derived_

**References**: One-time pad

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1073/pnas.61.1.25` — first seen README.md:87 (2×)
- `doi.org/10.1073/pnas.61.1.25` — first seen README.md:87 (2×)

**Stated limitations (page)**:

- _(caveat, index.html)_ Java has sheet families too. One has normal (43587, 36586, 15843) and spacing about 0.000017 of the cube’s side—far too fine to see here. No visible sheets does not mean no structure, and does not establish security.
- _(scope-note, index.html)_ Teaching model, not a randomness test. The three generators, integer arithmetic, point positions, sheet labels and predictions are real. This is not production crypto. It does not run a general spectral test, NIST suite, entropy estimate or certification, and it does not cover other generators.

**README — What Can Go Wrong**:

```text
- A balanced leading bit can hide an always-odd last bit or a fully public recurrence.
- A patternless view can hide sheets that are visible from another angle or too fine to see at the current scale.
- Java recovery can return multiple candidates. The page reports the full list and refuses a unique prediction rather than choosing silently.
- Altered observations, settings, or inputs retire earlier verdicts. A success message compares a prediction with an independently advanced generator, never with the predictor’s own output alone.
- Web Crypto availability does not turn this visualization into a randomness or security test.
```

**Claims tested** (e2e/claims.spec.ts, 12 test(s)):

- `published RANDU seed-1 values produce an independently checked exact third output` — e2e/claims.spec.ts:16
    - :20 `toHaveText` expected `'65539'` _(literal)_
    - :21 `toHaveText` expected `'393225'` _(literal)_
    - :24 `toHaveAttribute` expected `'data-state', 'success'` _(expression)_
    - :25 `toContainText` expected `'Two-output rule predicted: 1769499'` _(literal)_
    - :26 `toContainText` expected `'Independent generator produced: 1769499'` _(literal)_
- `Java prediction uses published seed-42 values and altered observations cannot stay correct` — e2e/claims.spec.ts:29
    - :32 `toHaveAttribute` expected `'data-state', 'success'` _(expression)_
    - :33 `toContainText` expected `'Predicted third: -1360544799'` _(literal)_
    - :34 `toContainText` expected `'Independent generator produced: -1360544799'` _(literal)_
    - :36 `toHaveText` expected `'No Java recovery run.'` _(literal)_
    - :38 `toHaveAttribute` expected `'data-state', 'success'` _(expression)_
    - :39 `toContainText` expected `'EXACT'` _(literal)_
- `generator, seed and point-count changes retire verdicts; reselecting the same generator does not` — e2e/claims.spec.ts:42
    - :46 `toHaveAttribute` expected `'data-state', 'success'` _(expression)_
    - :48 `toHaveAttribute` expected `'data-state', 'success'` _(expression)_
    - :50 `toHaveText` expected `'No Java recovery run.'` _(literal)_
    - :52 `toHaveText` expected `'No RANDU prediction checked.'` _(literal)_
    - :53 `toContainText` expected `'retired'` _(literal)_
- `even, zero, blank and non-numeric RANDU seeds are refused with named causes` — e2e/claims.spec.ts:56
    - :61 `toContainText` expected `'Refused:'` _(literal)_
    - :62 `toContainText` expected `cause` _(expression)_
    - :63 `toHaveValue` expected `seed` _(expression)_
- `the exact-prediction fixture keeps its negative security claim visible` — e2e/claims.spec.ts:67
    - :73 `toHaveAttribute` expected `'data-state', 'success'` _(expression)_
    - :74 `toBeVisible` expected _no expected value_ _(none)_
    - :75 `toContainText` expected `'do not establish unpredictability'` _(literal)_
- `the edge-on announcement is tied to the actual fifteen-sheet state` — e2e/claims.spec.ts:78
    - :80 `toBeHidden` expected _no expected value_ _(none)_
    - :82 `toHaveText` expected `'15'` _(literal)_
    - :83 `toHaveText` expected `'15 separate sheets, seen edge-on'` _(literal)_
    - :84 `toBeVisible` expected _no expected value_ _(none)_
    - :86 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
- `Web Crypto is a control with no prediction form and no security certificate` — e2e/claims.spec.ts:89
    - :92 `toHaveValue` expected `'browser'` _(literal)_
    - :93 `toBeHidden` expected _no expected value_ _(none)_
    - :94 `toBeVisible` expected _no expected value_ _(none)_
    - :95 `toContainText` expected `'not proof of security'` _(literal)_
    - :96 `toHaveCount` expected `0` _(literal)_
    - :97 `toContainText` expected `'15 separate sheets'` _(literal)_
- `reading and related labs are visible initially, outside main, with exact DOI links` — e2e/claims.spec.ts:100
    - :103 `toBeVisible` expected _no expected value_ _(none)_
    - :104 `toBe` expected `'MAIN'` _(literal)_
    - :106 `toHaveAttribute` expected `'href', 'https://doi.org/10.1073/pnas.61.1.25'` _(expression)_
    - :107 `toBeVisible` expected _no expected value_ _(none)_
    - :108 `toHaveCount` expected `4` _(literal)_
- `an unapplied point count does not follow the reader to another generator` — e2e/claims.spec.ts:111
    - :116 `toHaveValue` expected `'5000'` _(literal)_
    - :117 `toContainText` expected `'15,000 outputs'` _(literal)_
    - :118 `toHaveText` expected `'15'` _(literal)_
- `the edge-on announcement gives the number of sheets counted from the triples` — e2e/claims.spec.ts:121
    - :126 `toContainText` expected `'1,200 outputs'` _(literal)_
    - :129 `toBe` expected `'14'` _(literal)_
    - :130 `toHaveText` expected `'${counted} separate sheets, seen edge-on'` _(expression)_
    - :131 `toContainText` expected `'${counted} thin lines'` _(expression)_
- `the reveal opens within two degrees and not at three; other generators are never said to have the sheets` — e2e/claims.spec.ts:134
    - :138 `toBeHidden` expected _no expected value_ _(none)_
    - :140 `toBeVisible` expected _no expected value_ _(none)_
    - :142 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :144 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :147 `toContainText` expected `'from RANDU’s edge-on angle'` _(literal)_
- `a refused point count is marked on its own field` — e2e/claims.spec.ts:150
    - :154 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :155 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :157 `toHaveValue` expected `'5000'` _(literal)_
    - :158 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_

**Mutation records** (1 file(s)):

- `scripts/check-mutations.mjs` (4902 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 8528 bytes):

```markdown
## What It Is

Random Planes is a browser teaching model of RANDU, Java SE 21 `java.util.Random.nextInt()`, and `crypto.getRandomValues`. It plots non-overlapping output triples in an orthographic 3D cube, lets the reader turn RANDU until its 15 sheets appear edge-on, and predicts later outputs from the real recurrences. The point is that “looks random” is not “unpredictable”.

RANDU and Java arithmetic use `BigInt`; browser values come only from `crypto.getRandomValues(new Uint32Array(...))`. Sheet labels use the exact integer relation `k = 9x − 6y + z`. Java recovery enumerates all 65,536 possible low halves and returns every candidate. No result is simulated, no generator is substituted, and no picture is treated as a security proof.

**Not production crypto — a teaching demo and not a randomness test.** It does not run a general spectral test, NIST suite, entropy estimate, certification, or proof of Web Crypto security. Other generators and a Python Challenge panel are outside this version’s scope.
```

Full README: https://github.com/systemslibrarian/crypto-lab-random-planes/blob/HEAD/README.md

---
