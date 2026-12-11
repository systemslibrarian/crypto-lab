# MAC Race research handoff

This packet preserves proposed implementation guidance, independently executed mathematical checks, and bounded adapter observations for MAC Race. **It does not certify the MAC migration, an actual Python browser run, the full acceptance suite, source mutation kills, CI, or a live deployment.** No production repository was edited while preparing it.

The reviewed MAC baseline is `4007cb2acdf951bfba677b649f1ef6d48cad4886`. Its existing shared pin is Hidden `5e4c197cf13d8850582e452347d2b7e61b08a0f8`; the reviewed migration API is Hidden `b70969fc88ded0ca8c983a9d1874f720072fbbd8`. Full public source URLs, Git blobs, byte lengths and SHA-256 hashes are in [source-references.json](source-references.json). They identify research inputs, not served builds.

## Read in this order

1. [Migration boundaries](mac-compatibility-proposal/migration-review.md): exact oracle/return schemas, synchronous legacy `attack` decision, 16 browser versus 14 kit games, fixture routing, generation, runtime traps and mutation owners.
2. [Replay repair](mac-compatibility-proposal/replay-repair.md) and [proposed patch](mac-compatibility-proposal/replay-normalize.patch): an existing lecture adapter representation bug, reproduced at both shared pins; no crypto change.
3. [Historical statistical plan](mac-statistical-proposal/README.md): preserves all 196 decisions and 39,414 games. Its statement that A6/A8 control bounds were not yet supplied records the earlier state; the next two documents supply the later mathematical review without rewriting that history.
4. [A6/A8 fresh-origin proof](mac-control-bound-review/README.md), then [control-model supplement](mac-control-supplement/README.md): exact source indices and explicit ideal-model qualification.
5. [Tab integration summary](tabs-summary.md): the already proposed ten-pane navigation and the original gates that must survive it.

## What was actually executed

| Evidence | Observed scope | What it does not establish |
| --- | --- | --- |
| `mac-statistical-proposal/statistical-plan.json` | Exact rational binomial tails, independent log-gamma/geometric cross-checks, fixed endpoint/power calculations | No actual MAC trial batch |
| `mac-statistical-proposal/acceptance-review.json` | 45 pure proposed-helper arithmetic/branch checks against independently generated Python values | No browser, oracle or acceptance cohort |
| `mac-control-bound-review/independent-results.json` | 1,536 exhaustive small-field A6 cases, 4,096 separate A8 index/equation cases, exact bound evaluation | No product import, actual AES test or general DCM security theorem |
| `mac-control-supplement/model-results.json` | Exhaustive small-field permutation/hash calculations and the conservative complete-family ideal-model arithmetic | No quantified real-primitive hybrid gap |
| `mac-compatibility-proposal/replay-observed.json` | 24 actual source-adapter cases with Node WebCrypto: 16 lecture M2 cases across both shared pins and eight original raw/CMAC cases | No Pyodide/browser transport execution |
| `mac-compatibility-proposal/native-replay-observed.json` | Eight actual baseline native Python M2 bytes/list cases, all replay losses | No migrated native kit or CLI cohort |
| `mac-compatibility-proposal/mutation-anchor-review.json` | All ten existing challenge mutation cases have exactly one literal source anchor at the reviewed snapshots | No mutant build, owned assertion failure, restoration or kill |

The eight ordinary-array lecture queries in the actual adapter probe incorrectly win when their byte-identical queried message and valid tag are replayed. Typed-byte queries lose. The original adapter and native Python adapter reject both representations. The shared game-kit is byte-identical at the two pins, so the defect already exists in the lecture adapter. The proposed normalization enforces its existing freshness contract; it does not add a new probabilistic claim.

The predefined A8 lower-tail family is `4.41724020465346e-8`. The conservative complete-family **keyed-ideal** total is `4.4172402046534615188941154642258785e-8`, with all non-binomial contributions about `1.6815740562100528e-34`. For real primitives, the statement remains that ideal total **plus the unquantified applicable hybrid advantage**. Student intervals remain 95%; acceptance is separate, fixed in advance, one-sided for lower-bound A8, and has no adaptive retries or swallowed errors.

## Provenance and exact bytes

All listed historical JSON receipts are copied byte for byte. `manifest.json` records each packet file's SHA-256 and byte length, plus the original byte-identical evidence mapping. It excludes itself to avoid a self-reference. `verify-manifest.py` checks the complete packet inventory and hashes; optional source checkout arguments also verify the pinned public Git objects.

The historical arithmetic receipt contains one scratch helper pathname. It is retained unchanged as provenance and is **historical/nonportable**, not a public dependency or a private provider identifier. The two `.executed.*` scripts likewise preserve their original executed source bytes, including their historical local setup. Use the separate portable variants for a new run. Their relocation changes are not represented as old observed executions.

No raw paper, private catalog identifier, provider response, account data, generated source-module tree, or Hidden mutation/runtime log is included. Public repository source is referenced by immutable URL/hash; the replay harness reads it from supplied Git checkouts rather than publishing a vendored source snapshot. The existing `pinned-game-kit-origin.json` is only public repository provenance.

## Reproduce without overwriting historical evidence

The pure calculators use Python's standard library. Run them into a **new** directory:

```sh
python3 rerun-math.py /absolute/new-mac-math-output
```

The proposed-helper review requires Node with `stripTypeScriptTypes` (the observed run used Node 24) and a checkout with the reviewed Playwright assertion package installed. It runs no browser:

```sh
node mac-statistical-proposal/review-acceptance-portable.mjs /absolute/checkout-with-playwright /absolute/new-arithmetic-receipt.json
```

The JavaScript adapter reproduction needs Git objects for all three exact commits in the supplied two checkouts, Node with native TypeScript stripping, and Node WebCrypto. It creates stripped temporary modules and a new receipt only in the new output directory:

```sh
node mac-compatibility-proposal/replay-repro-portable.cjs /absolute/mac-checkout /absolute/hidden-checkout /absolute/new-mac-replay-output
```

The native reproduction needs Python with `cryptography`; it copies only the pinned baseline Python source into the new scratch directory and calls the actual game adapter:

```sh
python3 -B mac-compatibility-proposal/native-replay-portable.py /absolute/mac-checkout /absolute/new-native-replay-output
```

These portable adapters were prepared after the historical runs. Their new receipts must retain their own observed scope; do not merge a rerun or new deployment into the old evidence. Do not run the historical scripts in place if doing so would overwrite the preserved receipt.

## Next implementation boundary

Only the implementation owner should apply reviewed changes to the repositories. Preserve all existing exercises, primitive/KAT/vector bytes, independent test roles and original mutations. Add the missing native/public-adapter coverage, enforce list/bytes freshness, integrate the real shared runtime and renderer, then run ordinary gates and clean-commit source mutations with their own actual records. Completion still requires the exact deployed assets, real base-path Python execution, legacy anchors, visible readings and hub/corpus evidence. Nothing in this packet substitutes for those gates.
