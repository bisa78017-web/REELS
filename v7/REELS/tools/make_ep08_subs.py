"""Ep08 subtitles: approved script (numbers rendered as digits) aligned to Whisper word timings (difflib).
Whisper text only provides timing; the displayed text is always the approved script."""
import json, re, difflib, unicodedata
W = json.load(open('work/ep08/ep08_words_ab.json'))['words']
txt = open('work/ep08/script.txt').read()
for a, b in [('treinta de diciembre de dos mil diecinueve', '30 de diciembre de 2019'), ('treinta y tres años', '33 años'),
             ('veintitrés de enero de dos mil veinte', '23 de enero de 2020'), ('once millones', '11 millones'), ('diez días', '10 días'),
             ('setecientas', '700'), ('once de marzo de dos mil veinte', '11 de marzo de 2020'), ('diciembre de dos mil veinte', 'diciembre de 2020'),
             ('En dos mil veintitrés', 'En 2023'), ('cinco de mayo de dos mil veintitrés', '5 de mayo de 2023'), ('junio de dos mil veinticinco', 'junio de 2025')]:
    assert a in txt, a; txt = txt.replace(a, b)
S = txt.split()
def norm(t):
    t = unicodedata.normalize('NFD', t.lower()); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', t)
sw, ww = [norm(x) for x in S], [norm(w['w']) for w in W]
sm = difflib.SequenceMatcher(a=sw, b=ww, autojunk=False)
T = [None] * len(S)
for a, b, n in sm.get_matching_blocks():
    for k in range(n): T[a + k] = (W[b + k]['a'], W[b + k]['b'])
END = 231.7
i = 0
while i < len(S):
    if T[i] is None:
        j = i
        while j < len(S) and T[j] is None: j += 1
        t0 = T[i - 1][1] if i > 0 else 0.0; t1 = T[j][0] if j < len(S) else END
        for k in range(i, j): a = t0 + (t1 - t0) * (k - i) / (j - i); T[k] = (a, a + (t1 - t0) / (j - i))
        i = j
    i += 1
KEYS = ['Li Wenliang', 'Wuhan', 'rumores', 'muerto', 'neumonía desconocida', 'animales vivos', 'nuevo coronavirus', 'antes de presentar síntomas', 'cruzar fronteras',
        'confinamiento', '11 millones', 'mil camas', '10 días', 'Diamond Princess', '700', 'Bérgamo', 'pandemia', 'vacíos', 'Las escuelas cerraron', 'pantalla', 'abrazos',
        'agotadoras', 'Katalin Karikó', 'ARN mensajero', 'Drew Weissman', 'sistema inmunitario', 'vacunación', 'Premio Nobel', 'Delta', 'Ómicron', 'emergencia sanitaria',
        'perdido la vida', '¿Cómo comenzó todo?', 'origen animal', 'incidente de laboratorio', 'certeza absoluta', 'conectados', 'trabajamos juntos', 'aprendimos']
D = [(w, k) for k, w in enumerate(S)]
clauses, cur = [], []
for w, k in D:
    if cur and T[k][0] - T[cur[-1][1]][1] > 0.6: clauses.append(cur); cur = []
    cur.append((w, k))
    if w[-1] in '.,?!:;': clauses.append(cur); cur = []
if cur: clauses.append(cur)
merged = []
for c in clauses:
    if merged and (len(c) <= 2 or len(merged[-1]) <= 2) and len(merged[-1]) + len(c) <= 7 and merged[-1][-1][0][-1] not in '.?!': merged[-1] = merged[-1] + c
    else: merged.append(c)
chunks = []
for c in merged:
    n = len(c); parts = max(1, -(-n // 7)); size = -(-n // parts)
    for i in range(0, n, size):
        g = c[i:i + size]; text = ' '.join(x[0] for x in g)
        hl = next((kk for kk in KEYS if kk.lower() in text.lower()), None)
        chunks.append({'text': text, 'a': T[g[0][1]][0], 'b': T[g[-1][1]][1], 'hl': hl})
FPS, TOT = 30, 6953
out = ["import { SubChunk } from '../../components/Subtitles';", '', 'export const EP08_FPS = 30;', f'export const EP08_TOTAL_FRAMES = {TOT}; // 231.76 s', '', 'export const EP08_SUBTITLES: SubChunk[] = [']
for i, c in enumerate(chunks):
    s = round(c['a'] * FPS); nxt = round(chunks[i + 1]['a'] * FPS) - 1 if i + 1 < len(chunks) else TOT - 1
    e = min(nxt, round((c['b'] + 0.45) * FPS))
    hl = f", highlight: {json.dumps(c['hl'], ensure_ascii=False)}" if c['hl'] else ''
    out.append(f"  {{ startFrame: {s}, endFrame: {e}, text: {json.dumps(c['text'], ensure_ascii=False)}{hl} }},")
out.append('];')
open('src/videos/ep08_virus/words.ts', 'w').write('\n'.join(out) + '\n')
print(len(chunks), 'chunks; matched', sum(n for _, _, n in sm.get_matching_blocks()), '/', len(S))
for c in chunks: print(f"{c['a']:7.2f} {c['text']}")
