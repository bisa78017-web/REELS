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

## 10. Aprendizajes de producción (Ep10, cortometraje completo)
- **Lip-sync con la voz real**: `python3 -I tools/voice_env.py <voz.wav> <frames> <out.ts> <NOMBRE>` genera una envolvente RMS por fotograma (0..1). En la escena: `talk={lip(globalFrame, a, b)}` solo dentro de la ventana de la frase dicha por el personaje (`G(f, t0)` = f + round(t0·30) − 6 por el fundido de entrada). Úsalo SOLO en las frases en primera persona («No pasa nada», «No sé cómo explicarlo…»); el resto del tiempo la boca descansa.
- **Cuello / cabeza (definitivo)**: capucha trasera `HoodBackV11` dibujada ANTES de `NeckV9` (el cuello sale del hueco oscuro de la capucha) + `HoodV11` doblada con cordones DESPUÉS del cuello del torso; cabeza un poco menor (`Look7.headK` 0.88) y cuerpo más alto (`body.h` 1.08) = adulto joven, no niño. Versión adolescente del mismo personaje en recuerdos: `headK` ≈ 1.02, `body` 0.86/0.88, otra prenda (sin capucha).
- **Recuerdos**: mismo set horneado + overlay `Memory` (rect `mix-blend-mode: color` violeta 0.28 + multiply + viñeta radial) — barato y coherente; un fundido a negro (`dip`) al entrar y salir de cada bloque emocional.
- **Reflejo en la ventana** (contradicción interior/exterior): copia del personaje con OTRA expresión (`hurt`) dentro de un `clipPath` del cristal, pasada por `Ghost` y con un rect oscuro detrás; animar su opacidad (0.36→0.64) como "rack focus" emocional.
- **Palabras que se disuelven** al tener a la persona delante: `<text>` con opacidad ↓, deriva ↑ y `letterSpacing` ↑.
- **Escribir y borrar un mensaje**: barra de texto en la pantalla del móvil que crece (4 fr/carácter) y se borra al doble de velocidad; el móvil acaba boca abajo (`front` cambia a un rectángulo plano) + golpe sordo en la mezcla.
- **Risa en grupo**: `expr 'laugh'`, `breathe` rápida y profunda, cabeza hacia atrás con `|sin|`, una mano a la boca/pecho; cada amigo con fase distinta.
- **Mezcla** (`tools/mix_ep10_audio.py`): piano de ataque suave (filtrado ≤3,2 kHz) + pads; tono por bloque (La menor → Fa menor recuerdos → Re menor noche → casi nada en «No pasa nada» → Do mayor café → Fa/Do mayor final); caídas extra de −9 dB bajo las dos frases clave; reloj de pared (tic cada 1 s) para el tiempo que pasa en silencio.
- **Rendimiento**: 21 planos, 6 decorados horneados (+ variante desenfocada), ≈0,15 s/fotograma con bundling (preview 15 s en 98 s).

## 11. Infancia y vida adulta del mismo personaje (Ep11, V12)
- **Versión infantil sin rig nuevo**: `Look7.child = true` cambia solo la cara en `Head7` (mandíbula más redonda `FACE_CHILD`, ojos ~18 % mayores y más bajos, nariz al 70 %, boca al 80 %, cejas al 70 %). Proporciones: `headK` 1.16 + `body {w:0.84, h:0.74}` y escala `s` ≈ 0.7–0.8 de la del adulto (≈ 0.6–0.65 de su altura). Identidad constante: mismo tono de piel, mismo pelo `tousled` y color, y el **azul polvoriento** como color firma (jersey de niño ↔ sudadera de adulto). Pijama propio para las escenas nocturnas (`ELIAN_KID_PJ`).
- **Padres no villanos**: madre con gesto ambiguo (una mano que se acerca a medias, la otra ocupada con el paño de cocina) y padre presente pero absorto (mirada al móvil o a la tele). La incertidumbre se cuenta con la espera del niño, no con gritos ni violencia.
- **Hipervigilancia infantil**: niño sentado en la cama, peluche apretado, mirada fija en la puerta; luz cálida del pasillo por la rendija y bajo la puerta; la sombra de los pies pasa por esa franja (`bgExtra`, dos elipses que cruzan) y la rendija se oscurece al pasar alguien. Cero recursos de terror: la habitación es acogedora (estrellas, dibujos, lamparita), lo inquietante es la atención del niño.
- **Hogar habitado**: `PhotoFrame` (boda, bebé, playa, los tres, el niño), `Toys` (bloques, coche rojo, osito, dibujo y ceras), manta de ganchillo, papel pintado, tele antigua, lámpara con flecos, puerta a la cocina iluminada. El mismo set en dos luces (`HOME_DAY` ámbar con rayos de sol / `HOME_DUSK` violeta) cuenta el afecto y la incertidumbre sin cambiar de lugar.
- **Objeto puente entre edades**: el coche rojo de juguete aparece en la alfombra de la infancia, en la habitación de noche y en la estantería del adulto (junto a su foto de niño). Sirve para los match cuts y para el cierre.
- **El niño interior en el cierre**: la versión infantil se dibuja con opacidad 0.6 y un halo cálido (sin filtros) jugando tranquilo en la alfombra mientras el adulto conversa; se lee como recuerdo y no como un hijo. `Ghost warm` existe para variantes más etéreas.
- **Posturas**: `floorPose` (en `ValidationV12`) = `seatPose` con el torso bajado al suelo y las rodillas abiertas, para niños sentados en la alfombra. En sofás, la `y` del personaje debe dejar las caderas sobre el cojín (si no, parecen sentados delante del sofá).
- **Subtítulos**: el generador evita cortar tras palabras débiles (artículos, preposiciones, «y», «no», «puede») y no separa pares como «apego desorganizado» o «emociones ajenas».
- **Herramienta**: `scripts/render_stills.mjs` NO sobrescribe stills existentes; borra la carpeta antes de re-renderizar.
