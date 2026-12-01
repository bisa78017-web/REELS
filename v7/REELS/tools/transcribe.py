"""faster-whisper medium (CPU int8) word timestamps → work/<ep>/<ep>_words.json + transcript.txt
Usage: HF_HUB_DISABLE_XET=1 python3 -I tools/transcribe.py public/audio/ep08_virus.wav work/ep08 ep08"""
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
src, out, ep = sys.argv[1:4]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
audio = np.frombuffer(raw, np.float32)
m = WhisperModel('medium', device='cpu', compute_type='int8')
segs, _ = m.transcribe(audio, language='es', word_timestamps=True, beam_size=5, vad_filter=False)
words, text = [], []
for s in segs:
    text.append(s.text.strip())
    for w in s.words: words.append({'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)})
json.dump(words, open(f'{out}/{ep}_words.json', 'w'), ensure_ascii=False)
open(f'{out}/transcript.txt', 'w').write('\n'.join(text))
print('WORDS', len(words))
