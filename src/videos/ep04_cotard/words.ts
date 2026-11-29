import { SubChunk } from '../../components/Subtitles';

export const EP04_FPS = 30;
// Clean voice ep04_cotard.wav (79.94s, ZERO accidental tags!) + 2.56s haunting breathing finale = 82.50s
export const EP04_TOTAL_FRAMES = 2475;

// Exact millisecond-synced to ep04_cotard.wav — Sober Psychological Documentary Subtitles
export const EP04_SUBTITLES: SubChunk[] = [
  // Escena 01: Hook
  { text: '«No tengo cerebro.', startFrame: 0, endFrame: 48, highlight: 'cerebro.' },
  { text: 'Ni nervios, ni pecho,', startFrame: 54, endFrame: 112, highlight: 'ni pecho,' },
  { text: 'ni estómago, ni intestinos.»', startFrame: 118, endFrame: 164, highlight: 'ni intestinos.»' },
  { text: 'Lo dice sin llorar y sin miedo.', startFrame: 174, endFrame: 242, highlight: 'sin miedo.' },
  { text: 'Lo dice como quien lee un informe.', startFrame: 256, endFrame: 312, highlight: 'un informe.' },

  // Escena 02: París, 1880
  { text: 'París, 1880.', startFrame: 332, endFrame: 394, highlight: '1880.' },

  // Escena 03: Jules Cotard & Mademoiselle X
  { text: 'El neurólogo Jules Cotard tiene delante', startFrame: 406, endFrame: 468, highlight: 'Jules Cotard' },
  { text: 'a una paciente que solo conocemos', startFrame: 469, endFrame: 512 },
  { text: 'como Mademoiselle X.', startFrame: 513, endFrame: 554, highlight: 'Mademoiselle X.' },

  // Escena 04: Solo piel y huesos
  { text: 'Dice que su cuerpo es únicamente', startFrame: 562, endFrame: 616 },
  { text: 'piel y huesos.', startFrame: 617, endFrame: 656, highlight: 'piel y huesos.' },

  // Escena 05: Niega a Dios, niega el alma
  { text: 'Niega a Dios. Niega el alma.', startFrame: 666, endFrame: 734, highlight: 'Niega el alma.' },

  // Escena 06: No necesito comer
  { text: 'Y afirma que no necesita comer,', startFrame: 744, endFrame: 794, highlight: 'no necesita comer,' },
  { text: 'porque no tiene estómago al que alimentar.', startFrame: 796, endFrame: 862, highlight: 'no tiene estómago' },

  // Escena 07: La lógica perfecta del error
  { text: 'Cotard esperaba encontrar tristeza,', startFrame: 880, endFrame: 940, highlight: 'tristeza,' },
  { text: 'pero encontró algo mucho más extraño.', startFrame: 944, endFrame: 1012, highlight: 'más extraño.' },
  { text: 'No era una persona que sufría por su cuerpo.', startFrame: 1026, endFrame: 1086, highlight: 'por su cuerpo.' },
  { text: 'Había concluido, con lógica perfecta,', startFrame: 1100, endFrame: 1188, highlight: 'lógica perfecta,' },
  { text: 'que su cuerpo había dejado de existir.', startFrame: 1190, endFrame: 1246, highlight: 'dejado de existir.' },
  { text: 'Y de esa premisa falsa salía todo lo demás.', startFrame: 1260, endFrame: 1338, highlight: 'premisa falsa' },

  // Escena 08: Si no hay estómago -> creía ser eterna
  { text: 'Si no hay estómago, no hay hambre.', startFrame: 1350, endFrame: 1408, highlight: 'no hay hambre.' },
  { text: 'Si no hay hambre, no hay que comer.', startFrame: 1412, endFrame: 1464, highlight: 'no hay que comer.' },
  { text: 'Y si no hay cuerpo, tampoco hay forma de morir.', startFrame: 1480, endFrame: 1568, highlight: 'forma de morir.' },
  { text: 'Mademoiselle X creía ser eterna.', startFrame: 1582, endFrame: 1646, highlight: 'creía ser eterna.' },

  // Escena 09: Dejó de comer
  { text: 'Dejó de comer.', startFrame: 1660, endFrame: 1700, highlight: 'Dejó de comer.' },

  // Escena 10: Murió de inanición
  { text: 'Murió de inanición,', startFrame: 1712, endFrame: 1748, highlight: 'inanición,' },
  { text: 'convencida hasta el final de que no había nada', startFrame: 1758, endFrame: 1824, highlight: 'no había nada' },
  { text: 'dentro de ella que mantener con vida.', startFrame: 1826, endFrame: 1884, highlight: 'mantener con vida.' },

  // Escena 11: Cotard siguió estudiando el caso
  { text: 'Cotard siguió estudiando el caso.', startFrame: 1906, endFrame: 1958, highlight: 'estudiando el caso.' },

  // Escena 12: 1882 — Delirio de negaciones
  { text: 'En 1882 lo llamó «delirio de negaciones».', startFrame: 1970, endFrame: 2058, highlight: '«delirio de negaciones».' },

  // Escena 13: 1897 — Jules Séglas
  { text: 'Y en 1897, otro médico francés, Jules Séglas,', startFrame: 2064, endFrame: 2166, highlight: 'Jules Séglas,' },
  { text: 'le dio su nombre definitivo:', startFrame: 2168, endFrame: 2212, highlight: 'nombre definitivo:' },

  // Escena 14: Definición final — Síndrome de Cotard
  { text: 'Síndrome de Cotard.', startFrame: 2222, endFrame: 2266, highlight: 'Síndrome de Cotard.' },
  { text: 'La convicción de estar muerto, o de no existir,', startFrame: 2272, endFrame: 2346, highlight: 'estar muerto,' },
  { text: 'mientras sigues respirando.', startFrame: 2352, endFrame: 2410, highlight: 'sigues respirando.' },
];
