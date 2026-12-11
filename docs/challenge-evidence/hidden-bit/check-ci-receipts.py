from pathlib import Path
import json,hashlib,re
ROOT=Path(__file__).resolve().parent
REPO=ROOT.parents[2]/'crypto-lab-hidden-bit'
SHA='b70969fc88ded0ca8c983a9d1874f720072fbbd8'
sha=lambda b:hashlib.sha256(b).hexdigest()
expected_bundle={p.name:sha(p.read_bytes()) for p in (ROOT/'site'/'assets').glob('*.js')}
checks=[];failures=[]
for sub,registry,expected in [('test-results/challenger-mutations.json','challenger-registry.json',20),('mutation-results/verdict-mutations.json','registry.json',62)]:
 data=json.loads((ROOT/'mutations'/sub).read_text())
 specs=json.loads((REPO/'mutations'/registry).read_text())['mutations']
 assert data['cleanCommit']==SHA and data['allKilled'] is True
 assert len(data['selected'])==len(data['records'])==len(specs)==expected
 assert data['selected']==[r['id'] for r in specs]
 for i,(r,spec) in enumerate(zip(data['records'],specs)):
  ident=spec['id']
  try:
   assert r['baselinePassed'] and r['restoredPassed'], 'Baseline or restoration owner missing'
   bundle=r['bundleHashes']
   assert bundle['baseline']==bundle['restored'], 'Bundle restoration differs'
   assert bundle['baseline']['digest']!=bundle['mutated']['digest'], 'Bundle did not change'
   assert bundle['baseline']['files']==expected_bundle, 'Baseline differs from actual CI Pages artifact'
   # Recorded assertion headings may start directly with expect(...), or have
   # an Error: prefix. A custom assertion message can precede the real heading.
   assert re.search(r'(?m)^(?:AssertionError(?::| \[)|(?:Error: )?expect\((?:received|locator)\)\.)',r['assertionFailure']), 'No actual assertion heading'
   if expected==20:
    assert r['id']==ident and r['mutantBuilt'] and r['killed'] and r['retries']==0
    assert r['patches']==spec['patches'], 'Patch differs from registry'
    changed={}
    for patch in r['patches']:
     name=patch['file']; before=changed.get(name,(REPO/name).read_text())
     assert patch['find'] in before, 'Patch misses source'
     assert not re.search(r'\$(?:[$&`\x27]|\d)',patch['replace']), 'Need explicit JS replacement expansion'
     changed[name]=before.replace(patch['find'],patch['replace'],1)
    for name,h in r['sourceHashes'].items():
     assert h['before']==h['restored']==sha((REPO/name).read_bytes()), 'Source restoration mismatch'
     assert h['mutated']==sha(changed[name].encode()) and h['mutated']!=h['before'], 'Mutant source hash mismatch'
    assert r['owner']['file'] in r['assertionFailure'], 'Assertion belongs to another file'
   else:
    assert r['entry']==spec and r['verdict']=='KILLED' and r['notKill'] is None
    assert r['mutatedProcess']=={'signal':None,'errorCode':None}
    name=spec['file'];before=(REPO/name).read_text();h=r['sourceHashes']
    assert spec['find'] in before, 'Patch misses source'
    assert h['before']==h['restored']==sha(before.encode()), 'Source restoration mismatch'
    assert h['mutated']==sha(before.replace(spec['find'],spec['replace']).encode()) and h['mutated']!=h['before'], 'Mutant source hash mismatch'
    assert spec['spec'] in r['mutatedOutput'], 'Owning file absent from full failure output'
   checks.append({'artifact':sub,'id':ident,'sourcePatchVerified':True,'bundleChangedAndRestored':True,'baselineMatchesCIArtifact':True,'baselineAndRestoredOwnersPassed':True,'assertionIdentified':True})
  except Exception as error: failures.append({'artifact':sub,'id':ident,'error':str(error)})
report={'scope':'Postvalidation of downloaded final CI mutation receipts, exact source patches and actual CI artifact baseline; no new mutation executions','workflowRun':48689944738,'cleanCommit':SHA,'passed':len(checks),'failures':failures,'checks':checks,'reviewNote':'The first summary parser required an Error: prefix on Playwright assertion headings and reported 35 parser failures. Actual headings were inspected; this version accepts anchored expect(received/locator) headings too. No product source or receipt was changed.'}
(ROOT/'mutation-receipt-check.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'passed':len(checks),'failures':failures}))
assert not failures
