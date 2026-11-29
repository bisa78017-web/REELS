# HANDOFF — SHADO CLIPS V7 · Ep06 "Banco Río" (art test)

## Objetivo actual
Prueba artística V7 (2 fotogramas, 1080×1920) antes de animar el episodio. **Estado: entregada, ESPERANDO aprobación visual del usuario.**
No animar escenas ni renderizar el video hasta recibir esa aprobación.

## Archivos creados / modificados
- `src/v7/GeometryV7.tsx` (nuevo): tubos orgánicos Catmull-Rom `[x,y,r]` con sombra de forma calculada desde la dirección de luz (`tubeShade`), rim de luz, componente `Tube`, filtros DOF/soft/grano (`DefsV7`, `MatteGrain`).
- `src/v7/RigV7.tsx` (nuevo): rig V7 independiente.
  - `Head7`: cabeza 3/4 authored (mirando a la izquierda, `flip` para la derecha), con capas `back` (pelo trasero + cuello) y `front` (cara + pelo frontal).
  - Sombras diseñadas por superficie según `lit` ('near' = lado oreja iluminado, 'far' = frente iluminada).
  - Ojos con párpados, iris y brillos; cejas cónicas; nariz 3/4; rubor difuminado.
  - Peinados por mechones: `mariaWavy`, `husbandGrey` (+ gafas y bigote), `employeeShort`.
  - `SeatedPerson` (sentado con rodillas arriba): escote recortado, brazos detrás del torso y luz coherente (`light` = vector HACIA la luz).
  - Manos `ClaspedHands` y `RestHand`; zapatos.
  - Looks y vestuario: `MARIA`, `HUSBAND`, `EMPLOYEE` y `OUT_*`.
- `src/v7/BankSetsV7.tsx` (nuevo): decorados sobrios, sin logos ni armas.
  - Bajo el escritorio: `UnderDeskBG`, `UnderDeskFG` y `UnderDeskLight`.
  - Hall con cajas: `HallBG`, `HallCounter`, `HallLight` y `HallFG`.
  - `BlindBeams`: luz de persianas.
- `src/videos/ep06_banco_rio/Ep06TestFramesV7.tsx` (nuevo): composición de prueba. Frame 0 = primer plano 3/4 bajo la mesa; frame 1 = plano abierto con el marido y un empleado, reflejos en el suelo pulido.
- `src/Root.tsx`: registrado `Ep06TestV7` (2 frames).
- `public/audio/ep06_robo.wav`: locución original (160.9 s). Aún NO transcrita ni mezclada.

## Se conservan sin tocar
Ep05 Juliane (`src/videos/ep05_juliane/*`), `Camera2D`, `DepthStageV6` (BG/MG/FG) y `DocumentarySubtitles`. La prueba V7 se monta DENTRO de `DepthStageV6` y `Camera2D`.

## Reglas técnicas aprendidas (V7)
- `mix-blend-mode` dentro de un `<g filter>` queda aislado: poner el blend y el filtro en el MISMO grupo (ver `BlindBeams`).
- Iluminación: oscurecer el ambiente con `multiply` y aplicar la luz cálida localizada con `soft-light`. Evitar capas `screen` grandes, que dan una neblina lechosa.
- Primer término (FG): más oscuro y con DOF (`dof5`/`dof9`). Fondo (BG): `dof5`.

## Renders disponibles
- `out/v7_test/ep06_v7_primer_plano_1080x1920.png`
- `out/v7_test/ep06_v7_plano_abierto_1080x1920.png`
- `out/v7_test/ep06_v7_rostro_crop_900x900.png`

## Errores / pendientes conocidos
- Las manos entrelazadas son simplificadas (sin dedos individuales del lado de la palma).
- Las piernas son tubos sin tobillo marcado.
- El bigote del marido se lee pequeño en el plano abierto.
- No hay vista `profile` ni `back` en `Head7` todavía: implementarlas (con todos los peinados) antes de animar.
- No hay animación: el rig es de poses. Falta añadir parpadeo, respiración, boca al hablar y IK con `solve2BoneIK` de `RigV2` para mover brazos.

## Últimos comandos
```bash
npx tsc --noEmit
CHROME_EXE=/opt/pw-browsers/chromium_headless_shell node scripts/render_stills.mjs Ep06TestV7 out/qa 1 "0,1"
npx remotion still Ep06TestV7 out/v7_test/f0.png --frame=0 --image-format=png --browser-executable=/opt/pw-browsers/chromium_headless_shell
```
(En Windows: omitir `CHROME_EXE` y `--browser-executable`; el script usa el Chrome local.)

## Siguiente acción exacta
1. Si el usuario aprueba: transcribir `public/audio/ep06_robo.wav` con faster-whisper (`word_timestamps=True`), auditar etiquetas TTS y generar `src/videos/ep06_banco_rio/words.ts` + `EP06_SUBTITLES`.
2. Si el usuario pide cambios: editar solo `src/v7/*` o `Ep06TestFramesV7.tsx` y volver a renderizar los 2 frames.
3. Después: planificar las escenas con `buildNarrativeCam` (rostro → objeto → entorno) usando los sets V7 y añadir animación al rig (parpadeo, respiración, IK).
