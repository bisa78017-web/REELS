// Fichas de enfermedades hereditarias. Las cifras epidemiológicas son aproximadas y varían
// según la población y la fuente; se indican como rangos orientativos.

export interface Disease {
  id: string;
  name: string;
  category: 'Cromosómica' | 'Autosómica dominante' | 'Autosómica recesiva' | 'Ligada al X' | 'Expansión de repeticiones';
  gene?: string;
  locus?: string;
  karyotype?: string;
  inheritance: string;
  frequency: string;
  mechanism: string;
  clinical: string[];
  diagnosis: string[];
  management: string[];
  keyFact: string;
}

export const DISEASES: Disease[] = [
  {
    id: 'down', name: 'Síndrome de Down', category: 'Cromosómica', karyotype: '47,XX,+21 / 47,XY,+21',
    inheritance: 'Esporádica en la mayoría (no disyunción); hereditaria en algunas translocaciones robertsonianas.',
    frequency: '≈ 1/700–1/800 nacidos vivos (depende de la edad materna y del cribado prenatal).',
    mechanism: '≈95 % trisomía libre por no disyunción (la mayoría de origen materno, sobre todo en meiosis I); ≈3–4 % translocación robertsoniana; ≈1–2 % mosaicismo.',
    clinical: ['Hipotonía y discapacidad intelectual de grado variable', 'Rasgos faciales característicos, pliegue palmar único', 'Cardiopatía congénita en ≈40–50 % (defecto del canal auriculoventricular)', 'Mayor riesgo de leucemia, hipotiroidismo y Alzheimer precoz (gen APP en el cromosoma 21)'],
    diagnosis: ['Cribado prenatal (bioquímico, translucencia nucal, ADN fetal libre)', 'Confirmación por cariotipo o QF-PCR / FISH'],
    management: ['Seguimiento multidisciplinar', 'Ecocardiografía al nacer, control tiroideo y auditivo', 'Atención temprana'],
    keyFact: 'El riesgo aumenta con la edad materna; ante una translocación robertsoniana se debe estudiar el cariotipo de los padres.',
  },
  {
    id: 'edwards', name: 'Síndrome de Edwards', category: 'Cromosómica', karyotype: '47,XX,+18 / 47,XY,+18',
    inheritance: 'Esporádica (no disyunción).', frequency: '≈ 1/5000–1/6000 nacidos vivos.',
    mechanism: 'Trisomía del cromosoma 18, generalmente por no disyunción materna.',
    clinical: ['Retraso del crecimiento intrauterino', 'Puños cerrados con dedos superpuestos, pies en mecedora', 'Cardiopatías congénitas frecuentes', 'Alta mortalidad: la mayoría no supera el primer año'],
    diagnosis: ['Ecografía prenatal y ADN fetal libre', 'Cariotipo'], management: ['Cuidados individualizados y paliativos según el caso'],
    keyFact: 'Es la segunda trisomía autosómica más frecuente en nacidos vivos.',
  },
  {
    id: 'patau', name: 'Síndrome de Patau', category: 'Cromosómica', karyotype: '47,XX,+13 / 47,XY,+13',
    inheritance: 'Esporádica; una parte por translocación robertsoniana.', frequency: '≈ 1/10 000–1/20 000 nacidos vivos.',
    mechanism: 'Trisomía del cromosoma 13.',
    clinical: ['Holoprosencefalia', 'Labio y paladar hendidos, microftalmía', 'Polidactilia postaxial', 'Aplasia cutis; alta mortalidad en el primer año'],
    diagnosis: ['Ecografía prenatal', 'Cariotipo'], management: ['Cuidados individualizados'],
    keyFact: 'Las trisomías 13, 18 y 21 son las únicas trisomías autosómicas completas compatibles con nacimientos vivos.',
  },
  {
    id: 'turner', name: 'Síndrome de Turner', category: 'Cromosómica', karyotype: '45,X (y mosaicos)',
    inheritance: 'Esporádica.', frequency: '≈ 1/2000–1/2500 recién nacidas.',
    mechanism: 'Monosomía del X (≈45–50 % 45,X; el resto mosaicos o anomalías estructurales del X). Con frecuencia se pierde el X paterno.',
    clinical: ['Talla baja (haploinsuficiencia de SHOX)', 'Disgenesia gonadal e insuficiencia ovárica', 'Linfedema neonatal, cuello alado', 'Coartación de aorta y válvula aórtica bicúspide', 'Inteligencia habitualmente normal'],
    diagnosis: ['Cariotipo (contar suficientes metafases para detectar mosaicos)'],
    management: ['Hormona de crecimiento', 'Terapia estrogénica para la pubertad', 'Seguimiento cardiológico y renal'],
    keyFact: 'Es la única monosomía completa compatible con la vida, aunque la mayoría de las concepciones 45,X se pierden.',
  },
  {
    id: 'klinefelter', name: 'Síndrome de Klinefelter', category: 'Cromosómica', karyotype: '47,XXY',
    inheritance: 'Esporádica (no disyunción materna o paterna).', frequency: '≈ 1/500–1/1000 varones; muchos casos no se diagnostican.',
    mechanism: 'Cromosoma X adicional en un varón.',
    clinical: ['Testículos pequeños, hipogonadismo hipergonadotrópico', 'Infertilidad (azoospermia frecuente)', 'Talla alta, ginecomastia', 'Dificultades de aprendizaje del lenguaje en algunos'],
    diagnosis: ['Cariotipo', 'FSH y LH elevadas, testosterona baja'], management: ['Testosterona', 'Técnicas de reproducción asistida (extracción de espermatozoides testiculares)'],
    keyFact: 'Es la causa genética más frecuente de hipogonadismo e infertilidad masculina.',
  },
  {
    id: 'cf', name: 'Fibrosis quística', category: 'Autosómica recesiva', gene: 'CFTR', locus: '7q31.2',
    inheritance: 'Autosómica recesiva: hijos de dos portadores tienen 25 % de riesgo.', frequency: '≈ 1/2500–1/3500 en población de ascendencia europea; portadores ≈ 1/25.',
    mechanism: 'CFTR es un canal de cloruro regulado por AMPc. La variante más frecuente, F508del (c.1521_1523delCTT), provoca plegamiento defectuoso y degradación de la proteína.',
    clinical: ['Infecciones pulmonares crónicas y bronquiectasias', 'Insuficiencia pancreática exocrina, íleo meconial', 'Infertilidad masculina (ausencia congénita de conductos deferentes)', 'Sudor salado'],
    diagnosis: ['Cribado neonatal (tripsinógeno inmunorreactivo)', 'Test del sudor: cloro ≥ 60 mmol/L', 'Estudio genético de CFTR'],
    management: ['Fisioterapia respiratoria y antibióticos', 'Enzimas pancreáticas', 'Moduladores de CFTR (p. ej., elexacaftor/tezacaftor/ivacaftor)'],
    keyFact: 'F508del es una deleción en marco: se pierde un único aminoácido (fenilalanina 508).',
  },
  {
    id: 'sickle', name: 'Anemia falciforme', category: 'Autosómica recesiva', gene: 'HBB', locus: '11p15.4',
    inheritance: 'Autosómica recesiva (los heterocigotos tienen rasgo falciforme).', frequency: 'Alta en África subsahariana, Mediterráneo, Oriente Medio e India.',
    mechanism: 'Variante c.20A>T (GAG→GTG), p.Glu7Val (clásicamente Glu6Val): la HbS desoxigenada polimeriza y deforma los eritrocitos.',
    clinical: ['Anemia hemolítica crónica', 'Crisis vasooclusivas dolorosas', 'Asplenia funcional e infecciones', 'Síndrome torácico agudo, ictus'],
    diagnosis: ['Electroforesis o HPLC de hemoglobinas', 'Cribado neonatal', 'Estudio molecular'],
    management: ['Hidroxiurea', 'Profilaxis antibiótica y vacunación', 'Transfusiones; trasplante de progenitores y terapias génicas'],
    keyFact: 'Los heterocigotos tienen cierta protección frente a la malaria grave (ventaja del heterocigoto).',
  },
  {
    id: 'hemoA', name: 'Hemofilia A', category: 'Ligada al X', gene: 'F8', locus: 'Xq28',
    inheritance: 'Recesiva ligada al X: afecta sobre todo a varones; las madres portadoras transmiten el alelo al 50 % de sus hijos.', frequency: '≈ 1/5000 varones nacidos.',
    mechanism: 'Déficit de factor VIII de la coagulación. La inversión del intrón 22 causa casi la mitad de los casos graves.',
    clinical: ['Hemartrosis y hematomas musculares', 'Sangrado prolongado tras cirugía o traumatismo'],
    diagnosis: ['TTPa prolongado con TP normal', 'Actividad de factor VIII reducida', 'Estudio genético'],
    management: ['Factor VIII recombinante o derivado de plasma', 'Emicizumab', 'Terapia génica en casos seleccionados'],
    keyFact: 'Un varón afectado transmite el alelo a todas sus hijas (portadoras obligadas) y a ninguno de sus hijos.',
  },
  {
    id: 'hemoB', name: 'Hemofilia B', category: 'Ligada al X', gene: 'F9', locus: 'Xq27.1',
    inheritance: 'Recesiva ligada al X.', frequency: '≈ 1/25 000–1/30 000 varones nacidos.',
    mechanism: 'Déficit de factor IX.', clinical: ['Clínicamente indistinguible de la hemofilia A'],
    diagnosis: ['TTPa prolongado, factor IX bajo'], management: ['Factor IX', 'Terapia génica'],
    keyFact: 'Solo la dosificación de factores distingue la hemofilia A de la B.',
  },
  {
    id: 'dmd', name: 'Distrofia muscular de Duchenne', category: 'Ligada al X', gene: 'DMD', locus: 'Xp21.2',
    inheritance: 'Recesiva ligada al X; ≈1/3 de los casos por mutación de novo.', frequency: '≈ 1/3500–1/5000 varones nacidos.',
    mechanism: 'Ausencia de distrofina. DMD es uno de los genes humanos más grandes (≈2,2 Mb); las deleciones de exones son la causa más frecuente. Regla del marco: deleciones que alteran el marco → Duchenne; en marco → Becker (más leve).',
    clinical: ['Debilidad muscular proximal desde la infancia', 'Signo de Gowers, pseudohipertrofia de pantorrillas', 'Miocardiopatía, insuficiencia respiratoria'],
    diagnosis: ['CK muy elevada', 'MLPA / secuenciación de DMD'], management: ['Corticoides', 'Cuidados cardiorrespiratorios', 'Terapias de salto de exón en mutaciones seleccionadas'],
    keyFact: 'La regla del marco de lectura explica la diferencia entre Duchenne y Becker en la mayoría de los casos.',
  },
  {
    id: 'huntington', name: 'Enfermedad de Huntington', category: 'Expansión de repeticiones', gene: 'HTT', locus: '4p16.3',
    inheritance: 'Autosómica dominante con anticipación (especialmente por vía paterna).', frequency: '≈ 5–10/100 000 en población de ascendencia europea.',
    mechanism: 'Expansión del triplete CAG (poliglutamina) en HTT: ≥40 repeticiones penetrancia completa; 36–39 penetrancia reducida; 27–35 alelo intermedio (no patogénico pero inestable).',
    clinical: ['Corea y alteraciones motoras', 'Deterioro cognitivo', 'Síntomas psiquiátricos', 'Inicio habitual en la edad adulta'],
    diagnosis: ['Recuento de repeticiones CAG por PCR'], management: ['Tratamiento sintomático (p. ej., tetrabenazina)', 'Asesoramiento genético antes del test presintomático'],
    keyFact: 'Más repeticiones se asocian a inicio más precoz.',
  },
  {
    id: 'marfan', name: 'Síndrome de Marfan', category: 'Autosómica dominante', gene: 'FBN1', locus: '15q21.1',
    inheritance: 'Autosómica dominante; ≈25 % de novo.', frequency: '≈ 1/5000.',
    mechanism: 'Variantes de fibrilina-1, alteración de microfibrillas y de la señalización de TGF-β.',
    clinical: ['Dilatación de la raíz aórtica y riesgo de disección', 'Ectopia lentis', 'Aracnodactilia, talla alta, pectus'],
    diagnosis: ['Criterios de Ghent revisados', 'Ecocardiografía', 'Estudio de FBN1'], management: ['Betabloqueantes o ARA-II', 'Cirugía aórtica profiláctica'],
    keyFact: 'Muestra expresividad variable dentro de una misma familia.',
  },
  {
    id: 'achondro', name: 'Acondroplasia', category: 'Autosómica dominante', gene: 'FGFR3', locus: '4p16.3',
    inheritance: 'Autosómica dominante; ≈80 % de novo, asociada a edad paterna avanzada.', frequency: '≈ 1/15 000–1/40 000.',
    mechanism: 'Variante de ganancia de función p.Gly380Arg en casi todos los casos: activación constitutiva de FGFR3 que frena el crecimiento del cartílago.',
    clinical: ['Talla baja con acortamiento rizomélico', 'Macrocefalia', 'Estenosis del agujero magno'], diagnosis: ['Clínico-radiológico', 'Estudio de FGFR3'],
    management: ['Seguimiento neurológico y ortopédico', 'Vosoritida'], keyFact: 'El estado homocigoto suele ser letal.',
  },
  {
    id: 'pku', name: 'Fenilcetonuria', category: 'Autosómica recesiva', gene: 'PAH', locus: '12q23.2',
    inheritance: 'Autosómica recesiva.', frequency: '≈ 1/10 000–1/15 000 en población europea (varía mucho entre poblaciones).',
    mechanism: 'Déficit de fenilalanina hidroxilasa: acumulación de fenilalanina, tóxica para el cerebro en desarrollo.',
    clinical: ['Sin tratamiento: discapacidad intelectual, convulsiones, olor «a ratón»', 'Hipopigmentación'], diagnosis: ['Cribado neonatal (prueba del talón)'],
    management: ['Dieta baja en fenilalanina de por vida', 'Sapropterina en pacientes respondedores'], keyFact: 'Ejemplo clásico de enfermedad genética cuyo pronóstico cambia por completo con el cribado neonatal.',
  },
  {
    id: 'fragx', name: 'Síndrome del X frágil', category: 'Expansión de repeticiones', gene: 'FMR1', locus: 'Xq27.3',
    inheritance: 'Ligada al X, con expansión en la transmisión materna.', frequency: '≈ 1/4000–1/7000 varones.',
    mechanism: 'Expansión CGG en la región 5′ no traducida: < 45 normal, 45–54 intermedio, 55–200 premutación, > 200 mutación completa con metilación y silenciamiento de FMR1.',
    clinical: ['Discapacidad intelectual (causa hereditaria más frecuente)', 'Rasgos del espectro autista', 'Macroorquidismo pospuberal'], diagnosis: ['PCR y Southern blot / PCR con cebador de repetición'],
    management: ['Apoyo educativo y tratamiento sintomático'], keyFact: 'Las premutaciones causan FXTAS e insuficiencia ovárica prematura.',
  },
  {
    id: 'sma', name: 'Atrofia muscular espinal 5q', category: 'Autosómica recesiva', gene: 'SMN1', locus: '5q13.2',
    inheritance: 'Autosómica recesiva.', frequency: '≈ 1/10 000 nacidos vivos; portadores ≈ 1/50.',
    mechanism: '≈95 % deleción homocigota del exón 7 de SMN1. El número de copias del gen parálogo SMN2 modula la gravedad.',
    clinical: ['Degeneración de motoneuronas del asta anterior', 'Hipotonía y debilidad progresiva'], diagnosis: ['MLPA / qPCR de SMN1 y SMN2'],
    management: ['Nusinersen (oligonucleótido antisentido)', 'Onasemnogén abeparvovec (terapia génica)', 'Risdiplam'], keyFact: 'Ejemplo de terapia que modifica el empalme (de SMN2) para tratar una enfermedad genética.',
  },
  {
    id: 'tay', name: 'Enfermedad de Tay-Sachs', category: 'Autosómica recesiva', gene: 'HEXA', locus: '15q23',
    inheritance: 'Autosómica recesiva.', frequency: 'Más frecuente en judíos asquenazíes y otras poblaciones con efecto fundador.',
    mechanism: 'Déficit de hexosaminidasa A: acumulación lisosomal de gangliósido GM2 en neuronas.',
    clinical: ['Regresión del desarrollo en el primer año', 'Mancha rojo cereza en la mácula', 'Hiperacusia'], diagnosis: ['Actividad enzimática', 'Estudio de HEXA'],
    management: ['Tratamiento de soporte'], keyFact: 'Los programas de detección de portadores redujeron mucho su incidencia en algunas poblaciones.',
  },
  {
    id: 'g6pd', name: 'Déficit de G6PD', category: 'Ligada al X', gene: 'G6PD', locus: 'Xq28',
    inheritance: 'Recesiva ligada al X.', frequency: 'Muy frecuente en el mundo, sobre todo en zonas con malaria endémica.',
    mechanism: 'Menor producción de NADPH en el eritrocito y vulnerabilidad al estrés oxidativo.',
    clinical: ['Hemólisis aguda tras habas (favismo), infecciones o fármacos oxidantes (primaquina, dapsona)', 'Ictericia neonatal'], diagnosis: ['Actividad enzimática de G6PD'],
    management: ['Evitar desencadenantes'], keyFact: 'Antes de prescribir primaquina o dapsona conviene conocer la actividad de G6PD.',
  },
];
