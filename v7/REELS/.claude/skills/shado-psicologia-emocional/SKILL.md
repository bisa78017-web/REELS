---
name: shado-psicologia-emocional
description: Producción de episodios SHADO CLIPS de la categoría PSICOLOGÍA EMOCIONAL Y COMPORTAMIENTO HUMANO (cortometraje 2D íntimo, actuación emocional, iluminación psicológica, pensamientos visualizados). Activar junto a shado-clips-2d-reels cuando el episodio trate emociones, relaciones o conducta humana (Ep10 en adelante).
---

# SHADO CLIPS · Psicología emocional (motor V11, sobre V7–V10)

Base técnica: la skill principal `shado-clips-2d-reels` (rig, sets horneados, render por segmentos). Esta skill añade el lenguaje del cortometraje psicológico. Episodio de referencia: `src/videos/ep10_psico/`.

## 1. Principios narrativos
- El espectador debe RECONOCERSE: situaciones cotidianas (cocina, habitación, cafetería, calle), no símbolos abstractos sueltos.
- Una sola ubicación puede cargar el arco emocional cambiando solo la LUZ (Ep10: la misma cocina en azul grisáceo al principio y en ámbar dorado al final). La consistencia espacial refuerza la identificación.
- Contenido divulgativo, no diagnóstico. No convertir silencio, introversión o humor en pruebas de trauma o trastorno. No añadir afirmaciones clínicas que no estén en la narración. Evitar sugerir que todas las personas alegres sufren.
- Nada de resoluciones milagrosas: el final muestra un primer paso (decir "una parte").

## 2. Protagonista (identidad visual)
- Silueta propia, legible con cualquier luz: `ELIAN` (`src/v11/CastV11.tsx`) lleva sudadera azul polvo con capucha y cordones (`Outfit7.hood`, `HoodV11`), pelo `tousled` y zapatillas blancas. Mantener vestuario y peinado en TODOS los planos.
- Coprotagonista (`CLARA`) con paleta cálida neutra (cárdigan avena) para contrastar en los dos-planos.
- Los amigos tienen siluetas distintas (complexión `body`, peinado, color), nunca clones.

## 3. Microexpresiones (`Head7`, `Expr`)
- Nuevas: `smile` (párpado 0.24, arrugas de pómulo), `laugh` (ojos entrecerrados 0.55, boca abierta con dientes y lengua), `fakeSmile` (boca sonriente + cejas interiores levantadas: la contradicción de «No pasa nada»), `hesitant` (boca entreabierta pequeña, cejas en tensión: "quiero hablar"), `hurt` (labios apretados, comisuras hacia abajo, cejas interiores muy altas).
- Gramática: duda = `hesitant` → `hurt`, cabeza que baja y hombros que suben con `shrug`. Esconder = `fakeSmile` con la mirada que se escapa. Escuchar = `listen` + inclinarse hacia delante (`fwd`).
- Parpadeo orgánico `blinkOrganic(f, seed, sad)`: intervalos irregulares por personaje, dobles parpadeos ocasionales y párpados más lentos con tristeza. Nunca `blinkAt` mecánico en primeros planos.
- Mirada sacádica `gaze(f, seed, base, amp)`: fija y salta. Mirar al objeto o a la persona relevante, no a cámara.

## 4. Lenguaje corporal (`src/v11/ActingV11.tsx`)
- `seatPose({ lean, fwd, slump, shrug, breath, wrL, wrR, headTilt, gestL, gestR })` construye una pose sentada desde intenciones (codos por IK). La mayoría de las escenas íntimas ocurren SENTADAS a una mesa, en la cama o en un sofá.
- Respiración `breathe(f, seed, rate, depth)`: ansiedad = rápida y profunda; tristeza = lenta; risa = rápida con `shrug`.
- Manos que interactúan con objetos: taza sujetada con las dos manos (`gestL/gestR: 'hold'`), manos que se cierran (`fist`), manos abiertas al confesar (`open`), mano que tapa la boca al reír.
- Contraste persona divertida / soledad: el mismo personaje en dos estados de energía (risa con `laugh` + `breathe` rápida → sentado al borde de la cama con `slump` y `fwd`).

## 5. Iluminación psicológica (paleta)
- Azul grisáceo = introspección (cocina de noche, lámpara colgante fría). Azul oscuro = pensamientos nocturnos (habitación, ventana con lluvia, luz de calle azul en el suelo). Violeta desaturado = conflicto interior (palabras imaginadas en `#b8a8e8`). Naranja cálido = conexión (cafetería con bombillas y halos). Ámbar suave = comprensión y esperanza (cocina al atardecer, sol en la ventana, haz cálido).
- El grade se hornea en el set (`rect` multiply con opacidad 0.06–0.25) y no en vivo. El tinte `Shot.tint` NO se usa (es opaco).
- Contraluz para escucha y distancia: `RimSil` (borde frío o cálido) para el hombro en primer plano en los planos sobre el hombro.

## 6. Pensamientos visualizados (elegante, no saturado)
- `Ghost`: copia translúcida y fría (`feColorMatrix` + opacidad 0.3–0.45, sin blur) del protagonista "más valiente" hablando y de la otra persona escuchando, en el espacio oscuro de la habitación.
- `ThoughtWord`: 2–3 fragmentos como máximo, en cursiva serif, que aparecen, derivan 20–30 px y se disuelven (60–90 fotogramas). Frases incompletas («necesito decirte algo…», «me dolió cuando…», «no es que…»).
- Superponer lo mental y lo real en la MISMA composición; evitar acumular efectos.

## 7. Cámara y montaje íntimos
- Planos sobre el hombro (hombro en silueta en FG), primeros planos de 1.3–2.0 de zoom con microempuje lento (≤10 % en 4 s), dos-planos a través de una mesa, espacio negativo para la distancia emocional.
- Cada movimiento con intención; nada de zoom automático. Las transiciones son fundidos y cortes; un fundido a negro para silencios importantes.

## 8. Sonido emocional
- La narración manda. Piano suave y pads discretos; la música baja en el momento central («No pasa nada») y deja silencio.
- Ambientes: lluvia y habitación (noche), murmullo y tazas (café), nevera y reloj (cocina), pasos en la calle.
- **Etiquetas de TTS leídas en voz alta** (p. ej. «Serio, reflexivo», «Empático, sincero», «Reflectivo, heartfelt»): avisar al usuario, proponer silenciarlas en su sitio (sin desplazar nada) y no tocar el audio sin autorización.

## 9. Rendimiento
- Fondos horneados con variante desenfocada (`blur` 14) para el foco selectivo. Las figuras imaginadas usan filtros de color baratos (sin blur). La risa y la respiración son pose procedural, no fotogramas extra.
