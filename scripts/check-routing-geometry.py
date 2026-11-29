"""Independent all-layer shorts, clearances, and continuity from copper geometry."""
from pathlib import Path
import json,sys,math,hashlib
from collections import defaultdict
from shapely.geometry import Point,LineString,Polygon,box
from shapely.strtree import STRtree
from shapely.ops import unary_union
from routing_model import BoardModel,LAYERS
root=Path(__file__).resolve().parents[1];half=sys.argv[1] if len(sys.argv)>1 else 'left'
input_path=Path(sys.argv[3]) if len(sys.argv)>3 else root/f'outputs/{half}/keyboard.circuit.json'
m=BoardModel(input_path)
mode=sys.argv[2] if len(sys.argv)>2 else 'seed'
objects=[];planes=[]
def add(net,g,layers,label):objects.append({'net':net,'shape':g,'layers':layers,'label':label,'id':len(objects)})
for p in m.pads:add(p['net'] or 'NC_'+p['id'],p['shape'],p['layers'],p['ref']+'.'+p['id'])
if mode=='seed':
 seed=json.loads((root/f'.cache/routing/{half}/seed.json').read_text())
 for i,t in enumerate(seed['traces']):add(t['net'],LineString([(p['x'],p['y']) for p in t['points']]).buffer(t['width']/2,quad_segs=12),[t['layer']],f'seed_{i}')
 for i,v in enumerate(seed['vias']):
  a,b=sorted([LAYERS.index(v['from_layer']),LAYERS.index(v['to_layer'])]);add(v['net'],Point(v['x'],v['y']).buffer(v['diameter']/2,quad_segs=16),LAYERS[a:b+1],f'seedvia_{i}')
else:
 data={'paths':[{'net':m.idnet.get(e.get('source_trace_id')),'route':e['route']} for e in m.bytype['pcb_trace']]} if mode=='native' else json.loads((root/f'src/routing/{half}.json').read_text())
 for i,t in enumerate(data['paths']):
  route=t['route'];net=t['net']
  for a,b in zip(route,route[1:]):
   if a['route_type']=='wire' and b['route_type']=='wire' and a['layer']==b['layer']:
    add(net,LineString([(a['x'],a['y']),(b['x'],b['y'])]).buffer(a['width']/2,quad_segs=8),[a['layer']],f'trace_{i}')
  for p in route:
   if p['route_type']=='via':
    a,b=sorted([LAYERS.index(p['from_layer']),LAYERS.index(p['to_layer'])]);add(net,Point(p['x'],p['y']).buffer(p.get('via_diameter',.5)/2,quad_segs=12),LAYERS[a:b+1],f'via_{i}')
 if mode=='native':
  for i,v in enumerate(m.bytype['pcb_via']):
   net=m.idnet.get(v.get('source_trace_id'))
   if not net:
    t=next((t for t in m.bytype['pcb_trace'] if t['pcb_trace_id']==v.get('pcb_trace_id')),None)
    if t:net=m.idnet.get(t.get('source_trace_id'))
   add(net,Point(v['x'],v['y']).buffer(v['outer_diameter']/2,quad_segs=16),v['layers'],f'nativevia_{i}')
  def ring(vertices):
   result=[]
   for a,b in zip(vertices,vertices[1:]+vertices[:1]):
    result.append((a['x'],a['y']));bulge=a.get('bulge',0)
    if abs(bulge)<1e-10:continue
    dx,dy=b['x']-a['x'],b['y']-a['y'];length=math.hypot(dx,dy)
    if length<1e-10:continue
    offset=length*(1-bulge*bulge)/(4*bulge)
    cx=(a['x']+b['x'])/2-dy/length*offset;cy=(a['y']+b['y'])/2+dx/length*offset
    radius=math.hypot(a['x']-cx,a['y']-cy);angle=4*math.atan(bulge);start=math.atan2(a['y']-cy,a['x']-cx)
    steps=max(2,math.ceil(abs(angle)/(2*math.acos(max(-1,1-.00002/radius)))))
    result.extend((cx+radius*math.cos(start+angle*i/steps),cy+radius*math.sin(start+angle*i/steps)) for i in range(1,steps))
   return result
  for i,p in enumerate(m.bytype['pcb_copper_pour']):
   if p['shape']=='brep':
    s=p['brep_shape'];g=Polygon(ring(s['outer_ring']['vertices']),[ring(v['vertices']) for v in s['inner_rings']])
   elif p['shape']=='polygon':g=Polygon([(v['x'],v['y']) for v in p['points']])
   else:g=box(p['center']['x']-p['width']/2,p['center']['y']-p['height']/2,p['center']['x']+p['width']/2,p['center']['y']+p['height']/2)
   if not g.is_valid:g=g.buffer(0)
   for k,geom in enumerate(g.geoms if hasattr(g,'geoms') else [g]):
    net=m.idnet.get(p.get('source_net_id'));add(net,geom,[p['layer']],f'pour_{i}_{k}')
    if p['layer']=='inner2' and net=='GND':planes.append(geom)
shorts=[];near=[];outside=[];keepouts=[];hole_clearances=[]
parent=list(range(len(objects)))
def find(i):
 while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
 return i
def join(a,b):parent[find(a)]=find(b)
# Contacts explicitly connected inside a component are electrically continuous.
padindices={p['element'].get('pcb_port_id'):i for i,p in enumerate(m.pads)}
for component in m.sources.values():
 for group in component.get('internally_connected_source_port_ids',[]):
  ids=[padindices[p['pcb_port_id']] for p in m.ports.values() if p.get('source_port_id') in group and p['pcb_port_id'] in padindices]
  for a,b in zip(ids,ids[1:]):join(a,b)
for layer in LAYERS:
 obs=[o for o in objects if layer in o['layers']];tree=STRtree([o['shape'] for o in obs])
 for i,o in enumerate(obs):
  if not m.outline.buffer(.0002).covers(o['shape']):outside.append((o['label'],layer))
  for k in tree.query(o['shape'].buffer(.0995)):
   k=int(k)
   if k<=i:continue
   if obs[k]['net']==o['net']:
    if o['shape'].distance(obs[k]['shape'])<.0002:join(o['id'],obs[k]['id'])
    continue
   p=obs[k];d=o['shape'].distance(p['shape'])
   item={'a':o['label'],'b':p['label'],'nets':[o['net'],p['net']],'layer':layer,'clearance':round(d,6)}
   if o['shape'].intersection(p['shape']).area>1e-8:shorts.append(item)
   elif d<.0995:near.append(item)
if mode!='seed':
 shift=108 if half=='left' else 0
 match=box(-62.375+shift,33.1,-57.625+shift,35.5)
 antenna=box((47 if half=='left' else -61.5)-3.25,45.75,(47 if half=='left' else -61.5)+3.25,52.25)
 for o in objects:
  if o['shape'].intersection(match).area>1e-7 and any(l in o['layers'] for l in ['inner1','inner2']):keepouts.append({'label':o['label'],'zone':'Nordic match inner-layer clearance'})
  if o['shape'].intersection(antenna).area>1e-7:
   if not (o['label'].startswith('ANT1.') or (o['net']=='RF_FEED' and o['layers']==['bottom'])):keepouts.append({'label':o['label'],'zone':'antenna'})
groups=defaultdict(lambda:defaultdict(list))
for i,pad in enumerate(m.pads):
 if pad['net']:groups[pad['net']][find(i)].append({'ref':pad['ref'],'selector':pad['selector'],'x':pad['x'],'y':pad['y'],'layers':pad['layers']})
opens=[{'net':net,'components':list(parts.values())} for net,parts in groups.items() if len(parts)>1]
holes=[(h,Point(h['x'],h['y']).buffer(h['hole_diameter']/2,quad_segs=32)) for h in m.bytype['pcb_hole']]
for i,o in enumerate(objects):
 if o['label'].startswith('pour_'):continue
 for h,g in holes:
  if i<len(m.pads) and m.pads[i]['element'].get('pcb_component_id')==h.get('pcb_component_id'):continue
  required=.1 if i<len(m.pads) else .2
  distance=o['shape'].distance(g)
  if distance<required-.0005:hole_clearances.append({'label':o['label'],'net':o['net'],'hole':{'x':h['x'],'y':h['y']},'clearance':round(distance,6),'required':required})
reference_gap=None
if mode=='native':
 start=m.netpin('R_RF_T2','RF_FEED');end=m.netpin('ANT1','RF_FEED')
 reference=LineString([(start['x'],35.8),(start['x'],44),(end['x'],45),(end['x'],45.5)]).buffer(.1)
 reference_gap=reference.difference(unary_union(planes)).area
report={'half':half,'scope':mode,'circuitJsonSha256':hashlib.sha256(input_path.read_bytes()).hexdigest(),'shorts':shorts,'clearanceBelow0Point1Mm':near,'outsideBoard':outside,'keepoutViolations':keepouts,'holeClearanceViolations':hole_clearances,'opens':opens,'rfReferenceGapAreaMm2':reference_gap,'objects':len(objects)}
p=root/f'outputs/{half}/{mode}-copper-check.json';p.write_text(json.dumps(report,indent=2)+'\n')
print(half,mode,'shorts',len(shorts),'clearances',len(near),'outside',len(outside),'keepouts',len(keepouts),'open nets',len(opens))
for e in (shorts+near)[:16]:print(e)
print('NPTH clearance violations',len(hole_clearances))
for e in hole_clearances[:12]:print(e)
if reference_gap is not None:print('RF reference gap',round(reference_gap,8),'mm2')
if shorts or near or outside or keepouts or hole_clearances or (mode!='seed' and opens) or (reference_gap is not None and reference_gap>1e-5):sys.exit(1)
