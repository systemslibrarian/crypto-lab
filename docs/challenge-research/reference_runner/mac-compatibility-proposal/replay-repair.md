# Existing message-replay contract: minimal MAC lecture repair

Status: **proposed only**. No production repository file is modified by this packet. Baseline MAC commit: `4007cb2acdf951bfba677b649f1ef6d48cad4886`.

## Actual bounded observations

`replay-observed.json` records 24 direct calls to the actual source adapters using Node WebCrypto. Sixteen exercise M2 with weak/sound and both query/answer representations, under each of the actual pinned shared game-kit (`5e4c197cf13d8850582e452347d2b7e61b08a0f8`) and proposed release (`b70969fc88ded0ca8c983a9d1874f720072fbbd8`). Every one of the eight ordinary-array tag queries wins when the exact queried message and its valid tag are replayed. The eight typed-byte cases lose correctly. The remaining eight cases exercise the original raw-CBC/CMAC adapter; all replay forms lose correctly. The shared game-kit files are byte-identical (Git blob `addf58dc9ce61e08329debc959bdc2990a84781e`). This is an existing lecture adapter defect, not a regression in the new shared release.

`native-replay-observed.json` records eight actual baseline native Python M2 calls (weak/sound; bytes/list query; bytes/list answer). All lose correctly. Its freshness comparison already normalizes the saved argument with `read_bytes`.

The ordinary JavaScript array is the accepted host representation corresponding to a serialized Python list. These are adapter-level observations, **not a claim that Pyodide transport was executed**. Fresh randomly generated keys and the actual crypto functions were used. No fake oracle, product build, browser suite or repository edit was involved.

## Cause and exact proposed repair

The generic lecture `forgeryGame` accepts both typed bytes and ordinary arrays by passing the query to `readBytes`. The shared log retains the original accepted argument shape. The current freshness guard tests `instanceof Uint8Array`, so an accepted ordinary-array query is excluded from the byte-equality check.

`replay-normalize.patch` changes only the freshness comparison to normalize every logged `tag` argument with the **same existing message rule** before comparison. All logged successful tag arguments have already passed this rule. It does not change any MAC computation, tag size, accepted input, query budget, parser contract, vector, attack or numerical target. It enforces the already stated contract: byte-identical queried messages lose, regardless of accepted representation.

Do not globally convert wire arrays into bytes: multi-argument calls such as `encrypt(seq, message)` and `resume(digest, processedBytes, suffix)` intentionally contain mixed types.

The proposed deterministic unit regression keeps the existing replay test and adds all five query-using M2–M6 adapters, both variants, and both query/answer representations (40 comparisons). M1 has a zero-query budget and is therefore covered by its existing refusal test. The proposed regression is not recorded as executed here.

## Production browser and mutation ownership

After the Python migration, add an actual visible-editor test such as:

```python
def forge(oracle) -> tuple[bytes, bytes]:
    message = bytes([0x23] * 16)
    tag = oracle.tag(list(message))
    return message, tag
```

Its complete batch must produce zero wins and the replay verdict; a bytes query must give the same verdict. Run the legacy JavaScript array equivalent on the test-only dual-language fixture. Retain the original adapter's eight representation checks. An appropriate new source mutation owner is this lecture replay regression: replace the repaired freshness expression with the old typed-only guard (or remove the freshness check), require a successful mutant build and an actual owned assertion failure, then restore and rerun. The existing original-game freshness mutation targets another adapter and cannot by itself prove this fix.

## Return-schema compatibility boundary

The b709 browser bootstrap converts a **named `forge` two-tuple of bytes** to the existing message/tag record. It leaves legacy `attack` structured results intact. The shared native `Game.play` has no equivalent entry-name tuple conversion; the baseline MAC native parser accepts records only. A new message/tag Forge game using that tuple signature would therefore need an equivalent native entry adapter before declaring browser/kit parity. The parent has selected a narrower migration for MAC’s existing exercises: retain their published `attack` dictionary contracts, use synchronous oracle calls and explicit executable return annotations, and state the dictionary schema in the UI. This avoids silently changing message/tag, ciphertext, or sequence contracts. The current native list-query replay comparison itself needs no change. The browser snippet above illustrates a prospective canonical Forge bridge test; for MAC production, retain `def attack(oracle) -> dict[str, bytes]:` and return `{"message": message, "tag": tag}` instead.
