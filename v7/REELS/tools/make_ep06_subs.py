"""Ep06 subtitles from Whisper word timestamps (contextual fixes only, no blind global regex)."""
import json, sys
W = json.load(open('work/ep06/ep06_words.json'))['words']
FIX = {  # (word, approx start) -> corrected text
    ('asaltanques,', 4.02): 'asaltantes,', ('hora', 7.18): 'horas', ('testimonia', 49.5): 'testimonio',
    ('Ditulio,', 98.6): 'Di Tullio,', ('Ditulio', 98.6): 'Di Tullio', ('a', 84.3): '',
}
for w in W:
    for (t, a), v in FIX.items():
        if w['w'] == t and abs(w['a'] - a) < 1.2: w['w'] = v
W = [w for w in W if w['w']]
KEYS = ['rehenes', 'asaltantes', 'rodeada', 'incómoda', 'cercados', '2006', 'García Regueira', 'debajo de una mesa', 'juicio',
        'separar a las mujeres', 'su marido', '23 personas', 'operativo', 'al lado', 'cerco', '100 cajas', 'joyas', 'desagüe',
        'bajo tierra', 'quiénes', 'Di Tullio', 'participado', 'fotografiaron', 'medallas y cadenas', 'evidencia', 'acusados',
        'condenados', 'nadie vio', 'contar', 'robo del siglo', 'sencillo', 'cuánto tiempo']
chunks = []
def mk(ws):
    text = ' '.join(w['w'] for w in ws)
    hl = next((k for k in KEYS if k.lower() in text.lower()), None)
    return {'text': text, 'a': ws[0]['a'], 'b': ws[-1]['b'], 'hl': hl, 'n': len(ws), 'ws': ws}
# 1) clauses at punctuation / pauses
clauses, cur = [], []
for w in W:
    if cur and w['a'] - cur[-1]['b'] > 0.55: clauses.append(cur); cur = []
    cur.append(w)
    if w['w'][-1] in '.,?!:;': clauses.append(cur); cur = []
if cur: clauses.append(cur)
# 2) merge tiny clauses into the previous one when it stays readable (<= 7 words)
merged = []
for c in clauses:
    if merged and (len(c) <= 2 or len(merged[-1]) <= 2) and len(merged[-1]) + len(c) <= 7 and merged[-1][-1]['w'][-1] not in '.?!':
        merged[-1] = merged[-1] + c
    else:
        merged.append(c)
# 3) balanced split of long clauses (max 7 words, never leave a 1-2 word orphan)
for c in merged:
    n = len(c); parts = max(1, -(-n // 7))
    size = -(-n // parts)
    for i in range(0, n, size): chunks.append(mk(c[i:i + size]))
FPS = 30
out = ["import { SubChunk } from '../../components/Subtitles';", '', 'export const EP06_FPS = 30;',
       'export const EP06_TOTAL_FRAMES = 4827; // 160.90s @ 30fps (voiceover untrimmed)', '', 'export const EP06_SUBTITLES: SubChunk[] = [']
for i, c in enumerate(chunks):
    s = round(c['a'] * FPS); nxt = round(chunks[i + 1]['a'] * FPS) - 1 if i + 1 < len(chunks) else 4826
    e = min(nxt, round((c['b'] + 0.45) * FPS))
    hl = f", highlight: {json.dumps(c['hl'], ensure_ascii=False)}" if c['hl'] else ''
    out.append(f"  {{ startFrame: {s}, endFrame: {e}, text: {json.dumps(c['text'], ensure_ascii=False)}{hl} }},")
out.append('];')
# word list for lip-sync / beat anchoring
out.append('')
out.append('export const EP06_WORDS: [string, number, number][] = [')
out += [f"  [{json.dumps(w['w'], ensure_ascii=False)}, {round(w['a'] * FPS)}, {round(w['b'] * FPS)}]," for w in W]
out.append('];')
open('src/videos/ep06_banco_rio/words.ts', 'w').write('\n'.join(out) + '\n')
print(len(chunks), 'chunks'); [print(f"{c['a']:6.2f} {c['text']}  [{c['hl']}]") for c in chunks]
