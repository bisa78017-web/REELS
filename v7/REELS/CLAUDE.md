# CLAUDE.md — SHADO CLIPS 2D & 2.5D REELS STUDIO (V1 → V6)

Este repositorio pertenece al estudio **SHADO CLIPS** de Reels/Shorts/TikTok virales en **2D y 2.5D** (Remotion + SVG + Parallax real en 3 capas), consolidado a lo largo de los episodios `Ep01`–`Ep05`.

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
