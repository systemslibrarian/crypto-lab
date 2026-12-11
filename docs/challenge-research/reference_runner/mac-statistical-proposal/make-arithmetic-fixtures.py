"""Independent Python values for reviewing the proposed TypeScript helper."""
import json
import math
from pathlib import Path
from statistics import NormalDist


z = NormalDist().inv_cdf(0.975)
rows = []
for n, wins in [(200, 0), (200, 191), (200, 194), (200, 200),
                (600, 0), (600, 92), (600, 93), (600, 150), (600, 600),
                (800, 135), (800, 136), (800, 200), (800, 800)]:
    # Algebraically different expression from acceptance.ts. The normal
    # quantile is independently evaluated by Python's standard library.
    denominator = 2 * (n + z * z)
    center = (2 * wins + z * z) / denominator
    half_width = z * math.sqrt(z * z + 4 * wins * (1 - wins / n)) / denominator
    rows.append({"completed": n, "errors": 0, "wins": wins,
                 "success": wins / n, "low": max(0, center - half_width),
                 "high": min(1, center + half_width)})

Path("arithmetic-fixtures.json").write_text(json.dumps({
    "scope": "Independent arithmetic fixtures; no experimental observations",
    "normal975Quantile": z, "rows": rows,
}, indent=2) + "\n")
