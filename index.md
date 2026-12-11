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

- [Phantom Vault](https://systemslibrarian.github.io/crypto-lab-phantom-vault/) — Advanced. Generate classroom passwords from a passphrase with PBKDF2 and HMAC-DRBG instead of storing them. No vault database is needed, but the passphrase and the device still need protection.
- [DRBG Arena](https://systemslibrarian.github.io/crypto-lab-drbg-arena/) — Advanced. Look inside NIST's three random-bit generators (HMAC, CTR and Hash DRBG): their state and reseeding. Statistical tests can show output looks random; they cannot show the seed was fresh or carried the entropy claimed.
- [Shamir Gate](https://systemslibrarian.github.io/crypto-lab-shamir-gate/) — Advanced. Split a secret into shares and rebuild it from any group of the required size. See the polynomial interpolation that makes it work.
- [Babel Hash](https://systemslibrarian.github.io/crypto-lab-babel-hash/) — Intermediate. SHA-256, SHA3-256 and BLAKE3 side by side: watch one changed bit scramble each output, run a length-extension attack, and see how HMAC stops it.
- [Curve Lens](https://systemslibrarian.github.io/crypto-lab-curve-lens/) — Intermediate. Add and multiply points and run live ECDH on four widely used curves. Recompute brainpool's seeds from π and e, and rebuild P-256's seed from the recipe disclosed in October 2026, with the open questions explained.
- [Point Arithmetic](https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/) — Intermediate. Drag two points to see elliptic-curve addition on a graph, then switch to the finite-field version cryptography uses. Step through double-and-add and try a small discrete-log puzzle; real keys need large subgroups.
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) — Intermediate. Compute HMAC, CMAC, PMAC, Poly1305 and GHASH, then exploit length extension, CBC-MAC splicing, one-time-key reuse and timing leaks. The Python Challenge measures fourteen literature-derived forgery games, including lower-bound—not exact—success for Dual Counter Mode.
- [KDF Chain](https://systemslibrarian.github.io/crypto-lab-kdf-chain/) — Beginner. Turn passwords and secrets into keys with HKDF, PBKDF2, scrypt and Argon2id side by side. Tune the settings, time them for real, and use a decision tree to choose one.
- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/) — Beginner. Look inside SHA-256, SHA3-256 and BLAKE3: watch one changed bit scramble each output, compare how each is built, and time them.
- [World Hashes](https://systemslibrarian.github.io/crypto-lab-world-hashes/) — Beginner. SM3, Streebog, Kupyna, Bash and LSH, national hash functions from five countries, beside SHA-256 and SHA-3. Hash with all seven at once, compare the avalanche, and see why countries keep their own.
- [KDF Arena](https://systemslibrarian.github.io/crypto-lab-kdf-arena/) — Beginner. Compare how long HKDF, PBKDF2, scrypt and Argon2id take and how much memory they claim. A practice password-record exercise shows how a stored plaintext or cheap hash skips the expensive step.
- [Poly1305 MAC](https://systemslibrarian.github.io/crypto-lab-poly1305-mac/) — Advanced. Compute Poly1305 one-time authentication tags step by step, compare all 16 tag bytes, and see what goes wrong when a key is reused.
- [Merkle Vault](https://systemslibrarian.github.io/crypto-lab-merkle-vault/) — Beginner. Build a Merkle tree of up to 16 leaves with real SHA-256, climb one proof level by level, then try a second-preimage attack and an append-only consistency check on your own tree.
- [Bcrypt Forge](https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/) — Beginner. Take bcrypt, the workhorse password hash, apart: see its parts, benchmark cost factors, check passwords without timing leaks, and walk through a simulated real-world breach.
- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/) — Advanced. Lock in a value now and reveal it later: compare hash and Pedersen commitments, check openings, add commitments together, then play a sealed-bid auction and a coin flip where one player selectively withholds their opening.
- [VRF Gate](https://systemslibrarian.github.io/crypto-lab-vrf-gate/) — Advanced. Make randomness anyone can verify: an ECVRF proof, a VDF built on repeated squaring, and a simulated beacon where the last participant can hold back. The toy VDF enforces no delay.
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/) — Beginner. The one-time pad: XOR with a key that must be uniform, secret and used only once. Compare biased pads and what an attacker already expects of the message, then break a reused pad by crib dragging.
- [Collision Vault](https://systemslibrarian.github.io/crypto-lab-collision-vault/) — Beginner. Check real published MD5 and SHA-1 collisions, then compare full-round SHA-256 and SHA-3. Separate panels check a published 36-step SHA-256 pair and a 2026 collision in Neulaser, an NGCC round-one hash candidate.
- [Merkle Proofs](https://systemslibrarian.github.io/crypto-lab-merkle-proofs/) — Intermediate. What a Merkle inclusion proof does and does not establish: RFC 9162 index checks, a pinned real Certificate Transparency entry, and the RFC 6962 and CVE-2012-2459 attacks.
- [Time-Lock Puzzle](https://systemslibrarian.github.io/crypto-lab-time-lock-puzzle/) — Advanced. Seal a message, choose a whole number of squarings it takes to open, and open it in the browser with AES-GCM. Compare the slow sequential solver with the creator's shortcut through the modulus's factors.
- [VDF](https://systemslibrarian.github.io/crypto-lab-vdf/) — Advanced. Compute a delay function by repeated squaring in an RSA group, simulate two ways to split the work across four workers, and check a Wesolowski proof. Compare the measured costs of computing, proving and verifying.
- [Quantum Entropy](https://systemslibrarian.github.io/crypto-lab-quantum-entropy/) — Advanced. Model a beam-splitter quantum random-number generator, account for its min-entropy, extract with Toeplitz hashing and explore failing health tests. Compare conditional key-derivation bounds with explicit assumptions and corrected converse limits.
- [Accumulator](https://systemslibrarian.github.io/crypto-lab-accumulator/) — Advanced. One fixed-size digest commits to a growing set. Prove a certificate is in it — or, the hard part, that it is not — with a short witness, then forge one with the trapdoor.
- [Beacon Lock](https://systemslibrarian.github.io/crypto-lab-beacon-lock/) — Advanced. Lock a message to a future drand round: when the round is published, its BLS signature is the decryption key. Identity-based encryption whose trusted authority is spread across a threshold of drand beacon operators.
- [KMAC Gate](https://systemslibrarian.github.io/crypto-lab-kmac-gate/) — Advanced. Step through the Keccak permutation shared by SHA3-256, SHAKE, cSHAKE and KMAC. Compute a shared-key tag, edit the message, and check whether the tag still matches.
- [Split Point](https://systemslibrarian.github.io/crypto-lab-split-point/) — Advanced. Secret-share a function, not a value: two DPF keys evaluate to shares of a function that is one at a single point and zero elsewhere. Two non-colluding servers scan 65,536 records and neither learns which one you read.
- [Fold Gate](https://systemslibrarian.github.io/crypto-lab-fold-gate/) — Advanced. Fold two proofs into one: combining two satisfying R1CS instances leaves a computable cross term, and relaxing the system with a slack scalar and an error vector absorbs it, so one folded instance stands in for all of them.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) — Advanced. Test selected security games, trace an AES-based GGM tree, account for adjacent AES hybrids, run a bounded hard-core-predicate reconstruction, and compare target-before-key with key-first collision games. Write bounded Python adversaries and collision programs in the Challenge. Each result states its attacker, assumptions and scope.
- [Drift Key](https://systemslibrarian.github.io/crypto-lab-drift-key/) — Advanced. Get the same key back from noisy readings, as long as they stay within the correction radius: a code-offset secure sketch over hand-built BCH codes, HKDF-SHA-256, and a bound on the secrecy the public helper data can cost.
- [Noise to Numbers](https://systemslibrarian.github.io/crypto-lab-noise-to-numbers/) — Advanced. Compare pinned entropy assessments and the limits of their source models, then compute exact XOR bias for correlated binary Markov chains. See why individually balanced bits need not give an unbiased parity.
- [Pulse Chain](https://systemslibrarian.github.io/crypto-lab-pulse-chain/) — Advanced. Recompute real NIST Beacon 2.0 random pulses byte by byte, walk their SHA-512 hash chain and skiplist, verify drand rounds with a BLS12-381 pairing, and see what no check proves: whether the operator knew first.
- [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/) — Beginner. Compare two 32-byte keys using four checks on their bytes. A browser-generated key can flag a pattern by chance. A key generated from a four-digit PIN can pass every check and still be guessed.
- [Prime Witness](https://systemslibrarian.github.io/crypto-lab-prime-witness/) — Intermediate. Count Miller–Rabin lying bases, test fixed-base lists, and measure probable-prime generation. Then build and independently check a recursive proof for a small prime.
- [TESLA Broadcast](https://systemslibrarian.github.io/crypto-lab-tesla-broadcast/) — Intermediate. Authenticate a broadcast with a one-way chain of HMAC keys disclosed later: forge a shared-key MAC, verify a later key after dropped packets, then spoof past a receiver whose clock bound is wrong.
- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/) — Intermediate. Step through exact BigInt arithmetic under RSA and finite-field Diffie–Hellman: inverses, Euler φ, orders, generators, subgroups and generalized CRT. Then encode, multiply and square through Montgomery REDC while exposing cancellation, radix shifts, final subtraction and bounded fixed-work timings.
- [LtHash](https://systemslibrarian.github.io/crypto-lab-lthash/) — Advanced. LtHash, a set hash you can add to and remove from: watch the 2,048-byte digest follow word by word against Folly's own vector, then cancel the modulus bit by bit until a set hashes to all zeros.

### Symmetric Encryption (18)

Block and stream ciphers, AES and its modes, authenticated encryption and lightweight ciphers.

- [Air Stream](https://systemslibrarian.github.io/crypto-lab-air-stream/) — Intermediate. Generate the keystreams that encrypt 4G and 5G radio traffic (128-EEA1, EEA2 and EEA3) from one key and its settings, and check each against the test vectors in its own specification.
- [Shadow Vault](https://systemslibrarian.github.io/crypto-lab-shadow-vault/) — Intermediate. One container, two passphrases, two messages, with each passphrase revealing a different one. A hands-on look at plausible deniability and the ambiguity it leaves a forensic examiner.
- [Iron Serpent](https://systemslibrarian.github.io/crypto-lab-iron-serpent/) — Intermediate. Serpent, the AES finalist built with a wider safety margin. Watch the avalanche effect, see how many rounds stand between it and known attacks, and compare it with AES.
- [World Ciphers](https://systemslibrarian.github.io/crypto-lab-world-ciphers/) — Beginner. Camellia, ARIA, SEED, SM4, Kuznyechik, Kalyna and BelT, national ciphers from six countries, side by side with AES. Encrypt with each, compare their S-boxes, and see the compliance politics behind them.
- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/) — Intermediate. Compare ECB, CBC, CTR, OFB, CFB, GCM and CCM, run padding-oracle and nonce-reuse failures, then write a Python ECB distinguisher in the Challenge. Real WebCrypto.
- [Format Ward](https://systemslibrarian.github.io/crypto-lab-format-ward/) — Advanced. Encrypt data so it keeps its format with FF1 and FF3-1, study tiny-domain attacks and format leakage, then write a Python chosen-tweak message-recovery program in the Challenge. Compare swap-or-not and authenticated-encryption controls.
- [ChaCha20 Stream](https://systemslibrarian.github.io/crypto-lab-chacha20-stream/) — Intermediate. Step through ChaCha20's quarter-round, watch its keystream, break it by reusing a nonce, and encrypt your own text. Built from add, rotate and XOR, so it needs no AES hardware.
- [AEGIS Gate](https://systemslibrarian.github.io/crypto-lab-aegis-gate/) — Advanced. Trace the AEGIS-256 cipher's state and authentication, then replay a published ciphertext that is accepted under two different key and associated-data contexts. Compare tag lengths and negative controls.
- [Ascon](https://systemslibrarian.github.io/crypto-lab-ascon/) — Advanced. Encrypt and hash with Ascon's lightweight AEAD and hash, watch the avalanche, reuse a nonce to see what leaks, check two honest packets, and tamper with ciphertext or tags.
- [Stream Ward](https://systemslibrarian.github.io/crypto-lab-stream-ward/) — Beginner. Encrypting a large file in separately authenticated chunks saves memory but loses order: reorder, drop or truncate chunks and every tag still verifies, until a chain state binds them together.
- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/) — Beginner. Step through real DES round by round and see why its round function need not be invertible (DES's is not). Then break double DES with meet-in-the-middle and watch a 64-bit block collide at the birthday bound.
- [Sector Vault](https://systemslibrarian.github.io/crypto-lab-sector-vault/) — Advanced. Compare disk-encryption modes XTS and historical EME2 with AES-GCM under ciphertext edits and rollback: measure how changes spread, see which are detected, and learn why freshness needs trusted version state.
- [Sleeve Check](https://systemslibrarian.github.io/crypto-lab-sleeve-check/) — Intermediate. GOST published a 256-byte S-box as a bare table. It falls out of four small constants and field arithmetic — evidence about how it was designed, which is not by itself an attack.
- [MGM Mode](https://systemslibrarian.github.io/crypto-lab-mgm-mode/) — Advanced. MGM, the GOST authenticated-encryption mode (RFC 9058), over Magma and Kuznyechik: a separate authentication coefficient per block instead of GCM's single H, every RFC test value checked, nonce reuse, and why 64-bit blocks re-key sooner.
- [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/) — Intermediate. Build AES from field arithmetic through encryption and decryption, break weakened variants, recover a key from structured round-9 DFA, then rank one byte from accepted-output bias in a bounded statistical ineffective fault attack (SIFA) model. Explore four-round trail limits and recover a reduced four-round AES key with complete integral sets and separate verification.
- [Honey Encryption](https://systemslibrarian.github.io/crypto-lab-honey-encryption/) — Intermediate. Encrypt a card number under a weak password, then decrypt it under every wrong password you like and watch each one hand back a card that passes its own check digit — then break it three ways.
- [Lightweight Bench](https://systemslibrarian.github.io/crypto-lab-lightweight-bench/) — Intermediate. Five lightweight block ciphers (SIMON, SPECK, GIFT, SKINNY and PRINCE) checked against their designers' own test vectors, PRINCE decrypting through its encryption circuit, and a finite SPECK sample on rotational survival with and without the real key schedule.
- [Boolean Function Bench](https://systemslibrarian.github.io/crypto-lab-boolean-bench/) — Advanced. Compare the AES S-box with small Boolean functions. Read a Walsh spectrum, inspect a difference table, and see which properties of a single S-box a cipher designer can measure.

### Public-Key & Signatures (32)

RSA, ECDSA, Ed25519, BLS, identity-based encryption, hash-based, blind and ring signatures.

- [Subliminal Channels](https://systemslibrarian.github.io/crypto-lab-subliminal-channels/) — Advanced. Hide one extra bit in a valid P-256 ECDSA signature by choosing which signature to send. Check it independently with WebCrypto, then compare deterministic signatures and message tampering.
- [SM2 Forge](https://systemslibrarian.github.io/crypto-lab-sm2-forge/) — Intermediate. Sign and encrypt with China's SM2 standard, see the identity hash placed before every signature, compare the two ciphertext layouts in use, then recover a private key from a reused nonce.
- [Iron Letter](https://systemslibrarian.github.io/crypto-lab-iron-letter/) — Intermediate. Seal a message to a public key two ways, an ECIES-style P-256 scheme and RSA-OAEP, and compare. A 5G tab conceals a phone's subscriber identity (SUCI), catches a tampered one, and shows which routing fields stay visible.
- [SPHINCS+ Ledger](https://systemslibrarian.github.io/crypto-lab-sphincs-ledger/) — Advanced. Sign with SLH-DSA (SPHINCS+), the stateless post-quantum signature that relies only on hash functions. See its assumptions, and why implementations must still guard against leaking secrets.
- [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/) — Intermediate. RSA on small real numbers: make keys, encrypt, decrypt and sign. Factor a weak key live, see the projected 2048-bit factoring cost, and compare real RSA-OAEP. All the math runs in your browser.
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/) — Intermediate. RSA from textbook to padded (OAEP and PSS), then break it with a small-exponent attack and Bleichenbacher's PKCS#1 v1.5 padding oracle. Real WebCrypto operations.
- [Ed25519 Forge](https://systemslibrarian.github.io/crypto-lab-ed25519-forge/) — Beginner. Make an Ed25519 key, then sign and verify. See why its nonces are deterministic, how tampering is caught, the ZIP215 verification pitfall, and why signatures are only 64 bytes.
- [LMS Ledger](https://systemslibrarian.github.io/crypto-lab-lms-ledger/) — Intermediate. Stateful hash-based signatures (LMS/HSS, NIST SP 800-208): watch one-time keys get used up, forge a real signature when one is reused, and see why CNSA 2.0 uses them for firmware.
- [Pairing Gate](https://systemslibrarian.github.io/crypto-lab-pairing-gate/) — Advanced. Sign and verify BLS signatures on the BLS12-381 pairing curve, aggregate up to 100 signatures into one, and run a rogue-key attack. The same curve underpins Ethereum and Zcash.
- [Blind Sign](https://systemslibrarian.github.io/crypto-lab-blind-sign/) — Advanced. Get a message signed without the signer seeing it: Chaum's RSA blind signatures and Schnorr blind signatures, with anonymous e-cash, private voting and proofs of unlinkability.
- [Ring Sign](https://systemslibrarian.github.io/crypto-lab-ring-sign/) — Intermediate. Sign as one member of a group without revealing which one: LSAG ring signatures with key images that catch double-spends, group signatures a manager can open, and how Monero keeps transactions private.
- [Curve448](https://systemslibrarian.github.io/crypto-lab-curve448/) — Intermediate. X448 key exchange and Ed448 signatures beside Curve25519 and Ed25519: the 224-bit security level for keys that must last a long time.
- [ECDSA Forge](https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/) — Intermediate. Sign and verify ECDSA on secp256k1 and P-256, see deterministic nonces (RFC 6979), and recover a private key from signatures that reused a nonce.
- [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/) — Intermediate. Real BIP-340 Schnorr signatures on secp256k1: sign, verify, step through the signing equation, recover a key from a reused nonce, and see the linearity that makes multisig and threshold signing possible.
- [ElGamal Plain](https://systemslibrarian.github.io/crypto-lab-elgamal-plain/) — Intermediate. Taher ElGamal's 1985 encryption: fresh randomness every time, multiplying ciphertexts multiplies messages, and re-randomizing a ciphertext without changing its message, in toy and RFC 3526 groups.
- [IBE Gate](https://systemslibrarian.github.io/crypto-lab-ibe-gate/) — Advanced. Use an identity as a public key with Boneh-Franklin IBE and a bounded hierarchical version, then compare who controls keys under PKI, IBE and Huang–Wong-style certificateless designs across Type-I and Type-II compromise.
- [LMS/XMSS](https://systemslibrarian.github.io/crypto-lab-lms-xmss/) — Intermediate. Hash-based signatures that must keep track of state: one-time keys, Merkle trees and layered trees, showing where LMS, HSS and XMSS fit in practice.
- [Jevil](https://systemslibrarian.github.io/crypto-lab-jevil/) — Intermediate. Explore the polynomial geometry behind Jevil, a proposed few-time signature. The paper works over a degree-four extension of the Goldilocks field; the demo also offers a base-field mode.
- [Bitcoin Wallet](https://systemslibrarian.github.io/crypto-lab-bitcoin-wallet/) — Intermediate. How a Bitcoin wallet works in your browser: secp256k1 keys become P2PKH and P2WPKH addresses through HASH160, a BIP-39 recovery phrase becomes a seed through PBKDF2, and BIP-32 derives hardened child keys.
- [Bitcoin Script](https://systemslibrarian.github.io/crypto-lab-bitcoin-script/) — Intermediate. Step a real Bitcoin P2PKH payment through the Script stack machine: valid, wrong-key, forged-signature and tampered cases, with real secp256k1 and HASH160. No backend.
- [Signed Bytes](https://systemslibrarian.github.io/crypto-lab-signed-bytes/) — Beginner. A signature covers exact bytes, never what they mean. Sign JSON with real Ed25519, break it with key order, Unicode and duplicate keys, then watch JCS canonicalization fix some cases and refuse others.
- [Token Tell](https://systemslibrarian.github.io/crypto-lab-token-tell/) — Intermediate. Run the real SynthID-Text keyed watermark detector on watermarked text, then sign the same words with ECDSA P-256. Change only the key and the statistical evidence vanishes; change one byte and the signature fails outright.
- [Rekey Relay](https://systemslibrarian.github.io/crypto-lab-rekey-relay/) — Advanced. A relay uses a delegation key to change who can open a ciphertext. Compare which encrypted fields change and how BBS98 and AFGH differ if the relay and recipient collude.
- [Attribute Gate](https://systemslibrarian.github.io/crypto-lab-attribute-gate/) — Advanced. Encrypt so only people with the right attributes can read: four separate lessons on FAME policy encryption and collusion, bounded FABESA hidden values, RW15 independent issuers bound to one GID, and epoch gating with rewrap and rollback checks.
- [SM9 Forge](https://systemslibrarian.github.io/crypto-lab-sm9-forge/) — Advanced. China's identity-based SM9: extract a key from an identity, run its signature, key exchange and encryption against the standard's own worked examples, and see why two implementations agreeing doesn't prove either followed the spec.
- [Adaptor Gate](https://systemslibrarian.github.io/crypto-lab-adaptor-gate/) — Advanced. One click turns a pre-signature the real BIP-340 verifier rejects into a valid signature; subtracting the two reads the secret back out. Atomic swaps and PTLC routing are both built on that fact.
- [Function Key](https://systemslibrarian.github.io/crypto-lab-function-key/) — Advanced. Encrypt a vector, issue a key that releases a weighted sum and what that answer logically implies, then see how multiple keys can reveal the whole vector and the master secret.
- [Locks and Keys](https://systemslibrarian.github.io/crypto-lab-locks-and-keys/) — Beginner. Generate a public key and a separate, mathematically related private key. Encrypt and open a note with RSA-OAEP, then sign and verify with RSA-PSS. Try the wrong key and a changed message. No maths needed.
- [Vector Gate](https://systemslibrarian.github.io/crypto-lab-vector-gate/) — Intermediate. Drop Ed25519's scalar-range check and altered signatures for an already signed message are accepted, while five named RFC test vectors still pass. Restore the check and examine what that evidence actually proves.
- [Signature Gate](https://systemslibrarian.github.io/crypto-lab-confirmer-signatures/) — Advanced. Challenge real BLS12-381 confirmation proofs, then compare a one-message designated-verifier proof that either the branch witness or its verifier can make with a public equation check. The lesson remains a research preview, not a security proof of the complete confirmer scheme.
- [Lattice IBE](https://systemslibrarian.github.io/crypto-lab-lattice-ibe/) — Advanced. Lattice identity-based encryption: map identity bytes to a lattice syndrome, sample a trapdoor preimage, encrypt bits with GPV dual-LWE, then break the deliberately tiny profile with a public bounded search.
- [Anamorphic Channel](https://systemslibrarian.github.io/crypto-lab-anamorphic/) — Advanced. Hide a second message in ElGamal: one Ristretto ciphertext opens under the ordinary key you surrender and under a separate PRF double key. See counter reuse, wrong-key and wrong-counter failures, and exactly what the construction does not prove.

### Key Exchange & Protocols (34)

Diffie–Hellman, X3DH, Noise, MLS, TLS, Kerberos, PKI, OPAQUE, WebAuthn and key management.

- [Key Lifecycle](https://systemslibrarian.github.io/crypto-lab-key-lifecycle/) — Intermediate. Make ten key-management decisions, then rotate real AES-GCM keys and see why a copied old key can still decrypt ciphertext an attacker saved earlier.
- [Ratchet Wire](https://systemslibrarian.github.io/crypto-lab-ratchet-wire/) — Intermediate. Set up a chat key two ways, classical X3DH and a hybrid with real ML-KEM-1024, then send messages through the Double Ratchet. Explains the post-quantum ratchet used by current Signal.
- [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/) — Advanced. Combine classical X25519 and post-quantum ML-KEM-768 in a teaching handshake, then chat over it. Compare its key combiner with TLS 1.3's standard hybrid; this demo does not interoperate with real TLS.
- [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/) — Intermediate. See how X3DH, Signal's original key setup, works with real X25519: three required Diffie-Hellman steps and an optional fourth. Replace Bob's whole signed bundle to see why his identity key must be checked separately.
- [Noise Pipe](https://systemslibrarian.github.io/crypto-lab-noise-pipe/) — Intermediate. Run four Noise handshake patterns (NN, XX, IK and IKpsk2) with real X25519, send encrypted traffic, and see how WireGuard uses Noise.
- [IPsec / IKE](https://systemslibrarian.github.io/crypto-lab-ipsec-ike/) — Advanced. Build an IPsec VPN tunnel step by step: apply the security policy, run an IKEv2 handshake with a shared key, derive one-way keys for each direction, then encrypt real IP packets, with replay protection and rekeying.
- [PKI Chain](https://systemslibrarian.github.io/crypto-lab-pki-chain/) — Advanced. Model how certificate chains are trusted, and what happens with a compromised CA, signed revocation evidence or stale OCSP responses under fail-open versus strict policy. Check Certificate Transparency proofs and compare reference ML-DSA sizes.
- [OPAQUE Gate](https://systemslibrarian.github.io/crypto-lab-opaque-gate/) — Advanced. Log in with a password the server never sees: OPAQUE (RFC 9807) with its blind-evaluate-unblind step, encrypted credential envelope and mutual authentication. A simulated server breach shows the password never reached the server.
- [Envelope KMS](https://systemslibrarian.github.io/crypto-lab-envelope-kms/) — Beginner. Wrap data keys under a master key with AES key wrap, rotate them, bind context with AES-GCM, and check who may unwrap. Search a bounded model for leaks, replay them with real AES-KW, and compare audit logs when the logger is compromised.
- [Kerberos v5](https://systemslibrarian.github.io/crypto-lab-kerberos/) — Intermediate. How Kerberos v5 (RFC 4120) issues tickets: its Needham-Schroeder roots and the Lowe attack, the full AS, TGS and AP exchange, ticket encryption, and the clock-skew defense against replay.
- [MLS Group](https://systemslibrarian.github.io/crypto-lab-mls-group/) — Advanced. A teaching subset inspired by MLS (RFC 9420) group chat: TreeKEM, epoch keys, joining and leaving, and messages, plus a conceptual look at post-quantum MLS. The live flow is classical, omits signatures, authenticated framing and confirmation tags, and lacks full MLS security.
- [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/) — Advanced. Walk from Diffie-Hellman to hybrid post-quantum key exchange, then test a short-code pairing relay to see why the order of commitments and identity checks matters.
- [Web of Trust](https://systemslibrarian.github.io/crypto-lab-web-of-trust/) — Intermediate. Trust without a central authority: verify real certifications, set how far you trust each owner, deliver a signed revocation separately to two observers, reject a forged record, and compare stale and updated verdicts.
- [WebAuthn](https://systemslibrarian.github.io/crypto-lab-webauthn/) — Beginner. Log in without a password using passkeys (FIDO2 and WebAuthn): verify an assertion, see why it is bound to the site's origin, how signature counters work, and the journey from passwords to passkeys.
- [SSH Handshake](https://systemslibrarian.github.io/crypto-lab-ssh-handshake/) — Intermediate. How SSH sets up a connection and remembers servers: X25519 key exchange, Ed25519 signatures over the exchange hash, and catching a changed host key under each StrictHostKeyChecking mode.
- [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/) — Intermediate. Interactive Diffie-Hellman key exchange, then a live man-in-the-middle attack on the unauthenticated channel that shows why raw DH needs authentication. Real modular arithmetic. No backend.
- [PAKE Gate](https://systemslibrarian.github.io/crypto-lab-pake-gate/) — Advanced. Log in with a password without sending it: compare four runnable classical PAKEs, what the server stores, and the Dragonblood timing lesson. A sourced conceptual table contrasts three post-quantum PAKE research approaches; none is implemented here.
- [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/) — Intermediate. Step through the real X25519, Ed25519, HKDF and AES-GCM operations in a TLS teaching model. A separate exercise shows how certificate names, SNI and ALPN decide which service answers.
- [Chain of Trust](https://systemslibrarian.github.io/crypto-lab-chain-of-trust/) — Beginner. Building a certificate chain is not the same as validating it. Build chains yourself on a real cross-signed ECDSA hierarchy, watch a naive builder fail a valid leaf, and see valid signatures rejected under RFC 5280.
- [HPKE Envelope](https://systemslibrarian.github.io/crypto-lab-hpke-envelope/) — Intermediate. HPKE (RFC 9180) with every stage shown. Run a real key-compromise impersonation forgery against Auth mode, and compare a bounded Base-mode HPKE plus Ed25519 sign-then-encrypt design, with its evidence limits stated.
- [Blind Hello](https://systemslibrarian.github.io/crypto-lab-blind-hello/) — Beginner. TLS 1.3 encrypts everything except the website name it sends first. Seal that first message with real HPKE and see what Encrypted Client Hello hides, what it can't, and why it needs encrypted DNS.
- [Key Mirror](https://systemslibrarian.github.io/crypto-lab-key-mirror/) — Intermediate. A key directory that lies to one user and tells another the truth, and the append-only Merkle log, consistency proofs and gossip that make the lie detectable.
- [SPAKE Gate](https://systemslibrarian.github.io/crypto-lab-spake-gate/) — Advanced. Compare honest SPAKE2 and SPAKE2+ exchanges on the same password. Each profile derives its own session key, and the two protocols give the server different registration records.
- [DNSSEC Chain](https://systemslibrarian.github.io/crypto-lab-dnssec-chain/) — Beginner. DNSSEC has to sign statements about names that do not exist. Validate a real captured chain from the IANA root anchor, then list a zone's names from the NSEC3 proofs meant to deny them.
- [Attestation Gate](https://systemslibrarian.github.io/crypto-lab-attestation-gate/) — Advanced. Prove what software a machine booted: build and appraise measured-boot quotes, use computed DAA membership in place of a stable key name, then seal to PCRs, recover, refuse tampering, and see fixedTPM seed compromise and post-release exposure.
- [Distance Bounding](https://systemslibrarian.github.io/crypto-lab-distance-bounding/) — Advanced. Prove you are physically close by answering challenge bits fast (Hancke–Kuhn), with exact timing and probability arithmetic, then contrast ordinary relays, mafia pre-asking, distance fraud, channel noise and broken assumptions.
- [PQXDH Wire](https://systemslibrarian.github.io/crypto-lab-pqxdh-wire/) — Advanced. Adding one ML-KEM secret to the X3DH transcript is what survives a future break of the curve. The prekey signature and the ratchet after it are untouched, so Bob can still be impersonated with every check passing.
- [Ghost Commit](https://systemslibrarian.github.io/crypto-lab-ghost-commit/) — Beginner. Commit a sample API key and delete it two commits later. Compare a scan of the current files with one that follows the parent commits. Then revoke the sample key and see what changes.
- [HTTPS Padlock](https://systemslibrarian.github.io/crypto-lab-https-padlock/) — Beginner. Take apart a certificate a real site presented, break each of its four checks in turn, then watch a flawless certificate for a lookalike domain pass every one. Reads captured certificates; it never connects to a site.
- [Agreeing in Public](https://systemslibrarian.github.io/crypto-lab-agreeing-in-public/) — Beginner. The paint-mixing picture, then one real X25519 exchange with both sides&rsquo; secrets compared byte for byte &mdash; and a stranger who answers in Bob&rsquo;s place while every check on the page still passes. No modulus, no exponent.
- [AKE Ladder](https://systemslibrarian.github.io/crypto-lab-ake-ladder/) — Advanced. Walk Boneh-Shoup's authenticated key exchange: remove one protection at a time and watch a scripted attack land on real transcripts, then compare both parties' actual session-key fingerprints.
- [Passport Key](https://systemslibrarian.github.io/crypto-lab-passport-key/) — Intermediate. How an e-passport chip's Basic Access Control keys come from the printed machine-readable zone (ICAO Doc 9303), with SHA-1, two-key Triple-DES and the retail MAC built by hand, and one recorded session opened by an offline search.
- [QUIC Packet](https://systemslibrarian.github.io/crypto-lab-quic-packet/) — Intermediate. Rebuild RFC 9001's four worked QUIC packets byte for byte: Initial keys from a published salt and the connection ID, AES-128-GCM beside ChaCha20-Poly1305, header protection applied and removed, and integrity without secrecy made plain.
- [Consensus Arena](https://systemslibrarian.github.io/crypto-lab-consensus-arena/) — Intermediate. Mine a low-difficulty block, compare simulated double-spend races with their predicted probabilities, and count how many honest nodes two Byzantine quorums must share.

### Privacy & Advanced (43)

Zero-knowledge proofs, homomorphic encryption, multiparty computation, PIR, ORAM and threshold schemes.

- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/) — Advanced. Eight exhibits from Ali Baba cave to exact interactive proofs: real Schnorr/Okamoto/GQ arithmetic, SHA-256 commitments, replayable transcripts, and an executable sum-check with a bounded two-layer GKR walk. Exhibit 08 is interactive verifiable computation, not zero knowledge or a SNARK.
- [STARK Tower](https://systemslibrarian.github.io/crypto-lab-stark-tower/) — Advanced. Run a toy STARK prover and verifier, then use a ledger that sorts each security figure into exact, conditional, heuristic or measured, and lists the pieces of a full soundness proof that are still missing.
- [SNARK Arena](https://systemslibrarian.github.io/crypto-lab-snark-arena/) — Advanced. Generate and verify real BN254 Groth16 proofs, then compare a deliberately weak XOR relation with an in-circuit bit-constrained repair that rejects the same non-binary assignment. Separate toy-field panels demonstrate powers of tau and an accepted KZG opening forged with retained toxic waste; PLONK remains comparison-only.
- [Blind Oracle](https://systemslibrarian.github.io/crypto-lab-blind-oracle/) — Advanced. A server adds numbers while they stay encrypted with TFHE-rs, and the decryption key never leaves your browser. See why the client must keep decryption-error feedback private.
- [CKKS Lab](https://systemslibrarian.github.io/crypto-lab-ckks-lab/) — Advanced. Do approximate arithmetic on encrypted numbers with bounded CKKS teaching operations, including a small inference and rescaling, then compare homomorphic schemes and explore a conceptual client-feedback privacy boundary.
- [FHE Arena](https://systemslibrarian.github.io/crypto-lab-fhe-arena/) — Advanced. Add and multiply encrypted integers with a toy BFV scheme and watch the noise budget run down. Covers relinearization and coefficient packing; BGV and production SIMD batching are discussed, not implemented.
- [Patron Shield](https://systemslibrarian.github.io/crypto-lab-patron-shield/) — Advanced. Look up a library catalog record without any single server learning which one you wanted: information-theoretic private information retrieval, linking library ethics to a mathematical guarantee.
- [VSS Gate](https://systemslibrarian.github.io/crypto-lab-vss-gate/) — Advanced. Share a secret so every holder can check their share, and catch a cheating dealer live. Covers Feldman and Pedersen verifiable secret sharing, the layer beneath FROST and threshold wallets.
- [DKG Gate](https://systemslibrarian.github.io/crypto-lab-dkg-gate/) — Advanced. Several parties create one shared t-of-n key with no trusted dealer, and nobody ever holds the whole key. Public complaints remove cheating parties, and a bias attack by a last-moving party is shown with its fix.
- [Garbled Gate](https://systemslibrarian.github.io/crypto-lab-garbled-gate/) — Advanced. Two people learn who is richer without revealing their wealth, using Yao's garbled circuits: garble each gate, and use oblivious transfer for the inputs. The founding two-party computation protocol.
- [Silent Tally](https://systemslibrarian.github.io/crypto-lab-silent-tally/) — Advanced. Five hospitals compute a combined enrollment total without revealing any individual counts, demonstrating additive-homomorphic MPC in the browser.
- [FROST Threshold](https://systemslibrarian.github.io/crypto-lab-frost-threshold/) — Advanced. Any approved group of signers produces one standard Ed25519 signature together, without ever reassembling the private key. A browser walkthrough of FROST (RFC 9591).
- [OT Gate](https://systemslibrarian.github.io/crypto-lab-ot-gate/) — Advanced. Pick one of two secrets without the sender learning which, using real Edwards25519 math and AES-GCM, then link it to all-or-nothing disclosure. A teaching version of Chou–Orlandi with its KDF and validation limits stated.
- [Oblivious Shelf](https://systemslibrarian.github.io/crypto-lab-oblivious-shelf/) — Advanced. Retrieve one catalog bit with two-server XOR PIR, then run a bounded 2-out-of-5 GF(8) robustness lesson with missing, dishonest, stale, colluding and exceeded-bound cases.
- [GG20 Wallet](https://systemslibrarian.github.io/crypto-lab-gg20-wallet/) — Advanced. Several parties sign with one ECDSA key that none of them ever holds in full: GG20 threshold signing with Paillier encryption and distributed key generation. The protocol behind Fireblocks and Coinbase MPC.
- [Threshold Decrypt](https://systemslibrarian.github.io/crypto-lab-threshold-decrypt/) — Advanced. Encrypt to a group so only enough members together can decrypt: ElGamal on P-256, distributed key generation, partial decryptions each proved correct, and t-of-n combining with no party holding the full private key.
- [ORAM Vault](https://systemslibrarian.github.io/crypto-lab-oram-vault/) — Advanced. Hide which records you read, not just their contents: compare executable Path ORAM and a bounded hierarchical ORAM, then test distrustful clients, signed updates, rollback limits, and what leaks when client and server collude.
- [Paillier Gate](https://systemslibrarian.github.io/crypto-lab-paillier-gate/) — Advanced. Add numbers while they stay encrypted with Paillier's cryptosystem, tally without decrypting anything, and see its links to voting systems and GG20 threshold ECDSA.
- [PSI Gate](https://systemslibrarian.github.io/crypto-lab-psi-gate/) — Advanced. Two parties find the items they share and learn nothing else beyond each other's set size: classic Diffie-Hellman private set intersection over ristretto255 with RFC 9380 hash-to-curve.
- [Bulletproofs](https://systemslibrarian.github.io/crypto-lab-bulletproofs/) — Advanced. Prove a hidden number lies in a range without revealing it: Bulletproofs on ristretto255 with 64-bit Pedersen commitments, combined proofs for several values, the inner-product argument, and a tampered proof rejected.
- [ZK Arena](https://systemslibrarian.github.io/crypto-lab-zk-arena/) — Advanced. Compare zk-SNARK and zk-STARK proof systems side by side: setup, proving overhead, verification cost, and the tradeoffs between Groth16, PLONK and STARKs.
- [Shamir vs FROST](https://systemslibrarian.github.io/crypto-lab-shamir-vs-frost/) — Advanced. Compare secret sharing over GF(256) with FROST threshold signatures. A trusted dealer creates the group key at setup; later a quorum signs with Ed25519 without reconstructing it.
- [Blind Relay](https://systemslibrarian.github.io/crypto-lab-blind-relay/) — Advanced. Oblivious HTTP splits what is known: a relay sees your address and a gateway sees your request. Turn on collusion and watch the privacy guarantee disappear.
- [Reshare Circle](https://systemslibrarian.github.io/crypto-lab-reshare-circle/) — Advanced. Refresh secret shares without rebuilding the secret or changing its public key. A quorum kept from any one old epoch can still rebuild that same secret.
- [Credential Veil](https://systemslibrarian.github.io/crypto-lab-credential-veil/) — Advanced. BBS selective disclosure over BLS12-381, checked against draft-14 vectors. Reveal chosen fields, compare presentation linkability, and explore a 15-bit birth-date range proof for the age-18 threshold.
- [SPDZ Forge](https://systemslibrarian.github.io/crypto-lab-spdz-forge/) — Advanced. Run authenticated sharing, Beaver multiplication, and tamper checks. Explore a bounded Off-Key selective-failure fixture and a separate synthetic Z₁₇ trace showing why a delayed check can expose a dependent hash before abort.
- [Traitor Trace](https://systemslibrarian.github.io/crypto-lab-traitor-trace/) — Advanced. Broadcast encryption on a 16-leaf key tree with AES-256-GCM: compare two ways to cover subscribers, revoke one without replacing everyone else's keys, and see when a simulated trace can implicate a credential.
- [Icy DVRF](https://systemslibrarian.github.io/crypto-lab-icy-dvrf/) — Advanced. A t-of-n distributed random function anyone can verify: each partial result is proven with Chaum-Pedersen DLEQ, and they combine into one 128-byte proof whether three parties take part or three hundred.
- [MuSig Gate](https://systemslibrarian.github.io/crypto-lab-musig-gate/) — Intermediate. Several signers merge their public keys and nonces into one, producing a single Schnorr signature that looks like a lone signer's, plus three live forgeries that BIP-327 defeats.
- [Card Trick](https://systemslibrarian.github.io/crypto-lab-card-trick/) — Advanced. Compute the AND of two private bits with five playing cards. A secret, uniform cut reveals only the answer under honest play; change the cut probabilities to measure how much extra the revealed row gives away.
- [DP Noise](https://systemslibrarian.github.io/crypto-lab-dp-noise/) — Advanced. Real payroll differential privacy keeps distinguishing advantage bounded; an expert card computes distinct ℓ-diversity, ordered t-closeness, utility loss, and linked-release disclosure, while geo-indistinguishability computes its ε-times-distance privacy bound.
- [Search Vault](https://systemslibrarian.github.io/crypto-lab-search-vault/) — Intermediate. Search encrypted data: exact, fuzzy, Boolean, public-key and multi-user search with real pairings and Paillier split trust, then see what still leaks through similarity, query patterns, result integrity and collusion.
- [Shelf Oracle](https://systemslibrarian.github.io/crypto-lab-shelf-oracle/) — Advanced. Look up a record privately: compare plain and compressed full-scan BFV with a bounded Piano-style route, where the client streams the database once, keeps private hints, and needs eight probes per lookup, with refresh, loss and update costs shown.
- [Polynomial Forge](https://systemslibrarian.github.io/crypto-lab-polynomial-forge/) — Advanced. Commit to polynomials with KZG, IPA and FRI, and see what missing degree checks and a toxic setup allow. Build two false KZG openings that pass a premature batch challenge, then bind the proofs into the transcript.
- [Sphinx Mix](https://systemslibrarian.github.io/crypto-lab-sphinx-mix/) — Advanced. Peel a real Sphinx packet across three mix servers, with per-hop blinding and a header that never changes length. Then trace one sender end to end on a quiet network while every cryptographic check passes.
- [Privacy Pass](https://systemslibrarian.github.io/crypto-lab-privacy-pass/) — Advanced. With a shared issuer key, blinding stops the issuer matching the point it signed to the token you later redeem. Remove the blind and those points match, while the wire format stays the same.
- [Order Leak](https://systemslibrarian.github.io/crypto-lab-order-leak/) — Intermediate. A column you can still sort or match on has already published the shape of its answers. Equality, order and a public distribution hand back the plaintext cell by cell — the key is never touched.
- [Proof Tally](https://systemslibrarian.github.io/crypto-lab-proof-tally/) — Advanced. Prio3 lets two aggregators reject a malformed report without reading it. Further lessons compare exact-total differencing with one bounded participant-noised release, then compute exact observable transcripts for selective aborts, conditioned publication, capped retries and an independent-abort control.
- [Dedup Vault](https://systemslibrarian.github.io/crypto-lab-dedup-vault/) — Advanced. Store identical encrypted files once: compare fresh-key, message-locked and server-aided encryption, measure deduplication and dictionary pressure, then separate possession, authorization, deletion, revocation and rotation.
- [DC-net](https://systemslibrarian.github.io/crypto-lab-dc-net/) — Intermediate. Five participants' pairwise XOR masks cancel to reveal one anonymous public message. Compare what an observer and a coalition see, then run collisions, jamming, dropout, commitment, reuse and later-disclosure failures.
- [Hostile Paths](https://systemslibrarian.github.io/crypto-lab-hostile-paths/) — Advanced. Send one symbol over independently modeled hostile paths: compare naive Shamir interpolation with Welch–Berlekamp error correction, vary observation, modification and loss, and compute exact one-round and interactive limits.
- [Exposure Notification](https://systemslibrarian.github.io/crypto-lab-exposure-notification/) — Intermediate. Exposure notification as deployed in 2020: the Apple/Google key schedule beside the DP-3T designs on real HKDF, HMAC-SHA-256 and AES, matching on the phone, and what the cryptography cannot stop: a relayed identifier and a linkable day.
- [Verifiable Ballot](https://systemslibrarian.github.io/crypto-lab-verifiable-ballot/) — Advanced. Cast or audit an encrypted ballot, find its tracker on the public board, and verify the tally. Compare what each check tells a voter with what an independent observer can verify.

### Post-Quantum (39)

Post-quantum KEMs and signatures, hybrids, migration planning, and the quantum algorithms behind the threat.

- [Quantum Vault KpqC](https://systemslibrarian.github.io/crypto-lab-quantum-vault-kpqc/) — Advanced. Protect a short secret with threshold secret sharing and Korean post-quantum cryptography, running directly in your browser.
- [KpqC Pair](https://systemslibrarian.github.io/crypto-lab-kpqc-pair/) — Advanced. Korean post-quantum pair: historical AIMer signing, with a reported forgery that needs only the public key (ePrint 2026/2235, September 28, 2026), beside NTRU+ from the older NTRU family. A signature that verifies does not show the scheme is secure.
- [TC26 Pair](https://systemslibrarian.github.io/crypto-lab-tc26-pair/) — Advanced. Two Russian (TC26) post-quantum signature proposals side by side: code-based Shipovnik and stateless hash-based Hypericum, both built on the Streebog hash.
- [BB84](https://systemslibrarian.github.io/crypto-lab-bb84/) — Advanced. A classical teaching simulation of BB84 quantum key distribution: compare bases, measure the error rate, and derive an illustrative AES-GCM key. An optional extraction exercise shows public leakage under an assumed entropy budget; it does not prove QKD security.
- [Shor](https://systemslibrarian.github.io/crypto-lab-shor/) — Advanced. See how Shor's algorithm factors numbers: find a period with the quantum Fourier transform, then recover the factors. Shows why RSA, elliptic-curve and Diffie-Hellman keys must move to post-quantum alternatives.
- [Grover](https://systemslibrarian.github.io/crypto-lab-grover/) — Advanced. See how Grover's quantum search speeds up guessing a secret key: watch the chance of the right answer rise and fall, and why that moves AES-128 users to AES-256.
- [Dilithium Seal](https://systemslibrarian.github.io/crypto-lab-dilithium-seal/) — Advanced. Make post-quantum key pairs, sign documents and verify signatures with ML-DSA (formerly CRYSTALS-Dilithium), NIST's lattice-based signature standard.
- [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/) — Advanced. Agree on a shared key the post-quantum way with ML-KEM (formerly CRYSTALS-Kyber): encapsulate, decapsulate, and compare it with classical ECDH.
- [McEliece Gate](https://systemslibrarian.github.io/crypto-lab-mceliece-gate/) — Advanced. Run a toy McEliece code and decoder, then picture Classic McEliece's 261,120-byte public key with simulated bytes. Proposed for encryption in 1978; its later KEM was not selected when NIST chose HQC in 2025.
- [Frodo Vault](https://systemslibrarian.github.io/crypto-lab-frodo-vault/) — Advanced. A cautious post-quantum key exchange built on plain learning-with-errors, without the extra structure ML-KEM uses. Learn LWE from first principles, see the error distribution, and compare it with ML-KEM.
- [BIKE Vault](https://systemslibrarian.github.io/crypto-lab-bike-vault/) — Advanced. BIKE, a code-based post-quantum key exchange, with its bit-flipping decoder and a comparison with ML-KEM. It reached NIST's fourth round but was not selected (NIST IR 8545, March 2025).
- [HQC Vault](https://systemslibrarian.github.io/crypto-lab-hqc-vault/) — Advanced. Explore an illustrative HQC-style key exchange, its error-correcting codes and AES-GCM messaging, and compare published 2026 HQC sizes with BIKE and ML-KEM. The small browser model keeps an older FO tag and is not current-spec HQC.
- [Falcon Seal](https://systemslibrarian.github.io/crypto-lab-falcon-seal/) — Advanced. Falcon's compact lattice signatures, built on NTRU and fast Fourier sampling, compared with ML-DSA and SLH-DSA, with warnings about how implementations go wrong.
- [Harvest Vault](https://systemslibrarian.github.io/crypto-lab-harvest-vault/) — Intermediate. Could a session recorded today still matter when a quantum computer can decrypt it? Compare how long it stays sensitive with how long migration takes. A later upgrade protects future sessions, not recordings already made.
- [Isogeny Gate](https://systemslibrarian.github.io/crypto-lab-isogeny-gate/) — Advanced. Walk graphs of related elliptic curves with a toy CSIDH, see the Castryck-Decru break of SIDH, and follow ongoing SQIsign research, keeping mathematical assumptions apart from implementation leakage.
- [MPCitH Sign](https://systemslibrarian.github.io/crypto-lab-mpcith-sign/) — Advanced. Build post-quantum signatures by running a secure computation 'in the head': secret shares, SHA-256 commitments, Merkle proofs and Fiat-Shamir challenges, over a toy PERK-style problem.
- [Dilithium Reject](https://systemslibrarian.github.io/crypto-lab-dilithium-reject/) — Advanced. Watch ML-DSA throw away and retry signatures that would leak information about the key: live acceptance histograms, why each attempt was rejected, and the signing-time cost that keeps lattice signatures secure.
- [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/) — Beginner. The planning side of harvest-now-decrypt-later: which systems would be exposed once a quantum computer can break their keys, what each year of delay costs, and how far a real migration actually gets.
- [HAWK](https://systemslibrarian.github.io/crypto-lab-hawk/) — Advanced. A case study of the HAWK signature: integer reference signing and verification, discrete Gaussian sampling, and its July 2026 withdrawal from NIST's additional-signatures process.
- [Hybrid Sign](https://systemslibrarian.github.io/crypto-lab-hybrid-sign/) — Advanced. Sign with Ed25519 and ML-DSA-65 together using an older draft-16 combiner. RFC 10073 is now published; this demo does not claim to conform to it.
- [NTRU Classic](https://systemslibrarian.github.io/crypto-lab-ntru-classic/) — Advanced. The original 1996 NTRU lattice cryptosystem, with its polynomial arithmetic built from scratch, and the historical path from classic NTRU to today's post-quantum designs.
- [PQ Rotation](https://systemslibrarian.github.io/crypto-lab-pq-rotation/) — Intermediate. Plan a post-quantum migration that treats recorded-traffic secrecy and signing risk separately. Test hybrid certificate checks, deadlines, gradual canary rotation and rollback.
- [PQ TLS Handshake](https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/) — Advanced. The hybrid post-quantum TLS key exchange X25519MLKEM768, with teaching Hello messages, TLS 1.3 handshake-secret derivation and a size comparison with classical X25519.
- [Scloud+ Vault](https://systemslibrarian.github.io/crypto-lab-scloud-vault/) — Advanced. China's cautious LWE-based key exchange with small ternary secrets and BW32 lattice coding, in a faithful but simplified browser model of the ePrint 2024/1306 design.
- [Threshold ML-DSA](https://systemslibrarian.github.io/crypto-lab-threshold-mldsa/) — Advanced. A two-party demo where two signers together produce a real FIPS 204 ML-DSA signature. That the key is never rebuilt is illustrated, not enforced.
- [PQ Families](https://systemslibrarian.github.io/crypto-lab-pq-families/) — Advanced. Five families of post-quantum math compared: their assumptions, representative sizes, and where each scheme stands. HQC is selected but not yet standardized; Rainbow and SIKE were broken, while other multivariate and isogeny schemes remain research.
- [E91](https://systemslibrarian.github.io/crypto-lab-e91/) — Advanced. Simulate E91 entanglement-based key distribution, estimate a CHSH Bell statistic, and see how biased selection of coincidences can mislead a Bell check. The model does not prove finite-key or device-independent security.
- [Hybrid Guide](https://systemslibrarian.github.io/crypto-lab-hybrid-guide/) — Intermediate. Simulate one half of a hybrid key exchange being broken, then run a real X25519 public-input collision and compare deriving keys from secrets only versus binding the context. ML-KEM remains a model.
- [Multivariate UOV](https://systemslibrarian.github.io/crypto-lab-multivariate/) — Advanced. A real Unbalanced Oil-and-Vinegar signature over GF(256) signs and verifies in your browser: fixing the vinegar variables turns the hard equations into a linear solve. Plus the 2022 Beullens attack that broke Rainbow.
- [MAYO Seal](https://systemslibrarian.github.io/crypto-lab-mayo-seal/) — Advanced. Run real MAYO key generation, signing and verification over GF(16), and step through how an oil space too small to invert becomes solvable once several copies of the map are combined.
- [Hybrid PQC](https://systemslibrarian.github.io/crypto-lab-hybrid-pqc/) — Advanced. Compare classical, post-quantum and hybrid key exchange and signatures. Break one half to test whether session keys or new forged messages fall; same-message strong unforgeability is a separate limitation. Real X25519, ML-KEM-768, Ed25519 and ML-DSA-65. No backend.
- [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/) — Advanced. Real ML-KEM-768 decapsulation never fails loudly. Flip one ciphertext bit and watch a program that ignores the return code or skips key confirmation turn implicit rejection into an oracle.
- [Isogeny Atlas](https://systemslibrarian.github.io/crypto-lab-isogeny-atlas/) — Advanced. A real supersingular isogeny graph over GF(431²), computed live from the modular polynomials, with the seven open problems of isogeny cryptography drawn as paths, cycles and endomorphisms.
- [Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/) — Advanced. The lattice picture underneath ML-KEM and ML-DSA: drag basis vectors through SVP and CVP, step Gauss and LLL, then run toy Kyber and Dilithium end to end.
- [Simon's Period](https://systemslibrarian.github.io/crypto-lab-simon-period/) — Advanced. Simon's quantum algorithm, simulated exactly, finds a hidden XOR period in O(n) queries, then uses it to predict an Even-Mansour ciphertext and forge a CBC-MAC tag.
- [Point Ledger](https://systemslibrarian.github.io/crypto-lab-point-ledger/) — Advanced. Estimates of the quantum resources needed to attack secp256k1, a classical multiplication dialog, and where fuzz-test evidence stops supporting a Fiat-Shamir soundness claim.
- [PQ Chooser](https://systemslibrarian.github.io/crypto-lab-pq-chooser/) — Advanced. Set your constraints and get a shortlist of post-quantum schemes the browser can actually execute and measure; displayed sizes come from real runs. A separate note explains why the NIST-selected code-based KEM, HQC, is outside that measured shortlist.
- [What Is PQC](https://systemslibrarian.github.io/crypto-lab-what-is-pqc/) — Beginner. Runs a real ML-KEM-768 exchange beside a real X25519 one and measures their key-agreement messages: 2,272 bytes for ML-KEM-768 and 64 for X25519. The two exchanges rely on different hard problems.
- [Rank Metric](https://systemslibrarian.github.io/crypto-lab-rank-metric/) — Advanced. Turn GF(16)⁴ vectors into binary matrices, compare Hamming and rank weight, exhaust a [4,2,3] Gabidulin code, then run radius-one correction, refusal, miscorrection and every rank-two error.

### Cryptanalysis (59)

Attacks: side channels, padding and timing oracles, fault injection and protocol composition flaws.

- [Compression Leak](https://systemslibrarian.github.io/crypto-lab-compression-leak/) — Intermediate. Compress a secret next to a guess the attacker controls, then encrypt it with AES-GCM. Watch real ciphertext lengths leak the secret, and see how compressing them separately changes the leak.
- [Corrupted Oracle](https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/) — Advanced. Run four randomness tests on three generators, including a simplified model of the backdoored Dual_EC. A predictable sample can pass all four tests, and a random sample can fail one.
- [Misty Lens](https://systemslibrarian.github.io/crypto-lab-misty-lens/) — Advanced. Run the MISTY1 cipher and KASUMI, the mobile-network cipher built from it, side by side. See what changed between them, then run the seven-round related-key sandwich distinguisher in the page.
- [Export Grade](https://systemslibrarian.github.io/crypto-lab-export-grade/) — Intermediate. Run real TETRA TEA1 radio encryption, watch its 80-bit key get cut to a 32-bit register, and recover that register in a browser-sized search. Then scale your browser's speed to 80- and 128-bit keys beside published attacks on full AES.
- [Model Breach](https://systemslibrarian.github.io/crypto-lab-model-breach/) — Intermediate. A case study on the HiAE cipher: see how candidate enumeration, meet-in-the-middle and guess-and-determine attacks recover its internal state when the assumed threat model drifts from how it is deployed.
- [Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/) — Advanced. Learn differential cryptanalysis on a toy cipher: compare public estimates with instructor-only trails, collect pairs, and recover the last round key. Then verify equivalent FEAL-4 round keys on fresh blocks without recovering its master key.
- [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/) — Beginner. Remove the post-quantum option from a TLS 1.3 hello and watch two post-quantum-capable sides fall back to classical X25519. Then turn on the Finished check and watch the handshake catch the same trick.
- [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/) — Intermediate. Recover a secret message byte by byte just by asking whether its padding was valid: Vaudenay's 2002 attack on real AES-CBC, with the related ASP.NET, Lucky Thirteen and POODLE attacks.
- [Timing Oracle](https://systemslibrarian.github.io/crypto-lab-timing-oracle/) — Advanced. Measure real timing leaks in your browser: string comparison, HMAC checking, RSA private-key bits and cache timing.
- [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/) — Intermediate. Reuse a nonce in AES-GCM and watch an attacker recover the keystream and the GHASH authentication key. Then see how AES-GCM-SIV (RFC 8452) builds a synthetic IV that limits the damage from the same mistake.
- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/) — Intermediate. Safe building blocks put together the wrong way can break everything: MAC-then-encrypt versus encrypt-then-MAC, the padding oracle, CRIME, and the composition failures that shaped TLS 1.3.
- [Lattice Fault](https://systemslibrarian.github.io/crypto-lab-lattice-fault/) — Advanced. Simulated attacks on lattice post-quantum code: power leakage, a fault that skips rejection sampling, KyberSlash timing, and a loop-abort fault recovering one secret polynomial in a signing model. Some arithmetic is real; full ML-KEM and ML-DSA are not.
- [LLL Break](https://systemslibrarian.github.io/crypto-lab-lll-break/) — Advanced. Watch lattice reduction (LLL and a toy BKZ) at work, then build, decrypt and break a toy Merkle–Hellman knapsack with Lagarias and Odlyzko's original lattice attack.
- [HQC Timing Break](https://systemslibrarian.github.io/crypto-lab-hqc-timing-break/) — Advanced. A cache-channel simulation inspired by HQC decryption-oracle attacks, using a repetition-code stand-in to compare majority and reliability-weighted bit recovery. No full HQC decoder or target-hardware timing measurements.
- [KyberSlash](https://systemslibrarian.github.io/crypto-lab-kyberslash/) — Advanced. KyberSlash timing attacks on ML-KEM: secret-dependent division, the vulnerable compression code, the Barrett-reduction fix, and a live attack simulation.
- [Nonce Lattice](https://systemslibrarian.github.io/crypto-lab-nonce-lattice/) — Advanced. What leaking part of an ECDSA nonce means, on secp256k1 and P-256. Classroom presets supply exact nonce bits and contrast that model with nonce reuse and deterministic signing.
- [Ciphertext Mirror](https://systemslibrarian.github.io/crypto-lab-ciphertext-mirror/) — Advanced. An ML-KEM side-channel walkthrough: manipulate ciphertexts through the Fujisaki-Okamoto transform, see LDPC decoder behavior, and how NTT blinding defends against it.
- [HQC Timing](https://systemslibrarian.github.io/crypto-lab-hqc-timing/) — Advanced. A synthetic timing model inspired by HQC's historical BCH decoder, whose run time depended on the error weight. Compare timing distributions with and without that weight-dependent term.
- [JWT Forge](https://systemslibrarian.github.io/crypto-lab-jwt-forge/) — Beginner. Compare a vulnerable and a hardened demo JWT verifier on signatures and time claims. Issuer, audience, token type, replay and permissions are left to the application's own policy.
- [LWE Hints](https://systemslibrarian.github.io/crypto-lab-lwe-hints/) — Advanced. Count how many leaked hints it takes to break an LWE lattice problem with sparse ternary secrets, recover a toy secret from real hints, and test the Gaussian assumption against sampled data (ePrint 2026/1081).
- [Syndrome Drain](https://systemslibrarian.github.io/crypto-lab-syndrome-drain/) — Advanced. Code-based key exchanges fall below NIST Level 1 when one public key serves many session keys. Run a toy decode-one-of-many search, watch the measured work fall as √D, and work out when to rotate keys.
- [Broken Trust](https://systemslibrarian.github.io/crypto-lab-broken-trust/) — Advanced. Leak one bit of ML-DSA's per-signature masking randomness and finding the secret subkey becomes a hill to roll down, with no lattice reduction. Watch a toy version descend beside real-scale numbers from ePrint 2026/472.
- [Timing Side-Channel](https://systemslibrarian.github.io/crypto-lab-timing-sidechannel/) — Advanced. Recover a hidden secret one byte at a time from an early-exit comparison, then watch a constant-time compare flatten the leak. Real performance.now() measurements. No backend.
- [Time Trust](https://systemslibrarian.github.io/crypto-lab-time-trust/) — Beginner. Move a simulated clock and watch certificate expiry, JWT expiry and the TOTP code window change. New submissions use the current clock; earlier results keep the clock used for their verdict.
- [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/) — Intermediate. Reuse a nonce in AES-CTR, AES-GCM and ChaCha20-Poly1305 and see keystream reuse and authenticated-mode forgery under each construction's stated condition. Then write and measure a Python AES-CTR distinguisher in the Challenge; a distinct-nonce control stays near chance.
- [Entropy Collapse](https://systemslibrarian.github.io/crypto-lab-entropy-collapse/) — Intermediate. Restore two copies of a VM snapshot and watch an honest, standards-conformant random generator (HMAC_DRBG) produce identical session keys in both. The seed, not the generator, decides everything.
- [Salamander](https://systemslibrarian.github.io/crypto-lab-salamander/) — Advanced. Build one AES-GCM ciphertext that decrypts to two different valid messages under two different keys. Both tags verify, because authenticated encryption never promised they couldn't.
- [Frozen Heart](https://systemslibrarian.github.io/crypto-lab-frozen-heart/) — Advanced. Forge a Schnorr zero-knowledge proof the real verifier accepts — because the Fiat-Shamir challenge hash left one transcript field out of its input.
- [Power Trace](https://systemslibrarian.github.io/crypto-lab-power-trace/) — Advanced. Recover an AES-128 key byte from simulated power traces. Correlation and differential power analysis use real statistics on modeled leakage; the JavaScript AES is not constant-time. An idealized AES table cache-line observation leaves 16 candidates without measuring browser hardware leakage.
- [Protocol Checker](https://systemslibrarian.github.io/crypto-lab-protocol-checker/) — Advanced. Check whether a protocol keeps a secret, in a finite symbolic model: compare Needham–Schroeder before and after Lowe's repair. The search may find an attack trace, exhaust the model, or stop inconclusively at the state cap.
- [Syndrome Hints](https://systemslibrarian.github.io/crypto-lab-syndrome-hints/) — Advanced. Run Prange and Stern decoding on toy code-based problems, add leaked hints, and watch the modeled work factor fall. The cited McEliece and HQC weights play different roles, so this is not a security ranking of real schemes.
- [Encrochat](https://systemslibrarian.github.io/crypto-lab-encrochat/) — Advanced. A real Double Ratchet exchange with a genuinely opaque wire, then a modelled endpoint implant reads the plaintext anyway. The cryptography held; it did not matter.
- [Ablation Wire](https://systemslibrarian.github.io/crypto-lab-ablation-wire/) — Intermediate. The 1942 Navajo code-talker stack rebuilt on modern primitives, with every layer independently switchable — turn one off and discover which was actually load-bearing.
- [Matsui Line](https://systemslibrarian.github.io/crypto-lab-matsui-line/) — Advanced. Run linear and differential–linear attacks on a toy cipher: compare trails with key-dependent hulls, join a chosen-difference prefix to a parity suffix, rank a last-round whitening byte, and test a cancelling control.
- [Context Ward](https://systemslibrarian.github.io/crypto-lab-context-ward/) — Intermediate. Seal an AI agent's context window into a SHA-256 hash chain with role-separated HMAC seals and Ed25519 tool attestations, then watch injected content pass every check while the agent is compromised anyway.
- [Masked Core](https://systemslibrarian.github.io/crypto-lab-masked-core/) — Advanced. Compare a finite first-order trial with Boolean masking and a separate second-order leakage model. The measured ranks apply to the simulated leakage, seed, and trace budget.
- [GGH Trapdoor](https://systemslibrarian.github.io/crypto-lab-ggh-trapdoor/) — Advanced. Two bases for one lattice: rounding with the private basis reliably recovers the message here, and the skewed public basis can also succeed for some errors. Two attacks then read the secret off the shape of GGH's own randomness.
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/) — Intermediate. Seven classical factoring methods run on the same integer. Some benefit from special prime choices. A successful split on a small example can also occur with independently chosen primes.
- [Glass Box](https://systemslibrarian.github.io/crypto-lab-glass-box/) — Advanced. Chow-style white-box AES-128 hides your key inside 2,032 encoded lookup tables, then two attacks get it out: differential computation analysis reads the key from execution traces, and BGE step A1 strips the encodings.
- [Return Path](https://systemslibrarian.github.io/crypto-lab-return-path/) — Advanced. Impossible-differential and boomerang attacks on the same toy cipher as Biham Lens, with DDT and BCT tables computed live, an adaptive chosen-ciphertext oracle, and a one-way-impossible crossing that every round trip closes.
- [SAT Break](https://systemslibrarian.github.io/crypto-lab-sat-break/) — Advanced. Encode a toy cipher as Boolean clauses, recover consistent keys with a real SAT solver, and test how observations, withheld pairs, and equivalent keys limit the claim.
- [WEP Crack](https://systemslibrarian.github.io/crypto-lab-wep-crack/) — Intermediate. Run real RC4 inside WEP, watch IVs repeat, forge a message by repairing its CRC-32 checksum, and attempt bounded PTW key recovery using only traffic generated in the browser.
- [LFSR Forge](https://systemslibrarian.github.io/crypto-lab-lfsr-forge/) — Intermediate. Fit and verify LFSR recurrences, recover tiny Geffe states, inspect real Trivium clocking, audit editable Boolean combiners, execute toy-oracle cube sums that recover affine superpolys, and trace reverse-engineered historical A5/1 majority clocking with a bounded leaked-state completion.
- [RSA Small Roots](https://systemslibrarian.github.io/crypto-lab-rsa-small-roots/) — Advanced. Recover textbook RSA secrets three ways: lattice small roots from a known start of the message, rebuilding a prime from its high bits, and Wiener's attack on a small private exponent, each with exact public verification.
- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/) — Intermediate. Compare public Jacobi symbols with private residue classes, factor using a Rabin square-root oracle, and run BBS random bits and Blum–Goldwasser encryption with rewind, disclosure, reuse and malleability controls.
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/) — Intermediate. Find shortened-hash collisions, test an insecure hash-then-MAC composition, and measure chain and salt tradeoffs. Compare attacker-chosen public hash-table buckets with a secret keyed map.
- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/) — Intermediate. Recover discrete logarithms with generic, smooth-order, index-calculus and Cheon q-1 methods across finite fields and a toy curve, including a validated static Diffie-Hellman oracle.
- [Next Number](https://systemslibrarian.github.io/crypto-lab-next-number/) — Advanced. Predict a generator's next output: read a toy LCG off its own recurrence, recover Java's 48-bit state from two ints, then lift a 512-bit truncated LCG with lattice reduction.
- [DVD Scramble](https://systemslibrarian.github.io/crypto-lab-dvd-scramble/) — Intermediate. Break the DVD Content Scrambling System built from two LFSRs: guess the smaller register, let algebra fix the rest, try all 65,536 seeds against known bytes, then confirm the key on 32 unseen ones.
- [Twist Trap](https://systemslibrarian.github.io/crypto-lab-twist-trap/) — Advanced. Send points that are not on the curve: five twist queries and the Chinese remainder theorem (CRT) recover a scalar when twist validation is off, and an order-four point leaks a bit until the scalar is clamped.
- [SAML Binding](https://systemslibrarian.github.io/crypto-lab-saml-binding/) — Advanced. Sign a synthetic SAML login response, then watch a genuine XML signature verify while a vulnerable consumer authorizes from the wrong assertion. Compare bound-element verification, profile checks, replay state and negative controls.
- [Weak Curves](https://systemslibrarian.github.io/crypto-lab-weak-curves/) — Advanced. Two curve choices that collapse the discrete log: an anomalous curve falls to Smart's lift, and a supersingular one reduces through the Tate pairing into F_p-squared, where baby-step giant-step finishes it.
- [Tropical Exchange](https://systemslibrarian.github.io/crypto-lab-tropical-exchange/) — Advanced. Run the Grigoriev-Shpilrain tropical matrix exchange at its designers' parameters, then recover the shared key from the public messages alone — twice, by the one-line heuristic and by cover-and-inequalities.
- [Subverted Cipher](https://systemslibrarian.github.io/crypto-lab-subverted-cipher/) — Intermediate. An AES-CTR encryptor that decrypts correctly and can pass the checks shown in the lab, while handing its key to whoever holds the subversion key — by IV replacement, then one biased bit at a time.
- [Noisy Parity](https://systemslibrarian.github.io/crypto-lab-noisy-parity/) — Advanced. Run HB and HB+ over Learning Parity with Noise, break HB as a malicious reader, then read the HB+ key one accept-or-reject at a time as the man-in-the-middle its proof never modelled.
- [Cold Boot](https://systemslibrarian.github.io/crypto-lab-cold-boot/) — Intermediate. Recover a key after power loss: a real AES-128 key schedule decayed the way DRAM fades, then rebuilt from the damaged image alone at 15% and 30% decay, with no plaintext and no ciphertext.
- [Pseudorandom Code](https://systemslibrarian.github.io/crypto-lab-pseudorandom-code/) — Advanced. A pseudorandom error-correcting code: Christ and Gunn's zero-bit LDPC construction beside its 2025 weak-key distinguisher, where the randomness tests pass and the public key alone still gives the codewords away.
- [PUF Gate](https://systemslibrarian.github.io/crypto-lab-puf-gate/) — Intermediate. Measure reliability and uniqueness in a simulated arbiter PUF, then compare them with a model’s accuracy on fresh challenges. Explore how noise and XOR composition change those measurements.
- [Enclave Breach](https://systemslibrarian.github.io/crypto-lab-enclave-breach/) — Intermediate. Compare page-fault traces from two programs that compute the same result inside a modelled enclave. See which access patterns vary with the secret and which stay fixed.

### Historical & Steganography (7)

Historical ciphers and steganography.

- [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/) — Beginner. Try classic ciphers from Atbash to Vigenère, then compare modern AES-256-GCM. Encrypt, decrypt, rank every affine key, and recover keys from a few known letter pairs.
- [Stego Suite](https://systemslibrarian.github.io/crypto-lab-stego-suite/) — Beginner. Hide a message in an image three ways (LSB, DCT and adaptive) and try to detect it with a chi-squared test. Optional passphrase encryption records its key-derivation version and warns about older images.
- [J-UNIWARD](https://systemslibrarian.github.io/crypto-lab-j-uniward/) — Advanced. A foundational benchmark for hiding data in JPEG images: J-UNIWARD scores where a change is least noticeable and embeds there. It does not measure detector success or prove the hiding is undetectable.
- [Enigma Forge](https://systemslibrarian.github.io/crypto-lab-enigma-forge/) — Beginner. A full mechanical Enigma with double-stepping rotors, plugboard and reflector, plus the Bombe's crib-based break, which exploits the flaw that no letter ever encrypts to itself.
- [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/) — Beginner. Encrypt with repeating-key Vigenère, then use Kasiski, coincidence counts and letter-frequency scores to propose keys. Check a claimed break against the real answer; a high English score alone can be wrong.
- [Regex Veil — FTE](https://systemslibrarian.github.io/crypto-lab-fte/) — Advanced. Disguise encrypted traffic as text a firewall's DPI rule accepts: compile a regex, count its length-n strings exactly, and encipher real AES-CTR bytes into them with FF1. A substitution attack proves nothing is authenticated.
- [Covert Channel Studio](https://systemslibrarian.github.io/crypto-lab-covert-channel-studio/) — Advanced. The same bits sent eleven hidden ways, from DNS labels and ICMP echoes to timing gaps, packet order and cache lines, each scored by a cited detector. A warden then closes several while their anomaly score falls, leaving no record.
