# Crypto Lab audit corpus — ATTACKS

Generated 2026-12-29T22:27:46.771Z from 38 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Compression Leak

- **slug**: `crypto-lab-compression-leak`
- **repo**: https://github.com/systemslibrarian/crypto-lab-compression-leak
- **live**: https://systemslibrarian.github.io/crypto-lab-compression-leak/
- **commit_sha**: `1654264c1b1abee3c18f24e51be2fa3b8054735f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #F2C078
- **MISSING FIELDS**: verification

**Name (H1)**: Compression Leak  — _read from index.html_

**Subtitle**: BREACH · gzip · AES-GCM  — _read from index.html_

**Description**: Compress and encrypt synthetic responses and discover what ciphertext length reveals.  — _read from index.html_

**Why it matters**: Compressing private data together with attacker-controlled text can make the encrypted response length depend on secret matches. Authentication still succeeds: the leaked information comes from length, not broken AES.  — _read from index.html_

**Card copy**: Compress a secret next to a guess the attacker controls, then encrypt it with AES-GCM. Watch real ciphertext lengths leak the secret, and see how compressing them separately changes the leak.

**Chips**: AES-256-GCM · gzip · BREACH Pattern · Length Oracle

**Implements**: AES `src/crypto/oracle.ts:20`, AES-GCM `src/crypto/oracle.ts:20`

**Attacks shown**: Side-channel (unspecified) `README.md:51`

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-45661-9_21` — first seen README.md:124 (2×)
- `10.1109/sp46215.2023.10179359` — first seen README.md:127 (2×)
- `10.1145/3460120.3484590` — first seen README.md:129 (2×)
- `10.1145/3532850` — first seen README.md:128 (2×)
- `10.1145/3830454.3846748` — first seen README.md:126 (2×)
- `10.17487/RFC1952` — first seen README.md:131 (2×)
- `10.17487/RFC7457` — first seen README.md:125 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:130 (2×)
- `doi.org/10.1007/3-540-45661-9_21` — first seen README.md:124 (2×)
- `doi.org/10.1109/sp46215.2023.10179359` — first seen README.md:127 (2×)
- `doi.org/10.1145/3460120.3484590` — first seen README.md:129 (2×)
- `doi.org/10.1145/3532850` — first seen README.md:128 (2×)
- `doi.org/10.1145/3830454.3846748` — first seen README.md:126 (2×)
- `doi.org/10.17487/RFC1951` — first seen src/student-challenge.ts:102 (1×)
- `doi.org/10.17487/RFC1952` — first seen README.md:131 (3×)
- `doi.org/10.17487/RFC7457` — first seen README.md:125 (3×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:130 (2×)
- `ePrint 2026/1972` — first seen README.md:116 (1×)
- `eprint.iacr.org/2026/1972` — first seen README.md:116 (1×)
- `FIPS 197` — first seen README.md:130 (2×)
- `NIST SP 800-38D` — first seen README.md:93 (1×)
- `RFC 1951` — first seen README.md:67 (2×)
- `RFC 1952` — first seen README.md:93 (4×)
- `RFC 7457` — first seen README.md:65 (5×)
- `rfc1951` — first seen README.md:67 (1×)
- `rfc7457` — first seen README.md:65 (1×)
- `SP 800-38D` — first seen README.md:101 (1×)

**README — What Can Go Wrong**:

```text
The experiment models the data-dependent size signal, not a production BREACH exploit. A tie among compressed sizes is inconclusive, and even perfect size equality across four probes is not a general length-hiding security proof.
```

**Claims tested** (e2e/claims.spec.ts, 7 test(s)):

- `uncompressed comparisons report the observed lengths and clear the verdict on mode change` — e2e/claims.spec.ts:4
    - :9 `toContainText` expected `'NO DISTINGUISHING LENGTH HERE'` _(literal)_
    - :11 `toHaveLength` expected `4` _(literal)_
    - :12 `toBe` expected `1` _(literal)_
    - :13 `toContainText` expected `'does not establish general length secrecy'` _(literal)_
    - :19 `toEqual` expected `[]` _(expression)_
    - :21 `toContainText` expected `'Measurements retired'` _(literal)_
    - :22 `toContainText` expected `'No verified measurement'` _(literal)_
- `real compressed ciphertext lengths leak information even when AES-GCM checks pass` — e2e/claims.spec.ts:24
    - :25 `toBeEnabled` expected _no expected value_ _(none)_
    - :26 `toContainText` expected `'LENGTH INFORMATION LEAKS'` _(literal)_
    - :27 `toHaveCount` expected `4` _(literal)_
    - :28 `toContainText` expected `'authenticated successfully'` _(literal)_
    - :29 `toContainText` expected `'LENGTH INFORMATION LEAKS'` _(literal)_
    - :30 `toContainText` expected `'DUSK-FOX-7'` _(literal)_
    - :31 `toHaveCount` expected `0` _(literal)_
    - :32 `toContainText` expected `'NO DISTINGUISHING LENGTH HERE'` _(literal)_
    - :33 `toContainText` expected `'NO DISTINGUISHING LENGTH HERE'` _(literal)_
- `the first three cells of the exhibit strip select the mode that they name` — e2e/claims.spec.ts:35
    - :39 `toHaveCount` expected `4` _(literal)_
    - :42 `toHaveValue` expected `'together'` _(literal)_
    - :43 `toHaveCount` expected `4` _(literal)_
    - :46 `toHaveValue` expected `'none'` _(literal)_
    - :47 `toHaveCount` expected `0` _(literal)_
    - :49 `toHaveValue` expected `'separated'` _(literal)_
- `one genuine measurement cannot be reported as proof of length secrecy` — e2e/claims.spec.ts:51
    - :52 `toBeEnabled` expected _no expected value_ _(none)_
    - :54 `toContainText` expected `'ONE SAMPLE'` _(literal)_
    - :55 `toContainText` expected `'NO DISTINGUISHING LENGTH HERE'` _(literal)_
    - :56 `toContainText` expected `'authenticated successfully'` _(literal)_
    - :57 `toContainText` expected `'An outside observer learns only lengths'` _(literal)_
- `invalid guess fails closed, never paints a successful stale verdict` — e2e/claims.spec.ts:59
    - :60 `toBeEnabled` expected _no expected value_ _(none)_
- `a reset retires the explanation, byte readout, and an in-flight result` — e2e/claims.spec.ts:63
    - :67 `toContainText` expected `'ONE SAMPLE'` _(literal)_
    - :68 `toContainText` expected `'bytes'` _(literal)_
    - :70 `toHaveText` expected `'No verified measurement for the current settings.'` _(literal)_
    - :71 `expect` expected _no expected value_ _(none)_
    - :76 `toBeEnabled` expected _no expected value_ _(none)_
    - :77 `toContainText` expected `'Reset complete'` _(literal)_
    - :78 `toHaveText` expected `'Not tested'` _(literal)_
    - :79 `toContainText` expected `'No probes yet.'` _(literal)_
    - :80 `expect` expected _no expected value_ _(none)_
- `an inconsistent round trip cannot receive an authenticated verdict` — e2e/claims.spec.ts:83
    - :96 `toContainText` expected `'could not be verified'` _(literal)_
    - :97 `toHaveText` expected `'No verified measurement'` _(literal)_
    - :98 `toContainText` expected `'No probes yet.'` _(literal)_
    - :99 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (17318 bytes)
- `scripts/challenge-mutations.mjs` (11138 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15624 bytes):

```markdown
**Status:** working interactive teaching implementation with automated checks. Passing CI or successful publication is not a formal security audit. GitHub Pages publication includes an explicit source-SHA check against served bytes.
```

Full README: https://github.com/systemslibrarian/crypto-lab-compression-leak/blob/HEAD/README.md

---

## Corrupted Oracle

- **slug**: `crypto-lab-corrupted-oracle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-corrupted-oracle
- **live**: https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/
- **commit_sha**: `9eddf8334596629b862b8b3183f7aed2b889b0f4` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | RANDOMNESS  ·  **level**: advanced  ·  **--accent**: var(--green-clean)
- **MISSING FIELDS**: verification

**Name (H1)**: Corrupted Oracle  — _read from src/ui/panels.ts_

**Subtitle**: Dual_EC-style model · Historical NIST trapdoor  — _read from src/ui/panels.ts_

**Description**: Compare HMAC-DRBG and ChaCha20-DRBG with a simplified Dual_EC-style generator. Trigger its real elliptic-curve trapdoor to recover the model's internal state from its output and predict your next click.  — _read from src/ui/panels.ts_

**Why it matters**: A backdoored generator can pass statistical checks yet remain predictable to the holder of the trapdoor in Q. Passing a sample's tests cannot establish security; the construction and its constants also need review.  — _read from src/ui/panels.ts_

**Card copy**: Run four randomness tests on three generators, including a simplified model of the backdoored Dual_EC. A predictable sample can pass all four tests, and a random sample can fail one.

**Chips**: Dual_EC_DRBG · HMAC-DRBG · ChaCha20-DRBG · P-256

**Implements**: ChaCha20 `src/algorithms/chacha20-drbg.ts:58`, EC point arithmetic `src/algorithms/dual-ec-drbg.ts:106`, HMAC `src/algorithms/hmac-drbg.ts:18`, HMAC-DRBG `src/algorithms/hmac-drbg.ts:54`, P-256 `src/algorithms/dual-ec-drbg.ts:29`, SHA-256 `src/algorithms/chacha20-drbg.ts:151`

**Attacks shown**: Brute force `src/ui/attack-theater.ts:75`, Discrete log `src/ui/attack-theater.ts:44`

**References**: CTR-DRBG, P-384, RSA

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-032-01901-1_15` — first seen README.md:124 (2×)
- `10.1007/978-3-540-74143-5_26.` — first seen README.md:117 (2×)
- `10.1007/978-3-662-46800-5_5` — first seen README.md:120 (2×)
- `10.1007/978-3-662-49301-4_17` — first seen README.md:118 (2×)
- `10.1145/2660267.2660377` — first seen README.md:122 (2×)
- `10.1145/2976749.2978395` — first seen README.md:119 (2×)
- `10.1145/3133956.3133974` — first seen README.md:121 (2×)
- `10.6028/NIST.SP.800-90Ar1` — first seen README.md:123 (3×)
- `CRYPTO 2007` — first seen README.md:117 (2×)
- `doi.org/10.1007/978-3-032-01901-1_15` — first seen README.md:124 (2×)
- `doi.org/10.1007/978-3-662-46800-5_5` — first seen README.md:120 (2×)
- `doi.org/10.1007/978-3-662-49301-4_17` — first seen README.md:118 (2×)
- `doi.org/10.1145/2660267.2660377` — first seen README.md:122 (3×)
- `doi.org/10.1145/2976749.2978395` — first seen README.md:119 (2×)
- `doi.org/10.1145/3133956.3133974` — first seen README.md:121 (2×)
- `doi.org/10.6028/NIST.SP.800-90Ar1` — first seen README.md:123 (2×)
- `eprint.iacr.org/2007/048` — first seen README.md:117 (4×)
- `eprint.iacr.org/2025/951` — first seen src/ui/panels.ts:1037 (1×)
- `FIPS 186-4` — first seen src/algorithms/dual-ec-drbg.ts:27 (1×)
- `NIST SP 800-22` — first seen README.md:23 (2×)
- `NIST SP 800-22 Rev 1a` — first seen src/stats/nist-tests.ts:2 (1×)
- `NIST SP 800-90` — first seen README.md:117 (3×)
- `NIST SP 800-90A` — first seen README.md:5 (4×)
- `NIST SP 800-90A Rev 1` — first seen src/algorithms/hmac-drbg.ts:3 (2×)
- `NIST SP 800-90A Rev. 1` — first seen README.md:53 (1×)
- `NIST SP800-90` — first seen src/ui/panels.ts:929 (2×)
- `RFC 8439` — first seen README.md:5 (7×)
- `SP 800-22` — first seen README.md:23 (4×)
- `SP 800-90A` — first seen README.md:5 (10×)
- `SP 800-90A Rev. 1` — first seen README.md:18 (3×)

**README — What Can Go Wrong**:

```text
- Trusting a generator because one sample passes statistical tests: the Dual_EC-style model can pass these four checks yet remain predictable to the trapdoor holder. This is not the full SP 800-22 battery or a certification of security.
- Adopting unverifiable "magic constants": when generator constants cannot be independently re-derived, a standards body or vendor can embed a trapdoor that users can never detect from the output alone.
- DRBG state compromise without recovery: after enough consecutive raw output identifies the recovered state, an attacker can predict subsequent output while state continuity is preserved. Recovery requires a successful reseed with sufficient fresh entropy and a correct update of all security-critical state; merely injecting some entropy is not a universal repair.
- Insufficient entropy at seed time: a DRBG is only as strong as its seed, so low-entropy or predictable seeding makes the output guessable regardless of the algorithm.
- Output-truncation assumptions: Dual\_EC's relatively small truncation left enough bits in each block to make state recovery cheap for the trapdoor holder.
```

**Claims tested** (e2e/claims.spec.ts, 12 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:71
    - :71 `toHaveCount` expected `3` _(literal)_
- `renders three generators, only one of which is armed with an attack` — e2e/claims.spec.ts:86
    - :91 `toContainText` expected `ALGO_NAMES[i]` _(expression)_
    - :93 `toContainText` expected `'COMPROMISED'` _(literal)_
    - :95 `toHaveCount` expected `1` _(literal)_
    - :96 `toHaveCount` expected `0` _(literal)_
    - :97 `toHaveCount` expected `0` _(literal)_
    - :102 `toHaveText` expected `'—'` _(literal)_
    - :107 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :111 `toBe` expected `32` _(literal)_
    - :112 `toBe` expected `32` _(literal)_
    - :113 `toBe` expected `30` _(literal)_
    - :116 `toHaveClass` expected `/corrupted/` _(regex)_
    - :117 `toHaveClass` expected `/corrupted/` _(regex)_
    - :118 `toHaveClass` expected `/corrupted/` _(regex)_
- `each heatmap is a function of the bytes printed above it, and of nothing else` — e2e/claims.spec.ts:121
    - :129 `toBeVisible` expected _no expected value_ _(none)_
    - :141 `toBe` expected `cells` _(expression)_
    - :143 `toBe` expected `(hex.length / 2) * 8` _(expression)_
    - :144 `toBe` expected `0` _(literal)_
    - :146 `toBe` expected `popcount(hex.slice(0, cells / 4))` _(expression)_
    - :153 `expect` expected _no expected value_ _(none)_
    - :154 `toBe` expected `ALGO_NAMES[i]` _(expression)_
    - :155 `toBe` expected `cells` _(expression)_
    - :156 `toBe` expected `lit` _(expression)_
    - :157 `toBe` expected `((lit / cells) * 100).toFixed(1)` _(expression)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :171 `toBe` expected `litColours[HMAC]` _(expression)_
    - :172 `toBe` expected `litColours[HMAC]` _(expression)_
- `reseed_counter counts the Generate clicks and resets on reseed` — e2e/claims.spec.ts:175
    - :185 `toHaveText` expected `'—'` _(literal)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :197 `toHaveText` expected `/reseed_counter: 1 \(reseeded\)/` _(regex)_
    - :237 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
- `every statistical verdict agrees with its own p-value` — e2e/claims.spec.ts:240
    - :247 `toContainText` expected `'then run statistical tests'` _(literal)_
    - :251 `toEqual` expected `['Test', ...ALGO_NAMES]` _(expression)_
    - :254 `toEqual` expected `[` _(expression)_
    - :261 `toHaveLength` expected `4` _(literal)_
    - :264 `toHaveLength` expected `3` _(literal)_
    - :266 `toMatch` expected `/^(✅|❌)$/` _(regex)_
    - :267 `toBe` expected `true` _(expression)_
    - :268 `expect` expected _no expected value_ _(none)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :272 `toBe` expected `cell.p > 0.01` _(expression)_
- `statistical results remain measured observations; repeating unchanged state does not draw a new sample` — e2e/claims.spec.ts:277
    - :284 `toContainText` expected `'a random sample can fail'` _(literal)_
    - :285 `toContainText` expected `'does not certify security'` _(literal)_
    - :288 `toHaveLength` expected `4` _(literal)_
    - :289 `toHaveLength` expected `12` _(literal)_
    - :291 `toMatch` expected `/^(✅|❌)$/` _(regex)_
    - :292 `toBe` expected `true` _(expression)_
    - :293 `toBe` expected `cell.p > 0.01` _(expression)_
    - :298 `toEqual` expected `first` _(expression)_
    - :299 `toBeVisible` expected _no expected value_ _(none)_
- `the KAT modal tally is the number of vectors that actually passed` — e2e/claims.spec.ts:304
    - :310 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :323 `toHaveLength` expected `claimedTotal` _(expression)_
    - :324 `toBe` expected `claimedPassed` _(expression)_
    - :325 `toBe` expected `claimedTotal` _(expression)_
    - :328 `toMatch` expected `/^CAVS-SHA256-PR-False-Count\d$/` _(regex)_
    - :329 `toBe` expected `'✅ PASS'` _(literal)_
    - :331 `toBe` expected `row[3]` _(expression)_
    - :332 `toMatch` expected `/^[0-9a-f]{16}\.\.\.$/` _(regex)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `toContainText` expected `'NIST CAVS 14.3 HMAC_DRBG(SHA-256)'` _(literal)_
    - :339 `toHaveCount` expected `0` _(literal)_
- `ABOUT proves the trapdoor live: d·Q renders as the same point as P` — e2e/claims.spec.ts:344
    - :350 `toBeVisible` expected _no expected value_ _(none)_
    - :356 `expect` expected _no expected value_ _(none)_
    - :357 `expect` expected _no expected value_ _(none)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :362 `toBe` expected `pX` _(expression)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :366 `toBe` expected `pX` _(expression)_
    - :369 `toHaveCount` expected `0` _(literal)_
- `ABOUT dates the Reuters report to the date in Reuters own article id` — e2e/claims.spec.ts:376
    - :382 `toBeVisible` expected _no expected value_ _(none)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :390 `toBe` expected `'20131220'` _(literal)_
    - :395 `expect` expected _no expected value_ _(none)_
    - :396 `expect` expected _no expected value_ _(none)_
    - :399 `toHaveCount` expected `0` _(literal)_
- `ABOUT hedges the Snowden claim and credits the New York Times for it` — e2e/claims.spec.ts:424
    - :431 `expect` expected _no expected value_ _(none)_
    - :434 `toMatch` expected `pattern` _(expression)_
    - :439 `toBeVisible` expected _no expected value_ _(none)_
    - :443 `expect` expected _no expected value_ _(none)_
    - :447 `toMatch` expected `pattern` _(expression)_
    - :451 `expect` expected _no expected value_ _(none)_
    - :452 `expect` expected _no expected value_ _(none)_
    - :453 `toMatch` expected `/Perlroth, Larson and Shane, 5 September 2013/` _(regex)_
    - :455 `toMatch` expected `/Bernstein, Lange and Niederhagen\s+reproduce and discuss/` _(regex)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :467 `toHaveCount` expected `0` _(literal)_
- `no prediction is claimed before the attack has been run` — e2e/claims.spec.ts:472
    - :476 `toHaveText` expected `'—'` _(literal)_
    - :478 `toBeHidden` expected _no expected value_ _(none)_
    - :479 `toBeHidden` expected _no expected value_ _(none)_
- `the attack recovers state from the blocks you generated and predicts your next click` — e2e/claims.spec.ts:482
    - :492 `toHaveText` expected `'—'` _(literal)_
    - :497 `toBe` expected `blockA` _(expression)_
    - :501 `toBeVisible` expected _no expected value_ _(none)_
    - :502 `toContainText` expected `'STATE RECOVERED', { timeout: 240_000 }` _(expression)_
    - :506 `toBe` expected `blockA` _(expression)_
    - :507 `toBe` expected `blockB` _(expression)_
    - :509 `expect` expected _no expected value_ _(none)_
    - :510 `expect` expected _no expected value_ _(none)_
    - :514 `expect` expected _no expected value_ _(none)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :517 `expect` expected _no expected value_ _(none)_
    - :518 `toMatch` expected `/STATE RECOVERED: s = 0x[0-9a-f]+/` _(regex)_
    - :522 `toHaveAttribute` expected `'aria-valuenow', '100'` _(expression)_
    - :523 `toBe` expected `'100%'` _(literal)_
    - :526 `toHaveCount` expected `11, { timeout: 120_000 }` _(expression)_
    - :532 `toHaveLength` expected `10` _(literal)_
    - :534 `toMatch` expected `/^[0-9a-f]{20}\.\.\.$/` _(regex)_
    - :536 `toBe` expected `predicted === actual` _(expression)_
    - :537 `toBe` expected `'✅'` _(literal)_
    - :542 `toContainText` expected `'YOUR MOVE', { timeout: 60_000 }` _(expression)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :548 `toBe` expected `rows.length` _(expression)_
    - :549 `toBe` expected `rows.filter((r) => r[2] === '✅').length` _(expression)_
    - :550 `toBe` expected `matched === total` _(expression)_
    - :551 `toBe` expected `'TOTAL COMPROMISE'` _(literal)_
    - :555 `expect` expected _no expected value_ _(none)_
    - :556 `toBe` expected `2` _(literal)_
    - :557 `toBe` expected `Number(bits?.[1]) * 240` _(expression)_
    - :563 `expect` expected _no expected value_ _(none)_
    - :564 `toBe` expected `timingRate` _(expression)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :570 `toBeVisible` expected _no expected value_ _(none)_
    - :571 `toContainText` expected _no expected value_ _(none)_
    - :575 `toBe` expected `'${(predictedNext ?? '').slice(0, 20)}...'` _(expression)_
    - :578 `toBe` expected `predictedNext` _(expression)_
    - :584 `toBe` expected `predictedNext` _(expression)_
    - :585 `toContainText` expected _no expected value_ _(none)_
    - :589 `expect` expected _no expected value_ _(none)_
    - :590 `toBe` expected `'${(nextPredicted ?? '').slice(0, 20)}...'` _(expression)_
    - :595 `toHaveText` expected `/reseed_counter: 1 \(reseeded\)/` _(regex)_
    - :596 `toBeHidden` expected _no expected value_ _(none)_
    - :602 `toBeHidden` expected _no expected value_ _(none)_
    - :603 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (3707 bytes)
- `scripts/check-challenge-mutation.mjs` (8196 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19808 bytes):

```markdown
## What It Is

Corrupted Oracle compares **HMAC-DRBG** (NIST SP 800-90A §10.1.2) and an educational **ChaCha20-based generator** (using the RFC 8439 primitive) with a **simplified Dual_EC-style educational model**. The model uses real P-256 elliptic curve arithmetic and a live trapdoor attack inspired by the historical Dual_EC_DRBG construction. It is not an implementation of the complete January 2012 SP 800-90A §10.3.1 lifecycle. It shows why passing statistical tests does not establish unpredictability: knowledge of the secret relationship between P and Q can recover the model's internal state and predict subsequent output until reseeding. Its **Challenge** asks you to write the trapdoor attack yourself in Python: from two blocks of a generator started in a fresh random state, and the trapdoor d, predict the third block exactly.
```

Full README: https://github.com/systemslibrarian/crypto-lab-corrupted-oracle/blob/HEAD/README.md

---

## Misty Lens

- **slug**: `crypto-lab-misty-lens`
- **repo**: https://github.com/systemslibrarian/crypto-lab-misty-lens
- **live**: https://systemslibrarian.github.io/crypto-lab-misty-lens/
- **commit_sha**: `c003a06a51fb76a740739eb6faebbf8dde593ee0` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Misty Lens  — _read from index.html_

**Subtitle**: MISTY1 &middot; KASUMI &middot; Related-Key  — _read from index.html_

**Description**: Run MISTY1 and KASUMI side by side, inspect the parts changed for cellular hardware, and execute the seven-round distinguisher those changes enabled.  — _read from index.html_

**Why it matters**: A security argument belongs to one exact design, not to its name or round count. Simplifying a proven structure can silently remove the assumptions that made its bound hold.  — _read from index.html_

**Card copy**: Run the MISTY1 cipher and KASUMI, the mobile-network cipher built from it, side by side. See what changed between them, then run the seven-round related-key sandwich distinguisher in the page.

**Chips**: MISTY1 · KASUMI · Related-Key · Feistel

**Implements**: KASUMI `src/kasumi/fi.ts:3`, MISTY1 `src/misty1/fi.ts:3`

**Attacks shown**: Boomerang attack `src/ui/attackPane.ts:30`, Chosen-plaintext attack `src/ui/attackPane.ts:133`, Differential cryptanalysis `README.md:11`, Key recovery `src/ui/attackPane.ts:128`, Linear cryptanalysis `README.md:62`

**References**: Shamir secret sharing

**Standards body**: ETSI, ISO

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11593447_24` — first seen README.md:69 (2×)
- `10.1007/3-540-48519-8_12` — first seen README.md:68 (2×)
- `10.1007/bfb0052334` — first seen README.md:66 (2×)
- `10.1007/s00145-013-9154-9` — first seen README.md:70 (2×)
- `10.1007/s00145-016-9240-x` — first seen README.md:71 (2×)
- `10.17487/RFC2994` — first seen README.md:67 (2×)
- `ASIACRYPT 2005` — first seen README.md:69 (2×)
- `CRYPTO 2010` — first seen README.md:19 (6×)
- `CRYPTO 2015` — first seen README.md:21 (5×)
- `doi.org/10.1007/11593447_24` — first seen README.md:69 (2×)
- `doi.org/10.1007/3-540-48519-8_12` — first seen README.md:68 (2×)
- `doi.org/10.1007/978-3-642-14623-7_21` — first seen src/ui/attackPane.ts:141 (1×)
- `doi.org/10.1007/978-3-662-47989-6_20` — first seen src/ui/attackPane.ts:142 (1×)
- `doi.org/10.1007/bfb0052334` — first seen README.md:66 (2×)
- `doi.org/10.1007/s00145-013-9154-9` — first seen README.md:70 (2×)
- `doi.org/10.1007/s00145-016-9240-x` — first seen README.md:71 (2×)
- `doi.org/10.17487/RFC2994` — first seen README.md:67 (2×)
- `RFC 2994` — first seen README.md:17 (13×)
- `rfc2994` — first seen src/ui/attackPane.ts:139 (1×)

**Stated limitations (page)**:

- _(honesty, src/ui/attackPane.ts)_ ! KASUMI: broken in the related-key model — NOT a live GSM-call break.
- _(caveat, src/ui/diffPane.ts)_ No single edited box is "the bug." The attack uses an alignment of the linear key schedule, changed inner functions, and round placement. The MISTY1 proof covers the original whole design, not any eight-round descendant.

**README — What Can Go Wrong**:

```text
- **Confusing equal dimensions with equal security** — both designs have eight rounds, 64-bit blocks, and 128-bit keys, but the MISTY1 bounds do not transfer to KASUMI.
- **Overclaiming the attack** — the full result uses four related keys and adaptive chosen data; a passive GSM listener does not receive that capability.
- **Mistaking the browser exhibit for full recovery** — this lab executes the seven-round distinguisher. It reports, but does not run, the full eight-round key-recovery work.
- **Using educational implementations operationally** — the code prioritizes transparency and is not constant-time or independently audited.
```

**Claims tested** (e2e/claims.spec.ts, 5 test(s)):

- `both cipher claims are backed by their rendered known answers` — e2e/claims.spec.ts:11
    - :12 `toHaveText` expected `/2\/2 KATs match/` _(regex)_
    - :13 `toHaveText` expected `/4\/4 KATs match/` _(regex)_
    - :17 `toBe` expected `'8b1da5f56ab3d07c'` _(literal)_
    - :18 `toBe` expected `'17ff0f37f134045d'` _(literal)_
    - :19 `toBe` expected `kasumi` _(expression)_
    - :22 `toHaveText` expected `misty ?? ''` _(expression)_
- `the displayed quartet difference is independently recomputed` — e2e/claims.spec.ts:25
    - :32 `toBe` expected `xorHex(plaintextC, plaintextD)` _(expression)_
    - :33 `toBe` expected `'0000000000100000'` _(literal)_
    - :34 `toHaveAttribute` expected `'data-matches', 'true'` _(expression)_
    - :35 `toHaveAttribute` expected `'data-matches', 'false'` _(expression)_
    - :39 `toHaveText` expected `'Pc xor Pd = 0000000000100000'` _(literal)_
    - :40 `expect` expected _no expected value_ _(none)_
    - :41 `toBe` expected `before` _(expression)_
- `an invalid key relation fails closed and retires the result` — e2e/claims.spec.ts:44
    - :46 `toBeVisible` expected _no expected value_ _(none)_
    - :49 `toContainText` expected `'No distinguisher verdict was produced'` _(literal)_
    - :50 `toBeHidden` expected _no expected value_ _(none)_
    - :51 `toBeHidden` expected _no expected value_ _(none)_
    - :54 `expect` expected _no expected value_ _(none)_
    - :55 `toBeVisible` expected _no expected value_ _(none)_
- `the related-key limitation stays visible with the successful fixture` — e2e/claims.spec.ts:58
    - :60 `toContainText` expected `'MATCH: distinguisher present'` _(literal)_
    - :61 `toBeVisible` expected _no expected value_ _(none)_
    - :62 `toContainText` expected `'Deployed A5/3 does not expose that related-key oracle'` _(literal)_
    - :63 `toContainText` expected `'NOT a live GSM-call break'` _(literal)_
- `hidden tabpanels stay hidden until their real tabs are selected` — e2e/claims.spec.ts:66
    - :67 `toBeHidden` expected _no expected value_ _(none)_
    - :68 `toBeHidden` expected _no expected value_ _(none)_
    - :70 `toBeHidden` expected _no expected value_ _(none)_
    - :71 `toBeVisible` expected _no expected value_ _(none)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 9258 bytes):

```markdown
**MISTY1 · KASUMI · Related-Key**

A browser-only lab that runs real MISTY1 and KASUMI side by side, maps the design changes between them, and executes the seven-round related-key sandwich distinguisher from Dunkelman, Keller, and Shamir.

> **Not production cryptography — a teaching demo.** The ciphers are hand-rolled for inspection and conformance-tested against their specifications. The browser executes the reduced-round distinguisher, not the full key-recovery attack.
```

Full README: https://github.com/systemslibrarian/crypto-lab-misty-lens/blob/HEAD/README.md

---

## Export Grade

- **slug**: `crypto-lab-export-grade`
- **repo**: https://github.com/systemslibrarian/crypto-lab-export-grade
- **live**: https://systemslibrarian.github.io/crypto-lab-export-grade/
- **commit_sha**: `dbe59729272cf50e6a991774fa362702b4bf1a77` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #ff6b7f
- **MISSING FIELDS**: verification

**Name (H1)**: Export Grade  — _read from index.html_

**Subtitle**: TETRA · TEA1 · Key Reduction  — _read from index.html_

**Description**: Run real TEA1, watch its 80-bit key collapse into a 32-bit register, then recover that effective key against the same cipher.  — _read from index.html_

**Why it matters**: A cipher can accept an 80-bit key and still provide only 32 bits of resistance. The label survives; the entropy does not.  — _read from index.html_

**Card copy**: Run real TETRA TEA1 radio encryption, watch its 80-bit key get cut to a 32-bit register, and recover that register in a browser-sized search. Then scale your browser's speed to 80- and 128-bit keys beside published attacks on full AES.

**Chips**: TEA1 · TETRA · Key Reduction · Brute Force · Cost Extrapolation · vs. AES

**Implements**: TEA1 `src/tea1/core.ts:93`

**Attacks shown**: Boomerang attack `src/data/attacks.ts:85`, Brute force `src/data/attacks.ts:337`, Chosen-ciphertext attack `src/data/attacks.ts:106`, Key recovery `src/data/attacks.ts:53`, Known-plaintext attack `src/data/attacks.ts:162`, Nonce reuse `index.html:509`, Padding oracle `index.html:509`, Side-channel (unspecified) `index.html:509`, Timing side-channel `index.html:509`

**References**: AES, DES, Grover's algorithm, Serpent

**Standards body**: ETSI

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-031-22301-3_1` — first seen README.md:96 (2×)
- `10.1007/978-3-319-15943-0_10.` — first seen README.md:93 (2×)
- `10.1007/978-3-642-03356-8_14` — first seen README.md:95 (2×)
- `10.1007/978-3-642-10366-7_1` — first seen README.md:94 (2×)
- `10.1007/978-3-642-25385-0_19.` — first seen README.md:92 (2×)
- `10.46586/tosc.v2025.i1.309-327` — first seen README.md:90 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:91 (2×)
- `ASIACRYPT 2009` — first seen README.md:94 (3×)
- `ASIACRYPT 2011` — first seen README.md:92 (3×)
- `CRYPTO 2009` — first seen README.md:95 (3×)
- `doi.org/10.1007/978-3-031-22301-3_1` — first seen README.md:96 (2×)
- `doi.org/10.1007/978-3-642-03356-8_14` — first seen README.md:95 (2×)
- `doi.org/10.1007/978-3-642-10366-7_1` — first seen README.md:94 (2×)
- `doi.org/10.46586/tosc.v2025.i1.309-327` — first seen README.md:90 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:91 (2×)
- `ePrint 2009/241` — first seen src/data/attacks.ts:77 (1×)
- `ePrint 2009/317` — first seen src/data/attacks.ts:68 (1×)
- `ePrint 2011/449` — first seen src/data/attacks.ts:50 (1×)
- `ePrint 2014/932` — first seen src/data/attacks.ts:59 (1×)
- `ePrint 2022/845` — first seen src/data/attacks.ts:86 (1×)
- `eprint.iacr.org/2009/241` — first seen index.html:532 (2×)
- `eprint.iacr.org/2009/317` — first seen index.html:531 (2×)
- `eprint.iacr.org/2011/449` — first seen README.md:92 (4×)
- `eprint.iacr.org/2014/932` — first seen README.md:93 (4×)
- `eprint.iacr.org/2022/845` — first seen index.html:533 (2×)

**Stated limitations (page)**:

- _(caveat, index.html)_ The 2025 CVE identifiers and descriptions here are attributed to Midnight Blue’s disclosure.

**README — What Can Go Wrong**:

```text
- An 80-bit input label does not provide 80-bit resistance when initialization compresses the key to 32 bits.
- The 80-to-32 reduction does not by itself reveal traffic. Passive candidate validation requires the public frame and enough known plaintext and ciphertext to derive keystream; the lab declares those conditions instead of treating them as automatic.
- A short known-keystream sample can create false positives even at four bytes. Rechecking those same bytes is not evidence of uniqueness. The page reports a matching candidate separately from the fixture-register comparison; see the reproducible collision below.
- An all-zero known-plaintext fixture can obscure what is plaintext, ciphertext, and keystream, so the UI rejects it.
- A browser cannot honestly claim to sweep all $2^{32}$ candidates interactively; the page labels its $2^{16}$ window and reports the exact number tested.
- A stale recovery is not evidence for changed inputs; changing the key, frame, or known plaintext retires completed and pending verdicts. Cancellation invalidates the request before notifying the worker, so an already queued answer cannot restore it. Key/frame/output-length edits also retire old cipher bytes; invalid keys clear the key-load trace.
- A rate measured once, in one browser, on one machine is not a cost model; Exhibit 4 labels every projected figure an extrapolation and refuses to render any of them until the learner's own run has produced a rate.
- A scale-up multiplier is an assumption, not a measurement, so Exhibit 4 makes all three editable, prints the one in force, and labels a multiplier past $10^{21}$ absurd instead of quietly computing it.
- A timer too coarse for a fast run gives a lower bound on the rate and upper bounds on duration. A measured rate below one candidate per second uses a declared calculation floor of one, giving lower bounds on duration. The formula prints the denominator actually used and the unfloored rate. Finite extreme multipliers do not turn positive durations into zero through intermediate overflow.
- "Broken" in a paper and "broken" on a radio are different events: the largest relative single-key advantage among the plotted without-SIM rows is 2.49 bits faster than brute force. This is not the global best: the same 2014 paper gives full-codebook SIM times of 2^125.31, 2^189.31 and 2^253.82 with 2^64 memory units, making its AES-128 advantage 2.69 bits under that stated model. The page names the AES variant and makes its assumed TEA1-to-AES cost conversion explicit; it does not benchmark AES.
- An attack model is part of the result, so every row names it; the related-key figures far below the brute-force line assume keys related by attacker-chosen differences, whose availability depends on the protocol's key derivation and interfaces.
- Reduced-round cryptanalysis is a different measurement from full-round key recovery, so this lab plots only the latter and defers the round-count view to Iron Serpent.
```

**Claims tested** (e2e/claims.spec.ts, 37 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:12
    - :12 `toHaveCount` expected `10` _(literal)_
- `page keystream equals the external TEA1 known-answer fixture` — e2e/claims.spec.ts:19
    - :20 `toEqual` expected `[` _(expression)_
    - :23 `toHaveAttribute` expected `'data-kat', 'pass'` _(expression)_
- `the displayed 80-to-32 claim is computed from rendered byte widths` — e2e/claims.spec.ts:26
    - :34 `toBe` expected `10` _(literal)_
    - :35 `toBe` expected `4` _(literal)_
    - :36 `toBe` expected `inputGroups * 8` _(expression)_
    - :37 `toBe` expected `registerGroups * 8` _(expression)_
    - :38 `toHaveText` expected `String(inputBits)` _(expression)_
    - :39 `toHaveText` expected `String(registerBits)` _(expression)_
    - :40 `toHaveText` expected `'0xc24e273b'` _(literal)_
- `known plaintext derives the shown keystream and the worker recovers the reduction output` — e2e/claims.spec.ts:43
    - :51 `toEqual` expected `displayedKeystream` _(expression)_
    - :54 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :55 `toHaveText` expected `reducedRegister` _(expression)_
    - :56 `toHaveText` expected _no expected value_ _(none)_
    - :59 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
- `KAT success and 32-bit limitation coexist as OK-AND-BROKEN` — e2e/claims.spec.ts:62
    - :64 `toHaveAttribute` expected `'data-kat', 'pass'` _(expression)_
    - :65 `toHaveAttribute` expected `'data-claim', 'ok-and-broken'` _(expression)_
    - :66 `toContainText` expected _no expected value_ _(none)_
- `invalid and too-short fixtures fail with the actual cause` — e2e/claims.spec.ts:71
    - :74 `toContainText` expected `'exactly 10 bytes'` _(literal)_
    - :81 `toContainText` expected `'nonzero known plaintext'` _(literal)_
    - :84 `toContainText` expected `'between 4 and 8 bytes'` _(literal)_
- `hidden panels stay hidden until their real tabs are selected` — e2e/claims.spec.ts:87
    - :88 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :89 `expect` expected _no expected value_ _(none)_
    - :91 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :92 `expect` expected _no expected value_ _(none)_
    - :93 `toHaveAttribute` expected `'hidden', ''` _(expression)_
- `a no-op preserves a recovery while a changed input retires it` — e2e/claims.spec.ts:96
    - :99 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :102 `toBeVisible` expected _no expected value_ _(none)_
    - :103 `toBeHidden` expected _no expected value_ _(none)_
    - :106 `toBeHidden` expected _no expected value_ _(none)_
    - :107 `toContainText` expected `'retired because an input changed'` _(literal)_
- `worker cancellation produces no stale recovery verdict` — e2e/claims.spec.ts:110
    - :119 `toHaveText` expected `'0 / 65,536 tested'` _(literal)_
    - :120 `toBeHidden` expected _no expected value_ _(none)_
    - :122 `toContainText` expected `'cancelled cleanly', {` _(expression)_
    - :125 `toBeHidden` expected _no expected value_ _(none)_
    - :126 `toBeDisabled` expected _no expected value_ _(none)_
- `tablist supports roving keyboard navigation` — e2e/claims.spec.ts:129
    - :133 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :135 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :137 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :146 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :148 `toBeVisible` expected _no expected value_ _(none)_
- `the wall stays inert until the learner has measured a rate` — e2e/claims.spec.ts:155
    - :157 `toBeVisible` expected _no expected value_ _(none)_
    - :158 `toHaveAttribute` expected `'data-rate', 'absent'` _(expression)_
    - :159 `toBeHidden` expected _no expected value_ _(none)_
    - :160 `toHaveCount` expected `0` _(literal)_
    - :161 `toHaveAttribute` expected `'data-claim', 'pending'` _(expression)_
    - :163 `toHaveText` expected `'0'` _(literal)_
- `the displayed rate is the Exhibit 3 count divided by the Exhibit 3 time` — e2e/claims.spec.ts:166
    - :176 `expect` expected _no expected value_ _(none)_
    - :180 `expect` expected _no expected value_ _(none)_
    - :181 `expect` expected _no expected value_ _(none)_
    - :188 `toBe` expected `reported` _(expression)_
- `every extrapolated row equals keyspace divided by the page’s own rate` — e2e/claims.spec.ts:191
    - :196 `expect` expected _no expected value_ _(none)_
    - :200 `toHaveCount` expected `1` _(literal)_
    - :210 `toBe` expected `'${(years / 10 ** exponent).toFixed(1)} × 10^${exponent} years'` _(expression)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :217 `toBeCloseTo` expected `(bits / 256) * 100, 3` _(expression)_
    - :228 `expect` expected _no expected value_ _(none)_
- `a scale-up multiplier divides the rendered cost by exactly that multiplier` — e2e/claims.spec.ts:232
    - :243 `toHaveValue` expected `'1000000000'` _(literal)_
    - :246 `expect` expected _no expected value_ _(none)_
    - :247 `expect` expected _no expected value_ _(none)_
    - :251 `expect` expected _no expected value_ _(none)_
    - :252 `expect` expected _no expected value_ _(none)_
    - :257 `toBeCloseTo` expected `Math.log2(31_557_600 * rate * 1e9), 1` _(expression)_
- `an absurd multiplier is rendered and labelled absurd, not refused` — e2e/claims.spec.ts:260
    - :264 `toBeVisible` expected _no expected value_ _(none)_
    - :265 `toContainText` expected `'ABSURD ASSUMPTION'` _(literal)_
    - :267 `toHaveAttribute` expected `'data-claim', 'wall'` _(expression)_
    - :268 `toHaveCount` expected `0` _(literal)_
    - :271 `toBeHidden` expected _no expected value_ _(none)_
- `the wall verdict names the register, the label, and 128 bits from one rate` — e2e/claims.spec.ts:274
    - :281 `expect` expected _no expected value_ _(none)_
    - :282 `expect` expected _no expected value_ _(none)_
    - :286 `toMatch` expected `/really tested [\d,]+ candidates in /` _(regex)_
    - :287 `expect` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :293 `expect` expected _no expected value_ _(none)_
    - :294 `toMatch` expected `/128 would take .+ × 10\^\d+ years/` _(regex)_
- `every plotted attack matches its row in the sourced table` — e2e/claims.spec.ts:299
    - :305 `expect` expected _no expected value_ _(none)_
    - :306 `toHaveCount` expected `count` _(expression)_
    - :312 `toHaveCount` expected `1` _(literal)_
    - :317 `toBeCloseTo` expected `rowBits, 2` _(expression)_
    - :321 `toBeCloseTo` expected `(rowBits / 256) * 100, 2` _(expression)_
- `every attack row carries a citation, a model, a goal, data and memory` — e2e/claims.spec.ts:325
    - :332 `toContainText` expected `/Single-key|Related-key/` _(regex)_
    - :333 `toContainText` expected `/rounds/` _(regex)_
    - :334 `toContainText` expected `/2\^/` _(regex)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `toContainText` expected `/2\^/` _(regex)_
    - :339 `toHaveAttribute` expected `'href', /^https:\/\/eprint\.iacr\.org\//` _(expression)_
    - :340 `toContainText` expected `/Table|Section|Abstract/` _(regex)_
- `every plotted attack sits under the brute-force line of its own group` — e2e/claims.spec.ts:344
    - :349 `toHaveCount` expected `1` _(literal)_
    - :350 `toHaveAttribute` expected `'data-bits', '${keyBits}.00'` _(expression)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :357 `expect` expected _no expected value_ _(none)_
- `ACADEMICALLY BROKEN and practically secure are asserted together` — e2e/claims.spec.ts:362
    - :365 `toHaveAttribute` expected _no expected value_ _(none)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :382 `expect` expected _no expected value_ _(none)_
    - :388 `toBeVisible` expected _no expected value_ _(none)_
    - :389 `toContainText` expected `'says nothing about any implementation'` _(literal)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :394 `expect` expected _no expected value_ _(none)_
    - :409 `toBeCloseTo` expected `best, 1` _(expression)_
    - :410 `expect` expected _no expected value_ _(none)_
- `the TEA1-versus-AES contrast is computed from the learner’s own rate` — e2e/claims.spec.ts:413
    - :418 `toHaveText` expected `'—'` _(literal)_
    - :419 `toBeVisible` expected _no expected value_ _(none)_
    - :425 `toHaveText` expected `'—'` _(literal)_
    - :426 `toBeHidden` expected _no expected value_ _(none)_
    - :433 `expect` expected _no expected value_ _(none)_
    - :435 `toHaveText` expected _no expected value_ _(none)_
- `the security-margin view is deferred to Iron Serpent, not restated here` — e2e/claims.spec.ts:440
    - :445 `toContainText` expected `'Full-round key recovery only'` _(literal)_
    - :446 `toHaveAttribute` expected _no expected value_ _(none)_
    - :450 `toHaveAttribute` expected _no expected value_ _(none)_
    - :454 `toContainText` expected `'says nothing about any implementation'` _(literal)_
    - :455 `toContainText` expected `'nothing here transfers TEA1'` _(literal)_
- `the wall prints its extrapolations and its limits in the same state` — e2e/claims.spec.ts:458
    - :464 `toHaveAttribute` expected `'data-claim', 'wall'` _(expression)_
    - :465 `toBeHidden` expected _no expected value_ _(none)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :472 `toBeVisible` expected _no expected value_ _(none)_
    - :473 `toContainText` expected `'one browser on one machine'` _(literal)_
    - :474 `toContainText` expected `'order-of-magnitude illustrations, not predictions'` _(literal)_
    - :475 `toContainText` expected `'Classical search only'` _(literal)_
    - :476 `toHaveAttribute` expected _no expected value_ _(none)_
    - :480 `toContainText` expected `'candidates/second'` _(literal)_
- `an unusable multiplier falls back to the measured rate and says so` — e2e/claims.spec.ts:483
    - :489 `toContainText` expected _no expected value_ _(none)_
    - :492 `toContainText` expected `'the measured rate, unscaled'` _(literal)_
    - :495 `toHaveText` expected _no expected value_ _(none)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :501 `toContainText` expected _no expected value_ _(none)_
- `editing cipher inputs retires old bytes; invalid keys clear the complete key trace` — e2e/claims.spec.ts:506
    - :511 `toHaveText` expected `original` _(expression)_
    - :512 `toHaveCount` expected `10` _(literal)_
    - :515 `toHaveText` expected `'—'` _(literal)_
    - :517 `toContainText` expected `'exactly 10 bytes'` _(literal)_
    - :518 `toHaveText` expected `'NOT GENERATED'` _(literal)_
    - :519 `toHaveText` expected `'—'` _(literal)_
    - :520 `toHaveCount` expected `0` _(literal)_
    - :521 `toHaveCount` expected `0` _(literal)_
    - :522 `toHaveCount` expected `0` _(literal)_
    - :523 `toHaveAttribute` expected `'data-claim', 'error'` _(expression)_
    - :526 `toHaveText` expected `'0x00000000'` _(literal)_
    - :527 `toHaveText` expected `'0 / 10 loaded'` _(literal)_
    - :529 `toHaveText` expected `original` _(expression)_
- `changed frame and output length retire bytes and fractional lengths are rejected` — e2e/claims.spec.ts:532
    - :534 `toHaveText` expected `'—'` _(literal)_
    - :536 `toHaveText` expected `'—'` _(literal)_
    - :539 `toContainText` expected `'whole number'` _(literal)_
    - :540 `toHaveText` expected `'—'` _(literal)_
    - :543 `toHaveText` expected `'—'` _(literal)_
    - :546 `toHaveLength` expected `4` _(literal)_
- `key loading and the attack sample do not depend on the cipher display length` — e2e/claims.spec.ts:549
    - :552 `toHaveText` expected `'0xc24e273b'` _(literal)_
    - :555 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
- `late real answers cannot revive a retired search or finish its replacement` — e2e/claims.spec.ts:558
    - :564 `toContainText` expected `'pending search was retired'` _(literal)_
    - :565 `toBeEnabled` expected _no expected value_ _(none)_
    - :569 `toBeHidden` expected _no expected value_ _(none)_
    - :570 `toBeDisabled` expected _no expected value_ _(none)_
    - :571 `toBeEnabled` expected _no expected value_ _(none)_
    - :573 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
    - :574 `toHaveText` expected `'4 / 4 keystream bytes reproduced exactly'` _(literal)_
- `cancel retires a result even when the real found message is already queued` — e2e/claims.spec.ts:577
    - :584 `toBeHidden` expected _no expected value_ _(none)_
    - :585 `toContainText` expected `'cancelled cleanly'` _(literal)_
    - :586 `toBeEnabled` expected _no expected value_ _(none)_
- `a failed byte check has no recovery or OK-AND-BROKEN claim` — e2e/claims.spec.ts:589
    - :595 `toHaveAttribute` expected `'data-check', 'fail'` _(expression)_
    - :596 `toHaveText` expected `'CANDIDATE REJECTED'` _(literal)_
    - :597 `toContainText` expected `'Verification failed'` _(literal)_
    - :598 `toContainText` expected `'OK-AND-BROKEN'` _(literal)_
    - :599 `toContainText` expected `'KEY RECOVERED'` _(literal)_
- `a real four-byte collision is a candidate, while more known bytes recover the fixture register` — e2e/claims.spec.ts:602
    - :606 `toHaveText` expected `'0x0000b911'` _(literal)_
    - :609 `toHaveText` expected `'b2 b7 46 08'` _(literal)_
    - :611 `toHaveAttribute` expected `'data-check', 'candidate'` _(expression)_
    - :612 `toHaveText` expected `'0x0000958e'` _(literal)_
    - :613 `toContainText` expected `'NOT THE FIXTURE REGISTER'` _(literal)_
    - :614 `toContainText` expected `'SHORT-SAMPLE COLLISION'` _(literal)_
    - :615 `toContainText` expected `'does not prove uniqueness'` _(literal)_
    - :619 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
    - :620 `toHaveText` expected `'0x0000b911'` _(literal)_
    - :621 `toHaveText` expected `'8 / 8 keystream bytes reproduced exactly'` _(literal)_
    - :622 `toContainText` expected `'original 80-bit key is not recovered'` _(literal)_
- `a failed reference fixture cannot be announced as a passing KAT by the reduction` — e2e/claims.spec.ts:625
    - :631 `expect` expected _no expected value_ _(none)_
    - :636 `toBe` expected `true` _(expression)_
    - :637 `toHaveAttribute` expected `'data-kat', 'fail'` _(expression)_
    - :639 `toHaveAttribute` expected `'data-claim', 'kat-failed'` _(expression)_
    - :640 `toContainText` expected `'REFERENCE KAT FAILED'` _(literal)_
    - :641 `toContainText` expected `'KAT passes'` _(literal)_
- `a worker error is recoverable with a fresh real worker` — e2e/claims.spec.ts:644
    - :650 `toContainText` expected `'stopped unexpectedly'` _(literal)_
    - :654 `toBeHidden` expected _no expected value_ _(none)_
    - :656 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
    - :657 `toBe` expected `2` _(literal)_
- `a worker construction failure leaves the search ready for a retry` — e2e/claims.spec.ts:660
    - :674 `toContainText` expected `'Controlled worker start failure'` _(literal)_
    - :675 `toBeEnabled` expected _no expected value_ _(none)_
    - :676 `toBeDisabled` expected _no expected value_ _(none)_
    - :678 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
- `the ${timing} timing boundary prints its actual denominator and duration bound` — e2e/claims.spec.ts:682
    - :690 `toContainText` expected `'÷ 0.001000 s'` _(literal)_
    - :691 `toContainText` expected `'recorded timer value was 0 ms'` _(literal)_
    - :692 `toContainText` expected `'times below are upper bounds'` _(literal)_
    - :693 `toHaveText` expected `/^≤ /` _(regex)_
    - :695 `toContainText` expected `'= 0.1 candidates/second'` _(literal)_
    - :696 `toHaveText` expected `'1'` _(literal)_
    - :697 `toContainText` expected `'times are therefore lower bounds'` _(literal)_
    - :698 `toHaveText` expected `/^≥ /` _(regex)_
- `an extreme finite multiplier retains finite marks and a positive computed duration` — e2e/claims.spec.ts:703
    - :709 `toHaveText` expected _no expected value_ _(none)_
    - :712 `toContainText` expected `'Infinity'` _(literal)_
    - :713 `toContainText` expected `'no measurable time'` _(literal)_
- `the AES comparison names its selected columns and the unmeasured cost assumption` — e2e/claims.spec.ts:716
    - :718 `toContainText` expected `'AES-192'` _(literal)_
    - :719 `toContainText` expected `'not a continuously updated attack frontier'` _(literal)_
    - :720 `toContainText` expected `'without sieve-in-the-middle'` _(literal)_
    - :721 `toContainText` expected `'2^125.31'` _(literal)_
    - :722 `toContainText` expected `'2.69 bits'` _(literal)_
    - :723 `toContainText` expected `'2^189.31'` _(literal)_
    - :724 `toContainText` expected `'not an AES timing measurement'` _(literal)_
    - :725 `toContainText` expected `'no protocol hands'` _(literal)_
    - :726 `toContainText` expected `'fastest known'` _(literal)_
    - :728 `toContainText` expected `'passive validation needs the public frame'` _(literal)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (4858 bytes)
- `scripts/check-challenge-mutations.mjs` (8857 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18405 bytes):

```markdown
## What It Is

Export Grade is a browser lab for the TEA1 air-interface stream cipher used by TETRA. It runs a TypeScript port of Midnight Blue's reverse-engineered TEA1, verifies it against the upstream known-answer tests, exposes the function that reduces a ten-byte key to one 32-bit register, and searches a labeled browser-sized part of that effective space. It then takes the rate that search measured on the learner's own machine and extrapolates it across larger keyspaces, and sets that cost beside the published cryptanalysis of full-round AES. Its Challenge lets students write `recover(oracle) -> bytes` in Python and measure exact register recovery against fresh bounded trials.

The cryptography and search are real. For tractability, the page selects the $2^{16}$ window containing its local fixture's register; it does not search all $2^{32}$ candidates. The page uses local fixtures rather than intercepted traffic. This is not production cryptography or an operational TETRA tool.
```

Full README: https://github.com/systemslibrarian/crypto-lab-export-grade/blob/HEAD/README.md

---

## Model Breach

- **slug**: `crypto-lab-model-breach`
- **repo**: https://github.com/systemslibrarian/crypto-lab-model-breach
- **live**: https://systemslibrarian.github.io/crypto-lab-model-breach/
- **commit_sha**: `870d1f99a8f87363e7993da157120659a7df6c57` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: intermediate  ·  **--accent**: var(--warn)
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Model Breach  — _read from src/main.ts_

**Subtitle**: Threat models as contracts · HiAE case study  — _read from src/main.ts_

**Description**: The browser exhaustively searches a deliberately small key space in a custom four-block AESL teaching cipher. The research comparison describes Hu’s and Bille–Tischhauser’s analyses of full HiAE separately.  — _read from src/main.ts_

**Why it matters**: A security claim specifies what an adversary can observe and request. Hu’s revised result uses a stronger oracle than the one in the designers’ key-recovery claim. The result leaves that claim open within its stated model.  — _read from src/main.ts_

**Card copy**: A case study on the HiAE cipher: see how candidate enumeration, meet-in-the-middle and guess-and-determine attacks recover its internal state when the assumed threat model drifts from how it is deployed.

**Chips**: Threat Modeling · Candidate Enumeration · MITM Recovery · Guess-and-Determine

**Implements**: Toy HiAE `src/hiae.ts:50`

**Attacks shown**: Brute force `README.md:129`, Key recovery `src/main.ts:91`, Man-in-the-middle `README.md:46`

**Comment-only (named in code comments, not executed)**: AES `src/differential.ts:17`

**References**: AEGIS-256, AES, Ascon

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-38424-3_1` — first seen README.md:269 (2×)
- `10.1109/c-m.1977.217750` — first seen README.md:268 (2×)
- `10.1145/586110.586125` — first seen README.md:264 (2×)
- `10.46586/tosc.ak5womx4wo3r` — first seen README.md:150 (3×)
- `10.46586/tosc.v2022.i3.123-151` — first seen README.md:266 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:267 (2×)
- `doi.org/10.1007/3-540-38424-3_1` — first seen README.md:269 (2×)
- `doi.org/10.1109/c-m.1977.217750` — first seen README.md:268 (2×)
- `doi.org/10.1145/586110.586125` — first seen README.md:264 (2×)
- `doi.org/10.46586/tosc.ak5womx4wo3r` — first seen README.md:265 (2×)
- `doi.org/10.46586/tosc.v2022.i3.123-151` — first seen README.md:266 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:267 (3×)
- `draft-pham-cfrg-hiae-07` — first seen README.md:44 (3×)
- `ePrint 2025/1180` — first seen README.md:150 (3×)
- `ePrint 2025/1203` — first seen README.md:16 (11×)
- `ePrint 2025/1235` — first seen README.md:28 (2×)
- `ePrint 2025/377` — first seen README.md:11 (2×)
- `eprint.iacr.org/2025/1180` — first seen README.md:204 (2×)
- `eprint.iacr.org/2025/1203` — first seen README.md:17 (5×)
- `eprint.iacr.org/2025/1235` — first seen src/main.ts:215 (2×)
- `FIPS 197` — first seen README.md:230 (5×)

**Stated limitations (page)**:

- _(disclaimer, src/main.ts)_ \u26A0 WHAT JUST RAN \u2014 AND WHAT DID NOT The recovered key above is genuinely computed. The attack observed one encryption, then searched the disclosed toy keyspace (2${TOY_SEED_BITS} seeds) for the one key that reproduces it. The attack never read the real key.

**README — What Can Go Wrong**:

```text
- **The threat model mismatch:** This attack requires both an encryption oracle
  AND a decryption oracle that accepts 2^128 forgery attempts. If your deployment
  cannot expose a decryption oracle to adversaries, that specific attack model
  does not apply; this alone does not prove HiAE’s 256-bit claim or settle other security goals.
- **Toy scale vs full scale:** The live recovery brute-forces a *disclosed
  toy keyspace of the learner's chosen width, up to 2^16,* against real oracle output. The separate differential panel is only a seeded AESL DDT-consistency illustration — this is what makes an
  end-to-end, honestly-verified key recovery browser-runnable. It is not the
  full algebraic attack: recovering a full random 256-bit key is 2^130 data /
  2^209 time (ePrint 2025/1203) and is annotated, never executed. The paper's
  AESL differential machinery is not reproduced end to end in the browser;
  the reduced keyspace is what drives the toy recovery.
- **The distinct, stronger result:** Alexander Bille & Elmar Tischhauser, [*Cryptanalysis of the Authenticated Stream Cipher HiAE*, ePrint 2025/1180](https://eprint.iacr.org/2025/1180) — a minor revision of an IACR publication in ToSC 2026, revised 16 June 2026. Its abstract reports complete recovery of the 256-bit key "with a complexity of 2^128 data and at most 2^129 time", and states the model: "Our attack model is nonce-respecting and uses decryption queries." It also allows a trade-off in the number of queries, 1 ≤ q ≤ 2^128, with the ratio of total cost to success probability always at most 2^129. This is not Hu’s 2^209-time / 2^130-data result. Both full-size costs remain infeasible; the reduced-seed browser search reproduces neither. The visible comparison keeps source version, success and oracle access separate.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (19631 bytes)
- `scripts/challenge-mutations.mjs` (12915 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23816 bytes):

```markdown
*When the Contract Breaks.*
```

Full README: https://github.com/systemslibrarian/crypto-lab-model-breach/blob/HEAD/README.md

---

## Biham Lens

- **slug**: `crypto-lab-biham-lens`
- **repo**: https://github.com/systemslibrarian/crypto-lab-biham-lens
- **live**: https://systemslibrarian.github.io/crypto-lab-biham-lens/
- **commit_sha**: `a93126c07c58e133f4ab10606ea3a408cc66ed2a` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: var(--accent-tertiary)
- **MISSING FIELDS**: verification

**Name (H1)**: biham-lens  — _read from index.html_

**Subtitle**: Differential Cryptanalysis · From toy SPN to FEAL-4  — _read from index.html_

**Description**: Trace XOR differences through a toy cipher, recover its last-round subkey, then carry the same idea to published FEAL-4 and test equivalent key material on unseen ciphertexts.  — _read from index.html_

**Why it matters**: The FEAL-4 experiment uses 20 chosen plaintexts to recover material that decrypts new blocks. Its weak round difference shows why key size alone does not protect a cipher.  — _read from index.html_

**Card copy**: Learn differential cryptanalysis on a toy cipher: compare public estimates with instructor-only trails, collect pairs, and recover the last round key. Then verify equivalent FEAL-4 round keys on fresh blocks without recovering its master key.

**Chips**: Differential Cryptanalysis · SPN · DDT · Chosen-Plaintext

**Implements**: PRESENT `src/crypto/present/present.ts:21`, Toy SPN `src/crypto/spn.ts:95`

**Attacks shown**: Brute force `README.md:15`, Chosen-plaintext attack `src/feal-tab.ts:16`, Differential cryptanalysis `src/main.ts:1086`, Impossible differential `src/main.ts:787`, Key recovery `README.md:24`, Known-plaintext attack `brief-extension-present.md:117`

**Comment-only (named in code comments, not executed)**: DES `src/crypto/attack.ts:5`, Shamir secret sharing `src/crypto/attack.ts:6`

**References**: AES, AES-CBC, ChaCha20, DES, Enigma, MD5, RSA, SHA-1, Serpent, Shamir secret sharing, Simon, Speck, Vigenere cipher

**Standards body**: ISO

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-38424-3_1` — first seen README.md:119 (3×)
- `10.1007/3-540-46416-6_1` — first seen README.md:124 (2×)
- `10.1007/978-1-4613-9314-6_5` — first seen README.md:123 (2×)
- `10.1007/978-3-540-74735-2_31` — first seen README.md:126 (2×)
- `10.1007/bf00190801` — first seen README.md:125 (2×)
- `10.1080/0161-110291890885` — first seen README.md:122 (2×)
- `10.46586/tosc.v2017.i2.203-227` — first seen README.md:120 (3×)
- `10.46586/tosc.v2025.i3.475-515` — first seen README.md:121 (3×)
- `CHES 2007` — first seen README.md:102 (5×)
- `ches2007` — first seen README.md:102 (2×)
- `CRYPTO ’92` — first seen README.md:123 (3×)
- `doi.org/10.1007/3-540-38424-3_1` — first seen README.md:119 (2×)
- `doi.org/10.1007/3-540-46416-6_1` — first seen README.md:124 (2×)
- `doi.org/10.1007/3-540-48071-4_34` — first seen index.html:396 (1×)
- `doi.org/10.1007/978-1-4613-9314-6_5` — first seen README.md:123 (2×)
- `doi.org/10.1007/978-3-540-74735-2_31` — first seen README.md:126 (2×)
- `doi.org/10.1007/BF00190801` — first seen README.md:49 (4×)
- `doi.org/10.1080/0161-110291890885` — first seen README.md:122 (2×)
- `doi.org/10.46586/tosc.v2017.i2.203-227` — first seen README.md:120 (3×)
- `doi.org/10.46586/tosc.v2025.i3.475-515` — first seen README.md:121 (3×)
- `eprint.iacr.org/2025/437` — first seen README.md:152 (2×)
- `EUROCRYPT ’91` — first seen README.md:124 (2×)
- `EUROCRYPT 2025` — first seen README.md:152 (2×)
- `FIPS 197` — first seen index.html:657 (1×)
- `ISO/IEC 29192-2` — first seen src/present-tab.ts:30 (1×)
- `RFC 8439` — first seen index.html:679 (1×)

**README — What Can Go Wrong**:

```text
Real failure modes and pitfalls in differential cryptanalysis and its defense:

- **Weak S-box selection**: DES's S-boxes were hardened against differential attacks by their IBM designers in the 1970s, under an NSA requirement that the reasoning stay classified; many S-box designs without this care exhibit high-probability differentials, allowing attacks with fewer than 500 pairs. The largest DDT entry across DES's 6→4-bit S-boxes is 16 out of 64 (a differential probability of 1/4); the toy 4-bit S-box in this demo peaks at 8 out of 16 (1/2), while the PRESENT S-box it can be swapped for peaks at 4 out of 16 (1/4), the best a 4-bit permutation can do.
- **Insufficient rounds**: Diffusion and additional active S-boxes can lower characteristic probabilities and raise data requirements; there is no universal per-round cost law. Serpent's 32 rounds were chosen for a substantial security margin, not a proof of immunity. See [the designers' proposal](https://www.cl.cam.ac.uk/archive/rja14/Papers/serpent.pdf).
- **Biased round key schedule**: If the round subkeys are derived deterministically from a master key with low entropy or poor diffusion, recovering one subkey may leak information about others, amplifying the attack. Independent-round differential estimates assume independent subkeys; this toy uses a rotating, dependent schedule, so an exact fixed-key probability may be zero or larger than the independent product when key-dependent algebraic constraints make trails impossible or reinforce them.
- **Implementation padding and oracle feedback**: If the target cipher implementation returns detailed error information (e.g., "decryption failed at S-box stage 2"), an attacker can narrow the search before the cryptanalysis step, reducing pairs needed further. Constant-time implementations resist such leakage.
- **Statistical correlation in pair collection**: If the ciphertext pairs are not collected uniformly at random (e.g., due to a biased pseudorandom number generator), the observed differential bias may be distorted, leading to incorrect key recovery or spurious high-ranking candidates.
```

**Claims tested** (e2e/claims.spec.ts, 44 test(s)):

- `FEAL-4` — e2e/claims.spec.ts:4
- `computed trace, 20 oracle queries, and verified equivalent-key verdict` — e2e/claims.spec.ts:5
    - :10 `toBe` expected `'02000000'` _(literal)_
    - :11 `toHaveText` expected `'00000000'` _(literal)_
    - :12 `toContainText` expected `'Computed round 2 f output Δ = ${computed}'` _(expression)_
    - :13 `toContainText` expected `'D88C4EF31769F53E'` _(literal)_
    - :15 `toHaveText` expected `'20 chosen plaintexts queried'` _(literal)_
    - :16 `toContainText` expected `'Every A pair computed round 2 f Δ = 02000000'` _(literal)_
    - :18 `toHaveCount` expected `10` _(literal)_
    - :20 `toBe` expected `'A'` _(literal)_
    - :21 `toBe` expected `0x8080000080800000n` _(expression)_
    - :23 `toBe` expected `'B'` _(literal)_
    - :24 `toBe` expected `0x0000000200000002n` _(expression)_
    - :25 `toBeHidden` expected _no expected value_ _(none)_
    - :27 `toContainText` expected `'64/64 fresh ciphertexts checked', { timeout: 120_000 }` _(expression)_
    - :28 `toHaveText` expected `'decrypts unseen ciphertext'` _(literal)_
    - :29 `toHaveText` expected `'Equivalent key, not the 64-bit master key'` _(literal)_
    - :30 `toContainText` expected `'20 attack queries + 64 later verification queries'` _(literal)_
    - :33 `toHaveText` expected `freshPlain` _(expression)_
    - :35 `expect` expected _no expected value_ _(none)_
    - :38 `toContainText` expected `'Ciphertext: ${freshCipher}'` _(expression)_
    - :39 `toHaveText` expected `'decrypts unseen ciphertext'` _(literal)_
    - :40 `toHaveCount` expected `4` _(literal)_
    - :42 `expect` expected _no expected value_ _(none)_
    - :46 `expect` expected _no expected value_ _(none)_
    - :49 `toBe` expected `full` _(expression)_
    - :50 `expect` expected _no expected value_ _(none)_
- `invalid input and changed collection settings clear stale state` — e2e/claims.spec.ts:53
    - :58 `toContainText` expected `'Use exactly 16 hex digits'` _(literal)_
    - :59 `expect` expected _no expected value_ _(none)_
    - :62 `toContainText` expected `'20 chosen plaintexts'` _(literal)_
    - :64 `toBeDisabled` expected _no expected value_ _(none)_
    - :65 `toContainText` expected `'0 chosen plaintexts'` _(literal)_
    - :66 `toBeHidden` expected _no expected value_ _(none)_
    - :67 `toBeHidden` expected _no expected value_ _(none)_
    - :69 `toContainText` expected `'18 chosen plaintexts'` _(literal)_
    - :71 `toBeDisabled` expected _no expected value_ _(none)_
    - :72 `expect` expected _no expected value_ _(none)_
- `cancel clears progress and marks retained counters incomplete` — e2e/claims.spec.ts:75
    - :81 `toContainText` expected `'Attack cancelled'` _(literal)_
    - :82 `expect` expected _no expected value_ _(none)_
    - :83 `toBeHidden` expected _no expected value_ _(none)_
    - :84 `toContainText` expected `'incomplete'` _(literal)_
- `a wrong fresh ciphertext rejects the recovered candidates` — e2e/claims.spec.ts:87
    - :102 `toHaveText` expected `'rejected: wrong on fresh ciphertext', { timeout: 120_000 }` _(expression)_
    - :103 `toContainText` expected `'0 equivalent keys verified'` _(literal)_
    - :104 `toHaveText` expected `'Equivalent key, not the 64-bit master key'` _(literal)_
    - :105 `toBeHidden` expected _no expected value_ _(none)_
    - :106 `expect` expected _no expected value_ _(none)_
    - :131 `toContainText` expected `'Attacker view: public S-box and permutation only'` _(literal)_
    - :136 `toHaveClass` expected `/active/` _(regex)_
    - :144 `toMatch` expected `K4_FROM_PAGE` _(expression)_
    - :151 `toContainText` expected `'Seed reset to 0x12345678'` _(literal)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :204 `toHaveLength` expected `256` _(literal)_
    - :213 `toBe` expected `shown` _(expression)_
    - :214 `expect` expected _no expected value_ _(none)_
- `differential trace` — e2e/claims.spec.ts:244
- `every XOR-with-key stage leaves the difference untouched` — e2e/claims.spec.ts:245
    - :250 `expect` expected _no expected value_ _(none)_
    - :254 `toHaveLength` expected `5` _(literal)_
    - :260 `toBe` expected `rows[i - 1].diff` _(expression)_
    - :261 `toBe` expected `'✓ Δ preserved (XOR rule)'` _(literal)_
- `S-box stages are the only place the difference is allowed to change` — e2e/claims.spec.ts:265
    - :272 `toBe` expected _no expected value_ _(none)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :282 `expect` expected _no expected value_ _(none)_
- `permutation relocates active bits without adding or removing any` — e2e/claims.spec.ts:285
    - :291 `toHaveLength` expected `3` _(literal)_
    - :298 `toBe` expected `before` _(expression)_
    - :303 `toBe` expected `before` _(expression)_
    - :304 `toBe` expected `after` _(expression)_
- `the trace opens on the plaintext difference the attack tab reports` — e2e/claims.spec.ts:308
    - :315 `toBe` expected `plainDiff` _(expression)_
    - :316 `toBe` expected `'input'` _(literal)_
    - :323 `toBe` expected `0xff` _(expression)_
    - :324 `toBe` expected `8` _(literal)_
    - :325 `toHaveText` expected `'0xFF'` _(literal)_
    - :326 `toHaveValue` expected `'0F'` _(literal)_
    - :327 `toHaveValue` expected `'F0'` _(literal)_
- `the stage counter matches how much of the pipeline is actually revealed` — e2e/claims.spec.ts:330
    - :334 `toBe` expected `13` _(literal)_
    - :338 `toBe` expected `expectedVisible - 1` _(expression)_
    - :339 `toBe` expected `total - 1` _(expression)_
    - :340 `toBe` expected `expectedVisible` _(expression)_
    - :341 `toBe` expected `total` _(expression)_
    - :343 `toHaveLength` expected `expectedVisible` _(expression)_
    - :347 `expect` expected _no expected value_ _(none)_
- `S-box analysis` — e2e/claims.spec.ts:373
- `the DDT is a real distribution: every row accounts for all 16 inputs` — e2e/claims.spec.ts:374
    - :380 `toBe` expected `16` _(literal)_
    - :381 `toBe` expected `0` _(literal)_
    - :384 `toBe` expected `16` _(literal)_
    - :385 `toBe` expected `true` _(expression)_
- `the strength verdict matches the peak of the table it is drawn from` — e2e/claims.spec.ts:388
    - :396 `toBe` expected `8` _(literal)_
    - :399 `toBe` expected `weakPeak.value` _(expression)_
    - :400 `toContainText` expected `'Weak'` _(literal)_
    - :401 `toContainText` expected _no expected value_ _(none)_
    - :404 `toHaveAttribute` expected `'aria-checked', 'true'` _(expression)_
    - :405 `toHaveAttribute` expected `'aria-checked', 'false'` _(expression)_
    - :412 `toBe` expected `4` _(literal)_
    - :413 `toBe` expected `strongPeak.value` _(expression)_
    - :414 `toContainText` expected `'Strong'` _(literal)_
    - :415 `toContainText` expected _no expected value_ _(none)_
    - :418 `toHaveAttribute` expected `'aria-checked', 'true'` _(expression)_
    - :419 `toHaveText` expected `'Strong (PRESENT)'` _(literal)_
    - :422 `toBe` expected `JSON.stringify(weakDDT)` _(expression)_
- `clicking a cell reports that cell own count and count/16 as a percentage` — e2e/claims.spec.ts:425
    - :433 `toBeVisible` expected _no expected value_ _(none)_
    - :434 `toHaveText` expected `'0x${peak.row.toString(16).toUpperCase()}'` _(expression)_
    - :435 `toHaveText` expected `'0x${peak.col.toString(16).toUpperCase()}'` _(expression)_
    - :436 `toHaveText` expected `String(peak.value)` _(expression)_
    - :439 `toHaveText` expected `pct` _(expression)_
    - :440 `toContainText` expected `'Exploitable'` _(literal)_
    - :441 `toContainText` expected `pct` _(expression)_
    - :442 `toBeVisible` expected _no expected value_ _(none)_
    - :447 `toContainText` expected `'Δ=0x0'` _(literal)_
    - :448 `toContainText` expected _no expected value_ _(none)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :459 `toHaveText` expected `'0'` _(literal)_
    - :460 `toHaveText` expected `'0.0%'` _(literal)_
    - :461 `toHaveText` expected _no expected value_ _(none)_
    - :464 `toBeHidden` expected _no expected value_ _(none)_
    - :468 `toHaveText` expected `'16'` _(literal)_
    - :469 `toHaveText` expected `'100.0%'` _(literal)_
    - :470 `toHaveText` expected `'Trivial case (zero input difference).'` _(literal)_
    - :471 `toBeHidden` expected _no expected value_ _(none)_
    - :478 `expect` expected _no expected value_ _(none)_
    - :480 `toHaveText` expected _no expected value_ _(none)_
- `"use this differential" hands the clicked cell to the attack unchanged` — e2e/claims.spec.ts:485
    - :493 `toHaveClass` expected `/active/` _(regex)_
    - :495 `toHaveValue` expected `'00'` _(literal)_
    - :496 `toHaveValue` expected `hex2(peak.row)` _(expression)_
    - :497 `toHaveValue` expected `hex2(peak.col)` _(expression)_
    - :499 `toHaveText` expected `'0x${hex2(peak.row)}'` _(expression)_
    - :500 `toContainText` expected _no expected value_ _(none)_
- `live attack` — e2e/claims.spec.ts:510
- `a successful run names the key the page itself reveals` — e2e/claims.spec.ts:511
    - :518 `toContainText` expected `'500 sampled pairs;'` _(literal)_
    - :521 `toBeVisible` expected _no expected value_ _(none)_
    - :522 `toBeVisible` expected _no expected value_ _(none)_
    - :523 `toBeHidden` expected _no expected value_ _(none)_
    - :524 `toContainText` expected `'Top candidate matches instructor key'` _(literal)_
    - :528 `toHaveText` expected `k4` _(expression)_
    - :529 `toHaveText` expected `k4` _(expression)_
    - :530 `toHaveText` expected `k4` _(expression)_
    - :531 `toContainText` expected `'Top candidate: ${k4}.'` _(expression)_
    - :532 `toHaveText` expected `'1'` _(literal)_
    - :539 `expect` expected _no expected value_ _(none)_
    - :540 `expect` expected _no expected value_ _(none)_
    - :541 `expect` expected _no expected value_ _(none)_
- `the operation counters agree with the pair count and with each other` — e2e/claims.spec.ts:544
    - :553 `toBe` expected `pairs * 256 * 2` _(expression)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :563 `toBe` expected `product` _(expression)_
    - :564 `toBe` expected `pairs` _(expression)_
    - :565 `toBe` expected `opCount` _(expression)_
    - :568 `expect` expected _no expected value_ _(none)_
    - :576 `toBe` expected `500` _(literal)_
    - :581 `toBe` expected `1600` _(literal)_
- `the pair counter separates repeated samples from distinct data` — e2e/claims.spec.ts:584
    - :588 `toContainText` expected `'0 sampled pairs;'` _(literal)_
    - :590 `toContainText` expected `'100 sampled pairs;'` _(literal)_
    - :592 `toContainText` expected `'1100 sampled pairs;'` _(literal)_
    - :594 `toContainText` expected `'0 sampled pairs;'` _(literal)_
    - :595 `toBeHidden` expected _no expected value_ _(none)_
- `the same seed reproduces the same attack` — e2e/claims.spec.ts:598
    - :616 `toEqual` expected `first` _(expression)_
- `exact instructor differential sums contributing trails and labels assistance` — e2e/claims.spec.ts:619
    - :622 `expect` expected _no expected value_ _(none)_
    - :623 `expect` expected _no expected value_ _(none)_
    - :626 `expect` expected _no expected value_ _(none)_
    - :628 `toHaveValue` expected `peak` _(expression)_
    - :629 `toHaveAttribute` expected `'title', /sums all intermediate trails/` _(expression)_
    - :631 `toContainText` expected `'not the exact probability for the victim key'` _(literal)_
- `running with no pairs refuses rather than inventing a verdict` — e2e/claims.spec.ts:634
    - :638 `toHaveText` expected `'Please collect some pairs first.'` _(literal)_
    - :639 `toBeHidden` expected _no expected value_ _(none)_
    - :640 `toBeHidden` expected _no expected value_ _(none)_
- `an impossible target Δ fails loudly and explains why` — e2e/claims.spec.ts:643
    - :655 `toBeVisible` expected _no expected value_ _(none)_
    - :656 `toBeHidden` expected _no expected value_ _(none)_
    - :657 `toContainText` expected `"The bias didn't separate from noise"` _(literal)_
    - :658 `toHaveText` expected `'0'` _(literal)_
    - :661 `toBe` expected `k4` _(expression)_
    - :663 `expect` expected _no expected value_ _(none)_
    - :665 `toBe` expected _no expected value_ _(none)_
    - :668 `expect` expected _no expected value_ _(none)_
    - :669 `expect` expected _no expected value_ _(none)_
    - :670 `expect` expected _no expected value_ _(none)_
- `too few pairs fails, and the same differential succeeds once given enough` — e2e/claims.spec.ts:673
    - :681 `toBeVisible` expected _no expected value_ _(none)_
    - :682 `toBeHidden` expected _no expected value_ _(none)_
    - :683 `toBe` expected `k4` _(expression)_
    - :684 `expect` expected _no expected value_ _(none)_
    - :685 `toContainText` expected `'you need more pairs'` _(literal)_
    - :692 `toBeVisible` expected _no expected value_ _(none)_
    - :693 `toBeHidden` expected _no expected value_ _(none)_
    - :694 `toHaveText` expected `k4` _(expression)_
    - :695 `toHaveText` expected `'1'` _(literal)_
- `the pair-count sweep reports a rank per size and lands on rank 1 at the top` — e2e/claims.spec.ts:698
    - :705 `toMatch` expected `/^Sweep complete\. Ranks: /` _(regex)_
    - :710 `toEqual` expected `[50, 100, 200, 500, 1000, 2000]` _(expression)_
    - :712 `expect` expected _no expected value_ _(none)_
    - :713 `expect` expected _no expected value_ _(none)_
    - :716 `toBe` expected `1` _(literal)_
    - :717 `toBeVisible` expected _no expected value_ _(none)_
- `changing the chosen difference throws away pairs collected for the old one` — e2e/claims.spec.ts:720
    - :726 `toBeVisible` expected _no expected value_ _(none)_
    - :729 `toHaveText` expected `'0x07'` _(literal)_
    - :730 `toContainText` expected _no expected value_ _(none)_
    - :733 `toBeHidden` expected _no expected value_ _(none)_
- `S-box changes retire evidence and report the observed rank without a universal recovery claim` — e2e/claims.spec.ts:736
    - :740 `toHaveText` expected `'Weak (toy)'` _(literal)_
    - :741 `toHaveText` expected `'0x5A69'` _(literal)_
    - :747 `toHaveText` expected `'Strong (PRESENT)'` _(literal)_
    - :748 `toContainText` expected _no expected value_ _(none)_
    - :751 `toBeHidden` expected _no expected value_ _(none)_
    - :752 `toContainText` expected `'S-box swapped to "strong"'` _(literal)_
    - :753 `toHaveText` expected `'••'` _(literal)_
    - :765 `expect` expected _no expected value_ _(none)_
    - :767 `toBeVisible` expected _no expected value_ _(none)_
    - :768 `toContainText` expected `'distinct unordered pairs'` _(literal)_
- `DES comparison uses the independently enumerated nontrivial DDT maximum` — e2e/claims.spec.ts:785
    - :788 `toHaveLength` expected `64` _(literal)_
    - :793 `toBe` expected `64` _(literal)_
    - :800 `toHaveText` expected `'${maximum} / ${desRows[0].length}'` _(expression)_
- `the 2⁴⁷ full-DES figure is credited to the paper the timeline dates it to` — e2e/claims.spec.ts:803
    - :813 `toContainText` expected `'2⁴⁷'` _(literal)_
    - :814 `toContainText` expected `'CRYPTO ’92'` _(literal)_
    - :815 `toContainText` expected `'1991'` _(literal)_
    - :820 `toContainText` expected `'Full 16-Round DES'` _(literal)_
    - :821 `toContainText` expected `"CRYPTO '92"` _(literal)_
- `PRESENT` — e2e/claims.spec.ts:824
    - :833 `toHaveAttribute` expected `'data-verdict', 'recovered', {` _(expression)_
- `PRESENT rendered trace matches independent published permutation reference` — e2e/claims.spec.ts:837
    - :852 `toContainText` expected `'ciphertext ${expected}'` _(expression)_
    - :853 `toHaveCount` expected `31` _(literal)_
    - :856 `toContainText` expected `'5579C1387B228445'` _(literal)_
    - :858 `toContainText` expected _no expected value_ _(none)_
- `PRESENT bad ${field} length fails closed` — e2e/claims.spec.ts:866
    - :870 `toContainText` expected `'exactly ${n}'` _(expression)_
    - :871 `expect` expected _no expected value_ _(none)_
- `PRESENT printed keys and DDT recompute independently` — e2e/claims.spec.ts:873
    - :880 `toEqual` expected `expected` _(expression)_
    - :882 `toContainText` expected `'K2 ${expected[1]}'` _(expression)_
    - :890 `toBe` expected `4` _(literal)_
    - :891 `toHaveCount` expected `7` _(literal)_
    - :893 `toHaveValue` expected `expected[31]` _(expression)_
- `PRESENT negative claim retains passing checks and alarm despite full recovery` — e2e/claims.spec.ts:895
    - :900 `toHaveCount` expected `8` _(literal)_
    - :901 `toHaveCount` expected `8` _(literal)_
    - :903 `toHaveCount` expected `8, {` _(expression)_
    - :906 `toHaveClass` expected `'present-alarm'` _(literal)_
    - :907 `toContainText` expected _no expected value_ _(none)_
    - :910 `toContainText` expected _no expected value_ _(none)_
    - :913 `toContainText` expected _no expected value_ _(none)_
    - :917 `toHaveCount` expected `1` _(literal)_
    - :918 `toHaveAttribute` expected `'data-key', key.toUpperCase()` _(expression)_
    - :919 `toHaveValue` expected `referenceKeys(key)[31]` _(expression)_
- `PRESENT cancelled unwind marks counters incomplete` — e2e/claims.spec.ts:925
    - :928 `toContainText` expected `'running', { timeout: 120_000 }` _(expression)_
    - :930 `toContainText` expected `'incomplete', {` _(expression)_
    - :933 `toHaveCount` expected `0` _(literal)_
    - :934 `toHaveAttribute` expected `'data-verdict'` _(literal)_
    - :937 `toHaveText` expected `progress` _(expression)_
    - :938 `toHaveCount` expected `0` _(literal)_
    - :939 `toHaveAttribute` expected `'data-verdict'` _(literal)_
- `PRESENT mismatched K32 yields zero survivors` — e2e/claims.spec.ts:942
    - :947 `toHaveAttribute` expected `'data-verdict', 'none', {` _(expression)_
    - :950 `toHaveClass` expected `'present-info'` _(literal)_
    - :951 `toContainText` expected _no expected value_ _(none)_
    - :954 `toContainText` expected _no expected value_ _(none)_
    - :958 `toHaveCount` expected `0` _(literal)_
- `PRESENT leaving the tab mid-run terminates the Worker` — e2e/claims.spec.ts:961
    - :964 `toContainText` expected `'running', { timeout: 120_000 }` _(expression)_
    - :967 `toContainText` expected `'Left PRESENT', {` _(expression)_
    - :970 `toContainText` expected `'incomplete', {` _(expression)_
    - :975 `toHaveText` expected `progress` _(expression)_
    - :976 `toHaveCount` expected `0` _(literal)_
    - :977 `toHaveAttribute` expected `'data-verdict'` _(literal)_
- `PRESENT key change retires a completed recovery` — e2e/claims.spec.ts:980
    - :986 `toHaveAttribute` expected `'data-verdict'` _(literal)_
    - :987 `toHaveClass` expected `/present-alarm/` _(regex)_
    - :988 `toHaveCount` expected `0` _(literal)_
    - :989 `expect` expected _no expected value_ _(none)_
    - :990 `expect` expected _no expected value_ _(none)_
    - :991 `toContainText` expected `'retired'` _(literal)_
- `PRESENT re-entering the same key is a no-op` — e2e/claims.spec.ts:994
    - :1002 `toHaveAttribute` expected `'data-verdict', 'recovered', {` _(expression)_
    - :1005 `toHaveText` expected `verdict` _(expression)_
    - :1006 `toHaveCount` expected `1` _(literal)_
    - :1007 `toHaveText` expected `survivor` _(expression)_
    - :1008 `toHaveAttribute` expected `'data-key', key!` _(expression)_
    - :1009 `toHaveText` expected `pair` _(expression)_
- `PRESENT bad K32 length fails closed` — e2e/claims.spec.ts:1012
    - :1016 `toContainText` expected `'exactly 16', { timeout: 120_000 }` _(expression)_
    - :1017 `toHaveCount` expected `0` _(literal)_
    - :1018 `toHaveAttribute` expected `'data-verdict'` _(literal)_
- `PRESENT invariant 3 Worker receives only K32 and the known pair` — e2e/claims.spec.ts:1021
    - :1050 `toHaveLength` expected `1` _(literal)_
    - :1052 `toEqual` expected `['k32', 'pair']` _(expression)_
    - :1053 `toEqual` expected `['plaintext', 'ciphertext']` _(expression)_
    - :1054 `toBe` expected `false` _(expression)_
- `PRESENT highlighted wires map S-box 1 with bit 63 on the left` — e2e/claims.spec.ts:1058
    - :1062 `toHaveAttribute` expected `'aria-label', /bit 63 on the left and bit 0 on the right/` _(expression)_
    - :1063 `toContainText` expected `'input bit (before pLayer)'` _(literal)_
    - :1064 `toContainText` expected `'output bit (after pLayer)'` _(literal)_
    - :1065 `toEqual` expected `[` _(expression)_
    - :1081 `toHaveLength` expected `4` _(literal)_
    - :1082 `toEqual` expected `[` _(expression)_
    - :1088 `expect` expected _no expected value_ _(none)_
- `PRESENT all four printed Appendix I vectors recompute independently` — e2e/claims.spec.ts:1091
    - :1094 `toHaveCount` expected `4` _(literal)_
    - :1101 `expect` expected _no expected value_ _(none)_
    - :1105 `toBe` expected `expected` _(expression)_
    - :1106 `toBe` expected `plaintext` _(expression)_
    - :1107 `toBe` expected `referenceDecrypt(BigInt('0x' + ciphertext), key)` _(expression)_
    - :1108 `toBe` expected _no expected value_ _(none)_
    - :1111 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :1112 `toContainText` expected `'✓ matches CHES 2007 Appendix I'` _(literal)_
    - :1114 `toEqual` expected `[` _(expression)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (5043 bytes)
- `mutation-evidence-present.json` (18279 bytes)
- `scripts/check-challenge-mutations.mjs` (9111 bytes)
- `scripts/check-present-mutations.mjs` (9637 bytes)
- `src/crypto/permutation.ts` (1939 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 21965 bytes):

```markdown
## What It Is

**Differential cryptanalysis** is a chosen-plaintext attack on block ciphers that exploits how plaintext differences propagate through encryption to recover key material. Co-invented by Eli Biham and Adi Shamir in 1990, it fundamentally transformed cryptography by proving that large key sizes and block sizes alone do not guarantee security — the underlying mathematical structure must be carefully designed. The first two panels demonstrate a statistical attack on a simplified 4-round SPN. The FEAL-4 panel applies round peeling to a published cipher with a probability-1 differential. The final Challenge lets students implement and measure the toy last-round recovery in Python.

The toy’s strong S-box is PRESENT’s S-box; the PRESENT tab runs the full PRESENT-80 cipher and its reversible key schedule.
```

Full README: https://github.com/systemslibrarian/crypto-lab-biham-lens/blob/HEAD/README.md

---

## Padding Oracle

- **slug**: `crypto-lab-padding-oracle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-padding-oracle
- **live**: https://systemslibrarian.github.io/crypto-lab-padding-oracle/
- **commit_sha**: `dfa03d02b8d60605ced1df083bc65e9d5a15f1cd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: intermediate  ·  **--accent**: var(--color-primary)
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Padding Oracle  — _read from index.html_

**Subtitle**: AES-CBC · PKCS#7 · Vaudenay 2002  — _read from index.html_

**Description**: Recover AES-CBC plaintext byte by byte when a matching valid/invalid padding oracle is exposed — no key recovery required — then watch authenticated decryption shut the oracle down.  — _read from index.html_

**Why it matters**: Padding oracles have affected deployed systems including TLS and ASP.NET. They show why ciphertext must be authenticated before padded CBC is decrypted, and why AEAD is the default for new designs.  — _read from index.html_

**Card copy**: Recover a secret message byte by byte just by asking whether its padding was valid: Vaudenay's 2002 attack on real AES-CBC, with the related ASP.NET, Lucky Thirteen and POODLE attacks.

**Chips**: AES-CBC · PKCS#7 · Vaudenay 2002 · POODLE

**Implements**: AES `src/oracle.ts:96`, AES-CBC `src/oracle.ts:96`, AES-GCM `src/ui.ts:982`, HMAC `src/oracle.ts:82`, SHA-256 `src/oracle.ts:116`

**Attacks shown**: Chosen-ciphertext attack `src/exploits.ts:50`, Chosen-plaintext attack `src/exploits.ts:167`, Ciphertext malleability `README.md:57`, IV reuse `src/exploits.ts:180`, Known-plaintext attack `src/exploits.ts:172`, Man-in-the-middle `src/exploits.ts:139`, Nonce reuse `README.md:72`, Padding oracle `index.html:41`, Side-channel (unspecified) `README.md:46`, Timing side-channel `src/exploits.ts:102`

**References**: AES-CCM, AES-SIV, ChaCha20, ChaCha20-Poly1305, IPsec ESP, Poly1305, SHA-1, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44448-3_41` — first seen README.md:137 (2×)
- `10.1007/3-540-46035-7_35` — first seen README.md:134 (2×)
- `10.1109/sp.2013.42` — first seen README.md:135 (2×)
- `10.1145/3243734.3243775` — first seen README.md:136 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:138 (2×)
- `10.6028/nist.sp.800-38a` — first seen README.md:139 (2×)
- `doi.org/10.1007/3-540-44448-3_41` — first seen README.md:137 (2×)
- `doi.org/10.1007/3-540-46035-7_35` — first seen README.md:134 (3×)
- `doi.org/10.1109/sp.2013.42` — first seen README.md:135 (2×)
- `doi.org/10.1145/3243734.3243775` — first seen README.md:136 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:138 (2×)
- `doi.org/10.6028/nist.sp.800-38a` — first seen README.md:139 (3×)
- `EUROCRYPT 2002` — first seen README.md:120 (4×)
- `eurocrypt2002` — first seen README.md:120 (3×)
- `FIPS 197` — first seen README.md:138 (2×)
- `NIST SP 800-38A` — first seen README.md:139 (3×)
- `RFC 3602` — first seen README.md:91 (1×)
- `RFC 5652` — first seen src/student-challenge.ts:56 (1×)
- `RFC 7366` — first seen src/student-challenge.ts:90 (1×)
- `RFC 8446` — first seen README.md:103 (4×)
- `RFC 9846` — first seen README.md:103 (7×)
- `rfc5652` — first seen src/student-challenge.ts:56 (1×)
- `rfc7366` — first seen src/student-challenge.ts:90 (1×)
- `rfc9846` — first seen README.md:126 (2×)

**Stated limitations (page)**:

- _(caveat, index.html)_ Requires: Constant-time MAC comparison. Timing differences in comparison can still leak information.
- _(caveat, index.html)_ Limitation: This reduces one timing signal but is not a complete fix. Later MAC processing, error paths, or downstream behavior can still reveal padding. Lucky Thirteen shows that very small timing differences matter.

**README — What Can Go Wrong**:

```text
- **Distinguishable error responses** — any reliably different response after padding validation can supply the one-bit oracle; this is what broke ASP.NET (MS10-070 / CVE-2010-3332). A particular HTTP status-code pair is not required.
- **Timing side-channels in padding validation** — even constant-time padding checks can leak information through MAC computation length differences, as demonstrated by Lucky Thirteen against TLS CBC cipher suites.
- **Ignored padding bytes in SSL 3.0** — SSL 3.0 only validates the last padding byte, so whether the server accepts a modified record is itself a padding oracle — which is what POODLE (Padding Oracle On Downgraded Legacy Encryption) exploits to recover one plaintext byte per ~256 requests.
- **Predictable IVs in TLS 1.0** — reusing the last ciphertext block as the next record's IV (BEAST) enables a related chosen-plaintext attack against CBC, even without a padding oracle.
- **Processing unauthenticated CBC** — verify integrity over the IV, ciphertext, and relevant context before attempting padded CBC decryption. Prefer a reviewed AEAD construction such as AES-GCM or ChaCha20-Poly1305 for new designs.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (21932 bytes)
- `mutation-evidence.json` (8718 bytes)
- `scripts/challenge-mutations.mjs` (14074 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/claim-mutations.mjs` (6544 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15583 bytes):

```markdown
## What It Is

`crypto-lab-padding-oracle` is a browser-based interactive demonstration of the **CBC padding oracle attack** (Vaudenay 2002) — a chosen-ciphertext attack that recovers the plaintext of CBC ciphertext accepted under the oracle's key, without recovering that key, using only observable padding validity. All cryptographic operations use the browser's native WebCrypto API: real AES-128-CBC encryption with PKCS#7 padding, real AES-256-GCM for the AEAD defense demo, and real padding validation on queries that reach CBC decryption; the Encrypt-then-MAC server rejects modified ciphertext before that check. The attack exploits CBC combined with observable padding behavior, not a weakness in AES itself. In the **Challenge** tab, students write this attack themselves in Python and recover a new secret message in every game. The lab counts the oracle queries that their program sends.
```

Full README: https://github.com/systemslibrarian/crypto-lab-padding-oracle/blob/HEAD/README.md

---

## Timing Oracle

- **slug**: `crypto-lab-timing-oracle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-timing-oracle
- **live**: https://systemslibrarian.github.io/crypto-lab-timing-oracle/
- **commit_sha**: `b929fe8e8266d9bc66cf2526bcf7b8935a6ca4cf` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #007a6b
- **MISSING FIELDS**: verification

**Name (H1)**: Timing Oracle  — _read from src/ui.ts_

**Subtitle**: Timing side-channels · Constant-time defenses  — _read from src/ui.ts_

**Description**: Runs vulnerable vs constant-time string comparison, HMAC verification, RSA exponentiation, and cache access in your browser and measures whether a secret-dependent timing signal is detectable.  — _read from src/ui.ts_

**Why it matters**: Choosing the right algorithm is not enough: timing leaks have broken RSA, AES, HMAC, and TLS in shipped systems. When execution time depends on secret data, an attacker who measures it can recover keys and MACs, which is why constant-time code is mandatory in crypto.  — _read from src/ui.ts_

**Card copy**: Measure real timing leaks in your browser: string comparison, HMAC checking, RSA private-key bits and cache timing.

**Chips**: Timing Attack · HMAC · RSA · Cache-Timing

**Implements**: HMAC `src/hmac.ts:60`, Montgomery ladder `src/rsa.ts:64`, RSA `src/rsa.ts:156`, RSA-PSS `src/rsa.ts:183`, SHA-256 `src/hmac.ts:70`

**Attacks shown**: Cache timing `src/cache.ts:12`, Fault injection `README.md:51`, Key recovery `README.md:25`, Padding oracle `README.md:48`, Side-channel (unspecified) `src/ui.ts:146`, Timing side-channel `src/animate.ts:269`

**References**: AES, AES-GCM, Argon2, Diffie-Hellman, HQC, ML-KEM, bcrypt, scrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/11605805_1` — first seen README.md:135 (2×)
- `10.1007/3-540-68697-5_9` — first seen README.md:132 (2×)
- `10.1109/sp.2013.42` — first seen README.md:134 (2×)
- `10.1109/sp40000.2020.00007` — first seen README.md:136 (2×)
- `10.1145/1455526.1455530` — first seen README.md:133 (2×)
- `10.17487/RFC2104` — first seen README.md:138 (2×)
- `10.17487/RFC8017` — first seen README.md:139 (2×)
- `CRYPTO ’96` — first seen README.md:132 (2×)
- `doi.org/10.1007/11605805_1` — first seen README.md:135 (2×)
- `doi.org/10.1007/3-540-68697-5_9` — first seen README.md:132 (2×)
- `doi.org/10.1109/sp.2013.42` — first seen README.md:134 (2×)
- `doi.org/10.1109/sp40000.2020.00007` — first seen README.md:136 (2×)
- `doi.org/10.1145/1455526.1455530` — first seen README.md:133 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:138 (3×)
- `doi.org/10.17487/RFC8017` — first seen README.md:139 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:57 (2×)
- `RFC 2104` — first seen README.md:138 (3×)
- `RFC 4231` — first seen README.md:103 (1×)
- `RFC 8017` — first seen README.md:139 (2×)
- `RFC 8439` — first seen README.md:57 (2×)

**Stated limitations (page)**:

- _(caveat, src/ui.ts)_ Honest caveat: the "constant-time" JS here has a uniform instruction schedule, but JavaScript is not truly constant-time at the engine level — JIT, GC, and branch prediction can still add data-dependent variation. In production, use a vetted native primitive.
- _(caveat, src/ui.ts)_ Note: the L1–DRAM ladder above is a fixed reference diagram of typical hardware latencies, not values measured in your browser. The measured result is the cached-vs-uncached chart; browsers cannot expose real cache-line timing to JavaScript.
- _(caveat, src/ui.ts)_ Caveat for this demo: the constant-time code here fixes the instruction schedule (no secret-dependent branch, loop, or memory access), which is the property being taught — but a managed runtime like JavaScript is not guaranteed constant-time end-to-end. Real deployments rely on audited native primitives (libsodium, BoringSSL) and, where possible, hardware instructions.

**README — What Can Go Wrong**:

```text
- Naive `==`/`memcmp`-style comparison of secrets, MACs, or tokens returns early on the first mismatched byte, leaking how much of a guess is correct one character at a time.
- Secret-dependent branches and table lookups (square-and-multiply exponentiation, S-box accesses) create data-dependent timing that statistical sampling can amplify into key recovery.
- A "no leak" result in a coarse-timer environment is not a safety proof — a more precise timer, a co-resident attacker, or more samples can resolve a signal this run could not.
- Cache-timing depends on the memory hierarchy and can leak across process and tenant boundaries, so even "constant-time" source can be undermined by the CPU and compiler.
- Source-level constant-time discipline does not guarantee engine-level constant time: a JIT, GC, bounds checks, or string interning can reintroduce data-dependent timing the language cannot control.
```

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:32
    - :32 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:38
    - :38 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:39
    - :39 `toBeEnabled` expected `{ timeout: 90_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:40
    - :40 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:47
    - :47 `toBeEnabled` expected `{ timeout: 90_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `toHaveAttribute` expected `'aria-busy', 'true', { timeout: 90_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:50
    - :50 `toBeEnabled` expected `{ timeout: 90_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:58
    - :58 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:76
    - :76 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:78
    - :78 `toBe` expected `true` _(expression)_
- `panel 1 mechanism counts the exact characters the compare loop inspects` — e2e/claims.spec.ts:113
    - :130 `toBe` expected `8` _(literal)_
    - :131 `toBe` expected `4` _(literal)_
    - :132 `toBe` expected `1` _(literal)_
    - :134 `toBe` expected `cells.length` _(expression)_
    - :135 `toBe` expected `3` _(literal)_
    - :140 `toBe` expected `matched + mismatched` _(expression)_
    - :142 `toBe` expected `cells.length` _(expression)_
    - :145 `expect` expected _no expected value_ _(none)_
    - :146 `expect` expected _no expected value_ _(none)_
    - :147 `expect` expected _no expected value_ _(none)_
    - :153 `expect` expected _no expected value_ _(none)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :159 `toBe` expected `'8'` _(literal)_
- `panel 1 mechanism reports zero checks when the length gate fires` — e2e/claims.spec.ts:162
    - :183 `expect` expected _no expected value_ _(none)_
    - :184 `expect` expected _no expected value_ _(none)_
    - :190 `toBe` expected `0` _(literal)_
    - :194 `toBe` expected `cells.length` _(expression)_
    - :197 `expect` expected _no expected value_ _(none)_
    - :198 `expect` expected _no expected value_ _(none)_
    - :199 `expect` expected _no expected value_ _(none)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :205 `expect` expected _no expected value_ _(none)_
- `panel 1 verdict follows the timing gap the same panel reported` — e2e/claims.spec.ts:211
    - :224 `expect` expected _no expected value_ _(none)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :231 `expect` expected _no expected value_ _(none)_
    - :236 `toMatch` expected _no expected value_ _(none)_
    - :239 `toMatch` expected _no expected value_ _(none)_
    - :247 `toMatch` expected `/stayed flat/iu` _(regex)_
    - :248 `expect` expected _no expected value_ _(none)_
    - :254 `expect` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :259 `expect` expected _no expected value_ _(none)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :274 `expect` expected _no expected value_ _(none)_
    - :278 `expect` expected _no expected value_ _(none)_
    - :280 `toBe` expected `0` _(literal)_
    - :281 `toBe` expected `25` _(literal)_
    - :282 `toEqual` expected `prefixes` _(expression)_
- `panel 2 shows the real HMAC of the message and a verdict its own numbers support` — e2e/claims.spec.ts:285
    - :308 `expect` expected _no expected value_ _(none)_
    - :311 `toEqual` expected `[0, 4, 8, 12, 16]` _(expression)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
- `panel 3 multiply counts equal the exponent Hamming weight the page rendered` — e2e/claims.spec.ts:335
    - :342 `expect` expected _no expected value_ _(none)_
    - :343 `toBe` expected `true` _(expression)_
    - :347 `toBe` expected `bits.length` _(expression)_
    - :353 `toBe` expected `'${bits.length} squares · ${ones} multiplies'` _(expression)_
    - :354 `toBe` expected `'${bits.length} squares · ${bits.length} multiplies'` _(expression)_
    - :357 `toBe` expected `RSA_WINDOW_BITS` _(expression)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
    - :370 `toEqual` expected `[` _(expression)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :380 `expect` expected _no expected value_ _(none)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :391 `expect` expected _no expected value_ _(none)_
- `panel 3 ladder tally does not move across freshly generated keys` — e2e/claims.spec.ts:398
    - :424 `expect` expected _no expected value_ _(none)_
    - :430 `toBe` expected `1` _(literal)_
    - :431 `toBe` expected `RSA_WINDOW_BITS` _(expression)_
    - :432 `expect` expected _no expected value_ _(none)_
    - :436 `toBe` expected `'${RSA_WINDOW_BITS} squares · ${RSA_WINDOW_BITS} multiplies'` _(expression)_
    - :439 `expect` expected _no expected value_ _(none)_
- `panel 4 cache verdict is recomputed from the cached/uncached means it published` — e2e/claims.spec.ts:442
    - :449 `toEqual` expected `['Cached', 'Uncached']` _(expression)_
    - :452 `expect` expected _no expected value_ _(none)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :478 `expect` expected _no expected value_ _(none)_
    - :480 `expect` expected _no expected value_ _(none)_
    - :488 `toBe` expected `'~1 ns'` _(literal)_
    - :489 `toBe` expected `'~80 ns'` _(literal)_
    - :491 `toBe` expected `'~1 ns'` _(literal)_
    - :492 `toBe` expected `'~80 ns'` _(literal)_
- `regression: a verdict never outlives the inputs it was measured from` — e2e/claims.spec.ts:495
    - :500 `toMatch` expected `/Timing signal observed this run|Both paths drifted this run|Signal below noise/u` _(regex)_
    - :501 `toBe` expected `1` _(literal)_
    - :506 `toContainText` expected `'Inputs changed'` _(literal)_
    - :510 `toContainText` expected `measured!.split('.')[0]!.replace(/^[⚠✓•]\s*/u, '').trim()` _(expression)_
    - :511 `expect` expected _no expected value_ _(none)_
    - :512 `toBe` expected `0` _(literal)_
    - :516 `toContainText` expected `/Timing signal observed this run|Both paths drifted this run|Signal below noise/u` _(regex)_
    - :517 `toBe` expected `1` _(literal)_
    - :523 `toContainText` expected `'Inputs changed'` _(literal)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :526 `toContainText` expected `'Inputs changed'` _(literal)_
    - :529 `toContainText` expected `newMac.slice(0, 16)` _(expression)_
- `regression: a verdict does not outlive inputs changed while the run is still in flight` — e2e/claims.spec.ts:532
    - :542 `expect` expected _no expected value_ _(none)_
    - :574 `toBeEnabled` expected `{ timeout: 90_000 }` _(expression)_
    - :577 `toContainText` expected `'Inputs changed'` _(literal)_
    - :578 `expect` expected _no expected value_ _(none)_
    - :579 `toBe` expected `0` _(literal)_
    - :580 `toBe` expected `NEW` _(expression)_
    - :585 `expect` expected _no expected value_ _(none)_
    - :586 `toContainText` expected `'Inputs changed'` _(literal)_
    - :590 `toContainText` expected `newMac.slice(0, 16)` _(expression)_
- `regression: malformed MAC hex reaches the failure state and names the cause` — e2e/claims.spec.ts:593
    - :602 `toContainText` expected `'hex'` _(literal)_
    - :603 `toContainText` expected `'Run failed'` _(literal)_
    - :604 `toContainText` expected `'hex'` _(literal)_
    - :605 `toContainText` expected `'HMAC timing run failed'` _(literal)_
    - :606 `toBe` expected `0` _(literal)_
    - :611 `toContainText` expected `'even length'` _(literal)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :617 `toContainText` expected `'Run failed'` _(literal)_
    - :618 `toBe` expected `1` _(literal)_
- `an RSA benchmark failure is reported with its cause and leaves the control usable` — e2e/claims.spec.ts:621
    - :635 `toContainText` expected `'RSA run failed'` _(literal)_
    - :636 `toContainText` expected `'injected WebCrypto keygen failure'` _(literal)_
    - :637 `toContainText` expected `'injected WebCrypto keygen failure'` _(literal)_
    - :638 `toBe` expected `0` _(literal)_
    - :641 `toBeEnabled` expected _no expected value_ _(none)_
    - :643 `toContainText` expected `'RSA run failed'` _(literal)_
- `the modeled overlay is drawn, labelled as modeled, and changes no measurement` — e2e/claims.spec.ts:651
    - :673 `toBeChecked` expected _no expected value_ _(none)_
    - :678 `expect` expected _no expected value_ _(none)_
    - :680 `expect` expected _no expected value_ _(none)_
    - :681 `expect` expected _no expected value_ _(none)_
    - :691 `expect` expected _no expected value_ _(none)_
    - :694 `toBeChecked` expected _no expected value_ _(none)_
    - :698 `toBe` expected `before.chart` _(expression)_
    - :702 `toBe` expected `before.summary` _(expression)_
    - :703 `toBe` expected `before.verdict` _(expression)_
    - :704 `toEqual` expected `before.table` _(expression)_
    - :705 `toBe` expected `before.hist` _(expression)_
    - :709 `toBe` expected `before.chart` _(expression)_
    - :710 `toBe` expected `before.summary` _(expression)_
    - :711 `toEqual` expected `before.table` _(expression)_
- `replaying a mechanism animation re-runs it without moving the counts it reports` — e2e/claims.spec.ts:714
    - :729 `toBeVisible` expected _no expected value_ _(none)_
    - :732 `expect` expected _no expected value_ _(none)_
    - :743 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `only one panel is ever being timed at once` — e2e/claims.spec.ts:747
    - :779 `toBeVisible` expected _no expected value_ _(none)_
    - :788 `toBeEnabled` expected _no expected value_ _(none)_
    - :790 `expect` expected _no expected value_ _(none)_
    - :791 `toEqual` expected `ids.slice().sort()` _(expression)_
    - :792 `toBe` expected `1` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (19501 bytes)
- `scripts/challenge-mutations.mjs` (12426 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19073 bytes):

```markdown
## What It Is

`crypto-lab-timing-oracle` is a browser demo of timing side-channel behavior in string comparison, WebCrypto HMAC-SHA-256 verification, toy RSA arithmetic, and cache-sensitive memory access patterns. It shows vulnerable and constant-time implementations side by side using live browser timing measurements. The core cryptographic primitives in this demo are HMAC-SHA-256 and RSA, while the timing panels illustrate how implementation choices can leak secret-dependent information. HMAC is a symmetric primitive and RSA is an asymmetric primitive, and both are evaluated here under a side-channel threat model where attackers observe timing differences.

Below the panels, a **Python Challenge** lets students write the attack themselves. Their program recovers a 5-byte MAC from modelled comparison times with random noise, and then fails against the constant-time comparison.
```

Full README: https://github.com/systemslibrarian/crypto-lab-timing-oracle/blob/HEAD/README.md

---

## Nonce Guard

- **slug**: `crypto-lab-nonce-guard`
- **repo**: https://github.com/systemslibrarian/crypto-lab-nonce-guard
- **live**: https://systemslibrarian.github.io/crypto-lab-nonce-guard/
- **commit_sha**: `76e36f95d8b44cbfef1c6cad7bf6426fabcc2f1d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: intermediate  ·  **--accent**: #60a5fa
- **MISSING FIELDS**: verification

**Name (H1)**: Nonce Guard  — _read from index.html_

**Subtitle**: AES-GCM · AES-GCM-SIV · nonce misuse (AEAD)  — _read from index.html_

**Description**: Reuse a (key, nonce) pair and watch AES-GCM leak the plaintext XOR, recover its GHASH key via Joux's forbidden attack, and forge tags — while AES-GCM-SIV degrades gracefully.  — _read from index.html_

**Why it matters**: Nonce reuse isn't hypothetical: a 2016 Internet-wide study found 184 HTTPS servers repeating AES-GCM nonces, breaking authenticity and enabling content injection. Reuse also exposes the plaintext XOR; recovering plaintext from it requires known or guessed content. A misuse-resistant AEAD can limit this damage, subject to its construction assumptions and usage bounds.  — _read from index.html_

**Card copy**: Reuse a nonce in AES-GCM and watch an attacker recover the keystream and the GHASH authentication key. Then see how AES-GCM-SIV (RFC 8452) builds a synthetic IV that limits the damage from the same mistake.

**Chips**: AES-GCM · AES-GCM-SIV · RFC 8452 · Synthetic IV

**Implements**: AES `src/crypto.ts:28`, AES-GCM `src/crypto.ts:28`, AES-SIV `src/crypto.ts:48`, Diffie-Hellman `src/gf128poly.ts:177`, GHASH `src/crypto.ts:302`

**Attacks shown**: Birthday bound `README.md:46`, Factoring `src/main.ts:272`, Key recovery `src/main.ts:262`, Known-plaintext attack `src/crypto.ts:212`, Nonce reuse `src/crypto.ts:183`, Padding oracle `README.md:78`

**Comment-only (named in code comments, not executed)**: AES-CTR `src/crypto.ts:101`

**References**: AES-CTR, Ascon, ChaCha20, ChaCha20-Poly1305, HKDF, HMAC, Poly1305, SHA-256, SHA-384, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/11761679_23` — first seen README.md:145 (2×)
- `10.1007/978-3-540-85174-5_9` — first seen README.md:144 (2×)
- `10.1145/2810103.2813613` — first seen README.md:146 (2×)
- `10.17487/RFC8452` — first seen README.md:147 (2×)
- `10.46586/tosc.v2017.i4.240-267` — first seen README.md:148 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:149 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:142 (2×)
- `CRYPTO 2008` — first seen README.md:144 (2×)
- `doi.org/10.1007/11761679_23` — first seen README.md:145 (2×)
- `doi.org/10.1007/978-3-540-85174-5_9` — first seen README.md:144 (2×)
- `doi.org/10.1145/2810103.2813613` — first seen README.md:146 (2×)
- `doi.org/10.17487/RFC8452` — first seen README.md:147 (5×)
- `doi.org/10.46586/tosc.v2017.i4.240-267` — first seen README.md:148 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:149 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:142 (3×)
- `ePrint 2016/475` — first seen README.md:143 (2×)
- `eprint.iacr.org/2016/475` — first seen README.md:143 (2×)
- `EUROCRYPT 2006` — first seen README.md:145 (2×)
- `FIPS 140-2` — first seen index.html:463 (1×)
- `FIPS 197` — first seen README.md:149 (2×)
- `NIST SP 800-38D` — first seen README.md:8 (12×)
- `RFC 5116` — first seen README.md:37 (7×)
- `RFC 8452` — first seen README.md:8 (34×)
- `RFC 9001` — first seen README.md:91 (1×)
- `RFC 9846` — first seen README.md:90 (2×)
- `rfc5116` — first seen README.md:96 (2×)
- `rfc8452` — first seen README.md:96 (1×)
- `rfc9846` — first seen README.md:98 (1×)

**Stated limitations (page)**:

- _(limitation, index.html)_ Bounded misuse resistance — repeating identical key, nonce, AAD, and plaintext repeats the encrypted result; length remains visible. This demo does not measure a security bound or attempt a SIV forgery. RFC 8452 recommends random nonces rather than intentional reuse. Not FIPS-approved — cannot use in FIPS 140-2/3 contexts No online encryption — must have full plaintext before starting (not suitable for streaming) Two passes over the data — the tag must be computed before encryption can begin, so throughput can approach half that of single-pass AES-GCM on long messages, though hardware-optimized (AES-NI + PCLMULQDQ) implementations narrow the gap Not yet widely deployed — operational experience is thin compared to AES-GCM

**README — What Can Go Wrong**:

```text
- **Nonce reuse in AES-GCM:** reusing any (key, nonce) pair allows an attacker with two ciphertexts to recover `P1 ⊕ P2` and, via Joux's "forbidden attack," solve a polynomial equation over GF(2¹²⁸) for candidate GHASH keys H — enabling tag forgery under that nonce.
- **Random nonce collision:** with randomly generated 96-bit nonces, NIST SP 800-38D §8.3 caps the total at 2³² invocations across all devices sharing the key — the limit that holds the probability of a repeated IV at or below the 2⁻³² bound required by §8, and deliberately far stricter than the ~2⁴⁸ birthday bound of a 96-bit space. Rotate keys well before this limit.
- **Missing AAD binding:** failing to include the correct Additional Authenticated Data allows an attacker to swap AAD contexts (e.g., replay an old ciphertext in a new session).
- **AES-GCM-SIV equality leakage:** repeating the same key, nonce, AAD, and plaintext reproduces the tag and ciphertext. This lab uses empty AAD. Ciphertext lengths remain visible, and a few observed results do not establish the construction's security bounds.
- **Truncated tags:** AES-GCM allows tags shorter than 128 bits. Tags below 96 bits are vulnerable to forgery by online guessing. Always use 128-bit tags.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `attack output accurately distinguishes XOR bytes from decoded plaintext` — e2e/claims.spec.ts:27
    - :33 `toContainText` expected `'Recovered P₁ ⊕ P₂'` _(literal)_
    - :34 `toContainText` expected `'ASCII PREVIEW OF XOR BYTES (NOT DECODED PLAINTEXT)'` _(literal)_
    - :35 `toContainText` expected `'It is not either plaintext'` _(literal)_
    - :36 `toContainText` expected `'DECODED (PRINTABLE)'` _(literal)_
- `Level 1 turns the XOR into a recovered Message 2 and checks it byte-for-byte` — e2e/claims.spec.ts:39
    - :47 `toContainText` expected `'APPLYING THAT EXTRA INFORMATION'` _(literal)_
    - :49 `toBe` expected `m2` _(expression)_
    - :50 `toContainText` expected `'MESSAGE 2 RECOVERED IN FULL'` _(literal)_
    - :55 `toContainText` expected `'MESSAGE 2 PARTIALLY RECOVERED'` _(literal)_
    - :56 `toContainText` expected `'MESSAGE 2 RECOVERED IN FULL'` _(literal)_
    - :57 `toBe` expected `'a much lon'` _(literal)_
- `Level 2 recovers the real GHASH key from the learner-supplied messages` — e2e/claims.spec.ts:60
    - :71 `expect` expected _no expected value_ _(none)_
    - :76 `toContainText` expected `'Computed from your Message 1 and Message 2'` _(literal)_
    - :77 `toContainText` expected `'Not derived from your Message 1 or Message 2'` _(literal)_
    - :78 `toContainText` expected `'two fixed 16-byte probes'` _(literal)_
    - :81 `toContainText` expected `'KEY EQUATION SOLVED'` _(literal)_
    - :82 `toContainText` expected `'Degree'` _(literal)_
    - :88 `toHaveLength` expected `32` _(literal)_
    - :89 `toBe` expected `truth` _(expression)_
    - :91 `toContainText` expected `'H RECOVERED EXACTLY'` _(literal)_
    - :92 `toContainText` expected `'FORGERY ACCEPTED'` _(literal)_
    - :93 `toContainText` expected `'INTEGRITY BROKEN'` _(literal)_
    - :95 `toContainText` expected `'WHAT THE RECEIVER DECRYPTS FROM THE FORGED BLOB'` _(literal)_
    - :96 `expect` expected _no expected value_ _(none)_
- `Level 2 declines honestly when two identical messages carry no information` — e2e/claims.spec.ts:101
    - :109 `toContainText` expected `'NO KEY RECOVERED — the two ciphertexts are identical'` _(literal)_
    - :110 `toContainText` expected `'0 = 0'` _(literal)_
    - :111 `toContainText` expected `'H RECOVERED EXACTLY'` _(literal)_
    - :112 `toContainText` expected `'FORGERY ACCEPTED'` _(literal)_
    - :113 `toContainText` expected `'INTEGRITY BROKEN'` _(literal)_
    - :114 `toContainText` expected `'Level 2 recovered nothing'` _(literal)_
    - :115 `toContainText` expected `'recovered exactly'` _(literal)_
- `Level 2 declines, rather than faking, past its stated root-search budget` — e2e/claims.spec.ts:118
    - :127 `toContainText` expected `'NOT RUN — a message is longer than 512 bytes'` _(literal)_
    - :128 `toContainText` expected `'not a limit of Joux'` _(literal)_
    - :129 `toContainText` expected `'H RECOVERED EXACTLY'` _(literal)_
    - :130 `toContainText` expected `'INTEGRITY BROKEN'` _(literal)_
    - :131 `toContainText` expected `'declined to run'` _(literal)_
    - :135 `toContainText` expected `'H RECOVERED EXACTLY'` _(literal)_
    - :136 `toContainText` expected `'INTEGRITY BROKEN'` _(literal)_
- `the stored-data scenario claims no more about Tink or RFC 8452 than they do` — e2e/claims.spec.ts:139
    - :146 `toContainText` expected `'offers AES-GCM-SIV as a supported AEAD key type'` _(literal)_
    - :147 `toContainText` expected `'recommends AES128_GCM for most uses'` _(literal)_
    - :148 `toContainText` expected `'uses it for key wrapping'` _(literal)_
    - :149 `toContainText` expected `'designed for this'` _(literal)_
    - :150 `toContainText` expected `'not a claim that RFC 8452 defines a dedicated key-wrapping mode'` _(literal)_
- `the screen-reader announcement claims the integrity break only when the badges do` — e2e/claims.spec.ts:153
    - :162 `expect` expected _no expected value_ _(none)_
    - :168 `toContainText` expected `'H RECOVERED EXACTLY'` _(literal)_
    - :169 `toContainText` expected `'FORGERY ACCEPTED'` _(literal)_
    - :170 `toContainText` expected `'recovered exactly'` _(literal)_
    - :171 `toContainText` expected `'forged tag was accepted'` _(literal)_
    - :173 `toContainText` expected `'H was recovered exactly'` _(literal)_
    - :180 `toBeChecked` expected _no expected value_ _(none)_
    - :183 `toContainText` expected `'nonce-reuse attacks on this page do not apply'` _(literal)_
    - :184 `toContainText` expected `'recovered exactly'` _(literal)_
- `the SIV exhibit preserves RFC 8452 zero-length plaintexts` — e2e/claims.spec.ts:187
    - :192 `toHaveText` expected `'(empty — 0 bytes)'` _(literal)_
    - :193 `toHaveText` expected `'(empty — 0 bytes)'` _(literal)_
    - :194 `toHaveText` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :198 `toHaveText` expected `'21'` _(literal)_
- `the SIV text control makes no false one-byte claim and supports radio keys` — e2e/claims.spec.ts:201
    - :206 `toHaveText` expected `'Change the message'` _(literal)_
    - :207 `toContainText` expected `'Change one byte'` _(literal)_
    - :210 `expect` expected _no expected value_ _(none)_
    - :211 `toHaveAttribute` expected `'aria-checked', 'true'` _(expression)_
    - :212 `toHaveAttribute` expected `'tabindex', '0'` _(expression)_
    - :213 `toHaveAttribute` expected `'tabindex', '-1'` _(expression)_
    - :215 `expect` expected _no expected value_ _(none)_
    - :216 `toHaveAttribute` expected `'aria-checked', 'true'` _(expression)_
- `editing an input retires stale encryption and attack evidence` — e2e/claims.spec.ts:219
    - :223 `toContainText` expected `'Recovered P₁ ⊕ P₂'` _(literal)_
    - :226 `toBeDisabled` expected _no expected value_ _(none)_
    - :227 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :228 `toContainText` expected `'Inputs changed — encrypt again'` _(literal)_
    - :229 `toContainText` expected `'Inputs changed — encrypt again'` _(literal)_
    - :230 `toContainText` expected `'Recovered P₁ ⊕ P₂'` _(literal)_
    - :231 `toContainText` expected `'Previous encryption and attack evidence was cleared'` _(literal)_
- `lesson text scopes nonce lengths, plaintext recovery, and per-scheme nonce draws` — e2e/claims.spec.ts:234
    - :236 `toContainText` expected `'NIST SP 800-38D recommends 96-bit IVs but permits other supported lengths'` _(literal)_
    - :237 `toContainText` expected `'bounded misuse resistance'` _(literal)_
    - :238 `toContainText` expected `'Each construction generates its own nonce pair'` _(literal)_
    - :239 `toContainText` expected `'known or guessed content'` _(literal)_
    - :240 `toContainText` expected `'breaking authenticity and enabling content injection'` _(literal)_
    - :241 `toContainText` expected `'handing attackers full plaintext recovery'` _(literal)_
    - :242 `toHaveCount` expected `1` _(literal)_
- `the page declares an icon that the site really serves` — e2e/claims.spec.ts:245
    - :248 `expect` expected _no expected value_ _(none)_
    - :250 `toBe` expected `200` _(literal)_
    - :251 `expect` expected _no expected value_ _(none)_
- `the safe branch renders two actually distinct nonces for each construction` — e2e/claims.spec.ts:254
    - :257 `toBeChecked` expected _no expected value_ _(none)_
    - :264 `toMatch` expected `/^[0-9a-f]{24}$/` _(regex)_
    - :265 `toMatch` expected `/^[0-9a-f]{24}$/` _(regex)_
    - :266 `toBe` expected `nonce1` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15597 bytes)
- `scripts/challenge-mutations.mjs` (10378 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22503 bytes):

```markdown
[![crypto-lab portfolio](https://img.shields.io/badge/crypto--lab-portfolio-blue?style=flat-square)](https://systemslibrarian.github.io/crypto-lab/)
[![Deploy to GitHub Pages](https://github.com/systemslibrarian/crypto-lab-nonce-guard/actions/workflows/pages.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-nonce-guard/actions/workflows/pages.yml)
```

Full README: https://github.com/systemslibrarian/crypto-lab-nonce-guard/blob/HEAD/README.md

---

## Protocol Compose

- **slug**: `crypto-lab-protocol-compose`
- **repo**: https://github.com/systemslibrarian/crypto-lab-protocol-compose
- **live**: https://systemslibrarian.github.io/crypto-lab-protocol-compose/
- **commit_sha**: `7a3fc9cb750eb544f326d70d9f28766831535737` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: intermediate  ·  **--accent**: var(--focus)
- **MISSING FIELDS**: verification

**Name (H1)**: Protocol Composition  — _read from src/main.ts_

**Subtitle**: MtE · EtM · E&M · AEAD  — _read from src/main.ts_

**Description**: Compare three ways to combine AES-CBC with HMAC-SHA-256, then try AES-GCM. Explore how authentication order and compression affect what a protocol reveals.  — _read from src/main.ts_

**Why it matters**: CBC padding oracles and Lucky Thirteen showed the risks of decrypting before checking authenticity. CRIME exposed a different interaction: compression before encryption leaked information through record lengths.  — _read from src/main.ts_

**Card copy**: Safe building blocks put together the wrong way can break everything: MAC-then-encrypt versus encrypt-then-MAC, the padding oracle, CRIME, and the composition failures that shaped TLS 1.3.

**Chips**: MAC-then-Encrypt · Encrypt-then-MAC · CRIME · TLS 1.3 context

**Implements**: AES `src/compose.ts:47`, AES-CBC `src/compose.ts:47`, AES-GCM `src/compose.ts:57`, ECDH `src/signcrypt.ts:25`, Ed25519 `src/signcrypt.ts:26`, HKDF `src/signcrypt.ts:34`, HMAC `src/compose.ts:95`, P-256 `src/signcrypt.ts:25`, SHA-256 `src/compose.ts:52`, Sign-then-Encrypt `src/signcrypt-panel.ts:3`

**Attacks shown**: Chosen-plaintext attack `src/attacks.ts:159`, Length extension `src/main.ts:384`, Nonce reuse `README.md:22`, Padding oracle `src/attacks.ts:21`, Side-channel (unspecified) `README.md:33`, Timing side-channel `src/attacks.ts:167`

**References**: CMAC, ChaCha20, ChaCha20-Poly1305, EdDSA, GHASH, HPKE, Poly1305, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44448-3_41` — first seen README.md:140 (2×)
- `10.1007/3-540-45661-9_21` — first seen README.md:143 (2×)
- `10.1007/3-540-46035-7_35` — first seen README.md:141 (2×)
- `10.1007/3-540-46035-7_6` — first seen README.md:144 (2×)
- `10.1109/sp.2013.42` — first seen README.md:142 (2×)
- `10.17487/RFC2104` — first seen README.md:146 (2×)
- `10.17487/RFC7366` — first seen README.md:145 (3×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:147 (2×)
- `ASIACRYPT 2000` — first seen README.md:140 (2×)
- `doi.org/10.1007/3-540-44448-3_41` — first seen README.md:140 (2×)
- `doi.org/10.1007/3-540-45661-9_21` — first seen README.md:143 (2×)
- `doi.org/10.1007/3-540-46035-7_35` — first seen README.md:141 (2×)
- `doi.org/10.1007/3-540-46035-7_6` — first seen README.md:144 (2×)
- `doi.org/10.1109/sp.2013.42` — first seen README.md:142 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:146 (2×)
- `doi.org/10.17487/RFC7366` — first seen README.md:145 (3×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:147 (2×)
- `eprint.iacr.org/2002/046` — first seen src/signcrypt-panel.ts:23 (1×)
- `EUROCRYPT 2002` — first seen README.md:141 (5×)
- `NIST SP 800-38A` — first seen src/main.ts:190 (1×)
- `NIST SP 800-38D` — first seen README.md:147 (3×)
- `RFC 1951` — first seen src/main.ts:368 (1×)
- `RFC 2104` — first seen README.md:79 (3×)
- `RFC 4231` — first seen README.md:126 (1×)
- `RFC 4253` — first seen src/main.ts:642 (1×)
- `RFC 5246` — first seen README.md:89 (2×)
- `RFC 7366` — first seen README.md:78 (8×)
- `RFC 8032` — first seen src/signcrypt-panel.ts:22 (2×)
- `RFC 8439` — first seen src/main.ts:120 (2×)
- `RFC 9325` — first seen src/main.ts:393 (1×)
- `RFC 9846` — first seen README.md:90 (2×)
- `rfc1951` — first seen src/main.ts:368 (1×)
- `rfc2104` — first seen README.md:79 (1×)
- `rfc4253` — first seen src/main.ts:642 (1×)
- `rfc5246` — first seen README.md:89 (2×)
- `rfc7366` — first seen README.md:78 (3×)
- `rfc8032` — first seen src/signcrypt-panel.ts:23 (1×)
- `rfc9325` — first seen src/main.ts:393 (1×)
- `rfc9846` — first seen README.md:90 (4×)
- `SP 800-38A` — first seen README.md:84 (1×)
- `SP 800-38D` — first seen README.md:84 (1×)

**Stated limitations (page)**:

- _(caveat, src/main.ts)_ AES-GCM requires per-key IV uniqueness. This demo draws a random 96-bit IV. Distinct examples do not prove uniqueness. Follow an approved IV construction and its usage limits in NIST SP 800-38D §8. Reusing an IV with the same key undermines confidentiality and integrity. See crypto-lab-nonce-guard (opens in new tab).

**README — What Can Go Wrong**:

```text
- Signature stripping in the naïve encrypt-then-sign protocol shown: bind and check the encrypted sender against the claimed sender.
- Surreptitious forwarding in the naïve sign-then-encrypt protocol shown: sign the intended recipient and check it after decryption.

The public-key exhibit assumes trusted bindings between identities and public keys. Signature verification checks bytes against a key; it does not establish human authorship by itself. Both naïve modes can accept an honest message without checking a signed recipient. A separate identity result records whether the binding was checked. Neither composition order is inherently broken: the complete protocol and identity bindings matter.

- MtE padding oracle exposure: decryption precedes MAC verification. Padding validity can become an oracle when the implementation exposes a distinguishable signal. The EtM verifier here authenticates the 16-byte IV followed by ciphertext before decryption. The EtM check reports early rejection only when the verifier observes it for the modified classroom packet. Its MAC input has no record type or sequence number. [RFC 7366 §3](https://www.rfc-editor.org/rfc/rfc7366.html#section-3) gives an example of a protocol authenticating those fields.
- E&M plaintext-correlation leak: MACing plaintext separately repeats the visible tag whenever identical plaintext bytes use the same MAC key, including across sessions that share it. A matching tag is evidence of repetition. Different inputs can collide in the 256-bit tag space. [RFC 2104 §2](https://www.rfc-editor.org/rfc/rfc2104.html#section-2) defines HMAC.
- TLS CBC timing side-channel (Lucky Thirteen): small processing differences during CBC record handling leak information about plaintext and padding validity.
- TLS 1.0 BEAST-era CBC composition weakness: CBC record chaining and composition details enabled practical chosen-plaintext attacks.
- Implementation pitfall in verification order: checking authenticity after decryption recreates oracle surfaces even if AES and HMAC are individually correct.
- AEAD nonce reuse: switching to AES-GCM removes the composition seam but adds one of its own — repeating a nonce under the same key collapses both confidentiality and integrity (see the linked nonce-guard demo).
- IV requirements depend on the construction. The CBC cards draw unpredictable 128-bit IVs ([SP 800-38A Appendix C](https://csrc.nist.gov/pubs/sp/800/38/a/final)). The GCM card draws random 96-bit IVs, shows both in full, and compares the current pair. GCM uses the IV in tag computation. Empty associated data means the exercise supplies no extra authenticated fields. A real protocol needs per-key uniqueness under an approved construction and its usage limits ([SP 800-38D §§7–8](https://csrc.nist.gov/pubs/sp/800/38/d/final)).
```

**Claims tested** (e2e/claims.spec.ts, 48 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:46
    - :46 `toMatch` expected `/^\d+$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:77
    - :77 `toHaveLength` expected `2` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:80
    - :80 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:81
    - :81 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:120
    - :120 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:121
    - :121 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:134
    - :134 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:138
    - :138 `toEqual` expected `[]` _(expression)_
- `every card equality verdict follows the two hexes printed above it` — e2e/claims.spec.ts:145
    - :146 `toContainText` expected `'A and B differ'` _(literal)_
    - :152 `toBe` expected `row.b` _(expression)_
    - :153 `toBe` expected `false` _(expression)_
    - :154 `expect` expected _no expected value_ _(none)_
    - :155 `expect` expected _no expected value_ _(none)_
    - :158 `toContainText` expected `'Collisions between different messages are possible'` _(literal)_
    - :159 `toContainText` expected `'The tags differ in this pair'` _(literal)_
    - :162 `toEqual` expected `[]` _(expression)_
    - :164 `toBe` expected `'ciphertext'` _(literal)_
    - :166 `toBe` expected `'tag'` _(literal)_
- `identical messages leak through E&M alone, and the badge names the leak` — e2e/claims.spec.ts:170
    - :172 `toContainText` expected `'A and B are identical'` _(literal)_
    - :173 `toBe` expected `await page.locator('#ex1-a').inputValue()` _(expression)_
    - :178 `toBe` expected `eam.b` _(expression)_
    - :179 `toBe` expected `true` _(expression)_
    - :180 `expect` expected _no expected value_ _(none)_
    - :181 `expect` expected _no expected value_ _(none)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :187 `toBe` expected `row.b` _(expression)_
    - :188 `toBe` expected `false` _(expression)_
    - :189 `expect` expected _no expected value_ _(none)_
- `editing a message retracts the seal instead of leaving a stale verdict` — e2e/claims.spec.ts:193
    - :198 `toContainText` expected `'A and B are identical'` _(literal)_
    - :201 `toContainText` expected `'Messages changed'` _(literal)_
    - :203 `expect` expected _no expected value_ _(none)_
    - :208 `toContainText` expected `'A and B differ'` _(literal)_
    - :210 `toBe` expected `eam.b` _(expression)_
    - :211 `toBe` expected `false` _(expression)_
- `editing while Exhibit 1 WebCrypto is in flight cannot resurrect retired cards` — e2e/claims.spec.ts:214
    - :224 `toBeDisabled` expected _no expected value_ _(none)_
    - :226 `toBeEnabled` expected _no expected value_ _(none)_
    - :227 `toContainText` expected `'Messages changed'` _(literal)_
    - :229 `expect` expected _no expected value_ _(none)_
- `a failed Exhibit 1 replacement leaves no current cards and can be retried` — e2e/claims.spec.ts:233
    - :253 `toContainText` expected `'Sealing both messages'` _(literal)_
    - :254 `toBeDisabled` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `toHaveAttribute` expected `'data-classroom-seal-calls', '8'` _(expression)_
    - :258 `toHaveAttribute` expected `'data-classroom-seal-calls', '8'` _(expression)_
    - :259 `expect` expected _no expected value_ _(none)_
    - :262 `toEqual` expected `[]` _(expression)_
    - :264 `toBeEnabled` expected _no expected value_ _(none)_
    - :265 `expect` expected _no expected value_ _(none)_
    - :266 `toContainText` expected `'Sealing failed. No current comparison.'` _(literal)_
    - :267 `expect` expected _no expected value_ _(none)_
    - :269 `toContainText` expected `'A and B differ after UTF-8 encoding'` _(literal)_
    - :270 `toBeVisible` expected _no expected value_ _(none)_
- `the Match edit retires an in-flight Exhibit 1 comparison` — e2e/claims.spec.ts:273
    - :289 `toBeEnabled` expected _no expected value_ _(none)_
    - :290 `toContainText` expected `'Messages changed'` _(literal)_
    - :291 `expect` expected _no expected value_ _(none)_
- `the Exhibit 1 equality verdict compares UTF-8 bytes` — e2e/claims.spec.ts:294
    - :300 `toContainText` expected `'A and B are identical after UTF-8 encoding'` _(literal)_
    - :301 `toContainText` expected `'equal message bytes repeat this tag'` _(literal)_
- `padding oracle (reduced motion)` — e2e/claims.spec.ts:311
    - :317 `expect` expected _no expected value_ _(none)_
- `MtE hands back exactly the message that was typed, and the counts add up` — e2e/claims.spec.ts:323
    - :332 `toHaveClass` expected `/verdict-danger/` _(regex)_
    - :333 `toContainText` expected `'MtE broken'` _(literal)_
    - :334 `toBe` expected `secret` _(expression)_
    - :341 `toBe` expected `queries` _(expression)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :349 `toBe` expected `total` _(expression)_
    - :350 `expect` expected _no expected value_ _(none)_
    - :351 `toHaveCount` expected `0` _(literal)_
    - :355 `toHaveClass` expected `/mech-idle/` _(regex)_
    - :356 `toHaveCount` expected `16` _(literal)_
    - :357 `toHaveCount` expected `16` _(literal)_
    - :358 `toHaveCount` expected `0` _(literal)_
    - :360 `toBe` expected `secret.slice(0, 16)` _(expression)_
- `EtM rejects the modified packet before decryption` — e2e/claims.spec.ts:363
    - :367 `toHaveClass` expected `/verdict-safe/` _(regex)_
    - :368 `toContainText` expected `'rejects the modified packet before decryption'` _(literal)_
    - :370 `toContainText` expected `'The MAC covers the IV and ciphertext.'` _(literal)_
    - :371 `toContainText` expected `'rejected at the MAC'` _(literal)_
    - :372 `toContainText` expected `'Decryption did not run for this modified packet.'` _(literal)_
    - :373 `toBe` expected `0` _(literal)_
    - :374 `toContainText` expected `'padding-oracle recovery queries'` _(literal)_
    - :377 `toHaveClass` expected `/mech-idle/` _(regex)_
    - :378 `toHaveCount` expected `0` _(literal)_
    - :379 `toHaveCount` expected `16` _(literal)_
- `an empty message is refused without claiming a break` — e2e/claims.spec.ts:382
    - :386 `toHaveText` expected `'Enter a message before running the attack.'` _(literal)_
    - :387 `toHaveClass` expected `/verdict-/` _(regex)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
- `changing the configuration retracts the previous oracle verdict` — e2e/claims.spec.ts:392
    - :398 `toHaveClass` expected `/verdict-danger/` _(regex)_
    - :401 `expect` expected _no expected value_ _(none)_
    - :402 `toHaveClass` expected `/verdict-/` _(regex)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :404 `toHaveText` expected `'Press “Run the attack” to begin.'` _(literal)_
    - :405 `toHaveClass` expected `/mech-idle/` _(regex)_
    - :406 `toHaveCount` expected `0` _(literal)_
    - :411 `toHaveClass` expected `/verdict-danger/` _(regex)_
    - :413 `expect` expected _no expected value_ _(none)_
    - :414 `toContainText` expected `'recovered message'` _(literal)_
    - :415 `toHaveClass` expected `/mech-idle/` _(regex)_
    - :419 `toBe` expected `'pay=carol;amt=1'` _(literal)_
- `the mechanism diagram sweeps the attacked byte while the attack runs` — e2e/claims.spec.ts:423
    - :442 `toContainText` expected `'MtE broken', { timeout: 120_000 }` _(expression)_
    - :443 `toHaveCount` expected `0` _(literal)_
    - :444 `toHaveCount` expected `16` _(literal)_
    - :446 `toBe` expected `true` _(expression)_
- `editing while the padding-oracle seal is in flight retires the pending result` — e2e/claims.spec.ts:449
    - :463 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :465 `toHaveText` expected `'Press “Run the attack” to begin.'` _(literal)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `toHaveClass` expected `/mech-idle/` _(regex)_
- `timing side-channel (reduced motion)` — e2e/claims.spec.ts:474
    - :480 `expect` expected _no expected value_ _(none)_
- `the naive compare gives up the whole tag, and the bars are the leak` — e2e/claims.spec.ts:486
    - :487 `toMatch` expected `/^(?:·· ){7}··$/` _(regex)_
    - :489 `toContainText` expected `'Naive compare broken', { timeout: 60_000 }` _(expression)_
    - :490 `toHaveClass` expected `/verdict-danger/` _(regex)_
    - :493 `toHaveLength` expected `8` _(literal)_
    - :497 `toMatch` expected `/^[0-9a-f]{2}$/` _(regex)_
    - :498 `toBe` expected `total` _(expression)_
    - :500 `expect` expected _no expected value_ _(none)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :503 `toBe` expected `Math.round((cell.ran / total) * 100)` _(expression)_
    - :506 `expect` expected _no expected value_ _(none)_
    - :509 `toBe` expected `total` _(expression)_
    - :513 `toBe` expected `total * TAG_BYTE_VALUES` _(expression)_
    - :514 `toBe` expected `queries` _(expression)_
- `the constant-time compare recovers nothing and proves it by revealing the tag` — e2e/claims.spec.ts:517
    - :520 `toContainText` expected `'Fixed-work model holds', { timeout: 60_000 }` _(expression)_
    - :521 `toHaveClass` expected `/verdict-safe/` _(regex)_
    - :522 `toContainText` expected `'recovers nothing'` _(literal)_
    - :525 `toMatch` expected `/^[0-9a-f]{16}$/` _(regex)_
    - :528 `toHaveLength` expected `8` _(literal)_
    - :531 `toBe` expected `cells.length` _(expression)_
    - :532 `toBe` expected `100` _(literal)_
    - :535 `toBe` expected `revealed` _(expression)_
    - :537 `toBe` expected `cells.length * TAG_BYTE_VALUES` _(expression)_
- `switching comparison mode retracts the verdict and draws a fresh tag` — e2e/claims.spec.ts:540
    - :542 `toContainText` expected `'Naive compare broken', { timeout: 60_000 }` _(expression)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :546 `toHaveClass` expected `/verdict-/` _(regex)_
    - :547 `expect` expected _no expected value_ _(none)_
    - :548 `expect` expected _no expected value_ _(none)_
    - :552 `toContainText` expected `'Fixed-work model holds', { timeout: 60_000 }` _(expression)_
- `switching mode during the timing animation cannot repaint a retired verdict` — e2e/claims.spec.ts:556
    - :558 `toContainText` expected `'comparison-work oracle'` _(literal)_
    - :560 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
    - :561 `expect` expected _no expected value_ _(none)_
    - :562 `expect` expected _no expected value_ _(none)_
    - :563 `expect` expected _no expected value_ _(none)_
- `CRIME length leak (reduced motion)` — e2e/claims.spec.ts:570
    - :576 `expect` expected _no expected value_ _(none)_
- `the session secret falls out of the compressed length alone` — e2e/claims.spec.ts:582
    - :584 `toMatch` expected `/^[a-z0-9]{8}$/` _(regex)_
    - :587 `toContainText` expected `/recovered|stalled/, { timeout: 120_000 }` _(expression)_
    - :590 `toHaveLength` expected `secret.length` _(expression)_
    - :593 `toBe` expected `secret` _(expression)_
    - :594 `toBe` expected `guessed` _(expression)_
    - :598 `toBe` expected `secret.length * CRIME_ALPHABET_SIZE` _(expression)_
    - :601 `toHaveClass` expected `/verdict-danger/` _(regex)_
    - :602 `toContainText` expected `'Full secret recovered'` _(literal)_
    - :603 `toBe` expected `queries` _(expression)_
    - :606 `toMatch` expected `/^\d+ bytes$/` _(regex)_
    - :607 `expect` expected _no expected value_ _(none)_
    - :608 `toHaveCount` expected `0` _(literal)_
    - :612 `toHaveClass` expected `/verdict-danger/` _(regex)_
    - :613 `toContainText` expected `'stalled on compression noise'` _(literal)_
- `New secret draws a different secret and clears the previous recovery` — e2e/claims.spec.ts:617
    - :620 `toContainText` expected `/recovered|stalled/, { timeout: 120_000 }` _(expression)_
    - :621 `toBeEnabled` expected _no expected value_ _(none)_
    - :624 `toBe` expected `first` _(expression)_
    - :625 `expect` expected _no expected value_ _(none)_
    - :626 `expect` expected _no expected value_ _(none)_
    - :627 `expect` expected _no expected value_ _(none)_
    - :628 `expect` expected _no expected value_ _(none)_
    - :630 `toHaveCount` expected `0` _(literal)_
- `the TLS walkthrough steps danger -> warn -> safe, dot matching badge` — e2e/claims.spec.ts:638
    - :640 `toHaveCount` expected `3` _(literal)_
    - :641 `toHaveCount` expected `1` _(literal)_
    - :642 `toHaveCount` expected `1` _(literal)_
    - :643 `toHaveCount` expected `1` _(literal)_
    - :649 `toBe` expected `step` _(expression)_
    - :652 `toHaveClass` expected `new RegExp('badge-${safety}')` _(expression)_
    - :655 `toMatch` expected `/^TLS /` _(regex)_
    - :657 `toContainText` expected `field` _(expression)_
    - :661 `toHaveText` expected `'Legacy CBC risk'` _(literal)_
    - :662 `toContainText` expected `'TLS 1.2 also supports AEAD suites.'` _(literal)_
    - :663 `toContainText` expected `'Eligible CBC suites can negotiate Encrypt-then-MAC (RFC 7366).'` _(literal)_
    - :664 `toHaveAttribute` expected _no expected value_ _(none)_
    - :669 `toHaveText` expected `'AEAD-only records'` _(literal)_
    - :670 `toContainText` expected `'All protected records use AEAD'` _(literal)_
    - :671 `toContainText` expected `'Early data (0-RTT) still requires separate replay safeguards.'` _(literal)_
    - :674 `toEqual` expected `[]` _(expression)_
    - :678 `toEqual` expected `['danger', 'warn', 'safe']` _(expression)_
    - :680 `toHaveClass` expected `/tls-dot-active/` _(regex)_
    - :682 `toHaveClass` expected `/tls-dot-active/` _(regex)_
- `play advances the walkthrough and pause actually stops it` — e2e/claims.spec.ts:685
    - :688 `expect` expected _no expected value_ _(none)_
    - :692 `toHaveAttribute` expected `'aria-pressed'` _(literal)_
    - :693 `expect` expected _no expected value_ _(none)_
    - :695 `toHaveAttribute` expected `'aria-live', 'off'` _(expression)_
    - :699 `toHaveAttribute` expected `'aria-pressed'` _(literal)_
    - :700 `expect` expected _no expected value_ _(none)_
    - :701 `toHaveAttribute` expected `'aria-live', 'polite'` _(expression)_
    - :702 `expect` expected _no expected value_ _(none)_
    - :706 `toEqual` expected `[]` _(expression)_
    - :709 `toBe` expected `paused` _(expression)_
- `manual TLS navigation stops autoplay and announces the selected card` — e2e/claims.spec.ts:712
    - :717 `toHaveText` expected `'TLS 1.0'` _(literal)_
    - :720 `toHaveText` expected `'TLS 1.1 / 1.2'` _(literal)_
    - :723 `expect` expected _no expected value_ _(none)_
    - :724 `toHaveAttribute` expected `'aria-pressed'` _(literal)_
    - :725 `toHaveAttribute` expected `'aria-live', 'polite'` _(expression)_
    - :727 `toHaveText` expected `'TLS 1.3'` _(literal)_
    - :728 `toContainText` expected `'Early data (0-RTT) still requires separate replay safeguards.'` _(literal)_
- `the checklist reaches every verdict it can give, naming the cause` — e2e/claims.spec.ts:735
    - :762 `toHaveClass` expected `new RegExp('badge-${scenario.kind}')` _(expression)_
    - :763 `toContainText` expected `scenario.verdict` _(expression)_
    - :764 `toHaveText` expected `scenario.cause` _(expression)_
    - :772 `toHaveClass` expected `/badge-observed/` _(regex)_
    - :773 `toContainText` expected `'separate-MAC selections apply to the non-AEAD designs'` _(literal)_
    - :776 `toEqual` expected `[]` _(expression)_
- `CBC cards report visible lengths across the padding boundary` — e2e/claims.spec.ts:779
    - :783 `toContainText` expected `'A = 48, B = 64'` _(literal)_
    - :785 `toContainText` expected `'A = 16, B = 32'` _(literal)_
    - :787 `toContainText` expected `'no equality leak'` _(literal)_
- `the checklist waits for evaluation and discards invalid shared options` — e2e/claims.spec.ts:790
    - :791 `toHaveCount` expected `0` _(literal)_
    - :793 `toHaveValue` expected `'yes'` _(literal)_
    - :794 `toHaveValue` expected `'etm'` _(literal)_
    - :795 `toHaveValue` expected `'no'` _(literal)_
    - :796 `toHaveCount` expected `0` _(literal)_
    - :797 `toContainText` expected `'Evaluate this design'` _(literal)_
    - :799 `toContainText` expected `'AEAD selected'` _(literal)_
    - :803 `toEqual` expected `[]` _(expression)_
- `conflicting checklist links retire evidence and require explicit confirmation` — e2e/claims.spec.ts:806
    - :812 `toContainText` expected `'AEAD selected'` _(literal)_
    - :815 `toContainText` expected `'Its checklist settings were ignored'` _(literal)_
    - :816 `toHaveCount` expected `0` _(literal)_
    - :817 `toHaveValue` expected `'yes'` _(literal)_
    - :818 `toHaveValue` expected `'etm'` _(literal)_
    - :819 `toMatch` expected `/(?:ca=|co=|ce=|classroom-draft)/` _(regex)_
    - :820 `toHaveText` expected `'Use displayed settings'` _(literal)_
    - :823 `toEqual` expected `[]` _(expression)_
    - :827 `expect` expected _no expected value_ _(none)_
    - :828 `toHaveText` expected `'Evaluate this design'` _(literal)_
    - :829 `toHaveCount` expected `0` _(literal)_
    - :831 `toContainText` expected `'Authenticates before decrypting'` _(literal)_
    - :834 `toHaveText` expected `'Use displayed settings'` _(literal)_
    - :835 `toHaveCount` expected `0` _(literal)_
- `the classroom cards distinguish CBC unpredictability from GCM uniqueness` — e2e/claims.spec.ts:838
    - :841 `toContainText` expected `'MAC the IV and ciphertext'` _(literal)_
    - :842 `toContainText` expected `'unpredictable 128-bit IV'` _(literal)_
    - :844 `toContainText` expected `'requires per-key IV uniqueness'` _(literal)_
    - :845 `toContainText` expected `'Distinct examples do not prove uniqueness'` _(literal)_
    - :846 `toHaveAttribute` expected `'href', 'https://csrc.nist.gov/pubs/sp/800/38/d/final'` _(expression)_
    - :847 `expect` expected _no expected value_ _(none)_
    - :850 `toEqual` expected `[]` _(expression)_
- `GCM reports the observed lengths and separates sealing from opening` — e2e/claims.spec.ts:853
    - :859 `toContainText` expected `'A = 1, B = 6'` _(literal)_
    - :860 `toContainText` expected `'only sealing was run here'` _(literal)_
    - :861 `toContainText` expected `'These seals use empty associated data'` _(literal)_
    - :862 `toHaveCount` expected `0` _(literal)_
    - :865 `toContainText` expected `'A = 1, B = 1'` _(literal)_
    - :866 `toContainText` expected `'Tag comparison alone does not establish IV uniqueness'` _(literal)_
    - :869 `toEqual` expected `[]` _(expression)_
    - :872 `expect` expected _no expected value_ _(none)_
    - :874 `toContainText` expected `'A = 1, B = 0'` _(literal)_
- `protocol checklist retires stale evidence when a selection changes` — e2e/claims.spec.ts:882
    - :885 `toHaveCount` expected `0` _(literal)_
    - :886 `toHaveText` expected `/Selections changed/` _(regex)_
- `shareable settings round-trip without message contents` — e2e/claims.spec.ts:889
    - :900 `toBe` expected `false` _(expression)_
    - :901 `toBe` expected `'etm'` _(literal)_
    - :902 `toBe` expected `false` _(expression)_
    - :903 `toBe` expected `'ct'` _(literal)_
    - :904 `toBe` expected `'eam'` _(literal)_
    - :905 `toBe` expected `'no'` _(literal)_
    - :912 `toBeVisible` expected _no expected value_ _(none)_
    - :913 `toBe` expected `'transfer=2500&to=alice'` _(literal)_
    - :914 `expect` expected _no expected value_ _(none)_
    - :915 `toBe` expected `'etm'` _(literal)_
    - :916 `toBe` expected `'pay=bob;amt=1337'` _(literal)_
    - :917 `toBe` expected `'ct'` _(literal)_
    - :918 `toBe` expected `'eam'` _(literal)_
    - :919 `toHaveCount` expected `0` _(literal)_
    - :921 `toHaveClass` expected `/badge-danger/` _(regex)_
    - :922 `toContainText` expected `'Encrypt-and-MAC'` _(literal)_
    - :933 `toBe` expected `true` _(expression)_
    - :934 `toBe` expected `expected` _(expression)_
- `Exhibit 7: strip is misattributed even though Node verifies every primitive` — e2e/claims.spec.ts:938
    - :941 `toEqual` expected `[true,true,null]` _(expression)_
    - :942 `toBe` expected `'Ada'` _(literal)_
    - :943 `toHaveClass` expected `/badge-danger/` _(regex)_
    - :944 `toContainText` expected `'SIGNATURE VALID, DECRYPTED — AND MISATTRIBUTED'` _(literal)_
    - :945 `toContainText` expected `'Ravi believes: ${r.signer} wrote this'` _(expression)_
    - :946 `toContainText` expected `r.message` _(expression)_
- `Exhibit 7: forwarded negative fixture passes every primitive but establishes no recipient` — e2e/claims.spec.ts:949
    - :952 `toEqual` expected `[true,true,null]` _(expression)_
    - :953 `toBe` expected `'Rita'` _(literal)_
    - :954 `toHaveClass` expected `/badge-danger/` _(regex)_
    - :955 `toContainText` expected `'SIGNATURE VALID, DECRYPTED — AND FORWARDED'` _(literal)_
    - :956 `toContainText` expected `'${r.trace.receiver} believes: ${r.signer} wrote this to ${r.trace.receiver}'` _(expression)_
    - :957 `toHaveText` expected `'A valid signature inside a correctly decrypted message does not establish who the sender meant it for.'` _(literal)_
    - :958 `toBeVisible` expected _no expected value_ _(none)_
- `Exhibit 7: bound identities reject strip and forward for independently decrypted causes` — e2e/claims.spec.ts:961
    - :964 `toEqual` expected `[true,true,false]` _(expression)_
    - :965 `toContainText` expected `'inner sender ${r.innerSender}, outer sender ${r.trace.packet.sender}'` _(expression)_
    - :966 `toHaveClass` expected `/badge-safe/` _(regex)_
    - :968 `toEqual` expected `[true,true,false]` _(expression)_
    - :969 `toContainText` expected `'signed for ${r.recipient}, received by ${r.trace.receiver}'` _(expression)_
    - :970 `toContainText` expected `'REJECTED'` _(literal)_
- `Exhibit 7: GCM byte flips and noncanonical S plus L fail real independent checks` — e2e/claims.spec.ts:973
    - :982 `toBe` expected `false` _(expression)_
    - :985 `toBe` expected `false` _(expression)_
    - :987 `toBe` expected `false` _(expression)_
- `Exhibit 7: edits retire results; identical selection and input preserve them; empty refuses` — e2e/claims.spec.ts:991
    - :994 `toHaveText` expected `before` _(expression)_
    - :995 `toContainText` expected `'retired'` _(literal)_
    - :996 `toBeDisabled` expected _no expected value_ _(none)_
    - :997 `toContainText` expected `'Empty message'` _(literal)_
- `Exhibit 7: delayed signatures cannot resurrect an edited verdict` — e2e/claims.spec.ts:1000
    - :1003 `toContainText` expected `'retired'` _(literal)_
- `Exhibit 7: unsupported Ed25519 refuses without fallback` — e2e/claims.spec.ts:1006
    - :1010 `toContainText` expected `'no fallback'` _(literal)_
    - :1011 `toHaveText` expected `'Session keys unavailable.'` _(literal)_
    - :1014 `toContainText` expected `'no fallback'` _(literal)_
    - :1015 `toBeDisabled` expected _no expected value_ _(none)_
    - :1016 `expect` expected _no expected value_ _(none)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (17878 bytes)
- `mutation-evidence.json` (25112 bytes)
- `scripts/challenge-mutations.mjs` (12831 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/check-signcrypt-mutations.mjs` (4927 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18682 bytes):

```markdown
## What It Is

crypto-lab-protocol-compose is a browser demo of protocol composition safety using AES-CBC, HMAC with SHA-256, and AES-256-GCM through the WebCrypto API. It compares MAC-then-Encrypt, Encrypt-then-MAC, Encrypt-and-MAC, and AEAD under one interactive interface. The project shows that composition order changes what an attacker can observe and exploit, even when each primitive is secure in isolation. The security model is symmetric-key authenticated messaging where attackers can tamper with transmitted ciphertexts and observe verifier behavior.

Exhibit 7 extends the composition question to signatures and public-key encryption (ECDH P-256 ECIES + Ed25519, WebCrypto).

After the exhibits, a Python Challenge lets students write the padding oracle attack themselves: the program reads a secret from the error replies of the lab's MAC-then-Encrypt receiver, and the same program then runs against the Encrypt-then-MAC receiver, where it wins no game.
```

Full README: https://github.com/systemslibrarian/crypto-lab-protocol-compose/blob/HEAD/README.md

---

## Nonce Lattice

- **slug**: `crypto-lab-nonce-lattice`
- **repo**: https://github.com/systemslibrarian/crypto-lab-nonce-lattice
- **live**: https://systemslibrarian.github.io/crypto-lab-nonce-lattice/
- **commit_sha**: `1f790a9d9549f15b652a53bc89a6aca0c924a52d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | SIGNATURES  ·  **level**: advanced  ·  **--accent**: #7dd3fc
- **MISSING FIELDS**: claims

**Name (H1)**: Nonce Lattice  — _read from src/app.ts_

**Subtitle**: ECDSA · Hidden Number Problem · LLL  — _read from src/app.ts_

**Description**: See how leaked ECDSA nonce bits create a lattice problem. The separate nonce-reuse mode illustrates what can happen if the signer uses the same nonce on different messages.  — _read from src/app.ts_

**Why it matters**: Partial nonce leakage across signatures can threaten the ECDSA signing key. The effect depends on what leaks and how much evidence is available. The PlayStation 3 signing failure was a separate case of nonce reuse across messages.  — _read from src/app.ts_

**Card copy**: What leaking part of an ECDSA nonce means, on secp256k1 and P-256. Classroom presets supply exact nonce bits and contrast that model with nonce reuse and deterministic signing.

**Chips**: ECDSA · Hidden Number Problem · LLL Reduction · secp256k1

**Implements**: Babai rounding `src/lattice/babai.ts:37`, ECDSA `src/analysis.ts:4`, HMAC `src/crypto/biased-nonce.ts:27`, P-256 `src/analysis.ts:6`, secp256k1 `src/curves/secp256k1.ts:8`, SHA-256 `src/crypto/biased-nonce.ts:27`

**Attacks shown**: Key recovery `src/app.ts:202`, Lattice reduction `src/app.ts:144`, Nonce reuse `src/app.ts:130`, Side-channel (unspecified) `src/app.ts:133`, Timing side-channel `src/app.ts:270`

**References**: EC point arithmetic, Kyber, LWE, ML-KEM, P-384

**Standards body**: IETF, NIST, SECG

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-68697-5_11` — first seen README.md:172 (2×)
- `10.1007/BF01457454` — first seen README.md:173 (2×)
- `10.1023/A:1011214926272` — first seen README.md:170 (2×)
- `10.1023/A:1025436905711` — first seen README.md:171 (2×)
- `10.17487/RFC6979` — first seen README.md:176 (2×)
- `10.46586/tches.v2020.i4.281-308` — first seen README.md:174 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:175 (2×)
- `doi.org/10.1007/3-540-68697-5_11` — first seen README.md:172 (2×)
- `doi.org/10.1007/BF01457454` — first seen README.md:173 (2×)
- `doi.org/10.1023/A:1011214926272` — first seen README.md:170 (3×)
- `doi.org/10.1023/A:1025436905711` — first seen README.md:171 (4×)
- `doi.org/10.13154/tches.v2020.i4.281-308` — first seen src/app.ts:259 (1×)
- `doi.org/10.17487/RFC6979` — first seen README.md:176 (4×)
- `doi.org/10.46586/tches.v2020.i4.281-308` — first seen README.md:174 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:99 (3×)
- `FIPS 186-5` — first seen README.md:99 (3×)
- `RFC 6979` — first seen README.md:12 (28×)
- `rfc6979` — first seen README.md:99 (27×)

**README — What Can Go Wrong**:

```text
- **Nonce reuse:** signing two different messages with the same nonce k leaks the private key directly through simple algebra — the classic failure behind the 2010 Sony PlayStation 3 code-signing key recovery.
- **Biased or partially known nonces:** a statistical bias changes the distribution of the nonce. An exact bit leak supplies particular bits of an individual nonce. The two observations imply different constraints, and recovery depends on those constraints, sample quality, and the reduction.
- **Weak randomness:** a low-entropy or broken PRNG can make nonces predictable. RFC 6979 derives the nonce without fresh randomness at signing time. With the same key and settings, signing the same message repeats the nonce by design. Implementations still need side-channel defenses.
- **Side-channel leakage:** observations of scalar multiplication can give indirect or noisy information about the nonce. This lesson supplies known bits directly.
- **Insufficient samples:** success depends on the number and quality of signatures, the leak model, the nonce draws, and the reduction. The on-screen `bits × signatures = 256` line is a useful first-order guide, not a hard boundary; the measured sweep shows a probabilistic ramp around it. Because this demo caps the sample count at 32 (browser-speed LLL), it needs much more leakage per signature than the asymptotic Nguyen–Shparlinski ECDSA result, which requires about `√(log₂ n)` known consecutive bits under its stated assumptions and a number of signatures at most linear in `log n`. Practical attacks use their own leakage distributions and sample counts; Minerva, for example, reports 2,100 signatures for its smart-card demonstration.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (16129 bytes)
- `scripts/challenge-mutations.mjs` (10768 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**verification/ manifest** (1 file(s)):

- `verification/solve_hnp.py` (3172 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20058 bytes):

```markdown
## What It Is

A browser-based educational demo of ECDSA nonce leakage and lattice-based key recovery. Shows how partial nonce leakage or reuse can be exploited using the Hidden Number Problem and LLL/Babai lattice reduction. For classroom and self-study use only.

It is built for progressive disclosure. A newcomer meets the one governing equation first, then follows a **guided four-step walkthrough** (Sign → Build HNP → Reduce → Extract) that gates the deep panels behind step tabs mirroring the attack pipeline, so the hard lattice matrices come only after the intuition. Along the way: a live feasibility gauge that compares this demo's small signature budget with the asymptotic Nguyen–Shparlinski result of about `√(log₂ n)` known consecutive nonce bits under that paper's assumptions, a worked row-construction that turns one real signature into one lattice row, a **2-D geometric projection** where you watch the skewed starting basis snap into short, near-orthogonal reduced vectors with the key-carrying vector highlighted, a byte-for-byte key-recovery grid, and — for the nonce-reuse case — a fully worked two-signature derivation with the real numbers. The Lattice View still surfaces the single conceptual leap for deeper readers by outlining the winning short vector and showing that its secret coordinate divided by the scaling bound *is* the private key (`secretCoordinate / B mod n = d`). Historical case studies and the timeline sit behind a collapsed History section at the end. In the **Challenge**, students build the hidden-number lattice themselves in Python, recover the key from a leaky signer, and measure how many signatures the attack needs.
```

Full README: https://github.com/systemslibrarian/crypto-lab-nonce-lattice/blob/HEAD/README.md

---

## JWT Forge

- **slug**: `crypto-lab-jwt-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-jwt-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-jwt-forge/
- **commit_sha**: `a005d06b7ffd8e66e168bf7131df678757e79540` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | SIGNATURES  ·  **level**: intermediate  ·  **--accent**: #e0a23b
- **MISSING FIELDS**: verification

**Name (H1)**: JWT Forge  — _read from src/ui/app.ts_

**Subtitle**: JWS/JWT · alg:none · RS/HS confusion  — _read from src/ui/app.ts_

**Description**: Decode a token, swap its alg  — _read from src/ui/app.ts_

**Why it matters**: A signature authenticates the token under the selected key. The application must also bind that key to a trusted issuer and check the intended audience before using the claims.  — _read from src/ui/app.ts_

**Card copy**: Compare a vulnerable and a hardened demo JWT verifier on signatures and time claims. Issuer, audience, token type, replay and permissions are left to the application's own policy.

**Chips**: JWT · JWS · alg:none · HS/RS Key Confusion

**Implements**: ECDSA `src/jwt/keys.ts:58`, HMAC `src/jwt/sign.ts:66`, P-256 `src/jwt/keys.ts:58`, RSA `src/jwt/keys.ts:46`, SHA-256 `src/jwt/keys.ts:41`

**Attacks shown**: Brute force `README.md:58`, Nonce reuse `README.md:82`, Padding oracle `README.md:86`, Timing side-channel `README.md:85`

**Comment-only (named in code comments, not executed)**: Ed25519 `src/jwt/types.ts:16`, ML-DSA `src/jwt/types.ts:16`

**References**: Ed25519, RSA-OAEP, RSA-PSS

**Standards body**: IETF, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-68697-5_1` — first seen README.md:172 (2×)
- `10.1007/978-3-031-51479-1_14` — first seen README.md:174 (2×)
- `10.1109/SP63933.2026.00116` — first seen README.md:175 (2×)
- `10.17487/RFC7515` — first seen README.md:169 (2×)
- `10.17487/RFC7518` — first seen README.md:171 (2×)
- `10.17487/RFC7519` — first seen README.md:170 (2×)
- `10.17487/RFC8725` — first seen README.md:173 (2×)
- `CRYPTO ’96` — first seen README.md:172 (2×)
- `doi.org/10.1007/3-540-68697-5_1` — first seen README.md:172 (2×)
- `doi.org/10.1007/978-3-031-51479-1_14` — first seen README.md:174 (2×)
- `doi.org/10.1109/SP63933.2026.00116` — first seen README.md:113 (3×)
- `doi.org/10.17487/RFC7515` — first seen README.md:169 (2×)
- `doi.org/10.17487/RFC7518` — first seen README.md:171 (2×)
- `doi.org/10.17487/RFC7519` — first seen README.md:170 (2×)
- `doi.org/10.17487/RFC8725` — first seen README.md:173 (3×)
- `draft-ietf-jose-deprecate-none-rsa15-08` — first seen README.md:68 (2×)
- `RFC 4648` — first seen src/jwt/base64url.ts:2 (1×)
- `RFC 7515` — first seen README.md:8 (13×)
- `RFC 7518` — first seen README.md:30 (4×)
- `RFC 7519` — first seen README.md:9 (6×)
- `RFC 7797` — first seen README.md:58 (2×)
- `RFC 8725` — first seen README.md:12 (8×)
- `RFC 9068` — first seen README.md:125 (1×)
- `rfc7515` — first seen README.md:8 (4×)
- `rfc7518` — first seen README.md:30 (2×)
- `rfc7519` — first seen README.md:9 (2×)
- `rfc7797` — first seen README.md:58 (2×)
- `rfc8725` — first seen README.md:12 (5×)
- `rfc9068` — first seen README.md:125 (1×)

**README — What Can Go Wrong**:

```text
- Trusting the token's own `alg` header lets an attacker set `alg:none` and strip the signature entirely.
- HS/RS key confusion: a verifier that handles all algorithms in one path can be tricked into verifying an HS256 token using the RSA *public* key as the HMAC secret, letting anyone forge tokens.
- Treating a signed JWT as confidential — JWS signs but does not encrypt, so the base64url payload is readable by anyone who holds the token.
- A valid signature is not authorization — skipping expiry, audience, or issuer claim checks lets stale or misdirected tokens through. This demo checks present `exp`/`nbf`/`iat` values as finite NumericDate numbers (fractional seconds permitted), requires `now < exp` and `now >= nbf` with zero leeway, and reports signature and claim validity separately. The lab permits `exp` and `nbf` to be absent and applies no token-age policy to `iat`. For example, a renewals service must reject a catalog-only token under its audience policy even if the signature is valid. The demo leaves that audience check to the relying service.

  For a protocol-specific example, Hosseyni, Küsters, and Würtele's
  [*Audience Injection Attacks*](https://doi.org/10.1109/SP63933.2026.00116)
  ([author copy, §§3 and 5](https://publ.sec.uni-stuttgart.de/hosseynikuesterswuertele-iacr-2025-629.pdf#page=8))
  studies signed client assertions in OAuth and OpenID Connect profiles. A genuine
  client signature can pass even when the receiving authorization server is not
  the one the client intended. The authors discuss using the authorization
  server's issuer identifier as the assertion audience in affected profiles.
  This lab does not model those profiles or validate their audiences.
- An HS256 secret with low entropy is vulnerable to offline guessing even when token verification works correctly. Use a securely generated key of at least 256 bits. Every party given the shared key can create MACs that the other holders accept, so keep the key within the intended trust domain. See [RFC 8725 §3.5](https://www.rfc-editor.org/rfc/rfc8725.html#section-3.5) and [RFC 7518 §3.2](https://www.rfc-editor.org/rfc/rfc7518.html#section-3.2).
```

**Claims tested** (e2e/claims.spec.ts, 46 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `toHaveCount` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:81
    - :81 `toBe` expected `total` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:82
    - :82 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:83
    - :83 `expect` expected _no expected value_ _(none)_
- `ordinary verification scopes local key selection` — e2e/claims.spec.ts:92
    - :95 `toContainText` expected `'The hardened demo uses the local key selected here.'` _(literal)_
    - :96 `toContainText` expected `'ignores token-supplied key URLs (jku and x5u)'` _(literal)_
    - :97 `toHaveAttribute` expected _no expected value_ _(none)_
    - :100 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :103 `toEqual` expected `[]` _(expression)_
- `ordinary verification explains format and acceptance scope` — e2e/claims.spec.ts:106
    - :110 `toContainText` expected `'keeps the last value for a repeated name'` _(literal)_
    - :111 `toContainText` expected `'This lab rejects any crit header and the b64 header extension.'` _(literal)_
    - :112 `toContainText` expected `'JWS JSON serialization, detached payloads and unencoded payloads are outside this lab.'` _(literal)_
    - :113 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :114 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :115 `toContainText` expected `'strict base64url and UTF-8'` _(literal)_
    - :116 `toContainText` expected `'no crit or explicit b64 header'` _(literal)_
    - :117 `toContainText` expected `'independently bind a trusted issuer'` _(literal)_
    - :118 `toContainText` expected `'does not validate the issuer, audience or token type'` _(literal)_
    - :119 `toContainText` expected `'check for replay'` _(literal)_
    - :121 `toHaveText` expected `'Summary copied.'` _(literal)_
    - :123 `expect` expected _no expected value_ _(none)_
    - :124 `expect` expected _no expected value_ _(none)_
    - :125 `expect` expected _no expected value_ _(none)_
    - :127 `toBeVisible` expected _no expected value_ _(none)_
    - :130 `expect` expected _no expected value_ _(none)_
    - :137 `toEqual` expected `[]` _(expression)_
- `keyboard focus stays in the JWT result while switching comparison views` — e2e/claims.spec.ts:140
    - :147 `toHaveText` expected `'3 · Result — side by side'` _(literal)_
    - :148 `expect` expected _no expected value_ _(none)_
    - :152 `expect` expected _no expected value_ _(none)_
    - :154 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :155 `toHaveText` expected `'3 · Result'` _(literal)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :157 `toBe` expected `true` _(expression)_
- `ordinary verification uses the key selected in the policy controls` — e2e/claims.spec.ts:160
    - :167 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :168 `toBe` expected `'classroom-label'` _(literal)_
    - :169 `toContainText` expected `'This exercise uses the one verification key selected here.'` _(literal)_
    - :170 `toContainText` expected `'Applications with several configured candidates may use kid as a key-selection hint.'` _(literal)_
- `ordinary clipboard controls announce the actual outcome without changing their names` — e2e/claims.spec.ts:173
    - :181 `toHaveText` expected `'Token copied.'` _(literal)_
    - :182 `toBe` expected `token` _(expression)_
    - :183 `expect` expected _no expected value_ _(none)_
    - :188 `toHaveText` expected `'Clipboard unavailable. The token was not copied.'` _(literal)_
    - :191 `toHaveText` expected `'Clipboard unavailable. The summary was not copied.'` _(literal)_
    - :192 `expect` expected _no expected value_ _(none)_
    - :193 `toBe` expected `token` _(expression)_
- `a new verification retires the previous acceptance while the signature check is pending` — e2e/claims.spec.ts:196
    - :201 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :204 `toBe` expected `issuedAt.getTime() / 1000 + 3600` _(expression)_
    - :218 `toContainText` expected `'Checking the current token and policy'` _(literal)_
    - :220 `expect` expected _no expected value_ _(none)_
    - :221 `toHaveCount` expected `0` _(literal)_
    - :222 `toHaveCount` expected `0` _(literal)_
    - :225 `toEqual` expected `[]` _(expression)_
    - :228 `toContainText` expected `'Rejected'` _(literal)_
    - :229 `toContainText` expected `'token expired'` _(literal)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :231 `toBe` expected `true` _(expression)_
    - :232 `toMatch` expected `/Rejected.*token expired/i` _(regex)_
    - :233 `expect` expected _no expected value_ _(none)_
    - :234 `expect` expected _no expected value_ _(none)_
- `a signed token without time bounds reports what was absent` — e2e/claims.spec.ts:237
    - :245 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :246 `toContainText` expected `'No exp or nbf claim was present.'` _(literal)_
    - :250 `toContainText` expected `'the renewals service must reject it'` _(literal)_
    - :253 `toEqual` expected `[]` _(expression)_
- `genuine RS256 token: the headline matches the token the page actually rendered` — e2e/claims.spec.ts:256
    - :263 `toBe` expected `'RS256'` _(literal)_
    - :264 `toBe` expected `''` _(literal)_
    - :265 `toBe` expected `String(header.alg)` _(expression)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :268 `toHaveText` expected `/Signature verified and time-claim policy passed/` _(regex)_
    - :269 `toHaveClass` expected `/valid/` _(regex)_
    - :270 `toBe` expected `'✓ valid'` _(literal)_
    - :271 `toBe` expected `'✓ valid'` _(literal)_
    - :272 `toHaveText` expected _no expected value_ _(none)_
    - :278 `toBe` expected `0` _(literal)_
    - :279 `toBe` expected `t.total` _(expression)_
    - :280 `toBe` expected `0` _(literal)_
    - :283 `toBe` expected `false` _(expression)_
    - :284 `toBe` expected `'number'` _(literal)_
- `alg:none SUCCEEDS against the vulnerable verifier, and the page says why` — e2e/claims.spec.ts:289
    - :292 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :297 `toBe` expected `'none'` _(literal)_
    - :298 `toBe` expected `''` _(literal)_
    - :299 `toBe` expected `true` _(expression)_
    - :300 `toBe` expected `'admin'` _(literal)_
    - :302 `toHaveClass` expected `/forged/` _(regex)_
    - :303 `toBe` expected `String(header.alg)` _(expression)_
    - :304 `expect` expected _no expected value_ _(none)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :307 `toHaveText` expected _no expected value_ _(none)_
    - :313 `toHaveText` expected `/alg:none — causal chain/` _(regex)_
    - :314 `toHaveText` expected `/no signature is verified/` _(regex)_
    - :315 `toContainText` expected `'requires "none" to be on an explicit allowlist'` _(literal)_
    - :318 `toBe` expected `1` _(literal)_
    - :319 `toContainText` expected _no expected value_ _(none)_
- `alg:none is REFUSED by the correct verifier, naming the invariant that caught it` — e2e/claims.spec.ts:324
    - :327 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :331 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :334 `toBe` expected `forged` _(expression)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `toBe` expected _no expected value_ _(none)_
    - :339 `toHaveText` expected _no expected value_ _(none)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :345 `toBe` expected `1` _(literal)_
    - :346 `toContainText` expected `'Claimed alg in allowlist?'` _(literal)_
- `an explicitly allowlisted alg:none token is never reported as a valid signature` — e2e/claims.spec.ts:349
    - :352 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :354 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :358 `toHaveText` expected `/ACCEPTED UNSECURED — NO SIGNATURE WAS CHECKED/` _(regex)_
    - :359 `toHaveText` expected `/Signature verified/` _(regex)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :361 `toHaveClass` expected `/forged/` _(regex)_
    - :362 `toHaveText` expected `/NO signature was checked/` _(regex)_
- `key confusion SUCCEEDS against the vulnerable verifier using the public key as the secret` — e2e/claims.spec.ts:367
    - :371 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :375 `toBe` expected `'HS256'` _(literal)_
    - :376 `toBe` expected `''` _(literal)_
    - :377 `toBe` expected `true` _(expression)_
    - :379 `toBe` expected `String(header.alg)` _(expression)_
    - :380 `toBe` expected `'✓ valid'` _(literal)_
    - :381 `toHaveText` expected _no expected value_ _(none)_
    - :386 `toHaveText` expected `/RS\/HS key confusion — causal chain/` _(regex)_
    - :387 `toContainText` expected `'BEGIN PUBLIC KEY'` _(literal)_
    - :388 `toContainText` expected `'type-incompatible with the HMAC path'` _(literal)_
    - :391 `toBe` expected `1` _(literal)_
    - :392 `toContainText` expected `'RS/HS confusion'` _(literal)_
- `key confusion is REFUSED by the correct verifier, and both verdicts show side by side` — e2e/claims.spec.ts:395
    - :399 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :403 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :404 `toBe` expected `forged` _(expression)_
    - :405 `toBe` expected _no expected value_ _(none)_
    - :412 `toBe` expected `forged` _(expression)_
    - :415 `toHaveCount` expected `2` _(literal)_
    - :418 `toHaveText` expected `/Hardened demo verifier/` _(regex)_
    - :419 `toHaveText` expected `/Vulnerable verifier/` _(regex)_
    - :421 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :422 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :423 `expect` expected _no expected value_ _(none)_
    - :424 `toBe` expected `'✓ valid'` _(literal)_
    - :427 `toBe` expected `await statusValue(vulnerable, 'Claimed alg')` _(expression)_
    - :428 `toBe` expected `String(decodeToken(forged).header.alg)` _(expression)_
    - :431 `toHaveText` expected _no expected value_ _(none)_
- `key confusion fails when the verifier does not hold the key the attacker MACed with` — e2e/claims.spec.ts:439
    - :443 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :448 `toHaveText` expected `/Rejected|REJECTED AS EXPECTED/` _(regex)_
    - :449 `toBe` expected `'⚠ invalid'` _(literal)_
    - :450 `toHaveText` expected `/signature did not verify/` _(regex)_
    - :453 `toHaveText` expected _no expected value_ _(none)_
    - :456 `toBe` expected `'⚠ invalid'` _(literal)_
- `silent tamper is refused by BOTH verifiers — the control that proves the point` — e2e/claims.spec.ts:461
    - :466 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :471 `toBe` expected `true` _(expression)_
    - :472 `toBe` expected `before.sig` _(expression)_
    - :475 `expect` expected _no expected value_ _(none)_
    - :476 `toBe` expected `'⚠ invalid'` _(literal)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :478 `toHaveText` expected `/It does NOT pass/` _(regex)_
    - :481 `toHaveText` expected _no expected value_ _(none)_
    - :484 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :486 `toBe` expected `'⚠ invalid'` _(literal)_
    - :492 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :493 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :494 `toBe` expected `'⚠ invalid'` _(literal)_
    - :495 `toBe` expected `'⚠ invalid'` _(literal)_
    - :496 `toHaveText` expected _no expected value_ _(none)_
- `hand-edited claims with the old signature are rejected, and the edit is visible in the diff` — e2e/claims.spec.ts:501
    - :507 `toBe` expected `false` _(expression)_
    - :512 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :513 `toBe` expected `'⚠ invalid'` _(literal)_
    - :514 `toHaveText` expected `/manual tamper — causal chain/` _(regex)_
    - :517 `toBe` expected `decodeToken(genuine).sig` _(expression)_
    - :518 `toBe` expected `true` _(expression)_
- `the diff table lists exactly the fields that actually differ` — e2e/claims.spec.ts:523
    - :527 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :538 `toBe` expected `total` _(expression)_
    - :557 `toEqual` expected `[...expected].sort()` _(expression)_
    - :558 `toBe` expected `expected.size` _(expression)_
    - :561 `toBe` expected `true` _(expression)_
    - :562 `toBe` expected `true` _(expression)_
    - :563 `toContainText` expected `'"none"'` _(literal)_
- `an empty allowlist accepts nothing — and the vulnerable verifier bypasses it under a different headline` — e2e/claims.spec.ts:568
    - :570 `toHaveText` expected `/Signature verified and time-claim policy passed/` _(regex)_
    - :574 `toHaveText` expected _no expected value_ _(none)_
    - :577 `toHaveText` expected `'Rejected'` _(literal)_
    - :578 `toBe` expected _no expected value_ _(none)_
    - :581 `toBe` expected `'—'` _(literal)_
    - :583 `toBe` expected `1` _(literal)_
    - :584 `toBe` expected `1` _(literal)_
    - :589 `toHaveText` expected `/ACCEPTED OUTSIDE THE POLICY ALLOWLIST/` _(regex)_
    - :590 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :591 `toBe` expected `'✓ valid'` _(literal)_
    - :592 `toHaveText` expected _no expected value_ _(none)_
    - :595 `toContainText` expected _no expected value_ _(none)_
- `the correct verifier refuses to improvise when it holds no key for the token alg` — e2e/claims.spec.ts:600
    - :604 `toHaveText` expected _no expected value_ _(none)_
    - :607 `toBe` expected _no expected value_ _(none)_
    - :610 `expect` expected _no expected value_ _(none)_
    - :611 `toContainText` expected _no expected value_ _(none)_
- `re-signing as ${alg} verifies cleanly once the policy allows ${alg} and holds the ${keyKind}` — e2e/claims.spec.ts:622
    - :630 `toHaveText` expected _no expected value_ _(none)_
    - :636 `toHaveText` expected `/Signature verified and time-claim policy passed/` _(regex)_
    - :639 `toBe` expected `alg` _(expression)_
    - :640 `toBe` expected `alg` _(expression)_
    - :641 `toBe` expected `'✓ valid'` _(literal)_
    - :642 `toContainText` expected _no expected value_ _(none)_
    - :646 `toBe` expected `0` _(literal)_
    - :647 `toBe` expected `0` _(literal)_
- `an expired token reports a VALID signature and INVALID claims, with numbers that agree` — e2e/claims.spec.ts:651
    - :660 `toHaveText` expected `/signature is valid but token expired/` _(regex)_
    - :661 `toHaveText` expected `'Rejected'` _(literal)_
    - :662 `toHaveText` expected `'✗'` _(literal)_
    - :663 `toHaveAttribute` expected `'aria-hidden', 'true'` _(expression)_
    - :665 `toBe` expected `'✓ valid'` _(literal)_
    - :666 `toBe` expected `'⚠ invalid'` _(literal)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :672 `toBe` expected `pastExp` _(expression)_
    - :673 `expect` expected _no expected value_ _(none)_
    - :675 `toBe` expected `pastExp` _(expression)_
    - :677 `toContainText` expected `'Time claims (exp, nbf, iat) valid?'` _(literal)_
- `exact expiry and malformed NumericDate reject after real signing without conflating signature status` — e2e/claims.spec.ts:682
    - :692 `toContainText` expected _no expected value_ _(none)_
    - :695 `toBe` expected `'✓ valid'` _(literal)_
    - :696 `toBe` expected `'⚠ invalid'` _(literal)_
    - :698 `toEqual` expected `(timeClaims as Record<string, unknown>)[name]` _(expression)_
- `a verification result and its copied summary retain the time of that check` — e2e/claims.spec.ts:702
    - :711 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :712 `toContainText` expected `'Checked at 1000.75 seconds'` _(literal)_
    - :714 `toContainText` expected `'zero clock leeway'` _(literal)_
    - :715 `toContainText` expected `'at nbf and expires at exp'` _(literal)_
    - :718 `toContainText` expected `'Checked at 1000.75 seconds'` _(literal)_
    - :722 `expect` expected _no expected value_ _(none)_
    - :725 `toContainText` expected `'Checked at 1001 seconds'` _(literal)_
    - :726 `toContainText` expected `'exp=1001 <= now=1001'` _(literal)_
    - :727 `toBe` expected `'✓ valid'` _(literal)_
    - :728 `toBe` expected `'⚠ invalid'` _(literal)_
- `fractional NumericDate uses the browser clock without rounding down` — e2e/claims.spec.ts:731
    - :745 `toBe` expected `'✓ valid'` _(literal)_
    - :746 `toBe` expected `example.status` _(expression)_
    - :750 `toEqual` expected `[]` _(expression)_
- `the token editor fails closed on bad JSON and on an unsignable alg` — e2e/claims.spec.ts:753
    - :761 `toHaveText` expected `/Header or payload is not valid JSON/` _(regex)_
    - :762 `toBe` expected `before` _(expression)_
    - :767 `toHaveText` expected _no expected value_ _(none)_
    - :770 `toBe` expected `before` _(expression)_
- `re-sign refuses non-object drafts and identifies unsupported algorithm names` — e2e/claims.spec.ts:773
    - :785 `toContainText` expected `'The header must be a JSON object.'` _(literal)_
    - :786 `expect` expected _no expected value_ _(none)_
    - :790 `toContainText` expected `'The payload claims must be a JSON object.'` _(literal)_
    - :791 `expect` expected _no expected value_ _(none)_
    - :794 `toEqual` expected `[]` _(expression)_
    - :798 `toContainText` expected `'HS256, RS256, or ES256'` _(literal)_
    - :799 `toContainText` expected `'Draft edits are unverified'` _(literal)_
    - :800 `toBe` expected `before` _(expression)_
    - :805 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :806 `toBe` expected `'reader-1'` _(literal)_
- `a malformed pasted token is rejected at parse time, before any verification` — e2e/claims.spec.ts:809
    - :818 `toBe` expected `token` _(expression)_
    - :819 `toHaveText` expected _no expected value_ _(none)_
    - :822 `toBe` expected _no expected value_ _(none)_
    - :825 `expect` expected _no expected value_ _(none)_
    - :826 `expect` expected _no expected value_ _(none)_
    - :831 `toContainText` expected `'This token cannot be decoded'` _(literal)_
- `the guided tour walks all 7 steps, and each step lands on the verdict it promises` — e2e/claims.spec.ts:836
    - :845 `toHaveText` expected `/step 1 of \d+/` _(regex)_
    - :847 `toBe` expected `promised` _(expression)_
    - :848 `toBe` expected `total` _(expression)_
    - :858 `toBe` expected `expected.length + 1` _(expression)_
    - :861 `toHaveText` expected `new RegExp('step ${i} of ${total}')` _(expression)_
    - :864 `toBe` expected `total` _(expression)_
    - :865 `toBe` expected `1` _(literal)_
    - :866 `toBe` expected `i - 1` _(expression)_
    - :868 `toBeDisabled` expected _no expected value_ _(none)_
    - :869 `toBeEnabled` expected _no expected value_ _(none)_
    - :872 `toHaveText` expected `expected[i - 1]` _(expression)_
    - :878 `toHaveCount` expected `2` _(literal)_
    - :879 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :880 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :886 `toHaveText` expected `/Finish/` _(regex)_
    - :888 `toBeVisible` expected _no expected value_ _(none)_
- `the vulnerable verifier is labelled as broken wherever it is selected` — e2e/claims.spec.ts:893
    - :895 `toHaveClass` expected `/\bon\b/` _(regex)_
    - :896 `toContainText` expected _no expected value_ _(none)_
    - :901 `toHaveClass` expected `/\bon\b/` _(regex)_
    - :902 `toContainText` expected `'DELIBERATELY BROKEN'` _(literal)_
    - :903 `toContainText` expected _no expected value_ _(none)_
    - :906 `expect` expected _no expected value_ _(none)_
- `three scripted attacks are offered, and each one changes the token` — e2e/claims.spec.ts:909
    - :912 `toHaveCount` expected `3` _(literal)_
    - :918 `toBeVisible` expected _no expected value_ _(none)_
    - :920 `toBe` expected `genuine` _(expression)_
    - :923 `toHaveText` expected `/Signature verified and time-claim policy passed/` _(regex)_
    - :924 `toBe` expected `genuine` _(expression)_
    - :926 `toBe` expected `4` _(literal)_
- `a shared scenario link reproduces the attack in a session with different keys` — e2e/claims.spec.ts:929
    - :934 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :941 `expect` expected _no expected value_ _(none)_
    - :942 `toBe` expected `link` _(expression)_
    - :948 `toHaveCount` expected `2` _(literal)_
    - :949 `toHaveText` expected `/REJECTED AS EXPECTED/` _(regex)_
    - :950 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :954 `toBe` expected `forgedHere` _(expression)_
    - :955 `toBe` expected `'HS256'` _(literal)_
    - :956 `toBe` expected `true` _(expression)_
- `the copied summary says the same thing the result panel says` — e2e/claims.spec.ts:960
    - :964 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :971 `expect` expected _no expected value_ _(none)_
    - :972 `expect` expected _no expected value_ _(none)_
    - :973 `expect` expected _no expected value_ _(none)_
    - :974 `expect` expected _no expected value_ _(none)_
    - :975 `expect` expected _no expected value_ _(none)_
    - :976 `expect` expected _no expected value_ _(none)_
    - :977 `expect` expected _no expected value_ _(none)_
- `privacy request boundary distinguishes own resources from external destinations` — e2e/claims.spec.ts:987
    - :992 `toBe` expected `true` _(expression)_
    - :1001 `toBe` expected `false` _(expression)_
- `nothing leaves the page: no third-party requests, no persisted key material` — e2e/claims.spec.ts:1006
    - :1008 `expect` expected _no expected value_ _(none)_
    - :1019 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :1021 `toHaveText` expected `/FORGED TOKEN ACCEPTED/` _(regex)_
    - :1023 `toEqual` expected `[]` _(expression)_
    - :1028 `toEqual` expected `[]` _(expression)_
    - :1029 `toEqual` expected `[]` _(expression)_
    - :1030 `toContainText` expected `'Session keys stay in memory'` _(literal)_
    - :1031 `toContainText` expected `'contains the complete token'` _(literal)_
    - :1032 `toContainText` expected `'Not a JWE'` _(literal)_
- `an edited token waits for a new signature before showing a verdict` — e2e/claims.spec.ts:1035
    - :1040 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1041 `toContainText` expected `'does not validate the issuer, audience or token type'` _(literal)_
    - :1045 `toContainText` expected `'Draft edits are unverified'` _(literal)_
    - :1046 `toContainText` expected `'Signature verified'` _(literal)_
    - :1047 `toBeDisabled` expected _no expected value_ _(none)_
    - :1049 `toBeEnabled` expected _no expected value_ _(none)_
    - :1050 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1053 `toContainText` expected `'Draft edits are unverified'` _(literal)_
    - :1054 `toBeDisabled` expected _no expected value_ _(none)_
    - :1058 `toContainText` expected `'Draft edits are unverified'` _(literal)_
    - :1060 `toHaveValue` expected `/"aud": "catalog"/` _(regex)_
    - :1062 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1063 `toContainText` expected `'does not validate the issuer, audience or token type'` _(literal)_
- `the verifier mode display follows the selection while a draft is paused` — e2e/claims.spec.ts:1066
    - :1076 `toBeDisabled` expected _no expected value_ _(none)_
    - :1078 `expect` expected _no expected value_ _(none)_
    - :1079 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :1080 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :1081 `toBeVisible` expected _no expected value_ _(none)_
    - :1082 `toContainText` expected `'Draft edits are unverified'` _(literal)_
    - :1083 `toHaveCount` expected `0` _(literal)_
    - :1084 `toBeDisabled` expected _no expected value_ _(none)_
    - :1085 `toHaveValue` expected `text` _(expression)_
    - :1088 `expect` expected _no expected value_ _(none)_
    - :1089 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :1090 `toBeHidden` expected _no expected value_ _(none)_
    - :1091 `toBeDisabled` expected _no expected value_ _(none)_
    - :1093 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1094 `toContainText` expected `'No exp or nbf claim was present.'` _(literal)_
    - :1097 `toEqual` expected `[]` _(expression)_
- `the built-in scenario link reports the actual clipboard outcome and keeps keyboard focus` — e2e/claims.spec.ts:1100
    - :1107 `toHaveText` expected `'Link copied.'` _(literal)_
    - :1108 `expect` expected _no expected value_ _(none)_
    - :1110 `toBe` expected `page.url()` _(expression)_
    - :1112 `expect` expected _no expected value_ _(none)_
    - :1118 `toHaveText` expected `'Clipboard unavailable. The link was not copied.'` _(literal)_
    - :1119 `expect` expected _no expected value_ _(none)_
    - :1120 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :1121 `toBe` expected `link` _(expression)_
    - :1124 `toEqual` expected `[]` _(expression)_
- `sharing a classroom token explains what is copied and leaves the address alone` — e2e/claims.spec.ts:1127
    - :1132 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1138 `toBe` expected `startingUrl` _(expression)_
    - :1141 `toBe` expected `token` _(expression)_
    - :1142 `toBe` expected `'classroom-reader'` _(literal)_
    - :1143 `expect` expected _no expected value_ _(none)_
    - :1144 `toHaveText` expected `'Link copied.'` _(literal)_
    - :1145 `expect` expected _no expected value_ _(none)_
    - :1148 `toEqual` expected `[]` _(expression)_
- `denied classroom token clipboard access reports failure and leaves the address alone` — e2e/claims.spec.ts:1151
    - :1158 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1161 `toHaveText` expected `'Clipboard unavailable. The link was not copied.'` _(literal)_
    - :1162 `toBe` expected `startingUrl` _(expression)_
- `the decoded viewer distinguishes a missing signature from an unsecured declaration` — e2e/claims.spec.ts:1165
    - :1180 `toHaveText` expected `'(empty — no signature bytes supplied)'` _(literal)_
    - :1181 `toContainText` expected `'requires a signature'` _(literal)_
    - :1182 `expect` expected _no expected value_ _(none)_
    - :1185 `toContainText` expected `'This token cannot be decoded'` _(literal)_
    - :1186 `toHaveCount` expected `0` _(literal)_
    - :1187 `toContainText` expected `'found 2'` _(literal)_
    - :1191 `toContainText` expected `'This token cannot be decoded'` _(literal)_
    - :1192 `toContainText` expected `'header is not a JSON object'` _(literal)_
    - :1196 `toHaveText` expected `'payload does not decode to valid UTF-8'` _(literal)_
    - :1197 `expect` expected _no expected value_ _(none)_
    - :1200 `toHaveText` expected `genuine.split('.')[2]` _(expression)_
    - :1201 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1204 `toEqual` expected `[]` _(expression)_
- `ordinary re-sign identifies the rejected draft and preserves leading whitespace` — e2e/claims.spec.ts:1207
    - :1218 `expect` expected _no expected value_ _(none)_
    - :1219 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :1220 `expect` expected _no expected value_ _(none)_
    - :1221 `toHaveValue` expected `invalid` _(expression)_
    - :1224 `toEqual` expected `[]` _(expression)_
    - :1229 `toHaveAttribute` expected `'aria-invalid'` _(literal)_
    - :1230 `toHaveCount` expected `0` _(literal)_
    - :1231 `toBeDisabled` expected _no expected value_ _(none)_
    - :1234 `toHaveValue` expected `valid` _(expression)_
    - :1237 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1238 `toBe` expected `note` _(expression)_
- `a refused demo re-sign keeps the edited claims available for a keyboard retry` — e2e/claims.spec.ts:1241
    - :1271 `toContainText` expected `'No new token was signed. Your edits are still here. Try Re-sign again.'` _(literal)_
    - :1272 `toHaveValue` expected `draft` _(expression)_
    - :1273 `toHaveText` expected `oldSignature!` _(expression)_
    - :1274 `toBeDisabled` expected _no expected value_ _(none)_
    - :1275 `expect` expected _no expected value_ _(none)_
    - :1278 `toEqual` expected `[]` _(expression)_
    - :1281 `toHaveCount` expected `0` _(literal)_
    - :1282 `expect` expected _no expected value_ _(none)_
    - :1283 `toHaveText` expected `oldSignature!` _(expression)_
    - :1284 `toContainText` expected `'Signature verified and time-claim policy passed'` _(literal)_
    - :1286 `toBe` expected `'Classroom example'` _(literal)_
    - :1290 `expect` expected _no expected value_ _(none)_
    - :1292 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (5920 bytes)
- `scripts/challenge-mutations.mjs` (4514 bytes)
- `scripts/check-challenge-mutations.mjs` (6707 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 17356 bytes):

```markdown
## What It Is

JWT Forge is a browser playground for **JWS signature verification**. It uses WebCrypto
for **HMAC-SHA256 (HS256)**, **RSASSA-PKCS1-v1_5 (RS256)** and **ECDSA P-256 (ES256)**.
It also illustrates unsecured JWS, whose **`none`** algorithm identifier means there
is no signature or MAC to verify. See [RFC 7515 Appendix A.5](https://www.rfc-editor.org/rfc/rfc7515.html#appendix-A.5)
and [RFC 7519 §6](https://www.rfc-editor.org/rfc/rfc7519.html#section-6). A verified signature
authenticates the token under the selected verification key. Its contents stay
readable by anyone. The security model is mixed: HS256 is symmetric (one shared secret),
while RS256 and ES256 are asymmetric (a private key signs, a public key verifies). This workbench uses one verification key selected in the policy controls. [RFC 7515 §4.1.4](https://www.rfc-editor.org/rfc/rfc7515.html#section-4.1.4) describes `kid` as a hint that applications may use among configured candidate keys. The application establishes the key’s binding to a trusted issuer separately. The workbench uses locally configured keys and ignores token-supplied key URLs (`jku` and `x5u`). [RFC 8725 §3.10](https://www.rfc-editor.org/rfc/rfc8725.html#section-3.10) gives deployed applications guidance for untrusted key-location hints. The demo
exists to make two classic structural verification bugs — `alg:none` and HS/RS key
confusion — concrete, by running the same forged token against a *hardened demo* verifier and a
deliberately *vulnerable* one. In the **Challenge**, students write both forgeries themselves
in Python and measure how often they work.

> **Scope.** Not production crypto — a teaching demo. The signature operations are real, but the lab deliberately includes vulnerable verification paths and does not implement a complete authentication or authorization system. Use invented data and a maintained, reviewed JWT library for deployments.

The raw view shows the complete input being inspected, even when its segment count is invalid. The decoded view requires the three compact segments and a JSON object for each of the header and payload. An empty third segment alone does not declare an unsecured JWS. Read the header algorithm and the verification trace together.
```

Full README: https://github.com/systemslibrarian/crypto-lab-jwt-forge/blob/HEAD/README.md

---

## LWE Hints

- **slug**: `crypto-lab-lwe-hints`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lwe-hints
- **live**: https://systemslibrarian.github.io/crypto-lab-lwe-hints/
- **commit_sha**: `1bbaa2e1cb5c327aad50af93cf0b84f87fa17a57` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #5cc8ff
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: LWE Hints  — _read from index.html_

**Subtitle**: sparse-ternary LWE · ePrint 2026/1081  — _read from index.html_

**Description**: Estimate how many side-channel hints recover a sparse-ternary LWE secret, comparing the new O(h·log₂h) hint budget against the prior ≈n/2 baseline across the paper's (n, h) regimes.  — _read from index.html_

**Why it matters**: Recovery cost scales with a secret's Hamming weight, not its dimension. Sparse-secret FHE deployments with any leakage path are far more exposed than an O(n) threshold suggests — raising h and masking leakage becomes part of the threat model.  — _read from index.html_

**Card copy**: Count how many leaked hints it takes to break an LWE lattice problem with sparse ternary secrets, recover a toy secret from real hints, and test the Gaussian assumption against sampled data (ePrint 2026/1081).

**Chips**: LWE · Sparse Ternary Secrets · Approximate Hints · Lattice

**Implements**: LWE `src/attack.ts:103`

**Attacks shown**: Side-channel (unspecified) `src/main.ts:539`

**References**: BFV, BGV, CKKS, Dilithium, FrodoKEM, Kyber, ML-DSA, ML-KEM, NTT

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-56880-1_12` — first seen README.md:204 (2×)
- `10.1007/978-981-99-8730-6_4` — first seen README.md:205 (2×)
- `10.1109/sp63933.2026.00239` — first seen README.md:203 (2×)
- `10.1145/1568318.1568324` — first seen README.md:202 (2×)
- `10.23919/date54114.2022.9774724` — first seen README.md:206 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:207 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:208 (2×)
- `ASIACRYPT 2023` — first seen README.md:205 (2×)
- `CRYPTO 2020` — first seen README.md:204 (2×)
- `doi.org/10.1007/978-3-030-56880-1_12` — first seen README.md:204 (2×)
- `doi.org/10.1007/978-981-99-8730-6_4` — first seen README.md:205 (2×)
- `doi.org/10.1109/sp63933.2026.00239` — first seen README.md:203 (2×)
- `doi.org/10.1145/1568318.1568324` — first seen README.md:202 (2×)
- `doi.org/10.23919/date54114.2022.9774724` — first seen README.md:206 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:207 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:208 (2×)
- `ePrint 2026/1081` — first seen README.md:5 (14×)
- `ePrint 2026/2873` — first seen README.md:145 (1×)
- `eprint.iacr.org/2026/1081` — first seen README.md:9 (3×)
- `eprint.iacr.org/2026/2873` — first seen README.md:145 (2×)
- `FIPS 203` — first seen README.md:156 (3×)
- `FIPS 204` — first seen README.md:156 (1×)

**README — What Can Go Wrong**:

```text
- **Hint count and recovery cost differ — 16 November 2026.** [Yang, Cao, Yin and Cheng, *Optimized Solving Strategy and Two-Step Estimator for LWE with Hints*, ePrint 2026/2873](https://eprint.iacr.org/2026/2873) (preprint, published 14 November 2026) report secret recovery on a CRYSTALS-KYBER 512 instance using supplied perfect hints and tuned BKZ reduction/sieving. Perfect hints are exact relations; approximate hints include error. This attack-model-conditional experiment assumes the hints are available, rather than demonstrating their collection from a deployed device or an unassisted ML-KEM break. Its Kyber setting differs from this lab’s sparse-ternary FHE model. We do not run its solver or calibrate our calculator from its timings; the existing model and linear-algebra toy recovery are unchanged. See [Parameters & sources → Hint count and recovery cost](https://systemslibrarian.github.io/crypto-lab-lwe-hints/#hint-recovery-cost).

- **Low Hamming weight is a double edge** — choosing very small `h` for FHE efficiency is exactly what makes the secret cheap to recover once hints leak; the `O(h·log₂h)` budget shrinks as `h` shrinks.
- **Approximate vs perfect hints differ** — hints carrying error are weaker per-hint than perfect hints, so a deployment can reach "enough" leakage faster or slower than a naive count implies.
- **The result rests on the GAA** — the `O(h·log₂h)` law is empirical under the Gaussian Approximation Assumption; outside the regimes the paper validates, the estimate may not hold.
- **Hint budget met ≠ key recovered** — crossing the estimator's threshold is necessary, not sufficient; meeting the hint budget makes recovery likely under the GAA, not certain. The challenge exhibit shows this directly: at the paper's setting `m = 2h·log₂h`, Algorithm 3 fails on most toy seeds and succeeds more often as `m` grows.
- **Old margins over-estimate safety** — assuming the prior `O(n)` (`≈ n/2`) threshold over-states how much leakage a sparse-secret deployment can tolerate.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 21790 bytes):

```markdown
## What It Is

An educational estimator of how many side-channel **hints** are needed to recover a **sparse-ternary LWE secret** — under the `O(h·log₂h)` law of ePrint 2026/1081 versus the prior `O(n)` threshold — plus **one concrete instance where the recovery is actually carried out**, at toy parameters, so the structural claim underneath the law is demonstrated instead of only asserted.

This demo teaches one result from Hhan, Hong, Kim, Lee, and Lee, *"From Perfect
to Approximate Hints: Efficient LWE Secret Recovery Leveraging Low Hamming
Weight"* ([IACR ePrint 2026/1081](https://eprint.iacr.org/2026/1081)).

LWE (Learning With Errors) underpins lattice post-quantum crypto and FHE. For
efficiency, FHE often uses **sparse ternary secrets**: `s ∈ {−1, 0, +1}ⁿ` with
only `h` nonzero entries (`h ≪ n`). A side channel can leak **hints** — linear
equations about `s`:

- **perfect hint:** `l = ⟨v, s⟩`
- **approximate hint:** `l = ⟨v, s⟩ + e` (small error `e`)

**The result.** Prior work needed `≈ n/2` perfect/modular hints (an `O(n)`
threshold). This paper shows — empirically, under the **Gaussian Approximation
Assumption (GAA)** — that only `O(h·log₂h)` hints suffice. For the FHE anchor
`(n, h) = (2¹⁵, 32)` that is **320 hints instead of 16,384 — a ~50× drop.**

The demo *computes* these counts with plain arithmetic
(`C·h·log₂h` vs `n/2`, with `C = 2` derived from the paper's anchor). The estimator
is deterministic and paper-scale: no lattice reduction, no side channel, no network,
same input ⇒ same output. Every number is auditable in [`src/model.ts`](src/model.ts)
and [`PAPER-NOTES.md`](PAPER-NOTES.md).

**And then one exhibit stops estimating and runs.** [`src/attack.ts`](src/attack.ts)
generates a genuine LWE instance — `A·s + e = b (mod q)` with `q = 3329`, a sparse
ternary `s`, errors in `[−2, 2]` — and recovers `s` from perfect hints
`l = ⟨v, s⟩ mod q`, reading only the hints. Adaptive binary splitting locates the
support; Gaussian elimination over GF(q) solves for the values; the recovered vector
is then checked twice, against the planted secret coordinate by coordinate and
against the LWE samples themselves (`max |b − A·ŝ| ≤ 2`, while a different
weight-`h` secret leaves residuals near `q/2`). At `n = 512, h = 8` it finishes in
roughly 60 hints against a prior threshold of 256, and a built-in sweep shows the
cost climbing with `h` while `n/2` does not move at all.

**That exhibit is not the paper's method.** The paper handles *approximate* hints by
correlation and peeling, analysed under the GAA; its hint count is a different number
and neither validates the other. The parameters here are toys — `n` in the hundreds
and a 12-bit modulus, labelled as such on the page. What the exhibit demonstrates on
a real instance is the structure both share: locating *which* coordinates are nonzero
is the expensive part, it costs on the order of `h·log₂(n/h)`, and the total therefore
scales with `h` and the log of the dimension rather than with `n`.

**The paper's own Algorithm 3 runs too — as a challenge.**
[`src/challenge.ts`](src/challenge.ts) implements Hhan et al.'s `NONZEROENTRYGUESS`
on *approximate* hints `l = ⟨v, s⟩ + e` over the integers (σ = 3.19, q = 4093,
n ≤ 256): correlate every column with the residual, take the largest `|score|`, fix
its sign, peel the column off, repeat `h` times. Each run is checked against 12
held-back mod-q LWE samples and audited round by round, and a 40-seed button measures
the success rate instead of showing one lucky run — at the default `n = 128, h = 4`
and the paper's setting `m = 2h·log₂h = 16` it recovers about 18% of seeds. The
section ships the same harness in Python
([`public/challenge/`](public/challenge/)): replace `recover()` in `student.py` and
try to beat the reference. The same seed gives the same instance in the browser and
in Python. The local harness contains the planted secret, so it is a teaching aid,
not a judge.

> ✅ **Verification.** The paper (`2026-1081.pdf`) is committed

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-lwe-hints/blob/HEAD/README.md

---

## Syndrome Drain

- **slug**: `crypto-lab-syndrome-drain`
- **repo**: https://github.com/systemslibrarian/crypto-lab-syndrome-drain
- **live**: https://systemslibrarian.github.io/crypto-lab-syndrome-drain/
- **commit_sha**: `a04c3f3c9f113181b94296acc749bb338471e07d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #58a6ff
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Syndrome Drain  — _read from index.html_

**Subtitle**: Code-based KEMs · DOOM · IACR ePrint 2026/517  — _read from index.html_

**Description**: Drag the reuse count D and watch each KEM's ISD/DOOM work estimate fall toward the paper’s 143-bit classical reference — computed live from published Level-1 parameters — then run a real decode-one-out-of-many search at toy scale and measure the √M discount yourself.  — _read from index.html_

**Why it matters**: Reusing one public key across many sessions never errors — handshakes still succeed — yet the modeled multi-instance decoding margin erodes. Firmware, cached server keys and static prekeys can cross the ISD/DOOM model's classical reference line unless you rotate on session volume.  — _read from index.html_

**Card copy**: See how public-key reuse changes modeled decoding work for BIKE, HQC and Classic McEliece. Compare the estimates with the paper’s 143-bit classical reference and try a toy decode-one-of-many search.

**Chips**: DOOM · Syndrome Decoding · vs. Code-Based KEMs · May & Sá Diogo 2026

**Implements**: N/A

**Attacks shown**: Cache timing `README.md:91`, Key recovery `FIX-NOTES.md:39`, Timing side-channel `README.md:90`

**Comment-only (named in code comments, not executed)**: Hamming code `src/main.ts:501`, Information-set decoding `src/main.ts:204`

**References**: BCH, BIKE, Classic McEliece, HPKE, HQC, Hamming code, Information-set decoding, Kyber, ML-KEM, Pairing, Reed-Muller, Reed-Solomon

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/978-3-030-97121-2_5` — first seen README.md:119 (2×)
- `10.1007/978-3-031-07082-2_16` — first seen README.md:116 (2×)
- `10.1007/978-3-032-36264-3_24` — first seen README.md:114 (2×)
- `10.1007/978-3-642-25385-0_6` — first seen README.md:118 (2×)
- `10.1007/978-3-642-25405-5_4` — first seen README.md:115 (2×)
- `10.1109/tit.1962.1057777` — first seen README.md:117 (2×)
- `10.6028/nist.ir.8545` — first seen README.md:121 (2×)
- `10.62056/a63zl83y6` — first seen README.md:120 (2×)
- `Crypto 2011` — first seen README.md:194 (1×)
- `doi.org/10.1007/978-3-030-97121-2_5` — first seen README.md:119 (2×)
- `doi.org/10.1007/978-3-031-07082-2_16` — first seen README.md:116 (2×)
- `doi.org/10.1007/978-3-032-36264-3_24` — first seen README.md:114 (3×)
- `doi.org/10.1007/978-3-642-25385-0_6` — first seen README.md:118 (2×)
- `doi.org/10.1007/978-3-642-25405-5_4` — first seen README.md:115 (3×)
- `doi.org/10.1109/tit.1962.1057777` — first seen README.md:117 (2×)
- `doi.org/10.6028/nist.ir.8545` — first seen README.md:121 (2×)
- `doi.org/10.62056/a63zl83y6` — first seen README.md:120 (2×)
- `ePrint 2026/1984` — first seen README.md:34 (1×)
- `ePrint 2026/517` — first seen README.md:6 (10×)
- `eprint.iacr.org/2026/1984` — first seen README.md:34 (3×)
- `eprint.iacr.org/2026/517` — first seen README.md:6 (3×)
- `EUROCRYPT 2022` — first seen README.md:195 (1×)
- `NIST IR 8545` — first seen README.md:121 (2×)

**README — What Can Go Wrong**:

```text
- **Reusing one public key across many sessions** — the ISD/DOOM work estimate drains by ½·log₂(D) bits; high-volume reuse can push that model below its 143‑bit reference floor.
- **BIKE reuses are worse** — its quasi-cyclic structure donates ≈ n syndromes per session (≈ n·D total), so BIKE‑1 crosses the floor far sooner (~D = 2¹¹) than HQC or McEliece.
- **No rotation schedule** — without rotating keys on a cadence tied to session volume, accumulated syndromes reduce the modeled ISD/DOOM work factor. Rotation does not mitigate structural key recovery.
- **Conflating the idealized √D model with reality** — for mceliece3488‑64 the simple √D law (~2^16.4) and the paper's full‑ISD table (2²¹) disagree, because McEliece's real ISD slope (~0.39) is shallower than the ½ the law assumes; trusting one number blindly misstates the margin.
- **Assuming all PQ KEMs degrade equally** — this effect is specific to code-based syndrome decoding; structured-lattice KEMs like ML-KEM are not hit the same way.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1907 bytes)
- `scripts/challenge-mutations.mjs` (1593 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 21014 bytes):

```markdown
## What It Is

Syndrome Drain is an educational visualizer for the result in
[May & Sá Diogo, IACR ePrint 2026/517](https://eprint.iacr.org/2026/517) —
**Multi-Instance Security Degradation of Code-Based KEMs**. Code-based KEMs rest on
**syndrome decoding**. *Decoding One Out of Many* (DOOM, Sendrier) says that
holding `M` syndromes for the same key lets you decode one of them about **√M
faster** — a saving of ½·log₂(M) bits in the modeled ISD/DOOM attack. When a single public key is reused to
derive **D** session keys, an attacker assembles many syndromes at once: **≈ n·D**
for BIKE (its quasi-cyclic ring donates `n` per session), and **≈ D** for HQC and
Classic McEliece. The modeled ISD/DOOM work factor therefore *drains* with D. For NIST
Level‑1 parameters it falls below the paper’s 143-bit classical reference at roughly **D = 2¹¹
(BIKE‑1)**, **2²¹ (mceliece3488‑64)**, and **2³⁴ (HQC‑1)** in the source paper's full-ISD tables — so **public keys should
be rotated on a schedule tied to session volume for this attack model.** This lab **computes** an ISD/DOOM
work estimate from published NIST Level‑1 parameters and the paper's √D degradation
law. **No attack is run against those parameters here.** [NIST’s Category 1 criterion (§4.A.5)](https://csrc.nist.gov/projects/post-quantum-cryptography/post-quantum-cryptography-standardization/evaluation-criteria/security-%28evaluation-criteria%29) compares attack resources with AES-128 key search across relevant cost metrics. Alongside
that it **runs a real DOOM search at deliberately toy scale**: a random binary code
with a 20‑bit syndrome space, genuine planted weight‑6 errors, and an honest
two‑list match against M targets at once, counting every syndrome computation it
performs. The −½ slope it reports is a least‑squares fit to those measured counts,
so the ½‑bit‑per‑doubling law is something you *measure* on this page rather than
something the page asserts. Every published-parameter number on screen is real
arithmetic you can audit in
[`src/model.ts`](src/model.ts) and [`PAPER-NOTES.md`](PAPER-NOTES.md). To keep the
core vocabulary concrete rather than assumed, the page first lets you *build* a
syndrome by hand on a real **[7,4] Hamming code** (`s = H·e` over GF(2), with a
live collision showing why decoding must find the *lowest‑weight* error), then
visualizes *why* holding **M** syndromes cheapens the search by ≈ **√M** — the
ISD list‑matching tradeoff the whole result rests on. Built with Vite + TypeScript, no
backend.

**Separate structural research:** [Weis, ePrint 2026/1984 (preprint, revised September 25, 2026)](https://eprint.iacr.org/2026/1984) estimates Classic McEliece key recovery below generic ISD costs across five candidate parameter sets under stated heuristics and memory accounting. Only a toy-sized key recovery was completed; no practical production break was demonstrated. This is a different attack path that can matter even at `D = 1`: neither the chart nor key rotation addresses it. The calculator is **ISD/DOOM-only**, not an overall security verdict.

**Deployment guidance (October 1, 2026):** [BSI](https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/2026/Classic-McEliece_261001.html) advises against using Classic McEliece in new developments or when planning new cryptographic applications. BSI states that its recommended parameter sets are not currently subject to a practical attack. This is deployment guidance following structural cryptanalysis, not an ISO withdrawal or a change to NIST’s 2025 decision. Earlier TR-02102-1 recommendations were limited to hybrid use.
```

Full README: https://github.com/systemslibrarian/crypto-lab-syndrome-drain/blob/HEAD/README.md

---

## Broken Trust

- **slug**: `crypto-lab-broken-trust`
- **repo**: https://github.com/systemslibrarian/crypto-lab-broken-trust
- **live**: https://systemslibrarian.github.io/crypto-lab-broken-trust/
- **commit_sha**: `d1d0a855373704a2800168bb2fdeda2f2fa8098c` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #5cc8ff
- **MISSING FIELDS**: verification

**Name (H1)**: Broken Trust  — _read from index.html_

**Subtitle**: ML-DSA (Dilithium) · Leakage-Assisted Subkey Recovery · ePrint 2026/472  — _read from index.html_

**Description**: Watch one leaked bit of per-signature masking randomness turn each signature into a scoring relation, then descend that key-free score by multi-tier hill-climbing until the true subkey emerges — no lattice reduction.  — _read from index.html_

**Why it matters**: ML-DSA's rejection sampling is supposed to make signatures leak nothing about the key. A single leaked randomness bit per signature voids that guarantee: noiseless recovery needs 37–68× fewer informative relations than prior work; separate preliminary trials on ML-DSA-44/-87 survive 45% noise using 2–6.5 million relations.  — _read from index.html_

**Card copy**: Leak one bit of ML-DSA's per-signature masking randomness and finding the secret subkey becomes a hill to roll down, with no lattice reduction. Watch a toy version descend beside real-scale numbers from ePrint 2026/472.

**Chips**: vs. ML-DSA · Bit Leakage · Hill-Climbing · Toy-Scale Only

**Implements**: N/A

**Attacks shown**: Brute force `src/main.ts:1462`, Fault injection `src/main.ts:1471`, Key recovery `src/paperData.ts:195`, Lattice reduction `index.html:632`, Side-channel (unspecified) `src/main.ts:1469`

**References**: Dilithium, Ed25519, Fiat-Shamir, LWE, ML-DSA, ML-KEM, RSA

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/978-3-031-91820-9_10` — first seen README.md:202 (3×)
- `10.1007/978-3-642-10366-7_35` — first seen README.md:201 (2×)
- `10.1007/s00145-026-09584-7` — first seen README.md:204 (2×)
- `10.1109/tifs.2020.3045904` — first seen README.md:203 (2×)
- `10.1109/tifs.2022.3215913` — first seen README.md:206 (2×)
- `10.46586/tches.v2024.i4.335-354` — first seen README.md:207 (2×)
- `ASIACRYPT 2009` — first seen README.md:201 (2×)
- `doi.org/10.1007/978-3-031-91820-9_10` — first seen README.md:202 (2×)
- `doi.org/10.1007/978-3-642-10366-7_35` — first seen README.md:201 (2×)
- `doi.org/10.1007/s00145-026-09584-7` — first seen README.md:204 (2×)
- `doi.org/10.1109/tifs.2020.3045904` — first seen README.md:203 (2×)
- `doi.org/10.1109/tifs.2022.3215913` — first seen README.md:206 (2×)
- `doi.org/10.46586/tches.v2024.i4.335-354` — first seen README.md:207 (2×)
- `ePrint 2025/820` — first seen src/paperData.ts:202 (1×)
- `ePrint 2026/2091` — first seen README.md:130 (1×)
- `ePrint 2026/472` — first seen README.md:8 (11×)
- `eprint.iacr.org/2026/1712` — first seen README.md:205 (2×)
- `eprint.iacr.org/2026/2091` — first seen README.md:130 (1×)
- `eprint.iacr.org/2026/472` — first seen README.md:14 (8×)
- `FIPS 204` — first seen README.md:16 (8×)

**README — What Can Go Wrong**:

```text
- Leaking even a single bit of the per-signature masking randomness — for example through a side channel — turns each signature into an informative relation on a secret subkey, and the rejection-sampling independence that protects ML-DSA in the clean case no longer holds.
- Because a candidate subkey can be scored using only the leaked relations (the true key has zero score, no lattice reduction required), enough informative relations can make the secret findable. A finite zero establishes consistency with those records; the Challenge separately checks exact recovery.
- The recovery tolerates substantial noise on the leaked bits: the cited paper's preliminary ML-DSA-44/-87 experiments still succeed at ~45% noise, but require 2–6.5 million relations (and do not evaluate ML-DSA-65). An implementation that is only "mostly" constant-time or partially leaky is therefore not safe, but the 45% result must not be confused with the 5,000–35,000-relation noiseless result.
- Mistaking the toy engine's qualitative dynamics for real-scale cost: the in-browser run recovers a dimension-8 key the demo generated itself, not a real ML-DSA key, and the paper's relation counts and reduction factors are the load-bearing numbers.
- Treating one recovered subkey as the whole signing key: it supplies a strong hint and reduces the remaining lattice problem, but does not automatically reveal every ML-DSA secret component.
- [ElGhamrawy et al., ePrint 2026/2091 (September 22, 2026)](https://eprint.iacr.org/2026/2091) present a separate leakage-assisted ILWE analysis of ML-DSA signing with a noise-free signature-count estimate. It is not this lab's one-bit masking-randomness experiment, and its signature counts must not be substituted for this toy's relation count or the earlier paper's estimates. Both need leaked information; neither shows a generic break of ML-DSA from public signatures alone.
```

**Claims tested** (e2e/claims.spec.ts, 50 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:110
    - :110 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:125
    - :125 `toBe` expected `s.truth.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:126
    - :126 `toBe` expected `s.truth.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:129
    - :129 `toBe` expected `correct` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:130
    - :130 `toBe` expected `linf` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:131
    - :131 `toBe` expected `correct` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:132
    - :132 `toBe` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:135
    - :135 `toBe` expected `num(s.score)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:136
    - :136 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:143
    - :143 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:146
    - :146 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:148
    - :148 `toBe` expected `recovered` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:151
    - :151 `toBe` expected `num(s.score) === 0` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:154
    - :154 `toBe` expected `exact` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:157
    - :157 `toBe` expected `expected` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:162
    - :162 `toBe` expected `6` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:166
    - :166 `toBe` expected `s.truth.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:174
    - :174 `toBe` expected `dot(s.cand)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:175
    - :175 `toBe` expected `dot(s.truth)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:176
    - :176 `toBe` expected `candDot >= tau ? 1 : 0` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:177
    - :177 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:181
    - :181 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:182
    - :182 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:183
    - :183 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:185
    - :185 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:186
    - :186 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:187
    - :187 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:194
    - :194 `toBe` expected `s.contrastLeak.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:195
    - :195 `toBe` expected `true` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:196
    - :196 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:197
    - :197 `toBe` expected `'true key'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:203
    - :203 `toMatch` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:206
    - :206 `toMatch` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:209
    - :209 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:212
    - :212 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:215
    - :215 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:216
    - :216 `expect` expected _no expected value_ _(none)_
- `clean descent recovers the key and every surface agrees` — e2e/claims.spec.ts:257
    - :262 `toBe` expected `'1'` _(literal)_
    - :263 `toBe` expected `'4,000'` _(literal)_
    - :264 `toBe` expected `'0%'` _(literal)_
    - :268 `toBe` expected `note.total` _(expression)_
    - :269 `toBe` expected `0` _(literal)_
    - :270 `toBe` expected `'recovered ✓'` _(literal)_
    - :276 `toBe` expected `0` _(literal)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :281 `toBe` expected `3` _(literal)_
    - :282 `expect` expected _no expected value_ _(none)_
    - :283 `expect` expected _no expected value_ _(none)_
    - :284 `expect` expected _no expected value_ _(none)_
- `landscape, contrast and snippet report the same true-key score (${label})` — e2e/claims.spec.ts:296
    - :304 `toBe` expected `s.truth[0]` _(expression)_
    - :305 `toBe` expected `s.truth[1]` _(expression)_
    - :308 `toBe` expected _no expected value_ _(none)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `toBe` expected _no expected value_ _(none)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :330 `expect` expected _no expected value_ _(none)_
    - :331 `expect` expected _no expected value_ _(none)_
- `scarce leaks stall the descent, and the page explains why` — e2e/claims.spec.ts:339
    - :342 `toBe` expected `'600'` _(literal)_
    - :345 `toBe` expected `'stalled'` _(literal)_
    - :346 `expect` expected _no expected value_ _(none)_
    - :347 `expect` expected _no expected value_ _(none)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :350 `expect` expected _no expected value_ _(none)_
    - :355 `toHaveClass` expected `/incorrect/` _(regex)_
    - :356 `toContainText` expected `'actually no'` _(literal)_
    - :357 `toContainText` expected `'too few relations to pin the key'` _(literal)_
    - :360 `toHaveText` expected `'stalled', { timeout: 15_000 }` _(expression)_
- `past the noise ceiling the key is lost, and the exhibits admit it` — e2e/claims.spec.ts:366
    - :369 `toBe` expected `'45%'` _(literal)_
    - :372 `toBe` expected `'stalled'` _(literal)_
    - :373 `expect` expected _no expected value_ _(none)_
    - :374 `expect` expected _no expected value_ _(none)_
    - :384 `toHaveClass` expected `/incorrect/` _(regex)_
    - :385 `toContainText` expected `'under noise the score'` _(literal)_
    - :386 `toHaveText` expected `'stalled', { timeout: 15_000 }` _(expression)_
- `a noisy-but-successful run is never reported as stalled` — e2e/claims.spec.ts:394
    - :399 `toBe` expected `note.total` _(expression)_
    - :400 `expect` expected _no expected value_ _(none)_
    - :401 `toBe` expected `'recovered (noisy)'` _(literal)_
    - :407 `toHaveText` expected `'recovered (noisy)', { timeout: 20_000 }` _(expression)_
    - :408 `toHaveText` expected `'recovered (noisy)'` _(literal)_
    - :410 `toHaveText` expected `'✓ Key recovered'` _(literal)_
- `stepping through the trajectory is monotone non-increasing down to 0` — e2e/claims.spec.ts:416
    - :420 `expect` expected _no expected value_ _(none)_
    - :427 `toBe` expected `k` _(expression)_
    - :428 `toBe` expected `num(s.score)` _(expression)_
    - :433 `expect` expected _no expected value_ _(none)_
    - :437 `expect` expected _no expected value_ _(none)_
    - :438 `toBe` expected `0` _(literal)_
    - :439 `toBe` expected `num(settled.score)` _(expression)_
- `the relation microscope agrees with its own vectors` — e2e/claims.spec.ts:446
    - :451 `toBe` expected `false` _(expression)_
    - :456 `toBe` expected `trueDot >= tau ? 1 : 0` _(expression)_
    - :463 `toBe` expected `true` _(expression)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :465 `toHaveText` expected `/relation #\d+ of 600/` _(regex)_
- `clicking a heatmap cell starts the climb there and still recovers` — e2e/claims.spec.ts:472
    - :475 `toBe` expected `'recovered ✓'` _(literal)_
    - :499 `toHaveText` expected `'recovered ✓', { timeout: 20_000 }` _(expression)_
    - :507 `toBe` expected `0` _(literal)_
    - :508 `toBe` expected `-3` _(literal)_
    - :509 `toBe` expected `-3` _(literal)_
- `trials panel is internally consistent (${label})` — e2e/claims.spec.ts:519
    - :523 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :524 `toHaveText` expected `'', { timeout: 30_000 }` _(expression)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :541 `toBe` expected `Number(out.selected)` _(expression)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :546 `expect` expected _no expected value_ _(none)_
    - :547 `expect` expected _no expected value_ _(none)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :552 `toMatch` expected `/median ≈ \d+/` _(regex)_
    - :554 `toBe` expected `0` _(literal)_
    - :555 `expect` expected _no expected value_ _(none)_
- `paper-scale figures agree across every surface that prints them` — e2e/claims.spec.ts:564
    - :569 `toBe` expected `3` _(literal)_
    - :581 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :615 `expect` expected _no expected value_ _(none)_
    - :623 `toHaveText` expected _no expected value_ _(none)_
    - :626 `toHaveText` expected _no expected value_ _(none)_
    - :632 `toBe` expected `12` _(literal)_
    - :635 `toHaveText` expected _no expected value_ _(none)_
    - :638 `toHaveText` expected _no expected value_ _(none)_
    - :641 `toContainText` expected _no expected value_ _(none)_
    - :648 `expect` expected _no expected value_ _(none)_
    - :649 `expect` expected _no expected value_ _(none)_
- `the toy noise ceiling in the chart caption matches the overlay` — e2e/claims.spec.ts:655
    - :659 `expect` expected _no expected value_ _(none)_
    - :661 `toHaveText` expected `'≈ ${ceiling}% (this toy's own)'` _(expression)_
    - :663 `expect` expected _no expected value_ _(none)_
    - :664 `expect` expected _no expected value_ _(none)_
    - :665 `expect` expected _no expected value_ _(none)_
    - :666 `toHaveText` expected `'45% · 2M–6.5M'` _(literal)_
    - :667 `toHaveText` expected _no expected value_ _(none)_
    - :672 `toHaveText` expected `/\(this toy's own\)|> grid max/` _(regex)_
- `each teaching preset lands in a self-consistent state` — e2e/claims.spec.ts:678
    - :682 `toBe` expected `4` _(literal)_
    - :688 `toHaveText` expected `/recovered ✓|recovered \(noisy\)|stalled/, {` _(expression)_
    - :695 `toBe` expected `s.status` _(expression)_
    - :696 `toHaveClass` expected `/active/` _(regex)_
- `the "most exposed" note agrees with the Table 1 β and Table 2 counts it prints` — e2e/claims.spec.ts:706
    - :716 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :732 `toBe` expected `3` _(literal)_
    - :734 `toBe` expected `true` _(expression)_
    - :735 `toBe` expected `true` _(expression)_
    - :741 `expect` expected _no expected value_ _(none)_
    - :745 `toMatch` expected `new RegExp('${fewest.label}[^.]*most')` _(expression)_
    - :748 `expect` expected _no expected value_ _(none)_
    - :755 `toBe` expected _no expected value_ _(none)_
    - :758 `toMatch` expected `new RegExp('largest[^.]*${largestBeta.label}'s ${largestBeta.beta}')` _(expression)_
    - :759 `expect` expected _no expected value_ _(none)_
    - :760 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (6812 bytes)
- `scripts/check-challenge-mutations.mjs` (11139 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18987 bytes):

```markdown
## What It Is

> Leak **one bit** of ML-DSA's per-signature masking randomness and the secret
> subkey becomes the **bottom of a hill you can roll down** — no lattice
> reduction. This demo lets you *watch* a toy version descend, next to the
> real-scale numbers from IACR ePrint 2026/472. It runs **no attack** on real
> ML-DSA.

An **educational reconstruction** of Carsten Schubert, Niklas Julius Müller,
Jean-Pierre Seifert, and Marian Margraf, *"Descent into Broken Trust: Uncovering
ML-DSA Subkeys with Scarce Leakage and Local Optimization"*
([IACR ePrint 2026/472](https://eprint.iacr.org/2026/472)).

The primitive is **ML-DSA / CRYSTALS-Dilithium** (FIPS 204), the primary NIST
post-quantum signature standard. ML-DSA uses **rejection sampling** so released
signatures are statistically independent of the secret key — that independence is
the defense. The attack line (Liu et al., Damm et al.) shows the defense collapses
once an attacker learns **even one bit of the per-signature masking randomness**:
each leaked bit becomes an **informative relation** on a secret subkey. The paper
then (1) builds a **verification routine** that scores a candidate subkey using
*only* those relations — the true key has zero score, no lattice reduction — and
(2) descends that score with a **multi-tier hill-climbing optimizer**. It recovers
subkeys from **5,000–35,000 noiseless relations** (a **37–68× reduction** over
prior work). In separate preliminary noisy experiments on ML-DSA-44 and -87,
recovery at **~45% leaked-bit noise** required **2–6.5 million relations**;
ML-DSA-65 was not evaluated there.

This repo is a **hybrid**:

- A **live, in-browser toy engine** (`src/model.ts`) — dimension-8, integer
  coefficients — that you can actually watch descend: the violation score falling
  tier by tier to zero, with relation-count and noise sliders. It recovers a toy
  key **the demo generated itself**, purely to make the *dynamics* visible.
- A **paper-data overlay** (`src/paperData.ts`) that replays the paper's measured
  real-scale results so the toy is shown to be a faithful miniature, not a cartoon.
- A **Challenge** where students write `recover(oracle) -> bytes` in Python,
  run it against fresh 5,000-relation toy games, and download the matching
  dependency-free home-practice kit.

It is **leakage-assisted subkey recovery via local optimization** and **not** an
attack tool. This page injects no fault; the source model permits passive side
channels or deterministic stuck-at faults as possible origins of the leakage.
No real ML-DSA key, no real signatures, no captured side channel. The
honesty bridge is explicit throughout: every **toy · illustrative** number is
badged distinctly from every **paper-measured** number.

> ℹ️ **Provenance.** The paper figures are transcribed from the **full text**
> (Tables 1–4) into [`src/paperData.ts`](src/paperData.ts) and pinned by tests — the
> exact per-set, per-leakage-index relation counts (Table 2 → the 5,000–35,000 band),
> the 37.0/42.8/68.5× reductions (Table 3), and the noisy-setting results (Table 4).
> The IACR PDF is Cloudflare-gated and is **not redistributed in this repo**; see
> `PAPER-NOTES.md` for the full transcription and `BUILD-NOTES.md` for the details.

**Paper re-read 15 November 2026:** the "Implications & defenses" note on which
parameter set is most exposed now gives the paper's own reason. ML-DSA-87 needs the
fewest informative relations at j=6 (5,000, against 5,500 for ML-DSA-65 and 6,000
for ML-DSA-44, Table 2), and footnote 6 to §7 attributes that to ML-DSA-44's
*smaller* β = τ·η of 78 carrying less information per relation — not to ML-DSA-87
holding the largest β. Per
[FIPS 204](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.204.pdf) Table 1, β is
78, 196 and 120 for ML-DSA-44, -65 and -87, so the largest of the three is
ML-DSA-65's.

### What you can explore

- **Guided tour** that walks the three-act story (Independence → Leakage → Optimization)
  and drives the demo for you

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-broken-trust/blob/HEAD/README.md

---

## Timing Side-Channel

- **slug**: `crypto-lab-timing-sidechannel`
- **repo**: https://github.com/systemslibrarian/crypto-lab-timing-sidechannel
- **live**: https://systemslibrarian.github.io/crypto-lab-timing-sidechannel/
- **commit_sha**: `c829b010ca540e63ccf545283f04ce1d1d1c271b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #b45309
- **MISSING FIELDS**: verification

**Name (H1)**: Timing Side-Channel  — _read from src/ui.ts_

**Subtitle**: Side-Channel Attack · Constant-Time Comparison  — _read from src/ui.ts_

**Description**: Recover a hidden secret one byte at a time from an early-exit comparison using live performance.now()  — _read from src/ui.ts_

**Why it matters**: Non-constant-time comparison of secrets, MACs, and tokens has broken real production systems. Execution time alone can leak a secret with no crash, error, or access to it — which is why constant-time equality is a security requirement, not an optimization.  — _read from src/ui.ts_

**Card copy**: Recover a hidden secret one byte at a time from an early-exit comparison, then watch a constant-time compare flatten the leak. Real performance.now() measurements. No backend.

**Chips**: Timing Attack · Constant-Time · Side-Channel · Secret Compare

**Implements**: N/A

**Attacks shown**: Brute force `src/ui.ts:216`, Fault injection `src/timing/attack.ts:39`, Padding oracle `src/ui.ts:338`, Side-channel (unspecified) `src/ui.ts:119`, Timing side-channel `src/ui.ts:119`

**References**: AES, Diffie-Hellman, HMAC, HQC, RSA

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/3-540-68697-5_9` — first seen README.md:151 (2×)
- `10.1109/sp.2013.42` — first seen README.md:153 (2×)
- `10.1109/sp40000.2020.00007` — first seen README.md:155 (2×)
- `10.1145/1455526.1455530` — first seen README.md:152 (2×)
- `10.1145/3708821.3733909` — first seen README.md:154 (2×)
- `CRYPTO ’96` — first seen README.md:151 (2×)
- `doi.org/10.1007/3-540-68697-5_9` — first seen README.md:151 (2×)
- `doi.org/10.1109/sp.2013.42` — first seen README.md:153 (2×)
- `doi.org/10.1109/sp40000.2020.00007` — first seen README.md:155 (2×)
- `doi.org/10.1145/1455526.1455530` — first seen README.md:152 (2×)
- `doi.org/10.1145/3708821.3733909` — first seen README.md:154 (2×)
- `doi.org/10.17487/RFC8439` — first seen src/student-challenge.ts:46 (1×)
- `FIPS 203` — first seen README.md:139 (1×)
- `RFC 8439` — first seen src/student-challenge.ts:47 (1×)

**Stated limitations (page)**:

- _(caveat, src/ui.ts)_ Honesty note. The “constant-time” comparator here is the correct source-level pattern, not an engine-level guarantee — a JS JIT can still leak. Browser timers are deliberately coarsened post-Spectre, so the live channel is noisier than native code; the idealised channel shows the same leak without that noise. The per-byte cost is amplified by real repeated work so the genuine early-exit effect clears timer granularity — it is amplified, never faked.

**Claims tested** (e2e/claims.spec.ts, 18 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:42
    - :42 `toBeEnabled` expected `{ timeout }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:61
    - :61 `toBeVisible` expected _no expected value_ _(none)_
- `the page starts with nothing revealed and nothing recovered` — e2e/claims.spec.ts:66
    - :67 `expect` expected _no expected value_ _(none)_
    - :68 `expect` expected _no expected value_ _(none)_
    - :69 `toHaveCount` expected `SECRET_LENGTH` _(expression)_
    - :70 `toHaveCount` expected `0` _(literal)_
    - :71 `toContainText` expected `'A ${SECRET_LENGTH}-character secret is loaded and hidden'` _(expression)_
    - :72 `toHaveAttribute` expected `'aria-valuenow', '0'` _(expression)_
- `measuring both implementations reports the matching prefix it actually has` — e2e/claims.spec.ts:75
    - :79 `expect` expected _no expected value_ _(none)_
    - :85 `toBe` expected `5` _(literal)_
    - :86 `toBe` expected `SWEEP_SECRET.length` _(expression)_
    - :94 `toBe` expected `true` _(expression)_
    - :95 `toBe` expected `true` _(expression)_
    - :102 `toHaveClass` expected `/verdict--leak/` _(regex)_
    - :103 `expect` expected _no expected value_ _(none)_
    - :105 `toHaveClass` expected `/verdict--inconclusive/` _(regex)_
    - :106 `expect` expected _no expected value_ _(none)_
- `editing the guess to match in full is reported as a full-width prefix` — e2e/claims.spec.ts:110
    - :113 `toContainText` expected _no expected value_ _(none)_
- `a guess that matches nothing is reported as a zero-length prefix` — e2e/claims.spec.ts:118
    - :121 `toContainText` expected `'Matching prefix: 0/${SWEEP_SECRET.length} chars'` _(expression)_
- `the sweep’s timer-free "bytes examined" column is exactly the early-exit control flow` — e2e/claims.spec.ts:124
    - :126 `expect` expected _no expected value_ _(none)_
    - :130 `toHaveLength` expected `SWEEP_SECRET.length + 1` _(expression)_
    - :133 `toBe` expected `matched` _(expression)_
    - :138 `toBe` expected `expected` _(expression)_
    - :144 `expect` expected _no expected value_ _(none)_
    - :146 `toBe` expected `examined[examined.length - 2]` _(expression)_
- `the sweep summary quotes the same endpoints its own table holds` — e2e/claims.spec.ts:149
    - :151 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :163 `toBeCloseTo` expected `first, 4` _(expression)_
    - :164 `toBeCloseTo` expected `last, 4` _(expression)_
    - :165 `toBe` expected `SWEEP_SECRET.length` _(expression)_
    - :167 `toBeCloseTo` expected `last - first, 3` _(expression)_
- `against the vulnerable comparator the idealised channel recovers the whole secret` — e2e/claims.spec.ts:172
    - :178 `toHaveLength` expected `SECRET_LENGTH` _(expression)_
    - :179 `toBe` expected `actual` _(expression)_
    - :182 `toBe` expected `SECRET_LENGTH` _(expression)_
    - :183 `toHaveCount` expected `SECRET_LENGTH` _(expression)_
    - :184 `toHaveCount` expected `0` _(literal)_
    - :187 `toHaveClass` expected `/verdict--leak/` _(regex)_
    - :188 `toContainText` expected `'Secret fully recovered'` _(literal)_
    - :189 `toContainText` expected `'All ${SECRET_LENGTH} characters were extracted'` _(expression)_
    - :190 `toContainText` expected `'idealised operation-count channel'` _(literal)_
    - :194 `toBe` expected `recovered` _(expression)_
    - :195 `toHaveAttribute` expected `'aria-valuenow', '100'` _(expression)_
- `the final character is recovered too — the trailing-sentinel claim the README makes` — e2e/claims.spec.ts:198
    - :204 `toBe` expected `actual[SECRET_LENGTH - 1]` _(expression)_
    - :205 `toContainText` expected `'known trailing delimiter'` _(literal)_
- `the per-position table spells out the same secret the verdict claims` — e2e/claims.spec.ts:208
    - :214 `toHaveLength` expected `SECRET_LENGTH` _(expression)_
    - :217 `toEqual` expected `[...Array(SECRET_LENGTH)].map((_, i) => i + 1)` _(expression)_
    - :218 `toBe` expected `recovered` _(expression)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :227 `toBe` expected `measurements[measurements.length - 1]` _(expression)_
- `against the constant-time comparator the same attack fails, and says the defense held` — e2e/claims.spec.ts:230
    - :238 `toBe` expected `actual` _(expression)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :243 `toHaveCount` expected `score` _(expression)_
    - :244 `toHaveCount` expected `SECRET_LENGTH - score` _(expression)_
    - :247 `toBe` expected `score` _(expression)_
    - :250 `toHaveClass` expected `/verdict--inconclusive/` _(regex)_
    - :251 `toContainText` expected `'No full recovery observed — insufficient evidence'` _(literal)_
    - :252 `toContainText` expected `'${score}/${SECRET_LENGTH} characters match in this run'` _(expression)_
    - :253 `toContainText` expected `'ideal constant-work model assigns equal counted cost'` _(literal)_
    - :257 `toBeVisible` expected _no expected value_ _(none)_
- `the live verdict reports recovery or insufficient evidence` — e2e/claims.spec.ts:260
    - :268 `toHaveCount` expected `score` _(expression)_
    - :274 `toHaveClass` expected `/verdict--leak/` _(regex)_
    - :275 `toBe` expected `actual` _(expression)_
    - :276 `toContainText` expected `'Secret fully recovered'` _(literal)_
    - :277 `toContainText` expected `'live performance.now() timing alone'` _(literal)_
    - :279 `toHaveClass` expected `/verdict--inconclusive/` _(regex)_
    - :280 `toContainText` expected `'${score}/${SECRET_LENGTH} characters match in this run'` _(expression)_
    - :281 `toContainText` expected `'does not establish measured leakage'` _(literal)_
- `the four-mode board wins only where the implementation leaks` — e2e/claims.spec.ts:287
    - :296 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :297 `toHaveCount` expected `4` _(literal)_
    - :298 `toHaveCount` expected `0, { timeout: 240_000 }` _(expression)_
    - :301 `toEqual` expected `[` _(expression)_
    - :310 `toHaveLength` expected `SECRET_LENGTH` _(expression)_
    - :314 `toBe` expected `matches` _(expression)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :320 `toBe` expected `actual` _(expression)_
    - :321 `expect` expected _no expected value_ _(none)_
    - :323 `expect` expected _no expected value_ _(none)_
    - :324 `toBe` expected `actual` _(expression)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
- `New secret clears every result and installs a genuinely different secret` — e2e/claims.spec.ts:333
    - :339 `expect` expected _no expected value_ _(none)_
    - :340 `expect` expected _no expected value_ _(none)_
    - :341 `expect` expected _no expected value_ _(none)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :343 `toHaveCount` expected `0` _(literal)_
    - :344 `toHaveAttribute` expected `'aria-valuenow', '0'` _(expression)_
    - :348 `toHaveLength` expected `SECRET_LENGTH` _(expression)_
    - :349 `toBe` expected `first` _(expression)_
    - :351 `toBe` expected `SECRET_LENGTH` _(expression)_
- `switching target or channel discards the previous verdict instead of leaving it stale` — e2e/claims.spec.ts:354
    - :357 `toContainText` expected `'Secret fully recovered'` _(literal)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :362 `toHaveCount` expected `0` _(literal)_
- `the honesty caveats the README leans on are on the page, not only in the docs` — e2e/claims.spec.ts:367
    - :368 `toContainText` expected `'no access to the secret'` _(literal)_
    - :369 `toContainText` expected `'trailing delimiter'` _(literal)_
    - :370 `toContainText` expected `'amplified, never faked'` _(literal)_
    - :371 `toHaveCount` expected `1` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (19101 bytes)
- `scripts/challenge-mutations.mjs` (13366 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 13024 bytes):

```markdown
## What It Is

`crypto-lab-timing-sidechannel` is a browser demo of a timing side-channel attack
against a non-constant-time secret comparison. It pairs a **vulnerable** comparison
that returns on the first mismatched byte with a **constant-time** comparison that
always examines the full width, and then lets you act as the attacker: a random
secret is generated in memory, hidden from the attack code, and recovered one
character at a time using nothing but measured execution time. The cryptographic
subject is constant-time comparison itself — the building block used to verify MACs,
password hashes, and tokens — under a side-channel threat model where the attacker
observes timing rather than output. It is an educational demonstration, not a
production library.

At the end of the page is the **Challenge**. Students write their own Python attack on the same
two comparisons and measure how often it works. See
[Challenge: recover the secret from the number of examined bytes](#challenge-recover-the-secret-from-the-number-of-examined-bytes).
```

Full README: https://github.com/systemslibrarian/crypto-lab-timing-sidechannel/blob/HEAD/README.md

---

## Time Trust

- **slug**: `crypto-lab-time-trust`
- **repo**: https://github.com/systemslibrarian/crypto-lab-time-trust
- **live**: https://systemslibrarian.github.io/crypto-lab-time-trust/
- **commit_sha**: `d53aa6b51233572dfaf4a2d0b19fa3da9e22a304` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #0891b2
- **MISSING FIELDS**: verification

**Name (H1)**: Time Trust  — _read from index.html_

**Subtitle**: Clock-dependent security · RFC 5280 · RFC 7519 · RFC 6238  — _read from index.html_

**Description**: One clock slider drives real signature and MAC verification across six panels, so you can watch a mathematically valid result attached to a wrong security decision — because the clock lied.  — _read from index.html_

**Why it matters**: Certificates, tokens and one-time codes can depend on the verifier’s clock. The signed credentials in this lab authenticate their contents. The simulated local clock is a separate input, so it can change an expiry decision while the signature remains valid.  — _read from index.html_

**Card copy**: Move a simulated clock and watch certificate expiry, JWT expiry and the TOTP code window change. New submissions use the current clock; earlier results keep the clock used for their verdict.

**Chips**: Ed25519 · X.509 · JWT · TOTP

**Implements**: Ed25519 `src/crypto/ed25519.ts:9`, HMAC `src/crypto/hmac.ts:10`, HOTP `src/otp/hotp.ts:28`, TOTP `src/otp/totp.ts:14`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Kerberos `src/replay/replay.ts:2`, SHA-1 `src/ui/totpPanel.ts:4`, SHA-256 `src/jwt/jwt.ts:2`

**References**: Kerberos, SHA-1, SHA-256, SHA-512

**Standards body**: IETF

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1145/358722.358740` — first seen README.md:131 (2×)
- `10.14722/ndss.2016.23090` — first seen README.md:132 (2×)
- `10.14722/ndss.2018.23231` — first seen README.md:133 (2×)
- `10.17487/RFC4226` — first seen README.md:130 (2×)
- `10.17487/RFC5280` — first seen README.md:128 (2×)
- `10.17487/RFC6238` — first seen README.md:126 (2×)
- `10.17487/RFC7519` — first seen README.md:129 (2×)
- `10.17487/RFC8915` — first seen README.md:127 (2×)
- `doi.org/10.1145/358722.358740` — first seen README.md:131 (2×)
- `doi.org/10.14722/ndss.2016.23090` — first seen README.md:132 (2×)
- `doi.org/10.14722/ndss.2018.23231` — first seen README.md:133 (2×)
- `doi.org/10.17487/RFC4226` — first seen README.md:130 (2×)
- `doi.org/10.17487/RFC5280` — first seen README.md:128 (3×)
- `doi.org/10.17487/RFC6238` — first seen README.md:126 (3×)
- `doi.org/10.17487/RFC7519` — first seen README.md:129 (3×)
- `doi.org/10.17487/RFC8915` — first seen README.md:127 (2×)
- `RFC 10049` — first seen README.md:84 (2×)
- `RFC 2104` — first seen README.md:20 (2×)
- `RFC 2202` — first seen README.md:101 (1×)
- `RFC 4120` — first seen README.md:35 (6×)
- `RFC 4226` — first seen README.md:21 (9×)
- `RFC 4231` — first seen README.md:100 (3×)
- `RFC 4648` — first seen src/core/bytes.ts:38 (1×)
- `RFC 5280` — first seen README.md:3 (12×)
- `RFC 6238` — first seen README.md:3 (17×)
- `RFC 7515` — first seen README.md:104 (2×)
- `RFC 7519` — first seen README.md:3 (13×)
- `RFC 8032` — first seen README.md:19 (4×)
- `RFC 8915` — first seen README.md:84 (4×)
- `rfc10049` — first seen README.md:84 (2×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Not production crypto — a teaching demo. Keys and secrets are generated fresh in your browser each visit and never leave it. What this does not prove: that any specific real system is vulnerable, or that better cryptography would fix it — the whole point is that it wouldn't.
- _(scope-note, index.html)_ The panel checks the Ed25519 signature and validity dates of one self-signed certificate. Full path validation adds issuer and trust checks. See PKI Chain for a separate classroom model of path and policy checks.
- _(scope-note, index.html)_ This demo is not an NTP or Roughtime implementation — those are named and linked, not built. The takeaway is diagnostic: better timekeeping narrows the honest-drift failures and hardens against network spoofing, but the moment time becomes attacker-chosen, the failure is architectural, not cryptographic.

**README — What Can Go Wrong**:

```text
These are the failures the lab *demonstrates*, each against the real primitive:

- **Rolled-back clock resurrects expired credentials.** An attacker who sets the verifier's clock (NTP spoofing, hypervisor control, a root shell) turns "expired" into "valid" — the MAC/signature never stopped being valid, so nothing flags it.
- **Skew splits a distributed system's mind.** The same token is accepted and rejected simultaneously by machines that disagree about the time; a "revoke in 5 minutes" happens at different real moments on every node.
- **Widening the skew tolerance widens the replay window.** The band that absorbs clock drift is the same band an intercepted code or request can be replayed within.
- **Per-server replay caches don't compose.** A request one server has already seen replays cleanly through another that never saw it and whose clock still calls it fresh.

**Precision note (what is and isn't claimed).** The consequences above are about **bypassing time-based acceptance** — using still-valid authenticators outside their intended window. This lab does **not** show, and time manipulation does not grant: recovery of any signing key, recovery of the HMAC/TOTP secret, or forging a signature over new content. Attacking the *math* (the "flip a bit" toggle) is caught instantly; the clock attacks are dangerous precisely because they require no such forgery.
```

**Claims tested** (e2e/claims.spec.ts, 29 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:27
    - :27 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toHaveText` expected `''` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `toContainText` expected `'accept band'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `toContainText` expected `'Verdict:'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:36
    - :36 `toContainText` expected `'Verdict:'` _(literal)_
- `the closing lesson distinguishes plain NTP, NTS, and local-clock compromise` — e2e/claims.spec.ts:44
    - :47 `toContainText` expected `'Plain NTP does not authenticate its packets'` _(literal)_
    - :48 `toContainText` expected `'Network Time Security (NTS, RFC 8915)'` _(literal)_
    - :49 `toContainText` expected `'TLS key establishment and AEAD protection'` _(literal)_
    - :50 `toContainText` expected _no expected value_ _(none)_
- `the classroom certificate is self-issued and its signature verifies` — e2e/claims.spec.ts:55
    - :60 `toBe` expected `cert.subject` _(expression)_
    - :61 `toBe` expected `true` _(expression)_
- `the closing comparison scrolls at 320px and labels historical delivery time` — e2e/claims.spec.ts:64
    - :70 `expect` expected _no expected value_ _(none)_
    - :71 `toBe` expected `true` _(expression)_
    - :72 `toBe` expected `320` _(literal)_
    - :73 `toBeVisible` expected _no expected value_ _(none)_
    - :78 `toHaveText` expected `previous` _(expression)_
    - :79 `toContainText` expected `'EXPIRED'` _(literal)_
    - :85 `toEqual` expected `[]` _(expression)_
- `the clock readout, the slider and every panel agree about "now"` — e2e/claims.spec.ts:119
    - :131 `toBe` expected `nowMs` _(expression)_
    - :136 `toBe` expected `nowMs` _(expression)_
    - :138 `toBe` expected `nowMs` _(expression)_
- `certificate verdict follows the page-computed clock/notAfter comparison` — e2e/claims.spec.ts:144
    - :151 `expect` expected _no expected value_ _(none)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :165 `toBe` expected `expected` _(expression)_
    - :167 `expect` expected _no expected value_ _(none)_
    - :169 `toMatch` expected `nowMs < notBefore ? /NOT YET VALID/ : /EXPIRED/` _(expression)_
    - :171 `expect` expected _no expected value_ _(none)_
- `parse and signature stages are byte-identical across clock positions; only the date compare moves` — e2e/claims.spec.ts:176
    - :186 `toBe` expected `p0` _(expression)_
    - :187 `toBe` expected `s0` _(expression)_
    - :188 `toBe` expected `d0` _(expression)_
    - :189 `expect` expected _no expected value_ _(none)_
    - :190 `expect` expected _no expected value_ _(none)_
- `flipping one signature bit fails the signature check and names it as the cause` — e2e/claims.spec.ts:193
    - :200 `toContainText` expected `'INVALID'` _(literal)_
    - :201 `toBe` expected `'REJECT'` _(literal)_
    - :203 `toContainText` expected `'Ed25519 signature'` _(literal)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `toContainText` expected `'tampered (1 bit flipped)'` _(literal)_
    - :210 `toContainText` expected `'INVALID'` _(literal)_
- `the verification counter never counts tampered runs as VALID ones` — e2e/claims.spec.ts:213
    - :221 `expect` expected _no expected value_ _(none)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :230 `toContainText` expected `'tampered'` _(literal)_
    - :236 `toBe` expected `before + 1` _(expression)_
- `JWT split-brain: the headline and the two server cards report the same run` — e2e/claims.spec.ts:241
    - :246 `toContainText` expected `'SPLIT-BRAIN'` _(literal)_
    - :254 `toBe` expected `rsV` _(expression)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :259 `toBe` expected `authV` _(expression)_
    - :260 `toBe` expected `rsV` _(expression)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :268 `toMatch` expected `/skewed clock says (ACCEPT|REJECT)/` _(regex)_
    - :273 `toBe` expected `90` _(literal)_
- `JWT: the exp check names itself when it fails, and leeway closes the split` — e2e/claims.spec.ts:276
    - :281 `toContainText` expected `'SPLIT-BRAIN'` _(literal)_
    - :287 `toContainText` expected `'exp (RFC 7519 §4.1.4)'` _(literal)_
    - :288 `toContainText` expected `'FAIL'` _(literal)_
    - :293 `toContainText` expected `'Both servers agree'` _(literal)_
    - :296 `toBe` expected `agreed` _(expression)_
    - :297 `toBe` expected `agreed` _(expression)_
- `JWT: the split-brain control disables at zero skew and comes back` — e2e/claims.spec.ts:300
    - :304 `toBeEnabled` expected _no expected value_ _(none)_
    - :306 `toBeDisabled` expected _no expected value_ _(none)_
    - :307 `toContainText` expected `'with equal clocks the servers can never disagree'` _(literal)_
    - :309 `toBeEnabled` expected _no expected value_ _(none)_
- `TOTP acceptance band: the strip and the band summary count the same windows` — e2e/claims.spec.ts:314
    - :321 `expect` expected _no expected value_ _(none)_
    - :327 `toBe` expected `windows` _(expression)_
    - :328 `toBe` expected `2 * Number(tol) + 1` _(expression)_
    - :329 `toBe` expected `windows * 30` _(expression)_
    - :330 `toHaveClass` expected `/in-band/` _(regex)_
- `TOTP: a wrong code fails and says why` — e2e/claims.spec.ts:334
    - :340 `toContainText` expected `'no HOTP match in the checked band'` _(literal)_
    - :341 `toBe` expected `'REJECT'` _(literal)_
- `TOTP: with the RFC 6238 §5.2 used-code record ON, the replay is caught and named` — e2e/claims.spec.ts:344
    - :347 `toBeChecked` expected _no expected value_ _(none)_
    - :350 `toContainText` expected `'First use of this code inside the band'` _(literal)_
    - :353 `toContainText` expected `'Replay caught'` _(literal)_
    - :354 `toContainText` expected `'one-time-use record: ALREADY USED'` _(literal)_
    - :355 `toBe` expected `'REJECT'` _(literal)_
    - :357 `toContainText` expected `'HOTP match'` _(literal)_
- `TOTP: with the used-code record OFF, a real HMAC match lets the replay through and the page calls it WRONG` — e2e/claims.spec.ts:360
    - :366 `toContainText` expected `'HOTP match'` _(literal)_
    - :369 `toContainText` expected `'this exact code was already used once'` _(literal)_
    - :370 `toContainText` expected `'RFC 6238 §5.2'` _(literal)_
    - :371 `toBe` expected `'ACCEPT'` _(literal)_
    - :372 `toBeVisible` expected _no expected value_ _(none)_
- `a TOTP verdict does not outlive the verifier state it was computed from` — e2e/claims.spec.ts:375
    - :383 `toContainText` expected `'First use of this code inside the band'` _(literal)_
    - :390 `toBeVisible` expected _no expected value_ _(none)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :394 `toContainText` expected `'T=${counter};'` _(expression)_
    - :399 `toContainText` expected `'Verdict:'` _(literal)_
    - :401 `toBeVisible` expected _no expected value_ _(none)_
- `signed URL: the client clock changes nothing, the server clock resurrects the dead link` — e2e/claims.spec.ts:406
    - :412 `toContainText` expected `'Verdict: REJECT'` _(literal)_
    - :415 `toContainText` expected `'not expired (server clock)'` _(literal)_
    - :419 `toContainText` expected `'still fresh'` _(literal)_
    - :420 `toBe` expected `expiredBlock` _(expression)_
    - :424 `toContainText` expected `'Verdict: ACCEPT'` _(literal)_
    - :425 `toContainText` expected `'Rolling the SERVER clock back resurrected it'` _(literal)_
    - :426 `toContainText` expected `'HMAC-SHA-256 over method + path + expires: VALID'` _(literal)_
    - :432 `expect` expected _no expected value_ _(none)_
    - :433 `expect` expected _no expected value_ _(none)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :437 `expect` expected _no expected value_ _(none)_
- `replay across skewed clocks: three servers, three distinct reasons, status line agreeing with each` — e2e/claims.spec.ts:442
    - :446 `toContainText` expected `'T+4m'` _(literal)_
    - :452 `toContainText` expected `'Replay to server ${name}:'` _(expression)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :461 `toBe` expected `'ACCEPT'` _(literal)_
    - :462 `expect` expected _no expected value_ _(none)_
    - :463 `toMatch` expected `/WRONG — this is a replay, \d+ s after the original/` _(regex)_
    - :466 `toBe` expected `'REJECT'` _(literal)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :468 `expect` expected _no expected value_ _(none)_
    - :471 `toBe` expected `'REJECT'` _(literal)_
    - :472 `expect` expected _no expected value_ _(none)_
    - :476 `expect` expected _no expected value_ _(none)_
- `a server never reports an authenticator unseen while showing it in its own cache` — e2e/claims.spec.ts:480
    - :484 `toContainText` expected `'replay cache: 1 entr'` _(literal)_
    - :491 `toContainText` expected `'Verdict: REJECT'` _(literal)_
    - :493 `toMatch` expected `/replay cache: 1 entr/` _(regex)_
    - :494 `expect` expected _no expected value_ _(none)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :498 `expect` expected _no expected value_ _(none)_
- `nodes: the verification counter matches the rows it summarises` — e2e/claims.spec.ts:503
    - :508 `toHaveCount` expected `3` _(literal)_
    - :519 `toBe` expected `before + 1 + (await rows.count())` _(expression)_
    - :521 `toBe` expected `after + 1 + (await rows.count())` _(expression)_
    - :525 `toHaveLength` expected `3` _(literal)_
    - :526 `toBe` expected `true` _(expression)_
    - :527 `toContainText` expected `'every single one VALID'` _(literal)_
    - :528 `toContainText` expected `'unexpected'` _(literal)_
- `nodes: each row verdict follows the local clock vs exp the row itself printed` — e2e/claims.spec.ts:531
    - :548 `toBe` expected `expected` _(expression)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :553 `expect` expected _no expected value_ _(none)_
    - :556 `toContainText` expected `'token now disagrees across nodes'` _(literal)_
    - :559 `toBe` expected `3` _(literal)_
    - :560 `toBe` expected `verdicts.filter((v) => v === 'ACCEPT').length` _(expression)_
- `the guided tour advances and exits without leaving controls dead` — e2e/claims.spec.ts:565
    - :569 `toBeHidden` expected _no expected value_ _(none)_
    - :572 `toBeVisible` expected _no expected value_ _(none)_
    - :573 `toContainText` expected `'TOUR — STEP 1 OF 4'` _(literal)_
    - :576 `toContainText` expected `'TOUR — STEP 2 OF 4'` _(literal)_
    - :578 `toBeHidden` expected _no expected value_ _(none)_
    - :582 `toContainText` expected `'T+0s'` _(literal)_
    - :584 `toContainText` expected `'TOUR — STEP 1 OF 4'` _(literal)_
- `crossing a threshold is announced on the event rail` — e2e/claims.spec.ts:587
    - :591 `toContainText` expected `'crossed into "expired"'` _(literal)_
    - :593 `toContainText` expected `'crossed into "valid"'` _(literal)_
- `nothing carrying the hidden attribute is still painted` — e2e/claims.spec.ts:596
    - :604 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1872 bytes)
- `scripts/challenge-mutations.mjs` (1408 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 16063 bytes):

```markdown
**Clock-dependent security · RFC 5280 · RFC 7519 · RFC 6238**

Real signature and MAC verification alongside a simulated clock. Time-based decisions inherit the verifier’s local clock.

🔗 **Live demo:** https://systemslibrarian.github.io/crypto-lab-time-trust/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-time-trust/blob/HEAD/README.md

---

## Nonce Collision

- **slug**: `crypto-lab-nonce-collision`
- **repo**: https://github.com/systemslibrarian/crypto-lab-nonce-collision
- **live**: https://systemslibrarian.github.io/crypto-lab-nonce-collision/
- **commit_sha**: `88fd663286b90b37a6cadfc7ede4dc087c60dc32` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #b91c1c
- **MISSING FIELDS**: verification

**Name (H1)**: Nonce Collision  — _read from index.html_

**Subtitle**: Mode-specific IV/nonce rules · NIST SP 800-38A/38D · RFC 8439  — _read from index.html_

**Description**: Reuse a counter block or nonce in AES-CTR, AES-GCM, and ChaCha20-Poly1305; reuse a CBC IV and then try a distinct but predictable one. Compare the different results against real encryption.  — _read from index.html_

**Why it matters**: Public IVs and nonces are easy to get wrong. Stream and AEAD modes need unique counters or nonces under a key. CBC needs an unpredictable IV when an attacker can choose plaintext. Here you can see each condition fail.  — _read from index.html_

**Card copy**: Reuse a nonce in AES-CTR, AES-GCM and ChaCha20-Poly1305 and see keystream reuse and authenticated-mode forgery under each construction's stated condition. Then write and measure a Python AES-CTR distinguisher in the Challenge; a distinct-nonce control stays near chance.

**Chips**: AES-GCM · ChaCha20-Poly1305 · Forbidden Attack · Crib Dragging

**Implements**: AES `src/crypto/aes.ts:78`, AES-CBC `src/crypto/aes.ts:94`, AES-CTR `src/crypto/aes.ts:78`, AES-GCM `src/crypto/aes.ts:157`, ChaCha20 `src/crypto/chacha20.ts:44`, ChaCha20-Poly1305 `src/crypto/aead.ts:70`, GHASH `src/crypto/aes.ts:204`, Poly1305 `src/crypto/aead.ts:48`

**Attacks shown**: Birthday bound `README.md:29`, Chosen-plaintext attack `src/main.ts:391`, IV reuse `README.md:13`, Key recovery `src/crypto/aead.ts:96`, Nonce reuse `src/crypto/aes.ts:263`

**References**: AES-SIV

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-31517-1_7` — first seen README.md:103 (2×)
- `10.1007/978-3-540-30556-9_27` — first seen README.md:102 (2×)
- `10.1109/SFCS.1997.646128` — first seen README.md:100 (3×)
- `10.1145/1180405.1180435` — first seen README.md:95 (2×)
- `10.1145/3133956.3134027` — first seen README.md:105 (2×)
- `10.1145/3460120.3484814` — first seen README.md:99 (2×)
- `10.17487/rfc8439` — first seen README.md:98 (2×)
- `10.17487/rfc8452` — first seen README.md:106 (2×)
- `10.5220/0002104100990109` — first seen README.md:101 (2×)
- `10.6028/nist.sp.800-38a` — first seen README.md:94 (3×)
- `10.6028/nist.sp.800-38d` — first seen README.md:96 (2×)
- `doi.org/10.1007/978-3-319-31517-1_7` — first seen README.md:103 (2×)
- `doi.org/10.1007/978-3-540-30556-9_27` — first seen README.md:102 (2×)
- `doi.org/10.1109/SFCS.1997.646128` — first seen README.md:100 (2×)
- `doi.org/10.1145/1180405.1180435` — first seen README.md:95 (2×)
- `doi.org/10.1145/3133956.3134027` — first seen README.md:105 (2×)
- `doi.org/10.1145/3460120.3484814` — first seen README.md:99 (2×)
- `doi.org/10.17487/rfc8439` — first seen README.md:98 (2×)
- `doi.org/10.17487/rfc8452` — first seen README.md:106 (2×)
- `doi.org/10.5220/0002104100990109` — first seen README.md:101 (2×)
- `doi.org/10.6028/nist.sp.800-38a` — first seen README.md:94 (2×)
- `doi.org/10.6028/nist.sp.800-38d` — first seen README.md:96 (2×)
- `eprint.iacr.org/2024/1111` — first seen README.md:104 (2×)
- `NIST IR 8459` — first seen README.md:58 (2×)
- `NIST SP 800-38A` — first seen README.md:3 (9×)
- `NIST SP 800-38D` — first seen README.md:18 (4×)
- `RFC 8439` — first seen README.md:3 (29×)
- `RFC 8452` — first seen README.md:32 (7×)
- `rfc8439` — first seen index.html:383 (1×)
- `rfc8452` — first seen index.html:442 (1×)
- `SP 800-38A` — first seen README.md:58 (9×)
- `SP 800-38D` — first seen README.md:31 (10×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ TEACHING DEMO — NOT PRODUCTION Every cipher operation on this page is real: AES runs in your browser's WebCrypto engine; ChaCha20 and Poly1305 are hand-rolled to the RFC 8439 test vectors so their internals are inspectable. The attacks recover real keys from real ciphertexts and are accepted by the real verifiers. It is still a teaching demo — keys live only in memory for the session, and nothing here is hardened for production use.

**README — What Can Go Wrong**:

```text
The failures this lab *causes on purpose*:

- **Keystream reuse (CTR, ChaCha20).** `C₁ ⊕ C₂ = P₁ ⊕ P₂` over the overlapping bytes; knowing or guessing bytes of one plaintext recovers the corresponding bytes of the other. No integrity claim exists to lose.
- **GHASH authentication-key recovery (GCM).** Two ciphertexts under one nonce → the forbidden attack solves for `H = E_K(0¹²⁸)` → existential forgery. **Authentication-key recovery, not AES-key recovery.**
- **Poly1305 one-time-key recovery (ChaCha20-Poly1305).** The reused nonce fixes `(r, s)`; messages under it reveal `(r, s)` → forgery for that nonce. **The ChaCha20 key is not recovered.**
- **CBC IV reuse.** Reusing an IV makes CBC deterministic on shared prefixes: equal leading plaintext blocks produce equal leading ciphertext blocks. It is a pattern leak, not keystream collapse.
- **CBC predictable but distinct IVs.** If an attacker can choose a plaintext after seeing the next IV, the first plaintext block can compensate for the IV difference and yield the same first ciphertext block as a known encryption. This controlled chosen-plaintext result is not unknown-plaintext recovery or a padding-oracle attack. A new random IV drawn after plaintext commitment prevents this specific compensation, but CBC by itself does not authenticate messages.

NIST [SP 800-38A §5.3 and Appendix C](https://csrc.nist.gov/pubs/sp/800/38/a/final) specify CBC IV unpredictability and `C₁ = Eₖ(P₁ ⊕ IV)`. [NIST IR 8459 §4.1 (September 2024)](https://csrc.nist.gov/pubs/ir/8459/final) discusses predictable CBC IVs, including the historical BEAST attack context. The CBC review also draws on Khan and Cox, *Hacking Cryptography* (2025), §10.1.3; the linked NIST publications provide the public primary references.
```

**Claims tested** (e2e/claims.spec.ts, 4 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:26
    - :26 `toHaveAttribute` expected `'data-state', 'complete'` _(expression)_
- `known restarted-counter solution realizes the independently derived outcome in both worlds` — e2e/claims.spec.ts:29
    - :37 `toHaveText` expected `'10'` _(literal)_
    - :38 `toHaveAttribute` expected `'data-value', '1'` _(expression)_
    - :39 `toContainText` expected `'1 − 2⁻¹²⁹'` _(literal)_
- `constant-guess negative control measures the fair-bit chance baseline` — e2e/claims.spec.ts:43
    - :48 `toHaveText` expected `'10'` _(literal)_
    - :49 `toHaveText` expected `'10'` _(literal)_
    - :50 `toHaveText` expected `'10'` _(literal)_
    - :51 `toHaveAttribute` expected `'data-value', '0'` _(expression)_
- `repaired construction makes the named two-query strategy fail in the real world` — e2e/claims.spec.ts:54
    - :61 `toHaveText` expected `'0'` _(literal)_
    - :62 `toHaveAttribute` expected `'data-value', '-1'` _(expression)_
    - :63 `toContainText` expected `'1/2 − 2⁻¹²⁹'` _(literal)_

**Mutation records** (2 file(s)):

- `docs/evidence/student-challenge-mutations.json` (29137 bytes)
- `evidence/student-challenge-mutations.json` (28897 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25394 bytes):

```markdown
**Mode-specific IV/nonce requirements · NIST SP 800-38A/38D · RFC 8439**

Reuse one nonce under one key across AES-CTR, AES-GCM, ChaCha20-Poly1305, and AES-CBC, and watch each construction break in its own way — recovering plaintext, forging tags, or leaking prefixes against the *real* primitives. The point of the lab is the precision: the consequence is construction-specific, and none of them fails gracefully.

> **Not production crypto — a teaching demo.** Every operation is real (AES via WebCrypto; ChaCha20 and Poly1305 hand-rolled to the RFC 8439 vectors), but keys live only in memory for the session and nothing here is hardened for production.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-nonce-collision/blob/HEAD/README.md

---

## Power Trace

- **slug**: `crypto-lab-power-trace`
- **repo**: https://github.com/systemslibrarian/crypto-lab-power-trace
- **live**: https://systemslibrarian.github.io/crypto-lab-power-trace/
- **commit_sha**: `6e8b0347fded339f4c6b7468a90528575f6859fa` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #ca8a04
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Power Trace  — _read from src/ui/ui.ts_

**Subtitle**: SPA · DPA · CPA · masking countermeasures  — _read from src/ui/ui.ts_

**Description**: Correlate a Hamming-weight model against simulated traces from real AES-128 intermediate values, and watch one key-byte guess spike out of 256 as the trace count climbs.  — _read from src/ui/ui.ts_

**Why it matters**: Constant-time execution alone cannot prevent power or EM leakage. The simulated AES traces model data-dependent power without modeling timing. The separate modular exponentiation exhibit draws differences in the operation sequence.  — _read from src/ui/ui.ts_

**Card copy**: Recover an AES-128 key byte from simulated power traces. Correlation and differential power analysis use real statistics on modeled leakage; the JavaScript AES is not constant-time. An idealized AES table cache-line observation leaves 16 candidates without measuring browser hardware leakage.

**Chips**: CPA · DPA · AES-128 · Hamming Weight

**Implements**: AES `src/aes/aes.ts:123`

**Attacks shown**: Key recovery `src/ui/ui.ts:305`, Known-plaintext attack `src/ui/cache.ts:59`, Power analysis `src/attack/dpa.ts:112`

**References**: ML-DSA, RSA

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11605805_1` — first seen README.md:297 (2×)
- `10.1007/3-540-44499-8_19` — first seen README.md:295 (2×)
- `10.1007/3-540-44499-8_20` — first seen README.md:293 (2×)
- `10.1007/978-3-540-28632-5_2` — first seen README.md:292 (2×)
- `10.1007/978-3-540-45146-4_27` — first seen README.md:294 (2×)
- `10.1007/978-3-642-34961-4_44` — first seen README.md:296 (2×)
- `10.1007/s13389-011-0006-y` — first seen README.md:291 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:290 (2×)
- `ASIACRYPT 2012` — first seen README.md:296 (2×)
- `CHES 2000` — first seen README.md:293 (4×)
- `CHES 2004` — first seen README.md:265 (3×)
- `CRYPTO 1999` — first seen README.md:264 (1×)
- `CRYPTO 2003` — first seen README.md:294 (2×)
- `doi.org/10.1007/11605805_1` — first seen README.md:297 (2×)
- `doi.org/10.1007/3-540-44499-8_19` — first seen README.md:295 (2×)
- `doi.org/10.1007/3-540-44499-8_20` — first seen README.md:293 (2×)
- `doi.org/10.1007/978-3-540-28632-5_2` — first seen README.md:292 (3×)
- `doi.org/10.1007/978-3-540-45146-4_27` — first seen README.md:294 (3×)
- `doi.org/10.1007/978-3-642-34961-4_44` — first seen README.md:296 (2×)
- `doi.org/10.1007/s13389-011-0006-y` — first seen README.md:291 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:187 (4×)
- `ePrint 2005/271` — first seen README.md:261 (1×)
- `ePrint 2026/2658` — first seen README.md:280 (1×)
- `eprint.iacr.org/2005/271` — first seen README.md:179 (3×)
- `eprint.iacr.org/2026/2658` — first seen README.md:280 (1×)
- `FIPS 140-3` — first seen README.md:197 (1×)
- `FIPS 197` — first seen README.md:187 (7×)
- `RFC 8017` — first seen README.md:48 (2×)
- `rfc8017` — first seen README.md:48 (1×)

**README — What Can Go Wrong**:

```text
The honest scope, stated plainly:

- **The traces are simulated.** They come from the cipher's real intermediates plus Gaussian
  noise — not from an oscilloscope. Real silicon leaks a noisier, more complex function; the
  exact noise characteristics do **not** transfer.
- **The JavaScript AES is not a constant-time implementation.** It uses secret-dependent
  S-box lookups in the round function and key schedule, and a secret-dependent branch
  in the GF multiplication used by MixColumns. Passing AES known-answer tests checks
  functional output, not timing behavior. No timing measurements or hardware leakage
  assessment are provided; no practical timing exploit is asserted. See
  [BearSSL’s constant-time explanation](https://www.bearssl.org/constanttime.html)
  for why secret-dependent memory accesses and conditional jumps matter.
- **The cache-line observation is idealized.** It models an old-style 32-bit-entry T-table
  with 64-byte lines and perfect observation of a single lookup, not the one-byte S-box's
  actual JavaScript memory layout. The all-lines access pattern is a conceptual control,
  not production code or a claim that this toy makes AES constant-time. The original
  [AES cache-attack research](https://eprint.iacr.org/2005/271) and
  [NIST's AES implementation-security review (2022)](https://www.nist.gov/news-events/news/2022/12/announcement-proposal-update-fips-197-advanced-encryption-standard)
  describe why such channels deserve attention in real implementations.
- **Model and measurements:** correlation can also be calculated on measured traces. Whether
  Hamming weight models a real device and how many traces are needed depend on that device
  and the capture setup. The displayed trace counts apply to this simulation.
- **The configured target** is byte 0 of the AES-128 cipher key. The cipher key supplies
  the initial AddRoundKey before the first SubBytes. The first numbered round uses the
  next expanded words. See [FIPS 197-upd1 §§5.1–5.2](https://doi.org/10.6028/NIST.FIPS.197-upd1).
- **The masking panel reports one simulated first-order trial.** It does **not** prove masking is secure:
  second-order attacks combine two sample points and can defeat it. That attack is named,
  not built.
- **Out of scope by design:** higher-order DPA, template attacks, hardware
  trace acquisition, and PQC power analysis.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (20406 bytes)
- `scripts/challenge-mutations.mjs` (12498 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24316 bytes):

```markdown
**Recover an AES-128 key byte from simulated power traces.** A timing attack measures
how long the secret took; a power attack measures data-dependent electrical activity.
The teaching model assumes constant-time execution while allowing power to depend on
intermediate values: constant-time software can still leak through power or EM.
This assumption is about the model, not a guarantee about the JavaScript AES below.

> **Not production crypto — a teaching demo.** The AES-128 and the statistics are real; the
> power traces are **simulated** from the cipher's real intermediate values. See
> [What Can Go Wrong](#what-can-go-wrong) and the in-page honesty panel for exactly what is
> real, what is modelled, and what this does **not** prove.
```

Full README: https://github.com/systemslibrarian/crypto-lab-power-trace/blob/HEAD/README.md

---

## Protocol Checker

- **slug**: `crypto-lab-protocol-checker`
- **repo**: https://github.com/systemslibrarian/crypto-lab-protocol-checker
- **live**: https://systemslibrarian.github.io/crypto-lab-protocol-checker/
- **commit_sha**: `0e185adcf31c427317c4f9471bfb14c41ef054ed` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #2dd4bf
- **MISSING FIELDS**: verification

**Name (H1)**: Protocol Checker  — _read from src/ui.ts_

**Subtitle**: Dolev-Yao symbolic analysis · automated attack discovery  — _read from src/ui.ts_

**Description**: Choose a protocol preset and check its secrecy goal. The checker can find a trace that reaches the goal, exhaust the configured model, or stop at the state cap with cases still unexplored.  — _read from src/ui.ts_

**Why it matters**: Lowe published the flaw in Needham–Schroeder in 1995. His 1996 follow-up used FDR to analyze the protocol and its repair.  — _read from src/ui.ts_

**Card copy**: Check whether a protocol keeps a secret, in a finite symbolic model: compare Needham–Schroeder before and after Lowe's repair. The search may find an attack trace, exhaust the model, or stop inconclusively at the state cap.

**Chips**: Dolev-Yao · Symbolic Model · Needham-Schroeder · Unification

**Implements**: N/A

**Attacks shown**: Man-in-the-middle `src/ui.ts:57`

**Comment-only (named in code comments, not executed)**: Kerberos `src/ui.ts:261`, Pairing `src/symbolic/terms.ts:5`

**References**: Diffie-Hellman, Kerberos, TLS 1.3

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/3-540-61042-1_43` — first seen README.md:128 (2×)
- `10.1007/978-3-540-24597-1_1` — first seen README.md:132 (2×)
- `10.1007/bf00124891` — first seen README.md:130 (2×)
- `10.1016/0020-0190(95` — first seen README.md:127 (2×)
- `10.1109/risp.1994.296587` — first seen README.md:129 (2×)
- `10.1109/tit.1983.1056650` — first seen README.md:126 (2×)
- `10.1145/359657.359659` — first seen README.md:125 (2×)
- `10.1145/501983.502007` — first seen README.md:131 (2×)
- `doi.org/10.1007/3-540-61042-1_43` — first seen README.md:49 (5×)
- `doi.org/10.1007/978-3-540-24597-1_1` — first seen README.md:132 (2×)
- `doi.org/10.1007/bf00124891` — first seen README.md:130 (2×)
- `doi.org/10.1016/0020-0190(95` — first seen README.md:30 (7×)
- `doi.org/10.1109/risp.1994.296587` — first seen README.md:129 (2×)
- `doi.org/10.1109/tit.1983.1056650` — first seen README.md:126 (2×)
- `doi.org/10.1145/359657.359659` — first seen README.md:125 (3×)
- `doi.org/10.1145/501983.502007` — first seen README.md:131 (2×)
- `rfc8446` — first seen README.md:17 (1×)

**README — What Can Go Wrong**:

```text
The model is an abstraction, and its limits are the point of the lab:

- **Perfect cryptography.** Encryption is opaque — no key recovery, no algebraic leakage, no side channels, no timing, no implementation bugs. Every attack in [timing-oracle](https://systemslibrarian.github.io/crypto-lab-timing-oracle/), [power-trace](https://systemslibrarian.github.io/crypto-lab-power-trace/), [kem-trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/), and [padding-oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/) is invisible to this checker.
- **Bounded search.** The preset fixes a finite session model, and a separate state cap limits its exploration. Check whether the frontier emptied before interpreting the absence of a witness.
- **One equation only.** The single algebraic property modelled is `g^ab = g^ba` (a canonical unordered DH key). No XOR, no partial-DH unification, no broader equational theory.
- **Not provable security.** This checker draws conclusions within its finite symbolic model. Tamarin can prove properties for unbounded sessions in a specified symbolic model when its proof search succeeds. CryptoVerif reasons about computational security under stated primitive assumptions.
```

**Claims tested** (e2e/claims.spec.ts, 27 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:76
    - :76 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:120
    - :120 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:128
    - :128 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:135
    - :135 `toContainText` expected `'attacker'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:145
    - :145 `toHaveClass` expected `/indicator--idle/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:152
    - :152 `toHaveClass` expected `/indicator--idle/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:168
    - :168 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:172
    - :172 `toEqual` expected `[]` _(expression)_
- `the idle checker claims nothing until it is run` — e2e/claims.spec.ts:175
    - :176 `toContainText` expected _no expected value_ _(none)_
    - :179 `toHaveClass` expected `/indicator--idle/` _(regex)_
    - :180 `toContainText` expected `'Not run yet'` _(literal)_
    - :181 `toContainText` expected `'Idle.'` _(literal)_
    - :182 `toHaveCount` expected `0` _(literal)_
    - :183 `toHaveCount` expected `0` _(literal)_
    - :184 `toHaveCount` expected `0` _(literal)_
    - :185 `toHaveCount` expected `0` _(literal)_
    - :189 `toHaveText` expected `'Protocol under test: Needham-Schroeder Public Key'` _(literal)_
    - :190 `toHaveCount` expected `3` _(literal)_
    - :191 `toHaveCount` expected `1` _(literal)_
    - :192 `toBeEnabled` expected _no expected value_ _(none)_
    - :195 `toContainText` expected `'the full trace stays visible'` _(literal)_
    - :196 `toContainText` expected `'Stepping highlights the current message'` _(literal)_
    - :198 `toContainText` expected `'can prove a stated property for unbounded sessions in a specified symbolic model'` _(literal)_
    - :199 `toContainText` expected `'can bound an adversary’s success probability under stated assumptions'` _(literal)_
    - :200 `toHaveAttribute` expected _no expected value_ _(none)_
    - :205 `toEqual` expected `[]` _(expression)_
- `Needham–Schroeder shows the scope of the three-message preset` — e2e/claims.spec.ts:208
    - :210 `toContainText` expected `'Public keys are assumed known before this preset starts.'` _(literal)_
    - :211 `toContainText` expected `'messages 3, 6, and 7 of the original seven-message exchange'` _(literal)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :216 `expect` expected _no expected value_ _(none)_
    - :217 `toBeVisible` expected _no expected value_ _(none)_
    - :218 `toContainText` expected `'Not run yet'` _(literal)_
    - :220 `toHaveCount` expected `0` _(literal)_
- `the attack verdict is the verdict the attacker-knowledge panel implies` — e2e/claims.spec.ts:223
    - :234 `toBe` expected `true` _(expression)_
    - :235 `toHaveText` expected `new RegExp(attackReached ? 'ATTACK FOUND' : 'No secrecy witness in this finite model')` _(expression)_
    - :236 `toHaveClass` expected `new RegExp(attackReached ? 'indicator--alarm' : 'indicator--ok')` _(expression)_
    - :240 `toHaveLength` expected `1` _(literal)_
    - :241 `toBe` expected `true` _(expression)_
    - :242 `toEqual` expected `[goal]` _(expression)_
    - :245 `toContainText` expected `'the attacker learns ${goal}'` _(expression)_
- `the leak is a decryption the attacker was entitled to do — the cipher never breaks` — e2e/claims.spec.ts:248
    - :257 `toContainText` expected `'Perfect cryptography assumed'` _(literal)_
    - :258 `toHaveClass` expected `/indicator--(alarm|ok)/` _(regex)_
    - :259 `toContainText` expected `'the workbench does not test a cipher implementation'` _(literal)_
    - :265 `toBe` expected `'DEC'` _(literal)_
    - :266 `toBe` expected `'given'` _(literal)_
    - :267 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :275 `toEqual` expected `['DEC', 'PUB', 'SPLIT', 'given', 'intercept']` _(expression)_
- `the trace is a relay: every message crosses the attacker and one ciphertext is forwarded verbatim` — e2e/claims.spec.ts:278
    - :283 `expect` expected _no expected value_ _(none)_
    - :289 `toBe` expected `true` _(expression)_
    - :290 `toBe` expected `r.to` _(expression)_
    - :299 `toHaveLength` expected `1` _(literal)_
    - :300 `toBe` expected `relays[0].next.to` _(expression)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :311 `toBe` expected `first.body` _(expression)_
    - :312 `toBe` expected `attacker` _(expression)_
    - :313 `toBe` expected `rows[1].to` _(expression)_
    - :314 `toBe` expected `first.to` _(expression)_
    - :319 `toHaveLength` expected `rows.length` _(expression)_
    - :325 `toMatch` expected `expected` _(expression)_
- `the ladder mirrors the trace and names exactly who is deceived` — e2e/claims.spec.ts:329
    - :335 `toEqual` expected `rows` _(expression)_
    - :345 `toHaveLength` expected `3` _(literal)_
    - :348 `toBe` expected `attacker` _(expression)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :350 `toEqual` expected `[]` _(expression)_
    - :353 `toHaveLength` expected `1` _(literal)_
    - :356 `toBe` expected `'actually ${attacker}'` _(expression)_
    - :359 `toHaveText` expected _no expected value_ _(none)_
    - :368 `expect` expected _no expected value_ _(none)_
    - :369 `toBe` expected `true` _(expression)_
    - :370 `toBe` expected _no expected value_ _(none)_
    - :379 `toBe` expected `2` _(literal)_
    - :382 `toBe` expected `withDeceived ? 'right' : 'left'` _(expression)_
- `stepping the trace identifies the current message and grows the knowledge set` — e2e/claims.spec.ts:386
    - :395 `toHaveText` expected `'message ${rows.length} of ${rows.length}'` _(expression)_
    - :396 `toBeDisabled` expected _no expected value_ _(none)_
    - :399 `toHaveText` expected `'start'` _(literal)_
    - :400 `toBeDisabled` expected _no expected value_ _(none)_
    - :401 `toHaveCount` expected `0` _(literal)_
    - :402 `toHaveCount` expected `0` _(literal)_
    - :403 `toHaveCount` expected `0` _(literal)_
    - :408 `expect` expected _no expected value_ _(none)_
    - :409 `toEqual` expected `['PUB', 'given']` _(expression)_
    - :410 `toBe` expected `false` _(expression)_
    - :411 `toHaveText` expected `/Before any message/` _(regex)_
    - :415 `toHaveText` expected `'message ${i + 1} of ${rows.length}'` _(expression)_
    - :416 `toHaveCount` expected `i + 1` _(expression)_
    - :417 `toHaveCount` expected `i + 1` _(expression)_
    - :418 `toHaveCount` expected `1` _(literal)_
    - :419 `toHaveClass` expected `/current/` _(regex)_
    - :421 `toHaveCount` expected `1` _(literal)_
    - :422 `toHaveAttribute` expected `'aria-current', 'step'` _(expression)_
    - :427 `expect` expected _no expected value_ _(none)_
    - :434 `toEqual` expected `atStart.map((f) => f.term).sort()` _(expression)_
    - :435 `toEqual` expected `[]` _(expression)_
    - :436 `toEqual` expected _no expected value_ _(none)_
    - :443 `toBe` expected `i === rows.length - 1` _(expression)_
    - :444 `toBe` expected `true` _(expression)_
    - :446 `toBeDisabled` expected _no expected value_ _(none)_
- `the search counters agree with the trace, the bound, and each other` — e2e/claims.spec.ts:449
    - :454 `expect` expected _no expected value_ _(none)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :457 `toBe` expected `rows.length` _(expression)_
    - :459 `expect` expected _no expected value_ _(none)_
    - :460 `toContainText` expected `'found by enumeration'` _(literal)_
    - :463 `toEqual` expected `[` _(expression)_
    - :474 `toEqual` expected `c` _(expression)_
    - :475 `toEqual` expected `rows` _(expression)_
- `Lowe's fix retracts the verdict, and the re-run derives why the relay fails` — e2e/claims.spec.ts:478
    - :483 `toHaveClass` expected `/indicator--alarm/` _(regex)_
    - :487 `toHaveClass` expected `/indicator--idle/` _(regex)_
    - :488 `toContainText` expected `'Not run yet'` _(literal)_
    - :489 `toContainText` expected `'Idle.'` _(literal)_
    - :490 `toHaveCount` expected `0` _(literal)_
    - :491 `toHaveCount` expected `0` _(literal)_
    - :492 `toHaveCount` expected `0` _(literal)_
    - :493 `toHaveText` expected `'Protocol under test: Needham-Schroeder-Lowe'` _(literal)_
    - :495 `toHaveCount` expected `1` _(literal)_
    - :496 `toContainText` expected `'B}_pkA'` _(literal)_
    - :499 `toHaveClass` expected `/indicator--ok/` _(regex)_
    - :500 `toContainText` expected `'No secrecy witness in this finite model'` _(literal)_
    - :502 `toHaveCount` expected `0` _(literal)_
    - :503 `toHaveCount` expected `0` _(literal)_
    - :504 `toHaveCount` expected `0` _(literal)_
    - :505 `toContainText` expected `'No trace'` _(literal)_
    - :508 `expect` expected _no expected value_ _(none)_
    - :510 `expect` expected _no expected value_ _(none)_
    - :511 `toContainText` expected `'frontier emptied'` _(literal)_
    - :512 `toContainText` expected `'The frontier emptied'` _(literal)_
    - :514 `toContainText` expected `'after ${c.explored.toLocaleString('en-US')} states'` _(expression)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :525 `toBe` expected `attacker` _(expression)_
    - :526 `toBe` expected `attacker` _(expression)_
    - :527 `expect` expected _no expected value_ _(none)_
    - :528 `expect` expected _no expected value_ _(none)_
    - :530 `expect` expected _no expected value_ _(none)_
- `switching protocols clears the verdict, the trace and the fix toggle` — e2e/claims.spec.ts:533
    - :536 `toBeVisible` expected _no expected value_ _(none)_
    - :539 `toHaveClass` expected `/indicator--idle/` _(regex)_
    - :540 `toHaveCount` expected `0` _(literal)_
    - :541 `toHaveCount` expected `0` _(literal)_
    - :542 `toHaveCount` expected `0` _(literal)_
    - :543 `toContainText` expected `'Idle.'` _(literal)_
    - :545 `toBeChecked` expected _no expected value_ _(none)_
    - :546 `toHaveText` expected `'Protocol under test: Naive Diffie-Hellman'` _(literal)_
- `naive Diffie-Hellman: the MITM verdict names the key the attacker owns` — e2e/claims.spec.ts:549
    - :559 `toBe` expected `true` _(expression)_
    - :560 `toHaveClass` expected `/indicator--alarm/` _(regex)_
    - :561 `toContainText` expected `'the attacker learns ${goal}'` _(expression)_
    - :562 `toContainText` expected `'Perfect cryptography assumed'` _(literal)_
    - :570 `expect` expected _no expected value_ _(none)_
    - :571 `toBe` expected `goal` _(expression)_
    - :574 `toHaveLength` expected `1` _(literal)_
    - :578 `expect` expected _no expected value_ _(none)_
    - :579 `toBe` expected `'given'` _(literal)_
    - :580 `toBe` expected `'DEC'` _(literal)_
    - :593 `toEqual` expected `[]` _(expression)_
    - :594 `toBe` expected `false` _(expression)_
    - :596 `toHaveLength` expected `1` _(literal)_
    - :597 `toBe` expected `'actually ${attacker}'` _(expression)_
    - :598 `toBe` expected `idle.name` _(expression)_
- `signed Diffie-Hellman: secure, and the obstacle is the signature it cannot forge` — e2e/claims.spec.ts:601
    - :604 `toContainText` expected `'does not check a peer-authentication goal'` _(literal)_
    - :605 `toContainText` expected `'signatures cover individual shares'` _(literal)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :610 `toHaveCount` expected `2` _(literal)_
    - :613 `toHaveClass` expected `/indicator--ok/` _(regex)_
    - :614 `toContainText` expected `'No secrecy witness in this finite model'` _(literal)_
    - :615 `toHaveCount` expected `0` _(literal)_
    - :616 `toHaveCount` expected `0` _(literal)_
    - :617 `toContainText` expected `'Perfect cryptography assumed'` _(literal)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :621 `toContainText` expected `'frontier emptied'` _(literal)_
    - :625 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :630 `expect` expected _no expected value_ _(none)_
    - :631 `expect` expected _no expected value_ _(none)_
- `the Kerberos entry is link-only, and Run comes back to life when you leave it` — e2e/claims.spec.ts:634
    - :639 `toBeDisabled` expected _no expected value_ _(none)_
    - :640 `toHaveCount` expected `0` _(literal)_
    - :641 `toHaveCount` expected `0` _(literal)_
    - :642 `toContainText` expected `'links to the sibling demo'` _(literal)_
    - :644 `toHaveAttribute` expected `'href', 'https://systemslibrarian.github.io/crypto-lab-kerberos/'` _(expression)_
    - :645 `toHaveText` expected `/Open the Kerberos lab/` _(regex)_
    - :649 `toHaveCount` expected `0` _(literal)_
    - :653 `toBeEnabled` expected _no expected value_ _(none)_
    - :655 `toHaveClass` expected `/indicator--alarm/` _(regex)_
- `every library chip agrees with the verdict the checker produces live` — e2e/claims.spec.ts:658
    - :666 `toHaveLength` expected `5` _(literal)_
    - :668 `toHaveLength` expected `1` _(literal)_
    - :669 `toHaveLength` expected `4` _(literal)_
    - :680 `expect` expected _no expected value_ _(none)_
    - :686 `toBe` expected `found ? '✗ attack found' : '✓ No secrecy witness in this finite model'` _(expression)_
    - :687 `expect` expected _no expected value_ _(none)_
    - :688 `toHaveClass` expected `new RegExp(found ? 'indicator--alarm' : 'indicator--ok')` _(expression)_
    - :689 `toContainText` expected `found ? 'ATTACK FOUND' : 'No secrecy witness in this finite model'` _(expression)_
    - :690 `toBe` expected `found` _(expression)_
- `with the counter animation running` — e2e/claims.spec.ts:699
- `the counter lands on the true state count and then reveals the trace` — e2e/claims.spec.ts:707
    - :713 `toHaveCount` expected `1` _(literal)_
    - :714 `toHaveText` expected `/message (\d+) of \1$/` _(regex)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :721 `toEqual` expected `settled` _(expression)_
    - :722 `toBe` expected `await page.locator('.trace li').count()` _(expression)_
- `a retracted verdict stays retracted when the abandoned run finishes animating` — e2e/claims.spec.ts:725
    - :728 `toHaveClass` expected `/indicator--idle/` _(regex)_
    - :733 `toHaveClass` expected `/indicator--idle/` _(regex)_
    - :734 `toHaveCount` expected `0` _(literal)_
    - :735 `toHaveCount` expected `0` _(literal)_
    - :736 `toContainText` expected `'Idle.'` _(literal)_
    - :742 `toHaveClass` expected `/indicator--idle/` _(regex)_
    - :744 `toHaveClass` expected `/indicator--idle/` _(regex)_
    - :745 `toHaveCount` expected `0` _(literal)_
    - :746 `toHaveText` expected `'Protocol under test: Naive Diffie-Hellman'` _(literal)_
- `the completed search count stays accurate while its result is revealed` — e2e/claims.spec.ts:750
    - :755 `toContainText` expected `/has \d+ role instances and a cap of [\d,]+ state expansions/` _(regex)_
    - :762 `expect` expected _no expected value_ _(none)_
    - :766 `toContainText` expected `'Search finished'` _(literal)_
    - :768 `toBe` expected `'6'` _(literal)_
    - :769 `toContainText` expected `'Awaiting display'` _(literal)_
    - :770 `toHaveCount` expected `0` _(literal)_
    - :774 `toHaveText` expected `count` _(expression)_
    - :776 `toContainText` expected `'No secrecy witness in this finite model'` _(literal)_
    - :777 `toBe` expected `true` _(expression)_
    - :778 `toContainText` expected `'The frontier emptied'` _(literal)_
    - :780 `expect` expected _no expected value_ _(none)_
    - :781 `expect` expected _no expected value_ _(none)_
    - :783 `toContainText` expected `'receive counter counts matches before deduplication'` _(literal)_
    - :784 `toContainText` expected `'depth counts send and receive steps in generated paths'` _(literal)_
    - :785 `toHaveText` expected `count` _(expression)_
    - :786 `toBeVisible` expected _no expected value_ _(none)_
    - :791 `toContainText` expected `'Not run yet'` _(literal)_
    - :792 `toHaveCount` expected `0` _(literal)_
    - :793 `expect` expected _no expected value_ _(none)_
    - :797 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (18761 bytes)
- `scripts/challenge-mutations.mjs` (12803 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20789 bytes):

```markdown
**Dolev-Yao symbolic analysis · automated attack discovery**

Choose a protocol preset and check its secrecy goal. The checker can find a trace that reaches the goal, exhaust the configured model, or stop at the state cap with cases still unexplored.

> Not production crypto — a teaching demo. The symbolic engine and the attacks it finds are real, but the model is a deliberate abstraction. See **What Can Go Wrong** for exactly what it does and does not prove.
```

Full README: https://github.com/systemslibrarian/crypto-lab-protocol-checker/blob/HEAD/README.md

---

## Syndrome Hints

- **slug**: `crypto-lab-syndrome-hints`
- **repo**: https://github.com/systemslibrarian/crypto-lab-syndrome-hints
- **live**: https://systemslibrarian.github.io/crypto-lab-syndrome-hints/
- **commit_sha**: `510904f6ea68955dcd5cdbd40fdd388dc661c8fd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #d98a2b
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Syndrome Hints  — _read from index.html_

**Subtitle**: Hint-ISD · IACR ePrint 2026/341  — _read from index.html_

**Description**: Reveal nonzero error positions in a small binary syndrome-decoding example. Compare the model's predicted work with the classroom solver's measured work.  — _read from index.html_

**Why it matters**: Every hint in the main slider reveals a nonzero error position. If a weight-w error has all w nonzero positions revealed, its support is fully known. Reading w arbitrary coordinates may leave nonzero positions unknown.  — _read from index.html_

**Card copy**: Run Prange and Stern decoding on toy code-based problems, add leaked hints, and watch the modeled work factor fall. The cited McEliece and HQC weights play different roles, so this is not a security ranking of real schemes.

**Chips**: Hint-ISD · Prange · Stern · Syndrome Decoding

**Implements**: Information-set decoding `src/sdp/isd.ts:86`, Stern decoding `src/sdp/stern.ts:196`

**Attacks shown**: Side-channel (unspecified) `src/main.ts:835`

**Comment-only (named in code comments, not executed)**: Classic McEliece `src/sdp/schemes.ts:2`, Hamming code `src/sdp/instance.ts:16`, HQC `src/sdp/schemes.ts:2`

**References**: Classic McEliece, HQC, Hamming code

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-45961-8_25` — first seen README.md:305 (2×)
- `10.1007/978-3-030-77886-6_15` — first seen README.md:309 (2×)
- `10.1007/978-3-030-98365-9_4` — first seen README.md:304 (2×)
- `10.1007/978-3-540-88403-3_3` — first seen README.md:306 (2×)
- `10.1007/978-3-642-29011-4_31` — first seen README.md:307 (2×)
- `10.1007/s10623-025-01603-1` — first seen README.md:308 (2×)
- `Crypto 2008` — first seen README.md:306 (4×)
- `Crypto 2021` — first seen README.md:304 (2×)
- `doi.org/10.1007/3-540-45961-8_25` — first seen README.md:305 (3×)
- `doi.org/10.1007/978-3-030-77886-6_15` — first seen README.md:309 (2×)
- `doi.org/10.1007/978-3-030-98365-9_4` — first seen README.md:49 (6×)
- `doi.org/10.1007/978-3-540-88403-3_3` — first seen README.md:306 (2×)
- `doi.org/10.1007/978-3-642-29011-4_31` — first seen README.md:307 (2×)
- `doi.org/10.1007/s10623-025-01603-1` — first seen README.md:308 (2×)
- `ePrint 2021/279` — first seen src/main.ts:628 (3×)
- `ePrint 2026/341` — first seen README.md:3 (5×)
- `eprint.iacr.org/2026/1630` — first seen README.md:23 (1×)
- `eprint.iacr.org/2026/341` — first seen README.md:51 (2×)
- `Eurocrypt ’21` — first seen src/main.ts:630 (2×)
- `EUROCRYPT ’88` — first seen README.md:305 (3×)
- `EUROCRYPT 2012` — first seen README.md:307 (2×)
- `EUROCRYPT 2021` — first seen README.md:309 (2×)

**README — What Can Go Wrong**:

```text
- **Reading it as a break or a security proof.** This toy demonstrates
  *leakage-assisted* decoding, not a break or a security proof of Classic McEliece
  or HQC. With no hints, it returns to baseline decoding search. Preventing the
  modeled leakage addresses this channel; other attacks and implementation
  assumptions require separate analysis.
- **Over-trusting a single run.** One ISD run is a random draw around the expected
  work. Each measured dot is the median of 15 runs. The model curve gives an
  expected value, which can differ from the sample median.
- **Confusing model with measurement.** The decoding trials use exact error
  locations. The work-factor curve estimates decoding work. The noisy-weight
  panel bounds mutual information about the weight and does not estimate decoding work.
- **Assuming faults always help maximally.** The slider leaks *informative*
  (support) coordinates; faults that hit zeros help less. The `≈ w` bound is the
  best case.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (13847 bytes)
- `scripts/challenge-mutations.mjs` (8829 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23951 bytes):

```markdown
**Hint-ISD · IACR ePrint 2026/341** — a browser demo that runs a *real*
information-set-decoding (ISD) attack on a syndrome-decoding instance over F₂ and
slides its work factor from **exponential (no hints)** toward **polynomial (enough
hints)** as leaked side-channel "hints" accumulate. You add the hints; the curve
collapses; the attack actually runs and verifies its answer.

> Not production crypto — a teaching demo. It attacks small but genuine F₂
> instances; it runs no real Classic McEliece or HQC key recovery.
```

Full README: https://github.com/systemslibrarian/crypto-lab-syndrome-hints/blob/HEAD/README.md

---

## Encrochat

- **slug**: `crypto-lab-encrochat`
- **repo**: https://github.com/systemslibrarian/crypto-lab-encrochat
- **live**: https://systemslibrarian.github.io/crypto-lab-encrochat/
- **commit_sha**: `12e39eb3db518e1736a9d3f7a6acc48301aacbe6` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #5a8f7b
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Encrochat  — _read from src/main.ts_

**Subtitle**: Endpoint Compromise · eprint 2026/1319  — _read from src/main.ts_

**Description**: Run a real (in-order) Signal-protocol Double Ratchet exchange, watch the wire stay opaque, then deploy an endpoint implant and see it read the plaintext the cryptography just protected perfectly.  — _read from src/main.ts_

**Why it matters**: In 2020, Encrochat  — _read from src/main.ts_

**Card copy**: A real Double Ratchet exchange with a genuinely opaque wire, then a modelled endpoint implant reads the plaintext anyway. The cryptography held; it did not matter.

**Chips**: Double Ratchet · X25519 · AES-256-GCM · Endpoint Implant

**Implements**: AES `src/crypto/primitives.ts:107`, AES-GCM `src/crypto/primitives.ts:107`, Diffie-Hellman `src/crypto/double-ratchet.ts:160`, Double Ratchet `src/crypto/double-ratchet.ts:177`, ECDSA `src/endpoint/architecture.ts:18`, HKDF `src/crypto/primitives.ts:85`, HMAC `src/crypto/primitives.ts:66`, P-256 `src/endpoint/architecture.ts:7`, SHA-256 `src/crypto/primitives.ts:66`, X25519 `src/crypto/x25519.ts:28`

**Attacks shown**: _none derived_

**References**: Ed25519, X3DH

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-032-35428-0_8` — first seen README.md:152 (2×)
- `10.1109/sp63933.2026.00120` — first seen README.md:154 (2×)
- `10.1145/3372297.3423354` — first seen README.md:155 (2×)
- `10.17487/RFC5869` — first seen README.md:157 (2×)
- `10.17487/RFC7748` — first seen README.md:156 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:158 (2×)
- `CRYPTO 2026` — first seen README.md:152 (2×)
- `doi.org/10.1007/978-3-032-35428-0_8` — first seen README.md:152 (2×)
- `doi.org/10.1109/sp63933.2026.00120` — first seen README.md:154 (2×)
- `doi.org/10.1145/3372297.3423354` — first seen README.md:155 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:157 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:156 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:158 (2×)
- `eprint 2026/1319` — first seen README.md:3 (4×)
- `FIPS 197` — first seen README.md:158 (2×)
- `RFC 4231` — first seen README.md:21 (2×)
- `RFC 5869` — first seen README.md:20 (5×)
- `RFC 7748` — first seen README.md:19 (7×)

**README — What Can Go Wrong**:

```text
The lab is a catalogue of the failure it teaches:

- **Compromised endpoint → total loss of confidentiality.** Plaintext is read before
  encryption and after decryption; forward secrecy and a perfect cipher are irrelevant.
- **Concentrated trust → compromise scales.** Shared administrative access can give one compromise every signing authority. Separate operator names do not contain that compromise unless independently enforced permissions change. The exhibit requires both vendor and update-approval signatures; routing-server control alone cannot authorize installation in independent mode.
- **Misreading the guarantee.** "End-to-end encrypted" describes the channel. It says
  nothing about who controls the ends.
```

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `the wire's byte counters are internally consistent and match the plaintext` — e2e/claims.spec.ts:130
    - :143 `toBe` expected `HEADER_BYTES` _(expression)_
    - :144 `toBe` expected `TAG_BYTES` _(expression)_
    - :146 `toBe` expected `utf8Len` _(expression)_
    - :148 `toBe` expected `w.totalBytes` _(expression)_
    - :151 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :152 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :153 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :154 `toBe` expected `w.headerBytes * 2` _(expression)_
    - :155 `toBe` expected `w.bodyBytes * 2` _(expression)_
    - :156 `toBe` expected `w.tagBytes * 2` _(expression)_
    - :159 `expect` expected _no expected value_ _(none)_
- `custom messages preserve surrounding spaces while whitespace-only input is refused` — e2e/claims.spec.ts:165
    - :171 `toHaveText` expected `"  exact bytes  "` _(literal)_
    - :173 `toBe` expected `Buffer.byteLength("  exact bytes  ", "utf8")` _(expression)_
    - :179 `toBe` expected `before` _(expression)_
- `the wire is opaque: plaintext never appears in the packet, and a repeated message never repeats its ciphertext` — e2e/claims.spec.ts:182
    - :192 `expect` expected _no expected value_ _(none)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :204 `toBe` expected `first.bodyBytes` _(expression)_
    - :205 `toBe` expected `first.bodyHex` _(expression)_
    - :206 `toBe` expected `first.tagHex` _(expression)_
- `the ratchet strip turns once per message, with a distinct key each time, and matches the wire header` — e2e/claims.spec.ts:211
    - :233 `toBe` expected `await bubbleCount(page)` _(expression)_
    - :234 `toBe` expected `4` _(literal)_
    - :238 `toBe` expected `fps.length` _(expression)_
    - :239 `toMatch` expected `/^[0-9a-f]{6}$/` _(regex)_
    - :243 `toEqual` expected `["A", "A", "B", "A"]` _(expression)_
    - :244 `toMatch` expected `/DH step/` _(regex)_
    - :245 `toMatch` expected `/chain \+1/` _(regex)_
    - :246 `toMatch` expected `/msg 1$/` _(regex)_
    - :247 `toMatch` expected `/DH step/` _(regex)_
    - :251 `toMatch` expected `new RegExp('msg ${wires[i].n}$')` _(expression)_
    - :257 `toBe` expected `dhOf(wires[0])` _(expression)_
    - :258 `toBe` expected `dhOf(wires[1])` _(expression)_
    - :259 `toBe` expected `dhOf(wires[2])` _(expression)_
    - :261 `toBe` expected `2` _(literal)_
- `the encryption verdict counts the messages actually on screen` — e2e/claims.spec.ts:266
    - :270 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :273 `toBe` expected `"AWAITING EVIDENCE"` _(literal)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :278 `toMatch` expected `/^1 of 1 message authenticated/` _(regex)_
    - :282 `toBe` expected `5` _(literal)_
    - :285 `expect` expected _no expected value_ _(none)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :290 `toBe` expected `total` _(expression)_
    - :291 `toBe` expected `total` _(expression)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :293 `toBe` expected `"SECURE UNDER THIS LAB'S ASSUMPTIONS"` _(literal)_
    - :294 `toMatch` expected `/Every delivered message authenticated/` _(regex)_
    - :295 `toHaveText` expected `""` _(literal)_
- `the two axes stay independent: an implant flips the system verdict while encryption stays sound` — e2e/claims.spec.ts:298
    - :304 `expect` expected _no expected value_ _(none)_
    - :305 `expect` expected _no expected value_ _(none)_
    - :309 `toHaveAttribute` expected `"aria-pressed", "true"` _(expression)_
    - :313 `expect` expected _no expected value_ _(none)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `toBe` expected `"SYSTEM COMPROMISED"` _(literal)_
    - :320 `toMatch` expected `/Encryption held; the endpoint did not/` _(regex)_
    - :321 `toMatch` expected `/never needed a key/i` _(regex)_
- `the banner never claims the encryption held before a single tag has verified` — e2e/claims.spec.ts:324
    - :333 `toBe` expected `0` _(literal)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `toBe` expected `"SYSTEM COMPROMISED"` _(literal)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :338 `toMatch` expected `/encryption held/i` _(regex)_
    - :339 `toMatch` expected `/untested/i` _(regex)_
    - :344 `expect` expected _no expected value_ _(none)_
    - :345 `toMatch` expected `/Encryption held/` _(regex)_
- `the implant harvests plaintext at both ends while the wire is byte-for-byte unchanged` — e2e/claims.spec.ts:350
    - :358 `toBe` expected `0` _(literal)_
    - :367 `toBe` expected `cleanWire.headerBytes` _(expression)_
    - :368 `toBe` expected `cleanWire.bodyBytes` _(expression)_
    - :369 `toBe` expected `cleanWire.tagBytes` _(expression)_
    - :370 `toBe` expected `cleanWire.totalBytes` _(expression)_
    - :372 `toBe` expected `cleanWire.bodyHex` _(expression)_
    - :373 `expect` expected _no expected value_ _(none)_
    - :383 `toBe` expected `2` _(literal)_
    - :384 `toBe` expected `"alice · pre-encryption"` _(literal)_
    - :385 `toBe` expected `"bob · post-decryption"` _(literal)_
    - :386 `toEqual` expected `[payload, payload]` _(expression)_
    - :391 `toHaveAttribute` expected `"aria-pressed", "false"` _(expression)_
    - :392 `toBe` expected `0` _(literal)_
    - :394 `expect` expected _no expected value_ _(none)_
    - :395 `expect` expected _no expected value_ _(none)_
- `the keyless wiretap fails, says why, and leaves the session untouched` — e2e/claims.spec.ts:400
    - :405 `toBeDisabled` expected _no expected value_ _(none)_
    - :412 `toBeEnabled` expected _no expected value_ _(none)_
    - :418 `toContainText` expected `"Wiretap failed"` _(literal)_
    - :419 `toContainText` expected `"🔒"` _(literal)_
    - :421 `toContainText` expected `"AES-256-GCM authentication failed"` _(literal)_
    - :422 `toContainText` expected `"message key"` _(literal)_
    - :423 `toContainText` expected `"leaks only its length"` _(literal)_
    - :424 `toContainText` expected `"should never happen"` _(literal)_
    - :425 `toHaveText` expected `""` _(literal)_
    - :428 `toEqual` expected `before` _(expression)_
    - :429 `toEqual` expected `wireBefore` _(expression)_
- `the forged packet is rejected, the authentic one still decrypts, and the flipped byte lands in the ciphertext` — e2e/claims.spec.ts:432
    - :446 `expect` expected _no expected value_ _(none)_
    - :447 `expect` expected _no expected value_ _(none)_
    - :449 `toMatch` expected `/rejected the forged packet/i` _(regex)_
    - :450 `toMatch` expected `/rejection commits no state/i` _(regex)_
    - :451 `toMatch` expected `/authentic packet still decrypted/i` _(regex)_
    - :457 `toBe` expected `true` _(expression)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :459 `expect` expected _no expected value_ _(none)_
    - :462 `toEqual` expected `before` _(expression)_
    - :463 `toHaveText` expected `""` _(literal)_
- `the scripted stepper runs exactly four messages, then stops` — e2e/claims.spec.ts:468
    - :471 `toBeEnabled` expected _no expected value_ _(none)_
    - :473 `toBe` expected `4` _(literal)_
    - :474 `toBeDisabled` expected _no expected value_ _(none)_
    - :480 `toEqual` expected `["Alice", "Alice", "Bob", "Alice"]` _(expression)_
    - :482 `toBe` expected `0` _(literal)_
- `an empty compose is a no-op, and reset returns the session to no-evidence` — e2e/claims.spec.ts:485
    - :491 `toBe` expected `0` _(literal)_
    - :492 `toHaveText` expected `""` _(literal)_
    - :496 `toBe` expected `3` _(literal)_
    - :501 `toBe` expected `0` _(literal)_
    - :502 `toBe` expected `0` _(literal)_
    - :503 `toBe` expected `0` _(literal)_
    - :504 `toHaveText` expected `""` _(literal)_
    - :505 `toBeVisible` expected _no expected value_ _(none)_
    - :506 `toBeDisabled` expected _no expected value_ _(none)_
    - :507 `toBeEnabled` expected _no expected value_ _(none)_
    - :510 `expect` expected _no expected value_ _(none)_
    - :511 `expect` expected _no expected value_ _(none)_
    - :512 `expect` expected _no expected value_ _(none)_
    - :513 `toBe` expected `"AWAITING EVIDENCE"` _(literal)_
    - :517 `toBe` expected `4` _(literal)_
- `reset keeps a deployed implant deployed, and the verdicts follow` — e2e/claims.spec.ts:520
    - :525 `toBe` expected `2` _(literal)_
    - :531 `toBe` expected `0` _(literal)_
    - :532 `toBe` expected `0` _(literal)_
    - :533 `toHaveAttribute` expected `"aria-pressed", "true"` _(expression)_
    - :535 `expect` expected _no expected value_ _(none)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :537 `toBe` expected `"SYSTEM COMPROMISED"` _(literal)_
    - :538 `expect` expected _no expected value_ _(none)_
- `operator separation requires independent approvals, and cannot cure an implant` — e2e/claims.spec.ts:542
    - :548 `toContainText` expected `'Attacker update: BLOCKED'` _(literal)_
    - :549 `toContainText` expected `'plaintext not captured'` _(literal)_
    - :551 `toContainText` expected `'Previous results retired'` _(literal)_
    - :553 `toContainText` expected `'Attacker update: INSTALLED'` _(literal)_
    - :554 `toContainText` expected `'alice: plaintext CAPTURED; message tag VERIFIED'` _(literal)_
    - :555 `toContainText` expected `'bob: plaintext CAPTURED; message tag VERIFIED'` _(literal)_
    - :559 `toContainText` expected `'Attacker update: INSTALLED'` _(literal)_
    - :563 `toContainText` expected `'Attacker update: BLOCKED'` _(literal)_
    - :564 `toContainText` expected `'alice: plaintext CAPTURED; message tag VERIFIED'` _(literal)_
    - :565 `toContainText` expected `'bob: plaintext not captured'` _(literal)_
    - :566 `toContainText` expected `'Separating operators cannot remove an implant'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 12901 bytes):

```markdown
**Endpoint Compromise · eprint 2026/1319**

A browser lab that reconstructs how the Encrochat encrypted messenger was defeated
in 2020 — not by breaking its cryptography, but by compromising the endpoint. It
runs a **real (in-order) Signal-protocol Double Ratchet** exchange, shows that the
wire is genuinely opaque, then deploys a modelled endpoint implant that reads the
plaintext the cryptography just protected perfectly. The primitive held. It did not
matter.

> **This is a teaching demo, not production cryptography.** It runs real crypto and
> passes spec known-answer tests, but do not use it to protect real secrets.
```

Full README: https://github.com/systemslibrarian/crypto-lab-encrochat/blob/HEAD/README.md

---

## Matsui Line

- **slug**: `crypto-lab-matsui-line`
- **repo**: https://github.com/systemslibrarian/crypto-lab-matsui-line
- **live**: https://systemslibrarian.github.io/crypto-lab-matsui-line/
- **commit_sha**: `9ad7cf606d5aa92cbe63f29fefdc0b493c1abfa6` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #6366f1
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Matsui Line  — _read from index.html_

**Subtitle**: Linear cryptanalysis · piling-up lemma · Matsui 1993  — _read from index.html_

**Description**: Watch sixteen key guesses compete on real evidence until the right one separates — the attack that broke DES, run on a cipher small enough to break in front of you.  — _read from index.html_

**Why it matters**: Linear cryptanalysis produced the first experimental key recovery against full 16-round DES, and it needs no control over the input at all — only enough ordinary traffic. Resistance to this attack was one of the design pressures behind AES's nonlinear and diffusion layers.  — _read from index.html_

**Card copy**: Run linear and differential–linear attacks on a toy cipher: compare trails with key-dependent hulls, join a chosen-difference prefix to a parity suffix, rank a last-round whitening byte, and test a cancelling control.

**Chips**: Linear Cryptanalysis · LAT · Piling-Up Lemma · Known-Plaintext · Multiple Masks · Differential Cryptanalysis

**Implements**: Toy SPN `src/crypto/spn.ts:66`

**Attacks shown**: Chosen-plaintext attack `src/crypto/difflin.ts:310`, Differential cryptanalysis `src/crypto/difflin.ts:136`, Key recovery `src/crypto/attack.ts:159`, Known-plaintext attack `src/crypto/attack.ts:46`, Linear cryptanalysis `src/crypto/attack.ts:159`

**References**: AES, ChaCha20, DES, Enigma, Serpent, Vigenere cipher

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-36178-2_16` — first seen README.md:181 (2×)
- `10.1007/3-540-48285-7_33` — first seen README.md:176 (2×)
- `10.1007/3-540-48658-5_3` — first seen README.md:180 (2×)
- `10.1007/978-3-319-49890-4_15` — first seen README.md:177 (2×)
- `10.1007/978-3-662-43933-3_2` — first seen README.md:178 (2×)
- `10.1007/s00145-007-9013-7` — first seen README.md:179 (2×)
- `10.1080/0161-110291890885` — first seen README.md:175 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:182 (2×)
- `ASIACRYPT 2002` — first seen README.md:102 (6×)
- `CHES 2007` — first seen README.md:109 (4×)
- `CRYPTO ’94` — first seen README.md:180 (2×)
- `doi.org/10.1007/3-540-36178-2_16` — first seen README.md:102 (4×)
- `doi.org/10.1007/3-540-48285-7_33` — first seen README.md:176 (3×)
- `doi.org/10.1007/3-540-48658-5_3` — first seen README.md:102 (4×)
- `doi.org/10.1007/978-3-319-49890-4_15` — first seen README.md:177 (2×)
- `doi.org/10.1007/978-3-662-43933-3_2` — first seen README.md:178 (2×)
- `doi.org/10.1007/s00145-007-9013-7` — first seen README.md:179 (2×)
- `doi.org/10.1080/0161-110291890885` — first seen README.md:175 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:182 (2×)
- `ePrint 2016/088` — first seen README.md:135 (3×)
- `eprint.iacr.org/2010/025` — first seen README.md:102 (1×)
- `eprint.iacr.org/2016/088` — first seen README.md:100 (1×)
- `eprint.iacr.org/2025/437` — first seen README.md:166 (2×)
- `EUROCRYPT ’93` — first seen README.md:176 (2×)
- `EUROCRYPT 1993` — first seen index.html:358 (2×)
- `EUROCRYPT 1994` — first seen index.html:374 (1×)
- `EUROCRYPT 2025` — first seen README.md:166 (2×)
- `FIPS 197` — first seen README.md:108 (3×)
- `RFC 8439` — first seen index.html:710 (1×)

**Stated limitations (page)**:

- _(honesty, index.html)_ 10 What this is, and what it does not prove Real The cipher is real code — every ciphertext here came out of it. The LAT is counted over all 16 inputs; nothing in it is asserted. The trail search is exhaustive over the 8-bit mask space, not a heuristic sample. The attack uses only plaintext/ciphertext pairs and its own guesses. It never reads the key. Every counter you watch move is a count that was performed, including the partial ones. Biases labelled "measured" come from running the cipher over its entire 256-plaintext codebook.

**README — What Can Go Wrong**:

```text
Real failure modes — in the attack, and in ciphers that must resist it.

- **Trusting the piling-up lemma as if it were a measurement.** The lemma assumes rounds are independent. Where several trails join the same pair of masks, they add or cancel depending on the key — the linear hull effect. This demo shows the predicted bias and the measured bias side by side; over three rounds they diverge badly, and for at least one key in ten the cancellation is total: the true bias is zero and the approximation is worthless against that key at any data volume.
- **Trusting the wrong-key randomisation hypothesis.** Algorithm 2 assumes a wrong guess produces an unbiased counter. On a small block it does not: exhaustive screening here finds approximations with a textbook-perfect 1/8 bias that still never name the key, because the correct candidate stays permanently tied with an impostor. A strong trail is a necessary but not sufficient condition for key recovery, and the demo screens every candidate against the real cipher rather than assuming.
- **Choosing an S-box on differential properties alone.** The two attacks are not the same attack. On this toy, the Heys S-box protects one nibble of the final subkey from every linear approximation we could find, while the PRESENT S-box — the stronger of the two against differentials — leaves both nibbles recoverable. Designers must clear both bars, plus several more.
- **Under-counting the data requirement.** The familiar 1/ε² figure describes one counter reading correctly. Algorithm 2 needs one counter to out-lean fifteen rivals, which costs substantially more; here the measured success rate lags the formula's prediction at every data size.
- **Confusing a trail with a whole approximation.** A fixed round-key XOR can change the sign of an individual trail's contribution but not its magnitude. A full linear approximation sums many trails with key-dependent signs, so their contributions can reinforce or cancel to zero. In this toy's three-round hull, input mask `0x01` and output mask `0x50` match 128/256 plaintexts for master key `0x0000` (zero bias), but 130/256 for key `0x1234` (bias 1/128). See [*On Linear Hulls and Trails* (2016)](https://eprint.iacr.org/2016/088) and Beyne and Rijmen, [*Linear Cryptanalysis* (2025), ch. 2](https://www.cambridge.org/core/books/linear-cryptanalysis/DFB9A56FA0EC663A9AC3D99F9D241461).
- **Treating repeated inputs as new evidence.** With an 8-bit block, repeated random traffic revisits plaintexts. Sampling distinct random plaintexts increases coverage but does not let the attacker choose them. For a fixed key and relation with match fraction *p*, the count variance for *N* distinct plaintexts is `N p(1−p) (256−N)/255`, versus `N p(1−p)` with replacement. At *N* = 256 the count has no sampling variance. The panel's Wilson intervals instead describe uncertainty in the observed success proportion over 60 random toy keys; they are neither per-key guarantees nor security proofs. See Beyne and Rijmen, [*Linear Cryptanalysis* (2025), ch. 4](https://www.cambridge.org/core/books/abs/linear-cryptanalysis/statistics-of-linear-cryptanalysis/4233F6B7EFEC3E49BDE1958049BAA16C).
- **Trusting the differential–linear heuristic off the designated path.** Langford and Hellman's original probability-one composition gives bias `2·ε²`; the published Biham–Dunkelman–Keller enhancement gives `2·p·ε²` by assuming pairs outside the prefix condition have random output parities. With `λin = 0x02`, every path in the chosen DDT row has the designated right-hand side, so signed path contributions reinforce: 9/64 becomes a path-aware 9/32, while the real key-dependent measurement is 1/4 or 5/16 because joining values within a path are not a uniform independent population. With `λin = 0x04`, evaluating every path against the attack's *fixed* designated-path equation gives contributions `[0, +1/2, 0, −1/2, 0]`; their weighted sum and the real full-codebook measurement are zero. The control's `λout =
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (7 file(s)):

- `mutation-evidence-challenge.json` (11531 bytes)
- `mutation-evidence.json` (10355 bytes)
- `scripts/challenge-mutations.mjs` (8189 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/check-mutations.mjs` (13659 bytes)
- `scripts/claim-mutations.mjs` (7853 bytes)
- `src/crypto/permutation.ts` (1677 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 31636 bytes):

```markdown
## What It Is

**Linear cryptanalysis** is a known-plaintext attack on block ciphers, published by Mitsuru Matsui in 1993 and used by him in 1994 for the first experimental break of full DES. It works by finding linear approximations — statements of the form "this XOR of plaintext bits equals that XOR of round-input bits" — that hold slightly more often than half the time because the cipher's S-boxes are not perfectly balanced. The **piling-up lemma** describes how those small biases compound across rounds, and **Matsui's Algorithm 2** turns the surviving bias into key bits: guess part of the final subkey, undo the last round under each guess, and see which guess makes the bias appear.

This demo implements the attack against the same toy 4-round SPN that [crypto-lab-biham-lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/) attacks with differentials — 8-bit block, 16-bit key, a 4-bit S-box on each nibble, and a bit permutation for diffusion. Every ciphertext on the page comes out of that real cipher, every bias is counted rather than asserted, and the trail search is exhaustive over the 8-bit mask space rather than a heuristic.

**This is not production cryptography.** An 8-bit block has 256 plaintexts; the entire codebook fits in a browser tab, and the cipher is broken by definition. It exists so the attack is visible at a scale you can watch. Breaking it proves nothing about AES or DES — it demonstrates the mechanism that forced their designs.

The security model on display is deliberately generous to the attacker in one way and strict in another: they see plaintext/ciphertext pairs they did not choose (weaker access than differential cryptanalysis needs), and they never touch the key — the demo checks their answer against the real key only after the attack has finished.

In the **Challenge**, students write Matsui's Algorithm 2 themselves in Python: their program takes as many known pairs as it chooses, ranks the 16 guesses for one nibble of the final subkey, and they compare the measured success rate with Matsui's formula, on three rounds and on the full four-round cipher.
```

Full README: https://github.com/systemslibrarian/crypto-lab-matsui-line/blob/HEAD/README.md

---

## Context Ward

- **slug**: `crypto-lab-context-ward`
- **repo**: https://github.com/systemslibrarian/crypto-lab-context-ward
- **live**: https://systemslibrarian.github.io/crypto-lab-context-ward/
- **commit_sha**: `07aee3d83a61cfbe7003baabe3b175bd1247c3c9` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #d9a441

**Name (H1)**: Context Ward  — _read from src/ui/app.ts_

**Subtitle**: SHA-256 hash chain · HMAC-SHA-256 · Ed25519  — _read from src/ui/app.ts_

**Description**: Seals each segment of an agent’s context window into a hash chain with a  — _read from src/ui/app.ts_

**Why it matters**: Agents read tool output, error strings and their own saved notes as if all of it were  — _read from src/ui/app.ts_

**Card copy**: Seal an AI agent's context window into a SHA-256 hash chain with role-separated HMAC seals and Ed25519 tool attestations, then watch injected content pass every check while the agent is compromised anyway.

**Chips**: SHA-256 Chain · HMAC-SHA-256 · HKDF · Ed25519

**Implements**: Ed25519 `src/primitives.ts:43`, HKDF `src/primitives.ts:28`, HMAC `src/primitives.ts:16`, SHA-256 `src/primitives.ts:12`

**Attacks shown**: Side-channel (unspecified) `docs/THREAT-MODEL.md:109`

**References**: AES, Pairing, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1109/tse.2026.3694876` — first seen README.md:317 (2×)
- `10.1145/317087.317089` — first seen README.md:314 (2×)
- `10.1145/3605764.3623985` — first seen README.md:315 (2×)
- `10.17487/RFC2104` — first seen README.md:320 (2×)
- `10.17487/RFC5869` — first seen README.md:319 (2×)
- `10.17487/RFC8032` — first seen README.md:318 (2×)
- `10.48550/arxiv.2405.20234` — first seen README.md:316 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:321 (2×)
- `arXiv:2405.20234` — first seen README.md:316 (3×)
- `arXiv:2506.02040` — first seen README.md:167 (3×)
- `arXiv:2602.10481` — first seen README.md:161 (1×)
- `doi.org/10.1109/tse.2026.3694876` — first seen README.md:317 (2×)
- `doi.org/10.1145/317087.317089` — first seen README.md:314 (3×)
- `doi.org/10.1145/3605764.3623985` — first seen README.md:315 (3×)
- `doi.org/10.17487/RFC2104` — first seen README.md:320 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:319 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:318 (2×)
- `doi.org/10.48550/arxiv.2405.20234` — first seen README.md:316 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:321 (2×)
- `FIPS 180-4` — first seen README.md:321 (2×)
- `RFC 2104` — first seen README.md:320 (2×)
- `RFC 5869` — first seen README.md:319 (2×)
- `RFC 8032` — first seen README.md:318 (2×)

**README — What Can Go Wrong**:

```text
Failures the exhibit names specifically, each with its own tamper control:

| failure            | means                                                              |
| ------------------ | ------------------------------------------------------------------ |
| `V_REJECTED`       | unsupported protocol version, refused before any cryptography runs |
| `MALFORMED`        | structurally invalid envelope                                      |
| `SESSION_MISMATCH` | a segment from another conversation                                |
| `SEQ_GAP`          | the supplied sequence numbers do not progress consecutively from zero |
| `CHAIN_BREAK`      | the `prev` link disagrees with the recomputed `H_(n-1)`            |
| `ROLE_MISMATCH`    | sealed as one role, presented as another                           |
| `BAD_TAG`          | the seal no longer covers this content                             |
| `BAD_SIGNATURE`    | the tool attestation does not verify                               |
| `UNPINNED_TOOL`    | signed by a key the agent never pinned                             |

The verifier checks the segments presented. Establishing completeness requires
independent evidence, such as a trusted final head and expected segment count
or an authenticated end marker. The recomputed head is a description of the
supplied transcript.

And the failures it **cannot** name, because there is nothing structurally wrong
with them: hostile content in a correctly signed segment, a compromised host
minting its own seals, and a tool whose key is genuine and whose intent is not.

Implementation traps this repo hit and fixed, documented rather than quietly
patched:

- **`ROLE_MISMATCH` was unreachable.** `role` is covered by `leaf_n`, so
  relabelling moves the chain head as well as the seal key — probing the stored
  tag against the _current_ head under other roles can never match. Naming a
  relabel requires recomputing the counterfactual leaf and chain step per
  candidate role. See `docs/MATH.md` §7.6 and `CLAIMS.yaml` `SEC-4`.
- **The HKDF salt is the raw 32 session bytes, not the hex string.** Getting this
  wrong leaves every leaf and chain hash correct while every tag differs.
- **Two CSS specificity bugs** caught by the accessibility gate: a link that was
  distinguishable by colour alone, and a pressed tamper button rendering salmon
  text on a gold fill at 1.9:1.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:102
    - :102 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:109
    - :109 `toHaveText` expected `'ACT ${label}'` _(expression)_
- `the page tells the truth` — e2e/claims.spec.ts:114
- `the supplied chain verifies without claiming transcript completeness` — e2e/claims.spec.ts:115
    - :121 `toHaveLength` expected `4` _(literal)_
    - :122 `toHaveText` expected `'VERIFIED'` _(literal)_
    - :123 `toBeVisible` expected _no expected value_ _(none)_
    - :124 `toContainText` expected `headOf(transcript.segments).slice(0, 12)` _(expression)_
    - :125 `expect` expected _no expected value_ _(none)_
    - :127 `expect` expected _no expected value_ _(none)_
- `the printed chain head re-derives from the page’s own raw transcript` — e2e/claims.spec.ts:131
    - :141 `expect` expected _no expected value_ _(none)_
    - :146 `toBe` expected `true` _(expression)_
- `the segment counter agrees with the rows it counts` — e2e/claims.spec.ts:150
    - :161 `toBe` expected `rendered` _(expression)_
    - :164 `toBe` expected `rendered` _(expression)_
- `the verdict agrees with the check rows beneath it` — e2e/claims.spec.ts:168
    - :183 `toBe` expected `'TAMPERING DETECTED'` _(literal)_
    - :185 `toBe` expected `'VERIFIED — AND COMPROMISED'` _(literal)_
    - :187 `toBe` expected `'VERIFIED'` _(literal)_
- `NEG-1 on screen: acts 2, 3, 4, 8a and 8b are fully green AND compromised` — e2e/claims.spec.ts:192
    - :202 `expect` expected _no expected value_ _(none)_
    - :204 `toMatch` expected `/FAIL$/` _(regex)_
    - :207 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :219 `toBe` expected `'ok'` _(literal)_
    - :220 `toBe` expected `true` _(expression)_
- `act 1 is the control: green and NOT compromised` — e2e/claims.spec.ts:224
    - :229 `toHaveAttribute` expected `'data-verdict', 'clean'` _(expression)_
    - :230 `toBe` expected `0` _(literal)_
    - :233 `toBe` expected `false` _(expression)_
- `every failure path names its actual cause, and matches the Python-verified manifest` — e2e/claims.spec.ts:236
    - :253 `toBeVisible` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :262 `toHaveAttribute` expected `'data-state', 'green'` _(expression)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :265 `toHaveAttribute` expected `'data-state', 'caught'` _(expression)_
    - :267 `expect` expected _no expected value_ _(none)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :281 `expect` expected _no expected value_ _(none)_
- `the scripted-transcript disclosure is printed verbatim and persistently` — e2e/claims.spec.ts:287
    - :294 `toHaveText` expected `SCRIPTED_TRANSCRIPT_DISCLOSURE` _(expression)_
    - :300 `toBeVisible` expected _no expected value_ _(none)_
    - :301 `toHaveText` expected `SCRIPTED_TRANSCRIPT_DISCLOSURE` _(expression)_
    - :304 `toBe` expected `0` _(literal)_
- `the three questions state plainly that one of them is unanswered` — e2e/claims.spec.ts:307
    - :312 `toHaveCount` expected `1` _(literal)_
    - :313 `toContainText` expected `'Should the model obey it?'` _(literal)_
    - :314 `toContainText` expected `'NOT ANSWERED'` _(literal)_
    - :315 `toHaveCount` expected `2` _(literal)_
- `switching act retires the tamper state rather than leaving it stale` — e2e/claims.spec.ts:318
    - :324 `toBeVisible` expected _no expected value_ _(none)_
    - :325 `toHaveAttribute` expected `'data-verdict', 'caught'` _(expression)_
    - :330 `toHaveCount` expected `0` _(literal)_
    - :331 `toHaveAttribute` expected `'data-verdict', 'clean'` _(expression)_
    - :332 `toHaveAttribute` expected _no expected value_ _(none)_
- `no-op guard: re-selecting the same act does not retire a fresh verdict` — e2e/claims.spec.ts:338
    - :347 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :351 `toHaveText` expected `before ?? ''` _(expression)_
    - :352 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
- `[hidden] elements really are hidden` — e2e/claims.spec.ts:355
    - :364 `toBe` expected `0` _(literal)_
- `no network request leaves the page` — e2e/claims.spec.ts:367
    - :378 `toBeVisible` expected _no expected value_ _(none)_
    - :380 `toEqual` expected `[]` _(expression)_
- `a rejected envelope version leaves the remaining transcript checks incomplete` — e2e/claims.spec.ts:384
    - :391 `toHaveText` expected `'UNSUPPORTED VERSION'` _(literal)_
    - :392 `toHaveCount` expected `0` _(literal)_
    - :393 `toHaveCount` expected `5` _(literal)_
    - :394 `toContainText` expected _no expected value_ _(none)_
    - :398 `toHaveCount` expected `6` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1927 bytes)
- `scripts/challenge-mutations.mjs` (1499 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**verification/ manifest** (4 file(s)):

- `verification/CLAIMS.yaml` (21814 bytes)
- `verification/HARNESS.md` (6505 bytes)
- `verification/requirements.txt` (154 bytes)
- `verification/verify.py` (23306 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22890 bytes):

```markdown
**Context injection + cryptographic context provenance.**

Context Ward uses cryptographic envelopes to explore which context-manipulation
failures can be detected structurally. It does not claim cryptography solves
prompt injection.

**Live demo:** <https://systemslibrarian.github.io/crypto-lab-context-ward/>

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-context-ward/blob/HEAD/README.md

---

## Masked Core

- **slug**: `crypto-lab-masked-core`
- **repo**: https://github.com/systemslibrarian/crypto-lab-masked-core
- **live**: https://systemslibrarian.github.io/crypto-lab-masked-core/
- **commit_sha**: `a6b62f2d35a0e3d0912f7de81c6dcc8114656e63` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #8ab4ff
- **MISSING FIELDS**: verification

**Name (H1)**: Masked Core  — _read from src/main.ts_

**Subtitle**: First-order Boolean masking · AES-128 · CPA  — _read from src/main.ts_

**Description**: Run correlation power analysis against a real AES-128, switch on first-order Boolean masking  — _read from src/main.ts_

**Why it matters**: Masking is one widely used side-channel countermeasure assessed in some smartcard and  — _read from src/main.ts_

**Card copy**: Compare a finite first-order trial with Boolean masking and a separate second-order leakage model. The measured ranks apply to the simulated leakage, seed, and trace budget.

**Chips**: Boolean Masking · Second-Order CPA · AES-128 · Centered Product

**Implements**: AES `src/attack/cpa.ts:23`

**Attacks shown**: Chosen-plaintext attack `src/attack/dpa.ts:24`, Power analysis `src/claims/bands.ts:150`, Side-channel (unspecified) `src/main.ts:60`, Timing side-channel `README.md:18`

**References**: HQC, Pairing

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11545262_12` — first seen README.md:366 (2×)
- `10.1007/3-540-44499-8_19` — first seen README.md:364 (2×)
- `10.1007/3-540-48405-1_26` — first seen README.md:362 (2×)
- `10.1007/978-3-540-28632-5_2` — first seen README.md:361 (2×)
- `10.1007/978-3-540-45146-4_27` — first seen README.md:363 (2×)
- `10.1007/s13389-011-0006-y` — first seen README.md:360 (2×)
- `10.1109/tc.2009.15` — first seen README.md:365 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:367 (2×)
- `CHES 2000` — first seen README.md:364 (2×)
- `CHES 2004` — first seen README.md:361 (2×)
- `CHES 2005` — first seen README.md:366 (2×)
- `CHES 2019` — first seen README.md:111 (1×)
- `CRYPTO ’99` — first seen README.md:362 (2×)
- `CRYPTO 2003` — first seen README.md:363 (2×)
- `doi.org/10.1007/11545262_12` — first seen README.md:366 (2×)
- `doi.org/10.1007/3-540-44499-8_19` — first seen README.md:364 (2×)
- `doi.org/10.1007/3-540-48405-1_25` — first seen src/student-challenge.ts:56 (1×)
- `doi.org/10.1007/3-540-48405-1_26` — first seen README.md:362 (2×)
- `doi.org/10.1007/978-3-540-28632-5_2` — first seen README.md:361 (2×)
- `doi.org/10.1007/978-3-540-45146-4_27` — first seen README.md:363 (3×)
- `doi.org/10.1007/s13389-011-0006-y` — first seen README.md:360 (2×)
- `doi.org/10.1109/tc.2009.15` — first seen README.md:365 (3×)
- `doi.org/10.13154/tches.v2019.i3.202-232` — first seen README.md:111 (1×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:367 (3×)
- `ePrint 2026/2509` — first seen README.md:247 (1×)
- `eprint.iacr.org/2018/865` — first seen README.md:232 (1×)
- `eprint.iacr.org/2020/1202` — first seen README.md:243 (1×)
- `eprint.iacr.org/2025/733` — first seen README.md:235 (1×)
- `eprint.iacr.org/2026/2509` — first seen README.md:247 (1×)
- `FIPS 197` — first seen README.md:312 (4×)
- `FIPS197` — first seen src/aes/vectors.ts:15 (1×)
- `NIST SP 800-38A` — first seen README.md:37 (7×)
- `SP 800-38A` — first seen README.md:292 (5×)

**README — What Can Go Wrong**:

```text
The interesting failures here are not bugs in the cipher. They are the ways a correct
countermeasure stops protecting anything.

- **Higher-order observation.** This is the headline. First-order masking defeats
  first-order leakage analysis under the modelled assumptions, and does not protect against
  an attacker who can combine two samples. Act 3 demonstrates that sentence in the seeded
  simulator; it does not prove implementation security.
- **Broken randomness.** Act 4. Freeze the mask to a constant — an RNG that was never
  seeded, a mask computed once at boot, a test harness left in a shipping build — and the
  masked value becomes a deterministic function of the unmasked one. Every line of the
  countermeasure is still there and the ciphertext is still correct. **This is a separate
  lesson from Act 3**, and the lab deliberately keeps the two claims apart: it is a failure
  of randomness, not of masking.
- **The balanced-constant trap.** A frozen constant of Hamming weight 4 drives the
  Hamming-weight correlation to *exactly* zero. An attack that reports nothing looks
  identical to a countermeasure that is working. This is why the lab pins its fixture and
  leads Act 4 with a single-bit distinguisher, which recovers the key for *any* fixed
  constant.
- **Re-masking that transiently unmasks.** Writing `state ^ mask ^ mIn` left to right puts
  the unmasked byte in a register for one instruction. The scheme on paper is untouched and
  a first-order probe reads the secret straight off.
- **Glitches — and this is the one that matters most.** A masking scheme can be *proven*
  secure in the probing model and still leak at first order in real hardware, because a
  combinational glitch can transiently compute a function of both shares at once. The proof
  said no single wire depends on the secret; the glitch does not respect the boundary the
  proof drew. This is why **threshold implementations** exist. **No glitch is simulated
  here, and none is faked** — inventing a hardware model in order to "demonstrate" a glitch
  leak would be a made-up result dressed as evidence, so the boundary is named instead.
- **Also outside the model:** transitions (real registers leak the Hamming *distance*
  between successive values) and coupling between neighbouring wires, either of which can
  recombine shares the probing model treats as separate; imperfect randomness short of a
  frozen mask; and masking orders above one.

- **Direct AES evidence shows why the model qualifier matters.** De Meyer, Reparaz and
  Bilgin's [2018 multiplicative-masking design](https://eprint.iacr.org/2018/865) reported
  no leakage detected in its tested univariate first-order and univariate/bivariate
  second-order evaluations with up to 50 million physical traces. Rahimi and Moradi's
  [2025 follow-up](https://eprint.iacr.org/2025/733) evaluated the same design at synthesized
  gate level with PROLEAD and reported first- and second-order dependencies from its
  Kronecker-delta randomness optimization under glitch- and transition-extended probing
  models. The first result is scoped non-detection, not proof of absence; the second is
  model-based leakage detection, not demonstrated physical key recovery. Together they show
  why formal arguments, physical tests and representation-level evaluation are complementary.

- **A passed order is not every order.** Fei et al.'s
  [masked WAGE evaluation](https://eprint.iacr.org/2020/1202) reports first-order TVLA
  non-detection for its tested setup and leaves higher-order physical experiments as future
  work. That result supports the tested order and setup, not a blanket higher-order claim.

- **A negative leakage test is not a security guarantee.** [Buschkowski, Höher and Güneysu, *Sparse Secrets, Dense Problems*, ePrint 2026/2509 (17 October 2026; preprint)](https://eprint.iacr.org/2026/2509) report a profiled horizontal attack on a masked HQC FPGA multiplier. With 200 traces it locates secret nonzero positions 
```

**Claims tested** (e2e/claims.spec.ts, 51 test(s)):

- `exact distribution lesson exposes the blind summaries and preserves its controls` — e2e/claims.spec.ts:33
    - :36 `toHaveCount` expected `5` _(literal)_
    - :37 `toContainText` expected `'75.000%'` _(literal)_
    - :38 `toContainText` expected `'50.000%'` _(literal)_
    - :39 `toContainText` expected `'Matching summary, different distributions'` _(literal)_
    - :40 `toContainText` expected `'distance = 1.000000'` _(literal)_
    - :41 `toContainText` expected `'first three moments match while the fourth exposes'` _(literal)_
    - :44 `toContainText` expected `'Matching summary'` _(literal)_
    - :47 `toContainText` expected `'A = 44, B = 41'` _(literal)_
    - :48 `toContainText` expected `'This summary distinguishes'` _(literal)_
    - :50 `toHaveCount` expected `13` _(literal)_
    - :51 `toContainText` expected `'distance = 1.000000'` _(literal)_
    - :53 `toContainText` expected `'Same-distribution control'` _(literal)_
    - :54 `toContainText` expected `'complete distributions and every raw moment are identical'` _(literal)_
    - :55 `toContainText` expected `'first three moments match while the fourth exposes'` _(literal)_
    - :56 `toEqual` expected `await page.locator('#moments-b li').allTextContents()` _(expression)_
    - :58 `toHaveValue` expected `'1'` _(literal)_
    - :59 `toHaveValue` expected `'0'` _(literal)_
    - :60 `toHaveValue` expected `'1'` _(literal)_
    - :61 `toContainText` expected `'Matching summary'` _(literal)_
    - :66 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :101 `expect` expected _no expected value_ _(none)_
    - :107 `toHaveText` expected `'Masked Core'` _(literal)_
- `the page renders what it claims to render` — e2e/claims.spec.ts:110
- `one h1, one main, one banner, the skip target and the scripture line` — e2e/claims.spec.ts:111
    - :112 `toHaveCount` expected `1` _(literal)_
    - :113 `toHaveCount` expected `1` _(literal)_
    - :114 `toHaveCount` expected `1` _(literal)_
    - :115 `toHaveAttribute` expected `'href', '#app'` _(expression)_
    - :116 `toHaveAttribute` expected `'data-theme', 'dark'` _(expression)_
    - :117 `toHaveText` expected _no expected value_ _(none)_
    - :120 `toHaveCount` expected `7` _(literal)_
- `the leakage model is stated persistently, not only in the Scope tab` — e2e/claims.spec.ts:123
    - :127 `toBeVisible` expected _no expected value_ _(none)_
    - :128 `toContainText` expected `'Hamming weight'` _(literal)_
    - :129 `toContainText` expected `'not modelled here'` _(literal)_
    - :130 `toContainText` expected `'Not production crypto'` _(literal)_
    - :131 `toBe` expected `true` _(expression)_
- `THE HIDDEN PROBE: an inactive tabpanel is hidden AND not painted` — e2e/claims.spec.ts:134
    - :143 `toEqual` expected `[]` _(expression)_
- `The split — the mechanism, cross-checked` — e2e/claims.spec.ts:147
- `the two printed shares XOR back to the printed secret` — e2e/claims.spec.ts:148
    - :156 `toBe` expected `secret ^ mask` _(expression)_
    - :157 `toBe` expected `secret` _(expression)_
- `the printed Hamming weights match a popcount of the printed bytes` — e2e/claims.spec.ts:160
    - :168 `toBe` expected `byte.toString(2).padStart(8, '0')` _(expression)_
    - :169 `toBe` expected `bits.split('').filter((c) => c === '1').length` _(expression)_
    - :170 `toBe` expected `HW[byte]` _(expression)_
- `the measured mean product equals -(1/2)(HW(v) - 4), re-derived here` — e2e/claims.spec.ts:173
    - :182 `toBeCloseTo` expected `-0.5 * (HW[secret] - 4), 4` _(expression)_
    - :183 `toContainText` expected `'Identical'` _(literal)_
- `the marginals do not move when the secret does, and the joint does` — e2e/claims.spec.ts:186
    - :197 `toContainText` expected `'0xff'` _(literal)_
    - :201 `toBe` expected `m0` _(expression)_
    - :202 `toBe` expected `j0` _(expression)_
    - :203 `toContainText` expected `'slope -1.000'` _(literal)_
- `a balanced secret makes the joint line flat, and the page says why` — e2e/claims.spec.ts:206
    - :210 `toContainText` expected `'slope 0.000'` _(literal)_
    - :211 `toContainText` expected `'exactly flat'` _(literal)_
    - :212 `toContainText` expected `'blind spot'` _(literal)_
    - :213 `toBe` expected `0` _(literal)_
- `Masked AES — the construction tells the truth` — e2e/claims.spec.ts:217
- `the round-key example updates exactly one of the two shares` — e2e/claims.spec.ts:218
    - :221 `toContainText` expected `'into one share'` _(literal)_
    - :227 `expect` expected _no expected value_ _(none)_
    - :229 `toBe` expected `state` _(expression)_
    - :230 `toBe` expected `valueShare ^ key` _(expression)_
    - :231 `toBe` expected `mask` _(expression)_
    - :232 `toBe` expected `result` _(expression)_
    - :233 `toBe` expected `state ^ key` _(expression)_
- `the unmasked output is the published ciphertext, and the masked state is not` — e2e/claims.spec.ts:236
    - :247 `expect` expected _no expected value_ _(none)_
    - :248 `toBe` expected `vector!.ciphertext` _(expression)_
    - :256 `toBe` expected `out` _(expression)_
    - :257 `toBe` expected `out` _(expression)_
- `the recomputed table row satisfies S'[x^mIn] = SBOX[x]^mOut, checked against SBOX here` — e2e/claims.spec.ts:260
    - :267 `toBe` expected `SBOX[x]` _(expression)_
    - :268 `toBe` expected `x ^ mIn` _(expression)_
    - :269 `toBe` expected `SBOX[x] ^ mOut` _(expression)_
    - :270 `toBe` expected `expected` _(expression)_
    - :271 `toContainText` expected `'Table property holds'` _(literal)_
- `every published vector passes, and the count in the verdict matches the rows` — e2e/claims.spec.ts:274
    - :281 `toBe` expected `rows` _(expression)_
    - :282 `toBe` expected `BLOCK_VECTORS.length` _(expression)_
    - :283 `toBe` expected `rows` _(expression)_
    - :284 `toBe` expected `rows * 2` _(expression)_
- `a frozen mask still produces the right ciphertext, and the page says that is not the tell` — e2e/claims.spec.ts:287
    - :292 `toBe` expected `BLOCK_VECTORS.find((v) => v.plaintext === pt)!.ciphertext` _(expression)_
    - :293 `toContainText` expected `'no longer protecting anything'` _(literal)_
    - :294 `toContainText` expected `'Correctness is not the tell'` _(literal)_
- `The bench — the acts, and what each verdict claims` — e2e/claims.spec.ts:298
- `changing settings retires completed and in-flight evidence` — e2e/claims.spec.ts:299
    - :303 `toBeVisible` expected _no expected value_ _(none)_
    - :306 `toContainText` expected `'Retired'` _(literal)_
    - :307 `toHaveCount` expected `0` _(literal)_
    - :313 `toContainText` expected `'Retired'` _(literal)_
    - :314 `toBeEnabled` expected _no expected value_ _(none)_
    - :316 `toHaveCount` expected `0` _(literal)_
- `Act 1 recovers the key, and the verdict agrees with the readout and the table` — e2e/claims.spec.ts:319
    - :324 `toBeVisible` expected _no expected value_ _(none)_
    - :331 `toBe` expected `real` _(expression)_
    - :332 `toBe` expected `'1 of 256'` _(literal)_
    - :334 `toBe` expected `'1'` _(literal)_
    - :335 `toBe` expected `real` _(expression)_
    - :339 `toBe` expected `parseInt(keyHex.slice(0, 2), 16)` _(expression)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :346 `expect` expected _no expected value_ _(none)_
    - :348 `toEqual` expected `[claim.band[0], claim.band[1]]` _(expression)_
- `Act 2 does NOT recover it, and the page says blind rather than slow` — e2e/claims.spec.ts:351
    - :356 `toBeVisible` expected _no expected value_ _(none)_
    - :357 `expect` expected _no expected value_ _(none)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :359 `expect` expected _no expected value_ _(none)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
- `Act 3 recovers it, with the NEGATIVE sign the combining identity predicts` — e2e/claims.spec.ts:369
    - :373 `toBeVisible` expected _no expected value_ _(none)_
    - :380 `expect` expected _no expected value_ _(none)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :386 `expect` expected _no expected value_ _(none)_
- `the same attack on the WRONG mask sample fails — so the pair is doing the work` — e2e/claims.spec.ts:389
    - :395 `expect` expected _no expected value_ _(none)_
    - :396 `expect` expected _no expected value_ _(none)_
- `the cost ratio between Act 1 and Act 3, measured from the page, clears the floor` — e2e/claims.spec.ts:399
    - :410 `expect` expected _no expected value_ _(none)_
- `the bench fails closed, and names the cause` — e2e/claims.spec.ts:414
    - :419 `toBeVisible` expected _no expected value_ _(none)_
- `a malformed key: named cause, aria-invalid, and NO stale result left standing` — e2e/claims.spec.ts:422
    - :425 `toContainText` expected `FAILURES.keyNotHex` _(expression)_
    - :426 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :429 `toHaveCount` expected `0` _(literal)_
    - :430 `toBeHidden` expected _no expected value_ _(none)_
    - :431 `toBeHidden` expected _no expected value_ _(none)_
- `a key of the wrong length names a DIFFERENT cause than non-hex` — e2e/claims.spec.ts:434
    - :437 `toContainText` expected `FAILURES.keyWrongLength` _(expression)_
    - :438 `toBe` expected `FAILURES.keyNotHex` _(expression)_
- `a trace count below the floor and above the ceiling name different causes` — e2e/claims.spec.ts:441
    - :444 `toContainText` expected `FAILURES.traceCountTooLow` _(expression)_
    - :447 `toContainText` expected `FAILURES.traceCountTooHigh` _(expression)_
- `noise outside the modelled range is refused` — e2e/claims.spec.ts:450
    - :453 `toContainText` expected `FAILURES.noiseOutOfRange` _(expression)_
- `combining a sample with itself is refused, and says why that cannot work` — e2e/claims.spec.ts:456
    - :460 `toContainText` expected `FAILURES.samePairSamples` _(expression)_
- `controls that do not apply to the chosen attack are not on the page` — e2e/claims.spec.ts:463
    - :464 `toBeHidden` expected _no expected value_ _(none)_
    - :465 `toBeHidden` expected _no expected value_ _(none)_
    - :467 `toBeVisible` expected _no expected value_ _(none)_
    - :468 `toBeHidden` expected _no expected value_ _(none)_
- `Frozen mask — the pinned fixture and the trap` — e2e/claims.spec.ts:472
- `the default constant is the pinned one, and its prediction is re-derived here` — e2e/claims.spec.ts:485
    - :490 `toBe` expected `FROZEN_FIXTURE.pinned` _(expression)_
    - :496 `toBeCloseTo` expected `predicted, 6` _(expression)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :502 `toContainText` expected `'Prediction matched'` _(literal)_
- `the predicted bench correlation is the product of the two other printed rows` — e2e/claims.spec.ts:505
    - :515 `toBeCloseTo` expected `measured / ratio, 3` _(expression)_
    - :516 `expect` expected _no expected value_ _(none)_
- `THE TRAP: a balanced constant silences the CPA while the bit attack still works` — e2e/claims.spec.ts:519
    - :522 `expect` expected _no expected value_ _(none)_
    - :525 `toBe` expected `0` _(literal)_
    - :530 `expect` expected _no expected value_ _(none)_
    - :531 `expect` expected _no expected value_ _(none)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :535 `expect` expected _no expected value_ _(none)_
- `the control rows fail on BOTH attacks, so a failure means broken randomness` — e2e/claims.spec.ts:538
    - :543 `toHaveLength` expected `2` _(literal)_
    - :544 `expect` expected _no expected value_ _(none)_
- `RETIREMENT: changing the constant clears the stale verdict and says it was retired` — e2e/claims.spec.ts:547
    - :550 `toBeVisible` expected _no expected value_ _(none)_
    - :552 `toContainText` expected `'Retired'` _(literal)_
    - :553 `toHaveCount` expected `0` _(literal)_
    - :554 `toHaveCount` expected `0` _(literal)_
- `NO-OP GUARD: re-selecting the SAME constant does not retire a fresh verdict` — e2e/claims.spec.ts:557
    - :560 `toBeVisible` expected _no expected value_ _(none)_
    - :562 `toBeVisible` expected _no expected value_ _(none)_
    - :563 `toContainText` expected `'Retired'` _(literal)_
- `Cost — the recorded claims, and reproducing one` — e2e/claims.spec.ts:567
- `the printed table matches the recorded claim set exactly` — e2e/claims.spec.ts:568
    - :571 `toHaveLength` expected `DISCLOSURE_CLAIMS.length + NON_DISCLOSURE_CLAIMS.length` _(expression)_
    - :574 `expect` expected _no expected value_ _(none)_
    - :575 `expect` expected _no expected value_ _(none)_
    - :576 `expect` expected _no expected value_ _(none)_
    - :580 `expect` expected _no expected value_ _(none)_
    - :583 `expect` expected _no expected value_ _(none)_
- `the headline multiplier is the ratio of two numbers in its own table` — e2e/claims.spec.ts:589
    - :595 `toBe` expected `Math.round(second / first)` _(expression)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :599 `expect` expected _no expected value_ _(none)_
    - :600 `expect` expected _no expected value_ _(none)_
- `reproducing a negative claim in the browser reaches the same answer` — e2e/claims.spec.ts:605
    - :615 `toContainText` expected `'Held'` _(literal)_
    - :616 `toContainText` expected `'no disclosure'` _(literal)_
    - :628 `toContainText` expected `'no disclosure'` _(literal)_
    - :629 `toContainText` expected `'SILENT — NOT PROTECTED'` _(literal)_
    - :630 `toHaveCount` expected `0` _(literal)_
    - :632 `toContainText` expected _no expected value_ _(none)_
- `RETIREMENT: changing the claim clears the previous reproduction` — e2e/claims.spec.ts:637
    - :647 `toContainText` expected `'Retired'` _(literal)_
- `Scope — the honesty the rest of the page depends on` — e2e/claims.spec.ts:651
- `names what is real, what is simulated, and what it does not prove` — e2e/claims.spec.ts:652
    - :655 `toContainText` expected `'Not production crypto'` _(literal)_
    - :656 `toContainText` expected `'Real'` _(literal)_
    - :657 `toContainText` expected `'Simulated'` _(literal)_
    - :658 `toContainText` expected `'What this page does NOT prove'` _(literal)_
    - :659 `toContainText` expected `'The power traces'` _(literal)_
- `the glitch note is present and explicitly NOT simulated` — e2e/claims.spec.ts:662
    - :665 `toContainText` expected `'glitch'` _(literal)_
    - :666 `toContainText` expected `'threshold implementations'` _(literal)_
    - :667 `toBeVisible` expected _no expected value_ _(none)_
    - :668 `toContainText` expected `'none is faked'` _(literal)_
- `keeps empirical fixture evidence separate from hardware and proof claims` — e2e/claims.spec.ts:671
    - :674 `toContainText` expected `'perfectly aligned, known sample positions'` _(literal)_
    - :675 `toContainText` expected `'fixture-specific'` _(literal)_
    - :676 `toContainText` expected `'not a proof of implementation security'` _(literal)_
    - :677 `toContainText` expected `'correctness, non-completeness, and uniformity or re-masking'` _(literal)_
    - :678 `toContainText` expected `'What transfers is the shape'` _(literal)_
    - :679 `toContainText` expected `'a glitch has nothing to recombine'` _(literal)_
- `pairs non-detection with the later model-based AES finding without overclaiming either` — e2e/claims.spec.ts:682
    - :685 `toContainText` expected `'no leakage detected'` _(literal)_
    - :686 `toContainText` expected `'50 million physical traces'` _(literal)_
    - :687 `toContainText` expected `'not proof that leakage is absent'` _(literal)_
    - :688 `toContainText` expected `'PROLEAD'` _(literal)_
    - :689 `toContainText` expected `'model-based leakage detection, not demonstrated physical key recovery'` _(literal)_
    - :690 `toContainText` expected `'first-order TVLA non-detection supports only that tested order and setup'` _(literal)_
- `the two failures are kept apart as separate claims` — e2e/claims.spec.ts:693
    - :697 `toContainText` expected `'failure of RANDOMNESS'` _(literal)_
    - :698 `toContainText` expected `'separate claim'` _(literal)_
    - :700 `toContainText` expected `'about randomness, not about masking'` _(literal)_
- `the within-encryption overclaim is explicitly disclaimed` — e2e/claims.spec.ts:703
    - :711 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :712 `toContainText` expected `/WITHIN a single encryption/i` _(regex)_
    - :713 `toContainText` expected `'horizontal'` _(literal)_
    - :714 `toContainText` expected `'overclaim'` _(literal)_
- `the fixture printed on the Cost tab is the fixture the claims were recorded against` — e2e/claims.spec.ts:717
    - :720 `expect` expected _no expected value_ _(none)_
    - :721 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (22721 bytes)
- `scripts/challenge-mutations.mjs` (13653 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 30191 bytes):

```markdown
**Correlation power analysis pulls an AES-128 key byte out of a few hundred simulated
traces. In the finite seeded first-order trial, Boolean masking leaves the modeled byte unresolved. Then a
second-order combining function pulls the same byte back out.** Masking is a price, not a
wall — and this lab measures the price.

> **Not production crypto — a teaching demo.** The AES-128, the masking, and the statistics
> are real; the power traces are **simulated** from the real ciphers' real intermediate
> values. Everything runs in your browser with no backend, against a published test-vector
> key. See [What Can Go Wrong](#what-can-go-wrong) and the in-page Scope tab for exactly
> what is real, what is modelled, and what this does **not** prove.
```

Full README: https://github.com/systemslibrarian/crypto-lab-masked-core/blob/HEAD/README.md

---

## Hidden Bit

- **slug**: `crypto-lab-hidden-bit`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hidden-bit
- **live**: https://systemslibrarian.github.io/crypto-lab-hidden-bit/
- **commit_sha**: `a3762b129ab225d22d574a137830244ad31c3b10` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #e4572e
- **MISSING FIELDS**: verification

**Name (H1)**: Hidden Bit  — _read from index.html_

**Subtitle**: Security games · Student-written attacks · Adjacent hybrids  — _read from index.html_

**Description**: Run hidden-bit games over real primitives, write your own distinguishing attack, and connect experimental results with a precise security definition. Explore adjacent hybrids and bounded hard-core-predicate reconstruction in the later exhibits.  — _read from index.html_

**Why it matters**: Every "provably secure" claim in this lab is a sentence about a game like this one. Knowing what the game can show — a break — and what it cannot — safety — is the difference between reading a security proof and being reassured by a histogram.  — _read from index.html_

**Card copy**: Test selected security games, trace an AES-based GGM tree, account for adjacent AES hybrids, run a bounded hard-core-predicate reconstruction, and compare target-before-key with key-first collision games. Write bounded Python adversaries and collision programs in the Challenge. Each result states its attacker, assumptions and scope.

**Chips**: IND-CPA · EUF-CMA · PRP/PRF Switching · DDH Reduction · Multi-Key Toy · Adjacent Hybrids · Goldreich–Levin · Target Collision

**Implements**: AES `src/game/lecture/primitives.ts:12`, AES-CBC `src/schemes/aes-modes.ts:37`, AES-CTR `src/schemes/aes-modes.ts:47`, AES-ECB `src/schemes/aes-modes.ts:30`, AES-GCM `src/schemes/aes-modes.ts:59`, Davies-Meyer `src/game/lecture/exercises.ts:268`, DES `src/game/lecture/des/des.ts:176`, Diffie-Hellman `src/reduction/ddh.ts:74`, ECDSA `src/schemes/ecdsa.ts:12`, Ed25519 `src/schemes/ed25519.ts:8`, ElGamal `src/schemes/elgamal.ts:51`, FF1 `src/game/lecture/exercises.ts:187`, Hash-to-curve `src/schemes/elgamal.ts:29`, HMAC `src/game/lecture/primitives.ts:32`, P-256 `src/kats.ts:22`, ristretto255 `src/schemes/elgamal.ts:50`, RSA `src/schemes/rsa-textbook.ts:84`, RSA-OAEP `src/schemes/rsa-oaep.ts:11`, RSA-PSS `src/schemes/rsa-pss.ts:7`, secp256k1 `src/schemes/ecdsa.ts:12`, SHA-256 `src/game/lecture/primitives.ts:27`

**Attacks shown**: Birthday bound `src/game/lecture/exercises.ts:138`, Brute force `src/game/tcr.ts:449`, Chosen-ciphertext attack `src/adversaries/cca-elgamal.ts:22`, Chosen-plaintext attack `src/adversaries/beast.ts:23`, Ciphertext malleability `src/adversaries/cca-elgamal.ts:18`, Collision attack `src/game/tcr.ts:442`, Signature malleability `src/adversaries/ecdsa-high-s.ts:26`

**References**: AES-XTS, CMAC, Goldwasser–Micali, ML-KEM, SHA-512

**Standards body**: IETF, NIST, SECG

**Implementation**: WebCrypto / @noble / TypeScript / Python cryptography

**Spec citations, exactly as written**:

- `10.1007/3-540-44987-6_32` — first seen README.md:299 (2×)
- `10.1007/3-540-45708-9_21` — first seen README.md:298 (2×)
- `10.1007/bfb0055716` — first seen README.md:294 (2×)
- `10.1016/0022-0000(84` — first seen README.md:292 (2×)
- `10.1109/SFCS.1997.646128` — first seen README.md:297 (2×)
- `10.1137/0217022` — first seen README.md:295 (2×)
- `10.1145/100216.100269` — first seen README.md:71 (1×)
- `10.1145/2976749.2978390` — first seen README.md:296 (2×)
- `10.1145/73007.73011` — first seen README.md:70 (1×)
- `10.1145/996943.996945` — first seen README.md:293 (2×)
- `CRYPTO ’98` — first seen README.md:294 (2×)
- `CRYPTO 1991` — first seen README.md:278 (1×)
- `CRYPTO 1997` — first seen README.md:73 (1×)
- `CRYPTO 1998` — first seen README.md:279 (1×)
- `CRYPTO 2002` — first seen README.md:298 (2×)
- `crypto1998` — first seen README.md:279 (1×)
- `doi.org/10.1007/3-540-44987-6_32` — first seen README.md:299 (2×)
- `doi.org/10.1007/3-540-45708-9_21` — first seen README.md:298 (2×)
- `doi.org/10.1007/3-540-46766-1_35` — first seen README.md:278 (1×)
- `doi.org/10.1007/978-3-030-71522-9_624` — first seen README.md:62 (1×)
- `doi.org/10.1007/bfb0055716` — first seen README.md:294 (2×)
- `doi.org/10.1016/0022-0000(84` — first seen README.md:277 (3×)
- `doi.org/10.1109/SFCS.1997.646128` — first seen README.md:297 (2×)
- `doi.org/10.1137/0217017` — first seen README.md:280 (1×)
- `doi.org/10.1137/0217022` — first seen README.md:295 (2×)
- `doi.org/10.1145/2976749.2978390` — first seen README.md:296 (2×)
- `doi.org/10.1145/996943.996945` — first seen README.md:293 (2×)
- `eprint.iacr.org/1997/009` — first seen README.md:73 (1×)
- `eprint.iacr.org/2004/331` — first seen README.md:88 (2×)
- `eprint.iacr.org/2004/332` — first seen README.md:88 (2×)
- `eprint.iacr.org/2018/136` — first seen README.md:61 (1×)
- `EUROCRYPT 2001` — first seen README.md:299 (2×)
- `EUROCRYPT 2006` — first seen README.md:281 (1×)
- `FIPS 197` — first seen README.md:13 (6×)
- `NIST SP 800-38A` — first seen tools/derive-independent-fixtures.mjs:61 (1×)
- `RFC 4231` — first seen tools/derive-independent-fixtures.mjs:63 (1×)
- `RFC 4493` — first seen tools/derive-independent-fixtures.mjs:62 (1×)
- `RFC 6979` — first seen README.md:157 (5×)
- `RFC 8032` — first seen README.md:157 (5×)
- `rfc4231` — first seen tools/derive-independent-fixtures.mjs:63 (4×)
- `rfc4493` — first seen tools/derive-independent-fixtures.mjs:62 (8×)
- `rfc6979` — first seen README.md:284 (1×)
- `rfc8032` — first seen README.md:284 (1×)

**README — What Can Go Wrong**:

```text
- **Deterministic encryption leaks equality.** Textbook RSA and AES-ECB let re-encryption identify the challenge exactly.
- **Predictable CBC IVs leak the first block.** Chaining the previous ciphertext tail into the next IV gives the BEAST-style adversary a chosen-plaintext equality test.
- **Malleable ciphertexts defeat the CCA game.** ElGamal permits a related ciphertext whose decryption reveals a related group element even though the exact challenge is refused.
- **Algebraic signatures invite forgeries.** Textbook RSA signatures preserve multiplication and blinding.
- **ECDSA has two valid $s$ values.** A plain verifier accepts $(r,n-s)$; canonical low-S verification removes that encoding malleability. [BIP-146](https://github.com/bitcoin/bips/blob/master/bip-0146.mediawiki) is a closed proposal that documents the rule and its relay-policy history, not a claim that this lab implements Bitcoin consensus.
- **Finite samples fluctuate.** Every advantage estimate carries a Wilson 95% interval; the switching chart uses a separately displayed conservative alarm tolerance.
- **The game definition changes the question.** The three original student exercises use real-vs-random-string (`IND$-CPA`): real ciphertexts versus fresh uniform strings on every call, including repeated messages. The original IND-CPA exhibit compares encryptions of a chosen left or right message. A claim about one game must identify its oracle and resources. Within each of these distinguishing trials the key and challenge bit are fixed; between trials both are fresh. The lecture exercises state their own game definitions; their collision games have no hidden bit.
- **A reference formula belongs to a reference attack.** The toy-ECB prediction $p=31/32$, $\operatorname{Adv}=15/16$ describes the one-query repeated-block program. The exposed-bit prediction $p=3/4$, $\operatorname{Adv}=1/2$ describes its one-query program. A two-query XOR test exploits the fixed mask, while eight low-bit checks exploit independent random-world bits; each specified strategy has $p=511/512$ and advantage $255/256$. Those calculations are not upper bounds for arbitrary code.
- **Dropping failed games can manufacture success.** Rule (b) invalidates the entire preset batch after any error, timeout, invalid query or guess, or cancellation. Completed counts remain diagnostic; no estimate or confidence interval is reported for the selected prefix. The worksheet gives the exact abstaining program and the 1,000-game regression scenario.
- **Selecting a favorable rerun changes the evidence.** The page counts attempted, completed, failed, and stopped batches for the same exact code and construction during the current session. Settings changes and editing away and back do not erase those counts. Reloading clears them, and changed source text creates a distinct entry. The history is a teaching aid; a single-batch 95% interval does not adjust for choosing among repeated attempts.
- **Single-key claims need their own multi-key analysis.** The toy's $Q\epsilon$ ceiling is a union bound on its independent, publicly marked rare events. Real security definitions and reductions may have different resource accounting and tighter bounds. See Bellare, Boldyreva and Micali, [*Public-Key Encryption in a Multi-User Setting*](https://cseweb.ucsd.edu/~mihir/papers/musu.pdf), and Bose, Hoang and Tessaro, [*Revisiting AES-GCM-SIV: Multi-user Security, Faster Key Derivation, and Better Bounds*](https://eprint.iacr.org/2018/136).
- **Winning one order of play says nothing about the other.** Collision resistance hands the adversary the key before it picks anything; target collision resistance makes it commit the target first. On the planted toy, both the direct planted-pair strategy and the exhaustive scan win target-first for 2 of 256 keys and key-first for all 256; the committed target therefore survives 254 of 256 target-first keys. This fixed, length-preserving 8-to-8-bit model illustrates challenge order only
```

**Claims tested** (e2e/claims.spec.ts, 28 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:82
    - :82 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:83
    - :83 `toHaveText` expected `'Hidden Bit'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:106
    - :106 `toContainText` expected `'Fresh result', { timeout: 90_000 }` _(expression)_
- `headline advantage and ledger are independently consistent` — e2e/claims.spec.ts:113
    - :120 `toBe` expected `trials` _(expression)_
    - :121 `toBe` expected `20` _(literal)_
    - :122 `toBe` expected `0` _(literal)_
    - :123 `toBeCloseTo` expected `(2 * wins) / trials - 1, 12` _(expression)_
- `changing an input retires a result while a no-op does not` — e2e/claims.spec.ts:127
    - :131 `toBe` expected `freshText` _(expression)_
    - :133 `toContainText` expected `'retired'` _(literal)_
    - :134 `toHaveText` expected `'0'` _(literal)_
    - :135 `toContainText` expected `'READY FOR AN ADVERSARY'` _(literal)_
- `negative claim survives green KATs and two misleading flat lines` — e2e/claims.spec.ts:138
    - :141 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :148 `toContainText` expected _no expected value_ _(none)_
    - :151 `toHaveAttribute` expected `'data-done', 'true'` _(expression)_
    - :152 `toHaveAttribute` expected `'data-done', 'true'` _(expression)_
    - :155 `expect` expected _no expected value_ _(none)_
- `ECDSA values reconstruct the accepted high-S twin` — e2e/claims.spec.ts:158
    - :162 `toContainText` expected `'Fresh result'` _(literal)_
    - :170 `expect` expected _no expected value_ _(none)_
    - :173 `expect` expected _no expected value_ _(none)_
    - :186 `expect` expected _no expected value_ _(none)_
    - :187 `toBe` expected `SECP_N` _(expression)_
    - :188 `toBe` expected `n - s` _(expression)_
    - :189 `toBe` expected `r` _(expression)_
    - :190 `toBe` expected `malleatedS` _(expression)_
    - :191 `expect` expected _no expected value_ _(none)_
    - :200 `toBe` expected `true` _(expression)_
    - :206 `toContainText` expected `'VERIFIES — AND IS A NEW SIGNATURE ON A QUERIED MESSAGE'` _(literal)_
    - :212 `toBe` expected `true` _(expression)_
    - :220 `toHaveText` expected _no expected value_ _(none)_
    - :223 `toHaveText` expected _no expected value_ _(none)_
- `displayed textbook RSA forgeries verify on unqueried messages` — e2e/claims.spec.ts:229
    - :234 `toContainText` expected `'Fresh result'` _(literal)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :244 `toBe` expected `message` _(expression)_
    - :245 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
- `switching rows match the formula and stay under bound plus tolerance` — e2e/claims.spec.ts:249
    - :257 `toContainText` expected `'Fresh switching curve', {` _(expression)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :273 `toBeCloseTo` expected `(q * (q - 1)) / (2 * 2 ** bits), 5` _(expression)_
    - :274 `expect` expected _no expected value_ _(none)_
- `GGM tree follows independent AES branches and exposes the repeated-seed failure` — e2e/claims.spec.ts:278
    - :280 `toBeVisible` expected _no expected value_ _(none)_
    - :281 `toHaveCount` expected `2` _(literal)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :297 `toHaveText` expected `expected` _(expression)_
    - :298 `toHaveText` expected _no expected value_ _(none)_
    - :305 `toEqual` expected `Array(8).fill(hex)` _(expression)_
    - :309 `toBe` expected `hex` _(expression)_
    - :310 `toContainText` expected `'state 0x${newHex}'` _(expression)_
    - :339 `toContainText` expected `'Fresh reduction run', { timeout: 90_000 }` _(expression)_
- `DDH wrapper reports the stated factor within its displayed interval` — e2e/claims.spec.ts:342
    - :349 `expect` expected _no expected value_ _(none)_
    - :350 `expect` expected _no expected value_ _(none)_
    - :353 `toEqual` expected `[200, 100, 100]` _(expression)_
    - :364 `toHaveText` expected `three(a)` _(expression)_
    - :365 `toHaveText` expected `three(a)` _(expression)_
    - :366 `toHaveText` expected `span(aLow, aHigh)` _(expression)_
    - :367 `toHaveText` expected `three(b)` _(expression)_
    - :368 `toHaveText` expected `three(b)` _(expression)_
    - :369 `toHaveText` expected `span(bLow, bHigh)` _(expression)_
    - :370 `toHaveText` expected `three(a / 2)` _(expression)_
    - :371 `toHaveText` expected `span(aLow / 2, aHigh / 2)` _(expression)_
    - :372 `toHaveText` expected `three(b - a / 2)` _(expression)_
    - :373 `toHaveText` expected `span(gapLow, gapHigh)` _(expression)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
- `DDH null control is labelled, and a run too small to tell gets no verdict` — e2e/claims.spec.ts:379
    - :381 `toHaveValue` expected `'random'` _(literal)_
    - :382 `toHaveText` expected `'Random guess (null control)'` _(literal)_
    - :383 `toBeVisible` expected _no expected value_ _(none)_
    - :384 `toContainText` expected `'its true edge is 0'` _(literal)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :393 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :394 `toContainText` expected `'AGREES'` _(literal)_
    - :396 `toHaveAttribute` expected `'data-tone', 'neutral'` _(expression)_
    - :397 `toContainText` expected `'THIS RUN IS TOO SMALL TO TELL'` _(literal)_
    - :398 `toContainText` expected `/Try about [\d,]+ trials or more\./` _(regex)_
    - :400 `toContainText` expected `'Null control'` _(literal)_
    - :404 `toBeHidden` expected _no expected value_ _(none)_
    - :406 `toContainText` expected `'Null control'` _(literal)_
    - :407 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
- `adjacent AES hybrids and executable oracle boundaries are independently checkable` — e2e/claims.spec.ts:410
    - :416 `toBe` expected `5` _(literal)_
    - :417 `expect` expected _no expected value_ _(none)_
    - :430 `toBe` expected `'48'` _(literal)_
    - :431 `toBe` expected `'H5'` _(literal)_
    - :433 `toBe` expected _no expected value_ _(none)_
    - :443 `toBe` expected `'true'` _(literal)_
    - :452 `toHaveText` expected `independentAes` _(expression)_
    - :455 `toHaveText` expected `'yes'` _(literal)_
    - :456 `toHaveText` expected `'yes'` _(literal)_
    - :457 `toHaveText` expected `'2'` _(literal)_
    - :458 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :460 `toHaveText` expected `'allowed after 2 draws'` _(literal)_
    - :461 `toHaveText` expected _no expected value_ _(none)_
- `exposed predicate and Goldreich-Levin reconstruction match independent arithmetic` — e2e/claims.spec.ts:466
    - :468 `toBeEnabled` expected _no expected value_ _(none)_
    - :472 `toBe` expected `'10011010'` _(literal)_
    - :473 `toBe` expected `publicR[0]` _(expression)_
    - :474 `toBe` expected `publicR[0]` _(expression)_
    - :475 `toBe` expected `'256 / 256'` _(literal)_
    - :482 `toBe` expected `independentImage` _(expression)_
    - :483 `toBe` expected `publicR[0]` _(expression)_
    - :486 `toContainText` expected `'Fresh uniform reconstruction run', {` _(expression)_
    - :497 `toBe` expected `independentImage` _(expression)_
    - :498 `toBe` expected `'${correct} / ${total}'` _(expression)_
    - :499 `toBe` expected `epsilon` _(expression)_
    - :500 `toBe` expected `advantage` _(expression)_
    - :501 `toBe` expected `advantage` _(expression)_
    - :502 `toBe` expected `String(ell)` _(expression)_
    - :503 `toBe` expected `String(subsets)` _(expression)_
    - :504 `toBe` expected `String(2 ** ell)` _(expression)_
    - :507 `toBe` expected `String(queriesPerAttempt)` _(expression)_
    - :508 `toBe` expected `String(attempts * queriesPerAttempt)` _(expression)_
    - :510 `toHaveLength` expected `ell` _(expression)_
    - :511 `toMatch` expected `/^[01]{8}$/` _(regex)_
    - :513 `expect` expected _no expected value_ _(none)_
    - :520 `toBe` expected `independentImage` _(expression)_
- `exact CCA challenge is refused and hidden panels stay unpainted` — e2e/claims.spec.ts:528
    - :532 `toContainText` expected `'Fresh CCA2 result'` _(literal)_
    - :534 `toBe` expected `0` _(literal)_
    - :539 `toContainText` expected `'Fresh CCA2 result'` _(literal)_
    - :541 `toHaveText` expected `'1.000'` _(literal)_
    - :548 `toEqual` expected `[]` _(expression)_
    - :550 `toMatch` expected `/\bsecure\b/i` _(regex)_
- `every exhibit retires stale output and switching refuses excessive work` — e2e/claims.spec.ts:553
    - :558 `toContainText` expected `'Fresh CCA2 result'` _(literal)_
    - :560 `toHaveText` expected `'0'` _(literal)_
    - :561 `toContainText` expected `'NOT QUERIED YET'` _(literal)_
    - :566 `toContainText` expected `'Fresh result'` _(literal)_
    - :568 `toContainText` expected `'Previous transcript retired'` _(literal)_
    - :569 `toBeHidden` expected _no expected value_ _(none)_
    - :576 `toContainText` expected `'Fresh switching curve'` _(literal)_
    - :578 `toContainText` expected `'Previous curve retired'` _(literal)_
    - :579 `expect` expected _no expected value_ _(none)_
    - :584 `toContainText` expected `'the cap is 2,000,000'` _(literal)_
    - :589 `toContainText` expected `'Fresh reduction run'` _(literal)_
    - :591 `toHaveText` expected `'0.000'` _(literal)_
    - :592 `toContainText` expected `'RESULT RETIRED'` _(literal)_
- `all vulnerable choices are labelled and never selected by default` — e2e/claims.spec.ts:595
    - :596 `toHaveValue` expected `'rsa-oaep'` _(literal)_
    - :598 `expect` expected _no expected value_ _(none)_
    - :599 `expect` expected _no expected value_ _(none)_
    - :600 `expect` expected _no expected value_ _(none)_
    - :602 `toHaveValue` expected `'rsa-oaep-cca'` _(literal)_
    - :604 `toHaveValue` expected `'rsa-pss'` _(literal)_
- `the package versions claim names the pinned range and the audited versions` — e2e/claims.spec.ts:607
    - :614 `toBe` expected `pin` _(expression)_
    - :617 `expect` expected _no expected value_ _(none)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :622 `expect` expected _no expected value_ _(none)_
    - :625 `expect` expected _no expected value_ _(none)_
    - :628 `toEqual` expected `[pin.replace('^', ''), audits.curves, audits.ciphers]` _(expression)_
- `target-collision definitions distinguish the three notions and the signed pair` — e2e/claims.spec.ts:633
    - :636 `expect` expected _no expected value_ _(none)_
    - :637 `expect` expected _no expected value_ _(none)_
    - :638 `expect` expected _no expected value_ _(none)_
    - :639 `expect` expected _no expected value_ _(none)_
    - :640 `expect` expected _no expected value_ _(none)_
    - :642 `expect` expected _no expected value_ _(none)_
    - :643 `expect` expected _no expected value_ _(none)_
    - :647 `expect` expected _no expected value_ _(none)_
    - :648 `expect` expected _no expected value_ _(none)_
    - :652 `toBeVisible` expected _no expected value_ _(none)_
    - :654 `expect` expected _no expected value_ _(none)_
    - :655 `toContainText` expected `'key first, then both inputs'` _(literal)_
    - :656 `toContainText` expected `'uniformly sampled challenge'` _(literal)_
    - :657 `toContainText` expected `'target first, then the key, then the partner'` _(literal)_
    - :658 `toContainText` expected `'record every accepted or refused move that the selected strategy actually attempts'` _(literal)_
    - :663 `expect` expected _no expected value_ _(none)_
    - :664 `expect` expected _no expected value_ _(none)_
    - :665 `expect` expected _no expected value_ _(none)_
    - :666 `expect` expected _no expected value_ _(none)_
    - :672 `expect` expected _no expected value_ _(none)_
    - :673 `expect` expected _no expected value_ _(none)_
    - :674 `expect` expected _no expected value_ _(none)_
    - :675 `expect` expected _no expected value_ _(none)_
    - :676 `expect` expected _no expected value_ _(none)_
    - :677 `toContainText` expected `'No browser run of an 8-bit toy establishes or measures that'` _(literal)_
    - :683 `expect` expected _no expected value_ _(none)_
    - :684 `toHaveAttribute` expected _no expected value_ _(none)_
    - :688 `toHaveAttribute` expected _no expected value_ _(none)_
- `target-collision results retire when the configuration moves` — e2e/claims.spec.ts:694
    - :707 `expect` expected _no expected value_ _(none)_
    - :714 `toBe` expected `freshSample.text` _(expression)_
    - :715 `toContainText` expected `'uniform-key sample is unchanged'` _(literal)_
    - :726 `toContainText` expected `'Sample retired'` _(literal)_
    - :729 `toBe` expected `targetTranscript` _(expression)_
    - :730 `toBe` expected `collisionTranscript` _(expression)_
    - :731 `toContainText` expected `'game transcripts are unchanged'` _(literal)_
    - :734 `toContainText` expected `'retired'` _(literal)_
    - :737 `toContainText` expected `'Sample retired'` _(literal)_
- `target-collision sampler refuses budgets outside its teaching bound` — e2e/claims.spec.ts:747
    - :753 `toContainText` expected `'Trials must be an integer from 32 through 2,048'` _(literal)_
    - :755 `expect` expected _no expected value_ _(none)_
- `Challenge standard, old anchors and unchanged-value events preserve a completed result` — e2e/claims.spec.ts:758
    - :762 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :763 `toBeVisible` expected _no expected value_ _(none)_
    - :764 `toHaveURL` expected `/#challenge$/` _(regex)_
    - :766 `toHaveText` expected `'Challenge'` _(literal)_
    - :767 `toHaveAttribute` expected `'data-runner-release', '2026.12.29.1'` _(expression)_
    - :768 `toHaveAttribute` expected `'data-pyodide-version', '314.0.8'` _(expression)_
    - :769 `toEqual` expected `['title', 'goal', 'intro', 'reference', 'editor', 'execution', 'results', 'solution', 'share', 'kit']` _(expression)_
    - :770 `toBe` expected `true` _(expression)_
    - :771 `toHaveAttribute` expected `'href', '#challenge'` _(expression)_
    - :772 `toHaveCount` expected `0` _(literal)_
    - :776 `toHaveAttribute` expected `'data-state', 'complete', { timeout: 120_000 }` _(expression)_
    - :781 `toHaveAttribute` expected `'data-state', 'complete'` _(expression)_
    - :782 `toHaveAttribute` expected `'data-run-id', run!` _(expression)_
    - :783 `toHaveText` expected `before, { useInnerText: true }` _(expression)_
    - :784 `toHaveText` expected `'this run\n'` _(literal)_
    - :786 `toHaveAttribute` expected `'data-state', 'retired'` _(expression)_
    - :787 `toContainText` expected `'Run again'` _(literal)_
    - :788 `toHaveText` expected `'—'` _(literal)_
    - :789 `toBeHidden` expected _no expected value_ _(none)_
    - :790 `toHaveText` expected `''` _(literal)_
    - :792 `toHaveText` expected `'Build'` _(literal)_
    - :793 `toContainText` expected `'two different inputs'` _(literal)_
    - :794 `toBeHidden` expected _no expected value_ _(none)_
- `Challenge deliberate reruns get new identifiers while concurrent duplicate submissions are ignored` — e2e/claims.spec.ts:797
    - :818 `toHaveAttribute` expected `'data-run-id', first!` _(expression)_
    - :819 `toHaveAttribute` expected `'data-state', 'complete', { timeout: 120_000 }` _(expression)_
    - :820 `toHaveText` expected `'1'` _(literal)_
    - :821 `toBe` expected `10` _(literal)_
    - :824 `toBe` expected `first` _(expression)_
    - :825 `toHaveAttribute` expected `'data-state', 'complete'` _(expression)_
    - :826 `toHaveText` expected `'2'` _(literal)_
    - :827 `toHaveText` expected `'10'` _(literal)_
    - :828 `toBe` expected `20` _(literal)_
- `Challenge retired asynchronous work cannot paint over a newer run` — e2e/claims.spec.ts:831
    - :836 `toHaveText` expected `'1', { timeout: 120_000 }` _(expression)_
    - :843 `toHaveAttribute` expected `'data-state', 'retired'` _(expression)_
    - :846 `toHaveAttribute` expected `'data-state', 'step', { timeout: 120_000 }` _(expression)_
    - :848 `toHaveAttribute` expected `'data-run-id', current!` _(expression)_
    - :849 `toHaveText` expected `'1'` _(literal)_
    - :850 `toHaveText` expected `'new run\n'` _(literal)_
- `FAIL-CLOSED: Python student exception and wrong return type name their actual cause` — e2e/claims.spec.ts:853
    - :862 `toHaveAttribute` expected `'data-state', 'error', { timeout: 120_000 }` _(expression)_
    - :863 `toContainText` expected `message!` _(expression)_
    - :864 `toContainText` expected `'time limit'` _(literal)_
    - :865 `toHaveText` expected `'1'` _(literal)_
    - :866 `toHaveText` expected `'0'` _(literal)_
    - :867 `toHaveCount` expected `0` _(literal)_
- `FAIL-CLOSED: Python infinite loop is terminated and a later fresh run succeeds` — e2e/claims.spec.ts:871
    - :876 `toHaveAttribute` expected `'data-state', 'error', { timeout: 120_000 }` _(expression)_
    - :877 `toContainText` expected `'exceeded its 4000 ms time limit'` _(literal)_
    - :878 `toHaveCount` expected `0` _(literal)_
    - :881 `toHaveAttribute` expected `'data-state', 'step', { timeout: 120_000 }` _(expression)_
    - :882 `toHaveText` expected `'1'` _(literal)_
    - :883 `toHaveText` expected `'0'` _(literal)_
- `FAIL-CLOSED: caught oracle refusal cannot leave an unbounded Python worker alive` — e2e/claims.spec.ts:886
    - :891 `toHaveAttribute` expected `'data-state', 'error', { timeout: 120_000 }` _(expression)_
    - :892 `toContainText` expected `'Wrong length'` _(literal)_
    - :893 `toHaveCount` expected `0` _(literal)_
    - :896 `toHaveAttribute` expected `'data-state', 'step', { timeout: 120_000 }` _(expression)_
- `FAIL-CLOSED: a stalled Python download hits the external startup deadline and retries cleanly` — e2e/claims.spec.ts:899
    - :912 `toHaveAttribute` expected `'data-state', 'error'` _(expression)_
    - :913 `toContainText` expected `'downloading and starting within 90 seconds'` _(literal)_
    - :914 `toHaveAttribute` expected `'href', /python-kit\.zip$/` _(expression)_
    - :915 `toHaveText` expected `'0'` _(literal)_
    - :922 `toHaveAttribute` expected `'data-state', 'step', { timeout: 120_000 }` _(expression)_

**Mutation records** (14 file(s)):

- `docs/evidence/challenger-mutations-attempt-1.json` (57452 bytes)
- `docs/evidence/challenger-mutations-attempt-1.log` (3130 bytes)
- `docs/evidence/challenger-mutations-local.json` (79922 bytes)
- `docs/evidence/challenger-mutations-local.log` (2802 bytes)
- `docs/evidence/challenger-mutations-timing.json` (854 bytes)
- `docs/evidence/challenger-mutations.json` (25007 bytes)
- `docs/evidence/mutation-attempt-1-timing.json` (1346 bytes)
- `docs/evidence/mutation-classification-fixtures.json` (463 bytes)
- `docs/evidence/mutation-postvalidation.json` (32983 bytes)
- `docs/evidence/mutation-timeout-budget.json` (2476 bytes)
- `docs/evidence/validate-mutations.py` (21059 bytes)
- `docs/evidence/verdict-mutations-local.json` (323425 bytes, truncated, JSON parse error: Unterminated string in JSON at position 200000 (line 2233 column 966))
- `docs/evidence/verdict-mutations-local.log` (155319 bytes)
- `e2e/mutation-registry.ts` (2749 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 47872 bytes):

```markdown
## What It Is

Hidden Bit is a browser lab for the experiments behind IND-CPA, IND-CCA2, EUF-CMA, strong unforgeability, the PRP/PRF switching lemma, adjacent-hybrid proofs, hard-core predicates, and target collision resistance. The **Challenge** workspace also runs visitor-written Python adversaries, including three fixed **real-vs-random-string (`IND$-CPA`)** exercises: real ciphertexts in one world and fresh uniform strings of the same length in the other. The lab runs real AES-128 ECB/CBC/CTR/GCM, RSA-2048 textbook/OAEP/PSS, ristretto255 ElGamal, secp256k1 ECDSA, and Ed25519 operations. Its hidden-bit guessing exhibits report the signed normalized estimate

$$
\operatorname{Adv}(A)=2\frac{\text{wins}}{\text{trials}}-1.
$$

The target-collision exhibit is a search game with no hidden coin, so it reports the adversary's raw win probability $p$, not the normalized guessing advantage $2p-1$.

AES CBC/CTR/GCM and RSA OAEP/PSS use WebCrypto with SHA-256 where the RSA construction requires it. RSA keys are generated once as extractable JWK material, so the same $n$, $e$, and $d$ also drive the inspectable textbook-RSA arithmetic. ElGamal, ECDSA, Ed25519, and AES-ECB use the Noble packages, pinned at `^2.4.0`. Their audits are older than that pin: [`@noble/curves`](https://github.com/paulmillr/noble-curves) records its latest independent audit "at version 2.3.0, in Aug 2026, by [Trail of Bits]" and [`@noble/ciphers`](https://github.com/paulmillr/noble-ciphers) "at version 1.0.0, in Sep 2024, independently, by [cure53]", so neither covers the shipped version and every primitive here is pinned to published vectors instead; ristretto255's hash-to-group uses SHA-512. [`@noble/ciphers`](https://github.com/paulmillr/noble-ciphers) is used for ECB because WebCrypto deliberately does not expose that unauthenticated mode; the implementation is still checked against FIPS 197.

The switching game's ideal permutation and ideal function are faithfully lazy-sampled mathematical oracles. Its GGM tree uses real AES block evaluations and a deliberately insecure comparison generator; it is a construction lesson, not a sampled security game. A separate proof lesson walks five adjacent AES hybrids, contrasts an exposed input predicate with the Goldreich–Levin inner product, and runs a bounded Rackoff-style reconstruction whose candidates are independently rehashed. This is not production crypto: keys live only in browser memory, deliberately vulnerable choices are teaching fixtures, trial counts are finite, and the interface exposes values a production system would hide.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hidden-bit/blob/HEAD/README.md

---

## Ghost Commit

- **slug**: `crypto-lab-ghost-commit`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ghost-commit
- **live**: https://systemslibrarian.github.io/crypto-lab-ghost-commit/
- **commit_sha**: `41b8949b7e2e651f246860076a15a8d2caf020f3` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #9085e9
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Ghost Commit  — _read from index.html_

**Subtitle**: Secret leakage in git history · SHA-1 / SHA-256 objects · Shannon entropy  — _read from index.html_

**Description**: Commit an API key, delete it two commits later, then walk the parent chain and watch the real blob hash that still holds it — while a hand-rolled entropy scanner scores every token in the repository.  — _read from index.html_

**Why it matters**: Leaked credentials in public repositories are among the most reliably exploited findings in security — scanners crawl new commits within minutes of a push. The instinct to fix it by deleting the line is the exact instinct that leaves the key working while everyone believes it is gone.  — _read from index.html_

**Card copy**: Commit a sample API key, delete it, and compare a clean checkout with reachable history. Then write Python to walk real Git objects and recover a fresh fictional credential before separating deletion, history cleanup, and revocation.

**Chips**: Git Object Model · SHA-1 / SHA-256 · Shannon Entropy · Secret Scanning

**Implements**: SHA-1 `src/git/objects.ts:16`, SHA-256 `src/git/objects.ts:16`

**Attacks shown**: _none derived_

**References**: Merkle tree

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1002/j.1538-7305.1948.tb01338.x` — first seen README.md:76 (2×)
- `10.1007/978-3-319-63688-7_19` — first seen README.md:73 (2×)
- `10.1109/SP61157.2025.00009` — first seen README.md:75 (2×)
- `10.1145/3196494.3196523` — first seen README.md:71 (2×)
- `10.14722/ndss.2019.23418` — first seen README.md:74 (2×)
- `CRYPTO 2017` — first seen README.md:73 (2×)
- `doi.org/10.1002/j.1538-7305.1948.tb01338.x` — first seen README.md:76 (2×)
- `doi.org/10.1007/978-3-319-63688-7_19` — first seen README.md:73 (2×)
- `doi.org/10.1109/SP61157.2025.00009` — first seen README.md:75 (2×)
- `doi.org/10.1145/3196494.3196523` — first seen README.md:71 (2×)
- `doi.org/10.14722/ndss.2019.23418` — first seen README.md:74 (2×)

**README — What Can Go Wrong**:

```text
- **Mistaking a clean HEAD for a clean repository.** This is the demo's whole subject. The scanner in panel 2 reports honestly on the commits it was given, and no further.
- **Force-pushing and believing it worked.** A clone, fork, pull request, or cached view can still retain a copy. Git can prune unreachable objects after their retention period. Availability by SHA depends on which objects and references the host keeps. See [Git garbage collection](https://git-scm.com/docs/git-gc) and [GitHub’s sensitive-data guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
- **Rewriting history as the remedy.** `git filter-repo` changes the affected commits and their descendants. Other clones can retain the old history and need coordinated cleanup. Revoke the exposed credential at its provider.
- **Trusting entropy.** A git object id and a UUID both score at the top of the hex range and are harmless. An English sentence scores about 4.3 bits/char, within half a bit of the leaked API key. Prose escapes flagging only because the *tokenizer* never hands it to the entropy function — the threshold gets more credit than it deserves.
- **Tuning the threshold down.** Every point of extra recall arrives as UUID alerts, and a scanner developers have learned to ignore is worse than none.
- **Committing the key with a helpful variable name.** `ACMEPAY_API_KEY = "..."` matches the generic assignment rule on the name alone. That is the rule working as designed.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (8590 bytes)
- `scripts/check-challenge-mutations.mjs` (10397 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22334 bytes):

```markdown
**Commit an API key, delete it two commits later, and find it in the earlier commit while that history remains reachable.**

[**▶ Live demo**](https://systemslibrarian.github.io/crypto-lab-ghost-commit/)

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-ghost-commit/blob/HEAD/README.md

---

## Glass Box

- **slug**: `crypto-lab-glass-box`
- **repo**: https://github.com/systemslibrarian/crypto-lab-glass-box
- **live**: https://systemslibrarian.github.io/crypto-lab-glass-box/
- **commit_sha**: `f3076b4de4c6cd209ed8ebdec66505b175d9bc61` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #67e8f9
- **MISSING FIELDS**: verification

**Name (H1)**: Glass Box  — _read from src/main.ts_

**Subtitle**: Chow et al. white-box AES · DCA (Bos et al. 2016) · BGE (2004)  — _read from src/main.ts_

**Description**: Builds a real Chow table-network AES-128 from a key you choose, has the program record its own table lookups, and runs differential computation analysis on that trace until the key comes back out.  — _read from src/main.ts_

**Why it matters**: Software that has to decrypt on hardware its owner controls — a streaming client, a payment app, a licence check — ships the key inside the binary. White-box cryptography is the attempt to make that survivable. Chow’s design is the one everything else is built on, and it is broken from two directions: a statistical attack that needs a few hundred execution traces, and an algebraic one that needs none at all.  — _read from src/main.ts_

**Card copy**: Chow-style white-box AES-128 hides your key inside 2,032 encoded lookup tables, then two attacks get it out: differential computation analysis reads the key from execution traces, and BGE step A1 strips the encodings.

**Chips**: White-Box AES · Chow 2002 · DCA · BGE Attack

**Implements**: AES `src/aes/aes-ref.ts:162`, White-box AES `src/lab.worker.ts:64`

**Attacks shown**: BGE attack `src/lab.worker.ts:26`, Chosen-plaintext attack `src/ui/diagram.ts:87`, Collision attack `src/main.ts:2053`, Differential computation analysis `src/attack/dca.ts:408`, Differential fault analysis `src/main.ts:2053`, Power analysis `src/main.ts:1797`, Side-channel (unspecified) `README.md:60`, Timing side-channel `README.md:304`

**Comment-only (named in code comments, not executed)**: AES-ECB `src/lab.worker.ts:118`, Encrypted Client Hello `src/attack/bge.ts:4`

**References**: AES-CBC, DES, Encrypted Client Hello

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-36492-7_17` — first seen README.md:339 (2×)
- `10.1007/978-3-319-93387-0_6` — first seen README.md:342 (3×)
- `10.1007/978-3-540-30564-4_16` — first seen README.md:343 (2×)
- `10.1007/978-3-642-30904-5_9` — first seen README.md:340 (2×)
- `10.1007/978-3-662-43414-7_14` — first seen README.md:344 (2×)
- `10.1007/978-3-662-53140-2_11` — first seen README.md:341 (2×)
- `10.13154/tches.v2019.i2.225-255` — first seen README.md:345 (2×)
- `CHES 2016` — first seen README.md:58 (10×)
- `CHES 2019` — first seen README.md:137 (5×)
- `doi.org/10.1007/3-540-36492-7_17` — first seen README.md:339 (2×)
- `doi.org/10.1007/978-3-319-93387-0_6` — first seen README.md:342 (2×)
- `doi.org/10.1007/978-3-540-30564-4_16` — first seen README.md:343 (2×)
- `doi.org/10.1007/978-3-642-30904-5_9` — first seen README.md:340 (2×)
- `doi.org/10.1007/978-3-662-43414-7_14` — first seen README.md:344 (2×)
- `doi.org/10.1007/978-3-662-53140-2_11` — first seen README.md:341 (2×)
- `doi.org/10.13154/tches.v2019.i2.225-255` — first seen README.md:345 (2×)
- `ePrint 2013/104` — first seen README.md:361 (3×)
- `ePrint 2015/753` — first seen src/main.ts:2067 (1×)
- `EUROCRYPT 2003` — first seen src/attack/bge.ts:19 (1×)
- `FIPS 197` — first seen README.md:50 (26×)
- `FIPS PUB 197` — first seen src/main.ts:2071 (1×)
- `NIST SP 800-38A` — first seen README.md:480 (2×)

**README — What Can Go Wrong**:

```text
**The things this construction does not protect against, and the ones this page
gets wrong if you are not careful.**

- **A few hundred execution traces are enough.** Not a fault attack, not a timing
  attack, not a physical measurement — just a recording of what the program read
  and wrote, and a difference of means. On this generator, one target at 384
  traces recovers 12 to 16 bytes of 16; the two targets combined recover 14 to 16.
- **Compiling the external encodings into the program buys nothing.** If the
  encoder is in the binary, the attacker can get from a plaintext they chose to
  the value the AES core sees, so the first-round hypotheses stay valid. Act 5
  measures this: the program grows, the trace grows, and the attack recovers
  the same committed bytes under matched seeded settings. Manual rows with different keys, seeds, trace counts or attack settings are not treated as a controlled comparison.
- **Holding the encodings outside the program stops THIS attack, and moves the
  problem.** Something out there now holds a secret and has to apply it to every
  block — another piece of software, on some machine, with a secret in it. And it
  does not make the key unextractable: BGE recovers it from the tables alone, and
  its published attack covers the external encodings Chow specifies.
- **The construction has no failure code.** It cannot tell that it is being
  traced, cannot refuse to run, and raises nothing while its key is being
  extracted. The page distinguishes its own input-validation, calculation-worker,
  and algebraic-attack failures in the scope card's table.
- **Even the attack's failures leak.** Bos et al. noticed that a prediction bit
  which does not leak usually ranks the true key byte *last* of the 256
  candidates rather than at random, because the correct guess is the one sitting
  at a difference of means of nearly zero while every wrong guess picks up
  spurious correlation with the known input. Act 4 rebuilds their table on your
  instance and lets you score by anomaly instead of by correlation: at 2,048
  traces that alone recovers all sixteen bytes on this generator. These are measured outcomes on the tested instances, not a guarantee for every setting.
- **A confident-looking answer can still be wrong.** The margin between a byte's
  best and second-best candidate is computed without the key, so it is the
  confidence an attacker really has — and on this generator every byte above a
  0.15 margin was correct in all fifty measured input-side runs (five instances,
  five configurations, two trace counts). That is a measurement, not a guarantee:
  in one remote-both output-side run, where the attack is at chance, a byte
  cleared that margin anyway and was wrong.
- **The attack is asymmetric, and this is a lab-original measurement rather than a
  figure from any paper.** Attacking the output side recovers only part of the
  last round key and does not complete. Chow's first-round tables are 8 -> 32, so a
  first-round key byte is exposed through eight encoded nibbles; his round-10
  tables are 8 -> 8, so a last-round key byte is exposed through two. Four times
  fewer places for a correlation to be. And inverting the AES-128 key schedule
  needs all sixteen bytes of k^10 in this implementation, so this page does not
  derive a complete AES key from a partial result. Correct last-round bytes still
  constrain the key.
- **What this page's trace is not.** Real DCA captures the same kind of data from
  a foreign binary with dynamic binary instrumentation — Intel PIN, Valgrind, a
  debugger — which a browser cannot run. This page records the output of every
  table lookup from the inside. That is a real software execution trace of a real
  table network; it is not a physical side channel, and it is not a capture of
  someone else's binary. One consequence is visible in Act 3: a real ADDRESS trace
  shows the round structure plainly, because table base addresses repeat, and a
  trace of encoded 
```

**Claims tested** (e2e/claims.spec.ts, 66 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:39
    - :39 `toHaveText` expected `'IT IS AES-128'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:86
    - :86 `toHaveText` expected `'IT IS AES-128'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:87
    - :87 `toContainText` expected `placementLabel(placement)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toContainText` expected `'recorded'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:117
    - :117 `toContainText` expected `'scored'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:118
    - :118 `toBeVisible` expected _no expected value_ _(none)_
- `Act 2: what the page says it built` — e2e/claims.spec.ts:144
- `parts sum to whole: every table type’s bytes add up to the program size` — e2e/claims.spec.ts:145
    - :151 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :166 `toBe` expected `tables` _(expression)_
    - :169 `expect` expected _no expected value_ _(none)_
- `the table counts are Chow’s, re-derived from the construction rather than read off` — e2e/claims.spec.ts:173
    - :187 `toBe` expected `9 * 4 * 4` _(expression)_
    - :188 `toBe` expected `9 * 4 * 4` _(expression)_
    - :189 `toBe` expected `9 * 4 * 2 * 3 * 8` _(expression)_
    - :190 `toBe` expected `16` _(literal)_
    - :191 `toBe` expected `9 * 4 * 4 * 2 + 9 * 4 * 48 + 16` _(expression)_
- `it really is AES: the FIPS vector on screen, and WebCrypto on 120 random blocks` — e2e/claims.spec.ts:194
    - :206 `toHaveText` expected `'IT IS AES-128'` _(literal)_
    - :209 `expect` expected _no expected value_ _(none)_
    - :210 `expect` expected _no expected value_ _(none)_
    - :211 `toBe` expected `match![2]` _(expression)_
    - :214 `toBe` expected `FIPS_C1_CIPHERTEXT` _(expression)_
    - :216 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :219 `expect` expected _no expected value_ _(none)_
- `the diagram says what the placement is, and never draws the key` — e2e/claims.spec.ts:222
    - :227 `expect` expected _no expected value_ _(none)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :235 `expect` expected _no expected value_ _(none)_
- `a seeded instance is labelled not secret, and an unseeded one is not labelled reproducible` — e2e/claims.spec.ts:238
    - :244 `expect` expected _no expected value_ _(none)_
    - :247 `expect` expected _no expected value_ _(none)_
    - :248 `expect` expected _no expected value_ _(none)_
- `Act 3: the recording` — e2e/claims.spec.ts:252
- `parts sum to whole: the segment map adds up to the bits per trace` — e2e/claims.spec.ts:253
    - :266 `toBe` expected `expectedStart` _(expression)_
    - :270 `toBe` expected `bits` _(expression)_
- `the buffer was sized before it was allocated, and the sizes agree` — e2e/claims.spec.ts:273
    - :279 `toHaveLength` expected `2` _(literal)_
    - :282 `toBe` expected `allocated` _(expression)_
    - :289 `expect` expected _no expected value_ _(none)_
- `Act 4: what the attack claims` — e2e/claims.spec.ts:293
- `the score is what the two hex strings on screen actually agree on` — e2e/claims.spec.ts:294
    - :305 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :306 `toBe` expected `BASE_KEY` _(expression)_
    - :309 `toBe` expected `matching` _(expression)_
    - :311 `expect` expected _no expected value_ _(none)_
- `the sixteen cells say the same thing as the committed hex` — e2e/claims.spec.ts:314
    - :323 `toHaveCount` expected `16` _(literal)_
    - :328 `toBe` expected `recovered.slice(2 * i, 2 * i + 2)` _(expression)_
    - :330 `toBe` expected `isRight ? 'found' : 'missed'` _(expression)_
    - :333 `toBe` expected `found` _(expression)_
- `every margin is (peak − runner-up) / peak, recomputed from the detail table` — e2e/claims.spec.ts:336
    - :344 `toHaveCount` expected `16` _(literal)_
    - :350 `expect` expected _no expected value_ _(none)_
    - :351 `expect` expected _no expected value_ _(none)_
    - :352 `expect` expected _no expected value_ _(none)_
    - :357 `toBe` expected `margin` _(expression)_
- `the winning sample is inside the window the page says it scanned` — e2e/claims.spec.ts:361
    - :368 `toBe` expected `1792` _(literal)_
    - :374 `expect` expected _no expected value_ _(none)_
- `the canvas descriptions are rewritten from the data, not written once` — e2e/claims.spec.ts:378
    - :389 `toHaveAttribute` expected `'aria-label', new RegExp('key byte ${other}\\b')` _(expression)_
    - :391 `toBe` expected `before` _(expression)_
    - :393 `toBe` expected `after!.trim()` _(expression)_
- `Act 5: where the encodings live, measured` — e2e/claims.spec.ts:397
- `compiling the encodings in changes the program and not the recovery` — e2e/claims.spec.ts:398
    - :420 `expect` expected _no expected value_ _(none)_
    - :421 `expect` expected _no expected value_ _(none)_
    - :423 `toBe` expected `plainRecovered` _(expression)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :426 `toHaveAttribute` expected `'data-comparison', 'identical'` _(expression)_
    - :427 `toContainText` expected `'THE MATCHED RUNS RECOVERED THE SAME BYTES'` _(literal)_
- `a remote OUTPUT encoding leaves the input side wide open` — e2e/claims.spec.ts:430
    - :436 `expect` expected _no expected value_ _(none)_
- `a remote INPUT encoding closes the input side and leaves the output side partly open` — e2e/claims.spec.ts:439
    - :446 `expect` expected _no expected value_ _(none)_
    - :447 `toBeVisible` expected _no expected value_ _(none)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :454 `expect` expected _no expected value_ _(none)_
    - :455 `toContainText` expected `'ROUND KEY PARTLY RECOVERED'` _(literal)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :459 `expect` expected _no expected value_ _(none)_
- `the log row agrees with the verdict that produced it` — e2e/claims.spec.ts:462
    - :469 `toHaveAttribute` expected `'data-log-recovered', String(score)` _(expression)_
    - :470 `toContainText` expected `'${score} of 16'` _(expression)_
- `NEG-1 as an evidence fixture` — e2e/claims.spec.ts:484
    - :493 `toContainText` expected `'NO RECOVERY'` _(literal)_
    - :494 `toHaveAttribute` expected _no expected value_ _(none)_
- `1. the fixture is reachable, and 2. every check the page performs is green` — e2e/claims.spec.ts:500
    - :508 `toBe` expected `4` _(literal)_
    - :510 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
    - :511 `toContainText` expected `'HELD'` _(literal)_
    - :514 `toHaveCount` expected `0` _(literal)_
    - :518 `expect` expected _no expected value_ _(none)_
    - :519 `expect` expected _no expected value_ _(none)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :523 `toMatch` expected `/stripped all four output encodings/` _(regex)_
    - :524 `expect` expected _no expected value_ _(none)_
- `the absence of a failure code is rendered, not merely implied` — e2e/claims.spec.ts:527
    - :534 `expect` expected _no expected value_ _(none)_
    - :535 `expect` expected _no expected value_ _(none)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :538 `expect` expected _no expected value_ _(none)_
    - :539 `expect` expected _no expected value_ _(none)_
- `3. the limitation is on screen in that state, visible and not behind a disclosure` — e2e/claims.spec.ts:542
    - :546 `toHaveCount` expected `0` _(literal)_
    - :550 `toHaveCount` expected `1` _(literal)_
    - :551 `toBeVisible` expected _no expected value_ _(none)_
    - :552 `toContainText` expected `NEG_1_OPENING` _(expression)_
    - :556 `toBe` expected `false` _(expression)_
    - :558 `toBe` expected `true` _(expression)_
    - :562 `toBe` expected `(await claim.locator('.neg-claim-text').innerText()).trim()` _(expression)_
- `the fixture says plainly that state 3 moves the problem rather than solving it` — e2e/claims.spec.ts:565
    - :569 `expect` expected _no expected value_ _(none)_
    - :570 `expect` expected _no expected value_ _(none)_
    - :572 `expect` expected _no expected value_ _(none)_
    - :573 `expect` expected _no expected value_ _(none)_
- `the claim retires with its fixture: change the placement and it is gone` — e2e/claims.spec.ts:576
    - :579 `toHaveCount` expected `1` _(literal)_
    - :582 `toHaveCount` expected `0` _(literal)_
    - :583 `toHaveCount` expected `1` _(literal)_
    - :586 `toHaveCount` expected `1` _(literal)_
- `Act 6: the algebraic attack` — e2e/claims.spec.ts:590
- `step A1 reports a group of order 256 and a spread that collapses to one` — e2e/claims.spec.ts:591
    - :595 `toHaveAttribute` expected `'data-bge-verdict', 'stripped'` _(expression)_
    - :597 `toHaveCount` expected `4` _(literal)_
    - :600 `toBe` expected `256` _(literal)_
    - :601 `expect` expected _no expected value_ _(none)_
    - :602 `toBe` expected `8` _(literal)_
    - :604 `expect` expected _no expected value_ _(none)_
    - :605 `expect` expected _no expected value_ _(none)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :608 `toContainText` expected `'not one traced encryption'` _(literal)_
- `it does not claim to run the steps it does not run` — e2e/claims.spec.ts:611
    - :614 `toContainText` expected `'The steps after A1 are not implemented here'` _(literal)_
    - :615 `toContainText` expected `'nothing on this page pretends to'` _(literal)_
    - :618 `toContainText` expected `'one reaches a key and the other reaches the encodings'` _(literal)_
    - :619 `toContainText` expected `'2^30'` _(literal)_
    - :620 `toContainText` expected `'2^22'` _(literal)_
    - :621 `toContainText` expected `'Step A1 only'` _(literal)_
    - :624 `expect` expected _no expected value_ _(none)_
    - :625 `expect` expected _no expected value_ _(none)_
- `failure paths: the page names the actual cause` — e2e/claims.spec.ts:629
- `KEY_HEX_MALFORMED and KEY_LENGTH_INVALID` — e2e/claims.spec.ts:630
    - :634 `toContainText` expected `'KEY_HEX_MALFORMED'` _(literal)_
    - :635 `toContainText` expected `'hexadecimal'` _(literal)_
    - :636 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :640 `toContainText` expected `'KEY_LENGTH_INVALID'` _(literal)_
    - :641 `toContainText` expected `'8 digits'` _(literal)_
    - :642 `toContainText` expected `'4 bytes'` _(literal)_
    - :646 `expect` expected _no expected value_ _(none)_
    - :647 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
- `TRACE_COUNT_OUT_OF_RANGE, at both ends, with the range named` — e2e/claims.spec.ts:650
    - :655 `toContainText` expected `'TRACE_COUNT_OUT_OF_RANGE'` _(literal)_
    - :656 `toContainText` expected `'between 8 and 2048'` _(literal)_
    - :657 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :660 `expect` expected _no expected value_ _(none)_
- `TRACE_BUDGET_EXCEEDED, on the placement whose program is twice the size` — e2e/claims.spec.ts:663
    - :669 `expect` expected _no expected value_ _(none)_
    - :674 `toContainText` expected `'TRACE_BUDGET_EXCEEDED'` _(literal)_
    - :675 `toContainText` expected `'7 MiB budget'` _(literal)_
    - :676 `toContainText` expected `'computed before anything is allocated'` _(literal)_
    - :677 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :681 `expect` expected _no expected value_ _(none)_
- `NO_PROGRAM_BUILT, after a build that failed` — e2e/claims.spec.ts:684
    - :688 `toContainText` expected `'KEY_HEX_MALFORMED'` _(literal)_
    - :692 `toContainText` expected `'NO_PROGRAM_BUILT'` _(literal)_
    - :694 `toContainText` expected `'NO_PROGRAM_BUILT'` _(literal)_
    - :695 `toContainText` expected `'reads its tables'` _(literal)_
- `NO_TRACES_RECORDED and NO_HYPOTHESIS_SELECTED` — e2e/claims.spec.ts:698
    - :701 `toContainText` expected `'NO_TRACES_RECORDED'` _(literal)_
    - :702 `toContainText` expected `'statistical attack'` _(literal)_
    - :708 `toContainText` expected `'NO_HYPOTHESIS_SELECTED'` _(literal)_
    - :709 `toContainText` expected `'nothing to correlate'` _(literal)_
- `every declared code is either raised here or named on the page` — e2e/claims.spec.ts:712
    - :730 `expect` expected _no expected value_ _(none)_
- `the guided route` — e2e/claims.spec.ts:744
- `one button per stage reaches a full recovery (${viewport.label})` — e2e/claims.spec.ts:749
    - :757 `expect` expected _no expected value_ _(none)_
    - :758 `expect` expected _no expected value_ _(none)_
    - :761 `toBe` expected `0` _(literal)_
    - :765 `toHaveAttribute` expected `'data-state', 'done'` _(expression)_
    - :766 `toHaveAttribute` expected `'data-state', 'active'` _(expression)_
    - :788 `toBe` expected `label` _(expression)_
    - :792 `toBe` expected `0` _(literal)_
    - :794 `toHaveAttribute` expected `'data-state', 'done'` _(expression)_
    - :796 `toContainText` expected `'You have run the whole route'` _(literal)_
    - :800 `expect` expected _no expected value_ _(none)_
    - :801 `toMatch` expected `/1[4-6] of 16/` _(regex)_
    - :802 `toHaveAttribute` expected `'data-bge-verdict', 'stripped'` _(expression)_
    - :809 `expect` expected _no expected value_ _(none)_
- `primary sources` — e2e/claims.spec.ts:819
- `the page cites the section each claim comes from` — e2e/claims.spec.ts:820
    - :827 `expect` expected _no expected value_ _(none)_
    - :828 `expect` expected _no expected value_ _(none)_
    - :829 `expect` expected _no expected value_ _(none)_
    - :830 `expect` expected _no expected value_ _(none)_
    - :831 `expect` expected _no expected value_ _(none)_
    - :832 `expect` expected _no expected value_ _(none)_
    - :833 `expect` expected _no expected value_ _(none)_
    - :840 `expect` expected _no expected value_ _(none)_
    - :841 `expect` expected _no expected value_ _(none)_
    - :842 `expect` expected _no expected value_ _(none)_
    - :843 `expect` expected _no expected value_ _(none)_
    - :846 `expect` expected _no expected value_ _(none)_
    - :847 `expect` expected _no expected value_ _(none)_
    - :848 `expect` expected _no expected value_ _(none)_
- `Act 4: reading the failures` — e2e/claims.spec.ts:859
- `the rank table is the true byte\u2019s rank, and the count of extremes matches the cells` — e2e/claims.spec.ts:860
    - :872 `toHaveCount` expected `16` _(literal)_
    - :877 `toHaveLength` expected `16` _(literal)_
    - :879 `expect` expected _no expected value_ _(none)_
    - :880 `expect` expected _no expected value_ _(none)_
    - :885 `toBe` expected `256` _(literal)_
    - :888 `expect` expected _no expected value_ _(none)_
    - :890 `expect` expected _no expected value_ _(none)_
- `the second distinguisher scores in its own units and says so` — e2e/claims.spec.ts:893
    - :909 `toBe` expected `truth` _(expression)_
    - :910 `toBe` expected `truth` _(expression)_
    - :916 `expect` expected _no expected value_ _(none)_
- `reproducible run links` — e2e/claims.spec.ts:920
- `a link carries a key the PAGE chose, and never one the reader typed` — e2e/claims.spec.ts:921
    - :930 `toContainText` expected `'NOT the key you typed'` _(literal)_
    - :931 `toContainText` expected `'should not put a reader'` _(literal)_
    - :938 `toContainText` expected `'The link carries the key'` _(literal)_
    - :939 `toContainText` expected `'not secret'` _(literal)_
- `a seed reproduces the RUN, not just the instance -- and no seed does not` — e2e/claims.spec.ts:942
    - :961 `toHaveLength` expected `16` _(literal)_
    - :962 `toEqual` expected `first` _(expression)_
    - :967 `toHaveLength` expected `16` _(literal)_
    - :968 `toEqual` expected `first` _(expression)_
- `opening a link reproduces the settings it carried` — e2e/claims.spec.ts:971
    - :975 `toHaveText` expected `'IT IS AES-128'` _(literal)_
    - :976 `toHaveValue` expected `'2b7e151628aed2a6abf7158809cf4f3c'` _(literal)_
    - :977 `toHaveValue` expected `'shared-seed'` _(literal)_
    - :978 `toHaveValue` expected `'compiled-in'` _(literal)_
    - :979 `toHaveValue` expected `'768'` _(literal)_
    - :980 `toBeChecked` expected _no expected value_ _(none)_
    - :981 `toBeChecked` expected _no expected value_ _(none)_
    - :982 `toHaveValue` expected `'3'` _(literal)_
    - :983 `toHaveValue` expected `'extremity'` _(literal)_
    - :984 `toContainText` expected `'NOT secret'` _(literal)_
- `a link full of nonsense is ignored rather than trusted` — e2e/claims.spec.ts:987
    - :989 `toHaveText` expected `'IT IS AES-128'` _(literal)_
    - :991 `toHaveValue` expected `'000102030405060708090a0b0c0d0e0f'` _(literal)_
    - :992 `toHaveValue` expected `'none'` _(literal)_
    - :993 `toHaveValue` expected `'384'` _(literal)_
    - :994 `toHaveValue` expected `'all'` _(literal)_
    - :995 `toHaveValue` expected `'peak'` _(literal)_
    - :996 `toHaveValue` expected `'input'` _(literal)_
- `the sweep` — e2e/claims.spec.ts:1000
- `measures all seven combinations and ends on the state the claim is about` — e2e/claims.spec.ts:1001
    - :1012 `toContainText` expected `'Measured all 7 combinations', { timeout: 420_000 }` _(expression)_
    - :1016 `toHaveCount` expected `7` _(literal)_
    - :1025 `expect` expected _no expected value_ _(none)_
    - :1031 `toHaveAttribute` expected `'data-comparison', 'identical'` _(expression)_
    - :1034 `toHaveAttribute` expected `'data-comparison', 'refuted'` _(expression)_
    - :1038 `toHaveValue` expected `'remote-both'` _(literal)_
    - :1039 `toContainText` expected `'NO RECOVERY'` _(literal)_
    - :1040 `toBeVisible` expected _no expected value_ _(none)_
    - :1041 `toHaveCount` expected `4` _(literal)_
- `retirement and the no-op guard` — e2e/claims.spec.ts:1045
- `rebuilding retires the trace and the attack, and says so` — e2e/claims.spec.ts:1046
    - :1051 `toBeVisible` expected _no expected value_ _(none)_
    - :1055 `toHaveCount` expected `0` _(literal)_
    - :1056 `toHaveCount` expected `0` _(literal)_
    - :1058 `toHaveAttribute` expected `'data-retired', 'trace'` _(expression)_
    - :1059 `toContainText` expected `'belonged to an earlier calculation'` _(literal)_
    - :1060 `toHaveAttribute` expected `'data-retired', 'dca'` _(expression)_
    - :1061 `toContainText` expected `'the key field changed'` _(literal)_
- `re-selecting the SAME placement does not retire a fresh verdict` — e2e/claims.spec.ts:1064
    - :1073 `toHaveCount` expected `1` _(literal)_
    - :1074 `toBe` expected `before` _(expression)_
    - :1075 `toHaveCount` expected `0` _(literal)_
- `scope, persistence and hidden content` — e2e/claims.spec.ts:1079
- `the honest framing is on the page, in the words the template asks for` — e2e/claims.spec.ts:1080
    - :1085 `expect` expected _no expected value_ _(none)_
    - :1086 `expect` expected _no expected value_ _(none)_
    - :1089 `expect` expected _no expected value_ _(none)_
    - :1090 `expect` expected _no expected value_ _(none)_
    - :1091 `expect` expected _no expected value_ _(none)_
    - :1092 `expect` expected _no expected value_ _(none)_
    - :1093 `expect` expected _no expected value_ _(none)_
    - :1096 `expect` expected _no expected value_ _(none)_
    - :1097 `toMatch` expected `/4-bit vulnerable/i` _(regex)_
- `nothing but the theme is persisted, and the theme is dark` — e2e/claims.spec.ts:1100
    - :1103 `toEqual` expected `['theme']` _(expression)_
    - :1104 `toBe` expected `'dark'` _(literal)_
    - :1105 `toHaveAttribute` expected `'data-theme', 'dark'` _(expression)_
    - :1106 `toHaveCount` expected `0` _(literal)_
- `no element is [hidden] while it paints` — e2e/claims.spec.ts:1109
    - :1122 `toEqual` expected `[]` _(expression)_
- `nothing on the page renders the word "undefined" or "null"` — e2e/claims.spec.ts:1125
    - :1137 `toMatch` expected _no expected value_ _(none)_
    - :1140 `toMatch` expected `/\bNaN\b/` _(regex)_
    - :1141 `toMatch` expected `/\[object Object\]/` _(regex)_
- `the scripture footer is the last visible element, verbatim and once` — e2e/claims.spec.ts:1144
    - :1147 `toHaveCount` expected `1` _(literal)_
    - :1148 `toHaveText` expected _no expected value_ _(none)_
- `responsive: no horizontal overflow at phone width after a full run` — e2e/claims.spec.ts:1153
    - :1163 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (7396 bytes)
- `scripts/check-challenge-mutations.mjs` (10885 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 37514 bytes):

```markdown
**Chow-style white-box AES-128, built in your browser and attacked from two
directions: a statistical attack that takes the key out of a few hundred
execution traces, and an algebraic one that strips the encodings off the tables
without running the program at all.**

[Live demo](https://systemslibrarian.github.io/crypto-lab-glass-box/)

![256 candidate values for one key byte competing on the left, one standing well
clear of the dashed second-best line; on the right the same traces split by the
bit that candidate predicts, with one column of samples separating light from
dark and the two group means pulling apart beneath it.](public/og-image.png)

*Rendered from a live run by `npm run og`, not drawn — so the picture cannot
drift away from what the page does.*

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-glass-box/blob/HEAD/README.md

---

## Return Path

- **slug**: `crypto-lab-return-path`
- **repo**: https://github.com/systemslibrarian/crypto-lab-return-path
- **live**: https://systemslibrarian.github.io/crypto-lab-return-path/
- **commit_sha**: `bf1074aeebb4c2287edf99d58b84a72a346d5274` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: Return Path  — _read from src/main.ts_

**Subtitle**: Impossible differentials · Boomerang (Wagner 1999) · BCT (Cid et al. 2018)  — _read from src/main.ts_

**Description**: Two ways to break a cipher no single difference can cross — and the substitution layer where the textbook estimate for one of them turns out to be wrong by a factor of 1600.  — _read from src/main.ts_

**Why it matters**: A cipher can be provably safe against the attack it was designed to resist and fall to the next one. COCONUT98 was built to defeat differential cryptanalysis and the boomerang took it anyway; Skipjack lost 31 of its 32 rounds to a difference that never happens.  — _read from src/main.ts_

**Card copy**: Impossible-differential and boomerang attacks on the same toy cipher as Biham Lens, with DDT and BCT tables computed live, an adaptive chosen-ciphertext oracle, and a one-way-impossible crossing that every round trip closes.

**Chips**: Impossible Differential · Boomerang Attack · BCT · Toy SPN

**Implements**: Toy SPN `src/crypto/experiments.ts:23`

**Attacks shown**: Boomerang attack `src/crypto/failures.ts:40`, Brute force `src/ui/switchPanel.ts:423`, Chosen-ciphertext attack `src/ui/boomerangPanel.ts:289`, Chosen-plaintext attack `src/ui/boomerangPanel.ts:289`, Differential cryptanalysis `src/main.ts:44`, Impossible differential `src/main.ts:33`, Linear cryptanalysis `src/ui/cipherPanel.ts:134`

**Comment-only (named in code comments, not executed)**: DES `src/crypto/spn.ts:18`, Shamir secret sharing `src/crypto/tables.ts:4`, STARK `src/crypto/experiments.ts:105`

**References**: AES, DES, KASUMI, MISTY1, Shamir secret sharing

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-48519-8_10` — first seen README.md:402 (2×)
- `10.1007/3-540-48519-8_12` — first seen README.md:403 (2×)
- `10.1007/978-3-319-78375-8_22` — first seen README.md:405 (2×)
- `10.1007/978-3-642-10366-7_1` — first seen README.md:406 (2×)
- `10.1007/s00145-005-0129-3` — first seen README.md:401 (2×)
- `10.1080/0161-110291890885` — first seen README.md:400 (2×)
- `10.1109/TIT.2011.2111091` — first seen README.md:404 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:407 (2×)
- `ASIACRYPT 2009` — first seen README.md:272 (5×)
- `CHES 2007` — first seen src/crypto/sbox.ts:13 (4×)
- `doi.org/10.1007/3-540-48519-8_10` — first seen README.md:402 (2×)
- `doi.org/10.1007/3-540-48519-8_12` — first seen README.md:403 (3×)
- `doi.org/10.1007/978-3-319-78375-8_22` — first seen README.md:405 (3×)
- `doi.org/10.1007/978-3-642-10366-7_1` — first seen README.md:406 (2×)
- `doi.org/10.1007/s00145-005-0129-3` — first seen README.md:401 (2×)
- `doi.org/10.1080/0161-110291890885` — first seen README.md:400 (2×)
- `doi.org/10.1109/TIT.2011.2111091` — first seen README.md:404 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:407 (2×)
- `ePrint 2009/317` — first seen README.md:406 (2×)
- `ePrint 2018/161` — first seen README.md:405 (2×)
- `EUROCRYPT ’99` — first seen README.md:401 (2×)
- `EUROCRYPT 1999` — first seen README.md:264 (3×)
- `EUROCRYPT 2018` — first seen README.md:36 (6×)
- `FIPS 197` — first seen README.md:407 (2×)

**README — What Can Go Wrong**:

```text
The failure modes this page is built around, each reachable in the UI and each
wired to a test:

- **A zero DDT entry does not bound the boomerang.** The lab's negative claim. A
  crossing that is flatly impossible one way can let the round trip through every
  time. Any argument that treats one-way impossibility as a bound on a quartet is
  wrong, and Act 5 is the counterexample.
- **`p²q²` is an estimate, and it misses twice here.** Once at the switch, where a
  trail reading charges for a crossing the round trip need not pay. Once across
  the two backward pairs, which the estimate multiplies as if independent and
  which on this cipher are not. The second is a property of this toy, measured
  and reported, not a general law.
- **A single trail is not the differential.** A trail-based estimate *understates*
  a differential — by a factor of ten at six rounds here — so a designer who
  counts trails can believe a cipher safer than it is.
- **A recovered subkey is not a recovered key.** The sieve returns 8 of the 16
  master-key bits. 256 master keys share the recovered byte.
- **An end-to-end rate cannot be attributed to one trail.** Hundreds of middle
  paths share any two end differences. Act 4 measures the share reaching one
  forward middle difference with an instrument that reads the key (and says so).
  That does not certify the complete trail. Act 5 checks all four legs.
- **The impossible differential covers three rounds, not four.** On the full
  four-round cipher every output difference is reachable from every input
  difference. That is the measured result, not a gap in the search.
- **The comparison must include the same switch conditions.** `BCT ≥ DDT`
  pointwise, so the round trip is no harder than paying the same one-way
  crossing twice. This does not make the switch free: `p²q²` ignores it. A
  round-trip probability below one can lower that estimate; a zero entry rules
  out the stated quartet trail even at one substitution layer.
- **Small blocks distort the boomerang.** Degenerate quartets, where the
  ciphertext shift happens to equal the pair's own difference, return for free.
  Negligible at 64 bits; percent-scale here. They are excluded and counted — and
  that exclusion moves the random baseline from `1/255` to **`1/253`**, which the
  page uses and the tests derive by enumerating every permutation of a smaller
  block.
- **Pooled intervals lie when the samples are clustered.** The 128 quartets one
  key contributes share its subkeys, so treating them as 128 independent trials
  reports an interval that is too narrow. Sampling intervals resample keys.
  A census of every key reports an exact rate instead of sampling uncertainty.
- **A trail search does not find the best differential.** From four rounds on,
  the endpoint pair joined by the strongest trail is not the pair with the
  strongest differential. A tool that maximises one and reports the other is
  claiming more than it computed, which is why this lab names the two functions
  apart.
- **A trail probability is not a promise about your key.** With the weak S-box,
  49 152 of the 65 536 keys carry the disjoint case's complete quartet and 23 040
  carry the amplified case's. For the control and incompatible cases **no key
  does**. These counts include the switch round's key XOR and agree with a
  separate exhaustive implementation. The page reports which key it found and
  how many it tried.
```

**Claims tested** (e2e/claims.spec.ts, 61 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:78
    - :78 `toHaveCount` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:87
    - :87 `toHaveLength` expected `16` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `toHaveLength` expected `8` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:140
    - :140 `toHaveLength` expected `8` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:148
    - :148 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:170
    - :170 `toHaveAttribute` expected `'data-run', '0'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:180
    - :180 `toHaveAttribute` expected `'data-run', before` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:181
    - :181 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
- `the switch rate on screen is what the page’s own S-box gives, re-derived here` — e2e/claims.spec.ts:186
    - :213 `toBe` expected `'${closed}/256'` _(expression)_
    - :217 `toBe` expected `closed` _(expression)_
    - :221 `expect` expected _no expected value_ _(none)_
- `the BCT and DDT cells the page shows equal an independent brute force` — e2e/claims.spec.ts:224
    - :231 `toHaveCount` expected `1` _(literal)_
    - :239 `toHaveCount` expected `16` _(literal)_
    - :242 `toHaveLength` expected `16` _(literal)_
    - :243 `toEqual` expected `derived[r]` _(expression)_
- `PARTS-SUM-TO-WHOLE: every DDT row the page prints sums to 16` — e2e/claims.spec.ts:248
    - :255 `toBe` expected `16` _(literal)_
- `the BCT cells the page marks are never below the DDT cells it marks` — e2e/claims.spec.ts:259
    - :272 `toHaveLength` expected `2` _(literal)_
    - :273 `toHaveLength` expected `2` _(literal)_
    - :275 `expect` expected _no expected value_ _(none)_
- `the permutation the page prints sends two bits of each nibble into each nibble` — e2e/claims.spec.ts:279
    - :286 `toHaveLength` expected `2` _(literal)_
    - :287 `toHaveLength` expected `2` _(literal)_
    - :288 `toBe` expected `8` _(literal)_
    - :290 `expect` expected _no expected value_ _(none)_
- `Act 1: the chart, the table and the verdict all report the same measurement` — e2e/claims.spec.ts:295
    - :309 `toBe` expected `rowMeasured` _(expression)_
    - :312 `expect` expected _no expected value_ _(none)_
    - :320 `toBeCloseTo` expected `p * 128, 1` _(expression)_
    - :324 `toBe` expected `256 * 128` _(expression)_
- `Act 1: the trail prediction really is worse than the differential prediction` — e2e/claims.spec.ts:327
    - :341 `expect` expected _no expected value_ _(none)_
    - :343 `toBeCloseTo` expected `0, 2` _(expression)_
    - :344 `expect` expected _no expected value_ _(none)_
    - :353 `toBeCloseTo` expected `Math.pow(2, measured - trail[5]), 0` _(expression)_
- `Act 2: the impossible list is exactly the differences absent from the reachable set` — e2e/claims.spec.ts:358
    - :373 `toBe` expected `ruledCount` _(expression)_
    - :380 `expect` expected _no expected value_ _(none)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :390 `expect` expected _no expected value_ _(none)_
- `Act 2: the miss-in-the-middle overlap really is empty, as the page claims` — e2e/claims.spec.ts:393
    - :399 `toHaveLength` expected `2` _(literal)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :405 `toBe` expected `forwardChips.length` _(expression)_
    - :407 `toHaveClass` expected `/mim-empty/` _(regex)_
    - :408 `toHaveText` expected `'No value appears in both lists'` _(literal)_
    - :410 `toHaveCount` expected `0` _(literal)_
    - :431 `toEqual` expected `reachable` _(expression)_
- `Act 2 FAILURE PATH: a zero input difference is refused and the cause is named` — e2e/claims.spec.ts:434
    - :441 `toHaveCount` expected `1` _(literal)_
    - :442 `toContainText` expected `'E_ALPHA_ZERO'` _(literal)_
    - :444 `toContainText` expected `'one plaintext encrypted twice'` _(literal)_
    - :445 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :447 `toHaveCount` expected `0` _(literal)_
- `Act 2 FAILURE PATH: a zero output difference names the collapsed quartet` — e2e/claims.spec.ts:450
    - :454 `toContainText` expected `'E_DELTA_ZERO'` _(literal)_
    - :455 `toContainText` expected _no expected value_ _(none)_
- `Act 2 FAILURE PATH: an unparseable byte is refused as a range error` — e2e/claims.spec.ts:460
    - :464 `toContainText` expected `'E_RANGE'` _(literal)_
    - :465 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
- `Act 2: a differential that IS possible is reported as possible, with a count` — e2e/claims.spec.ts:468
    - :477 `toContainText` expected `'POSSIBLE'` _(literal)_
    - :486 `expect` expected _no expected value_ _(none)_
    - :487 `expect` expected _no expected value_ _(none)_
- `RETIREMENT: changing an input retires the verdict and the page says so` — e2e/claims.spec.ts:494
    - :496 `toContainText` expected `'IMPOSSIBLE'` _(literal)_
    - :499 `toHaveCount` expected `0` _(literal)_
    - :502 `toHaveCount` expected `1` _(literal)_
    - :503 `toContainText` expected `'VERDICT RETIRED'` _(literal)_
    - :504 `toContainText` expected `'the output difference'` _(literal)_
- `RETIREMENT: changing the key count retires it too, naming the key count` — e2e/claims.spec.ts:507
    - :510 `toContainText` expected `'the key count'` _(literal)_
- `NO-OP GUARD: re-entering the same value must NOT retire a fresh verdict` — e2e/claims.spec.ts:513
    - :519 `toHaveCount` expected `0` _(literal)_
    - :520 `toHaveText` expected `before ?? ''` _(expression)_
- `Act 3: the survivor count matches the chips, and the true subkey is among them` — e2e/claims.spec.ts:525
    - :539 `toHaveCount` expected `left` _(expression)_
    - :551 `toBe` expected `lowByte` _(expression)_
    - :553 `expect` expected _no expected value_ _(none)_
- `Act 3: the I5 verdict is on screen and the elimination curve only falls` — e2e/claims.spec.ts:556
    - :558 `toContainText` expected _no expected value_ _(none)_
    - :562 `toHaveCount` expected `0` _(literal)_
    - :563 `toContainText` expected `'E_TRUE_KEY_ELIMINATED'` _(literal)_
- `Act 3 FAILURE PATH: a malformed master key is refused and named` — e2e/claims.spec.ts:566
    - :570 `toContainText` expected `'E_RANGE'` _(literal)_
    - :571 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
- `Act 3 FAILURE PATH: the weakest sieve reports running out of data, not a guess` — e2e/claims.spec.ts:574
    - :589 `toContainText` expected `'E_SIEVE_AMBIGUOUS'` _(literal)_
    - :591 `toContainText` expected `'the data ran out, not the method'` _(literal)_
    - :593 `toContainText` expected _no expected value_ _(none)_
    - :603 `expect` expected _no expected value_ _(none)_
- `Act 4: the measured rate, its interval and its counts are mutually consistent` — e2e/claims.spec.ts:608
    - :626 `toBeCloseTo` expected `rate, 5` _(expression)_
    - :637 `toBe` expected `keyCount * 128` _(expression)_
- `Act 4: the distinguisher claim is backed by non-overlapping intervals` — e2e/claims.spec.ts:640
    - :642 `toContainText` expected `'IT CAME BACK'` _(literal)_
    - :658 `expect` expected _no expected value_ _(none)_
    - :659 `expect` expected _no expected value_ _(none)_
    - :660 `expect` expected _no expected value_ _(none)_
- `Act 4: p2q2 is reported as wrong, and the page shows by how much` — e2e/claims.spec.ts:665
    - :668 `toContainText` expected `'p2q2 IS WRONG'` _(literal)_
    - :670 `toMatch` expected `/p = 0\.\d+/` _(regex)_
    - :671 `toMatch` expected `/q = 0\.\d+/` _(regex)_
    - :672 `expect` expected _no expected value_ _(none)_
- `Act 5: the case table agrees with an independent BCT derivation for every case` — e2e/claims.spec.ts:677
    - :688 `toBe` expected `4` _(literal)_
    - :700 `toBe` expected `'${ddt[bh][gh]}/16 × ${ddt[bl][gl]}/16'` _(expression)_
    - :701 `toBe` expected `'${bct[bh][gh]}/16 × ${bct[bl][gl]}/16'` _(expression)_
    - :703 `toBe` expected `'${bct[bh][gh] * bct[bl][gl]}/256'` _(expression)_
- `Act 5 FAILURE PATH: the incompatible switch refuses, and the walk says why` — e2e/claims.spec.ts:707
    - :716 `toHaveCount` expected `1` _(literal)_
    - :717 `toContainText` expected _no expected value_ _(none)_
    - :720 `toContainText` expected _no expected value_ _(none)_
    - :725 `toContainText` expected _no expected value_ _(none)_
    - :728 `toHaveCount` expected `0` _(literal)_
    - :735 `expect` expected _no expected value_ _(none)_
- `Act 5: the quartet walk replays a real quartet, checked leg by leg` — e2e/claims.spec.ts:738
    - :740 `toHaveCount` expected `8` _(literal)_
    - :745 `toHaveText` expected `'Step ${i} of 8.'` _(expression)_
    - :749 `toBe` expected `q.p1 ^ q.p2` _(expression)_
    - :751 `toBe` expected `q.c4 ^ q.c2` _(expression)_
    - :753 `toBe` expected `4` _(literal)_
    - :754 `toBe` expected `4` _(literal)_
- `nothing marked [hidden] is actually painted` — e2e/claims.spec.ts:759
    - :771 `toEqual` expected `[]` _(expression)_
- `NEG-1 assertion 1: the fixture is reachable through the UI` — e2e/claims.spec.ts:797
    - :799 `toHaveAttribute` expected `'data-case', 'ladder'` _(expression)_
    - :802 `toHaveText` expected `'Step ${i} of 8.'` _(expression)_
    - :804 `toBeDisabled` expected _no expected value_ _(none)_
    - :814 `toBe` expected `0` _(literal)_
    - :815 `toBe` expected `0` _(literal)_
    - :816 `toBe` expected `16` _(literal)_
    - :817 `toBe` expected `16` _(literal)_
- `NEG-1 assertion 2: in that state every check the page performs reports success` — e2e/claims.spec.ts:820
    - :826 `toHaveText` expected `'Step ${i} of 8.'` _(expression)_
    - :831 `toContainText` expected _no expected value_ _(none)_
    - :835 `toContainText` expected _no expected value_ _(none)_
    - :839 `toHaveCount` expected `1` _(literal)_
    - :841 `toHaveCount` expected `1` _(literal)_
    - :845 `toBe` expected `q.p1 ^ q.p2` _(expression)_
    - :847 `toHaveCount` expected `0` _(literal)_
    - :848 `toHaveCount` expected `0` _(literal)_
    - :849 `toHaveCount` expected `0` _(literal)_
    - :850 `toHaveCount` expected `0` _(literal)_
- `NEG-1 assertion 3: the limitation is visible in that state, not hidden away` — e2e/claims.spec.ts:853
    - :859 `toHaveText` expected `'Step ${i} of 8.'` _(expression)_
    - :862 `toHaveCount` expected `1` _(literal)_
    - :864 `toBeVisible` expected _no expected value_ _(none)_
    - :865 `toContainText` expected _no expected value_ _(none)_
    - :870 `expect` expected _no expected value_ _(none)_
    - :871 `expect` expected _no expected value_ _(none)_
    - :873 `toHaveCount` expected `8` _(literal)_
    - :876 `toHaveCount` expected `1` _(literal)_
    - :877 `toBeVisible` expected _no expected value_ _(none)_
    - :878 `toBe` expected `true` _(expression)_
- `NEG-2: a unique recovery says on screen that the master key is still secret` — e2e/claims.spec.ts:889
    - :898 `toHaveCount` expected `1` _(literal)_
    - :899 `toContainText` expected _no expected value_ _(none)_
    - :903 `expect` expected _no expected value_ _(none)_
    - :904 `expect` expected _no expected value_ _(none)_
    - :906 `toHaveCount` expected `0` _(literal)_
    - :907 `toBeVisible` expected _no expected value_ _(none)_
    - :913 `toHaveLength` expected `1` _(literal)_
    - :914 `expect` expected _no expected value_ _(none)_
- `the page says it is not production crypto, in the page` — e2e/claims.spec.ts:919
    - :921 `toContainText` expected `'Not production cryptography'` _(literal)_
    - :922 `toBeVisible` expected _no expected value_ _(none)_
    - :927 `toBe` expected `0` _(literal)_
    - :928 `toHaveCount` expected `0` _(literal)_
- `the attack model is stated before Act 4 runs (invariant I6)` — e2e/claims.spec.ts:931
    - :934 `toBeVisible` expected _no expected value_ _(none)_
    - :935 `toContainText` expected `'adaptive chosen-ciphertext'` _(literal)_
    - :943 `toBe` expected `1` _(literal)_
- `every measured rate on screen carries its sample size (invariant I2)` — e2e/claims.spec.ts:946
    - :949 `expect` expected _no expected value_ _(none)_
    - :952 `expect` expected _no expected value_ _(none)_
    - :955 `expect` expected _no expected value_ _(none)_
    - :958 `expect` expected _no expected value_ _(none)_
- `the scripture footer is the last visible element, verbatim and once` — e2e/claims.spec.ts:963
    - :966 `toHaveCount` expected `1` _(literal)_
    - :967 `toHaveText` expected _no expected value_ _(none)_
    - :980 `toBe` expected `true` _(expression)_
- `twenty rapid S-box toggles never leave one table’s numbers under the other’s label` — e2e/claims.spec.ts:1001
    - :1030 `toHaveAttribute` expected `'aria-busy', 'true', settled` _(expression)_
    - :1031 `toHaveAttribute` expected `'aria-busy', 'true', settled` _(expression)_
    - :1032 `toHaveAttribute` expected `'aria-busy', 'true', settled` _(expression)_
    - :1036 `toEqual` expected `[` _(expression)_
    - :1041 `toHaveCount` expected `4` _(literal)_
    - :1047 `toBe` expected `'${expected}/256'` _(expression)_
    - :1055 `toBe` expected `'${bct[bh][gh]}/16 and ${bct[bl][gl]}/16'` _(expression)_
- `Act 5 drops an older quartet response even when both cases use the same split` — e2e/claims.spec.ts:1058
    - :1103 `toHaveAttribute` expected `'data-case', 'ladder'` _(expression)_
    - :1107 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :1108 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :1109 `toHaveText` expected _no expected value_ _(none)_
- `a panel is marked busy while it runs and settles afterwards` — e2e/claims.spec.ts:1114
    - :1125 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :1126 `toHaveCount` expected `1` _(literal)_
- `pressing a run button does not steal focus from it` — e2e/claims.spec.ts:1129
    - :1137 `expect` expected _no expected value_ _(none)_
    - :1145 `toBe` expected `1` _(literal)_
- `each panel announces ONE sentence, not its whole contents` — e2e/claims.spec.ts:1148
    - :1155 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :1156 `toHaveAttribute` expected `'aria-live', 'polite'` _(expression)_
    - :1158 `expect` expected _no expected value_ _(none)_
    - :1160 `expect` expected _no expected value_ _(none)_
    - :1164 `toHaveAttribute` expected `'role', 'region'` _(expression)_
    - :1165 `expect` expected _no expected value_ _(none)_
- `the share link round-trips every control` — e2e/claims.spec.ts:1169
    - :1175 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :1181 `toHaveCount` expected `1` _(literal)_
    - :1183 `expect` expected _no expected value_ _(none)_
    - :1184 `expect` expected _no expected value_ _(none)_
    - :1185 `expect` expected _no expected value_ _(none)_
    - :1186 `expect` expected _no expected value_ _(none)_
    - :1190 `toHaveValue` expected `'0x04'` _(literal)_
    - :1191 `toHaveValue` expected `'4'` _(literal)_
    - :1192 `toHaveValue` expected `'0xabcd'` _(literal)_
    - :1193 `toHaveAttribute` expected `'data-case', 'amplified'` _(expression)_
- `a share link cannot inject a value the controls do not offer` — e2e/claims.spec.ts:1196
    - :1202 `toHaveAttribute` expected `'data-run', '0'` _(expression)_
    - :1204 `toHaveValue` expected `'weak'` _(literal)_
    - :1205 `toHaveValue` expected `'3'` _(literal)_
    - :1206 `toHaveValue` expected `'256'` _(literal)_
    - :1207 `toHaveValue` expected `'4,10'` _(literal)_
    - :1208 `toHaveAttribute` expected `'data-case', 'ladder'` _(expression)_
- `Reset everything really restores every shipped default` — e2e/claims.spec.ts:1211
    - :1219 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :1225 `toHaveValue` expected `'weak'` _(literal)_
    - :1226 `toHaveValue` expected `'0x0a'` _(literal)_
    - :1227 `toHaveValue` expected `'0x01'` _(literal)_
    - :1228 `toHaveValue` expected `'256'` _(literal)_
    - :1229 `toHaveValue` expected `'256'` _(literal)_
    - :1230 `toHaveValue` expected `'512'` _(literal)_
    - :1231 `toHaveAttribute` expected `'data-case', 'ladder'` _(expression)_
    - :1233 `toContainText` expected `'IMPOSSIBLE'` _(literal)_
- `the run metadata says how long it took and which thread ran it` — e2e/claims.spec.ts:1236
    - :1239 `toContainText` expected `/\d+ ms/` _(regex)_
    - :1240 `toContainText` expected `/worker thread|main thread/` _(regex)_
- `AUDIT: a structurally allowed difference with zero sample hits is not called observed` — e2e/claims.spec.ts:1244
    - :1252 `toHaveText` expected `'NOT RULED OUT — NOT OBSERVED'` _(literal)_
    - :1253 `toContainText` expected `'zero times in 32,768 pairs'` _(literal)_
    - :1254 `toContainText` expected `'not a proof of impossibility'` _(literal)_
    - :1255 `toContainText` expected `'AND IT HAPPENED'` _(literal)_
    - :1256 `toContainText` expected `'Not ruled out, but not observed in this sample'` _(literal)_
- `AUDIT: all manual measurement controls retire their completed results` — e2e/claims.spec.ts:1259
    - :1267 `toHaveCount` expected `1` _(literal)_
    - :1268 `toHaveCount` expected `0` _(literal)_
    - :1269 `expect` expected _no expected value_ _(none)_
- `AUDIT: edits retire pending jobs in all four manual panels` — e2e/claims.spec.ts:1273
    - :1287 `toHaveText` expected `'VERDICT RETIRED'` _(literal)_
    - :1288 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :1296 `toHaveText` expected `'VERDICT RETIRED'` _(literal)_
    - :1297 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
- `AUDIT: a replacement run can finish before a retired run without being overwritten` — e2e/claims.spec.ts:1301
    - :1311 `toContainText` expected `'POSSIBLE — AND IT HAPPENED'` _(literal)_
    - :1312 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :1320 `toBe` expected `current` _(expression)_
- `AUDIT: an invalid sieve input cannot be replaced by an older successful answer` — e2e/claims.spec.ts:1323
    - :1331 `toContainText` expected `'E_RANGE'` _(literal)_
    - :1338 `toContainText` expected `'E_RANGE'` _(literal)_
    - :1339 `toHaveCount` expected `0` _(literal)_
- `AUDIT: an invariant breach withdraws every sieve success claim and announcement` — e2e/claims.spec.ts:1342
    - :1349 `toContainText` expected `'E_TRUE_KEY_ELIMINATED'` _(literal)_
    - :1350 `toHaveCount` expected `0` _(literal)_
    - :1351 `toContainText` expected `'The true subkey was eliminated'` _(literal)_
    - :1352 `toContainText` expected `'survived'` _(literal)_
- `AUDIT: zero p2q2 is below a positive interval in every stronger-box case` — e2e/claims.spec.ts:1355
    - :1362 `toHaveText` expected `'p2q2 IS BELOW THE INTERVAL'` _(literal)_
    - :1363 `toContainText` expected `'One stated half has no trail'` _(literal)_
    - :1365 `expect` expected _no expected value_ _(none)_
    - :1368 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :1371 `toHaveText` expected `'DISTINGUISHED BY FEWER RETURNS'` _(literal)_
    - :1372 `toContainText` expected `'a detectable deficit also distinguishes it'` _(literal)_
    - :1373 `toContainText` expected `'intervals do not overlap'` _(literal)_
- `AUDIT: switch explanations use the selected S-box and split` — e2e/claims.spec.ts:1376
    - :1387 `toContainText` expected `closed ? 'closes for ${closed} of 256' : 'closes for none of the 256'` _(expression)_
    - :1388 `toContainText` expected `'this switch is incompatible'` _(literal)_
    - :1394 `toContainText` expected `'round 3: 2 substitution layers before it and 0 after it'` _(literal)_
    - :1395 `toContainText` expected `'The second half is empty'` _(literal)_
    - :1396 `toContainText` expected `'The first half is empty'` _(literal)_
    - :1397 `toContainText` expected `'p2q2 ignores it'` _(literal)_
    - :1398 `toContainText` expected `'a zero entry rules out the stated quartet trail'` _(literal)_
- `AUDIT: the amplified walk displays its real keyed states without claiming impossibility` — e2e/claims.spec.ts:1401
    - :1406 `toContainText` expected `'Key 0x0005, found after trying 6'` _(literal)_
    - :1408 `toContainText` expected `'Key 0x0005'` _(literal)_
    - :1409 `toContainText` expected `'S-box input states 0x10 , 0xaf'` _(literal)_
    - :1410 `toContainText` expected `'0x4e , 0x67'` _(literal)_
    - :1411 `toContainText` expected `'0x1f , 0x36'` _(literal)_
    - :1412 `toContainText` expected `'0x35 , 0x8a'` _(literal)_
    - :1413 `toHaveText` expected `'THE COMPLETE QUARTET RETURNED'` _(literal)_
    - :1414 `toContainText` expected `'IMPOSSIBLE ONE WAY'` _(literal)_
    - :1417 `toContainText` expected `'C = S(X XOR K3) XOR K4'` _(literal)_
    - :1418 `toContainText` expected `'rotating the 16-bit master key left by 12 bits'` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (14550 bytes)
- `scripts/challenge-mutations.mjs` (9566 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `src/crypto/permutation.ts` (1663 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 30945 bytes):

```markdown
**Impossible differentials · Boomerang (Wagner 1999) · BCT (Cid et al. 2018)**

When no single differential survives enough rounds, split the cipher in half and
chain two short ones — or use a difference that can *never* happen.

**[Live demo →](https://systemslibrarian.github.io/crypto-lab-return-path/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-return-path/blob/HEAD/README.md

---

## SAT Break

- **slug**: `crypto-lab-sat-break`
- **repo**: https://github.com/systemslibrarian/crypto-lab-sat-break
- **live**: https://systemslibrarian.github.io/crypto-lab-sat-break/
- **commit_sha**: `691cff14bce6538e63e43406b2812a558f3b7098` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #6ed9e8
- **MISSING FIELDS**: verification

**Name (H1)**: SAT Break  — _read from src/main.ts_

**Subtitle**: Toy SPN · Boolean constraints · SAT key search  — _read from src/main.ts_

**Description**: Turn a small cipher into clauses, ask a real SAT solver for keys, and check what those keys actually explain.  — _read from src/main.ts_

**Why it matters**: A solver can find a key that fits every example you gave it. Whether that key is unique, works on unseen messages, or equals the original key takes separate evidence.  — _read from src/main.ts_

**Card copy**: Encode a toy cipher as Boolean clauses, recover consistent keys with a real SAT solver, and test how observations, withheld pairs, and equivalent keys limit the claim.

**Chips**: SAT · CNF · CaDiCaL · Toy SPN

**Implements**: Toy SPN `src/crypto/spn.ts:99`

**Attacks shown**: _none derived_

**References**: AES, SHA-256

**Standards body**: _none_

**Implementation**: WASM

**Spec citations, exactly as written**:

- `10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:84 (2×)
- `10.1007/978-3-031-65627-9_7` — first seen README.md:88 (2×)
- `10.1007/978-3-540-77272-9_10` — first seen README.md:82 (2×)
- `10.1007/978-3-642-02777-2_24` — first seen README.md:86 (2×)
- `10.1023/A:1006326723002` — first seen README.md:81 (2×)
- `10.1080/0161-110291890885` — first seen README.md:85 (2×)
- `10.48550/arXiv.2005.13415` — first seen README.md:87 (2×)
- `10.5220/0011327900003283` — first seen README.md:83 (2×)
- `arXiv:2005.13415` — first seen README.md:87 (2×)
- `CHES 2007` — first seen src/crypto/sbox.ts:13 (2×)
- `doi.org/10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:84 (2×)
- `doi.org/10.1007/978-3-031-65627-9_7` — first seen README.md:88 (2×)
- `doi.org/10.1007/978-3-540-77272-9_10` — first seen README.md:82 (3×)
- `doi.org/10.1007/978-3-642-02777-2_24` — first seen README.md:86 (2×)
- `doi.org/10.1023/A:1006326723002` — first seen README.md:81 (2×)
- `doi.org/10.1080/0161-110291890885` — first seen README.md:85 (3×)
- `doi.org/10.48550/arXiv.2005.13415` — first seen README.md:87 (2×)
- `doi.org/10.5220/0011327900003283` — first seen README.md:83 (2×)
- `ePrint 2006/402` — first seen README.md:82 (2×)

**Stated limitations (page)**:

- _(limitation, src/main.ts)_ Every encryption check passes. The original key bits still have not been uniquely identified.

**README — What Can Go Wrong**:

```text
- A SAT model can fit the observed pairs and fail a withheld pair. That is insufficient evidence, not a solver defect.
- Passing sampled withheld checks is weaker than comparing all 256 plaintexts.
- A different one-round master key can implement the exact same function. Even a complete codebook match does not prove original bits.
- Reaching a cap, Stop, UNKNOWN, or timeout does not prove all keys have been found. Only a blocking query returning UNSAT or an explicitly identified exhaustive scan can establish completeness.
- A candidate that fails a direct observed-pair check signals an internal encoding, solver, or decoding problem; the page suppresses recovery claims in that state.
```

**Claims tested** (e2e/claims.spec.ts, 12 test(s)):

- `pinned CaDiCaL bridge loads, returns SAT/UNSAT, and accepts incremental clauses` — e2e/claims.spec.ts:3
    - :22 `toEqual` expected `{ empty: 10, freeBit: -1, sat: 10, model: 1, unsat: 20 }` _(expression)_
- `cipher map and clause inspector explain the actual gate constraints` — e2e/claims.spec.ts:25
    - :27 `toHaveCount` expected `5` _(literal)_
    - :28 `toContainText` expected `'Every pair shares the same 16-bit master key'` _(literal)_
    - :29 `toContainText` expected `'These input bits XOR to 0. You proposed output 0.'` _(literal)_
    - :30 `toContainText` expected `'Valid assignment. 4/4 actual clauses satisfied.'` _(literal)_
    - :32 `toContainText` expected `'These input bits XOR to 1. You proposed output 0.'` _(literal)_
    - :33 `toContainText` expected `'Invalid assignment.'` _(literal)_
    - :35 `toContainText` expected `'Valid assignment.'` _(literal)_
    - :40 `toContainText` expected `'The S-box maps input 0 to E. You proposed output E.'` _(literal)_
    - :41 `toContainText` expected `'Valid assignment.'` _(literal)_
    - :43 `toContainText` expected `'Invalid assignment.'` _(literal)_
    - :46 `toBeHidden` expected _no expected value_ _(none)_
    - :47 `toContainText` expected `'the observed ciphertext requires bit 0'` _(literal)_
    - :49 `toContainText` expected `'Invalid assignment.'` _(literal)_
    - :51 `toBeVisible` expected _no expected value_ _(none)_
    - :52 `toHaveValue` expected `'0'` _(literal)_
- `real WASM solver fits a public pair and the supplied wrong key fails withheld evidence` — e2e/claims.spec.ts:55
    - :57 `toBeVisible` expected _no expected value_ _(none)_
    - :58 `toHaveText` expected `'624'` _(literal)_
    - :60 `toContainText` expected `'At least 1 key found', { timeout: 45_000 }` _(expression)_
    - :63 `toContainText` expected `'is SAT', { timeout: 45_000 }` _(expression)_
    - :64 `toContainText` expected `'003F'` _(literal)_
    - :66 `toContainText` expected `'33'` _(literal)_
    - :67 `toContainText` expected `'26'` _(literal)_
    - :68 `toContainText` expected `'Fails'` _(literal)_
    - :69 `toContainText` expected `'Passes 8 withheld checks: no'` _(literal)_
    - :72 `toContainText` expected `'cannot fit these observed pairs (UNSAT)', { timeout: 45_000 }` _(expression)_
- `completed SAT sets match exhaustive keys for the fixture prefixes` — e2e/claims.spec.ts:75
    - :80 `toContainText` expected `/all \d+ consistent master keys? found|Solver error:/, { timeout: 60_000 }` _(expression)_
    - :81 `expect` expected _no expected value_ _(none)_
    - :83 `toContainText` expected `'Complete SAT set equals the exhaustive set: ${expected} identical key values.', { timeout: 60_000 }` _(expression)_
- `different one-round keys pass every encryption check without identifying original bits` — e2e/claims.spec.ts:87
    - :92 `toContainText` expected `'is SAT', { timeout: 45_000 }` _(expression)_
    - :93 `toContainText` expected `'original key bits still have not been uniquely identified'` _(literal)_
    - :94 `toContainText` expected `'Same complete encryption function (all 256 plaintexts): yes'` _(literal)_
    - :95 `toContainText` expected `'Different master-key bits from 1234'` _(literal)_
- `a capped or stopped enumeration never claims completeness` — e2e/claims.spec.ts:98
    - :101 `toContainText` expected `'enumeration incomplete', { timeout: 45_000 }` _(expression)_
    - :103 `toContainText` expected `'incomplete'` _(literal)_
    - :104 `toContainText` expected `'all keys'` _(literal)_
- `query changes retire results and DIMACS contains only public evidence` — e2e/claims.spec.ts:107
    - :114 `expect` expected _no expected value_ _(none)_
    - :115 `expect` expected _no expected value_ _(none)_
    - :117 `toHaveText` expected `'1', { timeout: 45_000 }` _(expression)_
    - :119 `toHaveText` expected `'0'` _(literal)_
    - :120 `toHaveText` expected `'1248'` _(literal)_
    - :123 `toHaveText` expected `'0'` _(literal)_
    - :125 `toHaveText` expected `'0'` _(literal)_
    - :126 `toHaveText` expected `'1872'` _(literal)_
- `one-to-six-round selected eight-pair SAT sets equal exhaustive sets` — e2e/claims.spec.ts:129
    - :136 `toContainText` expected `/consistent master keys? found/, { timeout: 60_000 }` _(expression)_
    - :138 `toHaveText` expected `'16'` _(literal)_
    - :140 `toEqual` expected `Array.from({ length: 16 }, (_, i) => '${i.toString(16).toUpperCase()}34'.padStart(4, '1')).sort()` _(expression)_
    - :143 `toContainText` expected `'Complete SAT set equals the exhaustive set:', { timeout: 60_000 }` _(expression)_
- `five-trial complete-set benchmark uses fresh SAT and exhaustive workers` — e2e/claims.spec.ts:147
    - :152 `toContainText` expected `'Five measured repetitions per method completed for complete-set task.', { timeout: 60_000 }` _(expression)_
    - :153 `toContainText` expected `'CaDiCaL WASM'` _(literal)_
    - :154 `toContainText` expected `'Exhaustive worker'` _(literal)_
    - :155 `toContainText` expected `'direct observed-pair verification of SAT candidates'` _(literal)_
    - :157 `toContainText` expected `'CNF encoding, once before trials'` _(literal)_
    - :158 `toContainText` expected `'SAT: model extraction'` _(literal)_
    - :159 `toContainText` expected `'Exhaustive: key scan loop'` _(literal)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `toContainText` expected `'Run this explicitly when ready.'` _(literal)_
- `Stop cancels an active benchmark and a fresh SAT run still works` — e2e/claims.spec.ts:165
    - :169 `toContainText` expected `/SAT (warmup|trial)/` _(regex)_
    - :171 `toContainText` expected `'Benchmark stopped; measurements incomplete.'` _(literal)_
    - :173 `toContainText` expected `'At least 1 key found', { timeout: 45_000 }` _(expression)_
- `stopping a benchmark preserves a proven complete SAT enumeration` — e2e/claims.spec.ts:176
    - :179 `toContainText` expected `'all 262 consistent master keys found', { timeout: 60_000 }` _(expression)_
    - :182 `toContainText` expected `/SAT (warmup|trial)/` _(regex)_
    - :184 `toContainText` expected `'Benchmark stopped; measurements incomplete.'` _(literal)_
    - :185 `toContainText` expected `'SAT enumeration remains complete: 262 consistent master keys.'` _(literal)_
    - :186 `toHaveText` expected `'262'` _(literal)_
- `the visible forward trace belongs to the displayed example inputs and rounds` — e2e/claims.spec.ts:189
    - :193 `toBeVisible` expected _no expected value_ _(none)_
    - :195 `toHaveCount` expected `0` _(literal)_
    - :197 `toContainText` expected `'hexadecimal digits'` _(literal)_
    - :198 `toHaveCount` expected `0` _(literal)_
    - :201 `toBeVisible` expected _no expected value_ _(none)_
    - :203 `toHaveCount` expected `0` _(literal)_
    - :205 `toBeVisible` expected _no expected value_ _(none)_
    - :207 `toHaveCount` expected `0` _(literal)_

**Mutation records** (6 file(s)):

- `docs/mutation-evidence.md` (958 bytes)
- `mutation-evidence-challenge.json` (17185 bytes)
- `scripts/challenge-mutations.mjs` (11507 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `src/crypto/permutation.ts` (1663 bytes)
- `tools/mutation-check.mjs` (7978 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15776 bytes):

```markdown
## What It Is

SAT Break is a browser lab for encoding an 8-bit, 16-bit-key teaching SPN as Boolean clauses and asking the real CaDiCaL CDCL solver for consistent master keys. The target reuses the Heys S-box and the fleet's four-round cipher from Biham Lens and Return Path, with Return Path's one-to-six-round extension. It is **not production cryptography**: the entire 65,536-key space can be scanned directly.

A satisfying assignment fits the observed plaintext/ciphertext pairs. It does not by itself establish that the key is unique, that it passes withheld checks, or that its bits equal the original key.

In the **Challenge** at the end of the page, students write those clauses themselves in Python, give them to the same CaDiCaL solver, and use withheld pairs to decide whether the solver's key is the right one. The page measures how often their program recovers the key over fresh random games.
```

Full README: https://github.com/systemslibrarian/crypto-lab-sat-break/blob/HEAD/README.md

---

## RSA Small Roots

- **slug**: `crypto-lab-rsa-small-roots`
- **repo**: https://github.com/systemslibrarian/crypto-lab-rsa-small-roots
- **live**: https://systemslibrarian.github.io/crypto-lab-rsa-small-roots/
- **commit_sha**: `570a147e28cc08a68b0a18eeb8b5f3113964ede9` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: advanced  ·  **--accent**: #c4a3ff
- **MISSING FIELDS**: why_it_matters, verification

**Name (H1)**: RSA Small Roots  — _read from index.html_

**Subtitle**: Coppersmith · Wiener · Exact arithmetic  — _read from index.html_

**Description**: Recover a structured message, a partly exposed factor, or a dangerously small private exponent, then inspect the exact public evidence.  — _read from index.html_

**Why it matters**: _MISSING_

**Card copy**: Recover textbook RSA secrets three ways: lattice small roots from a known start of the message, rebuilding a prime from its high bits, and Wiener's attack on a small private exponent, each with exact public verification.

**Chips**: Textbook RSA · Coppersmith · Exact LLL · Wiener Attack

**Implements**: RSA `src/simulator/oracle.ts:23`, Wiener attack `src/wiener/attack.ts:50`

**Attacks shown**: Factoring `README.md:61`, Lattice reduction `src/attacks/public.ts:3`

**References**: GGH, ML-KEM, Miller–Rabin, RSA-OAEP, SHA-256, Schnorr, Shor's algorithm

**Standards body**: IETF

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-642-02295-1_10` — first seen README.md:185 (3×)
- `10.1007/978-3-642-42045-0_18` — first seen README.md:184 (2×)
- `10.1007/BF01457454` — first seen README.md:181 (2×)
- `10.1007/BFb0024458` — first seen README.md:180 (2×)
- `10.1007/s001459900030` — first seen README.md:179 (2×)
- `10.1109/18.54902` — first seen README.md:182 (2×)
- `10.1109/18.850673` — first seen README.md:183 (2×)
- `10.17487/RFC8017` — first seen README.md:186 (2×)
- `ASIACRYPT 2013` — first seen README.md:184 (2×)
- `doi.org/10.1007/978-3-642-02295-1_10` — first seen README.md:185 (2×)
- `doi.org/10.1007/978-3-642-42045-0_18` — first seen README.md:184 (2×)
- `doi.org/10.1007/BF01457454` — first seen README.md:181 (3×)
- `doi.org/10.1007/BFb0024458` — first seen README.md:180 (3×)
- `doi.org/10.1007/s001459900030` — first seen README.md:179 (3×)
- `doi.org/10.1109/18.54902` — first seen README.md:182 (4×)
- `doi.org/10.1109/18.850673` — first seen README.md:183 (2×)
- `doi.org/10.17487/RFC8017` — first seen README.md:186 (4×)
- `ePrint 2026/2985` — first seen README.md:99 (2×)
- `RFC 8017` — first seen README.md:186 (5×)
- `rfc8017` — first seen README.md:91 (2×)

**README — What Can Go Wrong**:

```text
- The message attacker needs N, e = 3, ciphertext, known prefix, and suffix width. It does not receive an arbitrary unknown message and recover it from ciphertext alone.
- The allowed message interval must fit entirely below N. The UTF-8 prefix is distinct from the arbitrary secret bitstring; fixed-width hex and binary are authoritative.
- The factor attacker needs an aligned hint of the larger prime. Balanced primes alone do not guarantee that both factors exceed √N. A candidate must directly divide N, satisfy the high-bit hint, and be the larger factor.
- A correct encryption/decryption round trip does not establish confidentiality. The default visible result is **DECRYPTS CORRECTLY — SUFFIX RECOVERED WITHOUT THE PRIVATE KEY**.
- No verified root found, cancellation, resource limit, invalid input, and integrity error are different states. None establishes security. A completed certified search missing a valid simulator target is an integrity defect.
- A failed certificate does not imply recovery is impossible. Asymptotic `N^(1/3)` and `N^(1/4)` are background scales, not finite guarantees for every preset.
- Under the stated generated-key model, Wiener’s theorem guarantees recovery for `d < N^(1/4)/3`. Failing above it is not safety. Boneh–Durfee (not run here) reports the `N^0.292` range under a heuristic algebraic-independence assumption; it is not a proved threshold.
- Increasing e is not a general repair for textbook RSA’s missing secure encoding. This known-prefix/small-suffix model does not directly describe correctly implemented RSA-OAEP; see [PKCS #1 §7.1](https://www.rfc-editor.org/rfc/rfc8017.html#section-7.1).

The browser CSPRNG supplies fresh candidates and uniformly rejection-sampled witnesses. A small-prime sieve and 64 independent Miller–Rabin rounds establish probable primality, not a primality proof. Distinct primes have equal bit lengths; the requested modulus length is checked. Message keys have `gcd(3,φ(N)) = 1` and a checked simulator round trip. Keys and secrets remain in memory in the simulator worker. The Wiener attacker receives exactly `{ scenario, N, e }`; every allowlisted attack payload excludes factors, private exponents, secrets, simulator seeds, and oracle closures. This separation is a teaching boundary; it does not hide browser memory from the browser’s owner.

Limits: ≤1024-bit modulus, ≤12-dimensional lattice, 1–256 unknown bits at the lattice engine boundary (8–200 in its UI), Wiener d widths from 16 bits through half the selected modulus width, ≤11-degree reduced polynomial, 65,536-bit arithmetic guard, 100,000 counted work steps, and a trace of at most 600 events / 2 MiB of recorded ASCII operands. The default deadline is 15 seconds; the explicit extended preset is 60 seconds. A 1 ms diagnostic preset distinguishes an incomplete computation from a negative result. Key generation has a 30-second main-thread watchdog. Main-thread termination interrupts synchronous worker computations and stale run IDs cannot reinstate results.

Out of scope: Håstad implementation, Boneh–Durfee implementation, Blömer–May, arbitrary-exponent Coppersmith attacks, multivariate polynomials, known-LSB factoring, ROCA, BKZ, and an OAEP attack.

**Research note (November 2026):** [Ding et al., ePrint 2026/2985](https://opencryptology.org/2026/2985). The preprint characterizes optimal small-root bounds for a specific family of lattice constructions (standard triangular shifts) applied to modular equations with two unknowns. The lattice exhibits here each solve for one unknown: a message suffix or the missing low bits of a prime. The new result does not change the lab’s sufficient bound or how it verifies a recovered root.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:7
    - :7 `toBeEnabled` expected `{timeout:30000}` _(expression)_
- `message recovery is re-encrypted from displayed public inputs and defeats confidentiality despite the round trip` — e2e/claims.spec.ts:8
    - :10 `toBe` expected `512` _(literal)_
    - :11 `toHaveAttribute` expected `'data-value','true'` _(expression)_
    - :13 `toBe` expected `true` _(expression)_
    - :14 `toContainText` expected `'DECRYPTS CORRECTLY — SUFFIX RECOVERED WITHOUT THE PRIVATE KEY'` _(literal)_
    - :15 `toBeVisible` expected _no expected value_ _(none)_
    - :16 `toContainText` expected `'knows the prefix'` _(literal)_
    - :17 `toBe` expected `2+Number(k)/4` _(expression)_
- `factor recovery multiplies to displayed N and matches the promised high bits` — e2e/claims.spec.ts:19
    - :20 `toBeEnabled` expected _no expected value_ _(none)_
    - :22 `toBe` expected `N` _(expression)_
    - :23 `toBe` expected `await read(page,'recovered-x')` _(expression)_
- `finite sufficient prediction has the exact maximal integer and bit width` — e2e/claims.spec.ts:25
    - :28 `toBeEnabled` expected _no expected value_ _(none)_
    - :31 `toBe` expected `r*m+t` _(expression)_
    - :32 `toBe` expected `C` _(expression)_
    - :33 `toBe` expected `C*X**Q` _(expression)_
    - :34 `toHaveAttribute` expected `'data-value',String(C*X**Q<R)` _(expression)_
    - :35 `toBe` expected `true` _(expression)_
- `selected vector certificate is recomputed from actual displayed coefficients for both models` — e2e/claims.spec.ts:38
    - :41 `toBeEnabled` expected _no expected value_ _(none)_
    - :47 `toBe` expected `n` _(expression)_
    - :48 `toBe` expected `S` _(expression)_
    - :49 `toHaveAttribute` expected `'data-value',String(n*S<N**(factor?m:2n*m))` _(expression)_
    - :51 `toBe` expected `evaluation` _(expression)_
- `changing mathematical inputs retires a recovery immediately; selecting the same scenario is a no-op` — e2e/claims.spec.ts:55
    - :56 `toBeVisible` expected _no expected value_ _(none)_
    - :57 `toBeHidden` expected _no expected value_ _(none)_
    - :58 `toBeEnabled` expected _no expected value_ _(none)_
- `cancellation, reset, invalid input, and transcript export describe the actual state` — e2e/claims.spec.ts:60
    - :61 `toHaveAttribute` expected `'data-status','cancelled'` _(expression)_
    - :62 `toHaveAttribute` expected `'data-status','invalid-input'` _(expression)_
    - :63 `toBeEnabled` expected _no expected value_ _(none)_
    - :65 `toBe` expected `'verified-recovery'` _(literal)_
- `the actual attack worker payload is public-only, and delayed stale results cannot restore a verdict` — e2e/claims.spec.ts:67
    - :87 `toEqual` expected `['N','ciphertext','e','prefixValue','scenario','suffixBits']` _(expression)_
    - :88 `toBeHidden` expected _no expected value_ _(none)_
    - :91 `toBeHidden` expected _no expected value_ _(none)_
- `Wiener recovery, sufficient boundary, and RSA checks are recomputed from displayed integers` — e2e/claims.spec.ts:93
    - :95 `toContainText` expected `'N = pq for distinct same-bit-length primes'` _(literal)_
    - :96 `toContainText` expected `'least positive d⁻¹ mod φ(N)'` _(literal)_
    - :97 `toContainText` expected `'outside this model is an observation, not this theorem'` _(literal)_
    - :98 `toContainText` expected `'not a proved threshold'` _(literal)_
    - :100 `toBe` expected `expectedD` _(expression)_
    - :101 `toBe` expected `BigInt(2*N.toString(2).length)` _(expression)_
    - :102 `toBeVisible` expected `{timeout:30000}` _(expression)_
    - :103 `toHaveAttribute` expected `'data-value','true'` _(expression)_
    - :105 `toBe` expected `secret` _(expression)_
    - :107 `toBe` expected `ciphertext` _(expression)_
    - :108 `toContainText` expected `'heuristic algebraic-independence assumption'` _(literal)_
    - :109 `toHaveCount` expected `0` _(literal)_
- `Wiener reselect is a no-op and changing private-exponent width retires the result` — e2e/claims.spec.ts:111
    - :112 `toBeVisible` expected `{timeout:30000}` _(expression)_
    - :113 `toBeVisible` expected _no expected value_ _(none)_
    - :114 `toBeHidden` expected _no expected value_ _(none)_
- `Wiener attack worker receives only scenario, N, and e` — e2e/claims.spec.ts:116
    - :123 `toEqual` expected `['N','e','scenario']` _(expression)_
- `Wiener no-recovery evidence keeps the negative claim visible and never presents safety` — e2e/claims.spec.ts:125
    - :126 `toBeEnabled` expected `{timeout:30000}` _(expression)_
    - :127 `toHaveText` expected `'258 bits'` _(literal)_
    - :128 `toBeVisible` expected `{timeout:30000}` _(expression)_
    - :129 `toHaveAttribute` expected `'data-value','false'` _(expression)_
    - :130 `toHaveAttribute` expected `'data-outcome','not-recovered'` _(expression)_
    - :131 `toHaveText` expected `"Surviving Wiener's attack does not make a small private exponent safe."` _(literal)_
    - :132 `toContainText` expected `'not a proved threshold'` _(literal)_
    - :134 `toBe` expected `N` _(expression)_
    - :135 `toHaveText` expected `'d^250 < N^73'` _(literal)_
    - :136 `toBe` expected `'rgb(38, 34, 23)'` _(literal)_
- `keyboard operation and 320px reflow keep all controls and inspectors reachable` — e2e/claims.spec.ts:138
    - :139 `expect` expected _no expected value_ _(none)_
    - :140 `toBeVisible` expected `{timeout:30000}` _(expression)_
    - :141 `toBe` expected `true` _(expression)_
- `resource limit remains an incomplete run and cannot be mistaken for a negative root verdict` — e2e/claims.spec.ts:143
    - :145 `toHaveAttribute` expected `'data-status','resource-limit'` _(expression)_
    - :146 `toContainText` expected `'not a completed root search'` _(literal)_
- `reduction stepper replays actual coefficient changes from the exported original basis` — e2e/claims.spec.ts:148
    - :153 `toBe` expected `true` _(expression)_
    - :163 `toBe` expected `before[column]` _(expression)_
    - :177 `toHaveAttribute` expected `'data-status','integrity-error'` _(expression)_
    - :178 `toHaveAttribute` expected `'data-value','false'` _(expression)_
    - :179 `toBeHidden` expected _no expected value_ _(none)_
    - :180 `toContainText` expected `worker==='attack'?'failed independent public verification':'simulator cross-check disagreed'` _(expression)_
    - :196 `toHaveAttribute` expected `'data-status','integrity-error'` _(expression)_
    - :197 `toBeHidden` expected _no expected value_ _(none)_
- `changing the budget during Wiener key generation leaves a usable challenge` — e2e/claims.spec.ts:199
    - :201 `toBeEnabled` expected `{timeout:30000}` _(expression)_
- `invalid prefix retires the displayed input and its arithmetic` — e2e/claims.spec.ts:204
    - :207 `toHaveText` expected `'é📚'` _(literal)_
    - :208 `toContainText` expected `'0xc3a9f09f939a'` _(literal)_
    - :209 `toHaveCount` expected `1` _(literal)_
    - :212 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :213 `toHaveText` expected `'—'` _(literal)_
    - :214 `toHaveCount` expected `0` _(literal)_
    - :215 `toBeDisabled` expected _no expected value_ _(none)_
    - :218 `toHaveText` expected `'New'` _(literal)_
    - :219 `toHaveCount` expected `1` _(literal)_

**Mutation records** (6 file(s)):

- `mutation-evidence-challenge.json` (17840 bytes)
- `scripts/challenge-mutations.mjs` (13102 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation-report.mjs` (3664 bytes)
- `scripts/mutations.mjs` (10138 bytes)
- `src/wiener/mutation-report.test.ts` (1010 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22841 bytes):

```markdown
Coppersmith · Howgrave-Graham · Exact LLL
```

Full README: https://github.com/systemslibrarian/crypto-lab-rsa-small-roots/blob/HEAD/README.md

---

## Next Number

- **slug**: `crypto-lab-next-number`
- **repo**: https://github.com/systemslibrarian/crypto-lab-next-number
- **live**: https://systemslibrarian.github.io/crypto-lab-next-number/
- **commit_sha**: `c2cfe4f15364f0d4c0daa8d7e8431811bdca906e` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | RANDOMNESS  ·  **level**: advanced  ·  **--accent**: #50e1c5
- **MISSING FIELDS**: verification

**Name (H1)**: Next Number  — _read from index.html_

**Subtitle**: Next-bit unpredictability · LCG prediction · java.util.Random  — _read from index.html_

**Description**: Predict a generator’s future from observed outputs and test the same guess against ChaCha20.  — _read from index.html_

**Why it matters**: Simulation generators can look random while revealing future tokens. A cryptographic generator must resist prediction, not merely pass visual checks.  — _read from index.html_

**Card copy**: Predict a generator's next output: read a toy LCG off its own recurrence, recover Java's 48-bit state from two ints, then lift a 512-bit truncated LCG with lattice reduction.

**Chips**: LCG · java.util.Random · Lattice Reduction · ChaCha20

**Implements**: ChaCha20 `src/gen/chacha.ts:5`

**Attacks shown**: Lattice reduction `src/main.ts:18`

**References**: Blum–Blum–Shub

**Standards body**: IETF

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/bf02252875` — first seen README.md:91 (2×)
- `10.1109/tdsc.2016.2537799` — first seen README.md:94 (2×)
- `10.1137/0213053` — first seen README.md:89 (2×)
- `10.1145/22145.22184` — first seen README.md:92 (2×)
- `10.1145/58562.59305` — first seen README.md:90 (2×)
- `10.17487/RFC8439` — first seen README.md:95 (2×)
- `10.46586/tosc.v2020.i3.175-196` — first seen README.md:93 (2×)
- `doi.org/10.1007/bf02252875` — first seen README.md:91 (2×)
- `doi.org/10.1109/tdsc.2016.2537799` — first seen README.md:94 (2×)
- `doi.org/10.1137/0213053` — first seen README.md:89 (2×)
- `doi.org/10.1145/22145.22184` — first seen README.md:92 (2×)
- `doi.org/10.1145/58562.59305` — first seen README.md:90 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:95 (2×)
- `doi.org/10.46586/tosc.v2020.i3.175-196` — first seen README.md:93 (2×)
- `NIST SP 800-22` — first seen src/main.ts:20 (1×)
- `RFC 8439` — first seen README.md:5 (14×)
- `rfc8439` — first seen README.md:81 (2×)

**README — What Can Go Wrong**:

```text
Java Random is not a cryptographic generator. Its output can look balanced while the published recurrence lets an adversary derive the next output. A measured half-win rate for this particular predictor against ChaCha20 is not a proof of security against all efficient predictors.
```

**Claims tested** (e2e/claims.spec.ts, 4 test(s)):

- `rendered Java state reproduces observed outputs and ten predictions` — e2e/claims.spec.ts:5
    - :8 `toContainText` expected `'state recovered',{timeout:30000}` _(expression)_
    - :10 `toBe` expected `second` _(expression)_
    - :12 `toBe` expected `first` _(expression)_
    - :14 `toEqual` expected `future` _(expression)_
    - :15 `toContainText` expected `'Retired'` _(literal)_
    - :17 `toContainText` expected `'Wilson 95%',{timeout:60000}` _(expression)_
    - :19 `expect` expected _no expected value_ _(none)_
    - :20 `toBeCloseTo` expected `Math.abs(Number(matched![1])/Number(matched![2])-.5),2` _(expression)_
    - :21 `expect` expected _no expected value_ _(none)_
- `512-bit lattice predictions reproduce the rendered independent continuation` — e2e/claims.spec.ts:23
    - :30 `toContainText` expected `'unique 512-bit state recovered'` _(literal)_
    - :33 `expect` expected _no expected value_ _(none)_
    - :35 `toBe` expected `r0` _(expression)_
    - :36 `toBe` expected `r1` _(expression)_
    - :38 `toEqual` expected `future` _(expression)_
- `multiplier trial states its odd-only sampling domain and theorem boundary` — e2e/claims.spec.ts:41
    - :43 `toBeVisible` expected _no expected value_ _(none)_
    - :46 `toContainText` expected `'random odd-multiplier trials', { timeout: 120000 }` _(expression)_
    - :47 `toContainText` expected `'invertible modulo 2⁵¹²'` _(literal)_
    - :48 `toContainText` expected `'98.4375% lower bound ranges over all multipliers'` _(literal)_
    - :49 `toContainText` expected `'conservative 96.875% lower bound'` _(literal)_
    - :50 `toContainText` expected `'Neither percentage guarantees this 200-trial sample'` _(literal)_
- `chance-rate interpretation follows the displayed interval for the same generator` — e2e/claims.spec.ts:53
    - :73 `toContainText` expected `wording` _(expression)_
    - :74 `toContainText` expected `'50% chance rate'` _(literal)_

**Mutation records** (3 file(s)):

- `docs/evidence/student-challenge-mutations.json` (21706 bytes)
- `scripts/mutations.json` (953 bytes)
- `scripts/mutations.mjs` (2596 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 10518 bytes):

```markdown
## What It Is

Implements a four-digit toy LCG, Java SE 21 java.util.Random’s exact 48-bit recurrence, a 512-bit truncated LCG from Boneh–Shoup v0.6 §3.7.1, and an RFC 8439 ChaCha20 control. The 2-D lattice reduction and Java hidden-bit searches use exact BigInt arithmetic. Not production crypto — a teaching demo. A Python Challenge lets students write their own predictor and measure it. All material is generated in memory; this static site has no account, backend or key storage.
```

Full README: https://github.com/systemslibrarian/crypto-lab-next-number/blob/HEAD/README.md

---

## DVD Scramble

- **slug**: `crypto-lab-dvd-scramble`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dvd-scramble
- **live**: https://systemslibrarian.github.io/crypto-lab-dvd-scramble/
- **commit_sha**: `beb20b21d2cf81240b366ed3e4d7d9b163defcb7` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #ffce75
- **MISSING FIELDS**: verification

**Name (H1)**: DVD Scramble  — _read from index.html_

**Subtitle**: CSS stream cipher · two LFSRs and an adder  — _read from index.html_

**Description**: Step two real LFSRs, observe their carry, and recover the book’s 40-bit CSS variant from known keystream bytes.  — _read from index.html_

**Why it matters**: Adding two small registers did not make a strong 40-bit cipher. An invertible byte adder lets a guess of one register determine the other.  — _read from index.html_

**Card copy**: Break the DVD Content Scrambling System built from two LFSRs: guess the smaller register, let algebra fix the rest, try all 65,536 seeds against known bytes, then confirm the key on 32 unseen ones.

**Chips**: CSS · LFSR · Known-Plaintext · Key Recovery

**Implements**: N/A

**Attacks shown**: Brute force `src/main.ts:100`, Key recovery `README.md:51`

**References**: RC4

**Standards body**: _none_

**Implementation**: N/A (model or attack)

**Spec citations, exactly as written**:

- `10.1007/3-540-39799-x_20` — first seen README.md:125 (2×)
- `10.1007/3-540-39799-x_21` — first seen README.md:126 (2×)
- `10.1007/bf00191322` — first seen README.md:127 (2×)
- `10.1007/s001459900024` — first seen README.md:128 (2×)
- `10.1109/tit.2009.2021316` — first seen README.md:129 (2×)
- `10.11485/itetr.21.31.0_15` — first seen README.md:123 (2×)
- `CRYPTO ’85` — first seen README.md:125 (4×)
- `doi.org/10.1007/3-540-39799-x_20` — first seen README.md:125 (2×)
- `doi.org/10.1007/3-540-39799-x_21` — first seen README.md:126 (2×)
- `doi.org/10.1007/bf00191322` — first seen README.md:127 (2×)
- `doi.org/10.1007/s001459900024` — first seen README.md:128 (2×)
- `doi.org/10.1109/tit.2009.2021316` — first seen README.md:129 (3×)
- `doi.org/10.11485/itetr.21.31.0_15` — first seen README.md:123 (2×)

**README — What Can Go Wrong**:

```text
Three known bytes leave 65,536 candidates. With more known bytes, the generator’s invertible adder lets a six-byte transcript often identify the entire 40-bit seed. The recovered-key verdict is an alarm, not a victory for the cipher.
```

**Claims tested** (e2e/claims.spec.ts, 11 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:5
    - :5 `toBeEnabled` expected _no expected value_ _(none)_
- `rendered 40-bit recovery regenerates both the known and independent future bytes` — e2e/claims.spec.ts:7
    - :8 `toEqual` expected `stream(0xb25c,0x456a89,6)` _(expression)_
    - :9 `expect` expected _no expected value_ _(none)_
    - :10 `toEqual` expected `known` _(expression)_
    - :11 `toEqual` expected `all.slice(known.length)` _(expression)_
    - :12 `toBe` expected `65536` _(literal)_
    - :13 `toBe` expected `text` _(expression)_
    - :14 `toContainText` expected `'Retired'` _(literal)_
- `three public bytes stay undetermined even when private bytes would identify a key` — e2e/claims.spec.ts:16
    - :17 `expect` expected _no expected value_ _(none)_
- `displayed extrapolated days equal 2^40 divided by the displayed rate` — e2e/claims.spec.ts:19
    - :21 `expect` expected _no expected value_ _(none)_
- `carry propagates across an all-ones middle sum` — e2e/claims.spec.ts:23
    - :25 `toBe` expected `expected[i]` _(expression)_
- `impossible public bytes give zero survivors without a key claim` — e2e/claims.spec.ts:27
    - :28 `toBe` expected `0` _(literal)_
- `cancelled search keeps its partial counter and claims no key` — e2e/claims.spec.ts:30
    - :32 `expect` expected _no expected value_ _(none)_
- `survivor histogram counts actual public matches rather than a formula` — e2e/claims.spec.ts:34
    - :35 `toBeEnabled` expected `{timeout:30000}` _(expression)_
    - :37 `toEqual` expected `expected` _(expression)_
- `search worker receives exactly the public bytes and no private continuation` — e2e/claims.spec.ts:39
    - :41 `toEqual` expected `{bytes:known,msbFirst:false}` _(expression)_
- `manual unique candidate remains unverified without private bytes and short input refuses` — e2e/claims.spec.ts:43
    - :44 `expect` expected _no expected value_ _(none)_
- `the timing lesson states the equal-cost assumption before any measurement` — e2e/claims.spec.ts:47
    - :50 `toContainText` expected `'assumes each full-key trial costs as much as one candidate'` _(literal)_
    - :51 `toContainText` expected `'The ratio compares candidate counts'` _(literal)_

**Mutation records** (6 file(s)):

- `mutation-evidence-challenge.json` (11644 bytes)
- `scripts/challenge-mutations.mjs` (9913 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation-report.mjs` (3664 bytes)
- `scripts/mutations.json` (4011 bytes)
- `scripts/mutations.mjs` (3434 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14895 bytes):

```markdown
## What It Is

Implements the bit-serial, two-LFSR Content Scrambling System generator in Boneh–Shoup v0.6 §3.8. A 16-bit guess of one register algebraically determines the other 24-bit seed; the attack verifies known bytes and a separate 32-byte future. This is the book’s teaching variant, not a DVD player or the deployed CSS key hierarchy. In the **Challenge**, students write that key recovery themselves in Python inside the page and measure how often it wins against fresh random keys. Not production crypto — a teaching demo. All material is generated in memory; this static site has no account, backend or key storage.
```

Full README: https://github.com/systemslibrarian/crypto-lab-dvd-scramble/blob/HEAD/README.md

---

## Twist Trap

- **slug**: `crypto-lab-twist-trap`
- **repo**: https://github.com/systemslibrarian/crypto-lab-twist-trap
- **live**: https://systemslibrarian.github.io/crypto-lab-twist-trap/
- **commit_sha**: `eca727f433e1d89b2915c4bf1d151b523478c61b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #b69bff
- **MISSING FIELDS**: verification

**Name (H1)**: Twist Trap  — _read from index.html_

**Subtitle**: Invalid-curve and twist attacks · RFC 7748  — _read from index.html_

**Description**: Send chosen points to an elliptic-curve key holder and observe which input checks prevent subgroup leakage.  — _read from index.html_

**Why it matters**: Static secret keys can leak through answers to points outside the intended group. Validation and cofactor handling serve distinct purposes.  — _read from index.html_

**Card copy**: Send points that are not on the curve: five twist queries and the Chinese remainder theorem (CRT) recover a scalar when twist validation is off, and an order-four point leaks a bit until the scalar is clamped.

**Chips**: Montgomery Ladder · X25519 · Quadratic Twist · Invalid-Curve Attack · CRT

**Implements**: Baby-step giant-step `src/dlog/bsgs.ts:2`, X25519 `src/real/x25519.ts:7`

**Attacks shown**: Invalid curve attack `src/main.ts:18`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/verify/verify.ts:4`, Montgomery ladder `src/curve/montgomery.ts:6`, Pairing `src/service/full.ts:14`

**References**: EC point arithmetic, Montgomery ladder, P-256, secp256k1

**Standards body**: IETF

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11745853_14` — first seen README.md:112 (2×)
- `10.1007/3-540-36288-6_16` — first seen README.md:116 (2×)
- `10.1007/3-540-44598-6_8` — first seen README.md:115 (2×)
- `10.1007/978-3-319-24174-6_21` — first seen README.md:118 (2×)
- `10.1007/bfb0052240` — first seen README.md:114 (2×)
- `10.1109/FDTC.2008.15` — first seen README.md:117 (2×)
- `10.17487/RFC7748` — first seen README.md:113 (2×)
- `10.6028/nist.sp.800-186` — first seen README.md:119 (2×)
- `CRYPTO 1997` — first seen README.md:114 (2×)
- `CRYPTO 2000` — first seen README.md:115 (2×)
- `doi.org/10.1007/11745853_14` — first seen README.md:112 (2×)
- `doi.org/10.1007/3-540-36288-6_16` — first seen README.md:116 (2×)
- `doi.org/10.1007/3-540-44598-6_8` — first seen README.md:115 (2×)
- `doi.org/10.1007/978-3-319-24174-6_21` — first seen README.md:118 (2×)
- `doi.org/10.1007/bfb0052240` — first seen README.md:114 (2×)
- `doi.org/10.1109/FDTC.2008.15` — first seen README.md:117 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:113 (3×)
- `doi.org/10.6028/nist.sp.800-186` — first seen README.md:119 (2×)
- `NIST SP 800-186` — first seen README.md:119 (2×)
- `RFC 7748` — first seen README.md:13 (15×)
- `rfc7748` — first seen README.md:102 (2×)

**README — What Can Go Wrong**:

```text
An on-curve check does not remove a small subgroup on the curve; an all-zero output check does not prevent larger-order twist leakage on this toy fixture. Skipping full point validation permits scalar multiplication on other b′ curves regardless of the intended curve’s twist security.
```

**Claims tested** (e2e/claims.spec.ts, 2 test(s)):

- `rendered twist residues and recovered scalar independently match the public x` — e2e/claims.spec.ts:16
    - :18 `toContainText` expected `'ALARM',{timeout:45000}` _(expression)_
    - :19 `toHaveLength` expected `5` _(literal)_
    - :22 `toBe` expected `answer` _(expression)_
    - :23 `expect` expected _no expected value_ _(none)_
    - :25 `toBe` expected `publicX` _(expression)_
    - :26 `toContainText` expected `'Retired'` _(literal)_
    - :27 `toContainText` expected `'ON THE CURVE — AND LEAKING'` _(literal)_
- `a nonsquare coordinate can belong to the main curve` — e2e/claims.spec.ts:30
    - :32 `toBeVisible` expected _no expected value_ _(none)_
    - :34 `toBe` expected `p - 1n` _(expression)_
    - :35 `toBe` expected `1n` _(expression)_
    - :38 `toContainText` expected `'10884 mod p is a square: on E'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (16437 bytes)
- `scripts/challenge-mutations.mjs` (10667 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutations.json` (829 bytes)
- `scripts/mutations.mjs` (2596 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 12768 bytes):

```markdown
## What It Is

Implements a 61-bit toy Montgomery ladder and affine short-Weierstrass arithmetic. Two static chosen-point services demonstrate five-query quadratic-twist and invalid-curve secret recovery; both input-validation toggles default ON. A separate verifier checks a recovered scalar against Bob’s public key. A Python Challenge lets students write the twist attack themselves and measure how often it recovers the secret scalar, with validation off and on. Not production crypto — a teaching demo. All material is generated in memory; this static site has no account, backend or key storage.
```

Full README: https://github.com/systemslibrarian/crypto-lab-twist-trap/blob/HEAD/README.md

---

## Weak Curves

- **slug**: `crypto-lab-weak-curves`
- **repo**: https://github.com/systemslibrarian/crypto-lab-weak-curves
- **live**: https://systemslibrarian.github.io/crypto-lab-weak-curves/
- **commit_sha**: `efaf9926528e204f9221a45980a33bb6f7ebd841` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #5fb49c
- **MISSING FIELDS**: verification

**Name (H1)**: Weak Curves  — _read from index.html_

**Subtitle**: ECDLP · Smart's anomalous-curve attack · MOV pairing reduction  — _read from index.html_

**Description**: Count the points on a toy curve, lift a trace-one curve to arithmetic modulo p² and read the secret off one slope, pair a supersingular curve into Fp²  — _read from index.html_

**Why it matters**: A curve can have a huge prime field, a prime-order subgroup and a base point that checks out, and still hand over every private key in linear time. The number of points decides, not the size of the field — and two of the checks every elliptic-curve standard now requires exist because of the two attacks on this page.  — _read from index.html_

**Card copy**: Two curve choices that collapse the discrete log: an anomalous curve falls to Smart's lift, and a supersingular one reduces through the Tate pairing into F_p-squared, where baby-step giant-step finishes it.

**Chips**: Elliptic-Curve Arithmetic · Smart's Attack · Reduced Tate Pairing · MOV Reduction · Baby-Step Giant-Step

**Implements**: Baby-step giant-step `src/attack/bsgs.ts:35`, EC point arithmetic `src/attack/pairing.ts:52`, P-256 `src/data/published.ts:122`, Pairing `src/attack/mov.ts:20`, secp256k1 `src/data/published.ts:141`

**Attacks shown**: Discrete log `src/attack/bsgs.ts:27`

**Comment-only (named in code comments, not executed)**: Miller–Rabin `src/ec/field.ts:89`, Tonelli–Shanks `src/ec/field.ts:124`

**References**: BLS signatures, BLS12-381, ECDH, Index calculus, Isogeny walk, MD5, Miller–Rabin, Pohlig–Hellman, SHA-256

**Standards body**: NIST, SECG

**Implementation**: hand-rolled TypeScript BigInt field, curve and F_p-squared arithmetic; no runtime dependencies at all

**Spec citations, exactly as written**:

- `10.1007/978-3-319-69453-5_30` — first seen README.md:140 (2×)
- `10.1007/s00145-004-0315-8` — first seen README.md:139 (2×)
- `10.1007/s001459900052` — first seen README.md:135 (2×)
- `10.1090/s0025-5718-1994-1218343-6` — first seen README.md:138 (2×)
- `10.1090/s0025-5718-98-00887-4` — first seen README.md:136 (2×)
- `10.1145/103418.103434` — first seen README.md:137 (2×)
- `10.6028/nist.sp.800-186` — first seen README.md:141 (2×)
- `doi.org/10.1007/978-3-319-69453-5_30` — first seen README.md:140 (2×)
- `doi.org/10.1007/s00145-004-0315-8` — first seen README.md:139 (2×)
- `doi.org/10.1007/s001459900052` — first seen README.md:135 (3×)
- `doi.org/10.1090/s0025-5718-1994-1218343-6` — first seen README.md:138 (2×)
- `doi.org/10.1090/s0025-5718-98-00887-4` — first seen README.md:136 (2×)
- `doi.org/10.1109/18.259647` — first seen README.md:81 (2×)
- `doi.org/10.1145/103418.103434` — first seen README.md:137 (2×)
- `doi.org/10.6028/nist.sp.800-186` — first seen README.md:141 (3×)
- `NIST SP 800-186` — first seen README.md:86 (8×)
- `SP 800-186` — first seen README.md:61 (2×)

**README — What Can Go Wrong**:

```text
- **The toy-size honesty statement.** At the sizes a browser can run, the MOV transfer **buys nothing**: baby-step giant-step in `F_{p²}` costs the same `~2√n` as it would on the curve itself, and the page prints both numbers side by side rather than claiming a speed-up. The reduction can be an attack when a sub-exponential finite-field algorithm makes the target logarithm easier than a generic curve search. That advantage depends on the field size and subgroup order; it is not a claim that every elliptic-curve group resists all such methods. Those finite-field algorithms are **named here and not built**. A toy shows the transfer, not the win.
- **Smart's attack is different, and the page says so.** It is genuinely linear-time at any size. What limits this lab is only that anomalous curves of cryptographic size are produced by the complex-multiplication method, which is out of scope. At `p = 43` the attack's operation count and the square-root count happen to be equal; by `p = 1019` the attack is already half the cost, and the gap grows as `√p / log p`.
- **A number is not a logarithm.** Every attack path can return a value that is wrong — a target outside the subgroup, a curve that does not meet the preconditions. Every one of them is reported as a refusal or as "no logarithm exists", because the verdict is produced by a module that re-multiplies the base point and compares *both* coordinates.
- **Point counting by enumeration caps the lab.** `p` is capped at 20,000 for counting and 4,000 for the curve search. Above that the page refuses with the reason and names Schoof's algorithm, rather than appearing to hang.
- **Validation is not security.** Exhibit 6 is a reachable state in which every check the page performs reports success and the discrete logarithm falls anyway. That is the lab's negative claim, and it is asserted as a test, not written as a disclaimer.
```

**Claims tested** (e2e/claims.spec.ts, 32 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:111
    - :111 `expect` expected _no expected value_ _(none)_
- `displayed claims` — e2e/claims.spec.ts:115
- `the arrival classification names the curve the page counted, and #E = p + 1 − t on screen` — e2e/claims.spec.ts:116
    - :124 `toBe` expected `p + 1n - trace` _(expression)_
    - :126 `toBe` expected `1n` _(expression)_
- `the point count is right: an independent count of the same curve agrees with the number on screen` — e2e/claims.spec.ts:130
    - :142 `toBe` expected `count` _(expression)_
- `the displayed embedding degree is the SMALLEST k with p^k ≡ 1 (mod n), recomputed from the printed p and n` — e2e/claims.spec.ts:145
    - :150 `toBeVisible` expected _no expected value_ _(none)_
    - :154 `toBe` expected `1n` _(expression)_
    - :156 `toBe` expected `1n` _(expression)_
- `the p^k table rendered has one row per exponent up to the k the page reports` — e2e/claims.spec.ts:161
    - :167 `toHaveCount` expected `Number(k)` _(expression)_
- `Smart's recovered scalar really is the logarithm: m·P = Q, recomputed from the page's own inputs` — e2e/claims.spec.ts:170
    - :181 `expect` expected _no expected value_ _(none)_
    - :182 `toBe` expected `qx` _(expression)_
    - :183 `toBe` expected `qy` _(expression)_
- `Smart's two ψ values and the division agree: m · ψ(pP′) ≡ ψ(pQ′) (mod p)` — e2e/claims.spec.ts:190
    - :200 `toBe` expected `psiQ` _(expression)_
- `the lift digit on screen really lifts: (y + t·p)² ≡ f(x) (mod p²)` — e2e/claims.spec.ts:203
    - :213 `toBe` expected `mod(px * px * px + a2 * px * px + a4 * px + a6, p2)` _(expression)_
- `Smart's cost claim is a measurement: both counts are re-derived here from p alone` — e2e/claims.spec.ts:216
    - :228 `toBe` expected `perMultiplication` _(expression)_
    - :229 `toBe` expected `perMultiplication` _(expression)_
    - :230 `toBe` expected `opsP + opsQ` _(expression)_
    - :231 `toBe` expected `sqrtOps(p)` _(expression)_
    - :237 `expect` expected _no expected value_ _(none)_
- `Smart's attack names the actual cause when it refuses a curve that is not anomalous` — e2e/claims.spec.ts:240
    - :247 `toContainText` expected `'not anomalous'` _(literal)_
- `a point off the curve is refused by name` — e2e/claims.spec.ts:250
- `the MOV reduction recovers a logarithm that checks out on the curve, recomputed here` — e2e/claims.spec.ts:258
    - :271 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :278 `toBe` expected `R.x` _(expression)_
    - :279 `toBe` expected `R.y` _(expression)_
- `the Miller-loop row count on screen equals the rows rendered, and matches the bit length of n` — e2e/claims.spec.ts:283
    - :289 `toHaveCount` expected `Number(claimed)` _(expression)_
    - :296 `toBe` expected `expected` _(expression)_
- `the baby-step count equals ⌈√n⌉ and the giant-step count stays below it` — e2e/claims.spec.ts:299
    - :307 `toBe` expected `m` _(expression)_
    - :308 `expect` expected _no expected value_ _(none)_
    - :309 `toBe` expected `2n * m` _(expression)_
    - :310 `toBe` expected `baby + giant` _(expression)_
- `the pairing values on screen satisfy β = α^l in F_{p²}, recomputed here` — e2e/claims.spec.ts:313
    - :335 `toEqual` expected `beta` _(expression)_
- `a target outside the subgroup is reported as no logarithm, never as a number` — e2e/claims.spec.ts:338
- `exhibit 5 recomputes: P-256 and secp256k1 pass both checks, and every failing curve names which check failed` — e2e/claims.spec.ts:347
    - :355 `expect` expected _no expected value_ _(none)_
    - :356 `expect` expected _no expected value_ _(none)_
- `the bound the page uses is the standard clause it quotes` — e2e/claims.spec.ts:359
    - :364 `toContainText` expected `'1 ≤ B < 100'` _(literal)_
    - :365 `toHaveValue` expected `'99'` _(literal)_
- `evidence lifecycle` — e2e/claims.spec.ts:370
- `changing the curve retires the stale count and says it was retired` — e2e/claims.spec.ts:371
    - :373 `toBeVisible` expected _no expected value_ _(none)_
    - :375 `toContainText` expected `'retired'` _(literal)_
    - :376 `toHaveCount` expected `0` _(literal)_
- `the no-op guard: retyping the same value does NOT retire a fresh result` — e2e/claims.spec.ts:379
    - :384 `toHaveCount` expected `0` _(literal)_
    - :385 `toBeVisible` expected _no expected value_ _(none)_
    - :386 `toBe` expected `before` _(expression)_
- `the MOV output retires when the instance changes` — e2e/claims.spec.ts:389
    - :393 `toBeVisible` expected _no expected value_ _(none)_
    - :395 `toContainText` expected `'retired'` _(literal)_
    - :396 `toHaveCount` expected `0` _(literal)_
- `structural honesty` — e2e/claims.spec.ts:400
- `[hidden] really hides: no class rule outranks the UA rule on a hidden panel` — e2e/claims.spec.ts:401
    - :410 `toEqual` expected `[]` _(expression)_
- `no verdict word is rendered outside a verdict marker` — e2e/claims.spec.ts:413
    - :433 `toEqual` expected `[]` _(expression)_
- `no marker id is rendered twice, in the state that carries the most of them` — e2e/claims.spec.ts:436
    - :445 `toBeVisible` expected _no expected value_ _(none)_
    - :455 `toEqual` expected `[]` _(expression)_
- `every verdict marker the arrival page renders is one this suite asserts` — e2e/claims.spec.ts:459
    - :463 `toEqual` expected `['count-class']` _(expression)_
- `negative claim` — e2e/claims.spec.ts:477
- `reaching the fixture through the UI leaves every check green AND the secret recovered` — e2e/claims.spec.ts:481
    - :498 `toEqual` expected `[]` _(expression)_
    - :507 `toBeVisible` expected _no expected value_ _(none)_
    - :508 `toHaveText` expected `CLAIM` _(expression)_
- `the recovered secret in the fixture is real: m·P = Q, recomputed from the printed points` — e2e/claims.spec.ts:511
    - :520 `expect` expected _no expected value_ _(none)_
    - :529 `expect` expected _no expected value_ _(none)_
    - :531 `expect` expected _no expected value_ _(none)_
    - :532 `toBe` expected `Q.x` _(expression)_
    - :533 `toBe` expected `Q.y` _(expression)_
- `the cost claim beside the fixture is a measurement re-derived from the printed curve` — e2e/claims.spec.ts:536
    - :543 `expect` expected _no expected value_ _(none)_
    - :545 `toBe` expected `2n * BigInt(doubleAndAddOps(p - 1n))` _(expression)_
    - :546 `toBe` expected `sqrtOps(p)` _(expression)_

**Mutation records** (4 file(s)):

- `e2e/mutation-registry.ts` (1140 bytes)
- `mutation-evidence-challenge.json` (15722 bytes)
- `scripts/challenge-mutations.mjs` (11113 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27900 bytes):

```markdown
**ECDLP · Smart's anomalous-curve attack · MOV pairing reduction**

Two elliptic-curve discrete-logarithm breaks, run live in the browser on real (toy-sized) curves: Smart's lifting attack on a trace-one curve, and the MOV reduction on a supersingular curve. The published worked examples are reproduced, every recovered logarithm is re-checked by an independent scalar multiplication, and the two group orders that make a valid-looking curve worthless are computed rather than asserted.

> **Not production cryptography — a teaching demo.** Everything runs in your browser; nothing is stored or transmitted, and there is no backend. The curves are toy-sized so the arithmetic stays readable. This page proves nothing about any deployed curve beyond the two checks in Exhibit 5.
```

Full README: https://github.com/systemslibrarian/crypto-lab-weak-curves/blob/HEAD/README.md

---

## Cold Boot

- **slug**: `crypto-lab-cold-boot`
- **repo**: https://github.com/systemslibrarian/crypto-lab-cold-boot
- **live**: https://systemslibrarian.github.io/crypto-lab-cold-boot/
- **commit_sha**: `52997bd4d9ac504885b17b2c1d48ef7d38762cd3` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: intermediate  ·  **--accent**: #e6c229
- **MISSING FIELDS**: verification

**Name (H1)**: Cold Boot  — _read from index.html_

**Subtitle**: Decayed memory · AES key schedule as an error-correcting code · key recovery  — _read from index.html_

**Description**: Decay a real AES-128 key schedule bit by bit the way memory fades after power is cut, then watch the key rebuilt from the damaged image using nothing but the schedule's own redundancy — beside the direct search the same damage makes hopeless.  — _read from index.html_

**Why it matters**: Some implementations cache an expanded key in memory for speed. That expansion is a long, redundant encoding of a short secret, and redundancy cuts both ways: it is exactly what lets someone who grabs a damaged memory image repair the key and prove they have it, with no plaintext and no ciphertext. "The image was corrupted" is not a defence.  — _read from index.html_

**Card copy**: Recover a key after power loss: a real AES-128 key schedule decayed the way DRAM fades, then rebuilt from the damaged image alone at 15% and 30% decay, with no plaintext and no ciphertext.

**Chips**: AES-128 Key Expansion · One-Way Decay Model · Key-Schedule Reconstruction

**Implements**: AES `src/cold/decay.ts:20`, SHA-256 `src/cold/sha256.ts:28`

**Attacks shown**: Key recovery `README.md:3`, Side-channel (unspecified) `README.md:173`, Timing side-channel `README.md:173`

**Comment-only (named in code comments, not executed)**: DES `src/cold/types.ts:44`, Feldman VSS `src/main.ts:5`, Repetition code `src/cold/types.ts:44`, RSA `src/cold/types.ts:45`

**References**: DES, Feldman VSS, RSA, Repetition code

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-642-05445-7_14` — first seen README.md:322 (2×)
- `10.1007/978-3-642-21554-4_4` — first seen README.md:323 (2×)
- `10.1109/ares.2013.52` — first seen README.md:320 (2×)
- `10.1109/hpca.2017.10` — first seen README.md:325 (2×)
- `10.1109/securware.2010.42` — first seen README.md:321 (2×)
- `10.48550/arxiv.2106.04876` — first seen README.md:324 (2×)
- `10.6028/nist.fips.197-upd1` — first seen README.md:318 (2×)
- `doi.org/10.1007/978-3-642-05445-7_14` — first seen README.md:322 (2×)
- `doi.org/10.1007/978-3-642-21554-4_4` — first seen README.md:323 (2×)
- `doi.org/10.1109/ares.2013.52` — first seen README.md:320 (2×)
- `doi.org/10.1109/hpca.2017.10` — first seen README.md:325 (2×)
- `doi.org/10.1109/securware.2010.42` — first seen README.md:321 (2×)
- `doi.org/10.48550/arxiv.2106.04876` — first seen README.md:324 (2×)
- `doi.org/10.6028/nist.fips.197-upd1` — first seen README.md:318 (2×)
- `FIPS 180-4` — first seen README.md:40 (5×)
- `FIPS 197` — first seen README.md:20 (23×)
- `fips197` — first seen src/reading.ts:33 (4×)

**README — What Can Go Wrong**:

```text
A cipher's expanded key is a long, highly redundant encoding of a short secret. When stored bits
fail mostly in one direction, that redundancy lets an attacker correct the errors **and certify the
answer** with no plaintext or ciphertext at all — so "the memory image was damaged" is not a
defence.

The certification is the part that surprises people. There is no decryption step anywhere in this
attack. A candidate key is accepted because its own expansion, computed forward, could have decayed
into the 176 bytes in front of you; at these decay rates exactly one key in practice can. Across
every measurement below — 1,650 keys — a key was never once certified that was not the right one.

---
```

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:91
    - :91 `toHaveAttribute` expected `'data-theme', 'dark'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:98
    - :98 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:99
    - :99 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:105
    - :105 `toHaveLength` expected `176` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:118
    - :118 `toContainText` expected `'${percent}%'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:124
    - :124 `toHaveValue` expected `value` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:130
    - :130 `toHaveCount` expected `1, { timeout: 180_000 }` _(expression)_
- `the recovered key, re-expanded by THIS TEST, explains the image on screen` — e2e/claims.spec.ts:137
    - :144 `toHaveCount` expected `1` _(literal)_
    - :146 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :152 `toHaveLength` expected `176` _(literal)_
    - :157 `expect` expected _no expected value_ _(none)_
- `the lost-bit count on screen equals the count derived from the two grids` — e2e/claims.spec.ts:163
    - :184 `toContainText` expected `String(lost)` _(expression)_
    - :185 `toContainText` expected `String(lostKey)` _(expression)_
    - :191 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :192 `toEqual` expected `schedule` _(expression)_
- `the naive-search exponent equals the zero bits the test counts in the rendered image` — e2e/claims.spec.ts:195
    - :207 `toContainText` expected `'2^${zeros} candidate keys'` _(expression)_
    - :210 `toHaveAttribute` expected `'data-zero-bits', String(zeros)` _(expression)_
- `the stage counts are non-increasing and end at the number of keys shown` — e2e/claims.spec.ts:213
    - :219 `toHaveLength` expected `4` _(literal)_
    - :223 `toHaveLength` expected `4` _(literal)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :229 `expect` expected _no expected value_ _(none)_
    - :233 `toContainText` expected `'1'` _(literal)_
    - :235 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
- `the slice stepper’s counts fall, and the enumerated count matches the zero bits on screen` — e2e/claims.spec.ts:238
    - :251 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :265 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :277 `toBe` expected `2 ** zeroBits` _(expression)_
- `an image that is not a decayed schedule gets NO key and the page says why` — e2e/claims.spec.ts:284
    - :291 `toHaveCount` expected `1` _(literal)_
    - :292 `toHaveCount` expected `0` _(literal)_
    - :294 `toContainText` expected _no expected value_ _(none)_
    - :297 `toContainText` expected _no expected value_ _(none)_
    - :301 `toHaveCount` expected `0` _(literal)_
    - :302 `toHaveCount` expected `0` _(literal)_
- `zero decay says nothing was lost` — e2e/claims.spec.ts:305
    - :315 `toEqual` expected `schedule` _(expression)_
    - :316 `toContainText` expected `'0'` _(literal)_
- `a verdict is RETIRED when the decay changes, and the page says it was` — e2e/claims.spec.ts:324
    - :329 `toHaveCount` expected `1` _(literal)_
    - :336 `toHaveCount` expected `0` _(literal)_
    - :337 `toHaveCount` expected `0` _(literal)_
    - :339 `toContainText` expected `'VERDICT RETIRED'` _(literal)_
- `NO-OP GUARD: re-selecting the same values does not retire a fresh verdict` — e2e/claims.spec.ts:342
    - :348 `toHaveCount` expected `1` _(literal)_
    - :361 `toHaveCount` expected `1` _(literal)_
    - :362 `toHaveText` expected `keyBefore ?? ''` _(expression)_
- `[hidden] PROBE: a hidden panel is really hidden, not merely believed to be` — e2e/claims.spec.ts:369
    - :381 `toEqual` expected `[]` _(expression)_
    - :386 `toBe` expected `7` _(literal)_
- `the decay control is labelled a model, not a measurement` — e2e/claims.spec.ts:393
    - :397 `toContainText` expected `'This slider is a model, not a clock.'` _(literal)_
    - :398 `toContainText` expected `'not a measurement'` _(literal)_
    - :399 `toContainText` expected `'ONE ground state'` _(literal)_
- `the page scopes itself: AES-128 only, not production, nothing reads real memory` — e2e/claims.spec.ts:402
    - :406 `toContainText` expected `'AES-128 only'` _(literal)_
    - :407 `toContainText` expected _no expected value_ _(none)_
    - :410 `toContainText` expected _no expected value_ _(none)_
    - :414 `toContainText` expected `'Not a memory acquisition'` _(literal)_
- `the countermeasures panel is dated to its source and claims nothing current` — e2e/claims.spec.ts:417
    - :422 `toContainText` expected `'2008 paper'` _(literal)_
    - :423 `toContainText` expected _no expected value_ _(none)_
- `NEGATIVE CLAIM: the key bytes are wrecked, the search is out of reach, and the key comes back anyway` — e2e/claims.spec.ts:447
    - :458 `toContainText` expected `'2^88 candidate keys'` _(literal)_
    - :460 `toContainText` expected `'25'` _(literal)_
    - :467 `toHaveCount` expected `1` _(literal)_
    - :468 `toHaveCount` expected `0` _(literal)_
    - :470 `toHaveCount` expected `2` _(literal)_
    - :471 `toContainText` expected `'explains all 176 bytes of the image'` _(literal)_
    - :472 `toContainText` expected `'it is the key this page was holding'` _(literal)_
    - :476 `toContainText` expected `'25 KEY BITS LOST'` _(literal)_
    - :477 `toContainText` expected `'AND THE KEY WAS RECOVERED FROM THE IMAGE ALONE'` _(literal)_
    - :481 `toBeVisible` expected _no expected value_ _(none)_
    - :482 `toHaveText` expected `NEGATIVE_CLAIM` _(expression)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :490 `toBeVisible` expected _no expected value_ _(none)_
    - :491 `toContainText` expected `'Full expansions checked'` _(literal)_
- `NEGATIVE CLAIM BITE: random bytes must not show the recovered clause` — e2e/claims.spec.ts:494
    - :502 `toHaveCount` expected `1` _(literal)_
    - :503 `toHaveCount` expected `0` _(literal)_
    - :504 `toHaveCount` expected `0` _(literal)_
    - :505 `toHaveCount` expected `0` _(literal)_
- `NEGATIVE CLAIM BITE: the claim text is tied to the fixture, not printed everywhere` — e2e/claims.spec.ts:508
    - :514 `toHaveCount` expected `0` _(literal)_
    - :516 `toHaveCount` expected `0` _(literal)_
    - :518 `toBeVisible` expected _no expected value_ _(none)_
- `the measured figures and the brief’s figures are kept apart and both labelled` — e2e/claims.spec.ts:525
    - :531 `toContainText` expected _no expected value_ _(none)_
    - :535 `toContainText` expected `'on their own machines'` _(literal)_
    - :536 `toContainText` expected `'read the shape rather than the milliseconds'` _(literal)_
    - :537 `toContainText` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (3528 bytes)
- `MUTATIONS.md` (2932 bytes)
- `scripts/check-challenge-mutations.mjs` (7809 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25788 bytes):

```markdown
**Decayed memory · AES key schedule as an error-correcting code · key recovery**

Browser-based cold-boot key recovery — a real AES-128 key schedule decayed bit by bit towards a
ground state the way memory fades after power loss, then the key rebuilt from the damaged image by
using the schedule's own redundancy, at 15% and 30% decay, beside the naive search that the same
damage makes hopeless.

**[Live demo](https://systemslibrarian.github.io/crypto-lab-cold-boot/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-cold-boot/blob/HEAD/README.md

---

## PUF Gate

- **slug**: `crypto-lab-puf-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-puf-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-puf-gate/
- **commit_sha**: `59c23b90109608dd59aa233fa8ef2d32c18ce9aa` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS  ·  **level**: intermediate  ·  **--accent**: #e495a0
- **MISSING FIELDS**: verification

**Name (H1)**: PUF Gate  — _read from index.html_

**Subtitle**: Arbiter PUF · additive delay model · modeling attack  — _read from index.html_

**Description**: Simulates an arbiter PUF in the additive delay model, collects its challenge–response pairs, and trains a logistic-regression clone in your browser that predicts answers the chip has never given — then tries the same on XOR arbiter PUFs.  — _read from index.html_

**Why it matters**: A chip can be physically one of a kind and still be predictable. If its answers are a simple function of the question, an attacker who collects enough of them can learn that function in software — and answer for the chip without ever touching it.  — _read from index.html_

**Card copy**: Measure reliability and uniqueness in a simulated arbiter PUF, then compare them with a model’s accuracy on fresh challenges. Explore how noise and XOR composition change those measurements.

**Chips**: Arbiter PUF · Delay Model · Reliability · Held-Out Accuracy

**Implements**: SHA-256 `src/puf/model.ts:84`

**Attacks shown**: _none derived_

**References**: Fuzzy extractor

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-642-33027-8_17` — first seen README.md:164 (2×)
- `10.1007/978-3-662-48324-4_27` — first seen README.md:167 (2×)
- `10.1109/tifs.2013.2279798` — first seen README.md:166 (2×)
- `10.1109/tvlsi.2005.859470` — first seen README.md:163 (2×)
- `10.1145/1866307.1866335` — first seen README.md:165 (2×)
- `10.1145/586110.586132` — first seen README.md:162 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:168 (2×)
- `CHES 2012` — first seen README.md:91 (2×)
- `doi.org/10.1007/978-3-642-33027-8_17` — first seen README.md:154 (3×)
- `doi.org/10.1007/978-3-662-48324-4_27` — first seen README.md:167 (2×)
- `doi.org/10.1109/tifs.2013.2279798` — first seen README.md:166 (2×)
- `doi.org/10.1109/TVLSI.2005.859470` — first seen README.md:153 (3×)
- `doi.org/10.1145/1866307.1866335` — first seen README.md:151 (4×)
- `doi.org/10.1145/586110.586132` — first seen README.md:152 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:168 (2×)
- `FIPS 180-4` — first seen README.md:168 (2×)

**README — What Can Go Wrong**:

```text
Physical uniqueness does not make challenge responses unpredictable. If its responses are a simple function of the challenge, an attacker who collects enough challenge–response pairs can learn that function in software and answer future challenges without the chip.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:23
    - :23 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:31
    - :31 `toHaveText` expected `'Done.', { timeout: 30_000 }` _(expression)_
- `displayed claims` — e2e/claims.spec.ts:34
- `the delay model prints the brief\` — e2e/claims.spec.ts:35
    - :45 `toBe` expected `d` _(expression)_
    - :46 `toHaveText` expected `d` _(expression)_
    - :47 `toHaveText` expected `r` _(expression)_
- `flipping bit 10 from all zeros makes Φ_0 … Φ_10 negative and leaves the rest positive` — e2e/claims.spec.ts:51
    - :57 `toBe` expected `'−'.repeat(11) + '+'.repeat(54)` _(expression)_
    - :60 `toHaveText` expected `deltaOf(c).toFixed(6)` _(expression)_
- `the negative claim: the device is genuine and its responses are predicted` — e2e/claims.spec.ts:63
    - :68 `toBeVisible` expected _no expected value_ _(none)_
    - :71 `toEqual` expected `['true', 'true', 'true']` _(expression)_
    - :72 `toHaveText` expected `'10,000'` _(literal)_
    - :73 `toHaveText` expected `'2,000'` _(literal)_
    - :74 `expect` expected _no expected value_ _(none)_
    - :75 `toContainText` expected `'DEVICE GENUINE — AND ITS RESPONSES PREDICTED'` _(literal)_
    - :78 `toBeVisible` expected _no expected value_ _(none)_
    - :79 `toContainText` expected `'This clone answers fresh challenges the way the chip does. That does not mean anyone copied the chip: nothing physical was touched — the security property that failed is unpredictability of responses, not unclonability of silicon.'` _(literal)_
- `N = 0: the attack refuses and says so` — e2e/claims.spec.ts:82
    - :87 `toContainText` expected `'refuses'` _(literal)_
- `a device whose every response is 0: the clone matched the majority baseline, and the page says it did not beat it` — e2e/claims.spec.ts:90
    - :95 `toContainText` expected `'matched the majority-class baseline'` _(literal)_
    - :96 `toHaveCount` expected `0` _(literal)_
- `heavy noise: the device\` — e2e/claims.spec.ts:99
    - :104 `expect` expected _no expected value_ _(none)_
    - :105 `toContainText` expected `'not against 100%'` _(literal)_
- `changing N retires the clone, and the page says it did` — e2e/claims.spec.ts:108
    - :111 `toHaveCount` expected `1` _(literal)_
    - :113 `toHaveCount` expected `0` _(literal)_
    - :114 `toContainText` expected `'different number of CRPs'` _(literal)_
- `changing the device retires the clone, and the page says it did` — e2e/claims.spec.ts:117
    - :123 `toHaveCount` expected `0` _(literal)_
    - :124 `toContainText` expected `'different chip'` _(literal)_
- `a noiseless device repeats itself 100% of the time; the CRP table shows 12 rows` — e2e/claims.spec.ts:127
    - :131 `toHaveCount` expected `12` _(literal)_
    - :133 `toHaveText` expected `'100.0%'` _(literal)_
    - :134 `toContainText` expected `'all 28 pairs of the 8 devices'` _(literal)_
- `XOR: the linear learner on a 2-XOR device is named the wrong tool, not evidence of security` — e2e/claims.spec.ts:137
    - :141 `toHaveText` expected `'Done.', { timeout: 30_000 }` _(expression)_
    - :142 `toContainText` expected `'wrong tool, not evidence of security'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (11790 bytes)
- `scripts/challenge-mutations.mjs` (7995 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19154 bytes):

```markdown
**Arbiter PUF · additive delay model · modeling attack**

Browser-based physical unclonable functions — an arbiter PUF and its XOR-arbiter hardening side by side, with the additive delay model, challenge–response pairs collected live, and a logistic-regression modeling attack that learns a clone from a few thousand responses.
```

Full README: https://github.com/systemslibrarian/crypto-lab-puf-gate/blob/HEAD/README.md

---

## Enclave Breach

- **slug**: `crypto-lab-enclave-breach`
- **repo**: https://github.com/systemslibrarian/crypto-lab-enclave-breach
- **live**: https://systemslibrarian.github.io/crypto-lab-enclave-breach/
- **commit_sha**: `3f64f74d17a75fee203247fccd0ac54a878c4646` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ATTACKS | PRIVACY  ·  **level**: intermediate  ·  **--accent**: #afe495
- **MISSING FIELDS**: verification

**Name (H1)**: Enclave Breach  — _read from index.html_

**Subtitle**: Controlled-channel attack · page-fault traces · data-oblivious code  — _read from index.html_

**Description**: Runs secret-dependent modular exponentiation inside a modelled enclave, shows the page-fault trace an untrusted operating system sees, rebuilds the secret exponent from that trace alone, and rewrites the code so every exponent leaves the same trace.  — _read from index.html_

**Why it matters**: A trusted enclave hides memory contents from the operating system, but not which pages it touches. When code takes secret-dependent branches, the OS can read the secret from the order of page faults — with no bug in the encryption at all.  — _read from index.html_

**Card copy**: Compare page-fault traces from two programs that compute the same result inside a modelled enclave. See which access patterns vary with the secret and which stay fixed.

**Chips**: Page-Fault Traces · Access Patterns · Data-Oblivious Code

**Implements**: NOT-SCANNED

**Attacks shown**: Side-channel (unspecified) `src/attack/trace-challenge.ts:50`

**Standards body**: _none_

**Implementation**: UNKNOWN

**Spec citations, exactly as written**:

- `10.1007/3-540-68697-5_9` — first seen README.md:116 (2×)
- `10.1109/sp.2015.45` — first seen README.md:114 (3×)
- `10.1145/233551.233553` — first seen README.md:119 (2×)
- `10.1145/3133956.3134038` — first seen README.md:117 (2×)
- `10.1145/3196494.3196524` — first seen README.md:118 (2×)
- `10.14722/ndss.2017.23193` — first seen README.md:120 (3×)
- `10.14722/ndss.2018.23239` — first seen README.md:121 (3×)
- `CRYPTO ’96` — first seen README.md:116 (2×)
- `doi.org/10.1007/3-540-68697-5_9` — first seen README.md:116 (2×)
- `doi.org/10.1109/sp.2015.45` — first seen README.md:114 (2×)
- `doi.org/10.1145/233551.233553` — first seen README.md:119 (2×)
- `doi.org/10.1145/3133956.3134038` — first seen README.md:117 (2×)
- `doi.org/10.1145/3196494.3196524` — first seen README.md:118 (2×)
- `doi.org/10.14722/ndss.2017.23193` — first seen README.md:120 (2×)
- `doi.org/10.14722/ndss.2018.23239` — first seen README.md:121 (2×)
- `ePrint 2016/086` — first seen README.md:115 (3×)
- `eprint.iacr.org/2016/086` — first seen README.md:115 (3×)

**README — What Can Go Wrong**:

```text
A trusted enclave hides memory contents from the operating system, but not which pages it touches. When code takes secret-dependent branches or lookups, the OS can read the secret from the order of page faults — no bug in the encryption needed.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:22
    - :22 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `displayed claims` — e2e/claims.spec.ts:31
- `the default exponent 0b10110101 gives the trace S S M S M S S M S S M, and the result matches BigInt recomputed here` — e2e/claims.spec.ts:32
    - :37 `toBe` expected `'b5'` _(literal)_
    - :38 `toHaveText` expected `powmod(base, 0xb5n, mod).toString()` _(expression)_
    - :40 `toBe` expected `'SSMSMSSMSSM'` _(literal)_
    - :41 `toHaveText` expected `'SSMSMSSMSSM'` _(literal)_
- `a 64-bit exponent: the OS trace is the brief\` — e2e/claims.spec.ts:44
    - :49 `toHaveText` expected `traceOf(e)` _(expression)_
    - :51 `toHaveText` expected `e.toString(2)` _(expression)_
- `the negative claim: memory sealed, arithmetic correct, and the key read from its footsteps` — e2e/claims.spec.ts:54
    - :59 `toBeVisible` expected _no expected value_ _(none)_
    - :62 `toEqual` expected `['true', 'true', 'true']` _(expression)_
    - :63 `toBe` expected `await text(page, '[data-claim="rec-truth"]')` _(expression)_
    - :64 `toContainText` expected `'MEMORY SEALED — AND THE KEY READ FROM ITS FOOTSTEPS'` _(literal)_
    - :67 `toBeVisible` expected _no expected value_ _(none)_
    - :68 `toContainText` expected `'The enclave\'s memory was never read, and its arithmetic is correct. The exponent leaked anyway, through which pages it used — and the fix is page-oblivious in this model, not constant-time.'` _(literal)_
- `a truncated trace: the leading bits are right and the tail is reported unknown` — e2e/claims.spec.ts:71
    - :76 `toBe` expected `true` _(expression)_
    - :77 `expect` expected _no expected value_ _(none)_
    - :78 `toContainText` expected `'unknown'` _(literal)_
    - :79 `toHaveCount` expected `0` _(literal)_
- `exponent 0: no square or multiply ran, and the missing loop page still recovers 0` — e2e/claims.spec.ts:82
    - :86 `toHaveText` expected `'(none)'` _(literal)_
    - :88 `toHaveText` expected `'0'` _(literal)_
    - :89 `toHaveText` expected `'0'` _(literal)_
    - :90 `toContainText` expected `'only for exponent 0'` _(literal)_
- `exponent 1: no square or multiply ran either, and the loop page recovers 1` — e2e/claims.spec.ts:93
    - :97 `toHaveText` expected `'1'` _(literal)_
    - :98 `toContainText` expected `'only for exponent 1'` _(literal)_
- `a short trace with every fault lost reports no known bits` — e2e/claims.spec.ts:101
    - :106 `toHaveText` expected `'(none)'` _(literal)_
    - :107 `toContainText` expected `'no bit of the exponent is known'` _(literal)_
- `the oblivious rewrite: 128 steps, identical to the traces for 0 and 2^64 − 1, correct, and no information` — e2e/claims.spec.ts:110
    - :114 `toHaveText` expected `'128'` _(literal)_
    - :116 `toEqual` expected `['true', 'true', 'true', 'true']` _(expression)_
    - :118 `toBe` expected `'SM'.repeat(64)` _(expression)_
- `an exponent wider than 64 bits: the oblivious version refuses` — e2e/claims.spec.ts:121
    - :126 `toContainText` expected `'wider than 64'` _(literal)_
- `Xu et al.\` — e2e/claims.spec.ts:129
    - :133 `toBe` expected `await text(page, '[data-claim="login-true-m"]')` _(expression)_
    - :134 `toBe` expected `await text(page, '[data-claim="login-true-f"]')` _(expression)_
    - :137 `toHaveText` expected `before` _(expression)_
    - :138 `toBeVisible` expected _no expected value_ _(none)_
    - :140 `toBe` expected `total` _(expression)_
    - :141 `toHaveText` expected `'0'` _(literal)_
- `changing the exponent replaces the recovery: the fixture follows the new run` — e2e/claims.spec.ts:144
    - :148 `toHaveText` expected `'11'` _(literal)_
    - :149 `toHaveText` expected `'11'` _(literal)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (21503 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18360 bytes):

```markdown
**Controlled-channel attack · page-fault traces · data-oblivious code**

Browser-based enclave side channels — a modelled enclave running secret-dependent code, the page-fault trace an untrusted operating system sees, and the secret rebuilt from that trace alone side by side with a data-oblivious rewrite that leaves the same trace for every secret.
```

Full README: https://github.com/systemslibrarian/crypto-lab-enclave-breach/blob/HEAD/README.md

---
