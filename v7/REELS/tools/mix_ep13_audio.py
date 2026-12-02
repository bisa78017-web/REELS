"""Ep13 ¿Por qué te alejas de las personas que más quieres? — intimate piano/pads (night blue → childhood → the shell →
dawn → the last evening), per-place ambiences (rain, rooftop city, café, street), motivated SFX (typing, deleting, the screen going
off, the hood, the door, the message sent, her footsteps receding), ducking + -14.5 LUFS. All synthesized.
Usage: python3 -I tools/mix_ep13_audio.py   (writes public/audio/ep13_apego_mix.mp3)"""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 3006 / 30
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





voice = load_voice('public/audio/ep13_apego_fix.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)

def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 1.6) * (1 - np.exp(-tt * 110))
    return band(sum(np.sin(2 * np.pi * freq * k * tt) * (0.42 ** (k - 1)) for k in (1, 2, 3)), 60, 3000) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.07 * tt) * 0.6) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
SCALE_MIN, SCALE_MAJ = [0, 3, 7, 10, 2], [0, 4, 7, 11, 2]
acts = [
    (0.0, 17.3, 52, True, 1.5, 0.028, 0.012),      # night, the unsent message: E minor, slow
    (17.3, 24.5, 48, False, 0.9, 0.030, 0.013),    # the rooftop, closeness: C major…
    (20.4, 29.9, 45, True, 1.3, 0.024, 0.010),     # …and the pulling away: A minor
    (29.9, 45.0, 50, True, 1.4, 0.028, 0.011),     # the boy: D minor
    (45.0, 56.7, 52, True, 1.2, 0.028, 0.011),     # the man who does it alone
    (56.7, 73.0, 47, True, 1.7, 0.026, 0.010),     # the night, the shell: B minor, sparse
    (73.0, 90.2, 43, False, 1.0, 0.034, 0.015),    # dawn and the small openings: G major
    (90.2, DUR, 52, True, 1.6, 0.030, 0.012)]      # the last evening: E minor
for a, b, root, minor, step, pg, kg in acts:
    sc = SCALE_MIN if minor else SCALE_MAJ
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + (3 if minor else 4) + 12), NOTE(root + 7)], b - a), pg, 1.3, 1.6)
    k, tt = 0, a + 0.4
    while tt < b - 1.0:
        add(music, tt, pluck(NOTE(root + 12 + sc[(k * 2 + k // 4) % 5]), 3.2, 0.7 + 0.3 * np.sin(k * 1.3)), kg)
        tt += step * (1.0 if k % 3 else 1.6); k += 1
add(music, 99.75, pluck(NOTE(64), 3.0, 1.0), 0.03); add(music, 99.75, pluck(NOTE(71), 3.0, 0.8), 0.022)     # the last note, on "se fuera"
dip = np.ones(N)
for a, b, d in [(53.9, 56.7, -6), (97.9, 99.6, -8)]:
    s_ = seg(a - 0.1, b + 0.6); x = np.arange(s_.stop - s_.start) / SR; L = (b - a) + 0.7
    dip[s_] = 1 - (1 - db(d)) * np.clip(np.minimum(x / 0.3, (L - x) / 0.6), 0, 1)
music *= dip

noise = rng.standard_normal(N)
room = band(noise, 80, 700) * 0.6
rain = band(noise, 900, 7000) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t)) + band(noise, 150, 600) * 0.3
city = band(noise, 100, 1200) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.05 * t))
murmur = band(noise, 250, 1100) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.31 * t)))
SH = [0, 3.0, 6.6, 12.0, 17.3, 20.4, 24.5, 29.9, 34.9, 40.5, 44.9, 47.4, 50.1, 53.9, 56.7, 60.3, 64.9, 68.6, 73.0, 78.9, 81.4, 82.6, 85.4, 90.2, 94.9, 98.6, DUR]
def S(i): return SH[i - 1], SH[i]
def A(ids, sig, gain, fi=0.3, fo=0.4):
    for i in ids:
        a, b = S(i); place(amb, a, b, sig[seg(a, b)], gain, fi, fo)
A([1, 2, 3, 4, 11, 15, 16, 17, 18], rain, 0.02); A([1, 2, 3, 4, 11, 15, 16, 17, 18, 19, 20], room, 0.022)
A([5, 6, 7, 8, 22], city, 0.03)
A([9, 10, 12, 13, 14, 21], room, 0.03)
A([13], murmur, 0.045)
A([23, 24, 25, 26], city, 0.035)
def birds(a, b, gain):
    tt = a
    while tt < b - 0.3:
        n = int(0.1 * SR); x = np.arange(n) / SR
        add(amb, tt, np.sin(2 * np.pi * (2800 + 1800 * x / 0.1) * x) * np.exp(-x * 34), gain); tt += 1.1 + rng.random() * 2.0
birds(74.0, 81.4, 0.006); birds(81.4, 82.6, 0.006)

def click(a, gain=0.05, lo=1500, hi=7000):
    n = int(0.04 * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), lo, hi) * np.exp(-x * 110), gain)
def knock(a, gain=0.06, f0=180, lo=300, hi=2000, dec=40):
    n = int(0.16 * SR); x = np.arange(n) / SR
    add(sfx, a, (np.sin(2 * np.pi * f0 * x) + band(rng.standard_normal(n), lo, hi) * 0.4) * np.exp(-x * dec), gain)
def rustle(a, dur, gain=0.02, lo=1500, hi=7000):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), lo, hi) * np.sin(np.pi * x / dur) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * x))), gain)
def blip(a, gain=0.02, f0=1320):
    n = int(0.18 * SR); x = np.arange(n) / SR
    add(sfx, a, np.sin(2 * np.pi * f0 * x) * np.exp(-x * 18) + np.sin(2 * np.pi * f0 * 1.5 * x) * np.exp(-x * 24) * 0.5, gain)
def step(a, gain=0.03): knock(a, gain, 110, 200, 1600, 38)
for k in range(16): click(7.75 + k * 0.113, 0.012, 2500, 6500)        # typing "Te echo de menos"
for k in range(16): click(10.55 + k * 0.053, 0.009, 2500, 6500)       # deleting it
click(13.3, 0.02, 800, 3000)                                          # the screen goes off
knock(47.9, 0.025, 120, 200, 1200, 30); knock(49.0, 0.02, 120, 200, 1200, 30)   # boxes
knock(55.75, 0.05, 95, 100, 900, 22); click(55.79, 0.02, 1500, 5000)  # the door closes
rustle(68.9, 0.8, 0.02, 300, 3000); rustle(70.0, 0.7, 0.014, 300, 3000)   # hood up, drawstrings
rustle(76.1, 0.8, 0.018, 300, 3000)                                    # hood down
for k in range(16): click(79.03 + k * 0.08, 0.012, 2500, 6500)        # typing it again
blip(80.5, 0.022, 1500)                                                # sent
knock(81.6, 0.02, 120, 200, 1200, 30)                                  # the box, together
for k in range(14): step(94.9 + k * 0.38, 0.03 * (1 - k / 16))         # her footsteps, receding

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep13', exist_ok=True)
raw, lim, ln_out = 'work/ep13/ep13_mix_raw.wav', 'work/ep13/ep13_mix_lim.wav', 'work/ep13/ep13_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep13_apego_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
