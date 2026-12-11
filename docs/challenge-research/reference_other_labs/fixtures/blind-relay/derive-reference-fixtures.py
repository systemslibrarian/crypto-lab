"""Independent bounded reference; no lab imports, browser, builds, or production edits.

RFC 9180 Sections 4.1, 5.1, 5.3 and RFC 9458 Sections 4.3/4.4, Appendix A.
The X25519 and AEAD primitives are supplied by Python cryptography/OpenSSL.
Published constants are transcribed from RFC 9458, not derived from lab outputs.
The four-client examples reproduce only the public worked construction, not
an empirical traffic-analysis success rate or a universal security bound.
"""
from __future__ import annotations

import collections
import datetime
import hashlib
import hmac
import json
import pathlib
import urllib.parse

import cryptography
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from cryptography.hazmat.primitives.ciphers.aead import AESGCM, ChaCha20Poly1305

HERE = pathlib.Path(__file__).resolve().parent


def rawpub(key):
    return key.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)


def extract(salt, ikm):
    return hmac.new(salt or bytes(32), ikm, hashlib.sha256).digest()


def expand(prk, info, length):
    result = b''
    previous = b''
    for counter in range(1, (length + 31) // 32 + 1):
        previous = hmac.new(prk, previous + info + bytes([counter]), hashlib.sha256).digest()
        result += previous
    return result[:length]


def lextract(suite, salt, label, ikm):
    return extract(salt, b'HPKE-v1' + suite + label + ikm)


def lexpand(suite, prk, label, info, length):
    return expand(prk, length.to_bytes(2, 'big') + b'HPKE-v1' + suite + label + info, length)


def schedule(sk_r, sk_e, aead_id, info):
    pk_r, enc = rawpub(sk_r), rawpub(sk_e)
    dh_sender, dh_receiver = sk_e.exchange(sk_r.public_key()), sk_r.exchange(sk_e.public_key())
    assert dh_sender == dh_receiver
    kem_suite = b'KEM\x00\x20'
    eae_prk = lextract(kem_suite, b'', b'eae_prk', dh_sender)
    shared = lexpand(kem_suite, eae_prk, b'shared_secret', enc + pk_r, 32)
    suite = b'HPKE\x00\x20\x00\x01' + aead_id.to_bytes(2, 'big')
    context = b'\x00' + lextract(suite, b'', b'psk_id_hash', b'') + lextract(suite, b'', b'info_hash', info)
    secret = lextract(suite, shared, b'secret', b'')
    nk = 16 if aead_id == 1 else 32
    return {
        'suite': suite,
        'enc': enc,
        'key': lexpand(suite, secret, b'key', context, nk),
        'nonce': lexpand(suite, secret, b'base_nonce', context, 12),
        'exporter': lexpand(suite, secret, b'exp', context, 32),
    }


def response_keys(s, response_nonce, aead_id):
    nk = 16 if aead_id == 1 else 32
    secret = lexpand(s['suite'], s['exporter'], b'sec', b'message/bhttp response', nk)
    salt = s['enc'] + response_nonce
    prk = extract(salt, secret)
    return {'secret': secret, 'salt': salt, 'prk': prk, 'key': expand(prk, b'key', nk), 'nonce': expand(prk, b'nonce', 12)}


def varint(n):
    if n < 64:
        return bytes([n])
    if n < 16384:
        return (n | 0x4000).to_bytes(2, 'big')
    if n < 2**30:
        return (n | 0x80000000).to_bytes(4, 'big')
    raise ValueError('Outside this small reference input range')


def bhttp_request(method, authority, path):
    # Known-length, no fields/content/trailers; RFC 9292 truncation permitted.
    fields = [method, 'https', authority, path]
    return b'\x00' + b''.join(varint(len(x.encode())) + x.encode() for x in fields)


def bhttp_decode_empty_sections(data):
    # Only the request control data and omitted/zero empty sections used here.
    def readvar(pos):
        width = 1 << (data[pos] >> 6)
        return int.from_bytes(data[pos:pos+width], 'big') & ((1 << (8*width-2)) - 1), pos+width
    framing, pos = readvar(0)
    assert framing == 0
    fields = []
    for _ in range(4):
        n, pos = readvar(pos)
        fields.append(data[pos:pos+n].decode('utf-8'))
        pos += n
    assert not any(data[pos:])
    return fields


def size_join(relay, gateway):
    r, g = collections.defaultdict(list), collections.defaultdict(list)
    for row in relay:
        r[row['size']].append(row)
    for row in gateway:
        g[row['size']].append(row)
    matches, ambiguous = [], []
    for n in sorted(set(r) | set(g)):
        if len(r[n]) == len(g[n]) == 1:
            matches.append([r[n][0]['clientIp'], g[n][0]['requestLine']])
        else:
            ambiguous.append({'size': n, 'clients': len(r[n]), 'requests': len(g[n])})
    return {'matched': matches, 'ambiguous': ambiguous}


def timing_join(relay, gateway, window=5):
    matches, unmatched = [], []
    for g in gateway:
        candidates = [r for r in relay if 0 < g['at']-r['at'] <= window]
        if len(candidates) == 1:
            matches.append([candidates[0]['clientIp'], g['requestLine']])
        else:
            unmatched.append(g['requestLine'])
    return {'matched': matches, 'unmatched': unmatched}


def main():
    checks = []
    def equal(name, observed, expected):
        assert observed == expected, name
        checks.append({'name': name, 'passed': True, 'observed': observed.hex() if isinstance(observed, bytes) else observed})

    skr = X25519PrivateKey.from_private_bytes(bytes.fromhex('3c168975674b2fa8e465970b79c8dcf09f1c741626480bd4c6162fc5b6a98e1a'))
    ske = X25519PrivateKey.from_private_bytes(bytes.fromhex('bc51d5e930bda26589890ac7032f70ad12e4ecb37abb1b65b1256c9c48999c73'))
    pk = bytes.fromhex('31e1f05a740102115220e9af918f738674aec95f54db6e04eb705aae8e798155')
    enc = bytes.fromhex('4b28f881333e7c164ffc499ad9796f877f4e1051ee6d31bad19dec96c208b472')
    header = bytes.fromhex('01002000010001')
    info = b'message/bhttp request\x00' + header
    plaintext = bhttp_request('GET', 'example.com', '/')
    equal('published gateway public key', rawpub(skr), pk)
    equal('published ephemeral public key', rawpub(ske), enc)
    equal('published 45-byte two-suite key configuration', b'\x01\x00\x20' + pk + b'\x00\x08\x00\x01\x00\x01\x00\x01\x00\x03', bytes.fromhex('01002031e1f05a740102115220e9af918f738674aec95f54db6e04eb705aae8e79815500080001000100010003'))
    equal('published BHTTP request', plaintext, bytes.fromhex('00034745540568747470730b6578616d706c652e636f6d012f'))
    equal('published HPKE request info', info, bytes.fromhex('6d6573736167652f626874747020726571756573740001002000010001'))
    s = schedule(skr, ske, 1, info)
    ct = AESGCM(s['key']).encrypt(s['nonce'], plaintext, b'')
    wire = header + enc + ct
    expected_wire = bytes.fromhex('010020000100014b28f881333e7c164ffc499ad9796f877f4e1051ee6d31bad19dec96c208b4726374e469135906992e1268c594d2a10c695d858c40a026e7965e7d86b83dd440b2c0185204b4d63525')
    equal('published encapsulated request from independent sender schedule', wire, expected_wire)
    equal('independent request opening', AESGCM(s['key']).decrypt(s['nonce'], ct, b''), plaintext)
    nonce = bytes.fromhex('c789e7151fcba46158ca84b04464910d')
    response = b'\x01' + varint(200)
    equal('published minimal BHTTP 200', response, bytes.fromhex('0140c8'))
    r = response_keys(s, nonce, 1)
    expected = {
        'secret': '62d87a6ba569ee81014c2641f52bea36',
        'salt': '4b28f881333e7c164ffc499ad9796f877f4e1051ee6d31bad19dec96c208b472c789e7151fcba46158ca84b04464910d',
        'prk': '979aaeae066cf211ab407b31ae49767f344e1501e475c84e8aff547cc5a683db',
        'key': '5d0172a080e428b16d298c4ea0db620d',
        'nonce': 'f6bf1aeb88d6df87007fa263',
    }
    for label, value in expected.items():
        equal('published response '+label, r[label], bytes.fromhex(value))
    response_wire = nonce + AESGCM(r['key']).encrypt(r['nonce'], response, b'')
    equal('published encapsulated response', response_wire, bytes.fromhex('c789e7151fcba46158ca84b04464910d86f9013e404feea014e7be4a441f234f857fbd'))
    equal('independent response opening', AESGCM(r['key']).decrypt(r['nonce'], response_wire[16:], b''), response)
    equal('distinct request/response key and nonce', s['key'] != r['key'] and s['nonce'] != r['nonce'], True)
    equal('export label binding', lexpand(s['suite'], s['exporter'], b'sec', b'message/bhttp respons!', 16) != r['secret'], True)

    length_cases = []
    for aead_id, cls, nk in [(1, AESGCM, 16), (3, ChaCha20Poly1305, 32)]:
        hdr = bytes.fromhex('0100200001') + aead_id.to_bytes(2, 'big')
        sc = schedule(skr, ske, aead_id, b'message/bhttp request\x00'+hdr)
        for n in [0, 25, 256]:
            msg = bytes(n)
            wire_len = len(hdr + sc['enc'] + cls(sc['key']).encrypt(sc['nonce'], msg, b''))
            rsc = response_keys(sc, bytes(nk), aead_id)
            response_len = nk + len(cls(rsc['key']).encrypt(rsc['nonce'], msg, b''))
            assert wire_len == n+55 and response_len == n+nk+16
            length_cases.append({'aead': aead_id, 'plaintextBytes': n, 'requestBytes': wire_len, 'requestOverhead': 55, 'responseBytes': response_len, 'responseOverhead': nk+16})
    equal('request and response size formulas for both suites', len(length_cases), 6)

    ips = ['203.0.113.7', '203.0.113.21', '203.0.113.42', '203.0.113.99']
    queries = ['flu', 'chest pain symptoms', 'bankruptcy lawyer near me', 'how do I delete my search history forever']
    crowds = []
    for pad_to in [None, 256]:
        relay, gateway, details = [], [], []
        for i, (ip, query) in enumerate(zip(ips, queries)):
            path = '/search?q='+urllib.parse.quote(query, safe="~!*'()-._").replace('%20', '+')
            msg = bhttp_request('GET', 'api.example.com', path)
            original_len = len(msg)
            if pad_to is not None:
                msg = msg.ljust(pad_to, b'\x00')
            assert bhttp_decode_empty_sections(msg) == ['GET', 'https', 'api.example.com', path]
            # Deterministic reference keys are exclusively for this local fixture.
            ephem = X25519PrivateKey.from_private_bytes(hashlib.sha256(('blind-reference-'+str(i)).encode()).digest())
            sc = schedule(skr, ephem, 1, info)
            wire_len = len(header+sc['enc']+AESGCM(sc['key']).encrypt(sc['nonce'], msg, b''))
            time = i*17+(i*13)%9
            relay.append({'at':time,'clientIp':ip,'size':wire_len})
            gateway.append({'at':time+2,'requestLine':'GET '+path,'size':wire_len})
            details.append({'clientIp':ip,'query':query,'unmodifiedBhttpBytes':original_len,'paddedBhttpBytes':len(msg),'wireBytes':wire_len})
        gateway.sort(key=lambda g:(g['size'],g['requestLine']))
        sj, tj = size_join(relay,gateway), timing_join(relay,gateway)
        equal('worked crowd size match count with pad '+str(pad_to),len(sj['matched']),4 if pad_to is None else 0)
        equal('worked crowd timing match count with pad '+str(pad_to),len(tj['matched']),4)
        if pad_to is not None:
            equal('padded worked crowd ambiguity',sj['ambiguous'],[{'size':311,'clients':4,'requests':4}])
        crowds.append({'padTo':pad_to,'details':details,'relayLog':relay,'gatewayLog':gateway,'sizeJoin':sj,'timingJoin':tj})
    ambiguous_relay=[{'at':0,'clientIp':'first','size':80},{'at':1,'clientIp':'second','size':80}]
    ambiguous_gateway=[{'at':3,'requestLine':'ambiguous','size':80}]
    equal('ambiguous timing refuses a guess',timing_join(ambiguous_relay,ambiguous_gateway),{'matched':[],'unmatched':['ambiguous']})

    receipt={
        'executedAtUtc':datetime.datetime.now(datetime.timezone.utc).isoformat(),
        'status':'executed; every assertion passed',
        'method':'independent Python RFC pseudocode plus cryptography/OpenSSL; no lab imports or tests',
        'cryptographyVersion':cryptography.__version__,
        'checkedMain':'049f46aa0ebd7569a9c74a677e1872c5e15b7296',
        'references':['RFC 9180 Sections 4.1, 5.1, 5.2, 5.3','RFC 9458 Sections 4.3, 4.4 and Appendix A','RFC 9292 Sections 3.1, 3.3, 3.8'],
        'checks':checks,'assertionCount':len(checks),'lengthCases':length_cases,'crowds':crowds,
        'publishedAppendixActualWireLengths':{'request':len(wire),'response':len(response_wire),'requestPlaintext':len(plaintext),'responsePlaintext':len(response)},
        'limit':'Does not execute or validate lab JavaScript. Current main has its own 17 RFC-vector tests, which must still run during implementation. These four-client successes are finite constructed fixtures, not empirical attack rates.',
    }
    (HERE/'independent-reference-fixtures.json').write_text(json.dumps(receipt,indent=2)+'\n')
    print(json.dumps({'assertions':len(checks),'publishedRequestBytes':len(wire),'publishedResponseBytes':len(response_wire),'crowdWireBytes':[[r['wireBytes'] for r in c['details']] for c in crowds]}))


if __name__=='__main__':
    main()
