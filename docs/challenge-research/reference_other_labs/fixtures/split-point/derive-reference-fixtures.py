"""Bounded independent DPF calculations; no lab imports, tests, browsers or writes.

Figure 1 of the saved BGI full version supplies the correction equations.
The reviewed lab's declared AES-byte split and wire encoding specialize them.
AES blocks are obtained through cryptography/OpenSSL, not the lab's noble code.
These are local reference fixtures, not published DPF known-answer vectors.
"""
from pathlib import Path
import hashlib
import json
import platform
import datetime
import cryptography
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.backends.openssl.backend import backend

BASE = Path(__file__).resolve().parent

def aes_blocks(seed: int, counters: list[int]) -> bytes:
    encryptor = Cipher(algorithms.AES(seed.to_bytes(16, 'big')), modes.ECB()).encryptor()
    return encryptor.update(b''.join(c.to_bytes(16, 'big') for c in counters)) + encryptor.finalize()

def expand(seed: int):
    # AES-CTR from the zero initial counter; three ECB blocks suffice for 34 bytes.
    stream = aes_blocks(seed, [0, 1, 2])[:34]
    return ((int.from_bytes(stream[:16], 'big'), stream[16] & 1),
            (int.from_bytes(stream[17:33], 'big'), stream[33] & 1))

def convert(seed: int) -> int:
    # The lab's explicit domain-separated one-bit Convert specialization.
    return aes_blocks(seed, [1 << 127])[0] & 1

def generate(alpha: int, bits: int, roots: tuple[int, int]):
    seed = list(roots)
    control = [0, 1]
    corrections = []
    for direction in (int(b) for b in format(alpha, f'0{bits}b')):
        branches = [expand(seed[b]) for b in (0, 1)]
        lose = 1 - direction
        seed_cw = branches[0][lose][0] ^ branches[1][lose][0]
        left_cw = branches[0][0][1] ^ branches[1][0][1] ^ direction ^ 1
        right_cw = branches[0][1][1] ^ branches[1][1][1] ^ direction
        corrections.append((seed_cw, left_cw, right_cw))
        next_seed, next_control = [], []
        for party in (0, 1):
            next_seed.append(branches[party][direction][0] ^ (seed_cw if control[party] else 0))
            next_control.append(branches[party][direction][1] ^ (corrections[-1][direction+1] if control[party] else 0))
        seed, control = next_seed, next_control
    final = 1 ^ convert(seed[0]) ^ convert(seed[1])
    return {'bits':bits, 'roots':roots, 'corrections':corrections, 'final':final}

def evaluate(key, party: int, point: int) -> int:
    seed = key['roots'][party]
    control = party
    for level, direction in enumerate(int(b) for b in format(point, f"0{key['bits']}b")):
        seed_cw, left_cw, right_cw = key['corrections'][level]
        branch = expand(seed)[direction]
        seed = branch[0] ^ (seed_cw if control else 0)
        control = branch[1] ^ ((left_cw, right_cw)[direction] if control else 0)
    return convert(seed) ^ (control * key['final'])

def serialize(key, party: int) -> bytes:
    out = bytes([party*128 + key['bits']]) + key['roots'][party].to_bytes(16,'big')
    for seed_cw, left_cw, right_cw in key['corrections']:
        out += seed_cw.to_bytes(16,'big') + bytes([left_cw + 2*right_cw])
    return out + bytes([key['final']])

seed150 = 150 << 96
seed151 = 151 << 96
cases = [
    ('existing-singleton', 4, 11, (seed150, seed151)),
    ('zero-root-first', 4, 0, (0,1)),
    ('zero-root-middle', 4, 7, (0,1)),
    ('zero-root-last', 4, 15, (0,1)),
    ('equal-roots', 4, 11, (0,0)),
    ('opposite-roots', 4, 9, (0,(1<<128)-1)),
    ('medium-first', 8, 0, (seed150,seed151)),
    ('medium-middle', 8, 37, (seed150,seed151)),
    ('medium-last', 8, 255, (seed150,seed151)),
    ('full-first', 16, 0, (seed150,seed151)),
    ('full-shelf-index', 16, 41337, (seed150,seed151)),
    ('full-last', 16, 65535, (seed150,seed151)),
]
outputs=[]
for name,bits,alpha,roots in cases:
    key=generate(alpha,bits,roots)
    points=list(range(1<<bits)) if bits<=8 else sorted({0,1,2,alpha,65534,65535,alpha^1})
    values=[[evaluate(key,b,p) for p in points] for b in (0,1)]
    combined=[a^b for a,b in zip(*values)]
    assert combined==[int(p==alpha) for p in points],name
    enc=[serialize(key,b) for b in (0,1)]
    assert all(len(x)==18+17*bits for x in enc)
    case={'name':name,'domainBits':bits,'alpha':alpha,'rootHex':[x.to_bytes(16,'big').hex() for x in roots],
          'keyHex':[x.hex() for x in enc],'keySha256':[hashlib.sha256(x).hexdigest() for x in enc],
          'keyBytes':len(enc[0]),'points':points,'partyValues':values,'xorValues':combined,'pointIdentity':True}
    if bits<=8:
        case['litIndices']=[[p for p,v in zip(points,x) if v] for x in values]
    outputs.append(case)
singleton=outputs[0]
assert singleton['litIndices'][0]==[10]
assert singleton['partyValues'][0][11]==0
zero=expand(0)
assert zero[0][0].to_bytes(16,'big').hex()=='66e94bd4ef8a2c3b884cfa59ca342b2e'
prg=[]
for label,s in [('zero',0),('root150',seed150),('root151',seed151),('all-ff',(1<<128)-1)]:
    branches=expand(s)
    prg.append({'name':label,'seed':s.to_bytes(16,'big').hex(),
                'stream34':aes_blocks(s,[0,1,2])[:34].hex(),
                'leftSeed':branches[0][0].to_bytes(16,'big').hex(),'leftBit':branches[0][1],
                'rightSeed':branches[1][0].to_bytes(16,'big').hex(),'rightBit':branches[1][1],
                'leafBit':convert(s)})
out={'observedAtUtc':datetime.datetime.now(datetime.timezone.utc).isoformat(),
     'scope':'Executed independent bounded calculations only. No current lab function imported or run, and no published DPF KAT claim.',
     'algorithmEvidence':'EP2018-0707 Figure 1; reviewed AES byte split, leaf domain separation and wire format.',
     'runtime':{'python':platform.python_version(),'cryptography':cryptography.__version__,'openssl':backend.openssl_version_text()},
     'cases':outputs,'prg':prg,'summary':{'cases':len(outputs),'allPointIdentities':True,
           'existingSingletonParty0':[10],'existingSingletonRequestedAlpha':11,
           'maxDomainFullExpansion':256,'fullDomain65536':'Only selected point evaluations; no large scan.',
           'freshCurrentLabComparison':'Not performed; adapter/production comparison remains a later gate.'}}
(BASE/'independent-reference-fixtures.json').write_text(json.dumps(out,indent=2)+'\n')
print(json.dumps(out['summary']))
