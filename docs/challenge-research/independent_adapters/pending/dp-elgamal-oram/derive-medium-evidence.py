"""Independent fixed evidence for existing modules; no product imports.

Discrete Laplace: two geometric draws and CKS Bernoulli(exp(-gamma)).
ElGamal: original multiplicative equations and Euler's criterion.
Path ORAM: binary-tree bucket numbering and the old-leaf/remap invariant.
These are inputs/expected outputs for bounded module checks, not new games.
"""
from fractions import Fraction as F
from hashlib import sha256
from math import exp, log, sqrt
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent

# For gamma=1 the k=1 Bernoulli is certain. uint32 word 1 fails the k=2
# rational comparison and returns false; words 0,1 pass k=2 then fail k=3,
# returning true. Concatenate successes and a failure for each geometric draw.
geometric_tapes = {0:[1], 1:[0,1,1]}
dp=[]
for bit,count in enumerate([5,6]):
    for noise, pair in [(0,(0,0)),(1,(1,0)),(-1,(0,1))]:
        value=count+noise
        dp.append({'bit':bit,'true_count':count,'noise':noise,
                   'uint32_tape':geometric_tapes[pair[0]]+geometric_tapes[pair[1]],
                   'expected_release':value,'threshold_guess':int(value>=6),
                   'threshold_won':int(value>=6)==bit})

# A small rational cap example makes the completion-conditioning issue
# reproducible without executing millions of Bernoulli steps.
p=F(1,2); cap=2
completion=1-p**(cap+1)
mass=[(1-p)*p**k/completion for k in range(cap+1)]
diff={k:sum(mass[i]*mass[j] for i in range(cap+1) for j in range(cap+1) if i-j==k)
      for k in range(-cap,cap+1)}
assert sum(diff.values())==1
zero_formula=(1-p)/(1+p)*(1+p**(cap+1))/(1-p**(cap+1))
assert diff[0]==zero_formula==F(3,7)
assert F(1,2)*(1+diff[0])==F(5,7)

prime=2039; order=1019; key=17; nonces=[3,2,5,6,7,8,9,10]; bits=[0,1]*4
def chi(value):
    residue=pow(value,order,prime)
    assert residue in (1,prime-1)
    return 1 if residue==1 else -1
def enc_to_qr(value):return value if chi(value)==1 else prime-value
el=[]
for setting in 'ABC':
    generator=7 if setting=='A' else 2
    messages=[enc_to_qr(x) for x in [2,7]] if setting=='C' else [2,7]
    public=pow(generator,key,prime)
    rows=[]
    for bit,nonce in zip(bits,nonces):
        c1=pow(generator,nonce,prime);c2=messages[bit]*pow(public,nonce,prime)%prime
        corrected=chi(c2)*(-1 if chi(public)==chi(c1)==-1 else 1)
        guess=0 if chi(messages[0])==chi(messages[1]) or corrected==chi(messages[0]) else 1
        recovered=c2*pow(pow(c1,key,prime),-1,prime)%prime
        if setting=='C':recovered=min(recovered,prime-recovered)
        assert recovered==[2,7][bit]
        if setting!='C':assert guess==bit
        rows.append({'p':str(prime),'g':str(generator),'y':str(public),'c1':str(c1),'c2':str(c2),
                     'm0':str(messages[0]),'m1':str(messages[1]),'truth':bit,'guess':guess,
                     'correct':guess==bit,'roundTrip':True,'nonce':nonce})
    el.append({'setting':setting,'key':key,'nonces':nonces,'bits':bits,'rows':rows,
               'expected_wins':sum(r['correct'] for r in rows),
               'public_byte_width':2})
assert [x['expected_wins'] for x in el]==[8,8,4]

def tree_path(leaf):
    return [(1<<level)-1+(leaf>>(4-level)) for level in range(5)]
oram=[]
remaps=[9,4,12,1,2,3]
for name,sequence in [('medical-replay',[10,10,10,8,15,7]),('repeat-zero',[0]*6)]:
    positions=list(range(16));old_leaves=[];events=[]
    for address,new_leaf in zip(sequence,remaps):
        old=positions[address];old_leaves.append(old);positions[address]=new_leaf
        path=tree_path(old)
        events.extend([{'bucketIds':path,'operation':'read'},{'bucketIds':path,'operation':'write'}])
    oram.append({'name':name,'sequence':sequence,'initial_leaves':list(range(16)),
                 'remap_leaves':remaps,'old_leaves':old_leaves,'expected_events':events,
                 'expected_read_hex':'00'*32,'expected_read_bucket_delta':30,
                 'expected_write_bucket_delta':30})

gamma=0.5/51
discrete_sd=5000*sqrt(2*exp(-gamma))/(1-exp(-gamma))
continuous_sd=(250000/0.5)*sqrt(2)
data={
    'scope':'Independent fixed arithmetic only; no product module, adapter, simulation, browser or suite imported or executed.',
    'references':{
        'discrete':'CKS, arXiv:2004.00010v6, section 4 Lemmas 29-30 and section 5.1 Algorithm 1/Proposition 33.',
        'elgamal':'ElGamal (1985), section II; Boneh-Joux-Nguyen (2000), section 1.1 Legendre-symbol observation.',
        'oram':'Path ORAM saved eight-author manuscript, sections 3.2-3.5 and Figure 1; breadth-first binary-tree numbering.'},
    'dp':{'release_cases':dp,'uniform_below_rejection':{'n':3,'uint32_tape':[4294967295,0],'expected':0},
          'ideal_adjacent_equal_prior':{'success_formula':'exp(epsilon)/(1+exp(epsilon))','normalized_advantage_formula':'tanh(epsilon/2)',
                                       'epsilon_one_success':1/(1+exp(-1))},
          'completion_cap_derivation':{'model':'Two independent geometric draws, each stopped with error if G > C. Completed outputs condition on both G <= C.',
                'conditional_zero_mass':'(1-p)/(1+p) * (1+p^(C+1))/(1-p^(C+1))',
                'completed_optimal_success':'(1+conditional_zero_mass)/2',
                'completion_probability':'(1-p^(C+1))^2',
                'counterexample_p':'1/2','counterexample_cap':cap,'conditional_noise_mass':{str(k):str(v) for k,v in diff.items()},
                'counterexample_success':'5/7','ideal_uncapped_success':'2/3',
                'support_witness':'At adjacent true counts c and c+1, output c-C is possible only under c after completion.',
                'production_cap':2**22,'epsilon_min_count_log2_single_draw_tail':-(2**22+1)*0.01/log(2),
                'scope':'No claim that the tiny production-cap event occurred; no production entropy/cap was modified.'},
          'averaging_reference':{'grid':5000,'gamma':'0.5/51','actual_discrete_sd_formula':'grid*sqrt(2*p)/(1-p)/sqrt(n), p=exp(-gamma)',
                'continuous_reference_formula':'(Delta/epsilon)*sqrt(2)/sqrt(n)',
                'discrete_to_continuous_sd_ratio':discrete_sd/continuous_sd}},
    'elgamal':el,'oram':oram,
}
target=ROOT/'independent-medium-evidence.json'
target.write_text(json.dumps(data,indent=2)+'\n')
print(json.dumps({'file':target.name,'sha256':sha256(target.read_bytes()).hexdigest(),'dp_cases':len(dp),'elgamal_cases':24,'oram_workloads':2}))
