import { SubChunk } from '../../components/Subtitles';

export const EP01_FPS = 30;
export const EP01_TOTAL_FRAMES = 2458; // 81.92s exact clean voiceover duration

// Millisecond-synced to ep01_voz_clean.wav (0.00s - 81.92s)
// High-contrast dark pill subtitles placed safely at y = 79.5% so they NEVER cover characters!
export const EP01_SUBTITLES: SubChunk[] = [
  { text: 'La bandera arde', startFrame: 0, endFrame: 24, highlight: 'arde' },
  { text: 'sobre la hierba en el bosque,', startFrame: 24, endFrame: 73, highlight: 'bosque,' },
  { text: 'y quien encendió el fuego', startFrame: 73, endFrame: 114, highlight: 'fuego' },
  { text: 'tiene apenas 11 años.', startFrame: 114, endFrame: 154, highlight: '11 años.' },
  { text: 'Lo más inquietante es que,', startFrame: 169, endFrame: 206, highlight: 'inquietante' },
  { text: 'hace solo una semana,', startFrame: 206, endFrame: 248, highlight: 'una semana,' },
  { text: 'ni siquiera conocía a su enemigo.', startFrame: 248, endFrame: 312, highlight: 'enemigo.' },

  { text: 'Oklahoma, verano de 1954.', startFrame: 322, endFrame: 388, highlight: '1954.' },
  { text: 'El psicólogo Muzafer Sherif', startFrame: 408, endFrame: 446, highlight: 'Muzafer Sherif' },
  { text: 'reunió en Robbers Cave', startFrame: 446, endFrame: 486, highlight: 'Robbers Cave' },
  { text: 'a 22 chicos de 11 y 12 años.', startFrame: 486, endFrame: 544, highlight: '22 chicos' },
  { text: 'Todos de clase media, bien adaptados', startFrame: 554, endFrame: 612, highlight: 'bien adaptados' },
  { text: 'y sin ningún problema previo.', startFrame: 612, endFrame: 652, highlight: 'problema previo.' },

  { text: 'Los dividió en dos cabañas separadas.', startFrame: 665, endFrame: 714, highlight: 'dos cabañas' },
  { text: 'Al llegar, ni sabían', startFrame: 722, endFrame: 760 },
  { text: 'que había otro grupo en el bosque.', startFrame: 760, endFrame: 804, highlight: 'otro grupo' },
  { text: 'Cada equipo creó su identidad,', startFrame: 812, endFrame: 882, highlight: 'identidad,' },
  { text: 'su bandera y su nombre:', startFrame: 885, endFrame: 918, highlight: 'bandera' },
  { text: 'los Rattlers y los Eagles.', startFrame: 926, endFrame: 964, highlight: 'Rattlers' },

  { text: 'Todo era paz...', startFrame: 980, endFrame: 1002, highlight: 'paz...' },
  { text: 'hasta que Sherif añadió un torneo', startFrame: 1008, endFrame: 1068, highlight: 'torneo' },
  { text: 'de béisbol y tira y afloja,', startFrame: 1068, endFrame: 1110, highlight: 'tira y afloja,' },
  { text: 'con una sola regla:', startFrame: 1116, endFrame: 1150, highlight: 'una sola regla:' },
  { text: 'premios solo para el ganador.', startFrame: 1163, endFrame: 1222, highlight: 'el ganador.' },
  { text: 'Lo que gana uno, lo pierde el otro.', startFrame: 1232, endFrame: 1280, highlight: 'lo pierde el otro.' },
  { text: 'Bastó eso.', startFrame: 1293, endFrame: 1312, highlight: 'Bastó eso.' },

  { text: 'Primero, insultos en el comedor.', startFrame: 1323, endFrame: 1376, highlight: 'insultos' },
  { text: 'Luego, redadas nocturnas', startFrame: 1382, endFrame: 1418, highlight: 'redadas nocturnas' },
  { text: 'para saquear cabañas.', startFrame: 1418, endFrame: 1448, highlight: 'saquear cabañas.' },
  { text: 'Los Eagles quemaron la bandera', startFrame: 1455, endFrame: 1495, highlight: 'quemaron' },
  { text: 'de los Rattlers,', startFrame: 1495, endFrame: 1514, highlight: 'Rattlers,' },
  { text: 'y escondieron calcetines con piedras', startFrame: 1515, endFrame: 1579, highlight: 'calcetines con piedras' },
  { text: 'como armas.', startFrame: 1579, endFrame: 1598, highlight: 'armas.' },
  { text: 'Juntarlos a comer empeoró las peleas.', startFrame: 1610, endFrame: 1674, highlight: 'empeoró las peleas.' },

  { text: 'Entonces, Sherif cambió el juego.', startFrame: 1682, endFrame: 1734, highlight: 'cambió el juego.' },
  { text: 'Bloqueó en secreto el agua', startFrame: 1745, endFrame: 1798, highlight: 'el agua' },
  { text: 'y dejó el camión de comida', startFrame: 1800, endFrame: 1838, highlight: 'camión de comida' },
  { text: 'atascado en el barro.', startFrame: 1838, endFrame: 1868, highlight: 'en el barro.' },
  { text: 'Nadie podía ganar esa sed.', startFrame: 1879, endFrame: 1922, highlight: 'esa sed.' },

  { text: 'Sin darse cuenta, los dos grupos', startFrame: 1934, endFrame: 1970, highlight: 'los dos grupos' },
  { text: 'terminaron tirando juntos', startFrame: 1970, endFrame: 2002, highlight: 'tirando juntos' },
  { text: 'de la misma cuerda del tira y afloja', startFrame: 2002, endFrame: 2048, highlight: 'misma cuerda' },
  { text: 'para sacar el camión y reparar el agua.', startFrame: 2048, endFrame: 2104, highlight: 'reparar el agua.' },

  { text: 'Los chicos seguían siendo los mismos.', startFrame: 2118, endFrame: 2166, highlight: 'los mismos.' },
  { text: 'Lo único que cambió fue lo que querían.', startFrame: 2177, endFrame: 2234, highlight: 'lo que querían.' },
  { text: 'Eso se llama', startFrame: 2248, endFrame: 2284 },
  { text: 'teoría del conflicto realista:', startFrame: 2284, endFrame: 2326, highlight: 'conflicto realista:' },
  { text: 'no odiamos al otro por quién es,', startFrame: 2335, endFrame: 2388, highlight: 'por quién es,' },
  { text: 'sino por el juego en el que nos pusieron.', startFrame: 2394, endFrame: 2450, highlight: 'el juego' },
];
