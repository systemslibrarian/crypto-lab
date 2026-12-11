#!/usr/bin/env python3
"""Independent small-field algebra checks; imports no product code or observations.

This does not estimate AES forgery probability. The exact large-field bound is
proved in README.md; toy cases check block indexing and rearranged equations.
"""
from decimal import Decimal, localcontext
from fractions import Fraction
from itertools import permutations
from pathlib import Path
import json
import random


def mul(a, b, degree, polynomial):
    result = 0
    limit = 1 << degree
    while b:
        if b & 1:
            result ^= a
        a <<= 1
        if a & limit:
            a ^= polynomial
        b >>= 1
    return result


def seal(perm, origin, plain, header, degree, polynomial):
    current = origin
    checksum = header
    ciphertext = []
    for block in plain:
        current = mul(2, current, degree, polynomial)
        ciphertext.append(perm[block ^ current] ^ current)
        checksum ^= block
    current = mul(2, current, degree, polynomial)
    ciphertext.append(perm[checksum ^ current] ^ origin)
    return ciphertext


def opens(inverse, origin, ciphertext, header, degree, polynomial):
    current = origin
    checksum = header
    for block in ciphertext[:-1]:
        current = mul(2, current, degree, polynomial)
        checksum ^= inverse[block ^ current] ^ current
    current = mul(2, current, degree, polynomial)
    return (inverse[ciphertext[-1] ^ origin] ^ current) == checksum


q_small = 4
all_a6 = []
for a in range(q_small):
    successes = 0
    checks = 0
    for perm in permutations(range(q_small)):
        inverse = [perm.index(i) for i in range(q_small)]
        for x in range(q_small):
            for y in range(q_small):
                C = seal(perm, x, [a, a, 2], 0, 2, 0b111)
                D = seal(perm, y, [0, 0], 0, 2, 0b111)
                # Prefix nonce omitted after choosing its corresponding origin x.
                direct = opens(inverse, x, [C[0], D[1]], 0, 2, 0b111)
                t2 = mul(2, 2, 2, 0b111)
                u = mul(t2, y, 2, 0b111)
                v = a ^ mul(t2, x, 2, 0b111)
                equation = (perm[u] ^ u) == (perm[v] ^ x)
                assert direct == equation
                successes += direct
                checks += 1
    assert Fraction(successes, checks) == Fraction(1, q_small)
    all_a6.append({'a': a, 'permutations': 24, 'originPairs': 16,
                   'cases': checks, 'acceptances': successes,
                   'exactAverage': str(Fraction(successes, checks))})

rng = random.Random(20261210)
a8_cases = 4096
nonce_collision_fixtures = 0
for i in range(a8_cases):
    degree, polynomial, q = 8, 0x11B, 256
    perm, origins = list(range(q)), list(range(q))
    rng.shuffle(perm)
    rng.shuffle(origins)
    inverse = [0] * q
    for x, value in enumerate(perm):
        inverse[value] = x
    c, p1, p2, hP, hQ = 0x43, 1, 2, 0x80, 0xC0
    tc = mul(2, c, degree, polynomial)
    t2c = mul(2, tc, degree, polynomial)
    n, m = rng.randrange(q), rng.randrange(q)
    # Explicit exceptional fixtures supplement the randomized algebra checks.
    if i % 257 == 0:
        m = n
    elif i % 257 == 1:
        m = n ^ tc
    nonce_collision_fixtures += m in (n, n ^ tc)
    x, y, z = origins[n], origins[m], origins[n ^ tc]
    q1, q2 = p1, p2 ^ tc ^ t2c
    C = [n] + seal(perm, x, [p1, p2], hP, degree, polynomial)
    D = [m] + seal(perm, y, [q1, q2], hQ, degree, polynomial)
    forged = [C[0] ^ tc, C[1] ^ t2c, D[2]]
    direct = opens(inverse, origins[forged[0]], forged[1:], hQ, degree, polynomial)
    tx = mul(2, x, degree, polynomial)
    ty = mul(2, y, degree, polynomial)
    tz = mul(2, z, degree, polynomial)
    t2x = mul(2, tx, degree, polynomial)
    t2y = mul(2, ty, degree, polynomial)
    t2z = mul(2, tz, degree, polynomial)
    inputs = [p1 ^ tx, p2 ^ t2x,
              hP ^ p1 ^ p2 ^ mul(2, t2x, degree, polynomial),
              q1 ^ ty, q2 ^ t2y,
              hQ ^ q1 ^ q2 ^ mul(2, t2y, degree, polynomial)]
    assert C[1] == (perm[inputs[0]] ^ tx)
    assert D[2] == (perm[inputs[4]] ^ t2y)
    A = tx ^ tz ^ t2c
    B = hQ ^ tz ^ t2z
    w = perm[inputs[0]] ^ A
    r = inverse[w]
    equation = perm[r ^ B] == (perm[inputs[4]] ^ t2y ^ z)
    assert direct == equation
    assert len(forged) < len(C) and len(forged) < len(D)

q = 2 ** 128
a6 = Fraction(1, q)
a8 = Fraction(3, q) + Fraction(21, q - 1) + Fraction(6, q - 6) + Fraction(1, q - 7)
assert a8 < Fraction(32, q)
with localcontext() as ctx:
    ctx.prec = 80
    def dec(value):
        return str(Decimal(value.numerator) / Decimal(value.denominator))
    result = {
        'scope': 'Independent algebra and exact rational evaluation only; not product tests, not AES measurements, not a general mode-security theorem',
        'productImports': [],
        'a6SmallFieldExhaustive': all_a6,
        'a8BlockIndexingCases': a8_cases,
        'a8ExplicitAndIncidentalNonceCoincidenceCases': nonce_collision_fixtures,
        'a8AcceptanceEquationMatchedEveryCase': True,
        'q': str(q),
        'a6IndependentIdealPermutations': dec(a6),
        'a8IndependentIdealPermutationsUpperBound': dec(a8),
        'a8UpperBoundTimesQ': dec(a8 * q),
        'a8LessThan32OverQ': True,
        'a6A8CurrentStatisticalPlanContribution': dec(800 * a6 + 1200 * a8),
        'modelQualification': 'E and R are independent uniform permutations. Real AES needs an explicitly stated two-instance PRP reduction; if using a keyed ideal cipher conditioned on unequal sampled keys, add at most 1/q per game for key equality unless that effect is already included in the PRP gap.',
        'passed': True,
    }
out = Path(__file__).with_name('independent-results.json')
out.write_text(json.dumps(result, indent=2) + '\n')
print(json.dumps({'passed': True, 'a6ExhaustiveCases': sum(x['cases'] for x in all_a6),
                  'a8AlgebraCases': a8_cases,
                  'a8Bound': result['a8IndependentIdealPermutationsUpperBound'],
                  'result': str(out)}, indent=2))
