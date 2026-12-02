"""Ep11 Cuando tu infancia te enseñó a vivir en alerta — discreet piano/pad score (adult blue → childhood warm/uncertain →
near-silence for the footsteps → sadness → warm close), per-shot ambiences, motivated SFX (footsteps, door, muffled voices,
phone buzz, plates), ducking (cumsum) + -14.5 LUFS. Everything synthesized here (royalty-free by construction).
Usage: python3 -I tools/mix_ep11_audio.py   (writes public/audio/ep11_alerta_mix.mp3)"""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 2921 / 30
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



voice = load_voice('public/audio/ep11_alerta_clean.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)

# ------------------------------------------------------------------ SCORE
def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 1.8) * (1 - np.exp(-tt * 110))
    return band(sum(np.sin(2 * np.pi * freq * k * tt) * (0.42 ** (k - 1)) for k in (1, 2, 3)), 60, 3000) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.07 * tt) * 0.6) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
SCALE_MIN, SCALE_MAJ = [0, 3, 7, 10, 2], [0, 4, 7, 11, 2]
acts = [  # start, end, root, minor, step, pad gain, pluck gain
    (0.0, 12.6, 45, True, 0.95, 0.032, 0.015),     # adult, reading faces: A minor, blue-grey
    (12.6, 20.4, 41, False, 1.1, 0.032, 0.014),    # the childhood home, warm but…: F major
    (20.4, 25.6, 50, True, 1.2, 0.030, 0.012),     # fear where safety should be: D minor
    (25.6, 39.5, 45, True, 1.0, 0.030, 0.013),     # "imagina": A minor
    (39.5, 41.5, 45, True, 2.0, 0.020, 0.006),     # watching everything
    (41.5, 47.0, 33, True, 9.0, 0.016, 0.0),       # footsteps, door, voices: only a low pedal
    (47.0, 52.2, 45, True, 1.8, 0.018, 0.007),     # anticipating others; the silence
    (52.2, 66.8, 52, True, 1.0, 0.030, 0.013),     # adult hypervigilance / pleasing: E minor
    (66.8, 79.6, 50, True, 1.5, 0.028, 0.011),     # soft sadness: D minor, slower
    (79.6, 90.2, 48, False, 0.95, 0.034, 0.015),   # the turn: C major
    (90.2, DUR, 41, False, 0.85, 0.040, 0.017)]    # the close: F major, warm
for a, b, root, minor, step, pg, kg in acts:
    sc = SCALE_MIN if minor else SCALE_MAJ
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + (3 if minor else 4) + 12), NOTE(root + 7)], b - a), pg, 1.3, 1.6)
    if kg <= 0: continue
    k, tt = 0, a + 0.4
    while tt < b - 1.0:
        add(music, tt, pluck(NOTE(root + 12 + sc[(k * 2 + k // 4) % 5]), 3.0, 0.7 + 0.3 * np.sin(k * 1.3)), kg)
        tt += step * (1.0 if k % 3 else 1.6); k += 1
dip = np.ones(N)
for a, b, d in [(32.95, 34.0, -10), (50.6, 52.2, -6)]:
    s_ = seg(a - 0.1, b + 0.6); x = np.arange(s_.stop - s_.start) / SR; L = (b - a) + 0.7
    dip[s_] = 1 - (1 - db(d)) * np.clip(np.minimum(x / 0.1, (L - x) / 0.6), 0, 1)
music *= dip

# ------------------------------------------------------------------ AMBIENCES (per shot)
noise = rng.standard_normal(N)
room = band(noise, 80, 700) * 0.6
hum = (np.sin(2 * np.pi * 60 * t) * 0.4 + np.sin(2 * np.pi * 120 * t) * 0.2) + band(noise, 50, 200) * 0.3
murmur = band(noise, 250, 1100) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.31 * t)))
rain = band(noise, 900, 7000) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t)) + band(noise, 150, 600) * 0.3
syll = np.abs(np.sin(2 * np.pi * 2.7 * t + np.sin(2 * np.pi * 0.4 * t) * 3)) ** 3
voices = band(noise, 180, 700) * syll                       # muffled adult voices through a wall
SHOTS = [0, 3.2, 5.18, 9.5, 12.6, 20.4, 25.6, 29.0, 31.9, 33.0, 34.2, 39.5, 41.5, 43.1, 45.0, 46.9, 52.2, 56.4, 60.4, 62.8, 66.8, 71.8, 75.0, 79.6, 83.3, 85.3, 87.8, 90.2, 93.6, DUR]
def S(i): return SHOTS[i - 1], SHOTS[i]
def A(ids, sig, gain, fi=0.3, fo=0.4):
    for i in ids:
        a, b = S(i); place(amb, a, b, sig[seg(a, b)], gain, fi, fo)
A([1, 2, 3, 4, 17, 18], room, 0.03); A([1, 2, 3, 17, 18], murmur, 0.018); A([1, 2, 3, 17, 18], hum, 0.004)   # office
A([5, 6, 7, 8, 9, 24], room, 0.03)                                       # home, day
A([10, 11, 12, 16], room, 0.028); A([11], murmur, 0.02)                    # home, dusk; the TV
A([13, 14, 15], room, 0.018)                                             # the child's room: very quiet
A([16], voices, 0.03)                                                     # parents in the kitchen
A([15], voices, 0.05)                                                     # "los cambios en el tono de voz"
A([19], room, 0.03); A([20], murmur, 0.05); A([20], room, 0.03)
A([21, 22], rain, 0.024); A([21, 22], room, 0.02)
A([23], room, 0.03); A([23], hum, 0.005)
A([25, 26, 27, 28, 29], room, 0.026)
def tick(a, gain=0.012):
    n = int(0.03 * SR); x = np.arange(n) / SR
    add(amb, a, band(rng.standard_normal(n), 2000, 6000) * np.exp(-x * 160), gain)
for i in [5, 11, 12, 16, 23]:
    a, b = S(i); tt = a + 0.5
    while tt < b - 0.3: tick(tt); tt += 1.0
def birds(a, b, gain):
    tt = a
    while tt < b - 0.3:
        n = int(0.1 * SR); x = np.arange(n) / SR
        add(amb, tt, np.sin(2 * np.pi * (2800 + 1800 * x / 0.1) * x) * np.exp(-x * 34), gain); tt += 1.2 + rng.random() * 2.2
for i in [5, 7, 8, 9, 24, 27, 28, 29]: birds(*S(i), 0.007)

# ------------------------------------------------------------------ SFX (motivated, never dramatic)
def click(a, gain=0.05, lo=1500, hi=7000):
    n = int(0.04 * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), lo, hi) * np.exp(-x * 110), gain)
def knock(a, gain=0.06, f0=180, lo=300, hi=2000, dec=40):
    n = int(0.16 * SR); x = np.arange(n) / SR
    add(sfx, a, (np.sin(2 * np.pi * f0 * x) + band(rng.standard_normal(n), lo, hi) * 0.4) * np.exp(-x * dec), gain)
def adult_step(a, gain=0.06):                      # heavy, muffled, on a wooden floor behind a door
    knock(a, gain, 70, 80, 500, 26); click(a + 0.01, gain * 0.12, 300, 1200)
def kid_step(a, gain=0.025): knock(a, gain, 140, 400, 2500, 50)
def clink(a, gain=0.02, f1=2350, f2=3710):
    n = int(0.3 * SR); x = np.arange(n) / SR
    add(sfx, a, (np.sin(2 * np.pi * f1 * x) + 0.6 * np.sin(2 * np.pi * f2 * x)) * np.exp(-x * 20), gain)
def rustle(a, dur, gain=0.02):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 2000, 8000) * np.sin(np.pi * x / dur) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * x))), gain)
def buzz(a, gain=0.03):
    n = int(0.45 * SR); x = np.arange(n) / SR
    add(sfx, a, np.sign(np.sin(2 * np.pi * 150 * x)) * band(np.ones(n), 0, 1) * 0 + band(np.sign(np.sin(2 * np.pi * 150 * x)), 100, 900) * (np.sin(2 * np.pi * 12 * x) > 0) * np.sin(np.pi * x / 0.45), gain)
def whoosh(a, gain=0.05, dur=0.6):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a - dur * 0.6, band(rng.standard_normal(n), 300, 3000) * np.sin(np.pi * x / dur) ** 2, gain)
for k in range(5): click(1.0 + k * 0.6, 0.012)                       # office keyboards far away
for k in range(6): click(6.62 + k * 0.11, 0.018, 2500, 6000)          # her fingernails tapping
whoosh(10.6, 0.035, 1.2)                                               # adult face → child face
for k in range(14): click(15.6 + k * 0.32, 0.012, 600, 3000)          # scrubbing a pot
clink(24.3, 0.04); clink(24.36, 0.03, 1800, 2900); knock(24.32, 0.03, 220)   # a plate put down too hard
for k in range(7): kid_step(25.8 + k * 0.21)                           # running on the rug
knock(27.32, 0.05, 110, 200, 1500, 30)                                 # the fall
for k in range(4): kid_step(29.05 + k * 0.21)                          # running to mum
knock(33.05, 0.025, 90, 100, 600, 30)                                  # a short, sharp "no" — felt, not heard
for k in range(4): kid_step(34.25 + k * 0.28, 0.018)                   # to dad
for k in range(5): adult_step(41.95 + k * 0.56, 0.06 - k * 0.006)      # FOOTSTEPS in the hallway (42.34 "pasos")
click(42.9, 0.012, 200, 900)                                           # a floorboard creak
knock(44.12, 0.07, 95, 100, 900, 22); click(44.16, 0.03, 1500, 5000)  # the door closes, the latch
rustle(45.4, 0.6, 0.012)                                               # quilt pulled up
rustle(57.5, 0.7, 0.025)                                               # papers slipping
for k in range(10): click(60.6 + k * 0.17, 0.012)                      # laptop typing
for a in (63.1, 64.9): clink(a, 0.015)                                 # café cups
for a in (67.0, 67.9, 68.6): buzz(a, 0.03)                             # messages
clink(75.25, 0.025, 1900, 3100); clink(75.75, 0.015, 3200, 4800)       # plate down, fork
whoosh(81.0, 0.03, 1.4)                                                # dusk turns to day

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep11', exist_ok=True)
raw, lim, ln_out = 'work/ep11/ep11_mix_raw.wav', 'work/ep11/ep11_mix_lim.wav', 'work/ep11/ep11_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep11_alerta_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
