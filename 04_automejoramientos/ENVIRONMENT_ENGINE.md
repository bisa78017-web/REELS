# SHADO CLIPS — ENVIRONMENT ENGINE V1 SPECIFICATION

> **Prioridad Máxima:** Ningún escenario es un mero fondo plano. Todo entorno cuenta la historia del lugar, la época (EE. UU. 1995–1999) y el estado emocional del personaje.

---

## 1. Arquitectura Obligatoria de 7 Capas (L0 – L6)

Cada escena se ensambla explícitamente con estas 7 capas combinadas con `<ParallaxLayer>`:

- **L0 — Atmósfera, cielo y luz ambiental (`depth: 0.15`):** Gradientes atmosféricos realistas, nubes suaves, bruma lejana, tono de hora del día (mediodía, tarde cálida, noche urbana).
- **L1 — Arquitectura, paisajes y objetos distantes (`depth: 0.35`):** Skyline de Pittsburgh, puentes amarillos, río, edificios vecinos, campus de Cornell a lo lejos.
- **L2 — Estructura principal del entorno (`depth: 0.65`):** Paredes con texturas SVG (`<pattern>` de papel tapiz envejecido, ladrillo con mortero, molduras, zócalos, ventanas con reflejo diagonal, suelo con baldosas/tablas en perspectiva convergente).
- **L3 — Mobiliario y elementos narrativos (`depth: 0.85`):** Mostradores bancarios, nevera 90s, televisor CRT, escritorios universitarios, pizarras, estanterías llenas de libros, archivadores, lámparas, relojes analógicos.
- **L4 — Personajes y objetos interactivos (`depth: 1.00`):** Rig Maestro V3 + sombras de contacto reales + props interactivos (limón, cámara Polaroid, foto en blanco, billetes, carpetas, exámenes).
- **L5 — Elementos cercanos a cámara (`depth: 1.28`):** Siluetas suaves en primer plano (esquina de columna, hoja/rama, borde de monitor, hombro en plano sobre el hombro, respaldo de silla, marco de cámara de seguridad) que potencian el *parallax*.
- **L6 — Sombras, iluminación, partículas y efectos atmosféricos (overlay):** Conos volumétricos de lámparas, luz azul de TV CRT, destellos rojo/azul de patrulla, motas de polvo flotando, reflejos de cristal, destello de flash fotográfico y viñeta cinematográfica.

---

## 2. Microdetalles Narrativos & Materiales (`MaterialTextures`)
- Patrones SVG reutilizables: papel tapiz retro con textura suave, ladrillo 90s con variación cromática por pieza, baldosas de mármol/banco en perspectiva, madera con vetas, pizarra con manchas de tiza, rejilla de lámpara fluorescente/interrogatorio.
- Microdetalles con propósito (nunca aleatorios): interruptores de luz, enchufes, cables enrollados de teléfono/TV, relojes analógicos, carpetas rotuladas, papeleras, tazas con vapor, plantas con hojas orgánicas (nunca triángulos repetidos), grietas discretas en la sala de interrogatorios, marcos de fotos, carteles retro de 1995.

---

## 3. Lista Negra (PROHIBIDO en V3)
- Árboles idénticos formados por triángulos geométricos repetidos.
- Paredes completamente vacías de un solo color plano.
- Edificios que sean rectángulos simples sin cornisas, profundidad ni ventanas trabajadas.
- Suelos planos sin líneas de perspectiva ni sombreado de oclusión en zócalos.
- Escenarios que parezcan diapositivas de PowerPoint o infografías escolares desconectadas del mundo ilustrado.
- Reutilizar la misma fachada exacta para el Banco 1 y el Banco 2.
