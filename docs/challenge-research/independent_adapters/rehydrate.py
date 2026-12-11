"""Restore public immutable source snapshots for retained adapter tests.

Usage: python rehydrate.py batch1 [legacy] [next_distinguish]
Writes only below this handoff's evidence directory; never checks out a branch.
No dependency installation or tests are performed.
"""
from pathlib import Path
from hashlib import sha1, sha256
import json
import sys
import urllib.request

ROOT = Path(__file__).resolve().parent
PACKETS = {
    'batch1': ['ecdsa-forge', 'commit-gate', 'next-number'],
    'legacy': ['bcrypt-forge', 'dc-net', 'patron-shield', 'rsa-educational'],
    'next_distinguish': ['card-trick', 'dilithium-reject', 'ring-sign'],
}

if len(sys.argv) < 2 or any(p not in PACKETS for p in sys.argv[1:]):
    raise SystemExit(__doc__)

for packet in dict.fromkeys(sys.argv[1:]):
    for lab in PACKETS[packet]:
        manifest = json.loads((ROOT / 'manifests' / (lab + '.json')).read_text())
        restored = 0
        for item in manifest:
            relative = Path(item['path'])
            assert not relative.is_absolute() and '..' not in relative.parts
            target = ROOT / 'evidence' / packet / lab / 'snapshot' / relative
            expected_url = f"https://raw.githubusercontent.com/systemslibrarian/crypto-lab-{lab}/{item['commit']}/"
            assert item['url'].startswith(expected_url)
            if target.exists() and sha256(target.read_bytes()).hexdigest() == item['sha256']:
                raw = target.read_bytes()
            else:
                request = urllib.request.Request(item['url'], headers={'User-Agent':'crypto-lab-independent-research-reproduction'})
                with urllib.request.urlopen(request, timeout=30) as response:
                    raw = response.read()
            assert len(raw) == item['size'], (lab, item['path'], 'size')
            assert sha256(raw).hexdigest() == item['sha256'], (lab, item['path'], 'SHA-256')
            blob = sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest()
            assert blob == item['gitBlob'], (lab, item['path'], 'Git blob SHA-1')
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(raw)
            restored += 1
        print(json.dumps({'lab':lab, 'commit':manifest[0]['commit'], 'verified_files':restored}))
