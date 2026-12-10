<!-- Markdown form of https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/, generated from the page by tools/findability.js. -->

_Bellare & Rogaway, Introduction to Modern Cryptography — Reading Path · Crypto Lab · https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/_

# Introduction to Modern Cryptography

Mihir Bellare & Phillip Rogaway · Class notes, 11 May 2005 · Free PDF

Independent companion · 15 chapters + 2 appendices · [The notes (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf) · [Bellare’s current CSE 207 slides](https://cseweb.ucsd.edu/~mihir/cse207/slides.html)

These notes build cryptography from concrete security: an adversary with stated resources, a game it plays, and an advantage you can bound. Read, predict a number or an outcome, run the experiment, then explain what the measurement does and does not establish.

**Edition and numbering:** Checked against the complete 283-page notes dated 11 May 2005, as hosted on Rogaway’s UC Davis course page; the copy on a Georgia Tech course page is byte-identical. Page numbers are the notes’ printed pages. The notes describe themselves as an evolving document with gaps: Chapter 8 has only an introduction, and Chapters 13 and 14 have only their titles. Those three stops are marked supplementary and point to Bellare’s slides where they exist. [Check the edition sources](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#sources-title).

Hidden Bit and MAC Race also carry an exercise set adapted from V. T. Hoang’s CIS 5371 lecture notes (FSU), which build on these notes and Bellare’s lectures: [printable worksheets, take-home Python kits and the paper → code → demo plan](https://crypto-lab.systemslibrarian.dev/teach/#hoang-exercises).

[Chapter map and gap report](https://github.com/systemslibrarian/crypto-lab/blob/main/audits/BELLARE-ROGAWAY-GAP-CHECK-2026-12-07.md) · Lab links and titles come from the [catalog](https://github.com/systemslibrarian/crypto-lab/blob/main/CATALOG.md).

1. [1 Introduction](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-1)
2. [2 Classical Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-2)
3. [3 Blockciphers](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-3)
4. [4 Pseudorandom Functions](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-4)
5. [5 Symmetric Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-5)
6. [6 Hash Functions](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-6)
7. [7 Message Authentication](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-7)
8. [8 Authenticated Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-8)
9. [9 Computational Number Theory](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-9)
10. [10 Number-Theoretic Primitives](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-10)
11. [11 Asymmetric Encryption](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-11)
12. [12 Digital signatures](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-12)
13. [13 Authenticated Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-13)
14. [14 The Asymptotic Approach](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-14)
15. [15 Interactive Proofs and Zero Knowledge](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#chapter-15)
16. [App. A The Birthday Problem](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#appendix-a)
17. [App. B Information-Theoretic Security](https://crypto-lab.systemslibrarian.dev/learn/bellare-rogaway/#appendix-b)

## Find your chapter

Chapter 1 · Foundations

## Introduction

Direct connection

**Learning focus:** Name the goal, the parties and the adversary before naming a scheme

**Read:** §1.1 for the symmetric and asymmetric settings; §1.2.3 for coin flipping; §§1.4.2–1.4.6 for the move from cryptanalysis-driven design to provable security · [Notes, page 7 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=7)

**Predict before opening a lab:** Two parties who do not trust each other want a fair coin over a network. If one of them announces a bit first, what stops the other from choosing a reply that fixes the outcome? What would a commitment have to guarantee?

- [Commit Gate](https://systemslibrarian.github.io/crypto-lab-commit-gate/) Direct connection Its coin-flip panel commits one party’s bit, lets the other choose, then tries an honest opening, a changed bit and a selectively withheld opening.
- [Locks and Keys](https://systemslibrarian.github.io/crypto-lab-locks-and-keys/) Introductory bridge Contrasts the two settings with real RSA-OAEP encryption and RSA-PSS signing: who holds which key, and what each operation proves.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Introductory bridge Preview a challenger, an adversary and a measured success condition, the shape the later chapters make precise.

**Experiment:** In Commit Gate, run the coin flip honestly, then try to open a different bit, then withhold an unfavourable opening. Record which attempts the protocol catches and which it cannot prevent. Open Locks and Keys and write down which key each party holds in the encryption and signing flows.

**Explain the result:** Which property stopped the changed opening, and why does refusing to open remain possible? Why do the notes insist on stating the adversary’s powers before judging a scheme, and how does that differ from “nobody has broken it yet”?

**Coverage boundary:** Commit Gate’s coin flip uses a SHA-256 commitment with a fresh salt; selective abort is shown, not solved. Locks and Keys is a beginner bridge to the two settings, not an account of their security definitions. Hidden Bit previews later games. None of these labs is a proof of anything in this chapter.

Chapter 2 · Foundations

## Classical Encryption

Direct connection

**Learning focus:** Separate a large key space from real secrecy

**Read:** §2.1 for substitution ciphers and their attack; §2.2 for one-time-pad encryption · [Notes, page 29 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=29)

**Predict before opening a lab:** A substitution cipher on 26 letters has 26! keys. Do you expect that number to protect a page of English text? For the one-time pad, can one ciphertext be explained by two different equal-length messages?

- [Dead Sea Cipher](https://systemslibrarian.github.io/crypto-lab-dead-sea-cipher/) Direct connection Atbash, Caesar with a frequency attack, the affine cipher’s full key ranking and known-letter recovery: substitution ciphers whose structure an attacker uses.
- [Vigenère Break](https://systemslibrarian.github.io/crypto-lab-vigenere-break/) Introductory bridge A polyalphabetic contrast. Kasiski and per-column frequency evidence still defeat a repeating key.
- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/) Direct connection XOR encryption, every plaintext of the right length consistent with one ciphertext, and the two-time-pad crib-dragging attack.

**Experiment:** In Dead Sea Cipher, encrypt a few English sentences with Caesar and run the frequency attack; then rank all affine keys for a short ciphertext. In OTP Vault, keep one ciphertext fixed and derive the key for two different candidate messages of the same length. Then reuse one pad for two messages and crib-drag their XOR.

**Explain the result:** Why does letter frequency survive a permutation of the alphabet however many keys exist? Which assumption about the pad is broken by reuse, and why is that failure independent of how the XOR is computed?

**Coverage boundary:** The historical ciphers motivate definitions; a successful attack on them says nothing about modern ciphers. OTP Vault demonstrates the arithmetic with browser-generated bytes and does not certify physical randomness. Perfect secrecy itself returns in Appendix B.

**The same idea in other companions:** [Understanding Cryptography, ch. 1: Introduction to Cryptography and Data Security](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-1)

Chapter 3 · Symmetric cryptography

## Blockciphers

Direct connection

**Learning focus:** Measure what key recovery costs, then ask why that is not enough

**Read:** §3.2 for DES; §3.3 for exhaustive search and the key-complementation property; §3.4.1 for double DES; §3.5 for AES; §3.6 for the limits of key-recovery security · [Notes, page 39 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=39)

**Predict before opening a lab:** Double DES uses two 56-bit keys. Do you expect an attacker with a few known plaintext–ciphertext pairs to need about 2¹¹² trials? What does complementing both key and plaintext do to a DES ciphertext?

- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/) Direct connection Real DES round by round, the complementation property with a toy search race, and a bounded meet-in-the-middle attack on double DES.
- [AES Anatomy](https://systemslibrarian.github.io/crypto-lab-aes-anatomy/) Direct connection Trace AES-128/192/256 layers, key expansion and the inverse; compare deliberately weakened variants with full-AES controls.
- [Export Grade](https://systemslibrarian.github.io/crypto-lab-export-grade/) Introductory bridge Measure your browser’s key-search rate on a real 32-bit register, then extrapolate it to 2⁸⁰ and 2¹²⁸. The cipher is TETRA TEA1, not DES or AES.

**Experiment:** In Feistel Forge, compute a DES encryption, complement the key and plaintext, and compare the result with the complement of the original ciphertext; then run the complementation search race. Run the double-DES meet-in-the-middle search and note the memory it uses. In Export Grade, measure the local search rate, then work out by hand how long a 56-bit search would take at that rate and compare it with the lab’s 2⁸⁰ and 2¹²⁸ projections.

**Explain the result:** How does complementation reduce the search work, and by how much? Why does meet-in-the-middle trade memory for time? The chapter closes by showing that a cipher can resist key recovery and still leak half its plaintext: explain in your own words why that pushes the notes toward a stronger notion.

**Coverage boundary:** The meet-in-the-middle and complementation searches run on reduced key spaces. Triple DES (§3.4.2) and DESX (§3.4.3) are not executed by these labs and remain reading. Export Grade’s rate is measured on TEA1’s reduced register; extrapolated times are estimates, not a demonstration against DES or AES. AES Anatomy’s attacks target weakened variants only.

**The same idea in other companions:** [Katz & Lindell, ch. 7: Practical Constructions of Symmetric-Key Primitives](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-7) · [Boneh & Shoup, ch. 4: Block ciphers](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-4) · [The Joy of Cryptography, ch. 7: Pseudorandom Permutations](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-7)

Chapter 4 · Symmetric cryptography

## Pseudorandom Functions

Direct connection

**Learning focus:** Treat the blockcipher as an oracle and count the queries

**Read:** §§4.2–4.4 for random functions and permutations and their pseudorandom versions; §4.6 for example attacks; §§4.8–4.9 for the birthday attack and the PRP/PRF switching lemma; §4.10 for the Unix password function · [Notes, page 59 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=59)

**Security game:** PRP versus PRF distinguishing. Hidden Bit runs it as a collision curve: the adversary sees either a random permutation or a random function and wins when a repeated output exposes the function.

**Predict before opening a lab:** For n-bit outputs, how many distinct queries do you expect before an adversary can tell a random function from a random permutation with probability near one half? Sketch the curve before you measure it.

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Set a domain size, a query count and a number of trials, then measure the switching game against the collision ceiling it prints.
- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/) Direct connection Its round-count matrix measures distinguishers against one- to four-round Feistel networks; its birthday panel collides truncated DES outputs.
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/) Direct connection The Birthday Room runs repeated collision experiments for a chosen number of buckets and inputs.
- [Bcrypt Forge](https://systemslibrarian.github.io/crypto-lab-bcrypt-forge/) Modern counterpart A later password hash. Compare its salt and tunable cost with the DES-based Unix construction in §4.10.

**Experiment:** In Hidden Bit, fix a small domain and run the switching game at q = 2, √N and 2√N queries. Record each measured advantage beside the printed ceiling. In Feistel Forge, run the round-count matrix for one, two and three rounds with random round functions. In Bcrypt Forge, generate hashes at two cost factors and compare their time.

**Explain the result:** Why is a collision impossible for the permutation and only likely for the function, and why does that make the gap grow with q²? What does a two-round Feistel network let a distinguisher see that four rounds hide? Explain why the notes measure security as advantage for given resources rather than as a yes-or-no verdict.

**Coverage boundary:** Hidden Bit’s switching game uses lazily sampled ideal oracles at teaching sizes; a measured curve illustrates the switching bound and does not prove it. Zero measured advantage in Feistel Forge is not a Luby–Rackoff proof. Bcrypt is a counterpart, not the DES-based Unix function the section analyses.

**The same idea in other companions:** [Katz & Lindell, ch. 8: Theoretical Constructions of Symmetric-Key Primitives](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-8) · [Boneh & Shoup, ch. 4: Block ciphers](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-4) · [The Joy of Cryptography, ch. 4: Modern Computational Cryptography](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-4)

Chapter 5 · Symmetric cryptography

## Symmetric Encryption

Direct connection

**Learning focus:** Give the adversary an encryption oracle and measure its advantage

**Read:** §5.2 for ECB, CBC and CTR; §§5.4–5.5 for IND-CPA and the attacks on ECB, deterministic schemes and CBC with a counter IV; §§5.7–5.8 for CTR and random-IV CBC; §§5.9–5.10 for chosen-ciphertext attacks · [Notes, page 93 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=93)

**Security game:** Indistinguishability under chosen-plaintext attack. Hidden Bit runs the left-or-right game against supplied adversaries; AES Modes, Nonce Collision and Hidden Bit also run student-written real-or-random distinguishers.

**Predict before opening a lab:** Will an adversary who may encrypt any messages it likes distinguish ECB from random output with one query? Will a CBC scheme whose next IV can be predicted stay secure if every ciphertext still looks random?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Run IND-CPA games against deterministic and randomized schemes, including a chained-IV CBC fixture where weak adversaries flatten and an IV predictor wins.
- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/) Direct connection Compare ECB, CBC and CTR on real AES. Its Attack Challenge lets you write a JavaScript distinguisher against unpadded ECB in a real-or-random game.
- [Nonce Collision](https://systemslibrarian.github.io/crypto-lab-nonce-collision/) Direct connection A predictable-IV CBC chosen-plaintext exercise, and an Attack Challenge against AES-CTR that restarts its counter on every query beside a repaired control.
- [Padding Oracle](https://systemslibrarian.github.io/crypto-lab-padding-oracle/) Modern counterpart A chosen-ciphertext attack of a different kind: the decryptor’s padding response, not a malleability query, leaks the plaintext.

**Experiment:** In Hidden Bit, run the deterministic scheme against re-encryption, then select the chained-IV CBC fixture and compare the weak adversaries with the IV predictor. In AES Modes’ Attack Challenge, run the starter’s blind guess, then write your own repeated-block distinguisher. In Nonce Collision, attack the counter-restarting construction and then the repaired control with the same code.

**Explain the result:** Why is every deterministic, stateless scheme insecure under this definition? What changed between the predictable-IV and random-IV versions of CBC, if the blockcipher is the same? Why does a near-zero measured advantage on the repaired control establish less than the CTR theorem in §5.7?

**Coverage boundary:** Measured advantages come from finite trials with stated confidence intervals; they are evidence about the supplied or written adversary, not proofs about all adversaries. The concrete-security proofs for CTR and CBC with random IVs remain reading. Padding Oracle attacks a padding check, not the bit-flipping attacks on CTR and random-IV CBC in §5.10.

**The same idea in other companions:** [The Joy of Cryptography, ch. 8: Chosen-Plaintext Attacks Against Encryption](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-8) · [Katz & Lindell, ch. 3: Private-Key Encryption](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-3) · [Boneh & Shoup, ch. 4: Block ciphers](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-4)

Chapter 6 · Symmetric cryptography

## Hash Functions

Direct connection

**Learning focus:** Decide when a collision has actually been found

**Read:** §6.1 for SHA1; §6.2 for collision resistance of a keyed family; §6.3 for collision-finding attacks; §6.4 for one-wayness; §6.5 for the MD transform · [Notes, page 139 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=139)

**Security game:** Collision finding for a keyed family. Hidden Bit runs two orders of play, key first and target first, on an exhaustible 8-bit family.

**Predict before opening a lab:** If a hash outputs 24 bits, about how many random inputs do you expect to try before two collide? Should the published SHA-1 collision change your trust in SHA-256?

- [Collision Vault](https://systemslibrarian.github.io/crypto-lab-collision-vault/) Direct connection Verify the published SHAttered SHA-1 pair and MD5 pairs, append a common suffix, and contrast full-round SHA-256 and SHA3-256.
- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/) Direct connection Hunt real collisions on shortened SHA-256 outputs with a birthday table or Floyd’s cycle search, and build Joux multicollisions in a toy iterated hash.
- [Hash Zoo](https://systemslibrarian.github.io/crypto-lab-hash-zoo/) Direct connection Compare Merkle–Damgård, sponge and tree constructions; compute an AES-based Davies–Meyer compression function and see a fixed point when the feed-forward is removed.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Introductory bridge Its target-collision panel plays a keyed family in two orders of play, which matters for the keyed definition in §6.2.

**Experiment:** In Hash Hunt, find collisions at two truncation widths and compare the work with your prediction. Verify the SHAttered pair in Collision Vault, append the same suffix to both files, and recompute. In Hash Zoo, compute a Davies–Meyer step with and without the feed-forward. In Hidden Bit, play the planted strategy key-first and then target-first.

**Explain the result:** Why does appending equal bytes to a colliding pair keep it colliding in an iterated hash? Why do the notes define collision resistance for a keyed family rather than one fixed function? Explain how the MD transform carries collision resistance from the compression function to the whole hash.

**Coverage boundary:** Hash Hunt attacks deliberately shortened outputs, not full SHA-256. Collision Vault verifies published pairs; it does not compute SHA-1 collisions. Hidden Bit’s 8-bit family is an order-of-play model, not a real hash. The MD-transform proof and the one-wayness argument in §6.4 remain reading.

**The same idea in other companions:** [Katz & Lindell, ch. 6: Hash Functions and Applications](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-6) · [The Joy of Cryptography, ch. 10: Collision-Resistant Hash Functions](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-10) · [Understanding Cryptography, ch. 11: Hash Functions](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-11)

Chapter 7 · Symmetric cryptography

## Message Authentication

Direct connection

**Learning focus:** Win by producing a new message with a valid tag

**Read:** §7.2 for why privacy does not give authenticity; §§7.3–7.4 for the syntax and definitions; §7.6 for the PRF-as-a-MAC paradigm; §7.7 for the CBC MAC; §7.8 for the universal-hashing approach · [Notes, page 155 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=155)

**Security game:** Forgery under chosen-message attack. MAC Race’s Attack Challenge runs it with a private tagging oracle: you win only with a message you never queried and a tag that verifies.

**Predict before opening a lab:** Raw CBC-MAC is a good PRF on messages of one fixed length. If messages may have different lengths, can a forger combine two tags it has seen into a valid tag for a new message?

- [MAC Race](https://systemslibrarian.github.io/crypto-lab-mac-race/) Direct connection Real HMAC, CMAC, PMAC, Poly1305 and GHASH, a raw variable-length CBC-MAC forgery, and an Attack Challenge where you write the forger against raw CBC-MAC and an AES-CMAC control.
- [Poly1305 MAC](https://systemslibrarian.github.io/crypto-lab-poly1305-mac/) Direct connection Polynomial evaluation as a universal-hash MAC, and a forgery when one one-time key authenticates two messages.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Introductory bridge Its signing game separates a new-message forgery from new bytes on an old message, which sharpens what “new” means here.

**Experiment:** In MAC Race, run the guided raw CBC-MAC forgery. Then open the Attack Challenge, write a forger that builds a longer message from tags it has obtained on shorter ones, and run the same code against raw CBC-MAC and then the CMAC control. In Poly1305 MAC, authenticate two messages under one key and follow the forgery.

**Explain the result:** Why does a fixed-length PRF fail as a MAC once lengths vary, and what does CMAC change? Why is returning a valid tag on a message you already queried not a forgery? What condition on the one-time key does Poly1305’s security depend on?

**Coverage boundary:** MAC Race’s CBC-MAC and CMAC run on real AES with full tags; the challenge reports forgery success with a confidence interval for your adversary only. Security proofs for PRF-as-a-MAC, CBC MAC and universal hashing remain reading. CMAC and PMAC are related constructions, not the chapter’s exact schemes.

**The same idea in other companions:** [Katz & Lindell, ch. 4: Message Authentication Codes](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-4) · [Boneh & Shoup, ch. 7: Message integrity from universal hashing](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-7) · [The Joy of Cryptography, ch. 6: Pseudorandom Functions](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-6)

Chapter 8 · Symmetric cryptography

## Authenticated Encryption

Supplementary exploration

The 2005 notes leave this chapter unwritten after its opening paragraph. These activities are supplementary and do not stand in for missing text.

**Learning focus:** Combine privacy and authenticity without assuming the result is safe

**Read:** Page 177 has only the chapter’s introduction; the notes say the rest is to be written. Bellare’s author-hosted CSE 207 slides cover the topic. · [Notes, page 177 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=177) · [Bellare’s slides for this topic (PDF)](https://cseweb.ucsd.edu/~mihir/cse207/slides/s-ae.pdf)

**Predict before opening a lab:** You have a secure encryption scheme and a secure MAC. Which order should they run in: MAC then encrypt, encrypt then MAC, or both side by side? Which one would you expect to leak through a decryption error?

- [Protocol Compose](https://systemslibrarian.github.io/crypto-lab-protocol-compose/) Supplementary exploration Compare encrypt-then-MAC, MAC-then-encrypt and encrypt-and-MAC with real AES-CBC and HMAC, and run a padding oracle against two of them.
- [AES Modes](https://systemslibrarian.github.io/crypto-lab-aes-modes/) Supplementary exploration Run GCM and CCM and see authenticated decryption reject a tampered ciphertext.
- [Nonce Guard](https://systemslibrarian.github.io/crypto-lab-nonce-guard/) Supplementary exploration What happens to GCM when a nonce repeats, and how GCM-SIV limits the damage.

**Experiment:** In Protocol Compose, run the padding-oracle panel against MAC-then-encrypt and then against encrypt-then-MAC. Note where the MAC is checked relative to decryption. In AES Modes, encrypt with GCM, flip one ciphertext bit and decrypt. In Nonce Guard, reuse a GCM nonce and run the attack.

**Explain the result:** Why does checking the tag before touching the plaintext remove the attacker’s signal? What does an authenticated-encryption scheme promise that the separate encryption and MAC definitions do not? Why does nonce uniqueness become part of the contract for GCM?

**Coverage boundary:** This stop supplements an unwritten chapter. A demonstrated attack shows a failure under stated conditions; it is not a proof about every implementation of a composition. GCM, CCM and GCM-SIV are standards outside the 2005 notes.

**The same idea in other companions:** [Katz & Lindell, ch. 5: CCA-Security and Authenticated Encryption](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-5) · [Boneh & Shoup, ch. 9: Authenticated Encryption](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-9) · [The Joy of Cryptography, ch. 9: Chosen-Ciphertext Attacks Against Encryption](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-9)

Chapter 9 · Public-key cryptography

## Computational Number Theory

Direct connection

**Learning focus:** Check each algorithm’s answer before trusting it

**Read:** §9.1 for groups; §9.2 for extended gcd, inverses and exponentiation; §9.3 for cyclic groups and generators; §9.4 for squares and non-squares; §9.5 for groups of prime order · [Notes, page 179 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=179)

**Predict before opening a lab:** Does every nonzero residue modulo 26 have an inverse? If an element’s order divides p − 1, does it have to generate the whole group? How many square roots should a nonzero square have modulo a prime?

- [Clock Arithmetic](https://systemslibrarian.github.io/crypto-lab-clock-arithmetic/) Direct connection Step extended Euclid with Bézout checks, compute inverses and Euler φ, find orders and generators, and inspect subgroups.
- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/) Direct connection Find square roots modulo a small prime and square them back; compare public Jacobi symbols with the private residue classes of a composite.

**Experiment:** In Clock Arithmetic, compute the inverses of 5 and 13 modulo 26 and check each Bézout row. Find an element of order two modulo 23 and a generator, then compare their subgroups. In Residue Gate, take a prime, find the roots of a square, and then draw a Jacobi +1 challenge for a composite.

**Explain the result:** Which conclusions come from a gcd or an order computation, and which need the factorization? Why does a Jacobi symbol of +1 fail to settle whether a value is a square modulo a composite? Why do prime-order groups simplify the later chapters?

**Coverage boundary:** Both labs use bounded teaching numbers. Correct small calculations do not establish the running-time analysis in §9.2 or any hardness assumption.

Chapter 10 · Public-key cryptography

## Number-Theoretic Primitives

Direct connection

**Learning focus:** Keep the discrete-log, CDH, DDH and RSA problems apart

**Read:** §10.1 for the discrete logarithm, computational and decisional Diffie–Hellman problems; §10.2 for the choice of group; §10.3 for RSA parameters and one-wayness · [Notes, page 197 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=197)

**Predict before opening a lab:** Two groups have the same size, but one has an order made of small primes. Do you expect equal discrete-log costs? Does generating RSA parameters require proving that p and q are prime?

- [Log Forge](https://systemslibrarian.github.io/crypto-lab-log-forge/) Direct connection Compare generic discrete-log solvers, lift Pohlig–Hellman digits in a smooth-order group, and verify every recovered exponent independently.
- [Key Exchange](https://systemslibrarian.github.io/crypto-lab-key-exchange/) Direct connection Compute finite-field Diffie–Hellman public values and the shared value, then brute-force a toy discrete log.
- [Educational RSA](https://systemslibrarian.github.io/crypto-lab-rsa-educational/) Direct connection Generate small RSA keys, compute φ and the private inverse, and follow square-and-multiply.
- [Prime Witness](https://systemslibrarian.github.io/crypto-lab-prime-witness/) Direct connection Generate candidate primes and compare Fermat and Miller–Rabin evidence, including lying bases.
- [Factor Forge](https://systemslibrarian.github.io/crypto-lab-factor-forge/) Direct connection Run Pollard rho, p − 1 and the quadratic sieve on small composites.

**Experiment:** In Log Forge, run Pohlig–Hellman on the smooth-modulus fixture and then on the safe-prime fixture, and inspect the recovered digits. In Key Exchange, compute a shared value and then recover a private exponent by search. In Prime Witness, test 561 with Fermat and Miller–Rabin. Factor a small RSA modulus in Factor Forge.

**Explain the result:** Why can computing a shared Diffie–Hellman value be easier than taking a discrete log, and recognising one easier still? Which feature of a group helped Pohlig–Hellman? Why is inverting RSA not known to be as hard as factoring?

**Coverage boundary:** Every computation is at teaching size; a budget stop is not a hardness claim. Probable-prime evidence is not a primality certificate. The relationships between the problems in §10.1.5 remain reading.

**The same idea in other companions:** [Understanding Cryptography, ch. 7: The RSA Cryptosystem](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-7) · [Katz & Lindell, ch. 9: Number Theory and Cryptographic Hardness Assumptions](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-9) · [Boneh & Shoup, ch. 10: Public key tools](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-10) · [The Joy of Cryptography, ch. 13: Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-13)

Chapter 11 · Public-key cryptography

## Asymmetric Encryption

Direct connection

**Learning focus:** Let the adversary decrypt everything except the challenge

**Read:** §11.2 for chosen-plaintext and chosen-ciphertext security; §11.4 for hybrid encryption; §11.5 for El Gamal, its chosen-ciphertext weakness and its security under DDH · [Notes, page 211 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=211)

**Security game:** Indistinguishability under chosen-ciphertext attack. Hidden Bit runs it with a decryption oracle that refuses only the exact challenge ciphertext.

**Predict before opening a lab:** If the oracle refuses only the exact challenge, can an attacker learn the challenge plaintext from a related El Gamal ciphertext? Does a random-looking ciphertext tell you which notion a scheme meets?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Run the CCA2 game against El Gamal and RSA-OAEP, and wrap a CPA adversary in a reduction that turns it into a DDH distinguisher.
- [ElGamal Plain](https://systemslibrarian.github.io/crypto-lab-elgamal-plain/) Direct connection Encrypt with fresh randomness and multiply a ciphertext to change the plaintext without the key.
- [Iron Letter](https://systemslibrarian.github.io/crypto-lab-iron-letter/) Direct connection Seal messages with an ECIES-style hybrid and with RSA-OAEP, and see a substituted key go unnoticed until the key is authenticated.
- [HPKE Envelope](https://systemslibrarian.github.io/crypto-lab-hpke-envelope/) Modern counterpart A standardized hybrid scheme (RFC 9180) with every stage exposed: a KEM, a key schedule and an AEAD.

**Experiment:** In Hidden Bit, run the El Gamal CCA2 game and read the trace where the exact challenge is refused and a related query is answered. Repeat with RSA-OAEP. Then run the DDH reduction with the random and re-encrypting adversaries. In ElGamal Plain, multiply a ciphertext and decrypt the result.

**Explain the result:** Why is El Gamal secure against chosen-plaintext attack under DDH yet insecure against chosen-ciphertext attack? In hybrid encryption, which assumptions belong to the public-key part and which to the symmetric part?

**Coverage boundary:** OAEP’s rejection of the supplied tactic is not a CCA proof. The DDH reduction shows how an advantage is carried; it is not a proof for deployed groups. HPKE postdates the notes and is a counterpart to §11.4, not its construction.

**The same idea in other companions:** [The Joy of Cryptography, ch. 14: Public-Key Encryption](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-14) · [Katz & Lindell, ch. 12: Public-Key Encryption](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-12) · [Boneh & Shoup, ch. 12: Chosen ciphertext secure public key encryption](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-12)

Chapter 12 · Public-key cryptography

## Digital signatures

Direct connection

**Learning focus:** Forge a signature on a message nobody signed

**Read:** §§12.1–12.2 for signature schemes and their security notion; §12.3 for RSA signatures, from the trapdoor scheme through hash-then-invert, PKCS #1, FDH and PSS0 · [Notes, page 237 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=237)

**Security game:** Forgery under chosen-message attack for signatures. Hidden Bit runs it against RSA-PSS, Ed25519, ECDSA and textbook RSA.

**Predict before opening a lab:** With textbook RSA signatures, can an attacker who has seen two signatures produce a third without the private key? Would hashing before signing stop that?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Ask for signatures, then attempt a forgery; textbook RSA’s multiplicative tactic wins, and the trace separates a new message from new bytes on an old one.
- [RSA Forge](https://systemslibrarian.github.io/crypto-lab-rsa-forge/) Direct connection Sign and verify with RSA-PSS, inspect its encoding, and compare it with raw RSA and PKCS#1 v1.5.

**Experiment:** In Hidden Bit, choose textbook RSA, request two signatures and submit the product forgery. Switch to RSA-PSS and try the same tactic. In RSA Forge, sign with PSS twice and compare the signatures, then tamper with the message.

**Explain the result:** Which algebraic property did the textbook forgery use, and which part of PSS removes it? Why do two PSS signatures on the same message differ? What does the hash-then-invert paradigm need from its hash for a proof to go through?

**Coverage boundary:** FDH and PSS0 are not executed by these labs, and RSA-PSS is the standardized scheme rather than PSS0. A failed forgery attempt is not a security proof; the random-oracle analyses remain reading.

**The same idea in other companions:** [Katz & Lindell, ch. 12: Public-Key Encryption](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-12) · [Boneh & Shoup, ch. 12: Chosen ciphertext secure public key encryption](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-12) · [The Joy of Cryptography, ch. 16: Digital Signatures](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-16)

Chapter 13 · Protocols and proofs

## Authenticated Key Exchange

Supplementary exploration

The 2005 notes contain no text for this chapter. These activities are supplementary and do not stand in for missing text.

**Learning focus:** Agree on a key and know who you agreed with

**Read:** Page 257 has only the chapter title; §1.2.2 introduces the goal. Bellare’s author-hosted key-distribution slides are the closest current reading. · [Notes, page 257 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=257) · [Bellare’s slides for this topic (PDF)](https://cseweb.ucsd.edu/~mihir/cse207/slides/s-kd.pdf)

**Predict before opening a lab:** Can both ends of a Diffie–Hellman exchange finish successfully while each shares a key with an attacker instead of with each other? Which single protection, if removed, would you expect to break an authenticated exchange first?

- [DH MITM](https://systemslibrarian.github.io/crypto-lab-diffie-hellman-mitm/) Supplementary exploration Interpose an attacker in unauthenticated Diffie–Hellman and compare what each endpoint believes with what the attacker holds.
- [AKE Ladder](https://systemslibrarian.github.io/crypto-lab-ake-ladder/) Supplementary exploration Step Boneh and Shoup’s authenticated key exchanges and remove one protection at a time to watch a scripted attack land on real transcripts.
- [Kerberos v5](https://systemslibrarian.github.io/crypto-lab-kerberos/) Supplementary exploration Key distribution through an online trusted server, plus the Needham–Schroeder public-key protocol, Lowe’s relay attack and its identity-binding fix.

**Experiment:** In DH MITM, replace both public contributions and compare the endpoint keys. In AKE Ladder, run the honest exchange, then select one insecure variation, run the attack, restore the field and replay. In Kerberos v5, run Lowe’s relay against Needham–Schroeder, then replay it against the patched message format.

**Explain the result:** What must bind a public key to an identity, and where does each protocol get that binding? Which field did Lowe’s fix add, and what did it bind? Why is Kerberos’s online trusted server a different design choice from signatures in an authenticated exchange?

**Coverage boundary:** This stop supplements an empty chapter. AKE Ladder follows Boneh and Shoup’s protocols, not anything in these notes. Kerberos is a practical system, not a model of key-distribution security.

**The same idea in other companions:** [Boneh & Shoup, ch. 21: Authenticated Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-21) · [Understanding Cryptography, ch. 14: Key Management](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/#chapter-14) · [Katz & Lindell, ch. 11: Key Management and the Public-Key Revolution](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-11) · [The Joy of Cryptography, ch. 18: Authenticated Key Exchange](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-18)

Chapter 14 · Foundations

## The Asymptotic Approach

Supplementary exploration

The 2005 notes contain no text for this chapter. This activity is supplementary and does not stand in for missing text.

**Learning focus:** Compare a concrete bound with a statement about every polynomial-time adversary

**Read:** Page 259 has only the chapter title. The earlier chapters’ concrete statements are the reading this stop builds on. · [Notes, page 259 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=259)

**Predict before opening a lab:** If a bound says advantage is at most q²/2ⁿ, how does it behave as n grows while q grows only polynomially in n? What would “negligible” have to mean for that statement?

- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Supplementary exploration Vary the domain size and query count in the switching game; in the multi-key toy, compare an exact advantage with its union-bound ceiling.

**Experiment:** In Hidden Bit, double the domain size twice while keeping q fixed, then while increasing q. Tabulate measured advantage against the printed ceiling. In the multi-key toy, change the number of users and the per-query chance and compare the exact value with the union bound.

**Explain the result:** Which statement tells a practitioner how many queries are safe for a given block size: the concrete bound or the asymptotic one? What does each approach make easy, and what does it hide?

**Coverage boundary:** This stop supplements an empty chapter. Hidden Bit’s curves are finite measurements at teaching sizes; they illustrate concrete bounds and cannot establish an asymptotic statement.

Chapter 15 · Protocols and proofs

## Interactive Proofs and Zero Knowledge

Direct connection

**Learning focus:** Convince a verifier without handing over the witness

**Read:** §15.1 for proofs of membership and of knowledge; §15.3 for the definitions, with quadratic residuosity in §15.3.4; §15.4 for NP proof systems · [Notes, page 261 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=261)

**Predict before opening a lab:** A prover who does not know the secret guesses each challenge. After 20 rounds, what chance does it have of convincing the verifier? What should a transcript look like if it reveals nothing beyond the claim?

- [ZK Proof Lab](https://systemslibrarian.github.io/crypto-lab-zk-proof-lab/) Direct connection Run repeated cave challenges, a committed graph three-coloring proof with edge challenges, Schnorr identification and transcript extraction from accepted rounds.
- [Residue Gate](https://systemslibrarian.github.io/crypto-lab-residue-gate/) Introductory bridge Background for §15.3.4: the gap between a public Jacobi symbol and knowing whether a value is a square modulo a composite.

**Experiment:** In ZK Proof Lab, run the cave with a bluffing prover for one and then ten rounds. Run the graph three-coloring proof, challenge edges and tamper with one opening. In the Schnorr panel, reveal the nonce r and work out what an observer can now compute. Then feed accepted rounds to the lab’s transcript extractor.

**Explain the result:** Why does repetition shrink a cheating prover’s chance, and how fast? Why does an edge challenge reveal nothing about the coloring if fresh commitments are used each round? Explain why the extractor’s success shows a prover must know the witness.

**Coverage boundary:** ZK Proof Lab’s groups and graphs are toy-sized, and its weak-commitment brute force is deliberate. Residue Gate supplies background only; the quadratic-residuosity proof system in §15.3.4 is not executed. The definitions and theorems remain reading.

Appendix A · Appendices

## The Birthday Problem

Direct connection

**Learning focus:** Predict a collision probability, then measure it

**Read:** Appendix A, with its upper and lower bounds on the collision probability; used in §§4.8–4.9, 5.7–5.8 and 6.3 · [Notes, page 273 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=273)

**Predict before opening a lab:** With N = 2¹⁶ bins, how many balls do you expect before the chance of a collision passes one half? Compute q(q − 1)/(2N) for your guess.

- [Hash Hunt](https://systemslibrarian.github.io/crypto-lab-hash-hunt/) Direct connection The Birthday Room repeats the experiment for any bucket count, number of inputs and trials.
- [Hidden Bit](https://systemslibrarian.github.io/crypto-lab-hidden-bit/) Direct connection Its switching game turns the same collision probability into a distinguishing advantage.
- [Feistel Forge](https://systemslibrarian.github.io/crypto-lab-feistel-forge/) Direct connection Collides truncated DES outputs and runs a simulated CBC cookie-recovery experiment at the birthday bound.

**Experiment:** In Hash Hunt’s Birthday Room, run 2¹⁶ buckets at q = 100, 300 and 600, and compare each measured rate with the appendix’s upper and lower bounds. Repeat the q = 300 run three times. In Feistel Forge, run the truncated DES collision measurement.

**Explain the result:** Why does the probability grow with q² rather than q? Which chapters use this appendix, and what does it limit in each one: a switching lemma, an encryption bound, a collision search?

**Coverage boundary:** Finite trials estimate a probability and vary between runs. The bounds are proved in the appendix, not by these measurements.

**The same idea in other companions:** [Katz & Lindell, ch. 8: Theoretical Constructions of Symmetric-Key Primitives](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/#chapter-8) · [Boneh & Shoup, ch. 4: Block ciphers](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/#chapter-4) · [The Joy of Cryptography, ch. 4: Modern Computational Cryptography](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/#chapter-4)

Appendix B · Appendices

## Information-Theoretic Security

Direct connection

**Learning focus:** State perfect security as a comparison, not as “no idea”

**Read:** Appendix B, which the notes say is to be absorbed elsewhere; it defines perfect security and shows the one-time pad meets it · [Notes, page 275 (PDF)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf#page=275)

**Predict before opening a lab:** An adversary already believes a message is “yes” with probability 0.9. After seeing a one-time-pad ciphertext, should that belief change? What if the pad is not uniform?

- [OTP Vault](https://systemslibrarian.github.io/crypto-lab-otp-vault/) Direct connection Adjust prior message weights and see what one ciphertext changes, shorten or bias a pad, and compute an exact two-message indistinguishability game.

**Experiment:** In OTP Vault, set unequal priors over four messages and pick an observed ciphertext; compare the prior and posterior. Then shorten the pad to fewer bits than the message and compute the exact two-message game. Finally, bias the pad and repeat.

**Explain the result:** Why do the notes measure what the ciphertext adds to what the adversary already knew, rather than what the adversary knows? Which change to the pad first produced a nonzero advantage?

**Coverage boundary:** The lab computes exact probabilities for small cases. It illustrates the definition; the general theorem and the key-length lower bound remain reading.

## About this reading path

Read the indicated section of the notes. Before opening a lab, write down your prediction, as a number where the chapter gives you one. Change the named inputs, record the outcome, and explain both the result and the limits of the experiment.

Read → predict → experiment → explain

This is an independent educational companion by Paul A. Clark, unaffiliated with Mihir Bellare, Phillip Rogaway, the University of California or the Georgia Institute of Technology. No author endorsement is implied. All activity prompts are original. No text, figures, theorems, problems or solutions from the notes are reproduced or rehosted.

### What the connection labels mean

Direct connection A lab addresses a selected idea, construction or attack in the reading. Its note and the stop’s coverage boundary state which part.

Modern counterpart A different construction or a later standard illustrates a related idea. The lab note explains the distinction.

Introductory bridge An intuition builder or partial connection. The missing operations, assumptions or reasoning remain reading work.

Supplementary exploration Labs for a chapter the 2005 notes leave unwritten. They are independent extensions, not coverage of missing text.

Each lab has its own connection label. The study-stop label describes its overall connection and controls filtering. None of these labels means complete chapter coverage.

**Security game lines:** where a lab actually runs a security game for the chapter, the stop names the game in this companion’s own words and says which lab runs it. The game in the lab is that lab’s own implementation, not a transcription of the notes.

**Measurements are not proofs:** a measured advantage is an estimate for one adversary over finitely many trials. The notes’ theorems bound every adversary with given resources; that is reading work, and the experiments are there to make the bound concrete.

Optional checkmarks record exploration, not mastery. Progress is separate from the other reading paths and stays in this browser when storage is available. If storage is unavailable, checkmarks still work for the current visit.

## Book, edition and sources

Mihir Bellare and Phillip Rogaway. _Introduction to Modern Cryptography_. Class notes, 11 May 2005. © Mihir Bellare and Phillip Rogaway, 1997–2005.

- [Complete notes, 11 May 2005 (PDF, Rogaway’s UC Davis course page)](https://web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf)
- [Byte-identical copy (PDF, Georgia Tech course page)](https://faculty.cc.gatech.edu/~aboldyre/teaching/LectureNotes.pdf)
- [Bellare’s CSE 207 course page at UC San Diego](https://cseweb.ucsd.edu/~mihir/cse207/) and its [current slides](https://cseweb.ucsd.edu/~mihir/cse207/slides.html)
- [Bellare’s current appendix on the birthday problem (PDF)](https://cseweb.ucsd.edu/~mihir/cse207/slides/w-birthday.pdf)
- [This path’s chapter map, coverage evidence and gap list](https://github.com/systemslibrarian/crypto-lab/blob/main/audits/BELLARE-ROGAWAY-GAP-CHECK-2026-12-07.md)

**Edition check:** On 7 December 2026 the chapter order, section numbers and page numbers on this page were checked against the complete 2005 PDF (283 pages). The two hosted copies have the same SHA-256 digest. Bellare’s current CSE 207 page links lecture slides; the separate per-chapter note files it once offered were not available when checked. The 2005 notes are therefore the complete text this page follows, and the slides are linked for the two unwritten chapters that have them.

**Gaps in the notes:** the authors present the notes as a document in progress. Chapter 8 (Authenticated Encryption) stops after its opening paragraph; Chapters 13 (Authenticated Key Exchange) and 14 (The Asymptotic Approach) contain only their titles; Appendix B says it will be absorbed elsewhere. The supplementary stops say so on their cards.

**Rights:** the notes carry the authors’ copyright and no open licence. This page only links to the author-hosted files. Links to the notes do not place them under this repository’s MIT licence.

Other current companions: [The Joy of Cryptography](https://crypto-lab.systemslibrarian.dev/learn/joy-of-cryptography/), which shares this book’s game-playing approach at an undergraduate level, [Katz and Lindell](https://crypto-lab.systemslibrarian.dev/learn/modern-cryptography/), [Boneh and Shoup](https://crypto-lab.systemslibrarian.dev/learn/boneh-shoup/) and [Understanding Cryptography](https://crypto-lab.systemslibrarian.dev/learn/understanding-cryptography/). Each follows its own source and states its coverage limits.

[Suggest a correction](https://github.com/systemslibrarian/crypto-lab/issues/new) with the chapter, lab and claim that should change.
