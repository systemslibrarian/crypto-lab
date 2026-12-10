<!-- Markdown form of https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/, generated from the page by tools/findability.js. -->

_The Joy of Cryptography — Reading Path · Crypto Lab · https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/_

# The Joy of Cryptography

Mike Rosulek · MIT Press · Free online edition

Independent companion · 20 chapters + 2 appendices · [The book online](https://joyofcryptography.com/) · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/)

An undergraduate route through provable security. Every definition in the book is a pair of worlds an attacker tries to tell apart; here you also write or run that attacker. Read, predict, experiment, then explain what the experiment does and does not establish.

**Edition and numbering:** Follows the open-access online edition at joyofcryptography.com, checked chapter by chapter on 7 December 2026: 20 chapters in six parts plus two appendices. Its numbering differs from the January 2021 draft PDF that still circulates, which the author now marks as an old, unmaintained edition; each stop names the matching part of that draft. The book marks some chapters and sections optional (☆). [Check the edition sources](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#sources-title).

[Chapter map and gap report](https://github.com/systemslibrarian/crypto-lab/blob/main/audits/JOY-OF-CRYPTOGRAPHY-GAP-CHECK-2026-12-07.md) · Lab links and titles come from the [catalog](https://github.com/systemslibrarian/crypto-lab/blob/main/CATALOG.md).

1. [1 One-Time Pad and the Provable Security Mindset](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-1)
2. [2 Rudiments of Provable Security](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-2)
3. [3 Secret Sharing](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-3)
4. [4 Modern Computational Cryptography](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-4)
5. [5 Pseudorandom Generators](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-5)
6. [6 Pseudorandom Functions](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-6)
7. [7 Pseudorandom Permutations](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-7)
8. [8 Chosen-Plaintext Attacks Against Encryption](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-8)
9. [9 Chosen-Ciphertext Attacks Against Encryption](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-9)
10. [10 Collision-Resistant Hash Functions](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-10)
11. [11 Universal Hash Functions](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-11)
12. [12 Random Oracles and Other Idealized Models](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-12)
13. [13 Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-13)
14. [14 Public-Key Encryption](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-14)
15. [15 RSA](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-15)
16. [16 Digital Signatures](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-16)
17. [17 Encrypted Messaging and Ratcheting](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-17)
18. [18 Authenticated Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-18)
19. [19 Zero-Knowledge Proofs](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-19)
20. [20 Post-Quantum Cryptography](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-20)
21. [App. Math Review](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#appendix-math)
22. [App. Binary Finite Fields](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#appendix-fields)

## Find your chapter

Chapter 1 · Unconditional cryptography

## One-Time Pad and the Provable Security Mindset

Direct connection

**Learning focus:** Say exactly what the eavesdropper sees before calling a scheme secure

**Read:** §§1.1–1.2 for the problem and the pad; §§1.3–1.4 for formalising an attack and proving security; §§1.5–1.6 for reading a proof and its limits · [Read chapter 1 online](https://joyofcryptography.com/otp/)

**2021 draft PDF:** Chapter 1

**Predict before opening a lab:** Eve sees one ciphertext. If every plaintext of that length is equally consistent with it, what can she still learn? What changes the moment the same key encrypts a second message?

- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/) Direct connection Encrypt and decrypt with XOR, show every plaintext of the right length is consistent with one ciphertext, then crib-drag a two-time pad.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Introductory bridge Preview the shape the book gives every later definition: a hidden choice, an attacker who calls functions, and a measured outcome.

**Experiment:** In OTP Vault, fix one ciphertext and derive the key for two different candidate messages of the same length. Then encrypt two messages under one key and drag a guessed word across their XOR until readable text appears in the other position.

**Explain the result:** Which part of the proof depends on the key being uniform and used once? What can a ciphertext still reveal even under perfect security, such as its length? Why is “I could not break it” a different kind of claim from the security statement in §1.4?

**Coverage boundary:** OTP Vault uses browser-generated bytes to demonstrate the arithmetic; it does not certify physical randomness. A successful decryption or a failed attack proves nothing about security; the proof is the chapter’s, not the lab’s.

**The same idea in other companions:** [Boneh & Shoup, ch. 2: Encryption](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-2)

Chapter 2 · Unconditional cryptography

## Rudiments of Provable Security

Direct connection

**Learning focus:** Treat a security definition as two worlds an attacker cannot tell apart

**Read:** §§2.1–2.3 for attack scenarios and distinguishing; §2.4 for proofs, including the three-hop maneuver (§2.4.1); §§2.5–2.6 for abstract primitives and modular constructions; §2.7 (☆) for real-or-random versus left-or-right · [Read chapter 2 online](https://joyofcryptography.com/provsec/)

**2021 draft PDF:** Chapter 2

**Security game:** Two interchangeable worlds. Hidden Bit runs a left-or-right encryption game and, in its student workspace, a real-or-random-string game where you write the distinguisher.

**Predict before opening a lab:** An attacker sees ciphertexts that are either real encryptions or uniformly random strings. Will a one-byte construction that keeps one plaintext bit visible be detected, and by how much?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Write a JavaScript distinguisher in the student workspace against three fixed real-or-random exercises, and compare it with the built-in left-or-right IND-CPA game. Its hybrid panel moves between games one adjacent hop at a time.
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/) Direct connection Its limits panel computes an exact two-message indistinguishability game for a shortened one-byte pad.

**Experiment:** In Hidden Bit’s student workspace, open the one-byte XOR exercise, run the starter’s blind guess for a batch, then write a distinguisher that checks the preserved bit and run the same batch. Compare the two advantages and their intervals. Then run the built-in IND-CPA game against a deterministic scheme with the re-encryption adversary, and step through two adjacent hybrids.

**Explain the result:** Why is a real-or-random definition stronger than asking the attacker to name a plaintext? How do the left-or-right and real-or-random games in Hidden Bit differ in what the attacker supplies and what it gets back? What must stay unchanged across one hop of a hybrid argument?

**Coverage boundary:** Hidden Bit’s results are finite-trial estimates for the adversary you wrote or chose, reported with confidence intervals. They do not show that two libraries are interchangeable for every attacker; that is what the chapter’s proofs establish. Hidden Bit’s games are its own, not the book’s libraries.

**The same idea in other companions:** [Boneh & Shoup, ch. 2: Encryption](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-2)

Chapter 3 · ☆ optional in the book · Unconditional cryptography

## Secret Sharing

Direct connection

**Learning focus:** Check that too few shares reveal nothing at all

**Read:** §§3.1–3.2 for definitions and 2-out-of-2 sharing; §3.3 for polynomial interpolation; §3.4 for inverses modulo a prime; §3.5 for Shamir secret sharing. The book marks the chapter optional. · [Read chapter 3 online](https://joyofcryptography.com/ss/)

**2021 draft PDF:** Chapter 3

**Predict before opening a lab:** With a 3-of-5 sharing, someone holds two shares. Do they rule out any possible secret? How many polynomials of degree two pass through two given points over a finite field?

- [Shamir Gate](https://systemslibrarian.github.io/crypto-lab-shamir-gate/) Direct connection Share and reconstruct over a finite field, animate interpolation, and propose a secret that is consistent with one fewer share than the threshold.
- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/) Direct connection Compute inverses with extended Euclid and check them, the arithmetic that Lagrange interpolation needs.

**Experiment:** In Shamir Gate, make a 3-of-5 sharing and reconstruct from three shares. Then reveal two shares and propose a different secret; check whether a polynomial still fits. In Clock Arithmetic, compute an inverse modulo a prime and modulo a composite that shares a factor with the value.

**Explain the result:** Why does working modulo a prime guarantee that every nonzero value has an inverse? Explain why two shares of a 3-of-5 scheme are consistent with every secret. How does that differ from security that rests on an attacker’s computing limits?

**Coverage boundary:** Shamir Gate’s Visual Shares tab is Naor and Shamir’s visual 2-of-2 scheme, combined with OR, not the XOR 2-of-2 scheme in §3.2. The lab’s parameters are for teaching; the chapter’s proofs remain reading.

Chapter 4 · Pseudorandomness

## Modern Computational Cryptography

Direct connection

**Learning focus:** Put numbers on “infeasible” and “negligible”

**Read:** §4.1 for the concrete approach; §4.2 for the asymptotic approach; §4.3 for indistinguishability and hybrid proofs; §4.4 for the bad-event technique; §4.5 for birthday probabilities · [Read chapter 4 online](https://joyofcryptography.com/comp/)

**2021 draft PDF:** Chapter 4

**Security game:** A bad-event argument. Hidden Bit’s switching game measures how often the event that separates two worlds, a repeated output, actually happens.

**Predict before opening a lab:** Your browser tests a few million keys a second. How long would 2⁸⁰ keys take? With N = 2¹⁶ possible values, how many random samples do you expect before two repeat?

- [Export Grade](https://systemslibrarian.github.io/crypto-lab-export-grade/) Direct connection Measure your browser’s key-search rate on a real 32-bit register, then extrapolate it to 2⁸⁰ and 2¹²⁸.
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/) Direct connection The Birthday Room repeats a collision experiment for any number of buckets, inputs and trials.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Measure the switching game against its printed collision ceiling, and walk adjacent hybrids one hop at a time.

**Experiment:** In Export Grade, measure the search rate and read the projected times for 2⁸⁰ and 2¹²⁸. In Hash Hunt’s Birthday Room, run 2¹⁶ buckets at three input counts and compare each rate with your estimate. In Hidden Bit, run the switching game at several query counts and note where the measured advantage first exceeds 0.1.

**Explain the result:** Which numbers in this chapter describe work and which describe probability? Why does a bad-event argument only need an upper bound on how often the bad event occurs? When is the concrete statement more useful than the asymptotic one?

**Coverage boundary:** Export Grade’s rate comes from TEA1’s reduced register and is extrapolated, not run, at 2⁸⁰ and 2¹²⁸. Measured probabilities vary between runs; the bounds are proved in the chapter.

**The same idea in other companions:** [Bellare & Rogaway, ch. 4: Pseudorandom Functions](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-4)

Chapter 5 · Pseudorandomness

## Pseudorandom Generators

Direct connection

**Learning focus:** Attack a generator by predicting output you have not seen

**Read:** §5.1 for the definition; §5.3 for the pseudo-one-time pad; §5.4 for extending stretch; §5.5 for attacking pseudorandomness · [Read chapter 5 online](https://joyofcryptography.com/prg/)

**2021 draft PDF:** Chapter 5

**Predict before opening a lab:** A generator’s output passes simple frequency checks. Can you still predict its next output from a few earlier ones? Does a 32-byte key derived from a four-digit PIN have 256 bits of unpredictability?

- [Next Number](https://systemslibrarian.github.io/crypto-lab-next-number/) Direct connection Predict a linear congruential generator from its own recurrence, recover Java’s 48-bit state, and run a next-bit predictor against an LCG and against ChaCha20.
- [LFSR Forge](https://systemslibrarian.github.io/crypto-lab-lfsr-forge/) Direct connection Fit a linear recurrence to observed bits, freeze a 64-bit forecast and check it against unseen output.
- [Good Randomness](https://systemslibrarian.github.io/crypto-lab-good-randomness/) Direct connection Two keys that pass the same visual checks: one from the browser’s generator, one from a four-digit PIN, which a search of 10,000 guesses recovers.
- [ChaCha20 Stream](https://systemslibrarian.github.io/crypto-lab-chacha20-stream/) Modern counterpart A deployed stream cipher used as a pseudo-one-time pad, and what reusing its nonce does.

**Experiment:** In Next Number, read a toy LCG off a few of its outputs and predict the next one; then run the next-bit predictor against the LCG and against ChaCha20. In LFSR Forge, fit a recurrence, freeze a forecast and reveal the continuation. In Good Randomness, recover the PIN-seeded key.

**Explain the result:** Why do statistical checks not show pseudorandomness, while one successful prediction disproves it? Which part of the pseudo-OTP’s security rests on the seed and which on the generator? What did the PIN-seeded key lack?

**Coverage boundary:** Next Number’s frequency checks are illustrative, not NIST statistical tests. A predictor that fails against ChaCha20 is not a proof that ChaCha20 is a secure generator. No lab executes the stretch-extension construction in §5.4.

**The same idea in other companions:** [Boneh & Shoup, ch. 3: Stream ciphers](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-3) · [Understanding Cryptography, ch. 2: Stream Ciphers](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-2) · [Katz & Lindell, ch. 7: Practical Constructions of Symmetric-Key Primitives](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-7)

Chapter 6 · Pseudorandomness

## Pseudorandom Functions

Direct connection

**Learning focus:** Find the query that separates a construction from a random function

**Read:** §6.1 for the definition; §6.2 for attacks on PRFs; §6.4 for the CTR construction; §6.5 (☆) for GGM; §6.6 for CBC-MAC and fixed versus variable input length · [Read chapter 6 online](https://joyofcryptography.com/prf/)

**2021 draft PDF:** Sections 6.1–6.2

**Security game:** PRF distinguishing. MAC Race’s Attack Challenge runs the closely related forgery game against raw CBC-MAC, which is a PRF only for one fixed input length.

**Predict before opening a lab:** Raw CBC-MAC behaves like a random function on one-block inputs. If inputs of different lengths are allowed, can you find two queries whose answers are related in a way a random function’s would not be?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Click paths through a three-level Goldreich–Goldwasser–Micali tree built from real AES.
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) Direct connection A guided raw CBC-MAC forgery on variable-length messages, and an Attack Challenge where you write it yourself against raw CBC-MAC and an AES-CMAC control.
- [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/) Introductory bridge Its Attack Challenge targets AES in counter mode that restarts its counter, the failure the CTR construction’s counter rule exists to prevent.

**Experiment:** In Hidden Bit, follow two inputs that share a prefix through the GGM tree and note which AES outputs they share. In MAC Race’s Attack Challenge, write an adversary that uses tags on short messages to produce a valid tag on a longer one, and run it against raw CBC-MAC and then against CMAC.

**Explain the result:** What exactly does your CBC-MAC attack exploit that a random function would not have? Why does the GGM tree need a length-doubling generator at each node? Which condition keeps the CTR construction from repeating a PRF input?

**Coverage boundary:** Hidden Bit’s GGM tree is a construction lesson, not a sampled security game. MAC Race reports forgery success for your adversary with a confidence interval, not a proof. CMAC is a related fix, not the book’s variable-input construction.

**The same idea in other companions:** [Bellare & Rogaway, ch. 5: Symmetric Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-5)

Chapter 7 · Pseudorandomness

## Pseudorandom Permutations

Direct connection

**Learning focus:** Count the rounds a Feistel network needs before a distinguisher fails

**Read:** §7.1 for the definition; §7.2 for the switching lemma; §7.3 for the Feistel construction; §7.4 for PRPs in practice, including meet-in-the-middle (§7.4.2); §7.5 (☆) for strong PRPs · [Read chapter 7 online](https://joyofcryptography.com/prp/)

**2021 draft PDF:** Sections 6.3–6.5

**Security game:** PRP versus PRF switching, and distinguishing a Feistel network from a random permutation. Hidden Bit runs the first; Feistel Forge runs the second for one to four rounds.

**Predict before opening a lab:** With one Feistel round, half the output is just half the input. How many rounds do you expect before a forward-only distinguisher fails? How many when the attacker can also query the inverse?

- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/) Direct connection Measure distinguishers against one- to four-round Feistel networks with random or DES round functions, step real DES, and run a bounded meet-in-the-middle attack on double DES.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Set a domain size and a query count and measure the switching game against its printed ceiling.
- [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/) Introductory bridge The PRP that is used in practice: trace AES-128/192/256 and its inverse.

**Experiment:** In Feistel Forge, run the round-count matrix with random round functions for one, two, three and four rounds, and note the measured advantage each time. Run the double-DES meet-in-the-middle search. In Hidden Bit, run the switching game at q close to √N.

**Explain the result:** Which relation between inputs and outputs did each low-round distinguisher test? Why does the switching lemma let a proof treat a PRP as a PRF up to a birthday term? Why does double encryption not double the attacker’s exponent?

**Coverage boundary:** Zero measured advantage at four rounds is not a Luby–Rackoff proof. The double-DES search runs on a reduced key space. AES Anatomy shows a real cipher’s structure; it does not show that AES is a PRP.

**The same idea in other companions:** [Boneh & Shoup, ch. 4: Block ciphers](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-4) · [Katz & Lindell, ch. 7: Practical Constructions of Symmetric-Key Primitives](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-7) · [Bellare & Rogaway, ch. 3: Blockciphers](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-3)

Chapter 8 · Symmetric-key encryption

## Chosen-Plaintext Attacks Against Encryption

Direct connection

**Learning focus:** Write the chosen-plaintext attack, then run it

**Read:** §8.1 for the definition and the length side-channel; §8.2 for deterministic encryption; §8.3 for randomized PRF-based encryption; §8.4 for an example attack; §8.5 for ECB, CBC and CTR; §8.6 for non-block-aligned plaintexts; §8.7 (☆) for nonce-based encryption · [Read chapter 8 online](https://joyofcryptography.com/cpa/)

**2021 draft PDF:** Chapters 7 and 8

**Security game:** Chosen-plaintext security in the real-or-random style. AES Modes and Nonce Collision each run it with an oracle your own JavaScript queries; Hidden Bit runs a left-or-right version with supplied adversaries.

**Predict before opening a lab:** Against ECB, how many encryption queries does a real-or-random distinguisher need? Against CTR that restarts its counter for every query, what single relation between two ciphertexts would give it away?

- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/) Direct connection Compare ECB, CBC and CTR on real AES. Its Attack Challenge runs a real-or-random game against unpadded ECB with at most eight queries per game.
- [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/) Direct connection An Attack Challenge against AES-CTR that restarts its counter, beside a repaired control with distinct nonces, and a predictable-IV CBC exercise.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Deterministic versus randomized schemes in a left-or-right game, including a chained-IV CBC fixture where only an IV predictor wins.

**Experiment:** In AES Modes’ Attack Challenge, run the starter, then write a one-query repeated-block distinguisher and run a batch. In Nonce Collision’s Attack Challenge, write a distinguisher for the counter-restarting construction, then run the same code against the repaired control. In Hidden Bit, compare re-encryption against a deterministic scheme with the chained-IV fixture.

**Explain the result:** Why is every deterministic scheme insecure under this definition? Your CTR attack fails against the repaired control: what does that failure show, and what does it not show? How does the plaintext-length side-channel in §8.1.1 shape what the definition can promise?

**Coverage boundary:** Every result is a finite-trial estimate for the adversary you wrote or chose, with a confidence interval. The labs do not prove that CBC or CTR with fresh randomness is secure; that is the chapter’s proof. Non-block-aligned handling and nonce-based encryption are only partly illustrated.

**The same idea in other companions:** [Bellare & Rogaway, ch. 5: Symmetric Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-5) · [Katz & Lindell, ch. 3: Private-Key Encryption](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-3) · [Boneh & Shoup, ch. 4: Block ciphers](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-4)

Chapter 9 · Symmetric-key encryption

## Chosen-Ciphertext Attacks Against Encryption

Direct connection

**Learning focus:** Turn a decryption error into a decryption oracle

**Read:** §9.1 for format-oracle attacks and malleability; §§9.2–9.3 for the CCA definition and attack strategies; §9.4 for MACs; §9.5 for encrypt-then-MAC; §9.6 for authenticated encryption and associated data · [Read chapter 9 online](https://joyofcryptography.com/cca/)

**2021 draft PDF:** Chapter 9, Sections 10.1 and 10.4, and Sections 12.1–12.2

**Security game:** Forgery under chosen-message attack, which §9.4 introduces for MACs. MAC Race’s Attack Challenge runs it with a private tagging oracle.

**Predict before opening a lab:** A server decrypts any ciphertext and only says whether the plaintext was well formed. How many queries per byte do you expect to need to read a whole message? Would checking a MAC first leave anything to learn?

- [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/) Direct connection Recover AES-CBC plaintext byte by byte from a padding-validity response, and run the same attack against leaky, silent and encrypt-then-MAC servers.
- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/) Direct connection Compare encrypt-then-MAC, MAC-then-encrypt and encrypt-and-MAC with real AES-CBC and HMAC, and run a padding oracle against two of them.
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) Direct connection An Attack Challenge where you write a MAC forger against raw CBC-MAC and an AES-CMAC control.
- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/) Direct connection Run GCM and CCM and see authenticated decryption reject a tampered ciphertext.

**Experiment:** In Padding Oracle, recover one byte, then a full block, then run the attack against the three server types. In Protocol Compose, run the padding-oracle panel against MAC-then-encrypt and then encrypt-then-MAC. In AES Modes, flip one bit of a GCM ciphertext and decrypt.

**Explain the result:** What does the format oracle reveal, and why is it enough? Why does verifying the tag before decrypting remove the attacker’s signal? What does associated data protect that the ciphertext does not carry?

**Coverage boundary:** The padding oracle attacks CBC padding; §9.1’s own example uses a different format check on CTR, which no lab runs. A defeated attack is not a CCA proof. GCM and CCM are standards illustrating §9.6, not its constructions.

**The same idea in other companions:** [Katz & Lindell, ch. 5: CCA-Security and Authenticated Encryption](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-5) · [Boneh & Shoup, ch. 9: Authenticated Encryption](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-9) · [Understanding Cryptography, ch. 13: Message Authentication Codes (MACs)](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-13) · [Bellare & Rogaway, ch. 5: Symmetric Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-5)

Chapter 10 · Hashing

## Collision-Resistant Hash Functions

Direct connection

**Learning focus:** Separate finding a collision from extending a hash you were given

**Read:** §10.1 for the definition; §10.2 for real-world hashes and password hashing; §10.3 for composition; §10.4 for Merkle–Damgård; §10.5 for length extension, hash-then-PRF, NMAC and HMAC · [Read chapter 10 online](https://joyofcryptography.com/crhf/)

**2021 draft PDF:** Chapter 11

**Predict before opening a lab:** You hold SHA-256(secret ‖ message) but not the secret. Can you compute a valid digest for a longer message? Would HMAC with the same secret stop you?

- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/) Direct connection Forge a bare SHA-256 prefix MAC by length extension, compare Merkle–Damgård, sponge and tree constructions, and compute an AES-based compression function.
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/) Direct connection Find real collisions on shortened SHA-256 outputs and build Joux multicollisions in a toy iterated hash.
- [Collision Vault](https://systemslibrarian.github.io/crypto-lab-collision-vault/) Direct connection Verify published MD5 and SHA-1 collision pairs, append a common suffix, and contrast full-round SHA-256 and SHA3-256.
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) Direct connection Compute HMAC and run its bounded secret-prefix length-extension lesson beside it.
- [Bcrypt Forge](https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/) Direct connection Salted, deliberately slow password hashing against a simulated database breach.

**Experiment:** In Hash Zoo, publish a prefix-MAC tag and forge an extended message from it. In Hash Hunt, find a collision at two truncation widths. In Collision Vault, verify the SHAttered pair and append equal bytes to both files. In Bcrypt Forge, attack the unsalted MD5 records and then salted bcrypt.

**Explain the result:** Which property of Merkle–Damgård makes length extension possible, and how does HMAC’s nesting remove it? Why does a common suffix preserve a collision? What does a salt change for an attacker who precomputed a table?

**Coverage boundary:** Hash Hunt attacks shortened outputs, not full SHA-256; Collision Vault verifies published pairs rather than computing them. The composition and Merkle–Damgård proofs remain reading.

**The same idea in other companions:** [Katz & Lindell, ch. 6: Hash Functions and Applications](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-6) · [Bellare & Rogaway, ch. 6: Hash Functions](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-6) · [Understanding Cryptography, ch. 11: Hash Functions](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-11) · [Boneh & Shoup, ch. 8: Message integrity from collision resistant hashing](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-8)

Chapter 11 · ☆ optional in the book · Hashing

## Universal Hash Functions

Direct connection

**Learning focus:** Use a polynomial as a one-time authenticator, then reuse it

**Read:** §11.1 for the definition; §11.2 for the UHF paradigm for PRFs; §11.3 for CBC-MAC as a UHF; §11.4 for polynomial hashing, GHASH and GCM. The book marks the chapter optional. · [Read chapter 11 online](https://joyofcryptography.com/uhf/)

**2021 draft PDF:** Sections 12.3–12.4

**Predict before opening a lab:** A polynomial MAC is evaluated at a secret point. If the same point authenticates two different messages, how many unknowns does an attacker face, and how many equations?

- [Poly1305 MAC](https://systemslibrarian.github.io/crypto-lab-poly1305-mac/) Direct connection Step Poly1305’s polynomial evaluation, then authenticate two messages under one one-time key and forge a third.
- [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/) Direct connection Reuse an AES-GCM nonce, recover the GHASH key and forge a tag; compare AES-GCM-SIV.
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) Direct connection Compare GHASH alone with GCM’s authentication, and PMAC’s parallel structure with CMAC.

**Experiment:** In Poly1305 MAC, run the Polynomial Stepper on a short message, then the key-reuse forgery. In Nonce Guard, encrypt two messages under a repeated nonce and run the attack. Compare what each attack recovered.

**Explain the result:** Why is a universal hash safe for one message under a fresh key but not for two? How does GCM hide the GHASH output, and why does a repeated nonce undo that? What does GCM-SIV change about the consequence of reuse?

**Coverage boundary:** Poly1305 and GHASH are the standardized polynomial hashes; the book’s general constructions and bounds are not executed. Nonce Guard’s attack needs a repeated nonce; it is not an attack on correctly used GCM.

**The same idea in other companions:** [Katz & Lindell, ch. 4: Message Authentication Codes](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-4) · [Boneh & Shoup, ch. 7: Message integrity from universal hashing](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-7) · [Bellare & Rogaway, ch. 7: Message Authentication](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-7)

Chapter 12 · Hashing

## Random Oracles and Other Idealized Models

Introductory bridge

**Learning focus:** Notice when a proof assumes an ideal object no real function is

**Read:** §12.1 for the random-oracle model; §12.2 for PRFs and CRHFs from random oracles; §12.3 (☆) for the ideal-permutation model and sponges (§12.3.1); §12.4 (☆) for the ideal-cipher model · [Read chapter 12 online](https://joyofcryptography.com/ro/)

**2021 draft PDF:** no matching chapter

**Predict before opening a lab:** A sponge absorbs input into part of a large state and permutes it. If the permutation were ideal, which part of the state would an attacker have to guess to find a collision?

- [KMAC Gate](https://systemslibrarian.github.io/crypto-lab-kmac-gate/) Direct connection Step the Keccak-f[1600] permutation, see SHA3-256 padding and the rate/capacity split, squeeze SHAKE output and compute a KMAC tag.
- [Ascon](https://systemslibrarian.github.io/crypto-lab-ascon/) Direct connection A smaller permutation-based design: step Ascon’s permutation round by round and walk its sponge-like absorption and finalisation.
- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/) Introductory bridge Hash-based commitments, which are usually analysed by modelling the hash as a random oracle.

**Experiment:** In KMAC Gate, hash a short message and inspect the state after each permutation call, locating the capacity bits that input never touches directly. In Ascon, step one round of the permutation and then a full message. In Commit Gate, commit to a bid with a fresh salt and try to open it differently.

**Explain the result:** What does the capacity protect in a sponge? Why can a proof in the random-oracle model not be checked by running any concrete hash? What does Commit Gate’s salt contribute to hiding?

**Coverage boundary:** No lab can instantiate a random oracle, an ideal permutation or an ideal cipher; the models are reasoning tools the chapter defines. The labs show real permutations and real hash functions, which is exactly what the models abstract.

Chapter 13 · Asymmetric-key cryptography

## Key Exchange

Direct connection

**Learning focus:** Choose a group in which the discrete log really is hard

**Read:** §13.1 for cyclic groups, discrete logs and exponentiation; §13.2 for Diffie–Hellman and choosing a strong group (§13.2.2); §13.3 for key exchange in the abstract; §13.4 (☆) for elliptic curves and their pitfalls (§13.4.4) · [Read chapter 13 online](https://joyofcryptography.com/ke/)

**2021 draft PDF:** Chapter 14

**Predict before opening a lab:** Two groups have about the same size, but one has an order made only of small primes. Do you expect a discrete log to cost the same in both? What could go wrong if a receiver accepts a point that is not on its curve?

- [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/) Direct connection Compute finite-field Diffie–Hellman with small parameters and brute-force a toy discrete log; walk elliptic-curve scalar multiplication one addition at a time.
- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/) Direct connection Find orders, generators and subgroups, then run a small finite-field exchange with explicit guess counts.
- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/) Direct connection Run Pohlig–Hellman on smooth-modulus and safe-prime fixtures, and forge groups with chosen discrete-log weaknesses.
- [Point Arithmetic](https://systemslibrarian.github.io/crypto-lab-ec-point-arithmetic/) Direct connection Add points over the reals and over a finite field, and step double-and-add.
- [Twist Trap](https://systemslibrarian.github.io/crypto-lab-twist-trap/) Direct connection Switch validation off and recover a scalar from twist and invalid-curve queries.

**Experiment:** In Clock Arithmetic, find a generator modulo a small prime and a subgroup of smaller order. In Log Forge, run Pohlig–Hellman on the smooth fixture and then on the safe-prime fixture. In Twist Trap, run the five twist queries with validation off and then on.

**Explain the result:** Why does a smooth group order help the attacker, and why does a safe prime help the defender? Why must a receiver validate the points it is sent? What separates computing g^ab from deciding whether a value equals it?

**Coverage boundary:** All groups here are at teaching size; a budget stop is not a hardness claim. Twist Trap’s attack needs validation to be switched off.

**The same idea in other companions:** [Understanding Cryptography, ch. 8: Cryptosystems Based on the Discrete Logarithm Problem](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-8) · [Katz & Lindell, ch. 9: Number Theory and Cryptographic Hardness Assumptions](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-9) · [Boneh & Shoup, ch. 10: Public key tools](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-10) · [Bellare & Rogaway, ch. 10: Number-Theoretic Primitives](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-10)

Chapter 14 · Asymmetric-key cryptography

## Public-Key Encryption

Direct connection

**Learning focus:** Encrypt to a public key, then let the attacker decrypt everything else

**Read:** §14.1 for the definitions; §14.2 for one-time versus many-time security; §14.3 for El Gamal; §14.4 for the Fujisaki–Okamoto construction; §14.5 for hybrid encryption; §14.6 for key encapsulation and the El Gamal KEM · [Read chapter 14 online](https://joyofcryptography.com/pke/)

**2021 draft PDF:** Chapter 15

**Security game:** Chosen-ciphertext security for public-key encryption. Hidden Bit runs it against El Gamal and RSA-OAEP with an oracle that refuses only the exact challenge.

**Predict before opening a lab:** If a decryption oracle refuses only the exact challenge ciphertext, can an attacker learn the challenge’s plaintext from a related El Gamal ciphertext? What should a KEM do when handed a ciphertext it did not produce?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Run the CCA2 game against El Gamal and RSA-OAEP, and wrap a CPA adversary in a reduction to DDH.
- [ElGamal Plain](https://systemslibrarian.github.io/crypto-lab-elgamal-plain/) Direct connection Encrypt with a fresh exponent and multiply a ciphertext to change its plaintext.
- [HPKE Envelope](https://systemslibrarian.github.io/crypto-lab-hpke-envelope/) Direct connection A standard KEM-plus-AEAD hybrid (RFC 9180): its DH-based KEM, key schedule and AEAD, with every stage shown.
- [KEM Trap](https://systemslibrarian.github.io/crypto-lab-kem-trap/) Modern counterpart Step ML-KEM-768’s Fujisaki–Okamoto-style decapsulation and see implicit rejection return a pseudorandom key for a flipped ciphertext bit.
- [Iron Letter](https://systemslibrarian.github.io/crypto-lab-iron-letter/) Direct connection Seal a message with an ECIES-style hybrid and with RSA-OAEP, and see an unauthenticated key substitution succeed.

**Experiment:** In Hidden Bit, run the El Gamal CCA2 game and read the trace of the refused and answered queries. In ElGamal Plain, multiply a ciphertext and decrypt. In KEM Trap, flip one ciphertext bit and step through decapsulation. In HPKE Envelope, follow one Base-mode seal from KEM output to AEAD ciphertext.

**Explain the result:** Why is El Gamal secure against chosen-plaintext but not chosen-ciphertext attack? What does re-encryption inside Fujisaki–Okamoto decapsulation check, and why does ML-KEM reject implicitly rather than with an error? Which assumptions belong to the KEM and which to the data encryption?

**Coverage boundary:** KEM Trap runs the Fujisaki–Okamoto variant inside ML-KEM, not the book’s generic construction applied to El Gamal. A rejected modification is not a CCA proof. HPKE’s KEM is DH-based like the El Gamal KEM, but it is a standard, not the book’s scheme.

**The same idea in other companions:** [Bellare & Rogaway, ch. 11: Asymmetric Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-11) · [Katz & Lindell, ch. 12: Public-Key Encryption](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-12) · [Boneh & Shoup, ch. 12: Chosen ciphertext secure public key encryption](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-12)

Chapter 15 · Asymmetric-key cryptography

## RSA

Direct connection

**Learning focus:** Do RSA’s arithmetic by hand before trusting its assumption

**Read:** §15.1 for arithmetic modulo a composite; §15.2 for the RSA function and assumption; §15.3 for a KEM from RSA; §15.4 (☆) for the Chinese remainder theorem and its uses in RSA · [Read chapter 15 online](https://joyofcryptography.com/rsa/)

**2021 draft PDF:** Sections 13.1–13.2 and 13.4–13.5

**Predict before opening a lab:** The same short message is encrypted with exponent 3 under three different moduli, with no padding. Can an eavesdropper recover it without factoring anything?

- [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/) Direct connection Generate small keys, compute φ and the private inverse, and follow square-and-multiply.
- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/) Direct connection Compute inverses modulo composites and recombine residues with the Chinese remainder theorem, checking each step.
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/) Direct connection Run Håstad’s broadcast attack with CRT and a cube root, and contrast it with OAEP.
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/) Direct connection Factor small moduli with Pollard rho, p − 1 and the quadratic sieve.

**Experiment:** In Educational RSA, generate a key and verify that e·d ≡ 1 modulo φ(N). In Clock Arithmetic, recombine two residues with CRT. In RSA Forge, run the e = 3 broadcast attack and then the OAEP contrast. Factor a small modulus in Factor Forge.

**Explain the result:** Why does unpadded RSA with a small exponent fall to the broadcast attack? Why is inverting RSA not known to be as hard as factoring? How does CRT speed up decryption?

**Coverage boundary:** No lab runs the RSA-based KEM in §15.3; RSA-OAEP is a different construction. Every modulus here is small enough to factor; that is the point, not a statement about real keys.

**The same idea in other companions:** [Understanding Cryptography, ch. 7: The RSA Cryptosystem](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-7) · [Katz & Lindell, ch. 9: Number Theory and Cryptographic Hardness Assumptions](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-9) · [Boneh & Shoup, ch. 10: Public key tools](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-10) · [Bellare & Rogaway, ch. 10: Number-Theoretic Primitives](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-10)

Chapter 16 · Asymmetric-key cryptography

## Digital Signatures

Direct connection

**Learning focus:** Forge a signature on a message nobody signed

**Read:** §16.1 for the security definition; §16.2 for textbook RSA signatures, RSA-PSS and its proof; §16.3 for hash-then-sign and certificate chains · [Read chapter 16 online](https://joyofcryptography.com/sig/)

**2021 draft PDF:** Section 13.3

**Security game:** Forgery under chosen-message attack for signatures. Hidden Bit runs it against textbook RSA, RSA-PSS, Ed25519 and ECDSA, and separates a new message from new bytes on an old one.

**Predict before opening a lab:** With textbook RSA signatures, can someone who has seen two signatures make a third without the private key? Does a second valid ECDSA signature on an already signed message count as a forgery?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Produce multiplicative and blinding forgeries against textbook RSA, try the same against RSA-PSS and Ed25519, and compute ECDSA’s alternative signature.
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/) Direct connection Sign and verify with RSA-PSS and inspect its encoding beside raw RSA and PKCS#1 v1.5.
- [PKI Chain](https://systemslibrarian.github.io/crypto-lab-pki-chain/) Direct connection Validate a certificate chain to a root, tamper with a node, and compare revocation policies.

**Experiment:** In Hidden Bit, request two textbook RSA signatures and submit their product as a forgery; switch to RSA-PSS and try again. Create the ECDSA alternative signature and compare the two forgery goals. In PKI Chain, run validation, tamper with the intermediate, and run it again.

**Explain the result:** Which algebraic property does the textbook forgery use, and what in PSS removes it? Why might a protocol care about strong unforgeability? What does verifying a chain establish about the person behind the leaf key?

**Coverage boundary:** A failed forgery is not a proof; the PSS security argument in §16.2.4 remains reading. PKI Chain models validation and omits real X.509 parsing.

**The same idea in other companions:** [Katz & Lindell, ch. 13: Digital Signature Schemes](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-13) · [Boneh & Shoup, ch. 13: Digital signatures](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-13) · [Bellare & Rogaway, ch. 12: Digital signatures](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-12)

Chapter 17 · Advanced topics

## Encrypted Messaging and Ratcheting

Direct connection

**Learning focus:** Move the compromise point and see which messages survive

**Read:** §17.1 for forward secrecy and the symmetric ratchet; §17.2 for post-compromise secrecy and the asymmetric ratchet; §17.3 for the double ratchet and Signal; §17.4 for group messaging, MLS and updatable PKE · [Read chapter 17 online](https://joyofcryptography.com/msg/)

**2021 draft PDF:** no matching chapter

**Predict before opening a lab:** An attacker steals one party’s current state in the middle of a conversation. Which earlier messages can it read? Which later messages become unreadable again, and what has to happen first?

- [Ratchet Wire](https://systemslibrarian.github.io/crypto-lab-ratchet-wire/) Direct connection Exchange messages through a real Double Ratchet, move the compromise point, recover from a break-in with a fresh DH step, and inspect per-message keys.
- [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/) Direct connection The asynchronous setup that starts a Signal session: three or four DH terms, signed prekeys, and a substituted bundle.
- [MLS Group](https://systemslibrarian.github.io/crypto-lab-mls-group/) Modern counterpart A teaching subset of MLS: TreeKEM, epochs and member changes.

**Experiment:** In Ratchet Wire, send several messages, then move the compromise point and note which keys the attacker gets. Compromise Bob’s state, send a fresh message from Alice, and complete Bob’s DH ratchet. In MLS Group, add and remove a member and watch the epoch change.

**Explain the result:** Why does deleting old chain keys give forward secrecy, and why does that not recover from a compromise by itself? What does each new DH ratchet step contribute? Why does a group need a tree rather than pairwise ratchets?

**Coverage boundary:** MLS Group is a classical teaching subset without signatures, authenticated framing or confirmation tags. Updatable PKE (§17.4.1) is not executed. Ratchet Wire’s compromise explorer is a simulation beside its real ratchet.

Chapter 18 · Advanced topics

## Authenticated Key Exchange

Direct connection

**Learning focus:** Remove one protection and find the attack it was stopping

**Read:** §18.1 for the problem and security model; §18.2 for authenticating with signatures, up to SIGMA (§18.2.4); §18.3 for implicit authentication, up to triple Diffie–Hellman (§18.3.5); §18.4 for practice · [Read chapter 18 online](https://joyofcryptography.com/ake/)

**2021 draft PDF:** no matching chapter

**Predict before opening a lab:** Each party signs its own Diffie–Hellman share. Can an attacker still make one party believe it shares a key with someone other than the actual peer? Which value would you add to the signature to stop it?

- [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/) Direct connection Interpose an attacker in unauthenticated Diffie–Hellman, then run a signed handshake and one where the attacker substitutes a share.
- [AKE Ladder](https://systemslibrarian.github.io/crypto-lab-ake-ladder/) Modern counterpart Boneh and Shoup’s authenticated exchanges: remove one protection at a time and watch a scripted attack land on real transcripts.
- [X3DH Wire](https://systemslibrarian.github.io/crypto-lab-x3dh-wire/) Direct connection The triple Diffie–Hellman pattern in a deployed protocol, with an optional fourth term from a one-time prekey.
- [TLS Handshake](https://systemslibrarian.github.io/crypto-lab-tls-handshake/) Direct connection A TLS 1.3 teaching model: signatures, transcript hashing and the key schedule, with relay and substitution strategies.

**Experiment:** In DH MITM, run the relay attack, then the signed handshake with a substituted share. In AKE Ladder, pick an insecure variation, run the attack, restore the missing field and replay. In X3DH Wire, replace Bob’s whole signed bundle and see what Alice’s checks still accept.

**Explain the result:** Why must the signed data name the peer’s identity as well as the shares? How does triple Diffie–Hellman authenticate without a signature? What is the attacker’s goal in each AKE Ladder variation?

**Coverage boundary:** The SIGMA protocol itself is not executed; AKE Ladder’s protocols are Boneh and Shoup’s, a different family. The labs show attacks on stated variants, not proofs in the chapter’s model.

**The same idea in other companions:** [Boneh & Shoup, ch. 21: Authenticated Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-21) · [Bellare & Rogaway, ch. 13: Authenticated Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-13)

Chapter 19 · Advanced topics

## Zero-Knowledge Proofs

Direct connection

**Learning focus:** Prove you know a discrete log without revealing it

**Read:** §19.1 for Schnorr identification; §19.2 for sigma protocols; §19.3 for further examples, discrete-log equality (§19.3.1) and AND/OR proofs (§19.3.2); §19.4 for Fiat–Shamir and Schnorr signatures · [Read chapter 19 online](https://joyofcryptography.com/zk/)

**2021 draft PDF:** no matching chapter

**Predict before opening a lab:** A prover answers one random challenge per round. If it could answer two different challenges for the same commitment, what could a verifier compute? What happens to the secret if the prover’s nonce leaks?

- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/) Direct connection Run Schnorr identification and its nonce leak, Okamoto and Guillou–Quisquater proofs with rewinding, a cheater who knows only public data, and a Fiat–Shamir proof.
- [Threshold Decrypt](https://systemslibrarian.github.io/crypto-lab-threshold-decrypt/) Direct connection Chaum–Pedersen proofs that each partial decryption used the right key share, checked before shares are combined.
- [Schnorr Forge](https://systemslibrarian.github.io/crypto-lab-schnorr-forge/) Modern counterpart BIP-340 Schnorr signatures: the signing equation, verification and nonce-reuse key recovery.

**Experiment:** In ZK Proof Lab, run Schnorr identification honestly and then as a cheater, and reveal the nonce. Rewind an Okamoto proof and compare the two answers. Generate a Fiat–Shamir proof and tamper with its message. In Threshold Decrypt, inject a forged partial and verify the proofs.

**Explain the result:** Why does answering two challenges for one commitment reveal the witness? What does Fiat–Shamir replace the verifier with? What statement does a Chaum–Pedersen proof establish about two discrete logarithms?

**Coverage boundary:** AND/OR compositions (§19.3.2) are not executed. ZK Proof Lab’s groups are toy-sized; BIP-340 is a specific standard rather than the book’s generic Schnorr signature.

**The same idea in other companions:** [Boneh & Shoup, ch. 19: Identification and signatures from Sigma protocols](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-19)

Chapter 20 · Advanced topics

## Post-Quantum Cryptography

Direct connection

**Learning focus:** Separate what quantum search costs from what Shor breaks

**Read:** §20.1 for quantum attacks on symmetric (§20.1.1) and asymmetric (§20.1.2) cryptography; §20.2 for learning with errors; §20.3 for key exchange from LWE · [Read chapter 20 online](https://joyofcryptography.com/pq/)

**2021 draft PDF:** no matching chapter

**Predict before opening a lab:** Grover’s algorithm searches 2¹²⁸ keys in about 2⁶⁴ steps. Does that break AES-128 the way Shor breaks RSA? Why do a few small errors make A·s = b hard to solve?

- [Grover](https://systemslibrarian.github.io/crypto-lab-grover/) Direct connection Step amplitude amplification and compare classical and idealised quantum search counts and their effect on AES key sizes.
- [Shor](https://systemslibrarian.github.io/crypto-lab-shor/) Direct connection A small classical simulation of period finding and factoring.
- [Frodo Vault](https://systemslibrarian.github.io/crypto-lab-frodo-vault/) Direct connection Toy LWE from first principles, with and without noise, and the real FrodoKEM beside ML-KEM.
- [Lattice Gentle](https://systemslibrarian.github.io/crypto-lab-lattice-gentle/) Direct connection Solve noisy equations, compare bases and run toy Kyber end to end.
- [Kyber Vault](https://systemslibrarian.github.io/crypto-lab-kyber-vault/) Modern counterpart ML-KEM, the standardized lattice KEM, with its key and ciphertext sizes.

**Experiment:** In Grover, step the amplification for a small search space and compare iteration counts with classical search. Run Shor on a small composite. In Frodo Vault, solve the clean toy LWE system, add noise and try again. In Kyber Vault, run encapsulation and decapsulation and note the sizes.

**Explain the result:** Why does doubling a symmetric key length answer Grover while public-key schemes need new assumptions? What makes the noisy system hard where the clean one was easy? Which steps of LWE key exchange would fail if the noise were too large?

**Coverage boundary:** The quantum labs run on classical hardware at tiny sizes. Toy LWE instances are solvable by design. ML-KEM is a practical counterpart to §20.3, not its construction.

**The same idea in other companions:** [Katz & Lindell, ch. 14: Quantum-Secure Cryptography](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-14) · [Boneh & Shoup, ch. 17: Post-quantum cryptography from lattices](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-17)

Appendix

## Math Review

Direct connection

**Learning focus:** Practise the arithmetic the chapters assume

**Read:** §A.1 for strings and XOR; §A.2 for probability; §A.3 for modular arithmetic; §A.4 for exponents and logarithms; §A.5 for big-O; §A.6 for linear algebra · [Read this appendix online](https://joyofcryptography.com/math-review/)

**2021 draft PDF:** Chapter 0

**Predict before opening a lab:** What is −7 mod 12? If a ≡ b mod n, is a·c ≡ b·c mod n for every c? Is the converse true?

- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/) Direct connection Signed residues, addition and multiplication tables, inverses and their preconditions, each checked independently.
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/) Introductory bridge XOR on real byte strings, with the key derived for any candidate message.

**Experiment:** In Clock Arithmetic, reduce several negative numbers modulo 12, then compare the addition and multiplication tables and find which rows have inverses. In OTP Vault, encrypt one message and XOR the ciphertext with a different candidate to read off its key.

**Explain the result:** Why can a ≡ b and a·c ≡ b·c hold without being able to cancel c? Why is XOR its own inverse?

**Coverage boundary:** Both labs use small, bounded values for practice; they do not cover the probability, big-O or linear-algebra sections.

Appendix

## Binary Finite Fields

Direct connection

**Learning focus:** Multiply bytes as polynomials and find their inverses

**Read:** The appendix on binary finite fields, which follows on from inverses modulo a prime in §3.4 · [Read this appendix online](https://joyofcryptography.com/fields/)

**2021 draft PDF:** no matching chapter

**Predict before opening a lab:** If bytes are polynomials over GF(2) reduced by a fixed degree-8 polynomial, what is the sum of a byte with itself? Does every nonzero byte have a multiplicative inverse?

- [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/) Direct connection Build GF(2⁸) multiplication and inversion, then the AES S-box from them.
- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) Introductory bridge GHASH multiplies in GF(2¹²⁸), the same kind of field at a larger size.

**Experiment:** In AES Anatomy, multiply two bytes in GF(2⁸) and then compute one byte’s inverse; confirm the product is 1. Follow the S-box entry for that byte.

**Explain the result:** Why does the field need an irreducible polynomial? Why is addition in GF(2ⁿ) just XOR?

**Coverage boundary:** AES Anatomy uses AES’s own field polynomial; the appendix’s general treatment is not covered beyond it.

## About this reading path

Read the indicated sections online. Before opening a lab, write down your prediction, as a number where the chapter gives you one. Change the named inputs, record the outcome, and explain both the result and the limits of the experiment.

Read → predict → experiment → explain

This is an independent educational companion by Paul A. Clark, unaffiliated with Mike Rosulek, Oregon State University or the MIT Press. No author or publisher endorsement is implied. All activity prompts are original. No text, figures, security games, exercises or solutions from the book are reproduced, adapted or rehosted.

### What the connection labels mean

Direct connection A lab addresses a selected idea, construction or attack in the reading. Its note and the stop’s coverage boundary state which part.

Modern counterpart A different construction or a later standard illustrates a related idea. The lab note explains the distinction.

Introductory bridge An intuition builder or partial connection. The missing operations, assumptions or reasoning remain reading work.

Each lab has its own connection label. The study-stop label describes its overall connection and controls filtering. None of these labels means complete chapter coverage.

**Security game lines:** where a lab actually runs a security game for the chapter, the stop names the game in this companion’s own words and says which lab runs it. The lab’s game is its own implementation, not one of the book’s libraries.

**Measurements are not proofs:** a measured advantage is an estimate for one adversary over finitely many trials. The book’s proofs cover every attacker; that is reading work, and the experiments are there to make the definitions concrete.

Optional checkmarks record exploration, not mastery. Progress is separate from the other reading paths and stays in this browser when storage is available. If storage is unavailable, checkmarks still work for the current visit.

## Book, edition and sources

Mike Rosulek. _The Joy of Cryptography_. MIT Press. Online edition at joyofcryptography.com, open access under the [Creative Commons Attribution-NonCommercial-NoDerivatives 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) licence.

- [The online edition and its contents](https://joyofcryptography.com/)
- [Preface: notes for students and teachers, the online edition and errata](https://joyofcryptography.com/preface/)
- [The author’s bug tracker for the book](https://github.com/rosulek/joc/issues)
- [This path’s chapter map, coverage evidence and gap list](https://github.com/systemslibrarian/crypto-lab/blob/main/audits/JOY-OF-CRYPTOGRAPHY-GAP-CHECK-2026-12-07.md)

**Edition check:** On 7 December 2026 every chapter number, title and section number on this page was read from the corresponding page of the online edition. The preface lists errata in the print edition that the online edition already corrects, so this page follows the online text.

**Older draft PDF:** a draft dated 3 January 2021, with chapters 0–15, still circulates and is linked from many course pages. Its own pages now say it is an old edition, no longer maintained as of January 2026, and the author recommends the newer edition. Each stop names the matching part of that draft, found by comparing the two editions’ chapter and section headings. The draft has no chapters matching random oracles, encrypted messaging, authenticated key exchange, zero knowledge, post-quantum cryptography or binary fields.

Online edition chapters and the matching part of the January 2021 draft
Online edition2021 draft PDF

1. One-Time Pad and the Provable Security MindsetChapter 1

2. Rudiments of Provable SecurityChapter 2

3. Secret SharingChapter 3

4. Modern Computational CryptographyChapter 4

5. Pseudorandom GeneratorsChapter 5

6. Pseudorandom FunctionsSections 6.1–6.2

7. Pseudorandom PermutationsSections 6.3–6.5

8. Chosen-Plaintext Attacks Against EncryptionChapters 7 and 8

9. Chosen-Ciphertext Attacks Against EncryptionChapter 9, Sections 10.1 and 10.4, and Sections 12.1–12.2

10. Collision-Resistant Hash FunctionsChapter 11

11. Universal Hash FunctionsSections 12.3–12.4

12. Random Oracles and Other Idealized ModelsNo matching chapter

13. Key ExchangeChapter 14

14. Public-Key EncryptionChapter 15

15. RSASections 13.1–13.2 and 13.4–13.5

16. Digital SignaturesSection 13.3

17. Encrypted Messaging and RatchetingNo matching chapter

18. Authenticated Key ExchangeNo matching chapter

19. Zero-Knowledge ProofsNo matching chapter

20. Post-Quantum CryptographyNo matching chapter

Appendix: Math ReviewChapter 0

Appendix: Binary Finite FieldsNo matching chapter

**Rights:** the book is licensed CC BY-NC-ND 4.0, which permits sharing with attribution but not derivative works. This page therefore links to the book and contains only original activities and section pointers. Links to the book do not place it under this repository’s MIT licence.

Other current companions: [Bellare and Rogaway’s Introduction to Modern Cryptography](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/), graduate notes in the same game-playing tradition, [Katz and Lindell](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/), [Boneh and Shoup](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/) and [Understanding Cryptography](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/). Each follows its own source and states its coverage limits.

[Suggest a correction](https://github.com/systemslibrarian/crypto-lab/issues/new) with the chapter, lab and claim that should change.
