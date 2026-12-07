# Rosulek, *The Joy of Cryptography* — chapter map and gap check

**Review date:** 7 December 2026
**Author / edition:** Mike Rosulek, *The Joy of Cryptography*, MIT Press; open-access online edition at joyofcryptography.com
**Companion source:** [`learn/joy-of-cryptography/`](../learn/joy-of-cryptography/)
**Publication:** `/learn/joy-of-cryptography/`, with menu and reading-companion links and `home: false` (no homepage card).
**Status:** Shipped companion with this report as its evidence record.

## Which edition, and why

The online edition is the one the author maintains. Its front page states it is
the online edition of an MIT Press textbook, released open access under
**CC BY-NC-ND 4.0**, and its preface lists print-edition errata that the online
edition already corrects. Every chapter number, title and section number on the
companion was read from the chapter's own page on 7 December 2026.

The request listed the book as an undergraduate PDF. The PDF that circulates,
`joyofcryptography.com/pdf/book.pdf`, is the **Draft of January 3, 2021** (chapters
0–15). Each of its pages now carries a banner saying it is an old edition, no
longer maintained as of January 2026, and the author's preface says he does not
maintain an open-access PDF of the new edition. The companion therefore follows
the online edition and gives each stop the matching part of the 2021 draft.

### Crosswalk method

Each mapping was made by comparing the two editions' chapter and section
headings, not by reading body text against body text. Rows the headings settle:

- Chapters 1–5 → draft Chapters 1–5; Chapter 13 → draft 14; Chapter 14 → draft
  15; Math Review → draft Chapter 0.
- Chapter 6 → draft §§6.1–6.2; Chapter 7 (PRPs) → draft §§6.3–6.5 ("Block
  Ciphers (Pseudorandom Permutations)" onward).
- Chapter 8 → draft Chapters 7 and 8 (deterministic and PRF-based CPA
  encryption; modes; padding and ciphertext stealing).
- Chapter 9 → draft Chapter 9, §§10.1 and 10.4 (MAC definition,
  encrypt-then-MAC) and §§12.1–12.2 (AE/AEAD).
- Chapter 10 → draft Chapter 11; Chapter 11 → draft §§12.3–12.4 (Carter–Wegman,
  GCM).
- Chapter 15 → draft §§13.1–13.2 and 13.4–13.5; Chapter 16 → draft §13.3.
- Chapters 12 and 17–20 and the Binary Finite Fields appendix have no draft
  chapter with a matching heading.

**Unverified:** where the online edition's CBC-MAC material (§6.6) sat in the
draft. Draft §10.3 is headed "MACs for Long Messages", but the heading alone does
not establish that it is CBC-MAC, so the crosswalk does not claim it. Similarly,
the online edition's §1.4 proves OTP security inside Chapter 1, while the draft
places security definitions in Chapter 2; the crosswalk maps chapter to chapter
and does not claim a section-level match there.

### Rights

CC BY-NC-ND permits sharing with attribution and forbids derivative works. The
page links to the book and carries only original activities and section
pointers. It does not adapt the book's libraries (its security games), figures or
exercises.

## Chapter → lab map

Computed from `learn/joy-of-cryptography/chapters.mjs` on 7 December 2026: 73
connections to 51 distinct catalogued labs. Recompute rather than copy these
counts.

| Stop | Stop label | Labs (per-lab label) |
|---|---|---|
| 1. One-Time Pad and the Provable Security Mindset | direct | OTP Vault (direct), Hidden Bit (intro) |
| 2. Rudiments of Provable Security | direct | Hidden Bit (direct), OTP Vault (direct) |
| 3. Secret Sharing | direct | Shamir Gate (direct), Clock Arithmetic (direct) |
| 4. Modern Computational Cryptography | direct | Export Grade (direct), Hash Hunt (direct), Hidden Bit (direct) |
| 5. Pseudorandom Generators | direct | Next Number (direct), LFSR Forge (direct), Good Randomness (direct), ChaCha20 Stream (modern) |
| 6. Pseudorandom Functions | direct | Hidden Bit (direct), MAC Race (direct), Nonce Collision (intro) |
| 7. Pseudorandom Permutations | direct | Feistel Forge (direct), Hidden Bit (direct), AES Anatomy (intro) |
| 8. Chosen-Plaintext Attacks Against Encryption | direct | AES Modes (direct), Nonce Collision (direct), Hidden Bit (direct) |
| 9. Chosen-Ciphertext Attacks Against Encryption | direct | Padding Oracle (direct), Protocol Compose (direct), MAC Race (direct), AES Modes (direct) |
| 10. Collision-Resistant Hash Functions | direct | Hash Zoo (direct), Hash Hunt (direct), Collision Vault (direct), MAC Race (direct), Bcrypt Forge (direct) |
| 11. Universal Hash Functions | direct | Poly1305 MAC (direct), Nonce Guard (direct), MAC Race (direct) |
| 12. Random Oracles and Other Idealized Models | intro | KMAC Gate (direct), Ascon (direct), Commit Gate (intro) |
| 13. Key Exchange | direct | Key Exchange (direct), Clock Arithmetic (direct), Log Forge (direct), Point Arithmetic (direct), Twist Trap (direct) |
| 14. Public-Key Encryption | direct | Hidden Bit (direct), ElGamal Plain (direct), HPKE Envelope (direct), KEM Trap (modern), Iron Letter (direct) |
| 15. RSA | direct | Educational RSA (direct), Clock Arithmetic (direct), RSA Forge (direct), Factor Forge (direct) |
| 16. Digital Signatures | direct | Hidden Bit (direct), RSA Forge (direct), PKI Chain (direct) |
| 17. Encrypted Messaging and Ratcheting | direct | Ratchet Wire (direct), X3DH Wire (direct), MLS Group (modern) |
| 18. Authenticated Key Exchange | direct | DH MITM (direct), AKE Ladder (modern), X3DH Wire (direct), TLS Handshake (direct) |
| 19. Zero-Knowledge Proofs | direct | ZK Proof Lab (direct), Threshold Decrypt (direct), Schnorr Forge (modern) |
| 20. Post-Quantum Cryptography | direct | Grover (direct), Shor (direct), Frodo Vault (direct), Lattice Gentle (direct), Kyber Vault (modern) |
| Appendix — Math Review | direct | Clock Arithmetic (direct), OTP Vault (intro) |
| Appendix — Binary Finite Fields | direct | AES Anatomy (direct), MAC Race (intro) |

## Student Attack Challenges used by this path

These four capabilities are newer than the per-lab source pins in `CATALOG.md`.
Each was read from the lab's README on `main` and confirmed in the served page
bundle on 7 December 2026 (the served JavaScript contains the Attack Challenge).

| Lab | Commit read | What the challenge runs |
|---|---|---|
| [Hidden Bit](https://github.com/systemslibrarian/crypto-lab-hidden-bit/tree/3e8d83cefb86f63d8526b5fd3c25f6b37a2acde6) | `3e8d83c` | Student-written real-vs-random-string adversaries against AES-ECB, a random 4-bit-block permutation and a one-byte XOR construction; signed normalized advantage with a Wilson interval |
| [AES Modes](https://github.com/systemslibrarian/crypto-lab-aes-modes/tree/2b7bbdd812665c6b9796da856cc69865d6b403f0) | `2b7bbdd` | Real-or-random (IND$-CPA) game against unpadded AES-128 ECB; at most eight queries of 16–128 bytes |
| [Nonce Collision](https://github.com/systemslibrarian/crypto-lab-nonce-collision/tree/6e41dbdec786c607138433da644dfa840d5df8cb) | `6e41dbd` | Real-or-random game against AES-CTR that restarts its counter, beside a repaired distinct-nonce control |
| [MAC Race](https://github.com/systemslibrarian/crypto-lab-mac-race/tree/885c7913f2de3156ec9fdecd1baf52dd8b7c607c) | `885c791` | Chosen-message forgery against raw variable-length CBC-MAC and an independent-key AES-CMAC control; forgery success with a Wilson interval |

Every other lab note on the page was checked against the lab's exhibit map and
source-review entry in `CATALOG.md`, or against the vetted notes for the same lab
in the Katz–Lindell, Boneh–Shoup and Understanding Cryptography companions.
Where a capability could not be confirmed that way, the activity was reworded to
what the catalog does establish.

## Sections with no direct lab

- **§3.2, XOR 2-out-of-2 secret sharing.** Shamir Gate's visual 2-of-2 tab is
  Naor–Shamir's OR-based scheme; the stop says so.
- **§5.4, extending a PRG's stretch.** No lab runs the construction.
- **§8.3, randomized encryption built directly from a PRF**, and **§8.7
  nonce-based encryption** as a definition. Hidden Bit's randomized schemes are
  AES modes; Nonce Collision and Nonce Guard show nonce misuse rather than the
  definition.
- **§9.1, the CTR-mode format-oracle attack.** Padding Oracle runs the CBC
  padding version; the chapter's own example is a different format check on CTR.
- **§§12.1–12.4, the random-oracle, ideal-permutation and ideal-cipher models.**
  These are reasoning tools no lab can instantiate; KMAC Gate and Ascon show real
  permutations.
- **§14.4, Fujisaki–Okamoto as a generic construction.** KEM Trap steps the FO
  variant inside ML-KEM, not FO applied to El Gamal.
- **§15.3, a KEM from RSA.** Iron Letter and RSA Forge use RSA-OAEP.
- **§17.4.1, updatable PKE.** Not executed; MLS Group is a classical teaching
  subset.
- **§18.2.4, the SIGMA protocol.** AKE Ladder runs Boneh and Shoup's protocols,
  a different family, so it is labelled a modern counterpart.
- **§19.3.2, AND and OR compositions of sigma protocols.** Not executed.

## Connection decisions worth recording

- **Chapter 12 is an introductory-bridge stop overall.** The chapter is about
  idealized models; the labs show concrete permutations and hashes, which is what
  those models abstract.
- **KEM Trap in Chapter 14** is a modern counterpart: ML-KEM's FO variant with
  implicit rejection.
- **ChaCha20 Stream in Chapter 5**, **MLS Group in Chapter 17**, **Schnorr Forge
  in Chapter 19** and **Kyber Vault in Chapter 20** are modern counterparts:
  deployed or standardized designs beside the book's generic constructions.
- **Nonce Collision in Chapter 6** is an introductory bridge: its counter-restart
  challenge illustrates why the CTR construction needs distinct inputs.

## Prior-batch exclusion ledger

Nothing below recommends work already in flight or already shipped from an
earlier book check:

- **Katz–Lindell batch (October 2026)** — Rabin and Goldwasser–Micali, generic
  hash attacks, discrete-log algorithms and primality testing. All four are now
  catalogued (Residue Gate, Hash Hunt, Log Forge, Prime Witness) and are linked
  from this path where they fit.
- **Boneh–Shoup batch (October 2026)** — TESLA, the AKE ladder, twist and
  invalid-curve attacks, weak-PRNG prediction and the DVD CSS break. All are
  catalogued; AKE Ladder, Twist Trap and Next Number are linked here.
- **Paar–Pelzl batch (October 2026)** — AES Anatomy and Clock Arithmetic, both
  catalogued and linked here.
- **Master Catalog batch (23 November 2026)** — 25 briefs. Only the first five
  repositories (Boolean Function Bench, Consensus Arena, Verifiable Ballot, PUF
  Gate, Enclave Breach) could be identified from the hub; the other twenty briefs
  live outside this repository. **Before turning any gap below into a brief,
  check it against that brief folder.**

This report lists gaps only. It does not propose labs, write briefs or create
repositories.

## Proposed convention: the Security game line

See the Bellare–Rogaway report; both companions introduce the same optional
`game` field, rendered only where a linked lab runs a game for that chapter.

## Verification

- `node learn/joy-of-cryptography/build.mjs --check` regenerates the page and
  compares it byte for byte. The generator also checks every stop's online-edition
  page slug and its part against the book's part boundaries.
- `tests/bellare-rogaway-joy.test.mjs` and
  `tests/protocol-workshops-browser.test.cjs` cover this page as they do the
  Bellare–Rogaway page.
