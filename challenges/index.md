<!-- Markdown form of https://crypto-lab.systemslibrarian.dev/challenges/, generated from the page by tools/findability.js. -->

_Challenges — Crypto Lab · https://crypto-lab.systemslibrarian.dev/challenges/_

Write it yourself

# Challenges

Write a short Python program in your browser and test it against a real task: recover a secret, forge a message, or tell a cipher from random bytes. There are 211 to choose from.

- [Start here](https://crypto-lab.systemslibrarian.dev/challenges/#start)
- [How a Challenge works](https://crypto-lab.systemslibrarian.dev/challenges/#how)
- [Distinguish](https://crypto-lab.systemslibrarian.dev/challenges/#challenge-kind-distinguish)
- [Forge](https://crypto-lab.systemslibrarian.dev/challenges/#challenge-kind-forge)
- [Recover](https://crypto-lab.systemslibrarian.dev/challenges/#challenge-kind-recover)
- [Predict](https://crypto-lab.systemslibrarian.dev/challenges/#challenge-kind-predict)
- [Build](https://crypto-lab.systemslibrarian.dev/challenges/#challenge-kind-build)

## Start here

New to this? Do these in order. They begin with a simple search and end with recovering a private key. You need a little Python: variables, loops and functions.

### [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/#challenge) Beginner

A generator started from a four-digit PIN. Find the PIN. **Recover.** You practice a loop, and comparing bytes.

### [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/#challenge) Beginner

Find the two-number key of an affine cipher from its ciphertext alone. **Recover.** You practice scoring which decryption looks most like English.

### [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/#challenge) Beginner

Find the key of a Vigenère cipher from 300 letters of ciphertext. **Recover.** You practice counting letters to find a pattern.

### [Stego Suite](https://systemslibrarian.github.io/crypto-lab-stego-suite/#challenge) Beginner

Tell an untouched picture from one whose last bits were all replaced. **Distinguish.** You practice a yes-or-no guessing game, and measuring how often you are right.

### [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/#challenge) Intermediate

Tell real AES-ECB output from random bytes. **Distinguish.** You practice choosing what to ask the oracle.

### [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/#challenge) Intermediate

Tell real AES-CTR output from random bytes when the counter restarts for every message. **Distinguish.** You practice comparing the answers to several queries.

### [JWT Forge](https://systemslibrarian.github.io/crypto-lab-jwt-forge/#challenge) Intermediate

Turn a normal user’s token into an admin token that a weak checker accepts. **Forge.** You practice forging: making a message instead of reading one.

### [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/#challenge) Intermediate

Recover a secret message from yes-or-no answers about its padding. **Recover.** You practice working byte by byte within a query limit.

### [ECDSA Forge](https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/#challenge) Intermediate

Find a signer’s private key when it uses the same nonce twice. **Recover.** You practice modular arithmetic in Python.

## How a Challenge works

1. **Read the task.** The lab explains the idea first. The Challenge says what your program gets, how many queries it may make, and what counts as a win.
2. **Edit the starter.** It already makes the first call for you. Python runs in the page, so there is nothing to install.
3. **Run it.** Play one game to see what happened, then many games to see how often your program wins.
4. **Explain the result.** A worked solution is behind “Show solution”. Try your own idea first.

Nothing is graded and no account is needed. Teaching a class? See [Challenges for instructors](https://crypto-lab.systemslibrarian.dev/teach/#challenges).

## All Challenges

Grouped by what your program has to do, easiest level first. Each link opens the lab at its Challenge.

### Distinguish

Guess a hidden bit using the game’s permitted oracle queries.

- [Stego Suite](https://systemslibrarian.github.io/crypto-lab-stego-suite/#challenge) Beginner
- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/#challenge) Intermediate
- [DC-net](https://systemslibrarian.github.io/crypto-lab-dc-net/#challenge) Intermediate
- [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/#challenge) Intermediate
- [ElGamal Plain](https://systemslibrarian.github.io/crypto-lab-elgamal-plain/#challenge) Intermediate
- [Enclave Breach](https://systemslibrarian.github.io/crypto-lab-enclave-breach/#challenge) Intermediate
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/#challenge) Intermediate
- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/#challenge) Intermediate
- [Ring Sign](https://systemslibrarian.github.io/crypto-lab-ring-sign/#challenge) Intermediate
- [Shadow Vault](https://systemslibrarian.github.io/crypto-lab-shadow-vault/#challenge) Intermediate
- [Subverted Cipher](https://systemslibrarian.github.io/crypto-lab-subverted-cipher/#challenge) Intermediate
- [Token Tell](https://systemslibrarian.github.io/crypto-lab-token-tell/#challenge) Intermediate
- [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/#challenge) Intermediate
- [Blind Relay](https://systemslibrarian.github.io/crypto-lab-blind-relay/#challenge) Advanced
- [Card Trick](https://systemslibrarian.github.io/crypto-lab-card-trick/#challenge) Advanced
- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/#challenge) Advanced
- [Covert Channel Studio](https://systemslibrarian.github.io/crypto-lab-covert-channel-studio/#challenge) Advanced
- [Dilithium Reject](https://systemslibrarian.github.io/crypto-lab-dilithium-reject/#challenge) Advanced
- [DP Noise](https://systemslibrarian.github.io/crypto-lab-dp-noise/#challenge) Advanced
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/#challenge) Advanced
- [ORAM Vault](https://systemslibrarian.github.io/crypto-lab-oram-vault/#challenge) Advanced
- [OT Gate](https://systemslibrarian.github.io/crypto-lab-ot-gate/#challenge) Advanced
- [Patron Shield](https://systemslibrarian.github.io/crypto-lab-patron-shield/#challenge) Advanced
- [Privacy Pass](https://systemslibrarian.github.io/crypto-lab-privacy-pass/#challenge) Advanced
- [Pseudorandom Code](https://systemslibrarian.github.io/crypto-lab-pseudorandom-code/#challenge) Advanced
- [Split Point](https://systemslibrarian.github.io/crypto-lab-split-point/#challenge) Advanced
- [Subliminal Channels](https://systemslibrarian.github.io/crypto-lab-subliminal-channels/#challenge) Advanced
- [SPDZ Forge](https://systemslibrarian.github.io/crypto-lab-spdz-forge/#challenge) Advanced

### Forge

Create a fresh forgery accepted by the game.

- [Ed25519 Forge](https://systemslibrarian.github.io/crypto-lab-ed25519-forge/#challenge) Beginner
- [Babel Hash](https://systemslibrarian.github.io/crypto-lab-babel-hash/#challenge) Intermediate
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/#challenge) Intermediate
- [HPKE Envelope](https://systemslibrarian.github.io/crypto-lab-hpke-envelope/#challenge) Intermediate
- [Jevil](https://systemslibrarian.github.io/crypto-lab-jevil/#challenge) Intermediate
- [JWT Forge](https://systemslibrarian.github.io/crypto-lab-jwt-forge/#challenge) Intermediate
- [LMS Ledger](https://systemslibrarian.github.io/crypto-lab-lms-ledger/#challenge) Intermediate
- [LMS/XMSS](https://systemslibrarian.github.io/crypto-lab-lms-xmss/#challenge) Intermediate
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/#challenge) Intermediate
- [MuSig Gate](https://systemslibrarian.github.io/crypto-lab-musig-gate/#challenge) Intermediate
- [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/#challenge) Intermediate
- [Stream Ward](https://systemslibrarian.github.io/crypto-lab-stream-ward/#challenge) Intermediate
- [TESLA Broadcast](https://systemslibrarian.github.io/crypto-lab-tesla-broadcast/#challenge) Intermediate
- [WEP Crack](https://systemslibrarian.github.io/crypto-lab-wep-crack/#challenge) Intermediate
- [Merkle Vault](https://systemslibrarian.github.io/crypto-lab-merkle-vault/#challenge) Intermediate
- [Vector Gate](https://systemslibrarian.github.io/crypto-lab-vector-gate/#challenge) Intermediate
- [MPCitH Sign](https://systemslibrarian.github.io/crypto-lab-mpcith-sign/#challenge) Advanced
- [Multivariate UOV](https://systemslibrarian.github.io/crypto-lab-multivariate/#challenge) Advanced
- [Paillier Gate](https://systemslibrarian.github.io/crypto-lab-paillier-gate/#challenge) Advanced
- [Pairing Gate](https://systemslibrarian.github.io/crypto-lab-pairing-gate/#challenge) Advanced
- [Poly1305 MAC](https://systemslibrarian.github.io/crypto-lab-poly1305-mac/#challenge) Advanced
- [Regex Veil — FTE](https://systemslibrarian.github.io/crypto-lab-fte/#challenge) Advanced
- [SM9 Forge](https://systemslibrarian.github.io/crypto-lab-sm9-forge/#challenge) Advanced
- [SPHINCS+ Ledger](https://systemslibrarian.github.io/crypto-lab-sphincs-ledger/#challenge) Advanced
- [STARK Tower](https://systemslibrarian.github.io/crypto-lab-stark-tower/#challenge) Advanced
- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/#challenge) Advanced
- [AEGIS Gate](https://systemslibrarian.github.io/crypto-lab-aegis-gate/#challenge) Advanced
- [Fold Gate](https://systemslibrarian.github.io/crypto-lab-fold-gate/#challenge) Advanced
- [Frozen Heart](https://systemslibrarian.github.io/crypto-lab-frozen-heart/#challenge) Advanced
- [Polynomial Forge](https://systemslibrarian.github.io/crypto-lab-polynomial-forge/#challenge) Advanced
- [SAML Binding](https://systemslibrarian.github.io/crypto-lab-saml-binding/#challenge) Advanced
- [Shamir Gate](https://systemslibrarian.github.io/crypto-lab-shamir-gate/#challenge) Advanced

### Recover

Recover the key, plaintext or secret named in the task.

- [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/#challenge) Beginner
- [Enigma Forge](https://systemslibrarian.github.io/crypto-lab-enigma-forge/#challenge) Beginner
- [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/#challenge) Beginner
- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/#challenge) Beginner
- [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/#challenge) Beginner
- [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/#challenge) Intermediate
- [Air Stream](https://systemslibrarian.github.io/crypto-lab-air-stream/#challenge) Intermediate
- [Bcrypt Forge](https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/#challenge) Intermediate
- [ChaCha20 Stream](https://systemslibrarian.github.io/crypto-lab-chacha20-stream/#challenge) Intermediate
- [Cold Boot](https://systemslibrarian.github.io/crypto-lab-cold-boot/#challenge) Intermediate
- [Compression Leak](https://systemslibrarian.github.io/crypto-lab-compression-leak/#challenge) Intermediate
- [Curve Lens](https://systemslibrarian.github.io/crypto-lab-curve-lens/#challenge) Intermediate
- [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/#challenge) Intermediate
- [DNSSEC Chain](https://systemslibrarian.github.io/crypto-lab-dnssec-chain/#challenge) Intermediate
- [DVD Scramble](https://systemslibrarian.github.io/crypto-lab-dvd-scramble/#challenge) Intermediate
- [ECDSA Forge](https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/#challenge) Intermediate
- [Entropy Collapse](https://systemslibrarian.github.io/crypto-lab-entropy-collapse/#challenge) Intermediate
- [Export Grade](https://systemslibrarian.github.io/crypto-lab-export-grade/#challenge) Intermediate
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/#challenge) Intermediate
- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/#challenge) Intermediate
- [Ghost Commit](https://systemslibrarian.github.io/crypto-lab-ghost-commit/#challenge) Intermediate
- [Honey Encryption](https://systemslibrarian.github.io/crypto-lab-honey-encryption/#challenge) Intermediate
- [Kerberos v5](https://systemslibrarian.github.io/crypto-lab-kerberos/#challenge) Intermediate
- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/#challenge) Intermediate
- [Model Breach](https://systemslibrarian.github.io/crypto-lab-model-breach/#challenge) Intermediate
- [Order Leak](https://systemslibrarian.github.io/crypto-lab-order-leak/#challenge) Intermediate
- [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/#challenge) Intermediate
- [Passport Key](https://systemslibrarian.github.io/crypto-lab-passport-key/#challenge) Intermediate
- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/#challenge) Intermediate
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/#challenge) Intermediate
- [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/#challenge) Intermediate
- [Search Vault](https://systemslibrarian.github.io/crypto-lab-search-vault/#challenge) Intermediate
- [SM2 Forge](https://systemslibrarian.github.io/crypto-lab-sm2-forge/#challenge) Intermediate
- [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/#challenge) Intermediate
- [Ascon](https://systemslibrarian.github.io/crypto-lab-ascon/#challenge) Advanced
- [Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/#challenge) Advanced
- [Broken Trust](https://systemslibrarian.github.io/crypto-lab-broken-trust/#challenge) Advanced
- [Ciphertext Mirror](https://systemslibrarian.github.io/crypto-lab-ciphertext-mirror/#challenge) Advanced
- [Dedup Vault](https://systemslibrarian.github.io/crypto-lab-dedup-vault/#challenge) Advanced
- [Drift Key](https://systemslibrarian.github.io/crypto-lab-drift-key/#challenge) Advanced
- [Format Ward](https://systemslibrarian.github.io/crypto-lab-format-ward/#challenge) Advanced
- [FROST Threshold](https://systemslibrarian.github.io/crypto-lab-frost-threshold/#challenge) Advanced
- [Function Key](https://systemslibrarian.github.io/crypto-lab-function-key/#challenge) Advanced
- [Garbled Gate](https://systemslibrarian.github.io/crypto-lab-garbled-gate/#challenge) Advanced
- [GGH Trapdoor](https://systemslibrarian.github.io/crypto-lab-ggh-trapdoor/#challenge) Advanced
- [Glass Box](https://systemslibrarian.github.io/crypto-lab-glass-box/#challenge) Advanced
- [HQC Timing](https://systemslibrarian.github.io/crypto-lab-hqc-timing/#challenge) Advanced
- [HQC Timing Break](https://systemslibrarian.github.io/crypto-lab-hqc-timing-break/#challenge) Advanced
- [Isogeny Gate](https://systemslibrarian.github.io/crypto-lab-isogeny-gate/#challenge) Advanced
- [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/#challenge) Advanced
- [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/#challenge) Advanced
- [KyberSlash](https://systemslibrarian.github.io/crypto-lab-kyberslash/#challenge) Advanced
- [Lattice Fault](https://systemslibrarian.github.io/crypto-lab-lattice-fault/#challenge) Advanced
- [Lattice IBE](https://systemslibrarian.github.io/crypto-lab-lattice-ibe/#challenge) Advanced
- [LLL Break](https://systemslibrarian.github.io/crypto-lab-lll-break/#challenge) Advanced
- [Masked Core](https://systemslibrarian.github.io/crypto-lab-masked-core/#challenge) Advanced
- [Matsui Line](https://systemslibrarian.github.io/crypto-lab-matsui-line/#challenge) Advanced
- [McEliece Gate](https://systemslibrarian.github.io/crypto-lab-mceliece-gate/#challenge) Advanced
- [MGM Mode](https://systemslibrarian.github.io/crypto-lab-mgm-mode/#challenge) Advanced
- [Noisy Parity](https://systemslibrarian.github.io/crypto-lab-noisy-parity/#challenge) Advanced
- [Nonce Lattice](https://systemslibrarian.github.io/crypto-lab-nonce-lattice/#challenge) Advanced
- [NTRU Classic](https://systemslibrarian.github.io/crypto-lab-ntru-classic/#challenge) Advanced
- [OPAQUE Gate](https://systemslibrarian.github.io/crypto-lab-opaque-gate/#challenge) Advanced
- [PAKE Gate](https://systemslibrarian.github.io/crypto-lab-pake-gate/#challenge) Advanced
- [Phantom Vault](https://systemslibrarian.github.io/crypto-lab-phantom-vault/#challenge) Advanced
- [Power Trace](https://systemslibrarian.github.io/crypto-lab-power-trace/#challenge) Advanced
- [Proof Tally](https://systemslibrarian.github.io/crypto-lab-proof-tally/#challenge) Advanced
- [PSI Gate](https://systemslibrarian.github.io/crypto-lab-psi-gate/#challenge) Advanced
- [Rekey Relay](https://systemslibrarian.github.io/crypto-lab-rekey-relay/#challenge) Advanced
- [Return Path](https://systemslibrarian.github.io/crypto-lab-return-path/#challenge) Advanced
- [RSA Small Roots](https://systemslibrarian.github.io/crypto-lab-rsa-small-roots/#challenge) Advanced
- [SAT Break](https://systemslibrarian.github.io/crypto-lab-sat-break/#challenge) Advanced
- [Silent Tally](https://systemslibrarian.github.io/crypto-lab-silent-tally/#challenge) Advanced
- [SPAKE Gate](https://systemslibrarian.github.io/crypto-lab-spake-gate/#challenge) Advanced
- [Syndrome Hints](https://systemslibrarian.github.io/crypto-lab-syndrome-hints/#challenge) Advanced
- [Timing Oracle](https://systemslibrarian.github.io/crypto-lab-timing-oracle/#challenge) Advanced
- [Timing Side-Channel](https://systemslibrarian.github.io/crypto-lab-timing-sidechannel/#challenge) Advanced
- [Tropical Exchange](https://systemslibrarian.github.io/crypto-lab-tropical-exchange/#challenge) Advanced
- [Twist Trap](https://systemslibrarian.github.io/crypto-lab-twist-trap/#challenge) Advanced
- [Weak Curves](https://systemslibrarian.github.io/crypto-lab-weak-curves/#challenge) Advanced
- [Adaptor Gate](https://systemslibrarian.github.io/crypto-lab-adaptor-gate/#challenge) Advanced
- [Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/#challenge) Advanced
- [Shor](https://systemslibrarian.github.io/crypto-lab-shor/#challenge) Advanced
- [Simon's Period](https://systemslibrarian.github.io/crypto-lab-simon-period/#challenge) Advanced
- [Predicate Gate](https://systemslibrarian.github.io/crypto-lab-predicate-gate/#challenge) Advanced

### Predict

Make a prediction, run the experiment and explain the result.

- [LFSR Forge](https://systemslibrarian.github.io/crypto-lab-lfsr-forge/#challenge) Intermediate
- [PUF Gate](https://systemslibrarian.github.io/crypto-lab-puf-gate/#challenge) Intermediate
- [Ablation Wire](https://systemslibrarian.github.io/crypto-lab-ablation-wire/#challenge) Intermediate
- [Consensus Arena](https://systemslibrarian.github.io/crypto-lab-consensus-arena/#challenge) Intermediate
- [Context Ward](https://systemslibrarian.github.io/crypto-lab-context-ward/#challenge) Intermediate
- [Envelope KMS](https://systemslibrarian.github.io/crypto-lab-envelope-kms/#challenge) Intermediate
- [Exposure Notification](https://systemslibrarian.github.io/crypto-lab-exposure-notification/#challenge) Intermediate
- [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/#challenge) Intermediate
- [Harvest Vault](https://systemslibrarian.github.io/crypto-lab-harvest-vault/#challenge) Intermediate
- [KDF Arena](https://systemslibrarian.github.io/crypto-lab-kdf-arena/#challenge) Intermediate
- [Key Lifecycle](https://systemslibrarian.github.io/crypto-lab-key-lifecycle/#challenge) Intermediate
- [Key Mirror](https://systemslibrarian.github.io/crypto-lab-key-mirror/#challenge) Intermediate
- [Noise Pipe](https://systemslibrarian.github.io/crypto-lab-noise-pipe/#challenge) Intermediate
- [Ratchet Wire](https://systemslibrarian.github.io/crypto-lab-ratchet-wire/#challenge) Intermediate
- [SSH Handshake](https://systemslibrarian.github.io/crypto-lab-ssh-handshake/#challenge) Intermediate
- [Time Trust](https://systemslibrarian.github.io/crypto-lab-time-trust/#challenge) Intermediate
- [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/#challenge) Intermediate
- [Web of Trust](https://systemslibrarian.github.io/crypto-lab-web-of-trust/#challenge) Intermediate
- [WebAuthn](https://systemslibrarian.github.io/crypto-lab-webauthn/#challenge) Intermediate
- [Corrupted Oracle](https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/#challenge) Advanced
- [DKG Gate](https://systemslibrarian.github.io/crypto-lab-dkg-gate/#challenge) Advanced
- [DRBG Arena](https://systemslibrarian.github.io/crypto-lab-drbg-arena/#challenge) Advanced
- [Next Number](https://systemslibrarian.github.io/crypto-lab-next-number/#challenge) Advanced
- [VSS Gate](https://systemslibrarian.github.io/crypto-lab-vss-gate/#challenge) Advanced
- [Accumulator](https://systemslibrarian.github.io/crypto-lab-accumulator/#challenge) Advanced
- [AKE Ladder](https://systemslibrarian.github.io/crypto-lab-ake-ladder/#challenge) Advanced
- [Attestation Gate](https://systemslibrarian.github.io/crypto-lab-attestation-gate/#challenge) Advanced
- [BB84](https://systemslibrarian.github.io/crypto-lab-bb84/#challenge) Advanced
- [Beacon Lock](https://systemslibrarian.github.io/crypto-lab-beacon-lock/#challenge) Advanced
- [BIKE Vault](https://systemslibrarian.github.io/crypto-lab-bike-vault/#challenge) Advanced
- [Blind Sign](https://systemslibrarian.github.io/crypto-lab-blind-sign/#challenge) Advanced
- [Distance Bounding](https://systemslibrarian.github.io/crypto-lab-distance-bounding/#challenge) Advanced
- [E91](https://systemslibrarian.github.io/crypto-lab-e91/#challenge) Advanced
- [FHE Arena](https://systemslibrarian.github.io/crypto-lab-fhe-arena/#challenge) Advanced
- [Grover](https://systemslibrarian.github.io/crypto-lab-grover/#challenge) Advanced
- [Hostile Paths](https://systemslibrarian.github.io/crypto-lab-hostile-paths/#challenge) Advanced
- [Hybrid Sign](https://systemslibrarian.github.io/crypto-lab-hybrid-sign/#challenge) Advanced
- [Hybrid Wire](https://systemslibrarian.github.io/crypto-lab-hybrid-wire/#challenge) Advanced
- [IBE Gate](https://systemslibrarian.github.io/crypto-lab-ibe-gate/#challenge) Advanced
- [IPsec / IKE](https://systemslibrarian.github.io/crypto-lab-ipsec-ike/#challenge) Advanced
- [MLS Group](https://systemslibrarian.github.io/crypto-lab-mls-group/#challenge) Advanced
- [PKI Chain](https://systemslibrarian.github.io/crypto-lab-pki-chain/#challenge) Advanced
- [PQXDH Wire](https://systemslibrarian.github.io/crypto-lab-pqxdh-wire/#challenge) Advanced
- [Quantum Entropy](https://systemslibrarian.github.io/crypto-lab-quantum-entropy/#challenge) Advanced
- [Reshare Circle](https://systemslibrarian.github.io/crypto-lab-reshare-circle/#challenge) Advanced
- [Sector Vault](https://systemslibrarian.github.io/crypto-lab-sector-vault/#challenge) Advanced
- [Sphinx Mix](https://systemslibrarian.github.io/crypto-lab-sphinx-mix/#challenge) Advanced
- [Syndrome Drain](https://systemslibrarian.github.io/crypto-lab-syndrome-drain/#challenge) Advanced
- [Threshold Decrypt](https://systemslibrarian.github.io/crypto-lab-threshold-decrypt/#challenge) Advanced
- [Time-Lock Puzzle](https://systemslibrarian.github.io/crypto-lab-time-lock-puzzle/#challenge) Advanced
- [Verifiable Ballot](https://systemslibrarian.github.io/crypto-lab-verifiable-ballot/#challenge) Advanced

### Build

Construct an input that meets the task’s stated condition.

- [Bitcoin Wallet](https://systemslibrarian.github.io/crypto-lab-bitcoin-wallet/#challenge) Intermediate
- [Downgrade Wire](https://systemslibrarian.github.io/crypto-lab-downgrade-wire/#challenge) Intermediate
- [World Hashes](https://systemslibrarian.github.io/crypto-lab-world-hashes/#challenge) Intermediate
- [Chain of Trust](https://systemslibrarian.github.io/crypto-lab-chain-of-trust/#challenge) Intermediate
- [Merkle Proofs](https://systemslibrarian.github.io/crypto-lab-merkle-proofs/#challenge) Intermediate
- [Prime Witness](https://systemslibrarian.github.io/crypto-lab-prime-witness/#challenge) Intermediate
- [Signed Bytes](https://systemslibrarian.github.io/crypto-lab-signed-bytes/#challenge) Intermediate
- [Attribute Gate](https://systemslibrarian.github.io/crypto-lab-attribute-gate/#challenge) Advanced
- [Traitor Trace](https://systemslibrarian.github.io/crypto-lab-traitor-trace/#challenge) Advanced
- [VRF Gate](https://systemslibrarian.github.io/crypto-lab-vrf-gate/#challenge) Advanced
- [LtHash](https://systemslibrarian.github.io/crypto-lab-lthash/#challenge) Advanced
- [Protocol Checker](https://systemslibrarian.github.io/crypto-lab-protocol-checker/#challenge) Advanced
- [Salamander](https://systemslibrarian.github.io/crypto-lab-salamander/#challenge) Advanced
- [SNARK Arena](https://systemslibrarian.github.io/crypto-lab-snark-arena/#challenge) Advanced
- [Circuit Gate](https://systemslibrarian.github.io/crypto-lab-circuit-gate/#challenge) Advanced
