<!-- Markdown form of https://crypto-lab.systemslibrarian.dev/teach/, generated from the page by tools/findability.js. -->

_Teach with Crypto Lab — Crypto Lab · https://crypto-lab.systemslibrarian.dev/teach/_

For educators

# Teach with Crypto Lab

Course modules, worksheets and citation details for instructors who want to use Crypto Lab exhibits in class. Nothing here needs an account.

- [Who this is for](https://crypto-lab.systemslibrarian.dev/teach/#who)
- [Modules](https://crypto-lab.systemslibrarian.dev/teach/#modules)
- [Challenges](https://crypto-lab.systemslibrarian.dev/teach/#challenges)
- [For your syllabus](https://crypto-lab.systemslibrarian.dev/teach/#syllabus)
- [How exhibits are checked](https://crypto-lab.systemslibrarian.dev/teach/#checks)
- [Accessibility](https://crypto-lab.systemslibrarian.dev/teach/#accessibility)
- [Privacy and data](https://crypto-lab.systemslibrarian.dev/teach/#privacy)
- [How to cite](https://crypto-lab.systemslibrarian.dev/teach/#cite)
- [Continue exploring](https://crypto-lab.systemslibrarian.dev/teach/#related)
- [Tell us, or ask for a module](https://crypto-lab.systemslibrarian.dev/teach/#contact)

## Who this is for

Instructors in computer science, security and information science who want students to see a cryptographic mechanism work, and fail, rather than read about it. Each exhibit isolates one idea and runs in the browser; the modules below group a few of them into a sequence that fits one or two class meetings.

If you are learning on your own, the [catalog’s learning paths](https://crypto-lab.systemslibrarian.dev/#learning-paths-band) are built for you. Modules are built for a course: each one states its audience, prerequisites and outcomes, and gives discussion questions and public instructor notes.

## Modules

This is a menu, not a curriculum. Take one module, take one exhibit from a module, or reorder them to fit your course. Class times are estimates for the core sequence; extensions are optional.

An exhibit taken on its own is still a whole thing to assign: it has its own address to link or paste into a syllabus, and its own citation.

### [Security & symmetric encryption](https://crypto-lab.systemslibrarian.dev/teach/symmetric/)

Fits the modes-of-operation and misuse week of an upper-division applied-cryptography or computer-security course. About 87 minutes of core lab time: two 50-minute meetings with little slack, or two 75-minute meetings comfortably. An introductory security unit that stops after AES Modes is a different, shorter assignment — not this module with the last two exhibits skipped mid-sequence. **Audience:** Upper-division undergraduate computer science and security students, and motivated newcomers already comfortable with XOR, hexadecimal, and AES as a keyed function on 16-byte blocks. An introductory security course can take Hidden Bit, OTP Vault, and AES Modes as a one-meeting cut; Padding Oracle and Nonce Collision assume that cut has already happened. **Exhibits:** Hidden Bit · OTP Vault · AES Modes · Padding Oracle · Nonce Collision **Class time:** about 87 minutes for the core sequence **Worksheets:** AES Modes · Hidden Bit · Nonce Collision · OTP Vault · Padding Oracle

### [Public-key & signatures](https://crypto-lab.systemslibrarian.dev/teach/public-key/)

Fits the public-key unit of an undergraduate computer security, network security, or applied cryptography course. The nonce-lattice extension suits a cryptanalysis elective or an advanced assignment for students comfortable with vectors and bases. **Audience:** Upper-division undergraduate CS and security students, and motivated newcomers, meeting public-key encryption and digital signatures with the math worked on small numbers before real key sizes appear. **Exhibits:** Educational RSA · RSA Forge · Point Arithmetic · ECDSA Forge · Nonce Lattice extension **Class time:** about 107 minutes for the core sequence **Worksheets:** Point Arithmetic · ECDSA Forge · Nonce Lattice · Educational RSA · RSA Forge

### [Key exchange & secure channels](https://crypto-lab.systemslibrarian.dev/teach/key-exchange/)

Fits the key-exchange or TLS unit of an undergraduate computer networking, network security, or introductory cryptography course. The extension exhibit suits an upper-level security or formal-methods course that introduces symbolic protocol analysis. **Audience:** Undergraduate computer science, networking, and security students, and motivated newcomers, who can follow modular arithmetic and want to see how two parties agree on a key over an open network and what stops an attacker from sitting in the middle. **Exhibits:** DH MITM · TLS Handshake · Downgrade Wire · Protocol Checker extension **Class time:** about 64 minutes for the core sequence **Worksheets:** DH MITM · Downgrade Wire · Protocol Checker · TLS Handshake

### [Post-quantum transition](https://crypto-lab.systemslibrarian.dev/teach/post-quantum/)

Upper-division undergraduate or graduate courses in computer security, applied cryptography or network security, covering the quantum threat to public-key cryptography and the move to ML-KEM and hybrid key exchange. About 117 minutes of core lab time: two meetings of 75 minutes, or three of 50 — not two of 50, which it overruns. **Audience:** Upper-division undergraduate or graduate security students, including motivated newcomers to quantum algorithms and lattice-based cryptography. **Exhibits:** Shor · Grover · Lattice Gentle · Kyber Vault · Hybrid Wire · Harvest Vault extension **Class time:** about 117 minutes for the core sequence **Worksheets:** Grover · Harvest Vault · Hybrid Wire · Kyber Vault · Lattice Gentle · Shor

### [Library privacy, for iSchools](https://crypto-lab.systemslibrarian.dev/teach/library-privacy/)

Fits an undergraduate or graduate LIS course on information ethics, privacy, or library systems and technology, as a two-meeting unit: about 69 minutes of core lab time, which fits two 50-minute meetings with room to discuss, while a single meeting works only in a 75-minute slot and leaves almost none. The shelf-oracle extension suits students who also take a technical or information-security elective. **Audience:** Library and information science students in an iSchool, with no mathematics or cryptography background, who need to reason about who can learn what about a patron from a catalog search, a request log, or a published statistic. **Exhibits:** Patron Shield · Blind Relay · DP Noise · Shelf Oracle extension **Class time:** about 69 minutes for the core sequence **Worksheets:** Blind Relay · DP Noise · Patron Shield · Shelf Oracle

## Challenges

Students write Python for a lab’s stated task and test it in the browser. The verified panels below are grouped by the kind of task; each link opens the lab’s Challenge directly.

### Distinguish

Guess a hidden bit using the game’s permitted oracle queries.

- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/#challenge) Intermediate
- [Blind Relay](https://systemslibrarian.github.io/crypto-lab-blind-relay/#challenge) Advanced
- [Card Trick](https://systemslibrarian.github.io/crypto-lab-card-trick/#challenge) Advanced
- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/#challenge) Advanced
- [Covert Channel Studio](https://systemslibrarian.github.io/crypto-lab-covert-channel-studio/#challenge) Advanced
- [DC-net](https://systemslibrarian.github.io/crypto-lab-dc-net/#challenge) Intermediate
- [Dilithium Reject](https://systemslibrarian.github.io/crypto-lab-dilithium-reject/#challenge) Advanced
- [DP Noise](https://systemslibrarian.github.io/crypto-lab-dp-noise/#challenge) Advanced
- [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/#challenge) Intermediate
- [ElGamal Plain](https://systemslibrarian.github.io/crypto-lab-elgamal-plain/#challenge) Intermediate
- [Enclave Breach](https://systemslibrarian.github.io/crypto-lab-enclave-breach/#challenge) Intermediate
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/#challenge) Advanced
- [ORAM Vault](https://systemslibrarian.github.io/crypto-lab-oram-vault/#challenge) Advanced
- [OT Gate](https://systemslibrarian.github.io/crypto-lab-ot-gate/#challenge) Advanced
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/#challenge) Intermediate
- [Patron Shield](https://systemslibrarian.github.io/crypto-lab-patron-shield/#challenge) Advanced
- [Privacy Pass](https://systemslibrarian.github.io/crypto-lab-privacy-pass/#challenge) Advanced
- [Pseudorandom Code](https://systemslibrarian.github.io/crypto-lab-pseudorandom-code/#challenge) Advanced
- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/#challenge) Intermediate
- [Ring Sign](https://systemslibrarian.github.io/crypto-lab-ring-sign/#challenge) Intermediate
- [Shadow Vault](https://systemslibrarian.github.io/crypto-lab-shadow-vault/#challenge) Intermediate
- [Split Point](https://systemslibrarian.github.io/crypto-lab-split-point/#challenge) Advanced
- [Stego Suite](https://systemslibrarian.github.io/crypto-lab-stego-suite/#challenge) Beginner
- [Subliminal Channels](https://systemslibrarian.github.io/crypto-lab-subliminal-channels/#challenge) Advanced
- [Subverted Cipher](https://systemslibrarian.github.io/crypto-lab-subverted-cipher/#challenge) Intermediate
- [Token Tell](https://systemslibrarian.github.io/crypto-lab-token-tell/#challenge) Intermediate
- [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/#challenge) Intermediate
- [SPDZ Forge](https://systemslibrarian.github.io/crypto-lab-spdz-forge/#challenge) Advanced

### Forge

Create a fresh forgery accepted by the game.

- [Babel Hash](https://systemslibrarian.github.io/crypto-lab-babel-hash/#challenge) Intermediate
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/#challenge) Intermediate
- [HPKE Envelope](https://systemslibrarian.github.io/crypto-lab-hpke-envelope/#challenge) Intermediate
- [Jevil](https://systemslibrarian.github.io/crypto-lab-jevil/#challenge) Intermediate
- [JWT Forge](https://systemslibrarian.github.io/crypto-lab-jwt-forge/#challenge) Intermediate
- [LMS Ledger](https://systemslibrarian.github.io/crypto-lab-lms-ledger/#challenge) Intermediate
- [LMS/XMSS](https://systemslibrarian.github.io/crypto-lab-lms-xmss/#challenge) Intermediate
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/#challenge) Intermediate
- [MPCitH Sign](https://systemslibrarian.github.io/crypto-lab-mpcith-sign/#challenge) Advanced
- [Multivariate UOV](https://systemslibrarian.github.io/crypto-lab-multivariate/#challenge) Advanced
- [MuSig Gate](https://systemslibrarian.github.io/crypto-lab-musig-gate/#challenge) Intermediate
- [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/#challenge) Intermediate
- [Paillier Gate](https://systemslibrarian.github.io/crypto-lab-paillier-gate/#challenge) Advanced
- [Pairing Gate](https://systemslibrarian.github.io/crypto-lab-pairing-gate/#challenge) Advanced
- [Poly1305 MAC](https://systemslibrarian.github.io/crypto-lab-poly1305-mac/#challenge) Advanced
- [Regex Veil — FTE](https://systemslibrarian.github.io/crypto-lab-fte/#challenge) Advanced
- [SM9 Forge](https://systemslibrarian.github.io/crypto-lab-sm9-forge/#challenge) Advanced
- [SPHINCS+ Ledger](https://systemslibrarian.github.io/crypto-lab-sphincs-ledger/#challenge) Advanced
- [STARK Tower](https://systemslibrarian.github.io/crypto-lab-stark-tower/#challenge) Advanced
- [Stream Ward](https://systemslibrarian.github.io/crypto-lab-stream-ward/#challenge) Intermediate
- [TESLA Broadcast](https://systemslibrarian.github.io/crypto-lab-tesla-broadcast/#challenge) Intermediate
- [WEP Crack](https://systemslibrarian.github.io/crypto-lab-wep-crack/#challenge) Intermediate
- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/#challenge) Advanced
- [AEGIS Gate](https://systemslibrarian.github.io/crypto-lab-aegis-gate/#challenge) Advanced
- [Ed25519 Forge](https://systemslibrarian.github.io/crypto-lab-ed25519-forge/#challenge) Beginner
- [Fold Gate](https://systemslibrarian.github.io/crypto-lab-fold-gate/#challenge) Advanced
- [Frozen Heart](https://systemslibrarian.github.io/crypto-lab-frozen-heart/#challenge) Advanced
- [Merkle Vault](https://systemslibrarian.github.io/crypto-lab-merkle-vault/#challenge) Intermediate
- [Polynomial Forge](https://systemslibrarian.github.io/crypto-lab-polynomial-forge/#challenge) Advanced
- [SAML Binding](https://systemslibrarian.github.io/crypto-lab-saml-binding/#challenge) Advanced
- [Shamir Gate](https://systemslibrarian.github.io/crypto-lab-shamir-gate/#challenge) Advanced
- [Vector Gate](https://systemslibrarian.github.io/crypto-lab-vector-gate/#challenge) Intermediate

### Recover

Recover the key, plaintext or secret named in the task.

- [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/#challenge) Intermediate
- [Air Stream](https://systemslibrarian.github.io/crypto-lab-air-stream/#challenge) Intermediate
- [Ascon](https://systemslibrarian.github.io/crypto-lab-ascon/#challenge) Advanced
- [Bcrypt Forge](https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/#challenge) Intermediate
- [Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/#challenge) Advanced
- [Broken Trust](https://systemslibrarian.github.io/crypto-lab-broken-trust/#challenge) Advanced
- [ChaCha20 Stream](https://systemslibrarian.github.io/crypto-lab-chacha20-stream/#challenge) Intermediate
- [Ciphertext Mirror](https://systemslibrarian.github.io/crypto-lab-ciphertext-mirror/#challenge) Advanced
- [Cold Boot](https://systemslibrarian.github.io/crypto-lab-cold-boot/#challenge) Intermediate
- [Compression Leak](https://systemslibrarian.github.io/crypto-lab-compression-leak/#challenge) Intermediate
- [Curve Lens](https://systemslibrarian.github.io/crypto-lab-curve-lens/#challenge) Intermediate
- [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/#challenge) Beginner
- [Dedup Vault](https://systemslibrarian.github.io/crypto-lab-dedup-vault/#challenge) Advanced
- [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/#challenge) Intermediate
- [DNSSEC Chain](https://systemslibrarian.github.io/crypto-lab-dnssec-chain/#challenge) Intermediate
- [Drift Key](https://systemslibrarian.github.io/crypto-lab-drift-key/#challenge) Advanced
- [DVD Scramble](https://systemslibrarian.github.io/crypto-lab-dvd-scramble/#challenge) Intermediate
- [ECDSA Forge](https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/#challenge) Intermediate
- [Enigma Forge](https://systemslibrarian.github.io/crypto-lab-enigma-forge/#challenge) Beginner
- [Entropy Collapse](https://systemslibrarian.github.io/crypto-lab-entropy-collapse/#challenge) Intermediate
- [Export Grade](https://systemslibrarian.github.io/crypto-lab-export-grade/#challenge) Intermediate
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/#challenge) Intermediate
- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/#challenge) Intermediate
- [Format Ward](https://systemslibrarian.github.io/crypto-lab-format-ward/#challenge) Advanced
- [FROST Threshold](https://systemslibrarian.github.io/crypto-lab-frost-threshold/#challenge) Advanced
- [Function Key](https://systemslibrarian.github.io/crypto-lab-function-key/#challenge) Advanced
- [Garbled Gate](https://systemslibrarian.github.io/crypto-lab-garbled-gate/#challenge) Advanced
- [GGH Trapdoor](https://systemslibrarian.github.io/crypto-lab-ggh-trapdoor/#challenge) Advanced
- [Ghost Commit](https://systemslibrarian.github.io/crypto-lab-ghost-commit/#challenge) Intermediate
- [Glass Box](https://systemslibrarian.github.io/crypto-lab-glass-box/#challenge) Advanced
- [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/#challenge) Beginner
- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/#challenge) Beginner
- [Honey Encryption](https://systemslibrarian.github.io/crypto-lab-honey-encryption/#challenge) Intermediate
- [HQC Timing](https://systemslibrarian.github.io/crypto-lab-hqc-timing/#challenge) Advanced
- [HQC Timing Break](https://systemslibrarian.github.io/crypto-lab-hqc-timing-break/#challenge) Advanced
- [Isogeny Gate](https://systemslibrarian.github.io/crypto-lab-isogeny-gate/#challenge) Advanced
- [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/#challenge) Advanced
- [Kerberos v5](https://systemslibrarian.github.io/crypto-lab-kerberos/#challenge) Intermediate
- [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/#challenge) Advanced
- [KyberSlash](https://systemslibrarian.github.io/crypto-lab-kyberslash/#challenge) Advanced
- [Lattice Fault](https://systemslibrarian.github.io/crypto-lab-lattice-fault/#challenge) Advanced
- [Lattice IBE](https://systemslibrarian.github.io/crypto-lab-lattice-ibe/#challenge) Advanced
- [LLL Break](https://systemslibrarian.github.io/crypto-lab-lll-break/#challenge) Advanced
- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/#challenge) Intermediate
- [Masked Core](https://systemslibrarian.github.io/crypto-lab-masked-core/#challenge) Advanced
- [Matsui Line](https://systemslibrarian.github.io/crypto-lab-matsui-line/#challenge) Advanced
- [McEliece Gate](https://systemslibrarian.github.io/crypto-lab-mceliece-gate/#challenge) Advanced
- [MGM Mode](https://systemslibrarian.github.io/crypto-lab-mgm-mode/#challenge) Advanced
- [Model Breach](https://systemslibrarian.github.io/crypto-lab-model-breach/#challenge) Intermediate
- [Noisy Parity](https://systemslibrarian.github.io/crypto-lab-noisy-parity/#challenge) Advanced
- [Nonce Lattice](https://systemslibrarian.github.io/crypto-lab-nonce-lattice/#challenge) Advanced
- [NTRU Classic](https://systemslibrarian.github.io/crypto-lab-ntru-classic/#challenge) Advanced
- [OPAQUE Gate](https://systemslibrarian.github.io/crypto-lab-opaque-gate/#challenge) Advanced
- [Order Leak](https://systemslibrarian.github.io/crypto-lab-order-leak/#challenge) Intermediate
- [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/#challenge) Intermediate
- [PAKE Gate](https://systemslibrarian.github.io/crypto-lab-pake-gate/#challenge) Advanced
- [Passport Key](https://systemslibrarian.github.io/crypto-lab-passport-key/#challenge) Intermediate
- [Phantom Vault](https://systemslibrarian.github.io/crypto-lab-phantom-vault/#challenge) Advanced
- [Power Trace](https://systemslibrarian.github.io/crypto-lab-power-trace/#challenge) Advanced
- [Proof Tally](https://systemslibrarian.github.io/crypto-lab-proof-tally/#challenge) Advanced
- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/#challenge) Intermediate
- [PSI Gate](https://systemslibrarian.github.io/crypto-lab-psi-gate/#challenge) Advanced
- [Rekey Relay](https://systemslibrarian.github.io/crypto-lab-rekey-relay/#challenge) Advanced
- [Return Path](https://systemslibrarian.github.io/crypto-lab-return-path/#challenge) Advanced
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/#challenge) Intermediate
- [RSA Small Roots](https://systemslibrarian.github.io/crypto-lab-rsa-small-roots/#challenge) Advanced
- [SAT Break](https://systemslibrarian.github.io/crypto-lab-sat-break/#challenge) Advanced
- [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/#challenge) Intermediate
- [Search Vault](https://systemslibrarian.github.io/crypto-lab-search-vault/#challenge) Intermediate
- [Silent Tally](https://systemslibrarian.github.io/crypto-lab-silent-tally/#challenge) Advanced
- [SM2 Forge](https://systemslibrarian.github.io/crypto-lab-sm2-forge/#challenge) Intermediate
- [SPAKE Gate](https://systemslibrarian.github.io/crypto-lab-spake-gate/#challenge) Advanced
- [Syndrome Hints](https://systemslibrarian.github.io/crypto-lab-syndrome-hints/#challenge) Advanced
- [Timing Oracle](https://systemslibrarian.github.io/crypto-lab-timing-oracle/#challenge) Advanced
- [Timing Side-Channel](https://systemslibrarian.github.io/crypto-lab-timing-sidechannel/#challenge) Advanced
- [Tropical Exchange](https://systemslibrarian.github.io/crypto-lab-tropical-exchange/#challenge) Advanced
- [Twist Trap](https://systemslibrarian.github.io/crypto-lab-twist-trap/#challenge) Advanced
- [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/#challenge) Beginner
- [Weak Curves](https://systemslibrarian.github.io/crypto-lab-weak-curves/#challenge) Advanced
- [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/#challenge) Intermediate
- [Adaptor Gate](https://systemslibrarian.github.io/crypto-lab-adaptor-gate/#challenge) Advanced
- [Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/#challenge) Advanced
- [Shor](https://systemslibrarian.github.io/crypto-lab-shor/#challenge) Advanced
- [Simon's Period](https://systemslibrarian.github.io/crypto-lab-simon-period/#challenge) Advanced
- [Predicate Gate](https://systemslibrarian.github.io/crypto-lab-predicate-gate/#challenge) Advanced

### Predict

Make a prediction, run the experiment and explain the result.

- [Corrupted Oracle](https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/#challenge) Advanced
- [DKG Gate](https://systemslibrarian.github.io/crypto-lab-dkg-gate/#challenge) Advanced
- [DRBG Arena](https://systemslibrarian.github.io/crypto-lab-drbg-arena/#challenge) Advanced
- [LFSR Forge](https://systemslibrarian.github.io/crypto-lab-lfsr-forge/#challenge) Intermediate
- [Next Number](https://systemslibrarian.github.io/crypto-lab-next-number/#challenge) Advanced
- [PUF Gate](https://systemslibrarian.github.io/crypto-lab-puf-gate/#challenge) Intermediate
- [VSS Gate](https://systemslibrarian.github.io/crypto-lab-vss-gate/#challenge) Advanced
- [Ablation Wire](https://systemslibrarian.github.io/crypto-lab-ablation-wire/#challenge) Intermediate
- [Accumulator](https://systemslibrarian.github.io/crypto-lab-accumulator/#challenge) Advanced
- [AKE Ladder](https://systemslibrarian.github.io/crypto-lab-ake-ladder/#challenge) Advanced
- [Attestation Gate](https://systemslibrarian.github.io/crypto-lab-attestation-gate/#challenge) Advanced
- [BB84](https://systemslibrarian.github.io/crypto-lab-bb84/#challenge) Advanced
- [Beacon Lock](https://systemslibrarian.github.io/crypto-lab-beacon-lock/#challenge) Advanced
- [BIKE Vault](https://systemslibrarian.github.io/crypto-lab-bike-vault/#challenge) Advanced
- [Blind Sign](https://systemslibrarian.github.io/crypto-lab-blind-sign/#challenge) Advanced
- [Consensus Arena](https://systemslibrarian.github.io/crypto-lab-consensus-arena/#challenge) Intermediate
- [Context Ward](https://systemslibrarian.github.io/crypto-lab-context-ward/#challenge) Intermediate
- [Distance Bounding](https://systemslibrarian.github.io/crypto-lab-distance-bounding/#challenge) Advanced
- [E91](https://systemslibrarian.github.io/crypto-lab-e91/#challenge) Advanced
- [Envelope KMS](https://systemslibrarian.github.io/crypto-lab-envelope-kms/#challenge) Intermediate
- [Exposure Notification](https://systemslibrarian.github.io/crypto-lab-exposure-notification/#challenge) Intermediate
- [FHE Arena](https://systemslibrarian.github.io/crypto-lab-fhe-arena/#challenge) Advanced
- [Grover](https://systemslibrarian.github.io/crypto-lab-grover/#challenge) Advanced
- [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/#challenge) Intermediate
- [Harvest Vault](https://systemslibrarian.github.io/crypto-lab-harvest-vault/#challenge) Intermediate
- [Hostile Paths](https://systemslibrarian.github.io/crypto-lab-hostile-paths/#challenge) Advanced
- [Hybrid Sign](https://systemslibrarian.github.io/crypto-lab-hybrid-sign/#challenge) Advanced
- [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/#challenge) Advanced
- [IBE Gate](https://systemslibrarian.github.io/crypto-lab-ibe-gate/#challenge) Advanced
- [IPsec / IKE](https://systemslibrarian.github.io/crypto-lab-ipsec-ike/#challenge) Advanced
- [KDF Arena](https://systemslibrarian.github.io/crypto-lab-kdf-arena/#challenge) Intermediate
- [Key Lifecycle](https://systemslibrarian.github.io/crypto-lab-key-lifecycle/#challenge) Intermediate
- [Key Mirror](https://systemslibrarian.github.io/crypto-lab-key-mirror/#challenge) Intermediate
- [MLS Group](https://systemslibrarian.github.io/crypto-lab-mls-group/#challenge) Advanced
- [Noise Pipe](https://systemslibrarian.github.io/crypto-lab-noise-pipe/#challenge) Intermediate
- [PKI Chain](https://systemslibrarian.github.io/crypto-lab-pki-chain/#challenge) Advanced
- [PQXDH Wire](https://systemslibrarian.github.io/crypto-lab-pqxdh-wire/#challenge) Advanced
- [Quantum Entropy](https://systemslibrarian.github.io/crypto-lab-quantum-entropy/#challenge) Advanced
- [Ratchet Wire](https://systemslibrarian.github.io/crypto-lab-ratchet-wire/#challenge) Intermediate
- [Reshare Circle](https://systemslibrarian.github.io/crypto-lab-reshare-circle/#challenge) Advanced
- [Sector Vault](https://systemslibrarian.github.io/crypto-lab-sector-vault/#challenge) Advanced
- [Sphinx Mix](https://systemslibrarian.github.io/crypto-lab-sphinx-mix/#challenge) Advanced
- [SSH Handshake](https://systemslibrarian.github.io/crypto-lab-ssh-handshake/#challenge) Intermediate
- [Syndrome Drain](https://systemslibrarian.github.io/crypto-lab-syndrome-drain/#challenge) Advanced
- [Threshold Decrypt](https://systemslibrarian.github.io/crypto-lab-threshold-decrypt/#challenge) Advanced
- [Time Trust](https://systemslibrarian.github.io/crypto-lab-time-trust/#challenge) Intermediate
- [Time-Lock Puzzle](https://systemslibrarian.github.io/crypto-lab-time-lock-puzzle/#challenge) Advanced
- [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/#challenge) Intermediate
- [Verifiable Ballot](https://systemslibrarian.github.io/crypto-lab-verifiable-ballot/#challenge) Advanced
- [Web of Trust](https://systemslibrarian.github.io/crypto-lab-web-of-trust/#challenge) Intermediate
- [WebAuthn](https://systemslibrarian.github.io/crypto-lab-webauthn/#challenge) Intermediate

### Build

Construct an input that meets the task’s stated condition.

- [Attribute Gate](https://systemslibrarian.github.io/crypto-lab-attribute-gate/#challenge) Advanced
- [Bitcoin Wallet](https://systemslibrarian.github.io/crypto-lab-bitcoin-wallet/#challenge) Intermediate
- [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/#challenge) Intermediate
- [Traitor Trace](https://systemslibrarian.github.io/crypto-lab-traitor-trace/#challenge) Advanced
- [VRF Gate](https://systemslibrarian.github.io/crypto-lab-vrf-gate/#challenge) Advanced
- [World Hashes](https://systemslibrarian.github.io/crypto-lab-world-hashes/#challenge) Intermediate
- [Chain of Trust](https://systemslibrarian.github.io/crypto-lab-chain-of-trust/#challenge) Intermediate
- [LtHash](https://systemslibrarian.github.io/crypto-lab-lthash/#challenge) Advanced
- [Merkle Proofs](https://systemslibrarian.github.io/crypto-lab-merkle-proofs/#challenge) Intermediate
- [Prime Witness](https://systemslibrarian.github.io/crypto-lab-prime-witness/#challenge) Intermediate
- [Protocol Checker](https://systemslibrarian.github.io/crypto-lab-protocol-checker/#challenge) Advanced
- [Salamander](https://systemslibrarian.github.io/crypto-lab-salamander/#challenge) Advanced
- [Signed Bytes](https://systemslibrarian.github.io/crypto-lab-signed-bytes/#challenge) Intermediate
- [SNARK Arena](https://systemslibrarian.github.io/crypto-lab-snark-arena/#challenge) Advanced
- [Circuit Gate](https://systemslibrarian.github.io/crypto-lab-circuit-gate/#challenge) Advanced

## Exercise set: security games from CIS 5371

Hidden Bit and MAC Race carry a set of pencil-and-paper security games adapted from V. T. Hoang’s CIS 5371 lecture notes at Florida State University: distinguishing games (PRFs, encryption, collisions) in Hidden Bit, and MAC and ciphertext forgeries in MAC Race, including the NSA’s Dual Counter Mode and the attacks Donescu, Gligor and Wagner published against it in 2001. The lecture notes build on [Mihir Bellare’s public lecture notes and videos](https://cseweb.ucsd.edu/~mihir/teaching.html).

They are designed to run in three steps:

1. **In class, on paper.** Print the student worksheet. Students find the property only the real scheme has, or the forgery it allows, and predict the advantage or success probability before writing any code.
2. **At home, in code.** Students write the attack in Python in the lab’s Challenge panel, or with the take-home Python kit on their own computer, and compare the measured value with their prediction.
3. **Back in class, a demo.** Each program has a “Share my solution” link that carries the code in the part of the address after `#`, which is never sent to a server. Opening it on the classroom computer loads the program without running it.

The worked solutions are public, behind “Show solution” in each lab and in the instructor worksheets: the exercises are practice and participation, not graded assessment.

- Hidden Bit: [the lab](https://systemslibrarian.github.io/crypto-lab-hidden-bit/#challenge) · [student worksheet](https://systemslibrarian.github.io/crypto-lab-hidden-bit/worksheets/) · [instructor worksheet with solutions](https://systemslibrarian.github.io/crypto-lab-hidden-bit/worksheets/instructor.html) · [take-home Python kit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/hidden-bit-python-kit.zip)
- MAC Race: [the lab](https://systemslibrarian.github.io/crypto-lab-mac-race/#challenge) · [student worksheet](https://systemslibrarian.github.io/crypto-lab-mac-race/worksheets/) · [instructor worksheet with solutions](https://systemslibrarian.github.io/crypto-lab-mac-race/worksheets/instructor.html) · [take-home Python kit](https://systemslibrarian.github.io/crypto-lab-mac-race/mac-race-python-kit.zip)
- Dual Counter Mode: P. Donescu, V. D. Gligor and D. Wagner, [“A Note on NSA’s Dual Counter Mode of Encryption”](https://people.eecs.berkeley.edu/~daw/papers/dcm-prelim.pdf) (2001). The mode was designed by M. Boyle and C. Salter (NSA).

Adapted from V. T. Hoang, CIS 5371 lecture notes (FSU).

## Learning paths

The catalog carries [ordered learning paths](https://crypto-lab.systemslibrarian.dev/#learning-paths-band) of its own, on the hub rather than here: Start Here for someone who has met no cryptography, and four subject journeys. They are a different shape from a module — a sequence of whole exhibits to work through alone, with no discussion questions and no instructor notes — and they are assignable as they stand, by linking the path and naming where to stop.

They are not reproduced on this page. A copy would drift from the one the catalog renders, and the catalog is where they are maintained.

## For your syllabus

When assigning an exhibit, link the relevant [classroom correction](https://crypto-lab.systemslibrarian.dev/learn/student-corrections/) alongside it. Each lesson has a direct link to its note.

The verified [Challenges listed above](https://crypto-lab.systemslibrarian.dev/teach/#challenges) start in Python. Each panel includes a quick reference, a starter, a worked solution and a take-home Python kit. Ask students to state their predicted outcome before running their code, then explain what the result does and does not establish.

A line you can paste into a syllabus or an assignment:

Crypto Lab exhibits are teaching demonstrations, not production libraries. Do not use exhibit code to protect real data. https://crypto-lab.systemslibrarian.dev/teach/

## How exhibits are checked

Each exhibit is its own repository and its own site, built and published by its own GitHub Actions workflow. The [lab standard](https://github.com/systemslibrarian/crypto-lab/blob/main/audits/_MASTER-TEMPLATE.md) asks that a lab’s publish step wait for its unit tests, including known-answer tests from the specification it implements, and for a browser test suite, run through Playwright, that includes an automated accessibility scan (axe-core, WCAG 2.1 A and AA rules) of the built site. It also asks for a “claims” suite that checks what a page says against what the page computes.

Practice varies from lab to lab. Reading the workflow files that publish the labs on 2026-09-22, we found that most run both a unit suite and a browser suite, while some run only one of the two. Most test in Chromium only; a few also test in Firefox and WebKit, the engine behind Safari. Many labs have a claims suite and some do not. A green build therefore means different things for different labs.

The [21 October 2026 claims-file census](https://github.com/systemslibrarian/crypto-lab/blob/main/audits/CLAIMS-CENSUS-2026-10-21.md) lists each inspected revision and links to its named claims tests and mutation files. It records file presence, not proof that the tests ran or that mutations were caught. The [accompanying teaching-accuracy review](https://github.com/systemslibrarian/crypto-lab/blob/main/audits/TEACHING-ACCURACY-REVIEW-2026-10-21.md) separates confirmed corrections from limits of the original documentation audit.

What these checks do not establish: that an explanation teaches well, that a lab behaves the same in browsers its tests do not run, how it works with a screen reader or keyboard alone, or that its cryptography is free of mistakes its tests do not cover.

### The worksheet drift check

Once a day, a scheduled job opens the live exhibit behind each worksheet and looks for every control the worksheet names. If one is missing, it opens an issue in this repository naming the worksheet, so a missing control is usually reported within a day of the change going live. It cannot stop a lab from publishing the change, and it cannot confirm that the lab still behaves the way the worksheet describes; it only confirms that the named controls are still on the page.

The pages under /teach/ are generated from data files in this repository, and a check in this repository’s CI fails when a generated page no longer matches its sources.

## Accessibility

### What is tested automatically

- In labs whose workflows include the browser suite, axe-core checks WCAG 2.1 A and AA rules against the built site before it is published, usually in Chromium only. Some labs add their own contrast and non-text checks.
- The catalog page was scanned with axe-core by hand on 2026-09-22, before and after the links to these pages were added; axe reported no violations either time. The catalog page has no automated accessibility check in CI.
- These teaching pages were scanned with axe-core by hand on 2026-09-22 before publication; axe reported no violations. They have no automated accessibility check in CI.

### What is not tested automatically

A full keyboard-only walk through an exhibit, use with a screen reader, zoom and reflow, legibility on a classroom projector, motion and timing in animations, and cognitive load. These need a person.

Passing axe is not conformance. Automated rules find some kinds of barriers and cannot judge many others, so nothing on this site claims conformance with WCAG.

### Reporting a barrier

Open a [teaching material problem](https://github.com/systemslibrarian/crypto-lab/issues/new?template=teaching-material-problem.yml) report and choose “Accessibility barrier”. Say which page or exhibit, which browser, which assistive technology if any, and what got in the way. If a student cannot use GitHub, an instructor can file the report for them.

## Privacy and data

Nothing here requires an account, and there are no class rosters, no grade passback and no hosted answer keys. What follows records what the catalog and these pages actually contacted when they were observed, with the date.

### What these pages contact

**The catalog page (crypto-lab.systemslibrarian.dev)** Observed 2026-09-22 in Chromium, driven by Playwright. Loaded the live page, scrolled to the end, waited for the network to go quiet, and recorded every request, cookie and web-storage key.

- `https://fonts.googleapis.com` — web-font stylesheet
- `https://fonts.gstatic.com` — web-font files
- `https://raw.githubusercontent.com` — the award badge image

- Cookies: none set
- Browser storage: localStorage key "theme", set to "dark" so the page keeps its single dark theme
- Scripts from other origins: none

**These teaching pages (crypto-lab.systemslibrarian.dev/teach/)** Observed 2026-09-22 in Chromium, driven by Playwright. Loaded the live pages with tools/teach-observe.js (the landing page, the symmetric and library-privacy module pages and the Padding Oracle worksheet), scrolled to the end, waited for the network to go quiet, and recorded every request, cookie and web-storage key.

No requests to any other origin.

- Cookies: none set
- Browser storage: none used
- Scripts from other origins: none

### What the exhibits contact

Each exhibit is a separate site on systemslibrarian.github.io and makes its own requests. Some labs load web fonts from Google Fonts. The lab standard has a lab write one localStorage key, `theme`, to keep its single dark theme, and some labs also store settings of their own, such as the last configuration used. Each module page lists what was observed for its exhibits, with the date, once they have been checked.

[Blind Oracle](https://systemslibrarian.github.io/crypto-lab-blind-oracle/) is the exception the catalog itself names: its card says it has a live backend. When its page loads it contacts `https://blind-oracle-api.onrender.com` (a request to /health), and the numbers you encrypt are sent there as ciphertext, with a public evaluation key, for the server to add. Observed 2026-09-22 in Chromium, driven by Playwright; server address read from the lab's .env.production at commit 8dd04f298223.

### Hosting

The catalog, these pages and the exhibits are served by GitHub Pages. For what GitHub records about visitors to Pages sites, see GitHub’s own documentation: [GitHub Pages data collection](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection).

## How to cite

### The collection

APA:

Clark, P. A. (2026). _Crypto Lab: Interactive Browser-Based Cryptography Demonstrations_ (Version 1.0.0) [Computer software]. https://crypto-lab.systemslibrarian.dev/

```
@misc{clark_crypto_lab_2026,
  author       = {Clark, Paul A.},
  title        = {Crypto Lab: Interactive Browser-Based Cryptography Demonstrations},
  year         = {2026},
  version      = {1.0.0},
  howpublished = {\url{https://crypto-lab.systemslibrarian.dev/}},
  note         = {Accessed [date accessed]}
}
```

Reference managers can also read the [CITATION.cff](https://github.com/systemslibrarian/crypto-lab/blob/main/CITATION.cff) file in the repository, and these pages carry Dublin Core and `citation_*` metadata.

### A single exhibit

Exhibits change as they are improved, so the date you used one is what says which version you cite. It is filled in from your device’s clock when the page loads.

Some of these citations carry a year and some do not, and the difference is a record rather than a style. A module pins the exhibit commit its worksheet was checked against; where that commit’s date is recorded here, the citation carries its year. Where it is not yet recorded, the citation has no year field at all — deliberately not n.d., which would claim no date exists for the work. One does: each exhibit is a living page with a history. Omitting a field is honest where asserting an absence is not, and the retrieval date says which version you used either way.

An exhibit used in a course module also carries its citation on the module page, in that exhibit’s own row of the sequence table.

Every exhibit, grouped by the letter its title begins with. Each group lists what it holds, so you can open just the one you need.

Titles beginning A Ablation Wire · Accumulator · Adaptor Gate · AEGIS Gate · AES Anatomy · AES Modes · Agreeing in Public · Air Stream · AKE Ladder · Anamorphic Channel · Ascon · Attestation Gate · Attribute Gate
- Clark, P. A. _Ablation Wire_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ablation-wire/
- Clark, P. A. _Accumulator_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-accumulator/
- Clark, P. A. _Adaptor Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-adaptor-gate/
- Clark, P. A. _AEGIS Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-aegis-gate/
- Clark, P. A. _AES Anatomy_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-aes-anatomy/
- Clark, P. A. (2026). _AES Modes_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-aes-modes/
- Clark, P. A. _Agreeing in Public_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-agreeing-in-public/
- Clark, P. A. _Air Stream_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-air-stream/
- Clark, P. A. _AKE Ladder_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ake-ladder/
- Clark, P. A. _Anamorphic Channel_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-anamorphic/
- Clark, P. A. _Ascon_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ascon/
- Clark, P. A. _Attestation Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-attestation-gate/
- Clark, P. A. _Attribute Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-attribute-gate/

Titles beginning B Babel Hash · BB84 · Bcrypt Forge · Beacon Lock · Biham Lens · BIKE Vault · Bitcoin Script · Bitcoin Wallet · Blind Hello · Blind Oracle · Blind Relay · Blind Sign · Boolean Function Bench · Broken Trust · Bulletproofs
- Clark, P. A. _Babel Hash_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-babel-hash/
- Clark, P. A. _BB84_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-bb84/
- Clark, P. A. _Bcrypt Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/
- Clark, P. A. _Beacon Lock_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-beacon-lock/
- Clark, P. A. _Biham Lens_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-biham-lens/
- Clark, P. A. _BIKE Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-bike-vault/
- Clark, P. A. _Bitcoin Script_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-bitcoin-script/
- Clark, P. A. _Bitcoin Wallet_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-bitcoin-wallet/
- Clark, P. A. _Blind Hello_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-blind-hello/
- Clark, P. A. _Blind Oracle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-blind-oracle/
- Clark, P. A. _Blind Relay_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-blind-relay/
- Clark, P. A. _Blind Sign_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-blind-sign/
- Clark, P. A. _Boolean Function Bench_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-boolean-bench/
- Clark, P. A. _Broken Trust_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-broken-trust/
- Clark, P. A. _Bulletproofs_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-bulletproofs/

Titles beginning C Card Trick · ChaCha20 Stream · Chain of Trust · Ciphertext Mirror · Circuit Gate · CKKS Lab · Clock Arithmetic · Cold Boot · Collision Vault · Commit Gate · Compression Leak · Consensus Arena · Context Ward · Corrupted Oracle · Covert Channel Studio · Credential Veil · Curve Lens · Curve448
- Clark, P. A. _Card Trick_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-card-trick/
- Clark, P. A. _ChaCha20 Stream_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-chacha20-stream/
- Clark, P. A. _Chain of Trust_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-chain-of-trust/
- Clark, P. A. _Ciphertext Mirror_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ciphertext-mirror/
- Clark, P. A. _Circuit Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-circuit-gate/
- Clark, P. A. _CKKS Lab_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ckks-lab/
- Clark, P. A. _Clock Arithmetic_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/
- Clark, P. A. _Cold Boot_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-cold-boot/
- Clark, P. A. _Collision Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-collision-vault/
- Clark, P. A. _Commit Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-commit-gate/
- Clark, P. A. _Compression Leak_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-compression-leak/
- Clark, P. A. _Consensus Arena_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-consensus-arena/
- Clark, P. A. _Context Ward_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-context-ward/
- Clark, P. A. _Corrupted Oracle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/
- Clark, P. A. _Covert Channel Studio_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-covert-channel-studio/
- Clark, P. A. _Credential Veil_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-credential-veil/
- Clark, P. A. _Curve Lens_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-curve-lens/
- Clark, P. A. _Curve448_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-curve448/

Titles beginning D DC-net · Dead Sea Cipher · Dedup Vault · DH MITM · Dilithium Reject · Dilithium Seal · Distance Bounding · DKG Gate · DNSSEC Chain · Downgrade Wire · DP Noise · DRBG Arena · Drift Key · DVD Scramble
- Clark, P. A. _DC-net_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dc-net/
- Clark, P. A. _Dead Sea Cipher_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/
- Clark, P. A. _Dedup Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dedup-vault/
- Clark, P. A. (2026). _DH MITM_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/
- Clark, P. A. _Dilithium Reject_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dilithium-reject/
- Clark, P. A. _Dilithium Seal_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dilithium-seal/
- Clark, P. A. _Distance Bounding_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-distance-bounding/
- Clark, P. A. _DKG Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dkg-gate/
- Clark, P. A. _DNSSEC Chain_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dnssec-chain/
- Clark, P. A. _Downgrade Wire_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-downgrade-wire/
- Clark, P. A. _DP Noise_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dp-noise/
- Clark, P. A. _DRBG Arena_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-drbg-arena/
- Clark, P. A. _Drift Key_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-drift-key/
- Clark, P. A. _DVD Scramble_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-dvd-scramble/

Titles beginning E E91 · ECDSA Forge · Ed25519 Forge · Educational RSA · ElGamal Plain · Enclave Breach · Encrochat · Enigma Forge · Entropy Collapse · Envelope KMS · Export Grade · Exposure Notification
- Clark, P. A. _E91_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-e91/
- Clark, P. A. (2026). _ECDSA Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/
- Clark, P. A. _Ed25519 Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ed25519-forge/
- Clark, P. A. _Educational RSA_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-rsa-educational/
- Clark, P. A. _ElGamal Plain_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-elgamal-plain/
- Clark, P. A. _Enclave Breach_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-enclave-breach/
- Clark, P. A. _Encrochat_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-encrochat/
- Clark, P. A. _Enigma Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-enigma-forge/
- Clark, P. A. _Entropy Collapse_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-entropy-collapse/
- Clark, P. A. _Envelope KMS_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-envelope-kms/
- Clark, P. A. _Export Grade_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-export-grade/
- Clark, P. A. _Exposure Notification_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-exposure-notification/

Titles beginning F Factor Forge · Falcon Seal · Feistel Forge · FHE Arena · Fold Gate · Format Ward · Frodo Vault · FROST Threshold · Frozen Heart · Function Key
- Clark, P. A. _Factor Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-factor-forge/
- Clark, P. A. _Falcon Seal_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-falcon-seal/
- Clark, P. A. _Feistel Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-feistel-forge/
- Clark, P. A. _FHE Arena_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-fhe-arena/
- Clark, P. A. _Fold Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-fold-gate/
- Clark, P. A. _Format Ward_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-format-ward/
- Clark, P. A. _Frodo Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-frodo-vault/
- Clark, P. A. _FROST Threshold_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-frost-threshold/
- Clark, P. A. _Frozen Heart_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-frozen-heart/
- Clark, P. A. _Function Key_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-function-key/

Titles beginning G Garbled Gate · GG20 Wallet · GGH Trapdoor · Ghost Commit · Glass Box · Good Randomness · Grover
- Clark, P. A. _Garbled Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-garbled-gate/
- Clark, P. A. _GG20 Wallet_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-gg20-wallet/
- Clark, P. A. _GGH Trapdoor_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ggh-trapdoor/
- Clark, P. A. _Ghost Commit_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ghost-commit/
- Clark, P. A. _Glass Box_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-glass-box/
- Clark, P. A. _Good Randomness_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-good-randomness/
- Clark, P. A. (2026). _Grover_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-grover/

Titles beginning H Harvest Timeline · Harvest Vault · Hash Hunt · Hash Zoo · HAWK · Hidden Bit · Honey Encryption · Hostile Paths · How Strong Is a Password · HPKE Envelope · HQC Timing · HQC Timing Break · HQC Vault · HTTPS Padlock · Hybrid Guide · Hybrid PQC · Hybrid Sign · Hybrid Wire
- Clark, P. A. _Harvest Timeline_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-harvest-timeline/
- Clark, P. A. (2026). _Harvest Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-harvest-vault/
- Clark, P. A. _Hash Hunt_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hash-hunt/
- Clark, P. A. _Hash Zoo_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hash-zoo/
- Clark, P. A. _HAWK_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hawk/
- Clark, P. A. (2026). _Hidden Bit_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hidden-bit/
- Clark, P. A. _Honey Encryption_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-honey-encryption/
- Clark, P. A. _Hostile Paths_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hostile-paths/
- Clark, P. A. _How Strong Is a Password_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-password-strength/
- Clark, P. A. _HPKE Envelope_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hpke-envelope/
- Clark, P. A. _HQC Timing_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hqc-timing/
- Clark, P. A. _HQC Timing Break_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hqc-timing-break/
- Clark, P. A. _HQC Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hqc-vault/
- Clark, P. A. _HTTPS Padlock_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-https-padlock/
- Clark, P. A. _Hybrid Guide_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hybrid-guide/
- Clark, P. A. _Hybrid PQC_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hybrid-pqc/
- Clark, P. A. _Hybrid Sign_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hybrid-sign/
- Clark, P. A. _Hybrid Wire_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-hybrid-wire/

Titles beginning I IBE Gate · Icy DVRF · IPsec / IKE · Iron Letter · Iron Serpent · Isogeny Atlas · Isogeny Gate
- Clark, P. A. _IBE Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ibe-gate/
- Clark, P. A. _Icy DVRF_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-icy-dvrf/
- Clark, P. A. _IPsec / IKE_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ipsec-ike/
- Clark, P. A. _Iron Letter_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-iron-letter/
- Clark, P. A. _Iron Serpent_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-iron-serpent/
- Clark, P. A. _Isogeny Atlas_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-isogeny-atlas/
- Clark, P. A. _Isogeny Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-isogeny-gate/

Titles beginning J J-UNIWARD · Jevil · JWT Forge
- Clark, P. A. _J-UNIWARD_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-j-uniward/
- Clark, P. A. _Jevil_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-jevil/
- Clark, P. A. _JWT Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-jwt-forge/

Titles beginning K KDF Arena · KDF Chain · KEM Trap · Kerberos v5 · Key Exchange · Key Lifecycle · Key Mirror · KMAC Gate · KpqC Pair · Kyber Vault · KyberSlash
- Clark, P. A. _KDF Arena_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kdf-arena/
- Clark, P. A. _KDF Chain_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kdf-chain/
- Clark, P. A. _KEM Trap_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kem-trap/
- Clark, P. A. _Kerberos v5_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kerberos/
- Clark, P. A. _Key Exchange_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-key-exchange/
- Clark, P. A. _Key Lifecycle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-key-lifecycle/
- Clark, P. A. _Key Mirror_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-key-mirror/
- Clark, P. A. _KMAC Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kmac-gate/
- Clark, P. A. _KpqC Pair_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kpqc-pair/
- Clark, P. A. _Kyber Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kyber-vault/
- Clark, P. A. _KyberSlash_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-kyberslash/

Titles beginning L Lattice Builder · Lattice Fault · Lattice Gentle · Lattice IBE · LFSR Forge · Lightweight Bench · LLL Break · LMS Ledger · LMS/XMSS · Locks and Keys · Log Forge · LtHash · LWE Hints
- Clark, P. A. _Lattice Builder_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lattice-builder/
- Clark, P. A. _Lattice Fault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lattice-fault/
- Clark, P. A. _Lattice Gentle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lattice-gentle/
- Clark, P. A. _Lattice IBE_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lattice-ibe/
- Clark, P. A. _LFSR Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lfsr-forge/
- Clark, P. A. _Lightweight Bench_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lightweight-bench/
- Clark, P. A. _LLL Break_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lll-break/
- Clark, P. A. _LMS Ledger_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lms-ledger/
- Clark, P. A. _LMS/XMSS_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lms-xmss/
- Clark, P. A. _Locks and Keys_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-locks-and-keys/
- Clark, P. A. _Log Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-log-forge/
- Clark, P. A. _LtHash_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lthash/
- Clark, P. A. _LWE Hints_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-lwe-hints/

Titles beginning M MAC Race · Masked Core · Matsui Line · MAYO Seal · McEliece Gate · Merkle Proofs · Merkle Vault · MGM Mode · Misty Lens · MLS Group · Model Breach · MPCitH Sign · Multivariate UOV · MuSig Gate
- Clark, P. A. _MAC Race_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-mac-race/
- Clark, P. A. _Masked Core_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-masked-core/
- Clark, P. A. _Matsui Line_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-matsui-line/
- Clark, P. A. _MAYO Seal_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-mayo-seal/
- Clark, P. A. _McEliece Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-mceliece-gate/
- Clark, P. A. _Merkle Proofs_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-merkle-proofs/
- Clark, P. A. _Merkle Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-merkle-vault/
- Clark, P. A. _MGM Mode_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-mgm-mode/
- Clark, P. A. _Misty Lens_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-misty-lens/
- Clark, P. A. _MLS Group_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-mls-group/
- Clark, P. A. _Model Breach_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-model-breach/
- Clark, P. A. _MPCitH Sign_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-mpcith-sign/
- Clark, P. A. _Multivariate UOV_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-multivariate/
- Clark, P. A. _MuSig Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-musig-gate/

Titles beginning N Next Number · Noise Pipe · Noise to Numbers · Noisy Parity · Nonce Collision · Nonce Guard · Nonce Lattice · NTRU Classic
- Clark, P. A. _Next Number_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-next-number/
- Clark, P. A. _Noise Pipe_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-noise-pipe/
- Clark, P. A. _Noise to Numbers_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-noise-to-numbers/
- Clark, P. A. _Noisy Parity_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-noisy-parity/
- Clark, P. A. (2026). _Nonce Collision_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-nonce-collision/
- Clark, P. A. _Nonce Guard_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-nonce-guard/
- Clark, P. A. (2026). _Nonce Lattice_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-nonce-lattice/
- Clark, P. A. _NTRU Classic_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ntru-classic/

Titles beginning O Oblivious Shelf · OPAQUE Gate · ORAM Vault · Order Leak · OT Gate · OTP Vault
- Clark, P. A. _Oblivious Shelf_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-oblivious-shelf/
- Clark, P. A. _OPAQUE Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-opaque-gate/
- Clark, P. A. _ORAM Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-oram-vault/
- Clark, P. A. _Order Leak_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-order-leak/
- Clark, P. A. _OT Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ot-gate/
- Clark, P. A. _OTP Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-otp-vault/

Titles beginning P Padding Oracle · Paillier Gate · Pairing Gate · PAKE Gate · Passport Key · Patron Shield · Phantom Vault · PKI Chain · Point Arithmetic · Point Ledger · Poly1305 MAC · Polynomial Forge · Power Trace · PQ Chooser · PQ Families · PQ Rotation · PQ TLS Handshake · PQXDH Wire · Predicate Gate · Prime Witness · Privacy Pass · Proof Tally · Protocol Checker · Protocol Compose · Pseudorandom Code · PSI Gate · PUF Gate · Pulse Chain
- Clark, P. A. _Padding Oracle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-padding-oracle/
- Clark, P. A. _Paillier Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-paillier-gate/
- Clark, P. A. _Pairing Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pairing-gate/
- Clark, P. A. _PAKE Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pake-gate/
- Clark, P. A. _Passport Key_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-passport-key/
- Clark, P. A. _Patron Shield_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-patron-shield/
- Clark, P. A. _Phantom Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-phantom-vault/
- Clark, P. A. _PKI Chain_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pki-chain/
- Clark, P. A. (2026). _Point Arithmetic_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/
- Clark, P. A. _Point Ledger_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-point-ledger/
- Clark, P. A. _Poly1305 MAC_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-poly1305-mac/
- Clark, P. A. _Polynomial Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-polynomial-forge/
- Clark, P. A. _Power Trace_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-power-trace/
- Clark, P. A. _PQ Chooser_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pq-chooser/
- Clark, P. A. _PQ Families_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pq-families/
- Clark, P. A. _PQ Rotation_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pq-rotation/
- Clark, P. A. _PQ TLS Handshake_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pq-tls-handshake/
- Clark, P. A. _PQXDH Wire_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pqxdh-wire/
- Clark, P. A. _Predicate Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-predicate-gate/
- Clark, P. A. _Prime Witness_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-prime-witness/
- Clark, P. A. _Privacy Pass_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-privacy-pass/
- Clark, P. A. _Proof Tally_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-proof-tally/
- Clark, P. A. _Protocol Checker_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-protocol-checker/
- Clark, P. A. _Protocol Compose_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-protocol-compose/
- Clark, P. A. _Pseudorandom Code_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pseudorandom-code/
- Clark, P. A. _PSI Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-psi-gate/
- Clark, P. A. _PUF Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-puf-gate/
- Clark, P. A. _Pulse Chain_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-pulse-chain/

Titles beginning Q Quantum Entropy · Quantum Link · Quantum Vault KpqC · QUIC Packet
- Clark, P. A. _Quantum Entropy_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-quantum-entropy/
- Clark, P. A. _Quantum Link_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-quantum-link/
- Clark, P. A. _Quantum Vault KpqC_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-quantum-vault-kpqc/
- Clark, P. A. _QUIC Packet_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-quic-packet/

Titles beginning R Random Planes · Rank Metric · Ratchet Wire · Regex Veil — FTE · Rekey Relay · Reshare Circle · Residue Gate · Return Path · Ring Sign · RSA Forge · RSA Small Roots
- Clark, P. A. _Random Planes_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-random-planes/
- Clark, P. A. _Rank Metric_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-rank-metric/
- Clark, P. A. _Ratchet Wire_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ratchet-wire/
- Clark, P. A. _Regex Veil — FTE_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-fte/
- Clark, P. A. _Rekey Relay_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-rekey-relay/
- Clark, P. A. _Reshare Circle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-reshare-circle/
- Clark, P. A. _Residue Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-residue-gate/
- Clark, P. A. _Return Path_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-return-path/
- Clark, P. A. _Ring Sign_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ring-sign/
- Clark, P. A. (2026). _RSA Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-rsa-forge/
- Clark, P. A. _RSA Small Roots_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-rsa-small-roots/

Titles beginning S Salamander · SAML Binding · SAT Break · Schnorr Forge · Scloud+ Vault · Search Vault · Sector Vault · Shadow Vault · Shamir Gate · Shamir vs FROST · Shelf Oracle · Shor · Signature Gate · Signed Bytes · Silent Tally · Simon's Period · Sleeve Check · SM2 Forge · SM9 Forge · SNARK Arena · SPAKE Gate · SPDZ Forge · SPHINCS+ Ledger · Sphinx Mix · Split Point · SSH Handshake · STARK Tower · Stego Suite · Stream Ward · Structure Lens · Structured vs Unstructured Lattices · Subliminal Channels · Subverted Cipher · Syndrome Drain · Syndrome Hints
- Clark, P. A. _Salamander_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-salamander/
- Clark, P. A. _SAML Binding_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-saml-binding/
- Clark, P. A. _SAT Break_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-sat-break/
- Clark, P. A. _Schnorr Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-schnorr-forge/
- Clark, P. A. _Scloud+ Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-scloud-vault/
- Clark, P. A. _Search Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-search-vault/
- Clark, P. A. _Sector Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-sector-vault/
- Clark, P. A. _Shadow Vault_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-shadow-vault/
- Clark, P. A. _Shamir Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-shamir-gate/
- Clark, P. A. _Shamir vs FROST_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-shamir-vs-frost/
- Clark, P. A. _Shelf Oracle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-shelf-oracle/
- Clark, P. A. _Shor_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-shor/
- Clark, P. A. _Signature Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-confirmer-signatures/
- Clark, P. A. _Signed Bytes_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-signed-bytes/
- Clark, P. A. _Silent Tally_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-silent-tally/
- Clark, P. A. _Simon's Period_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-simon-period/
- Clark, P. A. _Sleeve Check_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-sleeve-check/
- Clark, P. A. _SM2 Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-sm2-forge/
- Clark, P. A. _SM9 Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-sm9-forge/
- Clark, P. A. _SNARK Arena_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-snark-arena/
- Clark, P. A. _SPAKE Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-spake-gate/
- Clark, P. A. _SPDZ Forge_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-spdz-forge/
- Clark, P. A. _SPHINCS+ Ledger_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-sphincs-ledger/
- Clark, P. A. _Sphinx Mix_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-sphinx-mix/
- Clark, P. A. _Split Point_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-split-point/
- Clark, P. A. _SSH Handshake_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-ssh-handshake/
- Clark, P. A. _STARK Tower_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-stark-tower/
- Clark, P. A. _Stego Suite_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-stego-suite/
- Clark, P. A. _Stream Ward_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-stream-ward/
- Clark, P. A. _Structure Lens_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-structure-lens/
- Clark, P. A. _Structured vs Unstructured Lattices_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-structured-vs-unstructured-lattices/
- Clark, P. A. _Subliminal Channels_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-subliminal-channels/
- Clark, P. A. _Subverted Cipher_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-subverted-cipher/
- Clark, P. A. _Syndrome Drain_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-syndrome-drain/
- Clark, P. A. _Syndrome Hints_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-syndrome-hints/

Titles beginning T TC26 Pair · TESLA Broadcast · Threshold Decrypt · Threshold ML-DSA · Time Trust · Time-Lock Puzzle · Timing Oracle · Timing Side-Channel · TLS Handshake · Token Tell · Traitor Trace · Tropical Exchange · Twist Trap
- Clark, P. A. _TC26 Pair_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-tc26-pair/
- Clark, P. A. _TESLA Broadcast_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-tesla-broadcast/
- Clark, P. A. _Threshold Decrypt_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-threshold-decrypt/
- Clark, P. A. _Threshold ML-DSA_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-threshold-mldsa/
- Clark, P. A. _Time Trust_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-time-trust/
- Clark, P. A. _Time-Lock Puzzle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-time-lock-puzzle/
- Clark, P. A. _Timing Oracle_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-timing-oracle/
- Clark, P. A. _Timing Side-Channel_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-timing-sidechannel/
- Clark, P. A. _TLS Handshake_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-tls-handshake/
- Clark, P. A. _Token Tell_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-token-tell/
- Clark, P. A. _Traitor Trace_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-traitor-trace/
- Clark, P. A. _Tropical Exchange_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-tropical-exchange/
- Clark, P. A. _Twist Trap_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-twist-trap/

Titles beginning V VDF · Vector Gate · Verifiable Ballot · Vigenère Break · VRF Gate · VSS Gate
- Clark, P. A. _VDF_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-vdf/
- Clark, P. A. _Vector Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-vector-gate/
- Clark, P. A. _Verifiable Ballot_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-verifiable-ballot/
- Clark, P. A. _Vigenère Break_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-vigenere-break/
- Clark, P. A. _VRF Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-vrf-gate/
- Clark, P. A. _VSS Gate_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-vss-gate/

Titles beginning W Weak Curves · Web of Trust · WebAuthn · WEP Crack · What Is PQC · Who Can Read This · World Ciphers · World Hashes
- Clark, P. A. _Weak Curves_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-weak-curves/
- Clark, P. A. _Web of Trust_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-web-of-trust/
- Clark, P. A. _WebAuthn_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-webauthn/
- Clark, P. A. _WEP Crack_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-wep-crack/
- Clark, P. A. _What Is PQC_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-what-is-pqc/
- Clark, P. A. _Who Can Read This_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-end-to-end-explained/
- Clark, P. A. _World Ciphers_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-world-ciphers/
- Clark, P. A. _World Hashes_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-world-hashes/

Titles beginning X X3DH Wire
- Clark, P. A. _X3DH Wire_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-x3dh-wire/

Titles beginning Y Your Authenticator App
- Clark, P. A. _Your Authenticator App_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-authenticator-app/

Titles beginning Z ZK Arena · ZK Proof Lab
- Clark, P. A. _ZK Arena_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-zk-arena/
- Clark, P. A. _ZK Proof Lab_ [Interactive teaching demonstration]. Crypto Lab. Retrieved [date accessed], from https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/

## Using and adapting these materials

The module pages, worksheets and instructor notes here are published under the [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). You may copy, adapt, print and redistribute these materials, including commercially, as long as you give credit: print a worksheet for a class, rewrite it for your own students, translate it, or build it into a course pack.

To give credit, keep a line like this one on anything you adapt:

Crypto Lab teaching materials by Paul A. Clark, CC BY 4.0 — https://crypto-lab.systemslibrarian.dev/teach/

This covers the teaching materials only. Each demonstration keeps the licence in its own repository, and the [full licence text](https://github.com/systemslibrarian/crypto-lab/blob/main/teach/LICENSE) sits beside these pages.

## Continue exploring

Crypto Lab is one way to explore cryptography interactively. For a complementary, long-running open-source cryptography education ecosystem, visit [CrypTool](https://www.cryptool.org/en/).

[CrypTool-Online](https://www.cryptool.org/en/cto/) provides browser-based interactive tools across modern and historical cryptography, cryptanalysis, coding, and related topics.

## Tell us, or ask for a module

- [Using Crypto Lab in a course](https://github.com/systemslibrarian/crypto-lab/issues/new?template=course-use.yml): tell us where and how. You choose whether it may be listed publicly.
- [Teaching material problem](https://github.com/systemslibrarian/crypto-lab/issues/new?template=teaching-material-problem.yml): a worksheet step that no longer matches its exhibit, an error, or an accessibility barrier.
- [Request a module](https://github.com/systemslibrarian/crypto-lab/issues/new?template=request-a-module.yml): the course, the level and the topics you need.
