# SHADO CLIPS — CINEMATIC RULES & VISUAL QA (V3)

## 1. Dirección de Fotografía y Cámara Viva (`Camera2D v2`)
- **Variedad obligatoria de planos:** Alternar planos generales de establecimiento (Pittsburgh 1995, Cornell), planos medios (cocina, despacho), primeros planos (Wheeler confiado, Dunning analítico), primerísimos primeros planos (ojos incrédulos en interrogatorio, gotas de limón), planos detalle (Polaroid en blanco, pantalla CRT, lápiz marcando examen) y sobre el hombro.
- **Movimiento motivado (CERO estática, CERO zooms sin sentido):**
  - `livingDrift` sutil siempre encendido para que ningún fotograma se congele.
  - Acercamientos progresivos y paneos laterales con `<ParallaxLayer>` en escenas de descubrimiento o tensión.
  - `ZoomPunch` elástico solo en giros o énfasis claros (flash de cámara, reconocimiento en TV, "Pero si me puse el jugo", percentil 62 vs. 12).
- **Cambios visuales:** Renovación visual motivada por el audio cada `2–4 s` aproximadamente (cambio de plano, reacción facial, entrada de objeto o cambio de luz).

## 2. Mapeo Emocional de Etiquetas del Guion
- `<tense>`: Encuadres cerrados, sombras marcadas, movimiento contenido, luz contrastada.
- `<intense>`: Alto contraste, énfasis visual rápido, gestos contundentes.
- `<calm>`: Composición equilibrada, paneos suaves, respiración ambiental.
- `<curious>`: Acercamientos lentos hacia detalles/objetos clave y gestos inquisitivos.
- `<whispers>`: Reducción ambiental, luz focal íntima, acercamiento al rostro o al secreto, bajada/pausa sonora.
- `<upbeat>` / `<excited>`: Ritmo ágil, contrastes luminosos cálidos, squash & stretch expresivo.
- `<surprised>`: Reacción facial/corporal exagerada (cejas arriba, pupilas dilatadas, golpe de luz/cámara).
- `<thoughtful>`: Pausas visuales limpias, metáforas ilustradas y cierre reflexivo amplio.

## 3. Subtítulos Dinámicos (`Subtitles.tsx` v2)
- Español claro, tipografía sans serif redondeada gruesa, texto blanco con palabras clave en amarillo (`#ffe047`), sobre **pastilla/cartel oscuro de alto contraste** (o contorno oscuro potente) respetando las áreas seguras de TikTok, Reels y Shorts (`y ≈ 79.5%`, máximo 2 líneas, **NUNCA tapar rostros, manos ni datos clave**).

## 4. Protocolo Visual QA (Fases A–H)
- **Fase A:** Inspección de sistemas, audio y referencias.
- **Fase B:** Diseño de personajes (Rig V3) y escenarios clave (Environment Engine V1).
- **Fase C:** Stills piloto de los 5 escenarios estrella: **Banco, Apartamento, Interrogatorio, Despacho Universitario y Aula**.
- **Fase D–F:** Auditoría visual estricta del `1` al `10` en 8 criterios (*Diseño ambiental, Profundidad, Expresividad, Composición, Iluminación, Coherencia artística, Originalidad, Claridad narrativa*). **Meta mínima: `8.5/10`**. Corregir cualquier fallo antes de pasar al storyboard completo.
- **Fase G–H:** Construir las 18 escenas completas + hoja de contacto completa -> aprobación visual del usuario **ANTES** del render en Claude Cloud.
