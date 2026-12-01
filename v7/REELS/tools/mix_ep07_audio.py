"""Ep07 Tham Luang — original score + per-shot ambiences + sparse SFX + ducking (O(N) cumsum) + -14.5 LUFS.
Usage: python3 -I tools/mix_ep07_audio.py   (writes public/audio/ep07_tham_luang_mix.mp3)
The narration is mixed untouched at unity gain; all other sounds are synthesized here (royalty-free by construction)."""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 7021 / 30
N = int(DUR * SR)
rng = np.random.default_rng(7)
t = np.arange(N) / SR

def load_voice(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    v = np.frombuffer(raw, np.float32).astype(np.float64)
    out = np.zeros(N); out[:min(N, len(v))] = v[:N]
    return out
def band(x, lo, hi):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.convolve(((fr >= lo) & (fr <= hi)).astype(float), np.ones(64) / 64, mode='same')
    return np.fft.irfft(X * m, n=len(x))
def seg(a, b): return slice(int(a * SR), min(N, int(b * SR)))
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
def db(x): return 10 ** (x / 20)

voice = load_voice('public/audio/ep07_tham_luang.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)

# ------------------------------------------------------------------ SCORE: pentatonic plucks (ranat-like) over slow pads
def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 3.2) * (1 - np.exp(-tt * 300))
    return sum(np.sin(2 * np.pi * freq * k * tt) * (0.5 ** (k - 1)) for k in (1, 2, 3, 4.2)) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.11 * tt) * 0.7) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
PENTA = [0, 2, 4, 7, 9]
acts = [  # (start, end, root midi, minor?, step s, pad gain, pluck gain)
    (0.0, 14.9, 45, True, 0.75, 0.050, 0.020),    # cold open: discovery in the dark
    (14.9, 34.6, 50, False, 0.42, 0.038, 0.032),  # the team, the excursion (warm, moving)
    (34.6, 79.6, 43, True, 0.60, 0.055, 0.024),   # rain, flood, search (low, tense)
    (79.6, 102.75, 48, True, 0.95, 0.045, 0.018), # inside: meditation, waiting (sparse)
    (102.75, 111.5, 52, False, 0.40, 0.050, 0.034),  # they are alive (lift)
    (111.5, 171.2, 41, True, 0.70, 0.055, 0.022), # dilemma, Saman, the medical decision, letters
    (171.2, 198.9, 45, False, 0.55, 0.045, 0.028),# evacuation → all safe
    (198.9, DUR, 50, False, 0.50, 0.050, 0.030),  # cooperation, memory, ending
]
for a, b, root, minor, step, pg, kg in acts:
    third = 3 if minor else 4
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + third + 12), NOTE(root + 7)], b - a), pg, 1.6, 2.2)
    k, tt = 0, a + 0.3
    while tt < b - 0.8:
        deg = PENTA[(k * 3 + k // 5) % 5]
        m = root + 12 + deg + (12 if k % 8 == 5 else 0) - (3 if minor and deg == 4 else 0)
        add(music, tt, pluck(NOTE(m), 2.0, 0.75 + 0.25 * np.sin(k * 1.7)), kg)
        tt += step * (1.0 if k % 4 else 1.5); k += 1
def thump(dur=0.35, f0=52):
    n = int(dur * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * f0 * tt * (1 - tt)) * np.exp(-tt * 14)
for a, b in [(36.3, 48.8), (126.6, 140.3), (177.8, 190.0)]:   # heartbeat under the flood, the danger, the evacuation
    tt = a
    while tt < b:
        add(music, tt, thump(), 0.08); add(music, tt + 0.28, thump(), 0.05); tt += 1.1

# ------------------------------------------------------------------ AMBIENCES (per shot)
noise = rng.standard_normal(N)
cave = band(noise, 40, 260) * 0.8                                      # low cavern rumble/air
flow = band(noise, 250, 2200) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.6 * t) * np.sin(2 * np.pi * 0.17 * t))
rush = band(noise, 120, 3000) * (0.75 + 0.25 * np.sin(2 * np.pi * 1.1 * t))
rain = band(noise, 900, 9000) * 0.55 + band(noise, 200, 900) * 0.25
under = band(noise, 30, 400) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * t))
murmur = band(noise, 250, 1100) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.31 * t)))
gen = (np.sin(2 * np.pi * 50 * t) * 0.5 + np.sin(2 * np.pi * 100 * t) * 0.3) * (0.9 + 0.1 * np.sin(2 * np.pi * 7 * t)) + band(noise, 80, 300) * 0.4
insects = band(noise, 4000, 7000) * (0.5 + 0.5 * np.sin(2 * np.pi * 18 * t) ** 2)
wind = band(noise, 100, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.08 * t))
SHOTS = [0.0, 6.2, 9.8, 14.9, 19.0, 23.1, 25.9, 32.65, 34.6, 36.3, 39.7, 44.75, 48.8, 53.2, 56.85, 60.1, 64.8, 67.05, 69.7, 75.2, 76.6,
         79.6, 86.3, 91.0, 95.2, 102.75, 105.8, 111.5, 113.9, 117.7, 120.3, 124.15, 126.6, 135.45, 140.3, 150.1, 156.8, 162.9, 167.45,
         171.2, 177.8, 186.75, 190.05, 196.9, 198.9, 202.5, 207.9, 212.8, 218.0, 220.1, 227.5, DUR]
def S(i): return SHOTS[i - 1], SHOTS[i]
def A(ids, sig, gain, fi=0.3, fo=0.4):
    for i in ids:
        a, b = S(i); place(amb, a, b, sig[seg(a, b)], gain, fi, fo)
CAVE_IN = [1, 2, 3, 8, 12, 22, 23, 24, 26, 27, 28, 30, 32, 38, 39, 41, 43, 51]
A(CAVE_IN, cave, 0.10); A([1, 2, 3, 26, 27, 30, 32, 41, 43, 51], flow, 0.035)
A([10, 11], rush, 0.07); A([10, 11], cave, 0.08)
A([19, 25], under, 0.12)
A([9, 13, 14, 15, 16, 17, 18, 31, 34, 35, 37], rain, 0.05)
A([13, 14, 15, 21], insects, 0.012)
A([16, 34, 35, 36, 37, 40, 44, 46], murmur, 0.05); A([16, 17, 34, 35, 37, 40], gen, 0.012)
A([4, 7, 20, 29, 45, 49], wind, 0.05); A([33, 48], wind, 0.035)
def birds(a, b, gain):
    tt = a
    while tt < b - 0.3:
        n = int(0.12 * SR); x = np.arange(n) / SR
        add(amb, tt, np.sin(2 * np.pi * (2600 + 2200 * x / 0.12) * x) * np.exp(-x * 30), gain)
        tt += 0.45 + rng.random() * 1.3
for i in [4, 5, 6, 45, 49, 50]: birds(*S(i), 0.022)

# ------------------------------------------------------------------ SFX (sparse, motivated)
def splash(a, gain=0.14, dur=0.9):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 300, 6000) * np.exp(-x * 5) * (1 - np.exp(-x * 80)), gain)
def drip(a, gain=0.06):
    n = int(0.18 * SR); x = np.arange(n) / SR
    add(sfx, a, np.sin(2 * np.pi * (1400 - 600 * x / 0.18) * x) * np.exp(-x * 40), gain)
def whoosh(a, gain=0.10, dur=0.45):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a - dur * 0.6, band(rng.standard_normal(n), 400, 5000) * np.sin(np.pi * x / dur) ** 2, gain)
def thunder(a, gain=0.22, dur=3.2):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 25, 300) * np.exp(-x * 1.3) * (1 - np.exp(-x * 8)) * (0.7 + 0.3 * np.sin(2 * np.pi * 3 * x)), gain)
def bowl(a, gain=0.05, f0=220, dur=5.0):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, (np.sin(2 * np.pi * f0 * x) + 0.5 * np.sin(2 * np.pi * f0 * 2.71 * x) * np.exp(-x)) * np.exp(-x * 0.7) * (1 + 0.2 * np.sin(2 * np.pi * 4 * x)), gain)
def kick(a, gain=0.06):
    n = int(0.12 * SR); x = np.arange(n) / SR
    add(sfx, a, np.sin(2 * np.pi * 120 * x) * np.exp(-x * 40) + band(rng.standard_normal(n), 200, 2000) * np.exp(-x * 60) * 0.5, gain)
def scratch(a, b, gain=0.015):
    s = seg(a, b); n = s.stop - s.start; x = np.arange(n) / SR
    place(sfx, a, b, band(rng.standard_normal(n), 2500, 8000) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * x) ** 2), gain, 0.2, 0.2)
def siren(a, b, gain):
    tt = t[seg(a, b)] - a; f = 680 + 200 * np.sin(2 * np.pi * 0.3 * tt)
    place(amb, a, b, band(np.sin(2 * np.pi * np.cumsum(f) / SR), 300, 2000), gain, 1.5, 1.5)
splash(0.6 + 0.6, 0.12); splash(1.47 + 0.5, 0.10); splash(103.0, 0.12); splash(103.5, 0.09)
for k in range(10): drip(86.4 + k * 0.73 + 0.05 * np.sin(k), 0.05)
for k in range(6): drip(80.0 + k * 1.9, 0.03)
thunder(34.6, 0.22); thunder(120.4, 0.14)
bowl(79.9, 0.05)
for k in range(9): kick(19.4 + k * 0.42 + (k % 3) * 0.08, 0.05)
whoosh(23.1); whoosh(64.8); whoosh(67.05)
scratch(163.2, 167.3); scratch(167.6, 171.0, 0.012)
siren(157.0, 162.8, 0.012); siren(171.4, 177.6, 0.014)

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep07', exist_ok=True)
raw, lim, ln_out = 'work/ep07/ep07_mix_raw.wav', 'work/ep07/ep07_mix_lim.wav', 'work/ep07/ep07_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep07_tham_luang_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
