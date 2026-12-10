# Crypto Lab — learn cryptography with 268 interactive browser labs

> Hands-on labs that run in your browser and show how cryptography works — and how it breaks — from first principles to post-quantum. Every lab states what is real versus simulated and what it does not prove; each is a teaching demo, not production cryptography.

This is the Markdown form of https://crypto-lab.systemslibrarian.dev/, generated from the same page by tools/findability.js. For every lab's algorithms and standards in one file, read https://crypto-lab.systemslibrarian.dev/llms-full.txt.

## Where to start

- [Start here](https://crypto-lab.systemslibrarian.dev/#path-band-start-here) — Beginner labs in order, with no maths beyond arithmetic.
- [Browse labs by topic](https://crypto-lab.systemslibrarian.dev/#catalog) — eight sections, from foundations to cryptanalysis.
- [Reading companions](https://crypto-lab.systemslibrarian.dev/learn/) — chapter-by-chapter guides that connect five cryptography textbooks to the labs.
- [Teach with Crypto Lab](https://crypto-lab.systemslibrarian.dev/teach/) — course modules: learning outcomes, ordered labs, worksheets and instructor notes.
- [Games](https://crypto-lab.systemslibrarian.dev/games/) · [Learning map](https://crypto-lab.systemslibrarian.dev/knowledge-map/) · [Evidence explorer](https://crypto-lab.systemslibrarian.dev/evidence/) · [What's new](https://crypto-lab.systemslibrarian.dev/news/)

## Learning paths

### Start Here

For a first visit, with no cryptography assumed: ciphers you can do on paper, then the fingerprint, where keys come from, public and private keys, agreeing on a secret in the open, the signature, the padlock, the password and the quantum clock. Thirteen steps, every one a Beginner lab -- no maths beyond arithmetic. One more is planned, on who can read your messages, and will be added when that lab lands.

1. [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/)
2. [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/)
3. [Enigma Forge](https://systemslibrarian.github.io/crypto-lab-enigma-forge/)
4. [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/)
5. [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/)
6. [Locks and Keys](https://systemslibrarian.github.io/crypto-lab-locks-and-keys/)
7. [Agreeing in Public](https://systemslibrarian.github.io/crypto-lab-agreeing-in-public/)
8. [Ed25519 Forge](https://systemslibrarian.github.io/crypto-lab-ed25519-forge/)
9. [HTTPS Padlock](https://systemslibrarian.github.io/crypto-lab-https-padlock/)
10. [Chain of Trust](https://systemslibrarian.github.io/crypto-lab-chain-of-trust/)
11. [Bcrypt Forge](https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/)
12. [What Is PQC](https://systemslibrarian.github.io/crypto-lab-what-is-pqc/)
13. [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/)

### Intermediate

For the visit after Start Here: the clock arithmetic everything else rests on, the block cipher and the two keystreams beside it, the modes that carry them, the tag that proves a message was not changed, the hash behind both tag and signature, textbook RSA and then RSA as attackers actually meet it, agreeing on a secret in the open and the man in the middle of it, the same agreement on a curve, the two signature schemes in current use, what one reused nonce costs, and the handshake that assembles the whole set. Fourteen steps, every one an Intermediate lab — comfortable with algebra and basic modular arithmetic.

1. [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/)
2. [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/)
3. [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/)
4. [ChaCha20 Stream](https://systemslibrarian.github.io/crypto-lab-chacha20-stream/)
5. [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/)
6. [Babel Hash](https://systemslibrarian.github.io/crypto-lab-babel-hash/)
7. [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/)
8. [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/)
9. [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/)
10. [Curve Lens](https://systemslibrarian.github.io/crypto-lab-curve-lens/)
11. [ECDSA Forge](https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/)
12. [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/)
13. [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/)
14. [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/)

### Developer Path

A builder's journey — from primitives to the protocols you actually ship.

1. [Babel Hash](https://systemslibrarian.github.io/crypto-lab-babel-hash/)
2. [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/)
3. [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/)
4. [KDF Chain](https://systemslibrarian.github.io/crypto-lab-kdf-chain/)
5. [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/)
6. [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/)
7. [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/)
8. [Point Arithmetic](https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/)
9. [Curve Lens](https://systemslibrarian.github.io/crypto-lab-curve-lens/)
10. [Signed Bytes](https://systemslibrarian.github.io/crypto-lab-signed-bytes/)
11. [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/)
12. [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/)
13. [Noise Pipe](https://systemslibrarian.github.io/crypto-lab-noise-pipe/)
14. [OPAQUE Gate](https://systemslibrarian.github.io/crypto-lab-opaque-gate/)
15. [WebAuthn](https://systemslibrarian.github.io/crypto-lab-webauthn/)
16. [SSH Handshake](https://systemslibrarian.github.io/crypto-lab-ssh-handshake/)
17. [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/)
18. [PQ TLS Handshake](https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/)

### Cryptanalyst — Structure and Statistics

Begin with historical ciphers and recurrences, then follow structural, differential, linear, lattice and randomness failures. These attacks work from the mathematics or the output distribution before implementation behavior enters the picture.

1. [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/)
2. [LFSR Forge](https://systemslibrarian.github.io/crypto-lab-lfsr-forge/)
3. [DVD Scramble](https://systemslibrarian.github.io/crypto-lab-dvd-scramble/)
4. [WEP Crack](https://systemslibrarian.github.io/crypto-lab-wep-crack/)
5. [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/)
6. [Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/)
7. [Matsui Line](https://systemslibrarian.github.io/crypto-lab-matsui-line/)
8. [RSA Small Roots](https://systemslibrarian.github.io/crypto-lab-rsa-small-roots/)
9. [Next Number](https://systemslibrarian.github.io/crypto-lab-next-number/)
10. [Nonce Lattice](https://systemslibrarian.github.io/crypto-lab-nonce-lattice/)
11. [Entropy Collapse](https://systemslibrarian.github.io/crypto-lab-entropy-collapse/)
12. [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/)

### Cryptanalyst — Implementation and Composition

Continue from structure into live attack surfaces: response oracles, timing and power leakage, missing validation, weak binding and injected faults. This path assumes the structural foundation from the companion Cryptanalyst path.

1. [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/)
2. [Timing Oracle](https://systemslibrarian.github.io/crypto-lab-timing-oracle/)
3. [Twist Trap](https://systemslibrarian.github.io/crypto-lab-twist-trap/)
4. [Power Trace](https://systemslibrarian.github.io/crypto-lab-power-trace/)
5. [Masked Core](https://systemslibrarian.github.io/crypto-lab-masked-core/)
6. [Salamander](https://systemslibrarian.github.io/crypto-lab-salamander/)
7. [Frozen Heart](https://systemslibrarian.github.io/crypto-lab-frozen-heart/)
8. [KyberSlash](https://systemslibrarian.github.io/crypto-lab-kyberslash/)
9. [Lattice Fault](https://systemslibrarian.github.io/crypto-lab-lattice-fault/)

### Post-Quantum Path

Survey the post-quantum families, explore lattice mathematics in Lattice Gentle, then run ML-KEM in Kyber Vault. Continue through signatures, hybrids, and migration. For optional games, use Learn through play in the menu.

1. [PQ Families](https://systemslibrarian.github.io/crypto-lab-pq-families/)
2. [Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/)
3. [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/)
4. [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/)
5. [Dilithium Seal](https://systemslibrarian.github.io/crypto-lab-dilithium-seal/)
6. [MAYO Seal](https://systemslibrarian.github.io/crypto-lab-mayo-seal/)
7. [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/)
8. [Hybrid PQC](https://systemslibrarian.github.io/crypto-lab-hybrid-pqc/)
9. [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/)
10. [PQ TLS Handshake](https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/)
11. [PQ Rotation](https://systemslibrarian.github.io/crypto-lab-pq-rotation/)
12. [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/)

### Key Exchange Path

How two parties agree on a secret — classical ECDH to hybrid post-quantum handshakes.

1. [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/)
2. [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/)
3. [Curve Lens](https://systemslibrarian.github.io/crypto-lab-curve-lens/)
4. [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/)
5. [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/)
6. [Ratchet Wire](https://systemslibrarian.github.io/crypto-lab-ratchet-wire/)
7. [Noise Pipe](https://systemslibrarian.github.io/crypto-lab-noise-pipe/)
8. [IPsec / IKE](https://systemslibrarian.github.io/crypto-lab-ipsec-ike/)
9. [OPAQUE Gate](https://systemslibrarian.github.io/crypto-lab-opaque-gate/)
10. [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/)
11. [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/)
12. [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/)
13. [PQ TLS Handshake](https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/)

## Labs by section

### Foundations (36)

Hashes, MACs, key derivation, randomness, elliptic-curve basics, commitments, secret sharing and password hashing.

- [Phantom Vault](https://systemslibrarian.github.io/crypto-lab-phantom-vault/) — Advanced. Derive classroom passwords with PBKDF2 and HMAC-DRBG. A vault database is unnecessary, but the passphrase and the device still need protection.
- [DRBG Arena](https://systemslibrarian.github.io/crypto-lab-drbg-arena/) — Advanced. Explore HMAC_DRBG, CTR_DRBG, and Hash_DRBG state and reseeding. Compare statistical tests, including a signed monobit exercise, and distinguish plausible output from seed freshness and credited entropy.
- [Shamir Gate](https://systemslibrarian.github.io/crypto-lab-shamir-gate/) — Advanced. Split a secret into shares using Shamir's Secret Sharing and reconstruct with any qualified threshold subset. Polynomial interpolation made tangible.
- [Babel Hash](https://systemslibrarian.github.io/crypto-lab-babel-hash/) — Intermediate. SHA-256, SHA3-256, and BLAKE3 side by side with live avalanche visualization, length extension attack demo, and HMAC defense.
- [Curve Lens](https://systemslibrarian.github.io/crypto-lab-curve-lens/) — Intermediate. Point addition, scalar multiplication, and live ECDH across P-256, Curve25519, secp256k1, and brainpoolP256r1, whose RFC 5639 seeds it recomputes from π and e. Reconstruct P-256's seed from the timestamp-based recipe disclosed in October 2026, with the remaining provenance questions explained.
- [Point Arithmetic](https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/) — Intermediate. Drag P and Q to see the geometric group law over real numbers, then switch to distinct finite-field arithmetic. Step double-and-add and explore the small-group ECDLP; real key security needs suitable large subgroups.
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) — Intermediate. Compare real HMAC, CMAC, exact Black–Rogaway PMAC, Poly1305, and GHASH computations with bounded length-extension, raw CBC-MAC forgery, timing-oracle, and one-time-key-reuse lessons.
- [KDF Chain](https://systemslibrarian.github.io/crypto-lab-kdf-chain/) — Beginner. HKDF, PBKDF2, scrypt, and Argon2id compared side by side with live parameter tuning, real timing measurements, and a KDF decision tree.
- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/) — Beginner. SHA-256 vs SHA3-256 vs BLAKE3 internals — live avalanche analysis, Merkle-Damgård/sponge/tree construction diagrams, and timing benchmarks.
- [World Hashes](https://systemslibrarian.github.io/crypto-lab-world-hashes/) — Beginner. SM3 (China), Streebog (Russia), Kupyna (Ukraine), Bash (Belarus) and LSH (South Korea) alongside SHA-256 and SHA-3. Seven-way simultaneous hashing, avalanche analysis, and cryptographic sovereignty context.
- [KDF Arena](https://systemslibrarian.github.io/crypto-lab-kdf-arena/) — Beginner. Compare HKDF, PBKDF2, scrypt, and Argon2id timing and nominal memory. Run a synthetic password-record exercise to see how plaintext or a cheap hash can bypass an expensive derivation.
- [Poly1305 MAC](https://systemslibrarian.github.io/crypto-lab-poly1305-mac/) — Advanced. Polynomial evaluation over GF(2¹³⁰−5), a comparison of all 16 tag bytes, a key-reuse visualizer, and Polynomial Stepper.
- [Merkle Vault](https://systemslibrarian.github.io/crypto-lab-merkle-vault/) — Beginner. The structural view: draw a tree up to 16 leaves with real SHA-256, walk one proof climb level by level, then mount a second-preimage attack and an append-only consistency check on the tree you built.
- [Bcrypt Forge](https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/) — Beginner. Bcrypt anatomy, cost factor benchmarking, timing-safe verification, and a real-world breach simulation. The workhorse password hash, dissected.
- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/) — Advanced. Compare hash and Pedersen commitments, verify openings and homomorphic addition, then test a sealed-bid auction and a coin flip where a participant selectively withholds an opening.
- [VRF Gate](https://systemslibrarian.github.io/crypto-lab-vrf-gate/) — Advanced. ECVRF prove/verify, Wesolowski VDF repeated squaring, and a RANDAO-plus-VDF beacon simulation where the final participant can withhold a contribution. The toy VDF enforces no delay.
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/) — Beginner. Explore one-time-pad XOR and its precise uniform, secret, one-use key condition; compare message priors and biased pads, then try a two-time-pad reuse attack with crib dragging.
- [Collision Vault](https://systemslibrarian.github.io/crypto-lab-collision-vault/) — Beginner. Verify published MD5 and SHA-1 collision pairs, then compare full-round SHA-256 and SHA-3 digests. Separate panels check a published 36-step SHA-256 pair and a 2026 collision in Neulaser, an NGCC round-one hash candidate.
- [Merkle Proofs](https://systemslibrarian.github.io/crypto-lab-merkle-proofs/) — Intermediate. The proof-semantics view: what an inclusion proof does and does not establish — RFC 9162 index verification, a pinned real Certificate Transparency entry, and the RFC 6962 and CVE-2012-2459 attacks.
- [Time-Lock Puzzle](https://systemslibrarian.github.io/crypto-lab-time-lock-puzzle/) — Advanced. Seal a message, choose a whole number of squarings, and open it in the browser with AES-GCM. Compare the sequential solver with the creator’s shortcut using the factors of the modulus.
- [VDF](https://systemslibrarian.github.io/crypto-lab-vdf/) — Advanced. Evaluate repeated squaring in an RSA group, simulate two strategies for splitting the work across four workers, and check a Wesolowski proof. Compare the measured costs of evaluation, proof generation, and verification.
- [Quantum Entropy](https://systemslibrarian.github.io/crypto-lab-quantum-entropy/) — Advanced. Model a beam-splitter QRNG, account for min-entropy, extract with Toeplitz hashing, and explore health-test failures. Compare conditional application-specific KDF bounds with explicit assumptions and corrected converse limits.
- [Accumulator](https://systemslibrarian.github.io/crypto-lab-accumulator/) — Advanced. One fixed-size digest commits to a growing set. Prove a certificate is in it — or, the hard part, that it is not — with a short witness, then forge one with the trapdoor.
- [Beacon Lock](https://systemslibrarian.github.io/crypto-lab-beacon-lock/) — Advanced. Lock a ciphertext to a future drand round and let the beacon's BLS signature be the decryption key — identity-based encryption whose trusted authority is spread across a threshold of drand beacon operators.
- [KMAC Gate](https://systemslibrarian.github.io/crypto-lab-kmac-gate/) — Advanced. Step through the Keccak permutation shared by SHA3-256, SHAKE, cSHAKE and KMAC. Compute a shared-key tag, edit the message, and check whether the tag still matches.
- [Split Point](https://systemslibrarian.github.io/crypto-lab-split-point/) — Advanced. Secret-share a function, not a value: two DPF keys each evaluate to shares of one-at-α, zero everywhere else. Two non-colluding servers fold 65,536 records and neither learns which one you read.
- [Fold Gate](https://systemslibrarian.github.io/crypto-lab-fold-gate/) — Advanced. Combining two satisfying R1CS instances leaves a computable cross term; relax the system with a slack scalar and an error vector to absorb it, and one folded instance stands in for all of them.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) — Advanced. Test selected security games, trace an AES-based GGM tree, account for adjacent AES hybrids, run a bounded hard-core-predicate reconstruction, and compare target-before-key with key-first collision games. Each result states its attacker, assumptions and scope.
- [Drift Key](https://systemslibrarian.github.io/crypto-lab-drift-key/) — Advanced. Recover the same key from readings within the correction radius: a code-offset secure sketch over hand-built BCH codes, HKDF-SHA-256, and a bound on the secrecy public helper data can cost.
- [Noise to Numbers](https://systemslibrarian.github.io/crypto-lab-noise-to-numbers/) — Advanced. Compare pinned entropy assessments and source-model limits, then compute exact XOR bias for correlated binary Markov chains. See why balanced individual bits need not give unbiased parity.
- [Pulse Chain](https://systemslibrarian.github.io/crypto-lab-pulse-chain/) — Advanced. Recompute real NIST Beacon 2.0 pulses byte by byte, walk their SHA-512 hash chain and skiplist, verify drand rounds with a BLS12-381 pairing, and see what no check proves: whether the operator knew first.
- [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/) — Beginner. Compare two 32-byte keys using four checks on their bytes. A browser-generated key can flag a pattern by chance. A key generated from a four-digit PIN can pass every check and still be guessed.
- [Prime Witness](https://systemslibrarian.github.io/crypto-lab-prime-witness/) — Intermediate. Count Miller–Rabin lying bases, test fixed-base lists, and measure probable-prime generation. Then build and independently check a recursive proof for a small prime.
- [TESLA Broadcast](https://systemslibrarian.github.io/crypto-lab-tesla-broadcast/) — Intermediate. Authenticate a broadcast with a one-way HMAC key chain and delayed disclosure: forge a shared-key MAC, verify a later key after dropped packets, then spoof past a receiver whose clock bound is wrong.
- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/) — Intermediate. Step through exact BigInt arithmetic under RSA and finite-field Diffie–Hellman: inverses, Euler φ, orders, generators, subgroups and generalized CRT. Then encode, multiply and square through Montgomery REDC while exposing cancellation, radix shifts, final subtraction and bounded fixed-work timings.
- [LtHash](https://systemslibrarian.github.io/crypto-lab-lthash/) — Advanced. Add and remove items and watch the 2,048-byte digest follow word by word against Folly's own vector, then cancel the modulus a bit at a time until a set hashes to all zeros.

### Symmetric Encryption (18)

Block and stream ciphers, AES and its modes, authenticated encryption and lightweight ciphers.

- [Air Stream](https://systemslibrarian.github.io/crypto-lab-air-stream/) — Intermediate. Generate 128-EEA1, 128-EEA2 and 128-EEA3 keystream from one key, COUNT, bearer and direction, and check each against the test vectors in its own specification.
- [Shadow Vault](https://systemslibrarian.github.io/crypto-lab-shadow-vault/) — Intermediate. One container, two passphrases, two messages. A practical demonstration of plausible deniability, forensic ambiguity, and browser-first UX around serious primitives.
- [Iron Serpent](https://systemslibrarian.github.io/crypto-lab-iron-serpent/) — Intermediate. The Serpent block cipher — AES finalist with a deeper security margin. Avalanche analysis, a security-margin (round-count) view, and side-by-side AES comparison.
- [World Ciphers](https://systemslibrarian.github.io/crypto-lab-world-ciphers/) — Beginner. Camellia (Japan), ARIA and SEED (South Korea), SM4 (China), Kuznyechik (Russia), Kalyna (Ukraine) and BelT (Belarus) side by side with AES. Encrypt/decrypt playgrounds, S-box analysis, and geopolitical compliance context.
- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/) — Intermediate. ECB, CBC, CTR, GCM, and CCM with live padding oracle attack. Real WebCrypto operations, ECB penguin visualization, and authenticated encryption comparison.
- [Format Ward](https://systemslibrarian.github.io/crypto-lab-format-ward/) — Advanced. Run FF1 and FF3-1 format-preserving encryption, a tiny-domain codebook attack, and format-only matching of invented records. Compare retained shapes with padded authenticated encryption.
- [ChaCha20 Stream](https://systemslibrarian.github.io/crypto-lab-chacha20-stream/) — Intermediate. Quarter-round stepper, keystream visualizer, nonce reuse attack demo, and encrypt/decrypt playground. ARX design, no AES-NI required.
- [AEGIS Gate](https://systemslibrarian.github.io/crypto-lab-aegis-gate/) — Advanced. Trace AEGIS-256 state updates and authentication, then replay a published ciphertext accepted under two different key/associated-data contexts. Compare tag lengths and negative controls.
- [Ascon](https://systemslibrarian.github.io/crypto-lab-ascon/) — Advanced. Explore Ascon-AEAD128, Ascon-Hash256, and avalanche behavior. Reuse a nonce to observe leakage, verify both honest packets, and test ciphertext or tag tampering.
- [Stream Ward](https://systemslibrarian.github.io/crypto-lab-stream-ward/) — Beginner. Splitting a large file into individually authenticated segments fixes the memory ceiling and breaks ordering — reorder, drop or truncate the frames and every tag still verifies until a chain state binds them.
- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/) — Beginner. Real DES stepped round by round, where the round function need not be invertible — and DES's is not. Then double DES falls to meet-in-the-middle, and a 64-bit block collides at the birthday bound.
- [Sector Vault](https://systemslibrarian.github.io/crypto-lab-sector-vault/) — Advanced. Compare XTS, historical EME2 and AES-GCM on ciphertext edits and rollback. Measure how changes spread, see which modifications are detected, and learn why freshness needs trusted version state.
- [Sleeve Check](https://systemslibrarian.github.io/crypto-lab-sleeve-check/) — Intermediate. GOST published a 256-byte S-box as a bare table. It falls out of four small constants and field arithmetic — evidence about how it was designed, which is not by itself an attack.
- [MGM Mode](https://systemslibrarian.github.io/crypto-lab-mgm-mode/) — Advanced. MGM, the GOST AEAD mode (RFC 9058), over Magma and Kuznyechik: a distinct authentication coefficient per block against GCM's single H, every RFC test value checked, nonce reuse, and why 64-bit blocks re-key sooner.
- [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/) — Intermediate. Build AES from field arithmetic through encryption and decryption, break weakened variants, recover a key from structured round-9 DFA, then rank one byte from accepted-output bias in a bounded statistical ineffective fault attack (SIFA) model. Explore four-round trail limits and recover a reduced four-round AES key with complete integral sets and separate verification.
- [Honey Encryption](https://systemslibrarian.github.io/crypto-lab-honey-encryption/) — Intermediate. Encrypt a card number under a weak password, then decrypt it under every wrong password you like and watch each one hand back a card that passes its own check digit — then break it three ways.
- [Lightweight Bench](https://systemslibrarian.github.io/crypto-lab-lightweight-bench/) — Intermediate. Browser-based bench of five lightweight block ciphers — SIMON, SPECK, GIFT, SKINNY and PRINCE against their designers&rsquo; own test vectors, with PRINCE decrypting through its encryption circuit and a finite SPECK sample comparing rotational survival with and without the real key schedule.
- [Boolean Function Bench](https://systemslibrarian.github.io/crypto-lab-boolean-bench/) — Advanced. Compare the AES S-box with small Boolean functions. Read a Walsh spectrum, inspect a difference table, and see which properties of a single S-box a cipher designer can measure.

### Public-Key & Signatures (32)

RSA, ECDSA, Ed25519, BLS, identity-based encryption, hash-based, blind and ring signatures.

- [Subliminal Channels](https://systemslibrarian.github.io/crypto-lab-subliminal-channels/) — Advanced. Encode one extra bit by selecting a valid P-256 ECDSA signature. Independently verify it with WebCrypto, then compare deterministic signatures and message tampering.
- [SM2 Forge](https://systemslibrarian.github.io/crypto-lab-sm2-forge/) — Intermediate. Sign and encrypt under GB/T 32918 SM2, read the identity digest that precedes every signature, compare both deployed ciphertext orders, then recover a key from a reused nonce.
- [Iron Letter](https://systemslibrarian.github.io/crypto-lab-iron-letter/) — Intermediate. Compare Iron Letter’s ECIES-style P-256 profile and RSA-OAEP for sealed messages. A separate 5G tab generates SUCI Profile A, checks a tampered subscriber identity, and shows which routing fields remain clear.
- [SPHINCS+ Ledger](https://systemslibrarian.github.io/crypto-lab-sphincs-ledger/) — Advanced. Stateless hash-based signatures (SLH-DSA) in the browser. Explore hash-based mathematical assumptions and why implementations must also protect against secret leakage.
- [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/) — Intermediate. Textbook RSA on real small numbers — key generation, encryption, decryption, and signatures — with live weak-key factoring, a projected 2048-bit factoring cost, and a separate WebCrypto RSA-OAEP comparison. Real BigInt math, no backend.
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/) — Intermediate. Textbook RSA, OAEP, PSS signatures, and live attacks including small exponent and Bleichenbacher PKCS#1 v1.5 padding oracle. Real WebCrypto operations.
- [Ed25519 Forge](https://systemslibrarian.github.io/crypto-lab-ed25519-forge/) — Beginner. Keypair generation, signing, and signature verification — deterministic nonces, tamper detection, the ZIP215 cofactor pitfall, and 64-byte compact signatures.
- [LMS Ledger](https://systemslibrarian.github.io/crypto-lab-lms-ledger/) — Intermediate. LMS/HSS stateful hash-based signatures (NIST SP 800-208) — LM-OTS key state grid, one-time key reuse attack with real forgery demo, and CNSA 2.0 firmware signing context.
- [Pairing Gate](https://systemslibrarian.github.io/crypto-lab-pairing-gate/) — Advanced. BLS12-381 bilinear pairing — BLS signature sign/verify with real @noble/curves arithmetic, signature aggregation visualizer (up to 100 signers → 1 proof), and rogue key attack demo. Powers Ethereum 2.0 and Zcash.
- [Blind Sign](https://systemslibrarian.github.io/crypto-lab-blind-sign/) — Advanced. Chaum RSA blind signatures and Schnorr EC blind signatures — anonymous e-cash, private voting, and unlinkability proofs. The signer signs without seeing the message.
- [Ring Sign](https://systemslibrarian.github.io/crypto-lab-ring-sign/) — Intermediate. LSAG ring signatures — key image linkability, double-spend detection, group signatures with manager opening, and Monero transaction privacy. Sign as one-of-many without revealing which.
- [Curve448](https://systemslibrarian.github.io/crypto-lab-curve448/) — Intermediate. X448 key exchange and Ed448 signatures side by side with Curve25519 and Ed25519, covering the 224-bit security tier for long-lived keys.
- [ECDSA Forge](https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/) — Intermediate. ECDSA on secp256k1 and P-256 with sign/verify workflows, RFC 6979 deterministic nonces, and the classic nonce-reuse private-key recovery attack.
- [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/) — Intermediate. Real BIP-340 Schnorr on secp256k1 with sign/verify, the step-by-step signing equation, nonce-reuse private-key recovery, and the linearity behind multisig and threshold signing.
- [ElGamal Plain](https://systemslibrarian.github.io/crypto-lab-elgamal-plain/) — Intermediate. Taher ElGamal's 1985 scheme with fresh ephemeral randomness, multiplicative homomorphism, and ciphertext rerandomization across toy and RFC 3526 groups.
- [IBE Gate](https://systemslibrarian.github.io/crypto-lab-ibe-gate/) — Advanced. Run Boneh-Franklin IBE and bounded Type-3 HIBE, then compare PKI, IBE, and Huang–Wong-style certificateless key ownership across Type-I and Type-II compromise cases.
- [LMS/XMSS](https://systemslibrarian.github.io/crypto-lab-lms-xmss/) — Intermediate. State-managed hash-based signatures with LM-OTS, Merkle trees, and hierarchical composition, showing where LMS, HSS, and XMSS fit in practice.
- [Jevil](https://systemslibrarian.github.io/crypto-lab-jevil/) — Intermediate. Explore the polynomial geometry behind the Jevil few-time signature proposal. The paper uses a degree-four extension of Goldilocks, and the demo also offers a base-field mode.
- [Bitcoin Wallet](https://systemslibrarian.github.io/crypto-lab-bitcoin-wallet/) — Intermediate. Bitcoin wallet pipeline in the browser — secp256k1 keys to P2PKH and P2WPKH addresses via HASH160, plus BIP-39 mnemonics, PBKDF2 seed stretching, and BIP-32 hardened child derivation.
- [Bitcoin Script](https://systemslibrarian.github.io/crypto-lab-bitcoin-script/) — Intermediate. Step a real P2PKH spend through the Script stack machine — valid, wrong-key, forged-signature, and tampered scenarios, with real secp256k1 and HASH160. No backend.
- [Signed Bytes](https://systemslibrarian.github.io/crypto-lab-signed-bytes/) — Beginner. Real Ed25519 over JSON — a signature binds an exact byte string, never the parsed meaning. Break key order, Unicode, and duplicate keys, then watch JCS canonicalization fix some and refuse others.
- [Token Tell](https://systemslibrarian.github.io/crypto-lab-token-tell/) — Intermediate. Runs the real SynthID-Text keyed detector over watermarked text, then signs the same words with ECDSA P-256: change only the key and the statistical evidence vanishes; change one byte and verification fails outright.
- [Rekey Relay](https://systemslibrarian.github.io/crypto-lab-rekey-relay/) — Advanced. A relay uses a delegation key to change who can open a ciphertext. Compare which encrypted fields change and how BBS98 and AFGH differ if the relay and recipient collude.
- [Attribute Gate](https://systemslibrarian.github.io/crypto-lab-attribute-gate/) — Advanced. Run four separate ABE lessons: FAME policy encryption and collusion, bounded FABESA hidden values, RW15 independent issuers bound to one GID, and application-layer epoch gating with owner-assisted header rewrap and rollback checks.
- [SM9 Forge](https://systemslibrarian.github.io/crypto-lab-sm9-forge/) — Advanced. Extract an identity key by inverting in the exponent rather than hashing to a curve, run SM9’s signature, key exchange and encryption against the standard’s own worked examples, and see why two implementations agreeing doesn’t prove either followed the spec.
- [Adaptor Gate](https://systemslibrarian.github.io/crypto-lab-adaptor-gate/) — Advanced. One click turns a pre-signature the real BIP-340 verifier rejects into a valid signature, then subtracts the two to read the secret back out — the fact that atomic swaps and PTLC routing are both built on.
- [Function Key](https://systemslibrarian.github.io/crypto-lab-function-key/) — Advanced. Encrypt a vector, issue a key that releases a weighted sum and what that answer logically implies, then see how multiple keys can reveal the whole vector and the master secret.
- [Locks and Keys](https://systemslibrarian.github.io/crypto-lab-locks-and-keys/) — Beginner. Generate a public key and a separate, mathematically related private key. Encrypt and open a note with RSA-OAEP, then sign and verify with RSA-PSS. Try the wrong key and a changed message. No maths needed.
- [Vector Gate](https://systemslibrarian.github.io/crypto-lab-vector-gate/) — Intermediate. Omit Ed25519’s scalar-range check to accept altered signatures for an already signed message while five named RFC vectors still pass; restore the check and examine what that evidence proves.
- [Signature Gate](https://systemslibrarian.github.io/crypto-lab-confirmer-signatures/) — Advanced. Challenge real BLS12-381 confirmation proofs, then compare a one-message designated-verifier proof that either the branch witness or its verifier can make with a public equation check. The lesson remains a research preview, not a security proof of the complete confirmer scheme.
- [Lattice IBE](https://systemslibrarian.github.io/crypto-lab-lattice-ibe/) — Advanced. Map identity bytes to a lattice syndrome, sample a trapdoor preimage, and run GPV dual-LWE bit encryption—then break the deliberately tiny profile with a public bounded search.
- [Anamorphic Channel](https://systemslibrarian.github.io/crypto-lab-anamorphic/) — Advanced. Run one two-point Ristretto ElGamal ciphertext through a surrendered ordinary key and a separate PRF double key, then expose counter reuse, wrong-key and wrong-counter failures, and exactly what the construction does not prove.

### Key Exchange & Protocols (34)

Diffie–Hellman, X3DH, Noise, MLS, TLS, Kerberos, PKI, OPAQUE, WebAuthn and key management.

- [Key Lifecycle](https://systemslibrarian.github.io/crypto-lab-key-lifecycle/) — Intermediate. Follow ten key-management decisions, then rotate real AES-GCM keys and test why a copied old key still decrypts an attacker’s archived ciphertext.
- [Ratchet Wire](https://systemslibrarian.github.io/crypto-lab-ratchet-wire/) — Intermediate. Compare classical X3DH and real ML-KEM-1024 hybrid setup, then exchange messages through the Double Ratchet. Explains the continuing post-quantum ratchet used by current Signal.
- [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/) — Advanced. Combine real X25519 and ML-KEM-768 in a custom teaching handshake, then step through an encrypted chat. Compare its key combiner with the standardized TLS 1.3 hybrid group; this demo is not wire-compatible with TLS.
- [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/) — Intermediate. Explore classical X3DH with real X25519, three required DH terms, an optional fourth one-time prekey term, and HKDF. Replace a whole signed bundle to see why Bob’s identity key must be authenticated independently.
- [Noise Pipe](https://systemslibrarian.github.io/crypto-lab-noise-pipe/) — Intermediate. NN, XX, IK, and IKpsk2 handshake patterns with real X25519 arithmetic, live transport encryption, and a WireGuard deep dive.
- [IPsec / IKE](https://systemslibrarian.github.io/crypto-lab-ipsec-ike/) — Advanced. Apply an ordered SPD, run a four-message PSK IKEv2 exchange, derive two simplex Child SAs, then protect real IPv4 bytes with ESP AES-GCM while exercising mode negotiation, replay handling, deletion, and rekey.
- [PKI Chain](https://systemslibrarian.github.io/crypto-lab-pki-chain/) — Advanced. Model certificate-chain trust, CA compromise, signed revocation evidence and stale OCSP responses under fail-open versus strict policy. Check Certificate Transparency proofs and compare reference ML-DSA sizes.
- [OPAQUE Gate](https://systemslibrarian.github.io/crypto-lab-opaque-gate/) — Advanced. RFC 9807 OPAQUE aPAKE with live OPRF blind/evaluate/unblind flow, credential-envelope handling, 3DH mutual authentication, and server-breach simulation showing the password never reaches the server.
- [Envelope KMS](https://systemslibrarian.github.io/crypto-lab-envelope-kms/) — Beginner. Explore RFC 3394/5649 AES key wrap, DEK/KEK rotation, AES-GCM context binding, and caller authorization before unwrap. Search a bounded key-handle model for disclosure witnesses, then replay found traces with real AES-KW and verify recovered material with AES-GCM. Compare static and key-evolving HMAC audit logs under logger compromise, suffix forgery, truncation, checkpoints, and external freshness evidence.
- [Kerberos v5](https://systemslibrarian.github.io/crypto-lab-kerberos/) — Intermediate. RFC 4120 Kerberos v5 — Needham-Schroeder origins, Lowe attack, full AS/TGS/AP exchange flow, AES-256-CTS-HMAC-SHA1-96 ticket encryption, and clock-skew replay defense.
- [MLS Group](https://systemslibrarian.github.io/crypto-lab-mls-group/) — Advanced. An RFC 9420-inspired teaching subset for TreeKEM, epoch keys, member changes, and group messages, plus a conceptual comparison of proposed PQ MLS suites. The live flow remains classical and omits signatures, authenticated framing, and confirmation tags; it does not provide full MLS security guarantees.
- [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/) — Advanced. Walk from Diffie-Hellman to hybrid post-quantum exchange, then test a short-code pairing relay to see why commitment order and identity checks matter.
- [Web of Trust](https://systemslibrarian.github.io/crypto-lab-web-of-trust/) — Intermediate. Verify real certifications, set local owner trust, and deliver a signed revocation separately to two public observers. Reject a forged record and compare stale and updated verdicts.
- [WebAuthn](https://systemslibrarian.github.io/crypto-lab-webauthn/) — Beginner. Passwordless authentication via FIDO2 / WebAuthn — assertion verification, origin binding, signature counters, and the journey from passwords to passkeys.
- [SSH Handshake](https://systemslibrarian.github.io/crypto-lab-ssh-handshake/) — Intermediate. SSH transport-layer handshake and TOFU host-key pinning — ephemeral X25519 / ECDH, Ed25519 signatures over the exchange hash, and known_hosts change detection across StrictHostKeyChecking modes.
- [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/) — Intermediate. Interactive Diffie-Hellman key exchange, then a live man-in-the-middle attack on the unauthenticated channel that shows why raw DH needs authentication. Real modular arithmetic. No backend.
- [PAKE Gate](https://systemslibrarian.github.io/crypto-lab-pake-gate/) — Advanced. Compare four runnable classical PAKEs, server-storage tradeoffs, and the Dragonblood timing lesson. A sourced conceptual table contrasts three post-quantum PAKE research approaches; none is implemented here.
- [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/) — Intermediate. Step through real X25519, Ed25519, HKDF, and AES-GCM operations in a TLS teaching model. Compare certificate names, SNI, ALPN, and handler selection in a separate service-routing exercise.
- [Chain of Trust](https://systemslibrarian.github.io/crypto-lab-chain-of-trust/) — Beginner. X.509 path building vs RFC 5280 validation on a real cross-signed ECDSA hierarchy — build chains yourself, watch a naive builder fail a valid leaf, and see valid signatures rejected.
- [HPKE Envelope](https://systemslibrarian.github.io/crypto-lab-hpke-envelope/) — Intermediate. RFC 9180 with every stage exposed, plus an executable Auth recipient-key KCI forgery beside a bounded identity- and context-bound Base-HPKE + Ed25519 Sign-then-Encrypt comparison with explicit evidence limits.
- [Blind Hello](https://systemslibrarian.github.io/crypto-lab-blind-hello/) — Beginner. TLS 1.3 encrypts everything except the hostname it announces first — seal the ClientHello with real HPKE and see exactly what ECH hides, what it can't, and why it needs encrypted DNS.
- [Key Mirror](https://systemslibrarian.github.io/crypto-lab-key-mirror/) — Intermediate. A key directory that lies to one user and tells the truth to another — then the append-only Merkle log, consistency proofs, and gossip that make the lie detectable.
- [SPAKE Gate](https://systemslibrarian.github.io/crypto-lab-spake-gate/) — Advanced. Compare honest SPAKE2 and SPAKE2+ exchanges on the same password. Each profile derives its own session key, and the two protocols give the server different registration records.
- [DNSSEC Chain](https://systemslibrarian.github.io/crypto-lab-dnssec-chain/) — Beginner. The PKI that has to sign statements about names which do not exist. Validate a real captured chain from the IANA anchor, then walk an NSEC3 zone the denial proofs gave away.
- [Attestation Gate](https://systemslibrarian.github.io/crypto-lab-attestation-gate/) — Advanced. Build and appraise measured-boot quotes, replace the stable key name with computed DAA membership, then execute PCR-bound sealing, authorized recovery, tamper refusal, fixedTPM seed compromise, and post-release exposure.
- [Distance Bounding](https://systemslibrarian.github.io/crypto-lab-distance-bounding/) — Advanced. Run the verifier-nonce Hancke–Kuhn rapid-bit protocol with exact timing and probability arithmetic, then contrast ordinary relays, mafia pre-asking, distance fraud, channel noise, and broken assumptions.
- [PQXDH Wire](https://systemslibrarian.github.io/crypto-lab-pqxdh-wire/) — Advanced. One ML-KEM secret added to the X3DH transcript is what survives a future curve break. The prekey signature and the ratchet after it are untouched, so Bob can still be impersonated with every check green.
- [Ghost Commit](https://systemslibrarian.github.io/crypto-lab-ghost-commit/) — Beginner. Commit a sample API key and delete it two commits later. Compare a scan of the current files with one that follows the parent commits. Then revoke the sample key and see what changes.
- [HTTPS Padlock](https://systemslibrarian.github.io/crypto-lab-https-padlock/) — Beginner. Takes apart a certificate a real site presented, lets you break each of its four checks in turn, then shows a flawless certificate for a lookalike domain that passes every one. Reads captured certificates; it never connects to a site.
- [Agreeing in Public](https://systemslibrarian.github.io/crypto-lab-agreeing-in-public/) — Beginner. The paint-mixing picture, then one real X25519 exchange with both sides&rsquo; secrets compared byte for byte &mdash; and a stranger who answers in Bob&rsquo;s place while every check on the page still passes. No modulus, no exponent.
- [AKE Ladder](https://systemslibrarian.github.io/crypto-lab-ake-ladder/) — Advanced. Walk Boneh-Shoup's authenticated key exchange: remove one protection at a time and watch a scripted attack land on real transcripts, then compare both parties' actual session-key fingerprints.
- [Passport Key](https://systemslibrarian.github.io/crypto-lab-passport-key/) — Intermediate. Browser-based e-passport Basic Access Control — the chip&rsquo;s keys derived from the printed machine-readable zone exactly as ICAO Doc 9303 specifies, with SHA-1, two-key Triple-DES and the retail MAC hand-rolled, and one recorded session opened by an offline search.
- [QUIC Packet](https://systemslibrarian.github.io/crypto-lab-quic-packet/) — Intermediate. Browser-based rebuild of RFC 9001&rsquo;s four worked packets byte for byte — Initial keys from a published salt and the connection ID on the wire, AES-128-GCM beside ChaCha20-Poly1305, header protection applied and stripped, and integrity without secrecy made plain.
- [Consensus Arena](https://systemslibrarian.github.io/crypto-lab-consensus-arena/) — Intermediate. Mine a low-difficulty block, compare simulated double-spend races with their predicted probabilities, and count how many honest nodes two Byzantine quorums must share.

### Privacy & Advanced (43)

Zero-knowledge proofs, homomorphic encryption, multiparty computation, PIR, ORAM and threshold schemes.

- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/) — Advanced. Eight exhibits from Ali Baba cave to exact interactive proofs: real Schnorr/Okamoto/GQ arithmetic, SHA-256 commitments, replayable transcripts, and an executable sum-check with a bounded two-layer GKR walk. Exhibit 08 is interactive verifiable computation, not zero knowledge or a SNARK.
- [STARK Tower](https://systemslibrarian.github.io/crypto-lab-stark-tower/) — Advanced. Run a toy STARK prover and verifier over a fixed field, then use a separate ledger to distinguish exact FRI arithmetic, conditional query terms, heuristics, empirical outcomes, and still-missing end-to-end soundness terms.
- [SNARK Arena](https://systemslibrarian.github.io/crypto-lab-snark-arena/) — Advanced. Generate and verify real BN254 Groth16 proofs, then compare a deliberately weak XOR relation with an in-circuit bit-constrained repair that rejects the same non-binary assignment. Separate toy-field panels demonstrate powers of tau and an accepted KZG opening forged with retained toxic waste; PLONK remains comparison-only.
- [Blind Oracle](https://systemslibrarian.github.io/crypto-lab-blind-oracle/) — Advanced. A server adds encrypted values with TFHE-rs while the decryption key stays in your browser. See why a client must keep decryption-error feedback private.
- [CKKS Lab](https://systemslibrarian.github.io/crypto-lab-ckks-lab/) — Advanced. Run bounded CKKS teaching operations for approximate arithmetic, inference, and rescaling; compare FHE schemes and explore a conceptual client-feedback privacy boundary.
- [FHE Arena](https://systemslibrarian.github.io/crypto-lab-fhe-arena/) — Advanced. Explore toy BFV integer homomorphic encryption with addition, multiplication, a noise-budget visualizer, relinearization, and polynomial-coefficient packing. BGV and production SIMD batching are discussed, not implemented.
- [Patron Shield](https://systemslibrarian.github.io/crypto-lab-patron-shield/) — Advanced. Information-theoretic private information retrieval applied to catalog privacy. A direct bridge from library ethics to concrete mathematical guarantees.
- [VSS Gate](https://systemslibrarian.github.io/crypto-lab-vss-gate/) — Advanced. Feldman VSS and Pedersen VSS — verifiable secret sharing with live cheating dealer detection, commitment verification, and the layer beneath FROST and threshold wallets.
- [DKG Gate](https://systemslibrarian.github.io/crypto-lab-dkg-gate/) — Advanced. Pedersen/GJKR dealerless key generation — n parties Feldman-deal to each other, public complaints disqualify cheating dealers, and the sharings sum into one t-of-n key nobody ever held. Includes the rushing-adversary bias attack and its fix.
- [Garbled Gate](https://systemslibrarian.github.io/crypto-lab-garbled-gate/) — Advanced. Yao’s Garbled Circuits — gate-by-gate garbling, oblivious transfer for input wires, and the Millionaire’s Problem solved end-to-end. The foundational two-party MPC protocol.
- [Silent Tally](https://systemslibrarian.github.io/crypto-lab-silent-tally/) — Advanced. Five hospitals compute a combined enrollment total without revealing any individual counts, demonstrating additive-homomorphic MPC in the browser.
- [FROST Threshold](https://systemslibrarian.github.io/crypto-lab-frost-threshold/) — Advanced. A browser-based FROST (RFC 9591) walkthrough where any qualified signer subset can produce one standard Ed25519 signature without key reassembly.
- [OT Gate](https://systemslibrarian.github.io/crypto-lab-ot-gate/) — Advanced. Explore 1-of-2 private choice with real Edwards25519 arithmetic and AES-GCM, then connect it to all-or-nothing disclosure. A teaching version of Chou–Orlandi with explicit KDF and validation limits.
- [Oblivious Shelf](https://systemslibrarian.github.io/crypto-lab-oblivious-shelf/) — Advanced. Retrieve one catalog bit with two-server XOR PIR, then run a bounded 2-out-of-5 GF(8) robustness lesson with missing, dishonest, stale, colluding and exceeded-bound cases.
- [GG20 Wallet](https://systemslibrarian.github.io/crypto-lab-gg20-wallet/) — Advanced. GG20 threshold ECDSA — Paillier encryption, distributed key generation, and joint signing without any party holding the full private key. The protocol behind Fireblocks and Coinbase MPC.
- [Threshold Decrypt](https://systemslibrarian.github.io/crypto-lab-threshold-decrypt/) — Advanced. ElGamal over P-256 — distributed key generation, verifiable partial decryptions with NIZK proofs, and t-of-n combination without any party holding the full private key.
- [ORAM Vault](https://systemslibrarian.github.io/crypto-lab-oram-vault/) — Advanced. Compare executable Path and bounded hierarchical ORAM, then test three distrustful clients with distinct rights, signed updates, rollback limits, state divergence, and the access-pattern failure under client–server collusion.
- [Paillier Gate](https://systemslibrarian.github.io/crypto-lab-paillier-gate/) — Advanced. Paillier's additive homomorphic cryptosystem with encrypt/decrypt, tallying without decryption, and direct links to voting systems and GG20 threshold ECDSA.
- [PSI Gate](https://systemslibrarian.github.io/crypto-lab-psi-gate/) — Advanced. Classic DH-PSI over ristretto255 with RFC 9380 hash-to-curve, showing how two parties learn their overlap (and each other's set size) and nothing more.
- [Bulletproofs](https://systemslibrarian.github.io/crypto-lab-bulletproofs/) — Advanced. ZK range proofs using Bulletproofs on ristretto255 — 64-bit Pedersen commitments, aggregate proofs over multiple ranges, the inner-product argument, and a tamper-rejection demo.
- [ZK Arena](https://systemslibrarian.github.io/crypto-lab-zk-arena/) — Advanced. A side-by-side comparison playground for zk-SNARK and zk-STARK proof systems — setup phases, proving overhead, verification cost, and the tradeoff space between Groth16, PLONK, and STARKs.
- [Shamir vs FROST](https://systemslibrarian.github.io/crypto-lab-shamir-vs-frost/) — Advanced. Explore GF(256) secret sharing and FROST threshold signatures. A trusted dealer creates the group key at setup. A quorum later signs with Ed25519 without reconstructing the group key.
- [Blind Relay](https://systemslibrarian.github.io/crypto-lab-blind-relay/) — Advanced. Oblivious HTTP splits knowledge between a relay that sees your address and a gateway that sees your request — flip the collusion toggle and watch the guarantee evaporate.
- [Reshare Circle](https://systemslibrarian.github.io/crypto-lab-reshare-circle/) — Advanced. Refresh shares without reconstructing the secret or changing its public key. A retained quorum from any one old epoch can still reconstruct that same secret.
- [Credential Veil](https://systemslibrarian.github.io/crypto-lab-credential-veil/) — Advanced. BBS selective disclosure over BLS12-381, checked against draft-14 vectors. Reveal chosen fields, compare presentation linkability, and explore a 15-bit birth-date range proof for the age-18 threshold.
- [SPDZ Forge](https://systemslibrarian.github.io/crypto-lab-spdz-forge/) — Advanced. Run authenticated sharing, Beaver multiplication, and tamper checks. Explore a bounded Off-Key selective-failure fixture and a separate synthetic Z₁₇ trace showing why a delayed check can expose a dependent hash before abort.
- [Traitor Trace](https://systemslibrarian.github.io/crypto-lab-traitor-trace/) — Advanced. Compare two covers on a 16-leaf tree using AES-256-GCM. Revoke a subscriber without replacing the remaining keys, then see when a simulated trace can implicate a credential.
- [Icy DVRF](https://systemslibrarian.github.io/crypto-lab-icy-dvrf/) — Advanced. A t-of-n distributed VRF: partial evaluations proven with Chaum-Pedersen DLEQ under one shared challenge, aggregating to a constant-size 128-byte proof whether three parties contribute or three hundred.
- [MuSig Gate](https://systemslibrarian.github.io/crypto-lab-musig-gate/) — Intermediate. n signers aggregate their public keys into one key and their nonces into one nonce, yielding a single Schnorr signature indistinguishable from a lone signer's — plus three live forgeries BIP-327 defeats.
- [Card Trick](https://systemslibrarian.github.io/crypto-lab-card-trick/) — Advanced. Compute the AND of two private bits with five cards. A secret, uniform cut reveals only the answer under honest play. Change the cut probabilities to measure how much extra information the revealed row provides.
- [DP Noise](https://systemslibrarian.github.io/crypto-lab-dp-noise/) — Advanced. Real payroll differential privacy keeps distinguishing advantage bounded; an expert card computes distinct ℓ-diversity, ordered t-closeness, utility loss, and linked-release disclosure, while geo-indistinguishability computes its ε-times-distance privacy bound.
- [Search Vault](https://systemslibrarian.github.io/crypto-lab-search-vault/) — Intermediate. Exact, fuzzy, Boolean, public-key and multi-user encrypted search — execute real pairings and Paillier split trust, then expose similarity, query-pattern, result-integrity and collusion boundaries.
- [Shelf Oracle](https://systemslibrarian.github.io/crypto-lab-shelf-oracle/) — Advanced. Compare direct and compressed full-scan BFV with a separate bounded Piano-style stateful route: client setup streams the database, retains private hints, and reduces online work to eight record probes while exposing refresh, loss and update costs.
- [Polynomial Forge](https://systemslibrarian.github.io/crypto-lab-polynomial-forge/) — Advanced. Commit with KZG, IPA and FRI; explore missing degree checks and toxic setup. Construct two false KZG openings that pass a premature batch challenge, then bind the proofs into the transcript.
- [Sphinx Mix](https://systemslibrarian.github.io/crypto-lab-sphinx-mix/) — Advanced. Peel a real Sphinx packet across three mixes — per-hop blinding, a header that never changes length. Then trace one sender end to end on a quiet network with every cryptographic check green.
- [Privacy Pass](https://systemslibrarian.github.io/crypto-lab-privacy-pass/) — Advanced. With a shared issuer key, blinding prevents a direct match between the request point and the redeemed token input. Remove the blind and those points match. The wire format stays the same.
- [Order Leak](https://systemslibrarian.github.io/crypto-lab-order-leak/) — Intermediate. A column you can still sort or match on has already published the shape of its answers. Equality, order and a public distribution hand back the plaintext cell by cell — the key is never touched.
- [Proof Tally](https://systemslibrarian.github.io/crypto-lab-proof-tally/) — Advanced. Prio3 lets two aggregators reject a malformed report without reading it. Separate lessons compare exact-total differencing with one bounded participant-noised release, then compute exact observable transcripts for selective aborts, conditioned publication, capped retries, and an independent-abort control.
- [Dedup Vault](https://systemslibrarian.github.io/crypto-lab-dedup-vault/) — Advanced. Compare fresh-key, local message-locked and server-aided encryption for equal files; measure deduplication and dictionary pressure, then separate possession, authorization, deletion, revocation and rotation.
- [DC-net](https://systemslibrarian.github.io/crypto-lab-dc-net/) — Intermediate. Cancel five participants’ pairwise XOR masks to reveal one anonymous public message, compare observer and coalition views, then execute collisions, jamming, dropout, commitment, reuse and later-disclosure failures.
- [Hostile Paths](https://systemslibrarian.github.io/crypto-lab-hostile-paths/) — Advanced. Send one field symbol over independently modeled hostile paths: compare naive Shamir interpolation with Welch–Berlekamp correction, vary observation, modification and loss, and compute exact one-round and interactive topology boundaries.
- [Exposure Notification](https://systemslibrarian.github.io/crypto-lab-exposure-notification/) — Intermediate. Browser-based exposure notification as deployed in 2020 — the Apple/Google key schedule beside the DP-3T designs on real HKDF, HMAC-SHA-256 and AES, matching done on the phone, and the two things the cryptography cannot stop: a relayed identifier and a linkable day.
- [Verifiable Ballot](https://systemslibrarian.github.io/crypto-lab-verifiable-ballot/) — Advanced. Cast or audit an encrypted ballot, find its tracker on the public board, and verify the tally. Compare what each check tells a voter with what an independent observer can verify.

### Post-Quantum (39)

Post-quantum KEMs and signatures, hybrids, migration planning, and the quantum algorithms behind the threat.

- [Quantum Vault KpqC](https://systemslibrarian.github.io/crypto-lab-quantum-vault-kpqc/) — Advanced. Threshold short-secret encryption using secret sharing and Korean post-quantum cryptography, compiled to WASM for direct browser use.
- [KpqC Pair](https://systemslibrarian.github.io/crypto-lab-kpqc-pair/) — Advanced. Historical AIM2-based AIMer signing, with a reported public-key-only forgery vulnerability (ePrint 2026/2235, September 28, 2026), beside NTRU+ from the older NTRU line. Honest round trips do not establish signature security.
- [TC26 Pair](https://systemslibrarian.github.io/crypto-lab-tc26-pair/) — Advanced. Two TC26 post-quantum signature proposals side by side: code-based Shipovnik and stateless hash-based Hypericum, both built over Streebog.
- [BB84](https://systemslibrarian.github.io/crypto-lab-bb84/) — Advanced. A classical BB84 teaching simulation with basis sifting, QBER, and illustrative SHA-256 key derivation for AES-GCM. An optional reconciliation and Toeplitz extraction exercise shows public leakage and an assumed entropy budget; it does not prove finite-key QKD security.
- [Shor](https://systemslibrarian.github.io/crypto-lab-shor/) — Advanced. Modular period finding with QFT and continued fractions to recover integer factors, showing why RSA, ECC, and Diffie-Hellman must migrate to post-quantum alternatives.
- [Grover](https://systemslibrarian.github.io/crypto-lab-grover/) — Advanced. Amplitude amplification and oracle phase kickback for symmetric-key search, with live probability oscillation and concrete key-size impact (AES-128 to AES-256).
- [Dilithium Seal](https://systemslibrarian.github.io/crypto-lab-dilithium-seal/) — Advanced. CRYSTALS-Dilithium (ML-DSA) digital signatures in the browser. Generate lattice-based key pairs, sign documents, and verify — all post-quantum safe.
- [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/) — Advanced. CRYSTALS-Kyber (ML-KEM) key encapsulation in the browser. Encapsulate, decapsulate, and compare lattice-based key exchange against classical ECDH.
- [McEliece Gate](https://systemslibrarian.github.io/crypto-lab-mceliece-gate/) — Advanced. Run a toy binary Goppa code and Patterson decoder, then visualize Classic McEliece’s 261,120-byte public key using simulated bytes. McEliece began as public-key encryption in 1978; the later KEM was not selected when NIST chose HQC in 2025.
- [Frodo Vault](https://systemslibrarian.github.io/crypto-lab-frodo-vault/) — Advanced. Conservative post-quantum KEM using plain LWE with no ring structure. LWE from first principles, error distribution, and side-by-side comparison against ML-KEM.
- [BIKE Vault](https://systemslibrarian.github.io/crypto-lab-bike-vault/) — Advanced. Code-based post-quantum KEM using QC-MDPC codes, Black-Gray-Flip decoding, and side-by-side comparison against ML-KEM. NIST Round 4 candidate, not selected for standardization (NIST IR 8545, March 2025).
- [HQC Vault](https://systemslibrarian.github.io/crypto-lab-hqc-vault/) — Advanced. Explore an illustrative HQC-style KEM with quasi-cyclic arithmetic, Reed-Muller/Reed-Solomon decoding, and AES-GCM messaging. Compare published 2026 HQC sizes with BIKE and ML-KEM; the small browser model retains an older FO tag and is not current-spec HQC.
- [Falcon Seal](https://systemslibrarian.github.io/crypto-lab-falcon-seal/) — Advanced. Compact NTRU lattice signatures with Fast Fourier Sampling, side-by-side comparison against ML-DSA and SLH-DSA, and implementation security warnings.
- [Harvest Vault](https://systemslibrarian.github.io/crypto-lab-harvest-vault/) — Intermediate. Could a session recorded today still be sensitive when a quantum computer can decrypt it? Compare its shelf life with the time needed to migrate. A later upgrade protects future sessions while an existing recording keeps its original protection.
- [Isogeny Gate](https://systemslibrarian.github.io/crypto-lab-isogeny-gate/) — Advanced. Elliptic-curve isogenies with a toy CSIDH over GF(419), supersingular graph walks, the Castryck-Decru break of SIDH, and ongoing SQIsign research, with mathematical assumptions distinguished from implementation leakage.
- [MPCitH Sign](https://systemslibrarian.github.io/crypto-lab-mpcith-sign/) — Advanced. Post-quantum signatures from MPC-in-the-Head with additive secret sharing, SHA-256 commitments, Merkle proofs, Fiat-Shamir, and hidden-view challenges over a toy PERK-style witness.
- [Dilithium Reject](https://systemslibrarian.github.io/crypto-lab-dilithium-reject/) — Advanced. An ML-DSA rejection-sampling lab with live acceptance histograms, rejection-reason breakdowns, and the signing-time tradeoff that keeps lattice signatures secure.
- [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/) — Beginner. The planning half of harvest-now-decrypt-later: which assets in a fleet cross a CRQC, what each year of delay costs, and what a migration actually reaches when you execute one.
- [HAWK](https://systemslibrarian.github.io/crypto-lab-hawk/) — Advanced. A HAWK case study covering integer reference signing and verification, discrete Gaussian sampling, and the July 2026 withdrawal from NIST's additional-signatures process.
- [Hybrid Sign](https://systemslibrarian.github.io/crypto-lab-hybrid-sign/) — Advanced. Run Ed25519 + ML-DSA-65 with an older draft-16 combiner. RFC 10073 is now published; this demo does not claim RFC conformance.
- [NTRU Classic](https://systemslibrarian.github.io/crypto-lab-ntru-classic/) — Advanced. The original 1996 NTRU lattice cryptosystem with polynomial-ring arithmetic from scratch and the historical path from classic NTRU to modern post-quantum design.
- [PQ Rotation](https://systemslibrarian.github.io/crypto-lab-pq-rotation/) — Intermediate. Plan post-quantum migration with separate recorded-traffic confidentiality and signing risks. Test hybrid certificate verification, deadlines, canary rotation, and rollback.
- [PQ TLS Handshake](https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/) — Advanced. X25519MLKEM768 key exchange with teaching Hello records, TLS 1.3 handshake-secret derivation, and a classical X25519 size comparison.
- [Scloud+ Vault](https://systemslibrarian.github.io/crypto-lab-scloud-vault/) — Advanced. China's conservative LWE-based KEM with ternary secrets, BW32 lattice coding, and a faithful but simplified browser model of the ePrint 2024/1306 design.
- [Threshold ML-DSA](https://systemslibrarian.github.io/crypto-lab-threshold-mldsa/) — Advanced. A two-party demo of distributed post-quantum signing that produces real FIPS 204 ML-DSA signatures; key-non-reconstruction is illustrated, not enforced.
- [PQ Families](https://systemslibrarian.github.io/crypto-lab-pq-families/) — Advanced. Compare five post-quantum problem families, their assumptions, representative sizes, and scheme-level status. HQC is selected but not yet standardized; Rainbow and SIKE were broken, while other multivariate and isogeny schemes remain research.
- [E91](https://systemslibrarian.github.io/crypto-lab-e91/) — Advanced. Simulate E91, estimate a CHSH Bell statistic, and test how biased coincidence selection can mislead a Bell check. The model does not prove finite-key or device-independent security.
- [Hybrid Guide](https://systemslibrarian.github.io/crypto-lab-hybrid-guide/) — Intermediate. Explore simulated hybrid component compromise, then run a real X25519 public-input collision and compare secret-only with context-bound key derivation. ML-KEM remains a model.
- [Multivariate UOV](https://systemslibrarian.github.io/crypto-lab-multivariate/) — Advanced. A real Unbalanced Oil-and-Vinegar scheme over GF(256) signs and verifies in the browser, showing how fixing the vinegar variables turns the MQ trapdoor into a linear solve — plus the 2022 Beullens attack that broke Rainbow.
- [MAYO Seal](https://systemslibrarian.github.io/crypto-lab-mayo-seal/) — Advanced. Runs real MAYO keygen, signing, and verification over GF(16), stepping through the moment an oil space too small to invert becomes solvable once k copies of the map are whipped together.
- [Hybrid PQC](https://systemslibrarian.github.io/crypto-lab-hybrid-pqc/) — Advanced. Compare classical, post-quantum, and hybrid key exchange and signatures. Break one component to test session-key recovery and new-message forgery; same-message strong unforgeability is a separate limitation. Real X25519, ML-KEM-768, Ed25519, ML-DSA-65. No backend.
- [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/) — Advanced. Real ML-KEM-768 decapsulation never fails loudly — flip a ciphertext bit and watch a caller that drops the return code or skips key confirmation turn implicit rejection into an oracle.
- [Isogeny Atlas](https://systemslibrarian.github.io/crypto-lab-isogeny-atlas/) — Advanced. A real supersingular isogeny graph over GF(431²), computed live from the modular polynomials, with the seven open problems of isogeny crypto drawn as paths, cycles, and endomorphisms.
- [Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/) — Advanced. The lattice picture underneath ML-KEM and ML-DSA: drag basis vectors through SVP and CVP, step Gauss and LLL, then run toy Kyber and Dilithium end to end.
- [Simon's Period](https://systemslibrarian.github.io/crypto-lab-simon-period/) — Advanced. Exact statevector Simon's algorithm recovering a hidden XOR period in O(n) queries, then using it to predict an Even-Mansour ciphertext and forge a CBC-MAC tag.
- [Point Ledger](https://systemslibrarian.github.io/crypto-lab-point-ledger/) — Advanced. Quantum resource estimates for secp256k1, a classical multiplication dialog, and where fuzz-test evidence stops supporting a Fiat-Shamir soundness claim.
- [PQ Chooser](https://systemslibrarian.github.io/crypto-lab-pq-chooser/) — Advanced. Set constraints for a shortlist from schemes the browser can execute and measure; displayed sizes come from actual runs. A separate HQC note explains why the NIST-selected code-based KEM is outside that measured shortlist.
- [What Is PQC](https://systemslibrarian.github.io/crypto-lab-what-is-pqc/) — Beginner. Runs a real ML-KEM-768 exchange beside a real X25519 one and measures their key-agreement messages: 2,272 bytes for ML-KEM-768 and 64 for X25519. The two exchanges rely on different hard problems.
- [Rank Metric](https://systemslibrarian.github.io/crypto-lab-rank-metric/) — Advanced. Expand GF(16)⁴ vectors into binary matrices, compare Hamming and rank weight, exhaust a [4,2,3] Gabidulin code, then run radius-one correction, refusal, miscorrection, and every rank-two error.

### Cryptanalysis (59)

Attacks: side channels, padding and timing oracles, fault injection and protocol composition flaws.

- [Compression Leak](https://systemslibrarian.github.io/crypto-lab-compression-leak/) — Intermediate. Compress a secret beside an attacker-controlled guess, then encrypt with AES-GCM. Measure real ciphertext lengths and test why separating compression contexts changes the leak.
- [Corrupted Oracle](https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/) — Advanced. Compare four sample statistics across HMAC-DRBG, a ChaCha20-based generator and a simplified Dual_EC model. A predictable sample can pass all four tests, and a random sample can fail one.
- [Misty Lens](https://systemslibrarian.github.io/crypto-lab-misty-lens/) — Advanced. Run MISTY1 and KASUMI side by side, map the design changes between them, and execute the seven-round related-key sandwich distinguisher in the page.
- [Export Grade](https://systemslibrarian.github.io/crypto-lab-export-grade/) — Intermediate. Run real TETRA TEA1, trace its 80-bit key into a 32-bit working register, recover that register in a browser-sized window, then extrapolate the rate your own browser measured out to 2^80 and 2^128 and set it beside the published attacks on full-round AES.
- [Model Breach](https://systemslibrarian.github.io/crypto-lab-model-breach/) — Intermediate. A HiAE threat-model case study showing candidate enumeration, MITM state recovery, and guess-and-determine attacks when assumptions drift from deployment reality.
- [Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/) — Advanced. Compare public differential estimates with instructor-only trails on a toy SPN, track distinct pairs, and recover a last-round subkey. Then verify equivalent FEAL-4 round keys against fresh blocks without recovering its master key.
- [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/) — Beginner. Strip X25519MLKEM768 from a TLS 1.3 ClientHello and watch two PQ-capable endpoints agree on classical X25519 — then turn on the Finished MAC and watch transcript binding abort the same strip.
- [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/) — Intermediate. Full Vaudenay 2002 chosen-ciphertext attack with real AES-CBC, byte-by-byte plaintext recovery, and coverage of ASP.NET, Lucky Thirteen, and POODLE.
- [Timing Oracle](https://systemslibrarian.github.io/crypto-lab-timing-oracle/) — Advanced. String comparison leakage, HMAC verification timing, RSA private key bit leakage, and cache-timing attacks with real performance.now() measurements.
- [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/) — Intermediate. AES-GCM vs AES-GCM-SIV comparison — live nonce reuse attack showing keystream XOR recovery and GHASH key extraction, synthetic IV construction, and misuse-resistance comparison. RFC 8452.
- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/) — Intermediate. MAC-then-Encrypt vs Encrypt-then-MAC, padding oracle attack, CRIME, and the composition failures that drove TLS 1.3. Safe primitives composed unsafely break everything.
- [Lattice Fault](https://systemslibrarian.github.io/crypto-lab-lattice-fault/) — Advanced. Simulated implementation attacks on lattice PQC: NTT power leakage, rejection-sampling fault bypass, KyberSlash timing, and a loop-abort fault that recovers one secret polynomial in a signing model. Selected arithmetic is real; the exhibits do not implement complete ML-KEM or ML-DSA.
- [LLL Break](https://systemslibrarian.github.io/crypto-lab-lll-break/) — Advanced. Step through LLL and toy BKZ/LWE reduction, then build, decrypt, and attack a toy Merkle–Hellman knapsack with the original Lagarias–Odlyzko Algorithm SV lattice.
- [HQC Timing Break](https://systemslibrarian.github.io/crypto-lab-hqc-timing-break/) — Advanced. A cache-channel simulation inspired by HQC decryption-oracle attacks, using a repetition-code stand-in to compare majority and reliability-weighted bit recovery. No full HQC decoder or target-hardware timing measurements.
- [KyberSlash](https://systemslibrarian.github.io/crypto-lab-kyberslash/) — Advanced. A KyberSlash timing-attack lab for ML-KEM, covering secret-dependent division, vulnerable compression paths, the Barrett-reduction fix, and live attack simulation.
- [Nonce Lattice](https://systemslibrarian.github.io/crypto-lab-nonce-lattice/) — Advanced. ECDSA nonce leakage on secp256k1 and P-256. The classroom presets supply exact nonce bits and contrast that model with nonce reuse and deterministic signing.
- [Ciphertext Mirror](https://systemslibrarian.github.io/crypto-lab-ciphertext-mirror/) — Advanced. An ML-KEM side-channel walkthrough — manipulating ciphertexts through the Fujisaki-Okamoto transform, LDPC decoder behavior, and NTT blinding countermeasures.
- [HQC Timing](https://systemslibrarian.github.io/crypto-lab-hqc-timing/) — Advanced. A synthetic model inspired by weight-dependent timing in HQC's historical BCH decoder. Compare timing distributions with and without the weight-dependent term.
- [JWT Forge](https://systemslibrarian.github.io/crypto-lab-jwt-forge/) — Beginner. Compare vulnerable and hardened demo verifiers for JWT signatures and time claims. The lesson leaves issuer, audience, token type, replay, and permissions to application policy.
- [LWE Hints](https://systemslibrarian.github.io/crypto-lab-lwe-hints/) — Advanced. Counts how many leakage hints collapse an LWE lattice problem on sparse ternary secrets, then recovers a toy secret from real hints and tests the Gaussian assumption against sampled data. ePrint 2026/1081.
- [Syndrome Drain](https://systemslibrarian.github.io/crypto-lab-syndrome-drain/) — Advanced. How code-based KEMs erode below NIST Level 1 when one public key derives many session keys — run a toy decode-one-of-many search and watch the measured work fall as √D, then compute when to rotate keys.
- [Broken Trust](https://systemslibrarian.github.io/crypto-lab-broken-trust/) — Advanced. Leak one bit of ML-DSA's per-signature masking randomness and the secret subkey becomes the bottom of a hill you can roll down — no lattice reduction. Watch a toy version descend beside real-scale numbers from ePrint 2026/472.
- [Timing Side-Channel](https://systemslibrarian.github.io/crypto-lab-timing-sidechannel/) — Advanced. Recover a hidden secret one byte at a time from an early-exit comparison, then watch a constant-time compare flatten the leak. Real performance.now() measurements. No backend.
- [Time Trust](https://systemslibrarian.github.io/crypto-lab-time-trust/) — Beginner. Move the simulated clock to see certificate and JWT expiry displays and the TOTP window update. New submissions use the current clock, and prior deliveries keep the clock used for their verdict.
- [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/) — Intermediate. Compare nonce reuse in AES-CTR, AES-GCM and ChaCha20-Poly1305 with a separate AES-CBC predictable-IV chosen-plaintext exercise. Observe keystream reuse and authenticated-mode forgery under each stated condition.
- [Entropy Collapse](https://systemslibrarian.github.io/crypto-lab-entropy-collapse/) — Intermediate. Restore two copies of a VM snapshot and watch an honest, standards-conformant HMAC_DRBG emit identical session keys from both — the seed, not the generator, is the whole game.
- [Salamander](https://systemslibrarian.github.io/crypto-lab-salamander/) — Advanced. Build one AES-GCM ciphertext that decrypts to two different valid plaintexts under two different keys — both tags verify, because AEAD never promised they couldn't.
- [Frozen Heart](https://systemslibrarian.github.io/crypto-lab-frozen-heart/) — Advanced. Forge a Schnorr zero-knowledge proof the real verifier accepts — because the Fiat-Shamir challenge hash left one transcript field out of its input.
- [Power Trace](https://systemslibrarian.github.io/crypto-lab-power-trace/) — Advanced. Recover an AES-128 key byte from simulated power traces. Correlation and differential power analysis use real statistics on modeled leakage; the JavaScript AES is not constant-time. An idealized AES table cache-line observation leaves 16 candidates without measuring browser hardware leakage.
- [Protocol Checker](https://systemslibrarian.github.io/crypto-lab-protocol-checker/) — Advanced. Check a secrecy goal in a finite symbolic model and compare the Needham–Schroeder presets before and after Lowe’s repair. The search may find a witness, exhaust the model, or stop inconclusively at the state cap.
- [Syndrome Hints](https://systemslibrarian.github.io/crypto-lab-syndrome-hints/) — Advanced. Run Prange and Stern information-set decoding on toy syndrome instances, add leaked hints, and watch the modeled work factor fall. The cited McEliece and HQC weights have different roles and do not yield a real-scheme security ranking here.
- [Encrochat](https://systemslibrarian.github.io/crypto-lab-encrochat/) — Advanced. A real Double Ratchet exchange with a genuinely opaque wire, then a modelled endpoint implant reads the plaintext anyway. The cryptography held; it did not matter.
- [Ablation Wire](https://systemslibrarian.github.io/crypto-lab-ablation-wire/) — Intermediate. The 1942 Navajo code-talker stack rebuilt on modern primitives, with every layer independently switchable — turn one off and discover which was actually load-bearing.
- [Matsui Line](https://systemslibrarian.github.io/crypto-lab-matsui-line/) — Advanced. Run linear and differential–linear attacks on a toy SPN: compare trails with key-dependent hulls, join a chosen-difference prefix to a parity suffix, rank a last-round whitening byte, and test a cancelling control.
- [Context Ward](https://systemslibrarian.github.io/crypto-lab-context-ward/) — Intermediate. Seals an agent's context window into a SHA-256 hash chain with role-separated HMAC seals and Ed25519 tool attestations, then shows injected content passing every check while the agent is compromised anyway.
- [Masked Core](https://systemslibrarian.github.io/crypto-lab-masked-core/) — Advanced. Compare a finite first-order trial with Boolean masking and a separate second-order leakage model. The measured ranks apply to the simulated leakage, seed, and trace budget.
- [GGH Trapdoor](https://systemslibrarian.github.io/crypto-lab-ggh-trapdoor/) — Advanced. The same lattice has two bases. Rounding with the private basis reliably recovers the message in this experiment. The skewed public basis can also succeed for some errors. Then two attacks read the secret off the shape of GGH's own randomness.
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/) — Intermediate. Seven classical factoring methods run on the same integer. Some benefit from special prime choices. A successful split on a small example can also occur with independently chosen primes.
- [Glass Box](https://systemslibrarian.github.io/crypto-lab-glass-box/) — Advanced. Chow-style white-box AES-128 built from your key as 2,032 encoded lookup tables, then attacked twice: differential computation analysis pulls the key from execution traces, and BGE step A1 strips the table encodings.
- [Return Path](https://systemslibrarian.github.io/crypto-lab-return-path/) — Advanced. Impossible differentials and the boomerang attack on the same toy SPN as Biham Lens, with DDT and BCT tables computed live, an adaptive chosen-ciphertext oracle, and a one-way-impossible crossing every round trip closes.
- [SAT Break](https://systemslibrarian.github.io/crypto-lab-sat-break/) — Advanced. Encode a toy cipher as Boolean clauses, recover consistent keys with a real SAT solver, and test how observations, withheld pairs, and equivalent keys limit the claim.
- [WEP Crack](https://systemslibrarian.github.io/crypto-lab-wep-crack/) — Intermediate. Run real RC4 inside WEP protected bodies, observe IV reuse, forge a message by repairing its CRC-32, and attempt bounded PTW key recovery using only traffic generated in the browser.
- [LFSR Forge](https://systemslibrarian.github.io/crypto-lab-lfsr-forge/) — Intermediate. Fit and verify LFSR recurrences, recover tiny Geffe states, inspect real Trivium clocking, audit editable Boolean combiners, execute toy-oracle cube sums that recover affine superpolys, and trace reverse-engineered historical A5/1 majority clocking with a bounded leaked-state completion.
- [RSA Small Roots](https://systemslibrarian.github.io/crypto-lab-rsa-small-roots/) — Advanced. Recover textbook RSA secrets three ways: lattice small roots from a known message prefix, prime recovery from high bits, and Wiener's continued-fraction attack on a small private exponent, with exact public verification.
- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/) — Intermediate. Compare public Jacobi symbols with private residue classes, factor through a Rabin root oracle, and run BBS bits plus Blum–Goldwasser encryption, rewind, disclosure, reuse, and malleability controls.
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/) — Intermediate. Find shortened-hash collisions, test an insecure hash-then-MAC composition, and measure chain and salt tradeoffs. Compare attacker-chosen public hash-table buckets with a secret keyed map.
- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/) — Intermediate. Recover exponents with generic, smooth-order, index-calculus, and Cheon q-1 methods across finite fields and a toy curve, including a validated static-DH oracle.
- [Next Number](https://systemslibrarian.github.io/crypto-lab-next-number/) — Advanced. Predict a generator's next output: read a toy LCG off its own recurrence, recover Java's 48-bit state from two ints, then lift a 512-bit truncated LCG with lattice reduction.
- [DVD Scramble](https://systemslibrarian.github.io/crypto-lab-dvd-scramble/) — Intermediate. Break the two-LFSR Content Scrambling System: guess the smaller register, let algebra fix the rest, enumerate 65,536 seeds against known bytes, then verify the key on 32 unseen ones.
- [Twist Trap](https://systemslibrarian.github.io/crypto-lab-twist-trap/) — Advanced. Send points that are not on the curve: five twist queries and CRT recover a scalar once twist validation is off, and an order-four point leaks a bit until the scalar is clamped.
- [SAML Binding](https://systemslibrarian.github.io/crypto-lab-saml-binding/) — Advanced. Sign a synthetic SAML response, then watch a genuine XML signature verify while a vulnerable consumer authorizes from the wrong assertion. Compare bound-element verification, profile checks, replay state, and negative controls.
- [Weak Curves](https://systemslibrarian.github.io/crypto-lab-weak-curves/) — Advanced. Two curve choices that collapse the discrete log: an anomalous curve falls to Smart's lift, and a supersingular one reduces through the Tate pairing into F_p-squared, where baby-step giant-step finishes it.
- [Tropical Exchange](https://systemslibrarian.github.io/crypto-lab-tropical-exchange/) — Advanced. Run the Grigoriev-Shpilrain tropical matrix exchange at its designers' parameters, then recover the shared key from the public messages alone — twice, by the one-line heuristic and by cover-and-inequalities.
- [Subverted Cipher](https://systemslibrarian.github.io/crypto-lab-subverted-cipher/) — Intermediate. An AES-CTR encryptor that decrypts correctly and can pass the checks shown in the lab, while handing its key to whoever holds the subversion key — by IV replacement, then one biased bit at a time.
- [Noisy Parity](https://systemslibrarian.github.io/crypto-lab-noisy-parity/) — Advanced. Run HB and HB+ over Learning Parity with Noise, break HB as a malicious reader, then read the HB+ key one accept-or-reject at a time as the man-in-the-middle its proof never modelled.
- [Cold Boot](https://systemslibrarian.github.io/crypto-lab-cold-boot/) — Intermediate. Browser-based cold-boot key recovery — a real AES-128 key schedule decayed the way DRAM fades after power loss, then rebuilt from the damaged image alone at 15% and 30% decay, with no plaintext and no ciphertext.
- [Pseudorandom Code](https://systemslibrarian.github.io/crypto-lab-pseudorandom-code/) — Advanced. Browser-based pseudorandom error-correcting code — the zero-bit LDPC construction of Christ and Gunn beside its 2025 weak-key distinguisher, where the randomness tests pass and the public key alone still gives the codewords away.
- [PUF Gate](https://systemslibrarian.github.io/crypto-lab-puf-gate/) — Intermediate. Measure reliability and uniqueness in a simulated arbiter PUF, then compare them with a model’s accuracy on fresh challenges. Explore how noise and XOR composition change those measurements.
- [Enclave Breach](https://systemslibrarian.github.io/crypto-lab-enclave-breach/) — Intermediate. Compare page-fault traces from two programs that compute the same result inside a modelled enclave. See which access patterns vary with the secret and which stay fixed.

### Historical & Steganography (7)

Historical ciphers and steganography.

- [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/) — Beginner. Explore substitution, affine, and polyalphabetic ciphers from Atbash through Vigenère, then compare modern AES-256-GCM. Encrypt, decrypt, rank all affine keys, and recover keys from known letter pairs.
- [Stego Suite](https://systemslibrarian.github.io/crypto-lab-stego-suite/) — Beginner. Compare LSB, DCT, and adaptive image hiding with chi-squared steganalysis. Optional AES-GCM passphrase encryption versions its KDF and warns when opening legacy images.
- [J-UNIWARD](https://systemslibrarian.github.io/crypto-lab-j-uniward/) — Advanced. A foundational adaptive JPEG steganography benchmark using Universal Wavelet Relative Distortion. Its placement-cost model guides DCT embedding; it does not measure detector success or prove undetectability.
- [Enigma Forge](https://systemslibrarian.github.io/crypto-lab-enigma-forge/) — Beginner. Full mechanical Enigma — rotors with double-stepping, plugboard, and reflector — plus the crib-based Bombe break that exploits the flaw that no letter ever maps to itself.
- [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/) — Beginner. Encrypt and decrypt with repeating-key Vigenère, then use Kasiski, coincidence counts and frequency scores to propose candidates. Verify a purported break against the supplied answer; a high English score alone can be wrong.
- [Regex Veil — FTE](https://systemslibrarian.github.io/crypto-lab-fte/) — Advanced. Compiles a regex to a minimal DFA, counts its length-n language exactly, and enciphers real AES-CTR bytes into that slice with FF1 — output a DPI rule accepts, plus the substitution attack proving nothing is authenticated.
- [Covert Channel Studio](https://systemslibrarian.github.io/crypto-lab-covert-channel-studio/) — Advanced. The same bits moved eleven ways — DNS labels, ICMP echoes, inter-arrival gaps, packet order, cache lines — each scored by a cited detector. Then a warden closes several channels while their anomaly score falls, leaving no record.
