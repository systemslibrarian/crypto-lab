#!/usr/bin/env python3
"""Independent small-field counts and conservative MAC family model bound.

No product modules, trials, browsers, builds, observations, or statistical
helpers are imported. This is arithmetic under the explicit models in README.
The accepted sample counts and endpoints are literals fixed in the prior plan.
"""
from decimal import Decimal, localcontext
from fractions import Fraction
from itertools import permutations, product
from math import comb
from pathlib import Path
import json


def decimal(value):
    with localcontext() as context:
        context.prec = 85
        return str(Decimal(value.numerator) / Decimal(value.denominator))


def rational(value):
    return {"exact": str(value), "decimal": decimal(value)}


def inverse(permutation):
    result = [0] * len(permutation)
    for index, output in enumerate(permutation):
        result[output] = index
    return result


def times_t(value, degree=2, polynomial=0b111):
    value <<= 1
    return value ^ polynomial if value & (1 << degree) else value


def dcm_open_zero_three(permutation, origin, header):
    """Literal three-zero-block decryption, independently written here."""
    decrypt = inverse(permutation)
    steps = []
    current = origin
    for _ in range(3):
        current = times_t(current)
        steps.append(current)
    plaintext = [decrypt[steps[index]] ^ steps[index] for index in range(2)]
    checksum = decrypt[origin] ^ steps[2]
    return checksum == (header ^ plaintext[0] ^ plaintext[1])


def dcm_zero_equation(permutation, origin, header):
    decrypt = inverse(permutation)
    tx = times_t(origin)
    t2x = times_t(tx)
    t3x = times_t(t2x)
    return decrypt[origin] == (decrypt[tx] ^ decrypt[t2x] ^ tx ^ t2x ^ t3x ^ header)


def small_field_counts():
    q = 4
    all_permutations = list(permutations(range(q)))
    counts = {name: 0 for name in ["M1", "M2", "M3", "M4", "M5_same_key", "A1"]}
    for e in all_permutations:
        chain = e[e[1] ^ 2]
        counts["M1"] += (e[1] ^ e[2]) == 0
        counts["M2"] += chain == 0
        counts["M3"] += e[chain] == 0
        counts["M4"] += e[chain ^ 2] == 0
        counts["M5_same_key"] += e[chain] == 0
        counts["A1"] += inverse(e)[0] == 0
    expected_upper = {"M1": Fraction(0), "M2": Fraction(2, q), "M3": Fraction(3, q),
                      "M4": Fraction(3, q), "M5_same_key": Fraction(3, q), "A1": Fraction(1, q)}
    rows = {}
    for name, wins in counts.items():
        probability = Fraction(wins, len(all_permutations))
        assert probability <= expected_upper[name]
        rows[name] = {"successes": wins, "cases": len(all_permutations),
                      "probability": str(probability), "claimedUpper": str(expected_upper[name])}

    m5_independent = 0
    a3_independent = 0
    a3_same = 0
    for e in all_permutations:
        d = inverse(e)
        chain = e[e[1] ^ 2]
        a3_same += (d[e[1]] ^ e[1]) == (d[e[2]] ^ e[2])
        for r in all_permutations:
            m5_independent += r[chain] == 0
            a3_independent += (d[r[1]] ^ r[1]) == (d[r[2]] ^ r[2])
    pair_cases = len(all_permutations) ** 2
    assert Fraction(m5_independent, pair_cases) == Fraction(1, q)
    assert Fraction(a3_independent, pair_cases) == Fraction(1, q - 1)
    assert Fraction(a3_same, len(all_permutations)) == Fraction(1, q - 1)
    rows["M5_independent"] = {"successes": m5_independent, "cases": pair_cases, "probability": "1/4"}
    rows["A3_independent"] = {"successes": a3_independent, "cases": pair_cases, "probability": "1/3"}
    rows["A3_same_key"] = {"successes": a3_same, "cases": len(all_permutations), "probability": "1/3"}

    a2 = 0
    a2_cases = 0
    fixed_hash_examples = {}
    for e in all_permutations:
        u = inverse(e)[0]
        for h in product(range(q), repeat=q):
            a2 += u == h[u]
            a2_cases += 1
    assert Fraction(a2, a2_cases) == Fraction(1, q)
    for name, h in {"identity": tuple(range(q)), "constant_zero": (0,) * q,
                    "fixed_point_free": tuple(x ^ 1 for x in range(q))}.items():
        successes = sum(inverse(e)[0] == h[inverse(e)[0]] for e in all_permutations)
        fixed_hash_examples[name] = str(Fraction(successes, len(all_permutations)))
    rows["A2_independent_ideal_hash"] = {"successes": a2, "cases": a2_cases, "probability": "1/4"}
    rows["A2_fixed_hash_counterexamples_to_generic_fixed_point_claim"] = fixed_hash_examples

    dcm = []
    for header in range(q):
        successes = 0
        cases = 0
        zero_origin_successes = 0
        for e in all_permutations:
            for x0 in range(q):
                # Single-word addition is used only to demonstrate the
                # required bijection. The 128-bit proof uses four words.
                origin = (x0 + header) % q
                opened = dcm_open_zero_three(e, origin, header)
                assert opened == dcm_zero_equation(e, origin, header)
                successes += opened
                cases += 1
                if origin == 0:
                    zero_origin_successes += opened
        assert Fraction(successes, cases) == Fraction(1, q)
        assert Fraction(zero_origin_successes, len(all_permutations)) == Fraction(1, q)
        dcm.append({"header": header, "successes": successes, "cases": cases,
                    "probability": "1/4", "zeroOriginProbability": "1/4"})
    rows["A6_A7_A8_zero_three_blocks"] = dcm

    # Independent combinatorial identity for the optional tighter DCM
    # count, without evaluating field multiplication or a cipher.
    triple_counts = []
    for domain in (4, 8, 16):
        for target_delta in range(domain):
            successes = sum((a ^ b ^ c) == target_delta
                            for a, b, c in permutations(range(domain), 3))
            cases = domain * (domain - 1) * (domain - 2)
            assert Fraction(successes, cases) == Fraction(1, domain)
        triple_counts.append({"q": domain, "checkedTargets": domain, "probabilityEach": f"1/{domain}"})
    rows["three_distinct_uniform_outputs_xor_target"] = triple_counts
    return rows


def binomial_lower(n, k):
    return Fraction(sum(comb(n, j) * 3 ** (n - j) for j in range(k + 1)), 4 ** n)


def family_bound():
    q = 1 << 128
    r = 1 << 256
    a8_control = Fraction(3, q) + Fraction(21, q - 1) + Fraction(6, q - 6) + Fraction(1, q - 7)
    sound = {ref: Fraction(1, q) for ref in ("M1", "M2", "M3", "M4", "M5")}
    sound.update({ref: Fraction(1, r) for ref in ("M6", "A3", "A4", "A5")})
    sound.update({ref: Fraction(0) for ref in ("A1", "A2", "A7")})
    sound.update({"A6": Fraction(1, q), "A8": a8_control})
    starter = {"M1": Fraction(0), "M2": Fraction(2, q), "M3": Fraction(3, q),
               "M4": Fraction(3, q), "M5": Fraction(3, q), "M6": Fraction(1, r),
               "A1": Fraction(1, q), "A2": Fraction(1, q), "A3": Fraction(1, q - 1),
               "A4": Fraction(0), "A5": Fraction(0),
               "A6": Fraction(1, q) + Fraction(1, q - 2),
               "A7": Fraction(1, q) + Fraction(1, q - 2),
               "A8": Fraction(1, q) + Fraction(1, q - 2)}
    refs = [f"M{i}" for i in range(1, 7)] + [f"A{i}" for i in range(1, 9)]
    sound_counts = {ref: 1200 if ref == "A8" else 800 for ref in refs}
    starter_counts = {ref: 601 if ref == "A8" else 201 for ref in refs}
    assert sum(sound_counts.values()) == 11600
    assert sum(starter_counts.values()) == 3214
    a8_tail = 4 * binomial_lower(600, 92) + binomial_lower(800, 135)
    quantified_prior = a8_tail + Fraction(8200, q) + Fraction(1200, r)
    control_risk = sum((sound_counts[ref] * sound[ref] + starter_counts[ref] * starter[ref]) for ref in refs)
    independent_model = quantified_prior + control_risk
    # Conservative keyed-ideal extension, not needed for abstract independent
    # instances. M5 already uses 3/q and needs no extra equality term. A3 can
    # actually omit its equality term by the separate direct count; retain it
    # here to match the conservative proposed family accounting.
    equality_contribution = Fraction(sound_counts["A6"] + sound_counts["A8"] + starter_counts["A3"], q)
    keyed_ideal = independent_model + equality_contribution
    assert a8_tail < Fraction(5, 10 ** 8)
    assert keyed_ideal < Fraction(5, 10 ** 8)
    assert keyed_ideal < Fraction(1, 10 ** 6)
    assert a8_control < Fraction(32, q)
    return {
        "decisions": 196, "games": 39414,
        "models": "Independent random-function CMAC/HMAC substitutions, ideal hash substitutions, and independent uniform permutations; keyed-ideal extension accounts conservatively for equal encryption keys",
        "perGameControls": {ref: {"soundGames": sound_counts[ref], "soundEpsilon": rational(sound[ref]),
                                  "starterGames": starter_counts[ref], "starterEpsilon": rational(starter[ref])} for ref in refs},
        "a8LowerTailFamily": rational(a8_tail),
        "priorReferenceAndUniformNullContribution": rational(quantified_prior),
        "controlContributionIndependentInstances": rational(control_risk),
        "familyIndependentInstances": rational(independent_model),
        "conservativeEqualKeyContribution": rational(equality_contribution),
        "familyConservativeKeyedIdeal": rational(keyed_ideal),
        "nonBinomialContributionKeyedIdeal": rational(keyed_ideal - a8_tail),
        "gapBudgetToOneInMillion": rational(Fraction(1, 10 ** 6) - keyed_ideal),
        "realPrimitiveStatement": "P_real(false rejection) <= familyConservativeKeyedIdeal + Delta_total. Delta_total is the unquantified relevant real-to-ideal hybrid advantage; these calculations do not bound it or prove a real AES/SHA/HMAC full-family theorem.",
        "changesToExistingCountsOrAcceptanceEndpoints": False,
    }


if __name__ == "__main__":
    output = {"schema": "mac-race-control-model-supplement/v1",
              "scope": "Independent arithmetic only; no actual cipher experiments or statistical trial observations",
              "smallFieldExhaustiveCounts": small_field_counts(),
              "family": family_bound(), "passed": True}
    destination = Path(__file__).with_name("model-results.json")
    destination.write_text(json.dumps(output, indent=2) + "\n")
    print(json.dumps({"passed": True, "output": str(destination),
                      "familyKeyedIdealDecimal": output["family"]["familyConservativeKeyedIdeal"]["decimal"],
                      "nonBinomialDecimal": output["family"]["nonBinomialContributionKeyedIdeal"]["decimal"]}))
