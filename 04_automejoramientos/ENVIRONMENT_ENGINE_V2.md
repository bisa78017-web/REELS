# ENVIRONMENT ENGINE V2 — AUTENTICIDAD AMBIENTAL PERUANA (1970–1992)

Evolución acumulativa sobre `ENVIRONMENT_ENGINE.md` (V1). Conserva `MaterialDefsV3` y `EnvironmentPropsV3` intactos para Ep01/Ep02 y añade una nueva biblioteca modular en `src/v4/MaterialsV2.tsx` y `src/v4/EnvironmentV2.tsx`.

## Principios Obligatorios (Lección de Ep02 → V4)
1. **Autenticidad geográfica e histórica (Villa El Salvador, Lima, Perú, 1970–1992):**
   - Prohibido reciclar arquitectura estadounidense, ladrillo ornamental anglosajón, bosques europeos o vegetación tropical genérica.
   - Horizonte costero limeño real: **cielo gris-perla / bruma costera ("panza de burro")** en mañanas y paro armado; **ocre cálido difuso** en los arenales de los 70; **azul costero luminoso** en playa veraniega.
   - **Progresión urbana visible por década:**
     - **Años 70:** Arenales extensos, cerros arenosos brumosos al fondo, viviendas de **esteras entretejidas y palos de madera**, sacos, postes incipientes, familias acarreando materiales.
     - **Años 80–90:** Casas progresivas de **ladrillo rojo/naranja sin tarrajear** con columnas de concreto gris y **fierros de construcción sobresaliendo en azoteas**, techos de **calamina acanalada**, puertas y rejas metálicas pintadas, muros de cemento crudo, veredas irregulares, calles de tierra/asfalto polvoriento, **postes de luz con crucetas y cableado aéreo**, murales comunitarios.
2. **Profundidad ambiental obligatoria (Mínimo 4 planos + personajes):**
   - `L0` Cielo costero / bruma atmosférica / cerros lejanos.
   - `L1` Horizonte urbano / cerros con asentamientos / siluetas de viviendas distantes.
   - `L2` Arquitectura media en **perspectiva oblicua o fuga real** (nunca fachadas planas paralelas sin profundidad).
   - `L3` Mobiliario físico con interacción (cocina industrial `Surge`, ollas tiznadas, mesas de madera desgastada, sacos de alimentos, archivadores).
   - `L4` Personajes con sombras de contacto integradas al suelo/mobiliario.
   - `L5` Primer plano oclusivo (marcos de ventana, hombro de vecino, postes, bordes de olla/mesa, siluetas desenfocadas).
   - `L6` Atmósfera: vapor de ollas, polvo costero arrastrado por el viento, hojas/papeles volando, **grano cinematográfico determinista sutil**.
3. **Materiales reutilizables (`src/v4/MaterialsV2.tsx`):**
   - Texturas SVG no geométricas: estera tejida (`mat_estera`), ladrillo irregular peruano (`mat_ladrilloVES`), cemento sin tarrajear (`mat_cemento`), madera desgastada (`mat_madera`), arena costera (`mat_arena`), calamina acanalada (`mat_calamina`), tela/lliclla andina (`mat_tela`), papel de actas, metal tiznado y grano fílmico (`FilmGrainL6`).
4. **Dignidad visual:** Villa El Salvador transmite **esfuerzo colectivo, organización, calidez humana y vida comunitaria**, jamás estereotipo caricaturesco de miseria.
