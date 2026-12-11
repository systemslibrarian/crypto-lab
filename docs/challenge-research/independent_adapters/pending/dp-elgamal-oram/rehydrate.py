"""Fetch exact public source snapshots into this research copy; no repo checkout."""
from pathlib import Path
from hashlib import sha1,sha256
import json
import urllib.request

ROOT=Path(__file__).resolve().parent
for lab in ['dp-noise','elgamal-plain','oram-vault']:
    manifest=json.loads((ROOT/lab/'manifest.json').read_text())
    for item in manifest:
        rel=Path(item['path'])
        assert not rel.is_absolute() and '..' not in rel.parts
        target=ROOT/lab/'snapshot'/rel
        assert item['url'].startswith(f"https://raw.githubusercontent.com/systemslibrarian/crypto-lab-{lab}/{item['commit']}/")
        if target.exists() and sha256(target.read_bytes()).hexdigest()==item['sha256']:
            data=target.read_bytes()
        else:
            request=urllib.request.Request(item['url'],headers={'User-Agent':'crypto-lab-independent-research-reproduction'})
            with urllib.request.urlopen(request,timeout=30) as response:data=response.read()
        assert len(data)==item['size']
        assert sha256(data).hexdigest()==item['sha256']
        assert sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()==item['gitBlob']
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_bytes(data)
    print(json.dumps({'lab':lab,'commit':manifest[0]['commit'],'verified_files':len(manifest)}))
