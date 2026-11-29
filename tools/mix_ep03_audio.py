"""
SHADO CLIPS V4 — Documentary Audio Master Mixer (Episodio 03: María Elena Moyano)
- Surgically trims the accidental spoken tag "Tensión," (0.00–0.68s) from ep03_raw.wav
- Synthesizes a dignified, restrained 5-act Peruvian documentary score:
    Act I   (0–12.0s):  Solemn coastal wind + dark cello drone (14 Feb 1992 Paro Armado)
    Act II  (12.0–27.7s): Warm acoustic nylon-guitar / charango arpeggio & light strings (VES 70s, Comedores, FEPOMUVES)
    Act III (27.7–47.7s): Tense pulse building into resolute marching chords (Marcha por la Paz -> Threats)
    Act IV  (47.7–56.4s): Gentle sunlit coastal waves & warm acoustic tenderness (Playa + Vaso de Leche)
    SILENCE (56.4–61.2s): ABSOLUTE RESPECTFUL MUSICAL SILENCE on the assassination (voice + faint breeze only!)
    Act V   (61.2–76.2s): Deep warm string elegy swelling dignifiedly through Funeral & 4.5s Madre Coraje tribute pause
- Subtle natural ambience (coastal breeze, soft ocean surf on beach, respectful crowd murmur) — ZERO comic SFX!
- Loudness-balanced so voice stays crystal clear (-14.5 LUFS) with gentle sidechain ducking.
"""
import os
import subprocess
import wave
import numpy as np

ROOT = r"C:\Users\Windows 10\Desktop\automatizador TIKTOK\SHORTS3D\1. GEMINI NEON\MEJORAS\REELS"
RAW_WAV = os.path.join(ROOT, "work", "ep03", "ep03_raw.wav")
CLEAN_WAV = os.path.join(ROOT, "work", "ep03", "ep03_voz_clean.wav")
OUT_WAV = os.path.join(ROOT, "work", "ep03", "ep03_mix.wav")
PUB_MP3 = os.path.join(ROOT, "public", "audio", "ep03_maria_elena_mix.mp3")
ARC_MP3 = os.path.join(ROOT, "01_audios", "ep03_maria_elena_mix.mp3")
ARC_CLEAN = os.path.join(ROOT, "01_audios", "ep03_voz_clean.wav")

SR = 48000
TRIM_START_SEC = 0.680
TARGET_DUR = 76.200  # 2,286 frames @ 30fps (clean voice 71.68s + 4.52s dignified tribute tail)

# 1. Surgically trim spoken "Tensión," (0.00-0.68s) with 20ms smooth fade-in
subprocess.run(
    [
        "ffmpeg", "-y", "-ss", f"{TRIM_START_SEC:.3f}", "-i", RAW_WAV,
        "-af", "afade=t=in:st=0:d=0.025,highpass=f=75,loudnorm=I=-15.5:TP=-1.5:LRA=9",
        "-ar", str(SR), "-ac", "1", CLEAN_WAV,
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

# Copy clean voice to 01_audios archive
with open(CLEAN_WAV, "rb") as src, open(ARC_CLEAN, "wb") as dst:
    dst.write(src.read())

# 2. Load cleaned voice PCM
with wave.open(CLEAN_WAV, "rb") as wf:
    raw_bytes = wf.readframes(wf.getnframes())
voice_raw = np.frombuffer(raw_bytes, dtype=np.int16).astype(np.float64) / 32768.0

N = int(TARGET_DUR * SR)
voice = np.zeros(N, dtype=np.float64)
copy_len = min(N, len(voice_raw))
voice[:copy_len] = voice_raw[:copy_len]

t = np.arange(N, dtype=np.float64) / SR
rng = np.random.default_rng(19920215)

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

def pad_chord(freqs, t_arr, env, amp=0.12):
    out = np.zeros_like(t_arr)
    for f in freqs:
        # Warm bowed cello/string timbre (fundamental + gentle 2nd/3rd harmonics + subtle vibrato)
        vib = 1.0 + 0.0028 * np.sin(2 * np.pi * 4.6 * t_arr)
        ph = 2 * np.pi * f * np.cumsum(vib) / SR
        out += 0.65 * np.sin(ph) + 0.24 * np.sin(2 * ph) + 0.09 * np.sin(3 * ph)
    return out * env * (amp / max(1, len(freqs)))

def add_pluck(buf, t_hit, freq, dur=1.4, amp=0.14):
    i0 = int(t_hit * SR)
    n_s = int(dur * SR)
    if i0 < 0 or i0 >= len(buf):
        return
    n_s = min(n_s, len(buf) - i0)
    tt = np.arange(n_s) / SR
    decay = np.exp(-tt * 3.1) * (1.0 - np.exp(-tt * 140.0))
    sig = (0.68 * np.sin(2 * np.pi * freq * tt) + 0.22 * np.sin(4 * np.pi * freq * tt) + 0.08 * np.sin(6 * np.pi * freq * tt)) * decay * amp
    buf[i0 : i0 + n_s] += sig

music = np.zeros(N, dtype=np.float64)

# ACT I (0–12.0s): Paro Armado — solemn D minor dark cello pad
music += pad_chord([73.42, 146.83, 220.00, 261.63], t, smooth_env(t, 0.0, 1.4, 10.6, 12.2), amp=0.14)

# ACT II (12.0–27.7s): VES 70s, Comedores, FEPOMUVES — warm Andean-coastal acoustic guitar/charango arpeggios + soft strings
music += pad_chord([110.00, 164.81, 220.00, 261.63], t, smooth_env(t, 11.8, 13.2, 26.8, 28.0), amp=0.12)
arp_chords = [
    (12.2, [220.0, 261.63, 329.63, 440.0]),  # Am
    (15.2, [174.61, 220.0, 261.63, 349.23]), # F
    (18.2, [196.0, 246.94, 293.66, 392.0]),  # G
    (21.2, [220.0, 261.63, 329.63, 440.0]),  # Am
    (24.2, [174.61, 220.0, 261.63, 392.0]),  # Fmaj7
]
for t0, notes in arp_chords:
    for step in range(8):
        add_pluck(music, t0 + step * 0.36, notes[step % len(notes)], dur=1.2, amp=0.11)

# ACT III (27.7–47.7s): Resistance, Marcha por la Paz & Night Threats
music += pad_chord([82.41, 164.81, 246.94, 293.66], t, smooth_env(t, 27.6, 28.8, 37.2, 38.0), amp=0.14)
# Marcha por la Paz (37.6–44.6s): Hopeful determined major/modal strings + subtle steady heartbeat pulse
music += pad_chord([130.81, 196.00, 261.63, 329.63], t, smooth_env(t, 37.5, 38.6, 43.8, 44.8), amp=0.16)
for beat in np.arange(37.8, 44.4, 0.55):
    add_pluck(music, beat, 98.0, dur=0.45, amp=0.09)
# Night Threats (44.6–47.7s): Low hushed tension
music += pad_chord([73.42, 110.00, 174.61], t, smooth_env(t, 44.5, 45.4, 47.2, 47.9), amp=0.12)

# ACT IV (47.7–56.4s): Beach Morning with Sons & Community Solidarity — warm bright major chords
music += pad_chord([174.61, 220.00, 261.63, 349.23], t, smooth_env(t, 47.6, 48.8, 55.6, 56.4), amp=0.13)
for step, freq in enumerate([349.23, 440.0, 523.25, 440.0, 392.0, 440.0, 523.25, 392.0]):
    add_pluck(music, 48.0 + step * 0.95, freq, dur=1.5, amp=0.095)

# SILENCE ZONE (56.4–61.2s): ABSOLUTE RESPECTFUL MUSICAL SILENCE on Escena 16!

# ACT V (61.2–76.2s): Collective Mourning & Eternal Legacy ("Madre Coraje") — solemn warm string elegy swelling gently
music += pad_chord([110.00, 164.81, 220.00, 261.63, 329.63], t, smooth_env(t, 61.3, 63.0, 68.2, 69.4), amp=0.17)
music += pad_chord([146.83, 220.00, 293.66, 369.99, 440.00], t, smooth_env(t, 68.4, 70.0, 74.4, 76.1), amp=0.22)
for step, freq in enumerate([293.66, 369.99, 440.00, 587.33, 440.00]):
    add_pluck(music, 70.6 + step * 0.85, freq, dur=2.2, amp=0.11)

# 3. Subtle Organic Ambient Bed (Coastal wind, soft ocean surf on beach, respectful crowd hush)
white = rng.standard_normal(N)
# Simple lowpass wind filter via moving average
kernel_wind = np.ones(180) / 180.0
breeze = np.convolve(white, kernel_wind, mode="same")
breeze = breeze / (np.max(np.abs(breeze)) + 1e-9)

amb = np.zeros(N, dtype=np.float64)
# Dusty coastal wind during Paro Armado & VES 70s & Night
amb += breeze * 0.045 * smooth_env(t, 0.0, 1.0, 12.0, 13.5)
amb += breeze * 0.032 * smooth_env(t, 16.0, 17.5, 22.0, 23.0)
amb += breeze * 0.018 * smooth_env(t, 56.4, 57.2, 60.6, 61.2)  # whisper of breeze in silence
# Gentle Pacific ocean surf waves during Escena 14 Beach (47.7–51.8s)
wave_mod = 0.55 + 0.45 * np.sin(2 * np.pi * 0.28 * t)
amb += breeze * wave_mod * 0.065 * smooth_env(t, 47.6, 48.4, 51.2, 52.0)
# Respectful soft crowd murmur during Marcha & Funeral
amb += breeze * 0.038 * smooth_env(t, 37.5, 38.4, 41.2, 42.0)
amb += breeze * 0.042 * smooth_env(t, 61.4, 62.6, 68.0, 69.2)

# 4. Gentle Voice-Priority Sidechain Ducking so narration is ALWAYS 100% intelligible
voice_rms_env = np.convolve(np.abs(voice), np.ones(int(0.25 * SR)) / (0.25 * SR), mode="same")
duck = np.clip(1.0 - voice_rms_env * 3.8, 0.46, 1.0)
bed = (music + amb) * duck

# Mix voice + bed
mix = voice * 0.94 + bed * 0.72
peak = np.max(np.abs(mix))
if peak > 0.94:
    mix = mix * (0.94 / peak)

# Gentle 1.5s fade-out at very end
fade_n = int(1.4 * SR)
mix[-fade_n:] *= np.linspace(1.0, 0.0, fade_n)

# Write stereo WAV & encode crisp 192k MP3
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
print(f"EP03_MIX_OK | dur={TARGET_DUR:.2f}s | MusicVsVoice={m_db - v_db:.1f} dB -> {PUB_MP3}")
