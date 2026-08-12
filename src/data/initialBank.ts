import { Lesson, Question } from '../types';

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'les_prioridad_01',
    leccion_id: 'L01-PRIORIDAD',
    titulo: 'Prioridad de Paso en Cruces y Rotondas',
    tema: 'Prioridad de Paso',
    orden: 1,
    duracion_min: 3,
    contenido: `En Chile, la prioridad de paso en intersecciones sin señalizar se rige por la regla general de la **derecha**. 

**Reglas fundamentales de prioridad en Chile:**
1. **Regla de la derecha:** En un cruce sin discos Pare, Ceda el Paso o Semáforos, el vehículo que se aproxima por la derecha tiene la preferencia.
2. **Rotondas:** Todo vehículo que ya circula **dentro** de la rotonda tiene prioridad absoluta sobre los vehículos que van a ingresar.
3. **Virajes:** El conductor que gira a la izquierda debe ceder la preferencia a los vehículos que van derecho o giran a la derecha.
4. **Vehículos de Emergencia:** Ante sirena/baliza (Ambulancia, Bomberos, Carabineros), debes acercarte al costado derecho de la calzada y detenerte de inmediato.`,
    puntosClave: [
      'Al ingresar a una rotonda, cede el paso a quienes ya están circulando.',
      'Al virar a la izquierda, pierde la prioridad frente a los vehículos de frente.',
      'Vehículos sobre vías principales pavimentadas tienen prioridad sobre vías de tierra.',
    ],
    preguntas: [
      {
        id: 'q_pri_01',
        pregunta: '¿Quién tiene la preferencia al ingresar a una rotonda en Chile?',
        alternativa_1: 'El vehículo que intenta ingresar a la rotonda.',
        alternativa_2: 'El vehículo que ya está circulando dentro de la rotonda.',
        alternativa_3: 'El vehículo más pesado o de mayor volumen.',
        correcta: 2,
        explicacion: 'En Chile, por norma de CONASET, los vehículos que circulan por el interior de una rotonda tienen siempre prioridad de paso sobre los que van a ingresar.',
        tema: 'Prioridad de Paso',
        origen: 'Libro del Conductor CONASET, Pág. 78',
        doble_puntuacion: false,
      },
      {
        id: 'q_pri_02',
        pregunta: 'En un cruce no regulado sin señales ni semáforos, ¿quién tiene prioridad?',
        alternativa_1: 'El vehículo que viene por la izquierda del conductor.',
        alternativa_2: 'El vehículo que avanza a mayor velocidad.',
        alternativa_3: 'El vehículo que aparece por la derecha del conductor.',
        correcta: 3,
        explicacion: 'La regla general en cruces no regulados en Chile es la preferencia de la derecha (al que viene por la derecha se le cede el paso).',
        tema: 'Prioridad de Paso',
        origen: 'Libro del Conductor CONASET, Pág. 76',
        doble_puntuacion: false,
      },
      {
        id: 'q_pri_03',
        pregunta: 'Si viras a la izquierda en una intersección, ¿qué preferencia debes respetar?',
        alternativa_1: 'Tienes preferencia absoluta por estar cambiando de dirección.',
        alternativa_2: 'Debes ceder el paso a los vehículos que circulan en sentido contrario y van derecho.',
        alternativa_3: 'Solo debes ceder el paso si hay un peatón cruzando.',
        correcta: 2,
        explicacion: 'El conductor que efectúa un viraje a la izquierda pierde la prioridad y debe esperar a que pasen los vehículos que vienen de frente o viran a su derecha.',
        tema: 'Prioridad de Paso',
        origen: 'Libro del Conductor CONASET, Pág. 80',
        doble_puntuacion: false,
      },
    ],
  },
  {
    id: 'les_velocidad_01',
    leccion_id: 'L02-VELOCIDAD',
    titulo: 'Límites de Velocidad y Distancia de Reacción',
    tema: 'Límites de Velocidad',
    orden: 2,
    duracion_min: 3,
    contenido: `Respetar los límites de velocidad es crítico en la Ley de Tránsito de Chile.

**Límites máximos de velocidad para vehículos livianos (Clase B):**
- **Zona urbana:** 50 km/h (salvo que una señal indique otro límite).
- **Zona de colegio/hospital:** 30 km/h en horarios de entrada/salida o presencia de niños.
- **Caminos de una sola vía por sentido:** 100 km/h.
- **Carreteras de 2 o más pistas por sentido (Autopistas):** 120 km/h.

**Efecto físico de la velocidad:**
- La **distancia de reacción** se multiplica por la velocidad (aproximadamente multiplica el primer dígito por 3).
- La **distancia de frenado** aumenta con el **cuadrado** de la velocidad. Si duplicas la velocidad (de 50 a 100 km/h), la distancia de frenado se quadruplica (x4).`,
    puntosClave: [
      'En zona urbana el límite máximo general es de 50 km/h.',
      'En zonas escolares el límite estricto es de 30 km/h.',
      'Duplicar la velocidad significa multiplicar por 4 la distancia de frenado.',
    ],
    preguntas: [
      {
        id: 'q_vel_01',
        pregunta: '¿Cuál es el límite máximo de velocidad permitido para autos en zona urbana en Chile?',
        alternativa_1: '60 km/h',
        alternativa_2: '50 km/h',
        alternativa_3: '40 km/h',
        correcta: 2,
        explicacion: 'En Chile, la Ley N° 21.088 redujo la velocidad máxima urbana a 50 km/h para disminuir la severidad de atropellos.',
        tema: 'Límites de Velocidad',
        origen: 'Libro del Conductor CONASET, Pág. 45',
        doble_puntuacion: true,
      },
      {
        id: 'q_vel_02',
        pregunta: 'Si aumentas tu velocidad al doble (de 50 km/h a 100 km/h), ¿cuántas veces aumenta la distancia de frenado?',
        alternativa_1: 'Se duplica (aumenta 2 veces).',
        alternativa_2: 'Se triplica (aumenta 3 veces).',
        alternativa_3: 'Se cuadruplica (aumenta 4 veces).',
        correcta: 3,
        explicacion: 'La energía cinética aumenta con el cuadrado de la velocidad (v²). Por ende, si la velocidad se duplica, la distancia de frenado requerida aumenta 4 veces.',
        tema: 'Límites de Velocidad',
        origen: 'Libro del Conductor CONASET, Pág. 48',
        doble_puntuacion: true,
      },
      {
        id: 'q_vel_03',
        pregunta: 'En zonas de colegio en presencia de niños, ¿cuál es la velocidad máxima autorizada?',
        alternativa_1: '20 km/h',
        alternativa_2: '30 km/h',
        alternativa_3: '50 km/h',
        correcta: 2,
        explicacion: 'En zonas escolares la velocidad máxima permitida por la Ley de Tránsito es de 30 km/h.',
        tema: 'Límites de Velocidad',
        origen: 'Libro del Conductor CONASET, Pág. 46',
        doble_puntuacion: true,
      },
    ],
  },
  {
    id: 'les_alcohol_01',
    leccion_id: 'L03-ALCOHOL',
    titulo: 'Ley Alcoholes, Ley Emilia y Efectos en la Conducción',
    tema: 'Alcohol, Drogas y Cansancio',
    orden: 3,
    duracion_min: 4,
    contenido: `El alcohol y la conducción son incompatibles. En Chile rigen dos leyes de extrema gravedad:

**Niveles de alcohol en sangre en Chile:**
- **Bajo la influencia del alcohol:** Entre **0.31 y 0.79 gramos** de alcohol por litro de sangre.
- **Estado de ebriedad:** **0.8 gramos o más** de alcohol por litro de sangre.

**Normativa Legal:**
1. **Ley Tolerancia Cero:** Redujo los límites legales de alcohol y endureció la suspensión de licencias.
2. **Ley Emilia:** Sanciona con **cárcel efectiva de al menos 1 año** a conductores en estado de ebriedad que causen lesiones gravísimas o la muerte, o que se den a la fuga o se nieguen al alcotest.

**Efectos psicológicos:**
- El alcohol disminuye el campo visual (visión de túnel).
- Aumenta el tiempo de reacción y genera una falsa sensación de seguridad (sobreestimación de capacidades).`,
    puntosClave: [
      'Bajo la influencia del alcohol: de 0.3 a 0.79 g/l de sangre.',
      'Estado de ebriedad: de 0.8 g/l en adelante.',
      'Ley Emilia exige al menos 1 año de cárcel efectiva por accidentes graves con ebriedad.',
    ],
    preguntas: [
      {
        id: 'q_alc_01',
        pregunta: 'Según la ley chilena, ¿a partir de qué gramaje de alcohol por litro de sangre se considera "estado de ebriedad"?',
        alternativa_1: '0.3 gramos por litro de sangre.',
        alternativa_2: '0.5 gramos por litro de sangre.',
        alternativa_3: '0.8 gramos por litro de sangre.',
        correcta: 3,
        explicacion: 'En Chile, 0.3 a 0.79 g/l es bajo la influencia del alcohol, mientras que 0.8 g/l o más constituye legalmente estado de ebriedad.',
        tema: 'Alcohol, Drogas y Cansancio',
        origen: 'Libro del Conductor CONASET, Pág. 28',
        doble_puntuacion: true,
      },
      {
        id: 'q_alc_02',
        pregunta: '¿Qué sanción principal establece la Ley Emilia en caso de provocar la muerte conduciendo en estado de ebriedad?',
        alternativa_1: 'Solo suspensión de licencia por 6 meses y multa.',
        alternativa_2: 'Pena de cárcel efectiva de al menos 1 año.',
        alternativa_3: 'Cursos obligatorios de conducción nocturna.',
        correcta: 2,
        explicacion: 'La Ley Emilia establece penas de cárcel efectiva de al menos un año cuando un conductor ebrio provoca lesiones gravísimas o la muerte.',
        tema: 'Alcohol, Drogas y Cansancio',
        origen: 'Libro del Conductor CONASET, Pág. 30',
        doble_puntuacion: true,
      },
      {
        id: 'q_alc_03',
        pregunta: '¿Cómo afecta el consumo de alcohol a la capacidad visual del conductor?',
        alternativa_1: 'Mejora la visión periférica nocturna.',
        alternativa_2: 'Provoca el efecto de "visión en túnel", reduciendo la visión periférica.',
        alternativa_3: 'No altera la vista si la dosis es menor a 2 copas de vino.',
        correcta: 2,
        explicacion: 'El alcohol reduce considerablemente el campo visual, provocando visión de túnel y dificultades para juzgar distancias.',
        tema: 'Alcohol, Drogas y Cansancio',
        origen: 'Libro del Conductor CONASET, Pág. 26',
        doble_puntuacion: true,
      },
    ],
  },
  {
    id: 'les_senales_01',
    leccion_id: 'L04-SENALES',
    titulo: 'Señales Reglamentarias y de Advertencia',
    tema: 'Señalización de Tránsito',
    orden: 4,
    duracion_min: 3,
    contenido: `Las señales de tránsito en Chile se dividen en 3 familias principales:

1. **Señales Reglamentarias:** Notifican prohibiciones, restricciones o mandatos. Suelen ser redondas con borde rojo (salvo el PARE octagonal y CEDA EL PASO triangular). ¡Su desobediencia es una infracción grave o gravísima!
2. **Señales de Advertencia de Peligro:** Previenen sobre condiciones peligrosas en la vía. Son rombos de color amarillo con símbolos negros.
3. **Señales Informativas:** Guían al usuario hacia destinos o servicios. Tienen fondo azul o verde en autopistas, y marrón para atractivos turísticos.

**Demarcaciones en la calzada:**
- **Línea continua:** Prohibido adelantar o traspasar.
- **Línea discontinua:** Se permite adelantar siempre que sea seguro.
- **Hachurado:** Zona excluida de la circulación de vehículos.`,
    puntosClave: [
      'Señales redondas con borde rojo son reglamentarias (obligatorias).',
      'El disco PARE es octagonal para ser identificado incluso desde su parte trasera.',
      'Línea continua en la calzada no se puede traspasar bajo ninguna circunstancia.',
    ],
    preguntas: [
      {
        id: 'q_sen_01',
        pregunta: '¿Qué forma y color caracterizan a la señal reglamentaria de "Ceda el Paso" en Chile?',
        alternativa_1: 'Octágono de fondo rojo con letras blancas.',
        alternativa_2: 'Triángulo equilátero invertido con borde rojo y fondo blanco.',
        alternativa_3: 'Rombo amarillo con borde negro.',
        correcta: 2,
        explicacion: 'La señal Ceda el Paso es un triángulo con la punta hacia abajo, borde rojo y centro blanco o amarillo.',
        tema: 'Señalización de Tránsito',
        origen: 'Libro del Conductor CONASET, Pág. 92',
        doble_puntuacion: false,
      },
      {
        id: 'q_sen_02',
        pregunta: '¿Qué indica una línea continua de color blanco o amarillo pintada en el centro de la calzada?',
        alternativa_1: 'Que solo se puede adelantar a bicicletas.',
        alternativa_2: 'Que está estrictamente prohibido sobrepasar o traspasar esa línea.',
        alternativa_3: 'Que es una pista exclusiva de transporte público.',
        correcta: 2,
        explicacion: 'La línea continua delimita pistas y prohíbe el viraje o adelantamiento cruzándola.',
        tema: 'Señalización de Tránsito',
        origen: 'Libro del Conductor CONASET, Pág. 104',
        doble_puntuacion: false,
      },
      {
        id: 'q_sen_03',
        pregunta: 'Las señales de color amarillo con forma de rombo corresponden a:',
        alternativa_1: 'Señales informativas de turismo.',
        alternativa_2: 'Señales reglamentarias de prohibición de estacionar.',
        alternativa_3: 'Señales de advertencia de peligro.',
        correcta: 3,
        explicacion: 'Los rombos amarillos con borde y símbolo negro son señales preventivas o de advertencia de peligro.',
        tema: 'Señalización de Tránsito',
        origen: 'Libro del Conductor CONASET, Pág. 98',
        doble_puntuacion: false,
      },
    ],
  },
  {
    id: 'les_seguridad_01',
    leccion_id: 'L05-SEGURIDAD',
    titulo: 'Sistemas de Retención Infantil y Cinturón de Seguridad',
    tema: 'Conducción Segura',
    orden: 5,
    duracion_min: 3,
    contenido: `La seguridad pasiva protege la vida de los ocupantes en caso de colisión.

**Ley de Sistemas de Retención Infantil (Ley de Cunas en Chile):**
- **Menores de 12 años:** Tienen prohibido viajar en el asiento delantero. Deben ir siempre en el asiento trasero.
- **Niños hasta los 9 años** (o estatura de 135 cm y 33 kg): Deben viajar obligatoriamente en un Sistema de Retención Infantil (SRI / Silla de autos) adecuado a su peso y talla.
- **Bebés hasta los 2 años:** Deben viajar a contramarcha (mirando hacia atrás).

**Cinturón de Seguridad:**
- Es obligatorio para todos los ocupantes del vehículo, tanto delanteros como traseros.
- Reduce en más de un 50% el riesgo de muerte en un accidente grave.`,
    puntosClave: [
      'Menores de 12 años siempre deben viajar en los asientos traseros.',
      'Silla de niños obligatoria hasta los 9 años.',
      'Cinturón obligatorio en asientos traseros y delanteros.',
    ],
    preguntas: [
      {
        id: 'q_seg_01',
        pregunta: 'Hasta qué edad los niños deben viajar obligatoriamente en los asientos traseros de un automóvil en Chile?',
        alternativa_1: 'Hasta los 8 años de edad.',
        alternativa_2: 'Hasta cumplir los 12 años de edad.',
        alternativa_3: 'Hasta los 15 años de edad.',
        correcta: 2,
        explicacion: 'La ley prohíbe que niños menores de 12 años viajen en el asiento del copiloto; deben viajar atrás con cinturón o sistema de retención.',
        tema: 'Conducción Segura',
        origen: 'Libro del Conductor CONASET, Pág. 52',
        doble_puntuacion: true,
      },
      {
        id: 'q_seg_02',
        pregunta: 'La obligación de usar Sistema de Retención Infantil (silla de auto) rige para niños hasta los:',
        alternativa_1: '4 años de edad.',
        alternativa_2: '6 años de edad.',
        alternativa_3: '9 años de edad (o 135 cm de estatura / 33 kg).',
        correcta: 3,
        explicacion: 'En Chile, la ley exige silla o alzador obligatorio hasta cumplir los 9 años (o alcanzar 135 cm / 33 kg).',
        tema: 'Conducción Segura',
        origen: 'Libro del Conductor CONASET, Pág. 54',
        doble_puntuacion: true,
      },
    ],
  },
  {
    id: 'les_convivencia_01',
    leccion_id: 'L06-CONVIVENCIA',
    titulo: 'Ley de Convivencia Vial y Protección a Usuarios Vulnerables',
    tema: 'Convivencia Vial',
    orden: 6,
    duracion_min: 3,
    contenido: `La Ley de Convivencia Vial (Ley N° 21.088) busca equilibrar el espacio público y proteger a peatones, ciclistas y ciclos.

**Principales normas de convivencia vial:**
1. **Adelantamiento a ciclistas:** Debes mantener una distancia lateral MÍNIMA de **1.5 metros** al adelantar a un ciclista.
2. **Ciclovías:** Está prohibido estacionar o circular con vehículos motorizados sobre ciclovías o aceras.
3. **Paso Cebra:** Tienen preferencia absoluta los peatones que han iniciado o van a iniciar el cruce.
4. **Bocina:** Está prohibido usar la bocina para apurar a otros conductores o peatones. Solo debe usarse para prevenir un accidente inminente.`,
    puntosClave: [
      'Al adelantar a un ciclista debes dejar al menos 1.5 metros de distancia.',
      'Uso de bocina restringido únicamente a evitar accidentes.',
      'Respeto absoluto a peatones en pasos peatonales.',
    ],
    preguntas: [
      {
        id: 'q_conv_01',
        pregunta: '¿Cuál es la distancia lateral mínima que debe guardar un auto al adelantar a un ciclista?',
        alternativa_1: '0.5 metros.',
        alternativa_2: '1.0 metro.',
        alternativa_3: '1.5 metros.',
        correcta: 3,
        explicacion: 'La Ley de Convivencia Vial de Chile impone dejar al menos 1.5 metros de separación con el ciclista al sobrepasarlo.',
        tema: 'Convivencia Vial',
        origen: 'Libro del Conductor CONASET, Pág. 62',
        doble_puntuacion: false,
      },
      {
        id: 'q_conv_02',
        pregunta: '¿En qué caso está permitido utilizar la bocina del vehículo en ciudad?',
        alternativa_1: 'Para avisar al vehículo de adelante que la luz del semáforo cambió a verde.',
        alternativa_2: 'Únicamente para prevenir un accidente o peligro inminente.',
        alternativa_3: 'Para saludar a amigos o peatones en la vía pública.',
        correcta: 2,
        explicacion: 'La Ley de Tránsito prohíbe el uso de bocina excepto cuando sea estrictamente necesario para evitar una colisión o atropello.',
        tema: 'Convivencia Vial',
        origen: 'Libro del Conductor CONASET, Pág. 65',
        doble_puntuacion: false,
      },
    ],
  },
  {
    id: 'les_vehiculo_01',
    leccion_id: 'L07-VEHICULO',
    titulo: 'Luces Obligatorias y Sistema de Frenos ABS',
    tema: 'Funcionamiento del Vehículo',
    orden: 7,
    duracion_min: 3,
    contenido: `Conocer la mecánica básica del automóvil garantiza una conducción segura.

**Luces Obligatorias en Chile:**
- **Parte delantera:** 2 luces bajas, 2 luces altas y 2 luces viraje/intermitentes.
- **Parte trasera:** 2 luces rojas de posición, 2 luces de freno, 2 de viraje, luz de marcha atrás blanca y luz de patente.
- **Luces de circulación en rutas interurbanas:** Deben llevarse encendidas las luces bajas las 24 horas del día en rutas e interurbanas.

**Frenos ABS (Antilock Braking System):**
- Impiden que las ruedas se bloqueen durante una frenada de emergencia.
- Permite al conductor mantener el control de la dirección del vehículo mientras frena a fondo.`,
    puntosClave: [
      'Encender luces bajas de día en autopistas y rutas interurbanas.',
      'Frenos ABS evitan el bloqueo de ruedas y mantienen el control del volante.',
      'Neumáticos deben tener profundidad de hendidura de al menos 1.6 mm.',
    ],
    preguntas: [
      {
        id: 'q_veh_01',
        pregunta: '¿Qué función principal cumple el sistema de frenos ABS en una frenada brusca?',
        alternativa_1: 'Evita que el motor se apague.',
        alternativa_2: 'Impide el bloqueo de las ruedas, permitiendo guiar el volante.',
        alternativa_3: 'Reduce a la mitad el desgaste de las pastillas de freno.',
        correcta: 2,
        explicacion: 'Los frenos ABS evitan que los neumáticos patinen por bloqueo, lo que permite seguir maniobrando la dirección mientras se reduce velocidad.',
        tema: 'Funcionamiento del Vehículo',
        origen: 'Libro del Conductor CONASET, Pág. 118',
        doble_puntuacion: false,
      },
      {
        id: 'q_veh_02',
        pregunta: 'En rutas interurbanas y autopistas en Chile, las luces bajas deben llevarse encendidas:',
        alternativa_1: 'Solo desde media hora después de la puesta del sol.',
        alternativa_2: 'Solo cuando haya niebla o lluvia intensa.',
        alternativa_3: 'Las 24 horas del día, incluso con luz solar.',
        correcta: 3,
        explicacion: 'En caminos interurbanos y carreteras es obligatorio transitar con luces bajas encendidas a cualquier hora del día.',
        tema: 'Funcionamiento del Vehículo',
        origen: 'Libro del Conductor CONASET, Pág. 122',
        doble_puntuacion: false,
      },
    ],
  },
  {
    id: 'les_situaciones_01',
    leccion_id: 'L08-SITUACIONES',
    titulo: 'Conducción con Lluvia, Aquaplaning y Reventón de Neumático',
    tema: 'Situaciones Hipotéticas y Leyes',
    orden: 8,
    duracion_min: 3,
    contenido: `Las condiciones climáticas y fallas mecánicas ponen a prueba las habilidades del conductor.

**Peligros de la lluvia y Aquaplaning:**
- Las primeras gotas de lluvia crean una capa altamente resbaladiza al mezclarse con polvo y aceite de la calzada.
- El **aquaplaning** ocurre cuando el neumático pierde contacto con el asfalto flotando sobre una película de agua. Si ocurre: suelta suavemente el acelerador, NO frenes bruscamente ni des volantazos.

**Reventón de Neumático Delantero:**
1. Toma firmemente el volante con ambas manos.
2. Mantén la trayectoria recta.
3. No pises el freno de golpe; deja que el motor reduzca la velocidad gradualmente y oríllate con precaución.`,
    puntosClave: [
      'Al iniciar la lluvia la calzada está en su punto más resbaladizo.',
      'En aquaplaning no se debe frenar ni girar el volante de forma brusca.',
      'Ante un reventón delantero, sujeta el volante firmente y desacelera progresivamente.',
    ],
    preguntas: [
      {
        id: 'q_sit_01',
        pregunta: '¿Cuándo es más resbaladiza la calzada durante una precipitación pluvial?',
        alternativa_1: 'Cuando la lluvia lleva más de 2 horas cayendo intensamente.',
        alternativa_2: 'Justo cuando comienzan las primeras gotas de lluvia.',
        alternativa_3: 'Cuando el sol vuelve a salir tras la lluvia.',
        correcta: 2,
        explicacion: 'Las primeras gotas disuelven el aceite y residuos acumulados en la calzada, formando un barro jabonoso extremadamente resbaladizo.',
        tema: 'Situaciones Hipotéticas y Leyes',
        origen: 'Libro del Conductor CONASET, Pág. 136',
        doble_puntuacion: false,
      },
      {
        id: 'q_sit_02',
        pregunta: 'Si sufres el fenómeno de "aquaplaning" (hidroplaneo) en carretera, ¿qué debes hacer?',
        alternativa_1: 'Frenar a fondo de inmediato.',
        alternativa_2: 'Mover el volante rápidamente de izquierda a derecha.',
        alternativa_3: 'Soltar gradualmente el acelerador y mantener firme la dirección sin frenar de golpe.',
        correcta: 3,
        explicacion: 'Al hidroplanear, las ruedas no tienen adherencia. Frenar o virar bruscamente provocaría un trompo irrecuperable.',
        tema: 'Situaciones Hipotéticas y Leyes',
        origen: 'Libro del Conductor CONASET, Pág. 138',
        doble_puntuacion: false,
      },
    ],
  },
];

// Additional Chilean CONASET questions to reach 38+ questions for full practice test simulation
export const EXTRA_CONASET_QUESTIONS: Question[] = [
  {
    id: 'q_ex_01',
    pregunta: '¿Cuál es la distancia mínima que debes mantener con el vehículo de adelante en carretera en condiciones normales?',
    alternativa_1: 'La distancia equivalente a 1 segundo de marcha.',
    alternativa_2: 'La distancia equivalente a la regla de los 3 segundos.',
    alternativa_3: 'Exactamente 5 metros.',
    correcta: 2,
    explicacion: 'CONASET recomienda aplicar la regla de los 3 segundos en condiciones secas normales (y 6 segundos con lluvia o pavimento resbaladizo).',
    tema: 'Conducción Segura',
    origen: 'Libro del Conductor CONASET, Pág. 42',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_02',
    pregunta: 'En un adelantamiento, ¿cuándo debes regresar a la pista de la derecha?',
    alternativa_1: 'Apenas sobrepases el parachoque delantero del otro auto.',
    alternativa_2: 'Cuando veas completamente el vehículo adelantado en tu espejo retrovisor interior.',
    alternativa_3: 'Cuando el otro conductor te haga cambio de luces.',
    correcta: 2,
    explicacion: 'Se debe regresar a la pista derecha cuando sea posible ver la parte delantera del auto sobrepasado en el espejo retrovisor central interior.',
    tema: 'Prioridad de Paso',
    origen: 'Libro del Conductor CONASET, Pág. 84',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_03',
    pregunta: '¿Está permitido adelantar en una curva o cima de una cuesta si no vienen autos de frente?',
    alternativa_1: 'Sí, si se toca la bocina previamente.',
    alternativa_2: 'No, está estrictamente prohibido por falta de visibilidad.',
    alternativa_3: 'Sí, siempre que no se exceda el límite de velocidad.',
    correcta: 2,
    explicacion: 'Está prohibido adelantar en curvas, cimas de cuestas, cruces de vías y pasos peatonales debido a la reducida visibilidad.',
    tema: 'Conducción Segura',
    origen: 'Libro del Conductor CONASET, Pág. 86',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_04',
    pregunta: '¿Qué debes hacer al aproximarte a un semáforo con luz amarilla encendida?',
    alternativa_1: 'Acelerar rápidamente para alcanzar a cruzar la intersección.',
    alternativa_2: 'Detenerte antes de la línea de detención, a menos que estés tan cerca que detenerte provoque un choque por alcance.',
    alternativa_3: 'Continuar a la misma velocidad sin frenar.',
    correcta: 2,
    explicacion: 'La luz amarilla indica prevención y obligación de detenerse, salvo que por cercanía la frenada sea peligrosa.',
    tema: 'Señalización de Tránsito',
    origen: 'Libro del Conductor CONASET, Pág. 88',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_05',
    pregunta: 'Al conducir con niebla densa, ¿qué tipo de luces debes utilizar?',
    alternativa_1: 'Luces altas para romper la niebla.',
    alternativa_2: 'Luces bajas y/o neblineros.',
    alternativa_3: 'Luces de estacionamiento únicamente.',
    correcta: 2,
    explicacion: 'Las luces altas rebotan sobre las gotas de niebla encandilando al propio conductor; deben usarse siempre luces bajas o neblineros.',
    tema: 'Situaciones Hipotéticas y Leyes',
    origen: 'Libro del Conductor CONASET, Pág. 142',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_06',
    pregunta: '¿Cuál es el valor máximo de alcohol en la sangre permitido para un conductor profesional o principiante en Chile?',
    alternativa_1: '0.0 gramos por litro de sangre.',
    alternativa_2: '0.2 gramos por litro de sangre.',
    alternativa_3: '0.3 gramos por litro de sangre.',
    correcta: 1,
    explicacion: 'En la práctica, la ley de tolerancia cero establece que cualquier valor detectable genera infracciones y para conductores profesionales el límite es estrictamente cero.',
    tema: 'Alcohol, Drogas y Cansancio',
    origen: 'Libro del Conductor CONASET, Pág. 32',
    doble_puntuacion: true,
  },
  {
    id: 'q_ex_07',
    pregunta: 'Si presencias un accidente de tránsito con lesionados, ¿cuál es tu primera obligación como conductor involucrado o testigo inmediato?',
    alternativa_1: 'Continuar tu marcha para no obstaculizar el tráfico.',
    alternativa_2: 'Detenerte, prestar el auxilio posible y dar cuenta a la autoridad (Carabineros/Ambulancia).',
    alternativa_3: 'Mover inmediatamente todos los vehículos antes de que llegue la policía.',
    correcta: 2,
    explicacion: 'Huir de un accidente con lesionados es un delito sancionado severamente por la Ley Emilia y la Ley de Tránsito.',
    tema: 'Situaciones Hipotéticas y Leyes',
    origen: 'Libro del Conductor CONASET, Pág. 150',
    doble_puntuacion: true,
  },
  {
    id: 'q_ex_08',
    pregunta: '¿Qué indica la luz verde intermitente en un semáforo peatonal o vehicular en Chile?',
    alternativa_1: 'Que se puede acelerar.',
    alternativa_2: 'Que está a punto de cambiar a amarillo o rojo y no se debe iniciar el cruce.',
    alternativa_3: 'Que el semáforo está descompuesto.',
    correcta: 2,
    explicacion: 'La luz verde intermitente advierte que el tiempo de paso está por finalizar.',
    tema: 'Señalización de Tránsito',
    origen: 'Libro del Conductor CONASET, Pág. 90',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_09',
    pregunta: '¿Cuál es la profundidad mínima legal permitida para los surcos de la banda de rodadura de los neumáticos de un auto Clase B?',
    alternativa_1: '0.5 mm',
    alternativa_2: '1.6 mm',
    alternativa_3: '3.0 mm',
    correcta: 2,
    explicacion: 'En Chile la profundidad mínima de las ranuras principales del neumático debe ser de al menos 1.6 mm para evacuar agua y evitar el acua-planeo.',
    tema: 'Funcionamiento del Vehículo',
    origen: 'Libro del Conductor CONASET, Pág. 115',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_10',
    pregunta: 'Al estacionar un vehículo en una pendiente descendente (bajada), ¿hacia dónde se deben girar las ruedas delanteras?',
    alternativa_1: 'Hacia la calzada (hacia el centro de la calle).',
    alternativa_2: 'Hacia la cuneta o solera.',
    alternativa_3: 'Deben quedar totalmente rectas.',
    correcta: 2,
    explicacion: 'En bajada se deben girar las ruedas hacia la cuneta para que, en caso de fallar el freno de mano, la rueda se apoye contra la solera.',
    tema: 'Conducción Segura',
    origen: 'Libro del Conductor CONASET, Pág. 72',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_11',
    pregunta: '¿Qué efecto produce la fatiga o cansancio severo en el conductor?',
    alternativa_1: 'Incrementa la agudeza auditiva y de concentración.',
    alternativa_2: 'Aumenta significativamente el tiempo de reacción e incrementa el riesgo de microsueños.',
    alternativa_3: 'Mejora los reflejos musculares.',
    correcta: 2,
    explicacion: 'La fatiga produce lentitud en el procesamiento de información, aumenta el tiempo de reacción y causa microsueños de 2 a 5 segundos.',
    tema: 'Alcohol, Drogas y Cansancio',
    origen: 'Libro del Conductor CONASET, Pág. 36',
    doble_puntuacion: true,
  },
  {
    id: 'q_ex_12',
    pregunta: 'En un cruce ferroviario a nivel sin barreras ni semáforo, ¿qué debes hacer antes de cruzar?',
    alternativa_1: 'Tocar la bocina y cruzar a rápida velocidad.',
    alternativa_2: 'Detener totalmente el vehículo, mirar a ambos lados y escuchar si se aproxima un tren.',
    alternativa_3: 'Continuar a 50 km/h sin detenerse.',
    correcta: 2,
    explicacion: 'Ante cruces de tren no regulados es obligatorio hacer detención total y verificar visual y auditivamente la ausencia de trenes.',
    tema: 'Prioridad de Paso',
    origen: 'Libro del Conductor CONASET, Pág. 82',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_13',
    pregunta: '¿Qué documento NO es obligatorio portar físicamente o en formato digital válido al conducir en Chile?',
    alternativa_1: 'Cédula de Identidad y Licencia de Conducir.',
    alternativa_2: 'Padrón o Certificado de Inscripción, Permiso de Circulación y SOAP al día.',
    alternativa_3: 'Certificado de antecedentes comerciales o Dicom.',
    correcta: 3,
    explicacion: 'Son obligatorios: Licencia de conducir, Cédula de Identidad, Permiso de Circulación, SOAP (Seguro Obligatorio) y Revisión Técnica al día.',
    tema: 'Situaciones Hipotéticas y Leyes',
    origen: 'Libro del Conductor CONASET, Pág. 162',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_14',
    pregunta: 'Si tu vehículo sufre una falla mecánica en la autopista, ¿dónde debes detenerte?',
    alternativa_1: 'En la pista izquierda de alta velocidad.',
    alternativa_2: 'En la berma derecha, encendiendo luces de emergencia y colocando los triángulos o baliza de seguridad.',
    alternativa_3: 'En medio de la berma central.',
    correcta: 2,
    explicacion: 'En autopistas se debe usar la berma derecha, señalizar con intermitentes de emergencia y ubicar dispositivos de advertencia.',
    tema: 'Situaciones Hipotéticas y Leyes',
    origen: 'Libro del Conductor CONASET, Pág. 144',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_15',
    pregunta: '¿Qué es la "distancia de reacción"?',
    alternativa_1: 'La distancia que recorre el auto desde que el conductor ve el peligro hasta que presiona el pedal de freno.',
    alternativa_2: 'La distancia que recorre el auto desde que se presiona el freno hasta que se detiene por completo.',
    alternativa_3: 'La longitud total del vehículo.',
    correcta: 1,
    explicacion: 'La distancia de reacción comprende el trayecto recorrido en el lapso de percepción y respuesta del cerebro (aprox. 1 segundo).',
    tema: 'Conducción Segura',
    origen: 'Libro del Conductor CONASET, Pág. 40',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_16',
    pregunta: 'Al encontrarse de noche con un vehículo que circula en sentido contrario, ¿a qué distancia debes hacer el cambio de luces altas a luces bajas?',
    alternativa_1: 'Al menos 200 metros antes del cruce.',
    alternativa_2: 'Al menos 50 metros antes.',
    alternativa_3: 'Solo cuando el otro conductor haga parpadear sus luces.',
    correcta: 1,
    explicacion: 'La Ley de Tránsito exige cambiar a luces bajas a no menos de 200 metros para evitar el encandilamiento del otro conductor.',
    tema: 'Funcionamiento del Vehículo',
    origen: 'Libro del Conductor CONASET, Pág. 124',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_17',
    pregunta: '¿Qué debes hacer si se enciende el testigo rojo con el símbolo de una batería en el tablero de tu auto?',
    alternativa_1: 'Indica que la batería está sobrecargada de energía.',
    alternativa_2: 'Indica una falla en el alternador o sistema de carga eléctrica del vehículo.',
    alternativa_3: 'Indica que falta líquido refrigerante en el radiador.',
    correcta: 2,
    explicacion: 'El testigo de batería avisa que el alternador no está generando corriente para cargar la batería y abastecer el sistema eléctrico.',
    tema: 'Funcionamiento del Vehículo',
    origen: 'Libro del Conductor CONASET, Pág. 112',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_18',
    pregunta: '¿Cuál es la función del chaleco reflectante en la dotación de seguridad del auto en Chile?',
    alternativa_1: 'Se debe guardar en el maletero para casos de inspección municipal.',
    alternativa_2: 'Debe ir en un lugar accesible del habitáculo (como la guantera) para ponérselo antes de descender en caso de emergencia.',
    alternativa_3: 'Es opcional para vehículos particulares.',
    correcta: 2,
    explicacion: 'El chaleco alta visibilidad debe portarse dentro del habitáculo para vestirlo antes de bajar del auto a la calzada.',
    tema: 'Conducción Segura',
    origen: 'Libro del Conductor CONASET, Pág. 58',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_19',
    pregunta: '¿Qué significa la señal con un círculo rojo y el número 50 en su interior?',
    alternativa_1: 'Que la velocidad recomendada es 50 km/h.',
    alternativa_2: 'Que la velocidad máxima permitida es de 50 km/h.',
    alternativa_3: 'Que la velocidad mínima es de 50 km/h.',
    correcta: 2,
    explicacion: 'Es una señal reglamentaria de restricción que fija el límite máximo de velocidad en 50 km/h.',
    tema: 'Señalización de Tránsito',
    origen: 'Libro del Conductor CONASET, Pág. 94',
    doble_puntuacion: false,
  },
  {
    id: 'q_ex_20',
    pregunta: '¿Quiénes están exentos de la obligación de usar cinturón de seguridad en un auto particular en Chile?',
    alternativa_1: 'Los pasajeros que viajan en los asientos traseros.',
    alternativa_2: 'Conductores en trayectos urbanos menores a 2 kilómetros.',
    alternativa_3: 'Nadie salvo excepciones médicas acreditadas mediante certificado oficial de la autoridad sanitaria.',
    correcta: 3,
    explicacion: 'El uso de cinturón de seguridad es universal e irrenunciable para todos los ocupantes.',
    tema: 'Conducción Segura',
    origen: 'Libro del Conductor CONASET, Pág. 50',
    doble_puntuacion: true,
  },
];

export function getAllQuestions(): Question[] {
  const lessonQuestions = INITIAL_LESSONS.flatMap((l) => l.preguntas);
  return [...lessonQuestions, ...EXTRA_CONASET_QUESTIONS];
}
