#!/usr/bin/env python3
"""Rerun independent arithmetic in a new directory, keeping evidence unchanged."""
import argparse
from pathlib import Path
import shutil
import subprocess
import sys

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("new_output_directory", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parent
destination = args.new_output_directory.resolve()
if destination.exists():
    raise SystemExit("Choose a new directory to preserve the historical evidence.")
destination.mkdir(parents=True)
jobs = [
    ("mac-statistical-proposal", "check-statistical-plan.py", ["statistical-plan.json"]),
    ("mac-control-bound-review", "check-independent.py", []),
    ("mac-control-supplement", "check-model.py", []),
]
for folder, script, extra in jobs:
    target = destination / folder
    target.mkdir()
    shutil.copyfile(root / folder / script, target / script)
    subprocess.run([sys.executable, "-B", str(target / script), *extra], cwd=target, check=True)
print(f"New arithmetic outputs: {destination}")
