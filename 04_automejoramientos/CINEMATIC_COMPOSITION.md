# CINEMATIC COMPOSITION ENGINE V1

Evolución cinematográfica sobre `Camera2D.tsx` (Living Camera v2) y `src/v4/CompositionEngineV1.tsx`.

## Regla de Oro Antisimetría (Cero Encuadres Estáticos ni Centrados por Defecto)
Prohibido colocar por defecto un personaje centrado, de frente, sobre un muro plano paralelo a cámara. Cada escena responde a una **intención narrativa visual**:

1. **Regla de tercios y asimetría:** Ubicar sujetos clave en `x ≈ 360` o `x ≈ 720` con espacio negativo hacia la dirección de su mirada o del movimiento.
2. **Líneas de fuga y perspectivas oblicuas:** Calles de Villa El Salvador fugando en diagonal hacia el fondo brumoso; mesas de comedor y bancas vistas en perspectiva 3/4; hileras de casas decreciendo en escala real.
3. **Variedad obligatoria de planos y alturas de cámara:**
   - Plano general panorámico de escala (VES 70s, VES 1992).
   - Plano picado elevado (Funeral multitudinario, Escena 17).
   - Contrapicado sutil (María Elena con megáfono en Marcha por la Paz, sin caer en pose de superheroína).
   - Plano sobre el hombro / personaje de espaldas en primer plano `L5` (Comedor Popular, Asamblea FEPOMUVES, Paro Armado mirando por ventana).
   - Primer plano emocional (Determinación Escena 03, Amenazas nocturnas Escena 13).
   - Plano detalle / inserto narrativo (Radio antigua encendida en paro armado, manos sirviendo vaso de leche, bandera blanca inmóvil).
   - Encuadre a través de puertas, ventanas y marcos arquitectónicos (Paro Armado, Noche de amenazas).
   - Siluetas a contraluz (Atardecer/amanecer en arenal o resistencia).
4. **Cámara viva de película (Cero planos congelados):**
   - Cada toma emplea `Camera2D` con movimiento motivado continuo: travellings laterales suaves, push-ins emocionales lentos (`1.04x → 1.36x`), crane-down en multitud, paralaje multicapa real (`depth = 0.18, 0.45, 0.72, 1.0, 1.34`) y profundidad simulada (`backdrop`/desenfoque sutil en L5 o niebla atmosférica en L1).
5. **Economía narrativa:** Contar con imágenes, miradas y encuadres — **prohibido** rellenar vacíos con globos de pensamiento o carteles redundantes.
