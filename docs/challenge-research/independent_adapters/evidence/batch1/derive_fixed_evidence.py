"""Independent integer/hash evidence; imports no product modules.

Constants: SEC 2 v2.0 section 2.4.1 and Java SE 21 Random documentation.
Signature equation: SEC 1 / ECDSA; affine elimination: ePrint 2025/705 section 4.
The output is a review fixture, never a replacement for published vectors.
"""
from hashlib import sha256
from pathlib import Path
import json
import hmac

P = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEFFFFFC2F
N = 0xFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFEBAAEDCE6AF48A03BBFD25E8CD0364141
G = (0x79BE667EF9DCBBAC55A06295CE870B07029BFCDB2DCE28D959F2815B16F81798,
     0x483ADA7726A3C4655DA4FBFC0E1108A8FD17B448A68554199C47D08FFB10D4B8)

def add(a, b):
    if a is None: return b
    if b is None: return a
    x, y = a; u, v = b
    if x == u and (y + v) % P == 0: return None
    slope = ((3*x*x) * pow(2*y, -1, P) if a == b else (v-y) * pow(u-x, -1, P)) % P
    X = (slope*slope-x-u) % P
    return X, (slope*(x-X)-y) % P

def mul(k, point=G):
    out = None
    while k:
        if k & 1: out = add(out, point)
        point = add(point, point); k >>= 1
    return out

def hx(v): return f"{v:064x}"
def pub(d):
    x, y = mul(d)
    return f"{2+(y&1):02x}{x:064x}"
def signature(d, k, message):
    k %= N
    if not k: return {"error": "nonce must be in [1, n-1]"}
    z = int.from_bytes(sha256(message).digest(), 'big')
    r = mul(k)[0] % N
    if not r: return {"error": "invalid nonce: r == 0"}
    s = (z+r*d)*pow(k,-1,N) % N
    if not s: return {"error": "invalid nonce: s == 0"}
    return {"z":hx(z),"r":hx(r),"s":hx(s)}

def rfc6979_nonce(d, message):
    """RFC 6979 section 3.2, qlen=holen=256, independently implemented."""
    digest=sha256(message).digest()
    reduced=(int.from_bytes(digest,'big')%N).to_bytes(32,'big')
    material=d.to_bytes(32,'big')+reduced
    K=b'\x00'*32; V=b'\x01'*32
    hm=lambda key,data: hmac.new(key,data,sha256).digest()
    K=hm(K,V+b'\x00'+material);V=hm(K,V)
    K=hm(K,V+b'\x01'+material);V=hm(K,V)
    while True:
        V=hm(K,V); candidate=int.from_bytes(V,'big')
        if 0<candidate<N:return candidate
        K=hm(K,V+b'\x00');V=hm(K,V)

def pair(d,k,policy):
    a=signature(d,k,b'\x01'); b=signature(d,k+(policy=='counter'),b'\x02')
    out={"policy":policy,"d":hx(d),"firstNonce":hx(k),"publicKey":pub(d),"a":a,"b":b}
    if 'error' not in a and 'error' not in b:
        z1,r1,s1=(int(a[t],16) for t in ('z','r','s'))
        z2,r2,s2=(int(b[t],16) for t in ('z','r','s'))
        denominator=(s2*r1-s1*r2)%N
        numerator=(s1*z2-s2*z1-s1*s2)%N
        out.update(counterDenominator=hx(denominator),counterNumerator=hx(numerator),sameR=r1==r2)
        if denominator: out['counterRecovered']=hx(numerator*pow(denominator,-1,N)%N)
        if s1!=s2:
            reused=(z1-z2)*pow(s1-s2,-1,N)%N
            out['reuseRecovered']=hx((s1*reused-z1)*pow(r1,-1,N)%N)
    return out

z1=int.from_bytes(sha256(b'\x01').digest(),'big')
z2=int.from_bytes(sha256(b'\x02').digest(),'big')
r1=G[0]%N; r2=mul(2)[0]%N
degenerate_d=(z2*pow(r2,-1,N)-2*z1*pow(r1,-1,N))%N
zero_s_d=-z1*pow(r1,-1,N)%N
accidental_reuse_d=z2*pow(r2-2*r1,-1,N)%N
cases={
    'reuse-valid':pair(7,11,'reuse'),
    'counter-valid':pair(7,11,'counter'),
    'counter-zero-determinant':pair(degenerate_d,1,'counter'),
    'counter-opposite-points':pair(7,(N-1)//2,'counter'),
    'counter-wraps-to-zero':pair(7,N-1,'counter'),
    'reuse-zero-s':pair(zero_s_d,1,'reuse'),
    'counter-reuse-algebra-accidental-win':pair(accidental_reuse_d,1,'counter'),
}
cases['rfc6979-valid']={'policy':'rfc6979','d':hx(7),'publicKey':pub(7),
    'a':signature(7,rfc6979_nonce(7,b'\x01'),b'\x01'),
    'b':signature(7,rfc6979_nonce(7,b'\x02'),b'\x02')}
assert cases['reuse-valid']['reuseRecovered']==hx(7)
assert cases['counter-valid']['counterRecovered']==hx(7)
assert cases['counter-zero-determinant']['counterDenominator']==hx(0)
assert cases['counter-zero-determinant']['counterNumerator']==hx(0)
assert cases['counter-opposite-points']['sameR']
assert cases['counter-reuse-algebra-accidental-win']['reuseRecovered']==hx(accidental_reuse_d)

A=0x5DEECE66D; M=1<<48; WIDTH=1<<16
separation, delta = min((min(A*d%M, M-A*d%M),d) for d in range(1,WIDTH))
assert separation>=WIDTH
nearest=[]
for t in range(7):
    q=t*M//A
    for d in (q,q+1):
        if 1<=d<WIDTH: nearest.append({'t':t,'delta':d,'distance':abs(A*d-t*M)})
assert min(x['distance'] for x in nearest)==separation
def java(seed,count=3):
    s=(seed^A)&(M-1);out=[];states=[]
    for _ in range(count):
        s=(s*A+11)&(M-1);states.append(f'{s:012x}')
        w=s>>16;out.append(w-(1<<32) if w>=(1<<31) else w)
    return {'seed':f'{seed:012x}','outputs':out,'states':states}

yes={sha256(bytes([r])+b'yes').hexdigest() for r in range(256)}
no={sha256(bytes([r])+b'no').hexdigest() for r in range(256)}
unsalted_yes=sha256(b'yes').hexdigest();unsalted_no=sha256(b'no').hexdigest()
hash_cases=[]
for mode,r0,r1salt in [('short-salt',bytes([7]),bytes([9])),('salted',bytes([1])*32,bytes([2])*32)]:
    hash_cases.append({'mode':mode,'salt0':r0.hex(),'salt1':r1salt.hex(),
       'm0':'yes','m1':'no','commitment0':sha256(r0+b'yes').hexdigest(),
       'commitment1':sha256(r1salt+b'no').hexdigest()})

# P-256 parameters from SEC2 section2.4.2. The H label is the lab's public
# construction specification, independently evaluated here (not a published vector).
PP=0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff
AA=PP-3
BB=0x5ac635d8aa3a93e7b3ebbd55769886bc651d06b0cc53b0f63bce3c3e27d2604b
NN=0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551
GG=(0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296,
    0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5)
def p256_add(p,q):
    if p is None:return q
    if q is None:return p
    x,y=p;u,v=q
    if x==u and (y+v)%PP==0:return None
    slope=((3*x*x+AA)*pow(2*y,-1,PP) if p==q else (v-y)*pow(u-x,-1,PP))%PP
    xx=(slope*slope-x-u)%PP
    return xx,(slope*(x-xx)-y)%PP
def p256_mul(k,point):
    result=None
    for bit in bin(k)[2:]:
        result=p256_add(result,result)
        if bit=='1':result=p256_add(result,point)
    return result
for counter in range(1024):
    label=f'crypto-lab-commit-gate/pedersen/H/hash-to-curve/{counter}'
    x=int.from_bytes(sha256(label.encode()).digest(),'big')%PP
    rhs=(x**3+AA*x+BB)%PP;y=pow(rhs,(PP+1)//4,PP)
    if y*y%PP==rhs:
        H=x, min(y,PP-y) if min(y,PP-y)%2==0 else max(y,PP-y)
        break
else:raise AssertionError('No H')
assert H[1]%2==0 and p256_mul(NN,H) is None and p256_mul(NN,GG) is None
def pedersen_encoding(message,blinder):
    m=int.from_bytes(b'\x01'+message.encode(),'big')
    point=p256_add(p256_mul(blinder,GG),p256_mul(m,H))
    return '00' if point is None else '04'+hx(point[0])+hx(point[1])
pedersen={'m0':'yes','m1':'no','scalar0':hx(0),'scalar1':hx(2),
          'commitment0':pedersen_encoding('yes',0),'commitment1':pedersen_encoding('no',2),
          'Hcounter':counter,'H':{'x':hx(H[0]),'y':hx(H[1])},
          'provenance':'P-256 group arithmetic independently computed from SEC2 constants. The public H label and even-y choice are the existing teaching construction, not RFC9380.'}
out={'derivation':'Independent Python integer arithmetic and hashlib.sha256; no product imports',
 'source_urls':{'secp256k1':'https://www.secg.org/sec2-v2.pdf#page=13','java':'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Random.html','affine':'https://eprint.iacr.org/2025/705'},
 'ecdsa':{'order':hx(N),'messageHashesDistinctModuloN':(z1-z2)%N!=0,'cases':cases},
 'java':{'multiplier':str(A),'modulus':str(M),'hiddenBits':16,'minimumCircularSeparation':separation,'minimizingDelta':delta,'nearestMultipleWitnesses':nearest,'fixtures':[java(s) for s in (0,42,123456789,0x010203040506,(1<<48)-1)],'proof':'If the first full nextInt is equal, two possible states differ by 1..65535. Equal nextInt after stepping requires circular distance of A*delta modulo 2^48 below65536. The exhaustive delta check (also reduced to nearest multiples) rules this out for every possible first state.'},
 'hashCommitment':{'m0':'yes','m1':'no','unsalted0':unsalted_yes,'unsalted1':unsalted_no,'oneByteDistinct0':len(yes),'oneByteDistinct1':len(no),'oneByteCrossCollisions':len(yes&no),'unsaltedM0MatchesAnyOneByte':unsalted_yes in yes|no,'fixtures':hash_cases,'limit':'The finite checks establish exact behavior only for the fixed yes/no and one-byte inputs. They do not exhaust 32-byte salts or prove computational hiding.'},
 'pedersen':pedersen}
Path(__file__).with_name('independent-fixed-evidence.json').write_text(json.dumps(out,indent=2)+'\n')
print(json.dumps({'ecdsaCases':len(cases),'javaMinimumSeparation':separation,'oneByteCrossCollisions':len(yes&no)}))
