"""Map imported numeric IDs by actual AQFN terminal, never by sequence."""
from pathlib import Path
import json,re
from sexpr import parse,fields,field
root=Path(__file__).resolve().parents[1]
block=(root/'references/nrf-symbol.lib').read_text().split('DEF nRF52840 ')[1].split('ENDDEF')[0]
names={line.split()[2]:line.split()[1] for line in block.splitlines() if line.startswith('X ')}
src=(root/'imports/NRF52840_QIAA_R.tsx').read_text()
labels={int(p):json.loads(a) for p,a in re.findall(r'pin(\d+): (\[[^\n]+\])',src.split('} as const')[0])}
pins={aliases[-1]:{'pin':pin,'name':names[aliases[-1]]} for pin,aliases in labels.items()}
assert len(pins)==74 and set(pins)==set(names)
(root/'src/generated/nrf-pins.json').write_text(json.dumps(pins,indent=2)+'\n')
# Independently compare every imported terminal to the KiCad measurement reference.
f=parse((root/'references/nrf-qiaa.kicad_mod').read_text())
reference={p[1]:field(p,'at')[:2] for p in fields(f,'pad') if p[1] and 'F.Cu' in field(p,'layers',[])}
padcoords={int(p):(float(x),float(y)) for p,x,y in re.findall(r'<smtpad (?:noSolderPaste )?portHints=\{\["pin(\d+)"\]\} pcbX="([\d.-]+)mm" pcbY="([\d.-]+)mm"',src)}
(root/'references/nrf-terminal-positions.json').write_text(json.dumps({k:{'x':v[0],'y':-v[1]} for k,v in reference.items()},indent=2)+'\n')
errors=[]
for terminal,v in pins.items():
 x,y=padcoords[v['pin']]
 # R(-90) imported XY = reference XY (KiCad y points down).
 rx,ry=reference[terminal];errors.append(max(abs(y-rx),abs(-x+ry)))
assert max(errors)<.0002,max(errors)
print('74 physical terminal mappings audited; maximum discrepancy',max(errors),'mm')
