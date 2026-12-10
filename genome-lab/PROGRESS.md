# GENOME LAB — Registro de progreso (PROGRESS.md)

Aplicación educativa de **genética humana y biología molecular** aplicada a medicina.
Independiente de CELL LAB (no comparte código ni lo modifica); vive en su propia carpeta `genome-lab/`.

Estado: **v1.0 — los 8 módulos implementados, probados y verificados.** `npm run build` y `npm test` en verde; app arrancada en el navegador real (Playwright/Chromium) y revisada módulo a módulo.

---

## Pila tecnológica

- **React 19 + TypeScript** (modo `strict`, sin `any` en la lógica científica).
- **Three.js + @react-three/fiber + @react-three/drei** para el 3D.
- **Vite 8** + **vite-plugin-pwa** (Workbox) → PWA instalable y offline.
- **Zustand** con `persist` → todo el progreso en `localStorage`.
- **Vitest** → 42 pruebas (39 de los algoritmos científicos + 3 de los modelos moleculares).

Optimizada para **Samsung Galaxy Tab S10+** (y cualquier tableta/móvil): navegación lateral que se
convierte en barra inferior en pantallas estrechas, objetivos táctiles ≥ 44 px, gestos de un dedo
(rotar) y dos dedos (zoom/pan) en el 3D, `viewport-fit=cover` con áreas seguras, `touch-action`
controlado y opción de reducir animaciones.

---

## Arquitectura

```
genome-lab/
├── index.html, vite.config.ts, tsconfig.json, package.json
├── public/icons/            → icono SVG + PNG 192/512/maskable (PWA)
├── src/
│   ├── main.tsx             → registro del service worker + fuentes
│   ├── App.tsx              → shell, router (HashRouter), carga diferida de módulos
│   ├── styles/global.css    → sistema de diseño (tema oscuro científico, responsive)
│   ├── components/          → ui.tsx (Panel, Tabs, Slider, Simplifications…), Icons.tsx
│   ├── lib/                 → NÚCLEO CIENTÍFICO (sin React), con pruebas:
│   │   ├── dna.ts           → complementariedad, Chargaff, puentes de H, Tm (Wallace
│   │   │                       y vecinos más próximos SantaLucia 1998), fracción en dúplex
│   │   ├── geneticCode.ts   → código estándar, traducción, anticodón, ORF, masa proteica
│   │   ├── expression.ts    → transcripción, parseo de exón/intrón, empalme, procesamiento
│   │   ├── punnett.ts       → cruzamientos n-locus, gametos, ABO/Rh/ligado al X, χ², Hardy-Weinberg
│   │   ├── pedigree.ts      → análisis bayesiano exacto por enumeración (6 modos de herencia)
│   │   ├── replication.ts   → modelo cinemático de la horquilla (enzimas conmutables)
│   │   ├── karyotype.ts     → datos cromosómicos GRCh38, ISCN, diagnóstico
│   │   ├── meiosis.ts       → no disyunción en MI/MII
│   │   ├── mutations.ts     → consecuencia + notación c./p. (estilo HGVS simplificado)
│   │   ├── biotech.ts       → restricción, PCR, gel, Sanger, CRISPR, off-targets
│   │   ├── srs.ts           → repetición espaciada SM-2 + nota /20
│   │   └── store.ts         → estado persistente (Zustand)
│   ├── three/               → Stage, primitivas, modelos (hélice, nucleótido atómico,
│   │                           par de bases con puentes de H, nucleosoma, cromatina, cromosoma)
│   ├── data/                → diseases.ts, flashcards.ts (40), quizzes.ts (6×~8), cases.ts (6)
│   └── modules/             → un directorio por módulo
└── PROGRESS.md (este archivo), README.md (instalación)
```

---

## Módulos (todos funcionales)

- [x] **1. Atlas molecular 3D** — doble hélice (forma B) con secuencia editable y puentes de H;
      nucleótido atómico (base + pentosa + fosfato, átomos seleccionables, ADN/ARN); par de bases
      de Watson-Crick con sus 2/3 puentes de hidrógeno medidos; ARN (horquilla tallo-bucle y forma A);
      cromatina en 6 niveles (hélice → nucleosoma → fibra 10 nm → 30 nm → bucles → cromosoma metafásico);
      cromosomas humanos a escala con morfología y grupo de Denver.
- [x] **2. Laboratorio de herencia** — cuadro de Punnett dinámico (mono/dihíbrido, dominancia
      incompleta, codominancia, ABO, Rh, ligado al X), genera gametos reales; simulación de descendencia
      con prueba χ²; leyes de Mendel con sus datos históricos; **árbol genealógico interactivo**
      (edición de individuos, cálculo bayesiano exacto de compatibilidad y riesgos por los 6 modos);
      Hardy-Weinberg.
- [x] **3. Laboratorio de ADN y ARN** — constructor de secuencias, dúplex antiparalelo, ejercicio
      de complementariedad, Chargaff, Tm; **desnaturalización/renaturalización** con curva de fusión
      real (vecinos más próximos), efecto de [Na⁺], concentración y temperatura, hipercromicidad.
- [x] **4. Replicación del ADN** — horquilla animada paso a paso (avanzar/retroceder);
      helicasa, primasa, polimerasas, ligasa, topoisomerasa, eliminación de cebadores y fragmentos
      de Okazaki, todos **conmutables** con consecuencias mecánicas (mellas, superenrollamiento, etc.).
- [x] **5. Expresión génica** — gen→ARNm (transcripción, caperuza, empalme GU-AG con empalme
      alternativo, poli-A); **traducción animada en el ribosoma** con sitios E/P/A, codones,
      anticodones y síntesis de la proteína; buscador de ORF en 6 marcos; tabla del código genético.
- [x] **6. Genética clínica** — **cariotipo interactivo** (ordenar cromosomas, escribir la fórmula
      ISCN, diagnóstico); no disyunción en MI/MII con fecundación; analizador de mutaciones
      (silenciosa/missense/nonsense/frameshift/indel en marco, notación c. y p.); 18 fichas de
      enfermedades hereditarias.
- [x] **7. Biotecnología** — diseño de **PCR** (hibridación de cebadores, Tm, Ta, dímeros, curva
      de amplificación, productos por ciclo) con producto enviable al gel; **electroforesis** en gel
      de agarosa con escaleras y digestión de restricción; **secuenciación de Sanger** (gel de 4 carriles
      + electroferograma); **CRISPR-Cas9** (búsqueda de guías PAM NGG, off-targets, reparación NHEJ/HDR).
- [x] **8. Aprendizaje académico** — 6 casos clínicos razonados; 6 evaluaciones con nota **sobre 20**;
      40 flashcards con **repetición espaciada SM-2**; cuaderno de observaciones; panel de progreso con
      exportar/importar copia de seguridad (.json) y accesibilidad.

---

## Precisión científica

Cada simulación muestra un recuadro **«Simplificaciones de este modelo»** que enumera lo que idealiza.
Los resultados no se inventan: se calculan con algoritmos verificados por pruebas unitarias:

- Termodinámica de hibridación: parámetros **unificados de SantaLucia (1998)** con corrección de sal;
  verificado que la fracción en dúplex es 0,5 exactamente en la Tm.
- Código genético estándar completo (64 codones) con prueba de la familia de 6 codones de la leucina, etc.
- Herencia: proporciones 3:1, 9:3:3:1, 1:1:1:1 (ABO) y riesgos ligados al X verificados; pedigrí
  comprobado contra el resultado clásico «hermana sana de afectado AR = portadora con 2/3».
- Mutaciones: la anemia falciforme (c.20A>T, p.Glu7Val) y F508del (c.1521_1523delCTT, p.Phe508del)
  dan la notación correcta.
- Modelos moleculares: composición atómica de cada nucleótido y valencias de Kekulé comprobadas;
  distancias de puente de hidrógeno 2,2–3,6 Å.

Datos cromosómicos tomados del ensamblaje **GRCh38**. Cifras clínicas marcadas como aproximadas.

---

## Comprobaciones realizadas

- `npm run typecheck` (tsc estricto) → **0 errores**.
- `npm test` (Vitest) → **42 pruebas en verde** (39 de `lib` + 3 de modelos 3D).
- `npm run build` → bundle generado + **service worker** (88 entradas precargadas) sin errores.
- Arranque real en Chromium: los 8 módulos cargan, el 3D se renderiza y no hay errores de consola
  en uso normal (rotación, cambio de pestañas, edición de secuencias, Punnett, cariotipo, ribosoma).

## Pendiente / posibles mejoras futuras

- Más casos clínicos y un banco de preguntas ampliable.
- Captura de pantalla de modelos 3D desde la propia app.
- Modo examen cronometrado.
