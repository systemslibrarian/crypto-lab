"""Check proposed Python spellings against independent public fixtures.

This is not the shared bridge, a game adapter, or a native cryptographic kit.
"""
from pathlib import Path
import hashlib
import json

ROOT=Path(__file__).resolve().parent
data=json.loads((ROOT/'independent-medium-evidence.json').read_text())

class PublicFixture:
    def __init__(self,response):self.response=response;self.calls=[]
    def challenge(self,argument):self.calls.append(argument);return self.response

def load(name):
    namespace={}
    exec(compile((ROOT/'proposed-python'/name).read_text(),name,'exec'),namespace)
    return namespace['adversary']

results=[]
for f in data['dp']['release_cases']:
    response={'value':f['expected_release'],'candidates':[5,6],'epsilon':{'numerator':1,'denominator':1}}
    oracle=PublicFixture(response);answer=load('dp_solution.py')(oracle)
    assert type(answer) is int and answer==f['threshold_guess'] and oracle.calls==[None]
    results.append({'program':'dp_solution.py','bit':f['bit'],'noise':f['noise'],'answer':answer,'pass':True})
for setting in data['elgamal']:
    for row in setting['rows']:
        response={k:int(row[k]).to_bytes(2,'big') for k in ['p','g','y','c1','c2','m0','m1']}
        response.update({'mode':setting['setting'],'group_id':'toy'})
        oracle=PublicFixture(response);answer=load('elgamal_solution.py')(oracle)
        assert type(answer) is int and answer==row['guess'] and oracle.calls==[None]
        results.append({'program':'elgamal_solution.py','mode':setting['setting'],'bit':row['truth'],'answer':answer,'pass':True})
for mode in ['address-control','path-oram']:
    for bit,f in enumerate(data['oram']):
        events=[{'operation':'read','bucket_ids':[x]} for x in f['sequence']] if mode=='address-control' else [
            {'operation':e['operation'],'bucket_ids':e['bucketIds']} for e in f['expected_events']]
        oracle=PublicFixture({'mode':mode,'events':events});answer=load('oram_solution.py')(oracle)
        assert type(answer) is int and answer==(bit if mode=='address-control' else 0)
        assert oracle.calls==[{'left':data['oram'][0]['sequence'],'right':data['oram'][1]['sequence']}]
        results.append({'program':'oram_solution.py','mode':mode,'bit':bit,'answer':answer,'pass':True})
out={'scope':__doc__.strip(),'results':results,'passed':len(results),'all_passed':True,
     'program_sha256':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted((ROOT/'proposed-python').glob('*.py'))}}
(ROOT/'proposed-python-results.json').write_text(json.dumps(out,indent=2)+'\n')
print(json.dumps({'passed':len(results),'scope':'Python translation against independent public fixtures only'}))
