# CLAUDE.md — Modo Granja de Render 2D (Calidad Máxima · Consumo Mínimo de Tokens)

Este repositorio contiene animaciones 2D vectoriales de alta calidad en Remotion (`RigV2` con IK de 2 huesos, cel-shading, parallax continuo y subtítulos en pastilla oscura).
Todo el código de escenas, animaciones, subtítulos y audio ya viene diseñado y verificado visualmente desde el estudio local.

## Regla estricta al renderizar
1. Si el usuario solo te pide renderizar una composición ya lista:
   - **NO modifiques ningún archivo dentro de `src/` ni `public/`**.
   - Ejecuta directamente:
     ```bash
     bash render_cloud.sh <CompositionId>
     ```
   - Verifica el MP4 final con `ffprobe` (1080×1920, 30 fps, audio sincronizado, 0 errores) y entrégalo listo para descargar.
2. Si el usuario te sube un audio de voz nuevo o te pide pulir animaciones en la nube:
   - Respeta estrictamente el estilo de `src/components/RigV2.tsx` (cabezas gorditas con cel-shading, torso con brillo especular, `solve2BoneIK` en extremidades, manos con bolita, zapatillas blancas).
   - Mantén **extrema viveza en cada segundo** (parallax, micro-zoom continuo, respiración, parpadeo, efectos/partículas, cero frames congelados y cero bugs visuales).
   - Mantén los subtítulos de `src/components/Subtitles.tsx` (cartel oscuro de alto contraste en zona segura sin tapar personajes ni props).
