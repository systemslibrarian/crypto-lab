#!/usr/bin/env bash
# labtool.sh — the per-lab review helpers, as a subcommand shell rather than
# one-liners retyped per lab.
#
# Run: bash tools/labtool.sh sync|gates|ciruns|skipaudit|bytecmp|waitci|safepush|pw <slug>
# Prevents: a review passing on evidence its commands did not actually produce — failures read as passes, skipped gate steps, a commit on a detached head, a deployed page assumed to match the local build.
# Reads: $CRYPTO_LAB_REPOS (default $HOME/repos)/<slug> working trees, each lab's
#   package.json and .github/workflows/, `gh run list`/`gh run view`/`gh api
#   repos/<org>/<slug>/deployments`, https://<org>.github.io/<slug>/ and dist/.
#
# Each subcommand exists because its hand-typed equivalent was got wrong at least
# once during the 268-lab student accuracy review:
#
#   sync      `git merge --ff-only origin/main` on a DETACHED head advances HEAD and
#             leaves the branch behind, which is how a finished commit ended up
#             unreachable in shelf-oracle. This lands on main first and says so.
#   pw        The Playwright list/line reporter prints failures as an indented list
#             that reads like passes, and its trailing "N passed" omits them. Only
#             --reporter=json stats.expected/unexpected are trustworthy.
#   skipaudit A green tick is not evidence the gate ran. This prints ran/SKIPPED per
#             step, which is how the reviewed-release substitutions were found.
#   bytecmp   A lab can serve a stale bundle and look correct; this compares the
#             deployed bytes with dist/ and prints the deployment's own SHA.
#   safepush  Refuses to push unless origin/main is an ancestor of HEAD. No force.
#
# Always run under bash. zsh does not word-split unquoted parameter expansions and
# aborts on an unmatched glob; both silently emptied fleet sweeps.
set -uo pipefail
R=${CRYPTO_LAB_REPOS:-$HOME/repos}
ORG=${CRYPTO_LAB_ORG:-systemslibrarian}

# sync <slug> : fetch + ff-only, report drift
sync() {
  local s=$1; local d=$R/$s
  cd "$d" 2>/dev/null || { echo "NO_CLONE $s"; return 1; }
  local br; br=$(git symbolic-ref --short -q HEAD || echo DETACHED)
  if [ "$br" != "main" ]; then
    echo "!! head was on '$br', not main"
    git checkout main --quiet 2>/dev/null || { echo "!! cannot check out main"; return 1; }
  fi
  git fetch origin main --quiet 2>/dev/null
  local L REM; L=$(git rev-parse HEAD); REM=$(git rev-parse origin/main)
  echo "local  : $L"
  echo "remote : $REM"
  if [ "$L" != "$REM" ]; then
    git merge --ff-only origin/main --quiet 2>/dev/null \
      && echo "ff-only OK -> $(git rev-parse --short HEAD)" \
      || { echo "!! CANNOT FF (diverged)"; return 1; }
  else echo "already current"; fi
  echo "--- recent ---"; git log -3 --format='%h %ad %s' --date=short
  local dirty; dirty=$(git status --porcelain)
  [ -n "$dirty" ] && { echo "!! DIRTY:"; echo "$dirty" | head; }
  return 0
}

# gates <slug> : show package scripts + any restricted-release flag
gates() {
  local s=$1; local d=$R/$s
  cd "$d" || return 1
  echo "--- scripts ---"
  python3 -c "import json;print(json.dumps(json.load(open('package.json'))['scripts'],indent=1))" 2>/dev/null
  echo "--- workflows ---"; ls -1 .github/workflows/ 2>/dev/null
  echo "--- restricted-release flags ---"
  grep -rnE "REVIEWED[A-Z_]*:|github\.event\.before ==" .github/workflows/ 2>/dev/null | sed 's/^/  /' || echo "  (none)"
}

# ciruns <slug> : runs for current HEAD, with skipped-step audit of the pages run
ciruns() {
  local s=$1; local d=$R/$s
  cd "$d" || return 1
  local SHA; SHA=$(git rev-parse HEAD)
  echo "HEAD $SHA"
  gh run list --commit "$SHA" --json databaseId,name,status,conclusion --limit 10 2>/dev/null \
    | python3 -c "
import json,sys
rs=json.load(sys.stdin)
[print(f\"  {r['databaseId']}  {r['name']:<28} {r['status']:<11} {r.get('conclusion') or ''}\") for r in rs] or print('  (no runs)')
"
}

# skipaudit <runid> : which steps ran vs were skipped
skipaudit() {
  gh run view "$1" --json jobs 2>/dev/null | python3 -c "
import json,sys
d=json.load(sys.stdin)
for j in d['jobs']:
    if j['name']=='dependabot-auto-merge': continue
    print(f\"JOB {j['name']}: {j['conclusion']}\")
    for s in j['steps']:
        m={'success':'ran    ','skipped':'SKIPPED','failure':'FAILED '}.get(s['conclusion'],s['conclusion'])
        print(f'   {m}  {s[\"name\"]}')
"
}

# bytecmp <slug> : compare deployed assets vs dist/ (expects a fresh build already)
bytecmp() {
  local s=$1; local d=$R/$s; local BASE="https://$ORG.github.io/$s"
  cd "$d" || return 1
  local t; t=$(mktemp -d)
  curl -fsSL "$BASE/?cb=$RANDOM$RANDOM" -o "$t/i.html" || { echo "FETCH FAIL"; return 1; }
  local a b; a=$(shasum -a 256 <"$t/i.html"|cut -d' ' -f1); b=$(shasum -a 256 <dist/index.html|cut -d' ' -f1)
  [ "$a" = "$b" ] && echo "MATCH  index.html  ${a:0:16}" || echo "DIFFER index.html  deployed=${a:0:16} local=${b:0:16}"
  if [ -d dist/assets ]; then
    for f in $(cd dist/assets && ls); do
      curl -fsSL "$BASE/assets/$f?cb=$RANDOM$RANDOM" -o "$t/a" 2>/dev/null || { echo "MISSING assets/$f"; continue; }
      local x y; x=$(shasum -a 256 <"$t/a"|cut -d' ' -f1); y=$(shasum -a 256 <"dist/assets/$f"|cut -d' ' -f1)
      [ "$x" = "$y" ] && echo "MATCH  assets/$f  ${x:0:16}" || echo "DIFFER assets/$f"
    done
  fi
  echo "--- provenance ---"
  gh api "repos/$ORG/$s/deployments" --jq '.[0]|{sha,created_at}' 2>/dev/null
  rm -rf "$t"
}

# waitci <slug> : poll until all runs for HEAD complete
waitci() {
  local s=$1; local d=$R/$s
  cd "$d" || return 1
  local SHA; SHA=$(git rev-parse HEAD)
  echo "watching $SHA"
  for i in $(seq 1 90); do
    local out; out=$(gh run list --commit "$SHA" --json databaseId,name,status,conclusion --limit 10 2>/dev/null)
    if [ -n "$out" ] && [ "$out" != "[]" ]; then
      echo "$out" | python3 -c "
import json,sys
rs=json.load(sys.stdin)
for r in rs: print(f\"  {r['databaseId']}  {r['name']:<26} {r['status']:<11} {r.get('conclusion') or ''}\")
sys.exit(1 if [r for r in rs if r['status']!='completed'] else 0)
" && { echo "ALL COMPLETE"; return 0; }
    fi
    sleep 20
  done
  echo "TIMED OUT waiting"; return 1
}

# safepush <slug> : verify remote hasn't moved, then push
safepush() {
  local s=$1; local d=$R/$s
  cd "$d" || return 1
  git fetch origin main --quiet
  local REM UP; REM=$(git rev-parse origin/main); UP=$(git rev-parse HEAD)
  if ! git merge-base --is-ancestor "$REM" "$UP"; then
    echo "!! origin/main $REM is NOT an ancestor of $UP — stopping, do not force"; return 1
  fi
  git push origin main 2>&1 | tail -3
  echo "head: $(git rev-parse HEAD)"
}


# pw <slug> [extra playwright args] : TRUE pass/fail counts via the json reporter.
# The list/line reporter prints failures as an indented list that reads like
# passes; its trailing "N passed" omits them. Only the json stats are reliable.
pw() {
  local s=$1; shift
  cd "$R/$s" || return 1
  local out; out=$(mktemp)
  npx playwright test "$@" --reporter=json 2>/dev/null > "$out"
  python3 - "$out" <<'PY'
import json,sys,io
try: d=json.load(io.open(sys.argv[1],encoding='utf-8'))
except Exception as e: print("  !! could not parse json reporter:",e); sys.exit(2)
st=d.get('stats',{})
p,f,fl,sk=st.get('expected',0),st.get('unexpected',0),st.get('flaky',0),st.get('skipped',0)
print(f"  passed={p} FAILED={f} flaky={fl} skipped={sk}")
def walk(ss):
    for s in ss:
        for sp in s.get('specs',[]):
            for t in sp.get('tests',[]):
                if t.get('status')!='expected':
                    print("  FAILED:",s.get('file'),'::',sp.get('title'))
                    for r in t.get('results',[]):
                        for e in r.get('errors',[])[:1]:
                            print("     ",(e.get('message') or '')[:400].replace('\n','\n      '))
        walk(s.get('suites',[]))
walk(d.get('suites',[]))
sys.exit(1 if f else 0)
PY
}

"$@"
