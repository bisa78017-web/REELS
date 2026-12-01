# CLAUDE.md — SHADO CLIPS 2D & 2.5D REELS STUDIO (V1 → V9)

Este repositorio pertenece al estudio **SHADO CLIPS** de Reels/Shorts/TikTok virales en **2D y 2.5D** (Remotion + SVG + Parallax real en 3 capas), consolidado a lo largo de los episodios `Ep01`–`Ep06`.

**Motor vigente: V9** (`src/v9/*` — rig con cuello anclado al torso + manos `Hand7` + mascarillas/EPI, capas estáticas horneadas con desenfoque, salas/exteriores ricos, biblioteca de actuación; episodio de referencia `src/videos/ep08_virus/`, composición `Ep08Virus`), que acumula el **V8** (`src/v8/*` — escenarios naturales pintados, `LightRig`, sets parametrizados, horneado de rocas; episodio de referencia `src/videos/ep07_tham_luang/`, composición `Ep07ThamLuang`) sobre el **V7** (`src/v7/*` — rig orgánico con luz coherente, IK, parpadeo/respiración/habla, sets V7) sobre la profundidad V6 y `Camera2D`. Episodio de referencia: `src/videos/ep06_banco_rio/` (composición `Ep06BancoRio`, QA `Ep06QA`/`Ep06QA2`). Estado y siguiente acción: **`HANDOFF.md`**.

## 1. Skill Maestra Unificada
Toda la arquitectura de motores (`Camera2D`, `RigV2`–`RigV6`, `DepthStageV6`, `EnvironmentsV6`, `CrowdEngineV1`, `DocumentarySubtitles`), el pipeline de audio/Whisper, las reglas de cámara narrativa, el protocolo de Visual QA y el historial completo de correcciones viven en una sola skill:

- **`.claude/skills/shado-clips-2d-reels/SKILL.md`**

Léela siempre antes de crear, modificar o auditar cualquier episodio 2D/2.5D.

## 2. Modo Render Rápido (98% menos tokens)
Cuando el usuario pida **solo renderizar** un episodio ya aprobado:
- **NO modifiques ningún archivo dentro de `src/` ni `public/`** salvo orden explícita.
- Ejecuta únicamente:
  ```bash
  bash render_cloud.sh <CompositionId>
  ```
- Verifica con `ffprobe` (`1080×1920`, `30 fps`, audio sincronizado, 0 errores) y entrega el MP4 final.

## 3. Flujo V7 para un episodio nuevo (resumen; detalle en la skill §9)
1. Transcribir con faster-whisper (`word_timestamps=True`) → generador de subtítulos estilo `tools/make_ep06_subs.py`.
2. Plan de planos ligado a palabras → `ScenesActN.tsx` con `Shot` (`ShotKit.tsx`) + sets V7; un recurso de cámara distinto por plano y solo cuando aporte.
3. QA: composición de 1 still por plano + `scripts/render_stills.mjs` (en la nube: `CHROME_EXE=/opt/pw-browsers/chromium_headless_shell`).
4. Mezcla: `tools/mix_epXX_audio.py` (score sintetizado, ambientes por plano, ducking cumsum, -14.5 LUFS).
5. Render: `bash render_cloud.sh <CompositionId>` + ffprobe + hoja de contacto.
6. **V8 (obligatorio antes del render)**: `node tools/bake_rocks.mjs <Comp> auto07` (horneado de rocas) y `bash tools/render_segments.sh <Comp> <frames> public/audio/<mix>.mp3 1200 4` (render reanudable por segmentos). Detalle: skill §10.3.
7. **V9**: decorados como `registerStatic` (horneados, con `blur` para el foco), personajes con `idle`/`talkSt`/`citizen`/`medic` de `src/v9/KitV9.tsx`. Detalle: skill §11 y §11.1.
