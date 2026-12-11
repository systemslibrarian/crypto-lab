# Hidden Bit: first catalog source review

**Reviewed tree:** `b70969fc88ded0ca8c983a9d1874f720072fbbd8`.
This is a read-only proposal. The repository, hub, corpus, and catalog were not edited. No unit, browser, mutation, build, or deployment results are claimed here; root's separate verification receipts cover those activities.

Apply the single lab object in [catalog-reviewed-proposal.json](catalog-reviewed-proposal.json) through the ordinary catalog writer and its normal gates. Its `range` is the same full commit at both ends because this is the lab's first review pin, not an invented comparison against a prior review. [catalog-source-evidence.json](catalog-source-evidence.json) records every proposed executable anchor, its exact source line, immutable public GitHub URL, source-file SHA-256, rationale, and Python source inventory. [scanner-report.json](scanner-report.json) preserves the unreviewed scanner output for comparison.

## Proposed census

| Class | Raw scanner | Reviewed proposal | Reason |
|---|---:|---:|---|
| Implemented algorithms | 21 | 21 | Remove build-only CRC-32; add actually executed AES-ECB. Preserve all other twenty algorithms. |
| Attack concepts | 6 | 7 | Remove the Nonce Collision consumer-name match; preserve five actual attacks; add executed finite-domain collision and exhaustive-scan attacks. |
| Reference-only names | 8 | 5 | Promote AES-ECB; exclude AES-SIV and Simon misidentifications; retain the other five real references with narrow scope. |
| Comment-only observations | 4 | 0 expected | AES-ECB becomes implementation evidence. Single-DES provider spelling explains 3DES; CMAC/XTS remain genuine comparisons, with no implementation credit. |
| Unscanned Python | 42 scanner-counted files | Covered for algorithm census | Read both crypto-bearing Python modules in full and inspected callers, bridge, imports, and the complete 47-file tracked Python inventory. This is not a claim of a fresh full Python security audit. |

### Algorithms retained and grounded in actual operations

The proposal gives execution anchors for AES, AES-CBC, AES-CTR, AES-ECB, AES-GCM, Davies–Meyer, DES, Diffie–Hellman, ECDSA, Ed25519, ElGamal, FF1, hash-to-curve, HMAC, P-256, ristretto255, RSA, RSA-OAEP, RSA-PSS, secp256k1, and SHA-256. The complete exact mapping is in the evidence JSON.

Important scope distinctions:

- **P-256 is real, visible teaching evidence.** `src/kats.ts:22` executes RFC 6979 signing; `src/main.ts:74` invokes the KAT routine and line 83 renders the result. The signature-malleability game uses secp256k1. An import-only scanner anchor understated the evidence.
- **DES is full DES.** The code has the real key schedule, eight S-boxes, initial/final permutations, and sixteen rounds (`src/game/lecture/des/des.ts:140–176`). H13 calls this operation. Python's equal-key TripleDES invocation computes single DES and does not establish a separate 3DES exhibit.
- **FF1 is computed.** H6 invokes `cipher.encrypt` at `src/game/lecture/exercises.ts:187`; its Python equivalent implements the ten FF1 rounds. The displayed attack is the generic small-domain permutation/function distinction, not a special cryptanalytic break of FF1.
- **HMAC is computed in both roles.** H5's weak construction calls real HMAC-SHA-256 and appends a zero byte; H3 also uses HMAC as a control. It is not an unused control import.
- **Diffie–Hellman denotes the live DDH tuple computation.** `src/reduction/ddh.ts:74` calculates `abG`. No network key-exchange protocol is claimed.
- **Python coverage is specific.** `python/labkit/primitives.py` and `hidden_bit.py` implement/mirror the H1–H15 primitives and games. The browser Python bridge invokes the host-side oracles. Tests and evidence tools do not create additional teaching-algorithm credits.

### Attack anchors

| Concept | Proposed anchor | Teaching operation |
|---|---|---|
| Birthday bound | `src/game/lecture/exercises.ts:138` | Exact finite-domain no-collision product; the switching adversary separately detects repeated outputs at `src/adversaries/prp-collision.ts:10`. |
| Chosen-ciphertext attack | `src/adversaries/cca-elgamal.ts:22` | Decrypt the modified ElGamal challenge. |
| Chosen-plaintext attack | `src/adversaries/beast.ts:23` | Query the predicted-IV compensating block. |
| Ciphertext malleability | `src/adversaries/cca-elgamal.ts:18` | Shift ElGamal's second component. Current README explanation: **line 51**. |
| Signature malleability | `src/adversaries/ecdsa-high-s.ts:26` | Compute the ECDSA `n-s` twin. Current README explanation: **line 53**. |
| Collision attack | `src/game/tcr.ts:442` | Submit the shifted planted collision after receiving the key; H10–H13 also construct collisions. |
| Brute force | `src/game/tcr.ts:449` | The exposed Scan strategy searches the 256-element toy domain. This does not claim practical key recovery against a full-size primitive. |

### Exclusions and references

**CRC-32:** `tools/vite-python-kit.mjs:17` defines the ZIP checksum; line 41 uses it to package files and line 69 emits the take-home archive. No CRC teaching exhibit exists. Remove both implementation credit and any resulting reference residue.

**Nonce reuse:** `docs/shared-package.md:44` lists the allowed consuming labs, including Nonce Collision. It does not execute an attack. Hidden's chained CBC IV is predictable, and DCM's `x0` is fixed secret origin/key material; neither justifies relabeling the demonstrated failure as a repeated public-nonce attack. H15 rejects reused sequence numbers, while its control draws a fresh nonce.

**AES-SIV:** the cited title is *Revisiting AES-GCM-SIV*. That is a different construction from the vocabulary's RFC 5297 AES-SIV term. Remove the false algorithm reference and preserve the actual citation.

**Simon:** Daniel Simon is the CCA paper's author, not the Simon block cipher. Remove that false algorithm reference.

**Retain AES-XTS and CMAC as references only:** `docs/lecture-exercises.md:68–71` explicitly compares the DCM doubling operation with these constructions and CMAC subkeys. This implements neither full mode.

**Retain SHA-512 as a reference only:** README line 13 discloses the hash-to-group dependency. Do not promote a standalone SHA-512 exhibit from library internals.

**Retain ML-KEM as a reference only:** README line 143 and `index.html:211` explicitly refer readers to KEM Trap and exclude KEM notions from this board. That is a genuine cross-reference, without implementation/attack credit.

**Retain Goldwasser–Micali narrowly as a foundational reference:** the GGM-tree author substring is not the GM encryption algorithm. However, README line 280 and `index.html:232` also cite the original 1984 *Probabilistic Encryption* paper as the source of the security definitions. Retaining that explicit reference avoids erasing a correct source. No implemented quadratic-residuosity encryption is claimed. This refines the earlier preliminary observation that considered only the GGM-name collision.

## Application boundary

The proposal is intended to make the catalog accurate, not to alter existing games, vectors, cryptography, or their outcomes. It introduces no runtime changes. Its execution anchors deliberately replace the shifted README attack lines and weak import/comment/cross-link anchors. Root should apply it, derive the card through the normal writer, and run the catalog gates; those application results are outside this packet.
