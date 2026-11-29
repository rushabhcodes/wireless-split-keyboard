"""Draft BOM and placements from the actual compiled Circuit JSON, not a parts wish list."""
from pathlib import Path
import csv,json,collections,hashlib
root=Path(__file__).resolve().parents[1]
summary={}
for half in ['left','right']:
 j=json.loads((root/f'outputs/{half}/keyboard.circuit.json').read_text())
 components={e['source_component_id']:e for e in j if e['type']=='source_component'}
 pcb={e['source_component_id']:e for e in j if e['type']=='pcb_component'}
 features={'J_SWD','TP_VBUS','TP_VBAT','TP_SYS','TP_VCC','TP_GND'}
 groups=collections.defaultdict(list)
 for e in components.values():
  value=next((e[k] for k in ['display_capacitance','display_resistance','display_inductance','display_frequency'] if k in e),'')
  cid=','.join(e.get('supplier_part_numbers',{}).get('jlcpcb',[]))
  groups[(e.get('manufacturer_part_number',''),cid,value,e['ftype'],'mechanical' if e['ftype']=='subassembly' else 'printed' if e['ftype']=='printedpart' else 'feature' if e['name'] in features else 'dnp' if pcb.get(e['source_component_id'],{}).get('do_not_place') else 'part')].append(e['name'])
 with (root/f'outputs/{half}/BOM-DRAFT.csv').open('w') as f:
  w=csv.writer(f,lineterminator="\n");w.writerow(['Designators','Quantity','MPN','JLCPCB','Value','Type','Status'])
  for (mpn,cid,value,ftype,kind),refs in sorted(groups.items()):
   w.writerow([','.join(refs),len(refs),mpn,cid,value,ftype,'MECHANICAL MODEL; see display name and assembly documentation' if kind=='mechanical' else 'PRINTED PLA; outputs/enclosure' if kind=='printed' else 'DNP; tuning position' if kind=='dnp' else 'PCB FEATURE; no purchased part' if kind=='feature' else 'DRAFT; availability/ratings/footprint audit pending' if cid else 'UNSOURCED; not ready for ordering'])
 with (root/f'outputs/{half}/placements-DRAFT.csv').open('w') as f:
  w=csv.writer(f,lineterminator="\n");w.writerow(['Designator','Origin X mm','Origin Y mm','Rotation deg','Layer','Status'])
  for sid,e in components.items():
   p=pcb.get(sid)
   if p:
    c=p.get('footprint_origin',p['center']);w.writerow([e['name'],c['x'],c['y'],p['rotation'],p['layer'],'DRAFT; assembly datum/rotation convention unverified'])
 summary[half]={'circuitJsonSha256':hashlib.sha256((root/f'outputs/{half}/keyboard.circuit.json').read_bytes()).hexdigest(),'components':len(components),'pcbComponents':len(pcb),'printedParts':sum(e['ftype']=='printedpart' for e in components.values()),'jlcpcbComponents':sum(bool(e.get('supplier_part_numbers',{}).get('jlcpcb')) for e in components.values()),'distinctJlcpcbIds':sorted({x for e in components.values() for x in e.get('supplier_part_numbers',{}).get('jlcpcb',[])}),'unsourcedRefs':[e['name'] for e in components.values() if e['ftype'] not in ['printedpart','subassembly'] and e['name'] not in features and not e.get('supplier_part_numbers',{}).get('jlcpcb')]}
(root/'outputs/component-inventory.json').write_text(json.dumps(summary,indent=2)+'\n')
print({h:{k:v for k,v in s.items() if k in ['components','jlcpcbComponents']} for h,s in summary.items()})
