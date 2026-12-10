<!-- Markdown form of https://crypto-lab.systemslibrarian.dev/learn/applied-cryptography/, generated from the page by tools/findability.js. -->

_Applied Cryptography — Historical Reading Companion (1996) · Crypto Lab · https://crypto-lab.systemslibrarian.dev/learn/applied-cryptography/_

# Applied Cryptography — Historical Reading Companion (1996)

Bruce Schneier · Second edition (1996) · 25 chapters

**Historical and protocol reading.** This route explores the book’s earlier constructions and enduring protocol ideas. Use current standards and implementation guidance when choosing cryptography for new systems.

New readers can begin with [Understanding Cryptography (2024)](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/), then choose [Katz–Lindell](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/) for formal foundations or [Boneh–Shoup](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/) for graduate study.

## Find your chapter

25 chapter connections

0 of 25 explored · This browser only.

Chapter 1 · Foundations

## From hidden messages to secret keys

Direct coverage

- [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/)
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/)
- [Stego Suite](https://systemslibrarian.github.io/crypto-lab-stego-suite/)

**Try this:** Reuse a one-time pad, then inspect what the two ciphertexts reveal together.

**Coverage boundary:** Selected foundations; historical ciphers are not recommendations for protecting current data.

Chapter 2 · Protocols

## Assemble the building blocks

Direct coverage

- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/)
- [Signed Bytes](https://systemslibrarian.github.io/crypto-lab-signed-bytes/)
- [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/)

**Try this:** Change one signed byte. Separate the hash comparison from signature verification.

**Coverage boundary:** Covers selected primitives; composing them into a secure protocol needs additional analysis.

Chapter 3 · Protocols

## Agree, authenticate and share

Direct coverage

- [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/)
- [Shamir Gate](https://systemslibrarian.github.io/crypto-lab-shamir-gate/)
- [Protocol Checker](https://systemslibrarian.github.io/crypto-lab-protocol-checker/)

**Try this:** Intercept an unauthenticated key exchange, then compare key agreement with authentication.

**Coverage boundary:** A shared secret does not by itself identify the peer. The formal checker explores its stated model.

Chapter 4 · Protocols

## Make promises and reveal evidence

Direct coverage

- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/)
- [Subliminal Channels](https://systemslibrarian.github.io/crypto-lab-subliminal-channels/)
- [Accumulator](https://systemslibrarian.github.io/crypto-lab-accumulator/)
- [Timestamp Workshop](https://crypto-lab.systemslibrarian.dev/learn/timestamping/)
- [Coin Flip Challenge](https://crypto-lab.systemslibrarian.dev/games/coin-flip-challenge/)
- [Mental Poker](https://crypto-lab.systemslibrarian.dev/games/mental-poker/)

**Try this:** Commit to a bit, then compare a forged opening, a leaked nonce and a withheld reveal.

**Coverage boundary:** Sections 4.1, 4.2, 4.9–4.13 have different coverage depths. Mental Poker introduces committed shuffling; full private dealing is outside that game.

Chapter 5 · Protocols

## Prove, choose privately and exchange

Modern counterpart

- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/)
- [Blind Sign](https://systemslibrarian.github.io/crypto-lab-blind-sign/)
- [IBE Gate](https://systemslibrarian.github.io/crypto-lab-ibe-gate/)
- [OT Gate](https://systemslibrarian.github.io/crypto-lab-ot-gate/)
- [Fair Exchange Workshop](https://crypto-lab.systemslibrarian.dev/learn/fair-exchange/)

**Try this:** Stop after the first direct delivery, then compare the ideal intermediary with the ASW honest path and both abort/B-resolve race orders.

**Coverage boundary:** IBE Gate uses a later Boneh–Franklin construction. OT Gate is a simplified Chou–Orlandi illustration. The exchange workshop executes a bounded adaptation of ASW Protocol E, not a deployed service or a transfer of the paper’s security theorem.

Chapter 6 · Protocols

## Compute and participate privately

Direct coverage

- [Proof Tally](https://systemslibrarian.github.io/crypto-lab-proof-tally/)
- [Garbled Gate](https://systemslibrarian.github.io/crypto-lab-garbled-gate/)
- [DC-net](https://systemslibrarian.github.io/crypto-lab-dc-net/)
- [Blind Relay](https://systemslibrarian.github.io/crypto-lab-blind-relay/)

**Try this:** Trace what each party learns in a private computation and compare it with the final output. In DC-net, run one ring round, then remove the masks a coalition knows and read which senders remain possible.

**Coverage boundary:** DC-net runs the chapter’s own anonymous message broadcast, on five local participants with a public key-sharing graph; it hides the sender under that graph, not the message. The other links are modern counterparts to selected voting and multiparty-computation themes; no claim of complete election-system security.

Chapter 7 · Techniques

## Interpret security strength

Direct coverage

- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/)
- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/)
- [Grover](https://systemslibrarian.github.io/crypto-lab-grover/)
- [Harvest Timeline](https://systemslibrarian.github.io/crypto-lab-harvest-timeline/)
- [PQ Chooser](https://systemslibrarian.github.io/crypto-lab-pq-chooser/)

**Try this:** Increase the shortened hash width and compare observed collision work with its birthday model. In Log Forge, compare field and curve cost discussions before exploring the later migration scenarios.

**Coverage boundary:** Direct connections to birthday costs and public-key strength; the SHA-256, current key-length tables and post-quantum tools are later examples. Browser timings are not production-key break estimates. Quantum timelines are scenarios, not forecasts.

Chapter 8 · Techniques

## Follow the key through its lifetime

Direct coverage

- [Key Lifecycle](https://systemslibrarian.github.io/crypto-lab-key-lifecycle/)
- [Envelope KMS](https://systemslibrarian.github.io/crypto-lab-envelope-kms/)
- [PKI Chain](https://systemslibrarian.github.io/crypto-lab-pki-chain/)
- [Guided lifecycle](https://systemslibrarian.github.io/crypto-lab-key-lifecycle/#guided-path)

**Try this:** Rotate, re-encrypt, then discard the old local key. Test the attacker’s archived copy again.

**Coverage boundary:** Guided decisions connect generation, transfer, use, backup, compromise and destruction. The incident experiment is real local AES-GCM, not an operational key-management service.

Chapter 9 · Techniques

## Choose a mode and inspect failure

Direct coverage

- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/)
- [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/)
- [Sector Vault](https://systemslibrarian.github.io/crypto-lab-sector-vault/)

**Try this:** Reuse a nonce and compare what ordinary GCM and a misuse-resistant construction expose.

**Coverage boundary:** Selected modes and modern authenticated-encryption comparisons; old confidentiality-only modes are shown in context.

Chapter 10 · Techniques

## Use cryptography without undoing it

Modern counterpart

- [Compression Leak](https://systemslibrarian.github.io/crypto-lab-compression-leak/)
- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/)
- [Shadow Vault](https://systemslibrarian.github.io/crypto-lab-shadow-vault/)

**Try this:** Compress a chosen guess beside a secret and measure the encrypted length. Then separate the compression contexts.

**Coverage boundary:** Strong coverage of composition and length leakage. Hardware selection, ciphertext detection and media sanitization are not fully covered by these exhibits.

Chapter 11 · Algorithms

## Explore the mathematical machinery

Direct coverage

- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/)
- [Prime Witness](https://systemslibrarian.github.io/crypto-lab-prime-witness/)
- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/)
- [Point Arithmetic](https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/)
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/)
- [Polynomial Forge](https://systemslibrarian.github.io/crypto-lab-polynomial-forge/)

**Try this:** Begin with Clock Arithmetic: step a modular inverse, compare powers and orders, and recombine 1 modulo 6 with 3 modulo 8. Check the CRT substitutions and combined modulus. In Prime Witness, compare Fermat and Miller–Rabin on 561; in Log Forge, recover a small finite-field exponent and verify it by exponentiation.

**Coverage boundary:** Direct connections to modular arithmetic, Euclid, CRT, prime generation and discrete logarithms. Clock Arithmetic extends the coprime CRT example to compatible noncoprime moduli. The small DH search is not a discrete-log solver, and probable-prime evidence is not a certificate. The FIPS-shape panel is a later extension; selected experiments do not cover the entire mathematical chapter.

Chapter 12 · Algorithms

## Understand DES-era cryptanalysis

Direct coverage

- [Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/)
- [Matsui Line](https://systemslibrarian.github.io/crypto-lab-matsui-line/)
- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/)

**Try this:** Compare a differential observation with a linear bias and identify the data each attack needs.

**Coverage boundary:** Educational parameters and selected attack paths; consult each exhibit for round counts and implemented scope.

**Further reading:** Wayne G. Barker, Introduction to the Analysis of the Data Encryption Standard (1991), contents and introduction, pp. 1–4. Use Feistel Forge for structure and Biham Lens for a bounded differential experiment; neither reproduces the complete book or establishes a full-DES attack.

Chapter 13 · Algorithms

## Compare historical block designs

Introductory coverage

- [Biham Lens](https://systemslibrarian.github.io/crypto-lab-biham-lens/)
- [World Ciphers](https://systemslibrarian.github.io/crypto-lab-world-ciphers/)
- [Misty Lens](https://systemslibrarian.github.io/crypto-lab-misty-lens/)
- [Cipher Museum](https://ciphermuseum.com/)

**Try this:** Pick a historical design and identify its block size, key size and present-day status. In Biham Lens, encrypt under FEAL-4 and trace a chosen difference through its four rounds.

**Coverage boundary:** Biham Lens is the one linked lab that runs an algorithm this chapter names: FEAL-4, an instance of its FEAL-N section. World Ciphers and Misty Lens show later national and 3G designs rather than the chapter’s own, and the external museum carries the historical ones. The museum and linked labs cover a selection, not every algorithm named in this chapter.

Chapter 14 · Algorithms

## Look inside more block ciphers

Introductory coverage

- [World Ciphers](https://systemslibrarian.github.io/crypto-lab-world-ciphers/)
- [Iron Serpent](https://systemslibrarian.github.io/crypto-lab-iron-serpent/)
- [Cipher Museum](https://ciphermuseum.com/)

**Try this:** Compare a historical design with a later cipher and separate design structure from security claims.

**Coverage boundary:** A historical bridge plus later counterparts; neither link reproduces the complete chapter.

Chapter 15 · Algorithms

## Ask what composition buys you

Introductory coverage

- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/)
- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/)
- [Hybrid Guide](https://systemslibrarian.github.io/crypto-lab-hybrid-guide/)

**Try this:** Name the separate security goal of each component before combining them. In Feistel Forge, run the double-DES meet-in-the-middle attack over its reduced keyspace and read why the chapter recommends triple rather than double encryption.

**Coverage boundary:** Feistel Forge covers the chapter’s opening double-encryption section, over a reduced keyspace rather than the full attack. Hybrid KEMs are related composition principles, not the book’s block-encryption constructions, and cascading different block algorithms remains a gap.

Chapter 16 · Algorithms

## Predict a generator; break a stream

Direct coverage

- [LFSR Forge](https://systemslibrarian.github.io/crypto-lab-lfsr-forge/)
- [WEP Crack](https://systemslibrarian.github.io/crypto-lab-wep-crack/)

**Try this:** Recover structure from a linear generator and compare a real protocol’s misuse of a stream cipher.

**Coverage boundary:** Selected stream-generator mechanisms and failures; many historical generators are outside these labs.

Chapter 17 · Algorithms

## Separate entropy from expansion

Modern counterpart

- [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/)
- [DRBG Arena](https://systemslibrarian.github.io/crypto-lab-drbg-arena/)
- [Corrupted Oracle](https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/)

**Try this:** Compare statistically plausible output with a generator whose internal state is exposed.

**Coverage boundary:** Modern generator practice and a historical backdoor example. Passing statistical tests is not a security proof.

Chapter 18 · Algorithms

## Hash, collide and authenticate

Direct coverage

- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/)
- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/)
- [Collision Vault](https://systemslibrarian.github.io/crypto-lab-collision-vault/)
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/)

**Try this:** Find two inputs with the same shortened digest, then transfer a tag between the meaningful letters. Verify that the full digests differ and that a modified tag fails.

**Coverage boundary:** The deliberately shortened SHA-256 example and rainbow chains are later teaching counterparts. The forgery breaks an insecure hash-then-MAC composition, not full SHA-256 or HMAC; historical hash coverage remains selective.

Chapter 19 · Algorithms

## Compute with public and private keys

Direct coverage

- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/)
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/)
- [ElGamal Plain](https://systemslibrarian.github.io/crypto-lab-elgamal-plain/)
- [McEliece Gate](https://systemslibrarian.github.io/crypto-lab-mceliece-gate/)

**Try this:** In Residue Gate, compare Rabin’s four roots and its canonical decryption rule, then use the root oracle to seek factors and check their product. Compare that oracle contract with a padded construction.

**Coverage boundary:** The Rabin connection covers selected square-root constructions and a chosen-ciphertext reduction. The one-bit variant has a separate scope; successful decryption is not CCA security. Log Forge’s Pohlig–Hellman is a discrete-log solver, not the identically named encryption scheme in this chapter.

Chapter 20 · Algorithms

## Sign messages and examine nonce failure

Modern counterpart

- [ECDSA Forge](https://systemslibrarian.github.io/crypto-lab-ecdsa-forge/)
- [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/)
- [Ed25519 Forge](https://systemslibrarian.github.io/crypto-lab-ed25519-forge/)

**Try this:** Reuse a signing nonce where the lab permits it and observe what becomes recoverable.

**Coverage boundary:** Later elliptic-curve counterparts to signature themes; these are not implementations of every historical algorithm in the chapter.

Chapter 21 · Algorithms

## Turn knowledge into a transcript

Direct coverage

- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/)
- [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/)

**Try this:** Identify the commitment, challenge and response in a Schnorr proof, then compare a signature transcript.

**Coverage boundary:** Selected identification and proof-to-signature ideas. Interactive proofs and Fiat–Shamir transformations have different assumptions.

Chapter 22 · Algorithms

## Establish a key with the right peer

Modern counterpart

- [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/)
- [OPAQUE Gate](https://systemslibrarian.github.io/crypto-lab-opaque-gate/)
- [Noise Pipe](https://systemslibrarian.github.io/crypto-lab-noise-pipe/)

**Try this:** Compare an unauthenticated exchange with a password-authenticated or identity-authenticated flow.

**Coverage boundary:** Includes later protocol families; agreement on bits alone does not authenticate the peer.

Chapter 23 · Algorithms

## Revisit the protocol machinery

Modern counterpart

- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/)
- [OT Gate](https://systemslibrarian.github.io/crypto-lab-ot-gate/)
- [Accumulator](https://systemslibrarian.github.io/crypto-lab-accumulator/)
- [Blind Sign](https://systemslibrarian.github.io/crypto-lab-blind-sign/)
- [VSS Gate](https://systemslibrarian.github.io/crypto-lab-vss-gate/)
- [ANDOS and private choice](https://systemslibrarian.github.io/crypto-lab-ot-gate/#andos)

**Try this:** For probabilistic encryption, encrypt the same bit twice in Residue Gate and compare the ciphertexts, then try its algebraic bit flip. For ANDOS, privately choose one message and test why the same receiver key cannot open the other.

**Coverage boundary:** Goldwasser–Micali is a direct probabilistic-encryption connection; several other linked constructions are later counterparts. Randomized ciphertexts do not imply integrity. ANDOS concerns private selection among secrets, distinct from all-or-nothing transforms and exchanging both parties’ secrets.

Chapter 24 · Systems

## Follow cryptography into a system

Direct coverage

- [Kerberos v5](https://systemslibrarian.github.io/crypto-lab-kerberos/)
- [Web of Trust](https://systemslibrarian.github.io/crypto-lab-web-of-trust/)
- [PKI Chain](https://systemslibrarian.github.io/crypto-lab-pki-chain/)

**Try this:** Trace an authentication ticket or certificate chain and name the authority each step trusts.

**Coverage boundary:** Selected systems and trust models. Clipper and Capstone do not yet have a dedicated historical walkthrough here.

Chapter 25 · Systems

## Connect technical choices to policy

Introductory coverage

- [Export Grade](https://systemslibrarian.github.io/crypto-lab-export-grade/)
- [Corrupted Oracle](https://systemslibrarian.github.io/crypto-lab-corrupted-oracle/)
- [IBE Gate](https://systemslibrarian.github.io/crypto-lab-ibe-gate/)

**Try this:** Compare deliberate key-space reduction, a generator backdoor and a key-escrow authority. Who gains power in each design?

**Coverage boundary:** Technical case studies support the discussion. A full crypto-wars timeline and current legal guidance are outside this path.

## About this reading path

Pick a chapter, make a prediction, then change something and inspect the result. You do not need to read the book in order to use this path.

Independent and unaffiliated with the author or publisher. These original exercises link to the book’s topics; they do not reproduce its text or imply endorsement. Chapter connections were reviewed on 20 October 2026.

Optional checkmarks record exploration, not mastery. They stay in this browser when local storage is available.

### What the coverage labels mean

Direct coverage A linked experiment addresses a selected chapter concept. It does not promise complete chapter coverage.

Modern counterpart A later construction explores a related goal; the implementation differs from the book.

Introductory coverage Builds intuition or offers a partial bridge. Read the boundary before treating it as a protocol implementation.

## Keep the book, the demo and the claim distinct

Start with the [author’s official table of contents](https://www.schneier.com/books/applied-cryptography-toc/). Follow each exhibit’s sources and implementation limits. Historical coverage is not current deployment advice, and a passing experiment is not a security proof.

The [Cipher Museum](https://ciphermuseum.com/) supplies additional historical context. For a deeper modern path, continue to [post-quantum cryptography](https://crypto-lab.systemslibrarian.dev/#path-band-post-quantum).
