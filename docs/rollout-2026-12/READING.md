# Further reading pass: real research papers by DOI

The owner built a Master Catalog of about 62,700 papers for these labs and wants every lab's Further reading to
point students at the research itself: the papers that introduced the construction, and above all the attacks,
cryptanalysis and implementation breaks that the lab teaches. An earlier pass added mostly standards (RFC, FIPS)
and construction papers and left attack papers out on purpose. This pass fixes that. These are published,
peer-reviewed papers; citing an attack paper in a teaching lab is ordinary scholarship.

## One format in every lab (the owner asked for this)

Every lab ends this pass with its Further reading kept exactly the same way:

- `src/reading.json`: the only place the list lives. An array of records, in reading order, each with `label`,
  `citation`, `doi` (or `null` plus `officialSource`, `linkLabel` and `noDoiReason` for a source without a DOI),
  `catalogId` (the Master Catalog id, when the paper is in it), `checkedUtc` (YYYY-MM-DD) and `note`.
- `src/related.json`: the related labs for the Related demos block that follows Further reading (see PAGE-STANDARD.md).
- `scripts/reading-sync.mjs`: a byte-identical copy of `<S>/reading/standard/reading-sync.mjs`. Copy it over
  whatever version the lab has; never edit it. It writes the list into README.md and index.html between the markers
  `<!-- BEGIN GENERATED FURTHER READING -->` and `<!-- END GENERATED FURTHER READING -->`, with one standard intro
  sentence, and the related labs between `<!-- BEGIN GENERATED RELATED DEMOS -->` and `<!-- END GENERATED RELATED DEMOS -->`
  right after it. If the page or README is not at those paths (a nested app, a second README at the repository top), list the
  files in package.json as `"readingTargets"` (see the comment at the top of the script).
- `package.json` scripts: `"reading:write": "node scripts/reading-sync.mjs write"` and
  `"reading:check": "node scripts/reading-sync.mjs check"`, and the `build` script runs `npm run reading:check` first.
- The page section: the generated `<section id="further-reading">` block in index.html, outside `<main>`, after it and
  before the page footer. If the lab draws its footer or its whole page in TypeScript so that a static block cannot
  stand there, render the section in TypeScript from `src/reading.json` with exactly the markup the script makes (copy
  it), keep the README target, and say so in your report.
- `docs/doi-verification.json`: one record per DOI entry (see step 6).

Labs that keep the list anywhere else (in TypeScript, or written by hand into index.html or README.md) are converted:
move every entry, with its text unchanged, into `src/reading.json`; delete the old list code and data; add the
script, the package.json scripts and the markers; run `npm run reading:write`. Point the lab's reading tests
(`src/reading.test.ts`, `e2e/reading.spec.ts`) at the JSON or at the generated section instead of the deleted code;
keep every check they made. The page must look the same apart from the list's new entries and the intro sentence.

## Your job for one lab

1. Read the lab: README.md, the page (index.html and the exhibit sources), and the Challenge card if it has one
   (src/student-challenge.ts). Write down in one line each: what the lab builds, which attacks or failures it shows,
   and what the Challenge asks.
2. Find how its Further reading is made. Most labs keep it in `src/reading.json` and generate the page section and the
   README list with `scripts/reading-sync.mjs` (`npm run reading:write`, checked by `npm run reading:check`). Others keep
   it in TypeScript (src/main.ts or a reading module) with `src/reading.test.ts` and `e2e/reading.spec.ts`, or in
   index.html between markers. Some have `docs/doi-verification.json` with one record per DOI. Follow the lab's own
   format; then bring it to the one format above.
3. Choose papers. Your candidates are in `reading/cand/<lab>.json`: the lab's row of the catalog's Unit Needs tab
   (`attacks shown`, `unfilled needs`: need_origin, need_break, need_update, need_vectors) and the catalog papers routed
   to this lab, best first. Also search the whole catalog, because classic papers are often not routed:
   the sqlite3 command is not installed, so use Python:
   `python3 -c "import sqlite3; c=sqlite3.connect('<S>/reading/catalog.sqlite'); print(c.execute(\"select id,year,title,doi,type,slugs from papers where doi like '10.%' and (title like '%padding%' or authors like '%Vaudenay%') limit 20\").fetchall())"`.
   Aim for these, in this order, only where they fit this lab:
   - the attack or cryptanalysis papers behind each attack the lab shows and behind its Challenge (usually 2 to 4);
   - the original paper of the construction, if the list does not already have it (1);
   - one implementation or side-channel attack paper, when the lab covers implementation, timing, faults or power;
   - one survey or SoK, when a good one exists and the lab is broad.
   Keep every correct existing entry (standards included). The finished section should hold about 5 to 8 entries, and
   at least 2 research papers that are not standards (RFC, FIPS, SP). Do not pad: a paper that a student of this lab
   would not learn from does not belong, however famous. Prefer the published version's DOI over an arXiv or ePrint DOI
   (10.48550/...); use a preprint DOI only when no published version exists.
4. Check each new paper before you add it, with OpenAlex (the only bibliographic host that works here):
   `curl -s "https://api.openalex.org/works/doi:<doi>"`. The title, year and first author must match the catalog row.
   Read the abstract (`abstract_inverted_index`; rebuild the text) to confirm the paper says what your note will say.
   Never add a paper whose DOI OpenAlex does not know, or whose title differs. doi.org, Crossref, publisher sites and
   most ePrint PDFs are refused here: do not try other hosts. Send no personal details in any request.
5. Write each entry in the lab's format. Label: a short role ("Padding-oracle attack on CBC", "Original Poly1305
   paper"). Citation: authors, title, venue, year, as the existing entries do. Note: one plain sentence saying what the
   student will find there and how it connects to this lab ("Recovers the plaintext of CBC ciphertexts from padding
   errors alone, the attack of Exhibit 3 and the Challenge."). Do not claim more than the abstract supports. No emojis,
   no hype words. If the section has an intro sentence that says it lists only construction papers and specifications,
   leave it: the standard script brings its own intro sentence.
6. Records: if the lab has `docs/doi-verification.json`, add a record for each new DOI with the same fields as the
   existing records where you can fill them (doi, title, authors, year, venue or publisher, catalogId, citation,
   checkedUtc). Use `"metadataSource": "https://api.openalex.org/works/doi:<doi>"` instead of the Crossref fields,
   which cannot be fetched here. If a field cannot be filled, leave it out rather than invent it.
7. Tests. Run `npm run reading:check` (if it exists), `npm test`, `npm run build`, and the browser specs that touch the
   reading section (`e2e/reading*.spec.ts`, and any claims or accessibility spec that names further-reading), through
   `<S>/bin/labrun <repo> npx playwright test <files>` (never `heavy labrun`). A test that pins the reading list (a
   count of DOIs, an exact list or order) may be updated to the new list; say exactly which and why. Change no other
   test. Fix any failure you caused.
8. Commit locally on main, one commit, staged by explicit path, message: "Add research and attack papers to Further
   reading" plus a short body listing the papers added (DOI and one-line role), any entry removed and why, and the
   tests run. End with the two attribution lines given in your prompt. Never push, never branch.

## Limits

- Change only the reading data, the generated reading blocks (by running the generator), the files of the one format
  above (the script, package.json scripts, markers, the old list code you remove), docs/doi-verification.json and
  tests that pin the reading list or read the old list code. Nothing else in the lab.
- Never touch `.github/`. Never weaken a test. No personal names of the lab's owner anywhere.
- If the lab has no Further reading section at all, create one in the one format (every lab has one). If its tests
  make the change impossible without changing other code, stop and report it as blocked with the reason.
- If main moved on GitHub while you worked (`git fetch origin main`), rebase your one commit and re-run the checks.
