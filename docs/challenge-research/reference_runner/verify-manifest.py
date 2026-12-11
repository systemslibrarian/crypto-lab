#!/usr/bin/env python3
"""Verify public packet bytes, optionally also immutable source Git objects."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--mac-root", type=Path)
parser.add_argument("--hidden-root", type=Path)
args = parser.parse_args()
if bool(args.mac_root) != bool(args.hidden_root):
    parser.error("Supply both source checkouts, or neither.")
root = Path(__file__).resolve().parent
manifest = json.loads((root / "manifest.json").read_text())
expected = {entry["path"]: entry for entry in manifest["files"]}
actual = {path.relative_to(root).as_posix() for path in root.rglob("*") if path.is_file() and path.name != "manifest.json"}
if actual != set(expected):
    raise SystemExit(f"Packet inventory mismatch: missing={sorted(set(expected)-actual)}, extra={sorted(actual-set(expected))}")
for name, entry in expected.items():
    data = (root / name).read_bytes()
    assert len(data) == entry["bytes"], f"Byte-length mismatch: {name}"
    assert hashlib.sha256(data).hexdigest() == entry["sha256"], f"SHA-256 mismatch: {name}"
for entry in manifest["byteIdenticalHistoricalEvidence"]:
    assert expected[entry["packetPath"]]["sha256"] == entry["originalSha256"]
    assert expected[entry["packetPath"]]["bytes"] == entry["originalBytes"]
sources_checked = 0
if args.mac_root:
    checkouts = {"systemslibrarian/crypto-lab-mac-race": args.mac_root,
                 "systemslibrarian/crypto-lab-hidden-bit": args.hidden_root}
    source_refs = json.loads((root / "source-references.json").read_text())["records"]
    for entry in source_refs:
        data = subprocess.check_output(["git", "show", f"{entry['commit']}:{entry['path']}"], cwd=checkouts[entry["repository"]])
        assert len(data) == entry["bytes"]
        assert hashlib.sha256(data).hexdigest() == entry["sha256"]
        blob = hashlib.sha1(b"blob " + str(len(data)).encode() + b"\0" + data).hexdigest()
        assert blob == entry["gitBlob"]
        sources_checked += 1
print(json.dumps({"passed": True, "packetFiles": len(expected),
                  "byteIdenticalHistoricalEvidence": len(manifest["byteIdenticalHistoricalEvidence"]),
                  "publicSourceObjectsChecked": sources_checked,
                  "scope": "File integrity/source identity only; no application or browser gate"}))
