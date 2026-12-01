"""Ep09 Bukele y la crisis de Haití — original score + per-shot ambiences + sparse SFX + ducking (O(N) cumsum) + -14.5 LUFS.
Usage: python3 -I tools/mix_ep09_audio.py   (writes public/audio/ep09_bukele_mix.mp3)
The narration is mixed untouched at unity gain; all other sounds are synthesized here (royalty-free by construction)."""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 6429 / 30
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

voice = load_voice('public/audio/ep09_bukele_clean.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)

# ------------------------------------------------------------------ SCORE: piano-like plucks over slow pads, one colour per chapter
def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 2.6) * (1 - np.exp(-tt * 300))
    return sum(np.sin(2 * np.pi * freq * k * tt) * (0.55 ** (k - 1)) for k in (1, 2, 3, 4)) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.09 * tt) * 0.8) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
SCALE_MIN, SCALE_MAJ = [0, 2, 3, 7, 8], [0, 2, 4, 7, 9]
acts = [  # start, end, root, minor, step, pad gain, pluck gain
    (0.0, 18.82, 45, True, 0.55, 0.050, 0.024), (18.82, 51.52, 43, True, 0.75, 0.050, 0.020), (51.52, 73.38, 47, True, 0.62, 0.050, 0.022),
    (73.38, 96.04, 41, True, 0.5, 0.055, 0.024), (96.04, 133.58, 45, True, 0.55, 0.05, 0.024), (133.58, 176.28, 48, True, 0.85, 0.045, 0.018),
    (176.28, 197.18, 43, True, 0.9, 0.05, 0.016), (197.18, DUR, 50, False, 0.7, 0.05, 0.022)]
for a, b, root, minor, step, pg, kg in acts:
    sc = SCALE_MIN if minor else SCALE_MAJ
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + (3 if minor else 4) + 12), NOTE(root + 7)], b - a), pg, 1.6, 2.2)
    k, tt = 0, a + 0.3
    while tt < b - 0.8:
        add(music, tt, pluck(NOTE(root + 12 + sc[(k * 3 + k // 5) % 5] + (12 if k % 8 == 5 else 0)), 2.2, 0.75 + 0.25 * np.sin(k * 1.7)), kg)
        tt += step * (1.0 if k % 4 else 1.5); k += 1
def thump(dur=0.35, f0=52):
    n = int(dur * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * f0 * tt * (1 - tt)) * np.exp(-tt * 14)
for a, b in [(8.4, 11.3), (62.3, 73.4), (123.06, 133.58)]:
    tt = a
    while tt < b:
        add(music, tt, thump(), 0.07); add(music, tt + 0.28, thump(), 0.045); tt += 1.1

# ------------------------------------------------------------------ AMBIENCES (per shot)
noise = rng.standard_normal(N)
room = band(noise, 80, 900) * 0.6
hum = (np.sin(2 * np.pi * 50 * t) * 0.5 + np.sin(2 * np.pi * 100 * t) * 0.3) + band(noise, 60, 240) * 0.4
murmur = band(noise, 250, 1100) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.31 * t)))
street = band(noise, 120, 3000) * 0.5
wind = band(noise, 100, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.08 * t))
under = band(noise, 30, 400) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * t))
rumble = band(noise, 30, 160) * (0.8 + 0.2 * np.sin(2 * np.pi * 2.3 * t))
water = band(noise, 300, 2500) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.5 * t))
SHOTS = [0, 3.86, 8.4, 11.32, 16.46, 18.82, 22.74, 25.92, 29.04, 33.84, 37.48, 40.66, 46.76, 51.52, 56.42, 59.26, 62.32, 65.8, 71.08, 73.38, 76.1, 81.55, 86.1, 91.68,
         96.04, 98.4, 104.88, 109.84, 111.66, 117.64, 123.06, 129.18, 133.58, 138.24, 141.82, 149.74, 153.2, 157.1, 162.38, 167.9, 176.28, 183.78, 191.32, 197.18, 201.0, 207.52, 211.12, DUR]
def S(i): return SHOTS[i - 1], SHOTS[i]
def A(ids, sig, gain, fi=0.3, fo=0.4):
    for i in ids:
        a, b = S(i); place(amb, a, b, sig[seg(a, b)], gain, fi, fo)
rotor = (np.sin(2 * np.pi * 18 * t) * 0.6 + band(noise, 60, 300) * 0.5) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 4.5 * t)))
A([2, 5, 20, 32, 46], room, 0.05); A([2, 5, 20, 32, 46], hum, 0.006)          # office
A([3, 22, 31, 40], wind, 0.04); A([3, 22, 31, 40], rotor, 0.02); A([3, 31], rumble, 0.05)   # distant night
A([7, 47, 45], wind, 0.05); A([8, 9, 35, 38, 42], street, 0.05); A([8, 9, 35, 42], murmur, 0.04)
A([10, 17, 18], wind, 0.05); A([11, 12, 24], room, 0.03); A([14, 21], wind, 0.04); A([14, 21], hum, 0.01)
A([15, 16, 43], room, 0.05); A([15, 16], hum, 0.01); A([19, 34], wind, 0.03)
A([29, 30, 37, 39], room, 0.05); A([29, 30, 37], murmur, 0.03); A([36], street, 0.05)
A([1, 25, 26, 27, 28, 44], room, 0.03); A([4, 6, 13], under, 0.06)
def birds(a, b, gain):
    tt = a
    while tt < b - 0.3:
        n = int(0.12 * SR); x = np.arange(n) / SR
        add(amb, tt, np.sin(2 * np.pi * (2600 + 2200 * x / 0.12) * x) * np.exp(-x * 30), gain); tt += 0.45 + rng.random() * 1.3
for i in [7, 35, 36, 42, 45, 47]: birds(*S(i), 0.02)

# ------------------------------------------------------------------ SFX (sparse, motivated)
def click(a, gain=0.05):
    n = int(0.05 * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 1500, 7000) * np.exp(-x * 90), gain)
def blip(a, gain=0.05, f0=1320):
    n = int(0.18 * SR); x = np.arange(n) / SR
    add(sfx, a, np.sin(2 * np.pi * f0 * x) * np.exp(-x * 18) + np.sin(2 * np.pi * f0 * 1.5 * x) * np.exp(-x * 24) * 0.5, gain)
def whoosh(a, gain=0.1, dur=0.5):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a - dur * 0.6, band(rng.standard_normal(n), 400, 5000) * np.sin(np.pi * x / dur) ** 2, gain)
def scratch(a, b, gain=0.015):
    s_ = seg(a, b); n = s_.stop - s_.start; x = np.arange(n) / SR
    place(sfx, a, b, band(rng.standard_normal(n), 2500, 8000) * (0.5 + 0.5 * np.sin(2 * np.pi * 5 * x) ** 2), gain, 0.2, 0.2)
def applause(a, b, gain):
    s_ = seg(a, b); n = s_.stop - s_.start; x = np.arange(n) / SR
    place(sfx, a, b, band(rng.standard_normal(n), 800, 6000) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * x + rng.random()))), gain, 0.6, 1.2)
for k in range(8): click(0.9 + k * 0.3, 0.03)                     # scrolling the feed
for k in range(16): click(4.2 + k * 0.22 + 0.04 * np.sin(k), 0.03)     # typing
blip(3.4, 0.04); blip(96.3, 0.04); blip(110.0, 0.05); blip(110.3, 0.05); blip(110.6, 0.05)
for k in range(24): click(105.2 + k * 0.2 + 0.05 * np.sin(k * 2), 0.03)  # reply typed
whoosh(3.86); whoosh(76.1); whoosh(149.74); whoosh(11.32, 0.08); whoosh(46.76, 0.08)
for k in range(6): click(112.5 + k * 1.1, 0.04)                         # press-room camera shutters
for k in range(10): click(59.6 + k * 0.28, 0.025)                       # wrench ratchet

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep09', exist_ok=True)
raw, lim, ln_out = 'work/ep09/ep09_mix_raw.wav', 'work/ep09/ep09_mix_lim.wav', 'work/ep09/ep09_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep09_bukele_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
