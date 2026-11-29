"""
Original Royalty-Free 1995 Noir-Heist & Academic Psychology Score + Synced SFX
for Ep02: El Ladrón Invisible — Efecto Dunning-Kruger (83.72s, 2,512 frames).
  - 0.0–19.9s: Cheeky 90s jazz-heist walking upright bass + crisp brushed snare + quirky marimba
  - 19.9–39.7s: Playful "mad-scientist" pizzicato & Polaroid camera shutter + flash pop!
  - 39.7–47.8s: Late-night TV broadcast CRT buzz + tense dark pulse + distant police siren wash
  - 47.8–49.7s: HARD DRAMATIC SILENCE DROP on "Pero si me puse el jugo."!
  - 49.7–74.2s: Crisp Cornell academic documentary marimba/piano pulse + crisp paper/exam ticks
  - 74.2–83.7s: Warm reflective documentary chord resolution ("Efecto Dunning-Kruger")
"""
import os, shutil, subprocess, wave
import numpy as np

SR = 44100
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE_WAV = os.path.join(BASE, "work", "ep02", "ep02_voz_clean.wav")
OUT_WAV = os.path.join(BASE, "work", "ep02", "ep02_dunning_kruger_mix.wav")
OUT_MP3 = os.path.join(BASE, "public", "audio", "ep02_dunning_kruger_mix.mp3")
OUT_MP3_COPY = os.path.join(BASE, "01_audios", "ep02_dunning_kruger_mix.mp3")

def read_wav_mono(path):
    with wave.open(path, "rb") as w:
        sr, n, ch = w.getframerate(), w.getnframes(), w.getnchannels()
        y = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768.0
        return (y.reshape(-1, ch).mean(axis=1) if ch > 1 else y), sr

def write_wav_mono(path, y, sr=SR):
    pcm = (np.clip(y, -0.98, 0.98) * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes(pcm.tobytes())

def midi_hz(m): return 440.0 * (2.0 ** ((m - 69) / 12.0))

def pluck(buf, t_sec, freq, dur, amp=0.18, bright=0.35):
    i0 = int(t_sec * SR); n = int(dur * SR)
    if i0 >= len(buf) or n <= 0: return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    env = np.exp(-t * (4.6 / max(dur, 0.12))) * np.minimum(1.0, t / 0.007)
    sig = np.sin(2*np.pi*freq*t) + bright*0.4*np.sin(2*np.pi*freq*2*t)*np.exp(-t*7) + bright*0.15*np.sin(2*np.pi*freq*3*t)*np.exp(-t*11)
    buf[i0:i1] += sig * env * amp

def pad(buf, t_sec, freqs, dur, amp=0.06):
    i0 = int(t_sec * SR); n = int(dur * SR)
    if i0 >= len(buf) or n <= 0: return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    fade = np.minimum(1.0, t / 0.35) * np.minimum(1.0, (dur - t) / 0.45)
    sig = sum(np.sin(2*np.pi*f*t)*0.75 + np.sin(2*np.pi*f*2*t)*0.12 for f in freqs) / max(len(freqs), 1)
    buf[i0:i1] += sig * np.clip(fade, 0, 1) * amp

def brush_hat(buf, t_sec, amp=0.07, rng=None):
    i0 = int(t_sec * SR); n = int(0.08 * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    buf[i0:i1] += rng.normal(0, 1, i1 - i0).astype(np.float32) * np.exp(-t * 48.0) * amp

def kick(buf, t_sec, amp=0.20):
    i0 = int(t_sec * SR); n = int(0.15 * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    ph = 2 * np.pi * np.cumsum(115.0 * np.exp(-t * 28.0) + 46.0) / SR
    buf[i0:i1] += np.sin(ph) * np.exp(-t * 22.0) * amp

def camera_flash_sfx(buf, t_sec, amp=0.24, rng=None):
    # Mechanical Polaroid click + bright flash whirr!
    i0 = int(t_sec * SR); n = int(0.28 * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    click = rng.normal(0, 1, i1 - i0).astype(np.float32) * np.exp(-t * 95.0)
    whine = np.sin(2 * np.pi * (1400 + 2200 * t) * t) * np.exp(-t * 14.0) * 0.35
    buf[i0:i1] += (click + whine) * amp

def crt_on_sfx(buf, t_sec, amp=0.14, rng=None):
    i0 = int(t_sec * SR); n = int(0.45 * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    hum = np.sin(2*np.pi*120*t)*0.4 + np.sin(2*np.pi*3600*t)*0.25*np.exp(-t*8)
    static = rng.normal(0, 1, i1 - i0).astype(np.float32) * np.exp(-t * 14.0) * 0.55
    buf[i0:i1] += (hum + static) * np.exp(-t * 4.5) * amp

def whoosh(buf, t_sec, dur=0.22, amp=0.13, rng=None):
    i0 = int(t_sec * SR); n = int(dur * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    noise = np.convolve(rng.normal(0, 1, i1 - i0).astype(np.float32), np.ones(18)/18, mode="same")
    buf[i0:i1] += noise * (np.sin(np.pi * t / dur) ** 1.6) * amp

def pop_chime(buf, t_sec, freq=784.0, amp=0.16):
    pluck(buf, t_sec, freq, 0.35, amp=amp, bright=0.6)

def main():
    voice, sr = read_wav_mono(VOICE_WAV)
    N = len(voice)
    rng = np.random.default_rng(1995)
    music = np.zeros(N, dtype=np.float32)
    sfx = np.zeros(N, dtype=np.float32)

    # ACT 1 (0.0 - 19.9s): Sneaky 90s Caper Walking Bass + Quirky Marimba (C minor jazz-heist!)
    walk_bass = [36, 39, 41, 42, 43, 41, 39, 38] # C2 Eb2 F2 F#2 G2 F2 Eb2 D2
    t, idx = 0.0, 0
    while t < 19.8:
        bnote = walk_bass[idx % len(walk_bass)]
        pluck(music, t, midi_hz(bnote + 12), 0.42, amp=0.20, bright=0.25)
        if idx % 2 == 0: kick(music, t, amp=0.14)
        brush_hat(music, t + 0.18, amp=0.055, rng=rng)
        if idx % 4 in (1, 3):
            pluck(music, t + 0.14, midi_hz(bnote + 31), 0.25, amp=0.09, bright=0.6)
        t += 0.34; idx += 1

    # ACT 2 (19.9 - 39.6s): Quirky "Genius Lemon Theory" Pizzicato + Playful Bounce!
    pizz_chords = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]]
    t, idx = 19.9, 0
    while t < 39.5:
        ch = pizz_chords[(idx // 8) % 4]
        pluck(music, t, midi_hz(ch[idx % 4]), 0.30, amp=0.15, bright=0.5)
        if idx % 4 == 0:
            pluck(music, t, midi_hz(ch[0] - 12), 0.55, amp=0.18, bright=0.2)
        if idx % 4 == 2:
            brush_hat(music, t, amp=0.05, rng=rng)
        t += 0.23; idx += 1

    # ACT 3 (39.6 - 47.8s): Late-Night TV News & Police Arrest Suspense!
    pad(music, 39.6, [midi_hz(45), midi_hz(52), midi_hz(57)], 8.1, amp=0.09)
    t, idx = 39.7, 0
    while t < 47.6:
        pluck(music, t, midi_hz(45 if idx % 2 == 0 else 48), 0.45, amp=0.17, bright=0.35)
        if idx % 2 == 0: kick(music, t, amp=0.19)
        t += 0.38; idx += 1

    # HARD DRAMATIC SILENCE DROP: 47.8s - 49.8s ("Pero si me puse el jugo.") -> ZERO MUSIC!

    # ACT 4 (49.8 - 74.2s): Crisp Cornell Academic Documentary Groove (G major / Em thoughtful pulse!)
    acad_chords = [[55, 59, 62, 67], [52, 55, 59, 64], [48, 52, 55, 60], [50, 54, 57, 62]]
    t, idx = 49.8, 0
    while t < 74.1:
        ch = acad_chords[(idx // 8) % 4]
        if idx % 4 == 0:
            pluck(music, t, midi_hz(ch[0] - 12), 0.72, amp=0.18, bright=0.25)
            kick(music, t, amp=0.12)
        pluck(music, t, midi_hz(ch[idx % 4] + 12), 0.40, amp=0.11, bright=0.52)
        t += 0.26; idx += 1

    # ACT 5 (74.2 - 83.72s): Warm Reflective Psychology Finale ("Efecto Dunning-Kruger")
    pad(music, 74.2, [midi_hz(55), midi_hz(59), midi_hz(62), midi_hz(67)], 9.4, amp=0.09)
    for ts, mn in [(74.5, 67), (75.4, 64), (76.3, 62), (77.2, 60), (78.2, 62), (79.3, 67), (80.5, 64), (81.8, 62), (82.8, 67)]:
        pluck(music, ts, midi_hz(mn), 1.5, amp=0.15, bright=0.32)

    # SYNCED SPARSE PERIOD SFX (1995 authentic touches!)
    whoosh(sfx, 5.35, 0.22, 0.13, rng)           # Cut to Pittsburgh 1995
    whoosh(sfx, 13.70, 0.20, 0.12, rng)          # Split second bank
    pop_chime(sfx, 21.10, 880.0, 0.14)           # Lemon eureka chime
    camera_flash_sfx(sfx, 33.40, 0.25, rng)      # Polaroid flash pop!
    pop_chime(sfx, 37.50, 988.0, 0.15)           # Experiment confirmed chime
    crt_on_sfx(sfx, 39.75, 0.16, rng)            # CRT TV turns on!
    whoosh(sfx, 43.30, 0.22, 0.14, rng)          # Cut to nighttime arrest
    kick(sfx, 45.65, 0.22)                       # Cut to spotlight interrogation
    whoosh(sfx, 49.75, 0.24, 0.12, rng)          # Cut to Cornell campus
    pop_chime(sfx, 70.65, 880.0, 0.15)           # Percentil 62 pop
    pop_chime(sfx, 73.20, 440.0, 0.17)           # Percentil 12 low drop!
    whoosh(sfx, 77.85, 0.24, 0.12, rng)          # Finale title reveal

    # Level balance: Voice crystal-clear dominant (-8.5 dB music + gentle sidechain ducking)
    v_rms = float(np.sqrt(np.mean(voice ** 2)) + 1e-9)
    m_rms = float(np.sqrt(np.mean(music ** 2)) + 1e-9)
    s_rms = float(np.sqrt(np.mean(sfx[np.abs(sfx) > 0.002] ** 2)) + 1e-9)

    win = int(0.18 * SR)
    smooth_v = np.convolve(np.abs(voice), np.ones(win, dtype=np.float32) / win, mode="same")
    duck = np.clip(1.0 - (smooth_v / (v_rms * 2.4)) * 0.40, 0.56, 1.0)

    m_sc = music * (v_rms / m_rms) * (10 ** (-8.5 / 20.0)) * duck
    s_sc = sfx * (v_rms / s_rms) * (10 ** (-9.0 / 20.0))
    mix = voice + m_sc + s_sc
    pk = np.max(np.abs(mix))
    if pk > 0.94: mix *= 0.94 / pk

    write_wav_mono(OUT_WAV, mix, SR)
    subprocess.run([
        "ffmpeg", "-y", "-v", "error", "-i", OUT_WAV,
        "-af", "loudnorm=I=-14.5:TP=-1.5:LRA=9",
        "-c:a", "libmp3lame", "-b:a", "192k", OUT_MP3
    ], check=True)
    shutil.copy2(OUT_MP3, OUT_MP3_COPY)
    m_db = 20 * np.log10((np.sqrt(np.mean(m_sc ** 2)) + 1e-9) / v_rms)
    print(f"EP02_MIX_OK | dur={N/SR:.2f}s | MusicVsVoice={m_db:.1f} dB -> {OUT_MP3}")

if __name__ == "__main__":
    main()

