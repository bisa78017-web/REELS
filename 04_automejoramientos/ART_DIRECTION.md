# SHADO CLIPS — ART DIRECTION BIBLE (V3)

> **Estándar:** Cortometraje animado vertical `1080×1920`, `30 fps`, estilo ilustración 2D vectorial profesional con volumen cel-shading, profundidad multicapa (L0–L6) e identidad propia de **SHADO CLIPS**.

---

## 1. Diagnóstico Comparativo (Referencias Objetivo vs. Nuestros Renders Anteriores)

| Dimensión | Estándar Objetivo (Referencias) | Error en Renders Anteriores (Robbers Cave v1) | Regla Obligatoria V3 |
|---|---|---|---|
| **Siluetas & Cabezas** | Óvalos blandos orgánicos (`rx > ry`) con cel-shading suave y contornos vivos. | Formas demasiado geométricas o rígidas en algunos ángulos. | Paths Bézier orgánicos, cero círculos/rectángulos de compás, contornos negros cálidos `#231c18`. |
| **Cabello** | Mechones con volumen, flequillos ondulados y 2–3 trazos de brillo especular. | Casquetes simples o simétricos. | Cabello esculpido en capas (base + mechones + reflejos direccionales). |
| **Expresividad** | Cejas independientes, párpados diagonales, pupilas móviles, asimetría emocional. | Expresiones demasiado simétricas o estáticas. | Biblioteca facial asimétrica + squash & stretch + inclinación de cabeza y torso. |
| **Entornos** | Habitaciones y calles llenas de historia: muebles con volumen, texturas, lámparas con conos de luz, perspectiva en suelos. | Bosques de pinos triangulares repetidos y paredes lisas. | **Environment Engine V1 (L0–L6)**: texturas coherentes, arquitectura 1995–1999, microdetalles narrativos reales. |
| **Iluminación & Profundidad** | Contrastes cálido/frío (ej. TV azul vs. salón cálido), luz focal, sombras direccionales y *parallax*. | Iluminación plana uniforme. | Iluminación por atmósfera (7 paletas) + conos volumétricos + `<ParallaxLayer>` multicapa. |
| **Cámara & Ritmo** | Planos generales, medios, primeros planos, sobre el hombro, paneos suaves y zooms narrativos. | Zooms tímidos (`1.04 → 1.12`) que se sienten estáticos. | `Camera2D v2` con `livingDrift`, acercamientos reales (`1.45x–2.0x`) y cambios motivados cada 2–4 s. |

---

## 2. Paletas Ambientales Oficiales — Ep. 02 *El Ladrón Invisible (1995–1999)*

1. **Banco (Exterior & Interior — Escenas 01, 03, 04):**
   - Dominantes: Azul grisáceo pizarra (`#6b7d8c`), piedra caliza beige (`#e6dccb`), madera caoba/nogal (`#7c4e2d`), latón dorado (`#d4a644`) y luz natural de mediodía (`#fff7e2`).
   - Segundo banco (Escena 04): Arquitectura diferenciada (ladrillo rojizo/terracota `#a85844`, toldo verde oscuro `#2b5c46`, cristal azulado `#8db6cc`).
2. **Pittsburgh, abril 1995 (Escena 02):**
   - Puentes de acero amarillo icónicos (`#e8b828`), río azul acero (`#4a738f`), ladrillo industrial ocre/gris, bruma atmosférica azul-cálida en capas L0–L1.
3. **Apartamento de Wheeler (Escenas 05, 06, 07):**
   - Papel tapiz verde salvia envejecido (`#9ab3a2` con rayas/patrón sutil), madera marrón cálida (`#8a5a36`), crema retro (`#f3ebd8`), luz colgante amarilla cálida (`#ffe294`) y verde-amarillo vivo del limón (`#f5dc3b`).
4. **Salón Nocturno / Noticias TV CRT (Escena 08):**
   - Contraste cinematográfico: luz azul fría radiante del televisor CRT (`#5db7f5` / `#1e3a5f`) contra lámpara de mesa ámbar cálida (`#ffbe6b`) sobre salón oscuro (`#24293b`).
5. **Arresto Nocturno Urbano (Escena 09):**
   - Noche azul profundo (`#161e36`), ladrillo nocturno (`#4d3438`), farola cálida, y **destellos alternos rojos (`#e53935`) y azules (`#2979ff`)** reflejados en el pavimento húmedo y en el rostro incrédulo de Wheeler.
6. **Sala de Interrogatorios (Escena 10):**
   - Gris azulado desgastado (`#536270` / `#3b4652`), mesa metálica fría (`#8e9aa6`), **cono de luz focal superior** dramático cayendo justo sobre Wheeler y las fotos impresas.
7. **Universidad de Cornell & Despachos / Aula (Escenas 11–15):**
   - Granate académico (`#7a2632`), madera noble (`#7d4e2d`), verde oliva pizarra (`#355240`), crema pergamino (`#f2e9d5`) y luz otoñal/tarde cálida por ventanas altas.
8. **Infografías & Cierre Dunning-Kruger (Escenas 16–18):**
   - Azul académico profundo (`#1a2b4c`), dorado/amarillo contraste (`#ffd54f`), blanco limpio (`#ffffff`), coral/rojo para sesgo (`#e05344`) y verde esmeralda para habilidad real (`#3aa675`).

---

## 3. Reglas de Ambientación Histórica (EE. UU. 1995–1999)
- **Permitido y obligatorio:** Televisores CRT voluminosos con botones físicos y antenas/cintillo VHS/noticias 90s, cámaras Polaroid instantáneas analógicas, teléfonos de cable espiral, monitores CRT beige en escritorios, periódicos impresos, coches sedán cuadrados de los 90, archivadores metálicos, relojes de pared analógicos.
- **PROHIBIDO:** Smartphones, pantallas planas ultradelgadas, laptops modernos, UI minimalista contemporánea o autos modernos.
