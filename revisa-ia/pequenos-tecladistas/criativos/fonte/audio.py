# Sintetiza a melodia (timbre suave de teclado) no mesmo tempo dos quadros.
import json, sys, wave, numpy as np
d = json.load(open(sys.argv[1])); SR = 44100
out = np.zeros(int(SR * d['end']))
for e in d['ev']:
    f = d['notes'][e['x']]; n = int(SR * min(e['d'] + .25, 1.2)); t = np.arange(n) / SR
    env = np.minimum(1, t / .008) * np.exp(-t * 3.2)
    w = (np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t) + .12*np.sin(6*np.pi*f*t)) * env
    i = int(SR * e['t']); out[i:i+n] += w[:len(out)-i]
# "plim" suave no gancho e no cartão final
for t0, f in [(0.15, 1046.5), (0.3, 1318.5), (d['ev'][-1]['t'] + 1.2, 784), (d['ev'][-1]['t'] + 1.35, 1046.5)]:
    n = int(SR*.6); t = np.arange(n)/SR; w = np.sin(2*np.pi*f*t)*np.exp(-t*6)*.5; i = int(SR*t0); out[i:i+n] += w[:len(out)-i]
out = out / np.abs(out).max() * .8
with wave.open(sys.argv[2], 'w') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())
