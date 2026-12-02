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

## 12. Aprendizajes de producción del EP11 (episodio completo, 29 planos)
### Consistencia de personaje entre edades
- Ancla de identidad = **piel + pelo (forma y color) + color firma** (azul polvoriento). La edad la cambian la cara (`Look7.child`), `headK` y `body`; la ropa cambia por época (jersey / pijama / sudadera) pero mantiene el color firma. Nunca cambiar el tono de piel ni el peinado entre edades.
- Escala relativa niño/adulto ≈ 0,7 de `s` (niño de pie s 0,62–0,72 junto a adultos de s 0,86–0,94).
- Padres con edad legible: `headK` 0,9–0,92, barba corta en el padre y ropa de casa. Cada uno tiene su gesto: el del padre, mirar el móvil; el de la madre, el paño de cocina y los hombros tensos.
### Transiciones temporales y match cuts (recetas)
- **Disolución de rostro adulto → rostro infantil con el mismo encuadre** (C04): dos `S8` apilados en un `AbsoluteFill`, opacidad cruzada de 1 s solo durante el cruce (fuera de él se pinta uno solo). La cámara del niño empieza con el mismo `zoom` y la misma posición en pantalla que la del adulto y después se abre.
- **Ojo del niño → ojo del adulto** (C16 → C17): el plano del niño termina con un empuje a `zoom` 3,2 sobre su ojo (en el silencio de la etiqueta silenciada) y el del adulto empieza a `zoom` 3,1 sobre su ojo y se abre a la reunión. Fundido de 6 fotogramas.
- **Misma ventana, luz que cambia** (C24): el niño en la ventana del hogar; con «no determina», el set `HOME_DUSK` se funde en `HOME_DAY` (mismo encuadre, dos `S8`). El cambio de luz cuenta el giro sin texto.
- **Objeto puente**: el coche rojo aparece en el regazo del niño (C04), en la alfombra (C05), en la habitación (set) y en el cierre (C29).
- **Dos versiones de un mismo recuerdo** (C09 abrazo / C10 «no»): mismo sillón, mismo encuadre, luz cálida o violeta, transición `flash` para la cálida y `cut` seco para la fría. La impredecibilidad se entiende por la repetición del encuadre.
### Actuación infantil
- Cuerpo pequeño y expresivo: hombros arriba (`shrug` 16–20) para el miedo, manos al pecho (`fist`) al asustarse, peluche apretado, manta hasta la nariz (`KidQuilt quiltY`), mirada hacia arriba a los adultos (`look y` −14 a −18), ojos húmedos (`wet`) al buscar consuelo.
- Sacadas rápidas para «observarlo todo» (C12): un objetivo nuevo cada 13 fotogramas y alternando `headFlip` (puerta, cocina, padre).
- Respiración contenida mientras pasan los pasos: `breathe(depth × (1 − 0,8·passing))` y sin parpadeo mientras la sombra cruza.
- Caída: rotación del grupo alrededor de los pies (70° en 6 fotogramas) más una sacudida de cámara; después, sentado en el suelo (`floorPose`) agarrándose la rodilla.
### Hipervigilancia sin terror
- La habitación sigue siendo acogedora. Lo inquietante es la atención: la sombra de los pies bajo la puerta (`bgExtra`), la rendija que se oscurece, la puerta que se cierra (panel que tapa la rendija y la cuña de luz) y voces amortiguadas (ruido 180–700 Hz modulado por sílabas). En la mezcla la música casi desaparece de 41,5 a 47 s: los pasos son pisadas graves amortiguadas (70 Hz + clic de madera) y quedan unos 10–17 dB por encima del fondo en 50–200 Hz.
- Sin violencia: el «grito» es una madre agobiada (mano en la frente y palma abierta de «ahora no») y el niño que se frena. Si un brazo levantado puede leerse como golpe, rehacer el gesto.
### Metáfora de las emociones propias (C21)
- Cada mensaje del móvil emite una onda de color (naranja, violeta, verde) y su cara responde a cada una; después sale de su pecho una onda azul pequeña y tenue que él no mira. Son círculos baratos, sin filtros (`Ripple`).
### Integración física (corrección importante)
- Los sets horneados están en una capa con `bgDepth` 0,88: al mover la cámara se desplazan respecto a los personajes. **Cuando un personaje toca un mueble horneado (sillón, sofá, cama), el plano usa `bgDepth={1}`** y la profundidad la da el primer término. `seatY(seatTop, s)` coloca las caderas sobre el cojín. Asientos medidos: sillón del hogar 1400, sofá dorado 1310, sofá del salón del EP10 1300, cama del EP10 ≈1390, sillones de terapia (en la capa media) `y − 180·s`.
- Las manos nunca quietas: `sway(f, seed, amp)` suma una deriva lenta a los objetivos de las manos; además, cada plano usa gestos distintos (sostener, señalar, puño, abierta, relajada) según la intención, nunca la misma postura de manos dos planos seguidos.
### Reutilización
- El EP11 reutiliza cinco sets del EP10 (cocina en dos luces, habitación, salón, café) para la vida adulta y añade seis sets V12. Coste: 29 planos con 11 sets horneados.

## 13. La habitación como personaje (Ep12, V12 — validación)
- **Un solo set horneado + capas vivas baratas** (`src/v12/RoomV12.tsx`): la estructura (paredes, estantería, escritorio, puerta, cama sin manta, ventana vacía) se hornea una vez. Encima, en `bgExtra`, va `Daylight tod curtain` (cielo por hora con ciudad y ventanas encendidas de noche, sol, haz de luz que se desplaza con la hora, cortinas con pliegues que se abren de 0 a 1). Después `RoomClock hour` (agujas), `Lamps` (degradado radial, sin filtros), `Mess level` (desorden de 0 a 3: ropa en la silla, tazas, caja de comida, ropa en el suelo, lista de tareas con casillas, vaso de agua) y `DoorOpen`. En `overlay` va `DayGrade tod curtain warm` (multiply por hora; con las cortinas cerradas oscurece más). El *timelapse* sale de animar `tod` y `hour`.
- `Glow` (filtro horneado) **no funciona en capas vivas** porque su filtro solo existe en el SVG horneado: usar `RGlow` (degradado radial).
- **Cuerpos en la cama** (`src/v12/BedV12.tsx`): `LyingPerson` = rig de pie rotado −90° alrededor de la cadera, con la cabeza contrarrotada (`headTilt` ≈ 68) para que la cara se lea sobre la almohada. `Blanket` se dibuja ENCIMA del cuerpo: su `top` es la superficie sobre el cuerpo, con bultos de pecho (respira), cadera y rodillas, y cae por el lateral del colchón. La mano visible es `PhoneHand`, con manga del color de la sudadera y puño; la luz del móvil es un `RGlow` frío sobre la cara.
- **Metáfora de la rumiación** (original): copias translúcidas de él caminan el mismo bucle alrededor de la alfombra (elipse con escala por profundidad; las de atrás se dibujan antes que él) sobre un **surco gastado** en la alfombra. Él, sentado al borde de la cama con las manos juntas ante la boca, se mira dar vueltas.
- Errores a evitar: los antebrazos se cruzan en X si las muñecas quedan por encima de los hombros o delante de la cara (usar alturas de barbilla o pecho); los brazos que alcanzan algo deben quedar por debajo de la cara; la ropa del suelo necesita pliegues y mangas o se lee como un agujero.

## 14. Aprendizajes de producción del EP12 (30 planos en una habitación)
- **Variedad dentro de un solo espacio**: el mismo set horneado filmado desde distintas distancias y encuadres. Hay primer plano en la almohada, general con espacio negativo, detalle del reloj (`zoom` 3,6 sobre la esfera), inserto del teléfono en mano (`PhoneHand` s 2,6 con `ChatScreen`), plano del escritorio de perfil, puerta en contrapicado y **cenital** (`BEDTOP`). Además, dos sets pequeños (baño desde el espejo y cama desde arriba) rompen la monotonía sin salir de casa.
- **Cenital barato**: la vista frontal del rig (`StandingPerson` sin rotar) es exactamente una persona tumbada boca arriba vista desde el techo. Basta un set de la cama desde arriba, una manta rectangular con pliegues en la capa media y `TopHand` para la mano visible. La luz de la ventana cruza la cama con `TopLight`.
- **El día que desaparece** (`D15`): encuadre fijo, `tod` de 0,32 a 0,93 en 6,6 s, el reloj gira y las lámparas se encienden al anochecer. La postura salta entre 4 estados cada ~1 s (cama, borde, móvil, cama) mientras la luz fluye continua. Esa contradicción visual (cuerpo a saltos, luz continua) comunica «inactivo pero agotado».
- **El círculo** (`D19`): el plano arranca en el encuadre exacto del gancho (D01), se abre, la noche rueda hacia otro amanecer (`tod` 0,96 → 1,27, con módulo 1) y vuelve **al mismo encuadre**. Cambian los mensajes acumulados (insignia), el desorden y las cortinas, más cerradas.
- **Match de inserto** (D11 / D26): mismo encuadre del teléfono en la mano. En el primero escribe, borra y cierra; en el segundo responde y envía. La diferencia es el arco.
- **Activación conductual sin «productividad»**: cada paso tiene su pausa (respiración antes de la cortina en el silencio de 106–110 s), la habitación sigue a medio ordenar al final (`Mess` 1,2: la ropa sigue en la silla) y el plan es corto (5 casillas). Evitar transformaciones instantáneas.
- **Luz como emoción**: `DayGrade` (multiply por hora) + oscurecimiento extra con las cortinas cerradas + `warm` para la recuperación. El giro («Pero hay algo interesante») es una barra de sol que entra por la rendija y le da en la cara.
- **Integración**: escritorio = `DeskChair` en la capa media (asiento a 1560 − 238·s), persona sentada de perfil hacia la mesa, manos a la altura del tablero; papel sobre la mesa = `ListPaper` con `scale(0.5, 0.16)` (plano, no de pie); manta en los hombros = dos solapas abiertas por delante (`BlanketCape`), no un rectángulo.
- **Rendimiento**: 30 planos con 3 sets horneados (más 5 capas vivas baratas). Benchmark del plano más pesado (bucle con 3 fantasmas filtrados) ≈ 0,2 s/fr con bundling.

## 15. Actuación entre dos personajes (Ep13, V13 — validación)
- **La cercanía se cuenta con ojos, inclinación y manos, no con la cámara** (`src/v13/DuetV13.tsx`). `lookAt(cabezaA, cabezaB, avert)` da el vector de mirada hacia el otro y lo mezcla con «apartar la vista». `evasiveGaze` sostiene el contacto, lo rompe y vuelve solo en miradas breves. `toBody(puntoMundo, persona)` convierte un punto del mundo (la mano del otro, un hombro) en objetivo de IK: así una mano LLEGA de verdad a la otra. `leanTo` inclina hacia el compañero o en contra.
- **Contradicción en un solo plano** (banco de la azotea): ella se inclina (`lean −0.8`) y su mano llega a la de él; el cuerpo de él se queda (mano quieta, hombros arriba), pero la cabeza y los ojos se van a la ciudad. La distancia emocional se ve aunque estén físicamente juntos.
- **A un brazo de distancia** (recuerdo infantil): el padre apoya la mano en el HOMBRO del niño (nunca en el cuello o la nuca) con el brazo estirado, mientras el niño estira los suyos por debajo hacia su cintura. Cara del padre: incómoda y preocupada, no enfadada. Es un límite físico, no una agresión.
- **Distancia como profundidad**: calle con punto de fuga (`STREET_DUSK`, `streetScale(yPies)`). Ella camina hacia la luz como silueta a contraluz (`RimSil`), pequeña y lejana; él en primer plano, a escala 1,15, con la mano a medio levantar.
- **Bancos y sentados de frente**: no dibujar un tablón delante de las piernas (los muslos van sobre el asiento; el borde queda por debajo de las rodillas).
- **Recortes de audio para verificar**: `ffmpeg -i in.wav -ss A -to B out.wav` (búsqueda en la salida). La búsqueda en la entrada falló con un WAV de 24 kHz. Para corregir una palabra mal pronunciada sin regenerar la voz, injertar la misma palabra dicha bien en otro punto del audio, con la misma posición en la frase, el nivel igualado y fundidos de 8 ms, sin mover lo que sigue.

## 16. Aprendizajes de producción del EP13 (guion original, 26 planos)
- **Un objeto-personaje como metáfora**: la sudadera de la serie se convierte en coraza. `Look7.hoodUp` levanta la capucha y aprieta los cordones (E18: «mostrarse vulnerable»); se la baja al amanecer (E19: «Sin embargo…»). El cambio de `Look` se hace en el fotograma en que las manos llegan a la cabeza (las manos tapan el corte). Metáfora original, ligada a la identidad del protagonista y sin efectos.
- **Rimas visuales antes y después**: el mismo chat (escribe y borra en E03 → escribe y envía en E20), las mismas cajas (rechaza la ayuda en E12 → cargan una caja juntos en E21), el mismo banco (retira la mano en E06 → sostiene la mirada en E22). El cambio se ve en la diferencia entre dos planos casi iguales.
- **Actuación a dos — recetas**: (1) mirada robada: él la mira cuando ella ríe hacia la ciudad, ella se gira y él aparta la vista (E05); (2) la mano que llega y la mano que se va: `toBody` lleva la mano de ella a la de él, y en «te alejes» la de él se desliza fuera (E06); (3) la pregunta personal en el café: ella se inclina y él saca el móvil y se echa atrás (E13); (4) la despedida fingida: saludo casual y sonrisa falsa, la puerta se cierra y la cara cae (E14); (5) la última tarde: ella espera una palabra, a él se le abre la boca y se le cierra, ella sonríe triste, le toca el brazo y se gira (E24).
- **Presente y recuerdo**: el pasado lleva `PastGrade` (tinte violeta en modo color + viñeta). El cierre parte del presente (solo en la calle, con el mensaje enviado) y vuelve a la última tarde. Los fundidos rostro adulto ↔ rostro infantil con el mismo encuadre (E08, E11) calculan la posición de la cabeza de cada personaje para que caigan en el mismo punto de pantalla.
- **Cierre sincronizado con la última frase**: la mano sube en «que se quedara» (96,6 s), baja en «terminaste actuando» (97,9 s); primer plano final con los labios que se entreabren y se cierran (99,0–99,7 s); última nota de piano en «se fuera».
- **Mezcla**: sus pasos alejándose bajan de nivel paso a paso; la música baja en «Finge que no le importa» y en la última frase.
- **Exportación**: nunca `-shortest` al unir vídeo y mezcla (perdía el último fotograma). `render_segments.sh` usa `apad` + `-t` con la duración exacta del vídeo.
