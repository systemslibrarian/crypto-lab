# Crypto Lab audit corpus — MPC & THRESHOLD

Generated 2026-12-29T22:27:46.771Z from 4 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Shamir vs FROST

- **slug**: `crypto-lab-shamir-vs-frost`
- **repo**: https://github.com/systemslibrarian/crypto-lab-shamir-vs-frost
- **live**: https://systemslibrarian.github.io/crypto-lab-shamir-vs-frost/
- **commit_sha**: `b9959d7d81cf2ef469fe9a4ed74589ccd6dd4c90` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #7b5ea7
- **MISSING FIELDS**: claims, mutations, verification, limitations

**Name (H1)**: Shamir vs FROST  — _read from src/main.ts_

**Subtitle**: Secret Sharing · Threshold Signatures  — _read from src/main.ts_

**Description**: Run both schemes side-by-side and watch the key badges diverge: Shamir reassembles the private key in memory to use it, while FROST signs without ever assembling it on any machine.  — _read from src/main.ts_

**Why it matters**: The instant a key is reconstructed, that machine becomes a single point of total compromise. Threshold signing removes that window from signing — the whole reason it now guards custody wallets, root CAs, and validator keys.  — _read from src/main.ts_

**Card copy**: Compare secret sharing over GF(256) with FROST threshold signatures. A trusted dealer creates the group key at setup; later a quorum signs with Ed25519 without reconstructing it.

**Chips**: Shamir SSS · FROST · Ed25519 · GF(256)

**Implements**: Ed25519 `src/frost/verify.ts:14`, FROST `src/frost/round2.ts:84`, HMAC `src/ui/shamir-panel.ts:542`, SHA-256 `src/ui/shamir-panel.ts:542`, SHA-512 `src/frost/keygen.ts:14`, Shamir secret sharing `src/frost/field.ts:80`

**Attacks shown**: Key recovery `src/ui/decision-guide.ts:22`, Nonce reuse `src/ui/adaptive-research.ts:17`

**Comment-only (named in code comments, not executed)**: Schnorr `src/frost/verify.ts:7`

**References**: Schnorr, X25519

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-81652-0_2` — first seen README.md:110 (2×)
- `10.1007/978-3-032-01887-8_15` — first seen README.md:115 (2×)
- `10.1109/sp.2019.00050` — first seen README.md:113 (2×)
- `10.1109/sp61157.2025.00127` — first seen README.md:116 (2×)
- `10.1145/3372297.3417236` — first seen README.md:114 (2×)
- `10.1145/359168.359176` — first seen README.md:109 (2×)
- `10.17487/RFC8032` — first seen README.md:112 (2×)
- `10.17487/RFC9591` — first seen README.md:111 (2×)
- `CRYPTO 2025` — first seen README.md:115 (3×)
- `doi.org/10.1007/978-3-030-81652-0_2` — first seen README.md:110 (2×)
- `doi.org/10.1007/978-3-032-01887-8_15` — first seen README.md:115 (2×)
- `doi.org/10.1109/sp.2019.00050` — first seen README.md:113 (2×)
- `doi.org/10.1109/sp61157.2025.00127` — first seen README.md:116 (2×)
- `doi.org/10.1145/3372297.3417236` — first seen README.md:114 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:109 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:112 (2×)
- `doi.org/10.17487/RFC9591` — first seen README.md:111 (2×)
- `ePrint 2020/852` — first seen README.md:110 (2×)
- `eprint.iacr.org/2025/1061` — first seen README.md:95 (2×)
- `eprint.iacr.org/2026/2126` — first seen README.md:95 (2×)
- `eprint.iacr.org/2026/2203` — first seen README.md:95 (2×)
- `eprint.iacr.org/2026/2554` — first seen README.md:95 (2×)
- `FIPS 203` — first seen README.md:141 (1×)
- `RFC 8032` — first seen README.md:76 (5×)
- `RFC 9591` — first seen README.md:5 (16×)

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 16171 bytes):

```markdown
## What It Is

Threshold Lab is a side-by-side interactive browser demo comparing Shamir's Secret Sharing (SSS) and FROST threshold signatures (FROST-Ed25519-SHA512, following RFC 9591 but not a conformant implementation of it — see [Deviations from RFC 9591](#deviations-from-rfc-9591)). Shamir SSS splits a secret into _n_ shares using polynomial interpolation over GF(256), requiring any _k_ shares to reconstruct the original — but reconstruction assembles the full secret in memory before it can be used. FROST (Flexible Round-Optimized Schnorr Threshold) distributes an Ed25519 signing key across _n_ participants so that any _k_ can co-sign a message in two rounds _without the private key ever existing on any single machine_. The demo uses real cryptographic primitives: hand-rolled GF(256) Shamir, real two-round FROST signing over the Ed25519 scalar field via `@noble/curves`, and SubtleCrypto HMAC-SHA256 — no simulation, no backend. The FROST signing is real arithmetic producing a real Ed25519 signature, but it is a teaching implementation with documented simplifications, not a drop-in RFC 9591 library.

The demo is built to teach both mechanisms, not just assert them:

- **Shamir "why exactly _k_?" interpolation view.** As you select shares, a live view fans out infinitely many curves of degree at most _k_−1 in the real-number illustration through _k_−1 points (the secret at _x_=0 could be anything → perfect secrecy), then snaps to the single curve that fits once you reach _k_ points (the secret is pinned down). The curves are real polynomials evaluated over the reals — an honest illustration of the Lagrange-interpolation theorem that governs the GF(256) implementation, kept separate from the actual share bytes shown alongside.
- **FROST aggregation view.** On Sign, each selected participant emits a partial-signature chip _z_i_ computed from only their own share, and a running sum accumulates them into the single 64-byte aggregate — making "_k_ partials add up, no share ever meets another, the key is never assembled" visible rather than a black-box "valid" badge.
- **Inline glossary.** First uses of _threshold (k of n)_, _nonce_, _commitment_, _hiding nonce_, _Lagrange coefficient_, _binding factor_, _partial signature_, and _DKG_ carry dotted-underline tooltips (hover/focus/tap) so the deeper layers don't assume vocabulary the top-level story hasn't introduced.
- **Progressive disclosure.** The interactive head-to-head comes first; the full seven-dimension comparison table follows it, collapsed to the three load-bearing rows with a "show all dimensions" expander — the summary you read _after_ building intuition, not the opening wall of jargon.

With threshold three over GF(256), the shares at indices 1 and 2 can have byte values `46` and `4f` (hex). A straight-line interpolation of those two points gives `41`. A third share at index 3 with value `48` confirms `41`; a third value of `4a` gives `43`. All 256 secret bytes are possible before the third share arrives. Only the dealer’s retained original lets the demonstration label a candidate as a match.

Each FROST signing attempt consumes its Round 1 nonces, including an attempt that the verifier rejects. Signing again creates fresh public commitments for the new attempt. The dealer is trusted during setup. The threshold applies to subsequent signing.
```

Full README: https://github.com/systemslibrarian/crypto-lab-shamir-vs-frost/blob/HEAD/README.md

---

## Reshare Circle

- **slug**: `crypto-lab-reshare-circle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-reshare-circle
- **live**: https://systemslibrarian.github.io/crypto-lab-reshare-circle/
- **commit_sha**: `7e3e640acf3aac7ef9b9ea793ae7e251c347031f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #C2410C
- **MISSING FIELDS**: verification

**Name (H1)**: Reshare Circle  — _read from index.html_

**Subtitle**: Proactive secret sharing · epoch resharing  — _read from index.html_

**Description**: Runs the real HJKY’95 refresh — every party deals a zero-constant polynomial; D₀ = 1 enforces that renewal rule, while Feldman equations separately verify the sub-shares — so you can inspect the refreshed sharing while the secret and its public key stay byte-identical, then mix epochs and verify the result against the public key.  — _read from index.html_

**Why it matters**: A threshold key can live for decades, and an attacker doesn’t need t shares at once — one custodian this year, another the next, until the quorum is quietly theirs. Proactive resharing resets that clock every epoch, so partial shares from different epochs cannot be pooled, provided old shares are securely erased.  — _read from index.html_

**Card copy**: Refresh secret shares without rebuilding the secret or changing its public key. A quorum kept from any one old epoch can still rebuild that same secret.

**Chips**: Shamir · Feldman VSS · HJKY 1995 · Mobile Adversary

**Implements**: Feldman VSS `src/reuse/vss.ts:228`, Pedersen commitment `src/reuse/vss.ts:261`, Shamir secret sharing `src/reuse/vss.ts:370`

**Attacks shown**: Discrete log `src/ui/intro.ts:24`

**Comment-only (named in code comments, not executed)**: AES `src/reuse/shamir-math.ts:105`, Diffie-Hellman `src/reuse/shamir-math.ts:89`, ElGamal `src/reuse/shamir-math.ts:89`

**References**: FROST, ML-DSA

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-44750-4_27` — first seen README.md:127 (2×)
- `10.1007/3-540-46766-1_9` — first seen README.md:129 (2×)
- `10.1109/SFCS.1987.4` — first seen README.md:130 (2×)
- `10.1109/SISW.2002.1183515` — first seen README.md:133 (2×)
- `10.1145/1029102.1029105` — first seen README.md:132 (2×)
- `10.1145/112600.112605` — first seen README.md:131 (2×)
- `10.1145/359168.359176` — first seen README.md:128 (2×)
- `10.1145/586110.586124` — first seen README.md:134 (2×)
- `CRYPTO ’91` — first seen README.md:129 (4×)
- `CRYPTO ’95` — first seen README.md:127 (2×)
- `CRYPTO 1995` — first seen README.md:9 (2×)
- `doi.org/10.1007/3-540-44750-4_27` — first seen README.md:9 (4×)
- `doi.org/10.1007/3-540-46766-1_9` — first seen README.md:129 (2×)
- `doi.org/10.1109/SFCS.1987.4` — first seen README.md:130 (2×)
- `doi.org/10.1109/SISW.2002.1183515` — first seen README.md:133 (2×)
- `doi.org/10.1145/1029102.1029105` — first seen README.md:132 (2×)
- `doi.org/10.1145/112600.112605` — first seen README.md:131 (3×)
- `doi.org/10.1145/359168.359176` — first seen README.md:128 (2×)
- `doi.org/10.1145/586110.586124` — first seen README.md:134 (2×)
- `RFC 3526` — first seen README.md:16 (11×)

**README — What Can Go Wrong**:

```text
- **No resharing at all** — the mobile adversary's slow collection stays valid forever; three thefts years apart equal one clean quorum (exhibit 3).
- **Old shares not erased** — the epoch turn is cosmetic: the attacker's epoch-1 loot still lies on the epoch-1 polynomial, and enough of it reconstructs.
- **A dealer smuggles a nonzero constant term** — the secret silently shifts and the committee loses its own key (sabotage, not theft). The proactive-renewal protocol requires every update polynomial to have zero constant term, so the committee separately checks D₀ = 1; the Feldman equations then check that each sub-share matches the polynomial the dealer committed to (exhibit 5).
- **A tampered sub-share** — caught receiver-by-receiver by the Feldman check; the demo's tests pin this down per-index.
- **≥ t compromises within a single epoch** — outside the model; no refresh schedule saves you.
- **Trusting the interpolation output** — Lagrange always answers, confidently, even on garbage input. The only honest signal is the separate public-key check (exhibits 3 and 4).
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:73
    - :73 `toBeEnabled` expected `{ timeout: 180000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:85
    - :85 `toBeEnabled` expected `{ timeout: 180000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:140
    - :140 `toBeVisible` expected `{ timeout: 120000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:144
    - :144 `toEqual` expected `[]` _(expression)_
- `the epoch turn keeps the secret and Y that the page itself reconstructed` — e2e/claims.spec.ts:151
    - :152 `toContainText` expected _no expected value_ _(none)_
    - :161 `toMatch` expected `SECRET_HEX` _(expression)_
    - :162 `toMatch` expected `SECRET_HEX` _(expression)_
    - :165 `toBe` expected `true` _(expression)_
    - :166 `toBe` expected `true` _(expression)_
    - :170 `toHaveCount` expected `2` _(literal)_
    - :171 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :172 `toContainText` expected `'Byte-identical'` _(literal)_
    - :173 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :174 `toContainText` expected `'Identical (compared in full)'` _(literal)_
    - :189 `toHaveLength` expected `5` _(literal)_
    - :192 `toMatch` expected `/^[ABCDE]$/` _(regex)_
    - :193 `toMatch` expected `/^(true|false)$/` _(regex)_
    - :194 `toBe` expected _no expected value_ _(none)_
    - :203 `toEqual` expected `rows.map((r) => r.cells[2])` _(expression)_
    - :204 `toContainText` expected `'Epoch 2'` _(literal)_
    - :212 `toEqual` expected `rows.map((r) => r.cells[2])` _(expression)_
- `the round-verified counters are the sum of the dealing matrix ticks` — e2e/claims.spec.ts:215
    - :220 `toHaveLength` expected `3` _(literal)_
    - :224 `toHaveCount` expected `5` _(literal)_
    - :234 `toBe` expected `claimed[0][0]` _(expression)_
    - :235 `toEqual` expected `[5, 5]` _(expression)_
    - :236 `toBe` expected `'1 (identity)'` _(literal)_
    - :241 `toHaveLength` expected `25` _(literal)_
    - :242 `toBe` expected `claimed[1][0]` _(expression)_
    - :243 `toEqual` expected `[25, 25]` _(expression)_
    - :244 `toEqual` expected `[5, 5]` _(expression)_
- `a second epoch turn compares against the first, with no epoch-1 residue` — e2e/claims.spec.ts:247
    - :261 `toEqual` expected `[` _(expression)_
    - :275 `toEqual` expected `firstNew` _(expression)_
    - :276 `toBe` expected `row[1]` _(expression)_
    - :280 `toBe` expected `recPrev` _(expression)_
- `the epoch control restores keyboard focus after its async round at ${width}px` — e2e/claims.spec.ts:284
    - :287 `toHaveAttribute` expected `'aria-controls', 'reshare-compare'` _(expression)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :292 `toBeDisabled` expected _no expected value_ _(none)_
    - :293 `toBeEnabled` expected `{ timeout: 180000 }` _(expression)_
    - :294 `expect` expected _no expected value_ _(none)_
    - :295 `expect` expected _no expected value_ _(none)_
    - :300 `expect` expected _no expected value_ _(none)_
- `the small-field table is arithmetically self-consistent at every step` — e2e/claims.spec.ts:308
    - :309 `toBeDisabled` expected _no expected value_ _(none)_
    - :310 `toBeEnabled` expected _no expected value_ _(none)_
    - :311 `toContainText` expected `'Step 1 of 4'` _(literal)_
    - :312 `toHaveLength` expected `1` _(literal)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :322 `toContainText` expected `'Step 2 of 4'` _(literal)_
    - :323 `toHaveLength` expected `4` _(literal)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :327 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :330 `toContainText` expected _no expected value_ _(none)_
    - :333 `toContainText` expected _no expected value_ _(none)_
    - :338 `toContainText` expected `'Step 3 of 4'` _(literal)_
    - :339 `toHaveLength` expected `5` _(literal)_
    - :341 `expect` expected _no expected value_ _(none)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :344 `expect` expected _no expected value_ _(none)_
    - :347 `toContainText` expected `'Step 4 of 4'` _(literal)_
    - :348 `toBeDisabled` expected _no expected value_ _(none)_
    - :349 `toBeEnabled` expected _no expected value_ _(none)_
    - :351 `expect` expected _no expected value_ _(none)_
    - :352 `expect` expected _no expected value_ _(none)_
    - :353 `expect` expected _no expected value_ _(none)_
    - :356 `toHaveLength` expected `5` _(literal)_
    - :362 `toBe` expected `String(secret)` _(expression)_
    - :364 `toEqual` expected `fAt.map(String)` _(expression)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :370 `toBe` expected `'0'` _(literal)_
    - :371 `toEqual` expected `[1n, 2n, 3n].map((x) => '+${(k * x) % SMALL_Q}')` _(expression)_
    - :374 `toHaveLength` expected `3` _(literal)_
    - :379 `toBe` expected `String(secret)` _(expression)_
    - :380 `toEqual` expected _no expected value_ _(none)_
    - :388 `toHaveLength` expected `3` _(literal)_
    - :390 `toBe` expected `interpolateTwo(1n, newAt(1n), 2n, newAt(2n))` _(expression)_
    - :391 `toBe` expected `interpolateTwo(2n, fAt[1], 3n, fAt[2])` _(expression)_
    - :392 `toBe` expected `interpolateTwo(1n, fAt[0], 2n, newAt(2n))` _(expression)_
    - :395 `toBe` expected `secret` _(expression)_
    - :396 `toBe` expected `secret` _(expression)_
    - :397 `toBe` expected `secret` _(expression)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :402 `expect` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :405 `expect` expected _no expected value_ _(none)_
- `re-rolling replaces every number and leaves nothing from the old instance` — e2e/claims.spec.ts:408
    - :419 `toHaveLength` expected `5` _(literal)_
    - :420 `toBe` expected `labelBefore` _(expression)_
    - :430 `toEqual` expected `[1n, 2n, 3n].map((x) => String(newAt(x)))` _(expression)_
    - :434 `toBe` expected `secret` _(expression)_
    - :435 `toBe` expected `interpolateTwo(1n, (secret + slope) % SMALL_Q, 2n, newAt(2n))` _(expression)_
    - :436 `toBe` expected `secret` _(expression)_
- `the default campaign breaks the threshold without resharing and dies with it` — e2e/claims.spec.ts:443
    - :448 `toEqual` expected `['0:1', '1:3', '2:5']` _(expression)_
    - :454 `toContainText` expected `'Thefts: A@1 · B@3 · C@5'` _(literal)_
    - :455 `toHaveCount` expected `5` _(literal)_
    - :456 `toHaveCount` expected `planned.length` _(expression)_
    - :457 `toContainText` expected `'loot (3 shares, t = 3)'` _(literal)_
    - :461 `toHaveCount` expected `2` _(literal)_
    - :462 `toHaveClass` expected `/chip-neutral/` _(regex)_
    - :463 `toContainText` expected `'g^v = Y — MATCH'` _(literal)_
    - :464 `toHaveClass` expected `/chip-alarm/` _(regex)_
    - :465 `toContainText` expected `'BREACH'` _(literal)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :469 `toContainText` expected `'Not run yet.'` _(literal)_
    - :473 `toContainText` expected `'Thefts: A@1 · B@3 · C@5'` _(literal)_
    - :475 `toContainText` expected `'g^v ≠ Y — NO MATCH'` _(literal)_
    - :476 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :477 `toContainText` expected `'HELD — the thefts span epochs'` _(literal)_
    - :478 `toContainText` expected `'The loot spans epochs 1, 3, 5'` _(literal)_
    - :479 `expect` expected _no expected value_ _(none)_
    - :482 `toHaveCount` expected `planned.length` _(expression)_
    - :483 `toContainText` expected `'BREACH'` _(literal)_
- `three thefts inside one epoch beat resharing, and the demo says so` — e2e/claims.spec.ts:486
    - :492 `toContainText` expected `'Thefts: A@2 · B@2 · C@2'` _(literal)_
    - :494 `toContainText` expected `'g^v = Y — MATCH'` _(literal)_
    - :495 `toHaveClass` expected `/chip-alarm/` _(regex)_
    - :497 `toContainText` expected `'BREACH — 3 thefts landed inside epoch 2'` _(literal)_
    - :498 `toContainText` expected `'It cannot beat a quorum assembled within one epoch'` _(literal)_
- `below-threshold and repeat-custodian campaigns are HELD, with the reason named` — e2e/claims.spec.ts:501
    - :508 `toHaveCount` expected `2` _(literal)_
    - :509 `toContainText` expected `'NO MATCH'` _(literal)_
    - :510 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :511 `toContainText` expected _no expected value_ _(none)_
    - :519 `toHaveCount` expected `5` _(literal)_
    - :520 `toContainText` expected `'The simulator chooses the strongest coherent attempt'` _(literal)_
    - :521 `toContainText` expected `'a custodian can only be fed in once'` _(literal)_
    - :522 `toContainText` expected _no expected value_ _(none)_
    - :527 `toBe` expected `1` _(literal)_
- `an empty theft plan is refused and leaves both worlds unrun` — e2e/claims.spec.ts:530
    - :536 `toContainText` expected `'Not run yet.'` _(literal)_
    - :537 `toContainText` expected `'Not run yet.'` _(literal)_
- `a same-epoch quorum reproduces exactly the secret panel 1 printed` — e2e/claims.spec.ts:544
    - :547 `toMatch` expected `SECRET_HEX` _(expression)_
    - :558 `toContainText` expected `'Interpolation output: ${expected}'` _(expression)_
    - :561 `toContainText` expected `'g^v = Y — MATCH'` _(literal)_
    - :562 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :563 `toContainText` expected _no expected value_ _(none)_
- `every break-it failure path is reached and names its cause` — e2e/claims.spec.ts:568
    - :576 `toContainText` expected `'Pick at least two shares — one point determines nothing.'` _(literal)_
    - :577 `toHaveCount` expected `0` _(literal)_
    - :578 `toBe` expected `'Nothing to interpolate yet.'` _(literal)_
    - :583 `toContainText` expected `'Interpolation refused before it starts: A is selected twice.'` _(literal)_
    - :584 `toContainText` expected `'Lagrange divides by (xᵢ − xⱼ) — zero here'` _(literal)_
    - :585 `toBe` expected `'Refused: duplicate x-coordinate.'` _(literal)_
    - :591 `toContainText` expected `'g^v ≠ Y — NO MATCH'` _(literal)_
    - :592 `toContainText` expected `'REJECT, NO ALARM'` _(literal)_
    - :593 `toContainText` expected `'You mixed epochs 1 and 2.'` _(literal)_
    - :599 `toContainText` expected `'g^v ≠ Y — NO MATCH'` _(literal)_
    - :600 `toContainText` expected `'HELD — 2 shares are below the threshold of 3'` _(literal)_
    - :601 `toContainText` expected `'Below the threshold, interpolation still answers'` _(literal)_
- `a break-it verdict never outlives the selection it was computed for` — e2e/claims.spec.ts:604
    - :611 `toContainText` expected `'RECOVERED, BY DESIGN'` _(literal)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :617 `toBe` expected _no expected value_ _(none)_
    - :620 `toBeEnabled` expected _no expected value_ _(none)_
    - :627 `toContainText` expected `'g^v = Y — MATCH'` _(literal)_
    - :633 `expect` expected _no expected value_ _(none)_
    - :634 `expect` expected _no expected value_ _(none)_
    - :638 `toContainText` expected `'NO MATCH'` _(literal)_
    - :639 `toContainText` expected `'REJECT, NO ALARM'` _(literal)_
- `an honest round passes all five dealings with no alarm anywhere` — e2e/claims.spec.ts:646
    - :655 `toHaveLength` expected `5` _(literal)_
    - :657 `expect` expected _no expected value_ _(none)_
    - :658 `toBe` expected `'1 (identity)'` _(literal)_
    - :659 `toBe` expected `'✓ pass'` _(literal)_
    - :660 `toBe` expected `'5/5 ✓'` _(literal)_
    - :663 `toHaveCount` expected `0` _(literal)_
    - :664 `toContainText` expected `'HELD — an honest round'` _(literal)_
    - :665 `toContainText` expected `'SILENT SECRET CHANGE'` _(literal)_
    - :666 `toBe` expected `'All dealings verified clean.'` _(literal)_
- `a nonzero constant term is caught only by D0 = 1, and its cost is computed` — e2e/claims.spec.ts:669
    - :680 `toHaveLength` expected `1` _(literal)_
    - :681 `toBe` expected `'C'` _(literal)_
    - :686 `toBe` expected `'5/5 ✓'` _(literal)_
    - :688 `toBe` expected `'1 (identity)'` _(literal)_
    - :689 `toBe` expected `'✗ FAIL — nonzero constant term'` _(literal)_
    - :691 `toBe` expected `'1 (identity)'` _(literal)_
    - :692 `toBe` expected `'✓ pass'` _(literal)_
    - :698 `toContainText` expected `'commitment check FAILED'` _(literal)_
    - :699 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :700 `toContainText` expected `'HELD — C’s dealing was rejected'` _(literal)_
    - :701 `toContainText` expected `'MATCH ✓'` _(literal)_
    - :702 `toContainText` expected `'byte-identical ✓'` _(literal)_
    - :707 `toMatch` expected `SECRET_HEX` _(expression)_
    - :708 `toMatch` expected `SECRET_HEX` _(expression)_
    - :713 `toBe` expected `stated` _(expression)_
    - :714 `toBe` expected `7n` _(expression)_
    - :715 `toContainText` expected `'SILENT SECRET CHANGE'` _(literal)_
- `turning the cheat off retracts the forged-world block` — e2e/claims.spec.ts:718
    - :721 `toContainText` expected `'SILENT SECRET CHANGE'` _(literal)_
    - :726 `toContainText` expected `'SILENT SECRET CHANGE'` _(literal)_
    - :727 `toHaveCount` expected `0` _(literal)_
    - :728 `toHaveCount` expected `0` _(literal)_
    - :729 `toHaveCount` expected `0` _(literal)_
- `redistribution moves the same secret to a 4-of-7 committee and raises the bar` — e2e/claims.spec.ts:736
    - :743 `toEqual` expected `[[3, 3], [21, 21]]` _(expression)_
    - :745 `toBe` expected `counts[0][1] * cards.length` _(expression)_
    - :748 `toHaveLength` expected `7` _(literal)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :753 `toHaveText` expected `[` _(expression)_
    - :757 `toMatch` expected `SECRET_HEX` _(expression)_
    - :758 `toBe` expected `oldSecret` _(expression)_
    - :760 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :761 `toContainText` expected `'Byte-identical'` _(literal)_
    - :762 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :763 `toContainText` expected `'Public key unchanged'` _(literal)_
    - :766 `toContainText` expected `'g^v ≠ Y — NO MATCH: three new shares are below the new threshold'` _(literal)_
    - :767 `expect` expected _no expected value_ _(none)_
- `the same 256-bit secret is the one every exhibit reports` — e2e/claims.spec.ts:770
    - :779 `toContainText` expected `'old epoch 2'` _(literal)_
    - :785 `toMatch` expected `SECRET_HEX` _(expression)_
    - :786 `toBe` expected `1` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1861 bytes)
- `scripts/challenge-mutations.mjs` (1455 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19533 bytes):

```markdown
[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen)](https://systemslibrarian.github.io/crypto-lab-reshare-circle/)

> Threshold shares refreshed into a new epoch — the public key unchanged, with no protocol-level reconstruction and no pooling partial shares across epochs.
```

Full README: https://github.com/systemslibrarian/crypto-lab-reshare-circle/blob/HEAD/README.md

---

## Icy DVRF

- **slug**: `crypto-lab-icy-dvrf`
- **repo**: https://github.com/systemslibrarian/crypto-lab-icy-dvrf
- **live**: https://systemslibrarian.github.io/crypto-lab-icy-dvrf/
- **commit_sha**: `a6f2b162f85f789ffbc4df72965235af9dae81dd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: MPC & THRESHOLD | RANDOMNESS  ·  **level**: advanced  ·  **--accent**: #4fd0e0
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: Icy DVRF  — _read from index.html_

**Subtitle**: Distributed VRF · FROST · eprint 2026/969  — _read from index.html_

**Description**: Runs an Icy-DVRF-inspired t-of-n verifiable random function over ristretto255, live — you deal shares, publish FROST-style nonce commitments offline, then step the two online rounds that fold into one constant-size, publicly checkable random output.  — _read from index.html_

**Why it matters**: Lotteries, validator elections, and blockchain beacons fail the moment one insider can nudge "random". A distributed VRF makes the dice roll a group act — no minority can bias a published output, and anyone on earth can verify it.  — _read from index.html_

**Card copy**: A t-of-n distributed random function anyone can verify: each partial result is proven with Chaum-Pedersen DLEQ, and they combine into one 128-byte proof whether three parties take part or three hundred.

**Chips**: DVRF · Chaum-Pedersen DLEQ · ristretto255 · FROST Nonces

**Implements**: Hash-to-curve `src/dvrf/group.ts:61`, ristretto255 `src/dvrf/group.ts:13`, SHA-512 `src/dvrf/group.ts:78`, Shamir secret sharing `src/dvrf/protocol.ts:50`

**Attacks shown**: Nonce reuse `README.md:79`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/dvrf/group.ts:65`, FROST `src/dvrf/group.ts:6`

**References**: BLS12-381, Ed25519, FROST, Pairing

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-48071-4_7` — first seen README.md:159 (2×)
- `10.1007/978-3-030-81652-0_2` — first seen README.md:156 (2×)
- `10.1109/ACCESS.2026.3712805` — first seen README.md:153 (2×)
- `10.1109/eurosp51992.2021.00017` — first seen README.md:154 (2×)
- `10.1109/sp.2019.00050` — first seen README.md:157 (2×)
- `10.1145/3372297.3417236` — first seen README.md:158 (2×)
- `10.1145/359168.359176` — first seen README.md:160 (2×)
- `10.17487/RFC9496` — first seen README.md:155 (2×)
- `CRYPTO ’92` — first seen README.md:159 (2×)
- `doi.org/10.1007/3-540-48071-4_7` — first seen README.md:159 (2×)
- `doi.org/10.1007/978-3-030-81652-0_2` — first seen README.md:156 (2×)
- `doi.org/10.1109/ACCESS.2026.3712805` — first seen README.md:153 (2×)
- `doi.org/10.1109/eurosp51992.2021.00017` — first seen README.md:154 (2×)
- `doi.org/10.1109/sp.2019.00050` — first seen README.md:157 (2×)
- `doi.org/10.1145/3372297.3417236` — first seen README.md:158 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:160 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:155 (2×)
- `eprint 2026/969` — first seen README.md:6 (4×)
- `eprint.iacr.org/2026/969` — first seen README.md:6 (1×)
- `RFC 6979` — first seen README.md:158 (2×)
- `RFC 9380` — first seen src/dvrf/group.ts:60 (1×)
- `RFC 9496` — first seen README.md:21 (8×)
- `rfc9496` — first seen README.md:21 (3×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ ⚠ Demo simplification: the browser retains the dealer’s full secret until the ceremony is replaced or the page resets. The dealer can independently compute the output for the comparison in Exhibit 4. Real deployments run a distributed key generation ceremony so no one ever does — DKG internals are out of scope here (see the VSS demo under Related demos).
- _(honesty, index.html)_ What's real here — and what this page does not prove Real: every group operation (ristretto255 via @noble/curves, pinned to RFC 9496 known-answer tests), the Shamir sharing, the binding factors, the DLEQ proofs, the aggregation, and every verification shown — all execute live in your browser. Simulated: the network. All "parties" are objects in one browser tab, and the key ceremony uses a trusted dealer instead of a DKG. Keys and nonces are per-session, in memory only. Simplified: the protocol follows the structure of Icy-DVRF (eprint 2026/969) — FROST-style preprocessing, shared-challenge DLEQ, constant-size aggregated proof — but is this demo's own instantiation over ristretto255, not the paper's EVM-targeted parameterization, and equivalence to the paper has not been established. Every hashed byte, encoding, and deliberate deviation is documented in the construction map, and frozen transcript vectors pin the instantiation in CI. None of it is constant-time. Scope of "no bias": what the exhibits prove is fixed-input uniqueness — for one key and one message, no alternative β can ever verify. They also show what uniqueness does not give you: a coalition that withholds round 2 can learn β and censor it (selective abort). A real beacon preserves the no-steering claim only with a retry rule that keeps the message fixed and replaces the withholder — never by rolling a fresh candidate output. Not proven: security against a real adversary. A cheater in this tab is scripted; a real 

**README — What Can Go Wrong**:

```text
- **Nonce reuse** — a preprocessed pair is one-time; the code hard-refuses a second spend (as FROST
  deployments must, or the key leaks).
- **Nonce substitution** — a party that picks a fresh nonce after seeing the message can still send
  it, but no substituted nonce can produce a proof that verifies against its published (Dᵢ, Eᵢ)
  commitment, and the key equation names the party.
- **Corrupt partials** — an invented Γᵢ breaks the input equation; the evaluation aborts with no
  output rather than emitting something unverifiable.
- **Selective abort** — after round 1, everyone (including a withholder) can compute β; refusing
  round 2 censors publication. No alternative β exists, but a surrounding beacon that changes the
  message or rolls a fresh candidate on retry converts censorship into bias — the retry rule matters.
  In a *mixed* cast, where someone also corrupts a partial, the round-1 aggregate contains a partial
  that verification rejects — so it is not an output at all. The exhibit scores that case against the
  partials that would actually have verified: if they still reach t it recomputes β over just those
  (Lagrange weights re-derived for that subset), and if they do not it says plainly that the cast
  determined nothing publishable, rather than presenting a poisoned aggregate as "the β the
  withholder knew".
- **Too few parties** — below t the protocol refuses outright. Cheaters plus absentees reaching
  n − t + 1 can *halt* the beacon (liveness), but can never bias a published output for a fixed
  message (safety).
- **Trusted dealer** — the demo's dealer momentarily knows everything; real systems must use a DKG so
  no one ever does.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 15811 bytes):

```markdown
## What It Is

A browser-based educational demo of a **t-of-n distributed verifiable random function (DVRF)**
inspired by **Icy-DVRF** (Ağırtaş, Özer, Saygı, Yayla, [eprint 2026/969](https://eprint.iacr.org/2026/969)):
partial VRF evaluations proven with **Chaum–Pedersen DLEQ proofs** under one shared Fiat–Shamir
challenge, with **FROST-style preprocessed nonce commitments** so the online phase is two broadcast
rounds and the aggregated proof is **constant-size** — 128 bytes in this suite’s binary encoding for every supported committee size (2–7). The export reports the UTF-8 length of the complete JSON envelope separately.
This is the demo's *own instantiation* over ristretto255, not a conformant implementation of the
paper; equivalence has not been established, and every hashed byte, encoding, and deliberate
deviation is documented in [docs/CONSTRUCTION.md](docs/CONSTRUCTION.md) and pinned by frozen
transcript vectors in CI.

The security story it teaches, as four **separate** properties: *unpredictability* (an intended threshold property; the teaching dealer retains the secret and can compute β before evaluation), *fixed-input uniqueness* (for one group key and one message, no other β
can ever verify — so no t−1 coalition can steer the value), *public verifiability* (anyone checks
two DLEQ equations and the output hash using the group key, message, output and proof), and *liveness* — the one property cheaters can
attack: a coalition can learn β and then censor its publication (selective abort), which is why real
beacons must keep the message fixed on retry.

Everything cryptographic runs live in the page over **ristretto255** ([RFC 9496](https://www.rfc-editor.org/rfc/rfc9496)),
with the group arithmetic from [@noble/curves](https://github.com/paulmillr/noble-curves) pinned to the
RFC's known-answer vectors, and the protocol layer (Shamir, binding factors, DLEQ, aggregation,
envelope) hand-rolled in small, tested TypeScript modules. **Not production crypto** — a teaching
demo: one browser tab plays every party, a trusted dealer stands in for a DKG, and nothing is
constant-time.
```

Full README: https://github.com/systemslibrarian/crypto-lab-icy-dvrf/blob/HEAD/README.md

---

## Proof Tally

- **slug**: `crypto-lab-proof-tally`
- **repo**: https://github.com/systemslibrarian/crypto-lab-proof-tally
- **live**: https://systemslibrarian.github.io/crypto-lab-proof-tally/
- **commit_sha**: `6d445e588ffa8779147b4c95803e18aaa9190d22` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: MPC & THRESHOLD | PRIVACY | ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: #7be495
- **MISSING FIELDS**: verification

**Name (H1)**: Proof Tally  — _read from index.html_

**Subtitle**: Verifiable aggregation · Prio3 · VDAF  — _read from index.html_

**Description**: Split a salary into two shares, verify it without exposing the input, then compare an exact total with a bounded distributed-noise release.  — _read from index.html_

**Why it matters**: With a verification key hidden from clients, Prio3 rejects a malformed report while keeping its measurement split between servers. This single-process demo exposes a fixed test key and teaches the arithmetic, not that deployment boundary.  — _read from index.html_

**Card copy**: Prio3 lets two aggregators reject a malformed report without reading it. Further lessons compare exact-total differencing with one bounded participant-noised release, then compute exact observable transcripts for selective aborts, conditioned publication, capped retries and an independent-abort control.

**Chips**: Prio3 · Fully Linear PCP · Field64 · Discrete Laplace · Abort / Retry

**Implements**: Laplace mechanism `src/distributed/noise.ts:95`, NTT `src/field/field64.ts:95`, SHA-3 `src/xof/turboshake.ts:1`, SHAKE `src/xof/turboshake.ts:33`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: MD5 `tools/verdict-kill.mjs:15`, PQXDH `tools/verdict-kill.mjs:77`

**References**: Gaussian mechanism, MD5, SHA-256

**Standards body**: NIST

**Implementation**: local TypeScript Field64/Prio3 and exact BigInt DP model; @noble TurboSHAKE128

**Spec citations, exactly as written**:

- `10.1007/11681878_14` — first seen README.md:465 (2×)
- `10.1007/11761679_29` — first seen README.md:466 (2×)
- `10.1007/978-3-030-26954-8_3` — first seen README.md:463 (2×)
- `10.1109/SP46214.2022.9833672` — first seen README.md:467 (2×)
- `10.1145/773153.773173` — first seen README.md:464 (2×)
- `10.17487/RFC9861` — first seen README.md:461 (2×)
- `10.48550/arXiv.1703.06255` — first seen README.md:462 (2×)
- `10.6028/NIST.FIPS.202` — first seen README.md:468 (2×)
- `arXiv:1703.06255` — first seen README.md:462 (2×)
- `CRYPTO 2019` — first seen README.md:463 (2×)
- `doi.org/10.1007/11681878_14` — first seen README.md:465 (3×)
- `doi.org/10.1007/11761679_29` — first seen README.md:466 (2×)
- `doi.org/10.1007/978-3-030-26954-8_3` — first seen README.md:463 (2×)
- `doi.org/10.1109/SP46214.2022.9833672` — first seen README.md:467 (2×)
- `doi.org/10.1145/773153.773173` — first seen README.md:464 (2×)
- `doi.org/10.17487/RFC9861` — first seen README.md:461 (2×)
- `doi.org/10.48550/arXiv.1703.06255` — first seen README.md:462 (2×)
- `doi.org/10.6028/NIST.FIPS.202` — first seen README.md:468 (2×)
- `doi.org/10.6028/NIST.SP.800-226` — first seen README.md:231 (1×)
- `draft-irtf-cfrg-vdaf-22` — first seen README.md:6 (8×)
- `ePrint 2026/2059` — first seen README.md:232 (4×)
- `eprint.iacr.org/2019/188` — first seen README.md:226 (1×)
- `eprint.iacr.org/2026/2059` — first seen README.md:232 (2×)
- `EUROCRYPT 2006` — first seen README.md:466 (2×)
- `FIPS 202` — first seen README.md:468 (4×)
- `NIST SP 800-226` — first seen README.md:231 (1×)
- `RFC 9861` — first seen README.md:224 (7×)
- `rfc9861` — first seen README.md:224 (1×)

**README — What Can Go Wrong**:

```text
- An out-of-range or malformed report is rejected when the combined verifier is nonzero.
- A changed proof share fails the gadget-consistency check.
- A real deployment must keep the verification key secret from clients and commit to it before
  processing reports. This single-process lab deliberately does neither.
- A replayed report still passes preparation - its proofs are still correct, and the VDAF keeps no
  memory of reports it has seen - so the aggregate would count it twice. Replay is refused outside
  the VDAF; this lab's `NonceRegistry` rejects a 16-byte nonce it has already admitted.
- If both aggregators collude, they can reconstruct each input.
- A well-formed lie remains valid because the proof checks structure, not external truth.
- An aggregate over one report reveals that report unless a separate privacy mechanism is applied.
- Exact full-cohort and fixed-size replacement totals disclose the replaced bounded contribution by
  subtraction; input-share secrecy does not change that output fact.
- The exact-disclosure control and distributed-noise control are alternative teaching worlds. Once
  an exact overlapping total has been released, adding noise to a later answer cannot restore the
  privacy that the exact releases already lost.
- Each selectable participant scenario is likewise a separate counterfactual teaching world. The
  page retires the prior view when a control changes; its outputs must not be combined as repeated
  answers about the fixed synthetic payroll. A real deployment must compose every answer over
  overlapping records.
- The distributed lesson clamps each salary to `$0..$250,000`, floors it to `$5,000` units, and uses
  fixed-size replace-one sensitivity `50`. Changing the record unit or adjacency changes the
  calibration.
- Each honest included client activates a full `Lap_Z(50)` draw with probability `9/10`. Exactly six
  honest clients make the no-activation event `10^-6`; at least six make it at most `10^-6`, five
  make it `10^-5`, and zero make the bound vacuous. Accepted reports do not prove which clients are
  honest.
- A sampled magnitude of `4096` is allowed. A magnitude above `4096`, an incomplete cohort, a
  duplicate, or a rejected report aborts the batch without releasing a total. The UI abandons the
  batch after a cap failure and never resamples that draw; the low-level report builder itself is not
  a durable attempt ledger. The output-magnitude cap adds the analytic total-variation coupling
  bound `(1 + exp(epsilon)) * eta` to delta, where
  `eta = n * 2*exp(-B/50)/(exp(1/50)+1)`. The separately displayed decimal is explicitly a
  binary64 approximation to that expression; the exact rejection
  sampler itself has unbounded but almost-surely terminating runtime and no hidden attempt ceiling.
- The shift by `4096` lets `Prio3Sum(8242)` prove only the combined input is in range. It does not
  prove a truthful salary, correct clipping, a valid value/noise decomposition, an activation coin,
  or independent random sampling. Corrupt clients can submit valid false values or fixed noise and
  destroy utility.
- The common Prio3 context binds the batch identifier, full ordered roster, and fixed mechanism, but
  a report carries no authenticated sender-to-slot credential. `participantId` and `integrity` are
  wrapper metadata in this counterfactual harness; the latter is explicitly omniscient and neither
  is attested by Prio3. Production intake must authenticate one sender to one committed roster slot
  before invoking the release policy.
- Corrupt submissions must be fixed before the adversary can learn the honest clients' hidden
  activation bits or noise. An adversary allowed to observe that noise and then choose a canceling
  valid input is outside this privacy argument; a real protocol must enforce the required commit and
  message ordering.
- Both aggregators colluding reconstruct each shifted client contribution. Aggregate-view privacy
  requires at least one honest aggre
```

**Claims tested** (e2e/claims.spec.ts, 21 test(s)):

- `the displayed verifier shares add to the displayed combined verifier` — e2e/claims.spec.ts:100
    - :106 `toBe` expected `combined` _(expression)_
- `the sharded envelopes render the measurement and both input shares` — e2e/claims.spec.ts:114
    - :121 `toBe` expected `helper` _(expression)_
    - :122 `expect` expected _no expected value_ _(none)_
    - :130 `toHaveLength` expected `3` _(literal)_
    - :131 `toBe` expected `helperText` _(expression)_
- `the tally is independently recomputable from accepted values` — e2e/claims.spec.ts:134
    - :144 `toBe` expected `submitted` _(expression)_
    - :145 `toBe` expected `values.length` _(expression)_
    - :146 `toBe` expected `12` _(literal)_
- `the range rejection is outside the displayed bit width` — e2e/claims.spec.ts:152
    - :158 `expect` expected _no expected value_ _(none)_
    - :160 `toContainText` expected `'${value.toLocaleString('en-US')} ≥ 2^${bits}'` _(expression)_
    - :161 `toContainText` expected `'combined verifier nonzero'` _(literal)_
- `the KAT counter agrees with the rendered matching rows` — e2e/claims.spec.ts:164
    - :168 `toHaveCount` expected `count` _(expression)_
    - :169 `toHaveCount` expected `0` _(literal)_
- `changing an input retires a verdict while a no-op preserves it` — e2e/claims.spec.ts:173
    - :177 `toHaveCount` expected `1` _(literal)_
    - :179 `toHaveCount` expected `1` _(literal)_
    - :180 `toContainText` expected `'retired'` _(literal)_
    - :182 `toHaveCount` expected `0` _(literal)_
    - :183 `toContainText` expected `'retired'` _(literal)_
- `hidden panels remain unpainted until their real tabs are selected` — e2e/claims.spec.ts:186
    - :187 `toBeHidden` expected _no expected value_ _(none)_
    - :188 `toBeHidden` expected _no expected value_ _(none)_
    - :189 `toBeHidden` expected _no expected value_ _(none)_
    - :191 `toBeVisible` expected _no expected value_ _(none)_
    - :192 `toBeHidden` expected _no expected value_ _(none)_
    - :194 `toBeVisible` expected _no expected value_ _(none)_
    - :195 `toBeHidden` expected _no expected value_ _(none)_
- `exact equal-size Prio3 releases disclose the zero-replaced contribution` — e2e/claims.spec.ts:198
    - :213 `toBe` expected `independentlyClipped` _(expression)_
    - :214 `toBe` expected `disclosed` _(expression)_
    - :215 `toBe` expected `independentlyClipped / grid` _(expression)_
- `the distributed release is independently recomputable from every rendered contribution` — e2e/claims.spec.ts:224
    - :242 `toHaveLength` expected `12` _(literal)_
    - :243 `toEqual` expected `raw.map((value) => value < clampMinimum ? clampMinimum : value > clampMaximum ? clampMaximum : value)` _(expression)_
    - :244 `toEqual` expected `clipped.map((value) => value / grid)` _(expression)_
    - :245 `toEqual` expected `quantized.map((value, index) => value + noise[index] + cap)` _(expression)_
    - :246 `toBe` expected `true` _(expression)_
    - :256 `toHaveLength` expected `integrity.length` _(expression)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :259 `toBe` expected `'not-applicable'` _(literal)_
    - :279 `toHaveCount` expected `0` _(literal)_
    - :280 `toHaveCount` expected `0` _(literal)_
    - :281 `toContainText` expected `'No exact total'` _(literal)_
- `the displayed distributed privacy accounting follows the declared parameters` — e2e/claims.spec.ts:284
    - :302 `toBe` expected `sensitivity / epsilon` _(expression)_
    - :315 `toContainText` expected `'${money(clampMinimum)} to ${money(clampMaximum)}'` _(expression)_
    - :316 `toContainText` expected `'${money(grid)} units'` _(expression)_
    - :317 `toContainText` expected `'sensitivity is ${sensitivity} units'` _(expression)_
    - :318 `toContainText` expected `'ε = ${epsilon}'` _(expression)_
    - :319 `toContainText` expected `'scale-${declaredScale}'` _(expression)_
    - :320 `toContainText` expected `'probability ${betaNumerator}/${betaDenominator}'` _(expression)_
    - :321 `toContainText` expected `'At least ${minimumHonest} honest clients'` _(expression)_
    - :322 `toContainText` expected `'${advertisedNumerator.toLocaleString('en-US')} / ${advertisedDenominator.toLocaleString('en-US')}'` _(expression)_
- `corruption, dropout, collusion and output-cap failures release no aggregate` — e2e/claims.spec.ts:335
    - :343 `toHaveCount` expected `0` _(literal)_
    - :348 `toHaveCount` expected `0` _(literal)_
    - :353 `toHaveCount` expected `0` _(literal)_
    - :358 `toHaveCount` expected `0` _(literal)_
    - :364 `toHaveCount` expected `0` _(literal)_
- `one committed distributed batch cannot release twice and scenario changes retire it` — e2e/claims.spec.ts:367
    - :372 `toBeDisabled` expected _no expected value_ _(none)_
    - :376 `toHaveCount` expected `0` _(literal)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :380 `toBeDisabled` expected _no expected value_ _(none)_
    - :381 `toBeEnabled` expected _no expected value_ _(none)_
    - :382 `toContainText` expected `'separate teaching world'` _(literal)_
    - :383 `toContainText` expected `'outputs must not be combined'` _(literal)_
    - :386 `toBeDisabled` expected _no expected value_ _(none)_
- `a well-formed lie passes every check and still changes the truth` — e2e/claims.spec.ts:390
    - :398 `toBe` expected `sealed.length` _(expression)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :402 `toBe` expected `truth` _(expression)_
    - :410 `toContainText` expected `'cannot check that a report is true'` _(literal)_
- `one accepted report exposes itself through the aggregate` — e2e/claims.spec.ts:413
    - :418 `toBe` expected `input` _(expression)_
    - :422 `toContainText` expected `'does not provide differential privacy'` _(literal)_
- `a replayed report re-verifies and only the intake registry stops it` — e2e/claims.spec.ts:425
    - :429 `toHaveAttribute` expected `'data-first-admitted', 'true'` _(expression)_
    - :430 `toHaveAttribute` expected `'data-vdaf-replay-accepted', 'true'` _(expression)_
    - :431 `toHaveAttribute` expected `'data-guard-admitted', 'false'` _(expression)_
    - :442 `toHaveLength` expected `2` _(literal)_
    - :444 `toHaveLength` expected `2` _(literal)_
    - :446 `toBe` expected `total` _(expression)_
    - :447 `toBe` expected `contributions.reduce((sum, value) => sum + value, 0n)` _(expression)_
- `the preparation verdict follows the displayed combined verifier` — e2e/claims.spec.ts:461
- `the tally match word follows the two displayed totals` — e2e/claims.spec.ts:470
- `a flipped proof share fails the gadget-consistency check` — e2e/claims.spec.ts:479
    - :483 `toHaveAttribute` expected `'data-tamper-cause', 'gadget consistency failed'` _(expression)_
- `colluding aggregators reconstruct the input that was sharded` — e2e/claims.spec.ts:487
    - :493 `toBe` expected `input` _(expression)_
    - :498 `toBe` expected `shareB` _(expression)_
- `the KAT summary word follows the rendered rows` — e2e/claims.spec.ts:504
    - :507 `expect` expected _no expected value_ _(none)_
- `the exact abort ledger separates observers and recomputes every probability` — e2e/claims.spec.ts:514
    - :538 `toBe` expected `3` _(literal)_
    - :595 `toHaveCount` expected `2 * cap + 1` _(expression)_
    - :603 `toEqual` expected `{ d0: one, d1: one }` _(expression)_
    - :607 `toHaveCount` expected `0` _(literal)_
    - :608 `toHaveCount` expected `1` _(literal)_
    - :609 `toContainText` expected `'complete observable transcript'` _(literal)_
    - :610 `toContainText` expected `'not public'` _(literal)_
    - :612 `toContainText` expected `'not an attacker view'` _(literal)_

**Mutation records** (5 file(s)):

- `e2e/verdict-mutations.json` (24703 bytes)
- `mutation-evidence-challenge.json` (14066 bytes)
- `scripts/challenge-mutations.mjs` (9331 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `tools/verdict-mutation.mjs` (1818 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 37943 bytes):

```markdown
## What It Is

Proof Tally is an interactive implementation of `Prio3Count` and `Prio3Sum` from
[`draft-irtf-cfrg-vdaf-22`](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-vdaf-22),
published 14 August 2026. A client splits each measurement and its fully linear proof between two
aggregators. Neither aggregator receives the measurement, but together their verifier shares reject
a malformed report before it enters the aggregate.

The teaching implementation uses the draft's Field64 arithmetic and TurboSHAKE128 XOF with domain
byte `D=1`. Its deterministic tests are pinned to CFRG reference commit
[`e1d1e1c3854a34589c0c2d9b899a48533cac9004`](https://github.com/cfrg/draft-irtf-cfrg-vdaf/tree/e1d1e1c3854a34589c0c2d9b899a48533cac9004),
tagged `draft-irtf-cfrg-vdaf-22`.

A separate distributed differential-privacy lesson composes real `Prio3Sum` reports with bounded,
participant-contributed discrete-Laplace noise. It clamps and quantizes every record before
aggregation, fixes replace-one adjacency and sensitivity, samples with the exact integer-only
Canonne-Kamath-Steinke algorithms, and releases at most once from an all-or-nothing committed
cohort. This is a Shi-inspired teaching composition, not an implementation of Shi et al.'s private
stream aggregation system, DAP, or shuffle DP.

A second, separately labeled lesson studies abort observability using the outcome-leakage model in
Meisingseth's *On Aborts in Differential Privacy*. It does not modify or attack the Prio3 route. An
exact sensitivity-one additive mechanism on two neighboring datasets uses
`Pr[Z=z] = 1/(3*2^|z|)`, then compares a public `ABORT`, success-conditioned publication, a visibly
capped retry transcript, and an abort coin independent of the candidate. Every probability and
likelihood ratio is reduced with `BigInt` rational arithmetic; this path performs no sampling.

In the **Challenge**, students write the subtraction attack themselves in Python, first on exact totals
and then on many noisy ones, and measure how often it works.

This is not production crypto. It is browser-based teaching code, is not constant-time, and does not
implement DAP transport or persistence. All three roles share one browser process, where the fixed
demonstration verification key is visible to client code; this does not reproduce the draft's
verification-key secrecy or secure-channel assumptions.
```

Full README: https://github.com/systemslibrarian/crypto-lab-proof-tally/blob/HEAD/README.md

---
