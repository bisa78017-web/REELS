---
name: shado-clips-2d-reels
description: Sistema maestro unificado de producción de Reels/Shorts/TikTok virales en 2D y 2.5D (Remotion + SVG + Parallax) consolidando los motores V1–V6, correcciones históricas y automejoramientos de los 5 episodios del repositorio REELS (Ep01 Robbers Cave, Ep02 Dunning-Kruger, Ep03 María Elena Moyano, Ep04 Síndrome de Cotard, Ep05 Juliane Koepcke). Activar cuando el usuario pida crear, editar, mejorar, auditar visualmente, mezclar audio, generar portadas o renderizar episodios 2D/2.5D en este repositorio.
---

# SHADO CLIPS — SKILL MAESTRA DE REELS VIRALES 2D & 2.5D (V1 → V6)

Esta skill concentra **todos los motores, reglas visuales, correcciones reales y automejoramientos** desarrollados en los 5 episodios del estudio 2D/2.5D (`MEJORAS/REELS`). **Aplica exclusivamente al sistema 2D/2.5D en Remotion + SVG** (no incluye proyectos 3D externos).

---

## 0. Regla de Oro: Evolución Acumulativa y Modo Render Rápido

- **NO reinicies desde cero** ni borres ni rompas episodios anteriores (`Ep01`–`Ep05`).
- **Modo Render Rápido (cuando el usuario solo pide renderizar un episodio ya aprobado):**
  - NO modifiques `src/` ni `public/`.
  - Ejecuta únicamente:
    ```bash
    bash render_cloud.sh <CompositionId>
    ```
  - Verifica salida con `ffprobe` (`1080×1920`, `30 fps`, audio sincronizado, 0 errores).

---

## 1. Arquitectura de Carpetas y Mapa de Motores (Ep01 → Ep05)

```text
MEJORAS/REELS/
├── 01_audios/                  # Voces limpias (.wav) y copias de mezclas (.mp3)
├── 02_videos/                  # MP4 finales + DESCRIPCIONES.md (FB Reels, TikTok, YT Shorts)
├── 03_portadas/                # Portadas duales obligatorias: 9:16 (1080x1920) y 3:4 TikTok (1080x1440)
├── 04_automejoramientos/       # Memoria artística permanente (ART_DIRECTION, VISUAL_QA_V2, AUTOMEJORAMIENTOS.md, etc.)
├── public/audio/               # Mezclas activas que lee Remotion vía staticFile('audio/...')
├── scripts/render_stills.mjs   # Renderizador rápido de stills QA (1 solo bundle + Chrome local)
├── tools/mix_ep01..05_audio.py # Mezcladores de audio 5 actos con sidechain ducking O(N)
├── render_cloud.sh             # Script 1-clic de render final (h264, crf=18, yuv420p)
└── src/
    ├── Root.tsx                # Registro de todas las composiciones + composiciones QA
    ├── components/
    │   ├── Camera2D.tsx        # Living Camera Engine v2 + Narrative Cam + Pan/Zoom Parallax
    │   ├── RigV2.tsx           # Base cinemática inversa real (solve2BoneIK, rotPt)
    │   └── Subtitles.tsx       # Tipo SubChunk y subtítulos dinámicos
    ├── v3/                     # Ep02 (Dunning-Kruger): RigV3, MaterialTextures, OrganicTreeV3, L0–L6
    ├── v4/                     # Ep03 (María Elena Moyano): RigV31 (4 vistas), EnvironmentV2, CrowdEngineV1, DocumentarySubtitles
    ├── v5/                     # Ep04 (Síndrome de Cotard): RigV5 (actuación psicológica), EnvironmentV5, MaterialsV5 (París 1880)
    ├── v6/                     # Ep05 (Juliane Koepcke): DepthStageV6 (3 capas BG/MG/FG), EnvironmentsV6, RigV6
    └── videos/                 # ep01_robbers_cave .. ep05_juliane
```

### Qué motor elegir según el episodio
| Tono / Género | Motores base recomendados | Referencia en el repo |
|---|---|---|
| **Psicología / Humor sobrio / Experimento** | `Camera2D` + `v3` (`MaterialTextures`, `CharacterRigV3`) + `v6/DepthStageV6` | `ep02_dunning_kruger` |
| **Documental histórico / Multitudes / Biografía** | `Camera2D` + `v4` (`RigV31`, `CrowdEngineV1`, `DocumentarySubtitles`, `DocPlaqueSVG`) + `v6/DepthStageV6` | `ep03_maria_elena` |
| **Psicología oscura / Caso clínico / Época** | `Camera2D` + `v5` (`RigV5`, `MaterialsV5`, metáforas no gráficas) + `v6/DepthStageV6` | `ep04_cotard` |
| **Supervivencia / Naturaleza / Aventura 2.5D** | `Camera2D` (`buildNarrativeCam`) + `v6` (`DepthStageV6`, `EnvironmentsV6`, `RigV6`) | `ep05_juliane` |

---

## 2. Motor de Profundidad Visual 2.5D en 3 Capas (`src/v6/DepthStageV6.tsx`)

**Regla obligatoria en TODA escena nueva:** Ninguna escena debe sentirse plana ni usar fondos vacíos o árboles/formas repetidas idénticas. Toda escena vive dentro de `<DepthStageV6>` con 3 planos reales:

1. **Fondo (`<DepthBG depth={0.34–0.42} zoomParallax={0.24}>`):**
   - Aporta contexto y perspectiva profunda (líneas de fuga reales, cielo, selva distante, horizonte, pasillo convergente).
   - Aplica **perspectiva atmosférica**: menor contraste, colores más desaturados hacia la neblina/bruma y velos translúcidos (`mistVeil`, `stormMist`).
2. **Plano Medio (`<DepthMG>` — `depth = 1.0`):**
   - Donde viven el personaje principal y la acción narrativa.
   - **El personaje debe estar DENTRO del entorno, nunca pegado encima:**
     - Sombras de contacto en el suelo bajo los pies.
     - Si camina en agua (`inWater`), ondas y reflejos rodean sus tobillos.
     - Si está sentado detrás de escritorio/asiento (`behindFurniture` / `behindDesk`), piernas ocultas y apoyabrazos/borde de mueble superpuestos al frente.
     - Luz direccional / rayos de sol / claroscuro bañando el plano medio.
3. **Primer Plano (`<DepthFG depth={1.55–1.62} zoomParallax={0.30}>`):**
   - **Siempre** al menos un elemento cercano en bordes o base (hojas grandes oscuras, troncos gruesos en sombra, lianas arriba, respaldos curvos de asientos, ramas, nubes/lluvia).
   - Mayor escala, valor tonal más oscuro y **oclusión parcial** sobre el plano medio.
   - Evitar simetría espejo artificial entre izquierda y derecha.
4. **Regla anti-barras negras:** Todo `<svg viewBox="0 0 1080 1920">` dentro de `Camera2D` debe llevar `style={{ display: 'block', overflow: 'visible' }}` y extender sus fondos más allá del viewport (`x={-300} y={-300} width={1680} height={2520}`).

---

## 3. Motor de Cámara Viva y Coreografía Narrativa (`src/components/Camera2D.tsx`)

- **CERO planos congelados ni zooms tímidos (`1.04 → 1.10`).**
- **Patrón de Coreografía Narrativa (`buildNarrativeCam`):**
  1. **Entrada con zoom cerrado** al rostro o detalle emocional clave (`faceZoom: 1.78–1.95`).
  2. **Pull-back medido (`ease: 'outCubic'`)** que abre contexto sin irse de golpe a un plano plano/estático (`pullZoom: 1.32–1.44`).
  3. **Recorrido lineal y lógico por el frame (`ease: 'linear'`)** guiando la mirada según el orden exacto del guion (rostro → objeto/acción → entorno/horizonte), sin pausas robóticas entre segmentos.
- **Parallax óptico real:** `<ParallaxLayer>` combina desplazamiento `(dx, dy)` con escala por zoom (`zoomParallax > 0`) para que el primer plano crezca y cruce la lente mientras el fondo retrocede.
- **Micro-vida y énfasis:** `livingDrift` (`0.35` en modo narrativo, `1.0` en modo dinámico), `ZoomPunch` elástico con `spring()` en revelaciones e `ImpactKick` en golpes físicos o turbulencia.

---

## 4. Rig Maestro 2D & Character Acting Engine (`RigV2` → `RigV6`)

- **Identidad 2D preservada:** Cabeza redonda/ovalada con *cel-shading*, contorno limpio (`#1f1916` / `#211915`), extremidades con cinemática inversa real de 2 huesos (`solve2BoneIK`), manos limpias y gestos legibles.
- **Romper frontalidad (4 vistas reales):** Alternar `front`, `threeQuarter`, `profile` (perfil real) y `back` (espaldas / sobre el hombro).
- **Reglas obligatorias de Rig aprendidas:**
  - **Cero clones ni piel única:** Cada personaje tiene paleta de piel, peinado, proporción y vestuario propios (y etapas de edad si la historia abarca años).
  - **Clamp de pupilas:** Limitar `px`/`py` (`±6.5px` / `±5px`) para que la pupila jamás se pegue al borde negro del ojo ni desaparezca tras lentes.
  - **Parpadeo con `seed`:** Usar `seed` distintos por personaje para evitar ojos congelados cerrados en stills clave; en calma psicológica inquietante (Ep04) usar parpadeo lento (`blinkMod = 190`).
  - **Vista trasera completa:** Implementar `view === 'back'` para **todos** los tipos de peinado (incluyendo moños/cabello rubio) para evitar fallbacks de color erróneos.
  - **Cero torsos flotantes:** Usar `behindFurniture={true}` solo cuando haya un mueble/borde cubriendo la cintura; en primer plano libre usar cuerpo completo anclado (`behindFurniture={false}`).
  - **Dignidad y sobriedad:** Cero gore, cero violencia gráfica, cero caricatura grotesca en historias reales; lesiones o tragedias se narran con respeto y metáfora visual.

---

## 5. Pipeline de Audio, Transcripción y Subtítulos

1. **Auditoría obligatoria del audio bruto con Whisper (`faster-whisper`):**
   - Transcribir `01_audios/<ep>.wav` con `word_timestamps=True` ANTES de animar.
   - Buscar palabras sospechosas de etiquetas emocionales leídas accidentalmente por TTS (`whispers`, `tension`, `serio`, `absorbente`, `excitado`, etc.). Si aparece alguna, recortarla quirúrgicamente con FFmpeg antes de sincronizar.
2. **Generación de subtítulos (`words.ts`) + `DocumentarySubtitles`:**
   - Bloques de 4–7 palabras (máx. 2 líneas), sincronizados al frame (`30 fps`), en zona segura inferior (`y = 79.5%–81%`), cápsula oscura translúcida y palabra clave en dorado (`#f2cf66`).
   - Revisar correcciones ortográficas con contexto completo (nunca usar regex globales ciegos que rompan palabras válidas como `"abrirlo."` vs `"seguirlo."`).
   - Placas editoriales sobrias (`DocPlaqueSVG`) en zona superior segura (`y = 150–210`), verificando que no se recorten en el pico máximo de zoom.
3. **Mezcla sonora en 5 actos (`tools/mix_epXX_audio.py`):**
   - Score original libre de derechos + diseño sonoro ambiental coherente con la época/lugar + pausas de silencio dramático en momentos clave.
   - **Sidechain ducking vectorizado `O(N)` con `np.cumsum`** (termina en <5 segundos incluso en videos de 3–4 minutos).
   - Normalizar a **`-14.5 LUFS`** (`TP=-1.5`), guardar en `public/audio/<ep>_mix.mp3` y archivar copia en `01_audios/`.

---

## 6. Protocolo de Visual QA Obligatorio (Cero Render a Ciegas)

1. **Verificación de tipos:** `npx tsc --noEmit` debe salir con **0 errores**.
2. **Stills de validación previos al episodio completo:**
   - Crear composición QA de los 5–10 escenarios clave (ej. `Ep05DepthQA5`, `Ep04QA10`).
   - Renderizar SIEMPRE vía `scripts/render_stills.mjs` (bundlea 1 sola vez y usa Chrome del sistema, evitando el error `spawn EFTYPE` en Windows):
     ```bash
     node scripts/render_stills.mjs <QACompId> work/qa 0.5 "0,1,2,3,4"
     ```
   - Unir en hoja de contacto con `ffmpeg hstack`/`vstack` en `out/` e **inspeccionar visualmente cada imagen**. Si un fondo se ve plano, geométrico, simétrico o mal anclado, corregirlo en el motor antes de continuar.
3. **Auditoría completa de escenas:**
   - Renderizar 1 frame representativo por escena de la composición final (`out/<ep>_sheet_1.jpg`, `out/<ep>_sheet_2.jpg`) e inspeccionar visualmente: profundidad `BG/MG/FG`, subtítulos sin typos, placas legibles, vistas traseras, parpadeos y continuidad de vestuario.
4. **Pausa de aprobación:**
   - Commitear en Git local (`main`), presentar enlaces clicables a las hojas de contacto y portadas al usuario, y **NO hacer `git push` ni render final hasta aprobación visual**.

---

## 7. Portadas Duales y Metadatos de Publicación

- **Portadas duales obligatorias en `03_portadas/` (verificadas con `ffprobe`):**
  - `9:16` (`1080×1920` PNG) para YouTube Shorts y Facebook Reels.
  - `3:4` (`1080×1440` PNG) para la cuadrícula de TikTok.
  - Título limpio en zona segura superior, cero textos recortados, cero gore, coherencia directa con la estética 2D del episodio.
- **Metadatos en `02_videos/DESCRIPCIONES.md`:** Títulos (principal y corto), texto de portada, descripción universal lista para copiar/pegar en TikTok/Shorts/Reels, comentario para fijar, fuentes históricas verificadas y nota de etiqueta IA.

---

## 8. Memoria Consolidada de Errores Prohibidos (Ep01 → Ep05)

| Error detectado en producción | Solución permanente obligatoria |
|---|---|
| Fondos planos / árboles triangulares repetidos (Ep01) | 3 capas reales `DepthBG`/`DepthMG`/`DepthFG` + siluetas orgánicas variadas sin clones. |
| Cámara tímida o con pausas robóticas entre keyframes (Ep01–Ep04) | `buildNarrativeCam` con easing por segmento (`outCubic` → `linear`) + `zoomParallax`. |
| Etiquetas TTS leídas en voz alta (`"Serio,"`, `"tensión"`) (Ep02–Ep03) | Auditoría obligatoria palabra por palabra con `faster-whisper` antes de sincronizar. |
| Piernas visibles sobre mesas / torsos flotantes (Ep02, Ep04) | `behindFurniture`/`behindDesk` solo detrás de muebles con borde superpuesto; cuerpo completo en primer plano. |
| Pupilas pegadas al borde negro del ojo (Ep02) | Clamp estricto en `lookX`/`lookY`. |
| Copas de árboles como círculos geométricos / túnel simétrico (Ep05 QA5) | Curvas Bezier orgánicas irregulares en neblina y follaje FG asimétrico. |
| Regex global corrompiendo palabra válida en subtítulos (`abrirlo.` → `seguirlo.`) (Ep05) | Reemplazos contextuales específicos + lectura visual de subtítulos en hojas de contacto. |
| Fallback de color de pelo en `view="back"` (Ep05) | Definir rama explícita de vista trasera para cada tipo de peinado en el Rig. |
| `spawn EFTYPE` al llamar `remotion still` en bucle en Windows (Ep05) | Usar siempre `node scripts/render_stills.mjs` con `browserExecutable` local. |
| Datos, fechas o citas inventadas (Ep03–Ep05) | Verificar estrictamente cada nombre, fecha y cifra contra fuentes primarias. |

---

## 9. Motor V7 (Ep06 Banco Río) — rig orgánico + luz coherente (REUTILIZABLE)

| Archivo | Qué aporta |
|---|---|
| `src/v7/GeometryV7.tsx` | `tubePath`/`tubeShade`/`Tube`: extremidades como tubos Catmull-Rom `[x,y,r]` con sombra de forma calculada desde el vector de luz (`L` apunta HACIA la luz). `DefsV7(p)`: filtros `_dof2/_dof5/_dof9/_soft/_soft4/_sil/_silBlue/_glow/_grain`. |
| `src/v7/RigV7.tsx` | `Head7` 3/4 (flip), capas `back`/`front`, sombras diseñadas por plano (`lit: near/far`), ojos con párpado (`blink`), boca hablando (`talk`), `wet`, expresiones `worried/calmConcern/downcast/neutral/startled/moved/listen/resolve`; peinados `mariaWavy/husbandGrey/employeeShort/bun/bob/cap`; `SeatedPerson` (manos `clasp/kneeRest/hang/free`, slot `front`). |
| `src/v7/RigV7Motion.tsx` | `blinkAt`, `breathAt`, `talkAt`, `breathePose`, `lerpPose`, `ik2` (IK 2 huesos), `walkPhase(dist)` (sin deslizamiento), `StandingPerson` (caminata, IK de manos, `hold`, silueta `sil`), reparto y generador de multitudes `crowdLook/crowdPose/crowdExpr`. |
| `src/v7/SetsStreetV7.tsx` | Calle porteña (mañana/tarde/anochecer), fachada de banco genérica, TVs CRT, kiosco, tipas orgánicas (`Canopy` multi-lóbulo), coches 2006, cerco policial, `PoliceGlow`, `CrossSection` (superficie/subsuelo/desagüe). |
| `src/v7/SetsInteriorV7.tsx` | Bóveda (`VaultBG` con apertura por caja), sala de juicio (`CourtBG` + slot `judges`), oficina (tablero, evidencias, plano que se reconstruye), cocina; luces `LightPool`, `Shaft`, `Dim`. |
| `src/videos/ep06_banco_rio/ShotKit.tsx` | `Shot` (DepthStageV6 + DefsV7 + capas), `TransIn` (cut/fade/dip/flash/whip), `Dust`. |

Reglas V7 aprendidas:
- `mix-blend-mode` dentro de un `<g filter>` queda aislado → blend y filtro en el MISMO grupo.
- Iluminación: ambiente con `multiply` (`Dim`), luz local con `soft-light` (`LightPool`), emisivos con `screen`. Evitar capas `screen` grandes (neblina lechosa) y no depender de franjas de persiana en toda la composición.
- Un `filter="url(#X)"` que apunta a un id inexistente hace que el grupo NO se dibuje: cada prefijo de set necesita su `DefsV7`.
- El parallax del FG (depth 1.58) desplaza bordes de mobiliario al inclinar la cámara: si un objetivo debe quedar visible (reloj de A10), ponerlo en el MISMO plano que su marco.
- Plano QA rápido: composición `Ep06QA` (frame k = plano k en un frame local) + `scripts/render_stills.mjs` → 35 stills en ~20 s.
- Rendimiento CPU 4 núcleos: ~2.2 fps a 1080×1920 (episodio de 161 s ≈ 36 min).

### 9.1 Segunda pasada artística (Ep06) — técnicas reutilizables (`src/videos/ep06_banco_rio/ScenesPass2.tsx`)
- **Perspectiva de un punto** (`HallPerspective`): techo/paredes/suelo como polígonos hacia un VP; ventanas, mostrador y mobiliario proyectados → aprovecha el vertical (puerta arriba, personajes enmarcando abajo).
- **Dolly 3D real** (A02v2): proyectar `P(x,y,z) = VP + (x,y)/(z - camZ)` y animar `camZ` → paralaje auténtico (lo cercano crece más rápido). **Recorte de plano cercano** obligatorio (`z - camZ < 0.75` → no dibujar) o la geometría se deforma en cuñas.
- **Rack focus**: filtros `feGaussianBlur` con `stdDeviation` animado por frame en dos grupos (primer término vs fondo).
- **Plano cenital de mesa** (`TopDesk`): veta orgánica, tapete con cuadrícula, escala fotográfica, etiquetas EV, manos enguantadas que colocan objetos (`RestHand` recoloreado + brazo).
- **Subsuelo orgánico** (`Underground` en `SetsStreetV7`): estratos ondulados (`wavy`), piedras poligonales irregulares, raíces de árboles, servicios con abrazaderas, ladrillo en el desagüe.
- **Árboles sin clones**: variar altura/semilla por instancia.
- **Disciplina de efectos**: viñeta global ×0.6 en `Shot`, partículas `Dust` ×0.45; franjas de persiana solo bajo la mesa; un único cono de luz justificado por escena.

### 9.2 Lote 2 (Ep06) — un recurso distinto por plano (`ScenesPass3.tsx`)
- **Contraplano con grúa** (A09v3): hombros de los jueces como siluetas desenfocadas en FG enmarcando al testigo; la grúa baja hasta su altura de ojos. No poner barras horizontales en FG a la altura de la cara.
- **Contrapicado a través de la cinta** (A16v3) + **asfalto mojado**: reflejo = mismo personaje con `scale(1,-1)` alrededor de la línea de suelo, opacidad 0.2 y DOF. Actuación: radio a la boca (IK de mano), `hipShift` oscilante (transferencia de peso), rim del color de la baliza.
- **Túnel en perspectiva + cámara flotante** (A19v3): anillos de arco proyectados `VP + (x,y)/z` dibujados de lejos a cerca, agua con plano cercano hasta z≈0.3 (si no, queda negro abajo), objeto que se aleja (`z` crece), cámara con `rot` alternado. La única luz es la rejilla de la calle.
- **Plano aéreo** (A23v3): tejados a cuatro aguas (`Roof`: 4 caras con valores según la luz), piscinas, copas `Canopy` vistas desde arriba, charcos de luz de farolas; dron con `rot` progresivo (banqueo).
- **Inclinación de los curiosos a la rejilla** (A31v3): siluetas de espaldas (`sil`) a escala ≤0.48 dejando libre el objetivo; el tilt baja de lo que todos miran a lo que nadie vio.

### 9.3 Cierre Ep06 — verificación final obligatoria (comandos)
- `ffprobe` (1080×1920, 30 fps, nb_frames = duración×30, AAC 48 kHz estéreo) + `ffmpeg -v error -i out.mp4 -f null -` (0 errores).
- Negros: `ffmpeg -i out.mp4 -vf blackdetect=d=0.1:pix_th=0.08 -an -f null -` → solo el fundido final permitido.
- Cortes de audio: `-af silencedetect=n=-50dB:d=1.2` → sin silencios largos; loudness con `ebur128` (≈ -14.5 LUFS).
- Hoja de contacto: 1 still por plano desde la composición final (`render_stills.mjs` con la lista de frames a mitad de cada plano).
- Render ~3 fps medio en 4 núcleos con V7 (Ep06: 4827 frames ≈ 30-40 min con `render_cloud.sh`).

---

## 10. Motor V8 (Ep07 Tham Luang) — escenarios naturales orgánicos + iluminación por revelado

| Archivo | Qué aporta |
|---|---|
| `src/v8/CaveLightV8.tsx` | `smoothClosed` (Catmull-Rom → Bézier cerrado), `blobPts/blob` (contornos orgánicos con ruido de baja frecuencia, sin estrellas), `RockRing` (masa de roca con boca irregular: degradado vertical, **placas facetadas de caliza** con canto superior iluminado, grietas en cuña, coladas minerales, **pared interior** visible dentro de la boca, estalactitas con goteo animado), `Column` (columna/estalagmita con cintura), `Water` (ondas animadas, anillos de lluvia, `clip` para cauces orgánicos), `Rain`, `LitScene`, `WaterGlints`. |
| `src/v8/CastV8.tsx` | 12 niños diferenciados (altura, peinado, piel, camiseta, gafas), entrenador (rapado, 25 años), buzos (`helmet` con linternas), poses `P_CROSSLEG` (meditación) y `P_LEAN`. |
| `src/v7/RigV7.tsx` | Peinados nuevos: `buzz` (rapado con textura), `spiky`, `helmet` (casco de buzo con dos linternas). |
| `src/videos/ep07_tham_luang/ValidationV8.tsx` | `Passage` (anillos que se alejan con deriva curva, tamaños irregulares y columnas → nunca un túnel simétrico), `Ledge`, `Bicycle`, `BigLeaf`, `Thirteen` (grupo con miradas escalonadas y gesto de taparse de la luz). |

**Iluminación por revelado (`LitScene`)**: la escena se dibuja 2 veces: (1) versión nocturna legible con `feColorMatrix` (fría, ~30% luminancia) y (2) versión a color revelada por una `mask` construida con los conos de las linternas (gradiente a lo largo del haz + charco de impacto, todo con blur) + `pools` extra. Encima, volúmenes de haz en `screen` (aire húmedo). Resultado: la luz descubre rocas, personas y agua progresivamente; nunca una capa oscura uniforme.
- Coste: ~2× por fotograma (≈1.2 fps en 4 núcleos). Planificar renders largos.
- Origen del haz = posición real de la linterna del casco (lado de la cara del `Head7`).
- Buzos “emergiendo”: `StandingPerson` con los pies muy por debajo de la superficie + `Water` dibujada DESPUÉS (oculta el cuerpo sumergido) + anillos de onda.
- Errores evitados: crestas concéntricas con trazo claro (= mapa topográfico); ruido de alta frecuencia en contornos (= estrellas); estalactitas largas en una boca (= colmillos); `RockRing` sin recorte en exteriores (tapa el cielo → recortar con la silueta de la montaña).

### 10.1 V8.2 — segunda pasada de escenarios naturales (`src/v8/NatureV8.tsx`, `ValidationV8b.tsx`) — LO QUE FUNCIONÓ
- **Roca pintada (`Rock`)**: degradado base orientado a la luz + **lóbulos volumétricos** (contornos suaves con `radialGradient` desplazado hacia la luz, sombra de oclusión difusa en el lado opuesto) + textura `feTurbulence` en multiply (`_tex` estirada horizontalmente = caliza; `_tex2` = picado) + **cornisas** (1-3: sombra proyectada difusa debajo, labio iluminado arriba) + grietas profundas con labio + chorreones kársticos + musgo SOLO en caras superiores de algunos lóbulos + brillos húmedos + `rim` (degradado de contraluz en el borde hacia la lámpara) + borde rugoso con `feDisplacementMap`.
- **Formas**: `roundedPoly` (polígono irregular con esquinas suavizadas) para fracturas naturales; `boulderPts` con base plana. Bocas de cueva = macizo en 3/4 (contrafuerte cercano iluminado + lejano en sombra + voladizo con cara inferior oscura + paredes interiores curvas que convergen + suelo interior con agua que refleja el exterior). Nunca una mancha negra ni un rectángulo.
- **Vegetación**: `Leaf` (lanceolada con nervio y media cara sombreada), `LeafClump` (núcleo oscuro + hojas radiales tonificadas por orientación a la luz), `Fern`, `Banana` (rasgada), `Liana` (curva con hojas), `Grass`. Lejanía = paleta `JUNGLE_FAR` desaturada + niebla entre capas.
- **Agua (`WaterV8`)**: degradado + manchas de color difusas (limo/algas/profundidad), ondas en arco irregulares con compresión de perspectiva (más pequeñas y densas lejos), anillos de lluvia por generación, destellos especulares quebrados, **espuma de contacto** y anillos alrededor de rocas/personas, cauce recortado orgánico con líneas de corriente.
- **Luz (`LightRig`)**: la luz se posa donde APUNTA el haz (`tx,ty`): cono tenue + halo + punto caliente + rebote amplio en la máscara; la versión iluminada pasa por un filtro de **exposición** (slope 1.25–1.45) → contraste real noche/luz; empuje cálido soft-light en los puntos calientes; volumen discreto con gotitas en suspensión y bloom pequeño. **Reflejo**: copia espejada que lleva su propia máscara de luz (lo iluminado se refleja iluminado) + `feDisplacementMap` con `seed` que avanza cada 2 frames (titileo). **Sombras proyectadas**: silueta (`_silF`) de cada fila desplazada en la dirección opuesta a la luz, dibujada antes de la fila siguiente.
- **Composición de grupos**: niveles de roca (tiers) de atrás hacia delante con escala por profundidad (0.24 → 0.44), posturas mezcladas (abrazar rodillas, recostado, de rodillas, de pie, taparse los ojos), orientaciones alternas, entrenador de pie en un nivel intermedio. Los de pie usan `StandingPerson` a escala ×0.8 respecto al sentado del mismo nivel.
- Errores evitados en esta pasada: estratos discontinuos regulares (= ladrillo); sombreado desplazado poco para masas grandes (= plano); contraluz dibujado encima de los cuerpos; draperías con lóbulos iguales (= peine/colmillos); musgo con textura en toda la roca (= camuflaje).

### 10.2 Producción Ep07 con V8.2 (`src/v8/SetsV8.tsx`, `src/videos/ep07_tham_luang/Scenes07{A,B,C}.tsx`, `Kit07.tsx`)
- **Sets parametrizados (no rehacer F1/F2, derivarlos)**: `CaveChamber` (F2 aprobado: 4 tiers, 12 niños + entrenador, sombras proyectadas, reflejo; `mode` = discovery/refuge/meditate/write/drink/wait; `missing` vacía la repisa niño a niño; `coachOut`, `divers`), `FloodPassage` (aberturas orgánicas anchas `opening()` alrededor de un punto de fuga + capa lejana en bruma + lóbulos cercanos + `bank` para suelo seco), `Entrance` (F1: `tod` day/rain/night/dawn/sunset, `bikes`, `memorial`, `people`), `MountainAerial`, `MountainSection` (laberinto en corte con `trace`/`flood`), `Field`, `Camp` (multitud ordenada por profundidad, escala por y), `Underwater` (buzos rotados −76°, haces desde el casco con `LightRig`, limo en deriva).
- `V8` (Kit07) = `Shot` + `NatureDefs` siempre; cada sub-escena con prefijo propio necesita su propio `<NatureDefs p=…/>` (ej. time-lapse día→noche con dos `MountainAerial`).
- **Actuación obligatoria**: cada plano lleva una acción motivada (caminar con `walkPhase`, señalar, sostener linterna `Torch` vía `hold`, levantar manos, rezar, escribir con trazos que crecen, beber del goteo, retroceder ante el agua). La cámara acompaña, no sustituye.
- **Haces cortos**: apuntar linternas a superficies cercanas (paredes/suelo a <500 px). Haces largos hacia la oscuridad = triángulos duros. `vol` 0.12–0.16 fuera de la cámara de los niños.
- Interiores bien iluminados (tienda médica): NO usar `LightRig` (sobreexpone); escena normal + `radialGradient` cálido en `soft-light` + velo oscuro 0.18.
- Vaciado de la repisa sin “pop”: cortina `Dark` en forma de seno durante el cambio de `missing`.
- QA: `Ep07QA` (1 fotograma por plano al 55 %) → hoja 9×6; revisar los planos débiles a 4 en fila antes de seguir.
- Preview animado: `Ep07Preview20` (rebanadas de planos con su tramo de la mezcla vía `<Audio startFrom>`).

### 10.3 Rendimiento V8 (Ep07): horneado de rocas + render por segmentos — OBLIGATORIO en episodios V8
- **Perfilado** (`node tools/profile_frames.mjs <Comp> <frames> [tex,rough,blur,grain,lit,refl,night]`, env `REMOTION_PERF`): el coste estaba en `Rock` (feTurbulence de textura 5 octavas + desplazamiento `rough` + decenas de `soft6`) multiplicado ×2–4 por `LightRig` (copia iluminada + reflejo) y el grano a pantalla completa.
- **Horneado (`src/v8/Bake.ts`, `tools/bake_rocks.mjs`)**: `Rock` calcula una clave hash de sus props (sin `p`/`id`); si está en `src/v8/bakeManifest.ts` dibuja `<image href=bake/<hash>.webp>` (render ×2, alfa, WebP q90). Pasada `REMOTION_BAKE=collect` (3 fotogramas por plano, Rock no dibuja → ~1 min) + horneado en paralelo (~3 min, 86 rocas, 19 MB). Diferencia visual media 0.6/255. Rocas cuyas props cambian por fotograma (nivel del agua animado) caen a render en vivo automáticamente.
- Grano: tile `bake/grain.png` (feTurbulence `stitchTiles`) como `<pattern>`. Máscara de `LightRig` limitada a la región visible (−600…1700 × −500…2700).
- Resultado: cueva con LightRig 2.2 → 0.57 s/fotograma (concurrencia 4 en 4 núcleos) ≈ 4×.
- **Render**: `bash tools/render_segments.sh <Comp> <frames> <mix.mp3> 1200 4` → segmentos mudos reanudables (`out/seg_<Comp>/`, se validan por nº de fotogramas), concat `-c copy`, mux de la mezcla (AAC 192k). Si se cambia una escena: re-hornear (`node tools/bake_rocks.mjs <Comp> auto07`) y borrar solo los segmentos afectados.
- Usar siempre `--browser-executable=/opt/pw-browsers/chromium_headless_shell` (sin él, la render de Remotion fue ~5× más lenta).

## 11. Motor V9 (Ep08 · El virus que detuvo al mundo) — anatomía corregida + capas estáticas horneadas
- **Cuello anclado al torso (`NeckV9`, `RigV7.tsx`)**: el cuello ya no pertenece a la cabeza (`Head7 noNeck`). Su parte superior sigue la mandíbula (`headToBody` aplica traslación + inclinación + flip + escala de la cabeza) y su base vive dentro del escote, así que no se sale de la camisa al rotar. Lleva sombra lateral y sombra bajo la mandíbula. `CollarV9` (banda de cuello + sombra de contacto) se dibuja DESPUÉS del torso. Se aplica en `StandingPerson` y `SeatedPerson`.
- **Manos (`Hand7`)**: orientadas por el ángulo del antebrazo. Las poses cerradas (`relax`, `hold`, `fist`) son UNA silueta de manopla con nudillos y pliegues; con dedos sueltos parecían garras. `open` y `point` llevan dedos separados. Se controlan con `st.gestL/gestR` y `Pose7.gestL/gestR`.
- **Piernas**: longitudes 188/180 frente a una cadera a 392 → de pie quedan casi rectas (sin rodillas flexionadas permanentes). `st.weight` (o `hipShift`) hace de contrapposto: la pierna libre se relaja y levanta el talón.
- **Actuación**: `st.chest` (rotación del tronco sobre la cadera: inclinarse, girarse, reaccionar), `st.shrug` (subir los hombros) y contrarrotación automática del tronco al caminar.
- **Pelo `curly`**: silueta de rizos con tinta solo en el borde exterior.
- **Capas estáticas (`src/v9/StaticV9.tsx`)**: `registerStatic(key, {b, C})` + `<Static k/>`. `tools/bake_rocks.mjs` las detecta en la pasada `collect` y las hornea a `public/bake/st_<key>.webp`, igual que las rocas. Si cambia el arte, cambiar el sufijo `_vN` de la clave. Composición `StaticBake`.
- **Mundo micro (`MicroV9.tsx`)**: `Virion` = envoltura + trímeros de espiga en esfera de Fibonacci rotada en 3D + proteínas M/E. Siempre con el rótulo "SARS-CoV-2" (virus); "COVID-19" es la enfermedad. Fondo horneado.
- **Sets humanos (`SetsV9.tsx`)**: `HospitalCorridor` (perspectiva de un punto, letrero 眼科 con fuente WenQuanYi), `EmptyCity` (semáforos ámbar parpadeando, pájaros, bolsa rodando), `Lab` (laboratorio con luz de ventana). Reparto V9: `LI`, `KARIKO`, `NURSE`, `PATIENT`, `COAT()`.
- **Transición de escala `Iris`** (ValidationV9): el plano micro se cierra en un círculo que se reabre sobre la pantalla del móvil del siguiente plano.
- **Rendimiento medido**: preview de 310 fotogramas en 44 s con bundling incluido (≈13 fps; Tham Luang iba a ≈1.7 fps).

### 11.1 V9.1 — evolución acumulativa (Ep08 completo): riqueza ambiental + actuación + cinematografía
- **Regla**: mejorar la anatomía NO puede bajar la riqueza de los escenarios. Como los fondos se hornean, el detalle es gratis en render: materiales (`Tex` concrete/wood/grainy), oclusión ambiental, letreros, mobiliario, objetos cotidianos.
- **Salas (`RoomsV9.tsx`)**: `Room` = caja en perspectiva de un punto con materiales, placas de techo, rodapiés, oclusión ambiental en las esquinas, haz de ventana (`beam`) y `items` en paredes laterales (`door`, `window`, `board`, `lockers`, `poster`, `panel`, posicionados con `sideAt`). Mobiliario con `floorAt(u,d)` + `depthScale(d)`. Salas: comisaría, sala de prensa, aula, casa, UCI, vacunación, aeropuerto, metro.
- **Exteriores (`ExteriorsV9.tsx`)**: mercado de Huanan abierto/cerrado, fachada del hospital, bloque de viviendas nocturno, obra de Huoshenshan, puerto con crucero, Bérgamo, globo nocturno, muro memorial, ventana de casa y diagrama de hipótesis (siempre rotuladas como HIPÓTESIS).
- **Desenfoque horneado**: `registerStatic(k, {b, C, blur})` hornea además `st_<k>_b`. `<Static k focus={0..1}/>` cambia el foco con un fundido cruzado (sin filtros en vivo). `bg` en el plano BG (`S8`, `bgDepth` 0.88) y objetos cercanos en FG para el paralaje.
- **Actuación (`KitV9.tsx`)**: `idle(f, seed, kind)` (hang, clasp, hip, cross, pocket, chin, phone, bag) con transferencia de peso lenta. `talkSt` usa UNA mano dominante que gesticula y la otra relajada; los brazos ya no se cruzan sobre el vientre. `pointSt` y `mergeSt`. Reparto por región y época: `citizen(i, region, {mask, winter})`, `medic(i, region, ppe 0/1/2)` (mascarilla, pantalla facial, gorro `hood`).
- **Rig**: `Look7.mask` (mascarilla), `Look7.shield` (pantalla facial) y pelo `hood` (gorro de EPI).
- **Errores evitados**: `tint` de `Shot` es un color opaco (deja el plano en blanco); para viraje sepia o nocturno usar un `rect` con `mixBlendMode: multiply` u opacidad baja dentro de `mg`. El atril horneado queda detrás del orador: redibujarlo en `mg` (`Podium`). El público en primer plano, siempre bajo y pequeño (`y` ≈ 2500–2800, `s` ≈ 0.6–0.8).
- **Ciencia en pantalla**: SARS-CoV-2 = virus; COVID-19 = enfermedad. El origen se presenta solo como hipótesis (cita del informe SAGO de la OMS, junio de 2025). Las cifras en pantalla son solo las de la narración.
- Flujo Ep08: `tools/transcribe.py` → `tools/make_ep08_subs.py` → escenas `Scenes08{A,B,C}.tsx` → `tools/mix_ep08_audio.py` → `bake_rocks.mjs Ep08Virus <fotogramas>` → `Ep08QA` / `Ep08Preview20` → `render_segments.sh Ep08Virus 6953 public/audio/ep08_virus_mix.mp3`.

## 12. Motor V10 (Ep09 · Bukele y la crisis de Haití) — anatomía por complexión, vestuario por rol, ciudades densas, vehículos a escala
- **Verificación periodística ANTES de diseñar**: transcribir y después contrastar cada fecha, cifra y nombre con búsqueda web en fuentes primarias o de agencia (AP, ONU, FBI/Departamento de Estado, El País, Miami Herald). Registrar los matices en HANDOFF. En pantalla solo cifras y fechas presentes en la narración o verificadas. Las recreaciones llevan la etiqueta `RECREACIÓN ANIMADA` (componente `Badge`).
- **Etiquetas de TTS leídas en voz alta**: si Whisper devuelve una palabra en inglés al inicio (p. ej. "Intrigued"), es la etiqueta de emoción leída por la voz sintética. NO se recorta el audio: se avisa al usuario y se omite de los subtítulos.
- **Nombres propios en subtítulos**: el texto mostrado parte de `work/epXX/script.txt`, con correcciones de nombres (`400 Mawozo`, `Lanmò Sanjou`) y de palabras mal oídas (`grabar` → `agravar`); Whisper solo aporta los tiempos.
- **Complexión y altura (`st.body = { w, h }`)**: `w` escala los hombros, las caderas, el grosor de las extremidades y la separación de los pies; `h` escala piernas, torso y brazos (0.78 niño … 1.1 alto). Las manos por defecto cuelgan desde `hipY` (no desde una constante fija).
- **Vestuario por capas (`Outfit7`)**: `skirt` (falda que se mueve al caminar), `camo` (camuflaje recortado al torso), `vest` (chaleco con bolsillos), `pressVest` (chaleco PRESS legible), `lanyard` (acreditación). Pelo `wrap` (pañuelo de cabeza caribeño). `Look7.beard` (barba recortada que deja libre la boca).
- **Roles distinguibles (`src/v10/CastV10.tsx`)**: `BUKELE`, `TECHS` ×4 (edad, complexión, altura y bigote/gafas/canas distintos), `WILSON` (solo en sombra o silueta), `soldier`, `police`, `journalist`, `diplomat`, `civilian` (edad, falda/pañuelo, complexión aleatoria determinista), `salvadoran`.
- **Escala real de los vehículos**: helicóptero ≈ 2.3× la altura de una persona, así que `Helicopter s ≈ 3.3 × persona s`. Con una escala menor parece de juguete. Para trabajar sobre el motor, la plataforma se coloca de modo que las manos queden a la altura del pecho (`hand y ≈ -640`).
- **Ciudades densas (`HaitiV10.tsx`)**: filas de casas empaquetadas de atrás hacia delante con solape (`x += w·0.78–1.0`), sin cajas flotantes. La altura base sigue una función de colina; bruma por fila (solo de día); hitos (campanario, bloques), carreteras con postes y cables. La versión nocturna oscurece las casas y enciende ventanas (sin bruma clara, que crea franjas).
- **Noche de alto impacto sin violencia**: civiles en silueta con borde cálido (dos pasadas: `feFlood` cálido desplazado +5,-3 y otra oscura encima), resplandor lejano con `radialGradient` (sin anillos), humo de elipses sin blur y helicóptero lejano con luces.
- **Despacho en perspectiva de dos puntos** (`SetsV10.tsx`): esquina con ventanas a la izquierda (volcán y ciudad al atardecer) y paneles de madera con librería a la derecha, bandera azul-blanco-azul con emblema simplificado. Nunca la caja rectangular.
- **Hangar**: cerchas en arco que se alejan hacia las puertas abiertas con pista y montañas, líneas amarillas y manchas de aceite, armarios rojos, carrete de manguera, extintor y estanterías de repuestos.

### 12.1 V10.1 — desarrollo completo Ep09: lo que funcionó y errores corregidos
- **Audio con etiquetas de TTS**: si el usuario autoriza "corregir el audio", la palabra intrusa se silencia SIN desplazar nada (`volume=enable='lt(t,0.80)':volume=0` + `afade` de 40 ms) → `public/audio/ep09_bukele_clean.wav`. La sincronía de Whisper y de los subtítulos se mantiene intacta. Nunca recortar ni acelerar.
- **Parecido de personas reales**: rasgos de dominio público, sin calcar fotos. Para Bukele: pelo `quiff` (laterales cortos, parte superior hacia arriba y atrás), `beard` + `mustache`, `browK` 1.35 (cejas gruesas), traje oscuro con camisa blanca abierta.
- **Piernas sin inclinaciones raras**: con `hipShift` los pies siguen a la cadera (`hipX * 0.7`) y la pierna libre solo se relaja 6 u. Antes, los pies se quedaban fijos y las piernas se torcían.
- **Gorra `cap` = insignia policial**: nunca en civiles (en su lugar `quiff`/`buzz`). Solo para soldados y policías.
- **Interfaz de red social recreada (`XPost`, Kit09)**: genérica, con nombre y usuario reales solo si el autor está verificado. El texto va SIEMPRE parafraseado y entre paréntesis, con el rótulo "Recreación de la interfaz · texto parafraseado". Al hacerse viral, los iconos laten, sin cifras inventadas. `PhoneCloseUp` la muestra en plano detalle sobre manos `Hand7` (el pulgar escribe con `typing`).
- **Mapas (`SetsV10b` MAP)**: proyección equirectangular `MAP_PROJ(lon, lat)` con costas simplificadas (istmo, Cuba, La Española dividida en Haití y República Dominicana, Jamaica, Puerto Rico, Florida). El país protagonista se resalta. `MapRoute` dibuja un arco con la distancia calculada (≈1.900 km San Salvador–Puerto Príncipe) y la cámara viaja del origen al destino.
- **Personas peligrosas reales (Wilson Joseph)**: solo en silueta con borde frío (`RimSil`) y contexto (ventana con persianas). Afirmaciones suyas con la tarjeta "Sin pruebas"; recompensa con su fuente (`InfoCard`).
- **Operaciones militares**: plano general nocturno lejano (resplandor `radialGradient`, humo, helicópteros diminutos con luces y conos tenues) + `RECREACIÓN ANIMADA`. Las consecuencias, de día y sin personas (ruinas, cinta policial). Nunca táctica ni violencia.
- **Desaparecidos**: vigilia con cuatro marcos vacíos (siluetas genéricas, sin rostros inventados), velas y un familiar que toca un marco. Cierre con cuatro gorras sobre un banco del hangar vacío.
- **Montajes**: pantalla dividida para versiones contradictorias (oficial ↔ silueta, etiquetas «podrían seguir vivos» / «afirma que murieron (sin pruebas)»), mosaico de tres reacciones para "viral" y tríptico publicación/promesa/ruinas.
- **Escenas a revisar antes de entregar**: personajes que entran a cuadro demasiado tarde (comprobar que `x` al 60 % del plano cae dentro de 0–1080) y FG que tapa la acción.
