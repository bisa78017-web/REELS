# DOCUMENTARY ENGINE V1

Motor editorial y sonoro para documentales históricos animados en `src/v4/DocumentarySubtitles.tsx` y `tools/mix_ep03_audio.py`.

## 1. Tono y Ética Documental
- Respetuoso, humano, sobrio, históricamente riguroso y esperanzador.
- **Representación estrictamente no gráfica de la violencia (Escenas 10, 15, 16):**
  - Jamás reconstruir disparos, explosiones, heridas, cadáveres, acciones operativas de terroristas ni sufrimiento explícito de los hijos.
  - En el asesinato (Escena 16): transición a oscuridad, silencio profundo y una **bandera blanca inmóvil** (símbolo de paz y ausencia), acompañada del rótulo sobrio: `15 de febrero de 1992 · María Elena Moyano fue asesinada por Sendero Luminoso`.
  - La emoción nace de la dignidad, la memoria colectiva y la ausencia, jamás del morbo.

## 2. Tipografía y Subtítulos Documentales (`DocumentarySubtitles.tsx`)
- Variante sobria de `Subtitles.tsx`:
  - Texto blanco nítido, sans-serif de alta legibilidad, contorno oscuro discreto + cápsula semitransparente sutil (`rgba(14,14,16,0.72)`), énfasis puntual en amarillo cálido (`#f2cf66`), máximo 2 líneas, zona segura `y = 81%`.
- **Rótulos documentales discretos** únicamente para fechas, lugares, nombres institucionales (`Villa El Salvador`, `FEPOMUVES`, `14 de febrero de 1992`, `15 de febrero de 1992`) y cierre homenaje (`MARÍA ELENA MOYANO · 1958 — 1992 · MADRE CORAJE`).
- **Tarjeta final de fuentes y créditos** al cierre (CVR, LUM, Ministerio de Cultura del Perú, CMP Flora Tristán).

## 3. Diseño Sonoro Documental (`tools/mix_ep03_audio.py`)
- Voz narradora limpia (etiquetas habladas removidas quirúrgicamente) como protagonista absoluta (`-14.5 LUFS`).
- Banda sonora instrumental sobria en 5 actos (cuerdas/piano/charango sutil andino-costero en registro documental, tensión contenida en paro armado, pulso esperanzador en Marcha por la Paz, **silencio real absoluto** en el momento del asesinato, elegía cálida en funeral y legado).
- Ambientes naturales discretos: viento costero, murmullo lejano de comedor y ollas, tela de banderas al viento, oleaje suave en playa, rumor respetuoso de multitud. **Cero efectos cómicos o sensacionalistas.**
