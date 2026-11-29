"""Stage source for `tsci push`, allowing tscircuit's server to build it."""
from pathlib import Path
import json,shutil,hashlib,subprocess
root=Path(__file__).resolve().parents[1]
report=json.loads((root/'outputs/validation-summary.json').read_text())
assert report['checksPass'] and report['artifactsMatchCurrentSource'], 'Run complete validation first'
bun=shutil.which('bun') or str(Path.home()/'.bun/bin/bun')
current=subprocess.check_output([bun,'-e','import {inputHash} from "./scripts/input-hash";console.log(inputHash().sha256)'],cwd=root,text=True).strip()
manifest=json.loads((root/'outputs/build-manifest.json').read_text())
assert current==manifest['inputs']['sha256'], 'Sources changed after validation'
for half in ['left','right']:
 data=(root/f'outputs/{half}/keyboard.circuit.json').read_bytes()
 assert hashlib.sha256(data).hexdigest()==report['halves'][half]['circuitJsonSha256'], 'Rebuild/recheck before publishing'
out=root/'.cache/cloud-publish';out.mkdir(parents=True,exist_ok=True)
for folder in ['src','imports']:shutil.copytree(root/folder,out/folder,dirs_exist_ok=True)
# No local build artifacts are uploaded. The registry worker builds these sources.
if (out/'dist').exists():shutil.rmtree(out/'dist')
for folder in ['src','imports']:
 for file in (out/folder).rglob('*.json'):
  file.write_text(json.dumps(json.loads(file.read_text()),separators=(',',':'),ensure_ascii=False)+'\n')
for file in ['package.json','bun.lock','tsconfig.json','tscircuit.config.json','index.tsx','left.circuit.tsx','right.circuit.tsx','LICENSE']:
 shutil.copy2(root/file,out/file)
config=json.loads((out/'tscircuit.config.json').read_text());config['mainEntrypoint']='left.circuit.tsx'
(out/'tscircuit.config.json').write_text(json.dumps(config,indent=2)+'\n')
(out/'README.md').write_text('''# Wireless Split Keyboard

Open the 3D view and choose `left.circuit.tsx` or `right.circuit.tsx`.
Both entries build the routed PCB with top Choc switches, keycap models,
a raw Sharp panel envelope, encoder knob, cell and connector models.
They also include a native JSCAD enclosure:
a Sofle-shaped base, key plate, raised raw-display carrier, battery bay and
five mounting spacers. The power switch sits at the edge with a dedicated
access opening. The open-case explosion stage lifts the key plate.

USB-C and the power switch are bottom-mounted with lower case windows.
All silkscreen is on the bottom. Cloud builds create native 4096-pixel board
textures, antialiased 1600 x 1200 previews and six schematic sheets per half.

The bottom-side socket mirror and origin are corrected. All 58 actual
exported socket meshes are checked against their copper lands and locating
drills, and the matrix is rerouted for the corrected footprint.

This package is published as source. tscircuit's server installs the pinned
dependencies, compiles both assemblies, and generates PCB, schematic and 3D
previews. No local `dist` is supplied and cloud builds are enabled.

Each half uses a bare nRF52840, USB-C charging, raw Sharp panel interface,
29 Choc sockets and an EC11 encoder. There are no controller/display boards.
The external PCB outline and mechanical mounting points stay locked.

[GitHub source, firmware, Gerbers, printable STLs and validation](https://github.com/rushabhcodes/wireless-split-keyboard).

Prototype: physical case/panel/battery fit and RF/manufacturing validation
remain open. The PCB requires 1+2+1 HDI and filled/capped via-in-pad.
''')
print(out)
