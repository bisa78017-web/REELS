"""
Original Royalty-Free Cinematic Score + Synced SFX Mixer for Ep01: Robbers Cave (1954)
Matches the exact dynamic emotional arc of ep01_voz_clean.wav (81.92s):
  - 0.0–10.5s: Tense campfire intrigue (low plucked drone + crackle + subtle pulse)
  - 10.5–33.5s: Warm 1954 Summer Camp Americana acoustic guitar arpeggios & walking bass
  - 33.5–56.0s: Escalating competition & night-raid tension (driving muted bass + crisp snare march)
  - 56.0–62.45s: Sabotage suspense (low mysterious bass + water valve clank + truck mud rev)
  - 62.45–64.50s: DRAMATIC SILENCE DROP ("Nadie podía ganar esa sed.")
  - 64.50–74.50s: Uplifting major-key acoustic triumph (pulling the truck together!)
  - 74.50–81.92s: Thoughtful documentary piano/guitar resolution ("Teoría del conflicto realista")
"""
import os, subprocess, wave
import numpy as np

SR = 44100
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE_WAV = os.path.join(BASE, "work", "ep01", "ep01_voz_clean.wav")
OUT_WAV = os.path.join(BASE, "work", "ep01", "ep01_robbers_cave_mix.wav")
OUT_MP3 = os.path.join(BASE, "public", "audio", "ep01_robbers_cave_mix.mp3")

def read_wav_mono(path):
    with wave.open(path, "rb") as w:
        sr = w.getframerate()
        n = w.getnframes()
        ch = w.getnchannels()
        data = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768.0
        if ch > 1:
            data = data.reshape(-1, ch).mean(axis=1)
        return data, sr

def write_wav_mono(path, y, sr=SR):
    y_clip = np.clip(y, -0.98, 0.98)
    pcm = (y_clip * 32767.0).astype(np.int16)
    with wave.open(path, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())

def midi_hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))

def pluck(buf, t_sec, freq, dur, amp=0.18, bright=0.4):
    i0 = int(t_sec * SR)
    n = int(dur * SR)
    if i0 >= len(buf) or n <= 0: return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    env = np.exp(-t * (4.2 / max(dur, 0.15))) * np.minimum(1.0, t / 0.008)
    sig = (
        np.sin(2 * np.pi * freq * t)
        + bright * 0.45 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 6.0)
        + bright * 0.18 * np.sin(2 * np.pi * freq * 3.0 * t) * np.exp(-t * 10.0)
    )
    buf[i0:i1] += sig * env * amp

def warm_pad(buf, t_sec, freqs, dur, amp=0.06):
    i0 = int(t_sec * SR)
    n = int(dur * SR)
    if i0 >= len(buf) or n <= 0: return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    fade = np.minimum(1.0, t / 0.35) * np.minimum(1.0, (dur - t) / 0.45)
    sig = np.zeros_like(t)
    for f in freqs:
        sig += np.sin(2 * np.pi * f * t) * 0.7 + np.sin(2 * np.pi * f * 2 * t) * 0.15
    buf[i0:i1] += (sig / max(len(freqs), 1)) * np.clip(fade, 0, 1) * amp

def kick(buf, t_sec, amp=0.22):
    i0 = int(t_sec * SR)
    n = int(0.16 * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    f_t = 125.0 * np.exp(-t * 28.0) + 46.0
    phase = 2 * np.pi * np.cumsum(f_t) / SR
    buf[i0:i1] += np.sin(phase) * np.exp(-t * 20.0) * amp

def snare(buf, t_sec, amp=0.12, rng=None):
    i0 = int(t_sec * SR)
    n = int(0.14 * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    noise = rng.normal(0, 1, i1 - i0).astype(np.float32)
    body = np.sin(2 * np.pi * 195.0 * t) * np.exp(-t * 26.0)
    buf[i0:i1] += (noise * 0.65 + body * 0.35) * np.exp(-t * 24.0) * amp

def whoosh(buf, t_sec, dur=0.24, amp=0.15, rng=None):
    i0 = int(t_sec * SR)
    n = int(dur * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    env = np.sin(np.pi * t / dur) ** 1.6
    noise = rng.normal(0, 1, i1 - i0).astype(np.float32)
    # Simple moving average lowpass for smooth airy swoosh
    k = 18
    smooth = np.convolve(noise, np.ones(k, dtype=np.float32) / k, mode="same")
    buf[i0:i1] += smooth * env * amp

def whistle_sfx(buf, t_sec, dur=0.38, amp=0.14):
    i0 = int(t_sec * SR)
    n = int(dur * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    env = np.minimum(1.0, t / 0.025) * np.minimum(1.0, (dur - t) / 0.06)
    trill = 2650.0 + 180.0 * np.sin(2 * np.pi * 34.0 * t)
    phase = 2 * np.pi * np.cumsum(trill) / SR
    buf[i0:i1] += np.sin(phase) * np.clip(env, 0, 1) * amp

def fire_crackle(buf, t_start, dur, amp=0.07, rng=None):
    i0 = int(t_start * SR)
    n = int(dur * SR)
    i1 = min(len(buf), i0 + n)
    L = i1 - i0
    if L <= 0: return
    # Soft warm crackle bed + tiny crisp pops
    bed = np.convolve(rng.normal(0, 1, L).astype(np.float32), np.ones(28) / 28, mode="same")
    t = np.arange(L, dtype=np.float32) / SR
    env = np.minimum(1.0, t / 0.2) * np.minimum(1.0, (dur - t) / 0.4)
    buf[i0:i1] += bed * np.clip(env, 0, 1) * amp
    for _ in range(int(dur * 9)):
        p = i0 + int(rng.uniform(0, L - 120))
        pt = np.arange(120, dtype=np.float32) / SR
        buf[p:p+120] += rng.normal(0, 1, 120).astype(np.float32) * np.exp(-pt * 85) * amp * 1.4

def clank_sfx(buf, t_sec, amp=0.22):
    i0 = int(t_sec * SR)
    n = int(0.32 * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    sig = (np.sin(2*np.pi*310*t) + 0.7*np.sin(2*np.pi*587*t) + 0.5*np.sin(2*np.pi*842*t)) * np.exp(-t * 14.0)
    buf[i0:i1] += sig * amp

def splash_sfx(buf, t_sec, dur=0.45, amp=0.14, rng=None):
    i0 = int(t_sec * SR)
    n = int(dur * SR)
    if i0 >= len(buf): return
    i1 = min(len(buf), i0 + n)
    t = np.arange(i1 - i0, dtype=np.float32) / SR
    noise = rng.normal(0, 1, i1 - i0).astype(np.float32)
    smooth = np.convolve(noise, np.ones(10) / 10, mode="same")
    env = np.minimum(1.0, t / 0.03) * np.exp(-t * 4.5)
    buf[i0:i1] += smooth * env * amp

def main():
    voice, sr = read_wav_mono(VOICE_WAV)
    assert sr == SR
    N = len(voice)
    dur_total = N / SR
    rng = np.random.default_rng(1954)

    music = np.zeros(N, dtype=np.float32)
    sfx = np.zeros(N, dtype=np.float32)

    # ---- ACT 1 (0.0 - 10.5s): Tense campfire intrigue in D minor ----
    for beat_i in range(21):
        t = beat_i * 0.50
        if t >= 10.4: break
        bass = [50, 50, 53, 52][beat_i % 4] # D3, D3, F3, E3
        pluck(music, t, midi_hz(bass), 0.75, amp=0.17, bright=0.35)
        if beat_i % 2 == 1:
            pluck(music, t + 0.25, midi_hz(62 + (beat_i % 3) * 3), 0.45, amp=0.09, bright=0.5)
    warm_pad(music, 0.0, [midi_hz(50), midi_hz(57), midi_hz(62)], 10.5, amp=0.07)

    # ---- ACT 2 (10.5 - 33.5s): Warm 1954 Summer Camp Americana acoustic groove (G major -> D -> Em -> C) ----
    chords_camp = [
        [55, 59, 62, 67], # G
        [50, 54, 57, 62], # D
        [52, 55, 59, 64], # Em
        [48, 52, 55, 60], # C
    ]
    step = 0.25 # 120 BPM 8th notes
    t = 10.5
    idx = 0
    while t < 33.4:
        ch = chords_camp[(idx // 8) % 4]
        note = ch[idx % 4]
        if idx % 4 == 0:
            pluck(music, t, midi_hz(ch[0] - 12), 0.65, amp=0.18, bright=0.25)
            kick(music, t, amp=0.12)
        pluck(music, t, midi_hz(note + (12 if idx % 8 >= 4 else 0)), 0.42, amp=0.11, bright=0.55)
        if idx % 8 == 4:
            snare(music, t, amp=0.05, rng=rng)
        t += step
        idx += 1

    # ---- ACT 3 (33.5 - 56.0s): Competition & Escalation Tension (Dm -> Bb -> Gm -> A7 driving march!) ----
    chords_tense = [
        [50, 53, 57, 62], # Dm
        [46, 50, 53, 58], # Bb
        [43, 46, 50, 55], # Gm
        [45, 49, 52, 57], # A
    ]
    t = 33.5
    idx = 0
    while t < 56.0:
        ch = chords_tense[(idx // 8) % 4]
        if idx % 2 == 0:
            pluck(music, t, midi_hz(ch[0] - 12), 0.35, amp=0.21, bright=0.45)
        if idx % 4 == 0:
            kick(music, t, amp=0.22)
        if idx % 4 == 2:
            snare(music, t, amp=0.13 if t > 43.8 else 0.08, rng=rng)
        if idx % 2 == 1:
            pluck(music, t, midi_hz(ch[1 + (idx % 3)] + 12), 0.28, amp=0.10, bright=0.65)
        t += 0.22
        idx += 1

    # ---- ACT 4 (56.0 - 62.35s): Sabotage Suspense -> HARD SILENCE DROP at 62.40s! ----
    warm_pad(music, 56.0, [midi_hz(45), midi_hz(52), midi_hz(56)], 6.3, amp=0.09)
    for k in range(12):
        tk = 56.2 + k * 0.5
        if tk < 62.2:
            pluck(music, tk, midi_hz(45 if k % 2 == 0 else 46), 0.55, amp=0.15, bright=0.3)

    # ---- SILENCE DROP: 62.35s - 64.55s ("Nadie podía ganar esa sed.") -> ZERO MUSIC! ----

    # ---- ACT 5 (64.55 - 74.50s): Uplifting Cooperative Triumph (C -> G -> Am -> F!) ----
    chords_up = [
        [48, 52, 55, 60], # C
        [55, 59, 62, 67], # G
        [57, 60, 64, 69], # Am
        [53, 57, 60, 65], # F
    ]
    t = 64.55
    idx = 0
    while t < 74.5:
        ch = chords_up[(idx // 8) % 4]
        if idx % 4 == 0:
            pluck(music, t, midi_hz(ch[0] - 12), 0.7, amp=0.19, bright=0.3)
            kick(music, t, amp=0.16)
        if idx % 8 == 4:
            snare(music, t, amp=0.07, rng=rng)
        pluck(music, t, midi_hz(ch[idx % 4] + 12), 0.45, amp=0.13, bright=0.6)
        t += 0.24
        idx += 1
    warm_pad(music, 64.6, [midi_hz(60), midi_hz(64), midi_hz(67)], 9.8, amp=0.07)

    # ---- ACT 6 (74.50 - 81.92s): Reflective Documentary Resolution (C major -> G -> C) ----
    warm_pad(music, 74.5, [midi_hz(48), midi_hz(55), midi_hz(60), midi_hz(64)], 7.3, amp=0.09)
    for dt, m in [(74.8, 60), (75.5, 64), (76.2, 67), (77.0, 64), (78.0, 62), (79.0, 60), (80.0, 55), (80.8, 60)]:
        pluck(music, dt, midi_hz(m), 1.4, amp=0.15, bright=0.35)

    # ---- SYNCED CINEMATIC SFX (Sparse, crisp, meaningful!) ----
    fire_crackle(sfx, 0.1, 5.2, amp=0.08, rng=rng)        # Opening burning flag
    whoosh(sfx, 10.45, 0.26, amp=0.14, rng=rng)           # Cut to Oklahoma 1954
    whoosh(sfx, 21.95, 0.22, amp=0.12, rng=rng)           # Split two cabins
    whistle_sfx(sfx, 34.95, 0.36, amp=0.15)               # Sherif starts tournament!
    kick(sfx, 43.10, amp=0.26)                            # "Bastó eso." impact!
    whoosh(sfx, 46.10, 0.22, amp=0.14, rng=rng)           # Night raids transition
    fire_crackle(sfx, 48.55, 2.3, amp=0.09, rng=rng)      # Eagles burn Rattlers flag
    whoosh(sfx, 53.60, 0.22, amp=0.13, rng=rng)           # Food fight chaos
    clank_sfx(sfx, 58.25, amp=0.24)                       # Water valve shut off!
    kick(sfx, 60.65, amp=0.22)                            # Truck stuck in mud!
    whoosh(sfx, 64.48, 0.26, amp=0.15, rng=rng)           # Pulling rope together!
    splash_sfx(sfx, 69.35, 0.55, amp=0.15, rng=rng)       # Water restored!
    whoosh(sfx, 74.85, 0.26, amp=0.12, rng=rng)           # Psychology conclusion

    # ---- PROFESSIONAL LEVEL MATCHING (Voice leads clearly, -7 dB music, -8 dB SFX, ducking!) ----
    v_rms = float(np.sqrt(np.mean(voice ** 2)) + 1e-9)
    m_rms = float(np.sqrt(np.mean(music ** 2)) + 1e-9)
    s_rms = float(np.sqrt(np.mean(sfx[np.abs(sfx) > 0.002] ** 2)) + 1e-9)

    # Gentle sidechain ducking when voice is active
    env_v = np.abs(voice)
    win = int(0.18 * SR)
    smooth_v = np.convolve(env_v, np.ones(win, dtype=np.float32) / win, mode="same")
    duck = np.clip(1.0 - (smooth_v / (v_rms * 2.5)) * 0.38, 0.58, 1.0)

    music_scaled = music * (v_rms / m_rms) * (10 ** (-8.5 / 20.0)) * duck
    sfx_scaled = sfx * (v_rms / s_rms) * (10 ** (-9.0 / 20.0))

    mix = voice + music_scaled + sfx_scaled
    # Soft safety limiter + normalize target RMS
    peak = np.max(np.abs(mix))
    if peak > 0.94:
        mix = mix * (0.94 / peak)

    write_wav_mono(OUT_WAV, mix, SR)
    # Loudness-normalize to -14.5 LUFS & encode 192k MP3 for Remotion
    subprocess.run([
        "ffmpeg", "-y", "-v", "error",
        "-i", OUT_WAV,
        "-af", "loudnorm=I=-14.5:TP=-1.5:LRA=9",
        "-c:a", "libmp3lame", "-b:a", "192k",
        OUT_MP3
    ], check=True)

    m_db = 20 * np.log10((np.sqrt(np.mean(music_scaled**2)) + 1e-9) / v_rms)
    print(f"MIX_OK | dur={dur_total:.2f}s | VoiceRMS={v_rms:.4f} | MusicVsVoice={m_db:.1f} dB -> {OUT_MP3}")

if __name__ == "__main__":
    main()
