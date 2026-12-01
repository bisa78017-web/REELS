"""Ep07 subtitles: the APPROVED SCRIPT text aligned to Whisper word timings (difflib), numbers shown as digits.
Whisper text is only used for timing, never displayed (it mis-hears names and drops words)."""
import json, re, difflib, unicodedata
W = json.load(open('work/ep07/ep07_words.json'))['words']
S = open('work/ep07/script.txt').read().split()
NUM = {'nueve': '9', 'trece': '13', 'doce': '12', 'cuatro': '4', 'cinco': '5', 'tres': '3', 'dos': '2', 'ocho': '8', 'diez': '10', 'diecisiete': '17', 'veinticinco': '25', 'veintitrés': '23'}
def norm(t):
    t = unicodedata.normalize('NFD', t.lower()); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', t)
sw = [norm(NUM.get(norm(x), x)) if norm(x) in [norm(k) for k in NUM] else norm(x) for x in S]
ww = [norm(w['w']) for w in W]
sm = difflib.SequenceMatcher(a=sw, b=ww, autojunk=False)
T = [None] * len(S)
for a, b, n in sm.get_matching_blocks():
    for k in range(n): T[a + k] = (W[b + k]['a'], W[b + k]['b'])
# manual anchors from measured silences where Whisper dropped / merged words
def idx(word, after=0):
    return next(k for k in range(after, len(S)) if S[k] == word)
iE = idx('Entretanto,'); T[iE] = (79.64, 80.16)
iQ = idx('que', iE); iU = idx('utilizó', iE); iA = idx('a', iU)
T[iQ] = (81.28, 81.5)
for k in range(iQ + 1, iA): T[k] = None
T[iU] = (83.63, 83.95)
# interpolate gaps between anchors
i = 0
while i < len(S):
    if T[i] is None:
        j = i
        while j < len(S) and T[j] is None: j += 1
        t0 = T[i - 1][1] if i > 0 else 0.0; t1 = T[j][0] if j < len(S) else 234.0
        for k in range(i, j): a = t0 + (t1 - t0) * (k - i) / (j - i); T[k] = (a, a + (t1 - t0) / (j - i))
        i = j
    i += 1
# display text: digits for counts/dates; "dos mil dieciocho" -> 2018
disp = list(S)
txt = ' '.join(disp)
for a, b in [('veintitrés de junio de dos mil dieciocho', '23 de junio de 2018'), ('dos de julio', '2 de julio'), ('ocho de julio', '8 de julio'), ('diez de julio', '10 de julio')]:
    pass
D = []
k = 0
while k < len(S):
    w = S[k]
    if w == 'veintitrés' and S[k + 1:k + 7] == ['de', 'junio', 'de', 'dos', 'mil', 'dieciocho,']:
        D += [('23', k), ('de', k + 1), ('junio', k + 2), ('de', k + 3), ('2018,', k + 6)]; k += 7; continue
    base = re.sub(r'[,.?¿!]', '', w)
    if base in NUM and (k + 1 < len(S)) and S[k + 1].rstrip(',.') in ('días', 'personas', 'integrantes', 'años.', 'años', 'niños', 'niños?', 'de', 'y', 'habían', 'estaban', 'días'):
        D.append((w.replace(base, NUM[base]), k))
    elif base.lower() in ('trece', 'doce') and k + 1 < len(S):
        D.append((w.replace(base, NUM.get(base.lower(), base)) if base[0].islower() else w, k))
    else:
        D.append((w, k))
    k += 1
KEYS = ['nueve días', 'trece', '13', 'Tailandia', 'Jabalíes Salvajes', 'Tham Luang', 'llover', 'agua y oscuridad', 'bicicletas', 'miles de personas', 'agua turbia', 'vivo', 'meditación',
        'luz del sol', 'Rick Stanton', 'John Volanthen', 'sobrevivido', 'nadar', 'oxígeno', 'Saman Kunan', 'Richard Harris', 'arriesgada', 'garantías', 'cartas', 'evacuación', 'cuatro niños', 'otros cuatro',
        'cinco personas', 'a salvo', '17 días', 'cooperación humana', 'ciudadanía', 'entregó su vida', 'mismo objetivo', 'dejar de buscarnos']
clauses, cur = [], []
for item in D:
    w, k = item
    if cur and T[k][0] - T[cur[-1][1]][1] > 0.6: clauses.append(cur); cur = []
    cur.append(item)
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
FPS = 30
out = ["import { SubChunk } from '../../components/Subtitles';", '', 'export const EP07_FPS = 30;', 'export const EP07_TOTAL_FRAMES = 7021; // 234.01 s', '', 'export const EP07_SUBTITLES: SubChunk[] = [']
for i, c in enumerate(chunks):
    s = round(c['a'] * FPS); nxt = round(chunks[i + 1]['a'] * FPS) - 1 if i + 1 < len(chunks) else 7020
    e = min(nxt, round((c['b'] + 0.45) * FPS))
    hl = f", highlight: {json.dumps(c['hl'], ensure_ascii=False)}" if c['hl'] else ''
    out.append(f"  {{ startFrame: {s}, endFrame: {e}, text: {json.dumps(c['text'], ensure_ascii=False)}{hl} }},")
out.append('];')
open('src/videos/ep07_tham_luang/words.ts', 'w').write('\n'.join(out) + '\n')
unmatched = sum(1 for x in sm.get_matching_blocks() for _ in range(0))
print(len(chunks), 'chunks; matched words', sum(n for _, _, n in sm.get_matching_blocks()), '/', len(S))
for c in chunks: print(f"{c['a']:7.2f} {c['text']}")
