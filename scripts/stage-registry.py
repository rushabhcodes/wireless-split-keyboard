"""Stage the two verified boards for `tsci push --include-dist`. No upload here."""
from pathlib import Path
import json,shutil,hashlib
root=Path(__file__).resolve().parents[1]
report=json.loads((root/'outputs/validation-summary.json').read_text())
assert report['checksPass'], 'Run complete routed validation first'
for half in ['left','right']:
 data=(root/f'dist/{half}/circuit.json').read_bytes()
 assert hashlib.sha256(data).hexdigest()==report['halves'][half]['circuitJsonSha256'], 'Rebuild/recheck before publishing'
out=root/'.cache/registry-publish';out.mkdir(parents=True,exist_ok=True)
for folder in ['src','imports','dist']:shutil.copytree(root/folder,out/folder,dirs_exist_ok=True)
# Registry request limits are lower than the full GLBs and pretty Circuit JSON.
# Keep the identical JSON data compact; complete GLBs remain in the GitHub repo.
for file in (out/'dist').rglob('*.glb'):file.unlink()
for folder in ['src','imports','dist']:
 for file in (out/folder).rglob('*.json'):
  file.write_text(json.dumps(json.loads(file.read_text()),separators=(',',':'),ensure_ascii=False)+'\n')
for file in ['package.json','tsconfig.json','tscircuit.config.json','index.tsx','left.circuit.tsx','right.circuit.tsx','LICENSE']:
 shutil.copy2(root/file,out/file)
config=json.loads((out/'tscircuit.config.json').read_text());config['mainEntrypoint']='left.circuit.tsx'
(out/'tscircuit.config.json').write_text(json.dumps(config,indent=2)+'\n')
(out/'README.md').write_text('''# Custom Sofle Wireless

Two fully routed, individual-component tscircuit PCBs with a bare nRF52840,
USB-C charging, battery management, raw Sharp LS011B7DH03 display interface,
29 Choc sockets and an EC11 encoder per half. No controller or display boards.

Open `left.circuit.tsx` or `right.circuit.tsx` to view each board. Both routed
Circuit JSON files and PCB/schematic/3D previews are included in `dist`.
Full GLBs are hosted with the GitHub project to fit registry upload limits.

The Sofle Choc Wireless outline, key centers and mounting points are preserved.
Independent all-layer copper continuity, shorts, clearance and keep-out checks,
plus Gerber-derived shorts checks, pass for both halves.

This is a routed prototype. It requires 1+2+1 HDI with filled/capped via-in-pad.
Final RF impedance/tuning, manufacturing, sourcing and hardware tests remain open.

[Full source, firmware, Gerbers and validation](https://github.com/rushabhcodes/custom-sofle-wireless).
''')
print(out)
