"""Ep15 Alvarenga — ocean score (sparse, wide), waves, the storm (rain, wind, thunder), motor dying, radio static, gulls and
surf at the island, camera shutters; ducking + -14.5 LUFS. All synthesized.
Usage: python3 -I tools/mix_ep15_audio.py   (writes public/audio/ep15_alvarenga_mix.mp3)"""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 2576 / 30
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







voice = load_voice('public/audio/ep15_alvarenga.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)
def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 1.4) * (1 - np.exp(-tt * 110))
    return band(sum(np.sin(2 * np.pi * freq * k * tt) * (0.42 ** (k - 1)) for k in (1, 2, 3)), 60, 3000) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.05 * tt) * 0.7) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
SC = [0, 2, 3, 7, 10]
acts = [(0.0, 15.2, 50, 1.2, 0.03, 0.013), (15.2, 26.2, 45, 0.9, 0.024, 0.008), (26.2, 42.9, 45, 1.8, 0.026, 0.010), (42.9, 53.1, 50, 1.6, 0.026, 0.010),
        (53.1, 68.6, 48, 1.0, 0.032, 0.014), (68.6, DUR, 50, 1.2, 0.036, 0.015)]
for a, b, root, step, pg, kg in acts:
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + 3 + 12), NOTE(root + 7)], b - a), pg, 1.3, 1.6)
    k, tt = 0, a + 0.4
    while tt < b - 1.0:
        add(music, tt, pluck(NOTE(root + 12 + SC[(k * 2 + k // 4) % 5]), 3.4, 0.7 + 0.3 * np.sin(k * 1.3)), kg)
        tt += step * (1.0 if k % 3 else 1.6); k += 1
noise = rng.standard_normal(N)
waves = band(noise, 80, 1200) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.12 * t))
storm = band(noise, 60, 3000) * (0.7 + 0.3 * np.abs(np.sin(2 * np.pi * 0.3 * t)))
rain = band(noise, 900, 7000) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.13 * t))
wind = band(noise, 150, 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.2 * t))
surf = band(noise, 100, 2500) * (0.4 + 0.6 * np.clip(np.sin(2 * np.pi * 0.15 * t), 0, 1))
place(amb, 0, 19.5, waves[seg(0, 19.5)], 0.035); place(amb, 26.2, 57.4, waves[seg(26.2, 57.4)], 0.03); place(amb, 76.9, DUR, waves[seg(76.9, DUR)], 0.035)
place(amb, 19.5, 26.4, storm[seg(19.5, 26.4)], 0.07, 0.2, 0.6); place(amb, 19.5, 26.4, rain[seg(19.5, 26.4)], 0.05, 0.2, 0.6); place(amb, 19.5, 26.4, wind[seg(19.5, 26.4)], 0.05, 0.2, 0.6)
place(amb, 34.0, 36.5, rain[seg(34.0, 36.5)], 0.03)
place(amb, 7.6, 15.2, surf[seg(7.6, 15.2)], 0.04); place(amb, 57.4, 62.9, surf[seg(57.4, 62.9)], 0.045)
def rumble(a, gain, dur=3.0):
    n = int(dur * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 30, 200) * (1 - np.exp(-x * 20)) * np.exp(-x * 1.2), gain)
rumble(20.1, 0.08); rumble(21.5, 0.06); rumble(25.4, 0.06)
def chug(a, n_, gain=0.03, dec=1.0):
    for i in range(n_):
        m = int(0.12 * SR); x = np.arange(m) / SR
        add(sfx, a + i * 0.22 * (1 + i * 0.15), band(rng.standard_normal(m), 100, 900) * np.exp(-x * 25), gain * (dec ** i))
chug(22.6, 6, 0.04, 0.75)                                               # the motor coughs and dies
place(sfx, 23.9, 25.6, band(rng.standard_normal(N), 1500, 6000)[seg(23.9, 25.6)] * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 11 * t[seg(23.9, 25.6)]))), 0.012, 0.05, 0.2)   # radio static
def gull(a, gain=0.01):
    n = int(0.35 * SR); x = np.arange(n) / SR
    add(amb, a, np.sin(2 * np.pi * (1400 - 600 * x / 0.35) * x) * np.exp(-x * 6) * (0.6 + 0.4 * np.sin(2 * np.pi * 18 * x)), gain)
for a in (0.8, 9.0, 12.5, 55.0, 58.2, 60.0, 61.8): gull(a)
def click(a, gain=0.03):
    n = int(0.05 * SR); x = np.arange(n) / SR
    add(sfx, a, band(rng.standard_normal(n), 1500, 7000) * np.exp(-x * 90), gain)
for i in range(8): click(68.6 + (10 + i * 22) / 30 - 0.2, 0.025)

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep15', exist_ok=True)
raw, lim, ln_out = 'work/ep15/ep15_mix_raw.wav', 'work/ep15/ep15_mix_lim.wav', 'work/ep15/ep15_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep15_alvarenga_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
