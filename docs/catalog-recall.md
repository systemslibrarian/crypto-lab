# Catalog evidence: the scanner, the chip rule, and how recall is measured

The long-form record of one subsystem: how `index.html`'s implementation
evidence is derived from each lab's own source, how the chip rule is scored
against a hand-verified fixture, and every time one of those numbers moved.

`CLAUDE.md` holds the rules and the current figures. This file holds the
measurements and the arguments behind them — including the two reversals that
were available and were refused — because a bar changed because a measurement
taught us something and a bar changed because a run would not pass look
identical from outside unless the reason is recorded.

Dates are the dates the readings were taken. Re-derive any figure you intend to
act on: `node tools/catalog-recall.js` prints both gates on every run, passing
runs included.

---

**The chip rule.** A card may name an algorithm its lab does not implement, and
where it names it decides whether that is honest. In the DESCRIPTION it is always
fine: prose has verbs, and "an attack ON HQC" cannot be misread as a build claim.
In a CHIP it is not, because a chip is the card's claim about its own stack and
has no verb to qualify it — unless the chip is MARKED, saying what it means in
its own vocabulary instead of borrowing the implementation one: `vs. HQC` names a
target, `Toy-Scale Only` and `Modelled Decode Time` name a fidelity.
`node tools/catalog-sync.js chips` applies it. It is **not** wired into `check`,
because the rule is only as good as the scanner's recall — every algorithm the
scanner misses becomes a card falsely accused of overclaiming.

**That is measured rather than asserted.** `node tools/catalog-recall.js` scores
the scanner against `tools/fixtures/catalog/recall.json`, twelve labs whose truth
was established by reading each README's claims and confirming them in that lab's
own source — never from the scanner's own output, which would measure nothing and
report 100%. Two numbers, never averaged, because they fail for different reasons
and are fixed by different work:

- **recall 89.1%** (57 of 64) — of what a lab implements AND the vocabulary can
  name, how much the detection shapes find.
- **coverage 94.1%** (64 of 68) — of everything a lab implements, how much the
  vocabulary can name at all.

On 2026-11-22 both denominators fell by one, because a fixture entry expected
Ed25519 of a lab that does not implement it. Recall's numerator did not move
(57/65 → 57/64). Coverage's numerator fell with its denominator (65/69 → 64/68)
because coverage's numerator **is** recall's denominator — the count of
in-vocabulary implementations. So recall rose without the scanner finding anything
new, which is exactly the shape to be suspicious of — the reason it is not the
suspicious case is in the Today paragraph, and it is that a source review had
ruled the credit out two weeks earlier.

The fixture is grown **as the work goes, not when the gate is in reach** — one
assembled to clear a threshold measures the threshold. It went 12 → 20 labs
before any of the fixes below, and recall fell 92.6% → 91.1% on the larger
sample, which is what an honest extension is free to do. Round 2 also changed the
sampling method to sha1(slug) order, because the original interval sampling is
not stable under growth: change the count and every pick moves, so a bigger
fixture would not contain the smaller one.

It measures recall, **not precision**: the fixture is a verified subset, so a find
it does not name is outside its scope rather than wrong. Precision comes from the
other direction — sampling anchors and reading the lines they point at.

**The gate criterion is written down instead of re-argued:** the chip rule may
become a failing check at **recall ≥ 88% over ≥ 20 fixture labs**, with every
known miss class closed or explicitly exempted — all three conditions, checked by
the tool, because reporting MET on the two that are easy to compute would be the
same quiet substitution this whole apparatus exists to catch.

**The bar was 95% and moved to 88% on 2026-09-24, and the reason travels with the
number.** 95% was set before anyone had looked at what the misses actually were.
Measuring them showed the residue is labs whose source never writes the
algorithm's name in executable code — a class no name-based scanner can close
without reading comments as implementations, which would hand back the very false
claims four cards were just corrected for. It is a bar changed because the
measurement taught us something, not because a run would not pass; from outside
those look identical unless the reason is recorded, so it is recorded in
`catalog-recall.js` beside the constant. **The floor moved with it to 88%: raised
when recall improves, never lowered again. Moving it a second time is the
maintainer's call, not a tool's and not an agent's.**

Today: **recall 89.1% (57 of 64), 21 labs ok, all five miss classes resolved —
MET,** and `catalog-recall check` exits 0 in the daily fleet job. **The floor was
NOT moved and the baseline was NOT re-recorded to get there**, which is the part
that matters, because both were available and both were refused.

This line read 87.7% and NOT MET from 2026-11-20 to 2026-11-22, and what cleared
it was a correction to the FIXTURE's own expectation rather than anything about
the scanner. The entry for `crypto-lab-frozen-heart` expected Ed25519 and its own
`how` note said why — "imports RistrettoPoint and ed25519 from @noble/curves" —
and both halves of that had become false: `group.ts:22` imports only
`ristretto255`, `RistrettoPoint` at `:27` is a local alias, and no Ed25519
signature operation exists in `src/`. A source review had already ruled the credit
out on 2026-11-09. So the fixture and the review disagreed and the review was
right; removing the expectation takes the denominator to 64 and recall to 89.1%,
above the unchanged 0.88. **Note what this does and does not settle: it restores
the coincidence of the two numbers rather than separating them.**

The red it replaced was itself honest, and the reason is still worth carrying.
**The lost find was removed BY A PERSON:** kem-trap's Fujisaki-Okamoto transform,
ruled out on 2026-11-09 — the pin's own note records that the derivation HAD
anchored it, at `src/ui/lab.ts:16`, and that the credit was removed because no
executing line names the transform. So recall was charged for a decision the owner
made, which is the measurement working rather than the scanner losing anything,
and the run says so in those words instead of asserting "something that used to be
found is no longer found".

Every one of the seven current misses is classified from the scanner's own output
and the pin table: **1 reviewed removal, 6 in declared exempted classes, and NONE
in the only class that might be a detection gap (`not-named`)** — 3 comment-only
(accumulator RSA, commit-gate P-256, ggh-trapdoor Babai rounding), 2
reference-only (hqc-timing-break Repetition code, air-stream AES-CTR), 1
protocol-partial (blind-hello TLS 1.3). The removal is kem-trap's. Frozen-heart's
Ed25519 was the second removal while the fixture still expected it; it is now no
miss at all, because nothing expects what the lab does not implement.

**The floor is NOT raised to 89.1%, and that is a reading of the rule above rather
than an omission.** "Raised when recall improves" is about the scanner improving;
here the numerator never moved and a false expectation left the denominator. A
floor lifted on a removal would make the next honest fixture extension fail, which
is the reverse of what growing the fixture is for. Raising it is the maintainer's
call, as moving it always is.

**The mechanism defect that red exposed is FIXED as of 2026-11-23, and both gates
now hold at once.** `check` used to gate on an absolute bar alone, so it could not
express a DROP: it stayed red for as long as recall sat under the bar, whatever
moved, including a find a person deliberately ruled out. One constant was doing
two jobs and its own first line admitted it — *"the floor a regression is measured
against, and the bar the gate is set at"*.

```
FLOOR    88%     an absolute bar. Below it fails, whatever the history.
DROP     57/64   the last recorded measurement. Below it fails, however far
                 above the floor it sits.
```

Both are checked, both are printed on every run — passing runs included, because
the reason they came apart unnoticed is that only one was ever printed. **Keeping
the floor absolute is what answers #532's own objection:** a baseline that is the
*sole* gate is a number a re-record can move, and a re-record is cheaper than a
scanner fix. That is why #519's "make BASELINE the only gate" was closed unmerged
on 2026-11-22 and this is not it — a re-record can lower what the drop gate
compares against and still cannot take recall under 88% without failing.

A re-record carries `previous`, `why`, `on` and `where`, so it is legible as a
re-record rather than as a measurement. The failure text names the one wrong
remedy — re-recording the baseline to clear a DROP — because it is the cheapest
one available. One test per gate, each being the case the other gate cannot
catch: above the floor but dropped must fail, below the floor with no drop must
fail (`tests/catalog-recall-two-gates.test.cjs`). The older assertion that
*"nothing may gate on the baseline"* is now wrong and was changed rather than
deleted, with the reason in place, in `tests/catalog-recall-drop.test.cjs`.
Moving the 88% bar remains the maintainer's call, not a tool's and not an agent's.

Met was permission, not obligation, and that still holds for the gate: turning
the chip rule into a failing check would redden CI on the 23 chips across 19 labs
it still flags, so dispositioning those comes first and the decision is the
maintainer's.

**Those 23 have now been dispositioned, in `audits/CHIP-DISPOSITION-2026-10-20.md`,
by reading each lab's source for the OPERATIONS rather than for the name. The
result argues against switching the gate on: NONE of the 23 is a demonstrable
card defect.** Twelve name something the lab really implements where no anchor is
derivable — `rsBerlekampMassey` does not contain the string "Reed-Solomon", and
`crypto-lab-accumulator` turned out to carry a real RSA accumulator (`modPow`
×13, `hashToPrime`) behind a card credited only with a Merkle tree. One is a
granularity mismatch (`AES-256-GCM` against a credited `AES-GCM`), one a
primitive executed by a dependency (`bcrypt-forge` runs the real EksBlowfish
schedule inside `bcryptjs`), and three are honestly qualified in words the marker
vocabulary does not contain — `Shor Estimates` names a fidelity in plain English
and `estimates` is not in the list.

**The finding with the longest reach is a limitation of the rule, and it was
reached by getting it wrong first.** Judging each flagged chip ALONE — which is
what the tool does — produced six cards that looked like they claimed
constructions they do not build. Reading the whole chip SET, which is what a
visitor reads, overturned five: `zk-arena` already chips **Comparison** beside
`zk-STARK`, `isogeny-gate` chips **Castryck-Decru** beside `SIDH` (the attack
that broke it, discussed in the same source file that implements CSIDH), and
`pq-families`' flagged `Isogeny` is one of five sibling FAMILY names. So **a
card's marker is frequently a different chip in the same set, and a per-chip rule
cannot see it.** That applies to every future card, not only these three, and it
is the question to settle before the gate rather than after.

**Do not clear class A with reviewed anchors.** It looks like the established
mechanism and it is the one route that must not be taken: an anchor resolves only
if the term is named on the line, by the path, or by a declared structure, and
none of those twelve implementation lines name their algorithm. The only lines
that would resolve are the COMMENTS — and crediting an implementation to a
comment is exactly what this file refuses, since closing that class by reading
comments as implementations "would hand back the very false claims four cards
were just corrected for". The honest options are a declared entailment relation
(CKKS and BFV *are* RLWE schemes; HQC's decoder *is* concatenated RS + RM; GGH
decryption *is* Babai round-off) or a named exemption of the kind NOT-SCANNED
already has.

Five classes, in `catalog-recall.js` with what closes each:

- **vocabulary** — CLOSED ON THE SAMPLE, and **the sample was never the fleet**.
  This read "CLOSED for the sampled labs by `catalog-evidence.js gaps`" until
  2026-09-29, which was true and was read as more than it said. `gaps` is a
  REPORT someone has to open, and the claim rested on 20 labs. An audit of
  Chinese-standard coverage then found **ZUC absent from the vocabulary
  entirely**: `crypto-lab-air-stream` hand-rolls it in `src/zuc/zuc.ts`, depends
  on `@li0ard/zuc` and chips `ZUC`, and because no term could NAME it the card
  was **neither credited with it nor judged by the chip rule** — invisible in
  both directions, on a lab the sample never reached. A missing term is not a
  neutral absence; it is a card whose strongest claim nothing is checking.
  What closes the class is a CHECK rather than a sample: `node
  tools/catalog-sync.js vocab` (folded into `catalog-sync check`) fails on any
  chip no term names whose lab **depends on a package of that name**, across all
  208 cards. It also fails a term whose own NAME does not match its own pattern
  — SM2, SM3, SM4 and ARIA were all in that state, so the chip rule silently
  judged none of those cards — and any alternative that credits an algorithm on
  a **package name alone**: `\bsm-?crypto\b` on SM2 did exactly that, and
  `crypto-lab-world-hashes`, which imports only `sm3`, was published as
  implementing SM2 with the import line as its anchor. On its first run the
  check found a second real gap, **Kupyna**, by the same evidence. The
  dependency-backed rule is the one that fails; "every chip must resolve" was
  measured first and rejected (400 distinct chips match no term across 191
  labs, almost all concepts like `Lattice` or standards like `FIPS 203`), and
  the module-backed variant (73 findings) is a report, not a gate. The three
  non-algorithm survivors are declared in `tools/catalog-chip-exempt.json`.
- **protocol-identity** — PARTLY closed by the `protocol` shape, which fires when
  a lab declares **two** of a protocol's own message structures with no dominant
  non-verb prefix; four labs qualify. **The residue is EXEMPTED, not chased.** A
  lab naming only one — `blind-hello` builds real TLS ClientHello structures and
  names no second TLS message — is recorded as `protocol-partial` and treated by
  the chip rule as no finding: a shape that declines to claim must decline to
  accuse, or the scanner's caution becomes the card's fault.

  **Do not reopen this by writing a looser shape.** Three were tried and each was
  measured: substring matching on structure names gave 38 findings that were
  mostly nonsense (`Envelope` put OPAQUE on an ECIES lab, `LeafNode` put MLS on
  an LMS hash tree); single-structure matching claimed TLS for an SSH lab and for
  an SRP file whose author borrowed the name; two structures with a *unanimous*
  prefix still passed `pake-gate`. And keying on the repo slug — the obvious idea
  — would have had `crypto-lab-hqc-timing` claiming HQC, which is the exact false
  claim four cards were just corrected for. A rule that invents an HQC claim is
  worse than one that misses blind-hello's TLS. The variants and what each
  produced are in `catalog-recall.js` under `doNotReopen`, printed on every run.
- **unnamed-implementation** — IRREDUCIBLE, the real ceiling, and now **named
  and exempted the way NOT-SCANNED is**. Five of the six current misses are labs
  that compute an algorithm and never write its name in executable code:
  `commit-gate` does P-256 arithmetic and names the curve only in a comment
  beside it. `catalog-evidence` records this as `comment-only` — the name is in
  this lab's own **code files** and never in anything that executes — and the
  chip rule treats it as no finding, so no accusation. **The boundary is narrow
  on purpose: a name in a README or a UI STRING does not exempt**, because that
  is a lab talking about an algorithm rather than code annotated with it.
  Including strings was tried and took the rule from 28 violations to 1, since
  these labs build their interfaces out of template literals full of algorithm
  names. With comments alone it removes four genuine cannot-tell cases and leaves
  the rule its teeth.
- **non-typescript** — handled by NOT-SCANNED and exempted by the rule.
- **vendored** — an anchor into a minified line proves nothing, so these are
  unjudgeable rather than absent.

`catalog-recall.js check` runs daily and fails on a DROP below the floor, so a
scanner change that quietly stops finding things turns something red.

