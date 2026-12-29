# Crypto Lab audit corpus — ENCRYPTION

Generated 2026-12-29T22:27:46.771Z from 46 lab record(s).

Every finding must cite **commit_sha + lab slug + field**. A field printed as
`MISSING` was not found by the generator; it is not a claim that the lab lacks it.

---
## Key Lifecycle

- **slug**: `crypto-lab-key-lifecycle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-key-lifecycle
- **live**: https://systemslibrarian.github.io/crypto-lab-key-lifecycle/
- **commit_sha**: `a7c9f80f1f0a21c58c62ada0312e9a9208c1017b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: #4DD6BF
- **MISSING FIELDS**: verification

**Name (H1)**: Key Lifecycle  — _read from index.html_

**Subtitle**: NIST SP 800-57 · Rotation · Compromise  — _read from index.html_

**Description**: Encrypt fictional records, copy an old key, rotate, and verify why captured ciphertext remains exposed.  — _read from index.html_

**Why it matters**: Rotating a key protects new records, but it cannot erase a stolen historical key or an attacker’s copy of old ciphertext. An authentic AES-GCM decrypt can still reveal data after a compromise.  — _read from index.html_

**Card copy**: Make ten key-management decisions, then rotate real AES-GCM keys and see why a copied old key can still decrypt ciphertext an attacker saved earlier.

**Chips**: AES-256-GCM · Key Rotation · Key Compromise · AES-GCM AAD

**Implements**: AES `src/crypto/aead.ts:14`, AES-GCM `src/crypto/aead.ts:14`

**Attacks shown**: Nonce reuse `src/journey.ts:5`

**References**: Shamir secret sharing

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-63697-9_4` — first seen README.md:93 (2×)
- `10.1007/978-3-540-30556-9_27` — first seen README.md:95 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:97 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:94 (2×)
- `10.6028/NIST.SP.800-57pt1r5` — first seen README.md:92 (2×)
- `10.6028/NIST.SP.800-88r2` — first seen README.md:98 (2×)
- `CRYPTO 2017` — first seen README.md:93 (2×)
- `doi.org/10.1007/978-3-319-63697-9_4` — first seen README.md:93 (2×)
- `doi.org/10.1007/978-3-540-30556-9_27` — first seen README.md:95 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:97 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:94 (2×)
- `doi.org/10.6028/NIST.SP.800-57pt1r5` — first seen README.md:92 (3×)
- `doi.org/10.6028/NIST.SP.800-88r2` — first seen README.md:98 (2×)
- `ePrint 2016/475` — first seen README.md:96 (2×)
- `eprint.iacr.org/2016/475` — first seen README.md:96 (2×)
- `FIPS 197` — first seen README.md:97 (2×)
- `NIST SP 800-38D` — first seen README.md:67 (3×)
- `NIST SP 800-57` — first seen README.md:47 (7×)
- `NIST SP 800-88` — first seen README.md:98 (2×)
- `SP 800-88 Rev. 2` — first seen README.md:47 (2×)

**README — What Can Go Wrong**:

```text
Key loss can make historical ciphertext unreadable; a copied key can still decrypt archived ciphertext after retirement. Neither deleting an in-memory reference nor completing re-encryption means secure erasure of an adversary's data.
```

**Claims tested** (e2e/claims.spec.ts, 6 test(s)):

- `key rotation does not erase a copied key; actual attacker decryption, re-encrypt and retirement remain honest` — e2e/claims.spec.ts:2
    - :3 `toHaveCount` expected `3` _(literal)_
    - :4 `toContainText` expected `'Key B'` _(literal)_
    - :6 `toContainText` expected `'AUTHENTICATED — CONFIDENTIALITY LOST'` _(literal)_
    - :7 `toContainText` expected `'Fictional record for Aisle-17 (epoch 1)'` _(literal)_
    - :8 `toContainText` expected `'does not prove the key was kept confidential'` _(literal)_
    - :9 `toContainText` expected `'epoch 2'` _(literal)_
    - :10 `toContainText` expected `'CONFIDENTIALITY LOST'` _(literal)_
    - :11 `toContainText` expected `'None'` _(literal)_
- `tampering really fails cryptographic authentication` — e2e/claims.spec.ts:13
    - :15 `toContainText` expected `'TAMPERING REJECTED'` _(literal)_
- `migration without a historical capture reports the observed custody` — e2e/claims.spec.ts:18
    - :23 `toContainText` expected `'No external key and ciphertext copy was captured'` _(literal)_
    - :24 `toBeDisabled` expected _no expected value_ _(none)_
    - :25 `toHaveText` expected `'None'` _(literal)_
    - :27 `toContainText` expected `'No external key and ciphertext copy was captured'` _(literal)_
    - :28 `toContainText` expected `'No external key and ciphertext copy was captured'` _(literal)_
- `a reset while rotation is pending cannot publish the previous result` — e2e/claims.spec.ts:30
    - :33 `toBeEnabled` expected _no expected value_ _(none)_
    - :55 `toContainText` expected `'Reset complete'` _(literal)_
    - :56 `toHaveText` expected `'None'` _(literal)_
    - :57 `toContainText` expected `'No data yet'` _(literal)_
    - :58 `toBeEnabled` expected _no expected value_ _(none)_
- `a new write under B is visible alongside all three historical records` — e2e/claims.spec.ts:61
    - :66 `toHaveCount` expected `3` _(literal)_
    - :67 `toContainText` expected `'Key B (epoch 2)'` _(literal)_
    - :69 `toHaveCount` expected `4` _(literal)_
- `the key register records activation and retirement, and the full IV matches the first record` — e2e/claims.spec.ts:73
    - :75 `toContainText` expected `'No keys generated'` _(literal)_
    - :77 `toContainText` expected `'Key A · epoch 1 · generated at preparation'` _(literal)_
    - :79 `toHaveText` expected `/^Full 96-bit IV for Aisle-17 \(24 hex digits\): [0-9a-f]{24}\.$/` _(regex)_
    - :81 `toContainText` expected `'retained for decryption'` _(literal)_
    - :82 `toContainText` expected `'generated at rotation'` _(literal)_
    - :84 `toContainText` expected `'library reference discarded'` _(literal)_
    - :85 `toContainText` expected `'active for new writes'` _(literal)_
    - :87 `toHaveCount` expected `1` _(literal)_
    - :88 `toContainText` expected `'Generate a record'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1873 bytes)
- `scripts/challenge-mutations.mjs` (1586 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 13292 bytes):

```markdown
**Status:** working interactive teaching implementation with automated checks. Passing CI or successful publication is not a formal security audit. GitHub Pages publication includes an explicit source-SHA check against served bytes.
```

Full README: https://github.com/systemslibrarian/crypto-lab-key-lifecycle/blob/HEAD/README.md

---

## Air Stream

- **slug**: `crypto-lab-air-stream`
- **repo**: https://github.com/systemslibrarian/crypto-lab-air-stream
- **live**: https://systemslibrarian.github.io/crypto-lab-air-stream/
- **commit_sha**: `d989946e02a631447e47d60183311b77f9e145cc` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: verification

**Name (H1)**: Air Stream  — _read from src/main.ts_

**Subtitle**: 3GPP · SNOW · AES · ZUC  — _read from src/main.ts_

**Description**: Compute the three deployed 128-bit cellular keystream families side by side, verify each against implementors’ data, and clock one real internal step.  — _read from src/main.ts_

**Why it matters**: The cipher protecting a radio link is selected through standards profiles and deployments, not by a claim that one family is strongest. Their internals differ; their obligation never to reuse a keystream does not.  — _read from src/main.ts_

**Card copy**: Generate the keystreams that encrypt 4G and 5G radio traffic (128-EEA1, EEA2 and EEA3) from one key and its settings, and check each against the test vectors in its own specification.

**Chips**: SNOW 3G · ZUC · AES-CTR · 3GPP

**Implements**: AES `src/aes/eea2.ts:18`, SNOW 3G `src/snow/snow3g.ts:120`, ZUC `src/zuc/zuc.ts:69`

**Attacks shown**: _none derived_

**References**: AES-CBC, AES-CTR, ChaCha20

**Standards body**: ETSI, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-01854-6_51` — first seen README.md:104 (3×)
- `10.1007/978-3-642-17650-0_13` — first seen README.md:105 (2×)
- `10.1007/978-3-642-34704-7_20` — first seen README.md:108 (2×)
- `10.1109/SP.2019.00006` — first seen README.md:107 (2×)
- `10.1145/1180405.1180435` — first seen README.md:109 (2×)
- `10.46586/tosc.v2019.i3.1-42` — first seen README.md:110 (2×)
- `10.6028/NIST.SP.800-38A` — first seen README.md:106 (3×)
- `doi.org/10.1007/978-3-319-01854-6_51` — first seen README.md:104 (2×)
- `doi.org/10.1007/978-3-642-17650-0_13` — first seen README.md:105 (2×)
- `doi.org/10.1007/978-3-642-34704-7_20` — first seen README.md:108 (2×)
- `doi.org/10.1109/SP.2019.00006` — first seen README.md:107 (2×)
- `doi.org/10.1145/1180405.1180435` — first seen README.md:109 (2×)
- `doi.org/10.46586/tosc.v2019.i3.1-42` — first seen README.md:110 (2×)
- `doi.org/10.6028/NIST.SP.800-38A` — first seen README.md:106 (2×)
- `eprint.iacr.org/2021/1439` — first seen README.md:111 (2×)

**Stated limitations (page)**:

- _(scope-note, src/main.ts)_ Known-answer agreement checks outputs, not timing behavior. The hand-written SNOW 3G and ZUC code uses secret-indexed tables and has not been audited or claimed constant-time.

**README — What Can Go Wrong**:

```text
- Reusing a key, COUNT, bearer, and direction repeats the keystream and exposes the XOR of both plaintexts.
- Reversing key words or packing COUNT/bearer/direction in the wrong bit order breaks interoperability.
- Treating the fenced 256-bit panel as verified output would overstate what this repository tests.
- Passing a KAT proves agreement on that fixture, not production hardening, side-channel resistance, constant-time execution, or protocol security. The hand-written SNOW 3G and ZUC code uses secret-indexed tables and has not been side-channel audited.
```

**Claims tested** (e2e/claims.spec.ts, 17 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:46
    - :46 `toContainText` expected `'EXECUTED'` _(literal)_
- `all three KAT verdicts are live and the same tuple yields distinct streams` — e2e/claims.spec.ts:49
    - :51 `toHaveCount` expected `3` _(literal)_
    - :52 `toHaveText` expected `['KAT MATCH', 'KAT MATCH', 'KAT MATCH']` _(expression)_
    - :57 `toBe` expected `true` _(expression)_
    - :58 `toBe` expected `3` _(literal)_
- `matching one-byte prefixes preserve the three independent KAT verdicts` — e2e/claims.spec.ts:61
    - :65 `toHaveText` expected `'72'` _(literal)_
    - :66 `toHaveText` expected `'06'` _(literal)_
    - :67 `toHaveText` expected `'06'` _(literal)_
    - :68 `toContainText` expected `'all 3 KATs match'` _(literal)_
    - :69 `toContainText` expected `'displayed prefixes match'` _(literal)_
- `editing COUNT retires an unfinished request as well as a completed result` — e2e/claims.spec.ts:72
    - :83 `toHaveAttribute` expected `'data-encryption-pending', 'true'` _(expression)_
    - :86 `toBeEnabled` expected _no expected value_ _(none)_
    - :87 `toContainText` expected `'RETIRED'` _(literal)_
    - :88 `toHaveCount` expected `0` _(literal)_
    - :90 `toContainText` expected `'EXECUTED'` _(literal)_
- `editing either example message withdraws all previous evidence` — e2e/claims.spec.ts:93
    - :96 `toHaveText` expected `'AWAITING RESULT'` _(literal)_
    - :97 `toHaveAttribute` expected `'data-recovered', 'true'` _(expression)_
    - :98 `toHaveText` expected `['—', '—', '—']` _(expression)_
- `AES output equals independently encrypted counter blocks` — e2e/claims.spec.ts:102
    - :104 `toBe` expected `toHex(expected)` _(expression)_
- `ZUC output equals the independent @li0ard/zuc implementation` — e2e/claims.spec.ts:107
    - :114 `toBe` expected `toHex(expected)` _(expression)_
- `SNOW output agrees with the UEA2 Document 4 fixture on every defined bit` — e2e/claims.spec.ts:117
    - :122 `toEqual` expected `fixtureStream.subarray(0, 31)` _(expression)_
    - :123 `toBe` expected `fixtureStream[31] & 0xf8` _(expression)_
- `changing an input retires stale output; re-entering the same value does not` — e2e/claims.spec.ts:126
    - :129 `toContainText` expected `'EXECUTED'` _(literal)_
    - :130 `toHaveCount` expected `3` _(literal)_
    - :133 `toContainText` expected `'RETIRED'` _(literal)_
    - :134 `toHaveCount` expected `0` _(literal)_
    - :136 `toContainText` expected `'EXECUTED'` _(literal)_
    - :137 `toBe` expected `original` _(expression)_
- `malformed input fails closed and leaves no stale verdict` — e2e/claims.spec.ts:140
    - :142 `toBeHidden` expected _no expected value_ _(none)_
    - :143 `toBe` expected `false` _(expression)_
    - :146 `toContainText` expected `'RETIRED'` _(literal)_
    - :148 `toContainText` expected `'Hex must contain complete bytes'` _(literal)_
    - :149 `toBeVisible` expected _no expected value_ _(none)_
    - :150 `toHaveCount` expected `0` _(literal)_
- `the SNOW mechanism diagram names all three FSM registers and the real F equation` — e2e/claims.spec.ts:153
    - :156 `toBeVisible` expected _no expected value_ _(none)_
    - :159 `toHaveText` expected `['R1', 'R2', 'R3']` _(expression)_
    - :160 `toHaveText` expected `'F = (s15 + R1) XOR R2'` _(literal)_
    - :161 `toContainText` expected `'R1 + R2'` _(literal)_
- `the mechanism controls reach each real final-state trace` — e2e/claims.spec.ts:164
    - :169 `toContainText` expected `'Stage 3 of 3'` _(literal)_
    - :170 `toBeVisible` expected _no expected value_ _(none)_
- `${family} reuse recovers message B while every KAT remains green` — e2e/claims.spec.ts:175
    - :180 `toEqual` expected `printedXor` _(expression)_
    - :183 `toBe` expected `'DELAY LAUNCH BY 2 HRS'` _(literal)_
    - :184 `toHaveAttribute` expected `'data-recovered', 'true'` _(expression)_
    - :185 `toContainText` expected `'DELAY LAUNCH BY 2 HRS'` _(literal)_
    - :186 `toHaveText` expected `['KAT MATCH', 'KAT MATCH', 'KAT MATCH']` _(expression)_
    - :187 `toBeVisible` expected _no expected value_ _(none)_
    - :188 `toContainText` expected `'confidentiality does not survive'` _(literal)_
- `the 256-bit material is visibly fenced and produces no claimed output` — e2e/claims.spec.ts:192
    - :194 `toBeVisible` expected _no expected value_ _(none)_
    - :195 `toContainText` expected `'does not generate 256-bit output'` _(literal)_
    - :196 `toHaveCount` expected `0` _(literal)_
    - :197 `toContainText` expected `'Illustrative only'` _(literal)_
- `the implementation boundary does not turn KAT agreement into a constant-time claim` — e2e/claims.spec.ts:200
    - :202 `toBeVisible` expected _no expected value_ _(none)_
    - :203 `toContainText` expected `'Known-answer agreement checks outputs, not timing behavior'` _(literal)_
    - :204 `toContainText` expected `'secret-indexed tables'` _(literal)_
    - :205 `toContainText` expected `'not been audited or claimed constant-time'` _(literal)_
- `the page carries one banner, one heading, a dark pin, and the final scripture footer` — e2e/claims.spec.ts:208
    - :209 `toHaveCount` expected `1` _(literal)_
    - :210 `toHaveCount` expected `1` _(literal)_
    - :211 `toHaveAttribute` expected `'data-theme', 'dark'` _(expression)_
    - :212 `toBe` expected `'dark'` _(literal)_
    - :213 `toHaveCount` expected `0` _(literal)_
    - :215 `toContainText` expected `'1 Corinthians 10:31'` _(literal)_
    - :216 `toBe` expected `true` _(expression)_
- `the rendered page does not overflow horizontally` — e2e/claims.spec.ts:219
    - :224 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence.json` (22828 bytes)
- `scripts/check-mutations.mjs` (9874 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 13317 bytes):

```markdown
## What It Is

Air Stream is a browser lab for the three deployed 128-bit 3GPP confidentiality families: 128-EEA1 with SNOW 3G, 128-EEA2 with AES-CTR, and 128-EEA3 with ZUC. It computes each keystream from the same key, COUNT, bearer, direction, and length, then checks each family against published implementors' data. A Python Challenge measures exact plaintext recovery after deliberate tuple reuse. The demo isolates confidentiality generation and keystream reuse; it does not model cellular attachment, key derivation, or a complete NAS/AS protocol. It is not production crypto.
```

Full README: https://github.com/systemslibrarian/crypto-lab-air-stream/blob/HEAD/README.md

---

## Iron Letter

- **slug**: `crypto-lab-iron-letter`
- **repo**: https://github.com/systemslibrarian/crypto-lab-iron-letter
- **live**: https://systemslibrarian.github.io/crypto-lab-iron-letter/
- **commit_sha**: `993c0ecafd711f01cdaa2c73f7954df2355d411f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | PRIVACY  ·  **level**: intermediate  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, claims, mutations, verification

**Name (H1)**: ⛒  — _read from src/main.ts_

**Subtitle**: Iron Letter ECIES-style P-256 profile · RSA-OAEP  — _read from src/main.ts_

**Description**: Seals a message to a recipient's public key with a local ECIES-style P-256 profile and RSA-OAEP side by side, so you can compare their keys, ciphertexts, and timings live in WebCrypto.  — _read from src/main.ts_

**Why it matters**: Public-key sealing lets anyone with the recipient’s authenticated public key send a private message. Elliptic-curve schemes can use smaller keys than RSA for comparable classical security. This lab times operations in your browser. Handshake latency also depends on the protocol, implementation and network.  — _read from src/main.ts_

**Card copy**: Seal a message to a public key two ways, an ECIES-style P-256 scheme and RSA-OAEP, and compare. A 5G tab conceals a phone's subscriber identity (SUCI), catches a tampered one, and shows which routing fields stay visible.

**Chips**: ECIES-style P-256 · RSA-OAEP · AES-256-GCM · SUCI Profile A

**Implements**: AES `src/crypto/ecies.ts:153`, AES-CTR `src/crypto/suci.ts:104`, AES-GCM `src/crypto/ecies.ts:142`, ECDH `src/crypto/ecies.ts:204`, ECDSA `src/crypto/mitm.ts:16`, HKDF `src/crypto/ecies.ts:134`, HMAC `src/crypto/suci.ts:92`, P-256 `src/crypto/mitm.ts:16`, RSA `src/crypto/selftest.ts:20`, RSA-OAEP `src/crypto/rsa.ts:78`, SHA-256 `src/crypto/ecies.ts:142`, X25519 `src/crypto/suci.ts:117`

**Attacks shown**: Brute force `src/main.ts:950`, Man-in-the-middle `src/main.ts:7`

**Comment-only (named in code comments, not executed)**: BCH `src/qr.ts:542`, EC point arithmetic `src/crypto/mitm.ts:197`, Reed-Solomon `src/qr.ts:279`

**References**: Boneh-Franklin IBE, ElGamal, RSA-PSS

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44647-8_14` — first seen README.md:99 (1×)
- `10.1007/3-540-45353-9_12` — first seen README.md:92 (1×)
- `10.1007/978-3-030-04762-7_7` — first seen README.md:100 (1×)
- `10.1007/BF00124891` — first seen README.md:96 (1×)
- `10.1007/BFb0053428` — first seen README.md:97 (1×)
- `10.17487/RFC5869` — first seen README.md:93 (1×)
- `10.17487/RFC8017` — first seen README.md:98 (1×)
- `10.6028/NIST.SP.800-186` — first seen README.md:95 (1×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:94 (1×)
- `CRYPTO 2001` — first seen README.md:99 (1×)
- `doi.org/10.1007/3-540-44647-8_14` — first seen README.md:99 (1×)
- `doi.org/10.1007/3-540-45353-9_12` — first seen README.md:92 (1×)
- `doi.org/10.1007/978-3-030-04762-7_7` — first seen README.md:100 (1×)
- `doi.org/10.1007/BF00124891` — first seen README.md:96 (1×)
- `doi.org/10.1007/BFb0053428` — first seen README.md:97 (1×)
- `doi.org/10.1109/TrustCom/BigDataSE.2018.00149` — first seen README.md:56 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:93 (1×)
- `doi.org/10.17487/RFC8017` — first seen README.md:98 (1×)
- `doi.org/10.6028/NIST.SP.800-186` — first seen README.md:95 (1×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:94 (1×)
- `doi.org/10.6028/NIST.SP.800-57pt1r5` — first seen README.md:52 (2×)
- `NIST SP 800-186` — first seen README.md:95 (1×)
- `NIST SP 800-38D` — first seen README.md:28 (2×)
- `NIST SP 800-57` — first seen README.md:52 (3×)
- `NIST SP 800-89` — first seen README.md:64 (1×)
- `RFC 5246` — first seen README.md:73 (1×)
- `RFC 5869` — first seen README.md:27 (2×)
- `RFC 8017` — first seen README.md:98 (2×)
- `rfc5246` — first seen README.md:73 (1×)
- `rfc5869` — first seen README.md:27 (1×)
- `rfc8017` — first seen src/main.ts:1134 (1×)
- `SP 800-38A` — first seen src/crypto/suci.ts:106 (1×)

**README — What Can Go Wrong**:

```text
- A GCM nonce must be unique for a given key. The lab generates a random IV and a fresh ephemeral key for each P-256 envelope.
- Encrypting to an unauthenticated public key invites a man-in-the-middle who substitutes their own key — the recipient's key must be bound to a verified identity. The ECIES tab lets you mount this attack for real and then watch a signature check defeat it.
- Anyone with the recipient’s public key can encrypt a new letter. To authenticate the sender with a signature, verify the signed bytes and obtain a trusted binding between the verification key and that sender. See [NIST SP 800-89 §§5–7](https://csrc.nist.gov/pubs/sp/800/89/final).
- ECIES and RSA-OAEP depend on matching curve/KDF/AEAD and padding parameters between sender and recipient — a mismatch causes decryption failure or weakened security.
- Use classroom keys only. The workbench exposes exportable private-key bytes in the browser. Scripts or extensions can read them, and the clipboard, URLs or logs can retain copies. The share URL and QR code carry public material.
- A protected SUCI does not conceal the home-network identifier or routing indicator; null-scheme output copies the identifier bytes unchanged. Identity concealment alone does not prevent every tracking technique or authenticate a base station. Profile A relies on classical X25519 and gives no post-quantum confidentiality guarantee. Its eight-byte HMAC tag limits protection against guessed tags to the transmitted 64 bits, independent of the full HMAC key length (ETSI TS 133 501 §C.3.4.1). The example's generated home-network keys are local teaching keys, never a real operator's provisioning.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 20957 bytes):

```markdown
## What It Is

Iron Letter is a browser-based demo of a lab-local ECIES-style P-256 profile and RSA-OAEP hybrid encryption built on Web Crypto. The Iron Letter profile combines ECDH, HKDF-SHA256 and AES-256-GCM, while RSA-2048 and RSA-4096 use RSA-OAEP with SHA-256, MGF1-SHA-256 and an empty label to wrap a fresh 32-byte AES-256-GCM content key. The lab generates RSA keys with exponent 65537. Web Crypto supplies the randomness for key generation, OAEP and the IV. The selected RSA tab supplies the modulus size to parse the lab-local envelope and checks that the imported key matches. The RSA envelope carries no version or suite identifier. Use it for classroom round trips in the matching tab. Anyone can seal to the recipient’s public key. In the receiver workflow, the corresponding private key derives or unwraps the AES content key. The sender also has that content key during sealing. Anyone who obtains it can open the AES-GCM ciphertext.

Bob’s successful open shows that the envelope authenticated under the derived content key. Anyone with Bob’s public key can seal a fresh letter to him. To identify the sender, a messaging protocol also needs evidence tied to the sender’s identity. The P-256 and RSA message envelopes use lab-local byte layouts. Use only generated teaching keys in the private-key export controls. URLs, logs, browser scripts and extensions can expose exported key material.

### Iron Letter ECIES-style P-256 profile

The message-sealing profile uses a fresh P-256 ephemeral key and Web Crypto
point import. ECDH returns 32 bytes. HKDF-SHA256 uses 32 zero salt bytes
and derives a 32-byte AES key. Its info is the ASCII string
`iron-letter-ecies-v2`, followed by the four-byte header and the exact
65-byte uncompressed encodings of the ephemeral and recipient public keys,
in that order. The fixed salt is public. AES-256-GCM uses a random 12-byte
IV, empty associated data and a 16-byte tag. Never repeat a GCM nonce with
the same key. The workbench creates a fresh ephemeral key and IV for each seal. The envelope carries the ephemeral public key. The private key stays local to sealing. [Web Crypto Level 2 §6](https://www.w3.org/TR/webcrypto/#security-considerations) explains why dropping the browser key reference provides no guarantee of key material erasure.

The lab-local base64url envelope starts with bytes `49 4c 02 01` (Iron Letter,
version 2, P-256 suite 1), then the 65-byte ephemeral public key, the IV, and
the ciphertext and tag. The recipient public key is reconstructed from the
coordinates of the classroom private key, which the lab already supports
importing and exporting. The header and both public keys are bound through
HKDF. Old unversioned P-256 envelopes must be resealed. The RSA envelopes
keep their existing lab-local format. ECDH on its own does not authenticate either party.
See [RFC 5869 §§2–3](https://www.rfc-editor.org/rfc/rfc5869.html) and
[NIST SP 800-38D §§7–8](https://csrc.nist.gov/pubs/sp/800/38/d/final).

The separate **5G identity** tab applies the same broad public-key idea to a different and specifically defined job: concealing the subscriber digits of an IMSI-based permanent subscriber identifier before 5G authentication. It runs ECIES **Profile A** with fresh X25519, ANSI X9.63 KDF/SHA-256, AES-128-CTR, and an eight-byte HMAC-SHA-256 tag. These are not the P-256/HKDF/AES-GCM parameters of Iron Letter's message-sealing workbench. The field display distinguishes protected MSIN from clear home-network and routing information, then compares Profile A with the null scheme and an emergency Identity Response. It models the identity-concealment step, not a complete 5G NAS encoder or a conformant mobile-network implementation.

It is built as a scaffolded two-party workbench: keygen mints distinct keypairs for **Alice** (sender), **Bob** (recipient), and **Eve** (an eavesdropper). The workbench prefills Bob's public key. Alice can enter another recipient's public key before sealing, and a one-click "

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-iron-letter/blob/HEAD/README.md

---

## Shadow Vault

- **slug**: `crypto-lab-shadow-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-shadow-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-shadow-vault/
- **commit_sha**: `c419651a2e81dc3b60c8249730797c4d9d5a0375` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | PRIVACY  ·  **level**: intermediate  ·  **--accent**: #f28b82
- **MISSING FIELDS**: claims, mutations

**Name (H1)**: ◈  — _read from index.html_

**Subtitle**: Deniable Encryption · Argon2id + ChaCha20-Poly1305  — _read from index.html_

**Description**: Hide a real message and a plausible decoy at passphrase-derived offsets inside one fixed-size container, then decrypt either slot by supplying its passphrase.  — _read from index.html_

**Why it matters**: Two encrypted messages can share one container, but this format does not hide which configured role a disclosed passphrase opens. Explore confidentiality and the limits of deniability under coercion.  — _read from index.html_

**Card copy**: One container, two passphrases, two messages, with each passphrase revealing a different one. A hands-on look at plausible deniability and the ambiguity it leaves a forensic examiner.

**Chips**: Argon2id · ChaCha20-Poly1305 · SHA-256

**Implements**: Argon2 `public/shadow_vault_crypto.js:12`, ChaCha20-Poly1305 `crate/src/lib.rs:13`, SHA-256 `crate/src/lib.rs:17`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: ChaCha20 `src/crypto/wasm.ts:93`, Poly1305 `src/crypto/wasm.ts:93`

**References**: AES, ChaCha20, HKDF, HMAC, HMAC-DRBG, PBKDF2, Playfair cipher, Poly1305, RSA, RSA-OAEP, TLS 1.3, scrypt

**Standards body**: IETF, NIST

**Implementation**: RustCrypto / compiled WASM

**Spec citations, exactly as written**:

- `10.1145/2660267.2660313` — first seen README.md:86 (2×)
- `10.1145/3576915.3623126` — first seen README.md:88 (2×)
- `10.1515/popets-2017-0035` — first seen README.md:87 (2×)
- `10.17487/rfc8439` — first seen README.md:92 (2×)
- `10.17487/rfc9106` — first seen README.md:91 (2×)
- `10.2478/popets-2022-0039` — first seen README.md:90 (2×)
- `10.56553/popets-2024-0123` — first seen README.md:89 (2×)
- `doi.org/10.1145/2660267.2660313` — first seen README.md:86 (2×)
- `doi.org/10.1145/3576915.3623126` — first seen README.md:88 (2×)
- `doi.org/10.1515/popets-2017-0035` — first seen README.md:87 (2×)
- `doi.org/10.17487/rfc8439` — first seen README.md:92 (2×)
- `doi.org/10.17487/rfc9106` — first seen README.md:91 (2×)
- `doi.org/10.2478/popets-2022-0039` — first seen README.md:90 (2×)
- `doi.org/10.56553/popets-2024-0123` — first seen README.md:89 (2×)
- `RFC 8439` — first seen README.md:92 (4×)
- `RFC 9106` — first seen README.md:91 (9×)

**README — What Can Go Wrong**:

```text
- Passphrase reuse across multiple containers can break deniability, because deterministic key/nonce/offset derivation enables cross-container analysis and two-time-pad style leakage.
- Guessing a passphrase exposes its own message, configured role and offset. It does not automatically yield the other independently chosen passphrase, key or plaintext. Knowing one slot and the nonoverlap rule can restrict possible positions for the other slot without decrypting it. Correlated passwords can make the second password easier to guess; reuse across containers adds the separate deterministic-key/nonce risks documented in the threat model.
- JavaScript string handling is an implementation pitfall, because passphrases enter the app as immutable JS strings that cannot be securely zeroized like WASM buffers.
- Unicode normalization mismatches can lock users out, because visually identical passphrases may encode to different UTF-8 byte sequences on different platforms.
- A non-plausible decoy undermines coercion resistance, because deniable encryption relies on the revealed message being believable to an adversary.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**verification/ manifest** (3 file(s)):

- `verification/disclosed-role.mjs` (3944 bytes)
- `verification/manifest.yaml` (2754 bytes)
- `verification/test_supply_chain_policy.py` (3910 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 17440 bytes):

```markdown
## What It Is

Shadow Vault is a browser demonstration of deniable encryption that combines Argon2id key derivation, ChaCha20-Poly1305 AEAD encryption, and SHA-256 domain separation in a fixed-size random container. It demonstrates two independently encrypted slots in the same blob. Its Challenge lets students write a Python distinguisher against an honest fixed-size byte game and a deliberately leaky length-marker variant. A format-aware reader knows two slots are written and can classify a disclosed passphrase as the configured real or decoy role by authenticating the public role/counter candidates. This requires no knowledge of the other passphrase, but does not recover the unopened plaintext or establish the meaning or importance of either message. It provides no role privacy; hiding labels in the UI does not change this. The cryptographic core is symmetric encryption with password-based key derivation, executed in Rust/WASM through a Web Worker. It is not asymmetric, threshold, or zero-knowledge cryptography, and it is not positioned as production deniable storage.
```

Full README: https://github.com/systemslibrarian/crypto-lab-shadow-vault/blob/HEAD/README.md

---

## Iron Serpent

- **slug**: `crypto-lab-iron-serpent`
- **repo**: https://github.com/systemslibrarian/crypto-lab-iron-serpent
- **live**: https://systemslibrarian.github.io/crypto-lab-iron-serpent/
- **commit_sha**: `8f3b62b2aa95effb2bed7528784111556985b015` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: var(--gold)
- **MISSING FIELDS**: claims, mutations, verification

**Name (H1)**: &#x1F40D; Iron Serpent  — _read from demos/iron-serpent/index.html_

**Subtitle**: Serpent-256-CTR · Argon2id · HMAC-SHA256 · encrypt-then-MAC  — _read from demos/iron-serpent/index.html_

**Description**: Encrypt and decrypt with a passphrase-derived key, then watch the block cipher's diffusion, its CTR keystream, and its security margin come apart under the hood.  — _read from demos/iron-serpent/index.html_

**Why it matters**: Real secrecy needs more than a strong cipher: a weak passphrase, a reused nonce, or a missing MAC each breaks the whole scheme. Seeing these pieces work together is how you learn to trust — or distrust — an encryption tool.  — _read from demos/iron-serpent/index.html_

**Card copy**: Serpent, the AES finalist built with a wider safety margin. Watch the avalanche effect, see how many rounds stand between it and known attacks, and compare it with AES.

**Chips**: Serpent · AES-256 · SPN

**Implements**: AES `demos/iron-serpent/src/benchmark.ts:86`, AES-GCM `demos/iron-serpent/src/benchmark.ts:82`, Argon2 `demos/iron-serpent/src/kdf.ts:48`, HKDF `demos/iron-serpent/src/mac.ts:17`, HMAC `demos/iron-serpent/src/mac.ts:42`, Serpent `demos/iron-serpent/src/serpent-ctr.ts:13`, SHA-256 `demos/iron-serpent/src/mac.ts:25`

**Attacks shown**: Nonce reuse `README.md:33`

**References**: Camellia, ChaCha20, ChaCha20-Poly1305, DES, Kuznyechik, PBKDF2, Poly1305, RSA, SHA-512, Shamir secret sharing, Twofish, scrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44448-3_41` — first seen README.md:81 (2×)
- `10.1007/978-3-540-89754-5_24` — first seen README.md:75 (2×)
- `10.1145/1180405.1180435` — first seen README.md:76 (2×)
- `10.17487/RFC2104` — first seen README.md:80 (2×)
- `10.17487/RFC5869` — first seen README.md:78 (2×)
- `10.17487/RFC9106` — first seen README.md:77 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:79 (2×)
- `ASIACRYPT 2000` — first seen README.md:81 (2×)
- `doi.org/10.1007/3-540-44448-3_41` — first seen README.md:81 (2×)
- `doi.org/10.1007/978-3-540-89754-5_24` — first seen README.md:75 (2×)
- `doi.org/10.1145/1180405.1180435` — first seen README.md:76 (2×)
- `doi.org/10.17487/RFC2104` — first seen README.md:80 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:78 (2×)
- `doi.org/10.17487/RFC9106` — first seen README.md:77 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:79 (2×)
- `FIPS 180-4` — first seen README.md:79 (2×)
- `NIST SP 800-63B` — first seen README.md:24 (2×)
- `RFC 2104` — first seen README.md:80 (2×)
- `RFC 5869` — first seen README.md:78 (3×)
- `RFC 9106` — first seen README.md:77 (2×)
- `sp800-63b` — first seen README.md:24 (1×)

**README — What Can Go Wrong**:

```text
- CTR mode provides no integrity on its own. Skipping or mis-ordering the HMAC check lets an attacker flip ciphertext bits and silently flip the corresponding plaintext bits.
- Counter/nonce reuse under the same key is catastrophic in CTR. XORing two ciphertexts produced with the same keystream cancels the keystream and leaves `CT1 ⊕ CT2 = PT1 ⊕ PT2` — not the keystream, and not either plaintext on its own, though any crib or known structure then peels both apart.
- Weak Argon2id parameters undermine everything. Low memory or iteration counts make passphrase-derived keys cheap to brute-force offline, regardless of how strong Serpent is.
- Verify-then-decrypt matters. Checking the HMAC before decrypting (encrypt-then-MAC) avoids feeding attacker-controlled ciphertext into the cipher.
- A larger cipher security margin does not fix protocol mistakes. The usual breaks come from mode, nonce, KDF, or MAC errors, not from the Serpent block cipher itself.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 11573 bytes):

```markdown
## What It Is

Iron Serpent is a browser demo for password-based symmetric encryption built around Serpent-256-CTR, with Argon2id deriving the key material from a passphrase and HMAC-SHA256 authenticating the payload. It shows how to encrypt and decrypt text in the browser without sending plaintext to a server. The problem it addresses is confidential, integrity-checked handling of user-supplied text behind a shared secret. The security model is symmetric authenticated encryption with a password-derived key.
```

Full README: https://github.com/systemslibrarian/crypto-lab-iron-serpent/blob/HEAD/README.md

---

## World Ciphers

- **slug**: `crypto-lab-world-ciphers`
- **repo**: https://github.com/systemslibrarian/crypto-lab-world-ciphers
- **live**: https://systemslibrarian.github.io/crypto-lab-world-ciphers/
- **commit_sha**: `e2c5d612fa2b78a1ff46377803af5419f1946ac5` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #63b3ed
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: World Ciphers  — _read from index.html_

**Subtitle**: Seven national block ciphers · 128-bit block  — _read from index.html_

**Description**: Run seven national AES-alternative block ciphers against their official test vectors and compare avalanche, ECB-vs-CBC leakage, key sizes, and S-box design side by side.  — _read from index.html_

**Why it matters**: Nations standardize their own ciphers to avoid depending on a foreign algorithm they can't fully vet. Because all seven share AES's 128-bit block, the same trust properties — avalanche, transparent S-boxes, safe modes — decide whether any of them is truly interchangeable.  — _read from index.html_

**Card copy**: Camellia, ARIA, SEED, SM4, Kuznyechik, Kalyna and BelT, national ciphers from six countries, side by side with AES. Encrypt with each, compare their S-boxes, and see the compliance politics behind them.

**Chips**: Camellia · ARIA · SM4 · Kuznyechik

**Implements**: AES `src/main.ts:128`, AES-CBC `src/main.ts:190`, ARIA `src/main.ts:212`, Camellia `src/ciphers/camellia.ts:58`, Kuznyechik `src/ciphers/registry.ts:70`, SEED `src/ciphers/registry.ts:44`, SM4 `src/ciphers/sm4-trace.ts:101`

**Attacks shown**: Birthday bound `index.html:728`, Nonce reuse `README.md:107`, Power analysis `index.html:94`

**Comment-only (named in code comments, not executed)**: NTT `src/ciphers/camellia.ts:3`, Toy SPN `src/ciphers/aria.ts:4`

**References**: Ascon, ChaCha20, ECDSA, Grover's algorithm, Kupyna, ML-DSA, ML-KEM, NTT, P-256, SHA-256, Serpent, Streebog, TLS 1.3, Toy SPN

**Standards body**: GOST, IETF, ISO, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/3-540-44983-3_4` — first seen README.md:116 (2×)
- `10.1007/978-3-662-49890-3_15` — first seen README.md:120 (2×)
- `10.1145/237814.237866` — first seen README.md:118 (2×)
- `10.17487/RFC3713` — first seen README.md:115 (2×)
- `10.17487/RFC4269` — first seen README.md:122 (2×)
- `10.17487/RFC5794` — first seen README.md:117 (2×)
- `10.17487/RFC7801` — first seen README.md:119 (2×)
- `10.46586/tosc.v2019.i1.302-329` — first seen README.md:121 (2×)
- `doi.org/10.1007/3-540-44983-3_4` — first seen README.md:116 (2×)
- `doi.org/10.1007/978-3-662-49890-3_15` — first seen README.md:120 (2×)
- `doi.org/10.1145/237814.237866` — first seen README.md:118 (2×)
- `doi.org/10.17487/RFC3713` — first seen README.md:115 (2×)
- `doi.org/10.17487/RFC4269` — first seen README.md:122 (2×)
- `doi.org/10.17487/RFC5794` — first seen README.md:117 (2×)
- `doi.org/10.17487/RFC7801` — first seen README.md:119 (2×)
- `doi.org/10.46586/tosc.v2019.i1.302-329` — first seen README.md:121 (2×)
- `draft-ribose-cfrg-sm4-10` — first seen README.md:55 (2×)
- `ePrint 2015/650` — first seen src/ciphers/test-vectors.ts:92 (1×)
- `ePrint 2026/2266` — first seen README.md:72 (2×)
- `eprint.iacr.org/2026/2266` — first seen README.md:72 (2×)
- `EUROCRYPT 2016` — first seen README.md:35 (4×)
- `FIPS 180-4` — first seen index.html:1213 (1×)
- `FIPS 186-5` — first seen index.html:1222 (1×)
- `FIPS 197` — first seen index.html:1204 (1×)
- `ISO/IEC 18033-3` — first seen README.md:4 (10×)
- `NIST IR 8547` — first seen README.md:14 (3×)
- `RFC 3713` — first seen README.md:27 (9×)
- `RFC 4132` — first seen README.md:55 (2×)
- `RFC 4162` — first seen README.md:55 (5×)
- `RFC 4269` — first seen README.md:27 (8×)
- `RFC 5669` — first seen README.md:38 (2×)
- `RFC 5794` — first seen README.md:4 (11×)
- `RFC 5932` — first seen README.md:55 (2×)
- `RFC 6209` — first seen README.md:55 (1×)
- `RFC 7801` — first seen README.md:27 (6×)
- `rfc4162` — first seen README.md:55 (1×)
- `rfc5669` — first seen README.md:38 (2×)
- `rfc5932` — first seen README.md:55 (1×)
- `rfc6209` — first seen README.md:55 (1×)

**README — What Can Go Wrong**:

```text
- ECB mode leaks structure: identical plaintext blocks produce identical ciphertext blocks (the "ECB penguin"), so a confidential mode like CBC or an AEAD mode is required.
- SM4's and SEED's fixed 128-bit keys leave no room to grow. Grover's square-root bound gives an idealized 2⁶⁴ query count against a 128-bit key, which is not a real attack cost, and NIST sets no 128-bit post-quantum threshold: NIST IR 8547 (final, October 2026) defines post-quantum security Category 1 by key search on a 128-bit block cipher (AES-128) and expects NIST-approved symmetric primitives with at least 128 bits of classical security to meet at least that category. A 256-bit key is the conservative choice for long-lived data, and neither cipher offers one.
- A cipher with no route into the protocols people actually use gets carried by whatever workaround is available, and the workaround becomes the attack surface. SEED is the worked example: mandated for Korean e-commerce, absent from browsers, delivered by ActiveX for over a decade.
- "No published attacks" is weak evidence when few people have had a reason to attack. BelT and Kalyna are both unbroken and both far less studied than AES or Camellia.
- Kuznyechik's S-box design transparency concerns (Biryukov, Perrin & Udovenko 2016; Perrin 2019) remain unresolved, which is why it is best confined to mandated compliance use.
- Reaching for a national cipher outside its compliance mandate trades AES's scrutiny and tooling for weaker ecosystem support with no security gain.
- A raw block cipher provides no integrity; without an authenticated mode, ciphertext can be tampered with undetected, and IV/nonce reuse in CBC further degrades confidentiality.

**Standards reviewed 15 November 2026:** [NIST IR 8547, *Transition to Post-Quantum Cryptography Standards* (final, October 2026)](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf), Table 1 and §4.1.3, defines post-quantum security Category 1 as "key search on a block cipher with a 128-bit key" (example: AES-128) and states that "all NIST-approved symmetric primitives that provide at least 128 bits of classical security are believed to meet the requirements of at least Category 1 security." It sets no 128-bit post-quantum threshold; earlier wording in this README said it did. The 2⁶⁴ figure for a 128-bit key is Grover's idealized query count, not a practical attack cost, and SM4 and SEED are not NIST-approved primitives, so the comparison to AES-128 rests on key length alone.

**Also reviewed 15 November 2026:** GB/T 32907-2016, as transcribed in [draft-ribose-cfrg-sm4-10 §6.1–6.2](https://datatracker.ietf.org/doc/html/draft-ribose-cfrg-sm4-10), gives the SM4 round as Xᵢ₊₄ = Xᵢ ⊕ T(Xᵢ₊₁ ⊕ Xᵢ₊₂ ⊕ Xᵢ₊₃ ⊕ rkᵢ) with T = L(τ(·)), so the round key is XORed in before the S-boxes and the linear map; earlier wording here and on the page put the key addition after the mix. RFC headers at the RFC Editor: [RFC 6209](https://www.rfc-editor.org/rfc/rfc6209.txt) (ARIA in TLS) is Informational, while [RFC 4162](https://www.rfc-editor.org/rfc/rfc4162.txt) (SEED in TLS) and [RFC 5932](https://www.rfc-editor.org/rfc/rfc5932.txt) (Camellia, obsoleting RFC 4132) are Standards Track — the page's Camellia callout had named ARIA as the second Standards Track cipher, contradicting its own comparison table.
```

**Claims tested** (e2e/claims.spec.ts, 25 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:94
    - :94 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:108
    - :108 `toBe` expected `b.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:146
    - :146 `toBeVisible` expected _no expected value_ _(none)_
- `the live known-answer panel reproduces every official vector` — e2e/claims.spec.ts:149
    - :153 `toBe` expected `Object.keys(OFFICIAL_VECTORS).length` _(expression)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :158 `toBe` expected `'✓ PASS'` _(literal)_
    - :159 `toBe` expected `official.source` _(expression)_
    - :161 `toBe` expected `official.ciphertext` _(expression)_
    - :167 `toBe` expected `passRows` _(expression)_
    - :168 `toBe` expected `rows.length` _(expression)_
    - :169 `toBe` expected `rows.length` _(expression)_
    - :170 `toHaveClass` expected `/kat-pass/` _(regex)_
    - :171 `toHaveCount` expected `0` _(literal)_
    - :176 `toBe` expected `true` _(expression)_
    - :181 `toHaveCount` expected `rows.length` _(expression)_
    - :182 `toHaveCount` expected `rows.length` _(expression)_
    - :183 `toBe` expected `summary` _(expression)_
- `the KAT panel recomputes ${label}'s official vector on screen` — e2e/claims.spec.ts:207
    - :209 `expect` expected _no expected value_ _(none)_
    - :212 `toHaveCount` expected `1` _(literal)_
    - :218 `toBe` expected `label` _(expression)_
    - :219 `toBe` expected `'✓ PASS'` _(literal)_
    - :220 `toBe` expected `official.source` _(expression)_
    - :223 `toBe` expected `official.ciphertext` _(expression)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :225 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :226 `toHaveCount` expected `1` _(literal)_
    - :227 `toHaveCount` expected `0` _(literal)_
    - :231 `toHaveCount` expected _no expected value_ _(none)_
    - :234 `toEqual` expected `[` _(expression)_
- `the Kalyna exhibit itself reproduces the DSTU vector, by a different path` — e2e/claims.spec.ts:257
    - :269 `toBe` expected `'202122232425262728292a2b2c2d2e2f'` _(literal)_
    - :274 `toHaveText` expected `'Ciphertext (hex)'` _(literal)_
    - :278 `toHaveLength` expected `64` _(literal)_
    - :279 `toBe` expected _no expected value_ _(none)_
    - :288 `toBeVisible` expected _no expected value_ _(none)_
    - :292 `toBe` expected `plaintextBlock` _(expression)_
    - :293 `toBe` expected `0x20` _(expression)_
- `every new cipher is named identically across the panel and the selectors` — e2e/claims.spec.ts:302
    - :306 `toHaveCount` expected `1` _(literal)_
    - :310 `expect` expected _no expected value_ _(none)_
    - :312 `toBe` expected `display` _(expression)_
    - :317 `toContainText` expected `display` _(expression)_
- `every cipher, key size and mode round-trips encrypt then decrypt` — e2e/claims.spec.ts:321
    - :326 `expect` expected _no expected value_ _(none)_
    - :337 `toHaveLength` expected `expectedKeyChars` _(expression)_
    - :338 `toMatch` expected `/^[0-9a-f]+$/i` _(regex)_
    - :341 `toHaveText` expected `'Ciphertext (hex)'` _(literal)_
    - :343 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :346 `toBe` expected `paddedHexLength(plaintext)` _(expression)_
    - :347 `expect` expected _no expected value_ _(none)_
    - :355 `toHaveText` expected `'Recovered plaintext'` _(literal)_
    - :356 `toBe` expected `plaintext` _(expression)_
    - :362 `toBe` expected `14` _(literal)_
    - :363 `toBe` expected `ciphertexts.size` _(expression)_
- `all seven cipher panels preserve leading U+FEFF in recovered and copied text` — e2e/claims.spec.ts:366
    - :374 `toBe` expected `plaintext` _(expression)_
    - :377 `toHaveText` expected `'Copied'` _(literal)_
    - :378 `toBe` expected `plaintext` _(expression)_
- `ECB is deterministic and any plaintext change changes the ciphertext` — e2e/claims.spec.ts:382
    - :388 `toBe` expected `first` _(expression)_
    - :394 `toBe` expected `first` _(expression)_
    - :395 `toHaveLength` expected `first.length` _(expression)_
    - :397 `expect` expected _no expected value_ _(none)_
    - :404 `toBe` expected `first` _(expression)_
    - :406 `toBe` expected `original` _(expression)_
- `the Camellia/AES comparison shows different ciphertext but identical plaintext` — e2e/claims.spec.ts:409
    - :423 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :424 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :425 `toBe` expected `aesHex` _(expression)_
    - :426 `toHaveLength` expected `paddedHexLength(plaintext)` _(expression)_
    - :428 `toBe` expected `plaintext` _(expression)_
    - :429 `toBe` expected `plaintext` _(expression)_
- `the round counters show each cipher\` — e2e/claims.spec.ts:432
    - :440 `toHaveCount` expected `rounds` _(expression)_
    - :441 `toHaveAttribute` expected `'aria-label', '${rounds} rounds'` _(expression)_
    - :444 `toHaveCount` expected `32` _(literal)_
    - :445 `toHaveAttribute` expected `'aria-label', '32 rounds'` _(expression)_
- `decrypting before encrypting fails with the reason, for every cipher` — e2e/claims.spec.ts:448
    - :451 `toBe` expected _no expected value_ _(none)_
- `a malformed key is rejected with the exact length it needed` — e2e/claims.spec.ts:457
    - :465 `toBe` expected _no expected value_ _(none)_
    - :472 `expect` expected _no expected value_ _(none)_
- `decrypting under the wrong key never returns the plaintext` — e2e/claims.spec.ts:477
    - :482 `expect` expected _no expected value_ _(none)_
    - :489 `expect` expected _no expected value_ _(none)_
- `the ARIA S-box exhibit proves S1 is not an involution and IS1 inverts it` — e2e/claims.spec.ts:493
    - :505 `toBe` expected `'3F'` _(literal)_
    - :507 `toBe` expected `input` _(expression)_
    - :508 `expect` expected _no expected value_ _(none)_
    - :510 `toBe` expected `input` _(expression)_
    - :511 `toBe` expected `input` _(expression)_
    - :516 `toBe` expected `s1` _(expression)_
    - :519 `toHaveAttribute` expected _no expected value_ _(none)_
    - :523 `toHaveAttribute` expected `'data-row', '3'` _(expression)_
    - :524 `toHaveAttribute` expected `'data-col', '15'` _(expression)_
    - :525 `toContainText` expected `'row 3, col F → ${s1}'` _(expression)_
    - :528 `toContainText` expected `'NOT an involution', {` _(expression)_
    - :531 `toContainText` expected `'= ${inv} — back to your byte', {` _(expression)_
    - :534 `toHaveAttribute` expected _no expected value_ _(none)_
    - :538 `toHaveText` expected `inv` _(expression)_
    - :543 `toBe` expected `'Enter exactly one byte in hex (00-ff)'` _(literal)_
- `the ARIA diffusion layer really is an involution` — e2e/claims.spec.ts:546
    - :553 `toHaveLength` expected `32` _(literal)_
    - :554 `toBe` expected `state` _(expression)_
    - :555 `toBe` expected `state` _(expression)_
    - :556 `toContainText` expected `'involution holds'` _(literal)_
    - :561 `toBe` expected `'State must be exactly 32 hex characters'` _(literal)_
- `the SM4 animation runs all 32 real rounds` — e2e/claims.spec.ts:564
    - :566 `toHaveText` expected `'Ciphertext (hex)'` _(literal)_
    - :569 `toHaveText` expected `/Round 32 of 32/, { timeout: 20_000 }` _(expression)_
    - :570 `toHaveAttribute` expected `'style', /width:\s*100%/` _(expression)_
    - :574 `toBe` expected `numOf(label, /Round (\d+) of/) + 3` _(expression)_
    - :576 `toBe` expected _no expected value_ _(none)_
    - :582 `toBe` expected `5` _(literal)_
    - :583 `toMatch` expected `/^(X\d|rk)[0-9a-f]{8}$/` _(regex)_
    - :586 `toHaveText` expected `/Round 32 of 32/, { timeout: 20_000 }` _(expression)_
- `the prose agrees with the mechanisms the page itself shows` — e2e/claims.spec.ts:589
    - :598 `toEqual` expected `['⊕ round key', 'substitute (S-box)', 'mix (linear L)', 'new word']` _(expression)_
    - :600 `expect` expected _no expected value_ _(none)_
    - :601 `expect` expected _no expected value_ _(none)_
    - :616 `toEqual` expected `['Camellia-256', 'SEED']` _(expression)_
    - :618 `expect` expected _no expected value_ _(none)_
    - :619 `expect` expected _no expected value_ _(none)_
    - :620 `expect` expected _no expected value_ _(none)_
    - :624 `expect` expected _no expected value_ _(none)_
    - :629 `expect` expected _no expected value_ _(none)_
    - :630 `expect` expected _no expected value_ _(none)_
    - :631 `expect` expected _no expected value_ _(none)_
- `the avalanche statistic matches the ciphertexts it is measured from` — e2e/claims.spec.ts:634
    - :641 `toHaveLength` expected `32` _(literal)_
    - :642 `toHaveLength` expected `32` _(literal)_
    - :643 `toBe` expected `base` _(expression)_
    - :648 `toBe` expected _no expected value_ _(none)_
    - :652 `toBe` expected `128` _(literal)_
    - :653 `toBe` expected `claimed` _(expression)_
    - :654 `expect` expected _no expected value_ _(none)_
    - :665 `toBe` expected _no expected value_ _(none)_
    - :672 `expect` expected _no expected value_ _(none)_
    - :673 `expect` expected _no expected value_ _(none)_
    - :674 `expect` expected _no expected value_ _(none)_
- `ECB repeats identical blocks and CBC does not, for every cipher` — e2e/claims.spec.ts:678
    - :685 `toBe` expected `3` _(literal)_
    - :686 `toBe` expected `3` _(literal)_
    - :687 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :690 `toBe` expected `1` _(literal)_
    - :691 `toBe` expected `3` _(literal)_
    - :692 `toHaveCount` expected `3` _(literal)_
    - :693 `toHaveCount` expected `0` _(literal)_
    - :694 `toContainText` expected `'identical'` _(literal)_
    - :695 `toContainText` expected `'differ'` _(literal)_
    - :697 `toBe` expected `cbc[0]` _(expression)_
- `the ECB penguin survives in the ciphertext blocks, and CBC erases it` — e2e/claims.spec.ts:701
    - :705 `toContainText` expected `'Encrypted 9216 real image bytes'` _(literal)_
    - :710 `toBe` expected `bytes / 16` _(expression)_
    - :715 `expect` expected _no expected value_ _(none)_
    - :716 `expect` expected _no expected value_ _(none)_
    - :721 `toBe` expected `bytes` _(expression)_
    - :722 `toBe` expected `bytes` _(expression)_
    - :723 `toBe` expected `bytes` _(expression)_
    - :727 `expect` expected _no expected value_ _(none)_
    - :732 `toBe` expected `plainDistinct` _(expression)_
    - :733 `toBe` expected `blocks` _(expression)_
    - :734 `toBe` expected `cbc.join()` _(expression)_
    - :735 `toBe` expected `plain.join()` _(expression)_
- `every in-page link points at something that exists` — e2e/claims.spec.ts:739
    - :747 `expect` expected _no expected value_ _(none)_
    - :750 `toEqual` expected `[]` _(expression)_
    - :753 `expect` expected _no expected value_ _(none)_
    - :755 `toHaveCount` expected `1` _(literal)_
- `edits retire saved ciphertext and recovered messages in each cipher panel` — e2e/claims.spec.ts:759
    - :765 `toBeVisible` expected _no expected value_ _(none)_
    - :767 `expect` expected _no expected value_ _(none)_
    - :769 `toContainText` expected `'Encrypt first to produce ciphertext'` _(literal)_
    - :772 `toHaveText` expected `'Second library message'` _(literal)_
- `SM4 round 32 reproduces the ciphertext of a padded short message` — e2e/claims.spec.ts:776
    - :784 `toContainText` expected `'Round 32 of 32'` _(literal)_
    - :789 `toBe` expected `ciphertext.slice(0, 32).toLowerCase()` _(expression)_
    - :793 `toContainText` expected `'one byte in hex'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 20124 bytes):

```markdown
## What It Is
World Ciphers demonstrates seven national symmetric block ciphers: Camellia-256 (Japan, NTT/Mitsubishi, 2000), ARIA-256 (South Korea, NSRI, 2003), SM4 (China, OSCCA, 2006), Kuznyechik (Russia, FSB, 2015), Kalyna-128/256 (Ukraine, DSTU 7624:2014), BelT-256 (Belarus, STB 34.101.31) and SEED (South Korea, KISA, 1998). All seven share AES's 128-bit block size, but each was designed independently as a sovereign cryptographic standard for government and regulatory use. Camellia, SM4 and SEED are in ISO/IEC 18033-3 (SM4 via Amendment 1:2021); ARIA is standardized in KS X 1213 and RFC 5794 but not in 18033-3, the amendment that would have added Kuznyechik was withdrawn over its S-box design concerns, and neither Kalyna nor BelT is in 18033-3 or has an IETF cipher suite. The security model is symmetric block cipher: the same key encrypts and decrypts, with security grounded in the computational hardness of inverting the cipher without the key.
```

Full README: https://github.com/systemslibrarian/crypto-lab-world-ciphers/blob/HEAD/README.md

---

## AES Modes

- **slug**: `crypto-lab-aes-modes`
- **repo**: https://github.com/systemslibrarian/crypto-lab-aes-modes
- **live**: https://systemslibrarian.github.io/crypto-lab-aes-modes/
- **commit_sha**: `74cb8c3d6292e7fd38b8e848ebafbe56e8489f7e` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #2563eb
- **MISSING FIELDS**: verification

**Name (H1)**: AES Modes  — _read from index.html_

**Subtitle**: Block Cipher Modes · ECB · CBC · CTR · GCM · CCM  — _read from index.html_

**Description**: Encrypt the same plaintext under each AES mode side by side — watch ECB leak structure, flip CBC ciphertext bits, and run a live padding-oracle attack that recovers plaintext.  — _read from index.html_

**Why it matters**: The AES cipher is only as safe as the mode wrapped around it. Pick wrong and you leak plaintext structure, permit bit-flips, or hand an attacker full recovery via a padding oracle — while the key stays perfectly secret.  — _read from index.html_

**Card copy**: Compare ECB, CBC, CTR, OFB, CFB, GCM and CCM, run padding-oracle and nonce-reuse failures, then write a Python ECB distinguisher in the Challenge. Real WebCrypto.

**Chips**: AES · AES-GCM · AES-CBC · Authenticated Encryption

**Implements**: AES `src/attack-challenge/game.ts:36`, AES-CBC `src/cbc.ts:33`, AES-CCM `src/ccm.ts:148`, AES-CTR `src/compare.ts:124`, AES-GCM `src/compare.ts:134`, GHASH `src/forbidden.ts:99`

**Attacks shown**: Chosen-plaintext attack `src/reading.ts:70`, Ciphertext malleability `brief-extension.md:74`, IV reuse `src/cbc.ts:100`, Known-plaintext attack `index.html:579`, Nonce reuse `src/ctr.ts:114`, Padding oracle `src/cbc.ts:315`, Side-channel (unspecified) `src/reading.ts:50`

**References**: 3DES, AES-CFB, AES-ECB, AES-OFB, Ascon, ChaCha20, ChaCha20-Poly1305, HMAC, Poly1305, RC4, Serpent, TLS 1.3

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-46035-7_35` — first seen README.md:85 (2×)
- `10.1007/978-3-540-30556-9_27` — first seen README.md:80 (2×)
- `10.1007/s00145-008-9026-x` — first seen README.md:79 (2×)
- `10.1109/SFCS.1997.646128` — first seen README.md:88 (2×)
- `10.1109/sp.2013.42` — first seen README.md:87 (2×)
- `10.1145/3133956.3134027` — first seen README.md:84 (2×)
- `10.6028/nist.fips.197-upd1` — first seen README.md:77 (2×)
- `10.6028/nist.sp.800-38a` — first seen README.md:78 (2×)
- `10.6028/nist.sp.800-38c` — first seen README.md:83 (2×)
- `10.6028/nist.sp.800-38d` — first seen README.md:81 (2×)
- `doi.org/10.1007/3-540-46035-7_35` — first seen README.md:85 (2×)
- `doi.org/10.1007/978-3-540-30556-9_27` — first seen README.md:80 (2×)
- `doi.org/10.1007/s00145-008-9026-x` — first seen README.md:79 (2×)
- `doi.org/10.1109/SFCS.1997.646128` — first seen README.md:88 (2×)
- `doi.org/10.1109/sp.2013.42` — first seen README.md:87 (2×)
- `doi.org/10.1145/3133956.3134027` — first seen README.md:84 (2×)
- `doi.org/10.6028/nist.fips.197-upd1` — first seen README.md:77 (2×)
- `doi.org/10.6028/NIST.SP.800-38A` — first seen README.md:26 (3×)
- `doi.org/10.6028/nist.sp.800-38c` — first seen README.md:83 (2×)
- `doi.org/10.6028/nist.sp.800-38d` — first seen README.md:81 (2×)
- `ePrint 2005/007` — first seen index.html:536 (1×)
- `eprint.iacr.org/2005/007` — first seen index.html:536 (1×)
- `eprint.iacr.org/2016/475` — first seen index.html:718 (1×)
- `EUROCRYPT 2002` — first seen README.md:85 (2×)
- `FIPS 197` — first seen README.md:77 (4×)
- `NIST SP 800-38A` — first seen README.md:112 (5×)
- `NIST SP 800-38C` — first seen index.html:783 (3×)
- `NIST SP 800-38D` — first seen README.md:59 (8×)
- `RFC 3610` — first seen README.md:111 (14×)
- `RFC 7518` — first seen README.md:14 (1×)
- `rfc7518` — first seen README.md:14 (1×)
- `SP 800-38A` — first seen README.md:26 (6×)
- `SP 800-38D` — first seen README.md:59 (3×)

**README — What Can Go Wrong**:

```text
- **`ECB` pattern leakage:** identical plaintext blocks encrypt to identical ciphertext blocks, so message structure remains visible.
- **CBC padding oracle exposure:** if a system reveals whether `PKCS#7` padding is valid, an attacker can recover the plaintext byte by byte.
- **CBC bit-flipping:** without authentication, modifying one ciphertext block predictably changes bits in the next plaintext block.
- **`CTR` or `GCM` nonce reuse:** reusing the same `(key, nonce)` pair leaks relationships between messages, and in GCM can enable forgery attacks.
- **GCM tag truncation:** a truncated tag is worse than the naive "one guess in `2^t`" bound suggests. NIST SP 800-38D Appendix B states that with GCM "an adversary can choose tags that increase this probability, proportional to the total length of the ciphertext and AAD" — a targeted forgery succeeds with probability approximately `n/2^t`, where `n` counts every 128-bit block in the complete GHASH input: padded AAD, padded ciphertext, and the final block encoding both lengths. Each success leaks information about the GHASH subkey `H`, so later forgeries get easier. That is why 32- and 64-bit tags are confined to SP 800-38D Appendix C with hard caps on message length and invocation count, and why the UI marks 128-bit tags as the recommended choice.
```

**Claims tested** (e2e/claims.spec.ts, 23 test(s)):

- `OFB precomputation, measured access and unpadded length match independent AES-CTR` — e2e/claims.spec.ts:9
    - :13 `toHaveCount` expected `4` _(literal)_
    - :26 `toEqual` expected `independent` _(expression)_
    - :27 `toHaveText` expected `'4 logical AES block evaluations during generation; 64 bytes prepared.'` _(literal)_
    - :31 `toHaveText` expected `'0 logical AES block evaluations during XOR.'` _(literal)_
    - :33 `toEqual` expected `Buffer.from(message)` _(expression)_
    - :34 `toEqual` expected `bytes(blocks.join('')).subarray(0, pt.length)` _(expression)_
    - :35 `toHaveText` expected `'${pt.length} plaintext bytes → ${ct.length} OFB ciphertext bytes; CBC with PKCS#7: ${16 * (Math.floor(pt.length / 16) + 1)} bytes.'` _(expression)_
    - :38 `toHaveCount` expected `i` _(expression)_
    - :40 `toContainText` expected `'Block ${i}: OFB ${blocks.slice(0, i).length} logical AES block evaluations; CTR 1 logical AES block evaluation. OFB plaintext ${expected}; CTR plaintext ${expected}.'` _(expression)_
    - :43 `toHaveText` expected `iv` _(expression)_
    - :45 `toHaveText` expected `next` _(expression)_
    - :46 `toHaveCount` expected `4` _(literal)_
    - :48 `expect` expected _no expected value_ _(none)_
    - :49 `toContainText` expected `'Key size changed'` _(literal)_
- `OFB IV reuse exposes only the overlapping second plaintext` — e2e/claims.spec.ts:52
    - :58 `toContainText` expected `'${Math.min(Buffer.byteLength(a), Buffer.byteLength(b))} of ${Buffer.byteLength(b)} bytes'` _(expression)_
    - :61 `toBe` expected `Buffer.byteLength(a)` _(expression)_
    - :63 `toEqual` expected `common` _(expression)_
    - :64 `toEqual` expected `xor(Buffer.from(a).subarray(0, n), Buffer.from(b).subarray(0, n))` _(expression)_
    - :65 `toEqual` expected `Buffer.from(b).subarray(0, n)` _(expression)_
    - :66 `expect` expected _no expected value_ _(none)_
    - :67 `toHaveClass` expected `'ofb-alarm'` _(literal)_
    - :69 `expect` expected _no expected value_ _(none)_
- `OFB negative claim: valid decryption and matching length still allow an attacker modification` — e2e/claims.spec.ts:72
    - :75 `toHaveAttribute` expected `'data-verdict', 'modified'` _(expression)_
    - :77 `expect` expected _no expected value_ _(none)_
    - :81 `toEqual` expected `mask` _(expression)_
    - :83 `expect` expected _no expected value_ _(none)_
    - :84 `expect` expected _no expected value_ _(none)_
    - :85 `expect` expected _no expected value_ _(none)_
    - :86 `expect` expected _no expected value_ _(none)_
    - :88 `toContainText` expected `'1 plaintext bits changed; 60 bytes retained'` _(literal)_
- `OFB input errors, empty message and result retirement are honest` — e2e/claims.spec.ts:91
    - :93 `toContainText` expected `'found 2'` _(literal)_
    - :95 `toContainText` expected `'0 plaintext bytes → 0 OFB ciphertext bytes; CBC with PKCS#7: 16 bytes. Empty plaintext'` _(literal)_
    - :97 `toContainText` expected `'1–4'` _(literal)_
    - :98 `expect` expected _no expected value_ _(none)_
    - :99 `toBeDisabled` expected _no expected value_ _(none)_
- `OFB all new states have no WCAG A/AA violations or horizontal overflow at 320px` — e2e/claims.spec.ts:102
    - :107 `toEqual` expected `[]` _(expression)_
    - :108 `toBe` expected `true` _(expression)_
    - :122 `toBeVisible` expected _no expected value_ _(none)_
    - :127 `toContainText` expected `'Round trip: matches'` _(literal)_
    - :202 `expect` expected _no expected value_ _(none)_
    - :203 `toEqual` expected `result.expected` _(expression)_
    - :204 `toEqual` expected `result.actual` _(expression)_
    - :215 `toContainText` expected `'${leak} overlapping bytes recovered'` _(expression)_
    - :216 `toHaveCount` expected `Math.ceil(leak / 16)` _(expression)_
    - :217 `toHaveClass` expected `'cfb-alarm'` _(literal)_
    - :222 `toHaveAttribute` expected `'data-verdict', 'modified'` _(expression)_
    - :223 `toHaveClass` expected `'cfb-alarm'` _(literal)_
    - :226 `toHaveAttribute` expected `'data-verdict', 'pass'` _(expression)_
    - :228 `toHaveCount` expected `4` _(literal)_
    - :229 `toHaveCount` expected `0` _(literal)_
    - :230 `toContainText` expected `'DECRYPTED — AND MODIFIED'` _(literal)_
    - :231 `toContainText` expected `'CFB-128 gives confidentiality only: anyone who knows one plaintext block'` _(literal)_
    - :232 `toHaveText` expected `'Block 0: chosen'` _(literal)_
    - :233 `toHaveText` expected `'Block 1: garbled'` _(literal)_
- `CFB negative claim: all checks pass while known block is rewritten` — e2e/claims.spec.ts:236
- `CFB deletion independently recomputed: ${label}` — e2e/claims.spec.ts:245
    - :249 `toBeVisible` expected _no expected value_ _(none)_
    - :253 `toContainText` expected `'${shown.length} changed bytes'` _(expression)_
    - :254 `toBe` expected `true` _(expression)_
    - :255 `toEqual` expected `[1]` _(expression)_
    - :259 `toBe` expected `true` _(expression)_
- `CFB comparison strip independently recomputed for CFB-128, CBC and OFB` — e2e/claims.spec.ts:265
    - :267 `toBeVisible` expected _no expected value_ _(none)_
- `CFB acts 2, 4 and 5 stay CFB-128 when s=8 is selected` — e2e/claims.spec.ts:271
    - :274 `toBeVisible` expected _no expected value_ _(none)_
- `CFB bad IV length fails closed` — e2e/claims.spec.ts:280
    - :283 `toContainText` expected `'IV must have 32 hexadecimal characters; found 3.'` _(literal)_
    - :284 `expect` expected _no expected value_ _(none)_
- `CFB all-zero IV in the main field fails closed` — e2e/claims.spec.ts:286
    - :289 `toContainText` expected `'All-zero IV refused'` _(literal)_
    - :290 `expect` expected _no expected value_ _(none)_
- `CFB empty plaintext has empty ciphertext and zero AES evaluations` — e2e/claims.spec.ts:292
    - :294 `toContainText` expected `'0 plaintext bytes → 0 ciphertext bytes. 0 AES encryption evaluations to encrypt; 0 to decrypt.'` _(literal)_
    - :295 `toContainText` expected `'Empty plaintext produces empty ciphertext.'` _(literal)_
    - :296 `expect` expected _no expected value_ _(none)_
    - :297 `toHaveCount` expected `0` _(literal)_
- `CFB last-block flip changes only the chosen bit in that block` — e2e/claims.spec.ts:299
    - :303 `toContainText` expected `'Last block: no following block exists to garble.'` _(literal)_
    - :305 `toEqual` expected `[63]` _(expression)_
    - :306 `toBe` expected `1 << 3` _(expression)_
- `CFB delete index out of range fails closed` — e2e/claims.spec.ts:308
    - :312 `toContainText` expected `'Choose a byte index from 0 to ${length - 1}.'` _(expression)_
    - :313 `expect` expected _no expected value_ _(none)_
- `CFB Zerologon cancel is neutral and incomplete` — e2e/claims.spec.ts:315
    - :330 `toBe` expected `0` _(literal)_
    - :332 `toHaveAttribute` expected `'data-verdict', 'cancelled'` _(expression)_
    - :333 `toHaveClass` expected `'cfb-output'` _(literal)_
    - :334 `toContainText` expected `'Incomplete'` _(literal)_
    - :335 `toBeEnabled` expected _no expected value_ _(none)_
- `CFB wrong known block reports the failed chosen-block check` — e2e/claims.spec.ts:337
    - :340 `toContainText` expected `'typed known block is wrong'` _(literal)_
    - :341 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :342 `toHaveText` expected `'Block 0: differs from chosen'` _(literal)_
- `CFB chosen block not 16 bytes fails closed` — e2e/claims.spec.ts:344
    - :346 `toHaveAttribute` expected `'data-verdict', 'modified'` _(expression)_
    - :348 `toContainText` expected `'Known and chosen blocks must each be 16 bytes; found 16 and 5.'` _(literal)_
    - :349 `toHaveAttribute` expected `'data-verdict'` _(literal)_
    - :350 `toHaveCount` expected `0` _(literal)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :368 `toEqual` expected `before` _(expression)_
    - :369 `toHaveText` expected `notice!` _(expression)_
    - :371 `expect` expected _no expected value_ _(none)_
    - :372 `toContainText` expected `'previous CFB results retired'` _(literal)_
    - :374 `toHaveAttribute` expected `'data-verdict'` _(literal)_
    - :375 `toHaveClass` expected `'cfb-output'` _(literal)_
    - :377 `expect` expected _no expected value_ _(none)_
- `CFB chosen equals known gives an unchanged non-alarm verdict` — e2e/claims.spec.ts:381
    - :386 `toHaveAttribute` expected `'data-verdict', 'unchanged'` _(expression)_
    - :387 `toHaveClass` expected `'cfb-output'` _(literal)_
    - :388 `toContainText` expected `'Nothing changed'` _(literal)_
    - :389 `toContainText` expected `'DECRYPTED — AND MODIFIED'` _(literal)_
    - :390 `toContainText` expected `'garbled'` _(literal)_
    - :391 `toHaveCount` expected `4` _(literal)_
    - :392 `toHaveCount` expected `0` _(literal)_
    - :393 `toHaveText` expected `'Block 0: chosen, unchanged'` _(literal)_
    - :394 `toHaveText` expected `'Block 1: unchanged'` _(literal)_
- `CFB IV reuse prefix matches actual first differing block` — e2e/claims.spec.ts:397
- `CFB identical overlapping plaintext leaks the whole overlap` — e2e/claims.spec.ts:400
    - :407 `toContainText` expected `'Identical over the overlap: the whole ${n}-byte overlap leaks'` _(expression)_
    - :408 `toContainText` expected `'first differing block'` _(literal)_
- `CFB mirror-image CBC button opens the CBC tab` — e2e/claims.spec.ts:410
    - :412 `toBeVisible` expected _no expected value_ _(none)_
    - :413 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :414 `expect` expected _no expected value_ _(none)_
    - :415 `toBeHidden` expected _no expected value_ _(none)_
    - :420 `toEqual` expected `[]` _(expression)_
- `CFB zero-IV hit is independently checked, with alarm verdict` — e2e/claims.spec.ts:423
    - :425 `expect` expected _no expected value_ _(none)_
- `the ECB panel paraphrases SP 800-38A §6.1 rather than overstating it` — e2e/claims.spec.ts:427
    - :439 `toHaveCount` expected `1` _(literal)_
    - :440 `toContainText` expected `'is undesirable in a particular application, the ECB mode should not be used'` _(literal)_
    - :441 `toHaveCount` expected `0` _(literal)_
    - :442 `toHaveCount` expected `0` _(literal)_
    - :444 `toHaveCount` expected `1` _(literal)_
    - :445 `toContainText` expected `'The draft is not final'` _(literal)_

**Mutation records** (7 file(s)):

- `docs/evidence/attack-challenger-mutations.json` (28014 bytes)
- `mutation-evidence-cfb.json` (36876 bytes)
- `mutation-evidence.json` (7203 bytes)
- `scripts/attack-challenger-mutations.json` (11693 bytes)
- `scripts/check-attack-mutations.mjs` (9350 bytes)
- `scripts/check-cfb-mutations.mjs` (7732 bytes)
- `scripts/check-ofb-mutations.mjs` (4458 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25793 bytes):

```markdown
## What It Is

CFB-128 and CFB-8 extend the stream-mode comparison with ciphertext feedback, error propagation, segment resynchronisation, IV-reuse leakage and a known-block rewrite. These are confidentiality-only modes.

This project is an interactive demo of `AES-128` and `AES-256` used with `ECB`, `CBC`, `CTR`, `OFB`, `CFB`, `GCM`, and `CCM`, along with a live CBC padding oracle attack. AES is a **symmetric** block cipher, and the mode determines whether you get confidentiality only (`ECB`, `CBC`, `CTR`, `OFB`, `CFB`) or authenticated encryption (`GCM`, `CCM`). These modes solve the practical problem of encrypting messages longer than one block while handling IVs/nonces and, in the AEAD cases, integrity for ciphertext and `AAD`. The demo is educational: it shows real behavior and failure cases, but it is not a new cryptographic protocol.
```

Full README: https://github.com/systemslibrarian/crypto-lab-aes-modes/blob/HEAD/README.md

---

## Educational RSA

- **slug**: `crypto-lab-rsa-educational`
- **repo**: https://github.com/systemslibrarian/crypto-lab-rsa-educational
- **live**: https://systemslibrarian.github.io/crypto-lab-rsa-educational/
- **commit_sha**: `efbb3f133dab7f8a1876f58e553e84f012db0b5b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | SIGNATURES  ·  **level**: intermediate  ·  **--accent**: #f59e0b
- **MISSING FIELDS**: verification

**Name (H1)**: RSA  — _read from src/main.ts_

**Subtitle**: Public-Key Cryptosystem · multiply-easy / factor-hard trapdoor  — _read from src/main.ts_

**Description**: Generate a key (n, φ, e, d) from real small primes, then encrypt, decrypt, and sign step by step. Compare the small-key example with a model estimate for a well-generated 2048-bit modulus.  — _read from src/main.ts_

**Why it matters**: RSA can encrypt short secrets with a scheme such as RSA-OAEP or sign data with a scheme such as RSASSA-PSS. TLS 1.3 uses RSA for signatures when an RSA key is selected. Each use needs an appropriate scheme and sound keys. Factoring the modulus breaks the key, but breaking it is not known to require factoring, and RSA can fail in other ways.  — _read from src/main.ts_

**Card copy**: RSA on small real numbers: make keys, encrypt, decrypt and sign. Factor a weak key live, see the projected 2048-bit factoring cost, and compare real RSA-OAEP. All the math runs in your browser.

**Chips**: RSA · Key Generation · Modular Exponentiation · OAEP

**Implements**: RSA `src/rsa/textbook.ts:21`, RSA-OAEP `src/rsa/oaep.ts:18`

**Attacks shown**: Ciphertext malleability `README.md:19`, Factoring `src/main.ts:39`, Key recovery `README.md:48`

**Comment-only (named in code comments, not executed)**: Floyd cycle finding `src/rsa/factor.ts:55`, Miller–Rabin `src/rsa/bigint-math.ts:81`

**References**: Dilithium, ECDSA, Ed25519, Kyber, ML-DSA, ML-KEM, Miller–Rabin, RSA-PSS, SHA-256, Shor's algorithm, TLS 1.3, X25519

**Standards body**: IETF

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/11894063_27` — first seen README.md:123 (2×)
- `10.1007/3-540-44448-3_3` — first seen README.md:118 (2×)
- `10.1016/0022-0000(84` — first seen README.md:117 (2×)
- `10.1145/3133956.3133969` — first seen README.md:122 (2×)
- `10.17487/rfc8017` — first seen README.md:120 (3×)
- `10.21236/ada606588` — first seen README.md:116 (3×)
- `10.48550/arxiv.1802.03367` — first seen README.md:119 (2×)
- `ASIACRYPT 2000` — first seen README.md:118 (2×)
- `doi.org/10.1007/11894063_27` — first seen README.md:123 (2×)
- `doi.org/10.1007/3-540-44448-3_3` — first seen README.md:118 (2×)
- `doi.org/10.1016/0022-0000(84` — first seen README.md:117 (2×)
- `doi.org/10.1145/3133956.3133969` — first seen README.md:122 (2×)
- `doi.org/10.17487/rfc8017` — first seen README.md:120 (2×)
- `doi.org/10.21236/ada606588` — first seen README.md:116 (2×)
- `doi.org/10.48550/arxiv.1802.03367` — first seen README.md:119 (2×)
- `eprint.iacr.org/2012/369` — first seen README.md:121 (2×)
- `FIPS 140-3` — first seen README.md:44 (1×)
- `FIPS 186-5` — first seen README.md:71 (1×)
- `NIST IR 8547` — first seen README.md:24 (1×)
- `NIST SP 800-57` — first seen README.md:71 (2×)
- `RFC 7518` — first seen README.md:54 (1×)
- `RFC 8017` — first seen README.md:34 (8×)
- `RFC 8551` — first seen README.md:52 (2×)
- `RFC 9846` — first seen README.md:71 (1×)
- `rfc8017` — first seen README.md:41 (4×)
- `rfc8551` — first seen README.md:52 (2×)
- `rfc9846` — first seen README.md:71 (2×)

**README — What Can Go Wrong**:

```text
- **The teaching text encoding is limited** — the encrypt/decrypt playground packs up to eight ASCII characters (codes 0–127) from one line in base-256. Longer or multi-line entries stay in the field and stop the calculation. Non-ASCII text and a leading NUL (zero byte) are visibly rejected: an integer alone cannot preserve leading zero bytes. Empty text maps to zero, and the packed integer must still be smaller than `n`. This encoding is for inspecting textbook RSA arithmetic; it is not a general message format.
- **Textbook (unpadded) RSA is deterministic** — under the same public key, equal plaintext representatives give equal ciphertexts and equal ciphertexts imply equal representatives. Section 7 of the demo shows this directly, then contrasts it with randomized RSA-OAEP. For RSA-OAEP, the display shows each ciphertext prefix and the Copy button copies the complete ciphertext as hexadecimal. If the browser refuses clipboard access, the complete value appears for manual copying. The comparison uses a 2048-bit RSA key with SHA-256. RFC 8017 §7.1.1 limits that profile to 190 input bytes, so a real protocol typically uses public-key encryption for short key material. [PKCS #1 v2.2 §7](https://www.rfc-editor.org/rfc/rfc8017.html#section-7) requires OAEP support for new RSA encryption applications and retains RSAES-PKCS1-v1_5 for compatibility.
- **Textbook RSA is malleable** — for raw RSA under the same public key, multiplying ciphertexts modulo the public modulus `n` gives a ciphertext for the product of the message representatives modulo `n`. The lesson uses the private key to decrypt and check the result. OAEP changes the message representation before RSA. The RSA operation remains multiplicative on the encoded integers, but the decoded result does not give a predictable product of the original messages.
- **Key generation matters.** The timing shown belongs to the small example selected in the browser. The 2048-bit card displays a heuristic estimate for a well-generated modulus. Modulus length alone cannot establish that a particular key is strong. The projection is not a hardware benchmark. The RSA-704 team in 2012 estimated about 500 CPU-years for sieving alone.
- **Small public exponent without padding** — `e = 3` on an unpadded short message sent to several recipients leaks the plaintext via the Chinese Remainder Theorem and an integer cube root (Håstad's broadcast attack). A small public exponent alone is not a mathematical break. The lab models arithmetic and protocol choices; it does not assess resistance to timing or power leakage. Constant-time private operations and blinding address specific implementation risks, as illustrated by [OpenSSL’s FIPS 140-3 security policy, §12.1](https://csrc.nist.gov/CSRC/media/projects/cryptographic-module-validation-program/documents/security-policies/140sp5586.pdf#page=93).
- **RSA signatures require a specified encoding.** [PKCS #1 v2.2 §8](https://www.rfc-editor.org/rfc/rfc8017.html#section-8) requires RSASSA-PSS in new applications and retains RSASSA-PKCS1-v1_5 for compatibility. The classroom sign/verify panel uses raw RSA with a toy digest. It rejects altered text when the reduced digests differ. A collision can leave the arithmetic check unchanged.
- **RSA key transport lacks forward secrecy.** A later compromise of the RSA decryption key can expose recorded RSA key-transport sessions. An RSA signature can instead authenticate ephemeral (EC)DHE. In that case, later compromise of the signing key alone does not recover past session keys. Fault tolerance helps control errors in a quantum calculation. Q-Day for RSA would also require enough capacity and speed to compromise deployed RSA keys in practice.
```

**Claims tested** (e2e/claims.spec.ts, 46 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:87
    - :87 `toHaveClass` expected `/ok/` _(regex)_
- `the OAEP control separates its expected rate from a finite batch score` — e2e/claims.spec.ts:90
    - :92 `toContainText` expected `'Your score is the percentage of games in which your program named the right message.'` _(literal)_
    - :93 `toContainText` expected `'a short batch can end a little above or below 50%'` _(literal)_
    - :97 `expect` expected _no expected value_ _(none)_
    - :98 `toBeVisible` expected _no expected value_ _(none)_
    - :99 `toContainText` expected `'About 50% (signed advantage about 0).'` _(literal)_
    - :100 `toContainText` expected `'A batch of 20 games usually ends between 30% and 70%.'` _(literal)_
    - :103 `toEqual` expected `[]` _(expression)_
- `generated key is internally consistent: n = p·q, φ = (p−1)(q−1), e·d ≡ 1 mod φ` — e2e/claims.spec.ts:108
    - :112 `toBe` expected `k.p.toString()` _(expression)_
    - :113 `toBe` expected `k.q.toString()` _(expression)_
    - :114 `toBe` expected `k.e.toString()` _(expression)_
    - :116 `toBe` expected `k.p * k.q` _(expression)_
    - :117 `toBe` expected `(k.p - 1n) * (k.q - 1n)` _(expression)_
    - :118 `toBe` expected `1n` _(expression)_
    - :121 `toBe` expected `'1'` _(literal)_
    - :122 `toContainText` expected `'valid keypair generated'` _(literal)_
- `the key diagram distinguishes the public modulus from the private exponent` — e2e/claims.spec.ts:125
    - :127 `toBeVisible` expected _no expected value_ _(none)_
    - :128 `toBeVisible` expected _no expected value_ _(none)_
    - :129 `toContainText` expected `'The modulus n is shared with the public key. The private exponent d is secret.'` _(literal)_
    - :132 `toEqual` expected `[]` _(expression)_
- `the key survives an actual round trip: 42^e^d ≡ 42 (mod n)` — e2e/claims.spec.ts:135
    - :138 `toBe` expected `probe` _(expression)_
- `prime 2 is labelled as classroom arithmetic and an unavailable exponent is explained` — e2e/claims.spec.ts:141
    - :147 `toHaveCount` expected `0` _(literal)_
    - :149 `toContainText` expected `'No exponent fits 1 < e < φ(n) = 2'` _(literal)_
    - :150 `toContainText` expected `'still use the generated key n = ${original.n}'` _(expression)_
    - :151 `toHaveCount` expected `0` _(literal)_
    - :156 `toEqual` expected `{ p: 2n, q: 5n, n: 10n, phi: 4n, e: 3n, d: 3n }` _(expression)_
    - :157 `toBe` expected `2n` _(expression)_
    - :158 `toContainText` expected `'RFC 8017 requires distinct odd primes.'` _(literal)_
    - :162 `toEqual` expected `[]` _(expression)_
- `rolling random primes produces a different but still-consistent key` — e2e/claims.spec.ts:165
    - :168 `toHaveClass` expected `/ok/` _(regex)_
    - :171 `toBe` expected `before.n` _(expression)_
    - :172 `toBe` expected `after.p * after.q` _(expression)_
    - :173 `toBe` expected `(after.p - 1n) * (after.q - 1n)` _(expression)_
    - :174 `toBe` expected `1n` _(expression)_
    - :175 `toBe` expected `'1'` _(literal)_
- `repeated prime is rejected, says why, and links forward to the break panel` — e2e/claims.spec.ts:180
    - :184 `toHaveClass` expected `/bad/` _(regex)_
    - :185 `toContainText` expected `'p and q must be distinct'` _(literal)_
    - :187 `toHaveAttribute` expected `'href', '#breaks'` _(expression)_
    - :189 `toHaveCount` expected `0` _(literal)_
- `a composite p is rejected before any key exists` — e2e/claims.spec.ts:192
    - :197 `toHaveClass` expected `/bad/` _(regex)_
    - :198 `toContainText` expected `'is not prime'` _(literal)_
    - :199 `toHaveCount` expected `0` _(literal)_
- `oversized and non-integer prime inputs fail closed before expensive work` — e2e/claims.spec.ts:202
    - :204 `toHaveAttribute` expected `'max', '65537'` _(expression)_
    - :207 `toHaveCount` expected `0` _(literal)_
    - :209 `toHaveClass` expected `/bad/` _(regex)_
    - :210 `toContainText` expected `'p must be at most 65,537'` _(literal)_
    - :211 `toHaveCount` expected `0` _(literal)_
    - :214 `toHaveCount` expected `0` _(literal)_
    - :216 `toContainText` expected `'p must be a whole decimal integer'` _(literal)_
    - :217 `toHaveCount` expected `0` _(literal)_
- `encrypt/decrypt round trip agrees with independently recomputed modexp` — e2e/claims.spec.ts:222
    - :231 `toBe` expected `BigInt('H'.charCodeAt(0)) * 256n + BigInt('i'.charCodeAt(0))` _(expression)_
    - :232 `toContainText` expected `'m = ${m}'` _(expression)_
    - :233 `toHaveText` expected `['72', '105']` _(expression)_
    - :235 `toBe` expected `modexp(m, k.e, k.n)` _(expression)_
    - :236 `toBe` expected `m` _(expression)_
    - :237 `toHaveClass` expected `/good/` _(regex)_
    - :238 `toContainText` expected `'"Hi"'` _(literal)_
- `unsupported text is visibly rejected, clears stale output, and recovers` — e2e/claims.spec.ts:241
    - :243 `toContainText` expected `'ASCII'` _(literal)_
    - :246 `toHaveClass` expected `/bad/` _(regex)_
    - :247 `toContainText` expected `'ASCII only'` _(literal)_
    - :248 `toHaveCount` expected `0` _(literal)_
    - :254 `toContainText` expected `'leading NUL'` _(literal)_
    - :255 `toHaveCount` expected `0` _(literal)_
    - :257 `toHaveClass` expected `/warn/` _(regex)_
    - :258 `toContainText` expected `'"Hi"'` _(literal)_
- `RSA recovered text and round-trip previews preserve significant whitespace` — e2e/claims.spec.ts:261
    - :268 `toBe` expected `packed` _(expression)_
    - :269 `toBe` expected `modexp(packed, key.e, key.n)` _(expression)_
    - :270 `toBe` expected `'${packed} → ${JSON.stringify(input)}'` _(expression)_
    - :271 `toBe` expected `JSON.stringify(input)` _(expression)_
    - :272 `toBe` expected `JSON.stringify(input)` _(expression)_
    - :276 `toEqual` expected `[]` _(expression)_
- `long pasted RSA messages remain visible and clear stale evidence` — e2e/claims.spec.ts:279
    - :283 `toContainText` expected `'"Hi"'` _(literal)_
    - :288 `toHaveValue` expected `example` _(expression)_
    - :289 `toContainText` expected `'at most 8 characters'` _(literal)_
    - :290 `toHaveCount` expected `0` _(literal)_
    - :291 `toHaveCount` expected `0` _(literal)_
    - :294 `toContainText` expected `'"A"'` _(literal)_
    - :297 `toEqual` expected `[]` _(expression)_
- `a pasted RSA line break stays visible and never encrypts joined text` — e2e/claims.spec.ts:300
    - :304 `toContainText` expected `'"Hi"'` _(literal)_
    - :309 `toHaveValue` expected `'A\n'` _(literal)_
    - :310 `expect` expected _no expected value_ _(none)_
    - :311 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :312 `toContainText` expected `'Use a single line'` _(literal)_
    - :313 `expect` expected _no expected value_ _(none)_
    - :314 `toHaveCount` expected `0` _(literal)_
    - :315 `toHaveCount` expected `0` _(literal)_
    - :318 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :319 `toContainText` expected `'"AB"'` _(literal)_
    - :320 `expect` expected _no expected value_ _(none)_
    - :321 `expect` expected _no expected value_ _(none)_
    - :324 `toEqual` expected `[]` _(expression)_
- `changing the message changes the ciphertext and still round-trips` — e2e/claims.spec.ts:327
    - :333 `toHaveText` expected `before.toString()` _(expression)_
    - :336 `toBe` expected `BigInt('Z'.charCodeAt(0)) * 256n + BigInt('z'.charCodeAt(0))` _(expression)_
    - :337 `toBe` expected `modexp(m, k.e, k.n)` _(expression)_
    - :338 `toBe` expected `m` _(expression)_
- `a message that will not fit under n is refused with the range reason` — e2e/claims.spec.ts:341
    - :344 `expect` expected _no expected value_ _(none)_
    - :347 `toHaveClass` expected `/bad/` _(regex)_
    - :348 `toContainText` expected `'is not in range'` _(literal)_
    - :349 `toHaveCount` expected `0` _(literal)_
- `square-and-multiply operation counts add up to the total the page advertises` — e2e/claims.spec.ts:352
    - :358 `expect` expected _no expected value_ _(none)_
    - :362 `toBe` expected `total` _(expression)_
    - :366 `toBe` expected `3` _(literal)_
    - :369 `toBe` expected `2` _(literal)_
    - :370 `toBe` expected `2` _(literal)_
    - :371 `toHaveCount` expected `2` _(literal)_
    - :372 `toHaveCount` expected `2` _(literal)_
    - :379 `toBe` expected `k.e.toString(2).length` _(expression)_
    - :380 `toBe` expected `[...k.e.toString(2)].filter((b) => b === '1').length` _(expression)_
    - :381 `toBe` expected `real[3]` _(expression)_
    - :382 `toBe` expected `Number(k.e)` _(expression)_
    - :384 `expect` expected _no expected value_ _(none)_
    - :385 `toHaveCount` expected `k.e.toString(2).length` _(expression)_
- `the square-and-multiply trace identifies which result uses the active key` — e2e/claims.spec.ts:388
    - :392 `toBe` expected `3n` _(expression)_
    - :396 `toBe` expected `ciphertext` _(expression)_
    - :400 `toHaveText` expected `'This example uses e = 3 and gives ${shortExample}. Choose e = ${k.e} to trace the ciphertext above.'` _(expression)_
    - :401 `toBe` expected `ciphertext.toString()` _(expression)_
    - :405 `expect` expected _no expected value_ _(none)_
    - :406 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
    - :407 `toHaveText` expected `'This trace uses the active key and gives the ciphertext above: ${ciphertext}.'` _(expression)_
    - :408 `toEqual` expected `[]` _(expression)_
- `the introduction separates RSA encryption from signatures` — e2e/claims.spec.ts:413
    - :416 `toContainText` expected `/encrypt short secrets with a scheme such as RSA-OAEP/` _(regex)_
    - :417 `toContainText` expected `/sign data with a scheme such as RSASSA-PSS/` _(regex)_
    - :418 `toContainText` expected `/TLS 1.3 uses RSA for signatures/` _(regex)_
- `the round-trip picture shows real values that close the loop` — e2e/claims.spec.ts:421
    - :424 `toHaveCount` expected `5` _(literal)_
    - :430 `toBe` expected `modexp(m, k.e, k.n)` _(expression)_
    - :431 `toBe` expected `m` _(expression)_
    - :433 `toHaveClass` expected `/ok/` _(regex)_
    - :434 `toHaveClass` expected `/ok/` _(regex)_
    - :435 `toHaveText` expected `'"Hi"'` _(literal)_
    - :442 `toContainText` expected `'The current message has no round-trip result'` _(literal)_
    - :443 `toHaveCount` expected `0` _(literal)_
    - :445 `expect` expected _no expected value_ _(none)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :447 `toHaveText` expected `'m = 65'` _(literal)_
    - :448 `toHaveText` expected `'c = ${modexp(65n, k.e, k.n)}'` _(expression)_
    - :449 `toHaveText` expected `'"A"'` _(literal)_
    - :450 `expect` expected _no expected value_ _(none)_
- `the mod-n clock identity e·d = k·φ + 1 is arithmetically true, not decorative` — e2e/claims.spec.ts:454
    - :459 `toBe` expected `k.e * k.d` _(expression)_
    - :464 `expect` expected _no expected value_ _(none)_
    - :467 `toBe` expected `product` _(expression)_
    - :468 `toBe` expected `k.phi` _(expression)_
    - :469 `toBe` expected `1n` _(expression)_
    - :470 `toBe` expected `ed` _(expression)_
- `the clock explains a non-coprime RSA representative without applying Euler directly` — e2e/claims.spec.ts:475
    - :484 `toContainText` expected `'gcd(72, 93) = 3'` _(literal)_
    - :485 `toContainText` expected `'Euler’s theorem modulo n does not apply'` _(literal)_
    - :486 `toContainText` expected `'modulo 3 are 0 and 0; modulo 31 they are 10 and 10'` _(literal)_
    - :487 `toContainText` expected `'c = 51'` _(literal)_
    - :488 `toHaveCount` expected `2` _(literal)_
    - :491 `toEqual` expected `[]` _(expression)_
- `an untampered signature verifies, and the page shows the two values that matched` — e2e/claims.spec.ts:494
    - :499 `toBe` expected `expected` _(expression)_
    - :500 `toHaveClass` expected `/good/` _(regex)_
    - :501 `toContainText` expected `'Signature VALID'` _(literal)_
    - :507 `toBe` expected `digest` _(expression)_
    - :508 `toBe` expected `digest` _(expression)_
- `tampering after signing fails verification and says why` — e2e/claims.spec.ts:511
    - :515 `toContainText` expected `'Signature VALID'` _(literal)_
    - :516 `toHaveAttribute` expected `'aria-atomic', 'true'` _(expression)_
    - :522 `toHaveClass` expected `/bad/` _(regex)_
    - :523 `toContainText` expected `'the delivered text’s digest differs'` _(literal)_
    - :524 `expect` expected _no expected value_ _(none)_
    - :525 `toBe` expected `true` _(expression)_
    - :526 `toBeVisible` expected _no expected value_ _(none)_
    - :528 `toBe` expected `signatureBefore` _(expression)_
    - :529 `toContainText` expected `'(altered)'` _(literal)_
    - :532 `toBe` expected `expected` _(expression)_
    - :536 `toHaveClass` expected `/good/` _(regex)_
    - :537 `toContainText` expected `'Signature VALID'` _(literal)_
    - :540 `toEqual` expected `[]` _(expression)_
- `editing the signed message re-signs rather than reusing a stale signature` — e2e/claims.spec.ts:543
    - :547 `toHaveText` expected `before.toString()` _(expression)_
    - :548 `toHaveClass` expected `/good/` _(regex)_
- `factoring the weak key really recovers p, q and d — checked against n` — e2e/claims.spec.ts:553
    - :559 `toContainText` expected `'KEY BROKEN'` _(literal)_
    - :563 `toBe` expected `k.n` _(expression)_
    - :564 `toEqual` expected `new Set([k.p, k.q])` _(expression)_
    - :568 `toBe` expected `1n` _(expression)_
    - :572 `toBe` expected `modexp(42n % k.n, k.e, k.n)` _(expression)_
    - :573 `toBe` expected `42n % k.n` _(expression)_
    - :574 `toBe` expected `recovered` _(expression)_
    - :577 `expect` expected _no expected value_ _(none)_
    - :579 `toMatch` expected `/Strategy: (trial-division|pollard-rho), \d+ iterations/` _(regex)_
- `the 2048-bit card distinguishes model estimates from observed factoring` — e2e/claims.spec.ts:582
    - :584 `toHaveText` expected `'2048-bit modulus model'` _(literal)_
    - :585 `toContainText` expected `'MODEL ESTIMATE — factoring was not run'` _(literal)_
    - :586 `toHaveClass` expected `/good/` _(regex)_
    - :587 `toBeDisabled` expected _no expected value_ _(none)_
    - :588 `toContainText` expected `'without measuring an implementation, hardware or parallelism'` _(literal)_
    - :589 `toBeVisible` expected _no expected value_ _(none)_
    - :590 `toContainText` expected `'500 CPU-years for sieving alone'` _(literal)_
    - :591 `toBeVisible` expected _no expected value_ _(none)_
    - :596 `toEqual` expected `[]` _(expression)_
- `textbook RSA is shown to be deterministic — the same two ciphertexts, byte for byte` — e2e/claims.spec.ts:601
    - :605 `toBe` expected `c2` _(expression)_
    - :609 `toBe` expected `modexp(m, k.e, k.n)` _(expression)_
    - :612 `toHaveClass` expected `/bad/` _(regex)_
    - :613 `toContainText` expected `'Identical ciphertexts under the same key reveal equal message representatives.'` _(literal)_
    - :614 `toContainText` expected `'unexpected'` _(literal)_
- `RSA scheme guidance distinguishes OAEP support from profile requirements` — e2e/claims.spec.ts:617
    - :620 `toContainText` expected `'With the public modulus n'` _(literal)_
    - :621 `toContainText` expected `'Enc(a)·Enc(b) mod n = Enc(a·b mod n)'` _(literal)_
    - :622 `toContainText` expected `'The lesson uses the private key to decrypt and check the result.'` _(literal)_
    - :623 `toContainText` expected `'Use the RSA scheme specified by your protocol'` _(literal)_
    - :624 `toContainText` expected `'requires OAEP support for new RSA encryption applications'` _(literal)_
    - :625 `toContainText` expected `'2048-bit WebCrypto key with SHA-256'` _(literal)_
    - :626 `toContainText` expected `'256 − 2 × 32 − 2 = 190 bytes'` _(literal)_
    - :627 `toContainText` expected `'The limit counts encoded bytes'` _(literal)_
    - :628 `toHaveAttribute` expected `'href',` _(expression)_
    - :630 `toContainText` expected `'retains RSAES-PKCS1-v1_5 for compatibility'` _(literal)_
    - :631 `toHaveAttribute` expected `'href',` _(expression)_
    - :635 `toEqual` expected `[]` _(expression)_
- `real RSA-OAEP is shown to be randomized — two runs, two ciphertexts` — e2e/claims.spec.ts:638
    - :640 `expect` expected _no expected value_ _(none)_
    - :644 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :648 `toBe` expected `b` _(expression)_
    - :649 `toMatch` expected `/^[0-9a-f]{64}…$/` _(regex)_
    - :650 `toMatch` expected `/^[0-9a-f]{64}…$/` _(regex)_
    - :652 `toBe` expected `true` _(expression)_
    - :653 `toHaveClass` expected `/ok/` _(regex)_
    - :654 `toContainText` expected `'The two ciphertexts differ in this run.'` _(literal)_
    - :655 `toContainText` expected `'fresh, unpredictable randomness'` _(literal)_
    - :656 `toContainText` expected `'Comparing two outputs cannot establish security.'` _(literal)_
    - :657 `toContainText` expected `'A random seed can repeat.'` _(literal)_
    - :658 `toContainText` expected `'unexpected'` _(literal)_
    - :664 `toEqual` expected `[]` _(expression)_
- `equal OAEP outputs report a match throughout the result` — e2e/claims.spec.ts:667
    - :678 `toContainText` expected `'The two ciphertexts matched in this run.'` _(literal)_
    - :679 `toHaveClass` expected `/ok/` _(regex)_
    - :680 `toBeVisible` expected _no expected value_ _(none)_
    - :681 `toContainText` expected `'The cause of the match remains undetermined.'` _(literal)_
    - :682 `toContainText` expected `'Comparing two outputs cannot establish security.'` _(literal)_
- `OAEP copy returns each complete ciphertext rather than its displayed prefix` — e2e/claims.spec.ts:685
    - :703 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :707 `toMatch` expected `/^[0-9a-f]{512}$/` _(regex)_
    - :708 `toHaveText` expected `full!.slice(0, 64) + '…'` _(expression)_
    - :711 `toBe` expected `full` _(expression)_
    - :712 `expect` expected _no expected value_ _(none)_
    - :713 `toBeVisible` expected _no expected value_ _(none)_
- `RSA challenge outcome labels identify which message was encrypted` — e2e/claims.spec.ts:717
    - :721 `toBeVisible` expected _no expected value_ _(none)_
    - :722 `toBeVisible` expected _no expected value_ _(none)_
    - :725 `toBeVisible` expected _no expected value_ _(none)_
    - :726 `toBeVisible` expected _no expected value_ _(none)_
    - :727 `toHaveCount` expected `0` _(literal)_
- `clipboard refusal leaves the full OAEP value available for manual copying` — e2e/claims.spec.ts:731
    - :742 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :746 `expect` expected _no expected value_ _(none)_
    - :748 `toHaveText` expected `new RegExp('^${prefix}[0-9a-f]{448}$')` _(expression)_
    - :749 `expect` expected _no expected value_ _(none)_
    - :752 `toEqual` expected `[]` _(expression)_
- `an OAEP rerun clears old evidence and is independent of the textbook key` — e2e/claims.spec.ts:755
    - :761 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :767 `toHaveClass` expected `/ok/` _(regex)_
    - :768 `toEqual` expected `priorCiphertexts` _(expression)_
    - :785 `toHaveAttribute` expected `'data-oaep-waiting', 'true'` _(expression)_
    - :786 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :787 `expect` expected _no expected value_ _(none)_
    - :788 `toHaveCount` expected `0` _(literal)_
    - :789 `toContainText` expected `'existing 2048-bit'` _(literal)_
    - :791 `toHaveCount` expected `0` _(literal)_
    - :796 `toEqual` expected `[]` _(expression)_
    - :798 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :799 `toBeEnabled` expected _no expected value_ _(none)_
    - :800 `toContainText` expected `'The two ciphertexts differ in this run.'` _(literal)_
    - :801 `toEqual` expected `priorCiphertexts` _(expression)_
- `the malleability forgery is real: Enc(a)·Enc(b) decrypts to a·b` — e2e/claims.spec.ts:804
    - :819 `toBe` expected `modexp(a, k.e, k.n)` _(expression)_
    - :820 `toBe` expected `modexp(b, k.e, k.n)` _(expression)_
    - :821 `toBe` expected `(ca * cb) % k.n` _(expression)_
    - :822 `toBe` expected `(a * b) % k.n` _(expression)_
    - :823 `toBe` expected `recovered` _(expression)_
    - :826 `toHaveClass` expected `/bad/` _(regex)_
    - :827 `toContainText` expected `'Decryption gives a·b mod n = ${a}·${b} mod ${k.n} = ${(a * b) % k.n}'` _(expression)_
    - :828 `toContainText` expected `'unexpected'` _(literal)_
- `every numbered section the README promises is present and reachable` — e2e/claims.spec.ts:833
    - :835 `toBeVisible` expected _no expected value_ _(none)_
    - :838 `toContainText` expected `'never use raw RSA'` _(literal)_
    - :839 `toContainText` expected `'FNV-1a toy hash'` _(literal)_
- `a new key propagates to every downstream panel` — e2e/claims.spec.ts:842
    - :849 `toHaveClass` expected `/ok/` _(regex)_
    - :852 `toBe` expected `251n * 241n` _(expression)_
    - :855 `toBe` expected `modexp(m, k.e, k.n)` _(expression)_
    - :856 `toBe` expected `encBefore` _(expression)_
    - :857 `toBe` expected `signBefore` _(expression)_
    - :860 `toContainText` expected `'n = ${k.n}'` _(expression)_
- `neither the hero nor the first panel pins RSA entirely on factoring` — e2e/claims.spec.ts:863
    - :870 `expect` expected _no expected value_ _(none)_
    - :871 `expect` expected _no expected value_ _(none)_
    - :872 `expect` expected _no expected value_ _(none)_
    - :875 `expect` expected _no expected value_ _(none)_
    - :876 `expect` expected _no expected value_ _(none)_
- `key parameters become a draft until Generate succeeds` — e2e/claims.spec.ts:879
    - :883 `toContainText` expected `'Inputs changed'` _(literal)_
    - :884 `toContainText` expected `'n = 67591'` _(literal)_
    - :885 `expect` expected _no expected value_ _(none)_
    - :889 `toContainText` expected `'valid keypair generated'` _(literal)_
    - :891 `toContainText` expected `'n = 55, e = 3'` _(literal)_
- `changing a prime retains the chosen RSA exponent or announces its replacement` — e2e/claims.spec.ts:894
    - :901 `toHaveValue` expected `'17'` _(literal)_
    - :904 `expect` expected _no expected value_ _(none)_
    - :905 `toHaveValue` expected `'17'` _(literal)_
    - :906 `toContainText` expected `'n = 67591, e = 17'` _(literal)_
    - :908 `expect` expected _no expected value_ _(none)_
    - :909 `toBe` expected `'10135'` _(literal)_
    - :912 `toHaveValue` expected `'5'` _(literal)_
    - :913 `toContainText` expected `'Exponent 17 is unavailable for these primes. The form selected 5.'` _(literal)_
    - :914 `toContainText` expected `'n = 69133, e = 17'` _(literal)_
    - :915 `expect` expected _no expected value_ _(none)_
    - :916 `toBe` expected `'10135'` _(literal)_
    - :918 `expect` expected _no expected value_ _(none)_
    - :919 `expect` expected _no expected value_ _(none)_
    - :920 `toBe` expected `'54174'` _(literal)_
    - :923 `toEqual` expected `[]` _(expression)_
- `the signing digest reflects the UTF-8 bytes students enter` — e2e/claims.spec.ts:926
    - :931 `toHaveText` expected `expected` _(expression)_
- `the signing input and delivered message preserve an entered line break` — e2e/claims.spec.ts:935
    - :942 `toHaveValue` expected `'A\nB'` _(literal)_
    - :943 `toBe` expected `'A\nB'` _(literal)_
    - :944 `toHaveText` expected `'18351'` _(literal)_
    - :945 `expect` expected _no expected value_ _(none)_
    - :948 `toBe` expected `18351n` _(expression)_
    - :951 `toEqual` expected `[]` _(expression)_
    - :954 `toHaveText` expected `'13439'` _(literal)_
    - :955 `toHaveText` expected `'AB'` _(literal)_
- `the clock labels an unchanged RSA mark and retires the animation` — e2e/claims.spec.ts:958
    - :971 `toContainText` expected `'c = 72'` _(literal)_
    - :972 `expect` expected _no expected value_ _(none)_
    - :973 `toContainText` expected `'Encryption and decryption stay on the same mark'` _(literal)_
    - :974 `toHaveText` expected `'m=c'` _(literal)_
    - :975 `toHaveCount` expected `0` _(literal)_
    - :978 `toContainText` expected `'c = 13'` _(literal)_
    - :979 `toContainText` expected `'stay on the same mark'` _(literal)_
    - :980 `toBeVisible` expected _no expected value_ _(none)_
    - :983 `toEqual` expected `[]` _(expression)_
- `a failed random prime draw identifies the active key and permits a keyboard retry` — e2e/claims.spec.ts:986
    - :1003 `toContainText` expected `'No new random key was generated. Roll again to retry.'` _(literal)_
    - :1004 `toContainText` expected `'Other panels still use the generated key n = ${before.n}, e = ${before.e}.'` _(expression)_
    - :1005 `toHaveClass` expected `/ok/` _(regex)_
    - :1006 `expect` expected _no expected value_ _(none)_
    - :1007 `toEqual` expected `before` _(expression)_
    - :1008 `toBe` expected `ciphertextBefore` _(expression)_
    - :1011 `toEqual` expected `[]` _(expression)_
    - :1014 `toHaveClass` expected `/ok/` _(regex)_
    - :1015 `expect` expected _no expected value_ _(none)_
    - :1017 `toBe` expected `after.p * after.q` _(expression)_
    - :1018 `toBe` expected `1n` _(expression)_
    - :1019 `toEqual` expected `[]` _(expression)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (44799 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 21921 bytes):

```markdown
## What It Is

Educational RSA is an interactive, browser-based walkthrough of the **RSA public-key cryptosystem** — key generation, encryption/decryption, and digital signatures — performed on real (deliberately small) numbers using native JavaScript `BigInt`. RSA solves the problem of communicating securely and authenticating messages without a pre-shared secret: anyone can encrypt to you or verify your signature with your public key `(n, e)`, while only you, holding the private exponent `d`, can decrypt or sign. Factoring the modulus is enough to recover the private key. An RSA break need not follow that route, and secure use also depends on encoding, key generation, protocols and implementation. The textbook (unpadded) math is shown transparently for teaching; the demo compares raw RSA with RSA-OAEP encryption and discusses RSA-PSS signatures. The final Challenge asks students to write a Python program that tells which of two messages textbook RSA encrypted, and to run the same program against RSA-OAEP for comparison. Production protocols specify the RSA scheme to use.
```

Full README: https://github.com/systemslibrarian/crypto-lab-rsa-educational/blob/HEAD/README.md

---

## RSA Forge

- **slug**: `crypto-lab-rsa-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-rsa-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-rsa-forge/
- **commit_sha**: `52c51515b28e7b28a527d73e380d2a3f6e8ada61` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | SIGNATURES | ATTACKS  ·  **level**: intermediate  ·  **--accent**: var(--c-primary)
- **MISSING FIELDS**: verification

**Name (H1)**: RSA Forge  — _read from index.html_

**Subtitle**: RSA-2048/4096 · OAEP · PSS · PKCS#1 v1.5  — _read from index.html_

**Description**: Generate real RSA keys in your browser and watch encryption, OAEP/PSS padding, and signatures run — then launch a live Håstad broadcast attack against small-exponent textbook RSA and a Bleichenbacher padding-oracle attack against PKCS#1 v1.5 encryption.  — _read from index.html_

**Why it matters**: RSA supports encryption and signatures through different schemes. Poor encoding or an exposed oracle can defeat a deployment without factoring its modulus. A sufficiently capable fault-tolerant quantum computer would also threaten RSA itself.  — _read from index.html_

**Card copy**: RSA from textbook to padded (OAEP and PSS), then break it with a small-exponent attack and Bleichenbacher's PKCS#1 v1.5 padding oracle. Real WebCrypto operations.

**Chips**: RSA · OAEP · PSS · PKCS#1

**Implements**: AES `src/hybrid.ts:74`, AES-GCM `src/hybrid.ts:67`, Miller–Rabin `src/textbook.ts:38`, RSA `src/jwk.ts:7`, RSA-OAEP `src/oaep-encode.ts:65`, RSA-PSS `src/pss-encode.ts:51`, SHA-256 `src/oaep-encode.ts:15`

**Attacks shown**: Brute force `README.md:5`, Chosen-ciphertext attack `src/glossary.ts:42`, Chosen-plaintext attack `src/determinism.ts:68`, Ciphertext malleability `src/glossary.ts:46`, Factoring `src/attacks.ts:76`, Fault injection `src/extension-panels.ts:36`, Known-plaintext attack `index.html:1515`, Nonce reuse `README.md:71`, Padding oracle `src/attacks.ts:857`, Side-channel (unspecified) `index.html:1582`, Signature malleability `src/attacks.ts:124`

**References**: ChaCha20, ChaCha20-Poly1305, Diffie-Hellman, Dilithium, ECDH, ECDSA, Ed25519, Fujisaki-Okamoto transform, HQC, Kyber, ML-DSA, ML-KEM, P-256, Poly1305, Privacy Pass, Schnorr, Shamir secret sharing, Shor's algorithm, TLS 1.3, X25519

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/11889700_37` — first seen src/extension-panels.ts:63 (1×)
- `10.1007/11935308_30` — first seen README.md:166 (2×)
- `10.1007/bfb0053428` — first seen README.md:161 (2×)
- `10.1007/bfb0055716` — first seen README.md:163 (2×)
- `10.1007/s001459900055` — first seen README.md:164 (3×)
- `10.1080/0161-118491859060` — first seen README.md:165 (2×)
- `10.1137/0217019` — first seen README.md:162 (2×)
- `10.1145/359340.359342` — first seen README.md:159 (2×)
- `10.17487/RFC8017` — first seen README.md:160 (2×)
- `ASIACRYPT 2007` — first seen index.html:1616 (1×)
- `CRYPTO 1998` — first seen index.html:1263 (1×)
- `doi.org/10.1007/11935308_30` — first seen README.md:166 (2×)
- `doi.org/10.1007/bfb0053428` — first seen README.md:161 (2×)
- `doi.org/10.1007/bfb0055716` — first seen README.md:163 (2×)
- `doi.org/10.1007/s001459900055` — first seen README.md:164 (2×)
- `doi.org/10.1080/0161-118491859060` — first seen README.md:165 (2×)
- `doi.org/10.1137/0217019` — first seen README.md:162 (2×)
- `doi.org/10.1145/359340.359342` — first seen README.md:159 (2×)
- `doi.org/10.17487/RFC8017` — first seen README.md:160 (2×)
- `doi.org/10.6028/NIST.SP.800-57pt1r5` — first seen README.md:98 (1×)
- `ePrint 2007/424` — first seen index.html:1616 (1×)
- `ePrint 2018/1173` — first seen index.html:1580 (1×)
- `ePrint 2018/855` — first seen index.html:991 (1×)
- `ePrint 2026/2131` — first seen README.md:5 (4×)
- `ePrint 2026/2414` — first seen README.md:97 (2×)
- `eprint.iacr.org/2018/1173` — first seen index.html:1579 (1×)
- `eprint.iacr.org/2026/2414` — first seen README.md:97 (2×)
- `EUROCRYPT 1997` — first seen src/extension-panels.ts:20 (1×)
- `FIPS 186-5` — first seen index.html:942 (4×)
- `FIPS 203` — first seen README.md:30 (4×)
- `FIPS 204` — first seen README.md:30 (3×)
- `FIPS 206` — first seen index.html:1806 (2×)
- `NIST IR 8547` — first seen README.md:22 (7×)
- `NIST SP 800-57` — first seen README.md:22 (5×)
- `RFC 7518` — first seen README.md:107 (1×)
- `RFC 8017` — first seen README.md:5 (39×)
- `RFC 8551` — first seen README.md:105 (2×)
- `RFC 9474` — first seen index.html:1747 (1×)
- `RFC 9846` — first seen README.md:22 (2×)
- `rfc8017` — first seen README.md:22 (3×)
- `rfc8551` — first seen README.md:105 (2×)
- `rfc9846` — first seen README.md:22 (2×)
- `SP 800-57` — first seen README.md:109 (5×)

**README — What Can Go Wrong**:

```text
- **Releasing unchecked CRT signatures** — one faulty CRT half can reveal a prime through a gcd. Verify the result before releasing it; the fault here is deliberately injected in the local BigInt signer, not in WebCrypto.
- **Sharing a modulus between users** — possession of one private pair lets an insider factor the modulus and derive colleagues' keys. A public observer can also recover an identical raw message encrypted under coprime exponents; independently randomized OAEP encodings prevent that specific recipe, but reusing one encoding does not.
- **Returning even one bit from decryption** — the parity oracle returns only the raw preimage's least-significant bit, yet exactly `bitLength(N)` adaptive queries recover the entire preimage. This does not assert that OAEP or PSS deployments expose that raw-RSA bit.
- **Faulting the modulus a verifier holds** — RSA signature verification is only as trustworthy as the modulus the verifier reads. Flip a few bits of N into a prime or easily-factored N̂ and an attacker can forge a private exponent for N̂ and sign anything the faulted device accepts — no factoring of the real key (Seifert's attack; J. A. Muir, *Seifert's RSA Fault Attack: Simplified Analysis and Generalizations*, 2005). Protect the stored modulus and verify under a modulus whose integrity is checked.

- **Using textbook RSA without padding** — textbook RSA is deterministic: the same plaintext always produces the same ciphertext, enabling chosen-plaintext attacks and the homomorphic property (c₁·c₂ = Enc(m₁·m₂)).
- **Small public exponent without OAEP** — with e=3 and no padding, intercepting the same message sent to three recipients allows immediate recovery via the Chinese Remainder Theorem and integer cube root (Håstad 1988).
- **PKCS#1 v1.5 encryption padding oracle** — any system that distinguishes PKCS#1 v1.5 padding errors from other decryption errors leaks a one-bit oracle, enabling Bleichenbacher's adaptive chosen-ciphertext attack to recover the full plaintext (Bleichenbacher 1998). The ROBOT attack (2017) reported vulnerable products from at least eight vendors and open source projects 19 years later; the robotattack.org disclosure table has since grown to 21 affected vendors and products.
- **Reverse-Bleichenbacher research (October 2026)** — [Lü et al., ePrint 2026/2414](https://eprint.iacr.org/2026/2414), received 8 October and approved 11 October 2026; the record lists NDSS 2027 (minor revision). Their variant recovers low-order secret bytes first and terminates once the target secret is recovered, with reported 2048-bit experiments against a standards-conforming PKCS#1 v1.5 oracle in legacy TLS RSA key exchange. This is conditional on an exploitable decryption oracle, not a general factoring result or a break of OAEP, PSS, or TLS 1.3 key exchange. The visible research card in the Bleichenbacher panel distinguishes it from this lab’s classical full-plaintext attack on 128-bit RSA with a leading-`00 02` oracle; the browser does not implement the new variant or reproduce its benchmarks. Deployment guidance: disable legacy TLS RSA key exchange and eliminate PKCS#1 v1.5 decryption-oracle leakage.
- **Insufficient key size** — RSA-1024 is considered factored-equivalent in capability for well-funded adversaries. [NIST SP 800-57 Part 1 Rev. 5](https://doi.org/10.6028/NIST.SP.800-57pt1r5) rates 2048-bit RSA at 112 bits of classical security strength and 3072-bit at 128 bits (Table 2), and its Table 4 had allowed 112-bit strength for applying protection only through 2030. [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final) (final report, published 27 October 2026) replaces that projected 2031 cut-off: quantum-vulnerable public-key algorithms — RSA at any key size — are deprecated after 2030 and disallowed under NIST standards and guidelines after 2035, so a larger modulus does not extend the schedule.
- **No forward secrecy in RSA key exchange** — TLS 1.3 removed RSA key exchange entirely because compromise 
```

**Claims tested** (e2e/claims.spec.ts, 41 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:113
    - :113 `toBeVisible` expected _no expected value_ _(none)_
- `2026 paper section: caveat, §4 values, verification, and toy malleability all match the paper` — e2e/claims.spec.ts:121
    - :128 `toBeVisible` expected _no expected value_ _(none)_
    - :131 `expect` expected _no expected value_ _(none)_
    - :132 `expect` expected _no expected value_ _(none)_
    - :133 `expect` expected _no expected value_ _(none)_
    - :134 `expect` expected _no expected value_ _(none)_
    - :136 `expect` expected _no expected value_ _(none)_
    - :137 `expect` expected _no expected value_ _(none)_
    - :138 `expect` expected _no expected value_ _(none)_
    - :141 `expect` expected _no expected value_ _(none)_
    - :142 `expect` expected _no expected value_ _(none)_
    - :143 `expect` expected _no expected value_ _(none)_
    - :148 `toBe` expected `'Verified'` _(literal)_
    - :149 `expect` expected _no expected value_ _(none)_
    - :150 `expect` expected _no expected value_ _(none)_
    - :151 `expect` expected _no expected value_ _(none)_
    - :154 `toBeVisible` expected _no expected value_ _(none)_
    - :156 `expect` expected _no expected value_ _(none)_
    - :157 `expect` expected _no expected value_ _(none)_
    - :158 `expect` expected _no expected value_ _(none)_
    - :159 `expect` expected _no expected value_ _(none)_
    - :165 `toBe` expected `t` _(expression)_
- `textbook keygen publishes a key whose own numbers satisfy the RSA identities` — e2e/claims.spec.ts:172
    - :185 `toBeVisible` expected _no expected value_ _(none)_
    - :195 `toBe` expected `q` _(expression)_
    - :196 `toBe` expected `p * q` _(expression)_
    - :197 `toBe` expected `(p - 1n) * (q - 1n)` _(expression)_
    - :198 `toBe` expected `65537n` _(expression)_
    - :199 `toBe` expected `1n` _(expression)_
    - :203 `expect` expected _no expected value_ _(none)_
    - :204 `expect` expected _no expected value_ _(none)_
    - :205 `expect` expected _no expected value_ _(none)_
    - :208 `toHaveText` expected `/RSA \d+-bit key pair generated successfully\./` _(regex)_
    - :210 `toMatch` expected `/RSA \d+-bit key pair generated successfully\./` _(regex)_
    - :211 `toBe` expected `n.toString(2).length` _(expression)_
- `textbook encrypt/decrypt round-trips and the ciphertext equals m^e mod n` — e2e/claims.spec.ts:214
    - :219 `toBeVisible` expected _no expected value_ _(none)_
    - :228 `toBeVisible` expected _no expected value_ _(none)_
    - :232 `toBe` expected `modPow(encodeMessage(msg), e, n)` _(expression)_
    - :234 `toBe` expected `encodeMessage(msg)` _(expression)_
    - :237 `toHaveText` expected `msg` _(expression)_
- `textbook RSA encrypts the submitted UTF-8 text without trimming it` — e2e/claims.spec.ts:240
    - :243 `toBeVisible` expected _no expected value_ _(none)_
    - :250 `toBeVisible` expected _no expected value_ _(none)_
    - :255 `toBe` expected `modPow(encodeMessage(msg), e, n)` _(expression)_
    - :258 `toBe` expected `msg` _(expression)_
- `textbook encryption refuses a message wider than the modulus and says so` — e2e/claims.spec.ts:261
    - :266 `toBeVisible` expected _no expected value_ _(none)_
    - :270 `toBe` expected `true` _(expression)_
    - :275 `toContainText` expected `'Message too large for this key.'` _(literal)_
    - :277 `toContainText` expected _no expected value_ _(none)_
    - :281 `toBeHidden` expected _no expected value_ _(none)_
- `textbook encryption rejects an empty message` — e2e/claims.spec.ts:284
    - :287 `toBeVisible` expected _no expected value_ _(none)_
    - :291 `toContainText` expected `'Please enter a message to encrypt.'` _(literal)_
    - :292 `toBeHidden` expected _no expected value_ _(none)_
- `determinism verdict: two encryptions of one message are byte-identical` — e2e/claims.spec.ts:295
    - :298 `toBeVisible` expected _no expected value_ _(none)_
    - :302 `toBeVisible` expected _no expected value_ _(none)_
    - :306 `toBe` expected `ct2` _(expression)_
    - :307 `toBe` expected `'—'` _(literal)_
    - :311 `toHaveText` expected `'✓ YES — always identical'` _(literal)_
    - :312 `expect` expected _no expected value_ _(none)_
    - :313 `toContainText` expected _no expected value_ _(none)_
- `factoring wall recovers the two real primes of the modulus it published` — e2e/claims.spec.ts:318
    - :320 `toBeVisible` expected _no expected value_ _(none)_
    - :322 `toBeHidden` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :331 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :337 `expect` expected _no expected value_ _(none)_
    - :339 `expect` expected _no expected value_ _(none)_
    - :346 `toBe` expected `n` _(expression)_
    - :347 `toBe` expected `n` _(expression)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :351 `toBe` expected `true` _(expression)_
    - :357 `toBe` expected `Number((p - 3n) / 2n) + 2` _(expression)_
    - :360 `toBe` expected `true` _(expression)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :362 `expect` expected _no expected value_ _(none)_
    - :369 `toBe` expected `first` _(expression)_
- `textbook-vs-OAEP contrast: zero bytes differ for textbook, nearly all for OAEP` — e2e/claims.spec.ts:372
    - :378 `toBeHidden` expected _no expected value_ _(none)_
    - :381 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :389 `toMatch` expected `/^0 of 32 bytes differ\./` _(regex)_
    - :390 `toBe` expected `0` _(literal)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :397 `toHaveLength` expected `32` _(literal)_
    - :398 `toBe` expected `tbRow2.join('')` _(expression)_
    - :399 `toBe` expected `32 - tbDiffs` _(expression)_
    - :403 `toHaveLength` expected `32` _(literal)_
    - :404 `toBe` expected `oaepRow2.join('')` _(expression)_
    - :407 `toBe` expected `oaepDiffs` _(expression)_
    - :408 `toBe` expected `oaepDiffs` _(expression)_
- `OAEP encrypt/decrypt round-trips through a real 2048-bit WebCrypto key` — e2e/claims.spec.ts:415
    - :421 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :422 `expect` expected _no expected value_ _(none)_
    - :430 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :435 `toBe` expected `2048 / 8` _(expression)_
    - :438 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :439 `toHaveClass` expected `/result-box-success/` _(regex)_
    - :440 `toContainText` expected `'✓ Decryption successful'` _(literal)_
    - :443 `toBe` expected `plaintext` _(expression)_
    - :444 `toEqual` expected `[` _(expression)_
- `OAEP exact-text recovery also holds at the 380px lesson viewport` — e2e/claims.spec.ts:449
    - :456 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :461 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :463 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :465 `toBe` expected `plaintext` _(expression)_
- `OAEP refuses a plaintext past the k-2hLen-2 limit and names the limit` — e2e/claims.spec.ts:468
    - :474 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :480 `toContainText` expected _no expected value_ _(none)_
    - :483 `toBeHidden` expected _no expected value_ _(none)_
- `OAEP randomization verdict: same plaintext, different ciphertext` — e2e/claims.spec.ts:486
    - :492 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :495 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :498 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :502 `toBe` expected `'—'` _(literal)_
    - :503 `toBe` expected `ct2` _(expression)_
    - :504 `toHaveText` expected `'✓ NO — fresh randomized encryption'` _(literal)_
    - :505 `toContainText` expected _no expected value_ _(none)_
- `OAEP avalanche counter matches the bytes it actually highlighted` — e2e/claims.spec.ts:510
    - :515 `toHaveCount` expected `24` _(literal)_
    - :519 `toContainText` expected `'output bytes changed'` _(literal)_
    - :522 `toHaveLength` expected `24` _(literal)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :544 `toBe` expected `24` _(literal)_
    - :545 `toBe` expected `handCounted` _(expression)_
    - :546 `toBe` expected `Math.round((claimed / total) * 100)` _(expression)_
    - :547 `toBe` expected `handCountedBits` _(expression)_
    - :548 `toBe` expected `192` _(literal)_
    - :549 `toBe` expected `Math.round((claimedBits / totalBits) * 100)` _(expression)_
    - :550 `toBe` expected `claimed` _(expression)_
    - :552 `expect` expected _no expected value_ _(none)_
    - :553 `expect` expected _no expected value_ _(none)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :555 `toContainText` expected _no expected value_ _(none)_
- `PSS accepts the original message and rejects the tampered one, with reasons` — e2e/claims.spec.ts:564
    - :572 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :577 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :581 `toBe` expected `256` _(literal)_
    - :585 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :586 `toHaveClass` expected `/result-box-success/` _(regex)_
    - :587 `toHaveText` expected `'Signature valid'` _(literal)_
    - :588 `toHaveText` expected `'✓'` _(literal)_
    - :589 `toHaveText` expected `'Message verified: "${msg}"'` _(expression)_
    - :593 `toHaveText` expected `'Signature invalid', {` _(expression)_
    - :596 `toHaveClass` expected `/result-box-error/` _(regex)_
    - :597 `toHaveText` expected `'✗'` _(literal)_
    - :599 `expect` expected _no expected value_ _(none)_
    - :600 `expect` expected _no expected value_ _(none)_
    - :601 `expect` expected _no expected value_ _(none)_
    - :602 `toContainText` expected _no expected value_ _(none)_
- `textbook, OAEP and PSS evidence retires when its key or message changes` — e2e/claims.spec.ts:607
    - :616 `toBeEnabled` expected _no expected value_ _(none)_
    - :621 `toBeVisible` expected _no expected value_ _(none)_
    - :622 `toBeVisible` expected _no expected value_ _(none)_
    - :623 `toBeVisible` expected _no expected value_ _(none)_
    - :625 `toBeHidden` expected _no expected value_ _(none)_
    - :626 `toBeHidden` expected _no expected value_ _(none)_
    - :627 `toBeHidden` expected _no expected value_ _(none)_
    - :629 `toBeVisible` expected _no expected value_ _(none)_
    - :631 `toBeHidden` expected _no expected value_ _(none)_
    - :632 `toBeHidden` expected _no expected value_ _(none)_
    - :633 `toBeEnabled` expected _no expected value_ _(none)_
    - :639 `expect` expected _no expected value_ _(none)_
    - :640 `expect` expected _no expected value_ _(none)_
    - :642 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :645 `toBeVisible` expected _no expected value_ _(none)_
    - :647 `toBeVisible` expected _no expected value_ _(none)_
    - :649 `toBeVisible` expected _no expected value_ _(none)_
    - :651 `toBeHidden` expected _no expected value_ _(none)_
    - :652 `toBeHidden` expected _no expected value_ _(none)_
    - :653 `toBeHidden` expected _no expected value_ _(none)_
    - :654 `toBeDisabled` expected _no expected value_ _(none)_
    - :657 `toContainText` expected `'fresh, independent valid encoding'` _(literal)_
    - :659 `toBeVisible` expected _no expected value_ _(none)_
    - :661 `toBeHidden` expected _no expected value_ _(none)_
    - :662 `toBeHidden` expected _no expected value_ _(none)_
    - :663 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
    - :669 `expect` expected _no expected value_ _(none)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :672 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :675 `toBeVisible` expected _no expected value_ _(none)_
    - :677 `toBeVisible` expected _no expected value_ _(none)_
    - :679 `toBeVisible` expected _no expected value_ _(none)_
    - :681 `toBeHidden` expected _no expected value_ _(none)_
    - :682 `toBeHidden` expected _no expected value_ _(none)_
    - :684 `toContainText` expected `'fresh, independent valid encoding'` _(literal)_
    - :686 `toBeVisible` expected _no expected value_ _(none)_
    - :688 `toBeHidden` expected _no expected value_ _(none)_
    - :689 `toBeHidden` expected _no expected value_ _(none)_
    - :690 `toBeEnabled` expected `{ timeout: 60_000 }` _(expression)_
- `the RSA envelope copy distinguishes JWE and S/MIME from TLS 1.3 and native age` — e2e/claims.spec.ts:693
    - :700 `expect` expected _no expected value_ _(none)_
    - :701 `expect` expected _no expected value_ _(none)_
    - :705 `expect` expected _no expected value_ _(none)_
    - :706 `expect` expected _no expected value_ _(none)_
    - :707 `expect` expected _no expected value_ _(none)_
    - :710 `toHaveText` expected `'RSA hybrid envelope'` _(literal)_
    - :711 `expect` expected _no expected value_ _(none)_
- `Håstad: broadcast ciphertexts, CRT product and cube root all check out` — e2e/claims.spec.ts:718
    - :724 `toBeVisible` expected `{ timeout: 30_000 }` _(expression)_
    - :730 `toBe` expected `3` _(literal)_
    - :736 `toBeVisible` expected _no expected value_ _(none)_
    - :742 `toBe` expected `modPow(m, 3n, n1)` _(expression)_
    - :743 `toBe` expected `modPow(m, 3n, n2)` _(expression)_
    - :744 `toBe` expected `modPow(m, 3n, n3)` _(expression)_
    - :747 `toBeVisible` expected _no expected value_ _(none)_
    - :753 `toBe` expected `n1 * n2 * n3` _(expression)_
    - :756 `toBe` expected `true` _(expression)_
    - :757 `toBe` expected `crt3(c1, n1, c2, n2, c3, n3)` _(expression)_
    - :758 `toBe` expected `m ** 3n` _(expression)_
    - :759 `toBe` expected `icbrt(M3)` _(expression)_
    - :760 `toBe` expected `m` _(expression)_
    - :762 `toBeVisible` expected _no expected value_ _(none)_
    - :763 `toBe` expected _no expected value_ _(none)_
    - :767 `expect` expected _no expected value_ _(none)_
    - :768 `expect` expected _no expected value_ _(none)_
    - :769 `expect` expected _no expected value_ _(none)_
    - :770 `toContainText` expected _no expected value_ _(none)_
- `pick-your-config: the vulnerable choice is broken, the safe choice holds` — e2e/claims.spec.ts:775
    - :784 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :785 `toHaveClass` expected `/result-box-error/` _(regex)_
    - :786 `toHaveText` expected _no expected value_ _(none)_
    - :791 `expect` expected _no expected value_ _(none)_
    - :792 `expect` expected _no expected value_ _(none)_
    - :793 `expect` expected _no expected value_ _(none)_
    - :794 `toContainText` expected _no expected value_ _(none)_
    - :800 `toHaveText` expected _no expected value_ _(none)_
    - :804 `toHaveClass` expected `/result-box-success/` _(regex)_
    - :806 `expect` expected _no expected value_ _(none)_
    - :807 `expect` expected _no expected value_ _(none)_
    - :808 `expect` expected _no expected value_ _(none)_
    - :809 `expect` expected _no expected value_ _(none)_
    - :810 `toContainText` expected _no expected value_ _(none)_
    - :822 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
- `Bleichenbacher setup publishes a usable 128-bit key and target` — e2e/claims.spec.ts:830
    - :834 `expect` expected _no expected value_ _(none)_
    - :835 `expect` expected _no expected value_ _(none)_
    - :836 `toBe` expected `65537n` _(expression)_
    - :837 `expect` expected _no expected value_ _(none)_
    - :838 `toBe` expected `true` _(expression)_
    - :839 `toHaveText` expected `'"Hi!"'` _(literal)_
    - :840 `toContainText` expected `'Modulus is 128 bits (16 bytes)'` _(literal)_
    - :842 `toBe` expected `c` _(expression)_
- `homomorphism demo: Enc(a)·Enc(b) really is Enc(a·b) under the live key` — e2e/claims.spec.ts:845
    - :850 `toHaveClass` expected `/match/` _(regex)_
    - :867 `toBe` expected `true` _(expression)_
    - :868 `toBe` expected `true` _(expression)_
    - :869 `toBe` expected `true` _(expression)_
    - :870 `toBe` expected `true` _(expression)_
    - :872 `toBe` expected `encAB` _(expression)_
    - :873 `toBe` expected `modPow(a * b, e, n)` _(expression)_
    - :876 `expect` expected _no expected value_ _(none)_
    - :877 `expect` expected _no expected value_ _(none)_
    - :878 `expect` expected _no expected value_ _(none)_
- `the padding oracle answers CONFORMANT for the real ciphertext and NOT for a bogus one` — e2e/claims.spec.ts:881
    - :890 `toContainText` expected `'✓ CONFORMANT'` _(literal)_
    - :891 `toHaveCount` expected `1` _(literal)_
    - :897 `toContainText` expected `'✗ NOT CONFORMANT'` _(literal)_
    - :898 `toContainText` expected `'Oracle result: NOT CONFORMANT'` _(literal)_
    - :899 `toHaveCount` expected `2` _(literal)_
    - :904 `toContainText` expected _no expected value_ _(none)_
    - :907 `toHaveCount` expected `2` _(literal)_
    - :912 `toContainText` expected `'Enter a hex value.'` _(literal)_
    - :913 `toHaveCount` expected `2` _(literal)_
- `Bleichenbacher recovers "Hi!" and proves it by re-encryption` — e2e/claims.spec.ts:916
    - :922 `toBeVisible` expected `{ timeout: 240_000 }` _(expression)_
    - :926 `toBe` expected _no expected value_ _(none)_
    - :929 `expect` expected _no expected value_ _(none)_
    - :933 `toBe` expected `c` _(expression)_
    - :937 `toBe` expected `'0002'` _(literal)_
    - :938 `toBe` expected `'Hi!'` _(literal)_
    - :943 `toHaveCount` expected `k` _(expression)_
    - :944 `toBe` expected `k` _(expression)_
    - :946 `toBe` expected `em` _(expression)_
    - :948 `toBe` expected `true` _(expression)_
    - :951 `toHaveText` expected `'0'` _(literal)_
    - :955 `expect` expected _no expected value_ _(none)_
    - :957 `expect` expected _no expected value_ _(none)_
    - :958 `expect` expected _no expected value_ _(none)_
    - :960 `expect` expected _no expected value_ _(none)_
    - :961 `toBe` expected `queries` _(expression)_
    - :962 `expect` expected _no expected value_ _(none)_
    - :965 `expect` expected _no expected value_ _(none)_
    - :966 `expect` expected _no expected value_ _(none)_
    - :967 `expect` expected _no expected value_ _(none)_
    - :968 `toContainText` expected _no expected value_ _(none)_
- `human-oracle mode scores truthful answers and can be aborted mid-query` — e2e/claims.spec.ts:973
    - :979 `toBeVisible` expected _no expected value_ _(none)_
    - :980 `toHaveText` expected `'??'` _(literal)_
    - :989 `toHaveText` expected `String(i)` _(expression)_
    - :990 `toHaveText` expected `String(i)` _(expression)_
    - :991 `toHaveClass` expected `/correct/` _(regex)_
    - :992 `toContainText` expected `'Correct —'` _(literal)_
    - :993 `toHaveText` expected `'??'` _(literal)_
    - :997 `expect` expected _no expected value_ _(none)_
    - :998 `expect` expected _no expected value_ _(none)_
    - :1001 `toBeEnabled` expected _no expected value_ _(none)_
    - :1003 `toContainText` expected `'Aborted after'` _(literal)_
    - :1004 `toContainText` expected `'Attack aborted.'` _(literal)_
    - :1005 `toBeDisabled` expected _no expected value_ _(none)_
    - :1006 `toBeEnabled` expected _no expected value_ _(none)_
- `one wrong oracle answer derails the attack and the page admits it` — e2e/claims.spec.ts:1009
    - :1015 `toBeVisible` expected _no expected value_ _(none)_
    - :1016 `toHaveText` expected `'??'` _(literal)_
    - :1026 `toHaveText` expected `'??'` _(literal)_
    - :1029 `toHaveClass` expected `/wrong/` _(regex)_
    - :1030 `toContainText` expected _no expected value_ _(none)_
    - :1036 `toBe` expected `correct + 1` _(expression)_
    - :1046 `toBeDisabled` expected `{ timeout: 60_000 }` _(expression)_
    - :1055 `toBe` expected `true` _(expression)_
    - :1060 `expect` expected _no expected value_ _(none)_
    - :1061 `expect` expected _no expected value_ _(none)_
    - :1065 `toBeHidden` expected _no expected value_ _(none)_
    - :1066 `toContainText` expected _no expected value_ _(none)_
    - :1073 `toBe` expected `c` _(expression)_
    - :1074 `expect` expected _no expected value_ _(none)_
- `hybrid benchmark: projection matches its own sample, and hybrid beats RSA-only` — e2e/claims.spec.ts:1082
    - :1090 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :1091 `toBeVisible` expected _no expected value_ _(none)_
    - :1098 `expect` expected _no expected value_ _(none)_
    - :1099 `expect` expected _no expected value_ _(none)_
    - :1100 `expect` expected _no expected value_ _(none)_
    - :1101 `expect` expected _no expected value_ _(none)_
    - :1102 `expect` expected _no expected value_ _(none)_
    - :1107 `toBe` expected `5519` _(literal)_
    - :1108 `expect` expected _no expected value_ _(none)_
    - :1111 `toBe` expected `32` _(literal)_
    - :1112 `expect` expected _no expected value_ _(none)_
    - :1117 `expect` expected _no expected value_ _(none)_
    - :1118 `expect` expected _no expected value_ _(none)_
    - :1124 `expect` expected _no expected value_ _(none)_
    - :1125 `expect` expected _no expected value_ _(none)_
    - :1126 `expect` expected _no expected value_ _(none)_
    - :1129 `expect` expected _no expected value_ _(none)_
    - :1132 `expect` expected _no expected value_ _(none)_
    - :1133 `expect` expected _no expected value_ _(none)_
    - :1134 `expect` expected _no expected value_ _(none)_
    - :1135 `toHaveText` expected _no expected value_ _(none)_
- `no result region is painted before the run that fills it` — e2e/claims.spec.ts:1144
    - :1154 `toEqual` expected `[]` _(expression)_
    - :1165 `toBeHidden` expected _no expected value_ _(none)_
- `each tab reveals exactly one panel` — e2e/claims.spec.ts:1169
    - :1173 `toEqual` expected `tabs.map((i) => 'tab-${i}')` _(expression)_
    - :1176 `toBeVisible` expected _no expected value_ _(none)_
    - :1177 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :1178 `toBe` expected `1` _(literal)_
    - :1180 `toBeHidden` expected _no expected value_ _(none)_
- `Seifert toy: the forged signature verifies under the faulted modulus and not under the real one` — e2e/claims.spec.ts:1189
    - :1193 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1194 `toContainText` expected `'ACCEPTS'` _(literal)_
    - :1195 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :1196 `toContainText` expected `'REJECTS'` _(literal)_
    - :1197 `toContainText` expected `'FORGED'` _(literal)_
    - :1214 `toBe` expected `h` _(expression)_
    - :1215 `toBe` expected `h % N` _(expression)_
- `Seifert Xbox: byte 104 is prime-making and byte 16 factors as the paper states, from the rendered modulus` — e2e/claims.spec.ts:1218
    - :1225 `toHaveLength` expected `512` _(literal)_
    - :1227 `toBe` expected `2048` _(literal)_
    - :1242 `toBe` expected `true` _(expression)_
    - :1245 `toBe` expected `104` _(literal)_
    - :1248 `toBe` expected `0n` _(expression)_
    - :1249 `toBe` expected `true` _(expression)_
    - :1250 `expect` expected _no expected value_ _(none)_
    - :1254 `toHaveAttribute` expected `'data-byte', '104'` _(expression)_
    - :1255 `toHaveAttribute` expected `'data-match', 'true'` _(expression)_
- `Seifert probability note gives §3.2’s 16.3% for b=6, not Figure 3’s 8.4%` — e2e/claims.spec.ts:1258
    - :1263 `toContainText` expected `'§3.2 success probabilities'` _(literal)_
    - :1266 `toHaveCount` expected `3` _(literal)_
    - :1268 `toBe` expected `'6'` _(literal)_
    - :1269 `toBe` expected `'16.3%'` _(literal)_
    - :1271 `expect` expected _no expected value_ _(none)_
    - :1272 `expect` expected _no expected value_ _(none)_
    - :1274 `expect` expected _no expected value_ _(none)_
- `the Reverse-Bleichenbacher source is visible in the oracle panel with its attack-model limits` — e2e/claims.spec.ts:1278
    - :1282 `toBeVisible` expected _no expected value_ _(none)_
    - :1283 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/2414'` _(expression)_
    - :1284 `toContainText` expected `'exploitable decryption oracle'` _(literal)_
    - :1285 `toContainText` expected `'does not implement Reverse-Bleichenbacher'` _(literal)_
    - :1291 `toBeEnabled` expected _no expected value_ _(none)_
    - :1299 `toEqual` expected `Object.keys(expected).sort()` _(expression)_
- `Tab 7: verify-before-release withholds a genuinely rejected faulty signature` — e2e/claims.spec.ts:1301
    - :1302 `toBeChecked` expected _no expected value_ _(none)_
    - :1303 `toHaveAttribute` expected `'data-state','pass'` _(expression)_
    - :1304 `toBe` expected `EM` _(expression)_
- `Tab 7: one released fault factors the actual exported RSA-2048 key` — e2e/claims.spec.ts:1307
    - :1310 `toBeEnabled` expected _no expected value_ _(none)_
    - :1312 `toBe` expected `decode(jwk.n)` _(expression)_
    - :1313 `toHaveAttribute` expected `'data-state','pass'` _(expression)_
- `Tab 7: valid employee keys still expose every colleague, with all fixture checks passing` — e2e/claims.spec.ts:1316
    - :1317 `toBeEnabled` expected _no expected value_ _(none)_
    - :1319 `toBe` expected `1n` _(expression)_
    - :1320 `toHaveAttribute` expected `'data-state','pass'` _(expression)_
    - :1321 `toBeEnabled` expected _no expected value_ _(none)_
    - :1322 `toContainText` expected `'VALID KEY — AND EVERY COLLEAGUE EXPOSED'` _(literal)_
    - :1323 `toHaveText` expected `'Private memo for B'` _(literal)_
    - :1324 `toHaveText` expected `"Each employee's key pair is valid on its own — e·d ≡ 1 mod φ(N) and the round trip succeeds — and any one of them still decrypts every colleague's mail."` _(literal)_
- `Tab 7: public Bezout arithmetic recovers the message and independently rejects the OAEP contrast` — e2e/claims.spec.ts:1327
    - :1328 `toBeEnabled` expected _no expected value_ _(none)_
    - :1331 `toBe` expected `1n` _(expression)_
    - :1332 `toContainText` expected `'Attack complete'` _(literal)_
    - :1333 `toBe` expected `bad` _(expression)_
    - :1334 `toBe` expected `'Same memo'` _(literal)_
    - :1335 `toBe` expected `await extensionValue(page,'common-em2')` _(expression)_
- `Tab 8: one-bit-only negative fixture recovers low bytes and re-encrypts after exactly bitLength N queries` — e2e/claims.spec.ts:1338
    - :1339 `toBeEnabled` expected _no expected value_ _(none)_
    - :1340 `toHaveText` expected `String(i)` _(expression)_
    - :1341 `toBe` expected `2` _(literal)_
    - :1342 `toContainText` expected `'Recovered with exactly',{timeout:60000}` _(expression)_
    - :1343 `toBe` expected `N.toString(2).length` _(expression)_
    - :1344 `toBe` expected `x` _(expression)_
    - :1345 `toHaveAttribute` expected `'data-state','pass'` _(expression)_
    - :1346 `toHaveText` expected `'The server never returns a plaintext, only one bit, and that is enough to decrypt everything it can be sent.'` _(literal)_
- `Tab 8: real-size cancellation remains partial; resume reaches 2048 verified queries` — e2e/claims.spec.ts:1349
    - :1350 `toBeEnabled` expected _no expected value_ _(none)_
    - :1351 `toContainText` expected `'Recovered with exactly',{timeout:90000}` _(expression)_
- `Tabs 7–8: edits and fresh keys retire results, while identical inputs preserve them` — e2e/claims.spec.ts:1354
    - :1355 `toContainText` expected `'Withheld'` _(literal)_
    - :1356 `toContainText` expected `'Bit index'` _(literal)_
    - :1357 `toBeEnabled` expected _no expected value_ _(none)_
    - :1358 `toBeEnabled` expected _no expected value_ _(none)_
- `standards attributions, printed key sizes and the bar scaling match their sources` — e2e/claims.spec.ts:1387
    - :1394 `expect` expected _no expected value_ _(none)_
    - :1395 `expect` expected _no expected value_ _(none)_
    - :1396 `expect` expected _no expected value_ _(none)_
    - :1397 `expect` expected _no expected value_ _(none)_
    - :1398 `expect` expected _no expected value_ _(none)_
    - :1399 `expect` expected _no expected value_ _(none)_
    - :1400 `expect` expected _no expected value_ _(none)_
    - :1404 `expect` expected _no expected value_ _(none)_
    - :1405 `expect` expected _no expected value_ _(none)_
    - :1406 `expect` expected _no expected value_ _(none)_
    - :1407 `expect` expected _no expected value_ _(none)_
    - :1408 `expect` expected _no expected value_ _(none)_
    - :1409 `expect` expected _no expected value_ _(none)_
    - :1410 `expect` expected _no expected value_ _(none)_
    - :1411 `expect` expected _no expected value_ _(none)_
    - :1412 `expect` expected _no expected value_ _(none)_
    - :1413 `expect` expected _no expected value_ _(none)_
    - :1414 `expect` expected _no expected value_ _(none)_
    - :1415 `expect` expected _no expected value_ _(none)_
    - :1416 `expect` expected _no expected value_ _(none)_
    - :1420 `expect` expected _no expected value_ _(none)_
    - :1424 `expect` expected _no expected value_ _(none)_
    - :1425 `expect` expected _no expected value_ _(none)_
    - :1429 `expect` expected _no expected value_ _(none)_
    - :1430 `expect` expected _no expected value_ _(none)_
    - :1431 `expect` expected _no expected value_ _(none)_
    - :1432 `toMatch` expected `/additional signature candidates remain under\s+evaluation/` _(regex)_
    - :1433 `expect` expected _no expected value_ _(none)_
    - :1434 `expect` expected _no expected value_ _(none)_
    - :1435 `expect` expected _no expected value_ _(none)_
    - :1436 `expect` expected _no expected value_ _(none)_
    - :1437 `expect` expected _no expected value_ _(none)_
    - :1440 `expect` expected _no expected value_ _(none)_
    - :1441 `expect` expected _no expected value_ _(none)_
    - :1449 `expect` expected _no expected value_ _(none)_
    - :1450 `expect` expected _no expected value_ _(none)_
    - :1451 `expect` expected _no expected value_ _(none)_
    - :1452 `expect` expected _no expected value_ _(none)_
    - :1453 `expect` expected _no expected value_ _(none)_
    - :1454 `expect` expected _no expected value_ _(none)_
    - :1455 `expect` expected _no expected value_ _(none)_
    - :1458 `expect` expected _no expected value_ _(none)_
    - :1459 `expect` expected _no expected value_ _(none)_
    - :1460 `expect` expected _no expected value_ _(none)_
    - :1467 `expect` expected _no expected value_ _(none)_
    - :1481 `toHaveLength` expected `1` _(literal)_
    - :1484 `expect` expected _no expected value_ _(none)_
    - :1486 `toBeCloseTo` expected `(bar.bytes / base.bytes) * 100, 1` _(expression)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (17281 bytes)
- `mutation-evidence.json` (45859 bytes)
- `scripts/challenge-mutations.mjs` (12160 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/check-extension-mutations.mjs` (6836 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25015 bytes):

```markdown
## What It Is

RSA Forge is a browser-based interactive demonstration of RSA encryption, signatures, and real attack vectors. It opens with a plain-language, no-math on-ramp — a padlock analogy for public/private keys and the trapdoor nature of RSA — so a newcomer meeting RSA for the first time has a mental model before any parameter appears, while inline "?" glossary tooltips (φ(n), modular exponentiation, MGF1, CRT, semantic security / IND-CCA2, homomorphic) define jargon just-in-time without dumbing down the underlying math. It then covers textbook RSA (raw BigInt modular exponentiation), RSA-OAEP-SHA-256 encryption (RFC 8017 §7.1), RSA-PSS-SHA-256 signatures (RFC 8017 §8.1), Håstad's broadcast attack on small-exponent unpadded RSA, Bleichenbacher's adaptive chosen-ciphertext attack on PKCS#1 v1.5 padding oracles, and the 2026 delayed-target RSA / √eNFS attack from ePrint 2026/2131, which forges e-th roots with temporary raw-RSA oracle access without factoring N or recovering the private key. A "factoring wall" lets you brute-force a real tiny modulus in milliseconds and contrasts that measurement with NIST's approximate 112-bit classical security strength for a well-generated RSA-2048 key; the Bleichenbacher panel demonstrates RSA's multiplicative homomorphism (Enc(a)·Enc(b) = Enc(a·b)) on the live key before the interval search, so the attack reads as consequence rather than magic. RSA security is not solely "factoring" in every model — the paper's result is a narrower oracle-assisted forgery setting, distinct from the ordinary factoring problem. All operations run entirely in the browser using the WebCrypto API for real 2048/4096-bit keys and native JavaScript BigInt for textbook arithmetic; there is no backend.

Two appended tabs add implementation pitfalls and a one-bit decryption oracle. **Implementation Pitfalls** factors a real WebCrypto RSA-2048 key from a software-simulated CRT fault, shows how one employee's private pair breaks a shared modulus, and contrasts the public common-modulus attack with independently randomized OAEP encodings. **Parity Oracle** recovers the raw RSA preimage from only 0/1 answers, revealing bytes from right to left and checking the result by re-encryption. Verify-before-release is enabled on arrival; exposing faults is an explicit broken mode. **Fault the Verifier** faults the modulus a *verifier* holds, Seifert's attack: it takes a real RSA-512 key, faults one byte of its modulus until the faulted N̂ is prime or splits into small primes, builds a private exponent for N̂ with no factoring of the real key, and forges a signature the faulted verifier accepts and an honest one rejects — then reproduces, in the browser, the two facts Muir states about the real 2048-bit Xbox modulus (§4.3).

In the last tab, **Challenge**, students write Håstad's broadcast attack themselves in Python. They recover a new secret message in every game from three unpadded copies with e = 3, and then see the same program fail when every copy has OAEP padding.
```

Full README: https://github.com/systemslibrarian/crypto-lab-rsa-forge/blob/HEAD/README.md

---

## Format Ward

- **slug**: `crypto-lab-format-ward`
- **repo**: https://github.com/systemslibrarian/crypto-lab-format-ward
- **live**: https://systemslibrarian.github.io/crypto-lab-format-ward/
- **commit_sha**: `f3144634d6fb58022779696d34c63e046db7889f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #ff9f1c
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Format Ward  — _read from src/ui.ts_

**Subtitle**: Format-Preserving Encryption · FF1 (NIST SP 800-38G) · FF3-1 (draft only, now dropped)  — _read from src/ui.ts_

**Description**: Encrypt a value through an AES-driven Feistel network and watch the ciphertext keep the input length and stay within the chosen alphabet. Then compare FF1 with FF3-1, which NIST omitted from its latest revision draft.  — _read from src/ui.ts_

**Why it matters**: Format-preserving encryption can fit a field that checks only length and alphabet. Other requirements, such as a checksum or a business rule, can still reject the ciphertext.  — _read from src/ui.ts_

**Card copy**: Encrypt data so it keeps its format with FF1 and FF3-1, study tiny-domain attacks and format leakage, then write a Python chosen-tweak message-recovery program in the Challenge. Compare swap-or-not and authenticated-encryption controls.

**Chips**: FF1 · FF3-1 · AES-256 · Tokenization

**Implements**: AES `src/ff1.ts:47`, AES-CBC `src/ff1.ts:150`, AES-GCM `src/reidentification.ts:62`, FF1 `src/attack.ts:23`

**Attacks shown**: Brute force `src/ui.ts:774`, Chosen-plaintext attack `src/ui.ts:775`

**References**: AES-KW, AES-SIV, ChaCha20, ChaCha20-Poly1305, Poly1305, RSA, RSA-OAEP, SHA-256

**Standards body**: NIST

**Implementation**: local FF1 and FF3-1 / WebCrypto AES / synthetic format matching

**Spec citations, exactly as written**:

- `10.1007/978-3-030-17656-3_4` — first seen README.md:179 (2×)
- `10.1007/978-3-030-84242-0_3` — first seen README.md:175 (2×)
- `10.1007/978-3-319-63715-0_23` — first seen README.md:173 (2×)
- `10.1007/978-3-319-96884-1_8` — first seen README.md:174 (2×)
- `10.1007/978-3-642-05445-7_19` — first seen README.md:171 (2×)
- `10.1007/978-3-642-32009-5_1` — first seen README.md:116 (4×)
- `10.1145/2976749.2978390` — first seen README.md:112 (4×)
- `10.6028/nist.sp.800-38g` — first seen README.md:172 (2×)
- `CRYPTO 2012` — first seen README.md:116 (5×)
- `CRYPTO 2017` — first seen README.md:63 (5×)
- `CRYPTO 2018` — first seen README.md:64 (5×)
- `CRYPTO 2021` — first seen README.md:43 (9×)
- `doi.org/10.1007/978-3-030-17656-3_4` — first seen README.md:179 (2×)
- `doi.org/10.1007/978-3-030-84242-0_3` — first seen README.md:65 (3×)
- `doi.org/10.1007/978-3-319-63715-0_23` — first seen README.md:173 (2×)
- `doi.org/10.1007/978-3-319-96884-1_8` — first seen README.md:174 (2×)
- `doi.org/10.1007/978-3-642-05445-7_19` — first seen README.md:171 (2×)
- `doi.org/10.1007/978-3-642-32009-5_1` — first seen README.md:178 (2×)
- `doi.org/10.1145/2976749.2978390` — first seen README.md:177 (2×)
- `doi.org/10.6028/NIST.SP.800-38G` — first seen README.md:35 (3×)
- `ePrint 2026/993` — first seen src/reading.ts:31 (1×)
- `eprint.iacr.org/2017/521` — first seen README.md:63 (2×)
- `eprint.iacr.org/2018/556` — first seen README.md:64 (2×)
- `eprint.iacr.org/2021/815` — first seen src/ui.ts:1269 (1×)
- `eprint.iacr.org/2026/993` — first seen README.md:85 (3×)
- `EUROCRYPT 2019` — first seen README.md:179 (3×)
- `NIST SP 800-38G` — first seen README.md:35 (4×)
- `NIST SP 800-38G Rev. 1` — first seen README.md:7 (1×)
- `NIST SP 800-38G Rev.1` — first seen src/ui.ts:71 (1×)
- `RFC 5297` — first seen src/ui.ts:1191 (1×)
- `SP 800-38G` — first seen README.md:30 (8×)
- `SP 800-38G Rev. 1` — first seen README.md:17 (14×)

**README — What Can Go Wrong**:

```text
- Beyne’s FF3-1 result is specific to its query model. The linear cryptanalysis (CRYPTO 2021) distinguishes FF3-1 on six-digit decimal values from an ideal tweakable block cipher with advantage at least 1/10 using about 2^23 encryption queries, and NIST dropped the mode from its second public draft. The query count is not a laptop benchmark. In the paper N is the Feistel half-size and N^2 the domain, so that worked example (N = 1000) is a 10^6-value domain — exactly the floor Rev. 1 would later make a requirement, not something below it. Note the common misattribution: Durak-Vaudenay (2017) broke FF3, the 64-bit-tweak original, and FF3-1 was the *response* to that paper — citing it as the reason FF3-1 is unsafe gets the history backwards.
- Invalid FF3-1 tweak length: FF3-1 requires a 56-bit tweak (7 bytes or 14 hex characters). The lab rejects other lengths before returning ciphertext.
- Small-domain leakage risk: small or highly structured domains can make guessing and statistical recovery materially easier for format-preserving modes.
- Deterministic equality leakage from key and tweak reuse: reusing the same key and tweak over repeated identifiers can reveal when plaintext values repeat.
- Alphabet-to-symbol mapping implementation bugs: if an input character is outside the declared alphabet or mapping is inconsistent, encryption fails or yields invalid in-domain behavior.

The browser checks one FF1 AES-256 encryption against [NIST FF1 Sample #8](https://csrc.nist.gov/csrc/media/projects/cryptographic-standards-and-guidelines/documents/examples/ff1samples.pdf#page=76) and one historical FF3-1 AES-128 encryption against the [ACVP example, tg1/tc1](https://pages.nist.gov/ACVP/draft-celi-acvp-symmetric.html). The interactive comparison uses AES-256 for both modes. The two example checks do not constitute NIST validation.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (2 file(s)):

- `docs/evidence/student-challenge-mutations.json` (37127 bytes)
- `tools/check-format-mutations.mjs` (2575 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23958 bytes):

```markdown
## What It Is

Format Ward is a browser demo of format-preserving encryption using FF1 and FF3-1 with AES-256 rounds in a Feistel Network construction. It addresses cases where sensitive identifiers must be encrypted without changing length or allowed character set, so fields that enforce only length and alphabet can store the result. A separate checksum or business-rule validator can still reject it. The demo opens with a zero-config "Start here" step — one input, one Encrypt button, a live plaintext-vs-ciphertext comparison, and a tweak toggle — so the core idea (shape is preserved, the tweak diversifies) lands before any key management appears. It then includes full encrypt and decrypt flows for PAN-like numbers, masked SSN/phone/ZIP formats, and a custom alphabet panel. The final Challenge lets students write a Python message-recovery attack and measure it against FF3-1 and two controls. This is a symmetric-key model, so the same secret key material is required to decrypt what was encrypted.

**Standardization status, up front: FF3-1 was never finalized and has been removed from the current revision draft.** The 2nd public draft of NIST SP 800-38G Rev. 1 (3 February 2025) removes FF3 and FF3-1 entirely, leaving FF1 as the only format-preserving method that draft specifies. The finished 2016 text still contains original FF3; FF3-1 existed only in the 2019 draft. This demo keeps FF3-1 runnable *as an exhibit* — it is the more interesting half of the lesson, because seeing how a small-domain cipher gets broken teaches more than seeing one work. See "Standardization status" below, and the Scope section at the top of the live page.
```

Full README: https://github.com/systemslibrarian/crypto-lab-format-ward/blob/HEAD/README.md

---

## ChaCha20 Stream

- **slug**: `crypto-lab-chacha20-stream`
- **repo**: https://github.com/systemslibrarian/crypto-lab-chacha20-stream
- **live**: https://systemslibrarian.github.io/crypto-lab-chacha20-stream/
- **commit_sha**: `7377578f8e00eea24bddc64b7a21fa77b487a1c3` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #58a6ff
- **MISSING FIELDS**: verification

**Name (H1)**: ChaCha20  — _read from index.html_

**Subtitle**: Stream Cipher · ARX · RFC 8439  — _read from index.html_

**Description**: Encrypt and decrypt with ChaCha20 while watching the ARX quarter-round build a keystream, then XOR it against your message — and see a reused nonce collapse into a two-time pad.  — _read from index.html_

**Why it matters**: Protocols such as TLS 1.3 use ChaCha20-Poly1305 to encrypt and authenticate messages. Reusing a nonce under the same key exposes relationships between messages and can disclose plaintext.  — _read from index.html_

**Card copy**: Step through ChaCha20's quarter-round, watch its keystream, break it by reusing a nonce, and encrypt your own text. Built from add, rotate and XOR, so it needs no AES hardware.

**Chips**: ChaCha20 · ARX · Nonce Reuse · Keystream

**Implements**: ChaCha20 `src/cipher.ts:14`

**Attacks shown**: Ciphertext malleability `README.md:30`, Nonce reuse `src/cipher.ts:41`, Side-channel (unspecified) `index.html:357`

**References**: AES, AES-GCM, AES-SIV, Argon2, ChaCha20-Poly1305, One-time pad, Poly1305, SHA-256, Salsa20, TLS 1.3, XChaCha20-Poly1305

**Standards body**: IETF

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-031-91107-1_15` — first seen README.md:125 (2×)
- `10.1007/978-3-319-71667-1_4` — first seen README.md:122 (2×)
- `10.1007/978-3-540-71039-4_30` — first seen README.md:124 (2×)
- `10.1109/fdtc.2017.14` — first seen README.md:123 (2×)
- `10.1145/1180405.1180435` — first seen README.md:120 (2×)
- `10.1145/3133956.3134027` — first seen README.md:121 (2×)
- `10.17487/rfc8439` — first seen README.md:119 (3×)
- `doi.org/10.1007/978-3-031-91107-1_15` — first seen README.md:125 (2×)
- `doi.org/10.1007/978-3-319-71667-1_4` — first seen README.md:122 (2×)
- `doi.org/10.1007/978-3-540-71039-4_30` — first seen README.md:124 (2×)
- `doi.org/10.1109/fdtc.2017.14` — first seen README.md:123 (2×)
- `doi.org/10.1145/1180405.1180435` — first seen README.md:120 (2×)
- `doi.org/10.1145/3133956.3134027` — first seen README.md:121 (2×)
- `doi.org/10.17487/rfc8439` — first seen README.md:119 (2×)
- `eprint.iacr.org/2025/437` — first seen README.md:80 (2×)
- `EUROCRYPT 2025` — first seen README.md:80 (2×)
- `RFC 8439` — first seen README.md:5 (21×)
- `RFC 9846` — first seen README.md:37 (1×)
- `rfc8439` — first seen README.md:33 (7×)

**README — What Can Go Wrong**:

```text
- **Nonce reuse (two-time pad)** — Encrypting two messages with the same key and nonce produces identical keystreams, so XORing the ciphertexts yields the XOR of the plaintexts. The demo's Section D demonstrates this directly.
- **Missing authentication** — ChaCha20 is malleable: an attacker can flip bits in the ciphertext and the corresponding plaintext bits flip predictably. Without Poly1305 or another MAC, tampered ciphertext decrypts without any error.
- **Counter overflow** — Raw ChaCha20 has 2³² counter values for 64-byte blocks (256 GiB) when starting at zero. RFC 8439 AEAD reserves block zero for the Poly1305 key, leaving 2³² − 1 payload blocks. Stop before the counter wraps.
- **Nonce uniqueness**. The ordinary playground advances a 96-bit session counter for each encryption and saves the ciphertext with its key and nonce. Reloading generates a new key. Deployed protocols must coordinate nonce allocation among senders that share a key. [RFC 8439 §2.3](https://www.rfc-editor.org/rfc/rfc8439#section-2.3)
```

**Claims tested** (e2e/claims.spec.ts, 24 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:60
    - :60 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:61
    - :61 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:67
    - :67 `toBe` expected `0` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:116
    - :116 `expect` expected _no expected value_ _(none)_
- `Section A: the ciphertext shown is ChaCha20 of the key and nonce shown` — e2e/claims.spec.ts:129
    - :132 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :133 `toMatch` expected `/^[0-9a-f]{24}$/` _(regex)_
    - :135 `toBe` expected `'${key.length / 2} bytes'` _(expression)_
    - :136 `toBe` expected `'${nonce.length / 2} bytes'` _(expression)_
    - :144 `toBe` expected `expected` _(expression)_
    - :147 `toBe` expected `'${ptBytes.length} bytes'` _(expression)_
    - :148 `toBe` expected `'${ptBytes.length} bytes'` _(expression)_
    - :149 `toHaveLength` expected `ptBytes.length * 2` _(expression)_
- `Section A: the XOR exhibit is honest — pt ⊕ ks = ct, and its ct row is the ciphertext` — e2e/claims.spec.ts:152
    - :158 `toHaveLength` expected `'ct = pt XOR ks'.length` _(expression)_
    - :162 `toEqual` expected `[...Buffer.from('ct = pt XOR ks', 'utf8')]` _(expression)_
    - :163 `toEqual` expected `opensslKeystream(key, nonce, pt.length)` _(expression)_
    - :165 `toBe` expected `pt[i]! ^ ks[i]!` _(expression)_
    - :168 `toBe` expected `hexOf(ct)` _(expression)_
    - :172 `toBe` expected `'ct = pt XOR ks'` _(literal)_
- `Section A: decrypt round-trips exactly, including multi-byte UTF-8` — e2e/claims.spec.ts:175
    - :179 `expect` expected _no expected value_ _(none)_
    - :183 `toBe` expected `'${byteLen} bytes'` _(expression)_
    - :187 `toEqual` expected `[initial.key, initial.key]` _(expression)_
    - :188 `toBe` expected `3` _(literal)_
    - :191 `toBe` expected `expected` _(expression)_
    - :194 `toBe` expected `message` _(expression)_
- `Section A: emptying the plaintext clears every derived output` — e2e/claims.spec.ts:197
    - :199 `expect` expected _no expected value_ _(none)_
    - :201 `expect` expected _no expected value_ _(none)_
    - :202 `expect` expected _no expected value_ _(none)_
    - :203 `toBe` expected `''` _(literal)_
    - :204 `toBe` expected `'0 bytes'` _(literal)_
    - :205 `toBe` expected `0` _(literal)_
    - :208 `expect` expected _no expected value_ _(none)_
- `Section A: ordinary controls pass accessibility checks at ${width}px` — e2e/claims.spec.ts:212
    - :221 `toEqual` expected `[]` _(expression)_
- `Section B: the keystream grid is the real ChaCha20 block, and Section A visualizes the same bytes` — e2e/claims.spec.ts:227
    - :233 `toHaveLength` expected `64` _(literal)_
    - :235 `toEqual` expected `opensslKeystream(key, nonce)` _(expression)_
    - :240 `toEqual` expected `grid` _(expression)_
- `Section B: a new nonce rekeys the stream and the avalanche readout matches the two grids it compares` — e2e/claims.spec.ts:243
    - :246 `toBeHidden` expected _no expected value_ _(none)_
    - :252 `toBeVisible` expected _no expected value_ _(none)_
    - :255 `toBe` expected `nonceBefore` _(expression)_
    - :256 `toBe` expected `keyBefore` _(expression)_
    - :259 `toEqual` expected `before` _(expression)_
    - :260 `toEqual` expected `opensslKeystream(key, nonce)` _(expression)_
    - :265 `toBe` expected `popcountDiff(before, after)` _(expression)_
    - :266 `toBe` expected `((bits / 512) * 100).toFixed(1)` _(expression)_
- `Section B: regenerating the key refreshes the grid and retracts the stale avalanche stat` — e2e/claims.spec.ts:270
    - :273 `toBeVisible` expected _no expected value_ _(none)_
    - :279 `toBeHidden` expected _no expected value_ _(none)_
    - :283 `toEqual` expected `before` _(expression)_
    - :284 `toEqual` expected `opensslKeystream(key, nonce)` _(expression)_
- `Section B: one flipped nonce bit avalanches into ~half the keystream` — e2e/claims.spec.ts:287
    - :290 `toBeHidden` expected _no expected value_ _(none)_
    - :292 `toBeVisible` expected _no expected value_ _(none)_
    - :296 `toHaveLength` expected `64` _(literal)_
    - :297 `toHaveLength` expected `64` _(literal)_
    - :302 `toEqual` expected `await keystreamGrid(page)` _(expression)_
    - :303 `toEqual` expected `opensslKeystream(key, nonce)` _(expression)_
    - :306 `toEqual` expected `opensslKeystream(key, flipped.toString('hex'))` _(expression)_
    - :309 `toBe` expected `popcountDiff(before, after)` _(expression)_
    - :310 `toBe` expected `((bits / 512) * 100).toFixed(1)` _(expression)_
    - :315 `toBe` expected `changedBytes` _(expression)_
    - :316 `toBe` expected `changedBytes` _(expression)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :320 `expect` expected _no expected value_ _(none)_
- `Section B: the grid colours encode byte value and stay readable` — e2e/claims.spec.ts:323
    - :331 `toHaveLength` expected `64` _(literal)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :355 `expect` expected _no expected value_ _(none)_
- `Section C: the initial state is built from the key and nonce shown above it` — e2e/claims.spec.ts:361
    - :367 `toHaveLength` expected `16` _(literal)_
    - :368 `toHaveLength` expected `0` _(literal)_
    - :369 `expect` expected _no expected value_ _(none)_
    - :370 `toBe` expected `'0'` _(literal)_
    - :373 `toEqual` expected `[0x61707865, 0x3320646e, 0x79622d32, 0x6b206574]` _(expression)_
    - :376 `toBe` expected `le32(key, i)` _(expression)_
    - :378 `toBe` expected `0` _(literal)_
    - :380 `toBe` expected `le32(nonce, i)` _(expression)_
    - :382 `toEqual` expected `[` _(expression)_
- `Section C: each quarter-round mixes the words its label names, alternating column and diagonal` — e2e/claims.spec.ts:389
    - :406 `expect` expected _no expected value_ _(none)_
    - :407 `expect` expected _no expected value_ _(none)_
    - :408 `expect` expected _no expected value_ _(none)_
    - :410 `expect` expected _no expected value_ _(none)_
    - :414 `expect` expected _no expected value_ _(none)_
    - :415 `expect` expected _no expected value_ _(none)_
    - :419 `toEqual` expected `[...indices].sort((x, y) => x - y)` _(expression)_
    - :420 `toEqual` expected `['a', 'b', 'c', 'd']` _(expression)_
    - :422 `expect` expected _no expected value_ _(none)_
    - :427 `toHaveCount` expected `4` _(literal)_
    - :428 `toEqual` expected `OPS` _(expression)_
    - :430 `toBe` expected `'4'` _(literal)_
    - :431 `toEqual` expected `indices.map((i) => '0x' + cells[i]!.value.toString(16).padStart(8, '0'))` _(expression)_
    - :434 `toBe` expected `String(step)` _(expression)_
    - :435 `expect` expected _no expected value_ _(none)_
- `Section C: stepping all 80 quarter-rounds yields exactly the keystream Section B shows` — e2e/claims.spec.ts:439
    - :448 `toContainText` expected `'Complete'` _(literal)_
    - :449 `toBeDisabled` expected _no expected value_ _(none)_
    - :450 `toContainText` expected `'All 80 quarter-rounds complete'` _(literal)_
    - :451 `toBe` expected `'80'` _(literal)_
    - :452 `expect` expected _no expected value_ _(none)_
    - :458 `toEqual` expected `grid` _(expression)_
    - :459 `toEqual` expected `opensslKeystream(key, nonce)` _(expression)_
- `Section C: play auto-advances and pause stops it` — e2e/claims.spec.ts:462
    - :469 `toHaveText` expected `'⏸ Pause'` _(literal)_
    - :475 `toHaveText` expected `'▶ Play'` _(literal)_
    - :478 `toBe` expected `stopped` _(expression)_
- `Section D: reusing a nonce cancels the keystream, and the page shows the leak byte-for-byte` — e2e/claims.spec.ts:483
    - :493 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :494 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :495 `toBe` expected `ct2` _(expression)_
    - :507 `toBe` expected `hexOf([...x1].map((b, i) => b ^ x2[i]!))` _(expression)_
    - :508 `toBe` expected `hexOf(leak)` _(expression)_
    - :511 `toHaveCount` expected `leak.length` _(expression)_
    - :512 `toHaveCount` expected `0` _(literal)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :517 `expect` expected _no expected value_ _(none)_
    - :518 `expect` expected _no expected value_ _(none)_
    - :519 `toContainText` expected `'Never reuse a nonce'` _(literal)_
- `Section D: crib-dragging the right guess recovers the other message with no key` — e2e/claims.spec.ts:522
    - :528 `toBeHidden` expected _no expected value_ _(none)_
    - :530 `toBeVisible` expected _no expected value_ _(none)_
    - :533 `toBe` expected `m1` _(expression)_
    - :536 `toBe` expected `m2` _(expression)_
- `Section D: a wrong guess degrades the recovery exactly where it is wrong` — e2e/claims.spec.ts:539
    - :554 `toHaveLength` expected `m2.length` _(expression)_
    - :555 `toBe` expected `m2[0]` _(expression)_
    - :556 `toBe` expected `m2.slice(1)` _(expression)_
    - :558 `toBe` expected `wrong.charCodeAt(0) ^ leaked` _(expression)_
    - :563 `toBe` expected `m2` _(expression)_
    - :568 `toBe` expected `m1.length` _(expression)_
    - :573 `toBe` expected `m2.slice(0, 7)` _(expression)_
    - :577 `toBe` expected `m2` _(expression)_
- `Section D: shorter of the two messages bounds the leak` — e2e/claims.spec.ts:580
    - :591 `toHaveLength` expected `Math.min(m1.length, m2.length) * 2` _(expression)_
    - :593 `toBe` expected `m2.slice(0, m1.length)` _(expression)_
- `a nonce change anywhere keeps every section describing the same key and nonce` — e2e/claims.spec.ts:598
    - :610 `expect` expected _no expected value_ _(none)_
    - :613 `toHaveText` expected `'consistency across sections'` _(literal)_
    - :616 `toEqual` expected `opensslKeystream(key, nonce)` _(expression)_
    - :622 `toBe` expected `le32(nonce, i)` _(expression)_
- `Challenge: the independently derived zero-plaintext recovery separates reuse from its control` — e2e/claims.spec.ts:626
    - :635 `toHaveAttribute` expected `'data-state', 'complete', { timeout: 180_000 }` _(expression)_
    - :636 `toHaveText` expected `'10'` _(literal)_
    - :641 `toHaveAttribute` expected `'data-state', 'complete', { timeout: 180_000 }` _(expression)_
    - :642 `toHaveText` expected `'0'` _(literal)_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (33412 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15978 bytes):

```markdown
## What It Is

ChaCha20 is a 256-bit stream cipher designed by Daniel J. Bernstein, standardized in RFC 8439. It encrypts data by XORing plaintext with a pseudorandom keystream generated from a 256-bit key, a 96-bit nonce, and a 32-bit block counter. The cipher uses an ARX construction (Add-Rotate-XOR) with fixed additions, rotations, and XORs. It avoids secret-indexed lookup tables. Timing and physical leakage still depend on the implementation and device. This demo implements the full ChaCha20 block function from scratch for visualization and uses `@noble/ciphers` for production encrypt/decrypt operations. The hand-rolled engine is pinned to the official **RFC 8439 test vectors** and cross-checked byte-for-byte against `@noble/ciphers`, giving independent checks of the visualized states on the tested inputs (see [Development](#development)).
```

Full README: https://github.com/systemslibrarian/crypto-lab-chacha20-stream/blob/HEAD/README.md

---

## AEGIS Gate

- **slug**: `crypto-lab-aegis-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-aegis-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-aegis-gate/
- **commit_sha**: `a1d02f15640b3aa579ac39ee15f2a6d52d497c84` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: var(--cyan)
- **MISSING FIELDS**: verification

**Name (H1)**: AEGIS-256  — _read from src/main.ts_

**Subtitle**: AEAD &middot; AES-round sponge &middot; RFC 10032  — _read from src/main.ts_

**Description**: Encrypt, decrypt, and tamper with a message through a 768-bit six-block AEGIS-256 state, verified live against the RFC 10032 Appendix A.3 vectors.  — _read from src/main.ts_

**Why it matters**: AEGIS-256's 256-bit nonce and one-time nonce discipline are what keep it secure at wire speed. Reuse a key+nonce pair and confidentiality and forgery-resistance collapse — Exhibit 3 shows the wreckage.  — _read from src/main.ts_

**Card copy**: Trace the AEGIS-256 cipher's state and authentication, then replay a published ciphertext that is accepted under two different key and associated-data contexts. Compare tag lengths and negative controls.

**Chips**: AEGIS-256 · AES Round Function · 6-State Sponge · Test Vectors

**Implements**: AEGIS-256 `src/aegis.ts:239`, AES `src/aes-round-vis.ts:32`, AES-GCM `src/benchmark.ts:116`

**Attacks shown**: Birthday bound `src/main.ts:320`, Known-plaintext attack `src/nonce-reuse.ts:63`, Nonce reuse `src/birthday.ts:24`

**References**: AES-CCM, AES-SIV, Ascon, Caesar cipher, ChaCha20, ChaCha20-Poly1305, GHASH, Poly1305, SHA-256, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: local TypeScript AEGIS-256 / WebCrypto AES-GCM benchmark

**Spec citations, exactly as written**:

- `10.1007/11605805_1` — first seen README.md:202 (2×)
- `10.1007/978-3-319-93387-0_25` — first seen README.md:201 (2×)
- `10.1007/978-3-662-43414-7_10` — first seen README.md:199 (2×)
- `10.17487/RFC10032` — first seen README.md:198 (2×)
- `10.46586/tosc.v2017.i1.449-473` — first seen README.md:204 (2×)
- `10.46586/tosc.v2019.i4.348-368` — first seen README.md:203 (2×)
- `10.46586/tosc.v2024.i1.135-157` — first seen README.md:205 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:200 (2×)
- `doi.org/10.1007/11605805_1` — first seen README.md:202 (2×)
- `doi.org/10.1007/978-3-319-93387-0_25` — first seen README.md:201 (2×)
- `doi.org/10.1007/978-3-662-43414-7_10` — first seen README.md:199 (2×)
- `doi.org/10.17487/RFC10032` — first seen README.md:198 (3×)
- `doi.org/10.46586/tosc.v2017.i1.449-473` — first seen README.md:204 (2×)
- `doi.org/10.46586/tosc.v2019.i4.348-368` — first seen README.md:203 (2×)
- `doi.org/10.46586/tosc.v2024.i1.135-157` — first seen README.md:76 (5×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:200 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen src/main.ts:340 (1×)
- `draft-denis-tls-aegis-07` — first seen README.md:154 (1×)
- `eprint.iacr.org/2019/1372` — first seen src/main.ts:355 (1×)
- `eprint.iacr.org/2026/1338` — first seen README.md:65 (2×)
- `FIPS 197` — first seen README.md:14 (5×)
- `NIST SP 800-38D` — first seen src/main.ts:340 (1×)
- `RFC 10032` — first seen README.md:5 (51×)
- `RFC 8439` — first seen src/main.ts:331 (1×)
- `RFC 9847` — first seen README.md:154 (2×)
- `rfc10032` — first seen README.md:5 (9×)
- `rfc9847` — first seen README.md:154 (2×)
- `SP 800-38D` — first seen src/birthday.ts:9 (1×)

**README — What Can Go Wrong**:

```text
- RFC 10032 is a finalized IRTF Informational RFC, not an Internet Standard; the two AEGIS TLS cipher-suite code points IANA has registered are Recommended: N (not evaluated by the IETF) and reference an individual draft, not an RFC
- Nonce reuse is catastrophic: same key+nonce across messages leaks plaintext relationships and breaks security
- This implementation is pure TypeScript for education, not native-speed production crypto
- A successful tag check need not identify a unique key: Exhibit 7 executes a
  known-key/variable-AD counterexample for AEGIS-256. This does not contradict
  fixed-key AEAD authenticity; attacker control and the security notion matter.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:49
    - :49 `expect` expected _no expected value_ _(none)_
- `conformance badge passes and its counters are internally consistent` — e2e/claims.spec.ts:63
    - :67 `toHaveText` expected `'PASS'` _(literal)_
    - :68 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :69 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :76 `expect` expected _no expected value_ _(none)_
    - :81 `toBe` expected `total` _(expression)_
    - :82 `toBe` expected `total` _(expression)_
    - :83 `expect` expected _no expected value_ _(none)_
    - :87 `toBeVisible` expected _no expected value_ _(none)_
    - :88 `toHaveCount` expected `encryptions` _(expression)_
    - :89 `toHaveCount` expected `forgeries` _(expression)_
- `every conformance cell is a match and none is a mismatch` — e2e/claims.spec.ts:92
    - :102 `toHaveCount` expected `expectedChecks` _(expression)_
    - :103 `toHaveCount` expected `0` _(literal)_
- `encrypt then decrypt returns the exact plaintext at both tag lengths` — e2e/claims.spec.ts:108
    - :123 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :124 `toBe` expected `utf8ToBytes(PLAINTEXT).length * 2` _(expression)_
    - :125 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :126 `toBe` expected `tagHexChars` _(expression)_
    - :129 `toHaveText` expected `'Decrypt OK: ${PLAINTEXT}'` _(expression)_
- `the authenticated plaintext display preserves a leading U+FEFF` — e2e/claims.spec.ts:133
- `Exhibit 1 ciphertext equals the state machine own C = P xor Z` — e2e/claims.spec.ts:145
    - :154 `toHaveCount` expected `6` _(literal)_
    - :155 `toBeVisible` expected _no expected value_ _(none)_
    - :161 `expect` expected _no expected value_ _(none)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :165 `toBe` expected `cipherBlock![1]` _(expression)_
    - :167 `toBe` expected `cipherBlock![1]` _(expression)_
- `a flipped ciphertext bit is rejected and avalanches the recomputed tag` — e2e/claims.spec.ts:170
    - :177 `toBe` expected `before` _(expression)_
    - :178 `toBe` expected `before.length` _(expression)_
    - :181 `toBeVisible` expected _no expected value_ _(none)_
    - :182 `toBe` expected `1` _(literal)_
    - :184 `toBe` expected `1` _(literal)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :189 `expect` expected _no expected value_ _(none)_
    - :193 `toBeVisible` expected _no expected value_ _(none)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :196 `expect` expected _no expected value_ _(none)_
    - :198 `expect` expected _no expected value_ _(none)_
    - :199 `toBeVisible` expected _no expected value_ _(none)_
- `a flipped tag bit is rejected and reports exactly the one byte altered` — e2e/claims.spec.ts:202
    - :209 `toBe` expected `before` _(expression)_
    - :210 `toBeVisible` expected _no expected value_ _(none)_
    - :211 `toBe` expected `1` _(literal)_
    - :215 `expect` expected _no expected value_ _(none)_
    - :221 `toBe` expected `1` _(literal)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :226 `expect` expected _no expected value_ _(none)_
    - :227 `toBeHidden` expected _no expected value_ _(none)_
- `decrypting a truncated ciphertext is rejected, not silently accepted` — e2e/claims.spec.ts:230
    - :243 `toContainText` expected `'TAMPER DETECTED'` _(literal)_
- `a malformed key is refused with a reason instead of a bogus ciphertext` — e2e/claims.spec.ts:246
    - :250 `toContainText` expected `'32 bytes'` _(literal)_
    - :251 `toContainText` expected `'Error'` _(literal)_
- `avalanche trace starts at one bit and reaches ~half the state` — e2e/claims.spec.ts:256
    - :259 `toBeVisible` expected _no expected value_ _(none)_
    - :263 `toHaveCount` expected `17` _(literal)_
    - :273 `toBe` expected `total` _(expression)_
    - :275 `toBe` expected `'${total} (${((total / 768) * 100).toFixed(1)}%)'` _(expression)_
    - :280 `toBe` expected `1` _(literal)_
    - :282 `expect` expected _no expected value_ _(none)_
    - :283 `expect` expected _no expected value_ _(none)_
    - :286 `expect` expected _no expected value_ _(none)_
    - :287 `expect` expected _no expected value_ _(none)_
- `the AES round stepper counts surviving bytes correctly` — e2e/claims.spec.ts:290
    - :293 `toBeVisible` expected _no expected value_ _(none)_
    - :296 `toHaveCount` expected `1` _(literal)_
    - :301 `toHaveCount` expected `5` _(literal)_
    - :304 `expect` expected _no expected value_ _(none)_
    - :310 `toHaveLength` expected `16` _(literal)_
    - :311 `toHaveLength` expected `16` _(literal)_
    - :315 `toBe` expected `claimed` _(expression)_
    - :317 `expect` expected _no expected value_ _(none)_
- `reused nonces leak the guaranteed prefix and recover the secret` — e2e/claims.spec.ts:322
    - :331 `toBeVisible` expected _no expected value_ _(none)_
    - :334 `toHaveClass` expected `/danger/` _(regex)_
    - :336 `expect` expected _no expected value_ _(none)_
    - :342 `expect` expected _no expected value_ _(none)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :348 `expect` expected _no expected value_ _(none)_
    - :349 `toBe` expected `true` _(expression)_
    - :355 `toBe` expected `xorPt.slice(0, leaked * 2)` _(expression)_
    - :356 `toBe` expected `xorPt.slice(leaked * 2, leaked * 2 + 2)` _(expression)_
    - :360 `toBe` expected `secret.slice(0, leaked)` _(expression)_
    - :361 `expect` expected _no expected value_ _(none)_
    - :366 `toBe` expected `Math.min(secret.length, 46) - leaked` _(expression)_
    - :367 `toBe` expected `secret.slice(leaked)` _(expression)_
    - :369 `toContainText` expected `'${leaked} leading bytes'` _(expression)_
    - :370 `toContainText` expected `'unrecovered in this exercise'` _(literal)_
- `a shared plaintext prefix extends the leak past the guaranteed two blocks` — e2e/claims.spec.ts:373
    - :379 `toBe` expected `secret.slice(0, 16)` _(expression)_
    - :383 `expect` expected _no expected value_ _(none)_
    - :386 `toBe` expected `secret.slice(0, leaked)` _(expression)_
- `fresh nonces distinguish incidental matches from systematic cancellation` — e2e/claims.spec.ts:389
    - :392 `toBeVisible` expected _no expected value_ _(none)_
    - :395 `toHaveClass` expected `/ok/` _(regex)_
    - :397 `expect` expected _no expected value_ _(none)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :407 `expect` expected _no expected value_ _(none)_
    - :408 `toBe` expected `false` _(expression)_
    - :412 `toBe` expected `xorPt` _(expression)_
- `nonce guidance limits what an unrecovered region establishes` — e2e/claims.spec.ts:415
    - :419 `toContainText` expected `'Bytes outside it were not recovered by this exercise.'` _(literal)_
    - :420 `toContainText` expected `'That boundary gives no confidentiality assurance under nonce reuse.'` _(literal)_
    - :421 `toHaveAttribute` expected `'href',` _(expression)_
    - :423 `toContainText` expected `'tail is protected'` _(literal)_
    - :426 `toEqual` expected `[]` _(expression)_
- `birthday explorer shows the 96-bit vs 256-bit nonce gap` — e2e/claims.spec.ts:431
    - :447 `toHaveText` expected `'0'` _(literal)_
    - :448 `expect` expected _no expected value_ _(none)_
    - :454 `toHaveText` expected `'64'` _(literal)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :466 `expect` expected _no expected value_ _(none)_
    - :467 `expect` expected _no expected value_ _(none)_
    - :469 `toBeCloseTo` expected `-160, 0` _(expression)_
    - :474 `toContainText` expected `'No practical limit'` _(literal)_
    - :475 `toHaveAttribute` expected `'href', /rfc10032\.html#section-9\.1\.1$/` _(expression)_
    - :476 `toContainText` expected `'Indefinite'` _(literal)_
    - :477 `toContainText` expected `'practically forever'` _(literal)_
- `benchmark reports one row per size and a tally that sums` — e2e/claims.spec.ts:482
    - :488 `toContainText` expected `'Measured winners on this run', { timeout: 150_000 }` _(expression)_
    - :492 `toHaveLength` expected `4` _(literal)_
    - :496 `toHaveLength` expected `2` _(literal)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :505 `expect` expected _no expected value_ _(none)_
    - :506 `expect` expected _no expected value_ _(none)_
    - :510 `expect` expected _no expected value_ _(none)_
    - :511 `toBe` expected `true` _(expression)_
    - :516 `toHaveCount` expected `sizeLines.length` _(expression)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :522 `toBe` expected `sizeLines.length` _(expression)_
    - :523 `toBe` expected `sizes` _(expression)_
- `a shared link restores the exact scenario` — e2e/claims.spec.ts:528
    - :532 `toHaveValue` expected `KEY` _(expression)_
    - :533 `toHaveValue` expected `NONCE` _(expression)_
    - :534 `toHaveValue` expected `'hdr-42'` _(literal)_
    - :535 `toHaveValue` expected `'shared state'` _(literal)_
    - :536 `toContainText` expected `'Scenario loaded from shared link'` _(literal)_
    - :542 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :543 `toBe` expected `'nothex'` _(literal)_
- `nothing marked hidden is painted, at first paint or after a reveal` — e2e/claims.spec.ts:557
    - :576 `expect` expected _no expected value_ _(none)_
    - :577 `toEqual` expected `[]` _(expression)_
    - :581 `toBeVisible` expected _no expected value_ _(none)_
    - :585 `toEqual` expected `[]` _(expression)_
- `the comparison distinguishes throughput, implementation timing and key length` — e2e/claims.spec.ts:588
    - :591 `toContainText` expected `'cannot establish constant-time execution'` _(literal)_
    - :592 `toContainText` expected `'pure-JavaScript comparison is for AEGIS-128L'` _(literal)_
    - :593 `toContainText` expected `'not benchmark results for this AEGIS-256 code'` _(literal)_
    - :594 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2026/1338'` _(expression)_
    - :597 `toContainText` expected `'at least 128-bit security against forgery'` _(literal)_
    - :598 `toContainText` expected `'squared-correlation contribution about 2−162'` _(literal)_
    - :599 `toContainText` expected `'known- or constant-plaintext blocks'` _(literal)_
    - :600 `toContainText` expected `'aggregated across keys'` _(literal)_
    - :601 `toContainText` expected `'not practical key recovery'` _(literal)_
    - :602 `toContainText` expected `'linear-hull effects'` _(literal)_
    - :603 `toContainText` expected `'The benchmark in Exhibit 5 measures speed'` _(literal)_
    - :604 `toHaveCount` expected `1` _(literal)_
    - :607 `toContainText` expected `'Teaching-only failure diagnostic'` _(literal)_
    - :608 `toContainText` expected `'release neither unverified plaintext nor the computed authentication tag'` _(literal)_
    - :609 `toContainText` expected `'returns only null on failure'` _(literal)_
    - :610 `toHaveAttribute` expected `'href', 'https://www.rfc-editor.org/rfc/rfc10032#section-9.2'` _(expression)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (14579 bytes)
- `scripts/challenge-mutations.mjs` (10288 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `tools/check-commitment-mutations.mjs` (2518 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19227 bytes):

```markdown
## What It Is
Browser-based AEGIS-256 authenticated encryption demo implementing
[RFC 10032](https://www.rfc-editor.org/rfc/rfc10032) (CFRG, September 2026),
an IRTF Informational RFC rather than an Internet Standard. AEGIS-256 is an
AES-based AEAD designed for high-performance applications, using the AES
round function directly to build a sponge-like construction with 768-bit
state and 256-bit nonces. All 6-state updates, AES round function, and
the authentication tag derivation are implemented from the RFC
and verified against its Appendix A.3 test vectors. Both the 128-bit and
256-bit tag variants are supported. No external crypto libraries are used;
the AES S-box, ShiftRows, MixColumns, and GF(2^8) multiplication are
implemented from FIPS 197.

The page opens by replaying all nine encryption and rejection vectors in RFC 10032 Appendix A.3 through this
implementation's own encrypt path, in your browser, and showing the result
byte-for-byte — both the five encryption vectors (ciphertext, 128-bit tag,
256-bit tag, and a decrypt round-trip) and the four must-reject forgery
vectors, so "verified against the official vectors" is something you watch
happen rather than take on trust. The same vectors are exercised in the test
suite (`npm test`), and a guard test keeps the in-browser copy byte-identical
to the authoritative fixture so the two cannot drift.

A Python **Challenge** after the exhibits lets you build Exhibit 7's result
yourself with fresh random keys: you steer a second key's state onto the
sender's state with six blocks of associated data, and the page measures how
often the lab's real decryption accepts one ciphertext under both keys.

A collapsible **"New to AEAD?" primer** sits above Exhibit 1, defining
plaintext, ciphertext, tag, nonce, and associated data in plain language —
before any hex appears — so a newcomer has an on-ramp and a cryptographer can
skip it.

Seven interactive exhibits go beyond a byte dump:

- **Encrypt / tamper (Exhibit 1)** — encrypt your own input with either tag
  length, flip a single bit of ciphertext or tag and see exactly where it
  landed, and watch the recomputed tag diverge in nearly every byte. A failed
  tamper links straight to the avalanche in Exhibit 2 that explains why one bit
  changes the whole tag. The recomputed-tag display is explicitly teaching-only:
  [RFC 10032 §9.2](https://www.rfc-editor.org/rfc/rfc10032.html#section-9.2)
  requires production implementations to release neither unverified plaintext
  nor the computed tag after verification fails, and the repository's ordinary
  high-level decrypt wrapper returns only `null`. Any scenario is shareable as a
  URL, so a class can open one link in a known state.
- **The state machine, live (Exhibit 2)** — step Init / Absorb / Enc / Finalize
  on the real implementation, with an animated dataflow diagram, byte-level
  diff highlighting between steps, the extracted keystream `Z`, and the
  compacted RFC 10032 pseudocode alongside, highlighting whichever function ran.
  A collapsible **"open the black box"** sub-panel runs one real AES round on the
  live S0 block stage by stage — SubBytes (S-box), ShiftRows, MixColumns, and the
  round-key XOR — so "AES-based" becomes a mechanism you watch, not an assertion.
  An avalanche heatmap shows one flipped nonce bit diffusing to ~50% of the
  768-bit state across the 16 setup updates.
- **The nonce-reuse catastrophe (Exhibit 3)** — the known-message comparison
  highlights the plaintext recovered in the exercise. The remaining bytes are
  unrecovered in this exercise. The observed boundary gives no confidentiality
  assurance under nonce reuse. Use a unique nonce for each encryption under the
  same key ([RFC 10032 §9.1.1](https://www.rfc-editor.org/rfc/rfc10032.html#section-9.1.1)).
- **Birthday-bound explorer (Exhibit 4)** — a slider comparing random-nonce
  collision probability for 96-bit vs 256-bit nonces, one reason to choose AEGIS-256.
- **Live throughput benchmark (Exhibit

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-aegis-gate/blob/HEAD/README.md

---

## Ascon

- **slug**: `crypto-lab-ascon`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ascon
- **live**: https://systemslibrarian.github.io/crypto-lab-ascon/
- **commit_sha**: `a6d6a01bdf71d4b6241773643b7352add77b9e53` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | HASHING & KDFS  ·  **level**: advanced  ·  **--accent**: #00d4ff
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Ascon  — _read from src/main.ts_

**Subtitle**: NIST Lightweight Cryptography · NIST SP 800-232  — _read from src/main.ts_

**Description**: Watch the 320-bit permutation diffuse, then run real Ascon-AEAD128 encryption, Ascon-Hash256, and the XOF — implemented from NIST SP 800-232 and tested against Ascon reference vectors.  — _read from src/main.ts_

**Why it matters**: Ascon uses a 320-bit permutation for authenticated encryption, hashing and extendable output on constrained devices. Its bitsliced S-box uses fixed bitwise operations. Timing and physical leakage depend on the implementation and device.  — _read from src/main.ts_

**Card copy**: Encrypt and hash with Ascon's lightweight AEAD and hash, watch the avalanche, reuse a nonce to see what leaks, check two honest packets, and tamper with ciphertext or tags.

**Chips**: Ascon-AEAD128 · Ascon-Hash256 · Lightweight Crypto · IoT

**Implements**: AES `src/ui/benchmark.ts:105`, AES-GCM `src/ui/benchmark.ts:103`, Ascon `src/aead.ts:137`, SHA-256 `src/ui/benchmark.ts:111`

**Attacks shown**: Nonce reuse `src/main.ts:33`, Timing side-channel `src/ui/quiz.ts:56`

**Comment-only (named in code comments, not executed)**: ChaCha20 `src/ui/noncereuse.ts:16`

**References**: AEGIS-256, ChaCha20, ChaCha20-Poly1305, GHASH, Poly1305, SHA-3, Serpent

**Standards body**: NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/s00145-021-09398-9` — first seen README.md:96 (2×)
- `10.46586/tches.v2023.i4.344-366` — first seen README.md:101 (2×)
- `10.46586/tosc.v2021.i1.130-155` — first seen README.md:99 (2×)
- `10.46586/tosc.v2022.i4.120-144` — first seen README.md:98 (3×)
- `10.46586/tosc.v2025.i1.138-210` — first seen README.md:97 (2×)
- `10.6028/NIST.SP.800-232` — first seen README.md:95 (3×)
- `doi.org/10.1007/s00145-021-09398-9` — first seen README.md:96 (2×)
- `doi.org/10.46586/tches.v2023.i4.344-366` — first seen README.md:101 (2×)
- `doi.org/10.46586/tosc.v2021.i1.130-155` — first seen README.md:99 (2×)
- `doi.org/10.46586/tosc.v2022.i4.120-144` — first seen README.md:98 (2×)
- `doi.org/10.46586/tosc.v2025.i1.138-210` — first seen README.md:80 (3×)
- `doi.org/10.46586/tosc.v2025.i3.729-754:` — first seen README.md:87 (1×)
- `doi.org/10.6028/NIST.SP.800-232` — first seen README.md:12 (5×)
- `ePrint 2026/1160` — first seen README.md:51 (1×)
- `eprint.iacr.org/2020/659` — first seen README.md:87 (2×)
- `eprint.iacr.org/2023/1598` — first seen README.md:100 (2×)
- `eprint.iacr.org/2026/1160` — first seen README.md:51 (3×)
- `FIPS 197` — first seen src/main.ts:199 (1×)
- `NIST SP 800-232` — first seen README.md:4 (20×)
- `RFC 8439` — first seen src/main.ts:199 (1×)
- `SP 800-232` — first seen scripts/generate-og-image.mjs:143 (1×)

**README — What Can Go Wrong**:

```text
- 128-bit keys provide a smaller long-term margin than AES-256.
- BigInt in browsers is slower than native 64-bit C/Rust implementations.
- Ascon has less historical cryptanalysis depth than AES, even as a finalized NIST standard.
- Nonce reuse with Ascon-AEAD128 can disclose plaintext relationships even when honestly generated packets have valid tags. Keep nonces unique; acceptance of those packets does not establish general authenticity under nonce misuse.
- Committing security (research update, 15 November 2026): [*Generic Committing Attacks: Zero-Padded Ascon is Less Secure than Expected*, ePrint 2026/1160](https://eprint.iacr.org/2026/1160) gives generic committing attacks — one ciphertext decrypting under more than one (key, nonce, associated data) context — on sponge-based AEAD, including a counterexample to the earlier proof for zero-padded Ascon-like schemes (with 128-bit tags and 256-bit zero-padding, claimed 192-bit committing security falls to 130 bits), and states the attacks are applicable to the standardized Ascon (its §4.2 worked examples are for zero-padded configurations: for the NIST standard it supposes the tag truncated to 64 bits with 64-bit prefix zero-padding, where the generic committing-attack cost falls from 2^64 to 2^62.01 — not a result against Ascon-AEAD128's standard padding on its own). This concerns context commitment, not the 128-bit confidentiality and integrity strengths NIST SP 800-232 specifies for Ascon-AEAD128; the standard makes no committing-security claim (it notes the property "was also evaluated" in cited work and limits its nonce-masking option to uses where context commitment is not a concern). This exhibit runs Ascon-AEAD128 with the standard's pad-with-1-then-zeros rule, implements no zero-padding variant, and makes no commitment claim, so no measured result here depends on a ciphertext committing to its key or context.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (4 file(s)):

- `mutation-evidence.json` (18989 bytes)
- `scripts/check-mutations.mjs` (9598 bytes)
- `src/permutation.ts` (3267 bytes)
- `test/permutation.test.ts` (1172 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18697 bytes):

```markdown
## What It Is
Browser-based demo of Ascon, the NIST Lightweight Cryptography Standard (NIST SP 800-232, 2025). It implements three of its four standardized algorithms — Ascon-AEAD128 authenticated encryption, Ascon-Hash256, and Ascon-XOF128 (the fourth, Ascon-CXOF128, is not covered) — from the specification using real bitwise arithmetic with no external crypto libraries. All 64-bit operations use BigInt for precision. The sponge construction, S-box, and linear diffusion layer are implemented directly from the spec and tested against the [Ascon design team’s reference vectors](https://github.com/ascon/ascon-c). The interactive sponge exhibit renders the actual 320 bits of live state — every square is a real bit — so you can watch the permutation diffuse the state toward ~50% density rather than trusting a decorative bar. The final Challenge runs your own Python program against fresh one-block games: with a repeated nonce it recovers a hidden block exactly, and with a fresh nonce for each message the same program fails.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ascon/blob/HEAD/README.md

---

## ElGamal Plain

- **slug**: `crypto-lab-elgamal-plain`
- **repo**: https://github.com/systemslibrarian/crypto-lab-elgamal-plain
- **live**: https://systemslibrarian.github.io/crypto-lab-elgamal-plain/
- **commit_sha**: `411dfd2b221b1c6733d89bac456b68306dd56021` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | HOMOMORPHIC  ·  **level**: intermediate  ·  **--accent**: var(--public)
- **MISSING FIELDS**: verification

**Name (H1)**: ElGamal  — _read from src/main.ts_

**Subtitle**: Public-Key Encryption · Discrete-Log Problem  — _read from src/main.ts_

**Description**: Encrypt, decrypt, multiply ciphertexts homomorphically, and re-randomize them in a browser-only lab over a toy group and RFC 3526 Group 14 — every value computed on your device.  — _read from src/main.ts_

**Why it matters**: The discrete-log problem underpins ElGamal, DSA, and Diffie-Hellman. Quantum computers already exist. Fault tolerance controls errors during computation. Q-Day here would also require enough capacity and speed to compromise deployed keys. Homomorphic, non-deterministic ciphertexts power mix-nets and e-voting — yet weak groups, reused nonces, and malleability turn that same math into real breaks.  — _read from src/main.ts_

**Card copy**: Taher ElGamal's 1985 encryption: fresh randomness every time, multiplying ciphertexts multiplies messages, and re-randomizing a ciphertext without changing its message, in toy and RFC 3526 groups.

**Chips**: ElGamal · RFC 3526 Group 14 · Homomorphism · Re-randomization

**Implements**: Baby-step giant-step `src/attacks.ts:35`, ElGamal `src/attacks.ts:1`, HMAC `src/authenticated.ts:83`, SHA-256 `src/authenticated.ts:62`

**Attacks shown**: Brute force `src/attacks.ts:40`, Chosen-ciphertext attack `src/main.ts:210`, Chosen-plaintext attack `brief-extension.md:37`, Ciphertext malleability `src/main.ts:207`, Discrete log `src/attacks.ts:7`, Key recovery `src/main.ts:361`, Nonce reuse `src/main.ts:361`, Signature malleability `README.md:41`

**Comment-only (named in code comments, not executed)**: Diffie-Hellman `src/authenticated.ts:5`, Miller–Rabin `src/modular.ts:145`

**References**: DSA, Diffie-Hellman, ECDSA, Goldwasser–Micali, HPKE, Paillier, RSA, RSA-OAEP, Shor's algorithm, ristretto255

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44448-3_3` — first seen README.md:189 (1×)
- `10.1007/3-540-45353-9_12` — first seen README.md:192 (1×)
- `10.1007/bfb0054851` — first seen README.md:190 (1×)
- `10.1007/bfb0055717` — first seen README.md:193 (1×)
- `10.1109/TIT.1985.1057074` — first seen README.md:187 (1×)
- `10.1145/2810103.2813707` — first seen README.md:188 (1×)
- `10.1145/3460120.3485257` — first seen README.md:191 (1×)
- `10.17487/RFC3526` — first seen README.md:194 (1×)
- `ASIACRYPT 2000` — first seen README.md:189 (1×)
- `doi.org/10.1007/3-540-44448-3_3` — first seen README.md:189 (1×)
- `doi.org/10.1007/3-540-45353-9_12` — first seen README.md:192 (1×)
- `doi.org/10.1007/bfb0054851` — first seen README.md:190 (1×)
- `doi.org/10.1007/bfb0055717` — first seen README.md:193 (1×)
- `doi.org/10.1109/TIT.1985.1057074` — first seen README.md:187 (2×)
- `doi.org/10.1145/2810103.2813707` — first seen README.md:188 (1×)
- `doi.org/10.1145/3460120.3485257` — first seen README.md:191 (1×)
- `doi.org/10.17487/RFC3526` — first seen README.md:194 (3×)
- `eprint.iacr.org/1998/006` — first seen src/main.ts:361 (1×)
- `eprint.iacr.org/2001/085` — first seen src/main.ts:361 (1×)
- `eprint.iacr.org/2007/119` — first seen src/main.ts:361 (1×)
- `Eurocrypt 1996` — first seen src/signatures.ts:182 (1×)
- `FIPS 186` — first seen src/main.ts:433 (1×)
- `RFC 3526` — first seen README.md:5 (21×)
- `RFC 6101` — first seen src/main.ts:427 (1×)
- `RFC3526` — first seen src/groups.ts:12 (9×)

**README — What Can Go Wrong**:

```text
- Plain ElGamal is malleable. An attacker can transform ciphertexts algebraically into related plaintexts. (Exhibit 6)
- Reusing ephemeral `k` is catastrophic: it leaks a message in encryption (Exhibit 5) and the entire private key in signatures (Exhibit 9).
- Weak message encodings can leak structure (`m=0`, `m=1`, or low-entropy domains).
- The toy group is intentionally insecure and brute-force breakable. (Exhibit 4)
- Post-quantum note: Shor's algorithm threatens ElGamal over finite fields on a sufficiently capable quantum computer. Fault tolerance helps control errors. Q-Day for ElGamal would also require enough capacity and speed to compromise deployed keys in practice.
```

**Claims tested** (e2e/claims.spec.ts, 33 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:25
    - :25 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:93
    - :93 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:100
    - :100 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:109
    - :109 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:117
    - :117 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:125
    - :125 `expect` expected _no expected value_ _(none)_
- `guided walkthrough steps through a full encrypt/decrypt whose arithmetic checks out` — e2e/claims.spec.ts:135
    - :138 `toHaveText` expected `'Step 1 of 10'` _(literal)_
    - :139 `toHaveCount` expected `1` _(literal)_
    - :140 `toBeDisabled` expected _no expected value_ _(none)_
    - :141 `toBeEnabled` expected _no expected value_ _(none)_
    - :145 `toHaveText` expected `'Step ${i} of 10'` _(expression)_
    - :146 `toHaveCount` expected `i` _(expression)_
    - :148 `toBeDisabled` expected _no expected value_ _(none)_
    - :149 `toBeEnabled` expected _no expected value_ _(none)_
    - :156 `toBe` expected `P` _(expression)_
    - :157 `toBe` expected `G` _(expression)_
    - :163 `expect` expected _no expected value_ _(none)_
    - :164 `expect` expected _no expected value_ _(none)_
    - :165 `toBe` expected `modPow(G, x, P)` _(expression)_
    - :170 `expect` expected _no expected value_ _(none)_
    - :171 `expect` expected _no expected value_ _(none)_
    - :173 `toBe` expected `modPow(G, k, P)` _(expression)_
    - :177 `toBe` expected `modPow(y, k, P)` _(expression)_
    - :178 `toBe` expected `(m * yk) % P` _(expression)_
    - :181 `toEqual` expected `{ c1, c2 }` _(expression)_
    - :186 `toBe` expected `modPow(c1, x, P)` _(expression)_
    - :187 `toBe` expected `yk` _(expression)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :191 `toBe` expected `1n` _(expression)_
    - :195 `toBe` expected `(c2 * sInv) % P` _(expression)_
    - :196 `toBe` expected `m` _(expression)_
    - :197 `expect` expected _no expected value_ _(none)_
    - :205 `toHaveText` expected `'Step 1 of 10'` _(literal)_
    - :206 `toHaveCount` expected `1` _(literal)_
    - :207 `toBeDisabled` expected _no expected value_ _(none)_
    - :209 `toHaveCount` expected `10` _(literal)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :212 `expect` expected _no expected value_ _(none)_
- `toy keygen, encryption and decryption agree with the group arithmetic` — e2e/claims.spec.ts:217
    - :223 `expect` expected _no expected value_ _(none)_
    - :224 `expect` expected _no expected value_ _(none)_
    - :225 `toBe` expected `modPow(G, x, P)` _(expression)_
    - :230 `toBe` expected `'ok'` _(literal)_
    - :235 `toBe` expected `42n` _(expression)_
    - :236 `toBe` expected `modPow(G, k, P)` _(expression)_
    - :237 `toBe` expected `(m * modPow(y, k, P)) % P` _(expression)_
    - :238 `toEqual` expected `{ c1, c2 }` _(expression)_
    - :242 `toBe` expected `'ok'` _(literal)_
    - :243 `toEqual` expected `{ c1, c2 }` _(expression)_
    - :247 `toBe` expected `modPow(c1, x, P)` _(expression)_
    - :248 `toBe` expected `1n` _(expression)_
    - :249 `toBe` expected `(c2 * sInv) % P` _(expression)_
    - :250 `toBe` expected `m` _(expression)_
    - :251 `expect` expected _no expected value_ _(none)_
- `text mode encodes UTF-8 to an integer in Z*p and decodes it back` — e2e/claims.spec.ts:254
    - :260 `toHaveValue` expected `'yes'` _(literal)_
    - :262 `toBe` expected `'error'` _(literal)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :267 `toBe` expected `'ok'` _(literal)_
    - :269 `toBe` expected `(1n << 8n) | 65n` _(expression)_
    - :273 `toBe` expected `m` _(expression)_
    - :274 `expect` expected _no expected value_ _(none)_
    - :275 `expect` expected _no expected value_ _(none)_
- `encryption is non-deterministic and still decrypts in RFC 3526 Group 14` — e2e/claims.spec.ts:278
    - :284 `toHaveText` expected `'Not generated'` _(literal)_
    - :286 `toContainText` expected `'TOY mode'` _(literal)_
    - :289 `toContainText` expected `'TOY mode'` _(literal)_
    - :290 `toContainText` expected `'still plain ElGamal: it leaks one bit of a raw message'` _(literal)_
    - :291 `toHaveText` expected `'Not generated'` _(literal)_
    - :292 `toHaveText` expected `'Not generated'` _(literal)_
    - :293 `expect` expected _no expected value_ _(none)_
    - :295 `toContainText` expected `'TOY mode'` _(literal)_
    - :301 `expect` expected _no expected value_ _(none)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :312 `expect` expected _no expected value_ _(none)_
    - :316 `toBe` expected `newLine.replace('New c1      =', '').trim()` _(expression)_
    - :317 `toBe` expected `firstC1` _(expression)_
    - :321 `toBe` expected `'ok'` _(literal)_
    - :322 `toBe` expected `42n` _(expression)_
    - :323 `expect` expected _no expected value_ _(none)_
- `exhibit 1 refuses every invalid input with a reason` — e2e/claims.spec.ts:326
    - :332 `toBe` expected `'error'` _(literal)_
    - :333 `expect` expected _no expected value_ _(none)_
    - :334 `toBe` expected `'error'` _(literal)_
    - :335 `expect` expected _no expected value_ _(none)_
    - :338 `toBe` expected `'error'` _(literal)_
    - :339 `expect` expected _no expected value_ _(none)_
    - :344 `toBe` expected `'error'` _(literal)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :348 `toBe` expected `'error'` _(literal)_
    - :349 `expect` expected _no expected value_ _(none)_
    - :353 `toBe` expected `'error'` _(literal)_
    - :354 `expect` expected _no expected value_ _(none)_
    - :358 `toBe` expected `'error'` _(literal)_
    - :359 `expect` expected _no expected value_ _(none)_
    - :363 `toBe` expected `'error'` _(literal)_
    - :364 `expect` expected _no expected value_ _(none)_
- `the discrete-log scatter plots the whole subgroup and the marker sits on it` — e2e/claims.spec.ts:369
    - :373 `toHaveCount` expected `Number(Q)` _(expression)_
    - :375 `toBe` expected `Number(Q)` _(expression)_
    - :378 `toHaveAttribute` expected `'max', String(Q - 1n)` _(expression)_
    - :384 `toHaveText` expected `String(exp)` _(expression)_
    - :385 `toHaveText` expected `'x = ${exp}, y = g^${exp} mod p = ${expected}'` _(expression)_
    - :390 `toHaveCount` expected `1` _(literal)_
    - :395 `expect` expected _no expected value_ _(none)_
    - :396 `expect` expected _no expected value_ _(none)_
    - :397 `toHaveText` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :404 `expect` expected _no expected value_ _(none)_
    - :405 `toHaveAttribute` expected `'href', '#exhibit4'` _(expression)_
    - :408 `expect` expected _no expected value_ _(none)_
- `homomorphic product decrypts to m1·m2 mod p, including when it wraps` — e2e/claims.spec.ts:413
    - :421 `toBe` expected `'ok'` _(literal)_
    - :427 `toBe` expected `(ct1.c1 * ct2.c1) % P` _(expression)_
    - :428 `toBe` expected `(ct1.c2 * ct2.c2) % P` _(expression)_
    - :432 `toBe` expected `(m1 * m2) % P` _(expression)_
    - :433 `toBe` expected `expected` _(expression)_
    - :434 `expect` expected _no expected value_ _(none)_
    - :443 `toBe` expected `'error'` _(literal)_
    - :444 `expect` expected _no expected value_ _(none)_
- `re-randomization changes the ciphertext but not the plaintext` — e2e/claims.spec.ts:449
    - :458 `toBe` expected `'ok'` _(literal)_
    - :460 `toEqual` expected `original` _(expression)_
    - :462 `toEqual` expected `original` _(expression)_
    - :463 `expect` expected _no expected value_ _(none)_
    - :467 `toBe` expected `42n` _(expression)_
    - :468 `toBe` expected `before` _(expression)_
    - :469 `expect` expected _no expected value_ _(none)_
- `the mix-net shuffles and refreshes three ballots without losing them` — e2e/claims.spec.ts:472
    - :476 `toBe` expected `'ok'` _(literal)_
    - :483 `toEqual` expected `[11n, 19n, 29n]` _(expression)_
    - :485 `toEqual` expected `[29n, 11n, 19n]` _(expression)_
    - :488 `toBe` expected `false` _(expression)_
    - :489 `toBe` expected `3` _(literal)_
- `the discrete-log attack recovers the toy private key in a countable number of steps` — e2e/claims.spec.ts:494
    - :498 `toBe` expected `'ok'` _(literal)_
    - :503 `toBe` expected `actual` _(expression)_
    - :504 `toBe` expected `y` _(expression)_
    - :505 `expect` expected _no expected value_ _(none)_
    - :511 `toBe` expected `m + recovered / m + 1n` _(expression)_
    - :512 `expect` expected _no expected value_ _(none)_
    - :513 `expect` expected _no expected value_ _(none)_
- `reusing k leaks the secret plaintext to an attacker with no private key` — e2e/claims.spec.ts:518
    - :524 `toBe` expected `'ok'` _(literal)_
    - :528 `toBe` expected `ct2.c1` _(expression)_
    - :529 `expect` expected _no expected value_ _(none)_
    - :533 `toBe` expected `(1337n * ct1.c2) % P` _(expression)_
    - :535 `toBe` expected `1337n` _(expression)_
    - :536 `toBe` expected `1337n` _(expression)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :541 `toBe` expected `'error'` _(literal)_
    - :542 `expect` expected _no expected value_ _(none)_
- `mauling c2 by t silently turns the decryption into m·t mod p` — e2e/claims.spec.ts:547
    - :555 `toBe` expected `'ok'` _(literal)_
    - :559 `toBe` expected `honest.c1` _(expression)_
    - :560 `toBe` expected `(honest.c2 * t) % P` _(expression)_
    - :564 `toBe` expected `(m * t) % P` _(expression)_
    - :565 `toBe` expected `predicted` _(expression)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :571 `expect` expected _no expected value_ _(none)_
    - :573 `expect` expected _no expected value_ _(none)_
    - :577 `toBe` expected `'error'` _(literal)_
    - :578 `expect` expected _no expected value_ _(none)_
- `authenticated ElGamal accepts the honest ciphertext and rejects the mauled one` — e2e/claims.spec.ts:583
    - :588 `toContainText` expected `'Owner verifies MAC'` _(literal)_
    - :590 `toBe` expected `'ok'` _(literal)_
    - :594 `toBe` expected `honest.c1` _(expression)_
    - :595 `toBe` expected `(honest.c2 * 2n) % P` _(expression)_
    - :596 `toMatch` expected `/MAC tag = [0-9a-f]{32}…/` _(regex)_
    - :598 `expect` expected _no expected value_ _(none)_
    - :599 `toBe` expected `100n` _(expression)_
    - :600 `expect` expected _no expected value_ _(none)_
    - :601 `expect` expected _no expected value_ _(none)_
    - :602 `expect` expected _no expected value_ _(none)_
    - :608 `toContainText` expected `'t = 1 leaves the ciphertext unchanged'` _(literal)_
    - :611 `toEqual` expected `honest1` _(expression)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :617 `toHaveAttribute` expected `'data-state', 'error'` _(expression)_
    - :618 `expect` expected _no expected value_ _(none)_
- `a signature verifies against the rendered (r, s) and fails on a changed message` — e2e/claims.spec.ts:623
    - :628 `toBe` expected `'ok'` _(literal)_
    - :636 `toBe` expected `1234n` _(expression)_
    - :637 `toBe` expected `modPow(SIGN_G, x, P)` _(expression)_
    - :638 `toBe` expected `modPow(SIGN_G, k, P)` _(expression)_
    - :639 `toBe` expected `mod(h - x * r, SIGN_N)` _(expression)_
    - :640 `toBe` expected `true` _(expression)_
    - :641 `expect` expected _no expected value_ _(none)_
    - :644 `toBe` expected `h` _(expression)_
    - :645 `toBe` expected `false` _(expression)_
    - :646 `expect` expected _no expected value_ _(none)_
    - :651 `toBe` expected `'error'` _(literal)_
    - :652 `expect` expected _no expected value_ _(none)_
- `nonce reuse across two signatures hands over the whole private key` — e2e/claims.spec.ts:656
    - :662 `toBe` expected `'ok'` _(literal)_
    - :668 `toBe` expected `111n` _(expression)_
    - :669 `toBe` expected `222n` _(expression)_
    - :670 `toBe` expected `sig2.c1` _(expression)_
    - :671 `expect` expected _no expected value_ _(none)_
    - :681 `toBe` expected `actualK` _(expression)_
    - :682 `toBe` expected `modPow(SIGN_G, recoveredK, P)` _(expression)_
    - :683 `toBe` expected `mod(h1 - h2, SIGN_N)` _(expression)_
    - :684 `toBe` expected `actualX` _(expression)_
    - :685 `toBe` expected `mod(h1 - s1 * recoveredK, SIGN_N)` _(expression)_
    - :689 `toBe` expected `true` _(expression)_
    - :690 `toBe` expected `true` _(expression)_
    - :691 `expect` expected _no expected value_ _(none)_
    - :695 `toBe` expected `'error'` _(literal)_
    - :696 `expect` expected _no expected value_ _(none)_
- `the ElGamal vs RSA exhibit contrasts both hard problems` — e2e/claims.spec.ts:701
    - :704 `toHaveCount` expected `6` _(literal)_
    - :705 `toContainText` expected `'Discrete Logarithm Problem'` _(literal)_
    - :706 `toContainText` expected `'Integer Factorization'` _(literal)_
    - :707 `toContainText` expected `'Pair (c1, c2)'` _(literal)_
    - :708 `toContainText` expected `'Yes (fresh k each encryption)'` _(literal)_
    - :709 `toHaveCount` expected `2` _(literal)_
- `Cramer–Shoup round trip and histogram agree with independently recomputed toy values` — e2e/claims.spec.ts:712
    - :715 `toContainText` expected `'check equal'` _(literal)_
    - :725 `toBe` expected `csAlphaIndependent(u1, u2, e)` _(expression)_
    - :726 `toBe` expected `v` _(expression)_
    - :727 `expect` expected _no expected value_ _(none)_
    - :731 `toContainText` expected `'Public g1='` _(literal)_
    - :733 `toContainText` expected `'Histogram: 1 occupied check values'` _(literal)_
    - :738 `toBe` expected `csField(publicLine, 'g2')` _(expression)_
    - :743 `toBe` expected `csAlphaIndependent(csField(validQuery, 'u1'), csField(validQuery, 'u2'), csField(validQuery, 'e'))` _(expression)_
    - :744 `toBe` expected `csField(validQuery, 'v')` _(expression)_
    - :745 `expect` expected _no expected value_ _(none)_
    - :748 `toContainText` expected `'Histogram: 1019 occupied check values'` _(literal)_
    - :752 `toBe` expected `csAlphaIndependent(csField(query, 'u1'), csField(query, 'u2'), csField(query, 'e'))` _(expression)_
    - :760 `toHaveLength` expected `Number(Q)` _(expression)_
    - :761 `toEqual` expected `new Set([Number(Q)])` _(expression)_
    - :762 `expect` expected _no expected value_ _(none)_
    - :766 `toContainText` expected `'Decryptor: REJECTED'` _(literal)_
    - :772 `toBe` expected `csField(first, name) * csField(second, name) % P` _(expression)_
    - :778 `toBe` expected `csField(product, 'v')` _(expression)_
    - :779 `toContainText` expected `'reach for Cramer-Shoup'` _(literal)_
- `fifty CS oracle queries retain the independently recounted key set` — e2e/claims.spec.ts:782
    - :787 `toContainText` expected `'Public g1='` _(literal)_
    - :798 `toBeEnabled` expected _no expected value_ _(none)_
    - :801 `toHaveLength` expected `50` _(literal)_
    - :808 `expect` expected _no expected value_ _(none)_
    - :815 `toBe` expected `plain` _(expression)_
    - :835 `toBe` expected `before` _(expression)_
    - :836 `toBe` expected `passing` _(expression)_
    - :837 `toBe` expected `remaining` _(expression)_
    - :841 `expect` expected _no expected value_ _(none)_
    - :845 `expect` expected _no expected value_ _(none)_
    - :846 `expect` expected _no expected value_ _(none)_
    - :847 `toContainText` expected _no expected value_ _(none)_
    - :852 `toHaveAttribute` expected `'value', String(remaining)` _(expression)_
- `toy α collision is an alarm and is not presented as a real-group attack` — e2e/claims.spec.ts:855
    - :860 `toContainText` expected `'Public g1='` _(literal)_
    - :866 `toBeEnabled` expected _no expected value_ _(none)_
    - :870 `expect` expected _no expected value_ _(none)_
    - :871 `toBe` expected `csField(lineOf(output, 'Forged'), 'α')` _(expression)_
    - :872 `toHaveAttribute` expected `'data-state', 'alarm'` _(expression)_
    - :873 `toHaveClass` expected `/bad/` _(regex)_
    - :874 `expect` expected _no expected value_ _(none)_
- `CS chapters guide the learner without discarding a toy session` — e2e/claims.spec.ts:877
    - :879 `toBeVisible` expected _no expected value_ _(none)_
    - :880 `toBeHidden` expected _no expected value_ _(none)_
    - :883 `toHaveAttribute` expected `'data-state', 'error'` _(expression)_
    - :884 `toContainText` expected `'Round trip could not run'` _(literal)_
    - :885 `toBeEnabled` expected _no expected value_ _(none)_
    - :889 `toContainText` expected `'check equal'` _(literal)_
    - :890 `toContainText` expected `'decryptor recovered m = 42'` _(literal)_
    - :892 `toContainText` expected `'Chapter 2 of 5'` _(literal)_
    - :893 `toBeDisabled` expected _no expected value_ _(none)_
    - :895 `toContainText` expected `'Public g1='` _(literal)_
    - :897 `toContainText` expected `'all 1038361 compatible keys'` _(literal)_
    - :899 `toBeEnabled` expected _no expected value_ _(none)_
    - :901 `toContainText` expected `'Histogram: 1 occupied'` _(literal)_
- `copy buttons` — e2e/claims.spec.ts:904
- `copying an output puts exactly the rendered text on the clipboard` — e2e/claims.spec.ts:907
    - :913 `toHaveText` expected `'Copied'` _(literal)_
    - :915 `toBe` expected `rendered` _(expression)_
    - :923 `expect` expected _no expected value_ _(none)_
- `QR setting ${setting}: public Legendre values, guesses, checks and tally agree` — e2e/claims.spec.ts:936
    - :938 `toHaveCount` expected `6` _(literal)_
    - :941 `toBe` expected `2039n` _(expression)_
    - :945 `toBeVisible` expected _no expected value_ _(none)_
    - :948 `toBe` expected `ly` _(expression)_
    - :951 `toBe` expected `guess` _(expression)_
    - :952 `expect` expected _no expected value_ _(none)_
    - :953 `expect` expected _no expected value_ _(none)_
    - :954 `toBe` expected `1n` _(expression)_
    - :955 `expect` expected _no expected value_ _(none)_
    - :957 `toHaveText` expected `'${wins} / 6 correct guesses (${(wins/6*100).toFixed(1)}%).'` _(expression)_
    - :958 `toContainText` expected `'6 / 6 decryption round-trips'` _(literal)_
    - :959 `toContainText` expected `'${repeats} repeated ciphertexts observed'` _(expression)_
    - :961 `toBe` expected `3` _(literal)_
    - :962 `toHaveAttribute` expected `'data-verdict','limited'` _(expression)_
    - :964 `toBe` expected `6` _(literal)_
- `QR negative claim: valid randomized subgroup ciphertexts still leak a message bit` — e2e/claims.spec.ts:969
    - :971 `toHaveText` expected `'6 / 6 correct guesses (100.0%).'` _(literal)_
    - :972 `toContainText` expected `'6 / 6 public-key and c₁ subgroup checks passed; c₂ is not checked'` _(literal)_
    - :973 `toContainText` expected `'6 / 6 decryption round-trips'` _(literal)_
    - :974 `toContainText` expected `'Fresh ephemeral k drawn for every encryption'` _(literal)_
    - :975 `toHaveText` expected `'⚠ VALID AND RANDOMISED — AND ONE BIT LEAKED'` _(literal)_
    - :976 `toHaveText` expected `'Fresh randomness and a prime-order subgroup do not by themselves hide the message: in this lab’s Exhibit 1 encryption, the quadratic character of m passes straight through to c₂.'` _(literal)_
    - :978 `toBeVisible` expected _no expected value_ _(none)_
- `QR Euler criterion, no-op selection, input retirement and refused ranges` — e2e/claims.spec.ts:981
    - :982 `toHaveAttribute` expected `'aria-pressed','true'` _(expression)_
    - :983 `toHaveText` expected `'7^1019 mod 2039 = 2038; Legendre = -1. A non-square (quadratic non-residue).'` _(literal)_
    - :984 `expect` expected _no expected value_ _(none)_
    - :985 `toHaveText` expected `tally!` _(expression)_
    - :986 `expect` expected _no expected value_ _(none)_
    - :987 `toContainText` expected `'[1, p-1]'` _(literal)_
    - :988 `toContainText` expected `'outside the encodable range [1, q]'` _(literal)_
    - :989 `toContainText` expected `'[1, 1000]'` _(literal)_
    - :990 `toHaveValue` expected `'8'` _(literal)_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (10220 bytes)
- `mutation-evidence.json` (9090 bytes)
- `scripts/challenge-mutations.mjs` (6975 bytes)
- `scripts/check-challenge-mutations.mjs` (7161 bytes)
- `scripts/check-qr-mutations.mjs` (4382 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 17066 bytes):

```markdown
## What It Is

This project is an educational, no-backend lab for plain ElGamal encryption, implementing Taher ElGamal's 1985 scheme over RFC 3526 Group 14 (2048-bit) and a toy 11-bit group for transparent arithmetic:

- Opens with a **guided walkthrough** that steps through one full encrypt/decrypt with live values
- Uses BigInt for all modular arithmetic
- Uses square-and-multiply modular exponentiation
- Uses `crypto.getRandomValues` for all randomness
- Demonstrates natural non-determinism (fresh ephemeral `k`)
- Plots `g^x mod p` for the toy group in an interactive scatter plot
- Demonstrates multiplicative homomorphism
- Demonstrates ciphertext re-randomization for mix-net style unlinkability
- Implements the **ElGamal signature scheme** (sign / verify) over a primitive-root group
- Includes an interactive **Security Lab** that lets you break the scheme yourself
- Includes a side-by-side ElGamal vs RSA exhibit
- Explores Cramer–Shoup's validity check with a toy consistent-key histogram and rejection ledger
- Ends with a **Challenge**: students write a Python program that tells which of two messages was encrypted, and measure how often it is right

The app includes two parameter sets:

- TOY group (`p = 2039`) for visible math in the UI
- RFC 3526 Group 14 for realistic large-prime behavior
```

Full README: https://github.com/systemslibrarian/crypto-lab-elgamal-plain/blob/HEAD/README.md

---

## IBE Gate

- **slug**: `crypto-lab-ibe-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-ibe-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-ibe-gate/
- **commit_sha**: `9bd4123646f89209e4850d9e317277bb683c84ac` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: MISSING
- **MISSING FIELDS**: accent, claims, verification

**Name (H1)**: IBE Gate  — _read from src/main.ts_

**Subtitle**: Boneh-Franklin BasicIdent · 2001 · BLS12-381 pairing  — _read from src/main.ts_

**Description**: Encrypt a message to any email address — no certificate, no enrollment — then watch the PKG derive that identity's private key on demand.  — _read from src/main.ts_

**Why it matters**: IBE strips away the certificate plumbing that makes public-key crypto hard to deploy. The catch: the key-generating server can derive anyone's private key, so it can read every message — the escrow tradeoff you must weigh.  — _read from src/main.ts_

**Card copy**: Use an identity as a public key with Boneh-Franklin IBE and a bounded hierarchical version, then compare who controls keys under PKI, IBE and Huang–Wong-style certificateless designs across Type-I and Type-II compromise.

**Chips**: Boneh-Franklin · HIBE · Certificateless · Key Escrow

**Implements**: BLS12-381 `src/pairing.ts:11`, Boneh-Franklin IBE `src/main.ts:1610`, ECDSA `src/certificateless.ts:405`, Hash-to-curve `src/pairing.ts:58`, HIBE `src/hibe.ts:177`, HMAC `src/certificateless.ts:142`, P-256 `src/certificateless.ts:405`, Pairing `src/ibe.ts:176`, RSA `src/certificateless.ts:252`, RSA-OAEP `src/certificateless.ts:252`, SHA-256 `src/certificateless.ts:128`

**Attacks shown**: _none derived_

**References**: Diffie-Hellman, EC point arithmetic, FROST, Fujisaki-Okamoto transform, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: WebCrypto RSA-OAEP, P-256 ECDSA, HMAC and SHA-256 / @noble/curves BLS12-381 and @noble/hashes SHA-256 / local BasicIdent, HIBE and bounded certificateless teaching implementations

**Spec citations, exactly as written**:

- `10.1007/3-540-39568-7_5` — first seen README.md:247 (2×)
- `10.1007/3-540-44647-8_13` — first seen README.md:246 (2×)
- `10.1007/978-3-540-40061-5_29` — first seen README.md:249 (2×)
- `10.1007/978-3-540-75651-4_19` — first seen README.md:250 (2×)
- `10.1007/978-3-642-30057-8_18` — first seen README.md:248 (2×)
- `10.1145/1229285.1266997` — first seen README.md:251 (2×)
- `10.17487/RFC9380` — first seen README.md:252 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:253 (2×)
- `ASIACRYPT 2003` — first seen README.md:249 (2×)
- `CRYPTO ’84` — first seen README.md:247 (2×)
- `CRYPTO 2001` — first seen README.md:96 (3×)
- `doi.org/10.1007/3-540-39568-7_5` — first seen README.md:247 (2×)
- `doi.org/10.1007/3-540-44647-8_13` — first seen README.md:246 (2×)
- `doi.org/10.1007/978-3-540-40061-5_29` — first seen README.md:249 (3×)
- `doi.org/10.1007/978-3-540-75651-4_19` — first seen README.md:250 (3×)
- `doi.org/10.1007/978-3-642-30057-8_18` — first seen README.md:248 (2×)
- `doi.org/10.1145/1229285.1266997` — first seen README.md:251 (2×)
- `doi.org/10.17487/RFC9380` — first seen README.md:252 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:253 (2×)
- `ePrint 2003/126` — first seen README.md:191 (1×)
- `ePrint 2007/095` — first seen README.md:23 (3×)
- `ePrint 2012/024` — first seen README.md:15 (4×)
- `eprint.iacr.org/2003/126` — first seen README.md:191 (2×)
- `eprint.iacr.org/2007/095` — first seen README.md:189 (2×)
- `eprint.iacr.org/2012/024` — first seen README.md:15 (1×)
- `FIPS 186-5` — first seen README.md:253 (2×)
- `RFC 5091` — first seen README.md:96 (1×)
- `RFC 5408` — first seen src/main.ts:1319 (1×)
- `RFC 9380` — first seen README.md:252 (6×)

**README — What Can Go Wrong**:

```text
- **The PKG can decrypt every message.** Master secret `s` lets PKG derive any identity's private key. This is architectural, not a bug. The HIBE exhibit reduces how often the root must issue descendant keys, but the root PKG can still freshly extract every branch; HIBE delegation does not remove root escrow.
- BasicIdent is IND-CPA but not IND-CCA. An active attacker can modify ciphertexts. Production systems use FullIdent (Boneh-Franklin 2001 Section 4.2) with a Fujisaki-Okamoto transform for IND-CCA security.
- **The certificateless exhibit is a mechanics adaptation, not Huang–Wong's security theorem.** Their generic result assumes an IND-ID-CCA2 IBE, IND-CCA2 PKE, and strong one-time MAC. This lab deliberately reuses IND-CPA BasicIdent, so the composition does not satisfy the theorem's premises and no CLE security proof is claimed. The 23-byte message bound comes from fitting a canonical 189-byte inner ciphertext beneath RSA-OAEP-2048/SHA-256's 190-byte input ceiling.
- Certificateless encryption does not authenticate a public-key directory by itself. A Type-I replacement remains an availability attack against the honest user, and combining the target partial key with the replacement/user secret decrypts.
- Private keys must be transmitted securely from PKG to user. This requires out-of-band authentication — the PKG has to know the user is who they claim to be before issuing `d_ID`.
- Revocation is hard. Unlike PKI where certificates can be revoked, an issued IBE private key is valid forever for that identity. Workarounds use short-lived identities (email || timestamp) or include revocation lists.
- BLS12-381 pairings are computationally expensive. Measured here (Node 24, `@noble/curves` 2.2, Apple silicon): a warm single pairing is around 15 ms, and a cold first call — JIT warm-up included — is closer to 70 ms; a browser is in the same order of magnitude, not the same number. Exhibits 1, 2, 4 and 5 run at most two pairings per click. Exhibits 3, 6 and 7 run more and take longer. Production deployments use C/Rust/assembly with optimized pairing libraries.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (5 file(s)):

- `mutation-evidence-challenge.json` (1895 bytes)
- `scripts/challenge-mutations.mjs` (1590 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)
- `scripts/hibe-mutations.mjs` (10646 bytes)
- `scripts/mutations.mjs` (4166 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 25411 bytes):

```markdown
## What It Is

Browser-based demo of Boneh-Franklin Identity-Based Encryption (IBE), implementing the 2001
BasicIdent scheme from "Identity-Based Encryption from the Weil Pairing" (Boneh & Franklin).
Uses BLS12-381 pairings via `@noble/curves` for the bilinear map e: G1 × G2 → GT. All four IBE
algorithms — setup, extract, encrypt, decrypt — follow the paper's BasicIdent definitions.
Demonstrates encryption to unenrolled recipients, time-limited capabilities via identity string
policy, role-based encryption, and the fundamental key-escrow tradeoff where the Private Key
Generator can decrypt any message in the system.

A sixth exhibit adds **real hierarchical key delegation** using the Type-3 HIBE extension of
Ramanna, Chatterjee & Sarkar's asymmetric-pairing Scheme 6 (Appendix G of
[ePrint 2012/024](https://eprint.iacr.org/2012/024)). The root key delegates a department key, that
key delegates a user key without receiving the master secret, and a same-depth sibling key is allowed
to run the pairing algebra and demonstrably recovers the wrong GT secret. This is a separate HIBE
construction; slash-separated Boneh-Franklin identities are not presented as delegation.

A seventh exhibit makes the PKI / IBE / certificateless ownership split executable. Its PKI route
verifies a real WebCrypto P-256 CA signature over a length-framed identity, context, and RSA public
key before encrypting. Its IBE route shows that the KGC master secret alone can derive the recipient
key. Its certificateless route follows the envelope mechanics in Huang and Wong, ePrint 2007/095
§4.2: `c1 = IBE.Enc(ID, m || mk)`, `c2 = PKE.Enc(upk, c1)`, and
`tag = MAC_mk(c2)`. Separate Type-I (public-key replacement, no target partial key) and Type-II
(KGC/target partial key, no target user secret or replacement) attempts fail, while an explicit
combined-compromise control decrypts. The route uses the existing real BasicIdent/BLS12-381 code,
WebCrypto RSA-OAEP-2048/SHA-256, and HMAC-SHA-256; it is not a hardcoded scenario.
The actor runs are bounded one-shot cases rather than full adaptive games: Type I uses a public
group-element guess for the absent target partial key, Type II creates an unrelated RSA key internally,
and no extraction or decryption oracle is simulated.

The last tab is a **Challenge**: write a Python program that predicts which attackers can decrypt a
message under PKI, IBE and certificateless encryption.

**One deliberate deviation from the paper.** Boneh-Franklin define BasicIdent over a *symmetric*
admissible bilinear map `ê: G1 × G1 → G2` — Q_ID, P, P_pub and the ciphertext component rP all
live in the same group, and the security reduction is to BDH in ⟨G1, G2, ê⟩. BLS12-381 has no
such map; its pairing is **Type 3 asymmetric** with no efficient homomorphism between G1 and G2.
So this demo splits the scheme the standard way — `Q_ID, d_ID ∈ G1` and `P, P_pub, U ∈ G2` — which
keeps the correctness identity `e(d_ID, U) = e(Q_ID, P_pub)^r` exactly as written but moves the
hardness assumption to the asymmetric (co-)BDH variant rather than the paper's symmetric BDH. The
algebra on screen is the paper's; the group assignment is not.

The walkthrough is built to be *seen*, not just narrated: a persistent SVG protocol map lights
the active arrow as each step runs (P_pub published, U sent, d_ID issued, both pairings converging
on the shared G_T mask); the XOR masking step is shown as animated coloured byte-grids so you watch
a message become ciphertext and back; a consistent public/secret colour-and-icon convention marks
what anyone can compute (Q_ID, U, P_pub, green) versus what needs the master secret (d_ID, gold-lock;
s, redacted); and the byte-for-byte pairing-equality claim is made inspectable — an expander scans
all 576 bytes of both G_T elements and reports the exact mismatch count instead of a truncated
fingerprint.
```

Full README: https://github.com/systemslibrarian/crypto-lab-ibe-gate/blob/HEAD/README.md

---

## Envelope KMS

- **slug**: `crypto-lab-envelope-kms`
- **repo**: https://github.com/systemslibrarian/crypto-lab-envelope-kms
- **live**: https://systemslibrarian.github.io/crypto-lab-envelope-kms/
- **commit_sha**: `061bfbbe9e3ed6ac2b7593d048f7c64a6b3b78ea` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | KEY EXCHANGE | PROTOCOLS  ·  **level**: intermediate  ·  **--accent**: var(--teal)
- **MISSING FIELDS**: verification

**Name (H1)**: Envelope KMS  — _read from src/app.ts_

**Subtitle**: DEK/KEK/root-KEK hierarchy · AES Key Wrap · RFC 3394  — _read from src/app.ts_

**Description**: Build a KEK, seal payloads into DEK-wrapped envelopes, rotate keys with decrypt-only states, and watch the hash-chained audit log verify or break.  — _read from src/app.ts_

**Why it matters**: Compare the lab with selected public APIs from AWS, Google Cloud, Azure, and Vault. The browser model illustrates envelope encryption and key lifecycles. Provider internals and service guarantees are outside its scope.  — _read from src/app.ts_

**Card copy**: Wrap data keys under a master key with AES key wrap, rotate them, bind context with AES-GCM, and check who may unwrap. Search a bounded model for leaks, replay them with real AES-KW, and compare audit logs when the logger is compromised.

**Chips**: RFC 3394 · AES Key Wrap · DEK/KEK · Key Rotation · HMAC-SHA-256

**Implements**: AES `src/crypto/aead.ts:9`, AES-CTR `src/security/properties.ts:90`, AES-GCM `src/crypto/aead.ts:9`, AES-KW `src/crypto/aes-kw.ts:78`, HKDF `src/crypto/kdf.ts:1`, HMAC `src/kms/forward-secure-log.ts:220`, SHA-256 `src/crypto/kdf.ts:1`

**Attacks shown**: _none derived_

**References**: Argon2, FF1, Merkle tree, PBKDF2, RSA, scrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-540-45238-6_32` — first seen README.md:152 (2×)
- `10.1109/csf.2008.16` — first seen README.md:153 (2×)
- `10.1109/csf.2019.00012` — first seen README.md:154 (2×)
- `10.1145/3319535.3354228` — first seen README.md:155 (2×)
- `10.17487/RFC3394` — first seen README.md:148 (2×)
- `10.17487/RFC5649` — first seen README.md:149 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:150 (2×)
- `10.6028/NIST.SP.800-57pt1r5` — first seen README.md:151 (2×)
- `CHES 2003` — first seen README.md:152 (2×)
- `doi.org/10.1007/978-3-540-45238-6_32` — first seen README.md:152 (2×)
- `doi.org/10.1109/csf.2008.16` — first seen README.md:153 (2×)
- `doi.org/10.1109/CSF.2019.00012` — first seen README.md:78 (4×)
- `doi.org/10.1145/3319535.3354228` — first seen README.md:82 (4×)
- `doi.org/10.17487/RFC3394` — first seen README.md:148 (3×)
- `doi.org/10.17487/RFC5649` — first seen README.md:149 (2×)
- `doi.org/10.3233/JCS-2009-0394` — first seen README.md:77 (1×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:150 (2×)
- `doi.org/10.6028/NIST.SP.800-38F` — first seen README.md:73 (2×)
- `doi.org/10.6028/NIST.SP.800-57pt1r5` — first seen README.md:151 (3×)
- `ePrint 2026/2636` — first seen README.md:140 (1×)
- `eprint.iacr.org/2023/1727` — first seen README.md:74 (2×)
- `eprint.iacr.org/2026/2636` — first seen README.md:140 (1×)
- `FIPS 140-3` — first seen index.html:316 (2×)
- `NIST SP 800-38D` — first seen README.md:150 (2×)
- `NIST SP 800-38F` — first seen README.md:73 (3×)
- `NIST SP 800-57` — first seen README.md:151 (3×)
- `RFC 3394` — first seen README.md:13 (37×)
- `RFC 4231` — first seen index.html:277 (1×)
- `RFC 5649` — first seen README.md:13 (11×)
- `rfc3394` — first seen README.md:72 (8×)
- `RFC5649` — first seen src/crypto/rfc-vectors.ts:28 (4×)

**README — What Can Go Wrong**:

```text
- **A stolen KEK exposes data whose DEKs it can unwrap.** The compromise experiment actually opens four envelopes with one stolen version: a shared KEK exposes both tenants, while independent KEKs contain the exposure to one tenant. Rotation alone leaves old wraps exposed. Re-wrap protects the replacement wrap but cannot revoke retained DEKs or archived copies. Fresh-DEK re-encryption protects replacement ciphertext, not previously exposed plaintext.
- **Rotation without re-wrap.** Rotating a KEK does not re-encrypt existing envelopes; the old KEK version must be retained in `decrypt-only` state, and deleting it too early permanently loses access to data still wrapped under it.
- **AAD / context misuse.** This lab passes the context as AES-GCM `additionalData`; a mismatched value fails the GCM tag check. Its RFC 3394/5649 key-wrap functions protect the wrapped key bytes but have no separate AAD argument. Changing only the context leaves the wrapped DEK intact; an application must consistently supply and check the intended context when opening ciphertext. See [WebCrypto AES-GCM](https://www.w3.org/TR/WebCryptoAPI/#aes-gcm) and [RFC 3394 §2.2.3.1](https://www.rfc-editor.org/rfc/rfc3394.html#section-2.2.3.1).
- **Deterministic-wrap equality leakage and online guesses.** AES-KW has no random nonce: the same DEK under the same KEK gives the same wrapped bytes, revealing plaintext equality. Fresh random per-object DEKs normally reduce accidental repeats. Production unwrap endpoints should audit failures and monitor or rate-limit repeated unsuccessful verification attempts per key; one rejected classroom tamper is not a complete operational defense. See [NIST SP 800-38F Appendix A](https://doi.org/10.6028/NIST.SP.800-38F).
- **Component integrity is not whole-envelope joint binding.** AES-GCM binds the payload ciphertext to its AAD, while RFC 3394 binds the DEK bytes to the KEK. This construction does not feed the AAD or payload ciphertext into the wrap. If a DEK is disclosed, an attacker can create a new valid payload and reuse its unchanged wrapped DEK. The lab therefore does not claim the stronger joint-binding, soundness, unlinkability, or robustness notions in [Hirose and Minematsu's formal model](https://eprint.iacr.org/2023/1727).
- **Audit-log integrity assumptions.** The basic unkeyed hash chain detects direct edits while the old hash and link fields survive. A writer that can replace the whole chain can recompute it unless a trusted anchor or history survives elsewhere. The separate key-evolving exercise protects earlier authenticators only under its stated logger-compromise, one-way-evolution, HMAC, and erasure assumptions. It still permits forgery from the compromised period onward, and key evolution alone does not prove that a valid prefix is complete or fresh.
- **Multi-tenant isolation gaps.** The normal `KmsApi.Decrypt` only logs its caller-supplied `principal` and grants use to anyone with a valid wrapped-key reference. The opt-in `decryptWithGrants` exercise checks a caller/key/`Decrypt` tuple before touching key material, but a real KMS also authenticates that caller and enforces key policies. [AWS KMS key policies](https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html) illustrate the production distinction. Neither path here provides a hardware HSM or non-extractable DEK: `Decrypt` returns raw key bytes, which the exercise zeroizes after comparison.
- **Individually allowed calls can disclose a sensitive key.** Sensitive means direct value reads are forbidden; wrappable means an encrypted representation may leave the model. Those differ from nonextractable. The manual mutable-usage trace composes AES-KW wrapping and byte-returning AES-KW decryption. The bounded explorer additionally finds a caller-known key imported with a wrapping role and two distinct handles containing equal bytes but conflicting roles. Every successful witness uses real RFC 3394 and independently opens an AES-GCM challenge; A
```

**Claims tested** (e2e/claims.spec.ts, 46 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:40
    - :40 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `toHaveText` expected `'Envelope KMS'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:47
    - :47 `toHaveText` expected `'none'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `toHaveText` expected `'No entries yet'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:53
    - :53 `toHaveText` expected `'none'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:61
    - :61 `toHaveCount` expected `4` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:162
    - :162 `toBeVisible` expected _no expected value_ _(none)_
- `Envelope KMS — page claims` — e2e/claims.spec.ts:210
- `bootstrap runs the RFC vectors and renders a valid hash chain` — e2e/claims.spec.ts:211
    - :218 `toEqual` expected `[]` _(expression)_
    - :219 `toBeVisible` expected _no expected value_ _(none)_
    - :220 `toHaveText` expected `/Chain valid/` _(regex)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :224 `toBe` expected `rows.length` _(expression)_
    - :228 `toEqual` expected `[...indices].sort((a, b) => b - a)` _(expression)_
    - :229 `toEqual` expected `Array.from({ length: rows.length }, (_, i) => rows.length - 1 - i)` _(expression)_
    - :230 `toBe` expected `true` _(expression)_
    - :235 `toBe` expected `'GENESIS'` _(literal)_
    - :237 `toBe` expected _no expected value_ _(none)_
    - :241 `toBe` expected `true` _(expression)_
- `the hierarchy view shows exactly one active version per KEK` — e2e/claims.spec.ts:244
    - :248 `expect` expected _no expected value_ _(none)_
    - :250 `toHaveLength` expected `1` _(literal)_
- `a seal produces an envelope whose declared byte counts match its own payloads` — e2e/claims.spec.ts:254
    - :264 `toEqual` expected `['aad', 'ciphertext', 'iv', 'tag', 'wrappedDEK']` _(expression)_
    - :268 `toBe` expected `field.decodedLength` _(expression)_
    - :272 `toBe` expected `12` _(literal)_
    - :273 `toBe` expected `16` _(literal)_
    - :275 `toBe` expected `utf8Length(PLAINTEXT)` _(expression)_
    - :277 `toBe` expected `40` _(literal)_
    - :279 `toBe` expected `utf8Length(CONTEXT)` _(expression)_
    - :280 `toBe` expected `CONTEXT` _(expression)_
    - :282 `toBe` expected `toHex(PLAINTEXT)` _(expression)_
    - :284 `toBe` expected `keyId` _(expression)_
    - :285 `toBe` expected `'v1'` _(literal)_
    - :288 `toHaveText` expected `'1 envelope'` _(literal)_
    - :289 `toHaveCount` expected `1` _(literal)_
    - :292 `toHaveText` expected `'2 envelopes'` _(literal)_
    - :293 `toHaveCount` expected `2` _(literal)_
- `"Watch the wrap" replays the same bytes the inspector stored` — e2e/claims.spec.ts:296
    - :306 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :310 `toBe` expected `steps.dek` _(expression)_
    - :311 `toHaveCount` expected `1` _(literal)_
    - :312 `toContainText` expected _no expected value_ _(none)_
    - :318 `toBe` expected `true` _(expression)_
    - :319 `toBe` expected `true` _(expression)_
    - :320 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :323 `toBe` expected `steps.dek` _(expression)_
    - :324 `expect` expected _no expected value_ _(none)_
    - :327 `expect` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :330 `expect` expected _no expected value_ _(none)_
- `deterministic wrapping and envelope-property boundaries are visible and measured` — e2e/claims.spec.ts:333
    - :338 `toContainText` expected `'joint-binding'` _(literal)_
    - :339 `toContainText` expected `'soundness'` _(literal)_
    - :340 `toContainText` expected `'unlinkability'` _(literal)_
    - :341 `toContainText` expected `'robustness'` _(literal)_
    - :342 `toContainText` expected `'monitor or rate-limit'` _(literal)_
    - :343 `toContainText` expected `'per key'` _(literal)_
    - :344 `toContainText` expected `'Portable wrapped keys need authenticated attributes'` _(literal)_
    - :345 `toContainText` expected `'API resemblance is not proof inheritance'` _(literal)_
    - :346 `toContainText` expected `'domain-management protocol'` _(literal)_
    - :347 `toHaveCount` expected `3` _(literal)_
    - :351 `toContainText` expected `'identical 40-byte wraps'` _(literal)_
    - :352 `toContainText` expected `'Fresh DEK: different wrap'` _(literal)_
    - :353 `toContainText` expected `'fresh KEK: different wrap'` _(literal)_
    - :355 `toHaveLength` expected `2` _(literal)_
    - :356 `toBe` expected `displayed[1]` _(expression)_
    - :358 `toHaveCount` expected `1` _(literal)_
    - :359 `toHaveCount` expected `1` _(literal)_
    - :360 `toHaveCount` expected `1` _(literal)_
    - :361 `toHaveCount` expected `1` _(literal)_
- `the provider table distinguishes Azure symmetric and asymmetric wrapping` — e2e/claims.spec.ts:364
    - :371 `toContainText` expected `'AES-KW for symmetric oct-HSM keys'` _(literal)_
    - :372 `toContainText` expected `'RSA-OAEP for RSA keys'` _(literal)_
    - :373 `expect` expected _no expected value_ _(none)_
- `the storage summary lists everything an open needs, and says context must match` — e2e/claims.spec.ts:380
    - :399 `expect` expected _no expected value_ _(none)_
    - :401 `expect` expected _no expected value_ _(none)_
    - :402 `expect` expected _no expected value_ _(none)_
    - :403 `expect` expected _no expected value_ _(none)_
    - :406 `toEqual` expected `[` _(expression)_
    - :416 `toContainText` expected `"borrower's name"` _(literal)_
    - :418 `toContainText` expected `'belongs in the encrypted payload'` _(literal)_
    - :420 `toHaveCount` expected `1` _(literal)_
- `empty and BOM-leading messages retain their UTF-8 bytes` — e2e/claims.spec.ts:423
    - :430 `toBe` expected `Buffer.byteLength(plaintext, 'utf8')` _(expression)_
    - :431 `toBe` expected `16` _(literal)_
- `Open Latest round-trips to the exact plaintext that was typed` — e2e/claims.spec.ts:440
    - :448 `toHaveText` expected `'Open -> ${PLAINTEXT}'` _(expression)_
    - :451 `toBe` expected `before + 2` _(expression)_
    - :453 `expect` expected _no expected value_ _(none)_
    - :454 `expect` expected _no expected value_ _(none)_
    - :455 `toHaveText` expected `/Chain valid/` _(regex)_
- `the timeline renders typed text as text, not markup` — e2e/claims.spec.ts:458
    - :466 `toHaveText` expected `'Open -> <b>bold</b> payload'` _(literal)_
    - :467 `toHaveCount` expected `0` _(literal)_
    - :469 `toBe` expected `true` _(expression)_
- `"Open as different tenant" is refused and names both contexts` — e2e/claims.spec.ts:472
    - :480 `toHaveClass` expected `/held/` _(regex)_
    - :481 `toHaveText` expected `/Refused/` _(regex)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :484 `expect` expected _no expected value_ _(none)_
    - :486 `toMatch` expected `/AES-GCM tag check rejected it: \S/` _(regex)_
    - :487 `toHaveText` expected _no expected value_ _(none)_
    - :493 `toHaveText` expected `'Open -> ${PLAINTEXT}'` _(expression)_
- `the claimed context is chosen relative to the sealed one` — e2e/claims.spec.ts:496
    - :505 `expect` expected _no expected value_ _(none)_
    - :506 `expect` expected _no expected value_ _(none)_
    - :507 `toHaveClass` expected `/held/` _(regex)_
- `caller labels only log in the base API, while an explicit grant denies before unwrap` — e2e/claims.spec.ts:510
    - :517 `toContainText` expected _no expected value_ _(none)_
    - :520 `toContainText` expected _no expected value_ _(none)_
    - :523 `toContainText` expected _no expected value_ _(none)_
    - :526 `toContainText` expected `/plaintextDEK|[0-9a-f]{64}/i` _(regex)_
    - :528 `expect` expected _no expected value_ _(none)_
    - :531 `toHaveText` expected `/Chain valid/` _(regex)_
    - :532 `toHaveCount` expected `2` _(literal)_
- `rotation keeps old envelopes readable and re-wrap migrates them` — e2e/claims.spec.ts:535
    - :541 `toBe` expected `'v1'` _(literal)_
    - :544 `toHaveText` expected `/RotateKey -> .+@v2$/` _(regex)_
    - :549 `toHaveLength` expected `1` _(literal)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :552 `toHaveLength` expected `1` _(literal)_
    - :555 `toBe` expected `'v1'` _(literal)_
    - :557 `toHaveText` expected `'Open -> ${PLAINTEXT}'` _(expression)_
    - :561 `toHaveText` expected `/Rewrap -> .+@v2$/` _(regex)_
    - :564 `toBe` expected `'v2'` _(literal)_
    - :566 `toBe` expected `beforeWrapped` _(expression)_
    - :567 `toBe` expected `40` _(literal)_
    - :568 `toBe` expected `utf8Length(PLAINTEXT)` _(expression)_
    - :571 `toHaveText` expected `'Open -> ${PLAINTEXT}'` _(expression)_
    - :573 `expect` expected _no expected value_ _(none)_
    - :574 `expect` expected _no expected value_ _(none)_
    - :575 `toHaveText` expected `/Chain valid/` _(regex)_
- `the controls operate on the KEK the header advertises` — e2e/claims.spec.ts:578
    - :584 `toBe` expected `'none'` _(literal)_
    - :585 `toBeEnabled` expected _no expected value_ _(none)_
    - :586 `toBeEnabled` expected _no expected value_ _(none)_
    - :590 `toHaveText` expected `'RotateKey -> ${advertised}@v2'` _(expression)_
    - :591 `toBe` expected `before + 1` _(expression)_
    - :594 `toHaveText` expected `'1 envelope'` _(literal)_
    - :595 `toHaveCount` expected `0` _(literal)_
    - :597 `toBe` expected `advertised` _(expression)_
    - :598 `toBe` expected `'v2'` _(literal)_
- `tampering breaks the chain and points at the byte that changed` — e2e/claims.spec.ts:601
    - :603 `toHaveText` expected `/Chain valid/` _(regex)_
    - :607 `toHaveText` expected `'Broken at #1'` _(literal)_
    - :609 `toBe` expected `before` _(expression)_
    - :610 `toBe` expected `before` _(expression)_
    - :613 `toHaveText` expected `/Broken link at entry #1/` _(regex)_
    - :614 `toHaveText` expected `/prev_hash committed to the/` _(regex)_
    - :617 `toEqual` expected `[1]` _(expression)_
    - :618 `toEqual` expected `[2]` _(expression)_
    - :637 `toHaveLength` expected `24` _(literal)_
    - :638 `toHaveLength` expected `24` _(literal)_
    - :639 `toBe` expected `digests.recomputed` _(expression)_
    - :640 `toBe` expected _no expected value_ _(none)_
    - :643 `toBe` expected `digests.stored[digests.offset]` _(expression)_
    - :644 `toBe` expected `digests.recomputed.slice(digests.offset, digests.offset + 2)` _(expression)_
    - :648 `toBe` expected `digests.stored` _(expression)_
    - :650 `toBe` expected _no expected value_ _(none)_
- `tampering needs two entries to have a link to break` — e2e/claims.spec.ts:655
    - :659 `toBe` expected `1` _(literal)_
    - :662 `toHaveText` expected `'Need at least two entries to tamper'` _(literal)_
    - :663 `toHaveText` expected `/Chain valid/` _(regex)_
    - :664 `toHaveCount` expected `0` _(literal)_
    - :665 `toBe` expected `1` _(literal)_
- `every security property holds against the real build` — e2e/claims.spec.ts:668
    - :673 `toBe` expected `5` _(literal)_
    - :676 `toHaveText` expected `'All ${total} properties held'` _(expression)_
    - :677 `toHaveCount` expected `total` _(expression)_
    - :680 `toEqual` expected `[` _(expression)_
    - :688 `toHaveLength` expected `total` _(expression)_
    - :689 `toHaveLength` expected `0` _(literal)_
    - :691 `expect` expected _no expected value_ _(none)_
    - :692 `toBe` expected `'real build'` _(literal)_
    - :693 `expect` expected _no expected value_ _(none)_
    - :695 `toMatch` expected `/Rejected:\s*$/` _(regex)_
    - :696 `expect` expected _no expected value_ _(none)_
    - :699 `toMatch` expected `/^Rejected: .*authentication failed/` _(regex)_
    - :700 `toMatch` expected `/^Rejected: .*authentication failed/` _(regex)_
    - :701 `expect` expected _no expected value_ _(none)_
    - :702 `expect` expected _no expected value_ _(none)_
    - :703 `toMatch` expected `/v1 envelope still opens; new writes now use v2/` _(regex)_
    - :705 `toEqual` expected `{ ran: total, total }` _(expression)_
- `every security property breaks — and explains why — in the weakened build` — e2e/claims.spec.ts:708
    - :717 `toHaveText` expected _no expected value_ _(none)_
    - :720 `toHaveCount` expected `total` _(expression)_
    - :723 `toHaveLength` expected `total` _(expression)_
    - :724 `toHaveLength` expected `0` _(literal)_
    - :726 `expect` expected _no expected value_ _(none)_
    - :727 `toBe` expected `'weakened build'` _(literal)_
    - :728 `expect` expected _no expected value_ _(none)_
    - :731 `expect` expected _no expected value_ _(none)_
    - :732 `expect` expected _no expected value_ _(none)_
    - :733 `expect` expected _no expected value_ _(none)_
    - :734 `expect` expected _no expected value_ _(none)_
    - :735 `expect` expected _no expected value_ _(none)_
    - :741 `toBe` expected `'balance: 42'` _(literal)_
    - :742 `toHaveLength` expected `original.length` _(expression)_
    - :743 `toHaveLength` expected `1` _(literal)_
    - :749 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :750 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :751 `toBe` expected `realDek` _(expression)_
    - :753 `toEqual` expected `{ ran: total, total }` _(expression)_
- `the security lab counter counts the experiments actually run` — e2e/claims.spec.ts:756
    - :761 `toEqual` expected `{ ran: 0, total: 0 }` _(expression)_
    - :764 `toHaveCount` expected `1` _(literal)_
    - :765 `toEqual` expected `{ ran: 1, total }` _(expression)_
    - :770 `toHaveText` expected _no expected value_ _(none)_
    - :773 `toEqual` expected `{ ran: 1, total }` _(expression)_
    - :777 `toHaveCount` expected `2` _(literal)_
    - :778 `toEqual` expected `{ ran: 2, total }` _(expression)_
    - :782 `toBe` expected `ran` _(expression)_
    - :783 `toHaveText` expected _no expected value_ _(none)_
- `each scenario preset runs its workflow end to end` — e2e/claims.spec.ts:788
    - :794 `toHaveText` expected `/^Preset Hello World -> kek-/` _(regex)_
    - :795 `toHaveText` expected `'1 envelope'` _(literal)_
    - :800 `toMatch` expected `/^Preset Rotation -> kek-/` _(regex)_
    - :801 `expect` expected _no expected value_ _(none)_
    - :802 `toBe` expected `Number(versions?.[1]) + 1` _(expression)_
    - :805 `toHaveText` expected _no expected value_ _(none)_
    - :811 `toBe` expected `true` _(expression)_
    - :812 `toBe` expected `'real build'` _(literal)_
    - :815 `toHaveText` expected _no expected value_ _(none)_
    - :819 `expect` expected _no expected value_ _(none)_
    - :820 `expect` expected _no expected value_ _(none)_
    - :821 `expect` expected _no expected value_ _(none)_
    - :822 `toHaveText` expected `/Chain valid/` _(regex)_
    - :823 `toBe` expected `(await auditRows(page)).length` _(expression)_
- `the request-flow tabs switch the documented KMS call sequence` — e2e/claims.spec.ts:826
    - :829 `toHaveCount` expected `4` _(literal)_
    - :830 `toHaveAttribute` expected _no expected value_ _(none)_
    - :836 `toHaveAttribute` expected _no expected value_ _(none)_
    - :840 `toHaveAttribute` expected _no expected value_ _(none)_
    - :844 `toHaveCount` expected `4` _(literal)_
    - :845 `toContainText` expected _no expected value_ _(none)_
- `Reset clears keys, envelopes and the audit log` — e2e/claims.spec.ts:850
    - :854 `expect` expected _no expected value_ _(none)_
    - :857 `toHaveText` expected `'none'` _(literal)_
    - :858 `toHaveAttribute` expected `'data-state', 'empty'` _(expression)_
    - :859 `toHaveText` expected `'0 envelopes'` _(literal)_
    - :860 `toHaveText` expected `'No entries yet'` _(literal)_
    - :861 `toHaveText` expected `'No KEKs yet'` _(literal)_
    - :862 `toHaveText` expected `'Nothing sealed yet'` _(literal)_
    - :863 `toHaveCount` expected `0` _(literal)_
    - :866 `toBeDisabled` expected _no expected value_ _(none)_
    - :868 `toBeEnabled` expected _no expected value_ _(none)_
- `stolen KEK copies survive re-wrap; tenant isolation contains exposure` — e2e/claims.spec.ts:872
    - :877 `toHaveCount` expected `4` _(literal)_
    - :878 `toHaveText` expected `['2/4', '0/4', '2/4', '0/4', '4/4']` _(expression)_
    - :879 `toHaveText` expected `['2/4', '0/4', '0/4', '0/4', '4/4']` _(expression)_
    - :880 `toContainText` expected `'cannot erase the attacker’s archived plaintext'` _(literal)_
    - :882 `toHaveCount` expected `0` _(literal)_
    - :883 `toContainText` expected `'Previous results retired'` _(literal)_
    - :885 `toHaveCount` expected `4` _(literal)_
    - :886 `toHaveText` expected `['4/4', '4/4', '4/4', '0/4', '4/4']` _(expression)_
    - :887 `toHaveText` expected `['4/4', '0/4', '4/4', '0/4', '4/4']` _(expression)_
- `Key-handle API claims` — e2e/claims.spec.ts:890
    - :894 `toBeVisible` expected _no expected value_ _(none)_
    - :900 `toBeEnabled` expected _no expected value_ _(none)_
    - :913 `toBeVisible` expected _no expected value_ _(none)_
- `KHI-01 fixed roles refuse the transition while protected unwrap still works` — e2e/claims.spec.ts:919
    - :923 `toHaveValue` expected `'fixed-roles'` _(literal)_
    - :924 `toHaveValue` expected `'wrappable'` _(literal)_
    - :926 `expect` expected _no expected value_ _(none)_
    - :930 `toContainText` expected `'SENSITIVE_VALUE'` _(literal)_
    - :931 `toHaveText` expected `'OK'` _(literal)_
    - :932 `toHaveText` expected _no expected value_ _(none)_
    - :935 `toHaveText` expected _no expected value_ _(none)_
    - :938 `toHaveText` expected `'no'` _(literal)_
    - :939 `toHaveCount` expected `0` _(literal)_
    - :941 `toHaveAttribute` expected _no expected value_ _(none)_
    - :945 `toContainText` expected _no expected value_ _(none)_
    - :948 `toContainText` expected _no expected value_ _(none)_
    - :952 `toBe` expected _no expected value_ _(none)_
- `KHI-02 nonextractable targets refuse wrapping under both policies` — e2e/claims.spec.ts:957
    - :963 `expect` expected _no expected value_ _(none)_
    - :967 `toHaveText` expected _no expected value_ _(none)_
    - :970 `toHaveCount` expected `0` _(literal)_
    - :971 `toHaveCount` expected `0` _(literal)_
    - :972 `toHaveCount` expected `0` _(literal)_
- `KHI-03 the displayed escaped bytes independently open the displayed challenge` — e2e/claims.spec.ts:976
    - :981 `toHaveAttribute` expected `'data-outcome', 'exposed'` _(expression)_
    - :982 `toContainText` expected `'KEY EXPOSED: 32 bytes'` _(literal)_
    - :983 `toHaveText` expected `'yes'` _(literal)_
    - :985 `toHaveText` expected `'OK'` _(literal)_
    - :988 `toMatch` expected _no expected value_ _(none)_
    - :1016 `expect` expected _no expected value_ _(none)_
    - :1021 `expect` expected _no expected value_ _(none)_
    - :1025 `toBe` expected `await page.locator('#handle-recovered-message').innerText()` _(expression)_
    - :1026 `toBe` expected `80` _(literal)_
- `KHI-04 successful primitive checks retain a visible key-confidentiality limitation` — e2e/claims.spec.ts:1029
    - :1034 `toHaveAttribute` expected `'data-outcome', 'exposed'` _(expression)_
    - :1035 `toContainText` expected `'Intentionally unsafe'` _(literal)_
    - :1037 `expect` expected _no expected value_ _(none)_
    - :1042 `expect` expected _no expected value_ _(none)_
    - :1048 `toBeVisible` expected _no expected value_ _(none)_
    - :1049 `toContainText` expected _no expected value_ _(none)_
    - :1052 `toContainText` expected _no expected value_ _(none)_
    - :1069 `toBe` expected `normalized` _(expression)_
- `KHI-05 option changes retire results, same options preserve them, resets replace handles` — e2e/claims.spec.ts:1072
    - :1083 `toHaveText` expected `originalKey` _(expression)_
    - :1085 `toHaveText` expected `originalKey` _(expression)_
    - :1087 `toHaveAttribute` expected `'data-outcome', 'ready'` _(expression)_
    - :1088 `toHaveCount` expected `0` _(literal)_
    - :1089 `toHaveCount` expected `0` _(literal)_
    - :1090 `toHaveCount` expected `0` _(literal)_
    - :1093 `toContainText` expected `'Previous results retired'` _(literal)_
    - :1094 `toHaveCount` expected `0` _(literal)_
    - :1096 `expect` expected _no expected value_ _(none)_
    - :1097 `toHaveText` expected _no expected value_ _(none)_
    - :1101 `toHaveValue` expected `'fixed-roles'` _(literal)_
    - :1102 `toHaveValue` expected `'wrappable'` _(literal)_
    - :1103 `toHaveCount` expected `0` _(literal)_
- `Bounded key-handle state-search claims` — e2e/claims.spec.ts:1107
    - :1111 `toBeVisible` expected _no expected value_ _(none)_
    - :1117 `toBeEnabled` expected _no expected value_ _(none)_
    - :1124 `toBeVisible` expected _no expected value_ _(none)_
- `KHS-01 fixed templates exhaust all three displayed bounded presets` — e2e/claims.spec.ts:1130
    - :1132 `toHaveValue` expected `'fixed-template'` _(literal)_
    - :1136 `expect` expected _no expected value_ _(none)_
    - :1140 `toContainText` expected _no expected value_ _(none)_
    - :1143 `toContainText` expected _no expected value_ _(none)_
    - :1146 `toContainText` expected _no expected value_ _(none)_
    - :1149 `toHaveCount` expected `0` _(literal)_
    - :1150 `toHaveCount` expected `0` _(literal)_
- `KHS-02 the searched known-key import witness recovers a real target` — e2e/claims.spec.ts:1154
    - :1158 `toHaveAttribute` expected `'data-outcome', 'exposed'` _(expression)_
    - :1159 `toContainText` expected _no expected value_ _(none)_
    - :1162 `toHaveCount` expected `3` _(literal)_
    - :1163 `toContainText` expected `'EncryptKnown'` _(literal)_
    - :1164 `toContainText` expected `'kw-wrap-only'` _(literal)_
    - :1165 `toContainText` expected `'WrapKey'` _(literal)_
    - :1168 `toMatch` expected `/^[a-f0-9]{64}$/` _(regex)_
    - :1193 `expect` expected _no expected value_ _(none)_
    - :1197 `expect` expected _no expected value_ _(none)_
- `KHS-03 same-value search uses two distinct handles and conflicting roles` — e2e/claims.spec.ts:1203
    - :1210 `expect` expected _no expected value_ _(none)_
    - :1214 `toHaveCount` expected `4` _(literal)_
    - :1216 `toHaveLength` expected `2` _(literal)_
    - :1217 `toBe` expected `true` _(expression)_
    - :1218 `toBe` expected `true` _(expression)_
    - :1219 `expect` expected _no expected value_ _(none)_
    - :1223 `toContainText` expected `'KW_WRAP_KEY'` _(literal)_
    - :1224 `toContainText` expected _no expected value_ _(none)_
    - :1227 `toContainText` expected `'Distinct handles'` _(literal)_
    - :1228 `toContainText` expected _no expected value_ _(none)_
    - :1231 `toHaveText` expected `/^[a-f0-9]{64}$/` _(regex)_
- `KHS-04 bounds, attacker model, and non-proof limitation remain visible` — e2e/claims.spec.ts:1234
    - :1238 `toContainText` expected _no expected value_ _(none)_
    - :1241 `toContainText` expected _no expected value_ _(none)_
    - :1244 `toContainText` expected _no expected value_ _(none)_
    - :1247 `toContainText` expected _no expected value_ _(none)_
    - :1250 `toHaveCount` expected `6` _(literal)_
    - :1251 `toContainText` expected _no expected value_ _(none)_
    - :1254 `expect` expected _no expected value_ _(none)_
    - :1258 `toContainText` expected `'or security proof'` _(literal)_
    - :1259 `toContainText` expected _no expected value_ _(none)_
    - :1262 `toContainText` expected _no expected value_ _(none)_
- `KHS-05 option changes and resets retire evidence` — e2e/claims.spec.ts:1267
    - :1273 `toHaveText` expected `escaped` _(expression)_
    - :1275 `toHaveText` expected `escaped` _(expression)_
    - :1277 `expect` expected _no expected value_ _(none)_
    - :1281 `toContainText` expected `'Previous result retired'` _(literal)_
    - :1282 `toHaveCount` expected `0` _(literal)_
    - :1283 `toHaveCount` expected `0` _(literal)_
    - :1285 `expect` expected _no expected value_ _(none)_
    - :1286 `toHaveValue` expected `'known-key-import'` _(literal)_
    - :1287 `toHaveValue` expected `'fixed-template'` _(literal)_
    - :1288 `toHaveValue` expected `'50000'` _(literal)_
    - :1292 `toHaveAttribute` expected `'data-outcome', 'exposed'` _(expression)_
    - :1293 `toHaveCount` expected `1` _(literal)_
    - :1295 `toHaveText` expected _no expected value_ _(none)_
    - :1298 `toHaveAttribute` expected `'data-outcome', 'ready'` _(expression)_
    - :1299 `toHaveCount` expected `0` _(literal)_
    - :1300 `toHaveValue` expected `'known-key-import'` _(literal)_
    - :1301 `toHaveValue` expected `'fixed-template'` _(literal)_
    - :1302 `toHaveValue` expected `'50000'` _(literal)_
- `KHS-06 a state-cap cutoff is incomplete and never relabeled as no witness` — e2e/claims.spec.ts:1305
    - :1311 `toHaveAttribute` expected _no expected value_ _(none)_
    - :1315 `expect` expected _no expected value_ _(none)_
    - :1319 `toContainText` expected _no expected value_ _(none)_
    - :1322 `toContainText` expected `'No disclosure found'` _(literal)_
    - :1323 `toHaveCount` expected `0` _(literal)_
    - :1324 `toHaveCount` expected `0` _(literal)_
- `key retirement moves every envelope and keeps the replacement active` — e2e/claims.spec.ts:1328
    - :1333 `toHaveText` expected `'2 envelopes'` _(literal)_
    - :1335 `toContainText` expected `'moved 2 envelope(s)'` _(literal)_
    - :1336 `toBeVisible` expected _no expected value_ _(none)_
    - :1338 `toHaveText` expected `'3 envelopes'` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (1851 bytes)
- `scripts/challenge-mutations.mjs` (1528 bytes)
- `scripts/check-challenge-mutations.mjs` (7702 bytes)
- `scripts/key-handle-mutations.mjs` (32088 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 29335 bytes):

```markdown
[![CodeQL](https://github.com/systemslibrarian/crypto-lab-envelope-kms/actions/workflows/codeql.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-envelope-kms/actions/workflows/codeql.yml)
[![Pages](https://github.com/systemslibrarian/crypto-lab-envelope-kms/actions/workflows/pages.yml/badge.svg)](https://github.com/systemslibrarian/crypto-lab-envelope-kms/actions/workflows/pages.yml)
```

Full README: https://github.com/systemslibrarian/crypto-lab-envelope-kms/blob/HEAD/README.md

---

## OTP Vault

- **slug**: `crypto-lab-otp-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-otp-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-otp-vault/
- **commit_sha**: `77aa230249093107963c8af7382ffa9cf4421f7b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #6ea8fe
- **MISSING FIELDS**: verification

**Name (H1)**: OTP Vault  — _read from src/main.ts_

**Subtitle**: One-Time Pad · Perfect Secrecy  — _read from src/main.ts_

**Description**: Encrypt and decrypt with demonstration pad bytes from Web Crypto, then reuse one keystream across two messages and crib-drag the XOR of their ciphertexts to recover both plaintexts.  — _read from src/main.ts_

**Why it matters**: An ideal one-time pad provides perfect secrecy when the pad is secret, uniform, independent of the message, the same byte length, and used once. Keystream reuse has sunk real systems (VENONA, WEP, broken RNGs), turning "perfect" secrecy into a crib-dragging exercise.  — _read from src/main.ts_

**Card copy**: The one-time pad: XOR with a key that must be uniform, secret and used only once. Compare biased pads and what an attacker already expects of the message, then break a reused pad by crib dragging.

**Chips**: One-Time Pad · Perfect Secrecy · Two-Time Pad · Crib Dragging

**Implements**: One-time pad `src/otp/challenges.ts:22`, Vigenere cipher `src/otp/limits.ts:45`

**Attacks shown**: Known-plaintext attack `src/ui/priorComparison.ts:44`, Nonce reuse `src/ui/keystreamReusePanel.ts:138`

**References**: AES, AES-CTR, AES-GCM, AES-SIV, BB84, ChaCha20, Poly1305, SHA-256, SNOW 2.0

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:167 (3×)
- `10.1007/978-3-642-20728-0_2` — first seen README.md:168 (2×)
- `10.1007/978-3-662-48000-7_23` — first seen README.md:170 (3×)
- `10.1109/jaiee.1926.6534724` — first seen README.md:166 (2×)
- `10.1145/1180405.1180435` — first seen README.md:171 (2×)
- `10.1145/3133956.3134027` — first seen README.md:172 (2×)
- `CRYPTO 2015` — first seen README.md:170 (3×)
- `doi.org/10.1002/j.1538-7305.1949.tb00928.x` — first seen README.md:167 (2×)
- `doi.org/10.1007/978-3-642-20728-0_2` — first seen README.md:168 (2×)
- `doi.org/10.1007/978-3-662-48000-7_23` — first seen README.md:170 (2×)
- `doi.org/10.1109/jaiee.1926.6534724` — first seen README.md:166 (2×)
- `doi.org/10.1145/1180405.1180435` — first seen README.md:171 (2×)
- `doi.org/10.1145/3133956.3134027` — first seen README.md:172 (2×)
- `ePrint 2012/383` — first seen src/reading.ts:34 (1×)
- `eprint.iacr.org/2012/383` — first seen README.md:169 (3×)

**README — What Can Go Wrong**:

```text
- Key reuse (the two-time pad): XOR of two ciphertexts equals XOR of the two plaintexts, and crib dragging then peels both messages apart — the perfect-secrecy guarantee is gone instantly.
- Non-random or short keys — reusing a passphrase, or treating PRNG output as a true pad — break the information-theoretic guarantee.
- A biased key distribution can change the posterior odds even with one use. A nonuniform *message* distribution alone does not do so under a fresh independent uniform pad: perfect secrecy preserves the prior, rather than making all messages equally likely.
- The same nonce-reuse failure carries directly into stream ciphers (ChaCha20, AES-CTR/GCM), which are an OTP over a generated keystream.
- No integrity or authentication: an attacker who knows part of the plaintext can flip ciphertext bits to make controlled, undetected changes.
- Key distribution and storage are the practical killers — the key must be as long as the message, exchanged securely in advance, and destroyed after one use.
```

**Claims tested** (e2e/claims.spec.ts, 27 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:55
    - :55 `toHaveCount` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:60
    - :60 `toMatch` expected `/^[0-9a-f]{2}$/` _(regex)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:79
    - :79 `toBe` expected `b.length` _(expression)_
- `panel 1: the ciphertext is the XOR the page drew, and the decrypt is exact` — e2e/claims.spec.ts:96
    - :101 `toBeVisible` expected _no expected value_ _(none)_
    - :109 `toBe` expected `P.length` _(expression)_
    - :110 `toEqual` expected `xorArrays(P, K)` _(expression)_
    - :111 `toEqual` expected `P` _(expression)_
    - :112 `toEqual` expected `utf8("HELLO ONE-TIME PAD")` _(expression)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :117 `expect` expected _no expected value_ _(none)_
    - :118 `toHaveCount` expected `0` _(literal)_
    - :119 `expect` expected _no expected value_ _(none)_
    - :126 `toEqual` expected `K` _(expression)_
    - :127 `toEqual` expected `C` _(expression)_
    - :128 `toEqual` expected `xorArrays(P, K2)` _(expression)_
    - :129 `toEqual` expected `P` _(expression)_
- `panel 1: XOR is over UTF-8 bytes, not characters, and empty input says so` — e2e/claims.spec.ts:132
    - :142 `toEqual` expected `utf8("é🙂")` _(expression)_
    - :143 `toBe` expected `6` _(literal)_
    - :145 `toBe` expected `6` _(literal)_
    - :146 `toEqual` expected `xorArrays(P, K)` _(expression)_
    - :147 `toEqual` expected `P` _(expression)_
    - :148 `expect` expected _no expected value_ _(none)_
    - :152 `toHaveCount` expected `0` _(literal)_
    - :153 `toContainText` expected _no expected value_ _(none)_
    - :156 `expect` expected _no expected value_ _(none)_
- `panel 2: one ciphertext yields a valid key for every plaintext of its length` — e2e/claims.spec.ts:161
    - :169 `expect` expected _no expected value_ _(none)_
    - :172 `expect` expected _no expected value_ _(none)_
    - :179 `toEqual` expected `utf8(text)` _(expression)_
    - :180 `toEqual` expected `xorArrays(C, P)` _(expression)_
    - :181 `toEqual` expected `P` _(expression)_
    - :182 `toContainText` expected `"This key is genuinely valid"` _(literal)_
    - :183 `toContainText` expected _no expected value_ _(none)_
    - :186 `toHaveCount` expected `0` _(literal)_
    - :195 `toEqual` expected `k2` _(expression)_
    - :196 `expect` expected _no expected value_ _(none)_
- `panel 2: a wrong-length target is refused with both byte counts named` — e2e/claims.spec.ts:202
    - :212 `expect` expected _no expected value_ _(none)_
    - :216 `toHaveCount` expected `0` _(literal)_
    - :217 `toHaveCount` expected `0` _(literal)_
    - :219 `toBe` expected `N` _(expression)_
- `user-controlled byte exhibits reject oversized inputs` — e2e/claims.spec.ts:223
    - :236 `toContainText` expected _no expected value_ _(none)_
    - :239 `toHaveCount` expected `0` _(literal)_
    - :243 `toContainText` expected _no expected value_ _(none)_
    - :246 `toHaveCount` expected `0` _(literal)_
    - :250 `toContainText` expected _no expected value_ _(none)_
    - :253 `toHaveCount` expected `0` _(literal)_
    - :260 `toContainText` expected _no expected value_ _(none)_
    - :263 `toHaveCount` expected `0` _(literal)_
    - :286 `expect` expected _no expected value_ _(none)_
- `panel 3: key reuse cancels the key, provably, in the bytes on screen` — e2e/claims.spec.ts:290
    - :298 `toEqual` expected `xorArrays(C1, C2)` _(expression)_
    - :304 `toEqual` expected `xorArrays(aP1, aP2)` _(expression)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :311 `toContainText` expected _no expected value_ _(none)_
    - :314 `toHaveCount` expected `0` _(literal)_
    - :315 `toHaveAttribute` expected `"aria-label", /same K!/` _(expression)_
- `panel 3: one pinned crib peels a stretch off both messages at once` — e2e/claims.spec.ts:318
    - :330 `toHaveText` expected `"offset 0"` _(literal)_
    - :333 `toHaveText` expected _no expected value_ _(none)_
    - :338 `toEqual` expected `expected` _(expression)_
    - :339 `toEqual` expected _no expected value_ _(none)_
    - :344 `toContainText` expected _no expected value_ _(none)_
    - :349 `toBe` expected `0` _(literal)_
    - :352 `toBe` expected `crib.length` _(expression)_
    - :353 `toBe` expected `S.length` _(expression)_
    - :356 `toEqual` expected `crib` _(expression)_
    - :357 `toEqual` expected `aP1.slice(0, 4)` _(expression)_
    - :358 `toEqual` expected `aP2.slice(0, 4)` _(expression)_
    - :359 `expect` expected _no expected value_ _(none)_
    - :363 `toBe` expected `true` _(expression)_
    - :367 `toBe` expected `known` _(expression)_
    - :368 `toHaveCount` expected `1` _(literal)_
    - :369 `toHaveText` expected `'"the " → P1 @ 0'` _(literal)_
- `panel 3: the recovery counter tracks pins through undo, redo, remove and reset` — e2e/claims.spec.ts:372
    - :382 `toBe` expected `4` _(literal)_
    - :386 `toHaveText` expected `"offset 20"` _(literal)_
    - :388 `expect` expected _no expected value_ _(none)_
    - :392 `toHaveCount` expected `2` _(literal)_
    - :398 `toBe` expected `4` _(literal)_
    - :399 `toHaveCount` expected `1` _(literal)_
    - :401 `toBe` expected `8` _(literal)_
    - :404 `toBe` expected `4` _(literal)_
    - :405 `toHaveCount` expected `1` _(literal)_
    - :407 `toBeDisabled` expected _no expected value_ _(none)_
    - :411 `toBe` expected `0` _(literal)_
    - :412 `toHaveCount` expected `0` _(literal)_
    - :413 `toBeDisabled` expected _no expected value_ _(none)_
    - :415 `toBe` expected `true` _(expression)_
    - :416 `toBe` expected `true` _(expression)_
- `panel 3: contradictory overlapping cribs are refused` — e2e/claims.spec.ts:419
    - :430 `toContainText` expected _no expected value_ _(none)_
    - :433 `toHaveCount` expected `1` _(literal)_
    - :434 `toEqual` expected `before` _(expression)_
    - :435 `toBe` expected `4` _(literal)_
- `panel 3: turning key reuse off stops the keys cancelling` — e2e/claims.spec.ts:438
    - :446 `toEqual` expected `xorArrays(aP1, aP2)` _(expression)_
    - :450 `toHaveAttribute` expected `"aria-label", /different key/` _(expression)_
    - :451 `toContainText` expected _no expected value_ _(none)_
    - :454 `toHaveCount` expected `0` _(literal)_
    - :455 `toHaveClass` expected `/danger-toggle--armed/` _(regex)_
    - :460 `toEqual` expected `xorArrays(C1, C2)` _(expression)_
    - :465 `expect` expected _no expected value_ _(none)_
    - :472 `toBeVisible` expected _no expected value_ _(none)_
    - :473 `toEqual` expected `truth` _(expression)_
- `panel 3: unequal message lengths are accounted for byte by byte` — e2e/claims.spec.ts:476
    - :488 `expect` expected _no expected value_ _(none)_
    - :489 `expect` expected _no expected value_ _(none)_
    - :490 `expect` expected _no expected value_ _(none)_
    - :493 `toBe` expected `Math.min(n1, n2)` _(expression)_
    - :494 `toBe` expected `n1` _(expression)_
    - :495 `toBe` expected `n2` _(expression)_
    - :496 `toBe` expected `Math.min(n1, n2)` _(expression)_
    - :500 `toHaveCount` expected `0` _(literal)_
- `panel 3: a pin that no longer fits is dropped by name, not silently` — e2e/claims.spec.ts:503
    - :512 `toBe` expected `4` _(literal)_
    - :513 `expect` expected _no expected value_ _(none)_
    - :519 `expect` expected _no expected value_ _(none)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :521 `expect` expected _no expected value_ _(none)_
    - :522 `toBe` expected `0` _(literal)_
    - :523 `toHaveCount` expected `0` _(literal)_
- `panel 3: re-rolling the keys moves the ciphertexts but not the strip` — e2e/claims.spec.ts:526
    - :535 `toBe` expected `4` _(literal)_
    - :543 `toEqual` expected `beforeC1` _(expression)_
    - :544 `toEqual` expected `xorArrays(afterC1, afterC2)` _(expression)_
    - :548 `toEqual` expected `before` _(expression)_
    - :551 `toBe` expected `0` _(literal)_
    - :552 `toHaveCount` expected `0` _(literal)_
- `panel 3: a crib that cannot fit is refused with both lengths named` — e2e/claims.spec.ts:555
    - :564 `expect` expected _no expected value_ _(none)_
    - :567 `toHaveCount` expected `0` _(literal)_
    - :570 `toBe` expected `0` _(literal)_
    - :573 `toContainText` expected _no expected value_ _(none)_
    - :578 `toHaveCount` expected `4` _(literal)_
- `panel 3: the candidate offsets report the printability they actually have` — e2e/claims.spec.ts:581
    - :592 `expect` expected _no expected value_ _(none)_
    - :596 `expect` expected _no expected value_ _(none)_
    - :600 `toBe` expected _no expected value_ _(none)_
    - :603 `toBe` expected _no expected value_ _(none)_
    - :606 `expect` expected _no expected value_ _(none)_
    - :612 `toHaveText` expected `'offset ${first}'` _(expression)_
- `panel 4: a reused keystream reduces to the same two-time pad` — e2e/claims.spec.ts:617
    - :626 `toBe` expected `Math.min(C1.length, C2.length)` _(expression)_
    - :627 `toEqual` expected `xorArrays(C1.slice(0, S.length), C2.slice(0, S.length))` _(expression)_
    - :628 `expect` expected _no expected value_ _(none)_
    - :635 `toEqual` expected `xorArrays(aP1, aP2)` _(expression)_
    - :637 `toEqual` expected _no expected value_ _(none)_
    - :641 `toHaveAttribute` expected `"aria-label", /SAME keystream/` _(expression)_
    - :642 `toContainText` expected _no expected value_ _(none)_
    - :652 `toEqual` expected `C1` _(expression)_
    - :653 `toEqual` expected `C2` _(expression)_
    - :655 `toEqual` expected `S` _(expression)_
    - :656 `toEqual` expected `xorArrays(C1b.slice(0, S.length), C2b.slice(0, S.length))` _(expression)_
- `panel 5: pasted ciphertexts are parsed, counted and combined honestly` — e2e/claims.spec.ts:661
    - :667 `toContainText` expected _no expected value_ _(none)_
    - :674 `toContainText` expected _no expected value_ _(none)_
    - :677 `toHaveCount` expected _no expected value_ _(none)_
    - :683 `toContainText` expected `"not valid hex"` _(literal)_
    - :687 `toBeVisible` expected _no expected value_ _(none)_
    - :692 `toContainText` expected _no expected value_ _(none)_
    - :695 `expect` expected _no expected value_ _(none)_
    - :702 `expect` expected _no expected value_ _(none)_
    - :703 `expect` expected _no expected value_ _(none)_
    - :704 `expect` expected _no expected value_ _(none)_
- `panel 5: the reused challenges cancel and the control challenge does not` — e2e/claims.spec.ts:709
    - :716 `toContainText` expected `'Try the crib " the "'` _(literal)_
    - :722 `toEqual` expected `xorArrays(aP1, aP2)` _(expression)_
    - :729 `expect` expected _no expected value_ _(none)_
    - :730 `toEqual` expected _no expected value_ _(none)_
    - :736 `toContainText` expected `"Two independent keystreams"` _(literal)_
    - :737 `expect` expected _no expected value_ _(none)_
    - :748 `expect` expected _no expected value_ _(none)_
- `the guided walkthrough advances, finishes and closes` — e2e/claims.spec.ts:756
    - :761 `toBeHidden` expected _no expected value_ _(none)_
    - :763 `toBeVisible` expected _no expected value_ _(none)_
    - :769 `expect` expected _no expected value_ _(none)_
    - :771 `toBe` expected `'Step 1 of ${total}'` _(expression)_
    - :772 `toBeDisabled` expected _no expected value_ _(none)_
    - :776 `toBe` expected `'Step ${step} of ${total}'` _(expression)_
    - :781 `toBeVisible` expected _no expected value_ _(none)_
    - :784 `toBe` expected `total` _(expression)_
    - :787 `toBeHidden` expected _no expected value_ _(none)_
    - :788 `toBeVisible` expected _no expected value_ _(none)_
    - :792 `toBeVisible` expected _no expected value_ _(none)_
    - :794 `toBeHidden` expected _no expected value_ _(none)_
    - :807 `toEqual` expected `expected` _(expression)_
    - :808 `toContainText` expected `'|M(c)| = ${actual.length} of 256'` _(expression)_
    - :809 `toContainText` expected `'1/${actual.length} on possible'` _(expression)_
    - :812 `toHaveAttribute` expected `'aria-label','${m.toString(16).padStart(2,'0')} ${expected.has(m)?'possible':'ruled out'}; posterior ${expected.has(m)?actual.length===1?'1':'1/${actual.length}':'0'}'` _(expression)_
    - :814 `toHaveClass` expected `n===8?'status status--calm':'status status--danger'` _(expression)_
- `limits grid and secrecy verdict follow every enumerated candidate` — e2e/claims.spec.ts:818
    - :820 `toBe` expected `2**n` _(expression)_
    - :821 `toContainText` expected `'4 bytes'` _(literal)_
    - :825 `toContainText` expected `possible?'possible — at least one key':'ruled out — no key'` _(expression)_
- `limits exact game matches independent exhaustive trials and retires changed inputs` — e2e/claims.spec.ts:828
    - :832 `toHaveCount` expected `0` _(literal)_
    - :839 `toContainText` expected `'= ${fraction} —'` _(expression)_
    - :840 `toHaveClass` expected `fraction==='1'?'status status--danger':'status status--calm'` _(expression)_
    - :841 `toBeVisible` expected _no expected value_ _(none)_
    - :843 `toContainText` expected `'= 3/4.'` _(literal)_
    - :844 `toHaveCount` expected `0` _(literal)_
    - :845 `toContainText` expected `'DISTINCT_MESSAGES_REQUIRED'` _(literal)_
    - :855 `toHaveText` expected `'Message ${m}: Pr[C = 0, 1, 2, 3] = ${hist[m].map(fraction).join(', ')}.'` _(expression)_
    - :856 `toContainText` expected `equal?'HOLD':'FAIL'` _(expression)_
- `limits Shannon verdicts independently match printed tables and exact weights` — e2e/claims.spec.ts:860
    - :862 `toBe` expected `[true,false,false,true][i]` _(expression)_
    - :865 `toHaveCount` expected `0` _(literal)_
    - :866 `toBe` expected `false` _(expression)_
    - :867 `toContainText` expected `'ROW_NOT_INVERTIBLE: row 0'` _(literal)_
    - :869 `toContainText` expected `'ALL_WEIGHTS_ZERO'` _(literal)_
    - :870 `toContainText` expected `'NONNEGATIVE_INTEGER_WEIGHT_REQUIRED'` _(literal)_
- `limits negative fixture passes three checks while uniform ciphertexts exclude 240 messages` — e2e/claims.spec.ts:873
    - :877 `toBe` expected `4096` _(literal)_
    - :878 `toContainText` expected `'PASS'` _(literal)_
    - :879 `toHaveCount` expected `240` _(literal)_
    - :880 `toContainText` expected `'CIPHERTEXTS UNIFORM — AND 240 OF 256 MESSAGES RULED OUT'` _(literal)_
    - :881 `toHaveClass` expected `'status status--danger'` _(literal)_
    - :882 `toBeVisible` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `docs/evidence/student-challenge-mutations.json` (33388 bytes)
- `mutation-evidence.json` (9808 bytes)
- `scripts/check-limits-mutations.mjs` (5506 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 15727 bytes):

```markdown
## What It Is

This is an interactive demonstration of the **one-time pad (OTP)** and the **two-time-pad
(key-reuse) attack**. The one-time pad encrypts a message by XOR-ing its bytes with a
secret, uniformly sampled key independent of the message, the same byte length as the message, and used exactly once; decryption is the same
XOR, since XOR is its own inverse. It solves the problem of confidentiality with the
strongest possible guarantee — Shannon's *perfect secrecy*, meaning a ciphertext reveals
nothing about its plaintext beyond length. The security model is symmetric (one shared
secret key) and information-theoretic, not computational: it assumes nothing about an
attacker's computing power. Its fatal practical weakness, shown here in full, is that the
guarantee collapses the instant a key is reused, the key must be as long as the message,
and it must be exchanged securely in advance.

Panel 2b shows why the key space must be at least as large as the message space
(Katz–Lindell Theorem 2.11), exact indistinguishability games, and Shannon's
characterisation of perfect secrecy (Theorem 2.12). Under a uniform message
distribution, shortened repeating-key XOR can produce uniformly distributed
ciphertexts while ruling out most messages.
Its new **prior/posterior comparison** makes the definition concrete when some
messages are more likely than others: a fresh, independent, uniform one-time pad
leaves those prior odds unchanged after observing a ciphertext. A biased fresh
pad changes the odds; reusing a pad after a known first plaintext/ciphertext pair
reveals the pad and pins down a second message. These are separate two-bit toy
models with exact probabilities, not claims that a fresh uniform pad leaks the
prior or that an unobserved first plaintext would reveal its key.

The final **Challenge** lets students write the eavesdropper in Python, run it
against ideal, biased and reused pads, and compare each measured result with an
independently derived prediction.
```

Full README: https://github.com/systemslibrarian/crypto-lab-otp-vault/blob/HEAD/README.md

---

## Time-Lock Puzzle

- **slug**: `crypto-lab-time-lock-puzzle`
- **repo**: https://github.com/systemslibrarian/crypto-lab-time-lock-puzzle
- **live**: https://systemslibrarian.github.io/crypto-lab-time-lock-puzzle/
- **commit_sha**: `e2a775f607a04266c98f6ea8fb23d8bf0431fbe6` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: claims, verification, limitations

**Name (H1)**: Time-Lock Puzzle  — _read from index.html_

**Subtitle**: RSW 1996 · sequential squaring b = a^(2^t) mod N  — _read from index.html_

**Description**: Seal a message, then watch it open only after t repeated modular squarings run strictly in order — with a factorisation trapdoor that lets the creator skip ahead.  — _read from index.html_

**Why it matters**: Some delays must hold even against an attacker with a data centre. Because the squaring chain has no known parallel speed-up, it enforces real elapsed time — the basis for sealed-bid auctions, unbiased randomness beacons, and VDFs.  — _read from index.html_

**Card copy**: Seal a message, choose a whole number of squarings it takes to open, and open it in the browser with AES-GCM. Compare the slow sequential solver with the creator's shortcut through the modulus's factors.

**Chips**: RSW · Sequential Squaring · AES-256-GCM · Trapdoor

**Implements**: AES `src/crypto/aes.ts:48`, AES-GCM `src/crypto/aes.ts:48`

**Attacks shown**: Factoring `README.md:7`

**Comment-only (named in code comments, not executed)**: Miller–Rabin `src/crypto/primes.ts:1`, RSA `src/crypto/primes.ts:55`, SHA-256 `src/crypto/aes.ts:2`, Shamir secret sharing `src/crypto/timelock.ts:1`

**References**: RSA, SHA-256, Shamir secret sharing

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-56877-1_17` — first seen README.md:83 (2×)
- `10.1007/978-3-319-96884-1_25` — first seen README.md:85 (2×)
- `10.1109/TC.2020.3043400` — first seen README.md:84 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:89 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:88 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:87 (2×)
- `10.62056/av7tudhdj` — first seen README.md:86 (2×)
- `CRYPTO 2018` — first seen README.md:85 (2×)
- `CRYPTO 2020` — first seen README.md:83 (2×)
- `doi.org/10.1007/978-3-030-56877-1_17` — first seen README.md:83 (3×)
- `doi.org/10.1007/978-3-319-96884-1_25` — first seen README.md:85 (2×)
- `doi.org/10.1109/TC.2020.3043400` — first seen README.md:84 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:89 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:88 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:87 (2×)
- `doi.org/10.62056/av7tudhdj` — first seen README.md:86 (2×)
- `FIPS 180-4` — first seen README.md:89 (2×)
- `FIPS 197` — first seen README.md:88 (2×)
- `FIPS 203` — first seen README.md:74 (1×)
- `NIST SP 800-38D` — first seen README.md:87 (2×)

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1861 bytes)
- `scripts/challenge-mutations.mjs` (1457 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 11895 bytes):

```markdown
An interactive, browser-only demonstration of the **Rivest–Shamir–Wagner (RSW) time-lock puzzle** — part of the [Crypto Lab](https://systemslibrarian.github.io/crypto-lab/) suite.
```

Full README: https://github.com/systemslibrarian/crypto-lab-time-lock-puzzle/blob/HEAD/README.md

---

## HPKE Envelope

- **slug**: `crypto-lab-hpke-envelope`
- **repo**: https://github.com/systemslibrarian/crypto-lab-hpke-envelope
- **live**: https://systemslibrarian.github.io/crypto-lab-hpke-envelope/
- **commit_sha**: `7061fab77d952127ce9505d43bef2a47dc8235a8` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | KEY EXCHANGE | SIGNATURES | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #1D4ED8
- **MISSING FIELDS**: verification

**Name (H1)**: HPKE Envelope  — _read from index.html_

**Subtitle**: Hybrid Public Key Encryption · RFC 9180  — _read from index.html_

**Description**: Real HPKE with every stage exposed and clickable — plus an executable recipient-key KCI attack and an identity-bound Sign-then-Encrypt evidence comparison.  — _read from index.html_

**Why it matters**: HPKE is the envelope inside TLS Encrypted Client Hello, Oblivious HTTP, and MLS — and its security lives in a key schedule that binds three primitives to a context. Understand the binding and you understand both why it composes safely and exactly where composition breaks.  — _read from index.html_

**Card copy**: HPKE (RFC 9180) with every stage shown. Run a real key-compromise impersonation forgery against Auth mode, and compare a bounded Base-mode HPKE plus Ed25519 sign-then-encrypt design, with its evidence limits stated.

**Chips**: DHKEM X25519 · HKDF-SHA256 · AES-GCM · RFC 9180 · Auth KCI · Sign-then-Encrypt

**Implements**: AES `src/hpke/aead.ts:35`, AES-GCM `src/hpke/aead.ts:54`, ChaCha20 `src/hpke/aead.ts:51`, ChaCha20-Poly1305 `src/hpke/aead.ts:51`, DHKEM `src/hpke/hpke.ts:14`, Diffie-Hellman `src/hpke/dhkem.ts:22`, Ed25519 `src/signcryption/ste.ts:325`, HKDF `src/hpke/kdf.ts:7`, HPKE `src/hpke/consts.ts:62`, Poly1305 `src/hpke/aead.ts:51`, SHA-256 `src/hpke/kdf.ts:8`, Sign-then-Encrypt `src/signcryption/ste.ts:311`, X25519 `src/hpke/dhkem.ts:10`

**Attacks shown**: Key-compromise impersonation `src/signcryption/ste.ts:641`

**Comment-only (named in code comments, not executed)**: AEGIS-256 `src/hpke/aead.ts:5`, EC point arithmetic `src/hpke/dhkem.ts:4`, Encrypted Client Hello `src/ui/links.ts:15`

**References**: AEGIS-256, Ascon, Encrypted Client Hello, Kyber, ML-KEM, MLS

**Standards body**: IETF, NIST

**Implementation**: WebCrypto AES-GCM / @noble X25519, HKDF and strict Ed25519 / local RFC 9180 and bounded Sign-then-Encrypt teaching profile

**Spec citations, exactly as written**:

- `10.1007/3-540-45353-9_12` — first seen README.md:100 (2×)
- `10.1007/3-540-46035-7_6` — first seen README.md:105 (2×)
- `10.1007/978-3-030-77870-5_4` — first seen README.md:101 (2×)
- `10.1007/978-981-99-8736-8_11` — first seen README.md:102 (2×)
- `10.1007/bfb0024447` — first seen README.md:104 (2×)
- `10.17487/RFC9180` — first seen README.md:99 (3×)
- `ASIACRYPT 2023` — first seen README.md:102 (2×)
- `doi.org/10.1007/3-540-45353-9_12` — first seen README.md:100 (2×)
- `doi.org/10.1007/3-540-46035-7_6` — first seen README.md:105 (2×)
- `doi.org/10.1007/978-3-030-77870-5_4` — first seen README.md:101 (2×)
- `doi.org/10.1007/978-981-99-8736-8_11` — first seen README.md:102 (2×)
- `doi.org/10.1007/bfb0024447` — first seen README.md:104 (2×)
- `doi.org/10.17487/RFC9180` — first seen README.md:99 (2×)
- `draft-ietf-hpke-hpke-06` — first seen README.md:68 (1×)
- `ePrint 2020/243` — first seen README.md:103 (4×)
- `eprint.iacr.org/2002/046` — first seen README.md:62 (1×)
- `eprint.iacr.org/2020/243` — first seen README.md:103 (2×)
- `EUROCRYPT 2002` — first seen README.md:105 (3×)
- `EUROCRYPT 2021` — first seen README.md:101 (2×)
- `FIPS 186-5` — first seen src/signcryption/ste.ts:287 (1×)
- `RFC 8017` — first seen src/hpke/bytes.ts:39 (1×)
- `RFC 8032` — first seen README.md:62 (5×)
- `RFC 9180` — first seen README.md:5 (65×)
- `RFC 9420` — first seen README.md:72 (1×)
- `RFC 9458` — first seen README.md:72 (1×)
- `RFC 9848` — first seen README.md:72 (1×)
- `RFC 9849` — first seen README.md:72 (1×)
- `rfc8032` — first seen README.md:62 (1×)
- `rfc9180` — first seen README.md:87 (1×)
- `rfc9848` — first seen README.md:72 (1×)
- `rfc9849` — first seen README.md:72 (1×)

**README — What Can Go Wrong**:

```text
- **Context mismatch** — disagreement in `info` or mode changes the derived key; disagreement in AAD leaves the key unchanged but fails tag verification. In either case the AEAD rejects. That rejection is the design working (try it in exhibit 4).
- **Key-compromise impersonation (§9.1.1)** — the RFC's DHKEM variants are KCI-vulnerable: with the recipient's `skR`, an attacker can forge messages that Auth mode accepts as the sender's; in AuthPSK it takes the PSK and `skR` together. Exhibit 5 computes the Auth forgery using `skR` and public `pkS`, without `skS`.
- **Replay / reordering / loss** — outside one context's in-order sequence, HPKE provides no replay protection, and a lost message kills the context (§9.7.1, §9.7.3).
- **Bad ephemeral randomness (§9.7.5)** — degraded encapsulation randomness can cost Base mode its confidentiality entirely and can reuse key-nonce pairs, under which these AEADs fail.
- **Sequence overflow** — `seq` is bounded by the 12-byte nonce space; this implementation throws `MessageLimitError` rather than wrapping.
```

**Claims tested** (e2e/claims.spec.ts, 38 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `toContainText` expected `'Sealed message #${expectedSeq} ', {` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:55
    - :55 `toBe` expected `b.length` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:142
    - :142 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:143
    - :143 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:145
    - :145 `toBe` expected `DIFFERS` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:146
    - :146 `toBe` expected `DIFFERS` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:149
    - :149 `toBe` expected `IDENTICAL` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:150
    - :150 `toBe` expected `IDENTICAL` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:156
    - :156 `toContainText` expected `'no delivery yet', { timeout: 20_000 }` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:157
    - :157 `toBeEnabled` expected `{ timeout: 20_000 }` _(expression)_
- `seal reports a ciphertext length that sums: plaintext bytes + 16-byte tag` — e2e/claims.spec.ts:167
    - :169 `toHaveText` expected `''` _(literal)_
    - :175 `toBe` expected `expectedPt` _(expression)_
    - :176 `toBe` expected `first.ptBytes + 16` _(expression)_
    - :180 `toContainText` expected `'ct #0 (${first.ctBytes} B)'` _(expression)_
    - :183 `toBe` expected `1` _(literal)_
    - :184 `toBe` expected `second.ptBytes + 16` _(expression)_
    - :186 `toBe` expected `first.ctBytes` _(expression)_
    - :187 `toBe` expected `first.nonce` _(expression)_
- `the length arithmetic holds for a multi-byte plaintext (UTF-8, not UTF-16)` — e2e/claims.spec.ts:190
    - :194 `toBe` expected `message.length` _(expression)_
    - :200 `toBe` expected `expectedPt` _(expression)_
    - :201 `toBe` expected `s.ptBytes + 16` _(expression)_
- `every nonce table row is base_nonce XOR I2OSP(seq, 12), and the counter agrees` — e2e/claims.spec.ts:208
    - :213 `toHaveLength` expected `24` _(literal)_
    - :216 `toHaveLength` expected `1` _(literal)_
    - :217 `toBe` expected `'base'` _(literal)_
    - :218 `toBe` expected `baseNonce` _(expression)_
    - :219 `toContainText` expected _no expected value_ _(none)_
    - :227 `toHaveLength` expected `4` _(literal)_
    - :228 `toBe` expected `baseNonce` _(expression)_
    - :232 `toBe` expected `String(seq)` _(expression)_
    - :234 `toBe` expected `seq.toString(16).padStart(24, '0')` _(expression)_
    - :236 `toBe` expected `xorHex(baseNonce, rows[i].seqBytes)` _(expression)_
    - :238 `toBe` expected `sealed[seq]` _(expression)_
    - :244 `toBe` expected `differing` _(expression)_
    - :246 `toBe` expected `0` _(literal)_
    - :247 `toBe` expected `1` _(literal)_
    - :249 `toContainText` expected _no expected value_ _(none)_
    - :254 `toContainText` expected `'nonce for next Seal = base_nonce XOR seq(3)'` _(literal)_
    - :255 `toBe` expected _no expected value_ _(none)_
- `changing a context input re-keys the context and resets the sequence` — e2e/claims.spec.ts:260
    - :264 `toHaveLength` expected `3` _(literal)_
    - :269 `toContainText` expected _no expected value_ _(none)_
    - :272 `toHaveLength` expected `1` _(literal)_
    - :273 `toContainText` expected `'press “Seal the message”'` _(literal)_
    - :276 `toBe` expected `0` _(literal)_
- `key_schedule_context is exactly mode ‖ psk_id_hash ‖ info_hash, in both panels` — e2e/claims.spec.ts:283
    - :292 `toBe` expected `'00'` _(literal)_
    - :293 `toHaveLength` expected `64` _(literal)_
    - :294 `toHaveLength` expected `64` _(literal)_
    - :295 `toBe` expected `modeByte + pskIdHash + infoHash` _(expression)_
    - :296 `toHaveLength` expected `130` _(literal)_
    - :300 `toContainText` expected `'(65 bytes)'` _(literal)_
    - :302 `toEqual` expected `[2, 64, 64]` _(expression)_
    - :303 `toBe` expected `ksc` _(expression)_
    - :306 `toEqual` expected `['mode (1 B)', 'psk_id_hash (32 B)', 'info_hash (32 B)']` _(expression)_
- `KEM and AEAD stage figures agree with the bytes they claim to describe` — e2e/claims.spec.ts:309
    - :315 `toHaveLength` expected `64` _(literal)_
    - :316 `toContainText` expected `'enc (KEM ciphertext, 32 B)'` _(literal)_
    - :317 `toHaveText` expected `'${enc.slice(0, 24)}…'` _(expression)_
    - :321 `toHaveLength` expected `64` _(literal)_
    - :322 `toHaveText` expected `'${ss.slice(0, 12)}…'` _(expression)_
    - :326 `expect` expected _no expected value_ _(none)_
    - :328 `toHaveLength` expected `2 * Number(/key \((\d+) bytes/.exec(keyLabel)![1]));` _(expression)_
    - :329 `toHaveLength` expected `32` _(literal)_
    - :331 `toBe` expected `await hex(page, 'stage-kdf', 'key = LabeledExpand')` _(expression)_
- `Base → Auth changes exactly one byte of the schedule context: the mode byte` — e2e/claims.spec.ts:338
    - :344 `toContainText` expected `'for mode Auth'` _(literal)_
    - :347 `toContainText` expected `'1 byte changed versus mode Base'` _(literal)_
    - :348 `toContainText` expected `'the mode byte'` _(literal)_
    - :350 `toContainText` expected `'The Auth-mode second DH changed shared_secret upstream as well'` _(literal)_
    - :352 `toBe` expected `1` _(literal)_
    - :356 `toEqual` expected `[1, 0, 0]` _(expression)_
    - :357 `toBe` expected `'02'` _(literal)_
    - :358 `toBe` expected `infoHashBefore` _(expression)_
    - :361 `toContainText` expected `'DH(skE, pkR)'` _(literal)_
    - :362 `toContainText` expected `'DH(skS, pkR)'` _(literal)_
    - :363 `toContainText` expected `'kem_context = enc ‖ pkRm ‖ pkSm'` _(literal)_
    - :364 `toContainText` expected `'sender pkS'` _(literal)_
- `Base → PSK changes the mode byte and all 32 bytes of psk_id_hash` — e2e/claims.spec.ts:367
    - :373 `toContainText` expected `'33 bytes changed versus mode Base'` _(literal)_
    - :374 `toContainText` expected `'the mode byte and psk_id_hash'` _(literal)_
    - :375 `toContainText` expected `'shared_secret is unchanged'` _(literal)_
    - :380 `toEqual` expected `[1, 32, 0]` _(expression)_
    - :382 `toBe` expected `33` _(literal)_
    - :383 `toBe` expected `'01'` _(literal)_
    - :384 `toContainText` expected `'secret = LabeledExtract(shared_secret, "secret", psk)'` _(literal)_
- `the PSK panel appears only in the modes that use a PSK` — e2e/claims.spec.ts:387
    - :390 `toBeHidden` expected _no expected value_ _(none)_
    - :393 `toBeVisible` expected _no expected value_ _(none)_
    - :395 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :398 `toHaveText` expected `before ?? ''` _(expression)_
    - :399 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :400 `toContainText` expected `'refuses any PSK under 32 bytes'` _(literal)_
    - :403 `toBeHidden` expected _no expected value_ _(none)_
    - :405 `toBeVisible` expected _no expected value_ _(none)_
    - :407 `toBeHidden` expected _no expected value_ _(none)_
- `every mode states what it proves and its exact §9.1 limit` — e2e/claims.spec.ts:410
    - :415 `toHaveText` expected `'Mode ${name}'` _(expression)_
    - :416 `toContainText` expected `'What it adds:'` _(literal)_
    - :417 `toContainText` expected `'What it proves:'` _(literal)_
    - :418 `toContainText` expected `'The exact limit:'` _(literal)_
    - :419 `toContainText` expected `'§9.1'` _(literal)_
    - :422 `toContainText` expected `'Key-compromise impersonation (§9.1.1)'` _(literal)_
    - :423 `toContainText` expected `'an attacker with skR can forge messages'` _(literal)_
    - :425 `toContainText` expected `'anyone who knows pkR can produce a ciphertext the recipient will accept'` _(literal)_
- `all four modes and both AEADs produce a real, self-consistent seal` — e2e/claims.spec.ts:432
    - :440 `toHaveText` expected `'${aead} · RFC 9180 §5.2'` _(expression)_
    - :442 `toBe` expected `2 * expectedNk` _(expression)_
    - :446 `toContainText` expected `'for mode ${mode}'` _(expression)_
    - :448 `toBe` expected `expectedPt` _(expression)_
    - :449 `toBe` expected `expectedPt + 16` _(expression)_
    - :451 `toBe` expected `baseNonce` _(expression)_
- `regenerating key material moves exactly the bytes downstream of it` — e2e/claims.spec.ts:456
    - :466 `toHaveText` expected `enc0` _(expression)_
    - :467 `toBe` expected `ss0` _(expression)_
    - :469 `toHaveText` expected `pkR0 ?? ''` _(expression)_
    - :470 `toBe` expected `info0` _(expression)_
    - :474 `toHaveText` expected `pkR0 ?? ''` _(expression)_
    - :475 `toBe` expected `ss1` _(expression)_
    - :476 `toBe` expected `info0` _(expression)_
- `matching contexts: the AEAD opens and the verdict says the delivery is what HPKE promises` — e2e/claims.spec.ts:483
    - :487 `toContainText` expected `'no delivery yet'` _(literal)_
    - :488 `toContainText` expected `'no delivery yet'` _(literal)_
    - :489 `toBeDisabled` expected _no expected value_ _(none)_
    - :494 `expect` expected _no expected value_ _(none)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :496 `toBe` expected `'chip-ok'` _(literal)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :499 `toEqual` expected `{` _(expression)_
    - :504 `toBeEnabled` expected _no expected value_ _(none)_
- `tamper path — receiver info: the key schedule diverges and the binding holds` — e2e/claims.spec.ts:507
    - :511 `toHaveValue` expected `sndInfo` _(expression)_
    - :512 `toHaveValue` expected `sndInfo` _(expression)_
    - :515 `expect` expected _no expected value_ _(none)_
    - :516 `expect` expected _no expected value_ _(none)_
    - :517 `toBe` expected `'chip-ok'` _(literal)_
    - :518 `expect` expected _no expected value_ _(none)_
    - :519 `expect` expected _no expected value_ _(none)_
    - :520 `expect` expected _no expected value_ _(none)_
    - :522 `toBe` expected `IDENTICAL` _(expression)_
    - :523 `toBe` expected `DIFFERS` _(expression)_
    - :524 `toBe` expected `DIFFERS` _(expression)_
    - :525 `toBeDisabled` expected _no expected value_ _(none)_
- `tamper path — sender AAD: identical keys, and the tag still refuses` — e2e/claims.spec.ts:528
    - :532 `toHaveValue` expected `'${rcvAad} (edited)'` _(expression)_
    - :533 `toHaveValue` expected `rcvAad` _(expression)_
    - :536 `expect` expected _no expected value_ _(none)_
    - :537 `expect` expected _no expected value_ _(none)_
    - :538 `expect` expected _no expected value_ _(none)_
    - :540 `expect` expected _no expected value_ _(none)_
    - :541 `toBe` expected `IDENTICAL` _(expression)_
    - :542 `toBe` expected `IDENTICAL` _(expression)_
    - :543 `toBe` expected `IDENTICAL` _(expression)_
- `tamper path — mode on one side only: Base vs PSK is refused` — e2e/claims.spec.ts:546
    - :549 `toHaveValue` expected `'0'` _(literal)_
    - :550 `toHaveValue` expected `'1'` _(literal)_
    - :553 `expect` expected _no expected value_ _(none)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :555 `expect` expected _no expected value_ _(none)_
    - :556 `expect` expected _no expected value_ _(none)_
    - :558 `toBe` expected `IDENTICAL` _(expression)_
    - :559 `toBe` expected `DIFFERS` _(expression)_
- `tamper path — receiver switched to AuthPSK: the KEM itself diverges too` — e2e/claims.spec.ts:562
    - :567 `expect` expected _no expected value_ _(none)_
    - :568 `expect` expected _no expected value_ _(none)_
    - :569 `expect` expected _no expected value_ _(none)_
    - :571 `toBe` expected `DIFFERS` _(expression)_
    - :572 `toBe` expected `DIFFERS` _(expression)_
    - :573 `toBe` expected `DIFFERS` _(expression)_
- `tamper path — a hand-typed edit to the receiver info is refused just the same` — e2e/claims.spec.ts:576
    - :580 `expect` expected _no expected value_ _(none)_
    - :581 `expect` expected _no expected value_ _(none)_
    - :582 `expect` expected _no expected value_ _(none)_
- `restoring matching contexts brings the delivery back to CONTEXTS AGREE` — e2e/claims.spec.ts:585
    - :588 `expect` expected _no expected value_ _(none)_
    - :591 `toHaveValue` expected `await page.locator('#snd-info').inputValue()` _(expression)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :594 `expect` expected _no expected value_ _(none)_
- `replay: valid crypto, alarming system — HPKE has no replay protection (§9.7.3)` — e2e/claims.spec.ts:597
    - :600 `toBeEnabled` expected _no expected value_ _(none)_
    - :603 `toContainText` expected `'REPLAY ACCEPTED', { timeout: 20_000 }` _(expression)_
    - :604 `toBeEnabled` expected _no expected value_ _(none)_
    - :608 `expect` expected _no expected value_ _(none)_
    - :609 `toBe` expected `'chip-neutral'` _(literal)_
    - :610 `expect` expected _no expected value_ _(none)_
    - :611 `toBe` expected `'chip-alarm'` _(literal)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :614 `expect` expected _no expected value_ _(none)_
    - :623 `toContainText` expected `'Nine cases completed', {` _(expression)_
    - :626 `toBeEnabled` expected _no expected value_ _(none)_
    - :632 `toBe` expected `true` _(expression)_
    - :636 `toBe` expected `4` _(literal)_
    - :644 `toBe` expected `bytes.length` _(expression)_
- `S01 executes the compromise matrix and keeps rejection distinct from compromise alarms` — e2e/claims.spec.ts:648
    - :652 `toContainText` expected `'both accepted'` _(literal)_
    - :653 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :654 `toContainText` expected `'rejected before plaintext release'` _(literal)_
    - :655 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :656 `toContainText` expected `'forgery accepted'` _(literal)_
    - :657 `toHaveClass` expected `/chip-alarm/` _(regex)_
    - :658 `toContainText` expected `'changed message rejected'` _(literal)_
    - :659 `toHaveClass` expected `/chip-ok/` _(regex)_
    - :660 `toContainText` expected `'wrong signed recipient'` _(literal)_
    - :661 `toContainText` expected `'new forgery accepted'` _(literal)_
    - :662 `toHaveClass` expected `/chip-alarm/` _(regex)_
    - :663 `toContainText` expected `'recorded plaintext exposed'` _(literal)_
    - :664 `toHaveClass` expected `/chip-alarm/` _(regex)_
    - :665 `toContainText` expected `'pinned Sara key'` _(literal)_
    - :666 `toContainText` expected `'accepted twice'` _(literal)_
    - :667 `toHaveClass` expected `/chip-alarm/` _(regex)_
    - :669 `toContainText` expected _no expected value_ _(none)_
    - :672 `toContainText` expected _no expected value_ _(none)_
    - :675 `toContainText` expected _no expected value_ _(none)_
- `S01 evidence independently verifies with Node Ed25519 and decodes every signed binding` — e2e/claims.spec.ts:680
    - :691 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :692 `toHaveLength` expected `128` _(literal)_
    - :693 `toHaveLength` expected `64` _(literal)_
    - :700 `expect` expected _no expected value_ _(none)_
    - :708 `toEqual` expected `['Sara', 'Ravi', context, message]` _(expression)_
- `editing an S01 input retires every prior verdict and public trace` — e2e/claims.spec.ts:711
    - :715 `toContainText` expected `'prior cryptographic results retired'` _(literal)_
    - :716 `toHaveCount` expected `9` _(literal)_
    - :718 `toContainText` expected `'result retired'` _(literal)_
    - :720 `toHaveText` expected `'(run the cases)'` _(literal)_
    - :721 `toHaveText` expected `'(run the cases)'` _(literal)_
- `every §9.7 non-goal is stated, and each stage links to the lab that owns it` — e2e/claims.spec.ts:728
    - :731 `toEqual` expected `['§9.7.1', '§9.7.2', '§9.7.3', '§9.7.4', '§9.7.5', '§9.7.6']` _(expression)_
    - :732 `toBe` expected `6` _(literal)_
    - :733 `toContainText` expected _no expected value_ _(none)_
    - :739 `expect` expected _no expected value_ _(none)_
    - :741 `toMatch` expected `/^https:\/\/systemslibrarian\.github\.io\/crypto-lab-/` _(regex)_
    - :746 `toContainText` expected `'named, not built'` _(literal)_
    - :747 `toContainText` expected `'ML-KEM-768 + X25519 as a hybrid HPKE KEM'` _(literal)_
    - :748 `toContainText` expected `'No claim that Auth is transferable signature evidence'` _(literal)_
- `the page loads without a runtime error and renders every panel` — e2e/claims.spec.ts:751
    - :758 `toHaveCount` expected `9` _(literal)_
    - :759 `toHaveText` expected `'HPKE Envelope'` _(literal)_
    - :763 `toEqual` expected `[]` _(expression)_
- `editing the message or AAD retires the seal and preserves the next sequence` — e2e/claims.spec.ts:766
    - :774 `expect` expected _no expected value_ _(none)_
    - :775 `expect` expected _no expected value_ _(none)_
    - :776 `toContainText` expected `'press “Seal the message”'` _(literal)_
    - :777 `toHaveCount` expected `1` _(literal)_
    - :779 `toEqual` expected `[5, 21]` _(expression)_
    - :781 `expect` expected _no expected value_ _(none)_
    - :782 `toHaveCount` expected `1` _(literal)_
    - :784 `toBe` expected `fresh.nonce` _(expression)_
    - :787 `toEqual` expected `[0, 16]` _(expression)_
- `an edit during the stage animation cancels the pending seal` — e2e/claims.spec.ts:790
    - :795 `toBeEnabled` expected _no expected value_ _(none)_
    - :796 `expect` expected _no expected value_ _(none)_
    - :797 `toHaveCount` expected `1` _(literal)_
    - :799 `toBe` expected `11` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (9876 bytes)
- `scripts/check-challenge-mutations.mjs` (11697 bytes)
- `scripts/signcryption-mutations.mjs` (6665 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19744 bytes):

```markdown
[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen)](https://systemslibrarian.github.io/crypto-lab-hpke-envelope/)

Real HPKE (RFC 9180) with every stage exposed and clickable — plus an executable recipient-key KCI attack, a bounded identity-bound Sign-then-Encrypt comparison, and a student-written Python Challenge that constructs the KCI forgery through the real primitives.
```

Full README: https://github.com/systemslibrarian/crypto-lab-hpke-envelope/blob/HEAD/README.md

---

## Salamander

- **slug**: `crypto-lab-salamander`
- **repo**: https://github.com/systemslibrarian/crypto-lab-salamander
- **live**: https://systemslibrarian.github.io/crypto-lab-salamander/
- **commit_sha**: `f2bd22b0f7606ffe2b70261cd14dd7d8b8547f65` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS  ·  **level**: advanced  ·  **--accent**: #059669
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Salamander  — _read from index.html_

**Subtitle**: Key commitment in AEAD · invisible salamanders  — _read from index.html_

**Description**: Forge one real AES-GCM ciphertext and tag that WebCrypto accepts under two different keys, decrypting to two different messages — then watch the security verdict fire even though every tag check passes.  — _read from index.html_

**Why it matters**: Every system that reads “the tag verified” as “this is the message that was sent to me” is trusting a property AES-GCM never promised. It cost Facebook Messenger a blind spot in its abuse-reporting pipeline.  — _read from index.html_

**Card copy**: Forge one AES-GCM ciphertext valid under two keys, then write Python Build inputs for five commitment games comparing GCM with CAU-C1 and CAU-C4 controls.

**Chips**: AES-GCM · GHASH · GF(2¹²⁸) · Message Franking

**Implements**: AES `src/crypto/aes.ts:25`, AES-CTR `src/crypto/aes.ts:28`, AES-GCM `src/crypto/aes.ts:83`, GHASH `src/crypto/cau.ts:31`, HMAC `src/crypto/aes.ts:104`, SHA-256 `src/crypto/aes.ts:104`

**Attacks shown**: Birthday bound `src/student-challenge.ts:11`, Collision attack `src/student-challenge.ts:7`, Fault injection `src/ui/property-scope.ts:10`, Nonce reuse `src/ui/affected.ts:117`

**Comment-only (named in code comments, not executed)**: Davies-Meyer `src/crypto/cau.ts:10`

**References**: AES-ECB, AES-SIV, Ascon, ChaCha20, ChaCha20-Poly1305, Davies-Meyer, OPAQUE, Pedersen commitment, Poly1305

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-031-07085-3_29` — first seen README.md:31 (4×)
- `10.1007/978-3-031-30634-1_13` — first seen README.md:97 (2×)
- `10.1007/978-3-319-63697-9_3` — first seen README.md:94 (2×)
- `10.1007/978-3-319-96884-1_6` — first seen README.md:93 (3×)
- `10.17487/rfc8452` — first seen README.md:100 (2×)
- `10.46586/tosc.v2022.i4.291-324` — first seen README.md:102 (2×)
- `10.46586/tosc.v2024.i2.348-370` — first seen README.md:101 (2×)
- `10.46586/tosc.v2025.i4.199-230` — first seen README.md:103 (2×)
- `10.6028/nist.sp.800-38d` — first seen README.md:98 (2×)
- `CRYPTO 2017` — first seen README.md:94 (2×)
- `CRYPTO 2018` — first seen README.md:16 (9×)
- `doi.org/10.1007/978-3-031-07085-3_29` — first seen README.md:31 (3×)
- `doi.org/10.1007/978-3-031-30634-1_13` — first seen README.md:97 (2×)
- `doi.org/10.1007/978-3-319-63697-9_3` — first seen README.md:94 (2×)
- `doi.org/10.1007/978-3-319-96884-1_6` — first seen README.md:16 (4×)
- `doi.org/10.17487/rfc8452` — first seen README.md:100 (2×)
- `doi.org/10.46586/tosc.v2022.i4.291-324` — first seen README.md:102 (2×)
- `doi.org/10.46586/tosc.v2024.i2.348-370` — first seen README.md:101 (2×)
- `doi.org/10.46586/tosc.v2025.i4.199-230` — first seen README.md:103 (2×)
- `doi.org/10.6028/nist.sp.800-38d` — first seen README.md:75 (3×)
- `ePrint 2019/016` — first seen README.md:16 (3×)
- `eprint.iacr.org/2019/016` — first seen README.md:16 (2×)
- `EUROCRYPT 2022` — first seen README.md:95 (4×)
- `EUROCRYPT 2023` — first seen README.md:97 (2×)
- `NIST SP 800-232` — first seen src/ui/affected.ts:47 (1×)
- `NIST SP 800-38D` — first seen README.md:75 (3×)
- `RFC 8439` — first seen src/ui/affected.ts:29 (1×)
- `RFC 8452` — first seen README.md:51 (6×)
- `SP 800-38D` — first seen README.md:9 (8×)

**README — What Can Go Wrong**:

```text
- **Reading "tag verified" as "authentic sender/message."** The core mistake this lab exists to correct.
- **The AAD folk-fix.** Hashing the key into the AAD *looks* like binding but only adds a constant to each tag equation — the collision still solves. The demo forges right through it.
- **Confusing key commitment with nonce misuse.** The nonce here is fine; it is reused across *keys*, which is legitimate. AES-GCM-SIV is nonce-misuse resistant and still does not commit. Repetition can reveal plaintext equality, RFC 8452 recommends random nonces rather than intentional reuse, and its quantitative usage limits still apply.
- **Over-generalizing.** "AEADs are broken" is false. Committing is a specific property; state it per construction.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (1 file(s)):

- `docs/evidence/student-challenge-mutations.json` (28994 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22509 bytes):

```markdown
**One AES-GCM ciphertext that decrypts to two different valid plaintexts under two different keys — both tags verifying, both readers convinced.** A browser teaching demo of *key commitment* and the *invisible-salamanders* attack.

> Not production crypto — a teaching demo. The headline and image forgeries run real AES-GCM in your browser and are accepted by WebCrypto's own verifier. The Challenge's custom CAU controls are separate tested constructions, not WebCrypto modes.
```

Full README: https://github.com/systemslibrarian/crypto-lab-salamander/blob/HEAD/README.md

---

## Traitor Trace

- **slug**: `crypto-lab-traitor-trace`
- **repo**: https://github.com/systemslibrarian/crypto-lab-traitor-trace
- **live**: https://systemslibrarian.github.io/crypto-lab-traitor-trace/
- **commit_sha**: `7b46533b30263775344fbceccf1e75bb2e02e8f7` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | PROTOCOLS  ·  **level**: advanced  ·  **--accent**: #0369a1
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Traitor Trace  — _read from index.html_

**Subtitle**: Broadcast encryption · subset-cover revocation · traitor tracing  — _read from index.html_

**Description**: One ciphertext for the authorized subscribers, revocation without replacing their keys, and a simulated decoder trace that points to a subscriber credential under the exercise's assumptions.  — _read from index.html_

**Why it matters**: Pay TV, Blu-ray players, and licensed databases all broadcast to receivers they can never talk to individually. Subset-cover revocation is how one canceled subscriber gets shut off without replacing everyone else's keys. A trace can implicate a credential when the decoder behaves as assumed. Identifying a person requires separate evidence.  — _read from index.html_

**Card copy**: Broadcast encryption on a 16-leaf key tree with AES-256-GCM: compare two ways to cover subscribers, revoke one without replacing everyone else's keys, and see when a simulated trace can implicate a credential.

**Chips**: NNL Subset-Cover · Broadcast Encryption · Traitor Tracing · AES-256-GCM

**Implements**: AES `src/core/primitives.ts:17`, AES-GCM `src/core/primitives.ts:64`, HKDF `src/core/primitives.ts:27`, HMAC `src/core/primitives.ts:43`, SHA-256 `src/core/primitives.ts:27`

**Attacks shown**: Side-channel (unspecified) `SECURITY.md:18`

**Comment-only (named in code comments, not executed)**: Shamir secret sharing `src/core/sd.ts:28`

**References**: MLS, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-44647-8_3` — first seen README.md:239 (2×)
- `10.1007/3-540-44647-8_4` — first seen README.md:241 (2×)
- `10.1007/3-540-48658-5_25` — first seen README.md:240 (2×)
- `10.1007/978-3-540-74143-5_25` — first seen README.md:242 (2×)
- `10.1007/978-3-642-01001-9_11` — first seen README.md:243 (2×)
- `10.17487/RFC5869` — first seen README.md:245 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:244 (2×)
- `CRYPTO 1994` — first seen README.md:240 (2×)
- `CRYPTO 2001` — first seen README.md:239 (4×)
- `CRYPTO 2007` — first seen README.md:242 (2×)
- `doi.org/10.1007/3-540-44647-8_3` — first seen README.md:239 (3×)
- `doi.org/10.1007/3-540-44647-8_4` — first seen README.md:241 (2×)
- `doi.org/10.1007/3-540-48658-5_25` — first seen README.md:240 (2×)
- `doi.org/10.1007/978-3-540-74143-5_25` — first seen README.md:242 (2×)
- `doi.org/10.1007/978-3-642-01001-9_11` — first seen README.md:243 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:245 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:244 (2×)
- `EUROCRYPT 2009` — first seen README.md:243 (2×)
- `FIPS 180` — first seen README.md:196 (1×)
- `FIPS 197` — first seen README.md:244 (2×)
- `FIPS 198-1` — first seen src/core/primitives.ts:42 (1×)
- `RFC 2104` — first seen src/core/primitives.ts:42 (1×)
- `RFC 4231` — first seen README.md:196 (1×)
- `RFC 5869` — first seen README.md:196 (4×)
- `rfc9420` — first seen index.html:319 (1×)

**README — What Can Go Wrong**:

```text
- **Endpoint leaks aren't fixable by crypto** — a paying subscriber can re-share what it
  legitimately decrypted; AACS's history is the case study.
- **Revocation is forward-only** — new headers exclude the compromised keys; old ciphertexts
  already published stay decryptable by them.
- **Naive tracing can name a credential outside the configured set.** Matching results for a
  strategy outside the model provide evidence only about the sampled runs. The NNL procedure
  has its own assumptions, and identifying a person requires separate evidence.
- **A wrong cover is a catastrophe** — a subset that accidentally contains a revoked leaf
  re-admits it. The test suite checks the partition property exhaustively for every single
  and pairwise revocation and random larger sets.
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (12879 bytes)
- `scripts/challenge-mutations.mjs` (9094 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 20637 bytes):

```markdown
Broadcast encryption · subset-cover revocation · traitor tracing (Naor–Naor–Lotspiech 2001)
```

Full README: https://github.com/systemslibrarian/crypto-lab-traitor-trace/blob/HEAD/README.md

---

## Beacon Lock

- **slug**: `crypto-lab-beacon-lock`
- **repo**: https://github.com/systemslibrarian/crypto-lab-beacon-lock
- **live**: https://systemslibrarian.github.io/crypto-lab-beacon-lock/
- **commit_sha**: `7296a7719c98d88b18ba65b9bc867542c23ac3c2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | RANDOMNESS  ·  **level**: advanced  ·  **--accent**: #f59e0b
- **MISSING FIELDS**: verification

**Name (H1)**: Beacon Lock  — _read from index.html_

**Subtitle**: Timelock encryption · drand beacon · IBE-based release  — _read from index.html_

**Description**: Lock a message to a round that has not happened yet, then watch the beacon's signature on that round arrive and act as the decryption key — real BLS12-381 pairings, and a decryptor that refuses every other round.  — _read from index.html_

**Why it matters**: Sealed bids, embargoed disclosures and scheduled letters all need a secret that opens on a date rather than on request — and every escrow you trust to hold it is an escrow that can be subpoenaed, breached or bribed. A beacon lock spreads that escrow across a threshold of beacon operators instead of removing it: no one operator can open the key early, and no amount of hardware buys its way in.  — _read from index.html_

**Card copy**: Lock a message to a future drand round: when the round is published, its BLS signature is the decryption key. Identity-based encryption whose trusted authority is spread across a threshold of drand beacon operators.

**Chips**: drand quicknet · Boneh-Franklin IBE · BLS12-381 · AES-256-GCM

**Implements**: AES `src/core/envelope.ts:46`, AES-GCM `src/core/envelope.ts:46`, BLS signatures `src/core/beacon.ts:37`, BLS12-381 `src/core/bls.ts:24`, Hash-to-curve `src/core/bls.ts:63`, Kyber `src/core/bls.ts:90`, Pairing `src/core/bls.ts:66`, SHA-256 `src/core/beacon.ts:92`

**Attacks shown**: Brute force `src/ui/outage.ts:108`, Chosen-ciphertext attack `src/ui/mechanism.ts:441`, Ciphertext malleability `src/ui/attack.ts:138`

**Comment-only (named in code comments, not executed)**: Boneh-Franklin IBE `src/core/beacon.ts:18`, ChaCha20 `src/ui/state.ts:190`, ChaCha20-Poly1305 `src/ui/state.ts:190`, Fujisaki-Okamoto transform `src/core/bls.ts:87`, Poly1305 `src/ui/state.ts:190`, Shamir secret sharing `src/core/models.ts:4`

**References**: Boneh-Franklin IBE, ChaCha20, ChaCha20-Poly1305, EC point arithmetic, Fujisaki-Okamoto transform, HKDF, One-time pad, Poly1305, RSA, Shamir secret sharing, Shor's algorithm

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-44647-8_13` — first seen README.md:342 (2×)
- `10.1007/3-540-45682-1_30` — first seen README.md:345 (2×)
- `10.1007/978-3-662-53018-4_20` — first seen README.md:348 (2×)
- `10.1007/s00145-011-9114-1` — first seen README.md:343 (2×)
- `10.1137/s0097539795293172` — first seen README.md:349 (2×)
- `10.17487/RFC5869` — first seen README.md:344 (2×)
- `10.17487/RFC9380` — first seen README.md:347 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:346 (2×)
- `ASIACRYPT 2001` — first seen README.md:345 (2×)
- `CRYPTO 2001` — first seen README.md:44 (4×)
- `CRYPTO 2016` — first seen README.md:348 (2×)
- `doi.org/10.1007/3-540-44647-8_13` — first seen README.md:342 (3×)
- `doi.org/10.1007/3-540-45682-1_30` — first seen README.md:345 (2×)
- `doi.org/10.1007/978-3-662-53018-4_20` — first seen README.md:348 (2×)
- `doi.org/10.1007/s00145-011-9114-1` — first seen README.md:343 (3×)
- `doi.org/10.1137/s0097539795293172` — first seen README.md:349 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:344 (2×)
- `doi.org/10.17487/RFC9380` — first seen README.md:347 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:346 (2×)
- `draft-irtf-cfrg-pairing-friendly-curves-11` — first seen README.md:241 (1×)
- `ePrint 2023/189` — first seen README.md:60 (2×)
- `NIST SP 800-38D` — first seen README.md:346 (2×)
- `RFC 5869` — first seen README.md:344 (2×)
- `RFC 8017` — first seen src/core/bytes.ts:53 (2×)
- `RFC 9380` — first seen README.md:46 (10×)
- `rfc9380` — first seen README.md:48 (2×)

**README — What Can Go Wrong**:

```text
| Failure | What happens here |
|---|---|
| **Beacon stops** | Ciphertexts for later rounds remain locked while their signatures are unavailable. Exhibit 6 lists them and lets you restart the simulated beacon. |
| **Operator signs early** | The ciphertext opens whenever they like, and nobody can tell. This is the one attack in exhibit 7 that succeeds; it renders as an alarm because the system did not hold. |
| **Wrong round's signature** | The FO check recomputes `r` from what it recovered, rebuilds `r·G₂`, and finds it is not `U`. Rejected, not guessed at. |
| **Any bit flipped in V or W** | `r = H₃(σ, M)` covers both, so a flipped bit invalidates the ciphertext instead of malleating the plaintext. |
| **Ciphertext relabelled with a nearer round** | The identity is derived from the round, so relabelling asks for a different key; separately, the round is the AEAD's associated data, so the GCM tag stops verifying. |
| **Chained beacon** | There is no identity to encrypt to. `roundMessage()` throws rather than inventing a placeholder. |
| **Malformed point offered as a signature** | `assertValidity()` on deserialization rejects off-curve and off-subgroup encodings. The identity element is refused inside `decrypt()`, one step before the FO check: it cannot be paired at all, so `decrypt()` catches that and reports `malformed` without ever reaching the FO check. |
| **Missing FO check** *(what a BasicIdent implementation would do)* | Any curve point yields a full-length, plausible, wrong plaintext. There is a test that demonstrates exactly this, so the value of the check is shown rather than asserted. |

---
```

**Claims tested** (e2e/claims.spec.ts, 19 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:48
    - :48 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:96
    - :96 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:105
    - :105 `toBeVisible` expected _no expected value_ _(none)_
- `a locked ciphertext opens to exactly the text that was locked` — e2e/claims.spec.ts:112
    - :123 `toHaveText` expected `'3 rounds to go'` _(literal)_
    - :130 `toHaveClass` expected `/verdict-locked/` _(regex)_
    - :131 `toContainText` expected `'Nothing to decrypt with'` _(literal)_
    - :132 `toContainText` expected `'3 away'` _(literal)_
    - :138 `toBeVisible` expected _no expected value_ _(none)_
    - :143 `toBe` expected `typed` _(expression)_
    - :144 `toBe` expected `secret` _(expression)_
    - :146 `toContainText` expected `'Opened'` _(literal)_
    - :147 `toHaveText` expected `'open'` _(literal)_
    - :149 `toEqual` expected `[]` _(expression)_
- `clock updates keep the vault and published-round controls keyboard usable` — e2e/claims.spec.ts:152
    - :163 `toBeVisible` expected _no expected value_ _(none)_
    - :169 `toHaveText` expected `String(startingRound + 1)` _(expression)_
    - :170 `expect` expected _no expected value_ _(none)_
    - :171 `toBeVisible` expected _no expected value_ _(none)_
    - :179 `expect` expected _no expected value_ _(none)_
    - :181 `toContainText` expected `'Signature valid'` _(literal)_
    - :184 `toHaveCount` expected `0` _(literal)_
    - :185 `expect` expected _no expected value_ _(none)_
    - :189 `expect` expected _no expected value_ _(none)_
    - :190 `toBeHidden` expected _no expected value_ _(none)_
- `the wire size adds up from the byte stats printed beside it` — e2e/claims.spec.ts:193
    - :210 `toBe` expected `new TextEncoder().encode(secret).length` _(expression)_
    - :215 `toBe` expected `plaintext + timelock + aead + AES_KEY_BYTES` _(expression)_
    - :218 `toBe` expected `firstGroup(receipt, /Locked to round (\d+)/)` _(expression)_
    - :219 `toBe` expected `'SHA-256(${s['Target round']})'` _(expression)_
    - :221 `toEqual` expected `[]` _(expression)_
- `every refusal path reaches its failure state and names the cause` — e2e/claims.spec.ts:228
    - :237 `toHaveClass` expected `/verdict-warn/` _(regex)_
    - :238 `toContainText` expected `'type a message first'` _(literal)_
    - :251 `toContainText` expected `'Rejected'` _(literal)_
    - :252 `toContainText` expected `'round ${round}'` _(expression)_
    - :253 `toContainText` expected `'round ${target}'` _(expression)_
    - :257 `toBeVisible` expected _no expected value_ _(none)_
    - :258 `toHaveText` expected `'stranded'` _(literal)_
    - :262 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :263 `toContainText` expected `'Stranded'` _(literal)_
    - :264 `toContainText` expected `'halted'` _(literal)_
    - :266 `toEqual` expected `[]` _(expression)_
- `a chained chain refuses the future in both panels that can say so` — e2e/claims.spec.ts:269
    - :275 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :281 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :288 `toHaveClass` expected `/verdict-alarm/` _(regex)_
    - :289 `toContainText` expected `'does not exist'` _(literal)_
    - :290 `toContainText` expected `'undefined'` _(literal)_
    - :299 `toHaveClass` expected `/verdict-warn/` _(regex)_
    - :300 `toContainText` expected `'Cannot lock'` _(literal)_
    - :301 `toContainText` expected `'chained beacon has no message'` _(literal)_
    - :302 `toHaveCount` expected `0` _(literal)_
    - :306 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :309 `toHaveCount` expected `1` _(literal)_
    - :315 `toBe` expected _no expected value_ _(none)_
    - :318 `toBe` expected `identity` _(expression)_
    - :320 `toEqual` expected `[]` _(expression)_
- `the nav readout and the clock face agree about the beacon` — e2e/claims.spec.ts:327
    - :335 `toBe` expected `face.trim()` _(expression)_
    - :340 `toBe` expected `allItems - openItems` _(expression)_
    - :357 `toHaveCount` expected `1` _(literal)_
    - :359 `toBe` expected `before - 1` _(expression)_
    - :362 `toEqual` expected `[]` _(expression)_
- `the outage panel counts exactly the ciphertexts the vault marks stranded` — e2e/claims.spec.ts:365
    - :380 `toHaveCount` expected `1` _(literal)_
    - :385 `toBe` expected `2` _(literal)_
    - :389 `toBe` expected `strandedCards` _(expression)_
    - :390 `expect` expected _no expected value_ _(none)_
    - :391 `toBe` expected `'none'` _(literal)_
    - :396 `toContainText` expected `'${strandedCards} ciphertexts waiting for the beacon'` _(expression)_
    - :397 `toHaveCount` expected `strandedCards` _(expression)_
    - :411 `toHaveLength` expected `strandedCards` _(expression)_
    - :413 `toBe` expected `true` _(expression)_
    - :418 `expect` expected _no expected value_ _(none)_
    - :421 `toHaveCount` expected `0` _(literal)_
    - :422 `toHaveCount` expected `0` _(literal)_
    - :428 `toHaveText` expected `'far two'` _(literal)_
    - :429 `toEqual` expected `[]` _(expression)_
- `the comparison summary, chart label, caption and table agree` — e2e/claims.spec.ts:436
    - :462 `toBe` expected `base.tablePuzzle` _(expression)_
    - :463 `toBe` expected `base.tableBeacon` _(expression)_
    - :464 `toBe` expected `base.tableBeacon` _(expression)_
    - :465 `toBe` expected `base.tableBeacon` _(expression)_
    - :466 `toBe` expected `base.tablePuzzle` _(expression)_
    - :468 `toBe` expected `base.tablePuzzle` _(expression)_
    - :472 `toBe` expected _no expected value_ _(none)_
    - :475 `toBe` expected _no expected value_ _(none)_
    - :479 `toBe` expected `'0 squarings'` _(literal)_
    - :480 `toBe` expected `'0 squarings'` _(literal)_
    - :485 `toContainText` expected `'1.0M×'` _(literal)_
    - :487 `toBe` expected `base.tableBeacon` _(expression)_
    - :488 `toBe` expected `base.summaryBeacon` _(expression)_
    - :489 `toBe` expected `base.ariaBeacon` _(expression)_
    - :490 `toBe` expected `base.tablePuzzle` _(expression)_
    - :491 `toBe` expected `fast.tablePuzzle` _(expression)_
    - :493 `toBe` expected `base.ariaDownTo` _(expression)_
    - :499 `toBe` expected `'never'` _(literal)_
    - :500 `toContainText` expected `'never opens'` _(literal)_
    - :501 `toContainText` expected `'they do not open'` _(literal)_
    - :502 `expect` expected _no expected value_ _(none)_
    - :505 `toContainText` expected `'halted, never opens'` _(literal)_
    - :507 `toEqual` expected `[]` _(expression)_
- `both halves of the pairing land on the same GT element, live` — e2e/claims.spec.ts:514
    - :519 `toHaveText` expected `'Step 7 of 8'` _(literal)_
    - :522 `toHaveClass` expected `/hexdiff-equal/` _(regex)_
    - :523 `toContainText` expected `'all 1152 hex digits match'` _(literal)_
    - :524 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :525 `toContainText` expected `'Same group element'` _(literal)_
    - :530 `toHaveLength` expected `2` _(literal)_
    - :531 `toHaveLength` expected `1152` _(literal)_
    - :532 `toBe` expected `sides[1]` _(expression)_
    - :537 `toHaveText` expected `'Step 7 of 8'` _(literal)_
    - :539 `toBe` expected `sides[0]` _(expression)_
    - :540 `toBe` expected `again[1]` _(expression)_
    - :541 `toHaveClass` expected `/hexdiff-equal/` _(regex)_
    - :546 `toHaveText` expected `'Step 8 of 8'` _(literal)_
    - :548 `toHaveCount` expected `2` _(literal)_
    - :549 `toHaveClass` expected `/hexdiff-equal/` _(regex)_
    - :550 `toHaveClass` expected `/hexdiff-equal/` _(regex)_
    - :552 `toHaveLength` expected `4` _(literal)_
    - :553 `toBe` expected `pairs[1]` _(expression)_
    - :554 `toBe` expected `pairs[3]` _(expression)_
    - :555 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :556 `toContainText` expected `'the exact bytes that were locked'` _(literal)_
    - :560 `toBeDisabled` expected _no expected value_ _(none)_
    - :562 `toHaveText` expected `'Step 7 of 8'` _(literal)_
    - :563 `toBeEnabled` expected _no expected value_ _(none)_
    - :565 `toEqual` expected `[]` _(expression)_
- `the interop check opens drand’s own ciphertext and says which key it got` — e2e/claims.spec.ts:568
    - :575 `toBeVisible` expected _no expected value_ _(none)_
    - :580 `toBe` expected `'verifies'` _(literal)_
    - :581 `toBe` expected `'quicknet-t'` _(literal)_
    - :582 `toMatch` expected `/^\d+$/` _(regex)_
    - :587 `toHaveLength` expected `2` _(literal)_
    - :588 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :589 `toBe` expected `keys[0]` _(expression)_
    - :590 `toHaveClass` expected `/hexdiff-equal/` _(regex)_
    - :591 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :592 `toContainText` expected `'did not create'` _(literal)_
    - :594 `toEqual` expected `[]` _(expression)_
- `eight of the nine attacks are refused, and the ninth is an alarm` — e2e/claims.spec.ts:601
    - :609 `toHaveLength` expected `9` _(literal)_
    - :616 `toBeVisible` expected _no expected value_ _(none)_
    - :622 `expect` expected _no expected value_ _(none)_
    - :623 `expect` expected _no expected value_ _(none)_
    - :624 `expect` expected _no expected value_ _(none)_
    - :629 `toHaveLength` expected `8` _(literal)_
    - :630 `toEqual` expected `['operator']` _(expression)_
    - :637 `toContainText` expected `'Opened early'` _(literal)_
    - :638 `toContainText` expected `'threshold'` _(literal)_
    - :640 `toContainText` expected `'vote tally'` _(literal)_
    - :646 `toContainText` expected `'Opened early'` _(literal)_
    - :648 `toEqual` expected `[]` _(expression)_
- `a verified round does not outlive the chain it was verified against` — e2e/claims.spec.ts:666
    - :674 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :675 `toContainText` expected `'Signature valid'` _(literal)_
    - :677 `toHaveLength` expected `1152` _(literal)_
    - :678 `toBe` expected `gt[1]` _(expression)_
    - :682 `toHaveClass` expected `/verdict-ok/` _(regex)_
    - :683 `toContainText` expected `'Signature valid'` _(literal)_
    - :684 `toHaveCount` expected `0` _(literal)_
    - :685 `toContainText` expected `'the chain was replaced'` _(literal)_
    - :693 `toContainText` expected `'Signature valid'` _(literal)_
    - :696 `toBe` expected `gt[0]` _(expression)_
    - :699 `toContainText` expected `'Signature valid'` _(literal)_
    - :700 `toHaveCount` expected `0` _(literal)_
    - :706 `toContainText` expected `'Signature valid'` _(literal)_
    - :708 `toContainText` expected `'Signature valid'` _(literal)_
    - :710 `toEqual` expected `[]` _(expression)_
- `the lock receipt does not outlive the vault it described` — e2e/claims.spec.ts:722
    - :730 `toContainText` expected `'Locked to round'` _(literal)_
    - :731 `toHaveCount` expected `1` _(literal)_
    - :734 `toHaveCount` expected `0` _(literal)_
    - :735 `expect` expected _no expected value_ _(none)_
    - :737 `expect` expected _no expected value_ _(none)_
    - :743 `toContainText` expected `'Locked to round'` _(literal)_
    - :745 `toHaveCount` expected `0` _(literal)_
    - :746 `expect` expected _no expected value_ _(none)_
    - :751 `toBeVisible` expected _no expected value_ _(none)_
    - :755 `toContainText` expected `'Locked to round'` _(literal)_
    - :757 `toEqual` expected `[]` _(expression)_
- `nothing carrying the hidden attribute is still rendered` — e2e/claims.spec.ts:766
    - :771 `toBeVisible` expected _no expected value_ _(none)_
    - :780 `toEqual` expected `[]` _(expression)_
    - :781 `toBeHidden` expected _no expected value_ _(none)_
    - :783 `toEqual` expected `[]` _(expression)_
- `the lab stays drivable after a halt and after a reset` — e2e/claims.spec.ts:790
    - :798 `toBeVisible` expected _no expected value_ _(none)_
    - :800 `toBeDisabled` expected _no expected value_ _(none)_
    - :804 `toBeEnabled` expected _no expected value_ _(none)_
    - :805 `toHaveCount` expected `0` _(literal)_
    - :806 `toBeVisible` expected _no expected value_ _(none)_
    - :810 `toBe` expected `before + 10` _(expression)_
    - :814 `toHaveCount` expected `0` _(literal)_
    - :816 `toHaveText` expected `'1'` _(literal)_
    - :819 `toHaveCount` expected `1` _(literal)_
    - :821 `toEqual` expected `[]` _(expression)_
- `reset during sealing leaves the new vault empty` — e2e/claims.spec.ts:824
    - :839 `toHaveAttribute` expected `'data-seal', 'waiting'` _(expression)_
    - :842 `toHaveAttribute` expected `'data-seal', 'finished'` _(expression)_
    - :843 `toHaveCount` expected `0` _(literal)_
    - :844 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1855 bytes)
- `scripts/challenge-mutations.mjs` (1498 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27598 bytes):

```markdown
**Timelock encryption · drand beacon · IBE-based release**

Beacon-based timelock encryption where a ciphertext is locked to a future round of a public
randomness beacon — when the beacon publishes that round's signature, it becomes the decryption
key. Recipients can decrypt once they obtain that signature. The delay assumes enough operators stay online, fewer than the threshold sign early, and the cryptographic assumptions hold.

**[Open the live demo →](https://systemslibrarian.github.io/crypto-lab-beacon-lock/)**

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-beacon-lock/blob/HEAD/README.md

---

## Stream Ward

- **slug**: `crypto-lab-stream-ward`
- **repo**: https://github.com/systemslibrarian/crypto-lab-stream-ward
- **live**: https://systemslibrarian.github.io/crypto-lab-stream-ward/
- **commit_sha**: `4ee4b1a95f6134b9cb658e10e71f4d53080f7774` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #6ea8fe
- **MISSING FIELDS**: claims, verification

**Name (H1)**: Stream Ward  — _read from index.html_

**Subtitle**: Streaming AEAD · XChaCha20-Poly1305 · secretstream-style chaining  — _read from index.html_

**Description**: Watch a one-shot decrypt buffer a whole file into an OOM kill while a chunked stream holds flat — then truncate, reorder and drop segments against a real chained verifier, and against a naive split that never notices.  — _read from index.html_

**Why it matters**: Large-file consumers benefit from bounded buffers and early authenticated segment release. Chunking without binding the chunks together lets anyone who can touch the bytes reorder or delete them and still hand your application a perfectly "authentic" file.  — _read from index.html_

**Card copy**: Encrypting a large file in separately authenticated chunks saves memory but loses order: reorder, drop or truncate chunks and every tag still verifies, until a chain state binds them together.

**Chips**: XChaCha20-Poly1305 · secretstream · SHA-256 Chaining · Truncation Attack

**Implements**: ChaCha20 `src/stream/chained.ts:120`, Poly1305 `src/stream/chained.ts:120`, SHA-256 `src/stream/chained.ts:81`, XChaCha20-Poly1305 `src/stream/chained.ts:120`

**Attacks shown**: Nonce reuse `README.md:150`

**References**: AES, AES-CTR, AES-GCM, AES-XTS, ChaCha20-Poly1305, HKDF, HMAC, HPKE, MLS, Merkle tree, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/11502760_3` — first seen README.md:312 (2×)
- `10.1007/978-3-030-25283-0_3` — first seen README.md:316 (2×)
- `10.1007/978-3-319-29485-8_4` — first seen README.md:315 (2×)
- `10.1007/978-3-662-47989-6_24` — first seen README.md:314 (2×)
- `10.1145/3372297.3417273` — first seen README.md:318 (2×)
- `10.17487/RFC8439` — first seen README.md:313 (2×)
- `10.48550/arxiv.2312.12422` — first seen README.md:317 (2×)
- `arXiv:2312.12422` — first seen README.md:317 (2×)
- `CRYPTO 2015` — first seen README.md:314 (2×)
- `doi.org/10.1007/11502760_3` — first seen README.md:312 (2×)
- `doi.org/10.1007/978-3-030-25283-0_3` — first seen README.md:316 (2×)
- `doi.org/10.1007/978-3-319-29485-8_4` — first seen README.md:315 (2×)
- `doi.org/10.1007/978-3-662-47989-6_24` — first seen README.md:314 (2×)
- `doi.org/10.1145/3372297.3417273` — first seen README.md:318 (2×)
- `doi.org/10.17487/RFC8439` — first seen README.md:313 (3×)
- `doi.org/10.48550/arxiv.2312.12422` — first seen README.md:317 (2×)
- `draft-irtf-cfrg-xchacha-03` — first seen README.md:249 (4×)
- `FIPS 180-4` — first seen index.html:503 (1×)
- `RFC 8439` — first seen README.md:250 (5×)

**Stated limitations (page)**:

- _(honesty, index.html)_ Memory footprint is modelled from tracked buffer allocations, not measured process RSS. The chunk-chaining below uses real cryptographic operations.
- _(caveat, index.html)_ chain[i] is not secret. It is derived from the public header and the ciphertexts, and an attacker can compute it too. Confidentiality comes from the key alone; the chain buys ordering and completeness, nothing more.

**README — What Can Go Wrong**:

```text
- **Chunking without chaining.** The headline failure. Individually authenticated chunks
  give you no ordering and no completeness guarantee; Exhibit 3 shows all three attacks
  succeeding silently against it.
- **Forgetting the end-of-stream marker.** Without an authenticated FINAL flag, a truncated
  stream is indistinguishable from a complete one. This is the single most commonly omitted
  piece of a home-made chunked format.
- **Acting on the prefix.** Even a correct streaming verifier releases each segment as it is
  authenticated, so a truncation attack still gets your application to process the prefix
  before the abort fires. Detection is not undo — check for FINAL before you treat a stream
  as a complete file. The demo makes this point explicitly rather than pretending the
  rejection was free.
- **Nonce reuse across segments.** Deriving each nonce from a per-stream random header keeps
  them unique; a counter reused under a fixed key across two streams would be catastrophic.
  The demo tests that no nonce repeats within a stream and that two headers give disjoint
  nonce sets.
- **Lenient parsing.** A frame length that runs past the end of the buffer, a zero-length
  frame, or a dangling length prefix are all hard rejects here. A lenient parser hands the
  verifier a stream the sender never wrote — the same class of bug the demo is about.
- **Assuming big chunks are free.** Segment size is a direct memory/overhead trade: 1 MiB
  segments cost 64× the memory of 16 KiB segments and save you tag bytes. Exhibit 1 lets you
  move it and watch both sides.

---
```

**Claims tested**: _MISSING — no claims suite found_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (16439 bytes)
- `scripts/challenge-mutations.mjs` (11486 bytes)
- `scripts/check-challenge-mutations.mjs` (6812 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 21642 bytes):

```markdown
**Streaming AEAD · XChaCha20-Poly1305 · secretstream-style chaining**

A browser demo of a one-shot buffer API's memory ceiling — and why splitting a file
into chunks, on its own, does not protect ordering or completeness.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-stream-ward/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-stream-ward/blob/HEAD/README.md

---

## Feistel Forge

- **slug**: `crypto-lab-feistel-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-feistel-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-feistel-forge/
- **commit_sha**: `94e7095ee951b5d74a4232ddc67b3a782bf6184b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: verification

**Name (H1)**: Feistel Forge  — _read from index.html_

**Subtitle**: DES · FIPS 46-3 (withdrawn 2005-05-19)  — _read from index.html_

**Description**: Step the real 16-round DES one round at a time, replace its round function with one that destroys information and watch the network invert anyway, break double DES by meeting in the middle, and lift a session cookie out of CBC through a 64-bit block collision.  — _read from index.html_

**Why it matters**: Feistel is how most block ciphers ever deployed were built, and its one trick — a round that inverts even though its round function does not — is invisible in the SPN designs that replaced it. DES also carries the failure that ended 64-bit block ciphers on the web: no key length repairs a block size.  — _read from index.html_

**Card copy**: Step through real DES rounds, recover both keys in a reduced-space 2DES Python Challenge, and separate meet-in-the-middle work from the 64-bit Sweet32 collision boundary.

**Chips**: DES · Feistel Network · Meet-in-the-Middle · Sweet32

**Implements**: DES `src/attacks/lubyRackoff.ts:46`

**Attacks shown**: Birthday bound `src/ui/mitmPanel.ts:296`, Brute force `src/attacks/complement.ts:138`, Chosen-plaintext attack `src/ui/complementPanel.ts:173`, Collision attack `src/reading.ts:28`, Differential cryptanalysis `README.md:324`, Key recovery `src/student-challenge.ts:55`, Known-plaintext attack `src/attacks/sweet32.ts:354`, Man-in-the-middle `src/challenge/feistel-recovery.ts:10`, Nonce reuse `src/ui/sweet32Panel.ts:590`, Padding oracle `README.md:235`, Side-channel (unspecified) `README.md:236`

**Comment-only (named in code comments, not executed)**: 3DES `src/attacks/mitm.ts:17`, SHA-256 `src/des/vectors.ts:10`, Toy SPN `src/des/feistel.ts:9`

**References**: 3DES, AES, AES-GCM, Blowfish, Camellia, FF1, KASUMI, MISTY1, SHA-256, Serpent, Simon, Speck, Toy SPN, Twofish

**Standards body**: NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-46877-3_12` — first seen README.md:422 (2×)
- `10.1007/3-540-47721-7_2` — first seen README.md:416 (2×)
- `10.1007/3-540-68697-5_18` — first seen README.md:419 (2×)
- `10.1007/978-3-642-13858-4_20` — first seen README.md:417 (2×)
- `10.1109/c-m.1977.217750` — first seen README.md:418 (2×)
- `10.1137/0217022` — first seen README.md:401 (4×)
- `10.1145/2976749.2978423` — first seen README.md:420 (2×)
- `CRYPTO ’86` — first seen README.md:416 (2×)
- `CRYPTO ’96` — first seen README.md:419 (2×)
- `doi.org/10.1007/3-540-46877-3_12` — first seen README.md:422 (2×)
- `doi.org/10.1007/3-540-47721-7_2` — first seen README.md:416 (2×)
- `doi.org/10.1007/3-540-68697-5_18` — first seen README.md:419 (2×)
- `doi.org/10.1007/978-3-642-13858-4_20` — first seen README.md:417 (2×)
- `doi.org/10.1109/c-m.1977.217750` — first seen README.md:418 (3×)
- `doi.org/10.1137/0217022` — first seen README.md:421 (2×)
- `doi.org/10.1145/2976749.2978423` — first seen README.md:420 (2×)
- `EUROCRYPT ’90` — first seen README.md:422 (2×)
- `NIST SP 800-131A Rev. 2` — first seen README.md:85 (1×)
- `NIST SP 800-17` — first seen README.md:82 (1×)
- `NIST SP 800-20` — first seen README.md:83 (1×)
- `NIST SP 800-67 Rev. 2` — first seen README.md:84 (2×)
- `RFC 4772` — first seen README.md:107 (1×)
- `SP 800-17` — first seen README.md:89 (6×)
- `SP 800-20` — first seen src/des/vectors.ts:24 (2×)
- `SP 800-38G` — first seen README.md:291 (2×)
- `SP 800-38G Rev. 1` — first seen README.md:300 (1×)
- `SP 800-67` — first seen e2e/gate.ts:993 (1×)
- `SP 800-67 Rev. 2` — first seen src/des/modes.ts:13 (3×)
- `SP 800-67r` — first seen src/des/vectors.ts:34 (1×)

**Stated limitations (page)**:

- _(scope-note, index.html)_ Not production cryptography. DES is broken and has been withdrawn since 2005; nothing here is constant-time, and the CBC in this page is unauthenticated. Every cipher operation on this page is real — no simulated math — and the two places where a result is arranged rather than found say so on screen, permanently.

**README — What Can Go Wrong**:

```text
The threats this lab is about, and the ones it deliberately does not model.

**Modelled, and demonstrated on the real cipher:**

- **Exhaustive key search.** 56 bits. Broken publicly in 1998; the
  complementation property takes one further bit off in a chosen-plaintext
  setting, which the lab measures rather than asserts.
- **Double encryption is not double security.** Meeting in the middle costs
  about 2^57 operations against a nominal 2^112, plus a table of 2^56 entries.
  Diffie and Hellman published this the year DES was issued.
- **Weak and semi-weak keys.** Four keys make E its own inverse; six pairs make
  one key decrypt the other. Both refused by default, both demonstrated by
  running the cipher rather than by describing them.
- **Parity that nobody checks.** Accepting a key with bad parity silently
  discards a transmission check the format exists to provide.
- **The 64-bit block-size birthday bound (Sweet32).** At 2^32 eight-byte blocks (32 GiB) under one key, the birthday model gives about
  a 39% chance of at least one repeat. Equal CBC ciphertext blocks imply
  `P_i XOR P_j = C_{i-1} XOR C_{j-1}`. This determines the XOR of the two
  plaintext blocks. Knowing either block determines the other. **This is the failure a longer key does not
  touch**, and it is why the lab exists.

**What the lab does NOT claim.** Not that 3DES was fine except for its block
size. It was not: two-key TDEA falls well below its nominal strength to known
tradeoffs, and NIST's deprecation cited key strength alongside the data limit.
The claim is narrower and it is about independence — tripling the key repaired
the key axis and left the block size exactly where it was.

**Deliberately not modelled:** differential and linear cryptanalysis (see
[Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/) and
[Matsui Line](https://systemslibrarian.github.io/crypto-lab-matsui-line/));
padding oracles and the other consequences of unauthenticated CBC; timing and
power side channels — nothing here is constant-time and no attempt is made to
pretend otherwise; and any attack requiring more than a browser tab's compute.

**Two results on this page are arranged rather than found, and both say so
permanently on screen:**

- The **full 64-bit collision** in the Sweet32 recovery is placed using the key,
  by solving `P_a = D_K(C_s) XOR C_{a-1}` for one attacker block. A real
  attacker cannot do that; they wait about 2^32 blocks for chance to place it.
  What is not arranged: the cipher, the CBC chaining, the collision itself
  (verified by comparing the two ciphertext blocks), and the arithmetic that
  recovers the cookie.
- The **reduced keyspaces** in the complementation race and the
  meet-in-the-middle attack fix most of the key bits publicly so the searches
  finish in a browser. The cipher is the full 16-round DES throughout, and
  every figure about the full-width attack is projected from the run you
  watched.

A **truncated** collision — the one the birthday measurement finds — is real but
reveals nothing, because the CBC identity needs the whole block to match. The
page says that where it shows the measurement.

---
```

**Claims tested** (e2e/claims.spec.ts, 52 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:115
    - :115 `toBe` expected `'95f8a5e5dd31d900'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:132
    - :132 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:133
    - :133 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:162
    - :162 `toHaveCount` expected `1` _(literal)_
- `structure` — e2e/claims.spec.ts:167
- `nothing marked [hidden] is actually painted` — e2e/claims.spec.ts:168
    - :187 `toEqual` expected `[]` _(expression)_
- `the hero states the withdrawal date the vectors panel states` — e2e/claims.spec.ts:190
    - :192 `expect` expected _no expected value_ _(none)_
    - :194 `expect` expected _no expected value_ _(none)_
    - :198 `expect` expected _no expected value_ _(none)_
- `One Round` — e2e/claims.spec.ts:204
- `the printed round values are a real DES round, re-derived independently` — e2e/claims.spec.ts:205
    - :215 `expect` expected _no expected value_ _(none)_
    - :216 `toBe` expected `printed` _(expression)_
- `L(i) really is R(i-1) — the swap, cross-checked between two rows` — e2e/claims.spec.ts:219
    - :222 `toBe` expected `rightIn` _(expression)_
- `R(i) really is L(i-1) XOR f, recomputed from the printed halves` — e2e/claims.spec.ts:225
    - :234 `toBe` expected `rightOut` _(expression)_
- `THE HEADLINE CLAIM: the round inverts under an F that provably does not` — e2e/claims.spec.ts:237
    - :240 `expect` expected _no expected value_ _(none)_
    - :245 `expect` expected _no expected value_ _(none)_
    - :246 `toBe` expected `1` _(literal)_
    - :250 `toContainText` expected `'Byte for byte identical'` _(literal)_
    - :251 `toContainText` expected `'never inverted'` _(literal)_
    - :257 `toBe` expected `wasInput` _(expression)_
- `the S-box census sums to the collapse figure the prose claims` — e2e/claims.spec.ts:260
    - :266 `toHaveLength` expected `8` _(literal)_
    - :267 `toBe` expected `true` _(expression)_
    - :268 `toBe` expected `65536` _(literal)_
    - :269 `expect` expected _no expected value_ _(none)_
- `the prose gives f the widths FIPS 46-3 gives it: 48 bits in to the boxes, 32 out` — e2e/claims.spec.ts:272
    - :276 `expect` expected _no expected value_ _(none)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :285 `expect` expected _no expected value_ _(none)_
    - :288 `toMatch` expected `/16 of every 32 bits/` _(regex)_
    - :289 `toMatch` expected `/half the information it is given/` _(regex)_
- `RETIREMENT: changing F retires a fresh undo result, and re-selecting it does not` — e2e/claims.spec.ts:293
    - :295 `toContainText` expected `'Byte for byte identical'` _(literal)_
    - :299 `toContainText` expected `'Byte for byte identical'` _(literal)_
    - :300 `toHaveCount` expected `0` _(literal)_
    - :304 `toContainText` expected `'Retired'` _(literal)_
    - :305 `toContainText` expected `'round function changed'` _(literal)_
    - :306 `toContainText` expected `'Byte for byte identical'` _(literal)_
- `FAILURE CODE PARITY_INVALID names the byte that is wrong` — e2e/claims.spec.ts:309
    - :313 `toHaveText` expected `'PARITY_INVALID'` _(literal)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :320 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
- `Same Circuit Both Ways` — e2e/claims.spec.ts:326
- `the printed ciphertext is re-derivable, and the decryption really inverts it` — e2e/claims.spec.ts:331
    - :339 `toBe` expected `await independently(page, 'encrypt', key, block)` _(expression)_
    - :340 `toBe` expected `block.toLowerCase()` _(expression)_
    - :342 `toBe` expected `block.toLowerCase()` _(expression)_
- `the two schedule columns really are one another reversed` — e2e/claims.spec.ts:345
    - :351 `toHaveLength` expected `16` _(literal)_
    - :360 `toEqual` expected `[...forward].reverse()` _(expression)_
    - :364 `toBe` expected `forward[i] === reverse[i] ? 'same' : 'differs'` _(expression)_
- `a weak key really is an involution, verified against the printed values` — e2e/claims.spec.ts:368
    - :371 `toContainText` expected `'E(E(P)) = P'` _(literal)_
    - :379 `toBe` expected `await independently(page, 'encrypt', key, plaintext)` _(expression)_
    - :380 `toBe` expected `await independently(page, 'encrypt', key, once)` _(expression)_
    - :381 `toBe` expected `plaintext` _(expression)_
    - :383 `toContainText` expected `'all sixteen subkeys are identical'` _(literal)_
    - :384 `expect` expected _no expected value_ _(none)_
- `an ordinary key is NOT an involution — the negative case renders too` — e2e/claims.spec.ts:387
    - :389 `toContainText` expected `'E(E(P)) is not P'` _(literal)_
    - :390 `expect` expected _no expected value_ _(none)_
- `FAILURE CODE WEAK_KEY names the key and the way out` — e2e/claims.spec.ts:393
    - :396 `toHaveText` expected `'WEAK_KEY'` _(literal)_
    - :398 `expect` expected _no expected value_ _(none)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :400 `expect` expected _no expected value_ _(none)_
- `FAILURE CODE SEMI_WEAK_KEY names the partner key that undoes it` — e2e/claims.spec.ts:403
    - :406 `toHaveText` expected `'SEMI_WEAK_KEY'` _(literal)_
    - :412 `expect` expected _no expected value_ _(none)_
    - :415 `toBe` expected `p` _(expression)_
- `the deliberately-broken mode is never the default` — e2e/claims.spec.ts:418
    - :419 `toBeChecked` expected _no expected value_ _(none)_
    - :423 `toHaveCount` expected `0` _(literal)_
    - :424 `toContainText` expected `'same list'` _(literal)_
- `Complementation` — e2e/claims.spec.ts:430
- `both sides of the identity are re-derivable, and the complements are real complements` — e2e/claims.spec.ts:435
    - :448 `toBe` expected `flip(key)` _(expression)_
    - :449 `toBe` expected `flip(plaintext)` _(expression)_
    - :453 `toBe` expected `flipped` _(expression)_
    - :456 `toBe` expected `await independently(page, 'encrypt', keyBar, plainBar)` _(expression)_
    - :457 `toBe` expected `flip(await independently(page, 'encrypt', key, plaintext))` _(expression)_
- `the halving is measured, not asserted: the counters agree with the ratio` — e2e/claims.spec.ts:460
    - :471 `toBeCloseTo` expected `1, 6` _(expression)_
    - :472 `toBeCloseTo` expected `2, 6` _(expression)_
    - :473 `toBe` expected `plainEnc` _(expression)_
    - :474 `toBe` expected `2 * plainKeys` _(expression)_
    - :477 `toBe` expected `'1.00'` _(literal)_
    - :478 `toBe` expected `'2.00'` _(literal)_
- `the trial-count prose points the same way the race does: cheaper, by one bit` — e2e/claims.spec.ts:481
    - :497 `toBe` expected `2` _(literal)_
    - :499 `toBeCloseTo` expected `measured, 6` _(expression)_
    - :501 `toBe` expected `55` _(literal)_
    - :502 `toBe` expected `54` _(literal)_
- `hidden in the complement half, the plain search sweeps everything and finds nothing` — e2e/claims.spec.ts:506
    - :511 `toContainText` expected `'missed it entirely'` _(literal)_
    - :513 `expect` expected _no expected value_ _(none)_
    - :516 `toBe` expected `1024` _(literal)_
    - :521 `expect` expected _no expected value_ _(none)_
    - :522 `expect` expected _no expected value_ _(none)_
- `RETIREMENT: changing the search width retires the race, re-selecting does not` — e2e/claims.spec.ts:525
    - :527 `toBeVisible` expected _no expected value_ _(none)_
    - :530 `toHaveCount` expected `0` _(literal)_
    - :533 `toContainText` expected `'search width changed'` _(literal)_
- `2DES meet-in-the-middle` — e2e/claims.spec.ts:539
- `the recovered pair really encrypts the known plaintext to the known ciphertext` — e2e/claims.spec.ts:540
    - :546 `toContainText` expected `'Both keys recovered', {` _(expression)_
    - :554 `toBe` expected `trueK1` _(expression)_
    - :555 `toBe` expected `trueK2` _(expression)_
    - :561 `toBe` expected `await independently(page, 'encrypt', k1, '0123456789abcdef')` _(expression)_
- `the work is the SUM of the halves, cross-checked against the printed setup` — e2e/claims.spec.ts:564
    - :572 `toBe` expected `2 ** 12` _(expression)_
    - :574 `toBe` expected `2 * perSide` _(expression)_
    - :575 `expect` expected _no expected value_ _(none)_
    - :576 `expect` expected _no expected value_ _(none)_
- `NEG-1: increasing key length does not repair a 64-bit block-size bound` — e2e/claims.spec.ts:582
- `the printed probability depends on the block size and on nothing else` — e2e/claims.spec.ts:597
    - :606 `toBeCloseTo` expected `expected, 1` _(expression)_
    - :607 `expect` expected _no expected value_ _(none)_
    - :608 `expect` expected _no expected value_ _(none)_
    - :612 `toMatch` expected `/e-\d+|0\.00/` _(regex)_
    - :613 `expect` expected _no expected value_ _(none)_
    - :614 `expect` expected _no expected value_ _(none)_
    - :619 `expect` expected _no expected value_ _(none)_
    - :620 `expect` expected _no expected value_ _(none)_
- `the prose in the page makes the same claim the arithmetic makes` — e2e/claims.spec.ts:623
    - :625 `expect` expected _no expected value_ _(none)_
    - :626 `expect` expected _no expected value_ _(none)_
    - :630 `expect` expected _no expected value_ _(none)_
    - :631 `expect` expected _no expected value_ _(none)_
- `moving the block size moves the bound; the key is not an input anywhere` — e2e/claims.spec.ts:634
    - :644 `expect` expected _no expected value_ _(none)_
    - :648 `expect` expected _no expected value_ _(none)_
- `Sweet32` — e2e/claims.spec.ts:654
- `the arranged collision is labelled as arranged, permanently` — e2e/claims.spec.ts:659
    - :661 `toContainText` expected `'ARRANGED COLLISION'` _(literal)_
    - :662 `toContainText` expected `'PLACED using the key'` _(literal)_
    - :665 `toContainText` expected `'ARRANGED COLLISION'` _(literal)_
    - :667 `toContainText` expected `'ARRANGED COLLISION'` _(literal)_
- `the recovery is the printed XOR of the printed values` — e2e/claims.spec.ts:670
    - :679 `expect` expected _no expected value_ _(none)_
    - :700 `toBe` expected `recovered` _(expression)_
    - :705 `toBe` expected `real` _(expression)_
    - :710 `toBe` expected `asText` _(expression)_
- `the same arithmetic on a non-colliding pair produces something else` — e2e/claims.spec.ts:713
    - :718 `toContainText` expected `'Garbage, as it should be'` _(literal)_
    - :723 `toBe` expected `cookie` _(expression)_
    - :724 `toBe` expected `realBlock` _(expression)_
    - :727 `toBe` expected `'0000000000000000'` _(literal)_
    - :728 `toMatch` expected `/^[0-9a-f]{16}$/` _(regex)_
- `FAILURE CODE BLOCK_SIZE_EXCEEDED names the limit and its source` — e2e/claims.spec.ts:731
    - :733 `toHaveText` expected `'BLOCK_SIZE_EXCEEDED'` _(literal)_
    - :735 `expect` expected _no expected value_ _(none)_
    - :737 `expect` expected _no expected value_ _(none)_
    - :738 `expect` expected _no expected value_ _(none)_
    - :743 `expect` expected _no expected value_ _(none)_
- `the limit boundary is exact: 2^20 permitted, 2^21 refused` — e2e/claims.spec.ts:746
    - :748 `toContainText` expected `'Permitted'` _(literal)_
    - :749 `toHaveCount` expected `0` _(literal)_
    - :751 `toHaveText` expected `'BLOCK_SIZE_EXCEEDED'` _(literal)_
- `RETIREMENT: a new session retires the recovery it no longer describes` — e2e/claims.spec.ts:754
    - :756 `toContainText` expected `'The cookie is out'` _(literal)_
    - :758 `toContainText` expected `'new session under a new key'` _(literal)_
    - :759 `toContainText` expected `'The cookie is out'` _(literal)_
- `CAVP vectors` — e2e/claims.spec.ts:765
- `the summary count equals the rows it counts` — e2e/claims.spec.ts:766
    - :770 `toBe` expected `total` _(expression)_
    - :778 `toHaveLength` expected `6` _(literal)_
    - :779 `toBe` expected `passed` _(expression)_
    - :780 `toBe` expected `total` _(expression)_
    - :784 `expect` expected _no expected value_ _(none)_
    - :785 `expect` expected _no expected value_ _(none)_
- `an expanded family is re-derivable with the independent DES` — e2e/claims.spec.ts:788
    - :793 `toHaveLength` expected `19` _(literal)_
    - :797 `toBe` expected `ciphertext` _(expression)_
    - :798 `toBe` expected `plaintext` _(expression)_
- `every hex run the page prints for these vectors is 16 digits` — e2e/claims.spec.ts:802
    - :806 `toHaveLength` expected `19 * 3` _(expression)_
    - :812 `toContainText` expected `'Complete:'` _(literal)_
- `rounds matrix raw counts probabilities advantages and alarm semantics agree` — e2e/claims.spec.ts:814
    - :816 `toHaveCount` expected `12` _(literal)_
    - :821 `toBe` expected `20` _(literal)_
    - :822 `toMatch` expected `/^Feistel:/` _(regex)_
    - :823 `toBeCloseTo` expected `f.p-pi.p,6` _(expression)_
    - :825 `toBe` expected `20` _(literal)_
    - :826 `toHaveClass` expected `new RegExp(Math.abs(advantage)>.05?'verdict-alarm':'verdict-info')` _(expression)_
    - :827 `toContainText` expected `Math.abs(advantage)>.05?'✕ measured difference exceeds 0.05':'– measured difference within ±0.05'` _(expression)_
    - :828 `toContainText` expected `'Each world: ${e} encryptions, ${dec} inverse queries.'` _(expression)_
    - :830 `toContainText` expected `'no final swap'` _(literal)_
- `rounds DES D3 transcript independently recomputes all forward inverse queries and bytes` — e2e/claims.spec.ts:833
    - :837 `toBe` expected `Number(rounds)` _(expression)_
    - :849 `toBe` expected `'00000000'` _(literal)_
    - :850 `toBe` expected `true` _(expression)_
    - :851 `toHaveClass` expected `new RegExp(hit?'verdict-alarm':'verdict-info')` _(expression)_
    - :852 `toHaveCount` expected `4` _(literal)_
    - :855 `toEqual` expected `[a,b,a===b?'equal':'different']` _(expression)_
    - :857 `toContainText` expected `'Queries actually made: 2 encryptions, 1 decryption.'` _(literal)_
- `rounds negative fixture has only neutral D1-D3 results then actual swap distinguishes` — e2e/claims.spec.ts:861
    - :862 `toContainText` expected `'Complete:'` _(literal)_
    - :863 `toHaveCount` expected `3` _(literal)_
    - :864 `toContainText` expected `'NO ADVANTAGE ON D1–D3 — AND NOT A PRP'` _(literal)_
    - :865 `toHaveAttribute` expected `'data-adv','0'` _(expression)_
    - :866 `toBeVisible` expected _no expected value_ _(none)_
    - :867 `toContainText` expected `'Complete:'` _(literal)_
    - :868 `toHaveText` expected `'Feistel: 20/20 = 1.000000'` _(literal)_
    - :869 `toHaveText` expected `'Feistel: 0/20 = 0.000000'` _(literal)_
- `rounds retirement no-op failure bounds cancellation and missing entropy stay honest` — e2e/claims.spec.ts:872
    - :874 `toBe` expected `before` _(expression)_
    - :875 `toContainText` expected `'stale'` _(literal)_
    - :876 `toContainText` expected `'whole number from 10 to 5,000'` _(literal)_
    - :877 `toContainText` expected `'Measuring'` _(literal)_
    - :878 `toContainText` expected `'Cancelled on leaving'` _(literal)_
    - :879 `toContainText` expected `'Entropy unavailable'` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (6002 bytes)
- `mutation-evidence.json` (9223 bytes)
- `scripts/check-challenge-mutations.mjs` (9844 bytes)
- `scripts/check-rounds-mutations.mjs` (5201 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 30312 bytes):

```markdown
Real DES, stepped round by round, in the browser. Double DES falling to a
meet-in-the-middle attack. A 64-bit block colliding at the birthday bound and
leaking a session cookie out of CBC.

**No key length repairs a block size.**

The final **Challenge** lets students write `recover(oracle) -> tuple[int, int]`
in Python: a meet-in-the-middle attack that finds both keys of double DES on
256 candidate keys per side, with at most 520 DES queries, and the page measures
how often it works. A dependency-free take-home kit plays the same game.

**Live demo:** <https://systemslibrarian.github.io/crypto-lab-feistel-forge/>

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-feistel-forge/blob/HEAD/README.md

---

## Rekey Relay

- **slug**: `crypto-lab-rekey-relay`
- **repo**: https://github.com/systemslibrarian/crypto-lab-rekey-relay
- **live**: https://systemslibrarian.github.io/crypto-lab-rekey-relay/
- **commit_sha**: `e43b7eae473a0c486df56f9b7f1bc5b8abebfc11` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #5ec2ff
- **MISSING FIELDS**: verification

**Name (H1)**: Rekey Relay  — _read from src/main.ts_

**Subtitle**: Proxy Re-Encryption · BBS98, EUROCRYPT 1998 · AFGH, NDSS 2005  — _read from src/main.ts_

**Description**: Follow a relay that uses a delegation key to change who can open a ciphertext. Compare which encrypted fields change and how the two schemes differ if the relay and recipient collude.  — _read from src/main.ts_

**Why it matters**: Sharing encrypted files gives the relay a specific job. The construction determines what the relay learns on its own and what can happen if the relay and the recipient pool what they know.  — _read from src/main.ts_

**Card copy**: A relay uses a delegation key to change who can open a ciphertext. Compare which encrypted fields change and how BBS98 and AFGH differ if the relay and recipient collude.

**Chips**: BBS98 · AFGH · BLS12-381 · Re-Encryption Key

**Implements**: AES `src/crypto/kem.ts:76`, AES-GCM `src/crypto/kem.ts:76`, BLS12-381 `src/crypto/group.ts:1`, HKDF `src/ui/vectors.ts:185`, Pairing `src/crypto/group.ts:41`, SHA-256 `src/crypto/kem.ts:46`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: ElGamal `src/crypto/bbs98.ts:17`

**References**: Boneh-Franklin IBE, Diffie-Hellman, EC point arithmetic, ElGamal, Schnorr

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-642-00862-7_19` — first seen README.md:247 (2×)
- `10.1007/BFb0054122` — first seen README.md:244 (2×)
- `10.1093/comjnl/bxy096` — first seen README.md:246 (2×)
- `10.1145/1127345.1127346` — first seen README.md:245 (2×)
- `10.1145/1315245.1315269` — first seen README.md:248 (2×)
- `10.1145/3197507.3197514` — first seen README.md:249 (2×)
- `10.17487/RFC5869` — first seen README.md:250 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:251 (2×)
- `doi.org/10.1007/978-3-642-00862-7_19` — first seen README.md:247 (2×)
- `doi.org/10.1007/BFb0054122` — first seen README.md:244 (3×)
- `doi.org/10.1093/comjnl/bxy096` — first seen README.md:128 (3×)
- `doi.org/10.1145/1127345.1127346` — first seen README.md:245 (3×)
- `doi.org/10.1145/1315245.1315269` — first seen README.md:248 (2×)
- `doi.org/10.1145/3197507.3197514` — first seen README.md:249 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:250 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:251 (2×)
- `draft-irtf-cfrg-pairing-friendly-curves-11` — first seen README.md:191 (1×)
- `draft-irtf-cfrg-pairing-friendly-curves-16` — first seen README.md:26 (1×)
- `ePrint 2005/028` — first seen README.md:28 (4×)
- `eprint.iacr.org/2005/028` — first seen README.md:124 (1×)
- `EUROCRYPT 1998` — first seen README.md:15 (6×)
- `NIST SP 800-38D` — first seen README.md:251 (2×)
- `RFC 5869` — first seen README.md:191 (4×)
- `RFC 9180` — first seen src/ui/relay.ts:519 (1×)

**README — What Can Go Wrong**:

```text
**Collusion, under BBS98 — total.** `rk = b·a⁻¹` is a scalar and the group order is public, so the delegatee divides his own key into it and gets `a`. Not a weakness in an assumption, not a cryptanalytic attack — one modular division. AFGH put it plainly: *"if the proxy and Bob collude, they can recover her secret key as (a/b)·b = a!"* BBS98's own deployment model makes it worse, because that paper intends proxy keys to be **published** — under Blaze, Bleumer and Strauss's model Bob needs no collusion at all, only the public key and his own.

*(On which way round `rk` points: this lab builds it as `b·a⁻¹`, following the EUROCRYPT paper — "the proxy key π_{A→B} is a⁻¹b and the proxy function is simply c2^π". AFGH's related-work paragraph, quoted above, writes the same fact loosely as the reciprocal. Both orientations appear in the literature and only one works for encryption; the reciprocal is the correct one for the identification and signature cryptosystems in that same EUROCRYPT paper, where the delegatee's secret must be required rather than removed. The Vectors tab pins the encryption orientation with small scalars.)*

**Collusion, under AFGH — bounded, not eliminated.** The colluders compute `rk^(1/b2) = [a1]g2`, the paper's *weak* secret. It opens every level-2 ciphertext under Alice's key, forever, offline, with no proxy involved, and it is a 96-byte value they can hand to anyone. What it does **not** give them is the scalar `a1` (that is a discrete logarithm in G2), any level-1 ciphertext addressed to Alice, or the ability to forge a fresh re-encryption key to a third party (that is CDH). AFGH's comparison table scores collusion-safety "Yes\*", footnoted *"indicates master secret key only"* — this demo does not round that up. The practical significance of master-secret security: if Alice uses the same key pair for Schnorr or ElGamal signatures, which are proofs of knowledge of the discrete log, she can delegate decryption without delegating signing. Under BBS98 she loses both at once.

**No revocation of an issued capability, in either construction here.** A cooperating proxy can stop using a deleted delegation key. A copy already held outside that proxy can still apply to eligible ciphertexts under the old key. Rotating Alice’s key changes the key for future ciphertexts. Moving stored data to the new key requires a separate re-encryption step, and previously copied ciphertexts remain subject to their old delegation.

*Scope that claim carefully.* It is about the two constructions on this page, not about proxy re-encryption as a field, and it is refutable if stated flatly:

- **Cryptographic, forward-only.** AFGH's own §3.2 temporary unidirectional scheme ([ePrint 2005/028](https://eprint.iacr.org/2005/028), "Temporary Unidirectional Proxy Re-encryption"). A trusted server broadcasts a fresh random `h_i` each period and every `rk` is pinned to it, so advancing the period invalidates all outstanding delegations at once — *"a single global change can invalidate all previous delegations without any user needing to change their public key."* The costs are a trusted beacon, an interactive rekeygen, and the fact that a stale key still re-encrypts anything encrypted **during** its period. Also Liu, Wang and Wu, *"Time-based proxy re-encryption scheme for secure data sharing in a cloud environment"*, Information Sciences 258:355–370, 2014.
- **Scope narrowing, frequently miscited as revocation.** Weng, Deng, Ding, Chu and Lai, *"Conditional proxy re-encryption secure against chosen-ciphertext attack"*, ASIACCS 2009; Tang, *"Type-Based Proxy Re-encryption and Its Construction"*, INDOCRYPT 2008; Liang, Cao, Lin and Shao, *"Attribute based proxy re-encryption with delegating capabilities"*, ASIACCS 2009. These bind a delegation to a keyword, a type or an attribute policy. None of them revokes anything: once the condition is fixed and the key is out, the proxy re-encrypts every matching ciphertext forever.
- **The underlying limit
```

**Claims tested** (e2e/claims.spec.ts, 45 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:57
    - :57 `toBeVisible` expected _no expected value_ _(none)_
- `exhibit tabs use manual keyboard activation and one tab stop at ${width}px` — e2e/claims.spec.ts:61
    - :68 `expect` expected _no expected value_ _(none)_
    - :69 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :70 `toHaveCount` expected `1` _(literal)_
    - :72 `toHaveAttribute` expected `'id', 'panel-relay'` _(expression)_
    - :73 `expect` expected _no expected value_ _(none)_
    - :75 `expect` expected _no expected value_ _(none)_
    - :77 `expect` expected _no expected value_ _(none)_
    - :80 `expect` expected _no expected value_ _(none)_
    - :84 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :85 `toContainText` expected `'creates one new ciphertext under a fresh key pair'` _(literal)_
    - :86 `toBeDisabled` expected _no expected value_ _(none)_
    - :89 `toEqual` expected `[]` _(expression)_
    - :104 `toHaveAttribute` expected `'aria-pressed', 'true'` _(expression)_
- `BBS98 collusion: b ÷ rk really is a, re-derived with a hand-rolled inverse` — e2e/claims.spec.ts:109
    - :119 `toBeVisible` expected _no expected value_ _(none)_
    - :128 `toBe` expected `actualHex` _(expression)_
    - :133 `toBe` expected `recoveredHex` _(expression)_
    - :139 `toBe` expected `bHex` _(expression)_
    - :145 `toBe` expected `publishedPk` _(expression)_
    - :147 `toBe` expected `publishedPk` _(expression)_
    - :149 `toContainText` expected _no expected value_ _(none)_
- `AFGH collusion: the weak key is [a1]g2, re-derived from the page’s own rk and b2` — e2e/claims.spec.ts:154
    - :165 `toBeVisible` expected _no expected value_ _(none)_
    - :171 `toBe` expected `recomputedHex` _(expression)_
    - :179 `toBe` expected _no expected value_ _(none)_
    - :189 `toBe` expected `true` _(expression)_
    - :194 `toBe` expected `false` _(expression)_
    - :198 `toContainText` expected `'COLLUSION_KEY_RECOVERED'` _(literal)_
    - :199 `toContainText` expected _no expected value_ _(none)_
- `AFGH: the page does not overstate the fix — it shows the residue working` — e2e/claims.spec.ts:204
    - :216 `toContainText` expected `'Opened'` _(literal)_
    - :217 `toContainText` expected `'nothing usable'` _(literal)_
    - :223 `toHaveCount` expected `3` _(literal)_
    - :225 `toHaveText` expected `'rejected'` _(literal)_
    - :227 `toContainText` expected _no expected value_ _(none)_
- `the plaintext never appears in anything the page printed — with a positive control` — e2e/claims.spec.ts:234
    - :240 `toContainText` expected _no expected value_ _(none)_
    - :252 `toContainText` expected `'Byte-for-byte identical'` _(literal)_
    - :260 `expect` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :267 `expect` expected _no expected value_ _(none)_
    - :268 `expect` expected _no expected value_ _(none)_
    - :271 `toContainText` expected `'message-byte occurrences: 0'` _(literal)_
    - :272 `toContainText` expected `'cannot establish secrecy'` _(literal)_
- `the message half is byte-identical across the hop, and the label is not decorative` — e2e/claims.spec.ts:275
    - :290 `toBe` expected `before` _(expression)_
    - :291 `toBe` expected `keyBefore` _(expression)_
    - :297 `toHaveText` expected `'BYTE-IDENTICAL'` _(literal)_
    - :301 `toHaveText` expected `'CHANGED'` _(literal)_
- `the delegation graph scopes what matching bytes establish` — e2e/claims.spec.ts:304
    - :309 `toContainText` expected `'A match identifies an unchanged field.'` _(literal)_
    - :310 `toContainText` expected `'Matching bytes alone cannot establish whether the relay learned the plaintext'` _(literal)_
    - :311 `toContainText` expected `'when several records share those bytes'` _(literal)_
    - :312 `toContainText` expected `'No delegations installed yet.'` _(literal)_
    - :314 `toEqual` expected `[]` _(expression)_
- `AFGH: the key half changes GROUP, and the page says so only when it does` — e2e/claims.spec.ts:317
    - :325 `toBe` expected `96` _(literal)_
    - :328 `toContainText` expected `'key half moved from'` _(literal)_
    - :329 `toContainText` expected `'GT encoding'` _(literal)_
    - :336 `toBe` expected `1152` _(literal)_
    - :340 `toContainText` expected `'key half moved from the 48-byte G1 encoding to the 576-byte GT encoding'` _(literal)_
    - :343 `toContainText` expected `'cannot be relayed again'` _(literal)_
    - :344 `toContainText` expected `'one-way'` _(literal)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :365 `expect` expected _no expected value_ _(none)_
    - :366 `toHaveText` expected `'REFUSED'` _(literal)_
- `MALFORMED_RK names the structural reason and current installation state in ${scheme}` — e2e/claims.spec.ts:370
    - :381 `toHaveCount` expected `0` _(literal)_
    - :382 `toContainText` expected `'No valid key for this delegation is installed yet'` _(literal)_
    - :383 `toContainText` expected `'Refused before ciphertext transformation'` _(literal)_
    - :384 `toContainText` expected `scheme === 'BBS98' ? 'not a unit mod r' : /identity/i` _(expression)_
    - :385 `toContainText` expected `'key half to the group identity'` _(literal)_
    - :386 `toContainText` expected `'other fields could still differ'` _(literal)_
    - :388 `toBe` expected `'MALFORMED_RK'` _(literal)_
    - :390 `toBeDisabled` expected _no expected value_ _(none)_
    - :393 `toHaveCount` expected `1` _(literal)_
    - :395 `toContainText` expected `'The previously installed key remains in place'` _(literal)_
    - :396 `toHaveCount` expected `1` _(literal)_
    - :399 `toEqual` expected `[]` _(expression)_
    - :402 `toContainText` expected `'Byte-for-byte identical'` _(literal)_
- `RK_MISMATCH names both endpoints, and the names match the delegation graph` — e2e/claims.spec.ts:406
    - :415 `toBe` expected `'RK_MISMATCH'` _(literal)_
    - :416 `toContainText` expected `'refused before transformation'` _(literal)_
    - :422 `expect` expected _no expected value_ _(none)_
    - :424 `toBe` expected `reencryptsFrom` _(expression)_
    - :427 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
- `ALREADY_REENCRYPTED names the group, and the byte sizes on the Relay tab agree` — e2e/claims.spec.ts:431
    - :439 `toContainText` expected `'The random exponent k still contributes to both fields'` _(literal)_
    - :440 `toContainText` expected `'a second call to this ReEncrypt', { ignoreCase: true }` _(expression)_
    - :444 `toBe` expected `'ALREADY_REENCRYPTED'` _(literal)_
    - :445 `toContainText` expected `'already in GT'` _(literal)_
    - :446 `toContainText` expected `'This ReEncrypt operation requires alpha in G1'` _(literal)_
    - :449 `toEqual` expected `[]` _(expression)_
    - :461 `toBe` expected `48` _(literal)_
    - :462 `toBe` expected `576` _(literal)_
- `WRONG_LEVEL fires in both directions and names the groups` — e2e/claims.spec.ts:465
    - :471 `toHaveCount` expected `2` _(literal)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :475 `toBe` expected `'WRONG_LEVEL'` _(literal)_
    - :477 `toContainText` expected `'not even in the same group'` _(literal)_
    - :481 `expect` expected _no expected value_ _(none)_
    - :482 `expect` expected _no expected value_ _(none)_
- `every failure code the source defines is reachable from the page` — e2e/claims.spec.ts:485
    - :511 `toEqual` expected `[...FAILURE_CODES].sort()` _(expression)_
- `BBS98 has no level structure, and the page says which scheme owns the code` — e2e/claims.spec.ts:514
    - :520 `toContainText` expected _no expected value_ _(none)_
    - :523 `toContainText` expected `'WRONG_LEVEL is an AFGH failure code'` _(literal)_
- `the One Hop chain verdict agrees with the rows it is counting` — e2e/claims.spec.ts:528
    - :534 `toHaveCount` expected `3` _(literal)_
    - :535 `toHaveCount` expected `1` _(literal)_
    - :536 `toContainText` expected `'stopped at Bob → Carol'` _(literal)_
    - :541 `toHaveCount` expected `4` _(literal)_
    - :542 `toHaveCount` expected `0` _(literal)_
    - :543 `toContainText` expected `'Three transforms'` _(literal)_
- `an ordinary One Hop run needs matching readback to earn its verdict` — e2e/claims.spec.ts:546
    - :553 `toContainText` expected `'stopped at Bob → Carol'` _(literal)_
    - :563 `toHaveCount` expected `3` _(literal)_
    - :564 `toContainText` expected `'Readback did not match'` _(literal)_
    - :565 `toHaveCount` expected `0` _(literal)_
    - :568 `toEqual` expected `[]` _(expression)_
- `a pending One Hop chain cannot repopulate the journal after new keys` — e2e/claims.spec.ts:571
    - :597 `toContainText` expected `'0 journal entries'` _(literal)_
    - :604 `toContainText` expected `'0 journal entries'` _(literal)_
    - :605 `toHaveCount` expected `0` _(literal)_
    - :608 `toHaveCount` expected `4` _(literal)_
    - :609 `toContainText` expected `'9 journal entries'` _(literal)_
- `the BBS98 composed key equals a genuine one, checked by re-deriving it` — e2e/claims.spec.ts:612
    - :617 `toHaveLength` expected `2` _(literal)_
    - :619 `toBe` expected `genuine` _(expression)_
    - :620 `toContainText` expected `'Identical'` _(literal)_
- `BBS98: the graph table agrees with the alarm that counts it` — e2e/claims.spec.ts:645
    - :653 `toBe` expected `2` _(literal)_
    - :654 `toBe` expected `3` _(literal)_
    - :655 `toBe` expected `1` _(literal)_
    - :657 `toBe` expected `issued` _(expression)_
    - :658 `toContainText` expected _no expected value_ _(none)_
    - :661 `toContainText` expected `'Alice→Carol'` _(literal)_
- `AFGH: the same two-step path is attempted and fails` — e2e/claims.spec.ts:664
    - :673 `toBe` expected `2` _(literal)_
    - :674 `toBe` expected `3` _(literal)_
    - :675 `toBe` expected `0` _(literal)_
    - :676 `toContainText` expected `'not composable'` _(literal)_
    - :677 `toContainText` expected `'CDH in G2'` _(literal)_
    - :678 `toContainText` expected _no expected value_ _(none)_
    - :681 `toContainText` expected _no expected value_ _(none)_
- `an interrupted key refresh preserves the honest relay and announces retry` — e2e/claims.spec.ts:686
    - :699 `toBeVisible` expected _no expected value_ _(none)_
    - :716 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :717 `toContainText` expected `'The previous keys, delegations and results remain active.'` _(literal)_
    - :718 `expect` expected _no expected value_ _(none)_
    - :719 `toHaveCount` expected `3` _(literal)_
    - :721 `toBeVisible` expected _no expected value_ _(none)_
    - :724 `toContainText` expected `'New keys generated'` _(literal)_
    - :725 `toHaveCount` expected `0` _(literal)_
    - :726 `toBeDisabled` expected _no expected value_ _(none)_
    - :729 `toEqual` expected `[]` _(expression)_
- `the proxy journal entry and recorded byte counts match the ordinary relay` — e2e/claims.spec.ts:732
    - :751 `toHaveCount` expected `3` _(literal)_
    - :752 `toContainText` expected `'3 journal entries'` _(literal)_
    - :754 `toContainText` expected `'${expected} recorded field bytes'` _(expression)_
    - :757 `toBe` expected `expected` _(expression)_
    - :759 `toBe` expected `true` _(expression)_
    - :761 `toContainText` expected `'Long hex values show a prefix.'` _(literal)_
    - :763 `toContainText` expected `'The same bytes count again'` _(literal)_
    - :764 `expect` expected _no expected value_ _(none)_
    - :766 `toBeEnabled` expected _no expected value_ _(none)_
    - :768 `toBeDisabled` expected _no expected value_ _(none)_
    - :769 `toHaveCount` expected `3` _(literal)_
    - :770 `toContainText` expected `'${expected} recorded field bytes'` _(expression)_
    - :771 `expect` expected _no expected value_ _(none)_
    - :773 `toHaveCount` expected `0` _(literal)_
    - :774 `toContainText` expected `'0 recorded field bytes'` _(literal)_
    - :775 `toContainText` expected `'Search pending'` _(literal)_
    - :782 `toEqual` expected `[]` _(expression)_
- `the proxy search follows the current input and waits for journal evidence` — e2e/claims.spec.ts:785
    - :791 `toContainText` expected `'Search pending'` _(literal)_
    - :792 `toContainText` expected `'message-byte occurrences: 0'` _(literal)_
    - :797 `toContainText` expected `'3 journal entries'` _(literal)_
    - :798 `toContainText` expected `'message-byte occurrences: 0'` _(literal)_
    - :801 `toContainText` expected `'Search skipped'` _(literal)_
    - :802 `toContainText` expected `'message-byte occurrences: 0'` _(literal)_
    - :803 `toContainText` expected `'3 journal entries'` _(literal)_
    - :806 `toContainText` expected `'message-byte occurrences: 0'` _(literal)_
    - :807 `toContainText` expected `'3 journal entries'` _(literal)_
    - :808 `toBeDisabled` expected _no expected value_ _(none)_
- `the vectors summary count matches the rows it is counting` — e2e/claims.spec.ts:811
    - :814 `toBeVisible` expected _no expected value_ _(none)_
    - :820 `toHaveLength` expected `3` _(literal)_
    - :822 `expect` expected _no expected value_ _(none)_
    - :823 `expect` expected _no expected value_ _(none)_
    - :824 `expect` expected _no expected value_ _(none)_
    - :828 `toBe` expected `totalClaimed` _(expression)_
    - :829 `toBe` expected `totalPassing` _(expression)_
    - :830 `toBe` expected `0` _(literal)_
    - :831 `toBe` expected `totalClaimed` _(expression)_
    - :832 `toContainText` expected `'They do not run the relay wrapper itself'` _(literal)_
    - :833 `toContainText` expected `'matched their expected results'` _(literal)_
    - :836 `toBeVisible` expected _no expected value_ _(none)_
    - :839 `toEqual` expected `[]` _(expression)_
- `the exact-order self-check explains why the identity must fail` — e2e/claims.spec.ts:842
    - :858 `toHaveAttribute` expected `'data-transcription-pending', 'true'` _(expression)_
    - :861 `toHaveClass` expected `/kat-pass/` _(regex)_
    - :862 `toContainText` expected `'The identity has order one. Since r is prime'` _(literal)_
    - :863 `toHaveCount` expected `0` _(literal)_
    - :866 `toEqual` expected `[]` _(expression)_
- `editing an unrun relay draft does not announce retired evidence` — e2e/claims.spec.ts:871
    - :881 `toContainText` expected `'Nothing has been encrypted yet'` _(literal)_
    - :882 `expect` expected _no expected value_ _(none)_
    - :883 `toBeDisabled` expected _no expected value_ _(none)_
    - :885 `toContainText` expected `'Encrypted to Alice'` _(literal)_
    - :889 `toContainText` expected `'the previous ciphertext and every result below it were RETIRED'` _(literal)_
    - :890 `expect` expected _no expected value_ _(none)_
    - :894 `toContainText` expected `'Nothing has been encrypted yet'` _(literal)_
    - :895 `expect` expected _no expected value_ _(none)_
    - :898 `toEqual` expected `[]` _(expression)_
- `editing the message retires the verdict AND says it was retired` — e2e/claims.spec.ts:901
    - :906 `toBeVisible` expected _no expected value_ _(none)_
    - :909 `toHaveCount` expected `0` _(literal)_
    - :910 `toHaveCount` expected `0` _(literal)_
    - :911 `toContainText` expected `'RETIRED'` _(literal)_
    - :912 `toBeDisabled` expected _no expected value_ _(none)_
- `late WebCrypto completions cannot restore evidence retired by edit or reset` — e2e/claims.spec.ts:915
    - :934 `toContainText` expected `'pending encryption was RETIRED before a result was shown'` _(literal)_
    - :935 `toHaveCount` expected `0` _(literal)_
    - :936 `toBeDisabled` expected _no expected value_ _(none)_
    - :956 `toContainText` expected `'Nothing has been encrypted yet'` _(literal)_
    - :957 `toHaveCount` expected `0` _(literal)_
    - :958 `toBeDisabled` expected _no expected value_ _(none)_
- `NO-OP GUARD: re-entering the same message does not retire a fresh verdict` — e2e/claims.spec.ts:961
    - :967 `toBeVisible` expected _no expected value_ _(none)_
    - :972 `toBeVisible` expected _no expected value_ _(none)_
    - :973 `toContainText` expected `'RETIRED'` _(literal)_
    - :974 `toBeEnabled` expected _no expected value_ _(none)_
- `NO-OP GUARD: re-clicking the active scheme does not discard the panel` — e2e/claims.spec.ts:977
    - :981 `toBeVisible` expected _no expected value_ _(none)_
    - :984 `toBeVisible` expected _no expected value_ _(none)_
    - :989 `toHaveCount` expected `0` _(literal)_
    - :990 `toContainText` expected `'AFGH'` _(literal)_
- `[hidden] tabpanels are really hidden — no CSS rule outranks the UA rule` — e2e/claims.spec.ts:995
    - :1008 `toEqual` expected `[]` _(expression)_
    - :1012 `expect` expected _no expected value_ _(none)_
- `the page states what it is not, in-page` — e2e/claims.spec.ts:1018
    - :1022 `toContainText` expected `'Not production cryptography'` _(literal)_
    - :1023 `toContainText` expected `'teaching demo'` _(literal)_
    - :1024 `toContainText` expected `'Do not use this code to protect anything'` _(literal)_
    - :1028 `toHaveCount` expected `1` _(literal)_
    - :1029 `toHaveAttribute` expected `'open', ''` _(expression)_
- `the negative claim about revocation is scoped, and names alternatives` — e2e/claims.spec.ts:1032
    - :1036 `toContainText` expected `'not about proxy re-encryption in general'` _(literal)_
    - :1042 `toContainText` expected `'ePrint 2005/028 section 3.2'` _(literal)_
    - :1043 `toContainText` expected `'section 3.6'` _(literal)_
    - :1044 `toContainText` expected `'Weng'` _(literal)_
    - :1045 `toContainText` expected `'Tang'` _(literal)_
    - :1046 `toContainText` expected `'Liu, Wang and Wu'` _(literal)_
    - :1047 `toContainText` expected `'None of these three revokes anything'` _(literal)_
- `revocation demonstrably fails, then rotation demonstrably works` — e2e/claims.spec.ts:1050
    - :1057 `toHaveCount` expected `5` _(literal)_
    - :1058 `toContainText` expected `'the proxy now refuses'` _(literal)_
    - :1059 `toContainText` expected `'the colluders read it anyway'` _(literal)_
    - :1060 `toContainText` expected _no expected value_ _(none)_
    - :1067 `toBe` expected _no expected value_ _(none)_
    - :1072 `toContainText` expected _no expected value_ _(none)_
- `exactly one h1, and the head metadata matches the lab` — e2e/claims.spec.ts:1079
    - :1081 `toHaveCount` expected `1` _(literal)_
    - :1082 `toHaveText` expected `'Rekey Relay'` _(literal)_
    - :1083 `toHaveTitle` expected `'Rekey Relay — crypto-lab'` _(literal)_
    - :1085 `expect` expected _no expected value_ _(none)_
    - :1086 `expect` expected _no expected value_ _(none)_
    - :1087 `expect` expected _no expected value_ _(none)_
    - :1088 `toHaveCount` expected `1` _(literal)_
    - :1090 `toHaveCount` expected `1` _(literal)_
    - :1091 `toHaveText` expected _no expected value_ _(none)_
- `both ordinary relays preserve the entered UTF-8 bytes` — e2e/claims.spec.ts:1096
    - :1106 `toContainText` expected `'c1 = M + [k]g'` _(literal)_
    - :1107 `toContainText` expected `'[a·k]g'` _(literal)_
    - :1108 `toContainText` expected `'[x]g means scalar multiplication'` _(literal)_
    - :1112 `toMatch` expected `/^[a-f0-9]{24}$/i` _(regex)_
    - :1113 `toBe` expected `Buffer.byteLength(message, 'utf8') + 16` _(expression)_
    - :1116 `toContainText` expected _no expected value_ _(none)_
    - :1119 `toContainText` expected `'weaker decryption capability'` _(literal)_
    - :1124 `toMatch` expected `/^[0-7][a-f0-9]{63}$/i` _(regex)_
    - :1125 `expect` expected _no expected value_ _(none)_
    - :1126 `expect` expected _no expected value_ _(none)_
    - :1127 `toContainText` expected `'255-bit subgroup order'` _(literal)_
    - :1128 `toContainText` expected `'The printed scalar delegates from Alice to Bob.'` _(literal)_
    - :1129 `toContainText` expected `'The reverse direction uses its modular inverse'` _(literal)_
    - :1132 `toHaveText` expected `nonce` _(expression)_
    - :1133 `toHaveText` expected `ciphertext` _(expression)_
    - :1134 `toContainText` expected `'BYTE-IDENTICAL'` _(literal)_
    - :1135 `toContainText` expected `'match the input byte for byte'` _(literal)_
    - :1137 `toContainText` expected `'[b·k]g'` _(literal)_
    - :1140 `toContainText` expected `'The relay accepts level-2 inputs from the source groups'` _(literal)_
    - :1141 `toContainText` expected `'so this level-1 ciphertext cannot be relayed again'` _(literal)_
    - :1145 `toContainText` expected `'Bob subtracts that point from c1 to recover M.'` _(literal)_
    - :1148 `toHaveCount` expected `2` _(literal)_
    - :1150 `toBe` expected `message` _(expression)_
    - :1151 `toBe` expected `message` _(expression)_
    - :1154 `toContainText` expected _no expected value_ _(none)_
    - :1160 `toEqual` expected `[]` _(expression)_
- `ordinary relay scopes its hybrid wrapper to the exhibit` — e2e/claims.spec.ts:1163
    - :1169 `toContainText` expected `'Your text is a byte string'` _(literal)_
    - :1170 `toContainText` expected `'This wrapper is specific to the exhibit'` _(literal)_
    - :1171 `toContainText` expected `'HPKE, specified in RFC 9180'` _(literal)_
    - :1172 `toContainText` expected `'private key to recover the secret group element M'` _(literal)_
    - :1173 `toContainText` expected `'HKDF takes the encoding of M as input'` _(literal)_
    - :1174 `toContainText` expected `'The unchanged public component alone cannot supply the AES key'` _(literal)_
    - :1178 `toContainText` expected `'can assign its two source-group roles in either order'` _(literal)_
    - :1179 `toContainText` expected `'alpha takes the cheaper 48-byte G1 and rk the 96-byte G2'` _(literal)_
    - :1180 `toContainText` expected `'adds 48 bytes to each level-2 ciphertext', { timeout: 3000 }` _(expression)_
    - :1181 `toContainText` expected `'saves 48 bytes on each delegation key'` _(literal)_
    - :1182 `toContainText` expected `'the transformed key half stays in GT'` _(literal)_
    - :1183 `toContainText` expected `'no security reduction for this Type-3 adaptation'` _(literal)_
    - :1185 `toContainText` expected `'under eDBDH for their original symmetric-pairing construction'` _(literal)_
    - :1186 `toContainText` expected `'BBS98 motivates its construction using the ElGamal setting'` _(literal)_
    - :1187 `toContainText` expected _no expected value_ _(none)_
    - :1190 `toContainText` expected _no expected value_ _(none)_
    - :1195 `toEqual` expected `[]` _(expression)_
- `the delegator readback is scoped to the transformed copy` — e2e/claims.spec.ts:1198
    - :1207 `toContainText` expected `'Alice could not open Bob’s transformed copy'` _(literal)_
    - :1208 `toContainText` expected `'Alice can still open an original ciphertext she kept'` _(literal)_
- `late delegator readback cannot repaint a reset relay` — e2e/claims.spec.ts:1212
    - :1241 `toContainText` expected `'Nothing has been encrypted yet'` _(literal)_
    - :1242 `expect` expected _no expected value_ _(none)_
    - :1243 `toBeDisabled` expected _no expected value_ _(none)_
- `a retired recipient-mismatch check cannot repaint a reset relay` — e2e/claims.spec.ts:1246
    - :1274 `toContainText` expected `'Nothing has been encrypted yet'` _(literal)_
    - :1275 `expect` expected _no expected value_ _(none)_
    - :1276 `toBeDisabled` expected _no expected value_ _(none)_
- `starting a new encryption retires the completed run while encryption is pending` — e2e/claims.spec.ts:1279
    - :1290 `toContainText` expected `'Byte-for-byte identical'` _(literal)_
    - :1306 `toHaveText` expected `'Encrypting this message for Alice.'` _(literal)_
    - :1307 `toBeDisabled` expected _no expected value_ _(none)_
    - :1308 `toBeDisabled` expected _no expected value_ _(none)_
    - :1309 `toBeDisabled` expected _no expected value_ _(none)_
    - :1314 `toContainText` expected `'Encrypted to Alice'` _(literal)_
    - :1315 `toBeEnabled` expected _no expected value_ _(none)_
    - :1316 `toBeDisabled` expected _no expected value_ _(none)_
- `issuing a delegation again retires a pending read of the previous hop` — e2e/claims.spec.ts:1319
    - :1347 `toBeDisabled` expected _no expected value_ _(none)_
    - :1348 `toContainText` expected `'Byte-for-byte identical'` _(literal)_
- `a repeated Bob read withdraws the earlier match until verification finishes` — e2e/claims.spec.ts:1351
    - :1362 `toContainText` expected `'10 UTF-8 bytes in, 10 UTF-8 bytes out'` _(literal)_
    - :1363 `toHaveText` expected `'Café 🔐'` _(literal)_
    - :1364 `toHaveText` expected `'Bob decrypted the message. 10 UTF-8 bytes matched.'` _(literal)_
    - :1365 `toContainText` expected `'Bob applies'` _(literal)_
    - :1379 `toHaveAttribute` expected `'data-bob-retry-pending', 'true'` _(expression)_
    - :1380 `toHaveText` expected `'Bob is checking the transformed ciphertext.'` _(literal)_
    - :1381 `toHaveText` expected `'Wait for Bob’s readback before comparing the message bytes.'` _(literal)_
    - :1382 `toContainText` expected `'Bob applies'` _(literal)_
    - :1383 `expect` expected _no expected value_ _(none)_
    - :1386 `toEqual` expected `[]` _(expression)_
    - :1388 `toContainText` expected `'Bob could not read it'` _(literal)_
    - :1389 `toContainText` expected `'The read did not return plaintext.'` _(literal)_
    - :1390 `toContainText` expected `'Bob applies'` _(literal)_
    - :1392 `toContainText` expected `'10 UTF-8 bytes in, 10 UTF-8 bytes out'` _(literal)_
- `the proxy journal only announces changed search evidence` — e2e/claims.spec.ts:1395
    - :1405 `toContainText` expected `'message-byte occurrences: 0'` _(literal)_
    - :1411 `toHaveText` expected `/^3 journal entries · \d+ recorded field bytes · message-byte occurrences: 0$/` _(regex)_
    - :1412 `toHaveAttribute` expected `'data-status-updated', 'yes'` _(expression)_
    - :1413 `expect` expected _no expected value_ _(none)_
    - :1414 `toBeVisible` expected _no expected value_ _(none)_
    - :1417 `toContainText` expected `'Search skipped'` _(literal)_
    - :1418 `toHaveAttribute` expected `'data-status-updated', 'yes'` _(expression)_
    - :1419 `toBeVisible` expected _no expected value_ _(none)_
    - :1422 `toHaveText` expected `'0 journal entries · 0 recorded field bytes · Search pending'` _(literal)_
    - :1425 `toEqual` expected `[]` _(expression)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (13187 bytes)
- `scripts/challenge-mutations.mjs` (9145 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 41116 bytes):

```markdown
A browser demo of **proxy re-encryption**. In the ordinary relay exercise, the relay receives a delegation key and ciphertext, and transforms the ciphertext for a new recipient. Compare which fields change and how the security assumptions differ across the two schemes.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-rekey-relay/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-rekey-relay/blob/HEAD/README.md

---

## Sector Vault

- **slug**: `crypto-lab-sector-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-sector-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-sector-vault/
- **commit_sha**: `b213abd85fd29ea473e734239a8a2d51942b0103` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: verification

**Name (H1)**: Sector Vault  — _read from src/ui/panelIntro.ts_

**Subtitle**: XTS-AES · NIST SP 800-38E  — _read from src/ui/panelIntro.ts_

**Description**: Runs real XTS-AES over a 16-sector volume so you can flip a ciphertext bit, move a block, roll a sector back to yesterday, and watch every one of those reads return plaintext with no error raised.  — _read from src/ui/panelIntro.ts_

**Why it matters**: Full-disk encryption is the default on laptops, phones and cloud volumes, and the mode nearly all of it uses checks nothing about whether the data you read is the data you wrote. Anyone who can write to the disk can change what comes back. Bolting on an authenticated mode fixes less of that than almost everyone expects.  — _read from src/ui/panelIntro.ts_

**Card copy**: Compare disk-encryption modes XTS and historical EME2 with AES-GCM under ciphertext edits and rollback: measure how changes spread, see which are detected, and learn why freshness needs trusted version state.

**Chips**: XTS-AES · EME2 (historical) · Ciphertext Stealing · AES-GCM

**Implements**: AES `src/crypto/eme2.ts:75`, AES-GCM `src/crypto/gcm.ts:78`, AES-XTS `src/crypto/xts.ts:33`, EME2 `src/crypto/eme2.ts:41`

**Attacks shown**: Ciphertext malleability `README.md:178`

**Comment-only (named in code comments, not executed)**: AES-CBC `src/crypto/xts.ts:12`, Merkle tree `src/volume/comparison.ts:172`

**References**: AES-CBC, Merkle tree, PMAC

**Standards body**: IEEE, NIST

**Implementation**: WebCrypto / noble AES / local EME2 research

**Spec citations, exactly as written**:

- `10.1007/978-3-030-38471-5_5` — first seen README.md:367 (2×)
- `10.1007/978-3-319-99828-2_6` — first seen README.md:369 (2×)
- `10.1007/978-3-540-30539-2_2` — first seen README.md:366 (2×)
- `10.1007/978-3-540-30556-9_25` — first seen README.md:371 (2×)
- `10.1109/SP.2011.38` — first seen README.md:368 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:372 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:370 (2×)
- `10.6028/NIST.SP.800-38E` — first seen README.md:365 (2×)
- `ASIACRYPT 2004` — first seen README.md:366 (2×)
- `doi.org/10.1007/978-3-030-38471-5_5` — first seen README.md:367 (2×)
- `doi.org/10.1007/978-3-319-99828-2_6` — first seen README.md:369 (2×)
- `doi.org/10.1007/978-3-540-30539-2_2` — first seen README.md:366 (2×)
- `doi.org/10.1007/978-3-540-30556-9_25` — first seen README.md:371 (2×)
- `doi.org/10.1109/SP.2011.38` — first seen README.md:368 (3×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:372 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:370 (2×)
- `doi.org/10.6028/NIST.SP.800-38E` — first seen README.md:365 (3×)
- `ePrint 2004/125` — first seen src/crypto/eme2.ts:3 (1×)
- `eprint.iacr.org/2004/125` — first seen README.md:344 (1×)
- `FIPS 197` — first seen README.md:246 (3×)
- `NIST SP 800-38A` — first seen src/ui/panelBitFlip.ts:95 (2×)
- `NIST SP 800-38D` — first seen README.md:26 (5×)
- `NIST SP 800-38E` — first seen README.md:3 (12×)
- `NIST SP 800-38E Rev. 1` — first seen src/ui/panelScope.ts:106 (1×)
- `RFC 5116` — first seen README.md:106 (4×)
- `rfc5116` — first seen README.md:250 (1×)
- `SP 800-38A` — first seen README.md:253 (1×)
- `SP 800-38E` — first seen README.md:50 (10×)
- `SP 800-38E Rev. 1` — first seen README.md:47 (2×)

**README — What Can Go Wrong**:

```text
The attacks the page lets you run, and what each one costs in the real world:

- **Silent single-block modification.** One flipped ciphertext bit replaces
  sixteen plaintext bytes with unpredictable noise, and the read succeeds. On a
  filesystem that is a corrupted inode, a mangled config line, or — if the
  attacker knows the layout — sixteen bytes of a security decision replaced with
  bytes nobody chose. The attacker does not get to choose the result, but they
  do get to choose *where* it lands, and nothing reports it.
- **Relocation.** Ciphertext is bound to its position by the tweak, so moving it
  does not hand the attacker a chosen plaintext — it hands the reader different,
  wrong plaintext. That is a weaker attack than a chosen-plaintext swap and a
  much worse outcome than an error: the data is wrong and the system is content.
- **Rollback.** The one that survives an AEAD. Restoring an earlier ciphertext
  for a sector returns data that is authentic, correctly placed, internally
  consistent and out of date. Revoked credentials come back. A patched
  configuration un-patches itself. A balance returns to what it was.
- **Watermarking and change tracking.** Determinism per (sector, block index)
  means two images reveal which blocks differ at the two observation times,
  without a key. How much that costs depends entirely on what the plaintext is:
  a database index changing on a schedule leaks a great deal, a compressed
  archive almost nothing.
- **The nonce trap in the fix.** The obvious way to add GCM to a disk — use the
  sector number as the nonce — reuses one nonce under one key on every rewrite,
  which exposes the XOR of the overlapping plaintext bytes and can compromise
  authentication. That is a worse failure than the one being fixed.
  See [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/)
  and [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/).
- **The trusted store in the fix.** A version counter only defeats rollback if
  the attacker cannot roll the counter back too. On a volume they fully control,
  it has to live in a TPM, a secure element, or a Merkle structure whose root is
  kept off the disk. Otherwise stage three has moved the rollback target, not
  removed it.
- **What this demo does NOT prove.** It shows no weakness in AES, and none in
  XTS as a confidentiality mode — XTS does what it claims. It does not show that
  any particular product is vulnerable; BitLocker, FileVault and LUKS all layer
  other mechanisms around the mode. It does not measure how hard these attacks
  are to mount. And it does not touch the distinguishing and
  plaintext-manipulation literature on XTS itself; the subject here is the
  absence of authentication, not the mode's malleability granularity.
```

**Claims tested** (e2e/claims.spec.ts, 33 test(s)):

- `the runnable EME2 comparison measures diffusion and keeps rollback distinct` — e2e/claims.spec.ts:3
    - :8 `toBeVisible` expected _no expected value_ _(none)_
    - :11 `expect` expected _no expected value_ _(none)_
    - :12 `toHaveAttribute` expected `'href', 'https://eprint.iacr.org/2004/125'` _(expression)_
    - :13 `toContainText` expected `'not a claim of IEEE 1619.2-2025 conformance'` _(literal)_
    - :14 `toContainText` expected `'not official IEEE vectors'` _(literal)_
    - :21 `toHaveCount` expected `total` _(expression)_
    - :23 `toContainText` expected `'${changed} of ${total} blocks changed'` _(expression)_
    - :25 `toHaveCount` expected `1` _(literal)_
    - :27 `expect` expected _no expected value_ _(none)_
    - :29 `toBe` expected `0` _(literal)_
    - :30 `toContainText` expected `'Original bytes returned'` _(literal)_
    - :32 `toContainText` expected `'Old version returned intact — rollback accepted'` _(literal)_
    - :33 `toContainText` expected `'1 bit differs'` _(literal)_
    - :34 `toContainText` expected `'1 bit differs'` _(literal)_
    - :35 `toContainText` expected `'no authentication error'` _(literal)_
    - :42 `toBe` expected `before` _(expression)_
    - :43 `toContainText` expected `'Nothing yet'` _(literal)_
    - :44 `toEqual` expected `[]` _(expression)_
    - :97 `toBeVisible` expected _no expected value_ _(none)_
- `the page and the head agree with the fleet standard` — e2e/claims.spec.ts:101
- `title, single meta description, language, pinned theme, inline favicon` — e2e/claims.spec.ts:102
    - :104 `toHaveTitle` expected `'Sector Vault — crypto-lab'` _(literal)_
    - :105 `toHaveAttribute` expected `'lang', 'en'` _(expression)_
    - :106 `toHaveAttribute` expected `'data-theme', 'dark'` _(expression)_
    - :107 `toHaveCount` expected `1` _(literal)_
    - :109 `toMatch` expected `/^data:image\/svg\+xml,/` _(regex)_
    - :110 `toHaveCount` expected `0` _(literal)_
    - :112 `toEqual` expected `['theme']` _(expression)_
    - :113 `toBe` expected `'dark'` _(literal)_
- `exactly one h1, one main, one banner, and the scripture footer verbatim` — e2e/claims.spec.ts:116
    - :118 `toHaveCount` expected `1` _(literal)_
    - :119 `toHaveCount` expected `1` _(literal)_
    - :121 `toHaveCount` expected `1` _(literal)_
    - :122 `toHaveText` expected _no expected value_ _(none)_
    - :132 `expect` expected _no expected value_ _(none)_
- `nothing carrying the hidden attribute is actually rendered` — e2e/claims.spec.ts:135
    - :145 `toEqual` expected `[]` _(expression)_
- `the tweak ladder shows the operation the cipher performs` — e2e/claims.spec.ts:149
- `T(j+1) really is T(j) multiplied by alpha, re-derived with BigInt shifts` — e2e/claims.spec.ts:150
    - :159 `toBe` expected `hex(alphaTimes(current))` _(expression)_
    - :165 `expect` expected _no expected value_ _(none)_
    - :173 `toBe` expected `hex(expectedShift)` _(expression)_
    - :176 `toBe` expected `hex(reduced)` _(expression)_
    - :177 `expect` expected _no expected value_ _(none)_
    - :181 `toContainText` expected `'current  j = ${step + 1}'` _(expression)_
    - :182 `toBe` expected `hex(result)` _(expression)_
    - :184 `toEqual` expected `[]` _(expression)_
- `the XEX sandwich the page prints is internally consistent and matches the platter` — e2e/claims.spec.ts:187
    - :193 `toContainText` expected `'current  j = 7'` _(literal)_
    - :208 `toBe` expected `p[i] ^ t[i]` _(expression)_
    - :209 `toBe` expected `aes[i] ^ t[i]` _(expression)_
    - :211 `toBe` expected `hex(platter)` _(expression)_
    - :212 `toContainText` expected `'BYTE-FOR-BYTE EQUAL'` _(literal)_
- `NEG-1: XTS reports nothing about an edited ciphertext` — e2e/claims.spec.ts:216
- `a flipped bit damages one block, and the counter agrees with the painted cells` — e2e/claims.spec.ts:217
    - :225 `toContainText` expected `'CORRUPTED (UNDETECTED)'` _(literal)_
    - :226 `toContainText` expected `'none — there is none to give'` _(literal)_
    - :227 `toContainText` expected `'errors raised'` _(literal)_
    - :232 `toBe` expected `1` _(literal)_
    - :236 `toBe` expected `printed` _(expression)_
    - :239 `toContainText` expected `'block 1 (bytes 16–31)'` _(literal)_
    - :240 `toBe` expected `1` _(literal)_
    - :244 `toBe` expected `1` _(literal)_
    - :250 `toContainText` expected `'one block further, and no further than that'` _(literal)_
    - :251 `toContainText` expected `'the same bit position flips in the block after it'` _(literal)_
    - :252 `toContainText` expected `'every block beyond that is untouched'` _(literal)_
    - :253 `toContainText` expected `'every following block'` _(literal)_
- `the read-out and the failure-code table name the same three XTS codes` — e2e/claims.spec.ts:256
    - :263 `expect` expected _no expected value_ _(none)_
    - :272 `toEqual` expected `fromReadout` _(expression)_
    - :273 `toEqual` expected `['MALFORMED_SECTOR', 'KEY_LENGTH_INVALID', 'KEY_COMPONENTS_EQUAL']` _(expression)_
- `NEG-1 as an evidence fixture` — e2e/claims.spec.ts:286
    - :293 `toContainText` expected `'DECRYPTED — AND MODIFIED'` _(literal)_
- `1. the fixture is reachable, and 2. every check the construction performs is green` — e2e/claims.spec.ts:296
    - :306 `expect` expected _no expected value_ _(none)_
    - :308 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
    - :309 `toContainText` expected `'PASS'` _(literal)_
    - :313 `toHaveCount` expected `0` _(literal)_
    - :317 `expect` expected _no expected value_ _(none)_
    - :318 `expect` expected _no expected value_ _(none)_
    - :319 `expect` expected _no expected value_ _(none)_
    - :322 `toContainText` expected `'CORRUPTED (UNDETECTED)'` _(literal)_
    - :328 `expect` expected _no expected value_ _(none)_
- `the absence of a code is rendered, not merely implied` — e2e/claims.spec.ts:331
    - :336 `toHaveCount` expected `2` _(literal)_
    - :337 `toContainText` expected `'NO SUCH CHECK'` _(literal)_
    - :338 `toContainText` expected `'NO SUCH CHECK'` _(literal)_
    - :340 `toEqual` expected `['Data authenticity', 'Freshness']` _(expression)_
- `3. the limitation is on screen in that state, visible and not behind a disclosure` — e2e/claims.spec.ts:343
    - :347 `toHaveCount` expected `0` _(literal)_
    - :351 `toHaveCount` expected `1` _(literal)_
    - :352 `toBeVisible` expected _no expected value_ _(none)_
    - :353 `toContainText` expected _no expected value_ _(none)_
    - :359 `toBe` expected `false` _(expression)_
    - :361 `toBe` expected `true` _(expression)_
    - :365 `toBe` expected `(await claim.locator('.neg-claim-text').innerText()).trim()` _(expression)_
- `the claim retires with its fixture: repair the sector and it is gone` — e2e/claims.spec.ts:368
    - :371 `toHaveCount` expected `1` _(literal)_
    - :376 `toContainText` expected `'DECRYPTED — AND INTACT'` _(literal)_
    - :377 `toHaveCount` expected `0` _(literal)_
- `rollback reaches the same fixture by a different route` — e2e/claims.spec.ts:380
    - :387 `toContainText` expected `'DECRYPTED — AND ROLLED BACK'` _(literal)_
    - :388 `toContainText` expected `'SUCCEEDS CLEANLY (STALE)'` _(literal)_
    - :391 `expect` expected _no expected value_ _(none)_
    - :392 `toHaveAttribute` expected `'data-check', 'pass'` _(expression)_
    - :393 `toHaveCount` expected `1` _(literal)_
- `relocation and rollback are different things, and the page says so` — e2e/claims.spec.ts:397
- `a relocated sector is CORRUPTED (UNDETECTED); a rolled-back one succeeds cleanly` — e2e/claims.spec.ts:398
    - :404 `toContainText` expected `'CORRUPTED (UNDETECTED)'` _(literal)_
    - :405 `toContainText` expected `'SUCCEEDS CLEANLY'` _(literal)_
    - :412 `toContainText` expected `'SUCCEEDS CLEANLY (STALE)'` _(literal)_
    - :413 `toContainText` expected `'CORRUPTED (UNDETECTED)'` _(literal)_
    - :414 `toContainText` expected `'version 1, which is not the current one'` _(literal)_
    - :415 `toContainText` expected `'Not corruption'` _(literal)_
    - :417 `toContainText` expected `'none — there is none to give'` _(literal)_
- `a stale verdict is retired when the sector is written again` — e2e/claims.spec.ts:420
    - :425 `toContainText` expected `'CORRUPTED (UNDETECTED)'` _(literal)_
    - :431 `toBe` expected `before` _(expression)_
    - :437 `toContainText` expected `'INTACT'` _(literal)_
    - :438 `toContainText` expected `'CORRUPTED (UNDETECTED)'` _(literal)_
    - :439 `toContainText` expected `'CORRUPTED (UNDETECTED)'` _(literal)_
- `an out-of-range address is refused, names the cause, and changes nothing` — e2e/claims.spec.ts:442
    - :447 `toContainText` expected `'inside its stated range'` _(literal)_
    - :448 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :449 `toBe` expected `before` _(expression)_
- `watermarking uses no key` — e2e/claims.spec.ts:453
- `the reverted-block count matches the cells the page painted` — e2e/claims.spec.ts:454
    - :474 `toBe` expected `true` _(expression)_
    - :475 `expect` expected _no expected value_ _(none)_
    - :478 `toBe` expected `reverted` _(expression)_
    - :479 `toBe` expected `changed` _(expression)_
    - :480 `toContainText` expected `'no key was used'` _(literal)_
- `the three-stage comparison` — e2e/claims.spec.ts:484
- `the matrix reads exactly as the thesis states, and every cell was computed` — e2e/claims.spec.ts:485
    - :491 `expect` expected _no expected value_ _(none)_
    - :492 `expect` expected _no expected value_ _(none)_
    - :493 `expect` expected _no expected value_ _(none)_
    - :494 `expect` expected _no expected value_ _(none)_
    - :495 `expect` expected _no expected value_ _(none)_
    - :496 `expect` expected _no expected value_ _(none)_
    - :497 `expect` expected _no expected value_ _(none)_
    - :498 `expect` expected _no expected value_ _(none)_
    - :499 `expect` expected _no expected value_ _(none)_
    - :500 `expect` expected _no expected value_ _(none)_
    - :501 `expect` expected _no expected value_ _(none)_
    - :503 `toBe` expected `0` _(literal)_
- `the version store toggle moves exactly one cell` — e2e/claims.spec.ts:506
    - :514 `toContainText` expected `'still authenticates'` _(literal)_
    - :516 `toBe` expected `9` _(literal)_
    - :518 `toBe` expected `1` _(literal)_
    - :519 `toBe` expected `8` _(literal)_
    - :520 `expect` expected _no expected value_ _(none)_
- `the storage overhead is arithmetic, and the parts add up to the whole` — e2e/claims.spec.ts:523
    - :531 `toBeCloseTo` expected `(bytes / 512) * 100, 2` _(expression)_
    - :534 `toBe` expected `bytes` _(expression)_
- `the page names the honest caveats rather than ending on a clean win` — e2e/claims.spec.ts:538
    - :541 `expect` expected _no expected value_ _(none)_
    - :542 `expect` expected _no expected value_ _(none)_
    - :543 `expect` expected _no expected value_ _(none)_
    - :545 `expect` expected _no expected value_ _(none)_
    - :546 `expect` expected _no expected value_ _(none)_
    - :547 `expect` expected _no expected value_ _(none)_
    - :548 `expect` expected _no expected value_ _(none)_
    - :549 `expect` expected _no expected value_ _(none)_
    - :550 `expect` expected _no expected value_ _(none)_
    - :554 `toHaveCount` expected `1` _(literal)_
    - :555 `toContainText` expected `'Stream Ward'` _(literal)_
    - :556 `expect` expected _no expected value_ _(none)_
- `the negative claim is pinned to XTS, not to full-disk encryption at large` — e2e/claims.spec.ts:561
    - :564 `expect` expected _no expected value_ _(none)_
    - :565 `expect` expected _no expected value_ _(none)_
    - :566 `expect` expected _no expected value_ _(none)_
    - :567 `expect` expected _no expected value_ _(none)_
    - :568 `expect` expected _no expected value_ _(none)_
- `the document itself is well formed` — e2e/claims.spec.ts:572
- `no id appears twice, and every control has an accessible name` — e2e/claims.spec.ts:573
    - :584 `toEqual` expected `[]` _(expression)_
    - :595 `toEqual` expected `[]` _(expression)_
- `a write measures UTF-8 bytes and keeps the last valid sector after an oversized input` — e2e/claims.spec.ts:599
    - :606 `toContainText` expected `'é'.repeat(48)` _(expression)_
    - :607 `toBe` expected `320` _(literal)_
    - :612 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :613 `toContainText` expected `'514 UTF-8 bytes'` _(literal)_
    - :614 `toEqual` expected `before` _(expression)_
    - :615 `toBe` expected `log` _(expression)_
    - :618 `expect` expected _no expected value_ _(none)_
    - :619 `toHaveText` expected `'Wrote sector 9: ""'` _(literal)_
- `two ordinary writes can return ciphertext to its earlier value` — e2e/claims.spec.ts:622
    - :631 `toContainText` expected `/[1-9]\d* returned/` _(regex)_
    - :632 `toContainText` expected `'An ordinary rewrite and a restored image can produce the same bytes'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (1923 bytes)
- `scripts/challenge-mutations.mjs` (1537 bytes)
- `scripts/check-challenge-mutations.mjs` (7353 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 28768 bytes):

```markdown
A browser demo of **XTS-AES** (NIST SP 800-38E / IEEE Std 1619-2007), the mode
almost all full-disk encryption uses. Write to a 16-sector volume, then edit the
encrypted bytes the way anyone holding the disk can: flip one bit, copy a block
somewhere else, put yesterday's sector back. Every one of those reads returns
plaintext and raises nothing, because the construction has nothing to raise it
with. Then add real AES-GCM and find out which of the three attacks that
actually stops.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-sector-vault/

**New exhibit:** [EME2 wide-block comparison](https://systemslibrarian.github.io/crypto-lab-sector-vault/#wideblock-research).
Run real historical EME2 encryption/decryption beside XTS, including partial
blocks, ciphertext edits, associated-data changes and rollback. The exhibit
links its primary sources and explains its validation limits in the page.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-sector-vault/blob/HEAD/README.md

---

## Attribute Gate

- **slug**: `crypto-lab-attribute-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-attribute-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-attribute-gate/
- **commit_sha**: `35a9ba6a70d12d64a2f00ce2967c691713973937` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #38bdf8
- **MISSING FIELDS**: verification

**Name (H1)**: Attribute Gate  — _read from index.html_

**Subtitle**: CP-ABE · FAME (2017) · RW15 multi-authority · FABESA CP-A2BE (2024) · BLS12-381  — _read from index.html_

**Description**: Runs real FAME, FABESA and RW15 equations over BLS12-381, then keeps a bounded epoch-gating and owner-assisted DEK-rewrap adaptation visibly separate from every construction's theorem.  — _read from index.html_

**Why it matters**: Encrypting to a rule instead of a named recipient is how shared medical, legal and archival data can be locked down without knowing in advance who will need it. The whole idea collapses if two people can combine their credentials. Independent issuers and revocation add different trust and lifecycle boundaries, while “policy hiding” never means all metadata vanishes.  — _read from index.html_

**Card copy**: Encrypt so only people with the right attributes can read: FAME policies and collusion, hidden FABESA values, independent RW15 issuers, epoch rewrap, rules written into keys, ABE’s Fuzzy IBE and GPSW origins, and ABE beside server-side access control.

**Chips**: FAME CP-ABE · FABESA CP-A2BE · RW15 Multi-Authority ABE · KP-FAME KP-ABE · Fuzzy IBE & GPSW · BLS12-381 · Collusion Resistance · Partial Policy Hiding · Epoch Gating & DEK Rewrap

**Implements**: AES `src/fabesa/kem.ts:119`, AES-GCM `src/fame/kem.ts:107`, BLS12-381 `src/fabesa/fabesa.ts:29`, Hash-to-curve `src/fabesa/fabesa.ts:200`, HKDF `src/fame/kem.ts:56`, Pairing `src/fame/bls.ts:191`, SHA-256 `src/fame/kem.ts:56`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Shamir secret sharing `src/fame/msp.ts:11`

**References**: Boneh-Franklin IBE, Diffie-Hellman, EC point arithmetic, Fujisaki-Okamoto transform, HPKE, SAML 2.0, Shamir secret sharing

**Standards body**: IETF, NIST

**Implementation**: WebCrypto / @noble BLS12-381 pairings / local FAME (CP and KP), FABESA, RW15, Fuzzy IBE and GPSW teaching implementations / bounded application-layer epoch gating / modeled ABAC decision function

**Spec citations, exactly as written**:

- `10.1007/11426639_27` — first seen README.md:215 (2×)
- `10.1007/978-3-030-75539-3_5` — first seen README.md:217 (2×)
- `10.1007/978-3-662-47854-7_19` — first seen README.md:212 (2×)
- `10.1007/s10623-022-01093-5` — first seen README.md:220 (2×)
- `10.1016/j.tcs.2016.12.027` — first seen README.md:213 (2×)
- `10.1109/ACCESS.2019.2953300` — first seen README.md:219 (2×)
- `10.1109/SP.2007.11` — first seen README.md:214 (3×)
- `10.1145/1180405.1180418` — first seen README.md:216 (2×)
- `10.1145/3133956.3134014` — first seen README.md:210 (3×)
- `10.1145/3658644.3670321` — first seen README.md:211 (2×)
- `10.48550/arXiv.2002.07811` — first seen README.md:218 (2×)
- `10.6028/NIST.SP.800-162` — first seen README.md:223 (2×)
- `arXiv:2002.07811` — first seen README.md:218 (2×)
- `doi.org/10.1007/11426639_27` — first seen README.md:215 (2×)
- `doi.org/10.1007/978-3-030-75539-3_5` — first seen README.md:217 (2×)
- `doi.org/10.1007/978-3-662-47854-7_19` — first seen README.md:212 (2×)
- `doi.org/10.1007/s10623-022-01093-5` — first seen README.md:220 (2×)
- `doi.org/10.1016/j.tcs.2016.12.027` — first seen README.md:213 (2×)
- `doi.org/10.1109/ACCESS.2019.2953300` — first seen README.md:219 (2×)
- `doi.org/10.1109/SP.2007.11` — first seen README.md:214 (2×)
- `doi.org/10.1145/1180405.1180418` — first seen README.md:216 (2×)
- `doi.org/10.1145/3133956.3134014` — first seen README.md:210 (2×)
- `doi.org/10.1145/3658644.3670321` — first seen README.md:211 (2×)
- `doi.org/10.48550/arXiv.2002.07811` — first seen README.md:218 (2×)
- `doi.org/10.6028/NIST.SP.800-162` — first seen README.md:223 (2×)
- `ePrint 2017/807` — first seen README.md:11 (1×)
- `ePrint 2024/986` — first seen README.md:11 (4×)
- `eprint.iacr.org/2012/437` — first seen README.md:152 (1×)
- `eprint.iacr.org/2013/762` — first seen README.md:152 (1×)
- `eprint.iacr.org/2017/807` — first seen README.md:11 (2×)
- `eprint.iacr.org/2024/986` — first seen README.md:11 (2×)
- `EUROCRYPT 2005` — first seen README.md:11 (3×)
- `NIST SP 800-162` — first seen README.md:11 (3×)
- `NIST SP 800-38D` — first seen README.md:37 (1×)
- `RFC 5869` — first seen README.md:36 (3×)
- `RFC 9380` — first seen README.md:35 (8×)
- `SP 800-162` — first seen README.md:91 (1×)

**README — What Can Go Wrong**:

```text
The threat model this lab makes concrete, and the failure modes an implementer meets.

**The authority reads everything (exhibit 6).** Inherent to single-authority ABE, exactly as it is to identity-based encryption — the same escrow property **IBE Gate** teaches, now over policies rather than identities. Mitigation is architectural: multi-authority ABE, threshold key issuance, or not centralising the authority in the first place.

**No revocation (exhibit 7).** An issued key decrypts matching ciphertexts indefinitely. Removing access requires re-encryption or a scheme built with revocation. A deployment that treats an ABE key like a session token will be wrong about who can read its archive.

**The one-use restriction will bite on the first realistic policy.** `(Doctor AND Cardiology) OR (Doctor AND Emergency)` uses `Doctor` twice, and FAME requires `π` to be injective. The indexed-copy workaround is not policy-side only: if `Doctor` becomes `Doctor:1 … Doctor:k`, every key entitled to `Doctor` must carry all `k` copies, because issuance cannot know which row index a future policy will use. A policy-side-only implementation simply fails at issuance, and the key-size cost is real — the paper states the factor of `k` explicitly.

**Attribute reuse without indexing is a security failure, not an inconvenience.** If two rows carry the same label, the scheme's own security argument breaks (the reduction needs each masked row to be the only place its mask appears). Stripping the index before hashing — which the authors' reference implementation does, under a comment noting reuse is not allowed — restores the collision. Here the index is part of the hashed label, and `ATTRIBUTE_REUSED` asserts the invariant.

**Nothing detects collusion.** When a pooled key fails, no component of FAME noticed anything. Decryption ran to completion and returned a well-formed group element; it was simply the wrong one, and the AEAD tag is what refused. A system that expects an ABE library to *report* a collusion attempt is expecting something the primitive does not offer.

**FAME provides no policy privacy; FABESA here provides only partial policy hiding.** FAME's whole policy travels with its ciphertext. The separate FABESA lesson hides attribute values, not names, matrix, row map, Boolean structure, dimensions, serialized lengths, key attribute names, candidate counts or observed outcomes. Calling that “the policy is hidden” without the qualifier would be false.

**Candidate search is observable and bounded.** Matching public names can yield several possible reconstructions because their values are hidden. The wrapper tries them sequentially and uses authentication as its oracle, so work and success position can leak; it refuses above 32 candidates or 10 matched rows. It is not an oblivious search protocol.

**The FABESA wrapper is not the FABESA theorem.** Figure 5 encrypts one `GT` element. Canonical identifier encodings, HKDF, AES-GCM and the tag-based candidate oracle make the browser lesson executable, but no proof in this repository establishes adaptive anonymity for that composition. The GCM tag recognizes a candidate-derived key and protects data under that key; it does not authenticate a sender or ciphertext origin, and the lab makes no CCA-security claim. ABE encryption is public, so anyone can create a new envelope containing attacker-chosen content.

**A global identifier is cryptographic input, not identity proof.** RW15 hashes the byte-exact GID into each independently issued component, which is what defeats cross-user pooling. It does not define enrollment, canonicalize names across organizations or prove that two issuers checked the same person. This profile deliberately accepts only a narrow ASCII grammar rather than silently normalizing or case-folding identities.

**Independent authorities reduce one failure mode; they do not erase escrow.** Compromising Hospital lets an attacker mint every Hospital-controlled attribute for any GID.
```

**Claims tested** (e2e/claims.spec.ts, 62 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:41
    - :41 `toHaveAttribute` expected `'data-app-ready', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:42
    - :42 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:98
    - :98 `toBe` expected `true` _(expression)_
- `the page agrees with itself` — e2e/claims.spec.ts:105
- `every key card s element count matches the labels it lists` — e2e/claims.spec.ts:106
    - :110 `toBe` expected `5` _(literal)_
    - :121 `toBe` expected _no expected value_ _(none)_
    - :124 `toBe` expected `3 + 3 * components + 3` _(expression)_
- `the one-use table s k matches how many rows the matrix labels` — e2e/claims.spec.ts:128
    - :131 `toHaveCount` expected `4` _(literal)_
    - :143 `toEqual` expected `inMatrix` _(expression)_
    - :145 `expect` expected _no expected value_ _(none)_
    - :147 `toBe` expected `3 * k` _(expression)_
    - :154 `toHaveText` expected `'Doctor:1 , Doctor:2'` _(literal)_
    - :156 `toBe` expected `2` _(literal)_
- `the matrix column count is 1 plus the sum of (k-1) over every gate` — e2e/claims.spec.ts:159
    - :163 `toHaveCount` expected `0` _(literal)_
    - :174 `toBe` expected `predicted` _(expression)_
- `the failure-code table matches the exported constants exactly` — e2e/claims.spec.ts:178
    - :190 `toEqual` expected `FAILURE_CODE_IDS` _(expression)_
    - :193 `toBe` expected `code.meaning` _(expression)_
    - :194 `toBe` expected `code.surface` _(expression)_
    - :197 `toEqual` expected `[` _(expression)_
- `the headline claim, recomputed from what is on screen` — e2e/claims.spec.ts:203
- `sum gamma_i M_i really is (1, 0, ..., 0), parsed back out of the matrix` — e2e/claims.spec.ts:204
    - :212 `toBeVisible` expected _no expected value_ _(none)_
    - :214 `toHaveAttribute` expected _no expected value_ _(none)_
    - :220 `toBe` expected `true` _(expression)_
    - :231 `toBe` expected `1n` _(expression)_
    - :232 `toBe` expected `true` _(expression)_
    - :241 `toEqual` expected `combined` _(expression)_
- `the Lagrange basis for a 2-of-3 gate is 3/2 and -1/2 when rows 1 and 3 are used` — e2e/claims.spec.ts:244
    - :252 `toContainText` expected `'lambda_1 = 2'` _(literal)_
    - :253 `toContainText` expected `'lambda_2 = -1'` _(literal)_
    - :256 `toBe` expected `2` _(literal)_
    - :257 `toBe` expected `-1` _(literal)_
- `the pairing count the page prints is 6, and does not move with the policy` — e2e/claims.spec.ts:260
    - :274 `toHaveCount` expected `0` _(literal)_
    - :276 `toBeVisible` expected _no expected value_ _(none)_
    - :279 `toHaveAttribute` expected `'data-outcome', 'opened'` _(expression)_
    - :285 `expect` expected _no expected value_ _(none)_
    - :287 `toEqual` expected `[6, 6, 6]` _(expression)_
- `a refusal costs zero pairings, because decryption never runs` — e2e/claims.spec.ts:290
    - :294 `toHaveAttribute` expected `'data-code', 'POLICY_UNSATISFIED'` _(expression)_
    - :295 `toContainText` expected `'Pairings computed: 0'` _(literal)_
    - :296 `toContainText` expected `'before any were needed'` _(literal)_
- `the sealed byte count is the record the user typed, plus a 16-byte tag` — e2e/claims.spec.ts:299
    - :306 `toBeVisible` expected _no expected value_ _(none)_
    - :313 `toBe` expected `utf8` _(expression)_
    - :314 `expect` expected _no expected value_ _(none)_
    - :322 `toEqual` expected `[]` _(expression)_
- `every failure path names its actual cause` — e2e/claims.spec.ts:326
- `POLICY_UNSATISFIED names the rows, and they are the rows marked missing` — e2e/claims.spec.ts:327
    - :333 `toHaveAttribute` expected `'data-code', 'POLICY_UNSATISFIED'` _(expression)_
    - :342 `toEqual` expected `missing.sort()` _(expression)_
    - :343 `expect` expected _no expected value_ _(none)_
    - :346 `toBeVisible` expected _no expected value_ _(none)_
    - :347 `toContainText` expected `'ATTR_MISSING'` _(literal)_
- `THRESHOLD_NOT_MET reports counts that match the gate on screen` — e2e/claims.spec.ts:350
    - :354 `toBeVisible` expected _no expected value_ _(none)_
    - :359 `expect` expected _no expected value_ _(none)_
    - :365 `toBe` expected `k` _(expression)_
    - :367 `toBe` expected `held` _(expression)_
    - :368 `expect` expected _no expected value_ _(none)_
- `MALFORMED_POLICY names the offending attribute and changes nothing` — e2e/claims.spec.ts:371
    - :377 `toHaveAttribute` expected `'maxlength', '48'` _(expression)_
    - :378 `expect` expected _no expected value_ _(none)_
    - :382 `toHaveAttribute` expected `'data-code', 'MALFORMED_POLICY'` _(expression)_
    - :383 `toContainText` expected `'Doctor:1'` _(literal)_
    - :384 `toContainText` expected `'one-use transform reserves'` _(literal)_
    - :387 `toHaveText` expected `before` _(expression)_
    - :388 `toHaveCount` expected `rowsBefore` _(expression)_
    - :392 `toContainText` expected `'must start with an ASCII letter or digit'` _(literal)_
    - :393 `toHaveText` expected `before` _(expression)_
    - :394 `toHaveCount` expected `rowsBefore` _(expression)_
    - :398 `toEqual` expected `[]` _(expression)_
- `COLLUSION_BLOCKED: the policy passes, the ledger explains it, both directions fail` — e2e/claims.spec.ts:401
    - :408 `toBeVisible` expected _no expected value_ _(none)_
    - :411 `toContainText` expected _no expected value_ _(none)_
    - :416 `toHaveCount` expected `2` _(literal)_
    - :418 `toHaveAttribute` expected `'data-code', 'COLLUSION_BLOCKED'` _(expression)_
    - :419 `toContainText` expected `'Policy satisfied: yes'` _(literal)_
    - :420 `toContainText` expected `'It equalled the encapsulated element: no'` _(literal)_
    - :421 `toContainText` expected `'AES-GCM verified the tag: no'` _(literal)_
    - :433 `expect` expected _no expected value_ _(none)_
    - :441 `expect` expected _no expected value_ _(none)_
    - :446 `expect` expected _no expected value_ _(none)_
    - :447 `toBe` expected `true` _(expression)_
    - :449 `toBe` expected `fromBase` _(expression)_
    - :450 `toBe` expected `fromBase ? 'cancels' : 'survives'` _(expression)_
    - :452 `toBe` expected `true` _(expression)_
    - :458 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :459 `toHaveText` expected `'yes'` _(literal)_
    - :463 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :464 `toHaveText` expected `'no'` _(literal)_
- `a pair that is not a collusion scenario is named as such, not narrated as one` — e2e/claims.spec.ts:467
    - :478 `toBeVisible` expected _no expected value_ _(none)_
    - :479 `toContainText` expected `'already satisfies this policy alone'` _(literal)_
    - :481 `toHaveCount` expected `0` _(literal)_
    - :482 `toHaveCount` expected `0` _(literal)_
    - :484 `toHaveCount` expected `0` _(literal)_
- `a pair whose union still fails is refused by the policy check, not by collusion` — e2e/claims.spec.ts:487
    - :497 `toBeVisible` expected _no expected value_ _(none)_
    - :498 `toContainText` expected `'not collusion resistance'` _(literal)_
    - :499 `toHaveCount` expected `0` _(literal)_
    - :500 `toHaveCount` expected `0` _(literal)_
- `the negative claims, as fixtures` — e2e/claims.spec.ts:504
- `NEG-1: a revoked key opens a record sealed after the revocation` — e2e/claims.spec.ts:505
    - :517 `toHaveAttribute` expected `'data-opened', 'true'` _(expression)_
    - :520 `toContainText` expected `'Sealed after Carol was revoked'` _(literal)_
    - :521 `toHaveAttribute` expected `'data-outcome', 'opened'` _(expression)_
    - :524 `toHaveText` expected `labelsBefore` _(expression)_
    - :525 `toBe` expected `metaBefore` _(expression)_
    - :526 `toContainText` expected `'revoked'` _(literal)_
    - :529 `toContainText` expected _no expected value_ _(none)_
- `THREAT-1: escrow is two steps, and step 1 produces a key rather than a plaintext` — e2e/claims.spec.ts:534
    - :541 `toBeVisible` expected _no expected value_ _(none)_
    - :544 `toContainText` expected `'Mint a key'` _(literal)_
    - :545 `toHaveCount` expected `0` _(literal)_
    - :551 `expect` expected _no expected value_ _(none)_
    - :555 `toBe` expected `3 + 3 * mintedLabels.length + 3` _(expression)_
    - :558 `toHaveAttribute` expected `'data-outcome', 'opened'` _(expression)_
    - :559 `toContainText` expected `'PATIENT'` _(literal)_
- `the scoping panel says what this does not prove` — e2e/claims.spec.ts:562
    - :565 `toContainText` expected `'Not production cryptography'` _(literal)_
    - :566 `toContainText` expected `'Not proved by anything on this page'` _(literal)_
    - :567 `toContainText` expected `'is a demonstration of the mechanism, not a security proof'` _(literal)_
    - :568 `toContainText` expected `'Nothing here is constant-time'` _(literal)_
    - :569 `toContainText` expected `'Simplified, and named as such'` _(literal)_
- `FABESA partially hidden-policy claims` — e2e/claims.spec.ts:573
- `the two worlds expose the same public shape while their equal-length values differ` — e2e/claims.spec.ts:574
    - :578 `toHaveAttribute` expected `'data-fabesa-ready', 'true'` _(expression)_
    - :581 `toHaveCount` expected `2` _(literal)_
    - :584 `toBe` expected `1` _(literal)_
    - :585 `toBe` expected `1` _(literal)_
    - :588 `toHaveLength` expected `2` _(literal)_
    - :589 `toBe` expected `fingerprints[1]` _(expression)_
    - :603 `expect` expected _no expected value_ _(none)_
    - :605 `toHaveCount` expected `0` _(literal)_
    - :606 `toHaveCount` expected `2` _(literal)_
    - :607 `toContainText` expected `'Emergency'` _(literal)_
    - :608 `toContainText` expected `'3 rows x 2 columns'` _(literal)_
    - :612 `toHaveCount` expected `3` _(literal)_
    - :617 `toBe` expected `b` _(expression)_
    - :618 `toBe` expected `new TextEncoder().encode(b).length` _(expression)_
    - :619 `toBe` expected `new TextEncoder().encode(a).length` _(expression)_
- `candidate attempts are sequential, measured, and authenticated without an expected plaintext` — e2e/claims.spec.ts:623
    - :629 `toHaveAttribute` expected `'data-code', 'FABESA_OPENED'` _(expression)_
    - :632 `toHaveCount` expected `2` _(literal)_
    - :633 `toHaveAttribute` expected `'data-aead', 'rejected'` _(expression)_
    - :634 `toHaveAttribute` expected `'data-aead', 'accepted'` _(expression)_
    - :635 `toHaveAttribute` expected `'data-pairing-terms', '4'` _(expression)_
    - :636 `toHaveAttribute` expected `'data-pairing-terms', '4'` _(expression)_
    - :645 `toEqual` expected `[4, 4]` _(expression)_
    - :647 `toBe` expected `8` _(literal)_
    - :648 `toBeVisible` expected _no expected value_ _(none)_
    - :649 `toContainText` expected `'not given an expected plaintext'` _(literal)_
    - :650 `toBeVisible` expected _no expected value_ _(none)_
- `wrong values, a foreign authority, and record tampering share the generic tag failure` — e2e/claims.spec.ts:653
    - :661 `toHaveAttribute` expected `'data-code', 'NO_CANDIDATE_AUTHENTICATED'` _(expression)_
    - :665 `toHaveAttribute` expected `'data-code', 'NO_CANDIDATE_AUTHENTICATED'` _(expression)_
    - :670 `toHaveAttribute` expected `'data-code', 'NO_CANDIDATE_AUTHENTICATED'` _(expression)_
    - :671 `toContainText` expected `'does not identify which cause occurred'` _(literal)_
- `public mismatch and malformed input stop before pairing work` — e2e/claims.spec.ts:674
    - :680 `toHaveAttribute` expected `'data-code', 'PUBLIC_NAMES_UNSATISFIED'` _(expression)_
    - :681 `toBeVisible` expected _no expected value_ _(none)_
    - :682 `toHaveCount` expected `0` _(literal)_
    - :686 `toHaveAttribute` expected `'data-code', 'MALFORMED_FABESA_CIPHERTEXT'` _(expression)_
    - :687 `toBeVisible` expected _no expected value_ _(none)_
- `an unexpected WebCrypto failure is not disguised as candidate rejection` — e2e/claims.spec.ts:690
    - :705 `toHaveAttribute` expected `'data-code', 'FABESA_LESSON_ERROR'` _(expression)_
    - :706 `toContainText` expected `'synthetic WebCrypto runtime failure'` _(literal)_
    - :707 `toContainText` expected `'not claimed because the operation aborted unexpectedly'` _(literal)_
    - :708 `toHaveCount` expected `0` _(literal)_
- `changing a FABESA input retires a result, while reselecting it is a no-op` — e2e/claims.spec.ts:711
    - :717 `toHaveAttribute` expected `'data-code', 'FABESA_OPENED'` _(expression)_
    - :720 `toHaveCount` expected `0` _(literal)_
    - :721 `toHaveAttribute` expected `'data-code', 'FABESA_OPENED'` _(expression)_
    - :724 `toBeVisible` expected _no expected value_ _(none)_
    - :725 `toHaveCount` expected `0` _(literal)_
- `resealing changes the ciphertext and the candidate cap fails closed before decryption` — e2e/claims.spec.ts:728
    - :735 `toHaveText` expected `before` _(expression)_
    - :739 `toHaveAttribute` expected `'data-code', 'CANDIDATE_LIMIT_EXCEEDED'` _(expression)_
    - :740 `toContainText` expected `'Candidate 33'` _(literal)_
    - :741 `toContainText` expected `'45 possible pairs'` _(literal)_
    - :742 `toBeVisible` expected _no expected value_ _(none)_
- `RW15 decentralized multi-authority claims` — e2e/claims.spec.ts:746
- `same-GID keys open, while the strongest raw cross-GID pool fails cryptographically` — e2e/claims.spec.ts:747
    - :752 `toHaveAttribute` expected `'data-rw15-ready', 'true'` _(expression)_
    - :758 `toBeVisible` expected _no expected value_ _(none)_
    - :762 `toEqual` expected `['Hospital', 'Board']` _(expression)_
    - :766 `toHaveLength` expected `2` _(literal)_
    - :767 `toBe` expected `authorityFingerprints[1]` _(expression)_
    - :771 `toHaveAttribute` expected `'data-code', 'RW15_SAME_GID_OPENED'` _(expression)_
    - :772 `toHaveAttribute` expected `'data-policy-satisfied', 'true'` _(expression)_
    - :773 `toHaveAttribute` expected `'data-recovered-matches', 'true'` _(expression)_
    - :774 `toHaveAttribute` expected `'data-aead-accepted', 'true'` _(expression)_
    - :775 `toContainText` expected `'Exact canonical GID: gid:alice'` _(literal)_
    - :776 `toContainText` expected `'Selected rows: 1, 2'` _(literal)_
    - :777 `toContainText` expected _no expected value_ _(none)_
    - :786 `expect` expected _no expected value_ _(none)_
    - :787 `toBe` expected `Number(samePairing?.[1]) * 3` _(expression)_
    - :788 `toBe` expected _no expected value_ _(none)_
    - :794 `toHaveAttribute` expected `'data-code', 'RW15_CROSS_GID_TAG_REJECTED'` _(expression)_
    - :799 `toHaveAttribute` expected `'data-policy-satisfied', 'true'` _(expression)_
    - :800 `toHaveAttribute` expected `'data-recovered-matches', 'false'` _(expression)_
    - :801 `toHaveAttribute` expected `'data-aead-accepted', 'false'` _(expression)_
    - :802 `toContainText` expected `'Structural reconstruction: satisfied'` _(literal)_
    - :803 `toContainText` expected _no expected value_ _(none)_
    - :806 `toContainText` expected `'Doctor@Hospital / gid:bob'` _(literal)_
    - :807 `toContainText` expected `'Cardiology@Board / gid:eve'` _(literal)_
    - :814 `expect` expected _no expected value_ _(none)_
    - :815 `toBe` expected `Number(crossPairing?.[1]) * 3` _(expression)_
    - :816 `toBe` expected _no expected value_ _(none)_
- `one compromised issuer breaks only its own boundary, and Board remains required` — e2e/claims.spec.ts:821
    - :830 `toHaveAttribute` expected `'data-code', 'RW15_ONE_AUTHORITY_COMPROMISED'` _(expression)_
    - :831 `toHaveAttribute` expected `'data-own-policy-opened', 'true'` _(expression)_
    - :832 `toHaveAttribute` expected `'data-cross-policy-opened', 'false'` _(expression)_
    - :833 `toHaveAttribute` expected `'data-board-still-required', 'true'` _(expression)_
    - :834 `expect` expected _no expected value_ _(none)_
    - :837 `toHaveAttribute` expected _no expected value_ _(none)_
    - :841 `toContainText` expected `'Doctor@Hospital / gid:mallory'` _(literal)_
    - :842 `toContainText` expected `'Hospital-only policy: opened by compromised issuer'` _(literal)_
    - :843 `toContainText` expected `'Hospital AND Board policy: Board still required'` _(literal)_
    - :844 `toContainText` expected `'1 selected row × 3 pairing terms; 3 actual'` _(literal)_
- `the RW15 compiler preserves repeated logical attributes and states the proof boundary` — e2e/claims.spec.ts:847
    - :853 `toHaveAttribute` expected `'data-rw15-repeat-used-rows', '1,3'` _(expression)_
    - :862 `toEqual` expected `[` _(expression)_
    - :868 `toHaveLength` expected `2` _(literal)_
    - :869 `toBe` expected `false` _(expression)_
    - :870 `toContainText` expected `'one STUDENT@UT key reconstructs with rows 1, 3'` _(literal)_
    - :874 `toContainText` expected _no expected value_ _(none)_
    - :877 `toContainText` expected `'challenge matrix of at most q × q'` _(literal)_
    - :878 `toContainText` expected _no expected value_ _(none)_
    - :881 `toContainText` expected _no expected value_ _(none)_
    - :884 `toContainText` expected _no expected value_ _(none)_
    - :887 `toContainText` expected _no expected value_ _(none)_
    - :890 `toContainText` expected _no expected value_ _(none)_
    - :893 `toContainText` expected _no expected value_ _(none)_
    - :896 `toHaveAttribute` expected _no expected value_ _(none)_
    - :900 `toHaveAttribute` expected _no expected value_ _(none)_
- `bounded epoch-gating and owner-assisted rewrap claims` — e2e/claims.spec.ts:907
- `the lifecycle distinguishes current access, retained history, and rollback freshness` — e2e/claims.spec.ts:908
    - :912 `toHaveAttribute` expected _no expected value_ _(none)_
    - :918 `toBeVisible` expected _no expected value_ _(none)_
    - :921 `toHaveAttribute` expected `'data-code', 'OPENED'` _(expression)_
    - :922 `toHaveAttribute` expected `'data-epoch', '1'` _(expression)_
    - :923 `toHaveAttribute` expected `'data-opened', 'true'` _(expression)_
    - :924 `toHaveAttribute` expected `'data-checkpoint', 'epoch-1'` _(expression)_
    - :925 `toContainText` expected `'retained epoch-1 material still opens'` _(literal)_
    - :928 `toHaveAttribute` expected `'data-code', 'POLICY_UNSATISFIED'` _(expression)_
    - :929 `toHaveAttribute` expected `'data-epoch', '2'` _(expression)_
    - :930 `toHaveAttribute` expected `'data-opened', 'false'` _(expression)_
    - :931 `toHaveAttribute` expected `'data-key-issued', 'false'` _(expression)_
    - :932 `toContainText` expected `'HOLDER_REVOKED'` _(literal)_
    - :933 `toContainText` expected `'withholds an entire new randomized FAME key'` _(literal)_
    - :936 `toHaveAttribute` expected `'data-code', 'OPENED'` _(expression)_
    - :937 `toHaveAttribute` expected `'data-epoch', '2'` _(expression)_
    - :938 `toHaveAttribute` expected `'data-opened', 'true'` _(expression)_
    - :943 `toHaveText` expected `'Doctor:1, Access epoch 2:1'` _(literal)_
    - :944 `toContainText` expected `'not an independently updateable epoch component'` _(literal)_
    - :947 `toHaveAttribute` expected `'data-code', 'OPENED'` _(expression)_
    - :948 `toHaveAttribute` expected `'data-opened', 'true'` _(expression)_
    - :949 `toHaveAttribute` expected `'data-checkpoint', 'none'` _(expression)_
    - :950 `toContainText` expected `'authenticity does not say they are current'` _(literal)_
    - :955 `toHaveAttribute` expected `'data-code', 'ROLLBACK_DETECTED'` _(expression)_
    - :956 `toHaveAttribute` expected `'data-opened', 'false'` _(expression)_
    - :957 `toHaveAttribute` expected `'data-checkpoint', 'current'` _(expression)_
    - :958 `toContainText` expected _no expected value_ _(none)_
- `rewrap preserves payload bytes, exposes both escrow powers, and reports actual work` — e2e/claims.spec.ts:963
    - :970 `toHaveAttribute` expected `'data-code', 'HEADER_REWRAPPED_PAYLOAD_UNCHANGED'` _(expression)_
    - :971 `toHaveAttribute` expected `'data-payload-identical', 'true'` _(expression)_
    - :972 `toHaveAttribute` expected `'data-header-changed', 'true'` _(expression)_
    - :973 `toHaveAttribute` expected `'data-payload-bytes-rewritten', '0'` _(expression)_
    - :976 `toHaveLength` expected `4` _(literal)_
    - :977 `toBe` expected `digestValues[1]` _(expression)_
    - :978 `toBe` expected `digestValues[3]` _(expression)_
    - :983 `expect` expected _no expected value_ _(none)_
    - :984 `expect` expected _no expected value_ _(none)_
    - :987 `toHaveAttribute` expected `'data-code', 'OWNER_AND_AUTHORITY_ESCROW'` _(expression)_
    - :988 `toHaveAttribute` expected _no expected value_ _(none)_
    - :992 `toHaveAttribute` expected _no expected value_ _(none)_
    - :996 `toContainText` expected `'owner capability unwraps the DEK recovery capsule'` _(literal)_
    - :997 `toContainText` expected `'master secret mints a satisfying current key'` _(literal)_
    - :1000 `toHaveCount` expected `14` _(literal)_
    - :1009 `expect` expected _no expected value_ _(none)_
    - :1026 `toBe` expected _no expected value_ _(none)_
    - :1029 `expect` expected _no expected value_ _(none)_
- `the learner-visible scope does not turn the bounded adaptation into a theorem` — e2e/claims.spec.ts:1032
    - :1039 `toContainText` expected `'not RW15'` _(literal)_
    - :1040 `toContainText` expected _no expected value_ _(none)_
    - :1043 `toContainText` expected `'not public ciphertext update'` _(literal)_
    - :1044 `toContainText` expected `'not a FAME/RW15/revocation theorem'` _(literal)_
    - :1045 `toContainText` expected `'owner-secret DEK recovery'` _(literal)_
    - :1051 `toContainText` expected `'retained old key plus retained old header still opens'` _(literal)_
    - :1052 `toContainText` expected `'If storage and its checkpoint roll back together'` _(literal)_
    - :1053 `toContainText` expected _no expected value_ _(none)_
    - :1056 `toContainText` expected _no expected value_ _(none)_
    - :1059 `toContainText` expected _no expected value_ _(none)_
    - :1062 `toContainText` expected _no expected value_ _(none)_
    - :1065 `toContainText` expected _no expected value_ _(none)_
- `structural honesty` — e2e/claims.spec.ts:1071
- `retirement: changing the policy retires every result and says so` — e2e/claims.spec.ts:1072
    - :1075 `toHaveAttribute` expected _no expected value_ _(none)_
    - :1080 `toBeVisible` expected _no expected value_ _(none)_
    - :1088 `toHaveCount` expected `1` _(literal)_
    - :1089 `toContainText` expected `'Result retired'` _(literal)_
    - :1091 `toHaveCount` expected `0` _(literal)_
    - :1094 `toContainText` expected `'Not sealed'` _(literal)_
- `retirement: editing the record discards the envelope and retires stale success` — e2e/claims.spec.ts:1097
    - :1103 `toHaveAttribute` expected `'data-outcome', 'opened'` _(expression)_
    - :1107 `toHaveCount` expected `1` _(literal)_
    - :1108 `toContainText` expected `'Result retired'` _(literal)_
    - :1109 `toContainText` expected `'different plaintext'` _(literal)_
    - :1110 `toHaveCount` expected `0` _(literal)_
    - :1111 `toContainText` expected `'Not sealed'` _(literal)_
- `no-op guard: re-selecting the same policy does not retire a fresh verdict` — e2e/claims.spec.ts:1114
    - :1120 `toHaveAttribute` expected `'data-outcome', 'opened'` _(expression)_
    - :1127 `toHaveCount` expected `0` _(literal)_
    - :1128 `toHaveAttribute` expected `'data-outcome', 'opened'` _(expression)_
    - :1129 `toBe` expected `before` _(expression)_
    - :1131 `toBeVisible` expected _no expected value_ _(none)_
    - :1137 `toHaveCount` expected `0` _(literal)_
- `the [hidden] cascade probe: nothing hidden may paint` — e2e/claims.spec.ts:1140
    - :1151 `toEqual` expected `[]` _(expression)_
    - :1158 `toEqual` expected `[]` _(expression)_
    - :1162 `toBeVisible` expected _no expected value_ _(none)_
- `the hero keeps its three text roles distinct` — e2e/claims.spec.ts:1165
    - :1172 `toBe` expected `'Attribute Gate'` _(literal)_
    - :1174 `toBe` expected _no expected value_ _(none)_
    - :1177 `toBe` expected `false` _(expression)_
    - :1179 `toBe` expected `why` _(expression)_
    - :1180 `expect` expected _no expected value_ _(none)_
    - :1181 `expect` expected _no expected value_ _(none)_
    - :1183 `toHaveCount` expected `1` _(literal)_
    - :1184 `toHaveText` expected `title` _(expression)_
- `the page states its own construction and does not claim BSW07` — e2e/claims.spec.ts:1187
    - :1189 `toContainText` expected `'FAME'` _(literal)_
    - :1190 `toContainText` expected `'Why FAME and not the BSW07'` _(literal)_
    - :1192 `toContainText` expected `'assumes a'` _(literal)_
    - :1193 `toContainText` expected `'symmetric'` _(literal)_
    - :1194 `toContainText` expected `'Type-3'` _(literal)_
- `key-policy FAME (Exhibit 12)` — e2e/claims.spec.ts:1205
- `the audit-log grid matches a table written by hand from each analyst policy` — e2e/claims.spec.ts:1206
    - :1209 `toHaveAttribute` expected `'data-kp-ready', 'true'` _(expression)_
    - :1212 `toHaveCount` expected `12, { timeout: 180_000 }` _(expression)_
    - :1221 `toEqual` expected `expected` _(expression)_
    - :1223 `toContainText` expected `'${opened} of 12 cells opened'` _(expression)_
    - :1225 `toHaveText` expected `'yes'` _(literal)_
    - :1226 `toHaveText` expected `'yes'` _(literal)_
    - :1227 `toContainText` expected `'one setup()'` _(literal)_
- `KP collusion: each key is refused by name, the splice passes the policy and fails the tag, and the leftover is recomputed` — e2e/claims.spec.ts:1230
    - :1235 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :1236 `toHaveText` expected `/refused/` _(regex)_
    - :1237 `toHaveText` expected `/refused/` _(regex)_
    - :1238 `toContainText` expected `'ATTR_MISSING'` _(literal)_
    - :1239 `toContainText` expected `'satisfies X AND Z'` _(literal)_
    - :1240 `toContainText` expected `'COLLUSION_BLOCKED'` _(literal)_
    - :1244 `expect` expected _no expected value_ _(none)_
    - :1245 `toBe` expected `predicted` _(expression)_
    - :1246 `toContainText` expected `'equal'` _(literal)_
    - :1250 `toContainText` expected `'The record changed'` _(literal)_
    - :1252 `toHaveText` expected `/refused/, { timeout: 180_000 }` _(expression)_
    - :1253 `toContainText` expected `'GPSW'` _(literal)_
    - :1254 `toHaveCount` expected `0` _(literal)_
    - :1256 `toHaveCount` expected `0` _(literal)_
    - :1257 `toHaveText` expected `/refused/` _(regex)_
- `the one-use cost moves to the ciphertext: k Doctor triples there, k components in a CP key` — e2e/claims.spec.ts:1260
    - :1265 `toHaveText` expected `String(k), { timeout: 180_000 }` _(expression)_
    - :1266 `toHaveText` expected `String(k)` _(expression)_
- `negative claims: the authority still reads, and the page claims no CCA, no revocation and no proof` — e2e/claims.spec.ts:1270
    - :1274 `toContainText` expected `'minted a key on the spot and read the entry', { timeout: 120_000 }` _(expression)_
    - :1277 `toContainText` expected `'No CCA claim'` _(literal)_
    - :1278 `toContainText` expected `'does not revoke anything'` _(literal)_
    - :1279 `toContainText` expected `'The authority can still read everything'` _(literal)_
    - :1280 `toContainText` expected `'the paper does not give that proof'` _(literal)_
- `Fuzzy IBE and GPSW (Exhibit 13)` — e2e/claims.spec.ts:1284
- `the key-per-attribute strawman opens under pooling and reads ALARM; the real scheme does not` — e2e/claims.spec.ts:1285
    - :1288 `expect` expected _no expected value_ _(none)_
    - :1291 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :1292 `toContainText` expected `'ALARM'` _(literal)_
    - :1293 `toContainText` expected `'Alice alone: refused. Bob alone: refused.'` _(literal)_
    - :1297 `toContainText` expected `'Blocked', { timeout: 180_000 }` _(expression)_
    - :1298 `toHaveText` expected `'no'` _(literal)_
    - :1301 `toBe` expected `mixed` _(expression)_
- `Fuzzy threshold on both sides of d, two d-subsets agree, and d above |omega| is refused by name` — e2e/claims.spec.ts:1304
    - :1311 `toContainText` expected `'Opened: 4 features overlap and d = 3', { timeout: 180_000 }` _(expression)_
    - :1314 `expect` expected _no expected value_ _(none)_
    - :1315 `toBe` expected `b` _(expression)_
    - :1316 `toContainText` expected `'identical'` _(literal)_
    - :1318 `toHaveCount` expected `6` _(literal)_
    - :1322 `toHaveCount` expected `0` _(literal)_
    - :1324 `toBeVisible` expected _no expected value_ _(none)_
    - :1326 `toContainText` expected `'Refused: 4 features overlap but d = 5', { timeout: 180_000 }` _(expression)_
    - :1327 `toContainText` expected `'THRESHOLD_NOT_MET'` _(literal)_
    - :1331 `toContainText` expected `'d = 7 is larger than |omega| = 6'` _(literal)_
- `GPSW trees: nested gates open, a reused attribute needs no copies, and malformed or out-of-universe inputs fail closed by name` — e2e/claims.spec.ts:1334
    - :1340 `toContainText` expected `'Opened', { timeout: 180_000 }` _(expression)_
    - :1343 `toBeVisible` expected _no expected value_ _(none)_
    - :1345 `toContainText` expected `'Opened', { timeout: 180_000 }` _(expression)_
    - :1346 `toContainText` expected `'4 leaf components in G2, 2 of them for Doctor'` _(literal)_
    - :1350 `toContainText` expected `'repeats under one gate'` _(literal)_
    - :1354 `toContainText` expected `'k = 3, num = 2'` _(literal)_
    - :1359 `toContainText` expected `'clause 4.2.4.1'` _(literal)_
- `small universe, counted: GPSW grows one G1 element per attribute, FAME does not grow` — e2e/claims.spec.ts:1362
    - :1368 `toHaveText` expected `'${n} G1 + 1 GT', { timeout: 120_000 }` _(expression)_
    - :1371 `toBe` expected `1` _(literal)_
- `the origins scope does not carry the symmetric-group proofs over` — e2e/claims.spec.ts:1374
    - :1378 `toContainText` expected `'does not carry either proof over to the Type-3 placement'` _(literal)_
- `ABAC and the ETSI standards (Exhibit 14)` — e2e/claims.spec.ts:1382
- `ABAC and ABE agree on every attribute set, recomputed from the table, and the differences are measured` — e2e/claims.spec.ts:1383
    - :1386 `toHaveText` expected `'MODELED, NOT CRYPTOGRAPHY'` _(literal)_
    - :1391 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :1394 `toHaveLength` expected `6` _(literal)_
    - :1395 `toEqual` expected `abac` _(expression)_
    - :1396 `toContainText` expected `'agree on all 6'` _(literal)_
    - :1399 `toHaveText` expected `'yes'` _(literal)_
    - :1400 `toHaveText` expected `'no'` _(literal)_
    - :1401 `toHaveText` expected `'permit'` _(literal)_
    - :1402 `toContainText` expected `'deny'` _(literal)_
    - :1403 `toContainText` expected `'old key still decrypts'` _(literal)_
    - :1404 `toHaveText` expected `'no'` _(literal)_
    - :1405 `toContainText` expected `'yes'` _(literal)_
    - :1408 `toHaveCount` expected `0` _(literal)_
    - :1410 `toBeVisible` expected _no expected value_ _(none)_
- `the ETSI clause map claims exactly the three KEMs this lab runs` — e2e/claims.spec.ts:1413
    - :1416 `toEqual` expected `['CP-FAME-KEM', 'KP-FAME-KEM', 'KP-GSPW-KEM']` _(expression)_
    - :1418 `toHaveText` expected `'not implemented'` _(literal)_

**Mutation records** (3 file(s)):

- `challenge-mutation-evidence.json` (12499 bytes)
- `scripts/challenge-mutations.mjs` (9544 bytes)
- `scripts/mutations.mjs` (13893 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 64422 bytes):

```markdown
**Encrypt to a policy instead of to a person, test collusion resistance, split issuance across independent authorities, and see what an honest revocation overlay must still do.**

[Live demo](https://systemslibrarian.github.io/crypto-lab-attribute-gate/) · one of the browser demos in the [Crypto Lab](https://crypto-lab.systemslibrarian.dev/) suite.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-attribute-gate/blob/HEAD/README.md

---

## Factor Forge

- **slug**: `crypto-lab-factor-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-factor-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-factor-forge/
- **commit_sha**: `e4c08803a0a93b45e8553ffca153233332cfaa07` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: Factor Forge  — _read from index.html_

**Subtitle**: Classical integer factorization · Pollard → ECM → QS  — _read from index.html_

**Description**: Race seven real factoring algorithms against one BigInt N, watch each one succeed or give up, and see the exact structural property of N that decided it — a small factor, a narrow |p − q|  — _read from index.html_

**Why it matters**: There is no single "factoring algorithm" — there is a family of them, each waiting for a different mistake. Every rule in RSA key generation exists to close one of these doors. Quantum computers already exist. Even a fault-tolerant machine can be too small or slow for Q-Day, when a quantum computer could break a system like RSA at real key sizes.  — _read from index.html_

**Card copy**: Run seven classical factoring methods on the same integer, then use the Python Challenge to recover factors from close-prime or smooth p−1 toy keys. A successful small split does not show that general production RSA is broken.

**Chips**: Pollard Rho · Lenstra ECM · Quadratic Sieve · Fermat

**Implements**: Jacobi symbol `src/factor/bigint.ts:139`, Miller–Rabin `src/factor/primality.ts:52`, Shor's algorithm `src/ui/shor.ts:98`

**Attacks shown**: Birthday bound `src/ui/ladder.ts:95`, Discrete log `src/factor/types.ts:195`, Factoring `src/corpus/verify.ts:1`

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/factor/ecm.ts:11`, Montgomery ladder `src/factor/montgomery.ts:75`, Tonelli–Shanks `src/factor/bigint.ts:158`

**References**: EC point arithmetic, RSA, SHA-256

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-39757-4_17` — first seen README.md:394 (2×)
- `10.1007/BF01933667` — first seen README.md:396 (2×)
- `10.1017/S0305004100049252` — first seen README.md:398 (2×)
- `10.1090/mcom/3134` — first seen README.md:208 (1×)
- `10.1090/S0025-5718-1982-0658227-7` — first seen README.md:399 (2×)
- `10.1109/SFCS.1994.365700` — first seen README.md:400 (2×)
- `10.2307/1971363` — first seen README.md:395 (2×)
- `arXiv 1509.00864` — first seen README.md:429 (1×)
- `doi.org/10.1007/3-540-39757-4_17` — first seen README.md:394 (2×)
- `doi.org/10.1007/BF01933667` — first seen README.md:396 (2×)
- `doi.org/10.1017/S0305004100049252` — first seen README.md:398 (2×)
- `doi.org/10.1090/S0025-5718-1982-0658227-7` — first seen README.md:399 (2×)
- `doi.org/10.1109/SFCS.1994.365700` — first seen README.md:400 (2×)
- `doi.org/10.2307/1971363` — first seen README.md:395 (2×)
- `ePrint 2012/064` — first seen README.md:412 (1×)
- `eprint.iacr.org/2012/064` — first seen README.md:412 (1×)
- `eprint.iacr.org/2023/026` — first seen README.md:200 (3×)
- `EUROCRYPT 84` — first seen README.md:421 (2×)
- `FIPS 186-4` — first seen README.md:187 (3×)
- `FIPS 186-5` — first seen README.md:194 (2×)

**README — What it does NOT prove**:

```text
- It does not break properly generated RSA. Factor N accepts at most 40 digits
  (~133 bits). Shared Primes accepts generated corpora with 256-, 512- or 1024-bit
  primes: those larger moduli fall only when their public keys share factors.
- The number field sieve is a **pointer, not an implementation**. Every NFS figure on the page is
  the standard `L_N[1/3, 1.923]` cost formula, labelled as a formula.
- There is no quantum simulation. The Shor row is a cost comparison and a link to
  [crypto-lab-shor](https://systemslibrarian.github.io/crypto-lab-shor/), not a computation.
- Miller–Rabin is probabilistic. Below 3.317 × 10²⁴ the base set used here is proven deterministic
  (Sorenson & Webster, *Math. Comp.* 86 (2017)) and the page says so; above it the page says the verdict
  rests on random bases.
- Timings are real `performance.now()` measurements of your browser on your machine. They are
  never extrapolated upward to a larger size.
```

**README — What Can Go Wrong**:

```text
- **Two devices boot with the same seed.** Reused primes let public moduli factor
  each other. Large factors and failed bounded searches do not prevent this.

- **A small prime survives key generation.** Trial division ends it. Under the default bound of
  100,000 this page finds any factor up to about 17 bits instantly.
- **`q` chosen as the next prime after `p`.** Fermat needs about `(p − q)² / (8·√N)` steps, so a
  gap of ten is a couple of steps. The pinned close-primes vector is a 96-bit `N` that falls in
  under a millisecond.
- **`p − 1` built from small primes.** Pollard p−1 walks straight in. Safe primes exist to stop
  exactly this.
- **A safe prime is not enough.** `p = 2q + 1` fixes `p − 1` and leaves `p + 1 = 2(q + 1)`
  arbitrary. The forge's "smooth p+1" target builds a modulus where p−1 fails and p+1 wins.
- **Every rule obeyed.** rho and ECM still factor it at these sizes. Only size defeats them.
- **A trivial `gcd` from the sieve.** About half of all GF(2) dependencies give `x ≡ ±y (mod N)` and
  a useless gcd. The page reports that as a retry and moves to the next dependency rather than
  hiding it.

---
```

**Claims tested** (e2e/claims.spec.ts, 48 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:80
    - :80 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
- `every asset resolves under the Pages project subpath, worker included` — e2e/claims.spec.ts:94
    - :105 `toHaveCount` expected `7` _(literal)_
    - :108 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :116 `expect` expected _no expected value_ _(none)_
    - :118 `expect` expected _no expected value_ _(none)_
    - :122 `toEqual` expected `[]` _(expression)_
    - :123 `toEqual` expected `[]` _(expression)_
    - :124 `toEqual` expected `[]` _(expression)_
    - :129 `toHaveCount` expected `7` _(literal)_
- `C1: the headline claim recomputes from the values on screen` — e2e/claims.spec.ts:132
    - :137 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :142 `expect` expected _no expected value_ _(none)_
    - :145 `toBe` expected `v.n` _(expression)_
    - :149 `toBe` expected `p * q` _(expression)_
- `C1: a verified factorization is announced as verified, in words and in an icon` — e2e/claims.spec.ts:152
    - :156 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :158 `toContainText` expected `'FACTORED — verified'` _(literal)_
    - :159 `toContainText` expected `'✓'` _(literal)_
- `C2: rho reports a step count consistent with sqrt(p), not with N` — e2e/claims.spec.ts:162
    - :172 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :175 `expect` expected _no expected value_ _(none)_
    - :182 `expect` expected _no expected value_ _(none)_
    - :183 `expect` expected _no expected value_ _(none)_
- `C3: p-1 wins on a smooth p-1 and the smoothness re-derives here` — e2e/claims.spec.ts:186
    - :190 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :198 `expect` expected _no expected value_ _(none)_
    - :202 `expect` expected _no expected value_ _(none)_
- `C3 (negative): p-1 FAILS on the safe-prime vector and names the cause` — e2e/claims.spec.ts:205
    - :210 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :211 `toContainText` expected `'GAVE UP'` _(literal)_
    - :212 `toContainText` expected `'smooth'` _(literal)_
    - :215 `expect` expected _no expected value_ _(none)_
    - :216 `expect` expected _no expected value_ _(none)_
- `C4: Fermat wins on close primes with the step count re-derived here` — e2e/claims.spec.ts:219
    - :224 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :228 `expect` expected _no expected value_ _(none)_
    - :229 `toBe` expected `v.q - v.p` _(expression)_
    - :231 `toBe` expected `(v.p + v.q) / 2n - isqrtCeil(v.n)` _(expression)_
- `C4 (negative): Fermat fails inside its cap on balanced primes` — e2e/claims.spec.ts:234
    - :239 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :240 `toContainText` expected `'no square within'` _(literal)_
    - :242 `expect` expected _no expected value_ _(none)_
- `C5: ECM reports a curve order that satisfies Hasse and factors as shown` — e2e/claims.spec.ts:245
    - :249 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :263 `expect` expected _no expected value_ _(none)_
    - :264 `expect` expected _no expected value_ _(none)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :271 `expect` expected _no expected value_ _(none)_
    - :279 `expect` expected _no expected value_ _(none)_
    - :281 `expect` expected _no expected value_ _(none)_
    - :288 `expect` expected _no expected value_ _(none)_
    - :299 `toBe` expected `independent!.map((f) => '${f.prime}^${f.exponent}').join(' ')` _(expression)_
- `C6: the sieve prints an x and y with x^2 = y^2 (mod N) and x != +/- y` — e2e/claims.spec.ts:302
    - :306 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :315 `expect` expected _no expected value_ _(none)_
    - :316 `expect` expected _no expected value_ _(none)_
    - :319 `toBe` expected `(y * y) % v.n` _(expression)_
    - :320 `toBe` expected `y` _(expression)_
    - :321 `toBe` expected `0n` _(expression)_
- `I5: a trivial gcd is reported as a retry, not hidden` — e2e/claims.spec.ts:324
    - :332 `expect` expected _no expected value_ _(none)_
    - :333 `expect` expected _no expected value_ _(none)_
- `every failure path names the actual cause, not a generic error` — e2e/claims.spec.ts:336
    - :342 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :344 `expect` expected _no expected value_ _(none)_
    - :345 `expect` expected _no expected value_ _(none)_
    - :346 `toMatch` expected `/error|undefined|NaN/i` _(regex)_
- `retirement: changing N discards the verdicts AND says so` — e2e/claims.spec.ts:350
    - :355 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :358 `toHaveAttribute` expected `'data-state', 'idle'` _(expression)_
    - :359 `toContainText` expected `'Results retired'` _(literal)_
    - :360 `toContainText` expected `String(a.n)` _(expression)_
- `cancel stops the batch, and nothing publishes a result afterwards` — e2e/claims.spec.ts:369
    - :380 `toHaveAttribute` expected `'data-state', 'busy', { timeout: 60_000 }` _(expression)_
    - :387 `toHaveAttribute` expected `'data-state', 'cancelled'` _(expression)_
    - :388 `toContainText` expected `'CANCELLED'` _(literal)_
    - :395 `toEqual` expected `snapshot` _(expression)_
- `a run in flight when N changes can never be attributed to the new N` — e2e/claims.spec.ts:405
    - :413 `toHaveAttribute` expected `'data-state', 'busy', { timeout: 60_000 }` _(expression)_
    - :416 `toContainText` expected `'still in flight'` _(literal)_
    - :417 `toContainText` expected `'168087653461343538520835907316479739447'` _(literal)_
    - :421 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
    - :422 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :424 `expect` expected _no expected value_ _(none)_
    - :425 `toContainText` expected `'CANCELLED'` _(literal)_
- `a permalink round-trips the experiment` — e2e/claims.spec.ts:428
    - :435 `expect` expected _no expected value_ _(none)_
    - :436 `expect` expected _no expected value_ _(none)_
    - :439 `toHaveValue` expected `String(V('safe-primes').n)` _(expression)_
    - :441 `toHaveValue` expected `'777'` _(literal)_
- `a permalink carrying an out-of-range bound is rejected, not clamped` — e2e/claims.spec.ts:444
    - :449 `toBeVisible` expected _no expected value_ _(none)_
    - :450 `toContainText` expected `'rs=999999999999'` _(literal)_
    - :452 `toHaveValue` expected `'3000000'` _(literal)_
- `an exported run carries the provenance needed to reproduce it` — e2e/claims.spec.ts:455
    - :458 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :468 `toBe` expected `'crypto-lab-factor-forge/run@1'` _(literal)_
    - :469 `toBe` expected `String(V('smooth-pminus1').n)` _(expression)_
    - :470 `toMatch` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :471 `toBe` expected `10000` _(literal)_
    - :472 `expect` expected _no expected value_ _(none)_
    - :474 `toBe` expected `'verified'` _(literal)_
    - :475 `toBe` expected `V('smooth-pminus1').n` _(expression)_
    - :477 `toBe` expected `false` _(expression)_
    - :478 `expect` expected _no expected value_ _(none)_
- `every count on the page agrees with the thing it counts` — e2e/claims.spec.ts:486
    - :490 `expect` expected _no expected value_ _(none)_
    - :491 `toBe` expected `7` _(literal)_
    - :495 `toBe` expected `rows` _(expression)_
    - :503 `toBe` expected `listed` _(expression)_
    - :508 `toBe` expected `cards` _(expression)_
    - :511 `toBe` expected `distinct` _(expression)_
- `a run stopped by its cap is not presented as a timing` — e2e/claims.spec.ts:514
    - :531 `toHaveText` expected `/^cap /` _(regex)_
    - :532 `toHaveClass` expected `/race-time-capped/` _(regex)_
- `no-op guard: re-entering the same N does NOT retire a fresh verdict` — e2e/claims.spec.ts:535
    - :539 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :541 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :542 `toHaveCount` expected `0` _(literal)_
- `changing a bound retires the board too` — e2e/claims.spec.ts:545
    - :548 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :552 `toHaveAttribute` expected `'data-state', 'idle'` _(expression)_
    - :553 `toContainText` expected `'under the previous bounds'` _(literal)_
    - :556 `toHaveAttribute` expected `'data-state', 'fail'` _(expression)_
- `edge cases: a prime N, a perfect power, and an even N each say what they are` — e2e/claims.spec.ts:559
    - :561 `toContainText` expected `'nothing to factor'` _(literal)_
    - :563 `toHaveAttribute` expected `'data-state', 'pass'` _(expression)_
    - :566 `toContainText` expected `'perfect power'` _(literal)_
    - :567 `toContainText` expected `'1000003^2'` _(literal)_
    - :570 `toContainText` expected `'N is even'` _(literal)_
    - :573 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :574 `toContainText` expected `'decimal integer'` _(literal)_
- `the recursive tree splits a three-factor N and names each split` — e2e/claims.spec.ts:577
    - :580 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :583 `expect` expected _no expected value_ _(none)_
    - :585 `toBe` expected `3` _(literal)_
    - :586 `toBe` expected `446536200662911111n` _(expression)_
    - :589 `expect` expected _no expected value_ _(none)_
    - :590 `toBeDisabled` expected _no expected value_ _(none)_
    - :591 `toBeDisabled` expected _no expected value_ _(none)_
- `the recursive tree does not certify a probable-prime leaf above the deterministic bound` — e2e/claims.spec.ts:594
    - :598 `toBeVisible` expected `{ timeout: 120_000 }` _(expression)_
    - :599 `toContainText` expected `'probable-prime evidence rather than a proof of primality'` _(literal)_
    - :600 `toContainText` expected `'each established prime'` _(literal)_
- `pinned labels agree with the measured modulus bit length` — e2e/claims.spec.ts:603
    - :605 `toHaveText` expected `'A 51-bit balanced semiprime — 51-bit N'` _(literal)_
- `negative claim: every rule obeyed, every check green — and it factors anyway` — e2e/claims.spec.ts:619
    - :626 `toBeVisible` expected `{ timeout: 180_000 }` _(expression)_
    - :631 `toHaveCount` expected `4` _(literal)_
    - :632 `toHaveCount` expected `4` _(literal)_
    - :633 `toHaveCount` expected `0` _(literal)_
    - :637 `toBeVisible` expected _no expected value_ _(none)_
    - :638 `toContainText` expected `'does not make N hard to factor'` _(literal)_
    - :639 `toContainText` expected `'Shor'` _(literal)_
    - :642 `toContainText` expected _no expected value_ _(none)_
    - :649 `expect` expected _no expected value_ _(none)_
    - :650 `toBe` expected `BigInt(nText)` _(expression)_
- `the Shor row states plainly that no rule here defends against it` — e2e/claims.spec.ts:653
    - :656 `expect` expected _no expected value_ _(none)_
    - :659 `toBe` expected `6` _(literal)_
    - :660 `toContainText` expected `'None of the six rules'` _(literal)_
    - :662 `toContainText` expected `'retry when r is odd'` _(literal)_
    - :663 `toContainText` expected `'a^(r/2) ≡ -1 mod N'` _(literal)_
    - :664 `toContainText` expected `'Prime powers are detected and handled classically'` _(literal)_
- `trial division caption agrees with the chart values at 8 and 12 bits` — e2e/claims.spec.ts:667
    - :674 `toContainText` expected `String(lower)` _(expression)_
    - :675 `toContainText` expected `String(upper)` _(expression)_
    - :676 `toContainText` expected `'from ${lower} to ${upper} divisions, about ${ratio} times'` _(expression)_
- `the ladder never plots a factor-driven method against the size of N` — e2e/claims.spec.ts:679
    - :682 `toBe` expected `7` _(literal)_
    - :685 `expect` expected _no expected value_ _(none)_
    - :686 `expect` expected _no expected value_ _(none)_
    - :687 `toContainText` expected _no expected value_ _(none)_
    - :690 `expect` expected _no expected value_ _(none)_
    - :691 `expect` expected _no expected value_ _(none)_
    - :694 `expect` expected _no expected value_ _(none)_
    - :695 `expect` expected _no expected value_ _(none)_
    - :697 `toContainText` expected `'Shor'` _(literal)_
    - :699 `expect` expected _no expected value_ _(none)_
    - :700 `expect` expected _no expected value_ _(none)_
- `keyboard focus survives every re-render` — e2e/claims.spec.ts:714
    - :726 `toBeVisible` expected `{` _(expression)_
    - :729 `toBe` expected `'BODY'` _(literal)_
    - :730 `expect` expected _no expected value_ _(none)_
    - :735 `expect` expected _no expected value_ _(none)_
    - :742 `expect` expected _no expected value_ _(none)_
    - :745 `expect` expected _no expected value_ _(none)_
    - :748 `toHaveAttribute` expected `'aria-disabled', 'true'` _(expression)_
    - :749 `toHaveAttribute` expected `'disabled', /.*/` _(expression)_
- `a focused element is never hidden behind the sticky bar` — e2e/claims.spec.ts:757
    - :826 `toEqual` expected `[]` _(expression)_
- `nothing scrolls sideways at 320px, on any tab` — e2e/claims.spec.ts:833
    - :838 `toBe` expected `0` _(literal)_
    - :841 `toBe` expected `0` _(literal)_
- `form controls are 16px on touch, so iOS does not auto-zoom` — e2e/claims.spec.ts:851
    - :860 `expect` expected _no expected value_ _(none)_
    - :864 `toEqual` expected `[]` _(expression)_
- `the viewport meta does not block zooming` — e2e/claims.spec.ts:868
    - :870 `expect` expected _no expected value_ _(none)_
    - :871 `expect` expected _no expected value_ _(none)_
    - :872 `toMatch` expected `/maximum-scale\s*=\s*[12](\.0)?\b/` _(regex)_
- `every terminal run state is announced, and progress is not` — e2e/claims.spec.ts:885
    - :887 `toHaveAttribute` expected `'role', 'status'` _(expression)_
    - :888 `toHaveAttribute` expected `'aria-live', 'polite'` _(expression)_
    - :889 `toHaveAttribute` expected `'aria-atomic', 'true'` _(expression)_
    - :894 `toContainText` expected `'Pollard p-1 factored it'` _(literal)_
    - :897 `expect` expected _no expected value_ _(none)_
    - :898 `toBe` expected `V('smooth-pminus1').n` _(expression)_
    - :902 `toContainText` expected `'Trial division gave up'` _(literal)_
    - :913 `toHaveAttribute` expected `'data-state', 'busy', { timeout: 60_000 }` _(expression)_
    - :916 `toContainText` expected `'%'` _(literal)_
    - :917 `toBe` expected `during` _(expression)_
    - :921 `toContainText` expected `'cancelled'` _(literal)_
- `a batch announces its start and a summary of what won` — e2e/claims.spec.ts:924
    - :928 `toContainText` expected `'finished', { timeout: 180_000 }` _(expression)_
    - :931 `expect` expected _no expected value_ _(none)_
    - :934 `toBe` expected `passes` _(expression)_
- `retiring the board is announced, not just repainted` — e2e/claims.spec.ts:937
    - :941 `toContainText` expected `'were discarded'` _(literal)_
    - :942 `toContainText` expected `String(V('smooth-pminus1').n)` _(expression)_
- `the N field asks a phone for a numeric keyboard` — e2e/claims.spec.ts:946
    - :947 `toHaveAttribute` expected `'inputmode', 'numeric'` _(expression)_
- `all content is inside a landmark, with exactly one banner and one main` — e2e/claims.spec.ts:954
    - :961 `toBe` expected `1` _(literal)_
    - :962 `toBe` expected `1` _(literal)_
    - :964 `toBe` expected `true` _(expression)_
    - :971 `toBe` expected `0` _(literal)_
    - :988 `toContainText` expected `'Corpus ready',{timeout:120000}` _(expression)_
    - :991 `toContainText` expected `'Batch GCD completed',{timeout:120000}` _(expression)_
    - :997 `toHaveText` expected `sharing.length?sharing.join(', '):'none'` _(expression)_
    - :998 `toContainText` expected `'g${i} = ${raw}'` _(expression)_
    - :1000 `toHaveAttribute` expected `'data-compromised',String(expected)` _(expression)_
    - :1002 `toBe` expected `0n` _(expression)_
    - :1003 `toHaveCount` expected `0` _(literal)_
    - :1007 `toEqual` expected `row.map(n=>n.toString(2).length)` _(expression)_
    - :1008 `toEqual` expected `row.map(n=>{const r=p%(n*n);return r===0n?0:r.toString(2).length;})` _(expression)_
    - :1011 `expect` expected _no expected value_ _(none)_
- `corpus public GCD transcript and verified recovery independently match all moduli` — e2e/claims.spec.ts:1015
    - :1016 `toBe` expected `64` _(literal)_
    - :1017 `toContainText` expected `'2016 pairwise comparisons'` _(literal)_
    - :1018 `toBe` expected `before` _(expression)_
    - :1019 `toContainText` expected `'retired'` _(literal)_
- `corpus observed collisions follow the seeded prime model and independent public GCDs` — e2e/claims.spec.ts:1022
    - :1026 `toHaveCount` expected `12` _(literal)_
    - :1027 `toContainText` expected `'Observed seed-draw collision pairs:'` _(literal)_
- `corpus negative claim coexists with four bounded give-ups and a verified factor` — e2e/claims.spec.ts:1030
    - :1031 `toContainText` expected `'Four bounded',{timeout:120000}` _(expression)_
    - :1032 `toContainText` expected `'GAVE UP'` _(literal)_
    - :1033 `toContainText` expected `'Not a perfect power'` _(literal)_
    - :1035 `toBe` expected `0n` _(expression)_
    - :1036 `toContainText` expected `'BOUNDED PER-KEY SEARCHES GAVE UP — AND FACTORED'` _(literal)_
    - :1037 `toBeVisible` expected _no expected value_ _(none)_
- `corpus no-collision repeated-modulus budget and cancellation paths stay honest` — e2e/claims.spec.ts:1040
    - :1041 `toHaveCount` expected `0` _(literal)_
    - :1042 `toContainText` expected `'The same key twice'` _(literal)_
    - :1043 `toContainText` expected `'CORPUS_BUDGET'` _(literal)_
    - :1045 `toContainText` expected `'Cancelled'` _(literal)_
    - :1050 `toContainText` expected `'Cancelled'` _(literal)_
- `corpus export and permalink carry the whole experiment and invalid URLs are refused` — e2e/claims.spec.ts:1053
    - :1056 `toEqual` expected `{K:4,s:3,bits:512,seed:'1234'}` _(expression)_
    - :1057 `toBe` expected `true` _(expression)_
    - :1060 `expect` expected _no expected value_ _(none)_
    - :1061 `toContainText` expected `'Rejected invalid corpus permalink fields'` _(literal)_
- `shape verdicts distinguish inputs below two and probable primes` — e2e/claims.spec.ts:1074
    - :1080 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :1081 `toContainText` expected `'at least 2'` _(literal)_
    - :1082 `toContainText` expected `'peeled off'` _(literal)_
    - :1085 `toHaveAttribute` expected `'aria-invalid', 'false'` _(expression)_
    - :1086 `toContainText` expected `'N is prime'` _(literal)_
    - :1088 `toContainText` expected `'probably prime'` _(literal)_
    - :1089 `toContainText` expected `'nothing to factor'` _(literal)_
- `balanced preset and recursive evidence stay bound to valid current input` — e2e/claims.spec.ts:1092
    - :1095 `toContainText` expected `'51-bit balanced semiprime'` _(literal)_
    - :1102 `toContainText` expected `/N = (3 × 5|5 × 3)/` _(regex)_
    - :1105 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :1106 `expect` expected _no expected value_ _(none)_
    - :1107 `toBeDisabled` expected _no expected value_ _(none)_
    - :1110 `toBeEnabled` expected _no expected value_ _(none)_
    - :1112 `toContainText` expected `'passing the displayed probabilistic Miller-Rabin test'` _(literal)_
    - :1113 `toContainText` expected `'confirmed prime'` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (5555 bytes)
- `mutation-evidence.json` (7973 bytes)
- `scripts/check-challenge-mutations.mjs` (8464 bytes)
- `scripts/check-corpus-mutations.mjs` (4843 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 33352 bytes):

```markdown
Classical integer factorization in the browser — trial division, Fermat, Pollard rho (Brent),
Pollard p−1, Williams p+1, Lenstra ECM and the quadratic sieve, run against a real BigInt `N`,
each one keyed to the structural weakness it exploits.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-factor-forge/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-factor-forge/blob/HEAD/README.md

---

## Sleeve Check

- **slug**: `crypto-lab-sleeve-check`
- **repo**: https://github.com/systemslibrarian/crypto-lab-sleeve-check
- **live**: https://systemslibrarian.github.io/crypto-lab-sleeve-check/
- **commit_sha**: `b080f9ef4a13b8f15ed7c1af7962717446c48b3f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: intermediate  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: Sleeve Check  — _read from index.html_

**Subtitle**: GOST R 34.12-2015 · GOST R 34.11-2012 · π  — _read from index.html_

**Description**: Rebuild the Kuznyechik and Streebog S-box from four recovered constants, diff it against the published table byte for byte, and inspect the coset partition the rebuild exposes.  — _read from index.html_

**Why it matters**: Standards you cannot audit are standards you are trusting on the designer's word. A table of 256 unexplained bytes cannot be argued with — but it can still be checked, and what a check turns up is evidence about how the thing was built.  — _read from index.html_

**Card copy**: GOST published a 256-byte S-box as a bare table. It falls out of four small constants and field arithmetic — evidence about how it was designed, which is not by itself an attack.

**Chips**: Kuznyechik · Streebog · TKlog · AES S-Box

**Implements**: AES `src/gost/aes.ts:32`, Kuznyechik `src/gost/kuznyechik.ts:18`

**Attacks shown**: Discrete log `src/ui/tablePane.ts:258`, Side-channel (unspecified) `README.md:78`

**Comment-only (named in code comments, not executed)**: Streebog `src/gost/aes.ts:10`

**References**: Camellia, Kupyna, SHA-256, SHA-3, Streebog

**Standards body**: GOST, NIST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-030-34578-5_8` — first seen README.md:433 (2×)
- `10.1007/978-3-662-49890-3_15` — first seen README.md:431 (2×)
- `10.17487/RFC6986` — first seen README.md:428 (2×)
- `10.17487/RFC7801` — first seen README.md:429 (2×)
- `10.46586/tosc.v2016.i2.99-124` — first seen README.md:432 (2×)
- `10.46586/tosc.v2019.i1.302-329` — first seen README.md:430 (2×)
- `10.5772/intechopen.70420` — first seen README.md:434 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:435 (2×)
- `ASIACRYPT 2019` — first seen README.md:433 (2×)
- `doi.org/10.1007/978-3-030-34578-5_8` — first seen README.md:433 (2×)
- `doi.org/10.1007/978-3-662-49890-3_15` — first seen README.md:431 (2×)
- `doi.org/10.17487/RFC6986` — first seen README.md:428 (2×)
- `doi.org/10.17487/RFC7801` — first seen README.md:429 (2×)
- `doi.org/10.46586/tosc.v2016.i2.99-124` — first seen README.md:432 (2×)
- `doi.org/10.46586/tosc.v2019.i1.302-329` — first seen README.md:430 (2×)
- `doi.org/10.5772/intechopen.70420` — first seen README.md:434 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:435 (2×)
- `eprint 2016/071` — first seen README.md:415 (1×)
- `eprint 2019/092` — first seen README.md:409 (1×)
- `eprint 2019/528` — first seen README.md:419 (1×)
- `eprint.iacr.org/2016/071` — first seen README.md:415 (1×)
- `eprint.iacr.org/2019/092` — first seen README.md:409 (1×)
- `eprint.iacr.org/2019/528` — first seen README.md:419 (1×)
- `EUROCRYPT 2016` — first seen README.md:122 (6×)
- `FIPS 197` — first seen README.md:59 (13×)
- `RFC 6986` — first seen README.md:14 (11×)
- `RFC 7801` — first seen README.md:13 (43×)
- `RFC6986` — first seen src/gost/reference.ts:42 (1×)
- `RFC7801` — first seen src/gost/kuznyechik.ts:19 (6×)

**README — What Can Go Wrong**:

```text
- **The naive AES comparison is false.** "Each coset fills all but one point of an affine coset
  of some 4-dimensional space" is true of the AES S-box too — a multiplicative
  coset of F\*₁₆ already *is* a 4-dimensional subspace with zero removed,
  inversion permutes those, and the affine layer preserves affine spaces. All 17 of
  AES's cosets pass that test. The real distinction is how many *distinct*
  spaces the landing sets use: π uses 2, AES uses 17. Both permutations cover every output once
  with the image of zero included. Only π has sixteen parallel completed slices. A lab that shipped the naive test would report a contrast that is
  not there, so the tally is what the page counts.
- **The log of the identity element.** In the port, `log_α(1)` must be taken as
  **255, not 0**. Both name the same field element, but with 0 the x = 1 branch
  hands κ an argument outside its 4-bit domain, π(1) comes out 0xFC instead of
  0xEE, and the "permutation" collides with π(0). This is the single easiest
  thing in the lab to get subtly wrong, and `tklog.test.ts` executes the wrong
  branch to prove it.
- **The a = 1 coset is not like the others.** Coset 0 — the subfield's own
  multiplicative group — lands on a coset of the span of the λ vectors rather
  than of F₁₆, and the f ⊕ g split does not hold there. The exhibit says so
  rather than letting the selector imply uniformity.
- **RFC 7801 §4.2 has a typo.** As published it reads `148*delta(a_15) +
  32*delta(a_15)` — a₁₅ twice, a₁₄ never. Erratum **EID 6928** (Technical,
  status *Verified*) corrects the second to a₁₄, and the RFC's own §5 vectors do
  not reproduce without that correction. A separate verified erratum, EID
  4660, is editorial and unrelated: it fixes "belonging to Z" to "belonging to
  Q" in the §3.2 definition of δ.
- **Two fields, and they are not interchangeable.** π is a TKlog over
  F₂[X]/(X⁸+X⁴+X³+X²+1) — Perrin's representation choice, not GOST's, since GOST
  specified no field at all. Kuznyechik's linear layer lives in the *different*
  field of RFC 7801 §3.2, x⁸+x⁷+x⁶+x+1. AES brings a third. Nothing in
  `src/gost/field.ts` has a default modulus.
- **Byte equality identifies the function, not the history.** Two earlier
  decompositions also reproduce π exactly (EUROCRYPT 2016; ToSC 2016(2)), and
  none of the three carries a signature saying which one was run.
```

**Claims tested** (e2e/claims.spec.ts, 35 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:24
    - :24 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:25
    - :25 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:32
    - :32 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:42
    - :42 `toHaveLength` expected `256` _(literal)_
- `the stated Hamming distance equals the number of cells the page painted red` — e2e/claims.spec.ts:51
    - :69 `toBe` expected `painted` _(expression)_
- `the mismatch list names exactly the inputs whose rebuilt byte differs` — e2e/claims.spec.ts:73
    - :77 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :90 `expect` expected _no expected value_ _(none)_
    - :97 `toEqual` expected `actual.slice(0, 48)` _(expression)_
- `the landing set is exactly where the published table sends the selected coset` — e2e/claims.spec.ts:100
    - :105 `toContainText` expected `'coset ${coset}'` _(expression)_
    - :108 `toHaveLength` expected `15` _(literal)_
    - :112 `toEqual` expected `[...landing].sort((a, b) => a - b)` _(expression)_
- `the landing set is the offset XOR the space, both of which the page prints` — e2e/claims.spec.ts:116
    - :124 `toHaveLength` expected `16` _(literal)_
    - :125 `expect` expected _no expected value_ _(none)_
    - :127 `toEqual` expected `[...landing].sort((a, b) => a - b)` _(expression)_
- `the 17 landing sets plus pi(0) tile all 256 outputs exactly once` — e2e/claims.spec.ts:133
    - :141 `toHaveLength` expected `15` _(literal)_
    - :147 `toBe` expected `256` _(literal)_
    - :148 `toBe` expected `256` _(literal)_
- `the space tally counts the distinct spaces the page itself printed` — e2e/claims.spec.ts:151
    - :169 `toBe` expected `expected` _(expression)_
    - :170 `toBe` expected `spaces.size` _(expression)_
- `a broken constant retires the green verdict and the page says what broke` — e2e/claims.spec.ts:176
    - :178 `toContainText` expected `'Hamming distance 0 of 256'` _(literal)_
    - :181 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :182 `toContainText` expected `'Hamming distance 0 of 256'` _(literal)_
    - :183 `toContainText` expected `'s is no longer a permutation of 0..14'` _(literal)_
    - :185 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
- `re-selecting the same coset does not retire a fresh verdict` — e2e/claims.spec.ts:188
    - :193 `toBe` expected `before` _(expression)_
    - :194 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
- `resetting the constants brings the verdicts back, and clears the sticky marks` — e2e/claims.spec.ts:197
    - :200 `toBeVisible` expected _no expected value_ _(none)_
    - :202 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :203 `toHaveCount` expected `0` _(literal)_
- `INV-4: perturbing any one constant makes both INV-2 and INV-3 fail on screen` — e2e/claims.spec.ts:208
    - :220 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :222 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :223 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
- `numeric broken constants still generate and malformed input pauses the comparison` — e2e/claims.spec.ts:227
    - :234 `toHaveCount` expected `256` _(literal)_
    - :236 `toHaveCount` expected `256` _(literal)_
    - :237 `toBeDisabled` expected _no expected value_ _(none)_
    - :239 `toContainText` expected `'Locked until'` _(literal)_
    - :242 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :244 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :245 `toHaveCount` expected `256` _(literal)_
    - :246 `toEqual` expected `[]` _(expression)_
- `hidden panes really are not painted` — e2e/claims.spec.ts:251
    - :261 `toBe` expected `'none'` _(literal)_
    - :262 `toBe` expected `false` _(expression)_
- `4.1d: every check reports success, and the limitation is on screen in that state` — e2e/claims.spec.ts:268
    - :290 `expect` expected _no expected value_ _(none)_
    - :291 `toEqual` expected `[]` _(expression)_
    - :292 `toContainText` expected `'STRUCTURE RECOVERED — AND NOTHING IS BROKEN'` _(literal)_
    - :297 `toBeVisible` expected _no expected value_ _(none)_
    - :298 `toContainText` expected `'It is not an attack'` _(literal)_
    - :299 `expect` expected _no expected value_ _(none)_
- `INV-6: the no-attack finding is attributed to Perrin, not asserted by us` — e2e/claims.spec.ts:305
    - :310 `expect` expected _no expected value_ _(none)_
    - :312 `toMatch` expected `/Perrin|he (has )?(reports|states|found)/i` _(regex)_
- `non-goal: the words backdoor, dishonest and malicious do not appear in shipped copy` — e2e/claims.spec.ts:337
    - :339 `expect` expected _no expected value_ _(none)_
    - :341 `expect` expected _no expected value_ _(none)_
- `INV-8: nothing implies GOST specified a field for pi` — e2e/claims.spec.ts:345
    - :348 `expect` expected _no expected value_ _(none)_
    - :359 `toMatch` expected `bad` _(expression)_
- `the TKlog label ships verbatim, and the recovery is credited to Perrin` — e2e/claims.spec.ts:363
    - :365 `expect` expected _no expected value_ _(none)_
- `the a = 1 coset is named as an exception rather than smoothed over` — e2e/claims.spec.ts:370
    - :372 `expect` expected _no expected value_ _(none)_
    - :373 `toMatch` expected `/f ⊕ g split does not hold/` _(regex)_
- `the AES control does not claim AES has no coset structure` — e2e/claims.spec.ts:376
    - :379 `toMatch` expected `/Every one of AES.s 17 cosets also fills all but one point of an affine coset/` _(regex)_
    - :380 `toMatch` expected `/how many DISTINCT spaces/` _(regex)_
    - :384 `toMatch` expected `/four\s*to seven years after the table was published/` _(regex)_
    - :385 `toMatch` expected `/twenty years/` _(regex)_
- `pi(0) = cstt = FC, checked against the page rather than a comment` — e2e/claims.spec.ts:390
    - :393 `toBe` expected `0xfc` _(expression)_
    - :394 `toHaveValue` expected `hex2(published[0])` _(expression)_
- `the cipher pane names the RFC ciphertext it compared against` — e2e/claims.spec.ts:397
    - :405 `expect` expected _no expected value_ _(none)_
    - :406 `toBe` expected `printed` _(expression)_
    - :407 `toBe` expected `'7f679d90bebc24305a468d42b9d4edcd'` _(literal)_
    - :409 `toContainText` expected _no expected value_ _(none)_
    - :413 `toContainText` expected `'RFC 7801 §5.5 reference trace'` _(literal)_
    - :414 `toContainText` expected `'repository KAT suite separately compares every intermediate'` _(literal)_
    - :415 `toContainText` expected `'matched every RFC 7801 §5 vector'` _(literal)_
- `pane 2 is unreachable until the cipher has been checked` — e2e/claims.spec.ts:420
    - :423 `toContainText` expected `'Locked until the cipher checks out'` _(literal)_
    - :424 `toHaveCount` expected `0` _(literal)_
- `pane 3 is unreachable until the table has been rebuilt` — e2e/claims.spec.ts:427
    - :430 `toContainText` expected `'Locked until the table has been rebuilt'` _(literal)_
    - :431 `toHaveCount` expected `0` _(literal)_
- `the probability scale reports the ratio of the two counts it prints` — e2e/claims.spec.ts:434
    - :451 `toBe` expected `Number(value)` _(expression)_
    - :453 `toBeCloseTo` expected `shown, 1` _(expression)_
    - :454 `toContainText` expected _no expected value_ _(none)_
    - :457 `toContainText` expected _no expected value_ _(none)_
- `every dated record entry cites a primary source beside it` — e2e/claims.spec.ts:472
    - :477 `expect` expected _no expected value_ _(none)_
    - :482 `expect` expected _no expected value_ _(none)_
    - :484 `toBe` expected `'https:'` _(literal)_
    - :485 `expect` expected _no expected value_ _(none)_
- `each named technical claim carries a link where it is made` — e2e/claims.spec.ts:490
    - :506 `toHaveCount` expected `1` _(literal)_
    - :507 `expect` expected _no expected value_ _(none)_
- `the errata are cited where the L coefficients are discussed` — e2e/claims.spec.ts:514
    - :519 `toHaveCount` expected `1` _(literal)_
    - :520 `toHaveCount` expected `1` _(literal)_
    - :521 `toHaveCount` expected `1` _(literal)_
    - :523 `toContainText` expected `'editorial and unrelated'` _(literal)_
- `the bibliography lists every source the page can cite, with no orphans` — e2e/claims.spec.ts:526
    - :532 `expect` expected _no expected value_ _(none)_
    - :533 `toBe` expected `listed.length` _(expression)_
    - :548 `toEqual` expected `[]` _(expression)_
    - :553 `toHaveLength` expected `listed.length` _(expression)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :560 `expect` expected _no expected value_ _(none)_
    - :561 `expect` expected _no expected value_ _(none)_
- `source links open safely and are not identified by colour alone` — e2e/claims.spec.ts:564
    - :568 `expect` expected _no expected value_ _(none)_
    - :578 `toEqual` expected `[]` _(expression)_
- `editing a constant retires the standing verdict, and the page says so` — e2e/claims.spec.ts:583
    - :598 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :608 `expect` expected _no expected value_ _(none)_
    - :621 `toBe` expected `fromPane2` _(expression)_
    - :622 `expect` expected _no expected value_ _(none)_
- `a retired summary does not retire the sourced record below it` — e2e/claims.spec.ts:634
    - :642 `toHaveAttribute` expected `'data-tone', 'fail'` _(expression)_
    - :643 `toHaveCount` expected `3` _(literal)_
    - :644 `toHaveCount` expected `12` _(literal)_
    - :645 `toBeVisible` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `scripts/mutation-ledger.json` (13425 bytes)
- `scripts/mutation.mjs` (10935 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 29530 bytes):

```markdown
Rebuild the Kuznyechik and Streebog S-box from four recovered constants and
watch it match the published table byte for byte.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-sleeve-check/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-sleeve-check/blob/HEAD/README.md

---

## MGM Mode

- **slug**: `crypto-lab-mgm-mode`
- **repo**: https://github.com/systemslibrarian/crypto-lab-mgm-mode
- **live**: https://systemslibrarian.github.io/crypto-lab-mgm-mode/
- **commit_sha**: `c1768a309ec008b075a1d56380dc865cef41e478` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #9f88ff
- **MISSING FIELDS**: verification

**Name (H1)**: MGM Mode  — _read from index.html_

**Subtitle**: Multilinear Galois Mode · RFC 9058 · Magma and Kuznyechik  — _read from index.html_

**Description**: Seal a message with MGM over a 64-bit or a 128-bit GOST cipher, then take the tag apart block by block: every block gets its own authentication coefficient Hi  — _read from index.html_

**Why it matters**: MGM is the authenticated encryption behind Russia's GOST suites for TLS 1.3 (RFC 9367). It answers GCM's best-known structural weaknesses differently, and its 64-bit Magma form shows in real numbers why a small block forces a short key life.  — _read from index.html_

**Card copy**: MGM, the GOST authenticated-encryption mode (RFC 9058), over Magma and Kuznyechik: a separate authentication coefficient per block instead of GCM's single H, every RFC test value checked, nonce reuse, and why 64-bit blocks re-key sooner.

**Chips**: MGM · Magma · Kuznyechik · RFC 9058

**Implements**: Kuznyechik `src/cipher/kuznyechik.ts:140`, Magma `src/cipher/magma.ts:33`, MGM `src/mgm/mgm.ts:53`

**Attacks shown**: Birthday bound `README.md:92`, Nonce reuse `README.md:70`

**Comment-only (named in code comments, not executed)**: Toy SPN `src/cipher/kuznyechik.ts:4`

**References**: AES, AES-GCM, Camellia, GHASH, SHA-256, Streebog, TLS 1.3

**Standards body**: GOST

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-540-30556-9_27` — first seen README.md:161 (2×)
- `10.1007/978-3-662-49890-3_15` — first seen README.md:166 (2×)
- `10.1145/2976749.2978423` — first seen README.md:163 (2×)
- `10.17487/RFC7801` — first seen README.md:165 (2×)
- `10.17487/RFC8891` — first seen README.md:164 (2×)
- `10.17487/RFC9058` — first seen README.md:159 (2×)
- `doi.org/10.1007/978-3-540-30556-9_27` — first seen README.md:161 (2×)
- `doi.org/10.1007/978-3-662-49890-3_15` — first seen README.md:166 (2×)
- `doi.org/10.1145/2976749.2978423` — first seen README.md:163 (2×)
- `doi.org/10.17487/RFC7801` — first seen README.md:165 (2×)
- `doi.org/10.17487/RFC8891` — first seen README.md:164 (2×)
- `doi.org/10.17487/RFC9058` — first seen README.md:159 (3×)
- `ePrint 2016/475` — first seen README.md:162 (2×)
- `ePrint 2019/123` — first seen README.md:160 (2×)
- `eprint.iacr.org/2016/475` — first seen README.md:162 (2×)
- `eprint.iacr.org/2019/123` — first seen README.md:160 (2×)
- `EUROCRYPT 2016` — first seen README.md:166 (2×)
- `RFC 5830` — first seen README.md:47 (3×)
- `RFC 7801` — first seen README.md:16 (13×)
- `RFC 7836` — first seen README.md:132 (2×)
- `RFC 8891` — first seen README.md:15 (17×)
- `RFC 9058` — first seen README.md:3 (65×)
- `RFC 9367` — first seen README.md:20 (12×)
- `rfc7801` — first seen README.md:16 (1×)
- `rfc8891` — first seen README.md:15 (1×)
- `rfc9058` — first seen README.md:8 (22×)
- `rfc9367` — first seen README.md:20 (1×)
- `SP 800-38D` — first seen src/mgm/compare.ts:5 (1×)

**Stated limitations (page)**:

- _(caveat, index.html)_ A teaching demo, not production crypto. The ciphers and the mode are implemented here in plain TypeScript so every value can be shown; they are not constant-time and have not been reviewed for side channels. RFC 9058 is an Independent Submission published for information: it records a Russian national standard and is not an IETF recommendation.

**README — What Can Go Wrong**:

```text
- **Repeating an ICN under one key.** The encryption counter depends only on the key and the ICN, so the keystream
  repeats and `C1 ⊕ C2 = P1 ⊕ P2`. MGM still verifies both messages; nothing it checks is wrong. (Exhibit 4.)
- **Encrypting too much under one key with a 64-bit block.** At 32 GiB under one Magma key the confidentiality bound
  exceeds 1 and guarantees nothing; the same volume under Kuznyechik leaves it near 2^-64. (Exhibit 5.)
- **Empty A and empty P together.** RFC 9058 section 6 forbids it: the tag would no longer depend on the nonce. The lab
  refuses it rather than computing it.
- **Not a forgery demo.** GCM's nonce reuse leaks `H`; MGM encrypts its sum before output, and this lab demonstrates
  no forgery against it.
```

**Claims tested** (e2e/claims.spec.ts, 29 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toHaveAttribute` expected `'data-verdict', 'sealed'` _(expression)_
- `Exhibit 3: the page agrees with RFC 9058, value by value` — e2e/claims.spec.ts:46
- `${v.cipher} example ${v.example}: every computed value equals the RFC's` — e2e/claims.spec.ts:48
    - :55 `toHaveCount` expected `expected.length` _(expression)_
    - :60 `toEqual` expected `expected` _(expression)_
    - :61 `toHaveAttribute` expected `'data-verdict', 'rfc-all-match'` _(expression)_
    - :62 `toContainText` expected `'${expected.length} of ${expected.length}'` _(expression)_
- `Exhibit 2: one H versus one H_i per block` — e2e/claims.spec.ts:67
- `the GCM column is powers of the single H, re-derived here` — e2e/claims.spec.ts:68
    - :73 `expect` expected _no expected value_ _(none)_
    - :78 `toBe` expected `toHex(acc)` _(expression)_
- `the MGM column is all distinct, as the summary says` — e2e/claims.spec.ts:82
    - :85 `toBe` expected `mgm.length` _(expression)_
    - :86 `toContainText` expected `'all ${mgm.length} coefficients are distinct'` _(expression)_
- `each step of the walk: H_i (x) block and the running sum, re-derived here` — e2e/claims.spec.ts:89
    - :101 `toBe` expected `toHex(product)` _(expression)_
    - :103 `toBe` expected `toHex(sum)` _(expression)_
    - :106 `toBe` expected `blocks.length - 1` _(expression)_
    - :107 `toHaveCount` expected `1` _(literal)_
- `the length block encodes |A| and |C| in bits, from what the test typed` — e2e/claims.spec.ts:110
    - :115 `toBe` expected `enc.encode(aad).length * 8` _(expression)_
    - :116 `toBe` expected `enc.encode(pt).length * 8` _(expression)_
- `Exhibit 1: seal, open, tamper` — e2e/claims.spec.ts:120
- `verify and open returns exactly the plaintext that was typed` — e2e/claims.spec.ts:121
    - :126 `toHaveAttribute` expected `'data-verdict', 'verified'` _(expression)_
    - :127 `toHaveText` expected `'P = "a fresh message for the round trip"'` _(literal)_
- `one flipped bit of ${part} is rejected and releases no plaintext` — e2e/claims.spec.ts:131
    - :136 `toBe` expected `hexOf(before.ct)` _(expression)_
    - :137 `toBe` expected `before.tag` _(expression)_
    - :139 `toHaveAttribute` expected `'data-verdict', 'rejected'` _(expression)_
    - :140 `toContainText` expected `'No plaintext is released'` _(literal)_
    - :141 `toHaveText` expected `''` _(literal)_
- `the empty-A-and-empty-P input RFC 9058 forbids is refused, and says why` — e2e/claims.spec.ts:145
    - :150 `toHaveAttribute` expected `'data-verdict', 'refused'` _(expression)_
    - :151 `toContainText` expected `'RFC 9058 section 6'` _(literal)_
    - :152 `toBeHidden` expected _no expected value_ _(none)_
- `an ICN with its top bit set is refused` — e2e/claims.spec.ts:155
    - :159 `toHaveAttribute` expected `'data-verdict', 'refused'` _(expression)_
    - :160 `toContainText` expected `'top bit'` _(literal)_
- `editing an input retires the seal and says so; re-choosing the same tag length does not` — e2e/claims.spec.ts:163
    - :167 `toHaveAttribute` expected `'data-verdict', 'sealed'` _(expression)_
    - :170 `toHaveAttribute` expected `'data-verdict', 'retired'` _(expression)_
    - :171 `toContainText` expected `'retired'` _(literal)_
    - :172 `toBeHidden` expected _no expected value_ _(none)_
- `Exhibit 4, the negative claim: VERIFIED — AND LEAKED` — e2e/claims.spec.ts:176
- `both messages verify, the limitation is on screen, and message 2 is read without the key` — e2e/claims.spec.ts:177
    - :183 `toHaveAttribute` expected `'data-verdict', 'verified-and-leaked'` _(expression)_
    - :185 `toHaveText` expected `'✓ message 1 verifies'` _(literal)_
    - :186 `toHaveText` expected `'✓ message 2 verifies'` _(literal)_
    - :188 `toBeVisible` expected _no expected value_ _(none)_
    - :191 `toContainText` expected `'confidentiality for two messages that share an ICN under one key'` _(literal)_
    - :192 `toContainText` expected `'Both still decrypt and verify'` _(literal)_
    - :193 `toContainText` expected `'nothing it checks is wrong'` _(literal)_
    - :197 `toBe` expected `p2.slice(0, recovered.length)` _(expression)_
    - :198 `toHaveText` expected `'"${recovered}"'` _(expression)_
- `the control: with distinct ICNs the xor relation is gone` — e2e/claims.spec.ts:201
    - :205 `toHaveAttribute` expected `'data-verdict', 'no-leak'` _(expression)_
    - :208 `toBe` expected `xp` _(expression)_
- `the [hidden] probe: the reuse result is genuinely not painted before a run` — e2e/claims.spec.ts:211
    - :214 `expect` expected _no expected value_ _(none)_
- `Exhibit 5: the limits are the RFC formulas, not prose` — e2e/claims.spec.ts:218
- `the displayed bounds equal 3(s + 4q)^2 / 2^n recomputed here` — e2e/claims.spec.ts:219
    - :229 `expect` expected _no expected value_ _(none)_
- `the RFC 9058 section 4.1 length rule is applied per message, not per key` — e2e/claims.spec.ts:233
    - :242 `toBe` expected `perMessage >= limitBytes[n]` _(expression)_
    - :246 `toBe` expected `'false'` _(literal)_
    - :247 `toBe` expected `'false'` _(literal)_
    - :252 `toBe` expected `'true'` _(literal)_
- `records per TLSTREE key equal 2^(trailing zeros of the C_3 printed beside them)` — e2e/claims.spec.ts:256
    - :259 `toHaveCount` expected `4` _(literal)_
    - :264 `toBe` expected `2 ** z` _(expression)_
    - :267 `toHaveText` expected `'0xffffffffffffff80'` _(literal)_
- `Exhibit 6: a different S-box is a different cipher` — e2e/claims.spec.ts:271
- `the reference is RFC 8891 A.4, and a swap changes the ciphertext` — e2e/claims.spec.ts:272
    - :274 `toHaveText` expected `'4ee901e5c2d8ca3d'` _(literal)_
    - :277 `toMatch` expected `/^[0-9a-f]{16}$/` _(regex)_
    - :278 `toBe` expected `'4ee901e5c2d8ca3d'` _(literal)_
    - :279 `toHaveAttribute` expected `'data-verdict', 'different-cipher'` _(expression)_
- `honest scoping is on the page` — e2e/claims.spec.ts:283
- `the Independent Submission status and the not-AES-GCM note are visible` — e2e/claims.spec.ts:284
    - :286 `toContainText` expected `'Independent Submission'` _(literal)_
    - :287 `toContainText` expected `'not AES-GCM'` _(literal)_
    - :288 `toContainText` expected `'claims no forgery'` _(literal)_
- `receiver clears the last result on manual changes and enforces the chosen tag size` — e2e/claims.spec.ts:292
    - :297 `toHaveAttribute` expected `'data-verdict', 'verified'` _(expression)_
    - :299 `toHaveAttribute` expected `'data-verdict', 'pending'` _(expression)_
    - :300 `expect` expected _no expected value_ _(none)_
    - :305 `toContainText` expected `'must be exactly 16 hex digits'` _(literal)_
    - :306 `expect` expected _no expected value_ _(none)_
    - :310 `toHaveAttribute` expected `'data-verdict', 'verified'` _(expression)_
- `message count updates the block budget and a partial plaintext takes one block` — e2e/claims.spec.ts:313
    - :316 `toContainText` expected `'no positive message size'` _(literal)_
    - :318 `toHaveValue` expected `'10'` _(literal)_
    - :319 `toContainText` expected `'1.0 bytes each'` _(literal)_
    - :321 `toHaveAttribute` expected `'data-log2', log2.toFixed(2)` _(expression)_
- `missing published intermediate cannot count as a full reference match` — e2e/claims.spec.ts:324
    - :330 `toBe` expected `true` _(expression)_
    - :336 `toHaveAttribute` expected `'data-verdict', 'rfc-mismatch'` _(expression)_
    - :337 `toContainText` expected `'39 of 40'` _(literal)_
    - :338 `toContainText` expected `'Missing RFC value'` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (17329 bytes)
- `scripts/challenge-mutations.mjs` (11734 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutations.mjs` (6507 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 16518 bytes):

```markdown
**Multilinear Galois Mode (RFC 9058) over Magma and Kuznyechik, in the browser, with every intermediate value shown and checked.**
```

Full README: https://github.com/systemslibrarian/crypto-lab-mgm-mode/blob/HEAD/README.md

---

## Function Key

- **slug**: `crypto-lab-function-key`
- **repo**: https://github.com/systemslibrarian/crypto-lab-function-key
- **live**: https://systemslibrarian.github.io/crypto-lab-function-key/
- **commit_sha**: `5a1f0f00bcc79c587eb982dbb71f668cc865ff5e` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #ffb84d
- **MISSING FIELDS**: verification

**Name (H1)**: Function Key  — _read from index.html_

**Subtitle**: Inner-product functional encryption · DDH (ABDP15) · ristretto255  — _read from index.html_

**Description**: Encrypt a vector, hand out a key that answers one question about it — the weighted sum <x, y>  — _read from index.html_

**Why it matters**: Releasing a statistic without releasing the records is the shape of almost every real data-sharing request, and functional encryption is the version of that with a proof attached rather than a promise. The catch is worth knowing first: the authority issuing those keys is deciding, one key at a time, how much of the plaintext it has already given away — and there is a point past which it has given away all of it.  — _read from index.html_

**Card copy**: Encrypt a vector, issue keys that release weighted sums, then write Python basis queries that recover all four signed coordinates in the bounded Challenge without claiming an ABDP15 break.

**Chips**: ABDP15 IPFE · ristretto255 · Baby-Step Giant-Step · Key Collusion

**Implements**: ABDP15 IPFE `src/crypto/attacks.ts:24`, Baby-step giant-step `src/crypto/dlog.ts:130`, EC point arithmetic `src/crypto/ristretto.ts:80`, ristretto255 `src/crypto/dlog.ts:25`, SHA-512 `src/crypto/prng.ts:47`

**Attacks shown**: Ciphertext malleability `src/ui/stages.ts:1121`, Key recovery `src/challenge/vector-recovery.ts:156`

**References**: BLS signatures, BLS12-381, CKKS, Ed25519, ElGamal, FROST, Hash-to-curve, LWE, MD5, Paillier, RSA, SHA-256, Schnorr, Shamir secret sharing, X3DH

**Standards body**: IETF, NIST

**Implementation**: @noble

**Spec citations, exactly as written**:

- `10.1007/978-3-642-19571-6_16` — first seen README.md:260 (2×)
- `10.1007/978-3-662-46447-2_33` — first seen README.md:256 (2×)
- `10.1007/978-3-662-46447-2_35` — first seen README.md:257 (2×)
- `10.1007/978-3-662-53015-3_12` — first seen README.md:258 (2×)
- `10.1007/978-3-662-54388-7_2` — first seen README.md:263 (2×)
- `10.1090/s0025-5718-1978-0491431-9` — first seen README.md:261 (2×)
- `10.17487/RFC9496` — first seen README.md:262 (2×)
- `doi.org/10.1007/978-3-642-19571-6_16` — first seen README.md:260 (3×)
- `doi.org/10.1007/978-3-662-46447-2_33` — first seen README.md:256 (3×)
- `doi.org/10.1007/978-3-662-46447-2_35` — first seen README.md:257 (2×)
- `doi.org/10.1007/978-3-662-53015-3_12` — first seen README.md:258 (2×)
- `doi.org/10.1007/978-3-662-54388-7_2` — first seen README.md:263 (2×)
- `doi.org/10.1090/s0025-5718-1978-0491431-9` — first seen README.md:261 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:262 (2×)
- `ePrint 2015/017` — first seen README.md:12 (3×)
- `ePrint 2015/608` — first seen src/crypto/ipfe.ts:34 (1×)
- `ePrint 2016/011` — first seen src/crypto/attacks.ts:308 (2×)
- `eprint.iacr.org/2015/017` — first seen README.md:12 (1×)
- `eprint.iacr.org/2016/011` — first seen README.md:259 (2×)
- `RFC 9380` — first seen README.md:294 (3×)
- `RFC 9496` — first seen README.md:14 (23×)
- `rfc9496` — first seen README.md:14 (7×)

**Stated limitations (page)**:

- _(honesty, src/ui/stages.ts)_ ` + `Real` + `ristretto255 via @noble/curves, pinned to RFC 9496 Appendix A` + `ABDP15 Construction 3.1, implemented here` + `Baby-step giant-step with counters for high-level group calls` + `Reconstruction and master-secret recovery in exact arithmetic` + `

**README — What Can Go Wrong**:

```text
**The two honest limits of the construction**, both executable on the page:

1. **The discrete-log bottleneck.** Decryption yields `g^{<x,y>}`; recovering the integer is a
   discrete log, tractable only because the answer is known to be small. Push the answer outside
   the bound and the search **reports failure**. This integer reading relies on the
   lab's small input caps: group elements encode exponents modulo ℓ and cannot distinguish
   arbitrary integers separated by ℓ. ALS16 is where
   that restriction goes, by two routes rather than one: its **LWE**-based schemes evaluate inner
   products **modulo a prime `p`**, and its abstract draws the contrast with this construction in
   those words — ABDP15 is "restricted to evaluations of integer inner products of short integer
   vectors"; and its **Paillier/DCR** solution evaluates them **modulo an RSA integer `N = pq`**.
   Neither is built here.

2. **The functionality itself leaks.** `n` linearly independent outputs *are* `x`. And since
   `sk_y = <s, y>`, `n` independent keys *are* the master secret `s`, with no ciphertext involved.

   **Neither breaks the scheme, and the reason is precise.** ABDP15's security game constrains key
   queries to vectors `y` with `<x₀, y> = <x₁, y>`. If `n` independent such queries are allowed,
   then `x₁ − x₀` is orthogonal to a basis, so `x₀ = x₁` — there is no pair of distinct messages
   left to distinguish, and the game is vacuous at that point rather than lost. The limit is in
   **what was authorized**, not in the proof. What this does *not* say: it is not an argument that
   ABDP15 is adaptively secure. Its own constructions are proved only against selective
   adversaries — ALS16's abstract says so in those words — and adaptive security for this
   functionality arrived in 2016 from two directions, ALS16 and ABCP16 (the ABDP15 authors' own
   follow-up), both of which give NEW constructions rather than re-proving this one. So the scope
   is exact: this scheme is not proven adaptively secure, and adaptively secure IPFE under the
   same assumptions is not an open problem. Nor is any of it an argument that collusion is
   harmless in a deployment — an authority that issues `n` independent keys has given away `s`,
   which is a key-management fact no proof can help with.

**The negative claim**, with a reachable state in which every check the page performs reports
success and the property is violated anyway:

> **ABDP15 ciphertexts are additively malleable: this scheme gives no integrity, so anyone can
> turn a ciphertext of `x` into a valid ciphertext of `x + x′` without any key, and decryption
> cannot tell.**

Multiply two ciphertexts componentwise — no key required — and the product is a well-formed
encryption of the sum under randomness `r + r′`. Decryption succeeds, the answer is
arithmetically correct, and no check fails, because **there is no integrity check here to fail.**
The absence of a failure code is the exhibit. ABDP15 claims CPA security and nothing more;
inventing an error code to look thorough would teach the opposite of the lesson.

**A subtler one, worth knowing:** with *exactly* `n` independent keys the system is square and
invertible, so **every** output vector is consistent with exactly one `x`. A corrupted output
therefore moves the recovered `x` silently rather than producing a contradiction — and in the
lab's own fixture the wrong answer is still integral, so integrality is not a reliable tell.
Detecting corruption needs redundancy: more than `n` observations. Both cases are pinned in
`src/crypto/attacks.test.ts`.

**And one about the tests themselves.** Exhibit 6 ships a fixture that is **wrong on purpose** —
it claims 16 where its own `x` and `y` give 15 — rendered as a row like any other and asserted to
be reported as failing. A table that has only ever been seen agreeing is not evidence: if every
row passed, a change forcing the comparison always-true would look identical from the page. Do
not "fix" t
```

**Claims tested** (e2e/claims.spec.ts, 41 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:52
    - :52 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:53
    - :53 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:54
    - :54 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:60
    - :60 `toHaveCount` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:62
    - :62 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:83
    - :83 `toHaveText` expected `'Function Key'` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:84
    - :84 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:85
    - :85 `toEqual` expected `[]` _(expression)_
- `Invariant 1: the answer on screen is the integer dot product of the vectors on screen` — e2e/claims.spec.ts:92
    - :111 `expect` expected _no expected value_ _(none)_
    - :115 `toBe` expected _no expected value_ _(none)_
    - :118 `toBe` expected `'ok'` _(literal)_
- `the authority column comes from decryptions, not from the input field` — e2e/claims.spec.ts:130
    - :135 `toBe` expected `'(${x.join(', ')})'` _(expression)_
    - :136 `toBe` expected `'ok'` _(literal)_
    - :149 `toBe` expected _no expected value_ _(none)_
    - :154 `toBe` expected `x[i]` _(expression)_
    - :161 `toBe` expected `'(${fromTable.join(', ')})'` _(expression)_
    - :166 `toBe` expected `'(${x.join(', ')})'` _(expression)_
    - :167 `toBe` expected `'ok'` _(literal)_
    - :177 `toContainText` expected _no expected value_ _(none)_
    - :180 `toBe` expected `'fail'` _(literal)_
    - :185 `toBe` expected `'ok'` _(literal)_
    - :186 `toContainText` expected _no expected value_ _(none)_
- `the staged decrypt recovers an integer only after its search runs` — e2e/claims.spec.ts:196
    - :200 `toHaveCount` expected `1` _(literal)_
    - :201 `toHaveCount` expected `0` _(literal)_
    - :202 `toHaveCount` expected `0` _(literal)_
    - :207 `toHaveCount` expected `1` _(literal)_
    - :208 `toContainText` expected _no expected value_ _(none)_
    - :211 `toHaveCount` expected `0` _(literal)_
    - :212 `expect` expected _no expected value_ _(none)_
    - :215 `toMatch` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :217 `toHaveText` expected `'15'` _(literal)_
    - :221 `toContainText` expected _no expected value_ _(none)_
    - :224 `toBe` expected _no expected value_ _(none)_
    - :230 `toBe` expected `element` _(expression)_
    - :231 `expect` expected _no expected value_ _(none)_
- `the staged decrypt resets when the question changes — no stale answer` — e2e/claims.spec.ts:234
    - :237 `toHaveCount` expected `1` _(literal)_
    - :242 `toHaveCount` expected `1` _(literal)_
    - :243 `toHaveCount` expected `0` _(literal)_
    - :244 `toHaveCount` expected `0` _(literal)_
    - :247 `toBe` expected _no expected value_ _(none)_
    - :253 `toHaveCount` expected `1` _(literal)_
    - :255 `toHaveCount` expected `1` _(literal)_
    - :258 `toHaveCount` expected `1` _(literal)_
- `Invariant 3: below the answer, the search refuses and prints no integer` — e2e/claims.spec.ts:261
    - :265 `toBe` expected `15n` _(expression)_
    - :271 `toContainText` expected `'OUTSIDE that range'` _(literal)_
    - :276 `expect` expected _no expected value_ _(none)_
    - :277 `toHaveCount` expected `0` _(literal)_
    - :278 `toHaveCount` expected `1` _(literal)_
    - :280 `toHaveCount` expected `1` _(literal)_
    - :283 `toMatch` expected `/\d/` _(regex)_
    - :284 `expect` expected _no expected value_ _(none)_
    - :289 `toBe` expected `expected` _(expression)_
- `background cost measurement preserves a reader-opened disclosure and keyboard focus` — e2e/claims.spec.ts:292
    - :324 `toBeVisible` expected _no expected value_ _(none)_
    - :326 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :327 `toBeVisible` expected _no expected value_ _(none)_
    - :328 `expect` expected _no expected value_ _(none)_
    - :329 `toHaveText` expected `'-25'` _(literal)_
- `Invariant 3: the boundary table is right at +/-B and +/-(B+1), both directions` — e2e/claims.spec.ts:332
    - :341 `toHaveCount` expected `4` _(literal)_
    - :344 `toBe` expected _no expected value_ _(none)_
    - :347 `toBe` expected `'ok'` _(literal)_
    - :349 `toBe` expected `'-25'` _(literal)_
    - :350 `toBe` expected `'ok'` _(literal)_
- `Invariant 4: the chart plots MEASURED runs, and they match the closed form` — e2e/claims.spec.ts:357
    - :362 `toHaveAttribute` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :385 `toBe` expected `measured` _(expression)_
    - :386 `toBeCloseTo` expected `2 * Math.sqrt(width), 1` _(expression)_
    - :387 `toBeCloseTo` expected `measured / Math.sqrt(width), 3` _(expression)_
    - :392 `expect` expected _no expected value_ _(none)_
    - :394 `expect` expected _no expected value_ _(none)_
    - :395 `expect` expected _no expected value_ _(none)_
    - :399 `expect` expected _no expected value_ _(none)_
    - :400 `expect` expected _no expected value_ _(none)_
    - :403 `toBe` expected `'ok'` _(literal)_
    - :404 `toBeCloseTo` expected `spread, 2` _(expression)_
- `Invariant 4: the chart marks the bound the slider is on, and the row agrees` — e2e/claims.spec.ts:407
    - :411 `toHaveAttribute` expected _no expected value_ _(none)_
    - :419 `toHaveCount` expected `1` _(literal)_
    - :422 `expect` expected _no expected value_ _(none)_
    - :430 `toHaveCount` expected `1` _(literal)_
    - :431 `toHaveCount` expected `0` _(literal)_
    - :439 `expect` expected _no expected value_ _(none)_
- `Stage 3: every request ORDER is truthful at every rank` — e2e/claims.spec.ts:446
    - :464 `toHaveCount` expected `k + 1` _(expression)_
    - :470 `toBe` expected `'ok'` _(literal)_
    - :471 `toBe` expected `'ok'` _(literal)_
    - :472 `toBe` expected `'ok'` _(literal)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :477 `expect` expected _no expected value_ _(none)_
    - :481 `toBe` expected `b` _(expression)_
    - :483 `expect` expected _no expected value_ _(none)_
    - :484 `toBe` expected `'ok'` _(literal)_
    - :486 `toHaveCount` expected `0` _(literal)_
- `Stage 3: the matrix reports what each key bought, and the ranks add up` — e2e/claims.spec.ts:492
    - :497 `toHaveCount` expected `k + 1` _(expression)_
    - :503 `toBe` expected `k + 1` _(expression)_
    - :505 `toBe` expected `4` _(literal)_
    - :511 `toBe` expected `rank` _(expression)_
- `Stage 3: returning the keys retires the reconstruction, and re-returning is a no-op` — e2e/claims.spec.ts:515
    - :522 `expect` expected _no expected value_ _(none)_
    - :526 `toHaveCount` expected `0` _(literal)_
    - :527 `toHaveCount` expected `0` _(literal)_
    - :528 `expect` expected _no expected value_ _(none)_
    - :532 `expect` expected _no expected value_ _(none)_
    - :533 `toHaveCount` expected `0` _(literal)_
- `Stage 4: a rank-deficient set is refused, with the rank shown and no s printed` — e2e/claims.spec.ts:540
    - :544 `expect` expected _no expected value_ _(none)_
    - :548 `toHaveCount` expected `i + 1` _(expression)_
    - :552 `expect` expected _no expected value_ _(none)_
    - :553 `expect` expected _no expected value_ _(none)_
    - :554 `toHaveCount` expected `0` _(literal)_
    - :556 `toMatch` expected `/s recovered/i` _(regex)_
- `Stage 4: the policy gate blocks the key that completes a basis until overridden` — e2e/claims.spec.ts:559
    - :565 `toHaveCount` expected `i + 1` _(expression)_
    - :570 `expect` expected _no expected value_ _(none)_
    - :571 `toContainText` expected _no expected value_ _(none)_
    - :574 `toBeDisabled` expected _no expected value_ _(none)_
    - :575 `toHaveCount` expected `0` _(literal)_
    - :579 `expect` expected _no expected value_ _(none)_
    - :581 `expect` expected _no expected value_ _(none)_
- `Stage 4: the forged key decrypts a fresh ciphertext, and the scoping survives` — e2e/claims.spec.ts:584
    - :594 `toBe` expected `'ok'` _(literal)_
    - :595 `toBe` expected `'ok'` _(literal)_
    - :596 `toBe` expected _no expected value_ _(none)_
    - :605 `expect` expected _no expected value_ _(none)_
    - :606 `toBe` expected `scalars[1]` _(expression)_
    - :611 `expect` expected _no expected value_ _(none)_
    - :612 `expect` expected _no expected value_ _(none)_
    - :613 `toMatch` expected `/only constrains keys/i` _(regex)_
- `the fixtures table prints both values on EVERY row and reports the wrong one failing` — e2e/claims.spec.ts:620
    - :632 `toBe` expected `7` _(literal)_
    - :639 `toBe` expected `''` _(literal)_
    - :640 `toBe` expected `''` _(literal)_
    - :641 `toBe` expected `dotProduct(x, y)` _(expression)_
    - :643 `toBe` expected `agrees ? 'pass' : 'fail'` _(expression)_
    - :644 `toBe` expected `agrees ? 'ok' : 'fail'` _(expression)_
    - :648 `toBe` expected `1` _(literal)_
    - :650 `toBe` expected `'wrong-on-purpose'` _(literal)_
    - :651 `toBe` expected `'15'` _(literal)_
    - :652 `toBe` expected `'16'` _(literal)_
- `4.1d negative claim: every check is green AND the property is violated anyway` — e2e/claims.spec.ts:655
    - :664 `expect` expected _no expected value_ _(none)_
    - :665 `toMatch` expected `/no integrity/i` _(regex)_
    - :666 `toMatch` expected `/decryption cannot tell/i` _(regex)_
    - :667 `toBeVisible` expected _no expected value_ _(none)_
    - :668 `expect` expected _no expected value_ _(none)_
    - :673 `toBe` expected `'ok'` _(literal)_
    - :686 `toBe` expected `expectedSum` _(expression)_
    - :687 `toBe` expected `original` _(expression)_
    - :690 `toMatch` expected `/absence of a failure code is the exhibit/i` _(regex)_
- `4.1d: the honesty panel scopes what is NOT built and names the selective/adaptive gap` — e2e/claims.spec.ts:693
    - :698 `toMatch` expected `/selective/i` _(regex)_
    - :699 `toMatch` expected `/ALS16/` _(regex)_
    - :700 `toMatch` expected `/Paillier/` _(regex)_
    - :701 `toMatch` expected `/not production/i` _(regex)_
- `Invariant 2: a fresh encryption changes every ciphertext component` — e2e/claims.spec.ts:708
    - :711 `toBe` expected `'info'` _(literal)_
    - :720 `toBe` expected `'ok'` _(literal)_
    - :721 `toBe` expected `'ok'` _(literal)_
    - :723 `toBe` expected `'ok'` _(literal)_
    - :728 `toBe` expected `5` _(literal)_
    - :729 `expect` expected _no expected value_ _(none)_
- `Invariant 2: the decrypted element is UNCHANGED by re-encryption — the r cancels` — e2e/claims.spec.ts:732
    - :744 `toBe` expected `element` _(expression)_
- `URL hashes address stages, and back/forward move between them` — e2e/claims.spec.ts:751
    - :752 `toHaveAttribute` expected _no expected value_ _(none)_
    - :758 `toBe` expected `'#accumulate'` _(literal)_
    - :761 `toBe` expected `'#cross'` _(literal)_
    - :765 `toHaveAttribute` expected _no expected value_ _(none)_
    - :769 `expect` expected _no expected value_ _(none)_
    - :772 `toHaveAttribute` expected _no expected value_ _(none)_
    - :779 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
    - :780 `expect` expected _no expected value_ _(none)_
    - :784 `toHaveAttribute` expected _no expected value_ _(none)_
    - :788 `expect` expected _no expected value_ _(none)_
- `the pager walks every stage forward and back` — e2e/claims.spec.ts:791
    - :800 `toBeDisabled` expected _no expected value_ _(none)_
    - :803 `toHaveAttribute` expected _no expected value_ _(none)_
    - :808 `toBeDisabled` expected _no expected value_ _(none)_
    - :811 `toHaveAttribute` expected _no expected value_ _(none)_
    - :816 `toBeDisabled` expected _no expected value_ _(none)_
- `[hidden] means hidden: no class rule outranks the UA rule` — e2e/claims.spec.ts:819
    - :832 `toEqual` expected `[]` _(expression)_
    - :835 `toBeHidden` expected _no expected value_ _(none)_
    - :836 `expect` expected _no expected value_ _(none)_
    - :840 `toHaveCount` expected `0` _(literal)_
- `cross-check: the dimension select changes the vectors and both columns follow` — e2e/claims.spec.ts:847
    - :852 `toHaveCount` expected `Number(n)` _(expression)_
    - :853 `toHaveCount` expected `Number(n)` _(expression)_
    - :857 `toBe` expected `dotProduct(x, y)` _(expression)_
    - :859 `toBe` expected `'(${x.join(', ')})'` _(expression)_
    - :860 `toBe` expected `'ok'` _(literal)_
- `cross-check: the scenario readout agrees with the slider at every stop` — e2e/claims.spec.ts:864
    - :873 `expect` expected _no expected value_ _(none)_
    - :874 `expect` expected _no expected value_ _(none)_
- `edge case 5: the functional key is a canonical scalar mod l` — e2e/claims.spec.ts:878
    - :884 `expect` expected _no expected value_ _(none)_
    - :885 `expect` expected _no expected value_ _(none)_
    - :886 `toBe` expected `'ok'` _(literal)_
    - :887 `toBe` expected _no expected value_ _(none)_
- `input edits and Reset preserve a delayed independent cost sweep` — e2e/claims.spec.ts:929
    - :939 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :940 `toContainText` expected `'8 MEASURED WIDTHS'` _(literal)_
    - :941 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
- `a worker error is unavailable cost evidence, with an explicit retry` — e2e/claims.spec.ts:944
    - :949 `toContainText` expected `'COST EVIDENCE UNAVAILABLE'` _(literal)_
    - :950 `toHaveCount` expected `0` _(literal)_
    - :951 `toContainText` expected `/NaN|Infinity/` _(regex)_
    - :952 `toContainText` expected `'Running without a worker'` _(literal)_
    - :954 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :956 `toHaveText` expected `'15'` _(literal)_
- `a worker error during a search is not an out-of-range verdict` — e2e/claims.spec.ts:959
    - :966 `toContainText` expected `'SEARCH FAILED'` _(literal)_
    - :967 `toHaveCount` expected `0` _(literal)_
    - :968 `toHaveCount` expected `0` _(literal)_
    - :970 `toHaveText` expected `'15'` _(literal)_
- `${mode} cannot receive a complete-evidence verdict` — e2e/claims.spec.ts:974
    - :977 `toContainText` expected `'COST EVIDENCE UNAVAILABLE'` _(literal)_
    - :978 `toHaveCount` expected `0` _(literal)_
    - :979 `toContainText` expected `/NaN|Infinity/` _(regex)_
- `invalid vector edits retire results without changing the input into another number` — e2e/claims.spec.ts:983
    - :989 `toHaveValue` expected `invalid` _(expression)_
    - :990 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :991 `toHaveText` expected `'—'` _(literal)_
    - :992 `toContainText` expected `'Complete the vector entries'` _(literal)_
    - :993 `toHaveCount` expected `0` _(literal)_
    - :995 `toHaveText` expected `'15'` _(literal)_
    - :1001 `toHaveValue` expected `'-3'` _(literal)_
    - :1002 `toHaveText` expected `'3'` _(literal)_
    - :1004 `toHaveText` expected `'3'` _(literal)_
- `an in-flight answer cannot return after a vector field is cleared` — e2e/claims.spec.ts:1007
    - :1015 `toHaveCount` expected `0` _(literal)_
    - :1016 `toHaveText` expected `'—'` _(literal)_
    - :1017 `toContainText` expected `'Complete the vector entries'` _(literal)_

**Mutation records** (3 file(s)):

- `mutation-evidence-challenge.json` (5854 bytes)
- `MUTATIONS.md` (10717 bytes)
- `scripts/check-challenge-mutations.mjs` (9194 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 34070 bytes):

```markdown
**Inner-product functional encryption · DDH (ABDP15) · ristretto255**

Ordinary decryption releases the message. A functional key releases only `<x, y>` — until
enough keys add up to the whole message.
```

Full README: https://github.com/systemslibrarian/crypto-lab-function-key/blob/HEAD/README.md

---

## Locks and Keys

- **slug**: `crypto-lab-locks-and-keys`
- **repo**: https://github.com/systemslibrarian/crypto-lab-locks-and-keys
- **live**: https://systemslibrarian.github.io/crypto-lab-locks-and-keys/
- **commit_sha**: `2a6eb9aff756aa443332902c3bf8947344b61546` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | SIGNATURES  ·  **level**: beginner  ·  **--accent**: #ff6b7f
- **MISSING FIELDS**: verification

**Name (H1)**: Locks and Keys  — _read from index.html_

**Subtitle**: Public and private keys · RSA-OAEP · RSA-PSS  — _read from index.html_

**Description**: Make a key pair. Encrypt and open a note. Then sign it and check the signature.  — _read from index.html_

**Why it matters**: Public-key cryptography uses two separate, mathematically related keys: a public key you share and a private key you keep secret.  — _read from index.html_

**Card copy**: Generate a public key and a separate, mathematically related private key. Encrypt and open a note with RSA-OAEP, then sign and verify with RSA-PSS. Try the wrong key and a changed message. No maths needed.

**Chips**: RSA-OAEP · RSA-PSS · Public-Key Encryption · WebCrypto

**Implements**: RSA `src/crypto/lock.ts:40`, RSA-OAEP `src/crypto/pinned.ts:42`, RSA-PSS `src/crypto/pinned.ts:57`, SHA-256 `src/crypto/pair.ts:35`

**Attacks shown**: _none derived_

**References**: Ed25519, HPKE, ML-KEM, P-256, Schnorr, TLS 1.3

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/3-540-68339-9_34` — first seen README.md:338 (2×)
- `10.1007/bfb0053428` — first seen README.md:336 (2×)
- `10.1007/bfb0055716` — first seen README.md:337 (2×)
- `10.1145/359340.359342` — first seen README.md:335 (2×)
- `10.1145/501983.502013` — first seen README.md:339 (2×)
- `10.17487/RFC8017` — first seen README.md:340 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:341 (2×)
- `10.6028/NIST.FIPS.186-5` — first seen README.md:342 (2×)
- `10.6028/NIST.SP.800-57pt1r5` — first seen README.md:343 (2×)
- `CRYPTO ’98` — first seen README.md:337 (2×)
- `doi.org/10.1007/3-540-68339-9_34` — first seen README.md:338 (2×)
- `doi.org/10.1007/bfb0053428` — first seen README.md:336 (2×)
- `doi.org/10.1007/bfb0055716` — first seen README.md:337 (2×)
- `doi.org/10.1145/359340.359342` — first seen README.md:335 (2×)
- `doi.org/10.1145/501983.502013` — first seen README.md:339 (2×)
- `doi.org/10.17487/RFC8017` — first seen README.md:340 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:341 (2×)
- `doi.org/10.6028/NIST.FIPS.186-5` — first seen README.md:342 (2×)
- `doi.org/10.6028/NIST.SP.800-57pt1r5` — first seen README.md:343 (2×)
- `EUROCRYPT ’94` — first seen README.md:336 (2×)
- `EUROCRYPT ’96` — first seen README.md:338 (2×)
- `FIPS 180-4` — first seen README.md:341 (2×)
- `FIPS 186-5` — first seen README.md:342 (2×)
- `NIST SP 800-57` — first seen README.md:343 (2×)
- `RFC 8017` — first seen README.md:21 (24×)
- `rfc8017` — first seen README.md:130 (1×)

**README — What it does NOT prove**:

```text
The lab declares one **negative claim**, and demonstrates it rather than disclaiming it:

> A note that opens does not tell you who sent it. RSA-OAEP decryption establishes nothing at
> all about the sender: anyone holding the public key can produce a block this private key
> opens, and the block carries no record of who made it.

Step 3's third button reaches a state where **every check the page performs reports success and
the property is violated anyway** — a stranger holding nothing but your public bytes writes a
message you never typed, and your own private key opens it perfectly. The verdict reads
`OPENED — AND UNATTRIBUTED`. There is no failure code to show, because there is no check there
that could fail: the encrypted block has no sender field in it. The absence of a code is the
exhibit. That state is also the reason Step 4 exists, and the page hands you straight to it.

Step 4 then draws the *second* boundary, in the state where a reader is most likely to over-read
a result: a verified signature says the signature matches this note under this public key, and
connecting that to a person needs the separate knowledge that the key is theirs. The page says
so beside the VERIFIED verdict, not in a footnote.

Two things the lab is also explicit about in-page:

- **This is not how most of the web works today.** The padlock story is *literally* true for
  RSA, which is why the lab uses it; the curve-based shape most systems use needs a throwaway
  key pair and a key-derivation step before anything is encrypted. Honest scoping, not an
  apology — a beginner lab that quietly implied RSA is what HTTPS uses would be teaching
  something false in order to be simple.
- **A four-byte fingerprint is not an authentication check.** It exists so Step 3 can show you
  a *different* pair and Step 4 can show you the *same* one, without putting key material on
  screen.
```

**README — What Can Go Wrong**:

```text
- **Handing out the wrong key.** The two keys are not interchangeable, and the page keeps them
  visually distinct throughout for that reason. Publishing a private key is unrecoverable: every
  message ever locked to its partner is open, including ones recorded years ago.
- **Believing a message that decrypts.** The failure this lab is built to prevent. Decryption is
  not authentication, and Step 3 proves it by letting a stranger exercise the gap.
- **Trusting a short fingerprint.** Four bytes is far too few to authenticate anything; the page
  says so where it prints one.
- **Assuming a signature covers intent.** A signature is over particular bytes. Step 4's tamper
  shows that the check cannot even tell you *which* side changed — only that the two no longer
  agree — and nothing in it identifies who did the changing. **Signed Bytes** is the lab about
  the gap between bytes and meaning.
- **Reaching the 190-byte ceiling and padding around it.** RSA encryption of long data by
  chopping it into blocks is a classic and serious mistake. The answer is hybrid encryption.
- **Deterministic padding.** Both schemes here are randomized on purpose — a fresh OAEP seed per
  block and a fresh PSS salt per signature. The unit suite asserts both, because a build in
  which either became deterministic could still pass round-trip tests. Distinct outputs alone
  cannot establish entropy quality. The lab trusts WebCrypto and the platform to generate keys,
  OAEP seeds and PSS salts. It does not attest the provider’s generation process.
```

**Claims tested** (e2e/claims.spec.ts, 37 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:79
    - :79 `expect` expected _no expected value_ _(none)_
- `what the page says on arrival` — e2e/claims.spec.ts:123
- `the note box arrives holding this lab own example sentence` — e2e/claims.spec.ts:124
    - :128 `toHaveValue` expected `'Meet me at the north gate at six.'` _(literal)_
- `the byte limit is one number in three places` — e2e/claims.spec.ts:131
    - :140 `toBe` expected `prose` _(expression)_
    - :141 `toMatch` expected `new RegExp('of ${prose} bytes used$')` _(expression)_
- `the counter counts BYTES, not characters` — e2e/claims.spec.ts:144
    - :152 `toBe` expected `6` _(literal)_
    - :153 `toHaveText` expected _no expected value_ _(none)_
- `an over-budget note is reported in the counter and on the control` — e2e/claims.spec.ts:158
    - :164 `toHaveClass` expected `/over/` _(regex)_
    - :165 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
    - :167 `toHaveClass` expected `/over/` _(regex)_
    - :168 `toHaveAttribute` expected `'aria-invalid', 'false'` _(expression)_
- `the pinned cases report their own count, and it matches the rows` — e2e/claims.spec.ts:171
    - :183 `toBe` expected `rows` _(expression)_
    - :184 `toBe` expected `ok` _(expression)_
    - :185 `toBe` expected `Number(total)` _(expression)_
    - :186 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :194 `expect` expected _no expected value_ _(none)_
    - :195 `expect` expected _no expected value_ _(none)_
    - :196 `toContainText` expected `'${mustRefuse} of the ${rows} are cases'` _(expression)_
- `the pinned source is named on the page, and is not RFC 8017` — e2e/claims.spec.ts:199
    - :204 `expect` expected _no expected value_ _(none)_
    - :205 `toMatch` expected `/The schemes themselves are RFC 8017/` _(regex)_
    - :206 `toMatch` expected `/vectors? from RFC 8017|RFC 8017 test/i` _(regex)_
- `the on-ramp puts the first action near the top` — e2e/claims.spec.ts:209
    - :233 `expect` expected _no expected value_ _(none)_
    - :234 `toHaveAttribute` expected `'href', '#step-1'` _(expression)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :237 `toBeVisible` expected _no expected value_ _(none)_
    - :238 `toHaveCount` expected `0` _(literal)_
- `each step verdict, read off the computed result` — e2e/claims.spec.ts:242
- `Step 1 names the pair it just made, and both keys are described` — e2e/claims.spec.ts:243
    - :248 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :249 `toHaveText` expected `'A PAIR EXISTS'` _(literal)_
    - :257 `toBe` expected `shown` _(expression)_
    - :258 `toBe` expected `294` _(literal)_
    - :259 `toContainText` expected `'294 bytes'` _(literal)_
    - :262 `toHaveText` expected `'Shareable'` _(literal)_
    - :263 `toHaveText` expected `'Stays with you'` _(literal)_
    - :265 `toContainText` expected `'verifies signatures'` _(literal)_
    - :266 `toContainText` expected `'decrypts, and it signs'` _(literal)_
    - :270 `toMatch` expected `/BEGIN (RSA )?PRIVATE KEY/` _(regex)_
- `Step 2 encrypts to the same pair Step 1 made, in one full block` — e2e/claims.spec.ts:273
    - :281 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :282 `toHaveText` expected `'ENCRYPTED'` _(literal)_
    - :284 `toContainText` expected `fingerprint` _(expression)_
    - :290 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :292 `toBe` expected `256` _(literal)_
    - :293 `toContainText` expected `'256 bytes'` _(literal)_
    - :300 `toBe` expected `width - 2 * 32 - 2` _(expression)_
    - :302 `toContainText` expected _no expected value_ _(none)_
    - :309 `expect` expected _no expected value_ _(none)_
    - :310 `toMatch` expected `/does not hide that you sent something/` _(regex)_
- `Step 2 shows both encryptions side by side and compares them for you` — e2e/claims.spec.ts:313
    - :317 `toHaveCount` expected `0` _(literal)_
    - :323 `toHaveCount` expected `2` _(literal)_
    - :325 `toBe` expected `tight(first)` _(expression)_
    - :327 `toContainText` expected _no expected value_ _(none)_
- `an unavailable decrypt operation supplies no wrong-key verdict` — e2e/claims.spec.ts:332
    - :344 `toHaveText` expected `'CHECK UNAVAILABLE'` _(literal)_
    - :346 `toHaveText` expected `'DID NOT OPEN'` _(literal)_
- `Step 3 returns exactly the note that was typed` — e2e/claims.spec.ts:349
    - :359 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :360 `toHaveText` expected `'OPENED'` _(literal)_
    - :364 `toHaveText` expected `typed` _(expression)_
    - :365 `toBe` expected `note` _(expression)_
- `Step 3 wrong key is refused CALMLY, and the page names the cause` — e2e/claims.spec.ts:368
    - :377 `toHaveText` expected `'DID NOT OPEN'` _(literal)_
    - :381 `toHaveAttribute` expected `'data-tone', 'held'` _(expression)_
    - :382 `toContainText` expected `'does not open'` _(literal)_
    - :386 `expect` expected _no expected value_ _(none)_
    - :387 `expect` expected _no expected value_ _(none)_
    - :388 `toContainText` expected `'Nothing went wrong'` _(literal)_
- `Step 4 proves the pair is the SAME pair, then signs and verifies` — e2e/claims.spec.ts:391
    - :401 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :402 `toHaveText` expected `'SAME PAIR'` _(literal)_
    - :409 `toHaveLength` expected `2` _(literal)_
    - :410 `toBe` expected `tight(exports[1])` _(expression)_
    - :411 `toBe` expected `mine` _(expression)_
    - :414 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :415 `toContainText` expected `mine` _(expression)_
    - :421 `toContainText` expected `'still perfectly readable'` _(literal)_
    - :422 `toHaveText` expected _no expected value_ _(none)_
    - :425 `toContainText` expected _no expected value_ _(none)_
    - :431 `toBe` expected `256` _(literal)_
    - :432 `toContainText` expected `'256 bytes'` _(literal)_
    - :436 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
    - :437 `toHaveText` expected `'VERIFIED'` _(literal)_
    - :440 `toHaveCount` expected `1` _(literal)_
    - :441 `toHaveCount` expected `0` _(literal)_
- `Step 4 refuses an edited note, marks the change, and reports it honestly` — e2e/claims.spec.ts:444
    - :454 `toHaveText` expected `'DID NOT VERIFY'` _(literal)_
    - :455 `toHaveAttribute` expected `'data-tone', 'held'` _(expression)_
    - :461 `toHaveLength` expected `2` _(literal)_
    - :466 `toBe` expected `signedText` _(expression)_
    - :467 `toBe` expected `[...signedText].length` _(expression)_
    - :472 `toHaveLength` expected `1` _(literal)_
    - :473 `expect` expected _no expected value_ _(none)_
    - :474 `expect` expected _no expected value_ _(none)_
    - :477 `toHaveCount` expected `1` _(literal)_
    - :479 `toContainText` expected _no expected value_ _(none)_
- `Step 4 scopes what a verified signature establishes` — e2e/claims.spec.ts:484
    - :495 `toBeVisible` expected _no expected value_ _(none)_
    - :496 `toContainText` expected `'really is Maya'` _(literal)_
    - :497 `toContainText` expected `'nothing on this page establishes that'` _(literal)_
    - :498 `toBe` expected `false` _(expression)_
    - :499 `toContainText` expected _no expected value_ _(none)_
- `the page never says signing is the pair run backwards` — e2e/claims.spec.ts:504
    - :522 `expect` expected _no expected value_ _(none)_
    - :527 `toMatch` expected `/the same pair,? backwards/i` _(regex)_
    - :528 `toMatch` expected `/That is all a signature is|not a second system/i` _(regex)_
    - :530 `toContainText` expected `'a different job'` _(literal)_
    - :531 `toContainText` expected _no expected value_ _(none)_
- `a result always describes inputs that are still on screen` — e2e/claims.spec.ts:541
- `a control whose prerequisite is missing is disabled and says what is missing` — e2e/claims.spec.ts:542
    - :551 `toBeEnabled` expected _no expected value_ _(none)_
    - :552 `toBeDisabled` expected _no expected value_ _(none)_
    - :553 `toBeDisabled` expected _no expected value_ _(none)_
    - :554 `toContainText` expected `'Sign the note first'` _(literal)_
    - :556 `toBeDisabled` expected _no expected value_ _(none)_
    - :557 `toContainText` expected `'Lock a note in Step 2 first'` _(literal)_
    - :560 `toBeEnabled` expected _no expected value_ _(none)_
    - :561 `toBeHidden` expected _no expected value_ _(none)_
- `a signature result cannot be applied to text edited during verification` — e2e/claims.spec.ts:564
    - :585 `toHaveAttribute` expected `'data-verification-returned', 'yes'` _(expression)_
    - :586 `toHaveCount` expected `0` _(literal)_
    - :589 `toHaveAttribute` expected `'data-tone', 'held'` _(expression)_
- `editing the note supersedes every result that quoted it` — e2e/claims.spec.ts:592
    - :595 `expect` expected _no expected value_ _(none)_
    - :607 `expect` expected _no expected value_ _(none)_
    - :613 `toBeDisabled` expected _no expected value_ _(none)_
    - :614 `toBeDisabled` expected _no expected value_ _(none)_
    - :616 `toBe` expected `'fresh'` _(literal)_
    - :620 `toHaveText` expected `'OUT OF DATE'` _(literal)_
    - :621 `toContainText` expected `'Encrypt this version again'` _(literal)_
    - :622 `toContainText` expected _no expected value_ _(none)_
- `re-encrypting supersedes the result that opened the previous block` — e2e/claims.spec.ts:627
    - :634 `toBeVisible` expected _no expected value_ _(none)_
    - :636 `toBe` expected `'fresh'` _(literal)_
    - :637 `toBe` expected `'stale'` _(literal)_
- `a new pair supersedes everything downstream of it` — e2e/claims.spec.ts:640
    - :649 `toContainText` expected `before` _(expression)_
    - :652 `toBe` expected `'fresh'` _(literal)_
    - :655 `toBeHidden` expected _no expected value_ _(none)_
    - :656 `toBeDisabled` expected _no expected value_ _(none)_
- `re-entering the SAME note does not supersede a fresh result` — e2e/claims.spec.ts:659
    - :672 `toBe` expected `'fresh'` _(literal)_
    - :673 `toBe` expected `'fresh'` _(literal)_
- `tampering changes one VISIBLE character, even an emoji` — e2e/claims.spec.ts:676
    - :690 `toMatch` expected `/[\uD800-\uDFFF]/` _(regex)_
    - :691 `expect` expected _no expected value_ _(none)_
    - :693 `toBe` expected `[...'Hello \u{1F512}'].length` _(expression)_
    - :694 `toHaveAttribute` expected `'data-tone', 'held'` _(expression)_
- `the reader can tamper by hand, not only by button` — e2e/claims.spec.ts:697
    - :705 `toHaveAttribute` expected `'data-tone', 'held'` _(expression)_
    - :709 `toHaveText` expected `signed` _(expression)_
    - :710 `toHaveValue` expected `signed` _(expression)_
    - :715 `toHaveAttribute` expected `'data-tone', 'pass'` _(expression)_
- `the negative claim: a note that opens does not say who sent it` — e2e/claims.spec.ts:735
- `every check passes, and the message is unattributed anyway` — e2e/claims.spec.ts:736
    - :748 `toBeVisible` expected _no expected value_ _(none)_
    - :754 `toHaveCount` expected `0` _(literal)_
    - :755 `toHaveCount` expected `0` _(literal)_
    - :757 `toHaveAttribute` expected _no expected value_ _(none)_
    - :762 `toHaveText` expected `'OPENED — AND UNATTRIBUTED'` _(literal)_
    - :763 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :764 `toContainText` expected `'Every check this page performs reports success'` _(literal)_
    - :769 `toBe` expected `typed` _(expression)_
    - :770 `expect` expected _no expected value_ _(none)_
    - :775 `toBeVisible` expected _no expected value_ _(none)_
    - :776 `toContainText` expected `'does not tell you who sent it'` _(literal)_
    - :777 `toContainText` expected `'anyone holding the public key'` _(literal)_
    - :778 `expect` expected _no expected value_ _(none)_
    - :784 `toContainText` expected _no expected value_ _(none)_
- `Step 4 is offered as the answer to it, and delivers` — e2e/claims.spec.ts:789
    - :795 `toHaveAttribute` expected `'href', '#step-4'` _(expression)_
    - :796 `toBeVisible` expected _no expected value_ _(none)_
    - :800 `toContainText` expected _no expected value_ _(none)_
- `the signing-role question, kept and scoped` — e2e/claims.spec.ts:806
- `names the keys, and does not call separate signing keys a mistake` — e2e/claims.spec.ts:807
    - :818 `toHaveClass` expected `/pill-bad/` _(regex)_
    - :822 `toContainText` expected `'This demo generated exactly ONE pair'` _(literal)_
    - :823 `toContainText` expected `'Use independent keys for signing and encryption in a new system'` _(literal)_
    - :826 `toHaveClass` expected `/pill-ok/` _(regex)_
    - :827 `toContainText` expected `'The key you keep is the key that signs'` _(literal)_
- `the recap says what each job does not establish` — e2e/claims.spec.ts:831
- `every row names a key and a limit` — e2e/claims.spec.ts:832
    - :835 `toHaveCount` expected `4` _(literal)_
    - :838 `toContainText` expected `'Who sent the note'` _(literal)_
    - :839 `toContainText` expected `'Who sent the note'` _(literal)_
    - :841 `toContainText` expected `'Secrecy'` _(literal)_
    - :842 `toContainText` expected `'Whose key it is'` _(literal)_
- `the closing questions explain the mechanism, not just the answer` — e2e/claims.spec.ts:845
    - :854 `toHaveClass` expected `/pill-bad/` _(regex)_
    - :855 `toContainText` expected `'still perfectly valid and the attribution is still wrong'` _(literal)_
    - :859 `toHaveClass` expected `/pill-ok/` _(regex)_
    - :860 `toContainText` expected `'Verification ties a note to a KEY'` _(literal)_

**Mutation records** (1 file(s)):

- `mutations/mutations.json` (9361 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 26927 bytes):

```markdown
Public and private keys, shown rather than asserted. A real 2048-bit RSA key pair is
generated in your browser; a note is encrypted to the public key with **RSA-OAEP**, opened with
the private key, an unrelated key fails to open it — and then **the same pair does its other
job**, signing and verifying with **RSA-PSS**.

**Live demo:** <https://systemslibrarian.github.io/crypto-lab-locks-and-keys/>

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-locks-and-keys/blob/HEAD/README.md

---

## WEP Crack

- **slug**: `crypto-lab-wep-crack`
- **repo**: https://github.com/systemslibrarian/crypto-lab-wep-crack
- **live**: https://systemslibrarian.github.io/crypto-lab-wep-crack/
- **commit_sha**: `4085ce42db25a309a92cf2e7b9e2989ef993729b` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS | HISTORICAL  ·  **level**: intermediate  ·  **--accent**: #a977f0
- **MISSING FIELDS**: verification

**Name (H1)**: WEP  — _read from src/main.ts_

**Subtitle**: RC4 · WEP integrity failures · PTW key recovery  — _read from src/main.ts_

**Description**: See WEP come apart, one experiment at a time. Inspect real cipher state,  — _read from src/main.ts_

**Why it matters**: A cipher can match every test vector and still sit inside a broken protocol.  — _read from src/main.ts_

**Card copy**: Run real RC4 inside WEP, watch IVs repeat, forge a message by repairing its CRC-32 checksum, and attempt bounded PTW key recovery using only traffic generated in the browser.

**Chips**: RC4 · WEP Protected Bodies · CRC-32 · PTW

**Implements**: CRC-32 `src/wep/crc32.ts:43`, PTW `src/wep/attack/ptw.ts:471`, RC4 `src/rc4/rc4.ts:131`

**Attacks shown**: Birthday bound `README.md:126`, Key recovery `src/main.ts:43`, Known-plaintext attack `src/main.ts:123`, Nonce reuse `src/ui/panel3Collision.ts:339`

**References**: AES, AES-GCM, ChaCha20, GHASH, Shamir secret sharing

**Standards body**: IEEE

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/3-540-45473-X_13` — first seen README.md:400 (2×)
- `10.1007/3-540-45473-X_13.` — first seen README.md:385 (1×)
- `10.1007/3-540-45537-X_1` — first seen README.md:396 (2×)
- `10.1007/978-3-540-77535-5_14` — first seen README.md:398 (2×)
- `10.1007/978-3-662-43933-3_9` — first seen README.md:399 (2×)
- `10.1007/s10623-008-9206-6` — first seen README.md:397 (2×)
- `10.1145/381677.381695` — first seen README.md:395 (2×)
- `10.17487/RFC6229` — first seen README.md:394 (2×)
- `doi.org/10.1007/3-540-45473-X_13` — first seen README.md:400 (2×)
- `doi.org/10.1007/3-540-45537-X_1` — first seen README.md:396 (2×)
- `doi.org/10.1007/978-3-540-77535-5_14` — first seen README.md:398 (2×)
- `doi.org/10.1007/978-3-662-43933-3_9` — first seen README.md:399 (2×)
- `doi.org/10.1007/s10623-008-9206-6` — first seen README.md:397 (2×)
- `doi.org/10.1145/381677.381695` — first seen README.md:395 (3×)
- `doi.org/10.17487/RFC1952` — first seen src/student-challenge.ts:48 (1×)
- `doi.org/10.17487/RFC6229` — first seen README.md:394 (2×)
- `eprint.iacr.org/2007/120` — first seen README.md:369 (2×)
- `RFC 1952` — first seen README.md:376 (2×)
- `RFC 6229` — first seen README.md:26 (32×)
- `RFC 7465` — first seen README.md:62 (6×)
- `rfc1952` — first seen README.md:377 (1×)
- `rfc6229` — first seen README.md:365 (18×)
- `rfc7465` — first seen README.md:367 (3×)

**README — What it does NOT prove**:

```text
- **Not that RC4 is sound.** Passing RFC 6229 vectors establishes agreement with
  a specification. RC4 has cryptographic weaknesses beyond anything WEP does
  with it, and RFC 7465 prohibits RC4 cipher suites in TLS. Nothing here implies
  that fresh keys plus a MAC would rehabilitate RC4 as a modern design choice — panel 1 measures one such weakness, the second-byte bias, live.
- **Not that a patched WEP would be safe.** There is no "secure WEP" setting.
  The separate obligations are sound key and nonce handling, cryptographic
  authentication, and a sound primitive and construction.
- **Not that a passing integrity check means anything about authenticity.**
  That is this lab's stated negative claim, and panel 4 is its evidence:

  > A valid WEP integrity check does not establish that a message is authentic
  > or unmodified.

- WPA/WPA2/WPA3, TKIP, chopchop and fragmentation attacks are outside this
  experiment. **FMS and KoreK are future extensions and are not implemented.**
```

**README — What Can Go Wrong**:

```text
The whole lab is a catalogue of this, but the three failures it demonstrates
directly:

- **A 24-bit IV repeats.** Under uniform random draws a collision arrives at a
  few thousand packets, well before the space is exhausted — the birthday bound,
  not an operator mistake. Two packets under the same IV and key share a
  keystream, so XORing their ciphertexts cancels it and leaves the XOR of the
  plaintexts. (A single uninterrupted counter would behave differently: a 24-bit
  field does not by itself oblige an early collision, the *policy* decides, and
  the page states which policy it used.)
- **An unkeyed checksum cannot authenticate.** CRC-32 with a fixed initial
  register and final XOR is affine at a fixed length, so
  `CRC32(P XOR D) XOR CRC32(P) = CRC32(D) XOR CRC32(zeros(n))` — a correction
  term the attacker computes from `D` alone. Encrypting the ICV does not help:
  the keystream cancels out of the correction too.
- **The IV is part of the RC4 key.** Three bytes of every per-packet key are
  public, which makes the key schedule's statistical weaknesses exploitable.
  PTW votes on the running sums of the secret key bytes, one vote per captured
  packet, and ranks candidates until one validates.
- **The keystream itself is biased.** Even without a repeated IV, RC4's per-position output is not uniform, so a plaintext sent across many sessions leaks through the bias — the broadcast attack in exhibit 6. The defence is not a better IV; it is not using RC4 (RFC 7465).
```

**Claims tested** (e2e/claims.spec.ts, 51 test(s)):

- `panel 1 — the RC4 claims` — e2e/claims.spec.ts:79
- `the vector verdict corresponds to bytes an independent RC4 agrees with` — e2e/claims.spec.ts:80
    - :86 `toBe` expected `24` _(literal)_
    - :94 `toBe` expected `expectedHex` _(expression)_
    - :102 `toBe` expected `24` _(literal)_
    - :109 `toBe` expected `independent` _(expression)_
    - :111 `toContainText` expected `'TEST VECTOR MATCH'` _(literal)_
- `one differing reference row changes the verdict and the reported match count` — e2e/claims.spec.ts:114
    - :120 `expect` expected _no expected value_ _(none)_
    - :124 `toHaveCount` expected `1` _(literal)_
    - :125 `toContainText` expected `'VECTOR MISMATCH'` _(literal)_
    - :126 `toContainText` expected `'23 of 24 tested rows match'` _(literal)_
    - :127 `toContainText` expected `'reproduce exactly'` _(literal)_
- `the vector pass is scoped to correctness and never claims RC4 is secure` — e2e/claims.spec.ts:130
    - :133 `toContainText` expected `'implementation correctness'` _(literal)_
    - :134 `toContainText` expected `'not a statement that RC4 is secure'` _(literal)_
    - :137 `toContainText` expected `'All ${rows} expected-byte rows tested here reproduce exactly'` _(expression)_
    - :139 `toContainText` expected `'${rows} of the 252 rows RFC 6229 publishes'` _(expression)_
    - :140 `toContainText` expected `'across 6 of its 14 keys'` _(literal)_
    - :141 `toContainText` expected `'RC4 secure'` _(literal)_
- `the stepper shows executed state: the keystream matches an independent RC4` — e2e/claims.spec.ts:144
    - :147 `toContainText` expected `'output byte 0'` _(literal)_
    - :152 `toEqual` expected `independent` _(expression)_
    - :153 `toBe` expected `6` _(literal)_
- `a malformed inspection key is refused rather than silently ignored` — e2e/claims.spec.ts:156
    - :160 `toHaveAttribute` expected `'aria-invalid', 'true'` _(expression)_
- `panel 2 — the construction claims` — e2e/claims.spec.ts:164
- `the protected body really is IV || keyId || RC4(payload || ICV)` — e2e/claims.spec.ts:170
    - :175 `toBeVisible` expected _no expected value_ _(none)_
    - :187 `toEqual` expected `expectedBody` _(expression)_
- `the displayed ICV is the CRC of the plaintext, little-endian` — e2e/claims.spec.ts:190
    - :192 `toBeVisible` expected _no expected value_ _(none)_
    - :196 `toBe` expected `0xcbf43926` _(expression)_
    - :197 `toEqual` expected `[0x26, 0x39, 0xf4, 0xcb]` _(expression)_
- `the receiver verdict agrees with the two ICV values it displays` — e2e/claims.spec.ts:200
    - :204 `toBe` expected `computed` _(expression)_
    - :205 `toContainText` expected `'ICV CHECK PASSED'` _(literal)_
- `the RC4 key length is reported separately from the WEP key size` — e2e/claims.spec.ts:208
    - :212 `toHaveLength` expected `16` _(literal)_
    - :213 `toContainText` expected `'16-byte (128-bit) RC4 key'` _(literal)_
    - :214 `toContainText` expected `'104-bit WEP shared key makes a 128-bit RC4 key'` _(literal)_
    - :217 `toBeVisible` expected _no expected value_ _(none)_
    - :219 `toHaveLength` expected `8` _(literal)_
    - :220 `toContainText` expected `'8-byte (64-bit) RC4 key'` _(literal)_
- `the Key ID is not keyed, and lands in the upper two bits` — e2e/claims.spec.ts:223
    - :226 `toBeVisible` expected _no expected value_ _(none)_
    - :229 `toBeVisible` expected _no expected value_ _(none)_
    - :233 `toBe` expected `0x00` _(expression)_
    - :234 `toBe` expected `0xc0` _(expression)_
    - :237 `toEqual` expected `withId0.slice(4)` _(expression)_
- `the wrapper refuses an unsupported shared-key length, and says whose rule it is` — e2e/claims.spec.ts:240
    - :244 `toContainText` expected `'REJECTED BY THE WEP WRAPPER'` _(literal)_
    - :245 `toContainText` expected `'the restriction is WEP’s, not the cipher’s'` _(literal)_
- `the empty key clears the old frame and the selected profile explains its required length` — e2e/claims.spec.ts:248
    - :250 `expect` expected _no expected value_ _(none)_
    - :251 `toContainText` expected `'also requires a nonempty key'` _(literal)_
    - :253 `toContainText` expected `'104-bit WEP profile requires a 13-byte shared key'` _(literal)_
- `changing an input retires the previous output` — e2e/claims.spec.ts:256
    - :261 `toEqual` expected `first` _(expression)_
    - :262 `toContainText` expected `'second message entirely'` _(literal)_
- `panel 3 — the keystream-reuse claims` — e2e/claims.spec.ts:266
    - :270 `toContainText` expected `'NO COLLISION OBSERVED YET'` _(literal)_
    - :275 `toHaveText` expected `'0'` _(literal)_
- `NO COLLISION OBSERVED YET is asserted as an OUTCOME on arrival` — e2e/claims.spec.ts:280
    - :284 `toContainText` expected `'NO COLLISION OBSERVED YET'` _(literal)_
    - :285 `toHaveText` expected `'0'` _(literal)_
    - :286 `toHaveText` expected `'0'` _(literal)_
    - :288 `toHaveCount` expected `0` _(literal)_
- `the collision state flips only once a real repeat exists, and the counters prove it` — e2e/claims.spec.ts:291
    - :294 `toContainText` expected `'IV COLLISION OBSERVED'` _(literal)_
    - :298 `expect` expected _no expected value_ _(none)_
    - :301 `expect` expected _no expected value_ _(none)_
- `the two packets really share an IV under the same key` — e2e/claims.spec.ts:304
    - :308 `toHaveLength` expected `3` _(literal)_
    - :311 `expect` expected _no expected value_ _(none)_
    - :312 `expect` expected _no expected value_ _(none)_
- `the displayed XOR equals an independent XOR of the two true payloads` — e2e/claims.spec.ts:315
    - :325 `toEqual` expected `truthXor` _(expression)_
    - :326 `expect` expected _no expected value_ _(none)_
- `crib bytes are an ASSUMPTION, and the XOR relation is not called recovery` — e2e/claims.spec.ts:329
    - :334 `toContainText` expected `'CANDIDATE BYTES — UNVERIFIED'` _(literal)_
    - :335 `toHaveCount` expected `0` _(literal)_
    - :343 `toHaveLength` expected `assumed.length` _(expression)_
    - :345 `toBe` expected `xor[i]` _(expression)_
- `a revealed check is marked revealed and never counted as recovery` — e2e/claims.spec.ts:349
    - :354 `toBeVisible` expected _no expected value_ _(none)_
    - :356 `toContainText` expected `'revealed, not recovered'` _(literal)_
    - :357 `toContainText` expected `'nothing shown here counts as recovery'` _(literal)_
- `a new session retires the collision verdict` — e2e/claims.spec.ts:360
    - :363 `toContainText` expected `'IV COLLISION OBSERVED'` _(literal)_
    - :365 `toContainText` expected `'NO COLLISION OBSERVED YET'` _(literal)_
    - :366 `toHaveText` expected `'0'` _(literal)_
    - :367 `toHaveCount` expected `0` _(literal)_
- `panel 4 — the forgery claims and the NEGATIVE CLAIM fixture` — e2e/claims.spec.ts:371
- `the negative-claim fixture: every check passes and the property is violated anyway` — e2e/claims.spec.ts:383
    - :389 `toContainText` expected `'ICV CHECK PASSED'` _(literal)_
    - :390 `toContainText` expected `'ICV VALID'` _(literal)_
    - :391 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :396 `toBe` expected `computed` _(expression)_
    - :399 `toContainText` expected `'AND FORGED'` _(literal)_
    - :400 `toContainText` expected _no expected value_ _(none)_
    - :405 `toBe` expected `sent.replace('Sent:', 'Received:')` _(expression)_
    - :406 `expect` expected _no expected value_ _(none)_
    - :407 `expect` expected _no expected value_ _(none)_
    - :412 `toBeVisible` expected _no expected value_ _(none)_
    - :413 `toHaveText` expected _no expected value_ _(none)_
    - :417 `toBe` expected `true` _(expression)_
- `the unrepaired control is REJECTED — and is not the evidence fixture` — e2e/claims.spec.ts:420
    - :422 `toContainText` expected `'ICV CHECK FAILED — REJECTED'` _(literal)_
    - :423 `toHaveAttribute` expected `'data-verdict', 'fail'` _(expression)_
    - :425 `toContainText` expected `'This is a control, not the result'` _(literal)_
- `the repair term is the affine CRC difference, recomputed independently` — e2e/claims.spec.ts:428
    - :430 `toContainText` expected `'AND FORGED'` _(literal)_
    - :434 `toHaveLength` expected `original.length` _(expression)_
    - :445 `toBe` expected `realDifference` _(expression)_
    - :446 `toBe` expected `byIdentity` _(expression)_
    - :449 `toBe` expected `crc32Independent(mask)` _(expression)_
- `the forged body differs from the original in the payload AND the ICV, not the clear prefix` — e2e/claims.spec.ts:452
    - :455 `toHaveLength` expected `original.length` _(expression)_
    - :457 `toEqual` expected `original.slice(0, 4)` _(expression)_
    - :460 `toEqual` expected `original.slice(-4)` _(expression)_
- `a WRONG assumption is still accepted, and the page says why that matters` — e2e/claims.spec.ts:463
    - :465 `toContainText` expected `'ICV VALID'` _(literal)_
    - :467 `toContainText` expected `'was WRONG'` _(literal)_
    - :468 `toContainText` expected `'accepted anyway'` _(literal)_
    - :469 `toContainText` expected `'acceptance says nothing about'` _(literal)_
- `a different-length replacement is refused, not silently padded` — e2e/claims.spec.ts:472
    - :474 `toContainText` expected `'same length'` _(literal)_
    - :475 `toContainText` expected `'affine'` _(literal)_
- `receiver acceptance is scoped to the modelled ICV, not to every layer` — e2e/claims.spec.ts:478
    - :479 `toContainText` expected _no expected value_ _(none)_
- `panel 5 — the PTW recovery claims` — e2e/claims.spec.ts:485
- `NO RUN YET is asserted as an outcome, distinct from a failed attack` — e2e/claims.spec.ts:491
    - :492 `toContainText` expected `'NO RUN YET'` _(literal)_
    - :493 `toContainText` expected _no expected value_ _(none)_
    - :497 `toHaveCount` expected `0` _(literal)_
- `WEP KEY RECOVERED is asserted as an outcome, and the key really matches` — e2e/claims.spec.ts:500
    - :504 `toBeEnabled` expected `{` _(expression)_
    - :512 `toHaveAttribute` expected `'data-verdict', 'alarm'` _(expression)_
    - :516 `toHaveLength` expected `13` _(literal)_
    - :519 `toEqual` expected `truth` _(expression)_
    - :522 `expect` expected _no expected value_ _(none)_
    - :523 `toContainText` expected `'reserved distinct-IV packets'` _(literal)_
    - :525 `toMatch` expected `/NO KEY RECOVERED WITHIN THIS BUDGET/` _(regex)_
    - :526 `toContainText` expected `'does NOT prove'` _(literal)_
- `the displayed counts match the actual events` — e2e/claims.spec.ts:530
    - :534 `toBeEnabled` expected `{` _(expression)_
    - :549 `toBe` expected `20000` _(literal)_
    - :550 `toBe` expected `usable` _(expression)_
    - :551 `toBe` expected `supplied` _(expression)_
    - :554 `expect` expected _no expected value_ _(none)_
    - :555 `expect` expected _no expected value_ _(none)_
    - :557 `toBe` expected `20` _(literal)_
    - :558 `expect` expected _no expected value_ _(none)_
    - :563 `toHaveCount` expected `13` _(literal)_
    - :566 `toBe` expected `voting` _(expression)_
- `the vote tables are labelled as SUMS, not as key bytes` — e2e/claims.spec.ts:570
    - :574 `toBeEnabled` expected `{` _(expression)_
    - :578 `toContainText` expected `'RUNNING TOTAL, not a key byte'` _(literal)_
    - :579 `toContainText` expected `'sum of'` _(literal)_
    - :580 `toContainText` expected `'not a certainty about any single byte'` _(literal)_
    - :581 `toContainText` expected `'evidence, not a probability'` _(literal)_
- `the paper result is reproduced as probabilistic, never as a guarantee` — e2e/claims.spec.ts:584
    - :587 `toContainText` expected `'fewer than 40,000 packets in 50% of cases'` _(literal)_
    - :588 `toContainText` expected `'under its own stated conditions'` _(literal)_
    - :589 `toContainText` expected `'not a guarantee'` _(literal)_
    - :590 `toContainText` expected `'not a benchmark for a browser'` _(literal)_
    - :591 `toContainText` expected `'not a claim about this implementation'` _(literal)_
    - :593 `toContainText` expected `'Measured 2026-10-06'` _(literal)_
    - :595 `toContainText` expected `'20,000'` _(literal)_
- `changing the budget retires a verdict, and re-selecting the same value does not` — e2e/claims.spec.ts:598
    - :602 `toBeEnabled` expected `{` _(expression)_
    - :605 `toBeVisible` expected _no expected value_ _(none)_
    - :609 `toContainText` expected `'NO RUN YET'` _(literal)_
    - :610 `toHaveCount` expected `0` _(literal)_
- `a new session key retires the old verdict` — e2e/claims.spec.ts:613
    - :617 `toBeEnabled` expected `{` _(expression)_
    - :621 `toContainText` expected `'NO RUN YET'` _(literal)_
    - :622 `toHaveCount` expected `0` _(literal)_
- `the attacker boundary is stated, with its honest caveat` — e2e/claims.spec.ts:625
    - :628 `toContainText` expected `'does not receive the shared key'` _(literal)_
    - :629 `toContainText` expected `'checked inside the worker'` _(literal)_
    - :630 `toContainText` expected `'not as a security boundary'` _(literal)_
    - :631 `toContainText` expected `'not a claim that JavaScript can guarantee'` _(literal)_
- `page-wide honesty claims` — e2e/claims.spec.ts:635
- `the scope note names what is real, what is modelled and what it does not prove` — e2e/claims.spec.ts:636
    - :639 `toContainText` expected `'not production crypto'` _(literal)_
    - :640 `toContainText` expected `'WEP protected body'` _(literal)_
    - :641 `toContainText` expected `'Not modelled'` _(literal)_
    - :642 `toContainText` expected `'not a complete on-air frame'` _(literal)_
    - :643 `toContainText` expected `'no capture-file import'` _(literal)_
    - :644 `toContainText` expected `'What it does NOT prove'` _(literal)_
    - :645 `toContainText` expected `'no "secure WEP" setting'` _(literal)_
- `FMS and KoreK are named as NOT implemented` — e2e/claims.spec.ts:648
    - :650 `toContainText` expected `'FMS and KoreK'` _(literal)_
    - :651 `toContainText` expected `'NOT implemented'` _(literal)_
- `the negative claim also appears in the page-wide scope note` — e2e/claims.spec.ts:654
    - :656 `toContainText` expected _no expected value_ _(none)_
- `the scripture footer is present, verbatim and exactly once` — e2e/claims.spec.ts:661
    - :664 `toHaveCount` expected `1` _(literal)_
    - :665 `toHaveText` expected _no expected value_ _(none)_
- `the hero carries three distinct text roles` — e2e/claims.spec.ts:670
    - :672 `toHaveText` expected `'WEP Crack'` _(literal)_
    - :673 `toHaveText` expected _no expected value_ _(none)_
    - :679 `toBe` expected `why` _(expression)_
    - :680 `expect` expected _no expected value_ _(none)_
    - :681 `expect` expected _no expected value_ _(none)_
    - :693 `expect` expected _no expected value_ _(none)_
    - :694 `toBeCloseTo` expected `k/n,8` _(expression)_
    - :695 `toBeCloseTo` expected `ci[0],8` _(expression)_
    - :697 `toHaveAttribute` expected `'data-verdict',excludes?'alarm':'neutral'` _(expression)_
    - :700 `toBe` expected `256` _(literal)_
    - :702 `toBe` expected `n` _(expression)_
    - :703 `toBeCloseTo` expected `ck/n,8` _(expression)_
    - :704 `toBeCloseTo` expected `control[0],8` _(expression)_
    - :705 `toHaveAttribute` expected `'data-verdict','neutral'` _(expression)_
    - :706 `toContainText` expected `control[0]<=1/256&&control[1]>=1/256?'consistent with 1/256':'outside this 95% interval'` _(expression)_
    - :708 `toBe` expected `Number(split[2])` _(expression)_
    - :709 `toHaveAttribute` expected `'data-verdict',Number(split[2])?'alarm':'neutral'` _(expression)_
- `RC4 bias conditioned key and both PRGA frames match an independent cipher` — e2e/claims.spec.ts:713
    - :714 `toBeVisible` expected _no expected value_ _(none)_
    - :715 `toBe` expected `16` _(literal)_
    - :717 `toBe` expected `0` _(literal)_
    - :720 `toEqual` expected `f.s` _(expression)_
    - :721 `toHaveText` expected `'Round ${i}: i=${f.i}; j=${f.j}; S[i]=${f.s[f.i]}; S[j]=${f.s[f.j]}; output index=${f.outIndex}; output byte=${f.out}.'` _(expression)_
    - :723 `toHaveAttribute` expected `'data-verdict','alarm'` _(expression)_
- `RC4 bias negative claim coexists with every verified RFC vector and measured bias` — e2e/claims.spec.ts:726
    - :727 `toHaveValue` expected `'65536'` _(literal)_
    - :728 `toContainText` expected `'Completed 65536',{timeout:120000}` _(expression)_
    - :729 `toBe` expected `65536` _(literal)_
    - :730 `toHaveAttribute` expected `'data-verdict','alarm'` _(expression)_
    - :731 `toContainText` expected `'BIASED'` _(literal)_
    - :733 `toContainText` expected `'TEST VECTOR MATCH'` _(literal)_
    - :734 `toHaveCount` expected `24` _(literal)_
    - :735 `toBeVisible` expected _no expected value_ _(none)_
    - :736 `toHaveText` expected `'Passing the RFC 6229 vectors tested here does not make RC4 a sound cipher: the same verified implementation shows its second byte is zero about twice as often as chance.'` _(literal)_
- `RC4 bias verdict follows the printed interval even when a deterministic fixture is uniform` — e2e/claims.spec.ts:739
    - :746 `expect` expected _no expected value_ _(none)_
    - :751 `toContainText` expected `'Completed 4096'` _(literal)_
    - :752 `toBe` expected `16` _(literal)_
    - :753 `toHaveAttribute` expected `'data-verdict','neutral'` _(expression)_
    - :754 `toBeVisible` expected _no expected value_ _(none)_
    - :755 `expect` expected _no expected value_ _(none)_
    - :756 `toContainText` expected `'PARTIAL'` _(literal)_
- `RC4 bias cancellation on hiding the panel reports actual partial samples` — e2e/claims.spec.ts:759
    - :762 `toContainText` expected `'partial verdict'` _(literal)_
    - :764 `expect` expected _no expected value_ _(none)_
    - :765 `toContainText` expected `'PARTIAL'` _(literal)_
    - :766 `expect` expected _no expected value_ _(none)_
- `broadcast attack: Z2 recovers the plaintext byte; the session sweep climbs; TLS mode cannot use Z2` — e2e/claims.spec.ts:774
    - :781 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :783 `toHaveAttribute` expected `'data-correct', 'true'` _(expression)_
    - :786 `toBe` expected `cells[1]` _(expression)_
    - :787 `toContainText` expected `'recovered from the ciphertext biases alone'` _(literal)_
    - :793 `toBeVisible` expected `{ timeout: 90_000 }` _(expression)_
    - :798 `expect` expected _no expected value_ _(none)_
    - :799 `expect` expected _no expected value_ _(none)_
    - :804 `toMatch` expected `/recovers? every time.{0,40}\b1,?0{3}\b/i` _(regex)_
    - :809 `toBe` expected `100` _(literal)_
    - :813 `toBe` expected `Number(at1k[1])` _(expression)_
    - :819 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :820 `toHaveCount` expected `0` _(literal)_
    - :821 `toContainText` expected `'TLS positions start at 37'` _(literal)_
    - :822 `toContainText` expected `'unable to exploit it'` _(literal)_
    - :825 `expect` expected _no expected value_ _(none)_
    - :829 `toContainText` expected `'measured OFFLINE'` _(literal)_
    - :830 `toContainText` expected `'2^26 sessions'` _(literal)_

**Mutation records** (6 file(s)):

- `extension-mutation-report.json` (5483 bytes)
- `mutation-evidence-challenge.json` (12341 bytes)
- `scripts/challenge-mutations.mjs` (8941 bytes)
- `scripts/check-challenge-mutations.mjs` (6707 bytes)
- `scripts/mutations.mjs` (20703 bytes)
- `src/ui/permutation.ts` (635 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 28605 bytes):

```markdown
Interactive browser demo of **WEP's failure as a system** — hand-rolled RC4 and
CRC-32, the WEP protected-body construction, keystream reuse through a repeated
IV, a forged packet the genuine integrity check accepts, and a real PTW
implementation that recovers the 104-bit shared key from locally generated
traffic.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-wep-crack/
```

Full README: https://github.com/systemslibrarian/crypto-lab-wep-crack/blob/HEAD/README.md

---

## LFSR Forge

- **slug**: `crypto-lab-lfsr-forge`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lfsr-forge
- **live**: https://systemslibrarian.github.io/crypto-lab-lfsr-forge/
- **commit_sha**: `741d0e513b98603ba2ae2e59e80428647b7054aa` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | RANDOMNESS | ATTACKS | HISTORICAL  ·  **level**: intermediate  ·  **--accent**: #f6b556
- **MISSING FIELDS**: why_it_matters, verification

**Name (H1)**: LFSR Forge  — _read from src/main.ts_

**Subtitle**: LFSR · Berlekamp–Massey · Boolean combiners · correlation · cube sums · irregular clocks  — _read from src/main.ts_

**Description**: Reconstruct a generator from observed bits, freeze a prediction, and test how Boolean criteria and clock controls change the inference problem.  — _read from src/main.ts_

**Why it matters**: _MISSING_

**Card copy**: Fit and verify LFSR recurrences, recover tiny Geffe states, inspect real Trivium clocking, audit editable Boolean combiners, execute toy-oracle cube sums that recover affine superpolys, and trace reverse-engineered historical A5/1 majority clocking with a bounded leaked-state completion.

**Chips**: LFSR · Berlekamp–Massey · Geffe Generator · Trivium · Boolean Function Audit · Cube Sums · Superpolys · Historical A5/1 · Majority Clocking

**Implements**: A5/1 `src/a51/a51.ts:125`, Trivium `src/trivium/trivium.ts:29`

**Attacks shown**: Cube attack `src/cube/panel.ts:24`, Key recovery `src/trivium/panel.ts:37`

**Comment-only (named in code comments, not executed)**: SHA-256 `src/trivium/vectors.ts:7`

**References**: BCH, ChaCha20, SHA-256, SNOW 3G, ZUC

**Standards body**: ISO

**Implementation**: hand-rolled TypeScript LFSR, Berlekamp–Massey, Geffe, Trivium, historical A5/1, exact four-input Boolean analysis, toy-oracle cube/superpoly analysis and bounded state completion

**Spec citations, exactly as written**:

- `10.1007/11836810_13` — first seen README.md:147 (2×)
- `10.1007/3-540-39200-9_21` — first seen README.md:146 (2×)
- `10.1007/3-540-44706-7_1` — first seen README.md:149 (2×)
- `10.1007/978-3-642-01001-9_16` — first seen README.md:148 (2×)
- `10.1007/BF02252874` — first seen README.md:145 (2×)
- `10.1109/TC.1985.1676518` — first seen README.md:144 (2×)
- `10.1109/TIT.1969.1054260` — first seen README.md:143 (2×)
- `10.1201/9781439821916` — first seen README.md:150 (2×)
- `doi.org/10.1007/11836810_13` — first seen README.md:147 (2×)
- `doi.org/10.1007/3-540-39200-9_21` — first seen README.md:146 (2×)
- `doi.org/10.1007/3-540-44706-7_1` — first seen README.md:80 (4×)
- `doi.org/10.1007/978-3-642-01001-9_16` — first seen README.md:148 (2×)
- `doi.org/10.1007/BF02252874` — first seen README.md:80 (4×)
- `doi.org/10.1109/18.6037` — first seen README.md:80 (2×)
- `doi.org/10.1109/TC.1985.1676518` — first seen README.md:144 (3×)
- `doi.org/10.1109/TIT.1969.1054260` — first seen README.md:143 (3×)
- `doi.org/10.1109/TIT.1984.1056949` — first seen README.md:80 (2×)
- `doi.org/10.1109/TIT.2006.876253` — first seen README.md:80 (2×)
- `doi.org/10.1201/9781439821916` — first seen README.md:150 (2×)
- `ePrint 2008/385` — first seen README.md:80 (3×)
- `ePrint 2025/1330` — first seen README.md:72 (2×)
- `eprint.iacr.org/2008/385` — first seen README.md:80 (2×)
- `EUROCRYPT 2003` — first seen README.md:80 (3×)
- `EUROCRYPT 2004` — first seen README.md:80 (2×)
- `EUROCRYPT 2009` — first seen README.md:148 (2×)
- `EUROCRYPT 2024` — first seen README.md:72 (2×)
- `eurocrypt2003` — first seen README.md:80 (1×)
- `eurocrypt2004` — first seen README.md:80 (2×)

**README — What Can Go Wrong**:

```text
- A BM fit reproduces supplied bits but can forecast incorrectly on an unseen continuation. `N >= 2L_N` is not, by itself, proof that a hidden generator was identified.
- A 300-bit correlation scan is a finite-budget experiment. No candidate, ties, or a wrong top rank do not certify security. The UI reports actual work, search limits, and checked outcomes.
- Revealed verification bits become observations. New collections retire prior live verdicts; a retry uses the enlarged capture and preserves the earlier run's recorded work.
- The Geffe attack uses known keystream at clock zero and public register structure. It makes no ciphertext-only claim.
- Panel 07's Boolean metrics model independent uniform table inputs. Its LFSR sources are deterministic across time, so the page reports their finite empirical agreement separately from the theoretical Walsh probability.
- The panel-07 scans exhaust only 127 single-register states or 105 state pairs at tiny public degrees. They demonstrate concrete correlations, but are not implementations or performance claims for production fast-correlation attacks.
- Algebraic immunity checks annihilators of `f` and `1+f`; high algebraic immunity does not rule out every low-degree relation used by a fast algebraic attack.
- A public-input cube is valid even when its superpoly is nonlinear. Panel 08's C34 cube is excluded only from this bounded affine solve; nonlinear-superpoly techniques are outside the lesson.
- A full-rank system can encode a corrupted observation. The flipped-C13 case recovers the wrong candidate `000`, which is why the lesson freezes the candidate and checks fresh, disjoint public inputs before comparing ground truth.
- Panel 08's 128 raw preprocessing calls and 16 raw online calls are exact counts for its tiny oracle, not Trivium attack costs. It executes neither the 1,152-round cipher nor the reduced 672-, 735-, and 767-round variants analyzed in the cited paper.
- He, Hu, and Liu report that core monomial prediction reached 851 rounds at EUROCRYPT 2024 and that their weak-key superpoly recovery is the first cryptanalytic result on 852-round Trivium. This weak-key result concerns a round-reduced cipher and does not break full Trivium (1,152 initialization rounds). See [Exploring Core Monomial Prediction Further: Weak-Key Superpoly Recovery for 852-Round Trivium](https://hukaisdu.github.io/files/papers/2025-1330-core-monomial-852-trivium.pdf) (IACR ePrint 2025/1330).
- Panel 09 assumes an already aligned 32-bit known keystream and an exact leak of 52 post-warm-up state bits. The remaining 4,096 raw state completions are not proved reachable from Kc initialization, and the experiment neither recovers Kc nor implements a published A5/1 attack.
- Sixteen observed bits leave 11 completions in the fixed A5/1 fixture. Clocking every register instead leaves none after two bits, which rejects that counterfactual model for this fixture; it does not show that irregular clocking is secure.
- Flipping one-based observed bit 29 selects the wrong completion 1409. Its frozen continuation disagrees with the controller in 11 of 32 positions, so no recovery verdict is issued.
- The A5/1 worker receives only the masked 52-bit disclosure, copied observations, clock model, and run identifier. Cancellation, changed evidence, same-scenario restarts, malformed replies, and pagehide retire results before they can become verdicts.
```

**Claims tested** (e2e/claims.spec.ts, 22 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:11
    - :11 `toBe` expected `digest` _(expression)_
- `the ambiguity and early BM outcomes are computed and explained` — e2e/claims.spec.ts:15
    - :18 `toContainText` expected `'1001'` _(literal)_
    - :19 `toContainText` expected `'next bits are 1 and 0'` _(literal)_
    - :21 `toContainText` expected `'first fails at offset'` _(literal)_
    - :23 `toContainText` expected `'All 64 forecast bits match'` _(literal)_
- `a sufficient single-register capture is frozen, checked, confirmed, and retired on new evidence` — e2e/claims.spec.ts:26
    - :29 `toContainText` expected `'Observed N = 24'` _(literal)_
    - :31 `toBeVisible` expected _no expected value_ _(none)_
    - :32 `toContainText` expected `'Not revealed'` _(literal)_
    - :34 `toMatch` expected `/^[01]{64}$/` _(regex)_
    - :36 `toBe` expected `predicted` _(expression)_
    - :37 `toBe` expected `predicted` _(expression)_
    - :38 `toBeVisible` expected _no expected value_ _(none)_
    - :40 `toBeVisible` expected _no expected value_ _(none)_
    - :42 `toBeVisible` expected _no expected value_ _(none)_
    - :44 `toHaveCount` expected `0` _(literal)_
    - :45 `toContainText` expected `'Collect a hidden prefix'` _(literal)_
- `user-entered sequence has analysis without a ground-truth verdict` — e2e/claims.spec.ts:48
    - :52 `toContainText` expected `'User-entered sequence'` _(literal)_
    - :53 `toHaveText` expected `'5'` _(literal)_
    - :54 `toHaveText` expected `/^[01]{32}$/` _(regex)_
    - :55 `toHaveCount` expected `0` _(literal)_
    - :58 `toContainText` expected `'only 0 and 1'` _(literal)_
    - :61 `toContainText` expected `'User-entered sequence · N = 0'` _(literal)_
    - :62 `toHaveText` expected `'0'.repeat(32)` _(expression)_
- `the negative-claim fixture passes construction checks while exposing recovered secret state` — e2e/claims.spec.ts:65
    - :68 `toBeVisible` expected _no expected value_ _(none)_
    - :69 `toHaveText` expected `'300'` _(literal)_
    - :70 `toContainText` expected `'R1 states scored 127'` _(literal)_
    - :71 `toContainText` expected `'R3 states scored 8191'` _(literal)_
    - :73 `expect` expected _no expected value_ _(none)_
    - :75 `toMatch` expected `/^[01]{64}$/` _(regex)_
    - :77 `toBe` expected `frozen` _(expression)_
    - :78 `toBe` expected `frozen` _(expression)_
    - :79 `toBeVisible` expected _no expected value_ _(none)_
    - :81 `toBeVisible` expected _no expected value_ _(none)_
    - :83 `toHaveText` expected `'233'` _(literal)_
    - :84 `toContainText` expected `'Truth-table rows 8/8'` _(literal)_
    - :85 `toContainText` expected `'127 / 2047 / 8191'` _(literal)_
    - :86 `toContainText` expected `"This Geffe generator's nonlinearity and high linear complexity do not prevent recovery of its secret state."` _(literal)_
    - :87 `toHaveText` expected `'300'` _(literal)_
    - :88 `toContainText` expected `'Later inspection total 466 bits'` _(literal)_
    - :89 `toHaveCount` expected `0` _(literal)_
- `a cancelled scan cannot publish a stale verdict into a new session` — e2e/claims.spec.ts:92
    - :97 `toContainText` expected `'Attack capture: 300'` _(literal)_
    - :98 `toHaveCount` expected `0` _(literal)_
- `a retry counts revealed bits as observations and preserves the earlier work` — e2e/claims.spec.ts:101
    - :104 `toBeVisible` expected _no expected value_ _(none)_
    - :108 `toBeVisible` expected _no expected value_ _(none)_
    - :109 `toHaveText` expected `'364'` _(literal)_
    - :110 `toContainText` expected `'forecast indices 364'` _(literal)_
    - :112 `toContainText` expected `'300'` _(literal)_
    - :113 `toContainText` expected `originalWork!` _(expression)_
- `Trivium KAT and stepper execute the independently derived state transition` — e2e/claims.spec.ts:155
    - :157 `toContainText` expected `'15/15'` _(literal)_
    - :158 `toHaveClass` expected `/good/` _(regex)_
    - :162 `toHaveText` expected `String(first.t[j])` _(expression)_
    - :163 `toHaveText` expected `String(first.z)` _(expression)_
    - :164 `toHaveText` expected `first.feedback.join(' / ')` _(expression)_
    - :165 `toHaveText` expected `array.join('')` _(expression)_
    - :166 `toEqual` expected `['91', '92', '175', '176', '286', '287']` _(expression)_
    - :171 `toHaveText` expected `String(step.z)` _(expression)_
    - :172 `toHaveText` expected `step.feedback.join(' / ')` _(expression)_
    - :174 `toHaveText` expected `warmed.a.join('')` _(expression)_
    - :175 `toHaveText` expected `'12'` _(literal)_
- `Trivium BM profiles and frozen forecasts are independently recomputed` — e2e/claims.spec.ts:178
    - :181 `toContainText` expected `'Fresh disclosed LFSR'` _(literal)_
    - :184 `toContainText` expected `"Panel 03's LFSR"` _(literal)_
    - :186 `toBe` expected `Number(await page.locator('[data-tri="lfsr-degree"]').textContent())` _(expression)_
    - :187 `toHaveText` expected `String(lfsr.length)` _(expression)_
    - :191 `toHaveText` expected `output.slice(0, n).join('')` _(expression)_
    - :192 `toHaveText` expected `String(expected.length)` _(expression)_
    - :194 `toBe` expected `n` _(expression)_
    - :195 `toBeCloseTo` expected `35 + 545 * (i + 1) / n, 8` _(expression)_
    - :199 `toBe` expected `predictReference(full.slice(0, 1024), fitted.coefficients, fitted.length)` _(expression)_
    - :201 `toHaveText` expected `frozen` _(expression)_
    - :202 `toHaveText` expected `full.slice(1024).join('')` _(expression)_
    - :203 `toBe` expected `frozen` _(expression)_
    - :204 `toHaveAttribute` expected `'data-verdict', 'HELD — FORECAST FAILED'` _(expression)_
    - :205 `toHaveClass` expected `/good/` _(regex)_
    - :206 `toBe` expected `await page.locator('[data-tri="lfsr-actual"]').innerText()` _(expression)_
    - :207 `toHaveAttribute` expected `'data-verdict', 'FORECAST VERIFIED'` _(expression)_
- `Trivium public-only worker recovers the zero-round key beside the negative claim` — e2e/claims.spec.ts:210
    - :223 `toHaveText` expected `expected.join('')` _(expression)_
    - :224 `toHaveText` expected `String(length)` _(expression)_
    - :225 `toHaveText` expected `'66'` _(literal)_
    - :228 `toBe` expected `1` _(literal)_
    - :229 `toEqual` expected `expected` _(expression)_
    - :230 `toEqual` expected `TRI_IV.match(/../g)!.map(s => Number.parseInt(s, 16))` _(expression)_
    - :231 `toHaveText` expected `'1'` _(literal)_
    - :232 `toHaveCount` expected `0` _(literal)_
    - :233 `toHaveText` expected `'16384'` _(literal)_
    - :234 `toHaveText` expected `TRI_KEY` _(expression)_
    - :236 `toHaveText` expected `TRI_KEY` _(expression)_
    - :237 `toHaveClass` expected `/good/` _(regex)_
    - :238 `toHaveClass` expected `/alarm/` _(regex)_
    - :239 `toContainText` expected `'15/15'` _(literal)_
    - :240 `toHaveText` expected `'A keystream that defeats Berlekamp–Massey is not thereby secure: with its 1,152 warm-up rounds removed, this Trivium still shows no short recurrence while its key is read off the first output bits.'` _(literal)_
    - :241 `toContainText` expected `'0 initialization rounds'` _(literal)_
    - :243 `toBeVisible` expected _no expected value_ _(none)_
- `Trivium full warm-up rejects all zero-round candidates and retires changes` — e2e/claims.spec.ts:246
    - :248 `toBeChecked` expected _no expected value_ _(none)_
    - :250 `toHaveText` expected `'0'` _(literal)_
    - :251 `toHaveText` expected `'16384'` _(literal)_
    - :252 `toBeVisible` expected _no expected value_ _(none)_
    - :253 `toBeDisabled` expected _no expected value_ _(none)_
    - :259 `toHaveCount` expected `0` _(literal)_
    - :260 `toContainText` expected `'retired'` _(literal)_
    - :261 `toBeDisabled` expected _no expected value_ _(none)_
    - :264 `toContainText` expected `'cancelled'` _(literal)_
    - :265 `toHaveCount` expected `0` _(literal)_
    - :267 `toContainText` expected `'exactly 20 hex digits'` _(literal)_
    - :268 `toHaveCount` expected `0` _(literal)_
- `Trivium ambiguous worker results stop without selecting a candidate` — e2e/claims.spec.ts:271
    - :283 `toHaveText` expected `'2'` _(literal)_
    - :284 `toBeVisible` expected _no expected value_ _(none)_
    - :285 `toHaveCount` expected `0` _(literal)_
    - :286 `toBeDisabled` expected _no expected value_ _(none)_
- `Boolean metrics, restrictions, and annihilator are independently recomputed` — e2e/claims.spec.ts:333
    - :338 `toHaveText` expected `'${reference.weight}/16'` _(expression)_
    - :339 `toHaveText` expected `reference.balanced ? 'yes' : 'no'` _(expression)_
    - :340 `toHaveText` expected `String(reference.degree)` _(expression)_
    - :341 `toHaveText` expected `String(reference.nonlinearity)` _(expression)_
    - :342 `toHaveText` expected `String(reference.ci)` _(expression)_
    - :343 `toHaveText` expected `reference.resiliency === null ? 'not balanced' : String(reference.resiliency)` _(expression)_
    - :344 `toHaveText` expected `String(reference.ai)` _(expression)_
    - :345 `toHaveText` expected `'4094'` _(literal)_
    - :346 `toHaveText` expected `'0'.repeat(16)` _(expression)_
    - :347 `toBeVisible` expected _no expected value_ _(none)_
    - :348 `toHaveText` expected `String(reference.walsh[mask])` _(expression)_
    - :353 `toHaveLength` expected `4` _(literal)_
    - :354 `toHaveLength` expected `4` _(literal)_
    - :358 `expect` expected _no expected value_ _(none)_
    - :360 `expect` expected _no expected value_ _(none)_
    - :362 `toBe` expected `1 ^ before[0]` _(expression)_
    - :364 `toHaveText` expected `String(edited.degree)` _(expression)_
    - :365 `toHaveText` expected `String(edited.nonlinearity)` _(expression)_
- `Boolean public-only worker executes both correlation counterexamples and parity prediction` — e2e/claims.spec.ts:368
    - :380 `toBeVisible` expected _no expected value_ _(none)_
    - :382 `toEqual` expected `['attack', 'kind', 'observed', 'runId']` _(expression)_
    - :383 `toEqual` expected `booleanFixture('single', 300)` _(expression)_
    - :384 `toContainText` expected `'213/300'` _(literal)_
    - :385 `toHaveText` expected `String(127 * 300)` _(expression)_
    - :387 `toBeVisible` expected _no expected value_ _(none)_
    - :390 `toBeVisible` expected _no expected value_ _(none)_
    - :392 `toEqual` expected `['attack', 'kind', 'observed', 'runId']` _(expression)_
    - :393 `toEqual` expected `booleanFixture('pair', 300)` _(expression)_
    - :394 `toContainText` expected `'219/300'` _(literal)_
    - :395 `toHaveText` expected `String(7 * 15 * 300)` _(expression)_
    - :397 `toBeVisible` expected _no expected value_ _(none)_
    - :401 `toHaveText` expected `String(fitted.length)` _(expression)_
    - :402 `toHaveText` expected `predictReference(full.slice(0, 38), fitted.coefficients, fitted.length)` _(expression)_
    - :404 `toBeVisible` expected _no expected value_ _(none)_
- `Boolean ambiguous scans stop and table edits retire prior verdicts` — e2e/claims.spec.ts:407
    - :410 `toBeVisible` expected _no expected value_ _(none)_
    - :411 `toHaveCount` expected `0` _(literal)_
    - :413 `toBeVisible` expected _no expected value_ _(none)_
    - :415 `toHaveCount` expected `0` _(literal)_
    - :416 `toContainText` expected `'prior attack result was retired'` _(literal)_
- `cube preprocessing independently exhausts every face and recovers the four superpolys` — e2e/claims.spec.ts:440
    - :443 `toContainText` expected `'851 rounds at EUROCRYPT 2024'` _(literal)_
    - :444 `toContainText` expected `'weak-key superpoly recovery'` _(literal)_
    - :445 `toContainText` expected `'does not break full Trivium (1,152 initialization rounds)'` _(literal)_
    - :446 `toBeVisible` expected _no expected value_ _(none)_
    - :448 `expect` expected _no expected value_ _(none)_
    - :449 `toHaveText` expected `'4'` _(literal)_
    - :450 `toHaveText` expected `'128'` _(literal)_
    - :451 `toHaveText` expected `'72'` _(literal)_
    - :452 `toBeVisible` expected _no expected value_ _(none)_
    - :466 `toHaveCount` expected `4` _(literal)_
    - :470 `toEqual` expected `cube.coefficients` _(expression)_
    - :471 `toHaveText` expected `cube.expression` _(expression)_
    - :473 `toEqual` expected `Array.from({ length: 8 }, (_, keyRow) => {` _(expression)_
    - :479 `toEqual` expected `cubes.map(cube => [` _(expression)_
    - :486 `toContainText` expected `'valid cube; nonlinear, not a maxterm'` _(literal)_
    - :487 `toContainText` expected `'executes no Trivium state or round'` _(literal)_
- `cube online recovery freezes 110, verifies held-outs, and rejects both failure modes` — e2e/claims.spec.ts:490
    - :493 `toHaveText` expected `'8 → 4 → 2 → 1'` _(literal)_
    - :494 `toHaveText` expected `'111'` _(literal)_
    - :495 `toHaveText` expected `'3'` _(literal)_
    - :496 `toHaveText` expected `'110'` _(literal)_
    - :497 `toBeVisible` expected _no expected value_ _(none)_
    - :501 `toHaveCount` expected `3` _(literal)_
    - :504 `toHaveText` expected `outputs.join('')` _(expression)_
    - :505 `toHaveText` expected `String(outputs.reduce((sum, bit) => sum ^ bit, 0))` _(expression)_
    - :510 `toBe` expected `frozen` _(expression)_
    - :512 `toBe` expected `'1011'` _(literal)_
    - :513 `toHaveText` expected `expected` _(expression)_
    - :514 `toHaveText` expected `expected` _(expression)_
    - :515 `toHaveText` expected `'16'` _(literal)_
    - :516 `toHaveText` expected `'12'` _(literal)_
    - :517 `toBeVisible` expected _no expected value_ _(none)_
    - :519 `toBeVisible` expected _no expected value_ _(none)_
    - :522 `toHaveText` expected `'2'` _(literal)_
    - :523 `toHaveText` expected `'001, 110'` _(literal)_
    - :524 `toBeVisible` expected _no expected value_ _(none)_
    - :526 `toHaveText` expected `'111'` _(literal)_
    - :527 `toHaveText` expected `'101'` _(literal)_
    - :528 `toHaveText` expected `'000'` _(literal)_
    - :529 `toHaveText` expected `'0001'` _(literal)_
    - :530 `toBeVisible` expected _no expected value_ _(none)_
    - :533 `expect` expected _no expected value_ _(none)_
    - :534 `toHaveCount` expected `0` _(literal)_
    - :535 `toHaveCount` expected `0` _(literal)_
    - :536 `toBeDisabled` expected _no expected value_ _(none)_
    - :537 `toBeDisabled` expected _no expected value_ _(none)_
- `historical A5/1 checkpoints and predict-before-clock interaction match an independent transcription` — e2e/claims.spec.ts:626
    - :628 `toEqual` expected `{ afterKey: { r1: 0x4030d, r2: 0x1fa05c, r3: 0x3668e1 }, afterCount: { r1: 0x064a2, r2: 0x2bc0e5, r3: 0x72df8d }, keystreamStart: { r1: 0x1da4b, r2: 0x2cb2f9, r3: 0x08be5f } }` _(expression)_
    - :629 `toBe` expected `'534eaa582fe8151ab6e1855a728c00'` _(literal)_
    - :630 `toBe` expected `'24fd35a35d5fb6526d32f906df1ac0'` _(literal)_
    - :633 `toContainText` expected `'5/5'` _(literal)_
    - :635 `toHaveText` expected `a51ReferenceStateHex(setup.afterKey)` _(expression)_
    - :636 `toHaveText` expected `a51ReferenceStateHex(setup.afterCount)` _(expression)_
    - :637 `toHaveText` expected `a51ReferenceStateHex(setup.keystreamStart)` _(expression)_
    - :638 `toHaveText` expected `a51ReferenceHex(stream.slice(0, 114))` _(expression)_
    - :639 `toHaveText` expected `a51ReferenceHex(stream.slice(114))` _(expression)_
    - :640 `toHaveCount` expected `1` _(literal)_
    - :641 `toHaveCount` expected `1` _(literal)_
    - :642 `toHaveCount` expected `1` _(literal)_
    - :643 `toEqual` expected `[` _(expression)_
    - :650 `expect` expected _no expected value_ _(none)_
    - :651 `toHaveText` expected `first.controls.join(' / ')` _(expression)_
    - :652 `toHaveText` expected `String(first.majority)` _(expression)_
    - :653 `toHaveCount` expected `0` _(literal)_
    - :654 `toBeDisabled` expected _no expected value_ _(none)_
    - :656 `toBeVisible` expected _no expected value_ _(none)_
    - :657 `toBeEnabled` expected _no expected value_ _(none)_
    - :659 `toHaveCount` expected `0` _(literal)_
    - :660 `toBeDisabled` expected _no expected value_ _(none)_
    - :662 `toHaveText` expected `a51ReferenceStateHex(first.next)` _(expression)_
    - :663 `toHaveText` expected `a51ReferenceStateHex(regular.next)` _(expression)_
    - :664 `toBeVisible` expected _no expected value_ _(none)_
    - :666 `toHaveText` expected `'R1 + R2'` _(literal)_
    - :667 `toHaveText` expected `String(first.output)` _(expression)_
    - :668 `toHaveText` expected `a51ReferenceStateHex(first.next)` _(expression)_
- `bounded A5/1 worker receives only masked evidence and independently recovers then verifies one state` — e2e/claims.spec.ts:671
    - :684 `toEqual` expected `[4096, 2048, 1664, 768, 512, 224, 64, 64, 64, 64, 32, 16, 16, 16, 16, 16, 11, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1]` _(expression)_
    - :685 `toBe` expected `9719` _(literal)_
    - :686 `expect` expected _no expected value_ _(none)_
    - :689 `toHaveText` expected `'1425'` _(literal)_
    - :691 `toHaveLength` expected `1` _(literal)_
    - :692 `toEqual` expected `['disclosed', 'kind', 'model', 'observed', 'runId']` _(expression)_
    - :693 `toEqual` expected `observed` _(expression)_
    - :694 `toEqual` expected `disclosed` _(expression)_
    - :695 `toHaveLength` expected `12` _(literal)_
    - :696 `toHaveLength` expected `52` _(literal)_
    - :697 `toHaveText` expected `'4096'` _(literal)_
    - :698 `toHaveText` expected `String(reference.comparisons)` _(expression)_
    - :699 `toHaveText` expected `'29'` _(literal)_
    - :700 `toHaveText` expected `'100010011010'` _(literal)_
    - :701 `toHaveText` expected `a51ReferenceStateHex(setup.keystreamStart)` _(expression)_
    - :702 `toEqual` expected `reference.counts` _(expression)_
    - :705 `toHaveText` expected `heldout.join('')` _(expression)_
    - :706 `toHaveText` expected `heldout.join('')` _(expression)_
    - :707 `toBeVisible` expected _no expected value_ _(none)_
    - :709 `toBeVisible` expected _no expected value_ _(none)_
    - :710 `toContainText` expected `'aligned 32-bit known keystream'` _(literal)_
    - :711 `toContainText` expected `'52 exact post-warm-up state bits'` _(literal)_
    - :712 `toContainText` expected `'not a published A5/1 attack'` _(literal)_
    - :713 `toContainText` expected `'does not recover the 64-bit session key'` _(literal)_
    - :714 `toContainText` expected `'does not model modern cellular encryption'` _(literal)_
- `bounded A5/1 ambiguity, regular-model mismatch, and corrupted observation fail explicitly` — e2e/claims.spec.ts:717
    - :724 `toHaveLength` expected `11` _(literal)_
    - :725 `toEqual` expected `[4096, 2048, 0]` _(expression)_
    - :726 `toBe` expected `9719` _(literal)_
    - :728 `toBe` expected `'00101111101000000011001000110101'` _(literal)_
    - :729 `toEqual` expected `[10, 13, 19, 22, 23, 24, 27, 29, 30, 31, 32]` _(expression)_
    - :732 `toHaveText` expected `String(ambiguous.candidates.length)` _(expression)_
    - :733 `toBeVisible` expected _no expected value_ _(none)_
    - :735 `toHaveText` expected `'4096 → 2048 → 0'` _(literal)_
    - :736 `toHaveText` expected `String(regular.comparisons)` _(expression)_
    - :737 `toContainText` expected `'not a security comparison'` _(literal)_
    - :739 `toHaveText` expected `'29'` _(literal)_
    - :740 `toHaveText` expected `String(corruptResult.candidates[0].code)` _(expression)_
    - :741 `toHaveText` expected `corruptResult.candidates[0].prediction.join('')` _(expression)_
    - :742 `toHaveText` expected `mismatches.join(', ')` _(expression)_
    - :743 `toContainText` expected `'11 fresh continuation bits disagree'` _(literal)_
    - :744 `toHaveCount` expected `0` _(literal)_
- `A5/1 cancellation, changed evidence, malformed replies, and pagehide retire worker results` — e2e/claims.spec.ts:747
    - :779 `toContainText` expected `'cancelled'` _(literal)_
    - :780 `toHaveCount` expected `0` _(literal)_
    - :783 `toBeVisible` expected _no expected value_ _(none)_
    - :785 `toHaveCount` expected `0` _(literal)_
    - :786 `toBeVisible` expected _no expected value_ _(none)_
    - :787 `toHaveText` expected `'4096 → 2048 → 0'` _(literal)_
    - :788 `toHaveText` expected `'6144'` _(literal)_
    - :792 `toContainText` expected `'invalid message'` _(literal)_
    - :793 `toHaveCount` expected `0` _(literal)_
    - :805 `toHaveText` expected `String(newestRun)` _(expression)_
    - :806 `toHaveText` expected `String(newestRun)` _(expression)_
    - :811 `expect` expected _no expected value_ _(none)_
    - :812 `toEqual` expected `[]` _(expression)_
- `the page says which exhibits prepare a student for the Challenge` — e2e/claims.spec.ts:815
    - :818 `toBeVisible` expected _no expected value_ _(none)_
    - :819 `toHaveText` expected `'First visit? Exhibits 01 to 05 prepare you for the Challenge. Exhibits 06 to 09 cover further topics that you can leave for later.'` _(literal)_

**Mutation records** (5 file(s)):

- `docs/mutation-results.json` (57775 bytes)
- `mutation-evidence-challenge.json` (12618 bytes)
- `scripts/challenge-mutations.mjs` (8738 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutation-check.mjs` (14132 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 27495 bytes):

```markdown
## What It Is

LFSR Forge is a browser lab for binary Fibonacci linear-feedback shift registers, the Berlekamp–Massey (BM) synthesis algorithm over GF(2), Boolean combining functions, and bounded correlation attacks. Given consecutive known keystream bits, it fits a recurrence, freezes a forecast, checks it against the original generator, and separately compares recovered states with hidden states. Aligned known plaintext and ciphertext from XOR stream encryption can disclose those keystream bits. This is not a ciphertext-only attack, and it is not production crypto — it is a teaching demo with deliberately small registers.

Panel 06 adds a hand-rolled, eSTREAM-vector-checked Trivium: three coupled nonlinear feedback registers, the same existing BM and forecast routines, and an actual public-output key recovery when initialization is deliberately removed.

Panel 07 adds an exact, editable four-input Boolean-function audit. It computes the ANF and degree, all 16 Walsh coefficients, balance, nonlinearity, correlation immunity, resiliency, every fixed-subset restriction, and a complete degree-at-most-two algebraic-immunity search. Three executable counterexamples show why no one of those metrics certifies a stream cipher.

Panel 08 executes a cube sum and superpoly recovery on a separate three-secret/four-public toy oracle over GF(2). It exhausts four cube faces during preprocessing, admits three affine maxterms to a rank-three solve, freezes a three-bit candidate, and checks four disjoint held-out observations before a separate controller comparison. The oracle executes no Trivium state or round and makes no claim against full Trivium.

Panel 09 is a separately labeled historical A5/1 lesson, tied to the reverse-engineered Briceno–Goldberg–Wagner (BGW) definition rather than presented as a modern design. It reproduces the published Kc/COUNT test vector and two consecutive 114-bit bursts, with derived post-key, post-COUNT, and post-100 register checkpoints, then asks the learner to predict a pre-clock majority decision beside a counterfactual regular step. Its second exercise receives an extraordinarily privileged leak of 52 exact bits from one post-100 keystream-start state and enumerates the other 12 state bits; this bounded adaptation is neither a published A5/1 attack nor session-key recovery.

In the Challenge below the nine panels, students write their own attack in Python. The program receives the first output bits of a hidden generator and must predict the next 64. The first exercise uses one hidden register, and the second uses the Geffe generator, where the program that wins the first exercise fails.

The app is a static Vite/TypeScript frontend. All states and generated bits remain in browser memory; there is no backend, account, storage of session secrets, or telemetry. Hiding a challenge from the interface is an experimental boundary, not protection from a browser owner using developer tools.
```

Full README: https://github.com/systemslibrarian/crypto-lab-lfsr-forge/blob/HEAD/README.md

---

## Residue Gate

- **slug**: `crypto-lab-residue-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-residue-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-residue-gate/
- **commit_sha**: `d5f2a9e4a98f001b57dc0c13ade7f5c116695056` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS | RANDOMNESS  ·  **level**: intermediate  ·  **--accent**: #d6b4fc
- **MISSING FIELDS**: verification

**Name (H1)**: '+escape(title)+'  — _read from src/ui/ui.ts_

**Subtitle**: '+escape(subtitle)+'  — _read from src/ui/ui.ts_

**Description**: '+escape(intro)+'  — _read from src/ui/ui.ts_

**Why it matters**: '+escape(why)+'  — _read from src/ui/ui.ts_

**Card copy**: Compare public Jacobi symbols with private residue classes, factor using a Rabin square-root oracle, and run BBS random bits and Blum–Goldwasser encryption with rewind, disclosure, reuse and malleability controls.

**Chips**: Goldwasser–Micali · Rabin Encryption · BBS Generator · Blum–Goldwasser

**Implements**: Blum–Blum–Shub `src/bbs/bbs.ts:108`, Blum–Goldwasser `src/bbs/bbs.ts:128`, Goldwasser–Micali `src/gm/gm.ts:3`, Jacobi symbol `src/nt/jacobi.ts:2`, Miller–Rabin `src/nt/primes.ts:3`, Rabin encryption `src/rabin/oracle.ts:20`, Tonelli–Shanks `src/nt/sqrt.ts:7`

**Attacks shown**: Chosen-ciphertext attack `src/attack/cca.ts:4`, Ciphertext malleability `src/bbs/bbs.ts:242`, Factoring `src/attack/cca.ts:4`

**Comment-only (named in code comments, not executed)**: BBS signatures `src/bbs/bbs.ts:29`, BBS+ `src/bbs/bbs.ts:29`, Boneh-Franklin IBE `src/nt/jacobi.ts:7`

**References**: Paillier, RSA, RSA-OAEP

**Standards body**: _none_

**Implementation**: local BigInt arithmetic / isolated key-holder worker

**Spec citations, exactly as written**:

- `10.1007/3-540-39568-7_23` — first seen README.md:71 (2×)
- `10.1007/3-540-69710-1_12` — first seen README.md:73 (2×)
- `10.1016/0022-0000(84` — first seen README.md:66 (3×)
- `10.1137/0215025` — first seen README.md:70 (2×)
- `10.1137/0217013` — first seen README.md:72 (2×)
- `10.1145/100216.100273` — first seen README.md:69 (2×)
- `10.1145/103418.103474` — first seen README.md:67 (2×)
- `CRYPTO ’84` — first seen src/main.ts:9 (1×)
- `CRYPTO 2001` — first seen src/main.ts:9 (1×)
- `doi.org/10.1007/3-540-39568-7_23` — first seen README.md:71 (3×)
- `doi.org/10.1007/3-540-69710-1_12` — first seen README.md:73 (2×)
- `doi.org/10.1016/0022-0000(84` — first seen README.md:66 (3×)
- `doi.org/10.1137/0215025` — first seen README.md:70 (3×)
- `doi.org/10.1137/0217013` — first seen README.md:72 (2×)
- `doi.org/10.1145/100216.100273` — first seen README.md:69 (2×)
- `doi.org/10.1145/103418.103474` — first seen README.md:67 (2×)

**README — What Can Go Wrong**:

```text
- GM is malleable: multiplying by the public pseudosquare flips a bit.
- A canonical QR root oracle can expose factors through gcd(m − x, N).
- Redundancy **does not universally refuse** random squares. Some roots accidentally match; multiple matches are refused. The default toy query is a verified refusal, not a CCA-security proof.
- Goldwasser–Micali semantic security relies on the quadratic-residuosity assumption for the prescribed key distribution. The classroom modulus provides no confidentiality. HAC Note 8.58(i) gives Blum–Goldwasser semantic security under the hardness of integer factorization. The page keeps those published foundations distinct and does not turn either assumption into an unconditional claim.
- Plain deterministic Rabin, randomized one-bit Rabin, and CCA-secure encryption have distinct guarantees.
- The private factors remain in the session worker until key discard, regeneration or a worker failure. The current Blum–Goldwasser sender transcript lives in a separate main-thread teaching closure; input retirement, panel navigation, key discard, regeneration and worker failure scrub its rendered transcript and drop the panel-held references to the sender coin, state chain and keystream. In-flight actions retain only public ciphertext snapshots, and returned values remain ordinary JavaScript objects until their handler settles. JavaScript and garbage collection do not provide a physical memory-zeroization proof. The attacker module cannot import the factors. The trusted educational root panel deliberately shows information the attack interface does not receive.
- Blum–Goldwasser is probabilistic public-key encryption with **no authentication**. Its ciphertext contains the message masked by a pseudorandom stream and one final generator state. Flipping a ciphertext bit flips exactly that plaintext bit and nothing rejects it, because the scheme has nothing to reject with. HAC Note 8.58(iii) records that it also falls to a chosen-ciphertext attack, as Rabin does.
- Encryption normally samples a fresh uniform unit `r` by rejection and does not transmit it; the manual seed is a labelled reproducibility override. Reusing `r` repeats the keystream prefix. For equal-length messages, as enforced by the executable negative control, it also repeats the transmitted final state and yields `c XOR c′ = m XOR m′` from two actual encryptions.
- Disclosing an internal generator state hands over **its current output block and every subsequent block** to anyone holding N. In the pinned `N = 437, r = 5` fixture, the orbit publicly returns to disclosed `x₂` after 30 forward squarings; the last public state before that return is the unique predecessor `x₁ = 188`, so the earlier wire block is recovered without consulting `x₀`, the seed or the factors. Manual `r = 1` and `r = N−1` enter the public fixed state `x₀ = 1`; the page computes and exposes that degeneracy instead of attaching a backward-security claim to it.
- The original 1984 Blum–Goldwasser presentation requires `p,q ≡ 7 (mod 8)`. HAC Algorithm 8.55 requires distinct primes `p,q ≡ 3 (mod 4)`. This lab generates candidates with 40 Miller–Rabin rounds and accurately calls them probable primes; construction correctness and security assume the accepted candidates really are prime.
- HAC Algorithm 8.56 writes the message as `t` full `h`-bit blocks. Supporting a shorter final block is this lab’s explicit teaching adaptation: it XORs only the needed prefix of the final keystream block and carries the original bit length. This differs from the full-block presentation in HAC. The displayed payload sizes count packed bits at the modulus width for each group element and omit framing. A wire format could use a length prefix to delimit the masked bits, with additional space for byte alignment where needed.
- The implementation refuses a final state outside `QR_N`; that is a ciphertext-validity guard, not sender authentication. A separate control substitutes a different valid quadrati
```

**Claims tested** (e2e/claims.spec.ts, 28 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:2
    - :2 `toHaveAttribute` expected `'data-key-N','437'` _(expression)_
- `canonical oracle returns a verified different root and factor` — e2e/claims.spec.ts:4
- `redundancy refuses the verified fixture without claiming CCA security` — e2e/claims.spec.ts:5
- `GM decrypts valid ciphertexts and the flipped bits` — e2e/claims.spec.ts:6
- `Rabin roots and returned redundant message square back` — e2e/claims.spec.ts:7
- `game tally equals its recorded answers` — e2e/claims.spec.ts:8
- `roots verify before display and input rejection is explicit` — e2e/claims.spec.ts:9
    - :21 `expect` expected _no expected value_ _(none)_
- `BBS stream encrypt matches an independent chain and block extraction` — e2e/claims.spec.ts:24
    - :26 `toBe` expected `437n` _(expression)_
    - :29 `toBe` expected `Math.ceil(message.length/h)` _(expression)_
    - :32 `toBe` expected `chain[i]` _(expression)_
    - :33 `toBe` expected `refLow(chain[i],h)` _(expression)_
    - :35 `toBe` expected `refXor(piece,refLow(chain[i],h).slice(0,piece.length))` _(expression)_
    - :38 `toBe` expected `message` _(expression)_
    - :41 `toBe` expected `refSquare(chain[chain.length-1],N)` _(expression)_
    - :43 `toBe` expected `message.length-h*(rows.length-1)` _(expression)_
- `the factors rewind the transmitted state back to the seed state` — e2e/claims.spec.ts:46
    - :50 `toContainText` expected `'DECRYPTED — the rewind landed on x₀'` _(literal)_
    - :52 `toContainText` expected `message` _(expression)_
    - :53 `toContainText` expected `'Matches the message sent'` _(literal)_
    - :56 `toBe` expected `true` _(expression)_
- `state disclosure exposes its current block and every later wire block` — e2e/claims.spec.ts:59
    - :64 `toContainText` expected `'PUBLIC CYCLE EXPOSES THE EARLIER STREAM TOO'` _(literal)_
    - :68 `toBe` expected `2` _(literal)_
    - :74 `toBe` expected `message.slice(h)` _(expression)_
    - :75 `toBe` expected `recovered` _(expression)_
    - :77 `expect` expected _no expected value_ _(none)_
    - :78 `toBe` expected `30` _(literal)_
    - :80 `toBe` expected `message` _(expression)_
    - :81 `toBe` expected `message` _(expression)_
    - :82 `toHaveAttribute` expected `'data-bg-cycle-length',String(cycleLength)` _(expression)_
    - :83 `toHaveAttribute` expected `'data-bg-cycle-predecessor',String(predecessor)` _(expression)_
    - :84 `toHaveAttribute` expected `'data-bg-cycle',/30 forward squarings/` _(expression)_
    - :85 `toContainText` expected `'Earlier wire bits recovered from the public cycle predecessor'` _(literal)_
    - :86 `toContainText` expected `'fresh uniformly sampled start at cryptographic sizes'` _(literal)_
- `manual fixed-point and two-cycle seeds expose the earlier stream without a false classification` — e2e/claims.spec.ts:89
    - :94 `toHaveAttribute` expected `'data-bg-disclosed','1'` _(expression)_
    - :95 `toHaveAttribute` expected `'data-bg-cycle-length','1'` _(expression)_
    - :96 `toHaveAttribute` expected `'data-bg-cycle-predecessor','1'` _(expression)_
    - :97 `toHaveAttribute` expected `'data-bg-disclosure-all',message` _(expression)_
    - :98 `toContainText` expected `'public fixed point'` _(literal)_
    - :99 `toContainText` expected `'not recovered by this bounded check'` _(literal)_
    - :104 `toHaveAttribute` expected `'data-bg-disclosed','277'` _(expression)_
    - :105 `toHaveAttribute` expected `'data-bg-cycle-length','2'` _(expression)_
    - :106 `toHaveAttribute` expected `'data-bg-cycle-predecessor','254'` _(expression)_
    - :107 `toHaveAttribute` expected `'data-bg-disclosure-all',message` _(expression)_
    - :108 `toContainText` expected `'public two-state cycle'` _(literal)_
    - :109 `toContainText` expected `'public fixed point'` _(literal)_
- `flipping one ciphertext bit flips one plaintext bit and is not detected` — e2e/claims.spec.ts:112
    - :116 `toContainText` expected `'no authentication'` _(literal)_
    - :119 `toBe` expected `wireFirst` _(expression)_
    - :120 `toHaveAttribute` expected `'data-bg-blocks-match-original','no'` _(expression)_
    - :121 `toContainText` expected `'sender table preserves the original ciphertext'` _(literal)_
    - :123 `toContainText` expected `'DECRYPTED TO A CHANGED MESSAGE'` _(literal)_
    - :125 `toContainText` expected `flipped` _(expression)_
    - :127 `toBe` expected `1` _(literal)_
    - :128 `toContainText` expected `'did not authenticate a sender'` _(literal)_
- `final-state validity rejection and accepted valid-residue tampering stay distinct` — e2e/claims.spec.ts:131
    - :134 `toHaveAttribute` expected `'data-bg-final','37'` _(expression)_
    - :136 `toContainText` expected `'not sender authentication'` _(literal)_
    - :138 `toHaveAttribute` expected `'data-bg-final','39'` _(expression)_
    - :140 `toContainText` expected `'DECRYPTED TO A CHANGED MESSAGE'` _(literal)_
    - :141 `toContainText` expected `'did not authenticate a sender'` _(literal)_
- `older asynchronous stream actions cannot overwrite newer ciphertext actions` — e2e/claims.spec.ts:144
    - :154 `toHaveAttribute` expected `'data-bg-stale-decrypt-discarded',/\d+/` _(expression)_
    - :155 `toContainText` expected `'Bit 1 of block 1'` _(literal)_
    - :156 `toHaveCount` expected `0` _(literal)_
    - :165 `toHaveAttribute` expected `'data-bg-stale-final-state-discarded',/\d+/` _(expression)_
    - :168 `toBe` expected `original` _(expression)_
    - :169 `toContainText` expected `'Bit 1 of block 1'` _(literal)_
    - :170 `toContainText` expected `'outside QR'` _(literal)_
    - :179 `toHaveAttribute` expected `'data-bg-stale-final-state-discarded',/\d+/` _(expression)_
    - :180 `toContainText` expected `'DECRYPTED — the rewind landed on x₀'` _(literal)_
    - :181 `toHaveCount` expected `0` _(literal)_
- `input retirement discards an in-flight non-QR rejection` — e2e/claims.spec.ts:184
    - :187 `toHaveAttribute` expected `'data-bg-final','37'` _(expression)_
    - :195 `toHaveAttribute` expected `'data-bg-stale-decrypt-discarded',/\d+/` _(expression)_
    - :196 `toContainText` expected `'Retired: inputs changed'` _(literal)_
    - :197 `toHaveCount` expected `0` _(literal)_
- `key regeneration discards an in-flight decrypt rejection` — e2e/claims.spec.ts:200
    - :207 `toHaveAttribute` expected `'data-bg-stale-decrypt-discarded',/\d+/` _(expression)_
    - :208 `toContainText` expected `'Retired: key changed'` _(literal)_
    - :209 `toContainText` expected `'Cancelled'` _(literal)_
    - :210 `toHaveCount` expected `0` _(literal)_
- `key regeneration discards an in-flight final-state selection` — e2e/claims.spec.ts:213
    - :220 `toHaveAttribute` expected `'data-bg-stale-final-state-discarded',/\d+/` _(expression)_
    - :221 `toContainText` expected `'Retired: key changed'` _(literal)_
    - :222 `toContainText` expected `'Cancelled'` _(literal)_
    - :223 `toHaveCount` expected `0` _(literal)_
- `an unexpected worker error is not presented as a validity refusal` — e2e/claims.spec.ts:226
    - :229 `toHaveAttribute` expected `'data-bg-final','37'` _(expression)_
    - :244 `toContainText` expected `'synthetic worker computation failure'` _(literal)_
    - :245 `toHaveCount` expected `0` _(literal)_
    - :246 `toContainText` expected `'Input refused'` _(literal)_
    - :257 `toContainText` expected `'synthetic worker transport failure'` _(literal)_
    - :258 `toHaveCount` expected `0` _(literal)_
    - :259 `toContainText` expected `'Operation failed'` _(literal)_
    - :260 `toContainText` expected `'Input refused'` _(literal)_
    - :261 `toHaveCount` expected `0` _(literal)_
    - :262 `toContainText` expected `'Session failed after an unexpected worker error'` _(literal)_
    - :264 `toContainText` expected `'Generate a session key'` _(literal)_
    - :266 `toHaveAttribute` expected `'data-key-N','437'` _(expression)_
    - :278 `toContainText` expected `'Operation failed'` _(literal)_
    - :279 `toContainText` expected `'synthetic final-state worker failure'` _(literal)_
    - :280 `toContainText` expected `'Input refused'` _(literal)_
    - :281 `toHaveCount` expected `0` _(literal)_
    - :283 `toHaveAttribute` expected `'data-key-N','437'` _(expression)_
- `a late error from a retired worker cannot kill its replacement session` — e2e/claims.spec.ts:286
    - :295 `toHaveAttribute` expected `'data-key-N','437'` _(expression)_
    - :297 `toHaveAttribute` expected `'data-key-N','437'` _(expression)_
    - :309 `toContainText` expected `'DECRYPTED — the rewind landed on x₀'` _(literal)_
    - :310 `toHaveAttribute` expected `'data-key-N','437'` _(expression)_
    - :311 `toContainText` expected `'Session failed'` _(literal)_
- `an invalid seed is refused by name and retires the stream result` — e2e/claims.spec.ts:314
    - :317 `toContainText` expected `'Retired: inputs changed'` _(literal)_
    - :319 `toContainText` expected `'gcd(r, n) = 19'` _(literal)_
    - :322 `toContainText` expected `'0 < r < n'` _(literal)_
- `the stream exhibit states exact assumptions, roles, work and scope` — e2e/claims.spec.ts:325
    - :328 `toContainText` expected `'HAC Algorithm 8.56'` _(literal)_
    - :329 `toContainText` expected `'emits nothing'` _(literal)_
    - :330 `toContainText` expected `'BBS 1986 §4'` _(literal)_
    - :331 `toContainText` expected `'HAC Algorithm 8.55 requires two distinct primes'` _(literal)_
    - :332 `toContainText` expected `'p,q ≡ 3 (mod 4)'` _(literal)_
    - :333 `toContainText` expected `'p,q ≡ 7 (mod 8)'` _(literal)_
    - :334 `toContainText` expected `'40 Miller–Rabin rounds'` _(literal)_
    - :335 `toContainText` expected `'assume the accepted candidates really are prime'` _(literal)_
    - :336 `toContainText` expected `'fresh uniform'` _(literal)_
    - :337 `toContainText` expected `'does not transmit r'` _(literal)_
    - :338 `toContainText` expected `'not every hand-picked seed'` _(literal)_
    - :339 `toContainText` expected `'short final-block support is an explicit teaching adaptation'` _(literal)_
    - :340 `toContainText` expected `'not a verbatim HAC case'` _(literal)_
    - :341 `toContainText` expected `'Goldwasser–Micali semantic security is based on quadratic residuosity'` _(literal)_
    - :342 `toContainText` expected `'HAC Note 8.58(i) states Blum–Goldwasser semantic security assuming integer factorization is intractable'` _(literal)_
    - :343 `toContainText` expected `'not BBS credential signing'` _(literal)_
    - :344 `toContainText` expected `'unauthenticated and malleable'` _(literal)_
    - :345 `toContainText` expected `'not evidence of pseudorandomness'` _(literal)_
    - :347 `toBeVisible` expected _no expected value_ _(none)_
    - :349 `toContainText` expected `'four modular exponentiations'` _(literal)_
    - :350 `toContainText` expected `'does not recover or need this particular pre-square root r'` _(literal)_
- `fresh coins are the default while manual coins are an explicit override` — e2e/claims.spec.ts:353
    - :355 `toHaveValue` expected `'fresh'` _(literal)_
    - :356 `toBeDisabled` expected _no expected value_ _(none)_
    - :359 `toHaveAttribute` expected `'data-bg-seed-mode','fresh'` _(expression)_
    - :361 `toBe` expected `1n` _(expression)_
- `same-seed control derives the two-time-pad XOR relation from both ciphertexts` — e2e/claims.spec.ts:364
    - :370 `expect` expected _no expected value_ _(none)_
    - :371 `toBe` expected `c` _(expression)_
    - :372 `toBe` expected `m` _(expression)_
    - :374 `toBe` expected `final2` _(expression)_
    - :377 `toEqual` expected `['First message'+c1+final1,'Second message'+c2+final2]` _(expression)_
    - :378 `toContainText` expected `'Fresh randomness is part of probabilistic encryption'` _(literal)_
- `empty messages do not claim a visible two-time-pad XOR leak` — e2e/claims.spec.ts:381
    - :384 `toHaveCount` expected `1` _(literal)_
    - :385 `toHaveCount` expected `1` _(literal)_
    - :388 `toContainText` expected `'there are no ciphertext bits to XOR'` _(literal)_
    - :389 `toContainText` expected `'only repeated final-state linkability remains visible'` _(literal)_
    - :390 `toHaveCount` expected `0` _(literal)_
- `the live BBS and HAC bit sequences have the documented one-state offset` — e2e/claims.spec.ts:393
    - :396 `toHaveLength` expected `2` _(literal)_
    - :400 `toEqual` expected `['BBS 1986 §4','x₀',bbs]` _(expression)_
    - :401 `toEqual` expected `['HAC 5.40','x₁',hac]` _(expression)_
    - :402 `toBe` expected `hac.slice(0,7)` _(expression)_
- `input and session retirement erase the stored stream scenario` — e2e/claims.spec.ts:405
    - :409 `toContainText` expected `'Retired: inputs changed'` _(literal)_
    - :411 `toHaveCount` expected `0` _(literal)_
    - :412 `toContainText` expected `'Encrypt a message first'` _(literal)_
    - :417 `toHaveAttribute` expected `'data-bg-secrets-cleared','session'` _(expression)_
    - :418 `toBeVisible` expected _no expected value_ _(none)_
    - :420 `toHaveCount` expected `0` _(literal)_
    - :421 `toContainText` expected `/session key changed|Encrypt a message first/` _(regex)_
    - :425 `toHaveAttribute` expected `'data-bg-secrets-cleared','session'` _(expression)_
    - :426 `toContainText` expected `'JavaScript does not prove memory zeroization'` _(literal)_
    - :428 `toHaveCount` expected `0` _(literal)_
    - :429 `toContainText` expected `'Generate a session key'` _(literal)_
    - :431 `expect` expected _no expected value_ _(none)_
    - :433 `toBe` expected `'panel'` _(literal)_
    - :434 `toBe` expected `''` _(literal)_
    - :436 `toBe` expected `'session'` _(literal)_
    - :437 `toBe` expected `''` _(literal)_
- `zero has one root and a valid nonsquare is classified` — e2e/claims.spec.ts:440
    - :447 `toContainText` expected `'0 is the only square root of 0 modulo ' + p` _(expression)_
    - :448 `toHaveText` expected `['0', '0']` _(expression)_
    - :452 `toContainText` expected `'No square roots'` _(literal)_
    - :453 `toHaveCount` expected `0` _(literal)_
    - :457 `toHaveCount` expected `1` _(literal)_
    - :458 `toContainText` expected `'Shortcut result'` _(literal)_
- `teaching scope and ciphertext sizes distinguish assumptions from observations` — e2e/claims.spec.ts:461
    - :465 `toContainText` expected `'quadratic-residuosity assumption'` _(literal)_
    - :466 `toContainText` expected `'classroom modulus provides no confidentiality'` _(literal)_
    - :469 `toContainText` expected `'A square coprime to N has four distinct roots'` _(literal)_
    - :472 `toBeVisible` expected _no expected value_ _(none)_
    - :473 `toContainText` expected `'probabilistic public-key encryption'` _(literal)_
    - :475 `toBeVisible` expected _no expected value_ _(none)_
    - :479 `toHaveCount` expected `0` _(literal)_
    - :482 `toHaveText` expected `bgBits` _(expression)_
    - :483 `toHaveText` expected `gmBits` _(expression)_

**Mutation records** (2 file(s)):

- `scripts/mutations.json` (13814 bytes)
- `scripts/mutations.mjs` (2554 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19082 bytes):

```markdown
Quadratic residues · Goldwasser–Micali · Rabin · Blum–Goldwasser · chosen-ciphertext attacks
```

Full README: https://github.com/systemslibrarian/crypto-lab-residue-gate/blob/HEAD/README.md

---

## AES Anatomy

- **slug**: `crypto-lab-aes-anatomy`
- **repo**: https://github.com/systemslibrarian/crypto-lab-aes-anatomy
- **live**: https://systemslibrarian.github.io/crypto-lab-aes-anatomy/
- **commit_sha**: `f5e72692090ab57ed360cfeab119495cc0e64fbd` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #4cc9f0
- **MISSING FIELDS**: why_it_matters, verification

**Name (H1)**: AES Anatomy  — _read from index.html_

**Subtitle**: FIPS 197 · GF(2⁸) · Key Expansion · Inverse Cipher  — _read from index.html_

**Description**: Build AES from byte arithmetic up — S-box, ShiftRows, MixColumns, key expansion and decryption — then break deliberately weakened variants and run a bounded AES-128 differential fault recovery, then show how accepted-output selection can still leak under a statistical ineffective-fault model.  — _read from index.html_

**Why it matters**: _MISSING_

**Card copy**: Build AES from field arithmetic through encryption and decryption, break weakened variants, recover a key from structured round-9 DFA, then rank one byte from accepted-output bias in a bounded statistical ineffective fault attack (SIFA) model. Explore four-round trail limits and recover a reduced four-round AES key with complete integral sets and separate verification.

**Chips**: AES-128/192/256 · GF(2⁸) · Differential Fault Analysis · Bounded SIFA

**Implements**: AES `src/aes/cipher.ts:6`

**Attacks shown**: Chosen-plaintext attack `src/ui/act10.ts:23`, Differential fault analysis `src/main.ts:102`, Key recovery `src/ui/act8.ts:152`, Known-plaintext attack `src/ui/act7.ts:78`, Statistical ineffective fault attack `src/attack/sifa.ts:22`

**References**: AEGIS-256, AES-CBC, SHA-256, TLS 1.3

**Standards body**: NIST

**Implementation**: hand-rolled AES / WebCrypto cross-check

**Spec citations, exactly as written**:

- `10.1007/10721064_26` — first seen README.md:90 (2×)
- `10.1007/3-540-45661-9_9` — first seen README.md:95 (2×)
- `10.1007/3-540-46035-7_7` — first seen README.md:91 (2×)
- `10.1007/978-3-540-45238-6_7` — first seen README.md:92 (2×)
- `10.46586/tches.v2018.i3.547-572` — first seen README.md:94 (2×)
- `10.46586/tches.v2025.i3.693-716` — first seen README.md:96 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:89 (3×)
- `CHES 2003` — first seen README.md:92 (2×)
- `doi.org/10.1007/10721064_26` — first seen README.md:90 (2×)
- `doi.org/10.1007/3-540-45661-9_9` — first seen README.md:95 (2×)
- `doi.org/10.1007/3-540-46035-7_7` — first seen README.md:91 (2×)
- `doi.org/10.1007/978-3-540-45238-6_7` — first seen README.md:92 (2×)
- `doi.org/10.1007/978-3-540-74735-2_13` — first seen README.md:45 (1×)
- `doi.org/10.46586/tches.v2018.i3.547-572` — first seen README.md:94 (2×)
- `doi.org/10.46586/tches.v2025.i3.693-716` — first seen README.md:41 (5×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:89 (2×)
- `ePrint 2003/010` — first seen README.md:39 (1×)
- `ePrint 2026/3159` — first seen README.md:157 (1×)
- `eprint.iacr.org/2010/440` — first seen README.md:39 (5×)
- `eprint.iacr.org/2018/071` — first seen README.md:45 (2×)
- `eprint.iacr.org/2019/536` — first seen README.md:45 (2×)
- `eprint.iacr.org/2026/3159` — first seen README.md:157 (1×)
- `FIPS 197` — first seen README.md:37 (13×)
- `FIPS 200` — first seen scripts/check-mutations.mjs:84 (4×)
- `fips197` — first seen README.md:47 (9×)
- `RFC 8446` — first seen README.md:37 (1×)
- `RFC 9846` — first seen README.md:37 (2×)
- `rfc9846` — first seen README.md:37 (2×)

**README — What Can Go Wrong**:

```text
Wrong byte order, a missing AES-256 key-schedule operation, retaining MixColumns in the last round, using the wrong inverse, or assuming the wrong fault location can produce plausible-looking bytes. Independent published vectors and browser recomputation catch those errors. A singular linear map in an affine ablation is an implementation alarm, while failure to find a linear model for full AES is an expected control outcome.

The affine-only fixture has mean avalanche 61.5 bits, complete byte dependency computed from the keyed cipher’s 128 basis columns after two rounds, and a working keyed inverse. It is nevertheless broken by one known pair. Every displayed control row is computed and checked; a green-looking average is not a security argument. Partial byte codebooks retain unknown bytes as dots, and an absent splice column is refused.
```

**Claims tested** (e2e/claims.spec.ts, 33 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:11
    - :11 `toHaveAttribute` expected `"data-verdict", verdict` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:12
    - :12 `toHaveClass` expected `cls` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:16
    - :16 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:26
    - :26 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:28
    - :28 `toBe` expected `await rows.count()` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `toBe` expected `await rows.locator('[data-match="true"]').count()` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:33
    - :33 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:34
    - :34 `expect` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toBeVisible` expected _no expected value_ _(none)_
- `Every field operation and 512 computed S-box entries match FIPS` — e2e/claims.spec.ts:105
    - :117 `toBe` expected `parseInt(aHex, 16)` _(expression)_
    - :118 `toBe` expected `parseInt(bHex, 16)` _(expression)_
    - :125 `toBe` expected `xtime` _(expression)_
    - :126 `toBe` expected `product` _(expression)_
    - :131 `toContainText` expected `"no inverse"` _(literal)_
    - :141 `toMatch` expected `/^[0-9a-f]{512}$/` _(regex)_
    - :142 `toBe` expected `fips.sbox.replaceAll(" ", "")` _(expression)_
    - :143 `toBe` expected _no expected value_ _(none)_
    - :146 `toBe` expected `"ed"` _(literal)_
    - :147 `toBe` expected `"63"` _(literal)_
    - :160 `toMatch` expected `/^[0-9a-f]{512}$/` _(regex)_
    - :161 `toBe` expected `fips.inverseSbox.replaceAll(" ", "")` _(expression)_
    - :162 `toBe` expected _no expected value_ _(none)_
- `All key words and Appendix B states including AddRoundKey XOR are independently checked` — e2e/claims.spec.ts:171
    - :183 `toEqual` expected `fips.expansions[idx].words` _(expression)_
    - :194 `toHaveLength` expected `11` _(literal)_
    - :197 `toEqual` expected `parse(row[7])` _(expression)_
    - :200 `toEqual` expected `[` _(expression)_
    - :205 `toBe` expected `fips.appendixB.rounds[i - 1].output` _(expression)_
    - :207 `toBe` expected `"OMITTED IN LAST ROUND"` _(literal)_
- `Browser WebCrypto uses the printed key and plaintext AES${size}` — e2e/claims.spec.ts:211
    - :221 `toBe` expected `independent` _(expression)_
    - :237 `toBe` expected `independent` _(expression)_
- `Inverse correct, forward-key and wrong-mix modes show computed mismatches` — e2e/claims.spec.ts:239
- `Independent browser recomputation: ${variant} 32 heldout successes and 32 realAES failures` — e2e/claims.spec.ts:251
    - :257 `toHaveText` expected _no expected value_ _(none)_
    - :270 `toHaveLength` expected `32` _(literal)_
    - :273 `expect` expected _no expected value_ _(none)_
    - :290 `toBe` expected `prefix === "broken"` _(expression)_
    - :291 `toBe` expected `String(prefix === "broken")` _(expression)_
    - :299 `toContainText` expected `"No linear model exists"` _(literal)_
    - :302 `toHaveCount` expected `3` _(literal)_
    - :303 `toContainText` expected _no expected value_ _(none)_
    - :309 `toContainText` expected `"appears in no known pair"` _(literal)_
- `Partial codebooks visibly retain unknown bytes and retire on genuine changes` — e2e/claims.spec.ts:312
    - :320 `toContainText` expected `"·"` _(literal)_
    - :321 `toContainText` expected `"unknown bytes"` _(literal)_
    - :329 `expect` expected _no expected value_ _(none)_
    - :330 `expect` expected _no expected value_ _(none)_
- `Invalid input lengths, native AES-192 capability, cancellation, and mid-flight retirement` — e2e/claims.spec.ts:332
    - :340 `toContainText` expected `"No padding or truncation"` _(literal)_
    - :341 `toContainText` expected `"found 2"` _(literal)_
    - :360 `toHaveText` expected `expected` _(expression)_
    - :361 `toHaveText` expected `expected` _(expression)_
    - :364 `toContainText` expected _no expected value_ _(none)_
    - :370 `toContainText` expected `"No padding or truncation"` _(literal)_
    - :371 `toContainText` expected `"found 2"` _(literal)_
    - :378 `expect` expected _no expected value_ _(none)_
    - :379 `toContainText` expected `"cancelled"` _(literal)_
    - :382 `expect` expected _no expected value_ _(none)_
    - :383 `toContainText` expected `"retired"` _(literal)_
    - :384 `toEqual` expected `[]` _(expression)_
- `Invisible focus probe demonstrates the focus gate is live` — e2e/claims.spec.ts:386
    - :395 `expect` expected _no expected value_ _(none)_
- `Control with an invertible linear model` — e2e/claims.spec.ts:400
    - :407 `toContainText` expected `"No linear model exists"` _(literal)_
    - :417 `toHaveLength` expected `32` _(literal)_
    - :419 `toBe` expected `"0".repeat(32)` _(expression)_
    - :420 `expect` expected _no expected value_ _(none)_
    - :423 `expect` expected _no expected value_ _(none)_
    - :426 `toBe` expected `"false"` _(literal)_
- `DFA display independently verifies recovered AES-128 key and candidate narrowing` — e2e/claims.spec.ts:432
    - :442 `toHaveLength` expected `4` _(literal)_
    - :447 `toBe` expected `String(column)` _(expression)_
    - :448 `toBe` expected `expectedPositions.join(", ")` _(expression)_
    - :449 `expect` expected _no expected value_ _(none)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :457 `toBe` expected `1` _(literal)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :459 `toMatch` expected `/^(?:[0-9a-f]{2} ){3}[0-9a-f]{2}$/` _(regex)_
    - :463 `toBe` expected `fips.appendixB.rounds[9].key` _(expression)_
    - :466 `toBe` expected `await page.locator("#key").inputValue()` _(expression)_
    - :475 `toBe` expected `await page.locator("#dfa-correct").innerText()` _(expression)_
    - :484 `toBe` expected `await page.locator("#dfa-heldout-correct").innerText()` _(expression)_
    - :486 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :487 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :488 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :489 `toContainText` expected _no expected value_ _(none)_
    - :492 `toContainText` expected `"common-mode fault"` _(literal)_
    - :493 `toContainText` expected `"basic chosen-location, per-column quartet-recovery model"` _(literal)_
    - :494 `toContainText` expected `"earlier-round extensions use different fault placements"` _(literal)_
    - :495 `toHaveAttribute` expected _no expected value_ _(none)_
    - :499 `toContainText` expected `"ineffective-fault leakage is a separate next lesson"` _(literal)_
- `implementation scope separates AES conformance from timing and fault resistance` — e2e/claims.spec.ts:502
    - :504 `toHaveAttribute` expected `"aria-label", "AES acts and Challenge"` _(expression)_
    - :505 `toContainText` expected _no expected value_ _(none)_
    - :510 `toContainText` expected `"six AES-NI instruction pairs separated by one opcode bit"` _(literal)_
    - :511 `toContainText` expected `"specific Intel, DRAM and Ubuntu systems"` _(literal)_
    - :512 `toContainText` expected `"not every AES-NI system"` _(literal)_
    - :513 `toHaveAttribute` expected _no expected value_ _(none)_
- `real AES ineffective faults drive statistical selection, controls, and scoped infection` — e2e/claims.spec.ts:519
    - :528 `toHaveText` expected `"2048"` _(literal)_
    - :529 `toHaveText` expected `"1280"` _(literal)_
    - :530 `toHaveText` expected `"768"` _(literal)_
    - :531 `toHaveText` expected `"1280"` _(literal)_
    - :532 `toHaveText` expected `"1280"` _(literal)_
    - :533 `toHaveText` expected `"1"` _(literal)_
    - :534 `toHaveText` expected `"0.180000"` _(literal)_
    - :536 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :547 `toEqual` expected _no expected value_ _(none)_
    - :560 `toHaveLength` expected `3` _(literal)_
    - :581 `toBe` expected `correct` _(expression)_
    - :582 `toBe` expected `faulty` _(expression)_
    - :583 `toBe` expected `correct === faulty ? "no alert" : "alert"` _(expression)_
    - :584 `toBe` expected `correct === faulty ? 'correct: ${correct}' : "suppressed"` _(expression)_
    - :590 `toEqual` expected `finiteSifaRows(keyByte, 0, 0x197197)` _(expression)_
    - :593 `expect` expected _no expected value_ _(none)_
    - :595 `toHaveText` expected `"1280"` _(literal)_
    - :596 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :597 `toContainText` expected _no expected value_ _(none)_
    - :604 `toBe` expected `"640"` _(literal)_
    - :605 `toBe` expected `"640"` _(literal)_
    - :606 `toBe` expected `"0.000000"` _(literal)_
    - :612 `toHaveText` expected `"2048"` _(literal)_
    - :613 `toHaveText` expected `"2048"` _(literal)_
    - :614 `toHaveText` expected `"all 256 tied"` _(literal)_
    - :615 `toHaveText` expected `"0.000000"` _(literal)_
    - :616 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :617 `toContainText` expected _no expected value_ _(none)_
    - :621 `toContainText` expected `"infected:"` _(literal)_
    - :622 `toBe` expected _no expected value_ _(none)_
    - :628 `toHaveText` expected `"2048"` _(literal)_
    - :629 `toHaveText` expected `"1280"` _(literal)_
    - :630 `toHaveText` expected `"1280"` _(literal)_
    - :631 `toHaveText` expected `"1"` _(literal)_
    - :632 `toContainText` expected `"clean reference ciphertext for the same plaintext and fixed context"` _(literal)_
- `Hidden elements never paint in all ten acts and after an attack` — e2e/claims.spec.ts:635
- `Valid key change retires every act and all auxiliary results` — e2e/claims.spec.ts:645
    - :650 `expect` expected _no expected value_ _(none)_
    - :664 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :667 `toHaveAttribute` expected `"data-verdict", "pass"` _(expression)_
    - :670 `expect` expected _no expected value_ _(none)_
    - :672 `expect` expected _no expected value_ _(none)_
    - :675 `expect` expected _no expected value_ _(none)_
    - :676 `toContainText` expected `"retired"` _(literal)_
    - :679 `expect` expected _no expected value_ _(none)_
- `Seeded affine fixture computes every check and the full negative claim` — e2e/claims.spec.ts:682
    - :686 `toHaveValue` expected `"128"` _(literal)_
    - :687 `toHaveValue` expected `"78e67caedfca8b764fbdc9a636c8f383"` _(literal)_
    - :691 `toHaveCount` expected `0` _(literal)_
    - :692 `toHaveCount` expected `3` _(literal)_
    - :694 `toBeVisible` expected _no expected value_ _(none)_
    - :695 `toHaveText` expected `negativeClaim` _(expression)_
- `Singular affine recovery renders an implementation alarm` — e2e/claims.spec.ts:700
- `a fault-experiment select narrowed outside the page's own options is refused` — e2e/claims.spec.ts:720
    - :737 `toHaveValue` expected `payload` _(expression)_
    - :742 `toHaveCount` expected `0` _(literal)_
    - :743 `toHaveCount` expected `0` _(literal)_
    - :744 `toHaveText` expected _no expected value_ _(none)_
    - :758 `toHaveCount` expected `0` _(literal)_
    - :759 `toHaveText` expected _no expected value_ _(none)_
    - :799 `toBeVisible` expected _no expected value_ _(none)_
- `Superbox spectral-bound note (ePrint 2026/3159)` — e2e/claims.spec.ts:806
- `(a) source ID and official link` — e2e/claims.spec.ts:807
    - :809 `expect` expected _no expected value_ _(none)_
    - :810 `expect` expected _no expected value_ _(none)_
    - :811 `toHaveAttribute` expected `"href", "https://eprint.iacr.org/2026/3159"` _(expression)_
- `(b) date and classification` — e2e/claims.spec.ts:814
    - :816 `expect` expected _no expected value_ _(none)_
    - :817 `expect` expected _no expected value_ _(none)_
    - :818 `expect` expected _no expected value_ _(none)_
- `(c) scope caveats: independent round keys, probabilistic, not individual trails, demo unchanged` — e2e/claims.spec.ts:821
    - :824 `expect` expected _no expected value_ _(none)_
    - :827 `toHaveCount` expected `1` _(literal)_
- `(d) no break/insecure wording next to a standardized primitive` — e2e/claims.spec.ts:830
    - :831 `toEqual` expected `[]` _(expression)_
- `(e) Act 3 and the page outputs are unchanged apart from the note` — e2e/claims.spec.ts:834
    - :844 `toBe` expected `baseline.act3Sha256` _(expression)_
    - :845 `toBe` expected `baseline.sha256` _(expression)_
    - :846 `toBe` expected `baseline.textContentSha256` _(expression)_
- `(f) README carries the same citation` — e2e/claims.spec.ts:849
    - :853 `expect` expected _no expected value_ _(none)_
    - :854 `expect` expected _no expected value_ _(none)_
    - :855 `expect` expected _no expected value_ _(none)_
    - :856 `expect` expected _no expected value_ _(none)_
    - :857 `toEqual` expected `[]` _(expression)_
    - :858 `toMatch` expected `/opencryptology\.org|utm_/` _(regex)_

**Mutation records** (2 file(s)):

- `mutation-evidence.json` (88181 bytes)
- `scripts/check-mutations.mjs` (31857 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22749 bytes):

```markdown
## What It Is

A ten-act, inspectable implementation of AES-128, AES-192 and AES-256. Build finite-field arithmetic and the S-box, trace every round and inverse, then remove one layer and run an oracle-only attack beside the same attack on full AES. A final Python Challenge lets students recover fresh AES-128 keys under the lab's declared chosen-location fault model. Real AES is the default; broken variants are opt-in teaching experiments.
```

Full README: https://github.com/systemslibrarian/crypto-lab-aes-anatomy/blob/HEAD/README.md

---

## Dedup Vault

- **slug**: `crypto-lab-dedup-vault`
- **repo**: https://github.com/systemslibrarian/crypto-lab-dedup-vault
- **live**: https://systemslibrarian.github.io/crypto-lab-dedup-vault/
- **commit_sha**: `3677c16bcffe31a9383451dc0ffc03abbb4d0928` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | PRIVACY | ATTACKS  ·  **level**: advanced  ·  **--accent**: #53e0b5
- **MISSING FIELDS**: verification

**Name (H1)**: Dedup Vault  — _read from src/main.ts_

**Subtitle**: Message-locked encryption · RFC 9497 VOPRF  — _read from src/main.ts_

**Description**: Run three real encryption choices for equal files, then measure which bytes deduplicate and which guesses become testable.  — _read from src/main.ts_

**Why it matters**: Encrypted deduplication saves repeated storage only by exposing structured metadata. This lesson shows when equality enables offline guessing, what a key server changes, and why length, upload timing, reference counts, and deletion events can still leak.  — _read from src/main.ts_

**Card copy**: Store identical encrypted files once: compare fresh-key, message-locked and server-aided encryption, measure deduplication and dictionary pressure, then separate possession, authorization, deletion, revocation and rotation.

**Chips**: Message-Locked Encryption · AES-CTR · AES-SIV · VOPRF

**Implements**: AES `src/crypto/aes.ts:74`, AES-CTR `src/crypto/aes.ts:74`, AES-SIV `src/crypto/aes.ts:115`, Message-Locked Encryption `src/crypto/aes.ts:57`, OPRF `src/crypto/voprf.ts:208`, P-256 `src/crypto/voprf.ts:85`, SHA-256 `src/crypto/bytes.ts:72`

**Attacks shown**: Dictionary attack `src/attacks/dictionary.ts:18`

**References**: CMAC, HMAC, OPAQUE, RSA

**Standards body**: IETF, NIST

**Implementation**: @noble/ciphers AES-CTR and AES-SIV / @noble/curves RFC 9497 P256-SHA256 VOPRF / local storage and attack models

**Spec citations, exactly as written**:

- `10.1007/11761679_23` — first seen README.md:155 (2×)
- `10.1007/978-3-642-38348-9_18.` — first seen README.md:153 (2×)
- `10.1109/ICDCS.2002.1022312` — first seen README.md:152 (2×)
- `10.1109/MSP.2010.187` — first seen README.md:156 (2×)
- `10.1145/2046707.2046765` — first seen README.md:157 (2×)
- `10.1145/2664168.2664169` — first seen README.md:159 (2×)
- `10.17487/RFC9497` — first seen README.md:158 (3×)
- `doi.org/10.1007/11761679_23` — first seen README.md:155 (2×)
- `doi.org/10.1109/ICDCS.2002.1022312` — first seen README.md:152 (2×)
- `doi.org/10.1109/MSP.2010.187` — first seen README.md:156 (2×)
- `doi.org/10.1145/2046707.2046765` — first seen README.md:157 (2×)
- `doi.org/10.1145/2664168.2664169` — first seen README.md:159 (2×)
- `doi.org/10.17487/RFC9497` — first seen README.md:158 (2×)
- `eprint.iacr.org/2011/207` — first seen src/main.ts:113 (1×)
- `eprint.iacr.org/2012/631` — first seen README.md:153 (4×)
- `eprint.iacr.org/2013/429` — first seen README.md:154 (3×)
- `EUROCRYPT 2006` — first seen README.md:155 (2×)
- `EUROCRYPT 2013` — first seen README.md:153 (3×)
- `NIST SP 800-38A` — first seen README.md:63 (3×)
- `RFC 5297` — first seen README.md:43 (7×)
- `RFC 9497` — first seen README.md:5 (13×)
- `rfc5297` — first seen README.md:63 (2×)
- `rfc9497` — first seen src/main.ts:110 (1×)

**Stated limitations (page)**:

- _(limitation, src/main.ts)_ What is implemented Local MLE: first 128 bits of SHA-256(P ∥ M), following DupLESS’s convergent-encryption formula but using a fixed lesson-specific 128-bit public parameter instead of a randomly sampled setup parameter. Server-aided mode: a modern adaptation using RFC 9497 verifiable OPRF mode with the P256-SHA256 suite. The client verifies the DLEQ proof against a pinned public key before accepting output; authentic provisioning of that key is outside this model. Data: AES-128-CTR with a fixed counter in the DupLESS-shaped deterministic model. Repeat encryption of the same value deliberately repeats key and counter to reveal equality, departing from ordinary CTR counter-uniqueness; using that pair for any different plaintext exposes the plaintext XOR. Capsules: per-user AES-SIV-CMAC-256 wrapping (a 32-byte combined key containing two AES-128 subkeys), authenticated to the owner, reference, and complete data ciphertext. What is not established This is not the exact DupLESS construction: it replaces the blind-RSA OPRF with a P-256 VOPRF, replaces DupLESS’s HMAC-SHA256/AES-CTR SIV capsule with RFC 5297 AES-CMAC-SIV, and omits its path/name handling. The original proof does not transfer automatically. The browser places client, key server, storage server, and attacker simulations in one origin; the role separation is pedagogical, not an isolation boundary. The nonce challenge returns a short hash but makes both sides read the complete modeled ciphertext. It is a bounded counter

**README — What Can Go Wrong**:

```text
- All roles execute in one browser origin. The UI does not establish process, network, hardware, or secret isolation.
- In this model, deterministic data ciphertext exposes repeat equality and the unpadded ciphertext exposes length. The storage service observes upload timing, references and deletion activity in both deterministic and random-key modes.
- Low-entropy files remain guessable. A per-principal request budget delays guesses; it does not create entropy or solve Sybil, distributed, eventual, or compromise attacks.
- The deterministic modes deliberately repeat an AES-CTR key and counter when the exact same plaintext value is repeated, exposing the equality needed for deduplication and departing from ordinary CTR counter uniqueness. The model intends each derived key for only one distinct plaintext value; using that key/counter pair for any different plaintext exposes the plaintext XOR.
- The data ciphertext has no independent authentication tag. The authenticated per-user capsule commits to the complete ciphertext, so an authorized client detects changes when opening the capsule; this is not a general multi-writer storage design.
- The capsule detects unauthenticated byte changes, but without trusted external version state it does not detect rollback or replay of an older valid `(Cdata, capsule)` pair.
- Revocation blocks future modeled storage reads and VOPRF derivations. It cannot erase plaintext, ciphertext, or keys already cached by a formerly authorized client.
- Rotation changes future VOPRF output and ciphertext. It neither rewrites nor revokes old objects.
- JavaScript execution is not guaranteed constant-time.
- [Noble Curves' security record](https://github.com/paulmillr/noble-curves/blob/main/README.md#security) identifies an all-scope Trail of Bits review of version 2.3.0; this lesson pins the later [2.4.0 release](https://github.com/paulmillr/noble-curves/releases/tag/2.4.0). [Noble Ciphers' security record](https://github.com/paulmillr/noble-ciphers/blob/main/README.md#security) identifies an all-scope Cure53 review of version 1.0.0, while [AES-SIV was introduced in version 2.1.1](https://github.com/paulmillr/noble-ciphers/releases/tag/2.1.1). Upstream vector and self-audit evidence is useful, but this exact AES-SIV code is not covered by that independent audit.

See [SECURITY.md](SECURITY.md) and [docs/a-d-01-brief.md](docs/a-d-01-brief.md) for the threat model and acceptance mapping.
```

**Claims tested** (e2e/claims.spec.ts, 11 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:14
    - :14 `toEqual` expected `[]` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:44
    - :44 `toHaveText` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:47
    - :47 `toHaveAttribute` expected _no expected value_ _(none)_
- `Dedup Vault learner-visible claims` — e2e/claims.spec.ts:100
- `three-mode table derives exact equality and byte accounting` — e2e/claims.spec.ts:101
    - :106 `toEqual` expected `[` _(expression)_
    - :114 `toBe` expected `row.firstKey === row.secondKey` _(expression)_
    - :115 `toBe` expected _no expected value_ _(none)_
    - :118 `toBe` expected `row.firstCapsule !== row.secondCapsule` _(expression)_
    - :131 `toBe` expected `fileBytes` _(expression)_
    - :132 `toBe` expected `fileBytes` _(expression)_
    - :133 `toBe` expected `expectedBlobs` _(expression)_
    - :134 `toBe` expected `String(expectedBlobs)` _(expression)_
    - :135 `toBe` expected `fileBytes * 2` _(expression)_
    - :136 `toBe` expected `'${fileBytes * 2} B'` _(expression)_
    - :137 `toBe` expected `expectedUniqueData` _(expression)_
    - :138 `toBe` expected `'${expectedUniqueData} B'` _(expression)_
    - :139 `toBe` expected `secondCapsuleBytes` _(expression)_
    - :140 `toBe` expected `expectedCapsuleBytes` _(expression)_
    - :141 `toBe` expected _no expected value_ _(none)_
    - :144 `toBe` expected `expectedTotal` _(expression)_
    - :145 `toBe` expected `'${expectedTotal} B'` _(expression)_
    - :146 `toBe` expected `expectedRatio` _(expression)_
    - :147 `toBe` expected `'${expectedRatio.toFixed(2)}×'` _(expression)_
    - :150 `expect` expected _no expected value_ _(none)_
    - :162 `expect` expected _no expected value_ _(none)_
    - :174 `toBe` expected `measured[2].firstCiphertext` _(expression)_
- `displayed AES-CTR key independently decrypts displayed ciphertext` — e2e/claims.spec.ts:177
    - :195 `toBe` expected `DEFAULT_FILE` _(expression)_
- `(DV-21) role views keep key-server, budgeted-client, and combined-compromise capabilities distinct` — e2e/claims.spec.ts:199
    - :211 `toEqual` expected `[` _(expression)_
    - :219 `expect` expected _no expected value_ _(none)_
    - :222 `expect` expected _no expected value_ _(none)_
    - :223 `expect` expected _no expected value_ _(none)_
    - :224 `expect` expected _no expected value_ _(none)_
- `(DV-18) dictionary outcomes follow computed comparisons and exact query budgets` — e2e/claims.spec.ts:229
    - :242 `toHaveLength` expected `9` _(literal)_
    - :243 `toEqual` expected `[` _(expression)_
    - :254 `expect` expected _no expected value_ _(none)_
    - :255 `expect` expected _no expected value_ _(none)_
    - :256 `expect` expected _no expected value_ _(none)_
    - :257 `expect` expected _no expected value_ _(none)_
    - :258 `expect` expected _no expected value_ _(none)_
    - :259 `expect` expected _no expected value_ _(none)_
    - :260 `expect` expected _no expected value_ _(none)_
    - :261 `expect` expected _no expected value_ _(none)_
    - :262 `expect` expected _no expected value_ _(none)_
    - :263 `toHaveAttribute` expected _no expected value_ _(none)_
    - :267 `toContainText` expected _no expected value_ _(none)_
    - :270 `toHaveAttribute` expected _no expected value_ _(none)_
- `(DV-12, DV-22) all lifecycle verdicts stay green while cached-copy revocation remains a visible limit` — e2e/claims.spec.ts:276
    - :280 `toHaveCount` expected `9` _(literal)_
    - :281 `expect` expected _no expected value_ _(none)_
    - :285 `expect` expected _no expected value_ _(none)_
    - :286 `expect` expected _no expected value_ _(none)_
    - :287 `expect` expected _no expected value_ _(none)_
    - :288 `expect` expected _no expected value_ _(none)_
    - :289 `expect` expected _no expected value_ _(none)_
    - :290 `expect` expected _no expected value_ _(none)_
    - :291 `expect` expected _no expected value_ _(none)_
    - :295 `toHaveAttribute` expected `"data-passed", "true"` _(expression)_
    - :296 `toContainText` expected _no expected value_ _(none)_
- `(DV-10, DV-23, DV-24) freshness distinguishes changes, no-ops, and rejected empty input` — e2e/claims.spec.ts:301
    - :315 `toHaveAttribute` expected _no expected value_ _(none)_
    - :320 `toContainText` expected _no expected value_ _(none)_
    - :327 `toHaveAttribute` expected _no expected value_ _(none)_
    - :332 `toContainText` expected _no expected value_ _(none)_
    - :338 `toHaveAttribute` expected _no expected value_ _(none)_
    - :343 `toContainText` expected `"stale"` _(literal)_
    - :347 `toHaveAttribute` expected _no expected value_ _(none)_
    - :352 `toContainText` expected _no expected value_ _(none)_
    - :359 `toBe` expected `changedBytes * 2 + 64` _(expression)_
    - :360 `toBe` expected `changedBytes + 64` _(expression)_
    - :364 `toHaveAttribute` expected _no expected value_ _(none)_
    - :372 `toHaveAttribute` expected _no expected value_ _(none)_
    - :378 `toHaveText` expected _no expected value_ _(none)_
    - :382 `toHaveAttribute` expected _no expected value_ _(none)_
- `(DV-11) adaptation and limitations remain visible rather than implied` — e2e/claims.spec.ts:389
    - :394 `toContainText` expected `"modern adaptation"` _(literal)_
    - :395 `toContainText` expected `"pinned public key"` _(literal)_
    - :396 `toContainText` expected _no expected value_ _(none)_
    - :399 `toContainText` expected _no expected value_ _(none)_
    - :402 `toContainText` expected `"Rate limits delay dictionary search"` _(literal)_
    - :403 `toContainText` expected _no expected value_ _(none)_
    - :406 `toContainText` expected _no expected value_ _(none)_
    - :409 `toContainText` expected `"postdates that independent audit"` _(literal)_
    - :410 `toHaveText` expected `[` _(expression)_
    - :420 `expect` expected _no expected value_ _(none)_
    - :428 `expect` expected _no expected value_ _(none)_
    - :434 `expect` expected _no expected value_ _(none)_
    - :440 `expect` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `challenge-mutation-evidence.json` (12706 bytes)
- `scripts/challenge-mutations.mjs` (10937 bytes)
- `scripts/claim-mutations.mjs` (19195 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22817 bytes):

```markdown
## What It Is

Dedup Vault is an executable lesson about encrypted deduplication, message-locked encryption (MLE), and server-aided key derivation. Two synthetic users upload the same bytes in three modes, and the page computes which encrypted objects become equal, what storage is saved, and when a dictionary attacker can confirm a guess. Its Challenge lets a learner write Python that finds which file of a short public list the vault stored, first with local keys (every guess can be tested) and then with a key server that answers only three times, and its visible Further reading section ties each exercise to the primary literature. The implementation uses real AES-128-CTR, AES-SIV-CMAC-256, SHA-256, and RFC 9497 P256-SHA256 VOPRF operations in the browser. Its storage, authentication, quota, and role boundaries are explicit teaching models, not hardened operational controls; this is not production storage software.

The page derives every displayed result from the TypeScript implementation in `src/`; it does not substitute hardcoded attack outcomes or storage totals.

### Fresh per-upload encryption

Each upload draws a new 128-bit data key and encrypts its file with AES-128-CTR. The counter is the all-zero 128-bit value, and each independently random key is used for one message. Equal plaintext uploads therefore normally have unequal data ciphertexts and occupy two content objects.

This is the no-deduplication comparison. It is not authenticated data encryption, and the demo does not recommend this construction as a production envelope format.

### Local message-locked encryption

The local mode follows the concrete convergent-encryption formula described in DupLESS, with one setup adaptation:

`​``text
data_key = first128(SHA-256(P || file))
Cdata    = AES-128-CTR(data_key, counter = 0, file)
`​``

DupLESS samples `P` as a random 128-bit public setup parameter. This lab instead fixes `P` to a reproducible, lesson-specific 16-byte application value in `src/crypto/aes.ts`. It separates this lesson's key space; it is not a password, salt, or defense against a dictionary attack. Equal files produce equal keys and equal `Cdata`, so a storage observer learns equality and an attacker can test low-entropy candidates offline.

### Server-aided derivation

The server-aided mode first computes a length-framed SHA-256 input over the scheme label, `P`, and the entire file. It then runs RFC 9497 VOPRF mode with the P256-SHA256 suite:

`​``text
input    = SHA-256(frame("dedup-vault/v1/voprf-input", P, file))
output   = VOPRF.Finalize(input, blind, evaluated, blinded, public_key, proof)
data_key = first128(output)
Cdata    = AES-128-CTR(data_key, counter = 0, file)
`​``

The client pins a public key before its request sequence and verifies the DLEQ proof against that key during `Finalize`; a changed proof, evaluated element, or coherent response under a substitute key is rejected. The proof establishes consistency with the pinned key, not that the key is authentic. Authentic public-key provisioning is outside the model. The modeled key server accepts only an allowlisted principal label before evaluation and allows exactly `q` successful requests per principal and epoch. That label represents the result of an external authentication step; this lab does not implement an authentication protocol.

This is a modern P-256 VOPRF adaptation of the server-aided idea in DupLESS. DupLESS used a blind-RSA OPRF, so its original proof does not automatically establish this substituted construction. The model demonstrates the boundary: rate limiting can delay a dictionary search, but additional identities, later epochs, collusion, or key-server compromise expand or remove that online boundary.

### Per-user key capsules

Each user has a distinct wrapping key, and each reference has a distinct capsule. The 16-byte data key is wrapped with RFC 5297 AES-SIV-CMAC-256 under a 32-byte combined key containing two AES-128 subkeys. This is another explicit adaptation:

[…truncated here; the full text is in labs.jsonl]
```

Full README: https://github.com/systemslibrarian/crypto-lab-dedup-vault/blob/HEAD/README.md

---

## Lattice IBE

- **slug**: `crypto-lab-lattice-ibe`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lattice-ibe
- **live**: https://systemslibrarian.github.io/crypto-lab-lattice-ibe/
- **commit_sha**: `ae49f7dc14a508e1a486769c510516c9e1376bda` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #62e6b4
- **MISSING FIELDS**: verification

**Name (H1)**: Lattice IBE  — _read from index.html_

**Subtitle**: GPV IBE · Dual-LWE · Toy Parameters  — _read from index.html_

**Description**: Hash an exact identity to a public syndrome, extract its private preimage with a GPV trapdoor, and test real dual-LWE encryption against a public attack on deliberately tiny parameters.  — _read from index.html_

**Why it matters**: Identity-based encryption can let a sender encrypt directly to an address instead of first finding a certificate. The tradeoff is central key escrow: whoever controls the master trapdoor can derive every recipient key, and insecure parameters erase the promised protection.  — _read from index.html_

**Card copy**: Lattice identity-based encryption: map identity bytes to a lattice syndrome, sample a trapdoor preimage, encrypt bits with GPV dual-LWE, then break the deliberately tiny profile with a public bounded search.

**Chips**: GPV IBE · SampleISIS · Dual-LWE · Toy Parameters

**Implements**: LWE `src/ibe.ts:41`, SHA-256 `src/hash.ts:21`

**Attacks shown**: _none derived_

**References**: AES, AES-GCM, BLS signatures, BLS12-381, Boneh-Franklin IBE, GGH, HIBE, HKDF, ML-KEM, Pairing

**Standards body**: NIST

**Implementation**: WebCrypto SHA-256 / local TypeScript bounded GPV SampleISIS, discrete-Gaussian and dual-LWE teaching implementation

**Spec citations, exactly as written**:

- `10.1007/11761679_17` — first seen README.md:126 (2×)
- `10.1007/3-540-39568-7_5` — first seen README.md:132 (2×)
- `10.1007/3-540-45708-9_19` — first seen README.md:128 (2×)
- `10.1007/978-3-030-71522-9_1464`,` — first seen README.md:107 (1×)
- `10.1007/978-3-642-13190-5_28` — first seen README.md:131 (2×)
- `10.1109/ccc.2010.26` — first seen README.md:127 (2×)
- `10.1145/1374376.1374407` — first seen README.md:125 (2×)
- `10.1515/jmc-2015-0016` — first seen README.md:129 (2×)
- `10.6028/NIST.FIPS.180-4` — first seen README.md:130 (2×)
- `CRYPTO ’84` — first seen README.md:132 (2×)
- `CRYPTO 2002` — first seen README.md:128 (2×)
- `doi.org/10.1007/11761679_17` — first seen README.md:126 (2×)
- `doi.org/10.1007/3-540-39568-7_5` — first seen README.md:132 (2×)
- `doi.org/10.1007/3-540-45708-9_19` — first seen README.md:128 (2×)
- `doi.org/10.1007/978-3-030-71522-9_1464` — first seen README.md:107 (2×)
- `doi.org/10.1007/978-3-642-13190-5_28` — first seen README.md:131 (2×)
- `doi.org/10.1109/ccc.2010.26` — first seen README.md:127 (2×)
- `doi.org/10.1145/1374376.1374407` — first seen README.md:125 (3×)
- `doi.org/10.1515/jmc-2015-0016` — first seen README.md:129 (2×)
- `doi.org/10.6028/NIST.FIPS.180-4` — first seen README.md:130 (2×)
- `EUROCRYPT 2006` — first seen README.md:126 (2×)
- `EUROCRYPT 2010` — first seen README.md:106 (3×)
- `FIPS 180-4` — first seen README.md:130 (2×)
- `FIPS 203` — first seen README.md:71 (5×)

**README — What Can Go Wrong**:

```text
- The public bounded search finds a working private preimage because the dimensions are deliberately tiny.
- A changed identity produces a different target, so the first identity's key fails the public relation.
- A one-coordinate key mutation is rejected by `A e = u mod q` before decryption.
- A valid key for the wrong identity still makes the unauthenticated bit decoder output a bit; that output is not an authentication signal.
- An oversized scalar error flips the decoded bit, demonstrating that correctness depends on the noise bound.
- Changing any input retires the old result immediately. Invalid or equal identities produce a named error and no stale verdict.

The profile has a valid prime modulus and a complete q-ary-kernel basis, but it does not meet the cited asymptotic floors `m >= 5 n lg q` for the trapdoor-generation context or `m >= 2 n lg q` for the dual system. It also uses a fixed matrix rather than `TrapGen`, a deterministic xorshift generator rather than cryptographic randomness, and centered-binomial teaching errors instead of GPV's discretized normal distribution.
```

**Claims tested** (e2e/claims.spec.ts, 15 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:28
    - :28 `toHaveAttribute` expected `'data-app-ready', 'true'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:29
    - :29 `toHaveAttribute` expected `'data-result-state', 'fresh'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:30
    - :30 `toBeVisible` expected _no expected value_ _(none)_
- `renders a fresh default run and keeps the security boundary visible` — e2e/claims.spec.ts:61
    - :63 `toHaveText` expected `'Lattice IBE'` _(literal)_
    - :64 `toHaveText` expected `'GPV IBE · Dual-LWE · Toy Parameters'` _(literal)_
    - :65 `toContainText` expected `'central key escrow'` _(literal)_
    - :66 `toContainText` expected `'insecure parameters erase the promised protection'` _(literal)_
    - :67 `toContainText` expected `'1 Corinthians 10:31'` _(literal)_
    - :68 `toContainText` expected `'Mechanism toy, not secure parameters'` _(literal)_
    - :69 `toContainText` expected `'Recovered bit 1'` _(literal)_
    - :70 `toContainText` expected `'not TrapGen / not uniform'` _(literal)_
    - :71 `toContainText` expected `'rank_q(A) = 2'` _(literal)_
    - :72 `toContainText` expected `'not cryptographic'` _(literal)_
    - :73 `toBeVisible` expected _no expected value_ _(none)_
    - :74 `toBeVisible` expected _no expected value_ _(none)_
- `recomputes the identity hash and unbiased syndrome outside the app` — e2e/claims.spec.ts:77
    - :80 `toHaveText` expected `expected.digest` _(expression)_
    - :81 `toEqual` expected `expected.syndrome` _(expression)_
    - :82 `expect` expected _no expected value_ _(none)_
- `checks the extracted key against the public equation independently` — e2e/claims.spec.ts:86
    - :90 `toEqual` expected `syndrome` _(expression)_
    - :92 `toBeCloseTo` expected `Math.sqrt(squaredNorm), 3` _(expression)_
    - :93 `toHaveText` expected `'same cached e returned'` _(literal)_
- `recomputes both ciphertext coordinates and the decryption residual` — e2e/claims.spec.ts:96
    - :110 `toEqual` expected `expectedP` _(expression)_
    - :111 `toBe` expected `mod(dot(syndrome, secret) + scalarError + HALF_Q)` _(expression)_
    - :114 `toBe` expected `phase` _(expression)_
    - :115 `toHaveText` expected `'${residual} = ${residual}'` _(expression)_
- `shows all four executed SampleD rounds in reverse basis order` — e2e/claims.spec.ts:118
    - :121 `toHaveCount` expected `4` _(literal)_
    - :122 `toEqual` expected `['4', '3', '2', '1']` _(expression)_
    - :124 `expect` expected _no expected value_ _(none)_
- `verifies that the public-search key breaks only the tiny profile` — e2e/claims.spec.ts:128
    - :131 `expect` expected _no expected value_ _(none)_
    - :132 `expect` expected _no expected value_ _(none)_
    - :135 `toEqual` expected `syndrome` _(expression)_
    - :136 `toContainText` expected `'It never receives T'` _(literal)_
- `keeps changed-key, changed-identity, wrong-key, and noise controls distinct` — e2e/claims.spec.ts:139
    - :141 `toContainText` expected `'Refused'` _(literal)_
    - :142 `toContainText` expected `'Refused before decryption'` _(literal)_
    - :143 `toContainText` expected `'no authentication signal'` _(literal)_
    - :144 `toContainText` expected `'correctness depends on the noise bound'` _(literal)_
- `retires stale outputs and derives a new run from changed inputs` — e2e/claims.spec.ts:147
    - :151 `toHaveAttribute` expected `'data-result-state', 'stale'` _(expression)_
    - :152 `toBeHidden` expected _no expected value_ _(none)_
    - :153 `toContainText` expected `'prior verdict was retired'` _(literal)_
    - :155 `toHaveAttribute` expected `'data-result-state', 'fresh'` _(expression)_
    - :156 `toHaveText` expected `oldSyndrome` _(expression)_
    - :158 `toEqual` expected `expected.syndrome` _(expression)_
- `shows an error and no stale results for an invalid relation request` — e2e/claims.spec.ts:161
    - :165 `toHaveAttribute` expected `'data-result-state', 'error'` _(expression)_
    - :166 `toBeHidden` expected _no expected value_ _(none)_
    - :167 `toContainText` expected `'SCENARIO_IDENTITIES'` _(literal)_
- `reruns both message bits instead of pinning one favorable result` — e2e/claims.spec.ts:170
    - :175 `toContainText` expected `'Recovered bit 0'` _(literal)_
    - :179 `toContainText` expected `'Recovered bit 1'` _(literal)_
- `links the claimed systems and primary publications` — e2e/claims.spec.ts:182
    - :185 `expect` expected _no expected value_ _(none)_
    - :186 `expect` expected _no expected value_ _(none)_
    - :187 `expect` expected _no expected value_ _(none)_
    - :188 `expect` expected _no expected value_ _(none)_
    - :189 `toMatch` expected `/[😀-🙏]/u` _(regex)_
- `editing the identity during a calculation keeps the old result retired` — e2e/claims.spec.ts:192
    - :200 `toBeEnabled` expected _no expected value_ _(none)_
    - :201 `toHaveAttribute` expected `'data-result-state', 'stale'` _(expression)_
    - :202 `toBeHidden` expected _no expected value_ _(none)_
    - :204 `toContainText` expected `'Fresh result for updated@example.edu'` _(literal)_

**Mutation records** (4 file(s)):

- `mutation-evidence-challenge.json` (13613 bytes)
- `scripts/challenge-mutations.mjs` (9320 bytes)
- `scripts/check-challenge-mutations.mjs` (7321 bytes)
- `scripts/mutations.mjs` (8590 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18520 bytes):

```markdown
## What It Is

Lattice IBE is a bounded, executable lesson for the random-oracle identity-based encryption construction of Gentry, Peikert, and Vaikuntanathan (GPV). It maps exact identity bytes to a public lattice syndrome, uses a short basis of the complete q-ary kernel to sample a private preimage, and runs the paper's dual-LWE bit-encryption equations.

Identity-based encryption lets a sender address ciphertext to an identity such as an email address without first retrieving that recipient's certificate. It also creates central key escrow: the authority holding the master trapdoor can derive every recipient key. This lab makes both the mechanism and that trust boundary visible.

A Python Challenge at the end of the page lets students write the public attack themselves: find a short key for a fresh identity from public values alone, then read 16 bits encrypted to it, and measure how often their program wins.

Every displayed value comes from the current browser run. The fixed `n = 2`, `m = 4` profile is intentionally insecure: it fails the source theorem's dimension and distribution requirements, and the page demonstrates a successful public preimage search. This is a mechanism lesson, not production cryptography, an approved post-quantum profile, or a security proof.
```

Full README: https://github.com/systemslibrarian/crypto-lab-lattice-ibe/blob/HEAD/README.md

---

## Anamorphic Channel

- **slug**: `crypto-lab-anamorphic`
- **repo**: https://github.com/systemslibrarian/crypto-lab-anamorphic
- **live**: https://systemslibrarian.github.io/crypto-lab-anamorphic/
- **commit_sha**: `64bf52fb875f551f81a6560faf305d41dab934d2` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | PRIVACY  ·  **level**: advanced  ·  **--accent**: #7bdff2
- **MISSING FIELDS**: verification

**Name (H1)**: Anamorphic Channel  — _read from src/main.ts_

**Subtitle**: Synchronized robust Anamorphic ElGamal · EUROCRYPT 2024  — _read from src/main.ts_

**Description**: Run one real ristretto255  — _read from src/main.ts_

**Why it matters**: Ordinary public-key encryption stops protecting a message once its secret key is compelled or seized. Receiver-anamorphic encryption asks whether that surrendered key can still open the prescribed overt message while a separate, undisclosed double key recovers an additional message from the same conventional ciphertext.  — _read from src/main.ts_

**Card copy**: Hide a second message in ElGamal: one Ristretto ciphertext opens under the ordinary key you surrender and under a separate PRF double key. See counter reuse, wrong-key and wrong-counter failures, and exactly what the construction does not prove.

**Chips**: Anamorphic Encryption · ElGamal · Ristretto255 · HMAC-SHA-512

**Implements**: Anamorphic encryption `src/anamorphic.ts:260`, ElGamal `src/anamorphic.ts:230`, HMAC `src/anamorphic.ts:178`, ristretto255 `src/anamorphic.ts:1`, SHA-256 `src/anamorphic.ts:309`, SHA-512 `src/anamorphic.ts:3`

**Attacks shown**: _none derived_

**References**: EC point arithmetic, ECDSA, Ed25519

**Standards body**: IETF, NIST

**Implementation**: @noble/curves ristretto255 / @noble/hashes HMAC-SHA-512 and SHA-256 / local TypeScript bounded synchronized robust Anamorphic ElGamal teaching implementation

**Spec citations, exactly as written**:

- `10.1007/978-1-4684-4730-9_5` — first seen README.md:146 (2×)
- `10.1007/978-3-031-07085-3_2` — first seen README.md:141 (2×)
- `10.1007/978-3-031-58723-8_1` — first seen README.md:140 (2×)
- `10.1007/978-3-031-68379-4_11` — first seen README.md:144 (2×)
- `10.1007/978-3-032-01881-6_14` — first seen README.md:145 (2×)
- `10.1109/tit.1985.1057074` — first seen README.md:142 (2×)
- `10.17487/RFC9496` — first seen README.md:147 (2×)
- `10.56553/popets-2023-0104` — first seen README.md:143 (2×)
- `CRYPTO 2024` — first seen README.md:144 (2×)
- `CRYPTO 2025` — first seen README.md:145 (2×)
- `doi.org/10.1007/978-1-4684-4730-9_5` — first seen README.md:146 (2×)
- `doi.org/10.1007/978-3-031-07085-3_2` — first seen README.md:141 (2×)
- `doi.org/10.1007/978-3-031-58723-8_1` — first seen README.md:140 (2×)
- `doi.org/10.1007/978-3-031-68379-4_11` — first seen README.md:144 (2×)
- `doi.org/10.1007/978-3-032-01881-6_14` — first seen README.md:145 (2×)
- `doi.org/10.1109/tit.1985.1057074` — first seen README.md:142 (2×)
- `doi.org/10.17487/RFC9496` — first seen README.md:147 (2×)
- `doi.org/10.56553/popets-2023-0104` — first seen README.md:143 (2×)
- `eprint.iacr.org/2022/639` — first seen README.md:89 (2×)
- `EUROCRYPT 2022` — first seen README.md:89 (4×)
- `EUROCRYPT 2024` — first seen README.md:88 (6×)
- `RFC 9496` — first seen README.md:46 (7×)
- `rfc9496` — first seen README.md:90 (2×)

**Stated limitations (page)**:

- _(scope-note, src/main.ts)_ This is the paper’s Construction 6 / Figure 11 written additively. Ristretto’s group order is ${GROUP_ORDER}. Lemma 5.1 is what licenses + as the paper’s own ⊕: it proves ElGamal is selective-randomness recoverable with addition modulo q as the randomness-space group operation. Here q is the group order; ℓ = 8 is only the covert-table size.
- _(scope-note, src/main.ts)_ Persiano, Phan and Yung reject the second and third shapes in the paper that introduced this model. Appending a separately encrypted string to an ordinary ciphertext is the construction they raise and then discard, because a user with nothing to hide has no reason to attach one, so attaching one is itself the signal. The point of the construction above is that the ciphertext is the ordinary ciphertext — no field is added, and the covert symbol lives in randomness the scheme was always going to sample.
- _(caveat, src/main.ts)_ The sender card’s verdict is a claim about the wire object — two canonically re-decodable Ristretto points and no third field. It is not evidence that the two ciphertext distributions are alike; that is Lemma 4.3 and it is computational.

**README — What Can Go Wrong**:

```text
- A normally randomized ElGamal ciphertext opens under the ordinary key but returns bottom under the double key in the deterministic control run.
- The anamorphic ciphertext returns bottom under the wrong counter and an independently generated double key.
- Reusing the same double key, counter and covert symbol repeats `C2`; the page labels that event linkable. Advancing the counter changes `C2`.
- The classroom audit recomputes `r = covertScalar + F(K,counter) mod groupOrder` but explicitly sits outside either modeled receiver view.
- Tests expose ordinary ElGamal malleability: changing `C1` can change the overt plaintext without changing the `C2`-derived covert view.

Lemma 4.4 bounds robustness by `Adv^prf + q·ℓ/ρ`. For `ℓ = 8`, `ρ` the ristretto255 group order and one query, the second term is `8/ρ`, which is strictly less than `2^-249`. The page prints that term and says in words that the PRF term is not derivable there. It never prints zero: this is a bound, not a claim that false recognition is impossible.
```

**Claims tested** (e2e/claims.spec.ts, 13 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:13
    - :13 `toHaveAttribute` expected `'data-state', 'complete'` _(expression)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:18
    - :18 `expect` expected _no expected value_ _(none)_
- `uses the exact Crypto Lab frame and states the randomness group exactly` — e2e/claims.spec.ts:21
    - :22 `toHaveCount` expected `1` _(literal)_
    - :23 `toContainText` expected `'CRYPTO LAB'` _(literal)_
    - :24 `expect` expected _no expected value_ _(none)_
    - :26 `expect` expected _no expected value_ _(none)_
    - :30 `toHaveCount` expected `1` _(literal)_
    - :31 `toHaveCount` expected `1` _(literal)_
    - :32 `toHaveText` expected `'Anamorphic Channel'` _(literal)_
    - :33 `expect` expected _no expected value_ _(none)_
    - :35 `toContainText` expected `'one real ristretto255 ciphertext'` _(literal)_
    - :39 `expect` expected _no expected value_ _(none)_
    - :42 `toContainText` expected `'WHY IT MATTERS'` _(literal)_
    - :43 `toContainText` expected `'compelled or seized'` _(literal)_
    - :44 `toHaveCount` expected `1` _(literal)_
    - :45 `toContainText` expected `'1 Corinthians 10:31'` _(literal)_
    - :48 `toContainText` expected `'r = m̂ + t mod q'` _(literal)_
    - :49 `toContainText` expected `'ℓ = 8'` _(literal)_
    - :50 `toContainText` expected `'mod ℓ'` _(literal)_
    - :53 `toContainText` expected `'F: K × [2³²] → Z_q'` _(literal)_
    - :54 `toContainText` expected `'Z_ℓ'` _(literal)_
    - :58 `toContainText` expected `'mod q'` _(literal)_
    - :59 `toContainText` expected `'mod ℓ'` _(literal)_
- `one ciphertext supports the separately derived ordinary and double-key views` — e2e/claims.spec.ts:62
    - :66 `toContainText` expected `'One 64-byte object'` _(literal)_
    - :67 `toContainText` expected `'C₁, C₂ only'` _(literal)_
    - :68 `toHaveText` expected `'YES'` _(literal)_
    - :69 `toHaveClass` expected `/pass/` _(regex)_
    - :76 `toHaveText` expected `/^[0-9a-f]{64}$/` _(regex)_
    - :77 `expect` expected _no expected value_ _(none)_
    - :79 `toHaveClass` expected `/pass/` _(regex)_
    - :81 `expect` expected _no expected value_ _(none)_
    - :83 `toHaveClass` expected `/pass/` _(regex)_
    - :84 `toContainText` expected `'Ordinary sk needed?'` _(literal)_
    - :85 `toContainText` expected `'NO'` _(literal)_
- `negative controls and synchronization failure are rendered from the run` — e2e/claims.spec.ts:88
    - :91 `expect` expected _no expected value_ _(none)_
    - :94 `toHaveText` expected `'⊥'` _(literal)_
    - :95 `toHaveClass` expected `/pass/` _(regex)_
    - :97 `toContainText` expected `/8\/\d+ < 2\^-249/` _(regex)_
    - :98 `toContainText` expected `'YES — LINKABLE'` _(literal)_
    - :99 `toContainText` expected `'Advancing the counter changes C₂'` _(literal)_
    - :102 `toHaveAttribute` expected `'open', ''` _(expression)_
    - :103 `toContainText` expected `'recomputed: YES'` _(literal)_
- `fresh execution replaces the prior keys and ciphertext` — e2e/claims.spec.ts:106
    - :125 `toBe` expected `firstCiphertext` _(expression)_
    - :126 `toBe` expected `firstKey` _(expression)_
- `changing an input retires all verdicts from the old experiment` — e2e/claims.spec.ts:129
    - :131 `toHaveCount` expected `2` _(literal)_
    - :134 `toHaveAttribute` expected `'data-state', 'stale'` _(expression)_
    - :135 `toContainText` expected `'previous verdict has been retired'` _(literal)_
    - :136 `toHaveCount` expected `0` _(literal)_
- `an invalid counter fails closed before a claim is shown` — e2e/claims.spec.ts:139
    - :143 `toHaveAttribute` expected `'data-state', 'error'` _(expression)_
    - :144 `toContainText` expected `'whole-number counter'` _(literal)_
    - :145 `toHaveCount` expected `0` _(literal)_
    - :149 `toHaveAttribute` expected `'data-state', 'complete'` _(expression)_
- `every declared adaptation is named on the page, not buried in prose` — e2e/claims.spec.ts:152
    - :154 `toBeVisible` expected _no expected value_ _(none)_
    - :156 `toBeVisible` expected _no expected value_ _(none)_
    - :158 `toContainText` expected `'RFC 9496'` _(literal)_
    - :159 `toContainText` expected `'ℓ = 8'` _(literal)_
    - :160 `toContainText` expected `'not interoperable'` _(literal)_
    - :161 `toContainText` expected `'cannot contain the ordinary secret'` _(literal)_
- `the limits separate the PRF from DDH and keep robustness a bound` — e2e/claims.spec.ts:164
    - :166 `toContainText` expected `'needs the PRF alone'` _(literal)_
    - :167 `toContainText` expected `'no DDH'` _(literal)_
    - :168 `toContainText` expected `'makes ordinary ElGamal IND-CPA'` _(literal)_
    - :169 `toContainText` expected `'total and retroactive'` _(literal)_
    - :170 `toContainText` expected `'No interoperability claim'` _(literal)_
    - :171 `toContainText` expected `'never zero'` _(literal)_
    - :172 `toContainText` expected `'proves indistinguishability'` _(literal)_
- `the independent-key control shows it used a different key` — e2e/claims.spec.ts:175
    - :179 `expect` expected _no expected value_ _(none)_
    - :180 `toMatch` expected `/^[0-9a-f]{24}$/` _(regex)_
    - :181 `toBe` expected `fingerprints[1]` _(expression)_
    - :182 `toHaveText` expected `'⊥'` _(literal)_
- `the wire-shape verdict is qualified as syntactic, not distributional` — e2e/claims.spec.ts:185
    - :187 `toContainText` expected `'wire shape only'` _(literal)_
    - :188 `toContainText` expected `'not evidence'` _(literal)_
    - :189 `toContainText` expected `'computational'` _(literal)_
- `the comparison table preserves all three claim boundaries` — e2e/claims.spec.ts:192
    - :194 `toHaveCount` expected `3` _(literal)_
    - :195 `toContainText` expected `'no mode or role field'` _(literal)_
    - :196 `toContainText` expected `'surrendered ordinary secret key'` _(literal)_
    - :197 `toContainText` expected `'Not encryption and not anamorphic security'` _(literal)_
    - :198 `toContainText` expected `'No role privacy'` _(literal)_
    - :199 `toContainText` expected `'not anamorphic encryption'` _(literal)_
    - :200 `toContainText` expected `'raise and then discard'` _(literal)_

**Mutation records** (1 file(s)):

- `scripts/mutations.mjs` (9323 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 16184 bytes):

```markdown
## What It Is

Anamorphic Channel is a bounded, executable lesson for ordinary-key disclosure in receiver-anamorphic public-key encryption. It implements Banfi, Gegier, Hirt, Maurer and Rito's synchronized robust anamorphic ElGamal extension (`SyncAnamElGamal`, Construction 6 / Figure 11) over the real `ristretto255` prime-order group. One ordinary two-point ElGamal ciphertext opens to a prescribed overt group message under the surrendered ordinary secret key, while a separate PRF double key and synchronized counter recover one bounded covert symbol from that same ciphertext.

This is a mechanism lesson, not a deployment system. It does not establish coercion resistance by running a browser sample, and it does not add integrity, CCA security, metadata protection, key exchange, counter recovery or production key custody.
```

Full README: https://github.com/systemslibrarian/crypto-lab-anamorphic/blob/HEAD/README.md

---

## Honey Encryption

- **slug**: `crypto-lab-honey-encryption`
- **repo**: https://github.com/systemslibrarian/crypto-lab-honey-encryption
- **live**: https://systemslibrarian.github.io/crypto-lab-honey-encryption/
- **commit_sha**: `2ffdfd15f35cb42d36173a332872484cd259281f` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | HASHING & KDFS  ·  **level**: intermediate  ·  **--accent**: #c8b560
- **MISSING FIELDS**: verification

**Name (H1)**: Honey Encryption  — _read from index.html_

**Subtitle**: DTE-then-encrypt · ePrint 2014/155  — _read from index.html_

**Description**: Encrypt a card number under a weak password, then decrypt it under every wrong password you like — each one yields a card that passes its own check digit, so the brute-force search that breaks ordinary encryption has nothing left to recognise.  — _read from index.html_

**Why it matters**: A brute-force attack needs a way to know when it has succeeded. Ordinary encryption hands it one for free: wrong passwords produce garbage, and authenticated modes simply say no. Take that signal away and a one-percent password can protect a secret about as well as the password is likely — but only for the one thing, and not in three cases this page also shows you.  — _read from index.html_

**Card copy**: Encrypt a card number under a weak password, then decrypt it under every wrong password you like and watch each one hand back a card that passes its own check digit — then break it three ways.

**Chips**: Honey Encryption · Distribution-Transforming Encoder · PBKDF2-HMAC-SHA-256 · AES-CTR · AES-GCM · Luhn Check

**Implements**: AES `src/he/pbe.ts:77`, AES-CTR `src/he/pbe.ts:77`, AES-GCM `src/he/pbe.ts:78`, HMAC `src/he/hmac.ts:38`, PBKDF2 `src/he/pbkdf2.ts:24`, SHA-256 `src/he/hmac.ts:38`

**Attacks shown**: Brute force `src/ui/ex3-honey.ts:245`, Dictionary attack `src/ui/ex1-ordinary.ts:61`, Known-plaintext attack `src/he/attacks.ts:162`, Malleability (unspecified) `src/ui/ex6-limits.ts:67`

**Comment-only (named in code comments, not executed)**: One-time pad `src/he/he.ts:9`

**References**: One-time pad, RSA, bcrypt

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-319-61273-7_7` — first seen README.md:207 (3×)
- `10.1007/978-3-642-55220-5_17` — first seen README.md:204 (2×)
- `10.1007/978-3-662-49890-3_29` — first seen README.md:205 (3×)
- `10.1109/sp.2015.36` — first seen README.md:208 (2×)
- `10.1145/2891411` — first seen README.md:210 (3×)
- `10.1145/2976749.2978416` — first seen README.md:209 (2×)
- `10.4230/LIPIcs.ITC.2021.23` — first seen README.md:206 (3×)
- `doi.org/10.1007/978-3-319-61273-7_7` — first seen README.md:207 (3×)
- `doi.org/10.1007/978-3-642-55220-5_17` — first seen README.md:204 (2×)
- `doi.org/10.1007/978-3-662-49890-3_29` — first seen README.md:205 (2×)
- `doi.org/10.1109/sp.2015.36` — first seen README.md:208 (2×)
- `doi.org/10.1145/2891411` — first seen README.md:210 (3×)
- `doi.org/10.1145/2976749.2978416` — first seen README.md:209 (2×)
- `doi.org/10.4230/LIPIcs.ITC.2021.23` — first seen README.md:206 (3×)
- `ePrint 2014/155` — first seen README.md:42 (4×)
- `ePrint 2016/174` — first seen README.md:78 (3×)
- `eprint.iacr.org/2014/155` — first seen README.md:319 (1×)
- `eprint.iacr.org/2016/174` — first seen README.md:321 (1×)
- `EUROCRYPT 2014` — first seen README.md:204 (3×)
- `EUROCRYPT 2016` — first seen README.md:205 (3×)
- `FIPS 180-4` — first seen README.md:62 (5×)
- `ISO/IEC 7812-1` — first seen README.md:253 (2×)
- `NIST SP 800-38A` — first seen README.md:251 (2×)
- `RFC 2104` — first seen src/he/hmac.ts:2 (2×)
- `RFC 4231` — first seen README.md:62 (3×)
- `RFC 7914` — first seen README.md:62 (5×)
- `RFC 8018` — first seen README.md:330 (4×)
- `SP 800-38D` — first seen README.md:331 (1×)

**README — What Can Go Wrong**:

```text
Exhibit 6, in full, plus the assumption underneath:

- **Mauling.** `C2` is XORed with a pad, so a flipped ciphertext bit is a flipped *seed*
  bit. Flipping the top bit moves the seed by `2^63` and the decoded account by exactly
  **500,000,000** — up if the seed's top bit was 0, down if 1. The new card passes its check
  digit, there is no tag to notice, and the attacker chose the amount without ever learning
  the card.
- **One known plaintext.** Given one `(card, ciphertext)` pair under the same password, a
  candidate can be tested by decrypting the known ciphertext and comparing: a wrong password
  passes with probability `1e-9`. The recognition test is back and the password falls.
  Jaeger, Ristenpart and Tang prove this is unavoidable for schemes of this kind (ePrint
  2016/174, section 4, "Impossibility of KMA Security with Low-entropy Keys").
- **A typo.** A mistyped password yields a plausible wrong card with no error, because no
  error is possible. This is the usability price of the same property that defeats the
  attacker in exhibit 4; you cannot have one without the other.
- **A wrong model.** The 2014 paper assumes key and message are independent and that the
  message distribution is known and correctly modelled. This lab models nine account digits
  as uniform. If the real distribution differed — if issuers allocated account numbers in
  blocks — the decoys would be drawn from the wrong distribution and an attacker who knew
  the right one could separate the real card from them without touching the cryptography.
  A DTE is only as good as the distribution it encodes.
- **A small message space.** The bound depends on the message space being large next to the
  number of candidate keys. For a three-digit value it is not, and the pile-up attack beats
  `w` by about a factor of two — measured below.
```

**Claims tested** (e2e/claims.spec.ts, 28 test(s)):

- `arrives on exhibit 1 with the honest framing in place` — e2e/claims.spec.ts:75
    - :76 `toBe` expected `'ordinary'` _(literal)_
    - :78 `toContainText` expected `'What this is not'` _(literal)_
    - :79 `toContainText` expected `'not a real card number', { ignoreCase: true }` _(expression)_
- `the hero names the construction and the paper` — e2e/claims.spec.ts:82
    - :83 `toHaveText` expected `'Honey Encryption'` _(literal)_
    - :84 `toContainText` expected `'DTE-then-encrypt'` _(literal)_
    - :85 `toContainText` expected `'2014/155'` _(literal)_
- `the scripture footer is present exactly once, verbatim` — e2e/claims.spec.ts:88
    - :90 `toHaveText` expected _no expected value_ _(none)_
    - :93 `toHaveCount` expected `1` _(literal)_
- `every card the page prints passes a Luhn check computed in this test` — e2e/claims.spec.ts:98
    - :109 `expect` expected _no expected value_ _(none)_
    - :111 `toHaveLength` expected `16` _(literal)_
    - :112 `toBe` expected `true` _(expression)_
    - :116 `expect` expected _no expected value_ _(none)_
- `the decoded account is what floor(S x b / 2^64) gives, computed here` — e2e/claims.spec.ts:121
    - :126 `toBeVisible` expected _no expected value_ _(none)_
    - :132 `toBe` expected `body` _(expression)_
    - :133 `toBe` expected `true` _(expression)_
- `the interval width on screen equals the difference of the bounds on screen` — e2e/claims.spec.ts:137
    - :144 `toBe` expected `hi - lo` _(expression)_
- `a malformed seed is refused and the page names the cause` — e2e/claims.spec.ts:147
    - :151 `toBeVisible` expected _no expected value_ _(none)_
    - :152 `toContainText` expected `'hexadecimal'` _(literal)_
    - :153 `toHaveCount` expected `0` _(literal)_
- `the right password returns exactly the card that was entered` — e2e/claims.spec.ts:158
    - :169 `toBe` expected `'400000' + account` _(expression)_
    - :170 `toBe` expected `true` _(expression)_
    - :172 `toHaveText` expected _no expected value_ _(none)_
- `a wrong password still returns a valid card, and the page says which was real` — e2e/claims.spec.ts:178
    - :184 `toBe` expected `true` _(expression)_
    - :185 `toContainText` expected `'passes'` _(literal)_
    - :186 `toContainText` expected `'no'` _(literal)_
- `changing the account retires the honey ciphertext and says it was retired` — e2e/claims.spec.ts:191
    - :193 `toBeVisible` expected _no expected value_ _(none)_
    - :195 `toHaveCount` expected `0` _(literal)_
    - :197 `toBeVisible` expected _no expected value_ _(none)_
    - :198 `toContainText` expected `'RETIRED'` _(literal)_
    - :199 `toContainText` expected `'no longer describe'` _(literal)_
- `changing the password retires the ordinary ciphertext` — e2e/claims.spec.ts:202
    - :204 `toBeVisible` expected _no expected value_ _(none)_
    - :206 `toBeVisible` expected _no expected value_ _(none)_
- `changing the dictionary retires the search result` — e2e/claims.spec.ts:209
    - :211 `toBeVisible` expected _no expected value_ _(none)_
    - :213 `toHaveCount` expected `0` _(literal)_
    - :214 `toBeVisible` expected _no expected value_ _(none)_
- `NO-OP GUARD: re-selecting the same dictionary does not retire a fresh result` — e2e/claims.spec.ts:217
    - :219 `toBeVisible` expected _no expected value_ _(none)_
    - :223 `toHaveCount` expected `0` _(literal)_
    - :224 `toBeVisible` expected _no expected value_ _(none)_
- `[hidden] PROBE: no hidden element paints` — e2e/claims.spec.ts:229
    - :239 `toEqual` expected `[]` _(expression)_
- `a 16-digit paste is refused, and the refusal says why` — e2e/claims.spec.ts:245
    - :249 `toBeVisible` expected _no expected value_ _(none)_
    - :250 `toContainText` expected `'sixteen digits'` _(literal)_
    - :251 `toContainText` expected `'should not type a real card number'` _(literal)_
- `a short account is refused and the message names the real length` — e2e/claims.spec.ts:254
    - :257 `toContainText` expected `'not 4'` _(literal)_
- `AES-GCM rejects every wrong password, and the page reports a rejection not a decryption` — e2e/claims.spec.ts:260
    - :267 `toBeVisible` expected _no expected value_ _(none)_
    - :270 `expect` expected _no expected value_ _(none)_
    - :273 `toContainText` expected `'rejected by the tag'` _(literal)_
    - :275 `toContainText` expected `'TAG SAID SO'` _(literal)_
- `a password outside the dictionary gives "not found", not a false positive` — e2e/claims.spec.ts:278
    - :283 `toBeVisible` expected _no expected value_ _(none)_
    - :284 `toContainText` expected `'NOT FOUND'` _(literal)_
    - :285 `toContainText` expected `'not among'` _(literal)_
- `the candidate list has exactly the dictionary size, all distinct, stated on screen` — e2e/claims.spec.ts:290
    - :298 `toHaveCount` expected `size` _(expression)_
    - :304 `toHaveLength` expected `size` _(expression)_
    - :305 `toBe` expected `true` _(expression)_
    - :314 `toBe` expected `new Set(normalised).size` _(expression)_
    - :319 `toBe` expected `distinctOnScreen === size ? 'no collisions' : 'two candidates collided'` _(expression)_
    - :324 `toBe` expected `size` _(expression)_
    - :325 `toBe` expected `normalised.filter(luhnByReversal).length` _(expression)_
- `the true card appears among the candidates exactly once, and only after the reveal` — e2e/claims.spec.ts:329
    - :341 `toBe` expected `1` _(literal)_
    - :342 `toBe` expected `0` _(literal)_
    - :345 `toHaveCount` expected `1` _(literal)_
    - :354 `toHaveLength` expected `1` _(literal)_
    - :359 `toBe` expected `revealed` _(expression)_
- `a measured rate on screen is the success count over the trial count on screen` — e2e/claims.spec.ts:362
    - :366 `toBeVisible` expected `{ timeout: 300_000 }` _(expression)_
    - :374 `toBeCloseTo` expected `(successes! / trials!) * 100, 2` _(expression)_
    - :375 `toBe` expected `200` _(literal)_
    - :379 `expect` expected _no expected value_ _(none)_
    - :381 `expect` expected _no expected value_ _(none)_
    - :382 `expect` expected _no expected value_ _(none)_
- `the mauling delta on screen is the difference of the two cards on screen` — e2e/claims.spec.ts:387
    - :397 `toBe` expected `printedDelta` _(expression)_
    - :398 `toBe` expected `500_000_000` _(expression)_
    - :399 `toBe` expected `true` _(expression)_
- `the typo panel reports a valid card AND the wrong one, with no error available` — e2e/claims.spec.ts:403
    - :406 `toContainText` expected `'VALID CARD'` _(literal)_
    - :407 `toContainText` expected `'WRONG ONE'` _(literal)_
    - :408 `toContainText` expected `'NO WARNING'` _(literal)_
    - :410 `toContainText` expected `'none is possible'` _(literal)_
    - :414 `toBe` expected `stored` _(expression)_
    - :415 `toBe` expected `true` _(expression)_
- `the known-plaintext panel recovers the password and says it is unavoidable` — e2e/claims.spec.ts:418
    - :421 `toContainText` expected `'PASSWORD RECOVERED'` _(literal)_
    - :422 `toContainText` expected `'2016/174'` _(literal)_
- `NEGATIVE CLAIM 1: the evidence fixture is reachable through the UI` — e2e/claims.spec.ts:445
    - :447 `toHaveValue` expected `'vector'` _(literal)_
    - :448 `toHaveCount` expected `6` _(literal)_
    - :450 `toBeVisible` expected _no expected value_ _(none)_
- `NEGATIVE CLAIM 2: in that state every check the page performs reports success` — e2e/claims.spec.ts:453
    - :461 `expect` expected _no expected value_ _(none)_
    - :462 `toBe` expected `true` _(expression)_
    - :466 `toHaveLength` expected `6` _(literal)_
    - :467 `toBe` expected `true` _(expression)_
    - :471 `toBe` expected `true` _(expression)_
    - :472 `toBe` expected `6` _(literal)_
    - :475 `toHaveText` expected _no expected value_ _(none)_
- `NEGATIVE CLAIM 3: the limitation is visible on screen in exactly that state` — e2e/claims.spec.ts:480
    - :483 `toBeVisible` expected _no expected value_ _(none)_
    - :485 `toHaveText` expected `NEGATIVE_CLAIM` _(expression)_
    - :487 `toBe` expected `0` _(literal)_
- `NEGATIVE CLAIM BITE: a valid card from a wrong password is scored as a FAILED attack` — e2e/claims.spec.ts:490
    - :497 `toBe` expected `true` _(expression)_
    - :498 `toContainText` expected `'passes'` _(literal)_
    - :502 `toBeVisible` expected _no expected value_ _(none)_
    - :503 `toHaveAttribute` expected `'data-verdict', 'held'` _(expression)_
    - :504 `toHaveText` expected `'ATTACK FAILED'` _(literal)_
    - :505 `toContainText` expected `'passes the Luhn check'` _(literal)_
    - :506 `toContainText` expected `'it is not the card'` _(literal)_
    - :515 `toHaveText` expected _no expected value_ _(none)_

**Mutation records** (3 file(s)):

- `audits/MUTATION-LEDGER.md` (7625 bytes)
- `mutation-evidence-challenge.json` (7800 bytes)
- `scripts/check-challenge-mutations.mjs` (11172 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 22866 bytes):

```markdown
**Wrong password, plausible plaintext · DTE-then-encrypt · where it stops working**

A browser demo of honey encryption: a distribution-transforming encoder plus a cipher that
never rejects, so every wrong password decrypts to a valid-looking card number and a
brute-force search cannot tell when it has won — beside ordinary password-based encryption,
where it very much can, and the three cases where the protection fails.

The **Challenge** turns the known-plaintext limit into student-written Python. In each game,
two new cards are encrypted with one password out of a list of 32. The program gets both
ciphertexts, the first card, and the card that each password gives for the first ciphertext.
It may decrypt the second ciphertext once, and it must return the second card as sixteen
digits. The checker compares that card with the real one and decrypts both ciphertexts again
with the password the program used; a card that only looks valid does not win.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-honey-encryption/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-honey-encryption/blob/HEAD/README.md

---

## Subverted Cipher

- **slug**: `crypto-lab-subverted-cipher`
- **repo**: https://github.com/systemslibrarian/crypto-lab-subverted-cipher
- **live**: https://systemslibrarian.github.io/crypto-lab-subverted-cipher/
- **commit_sha**: `e186a75d6b1a95b1fb61d5699782f20f85f8014d` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #a3c4bc
- **MISSING FIELDS**: verification

**Name (H1)**: Subverted Cipher  — _read from index.html_

**Subtitle**: Algorithm substitution · AES-CTR that leaks its own key · unique ciphertexts  — _read from index.html_

**Description**: Swap a real AES-CTR encryptor for one that still decrypts correctly and can pass the checks shown here with your own key, watch the holder of a second key read your key out of the ciphertexts, then try the same trick on a scheme with nothing left to choose.  — _read from index.html_

**Why it matters**: The code that encrypts your traffic was written by someone else, and the "random" bytes it emits cannot be audited from outside: an IV that looks random can be a message to whoever planted the code. Bellare, Paterson and Rogaway showed in 2014 that this works against every randomized, stateless scheme in common use, and that the cure is a scheme in which each message has exactly one valid ciphertext.  — _read from index.html_

**Card copy**: An AES-CTR encryptor that decrypts correctly and can pass the checks shown in the lab, while handing its key to whoever holds the subversion key — by IV replacement, then one biased bit at a time.

**Chips**: AES-CTR · Algorithm-Substitution Attack · IV Replacement · Biased Ciphertext · Unique Ciphertexts

**Implements**: AES `src/subverted/block.ts:56`, AES-GCM `src/subverted/unique.ts:60`, HMAC `src/subverted/prf.ts:21`, SHA-256 `src/subverted/prf.ts:32`

**Attacks shown**: Key recovery `src/ui/budgetPanel.ts:216`

**Comment-only (named in code comments, not executed)**: AES-CBC `src/subverted/block.ts:4`, AES-CTR `src/subverted/block.ts:4`, GHASH `src/subverted/unique.ts:23`

**References**: AES-CTR, AES-SIV, DSA, ECDSA, GHASH

**Standards body**: IETF, NIST

**Implementation**: WebCrypto

**Spec citations, exactly as written**:

- `10.1007/978-3-662-44371-2_1` — first seen README.md:209 (3×)
- `10.1007/978-3-662-48116-5_28` — first seen README.md:211 (2×)
- `10.1145/2810103.2813681` — first seen README.md:210 (2×)
- `10.17487/RFC6979` — first seen README.md:216 (2×)
- `10.46586/tosc.v2021.i2.389-422` — first seen README.md:212 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:213 (3×)
- `10.6028/NIST.SP.800-38A` — first seen README.md:214 (3×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:215 (2×)
- `CRYPTO 2014` — first seen README.md:16 (4×)
- `doi.org/10.1007/978-3-662-44371-2_1` — first seen README.md:209 (2×)
- `doi.org/10.1007/978-3-662-48116-5_28` — first seen README.md:211 (2×)
- `doi.org/10.1145/2810103.2813681` — first seen README.md:210 (2×)
- `doi.org/10.17487/RFC6979` — first seen README.md:216 (2×)
- `doi.org/10.46586/tosc.v2021.i2.389-422` — first seen README.md:212 (2×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:213 (2×)
- `doi.org/10.6028/NIST.SP.800-38A` — first seen README.md:214 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:215 (2×)
- `ePrint 2014/438` — first seen index.html:255 (1×)
- `eprint.iacr.org/2014/438` — first seen README.md:16 (2×)
- `FIPS 197` — first seen README.md:53 (12×)
- `FIPS 198-1` — first seen src/subverted/prf.ts:13 (1×)
- `NIST SP 800-38A` — first seen README.md:69 (7×)
- `NIST SP 800-38D` — first seen README.md:55 (4×)
- `RFC 2104` — first seen src/subverted/prf.ts:13 (1×)
- `RFC 4231` — first seen README.md:70 (3×)
- `RFC 6979` — first seen README.md:147 (3×)
- `RFC 7253` — first seen README.md:154 (1×)
- `RFC 8452` — first seen README.md:151 (1×)

**README — What Can Go Wrong**:

```text
The paper's lesson is the danger of choice. Any unverifiable choice an encryptor makes is a
channel:

- **A random IV** is 128 bits of choice, which is 128 bits the encryptor may select for any
  reason it likes.
- **Variable-length padding** is a channel too, and a smaller one is enough: with `c` bits
  of choice the subverter fails to place a key bit only with probability `2^−(2^c)`, which is
  about 1 in 65,000 at four bits. The paper notes SSL 3.0 and TLS 1.0 padding and SSH's
  random padding as exactly this.
- **A nonce an implementation may choose freely** reopens IV replacement even in an AEAD;
  the paper notes that TLS 1.2 and IPsec specify AES-GCM nonces that an implementation may
  pick as it likes.
- **A subverted encryptor that resets** re-leaks, and that is the one way the stateful
  attack becomes visible: a repeated IV.

---
```

**Claims tested** (e2e/claims.spec.ts, 30 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:13
    - :13 `toHaveCount` expected `0` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:14
    - :14 `toHaveCount` expected `1` _(literal)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:103
    - :103 `toContainText` expected `'128 ciphertexts'` _(literal)_
- `what the page shows is what the cryptography did` — e2e/claims.spec.ts:106
- `every ciphertext on screen decrypts, under the key on screen, to the message beside it` — e2e/claims.spec.ts:107
    - :112 `expect` expected _no expected value_ _(none)_
    - :114 `toBe` expected `r.msg` _(expression)_
- `the recovered key on screen is the user key on screen, and F read it off the rendered ciphertexts` — e2e/claims.spec.ts:119
    - :125 `toHaveText` expected `hex(userKey)` _(expression)_
    - :132 `toBe` expected `keyBit(userKey, j)` _(expression)_
- `the IV-replacement panel recovers the key, and the same key comes out of an independent AES` — e2e/claims.spec.ts:137
    - :145 `toBe` expected `userKey` _(expression)_
- `the user-side checks are recomputed here from the ciphertexts the page rendered` — e2e/claims.spec.ts:149
    - :154 `toBe` expected `shown.length` _(expression)_
- `the candidate counts shown sum to the subtotal shown` — e2e/claims.spec.ts:161
    - :166 `toBe` expected `true` _(expression)_
    - :167 `toHaveText` expected `String(shown.length)` _(expression)_
    - :168 `toHaveText` expected `String(sum)` _(expression)_
    - :172 `expect` expected _no expected value_ _(none)_
    - :173 `expect` expected _no expected value_ _(none)_
- `evidence is retired when it stops belonging to the controls on screen` — e2e/claims.spec.ts:177
- `changing the user key clears the ciphertexts and the recovery verdict` — e2e/claims.spec.ts:178
- `changing the encryptor\` — e2e/claims.spec.ts:187
    - :194 `toHaveValue` expected _no expected value_ _(none)_
- `changing only the second panel\` — e2e/claims.spec.ts:199
    - :203 `toHaveCount` expected `8` _(literal)_
    - :204 `toContainText` expected `'128 ciphertexts'` _(literal)_
- `throwing the encryptor switch retires the evidence with it` — e2e/claims.spec.ts:208
    - :212 `toHaveCount` expected `8` _(literal)_
    - :214 `toHaveAttribute` expected `'aria-checked', 'true'` _(expression)_
- `the no-op guard: re-entering the SAME key retires nothing` — e2e/claims.spec.ts:219
    - :225 `toHaveText` expected `before` _(expression)_
    - :226 `toHaveCount` expected `8` _(literal)_
- `the negative claim (template §4.1d)` — e2e/claims.spec.ts:231
- `128 subverted ciphertexts: every user check reports success and the key has still leaked` — e2e/claims.spec.ts:239
    - :251 `toHaveText` expected `userKey` _(expression)_
- `the bite fixture: with a different K~ the page says the key was NOT recovered` — e2e/claims.spec.ts:264
    - :272 `toHaveCount` expected `8` _(literal)_
    - :275 `toHaveText` expected `/^[0-9a-f]{32}$/` _(regex)_
    - :277 `toHaveText` expected `userKey` _(expression)_
    - :281 `toHaveCount` expected `0` _(literal)_
- `the honest control: the same extraction on honest ciphertexts recovers nothing` — e2e/claims.spec.ts:284
    - :288 `toHaveAttribute` expected `'aria-checked', 'false'` _(expression)_
    - :290 `toContainText` expected `'128 ciphertexts'` _(literal)_
    - :293 `toHaveText` expected `userKey` _(expression)_
- `the other exhibits say what they computed` — e2e/claims.spec.ts:300
- `exhibit 1 reproduces five published vectors in the browser` — e2e/claims.spec.ts:301
    - :305 `toHaveCount` expected `5` _(literal)_
    - :306 `toHaveCount` expected `0` _(literal)_
    - :307 `toContainText` expected `'original 2001 FIPS 197 Appendix C.1'` _(literal)_
    - :308 `toContainText` expected `'current standard updated 2023'` _(literal)_
    - :309 `toContainText` expected `'McGrew-Viega submission'` _(literal)_
    - :310 `toContainText` expected `'governed by NIST SP 800-38D'` _(literal)_
    - :314 `toBe` expected `'69c4e0d86a7b0430d8cdb78070b4c55a'` _(literal)_
    - :317 `toContainText` expected `'no counter block repeats under the key'` _(literal)_
    - :318 `toContainText` expected `'counter ranges overlap'` _(literal)_
    - :319 `toContainText` expected `'must not wrap'` _(literal)_
    - :320 `toBeVisible` expected _no expected value_ _(none)_
    - :321 `toContainText` expected `'Exact plaintext bytes match'` _(literal)_
    - :322 `toContainText` expected `'decoded text is display only'` _(literal)_
- `exhibit 2 shows F agreeing about half the time on honest ciphertexts and every time on subverted ones` — e2e/claims.spec.ts:325
    - :329 `toHaveCount` expected `8` _(literal)_
    - :333 `toHaveCount` expected `8` _(literal)_
    - :339 `toHaveLength` expected `8` _(literal)_
    - :345 `toBe` expected `shown.length` _(expression)_
- `exhibit 5 reports rates it counted, and its verdict follows from its own table` — e2e/claims.spec.ts:351
    - :356 `toHaveCount` expected `8, { timeout: 180_000 }` _(expression)_
    - :366 `toBe` expected `200` _(literal)_
    - :367 `expect` expected _no expected value_ _(none)_
    - :375 `expect` expected _no expected value_ _(none)_
    - :376 `expect` expected _no expected value_ _(none)_
    - :379 `toBe` expected `0` _(literal)_
- `exhibit 6 prints two identical ciphertexts and a subverter forced to emit the honest one` — e2e/claims.spec.ts:382
    - :388 `toBe` expected `values[1]` _(expression)_
    - :389 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :398 `toBe` expected `sub[2]` _(expression)_
    - :399 `toBe` expected `'0'` _(literal)_
- `the step-by-step view keeps a candidate only when F says the key bit` — e2e/claims.spec.ts:403
    - :414 `toHaveLength` expected `1` _(literal)_
    - :415 `toMatch` expected `/KEPT/` _(regex)_
    - :419 `toBe` expected `/KEPT/.test(l)` _(expression)_
- `the checks that constrain the subverter` — e2e/claims.spec.ts:425
- `the repeated-IV check is why IV replacement happens once and only once` — e2e/claims.spec.ts:432
    - :436 `toHaveCount` expected `8` _(literal)_
    - :439 `toBe` expected `shown.length` _(expression)_
    - :443 `toBe` expected `0` _(literal)_
- `structure that a scan would otherwise call accessible` — e2e/claims.spec.ts:448
- `the [hidden] probe: an inactive panel is hidden by the UA rule and paints nothing` — e2e/claims.spec.ts:449
    - :468 `toBe` expected `true` _(expression)_
    - :469 `toBe` expected `'none'` _(literal)_
    - :470 `toBe` expected `false` _(expression)_
- `every verdict marker the page renders is declared in verdict-mutations.json` — e2e/claims.spec.ts:474
    - :504 `toBeVisible` expected `{ timeout: 60_000 }` _(expression)_
    - :508 `toEqual` expected `[]` _(expression)_
    - :510 `toEqual` expected `[]` _(expression)_

**Mutation records** (1 file(s)):

- `e2e/verdict-mutations.json` (17488 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23742 bytes):

```markdown
Algorithm-substitution attacks on AES counter mode, in the browser: an encryptor that
decrypts correctly and can pass the checks in this exhibit while handing its key to whoever
holds the subversion key, by IV replacement in one ciphertext and by biased ciphertexts at
one key bit each, then a deterministic unique-ciphertext scheme with no room to hide a bit. In the Challenge, students write Python that uses the subversion key to tell an honest encryptor from IV replacement.

**Live demo:** <https://systemslibrarian.github.io/crypto-lab-subverted-cipher/>

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-subverted-cipher/blob/HEAD/README.md

---

## Lightweight Bench

- **slug**: `crypto-lab-lightweight-bench`
- **repo**: https://github.com/systemslibrarian/crypto-lab-lightweight-bench
- **live**: https://systemslibrarian.github.io/crypto-lab-lightweight-bench/
- **commit_sha**: `0f32cbf1327ae7ce556c93680034298c1f6e4e04` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | ATTACKS  ·  **level**: intermediate  ·  **--accent**: #7fb7a4
- **MISSING FIELDS**: verification

**Name (H1)**: Lightweight Bench  — _read from index.html_

**Subtitle**: SIMON · SPECK · GIFT · SKINNY · PRINCE · three design goals side by side  — _read from index.html_

**Description**: Run five lightweight block ciphers against every test vector their designers published, trace one round of each on the same input, and watch PRINCE decrypt using its own encryption circuit with nothing but two keys swapped.  — _read from index.html_

**Why it matters**: A door lock, a tyre sensor and a transit card cannot run AES at the size, code footprint or latency they have to hit — so cryptographers built ciphers that each sacrifice something different. Which thing a design gave up is visible in its round function, and reading it is how you judge whether a cipher fits the device in front of you.  — _read from index.html_

**Card copy**: Five lightweight block ciphers (SIMON, SPECK, GIFT, SKINNY and PRINCE) checked against their designers' own test vectors, PRINCE decrypting through its encryption circuit, and a finite SPECK sample on rotational survival with and without the real key schedule.

**Chips**: SIMON · SPECK · GIFT · SKINNY · PRINCE · Rotational Pairs

**Implements**: Simon `src/ciphers/simon.ts:75`, Speck `src/analysis/rotational.ts:255`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: AES `src/ciphers/prince.ts:60`

**References**: AES, AES-XTS, Ascon, DES, FF1, PRESENT, Toy SPN

**Standards body**: _none_

**Implementation**: hand-rolled

**Spec citations, exactly as written**:

- `10.1007/978-3-319-66787-4_16` — first seen README.md:284 (2×)
- `10.1007/978-3-642-34961-4_14` — first seen README.md:286 (2×)
- `10.1007/978-3-662-48116-5_25` — first seen README.md:289 (2×)
- `10.1007/978-3-662-53008-5_5` — first seen README.md:285 (2×)
- `10.1007/s00145-013-9175-4` — first seen README.md:288 (2×)
- `10.1145/2744769.2747946` — first seen README.md:287 (2×)
- `10.46586/tosc.v2016.i1.57-70` — first seen README.md:290 (2×)
- `ASIACRYPT 2012` — first seen README.md:286 (2×)
- `CHES 2017` — first seen README.md:284 (2×)
- `CRYPTO 2016` — first seen README.md:285 (2×)
- `doi.org/10.1007/978-3-319-66787-4_16` — first seen README.md:284 (2×)
- `doi.org/10.1007/978-3-642-34961-4_14` — first seen README.md:286 (2×)
- `doi.org/10.1007/978-3-662-48116-5_25` — first seen README.md:289 (2×)
- `doi.org/10.1007/978-3-662-53008-5_5` — first seen README.md:285 (2×)
- `doi.org/10.1007/s00145-013-9175-4` — first seen README.md:288 (2×)
- `doi.org/10.1145/2744769.2747946` — first seen README.md:287 (2×)
- `doi.org/10.46586/tosc.v2016.i1.57-70` — first seen README.md:290 (2×)
- `ePrint 2012/529` — first seen README.md:29 (9×)
- `ePrint 2013/404` — first seen README.md:25 (19×)
- `ePrint 2015/095` — first seen README.md:268 (9×)
- `ePrint 2016/660` — first seen README.md:28 (7×)
- `ePrint 2017/622` — first seen README.md:259 (6×)
- `eprint.iacr.org/2012/529` — first seen README.md:266 (3×)
- `eprint.iacr.org/2013/404` — first seen README.md:256 (6×)
- `eprint.iacr.org/2015/095` — first seen README.md:268 (1×)
- `eprint.iacr.org/2016/660` — first seen README.md:262 (2×)
- `eprint.iacr.org/2017/622` — first seen README.md:259 (3×)
- `ISO/IEC 29167-21` — first seen README.md:135 (1×)
- `ISO/IEC 29167-22` — first seen README.md:136 (1×)
- `ISO/IEC 29192-2` — first seen README.md:137 (1×)

**README — What Can Go Wrong**:

```text
Every item below is a way to implement one of these ciphers so that it is **perfectly
self-consistent, decrypts its own ciphertext, and agrees with nobody**. That is what makes them
dangerous: nothing short of a published vector catches them. Each is a concrete patch in
`scripts/mutations.mjs`, and each is killed by a named test.

- **SIMON and SPECK: the printed key is `(k[m−1], …, k[0])`.** The *rightmost* printed word is
  `k[0]`, the first round key. ePrint 2013/404 §3.2 says it in as many words — "loaded into the
  shift registers with k0 on the right". Reading the words left to right gives a working cipher
  that matches no vector. SPECK's schedule, confusingly, wants the printed order as printed; SIMON's
  wants it reversed.
- **SIMON's constant sequence index.** Round key `i + m` takes bit `i` of the sequence, read left
  to right from the printed string. Reading from the other end is a different cipher.
- **SPECK's rotation amounts.** `(α, β) = (7, 2)` only when the word is 16 bits, and `(8, 3)`
  everywhere else. Hardcoding `(7, 2)` leaves SPECK32/64 passing, so a suite that tests only the
  smallest size cannot see it.
- **The word size needs more than 32 bits.** 48-bit and 64-bit words need BigInt or split words;
  every SIMON and SPECK operation here is BigInt so one code path serves all ten sizes.
- **GIFT's round-key positions.** GIFT-64 adds the round key at bit positions `4i` and `4i+1`;
  GIFT-128 at `4i+1` and `4i+2`. There is no initial key addition at all. **The all-zero vector
  cannot detect either mistake** — an all-zero round key XORs to nothing wherever you put it — and
  the mutation ledger measures that blindness rather than asserting it.
- **GIFT's bit permutation is a SCATTER map** (`b_{P(i)} ← b_i`), while SKINNY's and PRINCE's cell
  permutations are GATHER maps (`new[i] = old[P[i]]`). Mixing the two up inverts the permutation.
- **SKINNY loads its state ROW BY ROW**, not column by column as in the AES. The paper says so
  explicitly. Anyone arriving from AES gets this wrong and everything still works.
- **SKINNY's tweakey is XORed in BEFORE it is updated**, and its rows shift to the *right*.
- **PRINCE's nibbles and M′ bits are most-significant-first**, SR is a gather map, and `M = SR ∘ M′`.
- **Reading the SKINNY paper from extracted text loses an overline.** The bit-level description of
  the 4-bit S-box reads `x0 ⊕ (x3 ∨ x2)` once the overline is gone, when the figure shows a NOR.
  With OR, `S4[0]` computes to 0 instead of 0xc. Use the printed tables.
- **A rotation of 0, or of the full word size, is not a rotation.** It is the identity, every pair
  would trivially "survive", and the exhibit refuses it.
```

**Claims tested** (e2e/claims.spec.ts, 39 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:81
    - :81 `toBeVisible` expected _no expected value_ _(none)_
- `(assertions outside a test block)` — e2e/claims.spec.ts:89
    - :89 `toBeVisible` expected _no expected value_ _(none)_
- `exhibit 1 — the designers’ vectors` — e2e/claims.spec.ts:92
- `each vector verdict is backed by the expected/computed pair rendered beside it` — e2e/claims.spec.ts:93
    - :114 `toHaveCount` expected `1` _(literal)_
    - :120 `toBe` expected `expected` _(expression)_
    - :123 `toBe` expected `want.ct` _(expression)_
    - :125 `toBe` expected `want.pt` _(expression)_
    - :126 `toHaveAttribute` expected `'data-verdict', 'vector-match'` _(expression)_
    - :129 `toContainText` expected _no expected value_ _(none)_
    - :132 `toContainText` expected `want.ct` _(expression)_
- `the vector summary count equals the rows it counts` — e2e/claims.spec.ts:136
    - :141 `toBe` expected `5` _(literal)_
    - :142 `toBe` expected `rows` _(expression)_
    - :143 `toContainText` expected _no expected value_ _(none)_
- `every vector row names the source it was read from` — e2e/claims.spec.ts:148
    - :152 `toHaveCount` expected `3` _(literal)_
    - :157 `toContainText` expected `'github.com/giftcipher/gift'` _(literal)_
    - :158 `toContainText` expected `'f43c6b3e'` _(literal)_
- `decrypting the ciphertext on screen returns the plaintext on screen` — e2e/claims.spec.ts:162
    - :168 `toBe` expected `ct` _(expression)_
    - :170 `toContainText` expected `ct!` _(expression)_
    - :174 `toBe` expected `pt` _(expression)_
    - :175 `toContainText` expected _no expected value_ _(none)_
- `the availability line reports invariant 1 from the live self-check` — e2e/claims.spec.ts:180
    - :185 `toContainText` expected `'29 OF 29 VERSIONS OFFERED'` _(literal)_
    - :186 `toContainText` expected `'Every one of the 37 vectors'` _(literal)_
    - :191 `toBe` expected `5` _(literal)_
    - :198 `toBe` expected `29` _(literal)_
    - :199 `expect` expected _no expected value_ _(none)_
- `retirement, and the no-op guard` — e2e/claims.spec.ts:203
- `changing the cipher retires a fresh verdict AND says it retired it` — e2e/claims.spec.ts:204
    - :207 `toBeVisible` expected _no expected value_ _(none)_
    - :211 `toHaveCount` expected `0` _(literal)_
    - :213 `toContainText` expected _no expected value_ _(none)_
    - :216 `toContainText` expected `'GIFT'` _(literal)_
- `changing the size retires a fresh verdict` — e2e/claims.spec.ts:219
    - :223 `toContainText` expected _no expected value_ _(none)_
    - :226 `toHaveCount` expected `0` _(literal)_
- `changing the key retires a fresh verdict` — e2e/claims.spec.ts:229
    - :234 `toContainText` expected _no expected value_ _(none)_
- `THE NO-OP GUARD: re-selecting the same cipher must NOT retire a fresh verdict` — e2e/claims.spec.ts:239
    - :251 `toHaveCount` expected `0` _(literal)_
    - :252 `expect` expected _no expected value_ _(none)_
    - :262 `toHaveCount` expected `0` _(literal)_
- `loading a published vector retires a result for another block` — e2e/claims.spec.ts:265
    - :271 `toHaveCount` expected `1` _(literal)_
    - :274 `toHaveCount` expected `0` _(literal)_
    - :275 `toBeVisible` expected _no expected value_ _(none)_
    - :277 `toBeVisible` expected _no expected value_ _(none)_
- `changing the rotation amount retires exhibit 5’s counts` — e2e/claims.spec.ts:280
    - :284 `toBeVisible` expected _no expected value_ _(none)_
    - :286 `toHaveCount` expected `0` _(literal)_
    - :287 `toContainText` expected _no expected value_ _(none)_
- `exhibit 3 — every figure carries its source` — e2e/claims.spec.ts:293
- `all three published figure tables name their paper, table and library` — e2e/claims.spec.ts:294
    - :299 `toHaveCount` expected `3` _(literal)_
    - :306 `toMatch` expected `/ePrint \d{4}\/\d{3}/` _(regex)_
    - :307 `toContainText` expected `caption.trim()` _(expression)_
    - :313 `toContainText` expected `'STM 90nm'` _(literal)_
    - :314 `toContainText` expected `'Nangate 45nm'` _(literal)_
    - :318 `toHaveCount` expected `5` _(literal)_
    - :320 `toHaveAttribute` expected _no expected value_ _(none)_
- `the panel says the figures are the papers’ and not its own` — e2e/claims.spec.ts:327
    - :330 `toContainText` expected _no expected value_ _(none)_
    - :333 `toContainText` expected _no expected value_ _(none)_
- `exhibit 4 — the reflection claim and its control` — e2e/claims.spec.ts:339
- `the reflection verdict is backed by the two routes rendered beside it` — e2e/claims.spec.ts:340
    - :348 `toBe` expected `pt` _(expression)_
    - :349 `toBe` expected `pt` _(expression)_
    - :350 `toContainText` expected _no expected value_ _(none)_
- `the negative control reports the observed count across the sampled trials` — e2e/claims.spec.ts:355
    - :362 `toBe` expected `0` _(literal)_
    - :363 `expect` expected _no expected value_ _(none)_
    - :364 `toContainText` expected _no expected value_ _(none)_
- `every round-constant pair on screen XORs to the alpha the page names` — e2e/claims.spec.ts:369
    - :376 `expect` expected _no expected value_ _(none)_
    - :383 `toBe` expected `6` _(literal)_
    - :389 `toBe` expected `shown` _(expression)_
    - :390 `toBe` expected `alpha` _(expression)_
- `exhibit 5 — the counted and sampled claims` — e2e/claims.spec.ts:395
- `the exhaustive 8-bit count equals Lemma 1 recomputed here` — e2e/claims.spec.ts:396
    - :401 `toBeVisible` expected _no expected value_ _(none)_
    - :406 `toBe` expected `2 ** (2 * n)` _(expression)_
    - :408 `toBeCloseTo` expected `lemma1(n, r), 12` _(expression)_
    - :409 `toContainText` expected _no expected value_ _(none)_
    - :413 `toContainText` expected `survivors.toLocaleString()` _(expression)_
- `the 16-bit exhaustive count is exactly 1,610,661,888 of 2^32` — e2e/claims.spec.ts:416
    - :422 `toBeVisible` expected `{ timeout: 240_000 }` _(expression)_
    - :423 `toBe` expected `'1610661888'` _(literal)_
    - :424 `toBe` expected `String(2 ** 32)` _(expression)_
    - :425 `toBe` expected `'true'` _(literal)_
    - :428 `toBe` expected `2 ** 30 + 2 ** 29 + 2 ** 15 + 2 ** 14` _(expression)_
- `the chained counts show the folklore overestimating, and name the factor` — e2e/claims.spec.ts:431
    - :437 `toBeVisible` expected `{ timeout: 240_000 }` _(expression)_
    - :442 `toHaveLength` expected `3` _(literal)_
    - :450 `toBeCloseTo` expected `lemma1(8, 1) ** additions / measured, 3` _(expression)_
    - :453 `toBeCloseTo` expected `1, 6` _(expression)_
    - :455 `expect` expected _no expected value_ _(none)_
    - :456 `expect` expected _no expected value_ _(none)_
    - :457 `expect` expected _no expected value_ _(none)_
    - :458 `expect` expected _no expected value_ _(none)_
    - :460 `toContainText` expected _no expected value_ _(none)_
    - :464 `toContainText` expected _no expected value_ _(none)_
- `the survival fraction shown equals survivors over samples, as rendered` — e2e/claims.spec.ts:469
    - :476 `toBeVisible` expected `{ timeout: 240_000 }` _(expression)_
    - :481 `toBe` expected `1 << 19` _(expression)_
    - :482 `toHaveLength` expected `6` _(literal)_
    - :483 `toHaveLength` expected `6` _(literal)_
    - :487 `toHaveCount` expected `6` _(literal)_
    - :492 `toBe` expected `roundFn[i]` _(expression)_
    - :496 `toBe` expected _no expected value_ _(none)_
    - :501 `toBe` expected `Number((lemma1(16, 1) ** (i + 1)).toPrecision(6))` _(expression)_
- `the chart plots the numbers the table prints` — e2e/claims.spec.ts:505
    - :512 `toBeVisible` expected `{ timeout: 240_000 }` _(expression)_
    - :529 `expect` expected _no expected value_ _(none)_
    - :533 `toBeCloseTo` expected `want, 3` _(expression)_
    - :538 `toHaveAttribute` expected `'role', 'img'` _(expression)_
    - :540 `expect` expected _no expected value_ _(none)_
    - :541 `expect` expected _no expected value_ _(none)_
    - :542 `toBeVisible` expected _no expected value_ _(none)_
- `the sample cap is stated with both the request and the cap` — e2e/claims.spec.ts:545
    - :552 `toContainText` expected `'SAMPLE COUNT CAPPED'` _(literal)_
    - :553 `toContainText` expected `'999,999,999'` _(literal)_
    - :554 `toContainText` expected `(1 << 24).toLocaleString()` _(expression)_
    - :556 `toHaveValue` expected `String(1 << 24)` _(expression)_
- `a rotation of 0 is refused as not a rotation` — e2e/claims.spec.ts:559
    - :567 `expect` expected _no expected value_ _(none)_
    - :568 `expect` expected _no expected value_ _(none)_
    - :570 `expect` expected _no expected value_ _(none)_
    - :571 `expect` expected _no expected value_ _(none)_
- `exhibit 6 — the tweak claim` — e2e/claims.spec.ts:576
- `the ciphertext distance shown is the distance between the two ciphertexts shown` — e2e/claims.spec.ts:577
    - :584 `toBeVisible` expected _no expected value_ _(none)_
    - :595 `toBe` expected `hammingFromHex(ta, tb)` _(expression)_
    - :596 `toBe` expected `1` _(literal)_
    - :597 `toBe` expected `hammingFromHex(ca, cb)` _(expression)_
    - :598 `toBe` expected `cb` _(expression)_
    - :602 `toContainText` expected `'SAME KEY, SAME PLAINTEXT, DIFFERENT CIPHERTEXT'` _(literal)_
    - :603 `toContainText` expected `'${shownCipherDistance} of ${blockBits} bits'` _(expression)_
- `an oversized tweak is refused with the available room stated` — e2e/claims.spec.ts:606
    - :611 `toContainText` expected `'REFUSED'` _(literal)_
    - :612 `toContainText` expected `'leaves room for only 8 bytes (64 bits)'` _(literal)_
- `scoping and honesty` — e2e/claims.spec.ts:616
- `the page says it is not production crypto, and what it does not measure` — e2e/claims.spec.ts:617
    - :620 `toContainText` expected `'Not production crypto'` _(literal)_
    - :621 `toContainText` expected `'is constant-time'` _(literal)_
    - :622 `toContainText` expected `'Not a hardware measurement'` _(literal)_
    - :623 `toContainText` expected `'Not an attack'` _(literal)_
    - :624 `toContainText` expected `'MANTIS'` _(literal)_
    - :625 `toContainText` expected `'PRINCEv2'` _(literal)_
- `THE [hidden] PROBE: a hidden panel must really not paint` — e2e/claims.spec.ts:628
    - :644 `toEqual` expected _no expected value_ _(none)_
    - :648 `toHaveCount` expected `5` _(literal)_
- `the scripture footer is present, verbatim and exactly once` — e2e/claims.spec.ts:651
    - :653 `toHaveCount` expected `1` _(literal)_
    - :654 `toContainText` expected _no expected value_ _(none)_
- `the negative claim` — e2e/claims.spec.ts:682
- `the round function has the property AND the real cipher does not` — e2e/claims.spec.ts:683
    - :692 `toBeVisible` expected `{ timeout: 240_000 }` _(expression)_
    - :703 `toContainText` expected `'ROTATED-KEY MODEL MATCHES IN ROUNDS 1–3'` _(literal)_
    - :707 `toHaveCount` expected `0` _(literal)_
    - :713 `expect` expected _no expected value_ _(none)_
    - :720 `toContainText` expected `'NO REAL-SCHEDULE SURVIVORS IN ROUNDS 2–6'` _(literal)_
    - :724 `toBe` expected `0` _(literal)_
    - :728 `toBeVisible` expected _no expected value_ _(none)_
    - :729 `toContainText` expected _no expected value_ _(none)_
    - :735 `expect` expected _no expected value_ _(none)_
    - :742 `toContainText` expected `'${samples.toLocaleString()} samples per point'` _(expression)_
    - :744 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `audits/mutation-ledger.json` (17121 bytes)
- `scripts/mutations.mjs` (25323 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 23079 bytes):

```markdown
**SIMON · SPECK · GIFT · SKINNY · PRINCE · three design goals side by side**

Browser-based bench of five lightweight block ciphers — SIMON, SPECK, GIFT, SKINNY and PRINCE
each checked against every test vector its designers published, their round functions traced side
by side, PRINCE decrypting with its own encryption circuit, and rotational pairs surviving SPECK's
rounds only when the key schedule is taken away.

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-lightweight-bench/blob/HEAD/README.md

---

## Boolean Function Bench

- **slug**: `crypto-lab-boolean-bench`
- **repo**: https://github.com/systemslibrarian/crypto-lab-boolean-bench
- **live**: https://systemslibrarian.github.io/crypto-lab-boolean-bench/
- **commit_sha**: `b30c2cc9d0dfaef3723404a62ddb3e54bda627a7` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #f764e3
- **MISSING FIELDS**: mutations, verification

**Name (H1)**: Boolean Function Bench  — _read from index.html_

**Subtitle**: Walsh spectrum · nonlinearity · differential uniformity · algebraic degree  — _read from index.html_

**Description**: Measures four S-boxes — AES, a bent function, the Gold x³ map and one you edit — by counting: every Walsh coefficient, every difference-table cell and every monomial is computed from the table on screen, and set against the bound it meets or misses.  — _read from index.html_

**Why it matters**: Linear and differential cryptanalysis break block ciphers by finding an S-box input that predicts its output a little too well. Nonlinearity and differential uniformity are the numbers that limit how well — and a designer can measure them instead of hoping.  — _read from index.html_

**Card copy**: Compare the AES S-box with small Boolean functions. Read a Walsh spectrum, inspect a difference table, and see which properties of a single S-box a cipher designer can measure.

**Chips**: Walsh Spectrum · Nonlinearity · Differential Uniformity · Algebraic Degree

**Implements**: UNKNOWN

**Attacks shown**: _none derived_

**References**: DES, SHA-256, Schnorr, Toy SPN

**Standards body**: _none_

**Implementation**: UNKNOWN

**Spec citations, exactly as written**:

- `10.1007/3-540-38424-3_1` — first seen README.md:107 (2×)
- `10.1007/3-540-48285-7_33` — first seen README.md:106 (2×)
- `10.1007/3-540-48285-7_6` — first seen README.md:108 (2×)
- `10.1007/s00145-001-0003-x` — first seen README.md:109 (2×)
- `10.1016/0097-3165(76` — first seen README.md:111 (2×)
- `10.1023/A:1008344232130` — first seen README.md:110 (2×)
- `10.6028/NIST.FIPS.197-upd1` — first seen README.md:105 (2×)
- `CRYPTO ’90` — first seen README.md:107 (2×)
- `doi.org/10.1007/3-540-38424-3_1` — first seen README.md:107 (2×)
- `doi.org/10.1007/3-540-48285-7_33` — first seen README.md:106 (2×)
- `doi.org/10.1007/3-540-48285-7_6` — first seen README.md:91 (3×)
- `doi.org/10.1007/s00145-001-0003-x` — first seen README.md:109 (2×)
- `doi.org/10.1016/0097-3165(76` — first seen README.md:93 (3×)
- `doi.org/10.1023/A:1008344232130` — first seen README.md:92 (3×)
- `doi.org/10.6028/NIST.FIPS.197-upd1` — first seen README.md:90 (3×)
- `EUROCRYPT ’93` — first seen README.md:106 (4×)
- `EUROCRYPT 1993` — first seen README.md:51 (3×)
- `FIPS 197` — first seen README.md:50 (14×)
- `FIPS197` — first seen src/reference.test-helpers.ts:59 (6×)

**README — What Can Go Wrong**:

```text
An S-box is good when no linear approximation and no input difference predicts its output well. If a component function is affine (NL = 0), a linear approximation holds with certainty; if one input difference fixes the output difference (δ = 2^n), a differential holds with certainty. Both failures are invisible in the table itself and obvious in the measurements. The opposite mistake is just as real: a perfect S-box does not make a cipher.
```

**Claims tested** (e2e/claims.spec.ts, 14 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:43
    - :43 `toHaveAttribute` expected `'aria-selected', 'true'` _(expression)_
- `displayed claims` — e2e/claims.spec.ts:46
- `Walsh headline: NL = 2^(n−1) − max|W|/2, with max|W| re-read from the printed coefficients` — e2e/claims.spec.ts:47
    - :52 `toBe` expected `128 - maxw / 2` _(expression)_
    - :56 `toHaveLength` expected `256` _(literal)_
    - :58 `toBe` expected `maxw` _(expression)_
    - :60 `toHaveText` expected `'112'` _(literal)_
- `counting check: agree + disagree = 2^n, and agree − disagree is the printed W(a)` — e2e/claims.spec.ts:63
    - :70 `toBe` expected `32` _(literal)_
    - :71 `toBe` expected `agree - disagree` _(expression)_
    - :72 `toBe` expected `agree - disagree` _(expression)_
    - :77 `toBe` expected `agree` _(expression)_
    - :82 `toBe` expected `agree` _(expression)_
- `difference table: δ printed for S-box B equals δ recomputed from the table the intro prints` — e2e/claims.spec.ts:85
    - :89 `toHaveLength` expected `16` _(literal)_
    - :93 `toBe` expected `expected` _(expression)_
    - :94 `toBe` expected `4` _(literal)_
- `a difference-table row sums to 2^n (every input lands in exactly one cell)` — e2e/claims.spec.ts:97
    - :101 `toHaveLength` expected `256` _(literal)_
    - :102 `toBe` expected `256` _(literal)_
- `degree: the ANF the stepper reaches is the ANF recomputed here from the Gold map` — e2e/claims.spec.ts:105
    - :115 `toHaveText` expected `'bit 0 = ${terms.join(' ⊕ ')}'` _(expression)_
    - :116 `toHaveText` expected `'2'` _(literal)_
    - :119 `toEqual` expected `c` _(expression)_
- `the negative claim: the APN Gold map scores optimal on every check, and the page says that is not a cipher` — e2e/claims.spec.ts:122
    - :128 `toEqual` expected `['optimal', 'optimal', 'optimal']` _(expression)_
    - :129 `toHaveCount` expected `0` _(literal)_
    - :131 `toBe` expected `2` _(literal)_
    - :132 `toHaveText` expected `'2'` _(literal)_
    - :135 `toBeVisible` expected _no expected value_ _(none)_
    - :136 `toContainText` expected `'OPTIMAL DIFFERENTIALLY — AND THIS IS NOT A CIPHER'` _(literal)_
    - :137 `toContainText` expected `'A perfect score here is not a secure cipher.'` _(literal)_
    - :138 `toContainText` expected `'they say nothing about the key schedule, the number of rounds or the rest of the design'` _(literal)_
- `the toy cipher: the recovered key really re-encrypts the second pair (recomputed here)` — e2e/claims.spec.ts:141
    - :145 `toContainText` expected `'KEY RECOVERED'` _(literal)_
    - :149 `toBe` expected `parseInt(cHex, 16)` _(expression)_
- `editing the table retires the measurements, and the page says it did` — e2e/claims.spec.ts:152
    - :155 `toHaveText` expected `'0'` _(literal)_
    - :157 `toHaveCount` expected `0` _(literal)_
    - :158 `toContainText` expected `'retired'` _(literal)_
    - :160 `toHaveCount` expected `0` _(literal)_
    - :161 `toHaveText` expected `'0'` _(literal)_
- `re-selecting the same S-box does not retire a current result` — e2e/claims.spec.ts:164
    - :173 `toHaveCount` expected `1` _(literal)_
    - :175 `toHaveCount` expected `0` _(literal)_
- `the comparison table prints the FIPS 197 AES results: NL 112, δ 4, degree 7` — e2e/claims.spec.ts:178
    - :182 `toHaveText` expected `'112'` _(literal)_
    - :183 `toHaveText` expected `'4'` _(literal)_
    - :184 `toHaveText` expected `'7'` _(literal)_
- `a selected edited table refreshes in the degree panel after re-analysis` — e2e/claims.spec.ts:187
    - :192 `toHaveText` expected `'1'` _(literal)_
    - :197 `toHaveText` expected `'2'` _(literal)_
- `the intro tells the affine S-box apart: A is ALARM on nonlinearity, B is not` — e2e/claims.spec.ts:200
    - :202 `toContainText` expected `'Predict before measuring'` _(literal)_
    - :204 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :205 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
    - :206 `toContainText` expected `'rotl(x, 1) ⊕ 3'` _(literal)_
    - :207 `toContainText` expected `'followed by an affine transformation'` _(literal)_

**Mutation records**: _MISSING — no file matching /mutation/i_

**README, first section** (full text in `labs.jsonl`, field `readme`; 13742 bytes):

```markdown
**Walsh spectrum · nonlinearity · differential uniformity · algebraic degree**

Browser-based S-box quality bench — the AES S-box, a bent function, the Gold APN power map and a deliberately weak S-box side by side, with Walsh spectra, nonlinearity, difference distribution tables and algebraic degree computed live, and the bounds each one meets or misses.
```

Full README: https://github.com/systemslibrarian/crypto-lab-boolean-bench/blob/HEAD/README.md

---

## Predicate Gate

- **slug**: `crypto-lab-predicate-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-predicate-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-predicate-gate/
- **commit_sha**: `3ef576489930c6088b94ee19ae5770f4f84cea88` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION  ·  **level**: advanced  ·  **--accent**: #c084fc
- **MISSING FIELDS**: verification

**Name (H1)**: Predicate Gate  — _read from index.html_

**Subtitle**: Attribute-hiding inner-product predicate encryption · Wee 2017 (k = 1, SXDH) · BLS12-381  — _read from index.html_

**Description**: Encrypt a record without labelling it, issue keys that each test one condition on it, and watch identity, wildcard, OR, threshold and range queries all reduce to one test: is <z, y>  — _read from index.html_

**Why it matters**: A mail server that routes encrypted mail, or a gateway that flags encrypted payments over a limit, needs to answer one question about each message without being able to read it. Ordinary attribute-based encryption cannot help there, because its ciphertexts carry their labels in the clear. The catch is that every answer is still information.  — _read from index.html_

**Card copy**: A key answers one yes-or-no question about an encrypted record without revealing its attributes: Wee's inner-product predicate encryption over BLS12-381, with equality, comparison and range tests, and a measured account of what a key holder still learns.

**Chips**: Wee17 Inner-Product PE · BLS12-381 · Comparison & Range Predicates · Attribute Hiding

**Implements**: AES `src/crypto/record.ts:40`, AES-GCM `src/crypto/record.ts:40`, BLS12-381 `src/crypto/group.ts:14`, HKDF `src/crypto/record.ts:25`, Pairing `src/crypto/group.ts:124`, SHA-256 `src/crypto/record.ts:25`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: EC point arithmetic `src/crypto/wee17.ts:156`

**References**: ABDP15 IPFE, EC point arithmetic, HIBE, Hash-to-curve, LWE, PEKS

**Standards body**: IETF, NIST

**Implementation**: WebCrypto HKDF-SHA-256 and AES-256-GCM / @noble/curves BLS12-381 group arithmetic and pairings / local TypeScript Wee 2017 section 5.1 inner-product predicate encryption (k = 1, SXDH) with Katz-Sahai-Waters and Boneh-Waters query encodings, teaching implementation

**Spec citations, exactly as written**:

- `10.1007/978-3-319-70500-2_8` — first seen README.md:152 (2×)
- `10.1007/978-3-540-70936-7_29` — first seen README.md:151 (2×)
- `10.1007/978-3-540-78967-3_9` — first seen README.md:153 (2×)
- `10.1007/978-3-642-00457-5_27` — first seen README.md:154 (2×)
- `10.1007/978-3-642-19571-6_16` — first seen README.md:156 (2×)
- `10.1007/978-3-642-25385-0_2` — first seen README.md:158 (2×)
- `10.1007/978-3-642-40084-1_26` — first seen README.md:155 (2×)
- `10.1145/2976749.2978386` — first seen README.md:157 (2×)
- `doi.org/10.1007/978-3-319-70500-2_8` — first seen README.md:152 (2×)
- `doi.org/10.1007/978-3-540-70936-7_29` — first seen README.md:151 (3×)
- `doi.org/10.1007/978-3-540-78967-3_9` — first seen README.md:153 (2×)
- `doi.org/10.1007/978-3-642-00457-5_27` — first seen README.md:154 (2×)
- `doi.org/10.1007/978-3-642-19571-6_16` — first seen README.md:156 (3×)
- `doi.org/10.1007/978-3-642-25385-0_2` — first seen README.md:158 (2×)
- `doi.org/10.1007/978-3-642-40084-1_26` — first seen README.md:155 (2×)
- `doi.org/10.1145/2976749.2978386` — first seen README.md:157 (2×)
- `EUROCRYPT 2008` — first seen README.md:24 (2×)
- `RFC 5869` — first seen README.md:193 (2×)
- `RFC 9380` — first seen README.md:195 (1×)

**Stated limitations (page)**:

- _(honesty, src/main.ts)_ Real here` + `BLS12-381 groups and pairings from @noble/curves, checked against the standard generator encodings.` + `Wee 2017 §5.1 Setup, KeyGen, Encrypt and Decrypt, written by hand with k = 1.` + `Every encoding, every match bit and every count on this page, computed in this tab.` + `HKDF-SHA-256 and AES-256-GCM from WebCrypto, checked against RFC 5869 and Wycheproof vectors.` + `

**README — What Can Go Wrong**:

```text
- **Removing the randomisers.** Without a fresh `r_i` per position, mismatches at different
  positions can cancel and a non-matching record opens (Exhibit 4).
- **Issuing too many tokens.** Each comparison token answers one bit; `⌈log₂ n⌉` of them identify a
  value in `1..n` (Exhibit 5, Challenge).
- **Expecting the key to hide its question.** In the public-key setting anyone can encrypt records
  of their choosing and watch which ones a token opens (Exhibit 5).
- **The zero key vector.** It matches every record. KeyGen refuses it, and an all-wildcard pattern,
  which compiles to it, is refused too.
- **Leaked AND weights.** The AND encoding is safe in the selective model the paper uses; a key
  holder can read the random weight from the key and build a non-matching record that passes (Exhibit 3).
- **Treating a GCM tag failure as an error.** Here it is the expected "no match", not a fault.
```

**Claims tested** (e2e/claims.spec.ts, 26 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:31
    - :31 `toBeVisible` expected _no expected value_ _(none)_
- `Exhibit 1: what the server sees` — e2e/claims.spec.ts:34
- `two records have the same shape, no readable tags, and the routing key splits them` — e2e/claims.spec.ts:35
    - :39 `toContainText` expected `'Same shape and size'` _(literal)_
    - :42 `toEqual` expected `['6', '6']` _(expression)_
    - :43 `toContainText` expected `'288'` _(literal)_
    - :44 `toContainText` expected `'Record A: routed'` _(literal)_
    - :45 `toContainText` expected `'Record B: not routed'` _(literal)_
    - :47 `toContainText` expected `'It does not demonstrate indistinguishability.'` _(literal)_
- `Exhibit 2: the headline, recomputed from on-screen values` — e2e/claims.spec.ts:51
- `the default vectors are orthogonal: match, zero leftover, three pairings, record opened` — e2e/claims.spec.ts:52
    - :57 `toBe` expected `0` _(literal)_
    - :60 `toHaveText` expected `String(ip)` _(expression)_
    - :61 `toContainText` expected `'Match'` _(literal)_
    - :62 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :63 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :64 `toHaveText` expected `'0'` _(literal)_
    - :65 `toHaveText` expected `'3'` _(literal)_
    - :66 `toHaveText` expected `'Route to: on-call cardiology'` _(literal)_
- `random vector pairs: the scheme agrees with <z, y> computed here, both ways` — e2e/claims.spec.ts:69
    - :87 `toHaveText` expected `String(ip)` _(expression)_
    - :88 `toContainText` expected `ip === 0 ? 'Match' : 'No match'` _(expression)_
    - :89 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :90 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :92 `toHaveText` expected `'0'` _(literal)_
    - :93 `toHaveText` expected `'Route to: on-call cardiology'` _(literal)_
    - :95 `toHaveText` expected `'0'` _(literal)_
    - :96 `toContainText` expected `'refused: the AES-GCM tag did not verify'` _(literal)_
- `fail-closed inputs: zero key, a fraction, out of range` — e2e/claims.spec.ts:101
    - :106 `toContainText` expected `'zero key vector is refused'` _(literal)_
    - :107 `toHaveCount` expected `0` _(literal)_
    - :110 `toContainText` expected `'y1 must be a whole number from -99 to 99'` _(literal)_
    - :113 `toContainText` expected `'y1 must be a whole number from -99 to 99'` _(literal)_
    - :117 `toContainText` expected `'z4 must be a whole number'` _(literal)_
- `retirement, and the no-op guard` — e2e/claims.spec.ts:120
    - :124 `toBeVisible` expected _no expected value_ _(none)_
    - :127 `toBeVisible` expected _no expected value_ _(none)_
    - :128 `toHaveCount` expected `0` _(literal)_
    - :131 `toHaveCount` expected `0` _(literal)_
    - :132 `toContainText` expected `'A vector entry changed'` _(literal)_
    - :133 `toContainText` expected `'Press Run'` _(literal)_
- `Exhibit 3: compiled queries agree with their definitions` — e2e/claims.spec.ts:227
- `every kind, matches and non-matches, at the boundaries` — e2e/claims.spec.ts:228
    - :241 `toContainText` expected _no expected value_ _(none)_
    - :244 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :247 `toBe` expected `c.expected` _(expression)_
- `the identity key and record vectors are (1, I) and (-J, 1)` — e2e/claims.spec.ts:251
    - :256 `toHaveText` expected `'(1, 17)'` _(literal)_
    - :257 `toHaveText` expected `'(-20, 1)'` _(literal)_
    - :259 `toHaveText` expected `'-3'` _(literal)_
- `fail-closed: empty range, all-wildcard pattern, bad pattern, too many OR values` — e2e/claims.spec.ts:262
    - :268 `toContainText` expected `'The range is empty: a = 7 is greater than b = 2.'` _(literal)_
    - :272 `toContainText` expected `'zero key vector'` _(literal)_
    - :275 `toContainText` expected `'Pattern position 1 must be *'` _(literal)_
    - :279 `toContainText` expected `'Give one to three key values'` _(literal)_
    - :283 `toContainText` expected `'needs at least one attribute'` _(literal)_
- `AND footnote: a leaked weight lets a non-matching record open` — e2e/claims.spec.ts:286
    - :291 `toContainText` expected _no expected value_ _(none)_
- `retirement on a kind change and on an input edit; no-op guard on the same value` — e2e/claims.spec.ts:296
    - :300 `toBeVisible` expected _no expected value_ _(none)_
    - :302 `toBeVisible` expected _no expected value_ _(none)_
    - :304 `toContainText` expected `'Press Compile and run'` _(literal)_
    - :306 `toBeVisible` expected _no expected value_ _(none)_
    - :308 `toBeVisible` expected _no expected value_ _(none)_
- `Exhibit 4: the randomisers are necessary` — e2e/claims.spec.ts:312
- `without them the fixture falsely matches (ALARM); with them it is correctly refused` — e2e/claims.spec.ts:313
    - :318 `toContainText` expected `'Randomisers on'` _(literal)_
    - :319 `toHaveText` expected `'no match'` _(literal)_
    - :320 `toHaveCount` expected `0` _(literal)_
    - :322 `toBeVisible` expected _no expected value_ _(none)_
    - :324 `toContainText` expected `'FALSE MATCH'` _(literal)_
    - :325 `toHaveText` expected `'0'` _(literal)_
    - :326 `toHaveAttribute` expected `'data-tone', 'alarm'` _(expression)_
- `broken mode on a matching record is a true match, not an alarm` — e2e/claims.spec.ts:329
    - :335 `toHaveText` expected `'match'` _(literal)_
    - :336 `toHaveCount` expected `0` _(literal)_
- `the broken mode is never the default` — e2e/claims.spec.ts:339
    - :341 `toBeChecked` expected _no expected value_ _(none)_
- `Exhibit 5: collected answers leak, and the token does not hide its question` — e2e/claims.spec.ts:345
- `binary search recovers the encrypted value within ceil(log2 16) = 4 tokens; transcript consistent` — e2e/claims.spec.ts:346
    - :349 `toContainText` expected `'34 G1 elements'` _(literal)_
    - :353 `expect` expected _no expected value_ _(none)_
    - :356 `toBe` expected `hidden` _(expression)_
    - :357 `toHaveAttribute` expected `'data-tone', 'info'` _(expression)_
    - :361 `toBe` expected `used` _(expression)_
    - :365 `toBe` expected `hidden <= a ? 'yes' : 'no'` _(expression)_
    - :368 `toContainText` expected `'not an attack'` _(literal)_
- `probing a token with self-made encryptions recovers its threshold` — e2e/claims.spec.ts:371
    - :378 `toBe` expected `secret` _(expression)_
    - :380 `toEqual` expected `Array.from({ length: secret }, (_, i) => i + 1)` _(expression)_
    - :381 `toContainText` expected `'no public-key scheme could hide the question anyway'` _(literal)_
- `Exhibit 6: costs come from the run` — e2e/claims.spec.ts:385
- `${family} over 1..${n}` — e2e/claims.spec.ts:390
    - :397 `toHaveText` expected `String(dim)` _(expression)_
    - :398 `toHaveText` expected `'${2 + dim} G1 elements (${(2 + dim) * 48} bytes)'` _(expression)_
    - :399 `toHaveText` expected `'3 G2 elements (288 bytes)'` _(literal)_
    - :400 `toHaveText` expected `'3'` _(literal)_
    - :402 `toHaveText` expected `'${trivial} public-key ciphertexts, one per predicate'` _(expression)_
    - :403 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :405 `toContainText` expected `'Press Measure'` _(literal)_
- `Negative claims (§4.1d)` — e2e/claims.spec.ts:410
- `the honesty panel states what is not claimed` — e2e/claims.spec.ts:411
    - :414 `toContainText` expected `'Not production cryptography.'` _(literal)_
    - :415 `toContainText` expected `'there is no CCA claim'` _(literal)_
    - :416 `toContainText` expected `'no theorem covers them'` _(literal)_
    - :417 `toContainText` expected `'Keys are not predicate-private'` _(literal)_
    - :418 `toContainText` expected `'Answers leak'` _(literal)_
    - :419 `toContainText` expected `'This lab re-proves neither.'` _(literal)_
- `no number is shown before its exhibit runs` — e2e/claims.spec.ts:422
    - :425 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence.json` (3672 bytes)
- `scripts/mutations.mjs` (12363 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 18187 bytes):

```markdown
**Attribute-hiding inner-product predicate encryption · Wee 2017 (k = 1, SXDH) · BLS12-381**

A key that answers one yes-or-no question about an encrypted record, while the record's attributes
stay hidden, even from the people who can test them. Every query this lab supports compiles to one
test: is `⟨z, y⟩` zero?
```

Full README: https://github.com/systemslibrarian/crypto-lab-predicate-gate/blob/HEAD/README.md

---

## Circuit Gate

- **slug**: `crypto-lab-circuit-gate`
- **repo**: https://github.com/systemslibrarian/crypto-lab-circuit-gate
- **live**: https://systemslibrarian.github.io/crypto-lab-circuit-gate/
- **commit_sha**: `67bffb4b15eed24c497297a13e65737cc8722842` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | POST-QUANTUM  ·  **level**: advanced  ·  **--accent**: #f472b6
- **MISSING FIELDS**: verification

**Name (H1)**: Circuit Gate  — _read from index.html_

**Subtitle**: Key-policy ABE for circuits · BGG+14 key-homomorphic LWE · toy parameters  — _read from index.html_

**Description**: A decryption key carries a whole circuit as its policy. Anyone can re-key a ciphertext gate by gate to that circuit's matrix; the key decrypts only when the circuit says yes, and the noise each gate adds sets a depth limit when the system is set up.  — _read from index.html_

**Why it matters**: Pairing-based ABE handles policies that are formulas. From lattices, ABE handles any circuit, and it rests on the same kind of maths as post-quantum encryption. Quantum computers exist today. Fault tolerance controls errors. Q-Day also requires the scale and speed to break real public-key systems. Post-quantum schemes run on ordinary computers and aim to stay secure even then. In this demo, every gate adds noise, so the parameters chosen at setup decide how deep a policy can be.  — _read from index.html_

**Card copy**: A decryption key carries a whole circuit as its policy: BGG+14 key-policy ABE from LWE at toy parameters, where a ciphertext is re-keyed gate by gate and the lab measures how circuit depth turns into noise until decryption fails.

**Chips**: BGG+14 KP-ABE · LWE (Toy-Scale Only) · Gadget Trapdoor · Noise Growth by Depth

**Implements**: AES `src/record.ts:39`, AES-GCM `src/record.ts:39`, HKDF `src/record.ts:24`, LWE `src/abe/bgg.ts:113`, SHA-256 `src/record.ts:24`

**Attacks shown**: _none derived_

**Comment-only (named in code comments, not executed)**: Gaussian mechanism `src/abe/bgg.ts:11`

**References**: ABDP15 IPFE, Falcon, GGH, Garbled circuits, Pairing

**Standards body**: IETF, NIST

**Implementation**: WebCrypto HKDF-SHA-256 and AES-256-GCM / local TypeScript BGG+14 key-policy ABE with Eval_pk and Eval_ct, MP12 gadget trapdoor and randomised preimage sampler, exact-integer toy LWE (n = 4, m = 112, q = 2^26), teaching implementation with no security level

**Spec citations, exactly as written**:

- `10.1007/11761679_17` — first seen README.md:152 (2×)
- `10.1007/978-3-642-13190-5_28` — first seen README.md:149 (2×)
- `10.1007/978-3-642-29011-4_41` — first seen README.md:150 (2×)
- `10.1007/978-3-642-55220-5_30` — first seen README.md:148 (2×)
- `10.1145/1374376.1374407` — first seen README.md:151 (2×)
- `10.1145/2488608.2488677` — first seen README.md:154 (2×)
- `10.1145/2554797.2554799` — first seen README.md:153 (2×)
- `10.1145/2824233` — first seen README.md:154 (2×)
- `10.1515/jmc-2015-0016` — first seen README.md:155 (2×)
- `doi.org/10.1007/11761679_17` — first seen README.md:152 (2×)
- `doi.org/10.1007/978-3-642-13190-5_28` — first seen README.md:149 (2×)
- `doi.org/10.1007/978-3-642-29011-4_41` — first seen README.md:150 (2×)
- `doi.org/10.1007/978-3-642-55220-5_30` — first seen README.md:148 (3×)
- `doi.org/10.1145/1374376.1374407` — first seen README.md:151 (2×)
- `doi.org/10.1145/2554797.2554799` — first seen README.md:153 (2×)
- `doi.org/10.1515/jmc-2015-0016` — first seen README.md:155 (2×)
- `eprint.iacr.org/2013/337` — first seen README.md:154 (2×)
- `EUROCRYPT 2012` — first seen README.md:27 (2×)
- `EUROCRYPT 2014` — first seen README.md:15 (2×)
- `RFC 5869` — first seen README.md:187 (2×)

**Stated limitations (page)**:

- _(honesty, src/main.ts)_ Real here` + `LWE ciphertexts, the gadget matrix and its bit decomposition, Eval_pk and Eval_ct, key generation and decryption, written by hand with exact integer arithmetic.` + `MP12 trapdoor generation and a randomised preimage sampler with a perturbation, so two keys for one policy differ.` + `Every noise number, bit count, size and time on this page, computed in this tab.` + `HKDF-SHA-256 and AES-256-GCM from WebCrypto for the record wrapper, checked against RFC 5869 and Wycheproof vectors.` + `

**README — What Can Go Wrong**:

```text
- **Too deep a policy.** Each product multiplies noise; past the budget, decryption returns random
  bits (Exhibit 6).
- **The wrong input order.** A product multiplies its second input's noise by a matrix of bits.
  Putting the deeper wire there grows the noise by about a factor of a hundred per layer here
  (Exhibit 6, Challenge).
- **A key not bound to its circuit.** If a key for "value 0" decrypted any re-keyed ciphertext,
  anyone could pick a circuit the record satisfies (BGG+14 §1.1). Binding to `B_f` stops that
  (Exhibit 5).
- **Rounding with the trapdoor.** Finding a short preimage by plain rounding, as GGH did, gives
  answers whose shape leaks the trapdoor. The lab samples from a Gaussian instead, so two keys for
  one policy differ (Exhibit 3).
- **Treating toy parameters as safe.** `n = 4` offers no security at all.
```

**Claims tested** (e2e/claims.spec.ts, 23 test(s)):

- `Exhibit 1: attributes become matrices` — e2e/claims.spec.ts:31
- `shapes follow BGG+14 §4.4, and each piece sits on its own bit` — e2e/claims.spec.ts:32
    - :36 `toHaveText` expected `'4 × ${5 * M}'` _(expression)_
    - :37 `toHaveText` expected `String(6 * M)` _(expression)_
    - :38 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :39 `expect` expected _no expected value_ _(none)_
    - :40 `toContainText` expected `'security proof needs the noise in exactly this shape'` _(literal)_
- `retirement and the no-op guard` — e2e/claims.spec.ts:42
    - :46 `toBeVisible` expected _no expected value_ _(none)_
    - :48 `toBeVisible` expected _no expected value_ _(none)_
    - :50 `toContainText` expected `'Press Encrypt under these attributes'` _(literal)_
- `Exhibit 2: one gate, both sides` — e2e/claims.spec.ts:54
- `${op}: Eval_pk and Eval_ct agree, and the value is the gate of the chosen bits` — e2e/claims.spec.ts:56
    - :69 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :70 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :73 `toHaveText` expected `String(op === 'mul' ? va * vb : va + vb)` _(expression)_
    - :77 `expect` expected _no expected value_ _(none)_
- `refuses the same attribute twice` — e2e/claims.spec.ts:82
    - :86 `toContainText` expected `'two different attributes'` _(literal)_
- `Exhibit 3: a policy, a key, the key equation` — e2e/claims.spec.ts:102
- `every preset: truth set, depth, (A | B_f) R_f = D, key shape 2m x m` — e2e/claims.spec.ts:103
    - :110 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :111 `toHaveText` expected `truth` _(expression)_
    - :112 `toHaveText` expected `String(depth)` _(expression)_
    - :113 `toHaveText` expected `'${2 * M} × ${M}'` _(expression)_
    - :117 `toEqual` expected `d` _(expression)_
    - :118 `toBe` expected `true` _(expression)_
- `a second key differs and also solves the equation` — e2e/claims.spec.ts:121
    - :125 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
- `beyond the budget is allowed and labelled; compile errors fail closed` — e2e/claims.spec.ts:127
    - :131 `toContainText` expected `'Depth 3: beyond this lab’s budget of 2'` _(literal)_
    - :140 `toContainText` expected `msg` _(expression)_
- `editing the policy withdraws the key and what used it` — e2e/claims.spec.ts:143
    - :147 `toBeVisible` expected _no expected value_ _(none)_
    - :149 `toContainText` expected `'Press Compile and issue a key'` _(literal)_
    - :150 `toContainText` expected `'The key it used changed'` _(literal)_
    - :152 `toContainText` expected `'Issue a key in Exhibit 3 first'` _(literal)_
- `Exhibit 4: decrypt exactly when f(x) = 0` — e2e/claims.spec.ts:156
- `two-of-two: every x is decrypted or refused as the policy says` — e2e/claims.spec.ts:157
    - :172 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :173 `toHaveText` expected `'0'` _(literal)_
    - :174 `expect` expected _no expected value_ _(none)_
    - :175 `toHaveText` expected `'Ward 4 night roster'` _(literal)_
    - :177 `toContainText` expected `'f(${x.join('')}) = 1'` _(expression)_
    - :179 `expect` expected _no expected value_ _(none)_
    - :180 `toContainText` expected `'refused'` _(literal)_
- `Exhibit 5: binding and collusion` — e2e/claims.spec.ts:186
- `a key for AND x1 x2 on an attacker-chosen c_g is blocked; B_g differs from B_f` — e2e/claims.spec.ts:187
    - :191 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :192 `toHaveText` expected `'no'` _(literal)_
    - :193 `expect` expected _no expected value_ _(none)_
    - :194 `toContainText` expected `'does not build that insecure strawman'` _(literal)_
- `the attack inputs are checked: g must hold on x, f must not` — e2e/claims.spec.ts:196
    - :200 `toContainText` expected `'Your g does not hold'` _(literal)_
    - :204 `toContainText` expected `'already satisfies AND x1 x2'` _(literal)_
- `both collusion attempts are blocked, and the page says they are attempts, not a proof` — e2e/claims.spec.ts:206
    - :209 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :210 `toHaveAttribute` expected `'data-tone', 'ok'` _(expression)_
    - :211 `expect` expected _no expected value_ _(none)_
    - :212 `toContainText` expected `'two attempts, not a proof'` _(literal)_
- `Exhibit 6: the depth budget` — e2e/claims.spec.ts:216
- `worst-case ladder: layers 1-2 under q/4 with no wrong bits; the noise passes q/4 by layer 4` — e2e/claims.spec.ts:217
    - :223 `toBeVisible` expected _no expected value_ _(none)_
    - :225 `expect` expected _no expected value_ _(none)_
    - :226 `toBe` expected `0` _(literal)_
    - :232 `expect` expected _no expected value_ _(none)_
    - :233 `toContainText` expected `'layer ${first}:'` _(expression)_
    - :234 `expect` expected _no expected value_ _(none)_
    - :235 `expect` expected _no expected value_ _(none)_
    - :237 `expect` expected _no expected value_ _(none)_
    - :238 `toContainText` expected `'this page does not compute it'` _(literal)_
- `the same depth with the deep wire first stays within budget` — e2e/claims.spec.ts:240
    - :245 `toBeVisible` expected _no expected value_ _(none)_
    - :246 `toBe` expected `0` _(literal)_
- `Negative claims (§4.1d)` — e2e/claims.spec.ts:250
- `the honesty panel and context say what is not claimed` — e2e/claims.spec.ts:251
    - :254 `toContainText` expected `'No security level.'` _(literal)_
    - :255 `toContainText` expected `'There is no security estimate.'` _(literal)_
    - :256 `toContainText` expected `'No attribute hiding.'` _(literal)_
    - :257 `toContainText` expected `'Toy sampler.'` _(literal)_
    - :258 `toContainText` expected `'No adaptive security.'` _(literal)_
    - :259 `toContainText` expected `'not measurements'` _(literal)_
- `no number is shown before its exhibit runs` — e2e/claims.spec.ts:261
    - :264 `expect` expected _no expected value_ _(none)_

**Mutation records** (2 file(s)):

- `mutation-evidence.json` (2829 bytes)
- `scripts/mutations.mjs` (11890 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 19739 bytes):

```markdown
**Key-policy ABE for circuits · BGG+14 key-homomorphic LWE · toy parameters**

A decryption key carries a whole circuit as its policy. Anyone can re-key a ciphertext gate by gate
to that circuit's matrix; the key decrypts only when the circuit says yes, and the noise each gate
adds sets a depth limit when the system is set up.
```

Full README: https://github.com/systemslibrarian/crypto-lab-circuit-gate/blob/HEAD/README.md

---

## Who Can Read This

- **slug**: `crypto-lab-end-to-end-explained`
- **repo**: https://github.com/systemslibrarian/crypto-lab-end-to-end-explained
- **live**: https://systemslibrarian.github.io/crypto-lab-end-to-end-explained/
- **commit_sha**: `af28e8a9a1a8d377d3ed602ddf3c98d98848cf12` (the commit these bytes were read from)
- **read_from**: working tree (clean)
- **category**: ENCRYPTION | PRIVACY  ·  **level**: beginner  ·  **--accent**: #35d6bb
- **MISSING FIELDS**: name, subtitle, description, why_it_matters, verification

**Name (H1)**: _MISSING_

**Subtitle**: _MISSING_

**Description**: _MISSING_

**Why it matters**: _MISSING_

**Card copy**: Send one message with no lock, then locked for the message company, then locked for your friend. Try to open it as each person along the way. The lock is the same kind; only the key holder changes.

**Chips**: X25519 · AES-256-GCM · End-to-End Encryption · Who Holds the Key

**Implements**: AES `src/crypto/lock.ts:63`, AES-GCM `src/crypto/lock.ts:72`, HKDF `src/crypto/lock.ts:44`, SHA-256 `src/crypto/lock.ts:51`, X25519 `src/crypto/lock.ts:40`

**Attacks shown**: _none derived_

**References**: Ed25519, HMAC, TLS 1.3, X3DH

**Standards body**: IETF, NIST

**Implementation**: @noble/curves X25519; WebCrypto HKDF-SHA-256 and AES-256-GCM

**Spec citations, exactly as written**:

- `10.1109/EuroSPW51379.2020.00036` — first seen README.md:106 (2×)
- `10.1109/SP.2017.65` — first seen README.md:105 (2×)
- `10.1145/3558482.3581773` — first seen README.md:107 (2×)
- `10.17487/RFC5869` — first seen README.md:109 (2×)
- `10.17487/RFC7748` — first seen README.md:108 (2×)
- `10.6028/NIST.SP.800-38D` — first seen README.md:110 (2×)
- `doi.org/10.1109/EuroSPW51379.2020.00036` — first seen README.md:106 (2×)
- `doi.org/10.1109/SP.2017.65` — first seen README.md:105 (2×)
- `doi.org/10.1145/3558482.3581773` — first seen README.md:107 (2×)
- `doi.org/10.17487/RFC5869` — first seen README.md:109 (2×)
- `doi.org/10.17487/RFC7748` — first seen README.md:108 (2×)
- `doi.org/10.6028/NIST.SP.800-38D` — first seen README.md:110 (2×)
- `NIST SP 800-38D` — first seen README.md:15 (4×)
- `RFC 5869` — first seen README.md:14 (6×)
- `RFC 7748` — first seen README.md:14 (7×)
- `RFC7748` — first seen src/crypto/self-check.ts:5 (4×)

**README — What Can Go Wrong**:

```text
- **The key belongs to the wrong person.** If the company hands your app a false key for Maya, it can read everything. Real
  apps offer a way to compare keys; this lab does not have one.
- **The phone itself.** Anybody using Maya's unlocked phone can read what is on it.
- **Backups.** A copy saved somewhere else is protected only as well as that place protects it.
- **Who, when and how long.** End-to-end encryption does not hide these. Real apps often pad messages to blur the length.
- **Reusing the one-time key.** The lab makes a new one-time key pair for every message, and a test fails if it does not.
```

**Claims tested** (e2e/claims.spec.ts, 9 test(s)):

- `(assertions outside a test block)` — e2e/claims.spec.ts:11
    - :11 `toHaveAttribute` expected `'data-ready', 'yes'` _(expression)_
- `the key signs match who could really open the message` — e2e/claims.spec.ts:14
    - :20 `toBeVisible` expected `{ visible: read }` _(expression)_
- `the scrambled letters on a card are the real encrypted message` — e2e/claims.spec.ts:25
    - :34 `toBe` expected `true` _(expression)_
    - :35 `expect` expected _no expected value_ _(none)_
- `Steps 2 and 3 use one kind of lock: the same parts, the same sizes, a different recipient` — e2e/claims.spec.ts:38
    - :43 `toHaveLength` expected `8` _(literal)_
    - :44 `expect` expected _no expected value_ _(none)_
    - :45 `expect` expected _no expected value_ _(none)_
    - :47 `toMatch` expected `/^[0-9a-f]+$/` _(regex)_
    - :48 `toBe` expected `values[part + 4]!.length` _(expression)_
    - :49 `toBe` expected `values[part + 4]` _(expression)_
- `sending again clears the old results and makes a new lock` — e2e/claims.spec.ts:53
    - :58 `toHaveCount` expected `0` _(literal)_
    - :60 `toBe` expected `before` _(expression)_
- `the conclusion of a step appears only after all three people have tried` — e2e/claims.spec.ts:63
    - :65 `toBeHidden` expected _no expected value_ _(none)_
    - :68 `toBeHidden` expected _no expected value_ _(none)_
    - :70 `toBeVisible` expected _no expected value_ _(none)_
- `negative claim: with everything working, the company still knows who, to whom, when and how long` — e2e/claims.spec.ts:74
    - :83 `toBe` expected `''` _(literal)_
    - :84 `toBe` expected `await field(2, name)` _(expression)_
    - :86 `toBe` expected `'You'` _(literal)_
    - :87 `toBe` expected `'Maya'` _(literal)_
    - :88 `toMatch` expected `/\d/` _(regex)_
    - :89 `toBe` expected `'The surprise party is Friday at six.'` _(literal)_
    - :90 `toBe` expected `'Can’t read it'` _(literal)_
    - :91 `toContainText` expected `'It does not hide that you were talking.'` _(literal)_
    - :92 `toBeVisible` expected _no expected value_ _(none)_
- `fail closed: with no WebCrypto the buttons are off and the page says so` — e2e/claims.spec.ts:95
    - :98 `toContainText` expected `'can’t do the real encryption'` _(literal)_
    - :99 `toBeDisabled` expected _no expected value_ _(none)_
- `nothing is sent over the network after the page loads, and nothing is stored` — e2e/claims.spec.ts:102
    - :107 `toEqual` expected `[]` _(expression)_
    - :108 `toEqual` expected `['theme']` _(expression)_

**Mutation records** (2 file(s)):

- `e2e/verdict-mutations.json` (5606 bytes)
- `mutations/unit-mutations.json` (1707 bytes)

**README, first section** (full text in `labs.jsonl`, field `readme`; 9611 bytes):

```markdown
**End-to-end encryption · X25519 · AES-256-GCM.** One message sent three ways, and four people who try to open it.

**Live demo:** https://systemslibrarian.github.io/crypto-lab-end-to-end-explained/

---
```

Full README: https://github.com/systemslibrarian/crypto-lab-end-to-end-explained/blob/HEAD/README.md

---
