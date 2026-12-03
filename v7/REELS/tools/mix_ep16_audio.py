"""Ep16 Nasseri — quiet piano/pads, terminal hall ambience (crowd murmur, rolling suitcases, PA chimes), night hush,
ducking + -14.5 LUFS. All synthesized.
Usage: python3 -I tools/mix_ep16_audio.py   (writes public/audio/ep16_nasseri_mix.mp3)"""
import subprocess, numpy as np, os, json, re

SR = 48000
DUR = 2629 / 30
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








voice = load_voice('public/audio/ep16_nasseri.wav')
music = np.zeros(N); amb = np.zeros(N); sfx = np.zeros(N)
def pluck(freq, dur, vel=1.0):
    n = int(dur * SR); tt = np.arange(n) / SR
    env = np.exp(-tt * 1.5) * (1 - np.exp(-tt * 110))
    return band(sum(np.sin(2 * np.pi * freq * k * tt) * (0.42 ** (k - 1)) for k in (1, 2, 3)), 60, 3000) * env * vel
def pad(freqs, dur):
    n = int(dur * SR); tt = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * tt + np.sin(2 * np.pi * 0.05 * tt) * 0.6) for f in freqs) / len(freqs)
NOTE = lambda m: 440 * 2 ** ((m - 69) / 12)
SC = [0, 3, 7, 10, 2]
acts = [(0.0, 25.2, 50, 1.2, 0.028, 0.012), (25.2, 46.7, 45, 1.0, 0.03, 0.013), (46.7, 66.9, 50, 1.4, 0.028, 0.011), (66.9, 80.6, 45, 2.0, 0.022, 0.008), (80.6, DUR, 48, 1.1, 0.034, 0.015)]
for a, b, root, step, pg, kg in acts:
    place(music, a, b, pad([NOTE(root - 12), NOTE(root), NOTE(root + 3 + 12), NOTE(root + 7)], b - a), pg, 1.3, 1.6)
    k, tt = 0, a + 0.4
    while tt < b - 1.0:
        add(music, tt, pluck(NOTE(root + 12 + SC[(k * 2 + k // 4) % 5]), 3.2, 0.7 + 0.3 * np.sin(k * 1.3)), kg)
        tt += step * (1.0 if k % 3 else 1.6); k += 1
noise = rng.standard_normal(N)
hall = band(noise, 150, 1400) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 0.9 * t) * np.sin(2 * np.pi * 0.23 * t)))
roll = band(noise, 300, 2500) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * t)))
room = band(noise, 80, 700) * 0.6
place(amb, 0, 30.5, hall[seg(0, 30.5)], 0.05); place(amb, 33.2, 75.0, hall[seg(33.2, 75.0)], 0.05); place(amb, 80.6, DUR, hall[seg(80.6, DUR)], 0.05)
place(amb, 3.9, 7.0, roll[seg(3.9, 7.0)], 0.03); place(amb, 36.6, 41.2, roll[seg(36.6, 41.2)], 0.035); place(amb, 80.6, DUR, roll[seg(80.6, DUR)], 0.02)
place(amb, 30.1, 33.2, room[seg(30.1, 33.2)], 0.03); place(amb, 75.0, 80.6, room[seg(75.0, 80.6)], 0.025)
def chime(a, gain=0.02):
    for i, fr in enumerate((784, 659, 523)):
        n = int(0.9 * SR); x = np.arange(n) / SR
        add(sfx, a + i * 0.35, np.sin(2 * np.pi * fr * x) * np.exp(-x * 3), gain)
for a in (1.2, 19.6, 38.0, 71.2, 82.0): chime(a)

# ------------------------------------------------------------------ DUCKING (vectorized cumsum) + loudness
win = int(0.12 * SR)
c = np.cumsum(np.r_[0, voice ** 2])
env = np.sqrt(np.maximum(0, (c[win:] - c[:-win]) / win)); env = np.r_[env, np.full(N - len(env), env[-1])]
active = np.clip(env / (env.max() * 0.08 + 1e-9), 0, 1)
k = int(0.25 * SR); active = np.convolve(active, np.ones(k) / k, mode='same')
duck = 1 - active * (1 - db(-8))
mix = voice + (music + amb) * duck + sfx * (1 - active * (1 - db(-3)))
mix = np.tanh(mix * 0.95) / 0.95
os.makedirs('work/ep16', exist_ok=True)
raw, lim, ln_out = 'work/ep16/ep16_mix_raw.wav', 'work/ep16/ep16_mix_lim.wav', 'work/ep16/ep16_mix.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', raw], input=(np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'alimiter=limit=0.5:attack=4:release=80:level=false', lim], check=True)
meas = subprocess.run(['ffmpeg', '-hide_banner', '-i', lim, '-af', 'loudnorm=I=-14.5:TP=-1.5:LRA=20:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}', meas, re.S).group(0))
ln = (f"loudnorm=I=-14.5:TP=-1.5:LRA=20:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', lim, '-af', ln, '-ar', str(SR), '-ac', '2', ln_out], check=True)
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', ln_out, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[0-9.]+) LUFS', r)[-1]); g = -14.5 - I
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', ln_out, '-af', f'volume={g:.2f}dB', '-c:a', 'libmp3lame', '-b:a', '192k', 'public/audio/ep16_nasseri_mix.mp3'], check=True)
print('trim_gain_dB', round(g, 2)); print('MIX_OK', round(len(mix) / SR, 2), 's')
