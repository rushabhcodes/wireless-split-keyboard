"""Measure actual top switch/keycap meshes and connector contacts after GLB export."""
import json, sys, hashlib
from pathlib import Path
import numpy as np
from shapely.geometry import MultiPoint
from glb_geometry import GlbGeometry
from routing_model import BoardModel

root = Path(__file__).resolve().parents[1]
half = sys.argv[1]
folder = root / f'outputs/{half}'
model = GlbGeometry(folder / 'keyboard-placement.glb')
board = BoardModel(folder / 'keyboard.circuit.json')
keys = json.loads((root / 'src/generated/mechanical-geometry.json').read_text())['halves'][half]['keys']
measurements = []
caps = []
for key in keys:
    switch = model.vertices(key['reference'] + '_KEY')
    cap = model.vertices(key['reference'] + '_CAP')
    centers = [(vertices.min(axis=0) + vertices.max(axis=0))[:2] / 2 for vertices in [switch, cap]]
    error = max(np.linalg.norm(center - [key['x'], key['y']]) for center in centers)
    assert error < .002, (key['reference'], error)
    assert abs(switch[:, 2].min() + 2.2) < .002
    assert abs(switch[:, 2].max() - 8.8) < .002
    flange = switch[abs(switch[:, 2] - 3.0) < .002, :2] - [key['x'], key['y']]
    angle = (key['rotation'] + 180) * np.pi / 180
    local = flange @ np.array([[np.cos(angle),-np.sin(angle)],[np.sin(angle),np.cos(angle)]])
    assert np.allclose(local.max(axis=0)-local.min(axis=0), [15,15], atol=.003)
    assert abs(cap[:, 2].min() - 8.1) < .002
    assert abs(cap[:, 2].max() - 11.9) < .002
    caps.append(MultiPoint(cap[:, :2]).convex_hull)
    measurements.append({'ref': key['reference'], 'stemCenterErrorMm': round(float(error), 6)})
minimum_gap = min(a.distance(b) for i, a in enumerate(caps) for b in caps[i+1:])
assert minimum_gap > .1, minimum_gap
plate = model.vertices('CASE_PLATE')
assert np.any(abs(plate[:, 2] - 3.0) < .002)
glass = model.vertices('LCD_GLASS')
assert np.allclose(glass.max(axis=0) - glass.min(axis=0), [14, 32, .745], atol=.002)
for name in ['LCD_ACTIVE', 'LCD_FLEX', 'ENC1_KNOB', 'BATTERY_CELL', 'J_USB', 'J_LCD', 'J_NTC', 'SW_PWR', 'SW_RESET']:
    model.vertices(name)
connector = model.vertices('J_BAT')
tips = connector[connector[:, 2] > connector[:, 2].max() - .001, :2]
holes = board.byref['J_BAT']
nearest = ((tips[:, None, :] - np.array([[p['x'], p['y']] for p in holes])[None, :, :])**2).sum(2).argmin(1)
lead_errors = []
for index, pad in enumerate(holes):
    points = tips[nearest == index]
    center = (points.min(axis=0) + points.max(axis=0)) / 2
    lead_errors.append(float(np.linalg.norm(center - [pad['x'], pad['y']])))
assert max(lead_errors) < .05, lead_errors
report = {'passed': True, 'topSwitches': measurements, 'keycaps': len(caps),
          'minimumKeycapGapMm': round(minimum_gap, 6), 'switchFlangeUndersideAndPlateTopZ': 3.0,
          'batteryConnectorMaximumLeadErrorMm': round(max(lead_errors), 6),
          'rawGlassEnvelopeMm': [14, 32, .745],
          'glbSha256': hashlib.sha256(model.raw).hexdigest(),
          'circuitJsonSha256': hashlib.sha256((folder / 'keyboard.circuit.json').read_bytes()).hexdigest(),
          'limitations': 'Nominal keycap, knob, cell, encoder and panel envelopes; stem tolerances, FPC mating and printed fit need physical validation.'}
(folder / 'assembly-model-check.json').write_text(json.dumps(report, indent=2) + '\n')
print(half, 'assembly models passed:', len(keys), 'switches/caps, minimum cap gap', round(minimum_gap, 3), 'mm')
