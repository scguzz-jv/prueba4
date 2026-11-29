/* ==========================================================================
   LITTLE SEEDS MONTESSORI - PARTE 1: CONTENIDO QUE PUEDES EDITAR CADA DÍA
   (Para editar textos fijos de la portada o contactos, abre index.html)
   ========================================================================== */

const NOMBRE_COLEGIO = 'Little Seeds Montessori';

// --------------------------------------------------------------------------
// 1. BLOG DIARIO (AGREGA O EDITA TUS ARTÍCULOS AQUÍ)
// --------------------------------------------------------------------------
// Plantilla fácil para copiar y pegar un artículo nuevo:
// {
//     grade: 'Preparatoria',            // 'Maternal 1 y 2', 'Nursery', 'Pre-kinder', 'Kinder', 'Preparatoria' (o quita esta línea para 'Todos')
//     tag: 'Actividad',                 // Etiqueta corta (ej. 'Autoestima', 'STEAM', 'Aviso')
//     title: 'Título del artículo',
//     summary: 'Resumen corto que se ve en la tarjeta.',
//     paragraphs: [
//         'Primer párrafo del artículo.',
//         'Segundo párrafo del artículo.'
//     ],
//     photos: [                         // Opcional: si no lleva fotos, borra este bloque
//         { src: 'media/foto1.webp', caption: 'Descripción de la foto 1' }
//     ]
// },

const FILTROS_BLOG = ['Todos', 'Maternal 1 y 2', 'Nursery', 'Pre-kinder', 'Kinder', 'Preparatoria'];

const BLOG = [
    {
        tag: 'Autoestima',
        title: '5 formas de fomentar la autonomía en casa',
        summary: 'Pequeños ajustes que ayudan a ganar seguridad.',
        paragraphs: [
            'Acompañar los logros diarios de nuestros hijos con paciencia y confianza construye su seguridad interior:'
        ],
        orderedList: [
            {
                text: '<strong>Poner sus cosas a su alcance.</strong> Coloca su ropa, zapatos, libros y juguetes en repisas bajas para que pueda tomarlos y ordenarlos por sí mismo.',
                image: 'media/alc.webp',
                caption: 'Repisas y objetos a la altura del niño'
            },
            {
                text: '<strong>Permitirle elegir.</strong> Ofrécele dos opciones sencillas de vestimenta o refacción para que practique tomar decisiones propias.',
                image: 'media/ordn.webp',
                caption: 'Eligiendo entre dos opciones sencillas'
            },
            {
                text: '<strong>Involucrarlo en tareas cotidianas del hogar.</strong> Invítalo a colaborar en acciones simples como llevar su plato o doblar una servilleta.',
                image: 'media/cotd.webp',
                caption: 'Colaborando en tareas cotidianas del hogar'
            },
            {
                text: '<strong>Brindarle el tiempo necesario.</strong> Dale espacio para intentar abrocharse o vestirse por sí mismo antes de intervenir.',
                image: 'media/tiemp.webp',
                caption: 'Practicando vestirse a su propio ritmo'
            },
            {
                text: '<strong>Dejar que corrija pequeños errores con calma.</strong> Acompáñalo con paciencia y valora su esfuerzo más que la perfección.',
                image: 'media/erro.webp',
                caption: 'Aprendiendo con calma y confianza en su esfuerzo'
            }
        ],
        closingNote: 'El niño que descubre todo lo que puede hacer por sí mismo.'
    },
    {
        tag: 'Aprendizaje en casa',
        title: '3 maneras de continuar el aprendizaje Montessori en casa',
        summary: '3 ideas sencillas para fomentar la autonomía y el aprendizaje en casa.',
        paragraphs: [
            'Fomenta su autonomía fuera del aula adaptando espacios a su estatura, involucrándolo en tareas diarias del hogar y respetando su propio ritmo de aprendizaje.'
        ],
        orderedList: [
            {
                text: '<strong>Invita a tu hijo a participar en las tareas cotidianas.</strong> Poner la mesa, doblar una servilleta o limpiar un derrame son oportunidades para practicar la coordinación y ganar autonomía. Elige una tarea que pueda hacer según su edad y dale tiempo para terminarla.',
                image: 'media/part.webp',
                caption: 'Participación activa en actividades cotidianas'
            },
            {
                text: '<strong>Coloca los materiales a su alcance.</strong> Organiza unos pocos libros, rompecabezas o materiales de dibujo en un estante bajo. Así podrá elegir qué usar, encontrarlo por su cuenta y devolverlo a su lugar cuando termine.',
                image: 'media/rep.webp',
                caption: 'Mejorar la toma de decisiones'
            },
            {
                text: '<strong>Confía en tu hijo y permítele hacerlo por sí mismo.</strong> Cuando quiera ponerse los zapatos, servirse agua o guardar sus juguetes, dale tiempo para intentarlo. Acompáñalo con paciencia y, si necesita ayuda, apóyalo solo en el paso que le cuesta. Cada vez que le das la oportunidad de decir ¡Lo hice yo!, le ayudas a confiar más en sus propias capacidades.',
                image: 'media/deci.webp',
                caption: 'Mejorar la confianza para la toma de decisiones'
            }
        ],
        closingNote: 'Con pequeños cambios diarios y mucha paciencia, cualquier rincón de tu hogar puede convertirse en su mejor espacio de aprendizaje.'
    },
    {
        grade: 'Maternal 1 y 2',
        tag: 'Desarrollo Motriz',
        title: 'La importancia de la psicomotricidad',
        summary: 'Cómo el movimiento libre prepara el cerebro.',
        paragraphs: [
            'A través del movimiento y el juego, los niños conocen su cuerpo, aprenden a coordinar sus movimientos y ganan autonomía en las actividades de todos los días. Esto se consigue trabajando el área de Vida Práctica Montessori.'
        ]
    },
    {
        grade: 'Preparatoria',
        tag: 'STEAM',
        title: 'Despertando la curiosidad científica',
        summary: 'Aprender haciendo mediante experimentos.',
        paragraphs: [
            'Combinamos exploración natural con retos lógicos para que cada niño observe, formule preguntas y descubra cómo funciona su entorno.'
        ]
    }
];

// --------------------------------------------------------------------------
// 2. ÁREAS CURRICULARES (Pestaña Niveles -> botones de áreas)
// --------------------------------------------------------------------------
const AREAS = [
    {
        name: 'Comunicación y Lenguaje',
        paragraphs: [
            'En Little Seeds Montessori acompañamos a cada niño y niña en el descubrimiento natural de la palabra, la escucha atenta y la expresión segura de sus ideas, emociones y descubrimientos diarios.',
            'Mediante cuentos, conversación cotidiana y experiencias sensoriales con letras y sonidos, fortalecemos su vocabulario, el gusto por los libros y una base sólida para la lectura y la escritura a su propio ritmo.'
        ],
        photos: [
            { src: 'media/libro.webp', caption: 'Acercamiento a la lectura y exploración de cuentos' },
            { src: 'media/texletra.webp', caption: 'Letras y trazo sensorial Montessori' },
            { src: 'media/histo.webp', caption: 'Creación, diseño y lectura de su propio libro.' },
            { src: 'media/cone.webp', caption: 'Dramatización de su cuento favorito.' },
            { src: 'media/lenguaje-1.webp', caption: 'Expresión gráfica libre y coordinación motriz previa a la escritura.' },
            { src: 'media/lenguaje-2.webp', caption: 'Reconocimiento y formación del nombre propio con letras móviles.' },
            { src: 'media/lenguaje-3.webp', caption: 'Trazo sensorial de letras en bandeja de arena siguiendo el método Montessori.' },
            { src: 'media/lenguaje-4.webp', caption: 'Construcción de palabras con alfabeto móvil Montessori.' }
        ]
    },
    {
        name: 'Aprendizaje Matemático',
        paragraphs: [
            'En Little Seeds Montessori construimos el pensamiento lógico-matemático desde lo concreto hacia lo manipulativo y visual, respetando el ritmo natural de cada niño y niña.',
            'A través de materiales Montessori y experiencias cotidianas, exploran formas, tamaños, medidas, equilibrio, cantidades y relaciones espaciales, desarrollando razonamiento, concentración y seguridad al resolver retos.'
        ],
        photos: [
            { src: 'media/medi.webp', caption: 'Primeros acercamientos a la medición y longitud comparando tamaños en el aula.' },
            { src: 'media/bala.webp', caption: 'Exploración de peso y equilibrio manipulativo' },
            { src: 'media/fig.webp', caption: 'Exploración de figuras geométricas y relaciones espaciales sobre tapete Montessori.' },
            { src: 'media/bloc.webp', caption: 'Construcción lógica y clasificación de formas' },
            { src: 'media/mate-1.webp', caption: 'Ordenamiento de tarjetas numéricas del 1 al 10 y secuencias lógicas.' },
            { src: 'media/mate-2.webp', caption: 'Asociación de listones numéricos Montessori con cantidades concretas.' },
            { src: 'media/mate-3.webp', caption: 'Formación de decenas y unidades con perlas doradas en tabla de Seguin.' },
            { src: 'media/mate-4.webp', caption: 'Trabajo manipulativo con cuentas y tarjetas de valor numérico.' },
            { src: 'media/mate-5.webp', caption: 'Comprensión del sistema decimal (unidades, decenas, centenas y millares) con tarjetas.' },
            { src: 'media/mate-6.webp', caption: 'Conteo y correspondencia número-cantidad con caja de husos Montessori.' }
        ]
    },
    {
        name: 'Área integradora de ciencia, desarrollo integral y sociocultural',
        paragraphs: [
            'En Little Seeds Montessori impulsamos una mirada integral donde la curiosidad científica, el desarrollo personal y la convivencia sociocultural se entrelazan de forma vivencial.',
            'A través del juego simbólico, proyectos comunitarios, tradiciones y experiencias participativas, los niños exploran su entorno, fortalecen su identidad, practican el respeto y la empatía, y aprenden a expresarse y colaborar con los demás.'
        ],
        photos: [
            { src: 'media/pad.webp', caption: 'Juego de roles y expresión en comunidad con disfraces y capas en el patio escolar.' },
            { src: 'media/merca.webp', caption: 'Actividad vivencial de intercambio y convivencia con flores y detalles preparados por los niños.' },
            { src: 'media/cola.webp', caption: 'Experiencias culturales, tradiciones y dinámicas participativas compartidas en el aula.' },
            { src: 'media/expo.webp', caption: 'Exposición y descubrimiento compartido en comunidad' },
            { src: 'media/socio-1.webp', caption: 'Exploración comunitaria y representación del entorno con maquetas en el aula.' },
            { src: 'media/socio-2.webp', caption: 'Clasificación y conocimiento de animales y la naturaleza sobre tapete Montessori.' },
            { src: 'media/socio-3.webp', caption: 'Exposición en comunidad de profesiones y oficios con carteles creativos.' },
            { src: 'media/socio-4.webp', caption: 'Presentación oral y juego de roles con disfraces y láminas ilustradas.' },
            { src: 'media/socio-5.webp', caption: 'Exposición compartida frente a compañeros fortaleciendo la expresión y seguridad.' }
        ]
    },
    {
        name: 'Educación artística',
        paragraphs: [
            'En Little Seeds Montessori cultivamos la sensibilidad estética, la imaginación y la libre expresión a través del arte como lenguaje natural de la infancia.',
            'Mediante el color, las texturas, el movimiento y el juego creativo, los niños experimentan sin presiones, fortalecen su motricidad fina, canalizan emociones y descubren el valor del proceso creativo propio y compartido.'
        ],
        photos: [
            { src: 'media/dis.webp', caption: 'Creación manual al aire libre decorando cometas y piezas de colores en comunidad.' },
            { src: 'media/art.webp', caption: 'Pintura con pincel y exploración de color y trazo sobre papel y madera.' }
        ]
    },
    {
        name: 'Educación física',
        paragraphs: ['Desarrollo motor grueso, equilibrio, coordinación espacial y juego cooperativo al aire libre.'],
        photos: [
            { src: 'media/fisica-1.webp', caption: 'Coordinación, fuerza y destreza motriz en escalera y circuito en colchonetas.' },
            { src: 'media/fisica-2.webp', caption: 'Circuito de agilidad, saltos y coordinación motora en el patio.' },
            { src: 'media/fisica-3.webp', caption: 'Desplazamiento y equilibrio en obstáculos al aire libre.' },
            { src: 'media/fisica-4.webp', caption: 'Práctica de equilibrio corporal sobre viga con coordinación de brazos.' }
        ]
    },
    {
        name: 'STEAM',
        paragraphs: [
            'En Little Seeds Montessori despertamos la curiosidad natural de los niños conectando ciencia, tecnología, ingeniería, arte y matemáticas a través de retos prácticos y manipulativos.',
            'Al construir, experimentar y probar ideas en equipo, desarrollan pensamiento lógico, creatividad, observación y confianza para resolver problemas cotidianos.'
        ],
        photos: [
            { src: 'media/gru.webp', caption: 'Construcción colaborativa de una estructura tipo puente al aire libre trabajando en equipo.' },
            { src: 'media/pir.webp', caption: 'Diseño y armado de torres y formas geométricas con piezas magnéticas de colores.' },
            { src: 'media/steam-1.webp', caption: 'Uso guiado de computadora y desarrollo de habilidades digitales tempranas.' },
            { src: 'media/steam-2.webp', caption: 'Resolución de retos interactivos de formas y lógica en computadora.' },
            { src: 'media/steam-3.webp', caption: 'Exploración tecnológica y coordinación mano-ojo con actividades educativas digitales.' }
        ]
    },
    {
        name: 'Inglés',
        paragraphs: ['Inmersión natural al segundo idioma mediante canciones, cuentos, rutinas cotidianas y materiales sensoriales.'],
        photos: [
            { src: 'media/ingles-1.webp', caption: 'Identificación de colores y vocabulario en inglés mediante actividades prácticas.' },
            { src: 'media/ingles-2.webp', caption: 'Secuencias visuales y asociación de palabras e imágenes sobre tapete.' },
            { src: 'media/ingles-3.webp', caption: 'Conteo y reconocimiento de números en inglés con material concreto.' },
            { src: 'media/ingles-4.webp', caption: 'Práctica grupal de abecedario y escritura inicial en inglés.' }
        ]
    }
];

// --------------------------------------------------------------------------
// 3. NIVELES EDUCATIVOS (Pestaña Niveles)
// --------------------------------------------------------------------------
const NIVELES = [
    {
        step: '01',
        name: 'Maternal 1 y 2',
        age: '18 meses y 2 años',
        desc: 'Estimulación sensorial temprana, desarrollo motor grueso y fino, vínculos afectivos seguros y exploración guiada.',
        longDesc: 'Acompañamos los primeros pasos educativos en un ambiente cálido, seguro y preparado a su medida. Trabajamos estimulación multisensorial, coordinación motriz gruesa y fina, lenguaje inicial, música y vínculos afectivos seguros que fortalecen su confianza.'
    },
    {
        step: '02',
        name: 'Nursery',
        age: '3 años',
        desc: 'Fortalecemos vocabulario expresivo y rutinas de independencia para fomentar la autonomía.',
        longDesc: 'En Nursery potenciamos la expresión oral, la socialización positiva y las rutinas diarias de Vida Práctica Montessori ("puedo hacerlo por mí mismo"), desarrollando concentración, hábitos de orden y seguridad personal.'
    },
    {
        step: '03',
        name: 'Pre-kinder',
        age: '4 años',
        desc: 'Programa de Pre-lectoescritura, área numérica y área de lenguaje por medio de materiales sensoriales.',
        longDesc: 'Mediante materiales concretos y sensoriales Montessori, los niños desarrollan conciencia fonológica, trazo inicial, conteo lógico, clasificación y exploración STEAM mientras fortalecen su creatividad.'
    },
    {
        step: '04',
        name: 'Kinder',
        age: '5 años',
        desc: 'Inician formalmente el proceso de lectura y escritura. Aprenden a leer y a escribir con letra de molde.',
        longDesc: 'Inician formalmente la lectura comprensiva y la escritura con letra de molde, combinando matemáticas manipulativas, inglés comunicativo, proyectos STEAM y madurez socioemocional.'
    },
    {
        step: '05',
        name: 'Preparatoria',
        age: '6 años',
        desc: 'Consolidación de lectoescritura, pensamiento lógico-matemático, inglés comunicativo y madurez socioemocional para Primaria.',
        longDesc: 'Culminan la etapa inicial consolidando lectura fluida, escritura estructurada, razonamiento lógico-matemático e inmersión en inglés, quedando listos para dar el salto armónico a Primero Primaria en Colegio Integral La Arboleda.'
    }
];

// --------------------------------------------------------------------------
// 4. PILARES DEL MODELO EDUCATIVO (Pestaña Modelo educativo)
// --------------------------------------------------------------------------
const PILARES_MODELO = [
    { icon: '🏡', title: 'Ambiente Preparado', desc: 'Materiales accesibles al niño y mobiliario adecuado a cada edad.' },
    { icon: '🧠', title: 'Neurodesarrollo', desc: 'Estimulación integral de destrezas cognitivas y motrices.' },
    { icon: '🔬', title: 'Montessori', desc: 'Integra las 5 áreas para resolver problemas reales mediante proyectos prácticos y creativos según la edad.' }
];

// --------------------------------------------------------------------------
// 5. CALENDARIO ESCOLAR (Pestaña Calendario)
// --------------------------------------------------------------------------
const CALENDARIO = [
    { trim: 'T1', date: '14 de Enero 2027', title: 'Bienvenida y Adaptación Gradual', desc: 'Jornadas de integración afectiva para niños y familias de nuevo ingreso.' },
    { trim: 'T1', date: '19 de Marzo 2027', title: 'Mañana de Vida Práctica en Familia', desc: 'Los niños muestran a papá y mamá sus habilidades en el ambiente Montessori.' },
    { trim: 'T2', date: '15 de Mayo 2027', title: 'Festival Sensorial y Artístico', desc: 'Exposición de arte infantil, música y expresión corporal.' },
    { trim: 'T2', date: '26 de Junio 2027', title: 'Mini Olimpiadas Motrices', desc: 'Circuito de psicomotricidad, equilibrio y juego cooperativo al aire libre.' },
    { trim: 'T3', date: '11 de Septiembre 2027', title: 'Celebración Cultural y Folklórica', desc: 'Actividades lúdicas de identidad, tradiciones y convivencia.' },
    { trim: 'T3', date: '22 de Octubre 2027', title: 'Transición Preparatoria → La Arboleda', desc: 'Visita vivencial de los alumnos de Preparatoria a las aulas de Primero Primaria.' }
];

const GOOGLE_CALENDAR = {
    enabled: true,
    apiKey: 'TU_GOOGLE_API_KEY_AQUI',
    calendarId: 'ID_CALENDARIO_LITTLE_SEEDS@group.calendar.google.com'
};

const CALENDARIO_ENLACES = {
    id: 'eb7a0cb215dcf35fc4158f18076fe09cab388b9dec27b7651be221b3dd9ec246@group.calendar.google.com',
    ics: 'https://calendar.google.com/calendar/ical/eb7a0cb215dcf35fc4158f18076fe09cab388b9dec27b7651be221b3dd9ec246%40group.calendar.google.com/public/basic.ics'
};


/* ==========================================================================
   PARTE 2: FUNCIONAMIENTO DE LA PÁGINA (NO NECESITAS EDITAR DE AQUÍ PARA ABAJO)
   ========================================================================== */

var esAppInstalada = document.documentElement.classList.contains('es-app');
var filtroTrimestreActual = 'all';
var filtroBlogActual = 'Todos';
var nivelZoomMapa = 1;

var eventosCalendarioCargados = null;
var fotosBlogModal = [];
var indiceFotoBlog = 0;
var fotosAreaModal = [];
var indiceFotoArea = 0;
var cerrarAntesalaFn = null;
var temporizadorToast = null;

// Limpia texto para evitar errores si un texto lleva comillas o símbolos < >
function limpiarTexto(texto) {
    return String(texto || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

// --------------------------------------------------------------------------
// Antesala Liquid Glass y Video (ante.mp4)
// --------------------------------------------------------------------------
function iniciarAntesala() {
    var overlay = document.getElementById('antesalaOverlay');
    var sparkles = document.getElementById('antesalaSparkles');
    var glassPanel = document.getElementById('antesalaGlassPanel');
    var btnBienvenidos = document.getElementById('btnBienvenidos');
    var videoStage = document.getElementById('antesalaVideoStage');
    var videoPlayer = document.getElementById('anteVideoPlayer');
    var btnCerrarVideo = document.getElementById('btnCerrarVideo');

    var saltarAntesala = false;
    try {
        saltarAntesala = (sessionStorage.getItem('saltarAntesala') === '1');
        sessionStorage.removeItem('saltarAntesala');
    } catch (err) {}

    if (esAppInstalada || saltarAntesala) {
        if (overlay) overlay.remove();
        if (videoStage) videoStage.remove();
        return;
    }

    if (!overlay || !btnBienvenidos) {
        return;
    }

    var colores = ['#35C2D6', '#FFD015', '#F4649A', '#6CC02E', '#1D8FE1'];
    for (var i = 0; i < 14; i++) {
        var punto = document.createElement('span');
        punto.className = 'sparkle-dot';
        var tamano = 26 + Math.round(Math.random() * 44);
        punto.style.width = tamano + 'px';
        punto.style.height = tamano + 'px';
        punto.style.left = Math.round(Math.random() * 94) + '%';
        punto.style.top = Math.round(Math.random() * 94) + '%';
        punto.style.background = colores[i % colores.length];
        punto.style.setProperty('--dur', (6 + Math.random() * 4).toFixed(1) + 's');
        punto.style.setProperty('--delay', (Math.random() * 3).toFixed(1) + 's');
        sparkles.appendChild(punto);
    }

    function entrarAlSitio() {
        if (videoPlayer) videoPlayer.pause();
        if (videoStage) videoStage.classList.remove('is-playing');
        overlay.classList.add('fade-out');
        setTimeout(function () {
            if (overlay && overlay.parentNode) overlay.remove();
            if (videoStage && videoStage.parentNode) videoStage.remove();
        }, 520);
    }

    cerrarAntesalaFn = entrarAlSitio;

    btnBienvenidos.addEventListener('click', function () {
        if (glassPanel) glassPanel.classList.add('panel-hidden');
        if (videoStage) videoStage.classList.add('is-playing');

        if (videoPlayer) {
            videoPlayer.muted = false;
            videoPlayer.currentTime = 0;
            var promesa = videoPlayer.play();
            if (promesa !== undefined) {
                promesa.catch(function () {
                    videoPlayer.muted = true;
                    videoPlayer.play().catch(entrarAlSitio);
                });
            }
        } else {
            entrarAlSitio();
        }
    });

    if (videoPlayer) {
        videoPlayer.addEventListener('ended', entrarAlSitio);
        videoPlayer.addEventListener('error', entrarAlSitio);
    }
    if (btnCerrarVideo) {
        btnCerrarVideo.addEventListener('click', entrarAlSitio);
    }
}

// --------------------------------------------------------------------------
// Navegación entre pestañas y cambio de colegio
// --------------------------------------------------------------------------
function switchTab(tabId) {
    var secciones = document.querySelectorAll('.tab-content');
    for (var i = 0; i < secciones.length; i++) {
        secciones[i].classList.add('hidden');
    }

    var destino = document.getElementById('tab-' + tabId);
    if (destino) {
        destino.classList.remove('hidden');
    }

    var botones = document.querySelectorAll('.nav-btn');
    for (var j = 0; j < botones.length; j++) {
        var esActivo = (botones[j].getAttribute('data-tab') === tabId);
        botones[j].classList.toggle('active', esActivo);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleOtherInstitution() {
    window.location.href = '../arboleda/';
}

// --------------------------------------------------------------------------
// Dibujar tarjetas de Niveles, Áreas y Pilares del Modelo
// --------------------------------------------------------------------------
function dibujarNiveles() {
    var contenedor = document.getElementById('levels-cards-grid');
    if (!contenedor) return;

    contenedor.className = 'growth-pathway-wrapper';
    var clasePasos = (NIVELES.length <= 2) ? 'steps-2' : 'steps-5';

    var tarjetasHtml = '';
    for (var i = 0; i < NIVELES.length; i++) {
        var nivel = NIVELES[i];
        var numero = nivel.step ? nivel.step : String(i + 1).padStart(2, '0');
        var edad = nivel.age || nivel.stage || '';
        var resumen = nivel.desc || nivel.summary || '';

        tarjetasHtml +=
            '<div class="level-card" onclick="openLevelModal(' + i + ')">' +
                '<div>' +
                    '<div class="level-step-pill">' +
                        '<span class="level-age" style="margin-bottom:0;">' + limpiarTexto(edad) + '</span>' +
                        '<span class="level-step-num">' + limpiarTexto(numero) + '</span>' +
                    '</div>' +
                    '<h3>' + limpiarTexto(nivel.name) + '</h3>' +
                    '<p>' + limpiarTexto(resumen) + '</p>' +
                '</div>' +
                '<button type="button" class="btn-outline" style="margin-top: 14px; width: 100%; padding: 8px 12px; font-size: 12.5px;">Ver detalle</button>' +
            '</div>';
    }

    contenedor.innerHTML =
        '<svg class="growth-arrow-svg" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">' +
            '<defs>' +
                '<linearGradient id="growthArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">' +
                    '<stop offset="0%" stop-color="#006A7A" stop-opacity="0.35" />' +
                    '<stop offset="50%" stop-color="#2E9F19" stop-opacity="0.55" />' +
                    '<stop offset="100%" stop-color="#FDC101" stop-opacity="0.75" />' +
                '</linearGradient>' +
            '</defs>' +
            '<path d="M 30 275 Q 320 265, 580 190 T 1135 65" fill="none" stroke="url(#growthArrowGrad)" stroke-width="18" stroke-linecap="round" />' +
            '<polygon points="1125,38 1185,55 1142,102" fill="#2E9F19" opacity="0.82" />' +
        '</svg>' +
        '<div class="growth-steps-row ' + clasePasos + '">' + tarjetasHtml + '</div>';
}

function dibujarAreas() {
    var lista = document.getElementById('areas-badges-list');
    if (!lista) return;

    var html = '';
    for (var i = 0; i < AREAS.length; i++) {
        var area = AREAS[i];
        var nombreArea = (typeof area === 'string') ? area : area.name;
        html += '<button type="button" class="area-badge" onclick="openAreaModal(' + i + ')">' + limpiarTexto(nombreArea) + '</button>';
    }
    lista.innerHTML = html;
}

function dibujarPilaresModelo() {
    var grid = document.getElementById('modelo-pillars-grid');
    if (!grid) return;

    var html = '';
    for (var i = 0; i < PILARES_MODELO.length; i++) {
        var pilar = PILARES_MODELO[i];
        html +=
            '<div class="card">' +
                '<div class="icon-circle">' + pilar.icon + '</div>' +
                '<h3>' + limpiarTexto(pilar.title) + '</h3>' +
                '<p>' + limpiarTexto(pilar.desc) + '</p>' +
            '</div>';
    }
    grid.innerHTML = html;
}

// --------------------------------------------------------------------------
// Ventana modal: Niveles y Áreas (con carrusel de fotos)
// --------------------------------------------------------------------------
function openLevelModal(indice) {
    var nivel = NIVELES[indice];
    if (!nivel) return;

    var edad = nivel.age || nivel.stage || '';
    var textoCompleto = nivel.longDesc || nivel.detail || nivel.desc || '';
    var etiqueta = NOMBRE_COLEGIO + (edad ? ' • ' + edad : '');

    document.getElementById('modal-tag').textContent = etiqueta;
    document.getElementById('modal-title').textContent = nivel.name;
    document.getElementById('modal-body').innerHTML =
        '<p style="font-size: 15px; line-height: 1.7; color: var(--text-main); margin-bottom: 18px;">' + limpiarTexto(textoCompleto) + '</p>' +
        '<button type="button" class="btn-outline" style="width: 100%;" onclick="closeBlogModal(); switchTab(\'inscripcion\');">' +
            'Solicitar Inscripción 2027 para este grado →' +
        '</button>';

    document.getElementById('modal-close-btn').textContent = 'Cerrar';
    document.getElementById('blog-modal').classList.remove('hidden');
}

function renderAreaModalCarousel() {
    var contenedor = document.getElementById('area-modal-carousel-holder');
    if (!contenedor || fotosAreaModal.length === 0) return;

    var fotoActual = fotosAreaModal[indiceFotoArea];
    var src = (typeof fotoActual === 'string') ? fotoActual : (fotoActual.src || '');
    var pieFoto = (typeof fotoActual === 'string') ? '' : (fotoActual.caption || '');

    var flechasHtml = '';
    if (fotosAreaModal.length > 1) {
        flechasHtml =
            '<button type="button" class="area-car-arrow prev" onclick="stepAreaPhoto(-1)" aria-label="Foto anterior">&#10094;</button>' +
            '<button type="button" class="area-car-arrow next" onclick="stepAreaPhoto(1)" aria-label="Foto siguiente">&#10095;</button>';
    }

    var puntosHtml = '';
    for (var i = 0; i < fotosAreaModal.length; i++) {
        var claseActiva = (i === indiceFotoArea) ? 'active' : '';
        puntosHtml += '<button type="button" class="area-car-dot ' + claseActiva + '" onclick="selectAreaPhoto(' + i + ')" aria-label="Ir a foto ' + (i + 1) + '"></button>';
    }

    contenedor.innerHTML =
        '<div class="area-carousel-wrap">' +
            '<div class="area-carousel-stage">' +
                '<img src="' + limpiarTexto(src) + '" alt="' + limpiarTexto(pieFoto || 'Foto del área') + '" onerror="this.style.display=\'none\'">' +
                '<span class="area-car-badge">' + (indiceFotoArea + 1) + ' / ' + fotosAreaModal.length + '</span>' +
                flechasHtml +
            '</div>' +
            '<div class="area-carousel-bar">' +
                '<span class="area-car-caption">' + limpiarTexto(pieFoto) + '</span>' +
                '<div class="area-car-dots">' + puntosHtml + '</div>' +
            '</div>' +
        '</div>';
}

function stepAreaPhoto(cambio) {
    if (fotosAreaModal.length === 0) return;
    indiceFotoArea = (indiceFotoArea + cambio + fotosAreaModal.length) % fotosAreaModal.length;
    renderAreaModalCarousel();
}

function selectAreaPhoto(indice) {
    if (fotosAreaModal.length === 0) return;
    indiceFotoArea = indice;
    renderAreaModalCarousel();
}

function openAreaModal(indice) {
    var area = AREAS[indice];
    if (!area) return;

    var nombreArea = (typeof area === 'string') ? area : (area.name || 'Área Curricular');

    var parrafos = ['Formación integral y vivencial enfocada en el desarrollo de cada estudiante.'];
    if (Array.isArray(area.paragraphs) && area.paragraphs.length > 0) {
        parrafos = area.paragraphs;
    } else if (area.desc) {
        parrafos = [area.desc];
    }

    fotosAreaModal = [];
    if (Array.isArray(area.photos)) {
        fotosAreaModal = area.photos;
    } else if (area.image) {
        fotosAreaModal = [{ src: area.image, caption: nombreArea }];
    }
    indiceFotoArea = 0;

    var parrafosHtml = '';
    for (var i = 0; i < parrafos.length; i++) {
        parrafosHtml += '<p>' + limpiarTexto(parrafos[i]) + '</p>';
    }

    var carruselHtml = (fotosAreaModal.length > 0) ? '<div id="area-modal-carousel-holder"></div>' : '';

    document.getElementById('modal-tag').textContent = NOMBRE_COLEGIO + ' • Área Curricular';
    document.getElementById('modal-title').textContent = nombreArea;
    document.getElementById('modal-body').innerHTML =
        '<div class="area-modal-text">' + parrafosHtml + '</div>' + carruselHtml;

    document.getElementById('modal-close-btn').textContent = 'Cerrar';
    document.getElementById('blog-modal').classList.remove('hidden');

    if (fotosAreaModal.length > 0) {
        renderAreaModalCarousel();
    }
}

// --------------------------------------------------------------------------
// Blog: filtros, tarjetas y lectura de artículo
// --------------------------------------------------------------------------
function renderBlogFilterBar() {
    var barra = document.getElementById('blog-filter-bar');
    if (!barra) return;

    if (FILTROS_BLOG.indexOf(filtroBlogActual) === -1) {
        filtroBlogActual = 'Todos';
    }

    var html = '';
    for (var i = 0; i < FILTROS_BLOG.length; i++) {
        var grado = FILTROS_BLOG[i];
        var claseActiva = (filtroBlogActual === grado) ? 'active' : '';
        var gradoSeguro = grado.replace(/'/g, "\\'");
        html += '<button type="button" class="filter-chip ' + claseActiva + '" onclick="filterBlogByGrade(\'' + gradoSeguro + '\')">' + limpiarTexto(grado) + '</button>';
    }
    barra.innerHTML = html;
}

function filterBlogByGrade(grado) {
    filtroBlogActual = grado;
    renderBlogCards();
}

function renderBlogCards() {
    var grid = document.getElementById('blog-posts-grid');
    if (!grid) return;

    renderBlogFilterBar();

    var tarjetasHtml = '';
    var cantidadMostrada = 0;

    for (var i = 0; i < BLOG.length; i++) {
        var articulo = BLOG[i];
        var gradoArticulo = articulo.grade || 'Todos';

        if (filtroBlogActual !== 'Todos' && gradoArticulo !== filtroBlogActual) {
            continue;
        }

        cantidadMostrada++;
        var etiqueta = limpiarTexto(articulo.tag || 'Artículo');
        if (articulo.grade) {
            etiqueta += ' • ' + limpiarTexto(articulo.grade);
        }

        tarjetasHtml +=
            '<div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">' +
                '<div>' +
                    '<span class="kicker">' + etiqueta + '</span>' +
                    '<h3 style="font-size: 18px; font-weight: 800; margin-bottom: 8px;">' + limpiarTexto(articulo.title) + '</h3>' +
                    '<p style="font-size: 13.5px; color: var(--text-muted); margin-bottom: 16px;">' + limpiarTexto(articulo.summary || '') + '</p>' +
                '</div>' +
                '<button type="button" class="btn-outline" style="width: 100%; padding: 9px 14px; font-size: 13px;" onclick="openBlogModal(' + i + ')">Leer artículo</button>' +
            '</div>';
    }

    if (cantidadMostrada === 0) {
        grid.innerHTML =
            '<div class="card" style="grid-column: 1 / -1; text-align: center; padding: 32px;">' +
                '<p style="font-size: 15px; color: var(--text-muted); font-weight: 700;">No hay publicaciones para "' + limpiarTexto(filtroBlogActual) + '" todavía.</p>' +
            '</div>';
        return;
    }

    grid.innerHTML = tarjetasHtml;
}

function renderCarouselSlide() {
    var img = document.getElementById('carousel-active-img');
    var caption = document.getElementById('carousel-active-caption');
    var contador = document.getElementById('carousel-counter');
    if (!img || fotosBlogModal.length === 0) return;

    var foto = fotosBlogModal[indiceFotoBlog];
    img.src = foto.src;
    img.alt = foto.caption || 'Foto de actividad';
    if (caption) caption.textContent = foto.caption || '';
    if (contador) contador.textContent = (indiceFotoBlog + 1) + ' / ' + fotosBlogModal.length;
}

function stepBlogCarousel(cambio) {
    if (fotosBlogModal.length === 0) return;
    indiceFotoBlog = (indiceFotoBlog + cambio + fotosBlogModal.length) % fotosBlogModal.length;
    renderCarouselSlide();
}

function openBlogModal(indice) {
    var articulo = BLOG[indice];
    if (!articulo) return;

    var etiqueta = articulo.tag || 'Artículo';
    if (articulo.grade) {
        etiqueta = etiqueta + ' • ' + articulo.grade;
    }

    document.getElementById('modal-tag').textContent = etiqueta;
    document.getElementById('modal-title').textContent = articulo.title;

    var html = '';

    // Párrafos del artículo
    var parrafos = Array.isArray(articulo.paragraphs) ? articulo.paragraphs : [];
    for (var i = 0; i < parrafos.length; i++) {
        html += '<p>' + limpiarTexto(parrafos[i]) + '</p>';
    }

    // Lista numerada opcional (con o sin fotos)
    if (Array.isArray(articulo.orderedList) && articulo.orderedList.length > 0) {
        html += '<ol class="blog-modal-list">';
        for (var j = 0; j < articulo.orderedList.length; j++) {
            var item = articulo.orderedList[j];
            if (typeof item === 'string') {
                html += '<li>' + limpiarTexto(item) + '</li>';
            } else {
                var parteTexto = item.text ? '<div>' + item.text + '</div>' : '';
                var parteImagen = '';
                if (item.image) {
                    var pie = item.caption ? '<figcaption style="padding: 6px 10px; font-size: 12px; color: #64748b;">' + limpiarTexto(item.caption) + '</figcaption>' : '';
                    parteImagen =
                        '<figure style="margin: 10px 0 6px; border-radius: 12px; overflow: hidden; border: 1.5px solid #e2e8f0; background: #f8fafc;">' +
                            '<img src="' + limpiarTexto(item.image) + '" alt="' + limpiarTexto(item.caption || '') + '" onerror="this.parentElement.style.display=\'none\'" style="width: 100%; max-height: 240px; object-fit: cover; display: block;">' +
                            pie +
                        '</figure>';
                }
                html += '<li>' + parteTexto + parteImagen + '</li>';
            }
        }
        html += '</ol>';
    }

    // Nota final destacada (opcional)
    if (articulo.closingNote) {
        html += '<p style="font-weight:800; color:var(--primary); margin-top:12px;">' + limpiarTexto(articulo.closingNote) + '</p>';
    }

    // Carrusel de fotos (opcional)
    fotosBlogModal = Array.isArray(articulo.photos) ? articulo.photos : [];
    indiceFotoBlog = 0;

    if (fotosBlogModal.length > 0) {
        var primera = fotosBlogModal[0];
        var btnPrev = fotosBlogModal.length > 1 ? '<button type="button" class="carousel-nav-btn prev" onclick="stepBlogCarousel(-1)" aria-label="Anterior">‹</button>' : '';
        var btnNext = fotosBlogModal.length > 1 ? '<button type="button" class="carousel-nav-btn next" onclick="stepBlogCarousel(1)" aria-label="Siguiente">›</button>' : '';

        html +=
            '<div class="modal-carousel" id="blog-carousel-box">' +
                '<div class="modal-carousel-stage">' +
                    btnPrev +
                    '<img id="carousel-active-img" src="' + limpiarTexto(primera.src) + '" alt="' + limpiarTexto(primera.caption || articulo.title) + '" onerror="document.getElementById(\'blog-carousel-box\').style.display=\'none\'">' +
                    btnNext +
                '</div>' +
                '<div class="modal-carousel-footer">' +
                    '<span id="carousel-active-caption">' + limpiarTexto(primera.caption || '') + '</span>' +
                    '<span id="carousel-counter" style="color: var(--primary);">1 / ' + fotosBlogModal.length + '</span>' +
                '</div>' +
            '</div>';
    }

    document.getElementById('modal-body').innerHTML = html;
    document.getElementById('modal-close-btn').textContent = 'Cerrar artículo';
    document.getElementById('blog-modal').classList.remove('hidden');
}

function closeBlogModal() {
    var modal = document.getElementById('blog-modal');
    if (modal) modal.classList.add('hidden');
}

// --------------------------------------------------------------------------
// Calendario Escolar y Google Calendar
// --------------------------------------------------------------------------
function filterCalendar(trimestre) {
    filtroTrimestreActual = trimestre;
    var chips = document.querySelectorAll('#tab-calendario .filter-chip');
    for (var i = 0; i < chips.length; i++) {
        var activo = (chips[i].getAttribute('data-trim') === trimestre);
        chips[i].classList.toggle('active', activo);
    }
    renderCalendarCards();
}

function detectarTrimestre(fecha) {
    var mes = fecha.getMonth();
    if (mes <= 3) return 'T1';
    if (mes <= 7) return 'T2';
    return 'T3';
}

function formatearFechaCalendario(inicio) {
    var meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    var textoFecha = inicio.date || inicio.dateTime;
    var fecha = new Date(textoFecha.indexOf('T') !== -1 ? textoFecha : textoFecha + 'T12:00:00');
    return {
        label: fecha.getDate() + ' ' + meses[fecha.getMonth()] + ' ' + fecha.getFullYear(),
        trim: detectarTrimestre(fecha)
    };
}

function extraerFotoEvento(evento) {
    if (Array.isArray(evento.attachments)) {
        for (var i = 0; i < evento.attachments.length; i++) {
            var adj = evento.attachments[i];
            var esImagen = adj.mimeType && adj.mimeType.indexOf('image/') === 0;
            var esDrive = adj.fileUrl && adj.fileUrl.indexOf('drive.google.com') !== -1;
            if (esImagen || esDrive) {
                var matchAdj = (adj.fileId || adj.fileUrl || '').match(/[-\w]{25,}/);
                if (matchAdj) {
                    return 'https://drive.google.com/thumbnail?id=' + matchAdj[0] + '&sz=w1000';
                }
            }
        }
    }

    if (evento.description) {
        var matchDrive = evento.description.match(/https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=)([-\w]{25,})/);
        if (matchDrive) {
            return 'https://drive.google.com/thumbnail?id=' + matchDrive[1] + '&sz=w1000';
        }
        var matchImg = evento.description.match(/https?:\/\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp)/i);
        if (matchImg) {
            return matchImg[0];
        }
    }

    return null;
}

function limpiarDescripcionEvento(desc) {
    if (!desc) return 'Actividad programada en nuestro calendario escolar.';
    return desc
        .replace(/<[^>]*>/g, ' ')
        .replace(/https:\/\/drive\.google\.com\/[^\s]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

async function fetchGoogleCalendarEvents() {
    var calId = GOOGLE_CALENDAR.calendarId;
    var apiKey = GOOGLE_CALENDAR.apiKey;

    if (!GOOGLE_CALENDAR.enabled || !apiKey || apiKey.indexOf('TU_GOOGLE') !== -1 || !calId || calId.indexOf('ID_CALENDARIO') !== -1) {
        return null;
    }

    var timeMin = new Date('2027-01-01T00:00:00Z').toISOString();
    var url = 'https://www.googleapis.com/calendar/v3/calendars/' + encodeURIComponent(calId) +
        '/events?key=' + encodeURIComponent(apiKey) +
        '&timeMin=' + timeMin +
        '&singleEvents=true&orderBy=startTime&maxResults=50';

    var respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error('Error al leer Google Calendar');
    var datos = await respuesta.json();

    var lista = [];
    var items = datos.items || [];
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var fecha = formatearFechaCalendario(item.start);
        lista.push({
            trim: fecha.trim,
            date: fecha.label,
            title: item.summary || 'Actividad Escolar',
            desc: limpiarDescripcionEvento(item.description),
            photo: extraerFotoEvento(item)
        });
    }
    return lista;
}

function openCalendarEventPhoto(eventIndex) {
    var lista = eventosCalendarioCargados || CALENDARIO;
    var ev = lista[eventIndex];
    if (!ev) return;

    var fotoHtml = '';
    if (ev.photo) {
        fotoHtml =
            '<div style="margin: 12px 0; border-radius: 14px; overflow: hidden; border: 2px solid var(--primary); background: #f8fafc;">' +
                '<img src="' + limpiarTexto(ev.photo) + '" alt="' + limpiarTexto(ev.title) + '" style="width: 100%; max-height: 55vh; object-fit: cover; display: block;">' +
            '</div>';
    }

    document.getElementById('modal-tag').textContent = ev.date;
    document.getElementById('modal-title').textContent = ev.title;
    document.getElementById('modal-body').innerHTML =
        fotoHtml +
        '<p style="font-size: 14.5px; color: var(--text-muted); line-height: 1.6;">' + limpiarTexto(ev.desc) + '</p>';

    document.getElementById('modal-close-btn').textContent = 'Cerrar evento';
    document.getElementById('blog-modal').classList.remove('hidden');
}

async function renderCalendarCards() {
    var grid = document.getElementById('calendar-events-grid');
    var estado = document.getElementById('cal-sync-status');
    if (!grid) return;

    var eventos = eventosCalendarioCargados;

    if (!eventos) {
        if (estado && GOOGLE_CALENDAR.enabled && GOOGLE_CALENDAR.apiKey.indexOf('TU_GOOGLE') === -1) {
            estado.textContent = '🔄 Sincronizando eventos con Google Calendar...';
        }
        try {
            var descargados = await fetchGoogleCalendarEvents();
            if (descargados && descargados.length > 0) {
                eventosCalendarioCargados = descargados;
                eventos = descargados;
                if (estado) estado.textContent = '✅ Calendario sincronizado en vivo';
            } else {
                eventos = CALENDARIO;
                if (estado) estado.textContent = '';
            }
        } catch (err) {
            eventos = CALENDARIO;
            if (estado) estado.textContent = '';
        }
    }

    var html = '';
    var totalMostrados = 0;

    for (var i = 0; i < eventos.length; i++) {
        var ev = eventos[i];
        if (filtroTrimestreActual !== 'all' && ev.trim !== filtroTrimestreActual) {
            continue;
        }

        totalMostrados++;
        var bloqueFoto = '';
        var botonFoto = '';

        if (ev.photo) {
            bloqueFoto =
                '<div onclick="openCalendarEventPhoto(' + i + ')" style="margin: 10px 0 12px; border-radius: 12px; overflow: hidden; border: 2px solid var(--primary); cursor: pointer; position: relative;">' +
                    '<img src="' + limpiarTexto(ev.photo) + '" alt="' + limpiarTexto(ev.title) + '" style="width: 100%; height: 170px; object-fit: cover; display: block;" onerror="this.parentElement.style.display=\'none\'">' +
                    '<span style="position: absolute; bottom: 8px; right: 8px; background: rgba(15,23,42,0.78); color: #fff; font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px;">🔍 Ver foto</span>' +
                '</div>';
            botonFoto = '<button type="button" class="btn-outline" style="margin-top: 14px; width: 100%; padding: 8px 12px; font-size: 12.5px;" onclick="openCalendarEventPhoto(' + i + ')">Ver detalle y foto</button>';
        }

        html +=
            '<div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">' +
                '<div>' +
                    '<span class="cal-date-tag">' + limpiarTexto(ev.date) + '</span>' +
                    bloqueFoto +
                    '<h3>' + limpiarTexto(ev.title) + '</h3>' +
                    '<p>' + limpiarTexto(ev.desc) + '</p>' +
                '</div>' +
                botonFoto +
            '</div>';
    }

    if (totalMostrados === 0) {
        grid.innerHTML =
            '<div class="card" style="grid-column: 1 / -1; text-align: center; padding: 32px;">' +
                '<p style="font-size: 15px; color: var(--text-muted); font-weight: 700;">No hay actividades programadas para este trimestre todavía.</p>' +
            '</div>';
        return;
    }

    grid.innerHTML = html;
}

function copiarCalendario(tipo) {
    var texto = (tipo === 'id') ? CALENDARIO_ENLACES.id : CALENDARIO_ENLACES.ics;
    var aviso = (tipo === 'id') ? '📋 ID del calendario copiado' : '📋 Enlace .ics copiado';
    copiarAlPortapapeles(texto, aviso);
}

function resaltarBotonCalendario() {
    var ua = navigator.userAgent || '';
    var esIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var esAndroid = /Android/i.test(ua);

    var idBoton = null;
    if (esIOS) {
        idBoton = 'cal-btn-ios';
    } else if (esAndroid) {
        idBoton = 'cal-btn-android';
    }

    if (idBoton) {
        var boton = document.getElementById(idBoton);
        if (boton) boton.classList.add('is-recomendado');
    }
}

// --------------------------------------------------------------------------
// Formulario de Inscripción, Mapa y Avisos (Toast)
// --------------------------------------------------------------------------
function actualizarGradosFormulario() {
    var selectGrados = document.getElementById('form-grade');
    if (!selectGrados) return;

    var opciones = '';
    for (var i = 0; i < NIVELES.length; i++) {
        var nombre = NIVELES[i].name;
        opciones += '<option value="' + limpiarTexto(nombre) + '">' + limpiarTexto(nombre) + '</option>';
    }
    selectGrados.innerHTML = opciones;
}

function submitAdmissionForm(evento) {
    evento.preventDefault();
    var estudiante = document.getElementById('form-student').value.trim();
    var grado = document.getElementById('form-grade').value;
    document.getElementById('form-feedback').textContent = '✅ Solicitud recibida para ' + estudiante + ' (' + NOMBRE_COLEGIO + ' - ' + grado + '). Nos comunicaremos pronto.';
    showToast('✅ Solicitud de inscripción 2027 registrada');
    evento.target.reset();
    actualizarGradosFormulario();
}

function changeMapZoom(cambio) {
    nivelZoomMapa = Math.min(1.75, Math.max(0.85, nivelZoomMapa + cambio));
    document.getElementById('campus-map-svg').style.transform = 'scale(' + nivelZoomMapa + ')';
}

function copyLocationText() {
    var texto = NOMBRE_COLEGIO + ' - 16 Avenida A 1-05, Sector B1, Ciudad San Cristóbal, Zona 8 de Mixco - Tel: (502) 2393-5249 - WhatsApp: +502 5893 6495';
    copiarAlPortapapeles(texto, '📋 ¡Ubicación copiada al portapapeles!');
}

function copiarAlPortapapeles(texto, mensajeExito) {
    function respaldoManual() {
        var caja = document.createElement('textarea');
        caja.value = texto;
        document.body.appendChild(caja);
        caja.select();
        try {
            document.execCommand('copy');
            showToast(mensajeExito);
        } catch (err) {
            showToast('No se pudo copiar. Selecciónalo manualmente.');
        }
        document.body.removeChild(caja);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto)
            .then(function () { showToast(mensajeExito); })
            .catch(respaldoManual);
    } else {
        respaldoManual();
    }
}

function showToast(mensaje) {
    var toast = document.getElementById('appToast');
    if (!toast) return;

    toast.textContent = mensaje;
    toast.classList.remove('hidden');

    if (temporizadorToast) {
        clearTimeout(temporizadorToast);
    }
    temporizadorToast = setTimeout(function () {
        toast.classList.add('hidden');
    }, 3000);
}

// --------------------------------------------------------------------------
// Inicio automático cuando carga la página
// --------------------------------------------------------------------------
window.addEventListener('DOMContentLoaded', function () {
    iniciarAntesala();
    dibujarNiveles();
    dibujarAreas();
    dibujarPilaresModelo();
    renderCalendarCards();
    renderBlogCards();
    actualizarGradosFormulario();
    resaltarBotonCalendario();
    switchTab('inicio');
});

// Tecla Escape para cerrar video o ventanas emergentes
document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
        var videoStage = document.getElementById('antesalaVideoStage');
        if (videoStage && videoStage.classList.contains('is-playing') && typeof cerrarAntesalaFn === 'function') {
            cerrarAntesalaFn();
            return;
        }
        closeBlogModal();
    }
});

// Al pasar al otro colegio no se repite la antesala
document.addEventListener('click', function (evento) {
    if (evento.target.closest && evento.target.closest('.logo-emblem-card:not(.is-active), #bridge-btn')) {
        try { sessionStorage.setItem('saltarAntesala', '1'); } catch (err) {}
    }
});

// Service Worker (para que funcione como app instalable)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
    });
}
