"""Ep14 Yamaguchi — sober documentary score, summer cicadas, distant low rumbles for the two flashes (no dramatic booms), train,
harbour, office, wind over ruins, a hall, the river with lanterns; ducking + -14.5 LUFS. All synthesized.
Usage: python3 -I tools/mix_ep14_audio.py   (writes public/audio/ep14_yamaguchi_mix.mp3)"""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 2302 / 30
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






voice = load_voice('public/audio/ep14_yamaguchi.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)
def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 1.5) * (1 - np.exp(-tt * 110))
    return band(sum(np.sin(2 * np.pi * freq * k * tt) * (0.42 ** (k - 1)) for k in (1, 2, 3)), 60, 3000) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.06 * tt) * 0.6) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
PENTA = [0, 2, 3, 7, 8]                                 # in-sen-like scale: restrained, Japanese colour without pastiche
acts = [(0.0, 15.0, 50, 1.4, 0.028, 0.013), (15.0, 31.9, 45, 1.8, 0.024, 0.010), (31.9, 47.0, 50, 1.6, 0.026, 0.011),
        (47.0, 61.0, 52, 1.2, 0.030, 0.013), (61.0, 72.6, 48, 1.1, 0.032, 0.014), (72.6, DUR, 45, 1.3, 0.036, 0.015)]
for a, b, root, step, pg, kg in acts:
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + 3 + 12), NOTE(root + 7)], b - a), pg, 1.3, 1.6)
    k, tt = 0, a + 0.4
    while tt < b - 1.0:
        add(music, tt, pluck(NOTE(root + 12 + PENTA[(k * 2 + k // 4) % 5]), 3.2, 0.7 + 0.3 * np.sin(k * 1.3)), kg)
        tt += step * (1.0 if k % 3 else 1.6); k += 1
dip = np.ones(N)
for a, b in [(14.9, 19.5), (37.7, 43.2)]:                # the flashes: the music falls away
    s_ = seg(a, b + 0.8); x = np.arange(s_.stop - s_.start) / SR; L = (b - a) + 0.8
    dip[s_] = 1 - (1 - db(-14)) * np.clip(np.minimum(x / 0.15, (L - x) / 0.8), 0, 1)
music *= dip
noise = rng.standard_normal(N)
room = band(noise, 80, 700) * 0.6
cicada = band(noise, 4000, 7500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 38 * t))) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.17 * t))
wind = band(noise, 100, 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.08 * t))
water = band(noise, 300, 2500) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.4 * t))
harbor = band(noise, 120, 1500) * 0.5
murmur = band(noise, 250, 1100) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 1.3 * t) * np.sin(2 * np.pi * 0.31 * t)))
SH = [0, 3.0, 5.6, 8.3, 13.4, 16.6, 19.7, 24.8, 29.4, 32.2, 37.5, 39.9, 43.4, 47.0, 49.9, 54.9, 60.8, 67.7, 72.6, DUR]
def S(i): return SH[i - 1], SH[i]
def A(ids, sig, gain, fi=0.3, fo=0.4):
    for i in ids:
        a, b = S(i); place(amb, a, b, sig[seg(a, b)], gain, fi, fo)
A([1, 4, 5], cicada, 0.012); A([1, 4, 5], room, 0.02)
A([6, 7, 12, 13], wind, 0.05)
A([2, 3, 10, 11], room, 0.03); A([9, 14, 15], harbor, 0.03); A([9, 14], cicada, 0.008)
A([16, 17], murmur, 0.025); A([16, 17], room, 0.03)
A([18, 19], water, 0.04)
def rumble(a, gain, dur=5.0):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 20, 140) * (1 - np.exp(-x * 8)) * np.exp(-x * 0.7), gain)
rumble(1.9, 0.05, 3.0); rumble(4.5, 0.05, 3.0); rumble(15.6, 0.16); rumble(38.6, 0.16)
def chug(a, b):
    tt = a
    while tt < b:
        n = int(0.18 * SR); x = np.arange(n) / SR
        add(sfx, tt, band(rng.standard_normal(n), 150, 1500) * np.exp(-x * 18), 0.02); tt += 0.32
chug(24.9, 29.4)

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep14', exist_ok=True)
raw, lim, ln_out = 'work/ep14/ep14_mix_raw.wav', 'work/ep14/ep14_mix_lim.wav', 'work/ep14/ep14_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep14_yamaguchi_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
