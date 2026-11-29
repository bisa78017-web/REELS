# CLAUDE.md — SHADO CLIPS V3 (Granja de Render 2D + Reglas de Cámara Viva)

Este repositorio pertenece al estudio **SHADO CLIPS (Master Production System V3)** en Remotion 2D Vector + Rig Maestro V3 + Environment Engine V1 (`L0–L6`) + Cámara Viva (`Camera2D.tsx` v2).

## 1. Cuando el usuario te pida solo renderizar (98% menos tokens)
- **NO modifiques ningún archivo dentro de `src/` ni `public/`** salvo orden explícita.
- Ejecuta únicamente:
  ```bash
  bash render_cloud.sh <CompositionId>
  ```
- Verifica con `ffprobe` (`1080×1920`, `30 fps`, audio sincronizado, `0` errores) y entrega el MP4 final listo para descargar (copiándolo también en `02_videos/`).

## 2. Reglas OBLIGATORIAS de Cámara, Zooms y Calidad (si se te pide retocar o animar)
- Lee primero la Biblia Artística en `04_automejoramientos/`:
  - `ART_DIRECTION.md`
  - `CHARACTER_RIG_V3.md`
  - `ENVIRONMENT_ENGINE.md`
  - `CINEMATIC_RULES.md`
- **CERO escenas estáticas ni congeladas:** Toda escena DEBE usar `Camera2D` v2 con `livingDrift` activo, zooms motivados narrativamente (`1.0x → 1.5x–2.0x`), desplazamientos laterales suaves, `ZoomPunch` en giros clave y `<ParallaxLayer>` en al menos 4 capas (`L0–L6`).
- **Extrema viveza sin bugs:** Parpadeo, respiración, pupilas móviles, cejas independientes, IK de 2 huesos real (`solve2BoneIK`), animación secundaria en el entorno (vapor, reflejos, polvo, luces, papeles, cortinas), cero clipping de mesas y subtítulos en zona segura (`y ≈ 79.5%`, máximo 2 líneas, nunca tapando caras ni datos clave).
