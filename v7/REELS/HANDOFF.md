# HANDOFF — SHADO CLIPS

## ✅ Ep16 · Nasseri, 18 años viviendo en el aeropuerto de París (histórico, producción rápida) — FINAL (out/Ep16Nasseri.mp4: 1080×1920, 30 fps, 2629 fr, 87,6 s, H.264 + AAC, -14,8 LUFS, 0 errores; único negro = fundido intencionado a «2022»)
- Composición `Ep16Nasseri` (17 planos, 2629 fr, 87,63 s): `src/videos/ep16_nasseri/Ep16Nasseri.tsx` (todo en un archivo; QA `Ep16QA`).
- Audio `public/audio/ep16_nasseri.wav`: limpio (sin etiquetas TTS; Whisper escribe «Naseri», subtítulos «Nasseri»). Subtítulos `tools/make_ep16_subs.py` (222/222). Mezcla `python3 -I tools/mix_ep16_audio.py` → `ep16_nasseri_mix.mp3`.
- Datos verificados (Al Jazeera, NBC, VOA, Wikipedia): Terminal 1 de CDG 1988–2006; papeles ofrecidos en 1999 y rechazados; hospitalizado en 2006; «La terminal» (2004, Spielberg); volvió en sept. 2022 y murió en el aeropuerto el 12-11-2022.
- Reutilizable: set horneado CDG T1 (atrio circular + tubos de escaleras), `Corner` (banco rojo, carrito, cajas que crecen con los años), `Board` (panel de salidas vivo), `Travellers` (flujo de viajeros con maleta, con estela de time-lapse; detrás del protagonista para no taparlo), 4 edades del protagonista (`AGE`). Reutiliza AIRPORT (EP08) para 2022 y BATH12 (EP12).
- Render: `bash tools/render_segments.sh Ep16Nasseri 2629 public/audio/ep16_nasseri_mix.mp3 1200 4`.

## ✅ Ep15 · Alvarenga, 438 días a la deriva en el Pacífico (histórico, producción rápida) — FINAL (out/Ep15Alvarenga.mp4: 1080×1920, 30 fps, 2576 fr, 85,9 s, H.264 + AAC, verificado)
- Composición `Ep15Alvarenga` (17 planos, 2576 fr, 85,86 s): `src/videos/ep15_alvarenga/Ep15Alvarenga.tsx` (todo en un archivo; QA `Ep15QA`).
- Audio `public/audio/ep15_alvarenga.wav`: limpio (sin etiquetas TTS). Subtítulos `tools/make_ep15_subs.py` (198/198). Mezcla `python3 -I tools/mix_ep15_audio.py` → `ep15_alvarenga_mix.mp3`.
- Datos verificados (Wikipedia; J. Franklin, «438 Days», 2015): salida de Costa Azul (Chiapas) el 17-11-2012 con Ezequiel Córdoba; llegada al islote Tile del atolón de Ebon (Islas Marshall) el 30-1-2014; lo encontró una pareja local; la distancia varía según la fuente (> 10.000 km).
- Reutilizable: océano EN VIVO (`Ocean` con 6 estados de cielo + filas de olas animadas, `Rain`, `Lightning`), `Panga` (los personajes van DENTRO: pies a y=+40 bajo la borda), `Tally`, dos playas horneadas (Chiapas, Ebon).
- Render: `bash tools/render_segments.sh Ep15Alvarenga 2576 public/audio/ep15_alvarenga_mix.mp3 1200 4`.

## ✅ Ep14 · Yamaguchi, el hombre que sobrevivió a Hiroshima y Nagasaki (histórico, producción rápida) — FINAL (out/Ep14Yamaguchi.mp4: 1080×1920, 30 fps, 2302 fr, 76,7 s, H.264 + AAC, verificado)
- Composición `Ep14Yamaguchi` (19 planos, 2302 fr, 76,73 s): `src/videos/ep14_yamaguchi/Ep14Yamaguchi.tsx` (todo en un archivo; QA `Ep14QA`).
- Audio `public/audio/ep14_yamaguchi.wav`: limpio (sin etiquetas TTS; transcripción idéntica al texto). Subtítulos `tools/make_ep14_subs.py` (196/196). Mezcla `python3 -I tools/mix_ep14_audio.py` → `ep14_yamaguchi_mix.mp3`.
- Datos verificados (Wikipedia, NPR, Hiroshima Peace Media): reconocido doble hibakusha en marzo de 2009; murió el 4-1-2010 a los 93 años; esposa e hijo sobrevivieron a Nagasaki.
- Sets V14 (`src/v14/SetsV14.tsx`): calle de Hiroshima (intacta/arrasada), oficina Mitsubishi Nagasaki, bahía de Nagasaki, campo con tren, Cúpula de la Bomba (atardecer/noche) + `MushroomCloud` (silueta lejana), `Train`, `Lantern`; reparto 1945/2009. Sin violencia gráfica (destello blanco, nube lejana, polvo, vendas).
- Render: `bash tools/render_segments.sh Ep14Yamaguchi 2302 public/audio/ep14_yamaguchi_mix.mp3 1200 4`.

## ✅ Ep13 · ¿Por qué te alejas de las personas que más quieres? (V13, guion original, actuación a dos) — FINAL ENTREGADO (out/Ep13Apego.mp4: 1080×1920, 30 fps, 3006 fr exactos, 100,2 s, H.264 + AAC 48 kHz, -14,8 LUFS, 0 errores, 0 negros, 0 silencios; render ≈ 13 min, 3 segmentos)
- Composición `Ep13Apego` (26 planos, 3006 fr, 100,18 s): `src/videos/ep13_apego/Ep13Apego.tsx` (tabla `EP13_SHOTS`, QA `Ep13QA`), escenas `Scenes13A.tsx` (E01–E14: el mensaje borrado, la azotea, apego evitativo, el niño a un brazo de distancia, la madre ocupada, las lágrimas que se seca solo, las cajas, el café, la despedida en la puerta) y `Scenes13B.tsx` (E15–E26: la noche, la capucha, el amanecer, el mensaje enviado, la ayuda aceptada, la foto, la calle, la última tarde), kit `Kit13.tsx` (EL_HOOD, ChatHistory, ChatSend, Boxes, PastGrade, DawnWindow).
- Audio: `public/audio/ep13_apego_fix.wav` («soledad» injertado en 71,5 s) → `python3 -I tools/mix_ep13_audio.py` → `public/audio/ep13_apego_mix.mp3`.
- Rig: `Look7.hoodUp` (capucha de sudadera levantada: concha trasera + borde que enmarca la cara). V13: SetsV13, CastV13 (LUCIA), DuetV13. Skill §15–§16.
- Herramienta: `tools/render_segments.sh` ya no usa `-shortest` (audio `apad` + `-t` exacto) → no se pierde el último fotograma.
- Render: `bash tools/render_segments.sh Ep13Apego 3006 public/audio/ep13_apego_mix.mp3 1200 4`. Benchmark plano a dos ≈ 0,27 s/fr con bundling.
- QA: `work/ep13/qa_sheet.jpg` (26 planos). Validación aprobada: `out/Ep13_validacion_4frames.jpg`.

## ✅ Ep12 · ¿Por qué cada vez tienes menos ganas de salir de casa? (V12, PSICOLOGÍA EMOCIONAL) — FINAL ENTREGADO (out/Ep12Casa.mp4: 1080×1920, 30 fps, 137,23 s, H.264 + AAC 48 kHz, -14,8 LUFS, 0 errores, 0 negros, 0 silencios; render ≈ 20 min, 4 segmentos; la concatenación dejó 4116 de 4117 fotogramas: se pierde el último, en el fundido final)
- Composición `Ep12Casa` (30 planos, 4117 fr, 137,23 s): `src/videos/ep12_casa/Ep12Casa.tsx` (tabla `EP12_SHOTS`, QA `Ep12QA`), escenas `Scenes12A.tsx` (D01–D17: gancho, la habitación que se cierra, espejo, rumiación, cinco minutos más, el mensaje, cenital, el día que desaparece, culpa, 3 a. m.) y `Scenes12B.tsx` (D18–D30: el círculo, el giro, activación conductual, cortinas, ducha, respuesta, chaqueta, agua, llamada, la puerta), kit `Kit12.tsx` (DeskChair, BlanketCape, ChatScreen, ListPaper, TopHand, TopLight).
- Audio: `public/audio/ep12_casa_clean.wav` (cuatro grupos de etiquetas TTS silenciados en su sitio: 54,45–56,15 / 74,65–76,35 / 88,85–91,0 / 107,15–109,85 s; original intacto en `ep12_casa.wav`) → `python3 -I tools/mix_ep12_audio.py` → `public/audio/ep12_casa_mix.mp3`.
- V12: `src/v12/RoomV12.tsx` (ROOM12, BATH12 visto desde el espejo, BEDTOP cenital; `Daylight`, `DayGrade`, `RoomClock`, `Lamps`, `Mess`, `DoorOpen`, `RGlow`, `SinkFG`, `MirrorFog`), `src/v12/BedV12.tsx` (`LyingPerson`, `Blanket`, `PhoneHand` con contenido de pantalla). Skill §13–§14.
- Render: `bash tools/render_segments.sh Ep12Casa 4117 public/audio/ep12_casa_mix.mp3 1200 4` (checkpoints en `out/seg_Ep12Casa/`). Benchmark: plano más pesado ≈ 0,2 s/fr con bundling.
- QA: `work/ep12/qa_sheet.jpg` (30 planos). Validación aprobada: `out/Ep12_validacion_4frames.jpg`.

## ✅ Ep11 · Cuando tu infancia te enseñó a vivir en alerta (V12, PSICOLOGÍA EMOCIONAL) — FINAL ENTREGADO (out/Ep11Alerta.mp4: 1080×1920, 30 fps, 2921 fr, 97,37 s, H.264 + AAC 48 kHz, -14,8 LUFS, 0 errores, 0 negros, 0 silencios; render ≈ 12 min, 3 segmentos)
- Composición `Ep11Alerta` (29 planos, 2921 fr, 97,34 s): `src/videos/ep11_alerta/Ep11Alerta.tsx` (tabla `EP11_SHOTS`, QA `Ep11QA`), escenas `Scenes11A.tsx` (C01–C16: gancho, infancia, pasos) y `Scenes11B.tsx` (C17–C29: vida adulta, giro, cierre), kit `Kit11.tsx` (Armchair, KidQuilt, LightStripe, Ripple, Wash, Phone11, Laptop, Notebook, Plate, MARCO, INES).
- Audio: `public/audio/ep11_alerta_clean.wav` (tres etiquetas TTS silenciadas en su sitio: 50,76–51,95 / 65,44–66,40 / 77,80–79,20 s; original intacto en `ep11_alerta.wav`) → `python3 -I tools/mix_ep11_audio.py` → `public/audio/ep11_alerta_mix.mp3`.
- Subtítulos: `tools/make_ep11_subs.py` → `words.ts`. Validación aprobada: `Ep11ValV12` → `out/Ep11_validacion_4frames.jpg`.
- V12: `src/v12/SetsV12.tsx` (HOME_DAY, HOME_DUSK, KID_ROOM, OFFICE, HOME_GOLD, THERAPY), `src/v12/CastV12.tsx`, rig `Look7.child`, `ActingV11` + `sway`/`addP`/`seatY`, `Ghost warm`. Skill: `.claude/skills/shado-psicologia-emocional/SKILL.md` §11–§12.
- Render: `bash tools/render_segments.sh Ep11Alerta 2921 public/audio/ep11_alerta_mix.mp3 1200 4` (checkpoints en `out/seg_Ep11Alerta/`; relanzar reanuda).
- QA: `work/ep11/qa_sheet.jpg` (29 planos).

## ✅ Ep10 · ¿Por qué te quedas callado cuando algo te duele? (V11, PSICOLOGÍA EMOCIONAL) — FINAL ENTREGADO (out/Ep10Psico.mp4: 1080×1920, 30 fps, 2770 fr, 92,33 s, H.264 + AAC 48 kHz, -14,8 LUFS, 0 errores, 0 negros, 0 silencios; render ≈ 10 min, 3 segmentos)
- Composición `Ep10Psico` (21 planos, 2770 fr, 92,33 s): `src/videos/ep10_psico/Ep10Psico.tsx` (tabla `EP10_SHOTS`, QA `Ep10QA`, preview `Ep10Preview15`), escenas `Scenes10.tsx` (B01–B21).
- Audio: `public/audio/ep10_psico_clean.wav` (tres etiquetas TTS silenciadas en su sitio: 49,22–50,30 / 66,10–67,30 / 80,47–81,74 s; original intacto en `ep10_psico.wav`) → mezcla `python3 -I tools/mix_ep10_audio.py` → `public/audio/ep10_psico_mix.mp3` (-14,5 LUFS).
- Lip-sync: `src/videos/ep10_psico/voiceEnv.ts` (`tools/voice_env.py`). Subtítulos: `tools/make_ep10_subs.py` → `words.ts`.
- V11: `src/v11/` (SetsV11: cocina tarde/dorada, habitación, café, salón, calle noche; CastV11; ActingV11). Skill: `.claude/skills/shado-psicologia-emocional/SKILL.md` §10.
- Render: `bash tools/render_segments.sh Ep10Psico 2770 public/audio/ep10_psico_mix.mp3 1200 4` (checkpoints en `out/seg_Ep10Psico/`).
- QA: `work/ep10/qa_sheet.jpg` (21 planos), `out/Ep10Preview15.mp4` (prueba interna de lip-sync y benchmark).

## ✅ Ep09 · Bukele y la crisis de Haití (V10.1) — FINAL ENTREGADO (out/Ep09Bukele.mp4: 1080×1920, 30 fps, 6429 fr, 214.3 s, H.264 + AAC, -14.8 LUFS, 0 errores, 0 negros, 0 silencios; render 17 min)
- Composición `Ep09Bukele` (47 planos, 6429 fr): `src/videos/ep09_bukele/Ep09Bukele.tsx`, escenas `Scenes09A/B/C.tsx`, kit `Kit09.tsx` (XPost, PhoneCloseUp, MapRoute, RimSil, InfoCard).
- V10: `src/v10/` (CastV10, HaitiV10, SetsV10, SetsV10b, VehiclesV10). Skill §12 y §12.1.
- Audio: `public/audio/ep09_bukele_clean.wav` (etiqueta "Intrigued" silenciada, autorizado) → mezcla `tools/mix_ep09_audio.py` → `public/audio/ep09_bukele_mix.mp3`.
- Subtítulos: `tools/make_ep09_subs.py` (629/636 palabras, nombres corregidos).
- Entregables previos: `out/Ep09_hoja_contacto.jpg`, `out/Ep09_preview_inicio_20s.mp4`, `out/Ep09_preview_complejas_15s.mp4`.
- Render final (tras la aprobación): `bash tools/render_segments.sh Ep09Bukele 6429 public/audio/ep09_bukele_mix.mp3 1200 4`.

## ✅ Ep08 · El virus que detuvo al mundo (V9.1) — FINAL ENTREGADO (out/Ep08Virus.mp4: 1080×1920, 30 fps, 6953 fr, 231.77 s, H.264 + AAC, -14.9 LUFS, 0 errores, 0 negros, 0 silencios; render 18 min)
- Composición `Ep08Virus` (54 planos, 6953 fr): `src/videos/ep08_virus/Ep08Virus.tsx`, escenas `Scenes08A/B/C.tsx`, kit `Kit08.tsx`.
- Sets: `src/v9/RoomsV9.tsx`, `ExteriorsV9.tsx`, `SetsV9.tsx`, `MicroV9.tsx`, kit `KitV9.tsx` (skill §11.1). Galería QA: `GalleryV9`.
- Subtítulos: `tools/make_ep08_subs.py` (628/633 palabras alineadas). Mezcla: `tools/mix_ep08_audio.py` → `public/audio/ep08_virus_mix.mp3`.
- QA: `Ep08QA` → `out/Ep08_hoja_contacto.jpg`. Preview: `Ep08Preview20` → `out/Ep08_preview_20s.mp4`.
- Render: `bash tools/render_segments.sh Ep08Virus 6953 public/audio/ep08_virus_mix.mp3 1200 4` (reanudable; checkpoints en `out/seg_Ep08Virus/`).

## ✅ Ep07 · Tham Luang — FINAL ENTREGADO (out/Ep07ThamLuang.mp4: 1080×1920, 30 fps, 7021 fr, 234.03 s, H.264 + AAC, -14.8 LUFS, 0 errores, 0 negros, 0 silencios)
- Composición: `Ep07ThamLuang` (`src/videos/ep07_tham_luang/Ep07ThamLuang.tsx`), 51 planos (`EP07_SHOTS`), 7021 fr (234.0 s).
- Escenas: `Scenes07A.tsx` (S01–S21), `Scenes07B.tsx` (S22–S39), `Scenes07C.tsx` (S40–S51); kit `Kit07.tsx`; sets `src/v8/SetsV8.tsx` (skill §10.2).
- Subtítulos: `tools/make_ep07_subs.py` → `words.ts` (guion aprobado alineado a Whisper + anclas manuales 79–86 s).
- Audio: `python3 -I tools/mix_ep07_audio.py` → `public/audio/ep07_tham_luang_mix.mp3` (-14.5 LUFS, narración intacta).
- QA: `Ep07QA` → `out/ep07_qa/` + hoja `out/Ep07_hoja_contacto.jpg`. Preview: `Ep07Preview20` → `out/Ep07Preview20.mp4`.
- Optimización (skill §10.3): rocas horneadas (`tools/bake_rocks.mjs` → `public/bake/*.webp` + `src/v8/bakeManifest.ts`), grano en tile, máscara LightRig acotada → ~4× más rápido.
- Render: `bash tools/render_segments.sh Ep07ThamLuang 7021 public/audio/ep07_tham_luang_mix.mp3 1200 4` (checkpoints en `out/seg_Ep07ThamLuang/`; relanzar el mismo comando reanuda).
- Entregables: `out/Ep07ThamLuang.mp4`, `out/Ep07_hoja_contacto.jpg`. Render total ≈ 86 min (6 segmentos, conc. 4).

## Ep07 · Tham Luang (V8.0) — primera validación (reemplazada por V8.2)
- Audio definitivo: `public/audio/ep07_tham_luang.wav` (234.01 s → 7020 frames). Transcripción: `work/ep07/ep07_words.json` + `work/ep07/transcript.txt` (sin etiquetas TTS leídas; Whisper escribe “Tam Luang” → corregir a “Tham Luang” en subtítulos).
- Motor V8: `src/v8/CaveLightV8.tsx`, `src/v8/CastV8.tsx`, peinados buzz/spiky/helmet en `RigV7.tsx` (skill §10).
- Validación: composiciones `Ep07Validation` (4 frames) y `Ep07Preview` (300 f) en `src/videos/ep07_tham_luang/ValidationV8.tsx`.
- Entregables: `out/ep07_validacion/` (4 PNG + hoja + `Ep07_preview_10s.mp4`).
- Render: ≈1.2 fps (doble pasada de luz) → episodio completo ≈ 100 min.
- SIGUIENTE (tras aprobación): subtítulos (`tools/make_ep07_subs.py` copiando el de ep06 + fix “Tam Luang”), plan de planos ligado a palabras, escenas por actos reutilizando V1–V4, mezcla `tools/mix_ep07_audio.py` (lluvia, goteo, agua, burbujas, score), QA, render.

# HANDOFF — SHADO CLIPS V7 · Ep06 "Banco Río" (art test)

## ✅ Ep06 FINAL ENTREGADO (lotes 1 y 2 aprobados)
- `out/Ep06BancoRio.mp4` (render_cloud.sh): h264 1080×1920 30 fps, 4827 frames, AAC 48 kHz estéreo, 160.96 s, -14.7 LUFS, 0 errores, sin negros (solo fundido final 0.1 s), sin silencios >1.2 s.
- Hoja de contacto: `out/Ep06_hoja_de_contacto_final.jpg`. Versión ligera: `v7/REELS_V7_lite_ep06.zip` (sin node_modules ni renders pesados).
- Pendiente menor conocido: en A30 las siluetas del público en primer plano se leen como círculos oscuros (no se tocó en fase de render).
- SIGUIENTE EPISODIO: partir del ZIP ligero, `npm install`, leer CLAUDE.md §3 y skill §9.

## LOTE 2 (A09, A16, A19, A23, A31) — aprobado
- `ScenesPass3.tsx` (A09v3 contraplano/grúa, A16v3 contrapicado+reflejo, A19v3 túnel flotante, A23v3 aéreo, A31v3 curiosos→rejilla), conectado en `Ep06BancoRio.tsx`.
- Comparativa: `out/pass3/Ep06_lote2_antes_despues.jpg` · Preview: `out/pass3/Ep06_lote2_preview.mp4`.
- Siguiente acción exacta tras aprobación: `npx remotion render Ep06BancoRio out/Ep06BancoRio_v2.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --concurrency=4 --browser-executable=/opt/pw-browsers/chromium_headless_shell` (~40-60 min) + ffprobe + hoja de contacto.

## SEGUNDA PASADA ARTÍSTICA (aprobada)
- Planos rehechos (ScenesPass2.tsx, ya conectados en Ep06BancoRio.tsx): A01v2, A02v2, A15v2, A25v2, A29v2. A04/A19/A21 mejorados vía `Underground`. Árboles variados. Viñeta ×0.6 y Dust ×0.45 globales.
- QA: composición `Ep06QA2`. Comparativa: `out/pass2/Ep06_antes_despues.jpg`. Preview: `out/pass2/Ep06_pass2_preview.mp4` (tramos 0-182, 430-585, 1733-1892, 3146-3330).
- NO se re-renderizó el episodio completo (esperar aprobación). Siguiente: si aprueba, siguiente lote de escenas débiles (candidatas: A09, A16, A19, A23, A31) y luego render completo (~36 min+).

## Objetivo actual
**ESTADO: Ep06 ENTREGADO (MP4 final + hoja de contacto + preview 10 s). Esperando feedback del usuario.**
**Siguiente acción:** aplicar cambios que pida el usuario solo en los planos afectados (re-render parcial con `--frames=a-b` y reemplazo por concat) y, si lo pide, portadas duales 9:16 / 3:4 y DESCRIPCIONES.md.

**Prueba artística APROBADA.** Fase actual: producción completa de Ep06 (160.90 s = 4827 frames, 1080×1920, 30 fps) con el rig V7.
Composición final: `Ep06BancoRio`. Entregables: MP4 final, hoja de contacto, preview de ~10 s.

## Plan de planos (35) — tiempos en segundos (inicio)
A01 0.00 hall: policía entra (siluetas a contraluz), rehenes · A02 3.70 bóveda vacía · A03 6.10 exterior cerco (grúa + push)
A04 11.95 corte transversal: cerco arriba / vacío abajo · A05 19.50 calle mañana + placa fecha · A06 24.10 María+marido caminan (placa nombre)
A07 28.00 escritorio con empleado, "de pronto" 30.84 · A08 31.45 los tres bajo la mesa · A09 35.05 juicio: María declara
A10 39.00 reloj visto desde abajo (tiempo) · A11 42.10 primer plano María escuchando · A12 45.85 detalle manos
A13 49.30 travelling rehenes (23) · A14 55.40 exterior operativo · A15 57.95 POV suelo, rendija de puerta
A16 63.10 cerco al atardecer · A17 65.15 cajas de seguridad abriéndose · A18 72.30 agentes con linternas en bóveda vacía
A19 76.70 desagüe: bote vacío se aleja · A20 79.20 vidriera de TVs · A21 82.20 corte transversal vertical
A22 85.55 oficina investigadores · A23 94.40 travelling lejos del banco · A24 97.55 Alicia declara (cocina)
A25 105.05 mesa de evidencias + flash · A26 113.05 víctima reconoce medalla · A27 117.00 match cut caja → bolsa de evidencia
A28 122.50 juicio: testigos (travelling) · A29 131.05 plano del banco se reconstruye · A30 135.35 tribunal
A31 137.85 calle atardecer → boca de tormenta · A32 141.95 tríptico de rostros · A33 146.40 kiosco "EL ROBO DEL SIGLO"
A34 149.60 callback: entran al banco · A35 155.50 bajo la mesa, push a los ojos, fundido

## Transcripción / subtítulos
- `work/ep06/ep06_words.json` (faster-whisper medium, word timestamps). Generador: `python3 -I tools/make_ep06_subs.py` → `src/videos/ep06_banco_rio/words.ts` (EP06_SUBTITLES + EP06_WORDS).
- Correcciones contextuales: asaltanques→asaltantes, hora→horas, testimonia→testimonio, Ditulio→Di Tullio, "a bajo tierra"→"bajo tierra".
- Red: entorno personal "REELS (Whisper/HF)" con hosts de Hugging Face; usar `HF_HUB_DISABLE_XET=1`.

## Progreso de producción (actualizar en cada avance)
- [x] Transcripción + subtítulos (words.ts)
- [x] Rig V7 ampliado: blink/talk/expr (neutral, startled, moved, listen, resolve), peinados bun/bob/cap, `front` slot
- [x] `src/v7/RigV7Motion.tsx`: blinkAt/breathAt/talkAt, ik2, walkPhase (sin deslizamiento), StandingPerson, HandMitt, reparto (policía, investigador, Alicia, víctima, oficial), crowdLook/crowdPose
- [x] `src/v7/SetsStreetV7.tsx`: calle (mañana/tarde/anochecer, cerco, TVs, kiosco), CrossSection (subsuelo + desagüe)
- [x] `src/v7/SetsInteriorV7.tsx`: bóveda, juicio, oficina (tablero/evidencias/plano), cocina; LightPool/Shaft/Dim
- [x] Escenas A01–A35 (`ScenesAct1/2/3.tsx`, `Cast.tsx`, `ShotKit.tsx`) + composición `Ep06BancoRio` (`Ep06BancoRio.tsx`, tabla EP06_SHOTS con transiciones cut/fade/dip/whip) + QA `Ep06QA` (1 still por plano)
- [x] Mezcla `python3 -I tools/mix_ep06_audio.py` → `public/audio/ep06_robo_mix.mp3` (score sintetizado 5 actos, ambientes por plano, SFX escasos, ducking cumsum, -14.7 LUFS, pico -3.4 dBFS)
- [x] QA stills (Ep06QA) + hoja de contacto `out/Ep06_hoja_de_contacto.jpg` + preview `out/Ep06_preview_10s.mp4` (28–38 s)
- [x] Render final `out/Ep06BancoRio.mp4` VERIFICADO: h264 1080×1920 30 fps, 4827 frames, AAC 48 kHz estéreo, 160.96 s, -14.7 LUFS, pico -3.4 dBFS, 0 errores de decodificación. (Comando para re-render:) Si se cortó: `npx remotion render Ep06BancoRio out/Ep06BancoRio.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --concurrency=4` (+ `--browser-executable=/opt/pw-browsers/chromium_headless_shell` en la nube)
- Mejoras reutilizables documentadas en la skill (sección 9, Motor V7)

## Archivos creados / modificados
- `src/v7/GeometryV7.tsx` (nuevo): tubos orgánicos Catmull-Rom `[x,y,r]` con sombra de forma calculada desde la dirección de luz (`tubeShade`), rim de luz, componente `Tube`, filtros DOF/soft/grano (`DefsV7`, `MatteGrain`).
- `src/v7/RigV7.tsx` (nuevo): rig V7 independiente.
  - `Head7`: cabeza 3/4 authored (mirando a la izquierda, `flip` para la derecha), con capas `back` (pelo trasero + cuello) y `front` (cara + pelo frontal).
  - Sombras diseñadas por superficie según `lit` ('near' = lado oreja iluminado, 'far' = frente iluminada).
  - Ojos con párpados, iris y brillos; cejas cónicas; nariz 3/4; rubor difuminado.
  - Peinados por mechones: `mariaWavy`, `husbandGrey` (+ gafas y bigote), `employeeShort`.
  - `SeatedPerson` (sentado con rodillas arriba): escote recortado, brazos detrás del torso y luz coherente (`light` = vector HACIA la luz).
  - Manos `ClaspedHands` y `RestHand`; zapatos.
  - Looks y vestuario: `MARIA`, `HUSBAND`, `EMPLOYEE` y `OUT_*`.
- `src/v7/BankSetsV7.tsx` (nuevo): decorados sobrios, sin logos ni armas.
  - Bajo el escritorio: `UnderDeskBG`, `UnderDeskFG` y `UnderDeskLight`.
  - Hall con cajas: `HallBG`, `HallCounter`, `HallLight` y `HallFG`.
  - `BlindBeams`: luz de persianas.
- `src/videos/ep06_banco_rio/Ep06TestFramesV7.tsx` (nuevo): composición de prueba. Frame 0 = primer plano 3/4 bajo la mesa; frame 1 = plano abierto con el marido y un empleado, reflejos en el suelo pulido.
- `src/Root.tsx`: registrado `Ep06TestV7` (2 frames).
- `public/audio/ep06_robo.wav`: locución original (160.9 s). Aún NO transcrita ni mezclada.

## Se conservan sin tocar
Ep05 Juliane (`src/videos/ep05_juliane/*`), `Camera2D`, `DepthStageV6` (BG/MG/FG) y `DocumentarySubtitles`. La prueba V7 se monta DENTRO de `DepthStageV6` y `Camera2D`.

## Reglas técnicas aprendidas (V7)
- `mix-blend-mode` dentro de un `<g filter>` queda aislado: poner el blend y el filtro en el MISMO grupo (ver `BlindBeams`).
- Iluminación: oscurecer el ambiente con `multiply` y aplicar la luz cálida localizada con `soft-light`. Evitar capas `screen` grandes, que dan una neblina lechosa.
- Primer término (FG): más oscuro y con DOF (`dof5`/`dof9`). Fondo (BG): `dof5`.

## Renders disponibles
- `out/v7_test/ep06_v7_primer_plano_1080x1920.png`
- `out/v7_test/ep06_v7_plano_abierto_1080x1920.png`
- `out/v7_test/ep06_v7_rostro_crop_900x900.png`

## Errores / pendientes conocidos
- Las manos entrelazadas son simplificadas (sin dedos individuales del lado de la palma).
- Las piernas son tubos sin tobillo marcado.
- El bigote del marido se lee pequeño en el plano abierto.
- No hay vista `profile` ni `back` en `Head7` todavía: implementarlas (con todos los peinados) antes de animar.
- No hay animación: el rig es de poses. Falta añadir parpadeo, respiración, boca al hablar y IK con `solve2BoneIK` de `RigV2` para mover brazos.

## Últimos comandos
```bash
npx tsc --noEmit
CHROME_EXE=/opt/pw-browsers/chromium_headless_shell node scripts/render_stills.mjs Ep06TestV7 out/qa 1 "0,1"
npx remotion still Ep06TestV7 out/v7_test/f0.png --frame=0 --image-format=png --browser-executable=/opt/pw-browsers/chromium_headless_shell
```
(En Windows: omitir `CHROME_EXE` y `--browser-executable`; el script usa el Chrome local.)

## Siguiente acción exacta
1. Si el usuario aprueba: transcribir `public/audio/ep06_robo.wav` con faster-whisper (`word_timestamps=True`), auditar etiquetas TTS y generar `src/videos/ep06_banco_rio/words.ts` + `EP06_SUBTITLES`.
2. Si el usuario pide cambios: editar solo `src/v7/*` o `Ep06TestFramesV7.tsx` y volver a renderizar los 2 frames.
3. Después: planificar las escenas con `buildNarrativeCam` (rostro → objeto → entorno) usando los sets V7 y añadir animación al rig (parpadeo, respiración, IK).
