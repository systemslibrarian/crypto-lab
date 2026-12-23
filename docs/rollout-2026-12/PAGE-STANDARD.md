# One page layout for every lab

The owner wants every lab to look and read the same way (2026-12-23). Model: the top of Hidden Bit. Order of the page,
top to bottom, with nothing else between these parts:

1. Top bar (`header.cl-topbar`), as now (audits/_MASTER-TEMPLATE.md section 3.0).
2. Hero (`.cl-hero`: title, sub-line, one-sentence description, "Why it matters" box), section 3.1 of the template.
3. Challenge callout (`.challenge-callout`), when the lab has a Challenge.
4. Exhibit strip: every exhibit, numbered 01, 02, ..., then Challenge last when there is one.
5. The exhibits (and the Challenge panel last).
6. Further reading: generated from `src/reading.json` (see READING.md).
7. Related demos: generated from `src/related.json` (see below).
8. Scripture footer, the last visible thing on the page, exactly:
   `So whether you eat or drink or whatever you do, do it all for the glory of God. — 1 Corinthians 10:31`

A lab may keep its own colours, fonts and accent. It may not change the order, leave a part out (except the callout
and the Challenge entry in a lab with no Challenge), or put anything between parts 6, 7 and 8. Content that belongs to
the exhibits, such as a scope note or a "Where this lesson stops" list, stays at the end of `<main>`, before part 6.
The parts 6 to 8 share `<main>`'s column (same left edge and width): wrap `<main>` and them in one column element if
the lab's column rule sits on `<main>`. Anything that sat in
the old footer besides the verse (assurance links, licence, source links) moves to the end of the last exhibit or into
Related demos' neighbour paragraph inside the footer, above the verse: `<p class="footer-links">...</p>`.

## 4. Exhibit strip

Same look in every lab: one row of equal cells on a desktop, a grid of two or three columns on a phone (never sideways
scrolling), each cell a small number above a short title, the current one underlined in the accent colour.

- A lab with tabs (one exhibit visible at a time) keeps its tab semantics (`role="tablist"`, buttons `role="tab"`,
  `aria-selected`, `aria-controls`, arrow keys, Home, End) and puts the class `exhibit-strip` on the tab list and
  `exhibit-strip-item` on each tab. Clicking a tab shows its panel and scrolls the panel's top just under the top bar.
- A lab with sections (all exhibits on one long page) gets a jump menu with the same look:

```html
<nav class="exhibit-strip" aria-label="Exhibits">
  <ol role="list">
    <li><a class="exhibit-strip-item" href="#exhibit-1"><span class="exhibit-strip-num" aria-hidden="true">01</span> Title of exhibit 1</a></li>
    ...
    <li><a class="exhibit-strip-item" href="#challenge"><span class="exhibit-strip-num" aria-hidden="true">07</span> Challenge</a></li>
  </ol>
</nav>
```

  Each target section has `scroll-margin-top` that clears the sticky top bar. If the lab already has a jump menu or a
  table of contents, turn it into this strip rather than adding a second one.
- Number with two digits, in `<span class="exhibit-strip-num" aria-hidden="true">`, so a screen reader and the tests
  name each tab or link by its title alone ("Challenge"). Titles are the exhibits' own short names; keep an existing
  name even when it is longer than four words. Keep existing ids, classes that scripts or tests use, and anchors, so
  shared links and tests keep working. Remove CSS for the old tab look; keep one copy of the strip CSS, not a copy plus
  overrides.

```css
/* The strip. --strip-line is the cell boundary: map it to the lab's control-border colour, which must reach 3:1
   against the page background and against a cell, hovered or not (the lab's non-text contrast gate measures it).
   Each cell draws its own top and left line; the list draws the right and bottom edge, so every cell keeps a 3:1 edge. */
.exhibit-strip { --strip-line: var(--control-border, var(--border-strong, var(--border))); margin: 1.25rem 0; }
.exhibit-strip > ol,
.exhibit-strip[role="tablist"] {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 0;
  padding: 0;
  list-style: none;
  border-right: 1px solid var(--strip-line);
  border-bottom: 1px solid var(--strip-line);
  border-radius: 8px;
  overflow: hidden;
}
.exhibit-strip > ol { margin: 0; }
.exhibit-strip > ol > li { display: flex; }
.exhibit-strip-item {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  min-height: 3.25rem;
  margin: 0;
  padding: .65rem .7rem;
  border: 0;
  border-bottom: 3px solid transparent;
  border-radius: 0;
  box-shadow: inset 1px 1px 0 var(--strip-line);
  background: var(--surface);
  color: var(--text);
  font: inherit;
  font-size: .8rem;
  line-height: 1.25;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}
.exhibit-strip-num { display: block; margin-bottom: .2rem; color: var(--text-dim); font-size: .68rem; letter-spacing: .08em; }
.exhibit-strip-item:hover { background: color-mix(in srgb, var(--accent) 8%, var(--surface)); }
.exhibit-strip-item:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.exhibit-strip-item[aria-selected="true"],
.exhibit-strip-item[aria-current="true"] { border-bottom-color: var(--accent); }
.exhibit-strip-item[aria-selected="true"] .exhibit-strip-num { color: var(--accent); }
@media (max-width: 760px) {
  .exhibit-strip > ol,
  .exhibit-strip[role="tablist"] { grid-auto-flow: row; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  /* An odd last cell takes the whole row. */
  .exhibit-strip > ol > li:last-child:nth-child(odd),
  .exhibit-strip[role="tablist"] > .exhibit-strip-item:last-child:nth-child(odd) { grid-column: 1 / -1; }
}
```

Use the lab's own variable names where they differ (`--surface` may be `--bg-raised` or `--panel`, `--text-dim` may be
`--muted`); every text colour must still pass 4.5:1 and every boundary 3:1 (the lab's accessibility gate).

## 6-8. The end of the page

```html
<!-- BEGIN GENERATED FURTHER READING --> ... <!-- END GENERATED FURTHER READING -->
<!-- BEGIN GENERATED RELATED DEMOS --> ... <!-- END GENERATED RELATED DEMOS -->
<footer class="scripture-footer">
  <p>So whether you eat or drink or whatever you do, do it all for the glory of God. — 1 Corinthians 10:31</p>
</footer>
```

All three sit outside `<main>`, after it, in this order, inside the page's content column. The two generated blocks are
written by `scripts/reading-sync.mjs` (`npm run reading:write`) from `src/reading.json` and `src/related.json`.

`src/related.json`: 2 to 6 labs (3 to 6 where that many fit) a student of this lab should open next, most related first, each
`{"id": "lll-break", "title": "LLL Break"}` (id as in crypto-lab-<id>; title exactly as in
`<S>/reading/lab-names.json`). Start from the lab's existing related list (old footer, README "Related demos" section)
and keep its choices unless one is not a real lab (check lab-names.json) or clearly unrelated. The README's own
"Related demos" section becomes the generated block.

```css
#further-reading,
.related-demos,
.scripture-footer { box-sizing: border-box; }
#further-reading {
  margin: 2.5rem 0 1.5rem;
  padding: 1.25rem 1.25rem 1rem;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
}
#further-reading h2,
.related-demos h2 { margin: 0 0 .5rem; font-size: 1.3rem; line-height: 1.3; }
#further-reading > p { margin: 0 0 .85rem; color: var(--text-dim); line-height: 1.55; }
#further-reading ul { display: grid; gap: .65rem; margin: 0; padding-left: 1.25rem; }
#further-reading li { line-height: 1.55; overflow-wrap: anywhere; }
.related-demos { margin: 0 0 1.5rem; }
.related-demos ul { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0; padding: 0; list-style: none; }
.related-demos a {
  display: inline-block;
  padding: .4rem .75rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--accent);
  text-decoration: none;
}
.related-demos a:hover,
.related-demos a:focus-visible { border-color: var(--accent); text-decoration: underline; }
.scripture-footer { margin: 0; padding: 1.25rem 0 2.5rem; border-top: 1px solid var(--border); color: var(--text-dim); text-align: center; }
.scripture-footer p { margin: .35rem 0; line-height: 1.55; }
@media (max-width: 480px) {
  #further-reading { padding: 1rem .9rem .85rem; }
}
```

Remove the lab's old rules for these blocks when the new ones replace them, so nothing fights.

## Checks for every lab after the change

- The order on the built page (desktop 1280 and phone 380): hero, callout, strip, exhibits, Further reading, Related
  demos, verse last. No sideways scrolling at 380 px. The strip's links or tabs reach every exhibit.
- The end of the page lines up: Further reading, Related demos and the footer have exactly the left and right edges of
  the content column above them (the exhibit cards and the Challenge panel). The owner checks this by eye. Measure it:
  `npm run build`, then `NODE_PATH=$(npm root -g) node <S>/bin/align.cjs /home/user/crypto-lab-<lab>` must print `ok` at
  1280 and 380 px and no FAIL (it also checks the order, the verse as the last text and sideways scrolling). Publishing
  refuses a lab that fails it.
- If the lab's Playwright config has a global setup or teardown that needs the whole suite (it fails when only some
  specs run), run the whole suite.
- `npm run reading:check`, `npm test`, `npm run build`, and the lab's browser specs that cover layout, navigation,
  reading and accessibility (`e2e/*a11y*`, `*nav*`, `*reading*`, `*claims*`, `*tabs*`, `*layout*`), through
  `<S>/bin/labrun <repo> npx playwright test <files>`. A test that pinned the old footer, old tab markup or old order may be
  updated to the new standard; say exactly which and why. Never weaken an accessibility check.
- Screenshots at 1280 and 380 of the top (hero to the first exhibit) and of the bottom (Further reading to the verse),
  saved in your scratch folder and looked at.
