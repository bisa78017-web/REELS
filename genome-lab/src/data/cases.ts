export interface CaseStep {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  vignette: string;
  tags: string[];
  steps: CaseStep[];
  takeaway: string;
}

export const CASES: ClinicalCase[] = [
  {
    id: 'case-cf',
    title: 'Pareja sana con un hijo con fibrosis quística',
    vignette: 'Una pareja sin antecedentes tiene un primer hijo diagnosticado de fibrosis quística (test del sudor positivo, dos variantes patogénicas de CFTR). Acuden a consulta de asesoramiento genético para un segundo embarazo.',
    tags: ['Autosómica recesiva', 'Asesoramiento genético'],
    steps: [
      { prompt: 'Si ambos padres son sanos pero tienen un hijo afectado, ¿cuál es su genotipo más probable?', options: ['Ambos homocigotos sanos', 'Ambos portadores heterocigotos', 'Uno afectado y otro sano', 'Ambos afectados'], answer: 1, explanation: 'Para un hijo afectado (homocigoto recesivo) cada progenitor sano debe aportar un alelo recesivo: ambos son portadores (Ff).' },
      { prompt: '¿Cuál es el riesgo de que el próximo hijo esté afectado?', options: ['0 %', '25 %', '50 %', '100 %'], answer: 1, explanation: 'Ff × Ff → 1/4 FF, 1/2 Ff, 1/4 ff. El riesgo de afectado (ff) es 25 % en cada embarazo, independientemente de los hijos anteriores.' },
      { prompt: 'El nuevo bebé nace sano. ¿Qué probabilidad tiene de ser portador?', options: ['1/4', '1/2', '2/3', '1'], answer: 2, explanation: 'Entre los hijos sanos (FF o Ff en proporción 1:2), la probabilidad de ser portador es 2/3.' },
    ],
    takeaway: 'En las enfermedades autosómicas recesivas, dos portadores tienen un 25 % de riesgo en cada embarazo; un hijo sano tiene 2/3 de probabilidad de ser portador.',
  },
  {
    id: 'case-down',
    title: 'Cribado prenatal alterado',
    vignette: 'Una gestante de 39 años obtiene un cribado combinado del primer trimestre con riesgo alto de trisomía 21 (translucencia nucal aumentada). Se realiza un test de ADN fetal libre, también de alto riesgo.',
    tags: ['Cromosómica', 'Prenatal'],
    steps: [
      { prompt: '¿Qué prueba confirma el diagnóstico?', options: ['Repetir el cribado', 'Cariotipo fetal (amniocentesis o biopsia corial)', 'Ecografía de las 20 semanas', 'Grupo sanguíneo'], answer: 1, explanation: 'El ADN fetal libre es cribado, no diagnóstico. La confirmación requiere un estudio del cariotipo fetal (QF-PCR/cariotipo) por técnica invasiva.' },
      { prompt: 'El cariotipo es 47,XX,+21 por trisomía libre. ¿Cuál es el mecanismo más probable?', options: ['Translocación heredada del padre', 'No disyunción, habitualmente materna en meiosis I', 'Mosaicismo poscigótico', 'Deleción'], answer: 1, explanation: 'La trisomía 21 libre (≈95 %) se debe a no disyunción, con más frecuencia materna y en meiosis I; el riesgo sube con la edad materna.' },
      { prompt: 'Si en cambio el cariotipo mostrara una translocación robertsoniana der(14;21), ¿qué estaría indicado?', options: ['Nada adicional', 'Estudiar el cariotipo de los progenitores', 'Repetir el ADN fetal libre', 'Tratamiento intrauterino'], answer: 1, explanation: 'Una translocación puede estar heredada de un progenitor portador equilibrado, con riesgo de recurrencia elevado: se estudia el cariotipo parental.' },
    ],
    takeaway: 'El cribado estima riesgo; el diagnóstico se confirma con el cariotipo. Ante una translocación conviene estudiar a los padres por el riesgo de recurrencia.',
  },
  {
    id: 'case-hemo',
    title: 'Niño con hematomas y hemartrosis',
    vignette: 'Un niño de 3 años presenta hematomas fáciles y una hemartrosis de rodilla tras un golpe leve. El TTPa está prolongado y el TP es normal. Un tío materno tuvo problemas de sangrado.',
    tags: ['Ligada al X', 'Coagulación'],
    steps: [
      { prompt: 'El patrón (varón afectado, tío materno afectado, padres sanos) sugiere herencia:', options: ['Autosómica dominante', 'Recesiva ligada al X', 'Mitocondrial', 'Autosómica recesiva'], answer: 1, explanation: 'Varones afectados en distintas generaciones por vía materna, sin transmisión varón-varón: herencia recesiva ligada al X.' },
      { prompt: 'El TTPa prolongado con TP normal y factor VIII bajo indica:', options: ['Hemofilia A', 'Hemofilia B', 'Enfermedad de von Willebrand tipo 3', 'Déficit de vitamina K'], answer: 0, explanation: 'El déficit de factor VIII (vía intrínseca) alarga el TTPa con TP normal: hemofilia A. La hemofilia B es por déficit de factor IX.' },
      { prompt: 'La madre del niño, ¿qué es desde el punto de vista genético?', options: ['Afectada', 'Portadora obligada', 'No portadora', 'Homocigota sana'], answer: 1, explanation: 'Con un hijo afectado y un hermano afectado, la madre es portadora obligada (XᴴXʰ).' },
      { prompt: 'Si esta madre portadora tiene hijas con un hombre sano, ¿qué proporción de las hijas serán portadoras?', options: ['Ninguna', '1/2', 'Todas', '1/4'], answer: 1, explanation: 'XᴴXʰ × XᴴY → hijas XᴴXᴴ o XᴴXʰ en proporción 1:1: la mitad de las hijas serán portadoras.' },
    ],
    takeaway: 'La hemofilia A (déficit de factor VIII) es recesiva ligada al X; la madre de un afectado con antecedentes maternos es portadora obligada.',
  },
  {
    id: 'case-sickle',
    title: 'Anemia en un lactante con antecedentes familiares',
    vignette: 'Un lactante de origen subsahariano presenta anemia hemolítica y crisis de dolor. La electroforesis de hemoglobinas muestra predominio de HbS. Ambos padres tienen "rasgo falciforme".',
    tags: ['Autosómica recesiva', 'Hematología'],
    steps: [
      { prompt: 'El "rasgo falciforme" de los padres corresponde a:', options: ['Homocigotos HbS', 'Heterocigotos (HbA/HbS)', 'Homocigotos HbA', 'Portadores de talasemia'], answer: 1, explanation: 'El rasgo falciforme es el estado heterocigoto (HbA/HbS): suele ser asintomático.' },
      { prompt: 'La mutación responsable (c.20A>T en HBB) es una mutación:', options: ['Silenciosa', 'De sentido erróneo (Glu→Val)', 'Sin sentido', 'De desplazamiento del marco'], answer: 1, explanation: 'GAG→GTG cambia glutamato por valina (p.Glu6Val): mutación missense que hace polimerizar la HbS desoxigenada.' },
      { prompt: '¿Por qué el rasgo falciforme es frecuente en zonas con malaria?', options: ['Aumenta la fertilidad', 'Protege parcialmente frente a la malaria grave (ventaja del heterocigoto)', 'No tiene relación', 'Causa inmunidad total'], answer: 1, explanation: 'Los heterocigotos tienen cierta protección frente a Plasmodium falciparum, lo que mantiene alta la frecuencia del alelo por selección equilibradora.' },
    ],
    takeaway: 'La anemia falciforme es autosómica recesiva por una mutación missense (Glu6Val); el heterocigoto está protegido frente a la malaria grave.',
  },
  {
    id: 'case-hunt',
    title: 'Trastorno del movimiento de inicio en el adulto',
    vignette: 'Un hombre de 42 años consulta por movimientos coreicos, irritabilidad y deterioro cognitivo. Su padre falleció con un cuadro similar iniciado a los 50 años. El estudio genético muestra 44 repeticiones CAG en HTT.',
    tags: ['Autosómica dominante', 'Expansión de repeticiones'],
    steps: [
      { prompt: 'El número de repeticiones CAG (44) indica:', options: ['Rango normal', 'Alelo intermedio', 'Penetrancia completa de enfermedad de Huntington', 'No concluyente'], answer: 2, explanation: '≥40 repeticiones se asocian a penetrancia completa; 36–39 penetrancia reducida; 27–35 alelo intermedio.' },
      { prompt: 'Que la enfermedad apareciera antes en el hijo que en el padre ilustra el fenómeno de:', options: ['Mosaicismo', 'Anticipación', 'Impronta', 'Heteroplasmia'], answer: 1, explanation: 'La anticipación (inicio más precoz en generaciones sucesivas) se asocia a la expansión de las repeticiones, sobre todo en la transmisión paterna.' },
      { prompt: 'Para cada hijo de este paciente, el riesgo de heredar el alelo expandido es:', options: ['25 %', '50 %', '75 %', '100 %'], answer: 1, explanation: 'La enfermedad es autosómica dominante: cada descendiente tiene un 50 % de probabilidad de heredar el alelo.' },
    ],
    takeaway: 'La enfermedad de Huntington es autosómica dominante por expansión de CAG (≥40 patogénico) con anticipación; el riesgo para la descendencia es del 50 %.',
  },
  {
    id: 'case-turner',
    title: 'Adolescente con talla baja y amenorrea',
    vignette: 'Una adolescente de 15 años consulta por talla baja y ausencia de desarrollo puberal (amenorrea primaria). En la exploración destaca un cuello alado y antecedente de linfedema en el período neonatal.',
    tags: ['Cromosómica', 'Endocrinología'],
    steps: [
      { prompt: '¿Qué cariotipo es más compatible con el cuadro?', options: ['47,XXX', '45,X', '47,XXY', '46,XX'], answer: 1, explanation: 'Talla baja, disgenesia gonadal, cuello alado y linfedema neonatal son típicos del síndrome de Turner (45,X).' },
      { prompt: 'La talla baja se relaciona sobre todo con la haploinsuficiencia del gen:', options: ['SRY', 'SHOX', 'FMR1', 'DMD'], answer: 1, explanation: 'SHOX, en la región pseudoautosómica del X e Y, es clave para el crecimiento; su haploinsuficiencia explica la talla baja.' },
      { prompt: '¿Qué estudio cardiológico está especialmente indicado?', options: ['Ninguno', 'Descartar coartación de aorta y válvula aórtica bicúspide', 'Solo electrocardiograma', 'Cateterismo urgente'], answer: 1, explanation: 'El síndrome de Turner se asocia a cardiopatías del lado izquierdo (coartación de aorta, válvula aórtica bicúspide): se realiza ecocardiografía.' },
    ],
    takeaway: 'El síndrome de Turner (45,X) cursa con talla baja (SHOX), disgenesia gonadal y cardiopatías congénitas que deben descartarse.',
  },
];
