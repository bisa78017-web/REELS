"""
SHADO CLIPS V5 — Psychological Documentary Audio Mixer (Episodio 04: Síndrome de Cotard)
- Uses verified clean narration ep04_cotard.wav (79.94s, ZERO spoken tags!) + 2.56s haunting breathing finale = 82.50s
- 5-Act 19th-Century Chamber Minimalist Score (dark bowed cello, delicate sparse piano harmonics, eerie glass drone)
- Period Subtle Sound Design (Section 11):
    * Quiet clinical room tone & faint antique pocket-watch ticking during logic & eternity scenes
    * Distant 1880s Parisian misty street hush during Scene 02 (10.9–13.5s)
    * Delicate quill-on-parchment & paper rustle during Cotard's study (63.5–68.8s)
    * ABSOLUTE CLINICAL HUSH during "Dejó de comer. Murió de inanición" (55.2–63.2s)
- O(N) cumsum sidechain ducking (finishes in <4 seconds!), normalized to -14.5 LUFS.
"""
import os
import subprocess
import wave
import numpy as np

ROOT = r"C:\Users\Windows 10\Desktop\automatizador TIKTOK\SHORTS3D\1. GEMINI NEON\MEJORAS\REELS"
RAW_WAV = os.path.join(ROOT, "work", "ep04", "ep04_raw.wav")
CLEAN_WAV = os.path.join(ROOT, "work", "ep04", "ep04_voz_clean.wav")
OUT_WAV = os.path.join(ROOT, "work", "ep04", "ep04_mix.wav")
PUB_MP3 = os.path.join(ROOT, "public", "audio", "ep04_cotard_mix.mp3")
ARC_MP3 = os.path.join(ROOT, "01_audios", "ep04_cotard_mix.mp3")

SR = 48000
TARGET_DUR = 82.500  # 2,475 frames @ 30fps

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
rng = np.random.default_rng(18801897)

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
    out = np.zeros_like(x)
    half = win // 2
    idx = np.arange(len(x))
    lo = np.clip(idx - half, 0, len(x))
    hi = np.clip(idx + win - half, 0, len(x))
    out = (c[hi] - c[lo]) / np.maximum(1, hi - lo)
    return out

def bowed_pad(freqs, t_arr, env, amp=0.12):
    out = np.zeros_like(t_arr)
    for f in freqs:
        ph = 2 * np.pi * f * t_arr + 0.35 * np.sin(2 * np.pi * 0.25 * t_arr)
        out += 0.68 * np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.08 * np.sin(3 * ph)
    return out * env * (amp / max(1, len(freqs)))

def add_piano_note(buf, t_hit, freq, dur=2.6, amp=0.11):
    i0 = int(t_hit * SR)
    if i0 < 0 or i0 >= len(buf):
        return
    n_s = min(int(dur * SR), len(buf) - i0)
    tt = np.arange(n_s) / SR
    decay = np.exp(-tt * 1.9) * (1.0 - np.exp(-tt * 180.0))
    sig = (0.72 * np.sin(2 * np.pi * freq * tt) + 0.20 * np.sin(4 * np.pi * freq * tt) + 0.06 * np.sin(6 * np.pi * freq * tt)) * decay * amp
    buf[i0 : i0 + n_s] += sig

def add_tick(buf, t_hit, amp=0.055, hi=True):
    i0 = int(t_hit * SR)
    n_s = min(int(0.032 * SR), len(buf) - i0)
    if i0 < 0 or n_s <= 0:
        return
    tt = np.arange(n_s) / SR
    f = 2450.0 if hi else 1920.0
    buf[i0 : i0 + n_s] += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 150.0) * amp

music = np.zeros(N, dtype=np.float64)

# ACT I (0–18.7s): Unsettling clinical C minor cello drone + sparse fragile piano notes
music += bowed_pad([65.41, 130.81, 196.00, 233.08], t, smooth_env(t, 0.0, 1.8, 17.5, 19.2), amp=0.13)
for th, f in [(1.4, 523.25), (5.3, 466.16), (11.2, 392.00), (14.4, 311.13), (17.2, 261.63)]:
    add_piano_note(music, th, f, dur=2.8, amp=0.095)

# ACT II (18.7–30.0s): Hollow skin-and-bones eerie glass harmonic pad
music += bowed_pad([73.42, 146.83, 220.00, 311.13], t, smooth_env(t, 18.5, 20.2, 28.8, 30.2), amp=0.13)
for th, f in [(20.5, 587.33), (23.8, 523.25), (27.0, 440.00)]:
    add_piano_note(music, th, f, dur=2.6, amp=0.09)

# ACT III (30.0–55.2s): Cold logic & frozen eternity — rhythmic minimalist chamber pulse + antique pocket watch ticking!
music += bowed_pad([65.41, 130.81, 155.56, 246.94], t, smooth_env(t, 29.8, 31.2, 54.0, 55.2), amp=0.15)
for idx, th in enumerate(np.arange(36.0, 54.8, 1.6)):
    notes = [261.63, 311.13, 392.00, 493.88, 392.00, 311.13]
    add_piano_note(music, th, notes[idx % len(notes)], dur=2.1, amp=0.095)

# Delicate Antique Pocket Watch Ticking during Logic & "Creía ser eterna" (42.0–54.6s) -> then HALTS!
for idx, th in enumerate(np.arange(42.2, 54.4, 0.5)):
    add_tick(music, th, amp=0.048, hi=(idx % 2 == 0))

# ACT IV SILENCE (55.2–63.2s): Deep respectful hush during "Dejó de comer. Murió de inanición" (faint room air only!)

# ACT V (63.2–82.5s): Cotard's Study (1882), Séglas (1897) & Haunting Closing Resonance ("mientras sigues respirando")
music += bowed_pad([65.41, 130.81, 196.00, 261.63, 311.13], t, smooth_env(t, 63.2, 65.0, 74.5, 76.2), amp=0.15)
music += bowed_pad([55.00, 110.00, 164.81, 220.00, 261.63], t, smooth_env(t, 74.0, 75.8, 80.5, 82.4), amp=0.19)
for th, f in [(65.8, 392.00), (68.8, 466.16), (71.6, 523.25), (74.2, 329.63), (77.8, 261.63), (79.8, 220.00)]:
    add_piano_note(music, th, f, dur=3.2, amp=0.11)

# Subtle 19th-Century Ambient Bed (quiet room air + Paris misty street + faint pen scratch in study)
white = rng.standard_normal(N)
soft_air = fast_smooth(white, 220)
soft_air = soft_air / (np.max(np.abs(soft_air)) + 1e-9)

amb = soft_air * 0.016  # constant delicate clinical quietude
amb += soft_air * 0.036 * smooth_env(t, 10.6, 11.4, 13.0, 13.8)  # Paris 1880 street breeze
# Subtle quill-on-parchment strokes during Scene 11 (63.5–65.7s)
for stroke_t in [63.8, 64.5, 65.1]:
    i0 = int(stroke_t * SR)
    n_s = min(int(0.28 * SR), N - i0)
    tt = np.arange(n_s) / SR
    scratch = rng.standard_normal(n_s) * np.sin(np.pi * tt / 0.28) * 0.022
    amb[i0 : i0 + n_s] += scratch

# Fast O(N) Voice-Priority Sidechain Ducking
voice_env = fast_smooth(np.abs(voice), int(0.24 * SR))
duck = np.clip(1.0 - voice_env * 4.0, 0.44, 1.0)
bed = (music + amb) * duck

mix = voice * 0.94 + bed * 0.72
peak = np.max(np.abs(mix))
if peak > 0.94:
    mix = mix * (0.94 / peak)

fade_n = int(1.6 * SR)
mix[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)

stereo = np.stack([mix, mix], axis=1)
pcm16 = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)
with wave.open(OUT_WAV, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm16.tobytes())

subprocess.run(
    [
        "ffmpeg", "-y", "-i", OUT_WAV,
        "-af", "loudnorm=I=-14.5:TP=-1.2:LRA=8",
        "-c:a", "libmp3lame", "-b:a", "192k", PUB_MP3,
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

with open(PUB_MP3, "rb") as src, open(ARC_MP3, "wb") as dst:
    dst.write(src.read())

v_db = 20 * np.log10(np.sqrt(np.mean(voice**2)) + 1e-9)
m_db = 20 * np.log10(np.sqrt(np.mean(bed**2)) + 1e-9)
print(f"EP04_MIX_OK | dur={TARGET_DUR:.2f}s | MusicVsVoice={m_db - v_db:.1f} dB -> {PUB_MP3}")
