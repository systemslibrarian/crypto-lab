# Crypto Lab audit corpus — ZERO-KNOWLEDGE

Generated 2026-12-29T22:27:46.771Z from 8 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## ZK Proof Lab

- **slug**: `crypto-lab-zk-proof-lab`
- **repo**: https://github.com/systemslibrarian/crypto-lab-zk-proof-lab
- **live**: https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/
- **commit_sha**: `f427bba4993ecd0a4da46d9d4051ca6cd32e9060` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: var(--acc2)
- **MISSING FIELDS**: verification

**Name (H1)**: ZK Proof Lab  — _read from index.html_

**Subtitle**: Zero-Knowledge Proofs · Interactive · Fiat-Shamir · SNARK · Sum-Check  — _read from index.html_

**Description**: Walk interactive proofs (Ali Baba cave, graph 3-coloring, Schnorr, Okamoto, and GQ) through commit-challenge-response, then collapse them into non-interactive Fiat-Shamir and SNARK-shaped pipelines with real in-browser hashing and modular arithmetic.  — _read from index.html_

**Why it matters**: Zero-knowledge proofs let you prove a fact is true without exposing the secret behind it — the backbone of private payments, rollup scaling, and password-free identity. Soundness is everything: a broken proof lets anyone convince a verifier of a lie.  — _read from index.html_

**Card copy**: Eight exhibits from Ali Baba cave to exact interactive proofs: real Schnorr/Okamoto/GQ arithmetic, SHA-256 commitments, replayable transcripts, and an executable sum-check with a bounded two-layer GKR walk. Exhibit 08 is interactive verifiable computation, not zero knowledge or a SNARK.

**Chips**: Schnorr · SHA-256 Commitments · Fiat-Shamir · zk-SNARK · Sum-check · GKR

**Implements**: Fiat-Shamir `js/fiat-shamir.js:181`, GKR `js/gkr.js:207`, Miller–Rabin `js/field.js:39`, RSA `js/sigma.js:334`, RSA-PSS `js/sigma.js:335`, Schnorr `js/schnorr.js:46`, SHA-256 `js/shared.js:358`, Sum-check `js/sumcheck.js:89`

**Attacks shown**: Brute force `js/extractor.js:169`, Discrete log `README.md:42`, Key recovery `README.md:87`, Nonce reuse `README.md:87`

**Comment-only (named in code comments, not executed)**: Babai rounding `js/sumcheck.js:5`, SHAKE `js/shared.js:413`, Shamir secret sharing `js/sigma.js:428`

**References**: Babai rounding, Bulletproofs, Diffie-Hellman, FRI, Fujisaki-Okamoto transform, Groth16, Halo2, PLONK, Pedersen commitment, STARK, Schnorr identification, Shamir secret sharing, Sigma protocol, secp256k1

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-48071-4_3` — first seen README.md:166 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:165 (2×)
- `10.1137/0218012` — first seen README.md:163 (2×)
- `10.1145/1374376.1374396;` — first seen README.md:69 (1×)
- `10.1145/146585.146605` — first seen README.md:168 (2×)
- `10.1145/146585.146605.` — first seen README.md:68 (1×)
- `10.1561/3300000030` — first seen README.md:170 (2×)
- `10.17487/RFC3526` — first seen README.md:167 (2×)
- `10.17487/RFC8235` — first seen README.md:164 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:169 (2×)
- `CRYPTO ’89` — first seen exhibits/sigma-family.html:274 (1×)
- `CRYPTO ’92` — first seen README.md:166 (4×)
- `CRYPTO 1989` — first seen exhibits/cave.html:49 (1×)
- `Crypto 6553` — first seen js/sigma.js:375 (1×)
- `doi.org/10.1007/3-540-45961-8_11` — first seen exhibits/sigma-family.html:61 (1×)
- `doi.org/10.1007/3-540-48071-4_3` — first seen README.md:166 (3×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:165 (2×)
- `doi.org/10.1137/0218012` — first seen README.md:163 (2×)
- `doi.org/10.1145/1374376.1374396` — first seen exhibits/sumcheck-gkr.html:59 (1×)
- `doi.org/10.1145/146585.146605` — first seen README.md:168 (3×)
- `doi.org/10.1561/3300000030` — first seen README.md:170 (2×)
- `doi.org/10.17487/RFC3526` — first seen README.md:167 (2×)
- `doi.org/10.17487/RFC8235` — first seen README.md:164 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:169 (2×)
- `EUROCRYPT ’88` — first seen exhibits/sigma-family.html:61 (2×)
- `FIPS 180-4` — first seen README.md:169 (2×)
- `RFC 3526` — first seen README.md:5 (12×)
- `RFC 8235` — first seen README.md:47 (5×)
- `rfc3526` — first seen exhibits/sigma-family.html:59 (10×)
- `rfc8235` — first seen README.md:47 (2×)

**Stated limitations (page)**:

- _(honesty, index.html)_ Cryptographic honesty: the modular-arithmetic checks and Web Crypto primitives in Exhibits 02, 03, 04, 05, 07 and 08 are real. Exhibit 07 runs exact BigInt arithmetic over a published 2048-bit group and a fresh WebCrypto RSA modulus; Exhibit 08 runs the sum-check interactive proof and a bounded GKR layer walk in exact prime-field arithmetic, and is neither zero-knowledge nor a SNARK; Exhibits 01 and 06 are clearly-labelled conceptual models.
- _(honesty, exhibits/cave.html)_ Cryptographic honesty: this exhibit is a conceptual thought experiment to teach the shape of zero-knowledge proofs. It does not claim production-grade cryptographic parameters.
- _(honesty, exhibits/commit-reveal.html)_ Cryptographic honesty: SHA-256 is computed by the browser Web Crypto API. This scenario uses educational-scale values for clarity and speed, not a complete production auction protocol.
- _(honesty, exhibits/fiat-shamir.html)_ Cryptographic honesty: challenge generation is real SHA-256 over transcript inputs and verification is real modular arithmetic. Parameters are intentionally small for readability.
- _(honesty, exhibits/graph-coloring.html)_ Cryptographic honesty: each region is committed with a real SHA-256(color ‖ nonce) digest, and on reveal the opening is re-hashed and checked against the published commitment. The challenge-reveal logic and soundness amplification ((5/6)k) of ZK graph coloring are preserved faithfully. The zero-knowledge property is exhibited rather than asserted: the extractor bench at the bottom of this page runs two real attacks — a bounded SHA-256 preimage search against the published digests, and a full enumeration of the colourings the transcript leaves possible — and prints only what they returned. The graph and colour palette are small for a legible walkthrough, not for deployment security.
- _(honesty, exhibits/scenario-presets.html)_ Preset contract: each URL captures seed + behavior mode + optional auto-run. Same URL means same flow, making debugging and demos repeatable.
- _(honesty, exhibits/schnorr.html)_ Cryptographic honesty: the verification equation and modular arithmetic are real. Parameters are deliberately tiny for human-readable walkthroughs and animation speed, not for deployment security.
- _(honesty, exhibits/sigma-family.html)_ Cryptographic honesty: Okamoto and GQ use exact BigInt equations at 2048 bits, with SHA-256 deriving h from the seed shown below. The p = 47 witness-independence census is explicitly a complete toy model. This is inspectable teaching code, not a constant-time production library.
- _(honesty, exhibits/snark.html)_ Cryptographic honesty: this exhibit teaches the architecture of zk-SNARK systems (setup/proving/verification and public/private split). It is intentionally not a real SNARK implementation or security parameterization. Two pieces are genuinely computed and re-checked by the verifier rather than asserted: the arithmetic relation y = w² + 3w + 7, and a real SHA-256 digest binding the public input to the proof envelope — which is why the tamper preset is rejected on the numbers. Everything else here — trusted setup, proving key, succinctness — is narrated, not performed.
- _(honesty, exhibits/sumcheck-gkr.html)_ Cryptographic honesty: every value below comes from exact BigInt modular arithmetic in the prime field you select. The verifier checks a degree bound and a recurrence in every round and draws each challenge only after that round's message is fixed. The tiny-field census is a complete enumeration for teaching, not a security parameter. This is inspectable teaching code for an interactive proof: it is not zero-knowledge, not a SNARK, and not a constant-time library.
- _(honesty, exhibits/transcript-lab.html)_ How to use, and what is real: load the latest transcript from an exhibit or paste JSON manually, then compare transcript semantics and verifier outcomes side by side. For Fiat-Shamir transcripts this page does not take the recorded challenge on trust — it re-derives it with a real SHA-256 digest over the transcript's own (R, y, message) and reports match or mismatch. The remaining rows are field-level comparison of the JSON, not verification: this is a teaching inspector for proof traces, not a proof checker.

**README — What Can Go Wrong**:

```text
- Reusing Schnorr nonces (`r`) can leak the secret (`x`) from two transcripts, which breaks the core secrecy guarantee of identification proofs.
- Using small or weak group parameters makes discrete-log attacks practical, so a verifier equation that passes in the toy demo would not imply real-world security.
- Omitting transcript/domain separation details in Fiat-Shamir challenge derivation can enable replay or malleability across contexts, undermining non-interactive soundness assumptions.
- The Fiat-Shamir exhibit deliberately reduces its SHA-256 digest to a challenge in `1..50`. With `?seed=3`, the original and altered messages have different full digests but the same challenge `26`, and verification passes. This is a toy challenge-domain collision, not a SHA-256 collision. All verdict text follows the actual equation and shows original/altered challenges; an unavailable hash produces no tamper verdict. Copy/Replay preserve the original proof. See [RFC 8235 §2.3](https://www.rfc-editor.org/rfc/rfc8235.html#section-2.3) for production-sized challenge and context requirements; this small-parameter exhibit is not an RFC-conforming implementation.
- Reusing or biasing commit-reveal nonces weakens hiding and can leak bid information before reveal, defeating fairness of the commit phase.
- Failing to enforce reveal windows in commit-reveal protocols allows strategic non-reveal (griefing), which is a protocol-level failure even when hash checks are correct.
- Reusing an Okamoto or GQ commitment across two different challenges exposes the representation or RSA root; the rewind panels compute that extraction rather than merely warning about it.
- Choosing a tiny GQ exponent also creates a tiny challenge space. The deliberately broken e = 3 mode shows a prover with only public y passing about one time in three; e = 65537 is the default.
- A sum-check verifier that drops the per-round degree bound can be beaten by a full-field interpolant of degree at most p − 1 that agrees with the honest message everywhere but one point. The exhibit prints its actual degree and shows it rejected on degree only when that degree exceeds the statement's public X1 bound; when the public bound already permits it, the page labels the example as not a degree-bound violation and reports its actual acceptance count. The mutation suite kills a verifier that stops enforcing a genuinely exceeded bound.
- A sum-check verifier's challenges must be drawn after the round's message is fixed. The exhibit's deterministic teaching seed exists so runs replay, and the page labels it as not cryptographically secure verifier randomness: a prover who knows the seed knows every challenge in advance.
- Static transcript replay rechecks structure and arithmetic but carries no timestamps, so it cannot prove that a recorded challenge was historically sampled after its message or was unpredictable. Those properties come from the live phase guard and fresh-random mode, respectively.
- Fields of 13, 7 or 5 elements make the soundness arithmetic readable, not meaningful. The census counts the constructed lie polynomial's actual roots rather than assuming every degree is attained, and the page caps probability bounds at 1 and marks raw union sums at least 1 as vacuous.
- The wrong-output and altered-line controls are probabilistic soundness examples, not guaranteed rejection scripts: a wrong output can survive at a root of its difference polynomial, and q(t) + t(t − 1) is unchanged when the verifier's line challenge is 0 or 1.
```

**Claims tested** (e2e/claims.spec.ts, 50 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:50
    - :50 `toBe` expected `true` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:107
    - :107 `toBe` expected `1n` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:113
    - :113 `toMatch` expected `/^-?\d+$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:188
    - :188 `toBe` expected `modpow(G, run.x, P)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:189
    - :189 `toBe` expected `modpow(G, run.r, P)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:190
    - :190 `toBe` expected `modpow(G, run.s, P)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:191
    - :191 `toBe` expected `(run.R * modpow(run.y, run.c, P)) % P` _(expression)_
- `Schnorr identification` — e2e/claims.spec.ts:195
    - :198 `toBeEnabled` expected _no expected value_ _(none)_
- `an honest run satisfies the verifier equation the page prints` — e2e/claims.spec.ts:201
    - :203 `toContainText` expected `'VERIFIED', { timeout: 15_000 }` _(expression)_
    - :208 `toBe` expected `(run.r + run.c * run.x) % ORDER` _(expression)_
    - :209 `toBe` expected `true` _(expression)_
    - :210 `toBe` expected `run.rhs` _(expression)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :214 `toHaveText` expected `confidencePct(1, 1 / 50)` _(expression)_
    - :216 `toHaveText` expected `confidencePct(2, 1 / 50), { timeout: 15_000 }` _(expression)_
    - :223 `toEqual` expected `['R', 'c', 's', 'lhs', 'rhs', 'verified']` _(expression)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :225 `toBe` expected `true` _(expression)_
- `the secret selector recomputes the public key for every option` — e2e/claims.spec.ts:228
    - :232 `expect` expected _no expected value_ _(none)_
    - :236 `toHaveText` expected `option` _(expression)_
    - :237 `toHaveText` expected `option` _(expression)_
    - :239 `toHaveText` expected `String(modpow(G, x, P))` _(expression)_
- `a cheating prover is rejected and the log says the equation failed` — e2e/claims.spec.ts:243
    - :245 `toContainText` expected `'VERIFIED', { timeout: 15_000 }` _(expression)_
    - :254 `toContainText` expected `/VERIFIED|FAILED/, { timeout: 15_000 }` _(expression)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :264 `toBe` expected `true` _(expression)_
    - :267 `toBe` expected `true` _(expression)_
    - :270 `toHaveText` expected `honestPct` _(expression)_
- `leaking the nonce recovers the private key from the transcript` — e2e/claims.spec.ts:273
    - :275 `toContainText` expected `'VERIFIED', { timeout: 15_000 }` _(expression)_
    - :279 `toBeVisible` expected _no expected value_ _(none)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :286 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :293 `toBe` expected `residue` _(expression)_
    - :296 `toBe` expected `true` _(expression)_
- `stepping through the protocol reaches the same verified equation` — e2e/claims.spec.ts:299
    - :304 `toBe` expected `step >= 4 ? 'Step ▷ (restart)' : 'Step ▷ (${step}/4)'` _(expression)_
    - :306 `toBeVisible` expected _no expected value_ _(none)_
    - :308 `toBe` expected `(run.r + run.c * run.x) % ORDER` _(expression)_
    - :309 `toBe` expected `true` _(expression)_
    - :310 `expect` expected _no expected value_ _(none)_
    - :312 `toHaveLength` expected `4` _(literal)_
- `Beyond Schnorr: computed claims` — e2e/claims.spec.ts:320
    - :323 `toBeEnabled` expected `{ timeout: 20_000 }` _(expression)_
- `the RFC group, deterministic h, and Okamoto verifier equation are independently recomputed` — e2e/claims.spec.ts:326
    - :330 `toEqual` expected `[` _(expression)_
    - :345 `toBe` expected `RFC3526_GROUP14_P` _(expression)_
    - :346 `toBe` expected `(p - 1n) / 2n` _(expression)_
    - :347 `toHaveLength` expected `2048` _(literal)_
    - :348 `toBe` expected `4n` _(expression)_
    - :349 `toBe` expected `1n` _(expression)_
    - :350 `toBe` expected `independentH(seed, p)` _(expression)_
    - :351 `toBe` expected `1n` _(expression)_
    - :352 `toBe` expected `1n` _(expression)_
    - :355 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :365 `toBe` expected `lhs` _(expression)_
    - :366 `toBe` expected `rhs` _(expression)_
    - :367 `toBe` expected `rhs` _(expression)_
    - :368 `toBe` expected `1n` _(expression)_
    - :369 `toBe` expected `1n` _(expression)_
    - :370 `toContainText` expected `'PROOF ACCEPTED'` _(literal)_
- `Okamoto rewind and both witness-independence experiments expose their complete arithmetic` — e2e/claims.spec.ts:373
    - :376 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :387 `toHaveAttribute` expected `'data-state', 'alarm'` _(expression)_
    - :394 `toBe` expected `c` _(expression)_
    - :396 `toBe` expected `mod((zAlpha - zAlpha2) * invDelta, q)` _(expression)_
    - :397 `toBe` expected `mod((zBeta - zBeta2) * invDelta, q)` _(expression)_
    - :398 `toBe` expected `modpow(g, alphaHat, p) * modpow(h, betaHat, p) % p` _(expression)_
    - :399 `toBe` expected `u` _(expression)_
    - :400 `toContainText` expected `'protocol working as designed: special soundness'` _(literal)_
    - :403 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :406 `toHaveLength` expected `23 * 23 * 23` _(expression)_
    - :407 `toHaveLength` expected `23 * 23 * 23` _(expression)_
    - :408 `toBe` expected _no expected value_ _(none)_
    - :411 `toBe` expected `23 * 23` _(expression)_
    - :412 `toBe` expected `23` _(literal)_
    - :413 `toBe` expected `23 * 23 * 23` _(expression)_
    - :414 `toBe` expected `23 * 23 * 23` _(expression)_
    - :418 `toBe` expected `fixedB` _(expression)_
    - :419 `toContainText` expected `'fixed-nonce control is unequal'` _(literal)_
    - :422 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :426 `toHaveLength` expected `23 * 23` _(expression)_
    - :427 `toBe` expected _no expected value_ _(none)_
    - :430 `toBe` expected `1` _(literal)_
    - :431 `toBe` expected `23 * 23` _(expression)_
    - :434 `toBe` expected `mod((5n - 9n) * inverseBig(8n - 7n, 23n), 23n)` _(expression)_
    - :435 `toBe` expected `modpow(4n, dlog, 47n)` _(expression)_
    - :436 `toBe` expected `9n` _(expression)_
    - :437 `toBe` expected `await textOf(page, '#toy-second-rhs')` _(expression)_
    - :438 `toContainText` expected _no expected value_ _(none)_
- `GQ verification, Shamir extraction, 65537 counter, and retirement all follow printed values` — e2e/claims.spec.ts:443
    - :446 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 120_000 }` _(expression)_
    - :455 `toBe` expected `65537n` _(expression)_
    - :456 `toHaveLength` expected `2048` _(literal)_
    - :457 `toBe` expected `1n` _(expression)_
    - :458 `toBe` expected `1n` _(expression)_
    - :459 `toBe` expected `1n` _(expression)_
    - :460 `toBe` expected `modpow(xZ, e, N)` _(expression)_
    - :461 `toBe` expected `yT * modpow(y, c, N) % N` _(expression)_
    - :462 `toBe` expected `shownRhs` _(expression)_
    - :465 `toHaveAttribute` expected `'data-state', 'alarm'` _(expression)_
    - :472 `toBe` expected `c - c2` _(expression)_
    - :473 `toBe` expected `1n` _(expression)_
    - :474 `toBe` expected `modpow(root, e, N)` _(expression)_
    - :475 `toBe` expected `y` _(expression)_
    - :478 `toHaveAttribute` expected `'data-state', 'busy', { timeout: 120_000 }` _(expression)_
    - :479 `toBe` expected `1000` _(literal)_
    - :481 `expect` expected _no expected value_ _(none)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :483 `toContainText` expected `'${acceptances} of 1,000'` _(expression)_
    - :484 `toContainText` expected `'1,000/65,537'` _(literal)_
    - :489 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :490 `toBe` expected `before` _(expression)_
    - :493 `toBeVisible` expected _no expected value_ _(none)_
    - :494 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :495 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :496 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :497 `toHaveAttribute` expected `'data-value', ''` _(expression)_
    - :498 `toContainText` expected `'every prior GQ verdict were retired'` _(literal)_
    - :500 `toBeHidden` expected _no expected value_ _(none)_
- `the e=3 evidence fixture accepts a well-formed proof from a prover with no root` — e2e/claims.spec.ts:503
    - :506 `toBeVisible` expected _no expected value_ _(none)_
    - :508 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 180_000 }` _(expression)_
    - :510 `toHaveAttribute` expected `'data-state', 'alarm'` _(expression)_
    - :512 `toHaveAttribute` expected `'data-state', 'alarm', { timeout: 120_000 }` _(expression)_
    - :523 `toBe` expected `3n` _(expression)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :525 `toBe` expected `1` _(literal)_
    - :526 `expect` expected _no expected value_ _(none)_
    - :527 `expect` expected _no expected value_ _(none)_
    - :528 `toBe` expected `guessed` _(expression)_
    - :529 `toBe` expected `1n` _(expression)_
    - :530 `toBe` expected `1n` _(expression)_
    - :531 `toBe` expected `1n` _(expression)_
    - :532 `toBe` expected `modpow(xZ, e, N)` _(expression)_
    - :533 `toBe` expected `yT * modpow(y, challenge, N) % N` _(expression)_
    - :534 `toBe` expected `rhs` _(expression)_
    - :535 `toHaveText` expected _no expected value_ _(none)_
    - :538 `toHaveText` expected _no expected value_ _(none)_
    - :541 `toContainText` expected _no expected value_ _(none)_
    - :544 `expect` expected _no expected value_ _(none)_
- `Fiat-Shamir` — e2e/claims.spec.ts:554
    - :557 `toBeEnabled` expected _no expected value_ _(none)_
- `the challenge really is the hash of the transcript` — e2e/claims.spec.ts:560
    - :562 `toContainText` expected `'VERIFIED', { timeout: 15_000 }` _(expression)_
    - :576 `toBe` expected `true` _(expression)_
    - :577 `toBe` expected `BigInt((parseInt(digest.slice(0, 8), 16) % 50) + 1)` _(expression)_
    - :580 `toBe` expected `modpow(G, s, P)` _(expression)_
    - :581 `toBe` expected `(R * modpow(y, c, P)) % P` _(expression)_
    - :582 `toBe` expected `rhs` _(expression)_
    - :585 `toBe` expected `true` _(expression)_
- `a fixed noncolliding tampered message breaks verification, and the numbers show why` — e2e/claims.spec.ts:588
    - :595 `toContainText` expected `'VERIFIED', { timeout: 15_000 }` _(expression)_
    - :602 `toBe` expected `46n` _(expression)_
    - :603 `toBe` expected `32n` _(expression)_
    - :604 `toBe` expected `originalC` _(expression)_
    - :607 `toContainText` expected `'Tamper detected', { timeout: 15_000 }` _(expression)_
    - :618 `toBe` expected `modpow(G, s, P)` _(expression)_
    - :619 `toBe` expected `expectedRhs` _(expression)_
    - :620 `toBe` expected `originalRhs` _(expression)_
    - :621 `toBe` expected `rhs` _(expression)_
    - :624 `expect` expected _no expected value_ _(none)_
- `Hash commit-reveal` — e2e/claims.spec.ts:636
    - :639 `toBeEnabled` expected _no expected value_ _(none)_
- `the published commitments really are SHA-256 of the revealed bids` — e2e/claims.spec.ts:642
    - :644 `toHaveText` expected `/^[0-9a-f]{64}$/, { timeout: 15_000 }` _(expression)_
    - :645 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :649 `toHaveText` expected `'Withheld until opening'` _(literal)_
    - :650 `toHaveText` expected `'Withheld until opening'` _(literal)_
    - :652 `toEqual` expected `{ hash: hashA }` _(expression)_
    - :653 `toEqual` expected `{ hash: hashB }` _(expression)_
    - :655 `toHaveText` expected `'*** (hidden)'` _(literal)_
    - :656 `toHaveText` expected `'*** (hidden)'` _(literal)_
    - :659 `toContainText` expected `'matches commitment', { timeout: 15_000 }` _(expression)_
    - :660 `toContainText` expected `'matches commitment'` _(literal)_
    - :664 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :665 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :666 `toBe` expected `nonceB` _(expression)_
    - :671 `toBe` expected `hashA` _(expression)_
    - :672 `toBe` expected `hashB` _(expression)_
    - :677 `expect` expected _no expected value_ _(none)_
    - :679 `expect` expected _no expected value_ _(none)_
    - :680 `expect` expected _no expected value_ _(none)_
- `a failed opening leaves the auction without a winner` — e2e/claims.spec.ts:684
    - :686 `toBeEnabled` expected _no expected value_ _(none)_
    - :696 `toContainText` expected `'No winner'` _(literal)_
    - :698 `toEqual` expected `{ bidderA: false, bidderB: true }` _(expression)_
    - :699 `expect` expected _no expected value_ _(none)_
- `changing a bid after committing is caught by the published digest` — e2e/claims.spec.ts:702
    - :704 `toHaveText` expected `/^[0-9a-f]{64}$/, { timeout: 15_000 }` _(expression)_
    - :708 `toContainText` expected `'CAUGHT', { timeout: 15_000 }` _(expression)_
    - :711 `toHaveText` expected `'Withheld until opening'` _(literal)_
    - :713 `toEqual` expected `{ hash: await textOf(page, '#cb-hash') }` _(expression)_
    - :714 `toBe` expected `nonceA` _(expression)_
    - :719 `toBe` expected `fakeHash` _(expression)_
    - :722 `toBe` expected `publishedHash` _(expression)_
    - :723 `expect` expected _no expected value_ _(none)_
    - :726 `expect` expected _no expected value_ _(none)_
    - :727 `expect` expected _no expected value_ _(none)_
    - :728 `expect` expected _no expected value_ _(none)_
- `the security properties on the page match the verdict the code computes` — e2e/claims.spec.ts:740
    - :744 `expect` expected _no expected value_ _(none)_
    - :745 `expect` expected _no expected value_ _(none)_
    - :746 `expect` expected _no expected value_ _(none)_
    - :747 `expect` expected _no expected value_ _(none)_
    - :750 `toHaveText` expected `/^[0-9a-f]{64}$/, { timeout: 15_000 }` _(expression)_
    - :752 `toContainText` expected `'CAUGHT', { timeout: 15_000 }` _(expression)_
    - :754 `expect` expected _no expected value_ _(none)_
    - :764 `toBeEnabled` expected `{ timeout: 30_000 }` _(expression)_
- `Ali Baba cave` — e2e/claims.spec.ts:767
- `each honest round halves the probability a cheater survives` — e2e/claims.spec.ts:768
    - :771 `toHaveText` expected `'0'` _(literal)_
    - :772 `toHaveText` expected `'100%'` _(literal)_
    - :776 `toContainText` expected `'Exited correct side'` _(literal)_
    - :778 `toHaveText` expected `String(round)` _(expression)_
    - :779 `toHaveText` expected `cheatPct(round, 0.5, 4)` _(expression)_
    - :780 `toHaveText` expected `confidencePct(round, 0.5)` _(expression)_
    - :782 `toBe` expected `true` _(expression)_
- `a bluffing prover is caught, and a caught round never counts` — e2e/claims.spec.ts:786
    - :790 `toBeChecked` expected _no expected value_ _(none)_
    - :793 `toContainText` expected `'CAUGHT bluffing'` _(literal)_
    - :795 `toHaveText` expected `'0'` _(literal)_
    - :796 `toHaveText` expected `'100%'` _(literal)_
    - :797 `toHaveText` expected `'0.00%'` _(literal)_
    - :798 `toBe` expected _no expected value_ _(none)_
    - :806 `toContainText` expected `'Exited correct side'` _(literal)_
    - :807 `toHaveText` expected `'1'` _(literal)_
    - :808 `toHaveText` expected `cheatPct(1, 0.5, 4)` _(expression)_
    - :818 `toBe` expected `i + 1` _(expression)_
    - :819 `toHaveText` expected `String(passes)` _(expression)_
    - :821 `toHaveText` expected _no expected value_ _(none)_
    - :840 `toBeEnabled` expected _no expected value_ _(none)_
    - :842 `toBeEnabled` expected _no expected value_ _(none)_
- `Graph 3-coloring` — e2e/claims.spec.ts:854
    - :857 `toBeEnabled` expected _no expected value_ _(none)_
- `each accepted round tightens the (5/6)^n soundness bound` — e2e/claims.spec.ts:860
    - :861 `toHaveText` expected `'0'` _(literal)_
    - :862 `toHaveText` expected `'100%'` _(literal)_
    - :866 `toHaveText` expected `String(round)` _(expression)_
    - :867 `toHaveText` expected `cheatPct(round, 5 / 6, 2)` _(expression)_
    - :868 `toHaveText` expected `confidencePct(round, 5 / 6)` _(expression)_
    - :872 `expect` expected _no expected value_ _(none)_
    - :873 `expect` expected _no expected value_ _(none)_
    - :877 `toBe` expected `right` _(expression)_
    - :882 `toHaveLength` expected `NODES` _(expression)_
    - :883 `toMatch` expected `/^[0-9a-f]{8}…$/` _(regex)_
    - :884 `toBe` expected `NODES` _(expression)_
- `openings altered after commitment are rejected and do not count` — e2e/claims.spec.ts:887
    - :890 `toHaveText` expected `'2'` _(literal)_
    - :895 `toBeEnabled` expected _no expected value_ _(none)_
    - :897 `toContainText` expected `'Tamper injected'` _(literal)_
    - :899 `toBeEnabled` expected _no expected value_ _(none)_
    - :904 `expect` expected _no expected value_ _(none)_
    - :911 `toHaveText` expected `'2'` _(literal)_
    - :912 `toHaveText` expected `soundnessBefore` _(expression)_
    - :913 `toHaveText` expected `confidenceBefore` _(expression)_
    - :914 `toBe` expected `cheatPct(2, 5 / 6, 2)` _(expression)_
    - :918 `toContainText` expected `'accepted round'` _(literal)_
    - :920 `toBe` expected `2` _(literal)_
- `the transcript extractor measures what the transcript leaks` — e2e/claims.spec.ts:923
    - :925 `toHaveText` expected `String(ALL_COLORINGS)` _(expression)_
    - :926 `toHaveText` expected _no expected value_ _(none)_
    - :932 `toHaveText` expected `/of 243/` _(regex)_
    - :935 `expect` expected _no expected value_ _(none)_
    - :936 `expect` expected _no expected value_ _(none)_
    - :938 `toHaveText` expected `'${(100 / afterThree).toFixed(2)}%'` _(expression)_
    - :941 `toBe` expected `3` _(literal)_
    - :942 `expect` expected _no expected value_ _(none)_
    - :943 `expect` expected _no expected value_ _(none)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :950 `toContainText` expected `'After 8 accepted round'` _(literal)_
    - :952 `expect` expected _no expected value_ _(none)_
    - :953 `expect` expected _no expected value_ _(none)_
    - :954 `toHaveText` expected `'${(100 / afterEight).toFixed(2)}%'` _(expression)_
- `the brute-force attack recovers nothing at 16 bytes and everything at 1` — e2e/claims.spec.ts:957
    - :964 `toHaveText` expected `'—', { timeout: 90_000 }` _(expression)_
    - :965 `toHaveText` expected `'—'` _(literal)_
    - :973 `toBeCloseTo` expected `1, 2` _(expression)_
    - :974 `expect` expected _no expected value_ _(none)_
    - :975 `toHaveText` expected `'0 of ${NODES}'` _(expression)_
    - :978 `toBeCloseTo` expected `0.5, 2` _(expression)_
    - :979 `toBeCloseTo` expected `1, 1` _(expression)_
    - :985 `toBe` expected `3 * 256` _(expression)_
    - :986 `toBe` expected `weakKeyspace / 2` _(expression)_
    - :987 `toHaveText` expected `'${NODES} of ${NODES}'` _(expression)_
    - :997 `expect` expected _no expected value_ _(none)_
    - :998 `expect` expected _no expected value_ _(none)_
    - :1000 `expect` expected _no expected value_ _(none)_
    - :1003 `expect` expected _no expected value_ _(none)_
    - :1004 `expect` expected _no expected value_ _(none)_
    - :1007 `toBe` expected `true` _(expression)_
    - :1008 `toBe` expected `true` _(expression)_
    - :1014 `toBe` expected `RELABELINGS` _(expression)_
    - :1015 `expect` expected _no expected value_ _(none)_
    - :1016 `toHaveText` expected `'${(100 / RELABELINGS).toFixed(2)}%'` _(expression)_
    - :1120 `toBe` expected `row.polynomial.length - 1` _(expression)_
    - :1121 `toBe` expected `degrees[row.round - 1]` _(expression)_
    - :1122 `expect` expected _no expected value_ _(none)_
    - :1123 `toBe` expected `(horner(row.polynomial, 0n, p) + horner(row.polynomial, 1n, p)) % p` _(expression)_
    - :1124 `toBe` expected `expected` _(expression)_
    - :1125 `toBe` expected `expected` _(expression)_
    - :1126 `toBe` expected `true` _(expression)_
    - :1128 `toBe` expected `honestPartial(terms, challenges, t, variables, p)` _(expression)_
    - :1129 `expect` expected _no expected value_ _(none)_
- `Sum-check and GKR: computed claims` — e2e/claims.spec.ts:1136
    - :1139 `toHaveText` expected `'12'` _(literal)_
- `the printed hypercube sum, the honest transcript and the final evaluation are all recomputed from g` — e2e/claims.spec.ts:1142
    - :1144 `toEqual` expected `['sumcheck-intro', 'sumcheck-statement', 'sum-derivation', 'census-scope', 'gkr-statement', 'gkr-scope']` _(expression)_
    - :1145 `toContainText` expected `'not cryptographically secure'` _(literal)_
    - :1151 `toBe` expected `2147483647n` _(expression)_
    - :1152 `toBe` expected `3` _(literal)_
    - :1153 `toEqual` expected `[3, 1, 1]` _(expression)_
    - :1155 `toBe` expected `12n` _(expression)_
    - :1156 `toBe` expected `12n` _(expression)_
    - :1157 `toBe` expected `'9/${p}'` _(expression)_
    - :1160 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1162 `toBe` expected `12n` _(expression)_
    - :1164 `toHaveLength` expected `3` _(literal)_
    - :1165 `toEqual` expected `[1n, 2n, 0n, 8n]` _(expression)_
    - :1168 `toEqual` expected `challenges` _(expression)_
    - :1169 `toBe` expected `lastValue` _(expression)_
    - :1170 `toBe` expected `evalTerms(terms, challenges, p)` _(expression)_
    - :1171 `toBe` expected `evalTerms(terms, challenges, p)` _(expression)_
    - :1172 `toContainText` expected `'✓ ACCEPTED'` _(literal)_
- `each refused prover is rejected for the reason the numbers show` — e2e/claims.spec.ts:1175
    - :1181 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :1182 `toHaveText` expected `'✗ REJECTED — round 1: s1(0) + s1(1) = 12 but the verifier expected 13 (the claimed sum).'` _(literal)_
    - :1183 `toBe` expected `1` _(literal)_
    - :1184 `toContainText` expected `'never drawn'` _(literal)_
    - :1188 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :1190 `toHaveLength` expected `3` _(literal)_
    - :1191 `toBe` expected `true` _(expression)_
    - :1195 `toBe` expected `evaluated` _(expression)_
    - :1196 `toHaveText` expected `'✗ REJECTED — final check: s3(r3) = ${lastValue} but the direct evaluation g(r) = ${evaluated}.'` _(expression)_
    - :1197 `toBe` expected `evaluated` _(expression)_
    - :1201 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :1203 `toHaveLength` expected `2` _(literal)_
    - :1206 `toBe` expected `(expectedAtRound2 + 2n) % p` _(expression)_
    - :1207 `toHaveText` expected `'✗ REJECTED — round 2: s2(0) + s2(1) = ${partial[1].sumAt01} but the verifier expected ${expectedAtRound2} (s1(r1)).'` _(expression)_
    - :1211 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :1212 `toHaveText` expected `'✗ REJECTED — round 2: the message has degree 3 but the degree bound for X2 is 1.'` _(literal)_
    - :1214 `toHaveLength` expected `4` _(literal)_
    - :1215 `toBe` expected `horner(overDegree[0].polynomial, overDegree[0].challenge!, p)` _(expression)_
- `transcript replay accepts the recorded run and fails closed on every damaged variant` — e2e/claims.spec.ts:1218
    - :1219 `toBeVisible` expected _no expected value_ _(none)_
    - :1220 `toHaveText` expected `'Delete a message but retain its challenge'` _(literal)_
    - :1222 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1224 `toBe` expected `'sum-check'` _(literal)_
    - :1225 `toHaveLength` expected `3` _(literal)_
    - :1226 `toEqual` expected `[1, 2, 3]` _(expression)_
    - :1228 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1229 `toContainText` expected `'3 rounds re-checked'` _(literal)_
    - :1242 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :1243 `toContainText` expected `'✗ REPLAY REFUSED'` _(literal)_
    - :1244 `toContainText` expected `reason` _(expression)_
    - :1250 `toContainText` expected `'malformed transcript: invalid JSON'` _(literal)_
- `the tiny-field census counts match an independent closed form and the printed bound` — e2e/claims.spec.ts:1253
    - :1256 `toHaveAttribute` expected `'data-value', '2,1'` _(expression)_
    - :1257 `toHaveAttribute` expected `'data-value', '4/13'` _(expression)_
    - :1258 `toBeEnabled` expected _no expected value_ _(none)_
    - :1260 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 60_000 }` _(expression)_
    - :1264 `toBe` expected `37` _(literal)_
    - :1265 `toBe` expected `52` _(literal)_
    - :1266 `toBe` expected `total` _(expression)_
    - :1267 `toBe` expected `total` _(expression)_
    - :1268 `toBe` expected `closedForm` _(expression)_
    - :1269 `toBe` expected `total - closedForm` _(expression)_
    - :1270 `toBe` expected `0` _(literal)_
    - :1271 `toBe` expected `0` _(literal)_
    - :1272 `toBe` expected `0` _(literal)_
    - :1273 `toBe` expected `total` _(expression)_
    - :1274 `toContainText` expected `'carried lie ${closedForm} accepted (= ${closedForm}, within the bound's ${boundCount})'` _(expression)_
    - :1275 `toContainText` expected `'degree 12, agrees with the honest s1 on 12 of 13 points'` _(literal)_
    - :1279 `toHaveText` expected `'✗ REJECTED — round 1: the message has degree 12 but the degree bound for X1 is 2.'` _(literal)_
- `the advertised F5 census uses three actual roots and does not mislabel a permitted full-field degree-4 interpolant` — e2e/claims.spec.ts:1282
    - :1284 `toHaveAttribute` expected `'data-value', '3,1,1'` _(expression)_
    - :1286 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 60_000 }` _(expression)_
    - :1287 `toHaveText` expected `'93'` _(literal)_
    - :1288 `toHaveText` expected `'32'` _(literal)_
    - :1289 `toContainText` expected `'constructed root counts are [3, 1, 1]'` _(literal)_
    - :1293 `toHaveAttribute` expected `'data-value', '4'` _(expression)_
    - :1295 `toHaveAttribute` expected `'data-state', 'pass', { timeout: 60_000 }` _(expression)_
    - :1296 `toHaveText` expected `'4'` _(literal)_
    - :1297 `toHaveText` expected `'0'` _(literal)_
    - :1298 `toContainText` expected `'degree 4 is within the public X1 bound 4'` _(literal)_
    - :1299 `toContainText` expected `'not a degree-bound violation'` _(literal)_
    - :1301 `toContainText` expected `'can pass when r1 ≠ 0'` _(literal)_
- `soundness displays state the randomness assumptions and cap vacuous GKR union sums` — e2e/claims.spec.ts:1304
    - :1305 `toHaveAttribute` expected `'data-assumptions', 'seeded'` _(expression)_
    - :1306 `toContainText` expected `'theorem not applicable to predictable seeded challenges'` _(literal)_
    - :1307 `toHaveAttribute` expected `'data-assumptions', 'seeded'` _(expression)_
    - :1308 `toContainText` expected `'probability guarantee does not apply in seeded mode'` _(literal)_
    - :1311 `toHaveAttribute` expected `'data-value', '21/13'` _(expression)_
    - :1312 `toHaveAttribute` expected `'data-probability-bound', '1'` _(expression)_
    - :1313 `toContainText` expected `'probability bound is only ≤ 1 and is vacuous'` _(literal)_
    - :1315 `toHaveAttribute` expected `'data-assumptions', 'fresh'` _(expression)_
    - :1316 `toContainText` expected `'probability bound is only ≤ 1 and is vacuous'` _(literal)_
- `the GKR walk is recomputed by hand: gate values, wiring extensions, line endpoints and the terminal MLE` — e2e/claims.spec.ts:1319
    - :1322 `toEqual` expected `[3n, 2n, 3n, 1n]` _(expression)_
    - :1325 `toHaveText` expected `String(layer1[gate])` _(expression)_
    - :1326 `toHaveText` expected `String(layer0[gate])` _(expression)_
    - :1327 `toHaveText` expected `'add_0 = {(1,2,3)} · mult_0 = {(0,0,1)} · add_1 = {(0,0,1), (2,2,3)} · mult_1 = {(1,1,2), (3,0,3)}'` _(literal)_
    - :1328 `toHaveAttribute` expected `'data-value', '21/${p}'` _(expression)_
    - :1331 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1334 `toEqual` expected `layer0` _(expression)_
    - :1336 `toHaveLength` expected `1` _(literal)_
    - :1338 `toBe` expected `(layer0[0] * ((1n - r0[0] + p) % p) + layer0[1] * r0[0]) % p` _(expression)_
    - :1345 `toEqual` expected `point` _(expression)_
    - :1346 `toBe` expected `claim` _(expression)_
    - :1348 `toHaveLength` expected `4` _(literal)_
    - :1351 `toBe` expected `2` _(literal)_
    - :1352 `expect` expected _no expected value_ _(none)_
    - :1353 `toBe` expected `true` _(expression)_
    - :1354 `toBe` expected `(horner(row.polynomial, 0n, p) + horner(row.polynomial, 1n, p)) % p` _(expression)_
    - :1355 `toBe` expected `expected` _(expression)_
    - :1361 `toEqual` expected `rounds.map((row) => row.challenge!)` _(expression)_
    - :1363 `toBe` expected `'${q.length - 1}/2'` _(expression)_
    - :1364 `expect` expected _no expected value_ _(none)_
    - :1366 `toBe` expected `horner(q, 0n, p)` _(expression)_
    - :1367 `toBe` expected `horner(q, 1n, p)` _(expression)_
    - :1369 `toBe` expected `mle2(tables[layer + 1], bStar, p)` _(expression)_
    - :1370 `toBe` expected `mle2(tables[layer + 1], cStar, p)` _(expression)_
    - :1373 `toBe` expected `wiringTilde('add_${layer}', point, bStar, cStar, p)` _(expression)_
    - :1374 `toBe` expected `wiringTilde('mult_${layer}', point, bStar, cStar, p)` _(expression)_
    - :1376 `toBe` expected `(addTilde * ((q0 + q1) % p) + multTilde * (q0 * q1 % p)) % p` _(expression)_
    - :1377 `toBe` expected `expected` _(expression)_
    - :1378 `toBe` expected `expected` _(expression)_
    - :1379 `toBe` expected `'true'` _(literal)_
    - :1383 `toEqual` expected `bStar.map((value, index) => (value + rStar * ((cStar[index] - value + p) % p)) % p)` _(expression)_
    - :1384 `toBe` expected `horner(q, rStar, p)` _(expression)_
    - :1385 `toBe` expected `mle2(tables[layer + 1], nextPoint, p)` _(expression)_
    - :1386 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
    - :1391 `toEqual` expected `point` _(expression)_
    - :1392 `toBe` expected `claim` _(expression)_
    - :1393 `toBe` expected `mle2(inputs, point, p)` _(expression)_
    - :1394 `toBe` expected `claim` _(expression)_
    - :1395 `toBe` expected `'true'` _(literal)_
    - :1396 `toContainText` expected `'✓ ACCEPTED — terminal check'` _(literal)_
    - :1397 `toContainText` expected `'Not executed: the log-space-uniformity machinery, the sublinear verifier, Fiat–Shamir, or any general theorem'` _(literal)_
- `the named seeded GKR run rejects each cheating strategy at the stage the verdict names` — e2e/claims.spec.ts:1400
    - :1412 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :1414 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :1416 `toMatch` expected `pattern` _(expression)_
    - :1422 `toEqual` expected `[30n, 7n]` _(expression)_
    - :1423 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
    - :1428 `toBe` expected `mle2([3n, 2n, 3n, 1n], bigList(terminal[0]), p)` _(expression)_
    - :1429 `toBe` expected `BigInt(terminal[1])` _(expression)_
    - :1430 `toBe` expected `'false'` _(literal)_
    - :1432 `toContainText` expected `'survives only if r0 hits'` _(literal)_
    - :1434 `toContainText` expected `'If r* is 0 or 1'` _(literal)_
    - :1436 `toContainText` expected `'a sampled root event can hide the changed gate and accept'` _(literal)_
    - :1438 `toContainText` expected `'a root event can make them equal and accept'` _(literal)_
- `zero line polynomials are displayed with degree minus infinity, not their padded array length` — e2e/claims.spec.ts:1441
    - :1445 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1448 `toContainText` expected `'−∞ (zero polynomial)'` _(literal)_
- `changing the field, the randomness or the inputs retires every stale result` — e2e/claims.spec.ts:1452
    - :1456 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1457 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1458 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1461 `toHaveText` expected `'101'` _(literal)_
    - :1462 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :1463 `toHaveCount` expected `0` _(literal)_
    - :1464 `toHaveValue` expected `''` _(literal)_
    - :1465 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :1466 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :1467 `toHaveCount` expected `0` _(literal)_
    - :1468 `toContainText` expected `'the previous transcript was retired'` _(literal)_
    - :1471 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1473 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :1474 `toContainText` expected `'fresh verifier randomness'` _(literal)_
    - :1477 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1480 `toHaveAttribute` expected `'data-state', 'pending'` _(expression)_
    - :1481 `toHaveText` expected `'8'` _(literal)_
    - :1484 `toContainText` expected `'Circuit inputs must be non-negative integers'` _(literal)_
    - :1485 `toHaveText` expected `'8'` _(literal)_
- `an invalid polynomial cannot leave a newly selected field paired with old visible evidence` — e2e/claims.spec.ts:1488
    - :1490 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1495 `toContainText` expected `'Polynomial not applied'` _(literal)_
    - :1498 `toContainText` expected `'The previous field and statement stay in force'` _(literal)_
    - :1499 `toHaveValue` expected `oldField` _(expression)_
    - :1500 `toHaveText` expected `oldField` _(expression)_
    - :1501 `toHaveText` expected `oldSum` _(expression)_
    - :1502 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
- `values from outside the source render as text` — e2e/claims.spec.ts:1510
- `a seed in the URL cannot inject markup into the commit panel` — e2e/claims.spec.ts:1513
    - :1518 `toContainText` expected `'Both commitments published'` _(literal)_
    - :1521 `toContainText` expected `'Seeded run: ${PAYLOAD}'` _(expression)_
    - :1522 `toHaveCount` expected `0` _(literal)_
    - :1523 `toHaveCount` expected `0` _(literal)_
    - :1524 `toHaveTitle` expected `'xss'` _(literal)_
- `a pasted transcript cannot inject markup into the comparison` — e2e/claims.spec.ts:1527
    - :1538 `toContainText` expected `'Protocol:'` _(literal)_
    - :1541 `toBeVisible` expected _no expected value_ _(none)_
    - :1542 `toHaveCount` expected `0` _(literal)_
    - :1543 `toHaveCount` expected `0` _(literal)_
    - :1544 `toContainText` expected `'img src=x onerror='` _(literal)_
    - :1545 `toHaveTitle` expected `'xss'` _(literal)_

**Mutation records** (7 file(s)):

- `e2e/sigma-mutations.spec.ts` (2875 bytes)
- `e2e/sumcheck-mutations.spec.ts` (7403 bytes)
- `mutation-evidence-challenge.json` (14696 bytes)
- `scripts/challenge-mutations.mjs` (9925 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation-report.mjs` (3664 bytes)
- `scripts/mutations.mjs` (9759 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24877 bytes):

```markdown
## What It Is

ZK Proof Lab is an interactive educational demo for zero-knowledge proof workflows. Six of the eight exhibits use cryptographically real primitives in the browser: the `Graph 3-Coloring ZKP` commits every region with real Web Crypto SHA-256; `Schnorr Identification`, `Fiat-Shamir`, and `Beyond Schnorr` run exact modular arithmetic; `Hash Commit-Reveal` uses real SHA-256 commitments; and `Sum-Check and GKR` executes the sum-check interactive proof and a bounded GKR layer walk in exact prime-field arithmetic. `Beyond Schnorr` adds Okamoto representation proofs in the RFC 3526 2048-bit group and GQ RSA-root proofs over fresh 2048-bit WebCrypto moduli, alongside a clearly labelled p = 47 exhaustive model. `Sum-Check and GKR` is an interactive-proof and verifiable-computation lesson, not a zero-knowledge one: it says so on the page, and it is not a SNARK. The remaining two exhibits (`Ali Baba Cave`, `zk-SNARK intuition`) are clearly-labelled conceptual models. The lab addresses proving knowledge or correctness without disclosing the secret witness. It is teaching code, not an audited or constant-time cryptographic library.

The zero-knowledge property itself is exhibited rather than asserted. The Graph 3-Coloring page carries an **extractor bench** that lets you attack the hiding claim and watch what the attack actually returns. Attack 1 is a bounded brute-force preimage search that hashes ~200,000 candidate `(colour, nonce)` openings with real Web Crypto SHA-256 against the digests the page just published; it recovers nothing, and reports the fraction of the keyspace that budget covered (~2e-34) alongside the average cost of a real break (~5e38 hashes), so the failure reads as a measurement of scale rather than a claim. The identical attacker function is then re-run against the same colours committed under a deliberately weakened 8-bit nonce, where it recovers every opening in 768 hashes — the only variable is the nonce space. Attack 2 is the extractor a verifier could run offline: given only the challenged edges and the opened colour pairs, it enumerates all 3^5 = 243 colourings and keeps every one no round rules out. Because the palette is re-permuted each round, the candidate set converges on the 18 proper colourings of this graph — which is exactly the statement being proved — and never on a single one, while folding in the broken commitments from Attack 1 collapses it to 6.

The lobby ends with a Python Challenge: you write a prover that has no secret and still gets past the lab's own Okamoto verifier from Exhibit 07, first by using two answers to one commitment, then by guessing one-bit challenges, and you measure how often it works.

There are no published known-answer vectors for the interactive Okamoto or GQ protocols. Their tests instead pin the exact RFC 3526 group-14 prime, independently establish that p and q = (p − 1)/2 are prime, recompute the deterministic h derivation, and verify every protocol and extraction equation with independent arithmetic.
```

Full README: https://github.com/systemslibrarian/crypto-lab-zk-proof-lab/blob/HEAD/README.md

---

## STARK Tower

- **slug**: `crypto-lab-stark-tower`
- **repo**: https://github.com/systemslibrarian/crypto-lab-stark-tower
- **live**: https://systemslibrarian.github.io/crypto-lab-stark-tower/
- **commit_sha**: `f825c5b36ba55b852aa4d780bbf1b8bb5d7e4380` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: var(--acc2)
- **MISSING FIELDS**: verification

**Name (H1)**: STARK Tower  — _read from index.html_

**Subtitle**: zk-STARK · AIR + FRI · Post-Quantum  — _read from index.html_

**Description**: Run a real (if small) STARK in your browser — build a trace polynomial and AIR constraints, commit with a SHA-256 Merkle tree, and inspect every check that accepts the honest proof and rejects the supplied tampered fixture.  — _read from index.html_

**Why it matters**: STARKs need no trusted setup. Their commitments are hash based, while FRI contributes information-theoretic proximity errors and the non-interactive Fiat-Shamir/BCS step is analyzed in a random-oracle model. Their post-quantum security is therefore conjectured  — _read from index.html_

**Card copy**: Run a toy STARK prover and verifier, then use a ledger that sorts each security figure into exact, conditional, heuristic or measured, and lists the pieces of a full soundness proof that are still missing. Includes December 2026 context for the BN254-based comparison; the toy verifier does not certify a production proof system.

**Chips**: zk-STARK · AIR Constraints · FRI · Soundness Ledger

**Implements**: Fiat-Shamir `src/stark.ts:421`, FRI `src/stark.ts:754`, Merkle tree `src/merkle.ts:72`, SHA-256 `src/merkle.ts:55`, STARK `src/stark.ts:189`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: NTT `src/field.ts:6`, Pairing `src/merkle.ts:3`, Reed-Solomon `src/soundness.ts:7`

**References**: BLAKE3, Bulletproofs, Groth16, NTT, PLONK, Pairing, Schnorr, Shor's algorithm

**Standards body**: NIST

**Implementation**: local TypeScript finite-field, Merkle, FRI and STARK teaching implementation / WebCrypto SHA-256

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_12` — first seen README.md:196 (2×)
- `10.1007/3-540-48184-2_32` — first seen README.md:195 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:199 (2×)
- `10.4230/LIPIcs.ICALP.2018.14` — first seen README.md:193 (2×)
- `10.4230/LIPIcs.ITCS.2020.5` — first seen README.md:194 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:192 (2×)
- `10.62056/akdkmpxqi` — first seen README.md:198 (2×)
- `CRYPTO ’86` — first seen README.md:196 (2×)
- `CRYPTO ’87` — first seen README.md:195 (2×)
- `doi.org/10.1007/3-540-47721-7_12` — first seen README.md:196 (2×)
- `doi.org/10.1007/3-540-48184-2_32` — first seen README.md:195 (2×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:199 (2×)
- `doi.org/10.4230/LIPIcs.ICALP.2018.14` — first seen README.md:193 (4×)
- `doi.org/10.4230/LIPIcs.ITCS.2020.5` — first seen README.md:130 (4×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:192 (2×)
- `doi.org/10.62056/akdkmpxqi` — first seen README.md:198 (2×)
- `ePrint 2025/1993` — first seen README.md:60 (14×)
- `ePrint 2025/2197` — first seen README.md:133 (2×)
- `ePrint 2026/1367` — first seen README.md:132 (3×)
- `eprint.iacr.org/2018/046` — first seen index.html:172 (1×)
- `eprint.iacr.org/2025/1993` — first seen README.md:60 (3×)
- `eprint.iacr.org/2025/2197` — first seen README.md:133 (2×)
- `eprint.iacr.org/2026/1367` — first seen README.md:132 (2×)
- `FIPS 180-4` — first seen README.md:192 (2×)

**README — What Can Go Wrong**:

```text
- **Comparing costs** — the table’s sizes and verification times are illustrative. A Groth16 proof contains three group elements, with byte counts determined by the curve and encoding. RISC Zero distinguishes [several receipt formats](https://dev.risczero.com/proof-system/), so a receipt type is part of any meaningful size comparison.
- **Query arithmetic is not protocol soundness** — at rate `ρ=1/8` and eight queries, `−log₂(ρ⁸)=24` is exact arithmetic for a capacity-level sampling model. It is displayed as a **heuristic query term**, never as FRI or STARK security. The unique-decoding-radius query-only reference is about 6.64 bits only when both the actual distance and `θ` reach `(1−ρ)/2`. If the actual distance is at least the Johnson radius and `θ` approaches `1−√ρ` from below, the query-only value approaches 12 bits as a strict limit. Neither includes fold-round MCA errors or surrounding protocol terms.
- **The complete bounds are not established here** — applying the Garreta–Mohnblatt–Wagner FRI soundness theorem ([ePrint 2025/1993](https://eprint.iacr.org/2025/1993)) requires the actual initial-word distance `δ`, a tradeoff `θ`, and every fold's MCA error. An end-to-end non-interactive STARK analysis must additionally justify AIR/composition algebraic errors, Merkle/hash binding and Fiat-Shamir/BCS loss. The executable ledger leaves both results `NOT ESTABLISHED` rather than treating missing terms as zero.
- **Field choice matters** — this exhibit’s multiplicative-domain FRI uses a large power-of-two subgroup of the base field. Circle STARKs use a different domain construction.
- **Toy simplifications** — short traces and Lagrange interpolation (instead of NTT) keep the demo legible but are not how a production STARK scales; the ZK property here is shown empirically, not via a full simulator proof.
```

**Claims tested** (e2e/claims.spec.ts, 29 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:35
    - :35 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:47
    - :47 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:110
    - :110 `toHaveText` expected `'Folding…', { timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:113
    - :113 `toContainText` expected `/FINAL-CODE MEMBERSHIP/, { timeout: 30_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:114
    - :114 `toHaveText` expected `'Folding…'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:120
    - :120 `toBeVisible` expected _no expected value_ _(none)_
- `AIR: the rendered trace is the Fibonacci sequence, and its residuals are recomputed from it` — e2e/claims.spec.ts:125
    - :129 `toHaveLength` expected `Number(n)` _(expression)_
    - :130 `toEqual` expected `fibTrace(Number(n))` _(expression)_
    - :131 `toBe` expected `'boundary'` _(literal)_
    - :132 `toBe` expected `'boundary'` _(literal)_
    - :133 `toBe` expected `true` _(expression)_
    - :138 `toHaveLength` expected `Number(n) - 2` _(expression)_
    - :140 `toBe` expected `fmod(rows[r.i + 2].value - rows[r.i + 1].value - rows[r.i].value)` _(expression)_
    - :141 `toBe` expected `0n` _(expression)_
    - :142 `toBe` expected `false` _(expression)_
    - :146 `expect` expected _no expected value_ _(none)_
    - :147 `expect` expected _no expected value_ _(none)_
    - :148 `toHaveClass` expected `/status-ok/` _(regex)_
- `AIR: tampering one row makes exactly the residuals that touch it nonzero` — e2e/claims.spec.ts:152
    - :161 `toEqual` expected `[row]` _(expression)_
    - :162 `toBe` expected `fmod(honest[row] + 1n)` _(expression)_
    - :163 `toBe` expected `honest[r.i]` _(expression)_
    - :170 `toEqual` expected `expectViolated` _(expression)_
    - :171 `expect` expected _no expected value_ _(none)_
    - :173 `toBe` expected `fmod(rows[r.i + 2].value - rows[r.i + 1].value - rows[r.i].value)` _(expression)_
    - :174 `toBe` expected `r.value !== 0n` _(expression)_
    - :177 `toHaveClass` expected `/status-bad/` _(regex)_
    - :178 `toContainText` expected `'VIOLATED'` _(literal)_
    - :182 `toHaveClass` expected `/status-ok/` _(regex)_
    - :183 `toBe` expected `true` _(expression)_
- `quotient: the honest trace divides cleanly and Q has the degree the flow claims` — e2e/claims.spec.ts:201
    - :211 `expect` expected _no expected value_ _(none)_
    - :215 `toBe` expected `size - 2` _(expression)_
    - :216 `toBe` expected `size - 2` _(expression)_
    - :217 `toBe` expected `degC` _(expression)_
    - :218 `toBe` expected `degC - degZ` _(expression)_
    - :219 `toBe` expected `degQ` _(expression)_
    - :222 `toBe` expected `size - 2` _(expression)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :226 `toHaveClass` expected `/status-ok/` _(regex)_
    - :227 `expect` expected _no expected value_ _(none)_
- `quotient: every sampled point satisfies Q(x)*Z(x) = C(x) in the field` — e2e/claims.spec.ts:231
    - :235 `expect` expected _no expected value_ _(none)_
    - :237 `toBe` expected `0n` _(expression)_
    - :238 `toBe` expected `fmod(s.c)` _(expression)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :240 `expect` expected _no expected value_ _(none)_
- `quotient: tampering makes the division dirty and the degree explode` — e2e/claims.spec.ts:245
    - :254 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :259 `toBe` expected `remDeg` _(expression)_
    - :260 `toBe` expected `remDeg` _(expression)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :264 `toBe` expected `degQ` _(expression)_
    - :265 `toBe` expected `degQ` _(expression)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :267 `expect` expected _no expected value_ _(none)_
    - :268 `toHaveClass` expected `/status-bad/` _(regex)_
    - :269 `toContainText` expected `'nonzero remainder'` _(literal)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :274 `toHaveClass` expected `/status-ok/` _(regex)_
- `FRI: the honest fixture reaches the eight-value final code on the printed schedule` — e2e/claims.spec.ts:279
    - :288 `toBe` expected `domain` _(expression)_
    - :290 `toBe` expected `table[r - 1].size / 2` _(expression)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :293 `toBe` expected `8` _(literal)_
    - :294 `toEqual` expected `table.map((_, i) => i)` _(expression)_
    - :296 `expect` expected _no expected value_ _(none)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :299 `expect` expected _no expected value_ _(none)_
    - :300 `toBe` expected `0` _(literal)_
    - :301 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :302 `toContainText` expected `'honest trace'` _(literal)_
    - :308 `toBe` expected `table.length - 1` _(expression)_
    - :309 `toBe` expected `domain` _(expression)_
    - :310 `toBe` expected `domain >> folds` _(expression)_
    - :313 `toBe` expected `queries * pathHashesPerQuery * 32` _(expression)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :318 `toBe` expected `table.reduce((acc, r) => acc + r.size, 0)` _(expression)_
- `FRI: the fixed tampered trace fails final-code membership, and the diagram marks it` — e2e/claims.spec.ts:322
    - :327 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :329 `toHaveClass` expected `/verdict-bad/` _(regex)_
    - :330 `toContainText` expected `'TAMPERED trace'` _(literal)_
    - :331 `toContainText` expected `'Exhibit 02'` _(literal)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :338 `toBe` expected `last.size` _(expression)_
    - :342 `expect` expected _no expected value_ _(none)_
- `FRI: the abstract-polynomial source accepts low degree and rejects an injected term` — e2e/claims.spec.ts:345
    - :347 `toBeVisible` expected _no expected value_ _(none)_
    - :348 `toBeHidden` expected _no expected value_ _(none)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :356 `toBe` expected `Number(degree)` _(expression)_
    - :357 `toBe` expected `0` _(literal)_
    - :362 `expect` expected _no expected value_ _(none)_
    - :363 `toContainText` expected `'deliberately high-degree fixture'` _(literal)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :368 `toBeVisible` expected _no expected value_ _(none)_
    - :369 `expect` expected _no expected value_ _(none)_
- `FRI: a superseded fold cannot repaint evidence for older controls` — e2e/claims.spec.ts:372
    - :373 `toHaveText` expected `'Folding…', { timeout: 30_000 }` _(expression)_
    - :381 `toContainText` expected `'honest trace', { timeout: 30_000 }` _(expression)_
    - :382 `toBe` expected `8 * 8` _(expression)_
    - :384 `toBe` expected `8 * 8` _(expression)_
- `proof size: the illustrative table matches the chart and explains the comparison scope` — e2e/claims.spec.ts:389
    - :393 `expect` expected _no expected value_ _(none)_
    - :394 `toContainText` expected `'Verification time in milliseconds is distinct from on-chain gas'` _(literal)_
    - :395 `toContainText` expected `'Illustrative verify time'` _(literal)_
    - :399 `toBe` expected `128` _(literal)_
    - :400 `toBe` expected `400` _(literal)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :405 `expect` expected _no expected value_ _(none)_
    - :412 `toEqual` expected `rows.map((r) => r[0])` _(expression)_
    - :413 `toEqual` expected `bytes` _(expression)_
- `proof size: the measured UTF-8 JSON size and word estimate describe the same toy proof` — e2e/claims.spec.ts:416
    - :418 `toContainText` expected `'32-byte-word estimate', { timeout: 30_000 }` _(expression)_
    - :421 `toBe` expected `16` _(literal)_
    - :422 `toBe` expected `8` _(literal)_
    - :423 `toBe` expected `8` _(literal)_
    - :426 `toBe` expected `23296` _(literal)_
    - :427 `toBe` expected `39479` _(literal)_
    - :428 `expect` expected _no expected value_ _(none)_
- `query-model calculator: arithmetic, classifications and authentication bytes stay consistent` — e2e/claims.spec.ts:431
    - :437 `toHaveText` expected `String(blowup)` _(expression)_
    - :438 `toHaveText` expected `String(queries)` _(expression)_
    - :441 `toBe` expected `queries * rateLog` _(expression)_
    - :445 `toBeCloseTo` expected `queries * Math.log10(blowup), 1` _(expression)_
    - :453 `toBe` expected `Number(((queries * pathHashesPerQuery * 32) / 1024).toFixed(1))` _(expression)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :458 `toBe` expected `bits` _(expression)_
    - :459 `expect` expected _no expected value_ _(none)_
    - :460 `expect` expected _no expected value_ _(none)_
    - :461 `expect` expected _no expected value_ _(none)_
    - :465 `toHaveLength` expected `5` _(literal)_
    - :466 `toEqual` expected `['Capacity model', '${bits} bits', 'heuristic query arithmetic']` _(expression)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :468 `expect` expected _no expected value_ _(none)_
    - :469 `toBe` expected `'NOT ESTABLISHED'` _(literal)_
    - :470 `toBe` expected `'NOT ESTABLISHED'` _(literal)_
- `query-model calculator: toy parameters keep 24 heuristic and all stronger claims unestablished` — e2e/claims.spec.ts:474
    - :477 `toHaveText` expected `'24'` _(literal)_
    - :478 `toBeCloseTo` expected `Math.log10(8 ** 8), 1` _(expression)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :483 `toBeCloseTo` expected `Math.log10(8 ** 8), 1` _(expression)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :485 `expect` expected _no expected value_ _(none)_
    - :490 `toBe` expected `'24 bits'` _(literal)_
    - :491 `toBeCloseTo` expected `6.64, 2` _(expression)_
    - :492 `toBe` expected `'< 12 bits'` _(literal)_
    - :493 `expect` expected _no expected value_ _(none)_
    - :494 `expect` expected _no expected value_ _(none)_
    - :502 `toContainText` expected `mode === 'corrupt' ? 'TAMPERED' : '32-byte-word estimate is', { timeout: 60_000 }` _(expression)_
    - :509 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
- `prove: the succinctness counters are internally consistent` — e2e/claims.spec.ts:537
    - :541 `toBe` expected `16` _(literal)_
    - :542 `toBe` expected `s.traceLen * 8` _(expression)_
    - :543 `expect` expected _no expected value_ _(none)_
    - :544 `expect` expected _no expected value_ _(none)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :546 `toBe` expected `Math.round((s.unique / s.lde) * 100)` _(expression)_
    - :547 `toBe` expected `8 * Math.log2(s.traceLen) * 2` _(expression)_
    - :551 `toBe` expected `s.unique + s.fri` _(expression)_
    - :552 `toBe` expected `24` _(literal)_
    - :553 `toBe` expected `numAfter(status, '32-byte-word estimate is')` _(expression)_
    - :557 `expect` expected _no expected value_ _(none)_
    - :558 `toBeCloseTo` expected `jsonBytes / proofBytes, 1` _(expression)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :561 `expect` expected _no expected value_ _(none)_
    - :562 `toHaveLength` expected `2` _(literal)_
- `prove: the query inspector index chain is the one the protocol dictates` — e2e/claims.spec.ts:565
    - :573 `expect` expected _no expected value_ _(none)_
    - :574 `expect` expected _no expected value_ _(none)_
    - :579 `toHaveLength` expected `3` _(literal)_
    - :580 `toEqual` expected `[` _(expression)_
    - :584 `toBe` expected `Math.log2(L)` _(expression)_
    - :585 `expect` expected _no expected value_ _(none)_
    - :592 `toHaveLength` expected `Math.log2(s.traceLen)` _(expression)_
    - :596 `toBe` expected `carry % half` _(expression)_
    - :597 `toBe` expected `(carry % half) + half` _(expression)_
    - :600 `expect` expected _no expected value_ _(none)_
- `verify: an honest proof passes every check and is ACCEPTED` — e2e/claims.spec.ts:603
    - :607 `expect` expected _no expected value_ _(none)_
    - :608 `toEqual` expected `[]` _(expression)_
    - :609 `expect` expected _no expected value_ _(none)_
    - :610 `expect` expected _no expected value_ _(none)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :613 `toHaveCount` expected `0` _(literal)_
- `verify: the fixed corrupted fixture fails final-code membership, with no recomputation` — e2e/claims.spec.ts:616
    - :618 `expect` expected _no expected value_ _(none)_
    - :619 `toBe` expected `8` _(literal)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :624 `expect` expected _no expected value_ _(none)_
    - :625 `toHaveClass` expected `/verdict-bad/` _(regex)_
    - :629 `toEqual` expected `['FRI final-code membership (8 evaluations, degree < 1)']` _(expression)_
    - :631 `toBe` expected `true` _(expression)_
    - :632 `toBe` expected `true` _(expression)_
    - :635 `expect` expected _no expected value_ _(none)_
    - :636 `expect` expected _no expected value_ _(none)_
    - :637 `expect` expected _no expected value_ _(none)_
    - :638 `expect` expected _no expected value_ _(none)_
    - :642 `expect` expected _no expected value_ _(none)_
- `verify: zero-knowledge mode masks the trace and the masked proof still verifies` — e2e/claims.spec.ts:645
    - :651 `expect` expected _no expected value_ _(none)_
    - :654 `toBe` expected `plain.traceLen` _(expression)_
    - :655 `expect` expected _no expected value_ _(none)_
    - :656 `toBe` expected `0` _(literal)_
    - :657 `expect` expected _no expected value_ _(none)_
    - :660 `toEqual` expected `[]` _(expression)_
    - :661 `expect` expected _no expected value_ _(none)_
- `verify: pressing Verify with no proof says so instead of claiming anything` — e2e/claims.spec.ts:664
    - :666 `toHaveText` expected `'Generate a proof first.'` _(literal)_
    - :667 `toHaveCount` expected `0` _(literal)_
- `prove: changed inputs retire completed and in-flight proof evidence` — e2e/claims.spec.ts:670
    - :675 `toHaveText` expected `'Inputs changed. Generate a new proof for the current settings.'` _(literal)_
    - :676 `expect` expected _no expected value_ _(none)_
    - :677 `expect` expected _no expected value_ _(none)_
    - :678 `toContainText` expected `'No proof generated for the current settings.'` _(literal)_
    - :680 `toHaveText` expected `'Generate a proof first.'` _(literal)_
    - :691 `toContainText` expected `'Proof generated for n=8', { timeout: 60_000 }` _(expression)_
    - :692 `toBe` expected `8` _(literal)_
    - :694 `toContainText` expected `'Proof generated for n=8'` _(literal)_
    - :695 `toBe` expected `8` _(literal)_
- `zk: the one-opening exhibit counts the distinct draws on screen` — e2e/claims.spec.ts:700
    - :705 `expect` expected _no expected value_ _(none)_
    - :710 `toBe` expected `secret` _(expression)_
    - :713 `expect` expected _no expected value_ _(none)_
    - :714 `toContainText` expected `'unchanged'` _(literal)_
    - :717 `toBe` expected `6` _(literal)_
    - :718 `expect` expected _no expected value_ _(none)_
    - :720 `expect` expected _no expected value_ _(none)_
- `zk: the masking experiment reports its observed matches and histogram gap` — e2e/claims.spec.ts:723
    - :726 `toContainText` expected `'fresh-randomness runs', { timeout: 30_000 }` _(expression)_
    - :732 `toHaveLength` expected `4` _(literal)_
    - :736 `expect` expected _no expected value_ _(none)_
    - :737 `expect` expected _no expected value_ _(none)_
    - :738 `toBe` expected `trials` _(expression)_
    - :741 `expect` expected _no expected value_ _(none)_
    - :742 `expect` expected _no expected value_ _(none)_
    - :743 `toBe` expected `'exact matches with f(x)'` _(literal)_
    - :744 `expect` expected _no expected value_ _(none)_
    - :747 `expect` expected _no expected value_ _(none)_
    - :748 `expect` expected _no expected value_ _(none)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :753 `toBe` expected `16` _(literal)_
    - :754 `toBe` expected `buckets` _(expression)_
    - :755 `toBe` expected `buckets` _(expression)_
- `zk: repeated zero masks produce exact matches and undefined correlation` — e2e/claims.spec.ts:758
    - :773 `toBe` expected `shown[1]` _(expression)_
    - :774 `toContainText` expected `'shown: ${new Set(shown).size}.'` _(expression)_
    - :776 `toContainText` expected `'600 masked openings matched f(x) exactly'` _(literal)_
    - :777 `toHaveText` expected `['1/600', '600', '100.0', 'undefined']` _(expression)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (19578 bytes)
- `scripts/challenge-mutations.mjs` (12632 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutations.mjs` (4595 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 28137 bytes):

```markdown
## What It Is

STARK Tower is an **honest, working** browser demonstration of zk-STARKs (Scalable Transparent ARguments of Knowledge; Ben-Sasson et al., 2018) — the post-quantum alternative to pairing-based SNARKs. STARKs require no trusted setup and scale quasi-linearly. Their commitments rely on hash security, FRI contributes information-theoretic proximity errors, and the non-interactive Fiat-Shamir/BCS step is analyzed in a random-oracle model; their post-quantum security is therefore conjectured, not proved. They express computation as an Arithmetic Intermediate Representation (AIR) of polynomial constraints and use FRI (Fast Reed–Solomon IOP) as a transparent low-degree test. Proof sizes depend on the system, parameters, workload and encoding.

A **Challenge** at the end of the page lets students write the cheating prover themselves in Python: make the toy verifier accept a trace that breaks the AIR, first when the verifier names its positions too early, then when it draws them after the answer, and measure how often that works for 1 to 8 checked positions.

What makes this demo different from a hand-wave: **the verifier rejects the supplied tampered fixtures without re-running the computation.** It checks authenticated openings, composition consistency, membership in the final degree-`<1` code and sampled FRI fold relations. Tampering one trace cell makes the generated constraint quotient fail polynomial division; for the transcript-derived challenges in this run, its eight final evaluations do not agree and verification rejects. A dedicated **quotient exhibit** makes that causal path visible with exact field arithmetic. This is empirical evidence for the generated fixtures, not a universal soundness experiment.
```

Full README: https://github.com/systemslibrarian/crypto-lab-stark-tower/blob/HEAD/README.md

---

## SNARK Arena

- **slug**: `crypto-lab-snark-arena`
- **repo**: https://github.com/systemslibrarian/crypto-lab-snark-arena
- **live**: https://systemslibrarian.github.io/crypto-lab-snark-arena/
- **commit_sha**: `34234ffe29fc5c152be54e1fcb16e51fb76bdece` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: var(--acc2)
- **MISSING FIELDS**: verification

**Name (H1)**: SNARK Arena  — _read from index.html_

**Subtitle**: zk-SNARKs · Groth16 & PLONK  — _read from index.html_

**Description**: Generate and verify a real Groth16 proof, compare PLONK conceptually, and explore trusted-setup assumptions with small-field arithmetic.  — _read from index.html_

**Why it matters**: Proof verification checks a relation under a proof system's assumptions. It does not certify a curve's security or a setup's provenance. This teaching lab uses BN254; the Ethereum Foundation's December 2026 warning applies even without quantum computers.  — _read from index.html_

**Card copy**: Generate and verify real BN254 Groth16 proofs, then compare a deliberately weak XOR relation with an in-circuit bit-constrained repair that rejects the same non-binary assignment. Separate toy-field panels demonstrate powers of tau and an accepted KZG opening forged with retained toxic waste; PLONK remains comparison-only. Includes the December 2026 BN254 warning: a passing verifier does not establish security.

**Chips**: Groth16 · R1CS · Constraint Gap · Trusted Setup · vs. PLONK

**Implements**: Groth16 `src/ui/realproof.ts:92`, KZG commitment `src/crypto/setup.ts:116`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Pairing `src/crypto/setup.ts:3`

**References**: BLS12-381, Bulletproofs, Fiat-Shamir, Halo2, PLONK, Pairing, SHA-256, STARK, Schnorr, Shor's algorithm

**Standards body**: _none_

**Implementation**: snarkjs Groth16 over compiled Circom WASM/BN254; local TypeScript toy-field arithmetic

**Spec citations, exactly as written**:

- `10.1007/978-3-642-17373-8_11` — first seen README.md:192 (2×)
- `10.1007/978-3-662-49896-5_11` — first seen README.md:189 (2×)
- `10.1007/978-3-662-53018-4_20` — first seen README.md:194 (2×)
- `10.1007/s00145-018-9280-5` — first seen README.md:195 (2×)
- `10.1007/s00145-018-9280-5.pdf` — first seen README.md:7 (4×)
- `10.1109/sp.2015.25` — first seen README.md:193 (2×)
- `10.1109/sp63933.2026.00207` — first seen README.md:190 (2×)
- `10.1145/3591282` — first seen README.md:191 (2×)
- `ASIACRYPT 2010` — first seen README.md:192 (2×)
- `CRYPTO 2016` — first seen README.md:7 (6×)
- `doi.org/10.1007/978-3-642-17373-8_11` — first seen README.md:192 (2×)
- `doi.org/10.1007/978-3-662-49896-5_11` — first seen README.md:31 (5×)
- `doi.org/10.1007/978-3-662-53018-4_20` — first seen README.md:194 (2×)
- `doi.org/10.1007/s00145-018-9280-5` — first seen README.md:195 (2×)
- `doi.org/10.1109/sp.2015.25` — first seen README.md:193 (2×)
- `doi.org/10.1109/sp63933.2026.00207` — first seen README.md:190 (2×)
- `doi.org/10.1145/3591282` — first seen README.md:191 (2×)
- `draft-irtf-cfrg-pairing-friendly-curves-16` — first seen README.md:5 (4×)
- `ePrint 2019/953` — first seen index.html:388 (1×)
- `ePrint 2023/1161` — first seen README.md:171 (1×)
- `ePrint 2025/2120` — first seen README.md:157 (3×)
- `eprint.iacr.org/2016/260` — first seen index.html:627 (1×)
- `eprint.iacr.org/2019/953` — first seen index.html:628 (1×)
- `eprint.iacr.org/2023/1161` — first seen README.md:171 (2×)
- `eprint.iacr.org/2025/2120` — first seen README.md:157 (4×)
- `EUROCRYPT 2016` — first seen README.md:31 (5×)

**README — What Can Go Wrong**:

```text
- **Private input is not necessarily confidential.** The live proof panel publishes `out = x³ + x + 5`. All 21 slider values 0–20 have distinct outputs below field wraparound, so among slider values `out=35` identifies `x=3` without inspecting the proof. The slider is an input control. The circuit checks the equation over the BN254 scalar field and places no range constraint on `x`. For example, `out=5` corresponds to `x=0` in the slider, and also to the two field roots of `x²=-1` because the scalar modulus is 1 modulo 4. The toy playground likewise has only `x=3` in its 0–9 slider range, while its full field still has the documented three roots. This example teaches proof mechanics, not witness confidentiality; zero knowledge cannot undo information already implied by public inputs. This is separate from the unverified setup provenance described below.

- **Trusted-setup toxic waste** — soundness depends on protecting the setup secrets required by the specific construction. The small-field exhibit illustrates KZG opening verification. The browser's separate Groth16 example relies on its per-circuit setup material and its own assumptions.
- **Single-party setup** — trust rests entirely on that participant's honest generation and secret destruction. A multiparty setup distributes that trust. The one-honest-contributor assumption requires a verified update chain and an honest contribution whose secret was erased in each required phase. Participant counts and simulation controls provide no erasure evidence. The 17-element teaching group shows the arithmetic and displays the secret. Production requires groups where the discrete logarithm is assumed to be infeasible.
- **Not post-quantum** — the Groth16 and original KZG-based PLONK constructions covered here rest on pairing-based assumptions. A different PLONK-style backend can change the assumptions.
- **Under-constrained relations** — proof validity establishes only the relation actually encoded. The constraint-gap case study makes this concrete: a weak relation accepts a genuine, unmodified Groth16 proof for public inputs `(2,2)` and output `−4 mod r`, even though the intended Boolean-XOR computation rejects non-bits. The repair is `a(a−1)=0` and `b(b−1)=0` inside the circuit, followed by circuit-specific artifact regeneration; a browser input check is not a proof-relation repair.
- **Toy-field intuition** — the R1CS circuit playground uses `F₈₁₉₁` (2¹³ − 1), while the powers-of-tau ceremony and KZG-forgery exhibits use `F₁₇`. Both fields are small enough to verify by hand. Exhibits 02–04 compare fixed-width BN254 layouts. Groth16 uses eight coordinate words (256 bytes). The [snarkjs v0.7.5 PLONK Solidity exporter](https://github.com/iden3/snarkjs/blob/v0.7.5/src/plonk_exportsoliditycalldata.js) writes 18 coordinate words and six evaluations (768 proof bytes), with public inputs supplied separately. The displayed hex is illustrative. Those panels supply no performance measurements. Field size alone does not determine the security level of a pairing-friendly curve.
```

**Claims tested** (e2e/claims.spec.ts, 34 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:95
    - :95 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:102
    - :102 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:109
    - :109 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:146
    - :146 `toBeVisible` expected _no expected value_ _(none)_
- `playground: the default witness vector is the one the circuit actually computes` — e2e/claims.spec.ts:151
    - :153 `toHaveValue` expected `'3'` _(literal)_
    - :154 `toHaveText` expected `'3'` _(literal)_
    - :156 `toEqual` expected `{ '1': 1, x: 3, out: PUBLIC_OUT, v1: w.v1, v2: w.v2 }` _(expression)_
    - :159 `toHaveClass` expected `/pv-ok/` _(regex)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `toBe` expected `PUBLIC_OUT` _(expression)_
    - :163 `toBe` expected `3` _(literal)_
- `playground: every constraint row prints arithmetic that is true in F_8191` — e2e/claims.spec.ts:166
    - :168 `toEqual` expected `['C1', 'C2', 'C3']` _(expression)_
    - :170 `toBe` expected `true` _(expression)_
    - :173 `toBe` expected `c` _(expression)_
- `playground: only the satisfying x is accepted, and rejects quote the value the circuit computed` — e2e/claims.spec.ts:177
    - :183 `toHaveText` expected `String(x)` _(expression)_
    - :187 `toHaveClass` expected `/pv-ok/` _(regex)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :192 `toHaveClass` expected `/pv-bad/` _(regex)_
    - :193 `expect` expected _no expected value_ _(none)_
    - :195 `toBe` expected `witnessFor(x).computedOut` _(expression)_
    - :197 `expect` expected _no expected value_ _(none)_
    - :198 `toBe` expected `PUBLIC_OUT` _(expression)_
    - :200 `toEqual` expected `['C3']` _(expression)_
- `playground: the roots sentence reports the field, not the integers` — e2e/claims.spec.ts:204
    - :206 `expect` expected _no expected value_ _(none)_
    - :209 `toBe` expected `roots.length` _(expression)_
    - :210 `expect` expected _no expected value_ _(none)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :212 `toEqual` expected `[3]` _(expression)_
- `playground: changing v2 fails both affected equations and moves keyboard focus` — e2e/claims.spec.ts:215
    - :217 `expect` expected _no expected value_ _(none)_
    - :220 `toBe` expected `witnessFor(3).v2` _(expression)_
    - :221 `toHaveText` expected `'v2'` _(literal)_
    - :224 `toHaveClass` expected `/pv-bad/` _(regex)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :227 `toBe` expected `cells.v2` _(expression)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :229 `expect` expected _no expected value_ _(none)_
    - :232 `toBe` expected `true` _(expression)_
    - :233 `toBe` expected `false` _(expression)_
    - :234 `toBe` expected `false` _(expression)_
    - :237 `toBe` expected `product` _(expression)_
    - :238 `toBe` expected `claimed` _(expression)_
    - :239 `toBe` expected `cells.v2` _(expression)_
    - :241 `toContainText` expected `'differs from the computed value'` _(literal)_
    - :244 `toEqual` expected `[]` _(expression)_
- `playground: leaving cheat mode restores the valid witness` — e2e/claims.spec.ts:247
    - :249 `toHaveClass` expected `/pv-bad/` _(regex)_
    - :251 `expect` expected _no expected value_ _(none)_
    - :252 `toHaveClass` expected `/pv-ok/` _(regex)_
    - :253 `toBe` expected `witnessFor(3).v2` _(expression)_
    - :254 `toHaveCount` expected `0` _(literal)_
    - :267 `expect` expected _no expected value_ _(none)_
    - :273 `toHaveText` expected `String(x)` _(expression)_
    - :276 `toContainText` expected `'Proof generated in', { timeout: 120_000 }` _(expression)_
- `real proof: the public output the proof commits to is x^3 + x + 5` — e2e/claims.spec.ts:280
    - :281 `toContainText` expected `'fixed public output 35'` _(literal)_
    - :282 `toContainText` expected `'BN254 scalar field'` _(literal)_
    - :286 `toBe` expected `Number(expected)` _(expression)_
    - :287 `toContainText` expected `'Verification pending.'` _(literal)_
    - :288 `toHaveCount` expected `0` _(literal)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
- `real proof: the reported size is counted from the proof object and matches the figure Exhibit 02 quotes` — e2e/claims.spec.ts:294
    - :299 `toBe` expected `bytes` _(expression)_
    - :300 `toBe` expected `8` _(literal)_
    - :301 `toBe` expected `32` _(literal)_
    - :302 `toBe` expected `256` _(literal)_
    - :303 `expect` expected _no expected value_ _(none)_
    - :304 `expect` expected _no expected value_ _(none)_
    - :305 `toContainText` expected _no expected value_ _(none)_
    - :309 `toHaveCount` expected `3` _(literal)_
    - :311 `toHaveCount` expected `2` _(literal)_
    - :315 `expect` expected _no expected value_ _(none)_
- `real proof: groth16.verify returns true for the honest proof` — e2e/claims.spec.ts:318
    - :326 `toContainText` expected `'groth16.verify', { timeout: 60_000 }` _(expression)_
    - :327 `expect` expected _no expected value_ _(none)_
    - :328 `toBeEnabled` expected _no expected value_ _(none)_
    - :331 `expect` expected _no expected value_ _(none)_
    - :332 `toHaveClass` expected `/cb-ok/` _(regex)_
    - :333 `toHaveClass` expected `/pv-ok/` _(regex)_
    - :334 `toBe` expected `trueOut` _(expression)_
    - :335 `expect` expected _no expected value_ _(none)_
- `real proof: a tampered public output is rejected, and the panel states why` — e2e/claims.spec.ts:338
    - :344 `toContainText` expected `'groth16.verify', { timeout: 60_000 }` _(expression)_
    - :347 `expect` expected _no expected value_ _(none)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :349 `toHaveClass` expected `/cb-bad/` _(regex)_
    - :350 `toHaveClass` expected `/pv-bad/` _(regex)_
    - :354 `toBe` expected `trueOut` _(expression)_
    - :355 `toBe` expected `trueOut + 1` _(expression)_
    - :356 `expect` expected _no expected value_ _(none)_
    - :357 `expect` expected _no expected value_ _(none)_
    - :358 `expect` expected _no expected value_ _(none)_
- `real proof: setup trust stays unverified without inferring a leak from published entropy` — e2e/claims.spec.ts:361
    - :363 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
    - :367 `expect` expected _no expected value_ _(none)_
    - :368 `expect` expected _no expected value_ _(none)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :371 `expect` expected _no expected value_ _(none)_
    - :372 `expect` expected _no expected value_ _(none)_
    - :373 `expect` expected _no expected value_ _(none)_
    - :374 `expect` expected _no expected value_ _(none)_
- `constraint-gap lesson exposes its exact paper mapping, adaptation, and circuit repair` — e2e/claims.spec.ts:379
    - :382 `expect` expected _no expected value_ _(none)_
    - :383 `expect` expected _no expected value_ _(none)_
    - :384 `expect` expected _no expected value_ _(none)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :387 `expect` expected _no expected value_ _(none)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :389 `expect` expected _no expected value_ _(none)_
    - :391 `toHaveCount` expected `1` _(literal)_
    - :400 `expect` expected _no expected value_ _(none)_
    - :401 `expect` expected _no expected value_ _(none)_
    - :402 `expect` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :412 `toHaveText` expected `/^(Assumption satisfied|No marked erasure):/, { timeout: 20_000 }` _(expression)_
- `ceremony visualizer: the headline verdict agrees with the participant states it drew` — e2e/claims.spec.ts:416
    - :417 `toContainText` expected `'an honest contribution and secret erasure in each required phase'` _(literal)_
    - :423 `toBe` expected `5` _(literal)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :428 `toBe` expected `deleted` _(expression)_
    - :429 `toBe` expected `5` _(literal)_
    - :430 `expect` expected _no expected value_ _(none)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :433 `toBe` expected `0` _(literal)_
    - :434 `expect` expected _no expected value_ _(none)_
    - :435 `expect` expected _no expected value_ _(none)_
- `ceremony visualizer: both outcomes are reachable, with the draw pinned` — e2e/claims.spec.ts:440
    - :445 `expect` expected _no expected value_ _(none)_
    - :446 `toHaveCount` expected `0` _(literal)_
    - :448 `toBe` expected `powMod(15, 5, SCALAR_R)` _(expression)_
    - :454 `expect` expected _no expected value_ _(none)_
    - :455 `toHaveCount` expected `5` _(literal)_
    - :456 `toEqual` expected `[5, 5]` _(expression)_
    - :469 `toContainText` expected `'Combined secret', { timeout: 20_000 }` _(expression)_
    - :470 `expect` expected _no expected value_ _(none)_
    - :480 `toHaveLength` expected `5` _(literal)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :488 `expect` expected _no expected value_ _(none)_
    - :489 `toEqual` expected `contributions` _(expression)_
    - :490 `toBe` expected `SCALAR_R` _(expression)_
    - :493 `toBe` expected `expectedTau` _(expression)_
    - :496 `toBe` expected `enc(expectedTau)` _(expression)_
    - :497 `toBe` expected `ENC_P` _(expression)_
    - :504 `toEqual` expected `contributions.map((c) => (acc = m(acc * c, SCALAR_R)))` _(expression)_
- `powers-of-tau: the combined secret is the product of the contributions, and g^tau matches` — e2e/claims.spec.ts:508
    - :514 `toHaveClass` expected `/pv-ok/` _(regex)_
    - :515 `expect` expected _no expected value_ _(none)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :517 `expect` expected _no expected value_ _(none)_
    - :519 `expect` expected _no expected value_ _(none)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :521 `toBe` expected `tau` _(expression)_
    - :522 `expect` expected _no expected value_ _(none)_
- `powers-of-tau: no marked erasure fails the simulated assumption and prints the toy total` — e2e/claims.spec.ts:525
    - :533 `toHaveClass` expected `/pv-bad/` _(regex)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :535 `expect` expected _no expected value_ _(none)_
    - :536 `toBe` expected `tau` _(expression)_
    - :537 `toHaveCount` expected `0` _(literal)_
    - :538 `toHaveCount` expected `5` _(literal)_
- `powers-of-tau: one marked erasure satisfies the simulated assumption` — e2e/claims.spec.ts:541
    - :549 `toHaveClass` expected `/pv-ok/` _(regex)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :552 `toHaveCount` expected `1` _(literal)_
- `powers-of-tau: randomized contributions still satisfy the same product identity` — e2e/claims.spec.ts:555
    - :558 `expect` expected _no expected value_ _(none)_
    - :559 `toHaveLength` expected `before.length` _(expression)_
- `powers-of-tau: deletion controls lock while running and edits retire old evidence` — e2e/claims.spec.ts:565
    - :568 `toBeDisabled` expected _no expected value_ _(none)_
    - :569 `toContainText` expected `'Combined secret', { timeout: 20_000 }` _(expression)_
    - :570 `toBeEnabled` expected _no expected value_ _(none)_
    - :573 `expect` expected _no expected value_ _(none)_
    - :574 `expect` expected _no expected value_ _(none)_
    - :575 `toHaveText` expected `[` _(expression)_
    - :591 `expect` expected _no expected value_ _(none)_
- `KZG: the published facts are the real evaluation and the real commitment` — e2e/claims.spec.ts:614
    - :616 `expect` expected _no expected value_ _(none)_
    - :617 `toBe` expected `f.yTrue` _(expression)_
    - :618 `toBe` expected `enc(polyEvalF17(f.poly, f.tau))` _(expression)_
    - :619 `toHaveText` expected `/x/` _(regex)_
- `KZG: an honest opening divides exactly and the verifier equation balances` — e2e/claims.spec.ts:622
    - :626 `toContainText` expected `'Honest opening'` _(literal)_
    - :632 `toBe` expected `0` _(literal)_
    - :633 `toBe` expected `remainder` _(expression)_
    - :638 `toEqual` expected `[qTau, enc(qTau)]` _(expression)_
    - :642 `toBe` expected `rhs` _(expression)_
    - :643 `toEqual` expected `[lhs, rhs]` _(expression)_
    - :645 `toHaveClass` expected `/cb-ok/` _(regex)_
    - :646 `toHaveClass` expected `/pv-ok/` _(regex)_
    - :647 `expect` expected _no expected value_ _(none)_
    - :648 `expect` expected _no expected value_ _(none)_
    - :650 `expect` expected _no expected value_ _(none)_
    - :651 `expect` expected _no expected value_ _(none)_
    - :652 `expect` expected _no expected value_ _(none)_
- `KZG: an honest prover cannot open to a lie — the quotient leaves a remainder` — e2e/claims.spec.ts:655
    - :658 `toContainText` expected `'Honest route'` _(literal)_
    - :662 `toBe` expected `f.yTrue` _(expression)_
    - :663 `toBe` expected `f.yTrue` _(expression)_
    - :668 `toBe` expected `0` _(literal)_
    - :669 `toBe` expected `remainder` _(expression)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :671 `expect` expected _no expected value_ _(none)_
- `KZG: a leaked tau forges an accepted opening, and the panel calls soundness broken` — e2e/claims.spec.ts:674
    - :678 `toContainText` expected `'Attacker route'` _(literal)_
    - :686 `toEqual` expected `[forgedExp, enc(forgedExp)]` _(expression)_
    - :690 `toBe` expected `rhs` _(expression)_
    - :691 `toEqual` expected `[lhs, rhs]` _(expression)_
    - :693 `toHaveClass` expected `/cb-bad/` _(regex)_
    - :694 `toHaveClass` expected `/pv-bad/` _(regex)_
    - :695 `expect` expected _no expected value_ _(none)_
    - :696 `expect` expected _no expected value_ _(none)_
    - :697 `expect` expected _no expected value_ _(none)_
- `quoted proof sizes agree across Exhibits 02, 03, 04 and the comparison table` — e2e/claims.spec.ts:702
    - :709 `toBe` expected `(2 + 4 + 2) * 32` _(expression)_
    - :710 `toBe` expected `(9 * 2 + 6) * 32` _(expression)_
    - :711 `expect` expected _no expected value_ _(none)_
    - :712 `expect` expected _no expected value_ _(none)_
    - :714 `expect` expected _no expected value_ _(none)_
    - :715 `expect` expected _no expected value_ _(none)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :717 `expect` expected _no expected value_ _(none)_
    - :719 `expect` expected _no expected value_ _(none)_
    - :722 `toEqual` expected `[]` _(expression)_
- `the Sapling constraint counts are Zcash's own, and the two places quoting them agree` — e2e/claims.spec.ts:726
    - :736 `expect` expected _no expected value_ _(none)_
    - :739 `toBe` expected `SPEND` _(expression)_
    - :740 `toBe` expected `OUTPUT` _(expression)_
    - :745 `toBe` expected `3` _(literal)_
    - :748 `toBe` expected `SPEND` _(expression)_
- `prepared Powers-of-Tau sizes follow the domain limit in this file series` — e2e/claims.spec.ts:751
    - :756 `expect` expected _no expected value_ _(none)_
    - :757 `expect` expected _no expected value_ _(none)_
    - :758 `toBe` expected `Math.round(ratio)` _(expression)_
    - :759 `toBeCloseTo` expected `small / 1e6, 0` _(expression)_
    - :760 `toBeCloseTo` expected `large / 1e9, 1` _(expression)_
    - :761 `expect` expected _no expected value_ _(none)_
    - :762 `expect` expected _no expected value_ _(none)_
- `the simulated panels declare that they compute nothing, and carry no verify affordance` — e2e/claims.spec.ts:765
    - :768 `expect` expected _no expected value_ _(none)_
    - :769 `expect` expected _no expected value_ _(none)_
    - :772 `toHaveCount` expected `1` _(literal)_
    - :773 `toHaveCount` expected `1` _(literal)_
    - :778 `toBe` expected `await page.locator('#head-groth16').innerText()` _(expression)_
    - :779 `toBe` expected `await page.locator('#head-plonk').innerText()` _(expression)_
    - :780 `toMatch` expected `/^[0-9a-f]{32}\.\.\.[0-9a-f]{32}$/` _(regex)_
    - :781 `toMatch` expected `/^[0-9a-f]{48}\.\.\.[0-9a-f]{48}$/` _(regex)_
    - :782 `expect` expected _no expected value_ _(none)_
- `quiz: the tally counts first-try correctness, and the page marks the right answer` — e2e/claims.spec.ts:787
    - :789 `expect` expected _no expected value_ _(none)_
    - :796 `toBeVisible` expected _no expected value_ _(none)_
    - :798 `toHaveCount` expected `1` _(literal)_
    - :804 `toHaveClass` expected `chosenWasRight ? /qx-ok/ : /qx-bad/` _(expression)_
    - :805 `expect` expected _no expected value_ _(none)_
    - :809 `toBe` expected `q + 1` _(expression)_
    - :810 `toBe` expected `expectedCorrect` _(expression)_
    - :815 `expect` expected _no expected value_ _(none)_
    - :816 `toEqual` expected `[expectedCorrect, total]` _(expression)_
- `quiz: a correct first answer is credited` — e2e/claims.spec.ts:819
    - :823 `expect` expected _no expected value_ _(none)_
    - :827 `toHaveClass` expected `/qx-ok/` _(regex)_
    - :829 `toBe` expected `1` _(literal)_
    - :830 `toBe` expected `1` _(literal)_
- `quiz: an answered question locks, so the tally cannot be inflated by re-clicking` — e2e/claims.spec.ts:833
    - :839 `toBeDisabled` expected _no expected value_ _(none)_
    - :842 `toBe` expected `before` _(expression)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (13237 bytes)
- `scripts/challenge-mutations.mjs` (7983 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutations.mjs` (5077 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 33735 bytes):

```markdown
## BN254 security note

BN254’s 254-bit field does not provide 128-bit security. The draft summarizes an estimate of approximately 100 bits after exTNFS, based on earlier cryptanalysis—not a new break in November 2026. This is an estimated attack cost, not a measured key recovery. The live Groth16 proof still verifies its stated relation; successful verification does not certify the curve’s security. Proof sizes remain 128 bytes compressed and 256 bytes uncompressed. [CFRG Pairing-Friendly Curves, draft-16 §1.3](https://datatracker.ietf.org/doc/html/draft-irtf-cfrg-pairing-friendly-curves-16#section-1.3), dated 16 November 2026, is an active IRTF Internet-Draft, not a final standard. [See the note beside the live proof](https://systemslibrarian.github.io/crypto-lab-snark-arena/#bn254-security).

**Published context:** [Kim–Barbulescu, CRYPTO 2016, §§6–7](https://opencryptology.org/2015/1027.pdf) introduced exTNFS and called for revised pairing key sizes, including Barreto–Naehrig constructions. That paper does not give a BN254-specific numerical estimate. The later [Barbulescu–Duquesne paper, §6.2](https://link.springer.com/content/pdf/10.1007/s00145-018-9280-5.pdf) estimates **99.69 bits for its 256-bit BN example**, summarized as at most 100 bits. The CFRG draft above applies the approximately 100-bit historical estimate to BN254. These are older estimates of attack cost, not a present security guarantee or an explanation of the December advisory.

BLS12-381 is a common alternative in pairing-based systems, including [Ethereum's EIP-2537](https://eips.ethereum.org/EIPS/eip-2537). The shared notice below records what the December sources name.

### Curve status · Dec 2026

Reviewed **12 December 2026**. These entries record policy and advisory status. They do not disclose an attack.

#### OFFICIAL ACTION

- **NSA · 2 December:** National Security Systems must accelerate their move to post-quantum cryptography. The advisory's inventory step flags elliptic curves other than **P-384 and P-521** for ECDH or ECDSA, and separately flags EdDSA and pairing-based cryptography. Those two exceptions apply to that inventory wording; they are not post-quantum protection. **RSA-3072 or P-384** are named as interim classical roots. [NSA press release][nsa] · [advisory, §§1–3][nsa-pdf]
- **Chrome · 3 December, clarified 11 December:** From **15 March 2027**, Chrome intends to reject chains to a **Chrome Root Store** root if **any CA key**, including an intermediate, uses **ECDSA P-256 (secp256r1)**. Affected sites will show a full-page certificate warning. Replacement chains must have no P-256 CA key; CNSA 1.0 compliance is preferred. **Leaf P-256 keys are encouraged to migrate but are not blocked by this rule. Locally trusted private PKIs are excluded.** Chrome recommends hybrid **X25519MLKEM768** and plans Merkle Tree Certificate support in early 2027. It identifies no specific finding behind this policy. [Chrome announcement][chrome] · [Root Program scope][chrome-scope]
- **Ethereum Foundation · 6 December:** “BN254 should now be treated as insecure, including against classical, non-quantum attackers.” The warning publishes no attack, cost, or security level. It states that Ethereum L1 and ordinary wallets are unaffected. [EF warning][ef]

#### REPORTED

The **New York Times** reported on 7 December that an unnamed source described a weakness in a weaker form of elliptic-curve cryptography. The curve was not named. Neither AI lab has confirmed that detail. [Original report][nyt] · [NYT reporting republished by the Inquirer, 8 December][nyt-copy]

#### NOT NAMED

**Anthropic and OpenAI's 5 December joint statement** says tests of unreleased models found weaknesses in some internet cryptography. It names no affected curve or algorithm. **secp256k1 and BLS12-381 are not named as affected curves in that statement or the EF warning.** “Not named” is not a security guarantee. [Joint statement][joint]
```

Full README: https://github.com/systemslibrarian/crypto-lab-snark-arena/blob/HEAD/README.md

---

## Bulletproofs

- **slug**: `crypto-lab-bulletproofs`
- **repo**: https://github.com/systemslibrarian/crypto-lab-bulletproofs
- **live**: https://systemslibrarian.github.io/crypto-lab-bulletproofs/
- **commit_sha**: `39b8a88e71fd43520b318eee6e6451f303c04661` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: #4a9eff
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Bulletproofs  — _read from src/app.ts_

**Subtitle**: Zero-knowledge range proof · no trusted setup · ristretto255  — _read from src/app.ts_

**Description**: Commit a secret value, generate a short range proof that it lies in [0, 2⁶⁴)  — _read from src/app.ts_

**Why it matters**: Confidential transactions and audits need to prove an amount is valid without revealing it. Bulletproofs do this with tiny proofs and no trusted setup, so there is no toxic waste and nothing to trust but the math.  — _read from src/app.ts_

**Card copy**: Prove a hidden number lies in a range without revealing it: Bulletproofs on ristretto255 with 64-bit Pedersen commitments, combined proofs for several values, the inner-product argument, and a tampered proof rejected.

**Chips**: Bulletproofs · ristretto255 · Range Proofs · Inner-Product Argument

**Implements**: Bulletproofs `src/app.ts:760`, EC point arithmetic `src/crypto/ristretto.ts:66`, Fiat-Shamir `src/crypto/transcript.ts:26`, Pedersen commitment `src/app.ts:16`, ristretto255 `src/crypto/ristretto.ts:53`, Schnorr `src/app.ts:764`, SHA-512 `src/crypto/ristretto.ts:55`

**Attacks shown**: Replay attack `src/app.ts:983`

**Comment-only (named in code comments, not executed)**: Hash-to-curve `src/crypto/ristretto.ts:48`

**References**: BLS12-381, Ed25519, Groth16, PLONK, STARK, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-46766-1_9` — first seen README.md:81 (2×)
- `10.1007/978-3-642-34961-4_38` — first seen README.md:82 (2×)
- `10.1007/978-3-662-49896-5_12` — first seen README.md:80 (2×)
- `10.1109/SP.2018.00020` — first seen README.md:79 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:83 (2×)
- `10.17487/RFC9496` — first seen README.md:84 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:85 (2×)
- `ASIACRYPT 2012` — first seen README.md:82 (2×)
- `CRYPTO ’91` — first seen README.md:81 (2×)
- `doi.org/10.1007/3-540-46766-1_9` — first seen README.md:81 (2×)
- `doi.org/10.1007/978-3-642-34961-4_38` — first seen README.md:82 (2×)
- `doi.org/10.1007/978-3-662-49896-5_12` — first seen README.md:80 (2×)
- `doi.org/10.1109/SP.2018.00020` — first seen README.md:79 (2×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:83 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:84 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:85 (2×)
- `EUROCRYPT 2016` — first seen README.md:80 (4×)
- `FIPS 180-4` — first seen README.md:85 (2×)
- `RFC 9380` — first seen src/crypto/ristretto.ts:50 (1×)
- `RFC 9496` — first seen README.md:84 (5×)

**Stated limitations (page)**:

- _(scope-note, src/app.ts)_ Educational demo only. This is a from-scratch TypeScript implementation of Bulletproofs intended for teaching. It has not been audited and must not be used to protect real assets.

**README — What Can Go Wrong**:

```text
- A range proof only proves the committed value lies in range; it says nothing about *which* value or its meaning. Application logic must still bind the commitment to the right amount/account, or a valid proof can authorize the wrong thing.
- For a fixed bit length, verification work grows linearly with the number of values. Aggregated proof size grows logarithmically with the total bit length.
- Fiat-Shamir soundness depends on hashing the full transcript. A challenge not bound to every public input (generators, commitment, prior messages) opens the proof to forgery.
- Implementations are not automatically constant-time; leaking the blinding factor or a scalar through timing can compromise the hiding of the committed value.
- Weak or reused randomness for the blinders breaks the hiding and zero-knowledge properties.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:46
    - :46 `toContainText` expected `'Range proof generated in', {` _(expression)_
- `the bit grid counts the committed value it is drawn from` — e2e/claims.spec.ts:54
    - :59 `toHaveCount` expected `64` _(literal)_
    - :60 `toHaveCount` expected `24` _(literal)_
    - :61 `toContainText` expected `'always'` _(literal)_
    - :62 `toContainText` expected `'[0, 2⁶⁴` _(expression)_
    - :75 `toHaveText` expected `pretty` _(expression)_
    - :76 `toContainText` expected `'Committed value: ${pretty}'` _(expression)_
    - :79 `toBe` expected `'${expected} / 64 set'` _(expression)_
    - :80 `toHaveCount` expected `expected` _(expression)_
    - :81 `toHaveAttribute` expected _no expected value_ _(none)_
- `every surface reports the same measured proof size` — e2e/claims.spec.ts:91
    - :100 `toHaveCount` expected `events` _(expression)_
    - :105 `toBe` expected `statusBytes` _(expression)_
    - :106 `toBe` expected `Math.log2(64)` _(expression)_
    - :115 `toBe` expected `5` _(literal)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :123 `toBe` expected `2 * rounds` _(expression)_
    - :124 `toBe` expected `ipaPoints * POINT` _(expression)_
    - :125 `toBe` expected `2 * SCALAR` _(expression)_
    - :130 `toBe` expected _no expected value_ _(none)_
    - :134 `toBe` expected `2 * 64 * SCALAR` _(expression)_
    - :135 `expect` expected _no expected value_ _(none)_
    - :143 `toBe` expected `rounds` _(expression)_
    - :146 `toBe` expected `'${size}→${size / 2}'` _(expression)_
    - :149 `toBe` expected `1` _(literal)_
    - :154 `toBe` expected `introBytes` _(expression)_
    - :155 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :157 `toBe` expected `POINT` _(expression)_
    - :158 `toHaveText` expected _no expected value_ _(none)_
    - :162 `toContainText` expected `'${introBytes} B'` _(expression)_
- `both verifiers accept and the live equation balances` — e2e/claims.spec.ts:168
    - :170 `toHaveText` expected `'No verification has been run yet.'` _(literal)_
    - :183 `toEqual` expected `['Commit', 'Prove', 'Verify', 'Explore']` _(expression)_
    - :184 `toBe` expected `true` _(expression)_
    - :185 `toBe` expected `false` _(expression)_
    - :186 `toBe` expected `true` _(expression)_
    - :192 `expect` expected _no expected value_ _(none)_
    - :193 `expect` expected _no expected value_ _(none)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :199 `toBe` expected `true` _(expression)_
    - :200 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :203 `toContainText` expected `'✓ reference verifier accepted'` _(literal)_
    - :204 `toHaveClass` expected `/success/` _(regex)_
    - :206 `expect` expected _no expected value_ _(none)_
    - :207 `toContainText` expected `'reference verifier accepted'` _(literal)_
    - :209 `expect` expected _no expected value_ _(none)_
    - :212 `toContainText` expected `'✓ single-MSM verifier accepted'` _(literal)_
    - :213 `toHaveClass` expected `/success/` _(regex)_
    - :216 `toBe` expected `true` _(expression)_
- `the bits-to-inner-product bridge uses the real bits of the committed value` — e2e/claims.spec.ts:222
    - :232 `toBe` expected `8` _(literal)_
    - :235 `toBe` expected _no expected value_ _(none)_
    - :240 `expect` expected _no expected value_ _(none)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :249 `expect` expected _no expected value_ _(none)_
    - :250 `expect` expected _no expected value_ _(none)_
    - :251 `toHaveCount` expected `3` _(literal)_
    - :255 `toEqual` expected `[8, 8, 8]` _(expression)_
- `cheating with ${label} is rejected as a binding failure` — e2e/claims.spec.ts:265
    - :268 `toContainText` expected `'binding', { timeout: 30_000 }` _(expression)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :274 `expect` expected _no expected value_ _(none)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `toBe` expected `v` _(expression)_
    - :283 `toBe` expected `2` _(literal)_
    - :284 `toBe` expected `hexes[1]` _(expression)_
    - :286 `expect` expected _no expected value_ _(none)_
    - :289 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :290 `toContainText` expected `'✓'` _(literal)_
    - :291 `toContainText` expected `'UNEXPECTEDLY'` _(literal)_
    - :292 `expect` expected _no expected value_ _(none)_
    - :297 `expect` expected _no expected value_ _(none)_
    - :298 `expect` expected _no expected value_ _(none)_
    - :299 `toContainText` expected `'verifier rejected'` _(literal)_
- `flipping one bit of t-hat is rejected by both verifiers` — e2e/claims.spec.ts:306
    - :310 `toContainText` expected `'No proof yet.'` _(literal)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `toMatch` expected `/Reference verifier: ✓ rejected/` _(regex)_
    - :317 `toMatch` expected `/Single-MSM verifier: ✓ rejected/` _(regex)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :323 `toContainText` expected `'✓ reference verifier accepted'` _(literal)_
- `replaying a proof against another commitment is rejected` — e2e/claims.spec.ts:329
    - :332 `toContainText` expected `'No proof yet.'` _(literal)_
    - :341 `expect` expected _no expected value_ _(none)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :348 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :350 `expect` expected _no expected value_ _(none)_
    - :351 `toContainText` expected `'Replay attack rejected'` _(literal)_
- `exported proof re-verifies, and corrupted bytes never do` — e2e/claims.spec.ts:357
    - :366 `toContainText` expected `'✓ Verifier accepted'` _(literal)_
    - :370 `toContainText` expected `'Verify the current bytes'` _(literal)_
    - :373 `toContainText` expected `'✓ Verifier accepted'` _(literal)_
    - :403 `toMatch` expected `expected` _(expression)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :412 `toContainText` expected `'✓ Verifier accepted'` _(literal)_
- `the aggregation estimate matches the real aggregated proof it predicts` — e2e/claims.spec.ts:420
    - :432 `toHaveText` expected `String(count)` _(expression)_
    - :441 `toBe` expected `singleBytes * count` _(expression)_
    - :442 `toBe` expected `batched - aggregated` _(expression)_
    - :443 `expect` expected _no expected value_ _(none)_
    - :444 `toBe` expected `64 * count * 64` _(expression)_
    - :453 `toEqual` expected `[batched, aggregated, naive]` _(expression)_
    - :455 `toBe` expected `100` _(literal)_
    - :456 `toBeCloseTo` expected `100 * b.bytes / widest.bytes, 3` _(expression)_
    - :460 `toContainText` expected `'Batch size used:', {` _(expression)_
    - :469 `toBe` expected `count` _(expression)_
    - :470 `toBe` expected `aggregated` _(expression)_
    - :471 `toBe` expected `singleBytes * m` _(expression)_
    - :472 `toBe` expected `runBatched - realBytes` _(expression)_
    - :474 `toMatch` expected `/Reference verifier: [\d.]+ ms — ✓ accepted/` _(regex)_
    - :475 `toMatch` expected `/Single-MSM verifier: [\d.]+ ms — ✓ accepted/` _(regex)_
    - :476 `expect` expected _no expected value_ _(none)_
- `a non-power-of-two batch size snaps down, and the panel describes it correctly` — e2e/claims.spec.ts:483
    - :490 `toContainText` expected `'Batch size used:', {` _(expression)_
    - :496 `toBe` expected `4` _(literal)_
    - :497 `toBe` expected `true` _(expression)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :500 `expect` expected _no expected value_ _(none)_
    - :503 `expect` expected _no expected value_ _(none)_
    - :504 `toContainText` expected `'864 bytes'` _(literal)_
    - :505 `toContainText` expected `'8 padded slots'` _(literal)_
    - :506 `expect` expected _no expected value_ _(none)_
    - :508 `toContainText` expected `'800 bytes'` _(literal)_
    - :509 `toContainText` expected `'verify the new selection'` _(literal)_
    - :510 `toContainText` expected `'True aggregated proof for'` _(literal)_
- `benchmark sizes grow by exactly one IPA round pair per doubling` — e2e/claims.spec.ts:517
    - :528 `toBeVisible` expected `{ timeout: 150_000 }` _(expression)_
    - :529 `toBeEnabled` expected `{ timeout: 150_000 }` _(expression)_
    - :536 `toEqual` expected `[` _(expression)_
    - :546 `toBe` expected `singleBytes` _(expression)_
    - :548 `toBe` expected `size(0)` _(expression)_
    - :550 `toBe` expected `2 * POINT` _(expression)_
    - :551 `toBe` expected `2 * POINT` _(expression)_
    - :552 `toBe` expected `2 * POINT` _(expression)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :555 `toBe` expected `5376` _(literal)_
    - :556 `toBe` expected `864` _(literal)_
    - :560 `expect` expected _no expected value_ _(none)_
- `the same seed reproduces the commitment and the proof bit-for-bit` — e2e/claims.spec.ts:567
    - :570 `toContainText` expected `'crypto.getRandomValues'` _(literal)_
    - :575 `toContainText` expected `'seed = ${seed}'` _(expression)_
    - :586 `toBe` expected `a.commitment` _(expression)_
    - :587 `toBe` expected `a.proof` _(expression)_
    - :590 `toBe` expected `a.commitment` _(expression)_
    - :593 `toContainText` expected `'crypto.getRandomValues'` _(literal)_
    - :595 `toContainText` expected `'Generate a proof first.'` _(literal)_
- `changing the value tears down the stale proof and its exhibits` — e2e/claims.spec.ts:601
    - :605 `toContainText` expected `'✓ reference verifier accepted'` _(literal)_
    - :607 `expect` expected _no expected value_ _(none)_
    - :611 `toHaveText` expected `'No verification has been run yet.'` _(literal)_
    - :612 `toHaveText` expected `'No proof has been generated yet.'` _(literal)_
    - :613 `toContainText` expected `'Generate a proof'` _(literal)_
    - :614 `toContainText` expected `'Generate a proof'` _(literal)_
    - :615 `toContainText` expected `'Generate a proof'` _(literal)_
    - :616 `toHaveCount` expected `0` _(literal)_
    - :619 `toBe` expected `''` _(literal)_
    - :620 `toBe` expected `''` _(literal)_
    - :628 `toBe` expected `false` _(expression)_
    - :629 `toBe` expected `true` _(expression)_
    - :630 `toBe` expected `false` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 11920 bytes):

```markdown
## What It Is

Bulletproofs are short non-interactive zero-knowledge proofs that a committed value lies in a given range, with no trusted setup and proof size logarithmic in the bit length of the range. They reduce to an inner-product argument over ristretto255. The security model is computational under the discrete log assumption; soundness is via Fiat-Shamir in the random oracle model.
```

Full README: https://github.com/systemslibrarian/crypto-lab-bulletproofs/blob/HEAD/README.md

---

## ZK Arena

- **slug**: `crypto-lab-zk-arena`
- **repo**: https://github.com/systemslibrarian/crypto-lab-zk-arena
- **live**: https://systemslibrarian.github.io/crypto-lab-zk-arena/
- **commit_sha**: `bdead8c23c9d8d436be6366a5bcb60108678a4e4` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: #0a6f96
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: zk-Arena  — _read from src/ui.ts_

**Subtitle**: zk-SNARK vs zk-STARK · Schnorr Σ-protocol  — _read from src/ui.ts_

**Description**: Put the two dominant succinct proof families head to head across proof size, trusted setup, post-quantum security, and prover cost, then run a live Schnorr sigma-protocol that shows how zero-knowledge actually works.  — _read from src/ui.ts_

**Why it matters**: SNARKs and STARKs sit behind rollups and private ledgers. Choosing a system means checking its concrete assumptions, curve, setup, and costs. The December 2026 BN254 warning concerns classical attackers too; a family label or a quiz score cannot establish security.  — _read from src/ui.ts_

**Card copy**: Compare zk-SNARK and zk-STARK proof systems side by side: setup, proving overhead, verification cost, and the tradeoffs between Groth16, PLONK and STARKs. Includes the December 2026 BN254 warning and separates a proof-system family from its curve assumptions.

**Chips**: zk-SNARK · zk-STARK compared · Proof Systems · Comparison

**Implements**: Baby-step giant-step `src/pohlig.ts:71`, Fiat-Shamir `src/schnorr.ts:113`, Pohlig–Hellman `src/pohlig.ts:118`, Schnorr `src/ui.ts:1046`, SHA-256 `src/schnorr.ts:121`

**Attacks shown**: Discrete log `src/groups.ts:130`, Factoring `src/ui.ts:758`

**Comment-only (named in code comments, not executed)**: Pedersen commitment `src/trustedsetup.ts:5`, Schnorr identification `src/schnorr.ts:1`, Sigma protocol `src/schnorr.ts:111`

**References**: Bulletproofs, FRI, Groth16, Halo2, Merkle tree, PLONK, Pairing, Pedersen commitment, STARK, Schnorr identification, Shamir secret sharing, Sigma protocol, secp256k1

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_12` — first seen README.md:98 (2×)
- `10.1007/978-3-662-49896-5_11` — first seen README.md:96 (2×)
- `10.1007/BF00196725` — first seen README.md:95 (2×)
- `10.1109/TIT.1978.1055817` — first seen README.md:100 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:99 (2×)
- `CRYPTO ’86` — first seen README.md:98 (2×)
- `doi.org/10.1007/3-540-47721-7_12` — first seen README.md:98 (2×)
- `doi.org/10.1007/978-3-662-49896-5_11` — first seen README.md:96 (2×)
- `doi.org/10.1007/BF00196725` — first seen README.md:95 (2×)
- `doi.org/10.1109/TIT.1978.1055817` — first seen README.md:100 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:99 (2×)
- `ePrint 2016/260` — first seen README.md:63 (1×)
- `ePrint 2017/1066` — first seen src/ui.ts:62 (1×)
- `ePrint 2019/1021` — first seen src/data.ts:95 (1×)
- `ePrint 2023/1503` — first seen src/data.ts:40 (1×)
- `eprint.iacr.org/2016/260` — first seen README.md:63 (1×)
- `eprint.iacr.org/2023/1503` — first seen README.md:167 (3×)
- `EUROCRYPT 2016` — first seen README.md:96 (2×)
- `FIPS 180-4` — first seen README.md:99 (2×)
- `NIST SP 800-57` — first seen src/groups.ts:130 (1×)
- `RFC 3526` — first seen scripts/check-bundle-size.mjs:20 (6×)
- `RFC 7919` — first seen src/groups.ts:91 (1×)
- `RFC 8235` — first seen README.md:69 (1×)
- `rfc8235` — first seen README.md:69 (1×)

**Stated limitations (page)**:

- _(caveat, src/ui.ts)_ Say that precisely. The simulator above picks c itself, so what it establishes is honest-verifier zero knowledge: the transcript leaks nothing to a verifier who draws c at random, as the protocol says to. It does not cover a malicious verifier who chooses c adaptively after seeing t — that needs a stronger argument (rewinding, or a coin-flipping / commit-to-c step), which this exhibit does not show. Fiat–Shamir sidesteps the issue by deriving c from a hash of t, leaving no verifier to misbehave.
- _(caveat, src/ui.ts)_ And zero knowledge is a statement about the transcript, not about the public key. Under the toy parameter set the key itself already gives up about 19 bits of x before the protocol starts — the "Extract the secret" lab at the top of this panel demonstrates exactly that, live. Under the safe parameter set the same lab comes back empty. The transcript argument above is unchanged either way; what changes is whether the public key was leaking to begin with.

**README — What Can Go Wrong**:

```text
- **Treating classical security as settled** — the Ethereum Foundation's 6 December 2026 BN254 warning applies even without quantum computers. Review the concrete curve and current advisory; a SNARK or STARK label, a successful example, or the recommender's score does not supply that review. See the dated notice above.

- **Assuming a trusted setup is harmless** — if the setup ceremony's secret ("toxic waste") is not destroyed, an attacker can forge proofs; this is the central risk many SNARKs carry and STARKs avoid.
- **Deploying a pairing-based SNARK for long-lived security** — elliptic-curve and pairing assumptions fall to a sufficiently large quantum computer, which could then forge proofs. The exposure is to soundness, not secrecy: a system that must still reject false statements once such a machine exists needs another proof system. Proofs already published are not opened by it, because Groth16-style zero-knowledge does not rest on those assumptions: Groth, *On the Size of Pairing-based Non-interactive Arguments*, [ePrint 2016/260](https://eprint.iacr.org/2016/260), Theorem 2, proves **perfect** zero-knowledge, and only knowledge soundness is conditional there (statistical, against generic bilinear-group adversaries). So this is not a harvest-now-decrypt-later risk.
- **Posting large STARK proofs on-chain naively** — proof size drives calldata cost; STARKs are often wrapped in a small SNARK precisely to make on-chain verification cheap.
- **Confusing "transparent" with "zero-knowledge"** — STARK transparency refers to needing no trusted setup; zero-knowledge is a separate, optional property.
- **Treating SNARK or STARK as a complete assumption list** — the acronym does not select one commitment scheme. Groth16 uses pairings, Halo-style SNARKs use IPA commitments under discrete-log assumptions, and Plonky2 is a SNARK built with FRI. Likewise, many IOP-based systems use Fiat–Shamir to remove interaction, while CRS-based Groth16 is non-interactive by construction.
- **Reading one benchmark as universal** — prover and verifier times are highly circuit-dependent; a result on one workload may reverse on another.
- **Running a sigma protocol in a group whose order is not prime** — the two live exhibits do exactly that, deliberately and with the fact stated on the page. They use `g = 5` with exponents mod `p − 1` where `p` is the secp256k1 field prime, and `p − 1 = 2 · 3 · 7 · 13441 · q′` is composite. Pohlig–Hellman then recovers `x` modulo each small factor — about 19 bits — from the public key alone. Prime-order groups are a precondition of the security proof, not a stylistic preference.
- **Confusing a leaky public statement with a leaky proof transcript** — zero knowledge is defined relative to the public statement. The toy public key leaks about 19 bits of its witness, which makes the parameters unacceptable, but the Schnorr transcript can still be honest-verifier zero-knowledge because its simulator receives that same public key and reveals nothing beyond it. [RFC 8235 §2.2](https://www.rfc-editor.org/rfc/rfc8235.html#section-2.2) states the Schnorr honest-verifier property in exactly this “no more than one bit beyond the fact the statement is true” form.
- **Reading zero-knowledge as unconditional** — the simulator argument shown in the Schnorr panel establishes *honest-verifier* zero knowledge. A verifier who picks the challenge adaptively after seeing the commitment is outside what that argument covers.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 19256 bytes):

```markdown
[![Deploy to GitHub Pages](https://github.com/systemslibrarian/crypto-lab-zk-arena/actions/workflows/deploy.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-zk-arena/actions/workflows/deploy.yml)
[![Live demo](https://img.shields.io/badge/live-demo-0a6f96)](https://systemslibrarian.github.io/crypto-lab-zk-arena/)
[![No deps](https://img.shields.io/badge/runtime%20deps-0-c68b1a)](./package.json)
[![Lighthouse: Performance 97](https://img.shields.io/badge/Lighthouse-Performance%2097-1e6f3a)](#audited)
[![Lighthouse: A11y 100](https://img.shields.io/badge/Lighthouse-A11y%20100-1e6f3a)](#audited)
[![Lighthouse: BP 100](https://img.shields.io/badge/Lighthouse-Best%20Practices%20100-1e6f3a)](#audited)
[![Lighthouse: SEO 100](https://img.shields.io/badge/Lighthouse-SEO%20100-1e6f3a)](#audited)
```

Full README: https://github.com/systemslibrarian/crypto-lab-zk-arena/blob/HEAD/README.md

---

## Frozen Heart

- **slug**: `crypto-lab-frozen-heart`
- **repo**: https://github.com/systemslibrarian/crypto-lab-frozen-heart
- **live**: https://systemslibrarian.github.io/crypto-lab-frozen-heart/
- **commit_sha**: `50256bade09b78e68545e73300aa4dff5194e17d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE | ATTACKS  ·  **level**: advanced  ·  **--accent**: #be123c
- **MISSING FIELDS**: verification

**Name (H1)**: Frozen Heart  — _read from src/main.ts_

**Subtitle**: Fiat-Shamir transcript binding in Schnorr proofs  — _read from src/main.ts_

**Description**: Runs a real hand-rolled Schnorr proof over ristretto255, turns it non-interactive with Fiat-Shamir, then lets you drop one value from the challenge hash and forge a proof the real verifier accepts.  — _read from src/main.ts_

**Why it matters**: In 2022, Trail of Bits disclosed soundness flaws in several proof implementations that omitted required inputs from their Fiat-Shamir challenge hashes. The omitted inputs differed by construction.  — _read from src/main.ts_

**Card copy**: Forge a Schnorr zero-knowledge proof the real verifier accepts — because the Fiat-Shamir challenge hash left one transcript field out of its input.

**Chips**: Fiat-Shamir · Schnorr · ristretto255 · NIZK

**Implements**: Fiat-Shamir `src/schnorr/fiatshamir.ts:45`, ristretto255 `src/schnorr/group.ts:77`, Schnorr `src/schnorr/verify.ts:49`, SHA-512 `src/schnorr/group.ts:115`

**Attacks shown**: Discrete log `src/main.ts:258`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/schnorr/group.ts:48`, Schnorr identification `src/schnorr/types.ts:18`, Sigma protocol `src/schnorr/group.ts:9`

**References**: Bulletproofs, EC point arithmetic, Ed25519, EdDSA, FROST, Groth16, PLONK, STARK, Schnorr identification, Shamir secret sharing, Sigma protocol

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-47721-7_12` — first seen README.md:242 (2×)
- `10.1007/978-3-642-34961-4_38` — first seen README.md:245 (2×)
- `10.1007/bf00196725` — first seen README.md:243 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:246 (2×)
- `10.17487/RFC8235` — first seen README.md:244 (2×)
- `10.17487/RFC9496` — first seen README.md:247 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:248 (2×)
- `ASIACRYPT 2012` — first seen README.md:245 (3×)
- `doi.org/10.1007/3-540-47721-7_12` — first seen README.md:242 (2×)
- `doi.org/10.1007/978-3-642-34961-4_38` — first seen README.md:7 (3×)
- `doi.org/10.1007/bf00196725` — first seen README.md:243 (2×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:246 (2×)
- `doi.org/10.17487/RFC8235` — first seen README.md:244 (3×)
- `doi.org/10.17487/RFC9496` — first seen README.md:247 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:248 (2×)
- `FIPS 180-4` — first seen README.md:248 (2×)
- `RFC 8235` — first seen README.md:25 (5×)
- `RFC 9496` — first seen README.md:18 (10×)
- `rfc8235` — first seen README.md:25 (2×)
- `rfc9496` — first seen src/main.ts:1257 (1×)

**README — What Can Go Wrong**:

```text
The lab *is* the "what can go wrong," reproduced honestly:

- **Drop the commitment `R` from the hash → universal forgery.** The challenge is fixed
  before `R` exists, so a forger picks `s` and solves `R = [s]G − [c]pk`, producing a proof
  that verifies for any target key. This is the Frozen Heart pattern.
- **Drop the message `m` → replay.** The tested fixed-target attempt is rejected, but an
  honest proof replays unchanged under a different message.
- **Drop the public key `pk` → unbound statements.** No fixed-target forgery, but a proof
  is not tied to a pre-existing key. The helper computes a witness for its newly selected key.
  A verifying result is about that key and does not establish a pre-existing identity.
- **Precision matters.** A forgery here is authentication-only. Claiming it recovers the
  secret key or breaks discrete log would be false — and the lab is careful never to.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:37
    - :37 `toHaveAttribute` expected `'data-app-ready', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `toHaveText` expected `label` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:53
    - :53 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:58
    - :58 `toBeVisible` expected _no expected value_ _(none)_
- `drop R: the real verifier ACCEPTS the forgery and the security verdict alarms` — e2e/claims.spec.ts:77
    - :80 `toHaveText` expected `'c = H(G, pk, m)'` _(literal)_
    - :86 `toHaveText` expected `/Equation HOLDS/` _(regex)_
    - :87 `toHaveClass` expected `/is-holds/` _(regex)_
    - :88 `toHaveText` expected `/ALARM/` _(regex)_
    - :89 `toHaveClass` expected `/is-alarm/` _(regex)_
    - :91 `toHaveClass` expected `/\balarm\b/` _(regex)_
    - :92 `toHaveClass` expected `/\bgood\b/` _(regex)_
    - :94 `toHaveText` expected _no expected value_ _(none)_
    - :97 `toHaveText` expected _no expected value_ _(none)_
    - :101 `toHaveClass` expected `/alarm/` _(regex)_
    - :102 `toHaveText` expected `'forgeable'` _(literal)_
    - :103 `toHaveText` expected `/solve R = \[s\]G − \[c\]pk/` _(regex)_
- `the forged proof is real algebra against the advertised target key` — e2e/claims.spec.ts:106
    - :111 `toMatch` expected `/^[0-9a-f]{12}$/` _(regex)_
    - :120 `toHaveCount` expected `3` _(literal)_
    - :131 `toBe` expected `true` _(expression)_
    - :140 `toBe` expected `expectedC` _(expression)_
- `forgery under "${label}" is REJECTED, and the page says why` — e2e/claims.spec.ts:155
    - :158 `toHaveText` expected `formula` _(expression)_
    - :162 `toHaveText` expected `/Equation FAILS/` _(regex)_
    - :163 `toHaveClass` expected `/is-fails/` _(regex)_
    - :164 `toHaveText` expected `/HELD/` _(regex)_
    - :165 `toHaveClass` expected `/\bheld\b/` _(regex)_
    - :166 `toHaveText` expected _no expected value_ _(none)_
    - :170 `toHaveText` expected _no expected value_ _(none)_
    - :174 `toHaveCount` expected `0` _(literal)_
    - :175 `toHaveText` expected `'R included'` _(literal)_
- `an honest prover holds under every preset — the forgery is what changes, not the protocol` — e2e/claims.spec.ts:179
    - :187 `toHaveText` expected `/Equation HOLDS/` _(regex)_
    - :188 `toHaveText` expected `/HONEST PROOF ACCEPTED/` _(regex)_
    - :189 `toHaveClass` expected `/\bgood\b/` _(regex)_
- `custom toggles reach the same failure as the preset: unchecking R alone forges` — e2e/claims.spec.ts:193
    - :199 `toHaveText` expected `'c = H(G, pk, m)'` _(literal)_
    - :201 `toHaveText` expected `/ALARM/` _(regex)_
    - :205 `toHaveText` expected `STRONG_FORMULA` _(expression)_
    - :206 `toHaveText` expected `/Run an attempt/` _(regex)_
    - :208 `toHaveText` expected `/HELD/` _(regex)_
- `the empty transcript c = H() is forgeable too, and the derivation names it correctly` — e2e/claims.spec.ts:211
    - :217 `toHaveText` expected `'c = H()'` _(literal)_
    - :219 `toHaveText` expected `/ALARM/` _(regex)_
    - :222 `toHaveText` expected `'c = H()'` _(literal)_
- `the derivation formula tracks the fields actually hashed, not a fixed string` — e2e/claims.spec.ts:225
    - :232 `toHaveText` expected `'c = H(pk, m)'` _(literal)_
    - :234 `toHaveText` expected `'c = H(pk, m)'` _(literal)_
- `editing the message discards the stale result rather than showing it under a new transcript` — e2e/claims.spec.ts:237
    - :243 `toHaveText` expected `/ALARM/` _(regex)_
    - :246 `toHaveText` expected `/Run an attempt/` _(regex)_
    - :247 `toHaveCount` expected `0` _(literal)_
    - :266 `toHaveLength` expected `3` _(literal)_
    - :269 `expect` expected _no expected value_ _(none)_
- `every severity chip is exactly the function of the three readings printed beside it` — e2e/claims.spec.ts:282
    - :287 `toHaveCount` expected `5` _(literal)_
    - :306 `toBe` expected `severityFrom(r)` _(expression)_
    - :307 `toBe` expected `labelFor[r.sev]` _(expression)_
    - :310 `toHaveText` expected _no expected value_ _(none)_
    - :313 `toHaveClass` expected `r.forged ? /is-alarm/ : /is-held/` _(expression)_
    - :317 `toHaveClass` expected `hit ? /is-alarm/ : /is-held/` _(expression)_
    - :323 `toBe` expected `1` _(literal)_
    - :324 `toHaveLength` expected `1` _(literal)_
    - :326 `toHaveText` expected _no expected value_ _(none)_
    - :330 `toEqual` expected `new Set(['sound', 'context-loss', 'unbound', 'fatal'])` _(expression)_
- `the ladder drops each field exactly once — the rungs partition the strong transcript` — e2e/claims.spec.ts:333
    - :339 `toHaveLength` expected `1` _(literal)_
    - :340 `expect` expected _no expected value_ _(none)_
    - :348 `toHaveLength` expected `3` _(literal)_
    - :350 `toHaveLength` expected `1` _(literal)_
    - :354 `toEqual` expected `[...all].sort()` _(expression)_
- `the drop-message rung demonstrates the replay its own chip measured` — e2e/claims.spec.ts:357
    - :361 `toBe` expected `true` _(expression)_
    - :362 `toBe` expected `'context-loss'` _(literal)_
    - :368 `toHaveText` expected `/accepted/` _(regex)_
    - :369 `toHaveClass` expected `/is-holds/` _(regex)_
    - :371 `toHaveText` expected `/pay Mallory 5000/` _(regex)_
    - :372 `toHaveText` expected `/ALSO accepted — replayed/` _(regex)_
    - :373 `toHaveClass` expected `/is-alarm/` _(regex)_
- `the drop-pk rung mints an unbound key+proof yet still cannot forge the victim key` — e2e/claims.spec.ts:376
    - :382 `toBe` expected `true` _(expression)_
    - :383 `toBe` expected `false` _(expression)_
    - :384 `toBe` expected `'unbound'` _(literal)_
    - :389 `toHaveText` expected `/accepted — not bound to any identity/` _(regex)_
    - :390 `toHaveClass` expected `/is-alarm/` _(regex)_
    - :392 `toHaveText` expected `/this fixed-target attempt was rejected/` _(regex)_
    - :393 `toHaveClass` expected `/is-held/` _(regex)_
- `the one-field comparison is measured: strong holds, weak is forged` — e2e/claims.spec.ts:400
    - :403 `toHaveCount` expected `2` _(literal)_
    - :406 `toHaveClass` expected `/good/` _(regex)_
    - :407 `toHaveText` expected `STRONG_FORMULA` _(expression)_
    - :408 `toHaveText` expected `/verifier REJECTS/` _(regex)_
    - :410 `toHaveClass` expected `/is-held/` _(regex)_
    - :413 `toHaveClass` expected `/alarm/` _(regex)_
    - :414 `toHaveText` expected `'c = H(G, pk, m)'` _(literal)_
    - :415 `toHaveText` expected `/verifier ACCEPTS/` _(regex)_
    - :416 `toHaveClass` expected `/is-alarm/` _(regex)_
    - :418 `toHaveText` expected `'− R'` _(literal)_
    - :432 `toBeDisabled` expected _no expected value_ _(none)_
- `stepped ${mode} proof: the verdict matches the two sides the page printed` — e2e/claims.spec.ts:436
    - :443 `toHaveText` expected `/c = H\(domain, G, pk, R, m\)/` _(regex)_
    - :446 `toContainText` expected `'fixed domain tag identifies this proof profile'` _(literal)_
    - :447 `toContainText` expected `'type tag and byte length'` _(literal)_
    - :448 `toContainText` expected `'Every policy also hashes the fixed domain tag first.'` _(literal)_
    - :450 `toHaveAttribute` expected _no expected value_ _(none)_
    - :458 `toHaveLength` expected `2` _(literal)_
    - :459 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :463 `toBe` expected `true` _(expression)_
    - :464 `toHaveText` expected _no expected value_ _(none)_
    - :467 `toHaveClass` expected `identical ? /match/ : /nomatch/` _(expression)_
    - :470 `toHaveText` expected _no expected value_ _(none)_
    - :473 `toHaveText` expected `/HONEST PROOF ACCEPTED/` _(regex)_
    - :474 `toHaveClass` expected `/\bgood\b/` _(regex)_
    - :478 `toEqual` expected `[]` _(expression)_
- `Reset returns the stepper to Ready and clears the verdict` — e2e/claims.spec.ts:483
    - :487 `toHaveCount` expected `1` _(literal)_
    - :489 `toHaveText` expected `'Ready'` _(literal)_
    - :490 `toHaveCount` expected `0` _(literal)_
    - :491 `toBeEnabled` expected _no expected value_ _(none)_
- `the hero CTA drives the whole exploit and lands on ALARM` — e2e/claims.spec.ts:498
    - :503 `toHaveText` expected `/Step 1 of 4/` _(regex)_
    - :504 `toHaveText` expected `/Step 2 of 4/, { timeout: 20_000 }` _(expression)_
    - :506 `toHaveText` expected `/HELD/` _(regex)_
    - :507 `toHaveText` expected `/Step 3 of 4/, { timeout: 20_000 }` _(expression)_
    - :508 `toHaveText` expected `/Step 4 of 4/, { timeout: 20_000 }` _(expression)_
    - :510 `toHaveText` expected `'c = H(G, pk, m)'` _(literal)_
    - :511 `toHaveText` expected `/Equation HOLDS/` _(regex)_
    - :512 `toHaveText` expected `/ALARM/` _(regex)_
- `the transcript policy round-trips through the URL` — e2e/claims.spec.ts:515
    - :520 `toHaveText` expected `'c = H(G, R, m)'` _(literal)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :527 `toHaveAttribute` expected `'data-app-ready', 'true'` _(expression)_
    - :528 `toHaveText` expected `'c = H(G, R, m)'` _(literal)_
    - :529 `toHaveValue` expected `'shared state check'` _(literal)_
    - :530 `toHaveText` expected `'Drop pk'` _(literal)_
- `the page scopes the forgery as authentication-only, not key recovery` — e2e/claims.spec.ts:538
    - :541 `toHaveText` expected `/not.{0,20}recover that key/s` _(regex)_
    - :542 `toHaveText` expected `/not.{0,20}break the discrete-log problem/s` _(regex)_
    - :543 `toHaveText` expected `/authentication forgery, not key recovery/` _(regex)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15322 bytes)
- `scripts/challenge-mutations.mjs` (10159 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19981 bytes):

```markdown
**Fiat-Shamir transcript binding in Schnorr proofs**

This classroom Schnorr verifier over ristretto255 compares the effects of omitting the
prover’s commitment and omitting the public statement from the challenge hash.
[Bernhard, Pereira and Warinschi](https://doi.org/10.1007/978-3-642-34961-4_38) use
“weak Fiat-Shamir” for the variant that retains the commitment and omits the statement.

> **Not production cryptography — a teaching demo.** Everything runs in your browser; keys
> and nonces live only in memory for the session and are never persisted or transmitted.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-frozen-heart/blob/HEAD/README.md

---

## Polynomial Forge

- **slug**: `crypto-lab-polynomial-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-polynomial-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-polynomial-forge/
- **commit_sha**: `e12884a14d8b1e83bf92a4e3e4f64fe300013d95` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE  ·  **level**: advanced  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: Polynomial Forge  — _read from src/ui/intro.ts_

**Subtitle**: KZG · IPA · FRI · BLS12-381  — _read from src/ui/intro.ts_

**Description**: Commits one polynomial three ways, steps the division that makes an opening proof exist, then runs a powers-of-tau ceremony whose transcript verifies perfectly while every contributor keeps their toxic waste.  — _read from src/ui/intro.ts_

**Why it matters**: Polynomial commitments support many proof systems. Their security depends on the chosen curve or hash, protocol assumptions, and setup where required. This lab uses BLS12-381: NOT NAMED in the Ethereum Foundation\  — _read from src/ui/intro.ts_

**Card copy**: Commit to polynomials with KZG, IPA and FRI, and see what missing degree checks and a toxic setup allow. Build two false KZG openings that pass a premature batch challenge, then bind the proofs into the transcript. December 2026 context distinguishes the BN254 warning from BLS12-381, which is NOT NAMED in that warning.

**Chips**: KZG · IPA · FRI · Degree Bound

**Implements**: BLS12-381 `src/crypto/bls.ts:15`, FRI `src/crypto/fri.ts:83`, Hash-to-curve `src/crypto/bls.ts:171`, KZG commitment `src/crypto/compare.ts:108`, Merkle tree `src/crypto/compare.ts:30`, Pairing `src/crypto/bls.ts:83`, SHA-256 `src/crypto/kzg.ts:115`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/crypto/bls.ts:31`, Fiat-Shamir `src/crypto/fr.ts:81`

**References**: BLS signatures, Bulletproofs, EC point arithmetic, Fiat-Shamir, Grover's algorithm, Halo2, NTT, PLONK, Pedersen commitment, Reed-Solomon, STARK, Shor's algorithm

**Standards body**: IETF, NIST

**Implementation**: @noble BLS12-381 group operations and pairings / local KZG, IPA and FRI teaching implementations

**Spec citations, exactly as written**:

- `10.1007/978-3-032-36694-8_24` — first seen README.md:157 (3×)
- `10.1007/978-3-642-17373-8_11` — first seen README.md:392 (2×)
- `10.1109/sp.2015.25` — first seen README.md:393 (2×)
- `10.1109/sp.2018.00020` — first seen README.md:397 (2×)
- `10.1109/sp46215.2023.10179408` — first seen README.md:396 (2×)
- `10.1145/3576915.3623127` — first seen README.md:394 (2×)
- `10.4230/lipics.itcs.2020.5` — first seen README.md:398 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:399 (2×)
- `ASIACRYPT 2010` — first seen README.md:392 (2×)
- `doi.org/10.1007/978-3-032-36694-8_24` — first seen README.md:157 (4×)
- `doi.org/10.1007/978-3-642-17373-8_11` — first seen README.md:392 (3×)
- `doi.org/10.1109/sp.2015.25` — first seen README.md:393 (2×)
- `doi.org/10.1109/sp.2018.00020` — first seen README.md:397 (2×)
- `doi.org/10.1109/sp46215.2023.10179408` — first seen README.md:396 (2×)
- `doi.org/10.1145/3576915.3623127` — first seen README.md:394 (2×)
- `doi.org/10.4230/lipics.itcs.2020.5` — first seen README.md:398 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:399 (2×)
- `ePrint 2024/398` — first seen README.md:158 (4×)
- `ePrint 2026/3230` — first seen README.md:260 (1×)
- `eprint.iacr.org/2024/398` — first seen README.md:158 (3×)
- `EUROCRYPT 2016` — first seen README.md:397 (2×)
- `FIPS 180-4` — first seen README.md:399 (2×)

**README — What Can Go Wrong**:

```text
This is the threat model, and most of it is on the page rather than in this file.

**A ceremony transcript cannot prove erasure (NEG-2).** Every check a powers-of-tau transcript
supports is a statement about published points: that a contribution is well-formed, that the
contributor knew their factor, that the finished SRS is powers of one τ. Erasure is a statement
about a value that is by construction not published, and about an event in the physical world.
Exhibit 4 runs the identical audit over an honest ceremony and a fully dishonest one and the output
is byte-for-byte the same. The mitigation is not a better check — it is more participants, so that
"at least one was honest and careful" becomes a cheap assumption. It is still an assumption about
people.

**Knowing τ destroys binding entirely, for everyone.** With τ known, the verification equation
stops being a test and becomes an equation you can solve: `π = (τ − z)⁻¹ · (C − [y]₁)` satisfies it
for any `y`. Read that right-hand side carefully — it is one subtraction and one scalar
multiplication on points the forger already has. It never extracts `p(τ)` from `C`, so it never
solves a discrete log, so **the forger does not need to know the committed polynomial at all**. A
commitment somebody else made, to data the forger has never seen, can be opened to any value at any
point. Exhibit 4 does exactly that, and `ceremony.test.ts` pins it with a test that forges against a
commitment whose polynomial is generated inside a closure and never handed to the forging code.

**A commitment binds a polynomial, not a statement about it (NEG-1).** Nothing in the KZG
verification equation mentions degree. A verifier that checks only openings has checked that the
committed polynomial passes through the constrained points and nothing else, and
`p(X) + Z(X)·h(X)` passes through exactly the same points for any `h`. Exhibit 5 is that attack.
**It does not break evaluation binding** — the cheating witness is a different polynomial with a
different commitment, and neither commitment opens to two values at one point. What is false is the
protocol's low-degree claim, one layer above. The mitigation is the shifted-commitment check, and
the reason it works is that the cheating prover cannot produce the input — which is exactly why it
has to be run.

**Fiat-Shamir binds only what it absorbs.** Both the IPA and FRI on this page are public-coin
protocols made non-interactive by hashing the transcript. Absorbing too little is the Frozen Heart
class of bug — see [Frozen Heart](https://systemslibrarian.github.io/crypto-lab-frozen-heart/).
`src/crypto/transcript.ts` length-prefixes every item so no two message sequences can collide.

**Structural checks before algebra.** A non-canonical scalar (a 32-byte value at or above `r`) or a
point on the curve but outside the prime-order subgroup that reached a pairing would be checking a
different statement than the one asked. The parser refuses both, and reports `MALFORMED_PROOF`
rather than a false `PAIRING_FAIL`.

**Failure codes.** `PAIRING_FAIL` · `POINT_MISMATCH` · `SETUP_MISMATCH` · `MALFORMED_PROOF` ·
`DEGREE_EXCEEDED`. Every one is reachable from the page, and `e2e/claims.spec.ts` asserts that the
set the page documents is exactly the set it can emit. `DEGREE_UNENFORCED` is deliberately **not**
a failure code: it is a standing banner about the verifier's configuration, because rendering the
omission as a rejection would misrepresent what a real verifier experiences, which is silence.

---
```

**Claims tested** (e2e/claims.spec.ts, 33 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:74
    - :74 `toHaveAttribute` expected `'data-app-ready', 'true'` _(expression)_
- `malformed claims retire the proof and the true-value button repairs an unchanged field element` — e2e/claims.spec.ts:113
    - :119 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :122 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :123 `toBeHidden` expected _no expected value_ _(none)_
    - :124 `toHaveCount` expected `0` _(literal)_
    - :126 `toHaveValue` expected `String(truth)` _(expression)_
    - :127 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :128 `toHaveAttribute` expected `'data-kind', 'idle'` _(expression)_
    - :130 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :134 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :135 `toEqual` expected `[]` _(expression)_
- `coefficients and opening points require whole numbers, and proof results follow the repaired inputs` — e2e/claims.spec.ts:138
    - :148 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :149 `toBeHidden` expected _no expected value_ _(none)_
    - :150 `toBeHidden` expected _no expected value_ _(none)_
    - :154 `toBeHidden` expected _no expected value_ _(none)_
    - :156 `toHaveAttribute` expected `'data-kind', 'idle'` _(expression)_
    - :159 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :160 `toBeHidden` expected _no expected value_ _(none)_
    - :161 `toBeVisible` expected _no expected value_ _(none)_
    - :165 `toHaveValue` expected `String(frEval(original, expected))` _(expression)_
    - :167 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :169 `toEqual` expected `[]` _(expression)_
- `Act 1 — the commitment` — e2e/claims.spec.ts:172
- `the size table is arithmetically consistent with the controls it describes` — e2e/claims.spec.ts:173
    - :183 `expect` expected _no expected value_ _(none)_
    - :188 `toBe` expected `coefCount * 32` _(expression)_
    - :192 `toBe` expected `48` _(literal)_
    - :196 `toBeCloseTo` expected `polyBytes / commitBytes, 1` _(expression)_
    - :201 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :202 `toBe` expected `commitBytes * 2` _(expression)_
    - :204 `toEqual` expected `[]` _(expression)_
- `the commitment tracks the polynomial and is deterministic` — e2e/claims.spec.ts:207
    - :217 `toBe` expected `before` _(expression)_
    - :222 `toBe` expected `before` _(expression)_
    - :223 `toEqual` expected `[]` _(expression)_
- `Act 2 — the headline mechanism` — e2e/claims.spec.ts:227
- `every cell of the division tableau is what an independent division gives` — e2e/claims.spec.ts:228
    - :237 `toBe` expected `c.length` _(expression)_
    - :260 `expect` expected _no expected value_ _(none)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :272 `toBe` expected `6` _(literal)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :274 `expect` expected _no expected value_ _(none)_
    - :295 `toBe` expected `rhs` _(expression)_
    - :298 `toEqual` expected `[]` _(expression)_
- `remainder + claimed y = p(z), by two independent routes` — e2e/claims.spec.ts:301
    - :315 `toBe` expected `frEval(c, z)` _(expression)_
    - :317 `toBe` expected `trueY` _(expression)_
    - :319 `toBe` expected `BigInt(claimed)` _(expression)_
    - :321 `toEqual` expected `[]` _(expression)_
- `the verdict matches whether the value was actually true` — e2e/claims.spec.ts:324
    - :338 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :339 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :341 `toHaveAttribute` expected `'data-kind', 'rejected'` _(expression)_
    - :342 `toContainText` expected `'PAIRING_FAIL'` _(literal)_
    - :345 `toEqual` expected `[]` _(expression)_
- `every failure code is reachable, and the page names the real cause` — e2e/claims.spec.ts:349
- `all five codes are emitted by the paths that should emit them` — e2e/claims.spec.ts:350
    - :356 `toContainText` expected `'PAIRING_FAIL'` _(literal)_
    - :361 `toBe` expected `0n` _(expression)_
    - :362 `expect` expected _no expected value_ _(none)_
    - :367 `toContainText` expected `'POINT_MISMATCH'` _(literal)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :374 `toContainText` expected `'SETUP_MISMATCH'` _(literal)_
    - :378 `toBe` expected `detail['that SRS']` _(expression)_
    - :383 `toContainText` expected `'MALFORMED_PROOF'` _(literal)_
    - :385 `expect` expected _no expected value_ _(none)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :400 `toContainText` expected `'DEGREE_EXCEEDED'` _(literal)_
    - :410 `toEqual` expected `seen` _(expression)_
    - :411 `toBe` expected `5` _(literal)_
    - :413 `toEqual` expected `[]` _(expression)_
- `DEGREE_UNENFORCED is shown as a standing banner and never as a failure` — e2e/claims.spec.ts:416
    - :421 `toBeVisible` expected _no expected value_ _(none)_
    - :424 `toHaveAttribute` expected `'data-kind', 'alarm'` _(expression)_
    - :425 `toContainText` expected `'DEGREE_UNENFORCED'` _(literal)_
    - :427 `toContainText` expected `'no failure code'` _(literal)_
    - :431 `toBeHidden` expected _no expected value_ _(none)_
    - :433 `toContainText` expected `'DEGREE_EXCEEDED'` _(literal)_
    - :434 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :435 `toEqual` expected `[]` _(expression)_
- `NEG-2 — well-formedness is verifiable, erasure is not` — e2e/claims.spec.ts:439
- `the transcript audit of a fully toxic ceremony is identical to an honest one` — e2e/claims.spec.ts:440
    - :446 `toContainText` expected `'TRANSCRIPT VERIFIES'` _(literal)_
    - :451 `toContainText` expected `'TRANSCRIPT VERIFIES'` _(literal)_
    - :459 `toEqual` expected `honest` _(expression)_
    - :460 `toEqual` expected `honestVerdict` _(expression)_
    - :461 `toEqual` expected `[]` _(expression)_
- `the audited check count matches the rows it counts and the roster it audits` — e2e/claims.spec.ts:464
    - :470 `toContainText` expected `'TRANSCRIPT VERIFIES'` _(literal)_
    - :475 `toBe` expected `auditRows.length` _(expression)_
    - :481 `toBe` expected `Number(count) * 6 + 4` _(expression)_
    - :483 `toBe` expected `Number(count)` _(expression)_
    - :485 `toEqual` expected `[]` _(expression)_
- `the recovered trapdoor is the product of the factors the page printed` — e2e/claims.spec.ts:488
    - :506 `toBe` expected `3` _(literal)_
    - :508 `expect` expected _no expected value_ _(none)_
    - :509 `expect` expected _no expected value_ _(none)_
    - :513 `toBe` expected `product` _(expression)_
    - :517 `expect` expected _no expected value_ _(none)_
    - :518 `toEqual` expected `[]` _(expression)_
- `a forged opening is accepted for a value the test knows is false` — e2e/claims.spec.ts:521
    - :535 `toHaveAttribute` expected `'data-kind', 'alarm'` _(expression)_
    - :536 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :540 `toBe` expected `truth` _(expression)_
    - :541 `toBe` expected `lie` _(expression)_
    - :544 `toBe` expected `truth` _(expression)_
    - :547 `toContainText` expected `'TRANSCRIPT VERIFIES'` _(literal)_
    - :555 `toContainText` expected `'Well-formedness is verifiable; erasure is not.'` _(literal)_
    - :556 `toHaveAttribute` expected `'data-kind', 'alarm'` _(expression)_
    - :557 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :558 `toEqual` expected `[]` _(expression)_
- `one erased factor is enough: there is nothing to forge from` — e2e/claims.spec.ts:561
    - :568 `toContainText` expected `'NO TRAPDOOR — THIS FORGERY CANNOT RUN'` _(literal)_
    - :570 `toContainText` expected `'IMPOSSIBLE'` _(literal)_
    - :571 `toContainText` expected `'not a proof that no other attack exists'` _(literal)_
    - :573 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :576 `expect` expected _no expected value_ _(none)_
    - :577 `toEqual` expected `[]` _(expression)_
- `NEG-1 — a commitment binds a polynomial, not a statement about it` — e2e/claims.spec.ts:581
- `every opening of an over-degree witness is accepted, with no code to report` — e2e/claims.spec.ts:582
    - :589 `expect` expected _no expected value_ _(none)_
    - :593 `toBe` expected `row[2]` _(expression)_
    - :594 `expect` expected _no expected value_ _(none)_
    - :596 `toHaveAttribute` expected `'data-kind', 'alarm'` _(expression)_
    - :597 `toContainText` expected `'no failure code'` _(literal)_
    - :598 `toEqual` expected `[]` _(expression)_
- `evaluation binding is intact — and the page checks that rather than claiming it` — e2e/claims.spec.ts:601
    - :617 `expect` expected _no expected value_ _(none)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :623 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :630 `expect` expected _no expected value_ _(none)_
    - :633 `toContainText` expected _no expected value_ _(none)_
    - :640 `toHaveAttribute` expected `'data-kind', 'alarm'` _(expression)_
    - :643 `toContainText` expected `'binds a polynomial, not a statement about it'` _(literal)_
    - :644 `toContainText` expected `'no failure code available'` _(literal)_
    - :645 `toEqual` expected `[]` _(expression)_
- `the two witnesses agree exactly where the protocol looks and nowhere else` — e2e/claims.spec.ts:648
    - :664 `expect` expected _no expected value_ _(none)_
    - :668 `expect` expected _no expected value_ _(none)_
    - :669 `expect` expected _no expected value_ _(none)_
    - :672 `toBe` expected `r[3]` _(expression)_
    - :673 `expect` expected _no expected value_ _(none)_
    - :676 `toBe` expected `r[3]` _(expression)_
    - :677 `expect` expected _no expected value_ _(none)_
    - :686 `expect` expected _no expected value_ _(none)_
    - :687 `toBe` expected `c[2]` _(expression)_
    - :689 `toEqual` expected `[]` _(expression)_
- `Act 6 — the comparison reports what it measured` — e2e/claims.spec.ts:693
- `the size ratios agree with the proof sizes in the table` — e2e/claims.spec.ts:694
    - :697 `toContainText` expected `'ALL THREE VERIFIED'` _(literal)_
    - :710 `expect` expected _no expected value_ _(none)_
    - :711 `expect` expected _no expected value_ _(none)_
    - :712 `expect` expected _no expected value_ _(none)_
    - :714 `expect` expected _no expected value_ _(none)_
    - :715 `expect` expected _no expected value_ _(none)_
    - :722 `toBe` expected `2 * Math.log2(padded) * 48 + 3 * 32` _(expression)_
    - :724 `toBe` expected `2 * 32 + 48` _(expression)_
    - :729 `toBe` expected `'constant'` _(literal)_
    - :730 `toBe` expected `'logarithmic'` _(literal)_
    - :731 `toBe` expected `'polylogarithmic'` _(literal)_
    - :732 `expect` expected _no expected value_ _(none)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :737 `expect` expected _no expected value_ _(none)_
    - :738 `expect` expected _no expected value_ _(none)_
    - :739 `expect` expected _no expected value_ _(none)_
    - :741 `expect` expected _no expected value_ _(none)_
    - :743 `toEqual` expected `[]` _(expression)_
- `the FRI soundness figure follows from the parameters printed beside it` — e2e/claims.spec.ts:746
    - :759 `toBe` expected `Math.round(queries * Math.log2(blowup))` _(expression)_
    - :761 `expect` expected _no expected value_ _(none)_
    - :762 `expect` expected _no expected value_ _(none)_
    - :766 `expect` expected _no expected value_ _(none)_
    - :768 `expect` expected _no expected value_ _(none)_
    - :769 `toEqual` expected `[]` _(expression)_
- `verdicts retire when their inputs move, and only then` — e2e/claims.spec.ts:773
- `changing the polynomial retires a fresh verdict and says why` — e2e/claims.spec.ts:774
    - :777 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :779 `toBeVisible` expected _no expected value_ _(none)_
    - :783 `toHaveAttribute` expected `'data-kind', 'idle'` _(expression)_
    - :784 `toContainText` expected `'RETIRED'` _(literal)_
    - :786 `toContainText` expected `'the polynomial changed'` _(literal)_
    - :789 `toHaveCount` expected `0` _(literal)_
    - :790 `toEqual` expected `[]` _(expression)_
- `re-running the ceremony retires the downstream forgery verdict` — e2e/claims.spec.ts:793
    - :798 `toHaveAttribute` expected `'data-kind', 'alarm'` _(expression)_
    - :801 `toHaveAttribute` expected `'data-kind', 'idle'` _(expression)_
    - :802 `toContainText` expected `'RETIRED'` _(literal)_
    - :803 `toEqual` expected `[]` _(expression)_
- `NO-OP GUARD: re-selecting a value already selected does not retire anything` — e2e/claims.spec.ts:806
    - :811 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :820 `toHaveAttribute` expected `'data-kind', 'ok'` _(expression)_
    - :821 `toContainText` expected `'ACCEPTED'` _(literal)_
    - :826 `toHaveAttribute` expected `'data-kind', 'idle'` _(expression)_
    - :827 `toEqual` expected `[]` _(expression)_
- `nothing hidden is painted, and nothing painted is hidden` — e2e/claims.spec.ts:831
- `the [hidden] cascade trap` — e2e/claims.spec.ts:832
    - :842 `toEqual` expected `[]` _(expression)_
    - :847 `toBeVisible` expected _no expected value_ _(none)_
    - :849 `toBeHidden` expected _no expected value_ _(none)_
    - :851 `toBeVisible` expected _no expected value_ _(none)_
    - :852 `toEqual` expected `[]` _(expression)_
- `the honest-scoping claims the page makes about itself are on the page` — e2e/claims.spec.ts:855
    - :861 `expect` expected _no expected value_ _(none)_
    - :862 `expect` expected _no expected value_ _(none)_
    - :863 `expect` expected _no expected value_ _(none)_
    - :864 `expect` expected _no expected value_ _(none)_
    - :871 `toContainText` expected `'Well-formedness is verifiable; erasure is not.'` _(literal)_
    - :875 `toContainText` expected `'binds a polynomial, not a statement about it'` _(literal)_
    - :876 `toEqual` expected `[]` _(expression)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (15287 bytes)
- `scripts/challenge-mutations.mjs` (9869 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `tools/check-batch-mutations.mjs` (2581 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 31858 bytes):

```markdown
**KZG · IPA · FRI · Polynomial Commitment Schemes · BLS12-381**

A browser demo of the commitment layer underneath modern zero-knowledge proof systems. It commits
one polynomial three ways, steps the division that makes an opening proof exist at all, runs a real
multi-party powers-of-tau ceremony, and then shows two failures that leave every cryptographic check
green: a ceremony whose transcript verifies perfectly while every contributor keeps their toxic
waste, and a degree bound nobody enforced.

> **Not production cryptography — a teaching demo.**

**[Open the live demo →](https://systemslibrarian.github.io/crypto-lab-polynomial-forge/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-polynomial-forge/blob/HEAD/README.md

---

## Verifiable Ballot

- **slug**: `crypto-lab-verifiable-ballot`
- **repo**: https://github.com/systemslibrarian/crypto-lab-verifiable-ballot
- **live**: https://systemslibrarian.github.io/crypto-lab-verifiable-ballot/
- **commit_sha**: `cb560d461f0be6fc1ab103fc033e3e1503c264e2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ZERO-KNOWLEDGE | HOMOMORPHIC  ·  **level**: advanced  ·  **--accent**: #e881f8
- **MISSING FIELDS**: verification

**Name (H1)**: Verifiable Ballot  — _read from index.html_

**Subtitle**: Homomorphic tally · disjunctive Chaum–Pedersen · Benaloh challenge  — _read from index.html_

**Description**: Encrypts ballots with proofs that each is 0 or 1, adds them up while still encrypted and decrypts only the total with a proof — then shows a cheating voting device caught by an audit, and a clash attack that passes every voter's check.  — _read from index.html_

**Why it matters**: A voter can check that her ballot was counted, and anyone can check the count, without anyone learning her vote. But each check covers one step — and the attacks live in the steps nobody checks.  — _read from index.html_

**Card copy**: Cast or audit an encrypted ballot, find its tracker on the public board, and verify the tally. Compare what each check tells a voter with what an independent observer can verify.

**Chips**: Encrypted Ballots · Cast or Audit · Homomorphic Tally · Decryption Proof

**Implements**: ElGamal `src/elgamal/exp.ts:24`, Fiat-Shamir `src/proofs/challenge.ts:29`, SHA-256 `src/group/hash.ts:43`

**Attacks shown**: _none derived_

**References**: Diffie-Hellman, Miller–Rabin, Shamir secret sharing

**Standards body**: NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-48071-4_7` — first seen README.md:169 (2×)
- `10.1007/3-540-48658-5_19` — first seen README.md:170 (2×)
- `10.1007/3-540-69053-0_9` — first seen README.md:171 (2×)
- `10.1007/978-3-642-34961-4_38` — first seen README.md:174 (2×)
- `10.1109/msp.2015.54` — first seen README.md:172 (2×)
- `10.1109/SP.2012.32` — first seen README.md:173 (2×)
- `10.1109/TIT.1985.1057074` — first seen README.md:167 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:168 (2×)
- `ASIACRYPT 2012` — first seen README.md:84 (5×)
- `CRYPTO ’92` — first seen README.md:169 (2×)
- `CRYPTO ’94` — first seen README.md:170 (2×)
- `CRYPTO 1994` — first seen README.md:152 (1×)
- `doi.org/10.1007/3-540-48071-4_7` — first seen README.md:169 (2×)
- `doi.org/10.1007/3-540-48658-5_19` — first seen README.md:152 (3×)
- `doi.org/10.1007/3-540-69053-0_9` — first seen README.md:171 (2×)
- `doi.org/10.1007/978-3-642-34961-4_38` — first seen README.md:151 (3×)
- `doi.org/10.1007/978-3-662-53357-4_12` — first seen README.md:154 (1×)
- `doi.org/10.1109/csf.2011.27` — first seen README.md:153 (1×)
- `doi.org/10.1109/msp.2015.54` — first seen README.md:172 (3×)
- `doi.org/10.1109/SP.2012.32` — first seen README.md:173 (3×)
- `doi.org/10.1109/TIT.1985.1057074` — first seen README.md:167 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:168 (2×)
- `ePrint 2012/116` — first seen README.md:150 (1×)
- `eprint.iacr.org/2012/116` — first seen README.md:150 (1×)
- `EUROCRYPT ’97` — first seen README.md:171 (2×)
- `FIPS 180-4` — first seen README.md:168 (2×)
- `RFC 5114` — first seen README.md:15 (6×)
- `rfc5114` — first seen README.md:155 (3×)

**README — What Can Go Wrong**:

```text
Voters can check that their ballot was counted, and anyone can check the tally, without anyone learning how a voter voted. The checks are mathematics — but each check covers a specific step, and attacks live in the steps no one checks.
```

**Claims tested** (e2e/claims.spec.ts, 12 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `displayed claims` — e2e/claims.spec.ts:47
- `a cast ballot: the five equations re-checked here, and the tracker is SHA-256 of the printed ballot` — e2e/claims.spec.ts:48
    - :52 `toHaveCount` expected `1` _(literal)_
    - :57 `toBe` expected `(A0 * pw(R, c0)) % P` _(expression)_
    - :58 `toBe` expected `(A1 * pw(R, c1)) % P` _(expression)_
    - :59 `toBe` expected `(B0 * pw(S, c0)) % P` _(expression)_
    - :60 `toBe` expected `(B1 * pw((S * inv(G)) % P, c1)) % P` _(expression)_
    - :63 `toBe` expected `c` _(expression)_
    - :65 `toBe` expected `t.slice(0, 16)` _(expression)_
- `a ballot encrypting 2: the honest prover refuses and a borrowed proof is rejected` — e2e/claims.spec.ts:68
    - :72 `toContainText` expected `'cannot prove that an encryption of 2 is 0 or 1'` _(literal)_
    - :73 `toContainText` expected `'Rejected'` _(literal)_
    - :74 `toHaveCount` expected `0` _(literal)_
- `changing the choice retires the shown ballot, and the page says it did` — e2e/claims.spec.ts:77
    - :81 `toHaveCount` expected `1` _(literal)_
    - :83 `toHaveCount` expected `0` _(literal)_
    - :84 `toContainText` expected `'other answer'` _(literal)_
- `the board: 8 ballots, a voter finds her tracker, a used ID is refused, and the tally is the 4 yes votes` — e2e/claims.spec.ts:87
    - :91 `toHaveCount` expected `8` _(literal)_
    - :94 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
    - :95 `toHaveCount` expected `1` _(literal)_
    - :97 `toContainText` expected `'already on the board'` _(literal)_
    - :100 `toBe` expected `4` _(literal)_
    - :101 `toHaveText` expected `'4'` _(literal)_
    - :103 `toContainText` expected `'No tally announced'` _(literal)_
    - :104 `toHaveCount` expected `0` _(literal)_
- `audit: a device that always flips is caught on the first audit; an honest one passes` — e2e/claims.spec.ts:107
    - :112 `toContainText` expected `'CAUGHT'` _(literal)_
    - :113 `toHaveText` expected `/audit detected a changed vote/` _(regex)_
    - :117 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
    - :118 `toHaveText` expected `/this audited ballot encrypted your choice/` _(regex)_
    - :120 `toHaveCount` expected `0` _(literal)_
- `changing the device retires the prepared ballot, and the page says it did` — e2e/claims.spec.ts:123
    - :127 `toBeEnabled` expected _no expected value_ _(none)_
    - :129 `toBeDisabled` expected _no expected value_ _(none)_
    - :130 `toContainText` expected `'no longer belongs'` _(literal)_
- `P(caught in one round) printed is a · f, recomputed here` — e2e/claims.spec.ts:133
    - :138 `toHaveText` expected `String(+(0.2 * 0.35).toFixed(6))` _(expression)_
    - :141 `toHaveCount` expected `0` _(literal)_
    - :142 `toBeVisible` expected _no expected value_ _(none)_
- `the negative claim: every check passed and a vote is missing` — e2e/claims.spec.ts:145
    - :150 `toBeVisible` expected _no expected value_ _(none)_
    - :153 `toHaveLength` expected `8` _(literal)_
    - :154 `toEqual` expected `new Set(['true'])` _(expression)_
    - :155 `toHaveText` expected `'2'` _(literal)_
    - :156 `toHaveText` expected `'3'` _(literal)_
    - :158 `toHaveText` expected `'V1, V2, V3'` _(literal)_
    - :159 `toHaveCount` expected `3` _(literal)_
    - :162 `toBeVisible` expected _no expected value_ _(none)_
    - :163 `toContainText` expected `'EVERY CHECK PASSED — AND A VOTE IS MISSING'` _(literal)_
    - :164 `toContainText` expected `'Every voter\'s personal check passed and the published tally verifies. Individual verification does not prove each voter saw a different ballot — two voters can be shown the same one.'` _(literal)_
- `clash: V1 and V2 printed the same receipt, and comparing receipts detects it` — e2e/claims.spec.ts:167
    - :171 `toBe` expected `receipts[1]` _(expression)_
    - :172 `toBe` expected `receipts[0]` _(expression)_
    - :174 `toContainText` expected `'V1 and V2'` _(literal)_
- `weak Fiat–Shamir: the forged ballot is accepted and the tally is the honest 2 plus 3; the strong hash rejects it` — e2e/claims.spec.ts:177
    - :181 `toHaveCount` expected `1` _(literal)_
    - :182 `toHaveText` expected `String(2 + 3)` _(expression)_
    - :183 `toEqual` expected `['true', 'true', 'true', 'true', 'true']` _(expression)_
    - :185 `toHaveCount` expected `0` _(literal)_
    - :186 `toHaveText` expected `'2'` _(literal)_
    - :187 `toEqual` expected `['true', 'true', 'true', 'true', 'false']` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (2305 bytes)
- `scripts/challenge-mutations.mjs` (1999 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20825 bytes):

```markdown
**Homomorphic tally · disjunctive Chaum–Pedersen · Benaloh challenge**

Browser-based end-to-end verifiable voting — encrypted ballots, zero-knowledge proofs that each ballot is 0 or 1, a homomorphic tally decrypted with a proof, and the cast-or-audit challenge side by side, with a cheating voting device caught by an audit and a clash attack shown fooling individual verification.
```

Full README: https://github.com/systemslibrarian/crypto-lab-verifiable-ballot/blob/HEAD/README.md

---
