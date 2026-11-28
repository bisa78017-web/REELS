# Estudio 2D Vectorial v2 (Remotion + Rig Maestro IK + Render en Claude Cloud)

## Estándar de Calidad Obligatorio (Aprobado con `PilotMotoBici_v2.mp4`)

1. **Personajes con volumen real (`RigV2.tsx` — CERO palitos rígidos):**
   - Cabezas gorditas ovaladas (`rx > ry`) con **cel-shading en media luna** (piel cálida o blanco cremoso según personaje), pelo por capas con brillos especulares, cejas gruesas y ojos expresivos con parpadeo orgánico.
   - Torso inclinado con **barra blanca de brillo especular** al costado izquierdo, detalles de ropa (bolsillos, solapas, botones, corbatas/accesorios), manos con bolita y zapatillas blancas.
   - **Consistencia total entre episodios:** Todos los personajes nuevos heredan la misma estructura anatómica, grosor de línea (`INK_V2 = #231c18`) y sombreado de `RigV2.tsx`.

2. **Física lógica real + Animaciones con extrema viveza (0 bugs):**
   - **Cinemática Inversa (`solve2BoneIK`) obligatoria** para piernas/rodillas y brazos/codos en pedales, caminado, sentarse, señalar, sostener props o reaccionar — nunca pies flotando ni extremidades sin lógica.
   - **Cero planos congelados:** Cada segundo tiene vida continua (respiración, parpadeo, micro-zoom de cámara, *parallax* de fondo/suelo, partículas/humo/destellos/líneas de velocidad, objetos que reaccionan a la narración y transiciones dinámicas con `spring()`).

3. **Subtítulos de alto contraste SIN tapar personajes (`Subtitles.tsx` v2):**
   - Pastilla/cartelito oscuro semitransparente (`rgba(16, 14, 13, 0.86)`) con bordes redondeados, texto blanco grueso y palabra clave resaltada en amarillo dorado (`#ffe047`).
   - Ubicados en zona segura inferior (`y ≈ 79.5%`, ajustable por escena con `yPct` si hace falta) para **NUNCA tapar rostros, manos ni props importantes**.

4. **Portadas Duales Obligatorias (Aprendido en PC 4060 Ti):**
   - **YouTube Shorts / Facebook Reels:** `NN_slug_portada_9x16.png` (`1080×1920`, `9:16`).
   - **TikTok (encuadre exacto de cuadrícula de perfil):** `NN_slug_portada_tiktok_3x4.png` (`1080×1440`, `3:4`) para que ni el titular ni los personajes se recorten en el feed de perfil.

5. **División de Trabajo Óptima (Antigravity Extra High + Claude Code Cloud):**
   - **Local (Antigravity Extra High — 98% del trabajo, 0 tokens en Claude):**
     - Guion (`65–80 s`, 100% español latino) + investigación de nicho.
     - Sincronización exacta palabra por palabra con `faster-whisper` + mezcla de audio (música libre de derechos + SFX + corte seco antes del giro final, `-14/-15 LUFS`).
     - Programación completa de todas las escenas en Remotion con `RigV2` + `solve2BoneIK` + QA visual cuadro a cuadro de stills locales.
     - Portadas duales (`9:16` + `3:4` TikTok) + actualización de `DESCRIPCIONES.md`.
     - Subida directa a `bisa78017-web/REELS` (`git push`).
   - **Nube (Claude Code Cloud — 2% del trabajo, ~98% menos tokens):**
     - Solo ejecuta `bash render_cloud.sh <CompId>` para renderizar el MP4 `1080×1920` sin exigirle a tu PC local.
