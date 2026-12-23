export const meta = {
  name: 'gpt-challenge-verify-ship',
  description: 'Per repaired ChatGPT Challenge lab: an independent agent verifies the review commit (no weakened gate, no changed vectors, fixes correct), then publishes it through the full repair gate',
  phases: [{ title: 'Verify and publish' }],
}

const S = '/tmp/claude-0/s/573121781924/scratchpad'
const ATTRIBUTION = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HnAyLkHE3PYjpXgxRrdjAK'

const RESULT = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['published', 'blocked', 'escalate'] },
    findings: { type: 'array', items: { type: 'string' }, description: 'each problem found in the review commit, and what you did about it' },
    gates: { type: 'string', description: 'whether any test, mutation check, gate or threshold was weakened, removed or skipped, with evidence' },
    vectors: { type: 'string', description: 'whether any pinned vector, KAT, verdict or claims expectation changed, with evidence' },
    publish: { type: 'string', description: 'the PUSHED line shipfix printed, or why the lab was not published' },
    gateRuns: { type: 'array', items: { type: 'string' } },
    escalation: { type: 'string', description: 'for verdict escalate: the owner decision needed' },
  },
  required: ['verdict', 'findings', 'gates', 'vectors', 'publish'],
}

const prompt = (lab) => `Independently verify another agent's review commit on one teaching lab's Python Challenge, then publish it.

Lab: ${lab}
Checkout: /home/user/crypto-lab-${lab} (main; one local commit "Review fixes for the Python Challenge" on top of origin/main; dependencies installed)
The rules the reviewer followed: ${S}/waves/gptreview.js (its prompt) and ${S}/recipe/RECIPE.md. The reviewer's notes may be in ${S}/work/${lab}/.
Scratch folder: ${S}/work/${lab}/verify/ (create it)
Attribution lines for any commit:
${ATTRIBUTION}

1. Read git diff origin/main..HEAD in full. Check, with evidence:
   - No test, mutation check, gate, threshold or CI step was weakened, removed, skipped or made easier to pass (compare old and new assertions; a mutation list may only grow or be made stricter; never accept a deleted mutation or a relaxed expectation unless the old one was wrong, and then say exactly why).
   - No pinned vector, KAT, verdict, claims expectation or headline number changed. If one did, verdict escalate: revert nothing yourself, describe it.
   - .github/ untouched. No personal name of the lab's owner added.
   - Each fix is correct: the kit no longer exposes the game object or secrets to student code, the page and the kit agree, no answer is shown before the student earns it, wording is accurate for students.
2. Fix any real problem you find in a new local commit (staged by explicit path, attribution lines), or amend the review commit only if it is still unpushed. Never push yourself.
3. Publish: run ${S}/bin/shipfix ${lab}
   It runs every check the lab's own workflow runs (unit, kit, build, the whole browser suite and the lab's other steps), pushes to main only when all pass, and prints "<lab> PUSHED ...". If it prints NOT ACCEPTED, read ${S}/shipped/${lab}.log and the logs it names under ${S}/accept/crypto-lab-${lab}/, fix the cause, commit, and run it again; at most 3 runs. A failure that the commit did not cause and that fails the same way on origin/main is not yours: report blocked with the evidence. Never weaken a test to pass.

Do not start other agents. Return the structured result; report only what you ran and saw.`

async function pool(items, k, fn) {
  const out = new Array(items.length); let next = 0
  async function worker() { while (next < items.length) { const i = next++; try { out[i] = await fn(items[i], i) } catch (e) { out[i] = { lab: items[i], error: String(e && e.message || e) } } } }
  await Promise.all(Array.from({ length: Math.min(k, items.length) }, worker))
  return out
}

const results = await pool(args.labs, args.width || 3, async (lab) => {
  const r = await agent(prompt(lab), { label: `verify:${lab}`, phase: 'Verify and publish', schema: RESULT })
  log(`${lab}: ${r ? r.verdict + ' / ' + String(r.publish).slice(0, 120) : 'returned nothing'}`)
  return { lab, ...(r || {}) }
})
return results
