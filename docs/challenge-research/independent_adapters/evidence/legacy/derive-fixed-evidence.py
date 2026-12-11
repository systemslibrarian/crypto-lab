"""Independent public test fixtures. This file imports no lab implementation.

RSA equations: RFC 8017 §§4, 5.1 and 7.1.1; SHA-256 MGF1: Appendix B.2.1.
DC-net equations: Chaum (1988), §§1.1–1.4, applied bytewise to the five-cycle.
Every key below is PUBLIC TEST DATA, deterministically derived from its label.
It must never be used to protect data.
"""
from base64 import urlsafe_b64encode
from hashlib import sha256, shake_256, md5
from math import gcd
from pathlib import Path
import json
from sympy import isprime, nextprime

ROOT = Path(__file__).resolve().parent


def b64u(n):
    return urlsafe_b64encode(n.to_bytes((n.bit_length() + 7) // 8, "big")).decode().rstrip("=")


def mgf1(seed, length):
    return b"".join(sha256(seed + i.to_bytes(4, "big")).digest()
                    for i in range((length + 31) // 32))[:length]


def xor(a, b):
    assert len(a) == len(b)
    return bytes(x ^ y for x, y in zip(a, b))


def oaep_encode(message, seed, length=256):
    hlen = 32
    assert len(seed) == hlen
    db = sha256(b"").digest() + bytes(length - len(message) - 2 * hlen - 2) + b"\x01" + message
    masked_db = xor(db, mgf1(seed, length - hlen - 1))
    return b"\0" + xor(seed, mgf1(masked_db, hlen)) + masked_db


def fixed_prime(label):
    # Both high bits are set so the product has exactly 2048 bits.
    candidate = int.from_bytes(shake_256(label).digest(128), "big") | (3 << 1022) | 1
    return int(nextprime(candidate))


p = fixed_prime(b"crypto-lab independent OAEP fixture p; public test key only")
q = fixed_prime(b"crypto-lab independent OAEP fixture q; public test key only")
e = 65537
n = p * q
phi = (p - 1) * (q - 1)
assert p != q and isprime(p) and isprime(q) and n.bit_length() == 2048
assert gcd(e, phi) == 1
d = pow(e, -1, phi)
public_jwk = {"kty": "RSA", "alg": "RSA-OAEP-256", "ext": True, "n": b64u(n), "e": b64u(e)}
private_jwk = dict(public_jwk, d=b64u(d), p=b64u(p), q=b64u(q), dp=b64u(d % (p - 1)),
                   dq=b64u(d % (q - 1)), qi=b64u(pow(q, -1, p)))
seed = bytes(range(32))
em = oaep_encode(b"YES", seed)
assert int.from_bytes(em, "big") < n
c = pow(int.from_bytes(em, "big"), e, n)
assert pow(c, d, n).to_bytes(256, "big") == em

tp, tq, te = 65521, 65519, 65537
assert isprime(tp) and isprime(tq)
tn, tphi = tp * tq, (tp - 1) * (tq - 1)
td = pow(te, -1, tphi)
textbook = {k: format(v, "x") for k, v in dict(p=tp, q=tq, n=tn, e=te, d=td, phi=tphi).items()}
textbook["messages"] = {
    message: {"integer": str(int.from_bytes(message.encode("ascii"), "big")),
              "ciphertext": format(pow(int.from_bytes(message.encode("ascii"), "big"), te, tn), "08x")}
    for message in ["YES", "NO", "A"]
}

edges = {"A": ["AB", "EA"], "B": ["AB", "BC"], "C": ["BC", "CD"],
         "D": ["CD", "DE"], "E": ["DE", "EA"]}
masks = dict(zip(["AB", "BC", "CD", "DE", "EA"],
                ["0001020304050607", "1020304050607080", "1122334455667788",
                 "ffeeddccbbaa9988", "89abcdef01234567"]))
payload = "deadbeefcafebabe"
worlds = []
for sender in ["C", "E"]:
    broadcasts = {}
    for participant, incident in edges.items():
        value = xor(bytes.fromhex(masks[incident[0]]), bytes.fromhex(masks[incident[1]]))
        if participant == sender:
            value = xor(value, bytes.fromhex(payload))
        broadcasts[participant] = value.hex()
    aggregate = bytes(8)
    for value in broadcasts.values():
        aggregate = xor(aggregate, bytes.fromhex(value))
    assert aggregate.hex() == payload
    worlds.append(broadcasts)

result = {
    "scope": "Public test data only. Independent Python derivation; no lab imports or product output.",
    "references": {
        "rsa": "RFC 8017 §§4, 5.1.1–5.1.2, 7.1.1 and Appendix B.2.1; saved CL18904",
        "dcnet": "Chaum, The dining cryptographers problem (1988), §§1.1–1.4; saved CL17461",
    },
    "rsa": {"textbook": textbook, "oaep": {
        "publicJwk": public_jwk, "privateJwk": private_jwk, "nHex": format(n, "x"),
        "dHex": format(d, "x"), "fixedSeedHex": seed.hex(), "referenceMessage": "YES",
        "referenceCiphertext": format(c, "0512x"), "encodedMessage": em.hex(),
    }},
    "dcnet": {"payload": payload, "edges": edges, "masks": masks, "worlds": worlds,
              "coalitions": {"observer": [], "isolating": ["B", "D"], "path": ["B"]},
              "knownEdges": {"observer": [], "isolating": ["AB", "BC", "CD", "DE"], "path": ["AB", "BC"]}},
    "bcryptMd5Anchor": {"password": "dragon", "md5": md5(b"dragon").hexdigest()},
}
target = ROOT / "independent-fixed-evidence.json"
target.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps({"file": target.name, "sha256": sha256(target.read_bytes()).hexdigest(),
                  "oaepKeyBits": n.bit_length(), "textbookMessages": len(textbook["messages"]), "dcnetWorlds": len(worlds)}))
