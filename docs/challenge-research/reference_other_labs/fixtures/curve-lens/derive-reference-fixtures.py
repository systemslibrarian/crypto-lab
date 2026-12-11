"""Independent arithmetic evidence, never importing the lab implementation.

Run only after the root agent's idle-machine timing stage. Published constants
are inputs, not expected answers manufactured by the implementation under test.
"""
from datetime import datetime, timezone
from hashlib import sha1
from math import ceil, comb, isqrt, log2
from pathlib import Path
import json

B = Path(__file__).parent

def prime(n):
    return n >= 2 and all(n % d for d in range(2, isqrt(n) + 1))

def add(p, a, left, right):
    if left is None: return right
    if right is None: return left
    x, y = left; u, v = right
    if x == u and (y + v) % p == 0: return None
    slope = ((3*x*x+a)*pow(2*y,-1,p) if left == right else (v-y)*pow(u-x,-1,p)) % p
    rx = (slope*slope-x-u) % p
    return (rx, (slope*(x-rx)-y) % p)

def mul(p, a, point, scalar):
    # Left-to-right binary evaluation; no repository functions or libraries.
    out = None
    for bit in bin(scalar)[2:]:
        out = add(p, a, out, out)
        if bit == '1': out = add(p, a, out, point)
    return out

def count_points(p, a, b):
    # Quadratic-residue multiplicities give an O(p) independent point census.
    roots = [0] * p
    for y in range(p): roots[y*y % p] += 1
    return 1 + sum(roots[(x*x*x+a*x+b) % p] for x in range(p))

groups=[]
for name,p,a,b,g,n in [('small',601,3,2,(0,222),599),('medium',65029,2,5,(0,19672),64621)]:
    count = count_points(p,a,b)
    values = sorted({1,2,min(601,n-1),min(736,n-1),min(737,n-1),n-1,n})
    vectors={str(k):mul(p,a,g,k) for k in values}
    assert prime(p) and prime(n) and count == n
    assert (g[1]**2-g[0]**3-a*g[0]-b) % p == 0 and vectors[str(n)] is None
    span=n-1; limit=(2**32//span)*span
    groups.append({'name':name,'p':p,'a':a,'b':b,'generator':g,'order':n,'fieldPrime':True,
                   'orderPrime':True,'independentPointCount':count,'multiples':vectors,
                   'sampler':{'span':span,'acceptBelow':limit,'rejectFrom':limit,
                              'firstDrawZeroReturns':1,'lastAcceptedDrawReturns':n-1,
                              'drawFFFFFFFFRejected':2**32-1 >= limit}})

coverage=[]
for n,budget in [(64621,600),(64621,64)]:
    m=min(ceil(n**0.5),max(1,(budget-2*ceil(log2(n)))//2))
    baby=m-1
    build_m=m.bit_length()-1 + m.bit_count()-1
    remaining=budget-baby-build_m
    first_unchecked=m*(remaining+1)+1
    covered=min(n-1,first_unchecked-1)
    worst=baby+build_m+ceil(covered/m)-1
    coverage.append({'n':n,'budget':budget,'m':m,'babyAdditions':baby,'buildMAdditions':build_m,
                     'remainingGiantAdditions':remaining,'positiveSecretCoverage':[1,covered],
                     'coveredSecrets':covered,'totalSecrets':n-1,'successProbability':covered/(n-1),
                     'worstAdditionCountBeforeCoveredMatch':worst})
assert coverage[0]['coveredSecrets']==64620 and coverage[0]['worstAdditionCountBeforeCoveredMatch']==521
assert coverage[1]['coveredSecrets']==736 and coverage[1]['worstAdditionCountBeforeCoveredMatch']==64

q=64;n=64621
bound={'model':'Independent union bound derived from Shoup linear-polynomial simulation, specialized to prime order and nonzero uniform secret.',
       'q':q,'n':n,'initialLabels':2,'maximumAffineForms':q+2,
       'collisionPairs':comb(q+2,2),'finalGuessEvents':1,
       'numerator':comb(q+2,2)+1,'denominator':n-1,
       'upperBound':(comb(q+2,2)+1)/(n-1),'illustrativeQSquaredOverN':q*q/n,
       'limitation':'Not a measured browser result and not asserted as the constant in Shoup Theorem 1. Labels are uniformly injective; only already-known labels may be queried.'}

def jump_lcg(state, steps):
    # Compose affine maps by binary powering, unlike the exhibit's per-draw loop.
    mod=1<<48; am,ab=1,0; cm,cb=0x5DEECE66D,0xB
    while steps:
        if steps & 1: am,ab=(cm*am)%mod,(cm*ab+cb)%mod
        cm,cb=(cm*cm)%mod,(cb*(cm+1))%mod
        steps >>= 1
    return (am*state+ab)%mod

epoch=int(datetime(1997,8,16,1,52,34,tzinfo=timezone.utc).timestamp())
def seed_at(seconds,candidate):
    start=(seconds<<16)|0x330E
    return bytes(jump_lcg(start,20*(candidate-1)+i+1)>>40 for i in range(20)).hex().upper()

seed=seed_at(epoch,1842)
assert seed=='C49D360886E704936A6678E1139D26B7819F7E90'
raw=bytes.fromhex(seed);increment=(int.from_bytes(raw,'big')+1)%(1<<160)
c=((int.from_bytes(sha1(raw).digest(),'big')&((1<<95)-1))<<160)|int.from_bytes(sha1(increment.to_bytes(20,'big')).digest(),'big')
p=int('ffffffff00000001000000000000000000000000ffffffffffffffffffffffff',16)
b=int('5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b',16)
assert c==int('7efba1662985be9403cb055c75d4f7e0ce8d84a9c5114abcaf3177680104fa0d',16)
assert (b*b*c+27)%p==0
seedcheck={'source':'Anthropic 16 October 2026 public recipe plus NIST SP 800-186 §3.2.1.3 and Appendix C.3.2',
           'utcTimestamp':'1997-08-16T01:52:34Z','unixSeconds':epoch,'oneBasedCandidate':1842,
           'derivedSeed':seed,'previousCandidate':seed_at(epoch,1841),'timestampPlusOneSecond':seed_at(epoch+1,1842),
           'derivedC':format(c,'064x'),'bSquaredCTimesPlus27ModP':(b*b*c+27)%p,
           'scope':'Provenance reproduction and parameter consistency only; not a demonstration of secret-key compromise or every original design choice.'}

out={'method':'Independent Python standard-library arithmetic; no repository code imported or executed.',
     'groups':groups,'bsgsCoverage':coverage,'walkCoverage':{'small':[598,598],'medium':[601,64620]},
     'genericBound':bound,'p256Seed':seedcheck,'notBrowserOrGateEvidence':True}
(B/'independent-reference-fixtures.json').write_text(json.dumps(out,indent=2)+'\n')
print(json.dumps({'pointCounts':[g['independentPointCount'] for g in groups],
                  'coverage':[(c['coveredSecrets'],c['totalSecrets'],c['worstAdditionCountBeforeCoveredMatch']) for c in coverage],
                  'genericBound':bound['upperBound'],'p256SeedMatches':True}))
