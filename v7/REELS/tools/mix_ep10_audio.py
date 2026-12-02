"""Ep10 ¿Por qué te quedas callado cuando algo te duele? — intimate piano score (cold→warm), per-shot ambiences, sparse SFX,
music dips under «No pasa nada» and the confession, ducking (cumsum) + -14.5 LUFS.
Usage: python3 -I tools/mix_ep10_audio.py   (writes public/audio/ep10_psico_mix.mp3)
The narration is mixed untouched at unity gain; all other sounds are synthesized here (royalty-free by construction)."""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 2770 / 30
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


voice = load_voice('public/audio/ep10_psico_clean.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)

# ------------------------------------------------------------------ SCORE: sparse felt-piano + soft pads; minor/cold → major/warm
def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 1.9) * (1 - np.exp(-tt * 120))          # softer attack (felt piano)
    x = sum(np.sin(2 * np.pi * freq * k * tt) * (0.42 ** (k - 1)) for k in (1, 2, 3))
    return band(x, 60, 3200) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.07 * tt) * 0.6) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
SCALE_MIN, SCALE_MAJ = [0, 3, 7, 10, 2], [0, 4, 7, 11, 2]
acts = [  # start, end, root, minor, step, pad gain, pluck gain
    (0.0, 15.72, 45, True, 1.05, 0.034, 0.016),     # kitchen, evening: A minor, hesitant
    (15.72, 25.38, 41, True, 1.3, 0.030, 0.012),     # memories: F minor, distant
    (25.38, 43.0, 50, True, 0.95, 0.034, 0.015),     # night, the mind never quiet: D minor
    (43.0, 50.9, 45, True, 2.2, 0.014, 0.006),       # «No pasa nada»: almost nothing
    (50.9, 57.62, 45, True, 1.2, 0.030, 0.012),      # distance
    (57.62, 62.84, 48, False, 0.7, 0.030, 0.014),    # café: C major, lighter
    (62.84, 72.34, 45, True, 1.1, 0.032, 0.014),     # alone / phone
    (72.34, 77.0, 41, False, 1.0, 0.030, 0.013),     # golden kitchen: F major, opening
    (77.0, 82.3, 41, False, 2.4, 0.012, 0.005),      # the confession: held breath
    (82.3, DUR, 48, False, 0.85, 0.040, 0.018)]      # listened to: C major, warm
for a, b, root, minor, step, pg, kg in acts:
    sc = SCALE_MIN if minor else SCALE_MAJ
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + (3 if minor else 4) + 12), NOTE(root + 7)], b - a), pg, 1.4, 1.8)
    k, tt = 0, a + 0.4
    while tt < b - 1.0:
        add(music, tt, pluck(NOTE(root + 12 + sc[(k * 2 + k // 4) % 5]), 3.0, 0.7 + 0.3 * np.sin(k * 1.3)), kg)
        tt += step * (1.0 if k % 3 else 1.6); k += 1
# extra dips so the two key lines breathe on their own
dip = np.ones(N)
for a, b in [(43.4, 47.0), (77.1, 81.9)]:
    s_ = seg(a - 0.6, b + 0.8); x = np.arange(s_.stop - s_.start) / SR; L = (b - a) + 1.4
    dip[s_] = 1 - (1 - db(-9)) * np.clip(np.minimum(x / 0.6, (L - x) / 0.8), 0, 1)
music *= dip

# ------------------------------------------------------------------ AMBIENCES (per shot)
noise = rng.standard_normal(N)
room = band(noise, 80, 700) * 0.6
fridge = (np.sin(2 * np.pi * 60 * t) * 0.4 + np.sin(2 * np.pi * 120 * t) * 0.2) + band(noise, 50, 200) * 0.3
rain = band(noise, 900, 7000) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t)) + band(noise, 150, 600) * 0.3
murmur = band(noise, 250, 1100) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.31 * t)))
street = band(noise, 100, 1500) * 0.5
SHOTS = [0, 5.64, 10.26, 15.72, 20.04, 22.56, 25.38, 28.22, 30.88, 35.42, 39.1, 43.1, 46.38, 50.92, 57.62, 62.84, 68.22, 72.34, 77.22, 82.38, 86.74, DUR]
def S(i): return SHOTS[i - 1], SHOTS[i]
def A(ids, sig, gain, fi=0.3, fo=0.4):
    for i in ids:
        a, b = S(i); place(amb, a, b, sig[seg(a, b)], gain, fi, fo)
A([1, 2, 3, 11, 12, 13], room, 0.035); A([1, 2, 3, 11, 12, 13], fridge, 0.006)
A([4, 5, 6], room, 0.02)
A([7, 8, 9, 10, 17], rain, 0.022); A([7, 8, 9, 10, 17], room, 0.02)
A([14], room, 0.035); A([14], fridge, 0.004)
A([15], murmur, 0.05); A([15], room, 0.03)
A([16], street, 0.04)
A([18, 19, 20, 21], room, 0.03)
def tick(a, gain=0.012):
    n = int(0.03 * SR); x = np.arange(n) / SR
    add(amb, a, band(rng.standard_normal(n), 2000, 6000) * np.exp(-x * 160), gain)
for i in [1, 2, 3, 11, 13, 18, 19, 20, 21]:                    # wall clock: time passing in silence
    a, b = S(i); tt = a + 0.5
    while tt < b - 0.3: tick(tt); tt += 1.0
def birds(a, b, gain):
    tt = a
    while tt < b - 0.3:
        n = int(0.1 * SR); x = np.arange(n) / SR
        add(amb, tt, np.sin(2 * np.pi * (2800 + 1800 * x / 0.1) * x) * np.exp(-x * 34), gain); tt += 1.2 + rng.random() * 2.2
for i in [20, 21]: birds(*S(i), 0.008)

# ------------------------------------------------------------------ SFX (sparse, motivated)
def click(a, gain=0.05):
    n = int(0.04 * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 1500, 7000) * np.exp(-x * 110), gain)
def knock(a, gain=0.06, f0=180):
    n = int(0.12 * SR); x = np.arange(n) / SR
    add(sfx, a, (np.sin(2 * np.pi * f0 * x) + band(rng.standard_normal(n), 300, 2000) * 0.4) * np.exp(-x * 40), gain)
def cup(a, gain=0.03):
    n = int(0.25 * SR); x = np.arange(n) / SR
    add(sfx, a, (np.sin(2 * np.pi * 2350 * x) + 0.6 * np.sin(2 * np.pi * 3710 * x)) * np.exp(-x * 22), gain)
for k in range(7): click(6.4 + k * 0.55, 0.02)                           # her thumb scrolling
knock(14.7, 0.04, 220)                                                  # mug set down as arms cross
for k in range(14): click(68.55 + k * 0.133 + 0.02 * np.sin(k), 0.022)   # typing the message
for k in range(12): click(70.55 + k * 0.066, 0.018)                      # deleting it
knock(71.85, 0.05, 160)                                                 # phone face down on the bed
for k in range(8): step_t = 62.75 + k * 0.48; knock(step_t, 0.03, 90)  # footsteps home
for a in (58.6, 60.4, 61.9): cup(a, 0.02)                               # café cups

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep10', exist_ok=True)
raw, lim, ln_out = 'work/ep10/ep10_mix_raw.wav', 'work/ep10/ep10_mix_lim.wav', 'work/ep10/ep10_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep10_psico_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
