# Crypto Lab — Concept Coverage Checklist

*Version 6 — v2 corrected the timelock/witness-encryption conflation and demoted NTT; v3
resolved the card-based ordering on the strength of its Cipher Museum crossover. v4 filed the
eight demos no concept had claimed, carded the four that were built but invisible (clearing the
hygiene backlog), split deniability out of §23 as §23b, moved §32 and §12 to `COVERED`, filed MuSig Gate
and Ablation Wire, and put the whole map under `concept-sync`. v5 filed Accumulator, which
closed the cryptographic-accumulator gap and moved §25 from `PARTIAL` to `COVERED`, leaving
five gaps. **v6 closes all five.** DP Noise (§23), Card Trick (§20), Matsui Line (§30), Beacon
Lock (§15) and Simon's Period (§33) were each built and left uncatalogued; filing them moves
every remaining `PARTIAL` to `COVERED` and empties the Gap summary table. Search Vault joins
§23 and Stream Ward joins §5 as additions rather than gap closures. The catalog is
concept-complete against this taxonomy — which is an editorial claim about these forty
boundaries, not a statement that cryptography has been exhausted.*

*Version 7 — files the four labs that were built and live but had no card, so no checker
could see them: KMAC Gate joins §5 (the keyed sponge beside the polynomial MACs), Regex Veil —
FTE joins §37 (the covert-channel form of hiding, against a DPI adversary rather than in
pixels),
and Token Tell and Context Ward both join §32. Those two extend §32 in different directions:
Token Tell because a keyed detector's statistical evidence is only as good as possession of
the key while a signature binds bytes rather than authorship, and Context Ward because every
check can pass honestly and the system still be owned — integrity and provenance are
orthogonal to whether content should be obeyed. All four are additions to concepts already
`COVERED`, so no status changes and the Gap summary stays empty. Worth recording why they
were invisible: `concept-sync`, `readme-sync` and `corpus-sync` all reported clean throughout,
because each verifies consistency among carded demos and none can detect a demo that was never
carded at all.*

*Version 8 — files the ten labs built in the 2026-08 batch, all at once. **None of them
closes a gap**; the Gap summary was already empty at v7 and stays empty. Every one is depth
inside a concept that was already `COVERED` or `DEEP`, which is the shape this file predicted
the catalog would take once the concept space was full — so their card copy reads as
deepening, not completing. Placements: Shelf Oracle §23, Feistel Forge and Sector Vault §4,
Rekey Relay and Attribute Gate §9, Polynomial Forge §18, DNSSEC Chain §25, Masked Core §27,
Sphinx Mix §24, Attestation Gate §26. Two status changes follow: **§9 moves `COVERED` →
`DEEP`** (five demos, and pairings now carry delegation and access control as well as
identity), and §18 stays `COVERED` at two demos but is no longer a one-demo concept, which
this file's own rule says is "covered, not thoroughly taught."*

*Three of the ten were reshaped before carding, because their briefs argued from false
premises about the fleet — the reasoning is recorded under each concept: Masked Core leads on
**second-order** CPA (Power Trace already ships first-order masking and names second-order as
out of scope), Polynomial Forge leads on the **degree-bound omission** (its ceremony act is
carded on SNARK Arena and FRI on STARK Tower), and Feistel Forge keeps its thesis but gains
cross-links to World Ciphers and Bcrypt Forge. Rekey Relay and Attribute Gate are filed as a
**declared pair** with only one of them leading on collusion.*

*Version 9 — files the four labs in the 2026-09 catalog pass, two of them built and live but
never carded until now. **None closes a gap**; the Gap summary was empty at v6 and stays empty.
Placements: **GGH Trapdoor** §10, **Factor Forge** §7, **Lattice Builder** §10 and **Covert
Channel Studio** §37. **No status changes anywhere** — §10 was already `DEEP`, and §7 and §37
each stay `COVERED` at four demos for reasons recorded under them.*

*GGH Trapdoor and Factor Forge are the same shape as each other — a hardness assumption
examined from the attack side rather than the scheme side. GGH Trapdoor is the only demo in
§10 where the lattice scheme is broken, and broken by the shape of its own randomness rather
than by lattice hardness, which is the argument Falcon's sampler and ML-KEM's centered
binomial exist to answer. Factor Forge is the first demo in §7 to attack the modulus rather
than the scheme — its other three teach the trapdoor, the padding, and an elliptic-curve
comparison — so it finishes an arc rather than repeating one, and it is not promoted to `DEEP`
because the factoring side is not covered several times over: the number field sieve is a
labelled cost formula on that page, not an implementation. Both lead on a negative result,
which is why neither reads as a completion. GGH Trapdoor opens by showing that plain LLL on
the public basis already recovers a good basis at its own dimensions, and Factor Forge's
thesis is that obeying every key-generation rule removes the methods that need an accidental
structural weakness without making `N` hard.*

*Lattice Builder is a third negative result and the most unusual of them: it is the only demo
in §10 staged to show the assumption **holding**, by letting the learner discover that seven
correct coefficients out of eight leave a residual no smaller than zero correct ones. Filing
it in §10 rather than under §35 is deliberate — its category is post-quantum but its concept
is the lattice problem, and nothing in it is about migration. Covert Channel Studio is the one
placement in this pass that required a judgment rather than a lookup. It sits in §37, on the
precedent v7 set when it filed Regex Veil — FTE there as the covert-channel form of hiding;
the concept's operative content is hiding that a message exists, whatever the carrier, which
is broader than the word "Steganography" in its title. **That title is now the live boundary
question in this map** — widen it to name covert channels, or split them out as §37b on the
§23b precedent. Recorded under the concept rather than acted on, because renaming a concept
is a boundary move and those are not made from inside a filing pass. §27 and §32 were
considered for it and declined, with the reasoning kept there so it is not relitigated.*

*Version 10 — files the eight labs carded in the 2026-09 batch. **None closes a gap**; the Gap
summary has been empty since v6 and stays empty. **No status changes anywhere** — every concept
touched was already `COVERED` or `DEEP`, and the two that could have been argued upward (§20,
§24) are held where they are for a reason recorded under each. Placements: **Sleeve Check** §4,
**PQXDH Wire** §16, **Split Point** §19 and §23, **Proof Tally** §20 and §21, **Fold Gate** §21,
**Order Leak** §23, **Privacy Pass** §24, **Hidden Bit** §31.*

*Version 11 — files Ghost Commit under §39, closing the last uncatalogued live lab. It had been
built and serving since 2026-07-31 and was never carded in any pass, including the v7 pass that
existed to card exactly that class; `tools/fleet-sync.js` is what kept surfacing it. No status
change: §39 was already `COVERED` and gains its failure case beside the two safe paths.*

*Version 12 — no filing and no status change: one NUMBER corrected. §21's Fold Gate paragraph
said the NIFS verifier's per-fold work "stays fixed at five group operations". It is six, and
the lab now measures it — `src/nifs/cost.ts` tallies every operation the real `foldPublic`
performs over instrumented points, and `src/nifs/cost.test.ts` cross-checks that tally against
a count taken from the function's own source, so changing `foldPublic` moves both numbers
instead of leaving a constant quietly right. The lab repaired its own README when the
measurement landed; this file was the surviving echo, and it was found by the lab's agent
sweeping for echoes of a changed number rather than by any checker here. Worth recording as a
gap in this file's own coverage: `concept-sync` verifies that every card is cited and every
citation has a card, and is structurally blind to a factual claim inside the commentary.*

*Version 13 — no status change: Snow 2 leaves §4. It is a related project rather than a
Crypto Lab exhibit, so its card moved to Related Projects on the hub and in the README, and a
concept this file maps is no longer cited by it. §4 stays `DEEP` on the exhibits that remain,
with ChaCha20 Stream still carrying the stream-cipher construction.*

*Version 14 — files the five labs carded on 2026-09-23: Air Stream under §4 (deployed 3GPP
stream-cipher construction), KpqC Pair under §10 (NTRU+ is its lattice half), TC26 Pair under
§11 (code-based Shipovnik), SM2 Forge under §28 (its headline break is a reused nonce) and
Misty Lens under §30 (the related-key sandwich distinguisher). Catalogued total moves to 207.

*Version 15 — files Point Ledger under §33. It is the resource-accounting end of the same
concept: Shor is already covered as a period-finding attack, and this asks what running it
against secp256k1 would take. No status change. Catalogued total moves to 208.*

*Version 16 — files SM9 Forge under §9. China's identity-based standard belongs beside IBE
Gate's Boneh-Franklin because it answers the same question differently: the identity enters
in the exponent by inversion rather than as a hashed curve point. No status change — §9 was
already `DEEP`. Catalogued total moves to 209.*

*Version 17 — files PQ Chooser under §35. It is the selection step the migration concept
leads to, and sits beside PQ Families by granularity: parameter sets rather than families,
with every displayed size derived from real keygen, encapsulation and signing output rather
than quoted. No status change — §35 was already `DEEP`. Catalogued total moves to 210.*
All five are additions to concepts already `COVERED`, so no status changes and the Gap summary
stays empty. Every one was live with no card — and therefore no README row, no corpus entry
and no line here — which is the silent-drop shape `fleet-sync` exists to catch, found by
running it rather than by noticing.*

*Version 18 — files Adaptor Gate under §38 and §15. It is the scriptless half of the wallet
concept: the spending condition is carried in a signature rather than in a script, so §38
gains the case its two script-level demos cannot show, and §15 gains a release model with no
timer in it — the secret falls out of the arithmetic when someone settles, not when work is
ground or a beacon publishes. No status change; both concepts were already `COVERED`.
Catalogued total moves to 211.*

*Version 19 — no catalogued change: the §38 and §15 commentary filed with Adaptor Gate in
v18 is replaced with the maintainer's own text. §38 now frames it as the third thing a chain
does with a signature — use it as a channel — and draws the boundary with §19, where the
2-of-2 joint key a real swap locks into is MuSig Gate's subject. §15 keeps one sentence.
Version 18's note stands as written; this one records what was rewritten under it.*

*Version 20 — files Function Key under §8. It is the first demo in the catalog to use a
discrete log as a cost rather than as a hardness assumption: ABDP15's inner-product functional
encryption decrypts to a group element, and turning that back into the answer is a bounded
baby-step giant-step search the lab charges in group operations. Filed by assumption family,
following the precedent that ABE files under §9 for its pairing. §8 stays `COVERED`, and the
placement carries an open taxonomy question with it — a key that releases a FUNCTION of the
plaintext may deserve its own concept, distinct from §9's access control and §22's homomorphic
computation. Recorded there rather than decided here. Catalogued total moves to 212.*

*Version 21 — files MGM Mode under §5. It is the catalog's first AEAD whose authentication is
multilinear rather than polynomial: every block is weighted by its own block-cipher output
H_i = E_K(Z_i) where GCM weights by powers of one H, and the lab sets the two side by side over
the same field. It is also the first lab to carry Magma, the 64-bit GOST cipher, which World
Ciphers names only as the predecessor Kalyna and Kuznyechik replaced. §5 stays `COVERED`; the
64-bit data limit it computes cross-links Feistel Forge's Sweet32 exhibit rather than repeating it.
Catalogued total moves to 213.*

*Version 22 — files five demos that were live with no card, found by comparing the GitHub
repository list with the catalog: 219 crypto-lab repositories against 213 cards, of which
Blind Oracle API is the known exemption (a headless service with no page). Noise to Numbers and
Pulse Chain go under §2: the first assesses a source's min-entropy with NIST SP 800-90B and shows
a published counter hashed with SHA-256 outscoring a modelled physical source, the second verifies
public randomness that anyone can check yet the operator could still have known first. Drift Key
goes under §6 as key derivation from a noisy, non-repeating source (a fuzzy extractor). Glass Box
goes under §27, because differential computation analysis is a side-channel attack run on the
program's own memory trace. Return Path goes under §30 beside Biham Lens, whose toy cipher it
reuses for impossible differentials and the boomerang. No status changes: §2 and §27 were already
`DEEP`, §6 and §30 already `COVERED`. Catalogued total moves to 218.*

*Three of the eight needed a judgment rather than a lookup, and in two of them the concept
diverges from the catalog section — which is the divergence this file exists to allow. **Split
Point** and **Proof Tally** are both carded in the `privacy` section and neither leads on a
privacy concept here. Split Point's subject is that you can secret-share a **function** rather
than a value: every demo in §19 splits a key, and the point-function share is the strict
generalisation none of them reaches, so §19 leads and §23 takes the second citation for the PIR
application. §20 was considered for it and declined — that concept's title is secure
*computation*, and a DPF-based retrieval computes nothing. **Proof Tally** leads in §20 for the
mirrored reason: §20's four computational demos assume honest inputs, and SPDZ Forge's malicious
security is about a **party** tampering with a share, while Prio3's is about a **client**
submitting a malformed report neither aggregator can read. §21 takes its second citation for the
fully linear PCP itself.*

*Fold Gate is filed in §21 and is the first demo there that is not a proof system. Its own README
refuses both properties — this NIFS is "neither zero-knowledge nor a succinct final proof" —
because a folding scheme is the composition substrate under recursive proving rather than an
argument about a witness. That makes **recursive proof composition and IVC** a live candidate for
a §21b split on the §23b precedent, and it should be taken the moment a second folding demo lands
(HyperNova, ProtoStar, an accumulation scheme). One demo does not justify moving a boundary, and
boundary moves are not made from inside a filing pass.*

*Hidden Bit is the placement worth arguing with, and it was nearly "nothing fits." It teaches no
primitive: it teaches the **definitional framework** every other card's security claim is stated
in — IND-CPA, IND-CCA2, EUF-CMA, the PRP/PRF switching lemma, and a reduction that wraps a live
IND-CPA adversary inside a DDH distinguisher. No concept here was built for provable security,
because this map covers primitives and constructions rather than the argument around them. §31
does fit, on its first word rather than its second: game-based security is the **computational**
half of formal security analysis and Protocol Checker is the **symbolic** half, which is the
canonical pair — the two ways a security claim is made formal, by searching an idealised algebra
for an attack and by bounding an adversary's advantage against a hardness assumption. It also
answers the "one demo is covered, not thoroughly taught" critique this file's own closing section
levels at concepts shaped like §31 was.*

*That leaves §31's title narrower than its contents, exactly as §37's already is. The honest
options are the same two: widen it to name the computational model alongside the symbolic one, or
split provable security out as **§31b** on the §23b precedent. Recorded, not acted on —
renaming a concept is a boundary move and is the user's call.*

*Version 23 — files Vector Gate under §32: named verifier cases do not exercise every
required rejection predicate, and algorithm and module validation concern different objects.
The repository and served build were observed on 3 October 2026. This extends the existing
limits-of-evidence arc without creating a new concept or changing its status. Catalogued
total moves to 219.*

*Version 24 — files three beginner on-ramps, each at the point where its concept previously
started one step past a newcomer. Locks and Keys under §7 Factoring: RSAES-OAEP and RSASSA-PSS
on one real pair, with the trapdoor kept off the screen and the two halves shown not to be
interchangeable. What Is PQC under §35 Post-quantum migration: a real ML-KEM-768 exchange
beside a real X25519 one in matching panels, measuring size rather than implying strength,
which is the step a migration planner assumes its reader has already taken. HTTPS Padlock
under §25 Trust distribution and transparency: four checks and four non-promises, with a
lookalike certificate passing every check as correct behaviour rather than a defect. Each lab
was read at a pinned commit, and the reading is recorded in tools/catalog-reviewed.json. No
status changes — §7 and §25 were already `COVERED`, §35 already `DEEP`. Catalogued total moves
to 222.*

*Version 25 — files the two beginner on-ramps that were built and live with no card. Good
Randomness under §2 Randomness, entropy and generator failure: that concept was already `DEEP`
in its failure cases and had no step establishing why an unguessable number matters at all.
Agreeing in Public under §16 Key exchange and forward secrecy: the arc there runs classical to
hybrid and began one step past a reader who has not met key agreement. Both labs were read at a
pinned commit and the reading is in tools/catalog-reviewed.json; in both, the scanner's anchor
pointed at an import line and the pin moves it to the operation. No status changes — §2 and §16
were both already `DEEP`. Catalogued total moves to 224.*

*Version 26 — files SAT Break under §30. It encodes the same small SPN used by the
cryptanalysis labs as Boolean clauses, asks a real CDCL solver for consistent keys, and
checks each model against withheld pairs and the complete codebook. Its one-round fixture
shows that recovering an equivalent encryption function can still leave the original key
bits unidentified. The concept was already `COVERED`, so there is no status change.
Catalogued total moves to 225.*

*Version 27 — files WEP Crack under §4 and §5 for RC4 protocol composition and the failure of an unkeyed ICV, and LFSR Forge under §4 and §30 for recurrence synthesis and bounded known-keystream correlation. WEP uses generated protected bodies rather than radio captures; LFSR prediction and original-state confirmation are distinct. These deepen covered concepts without declaring a gap closed. Catalogued total moves to 227.*

*Version 28 — files RSA Small Roots under §7 for larger-prime high-bit leakage and §10 for exact integer lattice reduction. Its known-prefix exponent-3 RSA mode and factoring mode distinguish a finite bound, norm certificate, bounded root search and independent public verification. Source and served assets are verified; no concept status changes. Catalogued total moves to 228.*

*Version 29 — files three source-to-served-SHA verified teaching labs without claiming any newly closed concept gap: Key Lifecycle (§39) demonstrates a real captured-key confidentiality failure after correct AES-GCM authentication; Compression Leak (§29) shows gzip ciphertext-length disclosure despite valid encryption; Subliminal Channels (§37) verifies the real ECDSA signature that also carries a bit chosen by its signer. These deepen existing COVERED concepts, and none changes the catalogue's concept-completeness status. Catalogued total moves to 231.*

*Version 30 — adds Signature Gate as an explicitly labeled research-preview demo under §9 (pairings) and §21 (interactive proof simulation and challenge timing). The candidate disavowal model has scoped Lean checks; full DCS security and independent review remain open. This adds teaching depth without closing a security or concept gap. Catalogued total moves to 232.*

*Version 31 — files Prime Witness and Residue Gate under §7, Hash Hunt under §3, and Log Forge under §8. Primality testing supports the factoring family; a Rabin root oracle supplies an actual reduction to factoring. Generic truncated-hash attacks and exponent recovery add depth to already covered assumptions. No concept status changes. Catalogued total moves to 236.*

*Version 32 — files the five labs carded on 2026-10-21: Next Number under §2 (generator predictability — a toy LCG read off its recurrence, Java's 48-bit state recovered from two ints, and a 512-bit truncated LCG lifted by lattice reduction), TESLA Broadcast under §5 (a one-way HMAC key chain with delayed disclosure, which is message authentication without a shared secret per message), DVD Scramble under §4 beside Air Stream and LFSR Forge (the two-LFSR CSS generator, where the structure itself determines the key), and Twist Trap and AKE Ladder under §16 — Twist Trap for what missing point validation costs a key exchange, AKE Ladder for the AKE1-AKE5 ladder where each removed protection has a scripted attack against real transcripts. No status change: §2 and §16 were already `DEEP`, §4 `DEEP`, §5 `COVERED`. No gap closes, because none of the five was a gap — all five are depth on concepts the catalog already covers. Catalogued total moves to 241.*

*Version 33 — files AES Anatomy under §4 for the full AES primitive, schedule, inverse and four deliberately weakened data-path attacks, with full-AES controls. Files Clock Arithmetic under §7 and §8 for the arithmetic prerequisites of RSA and finite-field DH: inverses, Euler φ, orders, generators, subgroups and generalized CRT. These deepen existing coverage without changing a concept status. Catalogued total moves to 243.*

*Version 34 — records Envelope KMS's first stateful key-handle exercise under §39: an intentionally unsafe usage-policy transition composes valid AES key-wrap operations into key disclosure, while fixed roles preserve protected unwrap. This deepens an existing concept; import, alias and bounded-search extensions remain open in E-K-01. The encyclopedia implementation roadmap tracks 48 accepted additions and extensions without changing the forty-concept taxonomy or its statuses. Catalogued total remains 243.*

*Version 35 — records three shipped extensions without adding a lab or changing a concept status. IBE Gate now executes bounded Type-3 HIBE delegation under §9, including sibling and subtree boundaries while retaining root escrow. Search Vault's §23 exercise separates per-record authenticity from client-checked result completeness and freshness. AES Anatomy's §27 lesson performs structured round-9 AES-128 differential fault recovery and independently verifies the recovered key; it does not label arbitrary corruption as DFA. Catalogued total remains 243.*

*Version 36 — records AES Anatomy's accepted-output fault lesson under §27 without adding a lab or changing a concept status. Seeded finite samples execute correct and first-round-faulted AES-128 and classify ciphertext equality, while the separate 2,048-row census is explicitly analytic. Rejection, a secret-independent null and bounded infection/reference-oracle cases expose the modeled selection boundary without presenting the teaching transform as a hardened or universal defense. Catalogued total remains 243.*

*Version 37 — completes E-K-01 under §39 without adding a lab or changing a
concept status. Envelope KMS now breadth-first searches the declared
four-call, four-handle, four-blob and three-template model for mutable-role,
known-key-import/template-confusion and distinct same-value-handle disclosure
witnesses. Fixed-policy exhaustion is only a bounded no-witness result; a
one-state cap is incomplete. Found witnesses replay real RFC 3394 and verify
recovered material with AES-GCM, without claiming PKCS #11 conformance, HSM
isolation or an unbounded security proof. Catalogued total remains 243.*

*Version 38 — files Dedup Vault under §23. Equal files pass through fresh-key,
local message-locked and RFC 9497 VOPRF-derived encryption so the lesson can
measure the storage benefit and the equality signal together. Its computed
offline and rate-bounded dictionary cases show that the key server changes the
guessing boundary without hiding equality, while separate possession,
authorization, deletion, revocation and rotation cases keep those properties
distinct. This adds depth to an already `COVERED` concept without changing its
status. Catalogued total moves to 244.*

*Version 39 — records Search Vault's A-D-02 public-key searchable-encryption
extension under §23 without adding a lab or changing a concept status. A public
sender now creates randomized keyword tags with only the recipient's key; the
recipient issues a deterministic trapdoor and the server performs real
BLS12-381 pairing tests. The executed bounded dictionary attack uses that
exposed trapdoor while the lesson separately displays search-pattern, volume
and access-pattern leakage. This is a scoped Type-3 teaching adaptation, not a
claim that the original symmetric-pairing proof transfers. Catalogued total
remains 244.*

*Version 40 — records Search Vault's L-R-07 Boolean-search extension under §23
without adding a lab or changing a concept status. Exactly two known distinct
keywords joined by AND run through both two actual isolated SSE queries and a
bounded OXT adapter over canonical ristretto255 points. Exact TSet/XSet evidence
and controlled repeat traces expose the constructions' different transcripts;
the accompanying Path ORAM figures are derived arithmetic for a separate
non-colluding storage server, not an executed ORAM or a claim that composition
hides OXT leakage. Catalogued total remains 244.*

*Version 41 — records Attribute Gate's A-D-03 extension under §9 without adding
a lab or changing a concept status. Its existing FAME route still exposes the
whole access policy and demonstrates collusion resistance. A separate FABESA
lesson uses Figure 5's CP-ABE equations with §3.3's partially hidden CP-A2BE
payload, compares equal-public-payload worlds whose attribute values differ and
opens a bounded candidate set with real Type-3 pairings. Its interface keeps
names, structure, dimensions and lengths visible and derives candidate count
from the selected policy and key. The one-value-per-name profile does not
implement §3.4's multi-use extension. The AES-GCM candidate-recognition wrapper
is a labeled teaching adaptation and does not inherit the paper's theorem.
Catalogued total remains 244.*

*Version 42 — records Attribute Gate's L-R-03 extension under §9 without adding
a lab or changing a concept status. Its RW15 route runs independent Hospital
and Board authority setups, combines components issued to one canonical GID,
rejects a raw cross-GID pool cryptographically and exposes the boundary of one
compromised issuer. A separate application-layer FAME adaptation reissues a
complete epoch key, preserves retained old access, detects rollback only against
separately trusted current state and performs owner-assisted DEK rewrap without
rewriting the payload. It is explicitly not RW15 revocation, revocable ABE,
public ciphertext update or a combined theorem. Catalogued total remains 244.*

*Version 43 — records Proof Tally's S04 distributed differential-privacy
extension under §23 without adding a lab or changing a concept status. Two real,
equal-size Prio3Sum releases first expose a zero-replaced bounded contribution by
differencing. A separate all-or-nothing cohort then combines clamp-and-floor
quantization with independently activated exact discrete-Laplace participant
noise, one release attempt and explicit collusion, threshold, dropout and
output-cap refusals. Collector-visible output remains separate from an
explicitly omniscient teaching trace; sender authentication, durable atomic
accounting, DAP transport and shuffle amplification remain outside the claim.
Catalogued total remains 244.*

*Version 44 — records Envelope KMS's S02 key-evolving audit-log extension under
§39 without adding a lab or changing a concept status. Paired static-key and
domain-separated HMAC-SHA-256 logs execute a selected logger compromise,
pre-compromise rewrite, compromised-suffix forgery and truncation. The evolving
track protects earlier authenticators only under its one-way-evolution and
modeled-erasure assumptions; separate retained-checkpoint, expected-close and
outside-heartbeat inputs keep integrity, consistency, completeness and freshness
from collapsing into one claim. This is a bounded private-verifier teaching
adaptation, not the cited papers' exact construction or a production logging
proof. Catalogued total remains 244.*

*Version 45 — files DC-net under §24 as a seventh anonymity axis and a new
catalogued lab. Its five-participant cycle executes pairwise one-use-mask
cancellation, observer and coalition components, collision parity, shaped
jamming, dropout and reformation, full incident-mask reuse and later disclosure.
The separate SHA-256 commit/reveal exercise is a bounded teaching adaptation,
not Dissent or Verdict accountability, and the anonymity claim retains its
declared graph, independent uniform secret one-use-mask, synchrony and observer-
knowledge assumptions. §24 remains `COVERED`: anonymous group broadcast adds a
distinct object and failure model rather than a second treatment of an existing
one. Catalogued total moves to 245.*

*Version 46 — records HPKE Envelope's S01 public-key composition extension under
§29 without adding a lab or changing a concept status. The new comparison executes
RFC 9180 Auth's recipient-key KCI limit and a separately bounded, identity- and
context-bound Base-HPKE + strict-Ed25519 Sign-then-Encrypt profile across outsider,
recipient, sender, forwarding, evidence and replay cases. Transferable evidence is
kept narrow: it verifies exact signed fields under an independently pinned key, not
ciphertext authorship, transmission, receipt, time, human intent or legal
non-repudiation. The profile is not a standardized wire format or a transfer of the
cited construction's proof. Catalogued total remains 245.*

*Version 47 — records LFSR Forge's A-D-05 Boolean-combiner extension under §30
without adding a lab or changing a concept status. An editable four-input table
now computes exact ANF, degree, the complete 16-coefficient Walsh spectrum,
balance, nonlinearity, every fixed-subset distribution, correlation immunity,
resiliency and a complete degree-at-most-two algebraic-immunity search. Separate
deterministic fixtures show a resilient function with an order-two relation, an
algebraic-immunity-two function with a recoverable tiny register state and parity
with a predictable equivalent recurrence. Independent-uniform table
probabilities remain distinct from measured LFSR agreement, and the 127-state
and 105-pair scans are bounded teaching experiments rather than production
fast-correlation attacks. Catalogued total remains 245.*

*Version 48 — records LFSR Forge's A-D-11 cube-sum and superpoly extension under
§30 without adding a lab or changing a concept status. A separate exact
three-secret/four-public Boolean oracle now executes both cube-attack phases:
preprocessing exhausts four complete two-variable cube faces over all eight
teaching keys and derives their superpolys by Möbius transform; online queries
three independent affine maxterms under one fixed hidden toy key, filters eight
candidates to one, and tests that frozen candidate on four disjoint held-out
rows before a controller comparison. C34 remains a valid cube whose quadratic
superpoly is excluded only from the bounded affine solve, while missing and
corrupted equations produce explicit ambiguity or held-out rejection. This
executes no Trivium state or round and makes no attack or performance claim
against reduced-round or full Trivium. Catalogued total remains 245.*

*Version 49 — files IPsec / IKE under §16 as a bounded executable network-layer
secure-channel lesson. An ordered SPD decision precedes route selection; a four-message
PSK IKEv2 exchange derives its IKE SA and the first pair of directional Child SAs; and
actual IPv4 transport- and tunnel-mode bytes pass through AES-GCM-16 ESP, SPI lookup,
authentication and replay-window state. Protected deletion and Child-SA rekeying use
fresh SPIs, keys, counters and replay windows. The IPv4-only, certificate-free profile
does not claim VPN interoperability or production credential handling. Section §16 was
already `DEEP`; no concept status changes. Catalogued total moves to 246.*

*Version 50 — records Matsui Line's A-D-14 differential–linear extension under §30
without adding a lab or changing a concept status. A fixed three-round Heys toy joins
the `0x0B` chosen-difference prefix at the round-2 input to a linear suffix, computes
the 9/64 Biham–Dunkelman–Keller heuristic and 9/32 signed-path estimate, and measures
the real key-dependent 1/4 or 5/16 full-codebook bias. Its cancelling control has a
nonzero naive 1/16 estimate but zero signed-path and full-codebook bias. The executable
ranking uses its attack pairs for observable last-round whitening material and checks
only the winner on disjoint unused pairs when the budget leaves a holdout, while the
deterministic 512-key curve is bounded reproducible evidence rather than a population
estimate. It recovers no master key, does not attack the full four-round toy or DES,
and makes no production-cipher claim. Catalogued total remains 246.*

*Version 51 — records two delivered depth extensions without adding a lab or changing
a concept status. Under §21, ZK Proof Lab now executes the sum-check interactive proof
over an explicit prime-field polynomial and reuses it for a bounded two-layer GKR walk;
the lesson is verifiable computation, not zero knowledge, a SNARK or the general GKR
theorem. Under §31, Hidden Bit now executes target-before-key and key-first collision
games for the same keyed toy family, with complete key-space counts and a signed-message
application boundary. The finite 8-to-8-bit separation is not a UOWHF construction,
asymptotic result or claim about a real hash. Catalogued total remains 246.*

*Version 52 — records two delivered depth extensions without adding a lab or changing
a concept status. Under §5, MAC Race now executes the byte-aligned Black–Rogaway 2002
PMAC definition, including Gray-code offsets, distinct full/partial final rules and an
exact AES dependency comparison with CMAC; modeled waves are not measured browser
parallelism, and the ordinary classical-query lesson explicitly excludes the published
Q2 setting. Under §10, LLL Break now builds and trapdoor-decrypts a toy Merkle–Hellman
knapsack, then gives the original unscaled Lagarias–Odlyzko Algorithm SV basis to its
existing LLL engine using public data only. The bounded route recovers message bits on
selected instances, not a trapdoor; its visible failures and finite seed sweep establish
neither a density threshold nor security. Catalogued total remains 246.*

*Version 53 — records Residue Gate's A-D-13 extension under §2 without adding a lab
or changing a concept status. The sixth experiment executes the Blum–Blum–Shub
repeated-squaring state chain and Blum–Goldwasser encryption/rewind, compares the
published one-state indexing difference, and derives disclosure, same-seed,
malleability and validity outcomes from current-run values. The HAC route uses probable
Blum primes, its short-final-block handling is a teaching adaptation, and a complete
toy-cycle walk or random-looking output is not a general security result. Catalogued
total remains 246.*

*Version 54 — records Attestation Gate's A-D-08 extension under §26 without adding a
lab or changing a concept status. Its eighth mapped exhibit—the seventh interactive tab—
compares a stable attestation-key identity with computed CDL Pi_DAA+ issuer membership,
then executes named-basename controlled linkability, issuer rotation and re-Join,
credential failure and private-key rogue-list revocation. The no-application-attribute
Type-3 BLS12-381 adaptation is not a
TPM/ISO ECDAA profile or hardware implementation, and anonymous provenance does not
establish runtime integrity. Catalogued total remains 246.*

*Version 55 — records IBE Gate's A-D-07 certificateless-ownership extension under §9
without adding a lab or changing a concept status. One fresh run compares a P-256-signed
RSA-OAEP PKI route, the existing escrowed Boneh–Franklin IBE route and a bounded
Huang–Wong-style `IBE → PKE → one-time MAC` envelope. The two certificateless adversary
APIs keep public-key replacement separate from KGC knowledge: neither side decrypts
alone, while the explicit combined compromise does. BasicIdent is only IND-CPA, so the
cited generic IND-CCA theorem does not apply; the one-shot cases are not full adaptive
games, and key replacement still creates an availability failure without an authenticated
directory. Catalogued total remains 246.*

*Version 56 — files Distance Bounding under §26 as a new catalogued lab. The executable
verifier-nonce Hancke–Kuhn profile separates ordinary authenticated relaying, late online
relaying, mafia pre-asking and dishonest-prover distance fraud, with exact rational timing
and attack/error probabilities. Browser clocks never reach a verdict; the arithmetic model
is not a radio, ranging device, location proof or general relay defense, and its ideal-bit,
fresh-nonce, unpredictable-challenge and independent-noise assumptions remain visible.
Identity and authentication stays `COVERED`; this adds the previously missing proximity
boundary rather than closing an open concept gap. Catalogued total moves to 247.*

*Version 57 — records Shamir Gate's S07 visual-sharing extension under §19 without adding
a lab or changing a concept status. The exact binary 2-of-2 construction draws one fresh
weight-two four-subpixel pattern per source pixel, uses identical blocks for white and
complementary blocks for black, and reconstructs through physical Boolean OR. It derives
pixel expansion and contrast, enumerates the complete labeled one-share distributions, and
keeps XOR, mask reuse and position-only scrambling as distinct comparisons or failures.
This is not general k-of-n visual cryptography, an authenticated share format or an optical
printing model. Catalogued total remains 247.*

*Version 58 — records Oblivious Shelf's L-R-06 robust-PIR extension under §23 without
adding a lab or changing a concept status. Beside the existing two-server XOR route, a
separate 1-private, 2-out-of-5 teaching construction shares the one-hot query with
degree-one polynomials over GF(8), computes five real server dot products and decodes the
degree-one Reed–Solomon answer word. It derives the guarantee `2b+u <= 3`, executes
erasure, corrupted-answer, stale-replica and exceeded-bound cases, and shows that one query
view retains every target while two views reveal the one-hot vector. This is a bounded
linear warmup—not the full Beimel–Stahl or Goldberg construction—and it supplies neither
answer provenance nor freshness. Catalogued total remains 247.*

*Version 59 — records Search Vault's E-K-08 fuzzy-search extension under §23 without
adding a lab or changing a concept status. A separately built deletion-gram index at each
of edit thresholds 0, 1 and 2 now runs beside exact SSE, returns real encrypted candidate
rows and applies client-side Levenshtein filtering. Its ledger separates index, query and
response work, candidate error rates and post-filter document error rates. Retained opaque
query bundles then make one known-anchor neighborhood relation visible where unequal exact
tokens reveal no similarity. This is a bounded exact-map adaptation of Li et al.'s listing
idea—not the paper's trie or performance evaluation, every EFSE construction, LSH,
semantic search, a malicious-server proof or a general plaintext-recovery result.
Catalogued total remains 247.*

*Version 60 — records Search Vault's L-R-08 multi-user-search extension under §23
without adding a lab or changing a concept status. Distinct writer and reader roles now
execute pairing-based delegation, authorization acceptance and rejection, and the
iterative-test equality graph that lets one disclosed query label cross another user's
authorization boundary. A separately scoped Query-Multiplexer/Data-Host route executes
fresh query blinding, zero-sum garbled Bloom filters, packed Paillier selection, shuffled
encrypted writer identifiers and an independent result oracle. The two isolated service
views hide the positivity-to-writer association only under their stated non-collusion
assumption; combining them reconstructs it. This is a bounded browser adaptation, not the
complete optimized construction, a transferred proof or a production deployment.
Catalogued total remains 247.*

*Version 61 — records DP Noise's E-K-07 geo-indistinguishability extension under §23
without adding a lab or changing a concept status. The new route instantiates the ideal
planar Laplace density on a declared local Euclidean metric, computes an attained
epsilon-times-distance likelihood bound, samples radial and nearest-service utility, and
accounts for each point in a repeated-release transcript. A separate normalized 7 by 7
grid demonstrates the finite-border failure of a naive cropped exponential mechanism and
a bounded half-rate control. The sampler uses IEEE-754 uniforms rather than the paper's
finite-precision digital mechanism, and the two-candidate equal-prior path exercise does
not establish correlated-trajectory or production location privacy. Catalogued total
remains 247.*

*Version 62 — records Attestation Gate's S11 sealed-storage extension under §26 without
adding a lab or changing a concept status. Its eighth interactive tab derives PCR state
from the existing measured boot, builds a KEYEDHASH sealed object and protected private
blob, executes PolicyPCR, PolicyAuthorize, PolicyOR and PolicyCommandCode, and obtains
Load/Unseal verdicts from the current run. Matching, changed-state, tamper, authorized and
unauthorized recovery, PCR-change-after-check, fixedTPM-parent-seed compromise and
post-release exposure cases keep object integrity, policy authorization, hardware
confinement and lifetime boundaries separate. The TPM and parent seed are software
fixtures; the lesson is not wire-interoperable TPM handling, hardware isolation, secure
boot, rollback prevention, anti-hammering or protection after plaintext release.
Catalogued total remains 247.*

*Version 63 — files Hostile Paths under §19 as the network-delivery boundary of secret
sharing. Its one-round GF(257) construction combines Shamir-style polynomial privacy with
Reed-Solomon error and erasure correction, while an exact privacy census, independent
decoder and computed three-path ambiguity keep observed success separate from a universal
PSMT guarantee. The browser reports the interactive 2t+1 theorem boundary but does not
execute or relabel the two-round pseudo-basis protocol. No concept status changes — §19 was
already `DEEP`. Catalogued total moves to 248.*

*Version 64 — records ORAM Vault's E-K-10 construction comparison under §23 without
adding a lab or changing a concept status. One declared workload now runs through both the
retained Path ORAM and a bounded N=16 hierarchy that scans its top slot, probes one complete
HMAC-selected bucket in every hashed level, substitutes unique dummy labels after a hit and
rotates level keys on binary-carry rebuilds. Server-event traffic exposes the rebuild spikes,
and a separate full-state sweep checks all sixteen blocks against an independent map. The
skip-after-hit control returns the same plaintext while reducing the visible lookup from 31
slots to one. Deliberately c-by-c buckets and transient O(N) rebuild memory make overflow
impossible in this finite lesson; it is not an asymptotically efficient oblivious hash table,
a reproduction or repair of Alibi's combined-stash attack, malicious-server protection or
production ORAM. Catalogued total remains 248.*

*Version 65 — files Rank Metric under §11 and SAML Binding under §§26 and 29, and records
ORAM Vault's L-R-13 multi-client extension under §23. Rank Metric makes the metric itself
executable: one GF(16)^4 vector gets both Hamming and binary-matrix rank weights, all 256
words of a fixed [4,2,3] Gabidulin/MRD code are enumerated, and a radius-one decoder is
tested against every rank-two error. It is code mathematics, not a KEM or security claim.
SAML Binding executes a genuine RSA-SHA256 XML Signature wrapping failure inside a declared
synthetic Web Browser SSO subset and fixes the application boundary by authorizing from the
exact verified element; it is neither a complete SAML stack nor a universal wrapping
defense. ORAM Vault now gives three mutually distrustful clients fixed rights, signed
capabilities and updates, per-client key wraps, a signed upload log and local freshness
watermarks, while its naive-state and client-server-collusion cases execute the assumptions
that fail. It claims neither global freshness nor integrity or obliviousness outside that
bounded model. No concept status changes. Catalogued total moves to 250.*

*Version 66 — records DP Noise's L-R-11 release-criteria extension under §23 without
adding a lab or changing a concept status. A second synthetic registry now derives k,
distinct ℓ-diversity and ordered t-closeness from five generalizations using exact-integer
Earth Mover distances, and measures one age-query utility interval. Two independently
compliant public projections each leave three candidate salary bands; explicit ZIP-prefix
and under-thirty background observations locate the published classes, whose supports
intersect to one band. The bounded construction discloses neither a row identity nor a raw
salary and is not a composition theorem. A separately computed deterministic neighboring-
database event keeps those single-table criteria distinct from differential privacy.
Catalogued total remains 250.*

*Version 67 — files Lattice IBE under §10 as the catalog's first executable
lattice identity-extraction route. Exact identity bytes map to a public syndrome, a
verified q-ary-kernel basis drives bounded GPV SampleD/SampleISIS extraction, and the
resulting preimage runs dual-LWE bit encryption and decryption. The tiny profile also
admits a public bounded preimage search, while displayed dimension, modulus and Gaussian
checks show that the paper's security prerequisites are not met. The comparison with
pairing-based BasicIdent and FAME is about interfaces, not shared assumptions; the lab
implements neither standard-model HIBE nor a production or approved post-quantum scheme,
and ML-KEM is not presented as a drop-in identity-extraction replacement. §10 remains
`DEEP`; no gap closes. Catalogued total moves to 251.*

*Version 68 — files Anamorphic Channel under §23b as the receiver-anamorphic
counterpart to Shadow Vault's two-slot deniable container. One conventional two-point
ElGamal ciphertext opens to the prescribed overt group message under the surrendered
ordinary secret key, while a separate PRF double key and synchronized counter recover a
bounded covert symbol. The lab makes counter reuse and double-key compromise explicit and
keeps the PRF's anamorphic-indistinguishability role separate from DDH's protection of the
ordinary ElGamal message from outsiders. §23b remains `COVERED`: two sharply different
mechanisms deepen the coercive-adversary boundary but are not several independent treatments
of either construction. No gap closes. Catalogued total moves to 252.*

*Version 69 — adds eight cross-cutting topics, ids 40 to 47, and files 52 existing labs under
them. No lab is invented and no existing id moves, including §23b, because shared #topic= links
depend on them. The cut is deliberately a SECOND reading of labs most of which are already filed
elsewhere: §40 reads the signature schemes as schemes rather than as the assumptions under them,
§42 reads the curve as a group rather than as the discrete-log problem posed in it, §43 re-reads
four of §27’s labs as active faults and priced countermeasures while §27 keeps its
leakage-channel cut unchanged, and §44 joins §4’s cipher internals to §5’s authentication at
the point where deployed encryption actually sits. §41, §45, §46 and §47 are the four that add
genuinely unfiled ground: computing with shares without reassembling a key, the channel on top of
a key exchange, asynchronous and group messaging, and encrypting to a property instead of a key.
A ninth proposed topic, AI and content provenance, is NOT added: Token Tell is the only lab that
files under it, below the three-lab floor, so it is recorded as a gap rather than shipped as a
topic with one exhibit. No concept status changes and no gap closes. Catalogued total remains 252.*

*Version 70 — files Weak Curves under §8 and §42. It is the first lab here to execute a
REDUCTION of the elliptic-curve discrete log rather than a search: Smart's lift solves an
anomalous curve (trace one, so the group order equals the field characteristic) in the base
field, and the MOV reduction carries the problem into F_p^2 through a distortion map and the
reduced Tate pairing, where baby-step giant-step finishes it. That is why it sits under both
concepts and not only §42: §8 previously held Log Forge's generic exponent recovery and Clock
Arithmetic's group prerequisites, and a reduction is a third thing — the problem is moved to an
easier group rather than attacked where it stands. Each attack returns a candidate logarithm and
never a verdict; src/check/verify.ts decides whether l*P = R and neither imports the attack
modules nor is imported by them. No status change: §8 and §42 were both already `COVERED`, and
no gap closes, because neither was a gap. Two implemented algorithms are NOT credited on the
card — tools/catalog-vocab.js has no term for Smart's attack or the MOV reduction, so no anchor
can name either and the chip rule cannot judge the two chips that claim them; that gap is filed
rather than closed here, because a term for either would newly match five other labs. Catalogued
total moves to 253.*

*Version 71 — files Honey Encryption under §6. It is the contrast case the concept was
missing: every other lab there raises the COST of a guess, and this one removes the
attacker's ability to recognise a correct one, which is why it deliberately runs its KDF at
100 iterations. No status change; §6 was already `COVERED`. Catalogued total moves to 254.*

*Version 72 — files Tropical Exchange under §16. It is the first key exchange here whose PLATFORM is the claim: tropical (min-plus) algebra was proposed because the linear algebra that breaks similar schemes over ordinary rings has no obvious counterpart over a semiring with no subtraction. Both published attacks run at the designers' own parameters and each recovered key is checked entry by entry against the honest one. Its card reads UNKNOWN for implements, which is the honest state rather than a gap: the source review removed a false EC point arithmetic credit the scanner took from a tropical scalar multiplication, and this index's vocabulary cannot name min-plus matrix algebra at all. No status change; §16 was already `DEEP`. Catalogued total moves to 255.*

*Version 73 — files Subverted Cipher under §32. The concept collects the ways cryptography fails while every check passes, and this is the sharpest form of it: an AES-CTR encryptor that decrypts correctly and is indistinguishable from the real thing even to a tester holding the user's key, while handing that key to whoever holds the subversion key. The same paper's unique-ciphertext defence is built beside the two attacks, so the lesson is bounded rather than open-ended. No status change; §32 was already `COVERED`. Catalogued total moves to 256.*

*Version 74 — files LtHash under §3 and §10. Under §3 it is the first hash here that is HOMOMORPHIC — a digest you update by adding, so an element costs one vector rather than a rehash of the set — and the deployed 16-bit, 1,024-word instance is checked against Folly's own reference vector. Under §10 because its collision resistance reduces to ternary SIS, which is why the bit-cancelling recursion is a lattice exercise and not a birthday one; every collision it finds is re-hashed from scratch by a checker that never sees the attack. No status change; §3 was already `COVERED` and §10 already `DEEP`. Catalogued total moves to 257.*

*Version 75 — files Noisy Parity under §26 and §31. Under §26 for HB and HB+, symmetric tag authentication cheap enough for an RFID tag, with the exact binomial false-reject and false-accept rates printed beside frequencies observed over sessions actually run. Under §31 for the reason the lab exists: HB+ came with a security proof, and the man-in-the-middle recovers the whole key anyway, because the proof models an attacker who talks to tag and reader separately. A proof covers only the attacker it models, and that is a different claim from a proof being wrong. No status change; §26 and §31 were both already `COVERED`. Catalogued total moves to 258.*

*Version 76 — files the four labs carded on 2026-11-18. Lightweight Bench under §4, because
its subject is cipher STRUCTURE rather than any one cipher: SIMON, SPECK, GIFT, SKINNY and
PRINCE each chose a different meaning of "small" — a small circuit, a small program, or a
short delay — and the page shows where that choice is visible in the round function, with
PRINCE decrypting through its own encryption circuit. QUIC Packet under §45, which is the
secure-channel section and already holds TLS, SSH and Noise; QUIC's Initial keys are the
instructive case there, because they are derived from a published salt and a connection ID
that travels in the clear, so what the encryption buys is integrity and not secrecy, and
RFC 9001 §7 says so itself. Passport Key under §26, authenticating a *document* where the
others authenticate a person, a claim or a platform state — and its key comes off the printed
machine-readable zone, which is why one recorded session can be searched offline. Exposure
Notification under §24, for rolling identifiers that unlink a *sighting* from a device, and
for the two things the cryptography cannot prevent and the page therefore shows: a relayed
identifier that matches like a real encounter, and a reported key that links a day.
No status change; §4 and §24 were already `DEEP` and `COVERED`, §26 and §45 already `COVERED`.
Catalogued total moves to 262.*

*Version 77 — files the two labs built on 17 November and carded on 2026-11-18. Cold Boot
under §27, which that section's own note says to refuse unless a new leakage **mechanism**
arrives: this one is data retention rather than execution, the only channel here observed
after the machine has stopped rather than while it computes, and the only one needing no
plaintext, no ciphertext and no oracle — the AES-128 key schedule's expansion of 16 bytes
into 176 is what makes a damaged image still determine the key. Pseudorandom Code under §11,
where every other lab uses a code to carry a secret and this one asks a code to be
indistinguishable from noise, then publishes the 2025 weak-key distinguisher that takes the
property away using the public key alone, while the page's own randomness tests still pass.
Filed under §11 rather than §2 because the construction is a code and the break is a coding
result; the pseudorandomness is the claim being made about it, not the subject taught. No
status change; §27 was already `DEEP` and §11 already `COVERED`. Catalogued total moves to
264.*

*Version 78 — files Boolean Function Bench under cipher structure, Consensus Arena under blockchain mechanics, Verifiable Ballot under zero knowledge, PUF Gate under authentication, and Enclave Breach under access-pattern privacy. Catalogued total moves to 269.*

*Version 79 — records Attribute Gate's three ABE extension lessons under §9 and §47 without adding a card or changing a concept status. FAME's key-policy scheme runs from the ciphertext-policy setup, Sahai–Waters Fuzzy IBE and GPSW access trees run in a Type-3 placement with no proof claimed for it, and a modeled ABAC decision function is measured against real decryptions and the ETSI TS 103 532 clauses. Files Predicate Gate (inner-product predicate encryption over BLS12-381) under §9 and §47, and Circuit Gate (BGG+14 key-policy ABE for circuits from LWE, toy parameters) under §10 and §47, both as built, uncatalogued: both labs pass their own gates and wait only on GitHub Pages being enabled before a hub session cards them and clears the markers. §9 and §10 stay `DEEP` and §47 stays `COVERED`. Catalogued total remains 269.*

*Version 80 — cards Predicate Gate and Circuit Gate, both live on GitHub Pages as of 2026-12-17, and clears the `(built, uncatalogued)` markers Version 79 filed them under. Predicate Gate (Wee 2017 inner-product predicate encryption over BLS12-381, deployed at `98ccf3192ade`) stays under §9 and §47; Circuit Gate (BGG+14 key-policy ABE for circuits from LWE at toy parameters, deployed at `84278d3670bd`) stays under §10 and §47. No citation is added or moved, so the four citations Version 79 counted are the same four now, read as cards rather than backlog. §9 and §10 stay `DEEP` and §47 stays `COVERED`. Catalogued total moves to 271.*

*Version 81 — cards three labs live on GitHub Pages as of 2026-12-28: Random Planes under §2 (RANDU's 15 sheets, Java state recovery and Web Crypto from one camera, deployed at `339f9fabdd2a`), Structured vs Unstructured Lattices under §10 (the extra symmetry of a structured lattice in 3D, toy arithmetic only, deployed at `ac11cc64bfcd`) and Quantum Link under §34 (BB84 through Cascade and a finite-key bound to a delivered message, deployed at `ef201a3e378e`). No concept changes status: §2 and §10 stay `DEEP` and §34 stays `COVERED`. Catalogued total moves to 274.*

*Version 82 — cards Structure Lens under §10, live on GitHub Pages since 2026-12-18 and missed until 2026-12-28 (four lattice families from one seed, the NTRU key's rotations and norm, and the Albrecht–Bai–Ducas subfield attack run on a toy overstretched key, deployed at `cb5c1adb5e55`). §10 stays `DEEP`. Catalogued total moves to 275.*

*Version 83 — cards three Beginner labs built and deployed on 2026-12-28: Who Can Read This under §46 (one message locked for nobody, for the company and for the reader, pinned at `af28e8a9a1a8`), How Strong Is a Password under §2 (two real searches and a dice passphrase, pinned at `6798f23c9af4`) and Your Authenticator App under §26 (RFC 6238 codes, three failed cheats and a fake page, pinned at `79a2c027a0ff`). No concept changes status: §2 stays `DEEP`, §26 and §46 stay `COVERED`. Catalogued total moves to 278.*

*Version 84 — cards Inside SHA-3 under §3, live on GitHub Pages since 2026-12-29 (the 1,600-bit SHA-3 state as a 3D block, one flipped bit followed through theta, rho, pi, chi and iota, and each step switched off in turn, pinned at `156f68a35f25`). §3 stays `COVERED`. Catalogued total moves to 279.*

*Version 85 — cards twenty-three labs live on GitHub Pages as of 2027-01-01, each pinned at its main commit: Wiretap Channel under §1 (Shannon, Wyner and Maurer secrecy with exact posteriors), Poseidon Forge under §3 (MiMC and Poseidon against SHA-256, with reduced-round algebraic key recovery), MDS Matrix Forge under §4 (branch numbers and every square submatrix over GF(2^8)), Storage Audit under §5 (Shacham–Waters private proofs of retrievability), Code & Design Atlas under §11 (Hamming and Reed–Solomon codes, Shamir as a code), Key Evolve and Key Predistribution Grid under §16 (forward-secure keys; Eschenauer–Gligor and Blom predistribution), Byzantine Broadcast under §19 (oral and signed messages, Bracha broadcast), Secure Aggregation and GMW Gate under §20 (masked sums with dropout recovery; GMW with OT and Beaver triples), Privacy Lens under §23 (private proximity testing), Secure Software Updates and Timestamp Chain under §25 (TUF against a malicious mirror; linked logs, RFC 3161 and RFC 4998 renewal), OIDC Login, RFID Tag Break and 5G AKA under §26 (OAuth 2.0 and OpenID Connect checks; SASI desynchronization; 5G AKA linking), Logic Lock under §30 (the oracle-guided SAT attack on locked circuits), KDM Gate under §31 (key-dependent-message security beside IND-CPA), Advantage Lens under §34 (the Holevo–Helstrom bound), Vault Recovery and Key Hierarchy under §39 (recovery routes for an encrypted vault; hierarchical key assignment and collusion) and Fair Exchange and Proxy Sign under §40 (fair exchange of signatures; proxy and sanitizable signatures). No concept changes status. Catalogued total moves to 302.*

**Purpose.** Crypto Lab is not trying to enumerate every cryptographic artifact — the
artifact space is effectively unbounded (hundreds of standardized primitives, plus every
named attack and variant). It is trying to cover the *concept* space: the finite set of
genuinely distinct ideas the field is built from.

This file maps the catalog onto those concepts, so "what's left?" is a lookup rather than
an audit. A gap is a concept with **no demo**, or a concept whose demos **leave an arc
unfinished**. Everything else is done.

**Scope.** Crypto Lab covers mathematically grounded security *and privacy* mechanisms,
including concepts adjacent to — but not strictly classified as — cryptographic primitives.
This is a description of what the catalog already is, not an exception being carved out:
it already carries migration planners, threat models, PKI operations, passkeys, and wallet
mechanics, none of which are primitives. The test for inclusion is whether a mechanism has
a checkable mathematical guarantee a learner can break, not whether it appears in a
primitives textbook.

**How to use.** When a candidate demo appears (an ePrint paper, an article, an idea), find
its concept below. If the concept is `COVERED` or `DEEP`, the candidate is a variant —
build it only if you want depth there, not because the suite needs it. If it's `GAP` or
`PARTIAL`, it earns its place.

**Status legend**

| | Meaning |
|---|---|
| `COVERED` | Concept taught; arc complete. Leave alone. |
| `DEEP` | Covered several times over. Adding more dilutes. |
| `PARTIAL` | Taught, but an arc is unfinished or a piece is missing. |
| `GAP` | No demo teaches this concept. |

Catalog basis: the cards in `index.html`. The total at the end of this file is checked against them
by `concept-sync`, so it cannot drift silently.

**Checked, not trusted.** Run `node tools/concept-sync.js check`. It verifies this file
against the catalog in both directions: every demo cited below resolves to a real card, and
every card is claimed by some concept. A demo that ships without being filed here fails the
check — which is the only thing keeping the gap list below honest as the catalog grows.

---

## On the taxonomy (read before trusting the gaps)

The 48 concepts below are a **judgment call, not a fact**, and every gap conclusion
downstream inherits that judgment. A different reader could reasonably split §23
(obliviousness) into three concepts, merge §30 and §31, or argue §32 ("the limits of
cryptography") isn't a concept at all. Concept boundaries in cryptography are pedagogical
conveniences; no canonical list exists.

This map is useful because it is **checkable**, not because it is correct. If your instinct
disagrees with a boundary, move it — the gap list will shift accordingly, and that is the
system working rather than failing.

The same caution applies to the finish line. "Concept-complete" is an editorial claim about
this taxonomy, not a mathematical property of cryptography.

---

## I. Foundations

**1. Perfect secrecy and its limits — `COVERED`**
OTP Vault · Wiretap Channel. Information-theoretic security plus the two-time-pad break that shows what the
guarantee actually costs.

**2. Randomness, entropy, and generator failure — `DEEP`**
DRBG Arena · Corrupted Oracle · Entropy Collapse · Quantum Entropy · VRF Gate · Noise to Numbers · Pulse Chain · Good Randomness · Next Number · Residue Gate · Random Planes · How Strong Is a Password. Correct
case, backdoored case, seed-provenance case, physical extraction, and output anyone can
verify was not ground out to order.

How Strong Is a Password is the first-visit version of entropy, without the word. A recipe is a
list of choices, its strength is the choices multiplied together, and the page proves the point by
really searching a 10,000-PIN recipe and a 100,000-password one before rolling words from a list too
long to search. It counts guesses and stores nothing, so §6 still owns making each guess slow.

Good Randomness is where this concept starts for someone who has not yet accepted its premise.
It puts two 32-byte keys side by side — one from the browser's own generator, one from a
hand-rolled ChaCha20 stream started at a four-digit PIN — and shows them passing the same
look-random checks, because that is the whole difficulty: the failure is invisible in exactly
the place people look for it. It then rebuilds the second key by trying ten thousand seeds,
which is counting rather than cryptanalysis, while every check on the page still reports
success. The cipher is hand-rolled rather than imported so a reader can open the file and see
that nothing is pretending.

Residue Gate adds the number-theoretic generator route: it advances an actual
Blum–Blum–Shub state, uses the resulting blocks in Blum–Goldwasser encryption, and
rewinds from the transmitted final state with the factors. Fresh-distribution,
state-disclosure, seed-reuse, malleability, probable-prime and toy-cycle boundaries
remain visible rather than being inferred from output that merely looks random.

Random Planes makes the same point by eye. Triples of RANDU output look like a uniform cloud
until the reader turns it and 15 flat sheets appear, and two outputs then give the third. Java's
generator shows no sheets at that scale and still gives up its state, so a clean picture is shown
to prove nothing. It opens the arc Next Number takes further by algebra.

**3. One-way functions and hashing — `COVERED`**
Babel Hash · Hash Zoo · World Hashes · Collision Vault · Hash Hunt · LtHash · Inside SHA-3 · Poseidon Forge. Construction, comparison,
sovereignty context, and real published collisions.

Inside SHA-3 opens one hash instead of comparing several. It draws SHA3-256's 1,600-bit state as a
5 × 5 × 64 block and follows one flipped message bit through the five steps of a round. The reader
then switches rho off, judges the block from the front, and turns it to find the change stuck in 5 of
64 slices. With chi off about half the bits still change, but the same ones for every message, so the
page shows that spreading a change is needed and is not enough. KMAC Gate steps the same permutation
as numbers on the way to keyed use.

**4. Confusion, diffusion, and cipher structure — `DEEP`**
Iron Serpent · World Ciphers · AES Anatomy · AES Modes · ChaCha20 Stream · Ascon · Format Ward ·
Feistel Forge · Sector Vault · Sleeve Check · Export Grade · Air Stream · WEP Crack · LFSR Forge · DVD Scramble · Lightweight Bench · Boolean Function Bench · MDS Matrix Forge.
SPN, ARX, sponge, stream, lightweight, and Feistel.

Export Grade adds key loading as cipher structure. Real TEA1 passes its known-answer tests
while the ten-byte input is compressed into the 32-bit register the generator actually sees,
and a worker recovers that register against the same core. It belongs here rather than under
§30 because the design of the pre-generator reduction is the mechanism; exhaustive search is
the consequence the lab uses to measure it. Two later exhibits extend that consequence
without changing the placement: one extrapolates the learner's own measured search rate
across larger keyspaces, and one plots thirteen published full-round AES key-recovery
results against their brute-force lines from a sourced table. Neither executes a
cryptanalytic technique, so neither earns a §30 listing — §30 is for labs that run one. The
reduced-round margin view stays with Iron Serpent and quantum search with Grover; Export
Grade links to both rather than restating either.

Feistel Forge makes the *construction* the subject rather than a cipher that happens to use
one. Camellia and SM4 sit on World Ciphers as national ciphers and Blowfish on Bcrypt Forge
as a password KDF, and Format Ward reaches Feistel through SP 800-38G — so Feistel ciphers
appeared in three places while nobody stepped a round or showed the property that makes the
structure work: the round function is evaluated forwards in both directions, so it need not
be invertible, and DES's is not.

Sector Vault covers the tweakable-mode axis none of the others reach — XTS-AES, the XEX
sandwich over GF(2^128), and ciphertext stealing.

Sleeve Check is the only demo here that asks where a cipher's structure **came from**. The other
nine teach what a construction does — how an SPN diffuses, how a Feistel round function need not
be invertible, what a tweak buys. Sleeve Check takes the confusion layer as published — π, the
256-byte table GOST released as a bare list for both Kuznyechik and Streebog with no account of
its origin — and rebuilds all 256 bytes from four small constants and field arithmetic (Perrin's
TKlog, ToSC 2019), in a module that never reads the published table. "Nothing up my sleeve" stops
being a slogan and becomes a measurement. Each group of 15 nonzero inputs fills 15 of the 16
points in an affine coset. For π, completing groups 1–16 gives parallel cosets of the same
subfield. The exceptional group and π(0) supply the missing points. AES uses a different
direction for each of its 17 groups. Both permutations cover all 256 outputs exactly once
when the image of zero is included. The lab also ships
the cipher it is arguing about, gated on the RFC 7801 §5 vectors before any other exhibit unlocks.

It is filed here rather than under §30 or §2 deliberately. It is not cryptanalysis — no key is
recovered and no distinguisher is built, and the lab says so in its own copy and attributes the
no-attack finding to Perrin. The neighbour it belongs beside is Corrupted Oracle in §2: an
unexplained constant that turned out to be exploitable, against an unexplained constant that turns
out to be structured. Perrin reports no attack from that structure. Provenance is checkable in both
cases; the verdict is not the same, and that is the point.

**5. Message authentication — `COVERED`**
MAC Race · Poly1305 MAC · AEGIS Gate · Nonce Guard · Stream Ward · WEP Crack · KMAC Gate · MGM Mode · TESLA Broadcast · Storage Audit. Polynomial MACs, AEAD, and
misuse-resistant AEAD. Stream Ward extends the arc past the single message: chained streaming
AEAD, where each segment's tag covers a rolling chain state plus its sequence number, so
reordering or truncating intact valid frames is caught. One-shot AEAD authenticates *content*;
this authenticates *order and completeness*.

MAC Race now makes the sequential-versus-parallelizable block-cipher-MAC distinction
executable. Its PMAC route computes the 2002 construction's offsets, independent non-final
AES lanes and final-block rule, while the adjacent CMAC route supplies the dependency-chain
control. The displayed work and span are exact for those algorithms and the selected lane
budget; they are not a JavaScript timing benchmark or a post-quantum claim under superposition
oracle access.

**6. Key derivation and password hashing — `COVERED`**
KDF Chain · KDF Arena · Bcrypt Forge · Phantom Vault · Drift Key · Honey Encryption.

The first five price a guess. Honey Encryption is the other half of the same problem and the
only lab here that does not: it makes a correct guess UNRECOGNISABLE rather than expensive,
by encoding the plaintext so every wrong password decrypts to a fresh plausible sample from
the message distribution. It runs PBKDF2 at a deliberate 100 iterations so the KDF is visibly
not what is doing the work, which is what makes it the contrast case for §6 rather than
another entry in it — and it carries the limits that buys: no integrity, nothing survives one
known plaintext, and no way to tell the user they mistyped.

**44. Authenticated encryption (AEAD & modes) — `COVERED`**
AES Modes · AEGIS Gate · Ascon · MGM Mode · Poly1305 MAC · Nonce Guard · Padding Oracle · Protocol Compose.

Confidentiality and integrity in one object, and the modes that get there. §4 is the block
cipher's internals and §5 is authentication on its own; this is the join, which is where most
deployed encryption actually lives and where most of its accidents happen. AES Modes walks
the classical modes and what each leaks. AEGIS Gate, Ascon and MGM Mode are three AEAD
designs from three standards bodies, and Poly1305 MAC is the one-time authenticator two of
them lean on.

The other three are here because the mode is where composition fails. Nonce Guard is what a
repeated nonce costs an AEAD, which is the misuse the construction is least forgiving of.
Padding Oracle is the CBC decryption oracle. Protocol Compose sets MAC-then-Encrypt against
Encrypt-then-MAC and walks the failures that drove TLS 1.3 -- it stays filed under §29, since
the lesson is about composition rather than about any one mode.


---

## II. Hardness assumptions (the trapdoor families)

**7. Factoring — `COVERED`**
Educational RSA · RSA Forge · Iron Letter · Factor Forge · Locks and Keys · RSA Small Roots · Prime Witness · Residue Gate · Clock Arithmetic. Trapdoor, padding
(OAEP/PSS), and RSA-OAEP measured against an elliptic-curve alternative.

Locks and Keys is the way in to this concept for someone who has not met a key pair. It files
here because its primitives are RSAES-OAEP and RSASSA-PSS on one real 2048-bit pair, and it
keeps the trapdoor off the screen entirely: no modulus, no exponent, no `mod`. What it adds to
the concept is the thing the other demos here assume you already accept — that the two halves
are not interchangeable, and that the SAME pair run the other way round is what a signature
is. It carries two negative claims in the page rather than leaving them to be inferred: a
decryption that succeeds says nothing about who encrypted, and a signature that verifies ties
a note to a key rather than to a person. Correctness rests on 12 pinned Project Wycheproof
cases, four of which must be refused.

Factor Forge is the first demo here to attack the assumption instead of the scheme. Seven
real algorithms over a BigInt `N` — trial division, Fermat, Pollard rho (Brent), Pollard
p−1, Williams p+1, Lenstra ECM and the quadratic sieve — each keyed to the key-generation
rule that closes it, with a verifier that imports no algorithm module and multiplies every
claimed factor back before a result is shown. That turns RSA keygen from a list of
requirements into a list of doors, and it makes the useful fact visible: ECM's cost tracks
the *smallest factor*, not the size of `N`.

Its lead is a negative claim rather than a break, and the distinction it draws is the part
worth keeping. Obeying every rule removes the methods that need an accidental structural
weakness — a small factor, a narrow `|p − q|`, a smooth `p ± 1` — and the modulus still falls
to rho and ECM at teaching sizes, because only size defeats those. The sieves are the
exception that sets up §33: the quadratic sieve needs no accidental weakness either, which is
why the only rule that touches it is "make `N` bigger". Shor shares that and nothing else —
the multiplicative order of `a` mod `N` is a property *every* modulus has, so there is nothing
to generate your way out of, and unlike the sieves the cost stays polynomial. The page
cross-links Shor rather than simulating it, and the number field sieve appears only as the
`L_N[1/3, 1.923]` cost formula, labelled as a formula.

Prime Witness separates primality evidence from primality proofs: it runs Miller–Rabin square chains, exhaustive liar counts and measured generation. Residue Gate adds the quadratic-residuosity branch of this family through Goldwasser–Micali encryption and Rabin square roots. Its public attacker turns a precisely defined root-oracle reply into independently verified factors; knowing a Jacobi symbol alone does not reveal the private residue class.

**8. Discrete logarithm — `COVERED`**
Curve Lens · Point Arithmetic · ElGamal Plain · DH MITM · Curve448 · Ed25519 Forge ·
Function Key · Log Forge · Clock Arithmetic · Weak Curves.

Function Key is the one that uses the discrete log as a **cost** rather than as a hardness
assumption. ABDP15's DDH-based inner-product functional encryption decrypts to `g^⟨x,y⟩`, so
recovering the answer means solving a discrete log — tractable only because the answer is
small, and the lab charges what "small" costs in group operations with a symmetric baby-step
giant-step and plots it against `√W`. It files here by assumption family rather than by
application, following the precedent that attribute-based encryption files under §9 for its
pairing rather than under an access-control heading of its own.

That placement is the least invasive available and not obviously the right one. "A key that
releases a FUNCTION of the plaintext" is arguably its own concept, distinct from §9's access
control — whether you may decrypt — and from §22's homomorphic computation — computing without
decrypting. This file has no entry for it. Recorded as an open taxonomy question rather than
answered in passing: if a new concept is opened, §8 and §22 should both cross-reference it, and
§8 stays `COVERED` either way. Read Function Key against Attribute Gate (§9) rather than beside
it — ABE controls *whether* the plaintext is released and resists collusion; IPFE controls
*which function* is released, and its keys combine linearly exactly as authorized, which is why
`n` independent ones reconstruct the plaintext and, with no ciphertext at all, the master
secret.

**9. Pairings / bilinear maps — `DEEP`**
Pairing Gate · IBE Gate · Credential Veil · Rekey Relay · Attribute Gate · SM9 Forge · Signature Gate ·
Predicate Gate.

Rekey Relay and Attribute Gate are a **declared pair** — same curve, same section, both with
an escrow subplot — and they are kept distinct by which question each leads on. Attribute
Gate leads on four distinct ABE boundaries. Its FAME CP-ABE route splices two real keys and
exposes the term that refuses to cancel. Its FABESA route uses Figure 5's CP-ABE equations with
§3.3's partially hidden CP-A2BE payload: attribute values are hidden while names, structure,
dimensions and lengths remain public, and the interface derives a bounded candidate count from
the selected policy and key. This one-value-per-name profile does not implement §3.4's multi-use
extension, and its tag-recognition wrapper does not inherit the paper's theorem. Its RW15 route
then gives Hospital and Board independent authority secrets, succeeds only when selected
components share one canonical GID, exercises the strongest raw cross-GID pool and shows what
one compromised issuer can mint without collapsing the other namespace. Finally, a separately
labeled application adaptation around FAME reissues complete business-plus-epoch keys, retains
old-key/old-header access, checks rollback against trusted current state and performs
owner-assisted DEK rewrap. That adaptation is not RW15 revocation, revocable ABE, public update
or a combined theorem. Rekey Relay leads on
**delegation**: BBS98 against AFGH, where the older scheme's re-encryption key is `b·a⁻¹`, so
the relay and the delegatee together recover the delegator's private key in one modular
division. Read either as the other's mirror and the point of both is lost.

Attribute Gate's three later lessons widen its pairing coverage without moving the section's
status. FAME's own key-policy scheme runs from the same setup as the ciphertext-policy routes,
so one authority issues both kinds of key, and the same splice that passes the policy check
fails the tag on the key-policy side too. The origins lesson then runs Sahai–Waters Fuzzy IBE
and the GPSW access trees in a Type-3 placement (`T_i`, `E_i` in G1, `D_x` in G2), the
placement FAME's authors benchmarked and ETSI TS 103 532 standardises; the papers' proofs are in
symmetric groups and the lab claims none for this one. Predicate Gate is the section's first inner-product predicate encryption: Wee's 2017 scheme over
BLS12-381, where the ciphertext's attribute vector stays hidden and a key opens it only when the
inner product is zero.

SM9 Forge is the pair's counterpart one level down, on how the private key is MADE. Where
Boneh-Franklin hashes an identity to a curve point and multiplies it by the master secret —
the construction IBE Gate builds — SM9 hashes the identity to a scalar, adds the master
secret and inverts, so the identity enters in the exponent. The lab runs the whole family
over BN256 and the R-ate pairing against the worked examples in the standard's own annexes.
The inversion has a consequence it makes visible: the identity hash cancels from the
verification equation when both sides use the same one, so a KGC and a verifier that agree
on a non-standard hash interoperate perfectly — a passing check establishes that the two
sides agreed, not that either conformed. SM9's real verifier still refuses a key extracted
under a different hash, at HASH-MISMATCH; identity is checked, agreement is simply not
conformance.

IBE Gate now carries that identity-based family one level upward: its separate Type-3 HIBE
exercise derives a department key from a root key and a user key from that department without
giving either delegate the master secret. A fresh PKG key and the delegated descendant key open
the target ciphertext, while a same-depth sibling runs the real pairing algebra and reaches a
different target-group secret. This is bounded depth-three teaching code with a fixed-size
KEM/DEM adaptation, not a claim of the source paper's full proof; hierarchy limits a compromised
delegate to its prefix but does not remove the root PKG's escrow over every branch.

Its next exhibit places that escrow boundary beside ordinary PKI and certificateless ownership.
The PKI route verifies a real P-256 CA signature before RSA-OAEP encryption, the IBE route lets
the KGC freshly extract the target key, and the bounded Huang–Wong-style route wraps BasicIdent
inside RSA-OAEP and an HMAC-SHA-256 tag. A Type-I actor receives a replacement secret but no
target partial key; a Type-II actor receives the target partial key but no user secret or
replacement capability. Each alone rejects and their deliberately combined capabilities
decrypt, while key displacement and tag mutation remain separate controls. This executes the
ownership split, not the cited theorem: BasicIdent misses its IND-ID-CCA2 premise, the actors are
one-shot rather than adaptive oracle games, JavaScript is not constant-time, and an authenticated
directory remains outside the construction.

**10. Lattices (LWE / SIS / NTRU) — `DEEP`**
Kyber Vault · Frodo Vault · Scloud+ Vault · NTRU Classic · GGH Trapdoor · Dilithium Seal ·
Dilithium Reject · Falcon Seal · HAWK · LLL Break · LWE Hints · Quantum Vault KpqC ·
Lattice Gentle · Lattice Builder · KpqC Pair · RSA Small Roots · Lattice IBE · LtHash ·
Circuit Gate · Structured vs Unstructured Lattices · Structure Lens.
Lattice Gentle is the entry point by hand — SVP/CVP and LLL worked through before any named
scheme appears — and Lattice Builder is the entry point by eye, two dials straightening a
scrambled field until the shortest vector is readable.

Lattice IBE adds identity-derived trapdoor extraction without moving the concept boundary.
The learner sees exact identity bytes become a public syndrome, a short preimage sampled
with a verified q-ary-kernel basis, and that preimage used in dual-LWE bit decryption. The
same page's public bounded search recovers a working preimage at the deliberately tiny
profile, and its parameter panel reports which GPV prerequisites fail. Pairing-based IBE
Gate and Attribute Gate remain interface comparisons only; this lab does not turn FAME
into lattice ABE or implement the Agrawal–Boneh–Boyen standard-model HIBE machinery.

Lattice Builder earns a second citation beside Kyber Vault rather than duplicating it, on the
strength of one exercise: it is the only demo in this section staged to show the assumption
**holding**. On a hand-sized Module-LWE instance (n=4, k=2, q=29, 6,561 possible keys) the
learner guesses `s` and watches `t − A·s`; getting seven of eight coefficients right leaves a
residual no smaller than getting none right — 13.4 against 13.0, against 1.0 for the true key.
There is no gradient to descend, which is *why* exhaustive search is the only method and why
the difficulty scales as it does. Every other lattice demo here either builds a scheme or
breaks one; this one makes the absence of a shortcut something you can fail to find. Its
ML-KEM is real rather than an analogy — FIPS 203 from scratch including its own Keccak,
because Web Crypto has no SHAKE, checked against all 54 NIST ACVP vectors across
ML-KEM-512/768/1024 — and the page is explicit that the board is SVP while ML-KEM rests on
Module-LWE, cousins rather than the same problem.

Read Lattice Builder's expert mode and GGH Trapdoor together: both stage one lattice under two
descriptions and run Babai rounding through each (400/400 under the short basis against
134/400 under the long one, in Lattice Builder's measurement). Lattice Builder stops at the
observation; GGH Trapdoor is that observation built into a cryptosystem, and then broken.

GGH Trapdoor is the only lattice scheme in the catalog that is dead, and it is filed here for
what its death teaches rather than as another construction. It makes the trapdoor itself the
subject: two bases for the *identical* lattice — proved identical in exact integer arithmetic,
not asserted — where Babai round-off decrypts under the short one and fails under the long
one, so "trapdoor" resolves to a measurable property, orthogonality defect, instead of a
metaphor. Micciancio's HNF public key (CaLC 2001) sits alongside it, with the honest measured
saving of 1.1–1.3× rather than the asymptotic factor of `n`.

The two breaks are why it belongs beside Falcon Seal and Kyber Vault rather than only beside
NTRU Classic. Neither solves a hard lattice problem: Nguyen's mod-2σ reduction (CRYPTO 1999)
works because every error coordinate is `±σ` and so congruent mod `2σ`, and the Nguyen–Regev
fourth-moment descent (EUROCRYPT 2006) works because a deterministic round-off signature is a
uniform sample from the secret basis's parallelepiped — it took NTRUSign with it. Both attack
the *shape of the scheme's own randomness*, which is the reason Falcon samples a discrete
Gaussian instead of rounding and the reason ML-KEM's centered binomial admits no analogue of
the mod-2σ observation. The lab leads with a caveat rather than burying it: at its own
dimensions (n = 8–60) plain LLL on the public basis already recovers a basis as good as the
private one, so nothing on the page is evidence that GGH was hard at these sizes — it was
proposed at n = 200–400 for exactly that reason. That makes it a companion to LLL Break and
Lattice Gentle, not a competitor to them.

LLL Break adds the historical knapsack counterexample to that same lesson. It generates a
real toy Merkle–Hellman key, encrypts and decrypts with the superincreasing trapdoor, then
runs the original Lagarias–Odlyzko Algorithm SV lattice against only the public weights and
ciphertext. Exact public-sum and unimodular-transform checks prevent a short row from becoming
a claimed plaintext by inspection alone. The route recovers message bits rather than the
original or an equivalent trapdoor, and its reproducible bounded failures are a warning about
the teaching attack's reach, not evidence that the broken construction is secure or that a
toy density sweep locates a theorem threshold.

Structured vs Unstructured Lattices isolates one word the other labs use in passing. Two
three-dimensional lattices of equal density turn 120° about the same axis: every one of the 125
points of the structured one lands on a lattice point, and 5 of 125 of the other's do. The same
symmetry then appears as the repeated coefficients of a polynomial's matrix. It runs no KEM and
says nothing about whether the structure can be attacked.

Structure Lens answers that last question for one case. It builds LWE, Ring-LWE, Module-LWE and
NTRU matrices from one seed and counts the independent entries, 256 against 16, 32 and 16. Then it
runs the Albrecht–Bai–Ducas subfield attack on a toy NTRU key of degree 128: the public key is
normed down, exact integer LLL reduces the smaller lattice, and the lifted result decrypts a
message. The same attack fails at a smaller modulus, and the page places the deployed parameters
below the threshold instead of implying that they are at risk.

*Optional depth, not a gap:* the NTT appears **inside** Lattice Fault, KyberSlash, and
Ciphertext Mirror but never as the transform itself. It is an enabling computational
technique — comparable to fast modular arithmetic or projective curve coordinates — not a
security concept. An "under the hood" NTT demo would be a fine addition; concept
completeness does not depend on it.

**11. Codes / syndrome decoding — `COVERED`**
McEliece Gate · BIKE Vault · HQC Vault · Syndrome Drain · Syndrome Hints · TC26 Pair ·
Rank Metric · Pseudorandom Code · Code & Design Atlas.

Pseudorandom Code is the one lab here that does not use a code to protect a message. Every
other lab in this concept treats the code as error correction in service of a KEM — a
syndrome hides a secret, and decoding recovers it. This one asks a code to be
*indistinguishable from noise*: Christ and Gunn's zero-bit construction is built so its
codewords pass randomness tests, which is what makes a pseudorandom code usable for
undetectable watermarking, and the sparse parity checks are real rather than modelled. It
also carries its own refutation, which is why it sits here rather than only under §2. The
2025 weak-key distinguisher needs no secret: the public key alone separates codewords from
random for a weak key, so the property the construction exists to provide fails while every
statistical test the page runs still passes. A randomness test that passes is evidence about
the test, not about the distribution.

Rank Metric adds the code family the Hamming-metric labs deliberately do not teach. The same
GF(16)^4 vector is expanded into a binary matrix so rank weight and Hamming weight can differ
in front of the learner; a fixed [4,2,3] Gabidulin code then exhausts all 256 messages, measures
minimum rank distance three and meets the rank-metric Singleton bound. Its exhaustive
radius-one decoder corrects every promised error and its complete rank-two census separates
refusal from miscorrection beyond the guarantee. GPT, Faure–Loidreau and RQC remain sourced
construction context rather than implementations, and Classic McEliece and HQC remain
Hamming-metric comparisons. The tiny field, exhaustive decoder and MRD census establish no
encryption, KEM, production parameter, efficient decoder or security reduction.

**12. Multivariate / MQ — `COVERED`**
Multivariate UOV · MAYO Seal. UOV plus its designated successor: MAYO Seal runs real keygen,
signing, and verification over GF(16) and shows the whipping step that makes an oil space too
small to invert become solvable once k copies of the map are combined. Closed the `PARTIAL`
in v4.

**13. Isogenies — `COVERED`**
Isogeny Gate (schemes + the Castryck-Decru break) · Isogeny Atlas (the graph + open
problems).

**14. Hash-based security (no trapdoor) — `COVERED`**
SPHINCS+ Ledger · LMS/XMSS · LMS Ledger · Jevil.

**15. Delay, sequential work, and release conditions — `COVERED`**
VDF · Time-Lock Puzzle · Beacon Lock · Adaptor Gate. VDF and Time-Lock Puzzle are
*self-opening* delay: someone grinds sequential work until the secret falls out. Beacon
Lock supplies the third release model — nobody grinds; everyone waits for a public
randomness beacon to publish a signature on a future round, and that signature is what
opens the ciphertext. It is Boneh-Franklin IBE where the identity is the round number,
byte-compatible with drand's tlock, and it makes both non-mathematical assumptions
explicit: the beacon must stay live, and a threshold of operators must not sign early in
private.

Adaptor Gate is the fourth: nobody grinds and nobody waits — the release happens when a
counterparty claims funds, and the claim itself publishes the secret.

**Terminology precision (do not blur these):**

| Model | Who does the work | Assumption |
|---|---|---|
| Time-lock puzzle (RSW) | Recipient computes sequentially | Sequential squaring is not parallelizable |
| VDF | Prover computes, anyone verifies fast | Same, plus a succinct proof |
| Beacon timelock (drand-style) | Nobody — wait for the beacon | Threshold beacon operators are honest/live |
| Witness encryption | Anyone holding an NP witness | General, largely theoretical |
| Adaptor signature | Nobody — a counterparty claiming funds publishes it | Signature unforgeability; any deadline is a separate timelock |

Drand-style timelock is **identity-based encryption where the identity is a future round
number**, and the beacon's threshold BLS signature on that round extracts the decryption
key. That makes it an application of a primitive already in the catalog — it should
cross-link `ibe-gate` and `pairing-gate` rather than rebuild them. Witness encryption is a
*different and far more general* primitive with different assumptions and no practical
deployment; it should be named as a contrast, never as a synonym.

A demo here must show the failure modes the other two models don't have: what happens when
the beacon **stalls**, when operators **collude**, and how a threshold changes the trust
story. Icy DVRF (§19) already teaches that threshold-beacon half — over ristretto255 rather
than the pairing-based threshold BLS drand actually uses, so treat it as a conceptual
neighbour to cross-link, not a component to import.

**42. Elliptic curves — `COVERED`**
Curve Lens · Point Arithmetic · Curve448 · Twist Trap · Weak Curves · Ed25519 Forge · Pairing Gate.

The group, rather than the problem posed in it. §8 asks what makes a discrete logarithm
hard; this asks what the curve actually is -- the chord-and-tangent law, the field it is
defined over, the cofactor, and which points are on the curve you think you are using.
Point Arithmetic is the group law by hand. Curve Lens compares named curves and recomputes
the RFC 5639 seeds. Curve448 is the high-security end of the same family.

Twist Trap is the reason the topic is not only arithmetic: a point that satisfies a different
curve equation is still a point, and a protocol that skips validation will happily do group
operations in the wrong group. Ed25519 Forge and Pairing Gate appear here as the curve
constructions that two later families are built on, and remain filed under §40 and §9 for
what they do with them.


---

## III. Protocol ideas

**16. Key exchange and forward secrecy — `DEEP`**
Key Exchange · Curve Lens · DH MITM · X3DH Wire · Ratchet Wire · Noise Pipe · IPsec / IKE · MLS Group ·
SSH Handshake · TLS Handshake · Hybrid Wire · PQ TLS Handshake · Downgrade Wire · HPKE
Envelope · PQXDH Wire · Agreeing in Public · Twist Trap · AKE Ladder · Tropical Exchange · Key Evolve · Key Predistribution Grid. The classical → KEM → hybrid arc is complete.

Agreeing in Public is the entry point to that arc. It opens on a paint-mixing picture, then runs
one real X25519 exchange and compares the two independently computed secrets byte for byte, with
RFC 7748's published vectors checked in the browser before anything is pressed. Two things make
it more than a gentler DH MITM. It states in the mixing panel what the picture does NOT show —
averaging is reversible, so a watcher can recover the private colours, and a test asserts she
can, which is the reason the real exchange is not optional. And its closing panel is an exhibit
rather than a disclaimer: a stranger answers in Bob's place, every check still passes, and that
is what key agreement without authentication actually buys.

PQXDH Wire extends that arc past confidentiality. Every other hybrid here treats "hybrid" as a
property of the whole handshake; PQXDH is hybrid in one half only, and the lab is built around the
asymmetry. One ML-KEM-1024 secret added to the `F ‖ DH1‖DH2‖DH3‖DH4 ‖ SS` transcript is what
survives a modelled curve break, while the Ed25519 prekey signature that authenticates the bundle
and the classical ratchet that follows are untouched — so an adversary who cannot read the first
message can still impersonate Bob with every check green. That is the distinction a single "PQ"
badge hides, and it is the one Ablation Wire (§29) draws from the other side by switching layers
off. Read it beside X3DH Wire: the KDF gains a 32-byte secret. The initial message gains a 1,568-byte
KEM ciphertext and identifies the selected PQ prekey. Total overhead depends on the encoding.

**17. Password-authenticated key exchange — `COVERED`**
OPAQUE Gate · PAKE Gate · SPAKE Gate.

**18. Commitment — `COVERED`**
Commit Gate · Polynomial Forge.

Commit Gate teaches binding and hiding on scalars. Polynomial Forge commits to a *function*
— KZG, IPA and FRI over the same polynomial — which is the form every modern proof system
actually uses, and it is why swapping the commitment scheme yields a different proof system
with the same logic. Its distinctive failure is the **degree-bound omission**: evaluation
binding stays intact and every cryptographic check passes, while the low-degree claim the
protocol rests on is simply not being made. Note the overlap boundary — the powers-of-tau
ceremony is already carded on SNARK Arena ("trusted setup ceremonies … the toxic waste
problem") and FRI on STARK Tower, so those are depth here, not the lead.

**19. Secret sharing and distributed trust — `DEEP`**
Shamir Gate · VSS Gate · DKG Gate · Reshare Circle · FROST Threshold · GG20 Wallet ·
Threshold Decrypt · Threshold ML-DSA · Shamir vs FROST · Icy DVRF · MuSig Gate · Split Point ·
Hostile Paths · Byzantine Broadcast.
Generation, verification, refresh, and use are all taught, and Split Point changes the object
being split.

Hostile Paths uses the same polynomial-sharing privacy layer for a different job: delivering
one message across independently modeled communication paths when a static Byzantine
adversary may observe, replace or drop whole shares. Its Reed-Solomon decoder and explicit
one-round ambiguity witness make active channel reliability visible without treating naive
threshold reconstruction as a PSMT protocol or claiming that browser paths are physically
independent networks.

Shamir Gate now also separates polynomial sharing from visual sharing. Its binary 2-of-2
lesson expands each source pixel into four subpixels, proves one-share privacy by enumerating
the full six-pattern distribution for each labeled share and source color, and derives the
OR-stack contrast from the actual basis. XOR is shown only as a digital comparison; reused
masks and position-only scrambling are explicit counterexamples, not alternate secrecy
claims.

Split Point is the generalisation the other eleven do not reach. Every one of them splits a
**value** — a secret, a signing key, a nonce share. A distributed point function splits a
**function**: two keys that each look random evaluate to shares of "1 at α, 0 everywhere else,"
so the share grows as log N rather than N (290 bytes against 8,192 at N = 65,536 in its own
measurement). Boyle–Gilboa–Ishai's tree construction is stepped level by level with a real
AES-128-CTR PRG, and the collusion fixture is the same lesson §19 teaches everywhere: either key
alone hides α, both together reconstruct the point function and reveal it.

Filed here rather than in §20 because §20's title is secure *computation* and a DPF-based
retrieval computes nothing; its second citation is §23, where the two-server PIR application sits
beside the other private-retrieval demos. Note also what this construction does not provide and
§19's verification demos do: a tampered server answer returns the wrong record with every privacy
condition still passing. This is query privacy, not answer integrity.

MuSig Gate closed the last open piece here in v4: n-of-n aggregation, which Schnorr Forge's
card had already promised ("the linearity behind multisig and threshold signing"). The
t-of-n / n-of-n contrast is now explicit on both sides — MuSig Gate's own copy points at
FROST for quorums, and Shamir vs FROST covers the other direction.

**20. Oblivious transfer and secure computation — `COVERED`**
OT Gate · Garbled Gate · Silent Tally · SPDZ Forge · Card Trick · Proof Tally · Secure Aggregation · GMW Gate. The first four are all
*computational*. Card Trick supplies the one thing they cannot: den Boer's five-card trick
computes AND with information-theoretic security resting on shuffle indistinguishability —
the only non-computational security argument in the suite. The state space is ten rows and
five cuts, so every probability and total-variation distance on the page is an enumerated
sum rather than an estimate.

*Cross-project value:* this is the one gap that strengthens **both** properties. A security
argument built from physical shuffles bridges the mechanical-cipher history Cipher Museum
already covers and the modern MPC cluster here — the same tactile reasoning as a rotor or a
cipher wheel, but with an information-theoretic guarantee instead of a mechanical one. No
other item on the gap list has a sibling-project payoff.

Proof Tally supplies what the computational four assume away: that the inputs are honest. SPDZ
Forge already teaches malicious security, but against a **party** — a corrupt aggregator tampering
with a share, caught by an information-theoretic MAC. Prio3's problem is the other one, a
**client** submitting a malformed measurement that neither aggregator can read and therefore
neither can inspect. Carrying a fully linear proof in the same shares is what lets them reject it
without either one seeing the value, which is validity and privacy out of a single split. The lab
is careful about what that does not buy, and the negative claim is the sharper half: a correctly
proven salary of zero, when the sealed truth is nonzero, passes every Prio3 check and poisons the
aggregate, because the proof constrains structure rather than truth. A second exhibit makes the
companion point that a one-report aggregate discloses that report — which is §23's DP Noise
pairing stated from the MPC side, inputs protected and output not.

Status stays `COVERED` at six demos rather than moving to `DEEP`, on the test the legend implies:
would another MPC demo dilute? It would not. Honest-majority protocols, GMW against Yao,
preprocessing, and MPC over a real dataset are all still unbuilt, and none would repeat what is
here.

**21. Zero knowledge — `DEEP`**
ZK Proof Lab · SNARK Arena · STARK Tower · ZK Arena · Bulletproofs · Frozen Heart ·
MPCitH Sign · Fold Gate · Proof Tally · Signature Gate · Verifiable Ballot.

Fold Gate is the first demo here that is not a proof system, and it refuses both properties in its
own copy: this NIFS is "neither zero-knowledge nor a succinct final proof." What it isolates is
the mechanism underneath recursive proving. A random linear combination of two satisfying R1CS
instances is not itself satisfying, the leftover is exactly a computable cross term `T`, and
relaxing the system with a slack scalar `u` and an error vector `E` — `E' = E₁ + rT + r²E₂` —
absorbs it, so one folded instance stands in for all of them while the verifier's per-fold work
stays fixed over 2 to 64 real steps — six ristretto255 group operations, three scalar
multiplications and three point additions, which the lab now MEASURES by running the real
`foldPublic` over instrumented points rather than asserting with a constant. This line said
*five* until 2026-09-21; that figure was hard-coded, was wrong, and outlived the page that
carried it. Its three attack modes are the
algebra's own boundary conditions rather than decoration: tampering with `W'` after folding,
tampering with `Com(T)` after deriving `r`, and the forgery that *succeeds* when a broken verifier
reveals `r` before `T` is committed — which is the reason the transcript orders commitment first.
See the version note: recursive composition and IVC are a live candidate for a §21b split, left
unmoved on one demo.

Proof Tally's second citation sits here for the fully linear PCP. It is the one proof system in
this section whose **verifier is split**: neither aggregator can check the proof, and the check
exists only in the sum of their verifier shares. Every other demo here has a verifier that holds
the whole proof. Its lead concept is §20.

ZK Proof Lab now adds an interactive-proof and verifiable-computation route beside its
zero-knowledge exhibits. The sum-check act derives the Boolean-hypercube sum of an explicit
low-degree polynomial, checks every round's degree and recurrence before drawing that round's
challenge, and ends with the verifier's direct evaluation. The GKR act reuses that verifier
for one fixed two-layer add/multiply circuit, independently evaluates the wiring predicates
and terminates at the public input layer's multilinear extension. Predictable seeded
challenges are replay controls rather than theorem-grade randomness, and the bounded walk
implements neither zero knowledge, a SNARK, GKR's uniformity machinery and sublinear
verifier, nor its general theorem.

**22. Homomorphic computation — `COVERED`**
Blind Oracle (TFHE) · CKKS Lab · FHE Arena (BGV/BFV) · Paillier Gate. Full trilogy plus
additive.

**23. Obliviousness — access-pattern and metadata privacy — `COVERED`**
ORAM Vault · Oblivious Shelf · Patron Shield · PSI Gate · Blind Relay · Blind Hello ·
DP Noise · Proof Tally · Search Vault · Shelf Oracle · Order Leak · Split Point · Dedup Vault · Enclave Breach · Privacy Lens.

ORAM Vault's multi-client extension asks what breaks when one trusted client becomes three
mutually distrustful ones. A fixed rights matrix is enforced through per-client data-key wraps
and owner-signed write capabilities; writer signatures and a signed append-only upload log make
tampering attributable, while remembered log heads and per-entry watermarks catch only rollback
relative to state that client has already seen. The deliberately naive route shares the original
Path ORAM key and client state and produces cross-client plaintext exposure, unusable partial
state and divergent maps. The collusion route combines the shared encrypted leaf map with the
server's observed path to shrink the candidate set, directly exhibiting why the non-collusion
assumption matters. An unauthorized upload can still land before every honest reader rejects it,
a first-contact client cannot detect the modeled rollback, and variable log catch-up stays
visible; the bounded adaptation therefore claims neither full integrity, global freshness,
linearizability nor obliviousness against client-server collusion.

Shelf Oracle completes the PIR axis. Oblivious Shelf and Patron Shield are
information-theoretic and buy that guarantee with a second server that must never collude;
Shelf Oracle removes the second server and pays in the other currency — RLWE, a
*computational* assumption, and a noise budget that visibly falls as the server folds in
every record because it cannot tell which one was asked for. The two-server and one-server
columns run over the same shelf, so the trade is measured rather than described. Shelf
Oracle also runs that 64-record catalog through both its direct one-hot BFV query under
decision-RLWE and an executable four-block expansion route with Galois automorphisms and noisy
key switching. The published evaluation keys add the lab's stated circular-security assumption.
Each compressed block expands to sixteen selectors; all four blocks are expanded, all 64 records
are touched, and four fixed responses return, so this is a measured communication trade rather
than a claim of multidimensional or sublinear-server PIR.

Oblivious Shelf now adds the fault-tolerance axis without hiding its cost or changing the
original XOR lesson. Its separate five-replica route evaluates independent degree-one
unit-vector shares over GF(8), so any two honest answers reconstruct and the degree-one
Reed–Solomon word uniquely corrects exactly the modeled patterns satisfying `2b+u <= 3`.
The learner can independently drop, alter or stale each reply, see a beyond-bound transcript
accept the wrong bit, and compare the full algebraic payload with the two-server baseline.
One query view remains compatible with every target, while two recipients interpolate the
one-hot vector; answer correction does not repair collusion, authenticate a replica or prove
freshness. This is a bounded linear teaching construction rather than the sublinear
Beimel–Stahl theorem, Goldberg's full robust protocol, Percy++ or production PIR.

Shelf Oracle separately executes a bounded Piano-style stateful preprocessing lesson over the
same static public database of 64 512-byte records. Client-specific setup streams the database
into private, one-use parity state; each of at most 33 committed requests sends eight index bytes,
probes eight records and receives one 512-byte parity. Loss or any database update requires full
setup again. This fixed teaching adaptation does not transfer Piano's theorem, asymptotic regime,
wire format or benchmark, and it is not ORAM, the Lin–Mook–Wichs doubly-efficient construction,
malicious-answer integrity, authenticated freshness or incremental update. Its server-side
`ProcessDB` step is identity/none; preprocessing cost and retained state belong to the client.

DP Noise closes what was the largest hole in the map. Every other privacy demo hides a
*message, identity, relationship, or access pattern*; differential privacy is the only
technique that protects an **aggregate statistic** while deliberately publishing it — a
categorically different guarantee, and the one most people meet in the wild (census,
telemetry, analytics). It pairs with `silent-tally` exactly as predicted: MPC protects the
**inputs**, DP protects the **output**, and together they teach that hiding the data is not
the same as making the answer safe to release.

Its E-K-07 route adds the metric form of that definition rather than reusing scalar payroll
noise as a location claim. On a local Euclidean plane it computes the ideal planar density,
a tight epsilon-times-distance witness, radial and nearest-service utility, a finite-grid
boundary counterexample and the sum of per-point bounds for a released path transcript.
The finite grid is a separate bounded control, and the floating-point sampler, equal-prior
two-path inference and independent-release accounting do not promise the paper's digital
mechanism, correlated-trajectory protection or production location privacy.

Its L-R-11 route turns the release-criteria contrast into an executable sequence: one
homogeneous class fails distinct ℓ-diversity, a distinct-three-valued class fails ordered
t-closeness, and three generalizations meet the declared k, ℓ and t policy at an exact
9/64 boundary. The page derives the utility interval from published age ranges, strips
identities and raw values from the attacker view, and intersects two independently
compliant class supports under explicit background observations to disclose one published
salary band. This is a declared sixteen-record construction showing residual linked-release
disclosure, not unique identification, salary recovery or a theorem about arbitrary
compositions; its separate deterministic neighboring-world event explains why the three
single-table criteria are not differential privacy.

Proof Tally now executes that composition boundary rather than merely naming it. Its exact
control subtracts two real equal-size Prio3Sum outputs and recovers the zero-replaced bounded
contribution, showing why secret-shared inputs do not make an exact public answer private. The
separate S04 route clamps and floor-quantizes each record, has honest clients independently
activate exact discrete-Laplace noise inside one committed cohort and permits only one release
attempt. Fewer than six honest noise contributors, aggregator collusion, incomplete delivery,
duplicate reports, proof rejection and noise-cap overflow release no aggregate. This is a
bounded distributed-DP teaching adaptation, not DAP or shuffle DP: sender-to-slot
authentication, durable atomic accounting and production attestation remain external, and the
per-client decomposition is an explicitly omniscient learner trace rather than collector data.

Search Vault is the complement to ORAM Vault. Searchable symmetric encryption is the
construction whose access-pattern leakage ORAM exists to hide, and running the count and IKK
leakage-abuse attacks against a log the learner generated makes "secure relative to a stated
leakage function" concrete rather than abstract. Its query-integrity exercise then separates
three properties that an authenticated posting alone cannot collapse: each record's AES-GCM
authenticity, completeness of the ordered answer, and freshness of the snapshot. Omission and
stale replay can leave returned records individually authentic while failing a trusted
client-retained count, digest or snapshot id. That checkpoint is deliberately static and is not
presented as a general verifiable-SSE protocol.

Its public-key extension changes the roles rather than erasing the leakage. A sender holding
only the recipient's public key builds fresh randomized PEKS tags, the recipient releases a
deterministic trapdoor, and the server scans every tag with public Test. Once exposed, that
trapdoor also lets a server or captor verify low-entropy keyword guesses without the recipient
secret; the bounded included, absent and zero-guess cases make success and non-recovery distinct.
The exhibit keeps that active guessing separate from repeated-trapdoor linkage, result volume
and matching opaque record identifiers. It also keeps the construction boundary visible: this is
an algebra-preserving Type-3 BLS12-381 adaptation with no claimed transfer of the original proof,
not body encryption, sender authentication, tag/body binding, general result verification or
production role isolation.

Its Boolean-search extension changes the query shape and measures the changed transcript. The
naïve route sends two deterministic SSE tokens and returns both complete posting lists; the
bounded OXT route chooses the lower-frequency s-term, retrieves only that TSet list and tests
one blinded ristretto255 point per row against an exact XSet. Five controlled query pairs
separate repeated stag equality from conditional candidate-point equality, including the
important negative result that zero repeated points does not prove the x-term changed. The
lesson supports only two known distinct terms joined by AND, keeps the observations out of the
single-keyword IKK attack, and claims neither the paper's full theorem nor active-server
soundness, completeness or freshness. Its fixed-volume Path ORAM comparison hides final
document addresses only under a separate non-colluding semi-honest storage model; it does not
hide the OXT search transcript.

Its fuzzy-search extension changes the match predicate and exposes the extra transcript that
typo tolerance requires. Threshold-specific indexes HMAC every order-preserving deletion gram,
the server returns all matching encrypted candidate rows, and the client applies the declared
unit-cost Levenshtein distance before requesting documents. A separately implemented plaintext
oracle derives candidate and final-document false-positive and false-negative rates, including a
visible threshold-two gram collision that is filtered before access. Retained opaque bundles for
three queries whose labels later became known let the server link the default typo to `audit`
even though its exact SSE token matches no anchor. That is one concrete inference under the
declared known-query assumption, not a claim that all fuzzy-search schemes have the same leakage
or that a bounded non-link proves privacy.

Its multi-user extension changes who may write and search without treating authorization as
query privacy. Three writers create independently keyed pairing-based indexes and delegate to
selected readers; wrong-role and unauthorized operations fail before a server transcript is
created. In the single-server route, actual iterative-test matches form an equality graph, and
one colluding reader's known `audit` query labels another reader's query and a matching row in
a writer the colluder cannot search. The split route blinds each repeated query afresh, builds
real zero-sum garbled Bloom filters and Paillier selectors, and separates the Query
Multiplexer's positivity view from the Data Host's writer routing. The reader result is checked
against an independent plaintext oracle, while a combined-view table deliberately reconstructs
the association to show exactly where QM/DH non-collusion is required. The three-writer,
1024-bit-Paillier browser adaptation does not claim the full SCC protocol or proof, malicious
security, revocation, dynamic search, network isolation or privacy after those roles collude.

Order Leak is the leakage that needs no access pattern at all, which stretches this concept in a
direction worth naming. Everything else here leaks as a consequence of being **used** — ORAM hides
which record was touched, SSE leaks what its queries matched, PIR hides the index. Property-
preserving encryption leaks before a single query is run: deterministic AES-GCM-SIV publishes
equality, BCLO OPE and CLWW ORE publish order, and a ciphertext column sitting at rest already
carries the shape of its answers. The attacks are run against separately generated public data —
frequency matching, sorting, NKW cumulative matching, pairwise MSDB-tree recovery — and scored
cell by cell against truth the attacker never sees, with a randomized AES-GCM control that
recovers nothing and cannot answer the query either. It is Search Vault's exact complement: SSE's
leakage has a hider and this one does not, so the only defence is an explicit leakage budget.
The lab verifies the deterministic AES-GCM-SIV department tag in every row. Equal department
values still produce equal ciphertexts.

Split Point's second citation is the PIR axis, where it moves the trade-off the other three do not
touch. Oblivious Shelf and Patron Shield buy information-theoretic privacy with a full-length
query; Shelf Oracle removes the second server and pays in RLWE. Split Point keeps the two servers
and attacks the **communication** — one serialized DPF key against the Chor XOR baseline over the
same 65,536-record shelf — while being explicit that server work does not shrink with it: both
servers still evaluate the entire domain. Its lead concept is §19, on the function-sharing idea
rather than the retrieval.

*(On classification: some specialists file DP as statistics rather than cryptography. See
the Scope note above — the catalog's boundary is "checkable mathematical guarantee the
learner can break," which DP satisfies cleanly.)*

Status stays `COVERED` at thirteen demos, which is not an oversight. This concept is a bundle of
thin axes — access pattern, set intersection, metadata, aggregate release, searchable index,
property-preserving leakage — most of them taught once, so the count is high while no single axis
is covered several times over. A reader who split it into three concepts, as the taxonomy note
invites, would find three `COVERED` entries rather than one `DEEP` one.

**23b. Deniability — `COVERED`**
Shadow Vault · Anamorphic Channel.

Shadow Vault has one container, two passphrases and two independently encrypted slots; a
format-aware reader still learns the configured role of a disclosed passphrase. Anamorphic
Channel answers a different coercive disclosure: the surrendered ordinary ElGamal key opens
the prescribed overt message from a conventional two-point ciphertext, while only the
separate PRF double key and synchronized counter recover the bounded covert symbol. It does
not turn endpoint compromise, traffic analysis or operational coercion into solved problems.

Split out of §23 in v4. Every other concept in this section hides *who, what, or which* —
deniability attacks a different question, whether there is anything to hide at all, and the
adversary it answers to is a coercive one rather than an observing one. It was filed under
§23 briefly and read wrong there.

*Why `23b` and not `24`:* the numbering is load-bearing — the gap table and several concepts
cross-reference §15, §19, §20, §23, §25, §30, and §33 by number. A letter suffix inserts the
concept in the right place without invalidating every one of those references. Prefer this to
renumbering whenever a concept is added mid-list.

**24. Anonymity and unlinkability — `COVERED`**
Ring Sign · Blind Sign · Credential Veil · Traitor Trace · Sphinx Mix · Privacy Pass ·
DC-net · Exposure Notification.

Sphinx Mix adds a network layer the signature- and credential-oriented demos do not touch:
they unlink a *signature* or a *credential* from its holder, while Sphinx unlinks a *packet* from its sender across three
hops. It also carries the distinction that most explanations of anonymity systems blur —
bitwise unlinkability is a property of the packet format, anonymity is a property of the
traffic, and the first does not produce the second. One sender on a quiet network is traced
end to end with every cryptographic check green.

Privacy Pass unlinks a **token**, which is the sixth distinct object in this concept: Ring Sign
unlinks a signature from its member, Blind Sign a signature from its issuance, Credential Veil an
attribute from its holder, Sphinx Mix a packet from its sender, and Traitor Trace runs the whole
thing backwards. This one is the deployed anonymous-authorization case — RFC 9578 token type
`0x0001`, VOPRF over P-384 with RFC 9380 hash-to-curve, and a DLEQ proof the client verifies
before it will finalize. Removing the client's blind preserves the wire format but changes the point sent to the
issuer. After redemption, the issuer and origin can match that point to the token input. Under
a shared issuer key the blind prevents this direct comparison from identifying a request.

Two limits it is honest about, and both are the interesting part. A DLEQ proof valid for one
client does not prove the issuer used that key for **every** client, so an issuer publishing
per-client keys partitions redemptions by key id with both proofs verifying and both tokens
redeeming — key consistency is a separate protocol and deliberately absent. And anonymity here is
a property of the token population a deployment actually has, not of the construction; Sphinx
Mix's traffic-versus-format distinction is the same observation one layer down.

DC-net adds anonymous group broadcast rather than another signature, credential or mix
packet. Five participants publish masked contributions whose pairwise XOR masks cancel,
revealing the public aggregate while leaving a lone compatible sender ambiguous under the
declared key graph and observer knowledge. Its executable coalition, collision, shaped-
jammer, dropout, commitment, reuse and later-disclosure cases keep parity, availability and
accountability separate; the bounded SHA-256 commitment does not inherit Dissent or Verdict
properties.

Status stays `COVERED` at seven demos rather than moving to `DEEP`, on the same test applied to §20:
seven distinct anonymity or unlinkability axes are taught, none is taught twice, and additional
traffic-analysis systems or anonymous e-cash would still add an axis rather than repeat one.

**25. Trust distribution and transparency — `COVERED`**
PKI Chain · Chain of Trust · Web of Trust · Key Mirror · Merkle Vault · Merkle Proofs ·
Accumulator · DNSSEC Chain · HTTPS Padlock · Secure Software Updates · Timestamp Chain.

HTTPS Padlock enters this concept at the question a newcomer actually arrives with — what does
the padlock mean — and answers it as four checks and four non-promises. Its contribution is the
boundary rather than the mechanism: a certificate for a lookalike domain passes every check the
page performs, and the page is built so that this reads as correct behaviour rather than a
failure. It reads certificates captured earlier and makes no network connection, so it never
claims to have observed encryption; its RFC 5280 validation is a stated teaching subset, and it
says on the page that trust terminates in its own committed copy of a root list rather than the
reader's device. Chain of Trust remains the deeper and narrower treatment of path building.

DNSSEC Chain adds the second trust hierarchy — one that shares no keys, no CAs and no
revocation machinery with the X.509 world the other PKI demos teach — and the mechanism that
makes it unlike any other: it has to sign statements about names that **do not exist**. The
denial proofs are the lesson, because NSEC hands an enumerator the whole zone and NSEC3 only
raises the price of the dictionary.
Accumulator closes the gap this section carried through v4: dynamic add/remove against a
constant-size digest, and non-membership proofs, which authenticated trees answer only by
sorting the set and exhibiting two neighbours. It measures itself against a real RFC 6962
tree rather than asserting the difference, and it demonstrates the cost — a trusted setup
whose failure it lets you perform.

**26. Identity and authentication — `COVERED`**
WebAuthn · Kerberos v5 · JWT Forge · Time Trust · Attestation Gate · Distance Bounding ·
SAML Binding · Noisy Parity · Passport Key · PUF Gate · Your Authenticator App · OIDC Login · RFID Tag Break · 5G AKA.

Your Authenticator App is where a newcomer starts here. A phone and a website compute the same
RFC 6238 code with nothing sent, three ways of cheating fail, and then a fake page passes a good code
to the real site, which accepts it because the code never said who was typing. WebAuthn is the answer
to that last step.

The first four authenticate a *person* or a *claim*. Attestation Gate authenticates a
*platform state* — measured boot into PCRs, a real TPMS_ATTEST quote, RATS roles and an EAT
— and then spends one climax on the limit of that guarantee, which belongs as much to §32:
execute something outside the measured set after the final boot measurement and every check
still passes. Its anonymous-membership route separately executes the no-application-attribute
CDL Pi_DAA+ equations, including BBS+ issuance, named-basename linkability, issuer rotation,
re-Join and private-key rogue-list revocation. That bounded Type-3 adaptation is not a
TPM/ISO ECDAA profile or hardware implementation. A boot quote proves what was measured,
not what is running; replacing a stable AK name with anonymous provenance does not change
that boundary. Its sealed-storage route asks the complementary question: whether a modelled
TPM releases a synthetic secret in the current measured state. It computes the PCR-policy
digest chain, protected object load and Unseal decision, then shows separately that an
authorized recovery branch broadens accepted states, extraction of the fixedTPM parent's
protection seed breaks the confinement premise, and compromise after release can read what
the policy legitimately returned. Those are software teaching fixtures, not a real TPM or
continuing control over released plaintext.

Distance Bounding supplies a different missing boundary: a valid authentication response
can be relayed, so possession of the right key does not establish proximity. Its declared
Hancke–Kuhn profile derives two response registers from HMAC-SHA-256, executes one-bit rapid
challenges and compares exact modeled round trips with an exact threshold. Separate actor
views keep an ordinary authenticated relay, a late online relay, mafia pre-asking and a
dishonest distant key holder from collapsing into one attack. The displayed attack and
noise figures are exact only under their named ideal-bit, fresh-nonce, unpredictable-
challenge and independent-error assumptions; breaking one retires the inapplicable formula.
No browser clock reaches the verdict, and this arithmetic/event simulator is not ranging
hardware, a radio, a location proof or a universal relay defense.

SAML Binding adds federated assertion consumption rather than another credential or proximity
check. Its declared synthetic Web Browser SSO/HTTP POST subset generates fresh RSA-2048 keys,
signs a SAML assertion with XML Signature and runs the resulting document through both a
vulnerable and repaired service provider. The wrapped document's signature genuinely verifies,
yet a separate first-match query selects and authorizes an attacker assertion; the repaired
consumer carries the exact verified element into profile validation and authorization. Audience,
recipient, time, request-correlation, duplicate-ID, dependency-disagreement and replay controls
keep signature validity, element binding, profile validity and application authorization as four
different questions. This is synthetic one-direction teaching code with a pinned raw public key,
not a live identity provider, metadata/X.509 trust, schema-complete parser, interoperable SAML
stack or proof that every wrapping permutation is defeated.

**40. Digital signatures — `COVERED`**
Ed25519 Forge · ECDSA Forge · Schnorr Forge · SM2 Forge · Falcon Seal · Dilithium Seal · Blind Sign · Ring Sign · Fair Exchange · Proxy Sign.

A signature binds a message to a private key so that anyone holding the public half can
check it and nobody else can produce it. The scheme family is the axis here, not the
hardness assumption underneath: Ed25519 Forge, ECDSA Forge and Schnorr Forge all live over
the same curve group that §8 covers, and what separates them is the signing equation and
what a reused nonce costs. SM2 Forge is the Chinese standard's own shape rather than a
renamed ECDSA. Falcon Seal and Dilithium Seal are the lattice signatures of §10 seen as
signatures, with their rejection and compression behaviour visible.

Blind Sign and Ring Sign are here because they are signature schemes, and under §24 because
what they buy is unlinkability; a lab can be filed twice when both readings are true. Two
signature families are deliberately NOT repeated here: the hash-based constructions of §14,
which are defined by having no trapdoor at all, and the pairing-based schemes of §9.
Threshold and aggregate signing is §41.

**41. Threshold & multisignatures — `COVERED`**
FROST Threshold · MuSig Gate · GG20 Wallet · Threshold ML-DSA · Threshold Decrypt · Shamir vs FROST · Icy DVRF.

One key, many holders, and no moment at which the whole key exists. §19 covers sharing a
secret; this covers computing with the shares without ever reassembling them, which is a
different guarantee and a different failure mode. FROST Threshold and MuSig Gate are the two
shapes worth telling apart: t-of-n signing where any quorum suffices, against n-of-n
aggregation where one absent signer stops the protocol. GG20 Wallet is the same idea over
ECDSA, which resists it, and the lab shows what that costs.

Threshold ML-DSA carries the construction into post-quantum signing and Threshold Decrypt
into decryption rather than signing. Shamir vs FROST exists to make the §19 boundary
explicit: splitting a key and signing with shares are not the same protocol, and the first
is not a weaker version of the second. Icy DVRF is filed here because the distributed
verifiable random function is a threshold protocol whose output is randomness rather than a
signature; §2 reads it the other way round.

**45. Secure channels (TLS, SSH, Noise) — `COVERED`**
TLS Handshake · SSH Handshake · Noise Pipe · PQ TLS Handshake · Hybrid Wire · Downgrade Wire · HTTPS Padlock · Blind Hello · QUIC Packet.

A key exchange is not a channel. §16 establishes shared material; a channel has to negotiate
parameters, authenticate a peer, bind the whole transcript to the keys it derives, and then
carry records. TLS Handshake, SSH Handshake and Noise Pipe are three answers to that with
different trust assumptions: a certificate chain, a host key a user is asked to trust once,
and a pre-agreed pattern with no certificates at all.

PQ TLS Handshake and Hybrid Wire carry the same shape into post-quantum key agreement, and
Downgrade Wire is what happens when negotiation itself is the attack surface. HTTPS Padlock
answers the question a learner actually arrives with, which is what the padlock does and does
not say. Blind Hello is the privacy edge of the handshake: Encrypted Client Hello removes the
one plaintext field that named the destination.

**46. Secure messaging — `COVERED`**
X3DH Wire · Ratchet Wire · PQXDH Wire · MLS Group · Encrochat · Who Can Read This.

Who Can Read This comes before all of them, for someone who has not yet asked who the lock is for.
One message goes out unlocked, locked for the message company, and locked for the reader, with the
same X25519 and AES-256-GCM code each time; the last step shows what the company still learns.

Messaging asks for something a channel does not: both parties are often offline, the
conversation outlives any one session, and a key compromised today should not open last
month's messages. X3DH Wire is the asynchronous agreement that starts a conversation with a
party who is not there. Ratchet Wire is the forward secrecy and post-compromise recovery that
keeps it going. PQXDH Wire is the same opening move with a post-quantum KEM alongside the
curve.

MLS Group moves it from two parties to a group, where membership changes are the hard part
rather than the encryption. Encrochat is the counterweight and is filed under §32 as well: a
messaging system whose cryptography was not what failed. Endpoint compromise sits outside
everything the other four labs establish, which is the most useful thing this topic can
teach.

**47. Identity, attribute & functional encryption — `COVERED`**
IBE Gate · Lattice IBE · Attribute Gate · Function Key · Beacon Lock · SM9 Forge ·
Predicate Gate · Circuit Gate.

Encrypt to a property instead of to a key. The public key becomes a string -- a name, an
attribute set, a predicate -- and a trusted authority hands out the matching private key,
which is a real architectural cost and not a footnote: the authority can decrypt everything.
IBE Gate is Boneh-Franklin with that escrow visible. Lattice IBE extracts identity keys from
a lattice trapdoor instead of a pairing. Attribute Gate moves from one identity to a policy
over attributes, and Function Key issues a key that reveals a function of the plaintext and
nothing else.

Beacon Lock is the construction with the authority removed: a drand round's BLS signature
becomes the decryption key, so a clock replaces the key-issuing authority. SM9 Forge is the
Chinese identity-based standard, filed under §40 as well for its signature half. The pairing
machinery these rest on is §9; what is new here is that the ciphertext names a property
rather than a recipient.

Attribute-based encryption is now taught as an arc rather than one construction. Attribute
Gate carries both directions of it — the rule on the ciphertext (FAME, FABESA, RW15) and the
rule in the key (FAME's key-policy scheme, with the one-use cost measured moving from keys to
ciphertexts) — and its origins lesson shows the design ABE replaced: one key per attribute lets
two users pool their way past a threshold, while a fresh random polynomial per user makes the
same pooling useless. Its last lesson runs one policy through a modeled ABAC decision function
and real decryptions, measures where they differ (who holds plaintext, what a policy change
does to a record that already exists), and maps the lab against the ETSI ABE standard by
clause. Two labs carded with Version 80 extend the arc. Predicate Gate hides the attributes
themselves: inner-product predicate encryption, with comparison and range predicates encoded as
vectors and a measured account of what a key holder still learns. Circuit Gate is the lattice
end, Boneh–Gentry–Gorbunov–Halevi–Nikolaenko–Segev–Vaikuntanathan–Vinayagamurthy key-policy ABE
for circuits from LWE at toy parameters, where the circuit's depth is paid for in noise and the
lab measures where decryption stops working.


---

## IV. Failure modes

**27. Side channels — timing, power, fault — `DEEP`**
Timing Oracle · Timing Side-Channel · Power Trace · KyberSlash · HQC Timing · HQC Timing
Break · Lattice Fault · Ciphertext Mirror · Broken Trust · Masked Core · AES Anatomy · Glass Box ·
Cold Boot. Saturated; new
side-channel papers should be judged as *variants* unless they teach a new leakage
**mechanism**.

Cold Boot clears that bar, and it is the only lab here whose channel is not a measurement of
the computation at all. Every other lab in this concept observes a key WHILE it is being used
— how long a comparison took, how much current a round drew, what a corrupted round produced.
Cold Boot observes it after the machine has stopped: DRAM cells hold their charge for seconds
after power is cut, and cooling them extends that, so the leakage mechanism is data retention
rather than execution. Two consequences are visible on the page and on no other card in this
section. The attacker needs no plaintext, no ciphertext and no oracle, because the key
schedule's own redundancy is the oracle — AES-128 expands 16 bytes into 176, and that
expansion is what makes a 15%-decayed image still determine the key. And the decay is
ONE-WAY: a cell that fell to its ground state stays there, so a recovered bit can be checked
against the model rather than guessed, which is why the lab can report the 2^77 naive search
the same damage leaves beside a reconstruction that succeeds.

Masked Core clears that bar rather than sitting beside Power Trace. First-order CPA exploits
leakage in a **single** sample; second-order exploits **joint** leakage across two, combined
by a centred product — a different mechanism, not a stronger version of the same one. It is
also the only demo here that makes the *countermeasure* the object under measurement.
Power Trace already ships first-order masking in its Exhibit 6 countermeasure selector and
names second-order as out of scope by design, so this lab starts where that one stops; the
two cross-link.

AES Anatomy adds classical differential fault analysis rather than another generic fault toggle.
It injects one nonzero byte at a declared location before round-9 MixColumns in real AES-128,
derives inverse-S-box constraints from correct and faulty ciphertext differences, intersects
candidate quartets, reverses round key 10 and verifies the recovered master key on a held-out
block. A fault in a different row analyzed under the original model produces no false recovery,
and identical common-mode corruption shows why simple recomputation is only a scoped detection
example. The exercise models logical known-location faults, not a physical injection apparatus
or arbitrary ciphertext corruption.

AES Anatomy's next act contrasts that faulty-output recovery with accepted-output leakage. Its
seeded finite-sample experiment clears a declared bit immediately after first-round SubBytes,
continues real AES-128 and classifies correct/fault-path ciphertext equality on every trial; the
separate 2,048-row population census derives the expected selection relation analytically and is
not sampled evidence. Rejection exposes output absence. A deterministic teaching infection
returns every output and closes only the selection-only view when no classifier is available;
granting the exact clean ciphertext for the same plaintext restores selection. The transform is
not timing- or latency-oblivious, not the circuit defense analyzed by Daemen et al., and not a
hardened or universal SIFA countermeasure; physical injection and full multi-byte AES SIFA remain
outside the result.

**28. Nonce and randomness misuse — `COVERED`**
Nonce Collision · Nonce Guard · Nonce Lattice · Entropy Collapse · ECDSA Forge · Schnorr
Forge · SM2 Forge.

**29. Composition and parsing failures — `COVERED`**
Protocol Compose · Signed Bytes · Salamander · KEM Trap · JWT Forge · Padding Oracle ·
Ablation Wire · Sector Vault · Compression Leak · HPKE Envelope · SAML Binding. The first six break a composition; Ablation Wire inverts the
question and asks which layer was carrying the guarantee all along — switch one off and watch
what an adversary recovers. It also separates hybrid-PQ confidentiality from authentication,
which is the distinction a single "PQ" badge hides.

Sector Vault is the same inversion against a mode that is behaving exactly as specified. XTS
-AES has no integrity to offer, so a bit flip, a block copy and a sector rollback all return
plaintext and raise nothing — and then real AES-GCM is switched on and stops two of those
three, with the third needing a monotonic version bound as associated data. The absent
guarantee is the lesson; the mode is not broken.

HPKE Envelope adds the public-key composition boundary: RFC 9180 Auth is accepted
after an executable recipient-key KCI forgery, while a separate bounded
Sign-then-Encrypt profile signs sender, recipient, independently expected context
and message before Base HPKE encryption. Its compromise matrix keeps confidentiality,
sender authenticity and public signature evidence distinct. Forwarding preserves a
valid signature but fails the signed-recipient binding; replay remains valid
cryptography requiring application state. The disclosed signature is transferable
only as evidence that a separately pinned key signed those exact fields, not as proof
of ciphertext creation, delivery, timing, intent or legal non-repudiation.

SAML Binding is the parsing-and-binding version of the same boundary. Cryptographic validation
answers whether one referenced XML element was signed; an application that then asks the whole
document which assertion comes first can authorize different bytes with the valid-signature bit
still true. The Advice-wrapping and unsigned-first variants make the load-bearing repair
executable: the application consumes the exact element returned by verification, never a second
query. Strict reference shape, direct signature placement, complete bearer-confirmation tuples
and replay-state ordering are declared rules of this bounded profile, not a claim that client-side
checks repair every SAML deployment or that one parser/model covers the full XML Signature attack
surface.

**30. Classical cryptanalytic technique — `COVERED`**
Biham Lens (differential) · Matsui Line (linear) · Vigenère Break · Collision Vault ·
Model Breach · LLL Break · Misty Lens · Return Path · SAT Break · LFSR Forge · Logic Lock.

Matsui Line completes the canonical pair. It is genuinely different mathematics —
approximation *bias* and the piling-up lemma rather than difference propagation — and it
was built exactly as this file predicted: the same toy SPN Biham Lens attacks, a linear
approximation table in place of the DDT, bias accumulation in place of characteristic
probability, with 96 cross-implementation vectors reproducing Biham Lens's ciphertexts. It
also earns its place by showing where the lemma *fails*: over three rounds the linear hull
effect scatters the true bias across keys while the piling-up prediction sits unmoved.

Its separate A-D-14 exercise now composes those two techniques on one fixed three-round
Heys toy. Chosen pairs with input difference `0x0B` cross an explicit round-2 joining
state; the page derives the DDT row and signed suffix contributions, contrasts the naive
9/64 heuristic with the 9/32 path-aware estimate and the measured 1/4-or-5/16
key-dependent bias, then ranks all 256 observable whitening-byte hypotheses and checks a
winner on unused pairs. A second mask is a deliberately failing-assumption control: its
naive estimate is 1/16, while signed paths cancel and the full-codebook bias is zero. The
31.3% / 66.8% / 90.2% / 99.8% / 100% success curve uses 512 deterministic stride-walked
keys at 16 / 32 / 64 / 96 / 128 pairs; it is reproducible bounded evidence, not a random
population estimate. No 16-bit master key, full four-round cipher, DES or production
cipher is recovered or attacked.

LFSR Forge now makes the Boolean-combiner design tradeoffs executable instead of
leaving correlation at the Geffe example. Learners can edit all 16 rows of a
four-input truth table and compare ANF degree, Walsh coefficients, nonlinearity,
fixed-subset independence, correlation immunity, resiliency and the complete
four-variable algebraic-immunity bound. The counterexamples deliberately separate
properties: parity is highly correlation immune but linearly predictable; an
order-one-resilient function retains an exploitable order-two relation; and a
function with maximum algebraic immunity for four variables still correlates with
one tiny register in the bounded fixture. Those results assume independent uniform
bits when interpreting the truth table, measure deterministic LFSR agreement
separately, and do not claim that the small exhaustive scans implement a production
fast-correlation attack or that algebraic immunity rules out every fast algebraic
relation. A separate toy-oracle lesson executes cube-attack preprocessing and
online recovery without relabeling the existing Trivium panel: it exhausts four
two-variable cube faces over all eight three-bit teaching keys, recovers exact
superpolys, uses three affine maxterms whose coefficient matrix has rank three
to filter 8 → 4 → 2 → 1,
and checks the frozen result on disjoint held-out rows. Its nonlinear C34 result,
missing-equation ambiguity and corrupted-sum rejection keep a valid cube, a
usable maxterm and a confirmed key distinct. The model assumes repeated chosen
public-input queries under one fixed secret; it executes no Trivium state or
round and does not claim a reduced-round or full-Trivium break.

**31. Formal security analysis: symbolic and computational — `COVERED`**
Protocol Checker (Dolev-Yao, rediscovers Lowe's attack by search) · Hidden Bit · Noisy Parity · KDM Gate.

*Title widened 2026-09-21, and the alternative declined on the record.* The old title,
"Formal and symbolic analysis", named only half of what the concept holds — it read as though
symbolic methods were the whole of formality. Splitting provable security out as §31b was the other
option and was rejected: it would have left two one-demo concepts and undone the very thing filing
Hidden Bit here fixed, since §31 had been a single-demo concept and this file's own closing section
calls that "covered, not thoroughly taught". Widening keeps the canonical pair together, which is
the honest shape — they are two ways of making one claim formal, not two subjects.

Hidden Bit is the **computational** half of this concept; Protocol Checker was the **symbolic**
half standing alone until now. Those two are the canonical pair — the two ways a security claim is
made formal. Symbolic analysis searches an idealised algebra for an attack and finds Lowe's;
game-based provable security bounds a measured adversary advantage and hands the bound to a
reduction. Hidden Bit makes the definitions runnable rather than quoted: a challenger seals one
bit, a named adversary guesses, and `Adv(A) = 2·wins/trials − 1` is plotted with a Wilson 95%
interval over real AES modes, RSA-2048, ristretto255 ElGamal, secp256k1 and Ed25519, with a
lazily-sampled ideal permutation and ideal function behind the PRP/PRF switching game.

Its negative claim is the whole lesson and it is asymmetric: a rising advantage proves a scheme
broken, while a flat one proves only that **these** adversaries failed. The chained-IV CBC fixture
stages both halves at once — random guessing and re-encryption both flatten while all three KATs
pass, and the BEAST-style IV predictor still reaches advantage one. Which is why the fifth exhibit
is a reduction rather than another histogram: an IND-CPA adversary wrapped inside a live DDH
distinguisher, checked against the `Adv(B) = Adv(A)/2` convention.

Its S09 extension makes a second quantifier-order distinction executable. For the same
8-to-8-bit keyed family `H_s(x) = h(x xor s)`, one state machine forces the adversary to
commit its target before `s` exists while the comparison game publishes `s` first. The
planted-pair strategy wins exactly 2 of 256 target-first games and all 256 key-first games;
the nibble-fold family is the control that is winnable in both orders. A signed
`(s, H_s(x))` panel explains the committed-message application, while keeping signature
binding and malicious-signer behavior separate. These complete finite counts teach order
of play only: they are not a UOWHF construction, an asymptotic separation, evidence about
real hash functions or a non-repudiation result.

This was the one placement in v10 that nearly went unfiled. Provable security is the framework the
rest of this map's claims are **stated in**, not a peer of the primitives it files, so no concept
was built for it. §31 takes it on the strength of its first word — but that leaves this title
naming only one of the two demos under it. See the version note: widen the title, or split
**§31b**. Not settled here. Status stays `COVERED`; what changes is that §31 is no longer a
one-demo concept, which this file's own closing section calls "covered, not thoroughly taught."

**32. The limits of cryptography — `COVERED`**
Model Breach (assumptions drifting from deployment) · Encrochat (endpoint compromise defeats
sound E2EE) · Token Tell (a keyed detector's evidence is only as good as the key, and a
signature binds bytes rather than authorship) · Context Ward (every check passes honestly
and the agent is compromised anyway, because integrity is orthogonal to whether content
should be obeyed) · Vector Gate (named verifier cases leave a required rejection rule
untested; algorithm and module validation concern different objects) · Subverted Cipher. Was `PARTIAL` in v1–v3 only because Encrochat had no card; carding it finishes
the arc — the assumption breaks, then the deployment breaks around an intact primitive. Still
the most contestable concept boundary in the list; some would fold it into §30.

**43. Fault attacks & masking — `COVERED`**
Lattice Fault · AES Anatomy · Masked Core · Broken Trust.

ACTIVE faults and the countermeasures priced against them. §27 stays exactly as it is and
keeps the leakage-channel cut -- timing, power, fault -- and every lab here is also filed
there; this is a second reading of the same four labs, not new ground, and the two topics
cross-link rather than compete. What the second reading isolates is the move from observing
a computation to perturbing one, and from attacking a primitive to measuring its defence.

AES Anatomy injects one byte before round-9 MixColumns and recovers the key from correct and
faulty ciphertext differences; Lattice Fault bypasses rejection sampling and aborts a signing
loop in a modelled ML-DSA. Masked Core is the countermeasure as the object under measurement:
first-order Boolean masking defeats the single-sample CPA and falls to a centred product
across two. Broken Trust leaks one bit of a signature's masking randomness and hill-climbs to
the subkey. All four are logical models of injection and leakage, not physical apparatus, and
none is a hardened countermeasure.


---

## V. Quantum

**33. Quantum attacks — `COVERED`**
Shor (period finding → asymmetric) · Grover (amplitude amplification → symmetric search) ·
Simon's Period (query separation → structured symmetric constructions) ·
Point Ledger (what running Shor against secp256k1 would actually cost).

Simon's Period completes the triad: exponential-to-polynomial *query* complexity against
Even-Mansour and CBC-MAC, categorically different from Grover's square-root speedup. It was
built as this file specified — measurement outcomes form a GF(2) linear system the learner
watches fill up, become solvable, and yield the period, with a real solver and an exact
statevector simulation rather than sampling from a known output distribution. That choice
matters: the constructions attacked here do not satisfy Simon's promise exactly, and only an
amplitude-level simulation reproduces what actually happens to them. The Q2 model assumption
is stated in-page rather than buried, which is the honest posture Shor and Grover already
ship with.

**34. Quantum protocols and physical randomness — `COVERED`**
BB84 · E91 · Quantum Entropy · Quantum Link · Advantage Lens.

Quantum Link carries BB84 past the error-rate check to the end of the job: Cascade corrects the
errors in public, a finite-key bound decides how much of the string survives, and what is left
encrypts one message. Its eavesdropper produces the same observations as ordinary noise, which is
why the bound charges every error to her. All of it is a classical simulation.

**35. Post-quantum migration — `DEEP`**
PQ Families · Harvest Vault · Harvest Timeline · PQ Rotation · Hybrid Guide · Hybrid PQC ·
Hybrid Sign · Downgrade Wire · PQ Chooser · What Is PQC.

What Is PQC is the entry point this concept did not have: a reader who does not yet know what
post-quantum means cannot use a migration planner. It runs a real ML-KEM-768 exchange and a
real X25519 exchange in deliberately matching panels, so that the comparison carries no
suggestion that one is simply stronger, and the difference it does measure is size on the wire
— 2,272 bytes against 64, drawn to scale. The words lattice, LWE and polynomial appear nowhere
on the page. It also shows the failure mode that makes ML-KEM unlike a signature check: change
one ciphertext byte and the two sides derive different secrets with nothing raising an error.

PQ Chooser is the selection step this concept leads to, and it is separated from PQ Families
by granularity rather than subject. Families compares the five FAMILIES with one
representative scheme each and argues why lattices won; Chooser puts parameter sets beside
one another — ML-KEM 512/768/1024, ML-DSA 44/65/87, Falcon 512/1024, SLH-DSA at both s and f
— and answers which two or three to investigate under a stated constraint. It derives every
displayed size from real keygen, encapsulation and signing output rather than quoting
constants, keeping the spec figures as test oracles so the page and the standard can be shown
to agree without the page reading from the standard. Its NIST category column is deliberately
unaligned, because the smallest set of each scheme is not the same security level: ML-DSA-44
claims category 2 where Falcon-512 and SLH-DSA-128s claim category 1.

---

## VI. Applied and historical

**36. Historical ciphers and their breaks — `COVERED`**
Dead Sea Cipher · Enigma Forge · Vigenère Break. (Cipher Museum carries this far deeper as
a sibling project — do not expand here.)

**37. Steganography — `COVERED`**
Stego Suite · J-UNIWARD · Regex Veil — FTE · Covert Channel Studio · Subliminal Channels.

Covert Channel Studio adds the carrier survey the other three do not attempt: the same bits
moved eleven ways — DNS labels, ICMP echoes, inter-arrival gaps, IP/TCP field values, packet
ordering, HTTP header permutation, protocol hopping, image LSB, circulation metadata, an
optical air gap, and cache lines via Flush+Reload — each scored by a named, cited detector
with a known-answer test. Its defender's half is the part that makes it more than a catalog:
a blind scored detection challenge with false-positive traps, and a validation lab that runs
every detector over hundreds of deterministic cases and reports ROC curves, AUC and confusion
matrices, so detector quality is measured rather than asserted. Its sharpest result is the
active warden — several channels are closed while their anomaly score *falls*, because
normalisation is disruption rather than detection and leaves no record that anyone tried;
the timing channel, meanwhile, does not die at all, retaining residual Shannon capacity under
shaping. Everything is simulated client-side; no packet is ever crafted or sent, and the cache
and optical carriers are explicitly modelled rather than measured.

*Boundary note — this concept's title is now narrower than its contents, and that is the
user's call to settle, not this file's.* The lab's own thesis refuses the equation: image LSB
is **one** of its five categories, sitting beside storage channels, timing channels,
protocol-shaped tunneling, and ordinary encrypted tunnels — which it argues are usually *not*
covert channels, since hiding content is not the same as hiding the existence or purpose of
communication. What unites §37 in practice is that second thing: hiding *that* a message
exists, whatever the carrier. v7 already stretched the concept this way once, filing Regex
Veil — FTE here as "the covert-channel form of hiding, against a DPI adversary rather than in
pixels," so this is the same stretch a second time rather than a new one. Two ways to settle
it if it stops feeling right: widen the title to name covert channels alongside steganography,
or split them out as **§37b** the way deniability was split from §23 — the letter-suffix
convention exists for exactly this. Left alone here because renaming a concept is a boundary
move.

*Two placements considered and declined, recorded so they are not relitigated.* Not §27: the
Shared-Cache Channel is Flush+Reload with Prime+Probe as its inverted variant, but a covert
channel is not a side channel — two colluding parties signalling on purpose, against one party
leaking by accident — and the lab stages that distinction deliberately, with a case study of a
side channel repurposed as a covert one. §27's own rule also demands a new leakage
*mechanism*, and this cache is modelled rather than measured, which would sit badly beside
Power Trace and KyberSlash. Not §32: the encrypted-tunnel row is a real limits-of-cryptography
point and a good cross-link to Encrochat, but it is definitional scaffolding for what a covert
channel is *not*, rather than the lab's own climax.

The text and linguistic family is out of scope here by the same logic §36 applies to Cipher
Museum: the sibling exhibit Ghost-Ink covers it in depth, and this lab links out rather than
duplicating. Status stays `COVERED` rather than moving to `DEEP` — three of the four hide
inside a medium or a message format and the fourth surveys carriers, so the space is not yet
covered several times over.

**38. Blockchain and wallet mechanics — `COVERED`**
Bitcoin Script · Bitcoin Wallet · Adaptor Gate · Consensus Arena.

Adaptor Gate adds the third thing a chain does with a signature: use it as a channel.
Script and Wallet both treat a signature as an authorisation that a chain checks; an
adaptor signature is an authorisation that also *carries* a secret, because the completed
signature differs from the pre-signature by exactly the adaptor scalar. That is the whole
of scriptless scripts — conditions enforced by signature algebra rather than by script —
and it is why the atomic swap and the PTLC in that lab are one construction seen twice
rather than two topics. Note the boundary with §19: the 2-of-2 joint key a real swap would
lock into is MuSig Gate's subject, and Adaptor Gate models the lock deliberately so the
adaptor arithmetic stays in view.

**39. Operational key management — `COVERED`**
Envelope KMS · PQ Rotation · Ghost Commit · Key Lifecycle · Vault Recovery · Key Hierarchy.

Envelope KMS teaches a DEK/KEK hierarchy, rotation and rewrap without plaintext exposure;
PQ Rotation teaches migration. Envelope KMS's advanced key-handle work first executes a
policy-composition failure: permitted wrapping followed by a mutable byte-returning decrypt
usage discloses a sensitive key despite valid primitive checks, while fixed roles preserve
protected unwrap. It then breadth-first searches a declared four-call, four-handle,
four-blob and three-template model for mutable-role, known-key-import/template-confusion
and distinct same-value-handle disclosures. Fixed-policy exhaustion is only a bounded
no-witness result, and a one-state cap is reported as incomplete. Found witnesses replay
real RFC 3394 and independently verify recovered target material with AES-GCM. This browser
model does not establish hardware isolation, PKCS #11 conformance, a vendor vulnerability
or an unbounded API-policy proof. The exact delivered scope and evidence remain in
[E-K-01](docs/encyclopedia-roadmap.md#e-k-01).

Its separate S02 route builds paired static-key and key-evolving HMAC-SHA-256 logs,
models compromise immediately before a selected period and then executes an earlier
rewrite, a replacement suffix from the exposed state and a valid-prefix truncation. The
earlier evolving authenticator survives only under the stated one-way-evolution and
modeled-erasure assumptions; the compromised period and future remain forgeable. A
retained linear checkpoint covers only its exact prefix, while completeness and freshness
change only when their own trusted external CLOSE or heartbeat evidence is supplied. The
browser cannot guarantee erasure, its private verifier can forge, messages remain
plaintext and the exercise does not establish availability, global consistency or
split-view resistance. The exact delivered scope and evidence remain in
[S02](docs/encyclopedia-roadmap.md#s02).

Ghost Commit shows what happens when the key never reached a manager at all: a credential
committed to git keeps its blob name and its contents forever, because
removing it writes a *new* blob and leaves the old one reachable from the commit that introduced
it. Both operations feel like removal and are additions.

It earns the citation on a property rather than a primitive, and the property is durability of a
content-addressed store rather than confidentiality — the demo says plainly that there is no
security model to break on that page. The operational consequence is the lesson: once a credential
is pushed, the only action that changes an attacker's position is revoking it at the issuer. The
entropy scanner beside it is the other half — how a detector decides a string looks like a
credential, which is what makes the leak findable by someone who is not looking for it.

---

## Gap summary — the actionable list

**Empty. There are no open gaps.**

Every concept in this map is `COVERED` or `DEEP`. The five that stood open at v5 all closed
in v6:

| Gap | Concept | Closed by |
|---|---|---|
| ~~Differential privacy~~ | §23 | **DP Noise** |
| ~~Linear cryptanalysis~~ | §30 | **Matsui Line** |
| ~~Card-based / unplugged~~ | §20 | **Card Trick** |
| ~~Beacon-based timelock~~ | §15 | **Beacon Lock** |
| ~~Simon's algorithm~~ | §33 | **Simon's Period** |

**Not counted as a gap:** NTT as a standalone primitive (§10) — optional depth, an enabling
computational technique rather than a security concept. It remains the one item that could
be built without the map calling for it.

**Landed since v3:** `mayo-seal` closed §12, `musig-gate` closed the n-of-n piece of §19,
`ablation-wire` joined §29, `accumulator` closed §25, and v6's five closed the rest.
`search-vault` joined §23 and `stream-ward` joined §5 as depth rather than gap closure.

### What "no gaps" does and does not mean

It means: against **these forty concept boundaries**, every distinct idea has at least one
demo and no arc is left unfinished. Read the taxonomy caveat above before treating that as a
stronger claim than it is. A different reader could split §23 into three concepts or argue
§32 is not a concept at all, and the gap list would reopen accordingly. That is the system
working, not failing.

It does **not** mean the catalog is finished. Three things still generate work:

1. **Depth.** `DEEP` concepts got there by repetition; `COVERED` ones often rest on a single
   demo. A concept with one demo is covered, not thoroughly taught.
2. **Quality.** Coverage is orthogonal to how well a demo teaches. The pedagogy scorecard is
   the instrument for that, and it disagrees with this file by design.
3. **Boundary movement.** New primitives and new attacks arrive; some will not fit any
   existing §, and that is the signal to move a boundary rather than force a placement.

The [encyclopedia implementation roadmap](docs/encyclopedia-roadmap.md) records the accepted
48 additions and extensions, their acceptance criteria and delivery evidence. They address
specific construction, composition and teaching depth beyond this coarse taxonomy. This
map retains the concept boundaries; the roadmap tracks the implementation work and does
not count a first exercise as completion of its broader proposal.

**Catalogued total: 302.**

---

## Catalog hygiene — do this before building anything

Findings from mapping. A completed demo absent from README, index, or corpus is
functionally invisible to visitors *and* to crypto-counsel.

1. ~~Four demos are built but absent from README / index.html.~~ **Fixed in v4:** Syndrome
   Hints (§11), Lattice Gentle (§10), Encrochat (§32), and Icy DVRF (§19) now have cards,
   `TITLE_TO_SECTION` entries, and README rows. Carding Encrochat is what moved §32 from
   `PARTIAL` to `COVERED`. When this recurs, cite the demo as `*Name (built, uncatalogued)*`
   so `concept-sync` reports it as backlog rather than a dangling citation, and clear the
   marker when the card lands.
2. ~~Reconcile the displayed demo count.~~ **Checked and dismissed:** neither `index.html`
   nor `README.md` hardcodes a demo total, so there is no hero number to drift. Earlier
   versions of this file listed this as a task; it was not one.
3. **Verify each demo appears in the corpus and in navigation**, not just in the card grid.
   `readme-sync`, `corpus-sync`, and `concept-sync` each check one of those surfaces; none
   checks `section-nav` reachability.
4. **Concept, not category, decides coverage.** The catalog's category labels are
   artifact-level ("Post-Quantum KEM", "Digital Signatures"); this file is idea-level. Both
   are useful — only this one answers "is anything missing?"

---

## Maintenance

**Version this file; do not freeze it.** New concepts do occasionally appear — key
transparency was not a recognized concept fifteen years ago, and neither was post-quantum
migration as an operational discipline. A frozen map goes stale silently; a versioned one
invites the next revision.

When a demo ships: add it under its concept, re-check whether that concept's status
changes, and bump the version note at the top. When a concept boundary stops feeling right,
move it and say so. Then:

```
node tools/concept-sync.js check
```

A clean run prints `Cited but no card (0)` and `Carded but unmapped (0)`. The two failures
it catches are the two that rot this file silently: a demo renamed in `index.html` leaving a
dangling citation here, and a demo shipped without ever being filed under a concept. Run it
without `check` for the same report as a plain read-out (always exit 0).

*This is the sole gap list. It replaced `futuredemos.md`, which counted 114 demos and listed
as "missing" several items since built (Enigma, OTP, collisions, JWT, Vigenère); that file was
deleted once it had nothing left to add. Recover it with `git log --diff-filter=D -- futuredemos.md`
if a historical read is ever needed.*
