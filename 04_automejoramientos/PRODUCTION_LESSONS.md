# PRODUCTION LESSONS — MEMORIA ACUMULATIVA DE PRODUCCIÓN (EP01 → EP02 → V4)

Registro permanente de errores detectados visualmente en proyectos anteriores, soluciones implementadas y estándares obligatorios para futuras producciones.

## 1. Defectos Detectados en Episodios Anteriores y Cómo se Corrigieron

| Episodio | Defecto visual/técnico detectado | Solución permanente implementada |
|---|---|---|
| **Ep01 (Robbers Cave)** | Cámara tímida/estática; árboles geométricos en triángulo; rodillas rígidas; subtítulos sobre personajes. | `Camera2D v2` (`livingDrift`, `ZoomPunch`, `ParallaxLayer`); `OrganicTreeV3`; IK de piernas corregido; `Subtitles v2` en `y = 79.5%`. |
| **Ep02 (Dunning-Kruger)** | Etiquetas habladas por IA (`"Serio,"`, `"Absorbente."`, `"Excitado."`) coladas en el WAV; piernas visibles sobre escritorios/mostradores; pupilas pegadas al borde del ojo en `lookX=4`; placas y globos recortados al hacer zoom. | Transcripción previa obligatoria con `faster-whisper` + corte quirúrgico FFmpeg; prop universal `behindDesk` en `CharacterRigV3`; clamp estricto de pupilas (`±9px / ±7px`); auditoría visual real de stills antes de cerrar. |
| **Ep02 → Salto a V4 (Autocrítica de dirección)** | Personajes demasiado frontales y centrados; composiciones simétricas repetitivas; paredes/espacios geométricos; poca interacción física mano-objeto; exceso de globos de pensamiento y carteles; cierres estáticos. | **V4 Documentary Engine:** `RigV31` (4 vistas reales: frontal, 3/4, perfil, espaldas + acciones físicas sobre objetos + 8 emociones sobrias), `EnvironmentV2` (perspectivas oblicuas con fuga real y texturas peruanas orgánicas), `CompositionEngineV1` (regla de tercios, picados, sobre el hombro, marcos de ventana), `CrowdEngineV1` (multitudes deterministas en 3 LODs) y `DocumentarySubtitles` (cero globos cómicos). |

## 2. Comparación Visual Antes (Ep02) vs. Después (V4)
- **Encuadre:** Ep02 colocaba al personaje centrado al frente (`x=540`) sobre muros frontales. V4 emplea diagonales de calle, planos picados elevados (funeral), perfiles removiendo ollas junto a ventanas laterales (comedor), sobre el hombro mirando hacia la calle vacía (paro armado) y contrapicados sobrios (Marcha por la Paz).
- **Personajes:** Ep02 repetía variaciones de piel melocotón y poses de pie. V4 modela identidades étnicas, edades (12, 25 y 33 años) y gestos corporales reales (removiendo olla, sirviendo leche, cargando esteras, megáfono + puño en alto).
- **Narración:** Ep02 dependía de carteles y globos de pensamiento. V4 cuenta con luz, postura, mirada y contexto ambiental, usando solo rótulos documentales sobrios y verificados.

## 3. Componentes que Deben Reutilizarse Siempre
- `src/components/Camera2D.tsx` (`Camera2D`, `ParallaxLayer`, `livingDrift`, `ZoomPunch`, `ImpactKick`)
- `src/components/RigV2.tsx` (`solve2BoneIK`)
- `src/v4/MaterialsV2.tsx`, `src/v4/RigV31.tsx`, `src/v4/EnvironmentV2.tsx`, `src/v4/CrowdEngineV1.tsx`, `src/v4/DocumentarySubtitles.tsx`
- `scripts/render_stills.mjs` (con salto inteligente de stills ya renderizados)

## 4. Errores que Nunca Deben Repetirse
- Jamás publicar o sincronizar un audio de TTS sin transcribir palabra por palabra para detectar etiquetas leídas en voz alta (como `"tensión"` al inicio de `senderoluminoso.aac`).
- Jamás editar el mismo archivo con múltiples `edit_file` en paralelo (produce condición de carrera).
- Jamás autorizar render completo en la nube sin inspección visual real de stills piloto y hojas de contacto completas.
- Jamás introducir cifras, citas o hechos históricos no verificados en fuentes primarias.
