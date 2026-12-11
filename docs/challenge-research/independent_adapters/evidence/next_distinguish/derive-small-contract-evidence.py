"""Independent finite algebra for proposed contracts; imports no lab code.

Card source: CL16053 section 1.1, relabel black as H and red as S, then
use the lab's documented left-cut convention. Dilithium source: the
already selected hypothetical geometric model, not real ML-DSA signing.
This is not an actual-adapter test or a production implementation.
"""
from fractions import Fraction as F
from math import ceil, comb, exp
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
WEIGHTS = {
    "uniform": [1, 1, 1, 1, 1],
    "almost": [1, 1, 1, 1, 0],
    "lazy": [1, 1, 0, 0, 0],
}

def encoding(bit):
    return "HS" if bit == 0 else "SH"

rows = []
for a in (0, 1):
    for b in (0, 1):
        initial = encoding(a) + "H" + encoding(1 - b)
        for cut in range(5):
            row = initial[cut:] + initial[:cut]
            positions = [i for i, color in enumerate(row) if color == "S"]
            out = int((positions[1] - positions[0]) in (1, 4))
            assert out == a * b
            rows.append({"alice": a, "bob": b, "left_cut": cut, "row": row, "and": out})

card = {}
for name, weights in WEIGHTS.items():
    distributions = [{}, {}]
    for r in rows:
        if r["bob"] == 0:
            distributions[r["alice"]][r["row"]] = F(weights[r["left_cut"]], sum(weights))
    observations = []
    success = F(0)
    for row in sorted(distributions[0]):
        p0, p1 = [d[row] for d in distributions]
        guess = int(p1 > p0)  # choose zero on a likelihood tie
        success += max(p0, p1) / 2
        observations.append({"row": row, "p_if_alice_0": str(p0), "p_if_alice_1": str(p1), "guess": guess})
    tv = sum(abs(distributions[0][row] - distributions[1][row]) for row in distributions[0]) / 2
    assert success == (1 + tv) / 2
    card[name] = {"weights": weights, "success": str(success), "normalized_advantage": str(tv), "observations": observations}
assert [card[x]["success"] for x in WEIGHTS] == ["1/2", "5/8", "1"]

space = 2**32
nominal_reference = F(50, 257)  # reciprocal of rounded mean 5.14
nominal_leaky = nominal_reference - F(3, 50)  # existing delta 0.06
threshold_reference = ceil(space * nominal_reference)
threshold_leaky = ceil(space * nominal_leaky)
p_h, p_l = F(threshold_reference, space), F(threshold_leaky, space)
m = 1000
mean_d = m * (1 / p_l - 1 / p_h)
variance_d = m * ((1 - p_l) / p_l**2 + (1 - p_h) / p_h**2)
cantelli_lower = mean_d**2 / (mean_d**2 + variance_d)
assert cantelli_lower > F(98, 100)
# Floating error in JS's rounded p cannot cross a threshold integer here.
assert ceil(space * (1 / 5.14)) == threshold_reference
assert ceil(space * (1 / 5.14 - 0.06)) == threshold_leaky

# Proposed future gate: N=200, success >=180 for p>=.98; invalid games are errors.
# A rejection is >=21 failures. This finite sum uses the conservative p=.98.
tail = sum(F(comb(200, k) * 49 ** (200-k), 50**200) for k in range(21, 201))
data = {
    "scope": "Independent algebra only; no existing source function, adapter, simulation, browser, or test suite executed.",
    "card_trick": {"source": "CL16053 section 1.1; H=paper black, S=paper red; left rotation convention stated explicitly", "fixed_20_cases": rows, "proposed_bob_zero_modes": card},
    "dilithium_reject": {
        "model": "Existing hypothetical independent geometric population model, NOT a probability theorem for real ML-DSA.",
        "samples_per_population": m,
        "nominal_reference_p": str(nominal_reference),
        "nominal_leaky_p": str(nominal_leaky),
        "draw_space": space,
        "reference_threshold": threshold_reference,
        "leaky_threshold": threshold_leaky,
        "effective_reference_p": str(p_h),
        "effective_leaky_p": str(p_l),
        "mean_of_sum_difference": float(mean_d),
        "variance_of_sum_difference": float(variance_d),
        "cantelli_success_lower_bound_fraction": str(cantelli_lower),
        "cantelli_success_lower_bound": float(cantelli_lower),
        "conservative_display_bound": ">=0.98 success and >=0.96 normalized advantage, for this specified classifier and simulated model",
        "proposed_gate": {"N": 200, "minimum_wins": 180, "failure_probability_at_p_0_98": float(tail)},
        "sampler_boundary_fixtures": [
            {"p": "reference", "words": [threshold_reference-1], "iterations": 1},
            {"p": "reference", "words": [threshold_reference, 0], "iterations": 2},
            {"p": "leaky", "words": [threshold_leaky-1], "iterations": 1},
            {"p": "leaky", "words": [threshold_leaky, space-1, 0], "iterations": 3},
        ],
    },
    "proposed_statistical_control_bounds": {
        "card_N1000_mean_tolerance_0_10_Hoeffding_two_sided": 2 * exp(-20),
        "null_N200_wins_55_through_145_Hoeffding_two_sided": 2 * exp(-2 * 200 * (45/200)**2),
        "these_are_not_CI_containment_gates": True,
    },
}
(ROOT / "independent-small-evidence.json").write_text(json.dumps(data, indent=2) + "\n")
print(json.dumps({"independent_card_cases": len(rows), "card_success": {k:v["success"] for k,v in card.items()}, "geometric_thresholds": [threshold_reference, threshold_leaky], "geometric_success_lower_bound": float(cantelli_lower), "geometric_gate_tail": float(tail)}))
