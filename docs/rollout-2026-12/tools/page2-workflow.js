export const meta = {
  name: 'lab-page-standard-2',
  description: 'Per lab, 8 labs at a time: one agent adds the papers and brings the page to the one layout; a fresh agent checks both, then publishes through the page gate',
  phases: [{ title: 'Work' }, { title: 'Check and publish' }],
}

const S = '/tmp/claude-0/s/573121781924/scratchpad'
const ATTRIBUTION = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HnAyLkHE3PYjpXgxRrdjAK'

const PAPER = {
  type: 'object',
  properties: {
    doi: { type: 'string' }, title: { type: 'string' }, year: { type: 'string' },
    role: { type: 'string', description: 'origin, attack, implementation-attack, survey, standard or other' },
    why: { type: 'string', description: 'one sentence: what in this lab the paper explains' },
    openalexChecked: { type: 'boolean' },
  },
  required: ['doi', 'title', 'role', 'why', 'openalexChecked'],
}
const WORK = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['done', 'blocked'] },
    commits: { type: 'array', items: { type: 'string' }, description: 'the local commits on top of origin/main, sha and subject' },
    startState: { type: 'string', description: 'what you found: local commits, uncommitted changes from a stopped agent, origin moved' },
    papersAdded: { type: 'array', items: PAPER },
    papersRemoved: { type: 'array', items: { type: 'string' } },
    layoutBefore: { type: 'string', description: 'tabs or sections; what the top and the bottom of the page looked like' },
    changes: { type: 'array', items: { type: 'string' } },
    related: { type: 'array', items: { type: 'string' }, description: 'the related labs chosen, id and why' },
    footerMoved: { type: 'array', items: { type: 'string' }, description: 'anything that sat in the old footer and where it went' },
    testsChanged: { type: 'array', items: { type: 'string' }, description: 'each test changed, and why' },
    checks: { type: 'array', items: { type: 'string' }, description: 'each check run, with the counts or ok lines copied from its output' },
    issues: { type: 'array', items: { type: 'string' } },
    blocked_reason: { type: 'string' },
  },
  required: ['status', 'commits', 'startState', 'changes', 'checks', 'blocked_reason'],
}
const CHECK = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['publish', 'blocked'] },
    papers: { type: 'array', items: { type: 'object', properties: {
      doi: { type: 'string' }, metadataMatches: { type: 'boolean' }, relevant: { type: 'boolean' }, noteAccurate: { type: 'boolean' },
      action: { type: 'string', description: 'kept, note corrected, removed or replaced, with the reason' } },
      required: ['doi', 'metadataMatches', 'relevant', 'noteAccurate', 'action'] } },
    layout: { type: 'array', items: { type: 'string' }, description: 'each standard rule, met or repaired, with what you saw at 1280 and 380' },
    repairs: { type: 'array', items: { type: 'string' } },
    publish: { type: 'string', description: 'the PUSHED line that shippage printed, or why the lab was not published' },
    gateRuns: { type: 'array', items: { type: 'string' }, description: 'each shippage run: what failed and what you fixed' },
    issues: { type: 'array', items: { type: 'string' } },
  },
  required: ['verdict', 'layout', 'publish'],
}

const where = (lab) => `Lab: ${lab}
Checkout: /home/user/crypto-lab-${lab} (dependencies installed; work on main)
Candidate papers: ${S}/reading/cand/${lab}.json
Catalog database: ${S}/reading/catalog.sqlite (python3 sqlite3; tables papers, target, need)
Scratch folder for your notes, screenshots and downloads: ${S}/reading/work/${lab}/ (create it; keep downloads in their own subfolder and read them with python3 -I)
Attribution lines for every commit message:
${ATTRIBUTION}`

const CHECKS = `Checks (run no Playwright suites and no labrun yourself: the publishing gate runs the lab's unit tests and its layout, navigation, reading and accessibility browser specs once, and a fresh checker looks at the page after you). This machine has 4 cores shared by many agents, so run each check once, at the end, not after every edit (npm run reading:check and npm run build are quick; npm test is not):
npm run reading:check, npm run build, npm test (once), then
  NODE_PATH=$(npm root -g) node ${S}/bin/align.cjs <checkout> --shots <your scratch folder>/shots
which must print "ok" at 1280 and 380 and no FAIL (it measures that Further reading, Related demos and the footer have exactly the left and right edges of the content column, the order, the verse as the last visible text and sideways scrolling). Look at the four screenshots it saves (top and bottom at 1280 and 380) and fix what looks wrong. The owner reviews these pages on a phone and on a desktop and checks the alignment by eye.`

const workPrompt = (lab, papersPublished) => `Bring one teaching lab's page to the one layout every lab shares, with its Further reading in the one format${papersPublished ? '' : ', holding the research and attack papers a student of this lab should read'}.

Read ${S}/reading/PAGE-STANDARD.md and ${S}/reading/READING.md first and follow them, except where this prompt changes their test steps.
The model for the top of the page is /home/user/crypto-lab-hidden-bit (read its index.html and src/style.css; do not change it).

${where(lab)}

First look at the lab's state: git fetch origin main; git status; git log --oneline origin/main..HEAD.
- A local commit "Add research and attack papers to Further reading" is already there: the papers are chosen; keep its entries and notes exactly.
- Uncommitted changes: an earlier agent of this same rollout was stopped part way (the main session stopped it to speed the rollout up). Read git diff, keep what is right and continue from it; do not discard it unread.
- origin/main moved: rebase the local commits onto it (or fast-forward when there are none).

${papersPublished
    ? 'Papers: this lab\'s papers are already published. Choose none; keep the entries exactly and only move them into the one format.'
    : 'Step 1, papers (skip it when the local papers commit is there): READING.md steps 1 to 6 and 8. For its step 7 run npm run reading:check, npm test and npm run build only; no browser specs.'}

Step 2, layout: PAGE-STANDARD.md. Before you change markup, ids, classes or headings, grep the lab's browser and unit tests (e2e/, tests/, src/**/*.test.ts) for every selector, id, class and text you move, rename or remove (footer, related demos, further-reading, tabs, nav, strip, hero), and update those tests to the new standard in the same commit; say which and why. Never weaken an accessibility check. Change nothing in the exhibits, the cryptography, the Challenge game or wording beyond what the standard needs.

${CHECKS}

Commit locally on main, staged by explicit path: "Bring the page to the shared layout" with a short body (top, bottom, reading format, tests changed and why), ending with the attribution lines. Never push, never branch. Leave a clean tree.

Do not start other agents. Return the structured result; it is data for a script. Report only what you ran and saw.`

const checkPrompt = (lab, work, pr) => `Check another agent's work on one teaching lab, repair what is wrong, then publish it through the gate.

Read ${S}/reading/PAGE-STANDARD.md and ${S}/reading/READING.md first: they are the rules the other agent followed.

${where(lab)}

The other agent's report: ${JSON.stringify(work).slice(0, 9000)}

1. Papers. For every DOI the local commits add (git diff origin/main..HEAD -- src/reading.json): fetch https://api.openalex.org/works/doi:<doi> and confirm title, year and first author; rebuild the abstract and confirm the note says nothing it does not support; confirm from the lab itself (README, page, Challenge) that a student of this lab learns from it. Correct a note, remove an irrelevant or unverifiable paper, or replace it with a clearly more important catalog paper checked the same way. Keep existing correct entries.
2. Layout. Read git diff origin/main..HEAD. Do not run npm test yourself unless you change code (the gate below runs it). Build, then run NODE_PATH=$(npm root -g) node ${S}/bin/align.cjs /home/user/crypto-lab-${lab} --shots ${S}/reading/work/${lab}/check-shots and look at all four screenshots yourself. Check every rule of PAGE-STANDARD.md: the top like Hidden Bit, every exhibit reachable from the strip, Further reading then Related demos (2 to 6 sensible labs) then the verse last, all three on exactly the content column's edges, nothing sideways at 380 px, anything from the old footer moved and not lost, tests changed only to follow the standard.
   Run no Playwright suites yourself; the gate below runs them.
3. Repairs: fix what is wrong, rerun npm run reading:check, npm test, npm run build and align.cjs, and add a commit or amend the last local commit (keep attribution lines; add a body line saying what you changed). Never push yourself.
4. Publish, only when your verdict is publish and the tree is clean: run
   ${pr ? 'NOPUSH=1 ' : ''}${S}/bin/shippage ${lab}${pr ? '\n   This lab\'s main only takes pull requests: with NOPUSH=1 the gate runs every check and prints "<lab> ACCEPTED <sha> (not pushed ...)" instead of pushing. Report that line; the main session opens the pull request.' : ''}
   It runs the lab's unit tests, build, reading check, the browser specs for layout, navigation, reading and accessibility, the alignment check, and for a lab with a Challenge the hub's placement check, then pushes to main and prints "<lab> PUSHED <range> <sha>". When a check fails it prints "NOT ACCEPTED" and the failures: read ${S}/shipped/${lab}.log, ${S}/accept/crypto-lab-${lab}/e2e.log and align.log, fix the cause in the lab (a test pinned to the old layout: bring it to the standard; a real break: fix the page), commit, and run shippage again; at most 3 runs. A browser failure that this change did not cause (the failing test is about something the change does not touch) is not yours to fix: never change the lab's checkout back to origin/main to test that; report the lab blocked with the failing test and the evidence.
   If shippage says main moved on GitHub and the rebase conflicts, rebase by hand onto origin/main, rerun the checks of step 3, and run shippage again.

Do not start other agents. Return the structured result; report only what you ran and saw.`

// at most 8 labs in flight; each lab goes Work then Check-and-publish without waiting for the others
async function pool(items, k, fn) {
  const out = new Array(items.length); let next = 0
  async function worker() { while (next < items.length) { const i = next++; try { out[i] = await fn(items[i], i) } catch (e) { out[i] = { lab: items[i].id, error: String(e && e.message || e) } } } }
  await Promise.all(Array.from({ length: Math.min(k, items.length) }, worker))
  return out
}

const results = await pool(args.labs, args.width || 8, async (lab) => {
  const work = await agent(workPrompt(lab.id, lab.papersPublished === true), { label: `work:${lab.id}`, phase: 'Work', schema: WORK })
  if (!work || work.status !== 'done') { log(`${lab.id}: work ${work ? 'blocked: ' + work.blocked_reason : 'returned nothing'}`); return { lab: lab.id, work } }
  const check = await agent(checkPrompt(lab.id, work, lab.pr === true), { label: `check:${lab.id}`, phase: 'Check and publish', schema: CHECK })
  log(`${lab.id}: ${check ? check.verdict + ' / ' + String(check.publish).slice(0, 120) : 'check returned nothing'}`)
  return { lab: lab.id, work, check }
})
return results
