# GENOME LAB

Laboratorio educativo interactivo de **genética humana y biología molecular** aplicada a medicina.
Aplicación web **PWA** (instalable y con funcionamiento sin conexión), en **español**, construida con
React + TypeScript + Three.js. Todo el progreso se guarda **localmente** en el dispositivo.

Es una aplicación **independiente** de CELL LAB: no comparte código con ella ni la modifica.

## Módulos

1. **Atlas molecular 3D** — ADN, ARN, nucleótidos, pares de bases, cromatina y cromosomas en 3D.
2. **Laboratorio de herencia** — Punnett, Mendel, ABO/Rh, ligado al X, árboles genealógicos, Hardy-Weinberg.
3. **Laboratorio de ADN y ARN** — secuencias, complementariedad, Chargaff, desnaturalización.
4. **Replicación del ADN** — horquilla animada con todas las enzimas.
5. **Expresión génica** — transcripción, empalme, traducción con codones y anticodones.
6. **Genética clínica** — cariotipo, no disyunción, mutaciones, enfermedades hereditarias.
7. **Biotecnología** — PCR, electroforesis, secuenciación de Sanger, CRISPR-Cas9.
8. **Aprendizaje académico** — casos, evaluaciones /20, flashcards (SM-2), cuaderno y progreso.

## Requisitos

- **Node.js 18 o superior** (desarrollado con Node 22).

## Puesta en marcha (desarrollo)

```bash
cd genome-lab
npm install
npm run dev
```

Abre la URL que indica la consola (por defecto `http://localhost:5173`). Con `--host` ya activado,
también es accesible desde la tableta en la misma red Wi-Fi mediante la IP del ordenador.

## Compilar e instalar como app (PWA) — recomendado para la tableta

```bash
cd genome-lab
npm install
npm run build
npm run preview
```

1. `npm run build` genera la app optimizada en `dist/` junto con el service worker.
2. `npm run preview` la sirve (por defecto en `http://localhost:4173`, accesible en la red local).
3. En el navegador de la **Galaxy Tab S10+** (Chrome):
   - Abre la dirección del preview (p. ej. `http://IP-DEL-PC:4173`).
   - Menú **⋮ → «Añadir a la pantalla de inicio»** / «Instalar aplicación».
   - Se instala como app a pantalla completa y **funciona sin conexión** tras la primera carga.

### Alojarla de forma permanente

`dist/` es estático: puedes subirlo a cualquier hosting estático (Netlify, Vercel, GitHub Pages,
un servidor propio). La app usa rutas relativas (`base: './'`) y `HashRouter`, así que funciona también
en subcarpetas y abierta desde el sistema de archivos.

## Comprobaciones de calidad

```bash
npm run typecheck   # TypeScript estricto, 0 errores
npm test            # Vitest: pruebas de los algoritmos científicos
```

## Guardar y trasladar el progreso

Todo (visitas, notas, evaluaciones, flashcards, cuaderno) se guarda en el **almacenamiento local** del
navegador. En **Aprendizaje → Progreso** puedes **exportar** una copia `.json` e **importarla** en otro
dispositivo o navegador.

## Precisión científica

Cada simulación incluye un recuadro **«Simplificaciones de este modelo»** que detalla sus idealizaciones.
Los cálculos (termodinámica de hibridación, código genético, proporciones de herencia, riesgos en
pedigríes, consecuencias de mutaciones, geometría molecular) se realizan con algoritmos reales
verificados por pruebas unitarias. Las cifras clínicas se indican como aproximadas.

> Contenido educativo. No sustituye la valoración clínica ni el asesoramiento genético profesional.
