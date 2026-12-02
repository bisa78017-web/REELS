"""Ep12 ¿Por qué cada vez tienes menos ganas de salir de casa? — discreet score that evolves from low cold pads (isolation,
monotony, the night) to soft major piano (activation, the door); room tone, rain at night, motivated SFX (phone buzzes that pile
up, the clock racing, curtains, shower, steps, the door handle, the outside coming in), ducking + -14.5 LUFS. All synthesized.
Usage: python3 -I tools/mix_ep12_audio.py   (writes public/audio/ep12_casa_mix.mp3)"""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 4117 / 30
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




voice = load_voice('public/audio/ep12_casa_clean.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)

def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 1.8) * (1 - np.exp(-tt * 110))
    return band(sum(np.sin(2 * np.pi * freq * k * tt) * (0.42 ** (k - 1)) for k in (1, 2, 3)), 60, 3000) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.07 * tt) * 0.6) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
SCALE_MIN, SCALE_MAJ = [0, 3, 7, 10, 2], [0, 4, 7, 11, 2]
acts = [
    (0.0, 17.0, 50, True, 1.3, 0.030, 0.012),      # hook / the room closing in: D minor, sparse
    (17.0, 31.9, 45, True, 1.1, 0.030, 0.012),     # rumination: A minor
    (31.9, 53.4, 45, True, 1.6, 0.026, 0.010),     # monotony: slower
    (53.4, 57.1, 38, True, 9.0, 0.018, 0.0),       # the cenital silence: a low pad only
    (57.1, 61.3, 52, True, 1.2, 0.026, 0.011),     # last night's plan
    (61.3, 67.9, 52, True, 0.42, 0.030, 0.012),    # THE DAY THAT DISAPPEARS: a faster pulse, time running
    (67.9, 91.8, 50, True, 1.7, 0.026, 0.009),     # guilt, 3 a.m., the circle: D minor, darkest
    (91.8, 98.0, 48, False, 1.2, 0.028, 0.012),    # the turn: C major, tentative
    (98.0, 110.2, 41, False, 1.0, 0.032, 0.014),   # the plan: F major
    (110.2, 118.8, 43, False, 0.6, 0.034, 0.016),  # the small steps: G major, light pulse
    (118.8, 129.5, 48, False, 0.95, 0.034, 0.015), # not all at once: C major
    (129.5, DUR, 41, False, 0.85, 0.042, 0.018)]   # the door: F major, warm
for a, b, root, minor, step, pg, kg in acts:
    sc = SCALE_MIN if minor else SCALE_MAJ
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + (3 if minor else 4) + 12), NOTE(root + 7)], b - a), pg, 1.3, 1.6)
    if kg <= 0: continue
    k, tt = 0, a + 0.4
    while tt < b - 1.0:
        add(music, tt, pluck(NOTE(root + 12 + sc[(k * 2 + k // 4) % 5]), 3.0, 0.7 + 0.3 * np.sin(k * 1.3)), kg)
        tt += step * (1.0 if k % 3 else 1.6); k += 1
dip = np.ones(N)
for a, b, d in [(91.7, 92.9, -12), (133.9, 135.1, -7)]:
    s_ = seg(a - 0.1, b + 0.6); x = np.arange(s_.stop - s_.start) / SR; L = (b - a) + 0.7
    dip[s_] = 1 - (1 - db(d)) * np.clip(np.minimum(x / 0.1, (L - x) / 0.6), 0, 1)
music *= dip

noise = rng.standard_normal(N)
room = band(noise, 80, 700) * 0.6
hum = (np.sin(2 * np.pi * 60 * t) * 0.4 + np.sin(2 * np.pi * 120 * t) * 0.2) + band(noise, 50, 200) * 0.3
rain = band(noise, 900, 7000) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t)) + band(noise, 150, 600) * 0.3
outside = band(noise, 150, 2500) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 0.21 * t)))      # distant street
water = band(noise, 400, 6000) * (0.8 + 0.2 * np.sin(2 * np.pi * 7 * t))
place(amb, 0, DUR, room[:N], 0.026, 1.0, 1.0); place(amb, 0, DUR, hum[:N], 0.003, 1.0, 1.0)
place(amb, 73.4, 89.0, rain[seg(73.4, 89.0)], 0.022, 1.2, 2.0)
place(amb, 6.8, 10.0, outside[seg(6.8, 10.0)], 0.012, 0.6, 1.0)                   # curtains open, the world audible
place(amb, 110.4, 129.5, outside[seg(110.4, 129.5)], 0.014, 0.6, 1.0)
place(amb, 135.1, DUR, outside[seg(135.1, DUR)], 0.04, 1.4, 0.3)                  # the door opens
place(amb, 112.0, 113.7, water[seg(112.0, 113.7)], 0.03, 0.2, 0.4)                # shower / tap
def birds(a, b, gain):
    tt = a
    while tt < b - 0.3:
        n = int(0.1 * SR); x = np.arange(n) / SR
        add(amb, tt, np.sin(2 * np.pi * (2800 + 1800 * x / 0.1) * x) * np.exp(-x * 34), gain); tt += 1.0 + rng.random() * 1.8
birds(6.9, 9.9, 0.006); birds(110.5, 129.3, 0.006); birds(135.2, DUR, 0.014)
def tick(a, gain=0.012):
    n = int(0.03 * SR); x = np.arange(n) / SR
    add(amb, a, band(rng.standard_normal(n), 2000, 6000) * np.exp(-x * 160), gain)
for a, b in [(53.4, 57.1), (73.4, 77.3), (61.3, 67.9)]:
    tt = a + 0.3
    while tt < b - 0.2: tick(tt); tt += 1.0
tt, gap = 37.5, 1.0                                                                 # the clock races (38.6–40.1)
while tt < 41.2:
    tick(tt, 0.016); gap = 0.08 if 38.6 < tt < 40.1 else 1.0; tt += gap

def click(a, gain=0.05, lo=1500, hi=7000):
    n = int(0.04 * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), lo, hi) * np.exp(-x * 110), gain)
def knock(a, gain=0.06, f0=180, lo=300, hi=2000, dec=40):
    n = int(0.16 * SR); x = np.arange(n) / SR
    add(sfx, a, (np.sin(2 * np.pi * f0 * x) + band(rng.standard_normal(n), lo, hi) * 0.4) * np.exp(-x * dec), gain)
def buzz(a, gain=0.03):
    n = int(0.4 * SR); x = np.arange(n) / SR
    add(sfx, a, band(np.sign(np.sin(2 * np.pi * 150 * x)), 100, 900) * (np.sin(2 * np.pi * 12 * x) > 0) * np.sin(np.pi * x / 0.4), gain)
def rustle(a, dur, gain=0.02, lo=1500, hi=7000):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), lo, hi) * np.sin(np.pi * x / dur) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 9 * x))), gain)
def blip(a, gain=0.02, f0=1320):
    n = int(0.18 * SR); x = np.arange(n) / SR
    add(sfx, a, np.sin(2 * np.pi * f0 * x) * np.exp(-x * 18) + np.sin(2 * np.pi * f0 * 1.5 * x) * np.exp(-x * 24) * 0.5, gain)
def step(a, gain=0.03): knock(a, gain, 90, 150, 1200, 34)
buzz(1.2, 0.025); buzz(42.0, 0.03); buzz(47.3, 0.02)
for k in range(9): buzz(81.6 + k * 0.72, 0.018 + k * 0.002)          # messages piling up through the circle
for k in range(6): click(43.6 + k * 0.16, 0.012, 2500, 6500)          # typing… then deleting
for k in range(6): click(44.6 + k * 0.08, 0.01, 2500, 6500)
rustle(10.3, 1.6, 0.014, 300, 3000)                                    # curtains drawn
rustle(36.2, 0.7, 0.012, 300, 2500)                                    # blanket pulled up
for k in range(12): click(57.6 + k * 0.24, 0.008, 3000, 8000)          # pen on paper (last night)
for k in range(10): click(102.0 + k * 0.2, 0.008, 3000, 8000)          # pen on paper (the small plan)
rustle(96.5, 0.9, 0.014, 300, 2500)                                    # blanket off the shoulders
for k in range(6): step(104.4 + k * 0.33)                              # to the window
rustle(110.3, 0.9, 0.03, 300, 3500)                                    # "Abre las cortinas."
for k in range(14): click(114.0 + k * 0.1, 0.01, 2500, 6500)           # the reply
blip(115.5, 0.02, 1500)                                                # sent
rustle(117.3, 1.0, 0.016, 200, 2500)                                   # jacket on
for k in range(8): step(129.8 + k * 0.36)                              # to the door
click(133.6, 0.03, 1200, 4000); knock(133.62, 0.02, 300, 600, 3000, 60) # the handle
rustle(135.2, 1.6, 0.012, 100, 900)                                    # the door swings

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep12', exist_ok=True)
raw, lim, ln_out = 'work/ep12/ep12_mix_raw.wav', 'work/ep12/ep12_mix_lim.wav', 'work/ep12/ep12_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep12_casa_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
