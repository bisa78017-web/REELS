import { SubChunk } from '../../components/Subtitles';

export const EP02_FPS = 30;
export const EP02_TOTAL_FRAMES = 2512; // 83.720s clean spliced audio (3 spoken tags cleanly removed!)

// Millisecond-synced to ep02_voz_clean.wav — High-contrast dark-pill subtitles in safe zone y = 79.5%
export const EP02_SUBTITLES: SubChunk[] = [
  // Escena 01: Hook
  { text: 'El hombre sale del banco', startFrame: 0, endFrame: 30 },
  { text: 'con la cara bañada en jugo de limón...', startFrame: 30, endFrame: 80, highlight: 'jugo de limón...' },
  { text: 'y sonríe directamente', startFrame: 86, endFrame: 126, highlight: 'sonríe' },
  { text: 'a las cámaras de seguridad.', startFrame: 126, endFrame: 158, highlight: 'cámaras' },

  // Escena 02: Pittsburgh 1995
  { text: 'Pittsburgh, abril de 1995.', startFrame: 164, endFrame: 228, highlight: '1995.' },

  // Escena 03: El Banco 1
  { text: 'McArthur Wheeler acaba de asaltar', startFrame: 238, endFrame: 288, highlight: 'McArthur Wheeler' },
  { text: 'un banco a plena luz del día.', startFrame: 288, endFrame: 334, highlight: 'plena luz del día.' },
  { text: 'Sin máscara, sin gorra, sin nada.', startFrame: 335, endFrame: 406, highlight: 'sin nada.' },

  // Escena 04: Segundo Banco
  { text: 'Ese mismo día hará lo mismo', startFrame: 414, endFrame: 454 },
  { text: 'con un segundo banco.', startFrame: 454, endFrame: 492, highlight: 'segundo banco.' },
  { text: 'Está convencido de que nadie podrá verlo.', startFrame: 494, endFrame: 564, highlight: 'nadie podrá verlo.' },
  { text: 'Y tiene una razón.', startFrame: 566, endFrame: 598, highlight: 'una razón.' },

  // Escena 05: El Secreto del Limón
  { text: 'Alguien le dijo que el jugo de limón', startFrame: 601, endFrame: 650, highlight: 'jugo de limón' },
  { text: 'sirve como tinta invisible.', startFrame: 650, endFrame: 696, highlight: 'tinta invisible.' },

  // Escena 06: La Tinta Invisible
  { text: 'Si la tinta de limón desaparece', startFrame: 702, endFrame: 748, highlight: 'desaparece' },
  { text: 'hasta que se le acerca calor, razonó,', startFrame: 748, endFrame: 792, highlight: 'calor,' },
  { text: 'entonces su cara también desaparecería', startFrame: 794, endFrame: 848, highlight: 'desaparecería' },
  { text: 'ante las cámaras.', startFrame: 848, endFrame: 874, highlight: 'las cámaras.' },

  // Escena 07: El Experimento Fotográfico
  { text: 'Y Wheeler no actuaba sin probar.', startFrame: 878, endFrame: 932, highlight: 'sin probar.' },
  { text: 'Se untó el limón, se tomó una foto', startFrame: 934, endFrame: 988, highlight: 'una foto' },
  { text: 'con una cámara instantánea...', startFrame: 988, endFrame: 1024, highlight: 'instantánea...' },
  { text: 'y en la imagen no aparecía su rostro.', startFrame: 1026, endFrame: 1086, highlight: 'no aparecía' },
  { text: 'Para él, ese experimento', startFrame: 1094, endFrame: 1142, highlight: 'experimento' },
  { text: 'lo confirmó todo.', startFrame: 1142, endFrame: 1184, highlight: 'confirmó todo.' },

  // Escena 08: Las Noticias CRT
  { text: 'Esa misma noche, la policía', startFrame: 1192, endFrame: 1230, highlight: 'la policía' },
  { text: 'emitió las imágenes por televisión.', startFrame: 1230, endFrame: 1276, highlight: 'por televisión.' },

  // Escena 09: El Arresto
  { text: 'Alguien lo reconoció en minutos', startFrame: 1279, endFrame: 1316, highlight: 'en minutos' },
  { text: 'y lo arrestaron horas después.', startFrame: 1316, endFrame: 1362, highlight: 'arrestaron' },

  // Escena 10: Pero si me puse el jugo
  { text: 'Cuando le mostraron el video,', startFrame: 1368, endFrame: 1408, highlight: 'el video,' },
  { text: 'Wheeler murmuró, incrédulo:', startFrame: 1408, endFrame: 1440, highlight: 'incrédulo:' },
  { text: '«Pero si me puse el jugo».', startFrame: 1442, endFrame: 1490, highlight: 'me puse el jugo' },

  // Escena 11: David Dunning (Cornell)
  { text: 'Un psicólogo de la Universidad de Cornell,', startFrame: 1494, endFrame: 1550, highlight: 'Cornell,' },
  { text: 'David Dunning,', startFrame: 1550, endFrame: 1578, highlight: 'David Dunning,' },

  // Escena 12: La Pregunta Incómoda
  { text: 'leyó la noticia y se hizo', startFrame: 1579, endFrame: 1608 },
  { text: 'una pregunta incómoda:', startFrame: 1608, endFrame: 1630, highlight: 'incómoda:' },
  { text: '¿Y si no era solo un ladrón torpe,', startFrame: 1632, endFrame: 1692, highlight: 'torpe,' },
  { text: 'sino alguien demasiado incompetente', startFrame: 1692, endFrame: 1742, highlight: 'incompetente' },
  { text: 'para darse cuenta de que lo era?', startFrame: 1742, endFrame: 1788, highlight: 'darse cuenta' },

  // Escena 13: Dunning y Kruger
  { text: 'Junto a su estudiante, Justin Kruger,', startFrame: 1794, endFrame: 1836, highlight: 'Justin Kruger,' },
  { text: 'puso a prueba la idea.', startFrame: 1836, endFrame: 1868, highlight: 'a prueba' },

  // Escena 14: Los Exámenes
  { text: 'Dieron a estudiantes universitarios', startFrame: 1872, endFrame: 1914, highlight: 'universitarios' },
  { text: 'exámenes de lógica, gramática y humor.', startFrame: 1914, endFrame: 1970, highlight: 'lógica, gramática y humor.' },

  // Escena 15: Los Más Confiados
  { text: 'Los que sacaron las peores notas', startFrame: 1976, endFrame: 2024, highlight: 'peores notas' },
  { text: 'creían estar entre los mejores.', startFrame: 2024, endFrame: 2074, highlight: 'los mejores.' },

  // Escena 16: Percentil 62 vs 12
  { text: 'Se ubicaron, en promedio,', startFrame: 2080, endFrame: 2116 },
  { text: 'en el percentil 62.', startFrame: 2116, endFrame: 2160, highlight: 'percentil 62.' },
  { text: 'En realidad, estaban cerca del 12.', startFrame: 2164, endFrame: 2222, highlight: 'cerca del 12.' },

  // Escena 17: La Habilidad Que Les Faltaba
  { text: 'Les faltaba justo la habilidad', startFrame: 2228, endFrame: 2274, highlight: 'la habilidad' },
  { text: 'para notar que fallaban.', startFrame: 2274, endFrame: 2330, highlight: 'que fallaban.' },

  // Escena 18: Efecto Dunning-Kruger
  { text: 'A eso se le llama efecto Dunning-Kruger:', startFrame: 2336, endFrame: 2398, highlight: 'efecto Dunning-Kruger:' },
  { text: 'para saber que no sabes algo,', startFrame: 2402, endFrame: 2450, highlight: 'no sabes algo,' },
  { text: 'primero necesitas saber un poco de ello.', startFrame: 2450, endFrame: 2508, highlight: 'un poco de ello.' },
];

