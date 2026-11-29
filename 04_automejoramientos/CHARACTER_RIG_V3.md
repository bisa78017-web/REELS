# SHADO CLIPS — CHARACTER RIG V3 SPECIFICATION

> Evolución directa y 100% compatible con `RigV2.tsx` (`solve2BoneIK`, contornos `#231c18`, cabeza melocotón cel-shaded).

---

## 1. Proporciones Anatómicas Caricaturescas (Estándar V3)
- **Cabeza:** `35% – 43%` de la altura total (óvalo orgánico ligeramente más ancho en mejillas/mandíbula, trazado con curvas Bézier — NUNCA `<circle>` geométrico perfecto).
- **Torso:** `25% – 30%` de la altura total, ancho ≈ `60%` del ancho de la cabeza, con leve curvatura orgánica, barra de brillo especular ambiental en el borde iluminado y volumen de prendas (solapas, bolsillos, cuellos, pliegues).
- **Piernas:** `28% – 35%` de la altura total, articuladas mediante **`solve2BoneIK()`** real (rodilla suave al estar de pie, flexión atlética al caminar/sentarse/reaccionar) terminando en **pies ovalados / zapatos detallados** con sombra de contacto.
- **Brazos y manos:** Extremidades delgadas y flexibles (`solve2BoneIK` en codos) terminando en **manos pequeñas expresivas** (palma + pulgar/gesto o agarre limpio de objetos: limón, cámara instantánea, foto, taza, periódico, tiza).
- **Cero narices rígidas / estilo limpio:** Caras despejadas centradas en ojos, cejas independientes y bocas expresivas; siluetas asimétricas y vivas.

---

## 2. Sistema Facial & Actuación (`CharacterExpressions`)
- **Cejas independientes:** `browL` y `browR` controlables por separado (ángulo + altura) para lograr **expresiones asimétricas** (sonrisa arrogante con una ceja elevada, incredulidad, análisis escéptico).
- **Pupilas móviles + párpados:** Control continuo `(lookX, lookY)` + párpados superiores/inferiores (`lidTop`, `lidBot`) + parpadeo determinista asíncrono por personaje.
- **Bocas intercambiables:** `arrogantSmirk`, `satisfied`, `concentrated`, `euphoric`, `confused`, `incredulous`, `extremeShock`, `ashamed`, `analytical`, `curious`, `talking`.
- **Squash & Stretch + Inclinación:** Deformación elástica sutil (`scaleX`, `scaleY` conservando área) en sobresaltos, flashes, pasos y gestos de énfasis, más rotación de cabeza independiente del torso (`headTilt` sobre matriz exacta `rotPt`).
- **Vistas múltiples:** Soporte limpio para vista frontal `3/4` (derecha/izquierda) y **perfil** (clave para tomas sobre el hombro, interrogatorio y cámara de vigilancia).

---

## 3. Elenco Oficial — Ep. 02 *El Ladrón Invisible*

1. **McArthur Wheeler (Protagonista):**
   - Adulto caricaturesco, cabeza grande redondeada tono melocotón (`#fce0c8` / `#e0b592`), cabello castaño voluminoso con mechones y reflejos (`#4e3422` / `#7d563c`), torso compacto.
   - Vestuario: **Chaqueta marrón vintage 90s** (`#7a4f30` con solapas y bolsillos), camiseta beige interior (`#e8dcc4`), pantalones oscuros (`#2c303a`) y zapatos marrones.
   - **Prop recurrente cómico (`lemonJuiceDrops: boolean`):** Gotas translúcidas amarillentas brillantes (`rgba(248, 226, 72, 0.72)` con pequeño reflejo blanco) resbalando por su frente y mejillas en escenas del banco, experimento, arresto e interrogatorio.
2. **David Dunning (Profesor de Cornell):**
   - Adulto académico, cabello ligeramente canoso peinado con volumen y mechones (`#5c626c` / `#a6aeb8`), **gafas rectangulares/redondas de montura oscura**, expresión analítica asimétrica.
   - Vestuario: Saco de tweed/granate académico (`#6e2c34` o `#6b5440`), camisa crema, corbata discreta, pantalones oscuros.
3. **Justin Kruger (Investigador joven):**
   - Investigador joven, cabello oscuro despeinado con brillo (`#2c2624` / `#5a504d`), expresión curiosa y despierta.
   - Vestuario: Suéter universitario verde oliva o azul marino (`#395747` / `#2c4466`) sobre camisa con cuello blanco.
4. **Secundarios Variados (Cero clones):**
   - Cajeros bancarios (chalecos azul marino/gris, distintos peinados y tonos de piel), policías de Pittsburgh 1995 (gorra azul oscuro con insignia dorada, uniforme azul, radio al hombro), presentador de noticias TV (traje gris y corbata roja), y estudiantes universitarios en el aula de Cornell (siluetas, peinados, tonos de piel, ropa 90s y poses 100% diferenciadas).
