# CROWD ENGINE V1 — MULTITUDES DETERMINISTAS MULTICAPA

Implementado en `src/v4/CrowdEngineV1.tsx` para las escenas comunitarias de gran escala (**Escena 05 · VES años 70**, **Escena 11 · Marcha por la Paz**, **Escena 17 · Funeral multitudinario**).

## Arquitectura de 3 Niveles de Detalle (LOD) Deterministas
Todas las variaciones provienen de un generador pseudoaleatorio determinista (`seededRand(seed)`) — 100% estable entre frames en Remotion sin `Math.random()`.

1. **LOD-A (Primer plano / Cercanos):**
   - Personajes completos de `RigV31` con vestimentas variadas (chompas tejidas, polos, blusas, camisas, llicllas andinas), tonos de piel peruanos diversos, 7+ peinados (trenzas, moño, afro, cabello corto ondulado, gorra, canas), edades (niños, jóvenes, madres, adultos mayores), expresiones diferenciadas y movimiento individual desfasado (`walkPhase + phaseOffset`).
2. **LOD-B (Plano medio):**
   - Personajes vectoriales simplificados pero con rostro, peinado, vestimenta de color único, brazos/banderas blancas o flores ondulantes, y perspectiva escalada progresivamente hacia el punto de fuga.
3. **LOD-C (Fondo lejano / Masa humana):**
   - Siluetas estilizadas agrupadas con variación de alturas, hombros, sombreros/cabellos, banderas blancas pequeñas y neblina atmosférica limeña (`rgba(225,222,216,0.35)`) para transmitir profundidad real sin sobrecargar el render SVG en la nube.

## Reglas Anti-Clonación
- Prohibido repetir la misma camisa, tono de piel o fase de paso en vecinos adyacentes.
- En la **Marcha por la Paz**: transmite valentía colectiva con vecinos reales y banderas blancas animadas por ondas sinusoidales (`phase` distinta por bandera), sin inventar un estadio surrealista.
- En el **Funeral (17 feb 1992)**: plano picado elevado fiel a la fotografía histórica (ataúd blanco en hombros en diagonal, coronas de flores y mar humano llenando toda la avenida entre viviendas de Villa El Salvador).
