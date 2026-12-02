"""Ep13 subtitles: approved script (numbers rendered as digits) aligned to Whisper word timings (difflib).
Whisper text only provides timing; the displayed text is always the approved script."""
import json, re, difflib, unicodedata
W = json.load(open('work/ep13/ep13_words_ab.json'))['words']
txt = open('work/ep13/script.txt').read()
S = txt.split()
def norm(t):
    t = unicodedata.normalize('NFD', t.lower()); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', t)
sw, ww = [norm(x) for x in S], [norm(w['w']) for w in W]
sm = difflib.SequenceMatcher(a=sw, b=ww, autojunk=False)
T = [None] * len(S)
for a, b, n in sm.get_matching_blocks():
    for k in range(n): T[a + k] = (W[b + k]['a'], W[b + k]['b'])
END = 100.1
i = 0
while i < len(S):
    if T[i] is None:
        j = i
        while j < len(S) and T[j] is None: j += 1
        t0 = T[i - 1][1] if i > 0 else 0.0; t1 = T[j][0] if j < len(S) else END
        for k in range(i, j): a = t0 + (t1 - t0) * (k - i) / (j - i); T[k] = (a, a + (t1 - t0) / (j - i))
        i = j
    i += 1
KEYS = ['muchísimo', 'no escribirle', 'lo borras', 'te busque', 'tenerla cerca', 'te alejes', 'apego evitativo', 'consuelo', 'dejar de llorar', 'indiferencia', 'arriesgado', 'ese niño creció', 'todo solo', 'demasiado personal', 'no le importa', 'mensajes antiguos', 'decidió alejar', 'quererlas', 'vulnerable', 'soledad', 'protegerte', 'expresando lo que sientes', 'aceptando ayuda', 'poco a poco', 'independiente', 'cuánto te importaba', 'que se quedara', 'que se fuera']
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
GLUE = {'desorganizado','ajenas','demas','estado','tu','semanas','pide','por','extranas'}
WEAK = {'y','o','el','la','los','las','de','del','un','una','que','no','se','en','a','con','por','para','su','sus','tu','tus','puede','esta','es','mas','cada','lo','al'}
chunks = []
for c in merged:
    n = len(c); parts = max(1, -(-n // 8)); size = -(-n // parts)
    cuts, i = [], 0
    while n - i > 8:
        k = i + size   # move the boundary so a chunk never ends on a weak word (article, conjunction, preposition, aux)
        for d in (0, -1, 1, -2, 2):
            kk = i + size + d
            if i + 2 <= kk <= n - 2 and norm(c[kk - 1][0]) not in WEAK and norm(c[kk][0]) not in GLUE: k = kk; break
        cuts.append((i, k)); i = k
    cuts.append((i, n))
    for i, j in cuts:
        g = c[i:j]; text = ' '.join(x[0] for x in g)
        hl = next((kk for kk in KEYS if kk.lower() in text.lower()), None)
        chunks.append({'text': text, 'a': T[g[0][1]][0], 'b': T[g[-1][1]][1], 'hl': hl})
FPS, TOT = 30, 3006
out = ["import { SubChunk } from '../../components/Subtitles';", '', 'export const EP13_FPS = 30;', f'export const EP13_TOTAL_FRAMES = {TOT}; // 100.18 s', '', 'export const EP13_SUBTITLES: SubChunk[] = [']
for i, c in enumerate(chunks):
    s = round(c['a'] * FPS); nxt = round(chunks[i + 1]['a'] * FPS) - 1 if i + 1 < len(chunks) else TOT - 1
    e = min(nxt, round((c['b'] + 0.45) * FPS))
    hl = f", highlight: {json.dumps(c['hl'], ensure_ascii=False)}" if c['hl'] else ''
    out.append(f"  {{ startFrame: {s}, endFrame: {e}, text: {json.dumps(c['text'], ensure_ascii=False)}{hl} }},")
out.append('];')
open('src/videos/ep13_apego/words.ts', 'w').write('\n'.join(out) + '\n')
print(len(chunks), 'chunks; matched', sum(n for _, _, n in sm.get_matching_blocks()), '/', len(S))
for c in chunks: print(f"{c['a']:7.2f} {c['text']}")
