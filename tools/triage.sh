#!/usr/bin/env bash
# triage.sh — run every local gate a lab declares and print one verdict line.
#
# Run: bash tools/triage.sh <slug>
# Prevents: a lab being called reviewed on a subset of its gates, or on a Playwright result misread from the line reporter, which prints failures as a list that reads like passes.
# Reads: $CRYPTO_LAB_REPOS (default $HOME/repos)/<slug> — its package.json scripts,
#   .github/workflows/ (for a restricted-release flag), playwright.config.* — and
#   runs npm test, npm run build, test:maintenance, test:publish-request,
#   test:mutations, size and `npx playwright test --reporter=json`.
#
# The script discovers which gates exist from package.json rather than assuming a
# standard set, because the fleet is not uniform: a lab with no test:mutations is
# not a lab whose mutation gate failed. Playwright counts come from the json
# reporter only. It lands on main before touching anything, since `merge --ff-only`
# on a detached head advances HEAD and leaves the branch behind.
#
# Always run under bash.
set -uo pipefail
R=${CRYPTO_LAB_REPOS:-$HOME/repos}
s=$1
d=$R/$s
cd "$d" 2>/dev/null || { echo "RESULT $s: NO_CLONE"; exit 1; }

echo "########## $s ##########"
# On a DETACHED head, `merge --ff-only origin/main` silently advances HEAD and
# leaves the local main branch behind -- which is how a commit ended up on a
# detached head in shelf-oracle. Land on main before touching anything.
br=$(git symbolic-ref --short -q HEAD || echo DETACHED)
if [ "$br" != "main" ]; then
  echo "  head was on '$br'; checking out main"
  git checkout main --quiet 2>/dev/null || { echo "RESULT $s: NOT_ON_MAIN ($br)"; exit 1; }
fi
git fetch origin main --quiet 2>/dev/null
L=$(git rev-parse HEAD); REM=$(git rev-parse origin/main)
if [ "$L" != "$REM" ]; then
  git merge --ff-only origin/main --quiet 2>/dev/null || { echo "RESULT $s: DIVERGED"; exit 1; }
fi
echo "head: $(git rev-parse --short HEAD)  $(git log -1 --format='%ad %s' --date=short)"
dirty=$(git status --porcelain); [ -n "$dirty" ] && echo "DIRTY: $dirty"

echo "--- restricted-release flags ---"
grep -rhoE "github\.event\.before [!=]= '[0-9a-f]{7,40}'" .github/workflows/ 2>/dev/null | sort -u | sed 's/^/  /' || echo "  (none)"

[ -d node_modules ] || { echo "--- npm ci ---"; npm ci >/dev/null 2>&1 && echo "  installed" || echo "  INSTALL FAILED"; }

SC=$(python3 -c "import json;print(' '.join(json.load(open('package.json')).get('scripts',{}).keys()))" 2>/dev/null)
echo "--- scripts: $SC"

fail=0
run() { # run <label> <cmd...>
  local label=$1; shift
  if printf '%s' "$SC" | grep -qw "$1x_never"; then :; fi
  echo "--- $label ---"
  if out=$("$@" 2>&1); then
    printf '%s\n' "$out" | grep -E "Tests |Test Files|test result|checks passed|✓ built|passed|OK" | tail -3 | sed 's/^/  /'
  else
    echo "  FAILED"; printf '%s\n' "$out" | tail -18 | sed 's/^/  | /'; fail=1
  fi
}

printf '%s' "$SC" | grep -qw test       && run "npm test"  npm test
printf '%s' "$SC" | grep -qw build      && run "npm run build" npm run build
for g in test:maintenance test:publish-request test:mutations size; do
  printf '%s' "$SC" | grep -qw "$g" && run "npm run $g" npm run "$g"
done

# browser gates via the json reporter
if ls playwright.config.* >/dev/null 2>&1; then
  echo "--- playwright (json stats) ---"
  tmp=$(mktemp)
  npx playwright test --reporter=json >"$tmp" 2>/dev/null
  python3 - "$tmp" <<'PY'
import json,sys,io
try: d=json.load(io.open(sys.argv[1],encoding='utf-8'))
except Exception as e: print("  !! json reporter unreadable:",e); sys.exit(0)
st=d.get('stats',{})
p,f=st.get('expected',0),st.get('unexpected',0)
print(f"  passed={p} FAILED={f} flaky={st.get('flaky',0)} skipped={st.get('skipped',0)}")
def walk(ss):
    for s in ss:
        for sp in s.get('specs',[]):
            for t in sp.get('tests',[]):
                if t.get('status')!='expected':
                    print("  FAILED:",s.get('file'),'::',sp.get('title'))
                    for r in t.get('results',[]):
                        for e in r.get('errors',[])[:1]:
                            print("     ",(e.get('message') or '')[:300].replace('\n','\n      '))
        walk(s.get('suites',[]))
walk(d.get('suites',[]))
PY
  # The verdict comes from the parsed stats, not from grepping the raw JSON for
  # `"unexpected":0`. That spelling depends on the reporter's whitespace, it
  # cannot tell a missing report from a passing run, and tools/grep-operands.js
  # rejects it here for a third reason: a `grep -q` whose exit code is being
  # read as found-or-not-found. An unreadable report must NOT read as green, so
  # a failed parse sets `fail` -- the old fallback exited 0 on any exception.
  python3 - "$tmp" <<'VERDICT' || fail=1
import io, json, sys
try:
    stats = json.load(io.open(sys.argv[1], encoding='utf-8')).get('stats', {})
except Exception as err:
    print('  !! playwright json report unreadable:', err)
    sys.exit(1)
sys.exit(1 if stats.get('unexpected', 0) else 0)
VERDICT
  rm -f "$tmp"
fi

echo "RESULT $s: $([ $fail -eq 0 ] && echo ALL_LOCAL_GATES_GREEN || echo HAS_FAILURES)"
