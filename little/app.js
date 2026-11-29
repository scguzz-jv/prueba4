/* ==========================================================================
   ESTA CARPETA ES LA APP DE UN SOLO COLEGIO
   ========================================================================== */
const IS_APP = document.documentElement.classList.contains('es-app');

let enterMainSiteHandler = null;

/* ==========================================================================
   CONTROL DE ANTESALA LIQUID GLASS Y VIDEO (ante.mp4)
   ========================================================================== */
(function initAntesala() {
    const overlay = document.getElementById('antesalaOverlay');
    const sparklesBox = document.getElementById('antesalaSparkles');
    const glassPanel = document.getElementById('antesalaGlassPanel');
    const btnBienvenidos = document.getElementById('btnBienvenidos');
    const videoStage = document.getElementById('antesalaVideoStage');
    const videoPlayer = document.getElementById('anteVideoPlayer');
    const btnCerrarVideo = document.getElementById('btnCerrarVideo');

    // Al cambiar de colegio desde el menu no se repite la antesala (solo esa vez)
    let saltarAntesala = false;
    try {
        saltarAntesala = sessionStorage.getItem('saltarAntesala') === '1';
        sessionStorage.removeItem('saltarAntesala');
    } catch (e) {}

    if (IS_APP || saltarAntesala) {
        if (overlay) overlay.remove();
        if (videoStage) videoStage.remove();
        return;
    }

    if (!overlay || !btnBienvenidos) return;

    const colors = ['#35C2D6', '#FFD015', '#F4649A', '#6CC02E', '#1D8FE1'];
    for (let i = 0; i < 14; i++) {
        const dot = document.createElement('span');
        dot.className = 'sparkle-dot';
        const size = 26 + Math.round(Math.random() * 44);
        dot.style.width = size + 'px';
        dot.style.height = size + 'px';
        dot.style.left = Math.round(Math.random() * 94) + '%';
        dot.style.top = Math.round(Math.random() * 94) + '%';
        dot.style.background = colors[i % colors.length];
        dot.style.setProperty('--dur', (6 + Math.random() * 4).toFixed(1) + 's');
        dot.style.setProperty('--delay', (Math.random() * 3).toFixed(1) + 's');
        sparklesBox.appendChild(dot);
    }

    function enterMainSite() {
        if (videoPlayer) videoPlayer.pause();
        if (videoStage) videoStage.classList.remove('is-playing');
        overlay.classList.add('fade-out');
        setTimeout(() => {
            if (overlay && overlay.parentNode) overlay.remove();
            if (videoStage && videoStage.parentNode) videoStage.remove();
        }, 520);
    }

    enterMainSiteHandler = enterMainSite;

    btnBienvenidos.addEventListener('click', () => {
        if (glassPanel) glassPanel.classList.add('panel-hidden');
        if (videoStage) videoStage.classList.add('is-playing');
        if (videoPlayer) {
            videoPlayer.muted = false;
            videoPlayer.currentTime = 0;
            const playPromise = videoPlayer.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    videoPlayer.muted = true;
                    videoPlayer.play().catch(enterMainSite);
                });
            }
        } else {
            enterMainSite();
        }
    });

    if (videoPlayer) {
        videoPlayer.addEventListener('ended', enterMainSite);
        videoPlayer.addEventListener('error', enterMainSite);
    }
    if (btnCerrarVideo) {
        btnCerrarVideo.addEventListener('click', enterMainSite);
    }
})();

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const videoStage = document.getElementById('antesalaVideoStage');
        if (videoStage && videoStage.classList.contains('is-playing') && typeof enterMainSiteHandler === 'function') {
            enterMainSiteHandler();
            return;
        }
        closeBlogModal();
    }
});

/* ==========================================================================
   DATOS DE LITTLE SEEDS MONTESSORI
   ========================================================================== */
const LITTLE_SEEDS_TITLE_HTML = '<span class="brand-nowrap"><span class="let-l1">L</span><span class="let-i1">i</span><span class="let-t1">t</span><span class="let-t2">t</span><span class="let-l2">l</span><span class="let-e1">e</span> <span class="let-s1">S</span><span class="let-ee1">e</span><span class="let-ee2">e</span><span class="let-d1">d</span><span class="let-ss2">s</span></span> <span class="brand-nowrap"><span class="let-m">M</span><span class="let-o1">o</span><span class="let-n">n</span><span class="let-t">t</span><span class="let-e2">e</span><span class="let-s3">s</span><span class="let-s4">s</span><span class="let-o2">o</span><span class="let-r">r</span><span class="let-i2">i</span></span>';

const INSTITUTIONS_DATA = {
    seeds: {
        name: 'Little Seeds Montessori',
        titleHtml: LITTLE_SEEDS_TITLE_HTML,
        logo: 'media/cara.webp',
        kicker: 'Etapa Inicial • Semillero Montessori',
        motto: 'Inspirados en metodología Montessori',
        description: 'Un ambiente preparado con calidez, respeto y estimulación temprana para acompañar los primeros descubrimientos de tus hijos desde los 18 meses hasta los 6 años en Maternal 1 y 2, Nursery, Pre-kinder, Kinder y Preparatoria.',
        grades: ['Maternal 1 y 2', 'Nursery', 'Pre-kinder', 'Kinder', 'Preparatoria'],
        mission: 'Brindar en la primera infancia un ambiente preparado, afectivo y seguro inspirado en la metodología Montessori, respetando el ritmo individual de cada niño para despertar su curiosidad natural y amor por aprender.',
        vision: 'Ser el centro referente por nuestra calidez humana y excelencia en neurodesarrollo infantil, formando niños felices, seguros y con bases sólidas autónomos.',
        values: 'Respeto al ritmo individual, autonomía ("Puedo hacerlo por mi mismo"), curiosidad sensorial, empatía y alianza cercana con la familia.',
        bridgeKicker: 'Continuidad hacia Primaria',
        bridgeTitle: '¿Tu hijo está listo para dar el siguiente paso a Primaria?',
        bridgeText: 'Conoce Colegio Integral La Arboleda, nuestra institución hermana que da continuidad académica bilingüe e integral en Primero Primaria y Segundo Primaria.',
        bridgeBtn: 'Conocer Colegio Integral La Arboleda →',
        nivelesSub: 'Grados del Semillero: acompañamiento personalizado desde los 18 meses hasta los 6 años.',
        levels: [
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
        ],
        areasTitle: 'Áreas de Pre-primaria • Little Seeds Montessori',
        areasSub: 'Estas son las áreas que trabajamos en la pre-primaria:',
        areas: [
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
                    { src: 'media/cone.webp', caption: 'Dramatización de su cuento favorito.' }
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
                    { src: 'media/bloc.webp', caption: 'Construcción lógica y clasificación de formas' }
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
                    { src: 'media/expo.webp', caption: 'Exposición y descubrimiento compartido en comunidad' }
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
                photos: []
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
                    { src: 'media/nin.webp', caption: 'Presentación de una estructura armada con piezas conectables reforzando ingenio y coordinación.' }
                ]
            },
            {
                name: 'Inglés',
                paragraphs: ['Inmersión natural al segundo idioma mediante canciones, cuentos, rutinas cotidianas y materiales sensoriales.'],
                photos: []
            }
        ],
        modeloTitle: 'Metodología Montessori & Neurodesarrollo Infantil',
        modeloDesc: 'En Little Seeds Montessori cada aula está diseñada a la altura y medida del niño para favorecer la concentración, la autodisciplina y el aprendizaje activo mediante materiales concretos.',
        pillars: [
            { icon: '🏡', title: 'Ambiente Preparado', desc: 'Materiales accesibles al niño y mobiliario adecuado a cada edad.' },
            { icon: '🧠', title: 'Neurodesarrollo', desc: 'Estimulación integral de destrezas cognitivas y motrices.' },
            { icon: '🔬', title: 'Montessori', desc: 'Integra las 5 áreas para resolver problemas reales mediante proyectos prácticos y creativos según la edad.' }
        ],
        calendar: [
            { trim: 'T1', date: '14 de Enero 2027', title: 'Bienvenida y Adaptación Gradual', desc: 'Jornadas de integración afectiva para niños y familias de nuevo ingreso.' },
            { trim: 'T1', date: '19 de Marzo 2027', title: 'Mañana de Vida Práctica en Familia', desc: 'Los niños muestran a papá y mamá sus habilidades en el ambiente Montessori.' },
            { trim: 'T2', date: '15 de Mayo 2027', title: 'Festival Sensorial y Artístico', desc: 'Exposición de arte infantil, música y expresión corporal.' },
            { trim: 'T2', date: '26 de Junio 2027', title: 'Mini Olimpiadas Motrices', desc: 'Circuito de psicomotricidad, equilibrio y juego cooperativo al aire libre.' },
            { trim: 'T3', date: '11 de Septiembre 2027', title: 'Celebración Cultural y Folklórica', desc: 'Actividades lúdicas de identidad, tradiciones y convivencia.' },
            { trim: 'T3', date: '22 de Octubre 2027', title: 'Transición Preparatoria → La Arboleda', desc: 'Visita vivencial de los alumnos de Preparatoria a las aulas de Primero Primaria.' }
        ],
        blog: [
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
        ]
    }
};

let activeInstitution = 'seeds';
let activeTab = 'inicio';
let activeTrimFilter = 'all';
let mapZoomLevel = 1;

const BLOG_GRADE_FILTERS = {
    seeds: ['Todos', 'Maternal 1 y 2', 'Nursery', 'Pre-kinder', 'Kinder', 'Preparatoria']
};
let activeBlogGradeFilter = 'Todos';
let currentModalPhotos = [];
let currentCarouselIndex = 0;

function buildBlogTitleHtml() {
    return `Blog Educativo • ${LITTLE_SEEDS_TITLE_HTML}`;
}

function switchInstitution(instKey) {
    activeInstitution = 'seeds';
    activeBlogGradeFilter = 'Todos';

    const data = INSTITUTIONS_DATA[activeInstitution];

    document.getElementById('header-brand-title').innerHTML = data.titleHtml;
    document.getElementById('hero-logo-display').innerHTML = `<img src="${data.logo}" alt="${data.name}">`;
    document.getElementById('hero-kicker').textContent = data.kicker;
    document.getElementById('hero-title').innerHTML = data.titleHtml;
    document.getElementById('hero-motto').textContent = data.motto;
    document.getElementById('hero-description').textContent = data.description;
    document.getElementById('hero-grades-list').innerHTML = data.grades.map(g => `<span class="grade-tag">${g}</span>`).join('');

    document.getElementById('mission-text').textContent = data.mission;
    document.getElementById('vision-text').textContent = data.vision;
    document.getElementById('values-text').textContent = data.values;

    document.getElementById('bridge-kicker').textContent = data.bridgeKicker;
    document.getElementById('bridge-title').textContent = data.bridgeTitle;
    document.getElementById('bridge-text').textContent = data.bridgeText;
    document.getElementById('bridge-btn').textContent = data.bridgeBtn;

    const contactDescEl = document.getElementById('contact-card-desc');
    if (contactDescEl) {
        contactDescEl.innerHTML = `Atendemos familias interesadas en <strong>${escapeHtml(data.name)}</strong>.`;
    }

    const footerNameEl = document.getElementById('footer-brand-name');
    if (footerNameEl) {
        footerNameEl.textContent = data.name;
    }

    document.getElementById('map-inst-label').textContent = data.name;

    document.getElementById('niveles-heading').innerHTML = `Niveles Educativos • ${data.titleHtml}`;
    document.getElementById('niveles-subheading').textContent = data.nivelesSub;

    const gridContainer = document.getElementById('levels-cards-grid');
    gridContainer.className = 'growth-pathway-wrapper';
    const stepClass = 'steps-2';

    gridContainer.innerHTML = `
        <svg class="growth-arrow-svg" viewBox="0 0 1200 320" preserveAspectRatio="none" aria-hidden="true">
            <defs>
                <linearGradient id="growthArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#006A7A" stop-opacity="0.35" />
                    <stop offset="50%" stop-color="#2E9F19" stop-opacity="0.55" />
                    <stop offset="100%" stop-color="#FDC101" stop-opacity="0.75" />
                </linearGradient>
            </defs>
            <path d="M 30 275 Q 320 265, 580 190 T 1135 65" fill="none" stroke="url(#growthArrowGrad)" stroke-width="18" stroke-linecap="round" />
            <polygon points="1125,38 1185,55 1142,102" fill="#2E9F19" opacity="0.82" />
        </svg>

        <div class="growth-steps-row ${stepClass}">
            ${data.levels.map((lvl, idx) => `
                <div class="level-card" onclick="openLevelModal(${idx})">
                    <div>
                        <div class="level-step-pill">
                            <span class="level-age" style="margin-bottom:0;">${lvl.age || lvl.stage || ''}</span>
                            <span class="level-step-num">${lvl.step || String(idx + 1).padStart(2, '0')}</span>
                        </div>
                        <h3>${lvl.name}</h3>
                        <p>${lvl.desc || lvl.summary || ''}</p>
                    </div>
                    <button type="button" class="btn-outline" style="margin-top: 14px; width: 100%; padding: 8px 12px; font-size: 12.5px;">Ver detalle</button>
                </div>
            `).join('')}
        </div>
    `;

    document.getElementById('areas-heading').textContent = data.areasTitle;
    document.getElementById('areas-subheading').textContent = data.areasSub;
    document.getElementById('areas-badges-list').innerHTML = data.areas.map((a, idx) => {
        const areaName = typeof a === 'string' ? a : a.name;
        return `<button type="button" class="area-badge" onclick="openAreaModal(${idx})">${areaName}</button>`;
    }).join('');

    document.getElementById('cal-heading').innerHTML = `Calendario Escolar 2027 • ${data.titleHtml}`;
    renderCalendarCards();

    document.getElementById('modelo-banner-title').textContent = data.modeloTitle;
    document.getElementById('modelo-banner-desc').textContent = data.modeloDesc;
    document.getElementById('modelo-pillars-grid').innerHTML = data.pillars.map(p => `
        <div class="card">
            <div class="icon-circle">${p.icon}</div>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
        </div>
    `).join('');

    document.getElementById('blog-title').innerHTML = buildBlogTitleHtml(activeInstitution);
    renderBlogCards(data.blog);

    const formInstSelect = document.getElementById('form-inst');
    if (formInstSelect) {
        formInstSelect.innerHTML = `<option value="${activeInstitution}">${escapeHtml(data.name)}</option>`;
        formInstSelect.value = activeInstitution;
    }
    updateFormGradeOptions();


}

function toggleOtherInstitution() {
    window.location.href = '../arboleda/';
}

function switchTab(tabId) {
    activeTab = tabId;
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById('tab-' + tabId);
    if (target) target.classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterCalendar(trim) {
    activeTrimFilter = trim;
    document.querySelectorAll('#tab-calendario .filter-chip').forEach(chip => {
        chip.classList.toggle('active', chip.getAttribute('data-trim') === trim);
    });
    renderCalendarCards();
}

/* ==========================================================================
   INTEGRACIÓN DINÁMICA CON GOOGLE CALENDAR (CON FOTOS Y TRIMESTRES)
   ========================================================================== */
const GOOGLE_CALENDAR_CONFIG = {
    enabled: true,
    apiKey: 'TU_GOOGLE_API_KEY_AQUI',
    calendars: {
        seeds: 'ID_CALENDARIO_LITTLE_SEEDS@group.calendar.google.com'
    }
};

const dynamicCalendarCache = {
    seeds: null
};

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function detectTrimesterFromDate(dateObj) {
    const month = dateObj.getMonth();
    if (month <= 3) return 'T1';
    if (month <= 7) return 'T2';
    return 'T3';
}

function formatSpanishCalendarDate(rawStart) {
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const dateStr = rawStart.date || rawStart.dateTime;
    const d = new Date(dateStr.includes('T') ? dateStr : dateStr + 'T12:00:00');
    return {
        label: `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`,
        trim: detectTrimesterFromDate(d)
    };
}

function extractEventPhotoUrl(ev) {
    if (Array.isArray(ev.attachments)) {
        const imgAttachment = ev.attachments.find(att =>
            (att.mimeType && att.mimeType.startsWith('image/')) ||
            (att.fileUrl && att.fileUrl.includes('drive.google.com'))
        );
        if (imgAttachment) {
            const match = (imgAttachment.fileId || imgAttachment.fileUrl || '').match(/[-\w]{25,}/);
            if (match) {
                return `https://drive.google.com/thumbnail?id=${match[0]}&sz=w1000`;
            }
        }
    }
    if (ev.description) {
        const driveMatch = ev.description.match(/https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=)([-\w]{25,})/);
        if (driveMatch) {
            return `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1000`;
        }
        const directImg = ev.description.match(/https?:\/\/[^\s"'<>]+\.(?:jpg|jpeg|png|webp)/i);
        if (directImg) return directImg[0];
    }
    return null;
}

function cleanEventDescription(desc) {
    if (!desc) return 'Actividad programada en nuestro calendario escolar.';
    return desc
        .replace(/<[^>]*>/g, ' ')
        .replace(/https:\/\/drive\.google\.com\/[^\s]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

async function fetchGoogleCalendarEvents(instKey) {
    const calId = GOOGLE_CALENDAR_CONFIG.calendars[instKey];
    const apiKey = GOOGLE_CALENDAR_CONFIG.apiKey;

    if (!GOOGLE_CALENDAR_CONFIG.enabled || !apiKey || apiKey.includes('TU_GOOGLE') || !calId || calId.includes('ID_CALENDARIO')) {
        return null;
    }

    const timeMin = new Date('2027-01-01T00:00:00Z').toISOString();
    const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calId)}/events?key=${encodeURIComponent(apiKey)}&timeMin=${timeMin}&singleEvents=true&orderBy=startTime&maxResults=50`;

    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al leer Google Calendar');
    const json = await response.json();

    return (json.items || []).map(item => {
        const parsedDate = formatSpanishCalendarDate(item.start);
        return {
            trim: parsedDate.trim,
            date: parsedDate.label,
            title: item.summary || 'Actividad Escolar',
            desc: cleanEventDescription(item.description),
            photo: extractEventPhotoUrl(item)
        };
    });
}

function openCalendarEventPhoto(instKey, eventIndex) {
    const list = dynamicCalendarCache[instKey] || INSTITUTIONS_DATA[instKey].calendar;
    const ev = list[eventIndex];
    if (!ev) return;

    document.getElementById('modal-tag').textContent = ev.date;
    document.getElementById('modal-title').textContent = ev.title;
    document.getElementById('modal-body').innerHTML = `
        ${ev.photo ? `
            <div style="margin: 12px 0; border-radius: 14px; overflow: hidden; border: 2px solid var(--primary); background: #f8fafc;">
                <img src="${ev.photo}" alt="${escapeHtml(ev.title)}" style="width: 100%; max-height: 55vh; object-fit: cover; display: block;">
            </div>
        ` : ''}
        <p style="font-size: 14.5px; color: var(--text-muted); line-height: 1.6;">${escapeHtml(ev.desc)}</p>
    `;
    document.getElementById('modal-close-btn').textContent = 'Cerrar evento';
    document.getElementById('blog-modal').classList.remove('hidden');
}

function openLevelModal(idx) {
    const data = INSTITUTIONS_DATA[activeInstitution];
    const lvl = data && data.levels ? data.levels[idx] : null;
    if (!lvl) return;

    const ageText = lvl.age || lvl.stage || '';
    const fullText = lvl.longDesc || lvl.detail || lvl.desc || lvl.summary || '';

    document.getElementById('modal-tag').textContent = `${data.name}${ageText ? ' • ' + ageText : ''}`;
    document.getElementById('modal-title').textContent = lvl.name;
    document.getElementById('modal-body').innerHTML = `
        <p style="font-size: 15px; line-height: 1.7; color: var(--text-main); margin-bottom: 18px;">${escapeHtml(fullText)}</p>
        <button type="button" class="btn-outline" style="width: 100%;" onclick="closeBlogModal(); switchTab('inscripcion');">
            Solicitar Inscripción 2027 para este grado →
        </button>
    `;
    document.getElementById('modal-close-btn').textContent = 'Cerrar';
    document.getElementById('blog-modal').classList.remove('hidden');
}

// =========================================================================
// LÓGICA DEL MODAL DE ÁREAS: TEXTO ARRIBA + CARRUSEL DE FOTOS ABAJO
// =========================================================================
let currentAreaPhotos = [];
let currentAreaPhotoIndex = 0;

function renderAreaModalCarousel() {
    const holder = document.getElementById('area-modal-carousel-holder');
    if (!holder || !Array.isArray(currentAreaPhotos) || currentAreaPhotos.length === 0) return;

    const item = currentAreaPhotos[currentAreaPhotoIndex];
    const src = typeof item === 'string' ? item : (item.src || '');
    const caption = typeof item === 'string' ? '' : (item.caption || '');

    holder.innerHTML = `
        <div class="area-carousel-wrap">
            <div class="area-carousel-stage">
                <img
                    src="${escapeHtml(src)}"
                    alt="${escapeHtml(caption || 'Foto del área')}"
                    onerror="this.style.display='none'"
                >
                <span class="area-car-badge">${currentAreaPhotoIndex + 1} / ${currentAreaPhotos.length}</span>
                ${currentAreaPhotos.length > 1 ? `
                    <button type="button" class="area-car-arrow prev" onclick="stepAreaPhoto(-1)" aria-label="Foto anterior">&#10094;</button>
                    <button type="button" class="area-car-arrow next" onclick="stepAreaPhoto(1)" aria-label="Foto siguiente">&#10095;</button>
                ` : ''}
            </div>
            <div class="area-carousel-bar">
                <span class="area-car-caption">${escapeHtml(caption)}</span>
                <div class="area-car-dots">
                    ${currentAreaPhotos.map((_, idx) => `
                        <button
                            type="button"
                            class="area-car-dot ${idx === currentAreaPhotoIndex ? 'active' : ''}"
                            onclick="selectAreaPhoto(${idx})"
                            aria-label="Ir a foto ${idx + 1}"
                        ></button>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

function stepAreaPhoto(delta) {
    if (!currentAreaPhotos.length) return;
    currentAreaPhotoIndex = (currentAreaPhotoIndex + delta + currentAreaPhotos.length) % currentAreaPhotos.length;
    renderAreaModalCarousel();
}

function selectAreaPhoto(idx) {
    if (!currentAreaPhotos.length) return;
    currentAreaPhotoIndex = idx;
    renderAreaModalCarousel();
}

function openAreaModal(idx) {
    const data = INSTITUTIONS_DATA && INSTITUTIONS_DATA[activeInstitution] ? INSTITUTIONS_DATA[activeInstitution] : null;
    const area = data && Array.isArray(data.areas) ? data.areas[idx] : null;
    if (!area) return;

    const areaName = typeof area === 'string' ? area : (area.name || 'Área Curricular');
    const paragraphsList = Array.isArray(area.paragraphs) && area.paragraphs.length > 0
        ? area.paragraphs
        : (area.desc ? [area.desc] : ['Formación integral y vivencial enfocada en el desarrollo de cada estudiante.']);

    currentAreaPhotos = Array.isArray(area.photos)
        ? area.photos
        : (area.image ? [{ src: area.image, caption: areaName }] : []);
    currentAreaPhotoIndex = 0;

    const instLabel = data.name;

    document.getElementById('modal-tag').textContent = `${instLabel} • Área Curricular`;
    document.getElementById('modal-title').textContent = areaName;
    document.getElementById('modal-body').innerHTML = `
        <div class="area-modal-text">
            ${paragraphsList.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>
        ${currentAreaPhotos.length > 0 ? '<div id="area-modal-carousel-holder"></div>' : ''}
    `;
    document.getElementById('modal-close-btn').textContent = 'Cerrar';
    document.getElementById('blog-modal').classList.remove('hidden');

    if (currentAreaPhotos.length > 0) {
        renderAreaModalCarousel();
    }
}

async function renderCalendarCards() {
    const instKey = activeInstitution;
    const gridEl = document.getElementById('calendar-events-grid');
    const statusEl = document.getElementById('cal-sync-status');

    let sourceEvents = dynamicCalendarCache[instKey];

    if (!sourceEvents) {
        if (statusEl && GOOGLE_CALENDAR_CONFIG.enabled && !GOOGLE_CALENDAR_CONFIG.apiKey.includes('TU_GOOGLE')) {
            statusEl.textContent = '🔄 Sincronizando eventos con Google Calendar...';
        }
        try {
            const fetched = await fetchGoogleCalendarEvents(instKey);
            if (fetched && fetched.length > 0) {
                dynamicCalendarCache[instKey] = fetched;
                sourceEvents = fetched;
                if (statusEl) statusEl.textContent = '✅ Calendario sincronizado en vivo';
            } else {
                sourceEvents = INSTITUTIONS_DATA[instKey].calendar;
                if (statusEl) statusEl.textContent = '';
            }
        } catch (err) {
            sourceEvents = INSTITUTIONS_DATA[instKey].calendar;
            if (statusEl) statusEl.textContent = '';
        }
    }

    const filtered = activeTrimFilter === 'all'
        ? sourceEvents
        : sourceEvents.filter(e => e.trim === activeTrimFilter);

    if (filtered.length === 0) {
        gridEl.innerHTML = `
            <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 32px;">
                <p style="font-size: 15px; color: var(--text-muted); font-weight: 700;">No hay actividades programadas para este trimestre todavía.</p>
            </div>
        `;
        return;
    }

    gridEl.innerHTML = filtered.map((ev) => {
        const realIndex = sourceEvents.indexOf(ev);
        return `
            <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
                <div>
                    <span class="cal-date-tag">${escapeHtml(ev.date)}</span>
                    ${ev.photo ? `
                        <div onclick="openCalendarEventPhoto('${instKey}', ${realIndex})" style="margin: 10px 0 12px; border-radius: 12px; overflow: hidden; border: 2px solid var(--primary); cursor: pointer; position: relative;">
                            <img src="${escapeHtml(ev.photo)}" alt="${escapeHtml(ev.title)}" style="width: 100%; height: 170px; object-fit: cover; display: block;" onerror="this.parentElement.style.display='none'">
                            <span style="position: absolute; bottom: 8px; right: 8px; background: rgba(15,23,42,0.78); color: #fff; font-size: 11px; font-weight: 800; padding: 4px 9px; border-radius: 999px;">🔍 Ver foto</span>
                        </div>
                    ` : ''}
                    <h3>${escapeHtml(ev.title)}</h3>
                    <p>${escapeHtml(ev.desc)}</p>
                </div>
                ${ev.photo ? `
                    <button type="button" class="btn-outline" style="margin-top: 14px; width: 100%; padding: 8px 12px; font-size: 12.5px;" onclick="openCalendarEventPhoto('${instKey}', ${realIndex})">Ver detalle y foto</button>
                ` : ''}
            </div>
        `;
    }).join('');
}

function renderCarouselSlide() {
    const imgEl = document.getElementById('carousel-active-img');
    const capEl = document.getElementById('carousel-active-caption');
    const countEl = document.getElementById('carousel-counter');
    if (!imgEl || !currentModalPhotos.length) return;

    const item = currentModalPhotos[currentCarouselIndex];
    imgEl.src = item.src;
    imgEl.alt = item.caption || 'Foto de actividad';
    if (capEl) capEl.textContent = item.caption || '';
    if (countEl) countEl.textContent = `${currentCarouselIndex + 1} / ${currentModalPhotos.length}`;
}

function stepBlogCarousel(delta) {
    if (!currentModalPhotos.length) return;
    currentCarouselIndex = (currentCarouselIndex + delta + currentModalPhotos.length) % currentModalPhotos.length;
    renderCarouselSlide();
}

function openBlogModal(idx) {
    const post = INSTITUTIONS_DATA[activeInstitution].blog[idx];
    if (!post) return;

    document.getElementById('modal-tag').textContent = post.grade ? `${post.tag} • ${post.grade}` : post.tag;
    document.getElementById('modal-title').textContent = post.title;

    let html = (post.paragraphs || []).map(p => `<p>${escapeHtml(p)}</p>`).join('');
    if (Array.isArray(post.orderedList)) {
        html += '<ol class="blog-modal-list">' + post.orderedList.map(item => {
            if (typeof item === 'string') {
                return `<li>${escapeHtml(item)}</li>`;
            }
            const textPart = item.text ? `<div>${item.text}</div>` : '';
            const imagePart = item.image ? `
                <figure style="margin: 10px 0 6px; border-radius: 12px; overflow: hidden; border: 1.5px solid #e2e8f0; background: #f8fafc;">
                    <img src="${escapeHtml(item.image)}"
                         alt="${escapeHtml(item.caption || '')}"
                         onerror="this.parentElement.style.display='none'"
                         style="width: 100%; max-height: 240px; object-fit: cover; display: block;">
                    ${item.caption ? `<figcaption style="padding: 6px 10px; font-size: 12px; color: #64748b;">${escapeHtml(item.caption)}</figcaption>` : ''}
                </figure>
            ` : '';
            return `<li>${textPart}${imagePart}</li>`;
        }).join('') + '</ol>';
    }
    if (post.closingNote) {
        html += `<p style="font-weight:800; color:var(--primary); margin-top:12px;">${escapeHtml(post.closingNote)}</p>`;
    }

    currentModalPhotos = Array.isArray(post.photos) ? post.photos : [];
    currentCarouselIndex = 0;

    if (currentModalPhotos.length > 0) {
        const first = currentModalPhotos[0];
        html += `
            <div class="modal-carousel" id="blog-carousel-box">
                <div class="modal-carousel-stage">
                    ${currentModalPhotos.length > 1 ? `<button type="button" class="carousel-nav-btn prev" onclick="stepBlogCarousel(-1)" aria-label="Anterior">‹</button>` : ''}
                    <img id="carousel-active-img" src="${escapeHtml(first.src)}" alt="${escapeHtml(first.caption || post.title)}" onerror="document.getElementById('blog-carousel-box').style.display='none'">
                    ${currentModalPhotos.length > 1 ? `<button type="button" class="carousel-nav-btn next" onclick="stepBlogCarousel(1)" aria-label="Siguiente">›</button>` : ''}
                </div>
                <div class="modal-carousel-footer">
                    <span id="carousel-active-caption">${escapeHtml(first.caption || '')}</span>
                    <span id="carousel-counter" style="color: var(--primary);">1 / ${currentModalPhotos.length}</span>
                </div>
            </div>
        `;
    }

    document.getElementById('modal-body').innerHTML = html;
    document.getElementById('modal-close-btn').textContent = 'Cerrar artículo';
    document.getElementById('blog-modal').classList.remove('hidden');
}

function closeBlogModal() {
    const modal = document.getElementById('blog-modal');
    if (modal) modal.classList.add('hidden');
}

function renderBlogFilterBar() {
    const bar = document.getElementById('blog-filter-bar');
    if (!bar) return;

    const options = BLOG_GRADE_FILTERS[activeInstitution] || ['Todos'];
    if (!options.includes(activeBlogGradeFilter)) {
        activeBlogGradeFilter = 'Todos';
    }

    bar.innerHTML = options.map(grade => `
        <button
            type="button"
            class="filter-chip ${activeBlogGradeFilter === grade ? 'active' : ''}"
            onclick="filterBlogByGrade('${grade.replace(/'/g, "\\'")}')"
        >
            ${escapeHtml(grade)}
        </button>
    `).join('');
}

function filterBlogByGrade(grade) {
    activeBlogGradeFilter = grade;
    renderBlogCards(INSTITUTIONS_DATA[activeInstitution]?.blog || []);
}

function renderBlogCards(posts = []) {
    const grid = document.getElementById('blog-posts-grid');
    if (!grid) return;

    renderBlogFilterBar();

    const indexed = posts.map((post, idx) => ({ post, idx }));
    const filtered = activeBlogGradeFilter === 'Todos'
        ? indexed
        : indexed.filter(({ post }) => (post.grade || 'Todos') === activeBlogGradeFilter);

    if (!filtered.length) {
        grid.innerHTML = `
            <div class="card" style="grid-column: 1 / -1; text-align: center; padding: 32px;">
                <p style="font-size: 15px; color: var(--text-muted); font-weight: 700;">No hay publicaciones para "${escapeHtml(activeBlogGradeFilter)}" todavía.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(({ post, idx }) => `
        <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
            <div>
                <span class="kicker">${escapeHtml(post.tag || 'Artículo')}${post.grade ? ' • ' + escapeHtml(post.grade) : ''}</span>
                <h3 style="font-size: 18px; font-weight: 800; margin-bottom: 8px;">${escapeHtml(post.title)}</h3>
                <p style="font-size: 13.5px; color: var(--text-muted); margin-bottom: 16px;">${escapeHtml(post.summary || '')}</p>
            </div>
            <button type="button" class="btn-outline" style="width: 100%; padding: 9px 14px; font-size: 13px;" onclick="openBlogModal(${idx})">Leer artículo</button>
        </div>
    `).join('');
}

function updateFormGradeOptions() {
    const inst = document.getElementById('form-inst').value;
    const grades = INSTITUTIONS_DATA[inst].grades;
    document.getElementById('form-grade').innerHTML = grades.map(g => `<option value="${escapeHtml(g)}">${escapeHtml(g)}</option>`).join('');
}

function submitAdmissionForm(e) {
    e.preventDefault();
    const student = document.getElementById('form-student').value.trim();
    const instKey = activeInstitution;
    const instName = INSTITUTIONS_DATA[instKey].name;
    const grade = document.getElementById('form-grade').value;
    document.getElementById('form-feedback').textContent = `✅ Solicitud recibida para ${student} (${instName} - ${grade}). Nos comunicaremos pronto.`;
    showToast('✅ Solicitud de inscripción 2027 registrada');
    e.target.reset();
    document.getElementById('form-inst').value = instKey;
    updateFormGradeOptions();
}

function changeMapZoom(delta) {
    mapZoomLevel = Math.min(1.75, Math.max(0.85, mapZoomLevel + delta));
    document.getElementById('campus-map-svg').style.transform = `scale(${mapZoomLevel})`;
}

function copyLocationText() {
    const textToCopy = `${INSTITUTIONS_DATA[activeInstitution].name} - 16 Avenida A 1-05, Sector B1, Ciudad San Cristóbal, Zona 8 de Mixco - Tel: (502) 2393-5249 - WhatsApp: +502 5893 6495`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy);
    } else {
        const helper = document.createElement('textarea');
        helper.value = textToCopy;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
    }
    showToast('📋 ¡Ubicación copiada al portapapeles!');
}

let toastTimer = null;
function showToast(msg) {
    const toast = document.getElementById('appToast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3000);
}

window.addEventListener('DOMContentLoaded', function() {
    switchInstitution(activeInstitution);
    switchTab('inicio');
});

/* Registro del service worker de esta app (alcance: solo esta carpeta) */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
    });
}

/* ==========================================================================
   CAMBIO DE COLEGIO: no repetir la antesala al pasar de un colegio al otro
   ========================================================================== */
document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.logo-emblem-card:not(.is-active), #bridge-btn')) {
        try { sessionStorage.setItem('saltarAntesala', '1'); } catch (err) {}
    }
});

/* ==========================================================================
   CALENDARIO PÚBLICO: copiar ID / enlace .ics y resaltar el botón del dispositivo
   (solo enlaces publicos; no se incluye ningun enlace privado)
   ========================================================================== */
const CAL_PUBLICO = {
    id: 'eb7a0cb215dcf35fc4158f18076fe09cab388b9dec27b7651be221b3dd9ec246@group.calendar.google.com',
    ics: 'https://calendar.google.com/calendar/ical/eb7a0cb215dcf35fc4158f18076fe09cab388b9dec27b7651be221b3dd9ec246%40group.calendar.google.com/public/basic.ics'
};

function copiarCalendario(tipo) {
    const texto = tipo === 'id' ? CAL_PUBLICO.id : CAL_PUBLICO.ics;
    const aviso = tipo === 'id' ? '📋 ID del calendario copiado' : '📋 Enlace .ics copiado';
    const respaldo = function () {
        const helper = document.createElement('textarea');
        helper.value = texto;
        document.body.appendChild(helper);
        helper.select();
        try { document.execCommand('copy'); showToast(aviso); } catch (err) { showToast('No se pudo copiar. Selecciónalo manualmente.'); }
        document.body.removeChild(helper);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(texto).then(function () { showToast(aviso); }).catch(respaldo);
    } else {
        respaldo();
    }
}

(function resaltarBotonCalendario() {
    const ua = navigator.userAgent || '';
    const esIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const esAndroid = /Android/i.test(ua);
    const id = esIOS ? 'cal-btn-ios' : (esAndroid ? 'cal-btn-android' : null);
    const el = id ? document.getElementById(id) : null;
    if (el) el.classList.add('is-recomendado');
})();
