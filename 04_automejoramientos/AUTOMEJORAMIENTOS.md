# 04 · AUTOMEJORAMIENTOS & RIG MAESTRO v2 (Registro Vivo de Calidad)

> Este documento se actualiza después de cada episodio o prueba para que el estudio 2D evolucione sin repetir jamás un error anterior.

---

## 1. Reglas de Oro Aprobadas (Mantener SIEMPRE)
- **Personajes (`RigV2.tsx`):** Cabezas gorditas ovaladas (`rx > ry`, sin nariz) con *cel-shading* en media luna, pelo por capas con brillos especulares, torso inclinado con barra blanca de brillo especular en el borde izquierdo, manos con bolita, zapatillas blancas.
- **Física real en extremidades (`solve2BoneIK`):** Rodillas y codos doblan con lógica física real anclados a pedales, cuerdas, manillares o suelo; rotación exacta de cabeza/hombros con matriz `rotPt`; letras/parches nunca espejados cuando `flip={true}`.
- **Subtítulos (`Subtitles.tsx` v2):** Cartel/pastilla oscura semitransparente de alto contraste (`rgba(16,14,13,0.86)`) con palabra clave en amarillo dorado (`#ffe047`), ubicados en zona segura (`y = 79.5%`) para **NUNCA tapar rostros ni props clave**.
- **Portadas duales (`03_portadas/`):** Siempre entregar `9:16` (`1080×1920` YT Shorts / FB Reels) + `3:4` (`1080×1440` exacta para la cuadrícula de TikTok).
- **Audio (`01_audios/` + `public/audio/`):** Recortar cualquier palabra residual al inicio (ej. etiquetas leídas por AI Studio), música original libre de derechos con corte seco antes del giro final y normalizado a `-14.5 LUFS`.

---

## 2. Errores Detectados y Soluciones Permanentes (Aprendido en Ep. 01 Robbers Cave)

### Error A — Entornos demasiado geométricos / básicos
- **Qué falló:** Los bosques de pinos triangulares repetidos con gradientes simples se ven planos frente a los personajes y vehículos bien trabajados.
- **Solución obligatoria desde el próximo episodio:**
  1. **NO usar formas primitivas repetidas** (triángulos lisos para árboles, rectángulos vacíos para paredes).
  2. Construir cada escenario en **4 planos reales de profundidad (`<ParallaxLayer>`)**:
     - `depth={0.20}`: Cielo / horizonte atmosférico con luz direccional y nubes/edificios suaves.
     - `depth={0.55}`: Fondo arquitectónico o natural con texturas sutiles (papel pintado, ladrillos, madera con vetas, ventanas con reflejo, muebles, cuadros, lámparas con conos de luz).
     - `depth={1.00}`: Plano principal de personajes, vehículos y props interactivos con sombras de contacto en el suelo.
     - `depth={1.30}`: Elementos desenfocados o siluetas de primer plano pasando suavemente para dar sensación 3D real en 2D.
  3. **Integrar cualquier prompt de estilo gráfico nuevo** que nos pase el usuario directamente en esta guía antes de dibujar el primer frame.

### Error B — Cámara demasiado quieta / zooms tímidos
- **Qué falló:** Keyframes con zooms muy cortos (`1.04 → 1.12`) hicieron que el video se sintiera estático al renderizarlo. **Esto depende 100% de nuestro código en `Camera2D.tsx`**, NO del renderizador de Claude.
- **Solución ya aplicada en `Camera2D.tsx` v2 (Living Camera Engine):**
  1. **`livingDrift` siempre encendido:** Micro-respiración cinematográfica continua en `x`, `y`, `zoom` y `rot` (`±0.45°`) para que **0 frames se queden congelados**.
  2. **Zooms y paneos agresivos obligatorios:** En cada escena alternar planos abiertos (`0.95–1.05x`) con **close-ups reales de impacto (`1.45x–2.0x`)** y paneos rápidos entre personajes al hablar.
  3. **`punches` (`ZoomPunch` con `spring`) y `kicks` (`ImpactKick`):** Golpes elásticos de cámara sincronizados con palabras clave, revelaciones y giros narrativos.
  4. **`<ParallaxLayer>` obligatorio** en todos los escenarios nuevos para que cada movimiento de cámara revele profundidad real.

---

## 3. Estructura Estándar de Carpetas (`MEJORAS/REELS/`)
```text
MEJORAS/REELS/
├── 01_audios/             # Voces limpias y mezclas finales (.wav / .mp3)
├── 02_videos/             # MP4 finales renderizados + DESCRIPCIONES.md (FB Reels, TikTok, YT Shorts)
├── 03_portadas/           # Portadas duales (9:16 YT/FB y 3:4 TikTok)
├── 04_automejoramientos/  # AUTOMEJORAMIENTOS.md (reglas vivas + estilo gráfico + Rig Maestro v2)
├── public/audio/          # Copia activa que lee Remotion al renderizar en local o Claude Cloud
├── src/                   # Motor 2D (Camera2D v2, RigV2, Subtitles v2) y episodios
├── render_cloud.sh        # Script 1-clic para Claude Code Cloud
└── CLAUDE.md              # Reglas de renderizado y calidad para Claude Cloud
```


## Episodio 02 — El Ladrón Invisible (Efecto Dunning-Kruger · Estudio V3)
- **Sistema de entornos `L0–L6` + `MaterialDefsV3`**: Reemplazó fondos planos por texturas vectoriales de época 1995 (papel tapiz verde salvia, ladrillo urbano diurno/nocturno, caoba, piedra caliza bancaria, yeso de interrogatorio, scanlines CRT), conos de luz volumétrica, polvo flotante (`DustMotesL6`) y árboles orgánicos sin triángulos (`OrganicTreeV3`).
- **Living Camera Engine v2 (`Camera2D.tsx`)**: Movimiento continuo (`livingDrift`), `ZoomPunch` elástico con `spring()`, `ImpactKick` y `<ParallaxLayer depth={...}>` en todas las escenas (cero planos congelados).
- **Prop universal `behindDesk` en `CharacterRigV3`**: Cualquier pose (`handsHead`, `holdLemon`, `chinRub`, `holdPaper`) detrás de un mostrador o escritorio oculta piernas y sombra de piso automáticamente (cero piernas flotando sobre muebles).
- **Pupilas con clamp estricto (`±9px / ±7px`)**: Evita que miradas extremas (`lookX = 4`) fusionen la pupila con el borde negro del ojo o desaparezcan detrás de lentes.
- **Limpieza quirúrgica de audio**: Transcripción previa con `faster-whisper` detectó y eliminó 3 etiquetas habladas accidentalmente por Google AI Studio (`"Serio,"`, `"Absorbente."`, `"Excitado."`) antes de sincronizar los 2,512 frames exactos (`83.72s`).
- **Márgenes de seguridad bajo zoom**: Placas, burbujas y títulos calculados para mantener margen interno incluso en el pico máximo de zoom de cámara (`1.14x–1.56x`), y placas de escritorio colocadas siempre por encima de la franja `y = 79.5%` de subtítulos.


## Episodio 04 — Síndrome de Cotard: Mademoiselle X (Sistema V5 · París 1880)
- **Motor Psicológico V5 (`src/v5/`):** Evolución hacia narrativa clínica-histórica y metáforas visuales existenciales sin gore (`HollowSilhouetteMetaphorV5`, relojes suspendidos congelados, vapor de respiración translúcido, cadena lógica sobre premisa falsa, ausencia no gráfica).
- **Ambientación París 1880 (`EnvironmentV5.tsx` + `MaterialsV5.tsx`):** Arquitectura haussmanniana en perspectiva oblicua con techos mansardados, balcones de hierro forjado, adoquines húmedos con reflejos, faroles de gas, carruaje *fiacre*, grabados anatómicos de época, lámparas de aceite con claroscuro real y folio editorial *Archives de Neurologie · 1882*.
- **Actuación Contenida (`RigV5.tsx`):** Parpadeo ultra-lento (`blinkMod = 190`) y párpados serenos en Mademoiselle X para transmitir calma racional inquietante; perfiles reales y planos sobre el hombro rompiendo frontalidad; cuerpo completo en primer plano (`behindFurniture={false}`) para que nunca queden torsos flotantes sobre muebles.
- **Audio O(N) Instantáneo (`tools/mix_ep04_audio.py`):** Sidechain ducking vectorizado con `np.cumsum` (<4 s), música de cámara minimalista en 5 actos, tictac de reloj de bolsillo que se detiene en la eternidad y silencio clínico absoluto en la muerte por inanición.


---

## V6 — MOTOR DE PROFUNDIDAD VISUAL EN 3 CAPAS + CÁMARA NARRATIVA (`Ep05JulianeKoepcke`)
- **Regla estructural obligatoria (`src/v6/DepthStageV6.tsx`):** Toda escena se construye sobre tres planos reales (`DepthBG` `depth ~0.35`, `DepthMG` `depth = 1.00`, `DepthFG` `depth ~1.58`) separados por escala, superposición parcial, contraste tonal (perspectiva atmosférica en el fondo) y **parallax real tanto en paneo como en zoom (`zoomParallax`)**.
- **Integración del personaje dentro del entorno (`src/v6/RigV6.tsx` + `src/v6/EnvironmentsV6.tsx`):**
  - El Rig Maestro conserva su identidad 2D intacta (proporciones, cabeza redonda, cel shading, trazo limpio), pero el personaje ahora **vive dentro del espacio**: los elementos de `DepthFG` (hojas gigantes, troncos oscuros, respaldos de asientos, nubes/lluvia) ocultan parcialmente bordes y base; ondas de agua envuelven tobillos (`inWater`), apoyabrazos anclan la cintura en la cabina, y sombras de contacto fijan los pies al suelo.
  - **Cero fondos planos ni árboles repetidos:** La selva amazónica se construye con capas orgánicas irregulares en neblina, palmeras emergentes en perspectiva atmosférica, troncos curvos con ramas/musgo y túneles vegetales asimétricos.
- **Coreografía de cámara narrativa (`buildNarrativeCam` en `src/components/Camera2D.tsx`):**
  - Easing por segmento (`outCubic` → `linear`) que elimina pausas robóticas entre keyframes.
  - Patrón narrativo por corte: **zoom cerrado al rostro/detalle clave → pull-back medido → recorrido lineal lógico por el frame** siguiendo el orden exacto del guion.
- **Auditoría visual previa con 5 Stills Clave (`Ep05DepthQA5`):** Antes de cerrar las 20 escenas se inspeccionaron los 5 escenarios base y se corrigieron de inmediato las copas circulares del fondo de Panguana, el anclaje de asientos de cabina, la asimetría del túnel del río y la riqueza del dosel aéreo bajo el avión.
