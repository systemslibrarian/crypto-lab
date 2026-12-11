# Accuracy and ownership decisions

These are review-time findings and recommendations at the exact heads listed in [research-index.json](research-index.json). They do not assert later approval, repair, deployment or acceptance. All changes must preserve the explicitly listed algorithms, vectors and finite controls unless the rollout owner records an authorized decision.

## AES Modes

`0ac466705f0ddf53e18778da130bb14a2fb80a19`

Prior findings and present source reconciled; failed same-first-block H recovery remains an actionable semantic defect.

- OWNER DECISION AT REVIEW: identical first-block captures can make H recovery fail; the current catch substitutes zero and displays it as recovered. Report insufficient information rather than claiming a recovered zero key. This changes exhibit recovery behavior; no approval or repair is asserted here.
- Preserve existing AES/mode algorithms, byte conventions, game outcomes and KATs. Keep the mode/security conditions and chosen-message assumptions explicit.

**Contract:** Existing owning challenge; migrate its actual per-game semantics and preserve current test assertions. This packet supplies sources, not the shared adapter.

[Selected sources and screening](labs/aes-modes.json).

## Nonce Collision

`c1006fd00994ae7344296e4e0d13246e569d3858`

Prior findings and present source reconciled; remaining requested changes are chiefly scope and citation wording.

- Preserve the chosen-plaintext construction and the raw Poly1305 experiment. A full AEAD attack is a different exhibit and is not proposed.
- State the equal-nonce overlap, message/AAD structure and known/chosen-plaintext requirements separately. Nonce misuse consequences differ across the algorithms shown.

**Contract:** Existing owning challenge. Preserve its exact construction, verifier and randomization while adding language parity.

[Selected sources and screening](labs/nonce-collision.json).

## Format Ward

`dcfb8a751f264e0d407ab5250e73aa84f34ce938`

Five historical findings are fixed or require no current code change. Narrow consistency/source repairs remain.

- Keep existing FF1, re-identification and swap-or-not algorithms, vectors and expected outcomes. Explain small-domain and auxiliary-information assumptions at the relevant exhibit.
- Move the already-existing swap-or-not panel before Challenge so Challenge is last. Keep Further reading visible outside main and preserve legacy anchors.

**Contract:** Existing owning challenge uses the older shared workspace API. Add Python through the shared migration without replacing its games.

[Selected sources and screening](labs/format-ward.json).

## Salamander

`cea6e42a970d310fd24e8a7f2f3b5596f49b862e`

Four historical findings are fixed. A latent empty-ciphertext/nonempty-AAD helper discrepancy is distinct from the working main forgery.

- OWNER DECISION AT REVIEW: gcmTag includes a spurious zero ciphertext block for empty ciphertext with nonempty AAD. The main forger and CAU games do not exercise it, and the existing empty-AAD KAT does not reveal it. Correcting the helper is a crypto change; no approval or implementation is asserted.
- Scope WebCrypto coverage to actual standard-GCM comparisons; do not claim it validates custom CAU games. A 128-bit hash is not injective.
- Describe the given-key restricted CMTD1 game, ideal-cipher/full-tag/birthday assumptions, finite Success 0 controls, and the partitioning-oracle candidate and signal requirements.
- Keep early OPAQUE analysis distinct from a claim that current OPAQUE is broken. Preserve the GCM-versus-Poly1305 algebra distinction.
- The unpinned 2048-key / 24-bit rounded prediction should be 0.117 rather than 0.118. The 8192-key value 0.865 remains correct.

**Contract:** Existing owning challenge; preserve custom games and their exact assumptions. Challenge is already final.

[Selected sources and screening](labs/salamander.json).

## OTP Vault

`835cd57693330fea077290a7970164b2128b0ba8`

Three prior findings are fixed. Citation edition and game-definition scope need precise wording.

- Preserve exact one-byte success 3807/4096, advantage 1759/2048, the 128-byte finite error approximately 6.948626e-10, and the stated ideal 1/2 controls.
- Preserve the message prior, including the excluded value 240/256 behavior. The sequential two-query left/right adaptation is not literally the textbook list game.
- Use the saved revised third edition of Katz–Lindell (2025): Definition 2.6 / Lemma 2.7 and Definition 3.18 / Proposition 3.19. Do not pair its numbering with a 2021 edition label.
- For CL967 retain the exact ePrint 2012/383 URL; no unverified DOI for a different-title version is transferred.

**Contract:** Existing owning games. Preserve their message distributions and byte arithmetic in Python. Preview 4262 with strict port.

[Selected sources and screening](labs/otp-vault.json).

## Vigenère Break

`b8d4a1a45b79cdd17ba1afaf425a8fa2f69f3a70`

Four prior findings are fixed; finite-control scope and bibliographic precision remain.

- Success 0 is a static worked.prediction string, not a run-derived label. A finite worked-program scope note plus the fact that ideal secrecy preserves the nonuniform prior is sufficient; preserve unit 0/60 and browser 0/10 controls.
- Do not introduce a new generic guessing attack, change pinned predictions, or change the 300-letter / 278-word generator, key lengths, first IoC >0.06 threshold or candidate domain 1–20.
- Replace uniqueness language about the right split: candidate periods and multiples can also produce English-shaped columns.
- Distinguish Friedman’s saved 1935 edition from the method’s 1922 origin. Correct Esslinger pointers to §2.2.4 and §2.8.2.5; chapter 3 is an extension.

**Contract:** Existing owning challenge; preserve finite worked controls and public helper semantics. Preview 4330. Retain RFC 4949 and RFC 8439 references.

[Selected sources and screening](labs/vigenere-break.json).

## Enclave Breach

`52551e14f9a4a692d79e12d049d5a31a2cb00e42`

A concrete recovery edge issue is consolidated into one semantic decision; supported default traces and game predictions remain unchanged.

- OWNER DECISION AT REVIEW: correct only the recovery decoder and directly affected zero-recovery assertion: distinguish 0 from 1 using their existing full page traces, and report zero known bits after all observations are lost. Keep exponentiation algorithms, page traces, default 0xb5 KAT, width-64/128-operation schedule and Challenge predictions unchanged.
- The full traces for exponent 0 and 1 have 3 and 4 faults respectively. Only their S/M projections coincide. An erased observation cannot justify a certain leading 1.
- Keep this as a page-fault controlled-channel teaching game. Do not replace it with remote attestation, power analysis or a real-SGX exploit based on catalog routing.
- Count is a deterministic model fault count, not measured wall-clock time. Finite oblivious scores need not be exactly half; malformed runs are not scored guesses.

**Contract:** trace-leaky, count-leaky, trace-oblivious; one-call budget, sticky failure, 64-bit exponent strings and pending-query closure must survive Python migration. Preview 4758; JS/CSS compressed-size gate remains relevant.

[Selected sources and screening](labs/enclave-breach.json).

## Babel Hash

`3b04cfff6e24870e168ef2f93732d1d2630dbd3a`

No required crypto/expected-outcome owner decision identified; preserve source-matching historical fixes and gates.

- Keep SHA-256 state exposure, strengthened padding and secret-prefix continuation distinct from collision resistance. Do not generalize the exact SHA-256 state behavior to every truncated Merkle–Damgård variant.
- Keep SHA3-256 domain suffix/capacity/rate and fixed 256-bit BLAKE3 scope exact. XOF-prefix and random-access-counter properties belong to different functions.
- Scope HMAC security to the cited conditional theorem and the finite control; no general platform timing or general security proof follows from the toy experiment.
- Describe reduced-step SHA-256/Keccak research as reduced constructions, and Grover scaling as oracle query complexity rather than measured elapsed time.

**Contract:** App directory demos/babel-hash. Existing owning challenge and runner pin 3e8d83cefb86f63d8526b5fd3c25f6b37a2acde6. Preview 4258, default dev 5173. Historical 14/14 mutation receipt matched source hashes; it was not rerun.

[Selected sources and screening](labs/babel-hash.json).

## Curve Lens

`7ea480881e752cb7c8e588b5177d48da5e23338b`

No required crypto/expected-outcome owner decision identified; citation edition and theorem/model scope need precision.

- Preserve both finite prime-order groups, existing BSGS/worked-walk controls, point encodings and all pinned numeric outcomes. Generic bounds are model-dependent O(q²/n), not an unqualified universal exact coefficient.
- Regular schedules do not prove hardware or JavaScript constant-time execution. Keep side-channel and x-only recovery assumptions explicit.
- CL10131 is the original 1976 Diffie–Hellman scan: use 10.1109/TIT.1976.1055638, not the catalog’s 2022 reprint DOI paired with a 1976 year.
- Use CL18696 for RFC 7748. Preserve the exact Crossref citation author forms. Do not attach a related conference DOI to CL870 or invent a publication venue for CL903.
- The dated P-256 seed search is a reproducible public construction, not evidence of NIST’s historical seed provenance.

**Contract:** Existing owning games; preserve full public arithmetic and equal Python semantics. Dev and preview 4621 strict. Independent finite checks are not fresh lab gates.

[Selected sources and screening](labs/curve-lens.json).

## ChaCha20 Stream

`afed167cab6775903bbb7e63bc8c9bc31195c9c9`

Prior fixes retained; later overbroad prose, ordinary-editor scope and leading-BOM loss remain actionable.

- Preserve original 64/64 versus IETF 96/32 nonce/counter formats, full 20-round encryption, exact RFC vectors, 6/7/20-round prefix displays and counter-zero editor behavior.
- Keep finite fresh controls 0/30 and 0/10. Explain the five-word nonuniform conditional prior and nonce uniqueness without changing expected outcomes or adding a generic guessing program.
- The ordinary editor deliberately reuses its displayed key and nonce across plaintext edits. Add clear local walkthrough scope; a fresh-nonce lifecycle would be a separate behavior choice affecting existing browser expectations.
- Correct 256 GiB versus GB and broad performance, side-channel, deployment-default and random-nonce safety claims. Keep implementation/audit-version specificity.
- Preserve a leading U+FEFF in decoded plaintext. The Python worked-byte chr convention is Latin-1-style byte identity, not UTF-8 decoding.

**Contract:** chacha-reused and chacha-fresh, 32-byte key / 12-byte nonce, exact 32-word five-word prior and oracle contract. Dev and preview 4614 strict. No required owner choice for wording-only scope.

[Selected sources and screening](labs/chacha20-stream.json).

## Split Point

`8a023ed0d29878654417cc6f0059dd133e1f63c5`

All five prior findings are fixed; no required crypto repair is identified.

- OWNERSHIP RECOMMENDATION, NOT APPROVED CLASSIFICATION: retain an owning GAME-DISTINGUISH and cross-link Patron Shield. Patron’s full random masks provide an ideal information-theoretic game; Split’s compressed AES-PRG DPF keys have computational privacy and a different representation.
- Recommended game: choose two distinct valid indices in a fixed common public domain; a fresh fair bit chooses a point function; generate fresh real DPF keys. One-party mode reveals one fixed party’s key; colluding mode reveals both.
- A both-key worked program can reconstruct at one candidate. A constant-zero one-key program has expected success 1/2 for that program; do not assert every raw-key adversary has exactly 1/2 success.
- Keep AES-128 CTR expansion/byte split, correction words, leaf encoding and domain 4–16 exact. Public helper names and quotas are root adapter decisions.

**Contract:** No existing student code challenge or Python adapter. Preview 4698 strict, default dev 5173. Comparison reviewed Patron head 189cdcd1d9a477800d412d68ca267903e72bc1bb.

[Selected sources and screening](labs/split-point.json).

## Blind Relay

`049f46aa0ebd7569a9c74a677e1872c5e15b7296`

Prior 001 is only partly fixed; 002 and finite-crowd calculation are fixed. Generic PIR and correlation/collusion wording still overclaim. A source-level async padding race remains untested in browser.

- Keep OHTTP request-content privacy, client identity, PIR index privacy, transport metadata and collusion assumptions separate. The current two-server XOR baseline does not establish every PIR scheme’s threshold or preprocessing cost.
- Do not imply that Tor/PIR automatically defeat timing correlation or batch mixing. OHTTP permits deliberate delay; identifying state has conditional inner and MUST-NOT outer-message rules.
- Guard the asynchronous correlation result against stale padding changes. This is a reachable source-level WebCrypto-await race, not a claimed browser reproduction.
- OWNERSHIP RECOMMENDATION: an OHTTP observation game is distinct from the HPKE primitive game. Keep fullExchange gateway secrets/internal state on the host, use fresh hidden assignment and order, and expose only the declared operator view.
- A binary challenge has chance 1/2; the current four-client association example has chance 1/4. Zero advantage must not be displayed as zero raw success.
- The RFC 9458 appendix actual encrypted wire sizes are 80-byte request and 35-byte response. Current lab vectors are correct; erratum 7781 is Reported, not Verified. Do not rewrite KATs to match stale illustrative header lengths.

**Contract:** No existing student workspace/Python. Preview 4678 strict; pinned HPKE source 7d7992ba5160f5d6c9f46186b8480dd09a9e6ffa. No required crypto/pin/port/KAT owner change.

[Selected sources and screening](labs/blind-relay.json).
