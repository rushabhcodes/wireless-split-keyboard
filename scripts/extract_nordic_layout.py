from pathlib import Path
import re,json,hashlib
root=Path(__file__).resolve().parents[1]
p=root/'references/nordic-config5-placement.txt'
rows={}
for line in p.read_text(errors='replace').splitlines():
 m=re.match(r'(\w+)\s+(?:"[^"]*"|\S+)\s+TopLayer\s+\S+\s+(-?[\d.]+)\s+(-?[\d.]+)\s+([\d.]+)',line)
 if m:
  ref,x,y,rot=m.groups();rows[ref]={'dx':round(-float(x)*.0254,7),'dy':round(float(y)*.0254,7),'rotation':(-float(rot))%360}
assert len(rows)>=30
(root/'src/generated/nordic-config5-layout.json').write_text(json.dumps(rows,indent=2)+'\n')
print('Transcribed',len(rows),'individual reference component anchors, reflected for bottom-side placement')
