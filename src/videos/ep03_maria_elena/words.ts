import { SubChunk } from '../../components/Subtitles';

export const EP03_FPS = 30;
// Clean voice (71.68s after surgically trimming 0.68s spoken "Tensión,") + 4.52s dignified memorial reading pause = 76.20s
export const EP03_TOTAL_FRAMES = 2286;

// Exact millisecond-synced to ep03_voz_clean.wav (t_clean = t_raw - 0.68s)
// Sober Documentary Subtitles V4 — max 2 lines, warm gold emphasis, safe zone y = 81%
export const EP03_SUBTITLES: SubChunk[] = [
  // Escena 01: 14 de febrero de 1992
  { text: '14 de febrero de 1992.', startFrame: 2, endFrame: 62, highlight: '1992.' },

  // Escena 02: El paro armado
  { text: 'Sendero Luminoso ordena un paro armado', startFrame: 81, endFrame: 136, highlight: 'paro armado' },
  { text: 'en Villa El Salvador,', startFrame: 137, endFrame: 158, highlight: 'Villa El Salvador,' },
  { text: 'y todo el distrito debe quedarse en casa,', startFrame: 162, endFrame: 215 },
  { text: 'con las puertas cerradas.', startFrame: 216, endFrame: 252, highlight: 'puertas cerradas.' },

  // Escena 03: Una mujer decide resistir
  { text: 'Una mujer decide hacer', startFrame: 264, endFrame: 306, highlight: 'Una mujer' },
  { text: 'exactamente lo contrario.', startFrame: 307, endFrame: 348, highlight: 'lo contrario.' },

  // Escena 04: María Elena Moyano
  { text: 'Se llama María Elena Moyano,', startFrame: 362, endFrame: 404, highlight: 'María Elena Moyano,' },
  { text: 'tiene 33 años y es teniente alcaldesa', startFrame: 408, endFrame: 468, highlight: 'teniente alcaldesa' },
  { text: 'del distrito.', startFrame: 469, endFrame: 486 },

  // Escena 05: Villa El Salvador años 70
  { text: 'Llegó a Villa El Salvador a los 12 años,', startFrame: 492, endFrame: 548, highlight: 'a los 12 años,' },
  { text: 'con su madre y sus hermanos,', startFrame: 549, endFrame: 584 },
  { text: 'cuando el barrio todavía se levantaba.', startFrame: 586, endFrame: 642, highlight: 'se levantaba.' },

  // Escena 06: Comedores populares
  { text: 'Fundó comedores populares', startFrame: 650, endFrame: 692, highlight: 'comedores populares' },

  // Escena 07: Vaso de Leche
  { text: 'y comités del Vaso de Leche,', startFrame: 693, endFrame: 730, highlight: 'Vaso de Leche,' },

  // Escena 08: FEPOMUVES
  { text: 'y a los 25 años ya presidía', startFrame: 734, endFrame: 780, highlight: '25 años' },
  { text: 'la Federación Popular de Mujeres.', startFrame: 781, endFrame: 822, highlight: 'Federación Popular de Mujeres.' },

  // Escena 09: Resistencia pública
  { text: 'Sendero quería controlar esas organizaciones.', startFrame: 840, endFrame: 900, highlight: 'controlar' },
  { text: 'Ella se negó, y lo dijo en público.', startFrame: 910, endFrame: 966, highlight: 'en público.' },

  // Escena 10: Centro de distribución
  { text: 'Un año antes, los terroristas habían atacado', startFrame: 980, endFrame: 1038, highlight: 'habían atacado' },
  { text: 'un centro de distribución', startFrame: 1039, endFrame: 1068, highlight: 'centro de distribución' },
  { text: 'que alimentaba a 90 comedores.', startFrame: 1069, endFrame: 1118, highlight: '90 comedores.' },

  // Escena 11: Marcha por la Paz
  { text: 'Aun así, Moyano organizó una Marcha por la Paz', startFrame: 1130, endFrame: 1206, highlight: 'Marcha por la Paz' },
  { text: 'en pleno paro armado.', startFrame: 1207, endFrame: 1238, highlight: 'paro armado.' },

  // Escena 12: El paro fracasó
  { text: 'El paro fracasó.', startFrame: 1254, endFrame: 1284, highlight: 'fracasó.' },
  { text: 'Y Sendero buscaba represalias.', startFrame: 1292, endFrame: 1335, highlight: 'represalias.' },

  // Escena 13: Amenazas nocturnas
  { text: 'Algunas noches ya dormía lejos de su casa', startFrame: 1348, endFrame: 1400, highlight: 'lejos de su casa' },
  { text: 'por las amenazas.', startFrame: 1401, endFrame: 1425, highlight: 'las amenazas.' },

  // Escena 14: Mañana en la playa
  { text: 'El 15 de febrero pasó la mañana', startFrame: 1438, endFrame: 1480, highlight: '15 de febrero' },
  { text: 'con sus dos hijos en la playa,', startFrame: 1481, endFrame: 1516, highlight: 'en la playa,' },
  { text: 'celebrando un cumpleaños.', startFrame: 1517, endFrame: 1548, highlight: 'cumpleaños.' },

  // Escena 15: Pollada del Vaso de Leche
  { text: 'Por la tarde, pese a todo,', startFrame: 1558, endFrame: 1605 },
  { text: 'fue a una pollada organizada', startFrame: 1615, endFrame: 1652, highlight: 'pollada' },
  { text: 'por las madres del Vaso de Leche.', startFrame: 1653, endFrame: 1686, highlight: 'Vaso de Leche.' },

  // Escena 16: El asesinato (simbólico y sobrio)
  { text: 'Ahí, frente a sus hijos,', startFrame: 1702, endFrame: 1756, highlight: 'frente a sus hijos,' },
  { text: 'un comando de Sendero Luminoso la asesinó.', startFrame: 1764, endFrame: 1824, highlight: 'la asesinó.' },

  // Escena 17: El duelo colectivo
  { text: 'Querían que el miedo hablara más fuerte que ella.', startFrame: 1834, endFrame: 1888, highlight: 'el miedo' },
  { text: 'Pero pasó algo que no esperaban.', startFrame: 1902, endFrame: 1948, highlight: 'no esperaban.' },
  { text: 'Cerca de 300 000 personas acompañaron su funeral.', startFrame: 1958, endFrame: 2036, highlight: '300 000 personas' },

  // Escena 18: Madre Coraje
  { text: 'Hoy la recuerdan con un nombre que ya nadie le quita:', startFrame: 2054, endFrame: 2124, highlight: 'nadie le quita:' },
  { text: 'Madre Coraje.', startFrame: 2140, endFrame: 2195, highlight: 'Madre Coraje.' },
];
