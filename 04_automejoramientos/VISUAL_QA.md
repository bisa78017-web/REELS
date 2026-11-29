# SHADO CLIPS — VISUAL QA PROTOCOL & SCORECARD (V3)

> Ninguna escena se declara terminada solo porque TypeScript compila. Toda escena debe pasar inspección visual real cuadro a cuadro antes del render en la nube.

---

## 1. Fases Obligatorias (A – H)
- **Fase A:** Inspección de sistemas existentes, audio oficial (`ep02.wav`), timestamps exactos y Biblia Artística V3.
- **Fase B:** Implementación de `RigMaestroV3` (`CharacterRig`, `CharacterExpressions`), `EnvironmentEngine V1` (`L0–L6`, `MaterialTextures`, `EnvironmentProps`, `LightingEngine`) y `Camera2D v2`.
- **Fase C (Stills Piloto — 5 escenarios estrella):**
  1. **Banco (Exterior/Interior 1995)**
  2. **Apartamento de Wheeler (Cocina 90s + Limón + Polaroid)**
  3. **Sala de Interrogatorios (Luz focal + "Pero si me puse el jugo")**
  4. **Despacho Universitario Cornell (Dunning + Monitor CRT + Estanterías)**
  5. **Aula Universitaria Cornell (Estudiantes variados + Pizarra + Exámenes)**
- **Fase D–F:** Inspección visual crítica de esos 5 stills piloto contra las referencias objetivo; corregir cualquier debilidad antes de producir las 18 escenas.
- **Fase G–H:** Storyboard completo (18 escenas) -> hoja de contacto completa -> aprobación visual del usuario -> push a `bisa78017-web/REELS` -> renderizado en Claude Cloud.

---

## 2. Rúbrica de Evaluación Interna (Meta mínima: `>= 8.5 / 10`)
Cada escena se califica del 1 al 10 en:
1. **Diseño ambiental** (texturas, época 1995–1999, microdetalles con sentido, cero paredes vacías).
2. **Profundidad** (capas `L0–L6` activas, perspectiva real en suelo y mobiliario, *parallax*).
3. **Expresividad** (cejas independientes, asimetría, pupilas móviles, squash & stretch, gotas de limón).
4. **Composición** (jerarquía visual, variedad de planos, zona segura libre para subtítulos).
5. **Iluminación** (sombras direccionales, luz focal/volumétrica, contraste cálido vs. frío).
6. **Coherencia artística** (identidad constante de Wheeler, Dunning, Kruger y estética SHADO CLIPS).
7. **Originalidad** (metáforas visuales claras, sin copiar diseños ajenos ni gráficos falsos).
8. **Claridad narrativa** (cada imagen comunica la frase exacta del guion incluso sin sonido).
