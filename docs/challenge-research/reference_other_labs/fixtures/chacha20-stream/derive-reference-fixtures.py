"""Independent RFC-derived fixtures; no repository modules are imported.

Prepared during the root timing freeze. Execute only after that freeze ends.
Uses Python integer arithmetic plus Node/OpenSSL as an independent byte oracle.
This is not a lab test, browser run, deployment, or proof of general security.
"""
import json
import struct
import subprocess
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

B = Path(__file__).parent
MASK = (1 << 32) - 1

def rotate(x, distance):
    return ((x << distance) | (x >> (32 - distance))) & MASK

def quarter(a, b, c, d):
    trace = []
    # Each pair below is one add/xor/rotate pair from RFC8439 §2.1.
    # The second pass reuses the updated four words with different rotations.
    for first, second in [(16, 12), (8, 7)]:
        a = (a + b) % (1 << 32)
        d = rotate(d ^ a, first)
        trace.append([a, b, c, d])
        c = (c + d) % (1 << 32)
        b = rotate(b ^ c, second)
        trace.append([a, b, c, d])
    return trace

def block(key, nonce, counter):
    assert len(key) == 32 and len(nonce) == 12 and 0 <= counter <= MASK
    initial = list(struct.unpack('<4I', b'expand 32-byte k'))
    initial += list(struct.unpack('<8I', key))
    initial += [counter] + list(struct.unpack('<3I', nonce))
    words = initial.copy()
    snapshots = []
    for round_number in range(20):
        diagonal = round_number % 2
        for column in range(4):
            # In a diagonal round, row r visits column (column+r) mod 4.
            indices = [4 * row + (column + diagonal * row) % 4 for row in range(4)]
            result = quarter(*(words[j] for j in indices))[-1]
            for j, v in zip(indices, result):
                words[j] = v
            snapshots.append(words.copy())
    final = [(a + b) & MASK for a, b in zip(initial, words)]
    return {'initial':initial, 'snapshots':snapshots, 'final':final,
            'bytes':struct.pack('<16I', *final)}

def stream(key, nonce, length, counter=0):
    assert counter + (length + 63) // 64 <= 1 << 32
    return b''.join(block(key, nonce, counter + i)['bytes']
                    for i in range((length + 63) // 64))[:length]

def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

def hex_words(words):
    return [f'{x:08x}' for x in words]

q = quarter(0x11111111, 0x01020304, 0x9b8d6f43, 0x01234567)
assert q[-1] == [0xea2a92f4, 0xcb1cf8ce, 0x4581472e, 0x5881c4bb]
key = bytes(range(32))
nonce = bytes.fromhex('000000090000004a00000000')
rfc = block(key, nonce, 1)
expected = ('10f1e7e4d13b5915500fdd1fa32071c4c7d1f4c733c068030422aa9ac3d46c4e'
            'd2826446079faa0914c2d705d98b02a2b5129cd1de164eb9cbd083e8a2503c4e')
assert rfc['bytes'].hex() == expected
assert hex_words(rfc['snapshots'][-1]) == [
    '837778ab','e238d763','a67ae21e','5950bb2f','c4f2d0c7','fc62bb2f','8fa018fc','3f5ec7b7',
    '335271c2','f29489f3','eabda8fc','82e46ebd','d19c12b4','b04e16de','9e83d0cb','4e3c50a2']

inputs = [
    {'name':'RFC8439-block','key':key.hex(),'nonce':nonce.hex(),'counter':1,'length':64},
    {'name':'zero-key-nonce','key':bytes(32).hex(),'nonce':bytes(12).hex(),'counter':0,'length':64},
    {'name':'cross-block-129','key':key.hex(),'nonce':nonce.hex(),'counter':0,'length':129},
    {'name':'last-counter-single-block','key':key.hex(),'nonce':nonce.hex(),'counter':MASK,'length':64},
    {'name':'challenge-target','key':(bytes([7])*32).hex(),'nonce':(bytes([9])*12).hex(),'counter':0,'length':35},
    {'name':'challenge-distinct-nonce','key':(bytes([7])*32).hex(),'nonce':(bytes([0x42])*12).hex(),'counter':0,'length':35},
]
js = r"""
import { createCipheriv } from 'node:crypto';
import fs from 'node:fs';
const inputs = JSON.parse(fs.readFileSync(0, 'utf8'));
const rows = inputs.map(x => {
  const iv = Buffer.alloc(16); iv.writeUInt32LE(x.counter,0);
  Buffer.from(x.nonce,'hex').copy(iv,4);
  const cipher = createCipheriv('chacha20', Buffer.from(x.key,'hex'), iv);
  const value = Buffer.concat([cipher.update(Buffer.alloc(x.length)),cipher.final()]);
  return {name:x.name,keystreamHex:value.toString('hex')};
});
const text = String.fromCodePoint(0xfeff) + 'A café 🦊';
const encoded = new TextEncoder().encode(text);
const defaultDecoded = new TextDecoder().decode(encoded);
const preserved = new TextDecoder('utf-8',{ignoreBOM:true}).decode(encoded);
process.stdout.write(JSON.stringify({rows,bom:{input:text,encodedHex:Buffer.from(encoded).toString('hex'),
  defaultDecoded,defaultPreserved:defaultDecoded===text,ignoreBOMDecoded:preserved,
  ignoreBOMPreserved:preserved===text},node:process.version,openssl:process.versions.openssl}));
"""
native = json.loads(subprocess.run(['node','--input-type=module','-e',js],
    input=json.dumps(inputs),text=True,capture_output=True,check=True).stdout)
fixtures=[]
for x, actual in zip(inputs,native['rows']):
    independently_derived = stream(bytes.fromhex(x['key']),bytes.fromhex(x['nonce']),x['length'],x['counter'])
    assert independently_derived.hex() == actual['keystreamHex']
    fixtures.append({**x,**actual,'pythonReferenceMatchesOpenSSL':True})
assert native['bom']['defaultPreserved'] is False
assert native['bom']['ignoreBOMPreserved'] is True

secret = b'river lantern copper lantern pocket'
ks = bytes.fromhex(fixtures[4]['keystreamHex']); other = bytes.fromhex(fixtures[5]['keystreamHex'])
target_ct = xor(secret,ks)
recovered = xor(target_ct,ks)
fresh_candidate = xor(target_ct,other)
assert recovered == secret and fresh_candidate != secret
words = ['river','lantern','copper','meadow','signal','harbor','violet','engine',
         'garden','silver','winter','candle','orchard','falcon','marble','thunder',
         'velvet','compass','quarry','ember','glacier','saddle','beacon','willow',
         'canyon','pepper','mirror','anchor','bramble','cobalt','tunnel','pocket']
lengths = Counter({4:1})
for _ in range(5):
    nxt = Counter()
    for total, count in lengths.items():
        for word in words:
            nxt[total+len(word)] += count
    lengths = nxt
assert sum(lengths.values()) == 32**5
assert ' '.join(words[i & 31] for i in [0,1,2,33,31]) == secret.decode('ascii')

out = {
    'createdAtUtc':datetime.now(timezone.utc).isoformat(),
    'scope':'Independent arithmetic and standard-runtime evidence only; no lab modules imported and no lab tests/build/browser executed.',
    'quarterRound':{'input':['11111111','01020304','9b8d6f43','01234567'],'steps':[hex_words(v) for v in q]},
    'researchTrace':{'key':key.hex(),'nonce':nonce.hex(),'counter':1,'initialState':hex_words(rfc['initial']),
                     'workingStateAfterWholeRounds':{str(n):hex_words(rfc['snapshots'][4*n-1]) for n in [6,7,20]},
                     'full20RoundOutput':rfc['bytes'].hex(),
                     'boundary':'6/7 endpoints are pre-feed-forward states, not keystream and not the cited attack.'},
    'nativeOracle':{'node':native['node'],'openssl':native['openssl'],'fixtures':fixtures,
                    'layoutBoundary':'All checks use counter32 LE || nonce96, with no counter32 overflow. OpenSSL layout is compatible for this limited domain; this does not validate wraparound.'},
    'challengeFixture':{'key':(bytes([7])*32).hex(),'targetNonce':(bytes([9])*12).hex(),
                         'wordBytes':[0,1,2,33,31],'secret':secret.decode(), 'targetCiphertext':target_ct.hex(),
                         'zeroQueryCiphertext':ks.hex(),'reusedRecovered':recovered.decode(),
                         'distinctQueryNonce':(bytes([0x42])*12).hex(),'distinctQueryCiphertext':other.hex(),
                         'freshCandidateBytes':fresh_candidate.hex(),'freshCandidateLatin1':fresh_candidate.decode('latin1'),
                         'freshCandidateMatches':False,'scope':'One fixed positive and one fixed negative fixture, not a proof that fresh mode can never succeed.'},
    'messagePrior':{'wordCount':32,'wordsPerMessage':5,'unconditionalSequenceCount':32**5,
                    'sequencesByVisibleByteLength':dict(sorted(lengths.items())),
                    'scope':'Ciphertext length leaks the length bucket; do not describe the finite worked-program control as a general guessing bound.'},
    'nonceCollisionModel':{'workedProgramQueries':1,'targetQueryCollisionProbability':'2^-96',
                           'conditionalDistinctNonceIdealGuessProbability':'2^(-8L)',
                           'idealModelMixture':'2^-96 + (1-2^-96)*2^(-8L)',
                           'N_random_nonce_collision_approx':'N(N-1)/2^97',
                           'at_N_2pow32':'approximately 2^-33',
                           'scope':'Random-function idealization, not a proved ChaCha20 security theorem. Keep the actual sampler and finite controls unchanged.'},
    'textDecoderBOM':native['bom'],
}
(B/'independent-reference-fixtures.json').write_text(json.dumps(out,ensure_ascii=True,indent=2)+'\n')
print(json.dumps({'nativeByteChecks':len(fixtures),'allMatch':True,'rfcQuarterRound':True,'rfcFullBlock':True,
                  'researchWholeRoundStates':[6,7,20],'challengeReusedRecovered':True,'challengeDistinctNonceCandidateWrong':True,
                  'messageLengths':list(sorted(lengths)),'textDecoderDropsLeadingBOM':True,'explicitBOMPolicyPreserves':True}))
