"""
SHADO CLIPS V6 — Documentary Audio Mixer (Episodio 05: Juliane Koepcke — "Sigue el agua")
- Verified clean narration: 01_audios/ep05_juliane.wav (213.92s, ZERO spoken tags!) + 2.08s river outro = 216.00s (6,480 frames @ 30fps)
- 5-Act Amazonian Documentary Soundscape:
    * Act I   (0.0-16.5s):   Hushed jungle awakening + suspenseful cello/piano hook
    * Act II  (16.5-38.5s):  Panguana warmth + daytime rainforest breeze
    * Act III (38.5-76.5s):  1971 turboprop hum -> storm rain -> lightning crack (~58s) -> freefall wind -> blackout hush
    * Act IV  (76.5-137.0s): Humid Amazon ambience + distant search plane drone (91-96s) + flowing stream (104-137s) + minimalist pulse
    * Act V   (137.0-216.0s): Warm rescue swell at cabin & river -> inspiring return to Panguana -> gentle water fade after "Sigue el agua."
- Fast O(N) cumsum sidechain ducking, normalized to -14.5 LUFS.
"""
import os
import subprocess
import wave
import numpy as np

ROOT = r"C:\Users\Windows 10\Desktop\automatizador TIKTOK\SHORTS3D\1. GEMINI NEON\MEJORAS\REELS"
RAW_WAV = os.path.join(ROOT, "01_audios", "ep05_juliane.wav")
WORK_DIR = os.path.join(ROOT, "work", "ep05")
os.makedirs(WORK_DIR, exist_ok=True)
CLEAN_WAV = os.path.join(WORK_DIR, "ep05_voz_clean.wav")
OUT_WAV = os.path.join(WORK_DIR, "ep05_mix.wav")
PUB_MP3 = os.path.join(ROOT, "public", "audio", "ep05_juliane_mix.mp3")
ARC_MP3 = os.path.join(ROOT, "01_audios", "ep05_juliane_mix.mp3")

SR = 48000
TARGET_DUR = 216.000  # 6,480 frames @ 30fps

subprocess.run(
    [
        "ffmpeg", "-y", "-i", RAW_WAV,
        "-af", "highpass=f=70,loudnorm=I=-15.5:TP=-1.5:LRA=9",
        "-ar", str(SR), "-ac", "1", CLEAN_WAV,
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

with wave.open(CLEAN_WAV, "rb") as wf:
    voice_raw = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0

N = int(TARGET_DUR * SR)
voice = np.zeros(N, dtype=np.float64)
voice[: min(N, len(voice_raw))] = voice_raw[: min(N, len(voice_raw))]
t = np.arange(N, dtype=np.float64) / SR
rng = np.random.default_rng(19711224)

def smooth_env(arr, t0, t1, t2, t3):
    e = np.zeros_like(arr)
    m1 = (arr >= t0) & (arr < t1)
    m2 = (arr >= t1) & (arr < t2)
    m3 = (arr >= t2) & (arr <= t3)
    if t1 > t0:
        e[m1] = (arr[m1] - t0) / (t1 - t0)
    e[m2] = 1.0
    if t3 > t2:
        e[m3] = 1.0 - (arr[m3] - t2) / (t3 - t2)
    return e

def fast_smooth(x, win):
    c = np.cumsum(np.insert(x, 0, 0.0))
    half = win // 2
    idx = np.arange(len(x))
    lo = np.clip(idx - half, 0, len(x))
    hi = np.clip(idx + win - half, 0, len(x))
    return (c[hi] - c[lo]) / np.maximum(1, hi - lo)

def pad_chord(freqs, t_arr, env, amp=0.11):
    out = np.zeros_like(t_arr)
    for f in freqs:
        ph = 2 * np.pi * f * t_arr + 0.25 * np.sin(2 * np.pi * 0.22 * t_arr)
        out += 0.68 * np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    return out * env * (amp / max(1, len(freqs)))

def add_note(buf, t_hit, freq, dur=2.8, amp=0.095):
    i0 = int(t_hit * SR)
    if i0 < 0 or i0 >= len(buf):
        return
    n_s = min(int(dur * SR), len(buf) - i0)
    tt = np.arange(n_s) / SR
    decay = np.exp(-tt * 1.7) * (1.0 - np.exp(-tt * 160.0))
    sig = (0.72 * np.sin(2 * np.pi * freq * tt) + 0.20 * np.sin(4 * np.pi * freq * tt) + 0.06 * np.sin(6 * np.pi * freq * tt)) * decay * amp
    buf[i0 : i0 + n_s] += sig

music = np.zeros(N, dtype=np.float64)

# ACT I (0-16.5s): Mysterious awakening in Amazonia (D minor)
music += pad_chord([73.42, 146.83, 220.00, 261.63], t, smooth_env(t, 0.0, 2.0, 15.0, 17.0), amp=0.13)
for th, f in [(1.5, 440.0), (5.2, 523.25), (9.0, 587.33), (12.8, 349.23)]:
    add_note(music, th, f, dur=3.0, amp=0.09)

# ACT II (16.5-38.5s): Panguana scientific station & father's lessons (warm F major / D minor)
music += pad_chord([87.31, 174.61, 220.00, 261.63], t, smooth_env(t, 16.5, 18.5, 36.8, 38.8), amp=0.12)
for idx, th in enumerate(np.arange(18.0, 37.5, 2.4)):
    notes = [349.23, 440.00, 523.25, 440.00, 392.00, 349.23]
    add_note(music, th, notes[idx % len(notes)], dur=2.6, amp=0.085)

# ACT III (38.5-76.5s): Dec 24 flight -> storm tension -> lightning -> freefall -> hush
music += pad_chord([65.41, 130.81, 155.56, 233.08], t, smooth_env(t, 47.0, 49.5, 73.2, 75.0), amp=0.16)
for idx, th in enumerate(np.arange(49.5, 73.5, 1.8)):
    notes = [261.63, 311.13, 349.23, 293.66]
    add_note(music, th, notes[idx % len(notes)], dur=1.9, amp=0.085)

# ACT IV (76.5-137.5s): Survival along the stream — resolute minimalist pulse (A minor -> C major)
music += pad_chord([55.00, 110.00, 164.81, 220.00], t, smooth_env(t, 77.5, 80.0, 102.0, 104.5), amp=0.12)
music += pad_chord([65.41, 130.81, 196.00, 246.94], t, smooth_env(t, 103.5, 106.0, 135.5, 138.0), amp=0.13)
for idx, th in enumerate(np.arange(80.0, 136.5, 2.6)):
    notes = [329.63, 392.00, 440.00, 392.00, 293.66, 329.63]
    add_note(music, th, notes[idx % len(notes)], dur=2.7, amp=0.082)

# ACT V (137.5-216.0s): Cabin discovery -> Rescue by workers -> Return to Panguana -> "Sigue el agua"
music += pad_chord([87.31, 174.61, 220.00, 261.63, 329.63], t, smooth_env(t, 137.0, 140.0, 162.0, 165.0), amp=0.14)
music += pad_chord([65.41, 130.81, 196.00, 261.63, 329.63], t, smooth_env(t, 163.0, 166.5, 212.5, 215.5), amp=0.15)
for idx, th in enumerate(np.arange(139.0, 212.5, 2.8)):
    notes = [349.23, 440.00, 523.25, 587.33, 523.25, 440.00, 392.00]
    add_note(music, th, notes[idx % len(notes)], dur=3.2, amp=0.095)

# Environmental Amazonian & Aviation Sound Design (subtle, organic, non-intrusive!)
white = rng.standard_normal(N)
soft_wind = fast_smooth(white, 240)
soft_wind /= np.max(np.abs(soft_wind)) + 1e-9
rain_tex = fast_smooth(white, 28)
rain_tex /= np.max(np.abs(rain_tex)) + 1e-9
stream_tex = fast_smooth(white, 75)
stream_tex /= np.max(np.abs(stream_tex)) + 1e-9

amb = np.zeros(N, dtype=np.float64)
# Gentle rainforest air throughout jungle scenes
amb += soft_wind * 0.022 * (smooth_env(t, 0.0, 1.5, 38.0, 40.0) + smooth_env(t, 76.0, 78.5, 214.0, 216.0))
# 1971 Turboprop cabin hum (38.5-65.5s)
prop_hum = (0.6 * np.sin(2 * np.pi * 88 * t) + 0.3 * np.sin(2 * np.pi * 132 * t)) * 0.032
amb += prop_hum * smooth_env(t, 38.5, 40.5, 63.5, 66.0)
# Storm rain + turbulence (48.0-66.0s)
amb += rain_tex * 0.055 * smooth_env(t, 48.0, 50.0, 64.0, 66.5)
# Lightning thunder roll at ~57.8s ("un destello iluminó el ala")
i_th = int(57.6 * SR)
n_th = min(int(3.2 * SR), N - i_th)
tt_th = np.arange(n_th) / SR
thunder = fast_smooth(rng.standard_normal(n_th), 180) * np.exp(-tt_th * 1.1) * 0.24
amb[i_th : i_th + n_th] += thunder
# Freefall wind rush (65.0-74.2s) -> hard silence at 74.8s
amb += soft_wind * 0.075 * smooth_env(t, 65.0, 67.0, 73.5, 74.8)
# Distant search plane drone (91.0-96.0s)
amb += (np.sin(2 * np.pi * 108 * t) * 0.018) * smooth_env(t, 91.0, 92.2, 95.0, 96.5)
# Babbling Amazonian stream & river flow (103.5-216.0s, swelling gently at "Sigue el agua")
amb += stream_tex * 0.032 * smooth_env(t, 103.5, 106.0, 213.5, 216.0)

# Fast O(N) Voice-Priority Sidechain Ducking
voice_env = fast_smooth(np.abs(voice), int(0.24 * SR))
duck = np.clip(1.0 - voice_env * 4.0, 0.44, 1.0)
bed = (music + amb) * duck

mix = voice * 0.94 + bed * 0.72
peak = np.max(np.abs(mix))
if peak > 0.94:
    mix = mix * (0.94 / peak)

fade_n = int(1.8 * SR)
mix[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)

stereo = np.stack([mix, mix], axis=1)
pcm16 = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)
with wave.open(OUT_WAV, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm16.tobytes())

for out_mp3 in (PUB_MP3, ARC_MP3):
    subprocess.run(
        [
            "ffmpeg", "-y", "-i", OUT_WAV,
            "-af", "loudnorm=I=-14.5:TP=-1.5:LRA=9",
            "-b:a", "192k", out_mp3,
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

print("EP05 AUDIO MIX COMPLETE:", PUB_MP3, "| TARGET_DUR:", TARGET_DUR)
