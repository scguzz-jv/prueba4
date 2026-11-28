/* ==========================================================================
   descargas.js
   Flujo de descarga: [Little Seeds | La Arboleda | Ambos]  ->  [Android | iOS]  ->  instalar.

   Lo usan:
     - index.html (raíz): los 3 botones están en la página.
     - little/index.html y arboleda/index.html: el botón "Descargar App"
       llama a abrirDescargas() y abre la misma ventana.

   Cómo instala cada plataforma:
     - Android (Chrome): la app de un colegio solo se puede instalar desde SU página
       (su manifest tiene scope propio). Por eso, si estás en otra página, el botón te lleva a
       <colegio>/?instalar=android y ahí aparece "Instalar ahora" (usa beforeinstallprompt).
     - iOS (Safari): no existe botón de instalar; se muestran los pasos de
       Compartir > Añadir a pantalla de inicio, en la página del colegio elegido.
   ========================================================================== */
(function () {
    'use strict';

    var RAIZ = new URL('./', document.currentScript.src).href;

    var COLEGIOS = {
        little:   { nombre: 'Little Seeds Montessori',      corto: 'Little Seeds', carpeta: 'little/',   logo: 'little/media/lit.png',   color: '#1D8FE1' },
        arboleda: { nombre: 'Colegio Integral La Arboleda', corto: 'La Arboleda',  carpeta: 'arboleda/', logo: 'arboleda/media/arb.png', color: '#006A7A' }
    };

    // 'little' | 'arboleda' cuando estamos dentro de la página de un colegio; null en la página de descargas
    var ACTUAL = document.body.getAttribute('data-escuela') || null;

    var ES_APP = document.documentElement.classList.contains('es-app') ||
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true;

    var estado = { colegio: null, plataforma: null };   // colegio: little | arboleda | ambos
    var vistaActual = 'colegios';
    var instaladas = {};
    var promptDiferido = null;
    var avisoManual = false;
    var modal = null;
    var cuerpo = null;

    /* ---------------------------------------------------------------- piezas */

    function logoImg(c) {
        return '<img src="' + RAIZ + COLEGIOS[c].logo + '" alt="">';
    }

    function opcion(v) {
        var logos = v === 'ambos' ? logoImg('little') + logoImg('arboleda') : logoImg(v);
        var texto = v === 'ambos' ? 'Ambos' : COLEGIOS[v].corto;
        return '<button type="button" class="dl-opcion dl-op-' + v + '" data-dl="colegio" data-valor="' + v + '">' +
            '<span class="dl-logos">' + logos + '</span><span class="dl-txt">' + texto + '</span></button>';
    }

    function botonAtras(destino) {
        return '<button type="button" class="dl-atras" data-dl="atras" data-valor="' + destino + '">\u2190 Volver</button>';
    }

    function nombreElegido() {
        return estado.colegio === 'ambos' ? 'Little Seeds y La Arboleda' : COLEGIOS[estado.colegio].nombre;
    }

    function listaElegida() {
        return estado.colegio === 'ambos' ? ['little', 'arboleda'] : [estado.colegio];
    }

    function urlDestino(c) {
        return RAIZ + COLEGIOS[c].carpeta + '?instalar=' + estado.plataforma + (estado.colegio === 'ambos' ? '&ambos=1' : '');
    }

    /* ---------------------------------------------------------------- vistas */

    function vistaColegios() {
        return '<h3 class="dl-titulo">\uD83D\uDCF2 Descargar App</h3>' +
            '<p class="dl-sub">\u00BFQu\u00E9 app quieres instalar?</p>' +
            '<div class="dl-lista">' + opcion('little') + opcion('arboleda') + opcion('ambos') + '</div>';
    }

    function vistaPlataforma() {
        return '<h3 class="dl-titulo">\u00BFEn qu\u00E9 dispositivo?</h3>' +
            '<p class="dl-sub">Vas a instalar <strong>' + nombreElegido() + '</strong>.</p>' +
            '<div class="dl-lista">' +
                '<button type="button" class="dl-opcion dl-op-android" data-dl="plataforma" data-valor="android">' +
                    '<span class="dl-emoji">\uD83E\uDD16</span><span class="dl-txt">Android</span></button>' +
                '<button type="button" class="dl-opcion dl-op-ios" data-dl="plataforma" data-valor="ios">' +
                    '<span class="dl-emoji">\uD83C\uDF4E</span><span class="dl-txt">iPhone / iPad (iOS)</span></button>' +
            '</div>' + botonAtras('colegios');
    }

    function filaColegio(c) {
        var info = COLEGIOS[c];
        var android = estado.plataforma === 'android';
        var aqui = (c === ACTUAL);
        var accion;

        if (instaladas[c]) {
            accion = '<span class="dl-ok">\u2705 Instalada</span>';
        } else if (aqui && android) {
            accion = '<button type="button" class="dl-btn" style="background:' + info.color + '" data-dl="instalar">\uD83D\uDCF2 Instalar ahora</button>';
        } else if (aqui) {
            accion = '<span class="dl-aqui">Est\u00E1s aqu\u00ED \u2714<br>sigue los pasos</span>';
        } else {
            accion = '<a class="dl-btn" style="background:' + info.color + '" href="' + urlDestino(c) + '">' +
                (android ? '\uD83D\uDCF2 Instalar' : 'Abrir') + ' \u2192</a>';
        }

        return '<div class="dl-fila">' + logoImg(c) +
            '<div class="dl-fila-info"><strong>' + info.corto + '</strong></div>' + accion + '</div>';
    }

    function vistaPasos() {
        var android = estado.plataforma === 'android';
        var pasos = android
            ? [
                'Toca <strong>Instalar</strong> en la app que quieras (si no est\u00E1s en su p\u00E1gina, te llevamos).',
                'Confirma en el aviso de Chrome tocando <strong>Instalar</strong>.',
                'Encontrar\u00E1s el \u00EDcono en tu pantalla de inicio.'
            ]
            : [
                'Toca <strong>Abrir</strong> en la app que quieras. Hazlo desde <strong>Safari</strong>.',
                'En Safari toca el bot\u00F3n <strong>Compartir</strong> (\u2B06\uFE0F).',
                'Elige <strong>A\u00F1adir a pantalla de inicio</strong> y toca <strong>A\u00F1adir</strong>.'
            ];

        var html = '<h3 class="dl-titulo">' + (android ? '\uD83E\uDD16 Instalar en Android' : '\uD83C\uDF4E Instalar en iPhone / iPad') + '</h3>';
        if (estado.colegio === 'ambos') {
            html += '<p class="dl-sub">Son <strong>2 apps separadas</strong>. Inst\u00E1lalas una por una.</p>';
        } else {
            html += '<p class="dl-sub"><strong>' + nombreElegido() + '</strong></p>';
        }
        html += '<ol class="dl-pasos"><li>' + pasos.join('</li><li>') + '</li></ol>';
        html += '<div class="dl-lista">' + listaElegida().map(filaColegio).join('') + '</div>';
        if (android) {
            html += '<p class="dl-nota" id="dl-nota"' + (avisoManual ? '' : ' hidden') + '>' +
                'No apareci\u00F3 el aviso autom\u00E1tico. Toca el men\u00FA <strong>\u22EE</strong> de Chrome y elige ' +
                '<strong>Instalar aplicaci\u00F3n</strong> (o <strong>A\u00F1adir a la pantalla principal</strong>).</p>';
        }
        return html + botonAtras('plataforma');
    }

    function render(vista) {
        if (vista) vistaActual = vista;
        crearModal();
        var html = vistaActual === 'colegios' ? vistaColegios()
            : vistaActual === 'plataforma' ? vistaPlataforma()
            : vistaPasos();
        cuerpo.innerHTML = html;
    }

    /* ---------------------------------------------------------------- ventana */

    function crearModal() {
        if (modal) return;
        modal = document.createElement('div');
        modal.id = 'dl-modal';
        modal.className = 'dl-oculto';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = '<div class="dl-card">' +
            '<button type="button" class="dl-cerrar" data-dl="cerrar" aria-label="Cerrar">\u2715</button>' +
            '<div id="dl-cuerpo"></div></div>';
        document.body.appendChild(modal);
        cuerpo = modal.querySelector('#dl-cuerpo');
        modal.addEventListener('click', function (e) { if (e.target === modal) cerrar(); });
    }

    function abrir() {
        crearModal();
        modal.classList.remove('dl-oculto');
    }

    function cerrar() {
        if (modal) modal.classList.add('dl-oculto');
    }

    /* ---------------------------------------------------------------- Android */

    function instalarAhora() {
        if (!promptDiferido) {
            avisoManual = true;
            render();
            return;
        }
        var p = promptDiferido;
        promptDiferido = null;
        p.prompt();
        p.userChoice.then(function (r) {
            if (r && r.outcome === 'accepted' && ACTUAL) instaladas[ACTUAL] = true;
            render();
        });
    }

    window.addEventListener('beforeinstallprompt', function (e) {
        e.preventDefault();
        promptDiferido = e;
    });

    window.addEventListener('appinstalled', function () {
        if (ACTUAL) instaladas[ACTUAL] = true;
        promptDiferido = null;
        if (modal && !modal.classList.contains('dl-oculto')) render();
    });

    /* ---------------------------------------------------------------- eventos */

    document.addEventListener('click', function (ev) {
        var el = ev.target.closest ? ev.target.closest('[data-dl]') : null;
        if (!el) return;
        var accion = el.getAttribute('data-dl');
        var valor = el.getAttribute('data-valor');

        if (accion === 'colegio') {
            estado = { colegio: valor, plataforma: null };
            avisoManual = false;
            abrir();
            render('plataforma');
        } else if (accion === 'plataforma') {
            estado.plataforma = valor;
            avisoManual = false;
            render('pasos');
        } else if (accion === 'atras') {
            // En la página de descargas los 3 botones ya están en pantalla: volver = cerrar la ventana
            if (valor === 'colegios' && !ACTUAL) cerrar();
            else render(valor);
        } else if (accion === 'instalar') {
            instalarAhora();
        } else if (accion === 'cerrar') {
            cerrar();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') cerrar();
    });

    /* ---------------------------------------------------------------- API para las páginas de los colegios */

    window.abrirDescargas = function () {
        if (ES_APP) return;
        estado = { colegio: null, plataforma: null };
        avisoManual = false;
        abrir();
        render('colegios');
    };
    window.cerrarDescargas = cerrar;

    /* ---------------------------------------------------------------- llegada desde la página de descargas */

    (function leerParametros() {
        if (ES_APP || !ACTUAL) return;
        var p = new URLSearchParams(window.location.search);
        var plataforma = p.get('instalar');
        if (plataforma !== 'android' && plataforma !== 'ios') return;

        estado = { colegio: p.get('ambos') ? 'ambos' : ACTUAL, plataforma: plataforma };
        abrir();
        render('pasos');

        // Limpia la URL: en iOS, "Añadir a pantalla de inicio" guarda la dirección actual
        try { window.history.replaceState(null, '', window.location.pathname + window.location.hash); } catch (e) {}
    })();
})();
