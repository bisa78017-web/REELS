export interface Question {
  id: string;
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  topic: string;
  questions: Question[];
}

export const QUIZZES: Quiz[] = [
  {
    id: 'q-mol',
    title: 'ADN, ARN y estructura',
    topic: 'Biología molecular',
    questions: [
      { id: 'm1', q: 'En una molécula de ADN bicatenario, el 20 % de las bases es adenina. ¿Qué porcentaje es citosina?', options: ['20 %', '30 %', '40 %', '60 %'], answer: 1, explanation: 'Por Chargaff, A = T = 20 %, así que A+T = 40 % y G+C = 60 %. Como G = C, la citosina es 30 %.' },
      { id: 'm2', q: '¿Cuál de estos componentes está en el ARN pero no en el ADN?', options: ['Timina', 'Uracilo', 'Adenina', 'Fosfato'], answer: 1, explanation: 'El ARN usa uracilo en lugar de timina; también tiene ribosa (con 2′-OH) en vez de desoxirribosa.' },
      { id: 'm3', q: 'El par de bases G·C es más estable que A·T porque:', options: ['G y C son purinas', 'forma 3 puentes de hidrógeno frente a 2', 'tiene un grupo metilo adicional', 'no requiere apilamiento'], answer: 1, explanation: 'G·C forma 3 puentes de hidrógeno y A·T solo 2; por eso las regiones ricas en GC tienen mayor Tm.' },
      { id: 'm4', q: 'Que las hebras del ADN sean antiparalelas significa que:', options: ['tienen la misma secuencia', 'van en sentidos opuestos (5′→3′ y 3′→5′)', 'no se emparejan', 'son idénticas'], answer: 1, explanation: 'Una hebra va 5′→3′ y la complementaria 3′→5′.' },
      { id: 'm5', q: 'El enlace que une un nucleótido con el siguiente en una hebra es:', options: ['puente de hidrógeno', 'enlace peptídico', 'enlace fosfodiéster', 'enlace glicosídico'], answer: 2, explanation: 'El enlace fosfodiéster une el 3′-OH de un nucleótido con el 5′-fosfato del siguiente. El glicosídico une la base al azúcar.' },
      { id: 'm6', q: 'La doble hélice de ADN en su forma B es:', options: ['levógira, 11 pb/vuelta', 'dextrógira, ≈10,5 pb/vuelta', 'dextrógira, 20 pb/vuelta', 'sin surcos'], answer: 1, explanation: 'La forma B es dextrógira, con ≈10,5 pb por vuelta y surcos mayor y menor.' },
      { id: 'm7', q: 'Al calentar el ADN por encima de su Tm:', options: ['se forman más puentes de hidrógeno', 'las hebras se separan (desnaturalización)', 'aumenta el superenrollamiento', 'se sintetiza ARN'], answer: 1, explanation: 'La Tm es la temperatura a la que la mitad del ADN está desnaturalizado; por encima, las hebras se separan. Esto se acompaña de efecto hipercrómico.' },
      { id: 'm8', q: '¿Qué secuencia es el complemento inverso de 5′-ATGC-3′?', options: ["5′-TACG-3′", "5′-GCAT-3′", "5′-CGTA-3′", "5′-ATGC-3′"], answer: 1, explanation: 'Complemento: TACG; invertido (5′→3′): GCAT.' },
    ],
  },
  {
    id: 'q-rep',
    title: 'Replicación del ADN',
    topic: 'Biología molecular',
    questions: [
      { id: 'r1', q: 'La ADN polimerasa sintetiza el ADN únicamente en sentido:', options: ["3′→5′", "5′→3′", 'ambos', 'depende de la hebra'], answer: 1, explanation: 'Siempre añade nucleótidos al extremo 3′-OH, por lo que crece 5′→3′. Esto obliga a la síntesis discontinua en la hebra retrasada.' },
      { id: 'r2', q: 'Los fragmentos de Okazaki se forman en:', options: ['la hebra adelantada', 'la hebra retrasada', 'ambas por igual', 'el cebador'], answer: 1, explanation: 'En la hebra retrasada, cuyo molde se expone en dirección contraria al avance de la horquilla.' },
      { id: 'r3', q: 'La enzima que alivia el superenrollamiento por delante de la horquilla es:', options: ['helicasa', 'primasa', 'topoisomerasa', 'ligasa'], answer: 2, explanation: 'La topoisomerasa (girasa en bacterias) corta y vuelve a unir el ADN para relajar la tensión torsional.' },
      { id: 'r4', q: '¿Por qué se necesita un cebador de ARN?', options: ['para abrir la hélice', 'porque la polimerasa no inicia cadenas de novo', 'para sellar mellas', 'para eliminar intrones'], answer: 1, explanation: 'La ADN polimerasa necesita un extremo 3′-OH previo; la primasa lo aporta sintetizando un cebador de ARN.' },
      { id: 'r5', q: 'El experimento de Meselson y Stahl demostró que la replicación es:', options: ['conservativa', 'dispersiva', 'semiconservativa', 'bidireccional'], answer: 2, explanation: 'Cada molécula hija conserva una hebra parental y una nueva.' },
      { id: 'r6', q: 'La ADN ligasa:', options: ['separa las hebras', 'sella las mellas entre fragmentos de Okazaki', 'añade la cola poli(A)', 'sintetiza cebadores'], answer: 1, explanation: 'Forma el enlace fosfodiéster que une fragmentos contiguos tras sustituir el cebador por ADN.' },
      { id: 'r7', q: 'El problema de la replicación de los extremos de los cromosomas lineales se resuelve con:', options: ['la helicasa', 'la telomerasa', 'la topoisomerasa', 'la ligasa'], answer: 1, explanation: 'La telomerasa, una transcriptasa inversa con su propio molde de ARN, alarga los telómeros.' },
    ],
  },
  {
    id: 'q-exp',
    title: 'Expresión génica',
    topic: 'Biología molecular',
    questions: [
      { id: 'e1', q: 'Un codón está formado por:', options: ['1 nucleótido', '2 nucleótidos', '3 nucleótidos', '4 nucleótidos'], answer: 2, explanation: 'Cada codón son 3 nucleótidos (triplete) que especifican un aminoácido o la terminación.' },
      { id: 'e2', q: 'El codón de inicio de la traducción es:', options: ['UAA', 'AUG', 'UGA', 'GUA'], answer: 1, explanation: 'AUG codifica metionina y marca el inicio. UAA, UAG y UGA son de terminación.' },
      { id: 'e3', q: 'Si el molde de ADN es 3′-TAC-5′, el codón del ARNm será:', options: ['AUG', 'UAC', 'ATG', 'GUA'], answer: 0, explanation: 'El ARN es complementario y antiparalelo al molde: 3′-TAC-5′ → 5′-AUG-3′.' },
      { id: 'e4', q: 'Que el código genético sea "degenerado" significa que:', options: ['un codón codifica varios aminoácidos', 'varios codones codifican el mismo aminoácido', 'algunos codones no funcionan', 'el código cambia con el tiempo'], answer: 1, explanation: 'Hay redundancia: 61 codones con sentido para 20 aminoácidos, así que la mayoría tiene codones sinónimos.' },
      { id: 'e5', q: 'En el empalme (splicing) del pre-ARNm se eliminan:', options: ['los exones', 'los intrones', 'la caperuza', 'la cola poli(A)'], answer: 1, explanation: 'Se eliminan los intrones y se unen los exones. La mayoría de los intrones siguen la regla GU-AG.' },
      { id: 'e6', q: 'La peptidil transferasa, que forma el enlace peptídico, es:', options: ['una proteína ribosómica', 'un ARN ribosómico (ribozima)', 'un ARNt', 'un factor de iniciación'], answer: 1, explanation: 'La actividad catalítica reside en el ARNr de la subunidad grande: es una ribozima.' },
      { id: 'e7', q: 'El anticodón se encuentra en:', options: ['el ARNm', 'el ARNt', 'el ARNr', 'el ADN'], answer: 1, explanation: 'El ARNt lleva el anticodón, que se empareja con el codón del ARNm, y transporta el aminoácido correspondiente.' },
      { id: 'e8', q: 'Una mutación que cambia un codón a UAA tiene efecto:', options: ['silencioso', 'de sentido erróneo', 'sin sentido (nonsense)', 'de inicio'], answer: 2, explanation: 'UAA es un codón de terminación: se crea un stop prematuro y la proteína se trunca.' },
    ],
  },
  {
    id: 'q-her',
    title: 'Herencia mendeliana',
    topic: 'Genética',
    questions: [
      { id: 'h1', q: 'Del cruce Aa × Aa, ¿qué proporción fenotípica se espera (dominancia completa)?', options: ['1:1', '3:1', '9:3:3:1', '1:2:1'], answer: 1, explanation: '3/4 muestran el fenotipo dominante y 1/4 el recesivo: proporción 3:1. La genotípica es 1:2:1.' },
      { id: 'h2', q: 'Un cruce de prueba (test cross) se hace con un individuo:', options: ['homocigoto dominante', 'homocigoto recesivo', 'heterocigoto', 'de genotipo desconocido'], answer: 1, explanation: 'Se cruza con un homocigoto recesivo para deducir el genotipo del otro progenitor a partir de la descendencia.' },
      { id: 'h3', q: 'Del cruce dihíbrido AaBb × AaBb (genes no ligados) se espera la proporción:', options: ['3:1', '1:1:1:1', '9:3:3:1', '1:2:1'], answer: 2, explanation: 'La distribución independiente de dos genes heterocigotos da 9:3:3:1 en la F2.' },
      { id: 'h4', q: 'Dos padres de grupo sanguíneo AB. ¿Qué grupos pueden tener los hijos?', options: ['solo AB', 'A, B y AB', 'A, B, AB y O', 'solo O'], answer: 1, explanation: 'IAIB × IAIB → 1 IAIA (A) : 2 IAIB (AB) : 1 IBIB (B). No puede haber O porque ninguno aporta el alelo i.' },
      { id: 'h5', q: 'Padre de grupo O y madre de grupo AB. Grupos posibles de los hijos:', options: ['O y AB', 'A y B', 'solo O', 'A, B, AB y O'], answer: 1, explanation: 'ii × IAIB → IAi (A) e IBi (B). Ningún hijo será O ni AB.' },
      { id: 'h6', q: 'En la dominancia incompleta, el heterocigoto:', options: ['muestra el fenotipo dominante', 'muestra un fenotipo intermedio', 'expresa ambos fenotipos a la vez', 'no es viable'], answer: 1, explanation: 'Fenotipo intermedio (rojo × blanco → rosa). En la codominancia se expresan los dos a la vez.' },
      { id: 'h7', q: 'Una mujer portadora de hemofilia A (XᴴXʰ) con un hombre sano (XᴴY). Probabilidad de hijo varón afectado:', options: ['0', '1/4 del total', '1/2 de los varones', 'todos los varones'], answer: 1, explanation: 'La mitad de los varones (Xʰ Y) estará afectada; como la mitad de la descendencia son varones, es 1/4 del total.' },
      { id: 'h8', q: 'Si una enfermedad recesiva afecta a 1/10 000, ¿cuál es la frecuencia de portadores (Hardy-Weinberg)?', options: ['≈ 1/100', '≈ 1/50', '≈ 1/10 000', '≈ 1/2'], answer: 1, explanation: 'q² = 1/10 000 → q = 0,01; 2pq ≈ 2 × 0,99 × 0,01 ≈ 0,0198 ≈ 1/50.' },
    ],
  },
  {
    id: 'q-clin',
    title: 'Citogenética y genética clínica',
    topic: 'Genética clínica',
    questions: [
      { id: 'c1', q: 'El cariotipo 47,XY,+21 corresponde a:', options: ['síndrome de Turner', 'síndrome de Down', 'síndrome de Klinefelter', 'síndrome de Edwards'], answer: 1, explanation: 'Trisomía 21 en un varón: síndrome de Down.' },
      { id: 'c2', q: 'El cariotipo 45,X corresponde a:', options: ['síndrome de Klinefelter', 'síndrome de Turner', 'trisomía X', 'síndrome de Patau'], answer: 1, explanation: 'Monosomía del X: síndrome de Turner, la única monosomía completa viable.' },
      { id: 'c3', q: 'La causa más frecuente de las aneuploidías es:', options: ['la deleción', 'la no disyunción', 'la translocación', 'la inversión'], answer: 1, explanation: 'El fallo en la separación cromosómica durante la meiosis (no disyunción).' },
      { id: 'c4', q: 'Un error en la meiosis I se diferencia de uno en la meiosis II en que:', options: ['no produce aneuploidías', 'en MI no se separan los homólogos; en MII, las cromátidas hermanas', 'solo ocurre en varones', 'siempre es letal'], answer: 1, explanation: 'En MI fallan los homólogos (heterodisomía); en MII, las cromátidas hermanas (isodisomía).' },
      { id: 'c5', q: 'El riesgo de síndrome de Down aumenta principalmente con:', options: ['la edad paterna', 'la edad materna', 'el grupo sanguíneo', 'el tabaquismo'], answer: 1, explanation: 'La no disyunción materna en meiosis I es más frecuente al aumentar la edad materna.' },
      { id: 'c6', q: 'La mutación F508del de la fibrosis quística es:', options: ['una sustitución missense', 'una deleción en marco de un aminoácido', 'una mutación sin sentido', 'un desplazamiento del marco'], answer: 1, explanation: 'Elimina 3 nucleótidos (una fenilalanina), sin alterar el marco de lectura.' },
      { id: 'c7', q: 'La hemofilia A se hereda de forma:', options: ['autosómica dominante', 'autosómica recesiva', 'recesiva ligada al X', 'mitocondrial'], answer: 2, explanation: 'Recesiva ligada al X (gen F8): afecta sobre todo a varones.' },
      { id: 'c8', q: 'En un pedigrí, un carácter que nunca pasa de padre a hijo varón y afecta más a varones sugiere herencia:', options: ['autosómica dominante', 'ligada al X', 'ligada al Y', 'mitocondrial'], answer: 1, explanation: 'El varón da su Y (no su X) a los hijos varones, así que no hay transmisión varón-varón; el patrón con más varones afectados sugiere herencia ligada al X.' },
      { id: 'c9', q: 'La anticipación (inicio más precoz en generaciones sucesivas) es típica de:', options: ['las trisomías', 'las expansiones de tripletes', 'las deleciones', 'la codominancia'], answer: 1, explanation: 'Enfermedades por expansión de repeticiones como Huntington o X frágil.' },
    ],
  },
  {
    id: 'q-biotec',
    title: 'Biotecnología',
    topic: 'Biotecnología',
    questions: [
      { id: 'b1', q: 'En la PCR, la etapa de ~95 °C sirve para:', options: ['hibridar los cebadores', 'extender la cadena', 'desnaturalizar el ADN', 'activar la ligasa'], answer: 2, explanation: 'El calor separa las hebras (desnaturalización). Luego se baja para la hibridación de cebadores y se sube a 72 °C para la extensión.' },
      { id: 'b2', q: 'El enzima termoestable usado en la PCR es:', options: ['ADN ligasa', 'Taq polimerasa', 'helicasa', 'transcriptasa inversa'], answer: 1, explanation: 'La Taq polimerasa, de Thermus aquaticus, resiste los ciclos a 95 °C.' },
      { id: 'b3', q: 'En electroforesis en gel, el ADN migra hacia el polo positivo porque:', options: ['es más ligero', 'tiene carga negativa (fosfatos)', 'lo atrae el pocillo', 'está desnaturalizado'], answer: 1, explanation: 'El esqueleto de fosfatos es negativo, así que migra hacia el ánodo (+).' },
      { id: 'b4', q: 'En un gel, los fragmentos que migran más lejos del pocillo son:', options: ['los más grandes', 'los más pequeños', 'los circulares', 'los de mayor carga'], answer: 1, explanation: 'Los fragmentos pequeños atraviesan la malla de agarosa más rápido y avanzan más.' },
      { id: 'b5', q: 'La secuenciación de Sanger se basa en:', options: ['la PCR cuantitativa', 'didesoxinucleótidos que terminan la cadena', 'enzimas de restricción', 'hibridación con sondas'], answer: 1, explanation: 'Los ddNTP carecen de 3′-OH, por lo que detienen la elongación; los fragmentos se ordenan por tamaño.' },
      { id: 'b6', q: 'En CRISPR-Cas9 con SpCas9, el PAM necesario junto al protoespaciador es:', options: ['AAA', 'NGG', 'GU-AG', 'TATA'], answer: 1, explanation: 'SpCas9 requiere un PAM NGG inmediatamente 3′ del protoespaciador de 20 nt.' },
      { id: 'b7', q: 'Tras un corte de Cas9, la reparación por NHEJ con un indel no múltiplo de 3 en una CDS produce:', options: ['una mutación silenciosa', 'un desplazamiento del marco (knockout)', 'una inserción precisa', 'ningún cambio'], answer: 1, explanation: 'La NHEJ, propensa a indels, desplaza el marco y suele inactivar el gen.' },
      { id: 'b8', q: 'Las enzimas de restricción que dejan extremos cohesivos son útiles para clonar porque:', options: ['cortan al azar', 'generan extremos complementarios que facilitan la ligación', 'desnaturalizan el ADN', 'metilan el ADN'], answer: 1, explanation: 'Los extremos cohesivos (protuberantes) se aparean con fragmentos cortados por la misma enzima, facilitando su unión por la ligasa.' },
    ],
  },
];
