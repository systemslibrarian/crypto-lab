# Challenge rollout checker

Run `node tools/challenge-check.js` from a full hub checkout. Add `--json path/to/report.json` to retain its machine-readable observations. The checker loads the complete coverage map and manifest and inspects every live site whose Challenge or Further reading is declared complete.

An exit code of zero can accompany **PARTIAL** during the rollout. That means the declared completed subset passed and the outstanding work remains listed. It does not certify the fleet. `node tools/challenge-check.js --final` additionally requires every required track to be complete, every decision to be resolved, and every required deployment to use the approved target release.

If the execution environment requires its supplied network proxy, set `CRYPTO_LAB_BROWSER_PROXY` to that proxy origin before running the command. The default launch is unchanged when it is unset. Chromium must trust the environment's supplied CA normally; the checker never disables certificate validation. This option changes transport only, keeps the canonical live URLs and every assertion, and records only whether a proxy was configured. Proxy addresses and credentials do not enter the report.

## Three independent tracks

The checker reports Challenge, Further reading, and Accuracy pass separately. All 302 mapped labs remain in the denominator, including Lattice Builder: the 269 in the immutable baseline inventory plus the post-baseline additions named in the checker's own `ADDITIONS` list (Predicate Gate and Circuit Gate, 2026-12-17; Quantum Link, Structured vs Unstructured Lattices, Random Planes, Structure Lens, Who Can Read This, How Strong Is a Password and Your Authenticator App, 2026-12-28; Inside SHA-3, 2026-12-29; Wiretap Channel, OIDC Login, Secure Software Updates, Timestamp Chain, Secure Aggregation, Code & Design Atlas, Storage Audit, Vault Recovery, Byzantine Broadcast, Advantage Lens, KDM Gate, Key Evolve, MDS Matrix Forge, Privacy Lens, GMW Gate, Poseidon Forge, Fair Exchange, Proxy Sign, Key Predistribution Grid, Key Hierarchy, Logic Lock, RFID Tag Break and 5G AKA, 2027-01-01). An addition must be absent from the baseline inventory, is never a recorded legacy implementation, and no manifest, map or inventory edit can add one. `NONE` exempts only the Challenge track; those labs still require reading and accuracy work. The 19 initially recorded implementations remain identifiable from the immutable baseline inventory and cannot be relabelled as unbuilt work.

The coverage document and `tools/challenge-manifest.json` must agree on every identity, ownership assignment, kind, level, and state. The manifest records the coverage file's exact Git blob ID. It cannot remove rows to make a check pass. Previous committed manifest versions also prevent a completed regression from being relabelled planned and prevent an immutable release from being repointed or deleted.

They also agree on every risk tier and tier basis. The checker reports the fixed denominator as Tier A, B and C counts; Tier C must equal `NONE`. Tier A records signature/forgery, key/secret-recovery, probability/bound or security-sensitive-claim treatment. Tier B records the remaining exact Challenge contracts. A link-only row keeps the tier of its substantive game while its direct owner supplies the oracle mutation evidence.

Use `in-progress` or `blocked` for a regression, with the precise problem recorded. A link-only lab points directly to a completed owning lab, with no chains or cycles. No pending or link-only card may carry an own-Challenge badge.

## Recording a completed deployment

Add an actual shared-package commit to the release registry only after its publication and verification. A release has a stable ID, the full `crypto-lab-hidden-bit` package commit, and an exact Pyodide version. Record each deployed lab's `componentRelease`; reading-only consumers use this field too. A later shared change gets a new release ID and an explicit migration that retains the previous records.

For each completed live track, record the actual navigation selectors and both Demo/Full-lab controls where present. An empty views list is appropriate only after confirming that the page has no such switch. An owning Challenge also records its applicable published legacy anchors and its final tab or exhibit selector.

`verifiedBuild` holds the reviewed lab commit and exact SHA-256 hashes of its served files. Include `index.html`, the emitted `assets/index-<hash>.js` entry for an owner, and the relevant shared/runtime chunks. Paths stay relative to the lab's Pages base. The checker compares the actual served bytes with these pins. A version label alone is not proof of the source package or deployment.

For Further reading, record the ordered Master Catalog Paper IDs and either each verified DOI with its Crossref check date or a stable official URL for a genuine no-DOI source. The shared renderer exposes `data-component-release` on its generated reading list. The checker requires that marker, the visible heading and entries, placement outside `main` before the footer, matching DOI text and destinations, and the exact pinned order in every applicable view.

Labs moved to the shared page layout (`docs/rollout-2026-12/PAGE-STANDARD.md`) generate the section from `src/reading.json` with the standard `scripts/reading-sync.mjs`, which writes no release or Paper ID markers. Record those labs with `"format": "page-standard"`, `"sectionSelector": "#further-reading"` and the digest of their `reading-sync.mjs`, which must be the standard file. Each paper then also pins its visible `label` and, without a DOI, its exact `linkText`. The live check requires the renderer's fixed intro, exactly the pinned labels in order, and in every entry exactly its own pinned link and text; the heading, placement and DOI rules are the same for both formats. A source without a DOI must say so, or be an `IACR ePrint <report>` link to that same report; only an entry labelled `Secondary explanation` is exempt. A DOI records the registry that was really used: `crossrefCheckedOn` or, for papers checked against OpenAlex, `openAlexCheckedOn`. Labs without a `format` keep the shared-package rules unchanged.

The initial/navigational Challenge checks require the shared heading, below-hero callout, control order, kind and level, Python default, real textarea, polite result status, exact release markers, fixed exceptions, and working new/legacy anchors. Navigation must not download Pyodide before Run. Link-only callouts are checked on initial load and in each applicable view, followed by their owning live panel.

## Batch research and deployment checks

Each research batch has one JSON source packet listing every selected DOI or official no-DOI source. Run it once with:

```sh
node tools/crossref-batch-check.js docs/challenge-batches/<batch>-sources.json \
  --json docs/challenge-batches/<batch>-crossref.json
```

DOI rows pin the expected Crossref title, ordered authors, venue, volume, issue, pages and year. A genuinely absent Crossref field is explicit in `crossrefMissing`; a non-DOI row uses an HTTPS official URL and records how the official metadata was checked. The command retries transient Crossref failures, fails on metadata drift and writes the API record it actually observed.

After the batch's individual clean commits are pushed and the manifest pins the resulting builds, one deployment file lists each stable ID, tier and exact 40-character lab commit. Wait for and verify all Pages sites in one run:

```sh
node tools/challenge-batch-check.js docs/challenge-batches/<batch>-deploy.json \
  --wait-minutes 20 --json docs/challenge-batches/<batch>-live.json
```

The batch check uses one browser and retry window, exercises the same page/navigation/reading assertions as the fleet checker, and hashes every declared file below the lab's Pages base. It requires final Challenge, Further reading and Accuracy states appropriate to the tier. It does not narrow or replace `challenge-check.js`; rerun the canonical whole-fleet command after batch bookkeeping.

## Accuracy findings

A completed accuracy pass has one explicitly marked section and one complete disposition table in `docs/accuracy-findings.md`:

```markdown
<!-- accuracy-lab: stable-lab-id -->
## Lab title

| Finding | Claim / location | Paper / section | Disposition | Resolution |
|---|---|---|---|---|
| F1 | Checked claim and location | Paper ID; DOI; section/page | fixed | commit: FULL_40_CHARACTER_SHA |
| F2 | Checked claim and location | Paper ID; DOI; section/page | no-change | reason: Explain why the source supports the claim. |
| F3 | Unresolved discrepancy | Paper ID; DOI; section/page | blocked | decision: State the exact decision needed. |
```

The example commit placeholder is not valid evidence. Every actual fixed row needs its full fixing commit. Empty sections, provisional rows, missing reasons, and duplicate or supplementary finding tables cannot support a completed declaration. A final blocked finding remains an outstanding decision and prevents overall fleet completion; retain the map's Accuracy state as blocked while that decision is unresolved.

## Verified discovery

The catalog's Challenge badges, **Has a Challenge** filter and `/teach/` groups are generated from the same verified owning set. Completed declarations alone cannot publish a badge. Pending, legacy and link-only entries remain outside that set.

After changing a completion declaration, map, manifest, release/build pin or checker, run the full live command from a full checkout:

```sh
node tools/challenge-check.js --json docs/challenge-verification.json
```

The canonical report must contain the actual observation time, all269 map rows, zero required failures, and a successful live observation for every claimed-complete Challenge or reading site. It binds the exact manifest SHA-256, map Git blob, checker SHA-256, owner release, and each reviewed served-file hash and lab commit. The generator rejects an absent, stale or incomplete report when any owning Challenge is declared complete. A successful **PARTIAL** report permits discovery of its verified completed subset while keeping every outstanding lab visible in the rollout report.

Generate the pages only after recording that report: run `node tools/teach-build.js`, `node tools/findability.js`, `node tools/tools-sync.js`, then `node tools/knowledge-map-sync.js write`. The knowledge map runs last because it pins the final catalog bytes. The support module `tools/challenge-discovery.js` shares this selection between the catalog and teaching generator. Its deterministic generation can run in an ordinary shallow CI checkout; the report-producing live command still requires the full history and checks previous manifests.

The discovery unit tests exercise evidence binding and exclusion rules. The browser tests exercise filter composition, keyboard and narrow-screen use, real card-title preservation, empty states, direct Challenge links and teaching groups using explicitly synthetic fixtures. Those fixtures never become production completion evidence.

## Verification and maintenance

Run `node --test tests/challenge-check.test.cjs` after changing the checker. Its fixtures exercise the complete denominator, independent states, ownership, release history, view metadata, build pins, DOI correspondence, and final finding dispositions. Synthetic fixture commits and DOM observations never enter the production manifest.

The checker supplements the required per-lab unit, known-answer, Python, browser, accessibility, source-mutation, deployment, and live-runtime checks at the row's recorded tier. It does not replace them. Tier A retains per-condition mutations; Tier B mutates the oracle's win/lose check once and uses one accessibility configuration; Tier C has no Challenge gate. Shared panel/Worker/timeout/sharing/accessibility/reading behavior is tested and mutation-checked in the shared package rather than repeated in every consumer. Run the checker alongside the rollout's required corpus-sync and deploy-sync gates after each batch. Keep source selection, mathematical derivations, observed tests, and deployment evidence in the lab and rollout records.
