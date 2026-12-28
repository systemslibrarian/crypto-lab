# Crypto Lab audit corpus — HOMOMORPHIC

Generated 2026-12-28T21:25:03.834Z from 4 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Blind Oracle

- **slug**: `crypto-lab-blind-oracle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-blind-oracle
- **live**: https://systemslibrarian.github.io/crypto-lab-blind-oracle/
- **commit_sha**: `c6dc104747c8ef99eaebca2e184c9614e551f211` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HOMOMORPHIC  ·  **level**: advanced  ·  **--accent**: var(--green)
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: Blind Oracle  — _read from index.html_

**Subtitle**: FHE · TFHE-rs · programmable bootstrapping  — _read from index.html_

**Description**: Encrypt two numbers in your browser, let an untrusted Oracle add the ciphertexts it can never read, then decrypt the sum locally.  — _read from index.html_

**Why it matters**: Fully homomorphic encryption lets a server crunch data it is never allowed to see. That unlocks private cloud analytics on medical, financial, and genomic records — outsourcing computation without ever surrendering the plaintext or the key.  — _read from index.html_

**Card copy**: A server adds numbers while they stay encrypted with TFHE-rs, and the decryption key never leaves your browser. See why the client must keep decryption-error feedback private.

**Chips**: FHE · TFHE-rs · Rust · Encrypted Compute

**Implements**: TFHE `src/clientFhe.ts:51`

**Attacks shown**: Side-channel (unspecified) `README.md:58`

**References**: BFV, BGV, CKKS, ElGamal, Paillier

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-78086-9_1` — first seen README.md:148 (2×)
- `10.1007/978-3-031-70903-6_23` — first seen README.md:152 (2×)
- `10.1007/978-3-642-13190-5_2` — first seen README.md:149 (2×)
- `10.1007/978-3-662-46800-5_24` — first seen README.md:150 (2×)
- `10.1007/s00145-019-09319-x` — first seen README.md:147 (2×)
- `10.1145/1536414.1536440` — first seen README.md:151 (2×)
- `10.1145/3658644.3690341` — first seen README.md:153 (2×)
- `10.23919/date54114.2022.9774724` — first seen README.md:154 (2×)
- `doi.org/10.1007/978-3-030-78086-9_1` — first seen README.md:148 (2×)
- `doi.org/10.1007/978-3-031-70903-6_23` — first seen README.md:152 (2×)
- `doi.org/10.1007/978-3-642-13190-5_2` — first seen README.md:149 (2×)
- `doi.org/10.1007/978-3-662-46800-5_24` — first seen README.md:150 (2×)
- `doi.org/10.1007/s00145-019-09319-x` — first seen README.md:147 (2×)
- `doi.org/10.1145/1536414.1536440` — first seen README.md:151 (2×)
- `doi.org/10.1145/3658644.3690341` — first seen README.md:153 (2×)
- `doi.org/10.23919/date54114.2022.9774724` — first seen README.md:154 (2×)
- `ePrint 2022/1563` — first seen README.md:50 (1×)
- `ePrint 2025/867` — first seen README.md:50 (1×)
- `eprint.iacr.org/2022/1563` — first seen README.md:50 (2×)
- `eprint.iacr.org/2025/867` — first seen README.md:50 (2×)
- `EUROCRYPT 2010` — first seen README.md:149 (2×)
- `EUROCRYPT 2015` — first seen README.md:150 (2×)

**README — What Can Go Wrong**:

```text
- **Performance overhead:** FHE ciphertexts are large and bootstrapping is slow, so throughput and latency are far worse than plaintext computation.
- **Limited operations:** practical FHE supports a constrained set of operations and bit-widths (here, addition over `FheUint8`); arbitrary programs are expensive or infeasible.
- **No result integrity:** homomorphic evaluation hides inputs but does not by itself prove the server computed the right function — a malicious server could return a wrong-but-valid ciphertext.
- **Malicious-server feedback oracle:** a server can alter returned ciphertexts and learn from a client that reports decryption errors. Chaturvedi et al. demonstrated full key recovery against TFHE/FHEW under repeated client feedback, which does not demonstrate a break of this demo. Blind Oracle compares the result in the browser and sends neither the plaintext nor its match/mismatch verdict back to the server. This closes that feedback path in the demonstrated flow, but does not establish side-channel resistance on the client. See the [original attack (ePrint 2022/1563)](https://eprint.iacr.org/2022/1563) and the [2025 survey (ePrint 2025/867)](https://eprint.iacr.org/2025/867).
- **Metadata still leaks:** request timing, ciphertext sizes, and access patterns remain visible to the server even though plaintext does not.
- **Client-side key management:** security depends entirely on the client key never leaking — lose it and the data is unrecoverable, expose it and confidentiality is gone.
- **The Oracle is a free-tier service and can be unavailable.** The demo handles that explicitly (degraded mode) rather than pretending otherwise, but the headline add genuinely does require it.
- **The local bench is a teaching model, not secure encryption.** Its 48-bit DGHV-inspired modulus is trivially breakable. The unsigned no-wrap interval applies to this local model, not to TFHE's parameters or security.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 23018 bytes):

```markdown
## What It Is

Blind Oracle is a browser-to-server demonstration of **Fully Homomorphic Encryption** using [TFHE-rs](https://github.com/zama-ai/tfhe-rs) and programmable bootstrapping (PBS) over encrypted `FheUint8` values. An `FheUint8` is radix-decomposed into shortint blocks and each block operation runs a PBS; _gate_ bootstrapping is the term for TFHE's boolean API, which this demo does not use. The client encrypts two inputs, the server performs homomorphic addition, and the client decrypts the encrypted result locally. This solves the problem of outsourcing computation while keeping plaintext hidden from the compute provider. The security model is secret-key homomorphic encryption with a public evaluation key: a single client key, which never leaves the browser, both encrypts and decrypts, and no public encryption key is generated at all. The server holds only the evaluation (server) key, which lets it compute on ciphertexts without being able to decrypt them. Quantum computers exist today. Fault tolerance controls errors. Q-Day also requires the scale and speed to break real public-key systems. TFHE runs on ordinary computers and relies on lattice assumptions intended to hold even then.

### Why one step runs off-device

Every crypto-lab demo is browser-only, and this one is the exception in exactly one place: the homomorphic **add** runs on a small remote service. That is not a shortcut. Zama's browser (WASM) build of TFHE-rs exposes key generation, encryption, decryption and serialization — and no evaluation operations at all: there is no `add`, `mul` or any other homomorphic method on `FheUint8` in the bundled `tfhe.d.ts`, and `set_server_key` has nothing to apply. The evaluation therefore has to happen where the TFHE-rs evaluation API exists. That split is also, conveniently, the real FHE deployment shape: a client that holds the secret key, and a compute provider that holds only an evaluation key.

Two things follow, and the demo now does both:

- **A remote dependency must degrade, not dead-end.** If the Oracle is asleep, redeployed, or gone for good, the page offers _Continue without the Oracle_ and keeps everything local working — key generation, encryption, the ciphertext inspector, and the local multiply bench — with a banner naming exactly which one step is unavailable.
- **A multiplication that is only described is not demonstrated.** The **local multiply bench** performs real homomorphic multiplications in the tab, on a second (deliberately tiny) scheme, and lets you keep going until the noise budget runs out.

### The local multiply bench

`src/toyFhe.ts` implements a DGHV-inspired (van Dijk–Gentry–Halevi–Vaikuntanathan, 2010) unsigned, base-256 teaching model: `Enc(m) = m + 256r + qp`, `Dec(c) = (c mod p) mod 256`. Addition adds the tracked noise term; multiplication multiplies it. The decoder reduces into `[0,p)`, so the exact first no-wrap interval is `0 ≤ noise < p`, including the entire interval between `p/2` and `p`. The table displays bit lengths, while the verdict checks exact integers; equal bit lengths alone do not establish whether noise is below `p`. With the default parameters, hundreds of additions stay inside this interval while the **third** multiplication crosses it. Each step reports actual decryption against the expected plaintext byte.

**Toy scale, stated on the page and here:** the original paper's security analysis does not apply to this tiny 48-bit adaptation. This is not secure encryption and must never be used as such. [DGHV 2010, §2](https://www.uvm.edu/~cvincen1/files/teaching/pcmi/DGHV2010.pdf) defines centered residues in `(-p/2,p/2]`; its `p/2` bound belongs to that decoder, not this unsigned byte model. At `noise = p` the first wrap changes the decoded byte. Beyond the no-wrap interval, particular wrap counts can preserve the byte (for example, 256 wraps because `p` is odd), but an observed match does not restore a general correctness guarantee. The bench demonstrates local 

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-blind-oracle/blob/HEAD/README.md

---

## CKKS Lab

- **slug**: `crypto-lab-ckks-lab`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ckks-lab
- **live**: https://systemslibrarian.github.io/crypto-lab-ckks-lab/
- **commit_sha**: `6d9be79cdd9b54ee640e7ef07afec86f68685d4a` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HOMOMORPHIC  ·  **level**: advanced  ·  **--accent**: var(--green)
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: CKKS  — _read from src/main.ts_

**Subtitle**: FHE · approximate real-number arithmetic  — _read from src/main.ts_

**Description**: Encrypt real-number vectors, then homomorphically add, multiply, rescale, and run a 2-layer neural network on the ciphertexts — decrypting only the final approximate result.  — _read from src/main.ts_

**Why it matters**: CKKS is the practical path to encrypted ML inference: a cloud can score private medical, financial, or genomic data without ever decrypting it. Its bounded approximation is what makes real-valued FHE fast enough to ship.  — _read from src/main.ts_

**Card copy**: Do approximate arithmetic on encrypted numbers with bounded CKKS teaching operations, including a small inference and rescaling, then compare homomorphic schemes and explore a conceptual client-feedback privacy boundary.

**Chips**: CKKS · RLWE · Approximate FHE · Encrypted Inference

**Implements**: CKKS `src/toyCkks.ts:209`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Cheon attack `src/toyCkks.ts:64`, Ring-LWE `src/main.ts:944`

**References**: BFV, BGV, Cheon attack, ElGamal, LWE, NTT, Paillier, Private information retrieval, Ring-LWE, TFHE

**Standards body**: _none_

**Implementation**: local symmetric approximate-RLWE teaching engine

**Spec citations, exactly as written**:

- `10.1007/978-3-030-10970-7_16` — first seen README.md:131 (2×)
- `10.1007/978-3-030-40186-3_16` — first seen README.md:133 (2×)
- `10.1007/978-3-030-77287-1_2` — first seen README.md:137 (2×)
- `10.1007/978-3-030-77870-5_23` — first seen README.md:134 (2×)
- `10.1007/978-3-319-70694-8_15` — first seen README.md:130 (2×)
- `10.1007/978-3-319-78381-9_14` — first seen README.md:132 (2×)
- `10.48550/arxiv.2610.21127` — first seen README.md:136 (2×)
- `arXiv:2610.21127` — first seen README.md:136 (2×)
- `ASIACRYPT 2017` — first seen README.md:5 (5×)
- `CRYPTO 2022` — first seen README.md:135 (2×)
- `doi.org/10.1007/978-3-030-10970-7_16` — first seen README.md:36 (3×)
- `doi.org/10.1007/978-3-030-40186-3_16` — first seen README.md:133 (2×)
- `doi.org/10.1007/978-3-030-77287-1_2` — first seen README.md:137 (2×)
- `doi.org/10.1007/978-3-030-77870-5_23` — first seen README.md:134 (2×)
- `doi.org/10.1007/978-3-319-70694-8_15` — first seen README.md:130 (2×)
- `doi.org/10.1007/978-3-319-78381-9_14` — first seen README.md:132 (2×)
- `doi.org/10.48550/arxiv.2610.21127` — first seen README.md:136 (2×)
- `ePrint 2026/2490` — first seen README.md:98 (4×)
- `ePrint 2026/2848` — first seen README.md:78 (1×)
- `eprint.iacr.org/2016/421` — first seen src/main.ts:816 (2×)
- `eprint.iacr.org/2020/1203` — first seen README.md:76 (1×)
- `eprint.iacr.org/2026/2490` — first seen README.md:98 (2×)
- `eprint.iacr.org/2026/2848` — first seen README.md:78 (2×)
- `EUROCRYPT 2018` — first seen README.md:132 (2×)
- `EUROCRYPT 2021` — first seen README.md:134 (3×)

**Stated limitations (page)**:

- _(disclaimer, src/main.ts)_ ⚠ This is an educational toy implementation with n=8. 128-bit security is set by the (n, log q) pair — the HE Standard permits n=4096 only up to log q ≤ 109 — so production CKKS uses n ≥ 8192 to afford a real modulus chain. Do not use this code for any real cryptographic purpose.

**README — What Can Go Wrong**:

```text
- CKKS is *approximate*: every ciphertext carries noise, so results are never exact. Using it where an exact answer is required (financial totals, equality checks, cryptographic values) silently yields wrong results.
- Each homomorphic multiplication consumes a level in the modulus chain; running out of levels without bootstrapping corrupts the result, so the multiplicative depth must be planned in advance.
- Scale and rescaling management is error-prone: forgetting to rescale, or combining ciphertexts at mismatched scales, produces meaningless plaintext on decryption.
- Parameter choice (ring degree, modulus chain, scale) sets both the security level and the available compute budget — too small a ring or too large a modulus can break the underlying RLWE security.
- Approximate-decryption leakage (the IND-CPA^D class of attacks): handing raw decrypted CKKS results to an untrusted party can leak information about the secret key unless the decryption output is noise-flooded with noise calibrated to a worst-case bound on the decryption error. Flooding sized from average-case or empirical noise estimates still leaks the key: Guo, Nabokov, Suvanto and Johansson, "Key Recovery Attacks on Approximate Homomorphic Encryption with Non-Worst-Case Noise Flooding Countermeasures" (USENIX Security 2024), recover the secret key from OpenFHE with one shared decryption output, and conclude that worst-case noise estimation is necessary "when sharing decryption results".

- **Validity-response leakage:** [Bian et al., ePrint 2026/2490 (15 October 2026)](https://eprint.iacr.org/2026/2490) report key recovery in CKKS deployments combining public coefficient-to-slot (C2S) evaluation keys with an observable client one-bit validity response. Their attack is conditional on this deployment surface and does not break RLWE or CKKS IND-CPA security. Keeping raw decrypted values private alone does not address this separate feedback channel; protocols must assess what client reactions reveal to an untrusted evaluator. This symmetric toy engine has no public encryption key or C2S evaluation layer and does not reproduce the attack. Noise flooding for approximate-decryption leakage is not established here as a remedy for this reaction attack.

  The deployment caveat now includes a **conceptual feedback interaction**: select a hidden ternary coefficient, make the public-key and C2S capabilities available or unavailable, choose whether the client's validity bit is visible, and try abstract support/positive-sign probes. With all preconditions present, each modeled response filters the attacker's candidate set; keeping it private removes that particular observation. The decisions reflect the paper's two-phase support/sign logic, but the panel constructs no CKKS query, proves no noise bound, and makes no key-recovery or security claim about this toy engine. The learner-only audit is separate from the attacker view.
```

**Claims tested** (e2e/claims.spec.ts, 18 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:26
    - :26 `expect` expected _no expected value_ _(none)_
- `exhibit 1: the round trip returns the number, and reports its own approximation gap` — e2e/claims.spec.ts:36
    - :43 `expect` expected _no expected value_ _(none)_
    - :44 `expect` expected _no expected value_ _(none)_
    - :50 `expect` expected _no expected value_ _(none)_
    - :51 `expect` expected _no expected value_ _(none)_
    - :52 `expect` expected _no expected value_ _(none)_
    - :53 `expect` expected _no expected value_ _(none)_
    - :59 `expect` expected _no expected value_ _(none)_
    - :64 `toHaveText` expected `'Enter a single real number (e.g. 3.14).'` _(literal)_
    - :65 `toHaveCount` expected `0` _(literal)_
- `exhibit 2: the encoding visualizer adds up — noisy = encoded + delta, and the caption bounds it` — e2e/claims.spec.ts:70
    - :81 `toEqual` expected `['s0=1.5', 's1=2.7', 's2=3.2', 's3=0.8']` _(expression)_
    - :82 `toHaveLength` expected `8` _(literal)_
    - :83 `toHaveLength` expected `8` _(literal)_
    - :84 `toHaveLength` expected `8` _(literal)_
    - :88 `toBe` expected `noisy[i]! - coeffs[i]!` _(expression)_
    - :92 `toHaveCount` expected `changed` _(expression)_
    - :93 `expect` expected _no expected value_ _(none)_
    - :99 `toBe` expected `Math.max(...delta.map(Math.abs))` _(expression)_
    - :100 `expect` expected _no expected value_ _(none)_
    - :101 `expect` expected _no expected value_ _(none)_
    - :105 `expect` expected _no expected value_ _(none)_
    - :106 `expect` expected _no expected value_ _(none)_
- `exhibit 2: adding ciphertexts adds the slots, and the SIMD lanes match the decryption` — e2e/claims.spec.ts:109
    - :124 `toHaveLength` expected `4` _(literal)_
    - :125 `toBeCloseTo` expected `a[i]! + b[i]!, 6` _(expression)_
    - :128 `expect` expected _no expected value_ _(none)_
    - :130 `toEqual` expected `expected` _(expression)_
    - :135 `toHaveLength` expected `4` _(literal)_
    - :137 `expect` expected _no expected value_ _(none)_
    - :138 `toBe` expected `0` _(literal)_
    - :144 `toHaveLength` expected `4` _(literal)_
    - :149 `expect` expected _no expected value_ _(none)_
    - :150 `expect` expected _no expected value_ _(none)_
    - :151 `expect` expected _no expected value_ _(none)_
    - :153 `toBe` expected `Number(actual[i]!.toFixed(4))` _(expression)_
- `exhibit 2: nudging one ciphertext coefficient really moves the decrypted slot` — e2e/claims.spec.ts:157
    - :176 `expect` expected _no expected value_ _(none)_
    - :179 `toBe` expected `Number(actual[slot]!.toFixed(4))` _(expression)_
    - :180 `toBe` expected `before` _(expression)_
    - :181 `expect` expected _no expected value_ _(none)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :185 `toContainText` expected `'(tampered)'` _(literal)_
- `exhibit 2: the two ciphertext views tell the same truth in different clothes` — e2e/claims.spec.ts:188
    - :199 `toHaveLength` expected `8` _(literal)_
    - :200 `toHaveLength` expected `8` _(literal)_
    - :201 `toHaveLength` expected `8` _(literal)_
    - :202 `toHaveLength` expected `8` _(literal)_
    - :207 `expect` expected _no expected value_ _(none)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :215 `expect` expected _no expected value_ _(none)_
    - :219 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :220 `toHaveAttribute` expected `'aria-pressed', 'false'` _(expression)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :225 `toHaveLength` expected `8` _(literal)_
    - :227 `expect` expected _no expected value_ _(none)_
- `exhibit 2: every step refuses to run before its prerequisite` — e2e/claims.spec.ts:230
    - :233 `toHaveText` expected `'Encrypt A and B first.'` _(literal)_
    - :235 `toHaveText` expected `'Add ciphertexts first.'` _(literal)_
    - :237 `toHaveText` expected `'Add both ciphertexts first, then tamper.'` _(literal)_
    - :241 `toHaveText` expected `'Encrypt A and B first.'` _(literal)_
- `exhibit 3: the multiply → relinearize → rescale pipeline moves scale, degree and level together` — e2e/claims.spec.ts:246
    - :259 `toHaveText` expected `'2^10 (Δ)'` _(literal)_
    - :260 `toHaveText` expected `'3'` _(literal)_
    - :261 `toHaveText` expected `'3 mult'` _(literal)_
    - :262 `toHaveText` expected `'Fresh ciphertext'` _(literal)_
    - :266 `toEqual` expected `['L32^50', 'L22^40', 'L12^30', 'L02^20']` _(expression)_
    - :267 `toEqual` expected `['L32^50']` _(expression)_
    - :268 `toHaveLength` expected `0` _(literal)_
    - :269 `toHaveClass` expected `/show/` _(regex)_
    - :270 `toHaveAttribute` expected `'style', 'width: 50%;'` _(expression)_
    - :274 `toHaveText` expected `'2^20 (Δ²)'` _(literal)_
    - :275 `toHaveText` expected `'Multiplied → Δ², degree 2 (c0,c1,c2)'` _(literal)_
    - :276 `toHaveClass` expected `/show/` _(regex)_
    - :277 `toHaveAttribute` expected `'style', 'width: 100%;'` _(expression)_
    - :281 `toHaveText` expected `'Δ² (squared)'` _(literal)_
    - :283 `toBe` expected `(2 ** 10) ** 2` _(expression)_
    - :284 `toBe` expected `2 * 2 ** 10` _(expression)_
    - :286 `toHaveText` expected `'Relinearized → back to (c0,c1); rescale needed', { timeout: 5000 }` _(expression)_
    - :287 `toHaveClass` expected `/show/` _(regex)_
    - :288 `toHaveText` expected `'2^20 (Δ²)'` _(literal)_
    - :289 `toHaveText` expected `'3'` _(literal)_
    - :293 `toHaveText` expected `'2^10 (Δ)'` _(literal)_
    - :294 `toHaveText` expected `'2'` _(literal)_
    - :295 `toHaveText` expected `'2 mult'` _(literal)_
    - :296 `toContainText` expected `'drop modulus L3 from the chain'` _(literal)_
    - :297 `toContainText` expected `'Level 3 → 2'` _(literal)_
    - :301 `toEqual` expected `['L22^40']` _(expression)_
    - :302 `toEqual` expected `['L32^50']` _(expression)_
    - :309 `toEqual` expected `[3, 8.1]` _(expression)_
    - :311 `expect` expected _no expected value_ _(none)_
- `exhibit 3: the modulus chain drains one level per rescale, and the steps enforce their order` — e2e/claims.spec.ts:315
    - :318 `toHaveText` expected `'Encrypt A and B first.'` _(literal)_
    - :320 `toHaveText` expected `'Run multiply first.'` _(literal)_
    - :322 `toHaveText` expected `'Run multiply then rescale first.'` _(literal)_
    - :326 `toHaveText` expected _no expected value_ _(none)_
    - :333 `toHaveText` expected `expectedLevel` _(expression)_
    - :337 `toHaveText` expected `'0'` _(literal)_
    - :339 `toHaveText` expected `'exhausted'` _(literal)_
    - :340 `toHaveText` expected `'Modulus exhausted — bootstrap to continue'` _(literal)_
    - :341 `toHaveClass` expected `/is-exhausted/` _(regex)_
    - :345 `toHaveLength` expected `3` _(literal)_
    - :346 `toEqual` expected `['L02^20']` _(expression)_
- `exhibit 4: the encrypted forward pass agrees with the plaintext one` — e2e/claims.spec.ts:351
    - :362 `toHaveClass` expected `/enc/` _(regex)_
    - :363 `toContainText` expected `'The plaintext values never leave the client'` _(literal)_
    - :366 `toContainText` expected `'every operation below ran on ciphertext'` _(literal)_
    - :368 `toHaveText` expected `'🔒'` _(literal)_
    - :378 `toBe` expected `plainOut` _(expression)_
    - :379 `toBe` expected `plainCls` _(expression)_
    - :380 `toBe` expected `refCls` _(expression)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :382 `toBe` expected `ref` _(expression)_
    - :384 `toBe` expected `dec > 0.5 ? 1 : 0` _(expression)_
    - :386 `toHaveText` expected `dec.toFixed(2)` _(expression)_
- `exhibit 4: the activation gap on the curve matches the activation table` — e2e/claims.spec.ts:389
    - :398 `toHaveLength` expected `6` _(literal)_
    - :401 `toBe` expected `Math.max(0, x!)` _(expression)_
    - :402 `expect` expected _no expected value_ _(none)_
    - :411 `toBeCloseTo` expected `0.5, 4` _(expression)_
    - :417 `toHaveLength` expected `2` _(literal)_
    - :421 `expect` expected _no expected value_ _(none)_
    - :424 `toHaveCount` expected `2` _(literal)_
    - :425 `toHaveCount` expected `2` _(literal)_
- `exhibit 4: inference refuses to run out of order, and changing an input resets it` — e2e/claims.spec.ts:428
    - :432 `toHaveText` expected `'Encrypt inputs first.'` _(literal)_
    - :434 `toHaveText` expected `'Run encrypted inference first.'` _(literal)_
    - :438 `toHaveText` expected `''` _(literal)_
    - :443 `toHaveText` expected `'0.7'` _(literal)_
    - :444 `toHaveText` expected `''` _(literal)_
    - :445 `toHaveCount` expected `0` _(literal)_
    - :446 `toHaveCount` expected `0` _(literal)_
- `exhibit 5: the precision meter is computed from the real decrypt error` — e2e/claims.spec.ts:451
    - :468 `toBeCloseTo` expected `Math.PI, 12` _(expression)_
    - :469 `expect` expected _no expected value_ _(none)_
    - :473 `toBe` expected `14` _(literal)_
    - :474 `toBe` expected `m.digits` _(expression)_
    - :475 `toBe` expected `0` _(literal)_
    - :477 `toBe` expected `(Math.abs(back - pi) / Math.abs(pi)).toExponential(1)` _(expression)_
    - :479 `toBe` expected `Math.floor(-Math.log10(Math.abs(back - pi) / Math.abs(pi)))` _(expression)_
    - :480 `toBe` expected `m.digits >= 8 ? 'good' : m.digits >= 4 ? 'warn' : 'bad'` _(expression)_
    - :486 `toBeCloseTo` expected `pi + 0.125, 10` _(expression)_
    - :487 `toBe` expected `3` _(literal)_
    - :488 `expect` expected _no expected value_ _(none)_
    - :490 `toBe` expected `1` _(literal)_
    - :491 `toBe` expected `m.digits` _(expression)_
- `exhibit 5: the depth budget is a wall — the demo refuses rather than printing garbage` — e2e/claims.spec.ts:494
    - :502 `expect` expected _no expected value_ _(none)_
    - :505 `toBe` expected `'3'` _(literal)_
    - :510 `toBe` expected `true` _(expression)_
    - :511 `expect` expected _no expected value_ _(none)_
    - :512 `expect` expected _no expected value_ _(none)_
    - :513 `expect` expected _no expected value_ _(none)_
    - :514 `expect` expected _no expected value_ _(none)_
    - :516 `toBe` expected `3` _(literal)_
    - :517 `toBe` expected `'3'` _(literal)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :523 `expect` expected _no expected value_ _(none)_
    - :524 `toBe` expected `'0'` _(literal)_
    - :526 `expect` expected _no expected value_ _(none)_
- `exhibit 5: precision really degrades as operations accumulate` — e2e/claims.spec.ts:529
    - :544 `toBe` expected `Math.max(0, Math.min(14, Math.floor(-Math.log10(rel))))` _(expression)_
    - :547 `toBe` expected `3` _(literal)_
    - :549 `expect` expected _no expected value_ _(none)_
    - :550 `toBe` expected `endDigits` _(expression)_
- `exhibit 1: the printed 3.14 x 2^40 product is the product` — e2e/claims.spec.ts:555
    - :563 `toBeCloseTo` expected `3.14 * 2 ** 40, 0` _(expression)_
    - :564 `expect` expected _no expected value_ _(none)_
    - :565 `expect` expected _no expected value_ _(none)_
- `editing a slot invalidates its ciphertext and the results that used it` — e2e/claims.spec.ts:568
    - :571 `toHaveCount` expected `4` _(literal)_
    - :573 `toHaveCount` expected `0` _(literal)_
    - :575 `toHaveText` expected `'Add ciphertexts first.'` _(literal)_
    - :578 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :579 `toContainText` expected `'exactly 4 real numbers'` _(literal)_
    - :582 `toContainText` expected `'Expected [10.500000, 21.300000, 32.800000, 44.100000]'` _(literal)_
- `editing a multiplication input also cancels its pending status update` — e2e/claims.spec.ts:585
    - :592 `toHaveText` expected `'Awaiting encrypt'` _(literal)_
    - :594 `toHaveText` expected `'Run multiply then rescale first.'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 19965 bytes):

```markdown
## What It Is

CKKS Lab demonstrates CKKS (Cheon-Kim-Kim-Song, ASIACRYPT 2017) — a scheme for approximate arithmetic on encrypted real or complex slots. This lab implements a toy-parameter, leveled CKKS core: its modulus chain limits multiplication depth. Fully homomorphic CKKS uses bootstrapping to refresh ciphertexts and continue computing. This implementation has no bootstrap. Unlike BGV/BFV which produce exact integer results, CKKS deliberately introduces small approximation errors to enable efficient floating-point arithmetic on encrypted data. A CKKS ciphertext encodes a vector of real numbers (n/2 slots for polynomial degree n) and supports vectorized addition and multiplication directly on ciphertexts. CKKS is the FHE scheme behind encrypted machine learning inference — the ability to evaluate a neural network on encrypted input without the server ever seeing the plaintext data.

The demo is built for a newcomer to follow start-to-finish: it opens with a one-click "encrypt 3.14, get 3.1401 back" round-trip, then makes the scheme's hardest idea — the canonical embedding — watchable by showing 4 real slot values flow into 8 integer polynomial coefficients and then pick up the tiny RLWE noise term. Ciphertexts render as legible centered "signal + noise" coefficients (with a raw-hex toggle), and you can corrupt a single coefficient and watch a decrypted slot drift, proving the encryption is real by interaction rather than by prose. Advanced material (the FHE decision panel, the RLWE foundation, scheme comparisons) is tucked behind "go deeper" reveals so it never blocks the first hands-on success.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ckks-lab/blob/HEAD/README.md

---

## FHE Arena

- **slug**: `crypto-lab-fhe-arena`
- **repo**: https://github.com/systemslibrarian/crypto-lab-fhe-arena
- **live**: https://systemslibrarian.github.io/crypto-lab-fhe-arena/
- **commit_sha**: `26e4f849c0b5d0c06fbc9220b217fda4deb01cbf` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HOMOMORPHIC  ·  **level**: advanced  ·  **--accent**: var(--green)
- **MISSING FIELDS**: verification

**Name (H1)**: FHE Arena  — _read from src/main.ts_

**Subtitle**: Integer FHE · BFV scheme  — _read from src/main.ts_

**Description**: Encrypt integers, add and multiply them on a blind server, then decrypt via Δ·m + e and watch the noise budget shrink until decryption fails.  — _read from src/main.ts_

**Why it matters**: Homomorphic encryption lets a server compute on data it can never read — the promise behind private cloud, medical, and financial analytics. The noise budget is what makes or breaks it: overflow it and the answer is silently lost.  — _read from src/main.ts_

**Card copy**: Add and multiply encrypted integers with a toy BFV scheme and watch the noise budget run down. Covers relinearization and coefficient packing; BGV and production SIMD batching are discussed, not implemented.

**Chips**: Toy BFV · RLWE · Noise Budget · Coefficient Packing

**Implements**: BFV `src/toyFhe.ts:132`

**Attacks shown**: Ciphertext malleability `README.md:44`

**References**: BGV, CKKS, ElGamal, NTT, Paillier, Private information retrieval, Ring-LWE, TFHE

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-77287-1_2` — first seen README.md:143 (2×)
- `10.1007/978-3-319-70694-8_15` — first seen README.md:138 (2×)
- `10.1007/978-3-642-28496-0_4` — first seen README.md:140 (2×)
- `10.1007/978-3-642-32009-5_50` — first seen README.md:123 (3×)
- `10.1007/s00145-019-09319-x` — first seen README.md:139 (2×)
- `10.1145/2090236.2090262` — first seen README.md:136 (2×)
- `10.1145/3658644.3690341` — first seen README.md:141 (2×)
- `10.1145/3830454.3846665` — first seen README.md:142 (2×)
- `ASIACRYPT 2017` — first seen README.md:138 (2×)
- `CRYPTO 2012` — first seen README.md:123 (3×)
- `doi.org/10.1007/978-3-030-77287-1_2` — first seen README.md:143 (2×)
- `doi.org/10.1007/978-3-319-70694-8_15` — first seen README.md:138 (2×)
- `doi.org/10.1007/978-3-642-28496-0_4` — first seen README.md:140 (2×)
- `doi.org/10.1007/978-3-642-32009-5_50` — first seen README.md:123 (4×)
- `doi.org/10.1007/s00145-019-09319-x` — first seen README.md:139 (2×)
- `doi.org/10.1109/ACCESS.2024.3424420,` — first seen README.md:119 (1×)
- `doi.org/10.1145/2090236.2090262` — first seen README.md:136 (2×)
- `doi.org/10.1145/3658644.3690341` — first seen README.md:141 (2×)
- `doi.org/10.1145/3830454.3846665` — first seen README.md:142 (2×)
- `ePrint 2012/078` — first seen README.md:123 (1×)
- `ePrint 2012/144` — first seen README.md:123 (1×)
- `ePrint 2026/2546` — first seen README.md:44 (1×)
- `eprint.iacr.org/2012/078` — first seen README.md:123 (1×)
- `eprint.iacr.org/2012/144` — first seen README.md:123 (4×)
- `eprint.iacr.org/2022/368` — first seen src/main.ts:345 (1×)
- `eprint.iacr.org/2026/1495` — first seen README.md:119 (2×)
- `eprint.iacr.org/2026/1871` — first seen README.md:119 (3×)
- `eprint.iacr.org/2026/2368` — first seen README.md:119 (2×)
- `eprint.iacr.org/2026/2546` — first seen README.md:44 (2×)
- `eprint.iacr.org/2026/2562` — first seen README.md:119 (1×)

**README — What Can Go Wrong**:

```text
- **Decryption-feedback research — 20 October 2026.** Ordinary encryption security (IND-CPA), correct decryption, and security when an adversary learns computation results (IND-CPA-D) are different guarantees. Choe, Kang and Stehlé report attacks on particular BFV/BGV configurations using heuristic correctness assumptions, with experiments in OpenFHE and HElib. Crafted operations can exceed heuristic noise bounds; two attacks recover keys, while a third breaks indistinguishability. Parameter tables and noise estimates alone do not establish security in this feedback model. This browser lab does not reproduce those attacks or establish that its implementation is vulnerable. [Choe, Kang and Stehlé, *New IND-CPA-D Attacks on BFV and BGV*, ePrint 2026/2546](https://eprint.iacr.org/2026/2546), received 19 October and revised 20 October 2026; accepted to ACM CCS 2026. **Demonstrated results; attack-model-conditional.**

- **Noise budget exhaustion.** Every homomorphic operation grows ciphertext noise; exceed the budget and decryption silently returns garbage. Multiplicative depth must be planned before the circuit is built.
- **Wrong scheme for the data.** BGV/BFV are integer schemes. Forcing real-valued or approximate workloads onto them gives poor results — CKKS exists for that, with its own approximation caveats.
- **Insecure parameter selection.** Polynomial degree and modulus must follow the Homomorphic Encryption Standard; ad-hoc parameters can drop below the claimed security level or fail to support the intended depth.
- **No integrity by default.** FHE ciphertexts are malleable by design (that is the whole point), so a malicious server can tamper with results unless you add separate verification. IND-CPA security does not imply CCA security.
- **Bootstrapping cost and timing.** Bootstrapping refreshes noise but is expensive and must run before overflow, not after; treating it as free or as a recovery step after corruption does not work.
```

**Claims tested** (e2e/claims.spec.ts, 31 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:52
    - :52 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:67
    - :67 `toHaveAttribute` expected `'aria-valuenow', String(budget.pct)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:68
    - :68 `toHaveAttribute` expected `'data-health', budget.health` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:72
    - :72 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:74
    - :74 `toBe` expected `true` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:75
    - :75 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:76
    - :76 `toBe` expected `Number(exactBits.toFixed(1))` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:77
    - :77 `toBe` expected `expectedHealth(exactBits)` _(expression)_
- `exhibit 2 headline verdict is computed from the typed inputs, not canned` — e2e/claims.spec.ts:125
    - :138 `expect` expected _no expected value_ _(none)_
    - :139 `expect` expected _no expected value_ _(none)_
    - :143 `toBe` expected `a` _(expression)_
    - :144 `toBe` expected `b` _(expression)_
    - :147 `toBe` expected `expected` _(expression)_
    - :148 `toBe` expected `expected` _(expression)_
    - :149 `toHaveText` expected `/matches plaintext/` _(regex)_
- `exhibit 2 reveals a Δ·m + e equation whose parts sum to the recovered value` — e2e/claims.spec.ts:153
    - :156 `toBeHidden` expected _no expected value_ _(none)_
    - :158 `toBeVisible` expected _no expected value_ _(none)_
    - :168 `expect` expected _no expected value_ _(none)_
    - :182 `toBe` expected `Math.floor(q / t)` _(expression)_
    - :183 `toBe` expected `delta / 2` _(expression)_
    - :185 `toBe` expected `(a + b) % t` _(expression)_
    - :187 `toBe` expected `centerLift(m * delta, q)` _(expression)_
    - :189 `toBe` expected `0` _(literal)_
    - :191 `expect` expected _no expected value_ _(none)_
    - :193 `toBe` expected `recovered` _(expression)_
    - :194 `toBe` expected `delta` _(expression)_
    - :195 `toBe` expected `t` _(expression)_
    - :199 `toBe` expected `(((Math.round(recovered / delta) % t) + t) % t)` _(expression)_
    - :201 `toBe` expected `m` _(expression)_
    - :202 `expect` expected _no expected value_ _(none)_
    - :203 `expect` expected _no expected value_ _(none)_
- `exhibit 2 add is measured as cheap: the meter loses under 3 bits` — e2e/claims.spec.ts:206
    - :211 `toBe` expected `100` _(literal)_
    - :212 `toBe` expected `'healthy'` _(literal)_
    - :217 `expect` expected _no expected value_ _(none)_
    - :218 `expect` expected _no expected value_ _(none)_
    - :219 `toBe` expected `'healthy'` _(literal)_
    - :221 `expect` expected _no expected value_ _(none)_
- `exhibit 2 refuses out-of-order steps and says which step is missing` — e2e/claims.spec.ts:224
    - :226 `toBe` expected `'Encrypt both A and B first.'` _(literal)_
    - :227 `toHaveText` expected `'awaiting…'` _(literal)_
    - :230 `toBe` expected `'Add the ciphertexts first.'` _(literal)_
    - :231 `toBeHidden` expected _no expected value_ _(none)_
    - :236 `toBe` expected `'Encrypt both A and B first.'` _(literal)_
    - :237 `toBeHidden` expected _no expected value_ _(none)_
- `randomized encryption demo: two encryptions of one value differ yet both decrypt to it` — e2e/claims.spec.ts:240
    - :246 `toMatch` expected `/^c0:/` _(regex)_
    - :247 `toMatch` expected `/^c0:/` _(regex)_
    - :248 `toBe` expected `second` _(expression)_
    - :251 `expect` expected _no expected value_ _(none)_
    - :252 `expect` expected _no expected value_ _(none)_
    - :255 `toEqual` expected `[11, 11]` _(expression)_
    - :256 `toHaveText` expected `/matches plaintext/` _(regex)_
- `exhibit 3 measures add as cheap and multiply as expensive` — e2e/claims.spec.ts:261
    - :264 `toBe` expected `100` _(literal)_
    - :275 `expect` expected _no expected value_ _(none)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `expect` expected _no expected value_ _(none)_
    - :278 `toBe` expected `'Sequence: add → mul'` _(literal)_
- `exhibit 3 table, meter and chart all report the same measurements` — e2e/claims.spec.ts:281
    - :290 `toEqual` expected `['add', 'add', 'mul']` _(expression)_
    - :291 `toHaveLength` expected `ops.length + 1` _(expression)_
    - :292 `toBe` expected `i` _(expression)_
    - :293 `expect` expected _no expected value_ _(none)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :303 `toBe` expected `row.bits > 0` _(expression)_
    - :308 `expect` expected _no expected value_ _(none)_
    - :309 `expect` expected _no expected value_ _(none)_
    - :314 `toBeCloseTo` expected `rows[rows.length - 1].bits, 1` _(expression)_
    - :318 `toHaveLength` expected `rows.length` _(expression)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :321 `expect` expected _no expected value_ _(none)_
    - :322 `expect` expected _no expected value_ _(none)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :328 `toHaveCount` expected `1` _(literal)_
    - :329 `toHaveCount` expected `1` _(literal)_
- `"multiply until it breaks" reaches 0 bits and explains the failure` — e2e/claims.spec.ts:332
    - :336 `toHaveText` expected `/Noise budget: 0\.0 bits/, { timeout: 60_000 }` _(expression)_
    - :337 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :340 `toBe` expected `0` _(literal)_
    - :341 `toBe` expected `0` _(literal)_
    - :342 `toBe` expected `'critical'` _(literal)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :347 `expect` expected _no expected value_ _(none)_
    - :348 `toBe` expected `0` _(literal)_
    - :349 `toBe` expected `false` _(expression)_
    - :352 `toBe` expected `true` _(expression)_
    - :353 `expect` expected _no expected value_ _(none)_
    - :356 `toMatch` expected `/^Decrypt output: \d+ \(expected \d+\)/` _(regex)_
    - :357 `expect` expected _no expected value_ _(none)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :361 `toMatch` expected `/the noise overflowed and the result is garbage|correctness is no longer guaranteed/` _(regex)_
- `exhibit 3 clears decrypt evidence after each manual ciphertext change` — e2e/claims.spec.ts:364
    - :370 `toContainText` expected `'Decrypt output: 3 (expected 3)'` _(literal)_
    - :374 `expect` expected _no expected value_ _(none)_
    - :375 `toHaveAttribute` expected `'role', 'alert'` _(expression)_
    - :376 `toHaveText` expected `unchecked` _(expression)_
    - :377 `toEqual` expected `[]` _(expression)_
    - :379 `toContainText` expected `'Decrypt output: 4 (expected 4)'` _(literal)_
    - :382 `toHaveText` expected `unchecked` _(expression)_
    - :384 `toContainText` expected `'Decrypt output: 4 (expected 4)'` _(literal)_
    - :387 `toHaveText` expected `unchecked` _(expression)_
    - :389 `toContainText` expected `'(expected 8)'` _(literal)_
    - :391 `toContainText` expected `'Decrypt output: 3 (expected 3)'` _(literal)_
- `trusted refresh needs a positive budget and preserves the decrypted value` — e2e/claims.spec.ts:394
    - :398 `toContainText` expected `'add → trusted refresh'` _(literal)_
    - :400 `toContainText` expected `'Decrypt output: 4 (expected 4)'` _(literal)_
    - :402 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :403 `toBe` expected `0` _(literal)_
    - :404 `toBeDisabled` expected _no expected value_ _(none)_
    - :406 `toBeEnabled` expected _no expected value_ _(none)_
- `reset returns exhibit 3 to a single fresh, correct ciphertext` — e2e/claims.spec.ts:409
    - :414 `toBe` expected `'Sequence: fresh'` _(literal)_
    - :416 `toHaveLength` expected `1` _(literal)_
    - :417 `toBe` expected `0` _(literal)_
    - :418 `toBe` expected `true` _(expression)_
    - :420 `toBe` expected `100` _(literal)_
    - :422 `toBe` expected `'Decrypt output: 3 (expected 3) — ✓ correct, budget intact.'` _(literal)_
    - :423 `toHaveLength` expected `1` _(literal)_
- `exhibit 4 walks the ciphertext from 2 to 3 to 2 components and verifies the product` — e2e/claims.spec.ts:428
    - :435 `expect` expected _no expected value_ _(none)_
    - :436 `toHaveLength` expected `2` _(literal)_
    - :438 `toBe` expected `100` _(literal)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :443 `toHaveLength` expected `3` _(literal)_
    - :444 `toMatch` expected `/^c2:/` _(regex)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :449 `expect` expected _no expected value_ _(none)_
    - :450 `toHaveLength` expected `2` _(literal)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :459 `expect` expected _no expected value_ _(none)_
    - :460 `expect` expected _no expected value_ _(none)_
    - :462 `toBe` expected `a` _(expression)_
    - :463 `toBe` expected `b` _(expression)_
    - :464 `toBe` expected `(a * b) % t` _(expression)_
    - :465 `toBe` expected `(a * b) % t` _(expression)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `toHaveText` expected `/matches plaintext/` _(regex)_
- `exhibit 4 refuses every out-of-order step with the step that is missing` — e2e/claims.spec.ts:470
    - :472 `toBe` expected `'Encrypt A and B first.'` _(literal)_
    - :474 `toBe` expected `'Run multiply first.'` _(literal)_
    - :476 `toBe` expected _no expected value_ _(none)_
    - :479 `toHaveText` expected `'awaiting…'` _(literal)_
    - :486 `toBe` expected `'Already relinearized — 2 components. Decrypt to check the result.'` _(literal)_
    - :491 `toBe` expected _no expected value_ _(none)_
- `batched add is slot-wise and the slot count matches the values printed` — e2e/claims.spec.ts:496
    - :507 `toBe` expected _no expected value_ _(none)_
    - :512 `expect` expected _no expected value_ _(none)_
    - :517 `expect` expected _no expected value_ _(none)_
    - :520 `toEqual` expected `va.map((x, i) => (x + vb[i]) % 17)` _(expression)_
    - :523 `toBe` expected `values.length` _(expression)_
    - :524 `expect` expected _no expected value_ _(none)_
- `batching refuses empty input and out-of-order steps` — e2e/claims.spec.ts:528
    - :530 `toBe` expected `'Encrypt both batches first.'` _(literal)_
    - :532 `toBe` expected `'Add the batches first.'` _(literal)_
    - :536 `toBe` expected `'Enter at least one integer (0–16) in each batch first.'` _(literal)_
    - :541 `toBe` expected `'Enter at least one integer (0–16) in each batch first.'` _(literal)_
    - :550 `toBe` expected `'Add the batches first.'` _(literal)_
- `the timing statistic is a real measurement of a correct operation` — e2e/claims.spec.ts:555
    - :559 `expect` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :561 `expect` expected _no expected value_ _(none)_
    - :562 `toBe` expected `100` _(literal)_
    - :565 `toBe` expected `(9 + 7) % 17` _(expression)_
- `parameter explorer: every stop is internally consistent and monotone` — e2e/claims.spec.ts:568
    - :571 `toBe` expected `5` _(literal)_
    - :588 `toBe` expected `Math.max(0, Math.floor((logQ - 30) / 25))` _(expression)_
    - :589 `expect` expected _no expected value_ _(none)_
    - :592 `toBe` expected `'n = ${n}, profile bound log2 q = ${logQ} bits, about ${depth} multiplication levels, ${speed}'` _(expression)_
    - :595 `expect` expected _no expected value_ _(none)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :597 `expect` expected _no expected value_ _(none)_
    - :598 `toBe` expected `prevN * 2` _(expression)_
- `exhibit 3 prose quotes the depths the parameter explorer computes` — e2e/claims.spec.ts:626
    - :633 `expect` expected _no expected value_ _(none)_
    - :634 `expect` expected _no expected value_ _(none)_
    - :635 `expect` expected _no expected value_ _(none)_
    - :636 `expect` expected _no expected value_ _(none)_
    - :639 `expect` expected _no expected value_ _(none)_
    - :640 `expect` expected _no expected value_ _(none)_
    - :641 `expect` expected _no expected value_ _(none)_
- `the encrypted tally equals the ballots on screen, before and after edits` — e2e/claims.spec.ts:666
    - :669 `toBe` expected `10` _(literal)_
    - :670 `toBe` expected `before.total` _(expression)_
    - :673 `toBe` expected _no expected value_ _(none)_
    - :679 `expect` expected _no expected value_ _(none)_
    - :681 `expect` expected _no expected value_ _(none)_
    - :684 `expect` expected _no expected value_ _(none)_
    - :685 `toBe` expected `expectedHealth(Number(measured![1]))` _(expression)_
    - :686 `toBe` expected `'healthy'` _(literal)_
    - :692 `expect` expected _no expected value_ _(none)_
    - :693 `toBe` expected `before.yes` _(expression)_
    - :694 `toBe` expected `before.total` _(expression)_
    - :695 `toBe` expected `before.yes` _(expression)_
    - :696 `expect` expected _no expected value_ _(none)_
    - :697 `toHaveText` expected `/matches plaintext/` _(regex)_
    - :703 `toBe` expected `after.total` _(expression)_
    - :704 `toBe` expected `before.yes` _(expression)_
    - :710 `toBe` expected `after.yes` _(expression)_
    - :711 `toBe` expected `after.yes` _(expression)_
    - :712 `toHaveText` expected `/matches plaintext/` _(regex)_
- `editing a ballot invalidates the encrypted state instead of tallying stale ciphertexts` — e2e/claims.spec.ts:715
    - :717 `toBe` expected `'Encrypt the ballots first.'` _(literal)_
    - :719 `toBe` expected `'Tally the ciphertexts first.'` _(literal)_
    - :725 `toBe` expected `'Ballots changed — encrypt again to tally.'` _(literal)_
    - :727 `toBe` expected `'Tally the ciphertexts first.'` _(literal)_
    - :729 `toBe` expected `'Encrypt the ballots first.'` _(literal)_
    - :734 `toBe` expected `'Tally the ciphertexts first.'` _(literal)_
- `the Spiral card names the schemes Spiral actually composes` — e2e/claims.spec.ts:743
    - :747 `expect` expected _no expected value_ _(none)_
    - :748 `expect` expected _no expected value_ _(none)_
    - :750 `expect` expected _no expected value_ _(none)_
    - :751 `toHaveCount` expected `1` _(literal)_
- `editing a scalar retires its ciphertext and clears the previous noise verdict` — e2e/claims.spec.ts:754
    - :758 `toContainText` expected `'mod 17 = 5'` _(literal)_
    - :760 `toBeHidden` expected _no expected value_ _(none)_
    - :761 `toHaveAttribute` expected `'aria-valuenow', /.+/` _(expression)_
    - :763 `toHaveText` expected `'Add the ciphertexts first.'` _(literal)_
    - :767 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :768 `toHaveText` expected `'Enter a whole number from 0 to 16.'` _(literal)_
    - :774 `toContainText` expected `'mod 17 = 3'` _(literal)_
- `batch slots cannot be silently removed, rounded or truncated` — e2e/claims.spec.ts:777
    - :782 `toContainText` expected `'Encrypted A'` _(literal)_
    - :784 `toHaveText` expected `'Encrypt both batches first.'` _(literal)_
    - :788 `toContainText` expected `'[1, 0]'` _(literal)_
    - :791 `toHaveText` expected `'Add the batches first.'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1910 bytes)
- `scripts/challenge-mutations.mjs` (1448 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23955 bytes):

```markdown
## What It Is

FHE Arena runs a live toy of **BFV** (Brakerski; Fan-Vercauteren, 2012) — one of the two most widely deployed integer Fully Homomorphic Encryption schemes — and **compares** it against its close relative **BGV** (Brakerski-Gentry-Vaikuntanathan, 2012) in the tables and prose. Only BFV is implemented as a runnable engine here; BGV is discussed for contrast, not executed. Both schemes encrypt integers and support addition and multiplication directly on ciphertexts, allowing a server to compute on encrypted data without ever decrypting it. The central challenge is the noise budget: every operation adds noise to the ciphertext, and when noise exceeds a threshold, decryption fails. BGV manages this via **modulus switching**, dropping to a smaller modulus level by level to keep relative noise in check; BFV instead is **scale-invariant** — the plaintext rides in the high-order bits (Δ = ⌊q/t⌋) and the scaling factor holds the noise-to-modulus ratio steady, so no per-level modulus switching is required. *Rescaling* is CKKS's technique, and it manages the plaintext **scale**, not noise alone. This demo is the integer FHE companion to Blind Oracle (TFHE bit-level FHE).

> **Honesty note.** The live engine is a *toy* BFV over real negacyclic ring arithmetic at insecure parameters (n=64, t=17, q=65537). It samples randomness with `Math.random()` (not cryptographically secure) and does **not** implement production BFV *SIMD batching*: values are packed into polynomial **coefficient** slots, so batched **addition** is genuinely slot-wise, but multiplication is a negacyclic convolution that mixes slots — unlike real CRT/NTT-slot SIMD. BGV is not a second live engine. Everything the demo *computes* (encrypt/decrypt, add, multiply with BFV scale correction → relinearize, noise budgets, the vote tally) is real and unit-tested; nothing is faked.
```

Full README: https://github.com/systemslibrarian/crypto-lab-fhe-arena/blob/HEAD/README.md

---

## Paillier Gate

- **slug**: `crypto-lab-paillier-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-paillier-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-paillier-gate/
- **commit_sha**: `27dcfa036a51c2c3eb684de650b1fa574b57e5c9` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: HOMOMORPHIC | MPC & THRESHOLD  ·  **level**: advanced  ·  **--accent**: #56d5c3
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Paillier  — _read from src/main.ts_

**Subtitle**: Additively Homomorphic · Public-Key Encryption  — _read from src/main.ts_

**Description**: Generate a keypair, encrypt separate numbers, then add and scale those ciphertexts so decrypting only the combined result reveals the final sum.  — _read from src/main.ts_

**Why it matters**: Paillier can let a separate aggregator combine ciphertexts without opening individual inputs. This single-page lesson intentionally holds learner inputs and the private key so it can verify the arithmetic; it models separated roles rather than creating that confidentiality boundary itself.  — _read from src/main.ts_

**Card copy**: Add numbers while they stay encrypted with Paillier's cryptosystem, tally without decrypting anything, and see its links to voting systems and GG20 threshold ECDSA.

**Chips**: Paillier · Additive HE · Private Voting · Aggregation

**Implements**: HMAC `src/ballots.ts:67`, Paillier `src/aggregation.ts:1`, SHA-256 `src/ballots.ts:67`

**Attacks shown**: Ciphertext malleability `src/main.ts:1428`, Discrete log `src/main.ts:154`, Factoring `src/factor.worker.ts:50`, Side-channel (unspecified) `README.md:36`

**Comment-only (named in code comments, not executed)**: BIKE `src/ballots.ts:60`, SHA-1 `src/ballots.ts:61`

**References**: BFV, BGV, EC point arithmetic, ECDSA, ElGamal, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44586-2_9` — first seen README.md:173 (2×)
- `10.1007/3-540-44987-6_18` — first seen README.md:175 (2×)
- `10.1007/3-540-45472-1_7` — first seen README.md:174 (2×)
- `10.1007/3-540-48910-X_16` — first seen README.md:168 (2×)
- `10.1007/BF01933190` — first seen README.md:170 (2×)
- `10.1007/BF01933667` — first seen README.md:169 (2×)
- `10.1109/csf.2011.27` — first seen README.md:172 (2×)
- `10.1145/103418.103474` — first seen README.md:171 (2×)
- `doi.org/10.1007/3-540-44586-2_9` — first seen README.md:173 (3×)
- `doi.org/10.1007/3-540-44987-6_18` — first seen README.md:175 (2×)
- `doi.org/10.1007/3-540-45472-1_7` — first seen README.md:174 (2×)
- `doi.org/10.1007/3-540-48910-X_16` — first seen README.md:168 (3×)
- `doi.org/10.1007/BF01933190` — first seen README.md:170 (2×)
- `doi.org/10.1007/BF01933667` — first seen README.md:169 (2×)
- `doi.org/10.1109/csf.2011.27` — first seen README.md:172 (2×)
- `doi.org/10.1145/103418.103474` — first seen README.md:171 (2×)
- `EUROCRYPT ’99` — first seen README.md:168 (2×)
- `EUROCRYPT 2001` — first seen README.md:175 (2×)
- `RFC 4231` — first seen src/ballots.ts:58 (10×)
- `rfc4231` — first seen tests/rfc4231-vectors.ts:4 (2×)
- `SP 800-57` — first seen src/main.ts:1605 (1×)

**README — What Can Go Wrong**:

```text
- The implementation uses small educational key sizes and does not constant-time its modular arithmetic, so its modular exponentiation can leak secrets through timing or other side channels.
- Reusing or omitting the fresh randomness `r` in `c = gᵐ · rᴺ mod N²` makes encryption deterministic and breaks semantic security.
- Additive homomorphism is also malleability: anyone holding a ciphertext can add to it or rescale it, so Paillier alone provides no integrity and needs separate authentication.
- Plaintexts must stay below the modulus `N`; a sum at or above `N` decrypts to the correct residue, which differs from its ordinary integer sum.
- Weak prime generation for `p` and `q`, or too small a modulus, lets an attacker factor `N` and recover the private key.
- A MAC over this demo's voter identifier and ciphertext does not establish voter eligibility, prove that a plaintext is 0 or 1, prevent replay across election contexts, distribute decryption trust, or provide availability and public auditability.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (14478 bytes)
- `mutation-evidence.json` (9674 bytes)
- `scripts/challenge-mutations.mjs` (8979 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/claim-mutations.mjs` (7250 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20323 bytes):

```markdown
## What It Is

crypto-lab-paillier-gate is a browser demo of the Paillier probabilistic, additively homomorphic cryptosystem implemented in TypeScript with BigInt arithmetic. In a protocol that separates data owners, the ciphertext aggregator, and authorized key holders, Paillier can combine encrypted values before an authorized party decrypts the final modular total. This single-page lesson intentionally sees the learner's inputs and owns the private key so it can verify every result; it models those separated roles rather than providing that confidentiality boundary itself. It demonstrates key generation, encryption, decryption, rerandomization, encrypted addition, and their limits, but it is not an audited production cryptography library. In the **Challenge**, students write the ballot attack themselves in Python and measure how often it works.
```

Full README: https://github.com/systemslibrarian/crypto-lab-paillier-gate/blob/HEAD/README.md

---
