# Crypto Lab audit corpus — PROTOCOLS

Generated 2026-12-28T21:25:03.834Z from 33 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## VSS Gate

- **slug**: `crypto-lab-vss-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-vss-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-vss-gate/
- **commit_sha**: `6d79c271a62b7b4e6c4da330d6c638ec7d441f85` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: hsl(33 98% 62%)
- **MISSING FIELDS**: verification

**Name (H1)**: VSS Gate  — _read from src/main.ts_

**Subtitle**: Feldman & Pedersen VSS · Verifiable Secret Sharing  — _read from src/main.ts_

**Description**: Watch a cheating dealer poison Shamir shares undetected, then add Feldman and Pedersen commitments so every participant can verify their share before trusting it.  — _read from src/main.ts_

**Why it matters**: Plain Shamir shares can reconstruct a different secret without any warning. In this lab you can compare the result with the secret you entered. Feldman and Pedersen also let each holder check a share against the dealer’s published commitments.  — _read from src/main.ts_

**Card copy**: Share a secret so every holder can check their share, and catch a cheating dealer live. Covers Feldman and Pedersen verifiable secret sharing, the layer beneath FROST and threshold wallets.

**Chips**: Feldman VSS · Pedersen VSS · Commitment Verification · Cheating Detection

**Implements**: Feldman VSS `src/main.ts:1388`, Pedersen commitment `src/main.ts:1410`, Shamir secret sharing `src/main.ts:695`

**Attacks shown**: Discrete log `src/main.ts:843`, Side-channel (unspecified) `src/main.ts:1110`

**References**: BLS signatures, ECDSA, FROST, Hash-to-curve, Pairing

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-44750-4_27` — first seen README.md:203 (2×)
- `10.1007/3-540-46766-1_9` — first seen README.md:201 (2×)
- `10.1007/3-540-47721-7_20` — first seen README.md:198 (2×)
- `10.1007/s00145-006-0347-3` — first seen README.md:202 (2×)
- `10.1109/SFCS.1985.64` — first seen README.md:199 (2×)
- `10.1109/SFCS.1987.4` — first seen README.md:200 (2×)
- `10.1145/359168.359176` — first seen README.md:197 (2×)
- `CRYPTO ’86` — first seen README.md:198 (2×)
- `CRYPTO ’91` — first seen README.md:201 (4×)
- `CRYPTO ’95` — first seen README.md:203 (2×)
- `CRYPTO 1991` — first seen README.md:5 (4×)
- `doi.org/10.1007/3-540-44750-4_27` — first seen README.md:203 (2×)
- `doi.org/10.1007/3-540-46766-1_9` — first seen README.md:201 (2×)
- `doi.org/10.1007/3-540-47721-7_20` — first seen README.md:198 (2×)
- `doi.org/10.1007/s00145-006-0347-3` — first seen README.md:202 (2×)
- `doi.org/10.1109/SFCS.1985.64` — first seen README.md:199 (2×)
- `doi.org/10.1109/SFCS.1987.4` — first seen README.md:200 (3×)
- `doi.org/10.1145/359168.359176` — first seen README.md:197 (2×)
- `doi.org/10.17487/RFC9591` — first seen src/student-challenge.ts:43 (1×)
- `RFC 3526` — first seen README.md:175 (4×)
- `RFC 9591` — first seen src/student-challenge.ts:43 (1×)

**README — What Can Go Wrong**:

```text
- With exactly the threshold number of plain Shamir shares at distinct indices, interpolation returns a value even if one share is wrong. The lab can flag the mismatch because it knows the entered secret. For example, the line through (1, 8) and (2, 11) has intercept 5. Changing the second point to (2, 12) gives intercept 4. Both pairs define a line.
- Feldman publishes `C_0 = g^s mod p` for the secret `s`. Anyone can check a candidate against that public value. A uniformly sampled field element remains hard to recover under the discrete logarithm assumption. In both schemes, any `t` valid shares at distinct indices reconstruct the secret.
- Pedersen commitments have the same distribution for every secret when the blinders are fresh, uniform and independent. With uniformly and independently sampled nonconstant coefficients as well, the public commitments and fewer than `t` shares reveal no information about the secret. The public seed reproduces the walkthrough for classroom use. Binding requires the discrete logarithm of `h` relative to `g` to be unknown. The demo makes that exponent public to illustrate why the setup matters.
- A weak or predictable source of randomness for the polynomial coefficients destroys secrecy without breaking a single verification check — Feldman and Pedersen verify the dealer's arithmetic, not the dealer's entropy, so every badge stays green while an attacker recovers the secret from fewer than `t` shares. In random mode the lab therefore samples coefficients from `crypto.getRandomValues` only, with no `Math.random()` fallback: if Web Crypto is unavailable it halts and says why rather than degrading silently.
- BigInt arithmetic in JavaScript is not constant-time, so an implementation like this leaks via side channels and must not handle real secrets.
- Commitment verification requires correctly chosen group parameters. Shamir reconstruction uses the share values and their distinct participant indices in the scalar field modulo `q`. Pairing a value with the wrong index can change the reconstructed secret.
```

**Claims tested** (e2e/claims.spec.ts, 31 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:56
    - :56 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:100
    - :100 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:106
    - :106 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:118
    - :118 `toBe` expected _no expected value_ _(none)_
- `every Feldman badge is the comparison of the two operands printed beside it` — e2e/claims.spec.ts:126
    - :134 `toHaveLength` expected `4` _(literal)_
- `the tampered share fails, and only on the participant the controls name` — e2e/claims.spec.ts:138
    - :151 `toEqual` expected `['P${victim}']` _(expression)_
    - :155 `expect` expected _no expected value_ _(none)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
- `with an honest dealer every share verifies and nothing claims a catch` — e2e/claims.spec.ts:165
    - :175 `toBe` expected `true` _(expression)_
    - :176 `toBe` expected `true` _(expression)_
    - :179 `expect` expected _no expected value_ _(none)_
    - :180 `expect` expected _no expected value_ _(none)_
    - :183 `expect` expected _no expected value_ _(none)_
    - :186 `expect` expected _no expected value_ _(none)_
- `the table has one row per participant and one commitment per threshold` — e2e/claims.spec.ts:189
    - :201 `toEqual` expected `['P1', 'P2', 'P3', 'P4', 'P5', 'P6']` _(expression)_
    - :208 `toEqual` expected `[` _(expression)_
    - :213 `toBe` expected `6` _(literal)_
- `every Pedersen badge is the comparison of the operands printed beside it` — e2e/claims.spec.ts:218
    - :227 `toEqual` expected `['P2']` _(expression)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :231 `expect` expected _no expected value_ _(none)_
- `blinding does not stop the tamper being caught, at any victim` — e2e/claims.spec.ts:234
    - :242 `toEqual` expected `[` _(expression)_
- `honest Pedersen shares all verify` — e2e/claims.spec.ts:248
    - :255 `toBe` expected `true` _(expression)_
    - :256 `expect` expected _no expected value_ _(none)_
- `the decomposition panel recomputes correctly from its own printed numbers` — e2e/claims.spec.ts:261
    - :272 `expect` expected _no expected value_ _(none)_
    - :280 `toBe` expected `modPow(SMALL_G, y, SMALL_P)` _(expression)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :292 `toBe` expected `modPow(commitment, exponent, SMALL_P)` _(expression)_
    - :295 `toBe` expected `running` _(expression)_
    - :299 `toBe` expected `running` _(expression)_
    - :304 `expect` expected _no expected value_ _(none)_
    - :306 `expect` expected _no expected value_ _(none)_
- `the decomposition panel splits exactly when the share is tampered` — e2e/claims.spec.ts:310
    - :320 `expect` expected _no expected value_ _(none)_
    - :323 `expect` expected _no expected value_ _(none)_
    - :324 `toBe` expected `'≠'` _(literal)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :330 `toBe` expected `'='` _(literal)_
- `the homomorphism panel lands on g^f(i), verified against its own factors` — e2e/claims.spec.ts:333
    - :348 `toBe` expected `modPow(SMALL_G, coefficient, SMALL_P)` _(expression)_
    - :358 `toBe` expected `product` _(expression)_
    - :363 `toBe` expected `product` _(expression)_
    - :364 `expect` expected _no expected value_ _(none)_
- `every equivocation row really opens the one published commitment` — e2e/claims.spec.ts:367
    - :383 `expect` expected _no expected value_ _(none)_
    - :394 `toBe` expected `published` _(expression)_
    - :395 `toBe` expected `published` _(expression)_
    - :400 `toBe` expected `secrets.length` _(expression)_
    - :401 `toBe` expected `1` _(literal)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :407 `expect` expected _no expected value_ _(none)_
    - :408 `expect` expected _no expected value_ _(none)_
- `Shamir reconstruction misses under a cheating dealer and matches without one` — e2e/claims.spec.ts:413
    - :423 `toBe` expected `want` _(expression)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :425 `expect` expected _no expected value_ _(none)_
    - :430 `toBe` expected `want` _(expression)_
    - :431 `expect` expected _no expected value_ _(none)_
- `the tampered Shamir share is the one the selector names` — e2e/claims.spec.ts:434
    - :448 `toEqual` expected `[2, 3]` _(expression)_
- `deterministic mode reproduces a run, and the seed changes it` — e2e/claims.spec.ts:453
    - :460 `toEqual` expected `first` _(expression)_
    - :464 `toEqual` expected `first` _(expression)_
    - :467 `toBe` expected `true` _(expression)_
- `turning determinism off makes successive runs differ` — e2e/claims.spec.ts:470
    - :475 `toBeDisabled` expected _no expected value_ _(none)_
    - :479 `toEqual` expected `first` _(expression)_
    - :482 `toBe` expected `true` _(expression)_
- `Pedersen commitments repeat under a fixed seed and move without one` — e2e/claims.spec.ts:485
    - :504 `toEqual` expected `new Set(['same'])` _(expression)_
    - :509 `toEqual` expected `new Set(['changed'])` _(expression)_
- `the comparison says which run it is reporting on` — e2e/claims.spec.ts:514
    - :520 `toBeChecked` expected _no expected value_ _(none)_
    - :521 `expect` expected _no expected value_ _(none)_
    - :524 `toBeVisible` expected _no expected value_ _(none)_
    - :527 `toHaveLength` expected `2` _(literal)_
    - :528 `toBe` expected `true` _(expression)_
    - :531 `expect` expected _no expected value_ _(none)_
    - :532 `expect` expected _no expected value_ _(none)_
- `changing any control retires the Feldman table it was not computed under` — e2e/claims.spec.ts:550
    - :559 `toBeVisible` expected _no expected value_ _(none)_
    - :563 `expect` expected _no expected value_ _(none)_
    - :567 `expect` expected _no expected value_ _(none)_
    - :570 `expect` expected _no expected value_ _(none)_
- `changing any control retires the Pedersen table and the comparison` — e2e/claims.spec.ts:574
    - :584 `toBeVisible` expected _no expected value_ _(none)_
    - :588 `expect` expected _no expected value_ _(none)_
    - :592 `expect` expected _no expected value_ _(none)_
- `advanced mode reveals internals without invalidating the run` — e2e/claims.spec.ts:599
    - :605 `expect` expected _no expected value_ _(none)_
    - :612 `toEqual` expected `before` _(expression)_
    - :614 `expect` expected _no expected value_ _(none)_
- `a secret that is not an integer is named, not silently replaced` — e2e/claims.spec.ts:621
    - :628 `expect` expected _no expected value_ _(none)_
    - :632 `toHaveClass` expected `/warning/` _(regex)_
    - :633 `expect` expected _no expected value_ _(none)_
    - :634 `expect` expected _no expected value_ _(none)_
    - :635 `expect` expected _no expected value_ _(none)_
    - :644 `toBe` expected `1n` _(expression)_
    - :647 `toHaveClass` expected `/warning/` _(regex)_
    - :648 `expect` expected _no expected value_ _(none)_
- `the lab halts with an explanation when there is no secure RNG` — e2e/claims.spec.ts:651
    - :659 `toBeVisible` expected _no expected value_ _(none)_
    - :666 `toBeVisible` expected _no expected value_ _(none)_
    - :667 `toHaveAttribute` expected `'role', 'alert'` _(expression)_
    - :669 `expect` expected _no expected value_ _(none)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :672 `expect` expected _no expected value_ _(none)_
- `nothing carrying the hidden attribute is still painted` — e2e/claims.spec.ts:677
    - :683 `toBeVisible` expected _no expected value_ _(none)_
    - :693 `toEqual` expected `[]` _(expression)_
- `the page never claims this Pedersen instance is production-safe` — e2e/claims.spec.ts:696
    - :704 `toBe` expected `true` _(expression)_
    - :706 `expect` expected _no expected value_ _(none)_
    - :707 `expect` expected _no expected value_ _(none)_
- `the privacy claims distinguish public commitments, the threshold, and the randomness mode` — e2e/claims.spec.ts:710
    - :714 `toContainText` expected `'t valid shares at distinct participant indices reconstruct'` _(literal)_
    - :715 `toContainText` expected `'can distinguish candidate secrets'` _(literal)_
    - :716 `toContainText` expected `'commitments and fewer than t shares reveal no information'` _(literal)_
    - :719 `toContainText` expected `'Public g^s'` _(literal)_
    - :720 `toContainText` expected `'fresh, uniform blinding'` _(literal)_
    - :723 `toContainText` expected `'public seed'` _(literal)_
    - :725 `toHaveCount` expected `0` _(literal)_
    - :727 `toContainText` expected `'fresh, uniform blinding'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15259 bytes)
- `scripts/challenge-mutations.mjs` (10356 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20360 bytes):

```markdown
## What It Is

An educational cryptography lab demonstrating **Feldman VSS (FOCS 1987)** and **Pedersen VSS (CRYPTO 1991)** — the two foundational constructions that add verifiability to Shamir's Secret Sharing.

An interactive, browser-based lab that teaches:

- Why Shamir SSS alone fails when the dealer is malicious
- How Feldman commitments let participants verify shares immediately
- How Pedersen adds information-theoretic hiding with blinded commitments
- What setup assumptions each protocol requires

In the **Challenge**, students write the Feldman share check themselves in Python. They run it against a dealer who hands out honest and tampered shares, and measure how often every verdict is right.

The lab includes a guided four-step flow (Break Shamir → Feldman Fix → Pedersen Upgrade → Compare), an interactive curve visualization that draws shares as points on the secret polynomial (and shows a tampered share jumping off the curve), pass/fail verification badges, beginner/advanced mode toggle, deterministic reproducibility, and a full test suite. Because a 2048-bit integer is unreadable, the verification mechanism is also mirrored over a tiny illustrative prime field (`p = 2039`) so you can watch the check succeed or fail digit by digit — the same algebra, small enough to read.
```

Full README: https://github.com/systemslibrarian/crypto-lab-vss-gate/blob/HEAD/README.md

---

## DKG Gate

- **slug**: `crypto-lab-dkg-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dkg-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-dkg-gate/
- **commit_sha**: `bb91442beaea331ea4c4682d9f223faa3264e611` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #4a9dd6
- **MISSING FIELDS**: claims, verification

**Name (H1)**: DKG Gate  — _read from index.html_

**Subtitle**: Joint-Feldman ceremony · GJKR bias model  — _read from index.html_

**Description**: Runs a real dealerless key-generation ceremony — n parties Feldman-deal to each other, complaints throw out cheaters, and the sharings sum into one t-of-n key — then lets you cheat as a dealer and bias the key the way GJKR showed.  — _read from index.html_

**Why it matters**: Every threshold wallet, validator set, and MPC signer assumes key shares that already exist — but a dealer who hands them out is a single point of total compromise. DKG is how shares come to exist with nobody to trust, and getting it subtly wrong lets an attacker steer the "jointly random" key.  — _read from index.html_

**Card copy**: Several parties create one shared t-of-n key with no trusted dealer, and nobody ever holds the whole key. Public complaints remove cheating parties, and a bias attack by a last-moving party is shown with its fix.

**Chips**: Pedersen DKG · GJKR 1999 · Feldman VSS · ristretto255

**Implements**: Feldman VSS `src/dkg/dkg.ts:32`, Hash-to-curve `src/dkg/group.ts:29`, Pedersen commitment `src/dkg/pedersen.ts:29`, ristretto255 `src/dkg/group.ts:13`, SHA-512 `src/dkg/testutil.ts:12`

**Attacks shown**: Discrete log `src/ui/threshold.ts:68`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/dkg/group.ts:47`, Shamir secret sharing `src/dkg/poly.ts:2`

**References**: EC point arithmetic, ECDSA, Ed25519, FROST, Schnorr, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-46416-6_47` — first seen README.md:104 (2×)
- `10.1007/3-540-46766-1_9` — first seen README.md:105 (2×)
- `10.1007/978-3-540-30598-9_19` — first seen README.md:109 (2×)
- `10.1007/s00145-006-0347-3` — first seen README.md:106 (2×)
- `10.1109/sfcs.1987.4` — first seen README.md:103 (2×)
- `CRYPTO ’91` — first seen README.md:105 (2×)
- `doi.org/10.1007/3-540-46416-6_47` — first seen README.md:104 (2×)
- `doi.org/10.1007/3-540-46766-1_9` — first seen README.md:105 (2×)
- `doi.org/10.1007/978-3-540-30598-9_19` — first seen README.md:109 (2×)
- `doi.org/10.1007/s00145-006-0347-3` — first seen README.md:106 (2×)
- `doi.org/10.1109/sfcs.1987.4` — first seen README.md:103 (2×)
- `eprint.iacr.org/2012/377` — first seen README.md:108 (2×)
- `eprint.iacr.org/2025/1946` — first seen README.md:111 (2×)
- `eprint.iacr.org/2026/042` — first seen README.md:107 (3×)
- `eprint.iacr.org/2026/2534` — first seen README.md:110 (2×)
- `EUROCRYPT ’91` — first seen README.md:104 (2×)
- `RFC 9380` — first seen src/dkg/group.ts:25 (1×)
- `RFC 9496` — first seen README.md:19 (6×)
- `rfc9496` — first seen README.md:88 (2×)

**README — What Can Go Wrong**:

```text
- **A malicious dealer** deals shares inconsistent with its commitments. Caught by the public complaint round; the same equation every honest party can run decides the outcome, so honesty is not a matter of trust. (Exhibit 1.)
- **A rushing adversary** biases the joint key by choosing which of its own dealers survive to `QUAL` after seeing all contributions. This is the real flaw in naive Pedersen DKG, and the reason GJKR exists. (Exhibit 3.)
- **Too many disqualifications** leave fewer than `t` honest dealers. The protocol **aborts with no key** rather than emitting a weak one.
- **Reconstructing the secret** onto one machine — which this demo does in Exhibit 2 as an X-ray — is exactly what threshold *use* protocols avoid; doing it in production would defeat the entire point.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (2 file(s)):

- `challenge-mutation-evidence.json` (12205 bytes)
- `scripts/challenge-mutations.mjs` (10673 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20566 bytes):

```markdown
**Joint-Feldman teaching ceremony · Gennaro–Jarecki–Krawczyk–Rabin (GJKR) bias model**

A dealerless distributed key generation you can run, break, and bias in the browser. `n` parties jointly produce one public key and a `t`-of-`n` secret sharing of the matching private key — with no trusted dealer, and with nobody ever holding the whole secret. Then you get to cheat as a dealer and watch the protocol catch you, and mount the specific attack GJKR wrote their paper to close.

**Live demo → https://systemslibrarian.github.io/crypto-lab-dkg-gate/**
```

Full README: https://github.com/systemslibrarian/crypto-lab-dkg-gate/blob/HEAD/README.md

---

## Garbled Gate

- **slug**: `crypto-lab-garbled-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-garbled-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-garbled-gate/
- **commit_sha**: `9c782cd926e853b1f3d5b0d91e30f3dbbab358dd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #7c8aff
- **MISSING FIELDS**: verification

**Name (H1)**: Garbled Gate  — _read from src/main.ts_

**Subtitle**: Yao's Garbled Circuits · secure two-party computation  — _read from src/main.ts_

**Description**: Trace one teaching composition from garbled AND gate to input-transfer transcript to comparator output, then test exactly how reused labels leak a hidden bit.  — _read from src/main.ts_

**Why it matters**: Formally analyzed garbled-circuit protocols can let mutually distrustful parties compute on private inputs without a trusted referee. This lab makes the mechanism and one misuse visible; its custom composition is not a production-secure instantiation.  — _read from src/main.ts_

**Card copy**: Trace a real AES-GCM teaching garbling flow, then write Python to recover Alice's hidden bit from reused output labels. The attack intentionally violates a one-time encoding; it does not break fresh garbling.

**Chips**: Garbled Circuits · Oblivious Transfer · Free XOR · Two-Party MPC

**Implements**: AES `src/yao.ts:236`, AES-GCM `src/yao.ts:240`, Ed25519 `src/yao.ts:1`, Garbled circuits `src/challenge/reuse-recovery.ts:16`, SHA-256 `src/yao.ts:255`

**Attacks shown**: _none derived_

**References**: Diffie-Hellman, ECDSA, FROST, Oblivious transfer, Paillier, Private information retrieval, Private set intersection, Schnorr, Shamir secret sharing, ristretto255

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-540-70583-3_40` — first seen README.md:59 (2×)
- `10.1007/978-3-662-46803-6_8` — first seen README.md:62 (2×)
- `10.1109/csf.2019.00013` — first seen README.md:61 (2×)
- `10.1109/sfcs.1982.38` — first seen README.md:56 (2×)
- `10.1145/2382196.2382279` — first seen README.md:58 (2×)
- `10.1145/2488608.2488678` — first seen README.md:63 (2×)
- `doi.org/10.1007/978-3-540-70583-3_40` — first seen README.md:59 (3×)
- `doi.org/10.1007/978-3-662-46803-6_8` — first seen README.md:62 (3×)
- `doi.org/10.1109/csf.2019.00013` — first seen README.md:61 (2×)
- `doi.org/10.1109/sfcs.1982.38` — first seen README.md:56 (2×)
- `doi.org/10.1145/2382196.2382279` — first seen README.md:58 (3×)
- `doi.org/10.1145/2488608.2488678` — first seen README.md:63 (2×)
- `ePrint 2004/175` — first seen README.md:57 (3×)
- `ePrint 2015/267` — first seen README.md:60 (2×)
- `eprint.iacr.org/2004/175` — first seen README.md:57 (3×)
- `eprint.iacr.org/2015/267` — first seen README.md:60 (3×)
- `EUROCRYPT 2015` — first seen src/main.ts:529 (1×)

**README — What Can Go Wrong**:

```text
- **Reusing this one-time garbled encoding.** The live attack shows that evaluating its AND gate under both evaluator labels leaks the garbler's input. This does not claim that specialized reusable-garbling constructions are impossible.
- **Semi-honest assumption broken.** A malicious garbler can garble the wrong function or feed inconsistent labels; defending against this needs cut-and-choose or authenticated garbling, with real overhead.
- **Weak or broken Oblivious Transfer.** OT is what should stop the evaluator from learning both input labels. This lab's raw ed25519-group trace omits the prime-order handling a production instantiation needs, and the corrected Chou–Orlandi ePrint withdraws the proceedings version's UC-security claim.
- **Selective-failure attacks.** If the garbler can make evaluation succeed or fail depending on the evaluator's private input, the abort itself leaks a bit — a known pitfall that careful protocol design must close.
- **Insufficient wire-label entropy / encryption misuse.** Predictable labels or reused AES keys/nonces in the gate encryption can let an evaluator decrypt rows it should not, collapsing the security of point-and-permute.
```

**Claims tested** (e2e/claims.spec.ts, 23 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:58
    - :58 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:69
    - :69 `toBeEnabled` expected `{ timeout: 30000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:70
    - :70 `toContainText` expected `'Evaluating: 0 /'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:78
    - :78 `toContainText` expected `'Gate ${i}/${gateCount}'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:109
    - :109 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:112
    - :112 `toEqual` expected `[]` _(expression)_
- `all six exhibits plus the honest-implementation notes render` — e2e/claims.spec.ts:117
    - :119 `toBeVisible` expected _no expected value_ _(none)_
    - :121 `toBeVisible` expected _no expected value_ _(none)_
    - :122 `toBeVisible` expected _no expected value_ _(none)_
    - :125 `toEqual` expected `['#ex1', '#ex2', '#ex3', '#ex4', '#ex5', '#ex6', '#challenge']` _(expression)_
    - :126 `expect` expected _no expected value_ _(none)_
    - :129 `toContainText` expected `'Cofactor 8'` _(literal)_
    - :130 `toContainText` expected `'semi-honest'` _(literal)_
    - :131 `toContainText` expected `'Free XOR'` _(literal)_
- `Exhibit 1: the verdict matches the quantised inputs the page reports` — e2e/claims.spec.ts:136
    - :148 `toHaveCount` expected `0` _(literal)_
    - :149 `toHaveText` expected `'$${alice}M'` _(expression)_
    - :150 `toHaveText` expected `'$${bob}M'` _(expression)_
    - :154 `toContainText` expected `'Alice ${alice} →'` _(expression)_
    - :155 `toContainText` expected `'Bob ${bob} →'` _(expression)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :165 `expect` expected _no expected value_ _(none)_
    - :166 `expect` expected _no expected value_ _(none)_
    - :167 `expect` expected _no expected value_ _(none)_
    - :168 `toHaveText` expected `expectedVerdict(a3, b3)` _(expression)_
- `Exhibit 2: point-and-permute opens exactly the slot the colour bits name, for all four inputs` — e2e/claims.spec.ts:174
    - :180 `toHaveCount` expected `4` _(literal)_
    - :183 `toEqual` expected `['slot 0', 'slot 1', 'slot 2', 'slot 3']` _(expression)_
    - :196 `toContainText` expected `'A${a}'` _(expression)_
    - :197 `toContainText` expected `'B${b}'` _(expression)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :204 `toBe` expected `(c0 << 1) | c1` _(expression)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :209 `toBe` expected `a & b` _(expression)_
    - :213 `toHaveCount` expected `1` _(literal)_
    - :214 `toHaveText` expected `'slot ${slot}'` _(expression)_
    - :215 `toHaveText` expected `'${c0}${c1}'` _(expression)_
    - :216 `toContainText` expected `'colour bits match → Bob opens this one'` _(literal)_
    - :217 `toHaveCount` expected `3` _(literal)_
- `Exhibit 2: before the mapping is revealed the output label stays opaque` — e2e/claims.spec.ts:221
    - :228 `toContainText` expected `'opaque'` _(literal)_
    - :229 `toContainText` expected `"Bob can't read the bit yet"` _(literal)_
    - :230 `toMatch` expected `/output bit \d/` _(regex)_
    - :232 `toHaveCount` expected `0` _(literal)_
    - :236 `toContainText` expected `'output bit 1'` _(literal)_
    - :237 `toHaveCount` expected `1` _(literal)_
- `Exhibit 2 failure path: trial-decrypting all four rows rejects three of them, and says why` — e2e/claims.spec.ts:240
    - :251 `toBeVisible` expected _no expected value_ _(none)_
    - :253 `toHaveCount` expected `4` _(literal)_
    - :254 `toHaveCount` expected `1` _(literal)_
    - :255 `toHaveCount` expected `3` _(literal)_
    - :256 `toContainText` expected `'opens ✓'` _(literal)_
    - :258 `toContainText` expected `'GCM rejects ✗'` _(literal)_
    - :262 `toBe` expected `true` _(expression)_
    - :265 `toHaveCount` expected `3` _(literal)_
    - :267 `toContainText` expected `'wrong key — GCM rejects'` _(literal)_
    - :269 `toHaveCount` expected `1` _(literal)_
    - :270 `toContainText` expected `'GCM tag verified → opens'` _(literal)_
    - :271 `toContainText` expected `'exactly one authenticates'` _(literal)_
- `Exhibit 2: re-garbling mints fresh labels and re-locks every row` — e2e/claims.spec.ts:274
    - :280 `toHaveCount` expected `1` _(literal)_
    - :283 `toHaveCount` expected `0` _(literal)_
    - :284 `toHaveCount` expected `4` _(literal)_
    - :285 `toContainText` expected `'Garbled.'` _(literal)_
    - :287 `toHaveLength` expected `6` _(literal)_
    - :288 `toEqual` expected `firstLabels` _(expression)_
- `Exhibit 3: exactly one OT box opens; the other says why it stays sealed` — e2e/claims.spec.ts:293
    - :301 `toHaveClass` expected `/ot-box-open/` _(regex)_
    - :302 `toHaveClass` expected `/ot-box-open/` _(regex)_
    - :303 `toHaveCount` expected `1` _(literal)_
    - :304 `toContainText` expected `"stays sealed — Bob can't derive this key"` _(literal)_
    - :308 `toContainText` expected `'folds in his choice ${choice}'` _(expression)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :312 `toBe` expected `choice` _(expression)_
    - :313 `toContainText` expected `recovered![2]` _(expression)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `expect` expected _no expected value_ _(none)_
- `Exhibit 4: the meter, the checklist and the efficiency line agree with each other` — e2e/claims.spec.ts:321
    - :334 `toBe` expected `gates` _(expression)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :339 `expect` expected _no expected value_ _(none)_
    - :340 `toBe` expected `0` _(literal)_
    - :343 `toBe` expected `Math.round(xor * 4 * avgRow)` _(expression)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :350 `expect` expected _no expected value_ _(none)_
    - :351 `toBe` expected `5` _(literal)_
    - :352 `toBe` expected `3` _(literal)_
    - :353 `toBe` expected `ots` _(expression)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :355 `expect` expected _no expected value_ _(none)_
    - :359 `expect` expected _no expected value_ _(none)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :361 `expect` expected _no expected value_ _(none)_
- `Exhibit 4: the verdict matches the output bits the circuit itself computed` — e2e/claims.spec.ts:364
    - :378 `expect` expected _no expected value_ _(none)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :380 `toBe` expected `alice > bob ? '1' : '0'` _(expression)_
    - :381 `toBe` expected `alice === bob ? '1' : '0'` _(expression)_
    - :385 `toHaveText` expected `verdictFromWires` _(expression)_
    - :386 `toHaveText` expected `expectedVerdict(alice, bob)` _(expression)_
    - :388 `toContainText` expected `'Alice never saw Bob's ${bob}'` _(expression)_
    - :389 `toContainText` expected `'Bob never saw Alice's ${alice}'` _(expression)_
    - :390 `toContainText` expected `'Evaluated all ${gates} gates'` _(expression)_
- `Exhibit 4: the verdict stays hidden until the final gate` — e2e/claims.spec.ts:395
    - :401 `toContainText` expected `'Evaluation in progress'` _(literal)_
    - :402 `toHaveCount` expected `0` _(literal)_
    - :403 `toBeDisabled` expected _no expected value_ _(none)_
    - :407 `toContainText` expected `'Gate ${i}/${gates}'` _(expression)_
    - :408 `toHaveCount` expected `0` _(literal)_
    - :410 `toHaveAttribute` expected _no expected value_ _(none)_
    - :415 `toBeEnabled` expected _no expected value_ _(none)_
    - :417 `toHaveText` expected `'Alice is richer'` _(literal)_
    - :418 `toBeDisabled` expected _no expected value_ _(none)_
- `Exhibit 4: every gate narrates its own logic, and the free/garbled split matches the meter` — e2e/claims.spec.ts:421
    - :433 `toHaveLength` expected `gates` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :441 `toBe` expected `gates` _(expression)_
    - :445 `expect` expected _no expected value_ _(none)_
    - :447 `toBe` expected `type` _(expression)_
    - :450 `toBe` expected `expectedOut` _(expression)_
    - :454 `expect` expected _no expected value_ _(none)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :460 `expect` expected _no expected value_ _(none)_
    - :462 `expect` expected _no expected value_ _(none)_
    - :463 `expect` expected _no expected value_ _(none)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :474 `toBe` expected `bit` _(expression)_
    - :480 `toBe` expected `xor` _(expression)_
    - :481 `toBe` expected `andOr` _(expression)_
    - :482 `toBe` expected `gates` _(expression)_
    - :487 `toBe` expected `bit` _(expression)_
- `Exhibit 4: auto-play runs to the end and hands the live region back` — e2e/claims.spec.ts:491
    - :497 `toHaveText` expected `'Pause'` _(literal)_
    - :499 `toHaveAttribute` expected `'aria-live', 'off'` _(expression)_
    - :501 `toHaveText` expected `'Bob is richer', { timeout: 60000 }` _(expression)_
    - :502 `toContainText` expected `'Gate ${gates}/${gates}'` _(expression)_
    - :503 `toHaveText` expected `'Auto-play', { timeout: 10000 }` _(expression)_
    - :504 `toHaveAttribute` expected `'aria-live', 'polite'` _(expression)_
    - :505 `toBeDisabled` expected _no expected value_ _(none)_
- `Exhibit 4: Back, arrow keys and Reset walk the evaluation backwards` — e2e/claims.spec.ts:508
    - :515 `toContainText` expected `'Gate 2/${gates}'` _(expression)_
    - :517 `toContainText` expected `'Gate 1/${gates}'` _(expression)_
    - :522 `toContainText` expected `'Gate 2/${gates}'` _(expression)_
    - :525 `toContainText` expected `'No gates evaluated yet'` _(literal)_
    - :526 `toBeDisabled` expected _no expected value_ _(none)_
    - :527 `toHaveCount` expected `0` _(literal)_
    - :531 `toHaveCount` expected `1` _(literal)_
    - :533 `toContainText` expected `'No gates evaluated yet'` _(literal)_
    - :534 `toContainText` expected `'Evaluating: 0 / ${gates} gates'` _(expression)_
    - :535 `toContainText` expected `'Evaluation in progress'` _(literal)_
    - :536 `toHaveCount` expected `0` _(literal)_
- `Exhibit 5: reusing one gate leaks Alice’s bit, and the reasoning matches the labels` — e2e/claims.spec.ts:541
    - :550 `toHaveCount` expected `1` _(literal)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :564 `toHaveLength` expected `2` _(literal)_
    - :565 `toBe` expected `slots[1][0]` _(expression)_
    - :569 `toBe` expected `true` _(expression)_
    - :570 `toBe` expected `slots[0][1] === slots[1][1]` _(expression)_
    - :572 `toHaveText` expected `'a = ${identical ? 0 : 1}'` _(expression)_
    - :573 `toBe` expected `aliceBit` _(expression)_
    - :574 `toContainText` expected `'correct ✓'` _(literal)_
    - :575 `expect` expected _no expected value_ _(none)_
    - :576 `expect` expected _no expected value_ _(none)_
- `the self-check quizzes explain wrong answers and mark the right one` — e2e/claims.spec.ts:582
    - :587 `toHaveCount` expected `3` _(literal)_
    - :589 `expect` expected _no expected value_ _(none)_
    - :595 `toContainText` expected `chosenWrong ? 'Not quite.' : 'Correct.'` _(expression)_
    - :597 `toHaveCount` expected `1` _(literal)_
    - :598 `toHaveCount` expected `chosenWrong ? 1 : 0` _(expression)_
    - :600 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence-challenge.json` (6164 bytes)
- `scripts/check-challenge-mutations.mjs` (11018 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14049 bytes):

```markdown
## What It Is

Garbled Gate visualizes the components of Yao-style garbled-circuit protocols: random wire labels, encrypted truth-table rows, evaluator input transfer, local circuit evaluation, and output decoding. The canonical motivating application is Yao's Millionaire's Problem: compare values without revealing the values themselves. This repository is a teaching composition, not a production MPC library or a proved instantiation of the formal schemes it cites.
```

Full README: https://github.com/systemslibrarian/crypto-lab-garbled-gate/blob/HEAD/README.md

---

## Silent Tally

- **slug**: `crypto-lab-silent-tally`
- **repo**: https://github.com/systemslibrarian/crypto-lab-silent-tally
- **live**: https://systemslibrarian.github.io/crypto-lab-silent-tally/
- **commit_sha**: `2ea18a9f146393444fbadc99692d1ba974ad3c16` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: var(--color-indigo-300)
- **MISSING FIELDS**: verification

**Name (H1)**: Silent Tally  — _read from index.html_

**Subtitle**: Secure MPC · Shamir Secret Sharing · t=3-of-5 threshold  — _read from index.html_

**Description**: Five hospitals split each enrollment count into Shamir shares, add the shares locally, and reconstruct the designated trial total without reconstructing any individual count. This classroom view shows all five inputs so you can audit the arithmetic.  — _read from index.html_

**Why it matters**: Institutions must pool sensitive data — patient counts, salaries, votes — without a trusted raw-input aggregator. Under the stated party and channel assumptions, additively-homomorphic secret sharing reveals no additional information beyond each party's own view and the designated sum. The sum and outside knowledge can still imply facts about an input.  — _read from index.html_

**Card copy**: Five hospitals compute a combined enrollment total without revealing any individual counts, demonstrating additive-homomorphic MPC in the browser.

**Chips**: Shamir SSS · GF(2⁶¹−1) · Lagrange Interpolation · Additive Homomorphism

**Implements**: Shamir secret sharing `src/lib.rs:123`

**Attacks shown**: Brute force `src-ts/exhibits/exhibit6.ts:274`

**References**: Ed25519, ElGamal, FROST, Feldman VSS, Paillier, Pedersen commitment

**Standards body**: _none_

**Implementation**: Rust/WASM

**Spec citations, exactly as written**:

- `10.1007/3-540-45539-6_22` — first seen README.md:302 (2×)
- `10.1007/3-540-47721-7_20` — first seen README.md:303 (2×)
- `10.1109/SFCS.1987.4` — first seen README.md:304 (2×)
- `10.1145/3548606.3560557` — first seen README.md:306 (2×)
- `10.1145/359168.359176` — first seen README.md:299 (2×)
- `10.1145/62212.62213` — first seen README.md:300 (2×)
- `10.1145/62212.62214` — first seen README.md:301 (2×)
- `10.56553/popets-2023-0009` — first seen README.md:305 (2×)
- `CRYPTO ’86` — first seen README.md:303 (2×)
- `doi.org/10.1007/3-540-45539-6_22` — first seen README.md:302 (2×)
- `doi.org/10.1007/3-540-47721-7_20` — first seen README.md:303 (2×)
- `doi.org/10.1109/SFCS.1987.4` — first seen README.md:304 (2×)
- `doi.org/10.1145/3548606.3560557` — first seen README.md:306 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:211 (4×)
- `doi.org/10.1145/62212.62213` — first seen README.md:271 (3×)
- `doi.org/10.1145/62212.62214` — first seen README.md:301 (2×)
- `doi.org/10.56553/popets-2023-0009` — first seen README.md:305 (2×)
- `EUROCRYPT 2000` — first seen README.md:302 (2×)
- `RFC 9591` — first seen README.md:209 (1×)
- `rfc9591` — first seen README.md:209 (1×)

**README — What Can Go Wrong**:

```text
- Collusion of $t$ or more parties reconstructs any secret — the threshold is only
  as strong as the assumption that fewer than $t$ participants cooperate.
- The privacy guarantee is information-theoretic only for the sharing model; this
  demo simulates all five parties in one browser tab and implements no secure
  channels, authentication, or malicious-party defenses.
- It assumes semi-honest parties — a malicious participant can submit inconsistent
  or out-of-range shares to corrupt the tally undetected, since there is no
  verifiable secret sharing here.
- Weak randomness breaks privacy — polynomial coefficients must come from a CSPRNG
  (`getrandom`), never `Math.random`, or the shares can leak the secret.
- Field-range limits — all arithmetic is mod $p = 2^{61}-1$; inputs or totals that
  exceed the field wrap around, so values must stay within range.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:64
    - :64 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:84
    - :84 `toHaveCount` expected `0` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:90
    - :90 `toHaveText` expected `'Exhibit 2 of 6'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:99
    - :99 `toHaveText` expected `'Exhibit ${n} of 6'` _(expression)_
- `navigation: the walkthrough is gated on locking every input, and ends at exhibit 6` — e2e/claims.spec.ts:121
    - :124 `toHaveText` expected `'Exhibit 1 of 6'` _(literal)_
    - :125 `toBeDisabled` expected _no expected value_ _(none)_
    - :126 `toBeEnabled` expected _no expected value_ _(none)_
    - :129 `toHaveAttribute` expected `'aria-current', 'true'` _(expression)_
    - :130 `toBeEnabled` expected _no expected value_ _(none)_
    - :131 `toBeDisabled` expected _no expected value_ _(none)_
    - :134 `toHaveAttribute` expected `'href', '#main-content'` _(expression)_
    - :135 `toHaveAttribute` expected `'tabindex', '-1'` _(expression)_
    - :138 `expect` expected _no expected value_ _(none)_
    - :141 `toHaveText` expected `'Exhibit 2 of 6'` _(literal)_
    - :142 `toBeEnabled` expected _no expected value_ _(none)_
    - :144 `toBeDisabled` expected _no expected value_ _(none)_
    - :145 `expect` expected _no expected value_ _(none)_
    - :146 `expect` expected _no expected value_ _(none)_
    - :149 `toBe` expected `2` _(literal)_
    - :153 `expect` expected _no expected value_ _(none)_
    - :154 `toBeDisabled` expected `{ timeout: 1000 }` _(expression)_
    - :155 `toBeDisabled` expected _no expected value_ _(none)_
    - :156 `toHaveText` expected `'✓ Locked In'` _(literal)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :160 `expect` expected _no expected value_ _(none)_
    - :163 `expect` expected _no expected value_ _(none)_
    - :164 `toBeEnabled` expected _no expected value_ _(none)_
    - :165 `toBeEnabled` expected _no expected value_ _(none)_
    - :166 `toHaveAttribute` expected `'aria-current', 'true'` _(expression)_
    - :169 `expect` expected _no expected value_ _(none)_
    - :170 `expect` expected _no expected value_ _(none)_
    - :175 `toHaveText` expected `'Exhibit 4 of 6'` _(literal)_
    - :176 `toHaveAttribute` expected `'aria-current', 'true'` _(expression)_
    - :177 `toHaveAttribute` expected `'aria-current'` _(literal)_
    - :178 `toHaveCount` expected `N_PARTIES` _(expression)_
    - :180 `toHaveText` expected `'Exhibit 2 of 6'` _(literal)_
    - :185 `toHaveText` expected `'Exhibit ${n} of 6'` _(expression)_
    - :187 `toBeDisabled` expected _no expected value_ _(none)_
    - :189 `toBe` expected `6` _(literal)_
    - :192 `toHaveText` expected `'Exhibit 5 of 6'` _(literal)_
- `exhibit 2: an out-of-range enrollment is refused, named, and cannot be locked` — e2e/claims.spec.ts:195
    - :199 `toHaveText` expected `'Exhibit 2 of 6'` _(literal)_
    - :203 `toBeVisible` expected _no expected value_ _(none)_
    - :204 `toBe` expected `'Enter an integer between 1 and 9,999'` _(literal)_
    - :207 `toBe` expected _no expected value_ _(none)_
    - :211 `toBeEnabled` expected _no expected value_ _(none)_
    - :212 `toHaveText` expected `'Lock In'` _(literal)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :214 `toBeDisabled` expected _no expected value_ _(none)_
    - :219 `toBeHidden` expected _no expected value_ _(none)_
    - :221 `toBeDisabled` expected _no expected value_ _(none)_
    - :222 `expect` expected _no expected value_ _(none)_
- `exhibit 2: an invalid draft survives another lock and navigation until the hospital corrects it` — e2e/claims.spec.ts:225
    - :230 `toHaveValue` expected `'10000'` _(literal)_
    - :231 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :232 `toBeVisible` expected _no expected value_ _(none)_
    - :235 `toHaveValue` expected `'10000'` _(literal)_
    - :236 `toBeVisible` expected _no expected value_ _(none)_
    - :238 `toHaveAttribute` expected `'aria-invalid', 'false'` _(expression)_
    - :240 `toBeDisabled` expected _no expected value_ _(none)_
    - :241 `toHaveValue` expected `'123'` _(literal)_
- `exhibit 3: the drawable toy sharing really is f(x) = 8 + 2x + x² over GF(97)` — e2e/claims.spec.ts:248
    - :254 `expect` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :268 `toEqual` expected `expected` _(expression)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :274 `expect` expected _no expected value_ _(none)_
- `exhibit 4: the 5×5 matrix is complete and its diagonal is the self-held share` — e2e/claims.spec.ts:277
    - :283 `toHaveCount` expected `N_PARTIES` _(expression)_
    - :285 `toHaveLength` expected `N_PARTIES` _(expression)_
    - :286 `toHaveLength` expected `N_PARTIES` _(expression)_
    - :290 `toBe` expected `true` _(expression)_
    - :291 `toBe` expected `N_PARTIES * N_PARTIES` _(expression)_
    - :301 `toEqual` expected `[0, 1, 2, 3, 4]` _(expression)_
    - :304 `expect` expected _no expected value_ _(none)_
- `exhibit 4: focused matrix keeps arrow keys for horizontal scrolling` — e2e/claims.spec.ts:307
    - :313 `expect` expected _no expected value_ _(none)_
    - :314 `toBe` expected `true` _(expression)_
    - :318 `toHaveText` expected `'Exhibit 4 of 6'` _(literal)_
- `exhibit 5: each local sum is the share-matrix column it claims to sum` — e2e/claims.spec.ts:326
    - :330 `toHaveText` expected `'Exhibit 5 of 6'` _(literal)_
    - :337 `toHaveLength` expected `N_PARTIES` _(expression)_
    - :340 `toBe` expected `true` _(expression)_
    - :344 `toHaveLength` expected `N_PARTIES` _(expression)_
    - :346 `toEqual` expected `matrix.map((row) => row[j]!)` _(expression)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :357 `toBe` expected `N_PARTIES` _(expression)_
    - :362 `toHaveAttribute` expected _no expected value_ _(none)_
    - :366 `toHaveCount` expected `1` _(literal)_
    - :370 `expect` expected _no expected value_ _(none)_
    - :373 `toBe` expected `'f${sender}(${party})'` _(expression)_
    - :374 `toBe` expected _no expected value_ _(none)_
    - :378 `toBe` expected `'T${party} (mod p)'` _(expression)_
    - :379 `toBe` expected `headline[party - 1]` _(expression)_
    - :381 `expect` expected _no expected value_ _(none)_
- `exhibit 5: the reconstructed total is the enrollments actually entered, from any 3 parties` — e2e/claims.spec.ts:387
    - :396 `expect` expected _no expected value_ _(none)_
    - :397 `toBe` expected `expectedTotal` _(expression)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :405 `toEqual` expected `counts` _(expression)_
    - :406 `toBe` expected `expectedTotal` _(expression)_
    - :407 `toBe` expected `expectedTotal` _(expression)_
    - :408 `expect` expected _no expected value_ _(none)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :413 `expect` expected _no expected value_ _(none)_
    - :415 `toBe` expected `expectedTotal` _(expression)_
    - :434 `expect` expected _no expected value_ _(none)_
    - :437 `expect` expected _no expected value_ _(none)_
    - :438 `toBe` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
- `exhibit 5: fewer than three local sums leaves the total undetermined, and says why` — e2e/claims.spec.ts:445
    - :459 `expect` expected _no expected value_ _(none)_
    - :460 `expect` expected _no expected value_ _(none)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :465 `expect` expected _no expected value_ _(none)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :471 `expect` expected _no expected value_ _(none)_
    - :472 `expect` expected _no expected value_ _(none)_
    - :473 `expect` expected _no expected value_ _(none)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :479 `expect` expected _no expected value_ _(none)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :516 `toBe` expected `true` _(expression)_
- `exhibit 6: the coalition crosses from candidates to reconstruction at the threshold` — e2e/claims.spec.ts:522
    - :530 `toHaveText` expected `'Exhibit 6 of 6'` _(literal)_
    - :532 `expect` expected _no expected value_ _(none)_
    - :535 `toHaveCount` expected `0` _(literal)_
    - :539 `toHaveCount` expected `size` _(expression)_
    - :542 `toEqual` expected `[...Array(size)].map((_, i) => i + 1)` _(expression)_
    - :544 `toBe` expected `size + 1` _(expression)_
    - :545 `toBe` expected `counts[attack.victim - 1]` _(expression)_
    - :547 `toEqual` expected _no expected value_ _(none)_
    - :554 `toBe` expected `true` _(expression)_
    - :555 `toBe` expected `attack.realCount` _(expression)_
    - :556 `expect` expected _no expected value_ _(none)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :564 `toBe` expected `false` _(expression)_
    - :566 `expect` expected _no expected value_ _(none)_
    - :567 `expect` expected _no expected value_ _(none)_
    - :568 `expect` expected _no expected value_ _(none)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :570 `expect` expected _no expected value_ _(none)_
    - :578 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :579 `toContainText` expected `'The victim'` _(literal)_
    - :581 `toHaveCount` expected `4` _(literal)_
    - :582 `toBe` expected `5` _(literal)_
    - :588 `toEqual` expected `[1, 2]` _(expression)_
    - :589 `toBe` expected `false` _(expression)_
    - :591 `expect` expected _no expected value_ _(none)_
    - :592 `expect` expected _no expected value_ _(none)_
    - :593 `expect` expected _no expected value_ _(none)_
- `exhibit 6: the coalition never sees a defaulted count — edited inputs flow through` — e2e/claims.spec.ts:596
    - :602 `toEqual` expected `DEFAULT_COUNTS` _(expression)_
    - :616 `toBe` expected `victim` _(expression)_
    - :617 `toBe` expected `counts[victim - 1]` _(expression)_
    - :618 `toBe` expected `true` _(expression)_
    - :619 `toBe` expected `counts[victim - 1]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15691 bytes)
- `scripts/challenge-mutations.mjs` (10431 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23256 bytes):

```markdown
## What It Is

silent-tally is a browser demo of **Multi-Party Computation (MPC)** for secure
summation, built on **Shamir Secret Sharing**, **GF(p) arithmetic** over the
Mersenne prime $p = 2^{61}-1$, **additive homomorphism**, and **Lagrange
interpolation**.

It solves a concrete problem: computing a combined clinical-trial enrollment
total across five hospitals by exchanging shares of their counts. The classroom
view shows all five inputs on one screen. Locking an input confirms the value
used in the tally. In the protocol, each hospital keeps its input on its own device.
The protocol is threshold MPC with $t = 3,\ n = 5$ — fewer than three shares
cannot reconstruct a secret. The privacy guarantee demonstrated here is
**information-theoretic** for the underlying sharing model: with fewer than $t$
shares and independently uniform polynomial coefficients, the observed shares
have the same likelihood for every eligible candidate secret. They therefore
leave the attacker's prior distribution unchanged; this is not a claim that the
prior itself is uniform.

Below the exhibits, a Python **Challenge** lets you write the coalition attack of
Exhibit 6 yourself: your program recruits three hospitals, puts their shares of a
victim's polynomial together and returns the victim's count, and the page measures
how often it wins over fresh games.
```

Full README: https://github.com/systemslibrarian/crypto-lab-silent-tally/blob/HEAD/README.md

---

## Shamir Gate

- **slug**: `crypto-lab-shamir-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-shamir-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-shamir-gate/
- **commit_sha**: `c7c820c17c0c1a2ccc7dba1462dcda53ded7bf8b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: var(--cyan)
- **MISSING FIELDS**: verification

**Name (H1)**: Shamir Gate  — _read from demos/shamir-gate/src/main.ts_

**Subtitle**: Shamir's Secret Sharing · t-of-n · GF(p) · Lagrange  — _read from demos/shamir-gate/src/main.ts_

**Description**: Split a secret into n shares as points on a polynomial of degree at most t−1 over GF(p), then watch t of them reconstruct it via Lagrange interpolation while fewer stay locked.  — _read from demos/shamir-gate/src/main.ts_

**Why it matters**: Any t valid, available shares can recover the secret, so a t-of-n split tolerates n−t missing shares. Below threshold, the shares add no information once the field is fixed. The Gate chooses a public prime based on the entered value, so the prime reveals its encoded size range.  — _read from demos/shamir-gate/src/main.ts_

**Card copy**: Split a secret into shares and rebuild it from any group of the required size. See the polynomial interpolation that makes it work.

**Chips**: Shamir SSS · Lagrange Interpolation · GF(p)

**Implements**: AES `demos/shamir-gate/src/crypto.ts:55`, AES-GCM `demos/shamir-gate/src/crypto.ts:72`, Shamir secret sharing `demos/shamir-gate/index.html:118`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `demos/shamir-gate/src/math.ts:83`, ElGamal `demos/shamir-gate/src/math.ts:83`

**References**: DES, Ed25519, FROST, Feldman VSS, Fiat-Shamir, ML-DSA, Pedersen commitment, RC4, RSA, Schnorr

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_20` — first seen README.md:78 (2×)
- `10.1007/BFb0053419` — first seen README.md:83 (2×)
- `10.1109/SFCS.1987.4` — first seen README.md:79 (2×)
- `10.1145/358746.358762` — first seen README.md:80 (2×)
- `10.1145/359168.359176` — first seen README.md:77 (2×)
- `10.17487/RFC9591` — first seen README.md:82 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:81 (2×)
- `CRYPTO ’86` — first seen README.md:78 (2×)
- `doi.org/10.1007/3-540-47721-7_20` — first seen README.md:78 (2×)
- `doi.org/10.1007/BFb0053419` — first seen README.md:83 (3×)
- `doi.org/10.1109/SFCS.1987.4` — first seen README.md:79 (2×)
- `doi.org/10.1145/358746.358762` — first seen README.md:80 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:77 (3×)
- `doi.org/10.17487/RFC9591` — first seen README.md:82 (4×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:81 (2×)
- `EUROCRYPT ’94` — first seen README.md:83 (2×)
- `EUROCRYPT 1994` — first seen demos/shamir-gate/src/visual-ui.ts:413 (1×)
- `FIPS 197` — first seen demos/shamir-gate/src/main.ts:1526 (1×)
- `NIST SP 800-38D` — first seen README.md:81 (3×)
- `RFC 9591` — first seen README.md:82 (9×)

**Stated limitations (page)**:

- _(disclaimer, demos/shamir-gate/src/main.ts)_ Not a custody product. This demo implements the math of Shamir Secret Sharing and uses real browser cryptography for AES-GCM. It is not a complete key-custody system. Production systems also need authenticated share formats, identity, audit logs, secure storage, key ceremonies, backups, verifiable shares (VSS), and incident procedures.
- _(limitation, demos/shamir-gate/src/visual-ui.ts)_ Bounded teaching model. This is binary 2-of-2 visual secret sharing, not general k-of-n, grayscale, color, or progressive visual cryptography. It provides confidentiality for one correctly generated share under fresh per-pixel masks, but no authenticity. It assumes exact alignment and does not model printing, opacity, scaling, rotation, dot gain, display gamma, or registration error. The two shares together reveal the image by design. The browser retains the source and both shares, so it is not an operational share-distribution system.

**README — What Can Go Wrong**:

```text
- **Duplicate or reused share coordinates** — every share must sit at a distinct, non-zero evaluation point `x`; reusing an `x` (or leaking the secret's point `x=0`) breaks reconstruction or the secret outright.
- **Wrong field** — a non-prime modulus, or a field smaller than the secret, voids the information-theoretic guarantee; arithmetic must be exact over GF(p), never floating point.
- **No verifiability in plain Shamir** — a malicious dealer can hand out inconsistent shares and a shareholder can submit a forged one, with no way for honest parties to detect it. That is exactly what Verifiable Secret Sharing (Feldman/Pedersen VSS) adds.
- **The reconstruction point is a single point of compromise** — the full secret briefly exists in one place when shares are combined; that host/moment must be protected.
- **Weak coefficient randomness** — the polynomial's non-constant coefficients must be uniformly random in the field; predictable coefficients leak information about the secret.
- **Visual-mask reuse or misalignment** — reusing one four-subpixel mask leaks
  cross-pixel relations, while real transparencies also require exact physical
  registration. The browser model provides confidentiality, not authenticity
  or a model of printing and optical channels.
```

**Claims tested** (demos/shamir-gate/e2e/claims.spec.ts, 18 test(s)):

- `(assertions outside a test block)` — demos/shamir-gate/e2e/claims.spec.ts:29
    - :29 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — demos/shamir-gate/e2e/claims.spec.ts:87
    - :87 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — demos/shamir-gate/e2e/claims.spec.ts:99
    - :99 `toHaveLength` expected `3` _(literal)_
- `(assertions outside a test block)` — demos/shamir-gate/e2e/claims.spec.ts:108
    - :108 `toBe` expected `'${digits}x'` _(expression)_
- `(assertions outside a test block)` — demos/shamir-gate/e2e/claims.spec.ts:109
    - :109 `toBe` expected `'${digits}x^${i}'` _(expression)_
- `gate: the published polynomial passes through the shares it listed, and t of them recover the secret` — demos/shamir-gate/e2e/claims.spec.ts:128
    - :134 `toBeVisible` expected _no expected value_ _(none)_
    - :145 `toBe` expected `t - 1` _(expression)_
    - :146 `toHaveLength` expected `t` _(expression)_
    - :149 `toBe` expected `secret` _(expression)_
    - :150 `expect` expected _no expected value_ _(none)_
    - :153 `toBe` expected `actualDegree` _(expression)_
    - :158 `toHaveLength` expected `n` _(expression)_
    - :161 `toBe` expected `p` _(expression)_
    - :162 `toBe` expected `BigInt(i + 1)` _(expression)_
    - :163 `toBe` expected `evalPoly(coeffs, s.x, p)` _(expression)_
    - :167 `toBe` expected `secret` _(expression)_
    - :168 `toBe` expected `secret` _(expression)_
    - :173 `toHaveClass` expected `/success/` _(regex)_
    - :174 `toBe` expected _no expected value_ _(none)_
    - :179 `toHaveText` expected `'🔓 UNLOCKED'` _(literal)_
    - :180 `toHaveClass` expected `/unlocked/` _(regex)_
    - :181 `toBe` expected `'Shares collected: ${t} / ${t} needed'` _(expression)_
    - :182 `toHaveAttribute` expected `'aria-label', 'Vault unlocked'` _(expression)_
    - :183 `toHaveCount` expected `n` _(expression)_
    - :184 `toHaveCount` expected `t` _(expression)_
- `gate: below the threshold the page prints a possible secret even when it equals the generated secret` — demos/shamir-gate/e2e/claims.spec.ts:187
    - :197 `toBeVisible` expected _no expected value_ _(none)_
    - :209 `toHaveClass` expected `/error/` _(regex)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :218 `toBe` expected `lagrangeAt0(subset, subset[0]!.p)` _(expression)_
    - :219 `toBe` expected `secret` _(expression)_
    - :222 `toHaveText` expected `'🔒 LOCKED'` _(literal)_
    - :223 `toBe` expected `'Shares collected: ${t - 1} / ${t} needed'` _(expression)_
    - :224 `toHaveAttribute` expected _no expected value_ _(none)_
    - :228 `toHaveCount` expected `t - 1` _(expression)_
- `gate: draft settings preserve the issued quorum and a recovered result reflows at 320 px` — demos/shamir-gate/e2e/claims.spec.ts:231
    - :237 `toHaveText` expected `'Issued split: 3 of 5 shares.'` _(literal)_
    - :240 `toHaveText` expected `'4'` _(literal)_
    - :241 `toHaveText` expected `'Issued split: 3 of 5 shares.'` _(literal)_
    - :242 `toHaveText` expected `'Shares collected: 0 / 3 needed'` _(literal)_
    - :245 `toContainText` expected `secret` _(expression)_
    - :246 `toHaveText` expected `'Shares collected: 3 / 3 needed'` _(literal)_
    - :247 `toBe` expected `320` _(literal)_
    - :249 `toHaveText` expected `'Issued split: 4 of 5 shares.'` _(literal)_
    - :250 `expect` expected _no expected value_ _(none)_
- `a new split retires the previous result and old shares cannot unlock it` — demos/shamir-gate/e2e/claims.spec.ts:253
    - :258 `toContainText` expected `'Secret as integer: ' + secret.charCodeAt(0)` _(expression)_
    - :267 `toContainText` expected `'UNLOCKED'` _(literal)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :271 `toContainText` expected `'do not all match the current split'` _(literal)_
    - :272 `toHaveText` expected `'🔒 LOCKED'` _(literal)_
    - :274 `toContainText` expected `'Secret recovered: "B"'` _(literal)_
- `gate: a rejected share set names the fault and takes the vault back down` — demos/shamir-gate/e2e/claims.spec.ts:277
    - :285 `toBeVisible` expected _no expected value_ _(none)_
    - :313 `toHaveText` expected `'🔓 UNLOCKED'` _(literal)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :317 `toHaveText` expected `'🔒 LOCKED'` _(literal)_
    - :318 `toHaveCount` expected `0` _(literal)_
    - :321 `toHaveClass` expected `/error/` _(regex)_
    - :322 `toBe` expected `c.expected` _(expression)_
    - :323 `toHaveText` expected `'🔒 LOCKED'` _(literal)_
    - :324 `toBe` expected `'Shares collected: 0 / ${t} needed'` _(expression)_
    - :325 `toHaveCount` expected `0` _(literal)_
- `polynomial: the points table, the canvas label and the Lagrange stepper all agree` — demos/shamir-gate/e2e/claims.spec.ts:333
    - :339 `toBeVisible` expected _no expected value_ _(none)_
    - :348 `toHaveLength` expected `n + 1` _(expression)_
    - :349 `toEqual` expected `['Secret', '0', '42', 'hidden']` _(expression)_
    - :352 `toBe` expected `BigInt(i + 1)` _(expression)_
    - :356 `toBe` expected `42n` _(expression)_
    - :358 `toBe` expected `points[i]!.y` _(expression)_
    - :370 `toHaveCount` expected `n` _(expression)_
    - :371 `toBe` expected `1` _(literal)_
    - :372 `toBe` expected _no expected value_ _(none)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :377 `toHaveCount` expected `1` _(literal)_
    - :381 `toBe` expected `t` _(expression)_
    - :382 `toBe` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :386 `toHaveCount` expected `t` _(expression)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :400 `toBe` expected `t + 2` _(expression)_
    - :401 `toBeVisible` expected _no expected value_ _(none)_
    - :402 `toHaveCount` expected `t + 2` _(expression)_
    - :405 `expect` expected _no expected value_ _(none)_
    - :406 `toMatch` expected `/f\(0\) = .* = 42 ✓/` _(regex)_
    - :407 `expect` expected _no expected value_ _(none)_
    - :410 `toHaveCount` expected `1` _(literal)_
- `polynomial: a secret outside the field is refused and the bound is named` — demos/shamir-gate/e2e/claims.spec.ts:413
    - :420 `toHaveClass` expected `/error/` _(regex)_
    - :421 `toBe` expected _no expected value_ _(none)_
    - :425 `toBeHidden` expected _no expected value_ _(none)_
    - :426 `toHaveCount` expected `0` _(literal)_
    - :430 `toHaveClass` expected `/error/` _(regex)_
    - :431 `toBe` expected `'Secret must be a non-negative integer.'` _(literal)_
    - :432 `toBeHidden` expected _no expected value_ _(none)_
    - :439 `toBeVisible` expected _no expected value_ _(none)_
    - :440 `expect` expected _no expected value_ _(none)_
- `security proof: every candidate polynomial really does pass through both observed shares` — demos/shamir-gate/e2e/claims.spec.ts:447
    - :456 `toHaveLength` expected `3` _(literal)_
    - :464 `toBe` expected `secret` _(expression)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :468 `expect` expected _no expected value_ _(none)_
    - :469 `toBe` expected `75n` _(expression)_
    - :470 `toBe` expected `140n` _(expression)_
    - :474 `toBe` expected `3` _(literal)_
- `security proof: the lab counts only the candidates it actually verified` — demos/shamir-gate/e2e/claims.spec.ts:477
    - :482 `toBe` expected _no expected value_ _(none)_
    - :493 `toHaveClass` expected `/success/` _(regex)_
    - :494 `expect` expected _no expected value_ _(none)_
    - :498 `toBe` expected `123n` _(expression)_
    - :499 `toBe` expected `75n` _(expression)_
    - :500 `toBe` expected `140n` _(expression)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :502 `expect` expected _no expected value_ _(none)_
    - :507 `toHaveClass` expected `/success/` _(regex)_
    - :511 `toBe` expected `0n` _(expression)_
    - :512 `toBe` expected `75n` _(expression)_
    - :513 `toBe` expected `140n` _(expression)_
    - :514 `expect` expected _no expected value_ _(none)_
    - :515 `expect` expected _no expected value_ _(none)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :520 `toHaveClass` expected `/error/` _(regex)_
    - :521 `toBe` expected `'Enter a candidate secret in [0, 256].'` _(literal)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :526 `toBe` expected _no expected value_ _(none)_
- `aes vault: the shares reconstruct the key it displayed, and t of them decrypt the message` — demos/shamir-gate/e2e/claims.spec.ts:541
    - :548 `toBeVisible` expected _no expected value_ _(none)_
    - :554 `toHaveLength` expected `n` _(expression)_
    - :558 `toBe` expected `BigInt(i + 1)` _(expression)_
    - :559 `toBe` expected `p` _(expression)_
    - :562 `expect` expected _no expected value_ _(none)_
    - :568 `toBe` expected `'${keyHex.slice(0, 16)}…${keyHex.slice(48)}'` _(expression)_
    - :569 `toBe` expected `keyInt` _(expression)_
    - :574 `toHaveLength` expected `24` _(literal)_
    - :577 `toBe` expected `2 * (new TextEncoder().encode(message).length + 16)` _(expression)_
    - :581 `toHaveClass` expected `/success/` _(regex)_
    - :582 `toBe` expected `'✓ Decrypted: "${message}"'` _(expression)_
- `aes vault: every failure path names its cause and returns no plaintext` — demos/shamir-gate/e2e/claims.spec.ts:585
    - :589 `toBeVisible` expected _no expected value_ _(none)_
    - :597 `toHaveClass` expected `/error/` _(regex)_
    - :600 `expect` expected _no expected value_ _(none)_
    - :601 `expect` expected _no expected value_ _(none)_
    - :606 `toBe` expected _no expected value_ _(none)_
    - :611 `toBe` expected _no expected value_ _(none)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :628 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :630 `toMatch` expected `/Decryption failed:\s*$/` _(regex)_
- `failure lab: all eight scenarios fire, classify into the stated taxonomy, and explain` — demos/shamir-gate/e2e/claims.spec.ts:637
    - :642 `toHaveCount` expected `8` _(literal)_
    - :658 `toHaveText` expected `label` _(expression)_
    - :660 `toBeVisible` expected _no expected value_ _(none)_
    - :661 `toHaveText` expected `category` _(expression)_
    - :663 `toMatch` expected `detail` _(expression)_
    - :666 `expect` expected _no expected value_ _(none)_
    - :667 `expect` expected _no expected value_ _(none)_
    - :672 `toEqual` expected `[` _(expression)_
    - :683 `toBe` expected `42n` _(expression)_
    - :686 `toBe` expected `42n` _(expression)_
- `lesson: eight steps walk forward and back, and the checkpoints score the prediction` — demos/shamir-gate/e2e/claims.spec.ts:693
    - :702 `toBe` expected `'step 1 of 8'` _(literal)_
    - :703 `toBeDisabled` expected _no expected value_ _(none)_
    - :707 `toBe` expected `'step 2 of 8'` _(literal)_
    - :709 `toHaveCount` expected `3` _(literal)_
    - :710 `toBeHidden` expected _no expected value_ _(none)_
    - :712 `toBeVisible` expected _no expected value_ _(none)_
    - :713 `expect` expected _no expected value_ _(none)_
    - :714 `expect` expected _no expected value_ _(none)_
    - :715 `toHaveCount` expected `1` _(literal)_
    - :716 `toHaveCount` expected `1` _(literal)_
    - :718 `toBeDisabled` expected _no expected value_ _(none)_
    - :722 `toBe` expected `'step ${step} of 8'` _(expression)_
    - :724 `toHaveCount` expected `0` _(literal)_
    - :725 `toBeVisible` expected _no expected value_ _(none)_
    - :729 `expect` expected _no expected value_ _(none)_
    - :730 `expect` expected _no expected value_ _(none)_
    - :731 `expect` expected _no expected value_ _(none)_
    - :734 `toBe` expected `'step 1 of 8'` _(literal)_
    - :735 `toBeDisabled` expected _no expected value_ _(none)_
    - :740 `expect` expected _no expected value_ _(none)_
    - :742 `toBe` expected `'step 1 of 8'` _(literal)_

**Mutation records** (4 file(s)):

- `demos/shamir-gate/mutation-evidence-challenge.json` (16494 bytes)
- `demos/shamir-gate/scripts/challenge-mutations.mjs` (11676 bytes)
- `demos/shamir-gate/scripts/check-challenge-mutations.mjs` (7321 bytes)
- `demos/shamir-gate/scripts/visual-mutations.mjs` (12862 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 9849 bytes):

```markdown
## What It Is

Browser-based Shamir's Secret Sharing demo covering the complete protocol:
polynomial construction over GF(p), Lagrange interpolation with step-by-step
visualization, information-theoretic privacy in a fixed public field, and AES-256-GCM
encryption with a split key. It also explains quorum roles in HSM operations
and points to FROST threshold signatures.

All arithmetic uses BigInt over a prime field. No floating point approximations.
The polynomial visualization shows what under-threshold shares actually mean —
multiple valid polynomials consistent with the same shares, each reaching a
different secret — making the security guarantee tangible rather than abstract.
An independent ninth exhibit implements Naor and Shamir's binary 2-of-2 visual
construction: it expands each source pixel into four subpixels, enumerates the
exact one-share distributions, reconstructs by physical Boolean OR, and keeps a
digital XOR comparison separate from transparency stacking.

A last tab, Challenge, lets students write Python in the page: the missing share that makes two
shares fit any named secret, and the reconstruction of a secret from three shares. The take-home
kit in `demos/shamir-gate/python/` plays the same games.
```

Full README: https://github.com/systemslibrarian/crypto-lab-shamir-gate/blob/HEAD/README.md

---

## OT Gate

- **slug**: `crypto-lab-ot-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ot-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-ot-gate/
- **commit_sha**: `f0417f6beb65564af0a1de78c1ccc692f41d94d1` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #7c8aff
- **MISSING FIELDS**: verification

**Name (H1)**: OT Gate  — _read from src/main.ts_

**Subtitle**: 1-of-2 Oblivious Transfer · Simplest OT (Chou–Orlandi) · Edwards25519  — _read from src/main.ts_

**Description**: Run a classroom adaptation of Chou–Orlandi OT. Follow the curve-point exchange, read the chosen message, and see the UTF-8 byte lengths exposed by both ciphertexts.  — _read from src/main.ts_

**Why it matters**: Oblivious transfer is a building block for secure two-party computation. An application must also define what its outputs reveal and meet the security assumptions of its full protocol.  — _read from src/main.ts_

**Card copy**: Pick one of two secrets without the sender learning which, using real Edwards25519 math and AES-GCM, then link it to all-or-nothing disclosure. A teaching version of Chou–Orlandi with its KDF and validation limits stated.

**Chips**: Simplest OT · Chou-Orlandi 2015 · Edwards25519 · AES-256-GCM

**Implements**: AES `src/ext/prf.ts:9`, AES-CTR `src/ext/prf.ts:27`, AES-GCM `src/ot.ts:133`, Ed25519 `src/ext/base.ts:10`, Oblivious transfer `src/andos.ts:2`, SHA-256 `src/ext/base.ts:78`

**Attacks shown**: Ciphertext malleability `README.md:55`, Discrete log `src/main.ts:156`, Known-plaintext attack `src/ext/corrupt-receiver.ts:165`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/ot.ts:9`, One-time pad `src/ext/iknp.ts:272`

**References**: Diffie-Hellman, EC point arithmetic, FROST, Garbled circuits, LWE, Private information retrieval, Private set intersection, Shamir secret sharing, Shor's algorithm, X25519

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_17` — first seen README.md:171 (2×)
- `10.1007/978-3-319-22174-8_3` — first seen README.md:169 (3×)
- `10.1007/978-3-540-45146-4_9` — first seen README.md:170 (2×)
- `10.1007/978-3-662-47989-6_35` — first seen README.md:174 (2×)
- `10.1016/j.ipl.2020.105975` — first seen README.md:172 (3×)
- `10.1109/csf.2019.00013` — first seen README.md:173 (2×)
- `10.17487/rfc7748` — first seen README.md:175 (3×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:176 (2×)
- `CRYPTO ’86` — first seen README.md:21 (4×)
- `CRYPTO 2015` — first seen README.md:174 (2×)
- `crypto2003` — first seen README.md:31 (2×)
- `doi.org/10.1007/3-540-47721-7_17` — first seen README.md:21 (4×)
- `doi.org/10.1007/978-3-319-22174-8_3` — first seen README.md:169 (2×)
- `doi.org/10.1007/978-3-540-45146-4_9` — first seen README.md:170 (2×)
- `doi.org/10.1007/978-3-662-47989-6_35` — first seen README.md:174 (2×)
- `doi.org/10.1016/j.ipl.2020.105975` — first seen README.md:172 (2×)
- `doi.org/10.1109/csf.2019.00013` — first seen README.md:173 (2×)
- `doi.org/10.17487/rfc7748` — first seen README.md:175 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:176 (2×)
- `eprint.iacr.org/2015/267` — first seen src/andos.ts:2 (1×)
- `eprint.iacr.org/2016/505` — first seen README.md:71 (1×)
- `NIST SP 800-38A` — first seen README.md:114 (1×)
- `NIST SP 800-38D` — first seen README.md:67 (1×)
- `RFC 7748` — first seen README.md:5 (5×)
- `RFC7748` — first seen src/reading.ts:27 (3×)

**README — What Can Go Wrong**:

```text
- **Malicious sender substituting A:** a malicious sender can send a specially crafted A (e.g., a low-order point outside the prime-order subgroup) so that `B = rG + bA` carries a torsion component that depends only on `b` — revealing the receiver's choice. The Simplest OT is secure against a semi-honest sender but requires a subgroup/torsion check on A for malicious security. (Sending `A` = the identity is a different failure: it makes `k₀` and `k₁` collapse to the same value, handing the receiver *both* messages.)
- **Malicious receiver sending invalid B:** a malicious receiver can send B values outside the curve's prime-order subgroup, potentially extracting information about both messages. Subgroup membership checks on B are required for malicious security.
- **Simplified key derivation:** this demo derives keys as `H(a·B)` / `H(r·A)` — the shared point alone. The real protocol salts the hash with the transcript: Chou-Orlandi define `H : (G × G) × G → {0,1}^κ` and compute `k_j = H_(A,B)(a·B − j·aA)`, receiver side `k_R = H_(A,B)(r·A)`. That salt keeps the random oracle local to the session; without it a man-in-the-middle can relay A, forward `B' = A + B` to the sender, and shift the ciphertexts so the receiver decrypts the *wrong* message (paper, "Non-Malleability in Practice"). Treat the demo's KDF as a teaching simplification, not the scheme.
- **Reusing the receiver's scalar r:** the *sender's* key A = aG is meant to be reused — Chou-Orlandi run setup once and amortize A over all m transfers, which is exactly where the protocol's speed comes from (2 + 3m exponentiations for m OTs). What must be fresh per transfer is the receiver's scalar r: reusing it under the same A repeats the shared point and can link transfers. B also repeats when the two choice bits are the same. Reusing A safely also depends on the transcript-salted KDF above.
- **Side-channel on choice encoding:** the receiver's B computation differs based on b — implementations must ensure the two code paths take equal time and access the same memory to prevent timing and cache-based choice leakage.
- **Missing post-quantum security:** Quantum computers exist today. Fault tolerance controls errors. Q-Day here would require enough capacity and speed to compromise Edwards25519-based OT at real key sizes. Lattice-based OT (e.g., from LWE) is an active research area without mature standardization.
- **Semi-honest OT extension:** the extension assumes the receiver follows the protocol. The broken mode sends the malformed first 128 rows from Boneh–Shoup equation 23.23; with the explicitly labelled known-plaintext assumption, those probes recover the sender's secret `r`, after which both messages in every later transfer open. A malicious-secure extension needs an additional consistency check.
- **GCM IV uniqueness:** NIST SP 800-38D requires IV uniqueness under each key and authenticated decryption. The lab samples a fresh 96-bit IV for every encryption and rejects a failed tag, but random sampling is not a proof that an IV collision can never occur.
```

**Claims tested** (e2e/claims.spec.ts, 38 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:39
    - :39 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:53
    - :53 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:68
    - :68 `toBeEnabled` expected `{ timeout: 15_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:71
    - :71 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:72
    - :72 `toHaveText` expected `'Reset & Re-initialize'` _(literal)_
- `the page description names the Edwards25519 teaching adaptation` — e2e/claims.spec.ts:77
    - :80 `toHaveAttribute` expected `'content', /teaching adaptation.*Edwards25519/` _(expression)_
    - :81 `toContainText` expected `'Edwards25519'` _(literal)_
    - :82 `toContainText` expected `'RFC 7748 specifies the separate X25519 interface.'` _(literal)_
- `b=${b}: the receiver's key is the sender's k${b} and unlocks exactly M${b}` — e2e/claims.spec.ts:86
    - :101 `toBe` expected `k1` _(expression)_
    - :102 `toBe` expected `b === 0 ? k0 : k1` _(expression)_
    - :103 `toBe` expected `b === 0 ? k1 : k0` _(expression)_
    - :104 `toHaveLength` expected `64` _(literal)_
    - :107 `toContainText` expected _no expected value_ _(none)_
    - :111 `expect` expected _no expected value_ _(none)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :120 `toContainText` expected _no expected value_ _(none)_
    - :125 `expect` expected _no expected value_ _(none)_
    - :128 `toHaveCount` expected `4` _(literal)_
    - :129 `toHaveCount` expected `0` _(literal)_
    - :130 `toHaveClass` expected `/complete/` _(regex)_
    - :131 `toContainText` expected `'the receiver read M${b}'` _(expression)_
    - :133 `toContainText` expected _no expected value_ _(none)_
    - :136 `toContainText` expected `'mismatch'` _(literal)_
- `the two independent routes to the shared point land on the same point` — e2e/claims.spec.ts:140
    - :145 `toBeVisible` expected _no expected value_ _(none)_
    - :148 `toHaveText` expected `'a · (B − A)'` _(literal)_
    - :149 `toHaveText` expected `'r · A'` _(literal)_
    - :150 `toContainText` expected `'B = A + rG'` _(literal)_
    - :151 `toContainText` expected `'b = 1'` _(literal)_
    - :161 `toBe` expected `senderFrag` _(expression)_
    - :162 `toBe` expected `senderFrag` _(expression)_
    - :163 `toHaveClass` expected `/match/` _(regex)_
    - :164 `toHaveClass` expected `/nomatch/` _(regex)_
    - :165 `toHaveText` expected `'✓ same point'` _(literal)_
    - :170 `toHaveText` expected `frag(kb)` _(expression)_
    - :172 `toHaveText` expected `frag(k0)` _(expression)_
    - :173 `toBe` expected `frag(k0)` _(expression)_
    - :174 `toContainText` expected `"Receiver's k"` _(literal)_
    - :175 `toContainText` expected `"the sender's OTHER key"` _(literal)_
    - :176 `toContainText` expected `'The demonstrated receiver derives only the chosen key.'` _(literal)_
    - :177 `toContainText` expected `'Different points alone do not establish secrecy.'` _(literal)_
    - :178 `toHaveAttribute` expected `'href', '#privacy-audit'` _(expression)_
- `nothing labelled "never transmitted" reaches the other side` — e2e/claims.spec.ts:182
    - :191 `toBe` expected `r` _(expression)_
    - :192 `toBe` expected `B` _(expression)_
    - :199 `expect` expected _no expected value_ _(none)_
    - :200 `expect` expected _no expected value_ _(none)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :202 `expect` expected _no expected value_ _(none)_
    - :206 `toHaveCount` expected `3` _(literal)_
    - :207 `toHaveText` expected `'A → Receiver'` _(literal)_
    - :208 `toHaveText` expected `'B → Sender'` _(literal)_
    - :209 `toContainText` expected `'(E₀, E₁) → Receiver. Ciphertext previews, IVs omitted.'` _(literal)_
    - :210 `toBe` expected _no expected value_ _(none)_
    - :213 `toBe` expected _no expected value_ _(none)_
    - :220 `expect` expected _no expected value_ _(none)_
    - :221 `toBe` expected `true` _(expression)_
- `the walkthrough distinguishes the private choice from the transmitted point` — e2e/claims.spec.ts:224
    - :229 `toContainText` expected `'key-match colors are learner annotations'` _(literal)_
    - :230 `toContainText` expected `'private choice: b = ${b}'` _(expression)_
    - :231 `expect` expected _no expected value_ _(none)_
    - :235 `toHaveText` expected `'B → Sender'` _(literal)_
    - :236 `toContainText` expected `/choice|b\s*=/i` _(regex)_
- `the privacy audit does not downgrade the choice-hiding claim the page makes elsewhere` — e2e/claims.spec.ts:241
    - :250 `toContainText` expected `'same distribution for either choice'` _(literal)_
    - :251 `toContainText` expected `'sender point is in the prime-order subgroup'` _(literal)_
    - :252 `toContainText` expected `'fresh uniform scalar'` _(literal)_
    - :253 `toContainText` expected `'Input validation and side channels'` _(literal)_
    - :254 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :258 `toMatch` expected _no expected value_ _(none)_
    - :261 `toMatch` expected `/perfectly indistinguishable|identical distributions/i` _(regex)_
    - :264 `toMatch` expected `/CDH|computational Diffie-Hellman/i` _(regex)_
    - :267 `toContainText` expected `'perfectly indistinguishable'` _(literal)_
    - :269 `toContainText` expected `'the received point alone reveals no information about the choice'` _(literal)_
    - :270 `toContainText` expected `'Its point decoder checks the encoding and curve membership'` _(literal)_
    - :271 `toContainText` expected `'does not perform a separate subgroup membership check or reject the identity'` _(literal)_
- `the chosen message keeps its exact UTF-8 text for b=${choice}` — e2e/claims.spec.ts:275
    - :280 `toBe` expected `message` _(expression)_
- `channel privacy: the ciphertext preview exposes UTF-8 byte lengths` — e2e/claims.spec.ts:284
    - :292 `toHaveText` expected `left` _(expression)_
    - :294 `toContainText` expected `'Ciphertext previews, IVs omitted.'` _(literal)_
    - :295 `toContainText` expected `'Payloads: ${Buffer.byteLength(left)} and ${Buffer.byteLength(right)} UTF-8 bytes'` _(expression)_
    - :297 `toContainText` expected `'16-byte authentication tag'` _(literal)_
    - :298 `toContainText` expected `'Sealed lengths: 19 and 22 bytes'` _(literal)_
    - :299 `toContainText` expected `'separate 12-byte IV'` _(literal)_
    - :301 `toBe` expected `Buffer.byteLength(left) + 16` _(expression)_
    - :302 `toBe` expected `Buffer.byteLength(right) + 16` _(expression)_
    - :303 `toContainText` expected `'unchosen message’s UTF-8 byte length'` _(literal)_
- `an empty message is refused by name and no protocol runs` — e2e/claims.spec.ts:307
    - :309 `toBeDisabled` expected _no expected value_ _(none)_
    - :310 `toBeHidden` expected _no expected value_ _(none)_
    - :314 `toBeVisible` expected _no expected value_ _(none)_
    - :315 `toContainText` expected `'Message M₀ can’t be empty'` _(literal)_
    - :316 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :321 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :322 `toHaveCount` expected `0` _(literal)_
    - :323 `expect` expected _no expected value_ _(none)_
    - :324 `toBeDisabled` expected _no expected value_ _(none)_
    - :327 `toHaveAttribute` expected `'aria-invalid'` _(literal)_
    - :328 `toHaveAttribute` expected `'aria-describedby'` _(literal)_
    - :329 `toBeHidden` expected _no expected value_ _(none)_
    - :332 `toContainText` expected `'Message M₁ can’t be empty'` _(literal)_
    - :333 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :334 `expect` expected _no expected value_ _(none)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :337 `toHaveCount` expected `0` _(literal)_
    - :342 `toBeHidden` expected _no expected value_ _(none)_
    - :343 `toBeEnabled` expected `{ timeout: 15_000 }` _(expression)_
- `emptying a message after setup blocks encryption instead of encrypting nothing` — e2e/claims.spec.ts:346
    - :351 `toBeEnabled` expected `{ timeout: 15_000 }` _(expression)_
    - :357 `toContainText` expected `'Message M₁ can’t be empty'` _(literal)_
    - :358 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :359 `expect` expected _no expected value_ _(none)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :362 `toBeHidden` expected _no expected value_ _(none)_
    - :363 `toBeHidden` expected _no expected value_ _(none)_
    - :365 `toHaveCount` expected `1` _(literal)_
- `re-initializing clears the finished run rather than leaving it on screen` — e2e/claims.spec.ts:368
    - :374 `toBeVisible` expected _no expected value_ _(none)_
    - :377 `toBeEnabled` expected `{ timeout: 15_000 }` _(expression)_
    - :380 `expect` expected _no expected value_ _(none)_
    - :381 `toBeHidden` expected _no expected value_ _(none)_
    - :382 `toBeHidden` expected _no expected value_ _(none)_
    - :383 `toHaveCount` expected `1` _(literal)_
    - :384 `toHaveText` expected `'Initialize Sender'` _(literal)_
    - :388 `toBe` expected `firstA` _(expression)_
    - :393 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :394 `toContainText` expected _no expected value_ _(none)_
- `message and choice controls cannot drift away from in-flight or completed evidence` — e2e/claims.spec.ts:399
    - :404 `toBeEnabled` expected `{ timeout: 15_000 }` _(expression)_
    - :409 `toBeDisabled` expected _no expected value_ _(none)_
    - :411 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :412 `toContainText` expected `'Decrypted M1: ${M1}'` _(expression)_
    - :413 `toHaveValue` expected `M1` _(expression)_
    - :414 `toBeChecked` expected _no expected value_ _(none)_
    - :416 `toBeDisabled` expected _no expected value_ _(none)_
    - :420 `toBeEnabled` expected `{ timeout: 15_000 }` _(expression)_
    - :421 `expect` expected _no expected value_ _(none)_
    - :422 `toBeHidden` expected _no expected value_ _(none)_
    - :424 `toBeEnabled` expected _no expected value_ _(none)_
- `every copy button names its own block in plain words, with no markup` — e2e/claims.spec.ts:428
    - :431 `toBeEnabled` expected `{ timeout: 15_000 }` _(expression)_
    - :434 `toBeVisible` expected `{ timeout: 15_000 }` _(expression)_
    - :444 `toEqual` expected `[` _(expression)_
    - :456 `toMatch` expected `/[<>]/` _(regex)_
- `the correctness check reports the run it actually performed` — e2e/claims.spec.ts:461
    - :473 `expect` expected _no expected value_ _(none)_
    - :474 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :475 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :477 `toBeVisible` expected `{` _(expression)_
    - :482 `toHaveClass` expected `/ok/` _(regex)_
    - :483 `toHaveClass` expected `/fail/` _(regex)_
    - :484 `toContainText` expected `'All checks passed'` _(literal)_
    - :487 `toHaveCount` expected `2` _(literal)_
    - :488 `toHaveCount` expected `2` _(literal)_
    - :489 `toHaveCount` expected `0` _(literal)_
    - :490 `toHaveCount` expected `4` _(literal)_
    - :491 `toHaveCount` expected `4` _(literal)_
    - :492 `toHaveCount` expected `0` _(literal)_
    - :495 `toContainText` expected `'Choice b=0'` _(literal)_
    - :496 `toContainText` expected _no expected value_ _(none)_
    - :499 `toContainText` expected `'Choice b=1'` _(literal)_
    - :500 `toContainText` expected _no expected value_ _(none)_
    - :505 `expect` expected _no expected value_ _(none)_
    - :506 `expect` expected _no expected value_ _(none)_
    - :507 `toBeEnabled` expected _no expected value_ _(none)_
    - :508 `expect` expected _no expected value_ _(none)_
    - :509 `toHaveAttribute` expected `'aria-busy', 'true'` _(expression)_
    - :510 `toHaveAttribute` expected `'data-test-seals', '4'` _(expression)_
    - :513 `toEqual` expected `[]` _(expression)_
- `the choice-hiding match scoreboard is the sum of its own rounds` — e2e/claims.spec.ts:518
    - :522 `toContainText` expected `'Equal point values can appear in different slots'` _(literal)_
    - :523 `toHaveText` expected `'0'` _(literal)_
    - :524 `toHaveText` expected `'0'` _(literal)_
    - :525 `toHaveText` expected `'—'` _(literal)_
    - :526 `toBeHidden` expected _no expected value_ _(none)_
    - :531 `toHaveCount` expected `3` _(literal)_
    - :533 `toHaveCount` expected `0` _(literal)_
    - :534 `toBeDisabled` expected _no expected value_ _(none)_
    - :535 `toContainText` expected `'Round ${round}'` _(expression)_
    - :536 `toContainText` expected `'which slot used'` _(literal)_
    - :541 `toHaveCount` expected `1` _(literal)_
    - :542 `toHaveCount` expected `2` _(literal)_
    - :543 `toHaveCount` expected `3` _(literal)_
    - :551 `toHaveClass` expected `correct ? /\bok\b/ : /\bfail\b/` _(expression)_
    - :556 `expect` expected _no expected value_ _(none)_
    - :557 `expect` expected _no expected value_ _(none)_
    - :561 `toHaveCount` expected `correct ? 0 : 1` _(expression)_
    - :565 `toHaveText` expected `String(round)` _(expression)_
    - :566 `toHaveText` expected `String(hits)` _(expression)_
    - :568 `toHaveText` expected `'${pct}%'` _(expression)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :577 `toMatch` expected `/%$/` _(regex)_
    - :578 `toBeCloseTo` expected _no expected value_ _(none)_
    - :583 `toBeVisible` expected _no expected value_ _(none)_
    - :587 `toHaveText` expected `'Match complete'` _(literal)_
    - :588 `toBeDisabled` expected _no expected value_ _(none)_
    - :589 `toContainText` expected `'Match over: ${hits}/10'` _(expression)_
    - :593 `toHaveText` expected `'0'` _(literal)_
    - :594 `toHaveText` expected `'0'` _(literal)_
    - :595 `toHaveText` expected `'—'` _(literal)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :597 `toHaveText` expected `'Deal a round'` _(literal)_
    - :598 `toBeEnabled` expected _no expected value_ _(none)_
- `the 1000-round simulation reports the rate its own hit count implies` — e2e/claims.spec.ts:601
    - :605 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :609 `expect` expected _no expected value_ _(none)_
    - :612 `toBe` expected `1000` _(literal)_
    - :615 `toBe` expected _no expected value_ _(none)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :622 `expect` expected _no expected value_ _(none)_
    - :628 `toMatch` expected `/%$/` _(regex)_
    - :629 `toBeCloseTo` expected _no expected value_ _(none)_
    - :634 `toBeEnabled` expected _no expected value_ _(none)_
    - :635 `toContainText` expected `'guessed ${hits} of ${rounds} correctly'` _(expression)_
- `choice-hiding distinguishes the random-guess baseline from the subgroup argument` — e2e/claims.spec.ts:638
    - :641 `toContainText` expected `'describe Simplest OT over a prime-order group'` _(literal)_
    - :642 `toContainText` expected `'specifies the separate X25519 interface'` _(literal)_
    - :643 `toContainText` expected `'This argument covers that protocol message'` _(literal)_
    - :644 `toContainText` expected `'group validation'` _(literal)_
    - :645 `toContainText` expected `'side-channel review'` _(literal)_
    - :646 `toContainText` expected `'a short match can finish above or below it by chance'` _(literal)_
    - :649 `toContainText` expected `'The computer ignores the points'` _(literal)_
    - :650 `toContainText` expected `'adding A permutes the subgroup'` _(literal)_
- `reset discards an outstanding choice-hiding simulation` — e2e/claims.spec.ts:654
    - :659 `toBeVisible` expected _no expected value_ _(none)_
    - :665 `expect` expected _no expected value_ _(none)_
    - :666 `toHaveText` expected `'0'` _(literal)_
    - :667 `toBeEnabled` expected _no expected value_ _(none)_
    - :668 `toContainText` expected `'Match reset'` _(literal)_
    - :679 `toBeDisabled` expected _no expected value_ _(none)_
    - :680 `toContainText` expected `'cannot proceed'` _(literal)_
    - :682 `toHaveText` expected `'128', { timeout: 30_000 }` _(expression)_
    - :683 `toBeEnabled` expected _no expected value_ _(none)_
    - :688 `toHaveCount` expected `16` _(literal)_
    - :700 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :702 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
- `OT extension printed correctness is derived from every produced transfer` — e2e/claims.spec.ts:705
    - :714 `toBe` expected `1_000` _(expression)_
    - :715 `toBe` expected `n` _(expression)_
    - :716 `toBe` expected `n` _(expression)_
    - :717 `toHaveClass` expected `/success/` _(regex)_
    - :718 `toContainText` expected `'ALL 1,000 CHOSEN MESSAGES RECOVERED'` _(literal)_
    - :719 `toHaveClass` expected `/success/` _(regex)_
    - :720 `toContainText` expected `'OTHER CANDIDATES DIFFERED FROM THEIR FIXTURES'` _(literal)_
    - :721 `toContainText` expected `'Receiver correction bytes'` _(literal)_
- `sender q row uses r AND p, preserving the book identity` — e2e/claims.spec.ts:725
    - :730 `toMatch` expected `/^[01]{128}$/` _(regex)_
    - :732 `toHaveCount` expected `256, { timeout: 60_000 }` _(expression)_
    - :740 `expect` expected _no expected value_ _(none)_
    - :744 `toBe` expected `choice === 2 ? 1 : 0` _(expression)_
    - :745 `toBe` expected _no expected value_ _(none)_
- `hash branch domain separation keeps both receiver choices correct` — e2e/claims.spec.ts:752
    - :756 `toHaveText` expected `'1,000'` _(literal)_
    - :757 `toHaveClass` expected `/success/` _(regex)_
- `rendered transpose keeps all 128 base coordinates aligned` — e2e/claims.spec.ts:760
    - :764 `toHaveText` expected `'1,000'` _(literal)_
    - :765 `toHaveClass` expected `/success/` _(regex)_
    - :766 `toHaveText` expected `'1,000'` _(literal)_
    - :767 `toHaveClass` expected `/success/` _(regex)_
- `displayed OT-extension measurements are recomputed from printed inputs` — e2e/claims.spec.ts:770
    - :775 `toContainText` expected `'one AES-CTR column per key (256 columns)'` _(literal)_
    - :776 `toContainText` expected `'one selected key per base OT and expands 128 columns'` _(literal)_
    - :777 `toContainText` expected `'the receiver derives its chosen pad'` _(literal)_
    - :780 `toContainText` expected `'Extension time starts after the base setup is ready'` _(literal)_
    - :781 `toContainText` expected `'base-only projection'` _(literal)_
    - :782 `toContainText` expected `'both roles on one device'` _(literal)_
    - :792 `toBe` expected `128` _(literal)_
    - :793 `toHaveCount` expected `baseCount` _(expression)_
    - :794 `toBe` expected `n * 16` _(expression)_
    - :795 `toBe` expected `n * 3` _(expression)_
    - :796 `toBeCloseTo` expected _no expected value_ _(none)_
    - :800 `expect` expected _no expected value_ _(none)_
    - :801 `expect` expected _no expected value_ _(none)_
- `corrupt receiver fixture keeps chosen checks green while recovering r and both later messages` — e2e/claims.spec.ts:804
    - :811 `toBeVisible` expected _no expected value_ _(none)_
    - :812 `toHaveText` expected _no expected value_ _(none)_
    - :819 `toBe` expected `senderR` _(expression)_
    - :820 `toBe` expected `n` _(expression)_
    - :821 `toBe` expected `n - 128` _(expression)_
    - :822 `toHaveText` expected _no expected value_ _(none)_
    - :825 `toHaveClass` expected `/alarm/` _(regex)_
    - :826 `toHaveClass` expected `/success/` _(regex)_
    - :827 `toContainText` expected `'128 / 128'` _(literal)_
    - :828 `toContainText` expected _no expected value_ _(none)_
- `changing N retires a verdict while re-selecting the same N is a no-op` — e2e/claims.spec.ts:833
    - :840 `toHaveText` expected `verdict ?? ''` _(expression)_
    - :843 `toBeHidden` expected _no expected value_ _(none)_
    - :844 `toContainText` expected `'verdict retired'` _(literal)_
    - :845 `toBeDisabled` expected _no expected value_ _(none)_
- `fresh base setup retires the prior extension verdict by name` — e2e/claims.spec.ts:848
    - :852 `toBeHidden` expected _no expected value_ _(none)_
    - :853 `toContainText` expected `'previous extension verdict was retired', {` _(expression)_
    - :856 `toHaveText` expected `'128'` _(literal)_
    - :858 `toHaveText` expected `'1–1,000'` _(literal)_
- `cancelling a 100,000-transfer run clears partial counters and leaves no stale success` — e2e/claims.spec.ts:861
    - :867 `toBeVisible` expected _no expected value_ _(none)_
    - :869 `toContainText` expected `'Cancelled'` _(literal)_
    - :870 `expect` expected _no expected value_ _(none)_
    - :871 `toBeHidden` expected _no expected value_ _(none)_
    - :872 `toHaveText` expected `'—'` _(literal)_
    - :873 `toBeDisabled` expected _no expected value_ _(none)_
- `repeated extension runs use new PRF positions under the same base setup` — e2e/claims.spec.ts:876
    - :881 `toBe` expected `1` _(literal)_
    - :885 `toBe` expected `firstIndex + Math.ceil(1000 / 128) * 128` _(expression)_
    - :886 `toContainText` expected `'Those 24 skipped positions are unused padding.'` _(literal)_
    - :887 `toBe` expected `secret` _(expression)_
    - :891 `toBe` expected `firstMatrix.map((cell) => cell[2]).join('')` _(expression)_
    - :892 `toHaveText` expected `'1,000'` _(literal)_
- `the repeated-run hash is independently derived from its displayed global index and row` — e2e/claims.spec.ts:895
    - :903 `expect` expected _no expected value_ _(none)_
    - :904 `toHaveLength` expected `16` _(literal)_
    - :909 `toBe` expected `expected` _(expression)_
    - :910 `toBe` expected `expected` _(expression)_
- `malicious probe choices are fixed and match the rows the page computes` — e2e/claims.spec.ts:913
    - :917 `toBeDisabled` expected _no expected value_ _(none)_
    - :918 `toHaveText` expected `'1'` _(literal)_
    - :923 `toHaveText` expected `'128'` _(literal)_
    - :924 `toHaveText` expected `Array(16).fill('1')` _(expression)_
    - :926 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :928 `toEqual` expected `Array(16).fill('s=1')` _(expression)_
- `returning from malicious mode discards the compromised base setup before an honest run` — e2e/claims.spec.ts:931
    - :936 `toHaveText` expected `'872'` _(literal)_
    - :937 `toBeDisabled` expected _no expected value_ _(none)_
    - :939 `toBeHidden` expected _no expected value_ _(none)_
    - :940 `toHaveText` expected `'—'` _(literal)_
    - :941 `expect` expected _no expected value_ _(none)_
    - :942 `toBeDisabled` expected _no expected value_ _(none)_
    - :943 `toContainText` expected `'fresh base setup'` _(literal)_
    - :945 `toHaveText` expected `'128'` _(literal)_
    - :946 `toBe` expected `oldSecret` _(expression)_
    - :948 `toHaveClass` expected `/success/` _(regex)_
    - :949 `toHaveText` expected `'1,000'` _(literal)_
- `ordinary walkthrough withholds completion on a simulated ${failure}` — e2e/claims.spec.ts:953
    - :970 `toBeEnabled` expected _no expected value_ _(none)_
    - :973 `toBeVisible` expected _no expected value_ _(none)_
    - :974 `toContainText` expected _no expected value_ _(none)_
    - :977 `toHaveClass` expected `/complete/` _(regex)_
    - :978 `toBeHidden` expected _no expected value_ _(none)_
    - :979 `toContainText` expected `'Transfer check failed'` _(literal)_
    - :980 `toContainText` expected `'Synthetic placeholder'` _(literal)_
    - :981 `toBeEnabled` expected _no expected value_ _(none)_
    - :982 `expect` expected _no expected value_ _(none)_
    - :983 `toContainText` expected `'Reset & Re-initialize'` _(literal)_

**Mutation records** (5 file(s)):

- `docs/evidence/student-challenge-mutations.json` (101118 bytes)
- `scripts/challenge-mutation-evidence.mjs` (9628 bytes)
- `scripts/mutation-extension.mjs` (7418 bytes)
- `scripts/mutation-report.mjs` (2716 bytes)
- `scripts/mutation-report.test.mjs` (3580 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 26764 bytes):

```markdown
## What It Is

crypto-lab-ot-gate demonstrates a 1-of-2 Oblivious Transfer adaptation of the Simplest OT protocol (Chou-Orlandi 2015) over Edwards25519. A sender holds two messages M0 and M1. A receiver selects one message using a choice bit b ∈ {0,1} and receives M_b. For honest protocol execution, the sender cannot infer b from the uniformly distributed point. The receiver cannot access the unselected plaintext under the lab’s assumptions. Both unpadded ciphertexts reveal their messages’ UTF-8 byte lengths, and the channel display previews the ciphertexts with the IVs omitted. The sender displays the byte count of each sealed value, which includes the 16-byte GCM tag. Each IV is a separate 12 bytes. The protocol uses one round of Edwards25519 Diffie-Hellman exchange followed by AES-256-GCM encryption of both messages under keys derived from the shared secrets. For a sender point in the prime-order subgroup and a fresh uniform receiver scalar, the point the receiver sends has the same distribution for either choice. This argument covers that protocol message. Implementation-level privacy also depends on input validation and side channels. The ordinary transfer uses locally generated subgroup points. The point decoder checks encoding and curve membership, and the ordinary transfer has no separate subgroup membership or identity check. The original paper gave a CDH-based argument in the random-oracle model; Genç, Iovino and Rial later identified a gap in the claimed CDH-only UC proof and supplied a repair in a stronger gap-style setting. Chou and Orlandi describe Simplest OT over a prime-order group. This lab uses Edwards25519 points, and RFC 7748 defines the separate X25519 interface. OT is complete for two-party computation — any function computable securely by two parties can be built from OT as the sole primitive.

The final **Challenge** asks students to write `def adversary(oracle) -> int:` in Python. The program plays the sender: one call `oracle.message(None)` returns the 32-byte encodings of the points A and B (and the exercise name), and the program returns its guess, 0 or 1, of the receiver's fair choice bit. A game is won when the guess equals the choice. With the honest sender (A in the prime-order subgroup), B has the same distribution for both choices, so every program wins half of the games on average. With the malicious sender, A is a fixed point of order 8 and the receiver does not check it; testing whether L·B is the identity (L is the order of the prime-order subgroup) gives the choice in every game. The worked solution is that test; against the honest sender it always answers 0 and wins half of the games. Python runs in the browser with 4 seconds per game. The downloadable kit (Python 3.11 or newer, no packages) plays the same games, with the same rules and the same words, and runs the program in a child process. The runner keeps game state in its own process. Run only your own or trusted Python files, since the child runs with your local account’s permissions.

The lab now also runs IKNP-style OT extension as presented in [Boneh–Shoup v0.6 §23.7](https://crypto.stanford.edu/~dabo/cryptobook/BonehShoup_0_6.pdf) on top of its Chou–Orlandi base OTs: 128 reversed-role public-key OTs become N measured transfers using AES-128-CTR, SHA-256, and XOR. The extension receiver expands its two keys per base OT into 256 columns, and the extension sender expands its one selected key per base OT into 128 columns. Each transfer yields two sender pads and one chosen receiver pad. This construction is semi-honest only; the deliberately broken mode reproduces the book's corrupt-receiver attack.

Each batch reserves fresh, block-aligned AES stream positions and global
one-based hash indices under its base setup. Cancelled batches consume their
reserved positions too. The page prints the range and exposes the first full
hash input and output for inspection. Malicious mode fixes the probe choices at
1 and consumes the base setup

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-ot-gate/blob/HEAD/README.md

---

## GG20 Wallet

- **slug**: `crypto-lab-gg20-wallet`
- **repo**: https://github.com/systemslibrarian/crypto-lab-gg20-wallet
- **live**: https://systemslibrarian.github.io/crypto-lab-gg20-wallet/
- **commit_sha**: `54325e5aa04a4a7faf42240cfaa9bb97d1eaeeba` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: hsl(195 89% 54%)
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: GG20 Wallet  — _read from src/main.ts_

**Subtitle**: Threshold ECDSA · 2-of-n MPC · secp256k1  — _read from src/main.ts_

**Description**: Run a faithful 2-of-2 GG20 signer that produces one standard secp256k1 signature via real Paillier encryption and MtA share conversion — the full private key is never reconstructed.  — _read from src/main.ts_

**Why it matters**: Most major assets still ride on secp256k1/ECDSA, so institutional custody depends on threshold ECDSA that never assembles the key. Production MtA requires the full proof and parameter-validation stack.  — _read from src/main.ts_

**Card copy**: Several parties sign with one ECDSA key that none of them ever holds in full: GG20 threshold signing with Paillier encryption and distributed key generation. The protocol behind Fireblocks and Coinbase MPC.

**Chips**: GG20 · Paillier · secp256k1 · Distributed Key Generation

**Implements**: EC point arithmetic `src/gg20.ts:349`, Paillier `src/gg20.ts:226`, secp256k1 `src/gg20.ts:7`, SHA-256 `src/gg20.ts:354`

**Attacks shown**: Discrete log `src/main.ts:305`, Nonce reuse `README.md:58`

**Comment-only (named in code comments, not executed)**: ECDSA `src/gg20.ts:1`, Miller–Rabin `src/gg20.ts:173`, Shamir secret sharing `src/gg20.ts:546`

**References**: ECDSA, FROST, Feldman VSS, ML-DSA, Miller–Rabin, Pairing, Pedersen commitment, RSA, Schnorr, Shamir secret sharing

**Standards body**: NIST, SECG

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-48910-X_16` — first seen README.md:70 (2×)
- `10.1145/3243734.3243859` — first seen README.md:71 (2×)
- `10.1145/3372297.3423367` — first seen README.md:73 (2×)
- `10.1145/3658644.3670359` — first seen README.md:72 (2×)
- `doi.org/10.1007/3-540-48910-X_16` — first seen README.md:70 (2×)
- `doi.org/10.1145/3243734.3243859` — first seen README.md:71 (2×)
- `doi.org/10.1145/3372297.3423367` — first seen README.md:73 (2×)
- `doi.org/10.1145/3658644.3670359` — first seen README.md:72 (2×)
- `ePrint 2020/540` — first seen src/main.ts:528 (1×)
- `eprint.iacr.org/2019/114` — first seen README.md:61 (3×)
- `eprint.iacr.org/2020/1390` — first seen README.md:74 (2×)
- `eprint.iacr.org/2020/540` — first seen README.md:69 (2×)
- `eprint.iacr.org/2021/1621` — first seen README.md:61 (3×)
- `EUROCRYPT ’99` — first seen README.md:70 (2×)
- `EUROCRYPT 1999` — first seen README.md:70 (2×)
- `RFC 9591` — first seen src/main.ts:413 (2×)

**Stated limitations (page)**:

- _(honesty, src/main.ts)_ What's real / what's simplified Real: ${real}
- _(honesty, src/main.ts)_ Symbols key — tap any term to expand its plain-language meaning ${GLOSSARY.map( (g) => `${esc(g.sym)}${esc(g.name)}. ${esc(g.gloss)}

**README — What Can Go Wrong**:

```text
- **Omitting the zero-knowledge range proofs.** Several production GG18/GG20 libraries shipped without the required range/consistency proofs and were shown to leak or fully extract private key shares — the proofs are mandatory, not optional.
- **MtA wraparound / out-of-range inputs.** If a party feeds out-of-range values into the multiplicative-to-additive conversion, it can bias the result; the range proof exists specifically to reject this.
- **Weak Paillier parameters.** Too-small or improperly generated Paillier moduli (or a missing Paillier–Blum modulus proof) break the homomorphic step the protocol relies on.
- **Nonce / randomness failures.** As with all ECDSA, predictable or reused nonce contributions can expose key material; the threshold setting adds more places for randomness to go wrong.
- **Mishandling abort and blame.** Identifiable abort only helps if the implementation actually runs the type-5/7 blame phase; silently retrying after a malicious abort can mask an active attacker.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:39
    - :39 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:50
    - :50 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:52
    - :52 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `toContainText` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:64
    - :64 `toContainText` expected `'Pending', { timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:65
    - :65 `toContainText` expected `'Pending'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:71
    - :71 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:72
    - :72 `toBeEnabled` expected _no expected value_ _(none)_
- `Exhibit 2 computes the two homomorphic identities, not just their labels` — e2e/claims.spec.ts:84
    - :87 `toBeDisabled` expected _no expected value_ _(none)_
    - :88 `toBeDisabled` expected _no expected value_ _(none)_
    - :92 `toContainText` expected `/Public n: 0x[0-9a-f]+/` _(regex)_
    - :93 `toBeEnabled` expected _no expected value_ _(none)_
    - :100 `toBe` expected `10n` _(expression)_
    - :102 `toBe` expected `20n` _(expression)_
- `Exhibit 3 gates signing until commitments are opened, then publishes X = X₁ + X₂` — e2e/claims.spec.ts:107
    - :110 `toContainText` expected _no expected value_ _(none)_
    - :113 `toBeDisabled` expected _no expected value_ _(none)_
    - :114 `toBeDisabled` expected _no expected value_ _(none)_
    - :115 `toBeDisabled` expected _no expected value_ _(none)_
    - :116 `toBeDisabled` expected _no expected value_ _(none)_
    - :117 `toBeDisabled` expected _no expected value_ _(none)_
    - :118 `toBeDisabled` expected _no expected value_ _(none)_
    - :119 `toContainText` expected _no expected value_ _(none)_
    - :124 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :126 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :128 `toContainText` expected `'X₁ + X₂: —'` _(literal)_
    - :129 `toBeDisabled` expected _no expected value_ _(none)_
    - :141 `toMatch` expected `/^0[23][0-9a-f]+$/` _(regex)_
    - :142 `toMatch` expected `/^0[23][0-9a-f]+$/` _(regex)_
    - :143 `toBe` expected `shareX('P2 X₂')` _(expression)_
    - :144 `toMatch` expected `/^0[23][0-9a-f]+$/` _(regex)_
    - :145 `toBe` expected `shareX('P1 X₁')` _(expression)_
    - :146 `toBe` expected `shareX('P2 X₂')` _(expression)_
    - :149 `toMatch` expected _no expected value_ _(none)_
    - :152 `toContainText` expected _no expected value_ _(none)_
    - :155 `toBeEnabled` expected _no expected value_ _(none)_
- `the MtA step-through reveals a real conversion whose shares sum back to a·b` — e2e/claims.spec.ts:160
    - :163 `toBeDisabled` expected _no expected value_ _(none)_
    - :164 `toBeDisabled` expected _no expected value_ _(none)_
    - :165 `toContainText` expected `'Press Load an MtA example'` _(literal)_
    - :169 `toHaveAttribute` expected `'aria-label', /step 1 of 5/` _(expression)_
    - :171 `toHaveCount` expected `0` _(literal)_
    - :172 `toHaveCount` expected `0` _(literal)_
    - :173 `toHaveCount` expected `0` _(literal)_
    - :176 `toContainText` expected `'Enc(a) = 0x'` _(literal)_
    - :178 `toHaveCount` expected `1` _(literal)_
    - :180 `toHaveCount` expected `2` _(literal)_
    - :181 `toHaveCount` expected `0` _(literal)_
    - :195 `toBe` expected `a * b + blind` _(expression)_
    - :196 `toBe` expected `(ORDER - blind) % ORDER` _(expression)_
    - :197 `toBe` expected `(alpha + beta) % ORDER` _(expression)_
    - :198 `toBe` expected `(a * b) % ORDER` _(expression)_
    - :199 `toBe` expected `product` _(expression)_
    - :200 `expect` expected _no expected value_ _(none)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :202 `toHaveClass` expected `/ok/` _(regex)_
    - :203 `toContainText` expected _no expected value_ _(none)_
    - :206 `toBeDisabled` expected _no expected value_ _(none)_
    - :209 `toHaveCount` expected `0` _(literal)_
    - :210 `toHaveCount` expected `0` _(literal)_
- `an honest run passes Phase 5 against the real G and the wallet key it printed` — e2e/claims.spec.ts:215
    - :225 `toContainText` expected `'Pending — run signing above'` _(literal)_
    - :229 `toHaveCount` expected `2` _(literal)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :236 `toBe` expected `true` _(expression)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :240 `toBe` expected `true` _(expression)_
    - :242 `toContainText` expected `'Σ kᵢ·R'` _(literal)_
    - :243 `toContainText` expected `'✓ holds'` _(literal)_
    - :244 `toHaveClass` expected `/ok/` _(regex)_
    - :245 `toContainText` expected `'Σ σᵢ·R'` _(literal)_
    - :246 `toContainText` expected `'✓ holds'` _(literal)_
    - :247 `toHaveClass` expected `/ok/` _(regex)_
    - :248 `toContainText` expected _no expected value_ _(none)_
    - :251 `toHaveClass` expected `/ok/` _(regex)_
    - :254 `toContainText` expected `'✓ valid standard ECDSA signature'` _(literal)_
    - :255 `toHaveCount` expected `0` _(literal)_
    - :260 `toContainText` expected `'→ true ✓'` _(literal)_
    - :261 `toHaveClass` expected `/ok/` _(regex)_
- `the signature the party diagram outputs is stitched from the values above it` — e2e/claims.spec.ts:264
    - :274 `toMatch` expected `/^0[23][0-9a-f]{20}$/` _(regex)_
    - :275 `toMatch` expected `/^0x[0-9a-f]+$/` _(regex)_
    - :276 `toMatch` expected `/^[0-9a-f]{40}$/` _(regex)_
    - :281 `toBe` expected `true` _(expression)_
    - :282 `toBe` expected `xDigits.replace(/^0+/, '').slice(0, 16)` _(expression)_
    - :286 `toHaveText` expected `'held by P1 — never sent'` _(literal)_
    - :287 `toHaveText` expected `'held by P2 — never sent'` _(literal)_
    - :288 `expect` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :294 `expect` expected _no expected value_ _(none)_
- `the 25-signature self-test reports a whole that equals the sum of its parts` — e2e/claims.spec.ts:299
    - :305 `toBeVisible` expected `{ timeout: 150_000 }` _(expression)_
    - :310 `toBe` expected `25` _(literal)_
    - :311 `toBe` expected `total` _(expression)_
    - :312 `toHaveClass` expected `/ok/` _(regex)_
    - :313 `toContainText` expected `'random signatures verified'` _(literal)_
    - :314 `toBeEnabled` expected _no expected value_ _(none)_
- `malicious Party 2 aborts in Phase 5, says why, and the verdict follows the math` — e2e/claims.spec.ts:319
    - :337 `toBe` expected `false` _(expression)_
    - :338 `toBe` expected `false` _(expression)_
    - :341 `toContainText` expected `'✗ FAILS'` _(literal)_
    - :342 `toHaveClass` expected `/danger/` _(regex)_
    - :344 `toContainText` expected _no expected value_ _(none)_
    - :347 `toHaveClass` expected `/danger/` _(regex)_
    - :351 `toHaveCount` expected `1` _(literal)_
    - :352 `toContainText` expected `'Signing aborted'` _(literal)_
    - :353 `toContainText` expected `'Σ kᵢ·R ≠ G'` _(literal)_
    - :354 `toContainText` expected `'the revealed Γ does not match the γ used in MtA'` _(literal)_
    - :355 `toContainText` expected `'Σ σᵢ·R ≠ X'` _(literal)_
    - :356 `toContainText` expected `'Identifying the deviating party requires additional proofs'` _(literal)_
    - :357 `toContainText` expected `'No signature to verify'` _(literal)_
    - :358 `toBeDisabled` expected _no expected value_ _(none)_
    - :360 `toHaveText` expected `'Withheld'` _(literal)_
    - :366 `toHaveCount` expected `0` _(literal)_
    - :367 `toContainText` expected `'✓ both identities hold'` _(literal)_
    - :368 `toContainText` expected `'✓ valid standard ECDSA signature'` _(literal)_
    - :370 `toBe` expected `true` _(expression)_
- `re-verifying against an edited message reports false — and is styled as a failure` — e2e/claims.spec.ts:373
    - :382 `toContainText` expected `'→ true ✓'` _(literal)_
    - :386 `toHaveCount` expected `0` _(literal)_
    - :387 `toContainText` expected `original` _(expression)_
    - :389 `toContainText` expected `'→ false ✗'` _(literal)_
    - :390 `toHaveClass` expected `/danger/` _(regex)_
    - :391 `toHaveClass` expected `/ok/` _(regex)_
- `regenerating a party invalidates the signature and re-gates signing` — e2e/claims.spec.ts:394
    - :397 `toContainText` expected `'✓ valid'` _(literal)_
    - :400 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :401 `toContainText` expected `'Pending — run signing above'` _(literal)_
    - :402 `toContainText` expected `'Pending'` _(literal)_
    - :403 `toBeDisabled` expected _no expected value_ _(none)_
    - :404 `toBeDisabled` expected _no expected value_ _(none)_
    - :405 `toContainText` expected `'X₁ + X₂: —'` _(literal)_
- `an honest range proof passes all four checks and the verdict is their conjunction` — e2e/claims.spec.ts:410
    - :413 `toBeDisabled` expected _no expected value_ _(none)_
    - :414 `toBeDisabled` expected _no expected value_ _(none)_
    - :416 `toContainText` expected `/Paillier n: 0x[0-9a-f]+/` _(regex)_
    - :417 `toContainText` expected `/Aux Ñ: 0x[0-9a-f]+/` _(regex)_
    - :421 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :424 `toContainText` expected `'✓ pass'` _(literal)_
    - :425 `toHaveClass` expected `/ok/` _(regex)_
    - :427 `toContainText` expected `'✓ accepted'` _(literal)_
    - :428 `toContainText` expected `'This does not certify the exact plaintext interval [0, q` _(expression)_
    - :429 `toHaveClass` expected `/ok/` _(regex)_
    - :436 `toBe` expected `RANGE_BOUND_BITS` _(expression)_
    - :437 `toBe` expected `768` _(literal)_
    - :438 `expect` expected _no expected value_ _(none)_
    - :439 `toContainText` expected `'a valid share < q (at most 256 bits)'` _(literal)_
- `an out-of-range prover (m ≈ N) is rejected by the range bound alone` — e2e/claims.spec.ts:442
    - :446 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :450 `toContainText` expected `'✗ FAIL'` _(literal)_
    - :451 `toHaveClass` expected `/danger/` _(regex)_
    - :453 `toContainText` expected `'✓ pass'` _(literal)_
    - :454 `toHaveClass` expected `/ok/` _(regex)_
    - :456 `toContainText` expected `'✗ rejected'` _(literal)_
    - :457 `toContainText` expected `'rejected by the RANGE BOUND ALONE'` _(literal)_
    - :458 `toHaveClass` expected `/danger/` _(regex)_
    - :465 `toBe` expected `RANGE_BOUND_BITS` _(expression)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :468 `toBe` expected `s1Bits` _(expression)_
    - :469 `toBe` expected `boundBits` _(expression)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :475 `expect` expected _no expected value_ _(none)_
    - :476 `expect` expected _no expected value_ _(none)_
    - :478 `toContainText` expected `'acceptance does not prove the exact plaintext interval'` _(literal)_
    - :479 `toContainText` expected `'particular negative control'` _(literal)_
- `both provers run side by side: honest accepted, malicious rejected, same setup` — e2e/claims.spec.ts:482
    - :487 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :489 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :491 `toContainText` expected `'✓ accepted'` _(literal)_
    - :492 `toContainText` expected `'✗ rejected'` _(literal)_
    - :493 `toContainText` expected `'✓ pass'` _(literal)_
    - :494 `toContainText` expected `'✗ FAIL'` _(literal)_
    - :498 `toContainText` expected `'✓ pass'` _(literal)_
    - :499 `toContainText` expected `'✓ pass'` _(literal)_
- `Exhibit 7's \` — e2e/claims.spec.ts:505
    - :510 `toContainText` expected `'✓ implemented (Exhibit 4)'` _(literal)_
    - :511 `toContainText` expected `'✓ implemented (Exhibit 6)'` _(literal)_
    - :512 `toContainText` expected `'○ assumed honest'` _(literal)_
    - :513 `toContainText` expected `'○ described'` _(literal)_
    - :514 `toContainText` expected `'○ described'` _(literal)_
    - :519 `toContainText` expected `'✓ both identities hold'` _(literal)_
    - :522 `toContainText` expected `'✓ accepted', { timeout: 120_000 }` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 12198 bytes):

```markdown
## What It Is

GG20 Wallet demonstrates the GG20 threshold ECDSA protocol (Gennaro & Goldfeder, 2020) — the cryptographic foundation of institutional MPC custody used by Fireblocks, Coinbase MPC, and ZenGo. Threshold ECDSA allows t-of-n parties to jointly produce a standard ECDSA signature without any party ever holding the full private key. GG20 is significantly more complex than threshold Schnorr (FROST) because ECDSA's nonlinear nonce computation requires Paillier homomorphic encryption for joint computation. The protocol provides security against malicious adversaries with identifiable abort.

This is a **faithful, runnable** 2-of-2 implementation — not a mock-up. It performs real secp256k1 arithmetic (`@noble/curves`), real Paillier homomorphic encryption (1024-bit modulus), real **MtA** (multiplicative-to-additive) share conversion, the two **Phase-5 consistency checks** (`Σ kᵢ·R = G` and `Σ σᵢ·R = X`) that abort a deviating round before any `sᵢ` is released, and a real **zero-knowledge range proof** (the GG18/Lindell Σ-protocol) that demonstrably rejects the out-of-range value behind the MtA wraparound attack. The full private key `x = x₁ + x₂` and the full nonce `k = k₁ + k₂` are **never reconstructed** at any point: each party computes its own `sᵢ` locally and the signature is `s = s₁ + s₂`, verifiable as an ordinary secp256k1 signature. The core (`src/gg20.ts`) is covered by the unit suite (`npm test`) proving 25 random end-to-end signatures verify, MtA yields correct additive shares (including the step-through diagram's `mtaTrace` intermediates: α+β = a·b, and the homomorphic reply really decrypts to a·b+β′), the Phase-5 identities hold on honest runs and break under a cheating party, and the range proof accepts honest values while rejecting the selected near-N example and tampered proofs. Scaled down for the browser: Paillier key size, the Paillier–Blum modulus proof, the MtA discrete-log binding, and the ZK proofs that make the Phase-5 abort *attributable* rather than merely detected (all documented in Exhibit 7). The protocol logic is the genuine article.

**On the abort verdict specifically:** it is derived from the two Phase-5 point identities computed over that run's own values, not from knowing whether the "malicious Party 2" toggle was set. Flip the toggle and the identities are what change; the banner follows them. An aborted round returns the failed checks and withholds both signature shares. A passing round produces a signature that the demo verifies separately. The checks detect a deviation. Attributing it to a party requires the additional proofs described in Exhibit 7.
```

Full README: https://github.com/systemslibrarian/crypto-lab-gg20-wallet/blob/HEAD/README.md

---

## Commit Gate

- **slug**: `crypto-lab-commit-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-commit-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-commit-gate/
- **commit_sha**: `96c74addf985beb94146ce650897a8218ca9bd81` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: var(--brand)
- **MISSING FIELDS**: verification

**Name (H1)**: Commitment Schemes  — _read from src/main.ts_

**Subtitle**: Commit · Open · Verify — hiding + binding  — _read from src/main.ts_

**Description**: Build live SHA-256 hash and Pedersen commitments, publish them, then try to cheat the open to feel where binding and hiding hold or break.  — _read from src/main.ts_

**Why it matters**: Commitments underpin sealed-bid auctions, coin flips, and zero-knowledge proofs — anywhere you must lock in a value before revealing it. A broken scheme lets a cheater change their answer after seeing yours, or leak the secret early.  — _read from src/main.ts_

**Card copy**: Lock in a value now and reveal it later: compare hash and Pedersen commitments, check openings, add commitments together, then play a sealed-bid auction and a coin flip where one player selectively withholds their opening.

**Chips**: Hash Commitment · Pedersen · Binding & Hiding · Homomorphic

**Implements**: EC point arithmetic `src/pedersen.ts:52`, P-256 `src/pedersen.ts:138`, Pedersen commitment `src/pedersen.ts:219`, SHA-256 `src/hashcommit.ts:46`

**Attacks shown**: Birthday bound `src/main.ts:371`, Dictionary attack `src/hashcommit.ts:134`, Discrete log `src/main.ts:431`

**Comment-only (named in code comments, not executed)**: Hash-to-curve `src/pedersen.ts:161`

**References**: Bulletproofs, FROST, Feldman VSS, Fiat-Shamir, Hash-to-curve, KZG commitment, Oblivious transfer, One-time pad, Schnorr, ristretto255

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-46766-1_9` — first seen README.md:93 (2×)
- `10.1007/978-3-030-17138-4_8` — first seen README.md:69 (1×)
- `10.1007/978-3-319-65127-9_22` — first seen README.md:69 (1×)
- `10.1109/sp40000.2020.00031` — first seen README.md:100 (2×)
- `10.1145/1008908.1008911` — first seen README.md:96 (2×)
- `10.1145/12130.12168` — first seen README.md:97 (2×)
- `10.1145/191177.191231` — first seen README.md:95 (2×)
- `10.17487/RFC9380` — first seen README.md:99 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:94 (2×)
- `10.6028/NIST.SP.800-186` — first seen README.md:98 (2×)
- `arXiv:1705.05897` — first seen README.md:69 (1×)
- `CRYPTO ’91` — first seen README.md:93 (2×)
- `doi.org/10.1007/3-540-46766-1_9` — first seen README.md:93 (2×)
- `doi.org/10.1007/978-3-030-17138-4_8` — first seen README.md:69 (1×)
- `doi.org/10.1007/978-3-319-65127-9_22` — first seen README.md:69 (1×)
- `doi.org/10.1109/sp40000.2020.00031` — first seen README.md:100 (2×)
- `doi.org/10.1145/1008908.1008911` — first seen README.md:96 (2×)
- `doi.org/10.1145/12130.12168` — first seen README.md:97 (2×)
- `doi.org/10.1145/191177.191231` — first seen README.md:95 (2×)
- `doi.org/10.17487/RFC9380` — first seen README.md:99 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:94 (2×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:98 (2×)
- `FIPS 180-4` — first seen README.md:94 (2×)
- `NIST SP 800-186` — first seen README.md:98 (2×)
- `RFC 9380` — first seen README.md:27 (8×)
- `rfc9380` — first seen README.md:27 (3×)

**README — What Can Go Wrong**:

```text
- Reusing or exposing the blinding factor r breaks hiding, because anyone with r can recompute and test candidate messages.
- Using SHA-256(m) without blinding for predictable inputs enables offline dictionary recovery, because the commitment is deterministic over m alone.
- Biased or weak randomness for r can leak structure across commitments, because repeated or low-entropy blinders make linkage and guessing easier.
- The Pedersen blinder is sampled by rejection from all scalars modulo the P-256 order, including zero; reducing random bytes modulo the order introduces bias. Explicit zero blinding is valid mathematically but not hiding for a fixed chosen commitment.
- Treating Pedersen binding as unconditional is a usage mistake, because binding depends on the discrete-log hardness assumption in the selected group setup.
- Calling H "not a multiple of G" is incorrect in this prime-order group. The mathematical multiple exists; its scalar relation must be unknown and hard to compute. Alternate openings exist mathematically, but computing a second opening for a different message is the binding challenge.
- A commitment cannot compel an opening. A selective abort after seeing the other party's choice can bias completed coin flips if the parties simply repeat until a favorable result.
- This implementation's try-and-increment generator derivation is for teaching; [RFC 9380](https://www.rfc-editor.org/rfc/rfc9380.html) does not recommend that mapping for production because of side-channel concerns. Use reviewed suites and protocols instead.
- Invalid or inconsistent curve arithmetic in Pedersen implementations can produce incorrect verification outcomes, because commitment equations rely on exact group operations.
```

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `Exhibit 1 seals a commitment and renders the same C everywhere it appears` — e2e/claims.spec.ts:62
    - :69 `toHaveClass` expected `/sealed/` _(regex)_
    - :70 `toHaveClass` expected `/opened/` _(regex)_
    - :74 `toContainText` expected `'Sealed.'` _(literal)_
    - :76 `toBe` expected `'Sealed. Commitment published to Bob.'` _(literal)_
    - :77 `toHaveAttribute` expected `'data-kind', 'info'` _(expression)_
    - :81 `toBe` expected `message` _(expression)_
    - :83 `toMatch` expected `/^[0-9a-f]{40}…$/` _(regex)_
    - :84 `toMatch` expected `/^[0-9a-f]{40}…$/` _(regex)_
    - :85 `toBe` expected `rows['Blinding r']` _(expression)_
    - :89 `toBe` expected `rows['Published C']` _(expression)_
    - :97 `toBe` expected `rows['Blinding r']` _(expression)_
- `Exhibit 1 accepts an honest opening and recomputes the published C` — e2e/claims.spec.ts:100
    - :105 `toContainText` expected `'Sealed.'` _(literal)_
    - :110 `toContainText` expected `'accepts'` _(literal)_
    - :113 `toBe` expected `'Bob accepts the opening.'` _(literal)_
    - :114 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :115 `expect` expected _no expected value_ _(none)_
    - :118 `toBe` expected `revealed` _(expression)_
    - :120 `toBe` expected `publishedC` _(expression)_
    - :122 `toHaveClass` expected `/opened/` _(regex)_
- `Exhibit 1 rejects an opening to a different message, and says why` — e2e/claims.spec.ts:125
    - :131 `toContainText` expected `'Sealed.'` _(literal)_
    - :135 `toContainText` expected `'rejects'` _(literal)_
    - :138 `toBe` expected `'Bob rejects — cheating detected.'` _(literal)_
    - :139 `toHaveAttribute` expected `'data-kind', 'fail'` _(expression)_
    - :143 `expect` expected _no expected value_ _(none)_
    - :144 `expect` expected _no expected value_ _(none)_
    - :145 `expect` expected _no expected value_ _(none)_
    - :148 `toBe` expected `'42'` _(literal)_
    - :149 `toBe` expected `'99'` _(literal)_
    - :154 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :155 `toBe` expected `'Bob accepts the opening.'` _(literal)_
- `Exhibit 2 distinguishes the birthday benchmark from fixed-commitment trials` — e2e/claims.spec.ts:160
    - :165 `toContainText` expected `'both openings can be chosen freely'` _(literal)_
    - :166 `toContainText` expected `'birthday benchmark of about 2¹²⁸ hashes'` _(literal)_
    - :167 `toContainText` expected `'A new batch starts with a new commitment.'` _(literal)_
    - :168 `toContainText` expected `'A batch with no matching opening does not prove binding.'` _(literal)_
    - :169 `toHaveCount` expected `0` _(literal)_
- `Exhibit 2 tallies every batch consistently across headline, row and tally` — e2e/claims.spec.ts:172
    - :182 `expect` expected _no expected value_ _(none)_
    - :184 `toHaveCount` expected `0` _(literal)_
    - :187 `toContainText` expected `'tried so far', { timeout: 90_000 }` _(expression)_
    - :200 `toBe` expected `batch` _(expression)_
    - :201 `toBe` expected `first.row` _(expression)_
    - :202 `toBe` expected `first.row` _(expression)_
    - :203 `toBe` expected `'0'` _(literal)_
    - :204 `toHaveAttribute` expected `'data-kind', 'info'` _(expression)_
    - :207 `toContainText` expected `'${(batch * 2).toLocaleString()} tried so far', {` _(expression)_
    - :212 `toBe` expected `first.row + batch` _(expression)_
    - :213 `toBe` expected `second.row` _(expression)_
    - :214 `toBe` expected `second.row` _(expression)_
    - :215 `toBe` expected `'0'` _(literal)_
    - :217 `toContainText` expected `'%'` _(literal)_
- `Exhibit 3 bias bars, |Δ| row and verdict all describe the same sample` — e2e/claims.spec.ts:222
    - :228 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :229 `toContainText` expected `'fresh commitments each', { timeout: 90_000 }` _(expression)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :244 `toHaveLength` expected `2` _(literal)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :246 `expect` expected _no expected value_ _(none)_
    - :248 `toMatch` expected `/^\d{1,3}\.\d%$/` _(regex)_
    - :251 `toMatch` expected `/^[\d.]+%$/` _(regex)_
    - :252 `toBe` expected `Number.parseFloat(bar.value)` _(expression)_
    - :261 `toBe` expected `bars[0].value` _(expression)_
    - :262 `toBe` expected `bars[1].value` _(expression)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :265 `expect` expected _no expected value_ _(none)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :271 `toBe` expected `Math.abs(zeroCount - oneCount)` _(expression)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :284 `toBe` expected `'ok'` _(literal)_
    - :285 `toBe` expected `'These one-bit samples look similar.'` _(literal)_
    - :287 `toBe` expected `'info'` _(literal)_
    - :288 `toBe` expected `'Sampling noise this run; rerun for a tighter result.'` _(literal)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :295 `toMatch` expected `/^[0-9a-f]{40}…$/` _(regex)_
    - :296 `toMatch` expected `/^[0-9a-f]{40}…$/` _(regex)_
    - :297 `toBe` expected `rows['A sample C(1)']` _(expression)_
- `Exhibit 3 distinguishes computational hash hiding from perfect Pedersen hiding` — e2e/claims.spec.ts:300
    - :307 `toHaveCount` expected `0` _(literal)_
    - :309 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :316 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :317 `toHaveClass` expected `/is-broken/` _(regex)_
    - :318 `toHaveClass` expected `/badge-safe/` _(regex)_
    - :319 `toContainText` expected `'Against a real (bounded) attacker: safe'` _(literal)_
    - :320 `toContainText` expected `'perfectly hidden'` _(literal)_
    - :321 `toContainText` expected `'Computational hiding'` _(literal)_
    - :322 `toContainText` expected `'Information-theoretic hiding'` _(literal)_
    - :327 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :328 `toHaveClass` expected `/is-broken/` _(regex)_
    - :329 `toHaveClass` expected `/badge-broken/` _(regex)_
    - :330 `toContainText` expected _no expected value_ _(none)_
    - :334 `toHaveClass` expected `/is-broken/` _(regex)_
    - :335 `toHaveClass` expected `/badge-safe/` _(regex)_
    - :336 `toContainText` expected _no expected value_ _(none)_
    - :339 `toContainText` expected _no expected value_ _(none)_
    - :344 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :345 `toHaveClass` expected `/is-broken/` _(regex)_
- `Exhibit 3 unblinded commitment is really SHA-256(m) and is deterministic` — e2e/claims.spec.ts:348
    - :357 `toContainText` expected `'Build the unblinded commitment first.'` _(literal)_
    - :361 `toContainText` expected `'Unblinded commitment built'` _(literal)_
    - :365 `toBe` expected `'${sha256Hex(secret).slice(0, 40)}…'` _(expression)_
    - :369 `toContainText` expected `'Unblinded commitment built'` _(literal)_
    - :370 `toBe` expected `shown` _(expression)_
- `Exhibit 3 dictionary attack recovers the secret and counts its guesses` — e2e/claims.spec.ts:373
    - :380 `toContainText` expected `'Unblinded commitment built'` _(literal)_
    - :382 `toContainText` expected `'Secret recovered'` _(literal)_
    - :384 `toBe` expected `'Secret recovered: "${secret}".'` _(expression)_
    - :385 `toHaveAttribute` expected `'data-kind', 'fail'` _(expression)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :394 `expect` expected _no expected value_ _(none)_
    - :395 `expect` expected _no expected value_ _(none)_
    - :400 `toContainText` expected `'Unblinded commitment built'` _(literal)_
    - :402 `toContainText` expected `'Not in this dictionary'` _(literal)_
    - :404 `toBe` expected `'Not in this dictionary — but still not hiding.'` _(literal)_
    - :406 `expect` expected _no expected value_ _(none)_
    - :407 `expect` expected _no expected value_ _(none)_
- `Exhibit 4 opens a Pedersen commitment to the message the user typed` — e2e/claims.spec.ts:412
    - :418 `toContainText` expected `'prime-order curve'` _(literal)_
    - :419 `toContainText` expected _no expected value_ _(none)_
    - :425 `toContainText` expected `'point checks out'` _(literal)_
    - :427 `toBe` expected `'Opened m₁ = 12 and the point checks out.'` _(literal)_
    - :428 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :429 `expect` expected _no expected value_ _(none)_
    - :432 `toBe` expected `'12'` _(literal)_
    - :433 `toMatch` expected `/^\([0-9a-f]+/);` _(expression)_
    - :438 `toContainText` expected `'Opened m₁ = 7'` _(literal)_
    - :440 `toBe` expected `'7'` _(literal)_
- `Exhibit 4 adds commitments and both computations land on one point` — e2e/claims.spec.ts:443
    - :453 `toContainText` expected `'= ${expectedSum}.'` _(expression)_
    - :456 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :462 `toBe` expected `m1` _(expression)_
    - :463 `toBe` expected `m2` _(expression)_
    - :464 `toBe` expected `Number(parts?.[1]) + Number(parts?.[2])` _(expression)_
    - :467 `toBe` expected `expectedSum` _(expression)_
    - :471 `toBe` expected `rows['C(m₁+m₂) point']` _(expression)_
    - :472 `toMatch` expected `/^\([0-9a-f]+/);` _(expression)_
    - :477 `toBeVisible` expected _no expected value_ _(none)_
    - :479 `expect` expected _no expected value_ _(none)_
    - :480 `expect` expected _no expected value_ _(none)_
    - :481 `expect` expected _no expected value_ _(none)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :503 `toBe` expected `lines['hv-c1'].x2` _(expression)_
    - :504 `toBe` expected `lines['hv-c1'].y2` _(expression)_
    - :505 `toBe` expected `lines['hv-c1'].x1` _(expression)_
    - :506 `toBe` expected `lines['hv-c1'].y1` _(expression)_
    - :507 `toBe` expected `lines['hv-c2'].x2` _(expression)_
    - :508 `toBe` expected `lines['hv-c2'].y2` _(expression)_
    - :510 `toBe` expected `lines['hv-sum'].x1` _(expression)_
- `Exhibit 5 seals every bid, then reveals the true winner` — e2e/claims.spec.ts:531
    - :538 `toContainText` expected `'Publish commitments first.'` _(literal)_
    - :545 `toContainText` expected `'sealed before reveal'` _(literal)_
    - :549 `toBe` expected `Object.keys(bids).length` _(expression)_
    - :551 `toHaveLength` expected `bidderCount` _(expression)_
    - :554 `toBe` expected `'🔒 sealed'` _(literal)_
    - :560 `toBe` expected `bidderCount` _(expression)_
    - :563 `toContainText` expected `'Winner:'` _(literal)_
    - :568 `toBe` expected `bids[row.bidder.toLowerCase()]` _(expression)_
    - :574 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :575 `toBe` expected `'Winner: ${best.bidder} with a bid of ${best.bid}.'` _(expression)_
    - :576 `toBe` expected `Number(best.bid)` _(expression)_
    - :577 `expect` expected _no expected value_ _(none)_
- `Exhibit 5 records selective abort, rejects a changed opening, and verifies both outcomes` — e2e/claims.spec.ts:586
    - :592 `toContainText` expected `'Abort'` _(literal)_
    - :594 `toBeDisabled` expected _no expected value_ _(none)_
    - :597 `toContainText` expected `'aborted round'` _(literal)_
    - :598 `toContainText` expected `'aborted = 1'` _(literal)_
    - :599 `toContainText` expected `'result 0 = 0'` _(literal)_
    - :606 `toContainText` expected `'Verified opening: 1 ⊕ 1 = 0.'` _(literal)_
    - :607 `toContainText` expected `'result 0 = 1'` _(literal)_
    - :614 `toContainText` expected `'Changed opening rejected.'` _(literal)_
    - :615 `toContainText` expected `'rejected openings = 1'` _(literal)_
    - :622 `toContainText` expected `'Verified opening: 0 ⊕ 1 = 1.'` _(literal)_
    - :623 `toContainText` expected `'result 1 = 1'` _(literal)_
    - :624 `toContainText` expected `'RFC 9380'` _(literal)_
- `auction preserves exact bids and reports all bidders tied for first` — e2e/claims.spec.ts:627
    - :638 `toContainText` expected `'sealed before reveal'` _(literal)_
    - :639 `toHaveValue` expected `bids[0]` _(expression)_
    - :642 `toContainText` expected `'Tie for first place: Alice, Bob with a bid of ' + bids[0]` _(expression)_
    - :643 `toHaveText` expected `bids` _(expression)_
    - :644 `toHaveValue` expected `'1'` _(literal)_
    - :649 `toContainText` expected `'No new bids were published.'` _(literal)_
    - :650 `toContainText` expected `'Alice'` _(literal)_
    - :651 `toHaveText` expected `bids` _(expression)_
    - :653 `toContainText` expected `'Tie for first place: Alice, Bob'` _(literal)_
    - :657 `toContainText` expected `'sealed before reveal'` _(literal)_
    - :659 `toContainText` expected `'Tie for first place: Alice, Bob, Carol with a bid of 0 each.'` _(literal)_
    - :660 `toHaveText` expected `['0', '0', '0']` _(expression)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (31440 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 13989 bytes):

```markdown
## What It Is
crypto-lab-commit-gate is a browser demo of SHA-256 hash commitments and Pedersen commitments over P-256. It teaches commit/open, computational binding, and hiding through live checks. A one-bit sample illustrates a test for leakage, but cannot prove hiding. Its attacker toggle contrasts a salted hash commitment's computational protection with the perfect hiding of Pedersen commitments when the blinding scalar is uniform. The demo derives the second generator H from a public hash label; because P-256 has prime order, H is mathematically a multiple of G, but the discrete-log relation is assumed hard to find. A diagram illustrates addition of commitments. The auction and coin-flip exercises also show a protocol limit: binding prevents a changed opening, but does not force a participant to reveal.
```

Full README: https://github.com/systemslibrarian/crypto-lab-commit-gate/blob/HEAD/README.md

---

## Threshold Decrypt

- **slug**: `crypto-lab-threshold-decrypt`
- **repo**: https://github.com/systemslibrarian/crypto-lab-threshold-decrypt
- **live**: https://systemslibrarian.github.io/crypto-lab-threshold-decrypt/
- **commit_sha**: `846286a1dccaaf3de88e917623f638d7bc741812` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: Threshold Decryption  — _read from src/main.ts_

**Subtitle**: t-of-n · P-256 ElGamal · Shamir/Feldman · NIZK partials  — _read from src/main.ts_

**Description**: Run distributed key generation, then watch any t of n parties jointly decrypt by Lagrange-combining their NIZK-verified partial decryptions.  — _read from src/main.ts_

**Why it matters**: With at least two shares required, a single party cannot decrypt through this protocol. A t-of-n quorum tolerates up to n − t unavailable parties. Below the threshold, the P-256 exhibit relies on computational confidentiality.  — _read from src/main.ts_

**Card copy**: Encrypt to a group so only enough members together can decrypt: ElGamal on P-256, distributed key generation, partial decryptions each proved correct, and t-of-n combining with no party holding the full private key.

**Chips**: ElGamal · P-256 · NIZK Proofs · t-of-n

**Implements**: AES `src/elgamal.ts:119`, AES-GCM `src/elgamal.ts:140`, ElGamal `src/election.ts:4`, P-256 `src/election.ts:3`, SHA-256 `src/elgamal.ts:98`, Shamir secret sharing `src/main.ts:324`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/elgamal.ts:209`, Fiat-Shamir `src/elgamal.ts:225`

**References**: Diffie-Hellman, FROST, Feldman VSS, Fiat-Shamir, HMAC, Paillier, Pedersen commitment, Sum-check

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-46416-6_47` — first seen README.md:104 (2×)
- `10.1007/3-540-48071-4_7` — first seen README.md:103 (2×)
- `10.1007/978-3-642-34961-4_38` — first seen README.md:106 (2×)
- `10.1007/s00145-006-0347-3` — first seen README.md:105 (2×)
- `10.1109/csf.2011.27` — first seen README.md:107 (2×)
- `10.1109/SFCS.1987.4` — first seen README.md:102 (2×)
- `10.1109/TIT.1985.1057074` — first seen README.md:101 (2×)
- `10.1145/359168.359176` — first seen README.md:100 (2×)
- `ASIACRYPT 2012` — first seen README.md:106 (2×)
- `asiacrypt2012` — first seen src/electionPanel.ts:38 (1×)
- `CRYPTO ’92` — first seen README.md:103 (2×)
- `doi.org/10.1007/3-540-46416-6_47` — first seen README.md:104 (2×)
- `doi.org/10.1007/3-540-48071-4_7` — first seen README.md:103 (3×)
- `doi.org/10.1007/978-3-642-34961-4_38` — first seen README.md:106 (3×)
- `doi.org/10.1007/s00145-006-0347-3` — first seen README.md:105 (2×)
- `doi.org/10.1109/csf.2011.27` — first seen README.md:107 (3×)
- `doi.org/10.1109/SFCS.1987.4` — first seen README.md:102 (2×)
- `doi.org/10.1109/TIT.1985.1057074` — first seen README.md:101 (2×)
- `doi.org/10.1145/359168.359176` — first seen README.md:100 (2×)
- `EUROCRYPT ’91` — first seen README.md:104 (2×)

**README — What Can Go Wrong**:

```text
- A ballot box that sums without checking validity proofs can count a dishonest voter's encrypted 2 or −1, even when every threshold partial verifies. A MAC from that same voter cannot prove the value is a permitted vote.
- A Fiat–Shamir proof must bind the whole statement and election context. This exhibit hashes the domain tag, election id, voter index, generator, group public key, ciphertext and all four commitments.
- A valid ballot can still be a receipt for sale: revealing its randomness lets a third party check the vote publicly. This teaching system does not implement receipt-freeness, eligibility or a complete election protocol.
- Invalid share verification flow: if implementations skip `verifyPartialDecryption`, malformed or malicious partial decryptions can be accepted and break recovery correctness.
- Wrong threshold configuration: setting `t` too low weakens compromise resistance, while setting it too high can make decryption unavailable during normal outages.
- Inconsistent participant indexing: Lagrange interpolation depends on exact party identifiers, so index mismatch across parties yields failed reconstruction.
- Partial participation assumptions: workflows that expect all parties online can deadlock if fewer than `t` parties are available at decryption time.
- Key share leakage concentration: if enough private shares leak across systems to meet `t`, confidentiality is lost even if each individual leak seemed limited.
```

**Claims tested** (e2e/claims.spec.ts, 25 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `toContainText` expected `'0 selected'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:108
    - :108 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:110
    - :110 `toHaveCount` expected `scheme.n` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:116
    - :116 `toBeVisible` expected _no expected value_ _(none)_
- `Exhibit 0: t revealed points pin one curve, and caption, plot label and ARIA agree on the secret` — e2e/claims.spec.ts:123
    - :127 `toHaveCount` expected `n` _(expression)_
    - :130 `toHaveCount` expected `t` _(expression)_
    - :131 `toHaveCount` expected `t` _(expression)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :135 `expect` expected _no expected value_ _(none)_
    - :141 `expect` expected _no expected value_ _(none)_
    - :143 `toBe` expected `captionSecret` _(expression)_
    - :144 `toBe` expected `captionSecret` _(expression)_
    - :146 `toHaveCount` expected `1` _(literal)_
    - :147 `toHaveCount` expected `0` _(literal)_
- `Exhibit 0: one point short leaves the secret free — no pinned secret, a fan of distinct curves` — e2e/claims.spec.ts:150
    - :156 `toHaveCount` expected `t - 1` _(expression)_
    - :157 `toHaveCount` expected `t - 1` _(expression)_
    - :160 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :165 `toHaveCount` expected `0` _(literal)_
    - :166 `toHaveCount` expected `0` _(literal)_
    - :167 `expect` expected _no expected value_ _(none)_
- `Exhibit 0: the plot tracks the configured scheme when the party count changes` — e2e/claims.spec.ts:172
    - :174 `toHaveCount` expected `before.n` _(expression)_
    - :181 `toBe` expected `before.n + 1` _(expression)_
    - :182 `toHaveCount` expected `after.n` _(expression)_
    - :183 `toHaveCount` expected `after.n` _(expression)_
    - :184 `toHaveText` expected `'Reveal exactly ${after.t}'` _(expression)_
    - :185 `toHaveText` expected `'Reveal ${after.t - 1} (one short)'` _(expression)_
- `Exhibit 1: DKG publishes exactly one public share per party and a single group key` — e2e/claims.spec.ts:192
    - :194 `toBeVisible` expected _no expected value_ _(none)_
    - :197 `toBeVisible` expected _no expected value_ _(none)_
    - :201 `toHaveCount` expected `n` _(expression)_
    - :202 `toHaveCount` expected `n` _(expression)_
    - :204 `toHaveText` expected `'P${id}'` _(expression)_
    - :205 `toContainText` expected `'P${id} · '` _(expression)_
    - :210 `toMatch` expected `/^[0-9a-f]{18}…[0-9a-f]{18}$/` _(regex)_
    - :212 `toHaveClass` expected `/done/` _(regex)_
- `Exhibit 1: changing the threshold after key generation discards the stale pipeline` — e2e/claims.spec.ts:215
    - :218 `toBeVisible` expected _no expected value_ _(none)_
    - :220 `toBeEnabled` expected _no expected value_ _(none)_
    - :227 `toBe` expected `before.t + 1` _(expression)_
    - :229 `toHaveCount` expected `0` _(literal)_
    - :230 `toBeVisible` expected _no expected value_ _(none)_
    - :231 `toBeVisible` expected _no expected value_ _(none)_
    - :232 `toBeDisabled` expected _no expected value_ _(none)_
    - :233 `toHaveClass` expected `/done/` _(regex)_
- `Exhibit 2: solo decryption fails and names the reason and the quorum it needs` — e2e/claims.spec.ts:240
    - :243 `toBeVisible` expected _no expected value_ _(none)_
    - :245 `toBeEnabled` expected _no expected value_ _(none)_
    - :248 `toBeVisible` expected _no expected value_ _(none)_
    - :249 `toBeVisible` expected _no expected value_ _(none)_
    - :253 `toBeVisible` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :259 `expect` expected _no expected value_ _(none)_
- `Exhibit 2: editing the message retires its ciphertext and every downstream verdict` — e2e/claims.spec.ts:262
    - :265 `toBeVisible` expected _no expected value_ _(none)_
    - :268 `toContainText` expected `'Plaintext recovered'` _(literal)_
    - :272 `toHaveValue` expected `'second message'` _(literal)_
    - :273 `toBeVisible` expected _no expected value_ _(none)_
    - :274 `toContainText` expected `'every result derived from it were retired'` _(literal)_
    - :275 `toHaveCount` expected `0` _(literal)_
    - :276 `toHaveCount` expected `0` _(literal)_
    - :277 `toHaveCount` expected `0` _(literal)_
    - :278 `toBeDisabled` expected _no expected value_ _(none)_
    - :279 `toBeEnabled` expected _no expected value_ _(none)_
- `Exhibit 2: a late encryption result cannot repaint evidence after the message changes` — e2e/claims.spec.ts:282
    - :311 `toBeVisible` expected _no expected value_ _(none)_
    - :326 `toContainText` expected `'previous ciphertext'` _(literal)_
    - :341 `toHaveValue` expected `'message changed while encryption was pending'` _(literal)_
    - :342 `toBeVisible` expected _no expected value_ _(none)_
    - :343 `toHaveCount` expected `0` _(literal)_
    - :344 `toContainText` expected `'every result derived from it were retired'` _(literal)_
    - :345 `toBeEnabled` expected _no expected value_ _(none)_
- `Exhibit 3: every honest partial verifies, and all three equations hold for each` — e2e/claims.spec.ts:352
    - :356 `toHaveCount` expected `n` _(expression)_
    - :357 `toHaveCount` expected `0` _(literal)_
    - :358 `toBeVisible` expected _no expected value_ _(none)_
    - :360 `toHaveCount` expected `n` _(expression)_
    - :361 `toHaveCount` expected `n` _(expression)_
    - :362 `toHaveCount` expected `n * 3` _(expression)_
    - :363 `toHaveCount` expected `0` _(literal)_
    - :364 `toContainText` expected `'accepted'` _(literal)_
- `Exhibit 3: an injected cheat is NOT called rejected until the verifier has run` — e2e/claims.spec.ts:367
    - :370 `toHaveCount` expected `n` _(expression)_
    - :374 `toHaveCount` expected `n` _(expression)_
    - :375 `toHaveCount` expected `0` _(literal)_
    - :376 `toHaveCount` expected `0` _(literal)_
    - :377 `toHaveCount` expected `0` _(literal)_
    - :378 `toBeVisible` expected _no expected value_ _(none)_
- `Exhibit 3: the cheat breaks exactly the equations that contain d` — e2e/claims.spec.ts:381
    - :384 `toHaveCount` expected `n` _(expression)_
    - :389 `toHaveCount` expected `1` _(literal)_
    - :390 `toHaveCount` expected `n - 1` _(expression)_
    - :391 `toHaveCount` expected `1` _(literal)_
    - :392 `toHaveCount` expected `n - 1` _(expression)_
    - :395 `toContainText` expected `'Party ${cheatId}: rejected'` _(expression)_
    - :396 `toBeVisible` expected _no expected value_ _(none)_
    - :401 `toHaveCount` expected `3` _(literal)_
    - :402 `toHaveClass` expected `/\bno\b/` _(regex)_
    - :403 `toContainText` expected `'c = H(transcript)'` _(literal)_
    - :404 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :405 `toContainText` expected `'g^s = a1 · y^c'` _(literal)_
    - :406 `toHaveClass` expected `/\bno\b/` _(regex)_
    - :407 `toContainText` expected `'c1^s = a2 · d^c'` _(literal)_
    - :410 `toHaveCount` expected `0` _(literal)_
    - :411 `toHaveCount` expected `(n - 1) * 3` _(expression)_
- `Exhibit 4: the quorum meter agrees with the number of chips actually selected` — e2e/claims.spec.ts:418
    - :424 `toHaveCount` expected `k` _(expression)_
    - :427 `toHaveText` expected `expected` _(expression)_
    - :430 `toHaveAttribute` expected `'aria-valuemax', String(t)` _(expression)_
    - :431 `toHaveAttribute` expected `'aria-valuenow', String(Math.min(k, t))` _(expression)_
    - :434 `toBe` expected `'${Math.min(100, Math.round((k / t) * 100))}%'` _(expression)_
    - :435 `toBe` expected `k >= t ? 1 : 0` _(expression)_
- `Exhibit 4: a below-threshold set fails, names the guarantee as computational, and shows one unknown term per missing share` — e2e/claims.spec.ts:439
    - :450 `toHaveText` expected `'${picked} selected · need ${t}'` _(expression)_
    - :453 `toBeVisible` expected _no expected value_ _(none)_
    - :454 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :462 `expect` expected _no expected value_ _(none)_
    - :463 `expect` expected _no expected value_ _(none)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :465 `expect` expected _no expected value_ _(none)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :471 `toBeVisible` expected _no expected value_ _(none)_
    - :472 `toHaveCount` expected `t` _(expression)_
    - :473 `toHaveCount` expected `t - picked` _(expression)_
    - :474 `toHaveCount` expected `picked` _(expression)_
    - :475 `toHaveClass` expected `/done/` _(regex)_
- `Exhibit 4: a set containing a rejected partial is refused before any combination` — e2e/claims.spec.ts:478
    - :482 `toHaveCount` expected `n` _(expression)_
    - :495 `toContainText` expected `'${t} selected · need ${t}'` _(expression)_
    - :498 `toBeVisible` expected _no expected value_ _(none)_
    - :499 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :502 `expect` expected _no expected value_ _(none)_
    - :503 `expect` expected _no expected value_ _(none)_
    - :504 `expect` expected _no expected value_ _(none)_
    - :506 `toHaveCount` expected `0` _(literal)_
    - :507 `expect` expected _no expected value_ _(none)_
- `Exhibit 4: auto-select routes around a rejected partial only after verification` — e2e/claims.spec.ts:510
    - :512 `toHaveText` expected `'Auto-select ${t}'` _(expression)_
    - :518 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :521 `toHaveCount` expected `1` _(literal)_
    - :522 `toHaveText` expected `'Auto-select ${t} verified'` _(expression)_
    - :526 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :527 `toHaveCount` expected `t` _(expression)_
    - :528 `toContainText` expected `'${t} selected · need ${t} · ${n - 1} proven valid · quorum met'` _(expression)_
- `Exhibit 4: t valid partials recover exactly the message that was encrypted` — e2e/claims.spec.ts:531
    - :536 `toHaveCount` expected `t` _(expression)_
    - :539 `toBeVisible` expected _no expected value_ _(none)_
    - :540 `toHaveClass` expected `/\bgood\b/` _(regex)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :543 `expect` expected _no expected value_ _(none)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :547 `toHaveCount` expected `4` _(literal)_
    - :548 `toHaveCount` expected `4` _(literal)_
- `Exhibit 4: the Lagrange weights on screen are the real coefficients for the selected ids` — e2e/claims.spec.ts:551
    - :558 `toBeVisible` expected _no expected value_ _(none)_
    - :561 `toHaveCount` expected `t` _(expression)_
    - :571 `toEqual` expected `[...selected].sort((a, b) => a - b)` _(expression)_
    - :577 `toBe` expected `expected` _(expression)_
    - :581 `toBe` expected `t` _(expression)_
    - :582 `toHaveText` expected `/^[0-9a-f]{10}…[0-9a-f]{10}$/` _(regex)_
    - :583 `toContainText` expected `'AES-GCM key'` _(literal)_
- `Exhibit 5: the compromise verdict flips independently of outage tolerance` — e2e/claims.spec.ts:590
    - :600 `toHaveValue` expected `String(t - 1)` _(expression)_
    - :601 `toHaveClass` expected `/\bgood\b/` _(regex)_
    - :602 `toHaveText` expected _no expected value_ _(none)_
    - :605 `toContainText` expected `'up to ${n - t} unavailable parties'` _(expression)_
    - :609 `toHaveValue` expected `String(t)` _(expression)_
    - :610 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :611 `toHaveText` expected _no expected value_ _(none)_
    - :614 `toContainText` expected `'up to ${n - t} unavailable parties'` _(expression)_
- `keyboard focus survives consecutive threshold changes and key generation` — e2e/claims.spec.ts:617
    - :621 `expect` expected _no expected value_ _(none)_
    - :622 `toContainText` expected `'1 unavailable party'` _(literal)_
    - :624 `expect` expected _no expected value_ _(none)_
    - :625 `toHaveValue` expected `'5'` _(literal)_
    - :626 `toContainText` expected `'all 5 parties are required'` _(literal)_
    - :631 `expect` expected _no expected value_ _(none)_
    - :633 `expect` expected _no expected value_ _(none)_
    - :635 `expect` expected _no expected value_ _(none)_
- `Exhibit 5: the trusted-dealer contrast states the problem DKG solves` — e2e/claims.spec.ts:638
    - :642 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :643 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :644 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :645 `toContainText` expected `'The single point of failure just moved to the dealer.'` _(literal)_
    - :648 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :649 `toHaveClass` expected `/\bgood\b/` _(regex)_
    - :650 `toContainText` expected `'every party is its own dealer'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (1878 bytes)
- `mutation-evidence.json` (31105 bytes)
- `scripts/challenge-mutations.mjs` (1478 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/check-extension-mutations.mjs` (5766 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 16802 bytes):

```markdown
## What It Is
This demo shows threshold decryption where a ciphertext encrypted with `encryptToGroupPublicKey` needs a quorum of valid partial decryptions. Keys are generated with `runDistributedKeyGeneration`, which produces Shamir-style secret shares so no single party holds the full decryption secret. Each party calls `createPartialDecryptionWithProof`, and **Attempt recovery** runs `checkPartialDecryption` over every partial and refuses to combine if any selected one fails. Recovery requires `t` cooperating parties out of `n`, so it tolerates up to `n − t` unavailable parties. With `t = n`, every party is required. This availability calculation is separate from the confidentiality consequence of `t` parties colluding.

The demo opens with an interactive **"why t points pin a secret"** exhibit. Reveal share dots to see how `t` points fix one curve and its secret at `x=0`. Bare Shamir sharing with uniformly random coefficients provides unconditional secrecy against a coalition holding fewer than `t` private shares. The later P-256 exhibits publish elliptic-curve points and rely on computational assumptions for confidentiality. Heavy terms (Feldman-VSS, DKG, Chaum-Pedersen, NIZK) each carry an inline plain-language gloss.

**Exhibit 6 — Election Tally** adds exponential ElGamal ballots on the same DKG key: seven voters encrypt 0 or 1, the ballot box adds ciphertexts, and a quorum opens only the total. Every ballot carries a disjunctive Chaum–Pedersen proof; the default box verifies its four equations and challenge sum before including it. Disabling proof checking exposes plausible but wrong totals from votes of 2 or −1. A public receipt demonstrates the remaining limitation: valid ballots and correct tallying do not provide receipt-freeness.
```

Full README: https://github.com/systemslibrarian/crypto-lab-threshold-decrypt/blob/HEAD/README.md

---

## Kerberos v5

- **slug**: `crypto-lab-kerberos`
- **repo**: https://github.com/systemslibrarian/crypto-lab-kerberos
- **live**: https://systemslibrarian.github.io/crypto-lab-kerberos/
- **commit_sha**: `bd13b8657b17ef71522e8f15b1e2ca70cbeb5ea4` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: var(--teal)
- **MISSING FIELDS**: verification

**Name (H1)**: Kerberos  — _read from src/app.ts_

**Subtitle**: Public-key Needham-Schroeder \u00b7 Lowe\u2019s attack and fix \u00b7 Kerberos v5 (RFC 4120)  — _read from src/app.ts_

**Description**: Step through the public-key Needham-Schroeder protocol (1978), Lowe\u2019s man-in-the-middle attack and fix (1995), and Kerberos v5 \u2014 a separate lineage that descends from the shared-key Needham-Schroeder protocol via Denning & Sacco\u2019s 1981 timestamps \u2014 watching a KDC issue AES-256 tickets while replays and clock skew get rejected in real WebCrypto.  — _read from src/app.ts_

**Why it matters**: Many enterprise domain logins and single sign-on deployments trust a third party you never see. A subtle protocol flaw lets one attacker impersonate someone else \u2014 Lowe\u2019s fix closes one such flaw in the public-key protocol, and Kerberos\u2019 timestamps (with the clock-skew check and replay cache they require) answer a different one: the replay of a compromised key that Denning & Sacco pointed out in 1981.  — _read from src/app.ts_

**Card copy**: How Kerberos v5 (RFC 4120) issues tickets: its Needham-Schroeder roots and the Lowe attack, the full AS, TGS and AP exchange, ticket encryption, and the clock-skew defense against replay.

**Chips**: RFC 4120 · Needham-Schroeder · Lowe Attack · AES-256-CTS

**Implements**: AES `src/crypto/cts.ts:21`, AES-CBC `src/crypto/simplified-profile.ts:80`, HMAC `src/crypto/etype-aes256.ts:59`, Kerberos `src/app.ts:140`, PBKDF2 `src/crypto/pbkdf2-string2key.ts:10`, RSA `src/attacks/lowe-attack.ts:26`, RSA-OAEP `src/attacks/lowe-attack.ts:26`, SHA-1 `src/crypto/pbkdf2-string2key.ts:10`, SHA-256 `src/protocols/needham-schroeder.ts:34`

**Attacks shown**: Man-in-the-middle `src/app.ts:26`

**References**: SHA-384, WebAuthn

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-61042-1_43` — first seen README.md:199 (2×)
- `10.1016/0020-0190(95` — first seen README.md:9 (1×)
- `10.1109/35.312841` — first seen README.md:201 (2×)
- `10.1145/358722.358740` — first seen README.md:9 (3×)
- `10.1145/359657.359659` — first seen README.md:9 (3×)
- `10.1145/381906.381946` — first seen README.md:204 (2×)
- `10.17487/RFC3962` — first seen README.md:203 (2×)
- `10.17487/RFC4120` — first seen README.md:202 (2×)
- `doi.org/10.1007/3-540-61042-1_43` — first seen README.md:199 (2×)
- `doi.org/10.1016/0020-0190(95` — first seen README.md:9 (1×)
- `doi.org/10.1109/35.312841` — first seen README.md:201 (2×)
- `doi.org/10.1145/358722.358740` — first seen README.md:9 (3×)
- `doi.org/10.1145/359657.359659` — first seen README.md:9 (3×)
- `doi.org/10.1145/381906.381946` — first seen README.md:204 (2×)
- `doi.org/10.17487/RFC3962` — first seen README.md:203 (4×)
- `doi.org/10.17487/RFC4120` — first seen README.md:202 (4×)
- `RFC 1510` — first seen README.md:5 (7×)
- `RFC 3961` — first seen README.md:91 (7×)
- `RFC 3962` — first seen README.md:5 (19×)
- `RFC 4120` — first seen README.md:5 (36×)
- `RFC 8009` — first seen README.md:95 (4×)
- `rfc1510` — first seen README.md:9 (1×)
- `rfc3962` — first seen README.md:162 (1×)
- `rfc4120` — first seen README.md:9 (2×)

**README — What Can Go Wrong**:

```text
- **Clock skew** - if a client drifts beyond the KDC's tolerance (commonly around 5 minutes), authentication fails outright because timestamps anchor the replay and expiry defenses.
- **KDC compromise** - the KDC is a single point of trust; theft of the krbtgt key lets an attacker mint arbitrary tickets ("golden ticket") for any principal.
- **Replay without a working replay cache** - captured authenticators can be replayed within their lifetime if the service does not retain and check them.
- **Weak principal passwords** - service and account keys derived from weak passwords are exposed to offline cracking of pre-auth data and service tickets (Kerberoasting-style attacks).
- **Ticket theft** - a ticket alone is insufficient; stolen usable credential material (the ticket together with its session key) lets an attacker construct fresh authenticators and may be reused in pass-the-ticket attacks until expiry.
```

**Claims tested** (e2e/claims.spec.ts, 18 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:40
    - :40 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:73
    - :73 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:91
    - :91 `toHaveClass` expected `new RegExp('scenario-${key}(\\s|$)')` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:92
    - :92 `toContainText` expected `LABELS[key]!, { timeout: HEAVY }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:94
    - :94 `toBeVisible` expected `{ timeout: HEAVY }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:99
    - :99 `toBeVisible` expected `{ timeout: HEAVY }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:100
    - :100 `toHaveCount` expected `0, { timeout: HEAVY }` _(expression)_
- `the self-check runs real vectors and every one of them passes` — e2e/claims.spec.ts:107
    - :112 `toHaveCount` expected `4, { timeout: HEAVY }` _(expression)_
    - :115 `toHaveCount` expected `0` _(literal)_
    - :116 `toBe` expected `4` _(literal)_
    - :128 `toBe` expected `row.ok ? '✓' : '✗'` _(expression)_
    - :132 `toBe` expected `'matches 55a6ac74…'` _(literal)_
    - :134 `toMatch` expected `/^\d+ bytes → ok$/` _(regex)_
    - :135 `toBe` expected `'rejected forged ciphertext'` _(literal)_
    - :137 `toBe` expected `'6 messages → ok'` _(literal)_
- `the honest Needham-Schroeder run carries its nonces through unchanged` — e2e/claims.spec.ts:144
    - :149 `toHaveCount` expected `3` _(literal)_
    - :154 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :155 `toBe` expected `na1` _(expression)_
    - :156 `toBe` expected `'Alice'` _(literal)_
    - :159 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :160 `toBe` expected `na1` _(expression)_
    - :161 `toBe` expected `nb2` _(expression)_
    - :164 `toBe` expected `true` _(expression)_
    - :165 `expect` expected _no expected value_ _(none)_
    - :168 `toContainText` expected `'does not name Bob inside this message'` _(literal)_
    - :171 `toBeHidden` expected _no expected value_ _(none)_
- `the Lowe relay reaches Bob without ever changing the sealed nonce` — e2e/claims.spec.ts:174
    - :179 `toHaveCount` expected `6` _(literal)_
    - :184 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :185 `toBe` expected `na` _(expression)_
    - :188 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :189 `toBe` expected `nb` _(expression)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :204 `toBe` expected `seal.from === '_pkM' ? '🔓' : '🔒'` _(expression)_
    - :205 `toBe` expected `seal.to` _(expression)_
    - :210 `toBe` expected `false` _(expression)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :214 `toBe` expected `'Mallory'` _(literal)_
    - :215 `toBe` expected `'Alice'` _(literal)_
    - :216 `toBe` expected `believed![2]` _(expression)_
- `the same relay against Lowe’s fix dies two messages early, and honest use survives` — e2e/claims.spec.ts:219
    - :229 `toBe` expected `4` _(literal)_
    - :230 `toBe` expected `2` _(literal)_
    - :233 `toBe` expected `'Bob'` _(literal)_
    - :234 `toBe` expected `'Bob'` _(literal)_
    - :236 `toBe` expected `na` _(expression)_
    - :239 `toHaveLength` expected `2` _(literal)_
    - :242 `toBe` expected `true` _(expression)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :250 `toContainText` expected `['Alice', 'Mallory', 'Bob']` _(expression)_
    - :251 `toBe` expected `true` _(expression)_
    - :252 `expect` expected _no expected value_ _(none)_
    - :253 `expect` expected _no expected value_ _(none)_
- `the Kerberos flow’s six messages echo each other’s nonce, ctime and cusec` — e2e/claims.spec.ts:260
    - :265 `toHaveCount` expected `6` _(literal)_
    - :269 `toBe` expected `nonce` _(expression)_
    - :270 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :274 `toBe` expected `'2 (PA-ENC-TIMESTAMP)'` _(literal)_
    - :275 `toMatch` expected `/^[0-9a-f]{64}… \(\d+ bytes\)$/` _(regex)_
    - :276 `toBe` expected `'true'` _(literal)_
    - :277 `toBe` expected `'krbtgt/LAB.EXAMPLE'` _(literal)_
    - :278 `toBe` expected `'18'` _(literal)_
    - :283 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :284 `toBe` expected `tgsNonce` _(expression)_
    - :285 `toBe` expected `'http/web.lab.example'` _(literal)_
    - :286 `toBe` expected `'18'` _(literal)_
    - :292 `toBe` expected `ctime` _(expression)_
    - :293 `toBe` expected `cusec` _(expression)_
    - :294 `toBe` expected `'alice'` _(literal)_
    - :295 `toBe` expected `false` _(expression)_
    - :298 `toBe` expected `true` _(expression)_
    - :299 `expect` expected _no expected value_ _(none)_
- `both tickets are consistent with the exchanges that minted them` — e2e/claims.spec.ts:302
    - :306 `toHaveCount` expected `2` _(literal)_
    - :315 `toBe` expected `'LAB.EXAMPLE'` _(literal)_
    - :316 `toBe` expected `'alice'` _(literal)_
    - :317 `toBe` expected `'18 (aes256-cts-hmac-sha1-96)'` _(literal)_
    - :318 `toBe` expected `'1'` _(literal)_
    - :320 `toMatch` expected `/^[0-9a-f]{32}… \(32 bytes\)$/` _(regex)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `toBe` expected `start` _(expression)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :331 `expect` expected _no expected value_ _(none)_
    - :339 `toBe` expected `32` _(literal)_
    - :340 `expect` expected _no expected value_ _(none)_
    - :341 `toBe` expected `12` _(literal)_
    - :345 `toBe` expected `'krbtgt/LAB.EXAMPLE'` _(literal)_
    - :346 `toBe` expected `'http/web.lab.example'` _(literal)_
    - :351 `toBe` expected `toSecond(Number(await chip(page, 1, 'endtime')))` _(expression)_
    - :352 `toBe` expected `toSecond(Number(await chip(page, 3, 'endtime')))` _(expression)_
    - :356 `expect` expected _no expected value_ _(none)_
    - :357 `toBe` expected `tgt.get('session key')` _(expression)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :362 `expect` expected _no expected value_ _(none)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
- `the replay button re-submits real bytes and is refused on the tuple it published` — e2e/claims.spec.ts:371
    - :377 `toBeVisible` expected _no expected value_ _(none)_
    - :383 `expect` expected _no expected value_ _(none)_
    - :384 `toBe` expected `1` _(literal)_
    - :391 `toBeVisible` expected `{ timeout: HEAVY }` _(expression)_
    - :394 `toHaveClass` expected `/(^|\s)bad(\s|$)/` _(regex)_
    - :395 `toHaveText` expected `'rejected: replay cache hit'` _(literal)_
    - :397 `expect` expected _no expected value_ _(none)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :403 `toHaveText` expected `'rejected: replay cache hit'` _(literal)_
- `the skew badge and the TGS/AP verdict agree about the ±5 minute boundary` — e2e/claims.spec.ts:410
    - :417 `toBeVisible` expected _no expected value_ _(none)_
    - :429 `toHaveText` expected `'${offset > 0 ? '+' : ''}${offset} min'` _(expression)_
    - :433 `toHaveClass` expected `new RegExp('(^|\\s)${tolerated ? 'ok' : 'bad'}(\\s|$)')` _(expression)_
    - :434 `toHaveText` expected _no expected value_ _(none)_
    - :438 `toBeVisible` expected `{ timeout: HEAVY }` _(expression)_
    - :444 `expect` expected _no expected value_ _(none)_
    - :446 `toMatch` expected _no expected value_ _(none)_
    - :450 `toBeHidden` expected _no expected value_ _(none)_
- `every defense card’s glyph matches the live result printed under it` — e2e/claims.spec.ts:459
    - :474 `toHaveLength` expected `9` _(literal)_
    - :475 `toHaveText` expected `[` _(expression)_
    - :487 `toContainText` expected `'A separate story from Kerberos'` _(literal)_
    - :488 `toContainText` expected _no expected value_ _(none)_
    - :496 `toBe` expected `c.ok ? '✓' : '✗'` _(expression)_
    - :497 `toBe` expected `c.ok ? 'Defended' : 'Not defended'` _(expression)_
    - :498 `toBe` expected `c.ok ? 'Defended:' : 'Not defended:'` _(expression)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :505 `toBe` expected `cards.length` _(expression)_
    - :506 `toHaveLength` expected `3` _(literal)_
    - :510 `expect` expected _no expected value_ _(none)_
    - :516 `toBe` expected `true` _(expression)_
    - :517 `toBe` expected `'fresh authenticator'` _(literal)_
    - :519 `toBe` expected `true` _(expression)_
    - :520 `toBe` expected `'replay cache hit'` _(literal)_
    - :523 `toBe` expected `'clock skew exceeded'` _(literal)_
    - :524 `toBe` expected `'ticket expired for client clock'` _(literal)_
    - :528 `toBe` expected `false` _(expression)_
    - :529 `toBe` expected `'ticket still valid for attacker use'` _(literal)_
    - :535 `toBe` expected `false` _(expression)_
    - :536 `toBe` expected `'AS-REP issued without PA-DATA, enc-part cracked offline after 3 guesses → "Summer2024!"'` _(literal)_
    - :541 `toBe` expected `true` _(expression)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :546 `toBe` expected `false` _(expression)_
    - :547 `toBe` expected `'NS: Bob accepted forged run as Alice = true'` _(literal)_
    - :550 `toBe` expected `true` _(expression)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :552 `expect` expected _no expected value_ _(none)_
    - :554 `toEqual` expected `[lowe.label, ptt.label, roast.label].sort()` _(expression)_
- `the threat panel and the flow report the same Lowe outcomes` — e2e/claims.spec.ts:557
    - :564 `expect` expected _no expected value_ _(none)_
    - :573 `expect` expected _no expected value_ _(none)_
- `the timeline drives the scenario select, and each era renders its own panels` — e2e/claims.spec.ts:580
    - :587 `toEqual` expected `['ns', 'lowe-attack', 'lowe-fix', 'kerberos']` _(expression)_
    - :591 `toHaveValue` expected `key` _(expression)_
    - :592 `toHaveClass` expected `new RegExp('scenario-${key}(\\s|$)')` _(expression)_
    - :593 `toBeVisible` expected `{ timeout: HEAVY }` _(expression)_
    - :598 `toBeVisible` expected `{ timeout: HEAVY }` _(expression)_
    - :599 `toBeHidden` expected _no expected value_ _(none)_
    - :607 `toHaveText` expected `'Two lineages'` _(literal)_
    - :608 `toHaveText` expected `'Needham-Schroeder (public-key)'` _(literal)_
    - :609 `toHaveText` expected `'1993 → 2005'` _(literal)_
    - :610 `toContainText` expected _no expected value_ _(none)_
    - :613 `toContainText` expected `'Kerberos v5 (RFC 1510, 1993) predates Lowe’s attack'` _(literal)_
    - :617 `toContainText` expected `'Kerberos did not grow out of that bug'` _(literal)_
    - :618 `toContainText` expected `'modifications Denning and Sacco suggested in 1981'` _(literal)_
    - :619 `toContainText` expected `'Kerberos v5 (RFC 1510, 1993) predates Lowe’s 1995 attack'` _(literal)_
    - :622 `toHaveText` expected _no expected value_ _(none)_
    - :625 `toContainText` expected _no expected value_ _(none)_
    - :628 `toContainText` expected _no expected value_ _(none)_
    - :634 `toContainText` expected `'What this demo is, and is not'` _(literal)_
    - :635 `toContainText` expected `'The cryptography below the protocol is real and vector-checked'` _(literal)_
    - :637 `toContainText` expected `'What this deliberately does NOT model'` _(literal)_
    - :638 `toContainText` expected `'ASN.1/DER'` _(literal)_
    - :639 `toContainText` expected `'One realm, no cross-realm'` _(literal)_
    - :640 `toContainText` expected `'No PAC'` _(literal)_
    - :642 `toContainText` expected `'KRB_AP_ERR_SKEW'` _(literal)_
    - :643 `toContainText` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (22763 bytes)
- `scripts/challenge-mutations.mjs` (13352 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24191 bytes):

```markdown
## What It Is

Kerberos (RFC 4120) is a trusted-third-party authentication protocol developed at MIT's Project Athena (announced in May 1983) and first published in 1988 (Steiner, Neuman and Schiller, USENIX Winter 1988). This demo walks two lineages that share one 1978 paper. The first is the public-key Needham-Schroeder protocol (1978), Lowe's attack on it and the one-line fix (1995). The second is Kerberos v5 with AES-256-CTS-HMAC-SHA1 (RFC 3962), which descends from the same paper's shared-key protocol via the Denning-Sacco timestamp modification (RFC 4120 §1) — specified in RFC 1510 (September 1993), two years before Lowe's attack, and superseded by RFC 4120 (July 2005). The security model assumes a trusted Key Distribution Center (KDC) and synchronized clocks across all principals.

In the **Challenge**, students write a password guessing attack in Python. The first exercise attacks an account that does not require pre-authentication (AS-REP roasting). The second attacks one recorded login, when every account requires pre-authentication.

**Standards/history reviewed 15 November 2026:** this README, the in-app timeline rail, the hero and the threat-panel group heading previously presented a single "47-year arc: Needham-Schroeder (1978) → the Lowe attack (1995) → Kerberos v5" in which "each era exists because the previous one broke". That was wrong in three ways. Kerberos v5 predates Lowe's attack: [RFC 1510](https://www.rfc-editor.org/info/rfc1510) is dated September 1993, and Lowe's paper is "An attack on the Needham-Schroeder public-key authentication protocol", Information Processing Letters 56(3), November 1995 ([doi:10.1016/0020-0190(95)00144-2](https://doi.org/10.1016/0020-0190(95)00144-2)). Lowe's attack is on the *public-key* Needham-Schroeder protocol — his title says so — whereas [RFC 4120 §1](https://www.rfc-editor.org/rfc/rfc4120.html#section-1) says "The Kerberos model is based in part on Needham and Schroeder's trusted third-party authentication protocol [NS78] and on modifications suggested by Denning and Sacco [DS81]", and §1.1 that Kerberos authenticates "by using conventional (shared secret key) cryptography". So the attack that shaped Kerberos is Denning and Sacco's — "Timestamps in Key Distribution Protocols", Communications of the ACM 24(8), August 1981 ([doi:10.1145/358722.358740](https://doi.org/10.1145/358722.358740)), whose abstract shows "that key distribution protocols with timestamps prevent replays of compromised keys" — and it was missing, while Lowe's, which did not shape Kerberos, stood in its place. Needham and Schroeder's paper is "Using Encryption for Authentication in Large Networks of Computers", Communications of the ACM 21(12), December 1978 ([doi:10.1145/359657.359659](https://doi.org/10.1145/359657.359659)); its abstract notes that "Both conventional and public-key encryption algorithms are considered as the basis for protocols." The four runnable eras are unchanged; every claim that one led to the next has been removed, and the Kerberos entry now carries its own lineage and dates. The same paragraph also said Kerberos "descended from MIT's 1988 Athena project": MIT's own [Athena history](https://web.mit.edu/acs/athena.html) records that "In May 1983, MIT announced the establishment of a five-year program to explore new, innovative uses of computing in the MIT curriculum" and that "Project Athena, as the program was called, arose from this concern"; 1988 is the year of the first Kerberos paper — Steiner, Neuman and Schiller, "Kerberos: An Authentication Service for Open Network Systems", USENIX Winter Conference, Dallas, February 1988, as cited by RFC 4120 [SNS88] and by [MIT's Kerberos papers page](https://web.mit.edu/kerberos/papers.html). (The ACM and Elsevier abstract pages refused automated fetches with HTTP 403; the bibliographic facts and abstract sentences above come from the Crossref records the publishers deposited for those DOIs, cross-checked against the RFC 4120 refer

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-kerberos/blob/HEAD/README.md

---

## MLS Group

- **slug**: `crypto-lab-mls-group`
- **repo**: https://github.com/systemslibrarian/crypto-lab-mls-group
- **live**: https://systemslibrarian.github.io/crypto-lab-mls-group/
- **commit_sha**: `ac107c69f8c881c0ac692ac1b93c2ed029bbb2a2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #4ec6b6
- **MISSING FIELDS**: verification

**Name (H1)**: MLS Group  — _read from src/app.ts_

**Subtitle**: Unsigned teaching subset of MLS (RFC 9420)  — _read from src/app.ts_

**Description**: Add, remove, and update members in a live end-to-end encrypted group and watch TreeKEM re-key one root-to-leaf path while the epoch key schedule derives a fresh shared secret each epoch.  — _read from src/app.ts_

**Why it matters**: MLS uses a tree to update group keys as members join, leave or update. The recovery walkthrough compares copied session secrets before and after an accepted fresh Update. It assumes continued device and signing-key access have ended.  — _read from src/app.ts_

**Card copy**: A teaching subset inspired by MLS (RFC 9420) group chat: TreeKEM, epoch keys, joining and leaving, and messages, plus a conceptual look at post-quantum MLS. The live flow is classical, omits signatures, authenticated framing and confirmation tags, and lacks full MLS security.

**Chips**: MLS Teaching Subset · TreeKEM · Epoch Key Schedule · Group Epochs

**Implements**: AES `src/crypto/hpke.ts:32`, AES-GCM `src/crypto/hpke.ts:32`, Diffie-Hellman `src/crypto/hpke.ts:48`, ECDSA `src/group/application-consistency.ts:42`, HKDF `src/crypto/hkdf.ts:11`, HPKE `src/crypto/hpke.ts:65`, MLS `src/app.ts:473`, P-256 `src/group/application-consistency.ts:42`, SHA-256 `src/crypto/ciphersuite.ts:36`, X25519 `src/crypto/hpke.ts:1`, X3DH `src/app.ts:471`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: DHKEM `src/crypto/hpke.ts:11`

**References**: ChaCha20, ChaCha20-Poly1305, DHKEM, Double Ratchet, EC point arithmetic, Ed25519, Kerberos, ML-DSA, ML-KEM, Noise protocol, Pairing, Poly1305, SHA-384

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/eurosp.2018.00036` — first seen README.md:126 (2×)
- `10.1109/sp46214.2022.9833678` — first seen README.md:125 (2×)
- `10.1145/3243734.3243747` — first seen README.md:124 (2×)
- `10.17487/RFC5869` — first seen README.md:129 (2×)
- `10.17487/RFC7748` — first seen README.md:128 (2×)
- `10.17487/RFC9420` — first seen README.md:123 (2×)
- `10.17487/RFC9750` — first seen README.md:130 (2×)
- `10.48550/arxiv.2607.27510` — first seen README.md:127 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:131 (2×)
- `doi.org/10.1109/eurosp.2018.00036` — first seen README.md:126 (2×)
- `doi.org/10.1109/sp46214.2022.9833678` — first seen README.md:125 (2×)
- `doi.org/10.1145/3243734.3243747` — first seen README.md:124 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:129 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:128 (2×)
- `doi.org/10.17487/RFC9420` — first seen README.md:123 (3×)
- `doi.org/10.17487/RFC9750` — first seen README.md:130 (2×)
- `doi.org/10.48550/arxiv.2607.27510` — first seen README.md:127 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:131 (2×)
- `draft-ietf-mls-pq-ciphersuites-08` — first seen README.md:38 (2×)
- `NIST SP 800-38D` — first seen README.md:131 (2×)
- `RFC 5869` — first seen README.md:129 (2×)
- `RFC 7748` — first seen README.md:128 (2×)
- `RFC 9180` — first seen src/app.ts:174 (9×)
- `RFC 9420` — first seen README.md:5 (20×)
- `RFC 9750` — first seen README.md:130 (2×)
- `rfc9420` — first seen README.md:38 (1×)

**README — What Can Go Wrong**:

```text
- Untrusted delivery service: MLS relies on an external delivery service to order and fan out handshake messages; if it drops, reorders, or withholds commits, members can desynchronize epochs and fail to converge on the shared group secret.
- Unauthenticated KeyPackages: adding a member from a forged or stale KeyPackage can let an attacker join or be impersonated — KeyPackages must be signature-verified and checked for freshness.
- Missed commits and state loss: a member that fails to process a commit cannot derive the new epoch secret and is locked out until it replays the commit/welcome chain in order.
- Post-compromise security is not automatic: an Update can restore future confidentiality after an isolated state compromise when fresh secret material is introduced and the attacker has lost access. The walkthrough compares epoch secrets; it does not test an ongoing device or signing-key compromise.
- Metadata exposure: MLS protects message content, but the delivery service still observes group membership, size, and message timing.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:25
    - :25 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:45
    - :45 `toContainText` expected `'Epoch'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:61
    - :61 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:85
    - :85 `toHaveCount` expected `0` _(literal)_
- `progressive disclosure: the internals stay gated until revealed` — e2e/claims.spec.ts:90
    - :94 `toBe` expected `0` _(literal)_
    - :95 `toEqual` expected `['Alice', 'Bob', 'Charlie']` _(expression)_
    - :96 `toBe` expected `start.members.length` _(expression)_
    - :99 `toHaveCount` expected `GATED_PANELS.length` _(expression)_
    - :101 `expect` expected _no expected value_ _(none)_
    - :104 `toHaveCount` expected `0` _(literal)_
    - :109 `toHaveCount` expected `1` _(literal)_
    - :112 `toHaveCount` expected `0` _(literal)_
- `PQ MLS draft comparison distinguishes confidentiality from authentication without switching live crypto` — e2e/claims.spec.ts:115
    - :121 `toContainText` expected `'Conceptual comparison only'` _(literal)_
    - :122 `toContainText` expected `'Internet-Draft dated 18 November 2026'` _(literal)_
    - :123 `toContainText` expected `'This lab omits credential signatures'` _(literal)_
    - :124 `toContainText` expected `'MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519'` _(literal)_
    - :127 `toContainText` expected `'MLS_128_MLKEM768X25519_AES128GCM_SHA256_Ed25519'` _(literal)_
    - :128 `toContainText` expected `'Classical only'` _(literal)_
    - :129 `toContainText` expected `'passive attackers only'` _(literal)_
    - :130 `toContainText` expected `'inject KeyPackages or group operations'` _(literal)_
    - :131 `toContainText` expected `'not full post-quantum security'` _(literal)_
    - :132 `toHaveAttribute` expected `'href', 'https://datatracker.ietf.org/doc/html/draft-ietf-mls-pq-ciphersuites-08#section-4'` _(expression)_
    - :135 `toContainText` expected `'MLS_128_MLKEM768X25519_CHACHA20POLY1305_SHA384_MLDSA44'` _(literal)_
    - :136 `toContainText` expected `'ML-DSA-44 (post-quantum)'` _(literal)_
    - :137 `toContainText` expected `'Designed for post-quantum authentication'` _(literal)_
    - :138 `toHaveAttribute` expected `'href', /draft-ietf-mls-pq-ciphersuites-08/` _(expression)_
    - :140 `toEqual` expected `before` _(expression)_
    - :141 `toContainText` expected `'MLS_128_DHKEMX25519_AES128GCM_SHA256_Ed25519'` _(literal)_
- `lifecycle: add, update and remove each advance the epoch the narration claims` — e2e/claims.spec.ts:144
    - :152 `toHaveText` expected `'Members (${before.count + 1})'` _(expression)_
    - :155 `toBe` expected `before.epoch + 1` _(expression)_
    - :156 `toEqual` expected `[...before.members, 'Dave']` _(expression)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `toBe` expected `'6'` _(literal)_
    - :167 `toHaveText` expected `String(before.epoch + 1)` _(expression)_
    - :169 `toEqual` expected `before.members` _(expression)_
    - :172 `expect` expected _no expected value_ _(none)_
    - :173 `expect` expected _no expected value_ _(none)_
    - :178 `expect` expected _no expected value_ _(none)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :183 `toMatch` expected `/COMMIT/` _(regex)_
    - :188 `toHaveText` expected `'Members (${before.count - 1})'` _(expression)_
    - :190 `toBe` expected `before.epoch + 1` _(expression)_
    - :191 `toEqual` expected `before.members.filter((name) => name !== 'Bob')` _(expression)_
    - :194 `expect` expected _no expected value_ _(none)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :196 `expect` expected _no expected value_ _(none)_
    - :199 `toHaveCount` expected `0` _(literal)_
    - :201 `toHaveCount` expected `1` _(literal)_
- `convergence: every member derives one root secret, and it is this epoch commit_secret` — e2e/claims.spec.ts:205
    - :213 `toHaveText` expected `'1'` _(literal)_
    - :220 `toContainText` expected `'independently derived the same root secret'` _(literal)_
    - :224 `toHaveCount` expected `state.count` _(expression)_
    - :230 `expect` expected _no expected value_ _(none)_
    - :232 `toBe` expected `true` _(expression)_
    - :234 `toBe` expected `'✓ yes'` _(literal)_
    - :237 `toBe` expected `1` _(literal)_
    - :241 `expect` expected _no expected value_ _(none)_
    - :242 `expect` expected _no expected value_ _(none)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :249 `toBe` expected `shared` _(expression)_
- `forward secrecy: first-generation keys change across epochs and the captured example remains visible` — e2e/claims.spec.ts:252
    - :260 `toContainText` expected `'captured in epoch'` _(literal)_
    - :268 `toBe` expected `(await banner(page)).epoch` _(expression)_
    - :271 `toContainText` expected `'same derivation, now in epoch'` _(literal)_
    - :274 `toBe` expected `capturedEpoch + 1` _(expression)_
    - :278 `toBe` expected `now.epoch` _(expression)_
    - :280 `toBe` expected `capturedKey` _(expression)_
    - :281 `expect` expected _no expected value_ _(none)_
    - :282 `expect` expected _no expected value_ _(none)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :285 `expect` expected _no expected value_ _(none)_
    - :289 `toContainText` expected `'captured in epoch'` _(literal)_
    - :290 `toHaveCount` expected `1` _(literal)_
- `post-compromise security: the exposed secret is still live until the Update, then is not` — e2e/claims.spec.ts:297
    - :304 `toContainText` expected `'no compromise recorded'` _(literal)_
    - :307 `toContainText` expected `'EXPOSED TO ATTACKER'` _(literal)_
    - :314 `toBe` expected `pre` _(expression)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :321 `toMatch` expected `LOCKOUT_PROMISE` _(expression)_
    - :322 `toHaveText` expected `/heal/i` _(regex)_
    - :326 `toHaveText` expected `String(before.epoch + 1)` _(expression)_
    - :327 `toContainText` expected `'The epoch secret changed.'` _(literal)_
    - :330 `toBe` expected `pre` _(expression)_
    - :332 `toBe` expected `pre` _(expression)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :338 `expect` expected _no expected value_ _(none)_
    - :339 `expect` expected _no expected value_ _(none)_
    - :340 `toMatch` expected `LOCKOUT_PROMISE` _(expression)_
    - :344 `expect` expected _no expected value_ _(none)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :346 `expect` expected _no expected value_ _(none)_
- `access control: only a current member can open a message sent after the removal` — e2e/claims.spec.ts:349
    - :357 `toContainText` expected `'No one has been removed yet'` _(literal)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :363 `toContainText` expected `'Bob'` _(literal)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :368 `toContainText` expected `'[ciphertext]'` _(literal)_
    - :372 `toBe` expected `state.epoch` _(expression)_
    - :373 `expect` expected _no expected value_ _(none)_
    - :377 `expect` expected _no expected value_ _(none)_
    - :378 `toBe` expected `'Meet at the safe house at 21:00.'` _(literal)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :382 `expect` expected _no expected value_ _(none)_
- `send: the transcript records the epoch, generation and ciphertext size of the real message` — e2e/claims.spec.ts:387
    - :395 `toContainText` expected `'An intended recipient can still read the message with the matching key.'` _(literal)_
    - :396 `toContainText` expected `'APPLICATION'` _(literal)_
    - :401 `toBe` expected `state.epoch` _(expression)_
    - :402 `toBe` expected `1` _(literal)_
    - :403 `toBe` expected `'Alice'` _(literal)_
    - :404 `toBe` expected `'0'` _(literal)_
    - :405 `expect` expected _no expected value_ _(none)_
    - :409 `toHaveLength` expected `32` _(literal)_
    - :411 `toBe` expected `message.length + 16` _(expression)_
    - :416 `toContainText` expected `'second'` _(literal)_
    - :418 `toBe` expected `state.epoch` _(expression)_
    - :420 `expect` expected _no expected value_ _(none)_
- `tree inspector: selecting a leaf names exactly the nodes that member can derive` — e2e/claims.spec.ts:425
    - :432 `toContainText` expected `'Alice · leaf 0'` _(literal)_
    - :438 `expect` expected _no expected value_ _(none)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :440 `toMatch` expected `/HPKE public key: [0-9a-f]{16}…/` _(regex)_
    - :444 `toBe` expected `0` _(literal)_
    - :445 `toHaveCount` expected `1` _(literal)_
    - :450 `toContainText` expected `'Alice · leaf 0'` _(literal)_
    - :454 `toContainText` expected `'node ${derivable[0]}'` _(expression)_
- `guided tour: the nine steps run the whole lifecycle and leave everything revealed` — e2e/claims.spec.ts:457
    - :475 `toHaveCount` expected `1` _(literal)_
    - :481 `toHaveText` expected _no expected value_ _(none)_
    - :484 `toHaveText` expected `titles[step]!` _(expression)_
    - :489 `toHaveText` expected `titles[step + 1]!` _(expression)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :499 `toHaveCount` expected `0` _(literal)_
    - :500 `toHaveCount` expected `0` _(literal)_
    - :503 `toBe` expected `4` _(literal)_
    - :504 `toEqual` expected `['Alice', 'Bob', 'Charlie']` _(expression)_
    - :507 `toContainText` expected _no expected value_ _(none)_
    - :510 `toContainText` expected `'locked out ✓'` _(literal)_
    - :511 `toContainText` expected `'The epoch secret changed.'` _(literal)_
    - :513 `toMatch` expected `LOCKOUT_PROMISE` _(expression)_
- `teaching scope describes the unsigned group and its simplified message flow` — e2e/claims.spec.ts:516
    - :518 `toContainText` expected `'Unsigned teaching subset'` _(literal)_
    - :519 `toContainText` expected `'without validating and consuming a separate KeyPackage'` _(literal)_
    - :520 `toContainText` expected `'first four bytes'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1910 bytes)
- `scripts/challenge-mutations.mjs` (1480 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18594 bytes):

```markdown
## What It Is

This project is a browser-first teaching subset of Messaging Layer Security (MLS) and TreeKEM mechanics from RFC 9420. It uses real TreeKEM, X25519, HKDF, and AES-GCM operations, but it is not a complete RFC 9420 implementation: Ed25519 credential signatures, authenticated handshake framing, and confirmation-tag construction/verification are omitted, so commits and application messages in the model are unsigned. The ratchet tree here is also the draft-era left-balanced shape, with exactly one leaf per member and `2n - 1` nodes; RFC 9420 section 4.1.1 defines the tree over `2^d` leaves ("A tree with 2^d leaves has 2^(d+1) - 1 nodes, including parent nodes"), padding the unused leaves and nodes as blank, so a 3-member group has 4 leaves and 7 nodes there against 3 and 5 here. The demo seals once per other active leaf. There are n − 1 path ciphertexts for a full n-member update. The schedule omits GroupContext and PSK binding; Welcome delivery and pre-join history are modeled centrally. The application sender uses a local nonce layout and omits protected sender data.
```

Full README: https://github.com/systemslibrarian/crypto-lab-mls-group/blob/HEAD/README.md

---

## WebAuthn

- **slug**: `crypto-lab-webauthn`
- **repo**: https://github.com/systemslibrarian/crypto-lab-webauthn
- **live**: https://systemslibrarian.github.io/crypto-lab-webauthn/
- **commit_sha**: `45f709fb91eb758310100fcc645eca1792c24966` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | KEY EXCHANGE  ·  **level**: intermediate  ·  **--accent**: #b58cff
- **MISSING FIELDS**: verification

**Name (H1)**: WebAuthn  — _read from src/ui.ts_

**Subtitle**: Readable simulator first · real browser API below  — _read from src/ui.ts_

**Description**: Start with an inspectable WebAuthn security-logic simulation using real ECDSA P-256 signatures but simplified JSON encoding, then fire phishing, replay, and clone attacks and watch the relevant relying-party check reject each one. The real navigator.credentials ceremony is a separate section below.  — _read from src/ui.ts_

**Why it matters**: A fake login page can collect a password. A passkey is scoped to an RP ID. The browser checks whether the origin is eligible to request it, and the server checks the signed RP ID hash and the reported origin.  — _read from src/ui.ts_

**Card copy**: Log in without a password using passkeys (FIDO2 and WebAuthn): verify an assertion, see why it is bound to the site's origin, how signature counters work, and the journey from passwords to passkeys.

**Chips**: WebAuthn · FIDO2 · Passkeys · Assertion

**Implements**: ECDSA `src/engine.ts:17`, P-256 `src/engine.ts:17`, SHA-256 `src/engine.ts:46`, WebAuthn `src/live.ts:311`

**Attacks shown**: _none derived_

**References**: Ed25519, Kerberos

**Standards body**: NIST, W3C

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-662-54970-4_25` — first seen README.md:112 (2×)
- `10.1109/sp61157.2025.00219` — first seen README.md:118 (2×)
- `10.1145/3576915.3623063` — first seen README.md:113 (2×)
- `10.17487/RFC9052` — first seen README.md:115 (2×)
- `10.17487/RFC9053` — first seen README.md:116 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:114 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:117 (2×)
- `doi.org/10.1007/978-3-662-54970-4_25` — first seen README.md:112 (2×)
- `doi.org/10.1109/sp61157.2025.00219` — first seen README.md:118 (3×)
- `doi.org/10.1145/3576915.3623063` — first seen README.md:113 (2×)
- `doi.org/10.17487/RFC9052` — first seen README.md:115 (2×)
- `doi.org/10.17487/RFC9053` — first seen README.md:116 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:114 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:117 (2×)
- `FIPS 180-4` — first seen README.md:77 (3×)
- `FIPS 186-5` — first seen README.md:117 (2×)
- `RFC 9052` — first seen README.md:115 (2×)
- `RFC 9053` — first seen README.md:116 (2×)

**README — What Can Go Wrong**:

```text
- Skipping the origin or RP ID check defeats phishing resistance — a look-alike origin must be rejected, which is the whole point of WebAuthn.
- Failing to validate a fresh, server-issued challenge allows a captured assertion to be replayed.
- When either the stored or returned signature counter is nonzero, a value that fails to advance is a potential cloning signal. Two zero counts supply no counter evidence. The relying party decides how to handle a warning.
- Trusting client-supplied values (origin, challenge) instead of comparing them against server-side expectations breaks the entire model.
- Hand-rolling CBOR/COSE and attestation parsing is error-prone; production verifiers should use vetted libraries (this demo deliberately models only the security logic, not the wire format).
```

**Claims tested** (e2e/claims.spec.ts, 3 test(s)):

- `the hero distinguishes the simulator from the real browser ceremony below` — e2e/claims.spec.ts:3
    - :7 `toHaveText` expected _no expected value_ _(none)_
    - :10 `toContainText` expected _no expected value_ _(none)_
    - :13 `toContainText` expected _no expected value_ _(none)_
    - :16 `toContainText` expected `'Run a real WebAuthn ceremony'` _(literal)_
    - :18 `toContainText` expected `'Everything above uses a simulated authenticator'` _(literal)_
    - :19 `toContainText` expected `'calls the actual browser WebAuthn API'` _(literal)_
- `clone signs its stale counter and preserves authenticated policy at width ${width}` — e2e/claims.spec.ts:23
    - :27 `toContainText` expected `'Stored credential'` _(literal)_
    - :29 `toHaveText` expected `'Authenticated'` _(literal)_
    - :33 `toHaveText` expected `'Rejected'` _(literal)_
    - :34 `toHaveCount` expected `1` _(literal)_
    - :35 `toHaveCount` expected `1` _(literal)_
    - :36 `toHaveText` expected `'Counter increasing'` _(literal)_
    - :37 `toHaveText` expected _no expected value_ _(none)_
    - :41 `toHaveText` expected `/^[0-9a-f]{64}\|5\|1$/` _(regex)_
    - :42 `toBeVisible` expected _no expected value_ _(none)_
    - :43 `toContainText` expected `'not extraction of a hardware passkey'` _(literal)_
    - :45 `toBe` expected `false` _(expression)_
- `the ceremony diagram shows the two signed inputs and what crosses to the RP` — e2e/claims.spec.ts:50
    - :53 `toHaveText` expected `'sign(authenticatorData ‖ SHA-256(clientDataJSON))'` _(literal)_
    - :54 `toHaveText` expected `'credential ID, authenticator data, client data and signature'` _(literal)_
    - :55 `toHaveText` expected `'origin'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1911 bytes)
- `scripts/challenge-mutations.mjs` (1679 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19865 bytes):

```markdown
## What It Is

A faithful model of the WebAuthn / FIDO2 passkey ceremony using **real ECDSA P-256 signatures** via the browser's Web Crypto API. A simulated authenticator generates a credential keypair bound to a relying party (RP), keeps the private key inside itself, and produces signed assertions on demand. A simulated server registers the public credential and verifies each assertion against five contextual checks: a fresh challenge, the origin the browser actually saw, the RP ID hash, the ECDSA signature itself, and a monotonic counter for clone detection. The same engine then drives four attacks — a phishing site, a replayed assertion, a wrong-relying-party request, and a cloned authenticator — so you can watch the specific check each attack trips on. This is **not** the full CBOR/COSE/attestation wire format; it models the *security-relevant logic* of WebAuthn — the parts you'd review in a relying-party verifier — without the byte-level encoding work that production libraries already do.

A WebAuthn assertion signs `authenticatorData || SHA-256(clientDataJSON)`. The browser supplies the credential ID, client data, authenticator data and signature to the relying party. The simulator uses a readable encoding. The real-passkey exercise parses the browser’s binary response. [W3C Web Authentication Level 3, §7.2](https://www.w3.org/TR/2026/REC-webauthn-3-20260825/#sctn-verifying-assertion)
```

Full README: https://github.com/systemslibrarian/crypto-lab-webauthn/blob/HEAD/README.md

---

## Blind Hello

- **slug**: `crypto-lab-blind-hello`
- **repo**: https://github.com/systemslibrarian/crypto-lab-blind-hello
- **live**: https://systemslibrarian.github.io/crypto-lab-blind-hello/
- **commit_sha**: `b97dfe7ce55f58f726870e894c8211ddee4fc4a4` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | PRIVACY  ·  **level**: intermediate  ·  **--accent**: #4338CA
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Blind Hello  — _read from index.html_

**Subtitle**: TLS Encrypted Client Hello · RFC 9849 · formerly draft-ietf-tls-esni  — _read from index.html_

**Description**: Builds real TLS 1.3 ClientHellos, seals the inner one with real HPKE, and puts both on a modeled wire so you can watch exactly which bytes a network observer reads — with and without ECH.  — _read from index.html_

**Why it matters**: A TLS connection can protect page contents while its first ClientHello reveals the hostname. ECH encrypts a private ClientHelloInner containing SNI and other parameters. An observer still sees the outer hello, destination IP and traffic pattern.  — _read from index.html_

**Card copy**: TLS 1.3 encrypts everything except the website name it sends first. Seal that first message with real HPKE and see what Encrypted Client Hello hides, what it can't, and why it needs encrypted DNS.

**Chips**: TLS 1.3 · ECH · HPKE · SNI

**Implements**: DHKEM `src/ech/hub.ts:22`, Encrypted Client Hello `src/ech/ech.ts:44`, HPKE `src/ech/ech.ts:196`

**Attacks shown**: _none derived_

**References**: AES, ChaCha20, ChaCha20-Poly1305, HKDF, Poly1305, SHA-256, TLS 1.3, X25519

**Standards body**: IETF

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1145/3372297.3417280` — first seen README.md:85 (2×)
- `10.1145/3548606.3559360` — first seen README.md:83 (2×)
- `10.14722/ndss.2020.24301` — first seen README.md:84 (2×)
- `10.17487/RFC8744` — first seen README.md:82 (2×)
- `10.17487/RFC9180` — first seen README.md:81 (2×)
- `10.17487/RFC9846` — first seen README.md:79 (2×)
- `10.17487/RFC9849` — first seen README.md:80 (2×)
- `10.2478/popets-2021-0078` — first seen README.md:86 (2×)
- `doi.org/10.1145/3372297.3417280` — first seen README.md:85 (2×)
- `doi.org/10.1145/3548606.3559360` — first seen README.md:83 (2×)
- `doi.org/10.14722/ndss.2020.24301` — first seen README.md:84 (2×)
- `doi.org/10.17487/RFC8744` — first seen README.md:82 (2×)
- `doi.org/10.17487/RFC9180` — first seen README.md:81 (2×)
- `doi.org/10.17487/RFC9846` — first seen README.md:79 (2×)
- `doi.org/10.17487/RFC9849` — first seen README.md:80 (2×)
- `doi.org/10.2478/popets-2021-0078` — first seen README.md:86 (2×)
- `RFC 6066` — first seen src/ech/clienthello.ts:43 (1×)
- `RFC 7301` — first seen src/ech/clienthello.ts:51 (1×)
- `RFC 7858` — first seen src/ui/deployment.ts:46 (1×)
- `RFC 8484` — first seen src/ui/deployment.ts:46 (1×)
- `RFC 8744` — first seen README.md:7 (4×)
- `RFC 9180` — first seen README.md:7 (11×)
- `RFC 9460` — first seen README.md:19 (6×)
- `RFC 9846` — first seen README.md:7 (5×)
- `RFC 9849` — first seen README.md:7 (16×)
- `rfc9849` — first seen README.md:7 (9×)

**README — What Can Go Wrong**:

```text
- **Plaintext DNS next to ECH** — the lookup for the ECH key announces the name ECH exists to hide. The protection is spent before TLS starts.
- **Stale ECHConfig** — DNS caches outlive key rotations; RFC 9849 describes trial decryption plus authenticated retry_configs. This lab models the authentication step; it does not implement the outer TLS handshake.
- **Tampered ECHConfig** — sealing to a corrupted key is a denial of ECH, not a disclosure: the decryption fails closed and the name stays inside the ciphertext.
- **Networks that block ECH** — dropping traffic can deny availability. After ECH rejection, [RFC 9849 §6.1.6](https://www.rfc-editor.org/rfc/rfc9849.html#section-6.1.6) requires public-name authentication of the outer handshake; authentication or handshake failure must fail and must not be treated as a secure signal to disable ECH. After successful authentication and handshake completion, the rejected connection is aborted before application data. Supported retry_configs guide a new ECH attempt. If no retry config has a supported version, the server omits the ECH extension in EncryptedExtensions, or an earlier TLS version was negotiated, the authenticated result can securely disable ECH and guide a new connection without it.
- **Unauthenticated DNS configuration** — an attacker can strip or substitute ECH configurations before an ECH attempt ([§10.2](https://www.rfc-editor.org/rfc/rfc9849.html#section-10.2)); this differs from dropping an attempted ECH connection.
- **Enterprise policy** — managed clients may disable ECH under implementation-specific policy ([§8.2](https://www.rfc-editor.org/rfc/rfc9849.html#section-8.2)). This is protocol guidance, not a browser-product fallback test.
- **Companion connections** — a page can load fonts, scripts or images from other hosts. Their destination IPs or visible hostnames can identify the page even when its primary connection uses ECH and encrypted DNS.
- **A dedicated IP** — ECH hides *which* site behind a shared provider; an IP hosting one site identifies itself.
- **A substituted config** — ECH's privacy is only as trustworthy as the channel that delivered the ECHConfig. An attacker who can forge that channel (plaintext DNS) hands the client their own key and reads the destination with valid cryptography. Exhibit 5 runs this live.
```

**Claims tested** (e2e/claims.spec.ts, 7 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:17
    - :17 `toBeVisible` expected _no expected value_ _(none)_
- `the on-ramp teaches a private ClientHelloInner, not SNI-only encryption` — e2e/claims.spec.ts:20
    - :25 `toBeVisible` expected _no expected value_ _(none)_
    - :26 `toContainText` expected `/private ClientHelloInner containing the hostname and other sensitive parameters/i` _(regex)_
    - :27 `toContainText` expected `/ECH encrypts (?:that |only |just )?one field/i` _(regex)_
- `the HPKE glossary distinguishes the seal from handshake acceptance` — e2e/claims.spec.ts:30
    - :34 `toContainText` expected `'seals the private ClientHelloInner'` _(literal)_
    - :35 `toContainText` expected `'the client also checks a transcript-derived signal'` _(literal)_
    - :36 `toContainText` expected `'The demo stops short of that handshake check'` _(literal)_
    - :37 `toHaveAttribute` expected `'href', 'https://www.rfc-editor.org/rfc/rfc9849.html#section-6.1.4'` _(expression)_
- `the observer verdict names the destination it was actually computed for` — e2e/claims.spec.ts:40
    - :51 `toContainText` expected `chosen, { timeout: 30_000 }` _(expression)_
- `changing the destination retires an observer verdict computed for the old one` — e2e/claims.spec.ts:54
    - :61 `toContainText` expected `first, { timeout: 30_000 }` _(expression)_
    - :66 `expect` expected _no expected value_ _(none)_
    - :71 `toContainText` expected `/retired/i, { timeout: 10_000 }` _(expression)_
    - :76 `toBeVisible` expected _no expected value_ _(none)_
- `a destination that has not changed does not retire a fresh verdict` — e2e/claims.spec.ts:79
    - :87 `toContainText` expected `current, { timeout: 30_000 }` _(expression)_
    - :91 `toContainText` expected `/retired/i` _(regex)_
- `rotating the server key retires the substitution result it invalidates` — e2e/claims.spec.ts:94
    - :102 `toContainText` expected `/honest server/i, { timeout: 30_000 }` _(expression)_
    - :113 `toContainText` expected `/retired/i, { timeout: 10_000 }` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 15570 bytes):

```markdown
**Follow the hostname from a plaintext ClientHello into an encrypted ClientHelloInner, and inspect what remains visible on the wire.**
```

Full README: https://github.com/systemslibrarian/crypto-lab-blind-hello/blob/HEAD/README.md

---

## Key Mirror

- **slug**: `crypto-lab-key-mirror`
- **repo**: https://github.com/systemslibrarian/crypto-lab-key-mirror
- **live**: https://systemslibrarian.github.io/crypto-lab-key-mirror/
- **commit_sha**: `9f231fc3898e7fc596bf55c0510a702b83e75ae2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #0F766E
- **MISSING FIELDS**: verification

**Name (H1)**: Key Mirror  — _read from index.html_

**Subtitle**: Key transparency · append-only Merkle log · IETF KEYTRANS context  — _read from index.html_

**Description**: A simulated directory can give Alice and Carol different keys for Bob. Use Merkle inclusion and consistency proofs to check each view, then compare signed evidence to see when a discrepancy can be detected.  — _read from index.html_

**Why it matters**: When a messenger gets a contact’s public key from a directory, it needs evidence that the key belongs to that contact. A dishonest directory can give different keys to different clients. Key transparency adds ways to check those answers. Detecting inconsistent views depends on which signed history clients can compare.  — _read from index.html_

**Card copy**: A key directory that lies to one user and tells another the truth, and the append-only Merkle log, consistency proofs and gossip that make the lie detectable.

**Chips**: Merkle Tree · VRF · Ed25519 · KEYTRANS

**Implements**: AES `src/e2ee/box.ts:63`, AES-GCM `src/e2ee/box.ts:63`, Diffie-Hellman `src/e2ee/box.ts:30`, Ed25519 `src/directory/client.ts:35`, HKDF `src/e2ee/box.ts:40`, Merkle tree `src/merkle/tree.ts:38`, SHA-256 `src/core/sha256.ts:3`, SHA-512 `src/vrf/ecvrf.ts:27`, X25519 `src/e2ee/box.ts:31`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Argon2 `src/merkle/ct-fixture.ts:6`, ECDH `src/e2ee/box.ts:2`, ECDSA `src/merkle/ct-fixture.ts:19`

**References**: Argon2, ECDH, Hash-to-curve, MLS, X3DH

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/cns.2015.7346853` — first seen README.md:147 (2×)
- `10.1109/sffcs.1999.814584` — first seen README.md:148 (2×)
- `10.1145/3319535.3363202` — first seen README.md:150 (2×)
- `10.1145/3548606.3560588` — first seen README.md:145 (2×)
- `10.14722/ndss.2015.23211` — first seen README.md:149 (2×)
- `10.14722/ndss.2023.24545` — first seen README.md:151 (2×)
- `10.17487/RFC6962` — first seen README.md:146 (2×)
- `10.56553/popets-2025-0170` — first seen README.md:152 (2×)
- `doi.org/10.1109/cns.2015.7346853` — first seen README.md:147 (3×)
- `doi.org/10.1109/sffcs.1999.814584` — first seen README.md:148 (2×)
- `doi.org/10.1145/3319535.3363202` — first seen README.md:29 (4×)
- `doi.org/10.1145/3548606.3560588` — first seen README.md:145 (2×)
- `doi.org/10.14722/ndss.2015.23211` — first seen README.md:149 (2×)
- `doi.org/10.14722/ndss.2023.24545` — first seen README.md:151 (2×)
- `doi.org/10.17487/RFC6962` — first seen README.md:146 (3×)
- `doi.org/10.56553/popets-2025-0170` — first seen README.md:50 (3×)
- `draft-ietf-keytrans-architecture-13` — first seen README.md:18 (5×)
- `FIPS 180-4` — first seen README.md:113 (1×)
- `NIST SP 800-38D` — first seen README.md:49 (1×)
- `RFC 5869` — first seen src/e2ee/box.ts:3 (1×)
- `RFC 6962` — first seen README.md:13 (14×)
- `RFC 7748` — first seen README.md:16 (3×)
- `RFC 9162` — first seen README.md:13 (4×)
- `RFC 9381` — first seen README.md:15 (3×)
- `rfc9381` — first seen README.md:28 (1×)

**README — What Can Go Wrong**:

```text
- **Local verification covers one view.** Two separately consistent histories can both pass a client’s local checks. Detecting that split requires evidence from both views.
- **Gossip compares views**: clients in disconnected groups may keep different views. Matching authenticated heads of the same epoch and size establish agreement for the pair. Different sizes or epochs need additional evidence. This exercise reports that comparison as inconclusive. Matching heads do not establish device, backup, or client-software security.
- **Past disclosure remains.** Comparing signed heads can expose an earlier discrepancy. It cannot restore the confidentiality of a message already read by the holder of the substituted key.
- **A refused message opening gives no cause on its own.** The classroom records when it deliberately flips a ciphertext bit. An ordinary refusal means the browser returned no plaintext, and calls for a retry or separate diagnosis.
- **Nonce management belongs to the protocol.** The sealed-box exercise samples 96-bit nonces for a short browser session. A deployed AES-GCM protocol must maintain per-key nonce uniqueness across all senders and restarts and bound collision risk if it samples nonces. [NIST SP 800-38D §§8–8.3](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-38d.pdf#page=26)
- **Monitoring requires participation**: each classroom button runs one audit. In [KEYTRANS Contact Monitoring, §4.1](https://datatracker.ietf.org/doc/html/draft-ietf-keytrans-architecture-13#section-4.1), the label owner’s client checks regularly in the background. A client that receives a recently added version checks back later to confirm that it stayed visible long enough for the owner to check. An inclusion proof establishes publication under a signed tree head. Deciding whether Bob authorized the key requires independent device or key-history records. Later verification depends on retaining the signed head and proof. The authorized-rotation example illustrates a notice that prompts the user to check the new binding against the device and rotation record. [Fischer et al., §6.2, p. 1049](https://doi.org/10.56553/popets-2025-0170) discuss uncertainty about when to repeat manual checks in their WhatsApp interview study.
- **Setup and availability are assumed**: the page supplies the directory’s signing key and stores anchors only for the current session. Deployed clients need an authenticated directory key, durable anchor storage, and a way to handle unavailable heads or proofs. Agreement between two heads cannot override a failed local check.
- **Key changes depend on account policy.** The classroom rotation supplies Bob’s authorization record and example device notes with approximate times. The notes come from the local record, while the proofs establish publication under the displayed head. [SEEMless, pp. 1642–1643](https://doi.org/10.1145/3319535.3363202) assumes users can recognize roughly when they changed their keys. [CONIKS §4.3.2](https://sns.cs.princeton.edu/assets/papers/2015-sec-melara.pdf#page=9) contrasts a default policy that allows recovery without a signature from the old key with a strict policy that requires that signature. The strict policy can prevent recovery when the old key is lost.
- **Retention limits historical checks.** The classroom rotation keeps both entries in memory. In [Parakeet’s secure compaction, p. 8](https://www.ndss-symposium.org/wp-content/uploads/2023/02/ndss2023_f545_paper.pdf#page=8), auditors check which old entries can be removed, and users have a window to check their histories before deletion. A later audit is limited to the records and proofs still available.
- **Proofs may be unavailable.** A provider can decline a lookup or withhold a tree head. In the Monitoring exercise, choose **Audit with one proof unavailable**. Bob verifies one binding against the authenticated head, and the missing second proof leaves the audit inconclusive. [CONIKS §6.3](https://www.useni
```

**Claims tested** (e2e/claims.spec.ts, 28 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:37
    - :37 `toHaveCount` expected `opts.malicious ? 1 : 0` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:40
    - :40 `toHaveCount` expected `opts.malicious ? 7 : 5` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:46
    - :46 `toBeDisabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:47
    - :47 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `expect` expected _no expected value_ _(none)_
- `exhibit 1 — honest directory: one ledger, one key, CONSISTENT verdict` — e2e/claims.spec.ts:60
    - :62 `toHaveText` expected `'Key Mirror'` _(literal)_
    - :66 `toHaveCount` expected `1` _(literal)_
    - :67 `toHaveText` expected `'The directory’s ledger (one for everyone)'` _(literal)_
    - :68 `toHaveCount` expected `0` _(literal)_
    - :71 `toBe` expected `await keyFromLog(page, 'Carol’s view')` _(expression)_
    - :73 `toContainText` expected _no expected value_ _(none)_
    - :76 `toContainText` expected `'INTERCEPTED'` _(literal)_
- `exhibit 1 — malicious directory: two ledgers, two roots, two answers, INTERCEPTED verdict` — e2e/claims.spec.ts:79
    - :86 `toHaveCount` expected `2` _(literal)_
    - :88 `toHaveLength` expected `2` _(literal)_
    - :89 `toBe` expected `roots[1]` _(expression)_
    - :94 `toHaveCount` expected `1` _(literal)_
    - :95 `toContainText` expected `'Mallory’s key'` _(literal)_
    - :100 `toBe` expected `lieKey` _(expression)_
    - :101 `toBe` expected `carolKey` _(expression)_
    - :107 `toBe` expected `honestBobKey` _(expression)_
    - :109 `toContainText` expected _no expected value_ _(none)_
    - :113 `toContainText` expected _no expected value_ _(none)_
    - :117 `toContainText` expected _no expected value_ _(none)_
- `exhibit 1 — crypto counters are internally consistent (${malicious ? 'malicious' : 'honest'})` — e2e/claims.spec.ts:123
    - :132 `expect` expected _no expected value_ _(none)_
    - :138 `toBe` expected `validLines` _(expression)_
    - :143 `toBe` expected `malicious ? 3 : 2` _(expression)_
    - :144 `toBe` expected `seals + tags` _(expression)_
- `exhibit 1 — bit-flip in transit is caught by the tag (${malicious ? 'malicious' : 'honest'})` — e2e/claims.spec.ts:149
    - :158 `expect` expected _no expected value_ _(none)_
    - :162 `toBe` expected `1` _(literal)_
    - :163 `expect` expected _no expected value_ _(none)_
    - :165 `toBe` expected `malicious ? 'Mallory' : 'Bob'` _(expression)_
    - :168 `toContainText` expected _no expected value_ _(none)_
    - :171 `toContainText` expected `'The exercise changed one bit'` _(literal)_
    - :172 `toContainText` expected `'INTERCEPTED, UNDETECTED'` _(literal)_
    - :175 `toContainText` expected `'decryption REJECTED'` _(literal)_
    - :176 `toBeVisible` expected _no expected value_ _(none)_
    - :191 `expect` expected _no expected value_ _(none)_
    - :199 `toBe` expected `real.length` _(expression)_
    - :200 `toBe` expected `ok.length` _(expression)_
- `exhibit 2 — layers 0-3: every crypto check passes and the lie survives all of them` — e2e/claims.spec.ts:204
    - :211 `toContainText` expected _no expected value_ _(none)_
    - :217 `toBe` expected `total` _(expression)_
    - :219 `toBe` expected `[0, 1, 3, 4][layer] * 2` _(expression)_
    - :221 `expect` expected _no expected value_ _(none)_
    - :222 `toContainText` expected _no expected value_ _(none)_
    - :228 `expect` expected _no expected value_ _(none)_
- `exhibit 2 — layer 4 gossip proves equivocation from two validly signed heads` — e2e/claims.spec.ts:232
    - :240 `toHaveLength` expected `2` _(literal)_
    - :242 `expect` expected _no expected value_ _(none)_
    - :245 `toBe` expected `epochs[1]` _(expression)_
    - :247 `expect` expected _no expected value_ _(none)_
    - :249 `toContainText` expected _no expected value_ _(none)_
    - :252 `toContainText` expected _no expected value_ _(none)_
    - :259 `toBe` expected `6` _(literal)_
    - :260 `toBe` expected `total` _(expression)_
    - :261 `toContainText` expected `'6/6 crypto checks passed'` _(literal)_
- `exhibit 2 — honest directory: no equivocation at any layer` — e2e/claims.spec.ts:264
    - :271 `toContainText` expected `'Roots match for this pair of authenticated heads'` _(literal)_
    - :273 `toBeVisible` expected _no expected value_ _(none)_
    - :275 `toContainText` expected `'LIE UNDETECTED'` _(literal)_
    - :278 `toBe` expected `0` _(literal)_
- `exhibit 2 — an anchored client sees consistency PASS across the fork` — e2e/claims.spec.ts:282
    - :288 `toContainText` expected `'Alice: size'` _(literal)_
    - :294 `toContainText` expected `'Alice’s consistency check passed for her own view'` _(literal)_
    - :295 `expect` expected _no expected value_ _(none)_
    - :300 `toBe` expected `8` _(literal)_
    - :301 `toBe` expected `total` _(expression)_
    - :302 `toContainText` expected `'LIE UNDETECTED at layer 3'` _(literal)_
- `exhibit 3 — honest append reconstructs both roots byte-for-byte` — e2e/claims.spec.ts:307
    - :310 `toBeEnabled` expected _no expected value_ _(none)_
    - :315 `toHaveCount` expected `nodes` _(expression)_
    - :317 `toContainText` expected `'APPEND PROVEN — the old leaves are an unchanged prefix'` _(literal)_
    - :318 `toBeVisible` expected _no expected value_ _(none)_
    - :319 `toBeVisible` expected _no expected value_ _(none)_
    - :321 `toBe` expected `0` _(literal)_
    - :322 `toBe` expected `0` _(literal)_
- `exhibit 3 — forked history fails closed, and says which root did not match` — e2e/claims.spec.ts:325
    - :328 `toBeEnabled` expected _no expected value_ _(none)_
    - :332 `toHaveCount` expected `nodes` _(expression)_
    - :334 `toBeVisible` expected _no expected value_ _(none)_
    - :335 `toBeVisible` expected _no expected value_ _(none)_
    - :337 `toContainText` expected _no expected value_ _(none)_
    - :341 `expect` expected _no expected value_ _(none)_
- `exhibit 3 — stepping one row at a time reaches the same verdict` — e2e/claims.spec.ts:344
    - :347 `toBeEnabled` expected _no expected value_ _(none)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :351 `toBeDisabled` expected _no expected value_ _(none)_
    - :352 `toContainText` expected `'APPEND PROVEN'` _(literal)_
- `exhibit 4 — the tree slot the page shows is the one its own beta implies` — e2e/claims.spec.ts:357
    - :368 `toMatch` expected `/^[0-9a-f]{128}$/` _(regex)_
    - :369 `toMatch` expected `/^[0-9a-f]{160}$/` _(regex)_
    - :374 `toBe` expected `expected` _(expression)_
    - :376 `toContainText` expected `'valid'` _(literal)_
    - :377 `toContainText` expected `'INVALID'` _(literal)_
- `exhibit 4 — the observer list counts and sorts what it claims` — e2e/claims.spec.ts:380
    - :384 `toBe` expected `baseline` _(expression)_
    - :390 `toBe` expected `baseline` _(expression)_
    - :392 `toHaveLength` expected `after` _(expression)_
    - :394 `toHaveCount` expected `0` _(literal)_
    - :395 `toBeVisible` expected _no expected value_ _(none)_
    - :399 `toEqual` expected `[...labels].sort()` _(expression)_
    - :402 `toBeDisabled` expected _no expected value_ _(none)_
    - :403 `toBeVisible` expected _no expected value_ _(none)_
    - :404 `toHaveCount` expected `0` _(literal)_
    - :406 `toBe` expected `baseline` _(expression)_
    - :407 `toHaveCount` expected `1` _(literal)_
    - :408 `toContainText` expected `'label proved by the directory'` _(literal)_
    - :413 `toEqual` expected `[]` _(expression)_
- `exhibit 4 — one flipped bit in the proof is rejected` — e2e/claims.spec.ts:416
    - :418 `toBeDisabled` expected _no expected value_ _(none)_
    - :420 `toBeEnabled` expected _no expected value_ _(none)_
    - :423 `toContainText` expected _no expected value_ _(none)_
    - :426 `toContainText` expected _no expected value_ _(none)_
    - :429 `toBeVisible` expected _no expected value_ _(none)_
- `exhibit 5 — honest log: the audit recognizes every verified binding` — e2e/claims.spec.ts:434
    - :440 `toContainText` expected `'check the available key history'` _(literal)_
    - :442 `toHaveCount` expected `claimed` _(expression)_
    - :443 `toHaveCount` expected `0` _(literal)_
    - :446 `toHaveLength` expected `claimed` _(expression)_
    - :447 `expect` expected _no expected value_ _(none)_
    - :449 `toContainText` expected `'All checked bindings in this view have recognized keys'` _(literal)_
    - :452 `toEqual` expected `[]` _(expression)_
- `exhibit 5 — malicious log: the planted key is found, with its inclusion proof` — e2e/claims.spec.ts:455
    - :462 `toHaveCount` expected `claimed` _(expression)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :469 `expect` expected _no expected value_ _(none)_
    - :470 `toBe` expected `planted` _(expression)_
    - :472 `toBe` expected `await panel.locator('.checklist li:not(.check-fail)').count()` _(expression)_
    - :474 `toContainText` expected `'unrecognized key'` _(literal)_
    - :476 `toContainText` expected `'verifies ✓'` _(literal)_
    - :477 `toContainText` expected _no expected value_ _(none)_
    - :480 `toContainText` expected `'Check authorized devices and rotation history'` _(literal)_
- `KEYTRANS status note (README, December 2026)` — e2e/claims.spec.ts:508
- `(a) source ID and official Datatracker link` — e2e/claims.spec.ts:513
    - :514 `expect` expected _no expected value_ _(none)_
    - :515 `expect` expected _no expected value_ _(none)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :517 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_
- `(b) date observed and classification label` — e2e/claims.spec.ts:520
    - :521 `expect` expected _no expected value_ _(none)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :523 `expect` expected _no expected value_ _(none)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :525 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats: not a published RFC, architecture only, no wire-format conformance` — e2e/claims.spec.ts:528
    - :530 `expect` expected _no expected value_ _(none)_
    - :531 `expect` expected _no expected value_ _(none)_
    - :532 `expect` expected _no expected value_ _(none)_
    - :533 `toMatch` expected `/\bRFC \d{4,5}\b/` _(regex)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :536 `expect` expected _no expected value_ _(none)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:539
    - :542 `toBe` expected `false` _(expression)_
- `(e) lab outputs are unchanged` — e2e/claims.spec.ts:546
    - :558 `toBe` expected `baseline.sha256` _(expression)_
    - :559 `toBe` expected `baseline.textContentLength` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1937 bytes)
- `scripts/challenge-mutations.mjs` (1449 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 26887 bytes):

```markdown
**Key transparency · flat binding log · IETF KEYTRANS comparison**

A key directory that can lie to one user and tell the truth to another, and the append-only Merkle structure plus gossip that makes the lie detectable.
```

Full README: https://github.com/systemslibrarian/crypto-lab-key-mirror/blob/HEAD/README.md

---

## SPDZ Forge

- **slug**: `crypto-lab-spdz-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-spdz-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-spdz-forge/
- **commit_sha**: `3b141c2ac545777ebf9d9c4814d2ccdbed9e85f2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #b45309
- **MISSING FIELDS**: claims, verification

**Name (H1)**: SPDZ Forge  — _read from index.html_

**Subtitle**: Malicious-secure arithmetic MPC · Beaver triples · MACs  — _read from index.html_

**Description**: Three parties multiply secret-shared numbers. A MAC check helps decide whether to accept the result or abort.  — _read from index.html_

**Why it matters**: Hospitals, banks, and ad platforms already run joint computations on data none of them will show the others. Semi-honest security assumes parties follow the protocol. Malicious security protects the specified computation even when parties deviate, under the protocol's assumptions. The protocol can abort without producing an accepted result.  — _read from index.html_

**Card copy**: Run authenticated sharing, Beaver multiplication, and tamper checks. Explore a bounded Off-Key selective-failure fixture and a separate synthetic Z₁₇ trace showing why a delayed check can expose a dependent hash before abort.

**Chips**: SPDZ · Beaver Triples · SPDZ MACs · Dishonest Majority · Selective Failure

**Implements**: SHA-256 `src/spdz/cavp-sha256-vectors.ts:37`

**Attacks shown**: Selective failure `src/ui/panels/offkey.ts:128`

**References**: Garbled circuits, Oblivious transfer, One-time pad, Shamir secret sharing

**Standards body**: NIST

**Implementation**: local TypeScript BigInt field arithmetic / WebCrypto SHA-256 commitments

**Spec citations, exactly as written**:

- `10.1007/3-540-46766-1_34` — first seen README.md:115 (4×)
- `10.1007/978-3-032-25324-8_16` — first seen README.md:161 (2×)
- `10.1007/978-3-642-32009-5_38` — first seen README.md:157 (2×)
- `10.1007/978-3-642-40203-6_1` — first seen README.md:159 (2×)
- `10.1109/sp61157.2025.00176` — first seen README.md:162 (2×)
- `10.1145/2976749.2978357` — first seen README.md:163 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:164 (2×)
- `CRYPTO ’91` — first seen README.md:158 (2×)
- `CRYPTO 1991` — first seen README.md:115 (1×)
- `CRYPTO 2012` — first seen README.md:114 (3×)
- `doi.org/10.1007/3-540-46766-1_34` — first seen README.md:158 (2×)
- `doi.org/10.1007/978-3-032-25324-8_16` — first seen README.md:161 (3×)
- `doi.org/10.1007/978-3-642-32009-5_38` — first seen README.md:157 (2×)
- `doi.org/10.1007/978-3-642-40203-6_1` — first seen README.md:159 (2×)
- `doi.org/10.1109/sp61157.2025.00176` — first seen README.md:162 (2×)
- `doi.org/10.1145/2976749.2978357` — first seen README.md:163 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:164 (2×)
- `ePrint 2026/2533` — first seen README.md:74 (5×)
- `eprint.iacr.org/2011/535` — first seen README.md:114 (2×)
- `eprint.iacr.org/2016/505` — first seen README.md:116 (2×)
- `eprint.iacr.org/2017/1230` — first seen README.md:117 (2×)
- `eprint.iacr.org/2026/234` — first seen src/student-challenge.ts:39 (1×)
- `eprint.iacr.org/2026/2533` — first seen README.md:74 (6×)
- `EUROCRYPT 2018` — first seen README.md:117 (1×)
- `EUROCRYPT 2026` — first seen README.md:23 (5×)
- `FIPS 180-4` — first seen README.md:164 (2×)

**README — What Can Go Wrong**:

```text
- **Triple reuse** — the "d leaks nothing" argument requires a to be secret, uniform and single-use. With a fresh independent mask the public difference is uniform for fixed inputs and a fixed first mask. It matches the true input difference with probability 1/p. One match cannot establish reuse.
- **Skipping the MAC check** — the direct-reconstruction column only adds the shares and accepts their sum. Matching the classroom value does not establish integrity. The other column illustrates a local SPDZ-style check, while the published protocol also defines preprocessing and how parties communicate.
- **Trusting the dealer** — in this demo the dealer is honest by fiat; a malicious dealer could deal c ≠ a·b or leak α. Real SPDZ replaces the dealer with heavy cryptography (SHE + ZK proofs, or OT à la MASCOT).
- **Mixing authentication contexts** — a check can still detect incorrect arithmetic while its success/failure leaks a private predicate. Preserve the preprocessing protocol's key-binding state across every batch, thread and restart whose material may be combined; plaintext key shares alone do not provide that binding.
- **Letting two MAC checks run at once** — a failed check's opened shares sum to −α·(error), so a corrupt party that opens last learns α and, by never opening, keeps the check from formally failing. If a second check is still live the key is spent there. Kyster et al. found this in MP-SPDZ and SCALE-MAMBA; MP-SPDZ has since been patched by making the affected computations sequential, and SCALE-MAMBA is unmaintained and has not been. (FRESCO does not run output checks in parallel and was affected by a different, commitment-related issue, also since patched.) After any abort that may be cheating, discard everything authenticated under that key.
- **Fixing batch coefficients before the shares are sent** — a random-linear-combination check is only random to someone who commits to their openings before seeing the coefficients.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (13549 bytes)
- `scripts/challenge-mutations.mjs` (9150 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutations.mjs` (4641 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 33099 bytes):

```markdown
**Malicious-secure arithmetic MPC · Beaver triples · MACs**

Three parties multiply secret-shared numbers. A MAC check helps decide whether to accept the result or abort. A bounded research extension also shows why that correctness check can become a privacy oracle if an implementation mixes values authenticated under different reconstructed MAC keys.
```

Full README: https://github.com/systemslibrarian/crypto-lab-spdz-forge/blob/HEAD/README.md

---

## Ablation Wire

- **slug**: `crypto-lab-ablation-wire`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ablation-wire
- **live**: https://systemslibrarian.github.io/crypto-lab-ablation-wire/
- **commit_sha**: `41a99c2fbe3ad07015c31a6469afc48e5c94884b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ATTACKS | POST-QUANTUM  ·  **level**: intermediate  ·  **--accent**: #4c7bb8
- **MISSING FIELDS**: claims, verification, limitations

**Name (H1)**: Ablation Wire  — _read from web/index.html_

**Subtitle**: Layer ablation console · key agreement · AEAD · peer authentication · ratchet  — _read from web/index.html_

**Description**: The 1942 code-talker stack was three layers deep. Switch them off one at a time and watch what an adversary actually recovers — the point is to find out which layer was load-bearing, not to build a secure channel.  — _read from web/index.html_

**Why it matters**: Real channels stack protections the same way, and a layer can look protective while contributing nothing. Popular retellings credit the rare language; the record credits the codebook. Asking what each protection contributes, and testing what happens when it disappears, is how you find the layer a channel rests on.  — _read from web/index.html_

**Card copy**: The 1942 Navajo code-talker stack rebuilt on modern primitives, with every layer independently switchable — turn one off and discover which was actually load-bearing.

**Chips**: X-Wing KEM · AES-256-GCM · Transcript Binding · Rust/WASM

**Implements**: AES-GCM `codetalker-core/src/aead.rs:5`, ChaCha20-Poly1305 `codetalker-core/src/aead.rs:6`, Ed25519 `codetalker-core/src/identity.rs:172`, HKDF `codetalker-core/src/kdf.rs:4`, ML-DSA `codetalker-core/src/identity.rs:221`, ML-KEM `codetalker-core/src/kem.rs:253`, SHA-256 `codetalker-core/src/kdf.rs:5`, X25519 `codetalker-core/src/kem.rs:97`

**Attacks shown**: Discrete log `TEACHING.md:243`, Known-plaintext attack `README.md:311`, Man-in-the-middle `web/index.html:2493`, Nonce reuse `web/index.html:1344`

**References**: AES, ChaCha20, DHKEM, Diffie-Hellman, Double Ratchet, EC point arithmetic, Pairing, Poly1305, SHA-3, SHAKE

**Standards body**: IETF, NIST

**Implementation**: Rust crates / WASM

**Spec citations, exactly as written**:

- `10.1145/1180405.1180435` — first seen README.md:550 (2×)
- `10.17487/RFC5869` — first seen README.md:548 (2×)
- `10.17487/RFC7748` — first seen README.md:546 (2×)
- `10.17487/RFC8032` — first seen README.md:547 (2×)
- `10.17487/RFC8439` — first seen README.md:549 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:544 (2×)
- `10.6028/NIST.FIPS.204` — first seen README.md:545 (2×)
- `10.62056/a3qj89n4e` — first seen README.md:543 (2×)
- `doi.org/10.1145/1180405.1180435` — first seen README.md:550 (3×)
- `doi.org/10.17487/RFC5869` — first seen README.md:548 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:546 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:547 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:549 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:544 (2×)
- `doi.org/10.6028/NIST.FIPS.204` — first seen README.md:545 (2×)
- `doi.org/10.62056/a3qj89n4e` — first seen README.md:543 (3×)
- `FIPS 203` — first seen README.md:297 (4×)
- `FIPS 204` — first seen README.md:214 (3×)
- `RFC 5869` — first seen README.md:290 (3×)
- `RFC 7748` — first seen README.md:291 (3×)
- `RFC 8032` — first seen README.md:213 (4×)
- `RFC 8439` — first seen README.md:295 (3×)
- `RFC 9180` — first seen README.md:213 (1×)

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `panel/mutation-evidence-challenge.json` (1896 bytes)
- `panel/scripts/challenge-mutations.mjs` (1644 bytes)
- `panel/scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 38052 bytes):

```markdown
The codetalker stack — the 1942 Navajo code-talker stack rebuilt on modern
primitives, with every layer independently switchable. The internal crates are
`codetalker-core` and `codetalker-wasm`, and they keep those names.

The point is not to build a secure channel. It is to let a reader turn layers
off and discover which one was actually load-bearing.

**It teaches people to ask what each protection contributes, and to test what happens when it disappears.**
```

Full README: https://github.com/systemslibrarian/crypto-lab-ablation-wire/blob/HEAD/README.md

---

## Accumulator

- **slug**: `crypto-lab-accumulator`
- **repo**: https://github.com/systemslibrarian/crypto-lab-accumulator
- **live**: https://systemslibrarian.github.io/crypto-lab-accumulator/
- **commit_sha**: `c7bd9f9bd23b56d6285d5a0a91796cdbf06183ee` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | PRIVACY  ·  **level**: advanced  ·  **--accent**: #0ea5e9
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Accumulator  — _read from index.html_

**Subtitle**: RSA accumulator · dynamic membership · non-membership proofs  — _read from index.html_

**Description**: Prove a certificate is not  — _read from index.html_

**Why it matters**: Your browser needs one answer about one certificate, and a revocation list makes it download all of them. An accumulator replies with one fixed-size witness — 72 bytes at this page's toy parameters, a few hundred in production.  — _read from index.html_

**Card copy**: One fixed-size digest commits to a growing set. Prove a certificate is in it — or, the hard part, that it is not — with a short witness, then forge one with the trapdoor.

**Chips**: RSA Accumulator · Non-Membership Proofs · Strong RSA · Certificate Revocation

**Implements**: Merkle tree `src/merkle/merkle.ts:51`, SHA-256 `src/core/hashToPrime.ts:58`

**Attacks shown**: Factoring `src/ui/forge.ts:160`

**Comment-only (named in code comments, not executed)**: Miller–Rabin `src/core/primes.ts:6`, RSA `src/accumulator/accumulator.ts:2`

**References**: BBS+, Miller–Rabin, Pairing, RSA, Shor's algorithm

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-45539-6_1` — first seen README.md:284 (2×)
- `10.1007/3-540-45708-9_5` — first seen README.md:282 (2×)
- `10.1007/3-540-48285-7_24` — first seen README.md:280 (2×)
- `10.1007/3-540-69053-0_33` — first seen README.md:281 (2×)
- `10.1007/978-3-030-26948-7_20` — first seen README.md:286 (2×)
- `10.1007/978-3-540-72738-5_17` — first seen README.md:283 (2×)
- `10.1007/978-3-642-32009-5_37` — first seen README.md:285 (2×)
- `10.17487/RFC6962` — first seen README.md:287 (2×)
- `CRYPTO 2002` — first seen README.md:20 (4×)
- `CRYPTO 2012` — first seen README.md:285 (2×)
- `CRYPTO 2019` — first seen README.md:175 (4×)
- `doi.org/10.1007/3-540-45539-6_1` — first seen README.md:284 (2×)
- `doi.org/10.1007/3-540-45708-9_5` — first seen README.md:282 (2×)
- `doi.org/10.1007/3-540-48285-7_24` — first seen README.md:280 (2×)
- `doi.org/10.1007/3-540-69053-0_33` — first seen README.md:281 (3×)
- `doi.org/10.1007/978-3-030-26948-7_20` — first seen README.md:286 (2×)
- `doi.org/10.1007/978-3-540-72738-5_17` — first seen README.md:283 (3×)
- `doi.org/10.1007/978-3-642-32009-5_37` — first seen README.md:285 (2×)
- `doi.org/10.17487/RFC6962` — first seen README.md:287 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen src/ui/dom.ts:341 (1×)
- `eprint.iacr.org/2018/1188` — first seen src/ui/dom.ts:323 (1×)
- `EUROCRYPT ’93` — first seen README.md:280 (4×)
- `EUROCRYPT 1993` — first seen README.md:15 (2×)
- `EUROCRYPT 1997` — first seen README.md:17 (4×)
- `EUROCRYPT 2000` — first seen README.md:284 (2×)
- `FIPS 180-4` — first seen README.md:209 (2×)
- `fips180` — first seen src/ui/dom.ts:337 (1×)
- `RFC 6962` — first seen README.md:70 (7×)
- `RFC 9162` — first seen README.md:71 (3×)
- `rfc6962` — first seen README.md:70 (4×)
- `rfc9162` — first seen README.md:71 (4×)

**README — What Can Go Wrong**:

```text
- **A composite representative forges membership.** If an element can be represented by `e₁·e₂` for
  two real members, the honest verifier accepts it — the equation `w^e = A` is satisfied by any
  divisor of the exponent product. Primality of the representatives is the defence, and it lives in
  the element map, not in the verifier. Runnable in the forgery panel.
- **The trapdoor forges everything.** Knowing `p` and `q` means knowing the group order, which means
  being able to take `e`-th roots at will. There is no coding discipline that repairs this; the
  parameters have to be generated so that nobody holds them.
- **A collision in hash-to-prime is a forgery.** At the 64 bits used here that is roughly 2³² work.
  Real deployments use around 256-bit representatives.
- **A stale witness is a rejected witness.** In this lab, adding or deleting an element normally
  makes the cached witnesses stale against the new digest. The update rules repair still-valid
  membership or non-membership claims from public data, but somebody has to run them.
- **A witness says nothing about freshness.** It proves a statement about *a* digest, not about the
  current one. The digest still needs a signature and a validity window, exactly as a CRL does.
- **Witnesses are not zero-knowledge.** A membership witness is a function of every other member of
  the set.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1871 bytes)
- `scripts/challenge-mutations.mjs` (1397 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23375 bytes):

```markdown
**RSA accumulator · dynamic membership · non-membership proofs**

A cryptographic accumulator commits an entire set to one fixed-size number and lets anyone prove
that an element is in it — or, crucially, that an element is **not** in it — with a short witness.
This demo builds a real RSA accumulator in the browser, produces and verifies both kinds of proof,
keeps witnesses alive across additions and deletions, tries to forge them, and measures the whole
thing against a real Merkle tree.
```

Full README: https://github.com/systemslibrarian/crypto-lab-accumulator/blob/HEAD/README.md

---

## Card Trick

- **slug**: `crypto-lab-card-trick`
- **repo**: https://github.com/systemslibrarian/crypto-lab-card-trick
- **live**: https://systemslibrarian.github.io/crypto-lab-card-trick/
- **commit_sha**: `09e7d51096eb68af5d9d7e608b0402b52cd5ce5d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #ef4444
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Card Trick  — _read from index.html_

**Subtitle**: Five-card protocol · information-theoretic MPC · den Boer 1989  — _read from index.html_

**Description**: Cut five face-down cards and reveal only the AND of two secret bits.  — _read from index.html_

**Why it matters**: Most cryptography bets that attacks are too expensive. Here every possible secret looks identical — so computing power buys nothing.  — _read from index.html_

**Card copy**: Compute the AND of two private bits with five playing cards. A secret, uniform cut reveals only the answer under honest play; change the cut probabilities to measure how much extra the revealed row gives away.

**Chips**: den Boer 1989 · Five-Card Trick · Information-Theoretic · Two-Party AND

**Implements**: Five-card trick `src/cards/protocol.ts:2`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Garbled circuits `src/ui/comparePanel.ts:11`

**References**: Garbled circuits, Grover's algorithm, Oblivious transfer, One-time pad, Private set intersection, SHA-1, Shamir secret sharing

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-46885-4_23` — first seen README.md:235 (2×)
- `10.1007/978-3-642-34961-4_36` — first seen README.md:236 (2×)
- `10.1007/978-3-662-48797-6_32` — first seen README.md:237 (2×)
- `10.1145/28395.28420` — first seen README.md:240 (2×)
- `10.4230/LIPIcs.FUN.2021.17` — first seen README.md:239 (2×)
- `10.48550/arxiv.2511.05111` — first seen README.md:238 (3×)
- `ASIACRYPT 2012` — first seen README.md:187 (4×)
- `doi.org/10.1007/3-540-46885-4_23` — first seen README.md:235 (2×)
- `doi.org/10.1007/978-3-642-34961-4_36` — first seen README.md:236 (2×)
- `doi.org/10.1007/978-3-662-48797-6_32` — first seen README.md:237 (2×)
- `doi.org/10.1145/28395.28420` — first seen README.md:240 (2×)
- `doi.org/10.4230/LIPIcs.FUN.2021.17` — first seen README.md:239 (2×)
- `doi.org/10.48550/arxiv.2511.05111` — first seen README.md:238 (2×)
- `ePrint 2018/951` — first seen src/reading.ts:29 (1×)
- `eprint.iacr.org/2018/951` — first seen README.md:190 (4×)
- `EUROCRYPT ’89` — first seen README.md:235 (4×)
- `EUROCRYPT 1989` — first seen index.html:18 (1×)

**README — What Can Go Wrong**:

```text
| Failure | What happens | Where you can see it |
| --- | --- | --- |
| **The cut is not uniform** | Alice's two layouts sit three cut positions apart, so the rows Bob sees are the cut distribution and the cut distribution rotated by three. They match only when the distribution is invariant under rotation by 3 — and 3 generates Z5, so only the uniform cut qualifies. | *Break it*, every preset |
| **The cut is random but lopsided** | "Random" is not the requirement. A dealer who cuts by 0 or 1, each half the time, puts Alice's 0 on two rows and her 1 on two entirely different rows: disjoint supports, one look, 100%. | *Break it*, “Lazy dealer” |
| **The cut is nearly uniform** | Any bias loses perfect privacy. The size of the advantage varies continuously: four equally likely depths give Bob 62.5% success; weights of 9, 10, 10, 10 and 10 give 25/49, about 51.0%. With two independent cuts from the four-depth preset before one reveal, the net depths 0 through 4 occur 3, 3, 3, 4 and 3 times among 16 equally likely pairs. Bob’s best success rate is then 17/32 (53.125%). | *Break it*, “Almost uniform” |
| **A player peeks at a face-down card** | A peek can reveal extra information. What it reveals depends on the card and when it is seen. The proof assumes hidden faces, indistinguishable backs, correct placement and a secret uniform cut. | Stated in-page; deliberately not modelled |
| **A player miscommits** | Encoding the wrong bit changes the answer without changing anything an observer could detect. Correctness here assumes honest placement — this is an honest-but-curious protocol, not a malicious-secure one. | Stated in-page |
| **Confusing the output with a leak** | Bob holding 1 learns Alice's bit from the answer alone. Reporting that as a protocol leak is the standard way this gets explained badly, and it would make every AND protocol look broken. | *Privacy*, the two Bob cards |

---
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (36429 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24961 bytes):

```markdown
**Five-card protocol · information-theoretic MPC · den Boer 1989**

Two players compute the AND of their secret bits using five physical playing cards — no
electronics, no computational assumptions, security from shuffle indistinguishability
alone. In the Challenge, students write a short Python program that guesses Alice's bit
from one revealed row, and measure how often it is right when the dealer cuts uniformly,
by only four depths, or by only 0 or 1.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-card-trick/blob/HEAD/README.md

---

## DNSSEC Chain

- **slug**: `crypto-lab-dnssec-chain`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dnssec-chain
- **live**: https://systemslibrarian.github.io/crypto-lab-dnssec-chain/
- **commit_sha**: `22020f9508cd1c1b5539043f521ac969c74bfabd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: DNSSEC Chain  — _read from src/ui/app.ts_

**Subtitle**: Authenticated denial · RFC 4034 · RFC 5155  — _read from src/ui/app.ts_

**Description**: Validates a real chain from the IANA root trust anchor to a signed answer, then turns NSEC’s proof that a name does not exist into a complete list of the names that do.  — _read from src/ui/app.ts_

**Why it matters**: DNS decides where your traffic goes before any certificate is checked. DNSSEC is the second trust hierarchy that answers for it — and the proofs it uses to say “no” were what let anyone read a private zone out of a public nameserver.  — _read from src/ui/app.ts_

**Card copy**: DNSSEC has to sign statements about names that do not exist. Validate a real captured chain from the IANA root anchor, then list a zone's names from the NSEC3 proofs meant to deny them.

**Chips**: DNSSEC · NSEC3 · RRSIG · Zone Walking

**Implements**: ECDSA `src/dnssec/crypto.ts:221`, Ed25519 `src/dnssec/crypto.ts:244`, Ed448 `src/vectors/rfc.ts:88`, P-256 `src/dnssec/crypto.ts:160`, RSA `src/dnssec/crypto.ts:78`, SHA-1 `src/dnssec/crypto.ts:51`, SHA-256 `src/dnssec/crypto.ts:53`, SHA-384 `src/dnssec/crypto.ts:55`

**Attacks shown**: Dictionary attack `src/ui/panels/nsec3.ts:143`

**Comment-only (named in code comments, not executed)**: EdDSA `src/dnssec/crypto.ts:104`, MD5 `src/dnssec/keytag.ts:34`, P-384 `src/ui/panels/break.ts:18`

**References**: Encrypted Client Hello, Kerberos, MD5, Merkle tree, P-384, RSA-OAEP, SAML 2.0, SHA-512

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/NCA.2014.27` — first seen README.md:241 (2×)
- `10.1145/3658644.3670389` — first seen README.md:242 (2×)
- `10.14722/ndss.2015.23211` — first seen README.md:240 (2×)
- `10.17487/RFC4034` — first seen README.md:238 (2×)
- `10.17487/RFC4035` — first seen README.md:239 (2×)
- `10.17487/RFC6781` — first seen README.md:243 (2×)
- `10.17487/RFC6840` — first seen README.md:244 (2×)
- `10.17487/RFC8080` — first seen README.md:245 (2×)
- `doi.org/10.1109/NCA.2014.27` — first seen README.md:241 (2×)
- `doi.org/10.1145/3658644.3670389` — first seen README.md:242 (2×)
- `doi.org/10.14722/ndss.2015.23211` — first seen README.md:240 (2×)
- `doi.org/10.17487/RFC4034` — first seen README.md:238 (3×)
- `doi.org/10.17487/RFC4035` — first seen README.md:239 (2×)
- `doi.org/10.17487/RFC5155` — first seen src/student-challenge.ts:65 (1×)
- `doi.org/10.17487/RFC6781` — first seen README.md:243 (2×)
- `doi.org/10.17487/RFC6840` — first seen README.md:244 (2×)
- `doi.org/10.17487/RFC8080` — first seen README.md:245 (2×)
- `eprint.iacr.org/2014/582` — first seen README.md:31 (1×)
- `eprint.iacr.org/2017/099` — first seen README.md:31 (1×)
- `RFC 1035` — first seen README.md:203 (3×)
- `RFC 3110` — first seen src/dnssec/crypto.ts:21 (3×)
- `RFC 3597` — first seen src/dns/rdata.ts:453 (4×)
- `RFC 3755` — first seen src/dns/rdata.ts:217 (1×)
- `RFC 4033` — first seen README.md:28 (6×)
- `RFC 4034` — first seen README.md:19 (37×)
- `RFC 4035` — first seen README.md:24 (24×)
- `RFC 4470` — first seen README.md:27 (5×)
- `RFC 4648` — first seen src/dns/codec.ts:5 (2×)
- `RFC 5011` — first seen README.md:159 (1×)
- `RFC 5155` — first seen README.md:25 (22×)
- `RFC 6605` — first seen README.md:54 (5×)
- `RFC 6781` — first seen README.md:29 (3×)
- `RFC 6840` — first seen README.md:23 (11×)
- `RFC 6895` — first seen src/attack/walk.ts:31 (1×)
- `RFC 6944` — first seen src/dnssec/keytag.ts:38 (1×)
- `RFC 7129` — first seen README.md:45 (3×)
- `RFC 8080` — first seen README.md:47 (7×)
- `RFC 8901` — first seen README.md:45 (1×)
- `RFC 9276` — first seen README.md:45 (8×)
- `RFC 9824` — first seen README.md:46 (2×)
- `rfc4033` — first seen README.md:96 (1×)
- `rfc4035` — first seen README.md:39 (1×)
- `rfc5155` — first seen README.md:31 (1×)
- `rfc9824` — first seen README.md:46 (1×)

**README — What Can Go Wrong**:

```text
The failure modes this lab reproduces, and what each one actually is in the wild:

| Failure | What happened | Real-world cause |
| --- | --- | --- |
| `DS_MISMATCH` | The digest computed from the child zone name and DNSKEY record data does not match the parent’s DS. At the root, the comparison is against a configured trust anchor. | A key was rolled and the DS at the registrar was not updated. |
| `RRSIG_EXPIRED` | The signature's expiration is behind the validator's clock | A re-signing job stopped running, or a zone was frozen. Nothing is wrong with the maths. |
| `RRSIG_NOT_YET_VALID` | The inception is ahead of the validator's clock | Usually the *validator's* clock, not the zone's. A device with no working time source cannot validate DNSSEC at all. |
| `KEYTAG_MISMATCH` | No key in the zone claims to be the signer | A DS pointing at a removed key, or a resolver holding a cached DS from before a KSK roll. |
| `SIGNER_NAME_MISMATCH` | A neighbouring zone signed these records | Rejecting this is what stops any zone speaking for any other. |
| `SIGNATURE_INVALID` | The bytes offered are not the bytes signed | An on-path attacker rewriting an answer — the only entry here that is genuinely an attack rather than an operational mistake. |
| `NSEC_PROOF_INVALID` | The denial does not span the name it claims to deny | A validator that skipped the interval check would accept a forged NXDOMAIN built from any valid NSEC in the zone. |
| `ALG_UNSUPPORTED` | This validator cannot judge a real algorithm | Reported separately, and deliberately: reporting it as a forgery blames the zone for the validator's gap. |
| `INSECURE` | The parent proved there is no DS | **Not a failure.** The chain ended legitimately. |

Three that are subtler, and are called out in the page rather than smoothed over:

- **Opt-Out weakens what a covering NSEC3 proves.** With the flag set, an unsigned delegation may sit inside a covered gap with no record of its own. That is what keeps `.com`'s NSEC3 chain proportional to the number of *signed* domains — and it means a covering record proves less than it appears to.
- **Online signing trades one risk for another.** A minimally covering denial withholds the next existing name, although direct queries can still confirm guessed names. This design keeps a signing key online and can require a signature for each new denial. That is the property offline signing existed to avoid, and it makes a query-flood into a signature-flood.
- **The wildcard half of an NXDOMAIN proof is not optional.** A denial that shows only a covering NSEC, without also showing that no wildcard could have answered, lets an attacker turn a real wildcard answer into a forged NXDOMAIN. This lab checks both halves and shows both.

---
```

**Claims tested** (e2e/claims.spec.ts, 27 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `toHaveAttribute` expected `'data-status', 'SECURE'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:40
    - :40 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toHaveAttribute` expected `attribute, 'pending'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `toHaveAttribute` expected `'data-state', 'complete'` _(expression)_
- `the walk transcript links up: every row starts where the previous one pointed` — e2e/claims.spec.ts:59
    - :65 `toHaveAttribute` expected `'data-complete', 'true'` _(expression)_
    - :70 `expect` expected _no expected value_ _(none)_
    - :80 `toBe` expected _no expected value_ _(none)_
    - :86 `toBe` expected `parsed[0]?.discovered` _(expression)_
    - :87 `toBe` expected `'demo.example.'` _(literal)_
    - :91 `toBe` expected `names.length` _(expression)_
    - :96 `toBe` expected `parsed.length` _(expression)_
    - :97 `toBe` expected `parsed.length` _(expression)_
    - :101 `expect` expected _no expected value_ _(none)_
    - :102 `expect` expected _no expected value_ _(none)_
- `unguessable names are recovered by the walk exactly as completely` — e2e/claims.spec.ts:105
    - :109 `toHaveAttribute` expected `'data-found', '0'` _(expression)_
    - :111 `toHaveAttribute` expected `'data-complete', 'true'` _(expression)_
    - :116 `expect` expected _no expected value_ _(none)_
- `the digest the page computes equals the digest IANA publishes` — e2e/claims.spec.ts:121
    - :130 `expect` expected _no expected value_ _(none)_
    - :139 `toContainText` expected `'matches a configured root anchor'` _(literal)_
    - :140 `toContainText` expected `'Configured root trust anchor'` _(literal)_
    - :141 `toContainText` expected `'Published by the parent'` _(literal)_
    - :142 `toContainText` expected `'vouched for by the parent'` _(literal)_
    - :144 `toHaveLength` expected `2` _(literal)_
    - :149 `toBe` expected `configuredAnchor` _(expression)_
    - :151 `expect` expected _no expected value_ _(none)_
    - :152 `toHaveCount` expected `1` _(literal)_
    - :156 `toContainText` expected `'vouched for by the parent'` _(literal)_
    - :157 `toContainText` expected `'Published by the parent'` _(literal)_
    - :158 `toContainText` expected `'Configured root trust anchor'` _(literal)_
    - :161 `toEqual` expected `[]` _(expression)_
- `the per-run octet counts add up to the total the signature check reports` — e2e/claims.spec.ts:166
    - :177 `expect` expected _no expected value_ _(none)_
    - :186 `expect` expected _no expected value_ _(none)_
    - :187 `toBe` expected `stated` _(expression)_
    - :192 `toBe` expected `lengths.length - 1` _(expression)_
- `each break produces the failure the page said it would` — e2e/claims.spec.ts:197
    - :203 `expect` expected _no expected value_ _(none)_
    - :215 `toBe` expected `expected` _(expression)_
    - :218 `toHaveCount` expected `0` _(literal)_
    - :219 `toHaveAttribute` expected `'data-status', 'SECURE'` _(expression)_
    - :224 `toBe` expected `expected` _(expression)_
    - :228 `toMatch` expected `/RFC \d{4}/` _(regex)_
- `an unsupported algorithm is INDETERMINATE, never a forgery` — e2e/claims.spec.ts:233
    - :241 `toHaveAttribute` expected `'data-failure', 'ALG_UNSUPPORTED'` _(expression)_
    - :242 `toHaveAttribute` expected `'data-status', 'INDETERMINATE'` _(expression)_
    - :244 `toContainText` expected `'SIGNATURE_INVALID'` _(literal)_
- `INSECURE carries no failure code; the same delegation without a proof is BOGUS` — e2e/claims.spec.ts:249
    - :257 `toHaveAttribute` expected `'data-status', 'INSECURE'` _(expression)_
    - :258 `toHaveCount` expected `0` _(literal)_
    - :259 `toHaveCount` expected `0` _(literal)_
    - :264 `toHaveAttribute` expected `'data-status', 'INSECURE'` _(expression)_
    - :265 `toHaveCount` expected `0` _(literal)_
    - :269 `toContainText` expected `'The proof above says so'` _(literal)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :273 `toContainText` expected _no expected value_ _(none)_
    - :283 `toHaveAttribute` expected `'data-status', 'BOGUS'` _(expression)_
    - :284 `toHaveCount` expected `0` _(literal)_
- `the recovery rate, the chips and the hash count all agree` — e2e/claims.spec.ts:289
    - :305 `toBe` expected `rate` _(expression)_
    - :310 `toBe` expected `rate` _(expression)_
    - :315 `toHaveCount` expected `recovered` _(expression)_
    - :316 `toHaveCount` expected `zoneNames - recovered` _(expression)_
    - :319 `toBe` expected `candidates * (iterations + 1)` _(expression)_
    - :323 `expect` expected _no expected value_ _(none)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :329 `toMatch` expected `/\.demo\.example\.$/` _(regex)_
    - :336 `toContainText` expected `'are still susceptible to dictionary attacks'` _(literal)_
    - :337 `toContainText` expected _no expected value_ _(none)_
- `adding 150 iterations changes the cost and not the recovered set` — e2e/claims.spec.ts:342
    - :351 `toHaveAttribute` expected `'data-iterations', '150'` _(expression)_
    - :356 `toEqual` expected `[...before].sort()` _(expression)_
    - :358 `toBe` expected `hashesBefore * 151` _(expression)_
- `high-entropy labels recover nothing, and the page says why` — e2e/claims.spec.ts:361
    - :367 `toHaveAttribute` expected `'data-rate', '0'` _(expression)_
    - :368 `toHaveCount` expected `0` _(literal)_
    - :370 `toContainText` expected `'a statement about the names, not about NSEC3'` _(literal)_
- `the page states the NSEC3 claim in the direction that is true` — e2e/claims.spec.ts:373
    - :380 `toContainText` expected `'replaces trivial walking with an offline guessing problem'` _(literal)_
    - :381 `toContainText` expected `'Predictable labels remain recoverable despite added iterations'` _(literal)_
    - :384 `expect` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
- `changing the clock retires the previous verdict and names the new instant` — e2e/claims.spec.ts:390
    - :398 `expect` expected _no expected value_ _(none)_
    - :399 `toHaveAttribute` expected `'data-status', 'SECURE'` _(expression)_
    - :400 `toHaveCount` expected `0` _(literal)_
    - :406 `toHaveAttribute` expected `'data-status', 'BOGUS'` _(expression)_
    - :407 `toHaveCount` expected `0` _(literal)_
    - :410 `toBe` expected `firstStamp` _(expression)_
    - :411 `expect` expected _no expected value_ _(none)_
    - :412 `toContainText` expected `'RRSIG_EXPIRED'` _(literal)_
- `re-selecting the same clock does not change a fresh verdict` — e2e/claims.spec.ts:415
    - :421 `toBe` expected `before` _(expression)_
    - :422 `toHaveAttribute` expected `'data-status', 'SECURE'` _(expression)_
    - :423 `toHaveCount` expected `0` _(literal)_
- `a hidden tabpanel really is hidden, and really is empty` — e2e/claims.spec.ts:428
    - :438 `toEqual` expected `[]` _(expression)_
    - :443 `expect` expected _no expected value_ _(none)_
- `NEG-1: the page claims no confidentiality, and its own capture is the evidence` — e2e/claims.spec.ts:449
    - :456 `toContainText` expected `'never confidentiality'` _(literal)_
    - :457 `toContainText` expected `'travel in the clear'` _(literal)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :468 `expect` expected _no expected value_ _(none)_
    - :470 `toMatch` expected `/\bIN\s+A\s+\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/` _(regex)_
    - :472 `expect` expected _no expected value_ _(none)_
    - :476 `expect` expected _no expected value_ _(none)_
    - :477 `expect` expected _no expected value_ _(none)_
- `the ECH cross-link is stated as a protection, not as a dependency` — e2e/claims.spec.ts:480
    - :483 `toContainText` expected `'It is not.'` _(literal)_
    - :484 `toContainText` expected `'without requiring any verifiable authenticity or provenance'` _(literal)_
    - :485 `toContainText` expected `'an available protection for the ECHConfig, not the source of its authenticity'` _(literal)_
    - :488 `expect` expected _no expected value_ _(none)_
    - :489 `expect` expected _no expected value_ _(none)_
- `every rollover stage stays SECURE, and the key counts are what the stage means` — e2e/claims.spec.ts:494
    - :510 `toHaveAttribute` expected `'data-status', 'SECURE'` _(expression)_
    - :511 `toHaveAttribute` expected `'data-keys', keys` _(expression)_
    - :512 `toHaveAttribute` expected `'data-signatures', signatures` _(expression)_
    - :517 `toHaveCount` expected `Number(keys)` _(expression)_
    - :520 `toHaveCount` expected `1` _(literal)_
    - :530 `toHaveAttribute` expected `'data-status', 'BOGUS'` _(expression)_
- `the rollover panel cites the right RFC section and does not call the demo zone legal` — e2e/claims.spec.ts:533
    - :548 `toContainText` expected `'never remove a key until every DS'` _(literal)_
    - :549 `toContainText` expected `'RFC 6781 section 4.1.2'` _(literal)_
    - :550 `toContainText` expected `'4.1.1.1'` _(literal)_
    - :556 `toContainText` expected `'That is not a legal zone'` _(literal)_
    - :557 `toContainText` expected `'RFC 4035 section 2.2'` _(literal)_
    - :558 `toContainText` expected `'RFC 6840 section 5.11'` _(literal)_
    - :559 `toContainText` expected `'SHOULD accept any single valid path'` _(literal)_
    - :560 `toContainText` expected `'legal and occasionally done'` _(literal)_
- `the synthesized denial is shown as a trade, with its citations checked` — e2e/claims.spec.ts:565
    - :568 `toHaveAttribute` expected `'data-style', 'synthesized'` _(expression)_
    - :570 `toHaveAttribute` expected `'data-rcode', 'NOERROR'` _(expression)_
    - :572 `toHaveAttribute` expected `'data-nxproof', 'false'` _(expression)_
    - :575 `toContainText` expected `'names no neighbours'` _(literal)_
    - :576 `toContainText` expected `'can still test one guessed name'` _(literal)_
    - :577 `toContainText` expected `'leaks nothing'` _(literal)_
    - :579 `toContainText` expected `'TYPE128 in the type list is NXNAME'` _(literal)_
    - :582 `toContainText` expected `'private key lives on a machine that answers the internet'` _(literal)_
    - :586 `toHaveCount` expected `1` _(literal)_
    - :589 `expect` expected _no expected value_ _(none)_
    - :592 `toContainText` expected `'has no RFC'` _(literal)_
    - :595 `expect` expected _no expected value_ _(none)_
    - :602 `toHaveAttribute` expected `'data-style', 'precomputed'` _(expression)_
    - :603 `toContainText` expected `'How the synthesized answer is built'` _(literal)_
    - :604 `expect` expected _no expected value_ _(none)_
    - :607 `toContainText` expected `'What signing per query costs'` _(literal)_
- `the page says what it is not` — e2e/claims.spec.ts:612
    - :615 `toContainText` expected `'Not production crypto'` _(literal)_
    - :616 `toContainText` expected `'teaching demo'` _(literal)_
    - :617 `toContainText` expected `'pinned capture'` _(literal)_
    - :618 `toContainText` expected `'What it does NOT prove'` _(literal)_
    - :620 `toContainText` expected `'private keys are published in the repository on purpose'` _(literal)_
- `the separate dated root rollover validates with KSK-2024` — e2e/claims.spec.ts:623
    - :627 `toHaveAttribute` expected `'data-status', 'SECURE'` _(expression)_
    - :628 `toHaveAttribute` expected `'data-signer', '38696'` _(expression)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :631 `toContainText` expected `'root-only capture'` _(literal)_
- `signed answers and denial privacy have explicit limits` — e2e/claims.spec.ts:634
    - :636 `toContainText` expected `'the destination address is still unauthenticated'` _(literal)_
    - :637 `toContainText` expected `'chain from a configured trust anchor'` _(literal)_
    - :639 `toContainText` expected `'must be segregated or sharply time-limited'` _(literal)_
    - :640 `toContainText` expected `'must not be reused to satisfy a later query that requires validation'` _(literal)_
    - :641 `toContainText` expected `'rejects a denial response that mixes the two proof families'` _(literal)_
    - :642 `toContainText` expected `'December 2025 v1 preprint'` _(literal)_
    - :643 `toContainText` expected `'symbolic model'` _(literal)_
    - :644 `toHaveAttribute` expected `'href', 'https://arxiv.org/abs/2512.11431'` _(expression)_
    - :646 `toContainText` expected `'not a complete fix for enumeration'` _(literal)_
    - :648 `toContainText` expected `'Direct queries can still confirm guessed names'` _(literal)_
    - :650 `toContainText` expected `'separate online VRF key'` _(literal)_
    - :651 `toContainText` expected `'not a deployed DNSSEC standard'` _(literal)_
    - :652 `toContainText` expected `'827-byte average'` _(literal)_
    - :653 `toContainText` expected `'almost 64,000 purely negative queries per second'` _(literal)_
    - :654 `toContainText` expected `'24-thread, 40-vCPU experimental server'` _(literal)_
    - :655 `toContainText` expected `'not a current deployment benchmark'` _(literal)_
    - :656 `toHaveCount` expected `1` _(literal)_
    - :657 `toHaveCount` expected `1` _(literal)_
- `the Challenge is the last tab, keeps the program, and is in the address only while it is open` — e2e/claims.spec.ts:660
    - :664 `toHaveText` expected `'08 Challenge'` _(literal)_
    - :665 `expect` expected _no expected value_ _(none)_
    - :666 `toHaveCount` expected `0` _(literal)_
    - :669 `toHaveURL` expected `/#challenge$/` _(regex)_
    - :673 `toBeHidden` expected _no expected value_ _(none)_
    - :674 `toBe` expected `''` _(literal)_
    - :678 `expect` expected _no expected value_ _(none)_
    - :679 `toHaveURL` expected `/#challenge$/` _(regex)_
    - :680 `toHaveValue` expected `'# my own program'` _(literal)_
    - :682 `toBeVisible` expected _no expected value_ _(none)_
    - :683 `toBe` expected `''` _(literal)_
    - :688 `expect` expected _no expected value_ _(none)_
    - :689 `toHaveValue` expected `'# my own program'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (14553 bytes)
- `scripts/challenge-mutations.mjs` (9776 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 36157 bytes):

```markdown
Authenticated denial of existence, and the trust hierarchy it hangs off — in the browser, with real cryptography and a real captured chain.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-dnssec-chain/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-dnssec-chain/blob/HEAD/README.md

---

## Attestation Gate

- **slug**: `crypto-lab-attestation-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-attestation-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-attestation-gate/
- **commit_sha**: `f121e44a87387b12ad76d2a150399d88660478f5` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | PRIVACY  ·  **level**: advanced  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: verification

**Name (H1)**: Attestation Gate  — _read from src/ui/app.ts_

**Subtitle**: Remote attestation · RFC 9334 · TPM 2.0 Quote · Direct Anonymous Attestation  — _read from src/ui/app.ts_

**Description**: Extends a real measured boot into PCRs, signs a byte-exact TPMS_ATTEST over them, and  — _read from src/ui/app.ts_

**Why it matters**: Cloud providers, enterprise networks and confidential-computing platforms all gate access  — _read from src/ui/app.ts_

**Card copy**: Prove what software a machine booted: build and appraise measured-boot quotes, use computed DAA membership in place of a stable key name, then seal to PCRs, recover, refuse tampering, and see fixedTPM seed compromise and post-release exposure.

**Chips**: TPM 2.0 · RATS · Direct Anonymous Attestation · Controlled Linkability · TPM Sealed Storage

**Implements**: AES `src/acts/sealing.ts:94`, AES-CFB `src/tpm/credential.ts:121`, BBS+ `src/daa/protocol.ts:271`, BLS12-381 `src/daa/groups.ts:14`, Direct Anonymous Attestation `src/daa/protocol.ts:384`, ECDH `src/tpm/credential.ts:87`, ECDSA `src/tpm/key.ts:511`, Fiat-Shamir `src/daa/protocol.ts:214`, Hash-to-curve `src/daa/groups.ts:39`, HMAC `src/core/hmac.ts:15`, P-256 `src/acts/sealing.ts:62`, Pairing `src/daa/groups.ts:177`, Schnorr identification `src/daa/protocol.ts:259`, SHA-256 `src/core/hmac.ts:15`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `src/daa/protocol.ts:5`, Schnorr `src/daa/groups.ts:146`

**References**: Merkle tree, RSA, SHA-1, SHA-384, SHA-512

**Standards body**: IETF, NIST

**Implementation**: @noble/curves BLS12-381/P-256 and @noble/ciphers AES-CFB / local SHA-256, HMAC, Fiat-Shamir/Schnorr-identification proofs, CDL Pi_DAA+, byte-accurate TPM object/policy and RATS teaching implementations

**Spec citations, exactly as written**:

- `10.1145/1030083.1030103` — first seen README.md:354 (2×)
- `10.1145/3460120.3484532` — first seen README.md:352 (2×)
- `10.17487/RFC6979` — first seen README.md:357 (2×)
- `10.17487/RFC9334` — first seen README.md:350 (2×)
- `10.48550/arxiv.1911.05673` — first seen README.md:353 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:356 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:355 (2×)
- `arXiv:1911.05673` — first seen README.md:353 (2×)
- `doi.org/10.1145/1030083.1030103` — first seen README.md:354 (2×)
- `doi.org/10.1145/3460120.3484532` — first seen README.md:352 (3×)
- `doi.org/10.17487/RFC6979` — first seen README.md:357 (2×)
- `doi.org/10.17487/RFC9334` — first seen README.md:350 (3×)
- `doi.org/10.48550/arxiv.1911.05673` — first seen README.md:353 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:356 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:355 (2×)
- `ePrint 2016/663` — first seen README.md:22 (3×)
- `eprint.iacr.org/2016/663` — first seen README.md:266 (1×)
- `FIPS 180-4` — first seen README.md:18 (8×)
- `FIPS 186-4` — first seen README.md:34 (1×)
- `FIPS 186-5` — first seen README.md:21 (6×)
- `FIPS 198-1` — first seen src/core/hmac.ts:2 (1×)
- `NIST SP 800-38A` — first seen README.md:316 (1×)
- `RFC 10013` — first seen README.md:29 (5×)
- `RFC 2104` — first seen src/core/hmac.ts:2 (2×)
- `RFC 4231` — first seen README.md:312 (2×)
- `RFC 6979` — first seen README.md:21 (6×)
- `RFC 7049` — first seen src/core/cbor.ts:16 (1×)
- `RFC 8392` — first seen src/eat/claims.ts:44 (1×)
- `RFC 8949` — first seen README.md:30 (6×)
- `RFC 9334` — first seen README.md:27 (7×)
- `RFC 9380` — first seen README.md:23 (3×)
- `RFC 9711` — first seen README.md:28 (9×)
- `rfc9380` — first seen README.md:269 (1×)
- `SP 800-108` — first seen src/core/hmac.ts:5 (1×)
- `SP 800-186` — first seen README.md:21 (2×)

**README — What Can Go Wrong**:

```text
**The measurement is a scope, not a guarantee.** A quote says nothing whatever about a PCR whose
selection bit is clear, and nothing about anything that was never measured into a PCR at all.
Exhibit 5 is that failure, performed. The correct mitigation is to widen the measured set (runtime
measurement) and to state the scope of what a given quote covers, not to describe attestation as
proving more than it does.

**The trust anchors are an input.** Evidence never establishes who to trust. A quote signed under an
attacker-controlled CA verifies completely clean, and there is nothing in the bytes that could
reveal it. Whatever process puts a CA into a verifier's trusted list is the real strength of the
system. Exhibit 6's last branch is the fixture.

**Key extraction removes the only real defence against quote forgery.** The `TPM_GENERATED_VALUE`
rule is enforced by the TPM refusing to sign, not by anything a verifier inspects. Once the
attestation key's private half is outside the TPM, plain ECDSA has no opinion about what it is
signing. This is what `fixedTPM` is for.

**A verifier-side magic check is a backstop, not the mechanism.** `tpm2_checkquote` stopped comparing
the magic field in 4.1-rc0 and was not fixed until 5.5.1 / 5.6.1 / 5.7 (CVE-2024-29038); its sibling
CVE-2024-29039 is the same shape, with the `TPML_PCR_SELECTION` in a supplied PCR file never compared
against the one inside the signed structure. Both are checks a verifier must perform because nothing
about the bytes performs them for it.

**An uncertified attestation key produces no error at all.** There is no TPM response code and no
protocol signal for "nobody proved this key is in a TPM". TCG has to phrase the countermeasure as a
normative MUST on the relying party — check for the `tcg-cap-verifiedTPMRestricted` policy OID
2.23.133.11.1.3 — precisely because the absence is silent. CVE-2021-3406 is that check missing in
production: a registrar's omissions invalidated the chain of trust from the endorsement certificate
to every agent attestation.

**The endorsement key is not the attestation key.** The EK cannot sign quotes — the standard
templates have `sign` CLEAR, and asking returns `TPM_RC_KEY`. But an attacker holding the EK private
key can complete a CA's credential-activation challenge in software and have a hostile key certified
as TPM-resident. Same end state, different mechanism.

**A replayed quote is a genuine quote.** Signatures do not expire. Freshness comes from the relying
party's nonce inside the signed bytes, and from nowhere else.

**A sealed secret is released, and then it is somewhere else.** Sealing enforces a condition at
the moment of release and has no further say. Exhibit 8's last case passes every TPM check,
returns `TPM_RC_SUCCESS`, and is then read out of the platform's memory by something running in
the state the policy approved. The policy was satisfied, not defeated; what is exposed is the
material already released, and the sealed object on disk is unchanged and still requires the
policy.

**A PCR policy is brittle, and the cure has a cost the specification states.** TPM 2.0 Part 1
§16.7.11 names the problem — a firmware update changes the PCRs and the sealed value becomes
unrecoverable — and gives `TPM2_PolicyAuthorize` as the answer. That command resets `policyDigest`
and replaces it with a digest over the AUTHORITY'S NAME and a purpose string, so the recovery
branch says "a state this authority approved" rather than "this state". The authority's signature
is then the entire security of that branch. Exhibit 8 shows both halves: four cases fail the
recovery route (wrong key, wrong purpose, wrong state, no signature) and one succeeds.
The bounded browser model retains only the owner hierarchy proof and therefore rejects tickets
that name any other hierarchy; a real TPM selects the proof named by the ticket inside the TPM.

**A policy over PCRs is not secure boot, rollback prevention, or anti-hammering.** Nothing in a
PCR policy v
```

**Claims tested** (e2e/claims.spec.ts, 54 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:39
    - :39 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toHaveText` expected `'Step 0 / 6'` _(literal)_
- `every extension the page prints really is SHA-256(old || measurement)` — e2e/claims.spec.ts:49
    - :53 `toHaveText` expected `'Step ${step} / 6'` _(expression)_
    - :62 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :63 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :64 `toBe` expected `before + measurement` _(expression)_
    - :67 `toBe` expected `after` _(expression)_
    - :69 `toBeDisabled` expected _no expected value_ _(none)_
- `the measured boot editor keeps the caret and hashes the complete edit` — e2e/claims.spec.ts:72
    - :78 `expect` expected _no expected value_ _(none)_
    - :79 `toHaveValue` expected `'ABC' + original` _(expression)_
    - :81 `toHaveText` expected `'SHA-256 = ' + expected` _(expression)_
    - :82 `toContainText` expected `'PCR 4 moved'` _(literal)_
- `the demo discloses its repeatable challenges and bounds its positive verdict` — e2e/claims.spec.ts:85
    - :88 `toContainText` expected `'32 reproducible demo bytes'` _(literal)_
    - :89 `toContainText` expected `'selected boot measurements match the reference values'` _(literal)_
    - :93 `toHaveText` expected `first` _(expression)_
    - :96 `toHaveText` expected `first` _(expression)_
- `the honest quote explains evidence appraisal and unsigned claims` — e2e/claims.spec.ts:99
    - :104 `toBeVisible` expected _no expected value_ _(none)_
    - :107 `toBeVisible` expected _no expected value_ _(none)_
    - :108 `toBeVisible` expected _no expected value_ _(none)_
    - :114 `toEqual` expected `[]` _(expression)_
- `the register strip ends on the values the stepper printed` — e2e/claims.spec.ts:117
    - :122 `toHaveText` expected `'Step ${step} / 6'` _(expression)_
    - :125 `expect` expected _no expected value_ _(none)_
    - :130 `toHaveCount` expected `4` _(literal)_
    - :134 `toBe` expected `finalPerPcr.get(pcr)` _(expression)_
- `the boot chain has exactly as many stages as the stepper counts` — e2e/claims.spec.ts:138
    - :140 `toBe` expected `'Step 0 / ${stages}'` _(expression)_
    - :142 `toBe` expected `'Step 1 / ${stages}'` _(expression)_
- `the byte map accounts for every byte of the signed structure, in order` — e2e/claims.spec.ts:147
    - :150 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :155 `expect` expected _no expected value_ _(none)_
    - :165 `toBe` expected `expectedOffset` _(expression)_
    - :166 `toBe` expected `Number(length)` _(expression)_
    - :167 `toBe` expected `hex` _(expression)_
    - :171 `toBe` expected `attest` _(expression)_
    - :172 `toBe` expected `attest.length` _(expression)_
- `the signed structure begins with the magic value the byte map names` — e2e/claims.spec.ts:175
    - :180 `toBe` expected `attest.slice(0, 8)` _(expression)_
    - :181 `expect` expected _no expected value_ _(none)_
    - :182 `toBe` expected `'ff544347'` _(literal)_
- `extraData inside the signed bytes is the nonce the relying party printed` — e2e/claims.spec.ts:185
    - :189 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :192 `expect` expected _no expected value_ _(none)_
    - :197 `toBe` expected `nonce` _(expression)_
    - :198 `expect` expected _no expected value_ _(none)_
- `the composite digest is SHA-256 over the registers the page listed` — e2e/claims.spec.ts:201
    - :204 `toHaveCount` expected `4` _(literal)_
    - :208 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :217 `toBe` expected `digest` _(expression)_
- `the ${which} run is rejected, reports ${code}, and names the cause` — e2e/claims.spec.ts:229
    - :232 `toHaveText` expected `'REJECTED'` _(literal)_
    - :237 `toHaveCount` expected `0` _(literal)_
    - :239 `toEqual` expected `new Set([code])` _(expression)_
    - :240 `toHaveText` expected `cause` _(expression)_
    - :242 `toHaveText` expected `code` _(expression)_
    - :245 `toHaveCount` expected `0` _(literal)_
- `a replayed quote keeps a valid signature — only freshness fails` — e2e/claims.spec.ts:249
    - :254 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :256 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `the wrong machine has perfect registers and is still rejected` — e2e/claims.spec.ts:259
    - :262 `toHaveCount` expected `0` _(literal)_
    - :263 `toHaveCount` expected `4` _(literal)_
    - :264 `toHaveText` expected `'REJECTED'` _(literal)_
- `the tampered run names the stage that diverged, not just the register` — e2e/claims.spec.ts:267
    - :270 `toHaveCount` expected `1` _(literal)_
    - :272 `expect` expected _no expected value_ _(none)_
    - :274 `toHaveCount` expected `1` _(literal)_
    - :275 `toContainText` expected `'Boot loader'` _(literal)_
    - :276 `toContainText` expected `'measured into PCR 4'` _(literal)_
- `editing the input retires the stale verdict and says so` — e2e/claims.spec.ts:281
    - :283 `toHaveText` expected `'REJECTED'` _(literal)_
    - :284 `toHaveText` expected `'PCR_MISMATCH'` _(literal)_
    - :289 `toHaveText` expected `'ATTESTED'` _(literal)_
    - :290 `toHaveCount` expected `1` _(literal)_
    - :291 `toHaveCount` expected `0` _(literal)_
    - :292 `toHaveCount` expected `0` _(literal)_
    - :294 `toContainText` expected _no expected value_ _(none)_
- `re-selecting the same scenario does not retire a fresh verdict` — e2e/claims.spec.ts:299
    - :304 `toHaveText` expected `'REJECTED'` _(literal)_
    - :305 `toBe` expected `before` _(expression)_
    - :306 `toHaveText` expected `'NONCE_STALE'` _(literal)_
- `a hidden tabpanel is really hidden, and really unrendered` — e2e/claims.spec.ts:311
    - :316 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :317 `toBe` expected `false` _(expression)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :321 `toBe` expected `true` _(expression)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :323 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :324 `toBe` expected `false` _(expression)_
- `NEG-1: the quote verifies with every check passing while the machine is compromised` — e2e/claims.spec.ts:329
    - :341 `toHaveText` expected `'ATTESTED'` _(literal)_
    - :347 `toHaveText` expected `'ATTESTED — AND COMPROMISED'` _(literal)_
    - :351 `toHaveCount` expected `0` _(literal)_
    - :352 `toHaveCount` expected `0` _(literal)_
    - :353 `toHaveCount` expected `0` _(literal)_
    - :354 `toHaveCount` expected `0` _(literal)_
    - :359 `toBe` expected `registersBefore[i]` _(expression)_
    - :361 `toBe` expected `digestBefore` _(expression)_
    - :368 `expect` expected _no expected value_ _(none)_
- `THREAT-1: a hostile trust anchor produces a completely clean appraisal` — e2e/claims.spec.ts:373
    - :378 `toHaveText` expected _no expected value_ _(none)_
    - :382 `toHaveCount` expected `0` _(literal)_
    - :383 `toHaveCount` expected `0` _(literal)_
    - :384 `toHaveCount` expected `0` _(literal)_
    - :385 `toHaveCount` expected `0` _(literal)_
    - :391 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :392 `toContainText` expected `'Attacker-Operated CA'` _(literal)_
- `the same evidence is rejected the moment the anchor list is honest` — e2e/claims.spec.ts:395
    - :403 `toHaveText` expected `'REJECTED'` _(literal)_
    - :404 `toHaveText` expected `'AK_NOT_CERTIFIED'` _(literal)_
- `7b unchecked: the only NOT RUN row in the lab, and a clean pass` — e2e/claims.spec.ts:407
    - :411 `toHaveCount` expected `1` _(literal)_
    - :412 `toContainText` expected `'NOT RUN'` _(literal)_
    - :413 `toContainText` expected `'does not check AK certification'` _(literal)_
    - :414 `toHaveCount` expected `0` _(literal)_
    - :415 `toHaveText` expected _no expected value_ _(none)_
- `the stable AK repeats while the DAA-shaped statement carries an empty signer Name` — e2e/claims.spec.ts:427
    - :433 `toMatch` expected `/^[0-9a-f]{68}$/` _(regex)_
    - :434 `toBe` expected `first` _(expression)_
    - :435 `toHaveAttribute` expected `'data-daa-row', 'stable-ak'` _(expression)_
    - :436 `toContainText` expected _no expected value_ _(none)_
    - :439 `toContainText` expected _no expected value_ _(none)_
    - :446 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :448 `toBe` expected `true` _(expression)_
    - :449 `expect` expected _no expected value_ _(none)_
    - :450 `toBe` expected `digest` _(expression)_
- `the displayed randomized issuer relation satisfies the pairing equation independently` — e2e/claims.spec.ts:453
    - :469 `toBe` expected `true` _(expression)_
    - :470 `toHaveCount` expected _no expected value_ _(none)_
- `basename Link outcomes agree with the four current-run pseudonyms` — e2e/claims.spec.ts:475
    - :483 `toMatch` expected `/^[0-9a-f]{96}$/` _(regex)_
    - :485 `toBe` expected `serviceA1` _(expression)_
    - :486 `toBe` expected `serviceA1` _(expression)_
    - :487 `toBe` expected `serviceA1` _(expression)_
    - :488 `toHaveText` expected _no expected value_ _(none)_
    - :491 `expect` expected _no expected value_ _(none)_
    - :494 `expect` expected _no expected value_ _(none)_
- `credential, issuer epoch, re-Join, and exact rogue-list state drive the shown verdicts` — e2e/claims.spec.ts:499
    - :503 `toHaveText` expected _no expected value_ _(none)_
    - :507 `toHaveText` expected `'PASS'` _(literal)_
    - :508 `toHaveText` expected `'FAIL'` _(literal)_
    - :511 `toHaveText` expected _no expected value_ _(none)_
    - :515 `toHaveText` expected _no expected value_ _(none)_
    - :519 `toHaveText` expected `'REVOKED'` _(literal)_
    - :523 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :524 `toContainText` expected `'listed-secret equals nym'` _(literal)_
- `the DAA panel keeps its construction and security boundaries visible` — e2e/claims.spec.ts:527
    - :529 `toContainText` expected `'Camenisch–Drijvers–Lehmann'` _(literal)_
    - :530 `toContainText` expected `'authenticated Join channel'` _(literal)_
    - :531 `toContainText` expected `'does not implement unique-TPM admission'` _(literal)_
    - :532 `toContainText` expected `'variable-time'` _(literal)_
    - :533 `toContainText` expected `'not side-channel-hardened'` _(literal)_
    - :534 `toContainText` expected `'Anonymous provenance is not runtime integrity'` _(literal)_
    - :535 `toContainText` expected `'only after gsk becomes known'` _(literal)_
- `a restricted key refuses the forgery; clearing one bit makes it sign` — e2e/claims.spec.ts:540
    - :542 `toContainText` expected `'REFUSED — TPM_RC_TICKET'` _(literal)_
    - :545 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :549 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :550 `toHaveText` expected `'SIGNED'` _(literal)_
    - :557 `toBe` expected `0x00010000n` _(expression)_
- `the crafted structure the TPM refused really is a well-formed quote` — e2e/claims.spec.ts:560
    - :563 `toBe` expected `true` _(expression)_
    - :568 `toBe` expected `genuine.length` _(expression)_
    - :569 `toBe` expected `genuine.slice(0, 12)` _(expression)_
- `every code a scenario emits has a row in the failure-code reference` — e2e/claims.spec.ts:574
    - :579 `expect` expected _no expected value_ _(none)_
    - :580 `expect` expected _no expected value_ _(none)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :597 `expect` expected _no expected value_ _(none)_
- `exactly one h1, one banner, and the scripture footer last` — e2e/claims.spec.ts:602
    - :603 `toHaveCount` expected `1` _(literal)_
    - :604 `toHaveCount` expected `1` _(literal)_
    - :606 `toHaveCount` expected `1` _(literal)_
    - :607 `toContainText` expected `'1 Corinthians 10:31'` _(literal)_
    - :608 `expect` expected _no expected value_ _(none)_
- `the page carries no theme toggle and pins dark before paint` — e2e/claims.spec.ts:618
    - :619 `toHaveAttribute` expected `'data-theme', 'dark'` _(expression)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :623 `toBe` expected `'dark'` _(literal)_
- `no horizontal overflow at the tested viewport` — e2e/claims.spec.ts:626
    - :631 `expect` expected _no expected value_ _(none)_
- `the tablist supports roving arrow-key navigation` — e2e/claims.spec.ts:634
    - :638 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :640 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :642 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `primary controls meet the 24px WCAG 2.5.8 minimum on coarse pointers` — e2e/claims.spec.ts:645
    - :649 `expect` expected _no expected value_ _(none)_
    - :650 `expect` expected _no expected value_ _(none)_
    - :661 `toContainText` expected `'NOT RUN'` _(literal)_
    - :666 `toContainText` expected `'NOT RUN'` _(literal)_
    - :668 `toContainText` expected `'NOT RUN'` _(literal)_
    - :673 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
- `every policy assertion the page prints really is SHA-256(old || assertion)` — e2e/claims.spec.ts:677
    - :692 `expect` expected _no expected value_ _(none)_
    - :699 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :700 `toBe` expected `digests.length` _(expression)_
    - :701 `expect` expected _no expected value_ _(none)_
    - :707 `toBe` expected _no expected value_ _(none)_
    - :712 `toBe` expected `true` _(expression)_
    - :718 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :720 `toBe` expected `digest` _(expression)_
    - :724 `expect` expected _no expected value_ _(none)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :736 `expect` expected _no expected value_ _(none)_
- `the two-hash PolicyUpdate is shown as two hashes, not collapsed into one` — e2e/claims.spec.ts:739
    - :750 `toHaveCount` expected `1` _(literal)_
    - :751 `toHaveAttribute` expected `'data-seal-resets', 'true'` _(expression)_
    - :754 `toHaveLength` expected `2` _(literal)_
    - :757 `toBe` expected `'0'.repeat(64)` _(expression)_
    - :758 `toBe` expected `'0000016a'` _(literal)_
    - :759 `toBe` expected `70` _(literal)_
    - :761 `toBe` expected `true` _(expression)_
    - :763 `toBe` expected _no expected value_ _(none)_
    - :766 `toBe` expected `digests[1].trim()` _(expression)_
- `the policy a branch reaches is the digest the OR list then consumes` — e2e/claims.spec.ts:769
    - :789 `toBe` expected `'0'.repeat(64) + '00000171' + branchA + branchB` _(expression)_
    - :797 `toBe` expected `finalAfter` _(expression)_
    - :798 `toBe` expected `finalAfter` _(expression)_
- `the sealed object’s byte map tiles the structure its Name is a digest of` — e2e/claims.spec.ts:801
    - :812 `toBe` expected `8` _(literal)_
    - :820 `toBe` expected `expectedOffset` _(expression)_
    - :821 `toBe` expected `Number(length)` _(expression)_
    - :829 `toBe` expected `'000b${sha256Hex(joined)}'` _(expression)_
    - :831 `toBe` expected `'0008'` _(literal)_
    - :832 `toHaveText` expected `'TPM_ALG_KEYEDHASH'` _(literal)_
- `the composite digest the run prints is SHA-256 over the registers it listed` — e2e/claims.spec.ts:835
    - :841 `toHaveCount` expected `4` _(literal)_
    - :845 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :848 `toBe` expected `await sealHex(page, 'current-digest')` _(expression)_
- `a matching state releases, and the digests on screen agree that it matched` — e2e/claims.spec.ts:851
    - :856 `toHaveText` expected `'RELEASED'` _(literal)_
    - :857 `toBe` expected `await sealHex(page, 'sealed-digest')` _(expression)_
    - :858 `toBe` expected `await sealHex(page, 'auth-policy')` _(expression)_
    - :859 `toHaveCount` expected `0` _(literal)_
    - :860 `toHaveCount` expected `0` _(literal)_
- `the firmware-change refusal is computed from the registers, not asserted` — e2e/claims.spec.ts:863
    - :868 `toHaveText` expected `'REFUSED'` _(literal)_
    - :872 `toBe` expected `await sealHex(page, 'sealed-digest')` _(expression)_
    - :874 `toHaveCount` expected `1` _(literal)_
    - :875 `toHaveText` expected `'PCR 0'` _(literal)_
    - :880 `toHaveCount` expected `0` _(literal)_
    - :881 `toContainText` expected `'TPM_RC_VALUE'` _(literal)_
    - :882 `toHaveText` expected _no expected value_ _(none)_
- `every response code a sealed-storage case emits has a row in its reference table` — e2e/claims.spec.ts:887
    - :896 `expect` expected _no expected value_ _(none)_
    - :899 `expect` expected _no expected value_ _(none)_
    - :908 `toBe` expected `true` _(expression)_
- `an authorized recovery releases through the other branch, with the same authPolicy` — e2e/claims.spec.ts:913
    - :921 `toHaveText` expected `'RELEASED'` _(literal)_
    - :924 `toBe` expected `authPolicyA` _(expression)_
    - :926 `toBe` expected `await sealHex(page, 'sealed-digest')` _(expression)_
    - :936 `toEqual` expected `[` _(expression)_
- `an unapproved recovery is refused, and says the approval is missing` — e2e/claims.spec.ts:944
    - :947 `toHaveText` expected `'REFUSED'` _(literal)_
    - :949 `toHaveCount` expected `1` _(literal)_
    - :950 `expect` expected _no expected value_ _(none)_
    - :954 `expect` expected _no expected value_ _(none)_
- `tampering with the public metadata fails before anything is decrypted` — e2e/claims.spec.ts:959
    - :962 `toHaveText` expected _no expected value_ _(none)_
    - :967 `toHaveCount` expected _no expected value_ _(none)_
    - :970 `toHaveCount` expected `1` _(literal)_
- `a forged replacement loads after the fixedTPM parent seed is extracted` — e2e/claims.spec.ts:973
    - :976 `toHaveText` expected `'RELEASED'` _(literal)_
    - :978 `expect` expected _no expected value_ _(none)_
    - :979 `expect` expected _no expected value_ _(none)_
    - :980 `toContainText` expected _no expected value_ _(none)_
    - :983 `toContainText` expected _no expected value_ _(none)_
    - :992 `toContainText` expected `'seedValue'` _(literal)_
- `the post-release case passes every TPM check and still shows the alarm` — e2e/claims.spec.ts:995
    - :998 `toHaveText` expected _no expected value_ _(none)_
    - :1001 `toHaveAttribute` expected _no expected value_ _(none)_
    - :1006 `toHaveCount` expected `0` _(literal)_
    - :1010 `toHaveCount` expected `1` _(literal)_
    - :1011 `toContainText` expected `'After release'` _(literal)_
    - :1013 `expect` expected _no expected value_ _(none)_
    - :1018 `toContainText` expected _no expected value_ _(none)_
- `the sealed object’s public unique is a digest over the secret, not the secret` — e2e/claims.spec.ts:1023
    - :1034 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :1044 `toBe` expected `unique` _(expression)_
    - :1046 `toBe` expected `unique` _(expression)_
    - :1047 `expect` expected _no expected value_ _(none)_
- `changing the measured value retires the sealed-storage verdict and says so` — e2e/claims.spec.ts:1050
    - :1055 `toHaveText` expected `'RELEASED'` _(literal)_
    - :1058 `toHaveText` expected `'NOT RUN'` _(literal)_
    - :1059 `toContainText` expected _no expected value_ _(none)_
    - :1063 `toHaveCount` expected `0` _(literal)_
    - :1064 `toHaveCount` expected `0` _(literal)_
    - :1068 `toHaveText` expected `'REFUSED'` _(literal)_
    - :1069 `toBe` expected `await sealHex(page, 'sealed-digest')` _(expression)_
- `selecting a different case retires the verdict before it is re-run` — e2e/claims.spec.ts:1072
    - :1076 `toHaveText` expected `'NOT RUN'` _(literal)_
    - :1077 `toContainText` expected _no expected value_ _(none)_
    - :1080 `toHaveAttribute` expected _no expected value_ _(none)_
    - :1084 `toHaveAttribute` expected _no expected value_ _(none)_
- `the sealed-storage act keeps its non-claims visible` — e2e/claims.spec.ts:1090
    - :1100 `toContainText` expected `phrase` _(expression)_
    - :1107 `toContainText` expected `'NOT pinned to a published test vector'` _(literal)_
    - :1113 `toContainText` expected `'DEPRECATED in Version 185'` _(literal)_
- `the sealed-storage act is operable by keyboard alone` — e2e/claims.spec.ts:1116
    - :1140 `toHaveText` expected `'Step 0 / 6'` _(literal)_
    - :1143 `expect` expected _no expected value_ _(none)_
    - :1152 `expect` expected _no expected value_ _(none)_
    - :1154 `expect` expected _no expected value_ _(none)_
    - :1157 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :1158 `expect` expected _no expected value_ _(none)_
    - :1159 `expect` expected _no expected value_ _(none)_
    - :1166 `expect` expected _no expected value_ _(none)_
    - :1168 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :1169 `toHaveText` expected `'NOT RUN'` _(literal)_
    - :1177 `expect` expected _no expected value_ _(none)_
    - :1179 `toContainText` expected _no expected value_ _(none)_
    - :1187 `expect` expected _no expected value_ _(none)_
    - :1189 `toHaveText` expected `'REFUSED'` _(literal)_
    - :1190 `toHaveText` expected _no expected value_ _(none)_
    - :1201 `toHaveAttribute` expected `'open', ''` _(expression)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (2003 bytes)
- `scripts/challenge-mutations.mjs` (1532 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)
- `scripts/mutations.mjs` (18454 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 34488 bytes):

```markdown
Browser demo: measured boot into PCRs, a real TPMS_ATTEST quote, and a verifier with reference values — then execute something outside the measured set after the final boot measurement and watch every check pass. It also compares that stable attestation identity with a bounded, executable Direct Anonymous Attestation membership proof, and seals a synthetic secret to a PCR policy the TPM model enforces locally. A boot quote proves what was measured, not what is running — and a sealed secret is released to a machine whose registers match, which is the same limit arriving from the other direction.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-attestation-gate/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-attestation-gate/blob/HEAD/README.md

---

## Distance Bounding

- **slug**: `crypto-lab-distance-bounding`
- **repo**: https://github.com/systemslibrarian/crypto-lab-distance-bounding
- **live**: https://systemslibrarian.github.io/crypto-lab-distance-bounding/
- **commit_sha**: `76a30f63b4b50229350a1372a3229bb5c6b5c571` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ATTACKS  ·  **level**: advanced  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: verification, limitations

**Name (H1)**: Distance bounding  — _read from index.html_

**Subtitle**: Why authentication is not proximity  — _read from index.html_

**Description**: Hancke and Kuhn's 2005 protocol adds a timed rapid-bit exchange so the round trip itself bounds the distance; this lesson runs that protocol on exact rational arithmetic and shows what each attacker can and cannot do to it.  — _read from index.html_

**Why it matters**: A verifier can confirm it is talking to the right key holder and still have no idea where that key holder is. Contactless cards and tokens are trusted because they only work up close, and a relay that forwards the genuine exchange from far away defeats that without breaking any cryptography.  — _read from index.html_

**Card copy**: Prove you are physically close by answering challenge bits fast (Hancke–Kuhn), with exact timing and probability arithmetic, then contrast ordinary relays, mafia pre-asking, distance fraud, channel noise and broken assumptions.

**Chips**: Hancke–Kuhn · Distance Bounding · Mafia Fraud · Exact Probabilities

**Implements**: HMAC `src/db/sha256.ts:113`, SHA-256 `src/db/sha256.ts:40`

**Attacks shown**: _none derived_

**Standards body**: IETF, NIST

**Implementation**: local TypeScript HMAC-SHA-256, Hancke–Kuhn protocol, exact rational timing/probability and attack-event teaching models

**Spec citations, exactly as written**:

- `10.1007/11964254_9` — first seen README.md:337 (2×)
- `10.1007/3-540-48285-7_30` — first seen README.md:332 (2×)
- `10.1007/3-540-48285-7_30.pdf` — first seen README.md:243 (2×)
- `10.1007/978-3-540-73275-4_8` — first seen README.md:336 (2×)
- `10.1109/SECURECOMM.2005.32` — first seen README.md:333 (2×)
- `10.1109/SECURECOMM.2005.56` — first seen README.md:334 (2×)
- `10.1109/SP.2012.17` — first seen README.md:338 (2×)
- `10.3233/JCS-2010-0408` — first seen README.md:252 (3×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:339 (2×)
- `doi.org/10.1007/11964254_9` — first seen README.md:337 (2×)
- `doi.org/10.1007/3-540-48285-7_30` — first seen README.md:332 (2×)
- `doi.org/10.1007/978-3-540-73275-4_8` — first seen README.md:336 (3×)
- `doi.org/10.1109/SECURECOMM.2005.32` — first seen README.md:333 (2×)
- `doi.org/10.1109/SECURECOMM.2005.56` — first seen README.md:334 (3×)
- `doi.org/10.1109/SP.2012.17` — first seen README.md:338 (2×)
- `doi.org/10.3233/JCS-2010-0408` — first seen README.md:252 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:339 (2×)
- `EUROCRYPT ’93` — first seen README.md:332 (4×)
- `FIPS 180-4` — first seen README.md:59 (6×)
- `RFC 2104` — first seen src/db/sha256.ts:112 (1×)
- `RFC 4231` — first seen README.md:59 (2×)

**Claims tested** (e2e/claims.spec.ts, 23 test(s)):

- `the persistent status announces an honest result without moving focus` — e2e/claims.spec.ts:126
    - :132 `toHaveAttribute` expected `"role", "status"` _(expression)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :135 `toContainText` expected `"Session result: ACCEPTED"` _(literal)_
    - :141 `toEqual` expected `[]` _(expression)_
    - :146 `toContainText` expected `"Inputs changed"` _(literal)_
    - :147 `toContainText` expected `"Retired"` _(literal)_
    - :150 `toContainText` expected `"Input refused"` _(literal)_
- `the displayed threshold equals an independently computed 2R/v + delta_lb` — e2e/claims.spec.ts:153
    - :177 `toBe` expected `reduce(num, den)` _(expression)_
    - :178 `toBe` expected `expected` _(expression)_
- `the pinned boundary accepts T = 22 and rejects T = 23` — e2e/claims.spec.ts:182
    - :199 `toBe` expected `"22"` _(literal)_
    - :201 `toBe` expected `true` _(expression)_
    - :202 `toBe` expected `true` _(expression)_
    - :203 `toBe` expected `"0"` _(literal)_
    - :208 `toBe` expected `true` _(expression)_
    - :209 `toBe` expected `true` _(expression)_
    - :210 `toBe` expected `"8"` _(literal)_
    - :211 `toContainText` expected _no expected value_ _(none)_
- `an online relay returns every correct bit and is refused on timing alone` — e2e/claims.spec.ts:216
    - :227 `toHaveLength` expected `8` _(literal)_
    - :229 `toBe` expected `true` _(expression)_
    - :230 `toBe` expected `true` _(expression)_
    - :232 `toBe` expected `true` _(expression)_
    - :233 `toBe` expected `"0"` _(literal)_
    - :234 `toBe` expected `"8"` _(literal)_
    - :235 `toContainText` expected _no expected value_ _(none)_
    - :240 `toBe` expected `"68"` _(literal)_
- `a late round cannot spend the content-error allowance` — e2e/claims.spec.ts:243
    - :256 `toBe` expected `"0"` _(literal)_
    - :257 `toBe` expected `"8"` _(literal)_
    - :258 `toContainText` expected _no expected value_ _(none)_
    - :261 `toContainText` expected _no expected value_ _(none)_
- `disabling the timing check lets the identical relay through` — e2e/claims.spec.ts:267
    - :278 `toContainText` expected _no expected value_ _(none)_
    - :284 `toContainText` expected _no expected value_ _(none)_
    - :287 `toContainText` expected _no expected value_ _(none)_
- `an ordinary authenticated exchange relays and proves no proximity` — e2e/claims.spec.ts:292
    - :297 `expect` expected _no expected value_ _(none)_
    - :302 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :303 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :304 `toBe` expected `"REJECTED"` _(literal)_
    - :305 `toBe` expected `"not run"` _(literal)_
    - :306 `toBe` expected `"not run"` _(literal)_
    - :307 `toHaveCount` expected `0` _(literal)_
    - :308 `toContainText` expected _no expected value_ _(none)_
- `the mafia pre-ask probability matches an independent exact computation` — e2e/claims.spec.ts:313
    - :330 `toBe` expected _no expected value_ _(none)_
    - :334 `toBe` expected `blind(Number(rounds), Number(tolerated))` _(expression)_
    - :339 `toBe` expected _no expected value_ _(none)_
    - :344 `toBe` expected _no expected value_ _(none)_
    - :347 `toBe` expected `"9/256"` _(literal)_
- `a partial pre-ask uses the convolution, not the pure mafia figure` — e2e/claims.spec.ts:350
    - :367 `toBe` expected _no expected value_ _(none)_
    - :374 `toBe` expected _no expected value_ _(none)_
- `distance fraud is conditioned on the realized register distance` — e2e/claims.spec.ts:379
    - :389 `toBe` expected `true` _(expression)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :394 `toBe` expected `distanceFraud(h, 1)` _(expression)_
    - :395 `expect` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :415 `toBe` expected `""` _(literal)_
    - :416 `toBeVisible` expected _no expected value_ _(none)_
- `the distance-fraud gain equals v(delta_lb - delta_actual)/2` — e2e/claims.spec.ts:419
    - :435 `toContainText` expected `"1"` _(literal)_
    - :436 `toContainText` expected _no expected value_ _(none)_
    - :440 `toBe` expected `"0"` _(literal)_
    - :441 `toBe` expected _no expected value_ _(none)_
    - :445 `toContainText` expected _no expected value_ _(none)_
- `predictable challenges withdraw the 3/4 figure and succeed with certainty` — e2e/claims.spec.ts:450
    - :461 `toBe` expected `"0"` _(literal)_
    - :462 `toContainText` expected _no expected value_ _(none)_
    - :465 `toBe` expected `"1"` _(literal)_
    - :466 `toContainText` expected _no expected value_ _(none)_
- `predictable challenges leave rounds outside a partial pre-ask blind` — e2e/claims.spec.ts:471
    - :482 `toBe` expected _no expected value_ _(none)_
    - :485 `toBe` expected _no expected value_ _(none)_
    - :488 `toContainText` expected _no expected value_ _(none)_
- `predictable challenges make the distance-fraud key holder certain` — e2e/claims.spec.ts:493
    - :503 `toBe` expected `"0"` _(literal)_
    - :504 `toBe` expected `"1"` _(literal)_
    - :505 `toHaveCount` expected `0` _(literal)_
    - :506 `toContainText` expected _no expected value_ _(none)_
- `a reused nonce withdraws the independent-attempts formula` — e2e/claims.spec.ts:511
    - :516 `toContainText` expected _no expected value_ _(none)_
    - :520 `toBe` expected `"a1a1a1a1a1a1a1a1"` _(literal)_
- `honest noise reports exact acceptance and false rejection` — e2e/claims.spec.ts:523
    - :533 `toBe` expected _no expected value_ _(none)_
    - :536 `toBe` expected _no expected value_ _(none)_
    - :542 `toBe` expected `16777216n` _(expression)_
    - :550 `toBe` expected `"8/27"` _(literal)_
    - :551 `toBe` expected `"19/27"` _(literal)_
- `repeated fresh-nonce attempts compound, and a reused nonce withholds them` — e2e/claims.spec.ts:554
    - :575 `expect` expected _no expected value_ _(none)_
    - :579 `toHaveCount` expected _no expected value_ _(none)_
    - :582 `toContainText` expected _no expected value_ _(none)_
- `changing any input retires the transcript and the verdict` — e2e/claims.spec.ts:587
    - :592 `toHaveCount` expected `1` _(literal)_
    - :603 `toHaveCount` expected `1` _(literal)_
    - :605 `toHaveCount` expected `1` _(literal)_
    - :606 `toHaveCount` expected `0` _(literal)_
    - :607 `toContainText` expected `"Inputs changed"` _(literal)_
    - :612 `toHaveCount` expected `1` _(literal)_
    - :614 `toHaveCount` expected `1` _(literal)_
- `a browser clock cannot change the modeled verdict` — e2e/claims.spec.ts:617
    - :628 `toHaveCount` expected `1` _(literal)_
    - :641 `toBe` expected `first` _(expression)_
    - :649 `toBe` expected `first` _(expression)_
- `the visible limits and primary sources do not overstate the model` — e2e/claims.spec.ts:652
    - :656 `toContainText` expected `"not ranging hardware"` _(literal)_
    - :657 `toContainText` expected `"does not establish physical location"` _(literal)_
    - :658 `toContainText` expected _no expected value_ _(none)_
    - :661 `toContainText` expected `"fresh unpredictable verifier nonce"` _(literal)_
    - :662 `toContainText` expected `"prover-chosen nonce"` _(literal)_
    - :663 `toContainText` expected `"multipath"` _(literal)_
    - :664 `toContainText` expected `"Early-detect and late-commit"` _(literal)_
    - :665 `toContainText` expected `"Terrorist fraud"` _(literal)_
    - :666 `toContainText` expected _no expected value_ _(none)_
    - :669 `toContainText` expected _no expected value_ _(none)_
    - :674 `toContainText` expected `"Hancke"` _(literal)_
    - :675 `toContainText` expected `"SecureComm 2005"` _(literal)_
    - :676 `toContainText` expected `"Brands"` _(literal)_
    - :677 `toContainText` expected `"Clulow"` _(literal)_
    - :678 `toContainText` expected `"Avoine"` _(literal)_
    - :679 `toContainText` expected `"Kara"` _(literal)_
    - :680 `toContainText` expected `"Singelée"` _(literal)_
- `distance fraud is never described as a relay or as mafia fraud` — e2e/claims.spec.ts:683
    - :689 `toContainText` expected `"legitimate key holder"` _(literal)_
    - :690 `toContainText` expected `"NOT mafia fraud"` _(literal)_
    - :691 `toContainText` expected `"no relay and no third party"` _(literal)_
    - :692 `toContainText` expected `"retains both propagation legs"` _(literal)_
    - :693 `toContainText` expected _no expected value_ _(none)_
- `a missing tolerance is refused while zero is a valid tolerance` — e2e/claims.spec.ts:698
    - :704 `toBeVisible` expected _no expected value_ _(none)_
    - :707 `toHaveCount` expected `0` _(literal)_
    - :708 `toBe` expected `"0"` _(literal)_
- `the timing explanation follows the sign of the measured difference` — e2e/claims.spec.ts:711
    - :722 `toContainText` expected `expected` _(expression)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (1822 bytes)
- `scripts/challenge-mutations.mjs` (1490 bytes)
- `scripts/check-challenge-mutations.mjs` (7827 bytes)
- `scripts/claim-mutations.mjs` (19642 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23941 bytes):

```markdown
Executable distance-bounding and relay-attack teaching lab with deterministic timing models.
```

Full README: https://github.com/systemslibrarian/crypto-lab-distance-bounding/blob/HEAD/README.md

---

## Split Point

- **slug**: `crypto-lab-split-point`
- **repo**: https://github.com/systemslibrarian/crypto-lab-split-point
- **live**: https://systemslibrarian.github.io/crypto-lab-split-point/
- **commit_sha**: `36f446897cc495babbd2907a61a19c816617ac89` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #4cc9f0
- **MISSING FIELDS**: verification

**Name (H1)**: Split Point  — _read from index.html_

**Subtitle**: Function secret sharing · DPF · 2-server PIR  — _read from index.html_

**Description**: Watch two random-looking key trees unfold level by level, XOR their leaves into a single lit point, and use that point to pull one book off a 65,536-book shelf with a query smaller than one page.  — _read from index.html_

**Why it matters**: The basic two-server PIR scheme is private, but the basic XOR query sends one bit per record to each server — which is why Chor, Goldreich, Kushilevitz and Sudan treated it only as a starting point and published a two-server scheme with O(n1/3  — _read from index.html_

**Card copy**: Secret-share a function, not a value: two DPF keys evaluate to shares of a function that is one at a single point and zero elsewhere. Two non-colluding servers scan 65,536 records and neither learns which one you read.

**Chips**: DPF · 2-Server PIR · AES-128-CTR · FSS

**Implements**: AES `src/dpf/prg.ts:1`, Private information retrieval `src/ui/app.ts:9`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: AES-CTR `src/dpf/prg.ts:27`

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-642-55220-5_35` — first seen README.md:53 (3×)
- `10.1007/978-3-662-46803-6_12` — first seen README.md:54 (3×)
- `10.1109/jproc.2026.3716615` — first seen README.md:58 (2×)
- `10.1109/SFCS.1995.492461` — first seen README.md:55 (2×)
- `10.1109/sp.2007.23` — first seen README.md:56 (2×)
- `10.1145/2976749.2978429` — first seen README.md:52 (3×)
- `10.4230/lipics.itc.2025.8` — first seen README.md:57 (2×)
- `doi.org/10.1007/978-3-642-55220-5_35` — first seen README.md:53 (2×)
- `doi.org/10.1007/978-3-662-46803-6_12` — first seen README.md:54 (2×)
- `doi.org/10.1109/jproc.2026.3716615` — first seen README.md:58 (2×)
- `doi.org/10.1109/SFCS.1995.492461` — first seen README.md:55 (2×)
- `doi.org/10.1109/sp.2007.23` — first seen README.md:56 (2×)
- `doi.org/10.1145/2976749.2978429` — first seen README.md:52 (2×)
- `doi.org/10.4230/lipics.itc.2025.8` — first seen README.md:57 (2×)
- `FIPS 197` — first seen README.md:100 (1×)
- `NIST SP 800-38A` — first seen README.md:100 (1×)

**README — What Can Go Wrong**:

```text
- **Server collusion:** the DPF security definition hides α from a server holding one key. The lit count illustrates one expanded share. Both keys together reconstruct the point function and reveal α.
- **Malicious answers:** a server can corrupt the record without triggering a protocol failure. The page’s `shelf[α]` comparison is an external teaching oracle, not a PIR authentication mechanism, and it reports the corrupted byte count from the run that produced it.
- **Malformed inputs:** out-of-domain α, invalid in-memory or serialized key fields, a shelf with the wrong shape, and mismatched server-answer lengths are rejected with named causes rather than coerced into a different key.
- **Implementation leakage:** this inspectable TypeScript does not claim constant-time execution or side-channel resistance.
- **Work remains linear:** compact queries do not make the server scan sublinear; both servers evaluate the entire shelf.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:8
    - :8 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:21
    - :21 `toHaveAttribute` expected `'data-value', /^\d+$/` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:23
    - :23 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
- `honest PIR output equals the indexed shelf record` — e2e/claims.spec.ts:41
    - :45 `toBeVisible` expected _no expected value_ _(none)_
    - :47 `toBeHidden` expected _no expected value_ _(none)_
    - :48 `expect` expected _no expected value_ _(none)_
    - :49 `expect` expected _no expected value_ _(none)_
    - :52 `toBe` expected `41337` _(literal)_
    - :53 `toBe` expected `expected` _(expression)_
- `each server view verdict reports its own measured fold, not a fixed line` — e2e/claims.spec.ts:65
    - :71 `toBeVisible` expected _no expected value_ _(none)_
    - :87 `expect` expected _no expected value_ _(none)_
    - :88 `expect` expected _no expected value_ _(none)_
    - :89 `expect` expected _no expected value_ _(none)_
    - :90 `expect` expected _no expected value_ _(none)_
    - :91 `toBe` expected `1` _(literal)_
- `the collusion state verdict follows the live trust boundary` — e2e/claims.spec.ts:99
    - :104 `toBeVisible` expected _no expected value_ _(none)_
    - :109 `toHaveCount` expected `2` _(literal)_
- `rendered leaf shares XOR to one point at the displayed alpha` — e2e/claims.spec.ts:112
    - :129 `toHaveLength` expected `1` _(literal)_
    - :130 `toBe` expected `1` _(literal)_
    - :131 `toEqual` expected `reconstruction.map(String)` _(expression)_
    - :132 `toBe` expected `reconstruction.indexOf(1)` _(expression)_
- `key-size claims are measured per level across every domain the page offers` — e2e/claims.spec.ts:146
    - :150 `expect` expected _no expected value_ _(none)_
    - :164 `toBe` expected `1` _(literal)_
    - :166 `toBe` expected _no expected value_ _(none)_
    - :176 `toBe` expected `totals.get(domainBits)` _(expression)_
    - :179 `toBe` expected `domainBits` _(expression)_
    - :183 `expect` expected _no expected value_ _(none)_
    - :187 `toBe` expected `domainBits` _(expression)_
    - :190 `expect` expected _no expected value_ _(none)_
    - :196 `toBe` expected _no expected value_ _(none)_
    - :204 `toBe` expected `domainSize` _(expression)_
    - :215 `toEqual` expected `[` _(expression)_
- `changing alpha retires stale output while a no-op does not` — e2e/claims.spec.ts:229
    - :233 `toBeHidden` expected _no expected value_ _(none)_
    - :235 `toContainText` expected `'Previous reconstruction for α = 11 retired'` _(literal)_
    - :238 `toHaveText` expected `'4'` _(literal)_
    - :240 `toBe` expected `0` _(literal)_
- `tampering violates integrity while every privacy verdict remains green` — e2e/claims.spec.ts:243
    - :248 `toHaveCount` expected `3` _(literal)_
    - :249 `toBeChecked` expected _no expected value_ _(none)_
    - :250 `toHaveCount` expected `0` _(literal)_
    - :253 `toBe` expected `expected` _(expression)_
- `the negative claim reports the run that exercised it` — e2e/claims.spec.ts:264
    - :269 `toBeVisible` expected _no expected value_ _(none)_
    - :283 `toBe` expected `actual` _(expression)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :285 `expect` expected _no expected value_ _(none)_
- `the negative claim says it was not exercised when nothing was tampered with` — e2e/claims.spec.ts:288
    - :296 `toBeVisible` expected _no expected value_ _(none)_
    - :301 `toContainText` expected `'no answer was altered'` _(literal)_
- `the landing copy limits the catalog-length query to the basic scheme and names O(n^1/3)` — e2e/claims.spec.ts:312
    - :317 `expect` expected _no expected value_ _(none)_
    - :320 `toMatch` expected `/O\(n\s*1\/3\s*\)/` _(regex)_
    - :321 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `e2e/verdict-mutations.json` (16558 bytes)
- `scripts/mutation.mjs` (15480 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20236 bytes):

```markdown
## What It Is

Split Point is an interactive implementation of the two-party distributed point function (DPF) from Boyle, Gilboa, and Ishai and its application to two-server XOR private information retrieval (PIR). A client splits the function “return 1 only at index α” into two compact keys. Each server expands one key over the public shelf, folds the selected record shares, and returns one answer; XORing the answers recovers `shelf[α]` without either non-colluding server receiving α.

Its Challenge lets students write a short Python program that guesses which of two public targets, 3 or 12, a fresh pair of keys hides. With the key of one server, no program should do better than a fair coin (this rests on AES). With both keys, as when the two servers collude, the program finds the target in every game.

The teaching implementation supports domains from $2^4$ through $2^{16}$. Its pseudorandom generator uses real AES-128-CTR from the [`@noble/ciphers`](https://github.com/paulmillr/noble-ciphers) library — pinned `^2.0.1`, a major version past its latest independent audit ("at version 1.0.0, in Sep 2024, independently, by [cure53]", scope "everything"), so the release this lab ships is not the audited one. The synchronous library API keeps every tree step inspectable in the browser; it is not simulated math. This is not production cryptography: the TypeScript favors inspection over side-channel resistance, has not received a security audit, and keeps ephemeral keys only in browser memory.
```

Full README: https://github.com/systemslibrarian/crypto-lab-split-point/blob/HEAD/README.md

---

## Fold Gate

- **slug**: `crypto-lab-fold-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-fold-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-fold-gate/
- **commit_sha**: `e7d4f4e95b9019ef10f480fb87f3c5ee6e94ed02` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: #5e7ce2
- **MISSING FIELDS**: verification

**Name (H1)**: Fold Gate  — _read from src/ui/app.ts_

**Subtitle**: Folding schemes · Nova NIFS · relaxed R1CS  — _read from src/ui/app.ts_

**Description**: Slide two instance cards into one, expose the cross term between them, fold up to sixty-four steps, and open one final witness.  — _read from src/ui/app.ts_

**Why it matters**: Folding lets recursive proof systems advance a virtual machine one step at a time while retaining one compact instance. The ordering of one transcript hash is what prevents the prover from choosing the correction after seeing the challenge.  — _read from src/ui/app.ts_

**Card copy**: Fold two proofs into one: combining two satisfying R1CS instances leaves a computable cross term, and relaxing the system with a slack scalar and an error vector absorbs it, so one folded instance stands in for all of them.

**Chips**: Nova NIFS · Relaxed R1CS · Pedersen Commitment · ristretto255

**Implements**: Hash-to-curve `src/commit/pedersen.ts:10`, Pedersen commitment `src/attack/r-first.ts:1`, ristretto255 `src/commit/pedersen.ts:1`, SHA-512 `src/nifs/transcript.ts:26`

**Attacks shown**: _none derived_

**References**: EC point arithmetic, Ed25519, Fiat-Shamir, STARK, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-46766-1_9` — first seen README.md:175 (2×)
- `10.1007/978-3-031-15985-5_13` — first seen README.md:173 (2×)
- `10.1007/978-3-540-78524-8_1` — first seen README.md:174 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:176 (2×)
- `10.17487/RFC9380` — first seen README.md:178 (2×)
- `10.17487/RFC9496` — first seen README.md:179 (2×)
- `10.4230/LIPIcs.AFT.2023.18` — first seen README.md:177 (2×)
- `CRYPTO ’91` — first seen README.md:175 (2×)
- `CRYPTO 1991` — first seen src/student-challenge.ts:32 (1×)
- `CRYPTO 2022` — first seen README.md:173 (3×)
- `doi.org/10.1007/3-540-46766-1_9` — first seen README.md:175 (3×)
- `doi.org/10.1007/978-3-031-15985-5_13` — first seen README.md:173 (3×)
- `doi.org/10.1007/978-3-540-78524-8_1` — first seen README.md:174 (2×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:176 (2×)
- `doi.org/10.17487/RFC9380` — first seen README.md:178 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:179 (2×)
- `doi.org/10.4230/LIPIcs.AFT.2023.18` — first seen README.md:177 (2×)
- `eprint.iacr.org/2021/370` — first seen README.md:5 (1×)
- `RFC 9380` — first seen README.md:9 (5×)
- `RFC 9496` — first seen README.md:50 (3×)
- `RFC9380` — first seen src/commit/pedersen.ts:5 (1×)

**README — What Can Go Wrong**:

```text
- Revealing the Fiat-Shamir challenge before committing $T$ lets a dishonest prover solve backward for a correction that hides an unsatisfying step.
- Changing $W'$ after folding breaks both the witness commitment and the relaxed constraints.
- Changing $Com(T)$ after deriving $r$ changes the transcript challenge and is rejected.
- A zero challenge is rejected and re-derived under a domain-separated retry byte.
- Instances with $u = 0$, malformed vectors, and mismatched witness sizes fail closed.
- The UI caps histories at 64 steps; that cap is a teaching and responsiveness choice, not a cryptographic bound.
```

**Claims tested** (e2e/claims.spec.ts, 7 test(s)):

- `changing the step count before a queued fold starts cancels the old history` — e2e/claims.spec.ts:42
    - :53 `toBeEnabled` expected _no expected value_ _(none)_
    - :54 `toHaveText` expected `'Fold 2 steps'` _(literal)_
    - :55 `toBeHidden` expected _no expected value_ _(none)_
    - :56 `toContainText` expected `'8 real steps folded'` _(literal)_
    - :58 `toHaveText` expected `'2'` _(literal)_
    - :60 `toHaveText` expected `'Fold 2 steps again'` _(literal)_
    - :61 `toBeVisible` expected _no expected value_ _(none)_
    - :63 `toBeVisible` expected _no expected value_ _(none)_
    - :65 `toBeHidden` expected _no expected value_ _(none)_
    - :67 `toHaveText` expected `'4'` _(literal)_
    - :68 `toBeHidden` expected _no expected value_ _(none)_
- `the rendered instances are the R1CS this lab describes` — e2e/claims.spec.ts:71
- `rendered T exactly matches the cross term, and r follows from it` — e2e/claims.spec.ts:89
- `the folded instance is the linear combination the page claims` — e2e/claims.spec.ts:108
- `the final opening reproduces the accumulated commitments` — e2e/claims.spec.ts:133
    - :141 `toContainText` expected `'FOLDED 2 → 1, VALID'` _(literal)_
- `each attack path names the real cause and the broken mode forges` — e2e/claims.spec.ts:161
    - :163 `toHaveText` expected `[` _(expression)_
    - :168 `toContainText` expected `'the relaxed constraints and the witness commitment disagree'` _(literal)_
    - :171 `toContainText` expected `'recomputed challenge no longer matches'` _(literal)_
    - :174 `toContainText` expected `'unsatisfying'` _(literal)_
- `[hidden] states do not paint` — e2e/claims.spec.ts:181
    - :183 `toBe` expected `0` _(literal)_

**Mutation records** (5 file(s)):

- `e2e/verdict-mutations.ts` (52328 bytes)
- `mutation-evidence-challenge.json` (17941 bytes)
- `scripts/challenge-mutations.mjs` (12643 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation.mjs` (17581 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19880 bytes):

```markdown
An inspectable browser lab for Nova's non-interactive folding scheme, relaxed R1CS, and homomorphic Pedersen commitments over ristretto255.

[Live demo](https://systemslibrarian.github.io/crypto-lab-fold-gate/) · [Nova paper](https://eprint.iacr.org/2021/370) · [MIT license](LICENSE)
```

Full README: https://github.com/systemslibrarian/crypto-lab-fold-gate/blob/HEAD/README.md

---

## HTTPS Padlock

- **slug**: `crypto-lab-https-padlock`
- **repo**: https://github.com/systemslibrarian/crypto-lab-https-padlock
- **live**: https://systemslibrarian.github.io/crypto-lab-https-padlock/
- **commit_sha**: `31a40363dcf94d5b313110ec9b96835e73058993` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | SIGNATURES  ·  **level**: beginner  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: verification

**Name (H1)**: HTTPS Padlock  — _read from index.html_

**Subtitle**: X.509 · TLS 1.3 · what the padlock means  — _read from index.html_

**Description**: Parses the certificate a real site presented, walks the chain to a root that was trusted before you arrived, and lets you break each check in turn — then shows you a flawless certificate for a name that is not your bank.  — _read from index.html_

**Why it matters**: Almost everyone has been told the padlock means a site is safe. It does not say that, and it never did. Knowing exactly where its promises stop is the difference between reading a certificate and trusting a logo.  — _read from index.html_

**Card copy**: Take apart a certificate a real site presented, break each of its four checks in turn, then watch a flawless certificate for a lookalike domain pass every one. Reads captured certificates; it never connects to a site.

**Chips**: X.509 · ECDSA P-256 · RFC 5280 Subset · ClientHello Bytes Only

**Implements**: ECDSA `src/pki/path.ts:86`, SHA-256 `src/pki/parse.ts:114`, X25519 `src/tls/clienthello.ts:282`

**Attacks shown**: _none derived_

**References**: ChaCha20, ChaCha20-Poly1305, ECDH, Encrypted Client Hello, P-256, P-384, Poly1305, RSA, SHA-384, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/sp.2014.15` — first seen README.md:183 (2×)
- `10.1109/sp.2017.46` — first seen README.md:184 (2×)
- `10.1145/2382196.2382204` — first seen README.md:182 (2×)
- `10.1145/3433210.3453100` — first seen README.md:185 (2×)
- `10.17487/RFC5280` — first seen README.md:178 (2×)
- `10.17487/RFC6066` — first seen README.md:181 (2×)
- `10.17487/RFC9525` — first seen README.md:179 (2×)
- `10.17487/RFC9846` — first seen README.md:180 (2×)
- `doi.org/10.1109/sp.2014.15` — first seen README.md:183 (2×)
- `doi.org/10.1109/sp.2017.46` — first seen README.md:184 (2×)
- `doi.org/10.1145/2382196.2382204` — first seen README.md:182 (2×)
- `doi.org/10.1145/3433210.3453100` — first seen README.md:185 (2×)
- `doi.org/10.17487/RFC5280` — first seen README.md:178 (2×)
- `doi.org/10.17487/RFC6066` — first seen README.md:181 (2×)
- `doi.org/10.17487/RFC9525` — first seen README.md:179 (2×)
- `doi.org/10.17487/RFC9846` — first seen README.md:180 (2×)
- `RFC 2606` — first seen scripts/mint-toy-pki.mjs:100 (1×)
- `RFC 5280` — first seen README.md:23 (8×)
- `RFC 6066` — first seen README.md:24 (8×)
- `RFC 6125` — first seen README.md:25 (2×)
- `RFC 8446` — first seen README.md:24 (2×)
- `RFC 9525` — first seen README.md:25 (9×)
- `RFC 9846` — first seen README.md:24 (14×)
- `rfc9525` — first seen README.md:39 (1×)
- `rfc9846` — first seen README.md:38 (1×)

**README — What Can Go Wrong**:

```text
- **Reading the padlock as a safety badge.** It is a statement about a connection and a name.
  The attacker exhibit exists because this is the single most common and most costly
  misreading, and it is a misreading of a *correct* result.
- **Expecting a domain-validated certificate to identify a company.** It attests control of a
  name. `CN=github.com` carries no organization field at all, and its issuing CA has `DV` in
  its own name.
- **Assuming the hostname is private.** It is in the clear in the first packet, in this
  example — Encrypted ClientHello is the extension that hides it, and this message does not
  use one. [Blind Hello](https://systemslibrarian.github.io/crypto-lab-blind-hello/) is the lab
  for that fix.
- **Assuming the best cryptography was negotiated.** Negotiation happens before anyone has
  authenticated — though TLS 1.3 *does* check afterwards that the conversation was not
  altered, so this is not a free downgrade. What a padlock still does not tell you is which
  option was chosen.
  [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/) goes into it.
- **Trusting a chain because it validates.** Validation is a statement about signatures, names
  and dates. The lab's own store contains a toy root precisely so you can watch a perfect
  validation of a certificate you should not trust.
- **Confusing the lab's clock with yours.** The lab pins its own instant, stated on the page,
  so the expiry lesson cannot rot into an accident.
```

**Claims tested** (e2e/claims.spec.ts, 63 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `toHaveCount` expected `1` _(literal)_
- `the headline verdict` — e2e/claims.spec.ts:45
- `the padlock verdict reports the computed outcome, not a canned banner` — e2e/claims.spec.ts:46
    - :54 `toHaveCount` expected `4` _(literal)_
    - :55 `toHaveCount` expected `0` _(literal)_
- `the chain-length claim equals the boxes the page actually drew` — e2e/claims.spec.ts:58
- `signatures-checked sums to the number of links drawn` — e2e/claims.spec.ts:69
    - :74 `toBe` expected `'${links} of ${links}'` _(expression)_
- `promise 1, the key` — e2e/claims.spec.ts:78
- `the key check reports the curve the certificate actually carries` — e2e/claims.spec.ts:79
    - :88 `expect` expected _no expected value_ _(none)_
    - :92 `expect` expected _no expected value_ _(none)_
    - :99 `expect` expected _no expected value_ _(none)_
    - :101 `expect` expected _no expected value_ _(none)_
- `promise 2, the name check, re-derived independently` — e2e/claims.spec.ts:110
- `the page's name verdict agrees with an independent match of "${address}"` — e2e/claims.spec.ts:131
    - :140 `expect` expected _no expected value_ _(none)_
- `URL authority controls the name verdict and ClientHello: ${address}` — e2e/claims.spec.ts:150
    - :155 `toHaveAttribute` expected `'data-result', 'fail'` _(expression)_
    - :158 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
- `pasted URL badges preserve their complete text without page overflow at ${width}px` — e2e/claims.spec.ts:170
    - :180 `toHaveAttribute` expected `'data-result', expected === 'pass' ? 'fail' : 'pass'` _(expression)_
    - :182 `toHaveAttribute` expected `'data-result', expected` _(expression)_
    - :184 `toBeVisible` expected _no expected value_ _(none)_
    - :185 `toContainText` expected `address` _(expression)_
    - :187 `expect` expected _no expected value_ _(none)_
- `a failing name check names the actual cause` — e2e/claims.spec.ts:192
- `promise 4, expiry, re-derived from the dates on screen` — e2e/claims.spec.ts:202
- `an empty or out-of-range date leaves the visible clock at the day actually checked` — e2e/claims.spec.ts:203
    - :208 `toHaveValue` expected `'2026-10-04'` _(literal)_
    - :209 `toContainText` expected `'2037-01-01'` _(literal)_
    - :210 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
- `the time verdict agrees with an independent date comparison` — e2e/claims.spec.ts:214
    - :224 `expect` expected _no expected value_ _(none)_
- `an expired certificate says so, with the signatures still good` — e2e/claims.spec.ts:231
    - :239 `toHaveCount` expected `0` _(literal)_
- `promise 3, vouching` — e2e/claims.spec.ts:243
- `one flipped bit turns the vouching verdict red and names why` — e2e/claims.spec.ts:244
- `the root is reported as coming from the device, not the server` — e2e/claims.spec.ts:257
    - :262 `expect` expected _no expected value_ _(none)_
    - :265 `toHaveCount` expected `1` _(literal)_
- `a self-signed leaf is rejected and the page says it signed itself` — e2e/claims.spec.ts:271
- `the negative claim: a valid certificate does not establish the operator` — e2e/claims.spec.ts:291
- `1. the fixture is reachable through the UI` — e2e/claims.spec.ts:292
    - :295 `toBeChecked` expected _no expected value_ _(none)_
    - :296 `toHaveValue` expected `'login.yourbank-security.example'` _(literal)_
- `2. every verdict the page renders in that state reports success` — e2e/claims.spec.ts:299
    - :307 `toHaveCount` expected `4` _(literal)_
    - :308 `toHaveCount` expected `4` _(literal)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :312 `toHaveCount` expected `links` _(expression)_
- `3. the limitation is on screen in that state, as the lab\` — e2e/claims.spec.ts:320
    - :331 `expect` expected _no expected value_ _(none)_
    - :339 `toBeVisible` expected _no expected value_ _(none)_
    - :340 `toBe` expected `true` _(expression)_
- `the claim holds on the real chain too, where nothing is wrong at all` — e2e/claims.spec.ts:343
    - :345 `toHaveCount` expected `4` _(literal)_
    - :350 `expect` expected _no expected value_ _(none)_
- `the other three non-promises are shown, not asserted` — e2e/claims.spec.ts:355
- `honesty is not established, and says so with every check passing` — e2e/claims.spec.ts:356
    - :363 `toBe` expected `'yes'` _(literal)_
- `the hostname is readable in the bytes the page printed` — e2e/claims.spec.ts:366
    - :378 `toBe` expected `true` _(expression)_
    - :384 `toBe` expected `address` _(expression)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :393 `toBe` expected `trueOffset` _(expression)_
- `the encoded name follows a pasted URL and clears when the address is empty` — e2e/claims.spec.ts:402
    - :406 `toContainText` expected `'www.github.com'` _(literal)_
    - :407 `toBe` expected `'yes'` _(literal)_
    - :409 `toContainText` expected `'No DNS hostname'` _(literal)_
    - :410 `toHaveCount` expected `0` _(literal)_
    - :411 `toContainText` expected `'No example cipher-suite list'` _(literal)_
- `the cipher list is unauthenticated NOW and checked later, both stated` — e2e/claims.spec.ts:414
    - :420 `expect` expected _no expected value_ _(none)_
    - :427 `expect` expected _no expected value_ _(none)_
    - :429 `expect` expected _no expected value_ _(none)_
- `the page never contradicts itself` — e2e/claims.spec.ts:434
- `no passing-everything sentence survives: ${breakage.name}` — e2e/claims.spec.ts:459
    - :467 `toBeVisible` expected _no expected value_ _(none)_
    - :469 `expect` expected _no expected value_ _(none)_
    - :472 `toHaveAttribute` expected `'data-result', 'fail'` _(expression)_
    - :475 `expect` expected _no expected value_ _(none)_
    - :478 `expect` expected _no expected value_ _(none)_
- `with nothing broken, the passing sentence IS shown` — e2e/claims.spec.ts:491
    - :496 `expect` expected _no expected value_ _(none)_
- `what the reader types is treated as an address` — e2e/claims.spec.ts:505
- `a pasted URL matches, and only its host reaches the first message` — e2e/claims.spec.ts:506
    - :512 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :517 `expect` expected _no expected value_ _(none)_
    - :518 `expect` expected _no expected value_ _(none)_
- `the page keeps its own copy honest` — e2e/claims.spec.ts:522
- `the intro leads with plain language and no hex above it` — e2e/claims.spec.ts:523
    - :532 `toBe` expected `'intro'` _(literal)_
    - :534 `toMatch` expected `/[0-9a-f]{2}( [0-9a-f]{2}){3}/` _(regex)_
- `changing an input fully replaces the verdict, leaving nothing stale` — e2e/claims.spec.ts:537
    - :543 `expect` expected _no expected value_ _(none)_
    - :548 `expect` expected _no expected value_ _(none)_
    - :549 `expect` expected _no expected value_ _(none)_
    - :550 `toHaveCount` expected `1` _(literal)_
- `re-selecting the SAME site does not disturb a fresh verdict` — e2e/claims.spec.ts:553
    - :559 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :560 `toBe` expected `before` _(expression)_
- `nothing is hidden-but-painted, and no [hidden] cascade trap exists` — e2e/claims.spec.ts:563
    - :576 `toBe` expected `0` _(literal)_
    - :580 `toBe` expected `false` _(expression)_
- `the five-step lesson` — e2e/claims.spec.ts:593
- `arrives on step 1 of 5 with the real chain and every check passing` — e2e/claims.spec.ts:594
    - :600 `toBeChecked` expected _no expected value_ _(none)_
    - :601 `toHaveCount` expected `4` _(literal)_
- `each check leads with a plain state, not a paragraph` — e2e/claims.spec.ts:604
    - :609 `expect` expected _no expected value_ _(none)_
- `a failing check shows its cause WITHOUT being asked to` — e2e/claims.spec.ts:613
    - :620 `toBeVisible` expected _no expected value_ _(none)_
    - :621 `toContainText` expected `'evil.example'` _(literal)_
    - :623 `toBe` expected `true` _(expression)_
- `the causal summary names what changed AND what did not` — e2e/claims.spec.ts:626
- `the expiry step shows the dates failing and the signatures holding` — e2e/claims.spec.ts:637
    - :643 `toHaveAttribute` expected `'data-result', 'fail'` _(expression)_
    - :648 `toHaveCount` expected `0` _(literal)_
- `a prediction is scored against the option the reader picked` — e2e/claims.spec.ts:651
- `every step resets to its own baseline, inheriting nothing` — e2e/claims.spec.ts:660
    - :665 `toHaveAttribute` expected `'data-result', 'fail'` _(expression)_
    - :668 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
    - :669 `toHaveAttribute` expected `'data-result', 'pass'` _(expression)_
- `the lookalike step cannot inherit a tampered signature` — e2e/claims.spec.ts:672
    - :679 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :681 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :682 `toHaveCount` expected `4` _(literal)_
- `state badges say what the reader has left switched on` — e2e/claims.spec.ts:686
    - :688 `toHaveText` expected `['NOTHING CHANGED YET']` _(expression)_
    - :691 `toHaveCount` expected `1` _(literal)_
- `the closing check` — e2e/claims.spec.ts:695
- `three questions appear only after the lesson is finished` — e2e/claims.spec.ts:701
    - :703 `toHaveCount` expected `0` _(literal)_
    - :705 `toHaveCount` expected `9` _(literal)_
- `a wrong answer is explained and offers the experiment again` — e2e/claims.spec.ts:709
    - :714 `expect` expected _no expected value_ _(none)_
    - :717 `toBeVisible` expected _no expected value_ _(none)_
- `a right answer is scored right, and the count is computed` — e2e/claims.spec.ts:722
- `nothing is unlocked or awarded for clicking through` — e2e/claims.spec.ts:732
    - :740 `toMatch` expected `/complete|congratulations|well done|badge|certificate of/i` _(regex)_
- `the reader keeps their place` — e2e/claims.spec.ts:744
- `focus stays on the control that was activated` — e2e/claims.spec.ts:745
    - :753 `toBe` expected `id` _(expression)_
- `focus survives a scenario change` — e2e/claims.spec.ts:757
    - :762 `toBe` expected `'site-self-signed'` _(literal)_
- `an open disclosure survives an edit, and the caret keeps its place` — e2e/claims.spec.ts:765
    - :769 `expect` expected _no expected value_ _(none)_
    - :775 `expect` expected _no expected value_ _(none)_
    - :776 `toBe` expected `'address-input'` _(literal)_
- `definitions open by keyboard, not by hover` — e2e/claims.spec.ts:779
    - :782 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_
    - :787 `toHaveAttribute` expected `'aria-expanded', 'true'` _(expression)_
    - :789 `toBeVisible` expected _no expected value_ _(none)_
- `a pasted URL and other input work the reader should not have to do` — e2e/claims.spec.ts:793
- `date presets come from the certificate, not from a hardcoded list` — e2e/claims.spec.ts:794
    - :800 `toHaveValue` expected `'2026-11-30'` _(literal)_
    - :801 `toHaveAttribute` expected `'data-result', 'fail'` _(expression)_
    - :807 `toHaveValue` expected `'2026-11-30'` _(literal)_
- `hints and errors are tied to their inputs` — e2e/claims.spec.ts:810
    - :815 `expect` expected _no expected value_ _(none)_
    - :817 `toHaveCount` expected `1` _(literal)_

**Mutation records** (2 file(s)):

- `e2e/mutation-evidence.json` (11423 bytes)
- `e2e/verdict-mutations.json` (16973 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 21885 bytes):

```markdown
**X.509 · TLS 1.3 · what the padlock means**

Parses the real certificate a site presents, walks the chain to a root that was trusted before
you arrived, and separates four offline certificate checks from the properties a certificate alone cannot establish.

**[Open the live demo](https://systemslibrarian.github.io/crypto-lab-https-padlock/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-https-padlock/blob/HEAD/README.md

---

## TESLA Broadcast

- **slug**: `crypto-lab-tesla-broadcast`
- **repo**: https://github.com/systemslibrarian/crypto-lab-tesla-broadcast
- **live**: https://systemslibrarian.github.io/crypto-lab-tesla-broadcast/
- **commit_sha**: `0128e393ef18e95e4cd8ad870ebd03bed308b9bb` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #69c9ff
- **MISSING FIELDS**: verification

**Name (H1)**: TESLA Broadcast  — _read from index.html_

**Subtitle**: Timed broadcast authentication · RFC 4082  — _read from index.html_

**Description**: Build a one-way key chain and see how delayed disclosure lets receivers verify HMAC-authenticated broadcasts.  — _read from index.html_

**Why it matters**: A receiver must know that a key was still secret when a packet arrived. A wrong clock bound makes a valid tag compatible with a forged message.  — _read from index.html_

**Card copy**: Authenticate a broadcast with a one-way chain of HMAC keys disclosed later: forge a shared-key MAC, verify a later key after dropped packets, then spoof past a receiver whose clock bound is wrong.

**Chips**: HMAC-SHA-256 · One-Way Key Chain · Ed25519 · RFC 4082

**Implements**: Ed25519 `src/crypto/anchor.ts:1`, HMAC `src/crypto/hmac.ts:4`, SHA-256 `src/crypto/sha256.ts:1`

**Attacks shown**: _none derived_

**References**: AES, CMAC, SHA-3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/SECPRI.2000.848446` — first seen README.md:103 (2×)
- `10.1109/TAES.2021.3053129` — first seen README.md:106 (2×)
- `10.17487/RFC2104` — first seen README.md:107 (2×)
- `10.17487/RFC4082` — first seen README.md:104 (2×)
- `10.17487/RFC8032` — first seen README.md:108 (2×)
- `10.48550/arXiv.2501.09246` — first seen README.md:105 (2×)
- `doi.org/10.1109/SECPRI.2000.848446` — first seen README.md:103 (2×)
- `doi.org/10.1109/TAES.2021.3053129` — first seen README.md:106 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:107 (2×)
- `doi.org/10.17487/RFC4082` — first seen README.md:104 (3×)
- `doi.org/10.17487/RFC8032` — first seen README.md:108 (2×)
- `doi.org/10.48550/arXiv.2501.09246` — first seen README.md:105 (2×)
- `RFC 2104` — first seen README.md:107 (2×)
- `RFC 4082` — first seen README.md:5 (11×)
- `RFC 4231` — first seen README.md:81 (2×)
- `RFC 8032` — first seen README.md:81 (3×)
- `rfc4082` — first seen README.md:93 (2×)
- `rfc4231` — first seen src/main.ts:21 (1×)

**README — What Can Go Wrong**:

```text
If the receiver assumes a lag smaller than its true lag, a packet forged after disclosure passes the safety test, key-chain verification and real MAC verification. The valid tag does not prove authorship to a third party after disclosure.
```

**Claims tested** (e2e/claims.spec.ts, 5 test(s)):

- `the displayed clock inequality and actual HMAC explain both forged verdicts` — e2e/claims.spec.ts:8
    - :10 `toContainText` expected `'REJECTED'` _(literal)_
    - :11 `toContainText` expected `'Retired'` _(literal)_
    - :12 `toContainText` expected `'AUTHENTICATED'` _(literal)_
    - :14 `expect` expected _no expected value_ _(none)_
    - :17 `toBe` expected `Number(local)` _(expression)_
    - :18 `toBe` expected `Number(x)` _(expression)_
    - :19 `expect` expected _no expected value_ _(none)_
    - :20 `expect` expected _no expected value_ _(none)_
    - :22 `toBe` expected `wire![1]` _(expression)_
    - :23 `expect` expected _no expected value_ _(none)_
    - :24 `toContainText` expected `'REJECTED'` _(literal)_
- `the disclosed chain and receiver-created tags rederive independently` — e2e/claims.spec.ts:26
    - :31 `expect` expected _no expected value_ _(none)_
    - :32 `toBe` expected `parts![3]` _(expression)_
    - :36 `expect` expected _no expected value_ _(none)_
    - :38 `toBe` expected `keys![3]` _(expression)_
    - :41 `expect` expected _no expected value_ _(none)_
    - :43 `expect` expected _no expected value_ _(none)_
    - :45 `toBe` expected `wire![2]` _(expression)_
- `lost disclosures release real buffered packets, while a wide bound discards them` — e2e/claims.spec.ts:47
    - :52 `toContainText` expected `'K₄ released 4 waiting packet(s)'` _(literal)_
    - :54 `expect` expected _no expected value_ _(none)_
    - :55 `expect` expected _no expected value_ _(none)_
    - :57 `expect` expected _no expected value_ _(none)_
    - :60 `toBe` expected `keys![3]` _(expression)_
    - :65 `toContainText` expected `'Retired'` _(literal)_
    - :67 `toContainText` expected `'unsafe genuine packets: 4'` _(literal)_
    - :68 `toContainText` expected `'Authenticated intervals: none'` _(literal)_
- `the quoted Ed25519 signature cost matches the signature the page really makes` — e2e/claims.spec.ts:75
    - :78 `expect` expected _no expected value_ _(none)_
    - :81 `expect` expected _no expected value_ _(none)_
    - :82 `toBe` expected `Number(measured![1])` _(expression)_
    - :83 `toBe` expected `512` _(literal)_
    - :85 `toBe` expected `20` _(literal)_
    - :86 `toBe` expected `Number(measured![1])/rate` _(expression)_
    - :87 `toBe` expected `25.6` _(literal)_
- `the lesson distinguishes tag length, key length and disclosure time` — e2e/claims.spec.ts:90
    - :93 `toContainText` expected `'a uniformly random tag guess matches with probability'` _(literal)_
    - :94 `toContainText` expected `'A matching tag does not reveal the MAC key'` _(literal)_
    - :95 `toContainText` expected `'256-bit keys'` _(literal)_
    - :97 `toContainText` expected `'14.40 seconds'` _(literal)_
    - :98 `toContainText` expected `'at or after'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (20920 bytes)
- `scripts/challenge-mutations.mjs` (13007 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)
- `scripts/mutations.json` (1007 bytes)
- `scripts/mutations.mjs` (2596 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 10839 bytes):

```markdown
## What It Is

Implements an RFC 4082-style one-way HMAC-SHA-256 key chain, distinct MAC keys, an Ed25519-signed anchor, receiver safety check, and delayed-key broadcast authentication. Simulated sender and receiver clocks make the timing assumption inspectable. In the **Challenge**, students write a spoofer themselves in Python and measure how often it works. Not production crypto — a teaching demo. All material is generated in memory; this static site has no account, backend or key storage.
```

Full README: https://github.com/systemslibrarian/crypto-lab-tesla-broadcast/blob/HEAD/README.md

---

## Hostile Paths

- **slug**: `crypto-lab-hostile-paths`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hostile-paths
- **live**: https://systemslibrarian.github.io/crypto-lab-hostile-paths/
- **commit_sha**: `226fa046eaa9b096d43f91f5360bc02cc9f16428` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | MPC & THRESHOLD | PRIVACY  ·  **level**: advanced  ·  **--accent**: #63e6d3
- **MISSING FIELDS**: verification, limitations

**Name (H1)**: Hostile Paths  — _read from index.html_

**Subtitle**: Information-theoretic security · Shamir privacy · Reed–Solomon correction  — _read from index.html_

**Description**: Send one field symbol privately and reliably even when a computationally unbounded adversary owns whole paths.  — _read from index.html_

**Why it matters**: Secret sharing alone hides a message from up to t observers, but it does not survive active paths: one changed share can make a naive receiver release the wrong secret. The construction combines Shamir privacy with Reed–Solomon error correction; merely splitting a secret is not enough.  — _read from index.html_

**Card copy**: Send one symbol over independently modeled hostile paths: compare naive Shamir interpolation with Welch–Berlekamp error correction, vary observation, modification and loss, and compute exact one-round and interactive limits.

**Chips**: Shamir Sharing · Reed-Solomon · Welch–Berlekamp · PSMT

**Implements**: Reed-Solomon `src/psmt/decoder.ts:37`, Shamir secret sharing `src/psmt/protocol.ts:131`

**Attacks shown**: _none derived_

**Standards body**: _none_

**Implementation**: local TypeScript GF(257), Shamir-style polynomial sharing, Welch-Berlekamp decoding and independent subset decoding

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_20` — first seen README.md:270 (2×)
- `10.1007/978-3-540-70936-7_17` — first seen README.md:271 (2×)
- `10.1007/978-3-662-53641-4_12` — first seen README.md:272 (2×)
- `10.1145/138027.138036` — first seen README.md:186 (3×)
- `10.1145/358746.358762` — first seen README.md:269 (2×)
- `10.1145/359168.359176` — first seen README.md:200 (3×)
- `10.48550/arxiv.2610.06312` — first seen README.md:273 (2×)
- `arXiv:1608.01909` — first seen README.md:195 (1×)
- `arXiv:2610.06312v1` — first seen src/psmt/public-helper.ts:2 (1×)
- `CRYPTO ’86` — first seen README.md:270 (2×)
- `doi.org/10.1007/3-540-47721-7_20` — first seen README.md:270 (2×)
- `doi.org/10.1007/978-3-540-70936-7_17` — first seen README.md:271 (3×)
- `doi.org/10.1007/978-3-662-53641-4_12` — first seen README.md:272 (2×)
- `doi.org/10.1145/138027.138036` — first seen README.md:186 (4×)
- `doi.org/10.1145/358746.358762` — first seen README.md:269 (3×)
- `doi.org/10.1145/359168.359176` — first seen README.md:200 (4×)
- `doi.org/10.48550/arxiv.2610.06312` — first seen README.md:273 (2×)

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:8
    - :8 `toContainText` expected `"independently checked"` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:18
    - :18 `toHaveText` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:21
    - :21 `toContainText` expected `"independently checked"` _(literal)_
- `default transcript is a real degree-one word and both decoders recover` — e2e/claims.spec.ts:24
    - :28 `toHaveCount` expected `4` _(literal)_
    - :39 `toBe` expected `42` _(literal)_
    - :41 `toBe` expected _no expected value_ _(none)_
    - :45 `toBe` expected `"modify"` _(literal)_
    - :46 `toBe` expected `mod(sent[0]! + 1)` _(expression)_
    - :47 `toBe` expected `"honest"` _(literal)_
    - :48 `toHaveText` expected `"257"` _(literal)_
    - :49 `toHaveText` expected `"1"` _(literal)_
    - :50 `toContainText` expected `"wrong"` _(literal)_
    - :51 `toHaveText` expected `"recovered 42"` _(literal)_
    - :52 `toHaveText` expected `"recovered 42"` _(literal)_
    - :53 `toHaveText` expected `"2·1 + 0 = 2"` _(literal)_
    - :54 `toHaveText` expected `"≤"` _(literal)_
    - :55 `toHaveText` expected `"n − (t+1) = 2"` _(literal)_
    - :56 `expect` expected _no expected value_ _(none)_
- `changed inputs retire old evidence before a fresh run` — e2e/claims.spec.ts:61
    - :64 `toHaveText` expected `"recovered 42"` _(literal)_
    - :66 `toContainText` expected _no expected value_ _(none)_
    - :69 `toContainText` expected _no expected value_ _(none)_
    - :73 `toHaveText` expected `"recovered 77"` _(literal)_
    - :74 `toHaveText` expected `"recovered 77"` _(literal)_
- `mixed error and erasure satisfy the exact t=2 correction inequality` — e2e/claims.spec.ts:77
    - :86 `toHaveCount` expected `7` _(literal)_
    - :87 `toHaveText` expected `"recovered 200"` _(literal)_
    - :88 `toHaveText` expected `"recovered 200"` _(literal)_
    - :89 `toHaveText` expected `"2·1 + 1 = 3"` _(literal)_
    - :90 `toHaveText` expected `"n − (t+1) = 4"` _(literal)_
    - :91 `toHaveText` expected `"257"` _(literal)_
- `three one-way paths expose ambiguity and withdraw the guarantee` — e2e/claims.spec.ts:94
    - :99 `toHaveText` expected `"4"` _(literal)_
    - :100 `toContainText` expected _no expected value_ _(none)_
    - :103 `toContainText` expected `"REFUSED"` _(literal)_
    - :104 `expect` expected _no expected value_ _(none)_
    - :117 `toEqual` expected `[` _(expression)_
- `too many changed paths give a wrong message, and the page says so` — e2e/claims.spec.ts:124
    - :129 `toHaveText` expected `"output 33 (wrong)"` _(literal)_
    - :130 `toHaveText` expected `"recovered 33"` _(literal)_
    - :131 `expect` expected _no expected value_ _(none)_
    - :134 `toContainText` expected _no expected value_ _(none)_
    - :137 `expect` expected _no expected value_ _(none)_
- `two-round feedback shows the 2t+1 theorem boundary but executes no fake protocol` — e2e/claims.spec.ts:142
    - :148 `toHaveText` expected `"3"` _(literal)_
    - :149 `toContainText` expected _no expected value_ _(none)_
    - :153 `toContainText` expected _no expected value_ _(none)_
    - :156 `toHaveCount` expected `0` _(literal)_
    - :157 `toContainText` expected `"different construction"` _(literal)_
- `one-round feedback is rejected as an invalid round model` — e2e/claims.spec.ts:160
    - :164 `toContainText` expected _no expected value_ _(none)_
    - :167 `toContainText` expected _no expected value_ _(none)_
- `more than t observations reveal the exact secret and withdraw privacy` — e2e/claims.spec.ts:172
    - :178 `toHaveText` expected `"1"` _(literal)_
    - :179 `toHaveText` expected `"1"` _(literal)_
    - :180 `toContainText` expected _no expected value_ _(none)_
    - :183 `toHaveText` expected `"recovered 42"` _(literal)_
    - :184 `expect` expected _no expected value_ _(none)_
- `empty message is refused and an explicit zero is a valid byte` — e2e/claims.spec.ts:189
    - :194 `toBeVisible` expected _no expected value_ _(none)_
    - :195 `toHaveCount` expected `0` _(literal)_
    - :198 `toHaveText` expected `"recovered 0"` _(literal)_
    - :199 `toContainText` expected _no expected value_ _(none)_
- `invalid action totals release no stale protocol result` — e2e/claims.spec.ts:204
    - :211 `toContainText` expected `"path actions exceed"` _(literal)_
    - :212 `toBeVisible` expected _no expected value_ _(none)_
    - :213 `toHaveCount` expected `0` _(literal)_
- `source and limitation claims remain explicit` — e2e/claims.spec.ts:216
    - :217 `expect` expected _no expected value_ _(none)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :228 `expect` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (1939 bytes)
- `scripts/challenge-mutations.mjs` (1610 bytes)
- `scripts/check-challenge-mutations.mjs` (7827 bytes)
- `scripts/claim-mutations.mjs` (9350 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18599 bytes):

```markdown
Executable one-round perfectly secure message transmission (PSMT) lesson over
modeled hostile paths.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hostile-paths/blob/HEAD/README.md

---

## SAML Binding

- **slug**: `crypto-lab-saml-binding`
- **repo**: https://github.com/systemslibrarian/crypto-lab-saml-binding
- **live**: https://systemslibrarian.github.io/crypto-lab-saml-binding/
- **commit_sha**: `42098d4c008c3ea0ec0914fae2468ca7e05060d6` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | SIGNATURES | ATTACKS  ·  **level**: advanced  ·  **--accent**: #5ad1c8
- **MISSING FIELDS**: verification, limitations

**Name (H1)**: SAML Binding  — _read from src/main.ts_

**Subtitle**: SAML 2.0 Web Browser SSO · XML Signature 1.1  — _read from src/main.ts_

**Description**: This lab builds a synthetic SAML 2.0 Web Browser SSO response, signs it with a key generated in this tab, and runs it through two service providers that differ at one load-bearing interface boundary.  — _read from src/main.ts_

**Why it matters**: A real XML signature can verify perfectly over a document, and the application reading that document can still authorize the wrong person. Here that person is an administrator account that no identity provider ever asserted.  — _read from src/main.ts_

**Card copy**: Sign a synthetic SAML login response, then watch a genuine XML signature verify while a vulnerable consumer authorizes from the wrong assertion. Compare bound-element verification, profile checks, replay state and negative controls.

**Chips**: SAML 2.0 Subset · XML Signature · Signature Wrapping · Element Binding

**Implements**: RSA `src/saml/keys.ts:31`, SAML 2.0 `src/saml/build.ts:84`, SHA-256 `src/saml/keys.ts:33`, XML Signature `src/saml/sign.ts:42`

**Attacks shown**: XML signature wrapping `src/saml/attacks.ts:116`

**References**: SHA-1, WebAuthn

**Standards body**: IETF, NIST, OASIS, W3C

**Implementation**: xmldsigjs XML Signature / WebCrypto RSA-2048 and SHA-256 / local TypeScript bounded SAML profile, element-binding and replay-state teaching implementation

**Spec citations, exactly as written**:

- `10.1007/978-3-030-71522-9_906`` — first seen README.md:191 (1×)
- `10.1145/1103022.1103026` — first seen README.md:311 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:314 (2×)
- `doi.org/10.1145/1103022.1103026` — first seen README.md:311 (2×)
- `doi.org/10.17487/RFC3275` — first seen src/student-challenge.ts:37 (1×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:314 (2×)
- `FIPS 180-4` — first seen README.md:314 (2×)
- `RFC 2606` — first seen README.md:42 (2×)
- `RFC 3275` — first seen src/student-challenge.ts:38 (1×)
- `RFC 3741` — first seen README.md:228 (1×)

**Claims tested** (e2e/claims.spec.ts, 11 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:111
    - :111 `expect` expected _no expected value_ _(none)_
- `the honest baseline authorizes the subject its own document names` — e2e/claims.spec.ts:115
    - :120 `toHaveLength` expected `1` _(literal)_
    - :121 `toBe` expected `1` _(literal)_
    - :125 `expect` expected _no expected value_ _(none)_
    - :126 `expect` expected _no expected value_ _(none)_
    - :129 `toBe` expected `'#${rendered.assertions[0]!.id}'` _(expression)_
- `the wrapped document really carries two assertions, nested as the page says` — e2e/claims.spec.ts:132
    - :139 `toHaveLength` expected `2` _(literal)_
    - :142 `toBe` expected `1` _(literal)_
    - :143 `expect` expected _no expected value_ _(none)_
    - :144 `toBe` expected `rendered.assertions[1]!.subject` _(expression)_
    - :152 `toBe` expected `rendered.assertions[0]!.id` _(expression)_
    - :153 `toBe` expected `rendered.assertions[0]!.subject` _(expression)_
    - :154 `toBe` expected `'1'` _(literal)_
- `the signature covers the deeper assertion, and the page says which` — e2e/claims.spec.ts:157
    - :164 `toBe` expected `'#${signedId}'` _(expression)_
    - :167 `expect` expected _no expected value_ _(none)_
    - :169 `expect` expected _no expected value_ _(none)_
- `the digest the page displays is the digest in the document` — e2e/claims.spec.ts:172
    - :177 `expect` expected _no expected value_ _(none)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :183 `expect` expected _no expected value_ _(none)_
    - :187 `toBe` expected `true` _(expression)_
    - :188 `toBe` expected `true` _(expression)_
    - :189 `expect` expected _no expected value_ _(none)_
- `the vulnerable consumer authorizes the attacker and the repaired one refuses` — e2e/claims.spec.ts:192
    - :202 `toHaveCount` expected `2` _(literal)_
    - :206 `expect` expected _no expected value_ _(none)_
    - :207 `expect` expected _no expected value_ _(none)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :210 `expect` expected _no expected value_ _(none)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :222 `toBe` expected `0` _(literal)_
- `every negative control behaves the way the page predicts` — e2e/claims.spec.ts:225
    - :231 `toBe` expected `23` _(literal)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :236 `expect` expected _no expected value_ _(none)_
    - :237 `expect` expected _no expected value_ _(none)_
    - :238 `expect` expected _no expected value_ _(none)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :242 `toEqual` expected `[]` _(expression)_
    - :246 `expect` expected _no expected value_ _(none)_
    - :247 `expect` expected _no expected value_ _(none)_
- `signature tampering and signature wrapping are separate rows with separate layers` — e2e/claims.spec.ts:250
    - :268 `toBe` expected `'signature'` _(literal)_
    - :269 `expect` expected _no expected value_ _(none)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :272 `toBe` expected `'binding'` _(literal)_
    - :273 `toMatch` expected `/^authorized/` _(regex)_
    - :274 `expect` expected _no expected value_ _(none)_
- `running one scenario retires the other panel` — e2e/claims.spec.ts:277
    - :280 `toBeVisible` expected _no expected value_ _(none)_
    - :283 `toContainText` expected `'Retired'` _(literal)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :287 `toContainText` expected `'Retired'` _(literal)_
    - :288 `expect` expected _no expected value_ _(none)_
- `key material is generated on this run and shown as such` — e2e/claims.spec.ts:291
    - :293 `toHaveText` expected `'not generated yet'` _(literal)_
    - :298 `toMatch` expected `/^RSA-2048, SPKI SHA-256 [0-9a-f]{8}…[0-9a-f]{8}$/` _(regex)_
    - :299 `toMatch` expected `/^RSA-2048, SPKI SHA-256 [0-9a-f]{8}…[0-9a-f]{8}$/` _(regex)_
    - :300 `toBe` expected `attacker` _(expression)_
- `the page keeps its profile name, its synthetic warning and its omissions visible` — e2e/claims.spec.ts:303
    - :311 `expect` expected _no expected value_ _(none)_
    - :312 `expect` expected _no expected value_ _(none)_
    - :313 `expect` expected _no expected value_ _(none)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :323 `expect` expected _no expected value_ _(none)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (19504 bytes)
- `scripts/challenge-mutations.mjs` (14558 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutations.mjs` (12838 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23903 bytes):

```markdown
## What It Is

A browser-based teaching lab about the gap between verifying an XML signature and
authorizing from the object that signature actually covered. It builds a synthetic
SAML 2.0 Web Browser SSO response, signs the assertion with an RSA-2048 key generated
in the page by Web Crypto, and feeds the same bytes to two service providers that
differ at one load-bearing interface boundary: one asks a signature library a yes/no question and then
asks the document, separately, which assertion to use, while the other takes the
element verification returned and never queries again. On an honest response they
agree. On an XML Signature Wrapping document — where the original, still-signed
assertion is moved into a forged one and nothing cryptographic is touched — the
signature still verifies, every implemented check passes on the attacker's selected
assertion, and the first consumer authorizes an administrator account that no identity
provider ever asserted. The hostile document is not claimed to be conforming identity-
provider output; it is an adversarial input that isolates a consumer-side binding bug.
Nothing here contacts a real identity provider, processes a real identity, or is a
production SAML stack.

Below the comparison, a **Challenge** asks the student to write the wrapping attack in
Python, inside the page, against the same two consumers, and to measure how often it works
over fresh games. A take-home Python kit plays the same games offline.
```

Full README: https://github.com/systemslibrarian/crypto-lab-saml-binding/blob/HEAD/README.md

---

## Noisy Parity

- **slug**: `crypto-lab-noisy-parity`
- **repo**: https://github.com/systemslibrarian/crypto-lab-noisy-parity
- **live**: https://systemslibrarian.github.io/crypto-lab-noisy-parity/
- **commit_sha**: `001013d7a91f3ae8bd38b795719735164eee5974` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ATTACKS  ·  **level**: advanced  ·  **--accent**: #e3b23c
- **MISSING FIELDS**: verification

**Name (H1)**: Noisy Parity  — _read from index.html_

**Subtitle**: LPN · HB / HB+ tag authentication · man-in-the-middle  — _read from index.html_

**Description**: Run real HB and HB+ rounds over Learning Parity with Noise  — _read from index.html_

**Why it matters**: HB+ came with a security proof — and every honest reader’s accept-or-reject still hands a key bit to anyone who can alter the challenges in transit. A proof covers only the attacker it models; this is what lives in the gap.  — _read from index.html_

**Card copy**: Run HB and HB+ over Learning Parity with Noise, break HB as a malicious reader, then read the HB+ key one accept-or-reject at a time as the man-in-the-middle its proof never modelled.

**Chips**: LPN · HB / HB+ · Gaussian Elimination over GF(2) · Man-in-the-Middle

**Implements**: UNKNOWN

**Attacks shown**: Key recovery `src/ui/panel-negative.ts:97`, Man-in-the-middle `src/lpn/bench.ts:7`

**Comment-only (named in code comments, not executed)**: MD5 `mutations/run.mjs:16`

**References**: BIKE, MD5, SHA-256

**Standards body**: _none_

**Implementation**: UNKNOWN

**Spec citations, exactly as written**:

- `10.1007/11535218_18` — first seen README.md:137 (2×)
- `10.1007/11761679_6` — first seen README.md:138 (2×)
- `10.1007/3-540-45682-1_4` — first seen README.md:136 (2×)
- `10.1007/978-3-540-78967-3_21` — first seen README.md:140 (2×)
- `10.1007/978-3-540-89255-7_8` — first seen README.md:141 (2×)
- `10.1007/s12095-015-0149-2` — first seen README.md:142 (2×)
- `10.1049/el:20052622` — first seen README.md:139 (2×)
- `ASIACRYPT 2001` — first seen README.md:11 (5×)
- `ASIACRYPT 2008` — first seen README.md:141 (2×)
- `CRYPTO 2005` — first seen README.md:11 (5×)
- `doi.org/10.1007/11535218_18` — first seen README.md:137 (3×)
- `doi.org/10.1007/11761679_6` — first seen README.md:138 (2×)
- `doi.org/10.1007/3-540-45682-1_4` — first seen README.md:136 (3×)
- `doi.org/10.1007/978-3-540-78967-3_21` — first seen README.md:140 (2×)
- `doi.org/10.1007/978-3-540-89255-7_8` — first seen README.md:141 (2×)
- `doi.org/10.1007/s12095-015-0149-2` — first seen README.md:142 (2×)
- `doi.org/10.1049/el:20052622` — first seen README.md:139 (2×)
- `ePrint 2005/237` — first seen src/attack/chosen-challenge.ts:5 (5×)
- `ePrint 2008/028` — first seen README.md:112 (1×)
- `eprint.iacr.org/2005/237` — first seen README.md:118 (2×)
- `eprint.iacr.org/2008/028` — first seen README.md:118 (1×)
- `EUROCRYPT 2006` — first seen README.md:138 (2×)
- `EUROCRYPT 2008` — first seen README.md:118 (3×)

**README — What Can Go Wrong**:

```text
- **The threshold trade-off.** At the originally proposed threshold `t = ⌈r·η⌉`, an honest tag is falsely rejected about 44% of the time (`r = 80, η = 0.25`). Raising `t` cuts false rejects but raises false accepts; the HB# paper notes the proposed threshold is unusably high. Exhibit 2 lets you move `t` and watch both rates.
- **The proof-model lesson.** HB+ was *proved* secure — against an adversary that attacks the tag, then the reader. The man-in-the-middle attacks both at once, and each accept-or-reject the honest reader emits leaks one bit of `x`. The proof is not wrong; its model is too narrow. This is the whole point of the lab, isolated in exhibit 6.
- **Ambiguous rejections.** A single rejection does not prove a tampered bit is 1, because an honest session already fails ~44% of the time. The attack repeats until the first acceptance (bit 0) or `m` rejections in a row (bit 1). At `m = 1` the recovered key is wrong; exhibit 5 shows this rather than hiding it.
```

**Claims tested** (e2e/claims.spec.ts, 11 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:13
    - :13 `toBeVisible` expected _no expected value_ _(none)_
- `displayed claims are true` — e2e/claims.spec.ts:28
- `the exact P_FR equals an independent binomial tail of the r, t, η on screen` — e2e/claims.spec.ts:29
    - :38 `toBeCloseTo` expected `independent, 3` _(expression)_
    - :39 `toBe` expected `independent.toPrecision(4)` _(expression)_
- `the error count equals the number of failed round cells` — e2e/claims.spec.ts:42
    - :48 `toBe` expected `failedCells` _(expression)_
- `the attacker bit count equals the number of filled key cells` — e2e/claims.spec.ts:51
    - :58 `toBe` expected `filled` _(expression)_
    - :59 `toBe` expected `1` _(literal)_
- `a fully recovered key shows no wrong cells when the verdict says it matches` — e2e/claims.spec.ts:62
    - :67 `toHaveAttribute` expected `'data-tone', 'alarm', { timeout: 120_000 }` _(expression)_
    - :69 `toHaveCount` expected `0` _(literal)_
    - :70 `toHaveCount` expected `224` _(literal)_
- `changing a parameter retires the stale verdict; re-running the same inputs does not` — e2e/claims.spec.ts:73
    - :77 `toBeVisible` expected _no expected value_ _(none)_
    - :80 `toBeVisible` expected _no expected value_ _(none)_
    - :81 `toHaveCount` expected `0` _(literal)_
    - :84 `toBeVisible` expected _no expected value_ _(none)_
    - :86 `toBeVisible` expected _no expected value_ _(none)_
    - :87 `toHaveCount` expected `0` _(literal)_
- `the size of the published key space is the real value of 2^224` — e2e/claims.spec.ts:90
    - :95 `toBe` expected `'2.7e+67'` _(literal)_
    - :96 `toContainText` expected `'2^224 ≈ 2.7 × 10^67'` _(literal)_
    - :97 `toContainText` expected `'atoms'` _(literal)_
- `the six non-arrival panels ship hidden and empty ([hidden] probe)` — e2e/claims.spec.ts:100
    - :103 `toBeHidden` expected _no expected value_ _(none)_
    - :104 `expect` expected _no expected value_ _(none)_
- `negative claim (§4.1d)` — e2e/claims.spec.ts:109
- `HB+ proof does not cover the man-in-the-middle, shown as a live fixture` — e2e/claims.spec.ts:110
    - :116 `toBeVisible` expected _no expected value_ _(none)_
    - :117 `toContainText` expected `'does not cover an adversary who alters the reader'` _(literal)_
    - :121 `toBeVisible` expected _no expected value_ _(none)_
    - :126 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :127 `toContainText` expected `'AUTHENTICATED'` _(literal)_
    - :128 `toHaveCount` expected `0` _(literal)_
    - :131 `toBeVisible` expected _no expected value_ _(none)_
    - :132 `toContainText` expected `'no failure code'` _(literal)_

**Mutation records** (4 file(s)):

- `e2e/mutation-registry.ts` (1194 bytes)
- `mutation-evidence-challenge.json` (22053 bytes)
- `scripts/challenge-mutations.mjs` (14877 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20624 bytes):

```markdown
**LPN · HB / HB+ tag authentication · man-in-the-middle**

An interactive, browser-only lab for the HB and HB+ lightweight authentication protocols over **Learning Parity with Noise (LPN)**. Run honest rounds, break HB as a malicious reader, watch HB+ shrug that attack off, and then watch the man-in-the-middle recover the HB+ key one accept-or-reject at a time — with the exact false-reject and false-accept rates printed beside every session.

> **Not production cryptography — a teaching demo of two broken research protocols.** Both HB and HB+ on this page are broken on purpose; neither is fit to authenticate anything. Everything runs in the browser, in memory, with no backend. There is no RFC, no FIPS, and no published test-vector file for these protocols; what stands in for vectors is described under **Build & Verify**.
```

Full README: https://github.com/systemslibrarian/crypto-lab-noisy-parity/blob/HEAD/README.md

---

## Passport Key

- **slug**: `crypto-lab-passport-key`
- **repo**: https://github.com/systemslibrarian/crypto-lab-passport-key
- **live**: https://systemslibrarian.github.io/crypto-lab-passport-key/
- **commit_sha**: `f059fcb8ffc6ea44915b226f7c62a9722fbcafe3` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #d1a05a
- **MISSING FIELDS**: verification

**Name (H1)**: Passport Key  — _read from index.html_

**Subtitle**: Basic Access Control · ICAO Doc 9303 Part 11  — _read from index.html_

**Description**: Derives an e-passport chip's keys from the characters printed in its machine-readable zone, reproduces the standard's own worked example value for value, runs a live handshake with fresh nonces, and then opens one recorded session by searching offline for the birth and expiry dates.  — _read from index.html_

**Why it matters**: A key derived from data printed on a document is only as strong as that data is hard to guess. Every message here verifies and both sides accept — and a recording of the exchange still falls to an offline search, because the printed data was never a secret. That is why ICAO introduced a password-authenticated key exchange to replace this.  — _read from index.html_

**Card copy**: How an e-passport chip's Basic Access Control keys come from the printed machine-readable zone (ICAO Doc 9303), with SHA-1, two-key Triple-DES and the retail MAC built by hand, and one recorded session opened by an offline search.

**Chips**: SHA-1 · DES · Triple-DES CBC · Retail MAC · ICAO Doc 9303 · Offline Search

**Implements**: 3DES `src/bac/des.ts:264`, DES `src/bac/des.ts:222`, KMAC `src/bac/search.ts:271`, SHA-1 `src/bac/sha1.ts:41`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: AES `src/bac/vectors.ts:20`

**References**: AES, CPace, Diffie-Hellman, Dragonfly, ECDH, J-PAKE, OPAQUE, SRP, bcrypt

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11908739_11` — first seen README.md:321 (2×)
- `10.1007/978-3-642-04474-8_3` — first seen README.md:324 (2×)
- `10.1007/978-3-642-14577-3_5` — first seen README.md:323 (2×)
- `10.1109/securecomm.2005.59` — first seen README.md:320 (2×)
- `10.1109/tc.2008.80` — first seen README.md:322 (2×)
- `10.17487/RFC3174` — first seen README.md:325 (2×)
- `doi.org/10.1007/11908739_11` — first seen README.md:321 (2×)
- `doi.org/10.1007/978-3-642-04474-8_3` — first seen README.md:324 (2×)
- `doi.org/10.1007/978-3-642-14577-3_5` — first seen README.md:323 (2×)
- `doi.org/10.1109/securecomm.2005.59` — first seen README.md:320 (3×)
- `doi.org/10.1109/tc.2008.80` — first seen README.md:322 (2×)
- `doi.org/10.17487/RFC3174` — first seen README.md:325 (3×)
- `FIPS 180-4` — first seen src/bac/sha1.ts:2 (5×)
- `FIPS PUB 180-4` — first seen README.md:18 (4×)
- `ISO/IEC 11568-2` — first seen src/bac/des.ts:5 (1×)
- `ISO/IEC 11770-2` — first seen README.md:23 (2×)
- `ISO/IEC 9797-1` — first seen README.md:21 (10×)
- `RFC 3174` — first seen README.md:261 (7×)
- `SP 800-38A` — first seen src/bac/vectors.ts:20 (1×)

**README — What it does NOT prove**:

```text
The page states its own limits, and the claims suite asserts that it does:

- **It says nothing about any country's documents.** The guess counts are counts of
  possibilities under a uniform-choice assumption that Appendix A explicitly says does not
  hold. They are not measurements of any real passport's strength.
- **It does not show how a recording would be obtained.** The contactless radio layer,
  eavesdropping range and reader hardware are out of scope; the lab starts from the
  assumption that someone has the bytes.
- **A successful handshake proves nothing about an eavesdropper.** That is the lab's
  negative claim, and exhibit 5 is its evidence.
```

**README — What Can Go Wrong**:

```text
**The concept:** a key derived from data printed on the document is only as strong as that
data is hard to guess. The protocol around it can be executed perfectly and still leave
every recorded session open to an offline search.

Specifically:

- **The derivation has no salt and no work factor.** One SHA-1 call turns the 24 printed
  characters into a 16-byte seed; two purpose-separated derivations, using counters 1 and 2,
  then produce the encryption and MAC keys. A candidate costs two SHA-1 compressions and seven DES block
  operations, which is why a browser tab manages tens of thousands of guesses a second. A
  salt would not have helped much either: it would have to be printed on the document too.
- **The standard's own caution.** Appendix A puts the maximum strength at "approximately 56
  Bit for a numeric Document Number" and 73 for an alphanumeric one, then adds that the
  second figure "requires the Document Number to be randomly and uniformly chosen which is
  usually not the case", and that the real entropy "may be lower, e.g. if the attacker knows
  all Document Numbers in use or is able to correlate Document Numbers and Dates of Expiry".
- **The number is not treated as a secret.** Juels, Molnar and Wagner noted in 2005 that
  "entities such as cruise ships, travel agents, airlines, and many others will see the
  number and may include it on paper documents". Declaring it known is what turns a 56-bit
  count into a 17-bit one.
- **The key never changes.** The same paper: "a single fixed key is used for the lifetime of
  the e-passport. As a consequence, it is impossible to revoke a reader's access." A
  recording does not expire.
- **A checksum-only check would accept a replay.** A chip must verify the MAC *and* confirm
  its own nonce came back. The repository tests that with a cryptogram whose MAC is
  perfectly valid and whose nonce is from another session — the only case that separates the
  two behaviours.
- **Padding method 2 is not a detail.** E_IFD is exactly four blocks, so zero padding adds
  nothing where method 2 adds a whole block. Over the standard's own message the two give
  `5F1448EEA8AD90A7` and `AAE3F35132ED3465`.
```

**Claims tested** (e2e/claims.spec.ts, 51 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:59
    - :59 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `exhibit 1 — the printed data` — e2e/claims.spec.ts:64
- `arrives holding the ICAO specimen from Appendix D` — e2e/claims.spec.ts:65
    - :69 `toHaveValue` expected `'L898902C<'` _(literal)_
    - :70 `toHaveValue` expected `'690806'` _(literal)_
    - :71 `toHaveValue` expected `'940623'` _(literal)_
    - :72 `toHaveText` expected `'L898902C<369080619406236'` _(literal)_
- `every displayed check digit is what the rule independently gives` — e2e/claims.spec.ts:75
    - :88 `toBe` expected `checkDigitIndependently(field)` _(expression)_
- `each check-digit column sums to the total the page prints` — e2e/claims.spec.ts:92
    - :100 `toBe` expected `printedSum` _(expression)_
    - :103 `toBe` expected `digit` _(expression)_
- `the marked characters are exactly MRZ_information` — e2e/claims.spec.ts:106
    - :114 `toBe` expected `info` _(expression)_
- `the printed line carries a composite check digit that verifies itself` — e2e/claims.spec.ts:117
    - :124 `toHaveLength` expected `44` _(literal)_
    - :126 `toBe` expected `checkDigitIndependently(covered)` _(expression)_
- `a wrong date is refused by name, and the page says which field` — e2e/claims.spec.ts:129
    - :133 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :137 `toContainText` expected `'no month 13'` _(literal)_
    - :138 `toHaveAttribute` expected _no expected value_ _(none)_
- `an over-long document number is refused and the reason names the field width` — e2e/claims.spec.ts:144
    - :148 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :149 `toContainText` expected `'10 characters'` _(literal)_
    - :150 `toContainText` expected `'optional-data'` _(literal)_
- `the page says it wants specimen data, not a real document` — e2e/claims.spec.ts:153
    - :157 `toContainText` expected `'Specimen data only'` _(literal)_
    - :158 `toContainText` expected _no expected value_ _(none)_
- `nothing about the document is persisted` — e2e/claims.spec.ts:163
    - :167 `toContainText` expected `'ZZ9999999'` _(literal)_
    - :178 `toEqual` expected `['theme']` _(expression)_
    - :179 `expect` expected _no expected value_ _(none)_
    - :180 `toBe` expected `0` _(literal)_
    - :183 `toHaveValue` expected `'L898902C<'` _(literal)_
- `exhibit 2 — from print to keys` — e2e/claims.spec.ts:189
- `every key on screen matches ICAO Doc 9303 Part 11 Appendix D` — e2e/claims.spec.ts:190
    - :207 `toBe` expected `want.toUpperCase()` _(expression)_
    - :208 `toBe` expected `want.toUpperCase()` _(expression)_
    - :210 `toBeVisible` expected _no expected value_ _(none)_
- `the parity adjustment changes the printed key bytes` — e2e/claims.spec.ts:213
    - :221 `toBe` expected `'AB94FCEDF2664EDFB9B291F85D7F77F2'` _(literal)_
    - :222 `toBe` expected `'AB94FDECF2674FDFB9B391F85D7F76F2'` _(literal)_
    - :223 `toBe` expected `after` _(expression)_
    - :228 `toBe` expected `b & 0xfe` _(expression)_
- `the parity table reports odd parity for every byte of the adjusted key` — e2e/claims.spec.ts:232
    - :238 `toHaveCount` expected `16` _(literal)_
    - :240 `toHaveLength` expected `16` _(literal)_
    - :243 `toBe` expected `1` _(literal)_
    - :245 `toHaveClass` expected `/verdict-pass/` _(regex)_
- `the agreement card disappears for a document the standard never worked through` — e2e/claims.spec.ts:248
    - :257 `toContainText` expected _no expected value_ _(none)_
    - :260 `toHaveCount` expected `0` _(literal)_
    - :261 `toBeVisible` expected _no expected value_ _(none)_
    - :265 `toHaveText` expected `'AB1234567185123163001019'` _(literal)_
- `a one-character change to the printed data changes both keys completely` — e2e/claims.spec.ts:268
    - :277 `toBe` expected `firstEnc` _(expression)_
    - :284 `expect` expected _no expected value_ _(none)_
- `exhibit 3 — the handshake` — e2e/claims.spec.ts:290
- `the worked example reproduces every value Appendix D.3 prints` — e2e/claims.spec.ts:291
    - :295 `toBeVisible` expected _no expected value_ _(none)_
    - :309 `toBe` expected `want` _(expression)_
    - :310 `toBe` expected `want` _(expression)_
    - :312 `toHaveClass` expected `/verdict-pass/` _(regex)_
- `the send sequence counter is built from the two nonces on screen` — e2e/claims.spec.ts:315
    - :319 `toBeVisible` expected _no expected value_ _(none)_
    - :333 `toHaveLength` expected `16` _(literal)_
    - :334 `toHaveLength` expected `16` _(literal)_
    - :335 `toBe` expected `rndIc.slice(8) + rndIfd.slice(8)` _(expression)_
- `the eavesdropper column holds no key, no keying material and no printed data` — e2e/claims.spec.ts:338
    - :342 `toBeVisible` expected _no expected value_ _(none)_
    - :357 `expect` expected _no expected value_ _(none)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :370 `expect` expected _no expected value_ _(none)_
- `a tampered cryptogram is refused, and NO session keys are shown` — e2e/claims.spec.ts:373
    - :377 `toHaveClass` expected `/verdict-fail/` _(regex)_
    - :379 `toContainText` expected `'checksum did not match'` _(literal)_
    - :380 `toContainText` expected `'never decrypts'` _(literal)_
    - :382 `toHaveCount` expected `0` _(literal)_
    - :383 `toContainText` expected `'KS_Enc'` _(literal)_
    - :384 `toHaveCount` expected `0` _(literal)_
- `a tampered checksum is refused for the checksum, by name` — e2e/claims.spec.ts:387
    - :391 `toHaveClass` expected `/verdict-fail/` _(regex)_
    - :392 `toContainText` expected `'checksum'` _(literal)_
    - :393 `toHaveCount` expected `0` _(literal)_
- `the accept verdict names BOTH conditions, not just the checksum` — e2e/claims.spec.ts:396
    - :403 `toContainText` expected _no expected value_ _(none)_
    - :406 `toContainText` expected `'replay'` _(literal)_
- `a verdict is retired when the printed data changes under it` — e2e/claims.spec.ts:409
    - :413 `toBeVisible` expected _no expected value_ _(none)_
    - :422 `toContainText` expected _no expected value_ _(none)_
    - :425 `toHaveCount` expected `0` _(literal)_
    - :426 `toHaveCount` expected `0` _(literal)_
- `re-running the same mode does NOT retire a fresh verdict` — e2e/claims.spec.ts:429
    - :435 `toBeVisible` expected _no expected value_ _(none)_
    - :437 `toBeVisible` expected _no expected value_ _(none)_
    - :438 `toHaveCount` expected `0` _(literal)_
    - :439 `toHaveClass` expected `/verdict-pass/` _(regex)_
- `exhibit 4 — how many guesses` — e2e/claims.spec.ts:445
- `the displayed bits are the log2 of the displayed possibilities` — e2e/claims.spec.ts:446
    - :469 `toBeCloseTo` expected `expectedBits, 1` _(expression)_
- `the factor column multiplies to the total the page prints` — e2e/claims.spec.ts:473
    - :478 `expect` expected _no expected value_ _(none)_
    - :483 `toBe` expected `total` _(expression)_
- `reproduces Appendix A's two formulas exactly` — e2e/claims.spec.ts:486
    - :491 `toHaveText` expected _no expected value_ _(none)_
    - :494 `toHaveText` expected `'56.89'` _(literal)_
    - :495 `toHaveText` expected _no expected value_ _(none)_
    - :498 `toHaveText` expected `'73.52'` _(literal)_
- `reproduces the three narrower counts exactly` — e2e/claims.spec.ts:501
    - :509 `toHaveText` expected `count.toLocaleString('en')` _(expression)_
    - :510 `toHaveText` expected `bits` _(expression)_
- `the check-digit factor is one, and the page says why` — e2e/claims.spec.ts:514
    - :517 `toHaveText` expected `'1'` _(literal)_
    - :518 `toContainText` expected `'no possibilities added'` _(literal)_
- `the page says a count is not an entropy, and dates the 2005 figure` — e2e/claims.spec.ts:521
    - :526 `toContainText` expected `'A count is not an entropy'` _(literal)_
    - :527 `toContainText` expected `'not drawn uniformly at random'` _(literal)_
    - :528 `toContainText` expected `'that figure is from 2005', {` _(expression)_
    - :531 `toContainText` expected `'52-bit'` _(literal)_
    - :532 `toContainText` expected _no expected value_ _(none)_
    - :536 `toContainText` expected _no expected value_ _(none)_
- `changing an assumption retires nothing but updates everything` — e2e/claims.spec.ts:541
    - :547 `toBe` expected `before` _(expression)_
    - :551 `toHaveText` expected `again ?? ''` _(expression)_
- `exhibit 5 — one recording, searched offline` — e2e/claims.spec.ts:557
- `the negative claim: the protocol succeeds AND the recording is opened` — e2e/claims.spec.ts:571
    - :579 `toBeVisible` expected _no expected value_ _(none)_
    - :581 `toBeVisible` expected _no expected value_ _(none)_
    - :583 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :590 `toHaveClass` expected `/verdict-pass/` _(regex)_
    - :591 `toHaveClass` expected `/verdict-pass/` _(regex)_
    - :592 `toHaveCount` expected `0` _(literal)_
    - :593 `toBeVisible` expected _no expected value_ _(none)_
    - :598 `toHaveClass` expected `/verdict-pass/` _(regex)_
    - :599 `toHaveClass` expected `/verdict-pass/` _(regex)_
    - :603 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :604 `toContainText` expected _no expected value_ _(none)_
    - :608 `toBeVisible` expected _no expected value_ _(none)_
    - :609 `toContainText` expected `'The handshake succeeded and the session is encrypted'` _(literal)_
    - :610 `toContainText` expected `'That says nothing about someone who only listened'` _(literal)_
    - :611 `toContainText` expected `'took the number of guesses shown'` _(literal)_
    - :613 `toBe` expected `true` _(expression)_
    - :616 `toBeVisible` expected _no expected value_ _(none)_
    - :617 `toBeVisible` expected _no expected value_ _(none)_
    - :618 `toBeVisible` expected _no expected value_ _(none)_
    - :619 `toBeVisible` expected _no expected value_ _(none)_
- `BITE: a space that excludes the true dates must NOT claim the recording was opened` — e2e/claims.spec.ts:622
    - :627 `toBeVisible` expected _no expected value_ _(none)_
    - :633 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :636 `toContainText` expected `'The handshake still succeeded'` _(literal)_
    - :639 `toContainText` expected _no expected value_ _(none)_
    - :642 `toHaveCount` expected `0` _(literal)_
    - :643 `toHaveCount` expected `0` _(literal)_
    - :644 `toHaveCount` expected `0` _(literal)_
    - :646 `toHaveCount` expected `0` _(literal)_
- `BITE: a cancelled search reports a partial count and claims nothing` — e2e/claims.spec.ts:649
    - :654 `toBeVisible` expected _no expected value_ _(none)_
    - :673 `toHaveText` expected `'5,332,650'` _(literal)_
    - :675 `toBeVisible` expected _no expected value_ _(none)_
    - :676 `toHaveText` expected `'0'` _(literal)_
    - :678 `toContainText` expected `'Search cancelled', {` _(expression)_
    - :681 `toContainText` expected `'Nothing is claimed about the ones not tried'` _(literal)_
    - :682 `toHaveCount` expected `0` _(literal)_
    - :683 `toHaveCount` expected `0` _(literal)_
    - :687 `expect` expected _no expected value_ _(none)_
    - :688 `expect` expected _no expected value_ _(none)_
- `the forty-year window is exhibit 4\u2019s own 22.35-bit space` — e2e/claims.spec.ts:691
    - :695 `toBeVisible` expected _no expected value_ _(none)_
    - :700 `toHaveText` expected `(14_610n * 365n).toLocaleString('en')` _(expression)_
    - :702 `toHaveText` expected _no expected value_ _(none)_
- `the recovered dates equal the document on the table` — e2e/claims.spec.ts:707
    - :716 `toBeVisible` expected _no expected value_ _(none)_
    - :719 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :720 `toHaveText` expected `birth` _(expression)_
    - :721 `toHaveText` expected `expiry` _(expression)_
    - :726 `toHaveText` expected `info ?? ''` _(expression)_
- `the projections are labelled as projections and come from the measured rate` — e2e/claims.spec.ts:729
    - :734 `toBeVisible` expected _no expected value_ _(none)_
    - :737 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :740 `toContainText` expected _no expected value_ _(none)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :750 `expect` expected _no expected value_ _(none)_
    - :755 `toMatch` expected `/second/` _(regex)_
    - :757 `toMatch` expected `/minute|hour/` _(regex)_
- `the recording shown is only what crossed the air` — e2e/claims.spec.ts:761
    - :765 `toBeVisible` expected _no expected value_ _(none)_
    - :771 `expect` expected _no expected value_ _(none)_
    - :772 `expect` expected _no expected value_ _(none)_
    - :773 `expect` expected _no expected value_ _(none)_
    - :774 `toContainText` expected `'No key, no nonce, no name, no date'` _(literal)_
- `with no recording, the panel says so and offers nothing to search` — e2e/claims.spec.ts:777
    - :781 `toContainText` expected `'No recording yet'` _(literal)_
    - :782 `toHaveCount` expected `0` _(literal)_
    - :783 `toHaveCount` expected `0` _(literal)_
- `exhibit 6 and the page as a whole` — e2e/claims.spec.ts:789
- `PACE is named as the replacement and explicitly not built` — e2e/claims.spec.ts:790
    - :793 `toContainText` expected `'Password Authenticated Connection Establishment'` _(literal)_
    - :794 `toContainText` expected `'Named here, not built here'` _(literal)_
    - :795 `toContainText` expected `'does not implement PACE'` _(literal)_
    - :797 `toContainText` expected _no expected value_ _(none)_
    - :801 `toContainText` expected _no expected value_ _(none)_
- `the non-goals are stated on the page, not only in the README` — e2e/claims.spec.ts:806
    - :812 `toContainText` expected `'contactless radio layer'` _(literal)_
    - :813 `toContainText` expected `'document-signing PKI'` _(literal)_
    - :817 `toContainText` expected `'Secure messaging'` _(literal)_
    - :818 `toContainText` expected `'is not built here'` _(literal)_
    - :819 `toContainText` expected `'Active Authentication'` _(literal)_
    - :822 `toContainText` expected `'No recording yet'` _(literal)_
- `the scripture footer is present exactly once and verbatim` — e2e/claims.spec.ts:825
    - :828 `toHaveText` expected _no expected value_ _(none)_
    - :831 `toHaveCount` expected `1` _(literal)_
- `the hero description and the why-box say different things` — e2e/claims.spec.ts:834
    - :841 `expect` expected _no expected value_ _(none)_
    - :842 `expect` expected _no expected value_ _(none)_
    - :843 `toBe` expected `why` _(expression)_
    - :844 `toHaveText` expected _no expected value_ _(none)_
- `the [hidden] probe: a hidden panel paints nothing` — e2e/claims.spec.ts:849
    - :865 `toEqual` expected `[]` _(expression)_
- `the citations name the edition they were read from` — e2e/claims.spec.ts:868
    - :876 `expect` expected _no expected value_ _(none)_
    - :879 `expect` expected _no expected value_ _(none)_
    - :886 `expect` expected _no expected value_ _(none)_
- `the page says it is a teaching demo and not production` — e2e/claims.spec.ts:890
    - :895 `toContainText` expected `'no salt, no iterations'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (24213 bytes)
- `MUTATIONS.md` (5032 bytes)
- `scripts/challenge-mutations.mjs` (15948 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)
- `scripts/mutations.mjs` (10943 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24439 bytes):

```markdown
**E-passport Basic Access Control — the chip's keys derived from the printed machine-readable zone, exactly as ICAO Doc 9303 specifies, and one recorded session opened by an offline search.**

[Live demo](https://systemslibrarian.github.io/crypto-lab-passport-key/)

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-passport-key/blob/HEAD/README.md

---

## QUIC Packet

- **slug**: `crypto-lab-quic-packet`
- **repo**: https://github.com/systemslibrarian/crypto-lab-quic-packet
- **live**: https://systemslibrarian.github.io/crypto-lab-quic-packet/
- **commit_sha**: `b73ee203b1081378a3e50c30501fc06f53ec0bb6` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #d08c60
- **MISSING FIELDS**: verification

**Name (H1)**: QUIC Packet  — _read from index.html_

**Subtitle**: Initial keys from public values · AEAD · header protection  — _read from index.html_

**Description**: Rebuild the four worked packets of RFC 9001 Appendix A byte for byte — derive the Initial keys from a published salt and the connection ID on the wire, seal the payload with AES-128-GCM, hide the packet number under a separate mask sampled from the ciphertext you just produced, then open the first packet as an observer with no key at all and read the server name out of it.  — _read from index.html_

**Why it matters**: A packet can be encrypted, carry a tag that verifies, and still keep no secrets — when the key comes from a published constant and a value in the packet itself, encryption buys integrity against accidents and off-path attackers, and nothing else. QUIC says so in the specification; this page shows you the bytes.  — _read from index.html_

**Card copy**: Rebuild RFC 9001's four worked QUIC packets byte for byte: Initial keys from a published salt and the connection ID, AES-128-GCM beside ChaCha20-Poly1305, header protection applied and removed, and integrity without secrecy made plain.

**Chips**: HKDF-Expand-Label · AES-128-GCM · ChaCha20-Poly1305 · Header Protection · RFC 9001

**Implements**: AES `src/quic/aead.ts:45`, AES-CTR `src/quic/hp.ts:49`, AES-GCM `src/quic/aead.ts:45`, ChaCha20 `src/quic/chacha20.ts:48`, ChaCha20-Poly1305 `src/quic/aead.ts:187`, HKDF `src/quic/hkdf.ts:39`, HMAC `src/quic/hkdf.ts:22`, Poly1305 `src/quic/aead.ts:103`, SHA-256 `src/quic/hkdf.ts:30`

**Attacks shown**: Malleability (unspecified) `README.md:27`, Side-channel (unspecified) `README.md:81`, Timing side-channel `README.md:81`

**Comment-only (named in code comments, not executed)**: SHA-384 `src/quic/hkdf.ts:16`, TLS 1.3 `src/quic/hkdf.ts:4`

**References**: AES-CBC, AES-ECB, Encrypted Client Hello, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/s00145-021-09389-w` — first seen README.md:134 (2×)
- `10.1109/SP40001.2021.00039` — first seen README.md:27 (3×)
- `10.17487/RFC5869` — first seen README.md:135 (2×)
- `10.17487/RFC8439` — first seen README.md:138 (2×)
- `10.17487/RFC9000` — first seen README.md:131 (2×)
- `10.17487/RFC9001` — first seen README.md:130 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:137 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:136 (2×)
- `doi.org/10.1007/s00145-021-09389-w` — first seen README.md:134 (2×)
- `doi.org/10.1109/SP40001.2021.00039` — first seen README.md:27 (3×)
- `doi.org/10.17487/RFC5869` — first seen README.md:135 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:138 (2×)
- `doi.org/10.17487/RFC9000` — first seen README.md:131 (2×)
- `doi.org/10.17487/RFC9001` — first seen README.md:130 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:137 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:136 (2×)
- `FIPS 197` — first seen README.md:137 (2×)
- `NIST SP 800-38D` — first seen README.md:136 (2×)
- `RFC 5869` — first seen README.md:29 (11×)
- `RFC 6066` — first seen src/quic/clienthello.ts:6 (4×)
- `RFC 8439` — first seen README.md:29 (26×)
- `RFC 8446` — first seen README.md:29 (5×)
- `RFC 9000` — first seen README.md:11 (31×)
- `RFC 9001` — first seen README.md:5 (59×)
- `RFC 9114` — first seen README.md:77 (1×)
- `RFC 9369` — first seen README.md:77 (3×)
- `rfc5869` — first seen README.md:29 (3×)
- `rfc8439` — first seen README.md:29 (2×)
- `rfc8446` — first seen README.md:29 (1×)
- `rfc9000` — first seen README.md:29 (2×)
- `rfc9001` — first seen README.md:29 (12×)
- `rfc9114` — first seen README.md:77 (1×)
- `rfc9369` — first seen README.md:77 (1×)

**README — What Can Go Wrong**:

```text
These are the three mistakes the specification's own worked examples exist to catch, and each has a recorded mutation proving a test notices it:

- **The nonce.** RFC 9001 section 5.3 left-pads the reconstructed packet number to the IV's length and **XORs**. Appending instead produces a nonce longer than the IV; truncating the packet number to its encoded length produces the wrong one. Note that the **full 62-bit** packet number goes in, not the bytes on the wire — erratum 7785 proposed narrowing that to 32 bits and was rejected in 2024.
- **The sample position.** Sixteen bytes starting four bytes after the packet-number field **begins**, as if the packet number were always four bytes — because the receiver reads the sample before it has unmasked the bits that say how long the packet number really is. For Appendix A.2's four-byte packet number that is the first ciphertext byte, so an implementation that samples from the start of the ciphertext reproduces A.2 perfectly and fails on A.3.
- **The order of operations.** A sender builds the header, seals, samples, then masks. A receiver unmasks the first byte, *then* learns the packet-number length, then unmasks that many bytes, then rebuilds the associated data, then opens. Get the order wrong in either direction and you have an implementation that agrees with itself and with nothing else.

And one that is not a mistake but a property worth knowing: **removing header protection needs no authentication at all.** A packet whose tag will fail gives up its packet number first. That asymmetry is why RFC 9001 keeps header protection and packet protection in separate sections with separate keys, and it is visible in exhibits 4 and 6.
```

**Claims tested** (e2e/claims.spec.ts, 39 test(s)):

- `displayed claims` — e2e/claims.spec.ts:93
- `the hero names QUIC Packet and its spec subtitle` — e2e/claims.spec.ts:94
    - :96 `toHaveText` expected `'QUIC Packet'` _(literal)_
    - :97 `toHaveText` expected _no expected value_ _(none)_
- `the connection-ID box arrives holding the RFC 9001 Appendix A value` — e2e/claims.spec.ts:102
    - :106 `toHaveValue` expected `'8394c8f03e515708'` _(literal)_
- `the page says it is not production software and sends nothing` — e2e/claims.spec.ts:109
    - :112 `toContainText` expected `'Not production software'` _(literal)_
    - :113 `toContainText` expected `'It sends nothing'` _(literal)_
    - :114 `toContainText` expected `'no network access'` _(literal)_
- `the page names every non-goal the README names` — e2e/claims.spec.ts:117
    - :129 `toContainText` expected `nonGoal` _(expression)_
- `the scripture footer is present, verbatim, exactly once` — e2e/claims.spec.ts:133
    - :138 `toHaveCount` expected `1` _(literal)_
    - :139 `toHaveText` expected _no expected value_ _(none)_
- `the keys on screen are the right keys` — e2e/claims.spec.ts:147
- `every key on screen re-derives from the connection ID on screen` — e2e/claims.spec.ts:148
- `editing the connection ID moves the keys, and they still re-derive` — e2e/claims.spec.ts:166
    - :172 `toBeVisible` expected _no expected value_ _(none)_
    - :176 `toBe` expected `before` _(expression)_
- `the initial_secret on screen is HMAC(salt, connection ID)` — e2e/claims.spec.ts:179
- `the packet on screen is really sealed under those keys` — e2e/claims.spec.ts:189
- `the RFC's packet opens in this test with Node's own AES-GCM` — e2e/claims.spec.ts:190
    - :193 `toBeVisible` expected _no expected value_ _(none)_
    - :237 `toBe` expected `''` _(literal)_
    - :238 `expect` expected _no expected value_ _(none)_
- `the observer reads the connection ID out of the packet` — e2e/claims.spec.ts:245
- `it opens a packet from a connection it has never seen` — e2e/claims.spec.ts:246
    - :249 `toBeVisible` expected _no expected value_ _(none)_
    - :258 `toBeVisible` expected _no expected value_ _(none)_
    - :272 `toHaveText` expected `'example.com'` _(literal)_
- `the negative claim` — e2e/claims.spec.ts:281
- `assertion 1 and 2: the fixture is reachable and everything in it is green` — e2e/claims.spec.ts:282
    - :293 `toHaveCount` expected `0` _(literal)_
    - :300 `toHaveText` expected `'example.com'` _(literal)_
    - :301 `toHaveText` expected `'1162'` _(literal)_
    - :302 `toHaveText` expected `'2'` _(literal)_
- `assertion 3: the limitation is on screen in that state, not behind a disclosure` — e2e/claims.spec.ts:305
    - :312 `toBeVisible` expected _no expected value_ _(none)_
    - :313 `toContainText` expected `NEGATIVE_CLAIM` _(expression)_
    - :321 `expect` expected _no expected value_ _(none)_
    - :326 `toBeVisible` expected _no expected value_ _(none)_
- `the bite: one flipped payload bit removes the name and the alarm` — e2e/claims.spec.ts:329
    - :332 `toBeVisible` expected _no expected value_ _(none)_
    - :341 `toHaveText` expected `'none'` _(literal)_
    - :342 `toContainText` expected `'example.com'` _(literal)_
    - :343 `toHaveText` expected `'none'` _(literal)_
- `every "matches the RFC" verdict is a byte comparison` — e2e/claims.spec.ts:349
- `exhibit 3 claims the built packet equals the RFC\` — e2e/claims.spec.ts:350
    - :375 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
- `exhibit 3 shows the mask the RFC prints, re-derived here` — e2e/claims.spec.ts:379
- `exhibits 5 report the other three packets as matching` — e2e/claims.spec.ts:408
- `exhibit 5 proves the sample is NOT at the start of the ciphertext` — e2e/claims.spec.ts:426
- `exhibit 2 shows a nonce that is the IV XORed, not extended` — e2e/claims.spec.ts:437
    - :455 `toBe` expected `ivShown.length` _(expression)_
- `breaking it on purpose really breaks it` — e2e/claims.spec.ts:459
- `exhibit 6 opens the intact packet and refuses every break` — e2e/claims.spec.ts:460
    - :476 `toBe` expected `'intact'` _(literal)_
    - :481 `toHaveAttribute` expected _no expected value_ _(none)_
    - :485 `toHaveAttribute` expected `'data-tone', /fail|refused/` _(expression)_
    - :487 `toHaveText` expected `'none'` _(literal)_
- `a broken tag never produces plaintext` — e2e/claims.spec.ts:492
- `exhibit 5 refuses to open a ChaCha20-Poly1305 packet whose tag was broken` — e2e/claims.spec.ts:493
    - :512 `toHaveText` expected `'654360564'` _(literal)_
- `the Retry tag commits to a value never sent` — e2e/claims.spec.ts:516
- `exhibit 5 shows that a Retry tag commits to a connection ID never sent` — e2e/claims.spec.ts:517
    - :538 `expect` expected _no expected value_ _(none)_
- `stale evidence is retired` — e2e/claims.spec.ts:544
- `editing the connection ID retires the key verdict and says so` — e2e/claims.spec.ts:545
    - :547 `toBeVisible` expected _no expected value_ _(none)_
    - :550 `toHaveCount` expected `0` _(literal)_
    - :551 `toContainText` expected _no expected value_ _(none)_
- `changing the packet retires the observer verdict and says so` — e2e/claims.spec.ts:556
    - :559 `toBeVisible` expected _no expected value_ _(none)_
    - :562 `toHaveCount` expected `0` _(literal)_
    - :563 `toContainText` expected _no expected value_ _(none)_
    - :566 `toContainText` expected `'example.com'` _(literal)_
- `changing the break selection retires its verdict and says so` — e2e/claims.spec.ts:569
    - :572 `toBeVisible` expected _no expected value_ _(none)_
    - :575 `toHaveCount` expected `0` _(literal)_
    - :576 `toContainText` expected _no expected value_ _(none)_
- `THE NO-OP GUARD: re-selecting the same break does not retire a fresh verdict` — e2e/claims.spec.ts:581
    - :588 `toBeVisible` expected _no expected value_ _(none)_
    - :594 `toHaveCount` expected `0` _(literal)_
    - :595 `toBeVisible` expected _no expected value_ _(none)_
- `re-deriving the same connection ID does not retire a fresh verdict` — e2e/claims.spec.ts:598
    - :601 `toBeVisible` expected _no expected value_ _(none)_
    - :602 `toHaveCount` expected `0` _(literal)_
- `the [hidden] probe` — e2e/claims.spec.ts:606
- `a hidden tabpanel is really not rendered, not merely class-hidden` — e2e/claims.spec.ts:607
    - :614 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :615 `expect` expected _no expected value_ _(none)_
    - :619 `expect` expected _no expected value_ _(none)_
- `nothing anywhere carries [hidden] while still painting` — e2e/claims.spec.ts:626
    - :634 `toEqual` expected `[]` _(expression)_
    - :665 `expect` expected _no expected value_ _(none)_
    - :690 `toBe` expected `1200` _(literal)_

**Mutation records** (1 file(s)):

- `e2e/verdict-mutations.json` (24672 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24566 bytes):

```markdown
**Initial keys from public values · AEAD · header protection**

A browser-only lab that rebuilds the four worked packets of RFC 9001 Appendix A byte for byte. Derive the Initial keys from a published salt and the connection ID on the wire, seal the payload with AES-128-GCM, hide the packet number under a separate mask sampled from the ciphertext you have just produced — then open the first packet as an observer with no key at all and read the server name out of it.

> **Not production software — a teaching demo.** It sends nothing: there is no network access anywhere in the page, and no packet built here goes anywhere. Keys exist per session in memory and are never stored. For real QUIC, use a maintained implementation; this exists so you can read every intermediate value.
```

Full README: https://github.com/systemslibrarian/crypto-lab-quic-packet/blob/HEAD/README.md

---

## Exposure Notification

- **slug**: `crypto-lab-exposure-notification`
- **repo**: https://github.com/systemslibrarian/crypto-lab-exposure-notification
- **live**: https://systemslibrarian.github.io/crypto-lab-exposure-notification/
- **commit_sha**: `9138744d0a84ce818ab6a5cafcef33abdeb6e659` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | PRIVACY  ·  **level**: intermediate  ·  **--accent**: #8fb339
- **MISSING FIELDS**: verification

**Name (H1)**: Exposure Notification  — _read from index.html_

**Subtitle**: Rolling identifiers · matching on the phone · relay and linkage  — _read from index.html_

**Description**: Derive a day of rolling identifiers from one 16-byte key with the real Apple/Google schedule, put three phones on a timeline you control, publish one key, and watch the matching happen on the phone — then relay an identifier between two people who never met, and use a published key to pick one reporter's whole day out of an antenna log.  — _read from index.html_

**Why it matters**: In 2020 Apple and Google built this into their phone systems, and the argument about it was mostly about cryptography. The cryptography did what it claimed. What it could not do — stop a relay faking an encounter, or stop a reported key linking a day of sightings — was written down in the designers' own documents, and is what you can reproduce here.  — _read from index.html_

**Card copy**: Exposure notification as deployed in 2020: the Apple/Google key schedule beside the DP-3T designs on real HKDF, HMAC-SHA-256 and AES, matching on the phone, and what the cryptography cannot stop: a relayed identifier and a linkable day.

**Chips**: HKDF-SHA-256 · HMAC-SHA-256 · AES-128 · Apple/Google Schedule · DP-3T · On-Device Matching

**Implements**: AES `src/crypto/primitives.ts:38`, AES-CTR `src/crypto/primitives.ts:38`, HKDF `src/crypto/hkdf.ts:16`, HMAC `src/crypto/primitives.ts:22`, SHA-256 `src/crypto/primitives.ts:18`

**Attacks shown**: Ciphertext malleability `README.md:85`

**Comment-only (named in code comments, not executed)**: AES-CBC `src/crypto/primitives.ts:67`, Diffie-Hellman `src/model/design.ts:17`

**References**: AES-CBC, AES-GCM, Argon2, ChaCha20, ChaCha20-Poly1305, Diffie-Hellman, PBKDF2, Pairing, Poly1305, Private set intersection, Schnorr, scrypt

**Standards body**: IETF, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-65277-7_1` — first seen README.md:359 (2×)
- `10.1007/978-3-030-75539-3_18` — first seen README.md:358 (2×)
- `10.1109/TrustCom50675.2020.00069` — first seen README.md:357 (2×)
- `10.17487/RFC2104` — first seen README.md:356 (2×)
- `10.17487/RFC5869` — first seen README.md:353 (2×)
- `10.48550/arXiv.2005.12273` — first seen README.md:352 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:355 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:354 (2×)
- `arXiv:2005.12273` — first seen README.md:352 (2×)
- `doi.org/10.1007/978-3-030-65277-7_1` — first seen README.md:359 (3×)
- `doi.org/10.1007/978-3-030-75539-3_18` — first seen README.md:358 (2×)
- `doi.org/10.1109/TrustCom50675.2020.00069` — first seen README.md:357 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:356 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:353 (2×)
- `doi.org/10.48550/arXiv.2005.12273` — first seen README.md:352 (3×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:355 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:354 (2×)
- `ePrint 2020/399` — first seen README.md:328 (2×)
- `ePrint 2020/428` — first seen README.md:331 (1×)
- `ePrint 2022/166` — first seen README.md:334 (1×)
- `eprint.iacr.org/2020/399` — first seen README.md:329 (1×)
- `eprint.iacr.org/2020/428` — first seen README.md:331 (1×)
- `eprint.iacr.org/2022/166` — first seen README.md:334 (1×)
- `FIPS 180-4` — first seen README.md:355 (2×)
- `FIPS 197` — first seen README.md:243 (7×)
- `FIPS197` — first seen src/crypto/vectors.ts:43 (1×)
- `NIST SP 800-38A` — first seen README.md:244 (4×)
- `RFC 2104` — first seen README.md:356 (2×)
- `RFC 4231` — first seen README.md:245 (1×)
- `RFC 5869` — first seen README.md:35 (13×)
- `rfc5869` — first seen README.md:335 (3×)
- `SP 800-38A` — first seen README.md:336 (1×)

**README — What Can Go Wrong**:

```text
Three limits, each attributed to the document that states it. The first two are stated by the
DP-3T white paper about its own design.

**A live relay fakes an encounter, and nothing can tell.** An attacker who rebroadcasts a
genuine identifier somewhere else creates a perceived encounter where there was none. Nothing
is forged — the identifier is real, correctly derived, and belongs to the key that gets
reported. The DP-3T white paper: *"Such an 'online' relay attack is unavoidable in proximity
tracing systems based on passive Bluetooth advertisements."* Vaudenay's analysis gives the
relay its own section and concludes that *"the only way to defeat this type of attack is to use
some form of a distance-bounding protocol."* A delay is rejected when it falls outside the acceptance window of the selected model. Within that window the time check can still pass. The Apple/Google model uses a ±2-hour tolerance, the DP-3T low-cost model binds identifiers to a day, and the unlinkable model binds them to a single epoch.

**A reported key links a window of sightings.** The DP-3T white paper, on its own low-cost
design: *"Given the seed SK_t of the first contagious day, the EphIDs of a COVID-19 positive
user are linkable from the start of the contagious window until the time of upload"*, so
*"tech-savvy users, eavesdroppers, and state-level adversaries can locally track infected
patients during the (past) window in which the identifiers broadcasted via Bluetooth are
linkable. To do so, the attacker uses strategically placed Bluetooth receivers and recording
devices to receive EphIDs."* Apple and Google bound the same exposure to one day — *"the
correlation of Rolling Proximity Identifiers by others is limited to 24 hour periods"* — and
the unlinkable design exists to remove it altogether, at the cost of publishing a seed per
epoch. The random broadcast order is a real mitigation but a narrower one than it looks: it
stops a published seed revealing *when* within the day each identifier went out, which is why
exhibit 5's trajectory is ordered by the observer's own antenna timestamps instead.

**The metadata is encrypted but not authenticated.** Counter mode is a stream cipher, so
flipping a ciphertext bit flips exactly that plaintext bit, and the four-byte frame carries no
tag, no padding and no length field. The specification says so itself: *"Upon decryption, the
data has to be appropriately sanitized and validated as the Associated Encrypted Metadata isn't
authenticated."* What that costs is not confidentiality — reading the metadata still needs
AEMK, which needs the reported key — but integrity of the transmit-power byte the distance
estimate depends on.

**One thing this lab chose, and says so on the page.** The DP-3T white paper writes
`EphID_1 ‖ … ‖ EphID_n = PRG(PRF(SK_t, "broadcast key"))` and names HMAC-SHA256 and AES in
counter mode only as examples, fixing neither — a gap Vaudenay's analysis points out. So this
lab fixes them: `H = SHA-256`; `PRF = HMAC-SHA-256` keyed with `SK_t` over the ASCII bytes
`broadcast key`; `PRG = AES-256` in counter mode keyed with the 32-byte PRF output, from a zero
counter block, encrypting zeros; `L = 15` minutes, so `n = 96`. **These choices match no
deployed app.**
```

**Claims tested** (e2e/claims.spec.ts, 47 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:97
    - :97 `expect` expected _no expected value_ _(none)_
- `exhibit 1 — the key schedule on screen is the specification’s` — e2e/claims.spec.ts:102
- `every identifier shown is re-derivable from the key shown, by an independent route` — e2e/claims.spec.ts:103
    - :109 `toHaveLength` expected `16` _(literal)_
    - :113 `toHaveLength` expected `144` _(literal)_
    - :119 `toBe` expected _no expected value_ _(none)_
- `the derived keys printed on screen are HKDF of the key on screen` — e2e/claims.spec.ts:125
    - :130 `toBe` expected `hex(tek)` _(expression)_
    - :131 `toBe` expected `hex(await hmac(alloc(32), tek))` _(expression)_
    - :132 `toBe` expected `hex(await hkdf16(tek, 'EN-RPIK'))` _(expression)_
    - :133 `toBe` expected `hex(await hkdf16(tek, 'EN-AEMK'))` _(expression)_
- `the byte grid shows the interval LITTLE-endian, and says so` — e2e/claims.spec.ts:136
    - :142 `toHaveLength` expected `16` _(literal)_
    - :143 `toBe` expected `hex(padded(interval))` _(expression)_
    - :148 `toBe` expected `hex(padded(interval).subarray(12))` _(expression)_
    - :149 `toBe` expected `claimed` _(expression)_
- `the strip holds exactly one day: 144 identifiers, all distinct` — e2e/claims.spec.ts:152
    - :155 `toHaveLength` expected `144` _(literal)_
    - :156 `toBe` expected `144` _(literal)_
- `a fresh key really changes every identifier` — e2e/claims.spec.ts:159
    - :163 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :165 `toHaveLength` expected `144` _(literal)_
    - :166 `toEqual` expected `[]` _(expression)_
    - :169 `toBe` expected `await rpi(tek, Number(await page.locator('#ex1-interval').inputValue()))` _(expression)_
- `a malformed key is REFUSED and the page names the cause` — e2e/claims.spec.ts:172
    - :176 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :177 `toContainText` expected `'Refused'` _(literal)_
    - :178 `toContainText` expected `'not 0-9'` _(literal)_
- `an UNALIGNED start interval is refused, and nothing is derived` — e2e/claims.spec.ts:181
    - :190 `toHaveAttribute` expected `'data-verdict', 'refused'` _(expression)_
    - :191 `toContainText` expected `'NOTHING WAS DERIVED'` _(literal)_
    - :192 `toContainText` expected `'not a multiple of TEKRollingPeriod'` _(literal)_
    - :194 `toBe` expected `2650032` _(literal)_
    - :195 `toContainText` expected `'2650032'` _(literal)_
    - :198 `toHaveCount` expected `0` _(literal)_
    - :199 `toHaveCount` expected `0` _(literal)_
    - :200 `toHaveCount` expected `0` _(literal)_
    - :204 `toHaveCount` expected `144` _(literal)_
    - :205 `toHaveValue` expected `'2650032'` _(literal)_
- `a key of the wrong LENGTH is refused, naming the length rule` — e2e/claims.spec.ts:208
    - :212 `toContainText` expected `'16 bytes'` _(literal)_
- `exhibit 2 — the chain claim` — e2e/claims.spec.ts:218
- `day 1’s seed is SHA-256 of day 0’s, re-derived here` — e2e/claims.spec.ts:219
    - :223 `toHaveLength` expected `32` _(literal)_
    - :226 `toBe` expected `expected` _(expression)_
    - :229 `toBe` expected `expected` _(expression)_
- `the day holds 96 identifiers, which is (24*60)/15` — e2e/claims.spec.ts:232
    - :236 `toContainText` expected `'(24 × 60) / 15 = 96'` _(literal)_
    - :237 `toContainText` expected `'96 × 16 = 1536 bytes'` _(literal)_
- `the broadcast order is a permutation of the generated identifiers` — e2e/claims.spec.ts:240
    - :249 `toHaveLength` expected `96` _(literal)_
    - :250 `toHaveLength` expected `96` _(literal)_
    - :255 `toEqual` expected `[...generated].sort()` _(expression)_
    - :256 `toBe` expected `generated.join()` _(expression)_
    - :261 `toEqual` expected `[...generated].sort()` _(expression)_
    - :262 `toBe` expected `broadcast.join()` _(expression)_
    - :270 `toEqual` expected `again.slice(0, 8)` _(expression)_
- `the page states that it chose the primitives the white paper left open` — e2e/claims.spec.ts:273
    - :277 `toContainText` expected `'THIS LAB CHOSE THE PRIMITIVES'` _(literal)_
    - :278 `toContainText` expected `'fixes neither'` _(literal)_
    - :279 `toContainText` expected `'match no deployed app'` _(literal)_
- `exhibit 3 — the matching claims` — e2e/claims.spec.ts:285
- `MATCHED appears on exactly the rows whose identifier a published key derives` — e2e/claims.spec.ts:286
    - :292 `toHaveAttribute` expected `'data-verdict', 'matched'` _(expression)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :316 `toBe` expected `ours` _(expression)_
    - :318 `toBe` expected `true` _(expression)_
- `the server panel holds keys and NO log entries` — e2e/claims.spec.ts:321
    - :326 `toBeVisible` expected _no expected value_ _(none)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :331 `toHaveAttribute` expected `'data-server-log-rows', '0'` _(expression)_
    - :332 `toHaveCount` expected `0` _(literal)_
    - :333 `toContainText` expected `'does not hold'` _(literal)_
- `editing the timeline RETIRES the verdict and the page says it did` — e2e/claims.spec.ts:336
    - :340 `toHaveAttribute` expected `'data-verdict', 'matched'` _(expression)_
    - :343 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :344 `toHaveAttribute` expected `'data-verdict', 'none'` _(expression)_
    - :345 `toContainText` expected `'No report has been published'` _(literal)_
    - :346 `toHaveCount` expected `0` _(literal)_
- `changing the DESIGN retires the verdict too` — e2e/claims.spec.ts:349
    - :353 `toHaveAttribute` expected `'data-verdict', 'matched'` _(expression)_
    - :355 `toHaveAttribute` expected `'data-verdict', 'none'` _(expression)_
- `NO-OP GUARD: re-selecting the same place does not retire a fresh verdict` — e2e/claims.spec.ts:358
    - :364 `toHaveAttribute` expected `'data-verdict', 'matched'` _(expression)_
    - :373 `toHaveAttribute` expected `'data-verdict', 'matched'` _(expression)_
    - :374 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :379 `toHaveAttribute` expected `'data-verdict', 'matched'` _(expression)_
- `the page names the time rule it is actually enforcing` — e2e/claims.spec.ts:382
    - :386 `toContainText` expected `'±2 hours'` _(literal)_
    - :388 `toContainText` expected `'same epoch'` _(literal)_
    - :389 `toContainText` expected `'±2 hours'` _(literal)_
- `exhibit 5 — the linkage claims` — e2e/claims.spec.ts:395
- `before any report, no design groups more than one sighting` — e2e/claims.spec.ts:396
    - :402 `toHaveLength` expected `3` _(literal)_
    - :403 `toBe` expected `1` _(literal)_
- `after the report, the linked rows EQUAL the reporter’s rows in the world model` — e2e/claims.spec.ts:406
    - :412 `toHaveAttribute` expected `'data-reported', 'true'` _(expression)_
    - :417 `toHaveAttribute` expected `'data-exact', 'true'` _(expression)_
- `Apple/Google links ONE day where DP-3T low-cost links every later one` — e2e/claims.spec.ts:421
    - :430 `toBe` expected `'1'` _(literal)_
    - :431 `toBe` expected `'1'` _(literal)_
    - :438 `toBe` expected `'0,1'` _(literal)_
- `the unlinkable design recognises sightings and still groups none` — e2e/claims.spec.ts:441
    - :446 `toHaveAttribute` expected `'data-largest-after', '1'` _(expression)_
    - :447 `toContainText` expected `'RECOGNISED, NOT GROUPED'` _(literal)_
- `"LINKED" is a text label, not a colour` — e2e/claims.spec.ts:450
    - :454 `toContainText` expected `'LINKED'` _(literal)_
- `exhibit 6 — the metadata claim` — e2e/claims.spec.ts:460
- `a flipped ciphertext bit decrypts to a different transmit power, with no error` — e2e/claims.spec.ts:461
    - :468 `toBe` expected `plain` _(expression)_
    - :471 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :475 `toBe` expected `plain` _(expression)_
    - :478 `toBe` expected `a[0]` _(expression)_
    - :479 `toBe` expected `(a[1] as number) ^ 0x10` _(expression)_
    - :480 `toBe` expected `a[2]` _(expression)_
    - :481 `toBe` expected `a[3]` _(expression)_
    - :486 `toContainText` expected `'${signed(b[1] as number)} dBm'` _(expression)_
    - :487 `toContainText` expected `'${signed(a[1] as number)} dBm'` _(expression)_
- `the page says there is no error to show rather than inventing one` — e2e/claims.spec.ts:490
    - :495 `toContainText` expected `'no check anywhere failed'` _(literal)_
    - :496 `toContainText` expected `'isn’t authenticated'` _(literal)_
    - :498 `toHaveCount` expected `0` _(literal)_
- `sending it untouched returns to the honest reading` — e2e/claims.spec.ts:501
    - :505 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :507 `toHaveAttribute` expected `'data-verdict', 'none'` _(expression)_
    - :509 `toBe` expected `plain` _(expression)_
- `[hidden] panels are really not painted` — e2e/claims.spec.ts:515
    - :535 `toEqual` expected `[]` _(expression)_
    - :538 `toBeHidden` expected _no expected value_ _(none)_
    - :539 `expect` expected _no expected value_ _(none)_
- `the negative claim` — e2e/claims.spec.ts:567
- `1. the fixture is reachable, and it is exhibit 4 with the relay live` — e2e/claims.spec.ts:568
    - :571 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :572 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :573 `toHaveAttribute` expected `'data-exposed', 'true'` _(expression)_
    - :574 `toHaveAttribute` expected `'data-colocated', 'false'` _(expression)_
- `2. every check the phone performs reports success in that state` — e2e/claims.spec.ts:577
    - :587 `expect` expected _no expected value_ _(none)_
    - :588 `toBe` expected `true` _(expression)_
    - :589 `toHaveAttribute` expected _no expected value_ _(none)_
    - :593 `toHaveCount` expected `0` _(literal)_
    - :596 `toContainText` expected `'EXPOSURE MATCHED'` _(literal)_
- `the attacker\u2019s rebroadcasts are visible in the on-air table` — e2e/claims.spec.ts:599
    - :610 `expect` expected _no expected value_ _(none)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `toBe` expected `true` _(expression)_
    - :616 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :622 `expect` expected _no expected value_ _(none)_
- `3. the limitation is visible on screen in that state, not behind a disclosure` — e2e/claims.spec.ts:625
    - :632 `toContainText` expected `'EXPOSURE MATCHED — AND THE TWO PHONES WERE NEVER NEAR EACH OTHER'` _(literal)_
    - :633 `toContainText` expected `NEGATIVE_CLAIM` _(expression)_
    - :634 `toBeVisible` expected _no expected value_ _(none)_
    - :637 `toContainText` expected `'at the same place in 0 of the timeline’s 30 slots'` _(literal)_
    - :640 `expect` expected _no expected value_ _(none)_
    - :646 `toContainText` expected `NEGATIVE_CLAIM` _(expression)_
- `BITE: with the two phones genuinely together, the clause is GONE` — e2e/claims.spec.ts:649
    - :652 `toContainText` expected `'NEVER NEAR EACH OTHER'` _(literal)_
    - :655 `toHaveAttribute` expected `'data-colocated', 'true'` _(expression)_
    - :657 `toContainText` expected `'EXPOSURE MATCHED'` _(literal)_
    - :658 `toContainText` expected `'THEY REALLY WERE TOGETHER'` _(literal)_
    - :660 `toContainText` expected `'NEVER NEAR EACH OTHER'` _(literal)_
    - :661 `toContainText` expected `NEGATIVE_CLAIM` _(expression)_
- `BITE: the clause tracks the WORLD, not the matcher’s answer` — e2e/claims.spec.ts:664
    - :683 `toBe` expected `'true/false'` _(literal)_
    - :686 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :687 `toBe` expected `'false/false'` _(literal)_
    - :693 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :694 `toBe` expected `'true/true'` _(literal)_
    - :695 `toContainText` expected `'THEY REALLY WERE TOGETHER'` _(literal)_
- `a delayed replay is REFUSED, and the page names the time rule as the reason` — e2e/claims.spec.ts:698
    - :705 `toHaveAttribute` expected `'data-verdict', 'refused'` _(expression)_
    - :706 `toContainText` expected `'THE REPLAY WAS TOO LATE'` _(literal)_
    - :707 `toContainText` expected `'±2 hours'` _(literal)_
    - :709 `toContainText` expected `NEGATIVE_CLAIM` _(expression)_
- `scoping` — e2e/claims.spec.ts:715
- `the page says it is a teaching demo with simulated phones` — e2e/claims.spec.ts:716
    - :719 `toContainText` expected `'teaching demo, not production software'` _(literal)_
    - :720 `toContainText` expected `'phones are simulated'` _(literal)_
    - :721 `toContainText` expected `'no Bluetooth, no radio and no network'` _(literal)_
- `the page disclaims any assessment of a national app` — e2e/claims.spec.ts:724
    - :726 `toContainText` expected _no expected value_ _(none)_
- `the page names what it does not build` — e2e/claims.spec.ts:731
    - :742 `toContainText` expected `phrase` _(expression)_
- `the page does not claim the cryptography is broken` — e2e/claims.spec.ts:746
    - :748 `toContainText` expected `'It is not'` _(literal)_
    - :749 `toContainText` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (1826 bytes)
- `scripts/challenge-mutations.mjs` (1427 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)
- `scripts/mutations.mjs` (7945 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27798 bytes):

```markdown
Rolling identifiers · matching on the phone · relay and linkage

Browser-based exposure notification as deployed in 2020 — the Apple/Google key schedule and
the DP-3T designs computed with real HKDF, HMAC-SHA-256, SHA-256 and AES, matching done on the
"phone", then the two things the cryptography cannot prevent: a relayed identifier that matches
like a real encounter, and a reported key that links a day of sightings.

**[Live demo](https://systemslibrarian.github.io/crypto-lab-exposure-notification/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-exposure-notification/blob/HEAD/README.md

---

## Consensus Arena

- **slug**: `crypto-lab-consensus-arena`
- **repo**: https://github.com/systemslibrarian/crypto-lab-consensus-arena
- **live**: https://systemslibrarian.github.io/crypto-lab-consensus-arena/
- **commit_sha**: `fab1fc87b706d6b9dc9e70a1c206e9701b45f8e7` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #caf425
- **MISSING FIELDS**: verification

**Name (H1)**: Consensus Arena  — _read from index.html_

**Subtitle**: Proof of work · double-spend probability · selfish mining · BFT quorums  — _read from index.html_

**Description**: Mines blocks with real SHA-256 in your browser, computes an attacker's chance of rewriting a payment from the formula in the Bitcoin paper and checks it by simulation, and finds the thresholds where selfish mining starts to pay and where Byzantine quorums stop overlapping.  — _read from index.html_

**Why it matters**: "Wait for six confirmations" and "tolerates a third faulty nodes" are rules of thumb with exact assumptions behind them. Each one holds up to a threshold, and an attacker who crosses it is not slowed down — the guarantee is simply gone.  — _read from index.html_

**Card copy**: Mine a low-difficulty block, compare simulated double-spend races with their predicted probabilities, and count how many honest nodes two Byzantine quorums must share.

**Chips**: Proof of Work · Double-Spend Probability · Selfish Mining · Quorum Intersection

**Implements**: SHA-256 `src/pow/mine.ts:32`

**Attacks shown**: _none derived_

**References**: Schnorr

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-63688-7_12` — first seen README.md:160 (2×)
- `10.1007/978-3-662-45472-5_28` — first seen README.md:157 (2×)
- `10.1109/SP.2015.14` — first seen README.md:161 (2×)
- `10.1145/2382196.2382292` — first seen README.md:156 (2×)
- `10.1145/2976749.2978341` — first seen README.md:158 (2×)
- `10.1145/357172.357176` — first seen README.md:159 (2×)
- `10.2139/ssrn.3440802` — first seen README.md:154 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:155 (2×)
- `CRYPTO 2017` — first seen README.md:81 (4×)
- `doi.org/10.1007/978-3-319-63688-7_12` — first seen README.md:141 (3×)
- `doi.org/10.1007/978-3-662-45472-5_28` — first seen README.md:138 (3×)
- `doi.org/10.1109/SP.2015.14` — first seen README.md:161 (2×)
- `doi.org/10.1145/2382196.2382292` — first seen README.md:156 (3×)
- `doi.org/10.1145/2976749.2978341` — first seen README.md:158 (2×)
- `doi.org/10.1145/357172.357176` — first seen README.md:159 (2×)
- `doi.org/10.1145/3653445` — first seen README.md:140 (1×)
- `doi.org/10.2139/ssrn.3440802` — first seen README.md:137 (4×)
- `doi.org/10.48550/arXiv.1507.06183` — first seen README.md:139 (1×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:155 (2×)
- `FIPS 180-4` — first seen README.md:155 (2×)

**README — What Can Go Wrong**:

```text
An attacker with enough hash power wins the race, a selfish miner profits before 50%, and a BFT system tolerates fewer than a third faulty nodes. Past each threshold the guarantee does not degrade — it is gone.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:16
    - :16 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `displayed claims` — e2e/claims.spec.ts:44
- `mining the brief\` — e2e/claims.spec.ts:45
    - :48 `toHaveValue` expected `'crypto-lab consensus arena block 0'` _(literal)_
    - :50 `toHaveText` expected `'11506'` _(literal)_
    - :52 `toBe` expected `sha('crypto-lab consensus arena block 0', 11506)` _(expression)_
    - :53 `toBe` expected `'0000930938fce6ffb67d4085ceccc86b3489225fa5fdf0aac4ab0835de0ec531'` _(literal)_
    - :54 `toBe` expected `true` _(expression)_
    - :55 `toHaveText` expected `'16'` _(literal)_
    - :56 `toHaveCount` expected `1` _(literal)_
- `a difficulty above the budget is "not mined within the budget", with the nonces tried` — e2e/claims.spec.ts:59
    - :65 `toContainText` expected `'Not mined within the budget of 1 s'` _(literal)_
    - :66 `toHaveCount` expected `0` _(literal)_
    - :67 `toContainText` expected `'says nothing about whether a valid nonce exists'` _(literal)_
- `editing the block text retires the mined result, and the page says it did` — e2e/claims.spec.ts:70
    - :74 `toBeEnabled` expected _no expected value_ _(none)_
    - :76 `toHaveCount` expected `0` _(literal)_
    - :77 `toContainText` expected `'no longer belongs'` _(literal)_
    - :78 `toBeDisabled` expected _no expected value_ _(none)_
- `rewriting block 0 breaks its work and block 1\` — e2e/claims.spec.ts:81
    - :86 `toHaveValue` expected `'crypto-lab consensus arena block 1'` _(literal)_
    - :89 `toHaveCount` expected `2` _(literal)_
    - :90 `toHaveCount` expected `2` _(literal)_
    - :93 `toBe` expected `sha('crypto-lab consensus arena block 0', 11506)` _(expression)_
    - :95 `toHaveAttribute` expected `'data-link', 'broken'` _(expression)_
    - :97 `toBe` expected `stored` _(expression)_
    - :99 `toHaveAttribute` expected `'data-work', zeroBits12 ? 'ok' : 'broken'` _(expression)_
    - :100 `toContainText` expected `'redo the work for block 0 and for every block after it'` _(literal)_
- `the double-spend table at q = 0.1 is the table printed in §11 of the Bitcoin paper` — e2e/claims.spec.ts:103
    - :107 `toHaveText` expected `paper[z]` _(expression)_
    - :108 `toHaveText` expected `'5'` _(literal)_
- `q = 0.3: least z for P < 0.1% is 24 (the paper), and P printed for z = 6 matches the unrearranged sum` — e2e/claims.spec.ts:111
    - :115 `toHaveText` expected `'24'` _(literal)_
    - :116 `toHaveText` expected `unrearranged(0.3, 6).toFixed(7)` _(expression)_
    - :118 `toHaveText` expected `'0.1773523'` _(literal)_
- `q ≥ 0.5: P = 1 and the page explains why` — e2e/claims.spec.ts:121
    - :125 `toHaveText` expected `'not reached within 1000 confirmations'` _(literal)_
    - :127 `toHaveText` expected `'1.0000000'` _(literal)_
    - :128 `toContainText` expected `'catches up with certainty'` _(literal)_
    - :129 `toContainText` expected `'none'` _(literal)_
    - :131 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :132 `toHaveCount` expected `1` _(literal)_
- `the simulation prints N, an estimate and a 95% interval around it, labelled an observation` — e2e/claims.spec.ts:135
    - :141 `toHaveText` expected `'10,000'` _(literal)_
    - :143 `toBeCloseTo` expected `wins / 10000, 7` _(expression)_
    - :145 `expect` expected _no expected value_ _(none)_
    - :146 `expect` expected _no expected value_ _(none)_
    - :147 `toContainText` expected `'observed in this experiment, not a test'` _(literal)_
- `changing q retires the simulation, and the page says it did` — e2e/claims.spec.ts:150
    - :155 `toHaveCount` expected `1` _(literal)_
    - :157 `toHaveCount` expected `0` _(literal)_
    - :158 `toContainText` expected `'different race'` _(literal)_
- `the negative claim: six confirmations are reversible by a majority, and selfish mining pays before 50%` — e2e/claims.spec.ts:161
    - :166 `toBeVisible` expected _no expected value_ _(none)_
    - :169 `toEqual` expected `['optimal', 'optimal']` _(expression)_
    - :170 `toHaveAttribute` expected `'data-tone', 'optimal'` _(expression)_
    - :171 `toBe` expected `'0.0002428'` _(literal)_
    - :172 `toBe` expected `'1.0000000'` _(literal)_
    - :173 `toBeCloseTo` expected `0.0002428, 7` _(expression)_
    - :175 `toBe` expected `'${((1 / 3) * 100).toFixed(1)}%'` _(expression)_
    - :178 `toBeVisible` expected _no expected value_ _(none)_
    - :179 `toContainText` expected `'CONFIRMED — AND REVERSIBLE BY A MAJORITY'` _(literal)_
    - :180 `toContainText` expected `'Six confirmations make a double spend unlikely against a 10% attacker. They do nothing against a majority — and selfish mining pays well before 50%.'` _(literal)_
- `selfish mining: threshold 25.0% at γ = ½, and equation (8) recomputed here` — e2e/claims.spec.ts:183
    - :187 `toHaveText` expected `'25.0%'` _(literal)_
    - :191 `toHaveText` expected `'${(eq8(0.3, 0.5) * 100).toFixed(2)}%'` _(expression)_
    - :192 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :194 `toHaveText` expected `'${(eq8(0.2, 0.5) * 100).toFixed(2)}%'` _(expression)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :196 `toHaveAttribute` expected `'data-tone', 'optimal'` _(expression)_
    - :198 `toHaveCount` expected `1` _(literal)_
- `quorums: n = 6, f = 2, Q = 4 is flagged with a named protocol whose vote counts reach Q; n = 7 with Q = n − f is safe` — e2e/claims.spec.ts:201
    - :204 `toHaveText` expected `'2'` _(literal)_
    - :208 `toHaveText` expected `String(2 * 4 - 6)` _(expression)_
    - :209 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :210 `toContainText` expected `'PBFT-style'` _(literal)_
    - :211 `toContainText` expected `'asynchronous'` _(literal)_
    - :215 `toBe` expected `Number(sum)` _(expression)_
    - :216 `toBe` expected `4` _(literal)_
    - :219 `toHaveCount` expected `2` _(literal)_
    - :222 `toHaveValue` expected `'5'` _(literal)_
    - :223 `toHaveText` expected `'3'` _(literal)_
    - :224 `toHaveAttribute` expected `'data-tone', 'optimal'` _(expression)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :228 `toContainText` expected `'no faulty participants'` _(literal)_
    - :229 `toHaveCount` expected `0` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1908 bytes)
- `scripts/challenge-mutations.mjs` (1472 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18926 bytes):

```markdown
**Proof of work · double-spend probability · selfish mining · BFT quorums**

Browser-based blockchain consensus — real SHA-256 proof of work, the double-spend race from the Bitcoin paper, selfish mining and a 3f+1 Byzantine quorum side by side, with blocks mined live, attacker success probabilities computed from the formulas and checked by simulation, and the thresholds where each design breaks.
```

Full README: https://github.com/systemslibrarian/crypto-lab-consensus-arena/blob/HEAD/README.md

---

## Your Authenticator App

- **slug**: `crypto-lab-authenticator-app`
- **repo**: https://github.com/systemslibrarian/crypto-lab-authenticator-app
- **live**: https://systemslibrarian.github.io/crypto-lab-authenticator-app/
- **commit_sha**: `79a2c027a0ffafcd036c8c82e6568aa4135adc82` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: PROTOCOLS | ATTACKS  ·  **level**: beginner  ·  **--accent**: #ff6b7f
- **MISSING FIELDS**: name, subtitle, description, why_it_matters, verification

**Name (H1)**: _MISSING_

**Subtitle**: _MISSING_

**Description**: _MISSING_

**Why it matters**: _MISSING_

**Card copy**: Work out the same six digits on a phone and a website, watch them expire, and see three cheats fail. Then type a good code into a fake page and see who gets signed in.

**Chips**: TOTP · HOTP · HMAC-SHA-1 · Fake Sign-In Page

**Implements**: HMAC `src/codes/totp.ts:31`, SHA-256 `src/ui/panels.ts:6`, TOTP `src/codes/totp.ts:26`

**Attacks shown**: Man-in-the-middle `src/codes/people.ts:52`

**Comment-only (named in code comments, not executed)**: HOTP `src/codes/totp.ts:2`

**References**: HOTP, SHA-1, WebAuthn

**Standards body**: IETF, NIST

**Implementation**: WebCrypto HMAC-SHA-1; hand-rolled HOTP truncation and TOTP time step

**Spec citations, exactly as written**:

- `10.1007/978-3-662-45472-5_24` — first seen README.md:103 (2×)
- `10.1109/SP.2012.44` — first seen README.md:102 (2×)
- `10.1145/3460120.3484765` — first seen README.md:104 (2×)
- `10.17487/RFC4226` — first seen README.md:100 (2×)
- `10.17487/RFC6238` — first seen README.md:101 (2×)
- `10.6028/NIST.SP.800-63B-4` — first seen README.md:105 (2×)
- `doi.org/10.1007/978-3-662-45472-5_24` — first seen README.md:103 (2×)
- `doi.org/10.1109/SP.2012.44` — first seen README.md:102 (2×)
- `doi.org/10.1145/3460120.3484765` — first seen README.md:104 (2×)
- `doi.org/10.17487/RFC4226` — first seen README.md:100 (2×)
- `doi.org/10.17487/RFC6238` — first seen README.md:101 (2×)
- `doi.org/10.6028/NIST.SP.800-63B-4` — first seen README.md:105 (2×)
- `NIST SP 800-63B` — first seen README.md:57 (3×)
- `RFC 4226` — first seen README.md:14 (7×)
- `RFC 6238` — first seen README.md:3 (10×)

**README — What Can Go Wrong**:

```text
- **Giving a good code to the wrong page or person.** This is Step 4, and the code itself cannot prevent it.
- **Somebody copies the secret.** Whoever has it, from the phone or from the site, can make every future code.
- **A site that forgets which codes were used.** RFC 6238 section 5.2 says a second use must be refused. The lab also refuses
  two sign-ins that arrive at the same moment.
- **Dropped leading zeros.** 081804 is a six-digit code. A test with published values fails if the zero goes missing.
- **Clocks that disagree.** The site allows one step for delay, and refuses good codes once the clocks are too far apart.
```

**Claims tested** (e2e/claims.spec.ts, 8 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:13
    - :13 `toHaveAttribute` expected `'data-ready', 'yes'` _(expression)_
- `the working leads to the code on the phone, by Node’s own arithmetic` — e2e/claims.spec.ts:18
    - :24 `toHaveCount` expected `4` _(literal)_
    - :29 `toBe` expected `String(Math.floor(1234567890 / 30))` _(expression)_
    - :30 `toBe` expected `expected.toString('hex')` _(expression)_
    - :32 `toHaveText` expected `chosen.toString('hex')` _(expression)_
    - :33 `toBe` expected `chosen.readUInt32BE() & 0x7fffffff` _(expression)_
    - :34 `toBe` expected `'005924'` _(literal)_
    - :35 `toBe` expected `'005924'` _(literal)_
- `the two patterns match each other, and change with a new secret` — e2e/claims.spec.ts:38
    - :42 `toHaveLength` expected `2` _(literal)_
    - :43 `toBe` expected `first[1]` _(expression)_
    - :44 `toBe` expected `''` _(literal)_
    - :46 `toBe` expected `first[0]` _(expression)_
- `the clock stands still until the reader moves it, and then moves 30 seconds` — e2e/claims.spec.ts:49
    - :54 `toBe` expected `before` _(expression)_
    - :56 `toBe` expected `30` _(literal)_
- `negative claim: a good code from the fake page signs in the wrong person, painted as an alarm` — e2e/claims.spec.ts:60
    - :64 `toHaveText` expected `'So far, so good. Every trick failed.'` _(literal)_
    - :67 `toBe` expected `await shown(page, 's2-phone-code')` _(expression)_
    - :68 `toContainText` expected `'It never had your secret.'` _(literal)_
    - :69 `toHaveText` expected `'Fake page, run by somebody else'` _(literal)_
- `the conclusion of Step 3 waits for all three cheats` — e2e/claims.spec.ts:72
    - :76 `toHaveCount` expected `1` _(literal)_
    - :77 `toBeHidden` expected _no expected value_ _(none)_
    - :79 `toBeVisible` expected _no expected value_ _(none)_
- `fail closed: with no WebCrypto the buttons are off and the page says so` — e2e/claims.spec.ts:82
    - :85 `toContainText` expected `'the buttons are switched off'` _(literal)_
    - :86 `toBeDisabled` expected _no expected value_ _(none)_
- `nothing can be typed, nothing is sent after the page loads, and nothing is stored` — e2e/claims.spec.ts:89
    - :94 `toHaveCount` expected `0` _(literal)_
    - :96 `toEqual` expected `[]` _(expression)_
    - :97 `toEqual` expected `['theme']` _(expression)_

**Mutation records** (2 file(s)):

- `e2e/verdict-mutations.json` (4349 bytes)
- `mutations/unit-mutations.json` (1935 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 9127 bytes):

```markdown
**Time-based codes · TOTP · RFC 6238.** A phone and a website work out the same six digits, three cheats fail, and one works.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-authenticator-app/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-authenticator-app/blob/HEAD/README.md

---
