# CHARACTER ACTING ENGINE V1 & RIG MAESTRO V3.1

Evolución acumulativa sobre `CHARACTER_RIG_V3.tsx` (que se mantiene intacto para Ep02) hacia `src/v4/RigV31.tsx`.

## 1. Identidad Propia por Personaje (Cero Clones ni Piel Única)
- **María Elena Moyano** (basada en fotografía histórica verificada):
  - Mujer afroperuana: piel marrón oscura cálida (`#7c4c34` luz, `#633a25` medio, `#462718` sombra — nunca reciclar tono melocotón).
  - Cabello negro natural, corto, rizado y voluminoso (`afroShort`), contorneado orgánicamente con destellos cálidos discretos.
  - **Tres etapas de edad reconocibles con los mismos rasgos:**
    1. `teen` (12 años, 1971): estatura menor (`scale` relativa ~0.82), rostro más juvenil, blusa sencilla y falda/pantalón escolar-vecinal.
    2. `young` (25 años, 1983–84): joven dirigente de FEPOMUVES, energía serena, chompa o blusa comunitaria con mangas remangadas.
    3. `adult` (33 años, 1991–92): lideresa social y teniente alcaldesa — blusa a rayas horizontales con mangas remangadas (referencia Marcha por la Paz) o saco/blusa sobria municipal.
- **Elenco peruano diferenciado (`V4PersonRole`):** madres con lliclla/manta andina, señoras mayores con trenzas/moño, vecinas con chompa tejida, padres cargando niños, niños con distintas estaturas, adultos mayores, dirigentes con lentes y trabajadores — cada uno con tono de piel, peinado, proporción y ropa distintos.

## 2. Biblioteca Emocional Documental (8 Emociones Sobrias — Cero Caricatura Grotesca)
`hope` (esperanza), `solidarity` (solidaridad), `determination` (determinación), `concentration` (concentración), `concern` (preocupación), `firmness` (firmeza), `maternal` (afecto maternal), `serenity` (serenidad).
- Ojos expresivos pero dignos (sin bocas desmesuradas ni ojos saltones cómicos).
- Cejas con micro-asimetría natural y parpadeo determinista.

## 3. Vistas y Actuación Física (`view` + `action`)
- **4 vistas obligatorias:** `front`, `threeQuarter`, `profile` (perfil real de costado), `back` (de espaldas / sobre el hombro para romper frontalidad!).
- **Acciones físicas con contacto real de manos sobre objetos (`action`):**
  - `walkSlow`, `walkDetermined`, `stirPot` (inclinada removiendo olla con cucharón), `pourMilk` (sirviendo jarra a vaso de leche), `writeLedger` (inclinada escribiendo actas sobre mesa), `megaphoneFist` (puño derecho en alto + megáfono en mano izquierda como foto histórica), `carryMat` (cargando estera/madera), `carryChild`, `listenActive` (cabeza inclinada escuchando a otra persona), `embrace` (abrazando a sus hijos), `holdFlag` (sosteniendo bandera blanca ondulante), `sitQuiet` (noche de amenazas), `carryCoffin` (hombros en el funeral).
- Anticipación, peso corporal en cada paso (`walkPhase`), seguimiento secundario de brazos/cabeza y sombras de contacto proyectadas sobre piso/mesas.
