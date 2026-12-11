#!/usr/bin/env python3
"""Rerun the baseline native bytes/list replay comparison in new scratch.

This portable reproduction was prepared after the historical receipt. It
requires Python's cryptography dependency. No checkout or old receipt changes.
"""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys

sys.dont_write_bytecode = True
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("mac_checkout", type=Path)
parser.add_argument("new_output_directory", type=Path)
args = parser.parse_args()
commit = "4007cb2acdf951bfba677b649f1ef6d48cad4886"
destination = args.new_output_directory.resolve()
if destination.exists():
    raise SystemExit("Choose a new output directory; prior observations are preserved.")
destination.mkdir(parents=True)
kit = destination / "actual-kit"
paths = subprocess.check_output(
    ["git", "ls-tree", "-r", "--name-only", commit, "python"],
    cwd=args.mac_checkout, text=True).splitlines()
sources = []
for name in paths:
    if not name.endswith(".py"):
        continue
    data = subprocess.check_output(["git", "show", f"{commit}:{name}"], cwd=args.mac_checkout)
    relative = Path(name).relative_to("python")
    target = kit / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(data)
    sources.append({"path": name, "sha256": hashlib.sha256(data).hexdigest()})
sys.path.insert(0, str(kit))
from labkit.mac_race import EXERCISES  # noqa: E402

observations = []
for variant in ("weak", "sound"):
    for query_kind in ("bytes", "list"):
        for answer_kind in ("bytes", "list"):
            game = EXERCISES["M2"][2](variant)
            message = bytes([0x23] * 16)
            tag = game.call("tag", list(message) if query_kind == "list" else message)
            answer = {"message": list(message), "tag": list(tag)} if answer_kind == "list" else {"message": message, "tag": tag}
            result = game.finish(answer)
            assert result["won"] is False and result["fresh"] is False
            observations.append({"variant": variant, "argumentRepresentation": query_kind,
                                 "answerRepresentation": answer_kind, "result": result})
result = {"scope": "Eight actual baseline native Python kit game calls; no Pyodide transport claim; new reproduction receipt",
          "commit": commit, "sourceHashes": sources, "observations": observations, "passed": True}
receipt = destination / "native-replay-observed.json"
receipt.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps({"passed": True, "caseCount": len(observations), "output": str(receipt)}))
