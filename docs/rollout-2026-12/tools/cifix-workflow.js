export const meta = {
  name: 'lab-ci-fix',
  description: 'Per lab whose GitHub deploy failed after a rollout push: find the cause, reproduce it on the same browser project, fix it, publish through the gate, then a fresh agent checks the fix',
  phases: [{ title: 'Fix' }, { title: 'Check' }],
}

const S = '/tmp/claude-0/s/573121781924/scratchpad'
const ATTRIBUTION = 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01HnAyLkHE3PYjpXgxRrdjAK'

const FIX = {
  type: 'object',
  properties: {
    status: { type: 'string', enum: ['published', 'blocked', 'escalate'] },
    cause: { type: 'string', description: 'what failed on GitHub and why, with evidence; whether it also failed on the previous main run (pre-existing) or was caused by the rollout commits' },
    fix: { type: 'string', description: 'what you changed, file by file' },
    testsChanged: { type: 'array', items: { type: 'string' }, description: 'each test changed and why; never weakened' },
    reproduced: { type: 'array', items: { type: 'string' }, description: 'each local run of the failing specs, before and after, with the browser project and the result line' },
    publish: { type: 'string', description: 'the PUSHED line, or why not' },
    escalation: { type: 'string' },
  },
  required: ['status', 'cause', 'fix', 'reproduced', 'publish'],
}
const CHECK = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['sound', 'problem'] },
    findings: { type: 'array', items: { type: 'string' } },
    ci: { type: 'string', description: 'the GitHub run for the pushed commit: name, conclusion and URL, or still running' },
  },
  required: ['verdict', 'findings', 'ci'],
}

const fixPrompt = (x) => `A teaching lab's GitHub deploy failed after its page-layout and reading commits were pushed. Find the cause, fix it, and publish the fix.

Lab: ${x.id}
Checkout: /home/user/crypto-lab-${x.id} (main; dependencies may need npm ci if node_modules is missing)
Failed GitHub run: ${x.run} (repo systemslibrarian/crypto-lab-${x.id})
What the main session saw: ${x.note}
Rules the rollout followed: ${S}/reading/PAGE-STANDARD.md and ${S}/reading/READING.md
Scratch folder: ${S}/reading/work/${x.id}/cifix/ (create it)
Attribution lines for any commit:
${ATTRIBUTION}

1. Read the failure: gh run view ${x.run} -R systemslibrarian/crypto-lab-${x.id} --log-failed (and the job list with gh run view ${x.run} -R ... --json jobs). Find the previous run on main before the rollout commits (gh api "repos/systemslibrarian/crypto-lab-${x.id}/actions/runs?branch=main&per_page=10") and say whether the same tests failed there (pre-existing) or passed (caused by the rollout).
2. Reproduce locally on the same browser project: ${S}/bin/pw /home/user/crypto-lab-${x.id} <spec>:<line> --project=<project> (pw wraps the lab's own Playwright config; only Chromium-based projects run here; for a Firefox- or WebKit-only failure, reason from the code and the CI log). Run it on the current commit and, if useful, on the commit before the rollout (git worktree add under your scratch folder; never change the checkout's branch or discard work).
3. Fix the cause in the lab. If the rollout's layout broke the behaviour, fix the page so the behaviour holds again (a Challenge link must still scroll the panel into view below the top bar on a phone, and so on); change a test only when it pins the old layout rather than the behaviour, and then keep the behaviour it checks. Never weaken, skip or loosen a test. If the failure is pre-existing and has nothing to do with the rollout, fix it only if the cause and the fix are clear from the code; otherwise report status escalate with the evidence and do not push.
4. Run the failing specs again on the fixed commit (same projects) until they pass, plus npm run build and npm test. Commit (explicit paths, attribution lines), then publish with ${S}/bin/shippage ${x.id} (it runs the unit tests, build, reading check, page browser specs, alignment and hub checks, and pushes). If it prints NOT ACCEPTED, read its logs, fix, and run it again; at most 3 runs. Never touch .github/.

Do not start other agents. Return the structured result; report only what you ran and saw.`

const checkPrompt = (x, f) => `Check another agent's fix to a teaching lab whose GitHub deploy failed. Lab: ${x.id}, checkout /home/user/crypto-lab-${x.id}.
The fix agent's report: ${JSON.stringify(f).slice(0, 8000)}

Read the fix commits (git log -p origin/main~3..origin/main and the agent's commits). Confirm: the cause it names matches the CI log (gh run view ${x.run} -R systemslibrarian/crypto-lab-${x.id} --log-failed); no test was weakened, skipped or loosened; the behaviour the failing test checks holds again; nothing outside the fix changed; .github untouched. Then find the GitHub run for the pushed commit (gh api "repos/systemslibrarian/crypto-lab-${x.id}/actions/runs?branch=main&per_page=5"), wait for it to finish (poll every 60 s, up to 40 minutes) and report its conclusion and URL. If the run fails again, say exactly which test and why; do not change the lab yourself.

Do not start other agents. Return the structured result; report only what you ran and saw.`

const results = await pipeline(
  args.labs,
  (x) => agent(fixPrompt(x), { label: `fix:${x.id}`, phase: 'Fix', schema: FIX }),
  async (f, x) => {
    if (!f || f.status !== 'published') { log(`${x.id}: fix ${f ? f.status + ': ' + String(f.escalation || f.publish).slice(0, 160) : 'returned nothing'}`); return { lab: x.id, fix: f } }
    const c = await agent(checkPrompt(x, f), { label: `check:${x.id}`, phase: 'Check', schema: CHECK })
    log(`${x.id}: ${c ? c.verdict + ' / ' + String(c.ci).slice(0, 120) : 'check returned nothing'}`)
    return { lab: x.id, fix: f, check: c }
  },
)
return results
