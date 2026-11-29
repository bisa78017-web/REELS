"""Ep06 Banco Río — original score + sound design + ducking (O(N) cumsum) + loudnorm -14.5 LUFS.
Usage: python3 -I tools/mix_ep06_audio.py   (writes public/audio/ep06_robo_mix.mp3 and work/ep06/ep06_mix.wav)
All sounds are synthesized here (royalty-free by construction)."""
import subprocess, numpy as np, os

SR = 48000
DUR = 160.9
N = int(DUR * SR)
rng = np.random.default_rng(6)
t = np.arange(N) / SR

def load_voice(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).astype(np.float64)
    out = np.zeros(N); out[:min(N, len(v))] = v[:N]
    return out

def band(x, lo, hi):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    m = ((fr >= lo) & (fr <= hi)).astype(float)
    # soft edges
    m = np.convolve(m, np.ones(64) / 64, mode='same')
    return np.fft.irfft(X * m, n=len(x))

def seg(a, b):
    return slice(int(a * SR), min(N, int(b * SR)))

def fade_env(n, fi=0.4, fo=0.6):
    e = np.ones(n); a = min(n, int(fi * SR)); b = min(n, int(fo * SR))
    if a: e[:a] = np.linspace(0, 1, a)
    if b: e[-b:] = np.minimum(e[-b:], np.linspace(1, 0, b))
    return e

def place(buf, a, b, sig, gain, fi=0.4, fo=0.6):
    s = seg(a, b); n = min(s.stop - s.start, len(sig))
    buf[s.start:s.start + n] += sig[:n] * fade_env(n, fi, fo) * gain

def add(buf, a, sig, gain):
    i0 = int(a * SR); n = max(0, min(len(sig), N - i0))
    if n: buf[i0:i0 + n] += sig[:n] * gain

def db(x):
    return 10 ** (x / 20)

voice = load_voice('public/audio/ep06_robo.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)

# ------------------------------------------------------------------ SCORE (5 acts): soft piano-like plucks + low pad
def piano(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 2.2) * (1 - np.exp(-tt * 200))
    s = sum(np.sin(2 * np.pi * freq * k * tt) * (0.6 ** (k - 1)) for k in range(1, 5))
    return s * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    s = sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.13 * tt) * 0.6) for f in freqs)
    return s / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
acts = [  # (start, end, chord roots (midi), tempo seconds per note, pad gain, pluck gain)
    (0.0, 19.5, [45, 52, 57, 60], 0.62, 0.050, 0.030),     # Act I: tension (A minor, sparse)
    (19.5, 49.3, [50, 57, 62, 65], 0.55, 0.040, 0.034),    # morning → under the desk (D minor)
    (49.3, 85.5, [43, 50, 55, 58], 0.48, 0.055, 0.030),   # siege, boxes, escape (G minor, lower)
    (85.5, 135.3, [48, 55, 60, 63], 0.60, 0.040, 0.032),  # investigation (C minor)
    (135.3, 160.9, [41, 48, 53, 57], 0.70, 0.045, 0.036), # verdict → return (F major colour)
]
for a, b, roots, step, pg, kg in acts:
    p = pad([NOTE(roots[0] - 12), NOTE(roots[0]), NOTE(roots[1])], b - a)
    place(music, a, b, p, pg, 1.5, 2.0)
    k = 0; tt = a
    while tt < b - 0.5:
        m = roots[(k * 2 + (k // 4)) % len(roots)] + (12 if k % 7 == 3 else 0)
        nt = piano(NOTE(m), 2.4, 0.8 + 0.2 * np.sin(k))
        add(music, tt, nt, kg)
        tt += step * (1.0 if k % 4 else 1.6); k += 1
# heartbeat pulse under the hook and the siege
def thump(dur=0.35, f0=55):
    n = int(dur * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * f0 * tt * (1 - tt)) * np.exp(-tt * 14)
for a, b in [(0.0, 11.9), (63.1, 76.7)]:
    tt = a
    while tt < b:
        for off, g in [(0, 1.0), (0.28, 0.6)]:
            add(music, tt + off, thump(), 0.09 * g)
        tt += 1.05

# ------------------------------------------------------------------ AMBIENCES
noise = rng.standard_normal(N)
room = band(noise, 80, 900) * 0.6
street = band(noise, 200, 4000) * 0.35
water = band(noise, 300, 2500)
water *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * t) * np.sin(2 * np.pi * 0.23 * t)
murmur = band(noise, 250, 1100) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.31 * t)))
hum = np.sin(2 * np.pi * 60 * t) * 0.5 + np.sin(2 * np.pi * 120 * t) * 0.25
def siren(a, b, gain):
    tt = t[seg(a, b)] - a
    f = 700 + 220 * np.sin(2 * np.pi * 0.35 * tt)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR)
    place(amb, a, b, band(s, 300, 2000) if len(s) > 10 else s, gain, 1.5, 1.5)
def birds(a, b, gain):
    tt = a
    while tt < b - 0.3:
        n = int(0.12 * SR); x = np.arange(n) / SR
        chirp = np.sin(2 * np.pi * (3200 + 1800 * x / 0.12) * x) * np.exp(-x * 30)
        add(amb, tt, chirp, gain)
        tt += 0.5 + rng.random() * 1.4
SH = {  # shot -> (start, end)
    'A01': (0, 3.7), 'A02': (3.7, 6.1), 'A03': (6.1, 11.95), 'A04': (11.95, 19.5), 'A05': (19.5, 24.1), 'A06': (24.1, 28.0), 'A07': (28.0, 31.45),
    'A08': (31.45, 35.05), 'A09': (35.05, 39.0), 'A10': (39.0, 42.1), 'A11': (42.1, 45.85), 'A12': (45.85, 49.3), 'A13': (49.3, 55.4), 'A14': (55.4, 57.95),
    'A15': (57.95, 63.1), 'A16': (63.1, 65.15), 'A17': (65.15, 72.3), 'A18': (72.3, 76.7), 'A19': (76.7, 79.2), 'A20': (79.2, 82.2), 'A21': (82.2, 85.55),
    'A22': (85.55, 94.4), 'A23': (94.4, 97.55), 'A24': (97.55, 105.05), 'A25': (105.05, 113.05), 'A26': (113.05, 117.0), 'A27': (117.0, 122.5),
    'A28': (122.5, 131.05), 'A29': (131.05, 135.35), 'A30': (135.35, 137.85), 'A31': (137.85, 141.95), 'A32': (141.95, 146.4), 'A33': (146.4, 149.6),
    'A34': (149.6, 155.5), 'A35': (155.5, 160.9),
}
def A(name, sig, gain, fi=0.3, fo=0.4):
    a, b = SH[name]; place(amb, a, b, sig[seg(a, b)], gain, fi, fo)
for nm in ['A01', 'A07', 'A13']: A(nm, murmur, 0.05); A(nm, room, 0.05)
for nm in ['A08', 'A10', 'A11', 'A12', 'A15', 'A35']: A(nm, room, 0.06)
for nm in ['A02', 'A17', 'A27']: A(nm, hum, 0.018); A(nm, room, 0.03)
A('A18', hum, 0.02)
for nm in ['A03', 'A14', 'A16', 'A20', 'A23', 'A31', 'A33']: A(nm, street, 0.05)
for nm in ['A05', 'A06', 'A34']: A(nm, street, 0.04)
for nm in ['A04', 'A19', 'A21', 'A31']: A(nm, water, 0.04)
for nm in ['A09', 'A28', 'A30']: A(nm, room, 0.045)
for nm in ['A22', 'A25', 'A26', 'A29']: A(nm, room, 0.035)
A('A24', room, 0.03)
birds(19.6, 28.0, 0.025); birds(149.7, 155.4, 0.025)
siren(6.1, 12.2, 0.018); siren(55.4, 58.2, 0.02); siren(63.1, 65.4, 0.016); siren(82.2, 85.4, 0.012)

# ------------------------------------------------------------------ SFX (sparse)
def hit(a, gain=0.25):  # low impact
    n = int(0.9 * SR); x = np.arange(n) / SR
    s = np.sin(2 * np.pi * 48 * x * (1 - 0.4 * x)) * np.exp(-x * 5) + band(rng.standard_normal(n), 60, 400) * np.exp(-x * 9) * 0.6
    add(sfx, a, s, gain)
def whoosh(a, gain=0.12, dur=0.45):
    n = int(dur * SR); x = np.arange(n) / SR
    s = band(rng.standard_normal(n), 400, 5000) * np.sin(np.pi * x / dur) ** 2
    add(sfx, a - dur * 0.6, s, gain)
def click(a, gain=0.12):
    n = int(0.25 * SR); x = np.arange(n) / SR
    s = band(rng.standard_normal(n), 1500, 9000) * np.exp(-x * 60) + np.sin(2 * np.pi * 3800 * x) * np.exp(-x * 18) * 0.25
    add(sfx, a, s, gain)
def tick(a, gain=0.05):
    n = int(0.05 * SR); x = np.arange(n) / SR
    s = np.sin(2 * np.pi * 2400 * x) * np.exp(-x * 120)
    add(sfx, a, s, gain)
def door(a, gain=0.12):
    n = int(0.6 * SR); x = np.arange(n) / SR
    s = band(rng.standard_normal(n), 100, 1200) * np.exp(-x * 8) + np.sin(2 * np.pi * 90 * x) * np.exp(-x * 10) * 0.5
    add(sfx, a, s, gain)
door(0.55, 0.10)
hit(30.84, 0.28)                       # "de pronto"
whoosh(31.45); whoosh(55.4); whoosh(146.4)
for k in range(int((42.1 - 39.0) / 0.25)): tick(39.0 + k * 0.25, 0.035)   # time-lapse clock
for k in range(12): click(65.6 + k * 0.5, 0.03)                           # boxes swinging open (soft latches)
click(108.62, 0.12); click(109.25, 0.12)                                  # camera flashes
hit(135.44, 0.12)                                                         # verdict
door(149.9, 0.06)

# ------------------------------------------------------------------ DUCKING (vectorized, O(N))
win = int(0.12 * SR)
env = np.sqrt(np.maximum(0, (np.cumsum(np.r_[0, voice ** 2])[win:] - np.cumsum(np.r_[0, voice ** 2])[:-win]) / win))
env = np.r_[env, np.full(N - len(env), env[-1] if len(env) else 0)]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
# smooth attack/release
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
bed = (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = voice * db(0) + bed
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep06', exist_ok=True)
wav = 'work/ep06/ep06_mix_raw.wav'
pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', wav], input=pcm.tobytes(), check=True)
import json, re
lim = 'work/ep06/ep06_mix_lim.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
wav = lim
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', wav, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-af', ln, '-ar', str(SR), '-ac', '2', 'work/ep06/ep06_mix.wav'], check=True)
# final trim to the exact integrated target (loudnorm linear mode can stop short); peaks have ample headroom
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'work/ep06/ep06_mix.wav', '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'work/ep06/ep06_mix.wav', '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep06_robo_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2))
print('MIX_OK', round(len(mix) / SR, 2), 's')
