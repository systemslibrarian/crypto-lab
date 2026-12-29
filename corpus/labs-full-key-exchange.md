# Crypto Lab audit corpus — KEY EXCHANGE

Generated 2026-12-29T22:27:46.771Z from 22 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Ratchet Wire

- **slug**: `crypto-lab-ratchet-wire`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ratchet-wire
- **live**: https://systemslibrarian.github.io/crypto-lab-ratchet-wire/
- **commit_sha**: `c43d0186ff744c3c6f64c41b198a37a00c25251b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: Ratchet Wire  — _read from ratchet-wire/index.html_

**Subtitle**: Double Ratchet · Classical and hybrid session setup  — _read from ratchet-wire/index.html_

**Description**: Send messages over an untrusted channel and watch the symmetric and DH ratchets advance the keys step by step, live.  — _read from ratchet-wire/index.html_

**Why it matters**: See how a conversation replaces its encryption keys. Compare classical setup with a real post-quantum KEM, then learn why current Signal also uses a continuing post-quantum ratchet.  — _read from ratchet-wire/index.html_

**Card copy**: Set up a chat key two ways, classical X3DH and a hybrid with real ML-KEM-1024, then send messages through the Double Ratchet. Explains the post-quantum ratchet used by current Signal.

**Chips**: Double Ratchet · X25519 · HKDF · AES-256-GCM

**Implements**: AES `ratchet-wire/src/crypto/double-ratchet.ts:309`, AES-GCM `ratchet-wire/src/crypto/double-ratchet.ts:300`, Diffie-Hellman `ratchet-wire/src/crypto/dh-ratchet.ts:72`, Double Ratchet `ratchet-wire/src/main.ts:8`, Ed25519 `ratchet-wire/src/crypto/ed25519.ts:25`, HKDF `ratchet-wire/src/crypto/hkdf.ts:32`, ML-KEM `ratchet-wire/src/crypto/hybrid-session.ts:11`, PQXDH `ratchet-wire/src/crypto/hybrid-session.ts:92`, SHA-256 `ratchet-wire/src/crypto/hkdf.ts:53`, X25519 `ratchet-wire/src/crypto/dh-ratchet.ts:20`, X3DH `ratchet-wire/src/crypto/session-init.ts:151`

**Attacks shown**: Man-in-the-middle `ratchet-wire/src/main.ts:494`, Nonce reuse `README.md:24`, Side-channel (unspecified) `ratchet-wire/README.md:10`

**Comment-only (named in code comments, not executed)**: EdDSA `ratchet-wire/src/crypto/ed25519.ts:4`, HMAC `ratchet-wire/src/crypto/hkdf.ts:2`

**References**: ECDH, EdDSA, Kyber, MLS, Noise protocol, X448

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/eurosp.2017.27` — first seen README.md:101 (2×)
- `10.1109/sp63933.2026.00120` — first seen README.md:102 (2×)
- `10.1145/1029179.1029200` — first seen README.md:104 (2×)
- `10.1145/3372297.3423354` — first seen README.md:103 (2×)
- `10.17487/RFC5869` — first seen README.md:106 (2×)
- `10.17487/RFC7748` — first seen README.md:105 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:107 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:108 (2×)
- `doi.org/10.1109/eurosp.2017.27` — first seen README.md:101 (2×)
- `doi.org/10.1109/sp63933.2026.00120` — first seen README.md:102 (2×)
- `doi.org/10.1145/1029179.1029200` — first seen README.md:104 (2×)
- `doi.org/10.1145/3372297.3423354` — first seen README.md:103 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:106 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:105 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:107 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:108 (2×)
- `ePrint 2026/3014` — first seen README.md:81 (2×)
- `ePrint 2026/727` — first seen README.md:77 (2×)
- `eprint.iacr.org/2026/3014` — first seen README.md:81 (2×)
- `eprint.iacr.org/2026/727` — first seen README.md:77 (2×)
- `FIPS 203` — first seen README.md:69 (5×)
- `FIPS203` — first seen README.md:71 (1×)
- `NIST SP 800-38D` — first seen README.md:108 (2×)
- `RFC 5869` — first seen README.md:106 (8×)
- `RFC 7748` — first seen README.md:105 (6×)
- `RFC 8032` — first seen ratchet-wire/src/crypto/ed25519.ts:4 (1×)
- `rfc5869` — first seen ratchet-wire/index.html:1072 (2×)
- `rfc7748` — first seen ratchet-wire/index.html:1078 (2×)
- `rfc8032` — first seen ratchet-wire/src/crypto/ed25519.ts:5 (1×)

**Stated limitations (page)**:

- _(disclaimer, ratchet-wire/index.html)_ ⚠️ Educational demo — not for production. Ratchet Wire exists to teach how the Double Ratchet works. It runs entirely in your browser with no real contacts, servers, or network traffic. Don't use this code to protect real secrets: it is unaudited, keeps no persistent state, uses a simplified identity model (separate Ed25519 + X25519 keys rather than XEdDSA), and does not address the many side-channels and operational concerns a real messenger must. For genuine end-to-end encryption, use a vetted library such as libsignal(opens in new tab).
- _(disclaimer, ratchet-wire/index.html)_ Classical-mode deviation — the F prefix is omitted. Real X3DH does not hash the DH outputs bare. X3DH §2.2(opens in new tab) defines KDF(KM) = HKDF(F ‖ KM, …), where F is 32 bytes of 0xFF for X25519 (57 bytes for X448). F is there for cryptographic domain separation with XEdDSA. This demo computes HKDF(DH1 ‖ DH2 ‖ DH3 ‖ DH4) with no F prefix, so the shared secret shown above is not the secret a spec-conformant X3DH would derive from the same keys — this demo is not interoperable with real X3DH or libsignal. Classical-mode keys reflect this legacy demo KDF. Hybrid mode includes the F prefix and a separate parameter-specific label.

**README — What Can Go Wrong**:

```text
- **Unauthenticated identity keys.** The handshake here does verify Bob's signed pre-key against his Ed25519 identity key and aborts if that signature fails, but the identity key itself arrives in-band; without pinning or comparing it out-of-band, an active attacker who substitutes the whole bundle can still mount a man-in-the-middle on the initial session setup.
- **Skipped-message key growth.** Out-of-order or dropped messages force the receiver to store skipped message keys; without a cap, an attacker can flood gaps and exhaust memory (a denial-of-service vector).
- **AES-256-GCM nonce reuse.** If a per-message key and nonce pair ever repeats, GCM's confidentiality and tag-forgery resistance collapse, so each message key must be used exactly once.
- **No post-compromise recovery without a DH step.** Forward secrecy is limited to earlier keys no longer retained. Recovery after compromise requires fresh uncompromised DH material; until then a stolen chain key keeps decrypting new messages.
- **Weak randomness defeats the ratchet.** The whole construction depends on unpredictable X25519 key pairs; a broken RNG makes ratcheting cosmetic and exposes keys regardless of the math.
```

**Claims tested** (ratchet-wire/e2e/claims.spec.ts, 8 test(s)):

- `(assertions outside a test block)` — ratchet-wire/e2e/claims.spec.ts:60
    - :60 `toHaveCount` expected `1` _(literal)_
- `Owl / Signal research note (ePrint 2026/3014)` — ratchet-wire/e2e/claims.spec.ts:64
- `(a) cites the source ID with the official ePrint link` — ratchet-wire/e2e/claims.spec.ts:69
    - :71 `expect` expected _no expected value_ _(none)_
    - :72 `expect` expected _no expected value_ _(none)_
    - :73 `expect` expected _no expected value_ _(none)_
    - :77 `expect` expected _no expected value_ _(none)_
    - :79 `toMatch` expected `/opencryptology|utm_/` _(regex)_
- `(b) carries the date and classification label` — ratchet-wire/e2e/claims.spec.ts:83
    - :85 `expect` expected _no expected value_ _(none)_
    - :86 `expect` expected _no expected value_ _(none)_
- `(c) states the scope caveats the paper gives` — ratchet-wire/e2e/claims.spec.ts:89
    - :91 `expect` expected _no expected value_ _(none)_
    - :92 `expect` expected _no expected value_ _(none)_
    - :93 `expect` expected _no expected value_ _(none)_
    - :94 `expect` expected _no expected value_ _(none)_
    - :95 `expect` expected _no expected value_ _(none)_
    - :96 `expect` expected _no expected value_ _(none)_
    - :97 `expect` expected _no expected value_ _(none)_
- `(d) no break/insecure wording next to a standardized primitive` — ratchet-wire/e2e/claims.spec.ts:100
    - :103 `toMatch` expected `BREAK_WORDS` _(expression)_
- `(e) lab outputs are unchanged apart from the note` — ratchet-wire/e2e/claims.spec.ts:107
    - :115 `toBeVisible` expected _no expected value_ _(none)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :117 `toHaveCount` expected `references.length` _(expression)_
    - :122 `toHaveAttribute` expected `'href', href` _(expression)_
    - :123 `toHaveText` expected `linkText` _(expression)_
    - :124 `toBe` expected _no expected value_ _(none)_
    - :136 `toHaveCount` expected `1` _(literal)_
    - :137 `toBe` expected _no expected value_ _(none)_
    - :140 `toHaveText` expected `['01', '02', '03', '04', '05', '06', '07', '08', '09']` _(expression)_
    - :144 `toHaveCount` expected `1` _(literal)_
    - :154 `expect` expected _no expected value_ _(none)_
    - :155 `toBe` expected `baseline.sha256` _(expression)_
    - :156 `toBe` expected `baseline.textContentSha256` _(expression)_
- `(f) README carries the same citation` — ratchet-wire/e2e/claims.spec.ts:160
    - :162 `expect` expected _no expected value_ _(none)_
    - :163 `expect` expected _no expected value_ _(none)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :165 `expect` expected _no expected value_ _(none)_
    - :166 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_

**Mutation records** (3 file(s)):

- `ratchet-wire/mutation-evidence-challenge.json` (1916 bytes)
- `ratchet-wire/scripts/challenge-mutations.mjs` (1508 bytes)
- `ratchet-wire/scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19931 bytes):

```markdown
## What It Is

Ratchet Wire is a browser-based demonstration of the classical Double Ratchet with selectable simplified X3DH or real ML-KEM-1024 hybrid session setup. It uses X25519 for key agreement, HKDF-SHA256 for key derivation, and AES-256-GCM for encryption. It shows how two parties keep deriving fresh keys while exchanging messages over an untrusted channel. The algorithm solves the problem of end-to-end message confidentiality with forward secrecy and break-in recovery after a state compromise. Its security model is hybrid: asymmetric key agreement establishes and refreshes shared secrets, while symmetric ratchets derive per-message encryption keys.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ratchet-wire/blob/HEAD/README.md

---

## Hybrid Wire

- **slug**: `crypto-lab-hybrid-wire`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hybrid-wire
- **live**: https://systemslibrarian.github.io/crypto-lab-hybrid-wire/
- **commit_sha**: `b3f8ebe6c758302bdb14c906e0fe9aa53cf7f8b8` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, claims, verification

**Name (H1)**: Hybrid Wire  — _read from demos/hybrid-wire/src/main.ts_

**Subtitle**: X25519 + ML-KEM-768 · HKDF combiner  — _read from demos/hybrid-wire/src/main.ts_

**Description**: Step through a live hybrid handshake that runs a classical X25519 exchange alongside an ML-KEM-768 encapsulation, then mixes both secrets through HKDF into one AES-256-GCM session key.  — _read from demos/hybrid-wire/src/main.ts_

**Why it matters**: Quantum computers exist today. A fault-tolerant machine can still be too small or slow for Q-Day, when it could compromise an exchange like X25519 at real key sizes. Mixing in ML-KEM aims to keep recorded traffic private even then.  — _read from demos/hybrid-wire/src/main.ts_

**Card copy**: Combine classical X25519 and post-quantum ML-KEM-768 in a teaching handshake, then chat over it. Compare its key combiner with TLS 1.3's standard hybrid; this demo does not interoperate with real TLS.

**Chips**: X25519 · ML-KEM-768 · HKDF-SHA256 · AES-256-GCM

**Implements**: AES `demos/hybrid-wire/src/crypto/security.ts:50`, AES-GCM `demos/hybrid-wire/src/crypto/security.ts:52`, HKDF `demos/hybrid-wire/src/crypto/hybrid.ts:59`, ML-KEM `demos/hybrid-wire/src/crypto/mlkem768.ts:12`, X25519 `demos/hybrid-wire/src/crypto/x25519.ts:17`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `demos/hybrid-wire/src/main.ts:602`, SHA-256 `demos/hybrid-wire/src/crypto/hybrid.ts:36`, TLS 1.3 `demos/hybrid-wire/src/crypto/hybrid.ts:37`

**References**: Diffie-Hellman, Dilithium, Double Ratchet, ECDH, Ed25519, Kyber, PQXDH, Pairing, SHA-256, SHA-512, Serpent, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-031-30589-4_15` — first seen README.md:103 (2×)
- `10.1007/978-3-319-76578-5_7` — first seen README.md:107 (2×)
- `10.1137/S0097539795293172` — first seen README.md:102 (2×)
- `10.17487/RFC10024` — first seen README.md:109 (2×)
- `10.17487/RFC5869` — first seen README.md:106 (2×)
- `10.17487/RFC7748` — first seen README.md:105 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:104 (2×)
- `10.62056/a3qj89n4e` — first seen README.md:108 (2×)
- `doi.org/10.1007/978-3-031-30589-4_15` — first seen README.md:103 (2×)
- `doi.org/10.1007/978-3-319-76578-5_7` — first seen README.md:107 (3×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:102 (2×)
- `doi.org/10.17487/RFC10024` — first seen README.md:109 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:106 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:105 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:104 (2×)
- `doi.org/10.62056/a3qj89n4e` — first seen README.md:108 (3×)
- `EUROCRYPT 2023` — first seen README.md:103 (2×)
- `FIPS 203` — first seen README.md:104 (5×)
- `NIST SP 800-56C Rev. 2` — first seen demos/hybrid-wire/src/main.ts:887 (1×)
- `RFC 10024` — first seen README.md:30 (7×)
- `RFC 5869` — first seen README.md:106 (2×)
- `RFC 7748` — first seen README.md:105 (2×)
- `RFC 9954` — first seen README.md:33 (5×)
- `rfc10024` — first seen README.md:30 (5×)
- `rfc9954` — first seen README.md:33 (5×)

**README — What Can Go Wrong**:

```text
- Reusing a message number with the same session key reuses an AES-GCM IV. The sender reserves each number before asynchronous encryption, burns it after errors and discards stale results when the session changes. A reset invalidates the old session before resetting its counter; new sessions use newly established keys.
- Combining the two shared secrets badly. XOR-ing or truncating raw secrets can void the security argument; the secrets must flow through a sound KDF (HKDF here) that binds both wires.
- Larger handshake messages. The added ML-KEM-768 key and ciphertext (+2,272 bytes vs X25519) can push a ClientHello past one packet and trip middlebox ossification on old network gear.
- Treating the hybrid as twice as strong. It is a hedge, not a multiplier: it survives a break of either wire, but a flaw in the combiner or in either implementation can still sink the session.
- Mismatched parameters or versions between peers. If the two ends disagree on the KEM parameter set or the HKDF/transcript binding, key agreement fails or, worse, silently weakens.
- Carrying the classical wire forever. Hybrid is a migration tool; the plan should include moving to PQ-native once ML-KEM has more cryptanalytic maturity.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `demos/hybrid-wire/mutation-evidence-challenge.json` (1902 bytes)
- `demos/hybrid-wire/scripts/challenge-mutations.mjs` (1555 bytes)
- `demos/hybrid-wire/scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14237 bytes):

```markdown
## What It Is

This project is a browser teaching demo of a hybrid key exchange that combines X25519 and ML-KEM-768, then derives a session key with HKDF-SHA-256 for AES-256-GCM message encryption. It illustrates the transition problem where systems need confidentiality against both classical and future quantum-capable adversaries. The design is asymmetric and post-quantum-hybrid: two independent key-establishment wires are combined into one session key. Under the demo's passive, one-component-compromised model, its security goal is that the session key remains protected if either X25519 or ML-KEM-768 remains secure. The demo does not authenticate peers.

In the **Challenge**, students write a Python rule that predicts which of six recorded sessions an attacker can decrypt after it recovered a mix of keys and secrets. The lab then runs all six handshakes and lets the attacker try.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hybrid-wire/blob/HEAD/README.md

---

## Curve Lens

- **slug**: `crypto-lab-curve-lens`
- **repo**: https://github.com/systemslibrarian/crypto-lab-curve-lens
- **live**: https://systemslibrarian.github.io/crypto-lab-curve-lens/
- **commit_sha**: `880c0a0dfb477e9967b53c1272af53ba0fa7dbc0` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE  ·  **level**: intermediate  ·  **--accent**: #b04f21
- **MISSING FIELDS**: verification

**Name (H1)**: Curve Lens  — _read from src/ui.ts_

**Subtitle**: Elliptic curves · group law · ECDH  — _read from src/ui.ts_

**Description**: Explore the finite-field group law by adding points and running scalar multiplication on a toy curve, then agree on a shared secret with ECDH across real P-256, Curve25519, secp256k1, and brainpoolP256r1.  — _read from src/ui.ts_

**Why it matters**: Elliptic curves appear in web connections, messaging, and transaction signatures. These protocols rely on assumptions about the chosen curve and parameters. Follow the arithmetic here, and read the dated policy and advisory facts separately.  — _read from src/ui.ts_

**Card copy**: Add and multiply points and run live ECDH across curve families. Recompute curve seed provenance, then distinguish NSA inventory status, Chrome CA-key policy and EF advisory status in the December 2026 notice.

**Chips**: brainpoolP256r1 · Curve25519 · ECDH · P-256

**Implements**: EC point arithmetic `src/curve.ts:105`, ECDH `src/realcurve.ts:313`, P-256 `src/realcurve.ts:1`, secp256k1 `src/realcurve.ts:90`, X25519 `src/realcurve.ts:257`

**Attacks shown**: Brute force `src/ui.ts:607`, Discrete log `src/curve.ts:349`, Side-channel (unspecified) `README.md:35`, Timing side-channel `README.md:35`

**Comment-only (named in code comments, not executed)**: ECDSA `src/sleeve.ts:151`, HKDF `src/realcurve.ts:67`, SHA-1 `src/sleeve.ts:140`

**References**: AES, ChaCha20, Diffie-Hellman, Double Ratchet, ECDSA, Ed25519, Ed448, HKDF, Kuznyechik, ML-KEM, MLS, Montgomery ladder, PQXDH, RSA, Schnorr, Shor's algorithm, TLS 1.3, WebAuthn, X3DH, X448

**Standards body**: IETF, NIST, SECG

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/11745853_14` — first seen README.md:129 (2×)
- `10.1007/3-540-39799-X_31` — first seen README.md:130 (2×)
- `10.1007/3-540-68697-5_9` — first seen README.md:137 (2×)
- `10.1007/3-540-69053-0_18` — first seen README.md:136 (2×)
- `10.1007/s10623-015-0146-7` — first seen README.md:138 (2×)
- `10.1090/s0025-5718-1978-0491431-9` — first seen README.md:135 (2×)
- `10.17487/RFC5639` — first seen README.md:131 (2×)
- `10.17487/RFC7748` — first seen README.md:128 (2×)
- `10.6028/nist.sp.800-186` — first seen README.md:127 (2×)
- `CRYPTO ’85` — first seen README.md:130 (2×)
- `CRYPTO ’96` — first seen README.md:137 (2×)
- `doi.org/10.1007/11745853_14` — first seen README.md:129 (2×)
- `doi.org/10.1007/3-540-39799-X_31` — first seen README.md:130 (2×)
- `doi.org/10.1007/3-540-68697-5_9` — first seen README.md:137 (2×)
- `doi.org/10.1007/3-540-69053-0_18` — first seen README.md:136 (2×)
- `doi.org/10.1007/s10623-015-0146-7` — first seen README.md:138 (2×)
- `doi.org/10.1090/s0025-5718-1978-0491431-9` — first seen README.md:135 (2×)
- `doi.org/10.17487/RFC5639` — first seen README.md:131 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:128 (2×)
- `doi.org/10.6028/nist.sp.800-186` — first seen README.md:127 (2×)
- `doi.org/10.6028/NIST.SP.800-56Ar3` — first seen README.md:82 (1×)
- `ePrint 2026/3020` — first seen README.md:71 (2×)
- `ePrint 2026/3145` — first seen README.md:71 (2×)
- `eprint.iacr.org/2026/3145` — first seen README.md:71 (2×)
- `EUROCRYPT ’97` — first seen README.md:136 (2×)
- `FIPS 186-4` — first seen README.md:115 (7×)
- `FIPS 186-5` — first seen README.md:117 (2×)
- `FIPS 203` — first seen README.md:62 (1×)
- `NIST SP 800-186` — first seen README.md:115 (6×)
- `NIST SP 800-56A` — first seen src/realcurve.ts:63 (1×)
- `NIST SP 800-56A Rev. 3` — first seen README.md:82 (1×)
- `RFC 10024` — first seen README.md:58 (2×)
- `RFC 5639` — first seen README.md:11 (24×)
- `RFC 5903` — first seen README.md:69 (5×)
- `RFC 7027` — first seen README.md:11 (14×)
- `RFC 7748` — first seen README.md:69 (18×)
- `RFC 8032` — first seen README.md:133 (2×)
- `RFC 9846` — first seen README.md:58 (3×)
- `rfc10024` — first seen README.md:58 (2×)
- `RFC5639` — first seen src/brainpool.ts:32 (13×)
- `RFC7027` — first seen src/brainpool.ts:50 (13×)
- `rfc7748` — first seen README.md:81 (17×)
- `rfc8032` — first seen README.md:133 (3×)
- `rfc9846` — first seen README.md:58 (2×)
- `SP 800-186` — first seen README.md:117 (3×)
- `SP 800-56A` — first seen README.md:69 (4×)

**README — What Can Go Wrong**:

```text
- **Low-order peer input in X25519.** A small-order public input removes the other party's contribution: the clamped X25519 operation has an all-zero raw output, not a shared value that reveals bits of its private scalar. An implementation may reject this result, as the library used here does. Protocols must not assume contributory behavior; [RFC 7748 §§6.1 and 7](https://www.rfc-editor.org/rfc/rfc7748.html#section-7) permits an all-zero check and explains why a KDF may need to bind both public keys. Panel 5 exchanges self-generated valid public keys and does not accept an attacker-chosen input.
- **Reuse of ephemeral scalars.** Generate a fresh private scalar for each ephemeral exchange and erase it when the protocol allows. If a reused scalar is later exposed, recordings of exchanges that used it can expose their shared secrets. The protocol and the types of compromised keys determine which sessions are affected. See [NIST SP 800-56A Rev. 3 §5.6.3.3](https://doi.org/10.6028/NIST.SP.800-56Ar3) and [RFC 9846 Appendix F.1](https://www.rfc-editor.org/rfc/rfc9846#appendix-F.1).
- **Scalar generation from a weak RNG.** The security of the entire scheme depends on the private scalar being drawn from a cryptographically uniform distribution. A biased or predictable RNG (e.g., a seeded PRNG, `Math.random()`) reduces the effective key space and makes the scalar recoverable.
- **Timing side-channel in scalar multiplication.** A variable-time double-and-add loop leaks secret scalar bits through execution timing. @noble/curves aims for algorithmic constant-time behavior, but JavaScript BigInt, JIT and GC do not provide an end-to-end timing guarantee. The UI reports algorithm and public parameter size, not measured iterations. See the [noble-curves security documentation](https://github.com/paulmillr/noble-curves#security).
- **Conflating the shared point with a symmetric key.** The x-coordinate of the ECDH shared point is not uniformly distributed and must be passed through a KDF (e.g., HKDF) before use as an AES or ChaCha20 key. Using the raw coordinate directly is a protocol error present in numerous real-world implementations.
```

**Claims tested** (e2e/claims.spec.ts, 21 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:36
    - :36 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:58
    - :58 `toHaveClass` expected `/is-active/` _(regex)_
- `Panel 1: the finite-field sum, its derivation and its summary all name the same plotted point` — e2e/claims.spec.ts:63
    - :70 `expect` expected _no expected value_ _(none)_
    - :76 `expect` expected _no expected value_ _(none)_
    - :77 `toBe` expected `points.length + 1` _(expression)_
    - :92 `expect` expected _no expected value_ _(none)_
    - :93 `expect` expected _no expected value_ _(none)_
    - :100 `expect` expected _no expected value_ _(none)_
    - :108 `expect` expected _no expected value_ _(none)_
    - :109 `expect` expected _no expected value_ _(none)_
    - :110 `toBe` expected `'(${x3![1]}, ${y3![1]})'` _(expression)_
    - :115 `expect` expected _no expected value_ _(none)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :117 `expect` expected _no expected value_ _(none)_
    - :118 `toBe` expected `prime` _(expression)_
    - :121 `expect` expected _no expected value_ _(none)_
- `Panel 1: adding a point to its own reflection reaches O and names the vertical line as the cause` — e2e/claims.spec.ts:124
    - :138 `expect` expected _no expected value_ _(none)_
    - :144 `toHaveText` expected `'O'` _(literal)_
    - :146 `toContainText` expected `'vertical'` _(literal)_
    - :147 `toContainText` expected `'P + Q = O (point at infinity)'` _(literal)_
    - :151 `expect` expected _no expected value_ _(none)_
- `Panel 1: a shared link reproduces the selection and the sum it produced` — e2e/claims.spec.ts:154
    - :175 `toHaveText` expected `/Link copied|Copy failed/` _(regex)_
    - :178 `expect` expected _no expected value_ _(none)_
    - :184 `expect` expected _no expected value_ _(none)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :186 `expect` expected _no expected value_ _(none)_
- `Panel 2: the runtime verification suite passes and its glyph matches its announcement` — e2e/claims.spec.ts:191
    - :198 `expect` expected _no expected value_ _(none)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :209 `expect` expected _no expected value_ _(none)_
    - :210 `toMatch` expected _no expected value_ _(none)_
    - :213 `toBe` expected `'✓'` _(literal)_
    - :217 `expect` expected _no expected value_ _(none)_
    - :218 `toContainText` expected _no expected value_ _(none)_
    - :221 `expect` expected _no expected value_ _(none)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :223 `expect` expected _no expected value_ _(none)_
- `Panel 2: the double-and-add trace chains and its final accumulator is the headline k·G` — e2e/claims.spec.ts:226
    - :231 `toHaveText` expected `'13 · G'` _(literal)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :247 `toBe` expected _no expected value_ _(none)_
    - :251 `toBe` expected `'O'` _(literal)_
    - :259 `toBe` expected `steps.length` _(expression)_
    - :260 `toBe` expected `bits.length` _(expression)_
    - :261 `toBe` expected `[...bits].filter((bit) => bit === '1').length` _(expression)_
    - :264 `toBe` expected `headline` _(expression)_
- `Panel 2: each rejected scalar reaches the error card naming its own cause, and a good one clears it` — e2e/claims.spec.ts:267
    - :272 `toHaveClass` expected `/is-active/` _(regex)_
    - :279 `toBeVisible` expected _no expected value_ _(none)_
    - :280 `toContainText` expected `'Scalar must be in [1, n-1] for P-256.'` _(literal)_
    - :282 `toContainText` expected `'Public point (x, y)'` _(literal)_
    - :283 `toHaveCount` expected `0` _(literal)_
    - :289 `toContainText` expected `'Scalar must be in [1, n-1] for P-256.'` _(literal)_
    - :294 `toContainText` expected `'Curve25519 real mode expects a 32-byte scalar in hex.'` _(literal)_
    - :298 `toContainText` expected `'Hex input must contain an even number of hexadecimal'` _(literal)_
    - :302 `toHaveCount` expected `0` _(literal)_
    - :303 `toContainText` expected `'32-byte u-coordinate'` _(literal)_
    - :305 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
- `Panel 3: the recovered scalar reproduces the published challenge point and the step count equals k` — e2e/claims.spec.ts:310
    - :317 `expect` expected _no expected value_ _(none)_
    - :321 `toMatch` expected `POINT` _(expression)_
    - :324 `toContainText` expected `'Press'` _(literal)_
    - :327 `toContainText` expected `'Solved', { timeout: 30_000 }` _(expression)_
    - :334 `toBe` expected `k` _(expression)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :341 `expect` expected _no expected value_ _(none)_
    - :342 `toBe` expected `publishedQ` _(expression)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :344 `expect` expected _no expected value_ _(none)_
- `Panel 3: "New secret" clears the solved verdict and the search re-arms against the new challenge` — e2e/claims.spec.ts:347
    - :356 `toContainText` expected `'Solved', { timeout: 30_000 }` _(expression)_
    - :360 `toContainText` expected `'Solved'` _(literal)_
    - :361 `toContainText` expected `'Press'` _(literal)_
    - :369 `toContainText` expected `'Solved', { timeout: 30_000 }` _(expression)_
    - :371 `toBe` expected `newQ` _(expression)_
    - :372 `expect` expected _no expected value_ _(none)_
- `Panel 5 (toy): a·B, b·A and the shared-dot verdict are one and the same point` — e2e/claims.spec.ts:377
    - :396 `toBe` expected `b` _(expression)_
    - :397 `toBe` expected `bPublic` _(expression)_
    - :401 `toBe` expected `aB` _(expression)_
    - :403 `toBe` expected `'✓ Both reach ${aB}'` _(expression)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :411 `toBe` expected `true` _(expression)_
    - :415 `toContainText` expected `'secret a ='` _(literal)_
    - :419 `expect` expected _no expected value_ _(none)_
- `Panel 5 (real): the shared secret equals both parties’ own values on every curve` — e2e/claims.spec.ts:435
    - :457 `toBe` expected _no expected value_ _(none)_
    - :460 `toBe` expected `bobPublic` _(expression)_
    - :462 `toBe` expected `bobShared` _(expression)_
    - :463 `toBe` expected _no expected value_ _(none)_
    - :466 `toContainText` expected `'✓ Yes — both parties derived the same secret'` _(literal)_
    - :467 `toHaveClass` expected `/is-error/` _(regex)_
    - :470 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :471 `expect` expected _no expected value_ _(none)_
    - :477 `toBe` expected `true` _(expression)_
    - :478 `toBe` expected `130` _(literal)_
    - :483 `toMatch` expected `/^04[0-9a-f]{128}$/` _(regex)_
    - :484 `toBe` expected `headline` _(expression)_
    - :485 `toBe` expected `headline` _(expression)_
    - :486 `toContainText` expected `'x-coordinate alone'` _(literal)_
    - :489 `toContainText` expected `'there is no y to discard'` _(literal)_
    - :493 `toContainText` expected `'In production Z is run through a KDF'` _(literal)_
    - :497 `toHaveText` expected `headline` _(expression)_
    - :501 `toBe` expected `nextBob` _(expression)_
    - :502 `toBe` expected `nextAlice` _(expression)_
    - :503 `toContainText` expected `'✓ Yes'` _(literal)_
    - :508 `expect` expected _no expected value_ _(none)_
    - :514 `toContainText` expected `'Teaching view'` _(literal)_
    - :515 `toContainText` expected _no expected value_ _(none)_
- `no element carrying the hidden attribute is actually rendered` — e2e/claims.spec.ts:527
    - :539 `toEqual` expected `[]` _(expression)_
- `Panel 1 (reals): the chord really passes through P, Q and the third point, which reflects onto the sum` — e2e/claims.spec.ts:561
    - :566 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :567 `toHaveClass` expected `/is-active/` _(regex)_
    - :568 `toBeVisible` expected _no expected value_ _(none)_
    - :602 `toContainText` expected `'P+Q'` _(literal)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :608 `toHaveLength` expected `4` _(literal)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :627 `toHaveLength` expected `1` _(literal)_
    - :628 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :630 `expect` expected _no expected value_ _(none)_
    - :631 `expect` expected _no expected value_ _(none)_
    - :634 `expect` expected _no expected value_ _(none)_
    - :642 `expect` expected _no expected value_ _(none)_
    - :647 `expect` expected _no expected value_ _(none)_
    - :648 `expect` expected _no expected value_ _(none)_
- `Panel 3: the security-scale note is consistent with itself AND with arithmetic` — e2e/claims.spec.ts:653
    - :659 `toBeVisible` expected _no expected value_ _(none)_
    - :667 `toBe` expected `true` _(expression)_
    - :669 `toBe` expected `brute / 2` _(expression)_
    - :671 `toBe` expected `rho` _(expression)_
    - :672 `toBe` expected `brute` _(expression)_
    - :684 `toBe` expected _no expected value_ _(none)_
    - :688 `toBe` expected `true` _(expression)_
    - :689 `expect` expected _no expected value_ _(none)_
    - :692 `toMatch` expected _no expected value_ _(none)_
- `Panel 2: the brainpoolP256r1 shared point recomputed on screen is the RFC 7027 vector` — e2e/claims.spec.ts:712
    - :718 `toHaveCount` expected `1` _(literal)_
    - :722 `toBe` expected _no expected value_ _(none)_
    - :727 `toHaveClass` expected `/is-pass/` _(regex)_
    - :728 `toHaveClass` expected `/is-fail/` _(regex)_
    - :729 `toBe` expected `'✓'` _(literal)_
    - :730 `toHaveAttribute` expected `'aria-label', /: passed$/` _(expression)_
    - :734 `toHaveCount` expected `1` _(literal)_
- `Panel 4: the seed provenance note derives brainpool’s seeds and contrasts them with P-256` — e2e/claims.spec.ts:742
    - :749 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :754 `toBe` expected `3` _(literal)_
    - :755 `expect` expected _no expected value_ _(none)_
    - :760 `toHaveCount` expected `3` _(literal)_
    - :763 `toBe` expected `2` _(literal)_
    - :764 `toMatch` expected `/^[0-9A-F]{40}$/` _(regex)_
    - :765 `toBe` expected _no expected value_ _(none)_
    - :772 `toBe` expected `second` _(expression)_
    - :775 `toHaveText` expected _no expected value_ _(none)_
    - :780 `expect` expected _no expected value_ _(none)_
    - :781 `expect` expected _no expected value_ _(none)_
    - :782 `expect` expected _no expected value_ _(none)_
    - :783 `expect` expected _no expected value_ _(none)_
    - :786 `expect` expected _no expected value_ _(none)_
    - :787 `expect` expected _no expected value_ _(none)_
    - :791 `toHaveCount` expected `1` _(literal)_
    - :792 `toHaveAttribute` expected _no expected value_ _(none)_
- `Panel 4: every comparison card is complete and agrees with the glossary` — e2e/claims.spec.ts:800
    - :817 `toEqual` expected `[...scalarCurves].sort()` _(expression)_
    - :818 `toEqual` expected `[...ecdhCurves].sort()` _(expression)_
    - :819 `toHaveLength` expected `4` _(literal)_
    - :843 `expect` expected _no expected value_ _(none)_
    - :846 `expect` expected _no expected value_ _(none)_
    - :851 `expect` expected _no expected value_ _(none)_
    - :854 `expect` expected _no expected value_ _(none)_
    - :860 `toHaveAttribute` expected _no expected value_ _(none)_
    - :864 `expect` expected _no expected value_ _(none)_
    - :871 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :873 `expect` expected _no expected value_ _(none)_
    - :876 `toBe` expected `'1'` _(literal)_
    - :877 `toBe` expected `'1'` _(literal)_
    - :878 `toBe` expected `'1'` _(literal)_
    - :879 `toBe` expected `'8'` _(literal)_
- `exactly one skip link exists, it is the first tab stop, and its target renders` — e2e/claims.spec.ts:884
    - :888 `toBeVisible` expected _no expected value_ _(none)_
    - :892 `toHaveCount` expected `1` _(literal)_
    - :893 `toHaveAttribute` expected `'href', '#main-content'` _(expression)_
    - :894 `toHaveCount` expected `1` _(literal)_
    - :901 `toBe` expected `'#main-content'` _(literal)_
- `related-demo cross-links open the live labs, not their source repositories` — e2e/claims.spec.ts:904
    - :908 `toBeVisible` expected _no expected value_ _(none)_
    - :913 `expect` expected _no expected value_ _(none)_
    - :915 `toMatch` expected _no expected value_ _(none)_
    - :921 `expect` expected _no expected value_ _(none)_
- `real-plane sliders retain focus and draw the doubling tangent at every selectable point` — e2e/claims.spec.ts:926
    - :935 `expect` expected _no expected value_ _(none)_
    - :936 `toContainText` expected `'P = Q'` _(literal)_
    - :940 `expect` expected _no expected value_ _(none)_
    - :941 `toHaveValue` expected `'1.2'` _(literal)_
    - :942 `toHaveText` expected `'1.2'` _(literal)_
    - :943 `expect` expected _no expected value_ _(none)_
    - :957 `toHaveValue` expected `String(x)` _(expression)_
    - :958 `toHaveValue` expected `String(x)` _(expression)_
    - :964 `toBeCloseTo` expected `sumX, 8` _(expression)_
    - :965 `toBeCloseTo` expected `sumY, 8` _(expression)_
    - :969 `toBeCloseTo` expected `m, 8` _(expression)_
    - :970 `toBeCloseTo` expected `dots.p.cy, 8` _(expression)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (34017 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 28720 bytes):

```markdown
## What It Is

Elliptic-curve Diffie-Hellman (ECDH) is an asymmetric key-agreement protocol built on the elliptic-curve discrete logarithm problem (ECDLP): given a public point Q = k·G on a curve, the protocol relies on recovering the private scalar k being difficult for the chosen curve and parameters. Arithmetic correctness does not establish a curve's security or policy status. This demo implements exact finite-field point addition and scalar multiplication for a small teaching curve (y² = x³ + 2x + 2 mod 17 and analogs), plus production-size finite-field computations for P-256, Curve25519/X25519, secp256k1, and brainpoolP256r1 via @noble/curves. The security model is asymmetric: two parties exchange public values derived from private scalars and independently compute the same shared value without ever transmitting the secret. None of the four production curves shown are post-quantum secure; Shor's algorithm on a sufficiently large fault-tolerant quantum computer solves ECDLP in polynomial time.

Fault tolerance keeps errors in check during a calculation. A fault-tolerant quantum computer can still be too small or too slow for Q-Day, when it could compromise a deployed public-key system in a practical amount of time.

The lab is built to be read top to bottom by a first-time visitor: it opens with the group law drawn over the ordinary real numbers (a smooth chord-and-tangent picture), then uses analogous addition formulas in a distinct finite-field group. A plain-language glossary defines the vocabulary (generator, subgroup order, cofactor, Weierstrass vs Montgomery, u-coordinate) inline, and the ECDH payoff is first shown on the toy curve — Alice's a·B and Bob's b·A landing on one literal shared dot — before the production-size values.

brainpoolP256r1 (RFC 5639, RFC 7027) is here for a reason beyond being a fourth curve. Its domain parameters are not imported from a library — they are built in this repo from the RFC 5639 §3.4 integers and then validated, before the curve is offered anywhere in the UI, by recomputing the RFC 7027 Appendix A.1 ECDH exchange in both directions and requiring both coordinates of the shared point to match. A curve that fails that check is withheld from the selector rather than shown with a caveat. It also anchors the **seed provenance** note in Panel 4: brainpool's seeds are themselves derived from π and e (RFC 5639 Appendix A.1 and A.2), and the page recomputes both from those constants in your browser and compares them with the published values, next to P-256's seed, now reconstructed in the browser from the timestamp-initialized `lrand48` recipe disclosed by [Anthropic on 16 October 2026](https://www.anthropic.com/research/ecdsa-curve-origins). The recovered recipe reproduces the published value; it does not explain skipped viable candidates or the selection of P-256's base point. This is a provenance result, not a cryptographic break. The sibling nothing-up-my-sleeve exhibit, [crypto-lab-sleeve-check](https://systemslibrarian.github.io/crypto-lab-sleeve-check/), shows that GOST's Kuznyechik S-box, published as a bare table, falls out of four small constants and field arithmetic.
```

Full README: https://github.com/systemslibrarian/crypto-lab-curve-lens/blob/HEAD/README.md

---

## Point Arithmetic

- **slug**: `crypto-lab-ec-point-arithmetic`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ec-point-arithmetic
- **live**: https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/
- **commit_sha**: `f5869dc64b7b1a0abea2a6e993061a49f930640d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | SIGNATURES  ·  **level**: intermediate  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: mutations, verification, limitations

**Name (H1)**: EC Point Arithmetic  — _read from src/ui.ts_

**Subtitle**: Group law · point addition · scalar multiplication  — _read from src/ui.ts_

**Description**: Add points and multiply by a scalar over the real plane or a finite field 𝔽ₚ.  — _read from src/ui.ts_

**Why it matters**: Elliptic-curve groups underlie ECDSA, EdDSA, and X25519, though their curve forms differ.  — _read from src/ui.ts_

**Card copy**: Drag two points to see elliptic-curve addition on a graph, then switch to the finite-field version cryptography uses. Step through double-and-add and try a small discrete-log puzzle; real keys need large subgroups.

**Chips**: Group Law · Chord-and-Tangent · Scalar Mult · secp256k1

**Implements**: EC point arithmetic `src/math/curve-fp.ts:23`, secp256k1 `src/math/curves.ts:73`

**Attacks shown**: Brute force `src/ui/panel-hard.ts:115`, Discrete log `src/ui.ts:31`

**Comment-only (named in code comments, not executed)**: P-256 `src/math/curves.ts:2`, Tonelli–Shanks `src/math/field.ts:5`

**References**: Baby-step giant-step, ECDH, ECDSA, Ed25519, EdDSA, Montgomery ladder, P-256, Tonelli–Shanks, X25519

**Standards body**: SECG

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-39799-X_31` — first seen README.md:58 (2×)
- `10.1007/3-540-48059-5_25` — first seen README.md:62 (2×)
- `10.1007/3-540-69053-0_18` — first seen README.md:61 (2×)
- `10.1007/978-3-540-76900-2_3` — first seen README.md:64 (2×)
- `10.1007/978-3-662-49890-3_16` — first seen README.md:63 (2×)
- `10.1007/978-3-662-69007-9` — first seen README.md:35 (4×)
- `10.1090/S0025-5718-1978-0491431-9` — first seen README.md:59 (2×)
- `10.1109/TIT.1978.1055817` — first seen README.md:60 (2×)
- `10.6028/NIST.SP.800-186` — first seen README.md:57 (2×)
- `ASIACRYPT 2007` — first seen README.md:64 (2×)
- `CRYPTO ’85` — first seen README.md:58 (2×)
- `doi.org/10.1007/3-540-39799-X_31` — first seen README.md:58 (2×)
- `doi.org/10.1007/3-540-48059-5_25` — first seen README.md:62 (2×)
- `doi.org/10.1007/3-540-69053-0_18` — first seen README.md:61 (2×)
- `doi.org/10.1007/978-3-540-76900-2_3` — first seen README.md:64 (2×)
- `doi.org/10.1007/978-3-662-49890-3_16` — first seen README.md:63 (2×)
- `doi.org/10.1007/978-3-662-69007-9` — first seen README.md:56 (2×)
- `doi.org/10.1090/S0025-5718-1978-0491431-9` — first seen README.md:59 (2×)
- `doi.org/10.1109/TIT.1978.1055817` — first seen README.md:60 (2×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:57 (2×)
- `EUROCRYPT ’97` — first seen README.md:61 (2×)
- `EUROCRYPT 2016` — first seen README.md:63 (2×)
- `FIPS 203` — first seen README.md:43 (1×)
- `NIST SP 800-186` — first seen README.md:57 (2×)

**Claims tested** (e2e/claims.spec.ts, 50 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:64
    - :64 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:69
    - :69 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:79
    - :79 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:91
    - :91 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:100
    - :100 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:101
    - :101 `toBeCloseTo` expected `(3 * P.x * P.x + a) / (2 * P.y), 2` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:102
    - :102 `toBeCloseTo` expected `lambda * lambda - 2 * P.x, 2` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:105
    - :105 `toBeCloseTo` expected `(Q.y - P.y) / (Q.x - P.x), 2` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:106
    - :106 `toBeCloseTo` expected `lambda * lambda - P.x - Q.x, 2` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:108
    - :108 `toBeCloseTo` expected `lambda * (P.x - x3) - P.y, 2` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:111
    - :111 `toHaveText` expected `'P + Q = (${x3text}, ${y3text})'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:113
    - :113 `toBeCloseTo` expected `x3 * x3 * x3 + a * x3 + b, 1` _(expression)_
- `page skeleton` — e2e/claims.spec.ts:118
- `four panels in curriculum order, each with its own exhibit` — e2e/claims.spec.ts:119
    - :122 `toHaveText` expected `[` _(expression)_
    - :129 `toHaveText` expected _no expected value_ _(none)_
    - :132 `expect` expected _no expected value_ _(none)_
- `panel 2 — point addition over ℝ` — e2e/claims.spec.ts:140
- `the opening chord: λ, x₃, y₃ and the P + Q verdict agree, and the sum is on the curve` — e2e/claims.spec.ts:141
    - :150 `toBeCloseTo` expected `pt.x * pt.x * pt.x - pt.x + 1, 2` _(expression)_
- `tangent example: P = Q switches to the tangent slope and stays consistent` — e2e/claims.spec.ts:155
    - :162 `expect` expected _no expected value_ _(none)_
    - :165 `toBeChecked` expected _no expected value_ _(none)_
- `P + (−P) = O reaches the identity and says why (chip and button agree)` — e2e/claims.spec.ts:168
    - :183 `toBeCloseTo` expected `P.x, 3` _(expression)_
    - :184 `toBeCloseTo` expected `-P.y, 3` _(expression)_
    - :186 `expect` expected _no expected value_ _(none)_
    - :187 `expect` expected _no expected value_ _(none)_
    - :188 `toHaveText` expected `'P + Q = O'` _(literal)_
    - :189 `toContainText` expected _no expected value_ _(none)_
- `2P = O: doubling a y = 0 point is the 2-torsion case, not a tangent` — e2e/claims.spec.ts:195
    - :201 `toBeCloseTo` expected `0, 3` _(expression)_
    - :204 `toBeCloseTo` expected `0, 2` _(expression)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :206 `toHaveText` expected `'P + Q = O'` _(literal)_
    - :207 `toContainText` expected `'point at infinity O'` _(literal)_
- `keyboard drag moves P, flips its branch, and the algebra follows` — e2e/claims.spec.ts:210
    - :220 `expect` expected _no expected value_ _(none)_
    - :221 `toBeCloseTo` expected `Q0.x, 3` _(expression)_
    - :228 `toBeCloseTo` expected `upper.x, 3` _(expression)_
    - :229 `toBeCloseTo` expected `-upper.y, 3` _(expression)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :235 `toBeCloseTo` expected `flipped.x, 3` _(expression)_
- `Randomize keeps both operands on the curve; Reset restores the opening points` — e2e/claims.spec.ts:239
    - :252 `toBeCloseTo` expected `pt.x * pt.x * pt.x - pt.x + 1, 1` _(expression)_
    - :256 `toBe` expected `true` _(expression)_
    - :260 `toBe` expected `opening.P` _(expression)_
    - :261 `toBe` expected `opening.Q` _(expression)_
- `the second preset really is a different curve, and its sum lands on it` — e2e/claims.spec.ts:264
    - :270 `toBeVisible` expected _no expected value_ _(none)_
    - :275 `toBeCloseTo` expected `P.x * P.x * P.x - 2 * P.x + 2, 2` _(expression)_
- `the “show −P” toggle changes what is drawn` — e2e/claims.spec.ts:278
    - :285 `toBe` expected `before` _(expression)_
    - :295 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :296 `toBeVisible` expected _no expected value_ _(none)_
    - :297 `toBeHidden` expected _no expected value_ _(none)_
- `panel 2 — addition over a distinct finite-field group` — e2e/claims.spec.ts:303
- `opens on a prompt, and the point menu holds exactly the curve’s points` — e2e/claims.spec.ts:304
    - :308 `toContainText` expected `'Pick points P and Q on the lattice.'` _(literal)_
    - :309 `toHaveCount` expected `FP_CURVES[0].points` _(expression)_
    - :312 `toBe` expected `'O (∞)'` _(literal)_
    - :316 `toBe` expected `true` _(expression)_
- `chord over 𝔽ₚ: λ, x₃, y₃ are exact mod p and the sum is on the curve` — e2e/claims.spec.ts:320
    - :331 `toBe` expected `mod(Q.y - P.y, p)` _(expression)_
    - :332 `toBe` expected `mod(lambda * lambda - P.x - Q.x, p)` _(expression)_
    - :333 `toBe` expected `mod(lambda * (P.x - x3) - P.y, p)` _(expression)_
    - :334 `toBe` expected `true` _(expression)_
    - :335 `toHaveText` expected `'P + Q = (${x3}, ${y3})'` _(expression)_
- `doubling over 𝔽ₚ uses the tangent formula, exactly` — e2e/claims.spec.ts:338
    - :343 `toEqual` expected `P` _(expression)_
    - :349 `toBe` expected `mod(3n * P.x * P.x + a, p)` _(expression)_
    - :350 `toBe` expected `mod(lambda * lambda - 2n * P.x, p)` _(expression)_
    - :351 `toBe` expected `mod(lambda * (P.x - x3) - P.y, p)` _(expression)_
    - :352 `toBe` expected `true` _(expression)_
    - :353 `toHaveText` expected `'P + Q = (${x3}, ${y3})'` _(expression)_
- `P + (−P) = O over 𝔽ₚ reaches the identity and says why` — e2e/claims.spec.ts:356
    - :363 `toBe` expected `P.x` _(expression)_
    - :364 `toBe` expected `0n` _(expression)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :366 `toHaveText` expected `'P + Q = O'` _(literal)_
    - :367 `toContainText` expected _no expected value_ _(none)_
- `P + O = P shows the identity verdict from a fresh load` — e2e/claims.spec.ts:374
    - :377 `toMatch` expected `/^\(\d+, \d+\)$/` _(regex)_
    - :379 `toContainText` expected `'Pick points P and Q'` _(literal)_
    - :380 `toHaveText` expected `'P + O = ${chosenP}'` _(expression)_
    - :381 `toContainText` expected _no expected value_ _(none)_
- `O can be selected first, and O plus O is distinct from an unselected Q` — e2e/claims.spec.ts:386
    - :391 `toContainText` expected `'Pick points P and Q'` _(literal)_
    - :393 `toContainText` expected `'O + Q = (5, 1)'` _(literal)_
    - :395 `toContainText` expected `'O + O = O (∞)'` _(literal)_
- `switching curve repopulates the lattice menu and returns to the prompt` — e2e/claims.spec.ts:400
    - :405 `toContainText` expected `'P + O ='` _(literal)_
    - :410 `toContainText` expected `'Pick points P and Q on the lattice.'` _(literal)_
    - :411 `toHaveCount` expected `FP_CURVES[1].points` _(expression)_
    - :416 `toBe` expected `true` _(expression)_
    - :423 `toBe` expected `true` _(expression)_
    - :442 `toBeVisible` expected _no expected value_ _(none)_
- `panel 2 — secp256k1 in exact 256-bit arithmetic` — e2e/claims.spec.ts:445
- `shows the real generator, hides the lattice, and its G + 2G is on the curve` — e2e/claims.spec.ts:446
    - :450 `toBeHidden` expected _no expected value_ _(none)_
    - :451 `toContainText` expected _no expected value_ _(none)_
    - :456 `toBe` expected `SECP_GX` _(expression)_
    - :457 `toBe` expected `SECP_GY` _(expression)_
    - :460 `toBe` expected `true` _(expression)_
- `G + G reproduces the page’s own 2G, and G + (−G) = O, and G + O = G` — e2e/claims.spec.ts:464
    - :473 `toEqual` expected `twoG` _(expression)_
    - :476 `toHaveText` expected `'P + Q = O (point at infinity)'` _(literal)_
    - :478 `toBe` expected `BigInt(SECP_GX)` _(expression)_
    - :479 `toBe` expected `0n` _(expression)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :483 `toEqual` expected `{ x: BigInt(SECP_GX), y: BigInt(SECP_GY) }` _(expression)_
    - :504 `toContainText` expected `/./` _(regex)_
- `panel 3 — k · P, and the cost gap that makes ECC practical` — e2e/claims.spec.ts:507
- `the two cost cards are internally consistent with k and with each other` — e2e/claims.spec.ts:508
    - :517 `toBe` expected `k` _(expression)_
    - :518 `toBe` expected `bitLen(kk)` _(expression)_
    - :519 `toBe` expected `popcount(kk)` _(expression)_
    - :520 `toBe` expected `c.total` _(expression)_
    - :521 `expect` expected _no expected value_ _(none)_
- `Show all: the verdict, the live counters, the trace and the bit tape all agree` — e2e/claims.spec.ts:525
    - :530 `toContainText` expected `'Press Step or Show all'` _(literal)_
    - :535 `toHaveClass` expected `/done/` _(regex)_
    - :536 `toHaveText` expected `'9 · G ='` _(literal)_
    - :540 `toHaveText` expected _no expected value_ _(none)_
    - :544 `toHaveCount` expected `c.total` _(expression)_
    - :545 `toHaveText` expected `answer` _(expression)_
    - :549 `toBe` expected `(9).toString(2)` _(expression)_
    - :550 `toBe` expected `c.dbl` _(expression)_
    - :551 `toHaveCount` expected `c.dbl - 1` _(expression)_
    - :552 `toHaveCount` expected `1` _(literal)_
    - :559 `toBe` expected `true` _(expression)_
- `Step advances one operation at a time and reaches the same answer as Show all` — e2e/claims.spec.ts:563
    - :573 `toHaveCount` expected `0` _(literal)_
    - :577 `toHaveCount` expected `i` _(expression)_
    - :578 `toHaveClass` expected _no expected value_ _(none)_
    - :582 `toBeDisabled` expected _no expected value_ _(none)_
    - :583 `toHaveText` expected `answer` _(expression)_
- `repeated addition and double-and-add reach the same point by different costs` — e2e/claims.spec.ts:586
    - :596 `toHaveClass` expected `/sel/` _(regex)_
    - :599 `toHaveClass` expected `/sel/` _(regex)_
    - :600 `toBeHidden` expected _no expected value_ _(none)_
    - :605 `toBe` expected `fast` _(expression)_
    - :606 `toBe` expected `9` _(literal)_
    - :607 `expect` expected _no expected value_ _(none)_
    - :608 `toHaveText` expected `'${slowOps} done'` _(expression)_
- `the three worked examples land on the values they promise` — e2e/claims.spec.ts:611
    - :617 `toHaveCount` expected `0` _(literal)_
    - :625 `toHaveValue` expected `'0'` _(literal)_
    - :626 `toHaveClass` expected `/done/` _(regex)_
    - :627 `toContainText` expected `'0 · G ='` _(literal)_
    - :628 `toHaveText` expected `'O (∞)'` _(literal)_
    - :632 `toHaveValue` expected `String(order)` _(expression)_
    - :634 `toHaveText` expected `'${order} · G ='` _(expression)_
    - :635 `toHaveText` expected `'O (∞)'` _(literal)_
    - :638 `toHaveValue` expected `String(order + 1)` _(expression)_
    - :640 `toHaveText` expected `'${order + 1} · G ='` _(expression)_
    - :641 `toHaveText` expected `G` _(expression)_
- `repeated addition refuses a large k, and says how cheap the alternative is` — e2e/claims.spec.ts:644
    - :653 `toBeVisible` expected _no expected value_ _(none)_
    - :655 `toContainText` expected `'k = 5000 is too large for repeated addition'` _(literal)_
    - :656 `toContainText` expected `'it would take 5000 steps'` _(literal)_
    - :658 `toContainText` expected `'Double-and-add needs only about ${c.total} operations'` _(expression)_
    - :659 `toBe` expected `bitLen(5000n) + popcount(5000n)` _(expression)_
    - :662 `toHaveCount` expected `0` _(literal)_
    - :663 `toBeDisabled` expected _no expected value_ _(none)_
    - :667 `toBeHidden` expected _no expected value_ _(none)_
    - :669 `toHaveCount` expected `1000` _(literal)_
    - :670 `toHaveClass` expected `/done/` _(regex)_
- `switching to secp256k1 with a lattice frame in flight does not freeze the page` — e2e/claims.spec.ts:677
    - :692 `toBeHidden` expected `{ timeout: 10_000 }` _(expression)_
    - :693 `toContainText` expected `'Press Step or Show all', {` _(expression)_
    - :697 `toHaveClass` expected `/done/` _(regex)_
- `the larger toy curve and secp256k1 both close the loop at k = order` — e2e/claims.spec.ts:700
    - :708 `toHaveValue` expected `String(FP_CURVES[1].points)` _(expression)_
    - :710 `toHaveText` expected `'O (∞)'` _(literal)_
    - :713 `toBeHidden` expected _no expected value_ _(none)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :718 `toHaveText` expected `'O (∞)'` _(literal)_
    - :720 `toBe` expected `bitLen(n)` _(expression)_
    - :721 `toBe` expected `'~2^${bitLen(n) - 1}'` _(expression)_
    - :736 `expect` expected _no expected value_ _(none)_
- `panel 4 — why you cannot go backwards` — e2e/claims.spec.ts:741
- `the walk lands on Q, and the step count it reports is the count it took` — e2e/claims.spec.ts:742
    - :749 `toContainText` expected `'Recovering it is the ECDLP.'` _(literal)_
    - :750 `toContainText` expected `'Found'` _(literal)_
    - :753 `expect` expected _no expected value_ _(none)_
    - :755 `toHaveText` expected _no expected value_ _(none)_
    - :758 `toBeDisabled` expected _no expected value_ _(none)_
- `a new secret resets the search and is still found by walking` — e2e/claims.spec.ts:761
    - :766 `toContainText` expected `'Found after'` _(literal)_
    - :769 `toContainText` expected `'Found'` _(literal)_
    - :770 `toContainText` expected `'Tried'` _(literal)_
    - :771 `toBeEnabled` expected _no expected value_ _(none)_
    - :774 `expect` expected _no expected value_ _(none)_
    - :775 `toContainText` expected `'Found after ${clicks} steps: k = ${clicks}.'` _(expression)_
- `Walk runs the search on a timer and pauses where it left off` — e2e/claims.spec.ts:778
    - :783 `toHaveText` expected `'Pause ⏸'` _(literal)_
    - :784 `toContainText` expected `'multiples — no match yet.'` _(literal)_
    - :788 `toHaveText` expected `'Walk the subgroup ▶'` _(literal)_
    - :791 `toBe` expected `frozen` _(expression)_
    - :793 `expect` expected _no expected value_ _(none)_
    - :794 `expect` expected _no expected value_ _(none)_
- `the scale table distinguishes the toy square-root reference from the prime-order comparison` — e2e/claims.spec.ts:797
    - :802 `toContainText` expected `'Square-root reference √n'` _(literal)_
    - :803 `toContainText` expected `'multiplies √n by √2'` _(literal)_
    - :805 `toHaveCount` expected `2` _(literal)_
    - :808 `expect` expected _no expected value_ _(none)_
    - :811 `toBe` expected `Math.round(Math.sqrt(n))` _(expression)_
    - :813 `toContainText` expected `'Tried'` _(literal)_
    - :815 `toContainText` expected `'Tried 1 / ${n} multiples'` _(expression)_
    - :818 `expect` expected _no expected value_ _(none)_
    - :819 `expect` expected _no expected value_ _(none)_
- `a mistyped scalar never produces the point for a different number` — e2e/claims.spec.ts:823
    - :832 `toContainText` expected `'(10, 6)'` _(literal)_
    - :835 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :836 `toHaveText` expected `'Enter a non-negative whole number in decimal.'` _(literal)_
    - :837 `toBeDisabled` expected _no expected value_ _(none)_
    - :838 `toHaveCount` expected `0` _(literal)_
    - :839 `toHaveCount` expected `0` _(literal)_
    - :843 `toContainText` expected `'(10, 6)'` _(literal)_
    - :845 `toContainText` expected `'0 · G ='` _(literal)_
    - :846 `toContainText` expected `'O (∞)'` _(literal)_
- `oversized scalars retire the trace without truncating the learner’s input` — e2e/claims.spec.ts:849
    - :857 `expect` expected _no expected value_ _(none)_
    - :860 `toContainText` expected `'(10, 6)'` _(literal)_
    - :863 `toHaveValue` expected `tooLong` _(expression)_
    - :864 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :865 `toContainText` expected `'78 decimal digits'` _(literal)_
    - :866 `toBeDisabled` expected _no expected value_ _(none)_
    - :867 `toHaveCount` expected `0` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 11082 bytes):

```markdown
## What It Is

This is an interactive visualizer for **elliptic-curve point addition** and **scalar multiplication**. It shows short-Weierstrass addition (y² = x³ + ax + b) over the real numbers, where you can drag points along a smooth curve, and over a finite field 𝔽ₚ, where the same form of formulas runs in exact `BigInt` arithmetic (modular inverse via the extended Euclidean algorithm, modular square roots via Tonelli–Shanks). These are **different groups**: the lab's real and finite-field presets even use different curve coefficients. It is a teaching tool, not a cryptographic library. Point addition can be undone when a summand is known: from Q = P + R and P, compute R = Q − P. In a suitable large finite-field subgroup, computing Q = k·P is practical while recovering k from P and Q is the **elliptic-curve discrete logarithm problem (ECDLP)**. The secp256k1 finite-field results are cross-checked against `@noble/curves` in the test suite.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ec-point-arithmetic/blob/HEAD/README.md

---

## X3DH Wire

- **slug**: `crypto-lab-x3dh-wire`
- **repo**: https://github.com/systemslibrarian/crypto-lab-x3dh-wire
- **live**: https://systemslibrarian.github.io/crypto-lab-x3dh-wire/
- **commit_sha**: `aa0ba1fec30d1e9bfdb660346a5a3f0cb89c458f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #57d4a7
- **MISSING FIELDS**: claims, verification

**Name (H1)**: X3DH  — _read from src/ui.ts_

**Subtitle**: Extended Triple Diffie-Hellman · X25519 + HKDF  — _read from src/ui.ts_

**Description**: Derives a shared secret from an offline prekey bundle using three X25519 DH terms, plus a fourth when a one-time prekey is available. Check whose identity key the bundle belongs to before trusting the session.  — _read from src/ui.ts_

**Why it matters**: Secure messengers must let people start a conversation without both parties being online at once. X3DH is the classical foundation of Signal’s asynchronous session setup, and its forward secrecy limits the damage if a key is later stolen.  — _read from src/ui.ts_

**Card copy**: See how X3DH, Signal's original key setup, works with real X25519: three required Diffie-Hellman steps and an optional fourth. Replace Bob's whole signed bundle to see why his identity key must be checked separately.

**Chips**: X3DH · X25519 · HKDF-SHA-256 · Signal Protocol

**Implements**: AES `src/x3dh.ts:179`, AES-GCM `src/x3dh.ts:190`, Diffie-Hellman `src/kdf.ts:66`, Ed25519 `src/xeddsa.ts:43`, EdDSA `src/xeddsa.ts:136`, HKDF `src/kdf.ts:37`, HMAC `src/kdf.ts:21`, SHA-256 `src/kdf.ts:31`, SHA-512 `src/xeddsa.ts:145`, X25519 `src/x3dh.ts:59`, X3DH `src/x3dh.ts:165`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/xeddsa.ts:84`

**References**: Double Ratchet, ECDH, ML-KEM, MLS, PQXDH, X448

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/eurosp.2017.27` — first seen README.md:159 (2×)
- `10.1109/msec.2020.3039727` — first seen README.md:160 (2×)
- `10.17487/RFC5869` — first seen README.md:163 (2×)
- `10.17487/RFC7748` — first seen README.md:162 (2×)
- `10.17487/RFC8032` — first seen README.md:165 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:164 (2×)
- `doi.org/10.1109/eurosp.2017.27` — first seen README.md:159 (2×)
- `doi.org/10.1109/msec.2020.3039727` — first seen README.md:160 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:163 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:162 (3×)
- `doi.org/10.17487/RFC8032` — first seen README.md:165 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:164 (2×)
- `NIST SP 800-38D` — first seen README.md:164 (2×)
- `RFC 5869` — first seen README.md:124 (4×)
- `RFC 7748` — first seen README.md:124 (4×)
- `RFC 8032` — first seen README.md:124 (3×)
- `rfc5869` — first seen README.md:128 (1×)

**README — What Can Go Wrong**:

```text
- A failed signed-prekey signature aborts before DH, key derivation or initial-message encryption, as required by [X3DH §3.3](https://signal.org/docs/specifications/x3dh/#sending-the-initial-message). The signature tamper and signed-prekey-only substitution controls demonstrate that abort and disable the downstream panels. The whole-bundle exercise separately illustrates why a valid signature still requires a trusted identity reference.
- Without one-time prekeys, the handshake loses some of its forward-secrecy strength against an attacker who later compromises the recipient's keys.
- X3DH establishes the initial secret. Consuming a one-time prekey limits replay of the initial message. [X3DH §§4.2–4.3](https://signal.org/docs/specifications/x3dh/#protocol-replay) explain when the initial message can be replayed and what the follow-on protocol must do before Bob sends encrypted data.
- Rotate signed prekeys and delete old private keys after the delay window for incoming messages. When a session lacked a one-time prekey, keeping its old signed private key extends the period in which compromise of both that key and Bob’s identity key would expose its initial secret.
- Compromise of an identity key undermines authentication of future handshakes, so identity-key protection is critical.
- A valid signed-prekey signature proves only that the holder of the published identity key chose that prekey — it cannot prove the identity key is Bob's. An attacker who substitutes the whole bundle produces one that verifies. The classroom pin compares the complete raw offered identity key with Bob’s independently trusted key. The displayed SHA-256 fingerprints summarize those keys. The deliberately unpinned branch illustrates what the identity check protects. [X3DH §4.1](https://signal.org/docs/specifications/x3dh/#authentication) describes authentication of identity keys; [§4.8](https://signal.org/docs/specifications/x3dh/#identity-binding) explains that identity misbinding can remain even after fingerprint comparison.
- The demo runs both sides in one browser tab with no networking or persistence, and omits X3DH's associated-data field (AD = Encode(IK_A) || Encode(IK_B)) from the AEAD call, so AES-GCM does not separately authenticate the two encoded identity keys as associated data. The identity keys still contribute to the shared-secret derivation through DH1 and DH2. It illustrates the protocol shape rather than a deployable transport.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (14496 bytes)
- `scripts/challenge-mutations.mjs` (10775 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22701 bytes):

```markdown
[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen)](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/)
[![CI](https://github.com/systemslibrarian/crypto-lab-x3dh-wire/actions/workflows/deploy.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-x3dh-wire/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)
```

Full README: https://github.com/systemslibrarian/crypto-lab-x3dh-wire/blob/HEAD/README.md

---

## Noise Pipe

- **slug**: `crypto-lab-noise-pipe`
- **repo**: https://github.com/systemslibrarian/crypto-lab-noise-pipe
- **live**: https://systemslibrarian.github.io/crypto-lab-noise-pipe/
- **commit_sha**: `d0b851d25b0c4b1c23afea9e4ecb8e32466f37e7` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, verification

**Name (H1)**: Noise Pipe  — _read from index.html_

**Subtitle**: Noise Protocol Framework · X25519 · HKDF-SHA-256 · AES-256-GCM  — _read from index.html_

**Description**: Pick a Noise handshake pattern from its DH-operation tokens and watch the chosen pattern deterministically fix the channel's authentication, forward-secrecy, and identity-hiding properties.  — _read from index.html_

**Why it matters**: Noise underpins WireGuard, the Lightning Network, and WhatsApp's transport layer — real channels where one wrong pattern choice silently drops authentication or forward secrecy. There is no in-protocol negotiation to downgrade and no certificate authority — the pattern is fixed before the first byte, and trusting the keys themselves stays the application's job.  — _read from index.html_

**Card copy**: Run four Noise handshake patterns (NN, XX, IK and IKpsk2) with real X25519, send encrypted traffic, and see how WireGuard uses Noise.

**Chips**: X25519 · HKDF · WireGuard · Handshake Patterns

**Implements**: AES `src/crypto.ts:103`, AES-GCM `src/crypto.ts:103`, Diffie-Hellman `src/crypto.ts:26`, HKDF `src/crypto.ts:59`, HMAC `src/crypto.ts:46`, Noise protocol `src/noise.ts:181`, SHA-256 `src/crypto.ts:46`, X25519 `src/crypto.ts:8`

**Attacks shown**: Man-in-the-middle `src/patterns.ts:566`, Nonce reuse `src/noise.ts:977`

**References**: BLAKE2, ChaCha20, ChaCha20-Poly1305, Double Ratchet, EC point arithmetic, ECDH, Ed25519, Encrypted Client Hello, ML-KEM, MLS, Poly1305, TLS 1.3, X3DH, secp256k1

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-030-45374-9_12` — first seen README.md:83 (2×)
- `10.1007/978-3-319-93387-0_1` — first seen README.md:87 (2×)
- `10.1007/bf00124891` — first seen README.md:84 (2×)
- `10.1109/eurosp.2019.00026` — first seen README.md:88 (2×)
- `10.1109/eurosp.2019.00034` — first seen README.md:81 (2×)
- `10.14722/ndss.2017.23160` — first seen README.md:86 (2×)
- `doi.org/10.1007/978-3-030-45374-9_12` — first seen README.md:83 (2×)
- `doi.org/10.1007/978-3-319-93387-0_1` — first seen README.md:87 (2×)
- `doi.org/10.1007/bf00124891` — first seen README.md:84 (2×)
- `doi.org/10.1109/eurosp.2019.00026` — first seen README.md:88 (2×)
- `doi.org/10.1109/eurosp.2019.00034` — first seen README.md:81 (3×)
- `doi.org/10.14722/ndss.2017.23160` — first seen README.md:86 (2×)
- `ePrint 2016/475` — first seen README.md:85 (2×)
- `ePrint 2019/436` — first seen README.md:83 (2×)
- `eprint.iacr.org/2016/475` — first seen README.md:85 (2×)
- `RFC 5869` — first seen README.md:110 (3×)
- `RFC 7748` — first seen README.md:110 (1×)
- `RFC 9846` — first seen README.md:18 (4×)
- `RFC 9849` — first seen README.md:18 (2×)
- `rfc9846` — first seen README.md:18 (1×)
- `rfc9849` — first seen README.md:18 (1×)

**README — What Can Go Wrong**:

```text
- **Wrong pattern chosen for the threat model** — selecting NN when authentication is required means either party can be impersonated by anyone; Noise provides no runtime negotiation or fallback to detect this mismatch.
- **IK or IKpsk2 with an unverified static key** — these patterns assume the initiator already holds the responder's authentic static public key; if this key is substituted by an attacker (e.g., via a compromised key-distribution channel), the responder can be fully impersonated without breaking X25519.
- **AES-256-GCM nonce counter exhaustion** — the transport nonce is a 64-bit counter, and reusing one under the same key would be catastrophic for AES-GCM's authentication and confidentiality. Noise's answer is to make exhaustion a hard stop rather than a wraparound: the spec reserves the maximum value 2⁶⁴−1, and requires that once incrementing `n` reaches it, any further encrypt or decrypt call **signals an error to the caller** (spec §5.1) — a spec-compliant session therefore refuses to continue rather than repeating a nonce. The failure mode to design for is an application that must rekey or reconnect after 2⁶⁴−1 messages, not one that silently loses confidentiality. *(Demo caveat: this teaching implementation tracks the nonce as a JavaScript `number` and trips its "must rekey" guard at 2⁵³−1, the largest exactly-representable integer, rather than the spec ceiling of 2⁶⁴−1. The behaviour is faithful; the exact threshold is an approximation. A production build would use a BigInt or 64-bit counter.)*
- **PSK reuse in IKpsk2** — the pre-shared key must be rotated out-of-band; a long-lived PSK that is never rotated steadily erodes its post-quantum and identity-hiding contributions, especially if the PSK is shared across multiple sessions.
- **Handshake hash not bound at the application layer** — if the application does not verify the channel binding (the final handshake hash) out-of-band or via a higher-level protocol message, a network-level adversary can attempt session confusion attacks across concurrent connections.
```

**Claims tested** (e2e/claims.spec.ts, 27 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:23
    - :23 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:31
    - :31 `toHaveText` expected `'Handshake complete'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:42
    - :42 `toHaveText` expected `PROTOCOL(name)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toHaveText` expected `'Handshake complete'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:79
    - :79 `toBeVisible` expected _no expected value_ _(none)_
- `the handshake completes and the walkthrough agrees with the pattern listing` — e2e/claims.spec.ts:87
    - :97 `expect` expected _no expected value_ _(none)_
    - :100 `toHaveText` expected `'Message 1 of ${expected}'` _(expression)_
    - :103 `toBe` expected `expected` _(expression)_
    - :104 `toHaveText` expected `'Message ${expected} of ${expected}'` _(expression)_
- `the step controls stay alive in both directions` — e2e/claims.spec.ts:110
    - :118 `toBeDisabled` expected _no expected value_ _(none)_
    - :119 `toBeEnabled` expected _no expected value_ _(none)_
    - :122 `expect` expected _no expected value_ _(none)_
    - :123 `toBeDisabled` expected _no expected value_ _(none)_
    - :124 `toBeEnabled` expected _no expected value_ _(none)_
    - :129 `toHaveText` expected `'Message 1 of ${total}'` _(expression)_
    - :130 `toBeDisabled` expected _no expected value_ _(none)_
    - :131 `toBeEnabled` expected _no expected value_ _(none)_
- `the transport panel shows the keys the walkthrough says Split derived` — e2e/claims.spec.ts:138
    - :153 `toBeVisible` expected _no expected value_ _(none)_
    - :157 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :158 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :159 `toBe` expected `loggedRecv` _(expression)_
    - :162 `toHaveText` expected `loggedSend!` _(expression)_
    - :163 `toHaveText` expected `loggedRecv!` _(expression)_
- `transport encrypt/decrypt round-trips and the nonce counts the sends` — e2e/claims.spec.ts:170
    - :181 `toHaveText` expected `plaintext` _(expression)_
    - :185 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :186 `toBe` expected `plaintext.length + 16` _(expression)_
    - :187 `toHaveText` expected `'1'` _(literal)_
    - :192 `toHaveText` expected `'2'` _(literal)_
    - :194 `toBe` expected `ct1` _(expression)_
    - :195 `toHaveText` expected `plaintext` _(expression)_
    - :198 `toHaveText` expected `'0'` _(literal)_
    - :201 `toHaveText` expected `'roger'` _(literal)_
    - :202 `toHaveText` expected `'1'` _(literal)_
    - :203 `toHaveText` expected `'2'` _(literal)_
    - :210 `toHaveText` expected `'0'` _(literal)_
    - :211 `toHaveText` expected `'0'` _(literal)_
    - :212 `toHaveText` expected `''` _(literal)_
    - :213 `toHaveText` expected `keyBeforeReset ?? ''` _(expression)_
    - :215 `toHaveText` expected `plaintext` _(expression)_
    - :216 `toHaveText` expected `'1'` _(literal)_
- `a new session never replays a (key, nonce) pair` — e2e/claims.spec.ts:219
    - :237 `toHaveText` expected `'1'` _(literal)_
    - :241 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :244 `toHaveText` expected `'0'` _(literal)_
    - :249 `toBe` expected `sendKeyBefore` _(expression)_
    - :250 `toBe` expected `recvKeyBefore` _(expression)_
    - :256 `toHaveText` expected `'1'` _(literal)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :264 `toHaveText` expected `plaintext` _(expression)_
- `the displayed nonce counts records, and identical plaintext never repeats bytes` — e2e/claims.spec.ts:267
    - :288 `toHaveText` expected `plaintext` _(expression)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :294 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :297 `toHaveLength` expected `4` _(literal)_
    - :298 `expect` expected _no expected value_ _(none)_
- `two sends fired in one tick cannot share a nonce` — e2e/claims.spec.ts:304
    - :338 `toHaveText` expected `'IDENTICAL PLAINTEXT'` _(literal)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :346 `expect` expected _no expected value_ _(none)_
    - :352 `expect` expected _no expected value_ _(none)_
- `the transport readout retires when the input it described changes` — e2e/claims.spec.ts:358
    - :368 `toHaveText` expected `'first'` _(literal)_
    - :371 `toHaveText` expected `''` _(literal)_
    - :372 `toHaveText` expected `''` _(literal)_
    - :377 `toHaveText` expected `'second'` _(literal)_
    - :380 `toHaveText` expected `keyBefore!` _(expression)_
    - :381 `toHaveText` expected `''` _(literal)_
    - :382 `toContainText` expected `'rekeyed'` _(literal)_
    - :383 `toContainText` expected `'old k'` _(literal)_
    - :388 `toHaveText` expected `'after rekey'` _(literal)_
- `break-it: ${pattern} / ${attack} → ${badge}` — e2e/claims.spec.ts:431
    - :436 `expect` expected _no expected value_ _(none)_
    - :437 `toMatch` expected `cause` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
- `the responder-static swap is an impersonation, demonstrated in bytes` — e2e/claims.spec.ts:445
    - :463 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :464 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :465 `toBe` expected `real` _(expression)_
    - :468 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :469 `toBe` expected `initiatorKey` _(expression)_
    - :475 `expect` expected _no expected value_ _(none)_
- `IKpsk2 rsswap: "held" still reports the message-1 identity exposure, in bytes` — e2e/claims.spec.ts:478
    - :489 `expect` expected _no expected value_ _(none)_
    - :490 `toMatch` expected `/message 1/i` _(regex)_
    - :495 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :496 `toBe` expected `initiatorStatic` _(expression)_
- `the bit-flip result is internally consistent: one byte, one bit` — e2e/claims.spec.ts:499
    - :507 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :508 `toHaveLength` expected `clean!.length` _(expression)_
    - :513 `toHaveLength` expected `1` _(literal)_
    - :514 `toBe` expected `0x80` _(expression)_
    - :515 `toBe` expected `0` _(literal)_
- `nonce reuse is demonstrated, not asserted: the two XORs agree` — e2e/claims.spec.ts:518
    - :532 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :533 `toBe` expected `ct1` _(expression)_
    - :534 `toBe` expected `ptXor` _(expression)_
    - :535 `toMatch` expected `/^0+$/` _(regex)_
    - :542 `toBe` expected `ctXor` _(expression)_
- `break-it verdicts retire when the pattern they describe changes` — e2e/claims.spec.ts:545
    - :551 `expect` expected _no expected value_ _(none)_
    - :556 `toHaveText` expected `''` _(literal)_
    - :557 `toHaveCount` expected `0` _(literal)_
- `an attack already in flight cannot repaint the panel after the pattern changes` — e2e/claims.spec.ts:560
    - :586 `toHaveText` expected `PROTOCOL('NN')` _(expression)_
    - :587 `toHaveText` expected `'Handshake complete'` _(literal)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :597 `toBe` expected `''` _(literal)_
- `a pattern switched mid-handshake never leaves the previous handshake on screen` — e2e/claims.spec.ts:600
    - :625 `toHaveText` expected `PROTOCOL('NN')` _(expression)_
    - :626 `toHaveText` expected `'Handshake complete'` _(literal)_
    - :631 `toHaveText` expected _no expected value_ _(none)_
    - :635 `toBe` expected `2` _(literal)_
    - :639 `expect` expected _no expected value_ _(none)_
- `the forward-secrecy verdict reports how many keys it actually tried` — e2e/claims.spec.ts:645
    - :666 `expect` expected _no expected value_ _(none)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :671 `expect` expected _no expected value_ _(none)_
    - :674 `expect` expected _no expected value_ _(none)_
    - :675 `toBe` expected `0` _(literal)_
    - :676 `expect` expected _no expected value_ _(none)_
    - :684 `expect` expected _no expected value_ _(none)_
    - :686 `expect` expected _no expected value_ _(none)_
    - :690 `expect` expected _no expected value_ _(none)_
    - :693 `expect` expected _no expected value_ _(none)_
    - :698 `expect` expected _no expected value_ _(none)_
    - :699 `expect` expected _no expected value_ _(none)_
- `wire-block segments sum to the message total, on every step` — e2e/claims.spec.ts:706
    - :721 `expect` expected _no expected value_ _(none)_
    - :722 `toBe` expected `false` _(expression)_
    - :723 `toBe` expected `false` _(expression)_
    - :724 `expect` expected _no expected value_ _(none)_
- `the wire view shows a static key in the clear only when no k exists yet` — e2e/claims.spec.ts:734
    - :740 `toContainText` expected `'🔓'` _(literal)_
    - :741 `toContainText` expected `'🔒'` _(literal)_
    - :742 `toContainText` expected `'in the clear'` _(literal)_
    - :748 `toContainText` expected `'🔒'` _(literal)_
    - :749 `toContainText` expected `'🔓'` _(literal)_
    - :750 `toContainText` expected `'encrypted'` _(literal)_
- `nothing carrying the hidden attribute is still painted` — e2e/claims.spec.ts:757
    - :768 `toEqual` expected `[]` _(expression)_
- `the what's-new banner describes the pattern on screen, or nothing` — e2e/claims.spec.ts:771
    - :778 `toBeVisible` expected _no expected value_ _(none)_
    - :779 `toContainText` expected `'Start here'` _(literal)_
    - :782 `toBeVisible` expected _no expected value_ _(none)_
    - :783 `toContainText` expected `'New vs NN'` _(literal)_
    - :786 `toBeVisible` expected _no expected value_ _(none)_
    - :787 `toContainText` expected `'New vs NK'` _(literal)_
    - :792 `toBeHidden` expected _no expected value_ _(none)_
    - :795 `toBeVisible` expected _no expected value_ _(none)_
    - :796 `toContainText` expected `'New vs XX'` _(literal)_
- `the comparison table agrees with each pattern panel about its properties` — e2e/claims.spec.ts:803
    - :819 `toHaveLength` expected `3` _(literal)_
    - :820 `toBe` expected `false` _(expression)_
    - :836 `toEqual` expected `panelValues` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1888 bytes)
- `scripts/challenge-mutations.mjs` (1424 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25497 bytes):

```markdown
> `Noise Protocol` · `X25519` · `AES-256-GCM` · `HKDF-SHA-256`
```

Full README: https://github.com/systemslibrarian/crypto-lab-noise-pipe/blob/HEAD/README.md

---

## IPsec / IKE

- **slug**: `crypto-lab-ipsec-ike`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ipsec-ike
- **live**: https://systemslibrarian.github.io/crypto-lab-ipsec-ike/
- **commit_sha**: `fe0cb1aef02a5dddff59378b4ae3fcd13f75f492` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: var(--cyan)
- **MISSING FIELDS**: verification, limitations

**Name (H1)**: IPsec / IKE  — _read from src/main.ts_

**Subtitle**: IKEv2 · ESP · RFC 7296 / 4303  — _read from src/main.ts_

**Description**: From IKE policy to an authenticated ESP packet: construct a four-message IKEv2 transcript for one fixed cryptographic profile, derive keys for two one-way Child SAs, then inspect what the ESP receiver accepts, with every verdict below computed in the current run.  — _read from src/main.ts_

**Why it matters**: IPsec tunnels carry traffic between sites, clouds and remote users, and each step shown here can fail on its own. A flow the policy marks BYPASS leaves unprotected, a guessable pre-shared key can be found by offline guessing, and a receiver that acted on packets before authenticating them could be fed modified or replayed traffic.  — _read from src/main.ts_

**Card copy**: Build an IPsec VPN tunnel step by step: apply the security policy, run an IKEv2 handshake with a shared key, derive one-way keys for each direction, then encrypt real IP packets, with replay protection and rekeying.

**Chips**: IKEv2 · ESP · AES-GCM-16 · Anti-Replay

**Implements**: AES `src/protocol/primitives.ts:45`, AES-GCM `src/protocol/primitives.ts:45`, Diffie-Hellman `src/protocol/ike.ts:573`, HMAC `src/protocol/primitives.ts:19`, IKEv2 `src/protocol/ike-wire.ts:91`, IPsec ESP `src/protocol/esp.ts:149`, SHA-256 `src/protocol/primitives.ts:19`, X25519 `src/protocol/x25519.ts:17`

**Attacks shown**: _none derived_

**References**: EC point arithmetic, X448

**Standards body**: IETF, NIST

**Implementation**: WebCrypto AES-GCM, HMAC and SHA-256 / local TypeScript and BigInt X25519, IKEv2, ESP, IPv4 and protocol-state teaching implementations

**Spec citations, exactly as written**:

- `10.1007/978-3-540-45146-4_24` — first seen README.md:112 (2×)
- `10.1109/sp.2007.8` — first seen README.md:116 (2×)
- `10.17487/RFC2104` — first seen README.md:119 (2×)
- `10.17487/RFC4106` — first seen README.md:115 (2×)
- `10.17487/RFC4301` — first seen README.md:114 (2×)
- `10.17487/RFC7296` — first seen README.md:111 (2×)
- `10.17487/RFC7748` — first seen README.md:118 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:120 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:117 (2×)
- `CRYPTO 2003` — first seen README.md:112 (2×)
- `doi.org/10.1007/978-3-540-45146-4_24` — first seen README.md:112 (2×)
- `doi.org/10.1109/sp.2007.8` — first seen README.md:116 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:119 (2×)
- `doi.org/10.17487/RFC4106` — first seen README.md:115 (3×)
- `doi.org/10.17487/RFC4301` — first seen README.md:114 (3×)
- `doi.org/10.17487/RFC7296` — first seen README.md:111 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:118 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:120 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:117 (2×)
- `FIPS 197` — first seen README.md:120 (2×)
- `NIST SP 800-38D` — first seen README.md:117 (2×)
- `RFC 2104` — first seen README.md:119 (2×)
- `RFC 4106` — first seen README.md:90 (7×)
- `RFC 4301` — first seen README.md:88 (4×)
- `RFC 4303` — first seen README.md:89 (5×)
- `RFC 5282` — first seen README.md:91 (2×)
- `RFC 7296` — first seen README.md:92 (8×)
- `RFC 7748` — first seen README.md:82 (5×)
- `RFC 8031` — first seen README.md:27 (6×)
- `RFC 8221` — first seen README.md:95 (1×)
- `RFC 8247` — first seen README.md:96 (2×)
- `RFC 9370` — first seen README.md:97 (1×)
- `RFC 9827` — first seen README.md:98 (1×)
- `rfc4106` — first seen README.md:90 (2×)
- `rfc4301` — first seen README.md:88 (1×)
- `rfc4303` — first seen README.md:89 (2×)
- `rfc5282` — first seen README.md:91 (2×)
- `rfc7296` — first seen README.md:16 (3×)
- `rfc7748` — first seen README.md:93 (1×)
- `rfc8031` — first seen README.md:94 (2×)
- `rfc8221` — first seen README.md:95 (1×)
- `rfc8247` — first seen README.md:96 (1×)
- `rfc9370` — first seen README.md:97 (1×)
- `rfc9827` — first seen README.md:98 (1×)

**Claims tested** (e2e/claims.spec.ts, 9 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:6
    - :6 `toHaveAttribute` expected `"aria-busy", "false"` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:8
    - :8 `toContainText` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:11
    - :11 `toContainText` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:22
    - :22 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
- `the fixed run connects policy, four IKE messages, and two simplex Child SAs` — e2e/claims.spec.ts:26
    - :32 `toHaveCount` expected `3` _(literal)_
    - :33 `toContainText` expected `"DISCARD"` _(literal)_
    - :34 `toContainText` expected `"BYPASS"` _(literal)_
    - :35 `toContainText` expected `"PROTECT"` _(literal)_
    - :36 `toContainText` expected `"IP protocol 1"` _(literal)_
    - :37 `toContainText` expected `"destination port"` _(literal)_
    - :40 `toHaveCount` expected `4` _(literal)_
    - :42 `toHaveLength` expected `4` _(literal)_
    - :43 `toBe` expected `4` _(literal)_
    - :44 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :47 `toHaveCount` expected `2` _(literal)_
    - :54 `toBe` expected `second[1]` _(expression)_
    - :55 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :56 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :57 `toMatch` expected `/^[0-9a-f]{8}$/` _(regex)_
    - :58 `toMatch` expected `/^[0-9a-f]{8}$/` _(regex)_
    - :59 `toBe` expected `'${second[2]}${second[3]}'` _(expression)_
    - :60 `toContainText` expected `"PASS"` _(literal)_
- `the rendered ESP fields form one AES-GCM packet and decrypt to the rendered protected bytes` — e2e/claims.spec.ts:63
    - :72 `toHaveLength` expected `5` _(literal)_
    - :78 `toHaveLength` expected `4` _(literal)_
    - :91 `toBe` expected `receiverSpi` _(expression)_
    - :92 `toBe` expected _no expected value_ _(none)_
    - :95 `toBe` expected `'${salt}${explicitIv}'` _(expression)_
    - :96 `toBe` expected `'${aad}${explicitIv}${ciphertext}${tag}'` _(expression)_
    - :116 `toBe` expected `protectedBytes` _(expression)_
    - :117 `toEqual` expected _no expected value_ _(none)_
    - :120 `toBe` expected `4` _(literal)_
    - :121 `toBe` expected _no expected value_ _(none)_
    - :124 `toContainText` expected _no expected value_ _(none)_
- `the receiver table exposes precheck, authentication, and SAD failures without moving state` — e2e/claims.spec.ts:129
    - :134 `toHaveCount` expected `7` _(literal)_
    - :142 `toEqual` expected `[` _(expression)_
    - :151 `toContainText` expected `"PASS"` _(literal)_
    - :152 `toContainText` expected _no expected value_ _(none)_
    - :155 `toContainText` expected _no expected value_ _(none)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
- `transport echo, tunnel fallback, and policy refusal produce distinct current states` — e2e/claims.spec.ts:166
    - :170 `toHaveAttribute` expected `"aria-busy", "false"` _(expression)_
    - :172 `toBeEnabled` expected _no expected value_ _(none)_
    - :173 `toBeEnabled` expected _no expected value_ _(none)_
    - :176 `toContainText` expected `"completed"` _(literal)_
    - :177 `toContainText` expected `"transport"` _(literal)_
    - :178 `toHaveText` expected _no expected value_ _(none)_
    - :184 `toContainText` expected `"completed"` _(literal)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :192 `toBeVisible` expected _no expected value_ _(none)_
    - :196 `toContainText` expected `"completed"` _(literal)_
    - :197 `toContainText` expected _no expected value_ _(none)_
    - :200 `toContainText` expected _no expected value_ _(none)_
    - :203 `toHaveCount` expected `0` _(literal)_
    - :204 `toHaveCount` expected `0` _(literal)_
- `a fresh rerun retires every prior result and publishes a new run token` — e2e/claims.spec.ts:207
    - :216 `toContainText` expected `"fresh learner run"` _(literal)_
    - :221 `toBe` expected `fixedToken` _(expression)_
    - :222 `toContainText` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (1854 bytes)
- `scripts/challenge-mutations.mjs` (1467 bytes)
- `scripts/check-challenge-mutations.mjs` (7827 bytes)
- `scripts/claim-mutations.mjs` (12222 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 14945 bytes):

```markdown
[Live Demo](https://systemslibrarian.github.io/crypto-lab-ipsec-ike/)
```

Full README: https://github.com/systemslibrarian/crypto-lab-ipsec-ike/blob/HEAD/README.md

---

## OPAQUE Gate

- **slug**: `crypto-lab-opaque-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-opaque-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-opaque-gate/
- **commit_sha**: `a963d815c522a1fc4428a6daa92a987d888b197b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PRIVACY  ·  **level**: advanced  ·  **--accent**: var(--color-accent)
- **MISSING FIELDS**: verification

**Name (H1)**: OPAQUE  — _read from src/main.ts_

**Subtitle**: aPAKE · RFC 9807  — _read from src/main.ts_

**Description**: Runs the real OPRF → authenticated envelope (${ENVELOPE_FORMAT}) → 3-message 3DH handshake so you can step through a registration and login whose protocol messages never reveal the password to the server.  — _read from src/main.ts_

**Why it matters**: Breaches leak billions of reused credentials every year. OPAQUE keeps plaintext passwords and conventional password hashes out of the database, while forcing an attacker who steals both a record and its OPRF key to begin a per-user offline guessing attack.  — _read from src/main.ts_

**Card copy**: Log in with a password the server never sees: OPAQUE (RFC 9807) with its blind-evaluate-unblind step, encrypted credential envelope and mutual authentication. A simulated server breach shows the password never reached the server.

**Chips**: OPAQUE · OPRF · 3DH · HKDF

**Implements**: AES `src/kdf.ts:320`, AES-GCM `src/kdf.ts:320`, Diffie-Hellman `src/kdf.ts:268`, Hash-to-curve `src/oprf.ts:62`, HKDF `src/kdf.ts:123`, HMAC `src/kdf.ts:102`, OPRF `src/envelope.ts:112`, P-256 `src/ake.ts:35`, scrypt `src/kdf.ts:193`, SHA-256 `src/kdf.ts:97`

**Attacks shown**: Dictionary attack `src/main.ts:586`

**Comment-only (named in code comments, not executed)**: OPAQUE `src/ake.ts:2`

**References**: CPace, EC point arithmetic, OPAQUE, Pairing, RSA, SHA-512, SRP, WebAuthn, X25519, X3DH, bcrypt, ristretto255

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-78372-7_15` — first seen README.md:367 (2×)
- `10.1007/978-3-540-45146-4_36` — first seen README.md:370 (2×)
- `10.1109/sp.2012.49` — first seen README.md:371 (2×)
- `10.1145/3460120.3484563` — first seen README.md:372 (2×)
- `10.17487/RFC2104` — first seen README.md:374 (2×)
- `10.17487/RFC5869` — first seen README.md:373 (2×)
- `10.17487/RFC9497` — first seen README.md:369 (2×)
- `10.17487/RFC9807` — first seen README.md:368 (2×)
- `CRYPTO 2003` — first seen README.md:370 (2×)
- `doi.org/10.1007/978-3-319-78372-7_15` — first seen README.md:367 (2×)
- `doi.org/10.1007/978-3-540-45146-4_36` — first seen README.md:370 (2×)
- `doi.org/10.1109/sp.2012.49` — first seen README.md:371 (2×)
- `doi.org/10.1145/3460120.3484563` — first seen README.md:372 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:374 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:373 (2×)
- `doi.org/10.17487/RFC9497` — first seen README.md:369 (4×)
- `doi.org/10.17487/RFC9807` — first seen README.md:368 (4×)
- `EUROCRYPT 2018` — first seen README.md:55 (3×)
- `RFC 2104` — first seen README.md:374 (2×)
- `RFC 5869` — first seen README.md:373 (6×)
- `RFC 9474` — first seen src/main.ts:2065 (1×)
- `RFC 9497` — first seen README.md:80 (17×)
- `RFC 9807` — first seen README.md:5 (64×)
- `RFC9497` — first seen src/kdf.ts:290 (1×)
- `rfc9807` — first seen README.md:55 (3×)

**README — What Can Go Wrong**:

```text
- **Validated, but not audited.** Every named intermediate and output matches the CFRG `vectors.json` for P256-SHA256 byte-for-byte (`tests/test-vectors.test.ts` — 16 checks against a Real vector plus 1 against a Fake-login vector), and the spec-derived protocol properties pass (`tests/verify.test.ts` — 12 checks). These run under `npm test` (vitest) and are enforced in CI on every push, so a regression in any derivation fails the build. That's strong evidence each derivation matches RFC 9807, but it isn't a substitute for the testing, fuzzing, constant-time review, and side-channel analysis a production deployment needs. Use a vetted PAKE library in real systems.
- **Offline attack surface with OPRF key compromise.** If an attacker gets the server's OPRF key and credential record for a user, they can try offline password guesses. Each guess costs one OPRF evaluation plus one `stretch()` (scrypt N=2^15 here; Exhibit 4 times real guesses in your browser instead of quoting a production rate). OPAQUE's advantage is resistance to work done before compromise, not immunity afterward: the unpredictable key prevents reusable advance tables, while the password's entropy and KSF cost govern post-compromise guessing.
- **Registration requires a server-authenticated channel with confidentiality and integrity.** OPAQUE doesn't bootstrap trust from nothing. RFC 9807 §3.2 permits physical, out-of-band, PKI-based, and other channels with those properties; authenticated TLS is one common deployment choice, not the protocol's only trust mechanism. Subsequent logins are password-only. Real deployments may layer additional factors on top.
- **No backend in this demo.** All crypto runs client-side; both "sides" are simulated in the same browser. Real deployments need a server to store registration records, perform OPRF evaluations (server's OPRF key never leaves), enforce rate limits to slow online attacks, and possibly use an HSM to protect OPRF keys.
- **Only the P256-SHA256 suite is validated.** The CFRG publishes vectors for ristretto255-SHA512 as well; supporting them requires generalizing this codebase across OPRF groups. The framework in `tests/test-vectors.test.ts` is ready for them.
```

**Claims tested** (e2e/claims.spec.ts, 4 test(s)):

- `the internal-mode envelope is described as authentication, not encryption` — e2e/claims.spec.ts:4
    - :8 `toContainText` expected `'authenticated envelope'` _(literal)_
    - :9 `toContainText` expected `'nonce + HMAC authentication tag (no ciphertext)'` _(literal)_
    - :12 `toContainText` expected `'encrypted-envelope'` _(literal)_
    - :13 `toContainText` expected `'encrypted envelope'` _(literal)_
    - :14 `toContainText` expected `'decrypt the envelope'` _(literal)_
- `breach and deployment claims preserve the demonstrated limitations` — e2e/claims.spec.ts:17
    - :21 `toContainText` expected `'per-user offline guessing attack'` _(literal)_
    - :22 `toContainText` expected `'neither is evidence of an OPAQUE deployment'` _(literal)_
    - :23 `toContainText` expected `'retrieve K is the OPAQUE protocol'` _(literal)_
    - :24 `toContainText` expected `'does not name OPAQUE'` _(literal)_
    - :25 `toContainText` expected `'stolen database useless'` _(literal)_
    - :26 `toContainText` expected `'whole defence'` _(literal)_
    - :27 `toContainText` expected `'strong one is out of reach'` _(literal)_
    - :28 `toContainText` expected `'breach reveals NO patron passwords'` _(literal)_
    - :35 `toBeVisible` expected `{ timeout: 60000 }` _(expression)_
    - :39 `toHaveCount` expected `0, { timeout: 60000 }` _(expression)_
    - :41 `toBeVisible` expected `{ timeout: 60000 }` _(expression)_
- `the forward-secrecy panel computes the attack in both directions` — e2e/claims.spec.ts:57
    - :64 `toBeVisible` expected `{ timeout: 120000 }` _(expression)_
    - :67 `toHaveCount` expected `5` _(literal)_
    - :70 `toContainText` expected `'Leaked session key A vs. session B traffic'` _(literal)_
    - :71 `toContainText` expected `'GCM tag rejected'` _(literal)_
    - :72 `toHaveAttribute` expected `'data-fs-measured', 'attacker-blocked'` _(expression)_
    - :74 `toContainText` expected `'one guess at dh1'` _(literal)_
    - :75 `toContainText` expected `'did NOT decrypt'` _(literal)_
    - :76 `toHaveAttribute` expected `'data-fs-measured', 'attacker-blocked'` _(expression)_
    - :80 `toContainText` expected `'dh2 matches the real dh2'` _(literal)_
    - :81 `toContainText` expected `'dh3 matches the real dh3'` _(literal)_
    - :82 `toHaveAttribute` expected `'data-fs-measured', 'attacker-won'` _(expression)_
    - :86 `toContainText` expected `'static-only scheme'` _(literal)_
    - :87 `toContainText` expected `'long-term shared secret recomputed exactly'` _(literal)_
    - :88 `toContainText` expected `'session A traffic DECRYPTED'` _(literal)_
    - :89 `toContainText` expected `'session B traffic DECRYPTED'` _(literal)_
    - :90 `toHaveAttribute` expected `'data-fs-measured', 'attacker-won'` _(expression)_
    - :92 `toHaveAttribute` expected `'data-fs-verdict', 'held'` _(expression)_
    - :93 `toContainText` expected `'forward secrecy HELD'` _(literal)_
    - :94 `toContainText` expected `'opened both sessions'` _(literal)_
- `the forward-secrecy panel does not assert its conclusions in prose` — e2e/claims.spec.ts:101
    - :106 `toContainText` expected `'Past and future logins are safe'` _(literal)_
    - :107 `toContainText` expected `'stealing the long-term keys once would regenerate'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (21843 bytes)
- `scripts/challenge-mutations.mjs` (13632 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 32464 bytes):

```markdown
## What It Is

A browser-based educational demo of **OPAQUE** (RFC 9807, July 2025) — an Augmented Password-Authenticated Key Exchange (aPAKE) whose protocol messages do not reveal the password to the server. This demo simulates both sides in one browser.

It opens with a one-screen **map of the whole protocol** (`password → OPRF output → randomized_password → envelope → keys → 3DH → session`, each stage clickable to jump to the exhibit that runs it) so a newcomer meets the three stacked primitives in dependency order before diving into any one of them.

In the **Challenge**, students write an offline dictionary attack on a stolen OPAQUE record in Python. In the first exercise the user's OPRF key was stolen too. In the second exercise it was not, and only a blind guess is left.

It is a practically relevant password-authentication design for reducing the value of password databases after compromise:

- **Registration**: Client derives credentials from the password-assisted OPRF and authenticates them with an HMAC. In internal mode, the server stores an envelope containing only a nonce and HMAC tag, plus the OPRF evaluation key and client's public key. Zero password bytes and no envelope ciphertext.

- **Login**: Client blinds the password with a random factor. Server evaluates it with a secret key (only known to the server). Client unblinds the result, re-derives its credentials, and authenticates the envelope's HMAC tag. Server never sees the unblinded value or the password.

- **Mutual Authentication & Forward Secrecy**: Three Diffie-Hellman operations provide mutual proof that both client and server hold the right long-term keys. One of the three mixes a fresh ephemeral from each side, which is what gives *forward secrecy*: because those ephemeral private keys are discarded when the handshake ends, later compromise of the long-term keys (or of the password, or of the server record) does not let an attacker recompute the session keys of past logins it recorded off the wire.

**Key property**: If the server database is breached:
- Attacker has an authenticated envelope (nonce + HMAC tag, no ciphertext) + OPRF key
- Offline dictionary attack _is_ possible, but each guess costs one OPRF evaluation plus one run of the key-stretching function. Exhibit 4 measures that rate in your own browser rather than quoting a figure; this build uses scrypt N=2^15, r=8, which is memory-hard in a way bcrypt is not, so the two are not interchangeable cost units.
- No plaintext password or conventional password hash is exposed; a secret OPRF
  key makes a precomputed table unavailable before compromise and scopes later
  guesses to that credential.
- OPAQUE resists the pre-computation attack defined by RFC 9807, but it does not
  make the stolen record useless: after the record and OPRF key leak, an attacker
  can make a fresh, per-user offline dictionary attack.
```

Full README: https://github.com/systemslibrarian/crypto-lab-opaque-gate/blob/HEAD/README.md

---

## Curve448

- **slug**: `crypto-lab-curve448`
- **repo**: https://github.com/systemslibrarian/crypto-lab-curve448
- **live**: https://systemslibrarian.github.io/crypto-lab-curve448/
- **commit_sha**: `a83c55c499e453824a37d469819dd70ae01b2aa5` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | SIGNATURES  ·  **level**: intermediate  ·  **--accent**: #9d4edd
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Curve448 / Ed448  — _read from src/main.ts_

**Subtitle**: X448 ECDH · Ed448 · RFC 7748 / 8032  — _read from src/main.ts_

**Description**: Run a live X448 Diffie-Hellman handshake and Ed448 sign/verify, then compare key sizes, signatures, and timings head-to-head against Curve25519/Ed25519 — with the RFC test vectors recomputed in your browser.  — _read from src/main.ts_

**Why it matters**: Curve448's nominal classical target is 224 bits under its security assumptions. Larger keys and signatures let us explore that design trade-off. A target is not a guarantee for long-lived data, and current migration policy needs a separate check.  — _read from src/main.ts_

**Card copy**: Compare X448 and Ed448 with Curve25519 and Ed25519, including RFC vectors and nominal classical targets under their assumptions. The December 2026 notice separates those targets from current policy and advisory status.

**Chips**: X448 · Ed448 · RFC 7748 · RFC 8032

**Implements**: Ed25519 `src/main.ts:851`, Ed448 `src/main.ts:1060`, SHA-512 `src/hashdemo.ts:25`, SHAKE `src/hashdemo.ts:43`, X25519 `src/main.ts:953`, X448 `src/main.ts:1037`

**Attacks shown**: Discrete log `src/main.ts:143`

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `src/main.ts:381`, EC point arithmetic `src/toycurve.ts:5`, EdDSA `src/hashdemo.ts:5`

**References**: Diffie-Hellman, Dilithium, EC point arithmetic, ECDH, ECDSA, EdDSA, ML-DSA, ML-KEM, P-256, P-384, RSA, SHA-3, Shor's algorithm, TLS 1.3, X3DH

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1090/S0025-5718-1978-0491431-9` — first seen README.md:99 (2×)
- `10.1109/CSF.2019.00013` — first seen README.md:100 (2×)
- `10.1137/S0097539795293172` — first seen README.md:101 (2×)
- `10.17487/RFC7748` — first seen README.md:95 (2×)
- `10.17487/RFC8032` — first seen README.md:96 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:97 (2×)
- `10.6028/NIST.SP.800-186` — first seen README.md:98 (2×)
- `doi.org/10.1090/S0025-5718-1978-0491431-9` — first seen README.md:99 (2×)
- `doi.org/10.1109/CSF.2019.00013` — first seen README.md:100 (2×)
- `doi.org/10.1137/S0097539795293172` — first seen README.md:101 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:95 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:96 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:97 (2×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:98 (2×)
- `eprint.iacr.org/2015/625` — first seen README.md:63 (3×)
- `FIPS 186-5` — first seen README.md:97 (2×)
- `NIST SP 800-186` — first seen README.md:98 (2×)
- `RFC 7748` — first seen README.md:23 (24×)
- `RFC 8032` — first seen README.md:23 (16×)
- `RFC 8709` — first seen README.md:65 (3×)
- `RFC 9151` — first seen README.md:66 (2×)
- `RFC 9846` — first seen src/main.ts:353 (1×)
- `rfc7748` — first seen README.md:27 (2×)
- `rfc8032` — first seen README.md:27 (2×)
- `rfc9151` — first seen README.md:66 (1×)

**README — What Can Go Wrong**:

```text
- Classical target figures depend on assumptions; they do not rule out specialized weaknesses or certify present security. Curve448 and Curve25519 also face Shor's algorithm on a sufficiently large quantum computer, so neither alone provides post-quantum protection. Fault tolerance helps control errors. Q-Day for either curve would also require the scale and speed to compromise real keys in practice.
- **OFFICIAL ACTION:** NSA's December inventory covers X448 as ECDH outside its P-384/P-521 exceptions and separately covers Ed448 as EdDSA. Chrome's P-256 CA-key rule has a different scope. **NOT NAMED:** X448 and Ed448 are not named in the EF BN254 warning or the AI labs' joint statement; that is not a security guarantee. [Dated sources and scope](https://github.com/systemslibrarian/crypto-lab/blob/main/docs/curve-status-2026-12.md).
- RFC 7748 §5 specifies X448 scalar decoding: clear the two low bits of the first byte and set the top bit of the last byte. The demo exchanges self-generated peer values. Peer validation and side-channel assurance require separate evidence.
- Ed448 uses SHAKE256, not SHA-512. Porting Ed25519 code naively to Ed448 often fails RFC vectors for this reason.
- Ed448 signatures are 114 bytes; protocols hard-coded for 64-byte signatures will break.
- Ed448 context is domain separation: same message with different contexts yields different valid signatures.
```

**Claims tested** (e2e/claims.spec.ts, 25 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:45
    - :45 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:52
    - :52 `toHaveCount` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `toHaveLength` expected `3` _(literal)_
- `the Goldilocks prime shown is really 2^448 - 2^224 - 1` — e2e/claims.spec.ts:60
    - :66 `toBe` expected `truth` _(expression)_
    - :67 `toHaveLength` expected `135` _(literal)_
- `the printed binary shape of the Goldilocks prime matches its real bit runs` — e2e/claims.spec.ts:70
    - :84 `toBe` expected `448` _(literal)_
    - :85 `toEqual` expected `[` _(expression)_
    - :92 `expect` expected _no expected value_ _(none)_
    - :93 `expect` expected _no expected value_ _(none)_
- `the log-scale work-factor bars agree with their own labels` — e2e/claims.spec.ts:96
    - :99 `toHaveCount` expected `2` _(literal)_
    - :122 `toBe` expected `weak.decades.toFixed(1)` _(expression)_
    - :123 `toBe` expected `strong.decades.toFixed(1)` _(expression)_
    - :129 `expect` expected _no expected value_ _(none)_
    - :130 `expect` expected _no expected value_ _(none)_
    - :135 `expect` expected _no expected value_ _(none)_
    - :137 `expect` expected _no expected value_ _(none)_
    - :138 `toBe` expected `strong.bits - weak.bits` _(expression)_
    - :139 `toBe` expected `gapMantissa` _(expression)_
- `the ab.G payoff stays gated until the public points cross the wire` — e2e/claims.spec.ts:144
    - :147 `toBeHidden` expected _no expected value_ _(none)_
    - :148 `toBeHidden` expected _no expected value_ _(none)_
    - :149 `toContainText` expected `'Press'` _(literal)_
    - :153 `toBeVisible` expected _no expected value_ _(none)_
    - :154 `toBeVisible` expected _no expected value_ _(none)_
    - :155 `toContainText` expected `'A crosses to Bob'` _(literal)_
    - :156 `toContainText` expected `'B crosses to Alice'` _(literal)_
- `the handshake verdict is backed by the secret the page computed` — e2e/claims.spec.ts:159
    - :164 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :166 `expect` expected _no expected value_ _(none)_
    - :174 `toBe` expected `0` _(literal)_
    - :175 `toBe` expected `claimedBytes` _(expression)_
    - :176 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :181 `toBe` expected `abbreviated` _(expression)_
    - :182 `toBe` expected `abbreviated` _(expression)_
    - :183 `toHaveClass` expected `/abg-match/` _(regex)_
    - :184 `toHaveClass` expected `/abg-match/` _(regex)_
- `the wire packet and the toy-curve callout show the same real public key` — e2e/claims.spec.ts:187
    - :196 `toMatch` expected `/^[0-9a-f]+…[0-9a-f]+$/` _(regex)_
    - :197 `toBe` expected `onWire` _(expression)_
    - :202 `toBe` expected `onWire` _(expression)_
    - :203 `toBe` expected `onWire2` _(expression)_
- `the clamping bit-grid matches the scalar actually in use` — e2e/claims.spec.ts:206
    - :219 `toHaveText` expected `/^█+$/` _(regex)_
    - :220 `toBeHidden` expected _no expected value_ _(none)_
    - :223 `toBeVisible` expected _no expected value_ _(none)_
    - :226 `toMatch` expected `/^[0-9a-f]{112}$/` _(regex)_
    - :232 `toBe` expected `0` _(literal)_
    - :233 `toBe` expected `0b1000_0000` _(expression)_
    - :238 `toContainText` expected `'multiple of four'` _(literal)_
    - :239 `toContainText` expected `'do not establish constant-time execution'` _(literal)_
    - :241 `expect` expected _no expected value_ _(none)_
    - :242 `expect` expected _no expected value_ _(none)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :246 `expect` expected _no expected value_ _(none)_
    - :249 `toHaveCount` expected `2` _(literal)_
    - :250 `toHaveCount` expected `1` _(literal)_
    - :255 `toBe` expected `lowByte.toString(2).padStart(8, '0')` _(expression)_
    - :256 `toBe` expected `highByte.toString(2).padStart(8, '0')` _(expression)_
    - :260 `toEqual` expected `['0', '0']` _(expression)_
    - :261 `toEqual` expected `['1']` _(expression)_
    - :265 `toBeHidden` expected _no expected value_ _(none)_
    - :266 `toHaveText` expected `/^█+$/` _(regex)_
- `the toy curve has as many points as the copy claims, all distinct` — e2e/claims.spec.ts:269
    - :277 `toBe` expected `claimed` _(expression)_
    - :280 `toBe` expected `String(claimed - 1)` _(expression)_
    - :291 `toBe` expected `true` _(expression)_
    - :292 `toBe` expected `String(k)` _(expression)_
    - :295 `toBe` expected `claimed - 1` _(expression)_
- `sign and verify report the real message and signature sizes` — e2e/claims.spec.ts:300
    - :302 `toHaveText` expected `'(no signature yet)'` _(literal)_
    - :311 `toBe` expected `new TextEncoder().encode(message).length` _(expression)_
    - :312 `toBe` expected `114` _(literal)_
    - :316 `toMatch` expected `/^[0-9a-f]{20}…[0-9a-f]{20}$/` _(regex)_
    - :319 `toContainText` expected `'VALID'` _(literal)_
    - :320 `toHaveClass` expected `/\bok\b/` _(regex)_
- `verifying or tampering before signing fails with the reason why` — e2e/claims.spec.ts:323
    - :327 `toHaveText` expected `'Sign a message first.'` _(literal)_
    - :328 `toHaveClass` expected `/\bbad\b/` _(regex)_
- `a verdict is about the message on screen, not the one signed earlier` — e2e/claims.spec.ts:332
    - :338 `toContainText` expected `'VALID'` _(literal)_
    - :339 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :347 `toContainText` expected `'INVALID signature'` _(literal)_
    - :348 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :354 `toContainText` expected `'VALID'` _(literal)_
    - :355 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :360 `toContainText` expected `'INVALID signature'` _(literal)_
    - :365 `toContainText` expected `'VALID'` _(literal)_
- `a tampered message fails, says why, and sticks until reset` — e2e/claims.spec.ts:368
    - :373 `toContainText` expected `'VALID'` _(literal)_
    - :377 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :385 `toBe` expected `expected` _(expression)_
    - :386 `toBe` expected `original` _(expression)_
    - :390 `toContainText` expected `'INVALID signature'` _(literal)_
    - :391 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :396 `toContainText` expected `'VALID'` _(literal)_
    - :397 `toHaveClass` expected `/\bok\b/` _(regex)_
- `a tampered signature fails, says why, and sticks until reset` — e2e/claims.spec.ts:400
    - :408 `toHaveClass` expected `/\bbad\b/` _(regex)_
    - :410 `expect` expected _no expected value_ _(none)_
    - :411 `expect` expected _no expected value_ _(none)_
    - :415 `toBe` expected `before` _(expression)_
    - :416 `toBe` expected `before.slice(2)` _(expression)_
    - :417 `toBe` expected _no expected value_ _(none)_
    - :421 `toBe` expected `original` _(expression)_
    - :424 `toContainText` expected `'INVALID signature'` _(literal)_
    - :428 `toContainText` expected `'Reset'` _(literal)_
    - :429 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :430 `toHaveText` expected `'(no signature yet)'` _(literal)_
    - :431 `toBe` expected `original` _(expression)_
    - :435 `toHaveText` expected `'Sign a message first.'` _(literal)_
- `the seed expansion panel is internally consistent and hashes what it shows` — e2e/claims.spec.ts:438
    - :446 `toHaveCount` expected `2` _(literal)_
    - :462 `toBe` expected `'SHA-512'` _(literal)_
    - :463 `toBe` expected `'SHAKE256'` _(literal)_
    - :466 `toBe` expected `sha.digest` _(expression)_
    - :467 `toBe` expected `shake.digest` _(expression)_
    - :469 `toBe` expected `2 * sha.seedLen` _(expression)_
    - :470 `toBe` expected `2 * shake.seedLen` _(expression)_
    - :473 `toBe` expected `64` _(literal)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :479 `toBe` expected `shake.seedLen` _(expression)_
    - :480 `toBe` expected `shortHexOf(seed, 8)` _(expression)_
    - :481 `toBe` expected `shortHexOf(seed.slice(0, sha.seedLen * 2), 8)` _(expression)_
    - :482 `toBe` expected `shake.seedHex` _(expression)_
    - :492 `toContainText` expected `shortHexOf(digest.subarray(0, midpoint).toString('hex'), 8)` _(expression)_
    - :493 `toContainText` expected `shortHexOf(digest.subarray(midpoint).toString('hex'), 8)` _(expression)_
    - :495 `toBeVisible` expected _no expected value_ _(none)_
    - :497 `toHaveCount` expected `0` _(literal)_
- `domain separation rejects exactly the off-diagonal, for contexts you choose` — e2e/claims.spec.ts:500
    - :508 `toHaveText` expected _no expected value_ _(none)_
    - :514 `toHaveText` expected _no expected value_ _(none)_
    - :524 `toEqual` expected `['signature', 'under "alpha-context"', 'under "beta-context"']` _(expression)_
    - :527 `toHaveCount` expected `2` _(literal)_
    - :533 `toEqual` expected `['sig A', '✓ verifies', '✗ rejected']` _(expression)_
    - :534 `toEqual` expected `['sig B', '✗ rejected', '✓ verifies']` _(expression)_
    - :538 `toHaveLength` expected `2` _(literal)_
    - :539 `toBe` expected `sigs[1]` _(expression)_
    - :541 `toEqual` expected `['context = "alpha-context"', 'context = "beta-context"']` _(expression)_
- `contexts preserve every UTF-8 byte and enforce the 255-byte limit` — e2e/claims.spec.ts:544
    - :553 `toHaveText` expected `'✓ VALID signature'` _(literal)_
    - :555 `toContainText` expected `'Inputs changed'` _(literal)_
    - :557 `toHaveText` expected `'✗ INVALID signature'` _(literal)_
    - :560 `toHaveText` expected `'✓ VALID signature'` _(literal)_
    - :565 `toHaveText` expected `'✓ VALID signature'` _(literal)_
    - :569 `toContainText` expected `'256 UTF-8 bytes'` _(literal)_
    - :570 `toContainText` expected `'up to 255'` _(literal)_
    - :574 `toHaveText` expected `'✓ VALID signature'` _(literal)_
- `the matrix describes equal contexts and clears when its inputs change` — e2e/claims.spec.ts:577
    - :585 `toHaveCount` expected `4` _(literal)_
    - :586 `toContainText` expected `'same signature'` _(literal)_
    - :588 `toHaveCount` expected `0` _(literal)_
    - :590 `toHaveCount` expected `2` _(literal)_
    - :591 `toHaveCount` expected `2` _(literal)_
    - :594 `toContainText` expected `'255 UTF-8 bytes'` _(literal)_
    - :595 `toHaveCount` expected `0` _(literal)_
- `the tamper controls verify the bytes they leave on screen` — e2e/claims.spec.ts:598
    - :605 `toHaveValue` expected `'!'` _(literal)_
    - :606 `toContainText` expected `'INVALID'` _(literal)_
    - :610 `toContainText` expected `'INVALID'` _(literal)_
    - :612 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :613 `toContainText` expected `'✓ VALID'` _(literal)_
- `the comparison table agrees with the live exhibits it summarizes` — e2e/claims.spec.ts:618
    - :621 `toBeVisible` expected _no expected value_ _(none)_
    - :625 `toHaveCount` expected `11` _(literal)_
    - :628 `toHaveLength` expected `3` _(literal)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :639 `toBe` expected `scalarHex.length / 2` _(expression)_
    - :651 `toBe` expected `fullSecret.length / 2` _(expression)_
    - :657 `toBe` expected `seedHex.length / 2` _(expression)_
    - :666 `toBe` expected `sigBytes` _(expression)_
    - :674 `toBe` expected `claimed.toFixed(1)` _(expression)_
    - :677 `toHaveCount` expected `2` _(literal)_
    - :682 `expect` expected _no expected value_ _(none)_
    - :688 `toMatch` expected `new RegExp('${op}: [\\d.]+ ms')` _(expression)_
    - :689 `toMatch` expected `new RegExp('${op}: [\\d.]+ ms')` _(expression)_
- `both RFC vectors pass because computed equals expected` — e2e/claims.spec.ts:695
    - :698 `toBeVisible` expected _no expected value_ _(none)_
    - :701 `toHaveCount` expected `2` _(literal)_
    - :706 `expect` expected _no expected value_ _(none)_
    - :707 `toHaveCount` expected `1` _(literal)_
    - :708 `toHaveCount` expected `0` _(literal)_
    - :709 `toMatch` expected `/RFC \d+ §[\d.]+/` _(regex)_
    - :712 `toHaveLength` expected `2` _(literal)_
    - :715 `toBe` expected `expected` _(expression)_
    - :716 `toMatch` expected `/^[0-9a-f]+…[0-9a-f]+$/` _(regex)_
- `every advanced exhibit stays collapsed until asked for` — e2e/claims.spec.ts:722
    - :729 `toBeHidden` expected _no expected value_ _(none)_
    - :730 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_
    - :732 `toBeVisible` expected _no expected value_ _(none)_
    - :733 `toHaveAttribute` expected `'aria-expanded', 'true'` _(expression)_
    - :735 `toBeHidden` expected _no expected value_ _(none)_
    - :736 `toHaveAttribute` expected `'aria-expanded', 'false'` _(expression)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 18916 bytes):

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

Full README: https://github.com/systemslibrarian/crypto-lab-curve448/blob/HEAD/README.md

---

## Key Exchange

- **slug**: `crypto-lab-key-exchange`
- **repo**: https://github.com/systemslibrarian/crypto-lab-key-exchange
- **live**: https://systemslibrarian.github.io/crypto-lab-key-exchange/
- **commit_sha**: `eab008f23117173dbfeec6bd8d3948c1ec3719bd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #086a91
- **MISSING FIELDS**: verification

**Name (H1)**: Key Exchange  — _read from src/ui.ts_

**Subtitle**: DH · ECDH · X25519 · ML-KEM · Hybrid  — _read from src/ui.ts_

**Description**: Walk the five generations of agreeing on a shared secret over an open channel. Run live DH and ECDH, trace ML-KEM encapsulation, and compare the classroom hybrid calculation with X25519MLKEM768 in TLS.  — _read from src/ui.ts_

**Why it matters**: Quantum computers exist today. A fault-tolerant machine can still be too small or slow for Q-Day, when it could compromise an exchange like X25519 at real key sizes. Hybrid TLS adds an ML-KEM secret as a hedge for session confidentiality under the protocol’s security assumptions.  — _read from src/ui.ts_

**Card copy**: Walk from Diffie-Hellman to hybrid post-quantum key exchange, then test a short-code pairing relay to see why the order of commitments and identity checks matters.

**Chips**: Diffie-Hellman · ECDH · X25519 · ML-KEM

**Implements**: AES `src/engine.ts:181`, AES-GCM `src/engine.ts:181`, Diffie-Hellman `src/engine.ts:55`, EC point arithmetic `src/engine.ts:404`, ECDH `src/engine.ts:422`, Ed25519 `src/engine.ts:24`, HKDF `src/engine.ts:164`, LWE `src/ui.ts:1917`, Merkle tree `src/merkle/aes.ts:11`, ML-KEM `src/engine.ts:476`, SHA-256 `src/pairing.ts:52`, Shor's algorithm `src/ui.ts:1545`, X25519 `src/engine.ts:24`

**Attacks shown**: Brute force `src/merkle/eve-core.ts:83`, Chosen-ciphertext attack `src/data.ts:344`, Discrete log `src/data.ts:29`, Factoring `src/data.ts:151`, Invalid curve attack `README.md:51`, Key recovery `src/data.ts:306`, Man-in-the-middle `src/engine.ts:99`

**References**: AES-CBC, AES-ECB, Double Ratchet, Grover's algorithm, Index calculus, Isogeny walk, Kyber, ML-DSA, NTT, Noise protocol, P-256, PQXDH, Pairing, RSA, SIKE, TLS 1.3, X3DH

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/11535218_19` — first seen README.md:168 (2×)
- `10.1007/3-540-39799-X_31` — first seen src/data.ts:265 (1×)
- `10.1007/978-3-642-03356-8_22` — first seen README.md:167 (2×)
- `10.1109/tit.1976.1055638` — first seen README.md:166 (2×)
- `10.1137/s0097539795293172` — first seen README.md:170 (2×)
- `10.17487/RFC10024` — first seen README.md:173 (2×)
- `10.17487/RFC7748` — first seen README.md:169 (2×)
- `10.22331/q-2021-04-15-433` — first seen README.md:171 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:172 (2×)
- `ASIACRYPT 2017` — first seen src/ui.ts:1794 (1×)
- `CRYPTO ’85` — first seen src/data.ts:264 (1×)
- `CRYPTO 2005` — first seen README.md:168 (2×)
- `CRYPTO 2009` — first seen README.md:167 (2×)
- `crypto2009` — first seen src/merkle/ui.ts:180 (1×)
- `crypto2011` — first seen src/merkle/ui.ts:181 (1×)
- `doi.org/10.1007/11535218_19` — first seen README.md:168 (2×)
- `doi.org/10.1007/978-3-642-03356-8_22` — first seen README.md:167 (2×)
- `doi.org/10.1109/tit.1976.1055638` — first seen README.md:166 (2×)
- `doi.org/10.1137/s0097539795293172` — first seen README.md:170 (3×)
- `doi.org/10.1145/73007.73012` — first seen src/merkle/ui.ts:180 (1×)
- `doi.org/10.17487/RFC10024` — first seen README.md:173 (2×)
- `doi.org/10.17487/RFC6189` — first seen README.md:57 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:169 (2×)
- `doi.org/10.22331/q-2021-04-15-433` — first seen README.md:171 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:17 (5×)
- `doi.org/10.6028/NIST.IR.8547` — first seen README.md:82 (2×)
- `doi.org/10.6028/NIST.SP.800-56Ar3` — first seen README.md:80 (1×)
- `eprint.iacr.org/2022/975` — first seen src/data.ts:328 (1×)
- `EUROCRYPT 2023` — first seen src/data.ts:327 (1×)
- `FIPS 197` — first seen README.md:135 (1×)
- `FIPS 203` — first seen README.md:5 (38×)
- `NIST IR 8547` — first seen README.md:82 (3×)
- `NIST SP 800-38A` — first seen README.md:135 (1×)
- `NIST SP 800-56A Rev. 3` — first seen README.md:80 (1×)
- `NIST SP 800-57` — first seen src/ui.ts:318 (1×)
- `NIST SP 800-90A Rev. 1` — first seen scripts/smoke.mjs:177 (1×)
- `RFC 10024` — first seen README.md:17 (16×)
- `RFC 4252` — first seen src/ui.ts:596 (1×)
- `RFC 4253` — first seen src/ui.ts:596 (1×)
- `RFC 6189` — first seen README.md:57 (2×)
- `RFC 7748` — first seen README.md:169 (3×)
- `RFC 7919` — first seen README.md:77 (3×)
- `RFC 8446` — first seen src/data.ts:180 (1×)
- `RFC 9846` — first seen README.md:77 (10×)
- `RFC 9954` — first seen src/data.ts:313 (1×)
- `rfc10024` — first seen README.md:154 (6×)
- `rfc4252` — first seen src/ui.ts:596 (1×)
- `rfc4253` — first seen src/ui.ts:596 (1×)
- `rfc7748` — first seen src/ui.ts:1472 (1×)
- `rfc7919` — first seen README.md:77 (2×)
- `rfc9846` — first seen README.md:77 (3×)
- `rfc9954` — first seen src/data.ts:314 (1×)
- `SP 800-57` — first seen README.md:136 (1×)
- `SP 800-90A` — first seen src/data.ts:162 (1×)
- `SP 800-90A Rev. 1` — first seen src/data.ts:284 (1×)

**README — What Can Go Wrong**:

```text
- **Unauthenticated Diffie–Hellman** is wide open to a man-in-the-middle; key agreement must be authenticated by signatures, certificates, or a PAKE. In this exhibit Alice already trusts Bob’s verification key and verifies his signature over his public share. Bob does not authenticate Alice. The arithmetic playground displays the raw DH secret. It also displays a scope warning when either public share is 1 or p−1, values that [RFC 7919 §5.1](https://www.rfc-editor.org/rfc/rfc7919.html#section-5.1) rejects in negotiated TLS FFDHE groups. Certificate-based TLS 1.3 authenticates the handshake transcript and derives traffic keys separately. See [RFC 9846 §4.5.2](https://www.rfc-editor.org/rfc/rfc9846.html#section-4.5.2) and [§7.1](https://www.rfc-editor.org/rfc/rfc9846.html#section-7.1).
- **A matching short code needs the whole pairing protocol.** In the numeric-comparison subpanel, Eve can force a match in a deliberately three-digit toy by selecting her nonce after seeing the other leg. A SHA-256 commitment to the public shares and nonce made before reveal rejects that late change. The fixed-nonce, non-cryptographic three-digit display is a teaching model, not Bluetooth or an estimate of its six-digit attack probability. [Bluetooth Core Specification v6.3 (5 May 2026), Security Manager §2.3.5.6.2](https://www.bluetooth.com/wp-content/uploads/Files/Specification/HTML/Core_v6.3/out/en/host/security-manager-specification.html) specifies the real P-256, fresh nonce, f4/g, commitment, six-digit confirmation, and abort sequence.
- **Weak or unvalidated group parameters** enable downgrade and precomputation attacks (e.g., Logjam against export-grade DH groups).
- **Reusing an ephemeral DH private key** puts every session that used that key at risk if it is later exposed. Generate a fresh key pair for each exchange and erase the ephemeral secret promptly ([NIST SP 800-56A Rev. 3 §5.6.3.3](https://doi.org/10.6028/NIST.SP.800-56Ar3)). Forward secrecy with respect to a separate long-term authentication key addresses later compromise of that authentication key after the completed session and its keying material have been erased ([RFC 9846 Appendix F.1](https://www.rfc-editor.org/rfc/rfc9846.html#appendix-F.1)).
- **Skipping point/parameter validation** invites small-subgroup and invalid-curve attacks that can leak the private key.
- **Harvest now, decrypt later.** An observer can record the ciphertext and public handshake from sessions whose keys rely on classical DH or ECDH alone. Future quantum hardware capable of breaking that exchange could put the recorded data at risk. This motivates hybrid migration for long-lived confidential data. See [NIST IR 8547 §3](https://doi.org/10.6028/NIST.IR.8547).
```

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:14
    - :14 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:19
    - :19 `toBeVisible` expected _no expected value_ _(none)_
- `migration guidance scopes recorded traffic and the hybrid confidentiality hedge` — e2e/claims.spec.ts:22
    - :28 `toContainText` expected `'records the public handshake and ciphertext'` _(literal)_
    - :29 `toContainText` expected `'whose keys rely only on X25519'` _(literal)_
    - :30 `toContainText` expected `'could put the data at risk'` _(literal)_
    - :32 `toContainText` expected `'Uses a post-quantum KEM'` _(literal)_
    - :33 `toContainText` expected `'under the protocol’s assumptions'` _(literal)_
    - :34 `toContainText` expected `'Uses a post-quantum KEM'` _(literal)_
    - :35 `expect` expected _no expected value_ _(none)_
    - :41 `toEqual` expected `[]` _(expression)_
- `ECDH separates the field, encoded sizes and shared point` — e2e/claims.spec.ts:44
    - :49 `toContainText` expected `'5-bit field with 19 points including infinity'` _(literal)_
    - :50 `toContainText` expected `'Order of the base-point subgroup'` _(literal)_
    - :51 `toContainText` expected `'255-bit prime'` _(literal)_
    - :54 `toHaveText` expected `['(16, 13)', '(16, 13)']` _(expression)_
    - :55 `toContainText` expected `'a·B = b·A'` _(literal)_
    - :60 `toEqual` expected `[]` _(expression)_
- `ECDH shows all roles when their points coincide` — e2e/claims.spec.ts:63
    - :73 `toHaveText` expected `['(5, 1)', '(5, 1)', '(5, 1)', '(5, 1)']` _(expression)_
    - :74 `toHaveCount` expected `1` _(literal)_
    - :75 `toHaveCount` expected `1` _(literal)_
    - :76 `toHaveCount` expected `1` _(literal)_
    - :77 `toHaveCount` expected `1` _(literal)_
    - :78 `toBeVisible` expected _no expected value_ _(none)_
    - :81 `toBeVisible` expected _no expected value_ _(none)_
    - :84 `toEqual` expected `[]` _(expression)_
    - :87 `toBeHidden` expected _no expected value_ _(none)_
    - :88 `toContainText` expected `'Enter whole-number scalars'` _(literal)_
- `noble AES agrees with WebCrypto AES-CBC first blocks for random keys` — e2e/claims.spec.ts:91
    - :113 `toHaveLength` expected `8` _(literal)_
    - :114 `toBe` expected `comparison.webcrypto` _(expression)_
- `displayed work formulas equal independently recomputed values` — e2e/claims.spec.ts:117
    - :126 `toBe` expected `expectedAlice` _(expression)_
    - :127 `toBe` expected `expectedBob` _(expression)_
    - :128 `toBe` expected `expectedEve` _(expression)_
    - :129 `toBe` expected `expectedAlice` _(expression)_
    - :131 `toHaveText` expected `'3L'` _(literal)_
    - :132 `toHaveText` expected `'(|K| + 1) / 2'` _(literal)_
    - :133 `toHaveText` expected `'((L + 1) / 2) × ((|K| + 1) / 2)'` _(literal)_
- `the default Merkle control reports only the observed table matches` — e2e/claims.spec.ts:136
    - :139 `toHaveText` expected `'CONTROL PASSED — table matches 0 puzzles in this run'` _(literal)_
    - :140 `toContainText` expected `"This result measures only that table's matches."` _(literal)_
    - :141 `toContainText` expected `'only a quadratic work gap in this model'` _(literal)_
    - :146 `toEqual` expected `[]` _(expression)_
- `salted table rejects shared-prefix reuse; BROKEN appears only in textbook mode` — e2e/claims.spec.ts:149
    - :151 `toBeChecked` expected _no expected value_ _(none)_
    - :152 `toContainText` expected `'table matches 0 puzzles'` _(literal)_
    - :153 `toContainText` expected `'BROKEN — one table'` _(literal)_
    - :156 `toBeVisible` expected _no expected value_ _(none)_
    - :158 `toContainText` expected `'BROKEN — one table'` _(literal)_
    - :160 `toContainText` expected `'solved all ${count.toLocaleString('en-US')} puzzles'` _(expression)_
    - :164 `toContainText` expected `'table matches 0 puzzles'` _(literal)_
    - :165 `toContainText` expected `'BROKEN — one table'` _(literal)_
- `Bob agreement is computed from both rendered secrets` — e2e/claims.spec.ts:168
    - :171 `toHaveClass` expected `/puzzle-verdict--safe/` _(regex)_
    - :174 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :175 `toBe` expected `alice` _(expression)_
    - :176 `toBe` expected `1` _(literal)_
    - :177 `toContainText` expected `'AGREED'` _(literal)_
    - :181 `toBe` expected `alice` _(expression)_
    - :182 `toHaveText` expected `'NOT AGREED — the two 128-bit values differ'` _(literal)_
- `parameter changes retire claims while a no-op preserves them` — e2e/claims.spec.ts:185
    - :191 `toBeHidden` expected _no expected value_ _(none)_
    - :192 `toHaveText` expected `original ?? ''` _(expression)_
    - :195 `toBeVisible` expected _no expected value_ _(none)_
    - :196 `toHaveAttribute` expected `'data-verdict'` _(literal)_
    - :197 `toBeDisabled` expected _no expected value_ _(none)_
    - :198 `toContainText` expected `'Previous results retired'` _(literal)_
- `Eve counter matches its derived prediction and the payload is transcript-only` — e2e/claims.spec.ts:201
    - :221 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :222 `toContainText` expected `'RECOVERED BY THE EAVESDROPPER'` _(literal)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :226 `toBe` expected `predicted` _(expression)_
    - :244 `toEqual` expected `['b', 'cap', 'transcript']` _(expression)_
    - :245 `toEqual` expected `['puzzles', 'targetIndex']` _(expression)_
    - :246 `toEqual` expected `['c1', 'c2', 'c3', 'prefix']` _(expression)_
    - :247 `toBe` expected `0` _(literal)_
    - :248 `toMatch` expected `/"(?:u|s|bobChoice|puzzlePosition)"\s*:/` _(regex)_
- `negative claim remains visible in the all-green recovery fixture` — e2e/claims.spec.ts:251
    - :254 `toHaveText` expected `'1'` _(literal)_
    - :255 `toContainText` expected `'table matches 0 puzzles'` _(literal)_
    - :256 `toHaveClass` expected `/puzzle-verdict--safe/` _(regex)_
    - :257 `toHaveClass` expected `/puzzle-verdict--safe/` _(regex)_
    - :259 `toContainText` expected `'RECOVERED BY THE EAVESDROPPER', { timeout: 120_000 }` _(expression)_
    - :260 `toHaveText` expected `'AGREED — AND RECOVERED BY THE EAVESDROPPER'` _(literal)_
    - :261 `toBeVisible` expected _no expected value_ _(none)_
    - :262 `toHaveText` expected `NEGATIVE_CLAIM` _(expression)_
- `Bob publishes a nonzero index and reports both follow-up AES decryptions` — e2e/claims.spec.ts:265
    - :270 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :272 `toHaveText` expected `'2'` _(literal)_
- `numeric puzzle counts stay synchronized with the range control` — e2e/claims.spec.ts:275
    - :278 `toHaveValue` expected `'333'` _(literal)_
    - :279 `toHaveText` expected `'333'` _(literal)_
    - :281 `toHaveText` expected `'999'` _(literal)_
- `displayed Eve tolerance follows independent search costs for each solved puzzle` — e2e/claims.spec.ts:284
    - :301 `expect` expected _no expected value_ _(none)_
    - :302 `toBeCloseTo` expected `6 * Math.sqrt(variance), 2` _(expression)_
- `selecting Bob again retires the previous Eve recovery` — e2e/claims.spec.ts:305
    - :309 `toContainText` expected `'RECOVERED BY THE EAVESDROPPER', { timeout: 120_000 }` _(expression)_
    - :311 `toHaveAttribute` expected `'data-verdict'` _(literal)_
    - :312 `toContainText` expected `'previous result was retired'` _(literal)_
    - :313 `toHaveText` expected `'—'` _(literal)_
    - :314 `toContainText` expected `'RECOVERED'` _(literal)_
- `late worker progress cannot overwrite a newer Bob selection` — e2e/claims.spec.ts:317
    - :339 `toHaveText` expected `'—'` _(literal)_
    - :340 `toBeEnabled` expected _no expected value_ _(none)_
    - :341 `toHaveText` expected `currentStatus!` _(expression)_
- `fallback ${action} stops suspended work and preserves the current verdict` — e2e/claims.spec.ts:345
    - :376 `toContainText` expected `'main-thread fallback'` _(literal)_
    - :382 `toBe` expected `1` _(literal)_
    - :383 `toHaveText` expected `verdict!` _(expression)_
    - :384 `toHaveText` expected `currentStatus!` _(expression)_
    - :385 `toBeDisabled` expected _no expected value_ _(none)_
    - :386 `toHaveText` expected `action === 'cancel' ? '0' : '—'` _(expression)_
- `real-scale exponent is recomputed from the displayed expected-half formula` — e2e/claims.spec.ts:390
    - :394 `toBe` expected `58` _(literal)_
    - :396 `toEqual` expected `[30, Math.floor(Math.log2(expected))]` _(expression)_
- `the synthesis identifies X25519 as an ECDH function` — e2e/claims.spec.ts:400
    - :404 `toBeVisible` expected _no expected value_ _(none)_
    - :405 `toContainText` expected `'using Curve25519, including the byte encoding'` _(literal)_
    - :406 `toContainText` expected `'protocol authentication, and implementation'` _(literal)_
    - :407 `toContainText` expected `'presumed hardness of Module-LWE'` _(literal)_
    - :408 `toHaveAttribute` expected _no expected value_ _(none)_
    - :413 `toEqual` expected `[]` _(expression)_
- `TLS 1.3 timeline distinguishes fresh key shares from PSK-only and early data` — e2e/claims.spec.ts:416
    - :420 `toContainText` expected `'uses fresh (EC)DHE shares for certificate-based key exchange'` _(literal)_
    - :421 `toContainText` expected `'pre-shared-key-only mode omits a fresh share'` _(literal)_
    - :422 `toContainText` expected `'0-RTT data lacks forward secrecy'` _(literal)_
    - :425 `toEqual` expected `[]` _(expression)_
- `the KEM panel distinguishes fresh key generation from encapsulation` — e2e/claims.spec.ts:428
    - :432 `toContainText` expected `'Each run generates a fresh key pair for Alice.'` _(literal)_
    - :433 `toContainText` expected `'derive a shared key and a ciphertext'` _(literal)_
    - :434 `toContainText` expected `'requires an approved random bit generator'` _(literal)_
    - :435 `toContainText` expected `'secrets agree: ✓'` _(literal)_
    - :436 `toContainText` expected `'1,184 B'` _(literal)_
    - :437 `toContainText` expected `'1,088 B'` _(literal)_
    - :440 `toEqual` expected `[]` _(expression)_
- `hybrid teaching checks distinguish agreement, derivation and TLS` — e2e/claims.spec.ts:443
    - :447 `toContainText` expected `'raw Diffie–Hellman shared secret'` _(literal)_
    - :449 `toHaveText` expected `'2'` _(literal)_
    - :450 `toHaveText` expected `/^[a-f0-9]{16}…[a-f0-9]{8}$/` _(regex)_
    - :453 `toHaveText` expected `'15'` _(literal)_
    - :454 `toHaveText` expected `/^[a-f0-9]{16}…[a-f0-9]{8}$/` _(regex)_
    - :455 `toHaveText` expected `original` _(expression)_
    - :457 `toContainText` expected `'1,216 bytes'` _(literal)_
    - :458 `toContainText` expected `'1,120 bytes'` _(literal)_
    - :459 `toContainText` expected `'Peer authentication is a separate check.'` _(literal)_
    - :460 `toContainText` expected `'encrypts internal randomness'` _(literal)_
    - :461 `toContainText` expected `'SecP hybrid groups place ECDHE first'` _(literal)_
    - :462 `toContainText` expected `'abort if their X25519 shared secret is all zero'` _(literal)_
    - :465 `toEqual` expected `[]` _(expression)_

**Mutation records** (6 file(s)):

- `mutation-evidence-challenge.json` (17368 bytes)
- `scripts/challenge-mutations.mjs` (11962 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation-report.mjs` (2684 bytes)
- `scripts/mutation-report.test.mjs` (3566 bytes)
- `scripts/mutations.mjs` (4251 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 33054 bytes):

```markdown
## What It Is

An interactive walk through five generations of key exchange: Diffie–Hellman (1976), ECDH (1985), X25519 (2006), ML-KEM (FIPS 203, 2024), and hybrid X25519+ML-KEM (2024). A prequel section runs Merkle puzzles (1978): key agreement from AES alone, with real work counters, and shows the protocol's quadratic limit. The prequel is not a sixth generation and the five-generation timeline remains unchanged. The point is that the generations are not five different problems — they are one problem ("agree on a shared secret over an open channel") addressed by several constructions. X25519 is a concrete elliptic-curve Diffie–Hellman function, ML-KEM derives a shared key and ciphertext from the recipient’s public key and fresh randomness, and the hybrid combines two secrets inside a protocol.

The Merkle section uses real single-block AES-128 from [`@noble/ciphers`](https://github.com/paulmillr/noble-ciphers). Its safe default is a clearly labelled lab modification: each puzzle has an independent public key prefix. The shared-zero-prefix form printed in Boneh–Shoup v0.6 §10.8 remains available only behind a **BROKEN** switch because one reusable `E(k, 0)` table solves every puzzle. Neither form is production cryptography.

Puzzle indices run from 1 through L, reserving zero for the check block. This
prevents identifying a shuffled puzzle just by comparing its index and check
ciphertexts. Bob reports first-match trials, the uniqueness audit, and both
follow-up AES decryptions separately. Eve's variance uses a sum of independent
puzzle-search costs. A cancelled, rebuilt, or replaced run cannot update the
current verdict, including when Worker is unavailable and work falls back to the
main thread.

The first three public-key generations rely on the hardness of the discrete-log problem in Z_p* or on an elliptic curve, which Shor's algorithm addresses in polynomial time on a sufficiently capable quantum computer. Fault tolerance controls errors. Q-Day for these exchanges would also require the capacity and speed to compromise real keys in practice. ML-KEM rests on the presumed hardness of Module-LWE over polynomial rings. [FIPS 203 §1](https://doi.org/10.6028/NIST.FIPS.203) describes it as currently believed to resist attacks by large-scale quantum computers. Hybrid key agreement combines two shared secrets to hedge the confidentiality of the handshake secret under the protocol’s security assumptions. The DH and ECDH primitives are implemented from scratch in TypeScript with deliberately tiny parameters so the math is visible; the discrete-log attack on Z_p* is real and runs in milliseconds. The ML-KEM step is **real ML-KEM-768 (FIPS 203)** from [`@noble/post-quantum`](https://github.com/paulmillr/noble-post-quantum) — standardized parameters, full Module-LWE, NTT, and compression. The live hybrid calculator uses a four-byte toy Diffie–Hellman value and a real ML-KEM secret as inputs to standalone labelled HKDF-SHA-256. The TLS group X25519MLKEM768 concatenates two 32-byte secrets in ML-KEM-first order and passes the result to the TLS key schedule. RFC 10024 §6 relies on the TLS transcript in its security analysis. The browser exercise does not establish an authenticated channel, certify a random generator, or provide constant-time execution or guaranteed memory erasure.

At the end of the page, the [Challenge](https://systemslibrarian.github.io/crypto-lab-key-exchange/#challenge) lets students write the attack on the short pairing code themselves in Python. They measure it twice: once with the commitment in the wrong order, and once in the correct order.
```

Full README: https://github.com/systemslibrarian/crypto-lab-key-exchange/blob/HEAD/README.md

---

## SSH Handshake

- **slug**: `crypto-lab-ssh-handshake`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ssh-handshake
- **live**: https://systemslibrarian.github.io/crypto-lab-ssh-handshake/
- **commit_sha**: `182b0db72901373ee1b026dbad78fbb69284ec7b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS | SIGNATURES  ·  **level**: intermediate  ·  **--accent**: #0b7fab
- **MISSING FIELDS**: verification

**Name (H1)**: SSH Handshake  — _read from src/ui.ts_

**Subtitle**: Transport handshake · ephemeral ECDH + host-key sig · known_hosts TOFU  — _read from src/ui.ts_

**Description**: Run a real forward-secret SSH transport handshake in your browser — ephemeral ECDH keyed to a host-key signature over the exchange hash — then watch known_hosts pin the fingerprint on first contact and reject any later key swap.  — _read from src/ui.ts_

**Why it matters**: SSH has no CA: the first connection is a leap of faith, and a MITM there pins itself instead of the real host. Knowing what TOFU catches — and what SSHFP or @cert-authority add — is the difference between real server authentication and a false sense of it.  — _read from src/ui.ts_

**Card copy**: How SSH sets up a connection and remembers servers: X25519 key exchange, Ed25519 signatures over the exchange hash, and catching a changed host key under each StrictHostKeyChecking mode.

**Chips**: X25519 · Ed25519 · TOFU · known_hosts

**Implements**: AES `src/bpp/cbc-and-mac.ts:49`, AES-CBC `src/bpp/cbc-and-mac.ts:49`, AES-CTR `src/bpp/ctr.ts:5`, ChaCha20 `src/bpp/chachapoly.ts:40`, ChaCha20-Poly1305 `src/bpp/chachapoly.ts:40`, ECDH `src/engine.ts:45`, ECDSA `src/ca.ts:25`, Ed25519 `src/bpp/kex.ts:95`, HMAC `src/bpp/cbc-and-mac.ts:24`, P-256 `src/ca.ts:25`, Poly1305 `src/bpp/chachapoly.ts:40`, SHA-256 `src/bpp/cbc-and-mac.ts:34`, X25519 `src/bpp/kex.ts:77`

**Attacks shown**: Man-in-the-middle `src/data.ts:361`

**References**: AES-GCM, Ed448, EdDSA, Kerberos, MD5, ML-DSA, ML-KEM, RSA, SHA-1, SHA-512, TLS 1.3, X3DH

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/sp.2009.5` — first seen README.md:166 (2×)
- `10.1145/2660267.2660286` — first seen README.md:164 (2×)
- `10.14722/ndss.2016.23418` — first seen README.md:165 (2×)
- `10.17487/RFC4253` — first seen README.md:160 (2×)
- `10.17487/RFC7748` — first seen README.md:161 (2×)
- `10.17487/RFC8032` — first seen README.md:162 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:163 (2×)
- `doi.org/10.1109/sp.2009.5` — first seen README.md:166 (2×)
- `doi.org/10.1145/2660267.2660286` — first seen README.md:164 (3×)
- `doi.org/10.14722/ndss.2016.23418` — first seen README.md:165 (2×)
- `doi.org/10.17487/RFC4253` — first seen README.md:160 (3×)
- `doi.org/10.17487/RFC7748` — first seen README.md:161 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:162 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:163 (2×)
- `draft-ietf-sshm-chacha20-poly1305-04` — first seen README.md:92 (4×)
- `draft-ietf-sshm-strict-kex-02` — first seen src/data.ts:207 (2×)
- `FIPS 180-4` — first seen README.md:163 (2×)
- `NIST SP 800-38A` — first seen README.md:88 (2×)
- `RFC 4231` — first seen src/data.ts:222 (1×)
- `RFC 4251` — first seen src/data.ts:177 (1×)
- `RFC 4253` — first seen README.md:93 (24×)
- `RFC 4255` — first seen README.md:61 (5×)
- `RFC 5656` — first seen src/data.ts:242 (2×)
- `RFC 6594` — first seen src/data.ts:237 (2×)
- `RFC 6668` — first seen src/data.ts:187 (1×)
- `RFC 7479` — first seen src/data.ts:239 (2×)
- `RFC 7748` — first seen README.md:161 (2×)
- `RFC 8032` — first seen README.md:162 (2×)
- `RFC 8308` — first seen README.md:167 (3×)
- `RFC 8439` — first seen src/data.ts:217 (2×)
- `RFC 8709` — first seen src/ca.ts:49 (4×)
- `RFC 8731` — first seen src/data.ts:252 (1×)
- `rfc4231` — first seen src/data.ts:223 (1×)
- `rfc4251` — first seen src/data.ts:178 (1×)
- `rfc4253` — first seen src/data.ts:183 (3×)
- `rfc4255` — first seen src/data.ts:233 (1×)
- `rfc5656` — first seen src/data.ts:243 (1×)
- `rfc6594` — first seen src/data.ts:238 (1×)
- `rfc6668` — first seen src/data.ts:188 (1×)
- `rfc8308` — first seen src/data.ts:193 (1×)
- `rfc8439` — first seen src/data.ts:218 (1×)
- `rfc8709` — first seen src/data.ts:248 (1×)
- `rfc8731` — first seen src/data.ts:253 (1×)

**README — What Can Go Wrong**:

```text
- **TOFU does not protect first contact** — an active man-in-the-middle on the very first connection is pinned as if legitimate; trust-on-first-use only detects *changes* afterward.
- **Ignoring `REMOTE HOST IDENTIFICATION HAS CHANGED!`** — dismissing the known_hosts warning, or reflexively removing the pin, discards the one signal that distinguishes a planned key rotation from an attack.
- **`StrictHostKeyChecking no`** — a changed key still triggers a warning and the existing pin remains. OpenSSH may continue with password/keyboard-interactive authentication, forwarding and UpdateHostkeys disabled; this does not restore trust in the host identity. This demo explicitly models those restrictions as transport-policy metadata, because it has no user-authentication or forwarding layers. The policy wrapper rolls back the engine's first-contact auto-pin after a failed signature or key exchange, and never offers that failed handshake for acceptance. Intentional pin replacement requires out-of-band verification and an explicit remove/reconnect flow. Other OpenSSH conditions (such as ExitOnForwardFailure) may still abort; this is not full client parity. Source: [pinned OpenSSH HOST_CHANGED/continue_unsafe](https://github.com/openssh/openssh-portable/blob/813f670ccc086aeb48ca6bf701e6a73c098a65bb/sshconnect.c#L1231-L1344).
- **SSHFP without DNSSEC** — verifying a fingerprint via an unsigned DNS record can itself be spoofed, so the "out-of-band" check lies.
- **Accepting a fingerprint without real out-of-band verification** — clicking through the `ask` prompt without comparing the fingerprint through a trusted channel defeats the purpose of the prompt.
- **Reading CBC packet length before checking the MAC** — the APW/Boneh–Shoup exhibit shows how distinguishable receiver reactions disclose 14 or 32 plaintext bits even though the eventual HMAC fails.
- **Assuming valid packet tags prove completeness** — Terrapin manipulates pre-NEWKEYS sequence numbers, deletes EXT_INFO, and still gives the client a valid Poly1305 tag on every packet it receives.
```

**Claims tested** (tests/e2e/claims.spec.ts, 19 test(s)):

- `(assertions outside a test block)` — tests/e2e/claims.spec.ts:15
    - :15 `toHaveText` expected `'After the handshake: the packet layer'` _(literal)_
- `(assertions outside a test block)` — tests/e2e/claims.spec.ts:20
    - :20 `toHaveText` expected `'Target captured.'` _(literal)_
- `(assertions outside a test block)` — tests/e2e/claims.spec.ts:21
    - :21 `toBeEnabled` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — tests/e2e/claims.spec.ts:30
    - :30 `toBe` expected `computed` _(expression)_
- `(assertions outside a test block)` — tests/e2e/claims.spec.ts:31
    - :31 `toHaveText` expected `computed` _(expression)_
- `[mutation:apw-ideal] idealised receiver verdict follows real CBC XOR` — tests/e2e/claims.spec.ts:34
    - :39 `toHaveText` expected `'⚠ ALARM — PLAINTEXT LEAKED (32 bits)'` _(literal)_
    - :43 `toContainText` expected `'ℓ = ${length.toLocaleString()}'` _(expression)_
    - :44 `toContainText` expected `'bytes counted'` _(literal)_
- `[mutation:apw-openssh] pre-5.2 verdict follows the range oracle` — tests/e2e/claims.spec.ts:47
    - :53 `toHaveText` expected `'⚠ ALARM — PLAINTEXT LEAKED (14 bits)'` _(literal)_
    - :54 `toHaveText` expected `'FIN'` _(literal)_
- `pre-5.2 aligned wait recovers the displayed 32-bit prefix` — tests/e2e/claims.spec.ts:58
    - :64 `toHaveText` expected `'⚠ ALARM — PLAINTEXT LEAKED (32 bits)'` _(literal)_
    - :65 `toHaveText` expected `'WAIT → MAC_ERROR'` _(literal)_
    - :66 `toBe` expected `'MAC_ERROR'` _(literal)_
- `[mutation:apw-no-recovery-${depth}] invalid length cannot establish a ${depth}-bit recovery` — tests/e2e/claims.spec.ts:71
    - :78 `toHaveText` expected `'DISCONNECT'` _(literal)_
    - :79 `toContainText` expected `'No plaintext prefix recovered'` _(literal)_
    - :80 `toHaveCount` expected `0` _(literal)_
    - :81 `toHaveCount` expected `0` _(literal)_
    - :82 `toHaveCount` expected `0` _(literal)_
- `idealised over-budget wait shows cost without claiming recovery` — tests/e2e/claims.spec.ts:86
    - :92 `toHaveText` expected `'WAIT'` _(literal)_
    - :93 `toContainText` expected `'Cost shown; run not performed'` _(literal)_
    - :94 `toHaveCount` expected `0` _(literal)_
    - :95 `toHaveCount` expected `0` _(literal)_
- `[mutation:apw-ctr] AES-CTR output and recovery candidate match independent OpenSSL computation` — tests/e2e/claims.spec.ts:98
    - :104 `toBeVisible` expected _no expected value_ _(none)_
    - :110 `toBe` expected `await readBytes('#apw-cstar')` _(expression)_
    - :114 `toBe` expected `expected` _(expression)_
    - :117 `toBe` expected `xorHex(expected, await readBytes('#apw-ctr-last'), await readBytes('#apw-ctr-predecessor')).slice(0, 32)` _(expression)_
    - :119 `toBe` expected `String(unrelated)` _(expression)_
    - :121 `toHaveText` expected `'✓ DEFENCE HELD — AES-CTR USED AN UNRELATED KEYSTREAM BLOCK'` _(literal)_
    - :123 `toHaveCount` expected `0` _(literal)_
    - :124 `toContainText` expected `'INCONCLUSIVE'` _(literal)_
- `changed APW inputs retire results while reselecting the same inputs preserves them` — tests/e2e/claims.spec.ts:128
    - :137 `toContainText` expected `'(14 bits)'` _(literal)_
    - :138 `toBe` expected `prime` _(expression)_
    - :141 `toHaveCount` expected `0` _(literal)_
    - :142 `toContainText` expected `'retired'` _(literal)_
    - :144 `toContainText` expected `'(32 bits)'` _(literal)_
    - :146 `toHaveCount` expected `0` _(literal)_
    - :147 `toContainText` expected `'retired'` _(literal)_
    - :149 `toBeVisible` expected _no expected value_ _(none)_
    - :151 `toContainText` expected `'retired'` _(literal)_
    - :152 `toHaveCount` expected `0` _(literal)_
    - :153 `toHaveCount` expected `0` _(literal)_
    - :154 `toBeDisabled` expected _no expected value_ _(none)_
    - :155 `toBeDisabled` expected _no expected value_ _(none)_
- `changing the fix retires its verdict and reselecting the same fix is a no-op` — tests/e2e/claims.spec.ts:158
    - :163 `toBeVisible` expected _no expected value_ _(none)_
    - :165 `toBeVisible` expected _no expected value_ _(none)_
    - :167 `toHaveCount` expected `0` _(literal)_
    - :168 `toContainText` expected `'retired'` _(literal)_
- `[mutation:apw-chacha] ChaCha defence is tied to the real Poly1305 rejection` — tests/e2e/claims.spec.ts:171
    - :176 `toHaveText` expected `'✓ DEFENCE HELD — POLY1305 REJECTED BEFORE PAYLOAD DECRYPTION'` _(literal)_
    - :177 `toBe` expected `'true'` _(literal)_
- `measured rates equal displayed hits divided by attempts` — tests/e2e/claims.spec.ts:180
    - :186 `toBeVisible` expected _no expected value_ _(none)_
    - :193 `toBe` expected `hits14 / total` _(expression)_
    - :194 `toBe` expected `hits32 / total` _(expression)_
    - :198 `toBeVisible` expected _no expected value_ _(none)_
    - :199 `toHaveText` expected `'VERIFIED'` _(literal)_
- `[mutation:strict-kex] safe default rejects IGNORE at the computed strict-kex rule` — tests/e2e/claims.spec.ts:202
    - :205 `toContainText` expected `'STRICT KEX ACTIVE'` _(literal)_
    - :206 `toContainText` expected `'host signature FAILS'` _(literal)_
    - :208 `toHaveText` expected `'✓ DEFENCE HELD — STRICT KEX REJECTED SSH_MSG_IGNORE'` _(literal)_
    - :209 `toHaveText` expected `'2'` _(literal)_
- `[mutation:terrapin] delivered sequence matches C.Rcv and authenticated truncation is proved` — tests/e2e/claims.spec.ts:212
    - :218 `toContainText` expected `'BROKEN MODE'` _(literal)_
    - :220 `toHaveText` expected `'UNCHANGED'` _(literal)_
    - :221 `toBe` expected `originalH` _(expression)_
    - :229 `toEqual` expected `{` _(expression)_
    - :236 `toHaveText` expected `'⚠ ALARM — PACKET DELETED, MAC VALID'` _(literal)_
    - :238 `toBe` expected `counterValues['client-receive']` _(expression)_
    - :239 `toBe` expected `await fixture.getAttribute('data-delivered-sequence')` _(expression)_
    - :240 `toHaveText` expected `'AUTHENTICATED — AND TRUNCATED'` _(literal)_
    - :241 `toContainText` expected `'A valid MAC on every delivered packet does not mean no packet was deleted.'` _(literal)_
    - :242 `toContainText` expected `'VERIFIED'` _(literal)_
    - :243 `toContainText` expected `'VERIFIED'` _(literal)_
    - :244 `toContainText` expected `'NEVER ARRIVED'` _(literal)_
    - :245 `toHaveText` expected `'MISSING'` _(literal)_
    - :246 `toHaveText` expected `'MISSING'` _(literal)_
- `delete without IGNORE, late IGNORE, and one-sided strict kex fail safely` — tests/e2e/claims.spec.ts:249
    - :253 `toContainText` expected `'one-sided support is not negotiation'` _(literal)_
    - :256 `toContainText` expected `'sequence-number mismatch'` _(literal)_
    - :259 `toContainText` expected `'IGNORE after NEWKEYS would need a valid encrypted packet and tag'` _(literal)_
- `retirement and no-op guards remove the overclaim and keep safe defaults inert` — tests/e2e/claims.spec.ts:262
    - :265 `expect` expected _no expected value_ _(none)_
    - :266 `expect` expected _no expected value_ _(none)_
    - :268 `toEqual` expected `[` _(expression)_
    - :279 `toContainText` expected `'No broken receiver selected'` _(literal)_
    - :280 `toHaveCount` expected `0` _(literal)_
    - :285 `toContainText` expected `'the tag is not CBC ciphertext'` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (1948 bytes)
- `scripts/challenge-mutations.mjs` (1735 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)
- `scripts/mutation-test.mjs` (4844 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23132 bytes):

```markdown
## What It Is

An interactive model of the **SSH transport-layer handshake** and the **`known_hosts` / Trust-On-First-Use** flow that authenticates the server. The server holds a long-term host key; every connection generates fresh ephemeral ECDH keys on both sides; the server signs a single teaching-model "exchange hash" over selected KEX fields to prove possession of its host private key, and the client verifies that signature and then compares the host fingerprint against its known_hosts pin. The crypto is real: ephemeral **X25519** with an automatic **ECDH P-256** fallback for key agreement, and **Ed25519** with an automatic **ECDSA P-256** fallback for the host signature, all via the Web Crypto API. The problem SSH solves with this is **authenticating a server you have no CA path and no web-of-trust path to**: the first connection pins the host key (an unverified leap of faith), and every connection after that detects whether the key changed. A focused packet-layer section then builds real AES-CBC/HMAC-SHA-256 and `chacha20-poly1305@openssh.com` packets to expose the APW length oracle and the Terrapin prefix-truncation attack, plus their AES-CTR/strict-kex defenses. The core engine still uses compact JSON messages, and the lab does not implement general algorithm negotiation, channels, or user authentication; it is not a re-implementation of OpenSSH.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ssh-handshake/blob/HEAD/README.md

---

## E91

- **slug**: `crypto-lab-e91`
- **repo**: https://github.com/systemslibrarian/crypto-lab-e91
- **live**: https://systemslibrarian.github.io/crypto-lab-e91/
- **commit_sha**: `4082fdac4f0671c67c252edc73806092dca62076` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #086e96
- **MISSING FIELDS**: verification

**Name (H1)**: E91  — _read from src/ui.ts_

**Subtitle**: Ekert 1991 · Entanglement-based QKD · CHSH Bell test  — _read from src/ui.ts_

**Description**: Run a CHSH Bell test on streams of entangled singlet pairs, watch |S| sit near Tsirelson's bound 2√2 ≈ 2.828, then switch on an intercept-resend Eve and see |S| fall to √2 ≈ 1.414, below the classical bound of 2. Channel noise lowers |S| too.  — _read from src/ui.ts_

**Why it matters**: Quantum computers already exist. Fault tolerance keeps errors in check during a calculation. Q-Day would require enough capacity and speed to break a deployed public-key system in practice. E91 uses Bell-test statistics to help bound an eavesdropper's information under specified protocol and device assumptions. This simulation compares those statistics with the classical bound; it does not certify a secret key.  — _read from src/ui.ts_

**Card copy**: Simulate E91 entanglement-based key distribution, estimate a CHSH Bell statistic, and see how biased selection of coincidences can mislead a Bell check. The model does not prove finite-key or device-independent security.

**Chips**: E91 · Entanglement · CHSH Bell Test · QKD

**Implements**: E91 `src/engine.ts:375`

**Attacks shown**: _none derived_

**References**: BB84, Grover's algorithm, Shor's algorithm

**Standards body**: _none_

**Implementation**: idealized statistical simulation

**Spec citations, exactly as written**:

- `10.1016/j.tcs.2014.05.025` — first seen README.md:159 (2×)
- `10.1103/PhysRevLett.23.880` — first seen README.md:162 (2×)
- `10.1103/physrevlett.67.661` — first seen README.md:158 (2×)
- `10.1103/PhysRevLett.68.3121` — first seen README.md:160 (2×)
- `10.1103/PhysRevLett.84.4733` — first seen README.md:163 (2×)
- `10.1103/PhysRevLett.85.441` — first seen README.md:161 (2×)
- `10.1103/PhysRevLett.98.230501` — first seen README.md:165 (2×)
- `10.1126/sciadv.1500793` — first seen README.md:164 (2×)
- `doi.org/10.1007/BF00417500` — first seen src/data.ts:309 (1×)
- `doi.org/10.1016/j.tcs.2014.05.025` — first seen README.md:159 (2×)
- `doi.org/10.1038/nature15759` — first seen src/data.ts:333 (1×)
- `doi.org/10.1038/s41586-020-2401-y` — first seen README.md:80 (2×)
- `doi.org/10.1038/s41586-022-04891-y` — first seen src/data.ts:365 (1×)
- `doi.org/10.1038/s41586-022-04941-5` — first seen src/data.ts:357 (1×)
- `doi.org/10.1103/PhysRevLett.120.030501` — first seen README.md:80 (1×)
- `doi.org/10.1103/PhysRevLett.127.050503` — first seen README.md:144 (2×)
- `doi.org/10.1103/PhysRevLett.23.880` — first seen README.md:162 (4×)
- `doi.org/10.1103/PhysRevLett.49.1804` — first seen src/data.ts:317 (1×)
- `doi.org/10.1103/physrevlett.67.661` — first seen README.md:158 (4×)
- `doi.org/10.1103/PhysRevLett.68.3121` — first seen README.md:160 (2×)
- `doi.org/10.1103/PhysRevLett.84.4733` — first seen README.md:163 (3×)
- `doi.org/10.1103/PhysRevLett.85.441` — first seen README.md:161 (2×)
- `doi.org/10.1103/PhysRevLett.98.230501` — first seen README.md:165 (2×)
- `doi.org/10.1126/sciadv.1500793` — first seen README.md:164 (2×)
- `doi.org/10.1126/science.aan3211` — first seen README.md:80 (2×)

**Stated limitations (page)**:

- _(caveat, src/ui.ts)_ What this simulation does and does not model

**README — What Can Go Wrong**:

```text
- **Source phase and analyzer angle are different.** Fine-structure splitting in an entangled-photon source can change the relative phase of the emitted state. Here the misalignment control rotates Bob’s analyzer. Candidate-bit agreement is the fraction of matching sifted bits in this model. [E91 source and orientation study](https://arxiv.org/abs/2412.03753).
- **A missing 2√2 is ambiguous.** Eavesdropping, noise and misalignment can reduce the expected |S| in this model. Independent loss leaves the expectation unchanged but can make the evidence inconclusive. The simulator reports a Bell-test outcome and displays candidate bits. Acceptance or rejection of a final key requires a separate protocol rule.
- **A Bell pass is not a key.** The five-step panel displays candidate sifted bits from a preselected shared 45° setting and tests separate CHSH rounds. Its confidence interval addresses the modeled correlations under independent-trial and fair-sampling assumptions; it neither certifies an untrusted source nor establishes a finite-key secret. Real QKD needs authenticated public discussion, error reconciliation, privacy amplification with an entropy bound, and a security proof for its devices and protocol.
- **Finite-key effects.** Real E91 needs finite-key security corrections and enough rounds for the CI to tighten; a small sample can leave the verdict inconclusive or misleading (this demo models the statistics but not full finite-key proofs).
- **Detector side-channels (real hardware).** Physical implementations face detector-blinding, timing, and efficiency-loophole attacks that an idealized simulation does not capture.
- **Unauthenticated classical channel.** The public discussion/sifting channel must be authenticated; without it, a man-in-the-middle can defeat QKD regardless of the Bell test.
- **The detection-efficiency (loss) loophole.** Low detection efficiency can let a local hidden-variable model fake a Bell violation, so loss must be accounted for in any real security claim.
- **Fair loss and selective loss differ.** The channel slider discards pairs independently of settings and outcomes, which leaves expected |S| unchanged. The separate exact classical model filters coincidences by local detector rules and can fake an apparent violation on a biased subset. See [Larsson, *Loopholes in Bell Inequality Tests of Local Realism* (2014)](https://arxiv.org/abs/1407.0363); a loophole-aware protocol must handle missing rounds, and real device-independent QKD needs much more than this comparison.
```

**Claims tested** (e2e/claims.spec.ts, 66 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:137
    - :137 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:139
    - :139 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:141
    - :141 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:161
    - :161 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:174
    - :174 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:180
    - :180 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:181
    - :181 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:199
    - :199 `toBeCloseTo` expected `n.absS, 3` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:200
    - :200 `toBeCloseTo` expected `n.ciLo, 3` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:201
    - :201 `toBeCloseTo` expected `n.ciHi, 3` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:202
    - :202 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:203
    - :203 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:205
    - :205 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:206
    - :206 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:211
    - :211 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:212
    - :212 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:213
    - :213 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:214
    - :214 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:216
    - :216 `toBe` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:221
    - :221 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:222
    - :222 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:224
    - :224 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:225
    - :225 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:227
    - :227 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:228
    - :228 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:235
    - :235 `toHaveLength` expected `4` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:236
    - :236 `toEqual` expected `[` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:245
    - :245 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:252
    - :252 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:255
    - :255 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:258
    - :258 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:259
    - :259 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:260
    - :260 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:261
    - :261 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:265
    - :265 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:276
    - :276 `toBe` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:279
    - :279 `toBe` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:282
    - :282 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:283
    - :283 `toBe` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:293
    - :293 `toBe` expected `bob.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:294
    - :294 `toBe` expected `Math.min(64, k.siftedBits)` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:295
    - :295 `toHaveLength` expected `alice.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:297
    - :297 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:303
    - :303 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:304
    - :304 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:306
    - :306 `toBe` expected `k.siftedBits > 64` _(expression)_
- `ideal channel: verdict, |S| and key agreement all follow the numbers on screen` — e2e/claims.spec.ts:311
    - :315 `toHaveText` expected `'E91'` _(literal)_
    - :322 `toBe` expected `'Bell violation observed'` _(literal)_
    - :324 `toBeCloseTo` expected `TSIRELSON, 2` _(expression)_
    - :325 `expect` expected _no expected value_ _(none)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :330 `toBe` expected `100` _(literal)_
    - :331 `toBe` expected `100` _(literal)_
    - :332 `toBe` expected `true` _(expression)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :339 `toEqual` expected `[-1, -1, -1, 1]` _(expression)_
- `the gauge draws the number it reports` — e2e/claims.spec.ts:342
    - :346 `toBeCloseTo` expected `(n.absS / 4) * 100, 1` _(expression)_
    - :347 `toBeCloseTo` expected `(Math.max(0, n.ciLo) / 4) * 100, 1` _(expression)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :349 `toBe` expected `true` _(expression)_
- `failure path — intercept-resend Eve collapses the Bell violation` — e2e/claims.spec.ts:354
    - :356 `expect` expected _no expected value_ _(none)_
    - :359 `toHaveText` expected `'Eve'` _(literal)_
    - :360 `toHaveAttribute` expected _no expected value_ _(none)_
    - :371 `toBe` expected `'Below classical bound'` _(literal)_
    - :373 `expect` expected _no expected value_ _(none)_
    - :374 `expect` expected _no expected value_ _(none)_
    - :378 `toBeCloseTo` expected `SQRT2, 2` _(expression)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :380 `expect` expected _no expected value_ _(none)_
    - :383 `toBeCloseTo` expected `75, 1` _(expression)_
    - :384 `expect` expected _no expected value_ _(none)_
    - :385 `toBe` expected `true` _(expression)_
- `failure path — depolarizing noise alone destroys the violation, without blaming Eve` — e2e/claims.spec.ts:388
    - :398 `toBe` expected `'Below classical bound'` _(literal)_
    - :400 `expect` expected _no expected value_ _(none)_
    - :401 `expect` expected _no expected value_ _(none)_
    - :402 `expect` expected _no expected value_ _(none)_
    - :406 `toBeCloseTo` expected `(1 - p) * TSIRELSON, 2` _(expression)_
    - :407 `expect` expected _no expected value_ _(none)_
    - :409 `expect` expected _no expected value_ _(none)_
    - :412 `toBeCloseTo` expected `100 * (1 - p / 2), 1` _(expression)_
- `failure path — analyzer misalignment past 22.5 degrees looks exactly like an attack` — e2e/claims.spec.ts:415
    - :425 `toBe` expected `'Below classical bound'` _(literal)_
    - :426 `expect` expected _no expected value_ _(none)_
    - :427 `expect` expected _no expected value_ _(none)_
    - :431 `toBeCloseTo` expected `TSIRELSON * Math.cos(2 * delta), 2` _(expression)_
    - :432 `expect` expected _no expected value_ _(none)_
    - :434 `toBeCloseTo` expected `50 * (1 + Math.cos(2 * delta)), 1` _(expression)_
- `failure path — the borderline case stays inconclusive and asks for more rounds` — e2e/claims.spec.ts:437
    - :447 `toBe` expected `'Inconclusive'` _(literal)_
    - :448 `expect` expected _no expected value_ _(none)_
    - :450 `toBeCloseTo` expected `2, 3` _(expression)_
    - :451 `expect` expected _no expected value_ _(none)_
    - :452 `expect` expected _no expected value_ _(none)_
- `failure path — photon loss starves the statistics instead of breaking them` — e2e/claims.spec.ts:455
    - :467 `toBe` expected `10000` _(literal)_
    - :468 `expect` expected _no expected value_ _(none)_
    - :474 `toBeCloseTo` expected `TSIRELSON, 2` _(expression)_
    - :475 `expect` expected _no expected value_ _(none)_
    - :480 `expect` expected _no expected value_ _(none)_
    - :481 `expect` expected _no expected value_ _(none)_
    - :482 `toBe` expected `10000` _(literal)_
- `a key shorter than the grid is described by the grid it actually drew` — e2e/claims.spec.ts:485
    - :491 `expect` expected _no expected value_ _(none)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :495 `toHaveLength` expected `k.siftedBits` _(expression)_
    - :496 `expect` expected _no expected value_ _(none)_
    - :497 `expect` expected _no expected value_ _(none)_
- `the ! badge marks model expectations outside the simultaneous bounds` — e2e/claims.spec.ts:502
    - :508 `toBe` expected `r.expected < r.ciLo || r.expected > r.ciHi` _(expression)_
    - :510 `toHaveLength` expected `1` _(literal)_
    - :511 `toHaveAttribute` expected `'title', /outside the simultaneous confidence bounds/` _(expression)_
    - :513 `toBe` expected `true` _(expression)_
- `sparse supported lossy run is inconclusive and all confidence displays agree` — e2e/claims.spec.ts:516
    - :518 `toEqual` expected `[4, 10, 5, 6]` _(expression)_
    - :519 `toBe` expected `'Inconclusive'` _(literal)_
    - :520 `toBeCloseTo` expected `3.8` _(literal)_
    - :523 `expect` expected _no expected value_ _(none)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :525 `expect` expected _no expected value_ _(none)_
    - :526 `toBe` expected `true` _(expression)_
- `unobserved settings show full bounds and never a fabricated CHSH estimate` — e2e/claims.spec.ts:529
    - :532 `toBe` expected `'Inconclusive'` _(literal)_
    - :533 `expect` expected _no expected value_ _(none)_
    - :534 `expect` expected _no expected value_ _(none)_
    - :535 `toHaveValue` expected `'0'` _(literal)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :538 `toBe` expected `'No sifted key bits to compare.'` _(literal)_
    - :539 `expect` expected _no expected value_ _(none)_
    - :540 `expect` expected _no expected value_ _(none)_
    - :541 `expect` expected _no expected value_ _(none)_
    - :543 `toBe` expected `0` _(literal)_
    - :544 `toBe` expected `true` _(expression)_
    - :545 `toBe` expected `true` _(expression)_
    - :546 `toEqual` expected `[-1, 1]` _(expression)_
    - :547 `toBe` expected `false` _(expression)_
    - :549 `toBeHidden` expected _no expected value_ _(none)_
    - :552 `toContainText` expected `'CSV copied'` _(literal)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :555 `expect` expected _no expected value_ _(none)_
    - :556 `expect` expected _no expected value_ _(none)_
    - :557 `expect` expected _no expected value_ _(none)_
    - :558 `expect` expected _no expected value_ _(none)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :563 `expect` expected _no expected value_ _(none)_
    - :565 `toHaveLength` expected `6` _(literal)_
    - :566 `toEqual` expected `['', '', '0', '-1', '1']` _(expression)_
    - :568 `toMatch` expected `/NaN|Infinity/` _(regex)_
- `transcript rows are internally consistent and off by default` — e2e/claims.spec.ts:573
    - :575 `toHaveLength` expected `0` _(literal)_
    - :578 `toHaveLength` expected `50` _(literal)_
    - :594 `expect` expected _no expected value_ _(none)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :601 `expect` expected _no expected value_ _(none)_
    - :602 `expect` expected _no expected value_ _(none)_
    - :603 `toBe` expected `A * B` _(expression)_
    - :607 `toMatch` expected `/^a[12] · (0|45)°$/` _(regex)_
    - :609 `toMatch` expected `/^b[12] · (37|-8)°$/` _(regex)_
    - :612 `toBe` expected `'key'` _(literal)_
    - :613 `toBe` expected `'key · 45°'` _(literal)_
    - :614 `toBe` expected `'key · 60°'` _(literal)_
    - :617 `toBe` expected `50` _(literal)_
    - :618 `expect` expected _no expected value_ _(none)_
    - :619 `expect` expected _no expected value_ _(none)_
- `the copied link reproduces the exact run` — e2e/claims.spec.ts:624
    - :627 `expect` expected _no expected value_ _(none)_
    - :634 `toContainText` expected `'Link copied'` _(literal)_
    - :636 `expect` expected _no expected value_ _(none)_
    - :637 `expect` expected _no expected value_ _(none)_
    - :638 `expect` expected _no expected value_ _(none)_
    - :642 `expect` expected _no expected value_ _(none)_
    - :646 `toBe` expected `before.headline` _(expression)_
    - :647 `toBe` expected `sNumbers(before).absS` _(expression)_
    - :648 `toEqual` expected `before.rows.map((r) => r.measured)` _(expression)_
    - :649 `toBe` expected `before.keyLine` _(expression)_
- `the exported CSV carries the same numbers the page shows` — e2e/claims.spec.ts:652
    - :656 `toContainText` expected `'CSV copied'` _(literal)_
    - :661 `expect` expected _no expected value_ _(none)_
    - :664 `toBe` expected `'eve'` _(literal)_
    - :665 `toBe` expected `'below-classical-bound'` _(literal)_
    - :666 `toBe` expected `'Below classical bound'` _(literal)_
    - :670 `toBe` expected `c.requested` _(expression)_
    - :671 `toBe` expected `c.coincidences` _(expression)_
    - :672 `toBeCloseTo` expected `n.absS, 3` _(expression)_
    - :673 `toBeCloseTo` expected `n.seS, 4` _(expression)_
    - :674 `toBe` expected `2` _(literal)_
    - :675 `toBeCloseTo` expected `TSIRELSON, 9` _(expression)_
    - :676 `toBeCloseTo` expected `keyNumbers(s).measuredPct, 2` _(expression)_
    - :680 `toBe` expected `'label,expected,measured,stderr,n,ci95_lo,ci95_hi'` _(literal)_
    - :683 `expect` expected _no expected value_ _(none)_
    - :684 `toBe` expected `row.label` _(expression)_
    - :686 `toHaveLength` expected `6` _(literal)_
    - :687 `toBeCloseTo` expected `row.expected, 3` _(expression)_
    - :688 `toBeCloseTo` expected `row.measured, 3` _(expression)_
    - :689 `toBeCloseTo` expected `row.se, 4` _(expression)_
    - :690 `toBe` expected `row.n` _(expression)_
    - :691 `toBeCloseTo` expected `row.ciLo, 3` _(expression)_
    - :692 `toBeCloseTo` expected `row.ciHi, 3` _(expression)_
- `scenario strip offers all five channel models and each re-runs the sim` — e2e/claims.spec.ts:698
    - :700 `expect` expected _no expected value_ _(none)_
    - :702 `toHaveCount` expected `5` _(literal)_
    - :703 `toHaveText` expected `[/Ideal/, /Eve/, /Noisy/, /Misaligned/, /Lossy/]` _(expression)_
    - :714 `toHaveText` expected `exp.heading` _(expression)_
    - :715 `toHaveCount` expected `exp.knob ? 1 : 0` _(expression)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :721 `expect` expected _no expected value_ _(none)_
- `activating a scenario by keyboard retains focus on its control` — e2e/claims.spec.ts:725
    - :732 `expect` expected _no expected value_ _(none)_
    - :733 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :734 `toHaveCount` expected `1` _(literal)_
    - :736 `expect` expected _no expected value_ _(none)_
- `the noise slider distinguishes insufficient violation evidence, secure and compromised` — e2e/claims.spec.ts:739
    - :741 `expect` expected _no expected value_ _(none)_
    - :746 `toBe` expected `'Inconclusive'` _(literal)_
    - :751 `toBe` expected `'Bell violation observed'` _(literal)_
    - :756 `toHaveText` expected `'0.50'` _(literal)_
    - :759 `toBe` expected `'Below classical bound'` _(literal)_
    - :760 `expect` expected _no expected value_ _(none)_
    - :761 `expect` expected _no expected value_ _(none)_
- `the rounds control changes the sample size and tightens the interval` — e2e/claims.spec.ts:764
    - :766 `expect` expected _no expected value_ _(none)_
    - :771 `toBe` expected `2000` _(literal)_
    - :777 `toBe` expected `20000` _(literal)_
    - :778 `expect` expected _no expected value_ _(none)_
    - :784 `toBe` expected `1000` _(literal)_
    - :786 `toHaveValue` expected `'1000'` _(literal)_
    - :789 `toBe` expected `10000` _(literal)_
    - :790 `toHaveValue` expected `'10000'` _(literal)_
- `shared run parameters agree with the displayed controls and the copied link` — e2e/claims.spec.ts:793
    - :796 `toHaveValue` expected `'1000'` _(literal)_
    - :797 `toHaveValue` expected `'0'` _(literal)_
    - :798 `toHaveValue` expected `'0.5'` _(literal)_
    - :799 `toHaveText` expected `'0.50'` _(literal)_
    - :801 `toContainText` expected `'Link copied'` _(literal)_
    - :804 `toBe` expected `'1000'` _(literal)_
    - :805 `toBe` expected `'0'` _(literal)_
    - :806 `toBe` expected `'0.5'` _(literal)_
    - :808 `toEqual` expected `normalized.rows` _(expression)_
- `the explainer matches the engine: curve points, protocol steps, comparison table` — e2e/claims.spec.ts:813
    - :817 `expect` expected _no expected value_ _(none)_
    - :822 `toHaveLength` expected `4` _(literal)_
    - :825 `toEqual` expected `ideal.rows.map((r) => r.expected)` _(expression)_
    - :826 `expect` expected _no expected value_ _(none)_
    - :829 `toHaveCount` expected `5` _(literal)_
    - :831 `toHaveCount` expected `6` _(literal)_
    - :832 `toContainText` expected _no expected value_ _(none)_
    - :835 `toContainText` expected `'CHSH parameter'` _(literal)_
    - :836 `toContainText` expected _no expected value_ _(none)_
    - :839 `toContainText` expected _no expected value_ _(none)_
    - :843 `toContainText` expected `'On key rounds both use 45°'` _(literal)_
    - :844 `toContainText` expected `'assigns each round to a shared 45° key setting'` _(literal)_
    - :845 `toContainText` expected `'neither outcome alone proves key security'` _(literal)_
    - :846 `toContainText` expected `'candidate sifted bits'` _(literal)_
    - :847 `toContainText` expected `'privacy amplification'` _(literal)_
    - :848 `toContainText` expected `'not undergone reconciliation, privacy amplification'` _(literal)_
    - :850 `toContainText` expected `'Bob independently picks a measurement basis'` _(literal)_
    - :851 `toContainText` expected `'simple intercept-resend Eve has to guess'` _(literal)_
    - :852 `toContainText` expected `'Eve\'s presence shows up'` _(literal)_
    - :853 `toContainText` expected `'Bell-test outcome itself certifies the devices'` _(literal)_
    - :856 `toHaveCount` expected `6` _(literal)_
    - :858 `toHaveCount` expected `1` _(literal)_
    - :865 `toContainText` expected `'1,203 km'` _(literal)_
    - :866 `toContainText` expected `'2.37 ± 0.09'` _(literal)_
    - :867 `toContainText` expected `'no key'` _(literal)_
    - :868 `toContainText` expected `'1,120 km'` _(literal)_
    - :869 `toContainText` expected `'entanglement-based QKD between ground stations'` _(literal)_
    - :870 `toHaveCount` expected `14` _(literal)_
    - :871 `toHaveAttribute` expected _no expected value_ _(none)_
    - :875 `toHaveAttribute` expected _no expected value_ _(none)_
    - :879 `toContainText` expected `'Does not model'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1839 bytes)
- `scripts/challenge-mutations.mjs` (1400 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 24820 bytes):

```markdown
## What It Is

An interactive simulation of **E91 (Ekert 1991)**, the entanglement-based quantum key distribution protocol. A source emits polarization-entangled photon pairs in the singlet state; the simulator assigns detected pairs with equal probability to a shared 45° key setting or to a Bell test with independently chosen analyzer angles; the joint statistics are checked against the **CHSH form of Bell's inequality**. Quantum mechanics allows |S| to reach the **Tsirelson bound 2√2 ≈ 2.828**, while any classical (local hidden-variable) theory is stuck at |S| ≤ 2. The modeled intercept-resend attack destroys the violation; observing or losing a violation alone is not a secret-key security verdict.

The protocol is the cousin of BB84 in the sibling [`crypto-lab-bb84`](https://systemslibrarian.github.io/crypto-lab-bb84/) demo. This page contrasts their tests: BB84 estimates bit errors; E91 estimates a Bell statistic. The engine is implemented from scratch in TypeScript using the standard textbook quantum-mechanical predictions for the singlet state, plus three additional channel models (depolarizing noise, analyzer misalignment, photon loss) so the demo can show **that a missing 2√2 is not by itself proof of an eavesdropper** — noise and calibration error can produce the same signature.

This is an **idealized educational simulation**, not a model of real photon-counting hardware. There is no detector dark-count model, no finite-key correction, no decoy-state analysis, no side-channel attacks. The math you see is the standard textbook math, decorated with sample-size-aware statistics (descriptive plug-in standard errors and conservative joint confidence bounds on |S|) so the Bell-test outcome depends on the data rather than a hard-coded threshold.
```

Full README: https://github.com/systemslibrarian/crypto-lab-e91/blob/HEAD/README.md

---

## DH MITM

- **slug**: `crypto-lab-diffie-hellman-mitm`
- **repo**: https://github.com/systemslibrarian/crypto-lab-diffie-hellman-mitm
- **live**: https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/
- **commit_sha**: `af3f57d9e0a271114c491f5b9ffa35ecda89ea30` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #92400e
- **MISSING FIELDS**: verification, limitations

**Name (H1)**: Diffie–Hellman & MITM  — _read from src/ui.ts_

**Subtitle**: Key exchange · Man-in-the-middle  — _read from src/ui.ts_

**Description**: Run a live Diffie–Hellman exchange, break it by discrete log on toy primes, then watch an active attacker split it into two keys — and see a one-way signed-share check catch her substitution.  — _read from src/ui.ts_

**Why it matters**: Diffie–Hellman underlies many internet handshakes, but bare unauthenticated DH is defeated by an attacker who can alter messages without breaking the math. That is why complete protocols such as TLS, SSH, and Signal authenticate and bind their key exchange — the fix is protocol authentication, not bigger numbers.  — _read from src/ui.ts_

**Card copy**: Interactive Diffie-Hellman key exchange, then a live man-in-the-middle attack on the unauthenticated channel that shows why raw DH needs authentication. Real modular arithmetic. No backend.

**Chips**: Diffie-Hellman · Modular Arithmetic · MITM · Key Exchange

**Implements**: AES `src/engine.ts:399`, AES-GCM `src/engine.ts:399`, Baby-step giant-step `src/engine.ts:136`, Diffie-Hellman `src/engine.ts:100`, ECDSA `src/engine.ts:293`, P-256 `src/engine.ts:293`, SHA-256 `src/engine.ts:331`

**Attacks shown**: Discrete log `src/engine.ts:136`, Man-in-the-middle `src/engine.ts:236`

**Comment-only (named in code comments, not executed)**: Miller–Rabin `src/engine.ts:54`

**References**: ECDH, ElGamal, Index calculus, OPAQUE, TLS 1.3, X25519, X3DH

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-49162-7_12` — first seen README.md:96 (2×)
- `10.1007/3-540-69053-0_18` — first seen README.md:98 (2×)
- `10.1007/978-3-540-45146-4_24` — first seen README.md:97 (2×)
- `10.1007/bf00124891` — first seen README.md:95 (2×)
- `10.1109/tit.1976.1055638` — first seen README.md:94 (2×)
- `10.1145/2810103.2813707` — first seen README.md:99 (2×)
- `CRYPTO 2003` — first seen README.md:97 (3×)
- `doi.org/10.1007/3-540-49162-7_12` — first seen README.md:96 (2×)
- `doi.org/10.1007/3-540-69053-0_18` — first seen README.md:98 (2×)
- `doi.org/10.1007/978-3-540-45146-4_24` — first seen README.md:97 (3×)
- `doi.org/10.1007/bf00124891` — first seen README.md:95 (2×)
- `doi.org/10.1109/tit.1976.1055638` — first seen README.md:94 (4×)
- `doi.org/10.1145/2810103.2813707` — first seen README.md:99 (3×)
- `eprint.iacr.org/2004/099` — first seen src/ui.ts:804 (1×)
- `EUROCRYPT 2004` — first seen src/ui.ts:804 (1×)
- `FIPS 186-5` — first seen src/ui.ts:810 (1×)
- `FIPS 203` — first seen README.md:82 (1×)
- `NIST SP 800-57` — first seen src/ui.ts:374 (1×)
- `RFC 3526` — first seen README.md:21 (6×)
- `RFC 5114` — first seen README.md:76 (2×)
- `RFC 7748` — first seen src/ui.ts:807 (1×)
- `RFC 9846` — first seen src/ui.ts:806 (1×)
- `rfc3526` — first seen src/ui.ts:805 (1×)
- `rfc7748` — first seen src/ui.ts:807 (1×)
- `rfc9846` — first seen src/ui.ts:806 (1×)

**Claims tested** (e2e/claims.spec.ts, 20 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:30
    - :30 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:113
    - :113 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:152
    - :152 `toHaveText` expected `'Step 6 of 6'` _(literal)_
- `honest exchange: the two rendered shared secrets are the same number, and it is g^ab mod p` — e2e/claims.spec.ts:157
    - :179 `toBe` expected `fromBob` _(expression)_
    - :180 `toHaveClass` expected `/status--ok/` _(regex)_
    - :181 `toContainText` expected `'same shared secret'` _(literal)_
    - :184 `toBe` expected `preset.bits` _(expression)_
    - :185 `toBe` expected `modPow(g, a, p)` _(expression)_
    - :186 `toBe` expected `modPow(g, b, p)` _(expression)_
    - :187 `toBe` expected `modPow(B, a, p)` _(expression)_
    - :188 `toBe` expected `modPow(A, b, p)` _(expression)_
    - :190 `toBe` expected `A` _(expression)_
    - :191 `toBe` expected `B` _(expression)_
    - :196 `expect` expected _no expected value_ _(none)_
- `the hero worked example and Part 2 default run render the same p=23 numbers` — e2e/claims.spec.ts:199
    - :208 `toBe` expected `'6'` _(literal)_
    - :209 `toBe` expected `'15'` _(literal)_
    - :210 `toBe` expected `heroA` _(expression)_
    - :211 `toBe` expected `heroB` _(expression)_
    - :212 `toBe` expected `heroShared` _(expression)_
    - :213 `toBe` expected `heroShared` _(expression)_
    - :215 `toBe` expected `modPow(5n, 6n * 15n, 23n)` _(expression)_
- `BSGS scaling prose follows the square-root law on the chart and attack panel` — e2e/claims.spec.ts:220
    - :225 `toHaveCount` expected `0` _(literal)_
    - :226 `toContainText` expected `'baby-step giant-step'` _(literal)_
    - :235 `toContainText` expected `/extra two bits of the modulus roughly double/` _(regex)_
    - :236 `toContainText` expected `/one extra bit multiplies (?:it|the work) by about √2/` _(regex)_
    - :237 `toContainText` expected `/extra bit of the modulus roughly doubles/` _(regex)_
    - :241 `toContainText` expected `'number field sieve'` _(literal)_
    - :242 `toContainText` expected `'sub-exponential'` _(literal)_
    - :243 `toContainText` expected `'112 bits'` _(literal)_
    - :248 `toContainText` expected `'224–255 bits'` _(literal)_
    - :249 `toContainText` expected `/3072-bit prime/` _(regex)_
    - :250 `toContainText` expected `/curve of only ~256 bits/` _(regex)_
- `the discrete-log break recovers the exponent that was typed, and its step count decomposes into the cost table it prints` — e2e/claims.spec.ts:253
    - :279 `toBe` expected `exponents[preset.id]` _(expression)_
    - :280 `toBe` expected `A` _(expression)_
    - :281 `toHaveClass` expected `/status--alarm/` _(regex)_
    - :289 `toBe` expected `preset.bits` _(expression)_
    - :290 `toBe` expected `'breakable here'` _(literal)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :292 `expect` expected _no expected value_ _(none)_
- `the 2048-bit group refuses the break, and every surface quotes the same work factor` — e2e/claims.spec.ts:296
    - :306 `toBe` expected `'infeasible'` _(literal)_
    - :315 `toBeDisabled` expected _no expected value_ _(none)_
    - :317 `toMatch` expected `/Disabled: at 2048 bits/` _(regex)_
    - :323 `toBe` expected `tableExp` _(expression)_
    - :324 `toBe` expected `tableExp` _(expression)_
    - :327 `toContainText` expected `'same shared secret'` _(literal)_
- `the chart description a screen reader hears quotes the same work factors as the bars it describes` — e2e/claims.spec.ts:330
    - :341 `toHaveLength` expected `4` _(literal)_
    - :347 `toHaveLength` expected `4` _(literal)_
    - :353 `toBe` expected `spoken[i]!.exp` _(expression)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :364 `expect` expected _no expected value_ _(none)_
    - :366 `expect` expected _no expected value_ _(none)_
- `MITM: Alice shares her key with Mallory, Bob shares a different one, and no key is shared between Alice and Bob` — e2e/claims.spec.ts:373
    - :395 `toBe` expected `kMalloryAlice` _(expression)_
    - :396 `toBe` expected `kMalloryBob` _(expression)_
    - :397 `toBe` expected `kBob` _(expression)_
    - :400 `toBe` expected `B` _(expression)_
    - :401 `toBe` expected `A` _(expression)_
    - :402 `expect` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :408 `toBe` expected `modPow(g, 1751n, p)` _(expression)_
    - :409 `toBe` expected `modPow(g, 998n, p)` _(expression)_
    - :410 `toBe` expected `modPow(g, 333n, p)` _(expression)_
    - :411 `toBe` expected `modPow(g, 777n, p)` _(expression)_
    - :412 `toBe` expected `modPow(M1, 1751n, p)` _(expression)_
    - :413 `toBe` expected `modPow(M2, 998n, p)` _(expression)_
    - :417 `toBe` expected `kAlice` _(expression)_
    - :418 `toBe` expected `kBob` _(expression)_
    - :419 `toHaveCount` expected `2` _(literal)_
    - :420 `toHaveClass` expected `/status--alarm/` _(regex)_
    - :421 `toContainText` expected `"Alice's key ≠ Bob's key"` _(literal)_
- `the relay really encrypts: Mallory reads the plaintext, swaps it, and Bob cannot open Alice’s own ciphertext` — e2e/claims.spec.ts:424
    - :437 `expect` expected _no expected value_ _(none)_
    - :438 `expect` expected _no expected value_ _(none)_
    - :439 `expect` expected _no expected value_ _(none)_
    - :442 `expect` expected _no expected value_ _(none)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :447 `toHaveClass` expected `/key-card--alarm/` _(regex)_
    - :448 `toContainText` expected `'AES-GCM tag check just failed'` _(literal)_
    - :449 `toHaveClass` expected `/status--alarm/` _(regex)_
    - :453 `toHaveLength` expected `2` _(literal)_
    - :454 `toBe` expected `sealed[1]` _(expression)_
    - :455 `toMatch` expected `/^iv=[0-9a-f]{8}… · ct=[0-9a-f]{24}…$/` _(regex)_
    - :458 `toBeEnabled` expected _no expected value_ _(none)_
- `when the chosen exponents make the two keys collide, BOTH panels say so and neither claims a split` — e2e/claims.spec.ts:461
    - :471 `toBe` expected `leadingBigInt(bobKey!)` _(expression)_
    - :472 `toHaveClass` expected `/status--info/` _(regex)_
    - :473 `toContainText` expected `'happened to collide'` _(literal)_
    - :474 `toHaveCount` expected `0` _(literal)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :484 `toContainText` expected `'the split never happened'` _(literal)_
    - :485 `toContainText` expected `'AES-GCM tag check just failed'` _(literal)_
- `learner copy distinguishes CDH, demo KDF, historical group, and one-way authentication scope` — e2e/claims.spec.ts:490
    - :494 `toContainText` expected `'Computational Diffie–Hellman (CDH)'` _(literal)_
    - :495 `toContainText` expected `'one sufficient attack'` _(literal)_
    - :496 `toContainText` expected `'That is not a production KDF'` _(literal)_
    - :497 `toContainText` expected `'binds the transcript, identities, suite, and application context'` _(literal)_
    - :500 `toContainText` expected `'not a current deployment recommendation'` _(literal)_
    - :501 `toHaveText` expected `'One-way signed-share demonstration'` _(literal)_
    - :502 `toContainText` expected `'not a complete mutually authenticated AKE'` _(literal)_
    - :503 `toContainText` expected `'assumed-authentic Alice public key'` _(literal)_
    - :504 `toContainText` expected `'Authenticated DH (signed)'` _(literal)_
    - :505 `toContainText` expected `'A real production DH modulus'` _(literal)_
- `signed handshake (honest): the signature verifies, Bob proceeds, and the signed shares are the ones Part 3 puts on the wire` — e2e/claims.spec.ts:508
    - :525 `toBe` expected `'true'` _(literal)_
    - :526 `toBe` expected `'yes'` _(literal)_
    - :527 `toHaveClass` expected `/status--ok/` _(regex)_
    - :528 `toContainText` expected `'one-way Alice-to-Bob share check passes'` _(literal)_
    - :535 `toBe` expected `signedSelf` _(expression)_
    - :536 `toBe` expected `signedPeer` _(expression)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :540 `toBe` expected `leadingBigInt(aliceSends!).toString()` _(expression)_
    - :541 `toBe` expected `leadingBigInt(bobSends!).toString()` _(expression)_
    - :542 `toBe` expected `modPow(2n, 1751n, 2357n)` _(expression)_
- `signed handshake (tampered): verification fails closed, the cause is named, and the substituted share is exactly the value Part 3 shows Mallory sending` — e2e/claims.spec.ts:545
    - :559 `toBe` expected `'false'` _(literal)_
    - :560 `toBe` expected `'no — aborted'` _(literal)_
    - :561 `toContainText` expected `'man-in-the-middle is detected'` _(literal)_
    - :562 `toContainText` expected `'aborts'` _(literal)_
    - :564 `toHaveClass` expected `/status--ok/` _(regex)_
    - :574 `toBe` expected `signedSelf` _(expression)_
    - :575 `toBe` expected `signedPeer` _(expression)_
    - :576 `expect` expected _no expected value_ _(none)_
    - :578 `toBe` expected `malloryShare` _(expression)_
    - :579 `toBe` expected `modPow(2n, 333n, 2357n)` _(expression)_
    - :585 `toBe` expected `'true'` _(literal)_
- `REGRESSION: re-running the attack retires the relay that was encrypted under the old keys` — e2e/claims.spec.ts:590
    - :601 `toContainText` expected `'the split never happened'` _(literal)_
    - :607 `toBe` expected `leadingBigInt(bobKey!)` _(expression)_
    - :608 `toContainText` expected `'Attack succeeded'` _(literal)_
    - :614 `toContainText` expected `'the split never happened'` _(literal)_
    - :615 `toContainText` expected `'believes Alice said'` _(literal)_
    - :616 `toContainText` expected `'Send through Mallory'` _(literal)_
    - :617 `toHaveCount` expected `0` _(literal)_
    - :626 `toHaveCount` expected `0` _(literal)_
- `REGRESSION: a verdict does not outlive the exponent it names` — e2e/claims.spec.ts:629
    - :636 `toContainText` expected `"Recovered Alice's secret: a = 6"` _(literal)_
    - :640 `toHaveAttribute` expected `'data-stale', 'true'` _(expression)_
    - :642 `toBeVisible` expected _no expected value_ _(none)_
    - :643 `toContainText` expected `'Run exchange'` _(literal)_
    - :649 `toHaveAttribute` expected `'data-stale', 'true'` _(expression)_
    - :650 `toHaveCount` expected `0` _(literal)_
    - :651 `toBe` expected `modPow(5n, 7n, 23n)` _(expression)_
    - :660 `toHaveAttribute` expected `'data-stale', 'true'` _(expression)_
    - :661 `toHaveAttribute` expected `'data-stale', 'true'` _(expression)_
    - :662 `toContainText` expected `'Run the attack'` _(literal)_
    - :663 `toContainText` expected `'Send through Mallory'` _(literal)_
    - :670 `toHaveAttribute` expected `'data-stale', 'true'` _(expression)_
    - :672 `toHaveAttribute` expected `'data-stale', 'true'` _(expression)_
    - :673 `toHaveAttribute` expected `'data-stale', 'true'` _(expression)_
- `REGRESSION: the hidden attribute actually hides — author display rules do not beat it` — e2e/claims.spec.ts:676
    - :687 `toEqual` expected `[]` _(expression)_
    - :718 `toEqual` expected `[]` _(expression)_
- `out-of-range and non-numeric exponents are clamped into [1, p-2] and the exchange still agrees with the clamped value` — e2e/claims.spec.ts:723
    - :742 `toBe` expected `c.expect` _(expression)_
    - :745 `toBe` expected `modPow(5n, BigInt(c.expect), 23n)` _(expression)_
    - :746 `toBe` expected `BigInt(kv['Bob: Aᵇ mod p']!.full)` _(expression)_
    - :747 `toHaveClass` expected `/status--ok/` _(regex)_
    - :749 `toContainText` expected `'whole number from 1 to p − 2'` _(literal)_
    - :750 `toContainText` expected `'Used here: a = ${c.expect}.'` _(expression)_
    - :758 `toContainText` expected `'Used here'` _(literal)_
    - :765 `toHaveValue` expected `'21'` _(literal)_
    - :766 `toContainText` expected `"Recovered Alice's secret: a = 21"` _(literal)_
    - :767 `toContainText` expected `'Used here: a = 21.'` _(literal)_
    - :768 `toContainText` expected `'actually typed'` _(literal)_
    - :773 `toContainText` expected `'Used here: a = 2355, m₁ = 1.'` _(literal)_
    - :775 `toContainText` expected `'Used here'` _(literal)_
- `every control stays live across a full session` — e2e/claims.spec.ts:778
    - :783 `toBeDisabled` expected _no expected value_ _(none)_
    - :784 `toBeEnabled` expected _no expected value_ _(none)_
    - :786 `toBeEnabled` expected _no expected value_ _(none)_
    - :790 `toHaveText` expected `'Step 1 of 6'` _(literal)_
    - :791 `toBeDisabled` expected _no expected value_ _(none)_
    - :792 `toBeEnabled` expected _no expected value_ _(none)_
    - :799 `toBeEnabled` expected _no expected value_ _(none)_
    - :805 `toBeDisabled` expected _no expected value_ _(none)_
    - :809 `toBeEnabled` expected _no expected value_ _(none)_
    - :810 `toBeEnabled` expected _no expected value_ _(none)_
    - :817 `toBeEnabled` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (19005 bytes)
- `scripts/challenge-mutations.mjs` (13192 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 12915 bytes):

```markdown
## What It Is

An interactive lesson on the **Diffie–Hellman key exchange** and the **man-in-the-middle attack** that breaks it when it is left unauthenticated. Diffie–Hellman solves a single problem: two parties who have never met agree on a shared secret over a channel anyone can read. The direct passive problem is **Computational Diffie–Hellman (CDH)**—computing `g^(ab)` from `g^a` and `g^b`; solving either **discrete logarithm** is one sufficient route, not a known equivalence in general. Its security model is precise and narrow: bare DH provides **no authentication**, so an active attacker who can modify messages can run two separate exchanges and sit in the middle. Every number in the demo is real, hand-rolled BigInt modular arithmetic (no faked math), and the discrete-log break and one-way ECDSA signed-share check both actually run in your browser. The latter assumes Bob already has Alice's authentic verification key and is not a complete mutually authenticated AKE. The toy primes exist only so the attack is fast enough to watch; this is a teaching tool, not a library.

At the end of the page, the [Challenge](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/#challenge) lets students write both attacks themselves in Python and measure how often they work.
```

Full README: https://github.com/systemslibrarian/crypto-lab-diffie-hellman-mitm/blob/HEAD/README.md

---

## PAKE Gate

- **slug**: `crypto-lab-pake-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pake-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-pake-gate/
- **commit_sha**: `bb2bdc89bc20930ee78253a92a6557b67c33d131` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #c084fc
- **MISSING FIELDS**: verification, limitations

**Name (H1)**: PAKE Gate  — _read from src/ui/tabs.ts_

**Subtitle**: PAKE · SRP-6a · J-PAKE · CPace · Dragonfly  — _read from src/ui/tabs.ts_

**Description**: Run four password-authenticated key exchanges for real in your browser and watch each side derive a session key without ever sending the password itself. A passive transcript gives no direct offline password test; compromised server storage is a separate, protocol-specific question.  — _read from src/ui/tabs.ts_

**Why it matters**: A PAKE does more than hash and send a password. A passive transcript does not give an eavesdropper a direct offline password test. A server breach is different: a stolen SRP verifier supports per-user offline password guessing and can let someone impersonate the server to that user. A balanced PAKE has no separate server verifier. It still depends on protecting the shared password. Compare that difference below before choosing a design.  — _read from src/ui/tabs.ts_

**Card copy**: Log in with a password without sending it: compare four runnable classical PAKEs, what the server stores, and the Dragonblood timing lesson. A sourced conceptual table contrasts three post-quantum PAKE research approaches; none is implemented here.

**Chips**: SRP-6a · J-PAKE · CPace · Dragonfly

**Implements**: CPace `src/pake/factories.ts:156`, Dragonfly `src/pake/dragonfly.ts:276`, HKDF `src/pake/hashes.ts:22`, HMAC `src/pake/hashes.ts:17`, J-PAKE `src/pake/factories.ts:100`, P-256 `src/pake/groups.ts:146`, ristretto255 `src/pake/factories.ts:131`, Schnorr `src/pake/schnorr-nizk.ts:27`, Schnorr identification `src/pake/schnorr-nizk.ts:57`, SHA-1 `src/pake/hashes.ts:12`, SHA-256 `src/pake/hashes.ts:22`, SHA-512 `src/pake/hashes.ts:14`, SRP `src/pake/factories.ts:75`

**Attacks shown**: Dictionary attack `src/pake/taxonomy.ts:51`, Discrete log `src/ui/glossary.ts:20`, Side-channel (unspecified) `src/pake/dragonblood.ts:18`, Timing side-channel `src/ui/dragonbloodPanel.ts:48`

**References**: Diffie-Hellman, EC point arithmetic, Ed25519, ML-KEM, OPAQUE, OPRF

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-319-78372-7_15` — first seen README.md:194 (2×)
- `10.1109/sp40000.2020.00031` — first seen README.md:193 (2×)
- `10.1145/168588.168618` — first seen README.md:189 (2×)
- `10.1145/3488932.3523256` — first seen README.md:188 (2×)
- `10.17487/RFC5054` — first seen README.md:190 (2×)
- `10.17487/RFC7664` — first seen README.md:192 (2×)
- `10.17487/RFC8236` — first seen README.md:191 (2×)
- `10.17487/RFC9807` — first seen README.md:195 (2×)
- `doi.org/10.1007/978-3-319-78372-7_15` — first seen README.md:194 (2×)
- `doi.org/10.1109/sp40000.2020.00031` — first seen README.md:193 (3×)
- `doi.org/10.1145/168588.168618` — first seen README.md:189 (2×)
- `doi.org/10.1145/3488932.3523256` — first seen README.md:188 (2×)
- `doi.org/10.17487/RFC5054` — first seen README.md:190 (2×)
- `doi.org/10.17487/RFC7664` — first seen README.md:192 (3×)
- `doi.org/10.17487/RFC8236` — first seen README.md:191 (2×)
- `doi.org/10.17487/RFC9807` — first seen README.md:195 (2×)
- `draft-irtf-cfrg-cpace-21` — first seen README.md:50 (4×)
- `eprint.iacr.org/2025/119` — first seen README.md:81 (1×)
- `EUROCRYPT 2018` — first seen README.md:194 (2×)
- `NIST SP 800-108` — first seen src/pake/hashes.ts:33 (1×)
- `RFC 2945` — first seen README.md:48 (2×)
- `RFC 3526` — first seen README.md:53 (4×)
- `RFC 5054` — first seen README.md:11 (14×)
- `RFC 5869` — first seen src/pake/hashes.ts:21 (1×)
- `RFC 7664` — first seen README.md:3 (19×)
- `RFC 8235` — first seen README.md:49 (2×)
- `RFC 8236` — first seen README.md:49 (7×)
- `RFC 9380` — first seen src/pake/groups.ts:133 (1×)
- `RFC 9807` — first seen README.md:59 (7×)
- `RFC 9836` — first seen src/pake/cpace.ts:2 (1×)
- `rfc3526` — first seen README.md:53 (1×)
- `rfc5054` — first seen README.md:11 (4×)
- `rfc7664` — first seen README.md:55 (1×)
- `rfc9807` — first seen README.md:59 (2×)
- `SP800-108` — first seen src/pake/dragonfly.ts:23 (1×)

**Claims tested** (e2e/claims.spec.ts, 30 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toEqual` expected `[]` _(expression)_
- `the taxonomy labels the OPAQUE reference and names all three components` — e2e/claims.spec.ts:47
    - :52 `toContainText` expected `'OPAQUE (reference only)'` _(literal)_
    - :53 `toBeVisible` expected _no expected value_ _(none)_
    - :54 `toContainText` expected `'RFC 9807 instantiates the authenticated key exchange with 3DH'` _(literal)_
    - :55 `toContainText` expected `'Protect the OPRF secret as well as the registration records'` _(literal)_
    - :56 `toContainText` expected `'even if the 3DH private key stays protected'` _(literal)_
    - :57 `toContainText` expected `'client_public_key, masking_key, envelope'` _(literal)_
    - :58 `toContainText` expected `'login KE1 / KE2 / KE3'` _(literal)_
    - :59 `toHaveCount` expected `0` _(literal)_
    - :61 `toContainText` expected `'selected by the CFRG for use in IETF protocols'` _(literal)_
    - :62 `toContainText` expected `'Internet-Draft'` _(literal)_
    - :65 `toEqual` expected `[]` _(expression)_
- `the taxonomy scopes the SRP and J-PAKE deployment examples` — e2e/claims.spec.ts:68
    - :73 `toContainText` expected `'iCloud Keychain escrow recovery (SRP)'` _(literal)_
    - :74 `toContainText` expected `'TLS-SRP cipher suites (RFC 5054)'` _(literal)_
    - :76 `toContainText` expected `'Thread commissioning (EC J-PAKE over P-256)'` _(literal)_
    - :77 `toContainText` expected `'This lab uses a 3072-bit finite-field group.'` _(literal)_
- `the introduction guides a new SRP password through registration` — e2e/claims.spec.ts:80
    - :83 `toContainText` expected `'with a classroom password already registered'` _(literal)_
    - :84 `toContainText` expected `'Register SRP credential before pressing Honest run'` _(literal)_
    - :85 `toContainText` expected `'Other steps are local calculations or checks'` _(literal)_
    - :86 `toContainText` expected `'simulated message fields visible to an observer'` _(literal)_
    - :92 `toHaveClass` expected `/verdict--alarm/` _(regex)_
    - :95 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :96 `toHaveValue` expected `'classroom phrase-WRONG'` _(literal)_
    - :99 `expect` expected _no expected value_ _(none)_
    - :101 `toBeVisible` expected _no expected value_ _(none)_
    - :102 `toContainText` expected `'B = (k·v + g^b) mod N'` _(literal)_
    - :103 `toBeVisible` expected _no expected value_ _(none)_
    - :107 `toEqual` expected `[]` _(expression)_
    - :120 `toBeVisible` expected _no expected value_ _(none)_
    - :129 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :155 `toHaveText` expected `'hide demo bytes'` _(literal)_
- `${protocol}: an honest run confirms, and the green verdict is the derived keys` — e2e/claims.spec.ts:163
    - :171 `toBe` expected `'✓ Confirmed — both peers verified the shared key.'` _(literal)_
    - :172 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :173 `toBe` expected _no expected value_ _(none)_
    - :176 `expect` expected _no expected value_ _(none)_
    - :179 `expect` expected _no expected value_ _(none)_
    - :185 `toHaveLength` expected `2` _(literal)_
    - :186 `toBe` expected `fps[1]` _(expression)_
    - :187 `toBe` expected `''` _(literal)_
    - :190 `toEqual` expected `['✓ confirmed', '✓ confirmed']` _(expression)_
    - :193 `toHaveLength` expected `2` _(literal)_
    - :194 `toBe` expected `keys[1]` _(expression)_
    - :195 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :196 `expect` expected _no expected value_ _(none)_
    - :198 `toEqual` expected `[expectedFingerprint, expectedFingerprint]` _(expression)_
    - :199 `toContainText` expected `'Demo only'` _(literal)_
    - :202 `toHaveCount` expected `0` _(literal)_
    - :203 `toHaveCount` expected `0` _(literal)_
    - :204 `toHaveCount` expected `0` _(literal)_
    - :207 `toContainText` expected _no expected value_ _(none)_
- `${protocol}: a wrong password fails closed and says so` — e2e/claims.spec.ts:212
    - :216 `toContainText` expected _no expected value_ _(none)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :229 `toContainText` expected `'B sends a public share based on its own password'` _(literal)_
    - :230 `toContainText` expected `'Sending the shares alone leaves agreement unverified'` _(literal)_
    - :232 `toContainText` expected `'A uses its own password'` _(literal)_
    - :233 `toContainText` expected `'B uses its own password'` _(literal)_
    - :235 `toContainText` expected `'B sends a commit using its own password element'` _(literal)_
    - :239 `expect` expected _no expected value_ _(none)_
    - :240 `toMatch` expected `/^⚠ /` _(regex)_
    - :241 `toHaveClass` expected `/status__pill--alarm/` _(regex)_
    - :243 `toHaveClass` expected `/verdict--alarm/` _(regex)_
    - :245 `toMatch` expected _no expected value_ _(none)_
    - :250 `expect` expected _no expected value_ _(none)_
    - :253 `toBe` expected `fps[1]` _(expression)_
    - :255 `toContainText` expected `'red alarm'` _(literal)_
    - :258 `toEqual` expected `[]` _(expression)_
- `the balanced lesson explains when guided runs replace Peer B’s password` — e2e/claims.spec.ts:262
    - :267 `toContainText` expected `'Step uses the entered pair'` _(literal)_
    - :268 `toContainText` expected `'a blank Peer B follows Peer A'` _(literal)_
    - :269 `toContainText` expected `'Honest run and Wrong password replace Peer B'` _(literal)_
    - :275 `toHaveValue` expected `'classroom A'` _(literal)_
    - :276 `toHaveValue` expected `'classroom B'` _(literal)_
    - :278 `toHaveValue` expected `'classroom A'` _(literal)_
    - :279 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :282 `toEqual` expected `[]` _(expression)_
- `SRP registration preserves an exact -WRONG suffix and verifier lifetime` — e2e/claims.spec.ts:285
    - :289 `toContainText` expected `'the user identity, salt, and verifier'` _(literal)_
    - :290 `toContainText` expected `'separately retains the password you registered'` _(literal)_
    - :298 `toHaveValue` expected `'legitimate-WRONG'` _(literal)_
    - :299 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :300 `toBe` expected `registeredSalt` _(expression)_
    - :303 `toHaveValue` expected `'legitimate-WRONG'` _(literal)_
    - :304 `toHaveClass` expected `/verdict--alarm/` _(regex)_
    - :305 `toBe` expected `registeredSalt` _(expression)_
- `SRP Wrong password remains a mismatch for arbitrary classroom registrations` — e2e/claims.spec.ts:308
    - :324 `toHaveValue` expected `'example'` _(literal)_
    - :325 `toHaveClass` expected `/verdict--alarm/` _(regex)_
    - :326 `toHaveText` expected `savedSalt` _(expression)_
    - :328 `toContainText` expected `'If the entered password matches'` _(literal)_
    - :329 `toHaveClass` expected `/verdict--alarm/` _(regex)_
    - :333 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :334 `toHaveText` expected `savedSalt` _(expression)_
    - :339 `toEqual` expected `[]` _(expression)_
- `SRP explains Unicode normalization for a confirmed login` — e2e/claims.spec.ts:342
    - :355 `toHaveValue` expected `'cafe\u0301'` _(literal)_
    - :356 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :357 `toHaveText` expected `savedSalt` _(expression)_
    - :358 `toContainText` expected `'normalizes passwords to Unicode NFC'` _(literal)_
    - :361 `toEqual` expected `[]` _(expression)_
- `SRP refuses a cleared password without replacing the registered record` — e2e/claims.spec.ts:364
    - :375 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :378 `toHaveClass` expected `/verdict--pending/` _(regex)_
    - :381 `toHaveCount` expected `0` _(literal)_
    - :382 `expect` expected _no expected value_ _(none)_
    - :383 `toHaveValue` expected `''` _(literal)_
    - :384 `toHaveText` expected `'Enter a client password before registering or running SRP.'` _(literal)_
    - :385 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :387 `toBe` expected `before` _(expression)_
    - :389 `toBe` expected `'hunter2'` _(literal)_
    - :391 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :393 `expect` expected _no expected value_ _(none)_
    - :395 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :396 `toBe` expected `before` _(expression)_
    - :399 `toEqual` expected `[]` _(expression)_
- `SRP record disclosure separates server impersonation from offline guessing` — e2e/claims.spec.ts:402
    - :405 `toContainText` expected `'impersonate the SRP server to that user'` _(literal)_
    - :406 `toContainText` expected `'It also allows offline password guessing.'` _(literal)_
    - :407 `toContainText` expected `'separately retains the password you registered'` _(literal)_
    - :410 `toEqual` expected `[]` _(expression)_
- `the step counter counts the messages that are actually on the wire` — e2e/claims.spec.ts:415
    - :421 `expect` expected _no expected value_ _(none)_
    - :422 `toBe` expected `1` _(literal)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :425 `toHaveCount` expected `0` _(literal)_
    - :426 `toContainText` expected `'No messages yet'` _(literal)_
    - :435 `expect` expected _no expected value_ _(none)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :442 `toBe` expected `'Step ${i + 1} of ${total} ready.'` _(expression)_
    - :444 `toMatch` expected _no expected value_ _(none)_
    - :449 `toBeDisabled` expected _no expected value_ _(none)_
    - :450 `expect` expected _no expected value_ _(none)_
    - :453 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :455 `toBe` expected `fps[1]` _(expression)_
    - :459 `expect` expected _no expected value_ _(none)_
    - :466 `toHaveCount` expected `0` _(literal)_
    - :467 `toHaveClass` expected `/verdict--pending/` _(regex)_
    - :468 `toBe` expected `'Step 1 of ${total} ready.'` _(expression)_
    - :469 `toBeEnabled` expected _no expected value_ _(none)_
- `${protocol}: every curated tamper op aborts the handshake by name` — e2e/claims.spec.ts:475
    - :483 `expect` expected _no expected value_ _(none)_
    - :489 `toBe` expected `''` _(literal)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :496 `toMatch` expected `/^⚠ /` _(regex)_
    - :497 `expect` expected _no expected value_ _(none)_
    - :501 `toHaveClass` expected `/verdict--alarm/` _(regex)_
    - :506 `expect` expected _no expected value_ _(none)_
    - :513 `toHaveCount` expected `0` _(literal)_
    - :519 `toBe` expected `''` _(literal)_
    - :520 `expect` expected _no expected value_ _(none)_
- `${protocol}: regression — editing the password discards the verdict it produced` — e2e/claims.spec.ts:534
    - :545 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :547 `toBe` expected `before[1]` _(expression)_
    - :557 `expect` expected _no expected value_ _(none)_
    - :558 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :559 `expect` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :561 `toHaveCount` expected `0` _(literal)_
    - :562 `toHaveCount` expected `0` _(literal)_
    - :565 `toContainText` expected _no expected value_ _(none)_
    - :568 `toBeVisible` expected _no expected value_ _(none)_
    - :571 `expect` expected _no expected value_ _(none)_
    - :572 `toBe` expected `'${ran}x'` _(expression)_
    - :581 `toHaveCount` expected `0` _(literal)_
    - :582 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :584 `toBe` expected `after[1]` _(expression)_
    - :585 `toBe` expected `before[0]` _(expression)_
- `regression: an untouched tab steps with the newly typed credentials` — e2e/claims.spec.ts:589
    - :596 `toHaveCount` expected `0` _(literal)_
    - :597 `toMatch` expected `/^Step 1 of \d+ ready\.$/` _(regex)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :607 `toMatch` expected `/^⚠ /` _(regex)_
    - :608 `toHaveClass` expected `/status__pill--alarm/` _(regex)_
    - :609 `toHaveClass` expected `/status__pill--ok/` _(regex)_
- `opening the observer leaves the entered pair and wire unchanged` — e2e/claims.spec.ts:614
    - :624 `toHaveValue` expected `'Library B'` _(literal)_
    - :625 `toHaveCount` expected `0` _(literal)_
    - :627 `toContainText` expected `'Transcript audit: not run'` _(literal)_
    - :628 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :629 `toHaveClass` expected `/verdict--pending/` _(regex)_
    - :631 `toHaveCount` expected `1` _(literal)_
    - :632 `toHaveValue` expected `'Library A'` _(literal)_
    - :633 `toHaveValue` expected `'Library B'` _(literal)_
    - :636 `toEqual` expected `[]` _(expression)_
- `the on-path observer shows the transcript and audits it for the password` — e2e/claims.spec.ts:639
    - :646 `expect` expected _no expected value_ _(none)_
    - :650 `toBeVisible` expected _no expected value_ _(none)_
    - :653 `toHaveCount` expected `wireCards` _(expression)_
    - :656 `toHaveClass` expected `/\bok\b/` _(regex)_
    - :657 `toContainText` expected `'Transcript audit: no literal match'` _(literal)_
    - :658 `toContainText` expected `'HIT'` _(literal)_
    - :662 `expect` expected _no expected value_ _(none)_
    - :664 `toContainText` expected `'augmented'` _(literal)_
- `the SRP breach panel dumps the verifier, and the grind reports what it tested` — e2e/claims.spec.ts:669
    - :680 `toBeVisible` expected _no expected value_ _(none)_
    - :684 `toHaveCount` expected `3` _(literal)_
    - :686 `expect` expected _no expected value_ _(none)_
    - :689 `toContainText` expected `'NOT the password'` _(literal)_
    - :695 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :700 `expect` expected _no expected value_ _(none)_
    - :701 `expect` expected _no expected value_ _(none)_
    - :708 `toBe` expected `guesses` _(expression)_
    - :709 `toBe` expected `1` _(literal)_
    - :710 `toContainText` expected `'verifier matched'` _(literal)_
    - :711 `toContainText` expected `'Recovered'` _(literal)_
    - :723 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :724 `expect` expected _no expected value_ _(none)_
    - :728 `toContainText` expected `'No match in'` _(literal)_
    - :731 `expect` expected _no expected value_ _(none)_
    - :740 `toMatch` expected `/GPU-day/i` _(regex)_
    - :741 `toMatch` expected `/billions/i` _(regex)_
    - :744 `toBe` expected `''` _(literal)_
    - :745 `expect` expected _no expected value_ _(none)_
    - :747 `expect` expected _no expected value_ _(none)_
    - :748 `expect` expected _no expected value_ _(none)_
    - :752 `expect` expected _no expected value_ _(none)_
- `the passive-transcript scan reports what it read, and finds no literal encoding` — e2e/claims.spec.ts:762
    - :770 `expect` expected _no expected value_ _(none)_
    - :776 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :779 `expect` expected _no expected value_ _(none)_
    - :780 `toBe` expected _no expected value_ _(none)_
    - :783 `toHaveClass` expected `/race__verdict--neutral/` _(regex)_
    - :788 `expect` expected _no expected value_ _(none)_
    - :789 `expect` expected _no expected value_ _(none)_
    - :792 `expect` expected _no expected value_ _(none)_
    - :799 `toContainText` expected `'leak audit, not a proof'` _(literal)_
    - :801 `expect` expected _no expected value_ _(none)_
- `regression: the passive column never calls the SRP transcript a balanced-PAKE one` — e2e/claims.spec.ts:812
    - :822 `expect` expected _no expected value_ _(none)_
    - :823 `toEqual` expected `['client-hello', 'server-hello', 'client-proof', 'server-proof']` _(expression)_
    - :828 `toMatch` expected _no expected value_ _(none)_
    - :831 `expect` expected _no expected value_ _(none)_
- `regression: scanning an empty transcript must not report a clean result` — e2e/claims.spec.ts:840
    - :848 `toHaveCount` expected `0` _(literal)_
    - :849 `toBeVisible` expected _no expected value_ _(none)_
    - :854 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :857 `expect` expected _no expected value_ _(none)_
    - :861 `expect` expected _no expected value_ _(none)_
    - :864 `expect` expected _no expected value_ _(none)_
    - :867 `toMatch` expected `/No transcript captured yet/` _(regex)_
    - :868 `expect` expected _no expected value_ _(none)_
    - :869 `toHaveClass` expected `/race__verdict--amber/` _(regex)_
    - :876 `toContainText` expected `'No literal encoding leak found', {` _(expression)_
    - :879 `expect` expected _no expected value_ _(none)_
- `the Dragonblood plot shows a varying legacy cost against a flat fixed-work one` — e2e/claims.spec.ts:884
    - :892 `toBeVisible` expected _no expected value_ _(none)_
    - :896 `expect` expected _no expected value_ _(none)_
    - :902 `toHaveCount` expected `2` _(literal)_
    - :905 `toHaveClass` expected `/bar--legacy/` _(regex)_
    - :906 `toHaveClass` expected `/bar--fixed/` _(regex)_
    - :910 `toBe` expected `1` _(literal)_
    - :911 `expect` expected _no expected value_ _(none)_
    - :912 `expect` expected _no expected value_ _(none)_
    - :924 `expect` expected _no expected value_ _(none)_
    - :929 `expect` expected _no expected value_ _(none)_
    - :932 `toContainText` expected _no expected value_ _(none)_
    - :937 `expect` expected _no expected value_ _(none)_
    - :938 `toContainText` expected `'fixed-work teaching variant'` _(literal)_
    - :944 `expect` expected _no expected value_ _(none)_
    - :945 `expect` expected _no expected value_ _(none)_
    - :948 `expect` expected _no expected value_ _(none)_
- `the confirmation captions describe the construction the code computes` — e2e/claims.spec.ts:963
    - :971 `expect` expected _no expected value_ _(none)_
    - :973 `toMatch` expected `/MAC M1|M1 .{0,12}MAC/i` _(regex)_
    - :974 `toMatch` expected `/evidence hash/i` _(regex)_
    - :980 `expect` expected _no expected value_ _(none)_
    - :982 `toMatch` expected _no expected value_ _(none)_
    - :985 `toMatch` expected `/own public contribution/i` _(regex)_
    - :986 `toMatch` expected _no expected value_ _(none)_
    - :994 `expect` expected _no expected value_ _(none)_
    - :996 `toMatch` expected _no expected value_ _(none)_
    - :999 `toMatch` expected `/keyed by a value derived from its shared secret/i` _(regex)_
- `J-PAKE sends directional tags before either peer confirms` — e2e/claims.spec.ts:1002
    - :1010 `toHaveCount` expected `2` _(literal)_
    - :1011 `toContainText` expected `'Both peers still need to verify the tag they received'` _(literal)_
    - :1013 `toHaveLength` expected `2` _(literal)_
    - :1014 `toBe` expected `tags[1]` _(expression)_
    - :1015 `toBeVisible` expected _no expected value_ _(none)_
    - :1016 `toEqual` expected `['not confirmed', 'not confirmed']` _(expression)_
    - :1019 `toBeVisible` expected _no expected value_ _(none)_
    - :1020 `toEqual` expected `['✓ confirmed', 'not confirmed']` _(expression)_
    - :1023 `toBeVisible` expected _no expected value_ _(none)_
    - :1024 `toEqual` expected `['✓ confirmed', '✓ confirmed']` _(expression)_
    - :1025 `expect` expected _no expected value_ _(none)_
    - :1028 `toEqual` expected `[]` _(expression)_
- `CPace confirmation remains pending until each peer verifies its received tag` — e2e/claims.spec.ts:1031
    - :1038 `expect` expected _no expected value_ _(none)_
    - :1039 `toContainText` expected `'follows them with explicit key confirmation'` _(literal)_
    - :1041 `toContainText` expected `'Each peer still has to verify the tag it received'` _(literal)_
    - :1042 `toBeEnabled` expected _no expected value_ _(none)_
    - :1044 `toBeEnabled` expected _no expected value_ _(none)_
    - :1046 `toBeDisabled` expected _no expected value_ _(none)_
    - :1047 `expect` expected _no expected value_ _(none)_
    - :1048 `toMatch` expected `/confirmed/i` _(regex)_
    - :1049 `toHaveCount` expected `2` _(literal)_
    - :1050 `toHaveCount` expected `2` _(literal)_
    - :1053 `toEqual` expected `[]` _(expression)_
- `Dragonfly keeps password-element iteration counts in local scratchpads` — e2e/claims.spec.ts:1058
    - :1063 `toContainText` expected `'This view omits network timing.'` _(literal)_
    - :1067 `toContainText` expected `'Step advances one operation.'` _(literal)_
    - :1068 `toHaveCount` expected `0` _(literal)_
    - :1069 `toBe` expected `'Step ${next} of 12 ready.'` _(expression)_
    - :1072 `toHaveText` expected `['commit']` _(expression)_
    - :1074 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :1078 `toHaveCount` expected `0` _(literal)_
    - :1082 `toHaveCount` expected `2` _(literal)_
    - :1084 `toHaveCount` expected `2` _(literal)_
    - :1086 `expect` expected _no expected value_ _(none)_
    - :1090 `expect` expected _no expected value_ _(none)_
    - :1091 `toContainText` expected `'at least 40 iterations'` _(literal)_
    - :1092 `expect` expected _no expected value_ _(none)_
    - :1093 `toHaveCount` expected `4` _(literal)_
    - :1094 `toHaveText` expected `['commit', 'commit', 'confirm', 'confirm']` _(expression)_
    - :1095 `toHaveCount` expected `0` _(literal)_
    - :1098 `toEqual` expected `[]` _(expression)_
- `the other protocols stay gated until "Go deeper" is pressed` — e2e/claims.spec.ts:1101
    - :1105 `toBeDisabled` expected _no expected value_ _(none)_
    - :1106 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :1108 `toBeVisible` expected _no expected value_ _(none)_
    - :1109 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :1112 `toHaveCount` expected `2` _(literal)_
    - :1113 `toHaveCount` expected `0` _(literal)_
    - :1118 `toBeEnabled` expected _no expected value_ _(none)_
    - :1120 `toBeHidden` expected _no expected value_ _(none)_
    - :1121 `toHaveCount` expected `5` _(literal)_
    - :1125 `toHaveCount` expected `2` _(literal)_
    - :1126 `toBeEnabled` expected _no expected value_ _(none)_
- `keyboard focus survives PAKE registration, a matching run and view changes` — e2e/claims.spec.ts:1129
    - :1137 `expect` expected _no expected value_ _(none)_
    - :1140 `expect` expected _no expected value_ _(none)_
    - :1142 `expect` expected _no expected value_ _(none)_
    - :1143 `toHaveClass` expected `/verdict--ok/` _(regex)_
    - :1147 `expect` expected _no expected value_ _(none)_
    - :1148 `toHaveAttribute` expected `'aria-pressed'` _(literal)_
    - :1149 `toHaveCount` expected `2` _(literal)_
    - :1151 `expect` expected _no expected value_ _(none)_
    - :1152 `toHaveAttribute` expected `'aria-pressed'` _(literal)_
    - :1153 `toHaveCount` expected `0` _(literal)_
    - :1155 `expect` expected _no expected value_ _(none)_
    - :1158 `expect` expected _no expected value_ _(none)_
    - :1159 `toBeChecked` expected _no expected value_ _(none)_
    - :1162 `expect` expected _no expected value_ _(none)_
    - :1163 `toHaveClass` expected `/verdict--pending/` _(regex)_
    - :1166 `toEqual` expected `[]` _(expression)_
- `${TAB_LABEL[protocol]} distinguishes sending confirmation from checking it` — e2e/claims.spec.ts:1173
    - :1180 `toContainText` expected _no expected value_ _(none)_
    - :1183 `toBeVisible` expected _no expected value_ _(none)_
    - :1184 `toEqual` expected `['not confirmed', 'not confirmed']` _(expression)_
    - :1187 `toBeVisible` expected _no expected value_ _(none)_
    - :1189 `toEqual` expected `['✓ confirmed', '✓ confirmed']` _(expression)_
    - :1190 `expect` expected _no expected value_ _(none)_
    - :1193 `toEqual` expected `[]` _(expression)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (18507 bytes)
- `mutation-evidence.json` (15677 bytes)
- `scripts/challenge-mutations.mjs` (11662 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/claim-mutations.mjs` (9474 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18715 bytes):

```markdown
**SRP-6a · J-PAKE · CPace · Dragonfly (RFC 7664) — the PAKE family, side by side.**

A live, in-browser tour of Password-Authenticated Key Exchange: how two parties turn a
shared, low-entropy **password** into a strong shared key **without sending the password
itself**. A passive transcript gives an observer no direct offline password test; a
stolen server verifier can still permit per-user offline guesses, depending on the
PAKE. In SRP, it also lets someone impersonate the server to that user while the
record remains valid. The verifier alone does not let them log in as the client
to the legitimate server ([RFC 5054 §§3.3–3.4](https://www.rfc-editor.org/rfc/rfc5054.html#section-3.3)). A compromised endpoint is a separate case. Real group
arithmetic and real hash primitives — SHA-1/256/512, HMAC and HKDF come from
`@noble/hashes` rather than WebCrypto's async SubtleCrypto (same primitives,
synchronous, so the engines and KATs stay deterministic); session randomness comes from
the platform CSPRNG (WebCrypto in the browser). No backend, no network, nothing
persisted.

> [!WARNING]
> **This is a teaching/demo lab, not production authentication code.** The engines are
> hand-rolled so every step is inspectable; browser TypeScript is **not** constant-time,
> session keys are exposed in the UI on purpose, and randomness/parameters are chosen for
> clarity. Do not lift this code into a real auth system — use a reviewed library.
```

Full README: https://github.com/systemslibrarian/crypto-lab-pake-gate/blob/HEAD/README.md

---

## TLS Handshake

- **slug**: `crypto-lab-tls-handshake`
- **repo**: https://github.com/systemslibrarian/crypto-lab-tls-handshake
- **live**: https://systemslibrarian.github.io/crypto-lab-tls-handshake/
- **commit_sha**: `766f30ca420a0e7626dd177a9fd55b161073269b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #6ea6f7
- **MISSING FIELDS**: verification

**Name (H1)**: TLS 1.3 Handshake  — _read from src/main.ts_

**Subtitle**: TLS 1.3 · RFC 9846  — _read from src/main.ts_

**Description**: Step through a real 1-RTT handshake and watch ephemeral X25519 key exchange, Ed25519 certificate authentication, the HKDF key schedule, and AES-128-GCM record protection combine live in your browser — with an MITM attempt you can run yourself.  — _read from src/main.ts_

**Why it matters**: HTTPS guards every login, payment, and message you send. Key exchange alone gives you a shared secret with someone  — _read from src/main.ts_

**Card copy**: Step through the real X25519, Ed25519, HKDF and AES-GCM operations in a TLS teaching model. A separate exercise shows how certificate names, SNI and ALPN decide which service answers. The December 2026 notice separates key-agreement protection, authentication and CA-key policy.

**Chips**: TLS 1.3 · X25519 · Ed25519 · AES-GCM

**Implements**: AES `src/primitives.ts:241`, AES-GCM `src/primitives.ts:241`, Ed25519 `src/primitives.ts:124`, HKDF `src/primitives.ts:152`, HMAC `src/primitives.ts:88`, SHA-256 `src/primitives.ts:83`, TLS 1.3 `src/antireplay.ts:101`, X25519 `src/primitives.ts:105`

**Attacks shown**: Man-in-the-middle `src/handshake.ts:595`, Side-channel (unspecified) `brief-extension.md:84`

**Comment-only (named in code comments, not executed)**: ECDH `src/handshake.ts:271`

**References**: ECDH, ML-KEM, RC4, RSA

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/s00145-021-09384-1` — first seen README.md:278 (2×)
- `10.1109/eurosp.2017.18` — first seen README.md:282 (2×)
- `10.1145/2382196.2382204` — first seen README.md:279 (2×)
- `10.1145/2987443.2987480` — first seen README.md:281 (2×)
- `10.17487/RFC10024` — first seen README.md:285 (2×)
- `10.17487/RFC5869` — first seen README.md:280 (2×)
- `10.17487/RFC7301` — first seen README.md:283 (2×)
- `10.17487/RFC9325` — first seen README.md:284 (2×)
- `10.17487/RFC9846` — first seen README.md:277 (2×)
- `doi.org/10.1007/s00145-021-09384-1` — first seen README.md:278 (2×)
- `doi.org/10.1109/eurosp.2017.18` — first seen README.md:282 (2×)
- `doi.org/10.1145/2382196.2382204` — first seen README.md:279 (3×)
- `doi.org/10.1145/2987443.2987480` — first seen README.md:281 (2×)
- `doi.org/10.17487/RFC10024` — first seen README.md:285 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:280 (2×)
- `doi.org/10.17487/RFC7301` — first seen README.md:283 (2×)
- `doi.org/10.17487/RFC9325` — first seen README.md:284 (2×)
- `doi.org/10.17487/RFC9846` — first seen README.md:277 (3×)
- `RFC 10024` — first seen README.md:205 (4×)
- `RFC 5869` — first seen README.md:280 (12×)
- `RFC 7301` — first seen README.md:192 (4×)
- `RFC 8032` — first seen src/certs.ts:12 (1×)
- `RFC 8448` — first seen README.md:221 (26×)
- `RFC 9325` — first seen README.md:191 (4×)
- `RFC 9846` — first seen README.md:8 (38×)
- `RFC 9954` — first seen README.md:197 (4×)
- `rfc10024` — first seen README.md:205 (2×)
- `rfc5869` — first seen scripts/phase-checks.ts:550 (9×)
- `rfc7301` — first seen README.md:192 (2×)
- `rfc8448` — first seen src/main.ts:736 (1×)
- `rfc9325` — first seen README.md:191 (2×)
- `rfc9846` — first seen README.md:193 (3×)
- `rfc9954` — first seen README.md:197 (7×)

**README — What Can Go Wrong**:

```text
- **0-RTT is replayable.** A valid ticket and binder authenticate the recorded first flight; they do not prove freshness. The broken policy executes the modelled bill payment twice.
- **`psk_ke` has no fresh (EC)DHE input.** Leaking the STEK later recovers the ticket PSK and opens recorded resumed 1-RTT data. The default `psk_dhe_ke` keeps that 1-RTT data sealed, though its PSK-derived 0-RTT data is still exposed.
- **A local replay cache is local.** ClientHello recording refuses a duplicate in region A while region B, sharing the STEK but not the recording store, accepts it.
- **Every ticket-based early-data policy checks ticket age.** Single-use tickets and ClientHello recording add duplicate tracking. Freshness alone rejects late copies but permits replays inside the tolerance.
- **Failed full handshakes cannot establish resumption.** A failed chain, signature, Finished check, or shared-secret agreement prevents ticket issuance and retires the resumption panel's previous results.
- **Ticket authentication precedes binder verification.** Flipping opaque ticket bytes fails ticket AEAD; flipping only the binder fails the binder check. Neither failure releases early plaintext.
- **A valid handshake can reach the wrong service.** A certificate covering the requested hostname does not identify an application protocol. In the service-routing model, a mail service on the same hostname passes strict SNI; requiring matched ALPN blocks it. Conversely, ALPN alone does not distinguish two names offering the same protocol.
```

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:27
    - :27 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:55
    - :55 `toBeVisible` expected _no expected value_ _(none)_
- `honest session: every verdict the page prints is a pass, and it says so` — e2e/claims.spec.ts:144
    - :146 `toHaveClass` expected `/faulted/` _(regex)_
    - :147 `toHaveCount` expected `0` _(literal)_
    - :150 `toEqual` expected `[...FAULT_VERDICTS].sort()` _(expression)_
    - :151 `toEqual` expected `Object.fromEntries(FAULT_VERDICTS.map((v) => [v, true]))` _(expression)_
    - :155 `toContainText` expected `'All four hold, so this session completes'` _(literal)_
    - :159 `toEqual` expected `{` _(expression)_
    - :166 `toEqual` expected `{` _(expression)_
- `key exchange: the agreement pill agrees with the bytes rendered under it` — e2e/claims.spec.ts:172
    - :176 `toHaveLength` expected `64` _(literal)_
    - :177 `toHaveLength` expected `64` _(literal)_
    - :180 `toEqual` expected `serverRow.diffs` _(expression)_
    - :186 `toBe` expected `clientRow.hex === serverRow.hex` _(expression)_
    - :187 `toBe` expected `clientRow.diffs.length === 0` _(expression)_
    - :188 `toBe` expected `true` _(expression)_
- `ECDHE fault: Finished fails on both sides, authentication does not, and the page names the mismatch` — e2e/claims.spec.ts:195
    - :199 `toBeVisible` expected _no expected value_ _(none)_
    - :200 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :202 `toEqual` expected `{` _(expression)_
    - :213 `expect` expected _no expected value_ _(none)_
    - :216 `toBe` expected `clientRow.hex.slice(0, 8)` _(expression)_
    - :217 `toBe` expected `serverRow.hex.slice(0, 8)` _(expression)_
    - :218 `toBe` expected `serverRow.hex` _(expression)_
    - :219 `expect` expected _no expected value_ _(none)_
    - :221 `toContainText` expected `'Finished is the check that catches this'` _(literal)_
    - :225 `toBe` expected `true` _(expression)_
    - :226 `toBe` expected `true` _(expression)_
    - :227 `toBe` expected `true` _(expression)_
- `in-flight byte flip: every transcript-bound check fails at once, ECDHE still agrees` — e2e/claims.spec.ts:230
    - :232 `toBeVisible` expected _no expected value_ _(none)_
    - :234 `toEqual` expected `{` _(expression)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :247 `toBe` expected `1` _(literal)_
    - :249 `toBe` expected `m![4]` _(expression)_
    - :251 `toContainText` expected `'transcript binding doing its job'` _(literal)_
    - :255 `toEqual` expected `{` _(expression)_
    - :265 `toBe` expected `serverRow.hex` _(expression)_
- `every fault choice is reachable and returns to a clean state` — e2e/claims.spec.ts:268
    - :275 `toEqual` expected `['ecdhe', 'none', 'transcript']` _(expression)_
    - :279 `toBeVisible` expected _no expected value_ _(none)_
    - :280 `toHaveCount` expected `0` _(literal)_
    - :281 `expect` expected _no expected value_ _(none)_
    - :284 `toHaveClass` expected `/faulted/` _(regex)_
    - :285 `toHaveCount` expected `0` _(literal)_
    - :286 `toHaveCount` expected `0` _(literal)_
- `ladder: the progress counter, the rendered rows and the detail card stay in step` — e2e/claims.spec.ts:293
    - :295 `toHaveCount` expected `STEP_TITLES.length` _(expression)_
    - :301 `toBe` expected `await rows.count()` _(expression)_
    - :305 `toHaveText` expected `'Step ${i + 1} / ${total}'` _(expression)_
    - :306 `toHaveAttribute` expected `'aria-current', 'step'` _(expression)_
    - :307 `toHaveCount` expected `1` _(literal)_
    - :308 `toContainText` expected `STEP_TITLES[i]!` _(expression)_
    - :313 `toBe` expected `rowBytes` _(expression)_
    - :318 `toHaveText` expected `'Step ${total} / ${total}'` _(expression)_
    - :320 `toHaveText` expected `'Step ${total - 1} / ${total}'` _(expression)_
    - :324 `toHaveText` expected `'Step ${total - 2} / ${total}'` _(expression)_
    - :326 `toHaveText` expected `'Step ${total - 1} / ${total}'` _(expression)_
- `transcript chips name the run they cover, and a signature covers the message before it` — e2e/claims.spec.ts:329
    - :336 `toBe` expected `'SHA-256(ClientHello)'` _(literal)_
    - :337 `toBe` expected `false` _(expression)_
    - :340 `toBe` expected `'SHA-256(ClientHello..Certificate)'` _(literal)_
    - :346 `toBe` expected `'SHA-256(ClientHello..Certificate)'` _(literal)_
    - :347 `toBe` expected `certificate.value` _(expression)_
    - :348 `toBe` expected `true` _(expression)_
    - :349 `toContainText` expected `'is what gets SIGNED here'` _(literal)_
    - :352 `toBe` expected `'SHA-256(ClientHello..CertificateVerify)'` _(literal)_
    - :353 `toBe` expected `certVerify.value` _(expression)_
    - :354 `toBe` expected `true` _(expression)_
    - :355 `toContainText` expected `"is what gets MAC'd here"` _(literal)_
    - :362 `toMatch` expected `/^[0-9a-f]{12}…[0-9a-f]{12}$/` _(regex)_
    - :364 `toBe` expected `prior` _(expression)_
    - :372 `toBe` expected `6` _(literal)_
    - :373 `toBe` expected `seen.size` _(expression)_
- `MITM: every strategy reaches a verdict that follows from the checks printed above it` — e2e/claims.spec.ts:380
    - :388 `expect` expected _no expected value_ _(none)_
    - :396 `toEqual` expected `['own-key', 'relay', 'reuse-cert']` _(expression)_
    - :400 `toBeVisible` expected _no expected value_ _(none)_
    - :403 `toEqual` expected _no expected value_ _(none)_
    - :409 `toBe` expected _no expected value_ _(none)_
    - :413 `toBe` expected `blocked` _(expression)_
    - :414 `expect` expected _no expected value_ _(none)_
    - :418 `toBe` expected `genuineTranscript` _(expression)_
    - :420 `expect` expected _no expected value_ _(none)_
    - :423 `toBe` expected `true` _(expression)_
    - :428 `toBe` expected `true` _(expression)_
    - :429 `toBe` expected `false` _(expression)_
    - :430 `toBe` expected `true` _(expression)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :432 `expect` expected _no expected value_ _(none)_
    - :433 `expect` expected _no expected value_ _(none)_
    - :437 `toBe` expected `false` _(expression)_
    - :438 `toBe` expected `true` _(expression)_
    - :439 `toBe` expected `true` _(expression)_
    - :440 `expect` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :442 `expect` expected _no expected value_ _(none)_
    - :445 `toBe` expected `true` _(expression)_
    - :446 `toBe` expected `true` _(expression)_
    - :447 `toBe` expected `true` _(expression)_
    - :448 `toBe` expected `false` _(expression)_
    - :449 `toBe` expected `genuineTranscript` _(expression)_
    - :450 `expect` expected _no expected value_ _(none)_
    - :451 `expect` expected _no expected value_ _(none)_
- `MITM verdicts never go stale: re-running the handshake clears the previous result` — e2e/claims.spec.ts:456
    - :458 `toBeVisible` expected _no expected value_ _(none)_
    - :462 `toHaveCount` expected `0` _(literal)_
    - :466 `toBeVisible` expected _no expected value_ _(none)_
    - :468 `toHaveCount` expected `0` _(literal)_
    - :474 `toBe` expected `genuine` _(expression)_
- `New session rotates the ephemeral material and keeps the long-term identity` — e2e/claims.spec.ts:481
    - :493 `toHaveText` expected `/Step 1 \//` _(regex)_
    - :497 `toEqual` expected `before.leaf` _(expression)_
    - :500 `toBe` expected `before.secret` _(expression)_
    - :501 `toBe` expected `before.record` _(expression)_
    - :508 `toHaveLength` expected `8` _(literal)_
    - :509 `toBe` expected `before.schedule[0]` _(expression)_
    - :510 `toHaveText` expected `/Early Secret\s+\(full handshake — no PSK\)/` _(regex)_
    - :511 `toContainText` expected _no expected value_ _(none)_
    - :515 `toBe` expected `before.schedule[i]` _(expression)_
    - :518 `toBe` expected `8` _(literal)_
- `record layer: the header, the ciphertext and the plaintext lengths agree` — e2e/claims.spec.ts:525
    - :540 `toMatch` expected `/^[0-9a-f]{24}$/` _(regex)_
    - :541 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :545 `toBe` expected `r.ct.length / 2` _(expression)_
    - :549 `toMatch` expected `/^170303[0-9a-f]{4}$/` _(regex)_
    - :550 `toBe` expected `labelled` _(expression)_
    - :555 `toBe` expected `labelled` _(expression)_
    - :558 `toBe` expected `true` _(expression)_
- `key schedule: the worked derivation states the same length its own bars measure` — e2e/claims.spec.ts:561
    - :562 `toHaveCount` expected `8` _(literal)_
    - :585 `toBe` expected `32` _(literal)_
    - :586 `toEqual` expected `['${stated} B', '${stated} B']` _(expression)_
    - :590 `toBe` expected `d.scheduleHandshakeSecret` _(expression)_
    - :591 `expect` expected _no expected value_ _(none)_
    - :592 `toBe` expected `'server_handshake_traffic_secret'` _(literal)_
    - :627 `toBeEnabled` expected _no expected value_ _(none)_
    - :629 `toBeVisible` expected _no expected value_ _(none)_
- `[verdict:binder-check] binder is independently re-derived from the PSK and exact truncated bytes` — e2e/claims.spec.ts:632
    - :642 `toHaveLength` expected `32` _(literal)_
    - :643 `toBe` expected `true` _(expression)_
    - :644 `expect` expected _no expected value_ _(none)_
    - :652 `toBe` expected `expectedBinder` _(expression)_
    - :653 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
    - :656 `toHaveAttribute` expected `'data-ok', 'false'` _(expression)_
    - :657 `toHaveAttribute` expected `'data-ticket-valid', 'false'` _(expression)_
    - :658 `toContainText` expected `'pre_shared_key.identities[0]'` _(literal)_
    - :659 `toContainText` expected `'Ticket AEAD rejected'` _(literal)_
    - :660 `toHaveAttribute` expected `'data-plaintext-released', 'false'` _(expression)_
    - :661 `toBe` expected `raw.full` _(expression)_
    - :663 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
    - :666 `toHaveAttribute` expected `'data-ok', 'false'` _(expression)_
    - :667 `toHaveAttribute` expected `'data-ticket-valid', 'true'` _(expression)_
    - :668 `toContainText` expected `'pre_shared_key.binders[0]'` _(literal)_
    - :669 `toContainText` expected `'no early plaintext released'` _(literal)_
    - :670 `toHaveAttribute` expected `'data-plaintext-released', 'false'` _(expression)_
    - :671 `toHaveAttribute` expected `'data-truncated-clienthello', raw.truncated` _(expression)_
    - :672 `toBe` expected `expectedBinder` _(expression)_
    - :674 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
- `resumption wire claims and protocol edges are computed, bounded, and internally consistent` — e2e/claims.spec.ts:677
    - :679 `expect` expected _no expected value_ _(none)_
    - :680 `expect` expected _no expected value_ _(none)_
    - :682 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :683 `toContainText` expected _no expected value_ _(none)_
    - :689 `toHaveLength` expected `5` _(literal)_
    - :690 `toBe` expected `true` _(expression)_
- `mode toggle retires stale proof, while selecting the current mode is a no-op` — e2e/claims.spec.ts:693
    - :697 `toHaveAttribute` expected `'data-retired-count', '0'` _(expression)_
    - :700 `toHaveAttribute` expected `'data-retired-count', '0'` _(expression)_
    - :701 `toHaveCount` expected `0` _(literal)_
    - :704 `toHaveAttribute` expected `'data-mode', 'psk_ke'` _(expression)_
    - :705 `toHaveAttribute` expected `'data-retired-count', '1'` _(expression)_
    - :706 `toContainText` expected `'Previous computed verdict retired (1)'` _(literal)_
    - :707 `toContainText` expected `'MUST NOT carry a key_share'` _(literal)_
    - :708 `toEqual` expected `before` _(expression)_
    - :711 `toHaveAttribute` expected `'data-retired-count', '1'` _(expression)_
- `[verdict:stek-psk-ke] [verdict:stek-psk-dhe] leaked STEK exposes exactly the PSK-derived recordings` — e2e/claims.spec.ts:714
    - :717 `toHaveAttribute` expected `'data-psk-ke-early', 'true'` _(expression)_
    - :718 `toHaveAttribute` expected `'data-psk-ke-one-rtt', 'true'` _(expression)_
    - :719 `toHaveAttribute` expected `'data-psk-dhe-early', 'true'` _(expression)_
    - :720 `toHaveAttribute` expected `'data-psk-dhe-one-rtt', 'false'` _(expression)_
    - :721 `toHaveAttribute` expected `'data-ok', 'false'` _(expression)_
    - :722 `toHaveAttribute` expected `'data-ok', 'false'` _(expression)_
    - :723 `toContainText` expected `'ALARM — PAST SESSION READ'` _(literal)_
    - :724 `toContainText` expected `'1-RTT HOLDS — 0-RTT EXPOSED'` _(literal)_
- `[verdict:replay-${expected.id}] ${expected.id} verdict equals the server execution log` — e2e/claims.spec.ts:736
    - :747 `toHaveLength` expected `2` _(literal)_
    - :749 `toBe` expected `region.rows.filter((row) => row.executed).length` _(expression)_
    - :751 `toBe` expected `expected.count` _(expression)_
    - :752 `toBe` expected `expected.countB` _(expression)_
    - :753 `toBe` expected `true` _(expression)_
    - :754 `toHaveLength` expected `1` _(literal)_
    - :755 `expect` expected _no expected value_ _(none)_
    - :757 `toHaveAttribute` expected `'data-ok', String(expected.ok)` _(expression)_
    - :758 `toContainText` expected `expected.verdict` _(expression)_
- `[verdict:one-rtt-fallback] freshness rejection preserves a computed 1-RTT fallback` — e2e/claims.spec.ts:762
    - :764 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
    - :765 `toContainText` expected `'reject 0-RTT, proceed with 1-RTT'` _(literal)_
    - :766 `toHaveAttribute` expected `'data-ok', 'true'` _(expression)_
- `[verdict:handshake-gate] failed full handshakes retire tickets and block resumption until a new honest session` — e2e/claims.spec.ts:769
    - :771 `toHaveAttribute` expected `'data-available', 'true'` _(expression)_
    - :773 `toBeVisible` expected _no expected value_ _(none)_
    - :775 `toHaveClass` expected `/faulted/` _(regex)_
    - :776 `toHaveAttribute` expected `'data-available', 'false'` _(expression)_
    - :777 `toContainText` expected `'No usable ticket or resumption PSK was issued'` _(literal)_
    - :778 `toHaveCount` expected `0` _(literal)_
    - :780 `toHaveAttribute` expected `'data-available', 'true'` _(expression)_
    - :781 `toHaveCount` expected `1` _(literal)_
- `[verdict:region-routing] recording the original processes region A only` — e2e/claims.spec.ts:785
    - :787 `toHaveAttribute` expected `'data-count', '1'` _(expression)_
    - :788 `toHaveCount` expected `1` _(literal)_
    - :789 `toHaveAttribute` expected `'data-count', '0'` _(expression)_
    - :790 `toHaveCount` expected `0` _(literal)_
    - :792 `toHaveAttribute` expected `'data-server-region', 'region B'` _(expression)_
    - :793 `toHaveAttribute` expected `'data-count', '0'` _(expression)_
- `negative claim: authenticated 0-RTT can still execute twice` — e2e/claims.spec.ts:796
    - :799 `toBeVisible` expected _no expected value_ _(none)_
    - :800 `toHaveCount` expected `3` _(literal)_
    - :802 `toBe` expected `2` _(literal)_
    - :803 `toHaveAttribute` expected `'data-count', '2'` _(expression)_
    - :810 `toBe` expected `true` _(expression)_
    - :811 `toContainText` expected `'AUTHENTICATED — AND REPLAYED'` _(literal)_
    - :812 `toContainText` expected `'A valid PSK binder and a valid ticket do not make 0-RTT data replay-safe.'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (1903 bytes)
- `scripts/challenge-mutations.mjs` (1540 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)
- `scripts/mutation-ledger.json` (3481 bytes)
- `scripts/mutations.ts` (5549 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 29588 bytes):

```markdown
> **TLS 1.3 Handshake** — an interactive, step-by-step walkthrough of how a modern
> HTTPS connection is established. Real WebCrypto + real primitives, no backend.
```

Full README: https://github.com/systemslibrarian/crypto-lab-tls-handshake/blob/HEAD/README.md

---

## SPAKE Gate

- **slug**: `crypto-lab-spake-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-spake-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-spake-gate/
- **commit_sha**: `0e48982ebb5fb4cbf41513e85ddc97a85aa55a18` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE  ·  **level**: advanced  ·  **--accent**: #6d28d9
- **MISSING FIELDS**: verification

**Name (H1)**: SPAKE Gate  — _read from src/main.ts_

**Subtitle**: SPAKE2 & SPAKE2+ · RFC 9382 · RFC 9383  — _read from src/main.ts_

**Description**: Runs real SPAKE2 and SPAKE2+ over P-256 on one password, then steals both server databases so you can watch exactly what a balanced leak hands over versus an augmented one.  — _read from src/main.ts_

**Why it matters**: The two server records expose different roles. A stolen SPAKE2 record can authenticate as either party. A stolen SPAKE2+ record exposes the server role and allows offline password guesses aimed at the client role.  — _read from src/main.ts_

**Card copy**: Compare honest SPAKE2 and SPAKE2+ exchanges on the same password. Each profile derives its own session key, and the two protocols give the server different registration records.

**Chips**: SPAKE2 · SPAKE2+ · P-256 · PAKE

**Implements**: HKDF `src/spake/transcript.ts:52`, HMAC `src/spake/transcript.ts:41`, P-256 `src/spake/group.ts:66`, PBKDF2 `src/spake/password.ts:49`, SHA-256 `src/spake/transcript.ts:37`, SPAKE2 `src/spake/spake2.ts:119`

**Attacks shown**: Dictionary attack `src/attack/offline.ts:106`, Discrete log `src/main.ts:97`, Man-in-the-middle `src/ui/constants.ts:60`, Side-channel (unspecified) `README.md:72`

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `src/attack/offline.ts:56`

**References**: CPace, Diffie-Hellman, Dragonfly, EC point arithmetic, ECDH, Hash-to-curve, J-PAKE, Kerberos, OPAQUE, OPRF, Pairing, SRP

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-540-30574-3_14` — first seen README.md:145 (2×)
- `10.1109/sp.2012.49` — first seen README.md:149 (2×)
- `10.1145/168588.168618` — first seen README.md:148 (2×)
- `10.17487/RFC2104` — first seen README.md:151 (2×)
- `10.17487/RFC5869` — first seen README.md:150 (2×)
- `10.17487/RFC9382` — first seen README.md:146 (2×)
- `10.17487/RFC9383` — first seen README.md:147 (2×)
- `10.6028/NIST.SP.800-186` — first seen README.md:152 (2×)
- `doi.org/10.1007/978-3-540-30574-3_14` — first seen README.md:145 (2×)
- `doi.org/10.1109/sp.2012.49` — first seen README.md:149 (2×)
- `doi.org/10.1145/168588.168618` — first seen README.md:148 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:151 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:150 (2×)
- `doi.org/10.17487/RFC9382` — first seen README.md:146 (3×)
- `doi.org/10.17487/RFC9383` — first seen README.md:147 (3×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:152 (2×)
- `NIST SP 800-186` — first seen README.md:152 (2×)
- `RFC 2104` — first seen README.md:151 (2×)
- `RFC 5869` — first seen README.md:150 (4×)
- `RFC 9382` — first seen README.md:3 (30×)
- `RFC 9383` — first seen README.md:3 (40×)
- `RFC 9807` — first seen README.md:104 (3×)
- `rfc9382` — first seen README.md:35 (3×)
- `rfc9383` — first seen README.md:21 (4×)
- `rfc9807` — first seen README.md:104 (1×)

**README — What Can Go Wrong**:

```text
- **Parameter provenance.** Compare the public generation procedure in [RFC 9382 Appendix A](https://www.rfc-editor.org/rfc/rfc9382.html#appendix-A) and [RFC 9383 Appendix B](https://www.rfc-editor.org/rfc/rfc9383.html#appendix-B). Point membership checks establish that the values lie on the curve. The proof assumptions depend on the protocol profile.
- **Weak passwords.** A finite dictionary can find a password only if it contains a matching candidate. The cost per check depends on the profile’s password KDF and parameters. The classroom example supplies its own settings.
- **Password setup.** The honest walkthrough uses a fixed teaching password and salt with 2,000 PBKDF2-HMAC-SHA-256 iterations. Both walkthroughs length-prefix the UTF-8 password, client identity, and server identity in that order. The balanced example reduces 48 PBKDF2 output bytes to one scalar. The augmented example splits 80 output bytes into two 40-byte values, then reduces each to a scalar. Rerunning changes the ephemeral scalars. An application profile sets its own KDF and parameters. For example, [Matter Core 1.3 §3.9](https://csa-iot.org/wp-content/uploads/2024/05/matter-1-3-core-specification.pdf#page=80) specifies 1,000–100,000 PBKDF2 iterations.
- **Balanced storage of many users' `w`.** Using SPAKE2 as a server login scheme means the database *is* the set of every user's credential.
```

**Claims tested** (e2e/claims.spec.ts, 2 test(s)):

- `M and N distinguish RFC derivation evidence from work rerun in-page` — e2e/claims.spec.ts:4
    - :8 `toHaveCount` expected `2` _(literal)_
    - :9 `toHaveCount` expected `2` _(literal)_
    - :10 `toContainText` expected `'The derivation is documented separately'` _(literal)_
    - :11 `toContainText` expected `'discrete logarithm of N under its proof assumptions'` _(literal)_
    - :12 `toContainText` expected `'derived by hashing the seed'` _(literal)_
- `onboarding and private transcript boundaries are visible and accessible` — e2e/claims.spec.ts:15
    - :18 `toContainText` expected `'secret scalar w0 and the point L'` _(literal)_
    - :19 `toContainText` expected `'The client also derives w1 from the password.'` _(literal)_
    - :21 `toContainText` expected `'extracts the setup passcode from the QR payload or manual pairing code'` _(literal)_
    - :22 `toContainText` expected `'Thread network commissioning is a separate procedure.'` _(literal)_
    - :26 `toHaveCount` expected `2` _(literal)_
    - :27 `toHaveCount` expected `2` _(literal)_
    - :30 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (15291 bytes)
- `scripts/challenge-mutations.mjs` (10322 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20391 bytes):

```markdown
**SPAKE2 (RFC 9382) & SPAKE2+ (RFC 9383) over P-256 — a balanced and an augmented PAKE on the same password, side by side, so you can see exactly what each server keeps and what an attacker gets when the database leaks.**

A browser teaching demo in the [Crypto Lab](https://crypto-lab.systemslibrarian.dev/) suite. The honest exchanges run in the browser without a backend and keep their values in page memory. The page saves a dark-theme value in browser storage. A successful copy places the selected value on your clipboard.
```

Full README: https://github.com/systemslibrarian/crypto-lab-spake-gate/blob/HEAD/README.md

---

## PQXDH Wire

- **slug**: `crypto-lab-pqxdh-wire`
- **repo**: https://github.com/systemslibrarian/crypto-lab-pqxdh-wire
- **live**: https://systemslibrarian.github.io/crypto-lab-pqxdh-wire/
- **commit_sha**: `b836549bbfa152b1262daa268bb3916589887aa0` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #ff7eb6
- **MISSING FIELDS**: verification

**Name (H1)**: PQXDH Wire  — _read from src/main.ts_

**Subtitle**: Post-quantum asynchronous handshake · Signal PQXDH · Revision 3  — _read from src/main.ts_

**Description**: Run four real X25519 agreements and one real ML-KEM encapsulation into a single HKDF, then expose each input to two modeled adversaries.  — _read from src/main.ts_

**Why it matters**: Quantum computers exist today. A fault-tolerant machine can still be too small or slow for Q-Day, when it could compromise an exchange like X25519 at real key sizes. PQXDH protects the initial session key against that future decryption threat, while leaving authentication and later classical ratcheting as separate problems.  — _read from src/main.ts_

**Card copy**: Adding one ML-KEM secret to the X3DH transcript is what survives a future break of the curve. The prekey signature and the ratchet after it are untouched, so Bob can still be impersonated with every check passing.

**Chips**: X25519 · ML-KEM-1024 · HKDF-SHA-512 · Ed25519

**Implements**: AES `src/crypto/aead.ts:20`, AES-GCM `src/crypto/aead.ts:20`, Diffie-Hellman `src/model/ratchet-step.ts:74`, Ed25519 `src/pqxdh/bundle.ts:1`, HKDF `src/model/ratchet-step.ts:11`, ML-KEM `src/pqxdh/alice.ts:2`, PQXDH `src/pqxdh/kdf.ts:6`, SHA-512 `src/model/ratchet-step.ts:3`, X25519 `src/model/quantum.ts:1`, X3DH `src/main.ts:18`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Shor's algorithm `src/model/ratchet-step.ts:28`

**References**: Double Ratchet, EdDSA, Kyber, Shor's algorithm

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1109/csf.2016.19` — first seen README.md:264 (2×)
- `10.1109/sp63933.2026.00120` — first seen README.md:263 (2×)
- `10.17487/RFC5869` — first seen README.md:267 (2×)
- `10.17487/RFC7748` — first seen README.md:265 (2×)
- `10.17487/RFC8032` — first seen README.md:268 (2×)
- `10.6028/NIST.FIPS.203` — first seen README.md:266 (2×)
- `doi.org/10.1109/csf.2016.19` — first seen README.md:264 (2×)
- `doi.org/10.1109/sp63933.2026.00120` — first seen README.md:263 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:267 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:265 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:268 (2×)
- `doi.org/10.6028/NIST.FIPS.203` — first seen README.md:266 (2×)
- `ePrint 2026/727` — first seen README.md:88 (3×)
- `eprint.iacr.org/2026/727` — first seen README.md:88 (2×)
- `FIPS 203` — first seen README.md:9 (9×)
- `RFC 5869` — first seen README.md:140 (6×)
- `RFC 7748` — first seen README.md:139 (7×)
- `RFC 8032` — first seen README.md:268 (2×)
- `rfc5869` — first seen README.md:249 (2×)
- `rfc7748` — first seen README.md:249 (2×)

**README — What Can Go Wrong**:

```text
- A bad signed prekey must abort Alice before key agreement.
- A modified ML-KEM ciphertext produces a pseudorandom rejected secret; the mismatch appears at AES-GCM authentication, not as a decapsulation error.
- Reusing the signed last-resort PQ prekey widens the impact of a later private-key compromise compared with deleting a one-time key.
- PQXDH authentication is not quantum-secure. An active quantum adversary that forges the classical identity signature can impersonate Bob while all checks pass.
- A classical X25519 Double Ratchet step provides classical post-compromise healing, not post-quantum healing. Signal's SPQR and Triple Ratchet address that later phase.
- Omitting `F`, changing the DH order, or failing to bind the KEM public key in associated data changes the protocol transcript.
```

**Claims tested** (e2e/claims.spec.ts, 10 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:9
    - :9 `toContainText` expected `expected` _(expression)_
- `recomputes the displayed SK independently from displayed KDF inputs` — e2e/claims.spec.ts:21
    - :36 `toHaveText` expected `expected` _(expression)_
    - :37 `toHaveText` expected `expected` _(expression)_
    - :38 `toHaveText` expected `expected` _(expression)_
- `labels each X25519 transcript branch and separates local AD from the message fields` — e2e/claims.spec.ts:41
    - :43 `toContainText` expected `'supplied signing key'` _(literal)_
    - :44 `toContainText` expected `'authenticated channel'` _(literal)_
    - :45 `toContainText` expected `['Locally reconstructed AD']` _(expression)_
    - :46 `toHaveAttribute` expected `'data-value', '1632'` _(expression)_
    - :47 `toContainText` expected `'keeps those values for inspection until Reset'` _(literal)_
    - :51 `toHaveText` expected `['160 bytes', '192 bytes']` _(expression)_
    - :53 `toHaveText` expected `['128 bytes', '160 bytes']` _(expression)_
    - :55 `toContainText` expected `'at least 8'` _(literal)_
    - :61 `toEqual` expected `[]` _(expression)_
- `names each real rejection cause` — e2e/claims.spec.ts:64
    - :66 `toContainText` expected `'Signed ML-KEM prekey signature verification failed'` _(literal)_
    - :69 `toContainText` expected `'Initial AEAD authentication failed'` _(literal)_
- `derives no adversary SK until both modeled assumptions are granted` — e2e/claims.spec.ts:72
    - :77 `toContainText` expected `'SS = UNKNOWN · SK = NOT DERIVED'` _(literal)_
    - :78 `toHaveCount` expected `0` _(literal)_
    - :81 `toHaveText` expected `honestKey ?? ''` _(expression)_
- `shows last-resort reuse without claiming that reuse alone reveals SK` — e2e/claims.spec.ts:84
    - :87 `toContainText` expected `'SAME PQ KEY ID'` _(literal)_
    - :88 `toContainText` expected `'Reuse does not reveal either SK by itself'` _(literal)_
    - :106 `toHaveAttribute` expected `'data-sample', 'waiting'` _(expression)_
    - :112 `toHaveText` expected `'One-time PQ prekeys are available'` _(literal)_
- `retires a completed handshake on reset and preserves it for a no-op check` — e2e/claims.spec.ts:115
    - :120 `toBeVisible` expected _no expected value_ _(none)_
    - :121 `toHaveText` expected `honestKey ?? ''` _(expression)_
    - :124 `toBeHidden` expected _no expected value_ _(none)_
    - :125 `toBeHidden` expected _no expected value_ _(none)_
    - :126 `toContainText` expected `'READY'` _(literal)_
    - :127 `toHaveText` expected `'not available'` _(literal)_
    - :128 `toHaveText` expected `'not available'` _(literal)_
    - :129 `toContainText` expected `honestKey ?? ''` _(expression)_
    - :138 `toHaveAttribute` expected `'title'` _(literal)_
- `keeps hidden states genuinely hidden` — e2e/claims.spec.ts:142
    - :143 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :144 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :145 `toHaveAttribute` expected `'hidden', ''` _(expression)_
    - :146 `toBeHidden` expected _no expected value_ _(none)_
    - :149 `toHaveAttribute` expected `'href', '#app'` _(expression)_
    - :152 `expect` expected _no expected value_ _(none)_
- `reaches the authenticated impersonation negative-claim fixture` — e2e/claims.spec.ts:155
    - :157 `toContainText` expected `'PQ-CONFIDENTIAL — AND IMPERSONATED'` _(literal)_
    - :158 `toBeVisible` expected _no expected value_ _(none)_
    - :165 `toHaveLength` expected `4` _(literal)_
    - :166 `toBe` expected `true` _(expression)_
    - :167 `toContainText` expected `'FAIL'` _(literal)_
    - :168 `toContainText` expected `"signer is Bob's identity key: PASS"` _(literal)_
    - :169 `toContainText` expected `"Alice's initial AES-GCM message opened: PASS"` _(literal)_
- `reaches both reduced-ratchet negative-claim outcomes` — e2e/claims.spec.ts:172
    - :175 `toContainText` expected `'HEALED'` _(literal)_
    - :176 `toContainText` expected `'STILL READ'` _(literal)_
    - :177 `toContainText` expected `'DID NOT HEAL'` _(literal)_
    - :186 `toHaveLength` expected `4` _(literal)_
    - :187 `toBe` expected `4` _(literal)_
    - :188 `toBe` expected `compromised.slice(0, 8)` _(expression)_
    - :191 `toHaveCount` expected `0` _(literal)_
    - :193 `toContainText` expected `'NO RECOVERY — OBSERVER STILL READS EACH ROOT'` _(literal)_
    - :194 `toBeVisible` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `e2e/verdict-mutations.json` (12323 bytes)
- `mutation-evidence-challenge.json` (1893 bytes)
- `scripts/challenge-mutations.mjs` (1479 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 26720 bytes):

```markdown
## What It Is

PQXDH Wire is an interactive, browser-only walkthrough of Signal's PQXDH Revision 3 key agreement. It runs four X25519 agreements, strict Ed25519 prekey signatures, ML-KEM-1024, HKDF-SHA-512, and AES-256-GCM with real cryptographic implementations. Alice and Bob derive the session key in separate modules and compare all 32 bytes.

The lab teaches one boundary: adding an independent post-quantum KEM secret to the X3DH transcript prevents a modeled future curve break from recovering the initial session key. The curve and lattice breaks are explicitly modeled by handing private values to an adversary module; no quantum algorithm runs in the browser.

This is not production cryptography. It uses Ed25519 instead of XEdDSA and standardized FIPS 203 ML-KEM-1024 instead of Revision 3's example CRYSTALS-KYBER-1024. Kyber round 3 and ML-KEM are not wire-compatible. The classroom HKDF label uses the five-byte application component `PQXDH`. Revision 3 §2.1 requires at least eight ASCII bytes for that component. Reset best-effort overwrites the live handshake's retained secret arrays and removes rendered key text, but JavaScript cannot guarantee secure erasure; reload discards the page context.
```

Full README: https://github.com/systemslibrarian/crypto-lab-pqxdh-wire/blob/HEAD/README.md

---

## Agreeing in Public

- **slug**: `crypto-lab-agreeing-in-public`
- **repo**: https://github.com/systemslibrarian/crypto-lab-agreeing-in-public
- **live**: https://systemslibrarian.github.io/crypto-lab-agreeing-in-public/
- **commit_sha**: `e911e1e7e52ab8f6615d6077c9133ba607f0e038` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE  ·  **level**: beginner  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: verification

**Name (H1)**: Agreeing in Public  — _read from src/main.ts_

**Subtitle**: X25519 · RFC 7748 · key agreement  — _read from src/main.ts_

**Description**: Runs one real X25519 exchange and shows the two sides landing on the identical 32 bytes, beside  — _read from src/main.ts_

**Why it matters**: Almost every secure connection starts with two strangers needing the same key and having no  — _read from src/main.ts_

**Card copy**: The paint-mixing picture, then one real X25519 exchange with both sides&rsquo; secrets compared byte for byte — and a stranger who answers in Bob&rsquo;s place while every check on the page still passes. No modulus, no exponent.

**Chips**: X25519 · RFC 7748 · Key Agreement · No Authentication

**Implements**: X25519 `src/x25519/agree.ts:64`

**Attacks shown**: Man-in-the-middle `src/main.ts:145`

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `src/exchange/impostor.ts:20`, EC point arithmetic `src/x25519/vectors.ts:11`

**References**: Diffie-Hellman, ECDH, Ed25519, PQXDH, Pairing, TLS 1.3, X3DH

**Standards body**: IETF

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/11745853_14` — first seen README.md:215 (2×)
- `10.1007/3-540-39799-X_31` — first seen README.md:218 (2×)
- `10.1007/978-3-540-45146-4_24` — first seen README.md:220 (2×)
- `10.1007/BF00124891` — first seen README.md:219 (2×)
- `10.1109/CSF.2019.00013` — first seen README.md:221 (2×)
- `10.1109/TIT.1976.1055638` — first seen README.md:217 (2×)
- `10.17487/RFC7748` — first seen README.md:216 (2×)
- `CRYPTO ’85` — first seen README.md:218 (2×)
- `CRYPTO 2003` — first seen README.md:220 (2×)
- `doi.org/10.1007/11745853_14` — first seen README.md:215 (2×)
- `doi.org/10.1007/3-540-39799-X_31` — first seen README.md:218 (2×)
- `doi.org/10.1007/978-3-540-45146-4_24` — first seen README.md:220 (2×)
- `doi.org/10.1007/BF00124891` — first seen README.md:219 (2×)
- `doi.org/10.1109/CSF.2019.00013` — first seen README.md:221 (2×)
- `doi.org/10.1109/TIT.1976.1055638` — first seen README.md:217 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:216 (2×)
- `RFC 7748` — first seen README.md:3 (37×)
- `RFC 8446` — first seen README.md:133 (1×)
- `rfc7748` — first seen README.md:13 (1×)
- `rfc8446` — first seen README.md:133 (1×)

**README — What Can Go Wrong**:

```text
- **Mistaking agreement for authentication.** This is the big one, and it is why panel 4 exists.
  Alice's secret matches the secret held by whoever sent the value she received. Nothing in X25519
  says who that was, and there is no error code when it is not who she expected.
- **Trusting the analogy too far.** Equal-parts paint mixing has the commutativity the story needs
  and none of the one-wayness. A watcher *can* unmix it; the panel says so and a unit test proves
  it. It is labelled an analogy, and panel 2 is the real thing on purpose.
- **Reading the size of the guessing space as the strength of the cipher.** The space of distinct
  private values is 76 digits long; the figure usually quoted for X25519's strength is lower,
  because the best known attacks do better than trying every value. Neither number is on the main
  path, and the expert disclosure says why.
- **A public value of low order.** RFC 7748 §6.1 notes that both parties may check whether the
  resulting value is all-zero and abort. The lab performs that check and reports it;
  `@noble/curves` additionally refuses such a value before an all-zero result could be returned,
  which `src/x25519/agree.test.ts` measures rather than assumes.
- **Reusing a private value forever.** Nothing here rotates anything. Forward secrecy comes from
  generating a fresh pair per session, which is what "ephemeral" means in ECDHE; this lab
  generates a fresh pair per press and says nothing stronger.
- **Reading the shared secret as a key.** In practice it is run through a KDF before anything uses
  it. That step is out of scope here and is not performed.
```

**Claims tested** (e2e/claims.spec.ts, 21 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:51
    - :51 `toHaveAttribute` expected `'open', ''` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:56
    - :56 `expect` expected _no expected value_ _(none)_
- `the shared secret is what X25519 independently says it should be` — e2e/claims.spec.ts:59
    - :63 `toMatch` expected `HEX` _(expression)_
    - :64 `toMatch` expected `HEX` _(expression)_
    - :69 `toHaveAttribute` expected `'data-value', derived` _(expression)_
    - :70 `toContainText` expected `derived.slice(0, 16)` _(expression)_
- `the two sides are two computations, not one value printed twice` — e2e/claims.spec.ts:73
    - :84 `toBe` expected `bobSide` _(expression)_
    - :85 `toBe` expected `aliceSide` _(expression)_
    - :86 `toBe` expected `bobSide` _(expression)_
    - :90 `toBe` expected `alicePublic` _(expression)_
    - :91 `toBe` expected `bobPublic` _(expression)_
- `the private values are never among the values the transcript shows as sent` — e2e/claims.spec.ts:94
    - :106 `toHaveLength` expected `3` _(literal)_
    - :107 `expect` expected _no expected value_ _(none)_
    - :108 `expect` expected _no expected value_ _(none)_
    - :112 `expect` expected _no expected value_ _(none)_
- `a private value is on screen only after the leak disclosure is opened` — e2e/claims.spec.ts:115
    - :120 `toBeVisible` expected _no expected value_ _(none)_
    - :121 `toBeHidden` expected _no expected value_ _(none)_
    - :122 `toBeHidden` expected _no expected value_ _(none)_
    - :125 `toBeVisible` expected _no expected value_ _(none)_
    - :127 `toHaveLength` expected `2` _(literal)_
    - :128 `toMatch` expected `HEX` _(expression)_
- `the transcript separates what was already public from what was sent` — e2e/claims.spec.ts:131
    - :134 `expect` expected _no expected value_ _(none)_
    - :135 `expect` expected _no expected value_ _(none)_
    - :138 `toHaveCount` expected `1` _(literal)_
    - :139 `toHaveCount` expected `2` _(literal)_
- `Bob's private value does not recover through this panel, which guesses Alice's` — e2e/claims.spec.ts:142
    - :152 `toHaveText` expected _no expected value_ _(none)_
    - :155 `toContainText` expected `'Alice'` _(literal)_
    - :160 `toHaveText` expected _no expected value_ _(none)_
- `a candidate X25519 treats as identical also recovers, and the page does not claim otherwise` — e2e/claims.spec.ts:165
    - :176 `toBe` expected `alicePrivate` _(expression)_
    - :180 `toHaveText` expected _no expected value_ _(none)_
    - :184 `expect` expected _no expected value_ _(none)_
    - :185 `expect` expected _no expected value_ _(none)_
- `a fresh exchange restarts the per-exchange guess count` — e2e/claims.spec.ts:188
    - :194 `toHaveAttribute` expected `'data-value', '2'` _(expression)_
- `the analogy says what it does not show, rather than claiming secrecy` — e2e/claims.spec.ts:208
    - :213 `toContainText` expected `'does not'` _(literal)_
    - :214 `toContainText` expected `'can be undone'` _(literal)_
    - :216 `toContainText` expected `'could unmix these'` _(literal)_
    - :217 `toContainText` expected `'cannot stir'` _(literal)_
- `the guessing space the prose names matches the length the input accepts` — e2e/claims.spec.ts:220
    - :225 `expect` expected _no expected value_ _(none)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :227 `toHaveAttribute` expected `'maxlength', '64'` _(expression)_
    - :229 `toHaveValue` expected `HEX` _(expression)_
    - :236 `expect` expected _no expected value_ _(none)_
- `a fresh exchange retires an attempt made against the previous secret` — e2e/claims.spec.ts:239
    - :243 `toHaveCount` expected `1` _(literal)_
    - :248 `toBe` expected `before` _(expression)_
    - :252 `toHaveCount` expected `0` _(literal)_
    - :253 `toContainText` expected `'retired'` _(literal)_
- `re-entering the same candidate does not retire a standing attempt` — e2e/claims.spec.ts:256
    - :262 `toHaveCount` expected `1` _(literal)_
    - :266 `toHaveCount` expected `1` _(literal)_
    - :267 `toHaveCount` expected `0` _(literal)_
- `each refusal names its actual cause` — e2e/claims.spec.ts:270
    - :274 `toContainText` expected `'not 32 bytes'` _(literal)_
    - :278 `toContainText` expected `'not hex'` _(literal)_
- `the arrival state renders no outcome it has not computed` — e2e/claims.spec.ts:281
    - :285 `toBeHidden` expected _no expected value_ _(none)_
    - :286 `toBeHidden` expected _no expected value_ _(none)_
    - :287 `toHaveCount` expected `0` _(literal)_
    - :288 `toHaveCount` expected `0` _(literal)_
    - :289 `toHaveCount` expected `0` _(literal)_
    - :290 `toHaveCount` expected `0` _(literal)_
- `the analogy numbers its steps for the reader` — e2e/claims.spec.ts:293
    - :297 `toHaveText` expected `'Step 1 of 4'` _(literal)_
    - :299 `toHaveText` expected `'Step 2 of 4'` _(literal)_
- `the page says it is an analogy before it shows the picture` — e2e/claims.spec.ts:302
    - :306 `toContainText` expected `'analogy'` _(literal)_
    - :307 `toContainText` expected `'not the mechanism'` _(literal)_
- `identity-status: every check passes in the substituted exchange and the limit is on screen` — e2e/claims.spec.ts:320
    - :325 `toBeVisible` expected _no expected value_ _(none)_
    - :331 `toHaveLength` expected `4` _(literal)_
    - :332 `toBe` expected `true` _(expression)_
    - :334 `toBe` expected `0` _(literal)_
    - :350 `toBeVisible` expected _no expected value_ _(none)_
    - :357 `expect` expected _no expected value_ _(none)_
- `the substituted exchange really was run against a substituted value` — e2e/claims.spec.ts:362
    - :367 `toBeVisible` expected _no expected value_ _(none)_
    - :369 `toMatch` expected `HEX` _(expression)_
    - :374 `toHaveLength` expected `2` _(literal)_
    - :375 `toBe` expected `sides[1].trim()` _(expression)_
    - :376 `toBe` expected `true` _(expression)_
    - :378 `toContainText` expected _no expected value_ _(none)_

**Mutation records** (1 file(s)):

- `e2e/verdict-mutations.json` (11339 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18240 bytes):

```markdown
**X25519 · RFC 7748 · key agreement.** Two strangers who have never met end up holding the same
32 bytes, while an observer who saw every message sent holds nothing.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-agreeing-in-public/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-agreeing-in-public/blob/HEAD/README.md

---

## Log Forge

- **slug**: `crypto-lab-log-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-log-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-log-forge/
- **commit_sha**: `275dac152128367f26ec3982b0bf9399a22cccbc` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #83c9f4
- **MISSING FIELDS**: verification

**Name (H1)**: '+escape(title)+'  — _read from src/ui/ui.ts_

**Subtitle**: '+escape(subtitle)+'  — _read from src/ui/ui.ts_

**Description**: '+escape(intro)+'  — _read from src/ui/ui.ts_

**Why it matters**: '+escape(why)+'  — _read from src/ui/ui.ts_

**Card copy**: Recover discrete logarithms with generic, smooth-order, index-calculus and Cheon q-1 methods across finite fields and a toy curve, including a validated static Diffie-Hellman oracle.

**Chips**: BSGS · Pollard Rho / Kangaroo · Pohlig–Hellman · Index Calculus · Cheon q-1

**Implements**: Baby-step giant-step `src/dlog/aux/cheon.ts:10`, Cheon attack `src/dlog/aux/cheon.ts:19`, EC point arithmetic `src/group/ec.ts:4`, Index calculus `src/dlog/index/calculus.ts:4`, Miller–Rabin `src/data/orders.ts:17`, Pohlig–Hellman `src/dlog/pohlig.ts:3`, Pollard kangaroo `src/dlog/generic/kangaroo.ts:3`, Pollard rho (discrete log) `src/dlog/generic/rho.ts:3`

**Attacks shown**: Brute force `src/main.ts:3`, Discrete log `src/main.ts:3`, Key recovery `src/ui/static.ts:41`

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `src/dlog/generic/rho.ts:2`

**References**: CKKS, Diffie-Hellman, ElGamal, Floyd cycle finding, HKDF, OPRF, P-256, P-384, Privacy Pass, SHA-384, Shor's algorithm, TLS 1.3, X25519, ristretto255, secp256k1

**Standards body**: _none_

**Implementation**: local generic group solvers / finite-field and toy-curve arithmetic

**Spec citations, exactly as written**:

- `10.1007/11761679_1` — first seen README.md:148 (2×)
- `10.1007/3-540-69053-0_18` — first seen README.md:145 (2×)
- `10.1090/s0025-5718-1978-0491431-9` — first seen README.md:143 (2×)
- `10.1109/tit.1978.1055817` — first seen README.md:144 (2×)
- `10.1137/0406010` — first seen README.md:146 (2×)
- `10.1145/2810103.2813707` — first seen README.md:147 (2×)
- `10.17487/RFC5869` — first seen README.md:149 (2×)
- `10.17487/RFC9846` — first seen README.md:150 (2×)
- `doi.org/10.1007/11761679_1` — first seen README.md:148 (2×)
- `doi.org/10.1007/3-540-69053-0_18` — first seen README.md:145 (2×)
- `doi.org/10.1090/S0025-5718-1978-0491431-9` — first seen README.md:68 (4×)
- `doi.org/10.1109/TIT.1978.1055817` — first seen README.md:68 (5×)
- `doi.org/10.1137/0406010` — first seen README.md:146 (2×)
- `doi.org/10.1145/2810103.2813707` — first seen README.md:147 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:149 (2×)
- `doi.org/10.17487/RFC9846` — first seen README.md:150 (2×)
- `ePrint 2026/3020` — first seen README.md:70 (2×)
- `ePrint 2026/3145` — first seen README.md:70 (2×)
- `eprint.iacr.org/2026/3145` — first seen README.md:70 (2×)
- `EUROCRYPT ’97` — first seen README.md:145 (2×)
- `EUROCRYPT 2006` — first seen README.md:68 (4×)
- `eurocrypt2006` — first seen README.md:68 (2×)
- `NIST SP 800-57` — first seen README.md:68 (4×)
- `RFC 5869` — first seen README.md:149 (2×)
- `RFC 7748` — first seen src/data/orders.ts:11 (2×)
- `RFC 8446` — first seen README.md:131 (2×)
- `RFC 9497` — first seen README.md:68 (6×)
- `RFC 9846` — first seen README.md:123 (6×)
- `rfc7748` — first seen src/ui/static.ts:41 (1×)
- `rfc9497` — first seen README.md:68 (3×)
- `rfc9846` — first seen README.md:132 (2×)

**README — What Can Go Wrong**:

```text
- Generic BSGS/rho search the square root of the **order being searched**. The largest-prime-factor statement applies after Pohlig–Hellman decomposition; it is not a universal cost for an unsplit solver.
- A 128-bit modulus with smooth order can give up its exponent. The fixture carries a Lucas certificate using the complete factorization of p−1.
- Rho restarts on degenerate congruences. Non-invertible coefficients are gcd-reduced, and candidate exponents are checked.
- A partial CRT result is a congruence, not a full logarithm. Large digits are explicitly skipped.
- General index calculus is restricted to safe-prime fixtures below 2^64. Rank deficiency never yields an arbitrary answer. Subgroup logs lift through a full generator, then divide by the cofactor.
- A fair toy race can have several winners, including brute force on a tiny prime-order curve. The brief's exclusive-winner rule is replaced with disclosed equal budgets and actual outcomes; caps are not tuned to manufacture a result.
- Failed or capped attacks establish no security claim. Stopped runs do not report an invented memory count: it is marked “not captured.” Successful memory counts are group/table records, excluding traces and arithmetic temporaries.
- The static-DH exhibit implements only Cheon’s q−1 construction. It shows q+1 divisors but never attacks them. Its square-root speed-ups count search steps; each Cheon step is an exponentiation, so the group-operation saving is smaller.
- BigInt is variable-time. Browser measurements are not attack-cost forecasts. Input changes retire results; cancellation terminates a fresh worker. A bounded main-thread fallback is explicitly disclosed if workers cannot be created.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:6
    - :6 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:7
    - :7 `toBe` expected `s.h` _(expression)_
- `race solutions independently exponentiate and retire only changed input` — e2e/claims.spec.ts:8
- `PH residues CRT to the independently verified 128-bit solution` — e2e/claims.spec.ts:9
- `safe-prime PH reports a partial congruence instead of a full solution` — e2e/claims.spec.ts:10
- `rho recovers a prime-order subgroup exponent and shows measured walk` — e2e/claims.spec.ts:11
- `index relations and reusable individual logs independently recompute` — e2e/claims.spec.ts:12
- `prime order negative claim survives a verified index-calculus solution` — e2e/claims.spec.ts:13
- `measured ladder points retain the run counts and square-root scale` — e2e/claims.spec.ts:14
- `membership refusal and outside-interval search never claim a log` — e2e/claims.spec.ts:15
- `forged curve answers independently add back and disclose equal budgets` — e2e/claims.spec.ts:17
- `static Cheon chain, tables, race and negative claim independently verify` — e2e/claims.spec.ts:18
- `real-group divisor rows recompute their displayed q minus one choice` — e2e/claims.spec.ts:19
- `static oracle results retire only when d really changes` — e2e/claims.spec.ts:20
- `static oracle refuses non-divisor d before making queries` — e2e/claims.spec.ts:21
- `raw static-DH oracle scope distinguishes the fixture from TLS` — e2e/claims.spec.ts:23
    - :25 `toContainText` expected `'TLS key reuse alone does not expose this raw-answer oracle'` _(literal)_
    - :26 `toContainText` expected `'fixed teaching key'` _(literal)_
    - :27 `toHaveAttribute` expected `'href',/rfc9846#section-7.1/` _(expression)_
- `the key-length table identifies the quantity each column measures` — e2e/claims.spec.ts:30
    - :34 `toHaveText` expected `[` _(expression)_
    - :40 `toEqual` expected `[` _(expression)_

**Mutation records** (6 file(s)):

- `mutation-evidence-challenge.json` (11640 bytes)
- `scripts/challenge-mutations.mjs` (8061 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)
- `scripts/mutation-report.mjs` (3664 bytes)
- `scripts/mutations.json` (3125 bytes)
- `scripts/mutations.mjs` (2232 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20396 bytes):

```markdown
Discrete logarithms · generic algorithms · Pohlig–Hellman · index calculus
```

Full README: https://github.com/systemslibrarian/crypto-lab-log-forge/blob/HEAD/README.md

---

## AKE Ladder

- **slug**: `crypto-lab-ake-ladder`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ake-ladder
- **live**: https://systemslibrarian.github.io/crypto-lab-ake-ladder/
- **commit_sha**: `2112d488fb8badbae19f1c725787eb067696ce21` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #f5a66f
- **MISSING FIELDS**: verification

**Name (H1)**: AKE Ladder  — _read from index.html_

**Subtitle**: Authenticated key exchange · Boneh–Shoup ch. 21  — _read from index.html_

**Description**: Build authenticated key exchange and remove fields to see how replay, key exposure, and partner confusion arise.  — _read from index.html_

**Why it matters**: A shared key alone does not tell each party who holds it. Protocol fields bind the key to identities and a fresh session.  — _read from index.html_

**Card copy**: Walk Boneh-Shoup's authenticated key exchange: remove one protection at a time and watch a scripted attack land on real transcripts, then compare both parties' actual session-key fingerprints.

**Chips**: ristretto255 · Ed25519 · HKDF-SHA-256 · AES-GCM

**Implements**: AES `src/crypto.ts:13`, AES-CTR `src/pke/eeg-ctr.ts:14`, AES-GCM `src/crypto.ts:13`, Diffie-Hellman `src/ake/ake5.ts:13`, Ed25519 `src/ake/ake1.ts:2`, HKDF `src/crypto.ts:6`, ristretto255 `src/ake/ake1.ts:1`, SHA-256 `src/crypto.ts:8`

**Attacks shown**: Chosen-ciphertext attack `README.md:9`, Ciphertext malleability `src/ui/acts.ts:21`, Man-in-the-middle `src/ui/acts.ts:21`

**References**: HPKE, Kerberos, OPAQUE, RSA, Schnorr, X3DH

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-61042-1_43` — first seen README.md:118 (2×)
- `10.1007/978-3-540-45146-4_24` — first seen README.md:120 (2×)
- `10.1007/bf00124891` — first seen README.md:117 (2×)
- `10.1145/501978.501981` — first seen README.md:119 (2×)
- `10.17487/RFC5869` — first seen README.md:123 (2×)
- `10.17487/RFC8032` — first seen README.md:122 (2×)
- `10.17487/RFC9496` — first seen README.md:121 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:124 (2×)
- `CRYPTO 2003` — first seen README.md:120 (2×)
- `doi.org/10.1007/3-540-61042-1_43` — first seen README.md:118 (2×)
- `doi.org/10.1007/978-3-540-45146-4_24` — first seen README.md:120 (2×)
- `doi.org/10.1007/bf00124891` — first seen README.md:117 (2×)
- `doi.org/10.1145/501978.501981` — first seen README.md:119 (3×)
- `doi.org/10.17487/RFC5869` — first seen README.md:123 (2×)
- `doi.org/10.17487/RFC8032` — first seen README.md:122 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:121 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:124 (2×)
- `NIST SP 800-38A` — first seen README.md:104 (1×)
- `NIST SP 800-38D` — first seen README.md:124 (2×)
- `RFC 5869` — first seen README.md:90 (5×)
- `RFC 8032` — first seen README.md:89 (5×)
- `RFC 9496` — first seen README.md:88 (5×)
- `rfc5869` — first seen README.md:90 (2×)
- `rfc8032` — first seen README.md:89 (2×)
- `rfc9496` — first seen README.md:88 (2×)
- `SP 800-38A` — first seen README.md:104 (1×)

**README — What Can Go Wrong**:

```text
AKE1 authenticates its session but does not provide forward secrecy: a later leak of P’s decryption scalar reveals a recorded session key and the recorded application message. Omitting individual fields can instead expose the key, replay it, or cause identity misbinding.
```

**Claims tested** (e2e/claims.spec.ts, 12 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:6
    - :6 `toMatch` expected `/^(?:Abort|Experiment failed|Error|Attack failed)/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:8
    - :8 `toBe` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:9
    - :9 `toBe` expected `fingerprint(e[side].key)` _(expression)_
- `honest binding fingerprints derive from selected wire fields` — e2e/claims.spec.ts:11
    - :16 `toBe` expected `'Q'` _(literal)_
    - :17 `toBe` expected `'P'` _(literal)_
    - :18 `toBe` expected `first.q.key` _(expression)_
    - :19 `expect` expected _no expected value_ _(none)_
    - :21 `toEqual` expected `[` _(expression)_
    - :25 `toContainText` expected `'selected wire fields'` _(literal)_
    - :31 `toBe` expected `true` _(expression)_
    - :32 `expect` expected _no expected value_ _(none)_
    - :35 `toBe` expected `first.pWire.r` _(expression)_
    - :36 `toBe` expected `firstBinding` _(expression)_
    - :37 `toContainText` expected `'binding fingerprint '+secondBinding` _(expression)_
    - :41 `expect` expected _no expected value_ _(none)_
    - :42 `toBe` expected `e.record.chosenKey` _(expression)_
    - :43 `toBe` expected `e.qWire.r` _(expression)_
    - :44 `toBe` expected `'R'` _(literal)_
    - :45 `toBe` expected `e.q.key` _(expression)_
    - :46 `toBe` expected `'R'` _(literal)_
    - :47 `toBe` expected `Buffer.from('Q')[0]^Buffer.from('R')[0]` _(expression)_
    - :48 `toMatch` expected `/signature verification failed|decrypted identity|decryption failed|CTR ciphertext/` _(regex)_
- `AKE1 leaked scalar independently decrypts prior application record` — e2e/claims.spec.ts:50
    - :52 `toBe` expected `key` _(expression)_
- `AKE2 signing-key disclosure runs real rejected decryption probes` — e2e/claims.spec.ts:54
    - :56 `toBe` expected `true` _(expression)_
    - :57 `toHaveLength` expected `3` _(literal)_
    - :58 `toBe` expected `false` _(expression)_
    - :59 `toBe` expected `false` _(expression)_
- `ephemeral leak leads honest Q to accept a fresh adversary record` — e2e/claims.spec.ts:61
    - :62 `toBe` expected `true` _(expression)_
- `active fake responder is rejected before c2 is sent` — e2e/claims.spec.ts:64
    - :65 `expect` expected _no expected value_ _(none)_
- `AKE4 fabrication rejects a valid signature replayed onto fresh DH values` — e2e/claims.spec.ts:67
    - :70 `toBe` expected `true` _(expression)_
- `AKE5 real and Q fabricated confirmations independently recompute` — e2e/claims.spec.ts:72
    - :74 `toBe` expected `ake5Keys(e)` _(expression)_
    - :75 `toBe` expected `true` _(expression)_
- `every altered AKE1 definition yields an observed attack and restored AKE1 rejects it` — e2e/claims.spec.ts:78
    - :80 `toMatch` expected `/signature verification failed|decrypted identity|decryption failed|CTR ciphertext/` _(regex)_
    - :81 `toBe` expected `0` _(literal)_
- `a valid AKE1 handshake is exposed after later key compromise` — e2e/claims.spec.ts:83
    - :84 `toBe` expected `'private prior session'` _(literal)_

**Mutation records** (6 file(s)):

- `mutation-evidence-challenge.json` (1911 bytes)
- `scripts/challenge-mutations.mjs` (1454 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)
- `scripts/mutation-report.mjs` (3664 bytes)
- `scripts/mutations.json` (5026 bytes)
- `scripts/mutations.mjs` (3029 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15115 bytes):

```markdown
## What It Is

Implements Boneh–Shoup v0.6 AKE1 over ristretto255, Ed25519, HKDF-SHA-256 and AES-GCM; each of six insecure variations has a scripted attack over real wire operations. Additional acts compute AKE2eg, AKE4eg and AKE5 key agreements and show forward-secrecy, identity-protection and honest-Q deniability intuitions. Not production crypto — a teaching demo. All material is generated in memory; this static site has no account, backend or key storage.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ake-ladder/blob/HEAD/README.md

---

## Clock Arithmetic

- **slug**: `crypto-lab-clock-arithmetic`
- **repo**: https://github.com/systemslibrarian/crypto-lab-clock-arithmetic
- **live**: https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/
- **commit_sha**: `0b8dfc6eed988b5b923a48f0673fc47c2fa2faa5` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #7bd389
- **MISSING FIELDS**: why_it_matters, verification

**Name (H1)**: Clock Arithmetic  — _read from index.html_

**Subtitle**: ℤₙ · Extended Euclid · Euler φ · Cyclic Groups · CRT · Montgomery REDC  — _read from index.html_

**Description**: Work through the arithmetic underneath RSA and Diffie–Hellman — inverses, φ, cycles, generators, the Chinese remainder theorem and repeated modular multiplication — and watch each one fail when its precondition does.  — _read from index.html_

**Why it matters**: _MISSING_

**Card copy**: Step through exact BigInt arithmetic under RSA and finite-field Diffie–Hellman: inverses, Euler φ, orders, generators, subgroups and generalized CRT. Then encode, multiply and square through Montgomery REDC while exposing cancellation, radix shifts, final subtraction and bounded fixed-work timings.

**Chips**: Modular Arithmetic · Extended Euclid · Euler φ · CRT · Montgomery REDC

**Implements**: Diffie-Hellman `src/nt/toyDh.ts:26`, Montgomery multiplication `src/nt/montgomery.ts:96`

**Attacks shown**: _none derived_

**References**: AES, Baby-step giant-step, EC point arithmetic, ElGamal, Jacobi symbol, Miller–Rabin, Montgomery ladder, Pohlig–Hellman, RSA

**Standards body**: IETF

**Implementation**: hand-rolled exact BigInt arithmetic, including power-of-two Montgomery REDC

**Spec citations, exactly as written**:

- `10.1007/3-540-45353-9_15` — first seen README.md:76 (2×)
- `10.1007/978-3-642-04101-3` — first seen README.md:73 (2×)
- `10.1007/bfb0052240` — first seen README.md:75 (2×)
- `10.1090/S0025-5718-1985-0777282-X` — first seen README.md:72 (2×)
- `10.1109/tit.1978.1055817` — first seen README.md:74 (2×)
- `10.17487/RFC7919` — first seen README.md:77 (2×)
- `CRYPTO 1997` — first seen README.md:75 (2×)
- `doi.org/10.1007/3-540-45353-9_15` — first seen README.md:76 (2×)
- `doi.org/10.1007/978-3-642-04101-3` — first seen README.md:73 (2×)
- `doi.org/10.1007/bfb0052240` — first seen README.md:75 (2×)
- `doi.org/10.1090/S0025-5718-1985-0777282-X` — first seen README.md:33 (3×)
- `doi.org/10.1109/tit.1978.1055817` — first seen README.md:74 (2×)
- `doi.org/10.17487/RFC7919` — first seen README.md:77 (2×)
- `RFC 7919` — first seen README.md:13 (6×)
- `rfc7919` — first seen README.md:13 (4×)

**README — What Can Go Wrong**:

```text
An inverse requires gcd one. Euler requires a unit. A whole-group generator must pass the check for every prime dividing the group order. A proper prime-order subgroup is useful, while an order-two DH base is too small. Generalized CRT requires the gcd to divide each difference. The power-of-two Montgomery specialization requires odd N, R > N and the inverse-derived constant N′; the unreduced REDC candidate may still require one final subtraction. Correct mathematical refusals are informational; route disagreements and the deliberately tiny DH space are alarms.

The negative fixture uses a = 22 modulo 23: Euler, Fermat, divisibility of the order and return to one all pass, while only two shared secrets are possible. Passing a theorem’s precondition does not establish a useful cryptographic group size.
```

**Claims tested** (e2e/claims.spec.ts, 29 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:18
    - :18 `toContainText` expected `'Computed'` _(literal)_
- `Arrival preserves every prediction until the learner computes or reveals` — e2e/claims.spec.ts:33
    - :48 `expect` expected _no expected value_ _(none)_
    - :49 `expect` expected _no expected value_ _(none)_
    - :51 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :53 `toBeVisible` expected _no expected value_ _(none)_
    - :54 `toContainText` expected `answers[n - 1]` _(expression)_
    - :55 `expect` expected _no expected value_ _(none)_
    - :62 `toHaveText` expected `String(phi(36))` _(expression)_
- `Wrap reductions and every printed multiplication row own their permutation claim` — e2e/claims.spec.ts:65
    - :72 `toContainText` expected `'${a} mod ${n} = ${mod(a, n)}'` _(expression)_
    - :79 `toHaveLength` expected `n` _(expression)_
    - :84 `toEqual` expected `all.map((b) => mod(a * b, n))` _(expression)_
    - :86 `toBe` expected `permutation ? 'permutation · inverse exists' : 'repeats · no inverse'` _(expression)_
- `Bézout every printed row and reduced inverse independently checked` — e2e/claims.spec.ts:90
    - :105 `expect` expected _no expected value_ _(none)_
    - :108 `toBe` expected `r` _(expression)_
    - :109 `toBe` expected `r` _(expression)_
    - :115 `toBe` expected `true` _(expression)_
    - :116 `toBe` expected `1n` _(expression)_
    - :117 `toContainText` expected _no expected value_ _(none)_
    - :121 `toHaveAttribute` expected `'data-verdict', 'info'` _(expression)_
    - :122 `toHaveClass` expected `'verdict-info'` _(literal)_
    - :123 `toContainText` expected _no expected value_ _(none)_
    - :126 `toContainText` expected `'Use this inverse'` _(literal)_
- `Phi drawn units match count and independent formula` — e2e/claims.spec.ts:131
    - :138 `toEqual` expected `expected.map(String)` _(expression)_
    - :139 `toHaveText` expected `String(expected.length)` _(expression)_
    - :140 `toHaveText` expected `String(expected.length)` _(expression)_
- `Generators, subgroups and toy DH search spaces rederive from multiplication` — e2e/claims.spec.ts:145
    - :156 `toHaveLength` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :164 `toHaveText` expected `String(phi(p - 1))` _(expression)_
    - :165 `toBe` expected `phi(p - 1)` _(expression)_
    - :171 `toHaveLength` expected `p - 1` _(expression)_
    - :173 `toBe` expected _no expected value_ _(none)_
    - :183 `toEqual` expected `primes` _(expression)_
    - :186 `toBe` expected `expected` _(expression)_
    - :187 `toBe` expected `expected !== 1 ? 'yes' : 'no'` _(expression)_
    - :190 `toHaveClass` expected `'verdict-info'` _(literal)_
    - :191 `toHaveAttribute` expected `'data-verdict', 'info'` _(expression)_
    - :192 `toBe` expected _no expected value_ _(none)_
    - :196 `toContainText` expected `'not a flaw'` _(literal)_
    - :197 `toContainText` expected `'alarm below'` _(literal)_
    - :198 `toContainText` expected `'not a flaw'` _(literal)_
    - :203 `toHaveCount` expected `divisors.length` _(expression)_
    - :208 `expect` expected _no expected value_ _(none)_
    - :212 `toBe` expected `divisors[i]` _(expression)_
    - :213 `toHaveLength` expected `d` _(expression)_
    - :214 `toBe` expected `0` _(literal)_
    - :215 `toEqual` expected _no expected value_ _(none)_
    - :218 `toHaveAttribute` expected `'data-size', String(d)` _(expression)_
    - :219 `toHaveAttribute` expected `'data-order', String(d)` _(expression)_
    - :221 `toHaveText` expected `String(members.length)` _(expression)_
    - :225 `toBe` expected `power(g, a * b, p)` _(expression)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :227 `toHaveText` expected `String(members.indexOf(secret) + 1)` _(expression)_
    - :229 `toHaveClass` expected `'verdict-' + kind` _(expression)_
    - :230 `toHaveAttribute` expected `'data-verdict', kind` _(expression)_
    - :242 `toBe` expected `mod(a, n)` _(expression)_
    - :243 `expect` expected _no expected value_ _(none)_
    - :244 `expect` expected _no expected value_ _(none)_
    - :245 `toHaveText` expected `String(lcm)` _(expression)_
    - :246 `toHaveAttribute` expected `'data-verdict', 'ok'` _(expression)_
    - :247 `toHaveClass` expected `'verdict-ok'` _(literal)_
    - :251 `expect` expected _no expected value_ _(none)_
    - :253 `toEqual` expected `[base, inv, n]` _(expression)_
    - :254 `expect` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `toBe` expected `1` _(literal)_
    - :257 `toBe` expected `1` _(literal)_
- `CRT substitutes printed solution and uses lcm for shared factors` — e2e/claims.spec.ts:263
    - :269 `expect` expected _no expected value_ _(none)_
- `CRT deduplicates identical congruences with an informational note and solution` — e2e/claims.spec.ts:272
    - :281 `toHaveText` expected `'1'` _(literal)_
    - :283 `toHaveAttribute` expected `'data-verdict', 'info'` _(expression)_
    - :284 `toHaveClass` expected `'verdict-info'` _(literal)_
    - :285 `toContainText` expected `'1 repeated congruence(s) deduplicated'` _(literal)_
- `CRT refuses modulus n = 1` — e2e/claims.spec.ts:287
    - :291 `toContainText` expected `'nothing wraps'` _(literal)_
    - :292 `expect` expected _no expected value_ _(none)_
- `Euler negative claim all five checks pass while the cycle has only two elements` — e2e/claims.spec.ts:295
    - :304 `toHaveText` expected `String(walk(22, 23).order)` _(expression)_
    - :305 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :306 `toHaveClass` expected `'verdict-alarm'` _(literal)_
    - :307 `toBeVisible` expected _no expected value_ _(none)_
    - :308 `toContainText` expected _no expected value_ _(none)_
    - :311 `toContainText` expected _no expected value_ _(none)_
    - :314 `toContainText` expected _no expected value_ _(none)_
- `Euler composite case uses phi rather than n minus one` — e2e/claims.spec.ts:320
- `Break the precondition shows the nonunit walk and independently computed Euler failure` — e2e/claims.spec.ts:326
    - :333 `expect` expected _no expected value_ _(none)_
    - :334 `toContainText` expected `'2 → 4 → 8 → 6 → 2'` _(literal)_
    - :335 `toContainText` expected _no expected value_ _(none)_
- `Clock directed edges match the walk; nonreturning cycles have no edge into 1` — e2e/claims.spec.ts:339
    - :357 `toHaveCount` expected `vertices.length - 1` _(expression)_
    - :358 `toHaveAttribute` expected `'data-closed', String(w.order !== null)` _(expression)_
    - :360 `toHaveAttribute` expected `'data-from', String(vertices[i])` _(expression)_
    - :361 `toHaveAttribute` expected `'data-to', String(vertices[i + 1])` _(expression)_
    - :362 `toHaveAttribute` expected `'marker-end', /url\(#arrow-act4\)/` _(expression)_
    - :363 `toHaveAttribute` expected `'d', / A /` _(expression)_
    - :366 `toHaveCount` expected `0` _(literal)_
    - :367 `toHaveCount` expected `1` _(literal)_
    - :368 `toHaveAttribute` expected `'stroke-dasharray', '5 4'` _(expression)_
    - :369 `toHaveText` expected `'cycle'` _(literal)_
    - :370 `toHaveCount` expected `0` _(literal)_
    - :372 `toHaveAttribute` expected `'stroke-width', '4'` _(expression)_
    - :386 `expect` expected _no expected value_ _(none)_
- `No inverse ${name} is a neutral fact` — e2e/claims.spec.ts:396
    - :401 `toHaveAttribute` expected `'data-verdict', 'info'` _(expression)_
    - :402 `toHaveClass` expected `'verdict-info'` _(literal)_
    - :403 `toContainText` expected _no expected value_ _(none)_
    - :406 `toHaveCount` expected `0` _(literal)_
    - :407 `toContainText` expected `'Use this inverse'` _(literal)_
- `Refuses ${name}` — e2e/claims.spec.ts:417
    - :421 `toContainText` expected `msg` _(expression)_
    - :422 `expect` expected _no expected value_ _(none)_
- `Phi above million labels its single route` — e2e/claims.spec.ts:424
    - :430 `toHaveAttribute` expected `'data-verdict', 'info'` _(expression)_
    - :431 `toHaveClass` expected `'verdict-info'` _(literal)_
    - :432 `toContainText` expected `'φ(1000001) = ${phi(1000001)}; single route (factorisation)'` _(expression)_
    - :433 `toHaveCount` expected `0` _(literal)_
- `Composite prime-group input refused and the Z15 counterexample stays reachable` — e2e/claims.spec.ts:435
    - :441 `toContainText` expected `'requires a prime'` _(literal)_
    - :442 `toContainText` expected `'act 4'` _(literal)_
    - :443 `toContainText` expected `'ℤ₁₅* counterexample'` _(literal)_
    - :444 `expect` expected _no expected value_ _(none)_
    - :447 `toBeVisible` expected _no expected value_ _(none)_
    - :449 `toContainText` expected `'${a} → order ${order}'` _(expression)_
    - :450 `toContainText` expected _no expected value_ _(none)_
- `Refuses act5 prime p above 10^4` — e2e/claims.spec.ts:454
    - :458 `toContainText` expected `'exact budget of 10000'` _(literal)_
    - :459 `expect` expected _no expected value_ _(none)_
    - :473 `toBe` expected `0` _(literal)_
    - :474 `toHaveClass` expected `'verdict-info'` _(literal)_
    - :475 `toHaveAttribute` expected `'data-verdict', 'info'` _(expression)_
    - :476 `toContainText` expected _no expected value_ _(none)_
    - :479 `toHaveCount` expected `0` _(literal)_
- `Changing n mid-computation retires it; same values preserve computed results` — e2e/claims.spec.ts:481
    - :488 `expect` expected _no expected value_ _(none)_
    - :495 `toContainText` expected `'Computing'` _(literal)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :500 `toContainText` expected `'retired'` _(literal)_
    - :501 `toHaveValue` expected `'97'` _(literal)_
    - :504 `expect` expected _no expected value_ _(none)_
    - :505 `toContainText` expected `'retired'` _(literal)_
    - :509 `expect` expected _no expected value_ _(none)_
    - :511 `expect` expected _no expected value_ _(none)_
    - :512 `toContainText` expected `'retired'` _(literal)_
- `Point Arithmetic scope link targets the existing EC lab` — e2e/claims.spec.ts:514
    - :517 `toHaveAttribute` expected _no expected value_ _(none)_
- `Hidden probe and keyboard stepper` — e2e/claims.spec.ts:522
    - :526 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :527 `expect` expected _no expected value_ _(none)_
    - :530 `expect` expected _no expected value_ _(none)_
    - :535 `toHaveCount` expected `1` _(literal)_
    - :537 `toHaveCount` expected `2` _(literal)_
    - :540 `toHaveCount` expected `1` _(literal)_
    - :541 `toBeDisabled` expected _no expected value_ _(none)_
    - :545 `toHaveCount` expected `2` _(literal)_
    - :546 `toBeDisabled` expected _no expected value_ _(none)_
- `Montgomery default trace independently checks cancellation and canonical product` — e2e/claims.spec.ts:549
    - :556 `toHaveText` expected `'15'` _(literal)_
    - :557 `toHaveText` expected `'4'` _(literal)_
    - :558 `toHaveText` expected `'11'` _(literal)_
    - :559 `toHaveText` expected `'7'` _(literal)_
    - :560 `toHaveText` expected `'77'` _(literal)_
    - :561 `toHaveText` expected `'13'` _(literal)_
    - :562 `toHaveText` expected `'3'` _(literal)_
    - :563 `toHaveText` expected `'51'` _(literal)_
    - :564 `toHaveText` expected `'0'` _(literal)_
    - :565 `toHaveText` expected `'4'` _(literal)_
    - :566 `toContainText` expected `'4 < 17'` _(literal)_
    - :567 `toHaveText` expected `'4'` _(literal)_
    - :568 `toHaveText` expected `'15'` _(literal)_
    - :569 `toHaveText` expected `'15'` _(literal)_
- `Montgomery critical regression exposes raw candidate and final subtraction` — e2e/claims.spec.ts:572
    - :580 `toHaveText` expected `'9'` _(literal)_
    - :581 `toHaveText` expected `'15'` _(literal)_
    - :582 `toHaveText` expected `'135'` _(literal)_
    - :583 `toHaveText` expected `'9'` _(literal)_
    - :584 `toContainText` expected `'9 ≥ 9'` _(literal)_
    - :585 `toContainText` expected `'9 − 9 = 0'` _(literal)_
    - :586 `toHaveText` expected `'0'` _(literal)_
    - :587 `toHaveText` expected `'0'` _(literal)_
- `Montgomery chain retains product and square until one conversion out` — e2e/claims.spec.ts:590
    - :594 `toEqual` expected `[` _(expression)_
    - :599 `toHaveText` expected `'12'` _(literal)_
    - :600 `toHaveText` expected `'12'` _(literal)_
    - :601 `toHaveAttribute` expected _no expected value_ _(none)_
- `Montgomery fixed work separates setup repeated loops and decode` — e2e/claims.spec.ts:607
    - :611 `toHaveText` expected `'4096'` _(literal)_
    - :613 `toHaveLength` expected `4` _(literal)_
    - :614 `expect` expected _no expected value_ _(none)_
    - :615 `expect` expected _no expected value_ _(none)_
    - :616 `expect` expected _no expected value_ _(none)_
    - :617 `expect` expected _no expected value_ _(none)_
    - :618 `expect` expected _no expected value_ _(none)_
    - :619 `expect` expected _no expected value_ _(none)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :621 `expect` expected _no expected value_ _(none)_
    - :624 `toBe` expected `true` _(expression)_
    - :626 `toHaveAttribute` expected _no expected value_ _(none)_
    - :630 `toContainText` expected _no expected value_ _(none)_
- `Montgomery negative input uses a canonical residue and every check passes` — e2e/claims.spec.ts:635
    - :643 `toHaveText` expected `'14'` _(literal)_
    - :644 `toHaveText` expected `'2'` _(literal)_
    - :645 `toHaveText` expected `'2'` _(literal)_
- `Montgomery composite and zero inputs retain canonical results` — e2e/claims.spec.ts:648
    - :653 `toHaveText` expected `'1'` _(literal)_
    - :657 `toHaveText` expected `'0'` _(literal)_
- `Montgomery rejects ${name}` — e2e/claims.spec.ts:671
    - :676 `toHaveAttribute` expected `'data-verdict', 'info'` _(expression)_
    - :677 `toContainText` expected `message` _(expression)_
    - :678 `toHaveCount` expected `0` _(literal)_
- `invalid spellings retire earlier decimal results, including zero` — e2e/claims.spec.ts:681
    - :690 `expect` expected _no expected value_ _(none)_
    - :691 `toContainText` expected `'retired'` _(literal)_

**Mutation records** (1 file(s)):

- `scripts/check-mutations.mjs` (15546 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 11759 bytes):

```markdown
## What It Is

Exact, inspectable BigInt number theory underneath RSA and finite-field Diffie–Hellman: modular arithmetic, extended Euclid, Euler φ, multiplicative orders, generators, subgroups, generalized CRT and Montgomery reduction. The computations check their own preconditions and use independent routes where feasible. This is a small-number teaching lab, not production cryptography.
```

Full README: https://github.com/systemslibrarian/crypto-lab-clock-arithmetic/blob/HEAD/README.md

---

## Tropical Exchange

- **slug**: `crypto-lab-tropical-exchange`
- **repo**: https://github.com/systemslibrarian/crypto-lab-tropical-exchange
- **live**: https://systemslibrarian.github.io/crypto-lab-tropical-exchange/
- **commit_sha**: `fec0b97e5f5452a54f52aed6fe1381c809bb2085` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: KEY EXCHANGE | ATTACKS  ·  **level**: advanced  ·  **--accent**: #cf8a3c
- **MISSING FIELDS**: verification

**Name (H1)**: Tropical Exchange  — _read from index.html_

**Subtitle**: Min-plus matrices · Stickel-style key exchange · broken twice  — _read from index.html_

**Description**: Run the real min-plus matrix exchange at the parameters its designers proposed, then watch two published attacks recover the shared key from the public messages alone — each recovered key compared with the true one, entry by entry.  — _read from index.html_

**Why it matters**: This scheme was proposed because no known algorithm solves tropical systems in general. But a key generator does not produce general instances, and the narrow family this one produces gives the key away. Hardness in general is not hardness where your keys live.  — _read from index.html_

**Card copy**: Run the Grigoriev-Shpilrain tropical matrix exchange at its designers' parameters, then recover the shared key from the public messages alone — twice, by the one-line heuristic and by cover-and-inequalities.

**Chips**: Tropical (Min-Plus) Algebra · Stickel-Style Exchange · Kotov-Ushakov Heuristic · Cover-and-Inequalities Attack

**Implements**: Grigoriev–Shpilrain `src/tropical/protocol.ts:260`

**Attacks shown**: Lattice reduction `README.md:80`, Man-in-the-middle `README.md:83`

**References**: Diffie-Hellman, GGH, Merkle–Hellman

**Standards body**: _none_

**Implementation**: hand-rolled TypeScript tropical (min-plus) matrix algebra, the Stickel-style exchange and both published attacks; no runtime dependencies at all

**Spec citations, exactly as written**:

- `10.1080/00927872.2013.766827` — first seen README.md:138 (2×)
- `10.1515/jmc-2016-0064` — first seen README.md:139 (2×)
- `10.1515/jmc.2011.003` — first seen README.md:142 (2×)
- `10.21136/am.2020.0325-19` — first seen README.md:141 (2×)
- `10.3390/jcp5040082` — first seen README.md:140 (2×)
- `doi.org/10.1080/00927872.2013.766827` — first seen README.md:124 (4×)
- `doi.org/10.1515/jmc-2016-0064` — first seen README.md:139 (3×)
- `doi.org/10.1515/jmc.2011.003` — first seen README.md:142 (2×)
- `doi.org/10.21136/am.2020.0325-19` — first seen README.md:141 (2×)
- `doi.org/10.3390/jcp5040082` — first seen README.md:140 (2×)
- `eprint 2013/012` — first seen README.md:124 (1×)
- `ePrint 2015/852` — first seen src/tropical/protocol.ts:4 (1×)
- `eprint.iacr.org/2015/852` — first seen README.md:123 (1×)

**README — What Can Go Wrong**:

```text
This is the lesson of the lab, and it is not really about tropical algebra.

- **The generator determines which instances the protocol uses.** The design paper discusses the feasibility of specific tropical matrix equations. The later analysis found structure in the instances produced by this generator. Those results concern the proposed exchange.
- **Dominant terms in the sampled instances.** With matrix entries in `[-10¹⁰, 10¹⁰]` and coefficients in `[-1000, 1000]`, a single term dominated in many sampled instances. The measured rate belongs to that generator, parameter set and sample.
- **One failed attack read as evidence of security.** Exhibit 4 exists for this. The heuristic drops to about 2% on non-negative parameters, which looks like a fix and is not — the general attack recovers the key on exactly those instances.
- **"The attack returned something" mistaken for "the attack succeeded."** Exhibit 3's disclosure is the fixture for this. Given the wrong message, the heuristic produces a well-formed matrix satisfying every condition it checks, and that matrix is not the session key. Every verdict in this lab is the result of comparing against the true key, never a self-report.
```

**Claims tested** (e2e/claims.spec.ts, 21 test(s)):

- `displayed claims` — e2e/claims.spec.ts:63
- `the hero names the scheme and its subtitle carries the spec` — e2e/claims.spec.ts:64
    - :66 `toHaveText` expected `'Tropical Exchange'` _(literal)_
    - :67 `toHaveText` expected _no expected value_ _(none)_
- `the arithmetic panel’s traced cell equals a minimum computed here` — e2e/claims.spec.ts:72
    - :82 `toBe` expected `expected` _(expression)_
    - :84 `toHaveText` expected _no expected value_ _(none)_
- `both parties’ keys on screen are equal, compared cell by cell here` — e2e/claims.spec.ts:89
    - :94 `expect` expected _no expected value_ _(none)_
    - :95 `toEqual` expected `bob` _(expression)_
    - :97 `toHaveAttribute` expected _no expected value_ _(none)_
    - :101 `toContainText` expected _no expected value_ _(none)_
- `the count of compared entries matches the matrix the page drew` — e2e/claims.spec.ts:106
    - :114 `toBe` expected `alice.length * alice[0].length` _(expression)_
- `the largest key entry claim matches the largest entry on screen` — e2e/claims.spec.ts:117
    - :125 `toBe` expected `largest` _(expression)_
- `the heuristic’s (i, j, c) reproduces U when recomputed here` — e2e/claims.spec.ts:128
    - :142 `toEqual` expected `u` _(expression)_
- `the recovered key on screen equals the honest key on screen` — e2e/claims.spec.ts:145
    - :154 `expect` expected _no expected value_ _(none)_
    - :155 `toEqual` expected `honest` _(expression)_
    - :156 `toHaveAttribute` expected _no expected value_ _(none)_
- `the scan step’s matching-cell count matches the cells it marked` — e2e/claims.spec.ts:162
    - :171 `toBe` expected `'${marked}/${total}'` _(expression)_
- `the general attack’s cover reaches every cell it claims to` — e2e/claims.spec.ts:174
    - :181 `toBe` expected `coverSize` _(expression)_
    - :190 `toBe` expected `total` _(expression)_
- `the general attack’s X and Y multiply to U, recomputed here` — e2e/claims.spec.ts:193
    - :218 `toEqual` expected `u` _(expression)_
- `the trial counts shown sum to N` — e2e/claims.spec.ts:221
    - :226 `toBeEnabled` expected `{ timeout: 120_000 }` _(expression)_
    - :231 `toBe` expected `3` _(literal)_
    - :235 `toBe` expected `instances` _(expression)_
    - :238 `toBe` expected `0` _(literal)_
    - :249 `toBe` expected `summed` _(expression)_
- `changing the preset retires the stale verdict and its evidence` — e2e/claims.spec.ts:252
    - :258 `toBeVisible` expected _no expected value_ _(none)_
    - :261 `toBe` expected `10` _(literal)_
    - :262 `toEqual` expected `before` _(expression)_
    - :269 `toEqual` expected `after` _(expression)_
- `a no-op reselect does not retire a fresh verdict` — e2e/claims.spec.ts:272
    - :281 `toHaveAttribute` expected _no expected value_ _(none)_
    - :286 `toEqual` expected `before` _(expression)_
    - :287 `toHaveCount` expected `0` _(literal)_
- `editing an input warns that the evidence is stale before it is applied` — e2e/claims.spec.ts:290
    - :297 `toContainText` expected `'Inputs changed'` _(literal)_
- `a commuting pair is refused, and the page names the actual cause` — e2e/claims.spec.ts:300
    - :308 `toHaveAttribute` expected `'data-result', 'fail'` _(expression)_
    - :310 `toContainText` expected `'A ⊗ B equals B ⊗ A'` _(literal)_
    - :311 `toContainText` expected `'carries no secret'` _(literal)_
- `a non-integer coefficient is refused with its position` — e2e/claims.spec.ts:314
    - :320 `toContainText` expected _no expected value_ _(none)_
- `the heuristic finding nothing is reported as that, never as secure` — e2e/claims.spec.ts:325
    - :329 `toBeVisible` expected _no expected value_ _(none)_
    - :332 `toMatch` expected `/\bSECURE\b/i` _(regex)_
    - :333 `toMatch` expected `/\bSAFE\b/i` _(regex)_
    - :335 `toHaveAttribute` expected _no expected value_ _(none)_
- `negative claim: every honest check passes and the eavesdropper still has the key` — e2e/claims.spec.ts:352
    - :363 `toHaveAttribute` expected _no expected value_ _(none)_
    - :367 `toHaveAttribute` expected _no expected value_ _(none)_
    - :374 `expect` expected _no expected value_ _(none)_
    - :375 `toBe` expected `true` _(expression)_
    - :380 `toHaveAttribute` expected `'data-result', 'alarm'` _(expression)_
    - :382 `toContainText` expected `'KEYS AGREE — AND THE EAVESDROPPER HAS THE SAME KEY'` _(literal)_
    - :387 `toBeVisible` expected _no expected value_ _(none)_
    - :388 `toHaveText` expected _no expected value_ _(none)_
    - :393 `toBeVisible` expected _no expected value_ _(none)_
    - :394 `toHaveAttribute` expected _no expected value_ _(none)_
- `negative claim bite: a well-formed key that is not the session key reads NOT RECOVERED` — e2e/claims.spec.ts:400
    - :415 `toEqual` expected `session` _(expression)_
    - :417 `toBe` expected `9` _(literal)_
    - :421 `toHaveAttribute` expected `'data-result', 'fail'` _(expression)_
    - :422 `toContainText` expected `'KEY NOT RECOVERED'` _(literal)_
    - :423 `toHaveAttribute` expected _no expected value_ _(none)_
- `nothing marked [hidden] is actually painting` — e2e/claims.spec.ts:437
    - :444 `toEqual` expected `[]` _(expression)_
    - :446 `expect` expected _no expected value_ _(none)_

**Mutation records** (4 file(s)):

- `e2e/verdict-mutations.json` (9614 bytes)
- `mutation-evidence-challenge.json` (12367 bytes)
- `scripts/challenge-mutations.mjs` (9197 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22412 bytes):

```markdown
**Min-plus matrices · Stickel-style key exchange · broken twice**

An interactive, browser-only lab for the tropical (min-plus) matrix key exchange of Grigoriev and Shpilrain. Run the protocol at the parameters its designers proposed, then run the two published attacks that recover the shared key from the public messages alone — the one-line heuristic, and the general cover-and-inequalities attack — with every recovered key compared against the honest one, entry by entry.

> **Not production cryptography — a teaching demo.** This scheme was never deployed, and the exhibits below are why it should not be. Secrets are printed on screen on purpose. Everything runs in the browser; nothing is stored or transmitted.
```

Full README: https://github.com/systemslibrarian/crypto-lab-tropical-exchange/blob/HEAD/README.md

---
