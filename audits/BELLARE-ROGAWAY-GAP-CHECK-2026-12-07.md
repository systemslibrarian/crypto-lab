# Bellare–Rogaway, *Introduction to Modern Cryptography* (class notes) — chapter map and gap check

**Review date:** 7 December 2026
**Authors / text:** Mihir Bellare and Phillip Rogaway, class notes dated 11 May 2005 (283 pages)
**Companion source:** [`learn/bellare-rogaway/`](../learn/bellare-rogaway/)
**Publication:** `/learn/bellare-rogaway/`, with menu and reading-companion links and `home: false` (no homepage card).
**Status:** Shipped companion with this report as its evidence record.

## Which text, and why

The request named Bellare's CSE 207 class-notes page as the source. When checked
on 7 December 2026, `https://cseweb.ucsd.edu/~mihir/cse207/classnotes.html`
answered **404**, and the current `slides.html` keeps its per-chapter note links
inside HTML comments, under a comment that reads "You can ignore the course notes." Each of
those files (`slides/w-intro.pdf`, `w-bc.pdf`, `w-prf.pdf`, `w-se.pdf`,
`w-hash.pdf`, `w-mac.pdf`, `w-ae.pdf`, `w-cnt.pdf`, `w-ntp.pdf`, `w-asym.pdf`,
`w-ds.pdf`, `w-app.pdf`) also answered 404. Only the slides and
`w-birthday.pdf` are served.

The complete text that remains author-hosted is the compiled notes dated
**11 May 2005** on Rogaway's UC Davis course page
(`web.cs.ucdavis.edu/~rogaway/classes/227/spring05/book/main.pdf`). A copy on
Alexandra Boldyreva's Georgia Tech course page has the **same SHA-256 digest**.
That compilation is therefore the reference, and its chapter list differs from
the CSE 207 slide list the request quoted:

| 2005 notes | CSE 207 slides today |
|---|---|
| 1 Introduction · 2 Classical Encryption · 3 Blockciphers · 4 Pseudorandom Functions · 5 Symmetric Encryption · 6 Hash Functions · 7 Message Authentication · 8 Authenticated Encryption · 9 Computational Number Theory · 10 Number-Theoretic Primitives · 11 Asymmetric Encryption · 12 Digital signatures · 13 Authenticated Key Exchange · 14 The Asymptotic Approach · 15 Interactive Proofs and Zero Knowledge · App. A The Birthday Problem · App. B Information-Theoretic Security | Introduction · Block ciphers · PRFs · Symmetric encryption · Hash functions · MACs · Authenticated encryption · Computational number theory · Asymmetric encryption · Digital signatures · Key distribution · Applications and protocols · Identity-based encryption · TLS · Zero-knowledge · Appendix: birthday problem |

Printed page numbers equal PDF page numbers in the 2005 file, so every stop links
`#page=N` to the first page of its chapter. No PDF or extracted text is committed.

### Text gaps in the notes

- **Chapter 8** (page 177) has one introductory paragraph and then says the rest
  of the chapter is to be written.
- **Chapters 13 and 14** (pages 257 and 259) contain only their titles.
- **Appendix B** says it is to be absorbed elsewhere, but its text is present.

Stops 8, 13 and 14 are `supplement` entries with a visible notice; 8 and 13 link
Bellare's author-hosted `s-ae.pdf` and `s-kd.pdf` slides. `build.mjs` refuses any
other stop marked supplementary and refuses these three if they are not.

## Chapter → lab map

Computed from `learn/bellare-rogaway/chapters.mjs` on 7 December 2026: 50
connections to 35 distinct catalogued labs. Recompute rather than copy these
counts.

| Stop | Stop label | Labs (per-lab label) |
|---|---|---|
| 1. Introduction | direct | Commit Gate (direct), Locks and Keys (intro), Hidden Bit (intro) |
| 2. Classical Encryption | direct | Dead Sea Cipher (direct), Vigenère Break (intro), OTP Vault (direct) |
| 3. Blockciphers | direct | Feistel Forge (direct), AES Anatomy (direct), Export Grade (intro) |
| 4. Pseudorandom Functions | direct | Hidden Bit (direct), Feistel Forge (direct), Hash Hunt (direct), Bcrypt Forge (modern) |
| 5. Symmetric Encryption | direct | Hidden Bit (direct), AES Modes (direct), Nonce Collision (direct), Padding Oracle (modern) |
| 6. Hash Functions | direct | Collision Vault (direct), Hash Hunt (direct), Hash Zoo (direct), Hidden Bit (intro) |
| 7. Message Authentication | direct | MAC Race (direct), Poly1305 MAC (direct), Hidden Bit (intro) |
| 8. Authenticated Encryption | supplement | Protocol Compose (supplement), AES Modes (supplement), Nonce Guard (supplement) |
| 9. Computational Number Theory | direct | Clock Arithmetic (direct), Residue Gate (direct) |
| 10. Number-Theoretic Primitives | direct | Log Forge (direct), Key Exchange (direct), Educational RSA (direct), Prime Witness (direct), Factor Forge (direct) |
| 11. Asymmetric Encryption | direct | Hidden Bit (direct), ElGamal Plain (direct), Iron Letter (direct), HPKE Envelope (modern) |
| 12. Digital signatures | direct | Hidden Bit (direct), RSA Forge (direct) |
| 13. Authenticated Key Exchange | supplement | DH MITM (supplement), AKE Ladder (supplement), Kerberos v5 (supplement) |
| 14. The Asymptotic Approach | supplement | Hidden Bit (supplement) |
| 15. Interactive Proofs and Zero Knowledge | direct | ZK Proof Lab (direct), Residue Gate (intro) |
| Appendix A — The Birthday Problem | direct | Hash Hunt (direct), Hidden Bit (direct), Feistel Forge (direct) |
| Appendix B — Information-Theoretic Security | direct | OTP Vault (direct) |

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

These are sections of the notes that no linked lab executes. Each is stated as a
gap in the reading, not as a request for new work.

- **§3.4.2 Triple-DES and §3.4.3 DESX.** Feistel Forge runs DES, complementation
  and double DES; no lab runs 3DES or key whitening. (The Katz–Lindell companion
  records the same 3DES gap.)
- **§§5.7–5.8, the concrete bounds for CTR and random-IV CBC.** The labs measure
  attacks and the switching curve, but none plots a measured birthday-style
  attack on random-IV CBC or CTR against the theorem's q²/2ⁿ term as the number of
  encrypted blocks grows.
- **§5.10, bit-flipping chosen-ciphertext attacks on CTR and CBC$.** Padding
  Oracle is a different chosen-ciphertext attack; no lab runs the malleability
  attack as an IND-CCA adversary against these symmetric schemes.
- **§7.2, privacy does not imply authenticity.** Shown indirectly by tamper
  detection in AES Modes and Protocol Compose; no lab runs a malleability forgery
  against an unauthenticated mode as a MAC-game win.
- **§12.3.3–§12.3.6, hash-then-invert, FDH and PSS0.** RSA Forge and Hidden Bit
  cover textbook RSA and standardized RSA-PSS; FDH and PSS0 are not executed.
- **§15.3.4, the quadratic-residuosity proof system.** Residue Gate supplies the
  number theory but does not run the interactive proof.
- **Chapters 8, 13 and 14.** Unwritten in the notes; the supplementary stops
  are extensions, not coverage.

## Connection decisions worth recording

- **Export Grade in Chapter 3** is an introductory bridge, not a direct link: its
  measured key-search rate is for TETRA TEA1's 32-bit register, so a 56-bit or
  128-bit time is the learner's extrapolation.
- **Bcrypt Forge in Chapter 4** is a modern counterpart to the DES-based Unix
  password function in §4.10, not that function.
- **Padding Oracle in Chapter 5** is a modern counterpart: a padding-validity
  oracle, not the §5.10 malleability attacks.
- **HPKE Envelope in Chapter 11** is a modern counterpart to §11.4's hybrid
  encryption.
- **AKE Ladder in Chapter 13** follows Boneh and Shoup's protocols, not anything
  in these notes.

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

Both new companions render an optional `game` field as a **Security game** line,
and only where a linked lab actually runs a game for that chapter. It names the
game in the companion's own words and the lab that runs it. This is a new
convention, introduced on these two pages only; the Understanding Cryptography,
Katz–Lindell and Boneh–Shoup pages do not carry it, and adopting it there is a
separate decision.

## Verification

- `node learn/bellare-rogaway/build.mjs --check` regenerates the page and
  compares it byte for byte.
- `tests/bellare-rogaway-joy.test.mjs` checks the stop sequence, the
  supplementary rule, catalog resolution (including a mutated catalog and an
  uncatalogued slug), the static no-JavaScript page and the reader script's
  search, filters and progress.
- `tests/protocol-workshops-browser.test.cjs` opens the page from the hub menu
  and runs axe and the phone and desktop overflow checks.
