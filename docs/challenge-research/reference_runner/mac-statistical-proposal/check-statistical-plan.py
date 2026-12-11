"""Proposed MAC Race statistical calculator; no experiments are run.

Uses exact integer binomial sums, an independent log-gamma check, and a second
exact geometric tail bound. Reads no production source or experimental data.
Run only after the implementing agent releases mutation timing:
    python -B check-statistical-plan.py statistical-plan.json
"""

import json
import math
import sys
from decimal import Decimal, localcontext
from fractions import Fraction
from pathlib import Path


def binomial_interval(n, p, low, high):
    """Exact rational probability for an inclusive integer interval."""
    low, high = max(0, low), min(n, high)
    if low > high:
        return Fraction(0)
    a, b = p.numerator, p.denominator
    numerator = sum(math.comb(n, k) * a ** k * (b - a) ** (n - k)
                    for k in range(low, high + 1))
    return Fraction(numerator, b ** n)


def decimal(value):
    with localcontext() as context:
        context.prec = 90
        return str(Decimal(value.numerator) / Decimal(value.denominator))


def log_gamma_interval(n, p, low, high):
    p = float(p)
    return math.fsum(math.exp(math.lgamma(n + 1) - math.lgamma(k + 1)
                             - math.lgamma(n - k + 1) + k * math.log(p)
                             + (n - k) * math.log1p(-p))
                     for k in range(max(0, low), min(n, high) + 1))


def event(n, minimum):
    p = Fraction(1, 4)
    k = minimum - 1
    exact = binomial_interval(n, p, 0, k)
    alternate = log_gamma_interval(n, p, 0, k)
    relative = abs(float(exact) - alternate) / float(exact)
    if relative > 1e-9:
        raise AssertionError(f"Independent summations disagree: {relative}")
    # P[X=j-1]/P[X=j] = 3j/(n-j+1), increasing with j. For j<=k,
    # bounding every backwards ratio by its value at k gives a geometric sum.
    backwards_ratio = Fraction(3 * k, n - k + 1)
    if not 0 <= backwards_ratio < 1:
        raise AssertionError("Tail endpoint is not below the binomial mode")
    mass = binomial_interval(n, p, k, k)
    geometric = mass / (1 - backwards_ratio)
    if exact > geometric:
        raise AssertionError("Independent geometric upper bound was violated")
    return {
        "trials": n, "minimumWins": minimum, "maximumWins": n,
        "model": "Independent games with success probability at least 1/4; worst lower tail is at p=1/4",
        "falseRejectionDecimal": decimal(exact),
        "falseRejectionExact": f"{exact.numerator}/{exact.denominator}",
        "independentLogGammaProbability": alternate,
        "independentLogGammaRelativeDifference": relative,
        "geometricUpperBoundDecimal": decimal(geometric),
    }, exact, geometric


def main():
    e600, p600, g600 = event(600, 93)
    e800, p800, g800 = event(800, 136)
    a8_bound = 4 * p600 + p800
    geometric_bound = 4 * g600 + g800
    if geometric_bound >= Fraction(5, 100_000_000):
        raise AssertionError("Predeclared A8 family budget of 5e-8 was exceeded")

    # Counts include both existing browser languages, all original controls,
    # the original 14 unit starter checks, and one real CLI run per solution.
    families = {
        "browser": dict(gates=84, trials=17_600, a8_600=2, a8_800=0,
                        a4_trials=400, uniform_null_128=4_800, uniform_null_256=800,
                        sound_trials=5_600, fixed_starter_trials=0),
        "typescriptUnit": dict(gates=56, trials=9_014, a8_600=0, a8_800=1,
                               a4_trials=200, uniform_null_128=2_400, uniform_null_256=400,
                               sound_trials=2_800, fixed_starter_trials=14),
        "pythonKit": dict(gates=42, trials=9_600, a8_600=1, a8_800=0,
                          a4_trials=200, uniform_null_128=0, uniform_null_256=0,
                          sound_trials=3_200, fixed_starter_trials=3_200),
        "pythonCli": dict(gates=14, trials=3_200, a8_600=1, a8_800=0,
                          a4_trials=200, uniform_null_128=0, uniform_null_256=0,
                          sound_trials=0, fixed_starter_trials=0),
    }
    known_total = Fraction(0)
    for row in families.values():
        risk = (row["a8_600"] * p600 + row["a8_800"] * p800
                + Fraction(row["a4_trials"] + row["uniform_null_128"], 2 ** 128)
                + Fraction(row["uniform_null_256"], 2 ** 256))
        known_total += risk
        row["quantifiedRiskContributionDecimal"] = decimal(risk)
        row["remainingContribution"] = "Sum N_i*epsilon_i over this row's sound and fixed-starter controls; no unconditional AES/HMAC/DCM bound is asserted"

    if sum(row["gates"] for row in families.values()) != 196:
        raise AssertionError("Decision inventory changed")
    if sum(row["trials"] for row in families.values()) != 39_414:
        raise AssertionError("Trial inventory changed")
    remaining_trials = sum(row["sound_trials"] + row["fixed_starter_trials"] for row in families.values())
    if remaining_trials != 14_814:
        raise AssertionError("Model-qualified control exposure changed")

    power = {}
    for n, minimum in [(600, 93), (800, 136)]:
        power[str(n)] = {
            str(p): {"modelSuccess": str(p), "probabilityOfAccepting": decimal(binomial_interval(n, p, minimum, n))}
            for p in [Fraction(0), Fraction(1, 10), Fraction(1, 8), Fraction(1, 5), Fraction(1, 4), Fraction(1, 3), Fraction(1)]
        }

    # All old endpoints follow from the pre-existing code, not observations.
    old = {}
    for name, n, low, high in [("unitA8StrictPlusMinus007", 800, 145, 255),
                                ("kitA8FourStandardErrors", 600, 108, 192),
                                ("browserA8WilsonContainsQuarter", 600, 130, 170)]:
        lower_rejection = binomial_interval(n, Fraction(1, 4), 0, low - 1)
        upper_rejection = binomial_interval(n, Fraction(1, 4), high + 1, n)
        rejection = lower_rejection + upper_rejection
        old[name] = {"trials": n, "minimumWins": low, "maximumWins": high,
                     "lowerTailAtQuarterDecimal": decimal(lower_rejection),
                     "upperTailAtQuarterDecimal": decimal(upper_rejection),
                     "falseRejectionAtQuarterDecimal": decimal(rejection),
                     "qualification": "An upper rejection boundary is also invalid for the approved at-least-1/4 claim"}

    # This is an assumption ledger, not a cryptographic security proof. A caller
    # may insert separately justified per-control bounds into the stated sum.
    control_formula = "sum(ref != A8, 800*epsilon_sound(ref) + 201*epsilon_starter(ref)) + 1200*epsilon_sound(A8) + 601*epsilon_starter(A8)"
    mac_budget = Fraction(1, 1_000_000)
    control_allowance = mac_budget - known_total
    result = {
        "schema": "mac-race-proposed-predeclared-statistical-plan/v1",
        "calculation": "Exact rational finite binomial sums, independently checked by log-gamma summation and an exact geometric tail bound; no observed trials read",
        "scope": "196 acceptance gates / 39414 trials:84 browser,56 TypeScript unit,42 Python kit,14 actual CLI; arithmetic, vector and functional checks are separate",
        "rules": ["Counts and integer boundaries fixed before observations", "No random-batch retries or data-dependent sample extension", "Every planned game must complete; no swallowed exceptions", "Student Wilson intervals remain 95 percent and are checked independently from actual integer wins", "A8 has no upper rejection boundary", "Existing random null, fixed starter and sound attacks are preserved"],
        "events": {"a8BrowserKitCli": e600, "a8Unit": e800},
        "families": families,
        "a8CombinedFalseRejectionDecimal": decimal(a8_bound),
        "a8CombinedGeometricUpperBoundDecimal": decimal(geometric_bound),
        "a8FamilyBudget": "5e-8",
        "quantifiedReferenceAndUniformNullRiskDecimal": decimal(known_total),
        "fullFamilyBoundFormula": "quantifiedReferenceAndUniformNullRisk + " + control_formula,
        "unknownControlContribution": {"trials": remaining_trials, "formula": control_formula,
                                       "controlContributionMustBeStrictlyBelow": decimal(control_allowance),
                                       "commonPerTrialEpsilonMustBeStrictlyBelow": decimal(control_allowance / remaining_trials)},
        "qualification": "The reference A8 lower-tail calculation, A4 freshness union bound and independent random-tag/ciphertext controls are quantified. Sound and fixed-starter control risk remains explicitly model-qualified. This file does not prove a real AES/HMAC/SHA-256/fresh-seed-DCM security bound or silently assign their success probabilities zero. A numerical full-family bound requires separately justified epsilon_i values.",
        "powerDiagnostics": power,
        "oldPlanDiagnostics": old,
    }
    text = json.dumps(result, indent=2) + "\n"
    if len(sys.argv) > 1:
        Path(sys.argv[1]).write_text(text)
    else:
        print(text, end="")


if __name__ == "__main__":
    main()
